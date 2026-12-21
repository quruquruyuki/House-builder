// 3D表示（three.js r128）
import { BASE, FH, CEIL, SLAB, WT, rt, isOut, isBuild, fdim, odim, wallSegs, unionInfo, FLOORCOL } from "./consts.js";

const MATS = { wood: { roughness: 0.7 }, fabric: { roughness: 1 }, metal: { roughness: 0.3, metalness: 0.7 }, glass: { roughness: 0.05, transparent: true, opacity: 0.4 }, plastic: { roughness: 0.45 }, leather: { roughness: 0.55 }, stone: { roughness: 0.6 }, plant: { roughness: 0.9 } };

const T = () => window.THREE;
const overlap2 = (a, b) => Math.min(a.x + a.w, b.x + b.w) - Math.max(a.x, b.x) > 0.05 && Math.min(a.y + a.h, b.y + b.h) - Math.max(a.y, b.y) > 0.05;
const LAT = 35.45; // 横浜あたり

// 道路の方角 → 図の上で「南」がどちら向きか
export function southVec(roadDir) {
  return { "南": [0, 1], "北": [0, -1], "東": [-1, 0], "西": [1, 0] }[roadDir] || [0, 1];
}
export function sunPos(season, hour) {
  const dec = { s: 23.44, e: 0, w: -23.44 }[season] ?? 0;
  const d2r = Math.PI / 180, phi = LAT * d2r, del = dec * d2r, H = (hour - 12) * 15 * d2r;
  const alt = Math.asin(Math.sin(phi) * Math.sin(del) + Math.cos(phi) * Math.cos(del) * Math.cos(H));
  const az = Math.atan2(Math.sin(H), Math.cos(H) * Math.sin(phi) - Math.tan(del) * Math.cos(phi)); // 南から西へ＋
  return { alt, az };
}

function buildFurn(THREE, mat, box, o) {
  const d = fdim(o); const g = new THREE.Group();
  const { w, h, c } = d, dp = d.d;
  const add = (ww, hh, dd, cc, x, y, z) => g.add(box(ww, hh, dd, cc, x, y, z));
  switch (d.s) {
    case "custom": {
      const b = d.base; const fx = w / (b.w || w), fy = h / (b.h || h), fz = dp / (b.d || dp);
      for (const pt of d.parts || []) {
        const pw = Math.max(0.005, (+pt.w || 1) / 1000), ph = Math.max(0.005, (+pt.h || 1) / 1000), pd = Math.max(0.005, (+pt.d || pt.w || 1) / 1000);
        let geo;
        if (pt.shape === "cylinder") { geo = new THREE.CylinderGeometry(0.5, 0.5, 1, 20); }
        else if (pt.shape === "sphere") { geo = new THREE.SphereGeometry(0.5, 18, 12); }
        else if (pt.shape === "cone") { geo = new THREE.ConeGeometry(0.5, 1, 20); }
        else geo = new THREE.BoxGeometry(1, 1, 1);
        const col = /^#[0-9a-f]{6}$/i.test(pt.color || "") ? pt.color : "#b9a58c";
        const m = new THREE.Mesh(geo, mat(col, MATS[pt.material] || {}));
        m.scale.set(pw * fx, ph * fy, pd * fz);
        m.position.set((+pt.x || 0) / 1000 * fx, (+pt.y || 0) / 1000 * fy, (+pt.z || 0) / 1000 * fz);
        if (pt.rx) m.rotation.x = (+pt.rx * Math.PI) / 180;
        m.castShadow = pt.material !== "glass"; m.receiveShadow = true; g.add(m);
      }
      break;
    }
    case "sofa":
      add(w, h * 0.5, dp, c, 0, h * 0.25, 0); add(w, h, 0.2, c, 0, h / 2, -dp / 2 + 0.1);
      add(0.16, h * 0.7, dp, c, -w / 2 + 0.08, h * 0.35, 0); add(0.16, h * 0.7, dp, c, w / 2 - 0.08, h * 0.35, 0); break;
    case "bed": {
      add(w, 0.3, dp, "#9b7b5b", 0, 0.15, 0); add(w - 0.04, 0.18, dp - 0.06, "#f4f2ec", 0, 0.39, 0.02);
      add(w, 0.9, 0.06, "#8a6a4c", 0, 0.45, -dp / 2 + 0.03);
      if (w > 1.3) { const pw = (w - 0.3) / 2; add(pw, 0.1, 0.35, "#ffffff", -(pw / 2 + 0.05), 0.53, -dp / 2 + 0.3); add(pw, 0.1, 0.35, "#ffffff", pw / 2 + 0.05, 0.53, -dp / 2 + 0.3); }
      else add(w - 0.3, 0.1, 0.35, "#ffffff", 0, 0.53, -dp / 2 + 0.3);
      add(w - 0.04, 0.05, dp * 0.55, "#a9b8c9", 0, 0.5, dp * 0.2); break;
    }
    case "table": case "dining": {
      add(w, 0.04, dp, c, 0, h - 0.02, 0);
      const lx = w / 2 - 0.05, lz = dp / 2 - 0.05;
      for (const sx of [-1, 1]) for (const sz of [-1, 1]) add(0.05, h - 0.04, 0.05, c, sx * lx, (h - 0.04) / 2, sz * lz);
      if (d.s === "dining") {
        const n = w > 1.6 ? 3 : 2;
        for (let i = 0; i < n; i++) { const x = -w / 2 + (w / n) * (i + 0.5); for (const sz of [-1, 1]) { add(0.42, 0.44, 0.42, "#7d5c40", x, 0.22, sz * (dp / 2 + 0.25)); add(0.42, 0.45, 0.05, "#7d5c40", x, 0.66, sz * (dp / 2 + 0.44)); } }
      }
      break;
    }
    case "tv": { add(w, h, dp, c, 0, h / 2, 0); const tw = Math.min(w * 0.8, 1.45); add(tw, tw * 0.58, 0.05, "#151515", 0, h + 0.05 + tw * 0.29, 0); break; }
    case "kitchen": add(w, h, dp, c, 0, h / 2, 0); add(w, 0.03, dp, "#f8f8f6", 0, h + 0.015, 0); add(0.5, 0.02, 0.4, "#b9bec2", -w / 4, h + 0.035, 0); break;
    case "tub": add(w, h, dp, c, 0, h / 2, 0); add(w - 0.14, 0.02, dp - 0.14, "#9cd0df", 0, h - 0.08, 0); break;
    case "toilet": add(0.38, 0.4, 0.5, c, 0, 0.2, 0.1); add(0.36, 0.42, 0.18, c, 0, 0.55, -0.26); break;
    case "car": {
      add(w, 0.7, dp, c, 0, 0.55, 0); add(w - 0.16, 0.5, dp * 0.48, c, 0, 1.15, 0.15);
      add(w - 0.12, 0.38, dp * 0.4, "#2b3440", 0, 1.17, 0.15);
      const wg = new THREE.CylinderGeometry(0.32, 0.32, 0.22, 16);
      for (const sx of [-1, 1]) for (const sz of [-1, 1]) { const m = new THREE.Mesh(wg, mat("#222")); m.rotation.z = Math.PI / 2; m.position.set(sx * (w / 2 - 0.08), 0.32, sz * (dp / 2 - 0.85)); m.castShadow = true; g.add(m); }
      break;
    }
    case "plant": {
      const pot = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.12, 0.35, 16), mat("#a0785a")); pot.position.y = 0.175; pot.castShadow = true; g.add(pot);
      const r = Math.min(w, dp) / 2 + 0.06; const s = new THREE.Mesh(new THREE.SphereGeometry(r, 16, 12), mat(c)); s.scale.y = (h - 0.35) / (2 * r); s.position.y = 0.35 + (h - 0.35) / 2; s.castShadow = true; g.add(s); break;
    }
    default:
      if (d.photo) {
        // 写真を正面（＋z）に貼った箱
        const tex = photoTex(THREE, d.photo); const side = mat("#f1efe9");
        const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, dp), [side, side, side, side, new THREE.MeshStandardMaterial({ map: tex, roughness: 0.8 }), side]);
        m.position.set(0, h / 2, 0); m.castShadow = true; m.receiveShadow = true; g.add(m);
      } else add(w, h, dp, c, 0, h / 2, 0);
  }
  g.rotation.y = -(o.rot || 0) * Math.PI / 180;
  return g;
}


const TEXC = new Map();
function photoTex(THREE, src) {
  if (TEXC.has(src)) return TEXC.get(src);
  const t = new THREE.TextureLoader().load(src); TEXC.set(src, t); if (TEXC.size > 60) TEXC.delete(TEXC.keys().next().value);
  return t;
}
// 家具だけを回して見せる小さな3D（写真から家具をつくったときの確認用）
export function furnPreview(el, o) {
  const THREE = T(); if (!THREE) return null;
  const r = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  r.setPixelRatio(Math.min(2, window.devicePixelRatio || 1));
  el.appendChild(r.domElement);
  const sc = new THREE.Scene();
  sc.add(new THREE.HemisphereLight(0xffffff, 0xcfc8b8, 0.9));
  const dl = new THREE.DirectionalLight(0xffffff, 0.7); dl.position.set(3, 5, 4); sc.add(dl);
  const MC = {}; const mat = (c, x = {}) => MC[c + JSON.stringify(x)] || (MC[c + JSON.stringify(x)] = new THREE.MeshStandardMaterial({ color: c, roughness: 0.85, ...x }));
  const box = (w, h, d, c, x, y, z) => { const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat(c)); m.position.set(x, y, z); return m; };
  const g = buildFurn(THREE, mat, box, { ...o, rot: 0 }); sc.add(g);
  const fl = new THREE.Mesh(new THREE.CircleGeometry(2.2, 40), mat("#e9e4d8")); fl.rotation.x = -Math.PI / 2; sc.add(fl);
  const bb = new THREE.Box3().setFromObject(g); const size = bb.getSize(new THREE.Vector3()); const R = Math.max(size.x, size.y, size.z) * 1.6 + 0.4;
  const cam = new THREE.PerspectiveCamera(40, 1, 0.05, 50);
  let run = true, a = 0.6;
  const fit = () => { const w = el.clientWidth || 300, h = el.clientHeight || 220; r.setSize(w, h); cam.aspect = w / h; cam.updateProjectionMatrix(); };
  fit();
  const loop = () => { if (!run) return; a += 0.01; cam.position.set(Math.sin(a) * R, size.y * 0.9 + R * 0.35, Math.cos(a) * R); cam.lookAt(0, size.y * 0.45, 0); r.render(sc, cam); requestAnimationFrame(loop); };
  loop();
  return { stop() { run = false; r.dispose(); r.domElement.remove(); } };
}

export function create3D(el, api) {
  const THREE = T();
  if (!THREE || !THREE.OrbitControls) return null;
  let renderer;
  try { renderer = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: false }); }
  catch (e) { el.innerHTML = `<p style="padding:20px;color:#55555f">この端末では3D表示（WebGL）を使えませんでした。設定アプリ → Safari →「詳細」で WebGL がオフになっていないか確認してください。</p>`; return null; }
  // iPad・iPhone は描く量を減らして軽くする
  const touch = matchMedia("(pointer: coarse)").matches;
  renderer.setPixelRatio(Math.min(touch ? 1.5 : 2, window.devicePixelRatio || 1));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  el.prepend(renderer.domElement);
  const scene = new THREE.Scene();
  scene.background = new THREE.Color("#e9e8f0");
  const cam = new THREE.PerspectiveCamera(50, 1, 0.03, 600);
  const ctl = new THREE.OrbitControls(cam, renderer.domElement);
  ctl.enableDamping = true; ctl.dampingFactor = 0.12;
  const hemi = new THREE.HemisphereLight(0xffffff, 0xd6cfbf, 0.55); scene.add(hemi);
  const amb = new THREE.AmbientLight(0xffffff, 0.28); scene.add(amb);
  const sun = new THREE.DirectionalLight(0xfff6e8, 0.8);
  sun.castShadow = true; sun.shadow.mapSize.set(touch ? 1024 : 2048, touch ? 1024 : 2048); sun.shadow.bias = -0.0006;
  const sc = sun.shadow.camera; sc.left = -20; sc.right = 20; sc.top = 20; sc.bottom = -20; sc.near = 1; sc.far = 120;
  scene.add(sun); scene.add(sun.target);
  const root = new THREE.Group(); scene.add(root);
  const MC = {};
  const mat = (c, o = {}) => {
    const k = c + JSON.stringify(o);
    return MC[k] || (MC[k] = new THREE.MeshStandardMaterial({ color: c, roughness: 0.85, metalness: 0, ...o }));
  };
  const box = (w, h, d, c, x, y, z, o) => {
    const m = new THREE.Mesh(new THREE.BoxGeometry(Math.max(w, 0.001), Math.max(h, 0.001), Math.max(d, 0.001)), mat(c, o));
    m.position.set(x, y, z); m.castShadow = true; m.receiveShadow = true; return m;
  };
  let run = false, mode = "over", opts = {}, sunState = { season: "e", hour: 12 };
  const lamps = new THREE.Group(); scene.add(lamps);
  // 歩きまわりモード
  const W = { fi: 0, x: 0, z: 0, yaw: 0, pitch: 0, eye: 1.55, joy: [0, 0], keys: new Set(), block: [], last: 0, onFloor: null };

  function resize() {
    const w = el.clientWidth, h = el.clientHeight; if (!w || !h) return;
    renderer.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix();
  }
  new ResizeObserver(resize).observe(el); resize();
  function loop(t) {
    if (!run) return;
    if (mode === "walk") walkStep(t || performance.now()); else ctl.update();
    renderer.render(scene, cam); requestAnimationFrame(loop);
  }

  function dispose(g) {
    g.traverse((o) => {
      if (o.geometry) o.geometry.dispose();
      if (o.isSprite || (o.material && o.material.isMeshBasicMaterial && o.material.map)) { o.material.map?.dispose(); o.material.dispose(); }
    });
    while (g.children.length) g.remove(g.children[0]);
  }

  // 床に書いた部屋名
  function floorLabel(r) {
    const c = document.createElement("canvas"); c.width = 512; c.height = 256;
    const g = c.getContext("2d"); g.fillStyle = "#2b2b33"; g.textAlign = "center"; g.textBaseline = "middle";
    const nm = r.name || r.type; let fs = 120; g.font = `bold ${fs}px -apple-system, sans-serif`;
    while (g.measureText(nm).width > 480 && fs > 40) { fs -= 6; g.font = `bold ${fs}px -apple-system, sans-serif`; }
    g.fillText(nm, 256, 96);
    const isF = rt(r.type).floor !== false;
    if (isF) { g.font = `600 70px -apple-system, sans-serif`; g.fillStyle = "#55555f"; g.fillText(`${((r.w * r.h) / 1.62).toFixed(1)}帖`, 256, 196); }
    const tex = new THREE.CanvasTexture(c);
    const wdt = Math.min(r.w * 0.7, 1.8); const m = new THREE.Mesh(new THREE.PlaneGeometry(wdt, wdt / 2), new THREE.MeshBasicMaterial({ map: tex, transparent: true, depthWrite: false }));
    m.rotation.x = -Math.PI / 2; m.renderOrder = 5;
    return m;
  }
  function label(text) {
    const c = document.createElement("canvas"); c.width = 320; c.height = 80;
    const g = c.getContext("2d");
    let fs = 38; g.font = `bold ${fs}px -apple-system, sans-serif`;
    while (g.measureText(text).width > 290 && fs > 18) { fs -= 2; g.font = `bold ${fs}px -apple-system, sans-serif`; }
    const tw = g.measureText(text).width + 28;
    g.fillStyle = "rgba(255,255,255,.88)";
    const x0 = (320 - tw) / 2; g.beginPath(); g.roundRect ? g.roundRect(x0, 12, tw, 56, 14) : g.rect(x0, 12, tw, 56); g.fill();
    g.fillStyle = "#26292e"; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText(text, 160, 41);
    const tex = new THREE.CanvasTexture(c);
    const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, depthTest: false, transparent: true }));
    sp.scale.set(1.6, 0.4, 1); sp.renderOrder = 10; return sp;
  }

  const furn = (o) => buildFurn(THREE, mat, box, o);

  // 壁（窓・ドアの穴あき）
  function walls(rooms, ops, e, H, color) {
    const g = new THREE.Group();
    if (H <= 0) return g;
    const glass = mat("#9fc4de", { transparent: true, opacity: 0.35, roughness: 0.1 });
    for (const s of wallSegs(rooms)) {
      const hz = s.dir === "h";
      const list = ops.filter((o) => {
        const oh = ((o.rot || 0) % 180) === 0;
        if (oh !== hz) return false;
        const perp = hz ? o.y : o.x, along = hz ? o.x : o.y;
        return Math.abs(perp - s.c) < 0.2 && along > s.s - 0.01 && along < s.e + 0.01;
      }).map((o) => { const d = odim(o); const along = hz ? o.x : o.y; return { a: along - d.w / 2, b: along + d.w / 2, sill: d.sill, head: d.head, t: d.t }; })
        .sort((a, b) => a.a - b.a);
      const piece = (a, b, y0, y1, gl) => {
        if (b - a < 0.005 || y1 - y0 < 0.005) return;
        let aa = a, bb = b; if (Math.abs(a - s.s) < 1e-6) aa -= WT / 2; if (Math.abs(b - s.e) < 1e-6) bb += WT / 2;
        const len = bb - aa, mid = (aa + bb) / 2, yc = e + (y0 + y1) / 2;
        const m = gl ? new THREE.Mesh(new THREE.BoxGeometry(hz ? len : 0.02, y1 - y0, hz ? 0.02 : len), glass)
          : box(hz ? len : WT, y1 - y0, hz ? WT : len, color, 0, 0, 0);
        m.position.set(hz ? mid : s.c, yc, hz ? s.c : mid);
        if (gl) m.castShadow = false;
        g.add(m);
      };
      let cur = s.s;
      for (const o of list) {
        const a = Math.max(o.a, s.s), b = Math.min(o.b, s.e); if (b <= a) continue;
        if (a > cur) piece(cur, a, 0, H);
        if (o.sill > 0) piece(a, b, 0, Math.min(o.sill, H));
        if (o.head < H) piece(a, b, o.head, H);
        if (o.t === "win" && o.sill < H) piece(a, b, o.sill, Math.min(o.head, H), true);
        cur = Math.max(cur, b);
      }
      if (cur < s.e) piece(cur, s.e, 0, H);
    }
    return g;
  }

  function roof(p, levels) {
    const g = new THREE.Group();
    const bl = (fi) => (p.floors[fi]?.rooms || []).filter((r) => isBuild(r) && !isOut(r));
    let topFi = Math.min(levels, p.floors.length) - 1;
    while (topFi > 0 && !bl(topFi).length) topFi--;
    const topRooms = bl(topFi);
    if (!topRooms.length) return g;
    const roofC = "#4c5258";
    const gable = (rooms, fi) => {
      const x0 = Math.min(...rooms.map((r) => r.x)), x1 = Math.max(...rooms.map((r) => r.x + r.w));
      const y0 = Math.min(...rooms.map((r) => r.y)), y1 = Math.max(...rooms.map((r) => r.y + r.h));
      const top = BASE + fi * FH + SLAB + CEIL + 0.25, oh = 0.45, pitch = 0.4;
      const alongX = x1 - x0 >= y1 - y0;
      const L = (alongX ? x1 - x0 : y1 - y0) + oh * 2, W = (alongX ? y1 - y0 : x1 - x0);
      const rise = (W / 2) * pitch;
      const sh = new THREE.Shape(); sh.moveTo(-W / 2, 0); sh.lineTo(W / 2, 0); sh.lineTo(0, rise); sh.lineTo(-W / 2, 0);
      const prism = new THREE.Mesh(new THREE.ExtrudeGeometry(sh, { depth: L - oh * 2, bevelEnabled: false }), mat("#f1ede4"));
      prism.castShadow = true;
      const cx = (x0 + x1) / 2, cz = (y0 + y1) / 2;
      if (alongX) { prism.rotation.y = Math.PI / 2; prism.position.set(x0, top - 0.25, cz); }
      else { prism.position.set(cx, top - 0.25, y0); }
      g.add(prism);
      const slopeLen = Math.hypot(W / 2 + oh, (W / 2 + oh) * pitch), ang = Math.atan(pitch);
      for (const sgn of [-1, 1]) {
        const sl = new THREE.Mesh(new THREE.BoxGeometry(alongX ? L : slopeLen, 0.1, alongX ? slopeLen : L), mat(roofC));
        sl.castShadow = true; sl.receiveShadow = true;
        if (alongX) { sl.rotation.x = sgn * ang; sl.position.set(cx, top - 0.25 + rise / 2 - ((oh * pitch) / 2) + 0.06, cz + sgn * ((W / 2 + oh) / 2)); }
        else { sl.rotation.z = -sgn * ang; sl.position.set(cx + sgn * ((W / 2 + oh) / 2), top - 0.25 + rise / 2 - ((oh * pitch) / 2) + 0.06, cz); }
        g.add(sl);
      }
    };
    gable(topRooms, topFi);
    // 上の階がない部分の屋根（下屋）
    for (let fi = 0; fi < topFi; fi++) {
      const lo = bl(fi), up = bl(fi + 1); if (!lo.length) continue;
      const { xs, ys, cov } = unionInfo(lo); const ny = ys.length - 1;
      const top = BASE + fi * FH + SLAB + CEIL + 0.3;
      for (let i = 0; i < xs.length - 1; i++) for (let j = 0; j < ny; j++) {
        if (!cov[i * ny + j]) continue;
        const mx = (xs[i] + xs[i + 1]) / 2, my = (ys[j] + ys[j + 1]) / 2;
        if (up.some((r) => mx > r.x && mx < r.x + r.w && my > r.y && my < r.y + r.h)) continue;
        g.add(box(xs[i + 1] - xs[i] + 0.02, 0.12, ys[j + 1] - ys[j] + 0.02, roofC, mx, top, my));
      }
    }
    return g;
  }

  function build(o = opts) {
    opts = o;
    const p = api.getPlan(); const st = p.site;
    dispose(root);
    const plane = (w, d, c, x, y, z) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, d), mat(c)); m.rotation.x = -Math.PI / 2; m.position.set(x, y, z); m.receiveShadow = true; root.add(m); };
    plane(300, 300, "#d9ddcc", st.w / 2, -0.02, st.d / 2);
    plane(st.w, st.d, "#e8ebdf", st.w / 2, 0, st.d / 2);
    // 道路（向きは図の下側に固定）
    plane(st.w + 60, st.road, "#8e908f", st.w / 2, 0.003, st.d + st.road / 2);
    // 境界ブロック
    for (const [w, d, x, z] of [[st.w, 0.12, st.w / 2, 0.06], [0.12, st.d, 0.06, st.d / 2], [0.12, st.d, st.w - 0.06, st.d / 2]]) root.add(box(w, 0.3, d, "#c9c5bc", x, 0.15, z));
    const wallH = o.walls === "full" ? CEIL : o.walls === "low" ? 1.0 : 0;
    const levels = Math.min(o.levels ?? 3, p.floors.length);
    for (let fi = 0; fi < levels; fi++) {
      const f = p.floors[fi]; const e = BASE + fi * FH;
      for (const r of f.rooms) {
        const t = rt(r.type); const cx = r.x + r.w / 2, cz = r.y + r.h / 2;
        if (fi === 0 && isBuild(r) && !isOut(r)) root.add(box(r.w, BASE, r.h, "#c4c1bb", cx, BASE / 2, cz));
        if (!t.f) continue;
        const col = FLOORCOL[t.f] || "#caa67b";
        if (fi === 0 && isOut(r)) { const top = r.type === "ウッドデッキ" ? BASE - 0.05 : 0.2; root.add(box(r.w, top, r.h, col, cx, top / 2, cz)); continue; }
        if (fi === 0) root.add(box(r.w, SLAB, r.h, col, cx, e + SLAB / 2, cz));
        else {
          const th = isOut(r) ? 0.2 : (e + SLAB) - (BASE + SLAB + CEIL);
          root.add(box(r.w, th, r.h, col, cx, e + SLAB - th / 2, cz));
        }
        if (r.type === "階段" && fi < p.floors.length - 1) {
          // 簡易の階段：長い方向に段を並べる
          const n = 14, alongX = r.w >= r.h, len = alongX ? r.w : r.h, step = len / n, rise = FH / n;
          for (let i = 0; i < n; i++) {
            const hgt = rise * (i + 1);
            const sx = alongX ? r.x + step * (i + 0.5) : cx, sz = alongX ? cz : r.y + r.h - step * (i + 0.5);
            root.add(box(alongX ? step : r.w * 0.9, hgt, alongX ? r.h * 0.9 : step, "#b38f66", sx, e + SLAB + hgt / 2, sz));
          }
        }
      }
      const inRooms = f.rooms.filter((r) => !isOut(r));
      if (wallH === CEIL && (fi < levels - 1 || mode === "walk" || (o.roof && fi > 0))) {
        for (const r of inRooms) {
          if (r.type === "吹抜" || ((p.floors[fi + 1]?.rooms || []).some((u) => u.type === "吹抜" && overlap2(u, r)))) continue;
          const c = box(r.w + 0.02, 0.02, r.h + 0.02, "#f7f6f2", r.x + r.w / 2, e + SLAB + CEIL - 0.012, r.y + r.h / 2); c.castShadow = false; c.receiveShadow = false; root.add(c);
        }
      }
      const outRooms = f.rooms.filter((r) => isOut(r));
      root.add(walls(inRooms, f.open, e + SLAB, wallH === CEIL ? CEIL + 0.03 : wallH, "#fbfbfc"));
      if (wallH > 0 && fi > 0) root.add(walls(outRooms, [], e + SLAB, Math.min(1.1, wallH), "#e9e6df"));
      if (o.furn !== false) for (const it of f.furn) {
        const inside = f.rooms.some((r) => it.x >= r.x && it.x <= r.x + r.w && it.y >= r.y && it.y <= r.y + r.h);
        const m = furn(it); m.position.set(it.x, inside || fi > 0 ? e + SLAB : 0, it.y); root.add(m);
      }
    }
    if (o.labels && mode === "over" && !(o.roof && wallH === CEIL)) {
      const fi = levels - 1; const f = p.floors[fi]; const e = BASE + fi * FH;
      for (const r of f.rooms) { if (r.type === "吹抜" || Math.min(r.w, r.h) < 0.8) continue; const s = floorLabel(r); s.position.set(r.x + r.w / 2, (fi === 0 && isOut(r) ? 0.21 : e + SLAB) + 0.012, r.y + r.h / 2); root.add(s); }
    }
    if (o.roof && wallH === CEIL && mode === "over") root.add(roof(p, levels));
    // 夜の照明（部屋ごとに天井の明かり）
    while (lamps.children.length) lamps.remove(lamps.children[0]);
    const lit = [];
    for (let fi = 0; fi < levels; fi++) for (const r of p.floors[fi].rooms) if (!isOut(r) && r.type !== "吹抜") lit.push([r, fi]);
    lit.sort((a, b) => b[0].w * b[0].h - a[0].w * a[0].h);
    for (const [r, fi] of lit.slice(0, touch ? 6 : 12)) { const L = new THREE.PointLight(0xffd9a8, 0.9, Math.max(r.w, r.h) * 1.6 + 1.5, 2); L.position.set(r.x + r.w / 2, BASE + fi * FH + SLAB + CEIL - 0.15, r.y + r.h / 2); lamps.add(L); }
    if (mode === "walk") walkBlocks();
    setSun(sunState.season, sunState.hour);
  }

  function setSun(season, hour) {
    sunState = { season, hour };
    const p = api.getPlan(); const st = p.site;
    const { alt, az } = sunPos(season, hour);
    const [sx, sy] = southVec(st.roadDir); const wx = -sy, wy = sx; // 西 = 南を時計回りに90°
    const hx = sx * Math.cos(az) + wx * Math.sin(az), hz = sy * Math.cos(az) + wy * Math.sin(az);
    const cx = st.w / 2, cz = st.d / 2, R = 40;
    const up = Math.max(alt, -0.05);
    sun.position.set(cx + hx * Math.cos(up) * R, Math.sin(up) * R + 0.01, cz + hz * Math.cos(up) * R);
    sun.target.position.set(cx, 0, cz);
    sun.intensity = alt > 0 ? 0.2 + 0.55 * Math.min(1, Math.sin(alt) * 2) : 0;
    lamps.visible = alt < 0.12;
    hemi.intensity = alt > 0 ? 0.55 : 0.32;
    scene.background.set(alt > 0 ? "#e9e8f0" : "#8f93a6");
    return { alt: alt * 180 / Math.PI, az: az * 180 / Math.PI };
  }

  function overview() {
    mode = "over"; ctl.enabled = true; cam.fov = 50; cam.updateProjectionMatrix(); W.keys.clear(); W.joy = [0, 0];
    const st = api.getPlan().site;
    ctl.minDistance = 2; ctl.maxDistance = 120; ctl.enablePan = true; ctl.maxPolarAngle = Math.PI * 0.495; ctl.rotateSpeed = 1;
    const sz = Math.max(st.w, st.d); cam.position.set(st.w / 2 + sz * 0.4, sz * 1.0, st.d / 2 + sz * 0.95); ctl.target.set(st.w / 2, 0.8, st.d / 2 - sz * 0.05); ctl.update();
  }
  // ── 歩きまわり ──
  function walkBlocks() {
    const f = api.getPlan().floors[W.fi];
    const rooms = f.rooms.filter((r) => !isOut(r));
    const doors = f.open.filter((o) => odim(o).t !== "win");
    W.block = [];
    for (const sg of wallSegs(rooms)) {
      const hz = sg.dir === "h";
      const gaps = doors.filter((o) => (((o.rot || 0) % 180) === 0) === hz && Math.abs((hz ? o.y : o.x) - sg.c) < 0.2)
        .map((o) => { const a = hz ? o.x : o.y, w = odim(o).w; return [a - w / 2 + 0.05, a + w / 2 - 0.05]; }).sort((a, b) => a[0] - b[0]);
      let cur = sg.s;
      for (const [a, b] of gaps) { if (b <= sg.s || a >= sg.e) continue; if (a > cur) W.block.push({ hz, c: sg.c, s: cur, e: a }); cur = Math.max(cur, b); }
      if (cur < sg.e) W.block.push({ hz, c: sg.c, s: cur, e: sg.e });
    }
    // 吹抜は落ちないように囲う
    for (const r of rooms.filter((x) => x.type === "吹抜")) W.block.push({ hz: true, c: r.y, s: r.x, e: r.x + r.w }, { hz: true, c: r.y + r.h, s: r.x, e: r.x + r.w }, { hz: false, c: r.x, s: r.y, e: r.y + r.h }, { hz: false, c: r.x + r.w, s: r.y, e: r.y + r.h });
  }
  function hits(x, z) {
    const R = 0.22;
    return W.block.some((b) => {
      const along = b.hz ? x : z, perp = b.hz ? z : x;
      const a = Math.max(b.s, Math.min(b.e, along));
      return Math.hypot(along - a, perp - b.c) < R;
    });
  }
  function camSet() {
    const y = BASE + W.fi * FH + SLAB + W.eye;
    cam.position.set(W.x, y, W.z);
    const cp = Math.cos(W.pitch);
    cam.lookAt(W.x + Math.sin(W.yaw) * cp, y + Math.sin(W.pitch), W.z - Math.cos(W.yaw) * cp);
  }
  function walkStep(t) {
    const dt = Math.min(0.05, (t - (W.last || t)) / 1000); W.last = t;
    let f = -W.joy[1], r = W.joy[0];
    const k = W.keys;
    if (k.has("f")) f += 1; if (k.has("b")) f -= 1; if (k.has("sl")) r -= 1; if (k.has("sr")) r += 1;
    if (k.has("l")) W.yaw -= 1.8 * dt; if (k.has("r")) W.yaw += 1.8 * dt;
    const len = Math.hypot(f, r);
    if (len > 0.05) {
      const sp = 1.4 * Math.min(1, len) * dt / Math.max(1, len);
      const dx = (Math.sin(W.yaw) * f + Math.cos(W.yaw) * r) * sp, dz = (-Math.cos(W.yaw) * f + Math.sin(W.yaw) * r) * sp;
      if (!hits(W.x + dx, W.z + dz)) { W.x += dx; W.z += dz; }
      else if (!hits(W.x + dx, W.z)) W.x += dx;
      else if (!hits(W.x, W.z + dz)) W.z += dz;
      const here = api.getPlan().floors[W.fi].rooms.find((rr) => W.x >= rr.x && W.x <= rr.x + rr.w && W.z >= rr.y && W.z <= rr.y + rr.h);
      if (here?.id !== W.room) { W.room = here?.id; W.onRoom?.(here, W.fi); }
    }
    camSet();
  }
  function walk(fi, id, eye) {
    const p = api.getPlan(); const r = p.floors[fi].rooms.find((x) => x.id === id) || p.floors[fi].rooms.find((x) => !isOut(x));
    if (!r) return false;
    mode = "walk"; ctl.enabled = false; cam.fov = 70; cam.updateProjectionMatrix();
    W.fi = fi; W.x = r.x + r.w / 2; W.z = r.y + r.h - Math.min(0.5, r.h / 3); W.yaw = 0; W.pitch = -0.05; W.room = r.id; W.last = 0;
    if (eye) W.eye = eye;
    walkBlocks(); camSet(); W.onRoom?.(r, fi);
    return true;
  }
  function walkFloor(fi) {
    if (mode !== "walk") return;
    const p = api.getPlan(); const rooms = (p.floors[fi]?.rooms || []).filter((x) => !isOut(x));
    if (!rooms.length) return;
    // 同じ場所に部屋があればそこへ、なければ階段へ
    const here = rooms.find((r) => W.x >= r.x && W.x <= r.x + r.w && W.z >= r.y && W.z <= r.y + r.h) || rooms.find((r) => r.type === "階段") || rooms[0];
    W.fi = fi;
    if (!(W.x >= here.x && W.x <= here.x + here.w && W.z >= here.y && W.z <= here.y + here.h)) { W.x = here.x + here.w / 2; W.z = here.y + here.h / 2; }
    walkBlocks(); W.room = here.id; W.onRoom?.(here, fi);
  }
  function look(dx, dy) { if (mode !== "walk") return; W.yaw += dx * 0.006; W.pitch = Math.max(-1.2, Math.min(1.2, W.pitch - dy * 0.006)); }
  // 画面ドラッグで見回す
  let lp = null;
  renderer.domElement.addEventListener("pointerdown", (e) => { if (mode === "walk") { lp = { id: e.pointerId, x: e.clientX, y: e.clientY }; try { renderer.domElement.setPointerCapture(e.pointerId); } catch (_) { /* */ } } });
  renderer.domElement.addEventListener("pointermove", (e) => { if (lp && e.pointerId === lp.id) { look(e.clientX - lp.x, e.clientY - lp.y); lp.x = e.clientX; lp.y = e.clientY; } });
  const lpEnd = (e) => { if (lp && e.pointerId === lp.id) lp = null; };
  renderer.domElement.addEventListener("pointerup", lpEnd); renderer.domElement.addEventListener("pointercancel", lpEnd);
  function shot() { ctl.update(); renderer.render(scene, cam); return renderer.domElement.toDataURL("image/png"); }

  return {
    build, setSun, overview, walk, walkFloor, look, shot, resize,
    setJoy(x, y) { W.joy = [x, y]; },
    key(k, on) { on ? W.keys.add(k) : W.keys.delete(k); },
    setEye(h) { W.eye = h; },
    onRoom(fn) { W.onRoom = fn; },
    get walkFloorNo() { return W.fi; },
    get mode() { return mode; },
    start() { if (!run) { run = true; resize(); loop(); } },
    stop() { run = false; },
  };
}
