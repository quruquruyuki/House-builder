// ───────── 好きな部屋ボード（好みタブ） ─────────
// 1枚 = { id, path, thumb, w, h, bytes, src{kind:"file"|"paste"|"url", name, url, page}, likes[名前], no[名前], memo,
//         tags{room, style[], floor, wall, ceiling, lighting, materials[], colors[{name,hex}], features[], furniture[], mood, keys["分類:言葉"]},
//         created, updated }
// 写真は Storage「house-builder」の board/<id>.jpg（長辺2400pxまで・高画質）と board/<id>_t.jpg（一覧用の小さい絵）。
// 元が小さいJPEGならそのまま置く（画質を落とさない）。読み取りは別の関数「house-builder-board」。
// クラウドでは hb_board（家族で共有）。まとめは id「meta_summary」の行に置く
export function initBoard(X) {
  const { $, $$, esc, toast, busy, busyMsg, unbusy, modal, ensureMember, uid, saveDB } = X;
  const STORE_MAX = 2400, STORE_Q = 0.92, AI_MAX = 1568, THUMB_MAX = 520;
  const DB = X.DB;
  DB.board ||= {};
  DB.boardMeta ||= {};
  const BT = () => DB.board;
  let filter = "", open = null, show = false;
  const urls = {}; // path -> { url, at }

  async function callAI(body) {
    const sb = X.sb(); if (!sb) throw new Error("通信の準備ができていません。ネットにつながっているか確認してください");
    const { data } = await sb.auth.getSession(); const ses = data.session;
    if (!ses) throw new Error("ログインしてください（右上の⚙︎）");
    const C = window.MD_CONFIG || {};
    const r = await fetch(`${C.url}/functions/v1/house-builder-board`, { method: "POST", headers: { "Content-Type": "application/json", Authorization: `Bearer ${ses.access_token}`, apikey: C.key }, body: JSON.stringify(body) });
    const d = await r.json().catch(() => ({}));
    if (!r.ok) throw new Error(d.error || `エラー（${r.status}）`);
    return d;
  }
  // 好みをつける人：持ち物の「持ち主」から（共有を除く）
  const people = () => { const p = (DB.owners || []).filter((x) => x && x !== "共有"); return p.length ? p : ["自分", "妻"]; };

  // ── 同期 ──
  function touch(p) { p.updated = Date.now(); BT()[p.id] = p; saveDB(); push(p.id); }
  async function push(id) {
    const sb = X.sb(), ses = X.session();
    if (!sb || !ses || !X.member()) return;
    const isMeta = id === "meta_summary";
    const p = isMeta ? DB.boardMeta : BT()[id];
    const row = p ? { id, user_id: ses.user.id, data: p, deleted: false, updated_at: new Date(p.updated || Date.now()).toISOString() }
      : { id, user_id: ses.user.id, data: {}, deleted: true, updated_at: new Date().toISOString() };
    const { error } = await sb.from("hb_board").upsert(row);
    if (error) { console.warn(error); X.setSync("部屋ボードを保存できませんでした"); }
  }
  async function pull() {
    const sb = X.sb(); if (!sb || !X.session() || !X.member()) return;
    const { data, error } = await sb.from("hb_board").select("id,data,updated_at,deleted"); if (error) return console.warn(error);
    const remote = new Set();
    for (const r of data || []) {
      if (r.id === "meta_summary") { if (!r.deleted && (DB.boardMeta.updated || 0) < Date.parse(r.updated_at)) DB.boardMeta = r.data || {}; continue; }
      remote.add(r.id);
      if (r.deleted) { delete BT()[r.id]; continue; }
      const l = BT()[r.id]; if (!l || (l.updated || 0) < Date.parse(r.updated_at)) BT()[r.id] = r.data;
    }
    for (const id of Object.keys(BT())) if (!remote.has(id)) push(id);
    saveDB(); if (X.view() === "board") render();
  }

  // ── 写真の準備：保存用（画質を保つ）・一覧用・読み取り用 ──
  function loadImg(blob) {
    return new Promise((res, rej) => {
      const u = URL.createObjectURL(blob); const im = new Image();
      im.onload = () => res({ im, u }); im.onerror = () => { URL.revokeObjectURL(u); rej(new Error("画像として読めませんでした")); };
      im.src = u;
    });
  }
  function draw(im, max, q) {
    const w = im.naturalWidth, h = im.naturalHeight, s = Math.min(1, max / Math.max(w, h));
    const c = document.createElement("canvas"); c.width = Math.round(w * s); c.height = Math.round(h * s);
    const g = c.getContext("2d"); g.fillStyle = "#fff"; g.fillRect(0, 0, c.width, c.height);
    g.imageSmoothingEnabled = true; g.imageSmoothingQuality = "high"; g.drawImage(im, 0, 0, c.width, c.height);
    return new Promise((res) => c.toBlob((b) => res({ blob: b, w: c.width, h: c.height }), "image/jpeg", q));
  }
  const toB64 = (blob) => new Promise((res) => { const r = new FileReader(); r.onload = () => res(String(r.result).split(",")[1]); r.readAsDataURL(blob); });
  async function prepare(blob) {
    const { im, u } = await loadImg(blob);
    try {
      const w = im.naturalWidth, h = im.naturalHeight;
      // 元が JPEG で十分小さければ、そのまま置く（つくり直さない）
      const keep = /jpe?g/i.test(blob.type) && Math.max(w, h) <= STORE_MAX && blob.size <= 3 * 1024 * 1024;
      const full = keep ? { blob, w, h } : await draw(im, STORE_MAX, STORE_Q);
      const thumb = await draw(im, THUMB_MAX, 0.82);
      const ai = await draw(im, AI_MAX, 0.88);
      return { full, thumb, ai: await toB64(ai.blob) };
    } finally { URL.revokeObjectURL(u); }
  }
  async function upload(path, blob) {
    const { error } = await X.sb().storage.from("house-builder").upload(path, blob, { contentType: "image/jpeg", upsert: true });
    if (error) throw new Error("写真を保存できませんでした：" + error.message);
  }
  async function signed(paths) {
    const need = paths.filter((p) => p && (!urls[p] || Date.now() - urls[p].at > 50 * 60e3));
    if (need.length && X.sb() && X.session()) {
      const { data } = await X.sb().storage.from("house-builder").createSignedUrls(need, 3600);
      for (const d of data || []) if (d.signedUrl) urls[d.path] = { url: d.signedUrl, at: Date.now() };
    }
  }
  const urlOf = (p) => (p && urls[p] ? urls[p].url : "");

  // ── 足す ──
  async function addBlobs(list, opt = {}) {
    if (!X.session()) return toast("写真を入れるには、右上の⚙︎でログインしてください", "ng");
    if (!(await ensureMember())) return;
    let ok = 0, unread = 0;
    busy("写真を準備しています…");
    try {
      for (let k = 0; k < list.length; k++) {
        const it = list[k]; const n = list.length > 1 ? `（${k + 1}/${list.length}）` : "";
        busyMsg(`写真を準備しています…${n}`);
        let blob = it.blob, src = it.src;
        if (it.url) {
          busyMsg(`ページから写真を取っています…${n}`);
          const r = await callAI({ action: "boardRead", url: it.url });
          const bin = atob(r.fetched.data); const a = new Uint8Array(bin.length); for (let i = 0; i < bin.length; i++) a[i] = bin.charCodeAt(i);
          blob = new Blob([a], { type: r.fetched.type || "image/jpeg" });
          src = { kind: "url", url: it.url, ...(r.fetched.page ? { page: r.fetched.page } : {}) };
        }
        const pr = await prepare(blob);
        const id = uid();
        busyMsg(`写真を保存しています…${n}`);
        await upload(`board/${id}.jpg`, pr.full.blob); await upload(`board/${id}_t.jpg`, pr.thumb.blob);
        const p = { id, path: `board/${id}.jpg`, thumb: `board/${id}_t.jpg`, w: pr.full.w, h: pr.full.h, bytes: pr.full.blob.size, src,
          likes: [...(opt.likes || [])], no: [], memo: opt.memo || "", tags: null, created: Date.now() };
        touch(p); ok++;
        busyMsg(`AIが床・壁・照明・素材を読み取っています…${n}`);
        try { const r = await callAI({ action: "boardRead", image: pr.ai, note: p.memo }); p.tags = r.tags; touch(p); }
        catch (e) { console.warn(e); unread++; }
      }
      unbusy();
      toast(`${ok}枚を足しました${unread ? `（${unread}枚は読み取れませんでした。写真を開いて「読み取り直す」）` : ""}`);
    } catch (e) { unbusy(); toast((ok ? `${ok}枚は足せました。` : "") + (e.message || e), "ng"); }
    render();
  }
  function addFlow(preset) {
    if (!X.session()) return toast("写真を入れるには、右上の⚙︎でログインしてください", "ng");
    const ps = people(); const likes = new Set(preset?.likes || []);
    const m = modal("好きな部屋の写真を足す", `
      <div class="form">
        <div class="row"><label>写真・スクショ（いくつでも）</label><input type="file" id="bdFile" accept="image/*" multiple></div>
        <div class="row"><label>または写真のURL・ページのURL</label><input id="bdUrl" placeholder="https://…" inputmode="url"></div>
        <div class="row"><label>だれが気に入った？</label><div class="owners" id="bdWho">${ps.map((x) => `<button data-bw="${esc(x)}" class="${likes.has(x) ? "on" : ""}">♥ ${esc(x)}</button>`).join("")}</div></div>
        <div class="row"><label>メモ（どこが好きか・あれば）</label><input id="bdMemo" placeholder="例：キッチンの照明が好き"></div>
      </div>
      <p class="hint">インスタは、写真を長押しで保存するかスクショにして入れるのが確実です（ページのURLは開けないことがあります）。この画面を開いていないときも、写真をコピーして好みタブで貼り付ければ足せます。</p>
      <p class="hint">写真は長辺2400pxまでの高画質で保存します（元が小さければそのまま）。</p>`,
      [["no", "やめる", ""], ["go", "足す", "pri"]], (a) => {
        if (a !== "go") return;
        const files = [...$("#bdFile", m).files], url = $("#bdUrl", m).value.trim(), memo = $("#bdMemo", m).value.trim().slice(0, 200);
        if (!files.length && !url) return toast("写真かURLを入れてください", "ng");
        const list = files.map((f) => ({ blob: f, src: { kind: "file", name: f.name } }));
        if (url) list.push({ url });
        addBlobs(list, { likes: [...likes], memo });
      });
    $$("[data-bw]", m).forEach((b) => b.onclick = () => { const x = b.dataset.bw; likes.has(x) ? likes.delete(x) : likes.add(x); b.classList.toggle("on", likes.has(x)); });
  }
  // 好みタブで貼り付け（コピーした写真）
  document.addEventListener("paste", (e) => {
    if (X.view() !== "board" || document.querySelector(".modal")) return;
    if (e.target?.closest?.("input,textarea")) return;
    const files = [...(e.clipboardData?.items || [])].filter((i) => i.type.startsWith("image/")).map((i) => i.getAsFile()).filter(Boolean);
    if (!files.length) return;
    e.preventDefault();
    addBlobs(files.map((f) => ({ blob: f, src: { kind: "paste" } })));
  });

  // ── 集計（AIなしで出せる共通点） ──
  const keyName = (k) => k.split(":").slice(1).join(":");
  const keyCat = (k) => k.split(":")[0];
  function tally(list) {
    const ps = people(), per = {}; // key -> { 名前: 回数 }
    for (const p of list) for (const k of p.tags?.keys || []) for (const n of p.likes || []) { (per[k] ||= {})[n] = (per[k][n] || 0) + 1; }
    const likers = ps.filter((n) => list.some((p) => (p.likes || []).includes(n)));
    const rows = Object.entries(per).map(([k, c]) => ({ k, c, tot: Object.values(c).reduce((a, b) => a + b, 0), all: likers.length > 1 && likers.every((n) => c[n]) }));
    rows.sort((a, b) => (b.all - a.all) || b.tot - a.tot);
    return { likers, common: rows.filter((r) => r.all), only: Object.fromEntries(likers.map((n) => [n, rows.filter((r) => !r.all && r.c[n] && Object.keys(r.c).length === 1 && r.tot >= 1).slice(0, 8)])) };
  }
  const sig = (list) => list.filter((p) => (p.likes || []).length && p.tags).map((p) => `${p.id}:${(p.likes || []).slice().sort().join("+")}:${(p.no || []).join("+")}`).sort().join("|");

  // ── 一覧 ──
  function sorted() { return Object.values(BT()).sort((a, b) => (b.created || 0) - (a.created || 0)); }
  function filtered(all) {
    const ps = people();
    if (!filter) return all;
    if (filter === "*all") return all.filter((p) => ps.every((n) => (p.likes || []).includes(n)));
    if (filter === "*none") return all.filter((p) => !(p.likes || []).length);
    return all.filter((p) => (p.likes || []).includes(filter) && !ps.every((n) => (p.likes || []).includes(n)));
  }
  async function render() {
    const box = $("#boards"); if (!box) return;
    if (open && BT()[open]) return renderOne(BT()[open]);
    open = null;
    if (show) return renderShow();
    const all = sorted(), ps = people(), list = filtered(all), T = tally(all);
    const both = all.filter((p) => ps.every((n) => (p.likes || []).includes(n))).length;
    const S = DB.boardMeta?.summary, stale = S && DB.boardMeta.sig !== sig(all);
    box.innerHTML = `
      <h1 class="pg">好きな部屋ボード<small>${all.length}</small></h1>
      <div class="btns" style="margin:0 0 12px"><button class="btn pri" id="bdAdd">＋ 写真を足す</button>${all.length ? `<button class="btn" id="bdShow">打ち合わせで見せる</button>` : ""}</div>
      ${all.length ? "" : `<div class="card"><p class="hint">インスタやネットで見た、好きな部屋の写真を入れてください。AIが床・壁の色、照明、素材、雰囲気を読み取ります。写真ごとに${ps.map(esc).join("・")}のだれが気に入ったかを付けると、二人の好みの共通点と違いがまとまります。</p></div>`}
      ${all.length ? summaryCard(T, S, stale, all) : ""}
      ${all.length ? `<div class="filt">${[["", "すべて"], ["*all", `みんな好き ${both}`], ...ps.map((n) => [n, `${n}だけ`]), ["*none", "印なし"]].map(([k, l]) => `<button class="tb ${filter === k ? "on" : ""}" data-bf="${esc(k)}">${esc(l)}</button>`).join("")}</div>
      <div class="bdgrid">${list.map(tile).join("") || `<p class="hint">この絞り込みの写真はありません。</p>`}</div>` : ""}
      <p class="hint" style="margin-top:12px">写真とまとめは家族のアカウントとも共有されます。${X.session() ? "" : "写真を入れるには、右上の⚙︎（設定）でログインしてください。"}${ps.length < 2 ? "「家具」タブの持ち主に家族の名前を足すと、ここにも出ます。" : ""}</p>`;
    $("#bdAdd").onclick = () => addFlow();
    const sh = $("#bdShow"); if (sh) sh.onclick = () => { show = true; render(); $("#v-board .scroll").scrollTop = 0; };
    $$("[data-bf]", box).forEach((b) => b.onclick = () => { filter = b.dataset.bf; render(); });
    $$("[data-bo]", box).forEach((b) => b.onclick = () => { open = b.dataset.bo; render(); $("#v-board .scroll").scrollTop = 0; });
    $$("[data-bl]", box).forEach((b) => b.onclick = (e) => { e.stopPropagation(); like(BT()[b.dataset.bl], b.dataset.n); });
    bindSummary(box, all);
    await signed(list.map((p) => p.thumb));
    $$("img[data-th]", box).forEach((im) => { const u = urlOf(im.dataset.th); if (u) im.src = u; });
  }
  function like(p, n) {
    if (!p) return;
    const s = new Set(p.likes || []); s.has(n) ? s.delete(n) : s.add(n); p.likes = [...s];
    p.no = (p.no || []).filter((x) => !s.has(x));
    touch(p); render();
  }
  function tile(p) {
    const ps = people();
    return `<div class="bdtile" data-bo="${esc(p.id)}">
      <div class="bdimg"><img data-th="${esc(p.thumb)}" alt="" loading="lazy">${p.tags ? "" : `<span class="tag sell bdun">未読み取り</span>`}</div>
      <div class="bdmeta">${p.tags?.mood ? `<small>${esc(p.tags.mood)}</small>` : p.tags?.room ? `<small>${esc(p.tags.room)}</small>` : ""}
        <div class="bdlikes">${ps.map((n) => `<button data-bl="${esc(p.id)}" data-n="${esc(n)}" class="${(p.likes || []).includes(n) ? "on" : ""}">♥ ${esc(n)}</button>`).join("")}</div></div>
    </div>`;
  }
  function chips(rows, max = 10) {
    return rows.slice(0, max).map((r) => `<span class="bdchip"><i>${esc(keyCat(r.k))}</i>${esc(keyName(r.k))}<small>${Object.entries(r.c).map(([n, c]) => `${esc(n)}${c}`).join("・")}</small></span>`).join("");
  }
  const sw = (cs) => (cs || []).filter((c) => /^#[0-9a-f]{6}$/i.test(c.hex || "")).map((c) => `<span class="bdsw"><b style="background:${c.hex}"></b>${esc(c.name)}</span>`).join("");
  function summaryCard(T, S, stale, all) {
    const liked = all.filter((p) => (p.likes || []).length && p.tags).length;
    return `<div class="card">
      <h3>二人の好みの共通点</h3>
      ${T.common.length ? `<div class="bdchips">${chips(T.common)}</div>` : `<p class="hint">${T.likers.length < 2 ? "二人とも♥を付けた写真が出てくると、共通点がここに出ます。" : "まだ共通点は見つかっていません。写真を足すと出てきます。"}</p>`}
      ${T.likers.length > 1 ? T.likers.map((n) => T.only[n]?.length ? `<p class="bdwho">${esc(n)}だけ</p><div class="bdchips">${chips(T.only[n], 6)}</div>` : "").join("") : ""}
      ${S ? `<div class="bdsum">
        ${S.pitch ? `<p class="bdpitch">${esc(S.pitch)}</p>` : ""}
        ${(S.palette || []).length ? `<div class="bdsws">${sw(S.palette)}</div>` : ""}
        ${(S.common || []).length ? `<p class="bdwho">共通点</p><ul class="mtul">${S.common.map((c) => `<li><b>${esc(c.point)}</b> <small class="hint">${esc(c.why || "")}</small></li>`).join("")}</ul>` : ""}
        ${(S.people || []).filter((x) => (x.points || []).length).map((x) => `<p class="bdwho">${esc(x.name)}らしさ</p><ul class="mtul">${x.points.map((t) => `<li>${esc(t)}</li>`).join("")}</ul>`).join("")}
        ${(S.gaps || []).length ? `<p class="bdwho">話し合うとよいところ</p><ul class="mtul">${S.gaps.map((t) => `<li>${esc(t)}</li>`).join("")}</ul>` : ""}
        ${(S.ask || []).length ? `<p class="bdwho">打ち合わせで聞くこと</p><ul class="mtul">${S.ask.map((t) => `<li>${esc(t)}</li>`).join("")}</ul>` : ""}
        <p class="hint">${stale ? "写真や♥が変わったので、まとめ直せます。" : `${new Date(DB.boardMeta.at || 0).toLocaleDateString("ja-JP")}にまとめました。`}</p>
      </div>` : ""}
      <div class="btns">${liked >= 2 ? `<button class="btn ${S && !stale ? "" : "pri"}" id="bdSum">${S ? "まとめ直す" : "AIで文章にまとめる"}</button>` : ""}${S ? `<button class="btn" id="bdCopy">まとめをコピー</button>` : ""}</div>
    </div>`;
  }
  function bindSummary(box, all) {
    const b = $("#bdSum", box); if (b) b.onclick = () => summarize(all);
    const c = $("#bdCopy", box); if (c) c.onclick = () => copySummary();
  }
  async function summarize(all) {
    if (!X.session()) return toast("まとめるにはログインしてください", "ng");
    if (!(await ensureMember())) return;
    busy("二人の好みをまとめています…（30秒ほど）");
    try {
      const photos = all.filter((p) => p.tags).map((p) => ({ likes: p.likes || [], no: p.no || [], memo: p.memo || "", tags: { room: p.tags.room, mood: p.tags.mood, keys: p.tags.keys, colors: p.tags.colors } }));
      const r = await callAI({ action: "boardSummary", photos, people: people() });
      DB.boardMeta = { summary: r.summary, sig: sig(all), at: Date.now(), updated: Date.now() };
      saveDB(); push("meta_summary"); unbusy(); toast("まとめました"); render();
    } catch (e) { unbusy(); toast("まとめられませんでした：" + (e.message || e), "ng"); }
  }
  function summaryText() {
    const S = DB.boardMeta?.summary; if (!S) return "";
    const L = ["【好きな部屋の感じ】", S.pitch || ""];
    if ((S.common || []).length) L.push("", "■ 共通の好み", ...S.common.map((c) => `・${c.point}`));
    if ((S.palette || []).length) L.push("", "■ 色", ...S.palette.map((c) => `・${c.name}（${c.hex}）`));
    for (const x of S.people || []) if ((x.points || []).length) L.push("", `■ ${x.name}の好み`, ...x.points.map((t) => `・${t}`));
    if ((S.gaps || []).length) L.push("", "■ 話し合うところ", ...S.gaps.map((t) => `・${t}`));
    if ((S.ask || []).length) L.push("", "■ 聞きたいこと", ...S.ask.map((t) => `・${t}`));
    return L.join("\n");
  }
  async function copySummary() {
    try { await navigator.clipboard.writeText(summaryText()); toast("コピーしました"); }
    catch { modal("まとめ", `<textarea rows="14" style="width:100%">${esc(summaryText())}</textarea>`); }
  }

  // ── 打ち合わせで見せる画面 ──
  async function renderShow() {
    const box = $("#boards"), ps = people(), all = sorted();
    const S = DB.boardMeta?.summary, T = tally(all);
    const order = all.filter((p) => (p.likes || []).length).sort((a, b) => (b.likes || []).length - (a.likes || []).length || (b.created || 0) - (a.created || 0));
    box.innerHTML = `
      <div class="btns" style="margin:0 0 10px"><button class="btn" id="bdBack">‹ もどる</button></div>
      <h1 class="pg">好きな部屋の感じ</h1>
      ${S?.pitch ? `<div class="card"><p class="bdpitch">${esc(S.pitch)}</p>${(S.palette || []).length ? `<div class="bdsws">${sw(S.palette)}</div>` : ""}</div>` : ""}
      ${T.common.length ? `<div class="card"><h3>二人に共通の好み</h3><div class="bdchips">${chips(T.common, 14)}</div></div>` : ""}
      <div class="bdshow">${order.map((p) => `<figure data-bo="${esc(p.id)}"><img data-full="${esc(p.path)}" alt="">
        <figcaption><b>${(p.likes || []).map(esc).join("・")}が好き</b>${p.tags?.mood ? `　${esc(p.tags.mood)}` : ""}${p.memo ? `<br><small>${esc(p.memo)}</small>` : ""}</figcaption></figure>`).join("") || `<p class="hint">♥を付けた写真がまだありません。</p>`}</div>`;
    $("#bdBack").onclick = () => { show = false; render(); };
    $$("[data-bo]", box).forEach((b) => b.onclick = () => { open = b.dataset.bo; render(); $("#v-board .scroll").scrollTop = 0; });
    await signed(order.map((p) => p.path));
    $$("img[data-full]", box).forEach((im) => { const u = urlOf(im.dataset.full); if (u) im.src = u; });
  }

  // ── 1枚 ──
  async function renderOne(p) {
    const box = $("#boards"), ps = people(), t = p.tags || {};
    const row = (h, v) => v && (Array.isArray(v) ? v.length : true) ? `<tr><th>${esc(h)}</th><td>${esc(Array.isArray(v) ? v.join("、") : v)}</td></tr>` : "";
    box.innerHTML = `
      <div class="btns" style="margin:0 0 10px"><button class="btn" id="bdBack">‹ 一覧</button><button class="btn" id="bdZoom">拡大</button></div>
      <div class="bdbig" id="bdBig"><img id="bdImg" alt=""></div>
      <div class="card">
        <div class="bdlikes big">${ps.map((n) => `<button data-bl="${esc(p.id)}" data-n="${esc(n)}" class="${(p.likes || []).includes(n) ? "on" : ""}">♥ ${esc(n)}</button>`).join("")}</div>
        ${ps.length ? `<p class="hint" style="margin-top:6px">好きじゃない：${ps.map((n) => `<label style="margin-right:10px"><input type="checkbox" data-bn="${esc(n)}" ${(p.no || []).includes(n) ? "checked" : ""}> ${esc(n)}</label>`).join("")}</p>` : ""}
        <div class="row" style="margin-top:8px"><label class="hint">メモ</label><input id="bdMemo1" value="${esc(p.memo || "")}" placeholder="どこが好きか" style="width:100%"></div>
      </div>
      <div class="card">
        <h3>${t.mood ? esc(t.mood) : "AIの読み取り"}</h3>
        ${p.tags ? `<table class="t bdt">${row("部屋", t.room)}${row("雰囲気", t.style)}${row("床", t.floor)}${row("壁", t.wall)}${row("天井", t.ceiling)}${row("照明", t.lighting)}${row("素材", t.materials)}${row("つくり", t.features)}${row("家具・小物", t.furniture)}</table>
          ${(t.colors || []).length ? `<div class="bdsws" style="margin-top:8px">${sw(t.colors)}</div>` : ""}` : `<p class="hint">まだ読み取れていません。</p>`}
        <div class="btns"><button class="btn" id="bdRe">${p.tags ? "読み取り直す" : "読み取る"}</button></div>
      </div>
      <p class="hint">${p.w ? `${p.w}×${p.h}px・${Math.max(1, Math.round((p.bytes || 0) / 1024))}KB` : ""}${p.src?.kind === "url" ? `・URLから` : p.src?.name ? `・${esc(p.src.name)}` : ""}</p>
      <div class="btns"><button class="btn danger" id="bdDel">この写真を消す</button></div>`;
    $("#bdBack").onclick = () => { open = null; render(); };
    $$("[data-bl]", box).forEach((b) => b.onclick = () => like(p, b.dataset.n));
    $$("[data-bn]", box).forEach((c) => c.onchange = () => { const s = new Set(p.no || []); c.checked ? s.add(c.dataset.bn) : s.delete(c.dataset.bn); p.no = [...s]; if (c.checked) p.likes = (p.likes || []).filter((x) => x !== c.dataset.bn); touch(p); render(); });
    $("#bdMemo1").onchange = (e) => { p.memo = e.target.value.trim().slice(0, 200); touch(p); };
    $("#bdZoom").onclick = (e) => { const z = $("#bdBig").classList.toggle("zoom"); e.target.textContent = z ? "画面に合わせる" : "拡大"; };
    $("#bdRe").onclick = () => reread(p);
    $("#bdDel").onclick = () => modal("この写真を消しますか？", `<p class="hint">家族のアカウントからも消えます。</p>`, [["no", "やめる", ""], ["go", "消す", "danger"]], async (a) => {
      if (a !== "go") return;
      delete BT()[p.id]; saveDB(); push(p.id); open = null;
      if (X.sb() && X.session()) await X.sb().storage.from("house-builder").remove([p.path, p.thumb].filter(Boolean)).catch(() => {});
      toast("消しました"); render();
    });
    await signed([p.path]);
    const im = $("#bdImg"); if (im && urlOf(p.path)) im.src = urlOf(p.path);
  }
  async function reread(p) {
    if (!X.session()) return toast("読み取るにはログインしてください", "ng");
    if (!(await ensureMember())) return;
    busy("AIが床・壁・照明・素材を読み取っています…");
    try {
      await signed([p.path]);
      const r0 = await fetch(urlOf(p.path)); if (!r0.ok) throw new Error("写真を開けませんでした");
      const { im, u } = await loadImg(await r0.blob());
      const ai = await draw(im, AI_MAX, 0.88); URL.revokeObjectURL(u);
      const r = await callAI({ action: "boardRead", image: await toB64(ai.blob), note: p.memo || "" });
      p.tags = r.tags; touch(p); unbusy(); toast("読み取りました"); render();
    } catch (e) { unbusy(); toast("読み取れませんでした：" + (e.message || e), "ng"); }
  }

  return { render, pull };
}
