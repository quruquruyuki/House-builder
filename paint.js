// ───────── 内装の塗り替えプレビュー（好みタブの「塗り替え」） ─────────
// 部屋の写真（今の家・モデルハウス・好みタブの写真）の床・壁・天井・建具などを、選んだ色や素材に張り替えた姿をAIで描く。
// 1件 = { id, src{path, kind:"file"|"board"|"paint", ref, name}, srcThumb, srcW, srcH,
//         parts[{k, label, en, color, text}], note, quality:"high"|"medium",
//         status:"pending"|"done"|"error", err, out, outThumb, outW, outH, model, usage, cost{usd,yen},
//         likes[名前], memo, created, started, done, updated }
// 元の写真は Storage「house-builder」の paint/<srcId>_src.jpg（長辺2400px・JPEG 92%、AIの絵と同じ縦横比に切りそろえる）、
// できた絵は paint/<id>_out.png（AIが返したまま、PNG）。一覧用の小さい絵は *_t.jpg。
// クラウドでは hb_paint（家族で共有）。絵を作るのは別の関数「house-builder-paint」（裏で作って行を書き換える）
export function initPaint(X) {
  const { $, $$, esc, toast, busy, busyMsg, unbusy, modal, ensureMember, uid, saveDB } = X;
  const STORE_MAX = 2400, STORE_Q = 0.92, THUMB_MAX = 520;
  const DB = X.DB;
  DB.paint ||= {};
  const PT = () => DB.paint;
  const urls = {};
  let open = null, mode = "cmp", pos = 50, polling = false;
  let price = { in: 5, out: 30, usdJpy: 160, model: "", known: false };
  const draft = { src: null, srcW: 0, srcH: 0, preview: "", parts: {}, note: "", quality: "high" };

  // ── 変えられる所と、選べる色・素材 ──
  const PARTS = [
    { k: "floor", name: "床", opts: [
      ["ウォールナット", "dark walnut wood plank flooring with rich brown grain", "#5b3a29"],
      ["オーク（ナチュラル）", "natural light oak wood plank flooring", "#c19a6b"],
      ["ホワイトオーク", "pale whitewashed white oak plank flooring", "#ddd0bb"],
      ["メープル", "light maple wood flooring, smooth and bright", "#e3c99b"],
      ["チェリー", "cherry wood flooring with warm reddish tone", "#9c5a3c"],
      ["チーク", "teak wood flooring with golden brown tone", "#a0703f"],
      ["ヘリンボーン（オーク）", "oak herringbone parquet flooring", "#b88d5e"],
      ["グレーの木目", "grey-toned ash wood plank flooring", "#a39e97"],
      ["石目タイル（明るいグレー）", "large-format light grey stone-look porcelain tiles", "#c9c7c2"],
      ["石目タイル（ベージュ）", "large-format warm beige travertine-look tiles", "#d8c8ad"],
      ["モルタル風", "seamless smooth grey mortar / microcement floor", "#9e9e9a"],
      ["テラコッタタイル", "terracotta tiles", "#b5653e"],
      ["畳", "Japanese tatami mats", "#c8c08a"],
      ["カーペット（グレー）", "wall-to-wall grey carpet", "#8f8f92"],
    ] },
    { k: "wall", name: "壁", opts: [
      ["白（クロス）", "plain bright white wallpaper", "#f7f7f4"],
      ["オフホワイト", "warm off-white wallpaper", "#efebe2"],
      ["薄いグレー", "light grey wallpaper", "#d6d6d3"],
      ["グレージュ", "greige (grey-beige) wallpaper", "#c9c0b4"],
      ["ベージュ", "soft beige wallpaper", "#e2d5bf"],
      ["くすみグリーン", "muted sage green painted walls", "#a7b29b"],
      ["くすみブルー", "muted dusty blue-grey painted walls", "#9fadb8"],
      ["チャコールグレー", "dark charcoal grey painted walls", "#4a4b4d"],
      ["珪藻土（塗り壁）", "hand-troweled diatomaceous earth plaster walls, off-white with subtle texture", "#ece5d6"],
      ["木の板張り", "natural wood panel cladding walls", "#b98d5f"],
      ["コンクリート打ちっぱなし風", "exposed concrete-look walls", "#a6a5a1"],
      ["白いタイル", "white rectangular ceramic tiles", "#f2f2ee"],
      ["レンガ", "brick walls", "#9b5440"],
    ] },
    { k: "accent", name: "アクセント壁（正面の1面）", opts: [
      ["チャコールグレー", "dark charcoal grey paint", "#4a4b4d"],
      ["ネイビー", "deep navy blue paint", "#2d3a52"],
      ["くすみグリーン", "muted sage green paint", "#a7b29b"],
      ["テラコッタ", "terracotta orange-brown paint", "#b5653e"],
      ["グレージュ", "greige paint", "#c9c0b4"],
      ["木の板張り", "natural wood slat panels", "#b98d5f"],
      ["石・タイル", "stone-look feature tiles", "#bcb7ae"],
      ["コンクリート風", "exposed concrete-look finish", "#a6a5a1"],
      ["柄のクロス", "subtle patterned designer wallpaper", "#d9cfbf"],
    ] },
    { k: "ceiling", name: "天井", opts: [
      ["白", "plain white ceiling", "#f7f7f4"],
      ["木の板張り", "natural wood plank ceiling", "#c29b6c"],
      ["濃い木目", "dark walnut wood ceiling", "#5b3a29"],
      ["グレー", "light grey ceiling", "#cfcfcc"],
      ["黒・ダーク", "matte black ceiling", "#2a2a2b"],
    ] },
    { k: "doors", name: "建具・枠（ドア・窓枠・巾木）", opts: [
      ["白", "white doors, frames and trim", "#f4f4f1"],
      ["ウォールナット", "walnut wood doors, frames and trim", "#5b3a29"],
      ["オーク", "light oak wood doors, frames and trim", "#c19a6b"],
      ["グレー", "light grey doors, frames and trim", "#bdbdbb"],
      ["黒", "matte black doors, frames and trim", "#2a2a2b"],
      ["床と同じ木目", "wood doors, frames and trim matching the floor", "#b08860"],
    ] },
    { k: "cabinet", name: "キッチン・収納の扉", opts: [
      ["白", "white flat cabinet doors", "#f4f4f1"],
      ["オーク", "light oak wood cabinet doors", "#c19a6b"],
      ["ウォールナット", "walnut wood cabinet doors", "#5b3a29"],
      ["グレー", "matte grey cabinet doors", "#9d9d9b"],
      ["ネイビー", "matte navy cabinet doors", "#2d3a52"],
      ["くすみグリーン", "matte sage green cabinet doors", "#a7b29b"],
      ["黒", "matte black cabinet doors", "#2a2a2b"],
    ] },
    { k: "counter", name: "キッチンの天板", opts: [
      ["白い人工大理石", "white solid-surface countertop", "#f2f1ec"],
      ["ステンレス", "brushed stainless steel countertop", "#b8bbbd"],
      ["グレーのセラミック", "grey ceramic countertop", "#8f8e8a"],
      ["黒の石", "black stone countertop", "#2d2d2e"],
      ["木", "oak butcher block wood countertop", "#c19a6b"],
    ] },
    { k: "stairs", name: "階段", opts: [
      ["ウォールナット", "walnut wood stair treads", "#5b3a29"],
      ["オーク", "light oak wood stair treads", "#c19a6b"],
      ["白", "white painted stairs", "#f4f4f1"],
      ["黒い鉄の手すり", "slim black steel handrail, stair treads unchanged", "#2a2a2b"],
    ] },
  ];
  const PART = Object.fromEntries(PARTS.map((p) => [p.k, p]));

  async function callAI(body) {
    const sb = X.sb(); if (!sb) throw new Error("通信の準備ができていません。ネットにつながっているか確認してください");
    const { data } = await sb.auth.getSession(); const ses = data.session;
    if (!ses) throw new Error("ログインしてください（右上の⚙︎）");
    const C = window.MD_CONFIG || {};
    const r = await fetch(`${C.url}/functions/v1/house-builder-paint`, { method: "POST", headers: { "Content-Type": "application/json", Authorization: `Bearer ${ses.access_token}`, apikey: C.key }, body: JSON.stringify(body) });
    const d = await r.json().catch(() => ({}));
    if (!r.ok) throw new Error(d.error || `エラー（${r.status}）`);
    return d;
  }
  const people = () => { const p = (DB.owners || []).filter((x) => x && x !== "共有"); return p.length ? p : ["自分", "妻"]; };

  // ── 料金の目安 ──
  // 出てくる絵の大きさごとのおおよその量（OpenAI の画像モデルの目安）。実際の額は作ったあとに返る使用量から出す
  const OUT_TOK = { high: { wide: 6240, sq: 4160 }, medium: { wide: 1568, sq: 1056 } };
  const IN_TOK = 6000; // 元の写真（そのまま残すための高い忠実度）と指示文
  function estimate(q, w, h) {
    const sq = w && h && w / h <= 1.2 && w / h >= 0.83;
    const usd = (IN_TOK * price.in + OUT_TOK[q][sq ? "sq" : "wide"] * price.out) / 1e6;
    const past = Object.values(PT()).filter((p) => p.status === "done" && p.quality === q && p.cost?.yen).map((p) => p.cost.yen);
    const avg = past.length ? past.reduce((a, b) => a + b, 0) / past.length : 0;
    return { yen: Math.max(1, Math.round(usd * price.usdJpy)), avg: avg ? Math.round(avg) : 0 };
  }
  async function loadPrice() {
    if (price.known || !X.session()) return;
    try { const r = await callAI({ action: "price" }); if (r.price) price = { ...r.price, model: r.model, known: true }; else price.model = r.model; }
    catch (e) { console.warn(e); }
  }

  // ── 同期 ──
  function touch(p) { p.updated = Date.now(); PT()[p.id] = p; saveDB(); return push(p.id); }
  async function push(id) {
    const sb = X.sb(), ses = X.session();
    if (!sb || !ses || !X.member()) return false;
    const p = PT()[id];
    const row = p ? { id, user_id: ses.user.id, data: p, deleted: false, updated_at: new Date(p.updated || Date.now()).toISOString() }
      : { id, user_id: ses.user.id, data: {}, deleted: true, updated_at: new Date().toISOString() };
    const { error } = await sb.from("hb_paint").upsert(row);
    if (error) { console.warn(error); X.setSync("塗り替えを保存できませんでした"); return false; }
    return true;
  }
  async function pull() {
    const sb = X.sb(); if (!sb || !X.session() || !X.member()) return;
    const { data, error } = await sb.from("hb_paint").select("id,data,updated_at,deleted"); if (error) return console.warn(error);
    const remote = new Set();
    for (const r of data || []) {
      remote.add(r.id);
      if (r.deleted) { delete PT()[r.id]; continue; }
      const l = PT()[r.id]; if (!l || (l.updated || 0) < Date.parse(r.updated_at)) PT()[r.id] = r.data;
    }
    for (const id of Object.keys(PT())) if (!remote.has(id)) push(id);
    saveDB(); if (X.view() === "paint") render();
    watch();
  }
  // 作っている途中のものを見張る（関数が裏で行を書き換える）
  async function watch() {
    if (polling) return;
    const pend = () => Object.values(PT()).filter((p) => p.status === "pending");
    if (!pend().length || !X.sb() || !X.session()) return;
    polling = true;
    try {
      for (let i = 0; i < 120 && pend().length; i++) {
        await new Promise((s) => setTimeout(s, i < 3 ? 6000 : 4000));
        const ids = pend().map((p) => p.id);
        const { data } = await X.sb().from("hb_paint").select("id,data,updated_at").in("id", ids);
        let changed = false;
        for (const r of data || []) {
          if (r.data?.status && r.data.status !== "pending") { PT()[r.id] = r.data; changed = true; if (r.data.status === "done") toast("塗り替えができました"); else toast("塗り替えできませんでした：" + (r.data.err || ""), "ng"); }
        }
        // 長く返ってこないもの（関数の時間切れなど）
        for (const p of pend()) if (p.started && Date.now() - p.started > 6 * 60e3) { p.status = "error"; p.err = "時間内に返ってきませんでした。もう一度お試しください"; touch(p); changed = true; }
        if (changed) { saveDB(); if (X.view() === "paint") render(); }
        else if (X.view() === "paint") tickPending();
      }
    } finally { polling = false; }
    for (const p of Object.values(PT())) if (p.status === "done" && p.out && !p.outThumb) makeOutThumb(p);
  }
  function tickPending() {
    $$("[data-pend]").forEach((e) => { const p = PT()[e.dataset.pend]; if (p?.started) e.textContent = `${Math.round((Date.now() - p.started) / 1000)}秒`; });
  }

  // ── 写真 ──
  function loadImg(blob) {
    return new Promise((res, rej) => {
      const u = URL.createObjectURL(blob); const im = new Image();
      im.onload = () => res({ im, u }); im.onerror = () => { URL.revokeObjectURL(u); rej(new Error("画像として読めませんでした")); };
      im.src = u;
    });
  }
  // AIの絵（横3:2・正方形・縦2:3のどれか）と同じ縦横比に、真ん中で切りそろえる（見比べたときにぴったり重なるように）
  function aspectOf(w, h) { const r = w / h; return r > 1.2 ? 1.5 : r < 0.83 ? 2 / 3 : 1; }
  function crop(im, max, q) {
    const w = im.naturalWidth, h = im.naturalHeight, a = aspectOf(w, h);
    let cw = w, ch = Math.round(w / a); if (ch > h) { ch = h; cw = Math.round(h * a); }
    const sx = Math.round((w - cw) / 2), sy = Math.round((h - ch) / 2);
    const s = Math.min(1, max / Math.max(cw, ch));
    const c = document.createElement("canvas"); c.width = Math.round(cw * s); c.height = Math.round(ch * s);
    const g = c.getContext("2d"); g.fillStyle = "#fff"; g.fillRect(0, 0, c.width, c.height);
    g.imageSmoothingEnabled = true; g.imageSmoothingQuality = "high"; g.drawImage(im, sx, sy, cw, ch, 0, 0, c.width, c.height);
    return new Promise((res) => c.toBlob((b) => res({ blob: b, w: c.width, h: c.height, cropped: cw !== w || ch !== h }), "image/jpeg", q));
  }
  async function upload(path, blob, type = "image/jpeg") {
    const { error } = await X.sb().storage.from("house-builder").upload(path, blob, { contentType: type, upsert: true });
    if (error) throw new Error("写真を保存できませんでした：" + error.message);
  }
  async function signed(paths) {
    const need = [...new Set(paths)].filter((p) => p && (!urls[p] || Date.now() - urls[p].at > 50 * 60e3));
    if (need.length && X.sb() && X.session()) {
      const { data } = await X.sb().storage.from("house-builder").createSignedUrls(need, 3600);
      for (const d of data || []) if (d.signedUrl) urls[d.path] = { url: d.signedUrl, at: Date.now() };
    }
  }
  const urlOf = (p) => (p && urls[p] ? urls[p].url : "");
  async function setSourceBlob(blob, src) {
    if (!X.session()) return toast("塗り替えにはログインが必要です（右上の⚙︎）", "ng");
    if (!(await ensureMember())) return;
    busy("写真を準備しています…");
    try {
      const { im, u } = await loadImg(blob);
      let full, thumb;
      try { full = await crop(im, STORE_MAX, STORE_Q); thumb = await crop(im, THUMB_MAX, 0.82); } finally { URL.revokeObjectURL(u); }
      const sid = uid();
      busyMsg("写真を保存しています…");
      await upload(`paint/${sid}_src.jpg`, full.blob); await upload(`paint/${sid}_src_t.jpg`, thumb.blob);
      if (draft.preview) URL.revokeObjectURL(draft.preview);
      draft.src = { ...src, path: `paint/${sid}_src.jpg` }; draft.srcThumb = `paint/${sid}_src_t.jpg`;
      draft.srcW = full.w; draft.srcH = full.h; draft.preview = URL.createObjectURL(full.blob);
      unbusy();
      if (full.cropped) toast("AIの絵と重ねて見比べられるように、写真の端を少し切りそろえました");
    } catch (e) { unbusy(); toast(e.message || String(e), "ng"); }
    render();
  }
  function pickBoard() {
    const list = Object.values(DB.board || {}).filter((p) => p.path).sort((a, b) => (b.created || 0) - (a.created || 0));
    if (!list.length) return toast("好みタブにまだ写真がありません", "ng");
    const m = modal("好みタブの写真から選ぶ", `<div class="bdgrid">${list.map((p) => `<div class="bdtile" data-pb="${esc(p.id)}"><div class="bdimg"><img data-th="${esc(p.thumb)}" alt=""></div>${p.tags?.mood ? `<div class="bdmeta"><small>${esc(p.tags.mood)}</small></div>` : ""}</div>`).join("")}</div>`);
    signed(list.map((p) => p.thumb)).then(() => $$("img[data-th]", m).forEach((im) => { const u = urlOf(im.dataset.th); if (u) im.src = u; }));
    $$("[data-pb]", m).forEach((b) => b.onclick = async () => {
      const p = DB.board[b.dataset.pb]; m.remove();
      try {
        busy("写真を開いています…");
        await signed([p.path]); const r = await fetch(urlOf(p.path)); if (!r.ok) throw new Error("写真を開けませんでした");
        const blob = await r.blob(); unbusy();
        await setSourceBlob(blob, { kind: "board", ref: p.id });
      } catch (e) { unbusy(); toast(e.message || String(e), "ng"); }
    });
  }
  // できた絵をもとに、もう一度変える（元＝できた絵）
  function fromResult(p) {
    if (draft.preview) URL.revokeObjectURL(draft.preview);
    draft.src = { kind: "paint", ref: p.id, path: p.out }; draft.srcThumb = p.outThumb || p.out;
    draft.srcW = p.outW; draft.srcH = p.outH; draft.preview = "";
    draft.parts = {}; draft.note = "";
    open = null; render(); $("#v-paint .scroll").scrollTop = 0;
    toast("できた絵をもとに、別の所を変えられます");
  }
  // 同じ写真で、条件を変えてもう一度
  function sameSource(p) {
    if (draft.preview) URL.revokeObjectURL(draft.preview);
    draft.src = { ...p.src }; draft.srcThumb = p.srcThumb; draft.srcW = p.srcW; draft.srcH = p.srcH; draft.preview = "";
    draft.parts = Object.fromEntries((p.parts || []).map((x) => [x.k, { i: PART[x.k]?.opts.findIndex((o) => o[0] === x.label) ?? -1, color: x.color || "", text: x.text || "" }]));
    draft.note = p.note || ""; draft.quality = p.quality || "high";
    open = null; render(); $("#v-paint .scroll").scrollTop = 0;
  }

  // ── 作る ──
  function chosenParts() {
    return PARTS.map((P) => {
      const d = draft.parts[P.k]; if (!d) return null;
      const o = d.i >= 0 ? P.opts[d.i] : null;
      if (!o && !d.color && !d.text) return null;
      return { k: P.k, name: P.name, label: o ? o[0] : (d.color ? "指定の色" : "自由に指定"), en: o ? (d.color ? `${o[1]}, but in the exact color given here instead of its usual color` : o[1]) : "", color: d.color || "", text: d.text || "" };
    }).filter(Boolean);
  }
  function startFlow() {
    if (!draft.src) return toast("先に元の写真を選んでください", "ng");
    const parts = chosenParts(); if (!parts.length) return toast("変える所を1つ以上選んでください", "ng");
    const e = estimate(draft.quality, draft.srcW, draft.srcH);
    modal("塗り替えますか？", `
      <ul class="mtul">${parts.map((x) => `<li><b>${esc(x.name)}</b>：${esc(x.label)}${x.color ? ` <span class="ptdot" style="background:${esc(x.color)}"></span>` : ""}${x.text ? `（${esc(x.text)}）` : ""}</li>`).join("")}</ul>
      <p class="hint"><b>料金：1回 約${e.yen}円</b>${e.avg ? `（これまでの実際は平均${e.avg}円）` : ""}。OpenAIの画像AIを使うので、押すたびにOpenAIのアカウントに料金がかかります。</p>
      <p class="hint">できるまで1〜2分ほどかかります。待つあいだ、ほかのタブを見ていても大丈夫です。</p>`,
      [["no", "やめる", ""], ["go", `塗り替える（約${e.yen}円）`, "pri"]], (a) => { if (a === "go") start(parts); });
  }
  async function start(parts) {
    if (!X.session()) return toast("ログインしてください（右上の⚙︎）", "ng");
    if (!(await ensureMember())) return;
    const id = uid();
    const p = { id, src: { ...draft.src }, srcThumb: draft.srcThumb, srcW: draft.srcW, srcH: draft.srcH,
      parts: parts.map(({ k, label, en, color, text }) => ({ k, label, en, color, text })), note: draft.note.trim().slice(0, 300), quality: draft.quality,
      status: "pending", started: Date.now(), likes: [], memo: "", created: Date.now() };
    busy("AIに頼んでいます…");
    try {
      if (!(await touch(p))) throw new Error("保存できませんでした。ネットにつながっているか確認してください");
      await callAI({ action: "paint", id });
      unbusy(); toast("塗り替えを始めました。1〜2分でできます");
      open = id; render(); $("#v-paint .scroll").scrollTop = 0; watch();
    } catch (e) {
      unbusy(); p.status = "error"; p.err = e.message || String(e); touch(p);
      toast("始められませんでした：" + p.err, "ng"); render();
    }
  }
  async function retry(p) {
    const e = estimate(p.quality || "high", p.srcW, p.srcH);
    modal("もう一度作りますか？", `<p class="hint">同じ条件でもう一度作ります。1回 約${e.yen}円かかります。</p>`, [["no", "やめる", ""], ["go", `作る（約${e.yen}円）`, "pri"]], async (a) => {
      if (a !== "go") return;
      p.status = "pending"; p.started = Date.now(); p.err = null; await touch(p);
      try { await callAI({ action: "paint", id: p.id }); render(); watch(); }
      catch (er) { p.status = "error"; p.err = er.message || String(er); touch(p); toast(p.err, "ng"); render(); }
    });
  }
  async function makeOutThumb(p) {
    try {
      await signed([p.out]); const r = await fetch(urlOf(p.out)); if (!r.ok) return;
      const { im, u } = await loadImg(await r.blob());
      const c = document.createElement("canvas"), s = Math.min(1, THUMB_MAX / Math.max(im.naturalWidth, im.naturalHeight));
      c.width = Math.round(im.naturalWidth * s); c.height = Math.round(im.naturalHeight * s);
      const g = c.getContext("2d"); g.imageSmoothingQuality = "high"; g.drawImage(im, 0, 0, c.width, c.height); URL.revokeObjectURL(u);
      const b = await new Promise((res) => c.toBlob(res, "image/jpeg", 0.82));
      const path = `paint/${p.id}_out_t.jpg`; await upload(path, b);
      p.outThumb = path; touch(p); if (X.view() === "paint" && !open) render();
    } catch (e) { console.warn(e); }
  }

  // ── 画面 ──
  const sorted = () => Object.values(PT()).sort((a, b) => (b.created || 0) - (a.created || 0));
  const yen = (n) => `${Math.round(n).toLocaleString("ja-JP")}円`;
  async function render() {
    const box = $("#paints"); if (!box) return;
    if (open && PT()[open]) return renderOne(PT()[open]);
    open = null;
    loadPrice().then(() => { const e1 = $("#ptCostH"), e2 = $("#ptCostM"); if (e1) e1.textContent = `約${estimate("high", draft.srcW, draft.srcH).yen}円`; if (e2) e2.textContent = `約${estimate("medium", draft.srcW, draft.srcH).yen}円`; });
    const all = sorted(), ps = people();
    const spent = all.reduce((a, p) => a + (p.cost?.yen || 0), 0), nDone = all.filter((p) => p.status === "done").length;
    const pal = (DB.boardMeta?.summary?.palette || []).filter((c) => /^#[0-9a-f]{6}$/i.test(c.hex || ""));
    const eH = estimate("high", draft.srcW, draft.srcH), eM = estimate("medium", draft.srcW, draft.srcH);
    box.innerHTML = `
      <h1 class="pg">内装の塗り替え<small>${all.length || ""}</small></h1>
      <div class="card ptwarn"><b>料金がかかります</b>：「塗り替える」を押すたびに、OpenAIの画像AIの料金（1回 約${eH.yen}円・標準なら約${eM.yen}円）がOpenAIのアカウントにかかります。${spent ? `これまで${nDone}回で約${yen(spent)}。` : ""}</div>
      <div class="card">
        <h3>1. 元の写真</h3>
        ${draft.src ? `<div class="ptsrc"><img id="ptSrcImg" alt=""><small class="hint">${draft.src.kind === "paint" ? "前にできた絵をもとにします" : draft.src.kind === "board" ? "好みタブの写真" : esc(draft.src.name || "")}${draft.srcW ? `・${draft.srcW}×${draft.srcH}px` : ""}</small></div>` : `<p class="hint">今の家やモデルハウスの部屋の写真を選んでください。部屋全体が写っているほど、きれいに張り替わります。</p>`}
        <div class="btns"><label class="btn ${draft.src ? "" : "pri"}">写真を選ぶ<input type="file" id="ptFile" accept="image/*" hidden></label>${Object.keys(DB.board || {}).length ? `<button class="btn" id="ptBoard">好みタブの写真から</button>` : ""}</div>
      </div>
      <div class="card form">
        <h3>2. 変える所と、色・素材</h3>
        <p class="hint">変えたい所だけ選んでください。選ばなかった所と家具・窓・照明はそのまま残します。</p>
        ${PARTS.map((P) => partRow(P, pal)).join("")}
        <div class="row"><label>全体へのお願い（あれば）</label><input id="ptNote" value="${esc(draft.note)}" placeholder="例：照明は電球色のまま、木目は細かめ"></div>
      </div>
      <div class="card">
        <h3>3. 仕上がり</h3>
        <div class="owners" id="ptQ"><button data-q="high" class="${draft.quality === "high" ? "on" : ""}">高画質 <small id="ptCostH">約${eH.yen}円</small></button><button data-q="medium" class="${draft.quality === "medium" ? "on" : ""}">標準 <small id="ptCostM">約${eM.yen}円</small></button></div>
        <p class="hint">できる絵は長辺1536pxです（AIが作れるいちばん大きい大きさ）。元の写真は長辺2400pxのまま残します。</p>
        <div class="btns"><button class="btn pri" id="ptGo">塗り替える（約${(draft.quality === "high" ? eH : eM).yen}円）</button></div>
      </div>
      ${all.length ? `<h3 class="ptlh">これまでの塗り替え</h3><div class="bdgrid">${all.map(tile).join("")}</div>` : ""}
      <p class="hint" style="margin-top:12px">写真とできた絵は家族のアカウントとも共有されます。${X.session() ? "" : "使うには、右上の⚙︎（設定）でログインしてください。"}</p>`;
    $("#ptFile").onchange = (e) => { const f = e.target.files[0]; if (f) setSourceBlob(f, { kind: "file", name: f.name }); };
    const pb = $("#ptBoard"); if (pb) pb.onclick = pickBoard;
    $("#ptNote").oninput = (e) => { draft.note = e.target.value; };
    $$("#ptQ [data-q]").forEach((b) => b.onclick = () => { draft.quality = b.dataset.q; render(); });
    $("#ptGo").onclick = startFlow;
    bindParts(box);
    $$("[data-po]", box).forEach((b) => b.onclick = () => { open = b.dataset.po; mode = "cmp"; pos = 50; render(); $("#v-paint .scroll").scrollTop = 0; });
    $$("[data-pl]", box).forEach((b) => b.onclick = (e) => { e.stopPropagation(); like(PT()[b.dataset.pl], b.dataset.n); });
    const si = $("#ptSrcImg");
    if (si) { if (draft.preview) si.src = draft.preview; else { await signed([draft.srcThumb]); si.src = urlOf(draft.srcThumb); } }
    await signed(all.map((p) => p.outThumb || p.srcThumb));
    $$("img[data-th]", box).forEach((im) => { const u = urlOf(im.dataset.th); if (u) im.src = u; });
    tickPending();
  }
  function partRow(P, pal) {
    const d = draft.parts[P.k] || { i: -1, color: "", text: "" };
    const on = d.i >= 0 || d.color || d.text;
    return `<div class="ptpart ${on ? "on" : ""}" data-pk="${P.k}">
      <label>${esc(P.name)}</label>
      <div class="ptopts"><button data-pi="-1" class="${d.i < 0 ? "sel" : ""}">変えない</button>${P.opts.map((o, i) => `<button data-pi="${i}" class="${d.i === i ? "sel" : ""}"><span class="ptdot" style="background:${o[2]}"></span>${esc(o[0])}</button>`).join("")}</div>
      ${on ? `<div class="ptmore">
        <span class="hint">色を指定：</span><input type="color" data-pc value="${esc(d.color || (d.i >= 0 ? P.opts[d.i][2] : "#cccccc"))}"> ${d.color ? `<button class="tb" data-pcx>色の指定をやめる</button>` : ""}
        ${pal.length ? `<span class="hint" style="margin-left:6px">好みの色：</span>${pal.map((c) => `<button class="ptpal" data-pp="${esc(c.hex)}" title="${esc(c.name)}" style="background:${esc(c.hex)}"></button>`).join("")}` : ""}
        <input data-pt value="${esc(d.text)}" placeholder="ひとこと（例：つや消し、幅広の板、タイルは大判）">
      </div>` : ""}
    </div>`;
  }
  function bindParts(box) {
    $$(".ptpart", box).forEach((row) => {
      const k = row.dataset.pk, get = () => (draft.parts[k] ||= { i: -1, color: "", text: "" });
      $$("[data-pi]", row).forEach((b) => b.onclick = () => { const d = get(); d.i = +b.dataset.pi; if (d.i < 0) { delete draft.parts[k]; } else d.color = ""; render(); });
      const c = $("[data-pc]", row); if (c) c.onchange = (e) => { get().color = e.target.value; render(); };
      const cx = $("[data-pcx]", row); if (cx) cx.onclick = () => { get().color = ""; render(); };
      $$("[data-pp]", row).forEach((b) => b.onclick = () => { get().color = b.dataset.pp; render(); });
      const t = $("[data-pt]", row); if (t) t.oninput = (e) => { get().text = e.target.value.slice(0, 200); };
    });
  }
  const specText = (p) => (p.parts || []).map((x) => `${PART[x.k]?.name.replace(/（.*）/, "") || x.k}：${x.label}`).join("・");
  function tile(p) {
    const ps = people();
    return `<div class="bdtile" data-po="${esc(p.id)}">
      <div class="bdimg"><img data-th="${esc(p.outThumb || p.srcThumb)}" alt="" loading="lazy">
        ${p.status === "pending" ? `<span class="tag ptpend">作成中 <span data-pend="${esc(p.id)}"></span></span>` : p.status === "error" ? `<span class="tag sell bdun">できませんでした</span>` : ""}</div>
      <div class="bdmeta"><small>${esc(specText(p))}</small>
        ${p.status === "done" ? `<div class="bdlikes">${ps.map((n) => `<button data-pl="${esc(p.id)}" data-n="${esc(n)}" class="${(p.likes || []).includes(n) ? "on" : ""}">♥ ${esc(n)}</button>`).join("")}</div>` : ""}</div>
    </div>`;
  }
  function like(p, n) {
    if (!p) return;
    const s = new Set(p.likes || []); s.has(n) ? s.delete(n) : s.add(n); p.likes = [...s];
    touch(p); render();
  }
  async function download(path, name) {
    try {
      const { data, error } = await X.sb().storage.from("house-builder").createSignedUrl(path, 600, { download: name });
      if (error) throw error;
      const a = document.createElement("a"); a.href = data.signedUrl; a.download = name; document.body.appendChild(a); a.click(); a.remove();
    } catch (e) { toast("保存できませんでした：" + (e.message || e), "ng"); }
  }
  async function renderOne(p) {
    const box = $("#paints"), ps = people();
    const sibs = sorted().filter((q) => q.id !== p.id && q.src?.path === p.src?.path && q.status === "done");
    const done = p.status === "done";
    box.innerHTML = `
      <div class="btns" style="margin:0 0 10px"><button class="btn" id="ptBack">‹ 一覧</button>
        ${done ? `<div class="seg" id="ptMode">${[["cmp", "重ねてくらべる"], ["side", "並べる"], ["after", "塗り替え後"], ["before", "元の写真"]].map(([k, l]) => `<button data-m="${k}" class="${mode === k ? "on" : ""}">${l}</button>`).join("")}</div>` : ""}</div>
      ${done ? viewer(p) : p.status === "pending" ? `<div class="card"><p><b>作っています…</b> <span data-pend="${esc(p.id)}"></span></p><p class="hint">1〜2分ほどでできます。ほかのタブを見ていても大丈夫です。</p><div class="ptsrc"><img data-full="${esc(p.srcThumb)}" alt=""></div></div>`
        : `<div class="card"><p><b>できませんでした</b></p><p class="hint">${esc(p.err || "")}</p><div class="btns"><button class="btn pri" id="ptRetry">もう一度作る</button></div></div>`}
      <div class="card">
        <h3>変えた所</h3>
        <ul class="mtul">${(p.parts || []).map((x) => `<li><b>${esc(PART[x.k]?.name || x.k)}</b>：${esc(x.label)}${x.color ? ` <span class="ptdot" style="background:${esc(x.color)}"></span>${esc(x.color)}` : ""}${x.text ? `（${esc(x.text)}）` : ""}</li>`).join("")}</ul>
        ${p.note ? `<p class="hint">お願い：${esc(p.note)}</p>` : ""}
        ${done ? `<div class="bdlikes big" style="margin-top:8px">${ps.map((n) => `<button data-pl="${esc(p.id)}" data-n="${esc(n)}" class="${(p.likes || []).includes(n) ? "on" : ""}">♥ ${esc(n)}</button>`).join("")}</div>
        <div class="form" style="margin-top:8px"><div class="row"><label>メモ</label><input id="ptMemo" value="${esc(p.memo || "")}" placeholder="例：床はいいけど壁はもう少し明るく"></div></div>` : ""}
        <p class="hint">${p.quality === "medium" ? "標準" : "高画質"}${p.cost?.yen ? `・料金 約${p.cost.yen}円` : ""}${p.created ? `・${new Date(p.created).toLocaleString("ja-JP", { month: "numeric", day: "numeric", hour: "2-digit", minute: "2-digit" })}` : ""}</p>
      </div>
      ${sibs.length ? `<div class="card"><h3>同じ写真のほかの塗り替え</h3><div class="ptsibs">${sibs.map((q) => `<button data-po="${esc(q.id)}"><img data-th="${esc(q.outThumb || q.srcThumb)}" alt=""><small>${esc(specText(q))}</small></button>`).join("")}</div></div>` : ""}
      <div class="btns">
        ${done ? `<button class="btn" id="ptDl">端末に保存</button><button class="btn" id="ptAgain">これをもとに別の所も変える</button>` : ""}
        <button class="btn" id="ptSame">同じ写真で条件を変える</button>
        <button class="btn danger" id="ptDel">消す</button>
      </div>`;
    $("#ptBack").onclick = () => { open = null; render(); };
    $$("#ptMode [data-m]").forEach((b) => b.onclick = () => { mode = b.dataset.m; render(); });
    $$("[data-pl]", box).forEach((b) => b.onclick = () => like(p, b.dataset.n));
    $$("[data-po]", box).forEach((b) => b.onclick = () => { open = b.dataset.po; render(); $("#v-paint .scroll").scrollTop = 0; });
    const mm = $("#ptMemo"); if (mm) mm.onchange = (e) => { p.memo = e.target.value.trim().slice(0, 200); touch(p); };
    const rt = $("#ptRetry"); if (rt) rt.onclick = () => retry(p);
    const dl = $("#ptDl"); if (dl) dl.onclick = () => download(p.out, `塗り替え_${p.id}.png`);
    const ag = $("#ptAgain"); if (ag) ag.onclick = () => fromResult(p);
    $("#ptSame").onclick = () => sameSource(p);
    $("#ptDel").onclick = () => modal("この塗り替えを消しますか？", `<p class="hint">家族のアカウントからも消えます。元の写真はほかの塗り替えで使っていれば残します。</p>`, [["no", "やめる", ""], ["go", "消す", "danger"]], async (a) => {
      if (a !== "go") return;
      delete PT()[p.id]; saveDB(); push(p.id); open = null;
      const still = Object.values(PT()).some((q) => q.src?.path === p.src?.path);
      const rm = [p.out, p.outThumb, ...(still || p.src?.kind === "paint" ? [] : [p.src?.path, p.srcThumb])].filter(Boolean);
      if (X.sb() && X.session() && rm.length) await X.sb().storage.from("house-builder").remove(rm).catch(() => {});
      toast("消しました"); render();
    });
    const rng = $("#ptRng"); if (rng) rng.oninput = (e) => { pos = +e.target.value; const a = $("#ptA"), bar = $("#ptBar"); if (a) { a.style.clipPath = `inset(0 0 0 ${pos}%)`; a.style.webkitClipPath = a.style.clipPath; } if (bar) bar.style.left = `${pos}%`; };
    await signed([p.src?.path, p.out, p.srcThumb, ...sibs.map((q) => q.outThumb || q.srcThumb)]);
    $$("img[data-full]", box).forEach((im) => { const u = urlOf(im.dataset.full); if (u) im.src = u; });
    $$("img[data-th]", box).forEach((im) => { const u = urlOf(im.dataset.th); if (u) im.src = u; });
    tickPending();
    if (done && !p.outThumb) makeOutThumb(p);
  }
  function viewer(p) {
    const pad = ((p.outH || 2) / (p.outW || 3)) * 100;
    if (mode === "side") return `<div class="ptside"><figure><img data-full="${esc(p.src.path)}" alt=""><figcaption>元の写真</figcaption></figure><figure><img data-full="${esc(p.out)}" alt=""><figcaption>塗り替え後</figcaption></figure></div>`;
    if (mode === "before" || mode === "after") return `<div class="bdbig"><img data-full="${esc(mode === "before" ? p.src.path : p.out)}" alt=""></div>`;
    return `<div class="ptcmp" style="padding-top:${pad.toFixed(2)}%">
      <img data-full="${esc(p.src.path)}" alt="元の写真"><img id="ptA" data-full="${esc(p.out)}" alt="塗り替え後" style="clip-path:inset(0 0 0 ${pos}%);-webkit-clip-path:inset(0 0 0 ${pos}%)">
      <div class="ptbar" id="ptBar" style="left:${pos}%"></div><span class="ptlab l">元</span><span class="ptlab r">塗り替え後</span>
      <input type="range" id="ptRng" min="0" max="100" value="${pos}" aria-label="くらべる位置">
    </div><p class="hint" style="text-align:center">左右になぞると、元の写真と塗り替え後をくらべられます</p>`;
  }

  return { render, pull, watch };
}
