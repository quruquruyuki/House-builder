// ───────── 住宅設備くらべ（設備タブ） ─────────
// 1件 = { id, cat, maker, series, grade, model_no, w, d, h, size_note,
//         price, price_kind, price_tax, price_note, quote, quote_note,
//         features[], specs[{label,value}], where, src{kind,name,url,path,pages}, room{plan,rid,name}, chosen, memo, updated }
// 値段は「カタログに書いてある数字（price）」と「自分で入れた見積（quote）」だけを使い、どちらから来たかを表示する。
// クラウドでは hb_equip（家族で共有）、カタログのファイルは Storage「house-builder」の equip/<id>/ に置く
export const EQ_CATS = ["キッチン", "浴室", "トイレ", "洗面", "給湯", "その他"];
const LABELS = {
  "キッチン": ["形（I型・L型・対面など）", "間口", "奥行", "天板", "扉のグレード", "シンク", "水栓", "加熱機器", "レンジフード", "食洗機", "収納", "お手入れ"],
  "浴室": ["サイズ", "浴槽", "床", "壁", "断熱（浴槽・床）", "水栓・シャワー", "換気・乾燥", "窓", "照明", "お手入れ"],
  "トイレ": ["タンク", "便器の素材", "洗浄方式", "洗浄水量", "便座の機能", "自動開閉・自動洗浄", "手洗い", "お手入れ"],
  "洗面": ["間口", "ボウル", "水栓", "鏡・収納", "照明", "お手入れ"],
  "給湯": ["種類", "号数・タンク容量", "追いだき", "床暖房", "停電・断水時", "設置場所"],
  "その他": [],
};
// 部屋の種類から、その部屋に合う設備の種類
const ROOM_HINT = { "キッチン": ["キッチン", "LDK", "ダイニング"], "浴室": ["浴室"], "トイレ": ["トイレ"], "洗面": ["洗面所", "ランドリー"], "給湯": [] };

export function initEquip(X) {
  const { $, $$, esc, toast, busy, busyMsg, unbusy, modal, ensureMember, uid, saveDB, imgToJpeg, loadPdfJs } = X;
  // 設備の読み取りは別の関数「house-builder-equip」で動かす（打合せなどの関数とぶつからないように）
  async function callAI(body) {
    const sb = X.sb(); if (!sb) throw new Error("通信の準備ができていません。ネットにつながっているか確認してください");
    const { data } = await sb.auth.getSession(); const ses = data.session;
    if (!ses) throw new Error("読み取るにはログインしてください（右上の⚙︎）");
    const C = window.MD_CONFIG || {};
    const r = await fetch(`${C.url}/functions/v1/house-builder-equip`, { method: "POST", headers: { "Content-Type": "application/json", Authorization: `Bearer ${ses.access_token}`, apikey: C.key }, body: JSON.stringify(body) });
    const d = await r.json().catch(() => ({}));
    if (!r.ok) throw new Error(d.error || `エラー（${r.status}）`);
    return d;
  }
  const DB = X.DB;
  DB.equip ||= {};
  const ET = () => DB.equip;
  let cat = "キッチン", open = null, edit = false, diffOnly = false;

  // ── 同期 ──
  function touch(e) { e.updated = Date.now(); ET()[e.id] = e; saveDB(); push(e.id); }
  async function push(id) {
    const sb = X.sb(), ses = X.session();
    if (!sb || !ses || !X.member()) return;
    const e = ET()[id];
    const row = e ? { id, user_id: ses.user.id, data: e, deleted: false, updated_at: new Date(e.updated || Date.now()).toISOString() }
      : { id, user_id: ses.user.id, data: {}, deleted: true, updated_at: new Date().toISOString() };
    const { error } = await sb.from("hb_equip").upsert(row);
    if (error) { console.warn(error); X.setSync("設備を保存できませんでした"); }
  }
  async function pull() {
    const sb = X.sb(); if (!sb || !X.session() || !X.member()) return;
    const { data, error } = await sb.from("hb_equip").select("id,data,updated_at,deleted"); if (error) return console.warn(error);
    const remote = new Set();
    for (const r of data || []) {
      remote.add(r.id);
      if (r.deleted) { delete ET()[r.id]; continue; }
      const l = ET()[r.id]; if (!l || (l.updated || 0) < Date.parse(r.updated_at)) ET()[r.id] = r.data;
    }
    for (const id of Object.keys(ET())) if (!remote.has(id)) push(id);
    saveDB(); if (X.view() === "equip") render();
  }

  // ── 表示の部品 ──
  const yen = (n) => (n == null || n === "" || !isFinite(n) ? "" : `${Math.round(+n).toLocaleString("ja-JP")}円`);
  const size = (e) => [e.w, e.d, e.h].some((v) => v) ? `${["幅", "奥行", "高さ"].map((k, i) => [e.w, e.d, e.h][i] ? `${k}${Math.round([e.w, e.d, e.h][i]).toLocaleString("ja-JP")}` : "").filter(Boolean).join("×")}mm` : "";
  const sizeTxt = (e) => [size(e), e.size_note].filter(Boolean).join("・");
  const nm = (e) => [e.maker, e.series].filter(Boolean).join(" ") || e.model_no || "（名前なし）";
  // 使う値段：見積を入れていれば見積、なければカタログの値段
  const priceOf = (e) => (e.quote != null && e.quote !== "" ? +e.quote : e.price != null && e.price !== "" ? +e.price : null);
  const priceLbl = (e) => e.quote != null && e.quote !== "" ? `見積（自分で入力）${e.quote_note ? `・${e.quote_note}` : ""}`
    : e.price != null && e.price !== "" ? `カタログの${e.price_kind || "値段"}${e.price_tax && e.price_tax !== "不明" ? `・${e.price_tax}` : ""}` : "";
  const srcTxt = (s) => !s ? "" : s.kind === "url" ? "商品ページ" : s.kind === "text" ? "貼り付けた文" : `${s.name || "ファイル"}${s.pages ? `（${s.pages}ページ）` : ""}`;
  const norm = (v) => String(v ?? "").replace(/[\s　]/g, "").replace(/[Ａ-Ｚａ-ｚ０-９]/g, (c) => String.fromCharCode(c.charCodeAt(0) - 0xfee0)).toLowerCase();
  const rooms = () => {
    const P = X.P(), out = [];
    (P.floors || []).forEach((f, fi) => (f.rooms || []).forEach((r) => out.push({ rid: r.id, name: `${fi + 1}F ${r.name || r.type}`, type: r.type })));
    return out;
  };
  const roomName = (e) => {
    if (!e.room?.rid) return "";
    const P = X.P(); if (e.room.plan && e.room.plan !== P.id) return `${e.room.name}（別の案）`;
    const r = rooms().find((x) => x.rid === e.room.rid); return r ? r.name : `${e.room.name}（今の間取りにない部屋）`;
  };

  // ── 一覧と比べる表 ──
  function render() {
    const box = $("#equips"); if (!box) return;
    if (open && ET()[open]) return renderOne(ET()[open]);
    open = null;
    const all = Object.values(ET());
    const cnt = (k) => all.filter((e) => e.cat === k).length;
    const list = all.filter((e) => e.cat === cat).sort((a, b) => (b.chosen ? 1 : 0) - (a.chosen ? 1 : 0) || (a.created || a.updated || 0) - (b.created || b.updated || 0));
    box.innerHTML = `
      <h1 class="pg">設備くらべ<small>${all.length}</small></h1>
      <div class="filt">${EQ_CATS.map((k) => `<button class="tb ${cat === k ? "on" : ""}" data-ec="${esc(k)}">${esc(k)}${cnt(k) ? ` ${cnt(k)}` : ""}</button>`).join("")}</div>
      <div class="btns" style="margin:0 0 12px"><button class="btn pri" id="eqAdd">＋ カタログから足す</button><button class="btn" id="eqHand">＋ 手で足す</button></div>
      ${list.length ? table(list) : `<div class="card"><p class="hint">${esc(cat)}のカタログのPDF・写真・商品ページのURLを入れると、メーカーごとのサイズ・機能・値段を読み取って横に並べ、違うところを黄色にします。値段はカタログに書いてある数字か、自分で入れた見積だけを使います。</p></div>`}
      ${roomCard(all)}
      <p class="hint" style="margin-top:12px">設備の候補は家族のアカウントとも共有されます。${X.session() ? "" : "読み取りと共有には、右上の⚙︎（設定）でログインしてください。"}</p>`;
    $$("[data-ec]", box).forEach((b) => b.onclick = () => { cat = b.dataset.ec; render(); });
    $("#eqAdd").onclick = addFlow;
    $("#eqHand").onclick = () => { const e = { id: uid(), cat, features: [], specs: [], created: Date.now(), updated: Date.now() }; ET()[e.id] = e; open = e.id; edit = true; render(); };
    const dt = $("#eqDiff"); if (dt) dt.onchange = () => { diffOnly = dt.checked; render(); };
    $$("[data-eo]", box).forEach((b) => b.onclick = () => { open = b.dataset.eo; edit = false; render(); $("#v-equip .scroll").scrollTop = 0; });
  }
  function table(list) {
    const n = list.length;
    // 行：決まった項目 → 資料にあったほかの項目
    const order = [...LABELS[cat] || []];
    for (const e of list) for (const s of e.specs || []) if (!order.includes(s.label)) order.push(s.label);
    const spec = (e, l) => (e.specs || []).find((s) => s.label === l)?.value || "";
    const prices = list.map(priceOf), min = Math.min(...prices.filter((p) => p != null));
    const rows = [
      { h: "品番", v: (e) => e.model_no || "" },
      { h: "グレード", v: (e) => e.grade || "" },
      { h: "サイズ", v: sizeTxt },
      { h: "値段", v: (e) => yen(priceOf(e)), html: (e, i) => prices[i] == null ? "" : `<b>${yen(prices[i])}</b>${n > 1 && prices.filter((p) => p != null).length > 1 && prices[i] === min ? ` <span class="tag keep">いちばん安い</span>` : ""}<small>${esc(priceLbl(e))}</small>${e.price_note && e.quote == null ? `<small>${esc(e.price_note)}</small>` : ""}` },
      ...order.map((l) => ({ h: l, v: (e) => spec(e, l) })),
      { h: "主な機能", v: (e) => (e.features || []).join("、"), html: (e) => (e.features || []).length ? `<ul class="mtul">${e.features.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>` : "" },
      { h: "部屋", v: roomName },
      { h: "出典", v: () => "", same: true, html: (e) => esc(srcTxt(e.src)) },
    ];
    const body = rows.map((r) => {
      const vals = list.map(r.v), filled = vals.filter((v) => v !== "");
      if (!filled.length && r.h !== "値段") return "";
      const differ = !r.same && n > 1 && new Set(vals.map(norm)).size > 1;
      if (diffOnly && !differ && r.h !== "値段") return "";
      return `<tr><th>${esc(r.h)}</th>${list.map((e, i) => `<td class="${differ && vals[i] !== "" ? "df" : ""}${differ && vals[i] === "" ? " nd" : ""}">${r.html ? r.html(e, i) : esc(vals[i]) || `<span class="hint">—</span>`}</td>`).join("")}</tr>`;
    }).join("");
    return `<div class="card eqcard">
      ${n > 1 ? `<label class="eqsw"><input type="checkbox" id="eqDiff" ${diffOnly ? "checked" : ""}>違うところだけ表示</label>` : ""}
      <div class="eqwrap"><table class="eqt"><thead><tr><th></th>${list.map((e) => `<th><button data-eo="${esc(e.id)}">${e.chosen ? `<span class="tag placed">決めた</span><br>` : ""}<b>${esc(nm(e))}</b>${e.grade ? `<small>${esc(e.grade)}</small>` : ""}<small class="eqopen">くわしく ›</small></button></th>`).join("")}</tr></thead><tbody>${body}</tbody></table></div>
      ${n > 1 ? `<p class="hint">黄色はほかの候補と違うところです。「—」はその資料に書いていなかった項目です。</p>` : `<p class="hint">候補を2つ以上入れると、違うところが黄色になります。</p>`}
    </div>`;
  }
  // 間取りの部屋ごとに、決めた設備（なければ候補）を並べる
  function roomCard(all) {
    const rs = rooms(), P = X.P();
    const linked = all.filter((e) => e.room?.rid && (!e.room.plan || e.room.plan === P.id));
    const need = rs.filter((r) => EQ_CATS.some((k) => (ROOM_HINT[k] || []).includes(r.type)));
    if (!linked.length && !need.length) return "";
    const ids = [...new Set([...need.map((r) => r.rid), ...linked.map((e) => e.room.rid)])];
    return `<div class="card"><h3>間取りの部屋と設備<small class="hint">（案「${esc(P.name)}」）</small></h3><div class="eqrooms">${ids.map((rid) => {
      const r = rs.find((x) => x.rid === rid); const es = linked.filter((e) => e.room.rid === rid);
      const ch = es.filter((e) => e.chosen);
      return `<div><b>${esc(r ? r.name : "（今の間取りにない部屋）")}</b><span>${es.length ? (ch.length ? ch : es).map((e) => `<button class="tb ${e.chosen ? "on" : ""}" data-eo="${esc(e.id)}">${esc(e.cat)}：${esc(nm(e))}${e.chosen ? "" : "（候補）"}</button>`).join(" ") : `<span class="hint">まだつながっていません</span>`}</span></div>`;
    }).join("")}</div><p class="hint">候補の「くわしく」から部屋を選ぶと、ここに出ます。</p></div>`;
  }

  // ── 1件をくわしく・直す ──
  function renderOne(e) {
    const box = $("#equips");
    if (edit) {
      const rs = rooms(), P = X.P();
      box.innerHTML = `
        <div class="btns" style="margin:0 0 10px"><button class="btn" id="eqBack">‹ もどる</button></div>
        <div class="card form">
          <div class="row2"><div><label>種類</label><select id="ecCat">${EQ_CATS.map((k) => `<option ${e.cat === k ? "selected" : ""}>${k}</option>`).join("")}</select></div>
            <div><label>メーカー</label><input id="ecMk" value="${esc(e.maker || "")}" placeholder="例：LIXIL"></div></div>
          <div class="row2"><div><label>シリーズ</label><input id="ecSr" value="${esc(e.series || "")}"></div><div><label>グレード・プラン</label><input id="ecGr" value="${esc(e.grade || "")}"></div></div>
          <div class="row"><label>品番</label><input id="ecNo" value="${esc(e.model_no || "")}"></div>
          <div class="row3"><div><label>幅（mm）</label><input id="ecW" inputmode="numeric" value="${esc(e.w ?? "")}"></div><div><label>奥行（mm）</label><input id="ecD" inputmode="numeric" value="${esc(e.d ?? "")}"></div><div><label>高さ（mm）</label><input id="ecH" inputmode="numeric" value="${esc(e.h ?? "")}"></div></div>
          <div class="row"><label>サイズの補足</label><input id="ecSz" value="${esc(e.size_note || "")}" placeholder="例：1616サイズ"></div>
          <div class="row2"><div><label>カタログの値段（円）</label><input id="ecPr" inputmode="numeric" value="${esc(e.price ?? "")}"></div>
            <div><label>値段の種類</label><select id="ecPk">${["", "定価", "見積", "割引後"].map((k) => `<option value="${k}" ${(e.price_kind || "") === k ? "selected" : ""}>${k || "（なし）"}</option>`).join("")}</select></div></div>
          <div class="row2"><div><label>税</label><select id="ecTx">${["不明", "税込", "税抜"].map((k) => `<option ${(e.price_tax || "不明") === k ? "selected" : ""}>${k}</option>`).join("")}</select></div>
            <div><label>値段に入っているもの</label><input id="ecPn" value="${esc(e.price_note || "")}" placeholder="例：基本プラン・工事費別"></div></div>
          <div class="row2"><div><label>ハウスメーカーの見積（円）</label><input id="ecQ" inputmode="numeric" value="${esc(e.quote ?? "")}" placeholder="入れるとこちらを使います"></div>
            <div><label>見積のメモ</label><input id="ecQn" value="${esc(e.quote_note || "")}" placeholder="例：ヤザワランバー 12/19"></div></div>
          <div class="row"><label>主な機能（1行に1つ）</label><textarea id="ecFt" rows="4">${esc((e.features || []).join("\n"))}</textarea></div>
          <div class="row"><label>仕様（1行に「項目：中身」）</label><textarea id="ecSp" rows="6" placeholder="${esc((LABELS[e.cat] || []).slice(0, 3).map((l) => `${l}：`).join("\n"))}">${esc((e.specs || []).map((s) => `${s.label}：${s.value}`).join("\n"))}</textarea></div>
          <div class="row"><label>つなげる部屋（案「${esc(P.name)}」）</label><select id="ecRm"><option value="">（つなげない）</option>${rs.map((r) => `<option value="${esc(r.rid)}" ${e.room?.rid === r.rid ? "selected" : ""}>${esc(r.name)}</option>`).join("")}${e.room?.rid && !rs.some((r) => r.rid === e.room.rid) ? `<option value="${esc(e.room.rid)}" selected>${esc(roomName(e))}</option>` : ""}</select></div>
          <div class="row"><label>メモ</label><textarea id="ecMm" rows="3">${esc(e.memo || "")}</textarea></div>
          <button class="btn pri big" id="ecSave">保存</button>
        </div>`;
      $("#eqBack").onclick = () => { if (!e.maker && !e.series && !e.model_no && !e.src && !e.saved) { delete ET()[e.id]; open = null; } edit = false; render(); };
      const num = (id) => { const v = $(id).value.replace(/[,，円\s]/g, ""); return v === "" || !isFinite(+v) ? null : +v; };
      $("#ecSave").onclick = () => {
        const rid = $("#ecRm").value; const r = rs.find((x) => x.rid === rid);
        Object.assign(e, {
          cat: $("#ecCat").value, maker: $("#ecMk").value.trim(), series: $("#ecSr").value.trim(), grade: $("#ecGr").value.trim(), model_no: $("#ecNo").value.trim(),
          w: num("#ecW"), d: num("#ecD"), h: num("#ecH"), size_note: $("#ecSz").value.trim(),
          price: num("#ecPr"), price_kind: $("#ecPk").value, price_tax: $("#ecTx").value, price_note: $("#ecPn").value.trim(),
          quote: num("#ecQ"), quote_note: $("#ecQn").value.trim(),
          features: $("#ecFt").value.split("\n").map((x) => x.replace(/^[・\-•\s]+/, "").trim()).filter(Boolean),
          specs: $("#ecSp").value.split("\n").map((x) => { const m = x.match(/^\s*([^：:]+)[：:]\s*(.*)$/); return m ? { label: m[1].trim(), value: m[2].trim() } : null; }).filter((s) => s && s.value),
          room: rid ? (r ? { plan: P.id, rid, name: r.name } : e.room) : null, memo: $("#ecMm").value.trim(), saved: true,
        });
        cat = e.cat; edit = false; touch(e); toast("保存しました"); render();
      };
      return;
    }
    const sib = Object.values(ET()).filter((x) => x.cat === e.cat && x.id !== e.id);
    box.innerHTML = `
      <div class="btns" style="margin:0 0 10px"><button class="btn" id="eqBack">‹ 比べる表</button><button class="btn" id="eqEdit" style="margin-left:auto">直す</button></div>
      <div class="card"><small class="hint">${esc(e.cat)}${e.model_no ? `・${esc(e.model_no)}` : ""}</small>
        <h2 style="margin:2px 0 6px;font-size:19px">${esc(nm(e))}</h2>
        ${e.grade ? `<div class="hint">${esc(e.grade)}</div>` : ""}
        ${sizeTxt(e) ? `<p style="margin:8px 0 0">${esc(sizeTxt(e))}</p>` : ""}
        ${priceOf(e) != null ? `<p style="margin:8px 0 0"><b style="font-size:18px">${yen(priceOf(e))}</b> <span class="hint">${esc(priceLbl(e))}</span></p>${e.quote != null && e.price != null ? `<p class="hint">カタログの${esc(e.price_kind || "値段")}：${yen(e.price)}</p>` : ""}${e.price_note ? `<p class="hint">${esc(e.price_note)}</p>` : ""}` : `<p class="hint">値段はまだありません（カタログに書いていないときは、見積を「直す」で入れられます）</p>`}
        <div class="btns"><button class="btn ${e.chosen ? "pri" : ""}" id="eqPick">${e.chosen ? "★ これに決めた" : "これに決める"}</button></div>
      </div>
      <div class="card form"><h3>つなげる部屋</h3><select id="eqRoom"><option value="">（つなげない）</option>${rooms().map((r) => `<option value="${esc(r.rid)}" ${e.room?.rid === r.rid ? "selected" : ""}>${esc(r.name)}</option>`).join("")}${e.room?.rid && !rooms().some((r) => r.rid === e.room.rid) ? `<option value="${esc(e.room.rid)}" selected>${esc(roomName(e))}</option>` : ""}</select></div>
      ${(e.features || []).length ? `<div class="card"><h3>主な機能</h3><ul class="mtul">${e.features.map((x) => `<li>${esc(x)}</li>`).join("")}</ul></div>` : ""}
      ${(e.specs || []).length ? `<div class="card"><h3>仕様</h3><table class="eqt one">${e.specs.map((s) => `<tr><th>${esc(s.label)}</th><td>${esc(s.value)}</td></tr>`).join("")}</table></div>` : ""}
      ${e.memo ? `<div class="card"><h3>メモ</h3><p style="white-space:pre-wrap;margin:0">${esc(e.memo)}</p></div>` : ""}
      <div class="card"><h3>出典</h3><p class="hint" style="margin:0">${esc(srcTxt(e.src)) || "手で入れた候補"}${e.where ? `・${esc(e.where)}` : ""}</p>
        <div class="btns">${e.src?.path ? `<button class="btn" id="eqSrc">カタログを開く</button>` : ""}${e.src?.url ? `<a class="btn" href="${esc(e.src.url)}" target="_blank" rel="noopener">商品ページを開く</a>` : ""}</div>
        <p class="hint">読み取りはAIなので、決める前に品番と値段をカタログか見積で確かめてください。</p></div>
      <div class="btns"><button class="btn danger" id="eqDel">この候補を消す</button></div>`;
    $("#eqBack").onclick = () => { open = null; render(); };
    $("#eqEdit").onclick = () => { edit = true; render(); };
    $("#eqPick").onclick = () => {
      const on = !e.chosen;
      if (on) for (const x of sib) if (x.chosen && (!e.room?.rid || !x.room?.rid || x.room.rid === e.room.rid)) { x.chosen = false; touch(x); }
      e.chosen = on; touch(e); toast(on ? "これに決めました" : "決めたのを取り消しました"); render();
    };
    $("#eqRoom").onchange = (ev) => { const rid = ev.target.value; const r = rooms().find((x) => x.rid === rid); e.room = rid ? { plan: X.P().id, rid, name: r?.name || "" } : null; touch(e); toast(rid ? "部屋とつなげました" : "部屋とのつながりを外しました"); };
    const sb = $("#eqSrc"); if (sb) sb.onclick = async () => {
      const w = window.open("", "_blank");
      const { data, error } = await X.sb().storage.from("house-builder").createSignedUrl(e.src.path, 3600);
      if (error) { w?.close(); return toast("カタログを開けませんでした：" + error.message, "ng"); }
      if (w) w.location = data.signedUrl; else location.href = data.signedUrl;
    };
    $("#eqDel").onclick = () => modal("この候補を消しますか？", `<p>「${esc(nm(e))}」を消します。家族の端末からも消えます。${e.src?.path && !Object.values(ET()).some((x) => x.id !== e.id && x.src?.path === e.src.path) ? "入れたカタログのファイルも消えます。" : ""}</p>`, [["no", "やめる", ""], ["del", "消す", "danger"]], async (a) => {
      if (a !== "del") return;
      const p = e.src?.path;
      if (p && !Object.values(ET()).some((x) => x.id !== e.id && x.src?.path === p) && X.sb() && X.session()) await X.sb().storage.from("house-builder").remove([p]).catch(() => {});
      delete ET()[e.id]; saveDB(); push(e.id); open = null; render(); toast("消しました");
    });
  }

  // ── カタログから読み取って足す ──
  function parsePages(s, n) {
    const out = new Set();
    for (const part of String(s || "").replace(/[０-９]/g, (c) => String.fromCharCode(c.charCodeAt(0) - 0xfee0)).split(/[,、\s]+/)) {
      const m = part.match(/^(\d+)(?:[-~〜ー－](\d+))?$/); if (!m) continue;
      const a = +m[1], b = m[2] ? +m[2] : a;
      for (let i = Math.max(1, a); i <= Math.min(n, b); i++) out.add(i);
    }
    return [...out].sort((x, y) => x - y);
  }
  async function pdfPages(file, want) {
    const lib = await loadPdfJs();
    const doc = await lib.getDocument({ data: await file.arrayBuffer() }).promise;
    const pages = parsePages(want, doc.numPages); const use = (pages.length ? pages : [1, 2, 3, 4].filter((i) => i <= doc.numPages)).slice(0, 8);
    const imgs = [], texts = [];
    for (const i of use) {
      const page = await doc.getPage(i); const vp0 = page.getViewport({ scale: 1 });
      const scale = Math.min(3, 2000 / Math.max(vp0.width, vp0.height)); const vp = page.getViewport({ scale });
      const c = document.createElement("canvas"); c.width = vp.width; c.height = vp.height;
      const g = c.getContext("2d"); g.fillStyle = "#fff"; g.fillRect(0, 0, c.width, c.height);
      await page.render({ canvasContext: g, viewport: vp }).promise;
      const s = Math.min(1, 1800 / Math.max(c.width, c.height)); const c2 = document.createElement("canvas"); c2.width = Math.round(c.width * s); c2.height = Math.round(c.height * s);
      const g2 = c2.getContext("2d"); g2.fillStyle = "#fff"; g2.fillRect(0, 0, c2.width, c2.height); g2.drawImage(c, 0, 0, c2.width, c2.height);
      imgs.push(c2.toDataURL("image/jpeg", 0.82).split(",")[1]);
      const tc = await page.getTextContent().catch(() => null);
      const t = tc ? tc.items.map((x) => x.str).join(" ").replace(/\s+/g, " ").trim() : "";
      if (t) texts.push(`［${i}ページ］${t}`);
    }
    return { imgs, text: texts.join("\n").slice(0, 50000), pages: use.length > 1 && use[use.length - 1] - use[0] === use.length - 1 ? `${use[0]}〜${use[use.length - 1]}` : use.join(","), total: doc.numPages };
  }
  async function addFlow() {
    if (!X.session()) return toast("読み取るにはログインが必要です（右上の⚙︎）", "ng");
    if (!(await ensureMember())) return;
    const m = modal(`${esc(cat)}のカタログから足す`, `
      <div class="form">
        <div class="row"><label>種類</label><select id="eaCat">${EQ_CATS.map((k) => `<option ${cat === k ? "selected" : ""}>${k}</option>`).join("")}</select></div>
        <div class="row"><label>カタログのPDF・写真・見積のスクショ</label><input type="file" id="eaFile" accept="application/pdf,image/*" multiple></div>
        <div class="row"><label>PDFのページ（例：12-15, 20。空ならはじめの4ページ・8ページまで）</label><input id="eaPg" placeholder="仕様と値段の載っているページ"></div>
        <div class="row"><label>または商品ページのURL</label><input id="eaUrl" placeholder="https://…" inputmode="url"></div>
        <div class="row"><label>または文を貼り付け</label><textarea id="eaTxt" rows="3" placeholder="見積書や仕様書の文"></textarea></div>
        <div class="row"><label>見たいシリーズ・品番（あれば）</label><input id="eaFocus" placeholder="例：リシェルSI、サザナ Sタイプ"></div>
      </div>
      <p class="hint">値段はカタログに書いてある数字だけを読みます。書いていなければ空のままにします。</p>`,
      [["no", "やめる", ""], ["go", "読み取る", "pri"]], async (a) => {
        if (a !== "go") return;
        const c = $("#eaCat", m).value, files = [...$("#eaFile", m).files], pg = $("#eaPg", m).value, url = $("#eaUrl", m).value.trim(), txt = $("#eaTxt", m).value.trim(), focus = $("#eaFocus", m).value.trim();
        if (!files.length && !url && txt.length < 20) return toast("ファイル・URL・文のどれかを入れてください", "ng");
        busy("カタログを読んでいます…");
        try {
          const imgs = []; let text = txt; const srcs = [];
          for (let k = 0; k < files.length; k++) {
            const f = files[k]; busyMsg(`ファイルを開いています…（${k + 1}/${files.length}）`);
            if (/pdf$/i.test(f.type) || /\.pdf$/i.test(f.name)) {
              const r = await pdfPages(f, pg); imgs.push(...r.imgs); if (r.text) text = `【${f.name}】\n${r.text}\n\n${text}`;
              srcs.push({ kind: "pdf", name: f.name, pages: r.pages, file: f });
            } else { imgs.push(await imgToJpeg(f, 1800, 0.85)); srcs.push({ kind: "image", name: f.name, file: f }); }
          }
          if (imgs.length > 12) throw new Error("画像は12枚までです。ページを減らしてください");
          busyMsg("AIがサイズ・機能・値段を読み取っています…（1分ほど）");
          const res = await callAI({ action: "equipRead", category: c, images: imgs, text, url, focus });
          // 元のファイルを家族だけの保存場所に置く（出典として開けるように）
          const batch = uid(); const saved = [];
          for (const s of srcs) {
            if (s.file.size > 30 * 1024 * 1024) { saved.push({ kind: s.kind, name: s.name, pages: s.pages }); continue; }
            busyMsg("カタログを保存しています…");
            const ext = (s.name.split(".").pop() || "bin").toLowerCase().replace(/[^a-z0-9]/g, "") || "bin";
            const path = `equip/${batch}/${saved.length}.${ext}`;
            const { error } = await X.sb().storage.from("house-builder").upload(path, s.file, { contentType: s.file.type || "application/octet-stream", upsert: false });
            saved.push({ kind: s.kind, name: s.name, pages: s.pages, ...(error ? {} : { path }) });
          }
          const src = saved[0] || (url ? { kind: "url", url } : { kind: "text" });
          if (url && saved.length) src.url = url;
          unbusy(); pickFlow(res, src);
        } catch (e) { unbusy(); toast("読み取れませんでした：" + (e.message || e), "ng"); }
      });
  }
  function pickFlow(res, src) {
    const items = res.items || [];
    const m = modal("読み取った候補", `
      ${res.notes ? `<p class="hint">${esc(res.notes)}</p>` : ""}
      <div class="mtpick">${items.map((x, k) => `<label><input type="checkbox" data-ep="${k}" checked><span><small>${esc(res.category)}${x.model_no ? `・${esc(x.model_no)}` : ""}${x.price != null ? `・${yen(x.price)}（${esc(x.price_kind || "値段")}）` : "・値段の記載なし"}</small><b>${esc([x.maker, x.series, x.grade].filter(Boolean).join(" ") || "（名前なし）")}</b><small>${esc(sizeTxt(x))}</small></span></label>`).join("")}</div>
      <p class="hint">足したあと「くわしく」の「直す」で、品番や値段を直せます。</p>`,
      [["no", "やめる", ""], ["go", "足す", "pri"]], (a) => {
        if (a !== "go") return;
        const pick = $$("[data-ep]", m).filter((c) => c.checked).map((c) => items[+c.dataset.ep]);
        if (!pick.length) return;
        for (const x of pick) {
          const e = { id: uid(), cat: res.category, maker: x.maker || "", series: x.series || "", grade: x.grade || "", model_no: x.model_no || "",
            w: x.w ?? null, d: x.d ?? null, h: x.h ?? null, size_note: x.size_note || "",
            price: x.price ?? null, price_kind: x.price_kind || "", price_tax: x.price_tax || "不明", price_note: x.price_note || "",
            quote: null, features: x.features || [], specs: (x.specs || []).filter((s) => s.label && s.value), where: x.where || "", src, saved: true, created: Date.now() };
          touch(e);
        }
        cat = res.category; toast(`${pick.length}件を足しました`); render();
      });
    if (!items.length) $(".mb", m).insertAdjacentHTML("afterbegin", `<p>候補が見つかりませんでした。</p>`);
  }

  return { render, pull, cats: EQ_CATS };
}
