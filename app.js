// House builder — 間取り設計アプリ
import {
  TSUBO, JO, MOD, WT, BASE, FH, SLAB, CEIL, RT, RT_GROUPS, FURN, OPEN, ZONES, rt, isFloor, isBuild, isOut, isHabitable,
  fdim, odim, fbox, unionInfo, unionArea, wallSegs, outerSegs, overlap, r3, snapTo, uid, samplePlan, emptyPlan, fixPlan, CUSTOM, fdef, INV, TYPES, iconSvg, iconOf,
} from "./consts.js";
import { create3D, southVec, furnPreview } from "./view3d.js";
import { initEquip } from "./equip.js";
import { initEstimate } from "./estimate.js";
import { initLandCheck } from "./landcheck.js";
import { initBoard } from "./board.js";
import { initPaint } from "./paint.js";
import { initLayout, layoutOverlay } from "./layout.js";

const CFG = window.MD_CONFIG || {};
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const fmt = (n, d = 1) => (isFinite(n) ? Number(n).toLocaleString("ja-JP", { minimumFractionDigits: d, maximumFractionDigits: d }) : "—");
const mm = (m) => Math.round(m * 1000);
const fmm = (m) => mm(m).toLocaleString("ja-JP");
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const KEY = "hb.db.v1";

// ───────── データ ─────────
let DB = loadDB();
DB.lib ||= {}; DB.inv ||= {}; DB.meets ||= {}; DB.owners ||= ["自分", "妻", "共有"];
Object.assign(CUSTOM, DB.lib); Object.assign(INV, DB.inv);
let P = DB.plans.find((p) => p.id === DB.curId) || DB.plans[0];
let cur = 0, sel = null, view = "plan";
let ghost = true, snapOn = true, showFurn = true, underMove = false, calib = null;
let hist = [], fut = [];
let lastLimitNG = false;

function loadDB() {
  try {
    const d = JSON.parse(localStorage.getItem(KEY) || "null");
    if (d && Array.isArray(d.plans) && d.plans.length) { d.plans.forEach(fixPlan); return d; }
  } catch (e) { /* 読めないときは新しく */ }
  const p = samplePlan();
  return { plans: [p], curId: p.id, lib: {} };
}
let saveT = null;
function saveDB(now = false) {
  clearTimeout(saveT);
  const go = () => {
    try { localStorage.setItem(KEY, JSON.stringify(DB)); }
    catch (e) { toast("端末の保存容量がいっぱいです。使わない案や下絵を消してください", "ng"); }
  };
  now ? go() : (saveT = setTimeout(go, 300));
}
const F = () => P.floors[cur];
function touch() { P.updated = Date.now(); saveDB(); markDirty(P.id); }
function commit() { hist.push(JSON.stringify(P)); if (hist.length > 100) hist.shift(); fut = []; updUndo(); }
function restore(json) {
  const np = fixPlan(JSON.parse(json)); const i = DB.plans.findIndex((p) => p.id === np.id);
  if (i >= 0) DB.plans[i] = np; P = np; if (sel && !getSel()) sel = null;
}
function undo() { if (!hist.length) return; fut.push(JSON.stringify(P)); restore(hist.pop()); changed(); updUndo(); }
function redo() { if (!fut.length) return; hist.push(JSON.stringify(P)); restore(fut.pop()); changed(); updUndo(); }
function updUndo() { $("#undoBtn").disabled = !hist.length; $("#redoBtn").disabled = !fut.length; }
function setPlan(id) {
  const p = DB.plans.find((x) => x.id === id); if (!p) return;
  P = p; DB.curId = id; sel = null; hist = []; fut = []; updUndo(); saveDB(); fit(); changed(false);
}
function listOf(t) { return t === "room" ? F().rooms : t === "furn" ? F().furn : t === "wall" ? [] : F().open; }
function getSel() { if (sel?.t === "wall") return sel.w; return sel ? listOf(sel.t).find((o) => o.id === sel.id) || null : null; }

// ───────── 壁（部屋の境目）を動かす ─────────
// 壁の線を、交わる壁のところで区切った「1本ずつの壁」にする
function wallPieces(f) {
  const segs = wallSegs(f.rooms.filter((r) => !isOut(r)));
  const out = [];
  for (const g of segs) {
    const cuts = new Set([g.s, g.e]);
    for (const q of segs) {
      if (q.dir === g.dir) continue;
      if (q.c > g.s + 1e-6 && q.c < g.e - 1e-6 && g.c >= q.s - 1e-6 && g.c <= q.e + 1e-6) cuts.add(r3(q.c));
    }
    const pts = [...cuts].sort((a, b) => a - b);
    for (let i = 0; i < pts.length - 1; i++) if (pts[i + 1] - pts[i] > 0.02) out.push({ dir: g.dir, c: g.c, s: pts[i], e: pts[i + 1] });
  }
  return out;
}
// その壁を動かすと一緒に動く部屋（長方形の辺）をまとめる
function wallGroup(f, w) {
  const hz = w.dir === "h"; let s0 = w.s, e0 = w.e;
  const near = (a, b) => Math.abs(a - b) < 0.005;
  let a = [], b = []; // a: 壁が上（左）の辺になっている部屋, b: 下（右）の辺
  for (let k = 0; k < 6; k++) {
    a = f.rooms.filter((r) => near(hz ? r.y : r.x, w.c) && Math.min(e0, hz ? r.x + r.w : r.y + r.h) - Math.max(s0, hz ? r.x : r.y) > 0.005);
    b = f.rooms.filter((r) => near(hz ? r.y + r.h : r.x + r.w, w.c) && Math.min(e0, hz ? r.x + r.w : r.y + r.h) - Math.max(s0, hz ? r.x : r.y) > 0.005);
    let ns = s0, ne = e0;
    for (const r of [...a, ...b]) { ns = Math.min(ns, hz ? r.x : r.y); ne = Math.max(ne, hz ? r.x + r.w : r.y + r.h); }
    if (Math.abs(ns - s0) < 1e-6 && Math.abs(ne - e0) < 1e-6) break;
    s0 = ns; e0 = ne;
  }
  const ops = f.open.filter((o) => ((((o.rot || 0) % 180) === 0) === hz) && Math.abs((hz ? o.y : o.x) - w.c) < 0.16 && (hz ? o.x : o.y) >= s0 - 0.01 && (hz ? o.x : o.y) <= e0 + 0.01);
  return { a, b, ops, s: s0, e: e0 };
}
function moveWall(f, w, grp, orig, d) {
  const hz = w.dir === "h";
  for (const r of grp.a) { const o = orig.get(r.id); if (hz) { r.y = r3(o.y + d); r.h = r3(o.h - d); } else { r.x = r3(o.x + d); r.w = r3(o.w - d); } }
  for (const r of grp.b) { const o = orig.get(r.id); if (hz) r.h = r3(o.h + d); else r.w = r3(o.w + d); }
  for (const op of grp.ops) { const o = orig.get(op.id); if (hz) op.y = r3(o.y + d); else op.x = r3(o.x + d); }
}
// 壁を消す：両側の部屋が1つの長方形になるときだけ
function removeWall(w) {
  const f = F(); const g = wallGroup(f, w);
  if (g.a.length !== 1 || g.b.length !== 1) return toast("この壁は消せません（両側に1部屋ずつのときだけ消せます）", "ng");
  const A = g.a[0], B = g.b[0], hz = w.dir === "h";
  if (hz ? !(Math.abs(A.x - B.x) < 0.005 && Math.abs(A.w - B.w) < 0.005) : !(Math.abs(A.y - B.y) < 0.005 && Math.abs(A.h - B.h) < 0.005))
    return toast("つなげると長方形にならないので消せません。先に壁を動かして幅をそろえてください", "ng");
  commit();
  const ia = f.rooms.indexOf(A), ib = f.rooms.indexOf(B);
  const big = Math.abs(A.w * A.h - B.w * B.h) < 0.01 ? (ia < ib ? A : B) : A.w * A.h > B.w * B.h ? A : B, small = big === A ? B : A;
  const x0 = Math.min(A.x, B.x), y0 = Math.min(A.y, B.y), x1 = Math.max(A.x + A.w, B.x + B.w), y1 = Math.max(A.y + A.h, B.y + B.h);
  big.x = r3(x0); big.y = r3(y0); big.w = r3(x1 - x0); big.h = r3(y1 - y0);
  f.rooms.splice(f.rooms.indexOf(small), 1);
  f.open = f.open.filter((o) => !g.ops.includes(o));
  sel = { t: "room", id: big.id }; changed(); toast(`壁を消して「${big.name}」を${fmt((big.w * big.h) / JO)}帖にしました`);
}
// 部屋を分ける：長い方向のまん中に壁を足す
function splitRoom(r) {
  commit();
  const f = F(); const gs = snapOn ? MOD : 0.01; const hz = r.h >= r.w; // 縦長なら横の壁で分ける
  const len = hz ? r.h : r.w; let cut = snapTo(len / 2, gs); if (cut < gs || cut > len - gs) cut = r3(len / 2);
  const n = { ...r, id: uid(), name: r.name + "2" };
  if (hz) { n.y = r3(r.y + cut); n.h = r3(r.h - cut); r.h = r3(cut); } else { n.x = r3(r.x + cut); n.w = r3(r.w - cut); r.w = r3(cut); }
  f.rooms.push(n);
  sel = { t: "wall", w: hz ? { dir: "h", c: n.y, s: r.x, e: r.x + r.w } : { dir: "v", c: n.x, s: r.y, e: r.y + r.h } };
  changed(); toast("壁を足しました。黄色の壁をドラッグして位置を決めてください");
}

// ───────── 計算 ─────────
const RELIEF = { "備蓄倉庫": 1 / 50, "蓄電池置場": 1 / 50, "宅配ボックス": 1 / 100 };
function stats(p = P) {
  const st = p.site;
  const sbk = roadSetback(st);
  const cut = st.cornerCutMode === "in" ? 0 : +st.cornerCut || 0; // 隅切り（自治体によって敷地面積に含めるかが違う）
  const site = Math.max(1, (+st.area > 0 ? +st.area : st.w * st.d) - sbk * st.w - cut);
  const allB = []; const fa = []; let extra = 0, garage = 0; const relA = {};
  p.floors.forEach((f) => {
    for (const r of f.rooms) { if (isBuild(r)) allB.push(r); if (!isFloor(r)) extra += r.w * r.h; if (r.type === "ガレージ") garage += r.w * r.h; if (RELIEF[r.type]) relA[r.type] = (relA[r.type] || 0) + r.w * r.h; }
    fa.push(unionArea(f.rooms.filter(isFloor)));
  });
  const build = unionArea(allB);
  const total = fa.reduce((a, b) => a + b, 0);
  const relief = Math.min(garage, total / 5); // 車庫の緩和（延床の1/5まで）
  // 防災・設備の緩和（建築基準法施行令2条3項）：備蓄倉庫・蓄電池 1/50、宅配ボックス 1/100
  const reliefs = Object.entries(relA).map(([t, a]) => ({ t, a, lim: total * RELIEF[t], cut: Math.min(a, total * RELIEF[t]) }));
  const yArea = total - relief - reliefs.reduce((a, x) => a + x.cut, 0);
  const fireBonus = (st.fire === "準防火地域" || st.fire === "防火地域") && st.fireproof ? 10 : 0; // 準耐火（防火地域は耐火）建築物等 +10%
  const kl = +st.kenpei + (st.corner ? 10 : 0) + fireBonus;
  const roadW = sbk ? 4 : +st.road;
  const roadLim = roadW < 12 ? roadW * +st.coef * 100 : Infinity;
  const yl = Math.min(+st.youseki, roadLim);
  const per = p.floors.map((f) => unionInfo(f.rooms.filter((r) => !isOut(r) && isBuild(r))));
  return {
    site, build, fa, total, yArea, relief, reliefs, fireBonus, extra, kl, yl, roadLim,
    kr: (build / site) * 100, yr: (yArea / site) * 100, maxB: (site * kl) / 100, maxF: (site * yl) / 100,
    tsubo: total / TSUBO, per,
  };
}
function cornerCount(info) {
  const { xs, ys, cov } = info; if (!xs) return 0;
  const nx = xs.length - 1, ny = ys.length - 1;
  const at = (i, j) => (i < 0 || j < 0 || i >= nx || j >= ny ? 0 : cov[i * ny + j]);
  let n = 0;
  for (let i = 0; i <= nx; i++) for (let j = 0; j <= ny; j++) {
    const a = at(i - 1, j - 1), b = at(i, j - 1), c = at(i - 1, j), d = at(i, j);
    const s = a + b + c + d;
    if (s === 1 || s === 3) n++; else if (s === 2 && a === d) n += 2;
  }
  return n;
}
function limitState(s = stats()) {
  const ngB = s.kr > s.kl + 1e-6, ngY = s.yr > s.yl + 1e-6;
  return { ngB, ngY, ng: ngB || ngY, warnB: !ngB && s.kr > s.kl * 0.95, warnY: !ngY && s.yr > s.yl * 0.95 };
}
function priceOf(s, price) { const pr = +price; if (!(pr > 0)) return null; return s.tsubo * pr; }

// 窓・ドアがどの部屋の境目にあるか
function onEdge(o, r) {
  const hz = ((o.rot || 0) % 180) === 0, e = 0.16;
  if (hz) return o.x >= r.x - 0.01 && o.x <= r.x + r.w + 0.01 && (Math.abs(o.y - r.y) < e || Math.abs(o.y - (r.y + r.h)) < e);
  return o.y >= r.y - 0.01 && o.y <= r.y + r.h + 0.01 && (Math.abs(o.x - r.x) < e || Math.abs(o.x - (r.x + r.w)) < e);
}
function onOuter(o, segs) {
  const hz = ((o.rot || 0) % 180) === 0;
  return segs.some((s) => (s.dir === "h") === hz && Math.abs((hz ? o.y : o.x) - s.c) < 0.16 && (hz ? o.x : o.y) >= s.s - 0.01 && (hz ? o.x : o.y) <= s.e + 0.01);
}
function swingBox(o) {
  const d = odim(o); if (d.t !== "door") return null;
  const s = o.flip ? -1 : 1, w = d.w;
  if (((o.rot || 0) % 180) === 0) return { x: o.x - w / 2, y: s > 0 ? o.y : o.y - w, w, h: w };
  return { x: s > 0 ? o.x - w : o.x, y: o.y - w / 2, w, h: w };
}

// ───────── チェック（失敗しないための点検） ─────────
function runChecks(p = P) {
  const out = []; const s = stats(p); const st = p.site; const L = limitState(s);
  const add = (lv, title, detail, go) => out.push({ lv, title, detail, go });
  const jo = (r) => (r.w * r.h) / JO;
  // 法規
  if (L.ngB) add("ng", `建蔽率オーバー：${fmt(s.kr)}%（上限 ${s.kl}%）`, `建築面積をあと ${fmt(s.build - s.maxB, 2)}㎡ 減らす必要があります。2階の張り出しや吹抜も建築面積に入ります。`);
  else if (L.warnB) add("warn", `建蔽率が上限に近い：${fmt(s.kr)}% / ${s.kl}%`, `残り ${fmt(s.maxB - s.build, 2)}㎡。登記の敷地面積や測量で数字が変わると超えるおそれがあります。`);
  else add("ok", `建蔽率 ${fmt(s.kr)}%（上限 ${s.kl}%）`, `あと ${fmt(s.maxB - s.build, 2)}㎡ 広げられます。`);
  if (L.ngY) add("ng", `容積率オーバー：${fmt(s.yr)}%（上限 ${fmt(s.yl, 0)}%）`, `延床面積をあと ${fmt(s.yArea - s.maxF, 2)}㎡（${fmt((s.yArea - s.maxF) / JO)}帖）減らす必要があります。${s.roadLim < +st.youseki ? `前面道路の幅（${st.road}m）で上限が ${fmt(s.roadLim, 0)}% に下がっています。` : ""}`);
  else if (L.warnY) add("warn", `容積率が上限に近い：${fmt(s.yr)}% / ${fmt(s.yl, 0)}%`, `残り ${fmt(s.maxF - s.yArea, 2)}㎡。`);
  else add("ok", `容積率 ${fmt(s.yr)}%（上限 ${fmt(s.yl, 0)}%）`, `あと ${fmt(s.maxF - s.yArea, 2)}㎡（${fmt((s.maxF - s.yArea) / JO)}帖）広げられます。`);
  if (+st.road < 4 && !roadSetback(st)) add("warn", `前面道路が ${st.road}m（4m未満）`, "道路の中心から2m下がった線が敷地の境界になる「セットバック」が必要なことがあります。敷地面積が減るので、担当者に確認してください。");
  // 敷地との関係
  p.floors.forEach((f, fi) => {
    for (const r of f.rooms) {
      if (r.x < -1e-6 || r.y < -1e-6 || r.x + r.w > st.w + 1e-6 || r.y + r.h > st.d + 1e-6) add("ng", `${fi + 1}F「${r.name}」が敷地からはみ出しています`, "", { fi, t: "room", id: r.id });
    }
    const b = f.rooms.filter((r) => isBuild(r) && !isOut(r));
    if (b.length) {
      const x0 = Math.min(...b.map((r) => r.x)), y0 = Math.min(...b.map((r) => r.y));
      const x1 = Math.max(...b.map((r) => r.x + r.w)), y1 = Math.max(...b.map((r) => r.y + r.h));
      const dmin = Math.min(x0, y0, st.w - x1, st.d - y1);
      const need = Math.max(0.5, +st.setback || 0);
      if (dmin < need - 1e-6 && dmin >= 0) add(+st.setback && dmin < +st.setback ? "ng" : "warn", `${fi + 1}F 外壁が敷地境界から ${fmt(dmin, 2)}m`,
        +st.setback ? `外壁後退 ${st.setback}m の指定を満たしていません。` : "民法では境界から50cm以上離すのが原則です（壁の中心線ではなく外壁面で測るので、実際はさらに近くなります）。", null);
    }
  });
  // 重なり
  p.floors.forEach((f, fi) => {
    const rs = f.rooms;
    for (let i = 0; i < rs.length; i++) for (let j = i + 1; j < rs.length; j++) {
      const a = overlap(rs[i], rs[j]);
      if (a > 0.01) add("warn", `${fi + 1}F「${rs[i].name}」と「${rs[j].name}」が重なっています（${fmt(a, 2)}㎡）`, "重なった分は面積が二重にならないよう計算していますが、図面としては直しておきましょう。", { fi, t: "room", id: rs[j].id });
    }
  });
  // 階段（上下の階で同じ位置に）
  const used = p.floors.map((f) => f.rooms.some((r) => !isOut(r)));
  const has2 = used.slice(1).some(Boolean);
  for (let fi = 1; fi < p.floors.length; fi++) {
    if (!used[fi]) continue;
    const lo = p.floors[fi - 1].rooms.filter((r) => r.type === "階段"), up = p.floors[fi].rooms.filter((r) => r.type === "階段");
    if (!lo.length || !up.length) add("ng", `階段が${fi}Fと${fi + 1}Fの両方にありません`, `${fi + 1}階がある場合は、${fi}Fと${fi + 1}Fの同じ位置に階段を置いてください（部屋を選んで「○Fにもコピー」が便利です）。`);
    else if (!lo.some((a) => up.some((b) => overlap(a, b) > 0.3))) add("warn", `${fi}Fと${fi + 1}Fの階段の位置がずれています`, "階段は上下で同じ位置にそろえる必要があります。", { fi, t: "room", id: up[0].id });
  }
  // 上の階の張り出し・総二階
  const bl = (fi) => p.floors[fi].rooms.filter((r) => isBuild(r) && !isOut(r));
  for (let fi = 1; fi < p.floors.length; fi++) {
    const u1 = bl(fi - 1), u2 = bl(fi); if (!u1.length || !u2.length) continue;
    const a1 = unionArea(u1), a2 = unionArea(u2), over = unionArea([...u1, ...u2]) - a1;
    if (over > 0.3) add("info", `${fi + 1}Fが${fi}Fより ${fmt(over, 2)}㎡ 張り出しています（オーバーハング）`, "下に柱や壁がない部分は構造の補強や断熱の工夫が必要で、費用が上がりやすい所です。");
    if (fi === 1) { const ratio = a2 / a1; add(ratio > 0.9 ? "ok" : "info", `総二階率 ${fmt(ratio * 100, 0)}%（1F ${fmt(a1, 1)}㎡ / 2F ${fmt(a2, 1)}㎡）`, ratio > 0.9 ? "1Fと2Fがほぼ同じ形。屋根・基礎が小さく済み、坪単価を抑えやすい形です。" : "1Fが大きい分、屋根と基礎が増えるので、同じ延床でも総二階より割高になりがちです。"); }
  }
  heightChecks(p, s, add);
  landChecks(p, s, add);
  const c1 = cornerCount(s.per[0]);
  if (c1) add(c1 > 8 ? "warn" : c1 > 4 ? "info" : "ok", `1Fの外形の角が ${c1} 個`, c1 > 4 ? "凹凸が増えるほど外壁・屋根・基礎の手間がかかり、費用と雨漏りリスクが増えます。四角（4つ）に近いほど有利です。" : "シンプルな四角形で、コスト面で有利です。");
  // 部屋ごと
  const segsF = p.floors.map((f) => outerSegs(f.rooms.filter((r) => !isOut(r))));
  p.floors.forEach((f, fi) => {
    for (const r of f.rooms) {
      const go = { fi, t: "room", id: r.id }, j = jo(r);
      if (isHabitable(r)) {
        const wins = f.open.filter((o) => odim(o).t === "win" && onEdge(o, r) && onOuter(o, segsF[fi]));
        const wa = wins.reduce((a, o) => { const d = odim(o); return a + d.w * Math.max(0, d.head - d.sill); }, 0);
        const need = (r.w * r.h) / 7;
        if (!wins.length) add("warn", `${fi + 1}F「${r.name}」に外に面した窓がありません`, `居室には床面積の1/7以上の採光が必要です（この部屋なら約${fmt(need, 2)}㎡）。`, go);
        else if (wa < need) add("warn", `${fi + 1}F「${r.name}」の窓が小さめ（${fmt(wa, 2)}㎡ / 目安${fmt(need, 2)}㎡）`, "採光の目安（床面積の1/7）に届いていません。実際は窓の位置や隣の建物との距離による補正があります。", go);
      }
      if (!["吹抜", "階段", "廊下", "ホール", "バルコニー", "ポーチ", "ウッドデッキ", "LDK", "リビング", "ダイニング", "キッチン", "玄関"].includes(r.type)) {
        const doors = f.open.filter((o) => odim(o).t !== "win" && onEdge(o, r));
        if (!doors.length) add("info", `${fi + 1}F「${r.name}」に出入口（ドア・引き戸）がありません`, "どこから入るか決めておくと、家具の置き場所や動線のチェックが正確になります。", go);
      }
      if (r.type === "子ども部屋" && j < 4.5) add("warn", `${fi + 1}F「${r.name}」が ${fmt(j)}帖`, "ベッドと机を置くと狭く感じやすい広さです（目安 4.5〜6帖）。", go);
      if (r.type === "主寝室" && j < 6) add("info", `${fi + 1}F「${r.name}」が ${fmt(j)}帖`, "ダブルベッドや将来ベッドを2台並べるなら6〜8帖あると安心です。", go);
      if (r.type === "廊下" && Math.min(r.w, r.h) < 0.78) add("warn", `${fi + 1}F「${r.name}」の幅が ${fmm(Math.min(r.w, r.h))}mm`, "壁の厚みを引くと実際の通路はさらに狭くなります（芯々910mmで有効幅は約780mm）。", go);
    }
  });
  // 生活
  const all = p.floors.flatMap((f, fi) => f.rooms.map((r) => ({ ...r, fi })));
  const cnt = (t) => all.filter((r) => r.type === t).length;
  if (!cnt("玄関")) add("warn", "玄関がありません", "");
  if (!cnt("浴室")) add("warn", "浴室がありません", "");
  if (!cnt("トイレ")) add("warn", "トイレがありません", "");
  else if (has2 && !p.floors.slice(1).some((f) => f.rooms.some((r) => r.type === "トイレ"))) add("info", "2Fにトイレがありません", "夜中や朝の混雑、将来の介護を考えると、2Fにもあると便利です（約20〜40万円）。");
  const ldk = all.filter((r) => ["LDK", "リビング", "ダイニング", "キッチン"].includes(r.type) && r.fi === 0);
  if (ldk.length) { const j = ldk.reduce((a, r) => a + jo(r), 0); add(j < 16 ? "info" : "ok", `LDK まわり合計 ${fmt(j)}帖`, j < 16 ? "4人家族ならダイニングテーブルとソファを両方置くには16帖以上が目安です。" : "4人家族でもゆったり使える広さです。"); }
  const store = all.filter((r) => rt(r.type).cat === "store").reduce((a, r) => a + r.w * r.h, 0);
  if (s.total > 0) { const sr = (store / s.total) * 100; add(sr < 8 ? "warn" : sr < 12 ? "info" : "ok", `収納率 ${fmt(sr)}%（収納 ${fmt(store / JO)}帖）`, sr < 12 ? "一般的には延床の10〜15%が目安。少ないと物が部屋にあふれがちです。" : "収納は十分な量です。"); }
  // 家具
  p.floors.forEach((f, fi) => {
    const fs = f.furn.filter((o) => !["car", "carK", "bike"].includes(o.kind));
    for (const o of fs) {
      const b = fbox(o); const room = f.rooms.find((r) => o.x >= r.x && o.x <= r.x + r.w && o.y >= r.y && o.y <= r.y + r.h);
      if (room && overlap(b, room) < b.w * b.h - 0.01) add("warn", `${fi + 1}F「${fdim(o).n}」が「${room.name}」からはみ出しています`, "", { fi, t: "furn", id: o.id });
    }
    for (let i = 0; i < fs.length; i++) for (let j = i + 1; j < fs.length; j++) {
      if (overlap(fbox(fs[i]), fbox(fs[j])) > 0.02) add("warn", `${fi + 1}F「${fdim(fs[i]).n}」と「${fdim(fs[j]).n}」が重なっています`, "", { fi, t: "furn", id: fs[j].id });
    }
    for (const o of f.open) {
      const sb = swingBox(o); if (!sb) continue;
      const hit = fs.find((x) => overlap(fbox(x), sb) > 0.02);
      if (hit) add("warn", `${fi + 1}F ドアを開けると「${fdim(hit).n}」に当たります`, "ドアの向きを反転するか、引き戸にするか、家具をずらしましょう。", { fi, t: "open", id: o.id });
    }
  });
  const cars = p.floors[0].furn.filter((o) => ["car", "carK"].includes(o.kind));
  if (!cars.length) add("info", "駐車スペースが置かれていません", "「家具」の「外」から車を置くと、敷地に停められるか確かめられます（普通車は幅2.5m×長さ5mが目安）。");
  for (const c of cars) {
    const b = fbox(c);
    if (b.x < 0 || b.y < 0 || b.x + b.w > st.w || b.y + b.h > st.d) add("warn", `${fdim(c).n}が敷地からはみ出しています`, "", { fi: 0, t: "furn", id: c.id });
    if (p.floors[0].rooms.some((r) => isBuild(r) && !isOut(r) && r.type !== "ガレージ" && overlap(r, b) > 0.05)) add("warn", `${fdim(c).n}が建物に重なっています`, "", { fi: 0, t: "furn", id: c.id });
    else if (b.x >= 0 && b.x + b.w <= st.w) {
      const side = Math.min(b.x, st.w - (b.x + b.w));
      if (side < 0.4 && b.w < 2.2) add("info", `${fdim(c).n}の横のすき間が ${fmt(side, 2)}m`, "ドアを開けて乗り降りするには、車の横に60cmくらいあると安心です。");
    }
  }
  const allF = p.floors.flatMap((f) => f.furn);
  if (!allF.some((o) => o.kind === "fridge")) add("info", "冷蔵庫の場所が決まっていません", "置き場所と幅を決めておくと、コンセントや買い替え時のサイズの失敗を防げます。");
  if (!allF.some((o) => o.kind === "washer")) add("info", "洗濯機の場所が決まっていません", "防水パン・排水・コンセントの位置に関わります。");
  add("info", "このアプリで確認していないこと", "道路斜線・隣地斜線の細かい緩和、地区計画・建築協定、日影規制、構造（耐震等級・3階建ての構造計算）は、ハウスメーカーに必ず確認してください。北側斜線と高さは屋根を除いたおおよその計算です。");
  const order = { ng: 0, warn: 1, info: 2, ok: 3 };
  return out.sort((a, b) => order[a.lv] - order[b.lv]);
}

// 家具ごとの問題（はみ出し・重なり・ドアに当たる）→ { id: メッセージ }
function furnIssues(p, fi) {
  const f = p.floors[fi]; const out = {};
  const fs = f.furn.filter((o) => !["car", "carK", "bike"].includes(o.kind));
  for (const o of fs) {
    const b = fbox(o); const room = f.rooms.find((r) => o.x >= r.x && o.x <= r.x + r.w && o.y >= r.y && o.y <= r.y + r.h);
    if (!room) { out[o.id] = `${fdim(o).n}が部屋の外にあります`; continue; }
    if (overlap(b, room) < b.w * b.h - 0.005) out[o.id] = `${fdim(o).n}が部屋からはみ出しています`;
  }
  for (let i = 0; i < fs.length; i++) for (let j = i + 1; j < fs.length; j++) {
    if (overlap(fbox(fs[i]), fbox(fs[j])) > 0.02) { out[fs[j].id] ||= `${fdim(fs[j]).n}と${fdim(fs[i]).n}が重なっています`; out[fs[i].id] ||= `${fdim(fs[i]).n}と${fdim(fs[j]).n}が重なっています`; }
  }
  for (const op of f.open) {
    const sb = swingBox(op); if (!sb) continue;
    const hit = fs.find((x) => overlap(fbox(x), sb) > 0.02);
    if (hit) out[hit.id] ||= `ドアを開けると${fdim(hit).n}に当たります`;
  }
  return out;
}

// ───────── 図（SVG） ─────────
let svgSeq = 0;
// 図面用の模様（床材・芝生・道路など）。id は図ごとに変える（隠れた図の模様を参照すると描かれないため）
function planDefs(u) {
  const G = "#c9ccd2", g2 = "#b7bbc2";
  let wood = `<rect width="1.8" height="0.6" fill="#fff"/>`; const offs = [0.45, 1.25, 0.8, 0.15];
  for (let i = 0; i < 4; i++) wood += `<path d="M0 ${i * 0.15}H1.8M${offs[i]} ${i * 0.15}v0.15M${offs[i] + 0.9} ${i * 0.15}v0.15" stroke="${G}" stroke-width="0.005"/>`;
  return `<defs>
  <pattern id="${u}wood" patternUnits="userSpaceOnUse" width="1.8" height="0.6">${wood}</pattern>
  <pattern id="${u}tat" patternUnits="userSpaceOnUse" width="0.06" height="0.06"><rect width="0.06" height="0.06" fill="#fff"/><path d="M0 0.03H0.06" stroke="#e1e3e7" stroke-width="0.006"/></pattern>
  <pattern id="${u}tile" patternUnits="userSpaceOnUse" width="0.3" height="0.3"><rect width="0.3" height="0.3" fill="#fff"/><path d="M0 0H0.3M0 0V0.3" stroke="${G}" stroke-width="0.006"/></pattern>
  <pattern id="${u}stone" patternUnits="userSpaceOnUse" width="0.45" height="0.45"><rect width="0.45" height="0.45" fill="#fff"/><path d="M0 0H0.45M0 0V0.45M0 0L0.45 0.45" stroke="${g2}" stroke-width="0.007"/></pattern>
  <pattern id="${u}conc" patternUnits="userSpaceOnUse" width="0.6" height="0.6"><rect width="0.6" height="0.6" fill="#fff"/><circle cx="0.12" cy="0.2" r="0.012" fill="${g2}"/><circle cx="0.42" cy="0.46" r="0.009" fill="${g2}"/><path d="M0.3 0.1l0.04 0.06h-0.08z" fill="none" stroke="${g2}" stroke-width="0.006"/></pattern>
  <pattern id="${u}wdeck" patternUnits="userSpaceOnUse" width="0.13" height="1.8"><rect width="0.13" height="1.8" fill="#fff"/><path d="M0.12 0V1.8" stroke="${g2}" stroke-width="0.008"/></pattern>
  <pattern id="${u}deck" patternUnits="userSpaceOnUse" width="0.13" height="1"><rect width="0.13" height="1" fill="#fff"/><path d="M0.12 0V1" stroke="${G}" stroke-width="0.006"/></pattern>
  <pattern id="${u}grass" patternUnits="userSpaceOnUse" width="1" height="1"><rect width="1" height="1" fill="#fff"/></pattern>
  <pattern id="${u}asph" patternUnits="userSpaceOnUse" width="1" height="1"><rect width="1" height="1" fill="#f0f1f3"/></pattern>
  <pattern id="${u}wh" patternUnits="userSpaceOnUse" width="0.05" height="0.05" patternTransform="rotate(45)"><rect width="0.05" height="0.05" fill="#fff"/><path d="M0 0V0.05" stroke="#1b1b1f" stroke-width="0.012"/></pattern>
  <pattern id="${u}sb" patternUnits="userSpaceOnUse" width="0.2" height="0.2" patternTransform="rotate(45)"><rect width="0.2" height="0.2" fill="#fff"/><line x1="0" y1="0" x2="0" y2="0.2" stroke="#d9837a" stroke-width="0.02"/></pattern>
  </defs>`;
}
const FLOOR_FILL = { wood: "wood", tatami: "tat", wet: "tile", stone: "stone", stair: "wood", deck: "deck", wdeck: "wdeck" };
// 畳の割り付け（910×1820 を互い違いに）
function tatamiLines(r) {
  let d = ""; const U = 0.91;
  const rows = Math.max(1, Math.round(r.h / U)), rh = r.h / rows;
  for (let j = 0; j < rows; j++) {
    const y = r.y + j * rh; if (j) d += `M${r3(r.x)} ${r3(y)}H${r3(r.x + r.w)}`;
    for (let x = r.x + (j % 2 ? U : 2 * U); x < r.x + r.w - 0.05; x += 2 * U) d += `M${r3(x)} ${r3(y)}V${r3(y + rh)}`;
  }
  return d;
}
// 家具の記号（中心が原点、回転0で背が上）
function furnSym(it, d) {
  const W = d.w, D = d.d, x0 = -W / 2, y0 = -D / 2;
  const kind = it.inv ? INV[it.inv]?.kind || "" : String(it.kind);
  const st = 'stroke="#2e2e34" stroke-width="0.75" vector-effect="non-scaling-stroke"';
  const mono = (c) => c === "none" ? "none" : /^#(1f|22|2b|3b|55)/i.test(c) ? "#d4d5d9" : "#ffffff";
  const R = (x, y, w, h, fill, rx = 0.02, extra = "") => `<rect x="${r3(x)}" y="${r3(y)}" width="${r3(Math.max(0.01, w))}" height="${r3(Math.max(0.01, h))}" rx="${rx}" fill="${mono(fill)}" ${st} ${extra}/>`;
  const sym = d.s || ({ fridge: "fridge", cupboard: "store", shelf: "store", wardrobe: "store", washer: "washer", vanity: "vanity", piano: "piano", bike: "bike", mirror: "mirror" })[kind] || "box";
  let h = "";
  switch (sym) {
    case "sofa": {
      const arm = Math.min(0.2, W * 0.12), back = Math.min(0.24, D * 0.28);
      h += R(x0, y0, W, D, "#9fadbd", 0.06) + R(x0, y0, W, back, "#8797ab", 0.05) + R(x0, y0, arm, D, "#8797ab", 0.05) + R(-x0 - arm, y0, arm, D, "#8797ab", 0.05);
      const n = Math.max(1, Math.round((W - arm * 2) / 0.65)), cw = (W - arm * 2) / n;
      for (let i = 0; i < n; i++) h += R(x0 + arm + i * cw + 0.015, y0 + back + 0.015, cw - 0.03, D - back - 0.04, "#aab8c7", 0.04);
      break;
    }
    case "bed": {
      h += R(x0, y0, W, D, "#d9c8ab", 0.03) + R(x0 + 0.03, y0 + 0.03, W - 0.06, D - 0.06, "#fbfaf6", 0.03);
      const np = W >= 1.2 ? 2 : 1, pw = (W - 0.16) / np;
      for (let i = 0; i < np; i++) h += R(x0 + 0.08 + i * pw + 0.02, y0 + 0.08, pw - 0.04, 0.3, "#ffffff", 0.06);
      h += R(x0 + 0.03, y0 + 0.5, W - 0.06, D - 0.53, "#c7d5e3", 0.02) + `<path d="M${x0 + 0.03} ${y0 + 0.68}H${-x0 - 0.03}" ${st}/>`;
      break;
    }
    case "dining": {
      const n = W > 1.55 ? 3 : 2, cw = 0.42, gap = W / n;
      for (let i = 0; i < n; i++) { const cx = x0 + gap * (i + 0.5) - cw / 2; h += R(cx, y0 - 0.36, cw, 0.4, "#b48c62", 0.06) + R(cx, -y0 - 0.04, cw, 0.4, "#b48c62", 0.06); }
      h += R(x0, y0, W, D, "#c9a173", 0.03) + R(x0 + 0.05, y0 + 0.05, W - 0.1, D - 0.1, "none", 0.02, 'stroke-opacity=".35"');
      break;
    }
    case "table": h += R(x0, y0, W, D, "#c9a173", 0.03) + R(x0 + 0.04, y0 + 0.04, W - 0.08, D - 0.08, "none", 0.02, 'stroke-opacity=".35"'); break;
    case "tv": h += R(x0, y0, W, D, "#7a6656", 0.02) + R(-W * 0.36, y0 + 0.03, W * 0.72, 0.06, "#1f1f24", 0.01); break;
    case "kitchen": {
      h += R(x0, y0, W, D, "#f1f0ed", 0.02) + R(x0 + 0.04, y0 + 0.04, W - 0.08, D - 0.08, "none", 0.01, 'stroke-opacity=".3"');
      const sw = Math.min(0.75, W * 0.3); h += R(-W * 0.12 - sw / 2, -D * 0.27, sw, D * 0.5, "#d4dee5", 0.06);
      for (const [cx, cy] of [[W * 0.24, -D * 0.12], [W * 0.38, -D * 0.12], [W * 0.31, D * 0.14]]) h += `<circle cx="${r3(cx)}" cy="${r3(cy)}" r="0.085" fill="none" ${st}/><circle cx="${r3(cx)}" cy="${r3(cy)}" r="0.035" fill="#2e2e34"/>`;
      break;
    }
    case "tub": h += R(x0, y0, W, D, "#f5f8f9", 0.06) + R(x0 + 0.07, y0 + 0.07, W - 0.14, D - 0.14, "#d6e8f1", 0.18) + `<circle cx="${r3(-x0 - 0.22)}" cy="0" r="0.03" fill="none" ${st}/>`; break;
    case "toilet": h += R(x0 + W * 0.05, y0, W * 0.9, D * 0.25, "#ffffff", 0.03) + `<ellipse cx="0" cy="${r3(y0 + D * 0.6)}" rx="${r3(W * 0.42)}" ry="${r3(D * 0.36)}" fill="#ffffff" ${st}/><ellipse cx="0" cy="${r3(y0 + D * 0.62)}" rx="${r3(W * 0.26)}" ry="${r3(D * 0.22)}" fill="#fff" ${st}/>`; break;
    case "fridge": h += R(x0, y0, W, D, "#e4e7ea", 0.03) + `<path d="M0 ${r3(y0 + D * 0.2)}V${r3(-y0)}M${x0} ${r3(y0 + D * 0.2)}H${-x0}" ${st}/>`; break;
    case "washer": h += R(x0, y0, W, D, "#f2f4f6", 0.05) + `<circle cx="0" cy="${r3(D * 0.06)}" r="${r3(Math.min(W, D) * 0.32)}" fill="#fff" ${st}/>`; break;
    case "vanity": h += R(x0, y0, W, D, "#f4f4f2", 0.03) + `<ellipse cx="0" cy="${r3(D * 0.06)}" rx="${r3(W * 0.3)}" ry="${r3(D * 0.28)}" fill="#fff" ${st}/>`; break;
    case "store": h += R(x0, y0, W, D, "#cfae86", 0.01) + `<path d="M${x0} ${y0}L${-x0} ${-y0}M${-x0} ${y0}L${x0} ${-y0}" ${st} stroke-opacity=".45"/>`; break;
    case "piano": h += R(x0, y0, W, D, "#2b2725", 0.02) + R(x0 + 0.05, -y0 - D * 0.28, W - 0.1, D * 0.22, "#ffffff", 0.005); break;
    case "plant": h += `<circle r="${r3(Math.min(W, D) / 2)}" fill="#fff" ${st} stroke-dasharray="3 2"/><circle cx="${r3(W * 0.12)}" cy="${r3(-D * 0.1)}" r="${r3(Math.min(W, D) * 0.28)}" fill="none" ${st}/><circle r="${r3(Math.min(W, D) * 0.1)}" fill="#fff" ${st}/>`; break;
    case "car": h += R(x0, y0, W, D, d.c || "#7a8ca5", 0.35) + R(x0 + 0.12, y0 + D * 0.3, W - 0.24, D * 0.4, "rgba(255,255,255,.28)", 0.15) + R(x0 + 0.16, -y0 - D * 0.3 - 0.1, W - 0.32, 0.3, "#3b4552", 0.08) + R(x0 + 0.16, y0 + D * 0.2, W - 0.32, 0.22, "#3b4552", 0.08); break;
    case "bike": h = `<circle cx="0" cy="${r3(y0 + 0.3)}" r="0.3" fill="none" ${st}/><circle cx="0" cy="${r3(-y0 - 0.3)}" r="0.3" fill="none" ${st}/><path d="M0 ${r3(y0 + 0.3)}V${r3(-y0 - 0.3)}M${-W / 2} ${r3(y0 + 0.2)}H${W / 2}" ${st}/>`; break;
    case "mirror": h += R(x0, y0 + D * 0.3, W, D * 0.4, "#d6dde4", 0.01); break;
    default: h += R(x0, y0, W, D, d.photo ? "#efe9df" : "#ece5d9", 0.04) + R(x0 + 0.04, y0 + 0.04, W - 0.08, D - 0.08, "none", 0.03, 'stroke-opacity=".3"');
  }
  return { h, generic: sym === "box" || sym === "custom" };
}

function planSVG(p, fi, o = {}) {
  const st = p.site, k = o.k || 30, fs = (o.fs || 12) / k, f = p.floors[fi] || { rooms: [], furn: [], open: [] };
  const ns = 'vector-effect="non-scaling-stroke"';
  const u = o.interactive ? "hbM" : "hb" + (++svgSeq) + "_";
  let h = planDefs(u);
  // 敷地（芝生）・道路
  h += `<rect x="-2" y="${st.d}" width="${st.w + 4}" height="${st.road}" fill="url(#${u}asph)"/>`;
  h += `<path d="M-2 ${st.d}H${st.w + 2}M-2 ${st.d + st.road}H${st.w + 2}" stroke="#8b8e96" stroke-width="1" ${ns}/>`;
  if (+st.road >= 4) h += `<path d="M-2 ${st.d + st.road / 2}H${st.w + 2}" stroke="#a4a7ae" stroke-width="0.8" stroke-dasharray="14 5 2 5" ${ns}/>`;
  h += `<rect x="0" y="0" width="${st.w}" height="${st.d}" fill="url(#${u}grass)"/>`;
  const sbk = roadSetback(st);
  if (sbk) h += `<rect x="0" y="${st.d - sbk}" width="${st.w}" height="${sbk}" fill="url(#${u}sb)"/><text class="t" x="${st.w / 2}" y="${st.d - sbk / 2}" font-size="${fs * 0.8}" fill="#b24a40" text-anchor="middle" dominant-baseline="central">セットバック ${fmt(sbk, 2)}m</text>`;
  if (o.grid !== false) {
    let g = ""; for (let x = 0.91; x < st.w - 1e-6; x += 0.91) g += `M${r3(x)} 0V${st.d}`; for (let y = 0.91; y < st.d - 1e-6; y += 0.91) g += `M0 ${r3(y)}H${st.w}`;
    h += `<path d="${g}" stroke="#e3e6eb" stroke-width="0.6" fill="none" ${ns}/>`;
  }
  h += `<rect x="0" y="0" width="${st.w}" height="${st.d}" fill="none" stroke="#b5544a" stroke-width="1.3" stroke-dasharray="10 3 2 3" ${ns}/>`;
  h += `<text class="t" x="${st.w / 2}" y="${st.d + st.road / 2}" font-size="${fs}" fill="#55565c" text-anchor="middle" dominant-baseline="central" style="paint-order:stroke" stroke="#f0f1f3" stroke-width="${fs * 0.5}">前面道路 幅員 ${st.road}m（${esc(st.roadDir)}）</text>`;
  // 方位
  const [sx, sy] = southVec(st.roadDir); const nx = -sx, ny = -sy; const ax = -0.9, ay = -0.9, al = 0.55;
  h += `<g><circle cx="${ax}" cy="${ay}" r="${al}" fill="#fff" stroke="#888" stroke-width="1" ${ns}/><path d="M${ax + nx * al * 0.85} ${ay + ny * al * 0.85}L${ax - ny * al * 0.35} ${ay + nx * al * 0.35}L${ax + ny * al * 0.35} ${ay - nx * al * 0.35}Z" fill="#c0392b"/><text class="t" x="${ax + nx * al * 1.5}" y="${ay + ny * al * 1.5}" font-size="${fs}" font-weight="700" fill="#c0392b" text-anchor="middle" dominant-baseline="central">N</text></g>`;
  h += `<text class="t" x="${st.w / 2}" y="${-0.35}" font-size="${fs}" fill="#8a4a42" text-anchor="middle" dominant-baseline="central">${fmm(st.w)}</text>`;
  h += `<text class="t" transform="translate(${st.w + 0.4},${st.d / 2}) rotate(90)" font-size="${fs}" fill="#8a4a42" text-anchor="middle" dominant-baseline="central">${fmm(st.d)}</text>`;
  if (o.under !== false && f.under?.src) {
    const un = f.under;
    h += `<image href="${un.src}" x="${un.x}" y="${un.y}" width="${un.w}" height="${un.w * un.ar}" opacity="${un.op ?? 0.5}" preserveAspectRatio="none" pointer-events="none"/>`;
  }
  const dim = f.under?.src && o.under !== false;
  const inR = f.rooms.filter((r) => !isOut(r));
  if (o.ghost) {
    const og = p.floors[fi > 0 ? fi - 1 : 1] || { rooms: [] };
    for (const r of og.rooms) h += `<rect x="${r.x}" y="${r.y}" width="${r.w}" height="${r.h}" fill="none" stroke="#8d877c" stroke-dasharray="4 3" stroke-width="1" ${ns} pointer-events="none"/>`;
  }
  const selId = o.sel?.id;
  // 部屋（床の仕上げ）
  for (const r of f.rooms) {
    const t = rt(r.type), on = selId === r.id, out = isOut(r);
    const pat = r.type === "ガレージ" ? "conc" : FLOOR_FILL[t.f];
    const fill = r.type === "吹抜" || !pat ? "#ffffff" : `url(#${u}${pat})`;
    h += `<g data-id="${r.id}" data-t="room"><rect x="${r.x}" y="${r.y}" width="${r.w}" height="${r.h}" fill="${fill}" fill-opacity="${dim ? 0.5 : 1}" stroke="${on ? "#f5b62a" : out ? "#8f8d9c" : "none"}" stroke-width="${on ? 3 : 1.2}" ${ns} ${r.type === "吹抜" || out ? 'stroke-dasharray="5 4"' : ""}/>`;
    if (t.f === "tatami") h += `<path d="${tatamiLines(r)}" stroke="#3a3a40" stroke-width="0.014" fill="none"/>`;
    if (r.type === "吹抜") h += `<path d="M${r.x} ${r.y}L${r.x + r.w} ${r.y + r.h}M${r.x + r.w} ${r.y}L${r.x} ${r.y + r.h}" stroke="#b9b6c6" stroke-width="1" ${ns}/>`;
    if (r.type === "階段") {
      let sp = ""; const n = Math.max(2, Math.round(Math.max(r.w, r.h) / 0.23)); const ax2 = r.w >= r.h;
      for (let i = 1; i < n; i++) sp += ax2 ? `M${r3(r.x + (r.w * i) / n)} ${r.y}V${r.y + r.h}` : `M${r.x} ${r3(r.y + (r.h * i) / n)}H${r.x + r.w}`;
      h += `<path d="${sp}" stroke="#3a3a40" stroke-width="0.012"/>`;
      const up = (p.floors[fi + 1]?.rooms || []).some((x) => x.type === "階段"), m = 0.2;
      const [x1, y1, x2, y2] = ax2 ? [r.x + m, r.y + r.h / 2, r.x + r.w - m, r.y + r.h / 2] : [r.x + r.w / 2, r.y + r.h - m, r.x + r.w / 2, r.y + m];
      const ah = 0.16, ux = ax2 ? 1 : 0, uy = ax2 ? 0 : -1;
      h += `<path d="M${x1} ${y1}L${x2} ${y2}M${x2 - ux * ah - uy * ah * 0.6} ${y2 - uy * ah + ux * ah * 0.6}L${x2} ${y2}L${x2 - ux * ah + uy * ah * 0.6} ${y2 - uy * ah - ux * ah * 0.6}" stroke="#1b1b1f" stroke-width="0.018" fill="none"/>`;
      h += `<circle cx="${x1}" cy="${y1}" r="0.05" fill="#1b1b1f"/><text class="t" x="${x1 + (ax2 ? 0.05 : 0.18)}" y="${y1 + (ax2 ? -0.2 : 0)}" font-size="${fs * 0.65}" fill="#1b1b1f" font-weight="700" dominant-baseline="central">${up ? "UP" : "DN"}</text>`;
    }
    h += `</g>`;
  }
  // 壁：内壁は細め、外壁は太く。柱も描く
  const segs = wallSegs(inR), outer = outerSegs(inR);
  let wp = ""; for (const s2 of segs) wp += s2.dir === "h" ? `M${r3(s2.s)} ${s2.c}H${r3(s2.e)}` : `M${s2.c} ${r3(s2.s)}V${r3(s2.e)}`;
  h += `<path d="${wp}" stroke="#1b1b1f" stroke-width="0.11" stroke-linecap="square" fill="none" pointer-events="none"/><path d="${wp}" stroke="url(#${u}wh)" stroke-width="0.08" stroke-linecap="square" fill="none" pointer-events="none"/>`;
  let op2 = ""; for (const s2 of outer) op2 += s2.dir === "h" ? `M${r3(s2.s)} ${s2.c}H${r3(s2.e)}` : `M${s2.c} ${r3(s2.s)}V${r3(s2.e)}`;
  h += `<path d="${op2}" stroke="#1b1b1f" stroke-width="0.17" stroke-linecap="square" fill="none" pointer-events="none"/><path d="${op2}" stroke="url(#${u}wh)" stroke-width="0.135" stroke-linecap="square" fill="none" pointer-events="none"/>`;
  const posts = new Map(); for (const s2 of segs) for (const v of [s2.s, s2.e]) { const [x, y] = s2.dir === "h" ? [v, s2.c] : [s2.c, v]; posts.set(`${r3(x)},${r3(y)}`, [x, y]); }
  h += `<g fill="#ffffff" stroke="#1b1b1f" stroke-width="0.014" pointer-events="none">${[...posts.values()].map(([x, y]) => `<rect x="${r3(x - 0.07)}" y="${r3(y - 0.07)}" width="0.14" height="0.14"/><path d="M${r3(x - 0.07)} ${r3(y - 0.07)}l0.14 0.14m0 -0.14l-0.14 0.14"/>`).join("")}</g>`;
  // 寸法線（CADふう：外周の連続寸法＋全体寸法）
  const bR = inR.filter(isBuild);
  if (bR.length && o.dims !== false) {
    const X0 = Math.min(...bR.map((r) => r.x)), X1 = Math.max(...bR.map((r) => r.x + r.w)), Y0 = Math.min(...bR.map((r) => r.y)), Y1 = Math.max(...bR.map((r) => r.y + r.h));
    const xs = [...new Set(bR.flatMap((r) => [r3(r.x), r3(r.x + r.w)]))].sort((a2, b2) => a2 - b2);
    const ys = [...new Set(bR.flatMap((r) => [r3(r.y), r3(r.y + r.h)]))].sort((a2, b2) => a2 - b2);
    const fsz = fs * 0.62, gap = Math.max(0.35, fs * 1.6), tk = 0.07;
    let dl = "", dt = "";
    const fits = (L, t) => L * k > t.length * fsz * k * 0.62 + 4;
    const chainH = (arr, y) => { dl += `M${arr[0]} ${y}H${arr[arr.length - 1]}`; arr.forEach((x) => { dl += `M${x - tk} ${y + tk}L${x + tk} ${y - tk}M${x} ${y + gap * 0.35}V${y - tk}`; }); for (let i = 0; i < arr.length - 1; i++) { const L = arr[i + 1] - arr[i], t = fmm(L); if (fits(L, t)) dt += `<text class="t" x="${(arr[i] + arr[i + 1]) / 2}" y="${y - fsz * 0.65}" font-size="${fsz}" fill="#26262b" text-anchor="middle" dominant-baseline="central">${t}</text>`; } };
    const chainV = (arr, x) => { dl += `M${x} ${arr[0]}V${arr[arr.length - 1]}`; arr.forEach((y) => { dl += `M${x - tk} ${y + tk}L${x + tk} ${y - tk}M${x + gap * 0.35} ${y}H${x - tk}`; }); for (let i = 0; i < arr.length - 1; i++) { const L = arr[i + 1] - arr[i], t = fmm(L); if (fits(L, t)) dt += `<text class="t" transform="translate(${x - fsz * 0.65},${(arr[i] + arr[i + 1]) / 2}) rotate(-90)" font-size="${fsz}" fill="#26262b" text-anchor="middle" dominant-baseline="central">${t}</text>`; } };
    const gx = Math.min(gap, Math.max(0.2, X0 / 2.4)), gy = Math.min(gap, Math.max(0.2, Y0 / 2.4));
    chainH(xs, Y0 - gy); chainV(ys, X0 - gx);
    if (xs.length > 2) chainH([r3(X0), r3(X1)], Y0 - gy * 2); if (ys.length > 2) chainV([r3(Y0), r3(Y1)], X0 - gx * 2);
    h += `<path d="${dl}" stroke="#3c3c44" stroke-width="0.8" fill="none" ${ns} pointer-events="none"/><g pointer-events="none">${dt}</g>`;
  }
  // 壁をつかむための見えない太い線（1本ずつ）
  if (o.interactive) wallPieces(f).forEach((w, i) => {
    const a = w.s + 0.08, b = w.e - 0.08; if (b <= a) return;
    h += w.dir === "h" ? `<line data-id="w${i}" data-t="wall" data-i="${i}" x1="${a}" y1="${w.c}" x2="${b}" y2="${w.c}" stroke="transparent" stroke-width="22" ${ns}/>`
      : `<line data-id="w${i}" data-t="wall" data-i="${i}" x1="${w.c}" y1="${a}" x2="${w.c}" y2="${b}" stroke="transparent" stroke-width="22" ${ns}/>`;
  });
  if (o.sel?.t === "wall" && o.interactive) {
    const w = o.sel.w, hz = w.dir === "h", m = (w.s + w.e) / 2;
    h += hz ? `<line x1="${w.s}" y1="${w.c}" x2="${w.e}" y2="${w.c}" stroke="#f5b62a" stroke-width="0.2" pointer-events="none"/>`
      : `<line x1="${w.c}" y1="${w.s}" x2="${w.c}" y2="${w.e}" stroke="#f5b62a" stroke-width="0.2" pointer-events="none"/>`;
    const gx = hz ? m : w.c, gy = hz ? w.c : m, R2 = 15 / k;
    h += `<circle cx="${gx}" cy="${gy}" r="${R2}" fill="#1d1d22" stroke="#fff" stroke-width="2" ${ns} pointer-events="none"/>`;
    h += `<text class="t" x="${gx}" y="${gy}" font-size="${R2 * 1.3}" fill="#fff" font-weight="800" text-anchor="middle" dominant-baseline="central" ${hz ? "" : `transform="rotate(90 ${gx} ${gy})"`}>⇕</text>`;
  }
  // 窓・ドア（壁を切り欠いて、サッシ・扉を描く）
  for (const op of f.open) {
    const d = odim(op), w = d.w, on = selId === op.id, s = op.flip ? -1 : 1;
    const col = on ? "#e09a00" : "#3d3d45", T = 0.17;
    h += `<g data-id="${op.id}" data-t="open" transform="translate(${op.x},${op.y}) rotate(${op.rot || 0})">`;
    h += `<rect x="${-w / 2}" y="${-T / 2}" width="${w}" height="${T}" fill="${on ? "#fff4d6" : "#ffffff"}"/>`;
    h += `<path d="M${-w / 2} ${-T / 2}V${T / 2}M${w / 2} ${-T / 2}V${T / 2}" stroke="#2a2a30" stroke-width="0.03"/>`;
    if (d.t === "win") {
      h += `<path d="M${-w / 2} ${-T / 2}H${w / 2}M${-w / 2} ${T / 2}H${w / 2}" stroke="#1b1b1f" stroke-width="0.012"/>`;
      if (op.kind === "small_window") h += `<path d="M${-w / 2} 0H${w / 2}" stroke="${on ? col : "#1b1b1f"}" stroke-width="0.02"/>`;
      else h += `<path d="M${-w / 2} -0.025H${w * 0.06}M${-w * 0.06} 0.025H${w / 2}" stroke="${on ? col : "#1b1b1f"}" stroke-width="0.02"/>`;
      if (op.kind === "tall_window") h += `<path d="M${-w / 2} ${T / 2 + 0.07}H${w / 2}" stroke="#9a9aa4" stroke-width="1" stroke-dasharray="3 2" ${ns}/>`;
    } else if (d.t === "slide") {
      h += `<rect x="${-w / 2}" y="-0.045" width="${w * 0.55}" height="0.035" fill="#ffffff" stroke="${col}" stroke-width="${on ? 2 : 0.9}" ${ns}/><rect x="${-w * 0.05}" y="0.01" width="${w * 0.55}" height="0.035" fill="#ffffff" stroke="${col}" stroke-width="${on ? 2 : 0.9}" ${ns}/>`;
    } else {
      const lt = op.kind === "entrance" ? 0.06 : 0.04;
      h += `<path d="M${-w / 2} 0L${w / 2} 0L${-w / 2} ${s * w}Z" fill="${on ? "rgba(245,182,42,.15)" : "none"}"/>`;
      h += `<path d="M${w / 2} 0A${w} ${w} 0 0 ${s > 0 ? 1 : 0} ${-w / 2} ${s * w}" fill="none" stroke="${col}" stroke-width="${on ? 2 : 0.7}" ${ns}/>`;
      h += `<rect x="${-w / 2 - lt / 2}" y="${s > 0 ? 0 : -w}" width="${lt}" height="${w}" fill="${op.kind === "entrance" ? "#d8d8dc" : "#ffffff"}" stroke="${col}" stroke-width="${on ? 2 : 0.9}" ${ns}/>`;
    }
    h += `</g>`;
  }
  // 家具（問題があれば赤い斜線）
  const bad = o.interactive ? furnIssues(p, fi) : {};
  if (o.furn !== false) for (const it of f.furn) {
    const d = fdim(it), on = selId === it.id, ng = bad[it.id];
    const { h: sy, generic } = furnSym(it, d);
    h += `<g data-id="${it.id}" data-t="furn" transform="translate(${it.x},${it.y}) rotate(${it.rot || 0})">${sy}`;
    h += `<rect x="${-d.w / 2}" y="${-d.d / 2}" width="${d.w}" height="${d.d}" rx="0.03" fill="${ng ? "url(#hatch)" : "transparent"}" fill-opacity="${ng ? 0.75 : 1}" stroke="${ng ? "#d63c34" : on ? "#f5b62a" : "none"}" stroke-width="${on ? 3 : 2}" ${ns}/>`;
    h += `</g>`;
    const lab = generic && Math.min(d.w, d.d) * k > 24;
    if (lab) { const bx = fbox(it); const ff = Math.min(fs * 0.72, (bx.w * 0.88) / Math.max(1, [...d.n].length)); if (ff > fs * 0.38) h += `<text class="t" x="${it.x}" y="${it.y}" font-size="${ff}" font-weight="600" fill="#55555f" text-anchor="middle" dominant-baseline="central" pointer-events="none">${esc(d.n)}</text>`; }
  }
  // 部屋名（白い札）：家具やドアとかぶらない場所を探して置く
  const blocks = (o.furn !== false ? f.furn.map(fbox) : []).concat(f.open.map(swingBox).filter(Boolean));
  for (const r of f.rooms) {
    if (r.type === "吹抜" && Math.min(r.w, r.h) * k < 30) continue;
    const j = (r.w * r.h) / JO;
    const nm = String(r.name || ""); const len = [...nm].reduce((a, ch) => a + (/[\x00-\x7f]/.test(ch) ? 0.6 : 1), 0) || 1;
    const big = isFloor(r) && r.w * r.h >= 6;
    const fN = Math.min(fs * (big ? 1.25 : 1.0), (r.w * 0.82) / (len + 0.6));
    if (fN < fs * 0.5) continue;
    const two = isFloor(r) && r.h * k > 44 && r.w * k > 38;
    const fJ = Math.min(fN * 0.8, fs * 0.95);
    const bw = Math.max(len * fN, two ? 4.2 * fJ : 0) + fN * 0.9, bh = two ? fN + fJ + fN * 0.75 : fN * 1.55;
    // 候補：中心から近い順に、家具とかぶらない場所
    let best = null;
    const nx = 7, ny = 7, mx = Math.max(0, (r.w - bw) / 2 - 0.03), my = Math.max(0, (r.h - bh) / 2 - 0.03);
    for (let ix = 0; ix < nx; ix++) for (let iy = 0; iy < ny; iy++) {
      const cx = r.x + r.w / 2 + (ix / (nx - 1) - 0.5) * 2 * mx, cy = r.y + r.h / 2 + (iy / (ny - 1) - 0.5) * 2 * my;
      const box = { x: cx - bw / 2, y: cy - bh / 2, w: bw, h: bh };
      const hit = blocks.reduce((a2, b2) => a2 + overlap(box, b2), 0);
      const score = hit * 100 + Math.hypot(cx - (r.x + r.w / 2), cy - (r.y + r.h / 2));
      if (!best || score < best.score) best = { cx, cy, score };
    }
    const { cx, cy } = best;
    h += `<rect x="${cx - bw / 2}" y="${cy - bh / 2}" width="${bw}" height="${bh}" rx="${Math.min(bh / 2, fs * 0.55)}" fill="#ffffff" fill-opacity=".92" pointer-events="none"/>`;
    if (two) {
      const top = cy - bh / 2 + fN * 0.38;
      h += `<text class="t" x="${cx}" y="${top + fN / 2}" font-size="${fN}" font-weight="800" fill="#16161a" text-anchor="middle" dominant-baseline="central">${esc(nm)}</text>`;
      h += `<text class="t" x="${cx}" y="${top + fN + fJ * 0.62}" font-size="${fJ}" font-weight="600" fill="#45454f" text-anchor="middle" dominant-baseline="central">${fmt(j)}帖</text>`;
    } else h += `<text class="t" x="${cx}" y="${cy}" font-size="${fN}" font-weight="700" fill="#16161a" text-anchor="middle" dominant-baseline="central">${esc(nm)}</text>`;
  }
  // 選択中：部屋の寸法とハンドル／家具から壁までの距離（cm）
  if (o.sel && o.interactive) {
    const it = f[{ room: "rooms", furn: "furn", open: "open" }[o.sel.t]]?.find((x) => x.id === o.sel.id);
    if (it && o.sel.t === "room") {
      const hs = 18 / k;
      h += `<text class="t" x="${it.x + it.w / 2}" y="${it.y - fs * 0.9}" font-size="${fs * 0.95}" font-weight="800" fill="#b07800" text-anchor="middle" dominant-baseline="central">${fmm(it.w)}</text>`;
      h += `<text class="t" transform="translate(${it.x - fs * 0.9},${it.y + it.h / 2}) rotate(-90)" font-size="${fs * 0.95}" font-weight="800" fill="#b07800" text-anchor="middle" dominant-baseline="central">${fmm(it.h)}</text>`;
      for (const [hx, hy, hn] of [[it.x + it.w, it.y + it.h, "br"], [it.x, it.y, "tl"], [it.x + it.w, it.y, "tr"], [it.x, it.y + it.h, "bl"]])
        h += `<circle data-id="${it.id}" data-t="room" data-h="${hn}" cx="${hx}" cy="${hy}" r="${hs / 2}" fill="#f5b62a" stroke="#fff" stroke-width="2" ${ns}/>`;
    }
    if (it && o.sel.t === "furn") {
      const b = fbox(it); const room = f.rooms.find((r) => it.x >= r.x && it.x <= r.x + r.w && it.y >= r.y && it.y <= r.y + r.h);
      if (room) {
        const badge = (x1, y1, x2, y2, v) => {
          if (v < 0.01) return "";
          const mx = (x1 + x2) / 2, my = (y1 + y2) / 2, t = String(Math.round(v * 100)), bw = (t.length * 0.62 + 1.2) * fs * 0.9, bh = fs * 1.35;
          return `<path d="M${x1} ${y1}L${x2} ${y2}" stroke="#1d1d22" stroke-width="1.2" ${ns}/><rect x="${mx - bw / 2}" y="${my - bh / 2}" width="${bw}" height="${bh}" rx="${bh / 2}" fill="#f5b62a" pointer-events="none"/><text class="t" x="${mx}" y="${my}" font-size="${fs * 0.9}" font-weight="800" fill="#1d1d22" text-anchor="middle" dominant-baseline="central">${t}</text>`;
        };
        const cy = it.y, cx = it.x;
        h += badge(room.x, cy, b.x, cy, b.x - room.x);
        h += badge(b.x + b.w, cy, room.x + room.w, cy, room.x + room.w - (b.x + b.w));
        h += badge(cx, room.y, cx, b.y, b.y - room.y);
        h += badge(cx, b.y + b.h, cx, room.y + room.h, room.y + room.h - (b.y + b.h));
      }
    }
  }
  if (calib?.pts) for (const q of calib.pts) h += `<circle cx="${q.x}" cy="${q.y}" r="${6 / k}" fill="#c0392b" stroke="#fff" stroke-width="2" ${ns}/>`;
  return h;
}

// ───────── 間取り画面 ─────────
const svg = $("#plan"), world = $("#world");
const V = { k: 30, tx: 20, ty: 20, fitted: false };
function renderPlan() {
  world.setAttribute("transform", `translate(${V.tx},${V.ty}) scale(${V.k})`);
  world.innerHTML = planSVG(P, cur, { k: V.k, sel, ghost, interactive: true, furn: showFurn });
  if (showFurn) world.insertAdjacentHTML("beforeend", layoutOverlay(P, cur, V.k, !!drag?.moved)); // 家具配置チェック（通路ボタン）
  renderWarn(); renderAct(); window.__LY?.updBtn(P, cur);
}
// 上の赤い札：選んだ家具の問題、なければこの階の最初の問題
function renderWarn() {
  const bad = furnIssues(P, cur); const el = $("#warnPill");
  const msg = (sel?.t === "furn" && bad[sel.id]) || Object.values(bad)[0];
  if (!msg) { el.classList.add("hidden"); return; }
  const n = Object.keys(bad).length;
  el.textContent = `⚠ ${msg}${n > 1 && !(sel?.t === "furn" && bad[sel.id]) ? `（ほか${n - 1}件）` : ""}`;
  el.classList.remove("hidden");
}
// 下の黒い操作バー
function renderAct() {
  const el = $("#actbar"); const o = getSel();
  if (!o || drag?.moved) { el.classList.add("hidden"); return; }
  const b = (a, t, c = "") => `<button data-ac="${a}" class="${c}">${t}</button>`;
  el.innerHTML = sel.t === "furn" ? b("rot", "↻ 回転") + b("edit", "✎ 編集") + b("dup", "複製") + b("del", "外す", "del")
    : sel.t === "wall" ? b("wnum", "↔ 数字で動かす") + b("wdel", "壁を消す", "del")
    : sel.t === "room" ? b("split", "✂ 分ける") + b("redit", "✎ 名前・寸法") + b("dup", "複製") + b("del", "削除", "del")
    : b("flip", "⇄ 向き") + b("redit", "✎ 寸法") + b("del", "削除", "del");
  el.classList.remove("hidden");
  $$("[data-ac]", el).forEach((x) => x.onclick = (e) => {
    e.stopPropagation(); const a = x.dataset.ac;
    if (a === "edit") openEditor({ place: o.id });
    else if (a === "split") splitRoom(o);
    else if (a === "wdel") removeWall(sel.w);
    else if (a === "wnum") wallByNumber(sel.w);
    else if (a === "redit") showSheet("sel");
    else if (a === "del" && sel.t === "furn") { commit(); F().furn.splice(F().furn.indexOf(o), 1); sel = null; changed(); toast("新居から外しました（持ち物には残っています）"); }
    else selAction(a);
  });
}
function fit() {
  const b = svg.getBoundingClientRect(); if (!b.width || !b.height) return;
  const st = P.site; const x0 = -1.7, y0 = -1.7, x1 = st.w + 1, y1 = st.d + st.road + 0.3;
  V.k = Math.min(b.width / (x1 - x0), b.height / (y1 - y0));
  V.tx = (b.width - (x1 - x0) * V.k) / 2 - x0 * V.k; V.ty = (b.height - (y1 - y0) * V.k) / 2 - y0 * V.k; V.fitted = true;
  renderPlan();
}
function zoomAt(cx, cy, f) {
  const b = svg.getBoundingClientRect(); const sx = cx - b.left, sy = cy - b.top;
  const wx = (sx - V.tx) / V.k, wy = (sy - V.ty) / V.k;
  V.k = clamp(V.k * f, 4, 400); V.tx = sx - wx * V.k; V.ty = sy - wy * V.k; renderPlan();
}
const wpt = (e) => { const b = svg.getBoundingClientRect(); return { x: (e.clientX - b.left - V.tx) / V.k, y: (e.clientY - b.top - V.ty) / V.k }; };
const ptrs = new Map(); let drag = null, pinch = null;

function snapOpening(o, p) {
  const d = odim(o);
  const segs = wallSegs(F().rooms.filter((r) => !isOut(r)));
  let best = null;
  for (const s of segs) {
    const hz = s.dir === "h", along = hz ? p.x : p.y, perp = hz ? p.y : p.x;
    const a = clamp(along, s.s + Math.min(d.w / 2, (s.e - s.s) / 2), s.e - Math.min(d.w / 2, (s.e - s.s) / 2));
    const dist = Math.hypot(along - a, perp - s.c);
    if (!best || dist < best.dist) best = { s, a, dist };
  }
  if (best && best.dist < 0.6) {
    const hz = best.s.dir === "h"; const a = snapTo(best.a, 0.05);
    o.rot = hz ? 0 : 90; if (hz) { o.x = a; o.y = best.s.c; } else { o.y = a; o.x = best.s.c; }
  } else { o.x = snapTo(p.x, 0.05); o.y = snapTo(p.y, 0.05); }
}

svg.addEventListener("pointerdown", (e) => {
  try { svg.setPointerCapture(e.pointerId); } catch (_) { /* */ } ptrs.set(e.pointerId, { x: e.clientX, y: e.clientY });
  if (ptrs.size === 2) {
    drag = null; const [a, b] = [...ptrs.values()]; const r = svg.getBoundingClientRect();
    const mx = (a.x + b.x) / 2 - r.left, my = (a.y + b.y) / 2 - r.top;
    pinch = { d0: Math.hypot(a.x - b.x, a.y - b.y) || 1, k0: V.k, wx: (mx - V.tx) / V.k, wy: (my - V.ty) / V.k }; return;
  }
  const p = wpt(e);
  if (calib) { calibPoint(p); return; }
  const el = e.target.closest("[data-id]");
  if (el && el.dataset.t === "wall") {
    const w = wallPieces(F())[+el.dataset.i]; if (!w) return;
    const grp = wallGroup(F(), w); const orig = new Map();
    for (const r of [...grp.a, ...grp.b]) orig.set(r.id, { ...r }); for (const o of grp.ops) orig.set(o.id, { ...o });
    sel = { t: "wall", w: { ...w, s: grp.s, e: grp.e } };
    drag = { mode: "wall", w, grp, orig, p0: p, snap: JSON.stringify(P), moved: false };
    renderPlan(); renderSel(); return;
  }
  if (el) {
    const was = sel?.id === el.dataset.id;
    sel = { t: el.dataset.t, id: el.dataset.id }; const o = getSel();
    if (!o) { sel = null; return; }
    drag = { mode: el.dataset.h ? "resize" : "move", h: el.dataset.h, o, p0: p, orig: { ...o }, snap: JSON.stringify(P), moved: false, was };
    renderPlan(); renderSel();
  } else {
    const u = F().under;
    if (underMove && u?.src) drag = { mode: "under", p0: p, orig: { ...u }, snap: JSON.stringify(P), moved: false };
    else { if (sel) { sel = null; renderPlan(); renderSel(); } drag = { mode: "pan", sx: e.clientX, sy: e.clientY, tx: V.tx, ty: V.ty }; }
  }
});
svg.addEventListener("pointermove", (e) => {
  if (!ptrs.has(e.pointerId)) return; ptrs.set(e.pointerId, { x: e.clientX, y: e.clientY });
  if (pinch && ptrs.size >= 2) {
    const [a, b] = [...ptrs.values()]; const r = svg.getBoundingClientRect();
    V.k = clamp(pinch.k0 * Math.hypot(a.x - b.x, a.y - b.y) / pinch.d0, 4, 400);
    const mx = (a.x + b.x) / 2 - r.left, my = (a.y + b.y) / 2 - r.top;
    V.tx = mx - pinch.wx * V.k; V.ty = my - pinch.wy * V.k; renderPlan(); return;
  }
  if (!drag) return;
  if (drag.mode === "pan") { V.tx = drag.tx + e.clientX - drag.sx; V.ty = drag.ty + e.clientY - drag.sy; renderPlan(); return; }
  const p = wpt(e), dx = p.x - drag.p0.x, dy = p.y - drag.p0.y;
  if (!drag.moved && Math.hypot(dx, dy) * V.k < 5) return;
  if (!drag.moved) { hist.push(drag.snap); fut = []; updUndo(); drag.moved = true; }
  const o = drag.o, O = drag.orig;
  if (drag.mode === "under") { const u = F().under; u.x = r3(O.x + dx); u.y = r3(O.y + dy); renderPlan(); return; }
  const gs = snapOn ? MOD : 0.01;
  if (drag.mode === "wall") {
    const w = drag.w, hz = w.dir === "h", g = drag.grp;
    let d = snapTo(w.c + (hz ? dy : dx), gs) - w.c;
    const mn = gs; // 部屋が細くなりすぎないように
    for (const r of g.a) { const o = drag.orig.get(r.id); d = Math.min(d, (hz ? o.h : o.w) - mn); }
    for (const r of g.b) { const o = drag.orig.get(r.id); d = Math.max(d, mn - (hz ? o.h : o.w)); }
    moveWall(F(), w, g, drag.orig, r3(d));
    sel = { t: "wall", w: { ...w, c: r3(w.c + d), s: g.s, e: g.e } };
    renderPlan(); renderChips(); return;
  }
  if (drag.mode === "move") {
    if (sel.t === "room") { o.x = snapTo(O.x + dx, gs); o.y = snapTo(O.y + dy, gs); }
    else if (sel.t === "furn") { const fsn = snapOn ? 0.05 : 0.01; o.x = snapTo(O.x + dx, fsn); o.y = snapTo(O.y + dy, fsn); }
    else snapOpening(o, { x: O.x + dx, y: O.y + dy });
  } else {
    const hn = drag.h;
    let x0 = O.x, y0 = O.y, x1 = O.x + O.w, y1 = O.y + O.h;
    if (hn.includes("l")) x0 = Math.min(snapTo(O.x + dx, gs), x1 - gs); else x1 = Math.max(snapTo(x1 + dx, gs), x0 + gs);
    if (hn.includes("t")) y0 = Math.min(snapTo(O.y + dy, gs), y1 - gs); else y1 = Math.max(snapTo(y1 + dy, gs), y0 + gs);
    o.x = r3(x0); o.y = r3(y0); o.w = r3(x1 - x0); o.h = r3(y1 - y0);
  }
  renderPlan(); renderChips();
});
function endPtr(e) {
  ptrs.delete(e.pointerId); if (ptrs.size < 2) pinch = null;
  if (ptrs.size === 0) {
    const d = drag; drag = null;
    if (d?.moved) changed();
    else if (d && d.was && d.mode === "move" && sel?.t === "furn") openEditor({ place: sel.id }); // もう一度タップで編集
    else renderAct();
  }
}
svg.addEventListener("pointerup", endPtr); svg.addEventListener("pointercancel", endPtr);
svg.addEventListener("wheel", (e) => {
  e.preventDefault();
  if (e.ctrlKey || e.metaKey) zoomAt(e.clientX, e.clientY, Math.exp(-e.deltaY * 0.01));
  else { V.tx -= e.deltaX; V.ty -= e.deltaY; renderPlan(); }
}, { passive: false });
new ResizeObserver(() => { if (view === "plan") { if (!V.fitted) fit(); else renderPlan(); } }).observe(svg);

// 下絵の縮尺合わせ
function startCalib() {
  if (!F().under?.src) return toast("先に下絵を読み込んでください");
  calib = { pts: [] }; setView("plan"); showCalib("下絵の上で、長さがわかる2点をタップ（1点目）");
}
function showCalib(msg) { const c = $("#calib"); c.innerHTML = `<span>${msg}</span><button id="calibX">やめる</button>`; c.classList.remove("hidden"); $("#calibX").onclick = endCalib; }
function endCalib() { calib = null; $("#calib").classList.add("hidden"); renderPlan(); }
function calibPoint(p) {
  calib.pts.push(p); renderPlan();
  if (calib.pts.length === 1) { showCalib("2点目をタップ"); return; }
  const [a, b] = calib.pts; const dist = Math.hypot(b.x - a.x, b.y - a.y);
  setTimeout(() => {
    const v = prompt("2点の間の本当の長さは？（mm）\n例：寸法線に 3640 と書いてあれば 3640", "3640");
    const real = +String(v ?? "").replace(/[^\d.]/g, "") / 1000;
    if (real > 0 && dist > 0.01) {
      commit(); const u = F().under; const f = real / dist;
      u.x = r3(a.x - (a.x - u.x) * f); u.y = r3(a.y - (a.y - u.y) * f); u.w = r3(u.w * f);
      changed(); toast("下絵の縮尺を合わせました。「位置を動かす」で建物の位置に合わせてください");
    }
    endCalib();
  }, 50);
}

// ───────── 下のパネル ─────────
function showSheet(n) {
  $$(".stabs button[data-s]").forEach((b) => b.classList.toggle("on", b.dataset.s === n));
  $$(".spane").forEach((p) => p.classList.toggle("on", p.id === "s-" + n));
  $("#sheet").classList.remove("min"); $("#grip").textContent = "▾";
  if (n === "under") renderUnder();
  if (n === "tray") renderTray();
}
function viewCenter() { const b = svg.getBoundingClientRect(); return { x: (b.width / 2 - V.tx) / V.k, y: (b.height / 2 - V.ty) / V.k }; }
function addRoom(type) {
  commit(); const t = rt(type), c = viewCenter();
  const r = { id: uid(), type, name: type, x: snapTo(c.x - t.w / 2, MOD), y: snapTo(c.y - t.h / 2, MOD), w: t.w, h: t.h };
  F().rooms.push(r); sel = { t: "room", id: r.id }; changed(); showSheet("sel");
}
// カタログ・写真の家具を追加：持ち物にも登録して新居に置く
function addFurn(kind) {
  const custom = String(kind).startsWith("custom:") ? kind.slice(7) : null;
  const k = fdef(kind) || FURN.other;
  const inv = newInv({ kind: custom ? (TYPES.find((t) => t[1] === CUSTOM[custom]?.category)?.[0] || "other") : kind, name: k.n, w: k.w, d: k.d, h: k.h, sort: "未定", model: custom || undefined });
  placeInv(inv.id);
}
function newInv(o) {
  const it = { id: uid(), kind: "other", name: "", w: 0.8, d: 0.4, h: 0.8, sort: "未定", owner: "共有", memo: "", photo: "", updated: Date.now(), ...o };
  DB.inv[it.id] = it; INV[it.id] = it; saveDB(); pushInv(it.id); return it;
}
function placedIn(p, invId) { for (let fi = 0; fi < p.floors.length; fi++) { const o = p.floors[fi].furn.find((x) => x.inv === invId); if (o) return { fi, o }; } return null; }
function placeInv(invId, pt) {
  const it = INV[invId]; if (!it) return;
  const c = pt || viewCenter();
  commit();
  const o = { id: uid(), inv: invId, kind: it.kind, x: snapTo(c.x, 0.05), y: snapTo(c.y, 0.05), rot: 0 };
  F().furn.push(o); sel = { t: "furn", id: o.id }; if (!showFurn) toggleFurn(); changed();
  if (view !== "plan") setView("plan");
}
function addOpen(kind) {
  commit(); const c = viewCenter(); const it = { id: uid(), kind, x: c.x, y: c.y, rot: 0, flip: false };
  snapOpening(it, c); F().open.push(it); sel = { t: "open", id: it.id }; changed(); showSheet("sel");
}
function renderPickers() {
  $("#s-room").innerHTML = `<div class="pick">${RT_GROUPS.map(([g, ts]) => `<h4>${g}</h4>` + ts.map((t) => `<button data-room="${t}"><span><i style="background:${RT[t].c}"></i>${t}</span><small>${fmt((RT[t].w * RT[t].h) / JO)}帖 ${fmm(RT[t].w)}×${fmm(RT[t].h)}</small></button>`).join("")).join("")}</div>
  <p class="hint"><b>壁をドラッグ</b>すると両側の部屋がいっしょに変わります（間取り変更はこれがおすすめ）。部屋を選んで「✂ 分ける」で壁を足し、壁を選んで「壁を消す」で部屋をつなげられます。部屋を追加すると画面の真ん中に置かれます。ドラッグで移動、角の●で大きさを変えます。空いている所をドラッグで画面移動、2本指（Macはピンチ）で拡大縮小。</p>`;
  $("#s-open").innerHTML = `<div class="pick">${Object.entries(OPEN).map(([k, o]) => `<button data-open="${k}"><span>${o.n}</span><small>幅 ${fmm(o.w)}${o.t === "win" ? `・高さ ${fmm(o.sill)}〜${fmm(o.head)}` : ""}</small></button>`).join("")}</div>
  <p class="hint">壁の近くに動かすと、自動で壁にくっついて向きもそろいます。窓は3Dで本当に穴があき、採光チェック（床面積の1/7）にも使われます。</p>`;
  renderFurnPane();
}
function renderFurnPane() {
  const groups = {}; for (const [k, f] of Object.entries(FURN)) (groups[f.g] ||= []).push([k, f]);
  const mine = Object.entries(CUSTOM);
  $("#s-furn").innerHTML = `
  <div class="pick"><h4>わが家の家具（写真から3D）</h4>
    <button id="mkFurn" style="border-color:var(--acc);color:var(--acc)"><span>📷＋ 写真から家具をつくる</span><small>AIが大きさと形を読み取ります</small></button>
    ${mine.map(([id, c]) => `<button data-furn="custom:${id}" style="flex-direction:row;align-items:center;gap:6px">${c.thumb ? `<img src="${c.thumb}" style="width:34px;height:34px;border-radius:6px;object-fit:cover">` : ""}<span style="display:flex;flex-direction:column"><span>${esc(c.name)}</span><small>${fmm(c.w)}×${fmm(c.d)}</small></span></button>`).join("")}
  ${Object.entries(groups).map(([g, list]) => `<h4>${g}</h4>` + list.map(([k, f]) => `<button data-furn="${k}">${iconSvg(iconOf(k))}<span>${f.n}</span><small>${Math.round(f.w * 100)} × ${Math.round(f.d * 100)}</small></button>`).join("")).join("")}</div>
  <p class="hint">追加した家具は「持ち物」にも入ります。置いた家具をもう一度タップすると「家具を編集」が開きます。</p>`;
  $("#mkFurn").onclick = () => makeFurnFlow();
}
document.addEventListener("click", (e) => {
  const b = e.target.closest("[data-room],[data-furn],[data-open]"); if (!b) return;
  if (b.dataset.room) addRoom(b.dataset.room); else if (b.dataset.furn) addFurn(b.dataset.furn); else addOpen(b.dataset.open);
});

function renderSel() {
  const box = $("#s-sel"), o = getSel();
  if (!o) { box.innerHTML = `<p class="hint">図の部屋・窓・ドア・家具をタップすると、ここで名前や大きさを数字で変えられます。</p>`; return; }
  const st = P.site;
  if (sel.t === "wall") {
    const g = wallGroup(F(), o); const hz = o.dir === "h";
    const side = (rs) => rs.map((r) => `${esc(r.name)}（${fmt((r.w * r.h) / JO)}帖）`).join("、") || "外";
    box.innerHTML = `<div class="info">${hz ? "横" : "縦"}の壁・長さ ${fmm(g.e - g.s)}mm</div>
      <div class="kv"><span>${hz ? "上" : "左"}側</span><span>${side(g.b)}</span></div>
      <div class="kv"><span>${hz ? "下" : "右"}側</span><span>${side(g.a)}</span></div>
      <p class="hint">黄色の壁をドラッグすると、両側の部屋がいっしょに広がったり狭くなったりします（${snapOn ? "455mmごと" : "1cmごと"}）。窓・ドアも壁といっしょに動きます。</p>
      <div class="btns"><button class="btn" id="wNum">↔ 数字で動かす</button><button class="btn danger" id="wDel">壁を消して部屋をつなげる</button></div>`;
    $("#wNum", box).onclick = () => wallByNumber(o); $("#wDel", box).onclick = () => removeWall(o);
    return;
  }
  if (sel.t === "room") {
    const area = o.w * o.h;
    box.innerHTML = `
      <div class="row2"><div><label>種類</label><select data-f="type">${Object.keys(RT).map((t) => `<option ${t === o.type ? "selected" : ""}>${t}</option>`).join("")}</select></div>
      <div><label>名前</label><input data-f="name" value="${esc(o.name)}"></div></div>
      <div class="row2"><div><label>横 (mm)</label><input type="number" inputmode="numeric" step="455" data-f="w" data-mm value="${mm(o.w)}"></div><div><label>縦 (mm)</label><input type="number" inputmode="numeric" step="455" data-f="h" data-mm value="${mm(o.h)}"></div></div>
      <div class="row2"><div><label>左からの位置 (mm)</label><input type="number" inputmode="numeric" step="455" data-f="x" data-mm value="${mm(o.x)}"></div><div><label>上からの位置 (mm)</label><input type="number" inputmode="numeric" step="455" data-f="y" data-mm value="${mm(o.y)}"></div></div>
      <div class="info">${fmt(area, 2)}㎡ ・ ${fmt(area / JO)}帖 ・ ${fmt(area / TSUBO, 2)}坪${isFloor(o) ? "" : "（延床面積に入りません）"}</div>
      <div class="sub">敷地の端まで：左 ${fmt(o.x, 2)}m ／ 上 ${fmt(o.y, 2)}m ／ 右 ${fmt(st.w - o.x - o.w, 2)}m ／ 道路側 ${fmt(st.d - o.y - o.h, 2)}m</div>
      <div class="btns"><button class="btn" data-a="dup">複製</button>${otherFloors().map((i) => `<button class="btn" data-a="copy" data-to="${i}">${i + 1}Fにもコピー</button>`).join("")}${otherFloors().map((i) => `<button class="btn" data-a="move" data-to="${i}">${i + 1}Fへ移す</button>`).join("")}<button class="btn danger" data-a="del">削除</button></div>
      ${isFloor(o) && !["廊下", "ホール", "階段", "吹抜"].includes(o.type) ? `<div class="btns"><button class="btn" id="aiFurnRoom">🤖 この部屋にAIで家具を置く</button><button class="btn" id="walkRoom">🚶 この部屋を3Dで歩く</button></div>` : ""}`;
  } else if (sel.t === "furn") {
    const d = fdim(o);
    box.innerHTML = `
      <div class="row2"><div><label>名前</label><input data-f="name" value="${esc(d.n)}"></div><div><label>種類</label><input value="${esc(fdef(o.kind)?.n || "")}" disabled></div></div>
      <div class="row3"><div><label>幅 (mm)</label><input type="number" inputmode="numeric" data-f="w" data-mm value="${mm(d.w)}"></div><div><label>奥行 (mm)</label><input type="number" inputmode="numeric" data-f="d" data-mm value="${mm(d.d)}"></div><div><label>高さ (mm)</label><input type="number" inputmode="numeric" data-f="h" data-mm value="${mm(d.h)}"></div></div>
      <div class="btns"><button class="btn pri" data-a="rot">↻ 90°回転</button><button class="btn" data-a="dup">複製</button>${otherFloors().map((i) => `<button class="btn" data-a="move" data-to="${i}">${i + 1}Fへ移す</button>`).join("")}<button class="btn danger" data-a="del">削除</button></div>
      ${String(o.kind).startsWith("custom:") ? `<p class="hint">写真から作った家具です。</p><button class="btn danger" id="delCustom">この家具を「わが家の家具」から消す</button>` : ""}`;
  } else {
    const d = odim(o);
    box.innerHTML = `
      <div class="row2"><div><label>種類</label><select data-f="kind">${Object.entries(OPEN).map(([k, v]) => `<option value="${k}" ${k === o.kind ? "selected" : ""}>${v.n}</option>`).join("")}</select></div><div><label>幅 (mm)</label><input type="number" inputmode="numeric" step="50" data-f="w" data-mm value="${mm(d.w)}"></div></div>
      ${d.t === "win" ? `<div class="row2"><div><label>床から窓の下まで (mm)</label><input type="number" inputmode="numeric" step="50" data-f="sill" data-mm value="${mm(d.sill)}"></div><div><label>床から窓の上まで (mm)</label><input type="number" inputmode="numeric" step="50" data-f="head" data-mm value="${mm(d.head)}"></div></div><div class="sub">窓の面積 ${fmt(d.w * (d.head - d.sill), 2)}㎡</div>` : ""}
      <div class="btns">${d.t === "door" ? `<button class="btn pri" data-a="flip">開く向きを反転</button>` : ""}<button class="btn" data-a="dup">複製</button><button class="btn danger" data-a="del">削除</button></div>`;
  }
  $$("[data-f]", box).forEach((inp) => {
    inp.onchange = () => {
      const f = inp.dataset.f; let v = inp.value;
      if (inp.dataset.mm !== undefined) { v = +v / 1000; if (!(v >= 0) || (["w", "h", "d"].includes(f) && v <= 0)) { renderSel(); return; } v = r3(v); }
      commit();
      if (sel.t === "room" && f === "type" && (o.name === o.type || !o.name)) o.name = v;
      if (sel.t === "open" && f === "kind") { delete o.w; delete o.sill; delete o.head; }
      o[f] = v; changed();
    };
  });
  $$("[data-a]", box).forEach((b) => b.onclick = () => selAction(b.dataset.a, b.dataset.to != null ? +b.dataset.to : undefined));
  const dc = $("#delCustom", box); if (dc) dc.onclick = () => delCustom(o.kind.slice(7));
  const af = $("#aiFurnRoom", box); if (af) af.onclick = () => doFurnish(`${cur + 1}F の「${o.name}」`);
  const wr = $("#walkRoom", box); if (wr) wr.onclick = () => { const fi = cur, id = o.id; setView("3d"); setTimeout(() => { if (V3) { $("#eyeSel").value = `${fi}:${id}`; startWalk(fi, id); } }, 120); };
}
function wallByNumber(w) {
  const hz = w.dir === "h";
  const v = prompt(`壁を何mm動かしますか？（${hz ? "下" : "右"}へはプラス、${hz ? "上" : "左"}へはマイナス。例：455、-910）`, "455");
  const d = +String(v ?? "").replace(/[^\d.\-]/g, "") / 1000; if (!d) return;
  const f = F(); const grp = wallGroup(f, w); const orig = new Map();
  for (const r of [...grp.a, ...grp.b]) orig.set(r.id, { ...r }); for (const op of grp.ops) orig.set(op.id, { ...op });
  for (const r of grp.a) if ((hz ? r.h : r.w) - d < 0.1) return toast(`「${r.name}」が狭くなりすぎるので動かせません`, "ng");
  for (const r of grp.b) if ((hz ? r.h : r.w) + d < 0.1) return toast(`「${r.name}」が狭くなりすぎるので動かせません`, "ng");
  commit(); moveWall(f, w, grp, orig, r3(d)); sel = { t: "wall", w: { ...w, c: r3(w.c + d), s: grp.s, e: grp.e } }; changed();
}
const otherFloors = () => P.floors.map((_, i) => i).filter((i) => i !== cur);
function selAction(a, to) {
  if (sel?.t === "wall") { if (a === "del") removeWall(sel.w); return; }
  const o = getSel(); if (!o) return; commit();
  const list = listOf(sel.t);
  if (a === "del") { list.splice(list.indexOf(o), 1); sel = null; }
  else if (a === "dup") { const c = { ...o, id: uid() }; if (sel.t === "room") c.x = r3(o.x + o.w); else { c.x = r3(o.x + 0.3); c.y = r3(o.y + 0.3); } list.push(c); sel = { t: sel.t, id: c.id }; }
  else if (a === "copy") { const t = to ?? otherFloors()[0]; P.floors[t].rooms.push({ ...o, id: uid() }); toast(`${t + 1}Fにもコピーしました`); }
  else if (a === "move") { const t = to ?? otherFloors()[0]; list.splice(list.indexOf(o), 1); P.floors[t][{ room: "rooms", furn: "furn", open: "open" }[sel.t]].push(o); setFloor(t); sel = { t: sel.t, id: o.id }; }
  else if (a === "rot") o.rot = ((o.rot || 0) + 90) % 360;
  else if (a === "flip") o.flip = !o.flip;
  changed();
}
function renderUnder() {
  const u = F().under; const box = $("#s-under");
  box.innerHTML = `
    <p class="hint">間取り図の写真・PDF・スクショを、${cur + 1}Fの下に薄く敷いて、なぞるように部屋を置けます（AIなしで使えます）。</p>
    <label class="drop"><input type="file" id="underIn" accept="image/*,application/pdf">📄 ${u?.src ? "別の下絵に替える" : "下絵を選ぶ（写真・PDF）"}</label>
    ${u?.src ? `
      <div class="btns"><button class="btn pri" id="calibBtn">2点で縮尺を合わせる</button><button class="btn ${underMove ? "pri" : ""}" id="umBtn">${underMove ? "✓ 下絵を動かし中" : "位置を動かす"}</button><button class="btn danger" id="udel">下絵を消す</button></div>
      <div class="row" style="margin-top:10px"><label>濃さ</label><input type="range" id="uop" min="0.1" max="1" step="0.05" value="${u.op ?? 0.5}"></div>
      <p class="hint">① 寸法がわかる2点（例：建物の端から端）をタップして長さを入れる → ② 「位置を動かす」をオンにして建物に重ねる → ③ 部屋を追加して形を合わせる。</p>` : ""}`;
  $("#underIn").onchange = async (e) => { const f = e.target.files[0]; if (f) await setUnder(f); };
  if (u?.src) {
    $("#calibBtn").onclick = startCalib;
    $("#umBtn").onclick = () => { underMove = !underMove; renderUnder(); toast(underMove ? "空いている所をドラッグすると下絵が動きます" : "下絵の移動をやめました"); };
    $("#udel").onclick = () => { commit(); delete F().under; underMove = false; changed(); renderUnder(); };
    $("#uop").oninput = (e) => { F().under.op = +e.target.value; renderPlan(); };
    $("#uop").onchange = () => touch();
  }
}
async function setUnder(file, fi = cur) {
  busy("下絵を読み込み中…");
  try {
    let srcs = [];
    if (file.type === "application/pdf" || /\.pdf$/i.test(file.name)) srcs = await pdfToJpegs(file, 2, 1800, 0.75);
    else srcs = [await imgToJpeg(file, 1800, 0.75)];
    commit();
    const put = (src, f) => new Promise((res) => {
      const im = new Image(); im.onload = () => {
        const ar = im.naturalHeight / im.naturalWidth; const st = P.site;
        P.floors[f].under = { src, x: 0, y: 0, w: st.w, ar, op: 0.5 }; res();
      }; im.src = src;
    });
    await put("data:image/jpeg;base64," + srcs[0], fi);
    if (srcs[1] && fi === 0 && confirm("PDFの2ページ目を2Fの下絵にしますか？")) await put("data:image/jpeg;base64," + srcs[1], 1);
    changed(); renderUnder(); setView("plan"); showSheet("under");
    toast("下絵を敷きました。次は「2点で縮尺を合わせる」");
  } catch (e) { toast(e.message || "読み込めませんでした", "ng"); }
  finally { unbusy(); }
}

// ───────── 数字の帯・警告 ─────────
function renderChips() {
  const s = stats(), L = limitState(s);
  const c = (cls, html) => `<span class="chip ${cls}">${html}</span>`;
  $("#chips").innerHTML = [
    c(L.ngB ? "ng" : L.warnB ? "warn" : "", `建蔽率 <b>${fmt(s.kr)}%</b> / ${s.kl}%`),
    c(L.ngY ? "ng" : L.warnY ? "warn" : "", `容積率 <b>${fmt(s.yr)}%</b> / ${fmt(s.yl, 0)}%`),
    c("n", `延床 <b>${fmt(s.total)}㎡</b>（${fmt(s.tsubo)}坪）`),
    c("n", `${cur + 1}F <b>${fmt(s.fa[cur])}㎡</b>`),
    c("n", `建築面積 ${fmt(s.build)}㎡`),
  ].join("");
  renderAlert(s, L);
}
function renderAlert(s = stats(), L = limitState(s)) {
  const el = $("#alert");
  if (!L.ng) { el.classList.add("hidden"); lastLimitNG = false; return; }
  const parts = [];
  if (L.ngB) parts.push(`建蔽率 <b>${fmt(s.kr)}%</b>（上限${s.kl}%・あと${fmt(s.build - s.maxB, 2)}㎡減らす）`);
  if (L.ngY) parts.push(`容積率 <b>${fmt(s.yr)}%</b>（上限${fmt(s.yl, 0)}%・あと${fmt(s.yArea - s.maxF, 2)}㎡減らす）`);
  el.innerHTML = `⚠ ${parts.join("／")} オーバー<button id="alertGo">詳しく</button>`;
  el.classList.remove("hidden");
  $("#alertGo").onclick = () => setView("chk");
  if (!lastLimitNG) { toast(`⚠ ${L.ngY ? "容積率" : "建蔽率"}がオーバーしました！`, "ng"); try { navigator.vibrate?.(200); } catch (e) { /* */ } }
  lastLimitNG = true;
}
function renderCkDot() {
  const n = runChecks().filter((c) => c.lv === "ng" || c.lv === "warn").length;
  const d = $("#ckDot"); d.textContent = n; d.classList.toggle("hidden", !n);
}

// ───────── 変更のたびに ─────────
let ckT = null;
function changed(save = true) {
  if (save) touch();
  $("#planName").textContent = P.name;
  if (cur >= P.floors.length) cur = P.floors.length - 1;
  renderFloorUI(); renderPlan(); renderChips(); renderSel(); renderTray();
  clearTimeout(ckT); ckT = setTimeout(renderCkDot, 250);
  if (view === "num") renderNums();
  if (view === "chk") renderChecks();
  if (view === "lay") LY.render();
  if (view === "3d") show3d();
  if (view === "set") renderSettings();
  if (view === "items") renderItems();
}
// 階のボタン（1F・2F・3F・＋）
function renderFloorUI() {
  const n = P.floors.length;
  $("#floorSeg").innerHTML = P.floors.map((_, i) => `<button data-f="${i}" class="${i === cur ? "on" : ""}">${i + 1}F</button>`).join("") + (n < 3 ? `<button data-f="add" title="${n + 1}階を足す">＋</button>` : "");
  if (o3.levels > n) o3.levels = n;
  $("#lvSeg").innerHTML = P.floors.map((_, i) => `<button data-l="${i + 1}" class="${o3.levels === i + 1 ? "on" : ""}">${i === 0 ? "1F" : `${i + 1}Fまで`}</button>`).join("");
  $("#wFloor").innerHTML = P.floors.map((_, i) => `<button data-wf="${i}">${i + 1}F</button>`).join("");
  $("#mDelFloor").classList.toggle("hidden", n < 3);
}
$("#floorSeg").onclick = (e) => {
  const b = e.target.closest("button"); if (!b) return;
  if (b.dataset.f !== "add") return setFloor(+b.dataset.f);
  if (P.floors.length >= 3) return;
  commit(); P.floors.push({ rooms: [], furn: [], open: [] }); cur = P.floors.length - 1; changed();
  toast(`${cur + 1}階を足しました。階段は下の階からコピーできます`);
};
$("#mDelFloor").onclick = () => {
  closeMenu(); const top = P.floors[P.floors.length - 1]; const n = top.rooms.length + top.furn.length + top.open.length;
  if (n && !confirm(`${P.floors.length}Fの部屋・家具・窓（${n}個）も消えます。よろしいですか？（↶で戻せます）`)) return;
  commit(); P.floors.pop(); changed(); toast("3Fをなくしました");
};
$("#lvSeg").onclick = (e) => { const b = e.target.closest("button"); if (!b) return; o3.levels = +b.dataset.l; $$("#lvSeg button").forEach((x) => x.classList.toggle("on", x === b)); V3?.build(o3); };
$("#wFloor").onclick = (e) => { const b = e.target.closest("button"); if (!b || !V3) return; V3.walkFloor(+b.dataset.wf); updWalkFloor(+b.dataset.wf); };
function setFloor(f) {
  cur = f; sel = null; underMove = false;
  $$("#floorSeg button").forEach((b) => b.classList.toggle("on", +b.dataset.f === f));
  renderPlan(); renderChips(); renderSel(); if ($("#s-under").classList.contains("on")) renderUnder();
}
function toggleFurn() { showFurn = !showFurn; $("#furnBtn").classList.toggle("on", showFurn); renderPlan(); closeMenu(); }

// ───────── 3D ─────────
let V3 = null;
const o3 = { levels: 3, walls: "full", labels: true, roof: false };
function show3d() {
  if (!V3) {
    V3 = create3D($("#three"), { getPlan: () => P });
    if (!V3) { $("#three").innerHTML = `<p class="hint" style="padding:20px">3D表示の部品を読み込めませんでした。通信できる状態で開き直してください。</p>`; return; }
    V3.overview();
    V3.onRoom((r, fi) => { const b = $("#eyeBadge"); if (r && V3.mode === "walk") { b.textContent = `${fi + 1}F ${r.name}（${fmt((r.w * r.h) / JO)}帖）`; } updWalkFloor(fi); });
  }
  V3.build(o3); fillEye(); V3.start(); updSun();
}
function fillEye() {
  const s = $("#eyeSel"); const v = s.value;
  s.innerHTML = `<option value="">部屋を選んで入る…</option>` + P.floors.map((f, fi) => f.rooms.filter((r) => !isOut(r) && r.type !== "吹抜").map((r) => `<option value="${fi}:${r.id}">${fi + 1}F ${esc(r.name)}</option>`).join("")).join("");
  s.value = v;
}
function updSun() {
  if (!V3) return;
  const season = $("#season").value, hour = +$("#hour").value;
  const hh = Math.floor(hour), mi = Math.round((hour - hh) * 60);
  $("#hourLbl").textContent = `${hh}:${String(mi).padStart(2, "0")}`;
  const r = V3.setSun(season, hour);
  if (r.alt <= 0) { $("#sunInfo").textContent = "日の出前／日没後"; return; }
  const dirs = ["南", "南西", "西", "北西", "北", "北東", "東", "南東"];
  const az = ((r.az % 360) + 360) % 360; const name = dirs[Math.round(az / 45) % 8];
  $("#sunInfo").textContent = `太陽 ${name}・高さ${Math.round(r.alt)}°`;
}
$("#season").onchange = updSun; $("#hour").oninput = updSun;
$$("#wallSeg button").forEach((b) => b.onclick = () => { o3.walls = b.dataset.w; $$("#wallSeg button").forEach((x) => x.classList.toggle("on", x === b)); V3?.build(o3); });
$("#lblBtn").onclick = (e) => { o3.labels = !o3.labels; e.currentTarget.classList.toggle("on", o3.labels); V3?.build(o3); };
$("#roofBtn").onclick = (e) => { o3.roof = !o3.roof; e.currentTarget.classList.toggle("on", o3.roof); V3?.build(o3); };
$("#eyeSel").onchange = (e) => {
  const v = e.target.value; if (!V3) return;
  if (!v) { exitWalk(); return; }
  const [fi, id] = v.split(":"); startWalk(+fi, id);
};
let walkSaved = null;
function startWalk(fi, id) {
  walkSaved = { ...o3 };
  o3.walls = "full"; o3.levels = P.floors.length;
  $$("#wallSeg button").forEach((x) => x.classList.toggle("on", x.dataset.w === "full"));
  $$("#lvSeg button").forEach((x) => x.classList.toggle("on", +x.dataset.l === o3.levels));
  if (!V3.walk(fi, id)) return toast("この階に部屋がありません");
  V3.build(o3);
  $("#walkui").classList.remove("hidden");
  const b = $("#eyeBadge"); b.classList.remove("hidden");
  b.textContent = matchMedia("(pointer:fine)").matches ? "ドラッグで見回す・W A S D／矢印キーで歩く" : "左のスティックで歩く・画面をなぞって見回す";
  updWalkFloor(fi); setViewSeg("walk");
}
function updWalkFloor(fi) { $$("#wFloor button").forEach((x) => x.classList.toggle("on", +x.dataset.wf === fi)); }
function exitWalk() {
  if (walkSaved) Object.assign(o3, walkSaved); walkSaved = null;
  $$("#wallSeg button").forEach((x) => x.classList.toggle("on", x.dataset.w === o3.walls));
  $$("#lvSeg button").forEach((x) => x.classList.toggle("on", +x.dataset.l === o3.levels));
  V3.overview(); V3.build(o3); $("#eyeSel").value = ""; $("#walkui").classList.add("hidden"); $("#eyeBadge").classList.add("hidden"); setViewSeg("over");
}
function setViewSeg(w) { $$("#viewSeg button").forEach((x) => x.classList.toggle("on", x.dataset.vw === w)); }
$$("#viewSeg button").forEach((b) => b.onclick = () => {
  if (!V3) return;
  if (b.dataset.vw === "over") { if (V3.mode === "walk") exitWalk(); return; }
  const fi = Math.min(cur, (o3.levels || 2) - 1);
  const rooms = P.floors[fi].rooms.filter((r) => !isOut(r) && r.type !== "吹抜");
  const r = rooms.filter((x) => ["live", "room"].includes(rt(x.type).cat)).sort((a, c) => c.w * c.h - a.w * a.h)[0] || rooms[0];
  if (!r) return toast("この階に部屋がありません");
  $("#eyeSel").value = `${fi}:${r.id}`; startWalk(fi, r.id);
});
$("#ovBtn").onclick = () => V3 && (V3.mode === "walk" ? exitWalk() : (V3.overview(), V3.build(o3)));
$$("#wEye button").forEach((b) => b.onclick = () => { V3.setEye(+b.dataset.eh); $$("#wEye button").forEach((x) => x.classList.toggle("on", x === b)); });
// スティック
(() => {
  const joy = $("#joy"), knob = $("#knob"); let id = null;
  const set = (e) => {
    const r = joy.getBoundingClientRect(); const cx = r.left + r.width / 2, cy = r.top + r.height / 2;
    let dx = (e.clientX - cx) / (r.width / 2), dy = (e.clientY - cy) / (r.height / 2); const l = Math.hypot(dx, dy); if (l > 1) { dx /= l; dy /= l; }
    knob.style.transform = `translate(${dx * 36}px,${dy * 36}px)`; V3?.setJoy(dx, dy);
  };
  joy.addEventListener("pointerdown", (e) => { id = e.pointerId; try { joy.setPointerCapture(id); } catch (_) { /* */ } set(e); e.stopPropagation(); });
  joy.addEventListener("pointermove", (e) => { if (e.pointerId === id) set(e); });
  const end = (e) => { if (e.pointerId !== id) return; id = null; knob.style.transform = ""; V3?.setJoy(0, 0); };
  joy.addEventListener("pointerup", end); joy.addEventListener("pointercancel", end);
})();
const WALK_KEYS = { ArrowUp: "f", w: "f", W: "f", ArrowDown: "b", s: "b", S: "b", ArrowLeft: "l", ArrowRight: "r", a: "sl", A: "sl", d: "sr", D: "sr" };
document.addEventListener("keyup", (e) => { if (V3?.mode === "walk" && WALK_KEYS[e.key]) V3.key(WALK_KEYS[e.key], false); });
$("#shotBtn").onclick = async () => { if (!V3) return; const url = V3.shot(); await shareImage(url, `${P.name}_3D.png`); };
$("#renderBtn").onclick = () => renderFlow();
document.addEventListener("keydown", (e) => {
  if (/INPUT|TEXTAREA|SELECT/.test(document.activeElement?.tagName)) return;
  if (view === "3d" && V3?.mode === "walk") {
    const m = WALK_KEYS[e.key];
    if (m) { V3.key(m, true); e.preventDefault(); return; }
  }
  if (view !== "plan") return;
  if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "z") { e.preventDefault(); e.shiftKey ? redo() : undo(); return; }
  if ((e.key === "Delete" || e.key === "Backspace") && sel) { e.preventDefault(); selAction("del"); return; }
  if (e.key === "r" && sel?.t === "furn") selAction("rot");
  if (sel?.t === "wall" && ["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"].includes(e.key)) {
    e.preventDefault(); const w = sel.w, hz = w.dir === "h", gs = snapOn ? MOD : 0.05;
    const d = hz ? ({ ArrowUp: -gs, ArrowDown: gs }[e.key] || 0) : ({ ArrowLeft: -gs, ArrowRight: gs }[e.key] || 0); if (!d) return;
    const f = F(); const grp = wallGroup(f, w); const orig = new Map();
    for (const r of [...grp.a, ...grp.b]) orig.set(r.id, { ...r }); for (const op of grp.ops) orig.set(op.id, { ...op });
    if (grp.a.some((r) => (hz ? r.h : r.w) - d < gs) || grp.b.some((r) => (hz ? r.h : r.w) + d < gs)) return;
    commit(); moveWall(f, w, grp, orig, d); sel = { t: "wall", w: { ...w, c: r3(w.c + d), s: grp.s, e: grp.e } }; changed(); return;
  }
  if (sel && ["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"].includes(e.key)) {
    e.preventDefault(); const o = getSel(); const st = sel.t === "room" ? (snapOn ? MOD : 0.05) : 0.05; commit();
    const dx = { ArrowLeft: -st, ArrowRight: st }[e.key] || 0, dy = { ArrowUp: -st, ArrowDown: st }[e.key] || 0;
    if (sel.t === "open") snapOpening(o, { x: o.x + dx, y: o.y + dy }); else { o.x = r3(o.x + dx); o.y = r3(o.y + dy); }
    changed();
  }
});

// ───────── 数字 ─────────
function renderNums() {
  const s = stats(), st = P.site, L = limitState(s);
  const bar = (v, lim) => { const r = (v / lim) * 100; return `<div class="bar"><div class="${r > 100 + 1e-6 ? "ng" : r > 95 ? "warn" : ""}" style="width:${Math.min(100, r)}%"></div></div>`; };
  const stt = (ng, warn, okText, ngText) => `<div class="status ${ng ? "ng" : warn ? "warn" : "ok"}">${ng ? "✕ " + ngText : warn ? "△ 上限に近い：" + okText : "○ " + okText}</div>`;
  const makers = (st.makers || []).filter((m) => +m.price > 0);
  const extraArea = s.extra;
  const construct = s.total + extraArea;
  const pct = +st.extraPct || 0;
  const priceRow = (name, pr) => {
    const body = s.tsubo * pr, bodyC = (construct / TSUBO) * pr;
    return `<tr><td>${esc(name)}</td><td>${fmt(pr, 0)}万</td><td>${fmt(body, 0)}万</td><td>${fmt(bodyC, 0)}万</td><td><b>${fmt(body * (1 + pct / 100), 0)}万</b></td></tr>`;
  };
  const rooms = (fi) => P.floors[fi].rooms.map((r) => `<tr><td>${esc(r.name)}${isFloor(r) ? "" : ' <span class="sub">(延床外)</span>'}</td><td>${fmm(r.w)}×${fmm(r.h)}</td><td>${fmt(r.w * r.h, 2)}</td><td>${fmt((r.w * r.h) / JO)}</td></tr>`).join("");
  const lc = landCosts(st), bodyPr = +makers[0]?.price || +st.tsubo || 0, bodyAll = s.tsubo * bodyPr * (1 + pct / 100);
  $("#nums").innerHTML = `
  <div class="card landcard"><div class="lh"><h3>🏞 土地${st.landName ? `「${esc(st.landName)}」` : ""}</h3><button class="btn" id="openLand">土地タブで編集 ›</button></div>
    <div class="sub">${esc(st.address || "住所未入力")}・${esc(st.zone || "")}・${st.roadDir}道路 ${st.road}m${st.fire && st.fire !== "なし" ? `・${esc(st.fire)}` : ""}${roadSetback(st) ? `・セットバック ${fmt(roadSetback(st), 2)}m` : ""}</div>
    ${st.photos?.length ? `<div class="thumbs">${st.photos.map((x) => `<img src="${x}" alt="">`).join("")}</div>` : ""}
    ${lc.sum ? `<table class="t" style="margin-top:8px"><tr><td>土地</td><td>${fmt(lc.price, 0)}万</td></tr>${lc.fee ? `<tr><td>仲介・登記など</td><td>${fmt(lc.fee, 0)}万</td></tr>` : ""}${lc.ground ? `<tr><td>地盤改良</td><td>${fmt(lc.ground, 0)}万</td></tr>` : ""}${lc.infra ? `<tr><td>引込み・解体など</td><td>${fmt(lc.infra, 0)}万</td></tr>` : ""}${lc.ext ? `<tr><td>外構</td><td>${fmt(lc.ext, 0)}万</td></tr>` : ""}<tr><td>建物（${esc(makers[0]?.name || "目安")}・付帯+${pct}%込み）</td><td>${fmt(bodyAll, 0)}万</td></tr><tr><th>総額の目安</th><th>${fmt(lc.sum + bodyAll, 0)}万円</th></tr></table>` : `<p class="hint">土地の価格を入れると、建物と合わせた総額がここに出ます。</p>`}
    ${st.landAI ? landAIHtml(st.landAI) : ""}</div>
  <div class="grid2">
    <div class="card"><h3>建蔽率（建物を真上から見た広さ）</h3>
      <div class="big-n">${fmt(s.kr)}%<small>/ 上限 ${s.kl}%${[st.corner ? "角地" : "", s.fireBonus ? "準耐火" : ""].filter(Boolean).length ? `（${[st.corner ? "角地" : "", s.fireBonus ? (st.fire === "防火地域" ? "耐火" : "準耐火") : ""].filter(Boolean).join("・")}の緩和込み）` : ""}</small></div>${bar(s.kr, s.kl)}
      ${stt(L.ngB, L.warnB, `あと ${fmt(s.maxB - s.build, 2)}㎡ 広げられます`, `${fmt(s.build - s.maxB, 2)}㎡ オーバー`)}
      <div class="kv"><span>建築面積</span><span>${fmt(s.build, 2)}㎡（${fmt(s.build / TSUBO, 2)}坪）</span></div>
      <div class="kv"><span>建てられる上限</span><span>${fmt(s.maxB, 2)}㎡</span></div></div>
    <div class="card"><h3>容積率（延床面積の割合）</h3>
      <div class="big-n">${fmt(s.yr)}%<small>/ 上限 ${fmt(s.yl, 0)}%</small></div>${bar(s.yr, s.yl)}
      ${stt(L.ngY, L.warnY, `あと ${fmt(s.maxF - s.yArea, 2)}㎡（${fmt((s.maxF - s.yArea) / JO)}帖）`, `${fmt(s.yArea - s.maxF, 2)}㎡ オーバー`)}
      <div class="kv"><span>指定容積率</span><span>${st.youseki}%</span></div>
      <div class="kv"><span>道路幅による上限</span><span>${isFinite(s.roadLim) ? `${st.road}m × ${st.coef * 10}/10 = ${fmt(s.roadLim, 0)}%` : "なし（12m以上）"}</span></div>
      ${s.relief > 0 ? `<div class="kv"><span>車庫の緩和（延床の1/5まで）</span><span>−${fmt(s.relief, 2)}㎡</span></div>` : ""}
      ${s.reliefs.map((x) => `<div class="kv"><span>${x.t}の緩和（${x.t === "宅配ボックス" ? "1/100" : "1/50"}まで）</span><span>−${fmt(x.cut, 2)}㎡${x.a > x.lim + 1e-6 ? `<small style="color:var(--warn)">（${fmt(x.a - x.lim, 2)}㎡は算入）</small>` : ""}</span></div>`).join("")}
      <div class="kv"><span>容積率に数える面積</span><span>${fmt(s.yArea, 2)}㎡</span></div>
      <div class="kv"><span>延床の上限</span><span>${fmt(s.maxF, 2)}㎡（${fmt(s.maxF / TSUBO, 1)}坪）</span></div></div>
  </div>
  <div class="card"><h3>面積</h3>
    <div class="big-n">${fmt(s.total, 2)}㎡<small>${fmt(s.tsubo, 2)}坪 ・ ${fmt(s.total / JO, 1)}帖</small></div>
    <div class="kv"><span>敷地面積</span><span>${fmt(s.site, 2)}㎡（${fmt(s.site / TSUBO, 2)}坪）${+st.area > 0 ? "・登記の値" : `・${st.w}m×${st.d}m`}</span></div>
    ${s.fa.map((a, i) => `<div class="kv"><span>${i + 1}F 床面積</span><span>${fmt(a, 2)}㎡（${fmt(a / TSUBO, 2)}坪）</span></div>`).join("")}
    <div class="kv"><span>吹抜・バルコニー・ポーチなど（延床外）</span><span>${fmt(extraArea, 2)}㎡</span></div>
    <div class="kv"><span>施工床面積の目安（延床＋延床外）</span><span>${fmt(construct, 2)}㎡（${fmt(construct / TSUBO, 2)}坪）</span></div>
    <div class="kv"><span>外周の長さ ${s.per.map((_, i) => `${i + 1}F`).join(" / ")}</span><span>${s.per.map((x) => fmt(x.perim, 2) + "m").join(" / ")}</span></div>
    <div class="kv"><span>外壁面積の目安</span><span>約 ${fmt(s.per.reduce((a, x) => a + x.perim, 0) * 2.9 * 0.85, 0)}㎡（窓を15%引いた値）</span></div>
    <div class="kv"><span>高さの目安（屋根まで）</span><span>約 ${fmt(eaveH(Math.max(0, s.fa.map((a) => a > 0).lastIndexOf(true))) + 1.6, 1)}m</span></div></div>
  <div class="card"><h3>費用の目安</h3>
    <table class="t"><tr><th></th><th>坪単価</th><th>延床×単価</th><th>施工床×単価</th><th>総額目安(+${pct}%)</th></tr>
    ${makers.map((m) => priceRow(m.name, +m.price)).join("")}${priceRow("目安（設定の坪単価）", +st.tsubo || 0)}</table>
    <p class="hint">坪単価は会社によって「延床」で割るか「施工床（吹抜・バルコニー込み）」で割るかが違います。見積もりと比べるときは、どちらの面積で割っているかを担当者に確認してください。総額目安は本体価格に、付帯工事・諸費用として ${pct}% を足した値です（「敷地・案」で変更できます）。</p></div>
  <div class="card"><h3>部屋の一覧</h3>
    ${P.floors.map((_, i) => `<table class="t" style="margin-top:${i ? 10 : 0}px"><tr><th>${i + 1}F</th><th>寸法(mm)</th><th>㎡</th><th>帖</th></tr>${rooms(i)}</table>`).join("")}
    <p class="hint">帖数は 1帖＝1.62㎡（不動産の表示ルール）で計算。面積は壁の中心線で測った値で、確認申請の面積は設計者が最終的に決めます。</p></div>`;
  $("#openLand").onclick = openLand;
}

// ───────── チェック ─────────
let ckFilter = "all";
function renderChecks() {
  const list = runChecks();
  const cnt = (lv) => list.filter((c) => c.lv === lv).length;
  const shown = list.filter((c) => ckFilter === "all" ? true : ckFilter === "prob" ? c.lv === "ng" || c.lv === "warn" : c.lv === ckFilter);
  const ic = { ng: "✕", warn: "!", info: "i", ok: "✓" };
  const rv = P.review;
  $("#checks").innerHTML = `
    <div class="card"><h3>失敗しないためのチェック</h3>
      <div class="sub">要注意 ${cnt("ng")} ・ 確認 ${cnt("warn")} ・ 参考 ${cnt("info")} ・ OK ${cnt("ok")}</div>
      <div class="btns"><button class="btn pri" id="goReview">🤖 AIに間取りを見てもらう</button></div></div>
    <div class="filt">${[["all", "すべて"], ["prob", "要注意・確認"], ["info", "参考"], ["ok", "OK"]].map(([k, n]) => `<button class="tb ${ckFilter === k ? "on" : ""}" data-ck="${k}">${n}</button>`).join("")}</div>
    ${shown.map((c, i) => `<div class="ck ${c.lv}"><div class="ic">${ic[c.lv]}</div><div><b>${esc(c.title)}</b>${c.detail ? `<p>${esc(c.detail)}</p>` : ""}</div>${c.go ? `<button class="btn go" data-go="${i}">見る</button>` : ""}</div>`).join("")}
    ${rv ? reviewHTML(rv) : ""}`;
  $$("[data-ck]").forEach((b) => b.onclick = () => { ckFilter = b.dataset.ck; renderChecks(); });
  $$("[data-go]").forEach((b) => b.onclick = () => { const g = shown[+b.dataset.go].go; setFloor(g.fi); sel = { t: g.t, id: g.id }; setView("plan"); renderPlan(); renderSel(); showSheet("sel"); });
  $("#goReview").onclick = () => { setView("ai"); setTimeout(() => $("#aiReview")?.scrollIntoView({ behavior: "smooth" }), 50); };
}
function reviewHTML(rv) {
  const d = rv.data; const lvN = { high: "要注意", mid: "確認", low: "好み" };
  return `<div class="card"><h3>AIのチェック <span class="sub">${new Date(rv.at).toLocaleString("ja-JP")}</span></h3>
    <p>${esc(d.overall)}</p>
    ${d.good?.length ? `<b>よいところ</b><ul class="tight">${d.good.map((g) => `<li>${esc(g)}</li>`).join("")}</ul>` : ""}
    ${(d.issues || []).map((x) => `<div class="ck ${x.level === "high" ? "ng" : x.level === "mid" ? "warn" : "info"}"><div class="ic">${x.level === "high" ? "✕" : x.level === "mid" ? "!" : "i"}</div><div><b><span class="lv ${x.level}">${lvN[x.level] || ""}</span>${esc(x.category)}｜${esc(x.title)}</b><p>${esc(x.detail)}</p><p>👉 ${esc(x.suggestion)}</p></div></div>`).join("")}
    ${d.ask_builder?.length ? `<b>打ち合わせで聞くこと</b><ul class="tight">${d.ask_builder.map((g) => `<li>${esc(g)}</li>`).join("")}</ul>` : ""}
    ${rv.stale ? `<p class="hint">※ このチェックのあとに間取りを変えています。もう一度見てもらうと最新の内容になります。</p>` : ""}</div>`;
}

// ───────── 画像の準備（写真・PDF・動画） ─────────
function drawJpeg(src, w, h, max = 1568, q = 0.85) {
  const s = Math.min(1, max / Math.max(w, h)); const c = document.createElement("canvas");
  c.width = Math.round(w * s); c.height = Math.round(h * s);
  const g = c.getContext("2d"); g.fillStyle = "#fff"; g.fillRect(0, 0, c.width, c.height); g.drawImage(src, 0, 0, c.width, c.height);
  return c.toDataURL("image/jpeg", q).split(",")[1];
}
function imgToJpeg(file, max = 1568, q = 0.85) {
  return new Promise((res, rej) => {
    const url = URL.createObjectURL(file); const im = new Image();
    im.onload = () => { try { res(drawJpeg(im, im.naturalWidth, im.naturalHeight, max, q)); } catch (e) { rej(e); } URL.revokeObjectURL(url); };
    im.onerror = () => { URL.revokeObjectURL(url); rej(new Error(`「${file.name}」を画像として読めませんでした`)); };
    im.src = url;
  });
}
let pdfjs = null;
async function loadPdfJs() {
  if (pdfjs) return pdfjs;
  await new Promise((res, rej) => { const s = document.createElement("script"); s.src = "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js"; s.onload = res; s.onerror = () => rej(new Error("PDFの部品を読み込めませんでした")); document.head.appendChild(s); });
  pdfjs = window.pdfjsLib; pdfjs.GlobalWorkerOptions.workerSrc = "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js";
  return pdfjs;
}
async function pdfToJpegs(file, maxPages = 4, max = 1568, q = 0.85) {
  const lib = await loadPdfJs();
  const doc = await lib.getDocument({ data: await file.arrayBuffer() }).promise;
  const out = [];
  for (let i = 1; i <= Math.min(doc.numPages, maxPages); i++) {
    const page = await doc.getPage(i); const vp0 = page.getViewport({ scale: 1 });
    const scale = Math.min(3, (max * 1.3) / Math.max(vp0.width, vp0.height)); const vp = page.getViewport({ scale });
    const c = document.createElement("canvas"); c.width = vp.width; c.height = vp.height;
    const g = c.getContext("2d"); g.fillStyle = "#fff"; g.fillRect(0, 0, c.width, c.height);
    await page.render({ canvasContext: g, viewport: vp }).promise;
    out.push(drawJpeg(c, c.width, c.height, max, q));
  }
  return out;
}
async function videoFrames(file, want = 8) {
  const v = document.createElement("video"); v.muted = true; v.playsInline = true; v.preload = "auto"; v.setAttribute("playsinline", "");
  const url = URL.createObjectURL(file); v.src = url;
  await new Promise((res, rej) => { v.onloadedmetadata = res; v.onerror = () => rej(new Error("動画を読み込めませんでした（.mov / .mp4 に対応）")); setTimeout(() => rej(new Error("動画の読み込みに時間がかかりすぎました")), 20000); });
  const dur = v.duration && isFinite(v.duration) ? v.duration : 10;
  const n = clamp(Math.round(dur / 3), 4, want); const out = [];
  for (let i = 0; i < n; i++) {
    const t = Math.min(dur - 0.05, (dur * (i + 0.5)) / n);
    await new Promise((res) => { const to = setTimeout(res, 4000); v.onseeked = () => { clearTimeout(to); res(); }; v.currentTime = t; });
    if (v.videoWidth) out.push(drawJpeg(v, v.videoWidth, v.videoHeight, 1280, 0.8));
  }
  URL.revokeObjectURL(url);
  if (!out.length) throw new Error("動画からコマを取り出せませんでした");
  return out;
}
async function prepFiles(files, onStep) {
  const out = [];
  for (const f of files) {
    onStep?.(`「${f.name}」を準備中…`);
    if (f.type === "application/pdf" || /\.pdf$/i.test(f.name)) (await pdfToJpegs(f, 4)).forEach((b) => out.push({ b64: b, kind: "PDF" }));
    else if (f.type.startsWith("video/") || /\.(mov|mp4|m4v)$/i.test(f.name)) (await videoFrames(f)).forEach((b, i) => out.push({ b64: b, kind: `動画のコマ${i + 1}` }));
    else out.push({ b64: await imgToJpeg(f), kind: "写真" });
  }
  return out.slice(0, 12);
}

// ───────── AI ─────────
async function callAI(body) {
  if (!sb) throw new Error("通信の準備ができていません。ネットにつながっているか確認してください");
  const { data } = await sb.auth.getSession(); const ses = data.session;
  if (!ses) throw new Error("AIを使うには「敷地・案」タブでログインしてください");
  const r = await fetch(`${CFG.url}/functions/v1/${CFG.fn}`, {
    method: "POST", headers: { "Content-Type": "application/json", Authorization: `Bearer ${ses.access_token}`, apikey: CFG.key }, body: JSON.stringify(body),
  });
  const d = await r.json().catch(() => ({}));
  if (!r.ok) throw new Error(d.error || `エラー（${r.status}）`);
  return d;
}
// 今の間取りをAIに渡す形（mm・敷地の左上が原点）
function compact(p = P) {
  const M = (v) => Math.round(v * 1000);
  return {
    roadDir: p.site.roadDir,
    floors: p.floors.map((f, fi) => ({
      floor: fi + 1,
      rooms: f.rooms.map((r) => ({ type: r.type, name: r.name, x: M(r.x), y: M(r.y), w: M(r.w), h: M(r.h), jo: +((r.w * r.h) / JO).toFixed(1) })),
      openings: f.open.map((o) => ({ kind: o.kind, x: M(o.x), y: M(o.y), w: M(odim(o).w), dir: ((o.rot || 0) % 180) === 0 ? "h" : "v" })),
      furniture: f.furn.map((o) => ({ kind: o.kind, name: fdim(o).n, x: M(o.x), y: M(o.y), rot: o.rot || 0 })),
    })),
  };
}
function siteInfo(p = P) {
  const s = stats(p), st = p.site;
  return { lot_w_mm: Math.round(st.w * 1000), lot_d_mm: Math.round(st.d * 1000), road: `${st.roadDir}側・幅員${st.road}m`, kenpei_limit: s.kl, youseki_limit: Math.round(s.yl), max_build_area_m2: +s.maxB.toFixed(2), max_floor_area_m2: +s.maxF.toFixed(2), now_build_area_m2: +s.build.toFixed(2), now_floor_area_m2: +s.total.toFixed(2) };
}
const fvSeg = (np, fiv) => Array.from({ length: Math.max(P.floors.length, np.floors.length) }, (_, i) => `<button data-fv="${i}" class="${fiv === i ? "on" : ""}">${i + 1}F</button>`).join("");
const flIdx = (v) => Math.max(0, Math.min(2, (Math.round(+v) || 1) - 1));
function normType(t) { return RT[t] ? t : "洋室"; }
function openFromAI(o, conv) {
  const k = OPEN[o.kind] ? o.kind : "window";
  const it = { id: uid(), kind: k, x: conv.x(o.x), y: conv.y(o.y), rot: o.dir === "v" ? 90 : 0, flip: false };
  const w = (+o.w || 0) / 1000; if (w > 0.2 && Math.abs(w - OPEN[k].w) > 0.05) it.w = r3(w);
  return it;
}
// AIの結果 → アプリの案
function planFromAI(ai, base, { snap, rel }) {
  const p = fixPlan(JSON.parse(JSON.stringify(base)));
  const nF = Math.max(2, base.floors.length, ...[...(ai.rooms || []), ...(ai.openings || []), ...(ai.furniture || [])].map((x) => flIdx(x.floor) + 1));
  p.floors = Array.from({ length: nF }, (_, i) => ({ rooms: [], furn: [], open: [], under: base.floors[i]?.under }));
  const rooms = (ai.rooms || []).filter((r) => +r.w > 100 && +r.h > 100);
  let ox = 0, oy = 0, mx = 0, my = 0;
  if (rel && rooms.length) {
    mx = Math.min(...rooms.map((r) => +r.x)); my = Math.min(...rooms.map((r) => +r.y));
    const bw = (Math.max(...rooms.map((r) => +r.x + +r.w)) - mx) / 1000, bd = (Math.max(...rooms.map((r) => +r.y + +r.h)) - my) / 1000;
    const st = p.site;
    ox = Math.max(0.455, (st.w - bw) / 2); oy = st.d - bd >= 1.82 + 3 ? 1.82 : Math.max(0.455, (st.d - bd) / 2);
    if (snap) { ox = snapTo(ox, MOD); oy = snapTo(oy, MOD); }
  }
  const conv = { x: (v) => r3((+v - mx) / 1000 + ox), y: (v) => r3((+v - my) / 1000 + oy) };
  for (const r of rooms) {
    const fi = flIdx(r.floor);
    let x0 = conv.x(r.x), y0 = conv.y(r.y), x1 = conv.x(+r.x + +r.w), y1 = conv.y(+r.y + +r.h);
    if (snap) { x0 = snapTo(x0, MOD); y0 = snapTo(y0, MOD); x1 = Math.max(x0 + MOD, snapTo(x1, MOD)); y1 = Math.max(y0 + MOD, snapTo(y1, MOD)); }
    const type = normType(r.type);
    p.floors[fi].rooms.push({ id: uid(), type, name: String(r.name || type).slice(0, 30), x: r3(x0), y: r3(y0), w: r3(x1 - x0), h: r3(y1 - y0) });
  }
  for (const o of ai.openings || []) {
    const fi = flIdx(o.floor); const it = openFromAI(o, conv);
    const keep = cur; cur = fi; snapOpening(it, { x: it.x, y: it.y }); cur = keep;
    p.floors[fi].open.push(it);
  }
  for (const o of ai.furniture || []) {
    if (!fdef(o.kind) || (String(o.kind).startsWith("custom:") && !CUSTOM[o.kind.slice(7)])) continue; const fi = flIdx(o.floor);
    p.floors[fi].furn.push({ id: uid(), kind: o.kind, x: conv.x(o.x), y: conv.y(o.y), rot: [0, 90, 180, 270].includes(+o.rot) ? +o.rot : 0 });
  }
  return p;
}
// snapOpening は今の階（P）の壁を見るので、仮の案で計算するとき用に差し替える
function withPlan(tmp, fn) { const keep = P; P = tmp; try { return fn(); } finally { P = keep; } }

const AI = { read: [], ref: [], gen: [], readNote: "", refNote: "", genNote: "", furnNote: "", busy: false };
function renderAI() {
  const th = (list) => list.length ? `<div class="thumbs">${list.map((x) => `<img src="data:image/jpeg;base64,${x.b64}" alt="">`).join("")}</div><div class="sub">${list.length}枚（${[...new Set(list.map((x) => x.kind.replace(/\d+$/, "")))].join("・")}）</div>` : "";
  const loggedIn = !!session;
  $("#ai").innerHTML = `
    ${loggedIn ? "" : `<div class="card" style="border-color:#f0dcb4;background:var(--warn-bg)"><b>AI機能を使うにはログインが必要です</b><p class="hint">「敷地・案」タブの一番下からログインしてください。下絵（なぞり書き）はログインなしでも使えます。</p></div>`}
    <div class="card"><h3>① 間取り図を読み込む</h3>
      <p class="hint">ハウスメーカーの図面（写真・PDF・スクショ）や、気に入った間取り図をAIが読み取って、部屋・窓・ドアを置きます。読み取ったあと、自由に変えられます。</p>
      <label class="drop"><input type="file" id="readIn" accept="image/*,application/pdf" multiple>📷 写真・PDF・スクショを選ぶ</label>${th(AI.read)}
      <div class="row" style="margin-top:10px"><label>メモ（任意）</label><textarea id="readNote" placeholder="例：1枚目が1F、2枚目が2F。左が北。">${esc(AI.readNote)}</textarea></div>
      <button class="btn pri big" id="readGo" ${AI.read.length ? "" : "disabled"}>AIで読み取る</button></div>
    <div class="card"><h3>② Instagram などの参考を、今の間取りに反映</h3>
      <p class="hint">Instagram で見つけた間取り・ルームツアー動画・部屋の写真を保存して選ぶと、よいところをAIが読み取り、「${esc(P.name)}」に取り入れた新しい案を作ります。元の案はそのまま残ります。</p>
      <label class="drop"><input type="file" id="refIn" accept="image/*,video/*,application/pdf" multiple>🎞 画像・動画を選ぶ（スクショ・画面収録OK）</label>${th(AI.ref)}
      <div class="row" style="margin-top:10px"><label>取り入れたいこと（任意・画像なしでもOK）</label><textarea id="refNote" placeholder="例：洗面所とファミリークローゼットをつなげて、洗濯動線を短くしたい／玄関に土間収納を広く">${esc(AI.refNote)}</textarea></div>
      <button class="btn pri big" id="refGo" ${AI.ref.length || AI.refNote ? "" : "disabled"}>今の間取りに反映した案を作る</button>
      <p class="hint">動画は数秒ごとのコマ（最大8枚）を切り出して送ります。Instagram の投稿URLから直接は読めないので、画像の保存か画面収録をしてから選んでください。</p></div>
    <div class="card" id="aiReview"><h3>③ AIに間取りを見てもらう</h3>
      <p class="hint">動線・収納・日当たり・音・家具の置き方・コストなど、住んでから後悔しやすい点を一級建築士目線でチェックします。結果は「チェック」タブにも残ります。</p>
      <div class="row"><label>家族・暮らし方（「敷地・案」タブと共通）</label><textarea id="famNote">${esc(P.family || "")}</textarea></div>
      <button class="btn pri big" id="revGo">「${esc(P.name)}」をチェックしてもらう</button>
      ${P.review ? reviewHTML(P.review) : ""}</div>
    <div class="card"><h3>④ 要望から間取りをつくってもらう</h3>
      <p class="hint">敷地（${P.site.w}m×${P.site.d}m・${esc(P.site.roadDir)}道路）と建蔽率・容積率を守って、AIが1案つくります。何回か作って見比べるのもおすすめ。</p>
      <div class="row"><label>家族・要望</label><textarea id="genNote" placeholder="例：4人家族（小学生2人）。延床32坪くらい。LDK20帖以上、和室かタタミコーナー、ファミクロ、洗濯は室内干し、車2台、書斎1.5帖">${esc(AI.genNote || P.family || "")}</textarea></div>
      <label class="drop" style="margin-top:6px"><input type="file" id="genIn" accept="image/*,video/*" multiple>🖼 好みの雰囲気の画像（任意）</label>${th(AI.gen)}
      <button class="btn pri big" id="genGo" style="margin-top:10px">AIに間取りを考えてもらう</button></div>
    <div class="card"><h3>⑤ 家具をAIに置いてもらう</h3>
      <p class="hint">通路幅・ドアの開き・窓の前などを考えて、家具を置きます。「わが家の家具」（写真から作った家具）も使います。</p>
      <div class="row"><label>要望（任意）</label><textarea id="furnNote" placeholder="例：ソファはテレビの正面、ダイニングは6人掛け、子ども部屋はベッドと机">${esc(AI.furnNote)}</textarea></div>
      <button class="btn pri big" id="furnGo">家具を全部の部屋に置いてもらう</button></div>
    <div class="card"><h3>⑥ 写真から家具を3Dに</h3>
      <p class="hint">今の家具・買いたい家具の写真から、大きさ・形・色を読み取って3Dにします。間取りに置いて、3Dで歩いて確かめられます。</p>
      <button class="btn pri big" id="mkFurn2">📷 写真から家具をつくる</button>
      ${Object.keys(CUSTOM).length ? `<div class="sub" style="margin-top:8px">わが家の家具：${Object.values(CUSTOM).map((c) => esc(c.name)).join("、")}</div>` : ""}</div>
    <div class="card"><h3>⑦ 完成イメージ（写真のようなパース）</h3>
      <p class="hint">「3D」タブで外観を見たり、中を歩いて好きな角度にしてから「✨ 完成イメージ(AI)」を押すと、AIがリアルな写真のように描き直します。</p>
      <button class="btn" id="goRender">3Dを開く</button></div>
    <div class="card"><h3>⑧ 下絵としてなぞる（AIなし）</h3>
      <p class="hint">図面を薄く敷いて、その上に部屋を置いていく方法です。寸法を正確に合わせたいときに。</p>
      <button class="btn" id="goUnder">${cur + 1}Fの下絵を設定する</button></div>`;
  const pick = (id, key) => $(id).onchange = async (e) => {
    const files = [...e.target.files]; if (!files.length) return;
    busy("画像を準備中…");
    try { AI[key] = await prepFiles(files, (m) => busyMsg(m)); } catch (err) { toast(err.message, "ng"); } finally { unbusy(); renderAI(); }
  };
  pick("#readIn", "read"); pick("#refIn", "ref"); pick("#genIn", "gen");
  $("#genNote").oninput = (e) => AI.genNote = e.target.value;
  $("#furnNote").oninput = (e) => AI.furnNote = e.target.value;
  $("#genGo").onclick = doGenerate; $("#furnGo").onclick = () => doFurnish();
  $("#mkFurn2").onclick = () => makeFurnFlow(); $("#goRender").onclick = () => setView("3d");
  $("#readNote").oninput = (e) => AI.readNote = e.target.value;
  $("#refNote").oninput = (e) => { AI.refNote = e.target.value; $("#refGo").disabled = !(AI.ref.length || AI.refNote.trim()); };
  $("#famNote").onchange = (e) => { P.family = e.target.value; touch(); };
  $("#readGo").onclick = doRead; $("#refGo").onclick = doApply; $("#revGo").onclick = doReview;
  $("#goUnder").onclick = () => { setView("plan"); showSheet("under"); };
}
async function doRead() {
  busy("AIが間取りを読み取っています…（30秒〜1分ほど）");
  try {
    const d = await callAI({ action: "read", images: AI.read.map((x) => x.b64), kinds: AI.read.map((x) => x.kind), note: AI.readNote });
    unbusy(); readResult(d.plan);
  } catch (e) { unbusy(); toast(e.message, "ng"); }
}
function miniSVG(p, fi) {
  const st = p.site; const k = 22;
  return `<svg class="mini" viewBox="${-1.6} ${-1.6} ${st.w + 2.4} ${st.d + st.road + 1.8}" xmlns="http://www.w3.org/2000/svg">${planSVG(p, fi, { k, fs: 11, grid: false, ghost: false, under: false })}</svg>`;
}
function readResult(ai) {
  let snap = ai.confidence !== "low";
  const build = () => { const tmp = withPlan(P, () => null) ?? null; void tmp; return planFromAIWith(ai, snap); };
  const render = () => {
    const np = build(); const s = stats(np);
    const box = modal(`読み取り結果：${esc(ai.title || "")}`, `
      <div class="minis"><figure>${miniSVG(np, 0)}<figcaption>1F</figcaption></figure><figure>${miniSVG(np, 1)}<figcaption>2F</figcaption></figure></div>
      <div class="kv"><span>延床面積</span><span>${fmt(s.total, 2)}㎡（${fmt(s.tsubo, 2)}坪）</span></div>
      <div class="kv"><span>建蔽率 / 容積率（今の敷地で）</span><span>${fmt(s.kr)}% / ${fmt(s.yr)}%</span></div>
      <div class="kv"><span>寸法の確かさ</span><span>${{ high: "高い", mid: "ふつう", low: "低い（推定）" }[ai.confidence] || "—"}・${esc(ai.scale_basis || "")}</span></div>
      ${ai.features?.length ? `<b>この間取りの特徴</b><ul class="tight">${ai.features.map((f) => `<li>${esc(f)}</li>`).join("")}</ul>` : ""}
      ${ai.notes ? `<p class="hint">📝 ${esc(ai.notes)}</p>` : ""}
      <label style="display:flex;gap:8px;align-items:center;margin-top:8px"><input type="checkbox" id="snapCk" ${snap ? "checked" : ""}> 910mmのマス目にそろえる</label>
      <p class="hint">建物は敷地の中央付近に置きます。あとで部屋をまとめて動かすには、全部を選び直すより「下絵」と同じように1部屋ずつ動かすか、敷地の寸法を調整してください。</p>`,
      [["new", "新しい案として保存", "pri"], ["replace", `「${esc(P.name)}」を置き換え`, ""]], (act) => {
        if (act === "new") { const p2 = build(); p2.id = uid(); p2.name = ai.title || "読み込んだ間取り"; p2.updated = Date.now(); DB.plans.push(p2); setPlan(p2.id); markDirty(p2.id); toast("新しい案として保存しました"); setView("plan"); }
        if (act === "replace") { commit(); const p2 = build(); P.floors = p2.floors; changed(); toast("置き換えました（↶で元に戻せます）"); setView("plan"); }
      });
    $("#snapCk", box).onchange = (e) => { snap = e.target.checked; closeModal(); render(); };
  };
  render();
}
function planFromAIWith(ai, snap) {
  // 壁にくっつける処理のため、一度部屋だけの仮の案をつくってから窓を合わせる
  const tmp = planFromAI({ ...ai, openings: [] }, P, { snap, rel: true });
  const rooms = (ai.rooms || []).filter((r) => +r.w > 100 && +r.h > 100);
  const mx = rooms.length ? Math.min(...rooms.map((r) => +r.x)) : 0, my = rooms.length ? Math.min(...rooms.map((r) => +r.y)) : 0;
  const allR = tmp.floors.flatMap((f) => f.rooms);
  const ox = allR.length ? Math.min(...allR.map((r) => r.x)) : 0, oy = allR.length ? Math.min(...allR.map((r) => r.y)) : 0;
  const conv = { x: (v) => r3((+v - mx) / 1000 + ox), y: (v) => r3((+v - my) / 1000 + oy) };
  withPlan(tmp, () => {
    for (const o of ai.openings || []) {
      const fi = flIdx(o.floor); const it = openFromAI(o, conv);
      const keep = cur; cur = fi; snapOpening(it, { x: it.x, y: it.y }); cur = keep; tmp.floors[fi]?.open.push(it);
    }
  });
  return tmp;
}
async function doApply() {
  busy("AIが参考を読み取り、今の間取りに反映しています…（1〜2分ほど）");
  try {
    const d = await callAI({ action: "apply", images: AI.ref.map((x) => x.b64), note: AI.refNote, current: compact(), site: siteInfo() });
    unbusy(); applyResult(d.plan);
  } catch (e) { unbusy(); toast(e.message, "ng"); }
}
function applyResult(ai, opt = {}) {
  if (!ai.ok && !(ai.rooms || []).length) return toast("作れませんでした。" + (ai.summary || ""), "ng");
  let snap = true;
  const build = () => {
    const tmp = planFromAI({ ...ai, openings: [] }, P, { snap, rel: false });
    const conv = { x: (v) => r3(+v / 1000), y: (v) => r3(+v / 1000) };
    withPlan(tmp, () => { for (const o of ai.openings || []) { const fi = flIdx(o.floor); const it = openFromAI(o, conv); const keep = cur; cur = fi; snapOpening(it, { x: it.x, y: it.y }); cur = keep; tmp.floors[fi]?.open.push(it); } });
    return tmp;
  };
  let fiv = cur;
  const render = () => {
    const np = build(); const a = stats(P), b = stats(np), La = limitState(b);
    const row = (n, x, y, u = "", d = 1) => `<tr><td>${n}</td><td>${fmt(x, d)}${u}</td><td><b>${fmt(y, d)}${u}</b></td><td>${y - x >= 0 ? "+" : ""}${fmt(y - x, d)}</td></tr>`;
    const pr = +P.site.tsubo || 0;
    const box = modal(opt.title || "今の間取りに反映した案", `
      <div class="seg" style="margin-bottom:8px;display:inline-flex">${fvSeg(np, fiv)}</div>
      <div class="minis"><figure>${miniSVG(P, fiv)}<figcaption>いまの案</figcaption></figure><figure>${miniSVG(np, fiv)}<figcaption>${opt.onlyNew ? "AIの案" : "反映後"}</figcaption></figure></div>
      ${La.ng ? `<div class="ck ng"><div class="ic">✕</div><div><b>反映後の案は${La.ngY ? "容積率" : "建蔽率"}がオーバーします</b><p>保存したあとで部屋を小さくしてください。</p></div></div>` : ""}
      <table class="t"><tr><th></th><th>いま</th><th>${opt.onlyNew ? "AIの案" : "反映後"}</th><th>差</th></tr>
        ${row("延床面積", a.total, b.total, "㎡", 2)}${row("坪", a.tsubo, b.tsubo, "坪", 2)}${row("建蔽率", a.kr, b.kr, "%")}${row("容積率", a.yr, b.yr, "%")}${pr ? row("本体価格の目安", a.tsubo * pr, b.tsubo * pr, "万", 0) : ""}</table>
      <p>${esc(ai.summary || "")}</p>
      ${ai.changes?.length ? `<b>変えたところ</b><ul class="tight">${ai.changes.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>` : ""}
      ${ai.cautions?.length ? `<b>注意点</b><ul class="tight">${ai.cautions.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>` : ""}
      <label style="display:flex;gap:8px;align-items:center;margin-top:8px"><input type="checkbox" id="snapCk" ${snap ? "checked" : ""}> 910mmのマス目にそろえる</label>`,
      opt.onlyNew ? [["new", "新しい案として保存", "pri"]] : [["new", "新しい案として保存（おすすめ）", "pri"], ["over", "今の案に上書き", ""]], (act) => {
        if (act === "new") { const p2 = build(); p2.id = uid(); p2.name = opt.name || `${P.name}＋参考`; p2.updated = Date.now(); p2.review = null; DB.plans.push(p2); setPlan(p2.id); markDirty(p2.id); toast("新しい案として保存しました。「敷地・案」で見比べられます"); setView("plan"); }
        if (act === "over") { commit(); P.floors = build().floors; changed(); toast("上書きしました（↶で元に戻せます）"); setView("plan"); }
      });
    $$("[data-fv]", box).forEach((x) => x.onclick = () => { fiv = +x.dataset.fv; closeModal(); render(); });
    $("#snapCk", box).onchange = (e) => { snap = e.target.checked; closeModal(); render(); };
  };
  render();
}
async function doReview() {
  P.family = $("#famNote")?.value ?? P.family; touch();
  busy("AIが間取りをチェックしています…（30秒ほど）");
  try {
    const s = stats();
    const local = runChecks().filter((c) => c.lv !== "ok").map((c) => c.title);
    const d = await callAI({ action: "review", family: P.family, plan: { ...compact(), site: siteInfo(), stats: { total_m2: +s.total.toFixed(2), tsubo: +s.tsubo.toFixed(2) }, app_checks: local } });
    P.review = { at: Date.now(), data: d.review, ver: P.updated }; touch(); unbusy(); renderAI();
    setTimeout(() => $("#aiReview")?.scrollIntoView({ behavior: "smooth" }), 50);
  } catch (e) { unbusy(); toast(e.message, "ng"); }
}



// ───────── 未配置トレイ（持ち物のうち、まだ新居に置いていないもの） ─────────
const SORTS = ["持っていく", "買う", "売る", "捨てる", "未定"];
const SORT_CLS = { "持っていく": "keep", "買う": "buy", "売る": "sell", "捨てる": "toss", "未定": "" };
const invIcon = (it) => it.photo ? `<img src="${it.photo}" alt="">` : iconSvg(iconOf(it.kind));
const cm = (m) => Math.round((m || 0) * 100);
function unplaced() {
  return Object.values(INV).filter((it) => !["売る", "捨てる"].includes(it.sort) && !placedIn(P, it.id)).sort((a, b) => (b.updated || 0) - (a.updated || 0));
}
function renderTray() {
  const list = unplaced(); const box = $("#s-tray"); if (!box) return;
  $("#trayN").textContent = list.length ? ` ${list.length}` : "";
  box.innerHTML = `<div class="tray">
    <button class="tcard add" id="trayAdd"><span class="ic">＋</span><span><b>持ち物を追加</b><small>写真・サイズを登録</small></span></button>
    ${list.map((it) => `<button class="tcard" data-inv="${it.id}"><span class="ic">${invIcon(it)}</span><span><b>${esc(it.name || "名前なし")}</b><small>${cm(it.w)} × ${cm(it.d)}</small></span></button>`).join("")}
  </div>
  <p class="hint">${list.length ? "カードを上に引っぱって間取りに置けます（タップすると真ん中に置きます）。" : "未配置の持ち物はありません。「持ち物」タブで今の家具を登録すると、ここから置けます。"}</p>`;
  $("#trayAdd").onclick = () => openEditor({ isNew: true, place: true });
  $$(".tcard[data-inv]", box).forEach(trayDrag);
}
function trayDrag(card) {
  let st = null, ghost = null;
  card.addEventListener("pointerdown", (e) => { st = { x: e.clientX, y: e.clientY, id: e.pointerId }; });
  card.addEventListener("pointermove", (e) => {
    if (!st || e.pointerId !== st.id) return;
    const dx = e.clientX - st.x, dy = e.clientY - st.y;
    if (!ghost && (dy < -12 && Math.abs(dy) > Math.abs(dx))) {
      try { card.setPointerCapture(e.pointerId); } catch (_) { /* */ }
      ghost = document.createElement("div"); ghost.className = "ghostdrag"; ghost.textContent = card.querySelector("b").textContent; document.body.appendChild(ghost);
    }
    if (ghost) { ghost.style.left = e.clientX + "px"; ghost.style.top = e.clientY + "px"; e.preventDefault(); }
  });
  const end = (e) => {
    if (!st) return;
    const moved = Math.hypot(e.clientX - st.x, e.clientY - st.y) > 8;
    if (ghost) {
      ghost.remove(); ghost = null;
      const r = svg.getBoundingClientRect();
      if (e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom) placeInv(card.dataset.inv, wpt(e));
    } else if (!moved && e.type === "pointerup") placeInv(card.dataset.inv);
    st = null;
  };
  card.addEventListener("pointerup", end); card.addEventListener("pointercancel", () => { ghost?.remove(); ghost = null; st = null; });
}

// ───────── 家具を編集（持ち物の登録・編集） ─────────
// opt: { inv: 持ち物id } / { place: 置いた家具のid } / { isNew: true, place: true（作ったら置く） }
function openEditor(opt = {}) {
  let placed = null, it;
  if (opt.place && typeof opt.place === "string") {
    placed = F().furn.find((x) => x.id === opt.place); if (!placed) return;
    if (placed.inv && INV[placed.inv]) it = { ...INV[placed.inv] };
    else { const d = fdim(placed); it = { id: null, kind: FURN[placed.kind] ? placed.kind : "other", name: d.n, w: d.w, d: d.d, h: d.h, sort: "持っていく", owner: "共有", memo: "", photo: "", model: String(placed.kind).startsWith("custom:") ? placed.kind.slice(7) : undefined }; }
  } else if (opt.inv) it = { ...INV[opt.inv] };
  else it = { id: null, kind: "sofa3", name: "", w: FURN.sofa3.w, d: FURN.sofa3.d, h: FURN.sofa3.h, sort: "持っていく", owner: "共有", memo: "", photo: "" };
  if (!it) return;
  let touchedSize = !!it.id || !!placed;
  const m = document.createElement("div"); m.className = "modal";
  const where = it.id ? placedIn(P, it.id) : placed ? { fi: cur } : null;
  const draw = () => {
    m.innerHTML = `<div class="box"><div class="mh"><button class="l" data-x>キャンセル</button><span class="ttl">${it.id || placed ? "家具を編集" : "家具を追加"}</span><button class="sv" data-save>保存</button></div><div class="mb form">
      <div class="photo">${it.photo ? `<img src="${it.photo}" alt="">` : ""}
        <div class="pb"><label><input type="file" accept="image/*" capture="environment" data-ph>📷 撮影</label><label><input type="file" accept="image/*" data-ph>🖼 写真を選ぶ</label></div>
        ${it.photo ? `<div style="margin-top:10px"><button class="btn pri" data-ai>📐 AIで大きさと形を読み取って3Dにする</button></div><div class="sub" style="margin-top:6px">${it.model && CUSTOM[it.model] ? "✓ 3Dの形を作成済み" : "3Dでは写真が家具の正面に貼られます"}</div>` : `<div class="sub" style="margin-top:8px">商品ページのスクショでもOK。写真から大きさと形をAIが読み取れます</div>`}
      </div>
      <div class="fsec" style="background:none;padding:0"><h5>種類</h5><div class="typechips">${TYPES.map(([k, n, ic]) => `<button data-ty="${k}" class="${it.kind === k ? "on" : ""}">${iconSvg(ic)}${n}</button>`).join("")}</div></div>
      <div class="row"><input data-f="name" placeholder="名前（例：冷蔵庫）" value="${esc(it.name)}"></div>
      <h5 style="margin:0 0 6px;font-size:12px;color:var(--mu);display:flex">サイズ<span style="margin-left:auto">cm</span></h5>
      <div class="sizes" style="margin-bottom:14px">${[["w", "幅"], ["d", "奥行"], ["h", "高さ"]].map(([k, n]) => `<label><span>⬡ ${n}</span><input type="number" inputmode="numeric" data-sz="${k}" value="${cm(it[k])}"></label>`).join("")}</div>
      <h5 style="margin:0 0 6px;font-size:12px;color:var(--mu)">仕分け</h5>
      <div class="segw" style="margin-bottom:14px">${SORTS.map((x) => `<button data-so="${x}" class="${it.sort === x ? "on" : ""}">${x}</button>`).join("")}</div>
      <h5 style="margin:0 0 6px;font-size:12px;color:var(--mu)">持ち主</h5>
      <div class="owners" style="margin-bottom:14px">${DB.owners.map((x) => `<button data-ow="${esc(x)}" class="${it.owner === x ? "on" : ""}">${esc(x)}</button>`).join("")}<button class="add" data-owadd>＋ 追加</button></div>
      <div class="row"><textarea data-f="memo" placeholder="メモ（買う予定の店・型番・置きたい場所など）">${esc(it.memo || "")}</textarea></div>
      ${it.id ? (where ? `<button class="btn big" data-unplace style="margin-bottom:10px">新居から外す（持ち物には残す）</button>` : `<button class="btn big pri" data-placebtn style="margin-bottom:10px">新居に置く</button>`) : ""}
      ${it.id ? `<button class="btn redbig" data-del>この家具を削除</button>` : ""}
    </div></div>`;
    bind();
  };
  const readForm = () => {
    it.name = $("[data-f=name]", m).value.trim(); it.memo = $("[data-f=memo]", m).value;
    $$("[data-sz]", m).forEach((x) => { const v = +x.value; if (v > 0) it[x.dataset.sz] = r3(v / 100); });
  };
  const bind = () => {
    $("[data-x]", m).onclick = () => m.remove();
    m.addEventListener("click", (e) => { if (e.target === m) m.remove(); });
    $$("[data-ty]", m).forEach((b) => b.onclick = () => {
      readForm(); const k = b.dataset.ty; const prevN = FURN[it.kind]?.n; it.kind = k;
      if (!it.name || it.name === prevN || TYPES.some((t) => t[1] === it.name)) it.name = TYPES.find((t) => t[0] === k)[1];
      if (!touchedSize) { it.w = FURN[k].w; it.d = FURN[k].d; it.h = FURN[k].h; }
      draw();
    });
    $$("[data-sz]", m).forEach((x) => x.oninput = () => { touchedSize = true; });
    $$("[data-so]", m).forEach((b) => b.onclick = () => { readForm(); it.sort = b.dataset.so; draw(); });
    $$("[data-ow]", m).forEach((b) => b.onclick = () => { readForm(); it.owner = b.dataset.ow; draw(); });
    $("[data-owadd]", m).onclick = () => { readForm(); const n = prompt("持ち主の名前"); if (n && n.trim()) { DB.owners.push(n.trim().slice(0, 12)); it.owner = n.trim().slice(0, 12); saveDB(); pushMeta(); draw(); } };
    $$("[data-ph]", m).forEach((inp) => inp.onchange = async (e) => {
      const f = e.target.files[0]; if (!f) return; readForm();
      try { it.photo = "data:image/jpeg;base64," + await imgToJpeg(f, 640, 0.78); it._b64 = await imgToJpeg(f, 1280, 0.85); } catch (err) { toast(err.message, "ng"); }
      draw();
    });
    const ai = $("[data-ai]", m); if (ai) ai.onclick = async () => {
      readForm();
      busy("AIが家具の大きさと形を読み取っています…（20〜40秒）");
      try {
        const b64 = it._b64 || it.photo.split(",")[1];
        const d = await callAI({ action: "furniture", images: [b64], note: [it.name, it.memo].filter(Boolean).join(" ") });
        const mm3 = d.model3d; const mid = it.model || uid();
        const def = { name: String(mm3.name || it.name || "家具").slice(0, 30), category: mm3.category || "その他", w: r3(+mm3.w / 1000), d: r3(+mm3.d / 1000), h: r3(+mm3.h / 1000), parts: mm3.parts, thumb: it.photo, notes: mm3.notes || "", basis: mm3.size_basis || "", updated: Date.now() };
        DB.lib[mid] = def; CUSTOM[mid] = def; pushFurn(mid);
        it.model = mid; it.w = def.w; it.d = def.d; it.h = def.h; touchedSize = true;
        if (!it.name) it.name = def.name;
        unbusy(); toast(`大きさ：${cm(def.w)}×${cm(def.d)}×${cm(def.h)}cm（${def.basis || "写真から推定"}）`); draw();
      } catch (err) { unbusy(); toast(err.message, "ng"); }
    };
    $("[data-save]", m).onclick = () => {
      readForm(); delete it._b64;
      if (!it.name) it.name = TYPES.find((t) => t[0] === it.kind)?.[1] || "家具";
      it.updated = Date.now();
      if (!it.id) it.id = uid();
      DB.inv[it.id] = { ...it }; INV[it.id] = DB.inv[it.id]; saveDB(); pushInv(it.id);
      if (placed) { commit(); placed.inv = it.id; placed.kind = it.kind; delete placed.w; delete placed.d; delete placed.h; delete placed.name; changed(); }
      else if (opt.isNew && opt.place) placeInv(it.id);
      else changed(false);
      m.remove(); if (view === "items") renderItems(); renderTray();
    };
    const up = $("[data-unplace]", m); if (up) up.onclick = () => {
      commit(); for (const f of P.floors) f.furn = f.furn.filter((x) => x.inv !== it.id); sel = null; changed(); m.remove(); toast("新居から外しました");
    };
    const pb = $("[data-placebtn]", m); if (pb) pb.onclick = () => { m.remove(); placeInv(it.id); };
    const del = $("[data-del]", m); if (del) del.onclick = () => {
      if (!confirm(`「${it.name}」を持ち物から削除しますか？（どの案からも外れます）`)) return;
      commit(); for (const p of DB.plans) for (const f of p.floors) f.furn = f.furn.filter((x) => x.inv !== it.id);
      delete DB.inv[it.id]; delete INV[it.id]; invDeleted.add(it.id); saveDB(); pushInv(it.id); sel = null; changed(); m.remove(); if (view === "items") renderItems();
    };
  };
  document.body.appendChild(m); draw();
}

// ───────── 持ち物 ─────────
let invFilter = "すべて", ownFilter = "";
function renderItems() {
  const all = Object.values(INV).sort((a, b) => (b.updated || 0) - (a.updated || 0));
  const list = all.filter((it) => (invFilter === "すべて" || it.sort === invFilter) && (!ownFilter || it.owner === ownFilter));
  const cnt = (s2) => all.filter((x) => x.sort === s2).length;
  $("#items").innerHTML = `
    <h1 class="pg">持ち物<small>${all.length}</small></h1>
    <div class="btns" style="margin:0 0 12px"><button class="btn pri" id="invAdd">＋ 持ち物を追加</button><button class="btn" id="invPhoto">📷 写真からAIで登録</button></div>
    <div class="filt">${["すべて", ...SORTS].map((x) => `<button class="tb ${invFilter === x ? "on" : ""}" data-if="${x}">${x}${x === "すべて" ? "" : ` ${cnt(x)}`}</button>`).join("")}</div>
    <div class="filt">${["", ...DB.owners].map((x) => `<button class="tb ${ownFilter === x ? "on" : ""}" data-of="${esc(x)}">${x ? esc(x) : "持ち主すべて"}</button>`).join("")}</div>
    ${list.length ? `<div class="invgrid">${list.map((it) => { const pl = placedIn(P, it.id); return `<button class="inv" data-inv="${it.id}"><div class="ph">${invIcon(it)}</div><b>${esc(it.name || "名前なし")}</b><small>${cm(it.w)} × ${cm(it.d)} × ${cm(it.h)} cm</small><div><span class="tag ${SORT_CLS[it.sort] || ""}">${esc(it.sort)}</span> <span class="tag">${esc(it.owner || "")}</span> ${pl ? `<span class="tag placed">${pl.fi + 1}Fに配置</span>` : ""}</div></button>`; }).join("")}</div>`
      : `<div class="card"><p class="hint">まだ持ち物がありません。今の家の家具（冷蔵庫・ソファ・ベッドなど）を登録すると、新居に置いてサイズが合うか確かめられます。「持っていく／買う／売る／捨てる」で引っ越しの仕分けもできます。</p></div>`}
    <p class="hint" style="margin-top:12px">持ち物はすべての案で共通です。家族のアカウントとも共有されます。</p>`;
  $("#invAdd").onclick = () => openEditor({ isNew: true });
  $("#invPhoto").onclick = () => makeFurnFlow();
  $$("[data-if]").forEach((b) => b.onclick = () => { invFilter = b.dataset.if; renderItems(); });
  $$("[data-of]").forEach((b) => b.onclick = () => { ownFilter = b.dataset.of; renderItems(); });
  $$(".inv[data-inv]").forEach((b) => b.onclick = () => openEditor({ inv: b.dataset.inv }));
}

// ───────── 案の切り替え・物件を追加 ─────────
function openPlanSheet() {
  const all = DB.plans.slice().sort((a, b) => (b.updated || 0) - (a.updated || 0));
  const m = document.createElement("div"); m.className = "modal";
  m.innerHTML = `<div class="box"><div class="mh"><span>案を選ぶ</span><button class="x" data-x>閉じる</button></div><div class="mb">
    <div class="list">${all.map((p) => `<div class="li prow ${p.id === P.id ? "cur" : ""}"><button class="pmain" data-pid="${p.id}"><span class="lic">${p.id === P.id ? "●" : "🏠"}</span><span><b>${esc(p.name)}</b><small>延床 ${fmt(stats(p).total, 1)}㎡・${fmt(stats(p).tsubo, 1)}坪・${p.floors.length}階</small></span></button><span class="pact"><button data-pa="dup" data-id="${p.id}">複製</button><button data-pa="ren" data-id="${p.id}">名前</button><button data-pa="del" data-id="${p.id}" class="ng">削除</button></span></div>`).join("")}</div>
    ${all.length > 1 ? `<button class="btn" id="cmpBtn" style="margin-top:8px">📊 案を比べる</button>` : ""}
    <h5 style="margin:18px 4px 8px;font-size:13px">新しい案を追加</h5>
    <div class="list">
      <label class="li" style="display:flex;align-items:center;gap:12px;padding:14px;cursor:pointer;border-bottom:1px solid #f0eff5"><input type="file" accept="image/*" capture="environment" class="hidden" data-rd><span class="lic y">📷</span><span><b>間取り図を撮る</b><small>紙の図面を撮影。AIが部屋・窓・ドアを読み取ります</small></span><span class="chev">›</span></label>
      <label class="li" style="display:flex;align-items:center;gap:12px;padding:14px;cursor:pointer;border-bottom:1px solid #f0eff5"><input type="file" accept="image/*" multiple class="hidden" data-rd><span class="lic">🖼</span><span><b>写真から選ぶ</b><small>ハウスメーカーの図面やInstagramのスクリーンショットなど</small></span><span class="chev">›</span></label>
      <label class="li" style="display:flex;align-items:center;gap:12px;padding:14px;cursor:pointer;border-bottom:1px solid #f0eff5"><input type="file" accept="application/pdf,image/*" multiple class="hidden" data-rd><span class="lic">📄</span><span><b>ファイルから選ぶ</b><small>PDF や画像ファイル</small></span><span class="chev">›</span></label>
      <button class="li" data-new="ai"><span class="lic">✨</span><span><b>要望からAIでつくる</b><small>家族構成や広さを書くと、敷地に合う案を作ります</small></span><span class="chev">›</span></button>
      <button class="li" data-new="empty"><span class="lic">＋</span><span><b>空の案</b><small>同じ土地で、部屋を自分で置いていく</small></span><span class="chev">›</span></button>
      <button class="li" data-new="sample"><span class="lic">📐</span><span><b>サンプルから</b><small>4LDK 総二階のサンプルを元にする</small></span><span class="chev">›</span></button>
    </div>
  </div></div>`;
  document.body.appendChild(m);
  const close = () => m.remove();
  $("[data-x]", m).onclick = close; m.addEventListener("click", (e) => { if (e.target === m) close(); });
  $$("[data-pid]", m).forEach((b) => b.onclick = () => { close(); setPlan(b.dataset.pid); setView(lastMode); });
  $$("[data-rd]", m).forEach((inp) => inp.onchange = async (e) => {
    const files = [...e.target.files]; if (!files.length) return; close();
    busy("画像を準備中…");
    try { AI.read = await prepFiles(files, (t) => busyMsg(t)); } catch (err) { unbusy(); toast(err.message, "ng"); return; }
    unbusy();
    if (!session) { toast("AIで読み取るにはログインが必要です。下絵として敷くこともできます", "ng"); setView("ai"); return; }
    doRead();
  });
  $$("[data-new]", m).forEach((b) => b.onclick = () => {
    close(); const k = b.dataset.new;
    if (k === "ai") { setView("ai"); setTimeout(() => $("#genNote")?.scrollIntoView({ behavior: "smooth", block: "center" }), 80); }
    if (k === "empty") { const p = emptyPlan(P.site); p.name = `新しい案 ${DB.plans.length + 1}`; DB.plans.push(p); setPlan(p.id); markDirty(p.id); setView("plan"); }
    if (k === "sample") { const p = samplePlan(); p.site = JSON.parse(JSON.stringify(P.site)); DB.plans.push(p); setPlan(p.id); markDirty(p.id); setView("plan"); }
  });
  $$("[data-pa]", m).forEach((b) => b.onclick = () => { close(); planAction(b.dataset.pa, b.dataset.id, true); });
  if ($("#cmpBtn", m)) $("#cmpBtn", m).onclick = () => { close(); comparePlans(); };
}
function comparePlans() {
  const all = DB.plans.slice().sort((a, b) => (b.updated || 0) - (a.updated || 0));
  const rows = all.map((p) => { const x = stats(p), L = limitState(x); const pr = +(p.site.makers || []).find((m2) => +m2.price)?.price || +p.site.tsubo || 0; const lc = landCosts(p.site); const body = x.tsubo * pr * (1 + (+p.site.extraPct || 0) / 100); return `<tr><td>${p.id === P.id ? "● " : ""}${esc(p.name)}</td><td>${p.floors.length}</td><td>${fmt(x.total, 1)}</td><td>${fmt(x.tsubo, 1)}</td><td style="color:${L.ngB ? "var(--ng)" : ""}">${fmt(x.kr)}%</td><td style="color:${L.ngY ? "var(--ng)" : ""}">${fmt(x.yr)}%</td><td>${pr ? fmt(body, 0) + "万" : "—"}</td><td>${lc.sum ? fmt(lc.sum + body, 0) + "万" : "—"}</td><td>${runChecks(p).filter((c) => c.lv === "ng" || c.lv === "warn").length}</td></tr>`; }).join("");
  modal("案を比べる", `<div style="overflow-x:auto"><table class="t"><tr><th>案</th><th>階</th><th>延床㎡</th><th>坪</th><th>建蔽率</th><th>容積率</th><th>建物</th><th>土地込み</th><th>要確認</th></tr>${rows}</table></div><p class="hint">建物は坪単価×延床に付帯工事・諸費用を足した目安です。</p>`);
}

// ───────── 土地の情報 ─────────
const LAND_OPT = {
  chimoku: ["", "宅地", "田", "畑", "山林", "雑種地", "その他"],
  shape: ["", "整形地（四角）", "旗竿地", "不整形地", "傾斜地・高低差あり"],
  roadType: ["公道", "私道", "42条2項道路", "位置指定道路", "その他・不明"],
  fire: ["なし", "法22条区域", "準防火地域", "防火地域"],
  koudo: ["なし", "第1種高度地区", "第2種高度地区", "第3種高度地区", "その他"],
  water: ["", "引込済", "前面道路まで（引込工事が必要）", "なし・不明"],
  sewer: ["", "公共下水", "浄化槽", "不明"],
  gas: ["", "都市ガス", "プロパン", "オール電化にする", "不明"],
  ground: ["", "良い", "普通", "弱い（改良が必要そう）", "不明（調査前）"],
};
const LOW_ZONES = ["第一種低層住居専用地域", "第二種低層住居専用地域", "田園住居地域"];
const MID_ZONES = ["第一種中高層住居専用地域", "第二種中高層住居専用地域"];
// 2項道路のセットバック（道路の中心から2m）
function roadSetback(st) { return st.roadType === "42条2項道路" && +st.road > 0 && +st.road < 4 ? (4 - +st.road) / 2 : 0; }
// 土地まわりの費用
function landCosts(st) {
  const price = +st.price || 0;
  const fee = price * ((+st.landFeePct || 0) / 100);
  const ground = +st.groundCost || 0, infra = +st.infraCost || 0, ext = +st.extCost || 0;
  return { price, fee, ground, infra, ext, sum: price + fee + ground + infra + ext };
}
// 建物の高さ（屋根を除いた軒の高さ・おおよそ）
const eaveH = (fi) => BASE + fi * FH + SLAB + CEIL + 0.25;
function heightChecks(p, s, add) {
  const st = p.site;
  const used = p.floors.map((f) => f.rooms.filter((r) => isBuild(r) && !isOut(r)));
  let top = used.length - 1; while (top > 0 && !used[top].length) top--;
  if (!used[top]?.length) return;
  const nF = top + 1, H = eaveH(top), Hr = H + 1.6;
  const zone = st.zone || "";
  // 絶対高さ
  const absH = +st.absH || (LOW_ZONES.includes(zone) ? 10 : 0);
  if (absH) {
    if (H > absH) add("ng", `建物の高さが制限を超えそう（軒 約${fmt(H, 1)}m / 上限 ${absH}m）`, `${zone || "この地域"}は高さ${absH}mまで。${nF}階建てなら階高を下げるか、階数を減らす必要があります。`);
    else if (Hr > absH) add("warn", `屋根を含めると高さ制限を超えるかも（約${fmt(Hr, 1)}m / 上限 ${absH}m）`, "勾配の緩い屋根や片流れ屋根にすると収まることがあります。屋根の形を担当者と相談してください。");
    else add("ok", `高さ 約${fmt(Hr, 1)}m（上限 ${absH}m）`, "屋根の頂上まで入れたおおよその高さです。");
  }
  // 北側斜線・高度地区（北の境界からの距離で高さが決まる）
  const [sx, sy] = southVec(st.roadDir); const nx = -sx, ny = -sy;
  const distN = (x, y) => {
    if (ny < -0.5) return y; if (ny > 0.5) return st.d - y + (+st.road || 0);
    if (nx > 0.5) return st.w - x; return x;
  };
  const rules = [];
  if (LOW_ZONES.includes(zone)) rules.push({ n: "北側斜線", f: (d) => 5 + 1.25 * d });
  if (MID_ZONES.includes(zone)) rules.push({ n: "北側斜線", f: (d) => 10 + 1.25 * d });
  if (st.koudo === "第1種高度地区") rules.push({ n: "第1種高度地区", f: (d) => 5 + 0.6 * d });
  if (st.koudo === "第2種高度地区") rules.push({ n: "第2種高度地区", f: (d) => (d <= 8 ? 5 + 1.25 * d : 15 + 0.6 * (d - 8)) });
  if (st.koudo === "第3種高度地区") rules.push({ n: "第3種高度地区", f: (d) => (d <= 8 ? 10 + 1.25 * d : 20 + 0.6 * (d - 8)) });
  for (const rule of rules) {
    let worst = null;
    used.forEach((rooms, fi) => {
      if (!rooms.length) return;
      const h = eaveH(fi);
      for (const r of rooms) for (const [x, y] of [[r.x, r.y], [r.x + r.w, r.y], [r.x, r.y + r.h], [r.x + r.w, r.y + r.h]]) {
        const d = Math.max(0, distN(x, y)), lim = rule.f(d), over = h - lim;
        if (!worst || over > worst.over) worst = { over, fi, d, lim, h, r };
      }
    });
    if (!worst) continue;
    const w = worst, go = { fi: w.fi, t: "room", id: w.r.id };
    if (w.over > 0) add("ng", `${rule.n}にかかりそう：${w.fi + 1}F「${w.r.name}」の北側`, `北の境界から${fmt(w.d, 2)}mの所は高さ${fmt(w.lim, 1)}mまで。外壁の高さは約${fmt(w.h, 1)}mで、${fmt(w.over, 2)}m超えています。北側を${fmt(w.over / (rule.n === "第1種高度地区" ? 0.6 : 1.25), 2)}mほど下げるか、北側の屋根を斜めに削る（片流れ・屋根勾配）などが必要です。`, go);
    else if (w.over > -0.6) add("warn", `${rule.n}に近い：${w.fi + 1}F「${w.r.name}」の北側`, `外壁 約${fmt(w.h, 1)}m / 上限 ${fmt(w.lim, 1)}m。屋根の形によっては当たるので、担当者に斜線の図を出してもらいましょう。`, go);
    else add("ok", `${rule.n}は大丈夫そう`, `いちばん厳しい所でも ${fmt(-w.over, 1)}m の余裕があります（屋根の形は含まないおおよその計算）。`);
  }
  // 道路斜線（住居系 1.25、後退すると緩和）
  const rd = +st.road || 0;
  if (rd > 0) {
    const coef = +st.coef === 0.6 ? 1.5 : 1.25; let worst = null;
    used.forEach((rooms, fi) => { const h = eaveH(fi); for (const r of rooms) { const back = Math.max(0, st.d - (r.y + r.h) - roadSetback(st)); const lim = coef * (Math.max(rd, roadSetback(st) ? 4 : rd) + back * 2); const over = h - lim; if (!worst || over > worst.over) worst = { over, fi, back, lim, h, r }; } });
    if (worst && worst.over > 0) add("ng", `道路斜線にかかりそう：${worst.fi + 1}F「${worst.r.name}」`, `道路から${fmt(worst.back, 2)}m下がった所の上限は約${fmt(worst.lim, 1)}m、外壁は約${fmt(worst.h, 1)}m。上の階を道路から離すと緩和されます。`, { fi: worst.fi, t: "room", id: worst.r.id });
  }
  // 3階建て・防火
  if (nF >= 3) {
    add("info", "3階建ては構造計算が必要", "木造3階建ては「許容応力度計算」が必須で、設計費・構造材が増えます。階段・ホールで床面積も取られるので、同じ延床でも2階建てより割高になりがちです。");
    if (st.fire === "防火地域") add("ng", "防火地域で3階建て", "防火地域で3階建て（または100㎡超）は耐火建築物が必要です。木造でも可能ですがコストが大きく上がります。");
    else if (st.fire === "準防火地域") add("warn", "準防火地域で3階建て", "準耐火建築物などの基準を満たす必要があり、窓（防火サッシ）・外壁・軒裏の費用が上がります。");
  }
  if (st.fire === "防火地域" && nF < 3) add("warn", "防火地域", "延床100㎡を超えると耐火建築物が必要です。100㎡以下でも準耐火の基準がかかります。");
  if (st.fire === "準防火地域" && nF < 3) add("info", "準防火地域", "道路や隣地に近い窓は防火サッシ（網入りガラスなど）が必要で、1か所あたり数万〜十数万円上がります。");
}
function landChecks(p, s, add) {
  const st = p.site;
  for (const x of s.reliefs) {
    if (x.a > x.lim + 1e-6) add("info", `${x.t}が緩和の上限を超えています`, `${x.t}は延床の${x.t === "宅配ボックス" ? "1/100" : "1/50"}（${fmt(x.lim, 2)}㎡）まで容積率に数えません。超えた${fmt(x.a - x.lim, 2)}㎡は数えます。`);
    else add("ok", `${x.t} ${fmt(x.a, 2)}㎡を容積率から除外`, x.t === "備蓄倉庫" ? "「専ら防災のための備蓄倉庫」である必要があります。普段使いの収納と兼ねると認められないことがあるので、確認申請の前に担当者に確認してください。" : "設備を置くための部分だけが対象です。");
  }
  p.floors.forEach((f, fi) => {
    const lofts = f.rooms.filter((r) => r.type === "小屋裏収納"); if (!lofts.length) return;
    const la = lofts.reduce((a, r) => a + r.w * r.h, 0), base = s.fa[fi] || 0;
    if (base && la >= base / 2) add("warn", `${fi + 1}F 小屋裏収納が ${fmt(la, 2)}㎡（直下の階の1/2以上）`, `床面積に数えないためには、直下の階の床面積の1/2未満（${fmt(base / 2, 2)}㎡未満）、天井高さ1.4m以下などの条件があります。自治体によって基準が違うので確認してください。`);
    else add("ok", `${fi + 1}F 小屋裏収納 ${fmt(la, 2)}㎡は延床に数えていません`, "天井高さ1.4m以下・直下の階の1/2未満が目安です。固定階段にできるかは自治体によって違います。");
  });
  if (st.corner && !(+st.cornerCut > 0)) add("info", "角地の隅切り", "角地では、道路の角を三角形に空ける「隅切り」が条例で求められることがあります。隅切りの部分を敷地面積に含めるかどうかも自治体によって違います。わかったら「土地」タブに入れてください。");
  const sb = roadSetback(st);
  if (sb) add("warn", `2項道路のセットバック ${fmt(sb, 2)}m`, `道路の中心から2mまで下がる必要があり、敷地のうち約${fmt(sb * st.w, 2)}㎡が使えません（建蔽率・容積率の計算からも引いています）。`);
  if (st.frontage !== "" && st.frontage != null && +st.frontage < 2) add("ng", `接道が ${st.frontage}m（2m未満）`, "建築基準法では道路に2m以上接していないと家を建てられません（再建築不可）。必ず確認してください。");
  if (st.roadType === "私道") add("info", "前面道路が私道", "水道・ガスの引込み工事に、私道の持ち主の承諾（掘削承諾）が必要なことがあります。持分があるかも確認しましょう。");
  if (Math.abs(+st.diff || 0) >= 0.5) add("warn", `道路との高低差 ${fmt(+st.diff, 2)}m`, "階段・スロープ・擁壁・土留めの費用がかかります（数十万〜数百万円）。車庫の作り方にも影響します。");
  if (/弱い/.test(st.ground || "")) add("warn", "地盤が弱そう", `地盤改良は 50〜200万円ほどかかることがあります。${+st.groundCost ? `いまは ${st.groundCost}万円 で見込んでいます。` : "「土地の情報」で見込み額を入れておくと総額に入ります。"}`);
  if (/引込工事/.test(st.water || "")) add("info", "水道の引込みが必要", `前面道路から敷地への引込みは 50〜100万円ほどが目安です。${+st.infraCost ? "" : "見込み額を入れておきましょう。"}`);
  if (st.sewer === "浄化槽") add("info", "下水が浄化槽", "浄化槽の設置（約80〜120万円）と、毎年の点検・清掃費がかかります。");
  if (st.chimoku && !/宅地/.test(st.chimoku)) add("warn", `地目が「${st.chimoku}」`, "宅地以外は地目変更や、農地なら農地転用の手続きが必要なことがあります。");
  if (/旗竿/.test(st.shape || "")) add("info", "旗竿地", "竿の部分（通路）は車の出し入れ・工事車両の大きさに注意。日当たりは周りの建物しだいなので、時間を変えて現地を見ておきましょう。");
  if (st.hazard) add("info", "ハザード情報", st.hazard);
}

function openLand() { setView("land"); }
function renderLand() {
  const st = P.site;
  st.photos ||= [];
  const sel = (k) => `<select data-l="${k}">${LAND_OPT[k].map((v) => `<option ${v === (st[k] ?? "") ? "selected" : ""} value="${esc(v)}">${v || "—"}</option>`).join("")}</select>`;
  const num = (k, lab, ph = "", step = "0.01") => `<div><label>${lab}</label><input type="number" inputmode="decimal" step="${step}" data-l="${k}" value="${st[k] ?? ""}" placeholder="${ph}"></div>`;
  const txt = (k, lab, ph = "") => `<div><label>${lab}</label><input data-l="${k}" value="${esc(st[k] ?? "")}" placeholder="${ph}"></div>`;
  const ai = st.landAI;
  const m = $("#land");
  m.innerHTML = `
    <div class="land">
    <div class="pagehd"><h2>土地${st.landName ? `「${esc(st.landName)}」` : ""}</h2><span class="sub">「${esc(P.name)}」の土地</span></div>
    <div class="ai-row">
      <label class="btn pri"><input type="file" accept="image/*" capture="environment" class="hidden" data-lr>📷 資料を撮って読む</label>
      <label class="btn"><input type="file" accept="image/*,application/pdf" multiple class="hidden" data-lr>📄 資料ファイル</label>
      <button class="btn" id="lAsk">🤖 注意点を聞く</button>
    </div>
    <p class="hint">販売図面・重要事項説明書・測量図・公図などを撮ると、AIが数字を読み取って下に入れます。</p>
    <div id="lCalc"></div>
    <div id="lAI">${ai ? landAIHtml(ai) : ""}</div>
    <div id="lCheck">${LC.html(st)}</div>
    <div class="form">
    <h4>基本</h4>
    <div class="row2">${txt("landName", "名前（呼び方）", "例：○○町の土地")}${num("price", "土地の価格（万円）", "例：2480", "1")}</div>
    <div class="row"><label>所在地・住所</label><div style="display:flex;gap:6px"><input data-l="address" value="${esc(st.address ?? "")}" placeholder="例：横浜市○○区○○町1-2" style="flex:1"><a class="btn" id="lMap" target="_blank" rel="noopener">地図</a></div></div>
    <div class="row2"><div><label>地目</label>${sel("chimoku")}</div><div><label>土地の形</label>${sel("shape")}</div></div>
    <h4>大きさ</h4>
    <div class="row2">${num("w", "間口・横（m）")}${num("d", "奥行・縦（m）")}</div>
    <div class="row2">${num("area", "敷地面積（登記・実測 ㎡）", "空欄なら 間口×奥行")}${num("diff", "道路との高低差（m）", "高い＋ / 低い−", "0.1")}</div>
    <h4>道路</h4>
    <div class="row3">${num("road", "幅員（m）", "", "0.1")}<div><label>方角</label><select data-l="roadDir">${["南", "北", "東", "西"].map((d) => `<option ${d === st.roadDir ? "selected" : ""}>${d}</option>`).join("")}</select></div>${num("frontage", "接道の長さ（m）", "2m以上必要", "0.1")}</div>
    <div class="row2"><div><label>道路の種類</label>${sel("roadType")}</div><div><label>容積率の道路係数</label><select data-l="coef"><option value="0.4" ${+st.coef === 0.4 ? "selected" : ""}>4/10（住居系）</option><option value="0.6" ${+st.coef === 0.6 ? "selected" : ""}>6/10（その他）</option></select></div></div>
    <label class="cbx"><input type="checkbox" data-l="corner" ${st.corner ? "checked" : ""}> 角地（建蔽率 +10% の緩和あり）</label>
    <div class="row2">${num("cornerCut", "隅切りの面積（㎡）", "角地で敷地から除く分", "0.01")}<div><label>隅切りの扱い</label><select data-l="cornerCutMode"><option value="out" ${st.cornerCutMode !== "in" ? "selected" : ""}>敷地面積から除く</option><option value="in" ${st.cornerCutMode === "in" ? "selected" : ""}>敷地面積に含める</option></select></div></div>
    <h4>法律の決まり</h4>
    <div class="row"><label>用途地域（選ぶとよくある値が入ります）</label><select data-l="zone">${Object.keys(ZONES).map((z) => `<option ${z === st.zone ? "selected" : ""}>${z}</option>`).join("")}</select></div>
    <div class="row3">${num("kenpei", "建蔽率（%）", "", "1")}${num("youseki", "容積率（%）", "", "1")}${num("setback", "外壁後退（m）", "", "0.1")}</div>
    <label class="cbx"><input type="checkbox" data-l="fireproof" ${st.fireproof ? "checked" : ""}> 準耐火建築物（防火地域なら耐火建築物）にする → 準防火・防火地域なら建蔽率 +10%</label>
    <div class="row3"><div><label>防火</label>${sel("fire")}</div><div><label>高度地区</label>${sel("koudo")}</div>${num("absH", "絶対高さ（m）", LOW_ZONES.includes(st.zone) ? "10" : "なし", "0.5")}</div>
    <h4>水道・ガス・地盤</h4>
    <div class="row3"><div><label>上水道</label>${sel("water")}</div><div><label>下水</label>${sel("sewer")}</div><div><label>ガス</label>${sel("gas")}</div></div>
    <div class="row2"><div><label>地盤</label>${sel("ground")}</div>${num("groundCost", "地盤改良の見込み（万円）", "例：100", "1")}</div>
    <h4>土地まわりの費用</h4>
    <div class="row3">${num("landFeePct", "仲介・登記など（土地価格の%）", "例：6", "0.5")}${num("infraCost", "引込み・解体など（万円）", "", "1")}${num("extCost", "外構（万円）", "例：200", "1")}</div>
    <h4>まわりの様子・メモ</h4>
    <div class="row2">${txt("nbN", "北側のとなり", "例：2階建ての家")}${txt("nbE", "東側")}</div>
    <div class="row2">${txt("nbW", "西側")}${txt("hazard", "ハザード（浸水・土砂）", "例：浸水0.5m未満")}</div>
    <div class="row"><label>メモ（建築条件・地区計画・擁壁・電柱など）</label><textarea data-l="memo">${esc(st.memo ?? "")}</textarea></div>
    <h4>現地の写真</h4>
    <div class="thumbs" id="lPh">${st.photos.map((src, i) => `<span class="ph"><img src="${src}" alt=""><button data-lpd="${i}">×</button></span>`).join("")}</div>
    <label class="drop"><input type="file" accept="image/*" multiple data-lp>📷 写真を足す（6枚まで）</label>
    </div>
    <p class="hint">北側斜線・高さ・道路斜線は、ここで入れた値と間取りから「確認」タブでおおよそチェックします。建蔽率・容積率などは、市の都市計画情報（横浜市なら「iマッピー」）か重要事項説明書で確かめてください。</p>
    </div>`;
  const calc = () => {
    const s = stats(), c = landCosts(st), sb = roadSetback(st);
    const bld = s.tsubo * (+(st.makers || []).find((x) => +x.price)?.price || +st.tsubo || 0) * (1 + (+st.extraPct || 0) / 100);
    $("#lCalc", m).innerHTML = `<div class="lsum">
      <div><b>${fmt(s.site, 2)}</b>㎡<small>${fmt(s.site / TSUBO, 2)}坪${sb ? `（セットバック −${fmt(sb * st.w, 2)}㎡）` : ""}</small></div>
      <div><b>${fmt(s.maxB, 1)}</b>㎡<small>建てられる建築面積</small></div>
      <div><b>${fmt(s.maxF, 1)}</b>㎡<small>延床の上限（${fmt(s.maxF / TSUBO, 1)}坪）</small></div>
      ${c.price ? `<div><b>${fmt(c.price / (s.site / TSUBO), 1)}</b>万<small>坪単価（土地）</small></div>` : ""}
      ${c.sum ? `<div><b>${fmt(c.sum + bld, 0)}</b>万<small>土地＋建物の総額目安</small></div>` : ""}
    </div>`;
    const a = $("#lMap", m); if (st.address) { a.href = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(st.address)}`; a.classList.remove("dis"); } else { a.removeAttribute("href"); a.classList.add("dis"); }
  };
  calc();
  LC.bind($("#lCheck", m), st, renderLand);
  const NUMS = ["w", "d", "kenpei", "youseki", "road", "coef", "setback", "cornerCut", "price", "diff", "frontage", "absH", "groundCost", "landFeePct", "infraCost", "extCost"];
  $$("[data-l]", m).forEach((inp) => inp.onchange = () => {
    const k = inp.dataset.l; let v = inp.type === "checkbox" ? inp.checked : inp.value;
    commit();
    if (NUMS.includes(k)) { if (v === "") v = k === "w" || k === "d" || k === "road" ? st[k] : ""; else { v = +v; if (!isFinite(v)) return; } }
    if (k === "area") v = v === "" ? "" : +v;
    st[k] = v;
    if (k === "zone" && ZONES[v]) { const [a, b, c] = ZONES[v]; st.kenpei = a; st.youseki = b; st.coef = c; $("[data-l=kenpei]", m).value = a; $("[data-l=youseki]", m).value = b; $("[data-l=coef]", m).value = String(c); }
    if (k === "w" || k === "d") V.fitted = false;
    changed(); calc();
    if (k === "landName") renderLand();
  });
  $$("[data-lp]", m).forEach((inp) => inp.onchange = async (e) => {
    for (const f of [...e.target.files]) { if (st.photos.length >= 6) break; try { st.photos.push("data:image/jpeg;base64," + await imgToJpeg(f, 900, 0.75)); } catch (err) { toast(err.message, "ng"); } }
    touch(); renderLand();
  });
  $$("[data-lpd]", m).forEach((b) => b.onclick = () => { st.photos.splice(+b.dataset.lpd, 1); touch(); renderLand(); });
  $$("[data-lr]", m).forEach((inp) => inp.onchange = async (e) => {
    const files = [...e.target.files]; if (!files.length) return;
    if (!session) return toast("AIで読み取るにはログインが必要です", "ng");
    busy("資料を準備中…");
    try {
      const imgs = await prepFiles(files, busyMsg);
      busyMsg("AIが土地の資料を読み取っています…（30秒〜1分）");
      const d = await callAI({ action: "land", images: imgs.map((x) => x.b64), land: landBrief(st) });
      unbusy(); landResult(d.land);
    } catch (err) { unbusy(); toast(err.message, "ng"); }
  });
  $("#lAsk", m).onclick = async () => {
    if (!session) return toast("AIを使うにはログインが必要です", "ng");
    busy("AIがこの土地の注意点を考えています…");
    try { const d = await callAI({ action: "land", images: [], land: { ...landBrief(st), plan_floors: P.floors.filter((f) => f.rooms.length).length, plan_total_m2: +stats().total.toFixed(1) } }); unbusy(); st.landAI = { summary: d.land.summary, cautions: d.land.cautions, at: Date.now() }; touch(); renderLand(); }
    catch (err) { unbusy(); toast(err.message, "ng"); }
  };
}
function landBrief(st) {
  const o = {}; for (const k of ["landName", "address", "price", "area", "w", "d", "chimoku", "shape", "zone", "kenpei", "youseki", "fire", "koudo", "absH", "road", "roadDir", "frontage", "roadType", "setback", "corner", "cornerCut", "cornerCutMode", "fireproof", "diff", "water", "sewer", "gas", "ground", "hazard", "memo", "nbN", "nbE", "nbW"]) if (st[k] !== "" && st[k] != null) o[k] = st[k];
  if (st.landCheck) o.landCheck = LC.brief(st.landCheck); // 土地まるごとチェックの結果（公的データ）
  return o;
}
function landAIHtml(ai) {
  const ic = { ng: "✕", warn: "△", info: "i" };
  return `<div class="card lai"><h3>🤖 この土地で気をつけること</h3>${ai.summary ? `<p>${esc(ai.summary)}</p>` : ""}
    ${(ai.cautions || []).map((c) => `<div class="ck ${c.level}"><span class="ic">${ic[c.level] || "i"}</span><div><b>${esc(c.title)}</b><p>${esc(c.detail)}</p></div></div>`).join("")}
    <div class="sub">${new Date(ai.at || Date.now()).toLocaleDateString("ja-JP")} のAIの意見。最終的には不動産会社・ハウスメーカーに確認してください。</div></div>`;
}
function landResult(res) {
  const st = P.site; const f = res.fields || {};
  const LAB = { address: "所在地", price: "価格（万円）", area: "敷地面積（㎡）", w: "間口（m）", d: "奥行（m）", chimoku: "地目", zone: "用途地域", kenpei: "建蔽率（%）", youseki: "容積率（%）", fire: "防火", koudo: "高度地区", absH: "絶対高さ（m）", road: "道路幅員（m）", roadDir: "道路の方角", frontage: "接道（m）", roadType: "道路の種類", setback: "外壁後退（m）", corner: "角地", diff: "高低差（m）", water: "上水道", sewer: "下水", gas: "ガス", ground: "地盤", hazard: "ハザード", memo: "その他" };
  const norm = (k, v) => {
    if (LAND_OPT[k]) { const hit = LAND_OPT[k].find((o) => o && (o === v || o.startsWith(String(v)) || String(v).includes(o.replace(/（.*$/, "")))); return hit ?? null; }
    if (k === "zone") return ZONES[v] !== undefined ? v : Object.keys(ZONES).find((z) => String(v).includes(z.replace("地域", ""))) ?? null;
    if (k === "roadDir") return ["南", "北", "東", "西"].find((d) => String(v).includes(d)) ?? null;
    return v;
  };
  const rows = Object.entries(f).filter(([k, v]) => LAB[k] && v !== null && v !== "" && v !== undefined).map(([k, v]) => [k, norm(k, v)]).filter(([, v]) => v !== null);
  if (!rows.length && !res.cautions?.length) return toast("資料から値を読み取れませんでした", "ng");
  modal("資料から読み取った値", `
    ${res.summary ? `<p>${esc(res.summary)}</p>` : ""}
    <table class="t"><tr><th></th><th>いま</th><th>資料</th></tr>${rows.map(([k, v]) => `<tr><td><label class="cbx"><input type="checkbox" data-take="${k}" checked> ${LAB[k]}</label></td><td>${esc(st[k] === true ? "あり" : st[k] === false ? "なし" : st[k] ?? "—")}</td><td><b>${esc(v === true ? "あり" : v === false ? "なし" : v)}</b></td></tr>`).join("")}</table>
    <p class="hint">チェックした項目だけ入れます。読み間違いがないか、元の資料と見比べてください。</p>
    <div class="btns"><button class="btn pri" id="takeBtn">チェックした値を入れる</button></div>`);
  $("#takeBtn").onclick = () => {
    const take = new Set($$("[data-take]").filter((x) => x.checked).map((x) => x.dataset.take));
    closeModal(); commit();
    for (const [k, v] of rows) if (take.has(k)) st[k] = v;
    if (take.has("zone") && ZONES[st.zone] && !take.has("kenpei")) { const [a, b, c] = ZONES[st.zone]; st.kenpei = a; st.youseki = b; st.coef = c; }
    if (res.cautions?.length) st.landAI = { summary: res.summary, cautions: res.cautions, at: Date.now() };
    V.fitted = false; changed(); renderLand(); toast("土地の情報を入れました");
  };
}

// ───────── 写真から3D家具 ─────────
function makeFurnFlow(preFiles) {
  const box = modal("写真から家具をつくる", `
    <p class="hint">今使っている家具・買いたい家具の写真や、商品ページのスクショを選んでください。AIが大きさ・形・色を読み取って、3Dで置ける家具にします。何枚か角度を変えた写真があると正確になります。</p>
    <label class="drop"><input type="file" id="fIn" accept="image/*" multiple>📷 家具の写真を選ぶ</label><div id="fTh"></div>
    <div class="form" style="margin-top:10px"><div class="row"><label>わかれば寸法など（任意）</label><textarea id="fNote" placeholder="例：幅2100 奥行900 高さ780。ニトリのソファ"></textarea></div></div>`,
    [["go", "AIで3Dにする", "pri"]], async (act) => { if (act === "go") await doFurn(); });
  let imgs = preFiles || [];
  const show = () => { $("#fTh", box).innerHTML = imgs.length ? `<div class="thumbs">${imgs.map((x) => `<img src="data:image/jpeg;base64,${x.b64}">`).join("")}</div>` : ""; };
  show();
  $("#fIn", box).onchange = async (e) => { const fs = [...e.target.files]; if (!fs.length) return; busy("写真を準備中…"); try { imgs = await prepFiles(fs.slice(0, 4)); } catch (err) { toast(err.message, "ng"); } unbusy(); show(); };
  let note = ""; $("#fNote", box).oninput = (e) => note = e.target.value;
  async function doFurn() {
    if (!imgs.length) { toast("写真を選んでください", "ng"); makeFurnFlow(); return; }
    busy("AIが家具の形を読み取っています…（20〜40秒）");
    try {
      const d = await callAI({ action: "furniture", images: imgs.map((x) => x.b64), note });
      const m = d.model3d; unbusy();
      const thumb = await thumbOf(imgs[0].b64);
      const id = uid();
      const def = { name: String(m.name || "家具").slice(0, 30), category: m.category || "その他", w: r3(+m.w / 1000), d: r3(+m.d / 1000), h: r3(+m.h / 1000), parts: m.parts, thumb, notes: m.notes || "", basis: m.size_basis || "", updated: Date.now() };
      const prev = modal(`できた家具：${esc(def.name)}`, `<div id="fp" style="height:260px;border-radius:12px;background:#f3f0e8"></div>
        <div class="kv"><span>大きさ</span><span>幅${fmm(def.w)} × 奥行${fmm(def.d)} × 高さ${fmm(def.h)}mm</span></div>
        <div class="sub">${esc(def.basis)}</div>${def.notes ? `<p class="hint">${esc(def.notes)}</p>` : ""}`,
        [["save", "保存して間取りに置く", "pri"], ["retry", "撮り直す", ""]], (act) => {
          pv?.stop();
          if (act === "save") {
            DB.lib[id] = def; CUSTOM[id] = def; saveDB(); pushFurn(id); renderFurnPane();
            const kind = TYPES.find((t) => t[1] === def.category || def.name.includes(t[1]))?.[0] || "other";
            const inv = newInv({ kind, name: def.name, w: def.w, d: def.d, h: def.h, model: id, photo: thumb, sort: "未定" });
            toast("持ち物に登録しました。仕分けと持ち主を選んでください"); openEditor({ inv: inv.id });
          }
          if (act === "retry") makeFurnFlow();
        });
      CUSTOM["_tmp"] = def; const pv = furnPreview($("#fp", prev), { kind: "custom:_tmp" }); delete CUSTOM["_tmp"];
      prev.querySelector(".mh button").addEventListener("click", () => pv?.stop());
    } catch (e) { unbusy(); toast(e.message, "ng"); }
  }
}
function thumbOf(b64) {
  return new Promise((res) => { const im = new Image(); im.onload = () => res("data:image/jpeg;base64," + drawJpeg(im, im.naturalWidth, im.naturalHeight, 160, 0.7)); im.onerror = () => res(""); im.src = "data:image/jpeg;base64," + b64; });
}
function delCustom(id) {
  if (!confirm(`「${CUSTOM[id]?.name}」を家具の一覧から消しますか？（置いてある家具も消えます）`)) return;
  commit();
  for (const p of DB.plans) for (const f of p.floors) f.furn = f.furn.filter((o) => o.kind !== "custom:" + id);
  delete DB.lib[id]; delete CUSTOM[id]; libDeleted.add(id); pushFurn(id); sel = null; changed(); renderFurnPane();
}

// ───────── 完成イメージ（AI） ─────────
function renderFlow() {
  if (!V3) return;
  const presets = ["ナチュラル（明るい木・白）", "ホテルライク（ダーク・間接照明）", "北欧（白・グレー・木）", "和モダン（木・畳・障子）", "インダストリアル（黒アイアン・コンクリ）", "カフェ風（無垢材・グリーン）"];
  const where = V3.mode === "walk" ? $("#eyeBadge").textContent : "外観・全体";
  const box = modal("✨ 完成イメージをつくる", `
    <p class="hint">いまの3Dの見え方（${esc(where)}）を、AIが写真のようなリアルな完成イメージに描き直します。部屋の形・窓・家具の位置はそのままです。中を歩いて好きな角度にしてから押すのがおすすめ。</p>
    <div class="filt">${presets.map((p) => `<button class="tb" data-ps="${esc(p)}">${esc(p.replace(/（.*/, ""))}</button>`).join("")}</div>
    <div class="form"><div class="row"><label>雰囲気・素材の希望</label><textarea id="stIn" placeholder="例：床はオーク、壁は白、キッチンは黒、観葉植物を多めに">${esc(P.style || "")}</textarea></div></div>
    <p class="hint">1枚 約10〜30円（OpenAIの画像AI）。30秒〜1分ほどかかります。</p>`,
    [["go", "完成イメージをつくる", "pri"]], (act) => { if (act === "go") go(); });
  $$("[data-ps]", box).forEach((b) => b.onclick = () => { $("#stIn", box).value = b.dataset.ps; });
  let style = P.style || ""; $("#stIn", box).oninput = (e) => style = e.target.value;
  $$("[data-ps]", box).forEach((b) => b.addEventListener("click", () => style = b.dataset.ps));
  async function go() {
    P.style = style; touch();
    const url = V3.shot();
    const im = new Image(); await new Promise((r) => { im.onload = r; im.src = url; });
    const sc = Math.min(1, 1536 / Math.max(im.width, im.height)); const c = document.createElement("canvas"); c.width = Math.round(im.width * sc); c.height = Math.round(im.height * sc);
    c.getContext("2d").drawImage(im, 0, 0, c.width, c.height);
    const png = c.toDataURL("image/png").split(",")[1];
    busy("AIが完成イメージを描いています…（30秒〜1分）");
    try {
      const d = await callAI({ action: "render", image: png, style, room: V3.mode === "walk" ? where : "exterior and site of the house", portrait: c.height > c.width });
      unbusy();
      const src = "data:image/png;base64," + d.image;
      modal("✨ 完成イメージ", `<img class="render-img" src="${src}"><p class="hint">AIが描いたイメージです。細部（窓の数・家具の形など）は実際と違うことがあります。</p>`,
        [["save", "画像を保存", "pri"], ["again", "もう一度", ""]], (act) => { if (act === "save") shareImage(src, `${P.name}_完成イメージ.png`); if (act === "again") renderFlow(); });
    } catch (e) { unbusy(); toast(e.message, "ng"); }
  }
}

// ───────── 要望から間取り・家具の自動配置 ─────────
async function doGenerate() {
  const wish = $("#genNote").value.trim(); AI.genNote = wish;
  if (!wish) return toast("家族構成や要望を書いてください", "ng");
  busy("AIが間取りを考えています…（1〜2分ほど）");
  try {
    const d = await callAI({ action: "generate", wish, site: siteInfo(), images: AI.gen.map((x) => x.b64) });
    unbusy(); applyResult(d.plan, { title: "AIがつくった間取り案", name: "AIの提案", onlyNew: true });
  } catch (e) { unbusy(); toast(e.message, "ng"); }
}
async function doFurnish(target) {
  busy("AIが家具を置いています…（30秒〜1分）");
  try {
    const custom = Object.entries(CUSTOM).filter(([k]) => k !== "_tmp").map(([id, c]) => ({ kind: "custom:" + id, name: c.name, w: mm(c.w), d: mm(c.d) }));
    const d = await callAI({ action: "furnish", plan: compact(), custom, target: target || "", wish: AI.furnNote || "" });
    unbusy();
    const res = d.result;
    const np = JSON.parse(JSON.stringify(P));
    np.floors.forEach((f) => f.furn = []);
    for (const o of res.furniture || []) {
      if (!fdef(o.kind) || (String(o.kind).startsWith("custom:") && !CUSTOM[o.kind.slice(7)])) continue;
      const fi = flIdx(o.floor); np.floors[fi]?.furn.push({ id: uid(), kind: o.kind, x: r3(+o.x / 1000), y: r3(+o.y / 1000), rot: [0, 90, 180, 270].includes(+o.rot) ? +o.rot : 0 });
    }
    let fiv = cur;
    const show = () => {
      const box = modal("AIの家具配置", `
        <div class="seg" style="margin-bottom:8px;display:inline-flex">${fvSeg(np, fiv)}</div>
        <div class="minis"><figure>${miniSVG(P, fiv, true)}<figcaption>いま</figcaption></figure><figure>${miniSVG(np, fiv, true)}<figcaption>AIの配置</figcaption></figure></div>
        ${res.notes?.length ? `<b>ポイント</b><ul class="tight">${res.notes.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>` : ""}`,
        [["ok", "この配置にする", "pri"]], (act) => { if (act === "ok") { commit(); P.floors.forEach((f, i) => f.furn = np.floors[i].furn); changed(); toast("家具を置きました（↶で元に戻せます）"); setView("3d"); } });
      $$("[data-fv]", box).forEach((x) => x.onclick = () => { fiv = +x.dataset.fv; closeModal(); show(); });
    };
    show();
  } catch (e) { unbusy(); toast(e.message, "ng"); }
}

// ───────── 設定（敷地・案） ─────────
function renderSettings() {
  const st = P.site; const s = stats();
  $("#settings").innerHTML = `
  <div class="pagehd"><h2>設定</h2><span class="sub">「${esc(P.name)}」</span></div>
  <div class="card"><h3>建物の費用（坪単価）</h3>
    ${(st.makers || []).map((m, i) => `<div class="row2"><div><label>会社名</label><input data-mk="${i}" data-k="name" value="${esc(m.name)}"></div><div><label>坪単価（万円）</label><input type="number" inputmode="decimal" data-mk="${i}" data-k="price" value="${m.price}" placeholder="見積もり ÷ 坪数"></div></div>`).join("")}
    <div class="btns"><button class="btn" id="addMk">＋ 会社を追加</button></div>
    <div class="row2" style="margin-top:10px"><div><label>目安の坪単価（万円）</label><input type="number" inputmode="decimal" data-s="tsubo" value="${st.tsubo}"></div><div><label>付帯工事・諸費用（本体の%）</label><input type="number" inputmode="decimal" data-s="extraPct" value="${st.extraPct}"></div></div>
    <p class="hint">いまの延床 ${fmt(s.tsubo, 2)}坪 で、「数字」タブに会社ごとの目安が出ます。見積もりの本体価格 ÷ 見積もりの坪数 で坪単価を出すと比べやすいです。</p></div>

  <div class="card"><h3>家族・暮らし方</h3>
    <textarea data-s2="family" placeholder="例：夫婦＋子ども2人。共働き。在宅勤務あり。車1台＋自転車2台。">${esc(P.family || "")}</textarea>
    <p class="hint">AIのチェックで使います。</p></div>

  <div class="card"><h3>書き出し・読み込み</h3>
    <div class="btns"><button class="btn pri" id="pngBtn">間取り図を画像で保存</button><button class="btn" id="jsonOut">データを保存（JSON）</button><button class="btn" id="jsonInBtn">データを読み込む</button></div>
    <p class="hint">画像は各階を並べた図に、面積と建蔽率・容積率を書き込みます。打ち合わせでハウスメーカーに見せるのにどうぞ。</p></div>


  <div class="card"><h3>アカウント・同期</h3><div id="acct"></div></div>
  <p class="hint">House builder は自分の家づくりの検討用です。面積・法規の数字は目安で、最終的な判断は設計者・ハウスメーカーに確認してください。</p>`;

  $$("[data-s]").forEach((inp) => inp.onchange = () => {
    const k = inp.dataset.s; let v = inp.type === "checkbox" ? inp.checked : inp.value;
    commit();
    if (["w", "d", "kenpei", "youseki", "road", "coef", "tsubo", "extraPct", "setback"].includes(k)) { v = +v; if (!isFinite(v) || v < 0) { renderSettings(); return; } }
    if (k === "area") v = v === "" ? "" : +v;
    st[k] = v;
    if (k === "zone" && ZONES[v]) { const [a, b, c] = ZONES[v]; st.kenpei = a; st.youseki = b; st.coef = c; }
    if (k === "w" || k === "d") V.fitted = false;
    changed(); renderSettings();
  });
  $$("[data-mk]").forEach((inp) => inp.onchange = () => { commit(); st.makers[+inp.dataset.mk][inp.dataset.k] = inp.dataset.k === "price" ? inp.value : inp.value.trim(); changed(); });
  $("#addMk").onclick = () => { commit(); st.makers.push({ name: "", price: "" }); changed(); };
  $("[data-s2=family]").onchange = (e) => { P.family = e.target.value; touch(); };
  $("#pngBtn").onclick = exportPNG;
  $("#jsonOut").onclick = () => { const blob = new Blob([JSON.stringify(P, null, 1)], { type: "application/json" }); const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = `${P.name}.json`; a.click(); };
  $("#jsonInBtn").onclick = () => $("#jsonIn").click();
  renderAcct();
}
function planAction(a, id) {
  const p = DB.plans.find((x) => x.id === id); if (!p) return;
  if (a === "open") { setPlan(id); setView("plan"); }
  if (a === "dup") { const c = JSON.parse(JSON.stringify(p)); c.id = uid(); c.name = p.name + " のコピー"; c.updated = Date.now(); DB.plans.push(c); saveDB(); markDirty(c.id); toast("複製しました"); openPlanSheet(); }
  if (a === "ren") { const n = prompt("案の名前", p.name); if (n && n.trim()) { p.name = n.trim().slice(0, 40); p.updated = Date.now(); saveDB(); markDirty(p.id); changed(false); } openPlanSheet(); }
  if (a === "del") {
    if (DB.plans.length === 1) return toast("最後の案は消せません");
    if (!confirm(`「${p.name}」を削除しますか？（元に戻せません）`)) return openPlanSheet();
    DB.plans = DB.plans.filter((x) => x.id !== id); deleted.add(id); markDirty(id);
    if (P.id === id) setPlan(DB.plans[0].id); saveDB(); openPlanSheet();
  }
}
$("#jsonIn").onchange = async (e) => {
  const f = e.target.files[0]; if (!f) return;
  try { const p = fixPlan(JSON.parse(await f.text())); if (!p.floors?.length) throw new Error(); p.id = uid(); p.updated = Date.now(); DB.plans.push(p); setPlan(p.id); markDirty(p.id); toast("読み込みました"); }
  catch { toast("読み込めませんでした（House builder のJSONを選んでください）", "ng"); }
  e.target.value = "";
};

async function exportPNG() {
  const st = P.site, s = stats(); const W = st.w + 3.2, Hh = st.d + st.road + 3.6, k = 70;
  const head = 2.2;
  const one = (fi, ox) => `<g transform="translate(${ox + 1.6},${head + 1.6})"><text x="${st.w / 2}" y="${-1.45}" font-size="0.5" font-weight="700" text-anchor="middle" fill="#26292e">${fi + 1}F　${fmt(s.fa[fi], 2)}㎡（${fmt(s.fa[fi] / TSUBO, 2)}坪）</text>${planSVG(P, fi, { k, fs: 12, ghost: false, under: false, furn: showFurn })}</g>`;
  const L = limitState(s);
  const nF = P.floors.length, totalW = W * nF, totalH = Hh + head;
  const svgStr = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${totalW} ${totalH}" width="${Math.round(totalW * k)}" height="${Math.round(totalH * k)}" font-family="-apple-system,'Hiragino Sans',sans-serif">
    <rect width="100%" height="100%" fill="#ffffff"/>
    <text x="0.6" y="0.85" font-size="0.62" font-weight="800" fill="#26292e">${esc(P.name)}</text>
    <text x="0.6" y="1.6" font-size="0.36" fill="#55585e">延床 ${fmt(s.total, 2)}㎡（${fmt(s.tsubo, 2)}坪）・建築面積 ${fmt(s.build, 2)}㎡・建蔽率 ${fmt(s.kr)}%/${s.kl}%${L.ngB ? "（超過）" : ""}・容積率 ${fmt(s.yr)}%/${fmt(s.yl, 0)}%${L.ngY ? "（超過）" : ""}・敷地 ${fmt(s.site, 2)}㎡</text>
    ${P.floors.map((_, i) => one(i, W * i)).join("")}</svg>`.replace(/class="t"/g, "");
  const img = new Image(); const url = URL.createObjectURL(new Blob([svgStr], { type: "image/svg+xml" }));
  await new Promise((res, rej) => { img.onload = res; img.onerror = rej; img.src = url; });
  const c = document.createElement("canvas"); c.width = img.width; c.height = img.height; c.getContext("2d").drawImage(img, 0, 0); URL.revokeObjectURL(url);
  await shareImage(c.toDataURL("image/png"), `${P.name}_間取り.png`);
}
async function shareImage(dataUrl, name) {
  try {
    const blob = await (await fetch(dataUrl)).blob(); const file = new File([blob], name, { type: "image/png" });
    if (navigator.canShare?.({ files: [file] })) { await navigator.share({ files: [file], title: name }); return; }
  } catch (e) { if (e?.name === "AbortError") return; }
  const a = document.createElement("a"); a.href = dataUrl; a.download = name; a.click();
}

// ───────── ログイン・同期 ─────────
let sb = null, session = null;
const dirty = new Set(), deleted = new Set(), libDeleted = new Set(), invDeleted = new Set(); let syncT = null, syncing = false, member = false;
async function ensureMember() {
  if (member) return true;
  try { await callAI({ action: "join" }); member = true; return true; }
  catch (e) { setSync("このアカウントでは使えません"); toast(e.message.includes("使えません") ? "このアカウントでは House builder を使えません（家族の登録が必要です）" : e.message, "ng"); return false; }
}
async function pushFurn(id) {
  if (!sb || !session || !member) return;
  const def = DB.lib[id];
  const row = def ? { id, user_id: session.user.id, data: def, deleted: false, updated_at: new Date(def.updated || Date.now()).toISOString() } : { id, user_id: session.user.id, data: {}, deleted: true, updated_at: new Date().toISOString() };
  const { error } = await sb.from("hb_furn").upsert(row); if (error) console.warn(error);
}
// 持ち物は hb_furn に id「inv_…」、持ち主の一覧は「meta_owners」として置く
async function pushInv(id) {
  if (!sb || !session || !member) return;
  const it = DB.inv[id];
  const row = it ? { id: "inv_" + id, user_id: session.user.id, data: { inv: true, ...it }, deleted: false, updated_at: new Date(it.updated || Date.now()).toISOString() }
    : { id: "inv_" + id, user_id: session.user.id, data: {}, deleted: true, updated_at: new Date().toISOString() };
  const { error } = await sb.from("hb_furn").upsert(row); if (error) console.warn(error);
}
async function pushMeta() {
  if (!sb || !session || !member) return;
  const { error } = await sb.from("hb_furn").upsert({ id: "meta_owners", user_id: session.user.id, data: { owners: DB.owners }, deleted: false, updated_at: new Date().toISOString() }); if (error) console.warn(error);
}
async function pullFurn() {
  const { data, error } = await sb.from("hb_furn").select("id,data,updated_at,deleted"); if (error) return console.warn(error);
  const remote = new Set(), remoteInv = new Set();
  for (const r of data || []) {
    if (r.id === "meta_owners") { if (Array.isArray(r.data?.owners) && r.data.owners.length) { DB.owners = [...new Set([...r.data.owners, ...DB.owners])]; } continue; }
    if (r.id.startsWith("inv_")) {
      const id = r.id.slice(4); remoteInv.add(id);
      if (r.deleted) { delete DB.inv[id]; delete INV[id]; continue; }
      const l = DB.inv[id]; if (!l || (l.updated || 0) < Date.parse(r.updated_at)) { const { inv: _i, ...it } = r.data; DB.inv[id] = it; INV[id] = it; }
      continue;
    }
    remote.add(r.id);
    if (r.deleted) { delete DB.lib[r.id]; delete CUSTOM[r.id]; continue; }
    const l = DB.lib[r.id]; if (!l || (l.updated || 0) < Date.parse(r.updated_at)) { DB.lib[r.id] = r.data; CUSTOM[r.id] = r.data; }
  }
  for (const id of Object.keys(DB.lib)) if (!remote.has(id)) pushFurn(id);
  for (const id of Object.keys(DB.inv)) if (!remoteInv.has(id)) pushInv(id);
  pushMeta(); saveDB();
  renderFurnPane(); renderTray(); if (view === "items") renderItems();
}
function markDirty(id) { dirty.add(id); clearTimeout(syncT); syncT = setTimeout(pushDirty, 1500); }
function setSync(t) { $("#syncState").textContent = t; }
async function initAuth() {
  try {
    const m = await import("https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm");
    sb = m.createClient(CFG.url, CFG.key, { auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true } });
    const { data } = await sb.auth.getSession(); session = data.session;
    sb.auth.onAuthStateChange((_e, s) => { const was = !!session; session = s; if (!s) member = false; if (!was && s) pullAll(); renderAcct(); if (view === "ai") renderAI(); setSync(s ? "" : "未ログイン"); });
    if (session) pullAll(); else setSync("未ログイン");
  } catch (e) { console.warn(e); setSync("オフライン"); }
  renderAcct();
}
let pulling = false;
async function pullAll() {
  if (!sb || !session || pulling) return;
  pulling = true;
  try { await pullAllInner(); } finally { pulling = false; }
}
async function pullAllInner() {
  setSync("同期中…");
  if (!(await ensureMember())) return;
  await pullFurn();
  await pullMeets();
  await EQ.pull();
  await ES.pull();
  await BD.pull();
  await PT.pull();
  const { data, error } = await sb.from("hb_plans").select("id,name,data,updated_at,deleted");
  if (error) { setSync("同期できません"); console.warn(error); return; }
  let changedAny = false;
  for (const row of data || []) {
    const ru = Date.parse(row.updated_at); const i = DB.plans.findIndex((p) => p.id === row.id);
    if (row.deleted) { if (i >= 0 && (DB.plans[i].updated || 0) <= ru && DB.plans.length > 1) { DB.plans.splice(i, 1); changedAny = true; } continue; }
    if (i < 0) { DB.plans.push(fixPlan(row.data)); changedAny = true; }
    else if ((DB.plans[i].updated || 0) < ru) { DB.plans[i] = fixPlan(row.data); changedAny = true; }
    else if ((DB.plans[i].updated || 0) > ru) dirty.add(row.id);
  }
  const remote = new Set((data || []).map((r) => r.id));
  for (const p of DB.plans) if (!remote.has(p.id)) dirty.add(p.id);
  // サンプルだけの端末で、クラウドに本物の案があるときはサンプルを消す
  if (changedAny) {
    P = DB.plans.find((p) => p.id === DB.curId) || DB.plans[0]; DB.curId = P.id; saveDB(true); changed(false); fit();
  }
  await pushDirty(); setSync("");
}
async function pushDirty() {
  if (!sb || !session || !member || syncing || !dirty.size) return;
  syncing = true; setSync("保存中…");
  try {
    const rows = [...dirty].map((id) => {
      if (deleted.has(id)) return { id, user_id: session.user.id, name: "", data: {}, deleted: true, updated_at: new Date().toISOString() };
      const p = DB.plans.find((x) => x.id === id); if (!p) return null;
      return { id, user_id: session.user.id, name: p.name, data: p, deleted: false, updated_at: new Date(p.updated || Date.now()).toISOString() };
    }).filter(Boolean);
    dirty.clear();
    const { error } = await sb.from("hb_plans").upsert(rows);
    if (error) { rows.forEach((r) => dirty.add(r.id)); throw error; }
    setSync("保存済み ✓"); setTimeout(() => setSync(""), 1500);
  } catch (e) { console.warn(e); setSync("未保存（あとで再送）"); }
  finally { syncing = false; if (dirty.size) { clearTimeout(syncT); syncT = setTimeout(pushDirty, 5000); } }
}
function renderAcct() {
  const el = $("#acct"); if (!el) return;
  if (!sb) { el.innerHTML = `<p class="hint">通信できないため、この端末の中だけに保存しています。</p>`; return; }
  if (session) {
    el.innerHTML = `<div class="kv"><span>ログイン中</span><span>${esc(session.user.email)}</span></div><p class="hint">案と「わが家の家具」はクラウドに自動保存され、iPhone・iPad・MacBook で同じ内容を開けます。家族のアカウントでログインすると、同じ案を一緒に見て編集できます（あとから保存した方が残ります）。</p><button class="btn" id="logout">ログアウト</button>`;
    $("#logout").onclick = async () => { await sb.auth.signOut(); session = null; renderAcct(); };
  } else {
    el.innerHTML = `<p class="hint">ほかの自作アプリと同じメールアドレス・パスワードでログインすると、案がクラウドに保存されて端末どうしで同期され、AI機能が使えるようになります。</p>
      <div class="row"><label>メールアドレス</label><input type="email" id="lgE" autocomplete="username"></div>
      <div class="row"><label>パスワード</label><input type="password" id="lgP" autocomplete="current-password"></div>
      <button class="btn pri big" id="lgGo">ログイン</button>`;
    $("#lgGo").onclick = async () => {
      const { error } = await sb.auth.signInWithPassword({ email: $("#lgE").value.trim(), password: $("#lgP").value });
      if (error) { toast("ログインできませんでした：" + error.message, "ng"); if (window.Motion) window.Motion.shake($("#acct")); } else toast("ログインしました");
    };
  }
}

// ───────── 共通の部品 ─────────
let toastT = null;
function toast(msg, cls = "") {
  document.querySelector(".toast")?.remove(); clearTimeout(toastT);
  const t = document.createElement("div"); t.className = "toast " + cls; t.textContent = msg; document.body.appendChild(t);
  toastT = setTimeout(() => t.remove(), cls === "ng" ? 4500 : 2600);
}
function busy(msg) { unbusy(); const b = document.createElement("div"); b.className = "busy"; b.innerHTML = `<div class="spin"></div><div id="busyMsg">${esc(msg)}</div>`; document.body.appendChild(b); }
function busyMsg(m) { const e = $("#busyMsg"); if (e) e.textContent = m; }
function unbusy() { document.querySelector(".busy")?.remove(); }
function modal(title, body, actions = [], onAct) {
  closeModal();
  const m = document.createElement("div"); m.className = "modal";
  m.innerHTML = `<div class="box"><div class="mh">${title}<button aria-label="閉じる">×</button></div><div class="mb">${body}</div>${actions.length ? `<div class="mf">${actions.map(([k, n, c]) => `<button class="btn ${c}" data-act="${k}">${n}</button>`).join("")}</div>` : ""}</div>`;
  document.body.appendChild(m);
  m.querySelector(".mh button").onclick = closeModal;
  m.addEventListener("click", (e) => { if (e.target === m) closeModal(); });
  $$("[data-act]", m).forEach((b) => b.onclick = () => { closeModal(); onAct?.(b.dataset.act); });
  return m;
}
function closeModal() { document.querySelector(".modal")?.remove(); }

// ───────── 打ち合わせの記録 ─────────
// 1件 = { id, date, maker, title, counterpart, duration, summary, decisions[], todos[{task,done}], money[], pros[], cons[], qa[{q,a}], proposal[{heading,points}], extra[], memo, transcript, audio[{i,name,path,size}], notion_id, notion_url, updated }
// クラウドでは hb_meetings（家族で共有）、録音は Storage「house-builder」の meetings/<id>/ に置く
const MAKER_LIST = ["ヤザワランバー"];
let meetOpen = null, meetMaker = "", meetQ = "", meetEdit = false, meetMode = "rec", meetBackTo = "";
const MT = () => (DB.meets ||= {});
function meetTouch(m) { m.updated = Date.now(); MT()[m.id] = m; saveDB(); pushMeet(m.id); }
async function pushMeet(id) {
  if (!sb || !session || !member) return;
  const m = MT()[id];
  const row = m ? { id, user_id: session.user.id, data: m, deleted: false, updated_at: new Date(m.updated || Date.now()).toISOString() } : { id, user_id: session.user.id, data: {}, deleted: true, updated_at: new Date().toISOString() };
  const { error } = await sb.from("hb_meetings").upsert(row);
  if (error) { console.warn(error); setSync("打ち合わせを保存できませんでした"); }
}
async function pullMeets() {
  if (!sb || !session || !member) return;
  const { data, error } = await sb.from("hb_meetings").select("id,data,updated_at,deleted"); if (error) return console.warn(error);
  const remote = new Set();
  for (const r of data || []) {
    remote.add(r.id);
    if (r.deleted) { delete MT()[r.id]; continue; }
    const l = MT()[r.id]; if (!l || (l.updated || 0) < Date.parse(r.updated_at)) MT()[r.id] = r.data;
  }
  for (const id of Object.keys(MT())) if (!remote.has(id)) pushMeet(id);
  saveDB(); if (view === "meet") renderMeets();
}
const meetText = (m) => [m.title, m.maker, m.counterpart, m.summary, m.memo, ...(m.decisions || []), ...(m.todos || []).map((t) => t.task), ...(m.money || []), ...(m.pros || []), ...(m.cons || []), ...(m.qa || []).flatMap((x) => [x.q, x.a]), ...(m.proposal || []).flatMap((g) => [g.heading, ...g.points]), ...(m.extra || []).flatMap((g) => [g.heading, ...g.points])].join("\n");
const meetBody = (m) => [m.summary, m.memo, ...(m.decisions || []), ...(m.todos || []).map((t) => t.task), ...(m.money || []), ...(m.pros || []), ...(m.cons || []), ...(m.qa || []).flatMap((x) => [x.q, x.a]), ...(m.proposal || []).flatMap((g) => g.points), ...(m.extra || []).flatMap((g) => g.points)].filter(Boolean).join(" / ");
const fdate = (d) => { if (!d) return "日付なし"; const t = new Date(d.length <= 10 ? d + "T00:00:00+09:00" : d); return isNaN(t) ? d : t.toLocaleDateString("ja-JP", { year: "numeric", month: "numeric", day: "numeric", weekday: "short", timeZone: "Asia/Tokyo" }); };
function snip(text, q, n = 46) {
  const i = text.toLowerCase().indexOf(q.toLowerCase()); if (i < 0) return "";
  const a = Math.max(0, i - n), b = Math.min(text.length, i + q.length + n);
  return `${a > 0 ? "…" : ""}${esc(text.slice(a, i))}<mark>${esc(text.slice(i, i + q.length))}</mark>${esc(text.slice(i + q.length, b))}${b < text.length ? "…" : ""}`;
}
function renderMeets() {
  const box = $("#meets"); if (!box) return;
  if (meetMode === "chk" && !meetOpen) return renderRegret(box);
  if (meetMode === "chk" && meetOpen && MT()[meetOpen]) return renderMeet(MT()[meetOpen]);
  if (meetOpen && MT()[meetOpen]) return renderMeet(MT()[meetOpen]);
  meetOpen = null;
  const all = Object.values(MT()).filter(isMeetRec).sort((a, b) => String(b.date || "").localeCompare(String(a.date || "")) || (b.updated || 0) - (a.updated || 0));
  const q = meetQ.trim();
  const list = all.filter((m) => (!meetMaker || (meetMaker === "その他" ? !MAKER_LIST.includes(m.maker) : m.maker === meetMaker)) && (!q || (meetText(m) + "\n" + (m.transcript || "")).toLowerCase().includes(q.toLowerCase())));
  const cnt = (k) => all.filter((m) => k === "その他" ? !MAKER_LIST.includes(m.maker) : m.maker === k).length;
  const makers = ["", ...MAKER_LIST, ...(cnt("その他") ? ["その他"] : [])];
  box.innerHTML = `
    <h1 class="pg">打ち合わせ<small>${all.length}</small></h1>
    <div class="subseg"><div class="seg"><button data-mm="rec" class="on">記録</button><button data-mm="chk">後悔チェック</button></div></div>
    <div class="btns" style="margin:0 0 12px"><button class="btn pri" id="mtAdd">＋ 記録を追加</button><button class="btn" id="mtNotion">Notionから取り込む</button></div>
    <div class="row" style="margin-bottom:10px"><input type="search" id="mtQ" placeholder="ことばで探す（例：窓、引渡し、断熱）" value="${esc(meetQ)}" style="width:100%;border:0;border-radius:14px;padding:10px 12px;background:#fff"></div>
    <div class="filt">${makers.map((k) => `<button class="tb ${meetMaker === k ? "on" : ""}" data-mk="${esc(k)}">${k ? `${esc(k)} ${cnt(k)}` : "すべて"}</button>`).join("")}</div>
    ${list.length ? `<div class="list">${list.map((m) => {
      const open = (m.todos || []).filter((t) => !t.done).length, au = (m.audio || []).length;
      const hit = q ? (snip(meetBody(m), q) || snip(m.transcript || "", q) || snip(meetText(m), q)) : "";
      return `<button class="li mtli" data-mt="${esc(m.id)}"><span class="lic">${au ? "🎙" : "📝"}</span><span style="min-width:0"><small>${fdate(m.date)}${m.maker ? `・<b class="mk">${esc(m.maker)}</b>` : ""}</small><b>${esc(m.title || "（タイトルなし）")}</b><small class="clamp">${hit || esc((m.summary || "").slice(0, 90))}</small><span>${au ? `<span class="tag">録音 ${au}</span> ` : ""}${open ? `<span class="tag sell">宿題 ${open}</span>` : ""}</span></span><span class="chev">›</span></button>`;
    }).join("")}</div>`
      : `<div class="card"><p class="hint">${all.length ? "見つかりませんでした。ほかのことばで探してみてください。" : "ハウスメーカーとの打ち合わせの録音とまとめを、ここに残せます。「Notionから取り込む」で、議事録アプリで録った打ち合わせをまとめて入れられます。"}</p></div>`}
    <p class="hint" style="margin-top:12px">打ち合わせの記録は家族のアカウントとも共有されます。${session ? "" : "使うには右上の⚙︎（設定）でログインしてください。"}</p>`;
  $("#mtAdd").onclick = () => { if (!session) return toast("記録を残すにはログインが必要です（右上の⚙︎）", "ng"); const m = { id: uid(), date: new Date(Date.now() + 9 * 3600e3).toISOString().slice(0, 10), maker: meetMaker && meetMaker !== "その他" ? meetMaker : "", title: "", summary: "", decisions: [], todos: [], audio: [], updated: Date.now() }; MT()[m.id] = m; meetOpen = m.id; meetEdit = true; renderMeets(); };
  $("#mtNotion").onclick = () => notionImportFlow();
  const qi = $("#mtQ"); let qt = null;
  qi.oninput = () => { clearTimeout(qt); qt = setTimeout(() => { meetQ = qi.value; renderMeets(); const n = $("#mtQ"); n.focus(); n.setSelectionRange(n.value.length, n.value.length); }, 250); };
  $$("[data-mk]").forEach((b) => b.onclick = () => { meetMaker = b.dataset.mk; renderMeets(); });
  $$("[data-mm]", box).forEach((b) => b.onclick = () => { meetMode = b.dataset.mm; renderMeets(); });
  $$("[data-mt]").forEach((b) => b.onclick = () => { meetOpen = b.dataset.mt; meetEdit = false; renderMeets(); $("#v-meet .scroll").scrollTop = 0; });
}
const lines = (s) => String(s || "").split("\n").map((x) => x.replace(/^[・\-•\s]+/, "").trim()).filter(Boolean);
const ul = (a) => `<ul class="mtul">${a.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>`;
function sec(title, inner, open = true) { return `<details class="card mtsec" ${open ? "open" : ""}><summary><h3>${title}</h3></summary>${inner}</details>`; }
function renderMeet(m) {
  const box = $("#meets"); const q = meetQ.trim();
  if (meetEdit) {
    box.innerHTML = `
      <div class="btns" style="margin:0 0 10px"><button class="btn" id="mtBack">‹ もどる</button></div>
      <div class="card form">
        <div class="row2"><div><label>日付</label><input type="date" id="meD" value="${esc((m.date || "").slice(0, 10))}"></div>
        <div><label>ハウスメーカー</label><select id="meM">${["", ...MAKER_LIST, ...(m.maker && !MAKER_LIST.includes(m.maker) ? [m.maker] : [])].map((k) => `<option value="${esc(k)}" ${m.maker === k ? "selected" : ""}>${k ? esc(k) : "（なし・その他）"}</option>`).join("")}</select></div></div>
        <div class="row"><label>タイトル</label><input id="meT" value="${esc(m.title || "")}" placeholder="例：プランの打ち合わせ（2回目）"></div>
        <div class="row"><label>まとめ</label><textarea id="meS" rows="5" placeholder="打ち合わせの要点">${esc(m.summary || "")}</textarea></div>
        <div class="row"><label>決まったこと（1行に1つ）</label><textarea id="meDec" rows="4" placeholder="例：LDKの壁を北に455mm動かす（収納を広げるため）">${esc((m.decisions || []).join("\n"))}</textarea></div>
        <div class="row"><label>宿題・確認すること（1行に1つ）</label><textarea id="meTodo" rows="4">${esc((m.todos || []).map((t) => t.task).join("\n"))}</textarea></div>
        <div class="row"><label>メモ</label><textarea id="meMemo" rows="3">${esc(m.memo || "")}</textarea></div>
        <button class="btn pri big" id="meSave">保存</button>
        ${m.notion_id ? `<p class="hint">Notionから取り込んだ記録です。ここで直しても、Notionのページは変わりません。</p>` : ""}
      </div>`;
    $("#mtBack").onclick = () => { if (!m.title && !m.summary && !(m.audio || []).length && !m.notion_id && !m.updated2) { delete MT()[m.id]; meetOpen = null; } meetEdit = false; renderMeets(); };
    $("#meSave").onclick = () => {
      const old = new Map((m.todos || []).map((t) => [t.task, t.done]));
      Object.assign(m, { date: $("#meD").value, maker: $("#meM").value, title: $("#meT").value.trim(), summary: $("#meS").value.trim(), decisions: lines($("#meDec").value), todos: lines($("#meTodo").value).map((task) => ({ task, done: !!old.get(task) })), memo: $("#meMemo").value.trim(), updated2: true });
      meetEdit = false; meetTouch(m); toast("保存しました"); renderMeets();
    };
    return;
  }
  const au = m.audio || [], pend = au.filter((a) => !a.path).length;
  const hl = (s) => q ? esc(s).split(esc(q)).join(`<mark>${esc(q)}</mark>`) : esc(s);
  const ulh = (a) => `<ul class="mtul">${a.map((x) => `<li>${hl(x)}</li>`).join("")}</ul>`;
  const tHits = q && m.transcript ? (() => { const out = []; const low = m.transcript.toLowerCase(), ql = q.toLowerCase(); let i = low.indexOf(ql); while (i >= 0 && out.length < 8) { out.push(snip(m.transcript.slice(Math.max(0, i - 60), i + q.length + 60), q, 60)); i = low.indexOf(ql, i + q.length + 60); } return out; })() : [];
  box.innerHTML = `
    <div class="btns" style="margin:0 0 10px"><button class="btn" id="mtBack">‹ 一覧</button><button class="btn" id="mtEdit" style="margin-left:auto">直す</button></div>
    <div class="card"><small class="hint">${fdate(m.date)}${m.duration ? `・録音 ${esc(m.duration)}` : ""}</small>
      <h2 style="margin:2px 0 6px;font-size:19px">${esc(m.title || "（タイトルなし）")}</h2>
      <div>${m.maker ? `<span class="tag placed">${esc(m.maker)}</span> ` : ""}${m.counterpart ? `<span class="hint">${esc(m.counterpart)}</span>` : ""}</div>
      ${m.summary ? `<p style="margin:10px 0 0;white-space:pre-wrap">${hl(m.summary)}</p>` : ""}
      ${m.memo ? `<p class="hint" style="white-space:pre-wrap;margin-top:8px">メモ：${hl(m.memo)}</p>` : ""}
    </div>
    <div class="card"><h3>録音${au.length ? `<small class="hint"> ${au.length}本</small>` : ""}</h3>
      ${au.length ? `<audio id="mtAudio" controls preload="none" style="width:100%"></audio>
        <div class="mtparts">${au.map((a, k) => `<button class="tb" data-play="${k}" ${a.path ? "" : "disabled"}>${au.length > 1 ? `${k + 1}/${au.length}` : "▶ 再生"}</button>`).join("")}</div>
        ${au.length > 1 ? `<p class="hint">1本目を押すと、終わったら次の本に続けて再生します。</p>` : ""}` : `<p class="hint">まだ録音がありません。</p>`}
      ${pend ? `<button class="btn pri" id="mtCopy">Notionから録音を写す（残り ${pend}本）</button>` : ""}
      <label class="btn" style="display:inline-block;margin-top:6px">＋ 録音ファイルを足す<input type="file" id="mtUp" accept="audio/*,.m4a,.mp3,.wav,.aac" multiple class="hidden"></label>
    </div>
    ${tHits.length ? sec(`文字起こしの「${esc(q)}」`, `<ul class="mtul">${tHits.map((h) => `<li>${h}</li>`).join("")}</ul>`) : ""}
    ${(m.decisions || []).length ? sec("決まったこと", ulh(m.decisions)) : ""}
    ${sec(`宿題・確認すること${(m.todos || []).length ? `<small class="hint"> 残り ${(m.todos || []).filter((t) => !t.done).length}</small>` : ""}`, (m.todos || []).length ? `<div class="mttodo">${m.todos.map((t, k) => `<label><input type="checkbox" data-td="${k}" ${t.done ? "checked" : ""}><span class="${t.done ? "done" : ""}">${hl(t.task)}</span></label>`).join("")}</div>` : `<p class="hint">「直す」で足せます。</p>`)}
    ${(m.money || []).length ? sec("金額・条件", ulh(m.money)) : ""}
    ${(m.pros || []).length ? sec("良い点", ulh(m.pros), false) : ""}
    ${(m.cons || []).length ? sec("気になる点", ulh(m.cons), false) : ""}
    ${(m.qa || []).length ? sec("質疑応答", m.qa.map((x) => `<p style="margin:6px 0"><b>Q. ${hl(x.q)}</b><br>${hl(x.a)}</p>`).join(""), false) : ""}
    ${(m.proposal || []).length ? sec("説明された内容", m.proposal.map((g) => `${g.heading ? `<h4 style="margin:10px 0 2px">${hl(g.heading)}</h4>` : ""}${ulh(g.points)}`).join(""), false) : ""}
    ${(m.extra || []).filter((g) => g.points.length).map((g) => sec(esc(g.heading), ulh(g.points), false)).join("")}
    ${m.transcript ? sec("文字起こし全文", `<p style="white-space:pre-wrap;font-size:13px;line-height:1.8">${hl(m.transcript)}</p>`, false) : ""}
    <div class="btns">${m.notion_url ? `<a class="btn" href="${esc(m.notion_url)}" target="_blank" rel="noopener">Notionで開く</a>` : ""}<button class="btn danger" id="mtDel">この記録を消す</button></div>`;
  $("#mtBack").onclick = () => { meetOpen = null; if (meetBackTo) { meetMode = meetBackTo; meetBackTo = ""; } renderMeets(); };
  $("#mtEdit").onclick = () => { meetEdit = true; renderMeets(); };
  $$("[data-td]").forEach((c) => c.onchange = () => { m.todos[+c.dataset.td].done = c.checked; meetTouch(m); renderMeet(m); });
  $("#mtDel").onclick = () => modal("この記録を消しますか？", `<p>「${esc(m.title || "この打ち合わせ")}」の記録${au.some((a) => a.path) ? "と録音" : ""}を消します。${m.notion_id ? "Notionのページは消えません。" : ""}家族の端末からも消えます。</p>`, [["no", "やめる", ""], ["del", "消す", "danger"]], async (a) => {
    if (a !== "del") return;
    const paths = au.map((x) => x.path).filter(Boolean);
    if (paths.length && sb && session) await sb.storage.from("house-builder").remove(paths).catch(() => {});
    delete MT()[m.id]; saveDB(); pushMeet(m.id); meetOpen = null; renderMeets(); toast("消しました");
  });
  const player = $("#mtAudio");
  let curK = -1;
  const play = async (k) => {
    const a = au[k]; if (!a?.path || !sb) return;
    const { data, error } = await sb.storage.from("house-builder").createSignedUrl(a.path, 3600);
    if (error) return toast("録音を開けませんでした：" + error.message, "ng");
    curK = k; player.src = data.signedUrl; player.play().catch(() => {});
    $$("[data-play]").forEach((b) => b.classList.toggle("on", +b.dataset.play === k));
  };
  if (player) player.onended = () => { const n = au.findIndex((a, k) => k > curK && a.path); if (n >= 0) play(n); };
  $$("[data-play]").forEach((b) => b.onclick = () => play(+b.dataset.play));
  const cp = $("#mtCopy"); if (cp) cp.onclick = () => copyAudio(m);
  $("#mtUp").onchange = async (e) => {
    const files = [...e.target.files]; if (!files.length) return;
    if (!sb || !session) return toast("録音を足すにはログインが必要です", "ng");
    if (!(await ensureMember())) return;
    busy("録音を保存しています…");
    try {
      for (let k = 0; k < files.length; k++) {
        const f = files[k]; busyMsg(`録音を保存しています…（${k + 1}/${files.length}）`);
        if (f.size > 50 * 1024 * 1024) { toast(`${f.name} は50MBを超えるので入れられませんでした`, "ng"); continue; }
        const ext = (f.name.split(".").pop() || "m4a").toLowerCase().replace(/[^a-z0-9]/g, "") || "m4a";
        const path = `meetings/${m.id}/u${Date.now().toString(36)}${k}.${ext}`;
        const { error } = await sb.storage.from("house-builder").upload(path, f, { contentType: f.type || "audio/mp4", upsert: false });
        if (error) throw error;
        (m.audio ||= []).push({ name: f.name, path, size: f.size, user: true });
        meetTouch(m);
      }
      unbusy(); toast("録音を足しました"); renderMeet(m);
    } catch (err) { unbusy(); toast("録音を保存できませんでした：" + (err.message || err), "ng"); renderMeet(m); }
  };
}

// ───────── 後悔ポイントのチェック（打合せタブの中）─────────
// 家を建てた人がよく「ここ失敗した」と言う所を、決めたかどうかで追う。
// 打ち合わせの記録（決まったこと・宿題・まとめ・文字起こし）と今の間取りから、話に出たか・間取りにあるかを自動で示す
// 印（決めた／関係なし）とメモは hb_meetings の id「meta_check」に置き、家族で共有する
const REGRET_SRC = { name: "アットホーム「注文住宅で後悔したこと」アンケート（2024年4月・インターネット調査）", url: "https://www.athome.co.jp/contents/custom/build-experience/regret/", top: "上位は 間取り・設備・収納が少ない・コンセントの位置や数・窓の位置や数や大きさ" };
const RG = [
  ["電気・コンセント", [
    ["c1", "コンセントの位置と数", "家具を置いたあとに隠れない所か。ベッドの横・ダイニング・キッチンの作業台・洗面台まわり", "コンセント"],
    ["c2", "掃除機・充電用のコンセント", "廊下・階段・玄関にも。ロボット掃除機の基地の場所", "コンセント|充電|ロボット掃除機|ルンバ"],
    ["c3", "照明とスイッチの場所", "帰ってきて最初に押す所、階段の上と下（3路）、寝る前に消す所", "照明|スイッチ|ダウンライト|ライト"],
    ["c4", "テレビ・ネットの配線", "テレビの位置、LANの差し込み口、Wi‑Fiルーターを置く所", "LAN|Wi-?Fi|ワイファイ|ルーター|テレビ|配線|光回線|ネット"],
    ["c5", "外のコンセント", "駐車場（電気自動車の充電）・庭・ベランダ", "外部コンセント|屋外コンセント|防水コンセント|EV|電気自動車"],
  ]],
  ["収納", [
    ["s1", "収納の量と場所", "使う場所の近くにあるか。延床の10〜15%が目安", "収納|クローゼット|物入", (p) => { const s = stats(p); const st = p.floors.flatMap((f) => f.rooms).filter((r) => rt(r.type).cat === "store").reduce((a, r) => a + r.w * r.h, 0); return s.total > 0 ? `今の間取りの収納率 ${fmt(st / s.total * 100)}%` : ""; }],
    ["s2", "収納の奥行き", "深すぎると奥が使えず、浅すぎると入らない。入れる物を決めてから", "奥行"],
    ["s3", "玄関の収納", "靴だけでなくベビーカー・外遊び道具・コートの置き場", "シューズ|玄関収納|SIC|土間収納|下足", (p) => roomHas(p, ["SIC"]) ? "今の間取りにSIC（シューズクローク）あり" : "今の間取りにSICはありません"],
    ["s4", "パントリー（食品の買い置き）", "キッチンから近いか。冷蔵庫・ゴミ箱の置き場と一緒に", "パントリー|食品庫|食器棚", (p) => roomHas(p, ["パントリー"]) ? "今の間取りにパントリーあり" : "今の間取りにパントリーはありません"],
    ["s5", "掃除用具・日用品の置き場", "掃除機・ストック・リネン類をしまう所", "掃除用具|日用品|リネン|ストック"],
  ]],
  ["窓・日当たり", [
    ["w1", "窓の位置と大きさ", "隣の家の窓と向かい合わないか。目隠しや曇りガラスにする窓", "窓|曇り|型ガラス|すりガラス|目隠し"],
    ["w2", "西日と夏の暑さ", "西や南の大きな窓に、ひさし・遮熱ガラス・外のシェード", "西日|遮熱|ひさし|庇|シェード|日射"],
    ["w3", "カーテン・ブラインド", "付け方（カーテンレールか、天井付けか）と費用が見積もりに入っているか", "カーテン|ブラインド|ロールスクリーン"],
    ["w4", "暗くなる部屋がないか", "北側・1階・隣が近い部屋の明るさ", "採光|暗い|日当たり|明るさ"],
  ]],
  ["動線・家事", [
    ["d1", "洗濯の動線（洗う・干す・しまう）", "洗濯機から干す所、しまう所までの距離。雨の日の干し場", "洗濯|物干|ランドリー|乾燥機|ガス乾燥", (p) => roomHas(p, ["ランドリー"]) ? "今の間取りにランドリーあり" : ""],
    ["d2", "キッチンの通路と作業スペース", "2人で立てる幅か、食洗機・カップボード・ゴミ箱の位置", "キッチン|カップボード|食洗|通路"],
    ["d3", "ゴミの置き場", "家の中で分別して置く所、出す日まで外に置く所", "ゴミ"],
    ["d4", "階段と上り下り", "3階建てで毎日何回上り下りするか。洗濯・寝る・トイレの階", "階段|上り下り|昇り降り|エレベーター|ホームエレベーター"],
  ]],
  ["水まわり", [
    ["m1", "トイレの数と場所", "来客時の気まずさ、寝室の近くの音、朝の混雑", "トイレ", (p) => { const n = p.floors.flatMap((f) => f.rooms).filter((r) => r.type === "トイレ").length; return `今の間取りのトイレ ${n}か所`; }],
    ["m2", "洗面所と脱衣所を分けるか", "家族がお風呂の間も洗面台を使えるか", "洗面|脱衣"],
    ["m3", "お風呂の広さ・換気・乾燥", "浴槽の大きさ、浴室乾燥、窓のあるなし", "浴室|お風呂|風呂|浴槽|ユニットバス"],
  ]],
  ["音・視線", [
    ["p1", "寝室・子ども部屋の音", "上の階の足音、トイレや洗濯機の音が寝室に響かないか", "防音|遮音|足音|音が"],
    ["p2", "来客の視線", "玄関やリビングから見える範囲。洗面所・キッチンが丸見えにならないか", "視線|来客|丸見え"],
    ["p3", "賃貸部分との音と出入り", "賃貸と住まいの間の壁・床、玄関や郵便受けの分け方", "賃貸|入居者|界壁|遮音"],
  ]],
  ["外まわり", [
    ["o1", "駐車場の広さと出しやすさ", "台数、ドアを開ける余裕、前の道路の幅", "駐車|カーポート|車庫|車"],
    ["o2", "外構の費用", "フェンス・土間コンクリート・植栽が見積もりに入っているか", "外構|フェンス|植栽|植木|土間"],
    ["o3", "室外機・給湯器の位置", "隣の家の窓の前にならないか、音と熱", "室外機|給湯器"],
    ["o4", "宅配ボックス・ポスト", "置き場所と、賃貸の入居者用の分", "宅配|ポスト|郵便"],
    ["o5", "ベランダの広さ・向き・防水", "本当に干すか、防水のメンテナンス費用", "ベランダ|バルコニー|防水", (p) => roomHas(p, ["バルコニー"]) ? "今の間取りにバルコニーあり" : ""],
  ]],
  ["設備・性能", [
    ["e1", "冷暖房の効き", "エアコンの台数と位置、吹抜や階段まわりの寒さ・暑さ", "エアコン|冷暖房|空調|吹抜|全館"],
    ["e2", "断熱・気密の数値", "UA値・C値、気密測定をするか、断熱材の種類と厚さ", "断熱|UA|C値|気密"],
    ["e3", "換気の方式", "第1種か第3種か、フィルター掃除のしやすさ", "換気"],
    ["e4", "床暖房・給湯", "床暖房の要否、給湯器の種類（エコキュートなど）と置き場", "床暖|給湯|エコキュート|エコジョーズ"],
    ["e5", "太陽光・蓄電池", "載せるか、載せるなら容量と費用、屋根の形", "太陽光|蓄電池|ソーラー|パネル"],
  ]],
  ["お金・契約", [
    ["f1", "見積もりの「別途」「暫定」", "地盤改良・水道の引き込み・近隣対策など、あとで増える所の金額", "別途|暫定|地盤改良|水道加入"],
    ["f2", "オプションで予算を超えないか", "標準とオプションの線引き、追加の合計", "オプション|追加|予算|標準仕様"],
    ["f3", "引渡しの時期と引っ越し", "今の家の家賃・更新、子どもの学校の区切り", "引渡|引き渡|着工|竣工|工期"],
    ["f4", "保証とメンテナンス費用", "何年保証か、外壁・防水の塗り直しの時期と費用", "保証|メンテナンス|点検|塗り直"],
    ["f5", "間取りを確定する時期", "構造計算のあとの変更はやり直し費用がかかる", "構造計算|プラン確定|変更契約|確定"],
  ]],
];
let chkOnlyOpen = false;
const roomHas = (p, types) => p.floors.some((f) => f.rooms.some((r) => types.includes(r.type)));
const chkData = () => (MT().meta_check ||= { id: "meta_check", meta: true, items: {}, updated: 0 });
const isMeetRec = (m) => m && !m.meta && !String(m.id).startsWith("meta_");
// 打ち合わせの記録の中でその項目が出てきた所を探す（強い順：決まったこと → 宿題 → まとめなど → 文字起こし）
function regretHits(kw) {
  const re = new RegExp(kw, "i"); const out = [];
  for (const m of Object.values(MT()).filter(isMeetRec)) {
    const look = [["決まったこと", m.decisions || [], 3], ["宿題", (m.todos || []).map((t) => (t.done ? "（済）" : "") + t.task), 2], ["まとめ", [m.summary, m.memo, ...(m.money || []), ...(m.pros || []), ...(m.cons || []), ...(m.qa || []).flatMap((x) => [x.q, x.a]), ...(m.proposal || []).flatMap((g) => g.points)].filter(Boolean), 1]];
    let best = null;
    for (const [where, arr, w] of look) { const t = arr.find((x) => re.test(x)); if (t && (!best || w > best.w)) best = { where, text: t, w }; }
    if (!best && m.transcript && re.test(m.transcript)) { const i = m.transcript.search(re); best = { where: "文字起こし", text: m.transcript.slice(Math.max(0, i - 40), i + 60), w: 0 }; }
    if (best) out.push({ m, ...best });
  }
  return out.sort((a, b) => b.w - a.w || String(b.m.date).localeCompare(String(a.m.date)));
}
function renderRegret(box) {
  const C = chkData(); const items = RG.flatMap(([cat, xs]) => xs.map((x) => ({ cat, id: x[0], title: x[1], hint: x[2], kw: x[3], plan: x[4] })));
  const st = (it) => C.items[it.id]?.s || "";
  const n = { done: items.filter((it) => st(it) === "done").length, na: items.filter((it) => st(it) === "na").length };
  const open = items.length - n.done - n.na;
  const nRec = Object.values(MT()).filter(isMeetRec).length;
  box.innerHTML = `
    <h1 class="pg">打ち合わせ</h1>
    <div class="subseg"><div class="seg"><button data-mm="rec">記録</button><button data-mm="chk" class="on">後悔チェック</button></div></div>
    <div class="card"><p style="margin:0">家を建てた人がよく「ここで失敗した」と言う所です。<b>まだ決めていない ${open}件</b>・決めた ${n.done}件・関係なし ${n.na}件</p>
      <p class="hint">${nRec ? `打ち合わせの記録${nRec}件と今の間取り「${esc(P.name)}」から、話に出た所に印を出しています。話に出ただけでは「決めた」にならないので、決めたら自分で印をつけてください。` : "打ち合わせの記録を入れると、話に出た所に印が出ます。"}</p>
      <div class="btns"><button class="btn pri" id="rgCopy">次の打ち合わせで聞くことをコピー</button><button class="tb ${chkOnlyOpen ? "on" : ""}" id="rgOpen">まだ決めていない所だけ</button></div>
      <p class="hint" style="margin-top:8px">項目は一般的な家づくりの注意点をまとめたものです。参考：<a href="${REGRET_SRC.url}" target="_blank" rel="noopener">${esc(REGRET_SRC.name)}</a>（${esc(REGRET_SRC.top)}）</p></div>
    ${RG.map(([cat]) => {
      const xs = items.filter((it) => it.cat === cat && (!chkOnlyOpen || !st(it)));
      if (!xs.length) return "";
      return `<div class="card"><h3>${esc(cat)}</h3>${xs.map((it) => {
        const s = st(it), hits = regretHits(it.kw), pl = it.plan ? it.plan(P) : "", note = C.items[it.id]?.note || "";
        const h = hits[0];
        return `<div class="rg ${s}"><div class="rgh"><b>${esc(it.title)}</b><span class="rgs">${s === "done" ? "決めた" : s === "na" ? "関係なし" : "まだ"}</span></div>
          <small class="hint">${esc(it.hint)}</small>
          ${pl ? `<div class="rgi">📐 ${esc(pl)}</div>` : ""}
          ${h ? `<button class="rgi rgm" data-rgm="${esc(h.m.id)}">🗒 ${fdate(h.m.date)}${h.m.maker ? `・${esc(h.m.maker)}` : ""}の${h.where}：${esc(h.text.slice(0, 70))}${h.text.length > 70 ? "…" : ""}${hits.length > 1 ? `（ほか${hits.length - 1}件）` : ""}</button>` : ""}
          ${note ? `<div class="rgi">✎ ${esc(note)}</div>` : ""}
          <div class="mtparts"><button class="tb ${s === "done" ? "on" : ""}" data-rs="${it.id}" data-v="done">決めた</button><button class="tb ${s === "na" ? "on" : ""}" data-rs="${it.id}" data-v="na">関係なし</button><button class="tb" data-rn="${it.id}">メモ</button></div></div>`;
      }).join("")}</div>`;
    }).join("") || `<div class="card"><p class="hint">まだ決めていない所はありません。</p></div>`}`;
  $$("[data-mm]", box).forEach((b) => b.onclick = () => { meetMode = b.dataset.mm; renderMeets(); });
  $("#rgOpen").onclick = () => { chkOnlyOpen = !chkOnlyOpen; renderMeets(); };
  const save = () => { C.updated = Date.now(); MT().meta_check = C; saveDB(); pushMeet("meta_check"); };
  $$("[data-rs]", box).forEach((b) => b.onclick = () => { const it = (C.items[b.dataset.rs] ||= {}); it.s = it.s === b.dataset.v ? "" : b.dataset.v; it.at = Date.now(); save(); renderMeets(); });
  $$("[data-rn]", box).forEach((b) => b.onclick = () => {
    const it = (C.items[b.dataset.rn] ||= {}); const t = items.find((x) => x.id === b.dataset.rn);
    const md = modal(esc(t.title), `<div class="form"><label>メモ（決めた内容・理由・聞くこと）</label><textarea id="rgNote" rows="4">${esc(it.note || "")}</textarea></div>`, [["no", "やめる", ""], ["ok", "保存", "pri"]], (a) => { const v = it._tmp; delete it._tmp; if (a === "ok" && v !== undefined) { it.note = v.trim(); save(); renderMeets(); } });
    const ta = $("#rgNote", md); ta.oninput = () => { it._tmp = ta.value; };
  });
  $$("[data-rgm]", box).forEach((b) => b.onclick = () => { meetBackTo = "chk"; meetOpen = b.dataset.rgm; meetEdit = false; renderMeets(); $("#v-meet .scroll").scrollTop = 0; });
  $("#rgCopy").onclick = async () => {
    const lines2 = RG.flatMap(([cat, xs]) => { const o = xs.filter((x) => !C.items[x[0]]?.s); return o.length ? [`【${cat}】`, ...o.map((x) => `・${x[1]}：${x[2]}`)] : []; });
    const text = `次の打ち合わせで確認したいこと（${new Date().toLocaleDateString("ja-JP", { timeZone: "Asia/Tokyo" })}）\n` + lines2.join("\n");
    try { await navigator.clipboard.writeText(text); toast(`まだ決めていない${open}件をコピーしました`); }
    catch { modal("コピーできませんでした", `<p class="hint">下の文を長押しでコピーしてください。</p><textarea style="width:100%;min-height:200px">${esc(text)}</textarea>`); }
  };
}

// Notionの議事録（議事録アプリ）から、家づくりの打ち合わせを取り込む
async function notionImportFlow() {
  if (!session) return toast("取り込むにはログインが必要です（右上の⚙︎）", "ng");
  if (!(await ensureMember())) return;
  busy("Notionの議事録を探しています…");
  let pages = [];
  try { pages = (await callAI({ action: "notionList" })).pages || []; unbusy(); }
  catch (e) { unbusy(); return toast("Notionを読めませんでした：" + e.message, "ng"); }
  const have = new Map(Object.values(MT()).filter((m) => m.notion_id).map((m) => [m.notion_id, m]));
  const fresh = pages.filter((p) => !have.has(p.id));
  const m = modal("Notionから取り込む", `
    <p class="hint">議事録アプリのNotionデータベースから、家づくりの打ち合わせ（ハウスメーカー名や「見積」「間取り」などがタイトルにあるもの）だけを出しています。仕事の議事録は出しません。</p>
    ${pages.length ? `<div class="mtpick">${pages.map((p) => `<label><input type="checkbox" data-pg="${esc(p.id)}" ${have.has(p.id) ? "" : "checked"}><span><small>${fdate(p.date)}${p.maker ? `・${esc(p.maker)}` : ""}・録音 ${p.audio}本${have.has(p.id) ? "・<b>取り込み済み（選ぶと入れ直します）</b>" : ""}</small><b>${esc(p.title)}</b></span></label>`).join("")}</div>` : `<p>家づくりの打ち合わせは見つかりませんでした。</p>`}
    <div class="form" style="margin-top:10px"><label>一覧にないページは、NotionのページのURLを貼って取り込めます</label><input id="pgUrl" placeholder="https://www.notion.so/…"></div>
    <label style="display:flex;gap:8px;align-items:center;margin-top:10px;font-size:13px"><input type="checkbox" id="pgAudio" checked>録音も一緒に写す（1本ずつ写すので少し時間がかかります）</label>`,
    [["no", "やめる", ""], ["go", `取り込む`, "pri"]], async (a) => {
      if (a !== "go") return;
      const ids = [...new Set([...$$("[data-pg]", m).filter((c) => c.checked).map((c) => c.dataset.pg), ...(($("#pgUrl", m).value.match(/[0-9a-f]{32}/i) || [])[0] ? [$("#pgUrl", m).value.match(/[0-9a-f]{32}/i)[0].toLowerCase()] : [])])];
      const withAudio = $("#pgAudio", m).checked;
      if (!ids.length) return toast("取り込むページを選んでください", "ng");
      busy("取り込んでいます…"); let ok = 0; const done = [];
      try {
        for (let k = 0; k < ids.length; k++) {
          busyMsg(`本文を読んでいます…（${k + 1}/${ids.length}）`);
          const { meeting: x } = await callAI({ action: "notionImport", page: ids[k] });
          const old = have.get(x.notion_id);
          const id = old?.id || "n_" + x.notion_id;
          const keepDone = new Map((old?.todos || []).map((t) => [t.task, t.done]));
          const audio = x.audio.map((a) => { const o = (old?.audio || []).find((b) => !b.user && b.i === a.i && b.path); return o ? { ...a, path: o.path, size: o.size } : a; });
          const userAudio = (old?.audio || []).filter((b) => b.user);
          const mt = { ...(old || {}), ...x, id, maker: old?.updated2 ? old.maker : x.maker, todos: x.todos.map((t) => ({ ...t, done: keepDone.has(t.task) ? keepDone.get(t.task) : t.done })), audio: [...audio, ...userAudio], memo: old?.memo || "" };
          meetTouch(mt); done.push(mt); ok++;
        }
        unbusy();
        if (withAudio) for (const mt of done) await copyAudio(mt, true);
        toast(`${ok}件の打ち合わせを取り込みました`); renderMeets();
      } catch (e) { unbusy(); toast(`${ok}件まで取り込みました。続きは止まりました：${e.message}`, "ng"); renderMeets(); }
    });
  if (!fresh.length && pages.length) $(".mb", m).insertAdjacentHTML("afterbegin", `<p class="hint"><b>新しい打ち合わせはありません。</b></p>`);
}
async function copyAudio(m, quiet = false) {
  const todo = (m.audio || []).filter((a) => !a.path && !a.user && a.i != null);
  if (!todo.length || !m.notion_id) return;
  busy(`録音を写しています…（${m.title.slice(0, 16)}）`);
  let n = 0;
  try {
    for (const a of todo) {
      busyMsg(`録音を写しています… ${++n}/${todo.length}（${m.title.slice(0, 16)}）`);
      const r = await callAI({ action: "notionAudio", page: m.notion_id, meeting: m.id, index: a.i });
      a.path = r.path; a.size = r.size; meetTouch(m);
    }
    unbusy(); if (!quiet) toast("録音を写しました");
  } catch (e) { unbusy(); toast(`録音は ${n - 1}/${todo.length} 本まで写しました。「Notionから録音を写す」で続きができます：${e.message}`, "ng"); }
  if (view === "meet") renderMeets();
}

// ───────── 画面切り替え ─────────
let lastMode = "plan", lastCheck = "num", lastBoard = "board";
function setView(v) {
  if (v === "plan" || v === "3d") lastMode = v;
  if (v === "3d" && view !== "3d") { o3.levels = cur + 1; $$("#lvSeg button").forEach((x) => x.classList.toggle("on", +x.dataset.l === o3.levels)); }
  view = v; closeMenu();
  $$(".view").forEach((x) => x.classList.toggle("on", x.id === "v-" + v));
  if (v === "num" || v === "chk" || v === "lay") lastCheck = v;
  if (v === "board" || v === "paint") lastBoard = v;
  const tab = v === "3d" ? "plan" : v === "num" || v === "chk" || v === "lay" ? "check" : v === "paint" ? "board" : v;
  $$(".subseg [data-sub]").forEach((b) => b.classList.toggle("on", b.dataset.sub === v));
  document.body.dataset.view = v;
  $("#setBtn").classList.toggle("on", v === "set");
  $$("#tabbar button").forEach((b) => b.classList.toggle("on", b.dataset.v === tab));
  $$("#modeCtl [data-mode]").forEach((b) => b.classList.toggle("on", b.dataset.mode === v));
  if (v !== "3d") { V3?.stop(); if (V3?.mode === "walk") exitWalk(); }
  if (v === "plan") { if (!V.fitted) fit(); else renderPlan(); renderTray(); }
  if (v === "3d") requestAnimationFrame(show3d);
  if (v === "num") renderNums();
  if (v === "chk") { if (P.review) P.review.stale = P.review.ver !== P.updated; renderChecks(); }
  if (v === "ai") renderAI();
  if (v === "set") renderSettings();
  if (v === "items") renderItems();
  if (v === "land") renderLand();
  if (v === "meet") renderMeets();
  if (v === "equip") EQ.render();
  if (v === "est") ES.render();
  if (v === "board") BD.render();
  if (v === "paint") PT.render();
  if (v === "lay") LY.render();
}
$$("#tabbar button").forEach((b) => b.onclick = () => setView(b.dataset.v === "plan" ? lastMode : b.dataset.v === "check" ? lastCheck : b.dataset.v === "board" ? lastBoard : b.dataset.v));
$$(".subseg [data-sub]").forEach((b) => b.onclick = () => setView(b.dataset.sub));
$("#setBtn").onclick = () => setView(view === "set" ? lastMode : "set");
$$("#modeCtl [data-mode]").forEach((b) => b.onclick = () => setView(b.dataset.mode));
function closeMenu() { $("#menu").classList.add("hidden"); }
$("#moreBtn").onclick = (e) => { e.stopPropagation(); $("#menu").classList.toggle("hidden"); };
document.addEventListener("pointerdown", (e) => { if (!e.target.closest("#menu,#moreBtn")) closeMenu(); });
$("#mUnder").onclick = () => { setView("plan"); showSheet("under"); };
$("#mPng").onclick = () => { closeMenu(); exportPNG(); };
$$(".stabs button[data-s]").forEach((b) => b.onclick = () => showSheet(b.dataset.s));
$("#grip").onclick = () => { const s = $("#sheet"); s.classList.toggle("min"); $("#grip").textContent = s.classList.contains("min") ? "▴" : "▾"; };
$("#undoBtn").onclick = undo; $("#redoBtn").onclick = redo;
$("#ghostBtn").onclick = (e) => { ghost = !ghost; e.currentTarget.classList.toggle("on", ghost); renderPlan(); closeMenu(); };
$("#snapBtn").onclick = (e) => { snapOn = !snapOn; e.currentTarget.classList.toggle("on", snapOn); closeMenu(); toast(snapOn ? "910mm（半間455mm）のマス目にそろえます" : "自由に動かせます（1cm単位）"); };
$("#furnBtn").onclick = toggleFurn;
$("#fitBtn").onclick = () => { closeMenu(); fit(); };
$("#zoomIn").onclick = () => { const b = svg.getBoundingClientRect(); zoomAt(b.left + b.width / 2, b.top + b.height / 2, 1.25); };
$("#zoomOut").onclick = () => { const b = svg.getBoundingClientRect(); zoomAt(b.left + b.width / 2, b.top + b.height / 2, 0.8); };
$("#planBtn").onclick = () => openPlanSheet();
window.addEventListener("pagehide", () => { saveDB(true); pushDirty(); });
document.addEventListener("visibilitychange", () => { if (document.visibilityState === "hidden") { saveDB(true); pushDirty(); } else if (session) pullAll(); });

setInterval(() => { if (session && member && document.visibilityState === "visible" && !drag && !document.querySelector(".modal,.busy")) pullAll(); }, 60000);

// ───────── 起動 ─────────
// 設備くらべ（equip.js）。打合せとは別のファイルに分けている
const EQ = initEquip({ $, $$, esc, toast, busy, busyMsg, unbusy, modal, ensureMember, uid, saveDB, imgToJpeg, loadPdfJs, setSync, DB,
  P: () => P, view: () => view, sb: () => sb, session: () => session, member: () => member });
// 見積もり（estimate.js）。見積書を読み取って、会社どうし・版どうしを比べる
const ES = initEstimate({ $, $$, esc, toast, busy, busyMsg, unbusy, modal, ensureMember, uid, saveDB, imgToJpeg, loadPdfJs, setSync, DB,
  view: () => view, sb: () => sb, session: () => session, member: () => member });
// 土地まるごとチェック（landcheck.js）。土地タブの中に出す
const LC = initLandCheck({ $, $$, esc, toast, busy, unbusy, modal, touch, changed, ZONES, sb: () => sb });
// 好きな部屋ボード（board.js）。設備・打合せとは別のファイル
const BD = initBoard({ $, $$, esc, toast, busy, busyMsg, unbusy, modal, ensureMember, uid, saveDB, setSync, DB,
  view: () => view, sb: () => sb, session: () => session, member: () => member });
// 内装の塗り替えプレビュー（paint.js）。好みタブの「塗り替え」
const PT = initPaint({ $, $$, esc, toast, busy, busyMsg, unbusy, modal, ensureMember, uid, saveDB, setSync, DB,
  view: () => view, sb: () => sb, session: () => session, member: () => member });
// 家具配置チェック（layout.js）。確認タブの「家具配置」と、間取りの「通路」ボタン
const LY = initLayout({ $, $$, esc, toast, busy, unbusy, touch, P: () => P, cur: () => cur, sb: () => sb, renderPlan,
  goto: (fi, go) => { setFloor(fi); if (go) sel = { t: go.t, id: go.id }; setView("plan"); renderPlan(); if (go) { renderSel(); showSheet("sel"); } } });
window.__LY = LY;
renderPickers(); updUndo();
$("#planName").textContent = P.name;
["ghostBtn", "snapBtn", "furnBtn"].forEach((id) => $("#" + id).classList.add("on"));
document.body.dataset.view = view; renderFloorUI(); renderChips(); renderSel(); renderTray(); renderCkDot();
requestAnimationFrame(fit);
initAuth();
if ("serviceWorker" in navigator && location.protocol === "https:" && !location.hostname.endsWith("claude.ai")) navigator.serviceWorker.register("sw.js").catch(() => {});
// 動作確認用
window.__hb = { get P() { return P; }, INV, stats, runChecks, setView, setFloor, planFromAIWith, applyResult, readResult, CUSTOM, DB, addFurn, renderFurnPane, startWalk, furnPreview, modal };
