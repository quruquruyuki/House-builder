// ───────── 見積もり（見積もりタブ） ─────────
// 見積書・仕様書のPDFや写真から、AIが明細・仕様（断熱材・窓など）・別途の項目を読み取り、
// 会社どうし（同じ間取り条件の見積もり）と、同じ会社の版どうし（変更のたびの見積もり）を並べて比べる。
// 1件（kind:"est"）= { id, kind, company, label, date, total, total_tax, lines[{g,name,spec,qty,unit,amount,note,page}],
//                     specs{項目:中身}, excluded[], notes, memo, src[{kind,name,pages,path}], cost, created, updated }
// まとめ（kind:"cmp"）= { id:"cmp_<mode>_<ids>", kind, mode, ids[], at, result{summary,grades,missing,changes,questions}, model, cost }
// クラウドでは hb_estimates（家族で共有）、元のファイルは Storage「house-builder」の estimate/<id>/ に置く
// 金額は見積書に書いてある数字だけを使う（AIに推測で埋めさせない）
export const ES_GROUPS = ["本体工事", "付帯工事", "設備", "オプション・追加", "諸費用", "別途・見積外", "値引き", "その他"];
export const ES_SPECS = [
  "構造・工法", "基礎", "耐震等級", "断熱（壁）", "断熱（天井・屋根）", "断熱（床・基礎）", "断熱性能（UA値など）", "気密（C値）",
  "窓・サッシ", "ガラス", "玄関ドア", "外壁", "屋根", "換気", "給湯", "太陽光", "キッチン", "浴室", "トイレ", "洗面", "床材", "建具・収納",
  "地盤改良", "保証・アフター",
];
const MAKERS = ["ウッドランド", "ケーナイン", "フォーライフ", "ヤザワランバー"];
const PAGES_PER_CALL = 3, MAX_PAGES = 40, CONCURRENCY = 2;

export function initEstimate(X) {
  const { $, $$, esc, toast, busy, busyMsg, unbusy, modal, ensureMember, uid, saveDB, imgToJpeg, loadPdfJs } = X;
  const FN = "house-builder-estimate";
  async function callAI(body) {
    const sb = X.sb(); if (!sb) throw new Error("通信の準備ができていません。ネットにつながっているか確認してください");
    const { data } = await sb.auth.getSession(); const ses = data.session;
    if (!ses) throw new Error("AIを使うにはログインしてください（右上の⚙︎）");
    const C = window.MD_CONFIG || {};
    const r = await fetch(`${C.url}/functions/v1/${FN}`, { method: "POST", headers: { "Content-Type": "application/json", Authorization: `Bearer ${ses.access_token}`, apikey: C.key }, body: JSON.stringify(body) });
    const d = await r.json().catch(() => ({}));
    if (!r.ok) throw new Error(d.error || `エラー（${r.status}）`);
    return d;
  }
  const DB = X.DB;
  DB.est ||= {};
  const ET = () => DB.est;
  const ests = () => Object.values(ET()).filter((e) => e.kind !== "cmp");
  // 画面の状態
  let mode = "list", open = null, edit = false, cmpMode = "companies", diffOnly = false;
  let pick = null; // 会社どうしで比べる見積もりの id
  let verCo = "", verA = "", verB = "";

  // ── 同期（設備タブと同じやり方） ──
  function touch(e) { e.updated = Date.now(); ET()[e.id] = e; saveDB(); push(e.id); }
  async function push(id) {
    const sb = X.sb(), ses = X.session();
    if (!sb || !ses || !X.member()) return;
    const e = ET()[id];
    const row = e ? { id, user_id: ses.user.id, data: e, deleted: false, updated_at: new Date(e.updated || Date.now()).toISOString() }
      : { id, user_id: ses.user.id, data: {}, deleted: true, updated_at: new Date().toISOString() };
    const { error } = await sb.from("hb_estimates").upsert(row);
    if (error) { console.warn(error); X.setSync("見積もりを保存できませんでした"); }
  }
  async function pull() {
    const sb = X.sb(); if (!sb || !X.session() || !X.member()) return;
    const { data, error } = await sb.from("hb_estimates").select("id,data,updated_at,deleted"); if (error) return console.warn(error);
    const remote = new Set();
    for (const r of data || []) {
      remote.add(r.id);
      if (r.deleted) { delete ET()[r.id]; continue; }
      const l = ET()[r.id]; if (!l || (l.updated || 0) < Date.parse(r.updated_at)) ET()[r.id] = r.data;
    }
    for (const id of Object.keys(ET())) if (!remote.has(id)) push(id);
    saveDB(); if (X.view() === "est" && !document.querySelector(".modal")) render();
  }

  // ── 小さな部品 ──
  const yen = (n) => (n == null || n === "" || !isFinite(n) ? "" : `${Math.round(+n).toLocaleString("ja-JP")}円`);
  const man = (n) => (n == null || !isFinite(n) ? "—" : `${(Math.round(n / 1000) / 10).toLocaleString("ja-JP")}万円`);
  const sgn = (n) => (n > 0 ? `＋${man(n)}` : n < 0 ? `−${man(-n)}` : "±0");
  const norm = (v) => String(v ?? "").replace(/[\s　・･\-－ー（）()「」【】\[\]]/g, "").replace(/[Ａ-Ｚａ-ｚ０-９]/g, (c) => String.fromCharCode(c.charCodeAt(0) - 0xfee0)).toLowerCase();
  const nm = (e) => `${e.company || "会社名なし"}${e.label ? `・${e.label}` : ""}`;
  const fdate = (d) => (d ? String(d).replace(/^(\d{4})-(\d{1,2})-(\d{1,2}).*$/, (_, y, m, dd) => `${+y}/${+m}/${+dd}`) : "");
  const when = (e) => e.date || (e.created ? new Date(e.created).toISOString().slice(0, 10) : "");
  const byWhen = (a, b) => String(when(a)).localeCompare(String(when(b))) || (a.created || 0) - (b.created || 0);
  const groupSum = (e, g) => { const ls = (e.lines || []).filter((l) => l.g === g && l.amount != null); return ls.length ? ls.reduce((s, l) => s + l.amount, 0) : null; };
  const lineSum = (e) => (e.lines || []).filter((l) => l.amount != null && l.g !== "別途・見積外").reduce((s, l) => s + l.amount, 0);
  const companies = () => [...new Set([...MAKERS, ...ests().map((e) => e.company).filter(Boolean)])];
  const copy = async (t) => { try { await navigator.clipboard.writeText(t); toast("コピーしました"); } catch { modal("コピー", `<textarea rows="12" style="width:100%">${esc(t)}</textarea>`, [["ok", "閉じる", ""]]); } };

  // ── 料金の目安 ──
  let PRICE = null;
  async function loadPrice() {
    if (PRICE || !X.session()) return PRICE;
    try { PRICE = await callAI({ action: "price" }); } catch { PRICE = null; }
    return PRICE;
  }
  const costYen = (p, tin, tout) => (p?.price ? Math.max(1, Math.round(((tin * p.price.in + tout * p.price.out) / 1e6) * p.price.usdJpy)) : null);
  // 1ページ ≒ 画像1,700＋文字1,500トークン、読み取った明細 1,300トークンくらい
  const readYen = (pages) => costYen(PRICE?.read, pages * 3300 + Math.ceil(pages / PAGES_PER_CALL) * 1500, pages * 1300);
  const cmpYen = (list) => costYen(PRICE?.review, list.reduce((n, e) => n + JSON.stringify(e.lines || []).length / 2.2 + 800, 2000), 5000);
  const spent = () => Math.round(Object.values(ET()).reduce((n, e) => n + (e.cost?.yen || 0), 0));

  // ── 画面 ──
  function render() {
    const box = $("#ests"); if (!box) return;
    if (open && ET()[open]) return edit ? renderEdit(ET()[open]) : renderOne(ET()[open]);
    open = null; edit = false;
    if (mode === "cmp") return renderCmp(box);
    const all = ests();
    const cos = [...new Set(all.map((e) => e.company || "会社名なし"))].sort((a, b) => {
      const ia = MAKERS.indexOf(a), ib = MAKERS.indexOf(b); return (ia < 0 ? 99 : ia) - (ib < 0 ? 99 : ib) || a.localeCompare(b);
    });
    box.innerHTML = `
      <h1 class="pg">見積もり<small>${all.length}</small></h1>
      <div class="btns" style="margin:0 0 12px"><button class="btn pri" id="esAdd">＋ 見積書を読み取る</button><button class="btn" id="esHand">＋ 手で入れる</button>${all.length >= 2 ? `<button class="btn" id="esCmp">くらべる ›</button>` : ""}</div>
      ${all.length ? cos.map((c) => {
        const list = all.filter((e) => (e.company || "会社名なし") === c).sort(byWhen);
        return `<div class="card"><h3>${esc(c)}<small class="hint"> ${list.length}件</small></h3><div class="list">${list.map((e, i) => {
          const prev = i ? list[i - 1] : null; const d = prev && e.total != null && prev.total != null ? e.total - prev.total : null;
          return `<button class="li" data-eo="${esc(e.id)}"><span class="lic">📄</span><span style="min-width:0"><small>${esc(fdate(when(e)))}</small><b>${esc(e.label || "（版の名前なし）")}</b><small>${e.total != null ? `総額 ${esc(man(e.total))}${e.total_tax && e.total_tax !== "不明" ? `（${esc(e.total_tax)}）` : ""}` : "総額 未入力"}${d != null ? `・前の版から ${esc(sgn(d))}` : ""}・明細${(e.lines || []).length}行・仕様${Object.keys(e.specs || {}).length}項目</small></span><span class="chev">›</span></button>`;
        }).join("")}</div>${list.length >= 2 ? `<div class="btns"><button class="btn" data-ever="${esc(c)}">この会社の版どうしをくらべる</button></div>` : ""}</div>`;
      }).join("") : `<div class="card"><p>ハウスメーカーの見積書や仕様書のPDF・写真を入れると、AIが明細・仕様（断熱材・窓・外壁など）・別途の項目を読み取ります。</p>
        <p class="hint">読み取ったあと、<b>会社どうし</b>（同じ間取りの条件の見積もり）と、<b>同じ会社の版どうし</b>（変更のたびの見積もり）を並べて、違う所・書いていない所・打ち合わせで聞くことをまとめられます。金額は見積書に書いてある数字だけを使います。</p></div>`}
      <p class="hint" style="margin-top:12px">AIでの読み取りとまとめは、押すたびにAIの料金（Anthropic）がかかります。${spent() ? `これまで約${spent()}円。` : ""}見積もりは家族のアカウントとも共有されます。${X.session() ? "" : "読み取りと共有には、右上の⚙︎（設定）でログインしてください。"}</p>`;
    $("#esAdd").onclick = addFlow;
    $("#esHand").onclick = () => { const e = { id: uid(), kind: "est", company: "", label: "", lines: [], specs: {}, excluded: [], src: [], created: Date.now(), updated: Date.now() }; ET()[e.id] = e; open = e.id; edit = true; render(); };
    const cb = $("#esCmp"); if (cb) cb.onclick = () => { mode = "cmp"; cmpMode = "companies"; render(); top(); };
    $$("[data-ever]", box).forEach((b) => b.onclick = () => { mode = "cmp"; cmpMode = "versions"; verCo = b.dataset.ever; verA = verB = ""; render(); top(); });
    $$("[data-eo]", box).forEach((b) => b.onclick = () => { open = b.dataset.eo; edit = false; render(); top(); });
  }
  const top = () => { const s = $("#v-est .scroll"); if (s) s.scrollTop = 0; };

  // ── 1件をくわしく ──
  function renderOne(e) {
    const box = $("#ests");
    const sum = lineSum(e); const gap = e.total != null && sum ? e.total - sum : null;
    const specKeys = [...ES_SPECS, ...Object.keys(e.specs || {}).filter((k) => !ES_SPECS.includes(k))];
    const groups = ES_GROUPS.filter((g) => (e.lines || []).some((l) => l.g === g));
    box.innerHTML = `
      <div class="btns" style="margin:0 0 10px"><button class="btn" id="esBack">‹ 見積もり</button><button class="btn" id="esEdit" style="margin-left:auto">直す</button></div>
      <div class="card"><small class="hint">${esc(fdate(when(e)))}</small>
        <h2 style="margin:2px 0 6px;font-size:19px">${esc(e.company || "会社名なし")}</h2><div class="hint">${esc(e.label || "（版の名前なし）")}</div>
        <p style="margin:8px 0 0"><b style="font-size:20px">${e.total != null ? esc(yen(e.total)) : "総額 未入力"}</b> ${e.total_tax && e.total_tax !== "不明" ? `<span class="hint">${esc(e.total_tax)}</span>` : ""}</p>
        ${gap != null && Math.abs(gap) >= 10000 ? `<p class="hint">明細の金額を足すと ${esc(yen(sum))} で、総額と ${esc(yen(Math.abs(gap)))} 違います（消費税・値引き・読み落としのどれかです。元の見積書で確かめてください）。</p>` : ""}
      </div>
      <div class="card"><h3>区分ごとの金額</h3><table class="eqt one">${ES_GROUPS.map((g) => { const s = groupSum(e, g); const n = (e.lines || []).filter((l) => l.g === g).length; return n ? `<tr><th>${esc(g)}</th><td>${s != null ? esc(yen(s)) : "金額なし"} <small class="hint">${n}行</small></td></tr>` : ""; }).join("") || `<tr><td class="hint">明細はまだありません</td></tr>`}</table></div>
      <div class="card"><h3>仕様（見えにくい所のグレード）</h3>${specKeys.some((k) => e.specs?.[k]) ? `<table class="eqt one">${specKeys.filter((k) => e.specs?.[k]).map((k) => `<tr><th>${esc(k)}</th><td>${esc(e.specs[k])}</td></tr>`).join("")}</table>` : ""}
        ${ES_SPECS.some((k) => !e.specs?.[k]) ? `<p style="margin:10px 0 4px"><b>書いていなかった項目</b></p><div style="display:flex;flex-wrap:wrap;gap:6px">${ES_SPECS.filter((k) => !e.specs?.[k]).map((k) => `<span class="tag sell">${esc(k)}</span>`).join("")}</div>
        <p class="hint">書いていない所は、打ち合わせで仕様（メーカー・品番・厚み・性能値）を聞いておくと安心です。仕様書を読み取ると埋まります。</p>` : ""}</div>
      <div class="card"><h3>別途・見積もりに入っていないもの</h3>${(e.excluded || []).length ? `<ul class="mtul">${e.excluded.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>` : `<p class="hint" style="margin:0">見積書に書いていませんでした。地盤改良・外構・照明・カーテン・エアコン・申請費などが入っているか確かめてください。</p>`}</div>
      <div class="card"><h3>明細</h3>${groups.length ? groups.map((g) => { const ls = e.lines.filter((l) => l.g === g); return `<details ${groups.length <= 2 ? "open" : ""}><summary><b>${esc(g)}</b> <span class="hint">${ls.length}行${groupSum(e, g) != null ? `・${esc(yen(groupSum(e, g)))}` : ""}</span></summary><table class="eqt one">${ls.map((l) => `<tr><th>${esc(l.name)}${l.spec ? `<small>${esc(l.spec)}</small>` : ""}</th><td>${l.amount != null ? esc(yen(l.amount)) : `<span class="hint">金額なし</span>`}${l.qty != null ? `<small>${esc(String(l.qty))}${esc(l.unit || "")}</small>` : ""}${l.note ? `<small>${esc(l.note)}</small>` : ""}</td></tr>`).join("")}</table></details>`; }).join("") : `<p class="hint" style="margin:0">明細はまだありません。</p>`}</div>
      ${e.notes ? `<div class="card"><h3>読み取りの注意</h3><p class="hint" style="white-space:pre-wrap;margin:0">${esc(e.notes)}</p></div>` : ""}
      ${e.memo ? `<div class="card"><h3>メモ</h3><p style="white-space:pre-wrap;margin:0">${esc(e.memo)}</p></div>` : ""}
      <div class="card"><h3>元の資料</h3>${(e.src || []).length ? `<div class="btns">${e.src.map((s, i) => s.path ? `<button class="btn" data-esrc="${i}">${esc(s.name || "ファイル")}${s.pages ? `（${esc(s.pages)}ページ）` : ""}を開く</button>` : `<span class="hint">${esc(s.name || "貼り付けた文")}</span>`).join("")}</div>` : `<p class="hint" style="margin:0">手で入れた見積もり</p>`}
        <p class="hint">読み取りはAIなので、決める前に金額と仕様を元の見積書で確かめてください。${e.cost?.yen ? `読み取りの料金 約${Math.round(e.cost.yen)}円。` : ""}</p></div>
      <div class="btns"><button class="btn danger" id="esDel">この見積もりを消す</button></div>`;
    $("#esBack").onclick = () => { open = null; render(); };
    $("#esEdit").onclick = () => { edit = true; render(); top(); };
    $$("[data-esrc]", box).forEach((b) => b.onclick = async () => {
      const s = e.src[+b.dataset.esrc]; const w = window.open("", "_blank");
      const { data, error } = await X.sb().storage.from("house-builder").createSignedUrl(s.path, 3600);
      if (error) { w?.close(); return toast("ファイルを開けませんでした：" + error.message, "ng"); }
      if (w) w.location = data.signedUrl; else location.href = data.signedUrl;
    });
    $("#esDel").onclick = () => modal("この見積もりを消しますか？", `<p>「${esc(nm(e))}」を消します。家族の端末からも消えます。${(e.src || []).some((s) => s.path) ? "入れた見積書のファイルも消えます。" : ""}</p>`, [["no", "やめる", ""], ["del", "消す", "danger"]], async (a) => {
      if (a !== "del") return;
      const paths = (e.src || []).map((s) => s.path).filter(Boolean);
      if (paths.length && X.sb() && X.session()) await X.sb().storage.from("house-builder").remove(paths).catch(() => {});
      delete ET()[e.id]; saveDB(); push(e.id); open = null; render(); toast("消しました");
    });
  }

  // ── 直す ──
  function renderEdit(e) {
    const box = $("#ests");
    const lineTxt = (e.lines || []).map((l) => [l.g, l.name, l.spec || "", l.amount ?? "", l.note || ""].join("｜")).join("\n");
    box.innerHTML = `
      <div class="btns" style="margin:0 0 10px"><button class="btn" id="esBack">‹ もどる</button></div>
      <div class="card form">
        <div class="row2"><div><label>会社</label><input id="eeCo" list="eeCoL" value="${esc(e.company || "")}" placeholder="例：ヤザワランバー"><datalist id="eeCoL">${companies().map((c) => `<option value="${esc(c)}">`).join("")}</datalist></div>
          <div><label>版の名前</label><input id="eeLb" value="${esc(e.label || "")}" placeholder="例：第2回見積（窓の変更後）"></div></div>
        <div class="row2"><div><label>見積の日付</label><input id="eeDt" type="date" value="${esc(/^\d{4}-\d{2}-\d{2}$/.test(e.date || "") ? e.date : "")}"></div>
          <div><label>総額（円）</label><input id="eeTt" inputmode="numeric" value="${esc(e.total ?? "")}"></div></div>
        <div class="row"><label>税</label><select id="eeTx">${["不明", "税込", "税抜"].map((k) => `<option ${(e.total_tax || "不明") === k ? "selected" : ""}>${k}</option>`).join("")}</select></div>
        <div class="row"><label>仕様（1行に「項目：中身」。項目名は ${esc(ES_SPECS.slice(0, 4).join("・"))} など）</label><textarea id="eeSp" rows="8">${esc(Object.entries(e.specs || {}).map(([k, v]) => `${k}：${v}`).join("\n"))}</textarea></div>
        <div class="row"><label>別途・見積もりに入っていないもの（1行に1つ）</label><textarea id="eeEx" rows="4">${esc((e.excluded || []).join("\n"))}</textarea></div>
        <div class="row"><label>明細（1行に「区分｜項目｜仕様｜金額｜備考」。区分は ${esc(ES_GROUPS.join("、"))}）</label><textarea id="eeLn" rows="10" style="font-size:12.5px">${esc(lineTxt)}</textarea></div>
        <div class="row"><label>メモ</label><textarea id="eeMm" rows="3">${esc(e.memo || "")}</textarea></div>
        <button class="btn pri big" id="eeSave">保存</button>
      </div>`;
    $("#esBack").onclick = () => { if (!e.company && !e.label && !(e.lines || []).length && !e.saved) { delete ET()[e.id]; open = null; } edit = false; render(); };
    const num = (v) => { v = String(v).replace(/[,，円\s¥￥]/g, "").replace(/^[▲△]/, "-"); return v === "" || !isFinite(+v) ? null : Math.round(+v); };
    $("#eeSave").onclick = () => {
      const specs = {};
      for (const x of $("#eeSp").value.split("\n")) { const m = x.match(/^\s*([^：:]+)[：:]\s*(.+)$/); if (m) specs[m[1].trim()] = m[2].trim(); }
      const lines = $("#eeLn").value.split("\n").map((x) => x.split(/[｜|]/).map((s) => s.trim())).filter((p) => p.length >= 2 && p[1]).map((p) => ({
        g: ES_GROUPS.includes(p[0]) ? p[0] : "その他", name: p[1], spec: p[2] || "", amount: num(p[3] || ""), note: p[4] || "", qty: null, unit: "", page: null,
      }));
      // 直す前の行の数量・単位・ページは、同じ項目なら残す
      for (const l of lines) { const o = (e.lines || []).find((x) => x.g === l.g && x.name === l.name); if (o) { l.qty = o.qty ?? null; l.unit = o.unit || ""; l.page = o.page ?? null; } }
      Object.assign(e, {
        company: $("#eeCo").value.trim(), label: $("#eeLb").value.trim(), date: $("#eeDt").value || e.date || "", total: num($("#eeTt").value), total_tax: $("#eeTx").value,
        specs, excluded: $("#eeEx").value.split("\n").map((x) => x.replace(/^[・\-•\s]+/, "").trim()).filter(Boolean), lines, memo: $("#eeMm").value.trim(), saved: true,
      });
      edit = false; touch(e); toast("保存しました"); render();
    };
  }

  // ── 見積書を読み取る ──
  function parsePages(s, n) {
    const out = new Set();
    for (const part of String(s || "").replace(/[０-９]/g, (c) => String.fromCharCode(c.charCodeAt(0) - 0xfee0)).split(/[,、\s]+/)) {
      const m = part.match(/^(\d+)(?:[-~〜ー－](\d+))?$/); if (!m) continue;
      const a = +m[1], b = m[2] ? +m[2] : a;
      for (let i = Math.max(1, a); i <= Math.min(n, b); i++) out.add(i);
    }
    return [...out].sort((x, y) => x - y);
  }
  const rangeTxt = (use) => use.length > 1 && use[use.length - 1] - use[0] === use.length - 1 ? `${use[0]}〜${use[use.length - 1]}` : use.join(",");
  async function pdfPagesOf(file, want) {
    const lib = await loadPdfJs();
    const doc = await lib.getDocument({ data: await file.arrayBuffer() }).promise;
    const sel = parsePages(want, doc.numPages);
    const use = (sel.length ? sel : Array.from({ length: doc.numPages }, (_, i) => i + 1)).slice(0, MAX_PAGES);
    return { doc, use, total: doc.numPages };
  }
  async function renderPdfPage(doc, i) {
    const page = await doc.getPage(i); const vp0 = page.getViewport({ scale: 1 });
    const scale = Math.min(3, 1800 / Math.max(vp0.width, vp0.height)); const vp = page.getViewport({ scale });
    const c = document.createElement("canvas"); c.width = vp.width; c.height = vp.height;
    const g = c.getContext("2d"); g.fillStyle = "#fff"; g.fillRect(0, 0, c.width, c.height);
    await page.render({ canvasContext: g, viewport: vp }).promise;
    const img = c.toDataURL("image/jpeg", 0.82).split(",")[1];
    const tc = await page.getTextContent().catch(() => null);
    const text = tc ? tc.items.map((x) => x.str).join(" ").replace(/\s+/g, " ").trim() : "";
    c.width = c.height = 0;
    return { img, text: text.slice(0, 12000) };
  }
  async function addFlow() {
    if (!X.session()) return toast("読み取るにはログインが必要です（右上の⚙︎）", "ng");
    if (!(await ensureMember())) return;
    busy("準備しています…"); await loadPrice(); unbusy();
    const per = readYen(1), last = ests().sort(byWhen).slice(-1)[0];
    const m = modal("見積書を読み取る", `
      <div class="form">
        <div class="row2"><div><label>会社</label><input id="eaCo" list="eaCoL" value="${esc(last?.company || "")}" placeholder="例：ヤザワランバー"><datalist id="eaCoL">${companies().map((c) => `<option value="${esc(c)}">`).join("")}</datalist></div>
          <div><label>版の名前</label><input id="eaLb" placeholder="例：第2回見積・窓の変更後"></div></div>
        <div class="row"><label>見積書・仕様書のPDFや写真（いくつでも）</label><input type="file" id="eaFile" accept="application/pdf,image/*" multiple></div>
        <div class="row"><label>PDFのページ（例：1-12, 20。空ならぜんぶ・${MAX_PAGES}ページまで）</label><input id="eaPg" placeholder="約款や会社案内のページは外すと安くなります"></div>
        <div class="row"><label>または文を貼り付け</label><textarea id="eaTxt" rows="3" placeholder="見積書の明細や仕様の文"></textarea></div>
        <p class="hint" id="eaInfo"></p>
      </div>
      <p class="hint"><b>料金がかかります</b>：AIの料金が${per ? `1ページ 約${per}円` : "ページ数に応じて"}かかります（${PAGES_PER_CALL}ページずつ読みます）。金額は見積書に書いてある数字だけを読み、書いていなければ空のままにします。</p>`,
      [["no", "やめる", ""], ["go", "読み取る", "pri"]], (a) => { if (a === "go") runRead(form); });
    const form = {};
    const sync = () => Object.assign(form, { company: $("#eaCo", m).value.trim(), label: $("#eaLb", m).value.trim(), files: [...$("#eaFile", m).files], pg: $("#eaPg", m).value, text: $("#eaTxt", m).value.trim() });
    const info = async () => {
      sync(); let n = 0, names = [];
      try {
        for (const f of form.files) {
          if (/pdf$/i.test(f.type) || /\.pdf$/i.test(f.name)) { const { use, total } = await pdfPagesOf(f, form.pg); n += use.length; names.push(`${f.name}：${use.length}ページ${total > use.length ? `（全${total}ページ中）` : ""}`); }
          else { n += 1; names.push(f.name); }
        }
      } catch { names.push("PDFを開けませんでした"); }
      if (form.text.length >= 20) n += Math.ceil(form.text.length / 12000);
      const y = readYen(n);
      $("#eaInfo", m).innerHTML = n ? `${esc(names.join("、"))}${names.length ? "<br>" : ""}読むのは <b>${n}ページ分</b>（AIを${Math.ceil(n / PAGES_PER_CALL)}回）${y ? `・料金 <b>約${y}円</b>` : ""}` : "";
    };
    ["#eaFile", "#eaPg", "#eaTxt"].forEach((s) => $(s, m).addEventListener("change", info));
    $("#eaPg", m).addEventListener("input", () => { clearTimeout(info.t); info.t = setTimeout(info, 500); });
    $$("input,textarea", m).forEach((i) => i.addEventListener("input", sync));
    $$("[data-act]", m).forEach((b) => b.addEventListener("pointerdown", sync, true));
    sync();
  }
  async function runRead(form) {
    if (!form.files.length && form.text.length < 20) return toast("ファイルか文を入れてください", "ng");
    busy("見積書を開いています…");
    try {
      // 1) ページを「読む単位」にする（PDFは1ページずつ画像＋文字、写真は1枚1ページ、貼り付けた文は12,000字ずつ）
      const units = []; const srcs = [];
      for (let k = 0; k < form.files.length; k++) {
        const f = form.files[k];
        if (/pdf$/i.test(f.type) || /\.pdf$/i.test(f.name)) {
          const { doc, use } = await pdfPagesOf(f, form.pg);
          for (let j = 0; j < use.length; j++) {
            busyMsg(`${f.name} のページを用意しています…（${j + 1}/${use.length}）`);
            const r = await renderPdfPage(doc, use[j]); units.push({ img: r.img, text: r.text, page: use[j], file: f.name });
          }
          srcs.push({ kind: "pdf", name: f.name, pages: rangeTxt(use), file: f });
        } else {
          busyMsg(`${f.name} を用意しています…`);
          units.push({ img: await imgToJpeg(f, 1800, 0.85), text: "", page: null, file: f.name }); srcs.push({ kind: "image", name: f.name, file: f });
        }
      }
      for (let i = 0; i < form.text.length; i += 12000) units.push({ img: null, text: form.text.slice(i, i + 12000), page: null, file: "貼り付けた文" });
      if (form.text) srcs.push({ kind: "text", name: "貼り付けた文" });
      if (units.length > MAX_PAGES + 4) throw new Error(`一度に読めるのは${MAX_PAGES}ページまでです。ページを指定して分けてください`);
      // 2) 数ページずつAIに渡す（2つずつ同時に）
      const batches = []; for (let i = 0; i < units.length; i += PAGES_PER_CALL) batches.push(units.slice(i, i + PAGES_PER_CALL));
      const results = new Array(batches.length); let done = 0;
      const one = async (bi) => {
        const b = batches[bi]; const pages = b.map((u) => u.page).filter(Boolean);
        const body = { action: "estimateRead", company: form.company, part: `全${units.length}ページ分のうち${bi * PAGES_PER_CALL + 1}〜${bi * PAGES_PER_CALL + b.length}`,
          images: b.filter((u) => u.img).map((u) => u.img), pages: b.filter((u) => u.img).map((u) => u.page || 0),
          text: b.map((u) => (u.text ? `［${u.file}${u.page ? ` ${u.page}ページ` : ""}］${u.text}` : "")).filter(Boolean).join("\n") };
        for (let t = 0; t < 2; t++) {
          try { results[bi] = await callAI(body); break; } catch (e) { if (t) results[bi] = { failed: true, err: e.message, label: `${b[0].file}${pages.length ? ` ${rangeTxt(pages)}ページ` : ""}` }; }
        }
        done++; busyMsg(`AIが明細と仕様を読み取っています…（${done}/${batches.length}）`);
      };
      busyMsg(`AIが明細と仕様を読み取っています…（0/${batches.length}）`);
      let next = 0; await Promise.all(Array.from({ length: Math.min(CONCURRENCY, batches.length) }, async () => { while (next < batches.length) await one(next++); }));
      const ok = results.filter((r) => r && !r.failed);
      if (!ok.length) throw new Error(results[0]?.err || "読み取れませんでした");
      // 3) まとめる
      const merged = merge(ok);
      merged.failed = results.filter((r) => r?.failed).map((r) => `${r.label}（${r.err}）`);
      // 4) 元のファイルを家族だけの保存場所に置く
      const id = uid(); const saved = [];
      for (const s of srcs) {
        if (!s.file || s.file.size > 30 * 1024 * 1024) { saved.push({ kind: s.kind, name: s.name, pages: s.pages }); continue; }
        busyMsg("見積書を保存しています…");
        const ext = (s.name.split(".").pop() || "bin").toLowerCase().replace(/[^a-z0-9]/g, "") || "bin";
        const path = `estimate/${id}/${saved.length}.${ext}`;
        const { error } = await X.sb().storage.from("house-builder").upload(path, s.file, { contentType: s.file.type || "application/octet-stream", upsert: false });
        saved.push({ kind: s.kind, name: s.name, pages: s.pages, ...(error ? {} : { path }) });
      }
      unbusy(); confirmFlow(id, form, merged, saved);
    } catch (e) { unbusy(); toast("読み取れませんでした：" + (e.message || e), "ng"); }
  }
  function merge(list) {
    const out = { company: "", title: "", date: "", totals: [], lines: [], specs: {}, excluded: [], notes: [], cost: 0, model: "" };
    const seen = new Set();
    for (const r of list) {
      out.company ||= r.company || ""; out.title ||= r.title || ""; out.date ||= r.date || ""; out.model ||= r.model || "";
      out.totals.push(...(r.totals || []));
      for (const l of r.lines || []) { const k = `${l.g}|${norm(l.name)}|${l.amount}|${norm(l.spec)}`; if (seen.has(k)) continue; seen.add(k); out.lines.push(l); }
      for (const s of r.specs || []) {
        const key = ES_SPECS.find((k) => norm(k) === norm(s.key)) || s.key;
        const cur = out.specs[key]; if (!cur) out.specs[key] = s.value; else if (!norm(cur).includes(norm(s.value))) out.specs[key] = `${cur} / ${s.value}`;
      }
      for (const x of r.excluded || []) if (!out.excluded.some((y) => norm(y) === norm(x))) out.excluded.push(x);
      if (r.notes) out.notes.push(r.notes);
      out.cost += r.cost?.yen || 0;
    }
    // 総額の候補：「総額・合計・御見積金額」の中でいちばん大きい数字
    const tot = out.totals.filter((t) => /総額|総合計|合計|御?見積金額|お見積金額|請負金額|工事価格/.test(t.label) && !/小計|本体|付帯|別途/.test(t.label)).sort((a, b) => b.amount - a.amount)[0];
    out.total = tot ? tot.amount : null; out.total_tax = tot ? (tot.tax || (/税込/.test(tot.label) ? "税込" : /税抜/.test(tot.label) ? "税抜" : "不明")) : "不明";
    return out;
  }
  function confirmFlow(id, form, r, src) {
    const m = modal("読み取った見積もり", `
      <div class="form">
        <div class="row2"><div><label>会社</label><input id="ecCo" list="ecCoL" value="${esc(form.company || r.company)}"><datalist id="ecCoL">${companies().map((c) => `<option value="${esc(c)}">`).join("")}</datalist></div>
          <div><label>版の名前</label><input id="ecLb" value="${esc(form.label || r.title)}"></div></div>
        <div class="row2"><div><label>見積の日付</label><input id="ecDt" type="date" value="${esc(/^\d{4}-\d{2}-\d{2}$/.test(r.date) ? r.date : "")}"></div>
          <div><label>総額（円）</label><input id="ecTt" inputmode="numeric" value="${esc(r.total ?? "")}"></div></div>
      </div>
      <p>明細 <b>${r.lines.length}行</b>・仕様 <b>${Object.keys(r.specs).length}項目</b>・別途 <b>${r.excluded.length}件</b>を読み取りました。${r.cost ? `<span class="hint">（料金 約${Math.round(r.cost)}円）</span>` : ""}</p>
      ${r.totals.length ? `<p class="hint">見積書にあった合計：${r.totals.slice(0, 6).map((t) => `${esc(t.label)} ${esc(yen(t.amount))}`).join("、")}</p>` : `<p class="hint">総額が見つかりませんでした。わかれば入れてください。</p>`}
      ${r.failed.length ? `<p class="hint" style="color:var(--ng)">読めなかった所：${esc(r.failed.join("、"))}。あとで「直す」で足せます。</p>` : ""}
      ${r.notes.length ? `<p class="hint">${esc(r.notes.join(" "))}</p>` : ""}`,
      [["no", "保存しない", ""], ["go", "保存する", "pri"]], (a) => {
        if (a !== "go") { const paths = src.map((s) => s.path).filter(Boolean); if (paths.length) X.sb().storage.from("house-builder").remove(paths).catch(() => {}); return; }
        const num = (v) => { v = String(v).replace(/[,，円\s]/g, ""); return v === "" || !isFinite(+v) ? null : Math.round(+v); };
        const e = { id, kind: "est", company: vals.co, label: vals.lb, date: vals.dt || "", total: num(vals.tt), total_tax: r.total_tax || "不明",
          lines: r.lines, specs: r.specs, excluded: r.excluded, totals: r.totals, notes: [...r.notes, ...(r.failed.length ? [`読めなかった所：${r.failed.join("、")}`] : [])].join("\n"),
          src, cost: r.cost ? { yen: Math.round(r.cost * 10) / 10 } : null, model: r.model, saved: true, created: Date.now() };
        touch(e); open = e.id; edit = false; mode = "list"; render(); top(); toast("保存しました");
      });
    const vals = {};
    const sync = () => Object.assign(vals, { co: $("#ecCo", m).value.trim(), lb: $("#ecLb", m).value.trim(), dt: $("#ecDt", m).value, tt: $("#ecTt", m).value });
    sync(); $$("input", m).forEach((i) => i.addEventListener("input", sync));
  }

  // ── くらべる ──
  function renderCmp(box) {
    const all = ests().sort(byWhen);
    const cos = [...new Set(all.map((e) => e.company || "会社名なし"))];
    let body = "";
    if (cmpMode === "companies") {
      // はじめは会社ごとにいちばん新しい版
      if (!pick || !pick.every((id) => ET()[id])) pick = cos.map((c) => all.filter((e) => (e.company || "会社名なし") === c).slice(-1)[0]?.id).filter(Boolean).slice(0, 5);
      const list = pick.map((id) => ET()[id]).filter(Boolean).sort(byWhen);
      body = `<div class="card"><h3>くらべる見積もり<small class="hint">（5つまで）</small></h3><div class="mtpick">${all.map((e) => `<label><input type="checkbox" data-epk="${esc(e.id)}" ${pick.includes(e.id) ? "checked" : ""}><span><b>${esc(e.company || "会社名なし")}</b><small>${esc(e.label || "")}${e.label && when(e) ? "・" : ""}${esc(fdate(when(e)))}${e.total != null ? `・${esc(man(e.total))}` : ""}</small></span></label>`).join("")}</div></div>
        ${list.length >= 2 ? cmpTable(list) + aiCard("companies", list) : `<div class="card"><p class="hint" style="margin:0">2つ以上選ぶと並べて比べます。</p></div>`}`;
    } else {
      const vc = cos.includes(verCo) ? verCo : cos.find((c) => all.filter((e) => (e.company || "会社名なし") === c).length >= 2) || cos[0];
      verCo = vc;
      const vs = all.filter((e) => (e.company || "会社名なし") === vc);
      if (!vs.some((e) => e.id === verA) || !vs.some((e) => e.id === verB) || verA === verB) { verA = vs[vs.length - 2]?.id || ""; verB = vs[vs.length - 1]?.id || ""; }
      const a = ET()[verA], b = ET()[verB];
      const opt = (sel) => vs.map((e) => `<option value="${esc(e.id)}" ${e.id === sel ? "selected" : ""}>${esc(e.label || "（版の名前なし）")}${when(e) ? `（${esc(fdate(when(e)))}）` : ""}</option>`).join("");
      body = `<div class="card form"><div class="row"><label>会社</label><select id="evCo">${cos.map((c) => `<option ${c === vc ? "selected" : ""}>${esc(c)}</option>`).join("")}</select></div>
        ${vs.length >= 2 ? `<div class="row2"><div><label>前の版</label><select id="evA">${opt(verA)}</select></div><div><label>あとの版</label><select id="evB">${opt(verB)}</select></div></div>` : `<p class="hint">この会社の見積もりは1つだけです。変更後の見積もりを読み取ると、ここで差分が見られます。</p>`}</div>
        ${a && b && a.id !== b.id ? verDiff(a, b) + aiCard("versions", [a, b]) : ""}`;
    }
    box.innerHTML = `
      <div class="btns" style="margin:0 0 10px"><button class="btn" id="esBack">‹ 見積もり</button></div>
      <h1 class="pg">くらべる</h1>
      <div class="subseg" style="margin:0 0 12px"><div class="seg"><button data-cm="companies" class="${cmpMode === "companies" ? "on" : ""}">会社どうし</button><button data-cm="versions" class="${cmpMode === "versions" ? "on" : ""}">版どうし（変更のたび）</button></div></div>
      ${body}`;
    $("#esBack").onclick = () => { mode = "list"; render(); top(); };
    $$("[data-cm]", box).forEach((b) => b.onclick = () => { cmpMode = b.dataset.cm; render(); });
    $$("[data-epk]", box).forEach((c) => c.onchange = () => {
      const id = c.dataset.epk; pick = pick.filter((x) => x !== id); if (c.checked) pick.push(id);
      if (pick.length > 5) { pick.shift(); } render();
    });
    const dt = $("#esDiff", box); if (dt) dt.onchange = () => { diffOnly = dt.checked; render(); };
    const co = $("#evCo", box); if (co) co.onchange = () => { verCo = co.value; verA = verB = ""; render(); };
    const sa = $("#evA", box); if (sa) sa.onchange = () => { verA = sa.value; render(); };
    const sb2 = $("#evB", box); if (sb2) sb2.onchange = () => { verB = sb2.value; render(); };
    const go = $("#esAi", box); if (go) go.onclick = () => runCmp(go.dataset.mode, go.dataset.ids.split(","));
    const cq = $("#esCopyQ", box); if (cq) cq.onclick = () => copy(cq.dataset.txt);
    $$("[data-eo]", box).forEach((b) => b.onclick = () => { open = b.dataset.eo; edit = false; render(); top(); });
  }
  // 会社どうしの表：総額・区分ごと・仕様・別途
  function cmpTable(list) {
    const n = list.length;
    const totals = list.map((e) => e.total), have = totals.filter((t) => t != null), min = have.length ? Math.min(...have) : null;
    const specKeys = [...ES_SPECS]; for (const e of list) for (const k of Object.keys(e.specs || {})) if (!specKeys.includes(k)) specKeys.push(k);
    const row = (h, vals, { html, diff = true, miss = false, cls = "" } = {}) => {
      const filled = vals.filter((v) => v !== "" && v != null);
      if (!filled.length) return "";
      const differ = diff && n > 1 && new Set(vals.map(norm)).size > 1;
      if (diffOnly && !differ && !cls) return "";
      return `<tr class="${cls}"><th>${esc(h)}</th>${vals.map((v, i) => `<td class="${differ && v !== "" && v != null ? "df" : ""}${v === "" || v == null ? " nd" : ""}">${v === "" || v == null ? (miss ? `<span class="tag sell">書いていない</span>` : `<span class="hint">—</span>`) : html ? html(v, i) : esc(v)}</td>`).join("")}</tr>`;
    };
    const rows = [
      row("総額", totals, { html: (v, i) => `<b>${esc(man(v))}</b>${n > 1 && have.length > 1 && v === min ? ` <span class="tag keep">いちばん安い</span>` : ""}${min != null && v !== min ? `<small>${esc(sgn(v - min))}</small>` : ""}${list[i].total_tax && list[i].total_tax !== "不明" ? `<small>${esc(list[i].total_tax)}</small>` : ""}`, diff: false, cls: "tot" }),
      `<tr><th colspan="${n + 1}" class="esh">区分ごとの金額</th></tr>`,
      ...ES_GROUPS.map((g) => row(g, list.map((e) => groupSum(e, g)), { html: (v) => esc(man(v)), diff: false })),
      `<tr><th colspan="${n + 1}" class="esh">仕様（見えにくい所のグレード）</th></tr>`,
      ...specKeys.map((k) => row(k, list.map((e) => e.specs?.[k] || ""), { miss: true })),
      `<tr><th colspan="${n + 1}" class="esh">別途・入っていないもの</th></tr>`,
      `<tr><th>書いてあるもの</th>${list.map((e) => `<td>${(e.excluded || []).length ? `<ul class="mtul">${e.excluded.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>` : `<span class="tag sell">書いていない</span>`}</td>`).join("")}</tr>`,
    ].join("");
    return `<div class="card eqcard">
      <label class="eqsw"><input type="checkbox" id="esDiff" ${diffOnly ? "checked" : ""}>違うところだけ表示</label>
      <div class="eqwrap"><table class="eqt"><thead><tr><th></th>${list.map((e) => `<th><button data-eo="${esc(e.id)}"><b>${esc(e.company || "会社名なし")}</b><small>${esc(e.label || "")}</small><small class="eqopen">くわしく ›</small></button></th>`).join("")}</tr></thead><tbody>${rows}</tbody></table></div>
      <p class="hint">黄色はほかの見積もりと違う所、<span class="tag sell">書いていない</span>は見積書に書いていなかった所です。会社によって区分の分け方が違うので、区分ごとの金額は目安です。</p>
    </div>`;
  }
  // 版どうしの差分：明細を項目名でつなげて、増えた・なくなった・金額・仕様の変化を出す
  function verDiff(a, b) {
    const key = (l) => norm(l.name);
    const used = new Set(); const pairs = [];
    for (const l of b.lines || []) {
      let j = (a.lines || []).findIndex((x, i) => !used.has(i) && x.g === l.g && key(x) === key(l));
      if (j < 0) j = (a.lines || []).findIndex((x, i) => !used.has(i) && key(x) === key(l));
      if (j >= 0) { used.add(j); pairs.push([a.lines[j], l]); } else pairs.push([null, l]);
    }
    (a.lines || []).forEach((x, i) => { if (!used.has(i)) pairs.push([x, null]); });
    const added = pairs.filter(([x, y]) => !x && y), removed = pairs.filter(([x, y]) => x && !y);
    const money = pairs.filter(([x, y]) => x && y && (x.amount ?? null) !== (y.amount ?? null));
    const spec = pairs.filter(([x, y]) => x && y && norm(x.spec) !== norm(y.spec) && (x.spec || y.spec));
    const specD = [...new Set([...Object.keys(a.specs || {}), ...Object.keys(b.specs || {})])].filter((k) => norm(a.specs?.[k]) !== norm(b.specs?.[k]));
    const exAdd = (b.excluded || []).filter((x) => !(a.excluded || []).some((y) => norm(y) === norm(x)));
    const exGone = (a.excluded || []).filter((x) => !(b.excluded || []).some((y) => norm(y) === norm(x)));
    const d = a.total != null && b.total != null ? b.total - a.total : null;
    const amt = (l) => (l?.amount != null ? yen(l.amount) : "金額なし");
    const li = (h, arr, f) => arr.length ? `<div class="card"><h3>${h}<small class="hint"> ${arr.length}</small></h3><table class="eqt one">${arr.map(f).join("")}</table></div>` : "";
    const gsum = ES_GROUPS.map((g) => [g, groupSum(a, g), groupSum(b, g)]).filter(([, x, y]) => x != null || y != null);
    return `
      <div class="card"><h3>総額</h3><p style="margin:0"><b style="font-size:18px">${esc(man(a.total))} → ${esc(man(b.total))}</b> ${d != null ? `<span class="tag ${d > 0 ? "toss" : d < 0 ? "keep" : ""}">${esc(sgn(d))}</span>` : ""}</p>
        ${gsum.length ? `<table class="eqt one" style="margin-top:8px">${gsum.map(([g, x, y]) => `<tr><th>${esc(g)}</th><td>${esc(man(x))} → ${esc(man(y))}${x != null && y != null && x !== y ? ` <small>${esc(sgn(y - x))}</small>` : ""}</td></tr>`).join("")}</table>` : ""}</div>
      ${li("金額が変わった", money, ([x, y]) => `<tr><th>${esc(y.name)}<small>${esc(y.g)}</small></th><td>${esc(amt(x))} → <b>${esc(amt(y))}</b>${x.amount != null && y.amount != null ? `<small>${esc(sgn(y.amount - x.amount))}</small>` : ""}</td></tr>`)}
      ${li("増えた項目", added, ([, y]) => `<tr><th>${esc(y.name)}<small>${esc(y.g)}${y.spec ? `・${esc(y.spec)}` : ""}</small></th><td>${esc(amt(y))}${y.note ? `<small>${esc(y.note)}</small>` : ""}</td></tr>`)}
      ${li("なくなった項目", removed, ([x]) => `<tr><th>${esc(x.name)}<small>${esc(x.g)}${x.spec ? `・${esc(x.spec)}` : ""}</small></th><td>${esc(amt(x))}</td></tr>`)}
      ${li("仕様が変わった明細", spec, ([x, y]) => `<tr><th>${esc(y.name)}</th><td>${esc(x.spec || "（なし）")} → <b>${esc(y.spec || "（なし）")}</b></td></tr>`)}
      ${li("仕様（グレード）の変化", specD, (k) => `<tr><th>${esc(k)}</th><td>${esc(a.specs?.[k] || "書いていない")} → <b>${esc(b.specs?.[k] || "書いていない")}</b></td></tr>`)}
      ${exAdd.length || exGone.length ? `<div class="card"><h3>別途・入っていないもの</h3>${exAdd.length ? `<p style="margin:0 0 4px"><b>新しく別途になった</b></p><ul class="mtul">${exAdd.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>` : ""}${exGone.length ? `<p style="margin:6px 0 4px"><b>別途ではなくなった</b></p><ul class="mtul">${exGone.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>` : ""}</div>` : ""}
      ${!money.length && !added.length && !removed.length && !spec.length && !specD.length && !exAdd.length && !exGone.length ? `<div class="card"><p class="hint" style="margin:0">明細と仕様に違いは見つかりませんでした。</p></div>` : `<p class="hint">項目名が同じものどうしをつないでいます。名前が変わった項目は「なくなった」と「増えた」の両方に出ます。</p>`}`;
  }
  // AIのまとめ（保存して、見積もりを直すまでは同じものを出す）
  const cmpId = (m, list) => `cmp_${m}_${list.map((e) => e.id).sort().join("_")}`.slice(0, 200);
  function aiCard(m, list) {
    const c = ET()[cmpId(m, list)];
    const stale = c && list.some((e) => (e.updated || 0) > (c.at || 0));
    const y = cmpYen(list); if (!PRICE && X.session()) loadPrice().then(() => { const b = $("#esAi"); if (b && cmpYen(list)) b.textContent = `${c ? "もう一度まとめる" : "AIで違いと聞くことをまとめる"}（約${cmpYen(list)}円）`; });
    const btn = `<button class="btn ${c ? "" : "pri"}" id="esAi" data-mode="${m}" data-ids="${esc(list.map((e) => e.id).join(","))}">${c ? "もう一度まとめる" : "AIで違いと聞くことをまとめる"}${y ? `（約${y}円）` : ""}</button>`;
    if (!c) return `<div class="card"><h3>AIのまとめ</h3><p class="hint">${m === "versions" ? "前の版から変わった所を中身で見て、頼んでいないのに減った・グレードが下がったように見える所、新しく別途になった項目、" : "会社によって名前や分け方が違う項目を中身でそろえて、グレードの違い・抜けている項目・"}打ち合わせで聞くことをまとめます。押すとAIの料金がかかります。</p><div class="btns">${btn}</div></div>`;
    const r = c.result || {}; const L = (i) => { const e = list[i - 1] || ET()[c.ids?.[i - 1]]; return e ? e.company || "会社名なし" : `見積もり${i}`; };
    const qs = r.questions || []; const byCo = {}; for (const q of qs) (byCo[L(q.est)] ||= []).push(q);
    const qtxt = Object.entries(byCo).map(([co, arr]) => `【${co}に聞くこと】\n${arr.map((q, i) => `${i + 1}. ${q.q}`).join("\n")}`).join("\n\n");
    return `<div class="card"><h3>AIのまとめ${stale ? ` <span class="tag sell">見積もりを直したので古いまとめ</span>` : ""}</h3>
        ${r.summary ? `<p style="white-space:pre-wrap">${esc(r.summary)}</p>` : ""}
        <p class="hint">${esc(new Date(c.at).toLocaleString("ja-JP", { month: "numeric", day: "numeric", hour: "2-digit", minute: "2-digit" }))}${c.cost?.yen ? `・料金 約${Math.round(c.cost.yen)}円` : ""}・AIのまとめなので、決める前に見積書と担当の方の話で確かめてください。</p><div class="btns">${btn}</div></div>
      ${(r.changes || []).length ? `<div class="card"><h3>変わった所（AI）</h3><table class="eqt one">${r.changes.map((x) => `<tr><th>${esc(x.item)}<small>${esc(x.kind)}</small></th><td>${esc(x.before || "—")} → <b>${esc(x.after || "—")}</b>${x.note ? `<small>${esc(x.note)}</small>` : ""}</td></tr>`).join("")}</table></div>` : ""}
      ${(r.grades || []).length ? `<div class="card"><h3>グレード・仕様の違い</h3>${r.grades.map((g) => `<div class="esg"><b>${esc(g.topic)}</b> <span class="tag ${g.level === "大" ? "toss" : g.level === "中" ? "sell" : ""}">影響${esc(g.level || "")}</span>${(g.values || []).length ? `<ul class="mtul">${g.values.map((v, i) => `<li><small class="hint">${esc(L(i + 1))}：</small>${esc(v)}</li>`).join("")}</ul>` : ""}<p class="hint" style="margin:2px 0 0">${esc(g.note || "")}</p></div>`).join("")}</div>` : ""}
      ${(r.missing || []).length ? `<div class="card"><h3>抜けている・別途の項目</h3><table class="eqt one">${r.missing.map((x) => `<tr><th>${esc(x.item)}<small>${esc(L(x.est))}</small></th><td>${esc(x.why)}</td></tr>`).join("")}</table></div>` : ""}
      ${qs.length ? `<div class="card"><h3>打ち合わせで聞くこと</h3>${Object.entries(byCo).map(([co, arr]) => `<p style="margin:8px 0 4px"><b>${esc(co)}</b></p><ol class="mtul">${arr.map((q) => `<li>${esc(q.q)}<small class="hint" style="display:block">${esc(q.why || "")}</small></li>`).join("")}</ol>`).join("")}
        <div class="btns"><button class="btn" id="esCopyQ" data-txt="${esc(qtxt)}">聞くことをコピー</button></div></div>` : ""}`;
  }
  async function runCmp(m, ids) {
    if (!X.session()) return toast("まとめるにはログインが必要です（右上の⚙︎）", "ng");
    if (!(await ensureMember())) return;
    const list = ids.map((id) => ET()[id]).filter(Boolean);
    if (list.length < 2) return;
    const y = cmpYen(list);
    modal("AIでまとめますか？", `<p>${list.map((e) => esc(nm(e))).join(" と ")} を比べて、違い・抜け・聞くことをまとめます。</p><p class="hint">AIの料金が${y ? `約${y}円` : "少し"}かかります。</p>`, [["no", "やめる", ""], ["go", `まとめる${y ? `（約${y}円）` : ""}`, "pri"]], async (a) => {
      if (a !== "go") return;
      busy("AIが見積もりを見比べています…（1分ほど）");
      try {
        const slim = list.map((e) => ({ company: e.company, label: e.label, date: when(e), total: e.total, total_tax: e.total_tax, lines: e.lines, specs: e.specs, excluded: e.excluded, memo: e.memo }));
        const r = await callAI({ action: "estimateCompare", mode: m, estimates: slim });
        const id = cmpId(m, list);
        touch({ id, kind: "cmp", mode: m, ids: list.map((e) => e.id), at: Date.now(), result: { summary: r.summary, grades: r.grades, missing: r.missing, changes: r.changes, questions: r.questions }, model: r.model, cost: r.cost });
        unbusy(); render(); toast("まとめました");
      } catch (e) { unbusy(); toast("まとめられませんでした：" + (e.message || e), "ng"); }
    });
  }

  return { render, pull };
}
