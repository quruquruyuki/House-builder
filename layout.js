// ───────── 家具配置チェック（確認タブの「家具配置」と、間取りの「通路」ボタン） ─────────
// 置いた家具の寸法から、次のことを計算で調べる（AIは使わない。AIは講評と言い換えだけ）
//  ・玄関・階段から各部屋・家具の前まで通れるか、いちばん狭い所は何cmか（5cmのマス目で、通れる幅がいちばん広い道を探す）
//  ・家具の前に立つ・引き出しを開ける・いすを引く奥行きがあるか（家具の面からまっすぐ先の家具・壁までの距離）
//  ・開き戸が何度まで開くか（扉が回る範囲に家具があるか）、引き戸・ドアの前があいているか
//  ・窓の前を背の高い家具がふさいでいないか
// 壁の厚みは片側6cm（WT/2）を引いて「内のり」で測る。数字は目安で、実際の幅木・巾木・取っ手の出っぱりなどは入っていない。
// AIの講評は Edge Function「house-builder-layout」（ほかの関数とは別）。結果は案（P.layoutReview）に入り、案といっしょに保存される。
import { FURN, INV, WT, fdim, odim, fbox, wallSegs, isOut } from "./consts.js";

const RES = 0.05, HALF = WT / 2, CAP = 2.0;
export const NG_W = 0.45, WARN_W = 0.6, MIN_PASS = 0.2; // 20cm未満は人は通れないものとして扱う // 通れる幅：45cm未満は横向きでやっと、60cm未満は狭い
// 家具の使う面と、面の前に要る奥行き（m）の目安。回転0で正面（front）は下（南）向き
const ACC = {
  sofa:     { faces: ["front"], min: 0.3, ok: 0.45, why: "座る・ローテーブルとの間" },
  bed:      { faces: ["left", "right"], any: true, min: 0.5, ok: 0.6, why: "ベッドの横に立つ・シーツを替える" },
  dining:   { faces: ["front", "back"], min: 0.6, ok: 0.75, why: "いすを引いて座る" },
  desk:     { faces: ["front"], min: 0.6, ok: 0.75, why: "いすを引いて座る" },
  fridge:   { faces: ["front"], min: 0.7, ok: 0.9, why: "扉を開けて前に立つ" },
  washer:   { faces: ["front"], min: 0.6, ok: 0.75, why: "ふたを開けて洗濯物を出し入れ" },
  kitchen:  { faces: ["front"], min: 0.8, ok: 0.9, why: "料理をする通路" },
  cupboard: { faces: ["front"], min: 0.6, ok: 0.9, why: "引き出し・扉を開けて前に立つ" },
  wardrobe: { faces: ["front"], min: 0.6, ok: 0.9, why: "引き出し・扉を開けて前に立つ" },
  shelf:    { faces: ["front"], min: 0.45, ok: 0.6, why: "本や物を出し入れ" },
  tv:       { faces: ["front"], min: 0.3, ok: 0.45, why: "引き出し・配線" },
  vanity:   { faces: ["front"], min: 0.6, ok: 0.75, why: "顔を洗う・歯をみがく" },
  toilet:   { faces: ["front"], min: 0.45, ok: 0.6, why: "座る・立ち上がる" },
  piano:    { faces: ["front"], min: 0.8, ok: 1.0, why: "いすを置いて弾く" },
  mirror:   { faces: ["front"], min: 0.6, ok: 1.0, why: "離れて全身を見る" },
};
export const ACC_LIST = ACC;
const FACE = { front: [0, 1], back: [0, -1], left: [-1, 0], right: [1, 0] };
const SKIP_OBST = new Set(["car", "carK"]);
const OPEN_T = ["玄関", "ホール", "廊下", "階段", "LDK", "リビング", "ダイニング", "キッチン"];
const NO_ENTER = ["玄関", "階段", "吹抜", "収納", "SIC", "パントリー", "備蓄倉庫", "蓄電池置場", "宅配ボックス", "小屋裏収納"];
const kindOf = (o) => (o.inv && INV[o.inv] ? INV[o.inv].kind : o.kind) || "";
function accOf(o) {
  const k = String(kindOf(o));
  if (k.startsWith("custom:")) return null;
  if (/^sofa/.test(k)) return ACC.sofa;
  if (/^bed/.test(k)) return ACC.bed;
  if (/^dining/.test(k)) return ACC.dining;
  if (/^kitchen/.test(k)) return ACC.kitchen;
  return ACC[k] || null;
}
const cm = (m) => Math.round(m * 100);
const rotV = ([x, y], deg) => { const a = (deg * Math.PI) / 180, c = Math.round(Math.cos(a) * 1e6) / 1e6, s = Math.round(Math.sin(a) * 1e6) / 1e6; return [x * c - y * s, x * s + y * c]; };

// ── 準備：壁（ドア・引き戸の所は抜く）と家具の箱 ──
export function prep(p, fi) {
  const f = p.floors[fi] || { rooms: [], furn: [], open: [] };
  const rooms = f.rooms.filter((r) => !isOut(r) && r.type !== "吹抜");
  const fs = f.furn.filter((o) => !SKIP_OBST.has(o.kind) && !SKIP_OBST.has(kindOf(o)));
  const boxes = fs.map((o, i) => ({ o, i, b: fbox(o), d: fdim(o) }));
  const doors = f.open.map((o, i) => ({ o, i, d: odim(o) })).filter((x) => x.d.t !== "win");
  const wins = f.open.map((o) => ({ o, d: odim(o) })).filter((x) => x.d.t === "win");
  // 玄関・ホール・廊下・階段・LDKどうしで、ドアのない境目は、つながっている（壁がない）ものとして見る
  const opens = [];
  const OT = (r) => OPEN_T.includes(r.type), near = (a, b) => Math.abs(a - b) < 0.005;
  for (let i = 0; i < rooms.length; i++) for (let j = i + 1; j < rooms.length; j++) {
    const A = rooms[i], B = rooms[j]; if (!OT(A) || !OT(B)) continue;
    for (const [dir, c, a, b] of [
      ["h", near(A.y + A.h, B.y) ? B.y : near(B.y + B.h, A.y) ? A.y : null, Math.max(A.x, B.x), Math.min(A.x + A.w, B.x + B.w)],
      ["v", near(A.x + A.w, B.x) ? B.x : near(B.x + B.w, A.x) ? A.x : null, Math.max(A.y, B.y), Math.min(A.y + A.h, B.y + B.h)]]) {
      if (c === null || b - a < 0.3) continue;
      const hasDoor = f.open.some((o) => odim(o).t !== "win" && ((((o.rot || 0) % 180) + 180) % 180 === 0) === (dir === "h") && Math.abs((dir === "h" ? o.y : o.x) - c) < 0.16 && (dir === "h" ? o.x : o.y) > a && (dir === "h" ? o.x : o.y) < b);
      if (!hasDoor) opens.push({ dir, c, a, b, names: [A.name, B.name] });
    }
  }
  const holes = (dir, c) => opens.filter((q) => q.dir === dir && Math.abs(q.c - c) < 0.005).map((q) => [q.a, q.b]).concat(doors.filter(({ o }) => ((((o.rot || 0) % 180) + 180) % 180 === 0) === (dir === "h") && Math.abs((dir === "h" ? o.y : o.x) - c) < 0.16)
    .map(({ o, d }) => { const m = dir === "h" ? o.x : o.y; return [m - d.w / 2, m + d.w / 2]; }));
  const pieces = [];
  for (const s of wallSegs(rooms)) {
    let parts = [[s.s, s.e]];
    for (const [a, b] of holes(s.dir, s.c)) parts = parts.flatMap(([x, y]) => (b <= x || a >= y ? [[x, y]] : [[x, a], [b, y]].filter(([u, v]) => v - u > 0.005)));
    for (const [a, b] of parts) pieces.push({ dir: s.dir, c: s.c, s: a, e: b });
  }
  const roomAt = (x, y) => rooms.find((r) => x > r.x && x < r.x + r.w && y > r.y && y < r.y + r.h) || null;
  return { f, rooms, fs, boxes, doors, wins, pieces, roomAt, opens };
}

// まっすぐ先の家具・壁までの距離（m）と、当たったものの名前
function ray(ctx, x, y, dx, dy, self) {
  let best = CAP, by = "";
  const along = dx !== 0, pp = along ? y : x, q0 = along ? x : y, sg = along ? dx : dy;
  for (const { b, d, i } of ctx.boxes) {
    if (i === self) continue;
    const lo = along ? b.x : b.y, hi = lo + (along ? b.w : b.h), plo = along ? b.y : b.x, phi = plo + (along ? b.h : b.w);
    if (pp <= plo + 1e-4 || pp >= phi - 1e-4) continue;
    if (sg > 0 ? hi <= q0 + 1e-4 : lo >= q0 - 1e-4) continue;
    const dd = Math.max(0, sg > 0 ? lo - q0 : q0 - hi);
    if (dd < best) { best = dd; by = d.n; }
  }
  for (const w of ctx.pieces) {
    if (w.dir !== (along ? "v" : "h")) continue;
    if (pp <= w.s + 1e-4 || pp >= w.e - 1e-4) continue;
    if (sg > 0 ? w.c + HALF <= q0 + 1e-4 : w.c - HALF >= q0 - 1e-4) continue;
    const dd = Math.max(0, sg > 0 ? w.c - HALF - q0 : q0 - (w.c + HALF));
    if (dd < best) { best = dd; by = "壁"; }
  }
  return { d: best, by };
}
// 面の前の奥行き：面にそって5cmごとに測り、幅U（最大60cm）が続けて取れるいちばん深い所
function faceDepth(ctx, it, face) {
  const { b } = it; const [dx, dy] = rotV(FACE[face], it.o.rot || 0);
  const along = dx !== 0; // 面の向き（x方向に向く＝縦の面）
  const s0 = along ? b.y : b.x, s1 = s0 + (along ? b.h : b.w), q = along ? (dx > 0 ? b.x + b.w : b.x) : (dy > 0 ? b.y + b.h : b.y);
  const n = Math.max(1, Math.round((s1 - s0) / RES)), st = (s1 - s0) / n;
  const smp = [];
  for (let k = 0; k < n; k++) { const t = s0 + (k + 0.5) * st; smp.push(along ? ray(ctx, q, t, dx, 0, it.i) : ray(ctx, t, q, 0, dy, it.i)); }
  const U = Math.min(s1 - s0, 0.6), m = Math.max(1, Math.min(n, Math.round(U / st)));
  let best = { d: -1, by: "", k: 0 };
  for (let k = 0; k + m <= n; k++) {
    let mn = Infinity, by = "";
    for (let j = k; j < k + m; j++) if (smp[j].d < mn) { mn = smp[j].d; by = smp[j].by; }
    if (mn > best.d) best = { d: mn, by, k };
  }
  const a = s0 + best.k * st, e = a + m * st;
  return { d: best.d, by: best.by, dx, dy, q, s0, s1, a, e, along };
}

// ── 5cmのマス目：通れる幅と、玄関・階段から「いちばん広い道」 ──
export function grid(ctx) {
  const { rooms, boxes, doors, pieces } = ctx; if (!rooms.length) return null;
  const X0 = Math.min(...rooms.map((r) => r.x)) - 0.15, Y0 = Math.min(...rooms.map((r) => r.y)) - 0.15;
  const nx = Math.ceil((Math.max(...rooms.map((r) => r.x + r.w)) + 0.15 - X0) / RES), ny = Math.ceil((Math.max(...rooms.map((r) => r.y + r.h)) + 0.15 - Y0) / RES);
  const N = nx * ny; const free = new Uint8Array(N), own = new Int16Array(N).fill(-3), doorW = new Float32Array(N);
  const cx = (i) => X0 + (i % nx + 0.5) * RES, cy = (i) => Y0 + (Math.floor(i / nx) + 0.5) * RES;
  const rng = (a, b, n) => [Math.max(0, Math.ceil((a) / RES - 0.5)), Math.min(n - 1, Math.floor((b) / RES - 0.5))];
  const fill = (x0, y0, x1, y1, fn) => { const [i0, i1] = rng(x0 - X0, x1 - X0, nx), [j0, j1] = rng(y0 - Y0, y1 - Y0, ny); for (let j = j0; j <= j1; j++) for (let i = i0; i <= i1; i++) fn(j * nx + i); };
  for (const r of rooms) fill(r.x, r.y, r.x + r.w, r.y + r.h, (i) => { free[i] = 1; own[i] = -1; });
  for (const w of pieces) w.dir === "h" ? fill(w.s - HALF, w.c - HALF, w.e + HALF, w.c + HALF, (i) => { free[i] = 0; own[i] = -2; }) : fill(w.c - HALF, w.s - HALF, w.c + HALF, w.e + HALF, (i) => { free[i] = 0; own[i] = -2; });
  // ドア・引き戸の開口は、両側の部屋の中なら通れる（開口の幅を通れる幅の上限にする）
  for (const { o, d } of doors) {
    const hz = ((((o.rot || 0) % 180) + 180) % 180) === 0, a = (hz ? o.x : o.y) - d.w / 2, b = a + d.w, c = hz ? o.y : o.x;
    const inR = (x, y) => rooms.some((r) => x > r.x - 1e-6 && x < r.x + r.w + 1e-6 && y > r.y - 1e-6 && y < r.y + r.h + 1e-6);
    (hz ? (fn) => fill(a + 0.01, c - HALF - 0.01, b - 0.01, c + HALF + 0.01, fn) : (fn) => fill(c - HALF - 0.01, a + 0.01, c + HALF + 0.01, b - 0.01, fn))((i) => {
      if (!inR(cx(i), cy(i))) return; free[i] = 1; own[i] = -1; doorW[i] = Math.max(doorW[i], d.w);
    });
  }
  for (const { b, i: k } of boxes) fill(b.x + 1e-4, b.y + 1e-4, b.x + b.w - 1e-4, b.y + b.h - 1e-4, (i) => { free[i] = 0; own[i] = k; });
  // ふさがったマスまでの距離（ユークリッド距離変換）
  const INF = 1e12, d2 = new Float64Array(N);
  for (let i = 0; i < N; i++) d2[i] = free[i] ? INF : 0;
  const L = Math.max(nx, ny), f1 = new Float64Array(L), d1 = new Float64Array(L), v = new Int32Array(L), z = new Float64Array(L + 1);
  const pass = (n, get, set) => {
    for (let q = 0; q < n; q++) f1[q] = get(q);
    let k = 0; v[0] = 0; z[0] = -INF; z[1] = INF;
    for (let q = 1; q < n; q++) {
      let s = ((f1[q] + q * q) - (f1[v[k]] + v[k] * v[k])) / (2 * q - 2 * v[k]);
      while (s <= z[k]) { k--; s = ((f1[q] + q * q) - (f1[v[k]] + v[k] * v[k])) / (2 * q - 2 * v[k]); }
      k++; v[k] = q; z[k] = s; z[k + 1] = INF;
    }
    k = 0; for (let q = 0; q < n; q++) { while (z[k + 1] < q) k++; const r = v[k]; d1[q] = (q - r) * (q - r) + f1[r]; }
    for (let q = 0; q < n; q++) set(q, d1[q]);
  };
  for (let i = 0; i < nx; i++) pass(ny, (q) => d2[q * nx + i], (q, val) => { d2[q * nx + i] = val; });
  for (let j = 0; j < ny; j++) pass(nx, (q) => d2[j * nx + q], (q, val) => { d2[j * nx + q] = val; });
  const W = new Float32Array(N);
  for (let i = 0; i < N; i++) if (free[i]) { W[i] = Math.max(0, (2 * Math.sqrt(d2[i]) - 1) * RES); if (doorW[i]) W[i] = Math.max(W[i], doorW[i]); }
  return { nx, ny, N, X0, Y0, free, own, W, cx, cy, fill, doorW };
}
export function widest(g, starts) {
  const { N, nx, free, W } = g; const bw = new Float32Array(N).fill(-1), par = new Int32Array(N).fill(-1), ds = new Float32Array(N).fill(1e9);
  const hk = [], hv = [];
  const push = (key, i) => { hk.push(key); hv.push(i); let c = hk.length - 1; while (c > 0) { const p2 = (c - 1) >> 1; if (hk[p2] >= hk[c]) break; [hk[p2], hk[c]] = [hk[c], hk[p2]]; [hv[p2], hv[c]] = [hv[c], hv[p2]]; c = p2; } };
  const pop = () => { const k = hk[0], i = hv[0], lk = hk.pop(), li = hv.pop(); if (hk.length) { hk[0] = lk; hv[0] = li; let c = 0; for (;;) { const l = 2 * c + 1, r = l + 1; let m = c; if (l < hk.length && hk[l] > hk[m]) m = l; if (r < hk.length && hk[r] > hk[m]) m = r; if (m === c) break; [hk[m], hk[c]] = [hk[c], hk[m]]; [hv[m], hv[c]] = [hv[c], hv[m]]; c = m; } } return [k, i]; };
  // 幅が同じなら近い道を選ぶ（遠回りの道に「いちばん狭い所」を取られないように）
  const key = (i) => bw[i] - ds[i] * 1e-5;
  for (const s of starts) if (free[s] && W[s] >= MIN_PASS && W[s] > bw[s]) { bw[s] = W[s]; ds[s] = 0; push(key(s), s); }
  const nb = [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [1, -1], [-1, 1], [-1, -1]];
  while (hk.length) {
    const [k, i] = pop(); if (k < key(i) - 1e-9) continue;
    const x = i % nx, y = (i - x) / nx;
    for (const [ax, ay] of nb) {
      const X = x + ax, Y = y + ay; if (X < 0 || Y < 0 || X >= nx || Y >= g.ny) continue;
      const j = Y * nx + X; if (!free[j] || W[j] < MIN_PASS) continue;
      if (ax && ay && (!free[y * nx + X] || !free[Y * nx + x])) continue;
      const c = Math.min(bw[i], W[j]), dd = ds[i] + (ax && ay ? 1.414 : 1);
      if (c > bw[j] + 1e-6 || (Math.abs(c - bw[j]) <= 1e-6 && dd < ds[j] - 1e-6)) { bw[j] = c; ds[j] = dd; par[j] = i; push(key(j), j); }
    }
  }
  return { bw, par };
}
// 道のいちばん狭い所と、両側でじゃまをしているもの
// いちばん狭い所は「その幅より広い所だけを通って玄関・階段から行ける範囲」と、目的の場所との境目にある
function bfs(g, seeds, ok, stop) {
  const { nx, ny, free } = g, seen = new Int32Array(g.N).fill(-2), q = [];
  for (const s of seeds) if (free[s] && ok(s) && seen[s] === -2) { seen[s] = -1; q.push(s); }
  for (let h = 0; h < q.length; h++) {
    const i = q[h]; if (stop && stop(i)) return { seen, end: i };
    const x = i % nx, y = (i - x) / nx;
    for (const [ax, ay] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const X = x + ax, Y = y + ay; if (X < 0 || Y < 0 || X >= nx || Y >= ny) continue; const j = Y * nx + X; if (seen[j] !== -2 || !free[j] || !ok(j)) continue; seen[j] = i; q.push(j); }
  }
  return { seen, end: -1 };
}
function neckCell(g, path, t, b) {
  const { W } = g, e = 0.012;
  g.aCache ||= new Map(); const kk = Math.round(b * 1000);
  let A = g.aCache.get(kk); if (!A) { A = bfs(g, g.starts, (i) => W[i] > b + e).seen; g.aCache.set(kk, A); }
  const r = bfs(g, [t], (i) => W[i] >= b - e, (i) => A[i] !== -2);
  if (r.end < 0) return -1;
  const cells = []; for (let i = r.end; i >= 0; i = r.seen[i]) if (W[i] < b + e) cells.push(i);
  return cells;
}
export function neck(g, path, t, ctx) {
  let i = t, m = Infinity, at = t; const { W } = g;
  while (i >= 0) { if (W[i] < m - 1e-6) { m = W[i]; at = i; } i = path.par[i]; }
  const cs = neckCell(g, path, t, path.bw[t]);
  const cand = cs.length ? cs.filter((_, k) => k % Math.max(1, Math.floor(cs.length / 40)) === 0) : [at];
  let best = null;
  for (const c of cand) { const q = sides(g, c, ctx); if (!best || (q.two && !best.two) || (q.two === best.two && q.w < best.w)) best = q; }
  return best;
}
// そのマスの両側でじゃまをしているもの（家具の箱・壁）と、実際の寸法で測った幅
function sides(g, at, ctx) {
  const m = g.W[at], x = g.cx(at), y = g.cy(at), R = Math.min(1.2, m / 2 + 0.15), near = [];
  const nm = (o) => (o >= 0 ? ctx.boxes[o].d.n : "壁");
  g.fill(x - R, y - R, x + R, y + R, (j) => { if (g.free[j]) return; const vx = g.cx(j) - x, vy = g.cy(j) - y, dd = Math.hypot(vx, vy); if (dd <= R) near.push({ dd, vx, vy, o: g.own[j] }); });
  near.sort((a, b) => a.dd - b.dd);
  const A = near[0], B = A && near.find((q) => q.vx * A.vx + q.vy * A.vy < -0.3 * q.dd * A.dd);
  const pt = (q) => q ? [x + q.vx * (1 - RES / 2 / Math.max(q.dd, RES)), y + q.vy * (1 - RES / 2 / Math.max(q.dd, RES))] : null;
  let w = m, pa = pt(A), pb = pt(B), two = false;
  if (A && B) {
    const rect = (q) => {
      if (q.o >= 0) return ctx.boxes[q.o].b;
      const px = x + q.vx, py = y + q.vy; let best = null, bd = Infinity;
      for (const wp of ctx.pieces) { const Q = wp.dir === "h" ? { x: wp.s - HALF, y: wp.c - HALF, w: wp.e - wp.s + 2 * HALF, h: 2 * HALF } : { x: wp.c - HALF, y: wp.s - HALF, w: 2 * HALF, h: wp.e - wp.s + 2 * HALF }; const dd = Math.hypot(Math.max(Q.x - px, 0, px - Q.x - Q.w), Math.max(Q.y - py, 0, py - Q.y - Q.h)); if (dd < bd) { bd = dd; best = Q; } }
      return bd < 0.2 ? best : null;
    };
    const ra = rect(A), rb = rect(B);
    if (ra && rb) {
      const sx = Math.max(rb.x - (ra.x + ra.w), ra.x - (rb.x + rb.w)), sy = Math.max(rb.y - (ra.y + ra.h), ra.y - (rb.y + rb.h));
      const ex = sx > 0 && sy > 0 ? Math.hypot(sx, sy) : Math.max(sx, sy, 0);
      if (Math.abs(ex - m) < 0.15) {
        w = ex; two = true;
        if (sx > 0 && sy <= 0) { const yy = (Math.max(ra.y, rb.y) + Math.min(ra.y + ra.h, rb.y + rb.h)) / 2, l = ra.x + ra.w <= rb.x ? [ra.x + ra.w, rb.x] : [rb.x + rb.w, ra.x]; pa = [l[0], yy]; pb = [l[1], yy]; }
        else if (sy > 0 && sx <= 0) { const xx = (Math.max(ra.x, rb.x) + Math.min(ra.x + ra.w, rb.x + rb.w)) / 2, l = ra.y + ra.h <= rb.y ? [ra.y + ra.h, rb.y] : [rb.y + rb.h, ra.y]; pa = [xx, l[0]]; pb = [xx, l[1]]; }
      }
    }
  }
  return { w, x, y, two, a: A ? nm(A.o) : "", b: B ? nm(B.o) : "", pa, pb, inDoor: g.doorW[at] > 0 };
}

// ── 1つの階を調べる ──
export function analyzeFloor(p, fi) {
  const ctx = prep(p, fi); const out = { fi, items: [], marks: [], checked: 0, starts: "" };
  const add = (lv, cat, title, detail, go, mark) => { out.items.push({ lv, cat, title, detail, go: go || null }); if (mark) out.marks.push({ ...mark, lv }); };
  const F = `${fi + 1}F`;
  if (!ctx.rooms.length) return out;
  const rn = (x, y) => ctx.roomAt(x, y)?.name || "";
  // 家具の前のスペース
  const fronts = [];
  for (const it of ctx.boxes) {
    const ac = accOf(it.o); if (!ac) continue;
    const room = ctx.roomAt(it.o.x, it.o.y); if (!room) continue;
    out.checked++;
    const res = ac.faces.map((fc) => ({ fc, ...faceDepth(ctx, it, fc) }));
    fronts.push({ it, ac, res });
    const zone = (r, need) => r.along ? { x: r.dx > 0 ? r.q : r.q - need, y: r.a, w: need, h: r.e - r.a } : { x: r.a, y: r.dy > 0 ? r.q : r.q - need, w: r.e - r.a, h: need };
    const nm = it.d.n, go = { t: "furn", id: it.o.id };
    const by = (r) => (r.by ? `（${r.by}まで）` : "");
    if (ac.any) {
      const best = res.reduce((a, b) => (b.d > a.d ? b : a)), other = res.find((r) => r !== best);
      if (best.d < ac.min) add("warn", "前のスペース", `${F}「${room.name}」${nm}の横が狭い：広い側でも ${cm(best.d)}cm${by(best)}`, `${ac.why}には ${cm(ac.min)}〜${cm(ac.ok)}cm が目安です。`, go, { k: "front", ...zone(best, ac.ok), dep: best.d, need: ac.ok });
      else if (it.d.w >= 1.3 && other && other.d < ac.min) add("info", "前のスペース", `${F}「${room.name}」${nm}は片側からしか降りられません（反対側 ${cm(other.d)}cm${by(other)}）`, `二人で使うなら、両側に${cm(ac.min)}cm以上あると、それぞれの側から降りられます。`, go, { k: "front", ...zone(other, ac.min), dep: other.d, need: ac.min });
      continue;
    }
    for (const r of res) {
      const side = ac.faces.length > 1 ? (r.fc === "front" ? "（片側）" : "（反対側）") : "";
      const back = r.d < 0.05 && r.by === "壁" && ac.faces.length === 1 ? "正面が壁を向いています。向きが逆なら「↻ 回転」で直せます。" : "";
      if (r.d < ac.min) add("warn", "前のスペース", `${F}「${room.name}」${nm}${side}の前が ${cm(r.d)}cm${by(r)}`, back || `${ac.why}には ${cm(ac.min)}〜${cm(ac.ok)}cm が目安です。あと ${cm(ac.min - r.d)}cm あれば最低限の目安に届きます。`, go, { k: "front", ...zone(r, ac.ok), dep: r.d, need: ac.ok });
      else if (r.d < ac.ok) add("info", "前のスペース", `${F}「${room.name}」${nm}${side}の前が ${cm(r.d)}cm でやや狭め${by(r)}`, `${ac.why}には ${cm(ac.ok)}cm くらいあるとゆとりがあります。`, go, { k: "front", ...zone(r, ac.ok), dep: r.d, need: ac.ok });
    }
  }
  // 開き戸が何度まで開くか
  for (const { o, d } of ctx.doors) {
    if (d.t !== "door") continue;
    const sg = o.flip ? -1 : 1, w = d.w, ux = rotV([1, 0], o.rot || 0), vy = rotV([0, sg], o.rot || 0);
    const H = [o.x - (w / 2) * ux[0], o.y - (w / 2) * ux[1]];
    const P = (th, r = w) => { const a = (th * Math.PI) / 180; return [H[0] + r * (Math.cos(a) * ux[0] + Math.sin(a) * vy[0]), H[1] + r * (Math.cos(a) * ux[1] + Math.sin(a) * vy[1])]; };
    let lim = 90, hit = null;
    for (let th = 1; th <= 90 && !hit; th++) {
      const E = P(th);
      for (const it of ctx.boxes) if (segBox(H, E, it.b, 0.01)) { lim = th - 1; hit = it; break; }
    }
    const into = rn(H[0] + 0.3 * vy[0] + (w / 2) * ux[0], H[1] + 0.3 * vy[1] + (w / 2) * ux[1]);
    const nmD = `${F}${into ? `「${into}」に開く` : ""}${d.n}`;
    if (hit && lim < 75) add(lim < 45 ? "ng" : "warn", "ドア", `${nmD}が約${lim}°までしか開きません（${hit.d.n}に当たる）`, "扉の向きを反転する、引き戸にする、家具をずらすなどで直せます。大きな家具の搬入にも関わります。", { t: "open", id: o.id }, { k: "swing", H, ux, vy, w, lim, hp: P(lim + 1, w * 0.92) });
    else if (hit) add("info", "ドア", `${nmD}を全開にすると${hit.d.n}に当たります（約${lim}°まで）`, "ふだん通るには足りますが、家具を運び入れるときは外す・ずらす必要があるかもしれません。", { t: "open", id: o.id }, { k: "swing", H, ux, vy, w, lim, hp: P(lim + 1, w * 0.92) });
  }
  // ドア・引き戸の前
  for (const { o, d } of ctx.doors) {
    const sgSw = o.flip ? -1 : 1; const ux = rotV([1, 0], o.rot || 0);
    for (const sgn of [1, -1]) {
      if (d.t === "door" && sgn === sgSw) continue; // 開く側は上の「何度まで開くか」で見る
      const vy = rotV([0, sgn], o.rot || 0);
      const px = o.x + vy[0] * 0.2, py = o.y + vy[1] * 0.2; const room = ctx.roomAt(px, py); if (!room) continue;
      const n = Math.max(1, Math.round(d.w / RES)), st = d.w / n; const smp = [];
      for (let k = 0; k < n; k++) { const t = -d.w / 2 + (k + 0.5) * st; const sx = o.x + ux[0] * t + vy[0] * HALF, sy = o.y + ux[1] * t + vy[1] * HALF; smp.push(ray(ctx, sx, sy, Math.round(vy[0]), Math.round(vy[1]), -1)); }
      const m = Math.max(1, Math.round(Math.min(d.w * 0.85, 0.6) / st)); let best = { d: -1, by: "" };
      for (let k = 0; k + m <= n; k++) { let mn = Infinity, by = ""; for (let j = k; j < k + m; j++) if (smp[j].d < mn) { mn = smp[j].d; by = smp[j].by; } if (mn > best.d) best = { d: mn, by }; }
      if (best.d < 0.45 && best.by && best.by !== "壁") add(best.d < 0.25 ? "ng" : "warn", "ドア", `${F}「${room.name}」側の${d.n}の前が ${cm(best.d)}cm（${best.by}）`, "ドアの前には、人が立って出入りできる45〜60cmくらいのあきが目安です。", { t: "open", id: o.id },
        { k: "front", ...(Math.abs(vy[0]) > 0.5 ? { x: vy[0] > 0 ? o.x + HALF : o.x - HALF - 0.6, y: o.y - d.w / 2, w: 0.6, h: d.w } : { x: o.x - d.w / 2, y: vy[1] > 0 ? o.y + HALF : o.y - HALF - 0.6, w: d.w, h: 0.6 }), dep: best.d, need: 0.6 });
    }
  }
  // 窓の前の家具
  for (const { o, d } of ctx.wins) {
    const hz = ((((o.rot || 0) % 180) + 180) % 180) === 0, a = (hz ? o.x : o.y) - d.w / 2, b = a + d.w, c = hz ? o.y : o.x;
    for (const it of ctx.boxes) {
      const B = it.b, lo = hz ? B.x : B.y, hi = lo + (hz ? B.w : B.h), plo = hz ? B.y : B.x, phi = plo + (hz ? B.h : B.w);
      const ov = Math.min(b, hi) - Math.max(a, lo); if (ov < Math.min(0.3, d.w * 0.3)) continue;
      const gap = plo >= c ? plo - (c + HALF) : phi <= c ? (c - HALF) - phi : -1;
      if (gap < -HALF - 0.03 || gap > 0.25) continue;
      const tall = d.sill < 0.05 ? it.d.h > 0.45 : it.d.h > d.sill + 0.03; if (!tall) continue;
      const room = ctx.roomAt(it.o.x, it.o.y)?.name || "";
      const t = d.sill < 0.05 ? `${F}「${room}」の${d.n}の前に${it.d.n}があって、出入りしにくくなります` : `${F}「${room}」の${it.d.n}（高さ${cm(it.d.h)}cm）が${d.n}（床から${cm(d.sill)}cm）にかかります`;
      add("info", "窓", t, d.sill < 0.05 ? "掃き出し窓は外に出る・掃除する通り道にもなります。" : "窓の開け閉めやカーテンの上げ下ろしがしにくく、光も入りにくくなります。", { t: "furn", id: it.o.id },
        { k: "win", x1: hz ? Math.max(a, lo) : c, y1: hz ? c : Math.max(a, lo), x2: hz ? Math.min(b, hi) : c, y2: hz ? c : Math.min(b, hi) });
    }
  }
  // 玄関・階段から通れるか
  const g = grid(ctx); if (!g) return out;
  const startRooms = ctx.rooms.filter((r) => ["玄関", "階段"].includes(r.type));
  const starts = [];
  if (startRooms.length) { for (const r of startRooms) g.fill(r.x + 0.1, r.y + 0.1, r.x + r.w - 0.1, r.y + r.h - 0.1, (i) => g.free[i] && starts.push(i)); out.starts = startRooms.map((r) => r.name).join("・"); }
  else {
    const ent = ctx.doors.filter(({ o }) => o.kind === "entrance");
    if (ent.length) { for (let i = 0; i < g.N; i++) if (g.doorW[i] && ent.some(({ o, d }) => Math.hypot(g.cx(i) - o.x, g.cy(i) - o.y) < d.w / 2 + 0.1)) starts.push(i); out.starts = "玄関ドア"; }
    else { const ps = ctx.rooms.filter((r) => ["ホール", "廊下"].includes(r.type)); for (const r of ps) g.fill(r.x + 0.1, r.y + 0.1, r.x + r.w - 0.1, r.y + r.h - 0.1, (i) => g.free[i] && starts.push(i)); out.starts = ps.map((r) => r.name).join("・"); }
  }
  if (!starts.length) { out.noStart = true; return out; }
  const path = widest(g, starts); g.starts = starts;
  const necks = []; // 同じ狭い所はまとめる
  const addNeck = (t, what, lvMin) => {
    const nk = neck(g, path, t, ctx); if (nk.inDoor && nk.w >= 0.4) return;
    let e = necks.find((q) => Math.hypot(q.x - nk.x, q.y - nk.y) < 0.25); if (!e) { e = { ...nk, whats: [], go: null }; necks.push(e); }
    if (!e.whats.includes(what.n)) e.whats.push(what.n); e.go ||= what.go;
  };
  // 部屋
  const noRoom = new Set();
  for (const r of ctx.rooms) {
    if (NO_ENTER.includes(r.type) || Math.min(r.w, r.h) < 0.8) continue;
    let best = -1, at = -1, any = false;
    g.fill(r.x + 0.1, r.y + 0.1, r.x + r.w - 0.1, r.y + r.h - 0.1, (i) => { if (g.free[i]) any = true; if (path.bw[i] > best + 1e-6 || (at >= 0 && Math.abs(path.bw[i] - best) < 1e-6 && g.W[i] > g.W[at])) { best = path.bw[i]; at = i; } });
    if (!any) continue;
    if (best < 0) { noRoom.add(r); const hasDoor = ctx.doors.some(({ o }) => ctx.roomAt(o.x + 0.2, o.y) === r || ctx.roomAt(o.x - 0.2, o.y) === r || ctx.roomAt(o.x, o.y + 0.2) === r || ctx.roomAt(o.x, o.y - 0.2) === r); if (hasDoor) add("ng", "通路", `${F}「${r.name}」に入れません`, `${out.starts}から通れる道がありません（20cm以上のすき間がない）。家具でふさがっているか、ドアの開口が壁にかかっていないか見てください。`, { t: "room", id: r.id }); continue; }
    if (best < WARN_W) addNeck(at, { n: `「${r.name}」`, go: { t: "room", id: r.id } });
  }
  // 家具の前（面から25〜45cmの所に立てるか）
  for (const { it, ac, res } of fronts) {
    let best = -1, at = -1, any = false;
    const room0 = ctx.roomAt(it.o.x, it.o.y); if (noRoom.has(room0)) continue;
    for (const r of res) {
      if (r.d < 0.3) continue;
      const lo = Math.min(0.25, r.d * 0.5), hi = Math.min(0.45, r.d - 0.05);
      if (r.along) g.fill(r.dx > 0 ? r.q + lo : r.q - hi, r.a + 0.05, r.dx > 0 ? r.q + hi : r.q - lo, r.e - 0.05, (i) => { if (g.free[i]) any = true; if (path.bw[i] > best + 1e-6 || (at >= 0 && Math.abs(path.bw[i] - best) < 1e-6 && g.W[i] > g.W[at])) { best = path.bw[i]; at = i; } });
      else g.fill(r.a + 0.05, r.dy > 0 ? r.q + lo : r.q - hi, r.e - 0.05, r.dy > 0 ? r.q + hi : r.q - lo, (i) => { if (g.free[i]) any = true; if (path.bw[i] > best + 1e-6 || (at >= 0 && Math.abs(path.bw[i] - best) < 1e-6 && g.W[i] > g.W[at])) { best = path.bw[i]; at = i; } });
    }
    if (!any) continue;
    const room = ctx.roomAt(it.o.x, it.o.y)?.name || "";
    if (best < 0) { add("ng", "通路", `${F}「${room}」${it.d.n}の前まで行けません`, `${out.starts}から通れる道がありません（20cm以上のすき間がない）。ほかの家具でふさがっています。`, { t: "furn", id: it.o.id }); continue; }
    if (best < WARN_W) addNeck(at, { n: `${it.d.n}の前`, go: { t: "furn", id: it.o.id } });
  }
  for (const e of necks) {
    if (e.w >= WARN_W) continue; // 測り直したら60cm以上あった
    const lv = e.w < NG_W ? "ng" : "warn";
    const between = e.a && e.b ? (e.a === e.b ? `${e.a}と${e.b}の間` : `${e.a}と${e.b}の間`) : e.a ? `${e.a}のそば` : "";
    const room = rn(e.x, e.y);
    add(lv, "通路", `${F}${room ? `「${room}」` : ""}${between}の通路が ${cm(e.w)}cm`, `${e.whats.join("・")}へ行くには、ここを通ります。${lv === "ng" ? "45cm未満は横向きでやっと通れる幅です。" : "正面を向いて通るには60cmくらいが目安です。"}${e.a === "壁" && e.b === "壁" ? "壁と壁の間なので、家具ではなく間取り（廊下の幅やドアの位置）の問題です。" : ""}`, e.go,
      e.pa && e.pb ? { k: "gap", x1: e.pa[0], y1: e.pa[1], x2: e.pb[0], y2: e.pb[1], w: e.w } : { k: "dot", x: e.x, y: e.y, w: e.w });
  }
  const order = { ng: 0, warn: 1, info: 2 };
  out.items.sort((a, b) => order[a.lv] - order[b.lv]);
  return out;
}
// 線分と長方形（少し小さくした）の交わり
function segBox(A, B, b, sh) {
  const x0 = b.x + sh, y0 = b.y + sh, x1 = b.x + b.w - sh, y1 = b.y + b.h - sh; if (x1 <= x0 || y1 <= y0) return false;
  let t0 = 0, t1 = 1; const dx = B[0] - A[0], dy = B[1] - A[1];
  for (const [p, q] of [[-dx, A[0] - x0], [dx, x1 - A[0]], [-dy, A[1] - y0], [dy, y1 - A[1]]]) {
    if (Math.abs(p) < 1e-12) { if (q < 0) return false; continue; }
    const r = q / p; if (p < 0) { if (r > t1) return false; if (r > t0) t0 = r; } else { if (r < t0) return false; if (r < t1) t1 = r; }
  }
  return t0 <= t1;
}

// 案の家具配置のしるし（変わったかどうかを見る）
export function layoutSig(p) {
  const s = JSON.stringify(p.floors.map((f) => [f.rooms.map((r) => [r.x, r.y, r.w, r.h, r.type]), f.open.map((o) => [o.kind, o.x, o.y, o.rot, o.flip, o.w]), f.furn.map((o) => [o.kind, o.inv, o.x, o.y, o.rot, o.w, o.d, o.h, o.inv && INV[o.inv] ? [INV[o.inv].w, INV[o.inv].d, INV[o.inv].h] : 0])]));
  let h = 0; for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) | 0; return String(h >>> 0);
}
const cache = new Map();
export function analyze(p, fi) {
  const key = fi + ":" + layoutSig({ floors: [p.floors[fi] || { rooms: [], open: [], furn: [] }] });
  if (cache.has(key)) return cache.get(key);
  const r = analyzeFloor(p, fi); if (cache.size > 12) cache.clear(); cache.set(key, r); return r;
}

// ── 間取りの上に重ねる図 ──
const COL = { ng: "#d63c34", warn: "#e08a00", info: "#4a6c93" };
let ON = false; try { ON = localStorage.getItem("hb.lay") === "1"; } catch (_) {}
export const layOn = () => ON;
export function layoutOverlay(p, fi, k, moving) {
  if (!ON || moving) return "";
  const r = analyze(p, fi), fs = 12 / k, ns = 'vector-effect="non-scaling-stroke"';
  let h = `<g pointer-events="none" class="layov">`;
  const pill = (x, y, t, c) => { const bw = (String(t).length * 0.6 + 1.1) * fs * 0.92, bh = fs * 1.4; return `<rect x="${x - bw / 2}" y="${y - bh / 2}" width="${bw}" height="${bh}" rx="${bh / 2}" fill="${c}"/><text class="t" x="${x}" y="${y}" font-size="${fs * 0.9}" font-weight="800" fill="#fff" text-anchor="middle" dominant-baseline="central">${t}</text>`; };
  for (const m of r.marks) {
    const c = COL[m.lv] || COL.info;
    if (m.k === "front") {
      h += `<rect x="${m.x}" y="${m.y}" width="${Math.max(0.01, m.w)}" height="${Math.max(0.01, m.h)}" fill="${c}" fill-opacity=".13" stroke="${c}" stroke-width="1.2" stroke-dasharray="4 3" ${ns}/>`;
      h += pill(m.x + m.w / 2, m.y + m.h / 2, `${cm(m.dep)}/${cm(m.need)}`, c);
    } else if (m.k === "gap") {
      const tk = fs * 0.45, ang = Math.atan2(m.y2 - m.y1, m.x2 - m.x1), px = -Math.sin(ang) * tk, py = Math.cos(ang) * tk;
      h += `<path d="M${m.x1} ${m.y1}L${m.x2} ${m.y2}M${m.x1 + px} ${m.y1 + py}L${m.x1 - px} ${m.y1 - py}M${m.x2 + px} ${m.y2 + py}L${m.x2 - px} ${m.y2 - py}" stroke="${c}" stroke-width="3" stroke-linecap="round" ${ns}/>`;
      h += pill((m.x1 + m.x2) / 2, (m.y1 + m.y2) / 2, `${cm(m.w)}cm`, c);
    } else if (m.k === "dot") {
      h += `<circle cx="${m.x}" cy="${m.y}" r="${fs * 0.5}" fill="${c}"/>` + pill(m.x, m.y - fs * 1.3, `${cm(m.w)}cm`, c);
    } else if (m.k === "swing") {
      const P = (th, rr) => { const a = (th * Math.PI) / 180; return [m.H[0] + rr * (Math.cos(a) * m.ux[0] + Math.sin(a) * m.vy[0]), m.H[1] + rr * (Math.cos(a) * m.ux[1] + Math.sin(a) * m.vy[1])]; };
      const cr = m.ux[0] * m.vy[1] - m.ux[1] * m.vy[0] > 0 ? 1 : 0, A = P(0, m.w), Lm = P(m.lim, m.w), E = P(90, m.w);
      h += `<path d="M${m.H[0]} ${m.H[1]}L${A[0]} ${A[1]}A${m.w} ${m.w} 0 0 ${cr} ${Lm[0]} ${Lm[1]}Z" fill="${c}" fill-opacity=".16"/>`;
      h += `<path d="M${Lm[0]} ${Lm[1]}A${m.w} ${m.w} 0 0 ${cr} ${E[0]} ${E[1]}" fill="none" stroke="${c}" stroke-width="2" stroke-dasharray="4 3" ${ns}/><path d="M${m.H[0]} ${m.H[1]}L${Lm[0]} ${Lm[1]}" stroke="${c}" stroke-width="2.5" ${ns}/>`;
      h += pill(m.hp[0], m.hp[1], `${m.lim}°`, c);
    } else if (m.k === "win") {
      h += `<path d="M${m.x1} ${m.y1}L${m.x2} ${m.y2}" stroke="${c}" stroke-width="5" stroke-linecap="round" stroke-opacity=".7" ${ns}/>`;
    }
  }
  return h + `</g>`;
}

// AIに渡す要約
export function layoutPayload(p, rs = p.floors.map((_, fi) => analyze(p, fi))) {
  // AIに渡す：数字はこのアプリの計算。家具の位置は部屋の壁からの距離（cm）
  return p.floors.map((f, fi) => {
    const ctx = prep(p, fi);
    return {
      floor: `${fi + 1}F`,
      rooms: ctx.rooms.map((r) => ({ name: r.name, type: r.type, w: cm(r.w), d: cm(r.h) })),
      furniture: ctx.boxes.map(({ o, b, d }) => {
        const r = ctx.roomAt(o.x, o.y); const [fx, fy] = rotV([0, 1], o.rot || 0);
        return { name: d.n, size: `${cm(d.w)}×${cm(d.d)}×高さ${cm(d.h)}cm`, room: r?.name || "部屋の外", faces: fy > 0.5 ? "図の下向き" : fy < -0.5 ? "図の上向き" : fx > 0.5 ? "図の右向き" : "図の左向き",
          from_walls_cm: r ? { left: Math.max(0, cm(b.x - r.x - HALF)), top: Math.max(0, cm(b.y - r.y - HALF)), right: Math.max(0, cm(r.x + r.w - HALF - b.x - b.w)), bottom: Math.max(0, cm(r.y + r.h - HALF - b.y - b.h)) } : null };
      }),
      doors: ctx.doors.map(({ o, d }) => ({ kind: d.n, width: cm(d.w), between: [...new Set([ctx.roomAt(o.x + 0.2, o.y)?.name, ctx.roomAt(o.x - 0.2, o.y)?.name, ctx.roomAt(o.x, o.y + 0.2)?.name, ctx.roomAt(o.x, o.y - 0.2)?.name].filter(Boolean))] })),
      computed_issues: rs[fi].items.map((it) => `${it.lv === "ng" ? "【要注意】" : it.lv === "warn" ? "【確認】" : "【参考】"}${it.title}。${it.detail}`),
      checked_furniture: rs[fi].checked, start: rs[fi].starts,
    };
  }).filter((x) => x.rooms.length);
}

// ── 確認タブの「家具配置」・間取りの「通路」ボタン・AIの講評 ──
export function initLayout(X) {
  const { $, $$, esc, toast, busy, unbusy } = X;
  if (!document.getElementById("lyStyle")) {
    const s = document.createElement("style"); s.id = "lyStyle";
    s.textContent = `#layBtn.on{background:var(--acc);color:var(--acc-ink)}#layBtn .n{margin-left:4px;font-weight:800}
.ly h4{margin:16px 0 6px;font-size:14px;color:#55595f}.ly .cat{display:inline-block;font-size:11px;font-weight:700;padding:1px 7px;border-radius:999px;background:#fff;margin-right:6px;color:#55595f}
.ly .lyok{padding:10px 14px;border-radius:16px;background:var(--ok-bg);color:var(--ok);font-weight:600;font-size:13.5px;margin-bottom:8px}
.ly details{margin-top:8px}.ly details table{border-collapse:collapse;font-size:12.5px;width:100%}.ly details td{padding:4px 6px;border-bottom:1px solid var(--line)}
.ly .lyai .ck p{margin:4px 0 0}`;
    document.head.appendChild(s);
  }
  async function call(body) {
    const sb = X.sb(); if (!sb) throw new Error("通信の準備ができていません。ネットにつながっているか確認してください");
    const { data } = await sb.auth.getSession(); const ses = data.session;
    if (!ses) throw new Error("AIの講評にはログインが必要です（右上の⚙︎）");
    const C = window.MD_CONFIG || {};
    const r = await fetch(`${C.url}/functions/v1/house-builder-layout`, { method: "POST", headers: { "Content-Type": "application/json", Authorization: `Bearer ${ses.access_token}`, apikey: C.key }, body: JSON.stringify(body) });
    const d = await r.json().catch(() => ({}));
    if (!r.ok) throw new Error(d.error || `エラー（${r.status}）`);
    return d;
  }
  const all = (p) => p.floors.map((_, fi) => analyze(p, fi));
  const count = (rs) => { const c = { ng: 0, warn: 0, info: 0 }; for (const r of rs) for (const it of r.items) c[it.lv]++; return c; };
  function updBtn(p, fi) {
    const b = $("#layBtn"); if (!b) return;
    b.classList.toggle("on", ON);
    if (!ON) { b.innerHTML = "通路"; return; }
    const c = count([analyze(p, fi)]);
    b.innerHTML = `通路<span class="n">${c.ng ? `✕${c.ng}` : ""}${c.warn ? ` △${c.warn}` : ""}${!c.ng && !c.warn ? "✓" : ""}</span>`;
  }
  function setOn(v) { ON = v; try { localStorage.setItem("hb.lay", v ? "1" : "0"); } catch (_) {} }
  const btn = $("#layBtn");
  if (btn) btn.onclick = () => { setOn(!ON); X.renderPlan(); if (ON) { const c = count([analyze(X.P(), X.cur())]); toast(c.ng + c.warn ? `通路・ドア・家具の前で ${c.ng + c.warn}か所、気をつける所があります（赤・オレンジ）` : "この階は、通路・ドア・家具の前に気になる所はありません"); } };

  async function review() {
    const p = X.P(); const rs = all(p);
    if (!p.floors.some((f) => f.furn.length)) return toast("先に間取りに家具を置いてください", "ng");
    busy("AIが家具の配置を見ています…");
    try {
      const d = await call({ action: "layoutReview", floors: layoutPayload(p, rs) });
      p.layoutReview = { at: Date.now(), sig: layoutSig(p), data: d.review, model: d.model };
      X.touch(); render(); toast("講評ができました");
    } catch (e) { toast(e.message, "ng"); } finally { unbusy(); }
  }
  function aiHTML(p) {
    const rv = p.layoutReview; if (!rv?.data) return "";
    const d = rv.data, stale = rv.sig !== layoutSig(p), lvN = { high: ["ng", "✕", "要注意"], mid: ["warn", "!", "確認"], low: ["info", "i", "好み"] };
    return `<div class="card lyai"><h3>AIの講評 <span class="sub">${new Date(rv.at).toLocaleString("ja-JP")}</span></h3>
      <p>${esc(d.overall || "")}</p>
      ${d.good?.length ? `<b>よいところ</b><ul class="tight">${d.good.map((g) => `<li>${esc(g)}</li>`).join("")}</ul>` : ""}
      ${(d.fixes || []).map((x) => { const [c, ic, n] = lvN[x.level] || lvN.mid; return `<div class="ck ${c}"><div class="ic">${ic}</div><div><b><span class="cat">${n}</span>${esc(x.title)}</b>${x.why ? `<p>${esc(x.why)}</p>` : ""}${x.how ? `<p>👉 ${esc(x.how)}</p>` : ""}</div></div>`; }).join("")}
      ${d.ask_builder?.length ? `<b>打ち合わせで聞くこと</b><ul class="tight">${d.ask_builder.map((g) => `<li>${esc(g)}</li>`).join("")}</ul>` : ""}
      <p class="hint">寸法の判定はアプリの計算で、AIはそれを読んで言葉にしています。${stale ? "<br>※ 講評のあとに家具や間取りを動かしています。もう一度講評すると最新になります。" : ""}</p></div>`;
  }
  function render() {
    const box = $("#lays"); if (!box) return;
    const p = X.P(), rs = all(p), c = count(rs), anyFurn = p.floors.some((f) => f.furn.length);
    const ic = { ng: "✕", warn: "!", info: "i" };
    const goList = [];
    const rows = rs.map((r) => {
      if (!p.floors[r.fi].rooms.length) return "";
      const items = r.items.map((it) => { goList.push({ fi: r.fi, go: it.go }); const gi = goList.length - 1; return `<div class="ck ${it.lv}"><div class="ic">${ic[it.lv]}</div><div><b><span class="cat">${esc(it.cat)}</span>${esc(it.title)}</b>${it.detail ? `<p>${esc(it.detail)}</p>` : ""}</div><button class="btn go" data-lygo="${gi}">図で見る</button></div>`; }).join("");
      const head = `<h4>${r.fi + 1}F　<span class="sub">家具 ${p.floors[r.fi].furn.filter((o) => !["car", "carK", "bike"].includes(o.kind)).length}個${r.starts ? `・${esc(r.starts)}から調べました` : ""}</span></h4>`;
      const note = r.noStart ? `<p class="hint">この階には玄関・階段・廊下がないので、通り道（玄関・階段から行けるか）は調べていません。</p>` : "";
      return head + note + (items || `<div class="lyok">✓ 通路・ドア・家具の前に、気になる所はありません</div>`);
    }).join("");
    const th = Object.entries({ "ソファ": "sofa", "ベッドの横": "bed", "ダイニング（いすを引く）": "dining", "デスク": "desk", "冷蔵庫": "fridge", "洗濯機": "washer", "キッチン（作業通路）": "kitchen", "食器棚・タンス": "cupboard", "本棚": "shelf", "洗面台": "vanity", "便器の前": "toilet", "ピアノ": "piano" }).map(([n, k]) => `<tr><td>${n}</td><td>${cm(ACC[k].min)}〜${cm(ACC[k].ok)}cm</td><td>${ACC[k].why}</td></tr>`).join("");
    box.innerHTML = `<div class="ly">
      <div class="card"><h3>家具配置のチェック</h3>
        <p class="sub">間取りに置いた家具の寸法から、玄関・階段から家具の前まで通れるか、通路のいちばん狭い所、ドアが何度まで開くか、家具の前に立つスペースを計算します。</p>
        <div class="sub">${anyFurn ? `要注意 ${c.ng} ・ 確認 ${c.warn} ・ 参考 ${c.info}` : "まだ家具が置かれていません。「家具」タブで今の家具を寸法つきで登録して、間取りの「未配置」から置いてください。"}</div>
        <div class="btns"><button class="btn dark" id="lyShow">図で見る（通路を表示）</button><button class="btn pri" id="lyAI" ${anyFurn ? "" : "disabled"}>🤖 AIに講評してもらう</button></div>
        <details><summary class="sub">目安の数字</summary><table><tr><td>通路</td><td>60cm以上</td><td>45cm未満は横向きでやっと</td></tr><tr><td>ドアの前</td><td>45〜60cm</td><td>立って出入りする</td></tr>${th}</table>
        <p class="hint">壁の厚み（片側約6cm）を引いた内のりで測っています。取っ手・幅木・カーテンの出っぱりは入っていません。5cm刻みで計算するので、数cmの差は出ます。最後は実物の寸法とハウスメーカーの図面で確かめてください。</p></details></div>
      ${anyFurn ? rows : ""}
      ${aiHTML(p)}</div>`;
    $("#lyShow").onclick = () => { setOn(true); X.goto(X.cur(), null); };
    $("#lyAI").onclick = review;
    $$("[data-lygo]", box).forEach((b) => b.onclick = () => { const g = goList[+b.dataset.lygo]; setOn(true); X.goto(g.fi, g.go); });
  }
  return { render, updBtn, review, analyze, setOn };
}
