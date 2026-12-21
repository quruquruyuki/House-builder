// 種類・寸法・計算の共通部品
export const TSUBO = 3.305785, JO = 1.62, MOD = 0.455;
export const BASE = 0.5, FH = 2.9, CEIL = 2.4, SLAB = 0.06, WT = 0.12;

// 部屋の種類：c=図の色, f=床の仕上げ(3D), w/h=追加時の大きさ(m), cat=分類
// floor:false → 延床面積に入れない, build:false → 建築面積にも入れない, out → 屋外（壁を立てない）
export const RT = {
  "LDK":        { c: "#efe7d6", f: "wood",  w: 5.46, h: 4.55, cat: "live" },
  "リビング":    { c: "#efe7d6", f: "wood",  w: 3.64, h: 3.64, cat: "live" },
  "ダイニング":  { c: "#efe7d6", f: "wood",  w: 2.73, h: 2.73, cat: "live" },
  "キッチン":    { c: "#efe7d6", f: "wood",  w: 2.73, h: 1.82, cat: "live" },
  "洋室":        { c: "#efe7d6", f: "wood",  w: 3.64, h: 2.73, cat: "room" },
  "主寝室":      { c: "#efe7d6", f: "wood",  w: 3.64, h: 3.64, cat: "room" },
  "子ども部屋":  { c: "#efe7d6", f: "wood",  w: 2.73, h: 3.64, cat: "room" },
  "和室":        { c: "#e4e8cc", f: "tatami", w: 2.73, h: 2.73, cat: "room" },
  "書斎":        { c: "#efe7d6", f: "wood",  w: 1.82, h: 1.82, cat: "room" },
  "浴室":        { c: "#d7e4ef", f: "wet",   w: 1.82, h: 1.82, cat: "wet" },
  "洗面所":      { c: "#d7e4ef", f: "wet",   w: 1.82, h: 1.82, cat: "wet" },
  "トイレ":      { c: "#d7e4ef", f: "wet",   w: 0.91, h: 1.82, cat: "wet" },
  "ランドリー":  { c: "#d7e4ef", f: "wet",   w: 1.82, h: 1.82, cat: "wet" },
  "玄関":        { c: "#d9d9dc", f: "stone", w: 1.82, h: 1.82, cat: "pass" },
  "ホール":      { c: "#efe7d6", f: "wood",  w: 1.82, h: 1.82, cat: "pass" },
  "廊下":        { c: "#efe7d6", f: "wood",  w: 0.91, h: 2.73, cat: "pass" },
  "階段":        { c: "#e6dcc8", f: "stair", w: 1.82, h: 1.82, cat: "pass" },
  "WIC":         { c: "#ebe4d4", f: "wood",  w: 1.82, h: 1.82, cat: "store" },
  "収納":        { c: "#ebe4d4", f: "wood",  w: 0.91, h: 0.91, cat: "store" },
  "納戸":        { c: "#ebe4d4", f: "wood",  w: 1.82, h: 1.82, cat: "store" },
  "SIC":         { c: "#d9d9dc", f: "stone", w: 0.91, h: 1.82, cat: "store" },
  "パントリー":  { c: "#ebe4d4", f: "wood",  w: 0.91, h: 1.82, cat: "store" },
  "備蓄倉庫":    { c: "#ebe4d4", f: "wood",  w: 0.91, h: 1.82, cat: "store" },
  "蓄電池置場":  { c: "#e2e2e5", f: "stone", w: 0.91, h: 0.91, cat: "store" },
  "宅配ボックス":{ c: "#e2e2e5", f: "stone", w: 0.91, h: 0.455, cat: "store" },
  "小屋裏収納":  { c: "#ebe4d4", f: "wood",  w: 2.73, h: 1.82, cat: "store", floor: false },
  "ガレージ":    { c: "#e2e2e5", f: "stone", w: 2.73, h: 5.46, cat: "garage" },
  "吹抜":        { c: "#ffffff", f: null,    w: 1.82, h: 1.82, cat: "void", floor: false },
  "バルコニー":  { c: "#ffffff", f: "deck",  w: 3.64, h: 0.91, cat: "out", floor: false, build: false, out: true },
  "ポーチ":      { c: "#ececef", f: "stone", w: 1.82, h: 0.91, cat: "out", floor: false, build: false, out: true },
  "ウッドデッキ":{ c: "#e0c9a6", f: "wdeck", w: 2.73, h: 1.82, cat: "out", floor: false, build: false, out: true },
};
export const RT_GROUPS = [
  ["くつろぐ・食べる", ["LDK", "リビング", "ダイニング", "キッチン"]],
  ["個室", ["主寝室", "子ども部屋", "洋室", "和室", "書斎"]],
  ["水まわり", ["浴室", "洗面所", "トイレ", "ランドリー"]],
  ["通路・階段", ["玄関", "ホール", "廊下", "階段"]],
  ["収納", ["WIC", "収納", "納戸", "SIC", "パントリー", "小屋裏収納"]],
  ["容積率の緩和", ["備蓄倉庫", "蓄電池置場", "宅配ボックス"]],
  ["その他", ["ガレージ", "吹抜", "バルコニー", "ポーチ", "ウッドデッキ"]],
];
export const FLOORCOL = { wood: "#efe6d2", tatami: "#d9dfae", wet: "#dbe7f0", stone: "#cfcfd3", stair: "#d8c6a6", deck: "#e4e4e8", wdeck: "#b48e64" };
export const rt = (t) => RT[t] || RT["洋室"];
export const isFloor = (r) => rt(r.type).floor !== false;
export const isBuild = (r) => rt(r.type).build !== false;
export const isOut = (r) => !!rt(r.type).out;
export const isHabitable = (r) => ["live", "room"].includes(rt(r.type).cat);

// 家具：w=横, d=奥行, h=高さ(m)。回転0で「背」が上（北）側
export const FURN = {
  sofa3:    { n: "ソファ 3人", w: 2.0,  d: 0.88, h: 0.8,  c: "#8a9bb0", s: "sofa", g: "リビング" },
  sofa2:    { n: "ソファ 2人", w: 1.6,  d: 0.85, h: 0.8,  c: "#8a9bb0", s: "sofa", g: "リビング" },
  lowtable: { n: "ローテーブル", w: 1.0, d: 0.5, h: 0.38, c: "#9b7350", s: "table", g: "リビング" },
  tv:       { n: "テレビ台", w: 1.8,   d: 0.42, h: 0.45, c: "#5d5148", s: "tv",   g: "リビング" },
  dining4:  { n: "ダイニング 4人", w: 1.35, d: 0.8, h: 0.72, c: "#9b7350", s: "dining", g: "ダイニング・キッチン" },
  dining6:  { n: "ダイニング 6人", w: 1.8, d: 0.9, h: 0.72, c: "#9b7350", s: "dining", g: "ダイニング・キッチン" },
  kitchenI: { n: "キッチン I型", w: 2.55, d: 0.65, h: 0.85, c: "#e8e6e1", s: "kitchen", g: "ダイニング・キッチン" },
  kitchenIs:{ n: "アイランドキッチン", w: 2.59, d: 0.97, h: 0.85, c: "#e8e6e1", s: "kitchen", g: "ダイニング・キッチン" },
  fridge:   { n: "冷蔵庫", w: 0.69,   d: 0.74, h: 1.85, c: "#d9dcde", g: "ダイニング・キッチン" },
  cupboard: { n: "食器棚", w: 1.2,    d: 0.45, h: 2.0,  c: "#b08a63", g: "ダイニング・キッチン" },
  bedS:     { n: "ベッド S", w: 0.97, d: 1.95, h: 0.45, c: "#f1efe9", s: "bed", g: "寝室・個室" },
  bedSD:    { n: "ベッド SD", w: 1.2, d: 1.95, h: 0.45, c: "#f1efe9", s: "bed", g: "寝室・個室" },
  bedD:     { n: "ベッド D", w: 1.4,  d: 1.95, h: 0.45, c: "#f1efe9", s: "bed", g: "寝室・個室" },
  bedQ:     { n: "ベッド Q", w: 1.6,  d: 1.95, h: 0.45, c: "#f1efe9", s: "bed", g: "寝室・個室" },
  desk:     { n: "デスク", w: 1.0,    d: 0.6,  h: 0.72, c: "#b08a63", s: "table", g: "寝室・個室" },
  shelf:    { n: "本棚", w: 0.9,      d: 0.35, h: 1.8,  c: "#b08a63", g: "寝室・個室" },
  wardrobe: { n: "タンス", w: 1.0,    d: 0.6,  h: 1.8,  c: "#b08a63", g: "寝室・個室" },
  washer:   { n: "洗濯機", w: 0.64,   d: 0.64, h: 1.05, c: "#eef0f2", g: "水まわり" },
  tub:      { n: "浴槽", w: 1.6,      d: 0.8,  h: 0.55, c: "#f4f7f8", s: "tub", g: "水まわり" },
  vanity:   { n: "洗面台", w: 0.75,   d: 0.55, h: 0.85, c: "#f4f4f2", g: "水まわり" },
  toilet:   { n: "便器", w: 0.4,      d: 0.7,  h: 0.75, c: "#fafafa", s: "toilet", g: "水まわり" },
  piano:    { n: "ピアノ", w: 1.55,   d: 0.65, h: 1.3,  c: "#26221f", g: "その他" },
  mirror:   { n: "姿見", w: 0.4,    d: 0.3,  h: 1.5,  c: "#d8dde2", g: "その他" },
  other:    { n: "その他の家具", w: 0.8, d: 0.4, h: 0.8, c: "#cfc6b8", g: "その他" },
  plant:    { n: "観葉植物", w: 0.4,  d: 0.4,  h: 1.4,  c: "#5d8a4e", s: "plant", g: "その他" },
  car:      { n: "車（普通車）", w: 1.75, d: 4.7, h: 1.5, c: "#6c7f99", s: "car", g: "外" },
  carK:     { n: "車（軽）", w: 1.48, d: 3.4, h: 1.65, c: "#c9b28a", s: "car", g: "外" },
  bike:     { n: "自転車", w: 0.6,    d: 1.8,  h: 1.0,  c: "#555555", g: "外" },
};
// 写真からAIでつくった家具（id → {name, w,d,h(m), parts, thumb, category}）
export const CUSTOM = {};
export const fdef = (kind) => {
  if (String(kind).startsWith("custom:")) {
    const c = CUSTOM[kind.slice(7)];
    if (c) return { n: c.name, w: c.w, d: c.d, h: c.h, c: c.color || "#b9a58c", s: "custom", g: c.category || "その他", parts: c.parts, custom: true };
    return { n: "（削除された家具）", w: 0.8, d: 0.8, h: 0.8, c: "#bbb", g: "その他" };
  }
  return FURN[kind];
};
// 持ち物（id → {kind, name, w,d,h(m), sort, owner, memo, photo, model}）。置いた家具は inv で持ち物を指す
export const INV = {};
export const fdim = (o) => {
  const it = o.inv ? INV[o.inv] : null;
  if (it) {
    const k = (it.model && CUSTOM[it.model] ? fdef("custom:" + it.model) : FURN[it.kind]) || FURN.other;
    return { w: it.w ?? k.w, d: it.d ?? k.d, h: it.h ?? k.h, c: k.c, n: it.name || k.n, s: k.s, parts: k.parts, base: k, photo: it.photo, inv: it };
  }
  const k = fdef(o.kind) || { n: "?", w: 1, d: 1, h: 1, c: "#999" };
  return { w: o.w ?? k.w, d: o.d ?? k.d, h: o.h ?? k.h, c: k.c, n: o.name || k.n, s: k.s, parts: k.parts, base: k };
};
// 種類のアイコン（家具を編集・持ち物・未配置で使う）
export const TYPES = [
  ["sofa3", "ソファ", "sofa"], ["bedSD", "ベッド", "bed"], ["fridge", "冷蔵庫", "fridge"], ["washer", "洗濯機", "washer"],
  ["dining4", "テーブル", "table"], ["desk", "デスク", "desk"], ["shelf", "本棚", "shelf"], ["tv", "テレビ台", "tv"],
  ["wardrobe", "タンス", "wardrobe"], ["cupboard", "食器棚", "cupboard"], ["lowtable", "ローテーブル", "low"], ["piano", "ピアノ", "piano"],
  ["plant", "植物", "plant"], ["mirror", "姿見", "mirror"], ["bike", "自転車", "bike"], ["car", "車", "car"], ["other", "その他", "box"],
];
const IC = {
  sofa: "M4 11V8a2 2 0 012-2h12a2 2 0 012 2v3M3 11h18v5H3zM5 16v2M19 16v2",
  bed: "M3 18V7M3 13h18v5M21 18v-5M6 13v-3h5v3",
  fridge: "M6 3h12v18H6zM6 10h12M9 6v2M9 13v3",
  washer: "M5 3h14v18H5zM5 7h14M12 15a3.5 3.5 0 100-.01",
  table: "M3 8h18M5 8v11M19 8v11",
  desk: "M3 9h18M5 9v10M19 9v10M13 9v5h6",
  shelf: "M6 3h12v18H6zM6 9h12M6 15h12",
  tv: "M3 5h18v11H3zM8 20h8M12 16v4",
  wardrobe: "M5 3h14v18H5zM12 3v18M10 11v2M14 11v2",
  cupboard: "M5 3h14v18H5zM5 11h14M9 7h6",
  low: "M3 12h18M6 12v5M18 12v5",
  piano: "M4 6h16v12H4zM4 13h16M8 13v5M12 13v5M16 13v5",
  plant: "M12 21v-7M8 21h8M12 14c-4 0-6-3-6-7 4 0 6 3 6 7zM12 14c4 0 6-3 6-7-4 0-6 3-6 7",
  mirror: "M8 3h8v15H8zM7 21h10",
  bike: "M6 17a3 3 0 100-.01M18 17a3 3 0 100-.01M6 17l4-7h5l3 7M10 10l-1-3H7",
  car: "M4 16V12l2-5h12l2 5v4zM4 16v2M20 16v2M7 13h.01M17 13h.01",
  box: "M4 7l8-4 8 4v10l-8 4-8-4zM4 7l8 4 8-4M12 11v10",
};
export const iconSvg = (key) => `<svg class="fic" viewBox="0 0 24 24"><path d="${IC[key] || IC.box}"/></svg>`;
export const iconOf = (kind) => { const t = TYPES.find((x) => x[0] === kind); if (t) return t[2]; const s = FURN[kind]?.s; return { sofa: "sofa", bed: "bed", table: "table", dining: "table", tv: "tv", kitchen: "cupboard", tub: "box", toilet: "box", car: "car", plant: "plant" }[s] || (/bed/.test(kind) ? "bed" : /car/.test(kind) ? "car" : "box"); };

// 窓・ドア：sill=床からの下端, head=上端(m)
export const OPEN = {
  door:         { n: "開き戸", w: 0.8,  sill: 0,   head: 2.0, t: "door" },
  sliding:      { n: "引き戸", w: 0.9,  sill: 0,   head: 2.0, t: "slide" },
  entrance:     { n: "玄関ドア", w: 0.9, sill: 0,   head: 2.2, t: "door" },
  window:       { n: "腰窓", w: 1.65,   sill: 0.9, head: 2.0, t: "win" },
  tall_window:  { n: "掃き出し窓", w: 1.65, sill: 0, head: 2.0, t: "win" },
  small_window: { n: "小窓", w: 0.6,    sill: 1.3, head: 1.8, t: "win" },
};
export const odim = (o) => {
  const k = OPEN[o.kind] || OPEN.window;
  return { w: o.w ?? k.w, sill: o.sill ?? k.sill, head: o.head ?? k.head, t: k.t, n: k.n };
};

// 用途地域（よくある値。実際は市の都市計画で確認）
export const ZONES = {
  "第一種低層住居専用地域": [50, 100, 0.4],
  "第二種低層住居専用地域": [50, 100, 0.4],
  "田園住居地域": [50, 100, 0.4],
  "第一種中高層住居専用地域": [60, 200, 0.4],
  "第二種中高層住居専用地域": [60, 200, 0.4],
  "第一種住居地域": [60, 200, 0.4],
  "第二種住居地域": [60, 200, 0.4],
  "準住居地域": [60, 200, 0.4],
  "近隣商業地域": [80, 300, 0.6],
  "準工業地域": [60, 200, 0.6],
  "その他（手入力）": null,
};

// ── 計算 ──
export const r3 = (v) => Math.round(v * 1000) / 1000;
export const snapTo = (v, s) => r3(Math.round(v / s) * s);
export const uid = () => Math.random().toString(36).slice(2, 10);

// 長方形の重なりを除いた面積・外周
export function unionInfo(rects) {
  if (!rects.length) return { area: 0, perim: 0 };
  const xs = [...new Set(rects.flatMap((r) => [r3(r.x), r3(r.x + r.w)]))].sort((a, b) => a - b);
  const ys = [...new Set(rects.flatMap((r) => [r3(r.y), r3(r.y + r.h)]))].sort((a, b) => a - b);
  const nx = xs.length - 1, ny = ys.length - 1;
  const cov = new Uint8Array(Math.max(0, nx * ny));
  let area = 0;
  for (let i = 0; i < nx; i++) {
    const mx = (xs[i] + xs[i + 1]) / 2;
    for (let j = 0; j < ny; j++) {
      const my = (ys[j] + ys[j + 1]) / 2;
      if (rects.some((r) => mx > r.x && mx < r.x + r.w && my > r.y && my < r.y + r.h)) {
        cov[i * ny + j] = 1; area += (xs[i + 1] - xs[i]) * (ys[j + 1] - ys[j]);
      }
    }
  }
  let perim = 0;
  const at = (i, j) => (i < 0 || j < 0 || i >= nx || j >= ny ? 0 : cov[i * ny + j]);
  for (let i = 0; i < nx; i++) for (let j = 0; j < ny; j++) {
    if (!at(i, j)) continue;
    const dx = xs[i + 1] - xs[i], dy = ys[j + 1] - ys[j];
    if (!at(i - 1, j)) perim += dy; if (!at(i + 1, j)) perim += dy;
    if (!at(i, j - 1)) perim += dx; if (!at(i, j + 1)) perim += dx;
  }
  return { area, perim, cov, xs, ys };
}
export const unionArea = (rects) => unionInfo(rects).area;

// 部屋の境目から壁の線をつくる（重なる線は1本にまとめる）
export function wallSegs(rooms) {
  const H = new Map(), V = new Map();
  const add = (m, k, a, b) => { k = r3(k); if (!m.has(k)) m.set(k, []); m.get(k).push([Math.min(a, b), Math.max(a, b)]); };
  for (const r of rooms) {
    add(H, r.y, r.x, r.x + r.w); add(H, r.y + r.h, r.x, r.x + r.w);
    add(V, r.x, r.y, r.y + r.h); add(V, r.x + r.w, r.y, r.y + r.h);
  }
  const out = [];
  const merge = (m, dir) => {
    for (const [k, arr] of m) {
      arr.sort((a, b) => a[0] - b[0]);
      let [s, e] = arr[0];
      for (let i = 1; i <= arr.length; i++) {
        if (i < arr.length && arr[i][0] <= e + 1e-6) { e = Math.max(e, arr[i][1]); continue; }
        if (e - s > 1e-3) out.push(dir === "h" ? { dir, c: k, s, e } : { dir, c: k, s, e });
        if (i < arr.length) [s, e] = arr[i];
      }
    }
  };
  merge(H, "h"); merge(V, "v");
  return out; // h: y=c, x=s..e / v: x=c, y=s..e
}
// 外壁だけ（片側が建物の外）の線
export function outerSegs(rooms) {
  const segs = wallSegs(rooms);
  const inside = (x, y) => rooms.some((r) => x > r.x && x < r.x + r.w && y > r.y && y < r.y + r.h);
  const out = [];
  for (const g of segs) {
    // 線を細かく区切って、片側が外かどうかを見る
    const pts = [g.s];
    const cuts = new Set();
    for (const r of rooms) for (const v of g.dir === "h" ? [r.x, r.x + r.w] : [r.y, r.y + r.h]) if (v > g.s && v < g.e) cuts.add(r3(v));
    pts.push(...[...cuts].sort((a, b) => a - b), g.e);
    for (let i = 0; i < pts.length - 1; i++) {
      const m = (pts[i] + pts[i + 1]) / 2, eps = 0.05;
      const a = g.dir === "h" ? inside(m, g.c - eps) : inside(g.c - eps, m);
      const b = g.dir === "h" ? inside(m, g.c + eps) : inside(g.c + eps, m);
      if (a !== b) out.push({ dir: g.dir, c: g.c, s: pts[i], e: pts[i + 1], outSide: a ? 1 : -1 });
    }
  }
  return out;
}
export const overlap = (a, b) => Math.max(0, Math.min(a.x + a.w, b.x + b.w) - Math.max(a.x, b.x)) * Math.max(0, Math.min(a.y + a.h, b.y + b.h) - Math.max(a.y, b.y));

// 家具の外形（回転込み）
export function fbox(o) {
  const d = fdim(o); const rot = ((o.rot || 0) % 180 + 180) % 180 === 90;
  const w = rot ? d.d : d.w, h = rot ? d.w : d.d;
  return { x: o.x - w / 2, y: o.y - h / 2, w, h };
}

// サンプル：4人家族・総二階 4LDK（約40坪）
export function samplePlan() {
  const u = 0.91, X = 0.91, Y = 1.82;
  const R = (type, name, x, y, w, h) => ({ id: uid(), type, name, x: r3(X + x * u), y: r3(Y + y * u), w: r3(w * u), h: r3(h * u) });
  const F = (kind, x, y, rot = 0) => ({ id: uid(), kind, x, y, rot });
  const O = (kind, x, y, rot = 0, flip = false, w) => ({ id: uid(), kind, x: r3(x), y: r3(y), rot, flip, ...(w ? { w } : {}) });
  const yy = (n) => r3(Y + n * u), xx = (n) => r3(X + n * u);
  return {
    id: uid(), name: "サンプル 4LDK 総二階", updated: Date.now(),
    site: {
      w: 10.92, d: 14.56, area: "", zone: "第一種低層住居専用地域", kenpei: 50, youseki: 100, road: 4, coef: 0.4,
      corner: false, roadDir: "南", setback: 0, extraPct: 25, tsubo: 80,
      makers: [{ name: "ヤザワランバー", price: "" }],
    },
    family: "夫婦＋子ども2人。共働き。",
    floors: [
      {
        rooms: [
          R("浴室", "浴室", 0, 0, 2, 2), R("洗面所", "洗面脱衣", 2, 0, 2, 2), R("トイレ", "トイレ", 4, 0, 1, 2), R("収納", "収納", 5, 0, 1, 2),
          R("廊下", "廊下", 0, 2, 6, 1), R("LDK", "LDK", 0, 3, 6, 5), R("階段", "階段", 6, 0, 2, 2), R("ホール", "ホール", 6, 2, 2, 3),
          R("SIC", "SIC", 8, 0, 2, 3), R("玄関", "玄関", 8, 3, 2, 2), R("和室", "和室", 6, 5, 4, 3),
        ],
        furn: [
          F("kitchenI", 2.51, 4.88), F("fridge", 4.21, 4.92), F("dining4", 4.2, 5.9), F("tv", 1.12, 7.6, 90), F("sofa3", 3.9, 7.6, 90),
          F("lowtable", 2.6, 7.6, 90), F("plant", 5.9, 8.7), F("lowtable", 8.19, 7.73), F("washer", 3.1, 2.2), F("vanity", 4.1, 2.12),
          F("tub", 1.82, 2.27), F("toilet", 5.005, 2.27), F("car", 3.0, 11.9), F("bike", 8.6, 12.2),
        ],
        open: [
          O("tall_window", 3.2, yy(8), 0, false, 2.55), O("tall_window", 8.19, yy(8), 0, false, 1.65), O("window", X, 7.0, 90),
          O("entrance", xx(10), 5.46, 90, true), O("door", 7.73, yy(5), 0, true), O("sliding", 6.82, yy(5), 0), O("sliding", 5.0, yy(3), 0),
          O("door", xx(6), 4.0, 90, true), O("door", 3.64, yy(2), 0, true), O("sliding", 1.82, yy(2), 0, false, 0.8),
          O("door", 4.55 + 0.455, yy(2), 0, true, 0.7), O("small_window", 1.82, Y, 0), O("small_window", 5.0, Y, 0), O("window", 3.64, Y, 0, false, 1.2),
          O("door", xx(8), 3.6, 90), O("window", xx(10), 8.2, 90), O("sliding", 5.915, yy(2), 0, false, 0.7),
        ],
      },
      {
        rooms: [
          R("納戸", "納戸", 0, 0, 2, 2), R("書斎", "書斎", 2, 0, 3, 3), R("トイレ", "トイレ", 5, 0, 1, 2), R("階段", "階段", 6, 0, 2, 2),
          R("納戸", "納戸", 8, 0, 2, 3), R("WIC", "WIC", 0, 2, 2, 2), R("ホール", "ホール", 5, 2, 3, 1), R("廊下", "廊下", 2, 3, 8, 1),
          R("主寝室", "主寝室", 0, 4, 4, 4), R("子ども部屋", "子ども部屋1", 4, 4, 3, 4), R("子ども部屋", "子ども部屋2", 7, 4, 3, 4),
          R("バルコニー", "バルコニー", 0, 8, 7, 1),
        ],
        furn: [
          F("bedD", 2.73, 7.6), F("bedS", 5.1, 6.5), F("desk", 6.6, 8.75, 180), F("bedS", 9.5, 6.5), F("desk", 8.0, 8.75, 180),
          F("desk", 4.3, 2.15), F("shelf", 3.2, 2.0), F("toilet", 5.915, 2.27),
        ],
        open: [
          O("tall_window", 2.73, yy(8), 0), O("window", 5.9, yy(8), 0), O("window", 8.6, yy(8), 0), O("door", 2.73, yy(4), 0),
          O("door", 6.1, yy(4), 0), O("door", 8.6, yy(4), 0), O("door", 1.82, yy(2), 0, true, 0.7), O("door", 9.1, yy(3), 0, true, 0.7), O("door", 1.4, yy(4), 0), O("door", 3.64, yy(3), 0, true),
          O("door", 5.915, yy(2), 0, true, 0.7), O("window", 3.64, Y, 0, false, 1.2), O("window", X, 6.8, 90), O("window", xx(10), 6.8, 90),
        ],
      },
    ],
  };
}
export function emptyPlan(site) {
  const p = samplePlan();
  p.id = uid(); p.name = "新しい案"; p.floors = [{ rooms: [], furn: [], open: [] }, { rooms: [], furn: [], open: [] }];
  if (site) p.site = JSON.parse(JSON.stringify(site));
  return p;
}
export function fixPlan(p) {
  p.id ||= uid(); p.name ||= "無題の案"; p.site ||= samplePlan().site; p.floors ||= [];
  while (p.floors.length < 2) p.floors.push({ rooms: [], furn: [], open: [] });
  for (const f of p.floors) { f.rooms ||= []; f.furn ||= []; f.open ||= []; }
  const s = p.site; s.makers ||= []; s.roadDir ||= "南"; s.extraPct ??= 25; s.tsubo ??= 80; s.setback ??= 0;
  // 2026-12-18 ハウスメーカーはヤザワランバーに決定。ほかの3社は外す
  if (!s.makerV) { s.makers = s.makers.filter((m) => !["ウッドランド", "ケーナイン", "フォーライフ"].includes(m.name)); if (!s.makers.some((m) => m.name === "ヤザワランバー")) s.makers.unshift({ name: "ヤザワランバー", price: "" }); s.makerV = 1; }
  return p;
}
