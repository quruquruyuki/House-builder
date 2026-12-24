(() => {
  var __create = Object.create;
  var __defProp = Object.defineProperty;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __getProtoOf = Object.getPrototypeOf;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __require = /* @__PURE__ */ ((x) => typeof require !== "undefined" ? require : typeof Proxy !== "undefined" ? new Proxy(x, {
    get: (a, b) => (typeof require !== "undefined" ? require : a)[b]
  }) : x)(function(x) {
    if (typeof require !== "undefined") return require.apply(this, arguments);
    throw Error('Dynamic require of "' + x + '" is not supported');
  });
  var __copyProps = (to, from, except, desc) => {
    if (from && typeof from === "object" || typeof from === "function") {
      for (let key of __getOwnPropNames(from))
        if (!__hasOwnProp.call(to, key) && key !== except)
          __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
    }
    return to;
  };
  var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
    // If the importer is in node compatibility mode or this is not an ESM
    // file that has been converted to a CommonJS file using a Babel-
    // compatible transform (i.e. "__esModule" has not been set), then set
    // "default" to the CommonJS "module.exports" for node compatibility.
    isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
    mod
  ));

  // consts.js
  var TSUBO = 3.305785;
  var JO = 1.62;
  var MOD = 0.455;
  var BASE = 0.5;
  var FH = 2.9;
  var CEIL = 2.4;
  var SLAB = 0.06;
  var WT = 0.12;
  var RT = {
    "LDK": { c: "#efe7d6", f: "wood", w: 5.46, h: 4.55, cat: "live" },
    "\u30EA\u30D3\u30F3\u30B0": { c: "#efe7d6", f: "wood", w: 3.64, h: 3.64, cat: "live" },
    "\u30C0\u30A4\u30CB\u30F3\u30B0": { c: "#efe7d6", f: "wood", w: 2.73, h: 2.73, cat: "live" },
    "\u30AD\u30C3\u30C1\u30F3": { c: "#efe7d6", f: "wood", w: 2.73, h: 1.82, cat: "live" },
    "\u6D0B\u5BA4": { c: "#efe7d6", f: "wood", w: 3.64, h: 2.73, cat: "room" },
    "\u4E3B\u5BDD\u5BA4": { c: "#efe7d6", f: "wood", w: 3.64, h: 3.64, cat: "room" },
    "\u5B50\u3069\u3082\u90E8\u5C4B": { c: "#efe7d6", f: "wood", w: 2.73, h: 3.64, cat: "room" },
    "\u548C\u5BA4": { c: "#e4e8cc", f: "tatami", w: 2.73, h: 2.73, cat: "room" },
    "\u66F8\u658E": { c: "#efe7d6", f: "wood", w: 1.82, h: 1.82, cat: "room" },
    "\u6D74\u5BA4": { c: "#d7e4ef", f: "wet", w: 1.82, h: 1.82, cat: "wet" },
    "\u6D17\u9762\u6240": { c: "#d7e4ef", f: "wet", w: 1.82, h: 1.82, cat: "wet" },
    "\u30C8\u30A4\u30EC": { c: "#d7e4ef", f: "wet", w: 0.91, h: 1.82, cat: "wet" },
    "\u30E9\u30F3\u30C9\u30EA\u30FC": { c: "#d7e4ef", f: "wet", w: 1.82, h: 1.82, cat: "wet" },
    "\u7384\u95A2": { c: "#d9d9dc", f: "stone", w: 1.82, h: 1.82, cat: "pass" },
    "\u30DB\u30FC\u30EB": { c: "#efe7d6", f: "wood", w: 1.82, h: 1.82, cat: "pass" },
    "\u5ECA\u4E0B": { c: "#efe7d6", f: "wood", w: 0.91, h: 2.73, cat: "pass" },
    "\u968E\u6BB5": { c: "#e6dcc8", f: "stair", w: 1.82, h: 1.82, cat: "pass" },
    "WIC": { c: "#ebe4d4", f: "wood", w: 1.82, h: 1.82, cat: "store" },
    "\u53CE\u7D0D": { c: "#ebe4d4", f: "wood", w: 0.91, h: 0.91, cat: "store" },
    "\u7D0D\u6238": { c: "#ebe4d4", f: "wood", w: 1.82, h: 1.82, cat: "store" },
    "SIC": { c: "#d9d9dc", f: "stone", w: 0.91, h: 1.82, cat: "store" },
    "\u30D1\u30F3\u30C8\u30EA\u30FC": { c: "#ebe4d4", f: "wood", w: 0.91, h: 1.82, cat: "store" },
    "\u5099\u84C4\u5009\u5EAB": { c: "#ebe4d4", f: "wood", w: 0.91, h: 1.82, cat: "store" },
    "\u84C4\u96FB\u6C60\u7F6E\u5834": { c: "#e2e2e5", f: "stone", w: 0.91, h: 0.91, cat: "store" },
    "\u5B85\u914D\u30DC\u30C3\u30AF\u30B9": { c: "#e2e2e5", f: "stone", w: 0.91, h: 0.455, cat: "store" },
    "\u5C0F\u5C4B\u88CF\u53CE\u7D0D": { c: "#ebe4d4", f: "wood", w: 2.73, h: 1.82, cat: "store", floor: false },
    "\u30AC\u30EC\u30FC\u30B8": { c: "#e2e2e5", f: "stone", w: 2.73, h: 5.46, cat: "garage" },
    "\u5439\u629C": { c: "#ffffff", f: null, w: 1.82, h: 1.82, cat: "void", floor: false },
    "\u30D0\u30EB\u30B3\u30CB\u30FC": { c: "#ffffff", f: "deck", w: 3.64, h: 0.91, cat: "out", floor: false, build: false, out: true },
    "\u30DD\u30FC\u30C1": { c: "#ececef", f: "stone", w: 1.82, h: 0.91, cat: "out", floor: false, build: false, out: true },
    "\u30A6\u30C3\u30C9\u30C7\u30C3\u30AD": { c: "#e0c9a6", f: "wdeck", w: 2.73, h: 1.82, cat: "out", floor: false, build: false, out: true }
  };
  var RT_GROUPS = [
    ["\u304F\u3064\u308D\u3050\u30FB\u98DF\u3079\u308B", ["LDK", "\u30EA\u30D3\u30F3\u30B0", "\u30C0\u30A4\u30CB\u30F3\u30B0", "\u30AD\u30C3\u30C1\u30F3"]],
    ["\u500B\u5BA4", ["\u4E3B\u5BDD\u5BA4", "\u5B50\u3069\u3082\u90E8\u5C4B", "\u6D0B\u5BA4", "\u548C\u5BA4", "\u66F8\u658E"]],
    ["\u6C34\u307E\u308F\u308A", ["\u6D74\u5BA4", "\u6D17\u9762\u6240", "\u30C8\u30A4\u30EC", "\u30E9\u30F3\u30C9\u30EA\u30FC"]],
    ["\u901A\u8DEF\u30FB\u968E\u6BB5", ["\u7384\u95A2", "\u30DB\u30FC\u30EB", "\u5ECA\u4E0B", "\u968E\u6BB5"]],
    ["\u53CE\u7D0D", ["WIC", "\u53CE\u7D0D", "\u7D0D\u6238", "SIC", "\u30D1\u30F3\u30C8\u30EA\u30FC", "\u5C0F\u5C4B\u88CF\u53CE\u7D0D"]],
    ["\u5BB9\u7A4D\u7387\u306E\u7DE9\u548C", ["\u5099\u84C4\u5009\u5EAB", "\u84C4\u96FB\u6C60\u7F6E\u5834", "\u5B85\u914D\u30DC\u30C3\u30AF\u30B9"]],
    ["\u305D\u306E\u4ED6", ["\u30AC\u30EC\u30FC\u30B8", "\u5439\u629C", "\u30D0\u30EB\u30B3\u30CB\u30FC", "\u30DD\u30FC\u30C1", "\u30A6\u30C3\u30C9\u30C7\u30C3\u30AD"]]
  ];
  var FLOORCOL = { wood: "#efe6d2", tatami: "#d9dfae", wet: "#dbe7f0", stone: "#cfcfd3", stair: "#d8c6a6", deck: "#e4e4e8", wdeck: "#b48e64" };
  var rt = (t) => RT[t] || RT["\u6D0B\u5BA4"];
  var isFloor = (r) => rt(r.type).floor !== false;
  var isBuild = (r) => rt(r.type).build !== false;
  var isOut = (r) => !!rt(r.type).out;
  var isHabitable = (r) => ["live", "room"].includes(rt(r.type).cat);
  var FURN = {
    sofa3: { n: "\u30BD\u30D5\u30A1 3\u4EBA", w: 2, d: 0.88, h: 0.8, c: "#8a9bb0", s: "sofa", g: "\u30EA\u30D3\u30F3\u30B0" },
    sofa2: { n: "\u30BD\u30D5\u30A1 2\u4EBA", w: 1.6, d: 0.85, h: 0.8, c: "#8a9bb0", s: "sofa", g: "\u30EA\u30D3\u30F3\u30B0" },
    lowtable: { n: "\u30ED\u30FC\u30C6\u30FC\u30D6\u30EB", w: 1, d: 0.5, h: 0.38, c: "#9b7350", s: "table", g: "\u30EA\u30D3\u30F3\u30B0" },
    tv: { n: "\u30C6\u30EC\u30D3\u53F0", w: 1.8, d: 0.42, h: 0.45, c: "#5d5148", s: "tv", g: "\u30EA\u30D3\u30F3\u30B0" },
    dining4: { n: "\u30C0\u30A4\u30CB\u30F3\u30B0 4\u4EBA", w: 1.35, d: 0.8, h: 0.72, c: "#9b7350", s: "dining", g: "\u30C0\u30A4\u30CB\u30F3\u30B0\u30FB\u30AD\u30C3\u30C1\u30F3" },
    dining6: { n: "\u30C0\u30A4\u30CB\u30F3\u30B0 6\u4EBA", w: 1.8, d: 0.9, h: 0.72, c: "#9b7350", s: "dining", g: "\u30C0\u30A4\u30CB\u30F3\u30B0\u30FB\u30AD\u30C3\u30C1\u30F3" },
    kitchenI: { n: "\u30AD\u30C3\u30C1\u30F3 I\u578B", w: 2.55, d: 0.65, h: 0.85, c: "#e8e6e1", s: "kitchen", g: "\u30C0\u30A4\u30CB\u30F3\u30B0\u30FB\u30AD\u30C3\u30C1\u30F3" },
    kitchenIs: { n: "\u30A2\u30A4\u30E9\u30F3\u30C9\u30AD\u30C3\u30C1\u30F3", w: 2.59, d: 0.97, h: 0.85, c: "#e8e6e1", s: "kitchen", g: "\u30C0\u30A4\u30CB\u30F3\u30B0\u30FB\u30AD\u30C3\u30C1\u30F3" },
    fridge: { n: "\u51B7\u8535\u5EAB", w: 0.69, d: 0.74, h: 1.85, c: "#d9dcde", g: "\u30C0\u30A4\u30CB\u30F3\u30B0\u30FB\u30AD\u30C3\u30C1\u30F3" },
    cupboard: { n: "\u98DF\u5668\u68DA", w: 1.2, d: 0.45, h: 2, c: "#b08a63", g: "\u30C0\u30A4\u30CB\u30F3\u30B0\u30FB\u30AD\u30C3\u30C1\u30F3" },
    bedS: { n: "\u30D9\u30C3\u30C9 S", w: 0.97, d: 1.95, h: 0.45, c: "#f1efe9", s: "bed", g: "\u5BDD\u5BA4\u30FB\u500B\u5BA4" },
    bedSD: { n: "\u30D9\u30C3\u30C9 SD", w: 1.2, d: 1.95, h: 0.45, c: "#f1efe9", s: "bed", g: "\u5BDD\u5BA4\u30FB\u500B\u5BA4" },
    bedD: { n: "\u30D9\u30C3\u30C9 D", w: 1.4, d: 1.95, h: 0.45, c: "#f1efe9", s: "bed", g: "\u5BDD\u5BA4\u30FB\u500B\u5BA4" },
    bedQ: { n: "\u30D9\u30C3\u30C9 Q", w: 1.6, d: 1.95, h: 0.45, c: "#f1efe9", s: "bed", g: "\u5BDD\u5BA4\u30FB\u500B\u5BA4" },
    desk: { n: "\u30C7\u30B9\u30AF", w: 1, d: 0.6, h: 0.72, c: "#b08a63", s: "table", g: "\u5BDD\u5BA4\u30FB\u500B\u5BA4" },
    shelf: { n: "\u672C\u68DA", w: 0.9, d: 0.35, h: 1.8, c: "#b08a63", g: "\u5BDD\u5BA4\u30FB\u500B\u5BA4" },
    wardrobe: { n: "\u30BF\u30F3\u30B9", w: 1, d: 0.6, h: 1.8, c: "#b08a63", g: "\u5BDD\u5BA4\u30FB\u500B\u5BA4" },
    washer: { n: "\u6D17\u6FEF\u6A5F", w: 0.64, d: 0.64, h: 1.05, c: "#eef0f2", g: "\u6C34\u307E\u308F\u308A" },
    tub: { n: "\u6D74\u69FD", w: 1.6, d: 0.8, h: 0.55, c: "#f4f7f8", s: "tub", g: "\u6C34\u307E\u308F\u308A" },
    vanity: { n: "\u6D17\u9762\u53F0", w: 0.75, d: 0.55, h: 0.85, c: "#f4f4f2", g: "\u6C34\u307E\u308F\u308A" },
    toilet: { n: "\u4FBF\u5668", w: 0.4, d: 0.7, h: 0.75, c: "#fafafa", s: "toilet", g: "\u6C34\u307E\u308F\u308A" },
    piano: { n: "\u30D4\u30A2\u30CE", w: 1.55, d: 0.65, h: 1.3, c: "#26221f", g: "\u305D\u306E\u4ED6" },
    mirror: { n: "\u59FF\u898B", w: 0.4, d: 0.3, h: 1.5, c: "#d8dde2", g: "\u305D\u306E\u4ED6" },
    other: { n: "\u305D\u306E\u4ED6\u306E\u5BB6\u5177", w: 0.8, d: 0.4, h: 0.8, c: "#cfc6b8", g: "\u305D\u306E\u4ED6" },
    plant: { n: "\u89B3\u8449\u690D\u7269", w: 0.4, d: 0.4, h: 1.4, c: "#5d8a4e", s: "plant", g: "\u305D\u306E\u4ED6" },
    car: { n: "\u8ECA\uFF08\u666E\u901A\u8ECA\uFF09", w: 1.75, d: 4.7, h: 1.5, c: "#6c7f99", s: "car", g: "\u5916" },
    carK: { n: "\u8ECA\uFF08\u8EFD\uFF09", w: 1.48, d: 3.4, h: 1.65, c: "#c9b28a", s: "car", g: "\u5916" },
    bike: { n: "\u81EA\u8EE2\u8ECA", w: 0.6, d: 1.8, h: 1, c: "#555555", g: "\u5916" }
  };
  var CUSTOM = {};
  var fdef = (kind) => {
    if (String(kind).startsWith("custom:")) {
      const c = CUSTOM[kind.slice(7)];
      if (c) return { n: c.name, w: c.w, d: c.d, h: c.h, c: c.color || "#b9a58c", s: "custom", g: c.category || "\u305D\u306E\u4ED6", parts: c.parts, custom: true };
      return { n: "\uFF08\u524A\u9664\u3055\u308C\u305F\u5BB6\u5177\uFF09", w: 0.8, d: 0.8, h: 0.8, c: "#bbb", g: "\u305D\u306E\u4ED6" };
    }
    return FURN[kind];
  };
  var INV = {};
  var fdim = (o) => {
    var _a, _b, _c, _d, _e, _f;
    const it = o.inv ? INV[o.inv] : null;
    if (it) {
      const k2 = (it.model && CUSTOM[it.model] ? fdef("custom:" + it.model) : FURN[it.kind]) || FURN.other;
      return { w: (_a = it.w) != null ? _a : k2.w, d: (_b = it.d) != null ? _b : k2.d, h: (_c = it.h) != null ? _c : k2.h, c: k2.c, n: it.name || k2.n, s: k2.s, parts: k2.parts, base: k2, photo: it.photo, inv: it };
    }
    const k = fdef(o.kind) || { n: "?", w: 1, d: 1, h: 1, c: "#999" };
    return { w: (_d = o.w) != null ? _d : k.w, d: (_e = o.d) != null ? _e : k.d, h: (_f = o.h) != null ? _f : k.h, c: k.c, n: o.name || k.n, s: k.s, parts: k.parts, base: k };
  };
  var TYPES = [
    ["sofa3", "\u30BD\u30D5\u30A1", "sofa"],
    ["bedSD", "\u30D9\u30C3\u30C9", "bed"],
    ["fridge", "\u51B7\u8535\u5EAB", "fridge"],
    ["washer", "\u6D17\u6FEF\u6A5F", "washer"],
    ["dining4", "\u30C6\u30FC\u30D6\u30EB", "table"],
    ["desk", "\u30C7\u30B9\u30AF", "desk"],
    ["shelf", "\u672C\u68DA", "shelf"],
    ["tv", "\u30C6\u30EC\u30D3\u53F0", "tv"],
    ["wardrobe", "\u30BF\u30F3\u30B9", "wardrobe"],
    ["cupboard", "\u98DF\u5668\u68DA", "cupboard"],
    ["lowtable", "\u30ED\u30FC\u30C6\u30FC\u30D6\u30EB", "low"],
    ["piano", "\u30D4\u30A2\u30CE", "piano"],
    ["plant", "\u690D\u7269", "plant"],
    ["mirror", "\u59FF\u898B", "mirror"],
    ["bike", "\u81EA\u8EE2\u8ECA", "bike"],
    ["car", "\u8ECA", "car"],
    ["other", "\u305D\u306E\u4ED6", "box"]
  ];
  var IC = {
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
    box: "M4 7l8-4 8 4v10l-8 4-8-4zM4 7l8 4 8-4M12 11v10"
  };
  var iconSvg = (key) => `<svg class="fic" viewBox="0 0 24 24"><path d="${IC[key] || IC.box}"/></svg>`;
  var iconOf = (kind) => {
    var _a;
    const t = TYPES.find((x) => x[0] === kind);
    if (t) return t[2];
    const s = (_a = FURN[kind]) == null ? void 0 : _a.s;
    return { sofa: "sofa", bed: "bed", table: "table", dining: "table", tv: "tv", kitchen: "cupboard", tub: "box", toilet: "box", car: "car", plant: "plant" }[s] || (/bed/.test(kind) ? "bed" : /car/.test(kind) ? "car" : "box");
  };
  var OPEN = {
    door: { n: "\u958B\u304D\u6238", w: 0.8, sill: 0, head: 2, t: "door" },
    sliding: { n: "\u5F15\u304D\u6238", w: 0.9, sill: 0, head: 2, t: "slide" },
    entrance: { n: "\u7384\u95A2\u30C9\u30A2", w: 0.9, sill: 0, head: 2.2, t: "door" },
    window: { n: "\u8170\u7A93", w: 1.65, sill: 0.9, head: 2, t: "win" },
    tall_window: { n: "\u6383\u304D\u51FA\u3057\u7A93", w: 1.65, sill: 0, head: 2, t: "win" },
    small_window: { n: "\u5C0F\u7A93", w: 0.6, sill: 1.3, head: 1.8, t: "win" }
  };
  var odim = (o) => {
    var _a, _b, _c;
    const k = OPEN[o.kind] || OPEN.window;
    return { w: (_a = o.w) != null ? _a : k.w, sill: (_b = o.sill) != null ? _b : k.sill, head: (_c = o.head) != null ? _c : k.head, t: k.t, n: k.n };
  };
  var ZONES = {
    "\u7B2C\u4E00\u7A2E\u4F4E\u5C64\u4F4F\u5C45\u5C02\u7528\u5730\u57DF": [50, 100, 0.4],
    "\u7B2C\u4E8C\u7A2E\u4F4E\u5C64\u4F4F\u5C45\u5C02\u7528\u5730\u57DF": [50, 100, 0.4],
    "\u7530\u5712\u4F4F\u5C45\u5730\u57DF": [50, 100, 0.4],
    "\u7B2C\u4E00\u7A2E\u4E2D\u9AD8\u5C64\u4F4F\u5C45\u5C02\u7528\u5730\u57DF": [60, 200, 0.4],
    "\u7B2C\u4E8C\u7A2E\u4E2D\u9AD8\u5C64\u4F4F\u5C45\u5C02\u7528\u5730\u57DF": [60, 200, 0.4],
    "\u7B2C\u4E00\u7A2E\u4F4F\u5C45\u5730\u57DF": [60, 200, 0.4],
    "\u7B2C\u4E8C\u7A2E\u4F4F\u5C45\u5730\u57DF": [60, 200, 0.4],
    "\u6E96\u4F4F\u5C45\u5730\u57DF": [60, 200, 0.4],
    "\u8FD1\u96A3\u5546\u696D\u5730\u57DF": [80, 300, 0.6],
    "\u6E96\u5DE5\u696D\u5730\u57DF": [60, 200, 0.6],
    "\u305D\u306E\u4ED6\uFF08\u624B\u5165\u529B\uFF09": null
  };
  var r3 = (v) => Math.round(v * 1e3) / 1e3;
  var snapTo = (v, s) => r3(Math.round(v / s) * s);
  var uid = () => Math.random().toString(36).slice(2, 10);
  function unionInfo(rects) {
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
          cov[i * ny + j] = 1;
          area += (xs[i + 1] - xs[i]) * (ys[j + 1] - ys[j]);
        }
      }
    }
    let perim = 0;
    const at = (i, j) => i < 0 || j < 0 || i >= nx || j >= ny ? 0 : cov[i * ny + j];
    for (let i = 0; i < nx; i++) for (let j = 0; j < ny; j++) {
      if (!at(i, j)) continue;
      const dx = xs[i + 1] - xs[i], dy = ys[j + 1] - ys[j];
      if (!at(i - 1, j)) perim += dy;
      if (!at(i + 1, j)) perim += dy;
      if (!at(i, j - 1)) perim += dx;
      if (!at(i, j + 1)) perim += dx;
    }
    return { area, perim, cov, xs, ys };
  }
  var unionArea = (rects) => unionInfo(rects).area;
  function wallSegs(rooms) {
    const H = /* @__PURE__ */ new Map(), V2 = /* @__PURE__ */ new Map();
    const add = (m, k, a, b) => {
      k = r3(k);
      if (!m.has(k)) m.set(k, []);
      m.get(k).push([Math.min(a, b), Math.max(a, b)]);
    };
    for (const r of rooms) {
      add(H, r.y, r.x, r.x + r.w);
      add(H, r.y + r.h, r.x, r.x + r.w);
      add(V2, r.x, r.y, r.y + r.h);
      add(V2, r.x + r.w, r.y, r.y + r.h);
    }
    const out = [];
    const merge = (m, dir) => {
      for (const [k, arr] of m) {
        arr.sort((a, b) => a[0] - b[0]);
        let [s, e] = arr[0];
        for (let i = 1; i <= arr.length; i++) {
          if (i < arr.length && arr[i][0] <= e + 1e-6) {
            e = Math.max(e, arr[i][1]);
            continue;
          }
          if (e - s > 1e-3) out.push(dir === "h" ? { dir, c: k, s, e } : { dir, c: k, s, e });
          if (i < arr.length) [s, e] = arr[i];
        }
      }
    };
    merge(H, "h");
    merge(V2, "v");
    return out;
  }
  function outerSegs(rooms) {
    const segs = wallSegs(rooms);
    const inside = (x, y) => rooms.some((r) => x > r.x && x < r.x + r.w && y > r.y && y < r.y + r.h);
    const out = [];
    for (const g of segs) {
      const pts = [g.s];
      const cuts = /* @__PURE__ */ new Set();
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
  var overlap = (a, b) => Math.max(0, Math.min(a.x + a.w, b.x + b.w) - Math.max(a.x, b.x)) * Math.max(0, Math.min(a.y + a.h, b.y + b.h) - Math.max(a.y, b.y));
  function fbox(o) {
    const d = fdim(o);
    const rot = ((o.rot || 0) % 180 + 180) % 180 === 90;
    const w = rot ? d.d : d.w, h = rot ? d.w : d.d;
    return { x: o.x - w / 2, y: o.y - h / 2, w, h };
  }
  function samplePlan() {
    const u = 0.91, X = 0.91, Y = 1.82;
    const R = (type, name, x, y, w, h) => ({ id: uid(), type, name, x: r3(X + x * u), y: r3(Y + y * u), w: r3(w * u), h: r3(h * u) });
    const F2 = (kind, x, y, rot = 0) => ({ id: uid(), kind, x, y, rot });
    const O = (kind, x, y, rot = 0, flip = false, w) => ({ id: uid(), kind, x: r3(x), y: r3(y), rot, flip, ...w ? { w } : {} });
    const yy = (n) => r3(Y + n * u), xx = (n) => r3(X + n * u);
    return {
      id: uid(),
      name: "\u30B5\u30F3\u30D7\u30EB 4LDK \u7DCF\u4E8C\u968E",
      updated: Date.now(),
      site: {
        w: 10.92,
        d: 14.56,
        area: "",
        zone: "\u7B2C\u4E00\u7A2E\u4F4E\u5C64\u4F4F\u5C45\u5C02\u7528\u5730\u57DF",
        kenpei: 50,
        youseki: 100,
        road: 4,
        coef: 0.4,
        corner: false,
        roadDir: "\u5357",
        setback: 0,
        extraPct: 25,
        tsubo: 80,
        makers: [{ name: "\u30E4\u30B6\u30EF\u30E9\u30F3\u30D0\u30FC", price: "" }]
      },
      family: "\u592B\u5A66\uFF0B\u5B50\u3069\u30822\u4EBA\u3002\u5171\u50CD\u304D\u3002",
      floors: [
        {
          rooms: [
            R("\u6D74\u5BA4", "\u6D74\u5BA4", 0, 0, 2, 2),
            R("\u6D17\u9762\u6240", "\u6D17\u9762\u8131\u8863", 2, 0, 2, 2),
            R("\u30C8\u30A4\u30EC", "\u30C8\u30A4\u30EC", 4, 0, 1, 2),
            R("\u53CE\u7D0D", "\u53CE\u7D0D", 5, 0, 1, 2),
            R("\u5ECA\u4E0B", "\u5ECA\u4E0B", 0, 2, 6, 1),
            R("LDK", "LDK", 0, 3, 6, 5),
            R("\u968E\u6BB5", "\u968E\u6BB5", 6, 0, 2, 2),
            R("\u30DB\u30FC\u30EB", "\u30DB\u30FC\u30EB", 6, 2, 2, 3),
            R("SIC", "SIC", 8, 0, 2, 3),
            R("\u7384\u95A2", "\u7384\u95A2", 8, 3, 2, 2),
            R("\u548C\u5BA4", "\u548C\u5BA4", 6, 5, 4, 3)
          ],
          furn: [
            F2("kitchenI", 2.51, 4.88),
            F2("fridge", 4.21, 4.92),
            F2("dining4", 4.2, 5.9),
            F2("tv", 1.12, 7.6, 90),
            F2("sofa3", 3.9, 7.6, 90),
            F2("lowtable", 2.6, 7.6, 90),
            F2("plant", 5.9, 8.7),
            F2("lowtable", 8.19, 7.73),
            F2("washer", 3.1, 2.2),
            F2("vanity", 4.1, 2.12),
            F2("tub", 1.82, 2.27),
            F2("toilet", 5.005, 2.27),
            F2("car", 3, 11.9),
            F2("bike", 8.6, 12.2)
          ],
          open: [
            O("tall_window", 3.2, yy(8), 0, false, 2.55),
            O("tall_window", 8.19, yy(8), 0, false, 1.65),
            O("window", X, 7, 90),
            O("entrance", xx(10), 5.46, 90, true),
            O("door", 7.73, yy(5), 0, true),
            O("sliding", 6.82, yy(5), 0),
            O("sliding", 5, yy(3), 0),
            O("door", xx(6), 4, 90, true),
            O("door", 3.64, yy(2), 0, true),
            O("sliding", 1.82, yy(2), 0, false, 0.8),
            O("door", 4.55 + 0.455, yy(2), 0, true, 0.7),
            O("small_window", 1.82, Y, 0),
            O("small_window", 5, Y, 0),
            O("window", 3.64, Y, 0, false, 1.2),
            O("door", xx(8), 3.6, 90),
            O("window", xx(10), 8.2, 90),
            O("sliding", 5.915, yy(2), 0, false, 0.7)
          ]
        },
        {
          rooms: [
            R("\u7D0D\u6238", "\u7D0D\u6238", 0, 0, 2, 2),
            R("\u66F8\u658E", "\u66F8\u658E", 2, 0, 3, 3),
            R("\u30C8\u30A4\u30EC", "\u30C8\u30A4\u30EC", 5, 0, 1, 2),
            R("\u968E\u6BB5", "\u968E\u6BB5", 6, 0, 2, 2),
            R("\u7D0D\u6238", "\u7D0D\u6238", 8, 0, 2, 3),
            R("WIC", "WIC", 0, 2, 2, 2),
            R("\u30DB\u30FC\u30EB", "\u30DB\u30FC\u30EB", 5, 2, 3, 1),
            R("\u5ECA\u4E0B", "\u5ECA\u4E0B", 2, 3, 8, 1),
            R("\u4E3B\u5BDD\u5BA4", "\u4E3B\u5BDD\u5BA4", 0, 4, 4, 4),
            R("\u5B50\u3069\u3082\u90E8\u5C4B", "\u5B50\u3069\u3082\u90E8\u5C4B1", 4, 4, 3, 4),
            R("\u5B50\u3069\u3082\u90E8\u5C4B", "\u5B50\u3069\u3082\u90E8\u5C4B2", 7, 4, 3, 4),
            R("\u30D0\u30EB\u30B3\u30CB\u30FC", "\u30D0\u30EB\u30B3\u30CB\u30FC", 0, 8, 7, 1)
          ],
          furn: [
            F2("bedD", 2.73, 7.6),
            F2("bedS", 5.1, 6.5),
            F2("desk", 6.6, 8.75, 180),
            F2("bedS", 9.5, 6.5),
            F2("desk", 8, 8.75, 180),
            F2("desk", 4.3, 2.15),
            F2("shelf", 3.2, 2),
            F2("toilet", 5.915, 2.27)
          ],
          open: [
            O("tall_window", 2.73, yy(8), 0),
            O("window", 5.9, yy(8), 0),
            O("window", 8.6, yy(8), 0),
            O("door", 2.73, yy(4), 0),
            O("door", 6.1, yy(4), 0),
            O("door", 8.6, yy(4), 0),
            O("door", 1.82, yy(2), 0, true, 0.7),
            O("door", 9.1, yy(3), 0, true, 0.7),
            O("door", 1.4, yy(4), 0),
            O("door", 3.64, yy(3), 0, true),
            O("door", 5.915, yy(2), 0, true, 0.7),
            O("window", 3.64, Y, 0, false, 1.2),
            O("window", X, 6.8, 90),
            O("window", xx(10), 6.8, 90)
          ]
        }
      ]
    };
  }
  function emptyPlan(site) {
    const p = samplePlan();
    p.id = uid();
    p.name = "\u65B0\u3057\u3044\u6848";
    p.floors = [{ rooms: [], furn: [], open: [] }, { rooms: [], furn: [], open: [] }];
    if (site) p.site = JSON.parse(JSON.stringify(site));
    return p;
  }
  function fixPlan(p) {
    var _a, _b, _c;
    p.id || (p.id = uid());
    p.name || (p.name = "\u7121\u984C\u306E\u6848");
    p.site || (p.site = samplePlan().site);
    p.floors || (p.floors = []);
    while (p.floors.length < 2) p.floors.push({ rooms: [], furn: [], open: [] });
    for (const f of p.floors) {
      f.rooms || (f.rooms = []);
      f.furn || (f.furn = []);
      f.open || (f.open = []);
    }
    const s = p.site;
    s.makers || (s.makers = []);
    s.roadDir || (s.roadDir = "\u5357");
    (_a = s.extraPct) != null ? _a : s.extraPct = 25;
    (_b = s.tsubo) != null ? _b : s.tsubo = 80;
    (_c = s.setback) != null ? _c : s.setback = 0;
    if (!s.makerV) {
      s.makers = s.makers.filter((m) => !["\u30A6\u30C3\u30C9\u30E9\u30F3\u30C9", "\u30B1\u30FC\u30CA\u30A4\u30F3", "\u30D5\u30A9\u30FC\u30E9\u30A4\u30D5"].includes(m.name));
      if (!s.makers.some((m) => m.name === "\u30E4\u30B6\u30EF\u30E9\u30F3\u30D0\u30FC")) s.makers.unshift({ name: "\u30E4\u30B6\u30EF\u30E9\u30F3\u30D0\u30FC", price: "" });
      s.makerV = 1;
    }
    return p;
  }

  // view3d.js
  var MATS = { wood: { roughness: 0.7 }, fabric: { roughness: 1 }, metal: { roughness: 0.3, metalness: 0.7 }, glass: { roughness: 0.05, transparent: true, opacity: 0.4 }, plastic: { roughness: 0.45 }, leather: { roughness: 0.55 }, stone: { roughness: 0.6 }, plant: { roughness: 0.9 } };
  var T = () => window.THREE;
  var overlap2 = (a, b) => Math.min(a.x + a.w, b.x + b.w) - Math.max(a.x, b.x) > 0.05 && Math.min(a.y + a.h, b.y + b.h) - Math.max(a.y, b.y) > 0.05;
  var LAT = 35.45;
  function southVec(roadDir) {
    return { "\u5357": [0, 1], "\u5317": [0, -1], "\u6771": [-1, 0], "\u897F": [1, 0] }[roadDir] || [0, 1];
  }
  function sunPos(season, hour) {
    var _a;
    const dec = (_a = { s: 23.44, e: 0, w: -23.44 }[season]) != null ? _a : 0;
    const d2r = Math.PI / 180, phi = LAT * d2r, del = dec * d2r, H = (hour - 12) * 15 * d2r;
    const alt = Math.asin(Math.sin(phi) * Math.sin(del) + Math.cos(phi) * Math.cos(del) * Math.cos(H));
    const az = Math.atan2(Math.sin(H), Math.cos(H) * Math.sin(phi) - Math.tan(del) * Math.cos(phi));
    return { alt, az };
  }
  function buildFurn(THREE, mat, box, o) {
    const d = fdim(o);
    const g = new THREE.Group();
    const { w, h, c } = d, dp = d.d;
    const add = (ww, hh, dd, cc, x, y, z) => g.add(box(ww, hh, dd, cc, x, y, z));
    switch (d.s) {
      case "custom": {
        const b = d.base;
        const fx = w / (b.w || w), fy = h / (b.h || h), fz = dp / (b.d || dp);
        for (const pt of d.parts || []) {
          const pw = Math.max(5e-3, (+pt.w || 1) / 1e3), ph = Math.max(5e-3, (+pt.h || 1) / 1e3), pd = Math.max(5e-3, (+pt.d || pt.w || 1) / 1e3);
          let geo;
          if (pt.shape === "cylinder") {
            geo = new THREE.CylinderGeometry(0.5, 0.5, 1, 20);
          } else if (pt.shape === "sphere") {
            geo = new THREE.SphereGeometry(0.5, 18, 12);
          } else if (pt.shape === "cone") {
            geo = new THREE.ConeGeometry(0.5, 1, 20);
          } else geo = new THREE.BoxGeometry(1, 1, 1);
          const col = /^#[0-9a-f]{6}$/i.test(pt.color || "") ? pt.color : "#b9a58c";
          const m = new THREE.Mesh(geo, mat(col, MATS[pt.material] || {}));
          m.scale.set(pw * fx, ph * fy, pd * fz);
          m.position.set((+pt.x || 0) / 1e3 * fx, (+pt.y || 0) / 1e3 * fy, (+pt.z || 0) / 1e3 * fz);
          if (pt.rx) m.rotation.x = +pt.rx * Math.PI / 180;
          m.castShadow = pt.material !== "glass";
          m.receiveShadow = true;
          g.add(m);
        }
        break;
      }
      case "sofa":
        add(w, h * 0.5, dp, c, 0, h * 0.25, 0);
        add(w, h, 0.2, c, 0, h / 2, -dp / 2 + 0.1);
        add(0.16, h * 0.7, dp, c, -w / 2 + 0.08, h * 0.35, 0);
        add(0.16, h * 0.7, dp, c, w / 2 - 0.08, h * 0.35, 0);
        break;
      case "bed": {
        add(w, 0.3, dp, "#9b7b5b", 0, 0.15, 0);
        add(w - 0.04, 0.18, dp - 0.06, "#f4f2ec", 0, 0.39, 0.02);
        add(w, 0.9, 0.06, "#8a6a4c", 0, 0.45, -dp / 2 + 0.03);
        if (w > 1.3) {
          const pw = (w - 0.3) / 2;
          add(pw, 0.1, 0.35, "#ffffff", -(pw / 2 + 0.05), 0.53, -dp / 2 + 0.3);
          add(pw, 0.1, 0.35, "#ffffff", pw / 2 + 0.05, 0.53, -dp / 2 + 0.3);
        } else add(w - 0.3, 0.1, 0.35, "#ffffff", 0, 0.53, -dp / 2 + 0.3);
        add(w - 0.04, 0.05, dp * 0.55, "#a9b8c9", 0, 0.5, dp * 0.2);
        break;
      }
      case "table":
      case "dining": {
        add(w, 0.04, dp, c, 0, h - 0.02, 0);
        const lx = w / 2 - 0.05, lz = dp / 2 - 0.05;
        for (const sx of [-1, 1]) for (const sz of [-1, 1]) add(0.05, h - 0.04, 0.05, c, sx * lx, (h - 0.04) / 2, sz * lz);
        if (d.s === "dining") {
          const n = w > 1.6 ? 3 : 2;
          for (let i = 0; i < n; i++) {
            const x = -w / 2 + w / n * (i + 0.5);
            for (const sz of [-1, 1]) {
              add(0.42, 0.44, 0.42, "#7d5c40", x, 0.22, sz * (dp / 2 + 0.25));
              add(0.42, 0.45, 0.05, "#7d5c40", x, 0.66, sz * (dp / 2 + 0.44));
            }
          }
        }
        break;
      }
      case "tv": {
        add(w, h, dp, c, 0, h / 2, 0);
        const tw = Math.min(w * 0.8, 1.45);
        add(tw, tw * 0.58, 0.05, "#151515", 0, h + 0.05 + tw * 0.29, 0);
        break;
      }
      case "kitchen":
        add(w, h, dp, c, 0, h / 2, 0);
        add(w, 0.03, dp, "#f8f8f6", 0, h + 0.015, 0);
        add(0.5, 0.02, 0.4, "#b9bec2", -w / 4, h + 0.035, 0);
        break;
      case "tub":
        add(w, h, dp, c, 0, h / 2, 0);
        add(w - 0.14, 0.02, dp - 0.14, "#9cd0df", 0, h - 0.08, 0);
        break;
      case "toilet":
        add(0.38, 0.4, 0.5, c, 0, 0.2, 0.1);
        add(0.36, 0.42, 0.18, c, 0, 0.55, -0.26);
        break;
      case "car": {
        add(w, 0.7, dp, c, 0, 0.55, 0);
        add(w - 0.16, 0.5, dp * 0.48, c, 0, 1.15, 0.15);
        add(w - 0.12, 0.38, dp * 0.4, "#2b3440", 0, 1.17, 0.15);
        const wg = new THREE.CylinderGeometry(0.32, 0.32, 0.22, 16);
        for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
          const m = new THREE.Mesh(wg, mat("#222"));
          m.rotation.z = Math.PI / 2;
          m.position.set(sx * (w / 2 - 0.08), 0.32, sz * (dp / 2 - 0.85));
          m.castShadow = true;
          g.add(m);
        }
        break;
      }
      case "plant": {
        const pot = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.12, 0.35, 16), mat("#a0785a"));
        pot.position.y = 0.175;
        pot.castShadow = true;
        g.add(pot);
        const r = Math.min(w, dp) / 2 + 0.06;
        const s = new THREE.Mesh(new THREE.SphereGeometry(r, 16, 12), mat(c));
        s.scale.y = (h - 0.35) / (2 * r);
        s.position.y = 0.35 + (h - 0.35) / 2;
        s.castShadow = true;
        g.add(s);
        break;
      }
      default:
        if (d.photo) {
          const tex = photoTex(THREE, d.photo);
          const side = mat("#f1efe9");
          const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, dp), [side, side, side, side, new THREE.MeshStandardMaterial({ map: tex, roughness: 0.8 }), side]);
          m.position.set(0, h / 2, 0);
          m.castShadow = true;
          m.receiveShadow = true;
          g.add(m);
        } else add(w, h, dp, c, 0, h / 2, 0);
    }
    g.rotation.y = -(o.rot || 0) * Math.PI / 180;
    return g;
  }
  var TEXC = /* @__PURE__ */ new Map();
  function photoTex(THREE, src) {
    if (TEXC.has(src)) return TEXC.get(src);
    const t = new THREE.TextureLoader().load(src);
    TEXC.set(src, t);
    if (TEXC.size > 60) TEXC.delete(TEXC.keys().next().value);
    return t;
  }
  function furnPreview(el, o) {
    const THREE = T();
    if (!THREE) return null;
    const r = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    r.setPixelRatio(Math.min(2, window.devicePixelRatio || 1));
    el.appendChild(r.domElement);
    const sc = new THREE.Scene();
    sc.add(new THREE.HemisphereLight(16777215, 13617336, 0.9));
    const dl = new THREE.DirectionalLight(16777215, 0.7);
    dl.position.set(3, 5, 4);
    sc.add(dl);
    const MC = {};
    const mat = (c, x = {}) => MC[c + JSON.stringify(x)] || (MC[c + JSON.stringify(x)] = new THREE.MeshStandardMaterial({ color: c, roughness: 0.85, ...x }));
    const box = (w, h, d, c, x, y, z) => {
      const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat(c));
      m.position.set(x, y, z);
      return m;
    };
    const g = buildFurn(THREE, mat, box, { ...o, rot: 0 });
    sc.add(g);
    const fl = new THREE.Mesh(new THREE.CircleGeometry(2.2, 40), mat("#e9e4d8"));
    fl.rotation.x = -Math.PI / 2;
    sc.add(fl);
    const bb = new THREE.Box3().setFromObject(g);
    const size = bb.getSize(new THREE.Vector3());
    const R = Math.max(size.x, size.y, size.z) * 1.6 + 0.4;
    const cam = new THREE.PerspectiveCamera(40, 1, 0.05, 50);
    let run = true, a = 0.6;
    const fit2 = () => {
      const w = el.clientWidth || 300, h = el.clientHeight || 220;
      r.setSize(w, h);
      cam.aspect = w / h;
      cam.updateProjectionMatrix();
    };
    fit2();
    const loop = () => {
      if (!run) return;
      a += 0.01;
      cam.position.set(Math.sin(a) * R, size.y * 0.9 + R * 0.35, Math.cos(a) * R);
      cam.lookAt(0, size.y * 0.45, 0);
      r.render(sc, cam);
      requestAnimationFrame(loop);
    };
    loop();
    return { stop() {
      run = false;
      r.dispose();
      r.domElement.remove();
    } };
  }
  function create3D(el, api) {
    const THREE = T();
    if (!THREE || !THREE.OrbitControls) return null;
    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: false });
    } catch (e) {
      el.innerHTML = `<p style="padding:20px;color:#55555f">\u3053\u306E\u7AEF\u672B\u3067\u306F3D\u8868\u793A\uFF08WebGL\uFF09\u3092\u4F7F\u3048\u307E\u305B\u3093\u3067\u3057\u305F\u3002\u8A2D\u5B9A\u30A2\u30D7\u30EA \u2192 Safari \u2192\u300C\u8A73\u7D30\u300D\u3067 WebGL \u304C\u30AA\u30D5\u306B\u306A\u3063\u3066\u3044\u306A\u3044\u304B\u78BA\u8A8D\u3057\u3066\u304F\u3060\u3055\u3044\u3002</p>`;
      return null;
    }
    const touch2 = matchMedia("(pointer: coarse)").matches;
    renderer.setPixelRatio(Math.min(touch2 ? 1.5 : 2, window.devicePixelRatio || 1));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    el.prepend(renderer.domElement);
    const scene = new THREE.Scene();
    scene.background = new THREE.Color("#e9e8f0");
    const cam = new THREE.PerspectiveCamera(50, 1, 0.03, 600);
    const ctl = new THREE.OrbitControls(cam, renderer.domElement);
    ctl.enableDamping = true;
    ctl.dampingFactor = 0.12;
    const hemi = new THREE.HemisphereLight(16777215, 14077887, 0.55);
    scene.add(hemi);
    const amb = new THREE.AmbientLight(16777215, 0.28);
    scene.add(amb);
    const sun = new THREE.DirectionalLight(16774888, 0.8);
    sun.castShadow = true;
    sun.shadow.mapSize.set(touch2 ? 1024 : 2048, touch2 ? 1024 : 2048);
    sun.shadow.bias = -6e-4;
    const sc = sun.shadow.camera;
    sc.left = -20;
    sc.right = 20;
    sc.top = 20;
    sc.bottom = -20;
    sc.near = 1;
    sc.far = 120;
    scene.add(sun);
    scene.add(sun.target);
    const root = new THREE.Group();
    scene.add(root);
    const MC = {};
    const mat = (c, o = {}) => {
      const k = c + JSON.stringify(o);
      return MC[k] || (MC[k] = new THREE.MeshStandardMaterial({ color: c, roughness: 0.85, metalness: 0, ...o }));
    };
    const box = (w, h, d, c, x, y, z, o) => {
      const m = new THREE.Mesh(new THREE.BoxGeometry(Math.max(w, 1e-3), Math.max(h, 1e-3), Math.max(d, 1e-3)), mat(c, o));
      m.position.set(x, y, z);
      m.castShadow = true;
      m.receiveShadow = true;
      return m;
    };
    let run = false, mode = "over", opts = {}, sunState = { season: "e", hour: 12 };
    const lamps = new THREE.Group();
    scene.add(lamps);
    const W = { fi: 0, x: 0, z: 0, yaw: 0, pitch: 0, eye: 1.55, joy: [0, 0], keys: /* @__PURE__ */ new Set(), block: [], last: 0, onFloor: null };
    function resize() {
      const w = el.clientWidth, h = el.clientHeight;
      if (!w || !h) return;
      renderer.setSize(w, h, false);
      cam.aspect = w / h;
      cam.updateProjectionMatrix();
    }
    new ResizeObserver(resize).observe(el);
    resize();
    function loop(t) {
      if (!run) return;
      if (mode === "walk") walkStep(t || performance.now());
      else ctl.update();
      renderer.render(scene, cam);
      requestAnimationFrame(loop);
    }
    function dispose(g) {
      g.traverse((o) => {
        var _a;
        if (o.geometry) o.geometry.dispose();
        if (o.isSprite || o.material && o.material.isMeshBasicMaterial && o.material.map) {
          (_a = o.material.map) == null ? void 0 : _a.dispose();
          o.material.dispose();
        }
      });
      while (g.children.length) g.remove(g.children[0]);
    }
    function floorLabel(r) {
      const c = document.createElement("canvas");
      c.width = 512;
      c.height = 256;
      const g = c.getContext("2d");
      g.fillStyle = "#2b2b33";
      g.textAlign = "center";
      g.textBaseline = "middle";
      const nm = r.name || r.type;
      let fs = 120;
      g.font = `bold ${fs}px -apple-system, sans-serif`;
      while (g.measureText(nm).width > 480 && fs > 40) {
        fs -= 6;
        g.font = `bold ${fs}px -apple-system, sans-serif`;
      }
      g.fillText(nm, 256, 96);
      const isF = rt(r.type).floor !== false;
      if (isF) {
        g.font = `600 70px -apple-system, sans-serif`;
        g.fillStyle = "#55555f";
        g.fillText(`${(r.w * r.h / 1.62).toFixed(1)}\u5E16`, 256, 196);
      }
      const tex = new THREE.CanvasTexture(c);
      const wdt = Math.min(r.w * 0.7, 1.8);
      const m = new THREE.Mesh(new THREE.PlaneGeometry(wdt, wdt / 2), new THREE.MeshBasicMaterial({ map: tex, transparent: true, depthWrite: false }));
      m.rotation.x = -Math.PI / 2;
      m.renderOrder = 5;
      return m;
    }
    function label(text) {
      const c = document.createElement("canvas");
      c.width = 320;
      c.height = 80;
      const g = c.getContext("2d");
      let fs = 38;
      g.font = `bold ${fs}px -apple-system, sans-serif`;
      while (g.measureText(text).width > 290 && fs > 18) {
        fs -= 2;
        g.font = `bold ${fs}px -apple-system, sans-serif`;
      }
      const tw = g.measureText(text).width + 28;
      g.fillStyle = "rgba(255,255,255,.88)";
      const x0 = (320 - tw) / 2;
      g.beginPath();
      g.roundRect ? g.roundRect(x0, 12, tw, 56, 14) : g.rect(x0, 12, tw, 56);
      g.fill();
      g.fillStyle = "#26292e";
      g.textAlign = "center";
      g.textBaseline = "middle";
      g.fillText(text, 160, 41);
      const tex = new THREE.CanvasTexture(c);
      const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, depthTest: false, transparent: true }));
      sp.scale.set(1.6, 0.4, 1);
      sp.renderOrder = 10;
      return sp;
    }
    const furn = (o) => buildFurn(THREE, mat, box, o);
    function walls(rooms, ops, e, H, color) {
      const g = new THREE.Group();
      if (H <= 0) return g;
      const glass = mat("#9fc4de", { transparent: true, opacity: 0.35, roughness: 0.1 });
      for (const s of wallSegs(rooms)) {
        const hz = s.dir === "h";
        const list = ops.filter((o) => {
          const oh = (o.rot || 0) % 180 === 0;
          if (oh !== hz) return false;
          const perp = hz ? o.y : o.x, along = hz ? o.x : o.y;
          return Math.abs(perp - s.c) < 0.2 && along > s.s - 0.01 && along < s.e + 0.01;
        }).map((o) => {
          const d = odim(o);
          const along = hz ? o.x : o.y;
          return { a: along - d.w / 2, b: along + d.w / 2, sill: d.sill, head: d.head, t: d.t };
        }).sort((a, b) => a.a - b.a);
        const piece = (a, b, y0, y1, gl) => {
          if (b - a < 5e-3 || y1 - y0 < 5e-3) return;
          let aa = a, bb = b;
          if (Math.abs(a - s.s) < 1e-6) aa -= WT / 2;
          if (Math.abs(b - s.e) < 1e-6) bb += WT / 2;
          const len = bb - aa, mid = (aa + bb) / 2, yc = e + (y0 + y1) / 2;
          const m = gl ? new THREE.Mesh(new THREE.BoxGeometry(hz ? len : 0.02, y1 - y0, hz ? 0.02 : len), glass) : box(hz ? len : WT, y1 - y0, hz ? WT : len, color, 0, 0, 0);
          m.position.set(hz ? mid : s.c, yc, hz ? s.c : mid);
          if (gl) m.castShadow = false;
          g.add(m);
        };
        let cur2 = s.s;
        for (const o of list) {
          const a = Math.max(o.a, s.s), b = Math.min(o.b, s.e);
          if (b <= a) continue;
          if (a > cur2) piece(cur2, a, 0, H);
          if (o.sill > 0) piece(a, b, 0, Math.min(o.sill, H));
          if (o.head < H) piece(a, b, o.head, H);
          if (o.t === "win" && o.sill < H) piece(a, b, o.sill, Math.min(o.head, H), true);
          cur2 = Math.max(cur2, b);
        }
        if (cur2 < s.e) piece(cur2, s.e, 0, H);
      }
      return g;
    }
    function roof(p, levels) {
      const g = new THREE.Group();
      const bl = (fi) => {
        var _a;
        return (((_a = p.floors[fi]) == null ? void 0 : _a.rooms) || []).filter((r) => isBuild(r) && !isOut(r));
      };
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
        const L = (alongX ? x1 - x0 : y1 - y0) + oh * 2, W2 = alongX ? y1 - y0 : x1 - x0;
        const rise = W2 / 2 * pitch;
        const sh = new THREE.Shape();
        sh.moveTo(-W2 / 2, 0);
        sh.lineTo(W2 / 2, 0);
        sh.lineTo(0, rise);
        sh.lineTo(-W2 / 2, 0);
        const prism = new THREE.Mesh(new THREE.ExtrudeGeometry(sh, { depth: L - oh * 2, bevelEnabled: false }), mat("#f1ede4"));
        prism.castShadow = true;
        const cx = (x0 + x1) / 2, cz = (y0 + y1) / 2;
        if (alongX) {
          prism.rotation.y = Math.PI / 2;
          prism.position.set(x0, top - 0.25, cz);
        } else {
          prism.position.set(cx, top - 0.25, y0);
        }
        g.add(prism);
        const slopeLen = Math.hypot(W2 / 2 + oh, (W2 / 2 + oh) * pitch), ang = Math.atan(pitch);
        for (const sgn of [-1, 1]) {
          const sl = new THREE.Mesh(new THREE.BoxGeometry(alongX ? L : slopeLen, 0.1, alongX ? slopeLen : L), mat(roofC));
          sl.castShadow = true;
          sl.receiveShadow = true;
          if (alongX) {
            sl.rotation.x = sgn * ang;
            sl.position.set(cx, top - 0.25 + rise / 2 - oh * pitch / 2 + 0.06, cz + sgn * ((W2 / 2 + oh) / 2));
          } else {
            sl.rotation.z = -sgn * ang;
            sl.position.set(cx + sgn * ((W2 / 2 + oh) / 2), top - 0.25 + rise / 2 - oh * pitch / 2 + 0.06, cz);
          }
          g.add(sl);
        }
      };
      gable(topRooms, topFi);
      for (let fi = 0; fi < topFi; fi++) {
        const lo = bl(fi), up = bl(fi + 1);
        if (!lo.length) continue;
        const { xs, ys, cov } = unionInfo(lo);
        const ny = ys.length - 1;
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
      var _a, _b;
      opts = o;
      const p = api.getPlan();
      const st = p.site;
      dispose(root);
      const plane = (w, d, c, x, y, z) => {
        const m = new THREE.Mesh(new THREE.PlaneGeometry(w, d), mat(c));
        m.rotation.x = -Math.PI / 2;
        m.position.set(x, y, z);
        m.receiveShadow = true;
        root.add(m);
      };
      plane(300, 300, "#d9ddcc", st.w / 2, -0.02, st.d / 2);
      plane(st.w, st.d, "#e8ebdf", st.w / 2, 0, st.d / 2);
      plane(st.w + 60, st.road, "#8e908f", st.w / 2, 3e-3, st.d + st.road / 2);
      for (const [w, d, x, z] of [[st.w, 0.12, st.w / 2, 0.06], [0.12, st.d, 0.06, st.d / 2], [0.12, st.d, st.w - 0.06, st.d / 2]]) root.add(box(w, 0.3, d, "#c9c5bc", x, 0.15, z));
      const wallH = o.walls === "full" ? CEIL : o.walls === "low" ? 1 : 0;
      const levels = Math.min((_a = o.levels) != null ? _a : 3, p.floors.length);
      for (let fi = 0; fi < levels; fi++) {
        const f = p.floors[fi];
        const e = BASE + fi * FH;
        for (const r of f.rooms) {
          const t = rt(r.type);
          const cx = r.x + r.w / 2, cz = r.y + r.h / 2;
          if (fi === 0 && isBuild(r) && !isOut(r)) root.add(box(r.w, BASE, r.h, "#c4c1bb", cx, BASE / 2, cz));
          if (!t.f) continue;
          const col = FLOORCOL[t.f] || "#caa67b";
          if (fi === 0 && isOut(r)) {
            const top = r.type === "\u30A6\u30C3\u30C9\u30C7\u30C3\u30AD" ? BASE - 0.05 : 0.2;
            root.add(box(r.w, top, r.h, col, cx, top / 2, cz));
            continue;
          }
          if (fi === 0) root.add(box(r.w, SLAB, r.h, col, cx, e + SLAB / 2, cz));
          else {
            const th = isOut(r) ? 0.2 : e + SLAB - (BASE + SLAB + CEIL);
            root.add(box(r.w, th, r.h, col, cx, e + SLAB - th / 2, cz));
          }
          if (r.type === "\u968E\u6BB5" && fi < p.floors.length - 1) {
            const n = 14, alongX = r.w >= r.h, len = alongX ? r.w : r.h, step = len / n, rise = FH / n;
            for (let i = 0; i < n; i++) {
              const hgt = rise * (i + 1);
              const sx = alongX ? r.x + step * (i + 0.5) : cx, sz = alongX ? cz : r.y + r.h - step * (i + 0.5);
              root.add(box(alongX ? step : r.w * 0.9, hgt, alongX ? r.h * 0.9 : step, "#b38f66", sx, e + SLAB + hgt / 2, sz));
            }
          }
        }
        const inRooms = f.rooms.filter((r) => !isOut(r));
        if (wallH === CEIL && (fi < levels - 1 || mode === "walk" || o.roof && fi > 0)) {
          for (const r of inRooms) {
            if (r.type === "\u5439\u629C" || (((_b = p.floors[fi + 1]) == null ? void 0 : _b.rooms) || []).some((u) => u.type === "\u5439\u629C" && overlap2(u, r))) continue;
            const c = box(r.w + 0.02, 0.02, r.h + 0.02, "#f7f6f2", r.x + r.w / 2, e + SLAB + CEIL - 0.012, r.y + r.h / 2);
            c.castShadow = false;
            c.receiveShadow = false;
            root.add(c);
          }
        }
        const outRooms = f.rooms.filter((r) => isOut(r));
        root.add(walls(inRooms, f.open, e + SLAB, wallH === CEIL ? CEIL + 0.03 : wallH, "#fbfbfc"));
        if (wallH > 0 && fi > 0) root.add(walls(outRooms, [], e + SLAB, Math.min(1.1, wallH), "#e9e6df"));
        if (o.furn !== false) for (const it of f.furn) {
          const inside = f.rooms.some((r) => it.x >= r.x && it.x <= r.x + r.w && it.y >= r.y && it.y <= r.y + r.h);
          const m = furn(it);
          m.position.set(it.x, inside || fi > 0 ? e + SLAB : 0, it.y);
          root.add(m);
        }
      }
      if (o.labels && mode === "over" && !(o.roof && wallH === CEIL)) {
        const fi = levels - 1;
        const f = p.floors[fi];
        const e = BASE + fi * FH;
        for (const r of f.rooms) {
          if (r.type === "\u5439\u629C" || Math.min(r.w, r.h) < 0.8) continue;
          const s = floorLabel(r);
          s.position.set(r.x + r.w / 2, (fi === 0 && isOut(r) ? 0.21 : e + SLAB) + 0.012, r.y + r.h / 2);
          root.add(s);
        }
      }
      if (o.roof && wallH === CEIL && mode === "over") root.add(roof(p, levels));
      while (lamps.children.length) lamps.remove(lamps.children[0]);
      const lit = [];
      for (let fi = 0; fi < levels; fi++) for (const r of p.floors[fi].rooms) if (!isOut(r) && r.type !== "\u5439\u629C") lit.push([r, fi]);
      lit.sort((a, b) => b[0].w * b[0].h - a[0].w * a[0].h);
      for (const [r, fi] of lit.slice(0, touch2 ? 6 : 12)) {
        const L = new THREE.PointLight(16767400, 0.9, Math.max(r.w, r.h) * 1.6 + 1.5, 2);
        L.position.set(r.x + r.w / 2, BASE + fi * FH + SLAB + CEIL - 0.15, r.y + r.h / 2);
        lamps.add(L);
      }
      if (mode === "walk") walkBlocks();
      setSun(sunState.season, sunState.hour);
    }
    function setSun(season, hour) {
      sunState = { season, hour };
      const p = api.getPlan();
      const st = p.site;
      const { alt, az } = sunPos(season, hour);
      const [sx, sy] = southVec(st.roadDir);
      const wx = -sy, wy = sx;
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
      mode = "over";
      ctl.enabled = true;
      cam.fov = 50;
      cam.updateProjectionMatrix();
      W.keys.clear();
      W.joy = [0, 0];
      const st = api.getPlan().site;
      ctl.minDistance = 2;
      ctl.maxDistance = 120;
      ctl.enablePan = true;
      ctl.maxPolarAngle = Math.PI * 0.495;
      ctl.rotateSpeed = 1;
      const sz = Math.max(st.w, st.d);
      cam.position.set(st.w / 2 + sz * 0.4, sz * 1, st.d / 2 + sz * 0.95);
      ctl.target.set(st.w / 2, 0.8, st.d / 2 - sz * 0.05);
      ctl.update();
    }
    function walkBlocks() {
      const f = api.getPlan().floors[W.fi];
      const rooms = f.rooms.filter((r) => !isOut(r));
      const doors = f.open.filter((o) => odim(o).t !== "win");
      W.block = [];
      for (const sg of wallSegs(rooms)) {
        const hz = sg.dir === "h";
        const gaps = doors.filter((o) => (o.rot || 0) % 180 === 0 === hz && Math.abs((hz ? o.y : o.x) - sg.c) < 0.2).map((o) => {
          const a = hz ? o.x : o.y, w = odim(o).w;
          return [a - w / 2 + 0.05, a + w / 2 - 0.05];
        }).sort((a, b) => a[0] - b[0]);
        let cur2 = sg.s;
        for (const [a, b] of gaps) {
          if (b <= sg.s || a >= sg.e) continue;
          if (a > cur2) W.block.push({ hz, c: sg.c, s: cur2, e: a });
          cur2 = Math.max(cur2, b);
        }
        if (cur2 < sg.e) W.block.push({ hz, c: sg.c, s: cur2, e: sg.e });
      }
      for (const r of rooms.filter((x) => x.type === "\u5439\u629C")) W.block.push({ hz: true, c: r.y, s: r.x, e: r.x + r.w }, { hz: true, c: r.y + r.h, s: r.x, e: r.x + r.w }, { hz: false, c: r.x, s: r.y, e: r.y + r.h }, { hz: false, c: r.x + r.w, s: r.y, e: r.y + r.h });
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
      var _a;
      const dt = Math.min(0.05, (t - (W.last || t)) / 1e3);
      W.last = t;
      let f = -W.joy[1], r = W.joy[0];
      const k = W.keys;
      if (k.has("f")) f += 1;
      if (k.has("b")) f -= 1;
      if (k.has("sl")) r -= 1;
      if (k.has("sr")) r += 1;
      if (k.has("l")) W.yaw -= 1.8 * dt;
      if (k.has("r")) W.yaw += 1.8 * dt;
      const len = Math.hypot(f, r);
      if (len > 0.05) {
        const sp = 1.4 * Math.min(1, len) * dt / Math.max(1, len);
        const dx = (Math.sin(W.yaw) * f + Math.cos(W.yaw) * r) * sp, dz = (-Math.cos(W.yaw) * f + Math.sin(W.yaw) * r) * sp;
        if (!hits(W.x + dx, W.z + dz)) {
          W.x += dx;
          W.z += dz;
        } else if (!hits(W.x + dx, W.z)) W.x += dx;
        else if (!hits(W.x, W.z + dz)) W.z += dz;
        const here = api.getPlan().floors[W.fi].rooms.find((rr) => W.x >= rr.x && W.x <= rr.x + rr.w && W.z >= rr.y && W.z <= rr.y + rr.h);
        if ((here == null ? void 0 : here.id) !== W.room) {
          W.room = here == null ? void 0 : here.id;
          (_a = W.onRoom) == null ? void 0 : _a.call(W, here, W.fi);
        }
      }
      camSet();
    }
    function walk(fi, id, eye) {
      var _a;
      const p = api.getPlan();
      const r = p.floors[fi].rooms.find((x) => x.id === id) || p.floors[fi].rooms.find((x) => !isOut(x));
      if (!r) return false;
      mode = "walk";
      ctl.enabled = false;
      cam.fov = 70;
      cam.updateProjectionMatrix();
      W.fi = fi;
      W.x = r.x + r.w / 2;
      W.z = r.y + r.h - Math.min(0.5, r.h / 3);
      W.yaw = 0;
      W.pitch = -0.05;
      W.room = r.id;
      W.last = 0;
      if (eye) W.eye = eye;
      walkBlocks();
      camSet();
      (_a = W.onRoom) == null ? void 0 : _a.call(W, r, fi);
      return true;
    }
    function walkFloor(fi) {
      var _a, _b;
      if (mode !== "walk") return;
      const p = api.getPlan();
      const rooms = (((_a = p.floors[fi]) == null ? void 0 : _a.rooms) || []).filter((x) => !isOut(x));
      if (!rooms.length) return;
      const here = rooms.find((r) => W.x >= r.x && W.x <= r.x + r.w && W.z >= r.y && W.z <= r.y + r.h) || rooms.find((r) => r.type === "\u968E\u6BB5") || rooms[0];
      W.fi = fi;
      if (!(W.x >= here.x && W.x <= here.x + here.w && W.z >= here.y && W.z <= here.y + here.h)) {
        W.x = here.x + here.w / 2;
        W.z = here.y + here.h / 2;
      }
      walkBlocks();
      W.room = here.id;
      (_b = W.onRoom) == null ? void 0 : _b.call(W, here, fi);
    }
    function look(dx, dy) {
      if (mode !== "walk") return;
      W.yaw += dx * 6e-3;
      W.pitch = Math.max(-1.2, Math.min(1.2, W.pitch - dy * 6e-3));
    }
    let lp = null;
    renderer.domElement.addEventListener("pointerdown", (e) => {
      if (mode === "walk") {
        lp = { id: e.pointerId, x: e.clientX, y: e.clientY };
        try {
          renderer.domElement.setPointerCapture(e.pointerId);
        } catch (_) {
        }
      }
    });
    renderer.domElement.addEventListener("pointermove", (e) => {
      if (lp && e.pointerId === lp.id) {
        look(e.clientX - lp.x, e.clientY - lp.y);
        lp.x = e.clientX;
        lp.y = e.clientY;
      }
    });
    const lpEnd = (e) => {
      if (lp && e.pointerId === lp.id) lp = null;
    };
    renderer.domElement.addEventListener("pointerup", lpEnd);
    renderer.domElement.addEventListener("pointercancel", lpEnd);
    function shot() {
      ctl.update();
      renderer.render(scene, cam);
      return renderer.domElement.toDataURL("image/png");
    }
    return {
      build,
      setSun,
      overview,
      walk,
      walkFloor,
      look,
      shot,
      resize,
      setJoy(x, y) {
        W.joy = [x, y];
      },
      key(k, on) {
        on ? W.keys.add(k) : W.keys.delete(k);
      },
      setEye(h) {
        W.eye = h;
      },
      onRoom(fn) {
        W.onRoom = fn;
      },
      get walkFloorNo() {
        return W.fi;
      },
      get mode() {
        return mode;
      },
      start() {
        if (!run) {
          run = true;
          resize();
          loop();
        }
      },
      stop() {
        run = false;
      }
    };
  }

  // equip.js
  var EQ_CATS = ["\u30AD\u30C3\u30C1\u30F3", "\u6D74\u5BA4", "\u30C8\u30A4\u30EC", "\u6D17\u9762", "\u7D66\u6E6F", "\u305D\u306E\u4ED6"];
  var LABELS = {
    "\u30AD\u30C3\u30C1\u30F3": ["\u5F62\uFF08I\u578B\u30FBL\u578B\u30FB\u5BFE\u9762\u306A\u3069\uFF09", "\u9593\u53E3", "\u5965\u884C", "\u5929\u677F", "\u6249\u306E\u30B0\u30EC\u30FC\u30C9", "\u30B7\u30F3\u30AF", "\u6C34\u6813", "\u52A0\u71B1\u6A5F\u5668", "\u30EC\u30F3\u30B8\u30D5\u30FC\u30C9", "\u98DF\u6D17\u6A5F", "\u53CE\u7D0D", "\u304A\u624B\u5165\u308C"],
    "\u6D74\u5BA4": ["\u30B5\u30A4\u30BA", "\u6D74\u69FD", "\u5E8A", "\u58C1", "\u65AD\u71B1\uFF08\u6D74\u69FD\u30FB\u5E8A\uFF09", "\u6C34\u6813\u30FB\u30B7\u30E3\u30EF\u30FC", "\u63DB\u6C17\u30FB\u4E7E\u71E5", "\u7A93", "\u7167\u660E", "\u304A\u624B\u5165\u308C"],
    "\u30C8\u30A4\u30EC": ["\u30BF\u30F3\u30AF", "\u4FBF\u5668\u306E\u7D20\u6750", "\u6D17\u6D44\u65B9\u5F0F", "\u6D17\u6D44\u6C34\u91CF", "\u4FBF\u5EA7\u306E\u6A5F\u80FD", "\u81EA\u52D5\u958B\u9589\u30FB\u81EA\u52D5\u6D17\u6D44", "\u624B\u6D17\u3044", "\u304A\u624B\u5165\u308C"],
    "\u6D17\u9762": ["\u9593\u53E3", "\u30DC\u30A6\u30EB", "\u6C34\u6813", "\u93E1\u30FB\u53CE\u7D0D", "\u7167\u660E", "\u304A\u624B\u5165\u308C"],
    "\u7D66\u6E6F": ["\u7A2E\u985E", "\u53F7\u6570\u30FB\u30BF\u30F3\u30AF\u5BB9\u91CF", "\u8FFD\u3044\u3060\u304D", "\u5E8A\u6696\u623F", "\u505C\u96FB\u30FB\u65AD\u6C34\u6642", "\u8A2D\u7F6E\u5834\u6240"],
    "\u305D\u306E\u4ED6": []
  };
  var ROOM_HINT = { "\u30AD\u30C3\u30C1\u30F3": ["\u30AD\u30C3\u30C1\u30F3", "LDK", "\u30C0\u30A4\u30CB\u30F3\u30B0"], "\u6D74\u5BA4": ["\u6D74\u5BA4"], "\u30C8\u30A4\u30EC": ["\u30C8\u30A4\u30EC"], "\u6D17\u9762": ["\u6D17\u9762\u6240", "\u30E9\u30F3\u30C9\u30EA\u30FC"], "\u7D66\u6E6F": [] };
  function initEquip(X) {
    const { $: $2, $$: $$2, esc: esc2, toast: toast2, busy: busy2, busyMsg: busyMsg2, unbusy: unbusy2, modal: modal2, ensureMember: ensureMember2, uid: uid2, saveDB: saveDB2, imgToJpeg: imgToJpeg2, loadPdfJs: loadPdfJs2 } = X;
    async function callAI2(body) {
      const sb2 = X.sb();
      if (!sb2) throw new Error("\u901A\u4FE1\u306E\u6E96\u5099\u304C\u3067\u304D\u3066\u3044\u307E\u305B\u3093\u3002\u30CD\u30C3\u30C8\u306B\u3064\u306A\u304C\u3063\u3066\u3044\u308B\u304B\u78BA\u8A8D\u3057\u3066\u304F\u3060\u3055\u3044");
      const { data } = await sb2.auth.getSession();
      const ses = data.session;
      if (!ses) throw new Error("\u8AAD\u307F\u53D6\u308B\u306B\u306F\u30ED\u30B0\u30A4\u30F3\u3057\u3066\u304F\u3060\u3055\u3044\uFF08\u53F3\u4E0A\u306E\u2699\uFE0E\uFF09");
      const C = window.MD_CONFIG || {};
      const r = await fetch(`${C.url}/functions/v1/house-builder-equip`, { method: "POST", headers: { "Content-Type": "application/json", Authorization: `Bearer ${ses.access_token}`, apikey: C.key }, body: JSON.stringify(body) });
      const d = await r.json().catch(() => ({}));
      if (!r.ok) throw new Error(d.error || `\u30A8\u30E9\u30FC\uFF08${r.status}\uFF09`);
      return d;
    }
    const DB2 = X.DB;
    DB2.equip || (DB2.equip = {});
    const ET = () => DB2.equip;
    let cat = "\u30AD\u30C3\u30C1\u30F3", open = null, edit = false, diffOnly = false;
    function touch2(e) {
      e.updated = Date.now();
      ET()[e.id] = e;
      saveDB2();
      push(e.id);
    }
    async function push(id) {
      const sb2 = X.sb(), ses = X.session();
      if (!sb2 || !ses || !X.member()) return;
      const e = ET()[id];
      const row = e ? { id, user_id: ses.user.id, data: e, deleted: false, updated_at: new Date(e.updated || Date.now()).toISOString() } : { id, user_id: ses.user.id, data: {}, deleted: true, updated_at: (/* @__PURE__ */ new Date()).toISOString() };
      const { error } = await sb2.from("hb_equip").upsert(row);
      if (error) {
        console.warn(error);
        X.setSync("\u8A2D\u5099\u3092\u4FDD\u5B58\u3067\u304D\u307E\u305B\u3093\u3067\u3057\u305F");
      }
    }
    async function pull() {
      const sb2 = X.sb();
      if (!sb2 || !X.session() || !X.member()) return;
      const { data, error } = await sb2.from("hb_equip").select("id,data,updated_at,deleted");
      if (error) return console.warn(error);
      const remote = /* @__PURE__ */ new Set();
      for (const r of data || []) {
        remote.add(r.id);
        if (r.deleted) {
          delete ET()[r.id];
          continue;
        }
        const l = ET()[r.id];
        if (!l || (l.updated || 0) < Date.parse(r.updated_at)) ET()[r.id] = r.data;
      }
      for (const id of Object.keys(ET())) if (!remote.has(id)) push(id);
      saveDB2();
      if (X.view() === "equip") render();
    }
    const yen = (n) => n == null || n === "" || !isFinite(n) ? "" : `${Math.round(+n).toLocaleString("ja-JP")}\u5186`;
    const size = (e) => [e.w, e.d, e.h].some((v) => v) ? `${["\u5E45", "\u5965\u884C", "\u9AD8\u3055"].map((k, i) => [e.w, e.d, e.h][i] ? `${k}${Math.round([e.w, e.d, e.h][i]).toLocaleString("ja-JP")}` : "").filter(Boolean).join("\xD7")}mm` : "";
    const sizeTxt = (e) => [size(e), e.size_note].filter(Boolean).join("\u30FB");
    const nm = (e) => [e.maker, e.series].filter(Boolean).join(" ") || e.model_no || "\uFF08\u540D\u524D\u306A\u3057\uFF09";
    const priceOf = (e) => e.quote != null && e.quote !== "" ? +e.quote : e.price != null && e.price !== "" ? +e.price : null;
    const priceLbl = (e) => e.quote != null && e.quote !== "" ? `\u898B\u7A4D\uFF08\u81EA\u5206\u3067\u5165\u529B\uFF09${e.quote_note ? `\u30FB${e.quote_note}` : ""}` : e.price != null && e.price !== "" ? `\u30AB\u30BF\u30ED\u30B0\u306E${e.price_kind || "\u5024\u6BB5"}${e.price_tax && e.price_tax !== "\u4E0D\u660E" ? `\u30FB${e.price_tax}` : ""}` : "";
    const srcTxt = (s) => !s ? "" : s.kind === "url" ? "\u5546\u54C1\u30DA\u30FC\u30B8" : s.kind === "text" ? "\u8CBC\u308A\u4ED8\u3051\u305F\u6587" : `${s.name || "\u30D5\u30A1\u30A4\u30EB"}${s.pages ? `\uFF08${s.pages}\u30DA\u30FC\u30B8\uFF09` : ""}`;
    const norm = (v) => String(v != null ? v : "").replace(/[\s　]/g, "").replace(/[Ａ-Ｚａ-ｚ０-９]/g, (c) => String.fromCharCode(c.charCodeAt(0) - 65248)).toLowerCase();
    const rooms = () => {
      const P2 = X.P(), out = [];
      (P2.floors || []).forEach((f, fi) => (f.rooms || []).forEach((r) => out.push({ rid: r.id, name: `${fi + 1}F ${r.name || r.type}`, type: r.type })));
      return out;
    };
    const roomName = (e) => {
      var _a;
      if (!((_a = e.room) == null ? void 0 : _a.rid)) return "";
      const P2 = X.P();
      if (e.room.plan && e.room.plan !== P2.id) return `${e.room.name}\uFF08\u5225\u306E\u6848\uFF09`;
      const r = rooms().find((x) => x.rid === e.room.rid);
      return r ? r.name : `${e.room.name}\uFF08\u4ECA\u306E\u9593\u53D6\u308A\u306B\u306A\u3044\u90E8\u5C4B\uFF09`;
    };
    function render() {
      const box = $2("#equips");
      if (!box) return;
      if (open && ET()[open]) return renderOne(ET()[open]);
      open = null;
      const all = Object.values(ET());
      const cnt = (k) => all.filter((e) => e.cat === k).length;
      const list = all.filter((e) => e.cat === cat).sort((a, b) => (b.chosen ? 1 : 0) - (a.chosen ? 1 : 0) || (a.created || a.updated || 0) - (b.created || b.updated || 0));
      box.innerHTML = `
      <h1 class="pg">\u8A2D\u5099\u304F\u3089\u3079<small>${all.length}</small></h1>
      <div class="filt">${EQ_CATS.map((k) => `<button class="tb ${cat === k ? "on" : ""}" data-ec="${esc2(k)}">${esc2(k)}${cnt(k) ? ` ${cnt(k)}` : ""}</button>`).join("")}</div>
      <div class="btns" style="margin:0 0 12px"><button class="btn pri" id="eqAdd">\uFF0B \u30AB\u30BF\u30ED\u30B0\u304B\u3089\u8DB3\u3059</button><button class="btn" id="eqHand">\uFF0B \u624B\u3067\u8DB3\u3059</button></div>
      ${list.length ? table(list) : `<div class="card"><p class="hint">${esc2(cat)}\u306E\u30AB\u30BF\u30ED\u30B0\u306EPDF\u30FB\u5199\u771F\u30FB\u5546\u54C1\u30DA\u30FC\u30B8\u306EURL\u3092\u5165\u308C\u308B\u3068\u3001\u30E1\u30FC\u30AB\u30FC\u3054\u3068\u306E\u30B5\u30A4\u30BA\u30FB\u6A5F\u80FD\u30FB\u5024\u6BB5\u3092\u8AAD\u307F\u53D6\u3063\u3066\u6A2A\u306B\u4E26\u3079\u3001\u9055\u3046\u3068\u3053\u308D\u3092\u9EC4\u8272\u306B\u3057\u307E\u3059\u3002\u5024\u6BB5\u306F\u30AB\u30BF\u30ED\u30B0\u306B\u66F8\u3044\u3066\u3042\u308B\u6570\u5B57\u304B\u3001\u81EA\u5206\u3067\u5165\u308C\u305F\u898B\u7A4D\u3060\u3051\u3092\u4F7F\u3044\u307E\u3059\u3002</p></div>`}
      ${roomCard(all)}
      <p class="hint" style="margin-top:12px">\u8A2D\u5099\u306E\u5019\u88DC\u306F\u5BB6\u65CF\u306E\u30A2\u30AB\u30A6\u30F3\u30C8\u3068\u3082\u5171\u6709\u3055\u308C\u307E\u3059\u3002${X.session() ? "" : "\u8AAD\u307F\u53D6\u308A\u3068\u5171\u6709\u306B\u306F\u3001\u53F3\u4E0A\u306E\u2699\uFE0E\uFF08\u8A2D\u5B9A\uFF09\u3067\u30ED\u30B0\u30A4\u30F3\u3057\u3066\u304F\u3060\u3055\u3044\u3002"}</p>`;
      $$2("[data-ec]", box).forEach((b) => b.onclick = () => {
        cat = b.dataset.ec;
        render();
      });
      $2("#eqAdd").onclick = addFlow;
      $2("#eqHand").onclick = () => {
        const e = { id: uid2(), cat, features: [], specs: [], created: Date.now(), updated: Date.now() };
        ET()[e.id] = e;
        open = e.id;
        edit = true;
        render();
      };
      const dt = $2("#eqDiff");
      if (dt) dt.onchange = () => {
        diffOnly = dt.checked;
        render();
      };
      $$2("[data-eo]", box).forEach((b) => b.onclick = () => {
        open = b.dataset.eo;
        edit = false;
        render();
        $2("#v-equip .scroll").scrollTop = 0;
      });
    }
    function table(list) {
      const n = list.length;
      const order = [...LABELS[cat] || []];
      for (const e of list) for (const s of e.specs || []) if (!order.includes(s.label)) order.push(s.label);
      const spec = (e, l) => {
        var _a;
        return ((_a = (e.specs || []).find((s) => s.label === l)) == null ? void 0 : _a.value) || "";
      };
      const prices = list.map(priceOf), min = Math.min(...prices.filter((p) => p != null));
      const rows = [
        { h: "\u54C1\u756A", v: (e) => e.model_no || "" },
        { h: "\u30B0\u30EC\u30FC\u30C9", v: (e) => e.grade || "" },
        { h: "\u30B5\u30A4\u30BA", v: sizeTxt },
        { h: "\u5024\u6BB5", v: (e) => yen(priceOf(e)), html: (e, i) => prices[i] == null ? "" : `<b>${yen(prices[i])}</b>${n > 1 && prices.filter((p) => p != null).length > 1 && prices[i] === min ? ` <span class="tag keep">\u3044\u3061\u3070\u3093\u5B89\u3044</span>` : ""}<small>${esc2(priceLbl(e))}</small>${e.price_note && e.quote == null ? `<small>${esc2(e.price_note)}</small>` : ""}` },
        ...order.map((l) => ({ h: l, v: (e) => spec(e, l) })),
        { h: "\u4E3B\u306A\u6A5F\u80FD", v: (e) => (e.features || []).join("\u3001"), html: (e) => (e.features || []).length ? `<ul class="mtul">${e.features.map((x) => `<li>${esc2(x)}</li>`).join("")}</ul>` : "" },
        { h: "\u90E8\u5C4B", v: roomName },
        { h: "\u51FA\u5178", v: () => "", same: true, html: (e) => esc2(srcTxt(e.src)) }
      ];
      const body = rows.map((r) => {
        const vals = list.map(r.v), filled = vals.filter((v) => v !== "");
        if (!filled.length && r.h !== "\u5024\u6BB5") return "";
        const differ = !r.same && n > 1 && new Set(vals.map(norm)).size > 1;
        if (diffOnly && !differ && r.h !== "\u5024\u6BB5") return "";
        return `<tr><th>${esc2(r.h)}</th>${list.map((e, i) => `<td class="${differ && vals[i] !== "" ? "df" : ""}${differ && vals[i] === "" ? " nd" : ""}">${r.html ? r.html(e, i) : esc2(vals[i]) || `<span class="hint">\u2014</span>`}</td>`).join("")}</tr>`;
      }).join("");
      return `<div class="card eqcard">
      ${n > 1 ? `<label class="eqsw"><input type="checkbox" id="eqDiff" ${diffOnly ? "checked" : ""}>\u9055\u3046\u3068\u3053\u308D\u3060\u3051\u8868\u793A</label>` : ""}
      <div class="eqwrap"><table class="eqt"><thead><tr><th></th>${list.map((e) => `<th><button data-eo="${esc2(e.id)}">${e.chosen ? `<span class="tag placed">\u6C7A\u3081\u305F</span><br>` : ""}<b>${esc2(nm(e))}</b>${e.grade ? `<small>${esc2(e.grade)}</small>` : ""}<small class="eqopen">\u304F\u308F\u3057\u304F \u203A</small></button></th>`).join("")}</tr></thead><tbody>${body}</tbody></table></div>
      ${n > 1 ? `<p class="hint">\u9EC4\u8272\u306F\u307B\u304B\u306E\u5019\u88DC\u3068\u9055\u3046\u3068\u3053\u308D\u3067\u3059\u3002\u300C\u2014\u300D\u306F\u305D\u306E\u8CC7\u6599\u306B\u66F8\u3044\u3066\u3044\u306A\u304B\u3063\u305F\u9805\u76EE\u3067\u3059\u3002</p>` : `<p class="hint">\u5019\u88DC\u30922\u3064\u4EE5\u4E0A\u5165\u308C\u308B\u3068\u3001\u9055\u3046\u3068\u3053\u308D\u304C\u9EC4\u8272\u306B\u306A\u308A\u307E\u3059\u3002</p>`}
    </div>`;
    }
    function roomCard(all) {
      const rs = rooms(), P2 = X.P();
      const linked = all.filter((e) => {
        var _a;
        return ((_a = e.room) == null ? void 0 : _a.rid) && (!e.room.plan || e.room.plan === P2.id);
      });
      const need = rs.filter((r) => EQ_CATS.some((k) => (ROOM_HINT[k] || []).includes(r.type)));
      if (!linked.length && !need.length) return "";
      const ids = [.../* @__PURE__ */ new Set([...need.map((r) => r.rid), ...linked.map((e) => e.room.rid)])];
      return `<div class="card"><h3>\u9593\u53D6\u308A\u306E\u90E8\u5C4B\u3068\u8A2D\u5099<small class="hint">\uFF08\u6848\u300C${esc2(P2.name)}\u300D\uFF09</small></h3><div class="eqrooms">${ids.map((rid) => {
        const r = rs.find((x) => x.rid === rid);
        const es = linked.filter((e) => e.room.rid === rid);
        const ch = es.filter((e) => e.chosen);
        return `<div><b>${esc2(r ? r.name : "\uFF08\u4ECA\u306E\u9593\u53D6\u308A\u306B\u306A\u3044\u90E8\u5C4B\uFF09")}</b><span>${es.length ? (ch.length ? ch : es).map((e) => `<button class="tb ${e.chosen ? "on" : ""}" data-eo="${esc2(e.id)}">${esc2(e.cat)}\uFF1A${esc2(nm(e))}${e.chosen ? "" : "\uFF08\u5019\u88DC\uFF09"}</button>`).join(" ") : `<span class="hint">\u307E\u3060\u3064\u306A\u304C\u3063\u3066\u3044\u307E\u305B\u3093</span>`}</span></div>`;
      }).join("")}</div><p class="hint">\u5019\u88DC\u306E\u300C\u304F\u308F\u3057\u304F\u300D\u304B\u3089\u90E8\u5C4B\u3092\u9078\u3076\u3068\u3001\u3053\u3053\u306B\u51FA\u307E\u3059\u3002</p></div>`;
    }
    function renderOne(e) {
      var _a, _b, _c, _d, _e, _f, _g, _h, _i;
      const box = $2("#equips");
      if (edit) {
        const rs = rooms(), P2 = X.P();
        box.innerHTML = `
        <div class="btns" style="margin:0 0 10px"><button class="btn" id="eqBack">\u2039 \u3082\u3069\u308B</button></div>
        <div class="card form">
          <div class="row2"><div><label>\u7A2E\u985E</label><select id="ecCat">${EQ_CATS.map((k) => `<option ${e.cat === k ? "selected" : ""}>${k}</option>`).join("")}</select></div>
            <div><label>\u30E1\u30FC\u30AB\u30FC</label><input id="ecMk" value="${esc2(e.maker || "")}" placeholder="\u4F8B\uFF1ALIXIL"></div></div>
          <div class="row2"><div><label>\u30B7\u30EA\u30FC\u30BA</label><input id="ecSr" value="${esc2(e.series || "")}"></div><div><label>\u30B0\u30EC\u30FC\u30C9\u30FB\u30D7\u30E9\u30F3</label><input id="ecGr" value="${esc2(e.grade || "")}"></div></div>
          <div class="row"><label>\u54C1\u756A</label><input id="ecNo" value="${esc2(e.model_no || "")}"></div>
          <div class="row3"><div><label>\u5E45\uFF08mm\uFF09</label><input id="ecW" inputmode="numeric" value="${esc2((_a = e.w) != null ? _a : "")}"></div><div><label>\u5965\u884C\uFF08mm\uFF09</label><input id="ecD" inputmode="numeric" value="${esc2((_b = e.d) != null ? _b : "")}"></div><div><label>\u9AD8\u3055\uFF08mm\uFF09</label><input id="ecH" inputmode="numeric" value="${esc2((_c = e.h) != null ? _c : "")}"></div></div>
          <div class="row"><label>\u30B5\u30A4\u30BA\u306E\u88DC\u8DB3</label><input id="ecSz" value="${esc2(e.size_note || "")}" placeholder="\u4F8B\uFF1A1616\u30B5\u30A4\u30BA"></div>
          <div class="row2"><div><label>\u30AB\u30BF\u30ED\u30B0\u306E\u5024\u6BB5\uFF08\u5186\uFF09</label><input id="ecPr" inputmode="numeric" value="${esc2((_d = e.price) != null ? _d : "")}"></div>
            <div><label>\u5024\u6BB5\u306E\u7A2E\u985E</label><select id="ecPk">${["", "\u5B9A\u4FA1", "\u898B\u7A4D", "\u5272\u5F15\u5F8C"].map((k) => `<option value="${k}" ${(e.price_kind || "") === k ? "selected" : ""}>${k || "\uFF08\u306A\u3057\uFF09"}</option>`).join("")}</select></div></div>
          <div class="row2"><div><label>\u7A0E</label><select id="ecTx">${["\u4E0D\u660E", "\u7A0E\u8FBC", "\u7A0E\u629C"].map((k) => `<option ${(e.price_tax || "\u4E0D\u660E") === k ? "selected" : ""}>${k}</option>`).join("")}</select></div>
            <div><label>\u5024\u6BB5\u306B\u5165\u3063\u3066\u3044\u308B\u3082\u306E</label><input id="ecPn" value="${esc2(e.price_note || "")}" placeholder="\u4F8B\uFF1A\u57FA\u672C\u30D7\u30E9\u30F3\u30FB\u5DE5\u4E8B\u8CBB\u5225"></div></div>
          <div class="row2"><div><label>\u30CF\u30A6\u30B9\u30E1\u30FC\u30AB\u30FC\u306E\u898B\u7A4D\uFF08\u5186\uFF09</label><input id="ecQ" inputmode="numeric" value="${esc2((_e = e.quote) != null ? _e : "")}" placeholder="\u5165\u308C\u308B\u3068\u3053\u3061\u3089\u3092\u4F7F\u3044\u307E\u3059"></div>
            <div><label>\u898B\u7A4D\u306E\u30E1\u30E2</label><input id="ecQn" value="${esc2(e.quote_note || "")}" placeholder="\u4F8B\uFF1A\u30E4\u30B6\u30EF\u30E9\u30F3\u30D0\u30FC 12/19"></div></div>
          <div class="row"><label>\u4E3B\u306A\u6A5F\u80FD\uFF081\u884C\u306B1\u3064\uFF09</label><textarea id="ecFt" rows="4">${esc2((e.features || []).join("\n"))}</textarea></div>
          <div class="row"><label>\u4ED5\u69D8\uFF081\u884C\u306B\u300C\u9805\u76EE\uFF1A\u4E2D\u8EAB\u300D\uFF09</label><textarea id="ecSp" rows="6" placeholder="${esc2((LABELS[e.cat] || []).slice(0, 3).map((l) => `${l}\uFF1A`).join("\n"))}">${esc2((e.specs || []).map((s) => `${s.label}\uFF1A${s.value}`).join("\n"))}</textarea></div>
          <div class="row"><label>\u3064\u306A\u3052\u308B\u90E8\u5C4B\uFF08\u6848\u300C${esc2(P2.name)}\u300D\uFF09</label><select id="ecRm"><option value="">\uFF08\u3064\u306A\u3052\u306A\u3044\uFF09</option>${rs.map((r) => {
          var _a2;
          return `<option value="${esc2(r.rid)}" ${((_a2 = e.room) == null ? void 0 : _a2.rid) === r.rid ? "selected" : ""}>${esc2(r.name)}</option>`;
        }).join("")}${((_f = e.room) == null ? void 0 : _f.rid) && !rs.some((r) => r.rid === e.room.rid) ? `<option value="${esc2(e.room.rid)}" selected>${esc2(roomName(e))}</option>` : ""}</select></div>
          <div class="row"><label>\u30E1\u30E2</label><textarea id="ecMm" rows="3">${esc2(e.memo || "")}</textarea></div>
          <button class="btn pri big" id="ecSave">\u4FDD\u5B58</button>
        </div>`;
        $2("#eqBack").onclick = () => {
          if (!e.maker && !e.series && !e.model_no && !e.src && !e.saved) {
            delete ET()[e.id];
            open = null;
          }
          edit = false;
          render();
        };
        const num = (id) => {
          const v = $2(id).value.replace(/[,，円\s]/g, "");
          return v === "" || !isFinite(+v) ? null : +v;
        };
        $2("#ecSave").onclick = () => {
          const rid = $2("#ecRm").value;
          const r = rs.find((x) => x.rid === rid);
          Object.assign(e, {
            cat: $2("#ecCat").value,
            maker: $2("#ecMk").value.trim(),
            series: $2("#ecSr").value.trim(),
            grade: $2("#ecGr").value.trim(),
            model_no: $2("#ecNo").value.trim(),
            w: num("#ecW"),
            d: num("#ecD"),
            h: num("#ecH"),
            size_note: $2("#ecSz").value.trim(),
            price: num("#ecPr"),
            price_kind: $2("#ecPk").value,
            price_tax: $2("#ecTx").value,
            price_note: $2("#ecPn").value.trim(),
            quote: num("#ecQ"),
            quote_note: $2("#ecQn").value.trim(),
            features: $2("#ecFt").value.split("\n").map((x) => x.replace(/^[・\-•\s]+/, "").trim()).filter(Boolean),
            specs: $2("#ecSp").value.split("\n").map((x) => {
              const m = x.match(/^\s*([^：:]+)[：:]\s*(.*)$/);
              return m ? { label: m[1].trim(), value: m[2].trim() } : null;
            }).filter((s) => s && s.value),
            room: rid ? r ? { plan: P2.id, rid, name: r.name } : e.room : null,
            memo: $2("#ecMm").value.trim(),
            saved: true
          });
          cat = e.cat;
          edit = false;
          touch2(e);
          toast2("\u4FDD\u5B58\u3057\u307E\u3057\u305F");
          render();
        };
        return;
      }
      const sib = Object.values(ET()).filter((x) => x.cat === e.cat && x.id !== e.id);
      box.innerHTML = `
      <div class="btns" style="margin:0 0 10px"><button class="btn" id="eqBack">\u2039 \u6BD4\u3079\u308B\u8868</button><button class="btn" id="eqEdit" style="margin-left:auto">\u76F4\u3059</button></div>
      <div class="card"><small class="hint">${esc2(e.cat)}${e.model_no ? `\u30FB${esc2(e.model_no)}` : ""}</small>
        <h2 style="margin:2px 0 6px;font-size:19px">${esc2(nm(e))}</h2>
        ${e.grade ? `<div class="hint">${esc2(e.grade)}</div>` : ""}
        ${sizeTxt(e) ? `<p style="margin:8px 0 0">${esc2(sizeTxt(e))}</p>` : ""}
        ${priceOf(e) != null ? `<p style="margin:8px 0 0"><b style="font-size:18px">${yen(priceOf(e))}</b> <span class="hint">${esc2(priceLbl(e))}</span></p>${e.quote != null && e.price != null ? `<p class="hint">\u30AB\u30BF\u30ED\u30B0\u306E${esc2(e.price_kind || "\u5024\u6BB5")}\uFF1A${yen(e.price)}</p>` : ""}${e.price_note ? `<p class="hint">${esc2(e.price_note)}</p>` : ""}` : `<p class="hint">\u5024\u6BB5\u306F\u307E\u3060\u3042\u308A\u307E\u305B\u3093\uFF08\u30AB\u30BF\u30ED\u30B0\u306B\u66F8\u3044\u3066\u3044\u306A\u3044\u3068\u304D\u306F\u3001\u898B\u7A4D\u3092\u300C\u76F4\u3059\u300D\u3067\u5165\u308C\u3089\u308C\u307E\u3059\uFF09</p>`}
        <div class="btns"><button class="btn ${e.chosen ? "pri" : ""}" id="eqPick">${e.chosen ? "\u2605 \u3053\u308C\u306B\u6C7A\u3081\u305F" : "\u3053\u308C\u306B\u6C7A\u3081\u308B"}</button></div>
      </div>
      <div class="card form"><h3>\u3064\u306A\u3052\u308B\u90E8\u5C4B</h3><select id="eqRoom"><option value="">\uFF08\u3064\u306A\u3052\u306A\u3044\uFF09</option>${rooms().map((r) => {
        var _a2;
        return `<option value="${esc2(r.rid)}" ${((_a2 = e.room) == null ? void 0 : _a2.rid) === r.rid ? "selected" : ""}>${esc2(r.name)}</option>`;
      }).join("")}${((_g = e.room) == null ? void 0 : _g.rid) && !rooms().some((r) => r.rid === e.room.rid) ? `<option value="${esc2(e.room.rid)}" selected>${esc2(roomName(e))}</option>` : ""}</select></div>
      ${(e.features || []).length ? `<div class="card"><h3>\u4E3B\u306A\u6A5F\u80FD</h3><ul class="mtul">${e.features.map((x) => `<li>${esc2(x)}</li>`).join("")}</ul></div>` : ""}
      ${(e.specs || []).length ? `<div class="card"><h3>\u4ED5\u69D8</h3><table class="eqt one">${e.specs.map((s) => `<tr><th>${esc2(s.label)}</th><td>${esc2(s.value)}</td></tr>`).join("")}</table></div>` : ""}
      ${e.memo ? `<div class="card"><h3>\u30E1\u30E2</h3><p style="white-space:pre-wrap;margin:0">${esc2(e.memo)}</p></div>` : ""}
      <div class="card"><h3>\u51FA\u5178</h3><p class="hint" style="margin:0">${esc2(srcTxt(e.src)) || "\u624B\u3067\u5165\u308C\u305F\u5019\u88DC"}${e.where ? `\u30FB${esc2(e.where)}` : ""}</p>
        <div class="btns">${((_h = e.src) == null ? void 0 : _h.path) ? `<button class="btn" id="eqSrc">\u30AB\u30BF\u30ED\u30B0\u3092\u958B\u304F</button>` : ""}${((_i = e.src) == null ? void 0 : _i.url) ? `<a class="btn" href="${esc2(e.src.url)}" target="_blank" rel="noopener">\u5546\u54C1\u30DA\u30FC\u30B8\u3092\u958B\u304F</a>` : ""}</div>
        <p class="hint">\u8AAD\u307F\u53D6\u308A\u306FAI\u306A\u306E\u3067\u3001\u6C7A\u3081\u308B\u524D\u306B\u54C1\u756A\u3068\u5024\u6BB5\u3092\u30AB\u30BF\u30ED\u30B0\u304B\u898B\u7A4D\u3067\u78BA\u304B\u3081\u3066\u304F\u3060\u3055\u3044\u3002</p></div>
      <div class="btns"><button class="btn danger" id="eqDel">\u3053\u306E\u5019\u88DC\u3092\u6D88\u3059</button></div>`;
      $2("#eqBack").onclick = () => {
        open = null;
        render();
      };
      $2("#eqEdit").onclick = () => {
        edit = true;
        render();
      };
      $2("#eqPick").onclick = () => {
        var _a2, _b2;
        const on = !e.chosen;
        if (on) {
          for (const x of sib) if (x.chosen && (!((_a2 = e.room) == null ? void 0 : _a2.rid) || !((_b2 = x.room) == null ? void 0 : _b2.rid) || x.room.rid === e.room.rid)) {
            x.chosen = false;
            touch2(x);
          }
        }
        e.chosen = on;
        touch2(e);
        toast2(on ? "\u3053\u308C\u306B\u6C7A\u3081\u307E\u3057\u305F" : "\u6C7A\u3081\u305F\u306E\u3092\u53D6\u308A\u6D88\u3057\u307E\u3057\u305F");
        render();
      };
      $2("#eqRoom").onchange = (ev) => {
        const rid = ev.target.value;
        const r = rooms().find((x) => x.rid === rid);
        e.room = rid ? { plan: X.P().id, rid, name: (r == null ? void 0 : r.name) || "" } : null;
        touch2(e);
        toast2(rid ? "\u90E8\u5C4B\u3068\u3064\u306A\u3052\u307E\u3057\u305F" : "\u90E8\u5C4B\u3068\u306E\u3064\u306A\u304C\u308A\u3092\u5916\u3057\u307E\u3057\u305F");
      };
      const sb2 = $2("#eqSrc");
      if (sb2) sb2.onclick = async () => {
        const w = window.open("", "_blank");
        const { data, error } = await X.sb().storage.from("house-builder").createSignedUrl(e.src.path, 3600);
        if (error) {
          w == null ? void 0 : w.close();
          return toast2("\u30AB\u30BF\u30ED\u30B0\u3092\u958B\u3051\u307E\u305B\u3093\u3067\u3057\u305F\uFF1A" + error.message, "ng");
        }
        if (w) w.location = data.signedUrl;
        else location.href = data.signedUrl;
      };
      $2("#eqDel").onclick = () => {
        var _a2;
        return modal2("\u3053\u306E\u5019\u88DC\u3092\u6D88\u3057\u307E\u3059\u304B\uFF1F", `<p>\u300C${esc2(nm(e))}\u300D\u3092\u6D88\u3057\u307E\u3059\u3002\u5BB6\u65CF\u306E\u7AEF\u672B\u304B\u3089\u3082\u6D88\u3048\u307E\u3059\u3002${((_a2 = e.src) == null ? void 0 : _a2.path) && !Object.values(ET()).some((x) => {
          var _a3;
          return x.id !== e.id && ((_a3 = x.src) == null ? void 0 : _a3.path) === e.src.path;
        }) ? "\u5165\u308C\u305F\u30AB\u30BF\u30ED\u30B0\u306E\u30D5\u30A1\u30A4\u30EB\u3082\u6D88\u3048\u307E\u3059\u3002" : ""}</p>`, [["no", "\u3084\u3081\u308B", ""], ["del", "\u6D88\u3059", "danger"]], async (a) => {
          var _a3;
          if (a !== "del") return;
          const p = (_a3 = e.src) == null ? void 0 : _a3.path;
          if (p && !Object.values(ET()).some((x) => {
            var _a4;
            return x.id !== e.id && ((_a4 = x.src) == null ? void 0 : _a4.path) === p;
          }) && X.sb() && X.session()) await X.sb().storage.from("house-builder").remove([p]).catch(() => {
          });
          delete ET()[e.id];
          saveDB2();
          push(e.id);
          open = null;
          render();
          toast2("\u6D88\u3057\u307E\u3057\u305F");
        });
      };
    }
    function parsePages(s, n) {
      const out = /* @__PURE__ */ new Set();
      for (const part of String(s || "").replace(/[０-９]/g, (c) => String.fromCharCode(c.charCodeAt(0) - 65248)).split(/[,、\s]+/)) {
        const m = part.match(/^(\d+)(?:[-~〜ー－](\d+))?$/);
        if (!m) continue;
        const a = +m[1], b = m[2] ? +m[2] : a;
        for (let i = Math.max(1, a); i <= Math.min(n, b); i++) out.add(i);
      }
      return [...out].sort((x, y) => x - y);
    }
    async function pdfPages(file, want) {
      const lib = await loadPdfJs2();
      const doc = await lib.getDocument({ data: await file.arrayBuffer() }).promise;
      const pages = parsePages(want, doc.numPages);
      const use = (pages.length ? pages : [1, 2, 3, 4].filter((i) => i <= doc.numPages)).slice(0, 8);
      const imgs = [], texts = [];
      for (const i of use) {
        const page = await doc.getPage(i);
        const vp0 = page.getViewport({ scale: 1 });
        const scale = Math.min(3, 2e3 / Math.max(vp0.width, vp0.height));
        const vp = page.getViewport({ scale });
        const c = document.createElement("canvas");
        c.width = vp.width;
        c.height = vp.height;
        const g = c.getContext("2d");
        g.fillStyle = "#fff";
        g.fillRect(0, 0, c.width, c.height);
        await page.render({ canvasContext: g, viewport: vp }).promise;
        const s = Math.min(1, 1800 / Math.max(c.width, c.height));
        const c2 = document.createElement("canvas");
        c2.width = Math.round(c.width * s);
        c2.height = Math.round(c.height * s);
        const g2 = c2.getContext("2d");
        g2.fillStyle = "#fff";
        g2.fillRect(0, 0, c2.width, c2.height);
        g2.drawImage(c, 0, 0, c2.width, c2.height);
        imgs.push(c2.toDataURL("image/jpeg", 0.82).split(",")[1]);
        const tc = await page.getTextContent().catch(() => null);
        const t = tc ? tc.items.map((x) => x.str).join(" ").replace(/\s+/g, " ").trim() : "";
        if (t) texts.push(`\uFF3B${i}\u30DA\u30FC\u30B8\uFF3D${t}`);
      }
      return { imgs, text: texts.join("\n").slice(0, 5e4), pages: use.length > 1 && use[use.length - 1] - use[0] === use.length - 1 ? `${use[0]}\u301C${use[use.length - 1]}` : use.join(","), total: doc.numPages };
    }
    async function addFlow() {
      if (!X.session()) return toast2("\u8AAD\u307F\u53D6\u308B\u306B\u306F\u30ED\u30B0\u30A4\u30F3\u304C\u5FC5\u8981\u3067\u3059\uFF08\u53F3\u4E0A\u306E\u2699\uFE0E\uFF09", "ng");
      if (!await ensureMember2()) return;
      const m = modal2(
        `${esc2(cat)}\u306E\u30AB\u30BF\u30ED\u30B0\u304B\u3089\u8DB3\u3059`,
        `
      <div class="form">
        <div class="row"><label>\u7A2E\u985E</label><select id="eaCat">${EQ_CATS.map((k) => `<option ${cat === k ? "selected" : ""}>${k}</option>`).join("")}</select></div>
        <div class="row"><label>\u30AB\u30BF\u30ED\u30B0\u306EPDF\u30FB\u5199\u771F\u30FB\u898B\u7A4D\u306E\u30B9\u30AF\u30B7\u30E7</label><input type="file" id="eaFile" accept="application/pdf,image/*" multiple></div>
        <div class="row"><label>PDF\u306E\u30DA\u30FC\u30B8\uFF08\u4F8B\uFF1A12-15, 20\u3002\u7A7A\u306A\u3089\u306F\u3058\u3081\u306E4\u30DA\u30FC\u30B8\u30FB8\u30DA\u30FC\u30B8\u307E\u3067\uFF09</label><input id="eaPg" placeholder="\u4ED5\u69D8\u3068\u5024\u6BB5\u306E\u8F09\u3063\u3066\u3044\u308B\u30DA\u30FC\u30B8"></div>
        <div class="row"><label>\u307E\u305F\u306F\u5546\u54C1\u30DA\u30FC\u30B8\u306EURL</label><input id="eaUrl" placeholder="https://\u2026" inputmode="url"></div>
        <div class="row"><label>\u307E\u305F\u306F\u6587\u3092\u8CBC\u308A\u4ED8\u3051</label><textarea id="eaTxt" rows="3" placeholder="\u898B\u7A4D\u66F8\u3084\u4ED5\u69D8\u66F8\u306E\u6587"></textarea></div>
        <div class="row"><label>\u898B\u305F\u3044\u30B7\u30EA\u30FC\u30BA\u30FB\u54C1\u756A\uFF08\u3042\u308C\u3070\uFF09</label><input id="eaFocus" placeholder="\u4F8B\uFF1A\u30EA\u30B7\u30A7\u30EBSI\u3001\u30B5\u30B6\u30CA S\u30BF\u30A4\u30D7"></div>
      </div>
      <p class="hint">\u5024\u6BB5\u306F\u30AB\u30BF\u30ED\u30B0\u306B\u66F8\u3044\u3066\u3042\u308B\u6570\u5B57\u3060\u3051\u3092\u8AAD\u307F\u307E\u3059\u3002\u66F8\u3044\u3066\u3044\u306A\u3051\u308C\u3070\u7A7A\u306E\u307E\u307E\u306B\u3057\u307E\u3059\u3002</p>`,
        [["no", "\u3084\u3081\u308B", ""], ["go", "\u8AAD\u307F\u53D6\u308B", "pri"]],
        async (a) => {
          if (a !== "go") return;
          const c = $2("#eaCat", m).value, files = [...$2("#eaFile", m).files], pg = $2("#eaPg", m).value, url = $2("#eaUrl", m).value.trim(), txt = $2("#eaTxt", m).value.trim(), focus = $2("#eaFocus", m).value.trim();
          if (!files.length && !url && txt.length < 20) return toast2("\u30D5\u30A1\u30A4\u30EB\u30FBURL\u30FB\u6587\u306E\u3069\u308C\u304B\u3092\u5165\u308C\u3066\u304F\u3060\u3055\u3044", "ng");
          busy2("\u30AB\u30BF\u30ED\u30B0\u3092\u8AAD\u3093\u3067\u3044\u307E\u3059\u2026");
          try {
            const imgs = [];
            let text = txt;
            const srcs = [];
            for (let k = 0; k < files.length; k++) {
              const f = files[k];
              busyMsg2(`\u30D5\u30A1\u30A4\u30EB\u3092\u958B\u3044\u3066\u3044\u307E\u3059\u2026\uFF08${k + 1}/${files.length}\uFF09`);
              if (/pdf$/i.test(f.type) || /\.pdf$/i.test(f.name)) {
                const r = await pdfPages(f, pg);
                imgs.push(...r.imgs);
                if (r.text) text = `\u3010${f.name}\u3011
${r.text}

${text}`;
                srcs.push({ kind: "pdf", name: f.name, pages: r.pages, file: f });
              } else {
                imgs.push(await imgToJpeg2(f, 1800, 0.85));
                srcs.push({ kind: "image", name: f.name, file: f });
              }
            }
            if (imgs.length > 12) throw new Error("\u753B\u50CF\u306F12\u679A\u307E\u3067\u3067\u3059\u3002\u30DA\u30FC\u30B8\u3092\u6E1B\u3089\u3057\u3066\u304F\u3060\u3055\u3044");
            busyMsg2("AI\u304C\u30B5\u30A4\u30BA\u30FB\u6A5F\u80FD\u30FB\u5024\u6BB5\u3092\u8AAD\u307F\u53D6\u3063\u3066\u3044\u307E\u3059\u2026\uFF081\u5206\u307B\u3069\uFF09");
            const res = await callAI2({ action: "equipRead", category: c, images: imgs, text, url, focus });
            const batch = uid2();
            const saved = [];
            for (const s of srcs) {
              if (s.file.size > 30 * 1024 * 1024) {
                saved.push({ kind: s.kind, name: s.name, pages: s.pages });
                continue;
              }
              busyMsg2("\u30AB\u30BF\u30ED\u30B0\u3092\u4FDD\u5B58\u3057\u3066\u3044\u307E\u3059\u2026");
              const ext = (s.name.split(".").pop() || "bin").toLowerCase().replace(/[^a-z0-9]/g, "") || "bin";
              const path = `equip/${batch}/${saved.length}.${ext}`;
              const { error } = await X.sb().storage.from("house-builder").upload(path, s.file, { contentType: s.file.type || "application/octet-stream", upsert: false });
              saved.push({ kind: s.kind, name: s.name, pages: s.pages, ...error ? {} : { path } });
            }
            const src = saved[0] || (url ? { kind: "url", url } : { kind: "text" });
            if (url && saved.length) src.url = url;
            unbusy2();
            pickFlow(res, src);
          } catch (e) {
            unbusy2();
            toast2("\u8AAD\u307F\u53D6\u308C\u307E\u305B\u3093\u3067\u3057\u305F\uFF1A" + (e.message || e), "ng");
          }
        }
      );
    }
    function pickFlow(res, src) {
      const items = res.items || [];
      const m = modal2(
        "\u8AAD\u307F\u53D6\u3063\u305F\u5019\u88DC",
        `
      ${res.notes ? `<p class="hint">${esc2(res.notes)}</p>` : ""}
      <div class="mtpick">${items.map((x, k) => `<label><input type="checkbox" data-ep="${k}" checked><span><small>${esc2(res.category)}${x.model_no ? `\u30FB${esc2(x.model_no)}` : ""}${x.price != null ? `\u30FB${yen(x.price)}\uFF08${esc2(x.price_kind || "\u5024\u6BB5")}\uFF09` : "\u30FB\u5024\u6BB5\u306E\u8A18\u8F09\u306A\u3057"}</small><b>${esc2([x.maker, x.series, x.grade].filter(Boolean).join(" ") || "\uFF08\u540D\u524D\u306A\u3057\uFF09")}</b><small>${esc2(sizeTxt(x))}</small></span></label>`).join("")}</div>
      <p class="hint">\u8DB3\u3057\u305F\u3042\u3068\u300C\u304F\u308F\u3057\u304F\u300D\u306E\u300C\u76F4\u3059\u300D\u3067\u3001\u54C1\u756A\u3084\u5024\u6BB5\u3092\u76F4\u305B\u307E\u3059\u3002</p>`,
        [["no", "\u3084\u3081\u308B", ""], ["go", "\u8DB3\u3059", "pri"]],
        (a) => {
          var _a, _b, _c, _d;
          if (a !== "go") return;
          const pick = $$2("[data-ep]", m).filter((c) => c.checked).map((c) => items[+c.dataset.ep]);
          if (!pick.length) return;
          for (const x of pick) {
            const e = {
              id: uid2(),
              cat: res.category,
              maker: x.maker || "",
              series: x.series || "",
              grade: x.grade || "",
              model_no: x.model_no || "",
              w: (_a = x.w) != null ? _a : null,
              d: (_b = x.d) != null ? _b : null,
              h: (_c = x.h) != null ? _c : null,
              size_note: x.size_note || "",
              price: (_d = x.price) != null ? _d : null,
              price_kind: x.price_kind || "",
              price_tax: x.price_tax || "\u4E0D\u660E",
              price_note: x.price_note || "",
              quote: null,
              features: x.features || [],
              specs: (x.specs || []).filter((s) => s.label && s.value),
              where: x.where || "",
              src,
              saved: true,
              created: Date.now()
            };
            touch2(e);
          }
          cat = res.category;
          toast2(`${pick.length}\u4EF6\u3092\u8DB3\u3057\u307E\u3057\u305F`);
          render();
        }
      );
      if (!items.length) $2(".mb", m).insertAdjacentHTML("afterbegin", `<p>\u5019\u88DC\u304C\u898B\u3064\u304B\u308A\u307E\u305B\u3093\u3067\u3057\u305F\u3002</p>`);
    }
    return { render, pull, cats: EQ_CATS };
  }

  // estimate.js
  var ES_GROUPS = ["\u672C\u4F53\u5DE5\u4E8B", "\u4ED8\u5E2F\u5DE5\u4E8B", "\u8A2D\u5099", "\u30AA\u30D7\u30B7\u30E7\u30F3\u30FB\u8FFD\u52A0", "\u8AF8\u8CBB\u7528", "\u5225\u9014\u30FB\u898B\u7A4D\u5916", "\u5024\u5F15\u304D", "\u305D\u306E\u4ED6"];
  var ES_SPECS = [
    "\u69CB\u9020\u30FB\u5DE5\u6CD5",
    "\u57FA\u790E",
    "\u8010\u9707\u7B49\u7D1A",
    "\u65AD\u71B1\uFF08\u58C1\uFF09",
    "\u65AD\u71B1\uFF08\u5929\u4E95\u30FB\u5C4B\u6839\uFF09",
    "\u65AD\u71B1\uFF08\u5E8A\u30FB\u57FA\u790E\uFF09",
    "\u65AD\u71B1\u6027\u80FD\uFF08UA\u5024\u306A\u3069\uFF09",
    "\u6C17\u5BC6\uFF08C\u5024\uFF09",
    "\u7A93\u30FB\u30B5\u30C3\u30B7",
    "\u30AC\u30E9\u30B9",
    "\u7384\u95A2\u30C9\u30A2",
    "\u5916\u58C1",
    "\u5C4B\u6839",
    "\u63DB\u6C17",
    "\u7D66\u6E6F",
    "\u592A\u967D\u5149",
    "\u30AD\u30C3\u30C1\u30F3",
    "\u6D74\u5BA4",
    "\u30C8\u30A4\u30EC",
    "\u6D17\u9762",
    "\u5E8A\u6750",
    "\u5EFA\u5177\u30FB\u53CE\u7D0D",
    "\u5730\u76E4\u6539\u826F",
    "\u4FDD\u8A3C\u30FB\u30A2\u30D5\u30BF\u30FC"
  ];
  var MAKERS = ["\u30A6\u30C3\u30C9\u30E9\u30F3\u30C9", "\u30B1\u30FC\u30CA\u30A4\u30F3", "\u30D5\u30A9\u30FC\u30E9\u30A4\u30D5", "\u30E4\u30B6\u30EF\u30E9\u30F3\u30D0\u30FC"];
  var PAGES_PER_CALL = 3;
  var MAX_PAGES = 40;
  var CONCURRENCY = 2;
  function initEstimate(X) {
    const { $: $2, $$: $$2, esc: esc2, toast: toast2, busy: busy2, busyMsg: busyMsg2, unbusy: unbusy2, modal: modal2, ensureMember: ensureMember2, uid: uid2, saveDB: saveDB2, imgToJpeg: imgToJpeg2, loadPdfJs: loadPdfJs2 } = X;
    const FN = "house-builder-estimate";
    async function callAI2(body) {
      const sb2 = X.sb();
      if (!sb2) throw new Error("\u901A\u4FE1\u306E\u6E96\u5099\u304C\u3067\u304D\u3066\u3044\u307E\u305B\u3093\u3002\u30CD\u30C3\u30C8\u306B\u3064\u306A\u304C\u3063\u3066\u3044\u308B\u304B\u78BA\u8A8D\u3057\u3066\u304F\u3060\u3055\u3044");
      const { data } = await sb2.auth.getSession();
      const ses = data.session;
      if (!ses) throw new Error("AI\u3092\u4F7F\u3046\u306B\u306F\u30ED\u30B0\u30A4\u30F3\u3057\u3066\u304F\u3060\u3055\u3044\uFF08\u53F3\u4E0A\u306E\u2699\uFE0E\uFF09");
      const C = window.MD_CONFIG || {};
      const r = await fetch(`${C.url}/functions/v1/${FN}`, { method: "POST", headers: { "Content-Type": "application/json", Authorization: `Bearer ${ses.access_token}`, apikey: C.key }, body: JSON.stringify(body) });
      const d = await r.json().catch(() => ({}));
      if (!r.ok) throw new Error(d.error || `\u30A8\u30E9\u30FC\uFF08${r.status}\uFF09`);
      return d;
    }
    const DB2 = X.DB;
    DB2.est || (DB2.est = {});
    const ET = () => DB2.est;
    const ests = () => Object.values(ET()).filter((e) => e.kind !== "cmp");
    let mode = "list", open = null, edit = false, cmpMode = "companies", diffOnly = false;
    let pick = null;
    let verCo = "", verA = "", verB = "";
    function touch2(e) {
      e.updated = Date.now();
      ET()[e.id] = e;
      saveDB2();
      push(e.id);
    }
    async function push(id) {
      const sb2 = X.sb(), ses = X.session();
      if (!sb2 || !ses || !X.member()) return;
      const e = ET()[id];
      const row = e ? { id, user_id: ses.user.id, data: e, deleted: false, updated_at: new Date(e.updated || Date.now()).toISOString() } : { id, user_id: ses.user.id, data: {}, deleted: true, updated_at: (/* @__PURE__ */ new Date()).toISOString() };
      const { error } = await sb2.from("hb_estimates").upsert(row);
      if (error) {
        console.warn(error);
        X.setSync("\u898B\u7A4D\u3082\u308A\u3092\u4FDD\u5B58\u3067\u304D\u307E\u305B\u3093\u3067\u3057\u305F");
      }
    }
    async function pull() {
      const sb2 = X.sb();
      if (!sb2 || !X.session() || !X.member()) return;
      const { data, error } = await sb2.from("hb_estimates").select("id,data,updated_at,deleted");
      if (error) return console.warn(error);
      const remote = /* @__PURE__ */ new Set();
      for (const r of data || []) {
        remote.add(r.id);
        if (r.deleted) {
          delete ET()[r.id];
          continue;
        }
        const l = ET()[r.id];
        if (!l || (l.updated || 0) < Date.parse(r.updated_at)) ET()[r.id] = r.data;
      }
      for (const id of Object.keys(ET())) if (!remote.has(id)) push(id);
      saveDB2();
      if (X.view() === "est" && !document.querySelector(".modal")) render();
    }
    const yen = (n) => n == null || n === "" || !isFinite(n) ? "" : `${Math.round(+n).toLocaleString("ja-JP")}\u5186`;
    const man = (n) => n == null || !isFinite(n) ? "\u2014" : `${(Math.round(n / 1e3) / 10).toLocaleString("ja-JP")}\u4E07\u5186`;
    const sgn = (n) => n > 0 ? `\uFF0B${man(n)}` : n < 0 ? `\u2212${man(-n)}` : "\xB10";
    const norm = (v) => String(v != null ? v : "").replace(/[\s　・･\-－ー（）()「」【】\[\]]/g, "").replace(/[Ａ-Ｚａ-ｚ０-９]/g, (c) => String.fromCharCode(c.charCodeAt(0) - 65248)).toLowerCase();
    const nm = (e) => `${e.company || "\u4F1A\u793E\u540D\u306A\u3057"}${e.label ? `\u30FB${e.label}` : ""}`;
    const fdate2 = (d) => d ? String(d).replace(/^(\d{4})-(\d{1,2})-(\d{1,2}).*$/, (_, y, m, dd) => `${+y}/${+m}/${+dd}`) : "";
    const when = (e) => e.date || (e.created ? new Date(e.created).toISOString().slice(0, 10) : "");
    const byWhen = (a, b) => String(when(a)).localeCompare(String(when(b))) || (a.created || 0) - (b.created || 0);
    const groupSum = (e, g) => {
      const ls = (e.lines || []).filter((l) => l.g === g && l.amount != null);
      return ls.length ? ls.reduce((s, l) => s + l.amount, 0) : null;
    };
    const lineSum = (e) => (e.lines || []).filter((l) => l.amount != null && l.g !== "\u5225\u9014\u30FB\u898B\u7A4D\u5916").reduce((s, l) => s + l.amount, 0);
    const companies = () => [.../* @__PURE__ */ new Set([...MAKERS, ...ests().map((e) => e.company).filter(Boolean)])];
    const copy = async (t) => {
      try {
        await navigator.clipboard.writeText(t);
        toast2("\u30B3\u30D4\u30FC\u3057\u307E\u3057\u305F");
      } catch {
        modal2("\u30B3\u30D4\u30FC", `<textarea rows="12" style="width:100%">${esc2(t)}</textarea>`, [["ok", "\u9589\u3058\u308B", ""]]);
      }
    };
    let PRICE = null;
    async function loadPrice() {
      if (PRICE || !X.session()) return PRICE;
      try {
        PRICE = await callAI2({ action: "price" });
      } catch {
        PRICE = null;
      }
      return PRICE;
    }
    const costYen = (p, tin, tout) => (p == null ? void 0 : p.price) ? Math.max(1, Math.round((tin * p.price.in + tout * p.price.out) / 1e6 * p.price.usdJpy)) : null;
    const readYen = (pages) => costYen(PRICE == null ? void 0 : PRICE.read, pages * 3300 + Math.ceil(pages / PAGES_PER_CALL) * 1500, pages * 1300);
    const cmpYen = (list) => costYen(PRICE == null ? void 0 : PRICE.review, list.reduce((n, e) => n + JSON.stringify(e.lines || []).length / 2.2 + 800, 2e3), 5e3);
    const spent = () => Math.round(Object.values(ET()).reduce((n, e) => {
      var _a;
      return n + (((_a = e.cost) == null ? void 0 : _a.yen) || 0);
    }, 0));
    function render() {
      const box = $2("#ests");
      if (!box) return;
      if (open && ET()[open]) return edit ? renderEdit(ET()[open]) : renderOne(ET()[open]);
      open = null;
      edit = false;
      if (mode === "cmp") return renderCmp(box);
      const all = ests();
      const cos = [...new Set(all.map((e) => e.company || "\u4F1A\u793E\u540D\u306A\u3057"))].sort((a, b) => {
        const ia = MAKERS.indexOf(a), ib = MAKERS.indexOf(b);
        return (ia < 0 ? 99 : ia) - (ib < 0 ? 99 : ib) || a.localeCompare(b);
      });
      box.innerHTML = `
      <h1 class="pg">\u898B\u7A4D\u3082\u308A<small>${all.length}</small></h1>
      <div class="btns" style="margin:0 0 12px"><button class="btn pri" id="esAdd">\uFF0B \u898B\u7A4D\u66F8\u3092\u8AAD\u307F\u53D6\u308B</button><button class="btn" id="esHand">\uFF0B \u624B\u3067\u5165\u308C\u308B</button>${all.length >= 2 ? `<button class="btn" id="esCmp">\u304F\u3089\u3079\u308B \u203A</button>` : ""}</div>
      ${all.length ? cos.map((c) => {
        const list = all.filter((e) => (e.company || "\u4F1A\u793E\u540D\u306A\u3057") === c).sort(byWhen);
        return `<div class="card"><h3>${esc2(c)}<small class="hint"> ${list.length}\u4EF6</small></h3><div class="list">${list.map((e, i) => {
          const prev = i ? list[i - 1] : null;
          const d = prev && e.total != null && prev.total != null ? e.total - prev.total : null;
          return `<button class="li" data-eo="${esc2(e.id)}"><span class="lic">\u{1F4C4}</span><span style="min-width:0"><small>${esc2(fdate2(when(e)))}</small><b>${esc2(e.label || "\uFF08\u7248\u306E\u540D\u524D\u306A\u3057\uFF09")}</b><small>${e.total != null ? `\u7DCF\u984D ${esc2(man(e.total))}${e.total_tax && e.total_tax !== "\u4E0D\u660E" ? `\uFF08${esc2(e.total_tax)}\uFF09` : ""}` : "\u7DCF\u984D \u672A\u5165\u529B"}${d != null ? `\u30FB\u524D\u306E\u7248\u304B\u3089 ${esc2(sgn(d))}` : ""}\u30FB\u660E\u7D30${(e.lines || []).length}\u884C\u30FB\u4ED5\u69D8${Object.keys(e.specs || {}).length}\u9805\u76EE</small></span><span class="chev">\u203A</span></button>`;
        }).join("")}</div>${list.length >= 2 ? `<div class="btns"><button class="btn" data-ever="${esc2(c)}">\u3053\u306E\u4F1A\u793E\u306E\u7248\u3069\u3046\u3057\u3092\u304F\u3089\u3079\u308B</button></div>` : ""}</div>`;
      }).join("") : `<div class="card"><p>\u30CF\u30A6\u30B9\u30E1\u30FC\u30AB\u30FC\u306E\u898B\u7A4D\u66F8\u3084\u4ED5\u69D8\u66F8\u306EPDF\u30FB\u5199\u771F\u3092\u5165\u308C\u308B\u3068\u3001AI\u304C\u660E\u7D30\u30FB\u4ED5\u69D8\uFF08\u65AD\u71B1\u6750\u30FB\u7A93\u30FB\u5916\u58C1\u306A\u3069\uFF09\u30FB\u5225\u9014\u306E\u9805\u76EE\u3092\u8AAD\u307F\u53D6\u308A\u307E\u3059\u3002</p>
        <p class="hint">\u8AAD\u307F\u53D6\u3063\u305F\u3042\u3068\u3001<b>\u4F1A\u793E\u3069\u3046\u3057</b>\uFF08\u540C\u3058\u9593\u53D6\u308A\u306E\u6761\u4EF6\u306E\u898B\u7A4D\u3082\u308A\uFF09\u3068\u3001<b>\u540C\u3058\u4F1A\u793E\u306E\u7248\u3069\u3046\u3057</b>\uFF08\u5909\u66F4\u306E\u305F\u3073\u306E\u898B\u7A4D\u3082\u308A\uFF09\u3092\u4E26\u3079\u3066\u3001\u9055\u3046\u6240\u30FB\u66F8\u3044\u3066\u3044\u306A\u3044\u6240\u30FB\u6253\u3061\u5408\u308F\u305B\u3067\u805E\u304F\u3053\u3068\u3092\u307E\u3068\u3081\u3089\u308C\u307E\u3059\u3002\u91D1\u984D\u306F\u898B\u7A4D\u66F8\u306B\u66F8\u3044\u3066\u3042\u308B\u6570\u5B57\u3060\u3051\u3092\u4F7F\u3044\u307E\u3059\u3002</p></div>`}
      <p class="hint" style="margin-top:12px">AI\u3067\u306E\u8AAD\u307F\u53D6\u308A\u3068\u307E\u3068\u3081\u306F\u3001\u62BC\u3059\u305F\u3073\u306BAI\u306E\u6599\u91D1\uFF08Anthropic\uFF09\u304C\u304B\u304B\u308A\u307E\u3059\u3002${spent() ? `\u3053\u308C\u307E\u3067\u7D04${spent()}\u5186\u3002` : ""}\u898B\u7A4D\u3082\u308A\u306F\u5BB6\u65CF\u306E\u30A2\u30AB\u30A6\u30F3\u30C8\u3068\u3082\u5171\u6709\u3055\u308C\u307E\u3059\u3002${X.session() ? "" : "\u8AAD\u307F\u53D6\u308A\u3068\u5171\u6709\u306B\u306F\u3001\u53F3\u4E0A\u306E\u2699\uFE0E\uFF08\u8A2D\u5B9A\uFF09\u3067\u30ED\u30B0\u30A4\u30F3\u3057\u3066\u304F\u3060\u3055\u3044\u3002"}</p>`;
      $2("#esAdd").onclick = addFlow;
      $2("#esHand").onclick = () => {
        const e = { id: uid2(), kind: "est", company: "", label: "", lines: [], specs: {}, excluded: [], src: [], created: Date.now(), updated: Date.now() };
        ET()[e.id] = e;
        open = e.id;
        edit = true;
        render();
      };
      const cb = $2("#esCmp");
      if (cb) cb.onclick = () => {
        mode = "cmp";
        cmpMode = "companies";
        render();
        top();
      };
      $$2("[data-ever]", box).forEach((b) => b.onclick = () => {
        mode = "cmp";
        cmpMode = "versions";
        verCo = b.dataset.ever;
        verA = verB = "";
        render();
        top();
      });
      $$2("[data-eo]", box).forEach((b) => b.onclick = () => {
        open = b.dataset.eo;
        edit = false;
        render();
        top();
      });
    }
    const top = () => {
      const s = $2("#v-est .scroll");
      if (s) s.scrollTop = 0;
    };
    function renderOne(e) {
      var _a;
      const box = $2("#ests");
      const sum = lineSum(e);
      const gap = e.total != null && sum ? e.total - sum : null;
      const specKeys = [...ES_SPECS, ...Object.keys(e.specs || {}).filter((k) => !ES_SPECS.includes(k))];
      const groups = ES_GROUPS.filter((g) => (e.lines || []).some((l) => l.g === g));
      box.innerHTML = `
      <div class="btns" style="margin:0 0 10px"><button class="btn" id="esBack">\u2039 \u898B\u7A4D\u3082\u308A</button><button class="btn" id="esEdit" style="margin-left:auto">\u76F4\u3059</button></div>
      <div class="card"><small class="hint">${esc2(fdate2(when(e)))}</small>
        <h2 style="margin:2px 0 6px;font-size:19px">${esc2(e.company || "\u4F1A\u793E\u540D\u306A\u3057")}</h2><div class="hint">${esc2(e.label || "\uFF08\u7248\u306E\u540D\u524D\u306A\u3057\uFF09")}</div>
        <p style="margin:8px 0 0"><b style="font-size:20px">${e.total != null ? esc2(yen(e.total)) : "\u7DCF\u984D \u672A\u5165\u529B"}</b> ${e.total_tax && e.total_tax !== "\u4E0D\u660E" ? `<span class="hint">${esc2(e.total_tax)}</span>` : ""}</p>
        ${gap != null && Math.abs(gap) >= 1e4 ? `<p class="hint">\u660E\u7D30\u306E\u91D1\u984D\u3092\u8DB3\u3059\u3068 ${esc2(yen(sum))} \u3067\u3001\u7DCF\u984D\u3068 ${esc2(yen(Math.abs(gap)))} \u9055\u3044\u307E\u3059\uFF08\u6D88\u8CBB\u7A0E\u30FB\u5024\u5F15\u304D\u30FB\u8AAD\u307F\u843D\u3068\u3057\u306E\u3069\u308C\u304B\u3067\u3059\u3002\u5143\u306E\u898B\u7A4D\u66F8\u3067\u78BA\u304B\u3081\u3066\u304F\u3060\u3055\u3044\uFF09\u3002</p>` : ""}
      </div>
      <div class="card"><h3>\u533A\u5206\u3054\u3068\u306E\u91D1\u984D</h3><table class="eqt one">${ES_GROUPS.map((g) => {
        const s = groupSum(e, g);
        const n = (e.lines || []).filter((l) => l.g === g).length;
        return n ? `<tr><th>${esc2(g)}</th><td>${s != null ? esc2(yen(s)) : "\u91D1\u984D\u306A\u3057"} <small class="hint">${n}\u884C</small></td></tr>` : "";
      }).join("") || `<tr><td class="hint">\u660E\u7D30\u306F\u307E\u3060\u3042\u308A\u307E\u305B\u3093</td></tr>`}</table></div>
      <div class="card"><h3>\u4ED5\u69D8\uFF08\u898B\u3048\u306B\u304F\u3044\u6240\u306E\u30B0\u30EC\u30FC\u30C9\uFF09</h3>${specKeys.some((k) => {
        var _a2;
        return (_a2 = e.specs) == null ? void 0 : _a2[k];
      }) ? `<table class="eqt one">${specKeys.filter((k) => {
        var _a2;
        return (_a2 = e.specs) == null ? void 0 : _a2[k];
      }).map((k) => `<tr><th>${esc2(k)}</th><td>${esc2(e.specs[k])}</td></tr>`).join("")}</table>` : ""}
        ${ES_SPECS.some((k) => {
        var _a2;
        return !((_a2 = e.specs) == null ? void 0 : _a2[k]);
      }) ? `<p style="margin:10px 0 4px"><b>\u66F8\u3044\u3066\u3044\u306A\u304B\u3063\u305F\u9805\u76EE</b></p><div style="display:flex;flex-wrap:wrap;gap:6px">${ES_SPECS.filter((k) => {
        var _a2;
        return !((_a2 = e.specs) == null ? void 0 : _a2[k]);
      }).map((k) => `<span class="tag sell">${esc2(k)}</span>`).join("")}</div>
        <p class="hint">\u66F8\u3044\u3066\u3044\u306A\u3044\u6240\u306F\u3001\u6253\u3061\u5408\u308F\u305B\u3067\u4ED5\u69D8\uFF08\u30E1\u30FC\u30AB\u30FC\u30FB\u54C1\u756A\u30FB\u539A\u307F\u30FB\u6027\u80FD\u5024\uFF09\u3092\u805E\u3044\u3066\u304A\u304F\u3068\u5B89\u5FC3\u3067\u3059\u3002\u4ED5\u69D8\u66F8\u3092\u8AAD\u307F\u53D6\u308B\u3068\u57CB\u307E\u308A\u307E\u3059\u3002</p>` : ""}</div>
      <div class="card"><h3>\u5225\u9014\u30FB\u898B\u7A4D\u3082\u308A\u306B\u5165\u3063\u3066\u3044\u306A\u3044\u3082\u306E</h3>${(e.excluded || []).length ? `<ul class="mtul">${e.excluded.map((x) => `<li>${esc2(x)}</li>`).join("")}</ul>` : `<p class="hint" style="margin:0">\u898B\u7A4D\u66F8\u306B\u66F8\u3044\u3066\u3044\u307E\u305B\u3093\u3067\u3057\u305F\u3002\u5730\u76E4\u6539\u826F\u30FB\u5916\u69CB\u30FB\u7167\u660E\u30FB\u30AB\u30FC\u30C6\u30F3\u30FB\u30A8\u30A2\u30B3\u30F3\u30FB\u7533\u8ACB\u8CBB\u306A\u3069\u304C\u5165\u3063\u3066\u3044\u308B\u304B\u78BA\u304B\u3081\u3066\u304F\u3060\u3055\u3044\u3002</p>`}</div>
      <div class="card"><h3>\u660E\u7D30</h3>${groups.length ? groups.map((g) => {
        const ls = e.lines.filter((l) => l.g === g);
        return `<details ${groups.length <= 2 ? "open" : ""}><summary><b>${esc2(g)}</b> <span class="hint">${ls.length}\u884C${groupSum(e, g) != null ? `\u30FB${esc2(yen(groupSum(e, g)))}` : ""}</span></summary><table class="eqt one">${ls.map((l) => `<tr><th>${esc2(l.name)}${l.spec ? `<small>${esc2(l.spec)}</small>` : ""}</th><td>${l.amount != null ? esc2(yen(l.amount)) : `<span class="hint">\u91D1\u984D\u306A\u3057</span>`}${l.qty != null ? `<small>${esc2(String(l.qty))}${esc2(l.unit || "")}</small>` : ""}${l.note ? `<small>${esc2(l.note)}</small>` : ""}</td></tr>`).join("")}</table></details>`;
      }).join("") : `<p class="hint" style="margin:0">\u660E\u7D30\u306F\u307E\u3060\u3042\u308A\u307E\u305B\u3093\u3002</p>`}</div>
      ${e.notes ? `<div class="card"><h3>\u8AAD\u307F\u53D6\u308A\u306E\u6CE8\u610F</h3><p class="hint" style="white-space:pre-wrap;margin:0">${esc2(e.notes)}</p></div>` : ""}
      ${e.memo ? `<div class="card"><h3>\u30E1\u30E2</h3><p style="white-space:pre-wrap;margin:0">${esc2(e.memo)}</p></div>` : ""}
      <div class="card"><h3>\u5143\u306E\u8CC7\u6599</h3>${(e.src || []).length ? `<div class="btns">${e.src.map((s, i) => s.path ? `<button class="btn" data-esrc="${i}">${esc2(s.name || "\u30D5\u30A1\u30A4\u30EB")}${s.pages ? `\uFF08${esc2(s.pages)}\u30DA\u30FC\u30B8\uFF09` : ""}\u3092\u958B\u304F</button>` : `<span class="hint">${esc2(s.name || "\u8CBC\u308A\u4ED8\u3051\u305F\u6587")}</span>`).join("")}</div>` : `<p class="hint" style="margin:0">\u624B\u3067\u5165\u308C\u305F\u898B\u7A4D\u3082\u308A</p>`}
        <p class="hint">\u8AAD\u307F\u53D6\u308A\u306FAI\u306A\u306E\u3067\u3001\u6C7A\u3081\u308B\u524D\u306B\u91D1\u984D\u3068\u4ED5\u69D8\u3092\u5143\u306E\u898B\u7A4D\u66F8\u3067\u78BA\u304B\u3081\u3066\u304F\u3060\u3055\u3044\u3002${((_a = e.cost) == null ? void 0 : _a.yen) ? `\u8AAD\u307F\u53D6\u308A\u306E\u6599\u91D1 \u7D04${Math.round(e.cost.yen)}\u5186\u3002` : ""}</p></div>
      <div class="btns"><button class="btn danger" id="esDel">\u3053\u306E\u898B\u7A4D\u3082\u308A\u3092\u6D88\u3059</button></div>`;
      $2("#esBack").onclick = () => {
        open = null;
        render();
      };
      $2("#esEdit").onclick = () => {
        edit = true;
        render();
        top();
      };
      $$2("[data-esrc]", box).forEach((b) => b.onclick = async () => {
        const s = e.src[+b.dataset.esrc];
        const w = window.open("", "_blank");
        const { data, error } = await X.sb().storage.from("house-builder").createSignedUrl(s.path, 3600);
        if (error) {
          w == null ? void 0 : w.close();
          return toast2("\u30D5\u30A1\u30A4\u30EB\u3092\u958B\u3051\u307E\u305B\u3093\u3067\u3057\u305F\uFF1A" + error.message, "ng");
        }
        if (w) w.location = data.signedUrl;
        else location.href = data.signedUrl;
      });
      $2("#esDel").onclick = () => modal2("\u3053\u306E\u898B\u7A4D\u3082\u308A\u3092\u6D88\u3057\u307E\u3059\u304B\uFF1F", `<p>\u300C${esc2(nm(e))}\u300D\u3092\u6D88\u3057\u307E\u3059\u3002\u5BB6\u65CF\u306E\u7AEF\u672B\u304B\u3089\u3082\u6D88\u3048\u307E\u3059\u3002${(e.src || []).some((s) => s.path) ? "\u5165\u308C\u305F\u898B\u7A4D\u66F8\u306E\u30D5\u30A1\u30A4\u30EB\u3082\u6D88\u3048\u307E\u3059\u3002" : ""}</p>`, [["no", "\u3084\u3081\u308B", ""], ["del", "\u6D88\u3059", "danger"]], async (a) => {
        if (a !== "del") return;
        const paths = (e.src || []).map((s) => s.path).filter(Boolean);
        if (paths.length && X.sb() && X.session()) await X.sb().storage.from("house-builder").remove(paths).catch(() => {
        });
        delete ET()[e.id];
        saveDB2();
        push(e.id);
        open = null;
        render();
        toast2("\u6D88\u3057\u307E\u3057\u305F");
      });
    }
    function renderEdit(e) {
      var _a;
      const box = $2("#ests");
      const lineTxt = (e.lines || []).map((l) => {
        var _a2;
        return [l.g, l.name, l.spec || "", (_a2 = l.amount) != null ? _a2 : "", l.note || ""].join("\uFF5C");
      }).join("\n");
      box.innerHTML = `
      <div class="btns" style="margin:0 0 10px"><button class="btn" id="esBack">\u2039 \u3082\u3069\u308B</button></div>
      <div class="card form">
        <div class="row2"><div><label>\u4F1A\u793E</label><input id="eeCo" list="eeCoL" value="${esc2(e.company || "")}" placeholder="\u4F8B\uFF1A\u30E4\u30B6\u30EF\u30E9\u30F3\u30D0\u30FC"><datalist id="eeCoL">${companies().map((c) => `<option value="${esc2(c)}">`).join("")}</datalist></div>
          <div><label>\u7248\u306E\u540D\u524D</label><input id="eeLb" value="${esc2(e.label || "")}" placeholder="\u4F8B\uFF1A\u7B2C2\u56DE\u898B\u7A4D\uFF08\u7A93\u306E\u5909\u66F4\u5F8C\uFF09"></div></div>
        <div class="row2"><div><label>\u898B\u7A4D\u306E\u65E5\u4ED8</label><input id="eeDt" type="date" value="${esc2(/^\d{4}-\d{2}-\d{2}$/.test(e.date || "") ? e.date : "")}"></div>
          <div><label>\u7DCF\u984D\uFF08\u5186\uFF09</label><input id="eeTt" inputmode="numeric" value="${esc2((_a = e.total) != null ? _a : "")}"></div></div>
        <div class="row"><label>\u7A0E</label><select id="eeTx">${["\u4E0D\u660E", "\u7A0E\u8FBC", "\u7A0E\u629C"].map((k) => `<option ${(e.total_tax || "\u4E0D\u660E") === k ? "selected" : ""}>${k}</option>`).join("")}</select></div>
        <div class="row"><label>\u4ED5\u69D8\uFF081\u884C\u306B\u300C\u9805\u76EE\uFF1A\u4E2D\u8EAB\u300D\u3002\u9805\u76EE\u540D\u306F ${esc2(ES_SPECS.slice(0, 4).join("\u30FB"))} \u306A\u3069\uFF09</label><textarea id="eeSp" rows="8">${esc2(Object.entries(e.specs || {}).map(([k, v]) => `${k}\uFF1A${v}`).join("\n"))}</textarea></div>
        <div class="row"><label>\u5225\u9014\u30FB\u898B\u7A4D\u3082\u308A\u306B\u5165\u3063\u3066\u3044\u306A\u3044\u3082\u306E\uFF081\u884C\u306B1\u3064\uFF09</label><textarea id="eeEx" rows="4">${esc2((e.excluded || []).join("\n"))}</textarea></div>
        <div class="row"><label>\u660E\u7D30\uFF081\u884C\u306B\u300C\u533A\u5206\uFF5C\u9805\u76EE\uFF5C\u4ED5\u69D8\uFF5C\u91D1\u984D\uFF5C\u5099\u8003\u300D\u3002\u533A\u5206\u306F ${esc2(ES_GROUPS.join("\u3001"))}\uFF09</label><textarea id="eeLn" rows="10" style="font-size:12.5px">${esc2(lineTxt)}</textarea></div>
        <div class="row"><label>\u30E1\u30E2</label><textarea id="eeMm" rows="3">${esc2(e.memo || "")}</textarea></div>
        <button class="btn pri big" id="eeSave">\u4FDD\u5B58</button>
      </div>`;
      $2("#esBack").onclick = () => {
        if (!e.company && !e.label && !(e.lines || []).length && !e.saved) {
          delete ET()[e.id];
          open = null;
        }
        edit = false;
        render();
      };
      const num = (v) => {
        v = String(v).replace(/[,，円\s¥￥]/g, "").replace(/^[▲△]/, "-");
        return v === "" || !isFinite(+v) ? null : Math.round(+v);
      };
      $2("#eeSave").onclick = () => {
        var _a2, _b;
        const specs = {};
        for (const x of $2("#eeSp").value.split("\n")) {
          const m = x.match(/^\s*([^：:]+)[：:]\s*(.+)$/);
          if (m) specs[m[1].trim()] = m[2].trim();
        }
        const lines2 = $2("#eeLn").value.split("\n").map((x) => x.split(/[｜|]/).map((s) => s.trim())).filter((p) => p.length >= 2 && p[1]).map((p) => ({
          g: ES_GROUPS.includes(p[0]) ? p[0] : "\u305D\u306E\u4ED6",
          name: p[1],
          spec: p[2] || "",
          amount: num(p[3] || ""),
          note: p[4] || "",
          qty: null,
          unit: "",
          page: null
        }));
        for (const l of lines2) {
          const o = (e.lines || []).find((x) => x.g === l.g && x.name === l.name);
          if (o) {
            l.qty = (_a2 = o.qty) != null ? _a2 : null;
            l.unit = o.unit || "";
            l.page = (_b = o.page) != null ? _b : null;
          }
        }
        Object.assign(e, {
          company: $2("#eeCo").value.trim(),
          label: $2("#eeLb").value.trim(),
          date: $2("#eeDt").value || e.date || "",
          total: num($2("#eeTt").value),
          total_tax: $2("#eeTx").value,
          specs,
          excluded: $2("#eeEx").value.split("\n").map((x) => x.replace(/^[・\-•\s]+/, "").trim()).filter(Boolean),
          lines: lines2,
          memo: $2("#eeMm").value.trim(),
          saved: true
        });
        edit = false;
        touch2(e);
        toast2("\u4FDD\u5B58\u3057\u307E\u3057\u305F");
        render();
      };
    }
    function parsePages(s, n) {
      const out = /* @__PURE__ */ new Set();
      for (const part of String(s || "").replace(/[０-９]/g, (c) => String.fromCharCode(c.charCodeAt(0) - 65248)).split(/[,、\s]+/)) {
        const m = part.match(/^(\d+)(?:[-~〜ー－](\d+))?$/);
        if (!m) continue;
        const a = +m[1], b = m[2] ? +m[2] : a;
        for (let i = Math.max(1, a); i <= Math.min(n, b); i++) out.add(i);
      }
      return [...out].sort((x, y) => x - y);
    }
    const rangeTxt = (use) => use.length > 1 && use[use.length - 1] - use[0] === use.length - 1 ? `${use[0]}\u301C${use[use.length - 1]}` : use.join(",");
    async function pdfPagesOf(file, want) {
      const lib = await loadPdfJs2();
      const doc = await lib.getDocument({ data: await file.arrayBuffer() }).promise;
      const sel2 = parsePages(want, doc.numPages);
      const use = (sel2.length ? sel2 : Array.from({ length: doc.numPages }, (_, i) => i + 1)).slice(0, MAX_PAGES);
      return { doc, use, total: doc.numPages };
    }
    async function renderPdfPage(doc, i) {
      const page = await doc.getPage(i);
      const vp0 = page.getViewport({ scale: 1 });
      const scale = Math.min(3, 1800 / Math.max(vp0.width, vp0.height));
      const vp = page.getViewport({ scale });
      const c = document.createElement("canvas");
      c.width = vp.width;
      c.height = vp.height;
      const g = c.getContext("2d");
      g.fillStyle = "#fff";
      g.fillRect(0, 0, c.width, c.height);
      await page.render({ canvasContext: g, viewport: vp }).promise;
      const img = c.toDataURL("image/jpeg", 0.82).split(",")[1];
      const tc = await page.getTextContent().catch(() => null);
      const text = tc ? tc.items.map((x) => x.str).join(" ").replace(/\s+/g, " ").trim() : "";
      c.width = c.height = 0;
      return { img, text: text.slice(0, 12e3) };
    }
    async function addFlow() {
      if (!X.session()) return toast2("\u8AAD\u307F\u53D6\u308B\u306B\u306F\u30ED\u30B0\u30A4\u30F3\u304C\u5FC5\u8981\u3067\u3059\uFF08\u53F3\u4E0A\u306E\u2699\uFE0E\uFF09", "ng");
      if (!await ensureMember2()) return;
      busy2("\u6E96\u5099\u3057\u3066\u3044\u307E\u3059\u2026");
      await loadPrice();
      unbusy2();
      const per = readYen(1), last = ests().sort(byWhen).slice(-1)[0];
      const m = modal2(
        "\u898B\u7A4D\u66F8\u3092\u8AAD\u307F\u53D6\u308B",
        `
      <div class="form">
        <div class="row2"><div><label>\u4F1A\u793E</label><input id="eaCo" list="eaCoL" value="${esc2((last == null ? void 0 : last.company) || "")}" placeholder="\u4F8B\uFF1A\u30E4\u30B6\u30EF\u30E9\u30F3\u30D0\u30FC"><datalist id="eaCoL">${companies().map((c) => `<option value="${esc2(c)}">`).join("")}</datalist></div>
          <div><label>\u7248\u306E\u540D\u524D</label><input id="eaLb" placeholder="\u4F8B\uFF1A\u7B2C2\u56DE\u898B\u7A4D\u30FB\u7A93\u306E\u5909\u66F4\u5F8C"></div></div>
        <div class="row"><label>\u898B\u7A4D\u66F8\u30FB\u4ED5\u69D8\u66F8\u306EPDF\u3084\u5199\u771F\uFF08\u3044\u304F\u3064\u3067\u3082\uFF09</label><input type="file" id="eaFile" accept="application/pdf,image/*" multiple></div>
        <div class="row"><label>PDF\u306E\u30DA\u30FC\u30B8\uFF08\u4F8B\uFF1A1-12, 20\u3002\u7A7A\u306A\u3089\u305C\u3093\u3076\u30FB${MAX_PAGES}\u30DA\u30FC\u30B8\u307E\u3067\uFF09</label><input id="eaPg" placeholder="\u7D04\u6B3E\u3084\u4F1A\u793E\u6848\u5185\u306E\u30DA\u30FC\u30B8\u306F\u5916\u3059\u3068\u5B89\u304F\u306A\u308A\u307E\u3059"></div>
        <div class="row"><label>\u307E\u305F\u306F\u6587\u3092\u8CBC\u308A\u4ED8\u3051</label><textarea id="eaTxt" rows="3" placeholder="\u898B\u7A4D\u66F8\u306E\u660E\u7D30\u3084\u4ED5\u69D8\u306E\u6587"></textarea></div>
        <p class="hint" id="eaInfo"></p>
      </div>
      <p class="hint"><b>\u6599\u91D1\u304C\u304B\u304B\u308A\u307E\u3059</b>\uFF1AAI\u306E\u6599\u91D1\u304C${per ? `1\u30DA\u30FC\u30B8 \u7D04${per}\u5186` : "\u30DA\u30FC\u30B8\u6570\u306B\u5FDC\u3058\u3066"}\u304B\u304B\u308A\u307E\u3059\uFF08${PAGES_PER_CALL}\u30DA\u30FC\u30B8\u305A\u3064\u8AAD\u307F\u307E\u3059\uFF09\u3002\u91D1\u984D\u306F\u898B\u7A4D\u66F8\u306B\u66F8\u3044\u3066\u3042\u308B\u6570\u5B57\u3060\u3051\u3092\u8AAD\u307F\u3001\u66F8\u3044\u3066\u3044\u306A\u3051\u308C\u3070\u7A7A\u306E\u307E\u307E\u306B\u3057\u307E\u3059\u3002</p>`,
        [["no", "\u3084\u3081\u308B", ""], ["go", "\u8AAD\u307F\u53D6\u308B", "pri"]],
        (a) => {
          if (a === "go") runRead(form);
        }
      );
      const form = {};
      const sync = () => Object.assign(form, { company: $2("#eaCo", m).value.trim(), label: $2("#eaLb", m).value.trim(), files: [...$2("#eaFile", m).files], pg: $2("#eaPg", m).value, text: $2("#eaTxt", m).value.trim() });
      const info = async () => {
        sync();
        let n = 0, names = [];
        try {
          for (const f of form.files) {
            if (/pdf$/i.test(f.type) || /\.pdf$/i.test(f.name)) {
              const { use, total } = await pdfPagesOf(f, form.pg);
              n += use.length;
              names.push(`${f.name}\uFF1A${use.length}\u30DA\u30FC\u30B8${total > use.length ? `\uFF08\u5168${total}\u30DA\u30FC\u30B8\u4E2D\uFF09` : ""}`);
            } else {
              n += 1;
              names.push(f.name);
            }
          }
        } catch {
          names.push("PDF\u3092\u958B\u3051\u307E\u305B\u3093\u3067\u3057\u305F");
        }
        if (form.text.length >= 20) n += Math.ceil(form.text.length / 12e3);
        const y = readYen(n);
        $2("#eaInfo", m).innerHTML = n ? `${esc2(names.join("\u3001"))}${names.length ? "<br>" : ""}\u8AAD\u3080\u306E\u306F <b>${n}\u30DA\u30FC\u30B8\u5206</b>\uFF08AI\u3092${Math.ceil(n / PAGES_PER_CALL)}\u56DE\uFF09${y ? `\u30FB\u6599\u91D1 <b>\u7D04${y}\u5186</b>` : ""}` : "";
      };
      ["#eaFile", "#eaPg", "#eaTxt"].forEach((s) => $2(s, m).addEventListener("change", info));
      $2("#eaPg", m).addEventListener("input", () => {
        clearTimeout(info.t);
        info.t = setTimeout(info, 500);
      });
      $$2("input,textarea", m).forEach((i) => i.addEventListener("input", sync));
      $$2("[data-act]", m).forEach((b) => b.addEventListener("pointerdown", sync, true));
      sync();
    }
    async function runRead(form) {
      var _a;
      if (!form.files.length && form.text.length < 20) return toast2("\u30D5\u30A1\u30A4\u30EB\u304B\u6587\u3092\u5165\u308C\u3066\u304F\u3060\u3055\u3044", "ng");
      busy2("\u898B\u7A4D\u66F8\u3092\u958B\u3044\u3066\u3044\u307E\u3059\u2026");
      try {
        const units = [];
        const srcs = [];
        for (let k = 0; k < form.files.length; k++) {
          const f = form.files[k];
          if (/pdf$/i.test(f.type) || /\.pdf$/i.test(f.name)) {
            const { doc, use } = await pdfPagesOf(f, form.pg);
            for (let j = 0; j < use.length; j++) {
              busyMsg2(`${f.name} \u306E\u30DA\u30FC\u30B8\u3092\u7528\u610F\u3057\u3066\u3044\u307E\u3059\u2026\uFF08${j + 1}/${use.length}\uFF09`);
              const r = await renderPdfPage(doc, use[j]);
              units.push({ img: r.img, text: r.text, page: use[j], file: f.name });
            }
            srcs.push({ kind: "pdf", name: f.name, pages: rangeTxt(use), file: f });
          } else {
            busyMsg2(`${f.name} \u3092\u7528\u610F\u3057\u3066\u3044\u307E\u3059\u2026`);
            units.push({ img: await imgToJpeg2(f, 1800, 0.85), text: "", page: null, file: f.name });
            srcs.push({ kind: "image", name: f.name, file: f });
          }
        }
        for (let i = 0; i < form.text.length; i += 12e3) units.push({ img: null, text: form.text.slice(i, i + 12e3), page: null, file: "\u8CBC\u308A\u4ED8\u3051\u305F\u6587" });
        if (form.text) srcs.push({ kind: "text", name: "\u8CBC\u308A\u4ED8\u3051\u305F\u6587" });
        if (units.length > MAX_PAGES + 4) throw new Error(`\u4E00\u5EA6\u306B\u8AAD\u3081\u308B\u306E\u306F${MAX_PAGES}\u30DA\u30FC\u30B8\u307E\u3067\u3067\u3059\u3002\u30DA\u30FC\u30B8\u3092\u6307\u5B9A\u3057\u3066\u5206\u3051\u3066\u304F\u3060\u3055\u3044`);
        const batches = [];
        for (let i = 0; i < units.length; i += PAGES_PER_CALL) batches.push(units.slice(i, i + PAGES_PER_CALL));
        const results = new Array(batches.length);
        let done = 0;
        const one = async (bi) => {
          const b = batches[bi];
          const pages = b.map((u) => u.page).filter(Boolean);
          const body = {
            action: "estimateRead",
            company: form.company,
            part: `\u5168${units.length}\u30DA\u30FC\u30B8\u5206\u306E\u3046\u3061${bi * PAGES_PER_CALL + 1}\u301C${bi * PAGES_PER_CALL + b.length}`,
            images: b.filter((u) => u.img).map((u) => u.img),
            pages: b.filter((u) => u.img).map((u) => u.page || 0),
            text: b.map((u) => u.text ? `\uFF3B${u.file}${u.page ? ` ${u.page}\u30DA\u30FC\u30B8` : ""}\uFF3D${u.text}` : "").filter(Boolean).join("\n")
          };
          for (let t = 0; t < 2; t++) {
            try {
              results[bi] = await callAI2(body);
              break;
            } catch (e) {
              if (t) results[bi] = { failed: true, err: e.message, label: `${b[0].file}${pages.length ? ` ${rangeTxt(pages)}\u30DA\u30FC\u30B8` : ""}` };
            }
          }
          done++;
          busyMsg2(`AI\u304C\u660E\u7D30\u3068\u4ED5\u69D8\u3092\u8AAD\u307F\u53D6\u3063\u3066\u3044\u307E\u3059\u2026\uFF08${done}/${batches.length}\uFF09`);
        };
        busyMsg2(`AI\u304C\u660E\u7D30\u3068\u4ED5\u69D8\u3092\u8AAD\u307F\u53D6\u3063\u3066\u3044\u307E\u3059\u2026\uFF080/${batches.length}\uFF09`);
        let next = 0;
        await Promise.all(Array.from({ length: Math.min(CONCURRENCY, batches.length) }, async () => {
          while (next < batches.length) await one(next++);
        }));
        const ok = results.filter((r) => r && !r.failed);
        if (!ok.length) throw new Error(((_a = results[0]) == null ? void 0 : _a.err) || "\u8AAD\u307F\u53D6\u308C\u307E\u305B\u3093\u3067\u3057\u305F");
        const merged = merge(ok);
        merged.failed = results.filter((r) => r == null ? void 0 : r.failed).map((r) => `${r.label}\uFF08${r.err}\uFF09`);
        const id = uid2();
        const saved = [];
        for (const s of srcs) {
          if (!s.file || s.file.size > 30 * 1024 * 1024) {
            saved.push({ kind: s.kind, name: s.name, pages: s.pages });
            continue;
          }
          busyMsg2("\u898B\u7A4D\u66F8\u3092\u4FDD\u5B58\u3057\u3066\u3044\u307E\u3059\u2026");
          const ext = (s.name.split(".").pop() || "bin").toLowerCase().replace(/[^a-z0-9]/g, "") || "bin";
          const path = `estimate/${id}/${saved.length}.${ext}`;
          const { error } = await X.sb().storage.from("house-builder").upload(path, s.file, { contentType: s.file.type || "application/octet-stream", upsert: false });
          saved.push({ kind: s.kind, name: s.name, pages: s.pages, ...error ? {} : { path } });
        }
        unbusy2();
        confirmFlow(id, form, merged, saved);
      } catch (e) {
        unbusy2();
        toast2("\u8AAD\u307F\u53D6\u308C\u307E\u305B\u3093\u3067\u3057\u305F\uFF1A" + (e.message || e), "ng");
      }
    }
    function merge(list) {
      var _a;
      const out = { company: "", title: "", date: "", totals: [], lines: [], specs: {}, excluded: [], notes: [], cost: 0, model: "" };
      const seen = /* @__PURE__ */ new Set();
      for (const r of list) {
        out.company || (out.company = r.company || "");
        out.title || (out.title = r.title || "");
        out.date || (out.date = r.date || "");
        out.model || (out.model = r.model || "");
        out.totals.push(...r.totals || []);
        for (const l of r.lines || []) {
          const k = `${l.g}|${norm(l.name)}|${l.amount}|${norm(l.spec)}`;
          if (seen.has(k)) continue;
          seen.add(k);
          out.lines.push(l);
        }
        for (const s of r.specs || []) {
          const key = ES_SPECS.find((k) => norm(k) === norm(s.key)) || s.key;
          const cur2 = out.specs[key];
          if (!cur2) out.specs[key] = s.value;
          else if (!norm(cur2).includes(norm(s.value))) out.specs[key] = `${cur2} / ${s.value}`;
        }
        for (const x of r.excluded || []) if (!out.excluded.some((y) => norm(y) === norm(x))) out.excluded.push(x);
        if (r.notes) out.notes.push(r.notes);
        out.cost += ((_a = r.cost) == null ? void 0 : _a.yen) || 0;
      }
      const tot = out.totals.filter((t) => /総額|総合計|合計|御?見積金額|お見積金額|請負金額|工事価格/.test(t.label) && !/小計|本体|付帯|別途/.test(t.label)).sort((a, b) => b.amount - a.amount)[0];
      out.total = tot ? tot.amount : null;
      out.total_tax = tot ? tot.tax || (/税込/.test(tot.label) ? "\u7A0E\u8FBC" : /税抜/.test(tot.label) ? "\u7A0E\u629C" : "\u4E0D\u660E") : "\u4E0D\u660E";
      return out;
    }
    function confirmFlow(id, form, r, src) {
      var _a;
      const m = modal2(
        "\u8AAD\u307F\u53D6\u3063\u305F\u898B\u7A4D\u3082\u308A",
        `
      <div class="form">
        <div class="row2"><div><label>\u4F1A\u793E</label><input id="ecCo" list="ecCoL" value="${esc2(form.company || r.company)}"><datalist id="ecCoL">${companies().map((c) => `<option value="${esc2(c)}">`).join("")}</datalist></div>
          <div><label>\u7248\u306E\u540D\u524D</label><input id="ecLb" value="${esc2(form.label || r.title)}"></div></div>
        <div class="row2"><div><label>\u898B\u7A4D\u306E\u65E5\u4ED8</label><input id="ecDt" type="date" value="${esc2(/^\d{4}-\d{2}-\d{2}$/.test(r.date) ? r.date : "")}"></div>
          <div><label>\u7DCF\u984D\uFF08\u5186\uFF09</label><input id="ecTt" inputmode="numeric" value="${esc2((_a = r.total) != null ? _a : "")}"></div></div>
      </div>
      <p>\u660E\u7D30 <b>${r.lines.length}\u884C</b>\u30FB\u4ED5\u69D8 <b>${Object.keys(r.specs).length}\u9805\u76EE</b>\u30FB\u5225\u9014 <b>${r.excluded.length}\u4EF6</b>\u3092\u8AAD\u307F\u53D6\u308A\u307E\u3057\u305F\u3002${r.cost ? `<span class="hint">\uFF08\u6599\u91D1 \u7D04${Math.round(r.cost)}\u5186\uFF09</span>` : ""}</p>
      ${r.totals.length ? `<p class="hint">\u898B\u7A4D\u66F8\u306B\u3042\u3063\u305F\u5408\u8A08\uFF1A${r.totals.slice(0, 6).map((t) => `${esc2(t.label)} ${esc2(yen(t.amount))}`).join("\u3001")}</p>` : `<p class="hint">\u7DCF\u984D\u304C\u898B\u3064\u304B\u308A\u307E\u305B\u3093\u3067\u3057\u305F\u3002\u308F\u304B\u308C\u3070\u5165\u308C\u3066\u304F\u3060\u3055\u3044\u3002</p>`}
      ${r.failed.length ? `<p class="hint" style="color:var(--ng)">\u8AAD\u3081\u306A\u304B\u3063\u305F\u6240\uFF1A${esc2(r.failed.join("\u3001"))}\u3002\u3042\u3068\u3067\u300C\u76F4\u3059\u300D\u3067\u8DB3\u305B\u307E\u3059\u3002</p>` : ""}
      ${r.notes.length ? `<p class="hint">${esc2(r.notes.join(" "))}</p>` : ""}`,
        [["no", "\u4FDD\u5B58\u3057\u306A\u3044", ""], ["go", "\u4FDD\u5B58\u3059\u308B", "pri"]],
        (a) => {
          if (a !== "go") {
            const paths = src.map((s) => s.path).filter(Boolean);
            if (paths.length) X.sb().storage.from("house-builder").remove(paths).catch(() => {
            });
            return;
          }
          const num = (v) => {
            v = String(v).replace(/[,，円\s]/g, "");
            return v === "" || !isFinite(+v) ? null : Math.round(+v);
          };
          const e = {
            id,
            kind: "est",
            company: vals.co,
            label: vals.lb,
            date: vals.dt || "",
            total: num(vals.tt),
            total_tax: r.total_tax || "\u4E0D\u660E",
            lines: r.lines,
            specs: r.specs,
            excluded: r.excluded,
            totals: r.totals,
            notes: [...r.notes, ...r.failed.length ? [`\u8AAD\u3081\u306A\u304B\u3063\u305F\u6240\uFF1A${r.failed.join("\u3001")}`] : []].join("\n"),
            src,
            cost: r.cost ? { yen: Math.round(r.cost * 10) / 10 } : null,
            model: r.model,
            saved: true,
            created: Date.now()
          };
          touch2(e);
          open = e.id;
          edit = false;
          mode = "list";
          render();
          top();
          toast2("\u4FDD\u5B58\u3057\u307E\u3057\u305F");
        }
      );
      const vals = {};
      const sync = () => Object.assign(vals, { co: $2("#ecCo", m).value.trim(), lb: $2("#ecLb", m).value.trim(), dt: $2("#ecDt", m).value, tt: $2("#ecTt", m).value });
      sync();
      $$2("input", m).forEach((i) => i.addEventListener("input", sync));
    }
    function renderCmp(box) {
      var _a, _b;
      const all = ests().sort(byWhen);
      const cos = [...new Set(all.map((e) => e.company || "\u4F1A\u793E\u540D\u306A\u3057"))];
      let body = "";
      if (cmpMode === "companies") {
        if (!pick || !pick.every((id) => ET()[id])) pick = cos.map((c) => {
          var _a2;
          return (_a2 = all.filter((e) => (e.company || "\u4F1A\u793E\u540D\u306A\u3057") === c).slice(-1)[0]) == null ? void 0 : _a2.id;
        }).filter(Boolean).slice(0, 5);
        const list = pick.map((id) => ET()[id]).filter(Boolean).sort(byWhen);
        body = `<div class="card"><h3>\u304F\u3089\u3079\u308B\u898B\u7A4D\u3082\u308A<small class="hint">\uFF085\u3064\u307E\u3067\uFF09</small></h3><div class="mtpick">${all.map((e) => `<label><input type="checkbox" data-epk="${esc2(e.id)}" ${pick.includes(e.id) ? "checked" : ""}><span><b>${esc2(e.company || "\u4F1A\u793E\u540D\u306A\u3057")}</b><small>${esc2(e.label || "")}${e.label && when(e) ? "\u30FB" : ""}${esc2(fdate2(when(e)))}${e.total != null ? `\u30FB${esc2(man(e.total))}` : ""}</small></span></label>`).join("")}</div></div>
        ${list.length >= 2 ? cmpTable(list) + aiCard("companies", list) : `<div class="card"><p class="hint" style="margin:0">2\u3064\u4EE5\u4E0A\u9078\u3076\u3068\u4E26\u3079\u3066\u6BD4\u3079\u307E\u3059\u3002</p></div>`}`;
      } else {
        const vc = cos.includes(verCo) ? verCo : cos.find((c) => all.filter((e) => (e.company || "\u4F1A\u793E\u540D\u306A\u3057") === c).length >= 2) || cos[0];
        verCo = vc;
        const vs = all.filter((e) => (e.company || "\u4F1A\u793E\u540D\u306A\u3057") === vc);
        if (!vs.some((e) => e.id === verA) || !vs.some((e) => e.id === verB) || verA === verB) {
          verA = ((_a = vs[vs.length - 2]) == null ? void 0 : _a.id) || "";
          verB = ((_b = vs[vs.length - 1]) == null ? void 0 : _b.id) || "";
        }
        const a = ET()[verA], b = ET()[verB];
        const opt = (sel2) => vs.map((e) => `<option value="${esc2(e.id)}" ${e.id === sel2 ? "selected" : ""}>${esc2(e.label || "\uFF08\u7248\u306E\u540D\u524D\u306A\u3057\uFF09")}${when(e) ? `\uFF08${esc2(fdate2(when(e)))}\uFF09` : ""}</option>`).join("");
        body = `<div class="card form"><div class="row"><label>\u4F1A\u793E</label><select id="evCo">${cos.map((c) => `<option ${c === vc ? "selected" : ""}>${esc2(c)}</option>`).join("")}</select></div>
        ${vs.length >= 2 ? `<div class="row2"><div><label>\u524D\u306E\u7248</label><select id="evA">${opt(verA)}</select></div><div><label>\u3042\u3068\u306E\u7248</label><select id="evB">${opt(verB)}</select></div></div>` : `<p class="hint">\u3053\u306E\u4F1A\u793E\u306E\u898B\u7A4D\u3082\u308A\u306F1\u3064\u3060\u3051\u3067\u3059\u3002\u5909\u66F4\u5F8C\u306E\u898B\u7A4D\u3082\u308A\u3092\u8AAD\u307F\u53D6\u308B\u3068\u3001\u3053\u3053\u3067\u5DEE\u5206\u304C\u898B\u3089\u308C\u307E\u3059\u3002</p>`}</div>
        ${a && b && a.id !== b.id ? verDiff(a, b) + aiCard("versions", [a, b]) : ""}`;
      }
      box.innerHTML = `
      <div class="btns" style="margin:0 0 10px"><button class="btn" id="esBack">\u2039 \u898B\u7A4D\u3082\u308A</button></div>
      <h1 class="pg">\u304F\u3089\u3079\u308B</h1>
      <div class="subseg" style="margin:0 0 12px"><div class="seg"><button data-cm="companies" class="${cmpMode === "companies" ? "on" : ""}">\u4F1A\u793E\u3069\u3046\u3057</button><button data-cm="versions" class="${cmpMode === "versions" ? "on" : ""}">\u7248\u3069\u3046\u3057\uFF08\u5909\u66F4\u306E\u305F\u3073\uFF09</button></div></div>
      ${body}`;
      $2("#esBack").onclick = () => {
        mode = "list";
        render();
        top();
      };
      $$2("[data-cm]", box).forEach((b) => b.onclick = () => {
        cmpMode = b.dataset.cm;
        render();
      });
      $$2("[data-epk]", box).forEach((c) => c.onchange = () => {
        const id = c.dataset.epk;
        pick = pick.filter((x) => x !== id);
        if (c.checked) pick.push(id);
        if (pick.length > 5) {
          pick.shift();
        }
        render();
      });
      const dt = $2("#esDiff", box);
      if (dt) dt.onchange = () => {
        diffOnly = dt.checked;
        render();
      };
      const co = $2("#evCo", box);
      if (co) co.onchange = () => {
        verCo = co.value;
        verA = verB = "";
        render();
      };
      const sa = $2("#evA", box);
      if (sa) sa.onchange = () => {
        verA = sa.value;
        render();
      };
      const sb2 = $2("#evB", box);
      if (sb2) sb2.onchange = () => {
        verB = sb2.value;
        render();
      };
      const go = $2("#esAi", box);
      if (go) go.onclick = () => runCmp(go.dataset.mode, go.dataset.ids.split(","));
      const cq = $2("#esCopyQ", box);
      if (cq) cq.onclick = () => copy(cq.dataset.txt);
      $$2("[data-eo]", box).forEach((b) => b.onclick = () => {
        open = b.dataset.eo;
        edit = false;
        render();
        top();
      });
    }
    function cmpTable(list) {
      const n = list.length;
      const totals = list.map((e) => e.total), have = totals.filter((t) => t != null), min = have.length ? Math.min(...have) : null;
      const specKeys = [...ES_SPECS];
      for (const e of list) for (const k of Object.keys(e.specs || {})) if (!specKeys.includes(k)) specKeys.push(k);
      const row = (h, vals, { html, diff = true, miss = false, cls = "" } = {}) => {
        const filled = vals.filter((v) => v !== "" && v != null);
        if (!filled.length) return "";
        const differ = diff && n > 1 && new Set(vals.map(norm)).size > 1;
        if (diffOnly && !differ && !cls) return "";
        return `<tr class="${cls}"><th>${esc2(h)}</th>${vals.map((v, i) => `<td class="${differ && v !== "" && v != null ? "df" : ""}${v === "" || v == null ? " nd" : ""}">${v === "" || v == null ? miss ? `<span class="tag sell">\u66F8\u3044\u3066\u3044\u306A\u3044</span>` : `<span class="hint">\u2014</span>` : html ? html(v, i) : esc2(v)}</td>`).join("")}</tr>`;
      };
      const rows = [
        row("\u7DCF\u984D", totals, { html: (v, i) => `<b>${esc2(man(v))}</b>${n > 1 && have.length > 1 && v === min ? ` <span class="tag keep">\u3044\u3061\u3070\u3093\u5B89\u3044</span>` : ""}${min != null && v !== min ? `<small>${esc2(sgn(v - min))}</small>` : ""}${list[i].total_tax && list[i].total_tax !== "\u4E0D\u660E" ? `<small>${esc2(list[i].total_tax)}</small>` : ""}`, diff: false, cls: "tot" }),
        `<tr><th colspan="${n + 1}" class="esh">\u533A\u5206\u3054\u3068\u306E\u91D1\u984D</th></tr>`,
        ...ES_GROUPS.map((g) => row(g, list.map((e) => groupSum(e, g)), { html: (v) => esc2(man(v)), diff: false })),
        `<tr><th colspan="${n + 1}" class="esh">\u4ED5\u69D8\uFF08\u898B\u3048\u306B\u304F\u3044\u6240\u306E\u30B0\u30EC\u30FC\u30C9\uFF09</th></tr>`,
        ...specKeys.map((k) => row(k, list.map((e) => {
          var _a;
          return ((_a = e.specs) == null ? void 0 : _a[k]) || "";
        }), { miss: true })),
        `<tr><th colspan="${n + 1}" class="esh">\u5225\u9014\u30FB\u5165\u3063\u3066\u3044\u306A\u3044\u3082\u306E</th></tr>`,
        `<tr><th>\u66F8\u3044\u3066\u3042\u308B\u3082\u306E</th>${list.map((e) => `<td>${(e.excluded || []).length ? `<ul class="mtul">${e.excluded.map((x) => `<li>${esc2(x)}</li>`).join("")}</ul>` : `<span class="tag sell">\u66F8\u3044\u3066\u3044\u306A\u3044</span>`}</td>`).join("")}</tr>`
      ].join("");
      return `<div class="card eqcard">
      <label class="eqsw"><input type="checkbox" id="esDiff" ${diffOnly ? "checked" : ""}>\u9055\u3046\u3068\u3053\u308D\u3060\u3051\u8868\u793A</label>
      <div class="eqwrap"><table class="eqt"><thead><tr><th></th>${list.map((e) => `<th><button data-eo="${esc2(e.id)}"><b>${esc2(e.company || "\u4F1A\u793E\u540D\u306A\u3057")}</b><small>${esc2(e.label || "")}</small><small class="eqopen">\u304F\u308F\u3057\u304F \u203A</small></button></th>`).join("")}</tr></thead><tbody>${rows}</tbody></table></div>
      <p class="hint">\u9EC4\u8272\u306F\u307B\u304B\u306E\u898B\u7A4D\u3082\u308A\u3068\u9055\u3046\u6240\u3001<span class="tag sell">\u66F8\u3044\u3066\u3044\u306A\u3044</span>\u306F\u898B\u7A4D\u66F8\u306B\u66F8\u3044\u3066\u3044\u306A\u304B\u3063\u305F\u6240\u3067\u3059\u3002\u4F1A\u793E\u306B\u3088\u3063\u3066\u533A\u5206\u306E\u5206\u3051\u65B9\u304C\u9055\u3046\u306E\u3067\u3001\u533A\u5206\u3054\u3068\u306E\u91D1\u984D\u306F\u76EE\u5B89\u3067\u3059\u3002</p>
    </div>`;
    }
    function verDiff(a, b) {
      const key = (l) => norm(l.name);
      const used = /* @__PURE__ */ new Set();
      const pairs = [];
      for (const l of b.lines || []) {
        let j = (a.lines || []).findIndex((x, i) => !used.has(i) && x.g === l.g && key(x) === key(l));
        if (j < 0) j = (a.lines || []).findIndex((x, i) => !used.has(i) && key(x) === key(l));
        if (j >= 0) {
          used.add(j);
          pairs.push([a.lines[j], l]);
        } else pairs.push([null, l]);
      }
      (a.lines || []).forEach((x, i) => {
        if (!used.has(i)) pairs.push([x, null]);
      });
      const added = pairs.filter(([x, y]) => !x && y), removed = pairs.filter(([x, y]) => x && !y);
      const money = pairs.filter(([x, y]) => {
        var _a, _b;
        return x && y && ((_a = x.amount) != null ? _a : null) !== ((_b = y.amount) != null ? _b : null);
      });
      const spec = pairs.filter(([x, y]) => x && y && norm(x.spec) !== norm(y.spec) && (x.spec || y.spec));
      const specD = [.../* @__PURE__ */ new Set([...Object.keys(a.specs || {}), ...Object.keys(b.specs || {})])].filter((k) => {
        var _a, _b;
        return norm((_a = a.specs) == null ? void 0 : _a[k]) !== norm((_b = b.specs) == null ? void 0 : _b[k]);
      });
      const exAdd = (b.excluded || []).filter((x) => !(a.excluded || []).some((y) => norm(y) === norm(x)));
      const exGone = (a.excluded || []).filter((x) => !(b.excluded || []).some((y) => norm(y) === norm(x)));
      const d = a.total != null && b.total != null ? b.total - a.total : null;
      const amt = (l) => (l == null ? void 0 : l.amount) != null ? yen(l.amount) : "\u91D1\u984D\u306A\u3057";
      const li = (h, arr, f) => arr.length ? `<div class="card"><h3>${h}<small class="hint"> ${arr.length}</small></h3><table class="eqt one">${arr.map(f).join("")}</table></div>` : "";
      const gsum = ES_GROUPS.map((g) => [g, groupSum(a, g), groupSum(b, g)]).filter(([, x, y]) => x != null || y != null);
      return `
      <div class="card"><h3>\u7DCF\u984D</h3><p style="margin:0"><b style="font-size:18px">${esc2(man(a.total))} \u2192 ${esc2(man(b.total))}</b> ${d != null ? `<span class="tag ${d > 0 ? "toss" : d < 0 ? "keep" : ""}">${esc2(sgn(d))}</span>` : ""}</p>
        ${gsum.length ? `<table class="eqt one" style="margin-top:8px">${gsum.map(([g, x, y]) => `<tr><th>${esc2(g)}</th><td>${esc2(man(x))} \u2192 ${esc2(man(y))}${x != null && y != null && x !== y ? ` <small>${esc2(sgn(y - x))}</small>` : ""}</td></tr>`).join("")}</table>` : ""}</div>
      ${li("\u91D1\u984D\u304C\u5909\u308F\u3063\u305F", money, ([x, y]) => `<tr><th>${esc2(y.name)}<small>${esc2(y.g)}</small></th><td>${esc2(amt(x))} \u2192 <b>${esc2(amt(y))}</b>${x.amount != null && y.amount != null ? `<small>${esc2(sgn(y.amount - x.amount))}</small>` : ""}</td></tr>`)}
      ${li("\u5897\u3048\u305F\u9805\u76EE", added, ([, y]) => `<tr><th>${esc2(y.name)}<small>${esc2(y.g)}${y.spec ? `\u30FB${esc2(y.spec)}` : ""}</small></th><td>${esc2(amt(y))}${y.note ? `<small>${esc2(y.note)}</small>` : ""}</td></tr>`)}
      ${li("\u306A\u304F\u306A\u3063\u305F\u9805\u76EE", removed, ([x]) => `<tr><th>${esc2(x.name)}<small>${esc2(x.g)}${x.spec ? `\u30FB${esc2(x.spec)}` : ""}</small></th><td>${esc2(amt(x))}</td></tr>`)}
      ${li("\u4ED5\u69D8\u304C\u5909\u308F\u3063\u305F\u660E\u7D30", spec, ([x, y]) => `<tr><th>${esc2(y.name)}</th><td>${esc2(x.spec || "\uFF08\u306A\u3057\uFF09")} \u2192 <b>${esc2(y.spec || "\uFF08\u306A\u3057\uFF09")}</b></td></tr>`)}
      ${li("\u4ED5\u69D8\uFF08\u30B0\u30EC\u30FC\u30C9\uFF09\u306E\u5909\u5316", specD, (k) => {
        var _a, _b;
        return `<tr><th>${esc2(k)}</th><td>${esc2(((_a = a.specs) == null ? void 0 : _a[k]) || "\u66F8\u3044\u3066\u3044\u306A\u3044")} \u2192 <b>${esc2(((_b = b.specs) == null ? void 0 : _b[k]) || "\u66F8\u3044\u3066\u3044\u306A\u3044")}</b></td></tr>`;
      })}
      ${exAdd.length || exGone.length ? `<div class="card"><h3>\u5225\u9014\u30FB\u5165\u3063\u3066\u3044\u306A\u3044\u3082\u306E</h3>${exAdd.length ? `<p style="margin:0 0 4px"><b>\u65B0\u3057\u304F\u5225\u9014\u306B\u306A\u3063\u305F</b></p><ul class="mtul">${exAdd.map((x) => `<li>${esc2(x)}</li>`).join("")}</ul>` : ""}${exGone.length ? `<p style="margin:6px 0 4px"><b>\u5225\u9014\u3067\u306F\u306A\u304F\u306A\u3063\u305F</b></p><ul class="mtul">${exGone.map((x) => `<li>${esc2(x)}</li>`).join("")}</ul>` : ""}</div>` : ""}
      ${!money.length && !added.length && !removed.length && !spec.length && !specD.length && !exAdd.length && !exGone.length ? `<div class="card"><p class="hint" style="margin:0">\u660E\u7D30\u3068\u4ED5\u69D8\u306B\u9055\u3044\u306F\u898B\u3064\u304B\u308A\u307E\u305B\u3093\u3067\u3057\u305F\u3002</p></div>` : `<p class="hint">\u9805\u76EE\u540D\u304C\u540C\u3058\u3082\u306E\u3069\u3046\u3057\u3092\u3064\u306A\u3044\u3067\u3044\u307E\u3059\u3002\u540D\u524D\u304C\u5909\u308F\u3063\u305F\u9805\u76EE\u306F\u300C\u306A\u304F\u306A\u3063\u305F\u300D\u3068\u300C\u5897\u3048\u305F\u300D\u306E\u4E21\u65B9\u306B\u51FA\u307E\u3059\u3002</p>`}`;
    }
    const cmpId = (m, list) => `cmp_${m}_${list.map((e) => e.id).sort().join("_")}`.slice(0, 200);
    function aiCard(m, list) {
      var _a, _b;
      const c = ET()[cmpId(m, list)];
      const stale = c && list.some((e) => (e.updated || 0) > (c.at || 0));
      const y = cmpYen(list);
      if (!PRICE && X.session()) loadPrice().then(() => {
        const b = $2("#esAi");
        if (b && cmpYen(list)) b.textContent = `${c ? "\u3082\u3046\u4E00\u5EA6\u307E\u3068\u3081\u308B" : "AI\u3067\u9055\u3044\u3068\u805E\u304F\u3053\u3068\u3092\u307E\u3068\u3081\u308B"}\uFF08\u7D04${cmpYen(list)}\u5186\uFF09`;
      });
      const btn = `<button class="btn ${c ? "" : "pri"}" id="esAi" data-mode="${m}" data-ids="${esc2(list.map((e) => e.id).join(","))}">${c ? "\u3082\u3046\u4E00\u5EA6\u307E\u3068\u3081\u308B" : "AI\u3067\u9055\u3044\u3068\u805E\u304F\u3053\u3068\u3092\u307E\u3068\u3081\u308B"}${y ? `\uFF08\u7D04${y}\u5186\uFF09` : ""}</button>`;
      if (!c) return `<div class="card"><h3>AI\u306E\u307E\u3068\u3081</h3><p class="hint">${m === "versions" ? "\u524D\u306E\u7248\u304B\u3089\u5909\u308F\u3063\u305F\u6240\u3092\u4E2D\u8EAB\u3067\u898B\u3066\u3001\u983C\u3093\u3067\u3044\u306A\u3044\u306E\u306B\u6E1B\u3063\u305F\u30FB\u30B0\u30EC\u30FC\u30C9\u304C\u4E0B\u304C\u3063\u305F\u3088\u3046\u306B\u898B\u3048\u308B\u6240\u3001\u65B0\u3057\u304F\u5225\u9014\u306B\u306A\u3063\u305F\u9805\u76EE\u3001" : "\u4F1A\u793E\u306B\u3088\u3063\u3066\u540D\u524D\u3084\u5206\u3051\u65B9\u304C\u9055\u3046\u9805\u76EE\u3092\u4E2D\u8EAB\u3067\u305D\u308D\u3048\u3066\u3001\u30B0\u30EC\u30FC\u30C9\u306E\u9055\u3044\u30FB\u629C\u3051\u3066\u3044\u308B\u9805\u76EE\u30FB"}\u6253\u3061\u5408\u308F\u305B\u3067\u805E\u304F\u3053\u3068\u3092\u307E\u3068\u3081\u307E\u3059\u3002\u62BC\u3059\u3068AI\u306E\u6599\u91D1\u304C\u304B\u304B\u308A\u307E\u3059\u3002</p><div class="btns">${btn}</div></div>`;
      const r = c.result || {};
      const L = (i) => {
        var _a2;
        const e = list[i - 1] || ET()[(_a2 = c.ids) == null ? void 0 : _a2[i - 1]];
        return e ? e.company || "\u4F1A\u793E\u540D\u306A\u3057" : `\u898B\u7A4D\u3082\u308A${i}`;
      };
      const qs = r.questions || [];
      const byCo = {};
      for (const q of qs) (byCo[_a = L(q.est)] || (byCo[_a] = [])).push(q);
      const qtxt = Object.entries(byCo).map(([co, arr]) => `\u3010${co}\u306B\u805E\u304F\u3053\u3068\u3011
${arr.map((q, i) => `${i + 1}. ${q.q}`).join("\n")}`).join("\n\n");
      return `<div class="card"><h3>AI\u306E\u307E\u3068\u3081${stale ? ` <span class="tag sell">\u898B\u7A4D\u3082\u308A\u3092\u76F4\u3057\u305F\u306E\u3067\u53E4\u3044\u307E\u3068\u3081</span>` : ""}</h3>
        ${r.summary ? `<p style="white-space:pre-wrap">${esc2(r.summary)}</p>` : ""}
        <p class="hint">${esc2(new Date(c.at).toLocaleString("ja-JP", { month: "numeric", day: "numeric", hour: "2-digit", minute: "2-digit" }))}${((_b = c.cost) == null ? void 0 : _b.yen) ? `\u30FB\u6599\u91D1 \u7D04${Math.round(c.cost.yen)}\u5186` : ""}\u30FBAI\u306E\u307E\u3068\u3081\u306A\u306E\u3067\u3001\u6C7A\u3081\u308B\u524D\u306B\u898B\u7A4D\u66F8\u3068\u62C5\u5F53\u306E\u65B9\u306E\u8A71\u3067\u78BA\u304B\u3081\u3066\u304F\u3060\u3055\u3044\u3002</p><div class="btns">${btn}</div></div>
      ${(r.changes || []).length ? `<div class="card"><h3>\u5909\u308F\u3063\u305F\u6240\uFF08AI\uFF09</h3><table class="eqt one">${r.changes.map((x) => `<tr><th>${esc2(x.item)}<small>${esc2(x.kind)}</small></th><td>${esc2(x.before || "\u2014")} \u2192 <b>${esc2(x.after || "\u2014")}</b>${x.note ? `<small>${esc2(x.note)}</small>` : ""}</td></tr>`).join("")}</table></div>` : ""}
      ${(r.grades || []).length ? `<div class="card"><h3>\u30B0\u30EC\u30FC\u30C9\u30FB\u4ED5\u69D8\u306E\u9055\u3044</h3>${r.grades.map((g) => `<div class="esg"><b>${esc2(g.topic)}</b> <span class="tag ${g.level === "\u5927" ? "toss" : g.level === "\u4E2D" ? "sell" : ""}">\u5F71\u97FF${esc2(g.level || "")}</span>${(g.values || []).length ? `<ul class="mtul">${g.values.map((v, i) => `<li><small class="hint">${esc2(L(i + 1))}\uFF1A</small>${esc2(v)}</li>`).join("")}</ul>` : ""}<p class="hint" style="margin:2px 0 0">${esc2(g.note || "")}</p></div>`).join("")}</div>` : ""}
      ${(r.missing || []).length ? `<div class="card"><h3>\u629C\u3051\u3066\u3044\u308B\u30FB\u5225\u9014\u306E\u9805\u76EE</h3><table class="eqt one">${r.missing.map((x) => `<tr><th>${esc2(x.item)}<small>${esc2(L(x.est))}</small></th><td>${esc2(x.why)}</td></tr>`).join("")}</table></div>` : ""}
      ${qs.length ? `<div class="card"><h3>\u6253\u3061\u5408\u308F\u305B\u3067\u805E\u304F\u3053\u3068</h3>${Object.entries(byCo).map(([co, arr]) => `<p style="margin:8px 0 4px"><b>${esc2(co)}</b></p><ol class="mtul">${arr.map((q) => `<li>${esc2(q.q)}<small class="hint" style="display:block">${esc2(q.why || "")}</small></li>`).join("")}</ol>`).join("")}
        <div class="btns"><button class="btn" id="esCopyQ" data-txt="${esc2(qtxt)}">\u805E\u304F\u3053\u3068\u3092\u30B3\u30D4\u30FC</button></div></div>` : ""}`;
    }
    async function runCmp(m, ids) {
      if (!X.session()) return toast2("\u307E\u3068\u3081\u308B\u306B\u306F\u30ED\u30B0\u30A4\u30F3\u304C\u5FC5\u8981\u3067\u3059\uFF08\u53F3\u4E0A\u306E\u2699\uFE0E\uFF09", "ng");
      if (!await ensureMember2()) return;
      const list = ids.map((id) => ET()[id]).filter(Boolean);
      if (list.length < 2) return;
      const y = cmpYen(list);
      modal2("AI\u3067\u307E\u3068\u3081\u307E\u3059\u304B\uFF1F", `<p>${list.map((e) => esc2(nm(e))).join(" \u3068 ")} \u3092\u6BD4\u3079\u3066\u3001\u9055\u3044\u30FB\u629C\u3051\u30FB\u805E\u304F\u3053\u3068\u3092\u307E\u3068\u3081\u307E\u3059\u3002</p><p class="hint">AI\u306E\u6599\u91D1\u304C${y ? `\u7D04${y}\u5186` : "\u5C11\u3057"}\u304B\u304B\u308A\u307E\u3059\u3002</p>`, [["no", "\u3084\u3081\u308B", ""], ["go", `\u307E\u3068\u3081\u308B${y ? `\uFF08\u7D04${y}\u5186\uFF09` : ""}`, "pri"]], async (a) => {
        if (a !== "go") return;
        busy2("AI\u304C\u898B\u7A4D\u3082\u308A\u3092\u898B\u6BD4\u3079\u3066\u3044\u307E\u3059\u2026\uFF081\u5206\u307B\u3069\uFF09");
        try {
          const slim = list.map((e) => ({ company: e.company, label: e.label, date: when(e), total: e.total, total_tax: e.total_tax, lines: e.lines, specs: e.specs, excluded: e.excluded, memo: e.memo }));
          const r = await callAI2({ action: "estimateCompare", mode: m, estimates: slim });
          const id = cmpId(m, list);
          touch2({ id, kind: "cmp", mode: m, ids: list.map((e) => e.id), at: Date.now(), result: { summary: r.summary, grades: r.grades, missing: r.missing, changes: r.changes, questions: r.questions }, model: r.model, cost: r.cost });
          unbusy2();
          render();
          toast2("\u307E\u3068\u3081\u307E\u3057\u305F");
        } catch (e) {
          unbusy2();
          toast2("\u307E\u3068\u3081\u3089\u308C\u307E\u305B\u3093\u3067\u3057\u305F\uFF1A" + (e.message || e), "ng");
        }
      });
    }
    return { render, pull };
  }

  // landcheck.js
  var LV = { ng: ["\u2715", "\u6C17\u3092\u3064\u3051\u308B"], warn: ["\u25B3", "\u78BA\u304B\u3081\u308B"], ok: ["\u25CB", "\u554F\u984C\u306A\u3055\u305D\u3046"], info: ["i", "\u53C2\u8003"], fail: ["?", "\u53D6\u308C\u306A\u304B\u3063\u305F"] };
  var LEAFLET = "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/";
  function initLandCheck(X) {
    const { $: $2, $$: $$2, esc: esc2, toast: toast2, busy: busy2, unbusy: unbusy2, modal: modal2 } = X;
    if (!document.getElementById("lcStyle")) {
      const s = document.createElement("style");
      s.id = "lcStyle";
      s.textContent = `.lc h3{margin:0 0 4px;font-size:16px}.lc .lch{display:flex;align-items:center;gap:8px;flex-wrap:wrap}.lc .lch .sub{flex:1}
.lc .lcs{display:flex;gap:6px;flex-wrap:wrap;margin:8px 0}.lc .lcs span{padding:4px 10px;border-radius:999px;font-size:12.5px;font-weight:700;background:#f1f1f5}
.lc .lcs .ng{background:var(--ng-bg);color:var(--ng)}.lc .lcs .warn{background:var(--warn-bg);color:#a46d00}
.lc h4{margin:14px 0 6px;font-size:13.5px;color:#55595f}.lc .ck{padding:9px 12px;margin-bottom:6px;align-items:flex-start}.lc .ck.ok,.lc .ck.info,.lc .ck.fail{background:#f6f6f9}
.lc .ck.fail .ic{background:#b0b3ba}.lc .ck .v{font-weight:600}.lc .ck p{font-size:12px}
.lc .lcl{display:flex;flex-wrap:wrap;gap:6px;margin-top:8px}.lc .lcl a{font-size:12.5px;padding:6px 10px;border-radius:999px;background:#f1f1f5;color:inherit;text-decoration:none}
.lc .ai-row{margin-top:10px}.lcmap{height:min(62dvh,460px);border-radius:16px;overflow:hidden;background:#e8e8ee}`;
      document.head.appendChild(s);
    }
    async function call(body) {
      const sb2 = X.sb();
      if (!sb2) throw new Error("\u901A\u4FE1\u306E\u6E96\u5099\u304C\u3067\u304D\u3066\u3044\u307E\u305B\u3093\u3002\u30CD\u30C3\u30C8\u306B\u3064\u306A\u304C\u3063\u3066\u3044\u308B\u304B\u78BA\u8A8D\u3057\u3066\u304F\u3060\u3055\u3044");
      const { data } = await sb2.auth.getSession();
      const ses = data.session;
      if (!ses) throw new Error("\u8ABF\u3079\u308B\u306B\u306F\u30ED\u30B0\u30A4\u30F3\u3057\u3066\u304F\u3060\u3055\u3044\uFF08\u53F3\u4E0A\u306E\u2699\uFE0E\uFF09");
      const C = window.MD_CONFIG || {};
      const r = await fetch(`${C.url}/functions/v1/house-builder-land`, { method: "POST", headers: { "Content-Type": "application/json", Authorization: `Bearer ${ses.access_token}`, apikey: C.key }, body: JSON.stringify(body) });
      const d = await r.json().catch(() => ({}));
      if (!r.ok) throw new Error(d.error || `\u30A8\u30E9\u30FC\uFF08${r.status}\uFF09`);
      return d;
    }
    const muni = (res, st) => {
      const t = (res == null ? void 0 : res.title) || st.address || "";
      const m = t.replace(/^(東京都|北海道|(?:京都|大阪)府|.{2,3}県)/, "").match(/^(.+?[市区町村])/);
      return m ? m[1] : "";
    };
    const g = (q) => `https://www.google.com/search?q=${encodeURIComponent(q)}`;
    function links(res, st) {
      const { lat, lon } = res, mu = muni(res, st);
      return [
        ["\u91CD\u306D\u308B\u30CF\u30B6\u30FC\u30C9\u30DE\u30C3\u30D7", `https://disaportal.gsi.go.jp/maps/?ll=${lat},${lon}&z=16&base=pale`],
        ["\u308F\u304C\u307E\u3061\u30CF\u30B6\u30FC\u30C9\u30DE\u30C3\u30D7\uFF08\u5E02\u533A\u753A\u6751\uFF09", "https://disaportal.gsi.go.jp/hazardmap/"],
        ["\u5730\u7406\u9662\u5730\u56F3\uFF08\u571F\u5730\u306E\u6210\u308A\u7ACB\u3061\uFF09", `https://maps.gsi.go.jp/#16/${lat}/${lon}/&base=pale&ls=pale%7Clandformclassification1&disp=11`],
        ["\u5730\u9707\u30CF\u30B6\u30FC\u30C9\uFF08J-SHIS\uFF09", "https://www.j-shis.bosai.go.jp/map/"],
        ["\u4E0D\u52D5\u7523\u60C5\u5831\u30E9\u30A4\u30D6\u30E9\u30EA", "https://www.reinfolib.mlit.go.jp/"],
        ...mu ? [[`${mu}\u306E\u90FD\u5E02\u8A08\u753B\uFF08\u7528\u9014\u5730\u57DF\uFF09`, g(`${mu} \u90FD\u5E02\u8A08\u753B\u60C5\u5831 \u7528\u9014\u5730\u57DF \u5730\u56F3`)], [`${mu}\u306E\u901A\u5B66\u533A\u57DF\uFF08\u5B66\u533A\uFF09`, g(`${mu} \u901A\u5B66\u533A\u57DF \u5C0F\u5B66\u6821`)], [`${mu}\u306E\u6DB2\u72B6\u5316\u30DE\u30C3\u30D7`, g(`${mu} \u6DB2\u72B6\u5316 \u30DE\u30C3\u30D7`)]] : []
      ];
    }
    function counts(res) {
      const c = { ng: 0, warn: 0, fail: 0 };
      for (const gr of res.groups || []) for (const it of gr.items) if (c[it.level] != null) c[it.level]++;
      return c;
    }
    function html(st) {
      const res = st.landCheck;
      const head = `<div class="lch"><h3>\u{1F5FA} \u571F\u5730\u307E\u308B\u3054\u3068\u30C1\u30A7\u30C3\u30AF</h3><span class="sub">${res ? `${esc2(res.title || res.address || "")}\u30FB${new Date(res.at).toLocaleDateString("ja-JP")} \u306B\u8ABF\u3079\u305F\u7D50\u679C` : "\u4F4F\u6240\u304B\u3089\u3001\u6C34\u5BB3\u30FB\u571F\u7802\u30FB\u5730\u76E4\u30FB\u5730\u9707\u30FB\u7528\u9014\u5730\u57DF\u30FB\u5B66\u533A\u30FB\u307E\u308F\u308A\u306E\u97F3\u30FB\u99C5\u3084\u5E97\u30921\u679A\u306B\u307E\u3068\u3081\u307E\u3059"}</span></div>`;
      const btns = `<div class="ai-row"><button class="btn pri" data-lc="addr">\u{1F4CD} ${res ? "\u3053\u306E\u4F4F\u6240\u3067\u8ABF\u3079\u76F4\u3059" : "\u4F4F\u6240\u3067\u8ABF\u3079\u308B"}</button><button class="btn" data-lc="map">\u{1F5FA} \u5730\u56F3\u3067\u5834\u6240\u3092\u9078\u3076</button>${res ? `<button class="btn" data-lc="fill">\u270D\uFE0F \u571F\u5730\u306E\u6B04\u306B\u5165\u308C\u308B</button><button class="btn" data-lc="copy">\u{1F4CB} \u5165\u5C45\u8005\u5411\u3051\u306B\u30B3\u30D4\u30FC</button>` : ""}</div>`;
      if (!res) return `<div class="card lc">${head}${btns}<p class="hint">\u4F4F\u6240\u306F\u4E0A\u306E\u300C\u6240\u5728\u5730\u30FB\u4F4F\u6240\u300D\u3092\u4F7F\u3044\u307E\u3059\u3002\u756A\u5730\u307E\u3067\u5165\u308C\u308B\u3068\u6B63\u78BA\u306B\u306A\u308A\u307E\u3059\u3002</p></div>`;
      const c = counts(res);
      const sum = `<div class="lcs">${c.ng ? `<span class="ng">\u2715 \u6C17\u3092\u3064\u3051\u308B ${c.ng}</span>` : ""}${c.warn ? `<span class="warn">\u25B3 \u78BA\u304B\u3081\u308B ${c.warn}</span>` : ""}${c.fail ? `<span>? \u53D6\u308C\u306A\u304B\u3063\u305F ${c.fail}</span>` : ""}${!c.ng && !c.warn ? `<span>\u5927\u304D\u306A\u6CE8\u610F\u70B9\u306F\u898B\u3064\u304B\u308A\u307E\u305B\u3093\u3067\u3057\u305F</span>` : ""}</div>`;
      const groups = (res.groups || []).map((gr) => `<h4>${esc2(gr.title)}</h4>${gr.items.map((it) => {
        var _a;
        return `<div class="ck ${it.level}"><span class="ic">${((_a = LV[it.level]) == null ? void 0 : _a[0]) || "i"}</span><div><b>${esc2(it.label)}</b><p><span class="v">${esc2(it.value)}</span>${it.note ? `\u3000${esc2(it.note)}` : ""}</p></div></div>`;
      }).join("")}`).join("");
      const keyNote = res.reinfolib ? "" : `<div class="ck info"><span class="ic">i</span><div><b>\u7528\u9014\u5730\u57DF\u30FB\u5B66\u533A\u30FB\u76DB\u571F\u306A\u3069\u306F\u3001\u307E\u3060\u53D6\u308C\u307E\u305B\u3093</b><p>\u56FD\u4EA4\u7701\u306E\u300C\u4E0D\u52D5\u7523\u60C5\u5831\u30E9\u30A4\u30D6\u30E9\u30EA\u300D\u306EAPI\u30AD\u30FC\uFF08\u7121\u6599\u30FB\u5229\u7528\u7533\u8ACB\u304C\u5FC5\u8981\uFF09\u3092\u5165\u308C\u308B\u3068\u3001\u3053\u3053\u306B\u51FA\u308B\u3088\u3046\u306B\u306A\u308A\u307E\u3059\u3002\u305D\u308C\u307E\u3067\u306F\u4E0B\u306E\u30EA\u30F3\u30AF\u306E\u5E02\u533A\u753A\u6751\u306E\u30DA\u30FC\u30B8\u3067\u78BA\u304B\u3081\u3066\u304F\u3060\u3055\u3044\u3002</p></div></div>`;
      return `<div class="card lc">${head}${sum}${btns}${groups}${keyNote}
      <h4>\u516C\u5F0F\u306E\u5730\u56F3\u30FB\u30DA\u30FC\u30B8\u3067\u78BA\u304B\u3081\u308B</h4><div class="lcl">${links(res, st).map(([n, u]) => `<a href="${esc2(u)}" target="_blank" rel="noopener">${esc2(n)} \u2197</a>`).join("")}</div>
      <p class="hint">\u30C7\u30FC\u30BF\uFF1A\u56FD\u571F\u5730\u7406\u9662\uFF08\u91CD\u306D\u308B\u30CF\u30B6\u30FC\u30C9\u30DE\u30C3\u30D7\u30FB\u6A19\u9AD8\u30FB\u4F4F\u6240\u691C\u7D22\uFF09\u3001\u9632\u707D\u79D1\u7814 J-SHIS\u3001${res.reinfolib ? "\u56FD\u4EA4\u7701 \u4E0D\u52D5\u7523\u60C5\u5831\u30E9\u30A4\u30D6\u30E9\u30EA\u3001" : ""}\xA9 OpenStreetMap contributors\u3002\u30CF\u30B6\u30FC\u30C9\u306F\u516C\u958B\u5730\u56F3\u306E\u8272\u3092\u305D\u306E\u5730\u70B9\u3067\u8AAD\u3093\u3060\u3082\u306E\u3067\u3001\u5883\u76EE\u306F\u5C11\u3057\u305A\u308C\u308B\u3053\u3068\u304C\u3042\u308A\u307E\u3059\u3002\u6700\u5F8C\u306F\u5E02\u533A\u753A\u6751\u30FB\u4E0D\u52D5\u7523\u4F1A\u793E\u30FB\u30CF\u30A6\u30B9\u30E1\u30FC\u30AB\u30FC\u306B\u78BA\u304B\u3081\u3066\u304F\u3060\u3055\u3044\u3002</p></div>`;
    }
    async function run(st, body, rerender) {
      busy2("\u571F\u5730\u306E\u30C7\u30FC\u30BF\u3092\u96C6\u3081\u3066\u3044\u307E\u3059\u2026\uFF0820\u79D2\u307B\u3069\uFF09");
      try {
        const res = await call({ action: "landCheck", ...body });
        unbusy2();
        st.landCheck = { ...res, address: body.address || st.address || "" };
        if (!st.address && res.title) st.address = res.title;
        X.touch();
        rerender();
        if (res.candidates > 1 && body.address) toast2("\u540C\u3058\u540D\u524D\u306E\u5834\u6240\u304C\u3044\u304F\u3064\u304B\u3042\u308A\u307E\u3057\u305F\u3002\u9055\u3063\u3066\u3044\u305F\u3089\u300C\u5730\u56F3\u3067\u5834\u6240\u3092\u9078\u3076\u300D\u3067\u76F4\u3057\u3066\u304F\u3060\u3055\u3044");
      } catch (e) {
        unbusy2();
        toast2(e.message, "ng");
      }
    }
    function loadLeaflet() {
      if (window.L) return Promise.resolve(window.L);
      return new Promise((ok, ng) => {
        const css = document.createElement("link");
        css.rel = "stylesheet";
        css.href = LEAFLET + "leaflet.min.css";
        document.head.appendChild(css);
        const s = document.createElement("script");
        s.src = LEAFLET + "leaflet.min.js";
        s.crossOrigin = "anonymous";
        s.onload = () => ok(window.L);
        s.onerror = () => ng(new Error("\u5730\u56F3\u3092\u8AAD\u307F\u8FBC\u3081\u307E\u305B\u3093\u3067\u3057\u305F"));
        document.head.appendChild(s);
      });
    }
    async function pickOnMap(st, rerender) {
      let L;
      try {
        L = await loadLeaflet();
      } catch (e) {
        return toast2(e.message, "ng");
      }
      const m = modal2("\u5730\u56F3\u3067\u5834\u6240\u3092\u9078\u3076", `<p class="hint" style="margin-top:0">\u571F\u5730\u306E\u5834\u6240\u3092\u30BF\u30C3\u30D7\u3059\u308B\u3068\u3001\u30D4\u30F3\u304C\u52D5\u304D\u307E\u3059\u3002</p><div class="lcmap" id="lcMap"></div>`, [["cancel", "\u3084\u3081\u308B", ""], ["go", "\u3053\u3053\u3067\u8ABF\u3079\u308B", "pri"]], (a) => {
        if (a === "go" && pos) run(st, { lat: pos.lat, lon: pos.lng }, rerender);
      });
      const c = st.landCheck;
      let pos = c ? L.latLng(c.lat, c.lon) : null;
      const map = L.map($2("#lcMap", m), { zoomControl: true, attributionControl: true }).setView(pos || [35.68, 139.76], pos ? 17 : 10);
      L.tileLayer("https://cyberjapandata.gsi.go.jp/xyz/std/{z}/{x}/{y}.png", { maxZoom: 18, attribution: '<a href="https://maps.gsi.go.jp/development/ichiran.html" target="_blank">\u5730\u7406\u9662\u30BF\u30A4\u30EB</a>' }).addTo(map);
      let mk = pos ? L.marker(pos).addTo(map) : null;
      map.on("click", (e) => {
        pos = e.latlng;
        if (mk) mk.setLatLng(pos);
        else mk = L.marker(pos).addTo(map);
      });
      setTimeout(() => map.invalidateSize(), 200);
    }
    function fill(st, rerender) {
      const res = st.landCheck;
      if (!res) return;
      const all = (res.groups || []).flatMap((gr) => gr.items);
      const hz = all.filter((it) => /^(flood|naisui|takashio|tsunami|doseki|kyukei|jisuberi|hanran|kagan)$/.test(it.key) && (it.level === "ng" || it.level === "warn")).map((it) => `${it.label.replace(/（.*$/, "")} ${it.value}`);
      const done = [];
      const hzText = hz.length ? hz.join("\u3001") : all.some((it) => it.level === "fail" && /^(flood|tsunami|doseki)$/.test(it.key)) ? "" : "\u6D2A\u6C34\u30FB\u571F\u7802\u30FB\u6D25\u6CE2\u306E\u533A\u57DF\u5916\uFF08\u91CD\u306D\u308B\u30CF\u30B6\u30FC\u30C9\u30DE\u30C3\u30D7\uFF09";
      if (hzText) {
        st.hazard = hzText;
        done.push("\u30CF\u30B6\u30FC\u30C9");
      }
      const f = res.fill || {};
      if (f.zone && X.ZONES && X.ZONES[f.zone] !== void 0) {
        st.zone = f.zone;
        done.push("\u7528\u9014\u5730\u57DF");
      }
      if (f.kenpei) {
        st.kenpei = +f.kenpei;
        done.push("\u5EFA\u853D\u7387");
      }
      if (f.youseki) {
        st.youseki = +f.youseki;
        done.push("\u5BB9\u7A4D\u7387");
      }
      if (!done.length) return toast2("\u5165\u308C\u3089\u308C\u308B\u5024\u304C\u3042\u308A\u307E\u305B\u3093\u3067\u3057\u305F");
      X.changed();
      rerender();
      toast2(`${done.join("\u30FB")}\u3092\u571F\u5730\u306E\u6B04\u306B\u5165\u308C\u307E\u3057\u305F`);
    }
    async function copyTenant(st) {
      const res = st.landCheck;
      if (!res) return;
      const all = Object.fromEntries((res.groups || []).flatMap((gr) => gr.items).map((it) => [it.key, it]));
      const ok = (k) => all[k] && all[k].level !== "fail";
      const lines2 = [];
      if (ok("station")) lines2.push(`\u6700\u5BC4\u308A\u99C5\uFF1A${all.station.value}`);
      for (const k of ["shop", "med", "kids", "park"]) if (ok(k)) lines2.push(`${all[k].label.replace(/（.*$/, "")}\uFF1A${all[k].value}`);
      if (ok("es") || ok("js")) lines2.push(`\u5B66\u533A\uFF1A${[ok("es") && all.es.value, ok("js") && all.js.value].filter(Boolean).join("\u30FB")}`);
      const hz = ["flood", "naisui", "takashio", "tsunami", "doseki", "kyukei", "jisuberi"].filter((k) => all[k] && all[k].level !== "fail");
      if (hz.length) lines2.push(`\u30CF\u30B6\u30FC\u30C9\u30DE\u30C3\u30D7\uFF1A${hz.map((k) => `${all[k].label.replace(/（.*$/, "")} ${all[k].value}`).join("\u3001")}`);
      const text = `\u3010\u5468\u8FBA\u306E\u60C5\u5831\u3011
${lines2.join("\n")}
\u203B\u5F92\u6B69\u5206\u6570\u30FB\u8DDD\u96E2\u306F\u5730\u56F3\u304B\u3089\u306E\u76EE\u5B89\u3067\u3059\u3002\u30CF\u30B6\u30FC\u30C9\u306F\u56FD\u571F\u5730\u7406\u9662\u300C\u91CD\u306D\u308B\u30CF\u30B6\u30FC\u30C9\u30DE\u30C3\u30D7\u300D\u3088\u308A\uFF08${new Date(res.at).toLocaleDateString("ja-JP")}\u6642\u70B9\uFF09\u3002`;
      try {
        await navigator.clipboard.writeText(text);
        toast2("\u5165\u5C45\u8005\u5411\u3051\u306E\u307E\u3068\u3081\u3092\u30B3\u30D4\u30FC\u3057\u307E\u3057\u305F");
      } catch {
        modal2("\u5165\u5C45\u8005\u5411\u3051\u306E\u307E\u3068\u3081", `<textarea style="width:100%;height:240px">${esc2(text)}</textarea>`);
      }
    }
    return {
      html,
      bind(m, st, rerender) {
        $$2("[data-lc]", m).forEach((b) => b.onclick = () => {
          const a = b.dataset.lc;
          if (a === "addr") {
            if (!st.address) return toast2("\u5148\u306B\u300C\u6240\u5728\u5730\u30FB\u4F4F\u6240\u300D\u3092\u5165\u308C\u3066\u304F\u3060\u3055\u3044", "ng");
            run(st, { address: st.address }, rerender);
          }
          if (a === "map") pickOnMap(st, rerender);
          if (a === "fill") fill(st, rerender);
          if (a === "copy") copyTenant(st);
        });
      },
      // AI の「注意点を聞く」に渡す短いまとめ
      brief(res) {
        if (!res) return null;
        return (res.groups || []).flatMap((gr) => gr.items.filter((it) => it.level !== "fail").map((it) => `${gr.title}\uFF5C${it.label}\uFF1A${it.value}`));
      }
    };
  }

  // board.js
  function initBoard(X) {
    const { $: $2, $$: $$2, esc: esc2, toast: toast2, busy: busy2, busyMsg: busyMsg2, unbusy: unbusy2, modal: modal2, ensureMember: ensureMember2, uid: uid2, saveDB: saveDB2 } = X;
    const STORE_MAX = 2400, STORE_Q = 0.92, AI_MAX = 1568, THUMB_MAX = 520;
    const DB2 = X.DB;
    DB2.board || (DB2.board = {});
    DB2.boardMeta || (DB2.boardMeta = {});
    const BT = () => DB2.board;
    let filter = "", open = null, show = false;
    const urls = {};
    async function callAI2(body) {
      const sb2 = X.sb();
      if (!sb2) throw new Error("\u901A\u4FE1\u306E\u6E96\u5099\u304C\u3067\u304D\u3066\u3044\u307E\u305B\u3093\u3002\u30CD\u30C3\u30C8\u306B\u3064\u306A\u304C\u3063\u3066\u3044\u308B\u304B\u78BA\u8A8D\u3057\u3066\u304F\u3060\u3055\u3044");
      const { data } = await sb2.auth.getSession();
      const ses = data.session;
      if (!ses) throw new Error("\u30ED\u30B0\u30A4\u30F3\u3057\u3066\u304F\u3060\u3055\u3044\uFF08\u53F3\u4E0A\u306E\u2699\uFE0E\uFF09");
      const C = window.MD_CONFIG || {};
      const r = await fetch(`${C.url}/functions/v1/house-builder-board`, { method: "POST", headers: { "Content-Type": "application/json", Authorization: `Bearer ${ses.access_token}`, apikey: C.key }, body: JSON.stringify(body) });
      const d = await r.json().catch(() => ({}));
      if (!r.ok) throw new Error(d.error || `\u30A8\u30E9\u30FC\uFF08${r.status}\uFF09`);
      return d;
    }
    const people = () => {
      const p = (DB2.owners || []).filter((x) => x && x !== "\u5171\u6709");
      return p.length ? p : ["\u81EA\u5206", "\u59BB"];
    };
    function touch2(p) {
      p.updated = Date.now();
      BT()[p.id] = p;
      saveDB2();
      push(p.id);
    }
    async function push(id) {
      const sb2 = X.sb(), ses = X.session();
      if (!sb2 || !ses || !X.member()) return;
      const isMeta = id === "meta_summary";
      const p = isMeta ? DB2.boardMeta : BT()[id];
      const row = p ? { id, user_id: ses.user.id, data: p, deleted: false, updated_at: new Date(p.updated || Date.now()).toISOString() } : { id, user_id: ses.user.id, data: {}, deleted: true, updated_at: (/* @__PURE__ */ new Date()).toISOString() };
      const { error } = await sb2.from("hb_board").upsert(row);
      if (error) {
        console.warn(error);
        X.setSync("\u90E8\u5C4B\u30DC\u30FC\u30C9\u3092\u4FDD\u5B58\u3067\u304D\u307E\u305B\u3093\u3067\u3057\u305F");
      }
    }
    async function pull() {
      const sb2 = X.sb();
      if (!sb2 || !X.session() || !X.member()) return;
      const { data, error } = await sb2.from("hb_board").select("id,data,updated_at,deleted");
      if (error) return console.warn(error);
      const remote = /* @__PURE__ */ new Set();
      for (const r of data || []) {
        if (r.id === "meta_summary") {
          if (!r.deleted && (DB2.boardMeta.updated || 0) < Date.parse(r.updated_at)) DB2.boardMeta = r.data || {};
          continue;
        }
        remote.add(r.id);
        if (r.deleted) {
          delete BT()[r.id];
          continue;
        }
        const l = BT()[r.id];
        if (!l || (l.updated || 0) < Date.parse(r.updated_at)) BT()[r.id] = r.data;
      }
      for (const id of Object.keys(BT())) if (!remote.has(id)) push(id);
      saveDB2();
      if (X.view() === "board") render();
    }
    function loadImg(blob) {
      return new Promise((res, rej) => {
        const u = URL.createObjectURL(blob);
        const im = new Image();
        im.onload = () => res({ im, u });
        im.onerror = () => {
          URL.revokeObjectURL(u);
          rej(new Error("\u753B\u50CF\u3068\u3057\u3066\u8AAD\u3081\u307E\u305B\u3093\u3067\u3057\u305F"));
        };
        im.src = u;
      });
    }
    function draw(im, max, q) {
      const w = im.naturalWidth, h = im.naturalHeight, s = Math.min(1, max / Math.max(w, h));
      const c = document.createElement("canvas");
      c.width = Math.round(w * s);
      c.height = Math.round(h * s);
      const g = c.getContext("2d");
      g.fillStyle = "#fff";
      g.fillRect(0, 0, c.width, c.height);
      g.imageSmoothingEnabled = true;
      g.imageSmoothingQuality = "high";
      g.drawImage(im, 0, 0, c.width, c.height);
      return new Promise((res) => c.toBlob((b) => res({ blob: b, w: c.width, h: c.height }), "image/jpeg", q));
    }
    const toB64 = (blob) => new Promise((res) => {
      const r = new FileReader();
      r.onload = () => res(String(r.result).split(",")[1]);
      r.readAsDataURL(blob);
    });
    async function prepare(blob) {
      const { im, u } = await loadImg(blob);
      try {
        const w = im.naturalWidth, h = im.naturalHeight;
        const keep = /jpe?g/i.test(blob.type) && Math.max(w, h) <= STORE_MAX && blob.size <= 3 * 1024 * 1024;
        const full = keep ? { blob, w, h } : await draw(im, STORE_MAX, STORE_Q);
        const thumb = await draw(im, THUMB_MAX, 0.82);
        const ai = await draw(im, AI_MAX, 0.88);
        return { full, thumb, ai: await toB64(ai.blob) };
      } finally {
        URL.revokeObjectURL(u);
      }
    }
    async function upload(path, blob) {
      const { error } = await X.sb().storage.from("house-builder").upload(path, blob, { contentType: "image/jpeg", upsert: true });
      if (error) throw new Error("\u5199\u771F\u3092\u4FDD\u5B58\u3067\u304D\u307E\u305B\u3093\u3067\u3057\u305F\uFF1A" + error.message);
    }
    async function signed(paths) {
      const need = paths.filter((p) => p && (!urls[p] || Date.now() - urls[p].at > 50 * 6e4));
      if (need.length && X.sb() && X.session()) {
        const { data } = await X.sb().storage.from("house-builder").createSignedUrls(need, 3600);
        for (const d of data || []) if (d.signedUrl) urls[d.path] = { url: d.signedUrl, at: Date.now() };
      }
    }
    const urlOf = (p) => p && urls[p] ? urls[p].url : "";
    async function addBlobs(list, opt = {}) {
      if (!X.session()) return toast2("\u5199\u771F\u3092\u5165\u308C\u308B\u306B\u306F\u3001\u53F3\u4E0A\u306E\u2699\uFE0E\u3067\u30ED\u30B0\u30A4\u30F3\u3057\u3066\u304F\u3060\u3055\u3044", "ng");
      if (!await ensureMember2()) return;
      let ok = 0, unread = 0;
      busy2("\u5199\u771F\u3092\u6E96\u5099\u3057\u3066\u3044\u307E\u3059\u2026");
      try {
        for (let k = 0; k < list.length; k++) {
          const it = list[k];
          const n = list.length > 1 ? `\uFF08${k + 1}/${list.length}\uFF09` : "";
          busyMsg2(`\u5199\u771F\u3092\u6E96\u5099\u3057\u3066\u3044\u307E\u3059\u2026${n}`);
          let blob = it.blob, src = it.src;
          if (it.url) {
            busyMsg2(`\u30DA\u30FC\u30B8\u304B\u3089\u5199\u771F\u3092\u53D6\u3063\u3066\u3044\u307E\u3059\u2026${n}`);
            const r = await callAI2({ action: "boardRead", url: it.url });
            const bin = atob(r.fetched.data);
            const a = new Uint8Array(bin.length);
            for (let i = 0; i < bin.length; i++) a[i] = bin.charCodeAt(i);
            blob = new Blob([a], { type: r.fetched.type || "image/jpeg" });
            src = { kind: "url", url: it.url, ...r.fetched.page ? { page: r.fetched.page } : {} };
          }
          const pr = await prepare(blob);
          const id = uid2();
          busyMsg2(`\u5199\u771F\u3092\u4FDD\u5B58\u3057\u3066\u3044\u307E\u3059\u2026${n}`);
          await upload(`board/${id}.jpg`, pr.full.blob);
          await upload(`board/${id}_t.jpg`, pr.thumb.blob);
          const p = {
            id,
            path: `board/${id}.jpg`,
            thumb: `board/${id}_t.jpg`,
            w: pr.full.w,
            h: pr.full.h,
            bytes: pr.full.blob.size,
            src,
            likes: [...opt.likes || []],
            no: [],
            memo: opt.memo || "",
            tags: null,
            created: Date.now()
          };
          touch2(p);
          ok++;
          busyMsg2(`AI\u304C\u5E8A\u30FB\u58C1\u30FB\u7167\u660E\u30FB\u7D20\u6750\u3092\u8AAD\u307F\u53D6\u3063\u3066\u3044\u307E\u3059\u2026${n}`);
          try {
            const r = await callAI2({ action: "boardRead", image: pr.ai, note: p.memo });
            p.tags = r.tags;
            touch2(p);
          } catch (e) {
            console.warn(e);
            unread++;
          }
        }
        unbusy2();
        toast2(`${ok}\u679A\u3092\u8DB3\u3057\u307E\u3057\u305F${unread ? `\uFF08${unread}\u679A\u306F\u8AAD\u307F\u53D6\u308C\u307E\u305B\u3093\u3067\u3057\u305F\u3002\u5199\u771F\u3092\u958B\u3044\u3066\u300C\u8AAD\u307F\u53D6\u308A\u76F4\u3059\u300D\uFF09` : ""}`);
      } catch (e) {
        unbusy2();
        toast2((ok ? `${ok}\u679A\u306F\u8DB3\u305B\u307E\u3057\u305F\u3002` : "") + (e.message || e), "ng");
      }
      render();
    }
    function addFlow(preset) {
      if (!X.session()) return toast2("\u5199\u771F\u3092\u5165\u308C\u308B\u306B\u306F\u3001\u53F3\u4E0A\u306E\u2699\uFE0E\u3067\u30ED\u30B0\u30A4\u30F3\u3057\u3066\u304F\u3060\u3055\u3044", "ng");
      const ps = people();
      const likes = new Set((preset == null ? void 0 : preset.likes) || []);
      const m = modal2(
        "\u597D\u304D\u306A\u90E8\u5C4B\u306E\u5199\u771F\u3092\u8DB3\u3059",
        `
      <div class="form">
        <div class="row"><label>\u5199\u771F\u30FB\u30B9\u30AF\u30B7\u30E7\uFF08\u3044\u304F\u3064\u3067\u3082\uFF09</label><input type="file" id="bdFile" accept="image/*" multiple></div>
        <div class="row"><label>\u307E\u305F\u306F\u5199\u771F\u306EURL\u30FB\u30DA\u30FC\u30B8\u306EURL</label><input id="bdUrl" placeholder="https://\u2026" inputmode="url"></div>
        <div class="row"><label>\u3060\u308C\u304C\u6C17\u306B\u5165\u3063\u305F\uFF1F</label><div class="owners" id="bdWho">${ps.map((x) => `<button data-bw="${esc2(x)}" class="${likes.has(x) ? "on" : ""}">\u2665 ${esc2(x)}</button>`).join("")}</div></div>
        <div class="row"><label>\u30E1\u30E2\uFF08\u3069\u3053\u304C\u597D\u304D\u304B\u30FB\u3042\u308C\u3070\uFF09</label><input id="bdMemo" placeholder="\u4F8B\uFF1A\u30AD\u30C3\u30C1\u30F3\u306E\u7167\u660E\u304C\u597D\u304D"></div>
      </div>
      <p class="hint">\u30A4\u30F3\u30B9\u30BF\u306F\u3001\u5199\u771F\u3092\u9577\u62BC\u3057\u3067\u4FDD\u5B58\u3059\u308B\u304B\u30B9\u30AF\u30B7\u30E7\u306B\u3057\u3066\u5165\u308C\u308B\u306E\u304C\u78BA\u5B9F\u3067\u3059\uFF08\u30DA\u30FC\u30B8\u306EURL\u306F\u958B\u3051\u306A\u3044\u3053\u3068\u304C\u3042\u308A\u307E\u3059\uFF09\u3002\u3053\u306E\u753B\u9762\u3092\u958B\u3044\u3066\u3044\u306A\u3044\u3068\u304D\u3082\u3001\u5199\u771F\u3092\u30B3\u30D4\u30FC\u3057\u3066\u597D\u307F\u30BF\u30D6\u3067\u8CBC\u308A\u4ED8\u3051\u308C\u3070\u8DB3\u305B\u307E\u3059\u3002</p>
      <p class="hint">\u5199\u771F\u306F\u9577\u8FBA2400px\u307E\u3067\u306E\u9AD8\u753B\u8CEA\u3067\u4FDD\u5B58\u3057\u307E\u3059\uFF08\u5143\u304C\u5C0F\u3055\u3051\u308C\u3070\u305D\u306E\u307E\u307E\uFF09\u3002</p>`,
        [["no", "\u3084\u3081\u308B", ""], ["go", "\u8DB3\u3059", "pri"]],
        (a) => {
          if (a !== "go") return;
          const files = [...$2("#bdFile", m).files], url = $2("#bdUrl", m).value.trim(), memo = $2("#bdMemo", m).value.trim().slice(0, 200);
          if (!files.length && !url) return toast2("\u5199\u771F\u304BURL\u3092\u5165\u308C\u3066\u304F\u3060\u3055\u3044", "ng");
          const list = files.map((f) => ({ blob: f, src: { kind: "file", name: f.name } }));
          if (url) list.push({ url });
          addBlobs(list, { likes: [...likes], memo });
        }
      );
      $$2("[data-bw]", m).forEach((b) => b.onclick = () => {
        const x = b.dataset.bw;
        likes.has(x) ? likes.delete(x) : likes.add(x);
        b.classList.toggle("on", likes.has(x));
      });
    }
    document.addEventListener("paste", (e) => {
      var _a, _b, _c;
      if (X.view() !== "board" || document.querySelector(".modal")) return;
      if ((_b = (_a = e.target) == null ? void 0 : _a.closest) == null ? void 0 : _b.call(_a, "input,textarea")) return;
      const files = [...((_c = e.clipboardData) == null ? void 0 : _c.items) || []].filter((i) => i.type.startsWith("image/")).map((i) => i.getAsFile()).filter(Boolean);
      if (!files.length) return;
      e.preventDefault();
      addBlobs(files.map((f) => ({ blob: f, src: { kind: "paste" } })));
    });
    const keyName = (k) => k.split(":").slice(1).join(":");
    const keyCat = (k) => k.split(":")[0];
    function tally(list) {
      var _a;
      const ps = people(), per = {};
      for (const p of list) for (const k of ((_a = p.tags) == null ? void 0 : _a.keys) || []) for (const n of p.likes || []) {
        (per[k] || (per[k] = {}))[n] = (per[k][n] || 0) + 1;
      }
      const likers = ps.filter((n) => list.some((p) => (p.likes || []).includes(n)));
      const rows = Object.entries(per).map(([k, c]) => ({ k, c, tot: Object.values(c).reduce((a, b) => a + b, 0), all: likers.length > 1 && likers.every((n) => c[n]) }));
      rows.sort((a, b) => b.all - a.all || b.tot - a.tot);
      return { likers, common: rows.filter((r) => r.all), only: Object.fromEntries(likers.map((n) => [n, rows.filter((r) => !r.all && r.c[n] && Object.keys(r.c).length === 1 && r.tot >= 1).slice(0, 8)])) };
    }
    const sig = (list) => list.filter((p) => (p.likes || []).length && p.tags).map((p) => `${p.id}:${(p.likes || []).slice().sort().join("+")}:${(p.no || []).join("+")}`).sort().join("|");
    function sorted() {
      return Object.values(BT()).sort((a, b) => (b.created || 0) - (a.created || 0));
    }
    function filtered(all) {
      const ps = people();
      if (!filter) return all;
      if (filter === "*all") return all.filter((p) => ps.every((n) => (p.likes || []).includes(n)));
      if (filter === "*none") return all.filter((p) => !(p.likes || []).length);
      return all.filter((p) => (p.likes || []).includes(filter) && !ps.every((n) => (p.likes || []).includes(n)));
    }
    async function render() {
      var _a;
      const box = $2("#boards");
      if (!box) return;
      if (open && BT()[open]) return renderOne(BT()[open]);
      open = null;
      if (show) return renderShow();
      const all = sorted(), ps = people(), list = filtered(all), T2 = tally(all);
      const both = all.filter((p) => ps.every((n) => (p.likes || []).includes(n))).length;
      const S = (_a = DB2.boardMeta) == null ? void 0 : _a.summary, stale = S && DB2.boardMeta.sig !== sig(all);
      box.innerHTML = `
      <h1 class="pg">\u597D\u304D\u306A\u90E8\u5C4B\u30DC\u30FC\u30C9<small>${all.length}</small></h1>
      <div class="btns" style="margin:0 0 12px"><button class="btn pri" id="bdAdd">\uFF0B \u5199\u771F\u3092\u8DB3\u3059</button>${all.length ? `<button class="btn" id="bdShow">\u6253\u3061\u5408\u308F\u305B\u3067\u898B\u305B\u308B</button>` : ""}</div>
      ${all.length ? "" : `<div class="card"><p class="hint">\u30A4\u30F3\u30B9\u30BF\u3084\u30CD\u30C3\u30C8\u3067\u898B\u305F\u3001\u597D\u304D\u306A\u90E8\u5C4B\u306E\u5199\u771F\u3092\u5165\u308C\u3066\u304F\u3060\u3055\u3044\u3002AI\u304C\u5E8A\u30FB\u58C1\u306E\u8272\u3001\u7167\u660E\u3001\u7D20\u6750\u3001\u96F0\u56F2\u6C17\u3092\u8AAD\u307F\u53D6\u308A\u307E\u3059\u3002\u5199\u771F\u3054\u3068\u306B${ps.map(esc2).join("\u30FB")}\u306E\u3060\u308C\u304C\u6C17\u306B\u5165\u3063\u305F\u304B\u3092\u4ED8\u3051\u308B\u3068\u3001\u4E8C\u4EBA\u306E\u597D\u307F\u306E\u5171\u901A\u70B9\u3068\u9055\u3044\u304C\u307E\u3068\u307E\u308A\u307E\u3059\u3002</p></div>`}
      ${all.length ? summaryCard(T2, S, stale, all) : ""}
      ${all.length ? `<div class="filt">${[["", "\u3059\u3079\u3066"], ["*all", `\u307F\u3093\u306A\u597D\u304D ${both}`], ...ps.map((n) => [n, `${n}\u3060\u3051`]), ["*none", "\u5370\u306A\u3057"]].map(([k, l]) => `<button class="tb ${filter === k ? "on" : ""}" data-bf="${esc2(k)}">${esc2(l)}</button>`).join("")}</div>
      <div class="bdgrid">${list.map(tile).join("") || `<p class="hint">\u3053\u306E\u7D5E\u308A\u8FBC\u307F\u306E\u5199\u771F\u306F\u3042\u308A\u307E\u305B\u3093\u3002</p>`}</div>` : ""}
      <p class="hint" style="margin-top:12px">\u5199\u771F\u3068\u307E\u3068\u3081\u306F\u5BB6\u65CF\u306E\u30A2\u30AB\u30A6\u30F3\u30C8\u3068\u3082\u5171\u6709\u3055\u308C\u307E\u3059\u3002${X.session() ? "" : "\u5199\u771F\u3092\u5165\u308C\u308B\u306B\u306F\u3001\u53F3\u4E0A\u306E\u2699\uFE0E\uFF08\u8A2D\u5B9A\uFF09\u3067\u30ED\u30B0\u30A4\u30F3\u3057\u3066\u304F\u3060\u3055\u3044\u3002"}${ps.length < 2 ? "\u300C\u5BB6\u5177\u300D\u30BF\u30D6\u306E\u6301\u3061\u4E3B\u306B\u5BB6\u65CF\u306E\u540D\u524D\u3092\u8DB3\u3059\u3068\u3001\u3053\u3053\u306B\u3082\u51FA\u307E\u3059\u3002" : ""}</p>`;
      $2("#bdAdd").onclick = () => addFlow();
      const sh = $2("#bdShow");
      if (sh) sh.onclick = () => {
        show = true;
        render();
        $2("#v-board .scroll").scrollTop = 0;
      };
      $$2("[data-bf]", box).forEach((b) => b.onclick = () => {
        filter = b.dataset.bf;
        render();
      });
      $$2("[data-bo]", box).forEach((b) => b.onclick = () => {
        open = b.dataset.bo;
        render();
        $2("#v-board .scroll").scrollTop = 0;
      });
      $$2("[data-bl]", box).forEach((b) => b.onclick = (e) => {
        e.stopPropagation();
        like(BT()[b.dataset.bl], b.dataset.n);
      });
      bindSummary(box, all);
      await signed(list.map((p) => p.thumb));
      $$2("img[data-th]", box).forEach((im) => {
        const u = urlOf(im.dataset.th);
        if (u) im.src = u;
      });
    }
    function like(p, n) {
      if (!p) return;
      const s = new Set(p.likes || []);
      s.has(n) ? s.delete(n) : s.add(n);
      p.likes = [...s];
      p.no = (p.no || []).filter((x) => !s.has(x));
      touch2(p);
      render();
    }
    function tile(p) {
      var _a, _b;
      const ps = people();
      return `<div class="bdtile" data-bo="${esc2(p.id)}">
      <div class="bdimg"><img data-th="${esc2(p.thumb)}" alt="" loading="lazy">${p.tags ? "" : `<span class="tag sell bdun">\u672A\u8AAD\u307F\u53D6\u308A</span>`}</div>
      <div class="bdmeta">${((_a = p.tags) == null ? void 0 : _a.mood) ? `<small>${esc2(p.tags.mood)}</small>` : ((_b = p.tags) == null ? void 0 : _b.room) ? `<small>${esc2(p.tags.room)}</small>` : ""}
        <div class="bdlikes">${ps.map((n) => `<button data-bl="${esc2(p.id)}" data-n="${esc2(n)}" class="${(p.likes || []).includes(n) ? "on" : ""}">\u2665 ${esc2(n)}</button>`).join("")}</div></div>
    </div>`;
    }
    function chips(rows, max = 10) {
      return rows.slice(0, max).map((r) => `<span class="bdchip"><i>${esc2(keyCat(r.k))}</i>${esc2(keyName(r.k))}<small>${Object.entries(r.c).map(([n, c]) => `${esc2(n)}${c}`).join("\u30FB")}</small></span>`).join("");
    }
    const sw = (cs) => (cs || []).filter((c) => /^#[0-9a-f]{6}$/i.test(c.hex || "")).map((c) => `<span class="bdsw"><b style="background:${c.hex}"></b>${esc2(c.name)}</span>`).join("");
    function summaryCard(T2, S, stale, all) {
      const liked = all.filter((p) => (p.likes || []).length && p.tags).length;
      return `<div class="card">
      <h3>\u4E8C\u4EBA\u306E\u597D\u307F\u306E\u5171\u901A\u70B9</h3>
      ${T2.common.length ? `<div class="bdchips">${chips(T2.common)}</div>` : `<p class="hint">${T2.likers.length < 2 ? "\u4E8C\u4EBA\u3068\u3082\u2665\u3092\u4ED8\u3051\u305F\u5199\u771F\u304C\u51FA\u3066\u304F\u308B\u3068\u3001\u5171\u901A\u70B9\u304C\u3053\u3053\u306B\u51FA\u307E\u3059\u3002" : "\u307E\u3060\u5171\u901A\u70B9\u306F\u898B\u3064\u304B\u3063\u3066\u3044\u307E\u305B\u3093\u3002\u5199\u771F\u3092\u8DB3\u3059\u3068\u51FA\u3066\u304D\u307E\u3059\u3002"}</p>`}
      ${T2.likers.length > 1 ? T2.likers.map((n) => {
        var _a;
        return ((_a = T2.only[n]) == null ? void 0 : _a.length) ? `<p class="bdwho">${esc2(n)}\u3060\u3051</p><div class="bdchips">${chips(T2.only[n], 6)}</div>` : "";
      }).join("") : ""}
      ${S ? `<div class="bdsum">
        ${S.pitch ? `<p class="bdpitch">${esc2(S.pitch)}</p>` : ""}
        ${(S.palette || []).length ? `<div class="bdsws">${sw(S.palette)}</div>` : ""}
        ${(S.common || []).length ? `<p class="bdwho">\u5171\u901A\u70B9</p><ul class="mtul">${S.common.map((c) => `<li><b>${esc2(c.point)}</b> <small class="hint">${esc2(c.why || "")}</small></li>`).join("")}</ul>` : ""}
        ${(S.people || []).filter((x) => (x.points || []).length).map((x) => `<p class="bdwho">${esc2(x.name)}\u3089\u3057\u3055</p><ul class="mtul">${x.points.map((t) => `<li>${esc2(t)}</li>`).join("")}</ul>`).join("")}
        ${(S.gaps || []).length ? `<p class="bdwho">\u8A71\u3057\u5408\u3046\u3068\u3088\u3044\u3068\u3053\u308D</p><ul class="mtul">${S.gaps.map((t) => `<li>${esc2(t)}</li>`).join("")}</ul>` : ""}
        ${(S.ask || []).length ? `<p class="bdwho">\u6253\u3061\u5408\u308F\u305B\u3067\u805E\u304F\u3053\u3068</p><ul class="mtul">${S.ask.map((t) => `<li>${esc2(t)}</li>`).join("")}</ul>` : ""}
        <p class="hint">${stale ? "\u5199\u771F\u3084\u2665\u304C\u5909\u308F\u3063\u305F\u306E\u3067\u3001\u307E\u3068\u3081\u76F4\u305B\u307E\u3059\u3002" : `${new Date(DB2.boardMeta.at || 0).toLocaleDateString("ja-JP")}\u306B\u307E\u3068\u3081\u307E\u3057\u305F\u3002`}</p>
      </div>` : ""}
      <div class="btns">${liked >= 2 ? `<button class="btn ${S && !stale ? "" : "pri"}" id="bdSum">${S ? "\u307E\u3068\u3081\u76F4\u3059" : "AI\u3067\u6587\u7AE0\u306B\u307E\u3068\u3081\u308B"}</button>` : ""}${S ? `<button class="btn" id="bdCopy">\u307E\u3068\u3081\u3092\u30B3\u30D4\u30FC</button>` : ""}</div>
    </div>`;
    }
    function bindSummary(box, all) {
      const b = $2("#bdSum", box);
      if (b) b.onclick = () => summarize(all);
      const c = $2("#bdCopy", box);
      if (c) c.onclick = () => copySummary();
    }
    async function summarize(all) {
      if (!X.session()) return toast2("\u307E\u3068\u3081\u308B\u306B\u306F\u30ED\u30B0\u30A4\u30F3\u3057\u3066\u304F\u3060\u3055\u3044", "ng");
      if (!await ensureMember2()) return;
      busy2("\u4E8C\u4EBA\u306E\u597D\u307F\u3092\u307E\u3068\u3081\u3066\u3044\u307E\u3059\u2026\uFF0830\u79D2\u307B\u3069\uFF09");
      try {
        const photos = all.filter((p) => p.tags).map((p) => ({ likes: p.likes || [], no: p.no || [], memo: p.memo || "", tags: { room: p.tags.room, mood: p.tags.mood, keys: p.tags.keys, colors: p.tags.colors } }));
        const r = await callAI2({ action: "boardSummary", photos, people: people() });
        DB2.boardMeta = { summary: r.summary, sig: sig(all), at: Date.now(), updated: Date.now() };
        saveDB2();
        push("meta_summary");
        unbusy2();
        toast2("\u307E\u3068\u3081\u307E\u3057\u305F");
        render();
      } catch (e) {
        unbusy2();
        toast2("\u307E\u3068\u3081\u3089\u308C\u307E\u305B\u3093\u3067\u3057\u305F\uFF1A" + (e.message || e), "ng");
      }
    }
    function summaryText() {
      var _a;
      const S = (_a = DB2.boardMeta) == null ? void 0 : _a.summary;
      if (!S) return "";
      const L = ["\u3010\u597D\u304D\u306A\u90E8\u5C4B\u306E\u611F\u3058\u3011", S.pitch || ""];
      if ((S.common || []).length) L.push("", "\u25A0 \u5171\u901A\u306E\u597D\u307F", ...S.common.map((c) => `\u30FB${c.point}`));
      if ((S.palette || []).length) L.push("", "\u25A0 \u8272", ...S.palette.map((c) => `\u30FB${c.name}\uFF08${c.hex}\uFF09`));
      for (const x of S.people || []) if ((x.points || []).length) L.push("", `\u25A0 ${x.name}\u306E\u597D\u307F`, ...x.points.map((t) => `\u30FB${t}`));
      if ((S.gaps || []).length) L.push("", "\u25A0 \u8A71\u3057\u5408\u3046\u3068\u3053\u308D", ...S.gaps.map((t) => `\u30FB${t}`));
      if ((S.ask || []).length) L.push("", "\u25A0 \u805E\u304D\u305F\u3044\u3053\u3068", ...S.ask.map((t) => `\u30FB${t}`));
      return L.join("\n");
    }
    async function copySummary() {
      try {
        await navigator.clipboard.writeText(summaryText());
        toast2("\u30B3\u30D4\u30FC\u3057\u307E\u3057\u305F");
      } catch {
        modal2("\u307E\u3068\u3081", `<textarea rows="14" style="width:100%">${esc2(summaryText())}</textarea>`);
      }
    }
    async function renderShow() {
      var _a;
      const box = $2("#boards"), ps = people(), all = sorted();
      const S = (_a = DB2.boardMeta) == null ? void 0 : _a.summary, T2 = tally(all);
      const order = all.filter((p) => (p.likes || []).length).sort((a, b) => (b.likes || []).length - (a.likes || []).length || (b.created || 0) - (a.created || 0));
      box.innerHTML = `
      <div class="btns" style="margin:0 0 10px"><button class="btn" id="bdBack">\u2039 \u3082\u3069\u308B</button></div>
      <h1 class="pg">\u597D\u304D\u306A\u90E8\u5C4B\u306E\u611F\u3058</h1>
      ${(S == null ? void 0 : S.pitch) ? `<div class="card"><p class="bdpitch">${esc2(S.pitch)}</p>${(S.palette || []).length ? `<div class="bdsws">${sw(S.palette)}</div>` : ""}</div>` : ""}
      ${T2.common.length ? `<div class="card"><h3>\u4E8C\u4EBA\u306B\u5171\u901A\u306E\u597D\u307F</h3><div class="bdchips">${chips(T2.common, 14)}</div></div>` : ""}
      <div class="bdshow">${order.map((p) => {
        var _a2;
        return `<figure data-bo="${esc2(p.id)}"><img data-full="${esc2(p.path)}" alt="">
        <figcaption><b>${(p.likes || []).map(esc2).join("\u30FB")}\u304C\u597D\u304D</b>${((_a2 = p.tags) == null ? void 0 : _a2.mood) ? `\u3000${esc2(p.tags.mood)}` : ""}${p.memo ? `<br><small>${esc2(p.memo)}</small>` : ""}</figcaption></figure>`;
      }).join("") || `<p class="hint">\u2665\u3092\u4ED8\u3051\u305F\u5199\u771F\u304C\u307E\u3060\u3042\u308A\u307E\u305B\u3093\u3002</p>`}</div>`;
      $2("#bdBack").onclick = () => {
        show = false;
        render();
      };
      $$2("[data-bo]", box).forEach((b) => b.onclick = () => {
        open = b.dataset.bo;
        render();
        $2("#v-board .scroll").scrollTop = 0;
      });
      await signed(order.map((p) => p.path));
      $$2("img[data-full]", box).forEach((im) => {
        const u = urlOf(im.dataset.full);
        if (u) im.src = u;
      });
    }
    async function renderOne(p) {
      var _a, _b;
      const box = $2("#boards"), ps = people(), t = p.tags || {};
      const row = (h, v) => v && (Array.isArray(v) ? v.length : true) ? `<tr><th>${esc2(h)}</th><td>${esc2(Array.isArray(v) ? v.join("\u3001") : v)}</td></tr>` : "";
      box.innerHTML = `
      <div class="btns" style="margin:0 0 10px"><button class="btn" id="bdBack">\u2039 \u4E00\u89A7</button><button class="btn" id="bdZoom">\u62E1\u5927</button></div>
      <div class="bdbig" id="bdBig"><img id="bdImg" alt=""></div>
      <div class="card">
        <div class="bdlikes big">${ps.map((n) => `<button data-bl="${esc2(p.id)}" data-n="${esc2(n)}" class="${(p.likes || []).includes(n) ? "on" : ""}">\u2665 ${esc2(n)}</button>`).join("")}</div>
        ${ps.length ? `<p class="hint" style="margin-top:6px">\u597D\u304D\u3058\u3083\u306A\u3044\uFF1A${ps.map((n) => `<label style="margin-right:10px"><input type="checkbox" data-bn="${esc2(n)}" ${(p.no || []).includes(n) ? "checked" : ""}> ${esc2(n)}</label>`).join("")}</p>` : ""}
        <div class="row" style="margin-top:8px"><label class="hint">\u30E1\u30E2</label><input id="bdMemo1" value="${esc2(p.memo || "")}" placeholder="\u3069\u3053\u304C\u597D\u304D\u304B" style="width:100%"></div>
      </div>
      <div class="card">
        <h3>${t.mood ? esc2(t.mood) : "AI\u306E\u8AAD\u307F\u53D6\u308A"}</h3>
        ${p.tags ? `<table class="t bdt">${row("\u90E8\u5C4B", t.room)}${row("\u96F0\u56F2\u6C17", t.style)}${row("\u5E8A", t.floor)}${row("\u58C1", t.wall)}${row("\u5929\u4E95", t.ceiling)}${row("\u7167\u660E", t.lighting)}${row("\u7D20\u6750", t.materials)}${row("\u3064\u304F\u308A", t.features)}${row("\u5BB6\u5177\u30FB\u5C0F\u7269", t.furniture)}</table>
          ${(t.colors || []).length ? `<div class="bdsws" style="margin-top:8px">${sw(t.colors)}</div>` : ""}` : `<p class="hint">\u307E\u3060\u8AAD\u307F\u53D6\u308C\u3066\u3044\u307E\u305B\u3093\u3002</p>`}
        <div class="btns"><button class="btn" id="bdRe">${p.tags ? "\u8AAD\u307F\u53D6\u308A\u76F4\u3059" : "\u8AAD\u307F\u53D6\u308B"}</button></div>
      </div>
      <p class="hint">${p.w ? `${p.w}\xD7${p.h}px\u30FB${Math.max(1, Math.round((p.bytes || 0) / 1024))}KB` : ""}${((_a = p.src) == null ? void 0 : _a.kind) === "url" ? `\u30FBURL\u304B\u3089` : ((_b = p.src) == null ? void 0 : _b.name) ? `\u30FB${esc2(p.src.name)}` : ""}</p>
      <div class="btns"><button class="btn danger" id="bdDel">\u3053\u306E\u5199\u771F\u3092\u6D88\u3059</button></div>`;
      $2("#bdBack").onclick = () => {
        open = null;
        render();
      };
      $$2("[data-bl]", box).forEach((b) => b.onclick = () => like(p, b.dataset.n));
      $$2("[data-bn]", box).forEach((c) => c.onchange = () => {
        const s = new Set(p.no || []);
        c.checked ? s.add(c.dataset.bn) : s.delete(c.dataset.bn);
        p.no = [...s];
        if (c.checked) p.likes = (p.likes || []).filter((x) => x !== c.dataset.bn);
        touch2(p);
        render();
      });
      $2("#bdMemo1").onchange = (e) => {
        p.memo = e.target.value.trim().slice(0, 200);
        touch2(p);
      };
      $2("#bdZoom").onclick = (e) => {
        const z = $2("#bdBig").classList.toggle("zoom");
        e.target.textContent = z ? "\u753B\u9762\u306B\u5408\u308F\u305B\u308B" : "\u62E1\u5927";
      };
      $2("#bdRe").onclick = () => reread(p);
      $2("#bdDel").onclick = () => modal2("\u3053\u306E\u5199\u771F\u3092\u6D88\u3057\u307E\u3059\u304B\uFF1F", `<p class="hint">\u5BB6\u65CF\u306E\u30A2\u30AB\u30A6\u30F3\u30C8\u304B\u3089\u3082\u6D88\u3048\u307E\u3059\u3002</p>`, [["no", "\u3084\u3081\u308B", ""], ["go", "\u6D88\u3059", "danger"]], async (a) => {
        if (a !== "go") return;
        delete BT()[p.id];
        saveDB2();
        push(p.id);
        open = null;
        if (X.sb() && X.session()) await X.sb().storage.from("house-builder").remove([p.path, p.thumb].filter(Boolean)).catch(() => {
        });
        toast2("\u6D88\u3057\u307E\u3057\u305F");
        render();
      });
      await signed([p.path]);
      const im = $2("#bdImg");
      if (im && urlOf(p.path)) im.src = urlOf(p.path);
    }
    async function reread(p) {
      if (!X.session()) return toast2("\u8AAD\u307F\u53D6\u308B\u306B\u306F\u30ED\u30B0\u30A4\u30F3\u3057\u3066\u304F\u3060\u3055\u3044", "ng");
      if (!await ensureMember2()) return;
      busy2("AI\u304C\u5E8A\u30FB\u58C1\u30FB\u7167\u660E\u30FB\u7D20\u6750\u3092\u8AAD\u307F\u53D6\u3063\u3066\u3044\u307E\u3059\u2026");
      try {
        await signed([p.path]);
        const r0 = await fetch(urlOf(p.path));
        if (!r0.ok) throw new Error("\u5199\u771F\u3092\u958B\u3051\u307E\u305B\u3093\u3067\u3057\u305F");
        const { im, u } = await loadImg(await r0.blob());
        const ai = await draw(im, AI_MAX, 0.88);
        URL.revokeObjectURL(u);
        const r = await callAI2({ action: "boardRead", image: await toB64(ai.blob), note: p.memo || "" });
        p.tags = r.tags;
        touch2(p);
        unbusy2();
        toast2("\u8AAD\u307F\u53D6\u308A\u307E\u3057\u305F");
        render();
      } catch (e) {
        unbusy2();
        toast2("\u8AAD\u307F\u53D6\u308C\u307E\u305B\u3093\u3067\u3057\u305F\uFF1A" + (e.message || e), "ng");
      }
    }
    return { render, pull };
  }

  // paint.js
  function initPaint(X) {
    const { $: $2, $$: $$2, esc: esc2, toast: toast2, busy: busy2, busyMsg: busyMsg2, unbusy: unbusy2, modal: modal2, ensureMember: ensureMember2, uid: uid2, saveDB: saveDB2 } = X;
    const STORE_MAX = 2400, STORE_Q = 0.92, THUMB_MAX = 520;
    const DB2 = X.DB;
    DB2.paint || (DB2.paint = {});
    const PT2 = () => DB2.paint;
    const urls = {};
    let open = null, mode = "cmp", pos = 50, polling = false;
    let price = { in: 5, out: 30, usdJpy: 160, model: "", known: false };
    const draft = { src: null, srcW: 0, srcH: 0, preview: "", parts: {}, note: "", quality: "high" };
    const PARTS = [
      { k: "floor", name: "\u5E8A", opts: [
        ["\u30A6\u30A9\u30FC\u30EB\u30CA\u30C3\u30C8", "dark walnut wood plank flooring with rich brown grain", "#5b3a29"],
        ["\u30AA\u30FC\u30AF\uFF08\u30CA\u30C1\u30E5\u30E9\u30EB\uFF09", "natural light oak wood plank flooring", "#c19a6b"],
        ["\u30DB\u30EF\u30A4\u30C8\u30AA\u30FC\u30AF", "pale whitewashed white oak plank flooring", "#ddd0bb"],
        ["\u30E1\u30FC\u30D7\u30EB", "light maple wood flooring, smooth and bright", "#e3c99b"],
        ["\u30C1\u30A7\u30EA\u30FC", "cherry wood flooring with warm reddish tone", "#9c5a3c"],
        ["\u30C1\u30FC\u30AF", "teak wood flooring with golden brown tone", "#a0703f"],
        ["\u30D8\u30EA\u30F3\u30DC\u30FC\u30F3\uFF08\u30AA\u30FC\u30AF\uFF09", "oak herringbone parquet flooring", "#b88d5e"],
        ["\u30B0\u30EC\u30FC\u306E\u6728\u76EE", "grey-toned ash wood plank flooring", "#a39e97"],
        ["\u77F3\u76EE\u30BF\u30A4\u30EB\uFF08\u660E\u308B\u3044\u30B0\u30EC\u30FC\uFF09", "large-format light grey stone-look porcelain tiles", "#c9c7c2"],
        ["\u77F3\u76EE\u30BF\u30A4\u30EB\uFF08\u30D9\u30FC\u30B8\u30E5\uFF09", "large-format warm beige travertine-look tiles", "#d8c8ad"],
        ["\u30E2\u30EB\u30BF\u30EB\u98A8", "seamless smooth grey mortar / microcement floor", "#9e9e9a"],
        ["\u30C6\u30E9\u30B3\u30C3\u30BF\u30BF\u30A4\u30EB", "terracotta tiles", "#b5653e"],
        ["\u7573", "Japanese tatami mats", "#c8c08a"],
        ["\u30AB\u30FC\u30DA\u30C3\u30C8\uFF08\u30B0\u30EC\u30FC\uFF09", "wall-to-wall grey carpet", "#8f8f92"]
      ] },
      { k: "wall", name: "\u58C1", opts: [
        ["\u767D\uFF08\u30AF\u30ED\u30B9\uFF09", "plain bright white wallpaper", "#f7f7f4"],
        ["\u30AA\u30D5\u30DB\u30EF\u30A4\u30C8", "warm off-white wallpaper", "#efebe2"],
        ["\u8584\u3044\u30B0\u30EC\u30FC", "light grey wallpaper", "#d6d6d3"],
        ["\u30B0\u30EC\u30FC\u30B8\u30E5", "greige (grey-beige) wallpaper", "#c9c0b4"],
        ["\u30D9\u30FC\u30B8\u30E5", "soft beige wallpaper", "#e2d5bf"],
        ["\u304F\u3059\u307F\u30B0\u30EA\u30FC\u30F3", "muted sage green painted walls", "#a7b29b"],
        ["\u304F\u3059\u307F\u30D6\u30EB\u30FC", "muted dusty blue-grey painted walls", "#9fadb8"],
        ["\u30C1\u30E3\u30B3\u30FC\u30EB\u30B0\u30EC\u30FC", "dark charcoal grey painted walls", "#4a4b4d"],
        ["\u73EA\u85FB\u571F\uFF08\u5857\u308A\u58C1\uFF09", "hand-troweled diatomaceous earth plaster walls, off-white with subtle texture", "#ece5d6"],
        ["\u6728\u306E\u677F\u5F35\u308A", "natural wood panel cladding walls", "#b98d5f"],
        ["\u30B3\u30F3\u30AF\u30EA\u30FC\u30C8\u6253\u3061\u3063\u3071\u306A\u3057\u98A8", "exposed concrete-look walls", "#a6a5a1"],
        ["\u767D\u3044\u30BF\u30A4\u30EB", "white rectangular ceramic tiles", "#f2f2ee"],
        ["\u30EC\u30F3\u30AC", "brick walls", "#9b5440"]
      ] },
      { k: "accent", name: "\u30A2\u30AF\u30BB\u30F3\u30C8\u58C1\uFF08\u6B63\u9762\u306E1\u9762\uFF09", opts: [
        ["\u30C1\u30E3\u30B3\u30FC\u30EB\u30B0\u30EC\u30FC", "dark charcoal grey paint", "#4a4b4d"],
        ["\u30CD\u30A4\u30D3\u30FC", "deep navy blue paint", "#2d3a52"],
        ["\u304F\u3059\u307F\u30B0\u30EA\u30FC\u30F3", "muted sage green paint", "#a7b29b"],
        ["\u30C6\u30E9\u30B3\u30C3\u30BF", "terracotta orange-brown paint", "#b5653e"],
        ["\u30B0\u30EC\u30FC\u30B8\u30E5", "greige paint", "#c9c0b4"],
        ["\u6728\u306E\u677F\u5F35\u308A", "natural wood slat panels", "#b98d5f"],
        ["\u77F3\u30FB\u30BF\u30A4\u30EB", "stone-look feature tiles", "#bcb7ae"],
        ["\u30B3\u30F3\u30AF\u30EA\u30FC\u30C8\u98A8", "exposed concrete-look finish", "#a6a5a1"],
        ["\u67C4\u306E\u30AF\u30ED\u30B9", "subtle patterned designer wallpaper", "#d9cfbf"]
      ] },
      { k: "ceiling", name: "\u5929\u4E95", opts: [
        ["\u767D", "plain white ceiling", "#f7f7f4"],
        ["\u6728\u306E\u677F\u5F35\u308A", "natural wood plank ceiling", "#c29b6c"],
        ["\u6FC3\u3044\u6728\u76EE", "dark walnut wood ceiling", "#5b3a29"],
        ["\u30B0\u30EC\u30FC", "light grey ceiling", "#cfcfcc"],
        ["\u9ED2\u30FB\u30C0\u30FC\u30AF", "matte black ceiling", "#2a2a2b"]
      ] },
      { k: "doors", name: "\u5EFA\u5177\u30FB\u67A0\uFF08\u30C9\u30A2\u30FB\u7A93\u67A0\u30FB\u5DFE\u6728\uFF09", opts: [
        ["\u767D", "white doors, frames and trim", "#f4f4f1"],
        ["\u30A6\u30A9\u30FC\u30EB\u30CA\u30C3\u30C8", "walnut wood doors, frames and trim", "#5b3a29"],
        ["\u30AA\u30FC\u30AF", "light oak wood doors, frames and trim", "#c19a6b"],
        ["\u30B0\u30EC\u30FC", "light grey doors, frames and trim", "#bdbdbb"],
        ["\u9ED2", "matte black doors, frames and trim", "#2a2a2b"],
        ["\u5E8A\u3068\u540C\u3058\u6728\u76EE", "wood doors, frames and trim matching the floor", "#b08860"]
      ] },
      { k: "cabinet", name: "\u30AD\u30C3\u30C1\u30F3\u30FB\u53CE\u7D0D\u306E\u6249", opts: [
        ["\u767D", "white flat cabinet doors", "#f4f4f1"],
        ["\u30AA\u30FC\u30AF", "light oak wood cabinet doors", "#c19a6b"],
        ["\u30A6\u30A9\u30FC\u30EB\u30CA\u30C3\u30C8", "walnut wood cabinet doors", "#5b3a29"],
        ["\u30B0\u30EC\u30FC", "matte grey cabinet doors", "#9d9d9b"],
        ["\u30CD\u30A4\u30D3\u30FC", "matte navy cabinet doors", "#2d3a52"],
        ["\u304F\u3059\u307F\u30B0\u30EA\u30FC\u30F3", "matte sage green cabinet doors", "#a7b29b"],
        ["\u9ED2", "matte black cabinet doors", "#2a2a2b"]
      ] },
      { k: "counter", name: "\u30AD\u30C3\u30C1\u30F3\u306E\u5929\u677F", opts: [
        ["\u767D\u3044\u4EBA\u5DE5\u5927\u7406\u77F3", "white solid-surface countertop", "#f2f1ec"],
        ["\u30B9\u30C6\u30F3\u30EC\u30B9", "brushed stainless steel countertop", "#b8bbbd"],
        ["\u30B0\u30EC\u30FC\u306E\u30BB\u30E9\u30DF\u30C3\u30AF", "grey ceramic countertop", "#8f8e8a"],
        ["\u9ED2\u306E\u77F3", "black stone countertop", "#2d2d2e"],
        ["\u6728", "oak butcher block wood countertop", "#c19a6b"]
      ] },
      { k: "stairs", name: "\u968E\u6BB5", opts: [
        ["\u30A6\u30A9\u30FC\u30EB\u30CA\u30C3\u30C8", "walnut wood stair treads", "#5b3a29"],
        ["\u30AA\u30FC\u30AF", "light oak wood stair treads", "#c19a6b"],
        ["\u767D", "white painted stairs", "#f4f4f1"],
        ["\u9ED2\u3044\u9244\u306E\u624B\u3059\u308A", "slim black steel handrail, stair treads unchanged", "#2a2a2b"]
      ] }
    ];
    const PART = Object.fromEntries(PARTS.map((p) => [p.k, p]));
    async function callAI2(body) {
      const sb2 = X.sb();
      if (!sb2) throw new Error("\u901A\u4FE1\u306E\u6E96\u5099\u304C\u3067\u304D\u3066\u3044\u307E\u305B\u3093\u3002\u30CD\u30C3\u30C8\u306B\u3064\u306A\u304C\u3063\u3066\u3044\u308B\u304B\u78BA\u8A8D\u3057\u3066\u304F\u3060\u3055\u3044");
      const { data } = await sb2.auth.getSession();
      const ses = data.session;
      if (!ses) throw new Error("\u30ED\u30B0\u30A4\u30F3\u3057\u3066\u304F\u3060\u3055\u3044\uFF08\u53F3\u4E0A\u306E\u2699\uFE0E\uFF09");
      const C = window.MD_CONFIG || {};
      const r = await fetch(`${C.url}/functions/v1/house-builder-paint`, { method: "POST", headers: { "Content-Type": "application/json", Authorization: `Bearer ${ses.access_token}`, apikey: C.key }, body: JSON.stringify(body) });
      const d = await r.json().catch(() => ({}));
      if (!r.ok) throw new Error(d.error || `\u30A8\u30E9\u30FC\uFF08${r.status}\uFF09`);
      return d;
    }
    const people = () => {
      const p = (DB2.owners || []).filter((x) => x && x !== "\u5171\u6709");
      return p.length ? p : ["\u81EA\u5206", "\u59BB"];
    };
    const OUT_TOK = { high: { wide: 6240, sq: 4160 }, medium: { wide: 1568, sq: 1056 } };
    const IN_TOK = 6e3;
    function estimate(q, w, h) {
      const sq = w && h && w / h <= 1.2 && w / h >= 0.83;
      const usd = (IN_TOK * price.in + OUT_TOK[q][sq ? "sq" : "wide"] * price.out) / 1e6;
      const past = Object.values(PT2()).filter((p) => {
        var _a;
        return p.status === "done" && p.quality === q && ((_a = p.cost) == null ? void 0 : _a.yen);
      }).map((p) => p.cost.yen);
      const avg = past.length ? past.reduce((a, b) => a + b, 0) / past.length : 0;
      return { yen: Math.max(1, Math.round(usd * price.usdJpy)), avg: avg ? Math.round(avg) : 0 };
    }
    async function loadPrice() {
      if (price.known || !X.session()) return;
      try {
        const r = await callAI2({ action: "price" });
        if (r.price) price = { ...r.price, model: r.model, known: true };
        else price.model = r.model;
      } catch (e) {
        console.warn(e);
      }
    }
    function touch2(p) {
      p.updated = Date.now();
      PT2()[p.id] = p;
      saveDB2();
      return push(p.id);
    }
    async function push(id) {
      const sb2 = X.sb(), ses = X.session();
      if (!sb2 || !ses || !X.member()) return false;
      const p = PT2()[id];
      const row = p ? { id, user_id: ses.user.id, data: p, deleted: false, updated_at: new Date(p.updated || Date.now()).toISOString() } : { id, user_id: ses.user.id, data: {}, deleted: true, updated_at: (/* @__PURE__ */ new Date()).toISOString() };
      const { error } = await sb2.from("hb_paint").upsert(row);
      if (error) {
        console.warn(error);
        X.setSync("\u5857\u308A\u66FF\u3048\u3092\u4FDD\u5B58\u3067\u304D\u307E\u305B\u3093\u3067\u3057\u305F");
        return false;
      }
      return true;
    }
    async function pull() {
      const sb2 = X.sb();
      if (!sb2 || !X.session() || !X.member()) return;
      const { data, error } = await sb2.from("hb_paint").select("id,data,updated_at,deleted");
      if (error) return console.warn(error);
      const remote = /* @__PURE__ */ new Set();
      for (const r of data || []) {
        remote.add(r.id);
        if (r.deleted) {
          delete PT2()[r.id];
          continue;
        }
        const l = PT2()[r.id];
        if (!l || (l.updated || 0) < Date.parse(r.updated_at)) PT2()[r.id] = r.data;
      }
      for (const id of Object.keys(PT2())) if (!remote.has(id)) push(id);
      saveDB2();
      if (X.view() === "paint") render();
      watch();
    }
    async function watch() {
      var _a;
      if (polling) return;
      const pend = () => Object.values(PT2()).filter((p) => p.status === "pending");
      if (!pend().length || !X.sb() || !X.session()) return;
      polling = true;
      try {
        for (let i = 0; i < 120 && pend().length; i++) {
          await new Promise((s) => setTimeout(s, i < 3 ? 6e3 : 4e3));
          const ids = pend().map((p) => p.id);
          const { data } = await X.sb().from("hb_paint").select("id,data,updated_at").in("id", ids);
          let changed2 = false;
          for (const r of data || []) {
            if (((_a = r.data) == null ? void 0 : _a.status) && r.data.status !== "pending") {
              PT2()[r.id] = r.data;
              changed2 = true;
              if (r.data.status === "done") toast2("\u5857\u308A\u66FF\u3048\u304C\u3067\u304D\u307E\u3057\u305F");
              else toast2("\u5857\u308A\u66FF\u3048\u3067\u304D\u307E\u305B\u3093\u3067\u3057\u305F\uFF1A" + (r.data.err || ""), "ng");
            }
          }
          for (const p of pend()) if (p.started && Date.now() - p.started > 6 * 6e4) {
            p.status = "error";
            p.err = "\u6642\u9593\u5185\u306B\u8FD4\u3063\u3066\u304D\u307E\u305B\u3093\u3067\u3057\u305F\u3002\u3082\u3046\u4E00\u5EA6\u304A\u8A66\u3057\u304F\u3060\u3055\u3044";
            touch2(p);
            changed2 = true;
          }
          if (changed2) {
            saveDB2();
            if (X.view() === "paint") render();
          } else if (X.view() === "paint") tickPending();
        }
      } finally {
        polling = false;
      }
      for (const p of Object.values(PT2())) if (p.status === "done" && p.out && !p.outThumb) makeOutThumb(p);
    }
    function tickPending() {
      $$2("[data-pend]").forEach((e) => {
        const p = PT2()[e.dataset.pend];
        if (p == null ? void 0 : p.started) e.textContent = `${Math.round((Date.now() - p.started) / 1e3)}\u79D2`;
      });
    }
    function loadImg(blob) {
      return new Promise((res, rej) => {
        const u = URL.createObjectURL(blob);
        const im = new Image();
        im.onload = () => res({ im, u });
        im.onerror = () => {
          URL.revokeObjectURL(u);
          rej(new Error("\u753B\u50CF\u3068\u3057\u3066\u8AAD\u3081\u307E\u305B\u3093\u3067\u3057\u305F"));
        };
        im.src = u;
      });
    }
    function aspectOf(w, h) {
      const r = w / h;
      return r > 1.2 ? 1.5 : r < 0.83 ? 2 / 3 : 1;
    }
    function crop(im, max, q) {
      const w = im.naturalWidth, h = im.naturalHeight, a = aspectOf(w, h);
      let cw = w, ch = Math.round(w / a);
      if (ch > h) {
        ch = h;
        cw = Math.round(h * a);
      }
      const sx = Math.round((w - cw) / 2), sy = Math.round((h - ch) / 2);
      const s = Math.min(1, max / Math.max(cw, ch));
      const c = document.createElement("canvas");
      c.width = Math.round(cw * s);
      c.height = Math.round(ch * s);
      const g = c.getContext("2d");
      g.fillStyle = "#fff";
      g.fillRect(0, 0, c.width, c.height);
      g.imageSmoothingEnabled = true;
      g.imageSmoothingQuality = "high";
      g.drawImage(im, sx, sy, cw, ch, 0, 0, c.width, c.height);
      return new Promise((res) => c.toBlob((b) => res({ blob: b, w: c.width, h: c.height, cropped: cw !== w || ch !== h }), "image/jpeg", q));
    }
    async function upload(path, blob, type = "image/jpeg") {
      const { error } = await X.sb().storage.from("house-builder").upload(path, blob, { contentType: type, upsert: true });
      if (error) throw new Error("\u5199\u771F\u3092\u4FDD\u5B58\u3067\u304D\u307E\u305B\u3093\u3067\u3057\u305F\uFF1A" + error.message);
    }
    async function signed(paths) {
      const need = [...new Set(paths)].filter((p) => p && (!urls[p] || Date.now() - urls[p].at > 50 * 6e4));
      if (need.length && X.sb() && X.session()) {
        const { data } = await X.sb().storage.from("house-builder").createSignedUrls(need, 3600);
        for (const d of data || []) if (d.signedUrl) urls[d.path] = { url: d.signedUrl, at: Date.now() };
      }
    }
    const urlOf = (p) => p && urls[p] ? urls[p].url : "";
    async function setSourceBlob(blob, src) {
      if (!X.session()) return toast2("\u5857\u308A\u66FF\u3048\u306B\u306F\u30ED\u30B0\u30A4\u30F3\u304C\u5FC5\u8981\u3067\u3059\uFF08\u53F3\u4E0A\u306E\u2699\uFE0E\uFF09", "ng");
      if (!await ensureMember2()) return;
      busy2("\u5199\u771F\u3092\u6E96\u5099\u3057\u3066\u3044\u307E\u3059\u2026");
      try {
        const { im, u } = await loadImg(blob);
        let full, thumb;
        try {
          full = await crop(im, STORE_MAX, STORE_Q);
          thumb = await crop(im, THUMB_MAX, 0.82);
        } finally {
          URL.revokeObjectURL(u);
        }
        const sid = uid2();
        busyMsg2("\u5199\u771F\u3092\u4FDD\u5B58\u3057\u3066\u3044\u307E\u3059\u2026");
        await upload(`paint/${sid}_src.jpg`, full.blob);
        await upload(`paint/${sid}_src_t.jpg`, thumb.blob);
        if (draft.preview) URL.revokeObjectURL(draft.preview);
        draft.src = { ...src, path: `paint/${sid}_src.jpg` };
        draft.srcThumb = `paint/${sid}_src_t.jpg`;
        draft.srcW = full.w;
        draft.srcH = full.h;
        draft.preview = URL.createObjectURL(full.blob);
        unbusy2();
        if (full.cropped) toast2("AI\u306E\u7D75\u3068\u91CD\u306D\u3066\u898B\u6BD4\u3079\u3089\u308C\u308B\u3088\u3046\u306B\u3001\u5199\u771F\u306E\u7AEF\u3092\u5C11\u3057\u5207\u308A\u305D\u308D\u3048\u307E\u3057\u305F");
      } catch (e) {
        unbusy2();
        toast2(e.message || String(e), "ng");
      }
      render();
    }
    function pickBoard() {
      const list = Object.values(DB2.board || {}).filter((p) => p.path).sort((a, b) => (b.created || 0) - (a.created || 0));
      if (!list.length) return toast2("\u597D\u307F\u30BF\u30D6\u306B\u307E\u3060\u5199\u771F\u304C\u3042\u308A\u307E\u305B\u3093", "ng");
      const m = modal2("\u597D\u307F\u30BF\u30D6\u306E\u5199\u771F\u304B\u3089\u9078\u3076", `<div class="bdgrid">${list.map((p) => {
        var _a;
        return `<div class="bdtile" data-pb="${esc2(p.id)}"><div class="bdimg"><img data-th="${esc2(p.thumb)}" alt=""></div>${((_a = p.tags) == null ? void 0 : _a.mood) ? `<div class="bdmeta"><small>${esc2(p.tags.mood)}</small></div>` : ""}</div>`;
      }).join("")}</div>`);
      signed(list.map((p) => p.thumb)).then(() => $$2("img[data-th]", m).forEach((im) => {
        const u = urlOf(im.dataset.th);
        if (u) im.src = u;
      }));
      $$2("[data-pb]", m).forEach((b) => b.onclick = async () => {
        const p = DB2.board[b.dataset.pb];
        m.remove();
        try {
          busy2("\u5199\u771F\u3092\u958B\u3044\u3066\u3044\u307E\u3059\u2026");
          await signed([p.path]);
          const r = await fetch(urlOf(p.path));
          if (!r.ok) throw new Error("\u5199\u771F\u3092\u958B\u3051\u307E\u305B\u3093\u3067\u3057\u305F");
          const blob = await r.blob();
          unbusy2();
          await setSourceBlob(blob, { kind: "board", ref: p.id });
        } catch (e) {
          unbusy2();
          toast2(e.message || String(e), "ng");
        }
      });
    }
    function fromResult(p) {
      if (draft.preview) URL.revokeObjectURL(draft.preview);
      draft.src = { kind: "paint", ref: p.id, path: p.out };
      draft.srcThumb = p.outThumb || p.out;
      draft.srcW = p.outW;
      draft.srcH = p.outH;
      draft.preview = "";
      draft.parts = {};
      draft.note = "";
      open = null;
      render();
      $2("#v-paint .scroll").scrollTop = 0;
      toast2("\u3067\u304D\u305F\u7D75\u3092\u3082\u3068\u306B\u3001\u5225\u306E\u6240\u3092\u5909\u3048\u3089\u308C\u307E\u3059");
    }
    function sameSource(p) {
      if (draft.preview) URL.revokeObjectURL(draft.preview);
      draft.src = { ...p.src };
      draft.srcThumb = p.srcThumb;
      draft.srcW = p.srcW;
      draft.srcH = p.srcH;
      draft.preview = "";
      draft.parts = Object.fromEntries((p.parts || []).map((x) => {
        var _a, _b;
        return [x.k, { i: (_b = (_a = PART[x.k]) == null ? void 0 : _a.opts.findIndex((o) => o[0] === x.label)) != null ? _b : -1, color: x.color || "", text: x.text || "" }];
      }));
      draft.note = p.note || "";
      draft.quality = p.quality || "high";
      open = null;
      render();
      $2("#v-paint .scroll").scrollTop = 0;
    }
    function chosenParts() {
      return PARTS.map((P2) => {
        const d = draft.parts[P2.k];
        if (!d) return null;
        const o = d.i >= 0 ? P2.opts[d.i] : null;
        if (!o && !d.color && !d.text) return null;
        return { k: P2.k, name: P2.name, label: o ? o[0] : d.color ? "\u6307\u5B9A\u306E\u8272" : "\u81EA\u7531\u306B\u6307\u5B9A", en: o ? d.color ? `${o[1]}, but in the exact color given here instead of its usual color` : o[1] : "", color: d.color || "", text: d.text || "" };
      }).filter(Boolean);
    }
    function startFlow() {
      if (!draft.src) return toast2("\u5148\u306B\u5143\u306E\u5199\u771F\u3092\u9078\u3093\u3067\u304F\u3060\u3055\u3044", "ng");
      const parts = chosenParts();
      if (!parts.length) return toast2("\u5909\u3048\u308B\u6240\u30921\u3064\u4EE5\u4E0A\u9078\u3093\u3067\u304F\u3060\u3055\u3044", "ng");
      const e = estimate(draft.quality, draft.srcW, draft.srcH);
      modal2(
        "\u5857\u308A\u66FF\u3048\u307E\u3059\u304B\uFF1F",
        `
      <ul class="mtul">${parts.map((x) => `<li><b>${esc2(x.name)}</b>\uFF1A${esc2(x.label)}${x.color ? ` <span class="ptdot" style="background:${esc2(x.color)}"></span>` : ""}${x.text ? `\uFF08${esc2(x.text)}\uFF09` : ""}</li>`).join("")}</ul>
      <p class="hint"><b>\u6599\u91D1\uFF1A1\u56DE \u7D04${e.yen}\u5186</b>${e.avg ? `\uFF08\u3053\u308C\u307E\u3067\u306E\u5B9F\u969B\u306F\u5E73\u5747${e.avg}\u5186\uFF09` : ""}\u3002OpenAI\u306E\u753B\u50CFAI\u3092\u4F7F\u3046\u306E\u3067\u3001\u62BC\u3059\u305F\u3073\u306BOpenAI\u306E\u30A2\u30AB\u30A6\u30F3\u30C8\u306B\u6599\u91D1\u304C\u304B\u304B\u308A\u307E\u3059\u3002</p>
      <p class="hint">\u3067\u304D\u308B\u307E\u30671\u301C2\u5206\u307B\u3069\u304B\u304B\u308A\u307E\u3059\u3002\u5F85\u3064\u3042\u3044\u3060\u3001\u307B\u304B\u306E\u30BF\u30D6\u3092\u898B\u3066\u3044\u3066\u3082\u5927\u4E08\u592B\u3067\u3059\u3002</p>`,
        [["no", "\u3084\u3081\u308B", ""], ["go", `\u5857\u308A\u66FF\u3048\u308B\uFF08\u7D04${e.yen}\u5186\uFF09`, "pri"]],
        (a) => {
          if (a === "go") start(parts);
        }
      );
    }
    async function start(parts) {
      if (!X.session()) return toast2("\u30ED\u30B0\u30A4\u30F3\u3057\u3066\u304F\u3060\u3055\u3044\uFF08\u53F3\u4E0A\u306E\u2699\uFE0E\uFF09", "ng");
      if (!await ensureMember2()) return;
      const id = uid2();
      const p = {
        id,
        src: { ...draft.src },
        srcThumb: draft.srcThumb,
        srcW: draft.srcW,
        srcH: draft.srcH,
        parts: parts.map(({ k, label, en, color, text }) => ({ k, label, en, color, text })),
        note: draft.note.trim().slice(0, 300),
        quality: draft.quality,
        status: "pending",
        started: Date.now(),
        likes: [],
        memo: "",
        created: Date.now()
      };
      busy2("AI\u306B\u983C\u3093\u3067\u3044\u307E\u3059\u2026");
      try {
        if (!await touch2(p)) throw new Error("\u4FDD\u5B58\u3067\u304D\u307E\u305B\u3093\u3067\u3057\u305F\u3002\u30CD\u30C3\u30C8\u306B\u3064\u306A\u304C\u3063\u3066\u3044\u308B\u304B\u78BA\u8A8D\u3057\u3066\u304F\u3060\u3055\u3044");
        await callAI2({ action: "paint", id });
        unbusy2();
        toast2("\u5857\u308A\u66FF\u3048\u3092\u59CB\u3081\u307E\u3057\u305F\u30021\u301C2\u5206\u3067\u3067\u304D\u307E\u3059");
        open = id;
        render();
        $2("#v-paint .scroll").scrollTop = 0;
        watch();
      } catch (e) {
        unbusy2();
        p.status = "error";
        p.err = e.message || String(e);
        touch2(p);
        toast2("\u59CB\u3081\u3089\u308C\u307E\u305B\u3093\u3067\u3057\u305F\uFF1A" + p.err, "ng");
        render();
      }
    }
    async function retry(p) {
      const e = estimate(p.quality || "high", p.srcW, p.srcH);
      modal2("\u3082\u3046\u4E00\u5EA6\u4F5C\u308A\u307E\u3059\u304B\uFF1F", `<p class="hint">\u540C\u3058\u6761\u4EF6\u3067\u3082\u3046\u4E00\u5EA6\u4F5C\u308A\u307E\u3059\u30021\u56DE \u7D04${e.yen}\u5186\u304B\u304B\u308A\u307E\u3059\u3002</p>`, [["no", "\u3084\u3081\u308B", ""], ["go", `\u4F5C\u308B\uFF08\u7D04${e.yen}\u5186\uFF09`, "pri"]], async (a) => {
        if (a !== "go") return;
        p.status = "pending";
        p.started = Date.now();
        p.err = null;
        await touch2(p);
        try {
          await callAI2({ action: "paint", id: p.id });
          render();
          watch();
        } catch (er) {
          p.status = "error";
          p.err = er.message || String(er);
          touch2(p);
          toast2(p.err, "ng");
          render();
        }
      });
    }
    async function makeOutThumb(p) {
      try {
        await signed([p.out]);
        const r = await fetch(urlOf(p.out));
        if (!r.ok) return;
        const { im, u } = await loadImg(await r.blob());
        const c = document.createElement("canvas"), s = Math.min(1, THUMB_MAX / Math.max(im.naturalWidth, im.naturalHeight));
        c.width = Math.round(im.naturalWidth * s);
        c.height = Math.round(im.naturalHeight * s);
        const g = c.getContext("2d");
        g.imageSmoothingQuality = "high";
        g.drawImage(im, 0, 0, c.width, c.height);
        URL.revokeObjectURL(u);
        const b = await new Promise((res) => c.toBlob(res, "image/jpeg", 0.82));
        const path = `paint/${p.id}_out_t.jpg`;
        await upload(path, b);
        p.outThumb = path;
        touch2(p);
        if (X.view() === "paint" && !open) render();
      } catch (e) {
        console.warn(e);
      }
    }
    const sorted = () => Object.values(PT2()).sort((a, b) => (b.created || 0) - (a.created || 0));
    const yen = (n) => `${Math.round(n).toLocaleString("ja-JP")}\u5186`;
    async function render() {
      var _a, _b;
      const box = $2("#paints");
      if (!box) return;
      if (open && PT2()[open]) return renderOne(PT2()[open]);
      open = null;
      loadPrice().then(() => {
        const e1 = $2("#ptCostH"), e2 = $2("#ptCostM");
        if (e1) e1.textContent = `\u7D04${estimate("high", draft.srcW, draft.srcH).yen}\u5186`;
        if (e2) e2.textContent = `\u7D04${estimate("medium", draft.srcW, draft.srcH).yen}\u5186`;
      });
      const all = sorted(), ps = people();
      const spent = all.reduce((a, p) => {
        var _a2;
        return a + (((_a2 = p.cost) == null ? void 0 : _a2.yen) || 0);
      }, 0), nDone = all.filter((p) => p.status === "done").length;
      const pal = (((_b = (_a = DB2.boardMeta) == null ? void 0 : _a.summary) == null ? void 0 : _b.palette) || []).filter((c) => /^#[0-9a-f]{6}$/i.test(c.hex || ""));
      const eH = estimate("high", draft.srcW, draft.srcH), eM = estimate("medium", draft.srcW, draft.srcH);
      box.innerHTML = `
      <h1 class="pg">\u5185\u88C5\u306E\u5857\u308A\u66FF\u3048<small>${all.length || ""}</small></h1>
      <div class="card ptwarn"><b>\u6599\u91D1\u304C\u304B\u304B\u308A\u307E\u3059</b>\uFF1A\u300C\u5857\u308A\u66FF\u3048\u308B\u300D\u3092\u62BC\u3059\u305F\u3073\u306B\u3001OpenAI\u306E\u753B\u50CFAI\u306E\u6599\u91D1\uFF081\u56DE \u7D04${eH.yen}\u5186\u30FB\u6A19\u6E96\u306A\u3089\u7D04${eM.yen}\u5186\uFF09\u304COpenAI\u306E\u30A2\u30AB\u30A6\u30F3\u30C8\u306B\u304B\u304B\u308A\u307E\u3059\u3002${spent ? `\u3053\u308C\u307E\u3067${nDone}\u56DE\u3067\u7D04${yen(spent)}\u3002` : ""}</div>
      <div class="card">
        <h3>1. \u5143\u306E\u5199\u771F</h3>
        ${draft.src ? `<div class="ptsrc"><img id="ptSrcImg" alt=""><small class="hint">${draft.src.kind === "paint" ? "\u524D\u306B\u3067\u304D\u305F\u7D75\u3092\u3082\u3068\u306B\u3057\u307E\u3059" : draft.src.kind === "board" ? "\u597D\u307F\u30BF\u30D6\u306E\u5199\u771F" : esc2(draft.src.name || "")}${draft.srcW ? `\u30FB${draft.srcW}\xD7${draft.srcH}px` : ""}</small></div>` : `<p class="hint">\u4ECA\u306E\u5BB6\u3084\u30E2\u30C7\u30EB\u30CF\u30A6\u30B9\u306E\u90E8\u5C4B\u306E\u5199\u771F\u3092\u9078\u3093\u3067\u304F\u3060\u3055\u3044\u3002\u90E8\u5C4B\u5168\u4F53\u304C\u5199\u3063\u3066\u3044\u308B\u307B\u3069\u3001\u304D\u308C\u3044\u306B\u5F35\u308A\u66FF\u308F\u308A\u307E\u3059\u3002</p>`}
        <div class="btns"><label class="btn ${draft.src ? "" : "pri"}">\u5199\u771F\u3092\u9078\u3076<input type="file" id="ptFile" accept="image/*" hidden></label>${Object.keys(DB2.board || {}).length ? `<button class="btn" id="ptBoard">\u597D\u307F\u30BF\u30D6\u306E\u5199\u771F\u304B\u3089</button>` : ""}</div>
      </div>
      <div class="card form">
        <h3>2. \u5909\u3048\u308B\u6240\u3068\u3001\u8272\u30FB\u7D20\u6750</h3>
        <p class="hint">\u5909\u3048\u305F\u3044\u6240\u3060\u3051\u9078\u3093\u3067\u304F\u3060\u3055\u3044\u3002\u9078\u3070\u306A\u304B\u3063\u305F\u6240\u3068\u5BB6\u5177\u30FB\u7A93\u30FB\u7167\u660E\u306F\u305D\u306E\u307E\u307E\u6B8B\u3057\u307E\u3059\u3002</p>
        ${PARTS.map((P2) => partRow(P2, pal)).join("")}
        <div class="row"><label>\u5168\u4F53\u3078\u306E\u304A\u9858\u3044\uFF08\u3042\u308C\u3070\uFF09</label><input id="ptNote" value="${esc2(draft.note)}" placeholder="\u4F8B\uFF1A\u7167\u660E\u306F\u96FB\u7403\u8272\u306E\u307E\u307E\u3001\u6728\u76EE\u306F\u7D30\u304B\u3081"></div>
      </div>
      <div class="card">
        <h3>3. \u4ED5\u4E0A\u304C\u308A</h3>
        <div class="owners" id="ptQ"><button data-q="high" class="${draft.quality === "high" ? "on" : ""}">\u9AD8\u753B\u8CEA <small id="ptCostH">\u7D04${eH.yen}\u5186</small></button><button data-q="medium" class="${draft.quality === "medium" ? "on" : ""}">\u6A19\u6E96 <small id="ptCostM">\u7D04${eM.yen}\u5186</small></button></div>
        <p class="hint">\u3067\u304D\u308B\u7D75\u306F\u9577\u8FBA1536px\u3067\u3059\uFF08AI\u304C\u4F5C\u308C\u308B\u3044\u3061\u3070\u3093\u5927\u304D\u3044\u5927\u304D\u3055\uFF09\u3002\u5143\u306E\u5199\u771F\u306F\u9577\u8FBA2400px\u306E\u307E\u307E\u6B8B\u3057\u307E\u3059\u3002</p>
        <div class="btns"><button class="btn pri" id="ptGo">\u5857\u308A\u66FF\u3048\u308B\uFF08\u7D04${(draft.quality === "high" ? eH : eM).yen}\u5186\uFF09</button></div>
      </div>
      ${all.length ? `<h3 class="ptlh">\u3053\u308C\u307E\u3067\u306E\u5857\u308A\u66FF\u3048</h3><div class="bdgrid">${all.map(tile).join("")}</div>` : ""}
      <p class="hint" style="margin-top:12px">\u5199\u771F\u3068\u3067\u304D\u305F\u7D75\u306F\u5BB6\u65CF\u306E\u30A2\u30AB\u30A6\u30F3\u30C8\u3068\u3082\u5171\u6709\u3055\u308C\u307E\u3059\u3002${X.session() ? "" : "\u4F7F\u3046\u306B\u306F\u3001\u53F3\u4E0A\u306E\u2699\uFE0E\uFF08\u8A2D\u5B9A\uFF09\u3067\u30ED\u30B0\u30A4\u30F3\u3057\u3066\u304F\u3060\u3055\u3044\u3002"}</p>`;
      $2("#ptFile").onchange = (e) => {
        const f = e.target.files[0];
        if (f) setSourceBlob(f, { kind: "file", name: f.name });
      };
      const pb = $2("#ptBoard");
      if (pb) pb.onclick = pickBoard;
      $2("#ptNote").oninput = (e) => {
        draft.note = e.target.value;
      };
      $$2("#ptQ [data-q]").forEach((b) => b.onclick = () => {
        draft.quality = b.dataset.q;
        render();
      });
      $2("#ptGo").onclick = startFlow;
      bindParts(box);
      $$2("[data-po]", box).forEach((b) => b.onclick = () => {
        open = b.dataset.po;
        mode = "cmp";
        pos = 50;
        render();
        $2("#v-paint .scroll").scrollTop = 0;
      });
      $$2("[data-pl]", box).forEach((b) => b.onclick = (e) => {
        e.stopPropagation();
        like(PT2()[b.dataset.pl], b.dataset.n);
      });
      const si = $2("#ptSrcImg");
      if (si) {
        if (draft.preview) si.src = draft.preview;
        else {
          await signed([draft.srcThumb]);
          si.src = urlOf(draft.srcThumb);
        }
      }
      await signed(all.map((p) => p.outThumb || p.srcThumb));
      $$2("img[data-th]", box).forEach((im) => {
        const u = urlOf(im.dataset.th);
        if (u) im.src = u;
      });
      tickPending();
    }
    function partRow(P2, pal) {
      const d = draft.parts[P2.k] || { i: -1, color: "", text: "" };
      const on = d.i >= 0 || d.color || d.text;
      return `<div class="ptpart ${on ? "on" : ""}" data-pk="${P2.k}">
      <label>${esc2(P2.name)}</label>
      <div class="ptopts"><button data-pi="-1" class="${d.i < 0 ? "sel" : ""}">\u5909\u3048\u306A\u3044</button>${P2.opts.map((o, i) => `<button data-pi="${i}" class="${d.i === i ? "sel" : ""}"><span class="ptdot" style="background:${o[2]}"></span>${esc2(o[0])}</button>`).join("")}</div>
      ${on ? `<div class="ptmore">
        <span class="hint">\u8272\u3092\u6307\u5B9A\uFF1A</span><input type="color" data-pc value="${esc2(d.color || (d.i >= 0 ? P2.opts[d.i][2] : "#cccccc"))}"> ${d.color ? `<button class="tb" data-pcx>\u8272\u306E\u6307\u5B9A\u3092\u3084\u3081\u308B</button>` : ""}
        ${pal.length ? `<span class="hint" style="margin-left:6px">\u597D\u307F\u306E\u8272\uFF1A</span>${pal.map((c) => `<button class="ptpal" data-pp="${esc2(c.hex)}" title="${esc2(c.name)}" style="background:${esc2(c.hex)}"></button>`).join("")}` : ""}
        <input data-pt value="${esc2(d.text)}" placeholder="\u3072\u3068\u3053\u3068\uFF08\u4F8B\uFF1A\u3064\u3084\u6D88\u3057\u3001\u5E45\u5E83\u306E\u677F\u3001\u30BF\u30A4\u30EB\u306F\u5927\u5224\uFF09">
      </div>` : ""}
    </div>`;
    }
    function bindParts(box) {
      $$2(".ptpart", box).forEach((row) => {
        const k = row.dataset.pk, get = () => {
          var _a;
          return (_a = draft.parts)[k] || (_a[k] = { i: -1, color: "", text: "" });
        };
        $$2("[data-pi]", row).forEach((b) => b.onclick = () => {
          const d = get();
          d.i = +b.dataset.pi;
          if (d.i < 0) {
            delete draft.parts[k];
          } else d.color = "";
          render();
        });
        const c = $2("[data-pc]", row);
        if (c) c.onchange = (e) => {
          get().color = e.target.value;
          render();
        };
        const cx = $2("[data-pcx]", row);
        if (cx) cx.onclick = () => {
          get().color = "";
          render();
        };
        $$2("[data-pp]", row).forEach((b) => b.onclick = () => {
          get().color = b.dataset.pp;
          render();
        });
        const t = $2("[data-pt]", row);
        if (t) t.oninput = (e) => {
          get().text = e.target.value.slice(0, 200);
        };
      });
    }
    const specText = (p) => (p.parts || []).map((x) => {
      var _a;
      return `${((_a = PART[x.k]) == null ? void 0 : _a.name.replace(/（.*）/, "")) || x.k}\uFF1A${x.label}`;
    }).join("\u30FB");
    function tile(p) {
      const ps = people();
      return `<div class="bdtile" data-po="${esc2(p.id)}">
      <div class="bdimg"><img data-th="${esc2(p.outThumb || p.srcThumb)}" alt="" loading="lazy">
        ${p.status === "pending" ? `<span class="tag ptpend">\u4F5C\u6210\u4E2D <span data-pend="${esc2(p.id)}"></span></span>` : p.status === "error" ? `<span class="tag sell bdun">\u3067\u304D\u307E\u305B\u3093\u3067\u3057\u305F</span>` : ""}</div>
      <div class="bdmeta"><small>${esc2(specText(p))}</small>
        ${p.status === "done" ? `<div class="bdlikes">${ps.map((n) => `<button data-pl="${esc2(p.id)}" data-n="${esc2(n)}" class="${(p.likes || []).includes(n) ? "on" : ""}">\u2665 ${esc2(n)}</button>`).join("")}</div>` : ""}</div>
    </div>`;
    }
    function like(p, n) {
      if (!p) return;
      const s = new Set(p.likes || []);
      s.has(n) ? s.delete(n) : s.add(n);
      p.likes = [...s];
      touch2(p);
      render();
    }
    async function download(path, name) {
      try {
        const { data, error } = await X.sb().storage.from("house-builder").createSignedUrl(path, 600, { download: name });
        if (error) throw error;
        const a = document.createElement("a");
        a.href = data.signedUrl;
        a.download = name;
        document.body.appendChild(a);
        a.click();
        a.remove();
      } catch (e) {
        toast2("\u4FDD\u5B58\u3067\u304D\u307E\u305B\u3093\u3067\u3057\u305F\uFF1A" + (e.message || e), "ng");
      }
    }
    async function renderOne(p) {
      var _a, _b;
      const box = $2("#paints"), ps = people();
      const sibs = sorted().filter((q) => {
        var _a2, _b2;
        return q.id !== p.id && ((_a2 = q.src) == null ? void 0 : _a2.path) === ((_b2 = p.src) == null ? void 0 : _b2.path) && q.status === "done";
      });
      const done = p.status === "done";
      box.innerHTML = `
      <div class="btns" style="margin:0 0 10px"><button class="btn" id="ptBack">\u2039 \u4E00\u89A7</button>
        ${done ? `<div class="seg" id="ptMode">${[["cmp", "\u91CD\u306D\u3066\u304F\u3089\u3079\u308B"], ["side", "\u4E26\u3079\u308B"], ["after", "\u5857\u308A\u66FF\u3048\u5F8C"], ["before", "\u5143\u306E\u5199\u771F"]].map(([k, l]) => `<button data-m="${k}" class="${mode === k ? "on" : ""}">${l}</button>`).join("")}</div>` : ""}</div>
      ${done ? viewer(p) : p.status === "pending" ? `<div class="card"><p><b>\u4F5C\u3063\u3066\u3044\u307E\u3059\u2026</b> <span data-pend="${esc2(p.id)}"></span></p><p class="hint">1\u301C2\u5206\u307B\u3069\u3067\u3067\u304D\u307E\u3059\u3002\u307B\u304B\u306E\u30BF\u30D6\u3092\u898B\u3066\u3044\u3066\u3082\u5927\u4E08\u592B\u3067\u3059\u3002</p><div class="ptsrc"><img data-full="${esc2(p.srcThumb)}" alt=""></div></div>` : `<div class="card"><p><b>\u3067\u304D\u307E\u305B\u3093\u3067\u3057\u305F</b></p><p class="hint">${esc2(p.err || "")}</p><div class="btns"><button class="btn pri" id="ptRetry">\u3082\u3046\u4E00\u5EA6\u4F5C\u308B</button></div></div>`}
      <div class="card">
        <h3>\u5909\u3048\u305F\u6240</h3>
        <ul class="mtul">${(p.parts || []).map((x) => {
        var _a2;
        return `<li><b>${esc2(((_a2 = PART[x.k]) == null ? void 0 : _a2.name) || x.k)}</b>\uFF1A${esc2(x.label)}${x.color ? ` <span class="ptdot" style="background:${esc2(x.color)}"></span>${esc2(x.color)}` : ""}${x.text ? `\uFF08${esc2(x.text)}\uFF09` : ""}</li>`;
      }).join("")}</ul>
        ${p.note ? `<p class="hint">\u304A\u9858\u3044\uFF1A${esc2(p.note)}</p>` : ""}
        ${done ? `<div class="bdlikes big" style="margin-top:8px">${ps.map((n) => `<button data-pl="${esc2(p.id)}" data-n="${esc2(n)}" class="${(p.likes || []).includes(n) ? "on" : ""}">\u2665 ${esc2(n)}</button>`).join("")}</div>
        <div class="form" style="margin-top:8px"><div class="row"><label>\u30E1\u30E2</label><input id="ptMemo" value="${esc2(p.memo || "")}" placeholder="\u4F8B\uFF1A\u5E8A\u306F\u3044\u3044\u3051\u3069\u58C1\u306F\u3082\u3046\u5C11\u3057\u660E\u308B\u304F"></div></div>` : ""}
        <p class="hint">${p.quality === "medium" ? "\u6A19\u6E96" : "\u9AD8\u753B\u8CEA"}${((_a = p.cost) == null ? void 0 : _a.yen) ? `\u30FB\u6599\u91D1 \u7D04${p.cost.yen}\u5186` : ""}${p.created ? `\u30FB${new Date(p.created).toLocaleString("ja-JP", { month: "numeric", day: "numeric", hour: "2-digit", minute: "2-digit" })}` : ""}</p>
      </div>
      ${sibs.length ? `<div class="card"><h3>\u540C\u3058\u5199\u771F\u306E\u307B\u304B\u306E\u5857\u308A\u66FF\u3048</h3><div class="ptsibs">${sibs.map((q) => `<button data-po="${esc2(q.id)}"><img data-th="${esc2(q.outThumb || q.srcThumb)}" alt=""><small>${esc2(specText(q))}</small></button>`).join("")}</div></div>` : ""}
      <div class="btns">
        ${done ? `<button class="btn" id="ptDl">\u7AEF\u672B\u306B\u4FDD\u5B58</button><button class="btn" id="ptAgain">\u3053\u308C\u3092\u3082\u3068\u306B\u5225\u306E\u6240\u3082\u5909\u3048\u308B</button>` : ""}
        <button class="btn" id="ptSame">\u540C\u3058\u5199\u771F\u3067\u6761\u4EF6\u3092\u5909\u3048\u308B</button>
        <button class="btn danger" id="ptDel">\u6D88\u3059</button>
      </div>`;
      $2("#ptBack").onclick = () => {
        open = null;
        render();
      };
      $$2("#ptMode [data-m]").forEach((b) => b.onclick = () => {
        mode = b.dataset.m;
        render();
      });
      $$2("[data-pl]", box).forEach((b) => b.onclick = () => like(p, b.dataset.n));
      $$2("[data-po]", box).forEach((b) => b.onclick = () => {
        open = b.dataset.po;
        render();
        $2("#v-paint .scroll").scrollTop = 0;
      });
      const mm2 = $2("#ptMemo");
      if (mm2) mm2.onchange = (e) => {
        p.memo = e.target.value.trim().slice(0, 200);
        touch2(p);
      };
      const rt2 = $2("#ptRetry");
      if (rt2) rt2.onclick = () => retry(p);
      const dl = $2("#ptDl");
      if (dl) dl.onclick = () => download(p.out, `\u5857\u308A\u66FF\u3048_${p.id}.png`);
      const ag = $2("#ptAgain");
      if (ag) ag.onclick = () => fromResult(p);
      $2("#ptSame").onclick = () => sameSource(p);
      $2("#ptDel").onclick = () => modal2("\u3053\u306E\u5857\u308A\u66FF\u3048\u3092\u6D88\u3057\u307E\u3059\u304B\uFF1F", `<p class="hint">\u5BB6\u65CF\u306E\u30A2\u30AB\u30A6\u30F3\u30C8\u304B\u3089\u3082\u6D88\u3048\u307E\u3059\u3002\u5143\u306E\u5199\u771F\u306F\u307B\u304B\u306E\u5857\u308A\u66FF\u3048\u3067\u4F7F\u3063\u3066\u3044\u308C\u3070\u6B8B\u3057\u307E\u3059\u3002</p>`, [["no", "\u3084\u3081\u308B", ""], ["go", "\u6D88\u3059", "danger"]], async (a) => {
        var _a2, _b2;
        if (a !== "go") return;
        delete PT2()[p.id];
        saveDB2();
        push(p.id);
        open = null;
        const still = Object.values(PT2()).some((q) => {
          var _a3, _b3;
          return ((_a3 = q.src) == null ? void 0 : _a3.path) === ((_b3 = p.src) == null ? void 0 : _b3.path);
        });
        const rm = [p.out, p.outThumb, ...still || ((_a2 = p.src) == null ? void 0 : _a2.kind) === "paint" ? [] : [(_b2 = p.src) == null ? void 0 : _b2.path, p.srcThumb]].filter(Boolean);
        if (X.sb() && X.session() && rm.length) await X.sb().storage.from("house-builder").remove(rm).catch(() => {
        });
        toast2("\u6D88\u3057\u307E\u3057\u305F");
        render();
      });
      const rng = $2("#ptRng");
      if (rng) rng.oninput = (e) => {
        pos = +e.target.value;
        const a = $2("#ptA"), bar = $2("#ptBar");
        if (a) {
          a.style.clipPath = `inset(0 0 0 ${pos}%)`;
          a.style.webkitClipPath = a.style.clipPath;
        }
        if (bar) bar.style.left = `${pos}%`;
      };
      await signed([(_b = p.src) == null ? void 0 : _b.path, p.out, p.srcThumb, ...sibs.map((q) => q.outThumb || q.srcThumb)]);
      $$2("img[data-full]", box).forEach((im) => {
        const u = urlOf(im.dataset.full);
        if (u) im.src = u;
      });
      $$2("img[data-th]", box).forEach((im) => {
        const u = urlOf(im.dataset.th);
        if (u) im.src = u;
      });
      tickPending();
      if (done && !p.outThumb) makeOutThumb(p);
    }
    function viewer(p) {
      const pad = (p.outH || 2) / (p.outW || 3) * 100;
      if (mode === "side") return `<div class="ptside"><figure><img data-full="${esc2(p.src.path)}" alt=""><figcaption>\u5143\u306E\u5199\u771F</figcaption></figure><figure><img data-full="${esc2(p.out)}" alt=""><figcaption>\u5857\u308A\u66FF\u3048\u5F8C</figcaption></figure></div>`;
      if (mode === "before" || mode === "after") return `<div class="bdbig"><img data-full="${esc2(mode === "before" ? p.src.path : p.out)}" alt=""></div>`;
      return `<div class="ptcmp" style="padding-top:${pad.toFixed(2)}%">
      <img data-full="${esc2(p.src.path)}" alt="\u5143\u306E\u5199\u771F"><img id="ptA" data-full="${esc2(p.out)}" alt="\u5857\u308A\u66FF\u3048\u5F8C" style="clip-path:inset(0 0 0 ${pos}%);-webkit-clip-path:inset(0 0 0 ${pos}%)">
      <div class="ptbar" id="ptBar" style="left:${pos}%"></div><span class="ptlab l">\u5143</span><span class="ptlab r">\u5857\u308A\u66FF\u3048\u5F8C</span>
      <input type="range" id="ptRng" min="0" max="100" value="${pos}" aria-label="\u304F\u3089\u3079\u308B\u4F4D\u7F6E">
    </div><p class="hint" style="text-align:center">\u5DE6\u53F3\u306B\u306A\u305E\u308B\u3068\u3001\u5143\u306E\u5199\u771F\u3068\u5857\u308A\u66FF\u3048\u5F8C\u3092\u304F\u3089\u3079\u3089\u308C\u307E\u3059</p>`;
    }
    return { render, pull, watch };
  }

  // layout.js
  var RES = 0.05;
  var HALF = WT / 2;
  var CAP = 2;
  var NG_W = 0.45;
  var WARN_W = 0.6;
  var MIN_PASS = 0.2;
  var ACC = {
    sofa: { faces: ["front"], min: 0.3, ok: 0.45, why: "\u5EA7\u308B\u30FB\u30ED\u30FC\u30C6\u30FC\u30D6\u30EB\u3068\u306E\u9593" },
    bed: { faces: ["left", "right"], any: true, min: 0.5, ok: 0.6, why: "\u30D9\u30C3\u30C9\u306E\u6A2A\u306B\u7ACB\u3064\u30FB\u30B7\u30FC\u30C4\u3092\u66FF\u3048\u308B" },
    dining: { faces: ["front", "back"], min: 0.6, ok: 0.75, why: "\u3044\u3059\u3092\u5F15\u3044\u3066\u5EA7\u308B" },
    desk: { faces: ["front"], min: 0.6, ok: 0.75, why: "\u3044\u3059\u3092\u5F15\u3044\u3066\u5EA7\u308B" },
    fridge: { faces: ["front"], min: 0.7, ok: 0.9, why: "\u6249\u3092\u958B\u3051\u3066\u524D\u306B\u7ACB\u3064" },
    washer: { faces: ["front"], min: 0.6, ok: 0.75, why: "\u3075\u305F\u3092\u958B\u3051\u3066\u6D17\u6FEF\u7269\u3092\u51FA\u3057\u5165\u308C" },
    kitchen: { faces: ["front"], min: 0.8, ok: 0.9, why: "\u6599\u7406\u3092\u3059\u308B\u901A\u8DEF" },
    cupboard: { faces: ["front"], min: 0.6, ok: 0.9, why: "\u5F15\u304D\u51FA\u3057\u30FB\u6249\u3092\u958B\u3051\u3066\u524D\u306B\u7ACB\u3064" },
    wardrobe: { faces: ["front"], min: 0.6, ok: 0.9, why: "\u5F15\u304D\u51FA\u3057\u30FB\u6249\u3092\u958B\u3051\u3066\u524D\u306B\u7ACB\u3064" },
    shelf: { faces: ["front"], min: 0.45, ok: 0.6, why: "\u672C\u3084\u7269\u3092\u51FA\u3057\u5165\u308C" },
    tv: { faces: ["front"], min: 0.3, ok: 0.45, why: "\u5F15\u304D\u51FA\u3057\u30FB\u914D\u7DDA" },
    vanity: { faces: ["front"], min: 0.6, ok: 0.75, why: "\u9854\u3092\u6D17\u3046\u30FB\u6B6F\u3092\u307F\u304C\u304F" },
    toilet: { faces: ["front"], min: 0.45, ok: 0.6, why: "\u5EA7\u308B\u30FB\u7ACB\u3061\u4E0A\u304C\u308B" },
    piano: { faces: ["front"], min: 0.8, ok: 1, why: "\u3044\u3059\u3092\u7F6E\u3044\u3066\u5F3E\u304F" },
    mirror: { faces: ["front"], min: 0.6, ok: 1, why: "\u96E2\u308C\u3066\u5168\u8EAB\u3092\u898B\u308B" }
  };
  var FACE = { front: [0, 1], back: [0, -1], left: [-1, 0], right: [1, 0] };
  var SKIP_OBST = /* @__PURE__ */ new Set(["car", "carK"]);
  var OPEN_T = ["\u7384\u95A2", "\u30DB\u30FC\u30EB", "\u5ECA\u4E0B", "\u968E\u6BB5", "LDK", "\u30EA\u30D3\u30F3\u30B0", "\u30C0\u30A4\u30CB\u30F3\u30B0", "\u30AD\u30C3\u30C1\u30F3"];
  var NO_ENTER = ["\u7384\u95A2", "\u968E\u6BB5", "\u5439\u629C", "\u53CE\u7D0D", "SIC", "\u30D1\u30F3\u30C8\u30EA\u30FC", "\u5099\u84C4\u5009\u5EAB", "\u84C4\u96FB\u6C60\u7F6E\u5834", "\u5B85\u914D\u30DC\u30C3\u30AF\u30B9", "\u5C0F\u5C4B\u88CF\u53CE\u7D0D"];
  var kindOf = (o) => (o.inv && INV[o.inv] ? INV[o.inv].kind : o.kind) || "";
  function accOf(o) {
    const k = String(kindOf(o));
    if (k.startsWith("custom:")) return null;
    if (/^sofa/.test(k)) return ACC.sofa;
    if (/^bed/.test(k)) return ACC.bed;
    if (/^dining/.test(k)) return ACC.dining;
    if (/^kitchen/.test(k)) return ACC.kitchen;
    return ACC[k] || null;
  }
  var cm = (m) => Math.round(m * 100);
  var rotV = ([x, y], deg) => {
    const a = deg * Math.PI / 180, c = Math.round(Math.cos(a) * 1e6) / 1e6, s = Math.round(Math.sin(a) * 1e6) / 1e6;
    return [x * c - y * s, x * s + y * c];
  };
  function prep(p, fi) {
    const f = p.floors[fi] || { rooms: [], furn: [], open: [] };
    const rooms = f.rooms.filter((r) => !isOut(r) && r.type !== "\u5439\u629C");
    const fs = f.furn.filter((o) => !SKIP_OBST.has(o.kind) && !SKIP_OBST.has(kindOf(o)));
    const boxes = fs.map((o, i) => ({ o, i, b: fbox(o), d: fdim(o) }));
    const doors = f.open.map((o, i) => ({ o, i, d: odim(o) })).filter((x) => x.d.t !== "win");
    const wins = f.open.map((o) => ({ o, d: odim(o) })).filter((x) => x.d.t === "win");
    const opens = [];
    const OT = (r) => OPEN_T.includes(r.type), near = (a, b) => Math.abs(a - b) < 5e-3;
    for (let i = 0; i < rooms.length; i++) for (let j = i + 1; j < rooms.length; j++) {
      const A = rooms[i], B = rooms[j];
      if (!OT(A) || !OT(B)) continue;
      for (const [dir, c, a, b] of [
        ["h", near(A.y + A.h, B.y) ? B.y : near(B.y + B.h, A.y) ? A.y : null, Math.max(A.x, B.x), Math.min(A.x + A.w, B.x + B.w)],
        ["v", near(A.x + A.w, B.x) ? B.x : near(B.x + B.w, A.x) ? A.x : null, Math.max(A.y, B.y), Math.min(A.y + A.h, B.y + B.h)]
      ]) {
        if (c === null || b - a < 0.3) continue;
        const hasDoor = f.open.some((o) => odim(o).t !== "win" && ((o.rot || 0) % 180 + 180) % 180 === 0 === (dir === "h") && Math.abs((dir === "h" ? o.y : o.x) - c) < 0.16 && (dir === "h" ? o.x : o.y) > a && (dir === "h" ? o.x : o.y) < b);
        if (!hasDoor) opens.push({ dir, c, a, b, names: [A.name, B.name] });
      }
    }
    const holes = (dir, c) => opens.filter((q) => q.dir === dir && Math.abs(q.c - c) < 5e-3).map((q) => [q.a, q.b]).concat(doors.filter(({ o }) => ((o.rot || 0) % 180 + 180) % 180 === 0 === (dir === "h") && Math.abs((dir === "h" ? o.y : o.x) - c) < 0.16).map(({ o, d }) => {
      const m = dir === "h" ? o.x : o.y;
      return [m - d.w / 2, m + d.w / 2];
    }));
    const pieces = [];
    for (const s of wallSegs(rooms)) {
      let parts = [[s.s, s.e]];
      for (const [a, b] of holes(s.dir, s.c)) parts = parts.flatMap(([x, y]) => b <= x || a >= y ? [[x, y]] : [[x, a], [b, y]].filter(([u, v]) => v - u > 5e-3));
      for (const [a, b] of parts) pieces.push({ dir: s.dir, c: s.c, s: a, e: b });
    }
    const roomAt = (x, y) => rooms.find((r) => x > r.x && x < r.x + r.w && y > r.y && y < r.y + r.h) || null;
    return { f, rooms, fs, boxes, doors, wins, pieces, roomAt, opens };
  }
  function ray(ctx, x, y, dx, dy, self) {
    let best = CAP, by = "";
    const along = dx !== 0, pp = along ? y : x, q0 = along ? x : y, sg = along ? dx : dy;
    for (const { b, d, i } of ctx.boxes) {
      if (i === self) continue;
      const lo = along ? b.x : b.y, hi = lo + (along ? b.w : b.h), plo = along ? b.y : b.x, phi = plo + (along ? b.h : b.w);
      if (pp <= plo + 1e-4 || pp >= phi - 1e-4) continue;
      if (sg > 0 ? hi <= q0 + 1e-4 : lo >= q0 - 1e-4) continue;
      const dd = Math.max(0, sg > 0 ? lo - q0 : q0 - hi);
      if (dd < best) {
        best = dd;
        by = d.n;
      }
    }
    for (const w of ctx.pieces) {
      if (w.dir !== (along ? "v" : "h")) continue;
      if (pp <= w.s + 1e-4 || pp >= w.e - 1e-4) continue;
      if (sg > 0 ? w.c + HALF <= q0 + 1e-4 : w.c - HALF >= q0 - 1e-4) continue;
      const dd = Math.max(0, sg > 0 ? w.c - HALF - q0 : q0 - (w.c + HALF));
      if (dd < best) {
        best = dd;
        by = "\u58C1";
      }
    }
    return { d: best, by };
  }
  function faceDepth(ctx, it, face) {
    const { b } = it;
    const [dx, dy] = rotV(FACE[face], it.o.rot || 0);
    const along = dx !== 0;
    const s0 = along ? b.y : b.x, s1 = s0 + (along ? b.h : b.w), q = along ? dx > 0 ? b.x + b.w : b.x : dy > 0 ? b.y + b.h : b.y;
    const n = Math.max(1, Math.round((s1 - s0) / RES)), st = (s1 - s0) / n;
    const smp = [];
    for (let k = 0; k < n; k++) {
      const t = s0 + (k + 0.5) * st;
      smp.push(along ? ray(ctx, q, t, dx, 0, it.i) : ray(ctx, t, q, 0, dy, it.i));
    }
    const U = Math.min(s1 - s0, 0.6), m = Math.max(1, Math.min(n, Math.round(U / st)));
    let best = { d: -1, by: "", k: 0 };
    for (let k = 0; k + m <= n; k++) {
      let mn = Infinity, by = "";
      for (let j = k; j < k + m; j++) if (smp[j].d < mn) {
        mn = smp[j].d;
        by = smp[j].by;
      }
      if (mn > best.d) best = { d: mn, by, k };
    }
    const a = s0 + best.k * st, e = a + m * st;
    return { d: best.d, by: best.by, dx, dy, q, s0, s1, a, e, along };
  }
  function grid(ctx) {
    const { rooms, boxes, doors, pieces } = ctx;
    if (!rooms.length) return null;
    const X0 = Math.min(...rooms.map((r) => r.x)) - 0.15, Y0 = Math.min(...rooms.map((r) => r.y)) - 0.15;
    const nx = Math.ceil((Math.max(...rooms.map((r) => r.x + r.w)) + 0.15 - X0) / RES), ny = Math.ceil((Math.max(...rooms.map((r) => r.y + r.h)) + 0.15 - Y0) / RES);
    const N = nx * ny;
    const free = new Uint8Array(N), own = new Int16Array(N).fill(-3), doorW = new Float32Array(N);
    const cx = (i) => X0 + (i % nx + 0.5) * RES, cy = (i) => Y0 + (Math.floor(i / nx) + 0.5) * RES;
    const rng = (a, b, n) => [Math.max(0, Math.ceil(a / RES - 0.5)), Math.min(n - 1, Math.floor(b / RES - 0.5))];
    const fill = (x0, y0, x1, y1, fn) => {
      const [i0, i1] = rng(x0 - X0, x1 - X0, nx), [j0, j1] = rng(y0 - Y0, y1 - Y0, ny);
      for (let j = j0; j <= j1; j++) for (let i = i0; i <= i1; i++) fn(j * nx + i);
    };
    for (const r of rooms) fill(r.x, r.y, r.x + r.w, r.y + r.h, (i) => {
      free[i] = 1;
      own[i] = -1;
    });
    for (const w of pieces) w.dir === "h" ? fill(w.s - HALF, w.c - HALF, w.e + HALF, w.c + HALF, (i) => {
      free[i] = 0;
      own[i] = -2;
    }) : fill(w.c - HALF, w.s - HALF, w.c + HALF, w.e + HALF, (i) => {
      free[i] = 0;
      own[i] = -2;
    });
    for (const { o, d } of doors) {
      const hz = ((o.rot || 0) % 180 + 180) % 180 === 0, a = (hz ? o.x : o.y) - d.w / 2, b = a + d.w, c = hz ? o.y : o.x;
      const inR = (x, y) => rooms.some((r) => x > r.x - 1e-6 && x < r.x + r.w + 1e-6 && y > r.y - 1e-6 && y < r.y + r.h + 1e-6);
      (hz ? (fn) => fill(a + 0.01, c - HALF - 0.01, b - 0.01, c + HALF + 0.01, fn) : (fn) => fill(c - HALF - 0.01, a + 0.01, c + HALF + 0.01, b - 0.01, fn))((i) => {
        if (!inR(cx(i), cy(i))) return;
        free[i] = 1;
        own[i] = -1;
        doorW[i] = Math.max(doorW[i], d.w);
      });
    }
    for (const { b, i: k } of boxes) fill(b.x + 1e-4, b.y + 1e-4, b.x + b.w - 1e-4, b.y + b.h - 1e-4, (i) => {
      free[i] = 0;
      own[i] = k;
    });
    const INF = 1e12, d2 = new Float64Array(N);
    for (let i = 0; i < N; i++) d2[i] = free[i] ? INF : 0;
    const L = Math.max(nx, ny), f1 = new Float64Array(L), d1 = new Float64Array(L), v = new Int32Array(L), z = new Float64Array(L + 1);
    const pass = (n, get, set) => {
      for (let q = 0; q < n; q++) f1[q] = get(q);
      let k = 0;
      v[0] = 0;
      z[0] = -INF;
      z[1] = INF;
      for (let q = 1; q < n; q++) {
        let s = (f1[q] + q * q - (f1[v[k]] + v[k] * v[k])) / (2 * q - 2 * v[k]);
        while (s <= z[k]) {
          k--;
          s = (f1[q] + q * q - (f1[v[k]] + v[k] * v[k])) / (2 * q - 2 * v[k]);
        }
        k++;
        v[k] = q;
        z[k] = s;
        z[k + 1] = INF;
      }
      k = 0;
      for (let q = 0; q < n; q++) {
        while (z[k + 1] < q) k++;
        const r = v[k];
        d1[q] = (q - r) * (q - r) + f1[r];
      }
      for (let q = 0; q < n; q++) set(q, d1[q]);
    };
    for (let i = 0; i < nx; i++) pass(ny, (q) => d2[q * nx + i], (q, val) => {
      d2[q * nx + i] = val;
    });
    for (let j = 0; j < ny; j++) pass(nx, (q) => d2[j * nx + q], (q, val) => {
      d2[j * nx + q] = val;
    });
    const W = new Float32Array(N);
    for (let i = 0; i < N; i++) if (free[i]) {
      W[i] = Math.max(0, (2 * Math.sqrt(d2[i]) - 1) * RES);
      if (doorW[i]) W[i] = Math.max(W[i], doorW[i]);
    }
    return { nx, ny, N, X0, Y0, free, own, W, cx, cy, fill, doorW };
  }
  function widest(g, starts) {
    const { N, nx, free, W } = g;
    const bw = new Float32Array(N).fill(-1), par = new Int32Array(N).fill(-1), ds = new Float32Array(N).fill(1e9);
    const hk = [], hv = [];
    const push = (key2, i) => {
      hk.push(key2);
      hv.push(i);
      let c = hk.length - 1;
      while (c > 0) {
        const p2 = c - 1 >> 1;
        if (hk[p2] >= hk[c]) break;
        [hk[p2], hk[c]] = [hk[c], hk[p2]];
        [hv[p2], hv[c]] = [hv[c], hv[p2]];
        c = p2;
      }
    };
    const pop = () => {
      const k = hk[0], i = hv[0], lk = hk.pop(), li = hv.pop();
      if (hk.length) {
        hk[0] = lk;
        hv[0] = li;
        let c = 0;
        for (; ; ) {
          const l = 2 * c + 1, r = l + 1;
          let m = c;
          if (l < hk.length && hk[l] > hk[m]) m = l;
          if (r < hk.length && hk[r] > hk[m]) m = r;
          if (m === c) break;
          [hk[m], hk[c]] = [hk[c], hk[m]];
          [hv[m], hv[c]] = [hv[c], hv[m]];
          c = m;
        }
      }
      return [k, i];
    };
    const key = (i) => bw[i] - ds[i] * 1e-5;
    for (const s of starts) if (free[s] && W[s] >= MIN_PASS && W[s] > bw[s]) {
      bw[s] = W[s];
      ds[s] = 0;
      push(key(s), s);
    }
    const nb = [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [1, -1], [-1, 1], [-1, -1]];
    while (hk.length) {
      const [k, i] = pop();
      if (k < key(i) - 1e-9) continue;
      const x = i % nx, y = (i - x) / nx;
      for (const [ax, ay] of nb) {
        const X = x + ax, Y = y + ay;
        if (X < 0 || Y < 0 || X >= nx || Y >= g.ny) continue;
        const j = Y * nx + X;
        if (!free[j] || W[j] < MIN_PASS) continue;
        if (ax && ay && (!free[y * nx + X] || !free[Y * nx + x])) continue;
        const c = Math.min(bw[i], W[j]), dd = ds[i] + (ax && ay ? 1.414 : 1);
        if (c > bw[j] + 1e-6 || Math.abs(c - bw[j]) <= 1e-6 && dd < ds[j] - 1e-6) {
          bw[j] = c;
          ds[j] = dd;
          par[j] = i;
          push(key(j), j);
        }
      }
    }
    return { bw, par };
  }
  function bfs(g, seeds, ok, stop) {
    const { nx, ny, free } = g, seen = new Int32Array(g.N).fill(-2), q = [];
    for (const s of seeds) if (free[s] && ok(s) && seen[s] === -2) {
      seen[s] = -1;
      q.push(s);
    }
    for (let h = 0; h < q.length; h++) {
      const i = q[h];
      if (stop && stop(i)) return { seen, end: i };
      const x = i % nx, y = (i - x) / nx;
      for (const [ax, ay] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
        const X = x + ax, Y = y + ay;
        if (X < 0 || Y < 0 || X >= nx || Y >= ny) continue;
        const j = Y * nx + X;
        if (seen[j] !== -2 || !free[j] || !ok(j)) continue;
        seen[j] = i;
        q.push(j);
      }
    }
    return { seen, end: -1 };
  }
  function neckCell(g, path, t, b) {
    const { W } = g, e = 0.012;
    g.aCache || (g.aCache = /* @__PURE__ */ new Map());
    const kk = Math.round(b * 1e3);
    let A = g.aCache.get(kk);
    if (!A) {
      A = bfs(g, g.starts, (i) => W[i] > b + e).seen;
      g.aCache.set(kk, A);
    }
    const r = bfs(g, [t], (i) => W[i] >= b - e, (i) => A[i] !== -2);
    if (r.end < 0) return -1;
    const cells = [];
    for (let i = r.end; i >= 0; i = r.seen[i]) if (W[i] < b + e) cells.push(i);
    return cells;
  }
  function neck(g, path, t, ctx) {
    let i = t, m = Infinity, at = t;
    const { W } = g;
    while (i >= 0) {
      if (W[i] < m - 1e-6) {
        m = W[i];
        at = i;
      }
      i = path.par[i];
    }
    const cs = neckCell(g, path, t, path.bw[t]);
    const cand = cs.length ? cs.filter((_, k) => k % Math.max(1, Math.floor(cs.length / 40)) === 0) : [at];
    let best = null;
    for (const c of cand) {
      const q = sides(g, c, ctx);
      if (!best || q.two && !best.two || q.two === best.two && q.w < best.w) best = q;
    }
    return best;
  }
  function sides(g, at, ctx) {
    const m = g.W[at], x = g.cx(at), y = g.cy(at), R = Math.min(1.2, m / 2 + 0.15), near = [];
    const nm = (o) => o >= 0 ? ctx.boxes[o].d.n : "\u58C1";
    g.fill(x - R, y - R, x + R, y + R, (j) => {
      if (g.free[j]) return;
      const vx = g.cx(j) - x, vy = g.cy(j) - y, dd = Math.hypot(vx, vy);
      if (dd <= R) near.push({ dd, vx, vy, o: g.own[j] });
    });
    near.sort((a, b) => a.dd - b.dd);
    const A = near[0], B = A && near.find((q) => q.vx * A.vx + q.vy * A.vy < -0.3 * q.dd * A.dd);
    const pt = (q) => q ? [x + q.vx * (1 - RES / 2 / Math.max(q.dd, RES)), y + q.vy * (1 - RES / 2 / Math.max(q.dd, RES))] : null;
    let w = m, pa = pt(A), pb = pt(B), two = false;
    if (A && B) {
      const rect = (q) => {
        if (q.o >= 0) return ctx.boxes[q.o].b;
        const px = x + q.vx, py = y + q.vy;
        let best = null, bd = Infinity;
        for (const wp of ctx.pieces) {
          const Q = wp.dir === "h" ? { x: wp.s - HALF, y: wp.c - HALF, w: wp.e - wp.s + 2 * HALF, h: 2 * HALF } : { x: wp.c - HALF, y: wp.s - HALF, w: 2 * HALF, h: wp.e - wp.s + 2 * HALF };
          const dd = Math.hypot(Math.max(Q.x - px, 0, px - Q.x - Q.w), Math.max(Q.y - py, 0, py - Q.y - Q.h));
          if (dd < bd) {
            bd = dd;
            best = Q;
          }
        }
        return bd < 0.2 ? best : null;
      };
      const ra = rect(A), rb = rect(B);
      if (ra && rb) {
        const sx = Math.max(rb.x - (ra.x + ra.w), ra.x - (rb.x + rb.w)), sy = Math.max(rb.y - (ra.y + ra.h), ra.y - (rb.y + rb.h));
        const ex = sx > 0 && sy > 0 ? Math.hypot(sx, sy) : Math.max(sx, sy, 0);
        if (Math.abs(ex - m) < 0.15) {
          w = ex;
          two = true;
          if (sx > 0 && sy <= 0) {
            const yy = (Math.max(ra.y, rb.y) + Math.min(ra.y + ra.h, rb.y + rb.h)) / 2, l = ra.x + ra.w <= rb.x ? [ra.x + ra.w, rb.x] : [rb.x + rb.w, ra.x];
            pa = [l[0], yy];
            pb = [l[1], yy];
          } else if (sy > 0 && sx <= 0) {
            const xx = (Math.max(ra.x, rb.x) + Math.min(ra.x + ra.w, rb.x + rb.w)) / 2, l = ra.y + ra.h <= rb.y ? [ra.y + ra.h, rb.y] : [rb.y + rb.h, ra.y];
            pa = [xx, l[0]];
            pb = [xx, l[1]];
          }
        }
      }
    }
    return { w, x, y, two, a: A ? nm(A.o) : "", b: B ? nm(B.o) : "", pa, pb, inDoor: g.doorW[at] > 0 };
  }
  function analyzeFloor(p, fi) {
    var _a, _b;
    const ctx = prep(p, fi);
    const out = { fi, items: [], marks: [], checked: 0, starts: "" };
    const add = (lv, cat, title, detail, go, mark) => {
      out.items.push({ lv, cat, title, detail, go: go || null });
      if (mark) out.marks.push({ ...mark, lv });
    };
    const F2 = `${fi + 1}F`;
    if (!ctx.rooms.length) return out;
    const rn = (x, y) => {
      var _a2;
      return ((_a2 = ctx.roomAt(x, y)) == null ? void 0 : _a2.name) || "";
    };
    const fronts = [];
    for (const it of ctx.boxes) {
      const ac = accOf(it.o);
      if (!ac) continue;
      const room = ctx.roomAt(it.o.x, it.o.y);
      if (!room) continue;
      out.checked++;
      const res = ac.faces.map((fc) => ({ fc, ...faceDepth(ctx, it, fc) }));
      fronts.push({ it, ac, res });
      const zone = (r, need) => r.along ? { x: r.dx > 0 ? r.q : r.q - need, y: r.a, w: need, h: r.e - r.a } : { x: r.a, y: r.dy > 0 ? r.q : r.q - need, w: r.e - r.a, h: need };
      const nm = it.d.n, go = { t: "furn", id: it.o.id };
      const by = (r) => r.by ? `\uFF08${r.by}\u307E\u3067\uFF09` : "";
      if (ac.any) {
        const best = res.reduce((a, b) => b.d > a.d ? b : a), other = res.find((r) => r !== best);
        if (best.d < ac.min) add("warn", "\u524D\u306E\u30B9\u30DA\u30FC\u30B9", `${F2}\u300C${room.name}\u300D${nm}\u306E\u6A2A\u304C\u72ED\u3044\uFF1A\u5E83\u3044\u5074\u3067\u3082 ${cm(best.d)}cm${by(best)}`, `${ac.why}\u306B\u306F ${cm(ac.min)}\u301C${cm(ac.ok)}cm \u304C\u76EE\u5B89\u3067\u3059\u3002`, go, { k: "front", ...zone(best, ac.ok), dep: best.d, need: ac.ok });
        else if (it.d.w >= 1.3 && other && other.d < ac.min) add("info", "\u524D\u306E\u30B9\u30DA\u30FC\u30B9", `${F2}\u300C${room.name}\u300D${nm}\u306F\u7247\u5074\u304B\u3089\u3057\u304B\u964D\u308A\u3089\u308C\u307E\u305B\u3093\uFF08\u53CD\u5BFE\u5074 ${cm(other.d)}cm${by(other)}\uFF09`, `\u4E8C\u4EBA\u3067\u4F7F\u3046\u306A\u3089\u3001\u4E21\u5074\u306B${cm(ac.min)}cm\u4EE5\u4E0A\u3042\u308B\u3068\u3001\u305D\u308C\u305E\u308C\u306E\u5074\u304B\u3089\u964D\u308A\u3089\u308C\u307E\u3059\u3002`, go, { k: "front", ...zone(other, ac.min), dep: other.d, need: ac.min });
        continue;
      }
      for (const r of res) {
        const side = ac.faces.length > 1 ? r.fc === "front" ? "\uFF08\u7247\u5074\uFF09" : "\uFF08\u53CD\u5BFE\u5074\uFF09" : "";
        const back = r.d < 0.05 && r.by === "\u58C1" && ac.faces.length === 1 ? "\u6B63\u9762\u304C\u58C1\u3092\u5411\u3044\u3066\u3044\u307E\u3059\u3002\u5411\u304D\u304C\u9006\u306A\u3089\u300C\u21BB \u56DE\u8EE2\u300D\u3067\u76F4\u305B\u307E\u3059\u3002" : "";
        if (r.d < ac.min) add("warn", "\u524D\u306E\u30B9\u30DA\u30FC\u30B9", `${F2}\u300C${room.name}\u300D${nm}${side}\u306E\u524D\u304C ${cm(r.d)}cm${by(r)}`, back || `${ac.why}\u306B\u306F ${cm(ac.min)}\u301C${cm(ac.ok)}cm \u304C\u76EE\u5B89\u3067\u3059\u3002\u3042\u3068 ${cm(ac.min - r.d)}cm \u3042\u308C\u3070\u6700\u4F4E\u9650\u306E\u76EE\u5B89\u306B\u5C4A\u304D\u307E\u3059\u3002`, go, { k: "front", ...zone(r, ac.ok), dep: r.d, need: ac.ok });
        else if (r.d < ac.ok) add("info", "\u524D\u306E\u30B9\u30DA\u30FC\u30B9", `${F2}\u300C${room.name}\u300D${nm}${side}\u306E\u524D\u304C ${cm(r.d)}cm \u3067\u3084\u3084\u72ED\u3081${by(r)}`, `${ac.why}\u306B\u306F ${cm(ac.ok)}cm \u304F\u3089\u3044\u3042\u308B\u3068\u3086\u3068\u308A\u304C\u3042\u308A\u307E\u3059\u3002`, go, { k: "front", ...zone(r, ac.ok), dep: r.d, need: ac.ok });
      }
    }
    for (const { o, d } of ctx.doors) {
      if (d.t !== "door") continue;
      const sg = o.flip ? -1 : 1, w = d.w, ux = rotV([1, 0], o.rot || 0), vy = rotV([0, sg], o.rot || 0);
      const H = [o.x - w / 2 * ux[0], o.y - w / 2 * ux[1]];
      const P2 = (th, r = w) => {
        const a = th * Math.PI / 180;
        return [H[0] + r * (Math.cos(a) * ux[0] + Math.sin(a) * vy[0]), H[1] + r * (Math.cos(a) * ux[1] + Math.sin(a) * vy[1])];
      };
      let lim = 90, hit = null;
      for (let th = 1; th <= 90 && !hit; th++) {
        const E = P2(th);
        for (const it of ctx.boxes) if (segBox(H, E, it.b, 0.01)) {
          lim = th - 1;
          hit = it;
          break;
        }
      }
      const into = rn(H[0] + 0.3 * vy[0] + w / 2 * ux[0], H[1] + 0.3 * vy[1] + w / 2 * ux[1]);
      const nmD = `${F2}${into ? `\u300C${into}\u300D\u306B\u958B\u304F` : ""}${d.n}`;
      if (hit && lim < 75) add(lim < 45 ? "ng" : "warn", "\u30C9\u30A2", `${nmD}\u304C\u7D04${lim}\xB0\u307E\u3067\u3057\u304B\u958B\u304D\u307E\u305B\u3093\uFF08${hit.d.n}\u306B\u5F53\u305F\u308B\uFF09`, "\u6249\u306E\u5411\u304D\u3092\u53CD\u8EE2\u3059\u308B\u3001\u5F15\u304D\u6238\u306B\u3059\u308B\u3001\u5BB6\u5177\u3092\u305A\u3089\u3059\u306A\u3069\u3067\u76F4\u305B\u307E\u3059\u3002\u5927\u304D\u306A\u5BB6\u5177\u306E\u642C\u5165\u306B\u3082\u95A2\u308F\u308A\u307E\u3059\u3002", { t: "open", id: o.id }, { k: "swing", H, ux, vy, w, lim, hp: P2(lim + 1, w * 0.92) });
      else if (hit) add("info", "\u30C9\u30A2", `${nmD}\u3092\u5168\u958B\u306B\u3059\u308B\u3068${hit.d.n}\u306B\u5F53\u305F\u308A\u307E\u3059\uFF08\u7D04${lim}\xB0\u307E\u3067\uFF09`, "\u3075\u3060\u3093\u901A\u308B\u306B\u306F\u8DB3\u308A\u307E\u3059\u304C\u3001\u5BB6\u5177\u3092\u904B\u3073\u5165\u308C\u308B\u3068\u304D\u306F\u5916\u3059\u30FB\u305A\u3089\u3059\u5FC5\u8981\u304C\u3042\u308B\u304B\u3082\u3057\u308C\u307E\u305B\u3093\u3002", { t: "open", id: o.id }, { k: "swing", H, ux, vy, w, lim, hp: P2(lim + 1, w * 0.92) });
    }
    for (const { o, d } of ctx.doors) {
      const sgSw = o.flip ? -1 : 1;
      const ux = rotV([1, 0], o.rot || 0);
      for (const sgn of [1, -1]) {
        if (d.t === "door" && sgn === sgSw) continue;
        const vy = rotV([0, sgn], o.rot || 0);
        const px = o.x + vy[0] * 0.2, py = o.y + vy[1] * 0.2;
        const room = ctx.roomAt(px, py);
        if (!room) continue;
        const n = Math.max(1, Math.round(d.w / RES)), st = d.w / n;
        const smp = [];
        for (let k = 0; k < n; k++) {
          const t = -d.w / 2 + (k + 0.5) * st;
          const sx = o.x + ux[0] * t + vy[0] * HALF, sy = o.y + ux[1] * t + vy[1] * HALF;
          smp.push(ray(ctx, sx, sy, Math.round(vy[0]), Math.round(vy[1]), -1));
        }
        const m = Math.max(1, Math.round(Math.min(d.w * 0.85, 0.6) / st));
        let best = { d: -1, by: "" };
        for (let k = 0; k + m <= n; k++) {
          let mn = Infinity, by = "";
          for (let j = k; j < k + m; j++) if (smp[j].d < mn) {
            mn = smp[j].d;
            by = smp[j].by;
          }
          if (mn > best.d) best = { d: mn, by };
        }
        if (best.d < 0.45 && best.by && best.by !== "\u58C1") add(
          best.d < 0.25 ? "ng" : "warn",
          "\u30C9\u30A2",
          `${F2}\u300C${room.name}\u300D\u5074\u306E${d.n}\u306E\u524D\u304C ${cm(best.d)}cm\uFF08${best.by}\uFF09`,
          "\u30C9\u30A2\u306E\u524D\u306B\u306F\u3001\u4EBA\u304C\u7ACB\u3063\u3066\u51FA\u5165\u308A\u3067\u304D\u308B45\u301C60cm\u304F\u3089\u3044\u306E\u3042\u304D\u304C\u76EE\u5B89\u3067\u3059\u3002",
          { t: "open", id: o.id },
          { k: "front", ...Math.abs(vy[0]) > 0.5 ? { x: vy[0] > 0 ? o.x + HALF : o.x - HALF - 0.6, y: o.y - d.w / 2, w: 0.6, h: d.w } : { x: o.x - d.w / 2, y: vy[1] > 0 ? o.y + HALF : o.y - HALF - 0.6, w: d.w, h: 0.6 }, dep: best.d, need: 0.6 }
        );
      }
    }
    for (const { o, d } of ctx.wins) {
      const hz = ((o.rot || 0) % 180 + 180) % 180 === 0, a = (hz ? o.x : o.y) - d.w / 2, b = a + d.w, c = hz ? o.y : o.x;
      for (const it of ctx.boxes) {
        const B = it.b, lo = hz ? B.x : B.y, hi = lo + (hz ? B.w : B.h), plo = hz ? B.y : B.x, phi = plo + (hz ? B.h : B.w);
        const ov = Math.min(b, hi) - Math.max(a, lo);
        if (ov < Math.min(0.3, d.w * 0.3)) continue;
        const gap = plo >= c ? plo - (c + HALF) : phi <= c ? c - HALF - phi : -1;
        if (gap < -HALF - 0.03 || gap > 0.25) continue;
        const tall = d.sill < 0.05 ? it.d.h > 0.45 : it.d.h > d.sill + 0.03;
        if (!tall) continue;
        const room = ((_a = ctx.roomAt(it.o.x, it.o.y)) == null ? void 0 : _a.name) || "";
        const t = d.sill < 0.05 ? `${F2}\u300C${room}\u300D\u306E${d.n}\u306E\u524D\u306B${it.d.n}\u304C\u3042\u3063\u3066\u3001\u51FA\u5165\u308A\u3057\u306B\u304F\u304F\u306A\u308A\u307E\u3059` : `${F2}\u300C${room}\u300D\u306E${it.d.n}\uFF08\u9AD8\u3055${cm(it.d.h)}cm\uFF09\u304C${d.n}\uFF08\u5E8A\u304B\u3089${cm(d.sill)}cm\uFF09\u306B\u304B\u304B\u308A\u307E\u3059`;
        add(
          "info",
          "\u7A93",
          t,
          d.sill < 0.05 ? "\u6383\u304D\u51FA\u3057\u7A93\u306F\u5916\u306B\u51FA\u308B\u30FB\u6383\u9664\u3059\u308B\u901A\u308A\u9053\u306B\u3082\u306A\u308A\u307E\u3059\u3002" : "\u7A93\u306E\u958B\u3051\u9589\u3081\u3084\u30AB\u30FC\u30C6\u30F3\u306E\u4E0A\u3052\u4E0B\u308D\u3057\u304C\u3057\u306B\u304F\u304F\u3001\u5149\u3082\u5165\u308A\u306B\u304F\u304F\u306A\u308A\u307E\u3059\u3002",
          { t: "furn", id: it.o.id },
          { k: "win", x1: hz ? Math.max(a, lo) : c, y1: hz ? c : Math.max(a, lo), x2: hz ? Math.min(b, hi) : c, y2: hz ? c : Math.min(b, hi) }
        );
      }
    }
    const g = grid(ctx);
    if (!g) return out;
    const startRooms = ctx.rooms.filter((r) => ["\u7384\u95A2", "\u968E\u6BB5"].includes(r.type));
    const starts = [];
    if (startRooms.length) {
      for (const r of startRooms) g.fill(r.x + 0.1, r.y + 0.1, r.x + r.w - 0.1, r.y + r.h - 0.1, (i) => g.free[i] && starts.push(i));
      out.starts = startRooms.map((r) => r.name).join("\u30FB");
    } else {
      const ent = ctx.doors.filter(({ o }) => o.kind === "entrance");
      if (ent.length) {
        for (let i = 0; i < g.N; i++) if (g.doorW[i] && ent.some(({ o, d }) => Math.hypot(g.cx(i) - o.x, g.cy(i) - o.y) < d.w / 2 + 0.1)) starts.push(i);
        out.starts = "\u7384\u95A2\u30C9\u30A2";
      } else {
        const ps = ctx.rooms.filter((r) => ["\u30DB\u30FC\u30EB", "\u5ECA\u4E0B"].includes(r.type));
        for (const r of ps) g.fill(r.x + 0.1, r.y + 0.1, r.x + r.w - 0.1, r.y + r.h - 0.1, (i) => g.free[i] && starts.push(i));
        out.starts = ps.map((r) => r.name).join("\u30FB");
      }
    }
    if (!starts.length) {
      out.noStart = true;
      return out;
    }
    const path = widest(g, starts);
    g.starts = starts;
    const necks = [];
    const addNeck = (t, what, lvMin) => {
      const nk = neck(g, path, t, ctx);
      if (nk.inDoor && nk.w >= 0.4) return;
      let e = necks.find((q) => Math.hypot(q.x - nk.x, q.y - nk.y) < 0.25);
      if (!e) {
        e = { ...nk, whats: [], go: null };
        necks.push(e);
      }
      if (!e.whats.includes(what.n)) e.whats.push(what.n);
      e.go || (e.go = what.go);
    };
    const noRoom = /* @__PURE__ */ new Set();
    for (const r of ctx.rooms) {
      if (NO_ENTER.includes(r.type) || Math.min(r.w, r.h) < 0.8) continue;
      let best = -1, at = -1, any = false;
      g.fill(r.x + 0.1, r.y + 0.1, r.x + r.w - 0.1, r.y + r.h - 0.1, (i) => {
        if (g.free[i]) any = true;
        if (path.bw[i] > best + 1e-6 || at >= 0 && Math.abs(path.bw[i] - best) < 1e-6 && g.W[i] > g.W[at]) {
          best = path.bw[i];
          at = i;
        }
      });
      if (!any) continue;
      if (best < 0) {
        noRoom.add(r);
        const hasDoor = ctx.doors.some(({ o }) => ctx.roomAt(o.x + 0.2, o.y) === r || ctx.roomAt(o.x - 0.2, o.y) === r || ctx.roomAt(o.x, o.y + 0.2) === r || ctx.roomAt(o.x, o.y - 0.2) === r);
        if (hasDoor) add("ng", "\u901A\u8DEF", `${F2}\u300C${r.name}\u300D\u306B\u5165\u308C\u307E\u305B\u3093`, `${out.starts}\u304B\u3089\u901A\u308C\u308B\u9053\u304C\u3042\u308A\u307E\u305B\u3093\uFF0820cm\u4EE5\u4E0A\u306E\u3059\u304D\u9593\u304C\u306A\u3044\uFF09\u3002\u5BB6\u5177\u3067\u3075\u3055\u304C\u3063\u3066\u3044\u308B\u304B\u3001\u30C9\u30A2\u306E\u958B\u53E3\u304C\u58C1\u306B\u304B\u304B\u3063\u3066\u3044\u306A\u3044\u304B\u898B\u3066\u304F\u3060\u3055\u3044\u3002`, { t: "room", id: r.id });
        continue;
      }
      if (best < WARN_W) addNeck(at, { n: `\u300C${r.name}\u300D`, go: { t: "room", id: r.id } });
    }
    for (const { it, ac, res } of fronts) {
      let best = -1, at = -1, any = false;
      const room0 = ctx.roomAt(it.o.x, it.o.y);
      if (noRoom.has(room0)) continue;
      for (const r of res) {
        if (r.d < 0.3) continue;
        const lo = Math.min(0.25, r.d * 0.5), hi = Math.min(0.45, r.d - 0.05);
        if (r.along) g.fill(r.dx > 0 ? r.q + lo : r.q - hi, r.a + 0.05, r.dx > 0 ? r.q + hi : r.q - lo, r.e - 0.05, (i) => {
          if (g.free[i]) any = true;
          if (path.bw[i] > best + 1e-6 || at >= 0 && Math.abs(path.bw[i] - best) < 1e-6 && g.W[i] > g.W[at]) {
            best = path.bw[i];
            at = i;
          }
        });
        else g.fill(r.a + 0.05, r.dy > 0 ? r.q + lo : r.q - hi, r.e - 0.05, r.dy > 0 ? r.q + hi : r.q - lo, (i) => {
          if (g.free[i]) any = true;
          if (path.bw[i] > best + 1e-6 || at >= 0 && Math.abs(path.bw[i] - best) < 1e-6 && g.W[i] > g.W[at]) {
            best = path.bw[i];
            at = i;
          }
        });
      }
      if (!any) continue;
      const room = ((_b = ctx.roomAt(it.o.x, it.o.y)) == null ? void 0 : _b.name) || "";
      if (best < 0) {
        add("ng", "\u901A\u8DEF", `${F2}\u300C${room}\u300D${it.d.n}\u306E\u524D\u307E\u3067\u884C\u3051\u307E\u305B\u3093`, `${out.starts}\u304B\u3089\u901A\u308C\u308B\u9053\u304C\u3042\u308A\u307E\u305B\u3093\uFF0820cm\u4EE5\u4E0A\u306E\u3059\u304D\u9593\u304C\u306A\u3044\uFF09\u3002\u307B\u304B\u306E\u5BB6\u5177\u3067\u3075\u3055\u304C\u3063\u3066\u3044\u307E\u3059\u3002`, { t: "furn", id: it.o.id });
        continue;
      }
      if (best < WARN_W) addNeck(at, { n: `${it.d.n}\u306E\u524D`, go: { t: "furn", id: it.o.id } });
    }
    for (const e of necks) {
      if (e.w >= WARN_W) continue;
      const lv = e.w < NG_W ? "ng" : "warn";
      const between = e.a && e.b ? e.a === e.b ? `${e.a}\u3068${e.b}\u306E\u9593` : `${e.a}\u3068${e.b}\u306E\u9593` : e.a ? `${e.a}\u306E\u305D\u3070` : "";
      const room = rn(e.x, e.y);
      add(
        lv,
        "\u901A\u8DEF",
        `${F2}${room ? `\u300C${room}\u300D` : ""}${between}\u306E\u901A\u8DEF\u304C ${cm(e.w)}cm`,
        `${e.whats.join("\u30FB")}\u3078\u884C\u304F\u306B\u306F\u3001\u3053\u3053\u3092\u901A\u308A\u307E\u3059\u3002${lv === "ng" ? "45cm\u672A\u6E80\u306F\u6A2A\u5411\u304D\u3067\u3084\u3063\u3068\u901A\u308C\u308B\u5E45\u3067\u3059\u3002" : "\u6B63\u9762\u3092\u5411\u3044\u3066\u901A\u308B\u306B\u306F60cm\u304F\u3089\u3044\u304C\u76EE\u5B89\u3067\u3059\u3002"}${e.a === "\u58C1" && e.b === "\u58C1" ? "\u58C1\u3068\u58C1\u306E\u9593\u306A\u306E\u3067\u3001\u5BB6\u5177\u3067\u306F\u306A\u304F\u9593\u53D6\u308A\uFF08\u5ECA\u4E0B\u306E\u5E45\u3084\u30C9\u30A2\u306E\u4F4D\u7F6E\uFF09\u306E\u554F\u984C\u3067\u3059\u3002" : ""}`,
        e.go,
        e.pa && e.pb ? { k: "gap", x1: e.pa[0], y1: e.pa[1], x2: e.pb[0], y2: e.pb[1], w: e.w } : { k: "dot", x: e.x, y: e.y, w: e.w }
      );
    }
    const order = { ng: 0, warn: 1, info: 2 };
    out.items.sort((a, b) => order[a.lv] - order[b.lv]);
    return out;
  }
  function segBox(A, B, b, sh) {
    const x0 = b.x + sh, y0 = b.y + sh, x1 = b.x + b.w - sh, y1 = b.y + b.h - sh;
    if (x1 <= x0 || y1 <= y0) return false;
    let t0 = 0, t1 = 1;
    const dx = B[0] - A[0], dy = B[1] - A[1];
    for (const [p, q] of [[-dx, A[0] - x0], [dx, x1 - A[0]], [-dy, A[1] - y0], [dy, y1 - A[1]]]) {
      if (Math.abs(p) < 1e-12) {
        if (q < 0) return false;
        continue;
      }
      const r = q / p;
      if (p < 0) {
        if (r > t1) return false;
        if (r > t0) t0 = r;
      } else {
        if (r < t0) return false;
        if (r < t1) t1 = r;
      }
    }
    return t0 <= t1;
  }
  function layoutSig(p) {
    const s = JSON.stringify(p.floors.map((f) => [f.rooms.map((r) => [r.x, r.y, r.w, r.h, r.type]), f.open.map((o) => [o.kind, o.x, o.y, o.rot, o.flip, o.w]), f.furn.map((o) => [o.kind, o.inv, o.x, o.y, o.rot, o.w, o.d, o.h, o.inv && INV[o.inv] ? [INV[o.inv].w, INV[o.inv].d, INV[o.inv].h] : 0])]));
    let h = 0;
    for (let i = 0; i < s.length; i++) h = h * 31 + s.charCodeAt(i) | 0;
    return String(h >>> 0);
  }
  var cache = /* @__PURE__ */ new Map();
  function analyze(p, fi) {
    const key = fi + ":" + layoutSig({ floors: [p.floors[fi] || { rooms: [], open: [], furn: [] }] });
    if (cache.has(key)) return cache.get(key);
    const r = analyzeFloor(p, fi);
    if (cache.size > 12) cache.clear();
    cache.set(key, r);
    return r;
  }
  var COL = { ng: "#d63c34", warn: "#e08a00", info: "#4a6c93" };
  var ON = false;
  try {
    ON = localStorage.getItem("hb.lay") === "1";
  } catch (_) {
  }
  function layoutOverlay(p, fi, k, moving) {
    if (!ON || moving) return "";
    const r = analyze(p, fi), fs = 12 / k, ns = 'vector-effect="non-scaling-stroke"';
    let h = `<g pointer-events="none" class="layov">`;
    const pill = (x, y, t, c) => {
      const bw = (String(t).length * 0.6 + 1.1) * fs * 0.92, bh = fs * 1.4;
      return `<rect x="${x - bw / 2}" y="${y - bh / 2}" width="${bw}" height="${bh}" rx="${bh / 2}" fill="${c}"/><text class="t" x="${x}" y="${y}" font-size="${fs * 0.9}" font-weight="800" fill="#fff" text-anchor="middle" dominant-baseline="central">${t}</text>`;
    };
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
        const P2 = (th, rr) => {
          const a = th * Math.PI / 180;
          return [m.H[0] + rr * (Math.cos(a) * m.ux[0] + Math.sin(a) * m.vy[0]), m.H[1] + rr * (Math.cos(a) * m.ux[1] + Math.sin(a) * m.vy[1])];
        };
        const cr = m.ux[0] * m.vy[1] - m.ux[1] * m.vy[0] > 0 ? 1 : 0, A = P2(0, m.w), Lm = P2(m.lim, m.w), E = P2(90, m.w);
        h += `<path d="M${m.H[0]} ${m.H[1]}L${A[0]} ${A[1]}A${m.w} ${m.w} 0 0 ${cr} ${Lm[0]} ${Lm[1]}Z" fill="${c}" fill-opacity=".16"/>`;
        h += `<path d="M${Lm[0]} ${Lm[1]}A${m.w} ${m.w} 0 0 ${cr} ${E[0]} ${E[1]}" fill="none" stroke="${c}" stroke-width="2" stroke-dasharray="4 3" ${ns}/><path d="M${m.H[0]} ${m.H[1]}L${Lm[0]} ${Lm[1]}" stroke="${c}" stroke-width="2.5" ${ns}/>`;
        h += pill(m.hp[0], m.hp[1], `${m.lim}\xB0`, c);
      } else if (m.k === "win") {
        h += `<path d="M${m.x1} ${m.y1}L${m.x2} ${m.y2}" stroke="${c}" stroke-width="5" stroke-linecap="round" stroke-opacity=".7" ${ns}/>`;
      }
    }
    return h + `</g>`;
  }
  function layoutPayload(p, rs = p.floors.map((_, fi) => analyze(p, fi))) {
    return p.floors.map((f, fi) => {
      const ctx = prep(p, fi);
      return {
        floor: `${fi + 1}F`,
        rooms: ctx.rooms.map((r) => ({ name: r.name, type: r.type, w: cm(r.w), d: cm(r.h) })),
        furniture: ctx.boxes.map(({ o, b, d }) => {
          const r = ctx.roomAt(o.x, o.y);
          const [fx, fy] = rotV([0, 1], o.rot || 0);
          return {
            name: d.n,
            size: `${cm(d.w)}\xD7${cm(d.d)}\xD7\u9AD8\u3055${cm(d.h)}cm`,
            room: (r == null ? void 0 : r.name) || "\u90E8\u5C4B\u306E\u5916",
            faces: fy > 0.5 ? "\u56F3\u306E\u4E0B\u5411\u304D" : fy < -0.5 ? "\u56F3\u306E\u4E0A\u5411\u304D" : fx > 0.5 ? "\u56F3\u306E\u53F3\u5411\u304D" : "\u56F3\u306E\u5DE6\u5411\u304D",
            from_walls_cm: r ? { left: Math.max(0, cm(b.x - r.x - HALF)), top: Math.max(0, cm(b.y - r.y - HALF)), right: Math.max(0, cm(r.x + r.w - HALF - b.x - b.w)), bottom: Math.max(0, cm(r.y + r.h - HALF - b.y - b.h)) } : null
          };
        }),
        doors: ctx.doors.map(({ o, d }) => {
          var _a, _b, _c, _d;
          return { kind: d.n, width: cm(d.w), between: [...new Set([(_a = ctx.roomAt(o.x + 0.2, o.y)) == null ? void 0 : _a.name, (_b = ctx.roomAt(o.x - 0.2, o.y)) == null ? void 0 : _b.name, (_c = ctx.roomAt(o.x, o.y + 0.2)) == null ? void 0 : _c.name, (_d = ctx.roomAt(o.x, o.y - 0.2)) == null ? void 0 : _d.name].filter(Boolean))] };
        }),
        computed_issues: rs[fi].items.map((it) => `${it.lv === "ng" ? "\u3010\u8981\u6CE8\u610F\u3011" : it.lv === "warn" ? "\u3010\u78BA\u8A8D\u3011" : "\u3010\u53C2\u8003\u3011"}${it.title}\u3002${it.detail}`),
        checked_furniture: rs[fi].checked,
        start: rs[fi].starts
      };
    }).filter((x) => x.rooms.length);
  }
  function initLayout(X) {
    const { $: $2, $$: $$2, esc: esc2, toast: toast2, busy: busy2, unbusy: unbusy2 } = X;
    if (!document.getElementById("lyStyle")) {
      const s = document.createElement("style");
      s.id = "lyStyle";
      s.textContent = `#layBtn.on{background:var(--acc);color:var(--acc-ink)}#layBtn .n{margin-left:4px;font-weight:800}
.ly h4{margin:16px 0 6px;font-size:14px;color:#55595f}.ly .cat{display:inline-block;font-size:11px;font-weight:700;padding:1px 7px;border-radius:999px;background:#fff;margin-right:6px;color:#55595f}
.ly .lyok{padding:10px 14px;border-radius:16px;background:var(--ok-bg);color:var(--ok);font-weight:600;font-size:13.5px;margin-bottom:8px}
.ly details{margin-top:8px}.ly details table{border-collapse:collapse;font-size:12.5px;width:100%}.ly details td{padding:4px 6px;border-bottom:1px solid var(--line)}
.ly .lyai .ck p{margin:4px 0 0}`;
      document.head.appendChild(s);
    }
    async function call(body) {
      const sb2 = X.sb();
      if (!sb2) throw new Error("\u901A\u4FE1\u306E\u6E96\u5099\u304C\u3067\u304D\u3066\u3044\u307E\u305B\u3093\u3002\u30CD\u30C3\u30C8\u306B\u3064\u306A\u304C\u3063\u3066\u3044\u308B\u304B\u78BA\u8A8D\u3057\u3066\u304F\u3060\u3055\u3044");
      const { data } = await sb2.auth.getSession();
      const ses = data.session;
      if (!ses) throw new Error("AI\u306E\u8B1B\u8A55\u306B\u306F\u30ED\u30B0\u30A4\u30F3\u304C\u5FC5\u8981\u3067\u3059\uFF08\u53F3\u4E0A\u306E\u2699\uFE0E\uFF09");
      const C = window.MD_CONFIG || {};
      const r = await fetch(`${C.url}/functions/v1/house-builder-layout`, { method: "POST", headers: { "Content-Type": "application/json", Authorization: `Bearer ${ses.access_token}`, apikey: C.key }, body: JSON.stringify(body) });
      const d = await r.json().catch(() => ({}));
      if (!r.ok) throw new Error(d.error || `\u30A8\u30E9\u30FC\uFF08${r.status}\uFF09`);
      return d;
    }
    const all = (p) => p.floors.map((_, fi) => analyze(p, fi));
    const count = (rs) => {
      const c = { ng: 0, warn: 0, info: 0 };
      for (const r of rs) for (const it of r.items) c[it.lv]++;
      return c;
    };
    function updBtn(p, fi) {
      const b = $2("#layBtn");
      if (!b) return;
      b.classList.toggle("on", ON);
      if (!ON) {
        b.innerHTML = "\u901A\u8DEF";
        return;
      }
      const c = count([analyze(p, fi)]);
      b.innerHTML = `\u901A\u8DEF<span class="n">${c.ng ? `\u2715${c.ng}` : ""}${c.warn ? ` \u25B3${c.warn}` : ""}${!c.ng && !c.warn ? "\u2713" : ""}</span>`;
    }
    function setOn(v) {
      ON = v;
      try {
        localStorage.setItem("hb.lay", v ? "1" : "0");
      } catch (_) {
      }
    }
    const btn = $2("#layBtn");
    if (btn) btn.onclick = () => {
      setOn(!ON);
      X.renderPlan();
      if (ON) {
        const c = count([analyze(X.P(), X.cur())]);
        toast2(c.ng + c.warn ? `\u901A\u8DEF\u30FB\u30C9\u30A2\u30FB\u5BB6\u5177\u306E\u524D\u3067 ${c.ng + c.warn}\u304B\u6240\u3001\u6C17\u3092\u3064\u3051\u308B\u6240\u304C\u3042\u308A\u307E\u3059\uFF08\u8D64\u30FB\u30AA\u30EC\u30F3\u30B8\uFF09` : "\u3053\u306E\u968E\u306F\u3001\u901A\u8DEF\u30FB\u30C9\u30A2\u30FB\u5BB6\u5177\u306E\u524D\u306B\u6C17\u306B\u306A\u308B\u6240\u306F\u3042\u308A\u307E\u305B\u3093");
      }
    };
    async function review() {
      const p = X.P();
      const rs = all(p);
      if (!p.floors.some((f) => f.furn.length)) return toast2("\u5148\u306B\u9593\u53D6\u308A\u306B\u5BB6\u5177\u3092\u7F6E\u3044\u3066\u304F\u3060\u3055\u3044", "ng");
      busy2("AI\u304C\u5BB6\u5177\u306E\u914D\u7F6E\u3092\u898B\u3066\u3044\u307E\u3059\u2026");
      try {
        const d = await call({ action: "layoutReview", floors: layoutPayload(p, rs) });
        p.layoutReview = { at: Date.now(), sig: layoutSig(p), data: d.review, model: d.model };
        X.touch();
        render();
        toast2("\u8B1B\u8A55\u304C\u3067\u304D\u307E\u3057\u305F");
      } catch (e) {
        toast2(e.message, "ng");
      } finally {
        unbusy2();
      }
    }
    function aiHTML(p) {
      var _a, _b;
      const rv = p.layoutReview;
      if (!(rv == null ? void 0 : rv.data)) return "";
      const d = rv.data, stale = rv.sig !== layoutSig(p), lvN = { high: ["ng", "\u2715", "\u8981\u6CE8\u610F"], mid: ["warn", "!", "\u78BA\u8A8D"], low: ["info", "i", "\u597D\u307F"] };
      return `<div class="card lyai"><h3>AI\u306E\u8B1B\u8A55 <span class="sub">${new Date(rv.at).toLocaleString("ja-JP")}</span></h3>
      <p>${esc2(d.overall || "")}</p>
      ${((_a = d.good) == null ? void 0 : _a.length) ? `<b>\u3088\u3044\u3068\u3053\u308D</b><ul class="tight">${d.good.map((g) => `<li>${esc2(g)}</li>`).join("")}</ul>` : ""}
      ${(d.fixes || []).map((x) => {
        const [c, ic, n] = lvN[x.level] || lvN.mid;
        return `<div class="ck ${c}"><div class="ic">${ic}</div><div><b><span class="cat">${n}</span>${esc2(x.title)}</b>${x.why ? `<p>${esc2(x.why)}</p>` : ""}${x.how ? `<p>\u{1F449} ${esc2(x.how)}</p>` : ""}</div></div>`;
      }).join("")}
      ${((_b = d.ask_builder) == null ? void 0 : _b.length) ? `<b>\u6253\u3061\u5408\u308F\u305B\u3067\u805E\u304F\u3053\u3068</b><ul class="tight">${d.ask_builder.map((g) => `<li>${esc2(g)}</li>`).join("")}</ul>` : ""}
      <p class="hint">\u5BF8\u6CD5\u306E\u5224\u5B9A\u306F\u30A2\u30D7\u30EA\u306E\u8A08\u7B97\u3067\u3001AI\u306F\u305D\u308C\u3092\u8AAD\u3093\u3067\u8A00\u8449\u306B\u3057\u3066\u3044\u307E\u3059\u3002${stale ? "<br>\u203B \u8B1B\u8A55\u306E\u3042\u3068\u306B\u5BB6\u5177\u3084\u9593\u53D6\u308A\u3092\u52D5\u304B\u3057\u3066\u3044\u307E\u3059\u3002\u3082\u3046\u4E00\u5EA6\u8B1B\u8A55\u3059\u308B\u3068\u6700\u65B0\u306B\u306A\u308A\u307E\u3059\u3002" : ""}</p></div>`;
    }
    function render() {
      const box = $2("#lays");
      if (!box) return;
      const p = X.P(), rs = all(p), c = count(rs), anyFurn = p.floors.some((f) => f.furn.length);
      const ic = { ng: "\u2715", warn: "!", info: "i" };
      const goList = [];
      const rows = rs.map((r) => {
        if (!p.floors[r.fi].rooms.length) return "";
        const items = r.items.map((it) => {
          goList.push({ fi: r.fi, go: it.go });
          const gi = goList.length - 1;
          return `<div class="ck ${it.lv}"><div class="ic">${ic[it.lv]}</div><div><b><span class="cat">${esc2(it.cat)}</span>${esc2(it.title)}</b>${it.detail ? `<p>${esc2(it.detail)}</p>` : ""}</div><button class="btn go" data-lygo="${gi}">\u56F3\u3067\u898B\u308B</button></div>`;
        }).join("");
        const head = `<h4>${r.fi + 1}F\u3000<span class="sub">\u5BB6\u5177 ${p.floors[r.fi].furn.filter((o) => !["car", "carK", "bike"].includes(o.kind)).length}\u500B${r.starts ? `\u30FB${esc2(r.starts)}\u304B\u3089\u8ABF\u3079\u307E\u3057\u305F` : ""}</span></h4>`;
        const note = r.noStart ? `<p class="hint">\u3053\u306E\u968E\u306B\u306F\u7384\u95A2\u30FB\u968E\u6BB5\u30FB\u5ECA\u4E0B\u304C\u306A\u3044\u306E\u3067\u3001\u901A\u308A\u9053\uFF08\u7384\u95A2\u30FB\u968E\u6BB5\u304B\u3089\u884C\u3051\u308B\u304B\uFF09\u306F\u8ABF\u3079\u3066\u3044\u307E\u305B\u3093\u3002</p>` : "";
        return head + note + (items || `<div class="lyok">\u2713 \u901A\u8DEF\u30FB\u30C9\u30A2\u30FB\u5BB6\u5177\u306E\u524D\u306B\u3001\u6C17\u306B\u306A\u308B\u6240\u306F\u3042\u308A\u307E\u305B\u3093</div>`);
      }).join("");
      const th = Object.entries({ "\u30BD\u30D5\u30A1": "sofa", "\u30D9\u30C3\u30C9\u306E\u6A2A": "bed", "\u30C0\u30A4\u30CB\u30F3\u30B0\uFF08\u3044\u3059\u3092\u5F15\u304F\uFF09": "dining", "\u30C7\u30B9\u30AF": "desk", "\u51B7\u8535\u5EAB": "fridge", "\u6D17\u6FEF\u6A5F": "washer", "\u30AD\u30C3\u30C1\u30F3\uFF08\u4F5C\u696D\u901A\u8DEF\uFF09": "kitchen", "\u98DF\u5668\u68DA\u30FB\u30BF\u30F3\u30B9": "cupboard", "\u672C\u68DA": "shelf", "\u6D17\u9762\u53F0": "vanity", "\u4FBF\u5668\u306E\u524D": "toilet", "\u30D4\u30A2\u30CE": "piano" }).map(([n, k]) => `<tr><td>${n}</td><td>${cm(ACC[k].min)}\u301C${cm(ACC[k].ok)}cm</td><td>${ACC[k].why}</td></tr>`).join("");
      box.innerHTML = `<div class="ly">
      <div class="card"><h3>\u5BB6\u5177\u914D\u7F6E\u306E\u30C1\u30A7\u30C3\u30AF</h3>
        <p class="sub">\u9593\u53D6\u308A\u306B\u7F6E\u3044\u305F\u5BB6\u5177\u306E\u5BF8\u6CD5\u304B\u3089\u3001\u7384\u95A2\u30FB\u968E\u6BB5\u304B\u3089\u5BB6\u5177\u306E\u524D\u307E\u3067\u901A\u308C\u308B\u304B\u3001\u901A\u8DEF\u306E\u3044\u3061\u3070\u3093\u72ED\u3044\u6240\u3001\u30C9\u30A2\u304C\u4F55\u5EA6\u307E\u3067\u958B\u304F\u304B\u3001\u5BB6\u5177\u306E\u524D\u306B\u7ACB\u3064\u30B9\u30DA\u30FC\u30B9\u3092\u8A08\u7B97\u3057\u307E\u3059\u3002</p>
        <div class="sub">${anyFurn ? `\u8981\u6CE8\u610F ${c.ng} \u30FB \u78BA\u8A8D ${c.warn} \u30FB \u53C2\u8003 ${c.info}` : "\u307E\u3060\u5BB6\u5177\u304C\u7F6E\u304B\u308C\u3066\u3044\u307E\u305B\u3093\u3002\u300C\u5BB6\u5177\u300D\u30BF\u30D6\u3067\u4ECA\u306E\u5BB6\u5177\u3092\u5BF8\u6CD5\u3064\u304D\u3067\u767B\u9332\u3057\u3066\u3001\u9593\u53D6\u308A\u306E\u300C\u672A\u914D\u7F6E\u300D\u304B\u3089\u7F6E\u3044\u3066\u304F\u3060\u3055\u3044\u3002"}</div>
        <div class="btns"><button class="btn dark" id="lyShow">\u56F3\u3067\u898B\u308B\uFF08\u901A\u8DEF\u3092\u8868\u793A\uFF09</button><button class="btn pri" id="lyAI" ${anyFurn ? "" : "disabled"}>\u{1F916} AI\u306B\u8B1B\u8A55\u3057\u3066\u3082\u3089\u3046</button></div>
        <details><summary class="sub">\u76EE\u5B89\u306E\u6570\u5B57</summary><table><tr><td>\u901A\u8DEF</td><td>60cm\u4EE5\u4E0A</td><td>45cm\u672A\u6E80\u306F\u6A2A\u5411\u304D\u3067\u3084\u3063\u3068</td></tr><tr><td>\u30C9\u30A2\u306E\u524D</td><td>45\u301C60cm</td><td>\u7ACB\u3063\u3066\u51FA\u5165\u308A\u3059\u308B</td></tr>${th}</table>
        <p class="hint">\u58C1\u306E\u539A\u307F\uFF08\u7247\u5074\u7D046cm\uFF09\u3092\u5F15\u3044\u305F\u5185\u306E\u308A\u3067\u6E2C\u3063\u3066\u3044\u307E\u3059\u3002\u53D6\u3063\u624B\u30FB\u5E45\u6728\u30FB\u30AB\u30FC\u30C6\u30F3\u306E\u51FA\u3063\u3071\u308A\u306F\u5165\u3063\u3066\u3044\u307E\u305B\u3093\u30025cm\u523B\u307F\u3067\u8A08\u7B97\u3059\u308B\u306E\u3067\u3001\u6570cm\u306E\u5DEE\u306F\u51FA\u307E\u3059\u3002\u6700\u5F8C\u306F\u5B9F\u7269\u306E\u5BF8\u6CD5\u3068\u30CF\u30A6\u30B9\u30E1\u30FC\u30AB\u30FC\u306E\u56F3\u9762\u3067\u78BA\u304B\u3081\u3066\u304F\u3060\u3055\u3044\u3002</p></details></div>
      ${anyFurn ? rows : ""}
      ${aiHTML(p)}</div>`;
      $2("#lyShow").onclick = () => {
        setOn(true);
        X.goto(X.cur(), null);
      };
      $2("#lyAI").onclick = review;
      $$2("[data-lygo]", box).forEach((b) => b.onclick = () => {
        const g = goList[+b.dataset.lygo];
        setOn(true);
        X.goto(g.fi, g.go);
      });
    }
    return { render, updBtn, review, analyze, setOn };
  }

  // app.js
  var CFG = window.MD_CONFIG || {};
  var $ = (s, el = document) => el.querySelector(s);
  var $$ = (s, el = document) => [...el.querySelectorAll(s)];
  var esc = (s) => String(s != null ? s : "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  var fmt = (n, d = 1) => isFinite(n) ? Number(n).toLocaleString("ja-JP", { minimumFractionDigits: d, maximumFractionDigits: d }) : "\u2014";
  var mm = (m) => Math.round(m * 1e3);
  var fmm = (m) => mm(m).toLocaleString("ja-JP");
  var clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  var KEY = "hb.db.v1";
  var DB = loadDB();
  DB.lib || (DB.lib = {});
  DB.inv || (DB.inv = {});
  DB.meets || (DB.meets = {});
  DB.owners || (DB.owners = ["\u81EA\u5206", "\u59BB", "\u5171\u6709"]);
  Object.assign(CUSTOM, DB.lib);
  Object.assign(INV, DB.inv);
  var P = DB.plans.find((p) => p.id === DB.curId) || DB.plans[0];
  var cur = 0;
  var sel = null;
  var view = "plan";
  var ghost = true;
  var snapOn = true;
  var showFurn = true;
  var underMove = false;
  var calib = null;
  var hist = [];
  var fut = [];
  var lastLimitNG = false;
  function loadDB() {
    try {
      const d = JSON.parse(localStorage.getItem(KEY) || "null");
      if (d && Array.isArray(d.plans) && d.plans.length) {
        d.plans.forEach(fixPlan);
        return d;
      }
    } catch (e) {
    }
    const p = samplePlan();
    return { plans: [p], curId: p.id, lib: {} };
  }
  var saveT = null;
  function saveDB(now = false) {
    clearTimeout(saveT);
    const go = () => {
      try {
        localStorage.setItem(KEY, JSON.stringify(DB));
      } catch (e) {
        toast("\u7AEF\u672B\u306E\u4FDD\u5B58\u5BB9\u91CF\u304C\u3044\u3063\u3071\u3044\u3067\u3059\u3002\u4F7F\u308F\u306A\u3044\u6848\u3084\u4E0B\u7D75\u3092\u6D88\u3057\u3066\u304F\u3060\u3055\u3044", "ng");
      }
    };
    now ? go() : saveT = setTimeout(go, 300);
  }
  var F = () => P.floors[cur];
  function touch() {
    P.updated = Date.now();
    saveDB();
    markDirty(P.id);
  }
  function commit() {
    hist.push(JSON.stringify(P));
    if (hist.length > 100) hist.shift();
    fut = [];
    updUndo();
  }
  function restore(json) {
    const np = fixPlan(JSON.parse(json));
    const i = DB.plans.findIndex((p) => p.id === np.id);
    if (i >= 0) DB.plans[i] = np;
    P = np;
    if (sel && !getSel()) sel = null;
  }
  function undo() {
    if (!hist.length) return;
    fut.push(JSON.stringify(P));
    restore(hist.pop());
    changed();
    updUndo();
  }
  function redo() {
    if (!fut.length) return;
    hist.push(JSON.stringify(P));
    restore(fut.pop());
    changed();
    updUndo();
  }
  function updUndo() {
    $("#undoBtn").disabled = !hist.length;
    $("#redoBtn").disabled = !fut.length;
  }
  function setPlan(id) {
    const p = DB.plans.find((x) => x.id === id);
    if (!p) return;
    P = p;
    DB.curId = id;
    sel = null;
    hist = [];
    fut = [];
    updUndo();
    saveDB();
    fit();
    changed(false);
  }
  function listOf(t) {
    return t === "room" ? F().rooms : t === "furn" ? F().furn : t === "wall" ? [] : F().open;
  }
  function getSel() {
    if ((sel == null ? void 0 : sel.t) === "wall") return sel.w;
    return sel ? listOf(sel.t).find((o) => o.id === sel.id) || null : null;
  }
  function wallPieces(f) {
    const segs = wallSegs(f.rooms.filter((r) => !isOut(r)));
    const out = [];
    for (const g of segs) {
      const cuts = /* @__PURE__ */ new Set([g.s, g.e]);
      for (const q of segs) {
        if (q.dir === g.dir) continue;
        if (q.c > g.s + 1e-6 && q.c < g.e - 1e-6 && g.c >= q.s - 1e-6 && g.c <= q.e + 1e-6) cuts.add(r3(q.c));
      }
      const pts = [...cuts].sort((a, b) => a - b);
      for (let i = 0; i < pts.length - 1; i++) if (pts[i + 1] - pts[i] > 0.02) out.push({ dir: g.dir, c: g.c, s: pts[i], e: pts[i + 1] });
    }
    return out;
  }
  function wallGroup(f, w) {
    const hz = w.dir === "h";
    let s0 = w.s, e0 = w.e;
    const near = (a2, b2) => Math.abs(a2 - b2) < 5e-3;
    let a = [], b = [];
    for (let k = 0; k < 6; k++) {
      a = f.rooms.filter((r) => near(hz ? r.y : r.x, w.c) && Math.min(e0, hz ? r.x + r.w : r.y + r.h) - Math.max(s0, hz ? r.x : r.y) > 5e-3);
      b = f.rooms.filter((r) => near(hz ? r.y + r.h : r.x + r.w, w.c) && Math.min(e0, hz ? r.x + r.w : r.y + r.h) - Math.max(s0, hz ? r.x : r.y) > 5e-3);
      let ns = s0, ne = e0;
      for (const r of [...a, ...b]) {
        ns = Math.min(ns, hz ? r.x : r.y);
        ne = Math.max(ne, hz ? r.x + r.w : r.y + r.h);
      }
      if (Math.abs(ns - s0) < 1e-6 && Math.abs(ne - e0) < 1e-6) break;
      s0 = ns;
      e0 = ne;
    }
    const ops = f.open.filter((o) => (o.rot || 0) % 180 === 0 === hz && Math.abs((hz ? o.y : o.x) - w.c) < 0.16 && (hz ? o.x : o.y) >= s0 - 0.01 && (hz ? o.x : o.y) <= e0 + 0.01);
    return { a, b, ops, s: s0, e: e0 };
  }
  function moveWall(f, w, grp, orig, d) {
    const hz = w.dir === "h";
    for (const r of grp.a) {
      const o = orig.get(r.id);
      if (hz) {
        r.y = r3(o.y + d);
        r.h = r3(o.h - d);
      } else {
        r.x = r3(o.x + d);
        r.w = r3(o.w - d);
      }
    }
    for (const r of grp.b) {
      const o = orig.get(r.id);
      if (hz) r.h = r3(o.h + d);
      else r.w = r3(o.w + d);
    }
    for (const op of grp.ops) {
      const o = orig.get(op.id);
      if (hz) op.y = r3(o.y + d);
      else op.x = r3(o.x + d);
    }
  }
  function removeWall(w) {
    const f = F();
    const g = wallGroup(f, w);
    if (g.a.length !== 1 || g.b.length !== 1) return toast("\u3053\u306E\u58C1\u306F\u6D88\u305B\u307E\u305B\u3093\uFF08\u4E21\u5074\u306B1\u90E8\u5C4B\u305A\u3064\u306E\u3068\u304D\u3060\u3051\u6D88\u305B\u307E\u3059\uFF09", "ng");
    const A = g.a[0], B = g.b[0], hz = w.dir === "h";
    if (hz ? !(Math.abs(A.x - B.x) < 5e-3 && Math.abs(A.w - B.w) < 5e-3) : !(Math.abs(A.y - B.y) < 5e-3 && Math.abs(A.h - B.h) < 5e-3))
      return toast("\u3064\u306A\u3052\u308B\u3068\u9577\u65B9\u5F62\u306B\u306A\u3089\u306A\u3044\u306E\u3067\u6D88\u305B\u307E\u305B\u3093\u3002\u5148\u306B\u58C1\u3092\u52D5\u304B\u3057\u3066\u5E45\u3092\u305D\u308D\u3048\u3066\u304F\u3060\u3055\u3044", "ng");
    commit();
    const ia = f.rooms.indexOf(A), ib = f.rooms.indexOf(B);
    const big = Math.abs(A.w * A.h - B.w * B.h) < 0.01 ? ia < ib ? A : B : A.w * A.h > B.w * B.h ? A : B, small = big === A ? B : A;
    const x0 = Math.min(A.x, B.x), y0 = Math.min(A.y, B.y), x1 = Math.max(A.x + A.w, B.x + B.w), y1 = Math.max(A.y + A.h, B.y + B.h);
    big.x = r3(x0);
    big.y = r3(y0);
    big.w = r3(x1 - x0);
    big.h = r3(y1 - y0);
    f.rooms.splice(f.rooms.indexOf(small), 1);
    f.open = f.open.filter((o) => !g.ops.includes(o));
    sel = { t: "room", id: big.id };
    changed();
    toast(`\u58C1\u3092\u6D88\u3057\u3066\u300C${big.name}\u300D\u3092${fmt(big.w * big.h / JO)}\u5E16\u306B\u3057\u307E\u3057\u305F`);
  }
  function splitRoom(r) {
    commit();
    const f = F();
    const gs = snapOn ? MOD : 0.01;
    const hz = r.h >= r.w;
    const len = hz ? r.h : r.w;
    let cut = snapTo(len / 2, gs);
    if (cut < gs || cut > len - gs) cut = r3(len / 2);
    const n = { ...r, id: uid(), name: r.name + "2" };
    if (hz) {
      n.y = r3(r.y + cut);
      n.h = r3(r.h - cut);
      r.h = r3(cut);
    } else {
      n.x = r3(r.x + cut);
      n.w = r3(r.w - cut);
      r.w = r3(cut);
    }
    f.rooms.push(n);
    sel = { t: "wall", w: hz ? { dir: "h", c: n.y, s: r.x, e: r.x + r.w } : { dir: "v", c: n.x, s: r.y, e: r.y + r.h } };
    changed();
    toast("\u58C1\u3092\u8DB3\u3057\u307E\u3057\u305F\u3002\u9EC4\u8272\u306E\u58C1\u3092\u30C9\u30E9\u30C3\u30B0\u3057\u3066\u4F4D\u7F6E\u3092\u6C7A\u3081\u3066\u304F\u3060\u3055\u3044");
  }
  var RELIEF = { "\u5099\u84C4\u5009\u5EAB": 1 / 50, "\u84C4\u96FB\u6C60\u7F6E\u5834": 1 / 50, "\u5B85\u914D\u30DC\u30C3\u30AF\u30B9": 1 / 100 };
  function stats(p = P) {
    const st = p.site;
    const sbk = roadSetback(st);
    const cut = st.cornerCutMode === "in" ? 0 : +st.cornerCut || 0;
    const site = Math.max(1, (+st.area > 0 ? +st.area : st.w * st.d) - sbk * st.w - cut);
    const allB = [];
    const fa = [];
    let extra = 0, garage = 0;
    const relA = {};
    p.floors.forEach((f) => {
      for (const r of f.rooms) {
        if (isBuild(r)) allB.push(r);
        if (!isFloor(r)) extra += r.w * r.h;
        if (r.type === "\u30AC\u30EC\u30FC\u30B8") garage += r.w * r.h;
        if (RELIEF[r.type]) relA[r.type] = (relA[r.type] || 0) + r.w * r.h;
      }
      fa.push(unionArea(f.rooms.filter(isFloor)));
    });
    const build = unionArea(allB);
    const total = fa.reduce((a, b) => a + b, 0);
    const relief = Math.min(garage, total / 5);
    const reliefs = Object.entries(relA).map(([t, a]) => ({ t, a, lim: total * RELIEF[t], cut: Math.min(a, total * RELIEF[t]) }));
    const yArea = total - relief - reliefs.reduce((a, x) => a + x.cut, 0);
    const fireBonus = (st.fire === "\u6E96\u9632\u706B\u5730\u57DF" || st.fire === "\u9632\u706B\u5730\u57DF") && st.fireproof ? 10 : 0;
    const kl = +st.kenpei + (st.corner ? 10 : 0) + fireBonus;
    const roadW = sbk ? 4 : +st.road;
    const roadLim = roadW < 12 ? roadW * +st.coef * 100 : Infinity;
    const yl = Math.min(+st.youseki, roadLim);
    const per = p.floors.map((f) => unionInfo(f.rooms.filter((r) => !isOut(r) && isBuild(r))));
    return {
      site,
      build,
      fa,
      total,
      yArea,
      relief,
      reliefs,
      fireBonus,
      extra,
      kl,
      yl,
      roadLim,
      kr: build / site * 100,
      yr: yArea / site * 100,
      maxB: site * kl / 100,
      maxF: site * yl / 100,
      tsubo: total / TSUBO,
      per
    };
  }
  function cornerCount(info) {
    const { xs, ys, cov } = info;
    if (!xs) return 0;
    const nx = xs.length - 1, ny = ys.length - 1;
    const at = (i, j) => i < 0 || j < 0 || i >= nx || j >= ny ? 0 : cov[i * ny + j];
    let n = 0;
    for (let i = 0; i <= nx; i++) for (let j = 0; j <= ny; j++) {
      const a = at(i - 1, j - 1), b = at(i, j - 1), c = at(i - 1, j), d = at(i, j);
      const s = a + b + c + d;
      if (s === 1 || s === 3) n++;
      else if (s === 2 && a === d) n += 2;
    }
    return n;
  }
  function limitState(s = stats()) {
    const ngB = s.kr > s.kl + 1e-6, ngY = s.yr > s.yl + 1e-6;
    return { ngB, ngY, ng: ngB || ngY, warnB: !ngB && s.kr > s.kl * 0.95, warnY: !ngY && s.yr > s.yl * 0.95 };
  }
  function onEdge(o, r) {
    const hz = (o.rot || 0) % 180 === 0, e = 0.16;
    if (hz) return o.x >= r.x - 0.01 && o.x <= r.x + r.w + 0.01 && (Math.abs(o.y - r.y) < e || Math.abs(o.y - (r.y + r.h)) < e);
    return o.y >= r.y - 0.01 && o.y <= r.y + r.h + 0.01 && (Math.abs(o.x - r.x) < e || Math.abs(o.x - (r.x + r.w)) < e);
  }
  function onOuter(o, segs) {
    const hz = (o.rot || 0) % 180 === 0;
    return segs.some((s) => s.dir === "h" === hz && Math.abs((hz ? o.y : o.x) - s.c) < 0.16 && (hz ? o.x : o.y) >= s.s - 0.01 && (hz ? o.x : o.y) <= s.e + 0.01);
  }
  function swingBox(o) {
    const d = odim(o);
    if (d.t !== "door") return null;
    const s = o.flip ? -1 : 1, w = d.w;
    if ((o.rot || 0) % 180 === 0) return { x: o.x - w / 2, y: s > 0 ? o.y : o.y - w, w, h: w };
    return { x: s > 0 ? o.x - w : o.x, y: o.y - w / 2, w, h: w };
  }
  function runChecks(p = P) {
    const out = [];
    const s = stats(p);
    const st = p.site;
    const L = limitState(s);
    const add = (lv, title, detail, go) => out.push({ lv, title, detail, go });
    const jo = (r) => r.w * r.h / JO;
    if (L.ngB) add("ng", `\u5EFA\u853D\u7387\u30AA\u30FC\u30D0\u30FC\uFF1A${fmt(s.kr)}%\uFF08\u4E0A\u9650 ${s.kl}%\uFF09`, `\u5EFA\u7BC9\u9762\u7A4D\u3092\u3042\u3068 ${fmt(s.build - s.maxB, 2)}\u33A1 \u6E1B\u3089\u3059\u5FC5\u8981\u304C\u3042\u308A\u307E\u3059\u30022\u968E\u306E\u5F35\u308A\u51FA\u3057\u3084\u5439\u629C\u3082\u5EFA\u7BC9\u9762\u7A4D\u306B\u5165\u308A\u307E\u3059\u3002`);
    else if (L.warnB) add("warn", `\u5EFA\u853D\u7387\u304C\u4E0A\u9650\u306B\u8FD1\u3044\uFF1A${fmt(s.kr)}% / ${s.kl}%`, `\u6B8B\u308A ${fmt(s.maxB - s.build, 2)}\u33A1\u3002\u767B\u8A18\u306E\u6577\u5730\u9762\u7A4D\u3084\u6E2C\u91CF\u3067\u6570\u5B57\u304C\u5909\u308F\u308B\u3068\u8D85\u3048\u308B\u304A\u305D\u308C\u304C\u3042\u308A\u307E\u3059\u3002`);
    else add("ok", `\u5EFA\u853D\u7387 ${fmt(s.kr)}%\uFF08\u4E0A\u9650 ${s.kl}%\uFF09`, `\u3042\u3068 ${fmt(s.maxB - s.build, 2)}\u33A1 \u5E83\u3052\u3089\u308C\u307E\u3059\u3002`);
    if (L.ngY) add("ng", `\u5BB9\u7A4D\u7387\u30AA\u30FC\u30D0\u30FC\uFF1A${fmt(s.yr)}%\uFF08\u4E0A\u9650 ${fmt(s.yl, 0)}%\uFF09`, `\u5EF6\u5E8A\u9762\u7A4D\u3092\u3042\u3068 ${fmt(s.yArea - s.maxF, 2)}\u33A1\uFF08${fmt((s.yArea - s.maxF) / JO)}\u5E16\uFF09\u6E1B\u3089\u3059\u5FC5\u8981\u304C\u3042\u308A\u307E\u3059\u3002${s.roadLim < +st.youseki ? `\u524D\u9762\u9053\u8DEF\u306E\u5E45\uFF08${st.road}m\uFF09\u3067\u4E0A\u9650\u304C ${fmt(s.roadLim, 0)}% \u306B\u4E0B\u304C\u3063\u3066\u3044\u307E\u3059\u3002` : ""}`);
    else if (L.warnY) add("warn", `\u5BB9\u7A4D\u7387\u304C\u4E0A\u9650\u306B\u8FD1\u3044\uFF1A${fmt(s.yr)}% / ${fmt(s.yl, 0)}%`, `\u6B8B\u308A ${fmt(s.maxF - s.yArea, 2)}\u33A1\u3002`);
    else add("ok", `\u5BB9\u7A4D\u7387 ${fmt(s.yr)}%\uFF08\u4E0A\u9650 ${fmt(s.yl, 0)}%\uFF09`, `\u3042\u3068 ${fmt(s.maxF - s.yArea, 2)}\u33A1\uFF08${fmt((s.maxF - s.yArea) / JO)}\u5E16\uFF09\u5E83\u3052\u3089\u308C\u307E\u3059\u3002`);
    if (+st.road < 4 && !roadSetback(st)) add("warn", `\u524D\u9762\u9053\u8DEF\u304C ${st.road}m\uFF084m\u672A\u6E80\uFF09`, "\u9053\u8DEF\u306E\u4E2D\u5FC3\u304B\u30892m\u4E0B\u304C\u3063\u305F\u7DDA\u304C\u6577\u5730\u306E\u5883\u754C\u306B\u306A\u308B\u300C\u30BB\u30C3\u30C8\u30D0\u30C3\u30AF\u300D\u304C\u5FC5\u8981\u306A\u3053\u3068\u304C\u3042\u308A\u307E\u3059\u3002\u6577\u5730\u9762\u7A4D\u304C\u6E1B\u308B\u306E\u3067\u3001\u62C5\u5F53\u8005\u306B\u78BA\u8A8D\u3057\u3066\u304F\u3060\u3055\u3044\u3002");
    p.floors.forEach((f, fi) => {
      for (const r of f.rooms) {
        if (r.x < -1e-6 || r.y < -1e-6 || r.x + r.w > st.w + 1e-6 || r.y + r.h > st.d + 1e-6) add("ng", `${fi + 1}F\u300C${r.name}\u300D\u304C\u6577\u5730\u304B\u3089\u306F\u307F\u51FA\u3057\u3066\u3044\u307E\u3059`, "", { fi, t: "room", id: r.id });
      }
      const b = f.rooms.filter((r) => isBuild(r) && !isOut(r));
      if (b.length) {
        const x0 = Math.min(...b.map((r) => r.x)), y0 = Math.min(...b.map((r) => r.y));
        const x1 = Math.max(...b.map((r) => r.x + r.w)), y1 = Math.max(...b.map((r) => r.y + r.h));
        const dmin = Math.min(x0, y0, st.w - x1, st.d - y1);
        const need = Math.max(0.5, +st.setback || 0);
        if (dmin < need - 1e-6 && dmin >= 0) add(
          +st.setback && dmin < +st.setback ? "ng" : "warn",
          `${fi + 1}F \u5916\u58C1\u304C\u6577\u5730\u5883\u754C\u304B\u3089 ${fmt(dmin, 2)}m`,
          +st.setback ? `\u5916\u58C1\u5F8C\u9000 ${st.setback}m \u306E\u6307\u5B9A\u3092\u6E80\u305F\u3057\u3066\u3044\u307E\u305B\u3093\u3002` : "\u6C11\u6CD5\u3067\u306F\u5883\u754C\u304B\u308950cm\u4EE5\u4E0A\u96E2\u3059\u306E\u304C\u539F\u5247\u3067\u3059\uFF08\u58C1\u306E\u4E2D\u5FC3\u7DDA\u3067\u306F\u306A\u304F\u5916\u58C1\u9762\u3067\u6E2C\u308B\u306E\u3067\u3001\u5B9F\u969B\u306F\u3055\u3089\u306B\u8FD1\u304F\u306A\u308A\u307E\u3059\uFF09\u3002",
          null
        );
      }
    });
    p.floors.forEach((f, fi) => {
      const rs = f.rooms;
      for (let i = 0; i < rs.length; i++) for (let j = i + 1; j < rs.length; j++) {
        const a = overlap(rs[i], rs[j]);
        if (a > 0.01) add("warn", `${fi + 1}F\u300C${rs[i].name}\u300D\u3068\u300C${rs[j].name}\u300D\u304C\u91CD\u306A\u3063\u3066\u3044\u307E\u3059\uFF08${fmt(a, 2)}\u33A1\uFF09`, "\u91CD\u306A\u3063\u305F\u5206\u306F\u9762\u7A4D\u304C\u4E8C\u91CD\u306B\u306A\u3089\u306A\u3044\u3088\u3046\u8A08\u7B97\u3057\u3066\u3044\u307E\u3059\u304C\u3001\u56F3\u9762\u3068\u3057\u3066\u306F\u76F4\u3057\u3066\u304A\u304D\u307E\u3057\u3087\u3046\u3002", { fi, t: "room", id: rs[j].id });
      }
    });
    const used = p.floors.map((f) => f.rooms.some((r) => !isOut(r)));
    const has2 = used.slice(1).some(Boolean);
    for (let fi = 1; fi < p.floors.length; fi++) {
      if (!used[fi]) continue;
      const lo = p.floors[fi - 1].rooms.filter((r) => r.type === "\u968E\u6BB5"), up = p.floors[fi].rooms.filter((r) => r.type === "\u968E\u6BB5");
      if (!lo.length || !up.length) add("ng", `\u968E\u6BB5\u304C${fi}F\u3068${fi + 1}F\u306E\u4E21\u65B9\u306B\u3042\u308A\u307E\u305B\u3093`, `${fi + 1}\u968E\u304C\u3042\u308B\u5834\u5408\u306F\u3001${fi}F\u3068${fi + 1}F\u306E\u540C\u3058\u4F4D\u7F6E\u306B\u968E\u6BB5\u3092\u7F6E\u3044\u3066\u304F\u3060\u3055\u3044\uFF08\u90E8\u5C4B\u3092\u9078\u3093\u3067\u300C\u25CBF\u306B\u3082\u30B3\u30D4\u30FC\u300D\u304C\u4FBF\u5229\u3067\u3059\uFF09\u3002`);
      else if (!lo.some((a) => up.some((b) => overlap(a, b) > 0.3))) add("warn", `${fi}F\u3068${fi + 1}F\u306E\u968E\u6BB5\u306E\u4F4D\u7F6E\u304C\u305A\u308C\u3066\u3044\u307E\u3059`, "\u968E\u6BB5\u306F\u4E0A\u4E0B\u3067\u540C\u3058\u4F4D\u7F6E\u306B\u305D\u308D\u3048\u308B\u5FC5\u8981\u304C\u3042\u308A\u307E\u3059\u3002", { fi, t: "room", id: up[0].id });
    }
    const bl = (fi) => p.floors[fi].rooms.filter((r) => isBuild(r) && !isOut(r));
    for (let fi = 1; fi < p.floors.length; fi++) {
      const u1 = bl(fi - 1), u2 = bl(fi);
      if (!u1.length || !u2.length) continue;
      const a1 = unionArea(u1), a2 = unionArea(u2), over = unionArea([...u1, ...u2]) - a1;
      if (over > 0.3) add("info", `${fi + 1}F\u304C${fi}F\u3088\u308A ${fmt(over, 2)}\u33A1 \u5F35\u308A\u51FA\u3057\u3066\u3044\u307E\u3059\uFF08\u30AA\u30FC\u30D0\u30FC\u30CF\u30F3\u30B0\uFF09`, "\u4E0B\u306B\u67F1\u3084\u58C1\u304C\u306A\u3044\u90E8\u5206\u306F\u69CB\u9020\u306E\u88DC\u5F37\u3084\u65AD\u71B1\u306E\u5DE5\u592B\u304C\u5FC5\u8981\u3067\u3001\u8CBB\u7528\u304C\u4E0A\u304C\u308A\u3084\u3059\u3044\u6240\u3067\u3059\u3002");
      if (fi === 1) {
        const ratio = a2 / a1;
        add(ratio > 0.9 ? "ok" : "info", `\u7DCF\u4E8C\u968E\u7387 ${fmt(ratio * 100, 0)}%\uFF081F ${fmt(a1, 1)}\u33A1 / 2F ${fmt(a2, 1)}\u33A1\uFF09`, ratio > 0.9 ? "1F\u30682F\u304C\u307B\u307C\u540C\u3058\u5F62\u3002\u5C4B\u6839\u30FB\u57FA\u790E\u304C\u5C0F\u3055\u304F\u6E08\u307F\u3001\u576A\u5358\u4FA1\u3092\u6291\u3048\u3084\u3059\u3044\u5F62\u3067\u3059\u3002" : "1F\u304C\u5927\u304D\u3044\u5206\u3001\u5C4B\u6839\u3068\u57FA\u790E\u304C\u5897\u3048\u308B\u306E\u3067\u3001\u540C\u3058\u5EF6\u5E8A\u3067\u3082\u7DCF\u4E8C\u968E\u3088\u308A\u5272\u9AD8\u306B\u306A\u308A\u304C\u3061\u3067\u3059\u3002");
      }
    }
    heightChecks(p, s, add);
    landChecks(p, s, add);
    const c1 = cornerCount(s.per[0]);
    if (c1) add(c1 > 8 ? "warn" : c1 > 4 ? "info" : "ok", `1F\u306E\u5916\u5F62\u306E\u89D2\u304C ${c1} \u500B`, c1 > 4 ? "\u51F9\u51F8\u304C\u5897\u3048\u308B\u307B\u3069\u5916\u58C1\u30FB\u5C4B\u6839\u30FB\u57FA\u790E\u306E\u624B\u9593\u304C\u304B\u304B\u308A\u3001\u8CBB\u7528\u3068\u96E8\u6F0F\u308A\u30EA\u30B9\u30AF\u304C\u5897\u3048\u307E\u3059\u3002\u56DB\u89D2\uFF084\u3064\uFF09\u306B\u8FD1\u3044\u307B\u3069\u6709\u5229\u3067\u3059\u3002" : "\u30B7\u30F3\u30D7\u30EB\u306A\u56DB\u89D2\u5F62\u3067\u3001\u30B3\u30B9\u30C8\u9762\u3067\u6709\u5229\u3067\u3059\u3002");
    const segsF = p.floors.map((f) => outerSegs(f.rooms.filter((r) => !isOut(r))));
    p.floors.forEach((f, fi) => {
      for (const r of f.rooms) {
        const go = { fi, t: "room", id: r.id }, j = jo(r);
        if (isHabitable(r)) {
          const wins = f.open.filter((o) => odim(o).t === "win" && onEdge(o, r) && onOuter(o, segsF[fi]));
          const wa = wins.reduce((a, o) => {
            const d = odim(o);
            return a + d.w * Math.max(0, d.head - d.sill);
          }, 0);
          const need = r.w * r.h / 7;
          if (!wins.length) add("warn", `${fi + 1}F\u300C${r.name}\u300D\u306B\u5916\u306B\u9762\u3057\u305F\u7A93\u304C\u3042\u308A\u307E\u305B\u3093`, `\u5C45\u5BA4\u306B\u306F\u5E8A\u9762\u7A4D\u306E1/7\u4EE5\u4E0A\u306E\u63A1\u5149\u304C\u5FC5\u8981\u3067\u3059\uFF08\u3053\u306E\u90E8\u5C4B\u306A\u3089\u7D04${fmt(need, 2)}\u33A1\uFF09\u3002`, go);
          else if (wa < need) add("warn", `${fi + 1}F\u300C${r.name}\u300D\u306E\u7A93\u304C\u5C0F\u3055\u3081\uFF08${fmt(wa, 2)}\u33A1 / \u76EE\u5B89${fmt(need, 2)}\u33A1\uFF09`, "\u63A1\u5149\u306E\u76EE\u5B89\uFF08\u5E8A\u9762\u7A4D\u306E1/7\uFF09\u306B\u5C4A\u3044\u3066\u3044\u307E\u305B\u3093\u3002\u5B9F\u969B\u306F\u7A93\u306E\u4F4D\u7F6E\u3084\u96A3\u306E\u5EFA\u7269\u3068\u306E\u8DDD\u96E2\u306B\u3088\u308B\u88DC\u6B63\u304C\u3042\u308A\u307E\u3059\u3002", go);
        }
        if (!["\u5439\u629C", "\u968E\u6BB5", "\u5ECA\u4E0B", "\u30DB\u30FC\u30EB", "\u30D0\u30EB\u30B3\u30CB\u30FC", "\u30DD\u30FC\u30C1", "\u30A6\u30C3\u30C9\u30C7\u30C3\u30AD", "LDK", "\u30EA\u30D3\u30F3\u30B0", "\u30C0\u30A4\u30CB\u30F3\u30B0", "\u30AD\u30C3\u30C1\u30F3", "\u7384\u95A2"].includes(r.type)) {
          const doors = f.open.filter((o) => odim(o).t !== "win" && onEdge(o, r));
          if (!doors.length) add("info", `${fi + 1}F\u300C${r.name}\u300D\u306B\u51FA\u5165\u53E3\uFF08\u30C9\u30A2\u30FB\u5F15\u304D\u6238\uFF09\u304C\u3042\u308A\u307E\u305B\u3093`, "\u3069\u3053\u304B\u3089\u5165\u308B\u304B\u6C7A\u3081\u3066\u304A\u304F\u3068\u3001\u5BB6\u5177\u306E\u7F6E\u304D\u5834\u6240\u3084\u52D5\u7DDA\u306E\u30C1\u30A7\u30C3\u30AF\u304C\u6B63\u78BA\u306B\u306A\u308A\u307E\u3059\u3002", go);
        }
        if (r.type === "\u5B50\u3069\u3082\u90E8\u5C4B" && j < 4.5) add("warn", `${fi + 1}F\u300C${r.name}\u300D\u304C ${fmt(j)}\u5E16`, "\u30D9\u30C3\u30C9\u3068\u673A\u3092\u7F6E\u304F\u3068\u72ED\u304F\u611F\u3058\u3084\u3059\u3044\u5E83\u3055\u3067\u3059\uFF08\u76EE\u5B89 4.5\u301C6\u5E16\uFF09\u3002", go);
        if (r.type === "\u4E3B\u5BDD\u5BA4" && j < 6) add("info", `${fi + 1}F\u300C${r.name}\u300D\u304C ${fmt(j)}\u5E16`, "\u30C0\u30D6\u30EB\u30D9\u30C3\u30C9\u3084\u5C06\u6765\u30D9\u30C3\u30C9\u30922\u53F0\u4E26\u3079\u308B\u306A\u30896\u301C8\u5E16\u3042\u308B\u3068\u5B89\u5FC3\u3067\u3059\u3002", go);
        if (r.type === "\u5ECA\u4E0B" && Math.min(r.w, r.h) < 0.78) add("warn", `${fi + 1}F\u300C${r.name}\u300D\u306E\u5E45\u304C ${fmm(Math.min(r.w, r.h))}mm`, "\u58C1\u306E\u539A\u307F\u3092\u5F15\u304F\u3068\u5B9F\u969B\u306E\u901A\u8DEF\u306F\u3055\u3089\u306B\u72ED\u304F\u306A\u308A\u307E\u3059\uFF08\u82AF\u3005910mm\u3067\u6709\u52B9\u5E45\u306F\u7D04780mm\uFF09\u3002", go);
      }
    });
    const all = p.floors.flatMap((f, fi) => f.rooms.map((r) => ({ ...r, fi })));
    const cnt = (t) => all.filter((r) => r.type === t).length;
    if (!cnt("\u7384\u95A2")) add("warn", "\u7384\u95A2\u304C\u3042\u308A\u307E\u305B\u3093", "");
    if (!cnt("\u6D74\u5BA4")) add("warn", "\u6D74\u5BA4\u304C\u3042\u308A\u307E\u305B\u3093", "");
    if (!cnt("\u30C8\u30A4\u30EC")) add("warn", "\u30C8\u30A4\u30EC\u304C\u3042\u308A\u307E\u305B\u3093", "");
    else if (has2 && !p.floors.slice(1).some((f) => f.rooms.some((r) => r.type === "\u30C8\u30A4\u30EC"))) add("info", "2F\u306B\u30C8\u30A4\u30EC\u304C\u3042\u308A\u307E\u305B\u3093", "\u591C\u4E2D\u3084\u671D\u306E\u6DF7\u96D1\u3001\u5C06\u6765\u306E\u4ECB\u8B77\u3092\u8003\u3048\u308B\u3068\u30012F\u306B\u3082\u3042\u308B\u3068\u4FBF\u5229\u3067\u3059\uFF08\u7D0420\u301C40\u4E07\u5186\uFF09\u3002");
    const ldk = all.filter((r) => ["LDK", "\u30EA\u30D3\u30F3\u30B0", "\u30C0\u30A4\u30CB\u30F3\u30B0", "\u30AD\u30C3\u30C1\u30F3"].includes(r.type) && r.fi === 0);
    if (ldk.length) {
      const j = ldk.reduce((a, r) => a + jo(r), 0);
      add(j < 16 ? "info" : "ok", `LDK \u307E\u308F\u308A\u5408\u8A08 ${fmt(j)}\u5E16`, j < 16 ? "4\u4EBA\u5BB6\u65CF\u306A\u3089\u30C0\u30A4\u30CB\u30F3\u30B0\u30C6\u30FC\u30D6\u30EB\u3068\u30BD\u30D5\u30A1\u3092\u4E21\u65B9\u7F6E\u304F\u306B\u306F16\u5E16\u4EE5\u4E0A\u304C\u76EE\u5B89\u3067\u3059\u3002" : "4\u4EBA\u5BB6\u65CF\u3067\u3082\u3086\u3063\u305F\u308A\u4F7F\u3048\u308B\u5E83\u3055\u3067\u3059\u3002");
    }
    const store = all.filter((r) => rt(r.type).cat === "store").reduce((a, r) => a + r.w * r.h, 0);
    if (s.total > 0) {
      const sr = store / s.total * 100;
      add(sr < 8 ? "warn" : sr < 12 ? "info" : "ok", `\u53CE\u7D0D\u7387 ${fmt(sr)}%\uFF08\u53CE\u7D0D ${fmt(store / JO)}\u5E16\uFF09`, sr < 12 ? "\u4E00\u822C\u7684\u306B\u306F\u5EF6\u5E8A\u306E10\u301C15%\u304C\u76EE\u5B89\u3002\u5C11\u306A\u3044\u3068\u7269\u304C\u90E8\u5C4B\u306B\u3042\u3075\u308C\u304C\u3061\u3067\u3059\u3002" : "\u53CE\u7D0D\u306F\u5341\u5206\u306A\u91CF\u3067\u3059\u3002");
    }
    p.floors.forEach((f, fi) => {
      const fs = f.furn.filter((o) => !["car", "carK", "bike"].includes(o.kind));
      for (const o of fs) {
        const b = fbox(o);
        const room = f.rooms.find((r) => o.x >= r.x && o.x <= r.x + r.w && o.y >= r.y && o.y <= r.y + r.h);
        if (room && overlap(b, room) < b.w * b.h - 0.01) add("warn", `${fi + 1}F\u300C${fdim(o).n}\u300D\u304C\u300C${room.name}\u300D\u304B\u3089\u306F\u307F\u51FA\u3057\u3066\u3044\u307E\u3059`, "", { fi, t: "furn", id: o.id });
      }
      for (let i = 0; i < fs.length; i++) for (let j = i + 1; j < fs.length; j++) {
        if (overlap(fbox(fs[i]), fbox(fs[j])) > 0.02) add("warn", `${fi + 1}F\u300C${fdim(fs[i]).n}\u300D\u3068\u300C${fdim(fs[j]).n}\u300D\u304C\u91CD\u306A\u3063\u3066\u3044\u307E\u3059`, "", { fi, t: "furn", id: fs[j].id });
      }
      for (const o of f.open) {
        const sb2 = swingBox(o);
        if (!sb2) continue;
        const hit = fs.find((x) => overlap(fbox(x), sb2) > 0.02);
        if (hit) add("warn", `${fi + 1}F \u30C9\u30A2\u3092\u958B\u3051\u308B\u3068\u300C${fdim(hit).n}\u300D\u306B\u5F53\u305F\u308A\u307E\u3059`, "\u30C9\u30A2\u306E\u5411\u304D\u3092\u53CD\u8EE2\u3059\u308B\u304B\u3001\u5F15\u304D\u6238\u306B\u3059\u308B\u304B\u3001\u5BB6\u5177\u3092\u305A\u3089\u3057\u307E\u3057\u3087\u3046\u3002", { fi, t: "open", id: o.id });
      }
    });
    const cars = p.floors[0].furn.filter((o) => ["car", "carK"].includes(o.kind));
    if (!cars.length) add("info", "\u99D0\u8ECA\u30B9\u30DA\u30FC\u30B9\u304C\u7F6E\u304B\u308C\u3066\u3044\u307E\u305B\u3093", "\u300C\u5BB6\u5177\u300D\u306E\u300C\u5916\u300D\u304B\u3089\u8ECA\u3092\u7F6E\u304F\u3068\u3001\u6577\u5730\u306B\u505C\u3081\u3089\u308C\u308B\u304B\u78BA\u304B\u3081\u3089\u308C\u307E\u3059\uFF08\u666E\u901A\u8ECA\u306F\u5E452.5m\xD7\u9577\u30555m\u304C\u76EE\u5B89\uFF09\u3002");
    for (const c of cars) {
      const b = fbox(c);
      if (b.x < 0 || b.y < 0 || b.x + b.w > st.w || b.y + b.h > st.d) add("warn", `${fdim(c).n}\u304C\u6577\u5730\u304B\u3089\u306F\u307F\u51FA\u3057\u3066\u3044\u307E\u3059`, "", { fi: 0, t: "furn", id: c.id });
      if (p.floors[0].rooms.some((r) => isBuild(r) && !isOut(r) && r.type !== "\u30AC\u30EC\u30FC\u30B8" && overlap(r, b) > 0.05)) add("warn", `${fdim(c).n}\u304C\u5EFA\u7269\u306B\u91CD\u306A\u3063\u3066\u3044\u307E\u3059`, "", { fi: 0, t: "furn", id: c.id });
      else if (b.x >= 0 && b.x + b.w <= st.w) {
        const side = Math.min(b.x, st.w - (b.x + b.w));
        if (side < 0.4 && b.w < 2.2) add("info", `${fdim(c).n}\u306E\u6A2A\u306E\u3059\u304D\u9593\u304C ${fmt(side, 2)}m`, "\u30C9\u30A2\u3092\u958B\u3051\u3066\u4E57\u308A\u964D\u308A\u3059\u308B\u306B\u306F\u3001\u8ECA\u306E\u6A2A\u306B60cm\u304F\u3089\u3044\u3042\u308B\u3068\u5B89\u5FC3\u3067\u3059\u3002");
      }
    }
    const allF = p.floors.flatMap((f) => f.furn);
    if (!allF.some((o) => o.kind === "fridge")) add("info", "\u51B7\u8535\u5EAB\u306E\u5834\u6240\u304C\u6C7A\u307E\u3063\u3066\u3044\u307E\u305B\u3093", "\u7F6E\u304D\u5834\u6240\u3068\u5E45\u3092\u6C7A\u3081\u3066\u304A\u304F\u3068\u3001\u30B3\u30F3\u30BB\u30F3\u30C8\u3084\u8CB7\u3044\u66FF\u3048\u6642\u306E\u30B5\u30A4\u30BA\u306E\u5931\u6557\u3092\u9632\u3052\u307E\u3059\u3002");
    if (!allF.some((o) => o.kind === "washer")) add("info", "\u6D17\u6FEF\u6A5F\u306E\u5834\u6240\u304C\u6C7A\u307E\u3063\u3066\u3044\u307E\u305B\u3093", "\u9632\u6C34\u30D1\u30F3\u30FB\u6392\u6C34\u30FB\u30B3\u30F3\u30BB\u30F3\u30C8\u306E\u4F4D\u7F6E\u306B\u95A2\u308F\u308A\u307E\u3059\u3002");
    add("info", "\u3053\u306E\u30A2\u30D7\u30EA\u3067\u78BA\u8A8D\u3057\u3066\u3044\u306A\u3044\u3053\u3068", "\u9053\u8DEF\u659C\u7DDA\u30FB\u96A3\u5730\u659C\u7DDA\u306E\u7D30\u304B\u3044\u7DE9\u548C\u3001\u5730\u533A\u8A08\u753B\u30FB\u5EFA\u7BC9\u5354\u5B9A\u3001\u65E5\u5F71\u898F\u5236\u3001\u69CB\u9020\uFF08\u8010\u9707\u7B49\u7D1A\u30FB3\u968E\u5EFA\u3066\u306E\u69CB\u9020\u8A08\u7B97\uFF09\u306F\u3001\u30CF\u30A6\u30B9\u30E1\u30FC\u30AB\u30FC\u306B\u5FC5\u305A\u78BA\u8A8D\u3057\u3066\u304F\u3060\u3055\u3044\u3002\u5317\u5074\u659C\u7DDA\u3068\u9AD8\u3055\u306F\u5C4B\u6839\u3092\u9664\u3044\u305F\u304A\u304A\u3088\u305D\u306E\u8A08\u7B97\u3067\u3059\u3002");
    const order = { ng: 0, warn: 1, info: 2, ok: 3 };
    return out.sort((a, b) => order[a.lv] - order[b.lv]);
  }
  function furnIssues(p, fi) {
    var _a, _b, _c;
    const f = p.floors[fi];
    const out = {};
    const fs = f.furn.filter((o) => !["car", "carK", "bike"].includes(o.kind));
    for (const o of fs) {
      const b = fbox(o);
      const room = f.rooms.find((r) => o.x >= r.x && o.x <= r.x + r.w && o.y >= r.y && o.y <= r.y + r.h);
      if (!room) {
        out[o.id] = `${fdim(o).n}\u304C\u90E8\u5C4B\u306E\u5916\u306B\u3042\u308A\u307E\u3059`;
        continue;
      }
      if (overlap(b, room) < b.w * b.h - 5e-3) out[o.id] = `${fdim(o).n}\u304C\u90E8\u5C4B\u304B\u3089\u306F\u307F\u51FA\u3057\u3066\u3044\u307E\u3059`;
    }
    for (let i = 0; i < fs.length; i++) for (let j = i + 1; j < fs.length; j++) {
      if (overlap(fbox(fs[i]), fbox(fs[j])) > 0.02) {
        out[_a = fs[j].id] || (out[_a] = `${fdim(fs[j]).n}\u3068${fdim(fs[i]).n}\u304C\u91CD\u306A\u3063\u3066\u3044\u307E\u3059`);
        out[_b = fs[i].id] || (out[_b] = `${fdim(fs[i]).n}\u3068${fdim(fs[j]).n}\u304C\u91CD\u306A\u3063\u3066\u3044\u307E\u3059`);
      }
    }
    for (const op of f.open) {
      const sb2 = swingBox(op);
      if (!sb2) continue;
      const hit = fs.find((x) => overlap(fbox(x), sb2) > 0.02);
      if (hit) out[_c = hit.id] || (out[_c] = `\u30C9\u30A2\u3092\u958B\u3051\u308B\u3068${fdim(hit).n}\u306B\u5F53\u305F\u308A\u307E\u3059`);
    }
    return out;
  }
  var svgSeq = 0;
  function planDefs(u) {
    const G = "#c9ccd2", g2 = "#b7bbc2";
    let wood = `<rect width="1.8" height="0.6" fill="#fff"/>`;
    const offs = [0.45, 1.25, 0.8, 0.15];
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
  var FLOOR_FILL = { wood: "wood", tatami: "tat", wet: "tile", stone: "stone", stair: "wood", deck: "deck", wdeck: "wdeck" };
  function tatamiLines(r) {
    let d = "";
    const U = 0.91;
    const rows = Math.max(1, Math.round(r.h / U)), rh = r.h / rows;
    for (let j = 0; j < rows; j++) {
      const y = r.y + j * rh;
      if (j) d += `M${r3(r.x)} ${r3(y)}H${r3(r.x + r.w)}`;
      for (let x = r.x + (j % 2 ? U : 2 * U); x < r.x + r.w - 0.05; x += 2 * U) d += `M${r3(x)} ${r3(y)}V${r3(y + rh)}`;
    }
    return d;
  }
  function furnSym(it, d) {
    var _a;
    const W = d.w, D = d.d, x0 = -W / 2, y0 = -D / 2;
    const kind = it.inv ? ((_a = INV[it.inv]) == null ? void 0 : _a.kind) || "" : String(it.kind);
    const st = 'stroke="#2e2e34" stroke-width="0.75" vector-effect="non-scaling-stroke"';
    const mono = (c) => c === "none" ? "none" : /^#(1f|22|2b|3b|55)/i.test(c) ? "#d4d5d9" : "#ffffff";
    const R = (x, y, w, h2, fill, rx = 0.02, extra = "") => `<rect x="${r3(x)}" y="${r3(y)}" width="${r3(Math.max(0.01, w))}" height="${r3(Math.max(0.01, h2))}" rx="${rx}" fill="${mono(fill)}" ${st} ${extra}/>`;
    const sym = d.s || { fridge: "fridge", cupboard: "store", shelf: "store", wardrobe: "store", washer: "washer", vanity: "vanity", piano: "piano", bike: "bike", mirror: "mirror" }[kind] || "box";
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
        for (let i = 0; i < n; i++) {
          const cx = x0 + gap * (i + 0.5) - cw / 2;
          h += R(cx, y0 - 0.36, cw, 0.4, "#b48c62", 0.06) + R(cx, -y0 - 0.04, cw, 0.4, "#b48c62", 0.06);
        }
        h += R(x0, y0, W, D, "#c9a173", 0.03) + R(x0 + 0.05, y0 + 0.05, W - 0.1, D - 0.1, "none", 0.02, 'stroke-opacity=".35"');
        break;
      }
      case "table":
        h += R(x0, y0, W, D, "#c9a173", 0.03) + R(x0 + 0.04, y0 + 0.04, W - 0.08, D - 0.08, "none", 0.02, 'stroke-opacity=".35"');
        break;
      case "tv":
        h += R(x0, y0, W, D, "#7a6656", 0.02) + R(-W * 0.36, y0 + 0.03, W * 0.72, 0.06, "#1f1f24", 0.01);
        break;
      case "kitchen": {
        h += R(x0, y0, W, D, "#f1f0ed", 0.02) + R(x0 + 0.04, y0 + 0.04, W - 0.08, D - 0.08, "none", 0.01, 'stroke-opacity=".3"');
        const sw = Math.min(0.75, W * 0.3);
        h += R(-W * 0.12 - sw / 2, -D * 0.27, sw, D * 0.5, "#d4dee5", 0.06);
        for (const [cx, cy] of [[W * 0.24, -D * 0.12], [W * 0.38, -D * 0.12], [W * 0.31, D * 0.14]]) h += `<circle cx="${r3(cx)}" cy="${r3(cy)}" r="0.085" fill="none" ${st}/><circle cx="${r3(cx)}" cy="${r3(cy)}" r="0.035" fill="#2e2e34"/>`;
        break;
      }
      case "tub":
        h += R(x0, y0, W, D, "#f5f8f9", 0.06) + R(x0 + 0.07, y0 + 0.07, W - 0.14, D - 0.14, "#d6e8f1", 0.18) + `<circle cx="${r3(-x0 - 0.22)}" cy="0" r="0.03" fill="none" ${st}/>`;
        break;
      case "toilet":
        h += R(x0 + W * 0.05, y0, W * 0.9, D * 0.25, "#ffffff", 0.03) + `<ellipse cx="0" cy="${r3(y0 + D * 0.6)}" rx="${r3(W * 0.42)}" ry="${r3(D * 0.36)}" fill="#ffffff" ${st}/><ellipse cx="0" cy="${r3(y0 + D * 0.62)}" rx="${r3(W * 0.26)}" ry="${r3(D * 0.22)}" fill="#fff" ${st}/>`;
        break;
      case "fridge":
        h += R(x0, y0, W, D, "#e4e7ea", 0.03) + `<path d="M0 ${r3(y0 + D * 0.2)}V${r3(-y0)}M${x0} ${r3(y0 + D * 0.2)}H${-x0}" ${st}/>`;
        break;
      case "washer":
        h += R(x0, y0, W, D, "#f2f4f6", 0.05) + `<circle cx="0" cy="${r3(D * 0.06)}" r="${r3(Math.min(W, D) * 0.32)}" fill="#fff" ${st}/>`;
        break;
      case "vanity":
        h += R(x0, y0, W, D, "#f4f4f2", 0.03) + `<ellipse cx="0" cy="${r3(D * 0.06)}" rx="${r3(W * 0.3)}" ry="${r3(D * 0.28)}" fill="#fff" ${st}/>`;
        break;
      case "store":
        h += R(x0, y0, W, D, "#cfae86", 0.01) + `<path d="M${x0} ${y0}L${-x0} ${-y0}M${-x0} ${y0}L${x0} ${-y0}" ${st} stroke-opacity=".45"/>`;
        break;
      case "piano":
        h += R(x0, y0, W, D, "#2b2725", 0.02) + R(x0 + 0.05, -y0 - D * 0.28, W - 0.1, D * 0.22, "#ffffff", 5e-3);
        break;
      case "plant":
        h += `<circle r="${r3(Math.min(W, D) / 2)}" fill="#fff" ${st} stroke-dasharray="3 2"/><circle cx="${r3(W * 0.12)}" cy="${r3(-D * 0.1)}" r="${r3(Math.min(W, D) * 0.28)}" fill="none" ${st}/><circle r="${r3(Math.min(W, D) * 0.1)}" fill="#fff" ${st}/>`;
        break;
      case "car":
        h += R(x0, y0, W, D, d.c || "#7a8ca5", 0.35) + R(x0 + 0.12, y0 + D * 0.3, W - 0.24, D * 0.4, "rgba(255,255,255,.28)", 0.15) + R(x0 + 0.16, -y0 - D * 0.3 - 0.1, W - 0.32, 0.3, "#3b4552", 0.08) + R(x0 + 0.16, y0 + D * 0.2, W - 0.32, 0.22, "#3b4552", 0.08);
        break;
      case "bike":
        h = `<circle cx="0" cy="${r3(y0 + 0.3)}" r="0.3" fill="none" ${st}/><circle cx="0" cy="${r3(-y0 - 0.3)}" r="0.3" fill="none" ${st}/><path d="M0 ${r3(y0 + 0.3)}V${r3(-y0 - 0.3)}M${-W / 2} ${r3(y0 + 0.2)}H${W / 2}" ${st}/>`;
        break;
      case "mirror":
        h += R(x0, y0 + D * 0.3, W, D * 0.4, "#d6dde4", 0.01);
        break;
      default:
        h += R(x0, y0, W, D, d.photo ? "#efe9df" : "#ece5d9", 0.04) + R(x0 + 0.04, y0 + 0.04, W - 0.08, D - 0.08, "none", 0.03, 'stroke-opacity=".3"');
    }
    return { h, generic: sym === "box" || sym === "custom" };
  }
  function planSVG(p, fi, o = {}) {
    var _a, _b, _c, _d, _e, _f, _g;
    const st = p.site, k = o.k || 30, fs = (o.fs || 12) / k, f = p.floors[fi] || { rooms: [], furn: [], open: [] };
    const ns = 'vector-effect="non-scaling-stroke"';
    const u = o.interactive ? "hbM" : "hb" + ++svgSeq + "_";
    let h = planDefs(u);
    h += `<rect x="-2" y="${st.d}" width="${st.w + 4}" height="${st.road}" fill="url(#${u}asph)"/>`;
    h += `<path d="M-2 ${st.d}H${st.w + 2}M-2 ${st.d + st.road}H${st.w + 2}" stroke="#8b8e96" stroke-width="1" ${ns}/>`;
    if (+st.road >= 4) h += `<path d="M-2 ${st.d + st.road / 2}H${st.w + 2}" stroke="#a4a7ae" stroke-width="0.8" stroke-dasharray="14 5 2 5" ${ns}/>`;
    h += `<rect x="0" y="0" width="${st.w}" height="${st.d}" fill="url(#${u}grass)"/>`;
    const sbk = roadSetback(st);
    if (sbk) h += `<rect x="0" y="${st.d - sbk}" width="${st.w}" height="${sbk}" fill="url(#${u}sb)"/><text class="t" x="${st.w / 2}" y="${st.d - sbk / 2}" font-size="${fs * 0.8}" fill="#b24a40" text-anchor="middle" dominant-baseline="central">\u30BB\u30C3\u30C8\u30D0\u30C3\u30AF ${fmt(sbk, 2)}m</text>`;
    if (o.grid !== false) {
      let g = "";
      for (let x = 0.91; x < st.w - 1e-6; x += 0.91) g += `M${r3(x)} 0V${st.d}`;
      for (let y = 0.91; y < st.d - 1e-6; y += 0.91) g += `M0 ${r3(y)}H${st.w}`;
      h += `<path d="${g}" stroke="#e3e6eb" stroke-width="0.6" fill="none" ${ns}/>`;
    }
    h += `<rect x="0" y="0" width="${st.w}" height="${st.d}" fill="none" stroke="#b5544a" stroke-width="1.3" stroke-dasharray="10 3 2 3" ${ns}/>`;
    h += `<text class="t" x="${st.w / 2}" y="${st.d + st.road / 2}" font-size="${fs}" fill="#55565c" text-anchor="middle" dominant-baseline="central" style="paint-order:stroke" stroke="#f0f1f3" stroke-width="${fs * 0.5}">\u524D\u9762\u9053\u8DEF \u5E45\u54E1 ${st.road}m\uFF08${esc(st.roadDir)}\uFF09</text>`;
    const [sx, sy] = southVec(st.roadDir);
    const nx = -sx, ny = -sy;
    const ax = -0.9, ay = -0.9, al = 0.55;
    h += `<g><circle cx="${ax}" cy="${ay}" r="${al}" fill="#fff" stroke="#888" stroke-width="1" ${ns}/><path d="M${ax + nx * al * 0.85} ${ay + ny * al * 0.85}L${ax - ny * al * 0.35} ${ay + nx * al * 0.35}L${ax + ny * al * 0.35} ${ay - nx * al * 0.35}Z" fill="#c0392b"/><text class="t" x="${ax + nx * al * 1.5}" y="${ay + ny * al * 1.5}" font-size="${fs}" font-weight="700" fill="#c0392b" text-anchor="middle" dominant-baseline="central">N</text></g>`;
    h += `<text class="t" x="${st.w / 2}" y="${-0.35}" font-size="${fs}" fill="#8a4a42" text-anchor="middle" dominant-baseline="central">${fmm(st.w)}</text>`;
    h += `<text class="t" transform="translate(${st.w + 0.4},${st.d / 2}) rotate(90)" font-size="${fs}" fill="#8a4a42" text-anchor="middle" dominant-baseline="central">${fmm(st.d)}</text>`;
    if (o.under !== false && ((_a = f.under) == null ? void 0 : _a.src)) {
      const un = f.under;
      h += `<image href="${un.src}" x="${un.x}" y="${un.y}" width="${un.w}" height="${un.w * un.ar}" opacity="${(_b = un.op) != null ? _b : 0.5}" preserveAspectRatio="none" pointer-events="none"/>`;
    }
    const dim = ((_c = f.under) == null ? void 0 : _c.src) && o.under !== false;
    const inR = f.rooms.filter((r) => !isOut(r));
    if (o.ghost) {
      const og = p.floors[fi > 0 ? fi - 1 : 1] || { rooms: [] };
      for (const r of og.rooms) h += `<rect x="${r.x}" y="${r.y}" width="${r.w}" height="${r.h}" fill="none" stroke="#8d877c" stroke-dasharray="4 3" stroke-width="1" ${ns} pointer-events="none"/>`;
    }
    const selId = (_d = o.sel) == null ? void 0 : _d.id;
    for (const r of f.rooms) {
      const t = rt(r.type), on = selId === r.id, out = isOut(r);
      const pat = r.type === "\u30AC\u30EC\u30FC\u30B8" ? "conc" : FLOOR_FILL[t.f];
      const fill = r.type === "\u5439\u629C" || !pat ? "#ffffff" : `url(#${u}${pat})`;
      h += `<g data-id="${r.id}" data-t="room"><rect x="${r.x}" y="${r.y}" width="${r.w}" height="${r.h}" fill="${fill}" fill-opacity="${dim ? 0.5 : 1}" stroke="${on ? "#f5b62a" : out ? "#8f8d9c" : "none"}" stroke-width="${on ? 3 : 1.2}" ${ns} ${r.type === "\u5439\u629C" || out ? 'stroke-dasharray="5 4"' : ""}/>`;
      if (t.f === "tatami") h += `<path d="${tatamiLines(r)}" stroke="#3a3a40" stroke-width="0.014" fill="none"/>`;
      if (r.type === "\u5439\u629C") h += `<path d="M${r.x} ${r.y}L${r.x + r.w} ${r.y + r.h}M${r.x + r.w} ${r.y}L${r.x} ${r.y + r.h}" stroke="#b9b6c6" stroke-width="1" ${ns}/>`;
      if (r.type === "\u968E\u6BB5") {
        let sp = "";
        const n = Math.max(2, Math.round(Math.max(r.w, r.h) / 0.23));
        const ax2 = r.w >= r.h;
        for (let i = 1; i < n; i++) sp += ax2 ? `M${r3(r.x + r.w * i / n)} ${r.y}V${r.y + r.h}` : `M${r.x} ${r3(r.y + r.h * i / n)}H${r.x + r.w}`;
        h += `<path d="${sp}" stroke="#3a3a40" stroke-width="0.012"/>`;
        const up = (((_e = p.floors[fi + 1]) == null ? void 0 : _e.rooms) || []).some((x) => x.type === "\u968E\u6BB5"), m = 0.2;
        const [x1, y1, x2, y2] = ax2 ? [r.x + m, r.y + r.h / 2, r.x + r.w - m, r.y + r.h / 2] : [r.x + r.w / 2, r.y + r.h - m, r.x + r.w / 2, r.y + m];
        const ah = 0.16, ux = ax2 ? 1 : 0, uy = ax2 ? 0 : -1;
        h += `<path d="M${x1} ${y1}L${x2} ${y2}M${x2 - ux * ah - uy * ah * 0.6} ${y2 - uy * ah + ux * ah * 0.6}L${x2} ${y2}L${x2 - ux * ah + uy * ah * 0.6} ${y2 - uy * ah - ux * ah * 0.6}" stroke="#1b1b1f" stroke-width="0.018" fill="none"/>`;
        h += `<circle cx="${x1}" cy="${y1}" r="0.05" fill="#1b1b1f"/><text class="t" x="${x1 + (ax2 ? 0.05 : 0.18)}" y="${y1 + (ax2 ? -0.2 : 0)}" font-size="${fs * 0.65}" fill="#1b1b1f" font-weight="700" dominant-baseline="central">${up ? "UP" : "DN"}</text>`;
      }
      h += `</g>`;
    }
    const segs = wallSegs(inR), outer = outerSegs(inR);
    let wp = "";
    for (const s2 of segs) wp += s2.dir === "h" ? `M${r3(s2.s)} ${s2.c}H${r3(s2.e)}` : `M${s2.c} ${r3(s2.s)}V${r3(s2.e)}`;
    h += `<path d="${wp}" stroke="#1b1b1f" stroke-width="0.11" stroke-linecap="square" fill="none" pointer-events="none"/><path d="${wp}" stroke="url(#${u}wh)" stroke-width="0.08" stroke-linecap="square" fill="none" pointer-events="none"/>`;
    let op2 = "";
    for (const s2 of outer) op2 += s2.dir === "h" ? `M${r3(s2.s)} ${s2.c}H${r3(s2.e)}` : `M${s2.c} ${r3(s2.s)}V${r3(s2.e)}`;
    h += `<path d="${op2}" stroke="#1b1b1f" stroke-width="0.17" stroke-linecap="square" fill="none" pointer-events="none"/><path d="${op2}" stroke="url(#${u}wh)" stroke-width="0.135" stroke-linecap="square" fill="none" pointer-events="none"/>`;
    const posts = /* @__PURE__ */ new Map();
    for (const s2 of segs) for (const v of [s2.s, s2.e]) {
      const [x, y] = s2.dir === "h" ? [v, s2.c] : [s2.c, v];
      posts.set(`${r3(x)},${r3(y)}`, [x, y]);
    }
    h += `<g fill="#ffffff" stroke="#1b1b1f" stroke-width="0.014" pointer-events="none">${[...posts.values()].map(([x, y]) => `<rect x="${r3(x - 0.07)}" y="${r3(y - 0.07)}" width="0.14" height="0.14"/><path d="M${r3(x - 0.07)} ${r3(y - 0.07)}l0.14 0.14m0 -0.14l-0.14 0.14"/>`).join("")}</g>`;
    const bR = inR.filter(isBuild);
    if (bR.length && o.dims !== false) {
      const X0 = Math.min(...bR.map((r) => r.x)), X1 = Math.max(...bR.map((r) => r.x + r.w)), Y0 = Math.min(...bR.map((r) => r.y)), Y1 = Math.max(...bR.map((r) => r.y + r.h));
      const xs = [...new Set(bR.flatMap((r) => [r3(r.x), r3(r.x + r.w)]))].sort((a2, b2) => a2 - b2);
      const ys = [...new Set(bR.flatMap((r) => [r3(r.y), r3(r.y + r.h)]))].sort((a2, b2) => a2 - b2);
      const fsz = fs * 0.62, gap = Math.max(0.35, fs * 1.6), tk = 0.07;
      let dl = "", dt = "";
      const fits = (L, t) => L * k > t.length * fsz * k * 0.62 + 4;
      const chainH = (arr, y) => {
        dl += `M${arr[0]} ${y}H${arr[arr.length - 1]}`;
        arr.forEach((x) => {
          dl += `M${x - tk} ${y + tk}L${x + tk} ${y - tk}M${x} ${y + gap * 0.35}V${y - tk}`;
        });
        for (let i = 0; i < arr.length - 1; i++) {
          const L = arr[i + 1] - arr[i], t = fmm(L);
          if (fits(L, t)) dt += `<text class="t" x="${(arr[i] + arr[i + 1]) / 2}" y="${y - fsz * 0.65}" font-size="${fsz}" fill="#26262b" text-anchor="middle" dominant-baseline="central">${t}</text>`;
        }
      };
      const chainV = (arr, x) => {
        dl += `M${x} ${arr[0]}V${arr[arr.length - 1]}`;
        arr.forEach((y) => {
          dl += `M${x - tk} ${y + tk}L${x + tk} ${y - tk}M${x + gap * 0.35} ${y}H${x - tk}`;
        });
        for (let i = 0; i < arr.length - 1; i++) {
          const L = arr[i + 1] - arr[i], t = fmm(L);
          if (fits(L, t)) dt += `<text class="t" transform="translate(${x - fsz * 0.65},${(arr[i] + arr[i + 1]) / 2}) rotate(-90)" font-size="${fsz}" fill="#26262b" text-anchor="middle" dominant-baseline="central">${t}</text>`;
        }
      };
      const gx = Math.min(gap, Math.max(0.2, X0 / 2.4)), gy = Math.min(gap, Math.max(0.2, Y0 / 2.4));
      chainH(xs, Y0 - gy);
      chainV(ys, X0 - gx);
      if (xs.length > 2) chainH([r3(X0), r3(X1)], Y0 - gy * 2);
      if (ys.length > 2) chainV([r3(Y0), r3(Y1)], X0 - gx * 2);
      h += `<path d="${dl}" stroke="#3c3c44" stroke-width="0.8" fill="none" ${ns} pointer-events="none"/><g pointer-events="none">${dt}</g>`;
    }
    if (o.interactive) wallPieces(f).forEach((w, i) => {
      const a = w.s + 0.08, b = w.e - 0.08;
      if (b <= a) return;
      h += w.dir === "h" ? `<line data-id="w${i}" data-t="wall" data-i="${i}" x1="${a}" y1="${w.c}" x2="${b}" y2="${w.c}" stroke="transparent" stroke-width="22" ${ns}/>` : `<line data-id="w${i}" data-t="wall" data-i="${i}" x1="${w.c}" y1="${a}" x2="${w.c}" y2="${b}" stroke="transparent" stroke-width="22" ${ns}/>`;
    });
    if (((_f = o.sel) == null ? void 0 : _f.t) === "wall" && o.interactive) {
      const w = o.sel.w, hz = w.dir === "h", m = (w.s + w.e) / 2;
      h += hz ? `<line x1="${w.s}" y1="${w.c}" x2="${w.e}" y2="${w.c}" stroke="#f5b62a" stroke-width="0.2" pointer-events="none"/>` : `<line x1="${w.c}" y1="${w.s}" x2="${w.c}" y2="${w.e}" stroke="#f5b62a" stroke-width="0.2" pointer-events="none"/>`;
      const gx = hz ? m : w.c, gy = hz ? w.c : m, R2 = 15 / k;
      h += `<circle cx="${gx}" cy="${gy}" r="${R2}" fill="#1d1d22" stroke="#fff" stroke-width="2" ${ns} pointer-events="none"/>`;
      h += `<text class="t" x="${gx}" y="${gy}" font-size="${R2 * 1.3}" fill="#fff" font-weight="800" text-anchor="middle" dominant-baseline="central" ${hz ? "" : `transform="rotate(90 ${gx} ${gy})"`}>\u21D5</text>`;
    }
    for (const op of f.open) {
      const d = odim(op), w = d.w, on = selId === op.id, s = op.flip ? -1 : 1;
      const col = on ? "#e09a00" : "#3d3d45", T2 = 0.17;
      h += `<g data-id="${op.id}" data-t="open" transform="translate(${op.x},${op.y}) rotate(${op.rot || 0})">`;
      h += `<rect x="${-w / 2}" y="${-T2 / 2}" width="${w}" height="${T2}" fill="${on ? "#fff4d6" : "#ffffff"}"/>`;
      h += `<path d="M${-w / 2} ${-T2 / 2}V${T2 / 2}M${w / 2} ${-T2 / 2}V${T2 / 2}" stroke="#2a2a30" stroke-width="0.03"/>`;
      if (d.t === "win") {
        h += `<path d="M${-w / 2} ${-T2 / 2}H${w / 2}M${-w / 2} ${T2 / 2}H${w / 2}" stroke="#1b1b1f" stroke-width="0.012"/>`;
        if (op.kind === "small_window") h += `<path d="M${-w / 2} 0H${w / 2}" stroke="${on ? col : "#1b1b1f"}" stroke-width="0.02"/>`;
        else h += `<path d="M${-w / 2} -0.025H${w * 0.06}M${-w * 0.06} 0.025H${w / 2}" stroke="${on ? col : "#1b1b1f"}" stroke-width="0.02"/>`;
        if (op.kind === "tall_window") h += `<path d="M${-w / 2} ${T2 / 2 + 0.07}H${w / 2}" stroke="#9a9aa4" stroke-width="1" stroke-dasharray="3 2" ${ns}/>`;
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
    const bad = o.interactive ? furnIssues(p, fi) : {};
    if (o.furn !== false) for (const it of f.furn) {
      const d = fdim(it), on = selId === it.id, ng = bad[it.id];
      const { h: sy2, generic } = furnSym(it, d);
      h += `<g data-id="${it.id}" data-t="furn" transform="translate(${it.x},${it.y}) rotate(${it.rot || 0})">${sy2}`;
      h += `<rect x="${-d.w / 2}" y="${-d.d / 2}" width="${d.w}" height="${d.d}" rx="0.03" fill="${ng ? "url(#hatch)" : "transparent"}" fill-opacity="${ng ? 0.75 : 1}" stroke="${ng ? "#d63c34" : on ? "#f5b62a" : "none"}" stroke-width="${on ? 3 : 2}" ${ns}/>`;
      h += `</g>`;
      const lab = generic && Math.min(d.w, d.d) * k > 24;
      if (lab) {
        const bx = fbox(it);
        const ff = Math.min(fs * 0.72, bx.w * 0.88 / Math.max(1, [...d.n].length));
        if (ff > fs * 0.38) h += `<text class="t" x="${it.x}" y="${it.y}" font-size="${ff}" font-weight="600" fill="#55555f" text-anchor="middle" dominant-baseline="central" pointer-events="none">${esc(d.n)}</text>`;
      }
    }
    const blocks = (o.furn !== false ? f.furn.map(fbox) : []).concat(f.open.map(swingBox).filter(Boolean));
    for (const r of f.rooms) {
      if (r.type === "\u5439\u629C" && Math.min(r.w, r.h) * k < 30) continue;
      const j = r.w * r.h / JO;
      const nm = String(r.name || "");
      const len = [...nm].reduce((a, ch) => a + (/[\x00-\x7f]/.test(ch) ? 0.6 : 1), 0) || 1;
      const big = isFloor(r) && r.w * r.h >= 6;
      const fN = Math.min(fs * (big ? 1.25 : 1), r.w * 0.82 / (len + 0.6));
      if (fN < fs * 0.5) continue;
      const two = isFloor(r) && r.h * k > 44 && r.w * k > 38;
      const fJ = Math.min(fN * 0.8, fs * 0.95);
      const bw = Math.max(len * fN, two ? 4.2 * fJ : 0) + fN * 0.9, bh = two ? fN + fJ + fN * 0.75 : fN * 1.55;
      let best = null;
      const nx2 = 7, ny2 = 7, mx = Math.max(0, (r.w - bw) / 2 - 0.03), my = Math.max(0, (r.h - bh) / 2 - 0.03);
      for (let ix = 0; ix < nx2; ix++) for (let iy = 0; iy < ny2; iy++) {
        const cx2 = r.x + r.w / 2 + (ix / (nx2 - 1) - 0.5) * 2 * mx, cy2 = r.y + r.h / 2 + (iy / (ny2 - 1) - 0.5) * 2 * my;
        const box = { x: cx2 - bw / 2, y: cy2 - bh / 2, w: bw, h: bh };
        const hit = blocks.reduce((a2, b2) => a2 + overlap(box, b2), 0);
        const score = hit * 100 + Math.hypot(cx2 - (r.x + r.w / 2), cy2 - (r.y + r.h / 2));
        if (!best || score < best.score) best = { cx: cx2, cy: cy2, score };
      }
      const { cx, cy } = best;
      h += `<rect x="${cx - bw / 2}" y="${cy - bh / 2}" width="${bw}" height="${bh}" rx="${Math.min(bh / 2, fs * 0.55)}" fill="#ffffff" fill-opacity=".92" pointer-events="none"/>`;
      if (two) {
        const top = cy - bh / 2 + fN * 0.38;
        h += `<text class="t" x="${cx}" y="${top + fN / 2}" font-size="${fN}" font-weight="800" fill="#16161a" text-anchor="middle" dominant-baseline="central">${esc(nm)}</text>`;
        h += `<text class="t" x="${cx}" y="${top + fN + fJ * 0.62}" font-size="${fJ}" font-weight="600" fill="#45454f" text-anchor="middle" dominant-baseline="central">${fmt(j)}\u5E16</text>`;
      } else h += `<text class="t" x="${cx}" y="${cy}" font-size="${fN}" font-weight="700" fill="#16161a" text-anchor="middle" dominant-baseline="central">${esc(nm)}</text>`;
    }
    if (o.sel && o.interactive) {
      const it = (_g = f[{ room: "rooms", furn: "furn", open: "open" }[o.sel.t]]) == null ? void 0 : _g.find((x) => x.id === o.sel.id);
      if (it && o.sel.t === "room") {
        const hs = 18 / k;
        h += `<text class="t" x="${it.x + it.w / 2}" y="${it.y - fs * 0.9}" font-size="${fs * 0.95}" font-weight="800" fill="#b07800" text-anchor="middle" dominant-baseline="central">${fmm(it.w)}</text>`;
        h += `<text class="t" transform="translate(${it.x - fs * 0.9},${it.y + it.h / 2}) rotate(-90)" font-size="${fs * 0.95}" font-weight="800" fill="#b07800" text-anchor="middle" dominant-baseline="central">${fmm(it.h)}</text>`;
        for (const [hx, hy, hn] of [[it.x + it.w, it.y + it.h, "br"], [it.x, it.y, "tl"], [it.x + it.w, it.y, "tr"], [it.x, it.y + it.h, "bl"]])
          h += `<circle data-id="${it.id}" data-t="room" data-h="${hn}" cx="${hx}" cy="${hy}" r="${hs / 2}" fill="#f5b62a" stroke="#fff" stroke-width="2" ${ns}/>`;
      }
      if (it && o.sel.t === "furn") {
        const b = fbox(it);
        const room = f.rooms.find((r) => it.x >= r.x && it.x <= r.x + r.w && it.y >= r.y && it.y <= r.y + r.h);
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
    if (calib == null ? void 0 : calib.pts) for (const q of calib.pts) h += `<circle cx="${q.x}" cy="${q.y}" r="${6 / k}" fill="#c0392b" stroke="#fff" stroke-width="2" ${ns}/>`;
    return h;
  }
  var svg = $("#plan");
  var world = $("#world");
  var V = { k: 30, tx: 20, ty: 20, fitted: false };
  function renderPlan() {
    var _a;
    world.setAttribute("transform", `translate(${V.tx},${V.ty}) scale(${V.k})`);
    world.innerHTML = planSVG(P, cur, { k: V.k, sel, ghost, interactive: true, furn: showFurn });
    if (showFurn) world.insertAdjacentHTML("beforeend", layoutOverlay(P, cur, V.k, !!(drag == null ? void 0 : drag.moved)));
    renderWarn();
    renderAct();
    (_a = window.__LY) == null ? void 0 : _a.updBtn(P, cur);
  }
  function renderWarn() {
    const bad = furnIssues(P, cur);
    const el = $("#warnPill");
    const msg = (sel == null ? void 0 : sel.t) === "furn" && bad[sel.id] || Object.values(bad)[0];
    if (!msg) {
      el.classList.add("hidden");
      return;
    }
    const n = Object.keys(bad).length;
    el.textContent = `\u26A0 ${msg}${n > 1 && !((sel == null ? void 0 : sel.t) === "furn" && bad[sel.id]) ? `\uFF08\u307B\u304B${n - 1}\u4EF6\uFF09` : ""}`;
    el.classList.remove("hidden");
  }
  function renderAct() {
    const el = $("#actbar");
    const o = getSel();
    if (!o || (drag == null ? void 0 : drag.moved)) {
      el.classList.add("hidden");
      return;
    }
    const b = (a, t, c = "") => `<button data-ac="${a}" class="${c}">${t}</button>`;
    el.innerHTML = sel.t === "furn" ? b("rot", "\u21BB \u56DE\u8EE2") + b("edit", "\u270E \u7DE8\u96C6") + b("dup", "\u8907\u88FD") + b("del", "\u5916\u3059", "del") : sel.t === "wall" ? b("wnum", "\u2194 \u6570\u5B57\u3067\u52D5\u304B\u3059") + b("wdel", "\u58C1\u3092\u6D88\u3059", "del") : sel.t === "room" ? b("split", "\u2702 \u5206\u3051\u308B") + b("redit", "\u270E \u540D\u524D\u30FB\u5BF8\u6CD5") + b("dup", "\u8907\u88FD") + b("del", "\u524A\u9664", "del") : b("flip", "\u21C4 \u5411\u304D") + b("redit", "\u270E \u5BF8\u6CD5") + b("del", "\u524A\u9664", "del");
    el.classList.remove("hidden");
    $$("[data-ac]", el).forEach((x) => x.onclick = (e) => {
      e.stopPropagation();
      const a = x.dataset.ac;
      if (a === "edit") openEditor({ place: o.id });
      else if (a === "split") splitRoom(o);
      else if (a === "wdel") removeWall(sel.w);
      else if (a === "wnum") wallByNumber(sel.w);
      else if (a === "redit") showSheet("sel");
      else if (a === "del" && sel.t === "furn") {
        commit();
        F().furn.splice(F().furn.indexOf(o), 1);
        sel = null;
        changed();
        toast("\u65B0\u5C45\u304B\u3089\u5916\u3057\u307E\u3057\u305F\uFF08\u6301\u3061\u7269\u306B\u306F\u6B8B\u3063\u3066\u3044\u307E\u3059\uFF09");
      } else selAction(a);
    });
  }
  function fit() {
    const b = svg.getBoundingClientRect();
    if (!b.width || !b.height) return;
    const st = P.site;
    const x0 = -1.7, y0 = -1.7, x1 = st.w + 1, y1 = st.d + st.road + 0.3;
    V.k = Math.min(b.width / (x1 - x0), b.height / (y1 - y0));
    V.tx = (b.width - (x1 - x0) * V.k) / 2 - x0 * V.k;
    V.ty = (b.height - (y1 - y0) * V.k) / 2 - y0 * V.k;
    V.fitted = true;
    renderPlan();
  }
  function zoomAt(cx, cy, f) {
    const b = svg.getBoundingClientRect();
    const sx = cx - b.left, sy = cy - b.top;
    const wx = (sx - V.tx) / V.k, wy = (sy - V.ty) / V.k;
    V.k = clamp(V.k * f, 4, 400);
    V.tx = sx - wx * V.k;
    V.ty = sy - wy * V.k;
    renderPlan();
  }
  var wpt = (e) => {
    const b = svg.getBoundingClientRect();
    return { x: (e.clientX - b.left - V.tx) / V.k, y: (e.clientY - b.top - V.ty) / V.k };
  };
  var ptrs = /* @__PURE__ */ new Map();
  var drag = null;
  var pinch = null;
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
      const hz = best.s.dir === "h";
      const a = snapTo(best.a, 0.05);
      o.rot = hz ? 0 : 90;
      if (hz) {
        o.x = a;
        o.y = best.s.c;
      } else {
        o.y = a;
        o.x = best.s.c;
      }
    } else {
      o.x = snapTo(p.x, 0.05);
      o.y = snapTo(p.y, 0.05);
    }
  }
  svg.addEventListener("pointerdown", (e) => {
    try {
      svg.setPointerCapture(e.pointerId);
    } catch (_) {
    }
    ptrs.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (ptrs.size === 2) {
      drag = null;
      const [a, b] = [...ptrs.values()];
      const r = svg.getBoundingClientRect();
      const mx = (a.x + b.x) / 2 - r.left, my = (a.y + b.y) / 2 - r.top;
      pinch = { d0: Math.hypot(a.x - b.x, a.y - b.y) || 1, k0: V.k, wx: (mx - V.tx) / V.k, wy: (my - V.ty) / V.k };
      return;
    }
    const p = wpt(e);
    if (calib) {
      calibPoint(p);
      return;
    }
    const el = e.target.closest("[data-id]");
    if (el && el.dataset.t === "wall") {
      const w = wallPieces(F())[+el.dataset.i];
      if (!w) return;
      const grp = wallGroup(F(), w);
      const orig = /* @__PURE__ */ new Map();
      for (const r of [...grp.a, ...grp.b]) orig.set(r.id, { ...r });
      for (const o of grp.ops) orig.set(o.id, { ...o });
      sel = { t: "wall", w: { ...w, s: grp.s, e: grp.e } };
      drag = { mode: "wall", w, grp, orig, p0: p, snap: JSON.stringify(P), moved: false };
      renderPlan();
      renderSel();
      return;
    }
    if (el) {
      const was = (sel == null ? void 0 : sel.id) === el.dataset.id;
      sel = { t: el.dataset.t, id: el.dataset.id };
      const o = getSel();
      if (!o) {
        sel = null;
        return;
      }
      drag = { mode: el.dataset.h ? "resize" : "move", h: el.dataset.h, o, p0: p, orig: { ...o }, snap: JSON.stringify(P), moved: false, was };
      renderPlan();
      renderSel();
    } else {
      const u = F().under;
      if (underMove && (u == null ? void 0 : u.src)) drag = { mode: "under", p0: p, orig: { ...u }, snap: JSON.stringify(P), moved: false };
      else {
        if (sel) {
          sel = null;
          renderPlan();
          renderSel();
        }
        drag = { mode: "pan", sx: e.clientX, sy: e.clientY, tx: V.tx, ty: V.ty };
      }
    }
  });
  svg.addEventListener("pointermove", (e) => {
    if (!ptrs.has(e.pointerId)) return;
    ptrs.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (pinch && ptrs.size >= 2) {
      const [a, b] = [...ptrs.values()];
      const r = svg.getBoundingClientRect();
      V.k = clamp(pinch.k0 * Math.hypot(a.x - b.x, a.y - b.y) / pinch.d0, 4, 400);
      const mx = (a.x + b.x) / 2 - r.left, my = (a.y + b.y) / 2 - r.top;
      V.tx = mx - pinch.wx * V.k;
      V.ty = my - pinch.wy * V.k;
      renderPlan();
      return;
    }
    if (!drag) return;
    if (drag.mode === "pan") {
      V.tx = drag.tx + e.clientX - drag.sx;
      V.ty = drag.ty + e.clientY - drag.sy;
      renderPlan();
      return;
    }
    const p = wpt(e), dx = p.x - drag.p0.x, dy = p.y - drag.p0.y;
    if (!drag.moved && Math.hypot(dx, dy) * V.k < 5) return;
    if (!drag.moved) {
      hist.push(drag.snap);
      fut = [];
      updUndo();
      drag.moved = true;
    }
    const o = drag.o, O = drag.orig;
    if (drag.mode === "under") {
      const u = F().under;
      u.x = r3(O.x + dx);
      u.y = r3(O.y + dy);
      renderPlan();
      return;
    }
    const gs = snapOn ? MOD : 0.01;
    if (drag.mode === "wall") {
      const w = drag.w, hz = w.dir === "h", g = drag.grp;
      let d = snapTo(w.c + (hz ? dy : dx), gs) - w.c;
      const mn = gs;
      for (const r of g.a) {
        const o2 = drag.orig.get(r.id);
        d = Math.min(d, (hz ? o2.h : o2.w) - mn);
      }
      for (const r of g.b) {
        const o2 = drag.orig.get(r.id);
        d = Math.max(d, mn - (hz ? o2.h : o2.w));
      }
      moveWall(F(), w, g, drag.orig, r3(d));
      sel = { t: "wall", w: { ...w, c: r3(w.c + d), s: g.s, e: g.e } };
      renderPlan();
      renderChips();
      return;
    }
    if (drag.mode === "move") {
      if (sel.t === "room") {
        o.x = snapTo(O.x + dx, gs);
        o.y = snapTo(O.y + dy, gs);
      } else if (sel.t === "furn") {
        const fsn = snapOn ? 0.05 : 0.01;
        o.x = snapTo(O.x + dx, fsn);
        o.y = snapTo(O.y + dy, fsn);
      } else snapOpening(o, { x: O.x + dx, y: O.y + dy });
    } else {
      const hn = drag.h;
      let x0 = O.x, y0 = O.y, x1 = O.x + O.w, y1 = O.y + O.h;
      if (hn.includes("l")) x0 = Math.min(snapTo(O.x + dx, gs), x1 - gs);
      else x1 = Math.max(snapTo(x1 + dx, gs), x0 + gs);
      if (hn.includes("t")) y0 = Math.min(snapTo(O.y + dy, gs), y1 - gs);
      else y1 = Math.max(snapTo(y1 + dy, gs), y0 + gs);
      o.x = r3(x0);
      o.y = r3(y0);
      o.w = r3(x1 - x0);
      o.h = r3(y1 - y0);
    }
    renderPlan();
    renderChips();
  });
  function endPtr(e) {
    ptrs.delete(e.pointerId);
    if (ptrs.size < 2) pinch = null;
    if (ptrs.size === 0) {
      const d = drag;
      drag = null;
      if (d == null ? void 0 : d.moved) changed();
      else if (d && d.was && d.mode === "move" && (sel == null ? void 0 : sel.t) === "furn") openEditor({ place: sel.id });
      else renderAct();
    }
  }
  svg.addEventListener("pointerup", endPtr);
  svg.addEventListener("pointercancel", endPtr);
  svg.addEventListener("wheel", (e) => {
    e.preventDefault();
    if (e.ctrlKey || e.metaKey) zoomAt(e.clientX, e.clientY, Math.exp(-e.deltaY * 0.01));
    else {
      V.tx -= e.deltaX;
      V.ty -= e.deltaY;
      renderPlan();
    }
  }, { passive: false });
  new ResizeObserver(() => {
    if (view === "plan") {
      if (!V.fitted) fit();
      else renderPlan();
    }
  }).observe(svg);
  function startCalib() {
    var _a;
    if (!((_a = F().under) == null ? void 0 : _a.src)) return toast("\u5148\u306B\u4E0B\u7D75\u3092\u8AAD\u307F\u8FBC\u3093\u3067\u304F\u3060\u3055\u3044");
    calib = { pts: [] };
    setView("plan");
    showCalib("\u4E0B\u7D75\u306E\u4E0A\u3067\u3001\u9577\u3055\u304C\u308F\u304B\u308B2\u70B9\u3092\u30BF\u30C3\u30D7\uFF081\u70B9\u76EE\uFF09");
  }
  function showCalib(msg) {
    const c = $("#calib");
    c.innerHTML = `<span>${msg}</span><button id="calibX">\u3084\u3081\u308B</button>`;
    c.classList.remove("hidden");
    $("#calibX").onclick = endCalib;
  }
  function endCalib() {
    calib = null;
    $("#calib").classList.add("hidden");
    renderPlan();
  }
  function calibPoint(p) {
    calib.pts.push(p);
    renderPlan();
    if (calib.pts.length === 1) {
      showCalib("2\u70B9\u76EE\u3092\u30BF\u30C3\u30D7");
      return;
    }
    const [a, b] = calib.pts;
    const dist = Math.hypot(b.x - a.x, b.y - a.y);
    setTimeout(() => {
      const v = prompt("2\u70B9\u306E\u9593\u306E\u672C\u5F53\u306E\u9577\u3055\u306F\uFF1F\uFF08mm\uFF09\n\u4F8B\uFF1A\u5BF8\u6CD5\u7DDA\u306B 3640 \u3068\u66F8\u3044\u3066\u3042\u308C\u3070 3640", "3640");
      const real = +String(v != null ? v : "").replace(/[^\d.]/g, "") / 1e3;
      if (real > 0 && dist > 0.01) {
        commit();
        const u = F().under;
        const f = real / dist;
        u.x = r3(a.x - (a.x - u.x) * f);
        u.y = r3(a.y - (a.y - u.y) * f);
        u.w = r3(u.w * f);
        changed();
        toast("\u4E0B\u7D75\u306E\u7E2E\u5C3A\u3092\u5408\u308F\u305B\u307E\u3057\u305F\u3002\u300C\u4F4D\u7F6E\u3092\u52D5\u304B\u3059\u300D\u3067\u5EFA\u7269\u306E\u4F4D\u7F6E\u306B\u5408\u308F\u305B\u3066\u304F\u3060\u3055\u3044");
      }
      endCalib();
    }, 50);
  }
  function showSheet(n) {
    $$(".stabs button[data-s]").forEach((b) => b.classList.toggle("on", b.dataset.s === n));
    $$(".spane").forEach((p) => p.classList.toggle("on", p.id === "s-" + n));
    $("#sheet").classList.remove("min");
    $("#grip").textContent = "\u25BE";
    if (n === "under") renderUnder();
    if (n === "tray") renderTray();
  }
  function viewCenter() {
    const b = svg.getBoundingClientRect();
    return { x: (b.width / 2 - V.tx) / V.k, y: (b.height / 2 - V.ty) / V.k };
  }
  function addRoom(type) {
    commit();
    const t = rt(type), c = viewCenter();
    const r = { id: uid(), type, name: type, x: snapTo(c.x - t.w / 2, MOD), y: snapTo(c.y - t.h / 2, MOD), w: t.w, h: t.h };
    F().rooms.push(r);
    sel = { t: "room", id: r.id };
    changed();
    showSheet("sel");
  }
  function addFurn(kind) {
    var _a;
    const custom = String(kind).startsWith("custom:") ? kind.slice(7) : null;
    const k = fdef(kind) || FURN.other;
    const inv = newInv({ kind: custom ? ((_a = TYPES.find((t) => {
      var _a2;
      return t[1] === ((_a2 = CUSTOM[custom]) == null ? void 0 : _a2.category);
    })) == null ? void 0 : _a[0]) || "other" : kind, name: k.n, w: k.w, d: k.d, h: k.h, sort: "\u672A\u5B9A", model: custom || void 0 });
    placeInv(inv.id);
  }
  function newInv(o) {
    const it = { id: uid(), kind: "other", name: "", w: 0.8, d: 0.4, h: 0.8, sort: "\u672A\u5B9A", owner: "\u5171\u6709", memo: "", photo: "", updated: Date.now(), ...o };
    DB.inv[it.id] = it;
    INV[it.id] = it;
    saveDB();
    pushInv(it.id);
    return it;
  }
  function placedIn(p, invId) {
    for (let fi = 0; fi < p.floors.length; fi++) {
      const o = p.floors[fi].furn.find((x) => x.inv === invId);
      if (o) return { fi, o };
    }
    return null;
  }
  function placeInv(invId, pt) {
    const it = INV[invId];
    if (!it) return;
    const c = pt || viewCenter();
    commit();
    const o = { id: uid(), inv: invId, kind: it.kind, x: snapTo(c.x, 0.05), y: snapTo(c.y, 0.05), rot: 0 };
    F().furn.push(o);
    sel = { t: "furn", id: o.id };
    if (!showFurn) toggleFurn();
    changed();
    if (view !== "plan") setView("plan");
  }
  function addOpen(kind) {
    commit();
    const c = viewCenter();
    const it = { id: uid(), kind, x: c.x, y: c.y, rot: 0, flip: false };
    snapOpening(it, c);
    F().open.push(it);
    sel = { t: "open", id: it.id };
    changed();
    showSheet("sel");
  }
  function renderPickers() {
    $("#s-room").innerHTML = `<div class="pick">${RT_GROUPS.map(([g, ts]) => `<h4>${g}</h4>` + ts.map((t) => `<button data-room="${t}"><span><i style="background:${RT[t].c}"></i>${t}</span><small>${fmt(RT[t].w * RT[t].h / JO)}\u5E16 ${fmm(RT[t].w)}\xD7${fmm(RT[t].h)}</small></button>`).join("")).join("")}</div>
  <p class="hint"><b>\u58C1\u3092\u30C9\u30E9\u30C3\u30B0</b>\u3059\u308B\u3068\u4E21\u5074\u306E\u90E8\u5C4B\u304C\u3044\u3063\u3057\u3087\u306B\u5909\u308F\u308A\u307E\u3059\uFF08\u9593\u53D6\u308A\u5909\u66F4\u306F\u3053\u308C\u304C\u304A\u3059\u3059\u3081\uFF09\u3002\u90E8\u5C4B\u3092\u9078\u3093\u3067\u300C\u2702 \u5206\u3051\u308B\u300D\u3067\u58C1\u3092\u8DB3\u3057\u3001\u58C1\u3092\u9078\u3093\u3067\u300C\u58C1\u3092\u6D88\u3059\u300D\u3067\u90E8\u5C4B\u3092\u3064\u306A\u3052\u3089\u308C\u307E\u3059\u3002\u90E8\u5C4B\u3092\u8FFD\u52A0\u3059\u308B\u3068\u753B\u9762\u306E\u771F\u3093\u4E2D\u306B\u7F6E\u304B\u308C\u307E\u3059\u3002\u30C9\u30E9\u30C3\u30B0\u3067\u79FB\u52D5\u3001\u89D2\u306E\u25CF\u3067\u5927\u304D\u3055\u3092\u5909\u3048\u307E\u3059\u3002\u7A7A\u3044\u3066\u3044\u308B\u6240\u3092\u30C9\u30E9\u30C3\u30B0\u3067\u753B\u9762\u79FB\u52D5\u30012\u672C\u6307\uFF08Mac\u306F\u30D4\u30F3\u30C1\uFF09\u3067\u62E1\u5927\u7E2E\u5C0F\u3002</p>`;
    $("#s-open").innerHTML = `<div class="pick">${Object.entries(OPEN).map(([k, o]) => `<button data-open="${k}"><span>${o.n}</span><small>\u5E45 ${fmm(o.w)}${o.t === "win" ? `\u30FB\u9AD8\u3055 ${fmm(o.sill)}\u301C${fmm(o.head)}` : ""}</small></button>`).join("")}</div>
  <p class="hint">\u58C1\u306E\u8FD1\u304F\u306B\u52D5\u304B\u3059\u3068\u3001\u81EA\u52D5\u3067\u58C1\u306B\u304F\u3063\u3064\u3044\u3066\u5411\u304D\u3082\u305D\u308D\u3044\u307E\u3059\u3002\u7A93\u306F3D\u3067\u672C\u5F53\u306B\u7A74\u304C\u3042\u304D\u3001\u63A1\u5149\u30C1\u30A7\u30C3\u30AF\uFF08\u5E8A\u9762\u7A4D\u306E1/7\uFF09\u306B\u3082\u4F7F\u308F\u308C\u307E\u3059\u3002</p>`;
    renderFurnPane();
  }
  function renderFurnPane() {
    var _a;
    const groups = {};
    for (const [k, f] of Object.entries(FURN)) (groups[_a = f.g] || (groups[_a] = [])).push([k, f]);
    const mine = Object.entries(CUSTOM);
    $("#s-furn").innerHTML = `
  <div class="pick"><h4>\u308F\u304C\u5BB6\u306E\u5BB6\u5177\uFF08\u5199\u771F\u304B\u30893D\uFF09</h4>
    <button id="mkFurn" style="border-color:var(--acc);color:var(--acc)"><span>\u{1F4F7}\uFF0B \u5199\u771F\u304B\u3089\u5BB6\u5177\u3092\u3064\u304F\u308B</span><small>AI\u304C\u5927\u304D\u3055\u3068\u5F62\u3092\u8AAD\u307F\u53D6\u308A\u307E\u3059</small></button>
    ${mine.map(([id, c]) => `<button data-furn="custom:${id}" style="flex-direction:row;align-items:center;gap:6px">${c.thumb ? `<img src="${c.thumb}" style="width:34px;height:34px;border-radius:6px;object-fit:cover">` : ""}<span style="display:flex;flex-direction:column"><span>${esc(c.name)}</span><small>${fmm(c.w)}\xD7${fmm(c.d)}</small></span></button>`).join("")}
  ${Object.entries(groups).map(([g, list]) => `<h4>${g}</h4>` + list.map(([k, f]) => `<button data-furn="${k}">${iconSvg(iconOf(k))}<span>${f.n}</span><small>${Math.round(f.w * 100)} \xD7 ${Math.round(f.d * 100)}</small></button>`).join("")).join("")}</div>
  <p class="hint">\u8FFD\u52A0\u3057\u305F\u5BB6\u5177\u306F\u300C\u6301\u3061\u7269\u300D\u306B\u3082\u5165\u308A\u307E\u3059\u3002\u7F6E\u3044\u305F\u5BB6\u5177\u3092\u3082\u3046\u4E00\u5EA6\u30BF\u30C3\u30D7\u3059\u308B\u3068\u300C\u5BB6\u5177\u3092\u7DE8\u96C6\u300D\u304C\u958B\u304D\u307E\u3059\u3002</p>`;
    $("#mkFurn").onclick = () => makeFurnFlow();
  }
  document.addEventListener("click", (e) => {
    const b = e.target.closest("[data-room],[data-furn],[data-open]");
    if (!b) return;
    if (b.dataset.room) addRoom(b.dataset.room);
    else if (b.dataset.furn) addFurn(b.dataset.furn);
    else addOpen(b.dataset.open);
  });
  function renderSel() {
    var _a;
    const box = $("#s-sel"), o = getSel();
    if (!o) {
      box.innerHTML = `<p class="hint">\u56F3\u306E\u90E8\u5C4B\u30FB\u7A93\u30FB\u30C9\u30A2\u30FB\u5BB6\u5177\u3092\u30BF\u30C3\u30D7\u3059\u308B\u3068\u3001\u3053\u3053\u3067\u540D\u524D\u3084\u5927\u304D\u3055\u3092\u6570\u5B57\u3067\u5909\u3048\u3089\u308C\u307E\u3059\u3002</p>`;
      return;
    }
    const st = P.site;
    if (sel.t === "wall") {
      const g = wallGroup(F(), o);
      const hz = o.dir === "h";
      const side = (rs) => rs.map((r) => `${esc(r.name)}\uFF08${fmt(r.w * r.h / JO)}\u5E16\uFF09`).join("\u3001") || "\u5916";
      box.innerHTML = `<div class="info">${hz ? "\u6A2A" : "\u7E26"}\u306E\u58C1\u30FB\u9577\u3055 ${fmm(g.e - g.s)}mm</div>
      <div class="kv"><span>${hz ? "\u4E0A" : "\u5DE6"}\u5074</span><span>${side(g.b)}</span></div>
      <div class="kv"><span>${hz ? "\u4E0B" : "\u53F3"}\u5074</span><span>${side(g.a)}</span></div>
      <p class="hint">\u9EC4\u8272\u306E\u58C1\u3092\u30C9\u30E9\u30C3\u30B0\u3059\u308B\u3068\u3001\u4E21\u5074\u306E\u90E8\u5C4B\u304C\u3044\u3063\u3057\u3087\u306B\u5E83\u304C\u3063\u305F\u308A\u72ED\u304F\u306A\u3063\u305F\u308A\u3057\u307E\u3059\uFF08${snapOn ? "455mm\u3054\u3068" : "1cm\u3054\u3068"}\uFF09\u3002\u7A93\u30FB\u30C9\u30A2\u3082\u58C1\u3068\u3044\u3063\u3057\u3087\u306B\u52D5\u304D\u307E\u3059\u3002</p>
      <div class="btns"><button class="btn" id="wNum">\u2194 \u6570\u5B57\u3067\u52D5\u304B\u3059</button><button class="btn danger" id="wDel">\u58C1\u3092\u6D88\u3057\u3066\u90E8\u5C4B\u3092\u3064\u306A\u3052\u308B</button></div>`;
      $("#wNum", box).onclick = () => wallByNumber(o);
      $("#wDel", box).onclick = () => removeWall(o);
      return;
    }
    if (sel.t === "room") {
      const area = o.w * o.h;
      box.innerHTML = `
      <div class="row2"><div><label>\u7A2E\u985E</label><select data-f="type">${Object.keys(RT).map((t) => `<option ${t === o.type ? "selected" : ""}>${t}</option>`).join("")}</select></div>
      <div><label>\u540D\u524D</label><input data-f="name" value="${esc(o.name)}"></div></div>
      <div class="row2"><div><label>\u6A2A (mm)</label><input type="number" inputmode="numeric" step="455" data-f="w" data-mm value="${mm(o.w)}"></div><div><label>\u7E26 (mm)</label><input type="number" inputmode="numeric" step="455" data-f="h" data-mm value="${mm(o.h)}"></div></div>
      <div class="row2"><div><label>\u5DE6\u304B\u3089\u306E\u4F4D\u7F6E (mm)</label><input type="number" inputmode="numeric" step="455" data-f="x" data-mm value="${mm(o.x)}"></div><div><label>\u4E0A\u304B\u3089\u306E\u4F4D\u7F6E (mm)</label><input type="number" inputmode="numeric" step="455" data-f="y" data-mm value="${mm(o.y)}"></div></div>
      <div class="info">${fmt(area, 2)}\u33A1 \u30FB ${fmt(area / JO)}\u5E16 \u30FB ${fmt(area / TSUBO, 2)}\u576A${isFloor(o) ? "" : "\uFF08\u5EF6\u5E8A\u9762\u7A4D\u306B\u5165\u308A\u307E\u305B\u3093\uFF09"}</div>
      <div class="sub">\u6577\u5730\u306E\u7AEF\u307E\u3067\uFF1A\u5DE6 ${fmt(o.x, 2)}m \uFF0F \u4E0A ${fmt(o.y, 2)}m \uFF0F \u53F3 ${fmt(st.w - o.x - o.w, 2)}m \uFF0F \u9053\u8DEF\u5074 ${fmt(st.d - o.y - o.h, 2)}m</div>
      <div class="btns"><button class="btn" data-a="dup">\u8907\u88FD</button>${otherFloors().map((i) => `<button class="btn" data-a="copy" data-to="${i}">${i + 1}F\u306B\u3082\u30B3\u30D4\u30FC</button>`).join("")}${otherFloors().map((i) => `<button class="btn" data-a="move" data-to="${i}">${i + 1}F\u3078\u79FB\u3059</button>`).join("")}<button class="btn danger" data-a="del">\u524A\u9664</button></div>
      ${isFloor(o) && !["\u5ECA\u4E0B", "\u30DB\u30FC\u30EB", "\u968E\u6BB5", "\u5439\u629C"].includes(o.type) ? `<div class="btns"><button class="btn" id="aiFurnRoom">\u{1F916} \u3053\u306E\u90E8\u5C4B\u306BAI\u3067\u5BB6\u5177\u3092\u7F6E\u304F</button><button class="btn" id="walkRoom">\u{1F6B6} \u3053\u306E\u90E8\u5C4B\u30923D\u3067\u6B69\u304F</button></div>` : ""}`;
    } else if (sel.t === "furn") {
      const d = fdim(o);
      box.innerHTML = `
      <div class="row2"><div><label>\u540D\u524D</label><input data-f="name" value="${esc(d.n)}"></div><div><label>\u7A2E\u985E</label><input value="${esc(((_a = fdef(o.kind)) == null ? void 0 : _a.n) || "")}" disabled></div></div>
      <div class="row3"><div><label>\u5E45 (mm)</label><input type="number" inputmode="numeric" data-f="w" data-mm value="${mm(d.w)}"></div><div><label>\u5965\u884C (mm)</label><input type="number" inputmode="numeric" data-f="d" data-mm value="${mm(d.d)}"></div><div><label>\u9AD8\u3055 (mm)</label><input type="number" inputmode="numeric" data-f="h" data-mm value="${mm(d.h)}"></div></div>
      <div class="btns"><button class="btn pri" data-a="rot">\u21BB 90\xB0\u56DE\u8EE2</button><button class="btn" data-a="dup">\u8907\u88FD</button>${otherFloors().map((i) => `<button class="btn" data-a="move" data-to="${i}">${i + 1}F\u3078\u79FB\u3059</button>`).join("")}<button class="btn danger" data-a="del">\u524A\u9664</button></div>
      ${String(o.kind).startsWith("custom:") ? `<p class="hint">\u5199\u771F\u304B\u3089\u4F5C\u3063\u305F\u5BB6\u5177\u3067\u3059\u3002</p><button class="btn danger" id="delCustom">\u3053\u306E\u5BB6\u5177\u3092\u300C\u308F\u304C\u5BB6\u306E\u5BB6\u5177\u300D\u304B\u3089\u6D88\u3059</button>` : ""}`;
    } else {
      const d = odim(o);
      box.innerHTML = `
      <div class="row2"><div><label>\u7A2E\u985E</label><select data-f="kind">${Object.entries(OPEN).map(([k, v]) => `<option value="${k}" ${k === o.kind ? "selected" : ""}>${v.n}</option>`).join("")}</select></div><div><label>\u5E45 (mm)</label><input type="number" inputmode="numeric" step="50" data-f="w" data-mm value="${mm(d.w)}"></div></div>
      ${d.t === "win" ? `<div class="row2"><div><label>\u5E8A\u304B\u3089\u7A93\u306E\u4E0B\u307E\u3067 (mm)</label><input type="number" inputmode="numeric" step="50" data-f="sill" data-mm value="${mm(d.sill)}"></div><div><label>\u5E8A\u304B\u3089\u7A93\u306E\u4E0A\u307E\u3067 (mm)</label><input type="number" inputmode="numeric" step="50" data-f="head" data-mm value="${mm(d.head)}"></div></div><div class="sub">\u7A93\u306E\u9762\u7A4D ${fmt(d.w * (d.head - d.sill), 2)}\u33A1</div>` : ""}
      <div class="btns">${d.t === "door" ? `<button class="btn pri" data-a="flip">\u958B\u304F\u5411\u304D\u3092\u53CD\u8EE2</button>` : ""}<button class="btn" data-a="dup">\u8907\u88FD</button><button class="btn danger" data-a="del">\u524A\u9664</button></div>`;
    }
    $$("[data-f]", box).forEach((inp) => {
      inp.onchange = () => {
        const f = inp.dataset.f;
        let v = inp.value;
        if (inp.dataset.mm !== void 0) {
          v = +v / 1e3;
          if (!(v >= 0) || ["w", "h", "d"].includes(f) && v <= 0) {
            renderSel();
            return;
          }
          v = r3(v);
        }
        commit();
        if (sel.t === "room" && f === "type" && (o.name === o.type || !o.name)) o.name = v;
        if (sel.t === "open" && f === "kind") {
          delete o.w;
          delete o.sill;
          delete o.head;
        }
        o[f] = v;
        changed();
      };
    });
    $$("[data-a]", box).forEach((b) => b.onclick = () => selAction(b.dataset.a, b.dataset.to != null ? +b.dataset.to : void 0));
    const dc = $("#delCustom", box);
    if (dc) dc.onclick = () => delCustom(o.kind.slice(7));
    const af = $("#aiFurnRoom", box);
    if (af) af.onclick = () => doFurnish(`${cur + 1}F \u306E\u300C${o.name}\u300D`);
    const wr = $("#walkRoom", box);
    if (wr) wr.onclick = () => {
      const fi = cur, id = o.id;
      setView("3d");
      setTimeout(() => {
        if (V3) {
          $("#eyeSel").value = `${fi}:${id}`;
          startWalk(fi, id);
        }
      }, 120);
    };
  }
  function wallByNumber(w) {
    const hz = w.dir === "h";
    const v = prompt(`\u58C1\u3092\u4F55mm\u52D5\u304B\u3057\u307E\u3059\u304B\uFF1F\uFF08${hz ? "\u4E0B" : "\u53F3"}\u3078\u306F\u30D7\u30E9\u30B9\u3001${hz ? "\u4E0A" : "\u5DE6"}\u3078\u306F\u30DE\u30A4\u30CA\u30B9\u3002\u4F8B\uFF1A455\u3001-910\uFF09`, "455");
    const d = +String(v != null ? v : "").replace(/[^\d.\-]/g, "") / 1e3;
    if (!d) return;
    const f = F();
    const grp = wallGroup(f, w);
    const orig = /* @__PURE__ */ new Map();
    for (const r of [...grp.a, ...grp.b]) orig.set(r.id, { ...r });
    for (const op of grp.ops) orig.set(op.id, { ...op });
    for (const r of grp.a) if ((hz ? r.h : r.w) - d < 0.1) return toast(`\u300C${r.name}\u300D\u304C\u72ED\u304F\u306A\u308A\u3059\u304E\u308B\u306E\u3067\u52D5\u304B\u305B\u307E\u305B\u3093`, "ng");
    for (const r of grp.b) if ((hz ? r.h : r.w) + d < 0.1) return toast(`\u300C${r.name}\u300D\u304C\u72ED\u304F\u306A\u308A\u3059\u304E\u308B\u306E\u3067\u52D5\u304B\u305B\u307E\u305B\u3093`, "ng");
    commit();
    moveWall(f, w, grp, orig, r3(d));
    sel = { t: "wall", w: { ...w, c: r3(w.c + d), s: grp.s, e: grp.e } };
    changed();
  }
  var otherFloors = () => P.floors.map((_, i) => i).filter((i) => i !== cur);
  function selAction(a, to) {
    if ((sel == null ? void 0 : sel.t) === "wall") {
      if (a === "del") removeWall(sel.w);
      return;
    }
    const o = getSel();
    if (!o) return;
    commit();
    const list = listOf(sel.t);
    if (a === "del") {
      list.splice(list.indexOf(o), 1);
      sel = null;
    } else if (a === "dup") {
      const c = { ...o, id: uid() };
      if (sel.t === "room") c.x = r3(o.x + o.w);
      else {
        c.x = r3(o.x + 0.3);
        c.y = r3(o.y + 0.3);
      }
      list.push(c);
      sel = { t: sel.t, id: c.id };
    } else if (a === "copy") {
      const t = to != null ? to : otherFloors()[0];
      P.floors[t].rooms.push({ ...o, id: uid() });
      toast(`${t + 1}F\u306B\u3082\u30B3\u30D4\u30FC\u3057\u307E\u3057\u305F`);
    } else if (a === "move") {
      const t = to != null ? to : otherFloors()[0];
      list.splice(list.indexOf(o), 1);
      P.floors[t][{ room: "rooms", furn: "furn", open: "open" }[sel.t]].push(o);
      setFloor(t);
      sel = { t: sel.t, id: o.id };
    } else if (a === "rot") o.rot = ((o.rot || 0) + 90) % 360;
    else if (a === "flip") o.flip = !o.flip;
    changed();
  }
  function renderUnder() {
    var _a;
    const u = F().under;
    const box = $("#s-under");
    box.innerHTML = `
    <p class="hint">\u9593\u53D6\u308A\u56F3\u306E\u5199\u771F\u30FBPDF\u30FB\u30B9\u30AF\u30B7\u30E7\u3092\u3001${cur + 1}F\u306E\u4E0B\u306B\u8584\u304F\u6577\u3044\u3066\u3001\u306A\u305E\u308B\u3088\u3046\u306B\u90E8\u5C4B\u3092\u7F6E\u3051\u307E\u3059\uFF08AI\u306A\u3057\u3067\u4F7F\u3048\u307E\u3059\uFF09\u3002</p>
    <label class="drop"><input type="file" id="underIn" accept="image/*,application/pdf">\u{1F4C4} ${(u == null ? void 0 : u.src) ? "\u5225\u306E\u4E0B\u7D75\u306B\u66FF\u3048\u308B" : "\u4E0B\u7D75\u3092\u9078\u3076\uFF08\u5199\u771F\u30FBPDF\uFF09"}</label>
    ${(u == null ? void 0 : u.src) ? `
      <div class="btns"><button class="btn pri" id="calibBtn">2\u70B9\u3067\u7E2E\u5C3A\u3092\u5408\u308F\u305B\u308B</button><button class="btn ${underMove ? "pri" : ""}" id="umBtn">${underMove ? "\u2713 \u4E0B\u7D75\u3092\u52D5\u304B\u3057\u4E2D" : "\u4F4D\u7F6E\u3092\u52D5\u304B\u3059"}</button><button class="btn danger" id="udel">\u4E0B\u7D75\u3092\u6D88\u3059</button></div>
      <div class="row" style="margin-top:10px"><label>\u6FC3\u3055</label><input type="range" id="uop" min="0.1" max="1" step="0.05" value="${(_a = u.op) != null ? _a : 0.5}"></div>
      <p class="hint">\u2460 \u5BF8\u6CD5\u304C\u308F\u304B\u308B2\u70B9\uFF08\u4F8B\uFF1A\u5EFA\u7269\u306E\u7AEF\u304B\u3089\u7AEF\uFF09\u3092\u30BF\u30C3\u30D7\u3057\u3066\u9577\u3055\u3092\u5165\u308C\u308B \u2192 \u2461 \u300C\u4F4D\u7F6E\u3092\u52D5\u304B\u3059\u300D\u3092\u30AA\u30F3\u306B\u3057\u3066\u5EFA\u7269\u306B\u91CD\u306D\u308B \u2192 \u2462 \u90E8\u5C4B\u3092\u8FFD\u52A0\u3057\u3066\u5F62\u3092\u5408\u308F\u305B\u308B\u3002</p>` : ""}`;
    $("#underIn").onchange = async (e) => {
      const f = e.target.files[0];
      if (f) await setUnder(f);
    };
    if (u == null ? void 0 : u.src) {
      $("#calibBtn").onclick = startCalib;
      $("#umBtn").onclick = () => {
        underMove = !underMove;
        renderUnder();
        toast(underMove ? "\u7A7A\u3044\u3066\u3044\u308B\u6240\u3092\u30C9\u30E9\u30C3\u30B0\u3059\u308B\u3068\u4E0B\u7D75\u304C\u52D5\u304D\u307E\u3059" : "\u4E0B\u7D75\u306E\u79FB\u52D5\u3092\u3084\u3081\u307E\u3057\u305F");
      };
      $("#udel").onclick = () => {
        commit();
        delete F().under;
        underMove = false;
        changed();
        renderUnder();
      };
      $("#uop").oninput = (e) => {
        F().under.op = +e.target.value;
        renderPlan();
      };
      $("#uop").onchange = () => touch();
    }
  }
  async function setUnder(file, fi = cur) {
    busy("\u4E0B\u7D75\u3092\u8AAD\u307F\u8FBC\u307F\u4E2D\u2026");
    try {
      let srcs = [];
      if (file.type === "application/pdf" || /\.pdf$/i.test(file.name)) srcs = await pdfToJpegs(file, 2, 1800, 0.75);
      else srcs = [await imgToJpeg(file, 1800, 0.75)];
      commit();
      const put = (src, f) => new Promise((res) => {
        const im = new Image();
        im.onload = () => {
          const ar = im.naturalHeight / im.naturalWidth;
          const st = P.site;
          P.floors[f].under = { src, x: 0, y: 0, w: st.w, ar, op: 0.5 };
          res();
        };
        im.src = src;
      });
      await put("data:image/jpeg;base64," + srcs[0], fi);
      if (srcs[1] && fi === 0 && confirm("PDF\u306E2\u30DA\u30FC\u30B8\u76EE\u30922F\u306E\u4E0B\u7D75\u306B\u3057\u307E\u3059\u304B\uFF1F")) await put("data:image/jpeg;base64," + srcs[1], 1);
      changed();
      renderUnder();
      setView("plan");
      showSheet("under");
      toast("\u4E0B\u7D75\u3092\u6577\u304D\u307E\u3057\u305F\u3002\u6B21\u306F\u300C2\u70B9\u3067\u7E2E\u5C3A\u3092\u5408\u308F\u305B\u308B\u300D");
    } catch (e) {
      toast(e.message || "\u8AAD\u307F\u8FBC\u3081\u307E\u305B\u3093\u3067\u3057\u305F", "ng");
    } finally {
      unbusy();
    }
  }
  function renderChips() {
    const s = stats(), L = limitState(s);
    const c = (cls, html) => `<span class="chip ${cls}">${html}</span>`;
    $("#chips").innerHTML = [
      c(L.ngB ? "ng" : L.warnB ? "warn" : "", `\u5EFA\u853D\u7387 <b>${fmt(s.kr)}%</b> / ${s.kl}%`),
      c(L.ngY ? "ng" : L.warnY ? "warn" : "", `\u5BB9\u7A4D\u7387 <b>${fmt(s.yr)}%</b> / ${fmt(s.yl, 0)}%`),
      c("n", `\u5EF6\u5E8A <b>${fmt(s.total)}\u33A1</b>\uFF08${fmt(s.tsubo)}\u576A\uFF09`),
      c("n", `${cur + 1}F <b>${fmt(s.fa[cur])}\u33A1</b>`),
      c("n", `\u5EFA\u7BC9\u9762\u7A4D ${fmt(s.build)}\u33A1`)
    ].join("");
    renderAlert(s, L);
  }
  function renderAlert(s = stats(), L = limitState(s)) {
    var _a;
    const el = $("#alert");
    if (!L.ng) {
      el.classList.add("hidden");
      lastLimitNG = false;
      return;
    }
    const parts = [];
    if (L.ngB) parts.push(`\u5EFA\u853D\u7387 <b>${fmt(s.kr)}%</b>\uFF08\u4E0A\u9650${s.kl}%\u30FB\u3042\u3068${fmt(s.build - s.maxB, 2)}\u33A1\u6E1B\u3089\u3059\uFF09`);
    if (L.ngY) parts.push(`\u5BB9\u7A4D\u7387 <b>${fmt(s.yr)}%</b>\uFF08\u4E0A\u9650${fmt(s.yl, 0)}%\u30FB\u3042\u3068${fmt(s.yArea - s.maxF, 2)}\u33A1\u6E1B\u3089\u3059\uFF09`);
    el.innerHTML = `\u26A0 ${parts.join("\uFF0F")} \u30AA\u30FC\u30D0\u30FC<button id="alertGo">\u8A73\u3057\u304F</button>`;
    el.classList.remove("hidden");
    $("#alertGo").onclick = () => setView("chk");
    if (!lastLimitNG) {
      toast(`\u26A0 ${L.ngY ? "\u5BB9\u7A4D\u7387" : "\u5EFA\u853D\u7387"}\u304C\u30AA\u30FC\u30D0\u30FC\u3057\u307E\u3057\u305F\uFF01`, "ng");
      try {
        (_a = navigator.vibrate) == null ? void 0 : _a.call(navigator, 200);
      } catch (e) {
      }
    }
    lastLimitNG = true;
  }
  function renderCkDot() {
    const n = runChecks().filter((c) => c.lv === "ng" || c.lv === "warn").length;
    const d = $("#ckDot");
    d.textContent = n;
    d.classList.toggle("hidden", !n);
  }
  var ckT = null;
  function changed(save = true) {
    if (save) touch();
    $("#planName").textContent = P.name;
    if (cur >= P.floors.length) cur = P.floors.length - 1;
    renderFloorUI();
    renderPlan();
    renderChips();
    renderSel();
    renderTray();
    clearTimeout(ckT);
    ckT = setTimeout(renderCkDot, 250);
    if (view === "num") renderNums();
    if (view === "chk") renderChecks();
    if (view === "lay") LY.render();
    if (view === "3d") show3d();
    if (view === "set") renderSettings();
    if (view === "items") renderItems();
  }
  function renderFloorUI() {
    const n = P.floors.length;
    $("#floorSeg").innerHTML = P.floors.map((_, i) => `<button data-f="${i}" class="${i === cur ? "on" : ""}">${i + 1}F</button>`).join("") + (n < 3 ? `<button data-f="add" title="${n + 1}\u968E\u3092\u8DB3\u3059">\uFF0B</button>` : "");
    if (o3.levels > n) o3.levels = n;
    $("#lvSeg").innerHTML = P.floors.map((_, i) => `<button data-l="${i + 1}" class="${o3.levels === i + 1 ? "on" : ""}">${i === 0 ? "1F" : `${i + 1}F\u307E\u3067`}</button>`).join("");
    $("#wFloor").innerHTML = P.floors.map((_, i) => `<button data-wf="${i}">${i + 1}F</button>`).join("");
    $("#mDelFloor").classList.toggle("hidden", n < 3);
  }
  $("#floorSeg").onclick = (e) => {
    const b = e.target.closest("button");
    if (!b) return;
    if (b.dataset.f !== "add") return setFloor(+b.dataset.f);
    if (P.floors.length >= 3) return;
    commit();
    P.floors.push({ rooms: [], furn: [], open: [] });
    cur = P.floors.length - 1;
    changed();
    toast(`${cur + 1}\u968E\u3092\u8DB3\u3057\u307E\u3057\u305F\u3002\u968E\u6BB5\u306F\u4E0B\u306E\u968E\u304B\u3089\u30B3\u30D4\u30FC\u3067\u304D\u307E\u3059`);
  };
  $("#mDelFloor").onclick = () => {
    closeMenu();
    const top = P.floors[P.floors.length - 1];
    const n = top.rooms.length + top.furn.length + top.open.length;
    if (n && !confirm(`${P.floors.length}F\u306E\u90E8\u5C4B\u30FB\u5BB6\u5177\u30FB\u7A93\uFF08${n}\u500B\uFF09\u3082\u6D88\u3048\u307E\u3059\u3002\u3088\u308D\u3057\u3044\u3067\u3059\u304B\uFF1F\uFF08\u21B6\u3067\u623B\u305B\u307E\u3059\uFF09`)) return;
    commit();
    P.floors.pop();
    changed();
    toast("3F\u3092\u306A\u304F\u3057\u307E\u3057\u305F");
  };
  $("#lvSeg").onclick = (e) => {
    const b = e.target.closest("button");
    if (!b) return;
    o3.levels = +b.dataset.l;
    $$("#lvSeg button").forEach((x) => x.classList.toggle("on", x === b));
    V3 == null ? void 0 : V3.build(o3);
  };
  $("#wFloor").onclick = (e) => {
    const b = e.target.closest("button");
    if (!b || !V3) return;
    V3.walkFloor(+b.dataset.wf);
    updWalkFloor(+b.dataset.wf);
  };
  function setFloor(f) {
    cur = f;
    sel = null;
    underMove = false;
    $$("#floorSeg button").forEach((b) => b.classList.toggle("on", +b.dataset.f === f));
    renderPlan();
    renderChips();
    renderSel();
    if ($("#s-under").classList.contains("on")) renderUnder();
  }
  function toggleFurn() {
    showFurn = !showFurn;
    $("#furnBtn").classList.toggle("on", showFurn);
    renderPlan();
    closeMenu();
  }
  var V3 = null;
  var o3 = { levels: 3, walls: "full", labels: true, roof: false };
  function show3d() {
    if (!V3) {
      V3 = create3D($("#three"), { getPlan: () => P });
      if (!V3) {
        $("#three").innerHTML = `<p class="hint" style="padding:20px">3D\u8868\u793A\u306E\u90E8\u54C1\u3092\u8AAD\u307F\u8FBC\u3081\u307E\u305B\u3093\u3067\u3057\u305F\u3002\u901A\u4FE1\u3067\u304D\u308B\u72B6\u614B\u3067\u958B\u304D\u76F4\u3057\u3066\u304F\u3060\u3055\u3044\u3002</p>`;
        return;
      }
      V3.overview();
      V3.onRoom((r, fi) => {
        const b = $("#eyeBadge");
        if (r && V3.mode === "walk") {
          b.textContent = `${fi + 1}F ${r.name}\uFF08${fmt(r.w * r.h / JO)}\u5E16\uFF09`;
        }
        updWalkFloor(fi);
      });
    }
    V3.build(o3);
    fillEye();
    V3.start();
    updSun();
  }
  function fillEye() {
    const s = $("#eyeSel");
    const v = s.value;
    s.innerHTML = `<option value="">\u90E8\u5C4B\u3092\u9078\u3093\u3067\u5165\u308B\u2026</option>` + P.floors.map((f, fi) => f.rooms.filter((r) => !isOut(r) && r.type !== "\u5439\u629C").map((r) => `<option value="${fi}:${r.id}">${fi + 1}F ${esc(r.name)}</option>`).join("")).join("");
    s.value = v;
  }
  function updSun() {
    if (!V3) return;
    const season = $("#season").value, hour = +$("#hour").value;
    const hh = Math.floor(hour), mi = Math.round((hour - hh) * 60);
    $("#hourLbl").textContent = `${hh}:${String(mi).padStart(2, "0")}`;
    const r = V3.setSun(season, hour);
    if (r.alt <= 0) {
      $("#sunInfo").textContent = "\u65E5\u306E\u51FA\u524D\uFF0F\u65E5\u6CA1\u5F8C";
      return;
    }
    const dirs = ["\u5357", "\u5357\u897F", "\u897F", "\u5317\u897F", "\u5317", "\u5317\u6771", "\u6771", "\u5357\u6771"];
    const az = (r.az % 360 + 360) % 360;
    const name = dirs[Math.round(az / 45) % 8];
    $("#sunInfo").textContent = `\u592A\u967D ${name}\u30FB\u9AD8\u3055${Math.round(r.alt)}\xB0`;
  }
  $("#season").onchange = updSun;
  $("#hour").oninput = updSun;
  $$("#wallSeg button").forEach((b) => b.onclick = () => {
    o3.walls = b.dataset.w;
    $$("#wallSeg button").forEach((x) => x.classList.toggle("on", x === b));
    V3 == null ? void 0 : V3.build(o3);
  });
  $("#lblBtn").onclick = (e) => {
    o3.labels = !o3.labels;
    e.currentTarget.classList.toggle("on", o3.labels);
    V3 == null ? void 0 : V3.build(o3);
  };
  $("#roofBtn").onclick = (e) => {
    o3.roof = !o3.roof;
    e.currentTarget.classList.toggle("on", o3.roof);
    V3 == null ? void 0 : V3.build(o3);
  };
  $("#eyeSel").onchange = (e) => {
    const v = e.target.value;
    if (!V3) return;
    if (!v) {
      exitWalk();
      return;
    }
    const [fi, id] = v.split(":");
    startWalk(+fi, id);
  };
  var walkSaved = null;
  function startWalk(fi, id) {
    walkSaved = { ...o3 };
    o3.walls = "full";
    o3.levels = P.floors.length;
    $$("#wallSeg button").forEach((x) => x.classList.toggle("on", x.dataset.w === "full"));
    $$("#lvSeg button").forEach((x) => x.classList.toggle("on", +x.dataset.l === o3.levels));
    if (!V3.walk(fi, id)) return toast("\u3053\u306E\u968E\u306B\u90E8\u5C4B\u304C\u3042\u308A\u307E\u305B\u3093");
    V3.build(o3);
    $("#walkui").classList.remove("hidden");
    const b = $("#eyeBadge");
    b.classList.remove("hidden");
    b.textContent = matchMedia("(pointer:fine)").matches ? "\u30C9\u30E9\u30C3\u30B0\u3067\u898B\u56DE\u3059\u30FBW A S D\uFF0F\u77E2\u5370\u30AD\u30FC\u3067\u6B69\u304F" : "\u5DE6\u306E\u30B9\u30C6\u30A3\u30C3\u30AF\u3067\u6B69\u304F\u30FB\u753B\u9762\u3092\u306A\u305E\u3063\u3066\u898B\u56DE\u3059";
    updWalkFloor(fi);
    setViewSeg("walk");
  }
  function updWalkFloor(fi) {
    $$("#wFloor button").forEach((x) => x.classList.toggle("on", +x.dataset.wf === fi));
  }
  function exitWalk() {
    if (walkSaved) Object.assign(o3, walkSaved);
    walkSaved = null;
    $$("#wallSeg button").forEach((x) => x.classList.toggle("on", x.dataset.w === o3.walls));
    $$("#lvSeg button").forEach((x) => x.classList.toggle("on", +x.dataset.l === o3.levels));
    V3.overview();
    V3.build(o3);
    $("#eyeSel").value = "";
    $("#walkui").classList.add("hidden");
    $("#eyeBadge").classList.add("hidden");
    setViewSeg("over");
  }
  function setViewSeg(w) {
    $$("#viewSeg button").forEach((x) => x.classList.toggle("on", x.dataset.vw === w));
  }
  $$("#viewSeg button").forEach((b) => b.onclick = () => {
    if (!V3) return;
    if (b.dataset.vw === "over") {
      if (V3.mode === "walk") exitWalk();
      return;
    }
    const fi = Math.min(cur, (o3.levels || 2) - 1);
    const rooms = P.floors[fi].rooms.filter((r2) => !isOut(r2) && r2.type !== "\u5439\u629C");
    const r = rooms.filter((x) => ["live", "room"].includes(rt(x.type).cat)).sort((a, c) => c.w * c.h - a.w * a.h)[0] || rooms[0];
    if (!r) return toast("\u3053\u306E\u968E\u306B\u90E8\u5C4B\u304C\u3042\u308A\u307E\u305B\u3093");
    $("#eyeSel").value = `${fi}:${r.id}`;
    startWalk(fi, r.id);
  });
  $("#ovBtn").onclick = () => V3 && (V3.mode === "walk" ? exitWalk() : (V3.overview(), V3.build(o3)));
  $$("#wEye button").forEach((b) => b.onclick = () => {
    V3.setEye(+b.dataset.eh);
    $$("#wEye button").forEach((x) => x.classList.toggle("on", x === b));
  });
  (() => {
    const joy = $("#joy"), knob = $("#knob");
    let id = null;
    const set = (e) => {
      const r = joy.getBoundingClientRect();
      const cx = r.left + r.width / 2, cy = r.top + r.height / 2;
      let dx = (e.clientX - cx) / (r.width / 2), dy = (e.clientY - cy) / (r.height / 2);
      const l = Math.hypot(dx, dy);
      if (l > 1) {
        dx /= l;
        dy /= l;
      }
      knob.style.transform = `translate(${dx * 36}px,${dy * 36}px)`;
      V3 == null ? void 0 : V3.setJoy(dx, dy);
    };
    joy.addEventListener("pointerdown", (e) => {
      id = e.pointerId;
      try {
        joy.setPointerCapture(id);
      } catch (_) {
      }
      set(e);
      e.stopPropagation();
    });
    joy.addEventListener("pointermove", (e) => {
      if (e.pointerId === id) set(e);
    });
    const end = (e) => {
      if (e.pointerId !== id) return;
      id = null;
      knob.style.transform = "";
      V3 == null ? void 0 : V3.setJoy(0, 0);
    };
    joy.addEventListener("pointerup", end);
    joy.addEventListener("pointercancel", end);
  })();
  var WALK_KEYS = { ArrowUp: "f", w: "f", W: "f", ArrowDown: "b", s: "b", S: "b", ArrowLeft: "l", ArrowRight: "r", a: "sl", A: "sl", d: "sr", D: "sr" };
  document.addEventListener("keyup", (e) => {
    if ((V3 == null ? void 0 : V3.mode) === "walk" && WALK_KEYS[e.key]) V3.key(WALK_KEYS[e.key], false);
  });
  $("#shotBtn").onclick = async () => {
    if (!V3) return;
    const url = V3.shot();
    await shareImage(url, `${P.name}_3D.png`);
  };
  $("#renderBtn").onclick = () => renderFlow();
  document.addEventListener("keydown", (e) => {
    var _a;
    if (/INPUT|TEXTAREA|SELECT/.test((_a = document.activeElement) == null ? void 0 : _a.tagName)) return;
    if (view === "3d" && (V3 == null ? void 0 : V3.mode) === "walk") {
      const m = WALK_KEYS[e.key];
      if (m) {
        V3.key(m, true);
        e.preventDefault();
        return;
      }
    }
    if (view !== "plan") return;
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "z") {
      e.preventDefault();
      e.shiftKey ? redo() : undo();
      return;
    }
    if ((e.key === "Delete" || e.key === "Backspace") && sel) {
      e.preventDefault();
      selAction("del");
      return;
    }
    if (e.key === "r" && (sel == null ? void 0 : sel.t) === "furn") selAction("rot");
    if ((sel == null ? void 0 : sel.t) === "wall" && ["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"].includes(e.key)) {
      e.preventDefault();
      const w = sel.w, hz = w.dir === "h", gs = snapOn ? MOD : 0.05;
      const d = hz ? { ArrowUp: -gs, ArrowDown: gs }[e.key] || 0 : { ArrowLeft: -gs, ArrowRight: gs }[e.key] || 0;
      if (!d) return;
      const f = F();
      const grp = wallGroup(f, w);
      const orig = /* @__PURE__ */ new Map();
      for (const r of [...grp.a, ...grp.b]) orig.set(r.id, { ...r });
      for (const op of grp.ops) orig.set(op.id, { ...op });
      if (grp.a.some((r) => (hz ? r.h : r.w) - d < gs) || grp.b.some((r) => (hz ? r.h : r.w) + d < gs)) return;
      commit();
      moveWall(f, w, grp, orig, d);
      sel = { t: "wall", w: { ...w, c: r3(w.c + d), s: grp.s, e: grp.e } };
      changed();
      return;
    }
    if (sel && ["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"].includes(e.key)) {
      e.preventDefault();
      const o = getSel();
      const st = sel.t === "room" ? snapOn ? MOD : 0.05 : 0.05;
      commit();
      const dx = { ArrowLeft: -st, ArrowRight: st }[e.key] || 0, dy = { ArrowUp: -st, ArrowDown: st }[e.key] || 0;
      if (sel.t === "open") snapOpening(o, { x: o.x + dx, y: o.y + dy });
      else {
        o.x = r3(o.x + dx);
        o.y = r3(o.y + dy);
      }
      changed();
    }
  });
  function renderNums() {
    var _a, _b, _c;
    const s = stats(), st = P.site, L = limitState(s);
    const bar = (v, lim) => {
      const r = v / lim * 100;
      return `<div class="bar"><div class="${r > 100 + 1e-6 ? "ng" : r > 95 ? "warn" : ""}" style="width:${Math.min(100, r)}%"></div></div>`;
    };
    const stt = (ng, warn, okText, ngText) => `<div class="status ${ng ? "ng" : warn ? "warn" : "ok"}">${ng ? "\u2715 " + ngText : warn ? "\u25B3 \u4E0A\u9650\u306B\u8FD1\u3044\uFF1A" + okText : "\u25CB " + okText}</div>`;
    const makers = (st.makers || []).filter((m) => +m.price > 0);
    const extraArea = s.extra;
    const construct = s.total + extraArea;
    const pct = +st.extraPct || 0;
    const priceRow = (name, pr) => {
      const body = s.tsubo * pr, bodyC = construct / TSUBO * pr;
      return `<tr><td>${esc(name)}</td><td>${fmt(pr, 0)}\u4E07</td><td>${fmt(body, 0)}\u4E07</td><td>${fmt(bodyC, 0)}\u4E07</td><td><b>${fmt(body * (1 + pct / 100), 0)}\u4E07</b></td></tr>`;
    };
    const rooms = (fi) => P.floors[fi].rooms.map((r) => `<tr><td>${esc(r.name)}${isFloor(r) ? "" : ' <span class="sub">(\u5EF6\u5E8A\u5916)</span>'}</td><td>${fmm(r.w)}\xD7${fmm(r.h)}</td><td>${fmt(r.w * r.h, 2)}</td><td>${fmt(r.w * r.h / JO)}</td></tr>`).join("");
    const lc = landCosts(st), bodyPr = +((_a = makers[0]) == null ? void 0 : _a.price) || +st.tsubo || 0, bodyAll = s.tsubo * bodyPr * (1 + pct / 100);
    $("#nums").innerHTML = `
  <div class="card landcard"><div class="lh"><h3>\u{1F3DE} \u571F\u5730${st.landName ? `\u300C${esc(st.landName)}\u300D` : ""}</h3><button class="btn" id="openLand">\u571F\u5730\u30BF\u30D6\u3067\u7DE8\u96C6 \u203A</button></div>
    <div class="sub">${esc(st.address || "\u4F4F\u6240\u672A\u5165\u529B")}\u30FB${esc(st.zone || "")}\u30FB${st.roadDir}\u9053\u8DEF ${st.road}m${st.fire && st.fire !== "\u306A\u3057" ? `\u30FB${esc(st.fire)}` : ""}${roadSetback(st) ? `\u30FB\u30BB\u30C3\u30C8\u30D0\u30C3\u30AF ${fmt(roadSetback(st), 2)}m` : ""}</div>
    ${((_b = st.photos) == null ? void 0 : _b.length) ? `<div class="thumbs">${st.photos.map((x) => `<img src="${x}" alt="">`).join("")}</div>` : ""}
    ${lc.sum ? `<table class="t" style="margin-top:8px"><tr><td>\u571F\u5730</td><td>${fmt(lc.price, 0)}\u4E07</td></tr>${lc.fee ? `<tr><td>\u4EF2\u4ECB\u30FB\u767B\u8A18\u306A\u3069</td><td>${fmt(lc.fee, 0)}\u4E07</td></tr>` : ""}${lc.ground ? `<tr><td>\u5730\u76E4\u6539\u826F</td><td>${fmt(lc.ground, 0)}\u4E07</td></tr>` : ""}${lc.infra ? `<tr><td>\u5F15\u8FBC\u307F\u30FB\u89E3\u4F53\u306A\u3069</td><td>${fmt(lc.infra, 0)}\u4E07</td></tr>` : ""}${lc.ext ? `<tr><td>\u5916\u69CB</td><td>${fmt(lc.ext, 0)}\u4E07</td></tr>` : ""}<tr><td>\u5EFA\u7269\uFF08${esc(((_c = makers[0]) == null ? void 0 : _c.name) || "\u76EE\u5B89")}\u30FB\u4ED8\u5E2F+${pct}%\u8FBC\u307F\uFF09</td><td>${fmt(bodyAll, 0)}\u4E07</td></tr><tr><th>\u7DCF\u984D\u306E\u76EE\u5B89</th><th>${fmt(lc.sum + bodyAll, 0)}\u4E07\u5186</th></tr></table>` : `<p class="hint">\u571F\u5730\u306E\u4FA1\u683C\u3092\u5165\u308C\u308B\u3068\u3001\u5EFA\u7269\u3068\u5408\u308F\u305B\u305F\u7DCF\u984D\u304C\u3053\u3053\u306B\u51FA\u307E\u3059\u3002</p>`}
    ${st.landAI ? landAIHtml(st.landAI) : ""}</div>
  <div class="grid2">
    <div class="card"><h3>\u5EFA\u853D\u7387\uFF08\u5EFA\u7269\u3092\u771F\u4E0A\u304B\u3089\u898B\u305F\u5E83\u3055\uFF09</h3>
      <div class="big-n">${fmt(s.kr)}%<small>/ \u4E0A\u9650 ${s.kl}%${[st.corner ? "\u89D2\u5730" : "", s.fireBonus ? "\u6E96\u8010\u706B" : ""].filter(Boolean).length ? `\uFF08${[st.corner ? "\u89D2\u5730" : "", s.fireBonus ? st.fire === "\u9632\u706B\u5730\u57DF" ? "\u8010\u706B" : "\u6E96\u8010\u706B" : ""].filter(Boolean).join("\u30FB")}\u306E\u7DE9\u548C\u8FBC\u307F\uFF09` : ""}</small></div>${bar(s.kr, s.kl)}
      ${stt(L.ngB, L.warnB, `\u3042\u3068 ${fmt(s.maxB - s.build, 2)}\u33A1 \u5E83\u3052\u3089\u308C\u307E\u3059`, `${fmt(s.build - s.maxB, 2)}\u33A1 \u30AA\u30FC\u30D0\u30FC`)}
      <div class="kv"><span>\u5EFA\u7BC9\u9762\u7A4D</span><span>${fmt(s.build, 2)}\u33A1\uFF08${fmt(s.build / TSUBO, 2)}\u576A\uFF09</span></div>
      <div class="kv"><span>\u5EFA\u3066\u3089\u308C\u308B\u4E0A\u9650</span><span>${fmt(s.maxB, 2)}\u33A1</span></div></div>
    <div class="card"><h3>\u5BB9\u7A4D\u7387\uFF08\u5EF6\u5E8A\u9762\u7A4D\u306E\u5272\u5408\uFF09</h3>
      <div class="big-n">${fmt(s.yr)}%<small>/ \u4E0A\u9650 ${fmt(s.yl, 0)}%</small></div>${bar(s.yr, s.yl)}
      ${stt(L.ngY, L.warnY, `\u3042\u3068 ${fmt(s.maxF - s.yArea, 2)}\u33A1\uFF08${fmt((s.maxF - s.yArea) / JO)}\u5E16\uFF09`, `${fmt(s.yArea - s.maxF, 2)}\u33A1 \u30AA\u30FC\u30D0\u30FC`)}
      <div class="kv"><span>\u6307\u5B9A\u5BB9\u7A4D\u7387</span><span>${st.youseki}%</span></div>
      <div class="kv"><span>\u9053\u8DEF\u5E45\u306B\u3088\u308B\u4E0A\u9650</span><span>${isFinite(s.roadLim) ? `${st.road}m \xD7 ${st.coef * 10}/10 = ${fmt(s.roadLim, 0)}%` : "\u306A\u3057\uFF0812m\u4EE5\u4E0A\uFF09"}</span></div>
      ${s.relief > 0 ? `<div class="kv"><span>\u8ECA\u5EAB\u306E\u7DE9\u548C\uFF08\u5EF6\u5E8A\u306E1/5\u307E\u3067\uFF09</span><span>\u2212${fmt(s.relief, 2)}\u33A1</span></div>` : ""}
      ${s.reliefs.map((x) => `<div class="kv"><span>${x.t}\u306E\u7DE9\u548C\uFF08${x.t === "\u5B85\u914D\u30DC\u30C3\u30AF\u30B9" ? "1/100" : "1/50"}\u307E\u3067\uFF09</span><span>\u2212${fmt(x.cut, 2)}\u33A1${x.a > x.lim + 1e-6 ? `<small style="color:var(--warn)">\uFF08${fmt(x.a - x.lim, 2)}\u33A1\u306F\u7B97\u5165\uFF09</small>` : ""}</span></div>`).join("")}
      <div class="kv"><span>\u5BB9\u7A4D\u7387\u306B\u6570\u3048\u308B\u9762\u7A4D</span><span>${fmt(s.yArea, 2)}\u33A1</span></div>
      <div class="kv"><span>\u5EF6\u5E8A\u306E\u4E0A\u9650</span><span>${fmt(s.maxF, 2)}\u33A1\uFF08${fmt(s.maxF / TSUBO, 1)}\u576A\uFF09</span></div></div>
  </div>
  <div class="card"><h3>\u9762\u7A4D</h3>
    <div class="big-n">${fmt(s.total, 2)}\u33A1<small>${fmt(s.tsubo, 2)}\u576A \u30FB ${fmt(s.total / JO, 1)}\u5E16</small></div>
    <div class="kv"><span>\u6577\u5730\u9762\u7A4D</span><span>${fmt(s.site, 2)}\u33A1\uFF08${fmt(s.site / TSUBO, 2)}\u576A\uFF09${+st.area > 0 ? "\u30FB\u767B\u8A18\u306E\u5024" : `\u30FB${st.w}m\xD7${st.d}m`}</span></div>
    ${s.fa.map((a, i) => `<div class="kv"><span>${i + 1}F \u5E8A\u9762\u7A4D</span><span>${fmt(a, 2)}\u33A1\uFF08${fmt(a / TSUBO, 2)}\u576A\uFF09</span></div>`).join("")}
    <div class="kv"><span>\u5439\u629C\u30FB\u30D0\u30EB\u30B3\u30CB\u30FC\u30FB\u30DD\u30FC\u30C1\u306A\u3069\uFF08\u5EF6\u5E8A\u5916\uFF09</span><span>${fmt(extraArea, 2)}\u33A1</span></div>
    <div class="kv"><span>\u65BD\u5DE5\u5E8A\u9762\u7A4D\u306E\u76EE\u5B89\uFF08\u5EF6\u5E8A\uFF0B\u5EF6\u5E8A\u5916\uFF09</span><span>${fmt(construct, 2)}\u33A1\uFF08${fmt(construct / TSUBO, 2)}\u576A\uFF09</span></div>
    <div class="kv"><span>\u5916\u5468\u306E\u9577\u3055 ${s.per.map((_, i) => `${i + 1}F`).join(" / ")}</span><span>${s.per.map((x) => fmt(x.perim, 2) + "m").join(" / ")}</span></div>
    <div class="kv"><span>\u5916\u58C1\u9762\u7A4D\u306E\u76EE\u5B89</span><span>\u7D04 ${fmt(s.per.reduce((a, x) => a + x.perim, 0) * 2.9 * 0.85, 0)}\u33A1\uFF08\u7A93\u309215%\u5F15\u3044\u305F\u5024\uFF09</span></div>
    <div class="kv"><span>\u9AD8\u3055\u306E\u76EE\u5B89\uFF08\u5C4B\u6839\u307E\u3067\uFF09</span><span>\u7D04 ${fmt(eaveH(Math.max(0, s.fa.map((a) => a > 0).lastIndexOf(true))) + 1.6, 1)}m</span></div></div>
  <div class="card"><h3>\u8CBB\u7528\u306E\u76EE\u5B89</h3>
    <table class="t"><tr><th></th><th>\u576A\u5358\u4FA1</th><th>\u5EF6\u5E8A\xD7\u5358\u4FA1</th><th>\u65BD\u5DE5\u5E8A\xD7\u5358\u4FA1</th><th>\u7DCF\u984D\u76EE\u5B89(+${pct}%)</th></tr>
    ${makers.map((m) => priceRow(m.name, +m.price)).join("")}${priceRow("\u76EE\u5B89\uFF08\u8A2D\u5B9A\u306E\u576A\u5358\u4FA1\uFF09", +st.tsubo || 0)}</table>
    <p class="hint">\u576A\u5358\u4FA1\u306F\u4F1A\u793E\u306B\u3088\u3063\u3066\u300C\u5EF6\u5E8A\u300D\u3067\u5272\u308B\u304B\u300C\u65BD\u5DE5\u5E8A\uFF08\u5439\u629C\u30FB\u30D0\u30EB\u30B3\u30CB\u30FC\u8FBC\u307F\uFF09\u300D\u3067\u5272\u308B\u304B\u304C\u9055\u3044\u307E\u3059\u3002\u898B\u7A4D\u3082\u308A\u3068\u6BD4\u3079\u308B\u3068\u304D\u306F\u3001\u3069\u3061\u3089\u306E\u9762\u7A4D\u3067\u5272\u3063\u3066\u3044\u308B\u304B\u3092\u62C5\u5F53\u8005\u306B\u78BA\u8A8D\u3057\u3066\u304F\u3060\u3055\u3044\u3002\u7DCF\u984D\u76EE\u5B89\u306F\u672C\u4F53\u4FA1\u683C\u306B\u3001\u4ED8\u5E2F\u5DE5\u4E8B\u30FB\u8AF8\u8CBB\u7528\u3068\u3057\u3066 ${pct}% \u3092\u8DB3\u3057\u305F\u5024\u3067\u3059\uFF08\u300C\u6577\u5730\u30FB\u6848\u300D\u3067\u5909\u66F4\u3067\u304D\u307E\u3059\uFF09\u3002</p></div>
  <div class="card"><h3>\u90E8\u5C4B\u306E\u4E00\u89A7</h3>
    ${P.floors.map((_, i) => `<table class="t" style="margin-top:${i ? 10 : 0}px"><tr><th>${i + 1}F</th><th>\u5BF8\u6CD5(mm)</th><th>\u33A1</th><th>\u5E16</th></tr>${rooms(i)}</table>`).join("")}
    <p class="hint">\u5E16\u6570\u306F 1\u5E16\uFF1D1.62\u33A1\uFF08\u4E0D\u52D5\u7523\u306E\u8868\u793A\u30EB\u30FC\u30EB\uFF09\u3067\u8A08\u7B97\u3002\u9762\u7A4D\u306F\u58C1\u306E\u4E2D\u5FC3\u7DDA\u3067\u6E2C\u3063\u305F\u5024\u3067\u3001\u78BA\u8A8D\u7533\u8ACB\u306E\u9762\u7A4D\u306F\u8A2D\u8A08\u8005\u304C\u6700\u7D42\u7684\u306B\u6C7A\u3081\u307E\u3059\u3002</p></div>`;
    $("#openLand").onclick = openLand;
  }
  var ckFilter = "all";
  function renderChecks() {
    const list = runChecks();
    const cnt = (lv) => list.filter((c) => c.lv === lv).length;
    const shown = list.filter((c) => ckFilter === "all" ? true : ckFilter === "prob" ? c.lv === "ng" || c.lv === "warn" : c.lv === ckFilter);
    const ic = { ng: "\u2715", warn: "!", info: "i", ok: "\u2713" };
    const rv = P.review;
    $("#checks").innerHTML = `
    <div class="card"><h3>\u5931\u6557\u3057\u306A\u3044\u305F\u3081\u306E\u30C1\u30A7\u30C3\u30AF</h3>
      <div class="sub">\u8981\u6CE8\u610F ${cnt("ng")} \u30FB \u78BA\u8A8D ${cnt("warn")} \u30FB \u53C2\u8003 ${cnt("info")} \u30FB OK ${cnt("ok")}</div>
      <div class="btns"><button class="btn pri" id="goReview">\u{1F916} AI\u306B\u9593\u53D6\u308A\u3092\u898B\u3066\u3082\u3089\u3046</button></div></div>
    <div class="filt">${[["all", "\u3059\u3079\u3066"], ["prob", "\u8981\u6CE8\u610F\u30FB\u78BA\u8A8D"], ["info", "\u53C2\u8003"], ["ok", "OK"]].map(([k, n]) => `<button class="tb ${ckFilter === k ? "on" : ""}" data-ck="${k}">${n}</button>`).join("")}</div>
    ${shown.map((c, i) => `<div class="ck ${c.lv}"><div class="ic">${ic[c.lv]}</div><div><b>${esc(c.title)}</b>${c.detail ? `<p>${esc(c.detail)}</p>` : ""}</div>${c.go ? `<button class="btn go" data-go="${i}">\u898B\u308B</button>` : ""}</div>`).join("")}
    ${rv ? reviewHTML(rv) : ""}`;
    $$("[data-ck]").forEach((b) => b.onclick = () => {
      ckFilter = b.dataset.ck;
      renderChecks();
    });
    $$("[data-go]").forEach((b) => b.onclick = () => {
      const g = shown[+b.dataset.go].go;
      setFloor(g.fi);
      sel = { t: g.t, id: g.id };
      setView("plan");
      renderPlan();
      renderSel();
      showSheet("sel");
    });
    $("#goReview").onclick = () => {
      setView("ai");
      setTimeout(() => {
        var _a;
        return (_a = $("#aiReview")) == null ? void 0 : _a.scrollIntoView({ behavior: "smooth" });
      }, 50);
    };
  }
  function reviewHTML(rv) {
    var _a, _b;
    const d = rv.data;
    const lvN = { high: "\u8981\u6CE8\u610F", mid: "\u78BA\u8A8D", low: "\u597D\u307F" };
    return `<div class="card"><h3>AI\u306E\u30C1\u30A7\u30C3\u30AF <span class="sub">${new Date(rv.at).toLocaleString("ja-JP")}</span></h3>
    <p>${esc(d.overall)}</p>
    ${((_a = d.good) == null ? void 0 : _a.length) ? `<b>\u3088\u3044\u3068\u3053\u308D</b><ul class="tight">${d.good.map((g) => `<li>${esc(g)}</li>`).join("")}</ul>` : ""}
    ${(d.issues || []).map((x) => `<div class="ck ${x.level === "high" ? "ng" : x.level === "mid" ? "warn" : "info"}"><div class="ic">${x.level === "high" ? "\u2715" : x.level === "mid" ? "!" : "i"}</div><div><b><span class="lv ${x.level}">${lvN[x.level] || ""}</span>${esc(x.category)}\uFF5C${esc(x.title)}</b><p>${esc(x.detail)}</p><p>\u{1F449} ${esc(x.suggestion)}</p></div></div>`).join("")}
    ${((_b = d.ask_builder) == null ? void 0 : _b.length) ? `<b>\u6253\u3061\u5408\u308F\u305B\u3067\u805E\u304F\u3053\u3068</b><ul class="tight">${d.ask_builder.map((g) => `<li>${esc(g)}</li>`).join("")}</ul>` : ""}
    ${rv.stale ? `<p class="hint">\u203B \u3053\u306E\u30C1\u30A7\u30C3\u30AF\u306E\u3042\u3068\u306B\u9593\u53D6\u308A\u3092\u5909\u3048\u3066\u3044\u307E\u3059\u3002\u3082\u3046\u4E00\u5EA6\u898B\u3066\u3082\u3089\u3046\u3068\u6700\u65B0\u306E\u5185\u5BB9\u306B\u306A\u308A\u307E\u3059\u3002</p>` : ""}</div>`;
  }
  function drawJpeg(src, w, h, max = 1568, q = 0.85) {
    const s = Math.min(1, max / Math.max(w, h));
    const c = document.createElement("canvas");
    c.width = Math.round(w * s);
    c.height = Math.round(h * s);
    const g = c.getContext("2d");
    g.fillStyle = "#fff";
    g.fillRect(0, 0, c.width, c.height);
    g.drawImage(src, 0, 0, c.width, c.height);
    return c.toDataURL("image/jpeg", q).split(",")[1];
  }
  function imgToJpeg(file, max = 1568, q = 0.85) {
    return new Promise((res, rej) => {
      const url = URL.createObjectURL(file);
      const im = new Image();
      im.onload = () => {
        try {
          res(drawJpeg(im, im.naturalWidth, im.naturalHeight, max, q));
        } catch (e) {
          rej(e);
        }
        URL.revokeObjectURL(url);
      };
      im.onerror = () => {
        URL.revokeObjectURL(url);
        rej(new Error(`\u300C${file.name}\u300D\u3092\u753B\u50CF\u3068\u3057\u3066\u8AAD\u3081\u307E\u305B\u3093\u3067\u3057\u305F`));
      };
      im.src = url;
    });
  }
  var pdfjs = null;
  async function loadPdfJs() {
    if (pdfjs) return pdfjs;
    await new Promise((res, rej) => {
      const s = document.createElement("script");
      s.src = "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js";
      s.onload = res;
      s.onerror = () => rej(new Error("PDF\u306E\u90E8\u54C1\u3092\u8AAD\u307F\u8FBC\u3081\u307E\u305B\u3093\u3067\u3057\u305F"));
      document.head.appendChild(s);
    });
    pdfjs = window.pdfjsLib;
    pdfjs.GlobalWorkerOptions.workerSrc = "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js";
    return pdfjs;
  }
  async function pdfToJpegs(file, maxPages = 4, max = 1568, q = 0.85) {
    const lib = await loadPdfJs();
    const doc = await lib.getDocument({ data: await file.arrayBuffer() }).promise;
    const out = [];
    for (let i = 1; i <= Math.min(doc.numPages, maxPages); i++) {
      const page = await doc.getPage(i);
      const vp0 = page.getViewport({ scale: 1 });
      const scale = Math.min(3, max * 1.3 / Math.max(vp0.width, vp0.height));
      const vp = page.getViewport({ scale });
      const c = document.createElement("canvas");
      c.width = vp.width;
      c.height = vp.height;
      const g = c.getContext("2d");
      g.fillStyle = "#fff";
      g.fillRect(0, 0, c.width, c.height);
      await page.render({ canvasContext: g, viewport: vp }).promise;
      out.push(drawJpeg(c, c.width, c.height, max, q));
    }
    return out;
  }
  async function videoFrames(file, want = 8) {
    const v = document.createElement("video");
    v.muted = true;
    v.playsInline = true;
    v.preload = "auto";
    v.setAttribute("playsinline", "");
    const url = URL.createObjectURL(file);
    v.src = url;
    await new Promise((res, rej) => {
      v.onloadedmetadata = res;
      v.onerror = () => rej(new Error("\u52D5\u753B\u3092\u8AAD\u307F\u8FBC\u3081\u307E\u305B\u3093\u3067\u3057\u305F\uFF08.mov / .mp4 \u306B\u5BFE\u5FDC\uFF09"));
      setTimeout(() => rej(new Error("\u52D5\u753B\u306E\u8AAD\u307F\u8FBC\u307F\u306B\u6642\u9593\u304C\u304B\u304B\u308A\u3059\u304E\u307E\u3057\u305F")), 2e4);
    });
    const dur = v.duration && isFinite(v.duration) ? v.duration : 10;
    const n = clamp(Math.round(dur / 3), 4, want);
    const out = [];
    for (let i = 0; i < n; i++) {
      const t = Math.min(dur - 0.05, dur * (i + 0.5) / n);
      await new Promise((res) => {
        const to = setTimeout(res, 4e3);
        v.onseeked = () => {
          clearTimeout(to);
          res();
        };
        v.currentTime = t;
      });
      if (v.videoWidth) out.push(drawJpeg(v, v.videoWidth, v.videoHeight, 1280, 0.8));
    }
    URL.revokeObjectURL(url);
    if (!out.length) throw new Error("\u52D5\u753B\u304B\u3089\u30B3\u30DE\u3092\u53D6\u308A\u51FA\u305B\u307E\u305B\u3093\u3067\u3057\u305F");
    return out;
  }
  async function prepFiles(files, onStep) {
    const out = [];
    for (const f of files) {
      onStep == null ? void 0 : onStep(`\u300C${f.name}\u300D\u3092\u6E96\u5099\u4E2D\u2026`);
      if (f.type === "application/pdf" || /\.pdf$/i.test(f.name)) (await pdfToJpegs(f, 4)).forEach((b) => out.push({ b64: b, kind: "PDF" }));
      else if (f.type.startsWith("video/") || /\.(mov|mp4|m4v)$/i.test(f.name)) (await videoFrames(f)).forEach((b, i) => out.push({ b64: b, kind: `\u52D5\u753B\u306E\u30B3\u30DE${i + 1}` }));
      else out.push({ b64: await imgToJpeg(f), kind: "\u5199\u771F" });
    }
    return out.slice(0, 12);
  }
  async function callAI(body) {
    if (!sb) throw new Error("\u901A\u4FE1\u306E\u6E96\u5099\u304C\u3067\u304D\u3066\u3044\u307E\u305B\u3093\u3002\u30CD\u30C3\u30C8\u306B\u3064\u306A\u304C\u3063\u3066\u3044\u308B\u304B\u78BA\u8A8D\u3057\u3066\u304F\u3060\u3055\u3044");
    const { data } = await sb.auth.getSession();
    const ses = data.session;
    if (!ses) throw new Error("AI\u3092\u4F7F\u3046\u306B\u306F\u300C\u6577\u5730\u30FB\u6848\u300D\u30BF\u30D6\u3067\u30ED\u30B0\u30A4\u30F3\u3057\u3066\u304F\u3060\u3055\u3044");
    const r = await fetch(`${CFG.url}/functions/v1/${CFG.fn}`, {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${ses.access_token}`, apikey: CFG.key },
      body: JSON.stringify(body)
    });
    const d = await r.json().catch(() => ({}));
    if (!r.ok) throw new Error(d.error || `\u30A8\u30E9\u30FC\uFF08${r.status}\uFF09`);
    return d;
  }
  function compact(p = P) {
    const M = (v) => Math.round(v * 1e3);
    return {
      roadDir: p.site.roadDir,
      floors: p.floors.map((f, fi) => ({
        floor: fi + 1,
        rooms: f.rooms.map((r) => ({ type: r.type, name: r.name, x: M(r.x), y: M(r.y), w: M(r.w), h: M(r.h), jo: +(r.w * r.h / JO).toFixed(1) })),
        openings: f.open.map((o) => ({ kind: o.kind, x: M(o.x), y: M(o.y), w: M(odim(o).w), dir: (o.rot || 0) % 180 === 0 ? "h" : "v" })),
        furniture: f.furn.map((o) => ({ kind: o.kind, name: fdim(o).n, x: M(o.x), y: M(o.y), rot: o.rot || 0 }))
      }))
    };
  }
  function siteInfo(p = P) {
    const s = stats(p), st = p.site;
    return { lot_w_mm: Math.round(st.w * 1e3), lot_d_mm: Math.round(st.d * 1e3), road: `${st.roadDir}\u5074\u30FB\u5E45\u54E1${st.road}m`, kenpei_limit: s.kl, youseki_limit: Math.round(s.yl), max_build_area_m2: +s.maxB.toFixed(2), max_floor_area_m2: +s.maxF.toFixed(2), now_build_area_m2: +s.build.toFixed(2), now_floor_area_m2: +s.total.toFixed(2) };
  }
  var fvSeg = (np, fiv) => Array.from({ length: Math.max(P.floors.length, np.floors.length) }, (_, i) => `<button data-fv="${i}" class="${fiv === i ? "on" : ""}">${i + 1}F</button>`).join("");
  var flIdx = (v) => Math.max(0, Math.min(2, (Math.round(+v) || 1) - 1));
  function normType(t) {
    return RT[t] ? t : "\u6D0B\u5BA4";
  }
  function openFromAI(o, conv) {
    const k = OPEN[o.kind] ? o.kind : "window";
    const it = { id: uid(), kind: k, x: conv.x(o.x), y: conv.y(o.y), rot: o.dir === "v" ? 90 : 0, flip: false };
    const w = (+o.w || 0) / 1e3;
    if (w > 0.2 && Math.abs(w - OPEN[k].w) > 0.05) it.w = r3(w);
    return it;
  }
  function planFromAI(ai, base, { snap, rel }) {
    const p = fixPlan(JSON.parse(JSON.stringify(base)));
    const nF = Math.max(2, base.floors.length, ...[...ai.rooms || [], ...ai.openings || [], ...ai.furniture || []].map((x) => flIdx(x.floor) + 1));
    p.floors = Array.from({ length: nF }, (_, i) => {
      var _a;
      return { rooms: [], furn: [], open: [], under: (_a = base.floors[i]) == null ? void 0 : _a.under };
    });
    const rooms = (ai.rooms || []).filter((r) => +r.w > 100 && +r.h > 100);
    let ox = 0, oy = 0, mx = 0, my = 0;
    if (rel && rooms.length) {
      mx = Math.min(...rooms.map((r) => +r.x));
      my = Math.min(...rooms.map((r) => +r.y));
      const bw = (Math.max(...rooms.map((r) => +r.x + +r.w)) - mx) / 1e3, bd = (Math.max(...rooms.map((r) => +r.y + +r.h)) - my) / 1e3;
      const st = p.site;
      ox = Math.max(0.455, (st.w - bw) / 2);
      oy = st.d - bd >= 1.82 + 3 ? 1.82 : Math.max(0.455, (st.d - bd) / 2);
      if (snap) {
        ox = snapTo(ox, MOD);
        oy = snapTo(oy, MOD);
      }
    }
    const conv = { x: (v) => r3((+v - mx) / 1e3 + ox), y: (v) => r3((+v - my) / 1e3 + oy) };
    for (const r of rooms) {
      const fi = flIdx(r.floor);
      let x0 = conv.x(r.x), y0 = conv.y(r.y), x1 = conv.x(+r.x + +r.w), y1 = conv.y(+r.y + +r.h);
      if (snap) {
        x0 = snapTo(x0, MOD);
        y0 = snapTo(y0, MOD);
        x1 = Math.max(x0 + MOD, snapTo(x1, MOD));
        y1 = Math.max(y0 + MOD, snapTo(y1, MOD));
      }
      const type = normType(r.type);
      p.floors[fi].rooms.push({ id: uid(), type, name: String(r.name || type).slice(0, 30), x: r3(x0), y: r3(y0), w: r3(x1 - x0), h: r3(y1 - y0) });
    }
    for (const o of ai.openings || []) {
      const fi = flIdx(o.floor);
      const it = openFromAI(o, conv);
      const keep = cur;
      cur = fi;
      snapOpening(it, { x: it.x, y: it.y });
      cur = keep;
      p.floors[fi].open.push(it);
    }
    for (const o of ai.furniture || []) {
      if (!fdef(o.kind) || String(o.kind).startsWith("custom:") && !CUSTOM[o.kind.slice(7)]) continue;
      const fi = flIdx(o.floor);
      p.floors[fi].furn.push({ id: uid(), kind: o.kind, x: conv.x(o.x), y: conv.y(o.y), rot: [0, 90, 180, 270].includes(+o.rot) ? +o.rot : 0 });
    }
    return p;
  }
  function withPlan(tmp, fn) {
    const keep = P;
    P = tmp;
    try {
      return fn();
    } finally {
      P = keep;
    }
  }
  var AI = { read: [], ref: [], gen: [], readNote: "", refNote: "", genNote: "", furnNote: "", busy: false };
  function renderAI() {
    const th = (list) => list.length ? `<div class="thumbs">${list.map((x) => `<img src="data:image/jpeg;base64,${x.b64}" alt="">`).join("")}</div><div class="sub">${list.length}\u679A\uFF08${[...new Set(list.map((x) => x.kind.replace(/\d+$/, "")))].join("\u30FB")}\uFF09</div>` : "";
    const loggedIn = !!session;
    $("#ai").innerHTML = `
    ${loggedIn ? "" : `<div class="card" style="border-color:#f0dcb4;background:var(--warn-bg)"><b>AI\u6A5F\u80FD\u3092\u4F7F\u3046\u306B\u306F\u30ED\u30B0\u30A4\u30F3\u304C\u5FC5\u8981\u3067\u3059</b><p class="hint">\u300C\u6577\u5730\u30FB\u6848\u300D\u30BF\u30D6\u306E\u4E00\u756A\u4E0B\u304B\u3089\u30ED\u30B0\u30A4\u30F3\u3057\u3066\u304F\u3060\u3055\u3044\u3002\u4E0B\u7D75\uFF08\u306A\u305E\u308A\u66F8\u304D\uFF09\u306F\u30ED\u30B0\u30A4\u30F3\u306A\u3057\u3067\u3082\u4F7F\u3048\u307E\u3059\u3002</p></div>`}
    <div class="card"><h3>\u2460 \u9593\u53D6\u308A\u56F3\u3092\u8AAD\u307F\u8FBC\u3080</h3>
      <p class="hint">\u30CF\u30A6\u30B9\u30E1\u30FC\u30AB\u30FC\u306E\u56F3\u9762\uFF08\u5199\u771F\u30FBPDF\u30FB\u30B9\u30AF\u30B7\u30E7\uFF09\u3084\u3001\u6C17\u306B\u5165\u3063\u305F\u9593\u53D6\u308A\u56F3\u3092AI\u304C\u8AAD\u307F\u53D6\u3063\u3066\u3001\u90E8\u5C4B\u30FB\u7A93\u30FB\u30C9\u30A2\u3092\u7F6E\u304D\u307E\u3059\u3002\u8AAD\u307F\u53D6\u3063\u305F\u3042\u3068\u3001\u81EA\u7531\u306B\u5909\u3048\u3089\u308C\u307E\u3059\u3002</p>
      <label class="drop"><input type="file" id="readIn" accept="image/*,application/pdf" multiple>\u{1F4F7} \u5199\u771F\u30FBPDF\u30FB\u30B9\u30AF\u30B7\u30E7\u3092\u9078\u3076</label>${th(AI.read)}
      <div class="row" style="margin-top:10px"><label>\u30E1\u30E2\uFF08\u4EFB\u610F\uFF09</label><textarea id="readNote" placeholder="\u4F8B\uFF1A1\u679A\u76EE\u304C1F\u30012\u679A\u76EE\u304C2F\u3002\u5DE6\u304C\u5317\u3002">${esc(AI.readNote)}</textarea></div>
      <button class="btn pri big" id="readGo" ${AI.read.length ? "" : "disabled"}>AI\u3067\u8AAD\u307F\u53D6\u308B</button></div>
    <div class="card"><h3>\u2461 Instagram \u306A\u3069\u306E\u53C2\u8003\u3092\u3001\u4ECA\u306E\u9593\u53D6\u308A\u306B\u53CD\u6620</h3>
      <p class="hint">Instagram \u3067\u898B\u3064\u3051\u305F\u9593\u53D6\u308A\u30FB\u30EB\u30FC\u30E0\u30C4\u30A2\u30FC\u52D5\u753B\u30FB\u90E8\u5C4B\u306E\u5199\u771F\u3092\u4FDD\u5B58\u3057\u3066\u9078\u3076\u3068\u3001\u3088\u3044\u3068\u3053\u308D\u3092AI\u304C\u8AAD\u307F\u53D6\u308A\u3001\u300C${esc(P.name)}\u300D\u306B\u53D6\u308A\u5165\u308C\u305F\u65B0\u3057\u3044\u6848\u3092\u4F5C\u308A\u307E\u3059\u3002\u5143\u306E\u6848\u306F\u305D\u306E\u307E\u307E\u6B8B\u308A\u307E\u3059\u3002</p>
      <label class="drop"><input type="file" id="refIn" accept="image/*,video/*,application/pdf" multiple>\u{1F39E} \u753B\u50CF\u30FB\u52D5\u753B\u3092\u9078\u3076\uFF08\u30B9\u30AF\u30B7\u30E7\u30FB\u753B\u9762\u53CE\u9332OK\uFF09</label>${th(AI.ref)}
      <div class="row" style="margin-top:10px"><label>\u53D6\u308A\u5165\u308C\u305F\u3044\u3053\u3068\uFF08\u4EFB\u610F\u30FB\u753B\u50CF\u306A\u3057\u3067\u3082OK\uFF09</label><textarea id="refNote" placeholder="\u4F8B\uFF1A\u6D17\u9762\u6240\u3068\u30D5\u30A1\u30DF\u30EA\u30FC\u30AF\u30ED\u30FC\u30BC\u30C3\u30C8\u3092\u3064\u306A\u3052\u3066\u3001\u6D17\u6FEF\u52D5\u7DDA\u3092\u77ED\u304F\u3057\u305F\u3044\uFF0F\u7384\u95A2\u306B\u571F\u9593\u53CE\u7D0D\u3092\u5E83\u304F">${esc(AI.refNote)}</textarea></div>
      <button class="btn pri big" id="refGo" ${AI.ref.length || AI.refNote ? "" : "disabled"}>\u4ECA\u306E\u9593\u53D6\u308A\u306B\u53CD\u6620\u3057\u305F\u6848\u3092\u4F5C\u308B</button>
      <p class="hint">\u52D5\u753B\u306F\u6570\u79D2\u3054\u3068\u306E\u30B3\u30DE\uFF08\u6700\u59278\u679A\uFF09\u3092\u5207\u308A\u51FA\u3057\u3066\u9001\u308A\u307E\u3059\u3002Instagram \u306E\u6295\u7A3FURL\u304B\u3089\u76F4\u63A5\u306F\u8AAD\u3081\u306A\u3044\u306E\u3067\u3001\u753B\u50CF\u306E\u4FDD\u5B58\u304B\u753B\u9762\u53CE\u9332\u3092\u3057\u3066\u304B\u3089\u9078\u3093\u3067\u304F\u3060\u3055\u3044\u3002</p></div>
    <div class="card" id="aiReview"><h3>\u2462 AI\u306B\u9593\u53D6\u308A\u3092\u898B\u3066\u3082\u3089\u3046</h3>
      <p class="hint">\u52D5\u7DDA\u30FB\u53CE\u7D0D\u30FB\u65E5\u5F53\u305F\u308A\u30FB\u97F3\u30FB\u5BB6\u5177\u306E\u7F6E\u304D\u65B9\u30FB\u30B3\u30B9\u30C8\u306A\u3069\u3001\u4F4F\u3093\u3067\u304B\u3089\u5F8C\u6094\u3057\u3084\u3059\u3044\u70B9\u3092\u4E00\u7D1A\u5EFA\u7BC9\u58EB\u76EE\u7DDA\u3067\u30C1\u30A7\u30C3\u30AF\u3057\u307E\u3059\u3002\u7D50\u679C\u306F\u300C\u30C1\u30A7\u30C3\u30AF\u300D\u30BF\u30D6\u306B\u3082\u6B8B\u308A\u307E\u3059\u3002</p>
      <div class="row"><label>\u5BB6\u65CF\u30FB\u66AE\u3089\u3057\u65B9\uFF08\u300C\u6577\u5730\u30FB\u6848\u300D\u30BF\u30D6\u3068\u5171\u901A\uFF09</label><textarea id="famNote">${esc(P.family || "")}</textarea></div>
      <button class="btn pri big" id="revGo">\u300C${esc(P.name)}\u300D\u3092\u30C1\u30A7\u30C3\u30AF\u3057\u3066\u3082\u3089\u3046</button>
      ${P.review ? reviewHTML(P.review) : ""}</div>
    <div class="card"><h3>\u2463 \u8981\u671B\u304B\u3089\u9593\u53D6\u308A\u3092\u3064\u304F\u3063\u3066\u3082\u3089\u3046</h3>
      <p class="hint">\u6577\u5730\uFF08${P.site.w}m\xD7${P.site.d}m\u30FB${esc(P.site.roadDir)}\u9053\u8DEF\uFF09\u3068\u5EFA\u853D\u7387\u30FB\u5BB9\u7A4D\u7387\u3092\u5B88\u3063\u3066\u3001AI\u304C1\u6848\u3064\u304F\u308A\u307E\u3059\u3002\u4F55\u56DE\u304B\u4F5C\u3063\u3066\u898B\u6BD4\u3079\u308B\u306E\u3082\u304A\u3059\u3059\u3081\u3002</p>
      <div class="row"><label>\u5BB6\u65CF\u30FB\u8981\u671B</label><textarea id="genNote" placeholder="\u4F8B\uFF1A4\u4EBA\u5BB6\u65CF\uFF08\u5C0F\u5B66\u751F2\u4EBA\uFF09\u3002\u5EF6\u5E8A32\u576A\u304F\u3089\u3044\u3002LDK20\u5E16\u4EE5\u4E0A\u3001\u548C\u5BA4\u304B\u30BF\u30BF\u30DF\u30B3\u30FC\u30CA\u30FC\u3001\u30D5\u30A1\u30DF\u30AF\u30ED\u3001\u6D17\u6FEF\u306F\u5BA4\u5185\u5E72\u3057\u3001\u8ECA2\u53F0\u3001\u66F8\u658E1.5\u5E16">${esc(AI.genNote || P.family || "")}</textarea></div>
      <label class="drop" style="margin-top:6px"><input type="file" id="genIn" accept="image/*,video/*" multiple>\u{1F5BC} \u597D\u307F\u306E\u96F0\u56F2\u6C17\u306E\u753B\u50CF\uFF08\u4EFB\u610F\uFF09</label>${th(AI.gen)}
      <button class="btn pri big" id="genGo" style="margin-top:10px">AI\u306B\u9593\u53D6\u308A\u3092\u8003\u3048\u3066\u3082\u3089\u3046</button></div>
    <div class="card"><h3>\u2464 \u5BB6\u5177\u3092AI\u306B\u7F6E\u3044\u3066\u3082\u3089\u3046</h3>
      <p class="hint">\u901A\u8DEF\u5E45\u30FB\u30C9\u30A2\u306E\u958B\u304D\u30FB\u7A93\u306E\u524D\u306A\u3069\u3092\u8003\u3048\u3066\u3001\u5BB6\u5177\u3092\u7F6E\u304D\u307E\u3059\u3002\u300C\u308F\u304C\u5BB6\u306E\u5BB6\u5177\u300D\uFF08\u5199\u771F\u304B\u3089\u4F5C\u3063\u305F\u5BB6\u5177\uFF09\u3082\u4F7F\u3044\u307E\u3059\u3002</p>
      <div class="row"><label>\u8981\u671B\uFF08\u4EFB\u610F\uFF09</label><textarea id="furnNote" placeholder="\u4F8B\uFF1A\u30BD\u30D5\u30A1\u306F\u30C6\u30EC\u30D3\u306E\u6B63\u9762\u3001\u30C0\u30A4\u30CB\u30F3\u30B0\u306F6\u4EBA\u639B\u3051\u3001\u5B50\u3069\u3082\u90E8\u5C4B\u306F\u30D9\u30C3\u30C9\u3068\u673A">${esc(AI.furnNote)}</textarea></div>
      <button class="btn pri big" id="furnGo">\u5BB6\u5177\u3092\u5168\u90E8\u306E\u90E8\u5C4B\u306B\u7F6E\u3044\u3066\u3082\u3089\u3046</button></div>
    <div class="card"><h3>\u2465 \u5199\u771F\u304B\u3089\u5BB6\u5177\u30923D\u306B</h3>
      <p class="hint">\u4ECA\u306E\u5BB6\u5177\u30FB\u8CB7\u3044\u305F\u3044\u5BB6\u5177\u306E\u5199\u771F\u304B\u3089\u3001\u5927\u304D\u3055\u30FB\u5F62\u30FB\u8272\u3092\u8AAD\u307F\u53D6\u3063\u30663D\u306B\u3057\u307E\u3059\u3002\u9593\u53D6\u308A\u306B\u7F6E\u3044\u3066\u30013D\u3067\u6B69\u3044\u3066\u78BA\u304B\u3081\u3089\u308C\u307E\u3059\u3002</p>
      <button class="btn pri big" id="mkFurn2">\u{1F4F7} \u5199\u771F\u304B\u3089\u5BB6\u5177\u3092\u3064\u304F\u308B</button>
      ${Object.keys(CUSTOM).length ? `<div class="sub" style="margin-top:8px">\u308F\u304C\u5BB6\u306E\u5BB6\u5177\uFF1A${Object.values(CUSTOM).map((c) => esc(c.name)).join("\u3001")}</div>` : ""}</div>
    <div class="card"><h3>\u2466 \u5B8C\u6210\u30A4\u30E1\u30FC\u30B8\uFF08\u5199\u771F\u306E\u3088\u3046\u306A\u30D1\u30FC\u30B9\uFF09</h3>
      <p class="hint">\u300C3D\u300D\u30BF\u30D6\u3067\u5916\u89B3\u3092\u898B\u305F\u308A\u3001\u4E2D\u3092\u6B69\u3044\u3066\u597D\u304D\u306A\u89D2\u5EA6\u306B\u3057\u3066\u304B\u3089\u300C\u2728 \u5B8C\u6210\u30A4\u30E1\u30FC\u30B8(AI)\u300D\u3092\u62BC\u3059\u3068\u3001AI\u304C\u30EA\u30A2\u30EB\u306A\u5199\u771F\u306E\u3088\u3046\u306B\u63CF\u304D\u76F4\u3057\u307E\u3059\u3002</p>
      <button class="btn" id="goRender">3D\u3092\u958B\u304F</button></div>
    <div class="card"><h3>\u2467 \u4E0B\u7D75\u3068\u3057\u3066\u306A\u305E\u308B\uFF08AI\u306A\u3057\uFF09</h3>
      <p class="hint">\u56F3\u9762\u3092\u8584\u304F\u6577\u3044\u3066\u3001\u305D\u306E\u4E0A\u306B\u90E8\u5C4B\u3092\u7F6E\u3044\u3066\u3044\u304F\u65B9\u6CD5\u3067\u3059\u3002\u5BF8\u6CD5\u3092\u6B63\u78BA\u306B\u5408\u308F\u305B\u305F\u3044\u3068\u304D\u306B\u3002</p>
      <button class="btn" id="goUnder">${cur + 1}F\u306E\u4E0B\u7D75\u3092\u8A2D\u5B9A\u3059\u308B</button></div>`;
    const pick = (id, key) => $(id).onchange = async (e) => {
      const files = [...e.target.files];
      if (!files.length) return;
      busy("\u753B\u50CF\u3092\u6E96\u5099\u4E2D\u2026");
      try {
        AI[key] = await prepFiles(files, (m) => busyMsg(m));
      } catch (err) {
        toast(err.message, "ng");
      } finally {
        unbusy();
        renderAI();
      }
    };
    pick("#readIn", "read");
    pick("#refIn", "ref");
    pick("#genIn", "gen");
    $("#genNote").oninput = (e) => AI.genNote = e.target.value;
    $("#furnNote").oninput = (e) => AI.furnNote = e.target.value;
    $("#genGo").onclick = doGenerate;
    $("#furnGo").onclick = () => doFurnish();
    $("#mkFurn2").onclick = () => makeFurnFlow();
    $("#goRender").onclick = () => setView("3d");
    $("#readNote").oninput = (e) => AI.readNote = e.target.value;
    $("#refNote").oninput = (e) => {
      AI.refNote = e.target.value;
      $("#refGo").disabled = !(AI.ref.length || AI.refNote.trim());
    };
    $("#famNote").onchange = (e) => {
      P.family = e.target.value;
      touch();
    };
    $("#readGo").onclick = doRead;
    $("#refGo").onclick = doApply;
    $("#revGo").onclick = doReview;
    $("#goUnder").onclick = () => {
      setView("plan");
      showSheet("under");
    };
  }
  async function doRead() {
    busy("AI\u304C\u9593\u53D6\u308A\u3092\u8AAD\u307F\u53D6\u3063\u3066\u3044\u307E\u3059\u2026\uFF0830\u79D2\u301C1\u5206\u307B\u3069\uFF09");
    try {
      const d = await callAI({ action: "read", images: AI.read.map((x) => x.b64), kinds: AI.read.map((x) => x.kind), note: AI.readNote });
      unbusy();
      readResult(d.plan);
    } catch (e) {
      unbusy();
      toast(e.message, "ng");
    }
  }
  function miniSVG(p, fi) {
    const st = p.site;
    const k = 22;
    return `<svg class="mini" viewBox="${-1.6} ${-1.6} ${st.w + 2.4} ${st.d + st.road + 1.8}" xmlns="http://www.w3.org/2000/svg">${planSVG(p, fi, { k, fs: 11, grid: false, ghost: false, under: false })}</svg>`;
  }
  function readResult(ai) {
    let snap = ai.confidence !== "low";
    const build = () => {
      var _a;
      const tmp = (_a = withPlan(P, () => null)) != null ? _a : null;
      return planFromAIWith(ai, snap);
    };
    const render = () => {
      var _a;
      const np = build();
      const s = stats(np);
      const box = modal(
        `\u8AAD\u307F\u53D6\u308A\u7D50\u679C\uFF1A${esc(ai.title || "")}`,
        `
      <div class="minis"><figure>${miniSVG(np, 0)}<figcaption>1F</figcaption></figure><figure>${miniSVG(np, 1)}<figcaption>2F</figcaption></figure></div>
      <div class="kv"><span>\u5EF6\u5E8A\u9762\u7A4D</span><span>${fmt(s.total, 2)}\u33A1\uFF08${fmt(s.tsubo, 2)}\u576A\uFF09</span></div>
      <div class="kv"><span>\u5EFA\u853D\u7387 / \u5BB9\u7A4D\u7387\uFF08\u4ECA\u306E\u6577\u5730\u3067\uFF09</span><span>${fmt(s.kr)}% / ${fmt(s.yr)}%</span></div>
      <div class="kv"><span>\u5BF8\u6CD5\u306E\u78BA\u304B\u3055</span><span>${{ high: "\u9AD8\u3044", mid: "\u3075\u3064\u3046", low: "\u4F4E\u3044\uFF08\u63A8\u5B9A\uFF09" }[ai.confidence] || "\u2014"}\u30FB${esc(ai.scale_basis || "")}</span></div>
      ${((_a = ai.features) == null ? void 0 : _a.length) ? `<b>\u3053\u306E\u9593\u53D6\u308A\u306E\u7279\u5FB4</b><ul class="tight">${ai.features.map((f) => `<li>${esc(f)}</li>`).join("")}</ul>` : ""}
      ${ai.notes ? `<p class="hint">\u{1F4DD} ${esc(ai.notes)}</p>` : ""}
      <label style="display:flex;gap:8px;align-items:center;margin-top:8px"><input type="checkbox" id="snapCk" ${snap ? "checked" : ""}> 910mm\u306E\u30DE\u30B9\u76EE\u306B\u305D\u308D\u3048\u308B</label>
      <p class="hint">\u5EFA\u7269\u306F\u6577\u5730\u306E\u4E2D\u592E\u4ED8\u8FD1\u306B\u7F6E\u304D\u307E\u3059\u3002\u3042\u3068\u3067\u90E8\u5C4B\u3092\u307E\u3068\u3081\u3066\u52D5\u304B\u3059\u306B\u306F\u3001\u5168\u90E8\u3092\u9078\u3073\u76F4\u3059\u3088\u308A\u300C\u4E0B\u7D75\u300D\u3068\u540C\u3058\u3088\u3046\u306B1\u90E8\u5C4B\u305A\u3064\u52D5\u304B\u3059\u304B\u3001\u6577\u5730\u306E\u5BF8\u6CD5\u3092\u8ABF\u6574\u3057\u3066\u304F\u3060\u3055\u3044\u3002</p>`,
        [["new", "\u65B0\u3057\u3044\u6848\u3068\u3057\u3066\u4FDD\u5B58", "pri"], ["replace", `\u300C${esc(P.name)}\u300D\u3092\u7F6E\u304D\u63DB\u3048`, ""]],
        (act) => {
          if (act === "new") {
            const p2 = build();
            p2.id = uid();
            p2.name = ai.title || "\u8AAD\u307F\u8FBC\u3093\u3060\u9593\u53D6\u308A";
            p2.updated = Date.now();
            DB.plans.push(p2);
            setPlan(p2.id);
            markDirty(p2.id);
            toast("\u65B0\u3057\u3044\u6848\u3068\u3057\u3066\u4FDD\u5B58\u3057\u307E\u3057\u305F");
            setView("plan");
          }
          if (act === "replace") {
            commit();
            const p2 = build();
            P.floors = p2.floors;
            changed();
            toast("\u7F6E\u304D\u63DB\u3048\u307E\u3057\u305F\uFF08\u21B6\u3067\u5143\u306B\u623B\u305B\u307E\u3059\uFF09");
            setView("plan");
          }
        }
      );
      $("#snapCk", box).onchange = (e) => {
        snap = e.target.checked;
        closeModal();
        render();
      };
    };
    render();
  }
  function planFromAIWith(ai, snap) {
    const tmp = planFromAI({ ...ai, openings: [] }, P, { snap, rel: true });
    const rooms = (ai.rooms || []).filter((r) => +r.w > 100 && +r.h > 100);
    const mx = rooms.length ? Math.min(...rooms.map((r) => +r.x)) : 0, my = rooms.length ? Math.min(...rooms.map((r) => +r.y)) : 0;
    const allR = tmp.floors.flatMap((f) => f.rooms);
    const ox = allR.length ? Math.min(...allR.map((r) => r.x)) : 0, oy = allR.length ? Math.min(...allR.map((r) => r.y)) : 0;
    const conv = { x: (v) => r3((+v - mx) / 1e3 + ox), y: (v) => r3((+v - my) / 1e3 + oy) };
    withPlan(tmp, () => {
      var _a;
      for (const o of ai.openings || []) {
        const fi = flIdx(o.floor);
        const it = openFromAI(o, conv);
        const keep = cur;
        cur = fi;
        snapOpening(it, { x: it.x, y: it.y });
        cur = keep;
        (_a = tmp.floors[fi]) == null ? void 0 : _a.open.push(it);
      }
    });
    return tmp;
  }
  async function doApply() {
    busy("AI\u304C\u53C2\u8003\u3092\u8AAD\u307F\u53D6\u308A\u3001\u4ECA\u306E\u9593\u53D6\u308A\u306B\u53CD\u6620\u3057\u3066\u3044\u307E\u3059\u2026\uFF081\u301C2\u5206\u307B\u3069\uFF09");
    try {
      const d = await callAI({ action: "apply", images: AI.ref.map((x) => x.b64), note: AI.refNote, current: compact(), site: siteInfo() });
      unbusy();
      applyResult(d.plan);
    } catch (e) {
      unbusy();
      toast(e.message, "ng");
    }
  }
  function applyResult(ai, opt = {}) {
    if (!ai.ok && !(ai.rooms || []).length) return toast("\u4F5C\u308C\u307E\u305B\u3093\u3067\u3057\u305F\u3002" + (ai.summary || ""), "ng");
    let snap = true;
    const build = () => {
      const tmp = planFromAI({ ...ai, openings: [] }, P, { snap, rel: false });
      const conv = { x: (v) => r3(+v / 1e3), y: (v) => r3(+v / 1e3) };
      withPlan(tmp, () => {
        var _a;
        for (const o of ai.openings || []) {
          const fi = flIdx(o.floor);
          const it = openFromAI(o, conv);
          const keep = cur;
          cur = fi;
          snapOpening(it, { x: it.x, y: it.y });
          cur = keep;
          (_a = tmp.floors[fi]) == null ? void 0 : _a.open.push(it);
        }
      });
      return tmp;
    };
    let fiv = cur;
    const render = () => {
      var _a, _b;
      const np = build();
      const a = stats(P), b = stats(np), La = limitState(b);
      const row = (n, x, y, u = "", d = 1) => `<tr><td>${n}</td><td>${fmt(x, d)}${u}</td><td><b>${fmt(y, d)}${u}</b></td><td>${y - x >= 0 ? "+" : ""}${fmt(y - x, d)}</td></tr>`;
      const pr = +P.site.tsubo || 0;
      const box = modal(
        opt.title || "\u4ECA\u306E\u9593\u53D6\u308A\u306B\u53CD\u6620\u3057\u305F\u6848",
        `
      <div class="seg" style="margin-bottom:8px;display:inline-flex">${fvSeg(np, fiv)}</div>
      <div class="minis"><figure>${miniSVG(P, fiv)}<figcaption>\u3044\u307E\u306E\u6848</figcaption></figure><figure>${miniSVG(np, fiv)}<figcaption>${opt.onlyNew ? "AI\u306E\u6848" : "\u53CD\u6620\u5F8C"}</figcaption></figure></div>
      ${La.ng ? `<div class="ck ng"><div class="ic">\u2715</div><div><b>\u53CD\u6620\u5F8C\u306E\u6848\u306F${La.ngY ? "\u5BB9\u7A4D\u7387" : "\u5EFA\u853D\u7387"}\u304C\u30AA\u30FC\u30D0\u30FC\u3057\u307E\u3059</b><p>\u4FDD\u5B58\u3057\u305F\u3042\u3068\u3067\u90E8\u5C4B\u3092\u5C0F\u3055\u304F\u3057\u3066\u304F\u3060\u3055\u3044\u3002</p></div></div>` : ""}
      <table class="t"><tr><th></th><th>\u3044\u307E</th><th>${opt.onlyNew ? "AI\u306E\u6848" : "\u53CD\u6620\u5F8C"}</th><th>\u5DEE</th></tr>
        ${row("\u5EF6\u5E8A\u9762\u7A4D", a.total, b.total, "\u33A1", 2)}${row("\u576A", a.tsubo, b.tsubo, "\u576A", 2)}${row("\u5EFA\u853D\u7387", a.kr, b.kr, "%")}${row("\u5BB9\u7A4D\u7387", a.yr, b.yr, "%")}${pr ? row("\u672C\u4F53\u4FA1\u683C\u306E\u76EE\u5B89", a.tsubo * pr, b.tsubo * pr, "\u4E07", 0) : ""}</table>
      <p>${esc(ai.summary || "")}</p>
      ${((_a = ai.changes) == null ? void 0 : _a.length) ? `<b>\u5909\u3048\u305F\u3068\u3053\u308D</b><ul class="tight">${ai.changes.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>` : ""}
      ${((_b = ai.cautions) == null ? void 0 : _b.length) ? `<b>\u6CE8\u610F\u70B9</b><ul class="tight">${ai.cautions.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>` : ""}
      <label style="display:flex;gap:8px;align-items:center;margin-top:8px"><input type="checkbox" id="snapCk" ${snap ? "checked" : ""}> 910mm\u306E\u30DE\u30B9\u76EE\u306B\u305D\u308D\u3048\u308B</label>`,
        opt.onlyNew ? [["new", "\u65B0\u3057\u3044\u6848\u3068\u3057\u3066\u4FDD\u5B58", "pri"]] : [["new", "\u65B0\u3057\u3044\u6848\u3068\u3057\u3066\u4FDD\u5B58\uFF08\u304A\u3059\u3059\u3081\uFF09", "pri"], ["over", "\u4ECA\u306E\u6848\u306B\u4E0A\u66F8\u304D", ""]],
        (act) => {
          if (act === "new") {
            const p2 = build();
            p2.id = uid();
            p2.name = opt.name || `${P.name}\uFF0B\u53C2\u8003`;
            p2.updated = Date.now();
            p2.review = null;
            DB.plans.push(p2);
            setPlan(p2.id);
            markDirty(p2.id);
            toast("\u65B0\u3057\u3044\u6848\u3068\u3057\u3066\u4FDD\u5B58\u3057\u307E\u3057\u305F\u3002\u300C\u6577\u5730\u30FB\u6848\u300D\u3067\u898B\u6BD4\u3079\u3089\u308C\u307E\u3059");
            setView("plan");
          }
          if (act === "over") {
            commit();
            P.floors = build().floors;
            changed();
            toast("\u4E0A\u66F8\u304D\u3057\u307E\u3057\u305F\uFF08\u21B6\u3067\u5143\u306B\u623B\u305B\u307E\u3059\uFF09");
            setView("plan");
          }
        }
      );
      $$("[data-fv]", box).forEach((x) => x.onclick = () => {
        fiv = +x.dataset.fv;
        closeModal();
        render();
      });
      $("#snapCk", box).onchange = (e) => {
        snap = e.target.checked;
        closeModal();
        render();
      };
    };
    render();
  }
  async function doReview() {
    var _a, _b;
    P.family = (_b = (_a = $("#famNote")) == null ? void 0 : _a.value) != null ? _b : P.family;
    touch();
    busy("AI\u304C\u9593\u53D6\u308A\u3092\u30C1\u30A7\u30C3\u30AF\u3057\u3066\u3044\u307E\u3059\u2026\uFF0830\u79D2\u307B\u3069\uFF09");
    try {
      const s = stats();
      const local = runChecks().filter((c) => c.lv !== "ok").map((c) => c.title);
      const d = await callAI({ action: "review", family: P.family, plan: { ...compact(), site: siteInfo(), stats: { total_m2: +s.total.toFixed(2), tsubo: +s.tsubo.toFixed(2) }, app_checks: local } });
      P.review = { at: Date.now(), data: d.review, ver: P.updated };
      touch();
      unbusy();
      renderAI();
      setTimeout(() => {
        var _a2;
        return (_a2 = $("#aiReview")) == null ? void 0 : _a2.scrollIntoView({ behavior: "smooth" });
      }, 50);
    } catch (e) {
      unbusy();
      toast(e.message, "ng");
    }
  }
  var SORTS = ["\u6301\u3063\u3066\u3044\u304F", "\u8CB7\u3046", "\u58F2\u308B", "\u6368\u3066\u308B", "\u672A\u5B9A"];
  var SORT_CLS = { "\u6301\u3063\u3066\u3044\u304F": "keep", "\u8CB7\u3046": "buy", "\u58F2\u308B": "sell", "\u6368\u3066\u308B": "toss", "\u672A\u5B9A": "" };
  var invIcon = (it) => it.photo ? `<img src="${it.photo}" alt="">` : iconSvg(iconOf(it.kind));
  var cm2 = (m) => Math.round((m || 0) * 100);
  function unplaced() {
    return Object.values(INV).filter((it) => !["\u58F2\u308B", "\u6368\u3066\u308B"].includes(it.sort) && !placedIn(P, it.id)).sort((a, b) => (b.updated || 0) - (a.updated || 0));
  }
  function renderTray() {
    const list = unplaced();
    const box = $("#s-tray");
    if (!box) return;
    $("#trayN").textContent = list.length ? ` ${list.length}` : "";
    box.innerHTML = `<div class="tray">
    <button class="tcard add" id="trayAdd"><span class="ic">\uFF0B</span><span><b>\u6301\u3061\u7269\u3092\u8FFD\u52A0</b><small>\u5199\u771F\u30FB\u30B5\u30A4\u30BA\u3092\u767B\u9332</small></span></button>
    ${list.map((it) => `<button class="tcard" data-inv="${it.id}"><span class="ic">${invIcon(it)}</span><span><b>${esc(it.name || "\u540D\u524D\u306A\u3057")}</b><small>${cm2(it.w)} \xD7 ${cm2(it.d)}</small></span></button>`).join("")}
  </div>
  <p class="hint">${list.length ? "\u30AB\u30FC\u30C9\u3092\u4E0A\u306B\u5F15\u3063\u3071\u3063\u3066\u9593\u53D6\u308A\u306B\u7F6E\u3051\u307E\u3059\uFF08\u30BF\u30C3\u30D7\u3059\u308B\u3068\u771F\u3093\u4E2D\u306B\u7F6E\u304D\u307E\u3059\uFF09\u3002" : "\u672A\u914D\u7F6E\u306E\u6301\u3061\u7269\u306F\u3042\u308A\u307E\u305B\u3093\u3002\u300C\u6301\u3061\u7269\u300D\u30BF\u30D6\u3067\u4ECA\u306E\u5BB6\u5177\u3092\u767B\u9332\u3059\u308B\u3068\u3001\u3053\u3053\u304B\u3089\u7F6E\u3051\u307E\u3059\u3002"}</p>`;
    $("#trayAdd").onclick = () => openEditor({ isNew: true, place: true });
    $$(".tcard[data-inv]", box).forEach(trayDrag);
  }
  function trayDrag(card) {
    let st = null, ghost2 = null;
    card.addEventListener("pointerdown", (e) => {
      st = { x: e.clientX, y: e.clientY, id: e.pointerId };
    });
    card.addEventListener("pointermove", (e) => {
      if (!st || e.pointerId !== st.id) return;
      const dx = e.clientX - st.x, dy = e.clientY - st.y;
      if (!ghost2 && (dy < -12 && Math.abs(dy) > Math.abs(dx))) {
        try {
          card.setPointerCapture(e.pointerId);
        } catch (_) {
        }
        ghost2 = document.createElement("div");
        ghost2.className = "ghostdrag";
        ghost2.textContent = card.querySelector("b").textContent;
        document.body.appendChild(ghost2);
      }
      if (ghost2) {
        ghost2.style.left = e.clientX + "px";
        ghost2.style.top = e.clientY + "px";
        e.preventDefault();
      }
    });
    const end = (e) => {
      if (!st) return;
      const moved = Math.hypot(e.clientX - st.x, e.clientY - st.y) > 8;
      if (ghost2) {
        ghost2.remove();
        ghost2 = null;
        const r = svg.getBoundingClientRect();
        if (e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom) placeInv(card.dataset.inv, wpt(e));
      } else if (!moved && e.type === "pointerup") placeInv(card.dataset.inv);
      st = null;
    };
    card.addEventListener("pointerup", end);
    card.addEventListener("pointercancel", () => {
      ghost2 == null ? void 0 : ghost2.remove();
      ghost2 = null;
      st = null;
    });
  }
  function openEditor(opt = {}) {
    let placed = null, it;
    if (opt.place && typeof opt.place === "string") {
      placed = F().furn.find((x) => x.id === opt.place);
      if (!placed) return;
      if (placed.inv && INV[placed.inv]) it = { ...INV[placed.inv] };
      else {
        const d = fdim(placed);
        it = { id: null, kind: FURN[placed.kind] ? placed.kind : "other", name: d.n, w: d.w, d: d.d, h: d.h, sort: "\u6301\u3063\u3066\u3044\u304F", owner: "\u5171\u6709", memo: "", photo: "", model: String(placed.kind).startsWith("custom:") ? placed.kind.slice(7) : void 0 };
      }
    } else if (opt.inv) it = { ...INV[opt.inv] };
    else it = { id: null, kind: "sofa3", name: "", w: FURN.sofa3.w, d: FURN.sofa3.d, h: FURN.sofa3.h, sort: "\u6301\u3063\u3066\u3044\u304F", owner: "\u5171\u6709", memo: "", photo: "" };
    if (!it) return;
    let touchedSize = !!it.id || !!placed;
    const m = document.createElement("div");
    m.className = "modal";
    const where = it.id ? placedIn(P, it.id) : placed ? { fi: cur } : null;
    const draw = () => {
      m.innerHTML = `<div class="box"><div class="mh"><button class="l" data-x>\u30AD\u30E3\u30F3\u30BB\u30EB</button><span class="ttl">${it.id || placed ? "\u5BB6\u5177\u3092\u7DE8\u96C6" : "\u5BB6\u5177\u3092\u8FFD\u52A0"}</span><button class="sv" data-save>\u4FDD\u5B58</button></div><div class="mb form">
      <div class="photo">${it.photo ? `<img src="${it.photo}" alt="">` : ""}
        <div class="pb"><label><input type="file" accept="image/*" capture="environment" data-ph>\u{1F4F7} \u64AE\u5F71</label><label><input type="file" accept="image/*" data-ph>\u{1F5BC} \u5199\u771F\u3092\u9078\u3076</label></div>
        ${it.photo ? `<div style="margin-top:10px"><button class="btn pri" data-ai>\u{1F4D0} AI\u3067\u5927\u304D\u3055\u3068\u5F62\u3092\u8AAD\u307F\u53D6\u3063\u30663D\u306B\u3059\u308B</button></div><div class="sub" style="margin-top:6px">${it.model && CUSTOM[it.model] ? "\u2713 3D\u306E\u5F62\u3092\u4F5C\u6210\u6E08\u307F" : "3D\u3067\u306F\u5199\u771F\u304C\u5BB6\u5177\u306E\u6B63\u9762\u306B\u8CBC\u3089\u308C\u307E\u3059"}</div>` : `<div class="sub" style="margin-top:8px">\u5546\u54C1\u30DA\u30FC\u30B8\u306E\u30B9\u30AF\u30B7\u30E7\u3067\u3082OK\u3002\u5199\u771F\u304B\u3089\u5927\u304D\u3055\u3068\u5F62\u3092AI\u304C\u8AAD\u307F\u53D6\u308C\u307E\u3059</div>`}
      </div>
      <div class="fsec" style="background:none;padding:0"><h5>\u7A2E\u985E</h5><div class="typechips">${TYPES.map(([k, n, ic]) => `<button data-ty="${k}" class="${it.kind === k ? "on" : ""}">${iconSvg(ic)}${n}</button>`).join("")}</div></div>
      <div class="row"><input data-f="name" placeholder="\u540D\u524D\uFF08\u4F8B\uFF1A\u51B7\u8535\u5EAB\uFF09" value="${esc(it.name)}"></div>
      <h5 style="margin:0 0 6px;font-size:12px;color:var(--mu);display:flex">\u30B5\u30A4\u30BA<span style="margin-left:auto">cm</span></h5>
      <div class="sizes" style="margin-bottom:14px">${[["w", "\u5E45"], ["d", "\u5965\u884C"], ["h", "\u9AD8\u3055"]].map(([k, n]) => `<label><span>\u2B21 ${n}</span><input type="number" inputmode="numeric" data-sz="${k}" value="${cm2(it[k])}"></label>`).join("")}</div>
      <h5 style="margin:0 0 6px;font-size:12px;color:var(--mu)">\u4ED5\u5206\u3051</h5>
      <div class="segw" style="margin-bottom:14px">${SORTS.map((x) => `<button data-so="${x}" class="${it.sort === x ? "on" : ""}">${x}</button>`).join("")}</div>
      <h5 style="margin:0 0 6px;font-size:12px;color:var(--mu)">\u6301\u3061\u4E3B</h5>
      <div class="owners" style="margin-bottom:14px">${DB.owners.map((x) => `<button data-ow="${esc(x)}" class="${it.owner === x ? "on" : ""}">${esc(x)}</button>`).join("")}<button class="add" data-owadd>\uFF0B \u8FFD\u52A0</button></div>
      <div class="row"><textarea data-f="memo" placeholder="\u30E1\u30E2\uFF08\u8CB7\u3046\u4E88\u5B9A\u306E\u5E97\u30FB\u578B\u756A\u30FB\u7F6E\u304D\u305F\u3044\u5834\u6240\u306A\u3069\uFF09">${esc(it.memo || "")}</textarea></div>
      ${it.id ? where ? `<button class="btn big" data-unplace style="margin-bottom:10px">\u65B0\u5C45\u304B\u3089\u5916\u3059\uFF08\u6301\u3061\u7269\u306B\u306F\u6B8B\u3059\uFF09</button>` : `<button class="btn big pri" data-placebtn style="margin-bottom:10px">\u65B0\u5C45\u306B\u7F6E\u304F</button>` : ""}
      ${it.id ? `<button class="btn redbig" data-del>\u3053\u306E\u5BB6\u5177\u3092\u524A\u9664</button>` : ""}
    </div></div>`;
      bind();
    };
    const readForm = () => {
      it.name = $("[data-f=name]", m).value.trim();
      it.memo = $("[data-f=memo]", m).value;
      $$("[data-sz]", m).forEach((x) => {
        const v = +x.value;
        if (v > 0) it[x.dataset.sz] = r3(v / 100);
      });
    };
    const bind = () => {
      $("[data-x]", m).onclick = () => m.remove();
      m.addEventListener("click", (e) => {
        if (e.target === m) m.remove();
      });
      $$("[data-ty]", m).forEach((b) => b.onclick = () => {
        var _a;
        readForm();
        const k = b.dataset.ty;
        const prevN = (_a = FURN[it.kind]) == null ? void 0 : _a.n;
        it.kind = k;
        if (!it.name || it.name === prevN || TYPES.some((t) => t[1] === it.name)) it.name = TYPES.find((t) => t[0] === k)[1];
        if (!touchedSize) {
          it.w = FURN[k].w;
          it.d = FURN[k].d;
          it.h = FURN[k].h;
        }
        draw();
      });
      $$("[data-sz]", m).forEach((x) => x.oninput = () => {
        touchedSize = true;
      });
      $$("[data-so]", m).forEach((b) => b.onclick = () => {
        readForm();
        it.sort = b.dataset.so;
        draw();
      });
      $$("[data-ow]", m).forEach((b) => b.onclick = () => {
        readForm();
        it.owner = b.dataset.ow;
        draw();
      });
      $("[data-owadd]", m).onclick = () => {
        readForm();
        const n = prompt("\u6301\u3061\u4E3B\u306E\u540D\u524D");
        if (n && n.trim()) {
          DB.owners.push(n.trim().slice(0, 12));
          it.owner = n.trim().slice(0, 12);
          saveDB();
          pushMeta();
          draw();
        }
      };
      $$("[data-ph]", m).forEach((inp) => inp.onchange = async (e) => {
        const f = e.target.files[0];
        if (!f) return;
        readForm();
        try {
          it.photo = "data:image/jpeg;base64," + await imgToJpeg(f, 640, 0.78);
          it._b64 = await imgToJpeg(f, 1280, 0.85);
        } catch (err) {
          toast(err.message, "ng");
        }
        draw();
      });
      const ai = $("[data-ai]", m);
      if (ai) ai.onclick = async () => {
        readForm();
        busy("AI\u304C\u5BB6\u5177\u306E\u5927\u304D\u3055\u3068\u5F62\u3092\u8AAD\u307F\u53D6\u3063\u3066\u3044\u307E\u3059\u2026\uFF0820\u301C40\u79D2\uFF09");
        try {
          const b64 = it._b64 || it.photo.split(",")[1];
          const d = await callAI({ action: "furniture", images: [b64], note: [it.name, it.memo].filter(Boolean).join(" ") });
          const mm3 = d.model3d;
          const mid = it.model || uid();
          const def = { name: String(mm3.name || it.name || "\u5BB6\u5177").slice(0, 30), category: mm3.category || "\u305D\u306E\u4ED6", w: r3(+mm3.w / 1e3), d: r3(+mm3.d / 1e3), h: r3(+mm3.h / 1e3), parts: mm3.parts, thumb: it.photo, notes: mm3.notes || "", basis: mm3.size_basis || "", updated: Date.now() };
          DB.lib[mid] = def;
          CUSTOM[mid] = def;
          pushFurn(mid);
          it.model = mid;
          it.w = def.w;
          it.d = def.d;
          it.h = def.h;
          touchedSize = true;
          if (!it.name) it.name = def.name;
          unbusy();
          toast(`\u5927\u304D\u3055\uFF1A${cm2(def.w)}\xD7${cm2(def.d)}\xD7${cm2(def.h)}cm\uFF08${def.basis || "\u5199\u771F\u304B\u3089\u63A8\u5B9A"}\uFF09`);
          draw();
        } catch (err) {
          unbusy();
          toast(err.message, "ng");
        }
      };
      $("[data-save]", m).onclick = () => {
        var _a;
        readForm();
        delete it._b64;
        if (!it.name) it.name = ((_a = TYPES.find((t) => t[0] === it.kind)) == null ? void 0 : _a[1]) || "\u5BB6\u5177";
        it.updated = Date.now();
        if (!it.id) it.id = uid();
        DB.inv[it.id] = { ...it };
        INV[it.id] = DB.inv[it.id];
        saveDB();
        pushInv(it.id);
        if (placed) {
          commit();
          placed.inv = it.id;
          placed.kind = it.kind;
          delete placed.w;
          delete placed.d;
          delete placed.h;
          delete placed.name;
          changed();
        } else if (opt.isNew && opt.place) placeInv(it.id);
        else changed(false);
        m.remove();
        if (view === "items") renderItems();
        renderTray();
      };
      const up = $("[data-unplace]", m);
      if (up) up.onclick = () => {
        commit();
        for (const f of P.floors) f.furn = f.furn.filter((x) => x.inv !== it.id);
        sel = null;
        changed();
        m.remove();
        toast("\u65B0\u5C45\u304B\u3089\u5916\u3057\u307E\u3057\u305F");
      };
      const pb = $("[data-placebtn]", m);
      if (pb) pb.onclick = () => {
        m.remove();
        placeInv(it.id);
      };
      const del = $("[data-del]", m);
      if (del) del.onclick = () => {
        if (!confirm(`\u300C${it.name}\u300D\u3092\u6301\u3061\u7269\u304B\u3089\u524A\u9664\u3057\u307E\u3059\u304B\uFF1F\uFF08\u3069\u306E\u6848\u304B\u3089\u3082\u5916\u308C\u307E\u3059\uFF09`)) return;
        commit();
        for (const p of DB.plans) for (const f of p.floors) f.furn = f.furn.filter((x) => x.inv !== it.id);
        delete DB.inv[it.id];
        delete INV[it.id];
        invDeleted.add(it.id);
        saveDB();
        pushInv(it.id);
        sel = null;
        changed();
        m.remove();
        if (view === "items") renderItems();
      };
    };
    document.body.appendChild(m);
    draw();
  }
  var invFilter = "\u3059\u3079\u3066";
  var ownFilter = "";
  function renderItems() {
    const all = Object.values(INV).sort((a, b) => (b.updated || 0) - (a.updated || 0));
    const list = all.filter((it) => (invFilter === "\u3059\u3079\u3066" || it.sort === invFilter) && (!ownFilter || it.owner === ownFilter));
    const cnt = (s2) => all.filter((x) => x.sort === s2).length;
    $("#items").innerHTML = `
    <h1 class="pg">\u6301\u3061\u7269<small>${all.length}</small></h1>
    <div class="btns" style="margin:0 0 12px"><button class="btn pri" id="invAdd">\uFF0B \u6301\u3061\u7269\u3092\u8FFD\u52A0</button><button class="btn" id="invPhoto">\u{1F4F7} \u5199\u771F\u304B\u3089AI\u3067\u767B\u9332</button></div>
    <div class="filt">${["\u3059\u3079\u3066", ...SORTS].map((x) => `<button class="tb ${invFilter === x ? "on" : ""}" data-if="${x}">${x}${x === "\u3059\u3079\u3066" ? "" : ` ${cnt(x)}`}</button>`).join("")}</div>
    <div class="filt">${["", ...DB.owners].map((x) => `<button class="tb ${ownFilter === x ? "on" : ""}" data-of="${esc(x)}">${x ? esc(x) : "\u6301\u3061\u4E3B\u3059\u3079\u3066"}</button>`).join("")}</div>
    ${list.length ? `<div class="invgrid">${list.map((it) => {
      const pl = placedIn(P, it.id);
      return `<button class="inv" data-inv="${it.id}"><div class="ph">${invIcon(it)}</div><b>${esc(it.name || "\u540D\u524D\u306A\u3057")}</b><small>${cm2(it.w)} \xD7 ${cm2(it.d)} \xD7 ${cm2(it.h)} cm</small><div><span class="tag ${SORT_CLS[it.sort] || ""}">${esc(it.sort)}</span> <span class="tag">${esc(it.owner || "")}</span> ${pl ? `<span class="tag placed">${pl.fi + 1}F\u306B\u914D\u7F6E</span>` : ""}</div></button>`;
    }).join("")}</div>` : `<div class="card"><p class="hint">\u307E\u3060\u6301\u3061\u7269\u304C\u3042\u308A\u307E\u305B\u3093\u3002\u4ECA\u306E\u5BB6\u306E\u5BB6\u5177\uFF08\u51B7\u8535\u5EAB\u30FB\u30BD\u30D5\u30A1\u30FB\u30D9\u30C3\u30C9\u306A\u3069\uFF09\u3092\u767B\u9332\u3059\u308B\u3068\u3001\u65B0\u5C45\u306B\u7F6E\u3044\u3066\u30B5\u30A4\u30BA\u304C\u5408\u3046\u304B\u78BA\u304B\u3081\u3089\u308C\u307E\u3059\u3002\u300C\u6301\u3063\u3066\u3044\u304F\uFF0F\u8CB7\u3046\uFF0F\u58F2\u308B\uFF0F\u6368\u3066\u308B\u300D\u3067\u5F15\u3063\u8D8A\u3057\u306E\u4ED5\u5206\u3051\u3082\u3067\u304D\u307E\u3059\u3002</p></div>`}
    <p class="hint" style="margin-top:12px">\u6301\u3061\u7269\u306F\u3059\u3079\u3066\u306E\u6848\u3067\u5171\u901A\u3067\u3059\u3002\u5BB6\u65CF\u306E\u30A2\u30AB\u30A6\u30F3\u30C8\u3068\u3082\u5171\u6709\u3055\u308C\u307E\u3059\u3002</p>`;
    $("#invAdd").onclick = () => openEditor({ isNew: true });
    $("#invPhoto").onclick = () => makeFurnFlow();
    $$("[data-if]").forEach((b) => b.onclick = () => {
      invFilter = b.dataset.if;
      renderItems();
    });
    $$("[data-of]").forEach((b) => b.onclick = () => {
      ownFilter = b.dataset.of;
      renderItems();
    });
    $$(".inv[data-inv]").forEach((b) => b.onclick = () => openEditor({ inv: b.dataset.inv }));
  }
  function openPlanSheet() {
    const all = DB.plans.slice().sort((a, b) => (b.updated || 0) - (a.updated || 0));
    const m = document.createElement("div");
    m.className = "modal";
    m.innerHTML = `<div class="box"><div class="mh"><span>\u6848\u3092\u9078\u3076</span><button class="x" data-x>\u9589\u3058\u308B</button></div><div class="mb">
    <div class="list">${all.map((p) => `<div class="li prow ${p.id === P.id ? "cur" : ""}"><button class="pmain" data-pid="${p.id}"><span class="lic">${p.id === P.id ? "\u25CF" : "\u{1F3E0}"}</span><span><b>${esc(p.name)}</b><small>\u5EF6\u5E8A ${fmt(stats(p).total, 1)}\u33A1\u30FB${fmt(stats(p).tsubo, 1)}\u576A\u30FB${p.floors.length}\u968E</small></span></button><span class="pact"><button data-pa="dup" data-id="${p.id}">\u8907\u88FD</button><button data-pa="ren" data-id="${p.id}">\u540D\u524D</button><button data-pa="del" data-id="${p.id}" class="ng">\u524A\u9664</button></span></div>`).join("")}</div>
    ${all.length > 1 ? `<button class="btn" id="cmpBtn" style="margin-top:8px">\u{1F4CA} \u6848\u3092\u6BD4\u3079\u308B</button>` : ""}
    <h5 style="margin:18px 4px 8px;font-size:13px">\u65B0\u3057\u3044\u6848\u3092\u8FFD\u52A0</h5>
    <div class="list">
      <label class="li" style="display:flex;align-items:center;gap:12px;padding:14px;cursor:pointer;border-bottom:1px solid #f0eff5"><input type="file" accept="image/*" capture="environment" class="hidden" data-rd><span class="lic y">\u{1F4F7}</span><span><b>\u9593\u53D6\u308A\u56F3\u3092\u64AE\u308B</b><small>\u7D19\u306E\u56F3\u9762\u3092\u64AE\u5F71\u3002AI\u304C\u90E8\u5C4B\u30FB\u7A93\u30FB\u30C9\u30A2\u3092\u8AAD\u307F\u53D6\u308A\u307E\u3059</small></span><span class="chev">\u203A</span></label>
      <label class="li" style="display:flex;align-items:center;gap:12px;padding:14px;cursor:pointer;border-bottom:1px solid #f0eff5"><input type="file" accept="image/*" multiple class="hidden" data-rd><span class="lic">\u{1F5BC}</span><span><b>\u5199\u771F\u304B\u3089\u9078\u3076</b><small>\u30CF\u30A6\u30B9\u30E1\u30FC\u30AB\u30FC\u306E\u56F3\u9762\u3084Instagram\u306E\u30B9\u30AF\u30EA\u30FC\u30F3\u30B7\u30E7\u30C3\u30C8\u306A\u3069</small></span><span class="chev">\u203A</span></label>
      <label class="li" style="display:flex;align-items:center;gap:12px;padding:14px;cursor:pointer;border-bottom:1px solid #f0eff5"><input type="file" accept="application/pdf,image/*" multiple class="hidden" data-rd><span class="lic">\u{1F4C4}</span><span><b>\u30D5\u30A1\u30A4\u30EB\u304B\u3089\u9078\u3076</b><small>PDF \u3084\u753B\u50CF\u30D5\u30A1\u30A4\u30EB</small></span><span class="chev">\u203A</span></label>
      <button class="li" data-new="ai"><span class="lic">\u2728</span><span><b>\u8981\u671B\u304B\u3089AI\u3067\u3064\u304F\u308B</b><small>\u5BB6\u65CF\u69CB\u6210\u3084\u5E83\u3055\u3092\u66F8\u304F\u3068\u3001\u6577\u5730\u306B\u5408\u3046\u6848\u3092\u4F5C\u308A\u307E\u3059</small></span><span class="chev">\u203A</span></button>
      <button class="li" data-new="empty"><span class="lic">\uFF0B</span><span><b>\u7A7A\u306E\u6848</b><small>\u540C\u3058\u571F\u5730\u3067\u3001\u90E8\u5C4B\u3092\u81EA\u5206\u3067\u7F6E\u3044\u3066\u3044\u304F</small></span><span class="chev">\u203A</span></button>
      <button class="li" data-new="sample"><span class="lic">\u{1F4D0}</span><span><b>\u30B5\u30F3\u30D7\u30EB\u304B\u3089</b><small>4LDK \u7DCF\u4E8C\u968E\u306E\u30B5\u30F3\u30D7\u30EB\u3092\u5143\u306B\u3059\u308B</small></span><span class="chev">\u203A</span></button>
    </div>
  </div></div>`;
    document.body.appendChild(m);
    const close = () => m.remove();
    $("[data-x]", m).onclick = close;
    m.addEventListener("click", (e) => {
      if (e.target === m) close();
    });
    $$("[data-pid]", m).forEach((b) => b.onclick = () => {
      close();
      setPlan(b.dataset.pid);
      setView(lastMode);
    });
    $$("[data-rd]", m).forEach((inp) => inp.onchange = async (e) => {
      const files = [...e.target.files];
      if (!files.length) return;
      close();
      busy("\u753B\u50CF\u3092\u6E96\u5099\u4E2D\u2026");
      try {
        AI.read = await prepFiles(files, (t) => busyMsg(t));
      } catch (err) {
        unbusy();
        toast(err.message, "ng");
        return;
      }
      unbusy();
      if (!session) {
        toast("AI\u3067\u8AAD\u307F\u53D6\u308B\u306B\u306F\u30ED\u30B0\u30A4\u30F3\u304C\u5FC5\u8981\u3067\u3059\u3002\u4E0B\u7D75\u3068\u3057\u3066\u6577\u304F\u3053\u3068\u3082\u3067\u304D\u307E\u3059", "ng");
        setView("ai");
        return;
      }
      doRead();
    });
    $$("[data-new]", m).forEach((b) => b.onclick = () => {
      close();
      const k = b.dataset.new;
      if (k === "ai") {
        setView("ai");
        setTimeout(() => {
          var _a;
          return (_a = $("#genNote")) == null ? void 0 : _a.scrollIntoView({ behavior: "smooth", block: "center" });
        }, 80);
      }
      if (k === "empty") {
        const p = emptyPlan(P.site);
        p.name = `\u65B0\u3057\u3044\u6848 ${DB.plans.length + 1}`;
        DB.plans.push(p);
        setPlan(p.id);
        markDirty(p.id);
        setView("plan");
      }
      if (k === "sample") {
        const p = samplePlan();
        p.site = JSON.parse(JSON.stringify(P.site));
        DB.plans.push(p);
        setPlan(p.id);
        markDirty(p.id);
        setView("plan");
      }
    });
    $$("[data-pa]", m).forEach((b) => b.onclick = () => {
      close();
      planAction(b.dataset.pa, b.dataset.id, true);
    });
    if ($("#cmpBtn", m)) $("#cmpBtn", m).onclick = () => {
      close();
      comparePlans();
    };
  }
  function comparePlans() {
    const all = DB.plans.slice().sort((a, b) => (b.updated || 0) - (a.updated || 0));
    const rows = all.map((p) => {
      var _a;
      const x = stats(p), L = limitState(x);
      const pr = +((_a = (p.site.makers || []).find((m2) => +m2.price)) == null ? void 0 : _a.price) || +p.site.tsubo || 0;
      const lc = landCosts(p.site);
      const body = x.tsubo * pr * (1 + (+p.site.extraPct || 0) / 100);
      return `<tr><td>${p.id === P.id ? "\u25CF " : ""}${esc(p.name)}</td><td>${p.floors.length}</td><td>${fmt(x.total, 1)}</td><td>${fmt(x.tsubo, 1)}</td><td style="color:${L.ngB ? "var(--ng)" : ""}">${fmt(x.kr)}%</td><td style="color:${L.ngY ? "var(--ng)" : ""}">${fmt(x.yr)}%</td><td>${pr ? fmt(body, 0) + "\u4E07" : "\u2014"}</td><td>${lc.sum ? fmt(lc.sum + body, 0) + "\u4E07" : "\u2014"}</td><td>${runChecks(p).filter((c) => c.lv === "ng" || c.lv === "warn").length}</td></tr>`;
    }).join("");
    modal("\u6848\u3092\u6BD4\u3079\u308B", `<div style="overflow-x:auto"><table class="t"><tr><th>\u6848</th><th>\u968E</th><th>\u5EF6\u5E8A\u33A1</th><th>\u576A</th><th>\u5EFA\u853D\u7387</th><th>\u5BB9\u7A4D\u7387</th><th>\u5EFA\u7269</th><th>\u571F\u5730\u8FBC\u307F</th><th>\u8981\u78BA\u8A8D</th></tr>${rows}</table></div><p class="hint">\u5EFA\u7269\u306F\u576A\u5358\u4FA1\xD7\u5EF6\u5E8A\u306B\u4ED8\u5E2F\u5DE5\u4E8B\u30FB\u8AF8\u8CBB\u7528\u3092\u8DB3\u3057\u305F\u76EE\u5B89\u3067\u3059\u3002</p>`);
  }
  var LAND_OPT = {
    chimoku: ["", "\u5B85\u5730", "\u7530", "\u7551", "\u5C71\u6797", "\u96D1\u7A2E\u5730", "\u305D\u306E\u4ED6"],
    shape: ["", "\u6574\u5F62\u5730\uFF08\u56DB\u89D2\uFF09", "\u65D7\u7AFF\u5730", "\u4E0D\u6574\u5F62\u5730", "\u50BE\u659C\u5730\u30FB\u9AD8\u4F4E\u5DEE\u3042\u308A"],
    roadType: ["\u516C\u9053", "\u79C1\u9053", "42\u67612\u9805\u9053\u8DEF", "\u4F4D\u7F6E\u6307\u5B9A\u9053\u8DEF", "\u305D\u306E\u4ED6\u30FB\u4E0D\u660E"],
    fire: ["\u306A\u3057", "\u6CD522\u6761\u533A\u57DF", "\u6E96\u9632\u706B\u5730\u57DF", "\u9632\u706B\u5730\u57DF"],
    koudo: ["\u306A\u3057", "\u7B2C1\u7A2E\u9AD8\u5EA6\u5730\u533A", "\u7B2C2\u7A2E\u9AD8\u5EA6\u5730\u533A", "\u7B2C3\u7A2E\u9AD8\u5EA6\u5730\u533A", "\u305D\u306E\u4ED6"],
    water: ["", "\u5F15\u8FBC\u6E08", "\u524D\u9762\u9053\u8DEF\u307E\u3067\uFF08\u5F15\u8FBC\u5DE5\u4E8B\u304C\u5FC5\u8981\uFF09", "\u306A\u3057\u30FB\u4E0D\u660E"],
    sewer: ["", "\u516C\u5171\u4E0B\u6C34", "\u6D44\u5316\u69FD", "\u4E0D\u660E"],
    gas: ["", "\u90FD\u5E02\u30AC\u30B9", "\u30D7\u30ED\u30D1\u30F3", "\u30AA\u30FC\u30EB\u96FB\u5316\u306B\u3059\u308B", "\u4E0D\u660E"],
    ground: ["", "\u826F\u3044", "\u666E\u901A", "\u5F31\u3044\uFF08\u6539\u826F\u304C\u5FC5\u8981\u305D\u3046\uFF09", "\u4E0D\u660E\uFF08\u8ABF\u67FB\u524D\uFF09"]
  };
  var LOW_ZONES = ["\u7B2C\u4E00\u7A2E\u4F4E\u5C64\u4F4F\u5C45\u5C02\u7528\u5730\u57DF", "\u7B2C\u4E8C\u7A2E\u4F4E\u5C64\u4F4F\u5C45\u5C02\u7528\u5730\u57DF", "\u7530\u5712\u4F4F\u5C45\u5730\u57DF"];
  var MID_ZONES = ["\u7B2C\u4E00\u7A2E\u4E2D\u9AD8\u5C64\u4F4F\u5C45\u5C02\u7528\u5730\u57DF", "\u7B2C\u4E8C\u7A2E\u4E2D\u9AD8\u5C64\u4F4F\u5C45\u5C02\u7528\u5730\u57DF"];
  function roadSetback(st) {
    return st.roadType === "42\u67612\u9805\u9053\u8DEF" && +st.road > 0 && +st.road < 4 ? (4 - +st.road) / 2 : 0;
  }
  function landCosts(st) {
    const price = +st.price || 0;
    const fee = price * ((+st.landFeePct || 0) / 100);
    const ground = +st.groundCost || 0, infra = +st.infraCost || 0, ext = +st.extCost || 0;
    return { price, fee, ground, infra, ext, sum: price + fee + ground + infra + ext };
  }
  var eaveH = (fi) => BASE + fi * FH + SLAB + CEIL + 0.25;
  function heightChecks(p, s, add) {
    var _a;
    const st = p.site;
    const used = p.floors.map((f) => f.rooms.filter((r) => isBuild(r) && !isOut(r)));
    let top = used.length - 1;
    while (top > 0 && !used[top].length) top--;
    if (!((_a = used[top]) == null ? void 0 : _a.length)) return;
    const nF = top + 1, H = eaveH(top), Hr = H + 1.6;
    const zone = st.zone || "";
    const absH = +st.absH || (LOW_ZONES.includes(zone) ? 10 : 0);
    if (absH) {
      if (H > absH) add("ng", `\u5EFA\u7269\u306E\u9AD8\u3055\u304C\u5236\u9650\u3092\u8D85\u3048\u305D\u3046\uFF08\u8ED2 \u7D04${fmt(H, 1)}m / \u4E0A\u9650 ${absH}m\uFF09`, `${zone || "\u3053\u306E\u5730\u57DF"}\u306F\u9AD8\u3055${absH}m\u307E\u3067\u3002${nF}\u968E\u5EFA\u3066\u306A\u3089\u968E\u9AD8\u3092\u4E0B\u3052\u308B\u304B\u3001\u968E\u6570\u3092\u6E1B\u3089\u3059\u5FC5\u8981\u304C\u3042\u308A\u307E\u3059\u3002`);
      else if (Hr > absH) add("warn", `\u5C4B\u6839\u3092\u542B\u3081\u308B\u3068\u9AD8\u3055\u5236\u9650\u3092\u8D85\u3048\u308B\u304B\u3082\uFF08\u7D04${fmt(Hr, 1)}m / \u4E0A\u9650 ${absH}m\uFF09`, "\u52FE\u914D\u306E\u7DE9\u3044\u5C4B\u6839\u3084\u7247\u6D41\u308C\u5C4B\u6839\u306B\u3059\u308B\u3068\u53CE\u307E\u308B\u3053\u3068\u304C\u3042\u308A\u307E\u3059\u3002\u5C4B\u6839\u306E\u5F62\u3092\u62C5\u5F53\u8005\u3068\u76F8\u8AC7\u3057\u3066\u304F\u3060\u3055\u3044\u3002");
      else add("ok", `\u9AD8\u3055 \u7D04${fmt(Hr, 1)}m\uFF08\u4E0A\u9650 ${absH}m\uFF09`, "\u5C4B\u6839\u306E\u9802\u4E0A\u307E\u3067\u5165\u308C\u305F\u304A\u304A\u3088\u305D\u306E\u9AD8\u3055\u3067\u3059\u3002");
    }
    const [sx, sy] = southVec(st.roadDir);
    const nx = -sx, ny = -sy;
    const distN = (x, y) => {
      if (ny < -0.5) return y;
      if (ny > 0.5) return st.d - y + (+st.road || 0);
      if (nx > 0.5) return st.w - x;
      return x;
    };
    const rules = [];
    if (LOW_ZONES.includes(zone)) rules.push({ n: "\u5317\u5074\u659C\u7DDA", f: (d) => 5 + 1.25 * d });
    if (MID_ZONES.includes(zone)) rules.push({ n: "\u5317\u5074\u659C\u7DDA", f: (d) => 10 + 1.25 * d });
    if (st.koudo === "\u7B2C1\u7A2E\u9AD8\u5EA6\u5730\u533A") rules.push({ n: "\u7B2C1\u7A2E\u9AD8\u5EA6\u5730\u533A", f: (d) => 5 + 0.6 * d });
    if (st.koudo === "\u7B2C2\u7A2E\u9AD8\u5EA6\u5730\u533A") rules.push({ n: "\u7B2C2\u7A2E\u9AD8\u5EA6\u5730\u533A", f: (d) => d <= 8 ? 5 + 1.25 * d : 15 + 0.6 * (d - 8) });
    if (st.koudo === "\u7B2C3\u7A2E\u9AD8\u5EA6\u5730\u533A") rules.push({ n: "\u7B2C3\u7A2E\u9AD8\u5EA6\u5730\u533A", f: (d) => d <= 8 ? 10 + 1.25 * d : 20 + 0.6 * (d - 8) });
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
      if (w.over > 0) add("ng", `${rule.n}\u306B\u304B\u304B\u308A\u305D\u3046\uFF1A${w.fi + 1}F\u300C${w.r.name}\u300D\u306E\u5317\u5074`, `\u5317\u306E\u5883\u754C\u304B\u3089${fmt(w.d, 2)}m\u306E\u6240\u306F\u9AD8\u3055${fmt(w.lim, 1)}m\u307E\u3067\u3002\u5916\u58C1\u306E\u9AD8\u3055\u306F\u7D04${fmt(w.h, 1)}m\u3067\u3001${fmt(w.over, 2)}m\u8D85\u3048\u3066\u3044\u307E\u3059\u3002\u5317\u5074\u3092${fmt(w.over / (rule.n === "\u7B2C1\u7A2E\u9AD8\u5EA6\u5730\u533A" ? 0.6 : 1.25), 2)}m\u307B\u3069\u4E0B\u3052\u308B\u304B\u3001\u5317\u5074\u306E\u5C4B\u6839\u3092\u659C\u3081\u306B\u524A\u308B\uFF08\u7247\u6D41\u308C\u30FB\u5C4B\u6839\u52FE\u914D\uFF09\u306A\u3069\u304C\u5FC5\u8981\u3067\u3059\u3002`, go);
      else if (w.over > -0.6) add("warn", `${rule.n}\u306B\u8FD1\u3044\uFF1A${w.fi + 1}F\u300C${w.r.name}\u300D\u306E\u5317\u5074`, `\u5916\u58C1 \u7D04${fmt(w.h, 1)}m / \u4E0A\u9650 ${fmt(w.lim, 1)}m\u3002\u5C4B\u6839\u306E\u5F62\u306B\u3088\u3063\u3066\u306F\u5F53\u305F\u308B\u306E\u3067\u3001\u62C5\u5F53\u8005\u306B\u659C\u7DDA\u306E\u56F3\u3092\u51FA\u3057\u3066\u3082\u3089\u3044\u307E\u3057\u3087\u3046\u3002`, go);
      else add("ok", `${rule.n}\u306F\u5927\u4E08\u592B\u305D\u3046`, `\u3044\u3061\u3070\u3093\u53B3\u3057\u3044\u6240\u3067\u3082 ${fmt(-w.over, 1)}m \u306E\u4F59\u88D5\u304C\u3042\u308A\u307E\u3059\uFF08\u5C4B\u6839\u306E\u5F62\u306F\u542B\u307E\u306A\u3044\u304A\u304A\u3088\u305D\u306E\u8A08\u7B97\uFF09\u3002`);
    }
    const rd = +st.road || 0;
    if (rd > 0) {
      const coef = +st.coef === 0.6 ? 1.5 : 1.25;
      let worst = null;
      used.forEach((rooms, fi) => {
        const h = eaveH(fi);
        for (const r of rooms) {
          const back = Math.max(0, st.d - (r.y + r.h) - roadSetback(st));
          const lim = coef * (Math.max(rd, roadSetback(st) ? 4 : rd) + back * 2);
          const over = h - lim;
          if (!worst || over > worst.over) worst = { over, fi, back, lim, h, r };
        }
      });
      if (worst && worst.over > 0) add("ng", `\u9053\u8DEF\u659C\u7DDA\u306B\u304B\u304B\u308A\u305D\u3046\uFF1A${worst.fi + 1}F\u300C${worst.r.name}\u300D`, `\u9053\u8DEF\u304B\u3089${fmt(worst.back, 2)}m\u4E0B\u304C\u3063\u305F\u6240\u306E\u4E0A\u9650\u306F\u7D04${fmt(worst.lim, 1)}m\u3001\u5916\u58C1\u306F\u7D04${fmt(worst.h, 1)}m\u3002\u4E0A\u306E\u968E\u3092\u9053\u8DEF\u304B\u3089\u96E2\u3059\u3068\u7DE9\u548C\u3055\u308C\u307E\u3059\u3002`, { fi: worst.fi, t: "room", id: worst.r.id });
    }
    if (nF >= 3) {
      add("info", "3\u968E\u5EFA\u3066\u306F\u69CB\u9020\u8A08\u7B97\u304C\u5FC5\u8981", "\u6728\u90203\u968E\u5EFA\u3066\u306F\u300C\u8A31\u5BB9\u5FDC\u529B\u5EA6\u8A08\u7B97\u300D\u304C\u5FC5\u9808\u3067\u3001\u8A2D\u8A08\u8CBB\u30FB\u69CB\u9020\u6750\u304C\u5897\u3048\u307E\u3059\u3002\u968E\u6BB5\u30FB\u30DB\u30FC\u30EB\u3067\u5E8A\u9762\u7A4D\u3082\u53D6\u3089\u308C\u308B\u306E\u3067\u3001\u540C\u3058\u5EF6\u5E8A\u3067\u30822\u968E\u5EFA\u3066\u3088\u308A\u5272\u9AD8\u306B\u306A\u308A\u304C\u3061\u3067\u3059\u3002");
      if (st.fire === "\u9632\u706B\u5730\u57DF") add("ng", "\u9632\u706B\u5730\u57DF\u30673\u968E\u5EFA\u3066", "\u9632\u706B\u5730\u57DF\u30673\u968E\u5EFA\u3066\uFF08\u307E\u305F\u306F100\u33A1\u8D85\uFF09\u306F\u8010\u706B\u5EFA\u7BC9\u7269\u304C\u5FC5\u8981\u3067\u3059\u3002\u6728\u9020\u3067\u3082\u53EF\u80FD\u3067\u3059\u304C\u30B3\u30B9\u30C8\u304C\u5927\u304D\u304F\u4E0A\u304C\u308A\u307E\u3059\u3002");
      else if (st.fire === "\u6E96\u9632\u706B\u5730\u57DF") add("warn", "\u6E96\u9632\u706B\u5730\u57DF\u30673\u968E\u5EFA\u3066", "\u6E96\u8010\u706B\u5EFA\u7BC9\u7269\u306A\u3069\u306E\u57FA\u6E96\u3092\u6E80\u305F\u3059\u5FC5\u8981\u304C\u3042\u308A\u3001\u7A93\uFF08\u9632\u706B\u30B5\u30C3\u30B7\uFF09\u30FB\u5916\u58C1\u30FB\u8ED2\u88CF\u306E\u8CBB\u7528\u304C\u4E0A\u304C\u308A\u307E\u3059\u3002");
    }
    if (st.fire === "\u9632\u706B\u5730\u57DF" && nF < 3) add("warn", "\u9632\u706B\u5730\u57DF", "\u5EF6\u5E8A100\u33A1\u3092\u8D85\u3048\u308B\u3068\u8010\u706B\u5EFA\u7BC9\u7269\u304C\u5FC5\u8981\u3067\u3059\u3002100\u33A1\u4EE5\u4E0B\u3067\u3082\u6E96\u8010\u706B\u306E\u57FA\u6E96\u304C\u304B\u304B\u308A\u307E\u3059\u3002");
    if (st.fire === "\u6E96\u9632\u706B\u5730\u57DF" && nF < 3) add("info", "\u6E96\u9632\u706B\u5730\u57DF", "\u9053\u8DEF\u3084\u96A3\u5730\u306B\u8FD1\u3044\u7A93\u306F\u9632\u706B\u30B5\u30C3\u30B7\uFF08\u7DB2\u5165\u308A\u30AC\u30E9\u30B9\u306A\u3069\uFF09\u304C\u5FC5\u8981\u3067\u30011\u304B\u6240\u3042\u305F\u308A\u6570\u4E07\u301C\u5341\u6570\u4E07\u5186\u4E0A\u304C\u308A\u307E\u3059\u3002");
  }
  function landChecks(p, s, add) {
    const st = p.site;
    for (const x of s.reliefs) {
      if (x.a > x.lim + 1e-6) add("info", `${x.t}\u304C\u7DE9\u548C\u306E\u4E0A\u9650\u3092\u8D85\u3048\u3066\u3044\u307E\u3059`, `${x.t}\u306F\u5EF6\u5E8A\u306E${x.t === "\u5B85\u914D\u30DC\u30C3\u30AF\u30B9" ? "1/100" : "1/50"}\uFF08${fmt(x.lim, 2)}\u33A1\uFF09\u307E\u3067\u5BB9\u7A4D\u7387\u306B\u6570\u3048\u307E\u305B\u3093\u3002\u8D85\u3048\u305F${fmt(x.a - x.lim, 2)}\u33A1\u306F\u6570\u3048\u307E\u3059\u3002`);
      else add("ok", `${x.t} ${fmt(x.a, 2)}\u33A1\u3092\u5BB9\u7A4D\u7387\u304B\u3089\u9664\u5916`, x.t === "\u5099\u84C4\u5009\u5EAB" ? "\u300C\u5C02\u3089\u9632\u707D\u306E\u305F\u3081\u306E\u5099\u84C4\u5009\u5EAB\u300D\u3067\u3042\u308B\u5FC5\u8981\u304C\u3042\u308A\u307E\u3059\u3002\u666E\u6BB5\u4F7F\u3044\u306E\u53CE\u7D0D\u3068\u517C\u306D\u308B\u3068\u8A8D\u3081\u3089\u308C\u306A\u3044\u3053\u3068\u304C\u3042\u308B\u306E\u3067\u3001\u78BA\u8A8D\u7533\u8ACB\u306E\u524D\u306B\u62C5\u5F53\u8005\u306B\u78BA\u8A8D\u3057\u3066\u304F\u3060\u3055\u3044\u3002" : "\u8A2D\u5099\u3092\u7F6E\u304F\u305F\u3081\u306E\u90E8\u5206\u3060\u3051\u304C\u5BFE\u8C61\u3067\u3059\u3002");
    }
    p.floors.forEach((f, fi) => {
      const lofts = f.rooms.filter((r) => r.type === "\u5C0F\u5C4B\u88CF\u53CE\u7D0D");
      if (!lofts.length) return;
      const la = lofts.reduce((a, r) => a + r.w * r.h, 0), base = s.fa[fi] || 0;
      if (base && la >= base / 2) add("warn", `${fi + 1}F \u5C0F\u5C4B\u88CF\u53CE\u7D0D\u304C ${fmt(la, 2)}\u33A1\uFF08\u76F4\u4E0B\u306E\u968E\u306E1/2\u4EE5\u4E0A\uFF09`, `\u5E8A\u9762\u7A4D\u306B\u6570\u3048\u306A\u3044\u305F\u3081\u306B\u306F\u3001\u76F4\u4E0B\u306E\u968E\u306E\u5E8A\u9762\u7A4D\u306E1/2\u672A\u6E80\uFF08${fmt(base / 2, 2)}\u33A1\u672A\u6E80\uFF09\u3001\u5929\u4E95\u9AD8\u30551.4m\u4EE5\u4E0B\u306A\u3069\u306E\u6761\u4EF6\u304C\u3042\u308A\u307E\u3059\u3002\u81EA\u6CBB\u4F53\u306B\u3088\u3063\u3066\u57FA\u6E96\u304C\u9055\u3046\u306E\u3067\u78BA\u8A8D\u3057\u3066\u304F\u3060\u3055\u3044\u3002`);
      else add("ok", `${fi + 1}F \u5C0F\u5C4B\u88CF\u53CE\u7D0D ${fmt(la, 2)}\u33A1\u306F\u5EF6\u5E8A\u306B\u6570\u3048\u3066\u3044\u307E\u305B\u3093`, "\u5929\u4E95\u9AD8\u30551.4m\u4EE5\u4E0B\u30FB\u76F4\u4E0B\u306E\u968E\u306E1/2\u672A\u6E80\u304C\u76EE\u5B89\u3067\u3059\u3002\u56FA\u5B9A\u968E\u6BB5\u306B\u3067\u304D\u308B\u304B\u306F\u81EA\u6CBB\u4F53\u306B\u3088\u3063\u3066\u9055\u3044\u307E\u3059\u3002");
    });
    if (st.corner && !(+st.cornerCut > 0)) add("info", "\u89D2\u5730\u306E\u9685\u5207\u308A", "\u89D2\u5730\u3067\u306F\u3001\u9053\u8DEF\u306E\u89D2\u3092\u4E09\u89D2\u5F62\u306B\u7A7A\u3051\u308B\u300C\u9685\u5207\u308A\u300D\u304C\u6761\u4F8B\u3067\u6C42\u3081\u3089\u308C\u308B\u3053\u3068\u304C\u3042\u308A\u307E\u3059\u3002\u9685\u5207\u308A\u306E\u90E8\u5206\u3092\u6577\u5730\u9762\u7A4D\u306B\u542B\u3081\u308B\u304B\u3069\u3046\u304B\u3082\u81EA\u6CBB\u4F53\u306B\u3088\u3063\u3066\u9055\u3044\u307E\u3059\u3002\u308F\u304B\u3063\u305F\u3089\u300C\u571F\u5730\u300D\u30BF\u30D6\u306B\u5165\u308C\u3066\u304F\u3060\u3055\u3044\u3002");
    const sb2 = roadSetback(st);
    if (sb2) add("warn", `2\u9805\u9053\u8DEF\u306E\u30BB\u30C3\u30C8\u30D0\u30C3\u30AF ${fmt(sb2, 2)}m`, `\u9053\u8DEF\u306E\u4E2D\u5FC3\u304B\u30892m\u307E\u3067\u4E0B\u304C\u308B\u5FC5\u8981\u304C\u3042\u308A\u3001\u6577\u5730\u306E\u3046\u3061\u7D04${fmt(sb2 * st.w, 2)}\u33A1\u304C\u4F7F\u3048\u307E\u305B\u3093\uFF08\u5EFA\u853D\u7387\u30FB\u5BB9\u7A4D\u7387\u306E\u8A08\u7B97\u304B\u3089\u3082\u5F15\u3044\u3066\u3044\u307E\u3059\uFF09\u3002`);
    if (st.frontage !== "" && st.frontage != null && +st.frontage < 2) add("ng", `\u63A5\u9053\u304C ${st.frontage}m\uFF082m\u672A\u6E80\uFF09`, "\u5EFA\u7BC9\u57FA\u6E96\u6CD5\u3067\u306F\u9053\u8DEF\u306B2m\u4EE5\u4E0A\u63A5\u3057\u3066\u3044\u306A\u3044\u3068\u5BB6\u3092\u5EFA\u3066\u3089\u308C\u307E\u305B\u3093\uFF08\u518D\u5EFA\u7BC9\u4E0D\u53EF\uFF09\u3002\u5FC5\u305A\u78BA\u8A8D\u3057\u3066\u304F\u3060\u3055\u3044\u3002");
    if (st.roadType === "\u79C1\u9053") add("info", "\u524D\u9762\u9053\u8DEF\u304C\u79C1\u9053", "\u6C34\u9053\u30FB\u30AC\u30B9\u306E\u5F15\u8FBC\u307F\u5DE5\u4E8B\u306B\u3001\u79C1\u9053\u306E\u6301\u3061\u4E3B\u306E\u627F\u8AFE\uFF08\u6398\u524A\u627F\u8AFE\uFF09\u304C\u5FC5\u8981\u306A\u3053\u3068\u304C\u3042\u308A\u307E\u3059\u3002\u6301\u5206\u304C\u3042\u308B\u304B\u3082\u78BA\u8A8D\u3057\u307E\u3057\u3087\u3046\u3002");
    if (Math.abs(+st.diff || 0) >= 0.5) add("warn", `\u9053\u8DEF\u3068\u306E\u9AD8\u4F4E\u5DEE ${fmt(+st.diff, 2)}m`, "\u968E\u6BB5\u30FB\u30B9\u30ED\u30FC\u30D7\u30FB\u64C1\u58C1\u30FB\u571F\u7559\u3081\u306E\u8CBB\u7528\u304C\u304B\u304B\u308A\u307E\u3059\uFF08\u6570\u5341\u4E07\u301C\u6570\u767E\u4E07\u5186\uFF09\u3002\u8ECA\u5EAB\u306E\u4F5C\u308A\u65B9\u306B\u3082\u5F71\u97FF\u3057\u307E\u3059\u3002");
    if (/弱い/.test(st.ground || "")) add("warn", "\u5730\u76E4\u304C\u5F31\u305D\u3046", `\u5730\u76E4\u6539\u826F\u306F 50\u301C200\u4E07\u5186\u307B\u3069\u304B\u304B\u308B\u3053\u3068\u304C\u3042\u308A\u307E\u3059\u3002${+st.groundCost ? `\u3044\u307E\u306F ${st.groundCost}\u4E07\u5186 \u3067\u898B\u8FBC\u3093\u3067\u3044\u307E\u3059\u3002` : "\u300C\u571F\u5730\u306E\u60C5\u5831\u300D\u3067\u898B\u8FBC\u307F\u984D\u3092\u5165\u308C\u3066\u304A\u304F\u3068\u7DCF\u984D\u306B\u5165\u308A\u307E\u3059\u3002"}`);
    if (/引込工事/.test(st.water || "")) add("info", "\u6C34\u9053\u306E\u5F15\u8FBC\u307F\u304C\u5FC5\u8981", `\u524D\u9762\u9053\u8DEF\u304B\u3089\u6577\u5730\u3078\u306E\u5F15\u8FBC\u307F\u306F 50\u301C100\u4E07\u5186\u307B\u3069\u304C\u76EE\u5B89\u3067\u3059\u3002${+st.infraCost ? "" : "\u898B\u8FBC\u307F\u984D\u3092\u5165\u308C\u3066\u304A\u304D\u307E\u3057\u3087\u3046\u3002"}`);
    if (st.sewer === "\u6D44\u5316\u69FD") add("info", "\u4E0B\u6C34\u304C\u6D44\u5316\u69FD", "\u6D44\u5316\u69FD\u306E\u8A2D\u7F6E\uFF08\u7D0480\u301C120\u4E07\u5186\uFF09\u3068\u3001\u6BCE\u5E74\u306E\u70B9\u691C\u30FB\u6E05\u6383\u8CBB\u304C\u304B\u304B\u308A\u307E\u3059\u3002");
    if (st.chimoku && !/宅地/.test(st.chimoku)) add("warn", `\u5730\u76EE\u304C\u300C${st.chimoku}\u300D`, "\u5B85\u5730\u4EE5\u5916\u306F\u5730\u76EE\u5909\u66F4\u3084\u3001\u8FB2\u5730\u306A\u3089\u8FB2\u5730\u8EE2\u7528\u306E\u624B\u7D9A\u304D\u304C\u5FC5\u8981\u306A\u3053\u3068\u304C\u3042\u308A\u307E\u3059\u3002");
    if (/旗竿/.test(st.shape || "")) add("info", "\u65D7\u7AFF\u5730", "\u7AFF\u306E\u90E8\u5206\uFF08\u901A\u8DEF\uFF09\u306F\u8ECA\u306E\u51FA\u3057\u5165\u308C\u30FB\u5DE5\u4E8B\u8ECA\u4E21\u306E\u5927\u304D\u3055\u306B\u6CE8\u610F\u3002\u65E5\u5F53\u305F\u308A\u306F\u5468\u308A\u306E\u5EFA\u7269\u3057\u3060\u3044\u306A\u306E\u3067\u3001\u6642\u9593\u3092\u5909\u3048\u3066\u73FE\u5730\u3092\u898B\u3066\u304A\u304D\u307E\u3057\u3087\u3046\u3002");
    if (st.hazard) add("info", "\u30CF\u30B6\u30FC\u30C9\u60C5\u5831", st.hazard);
  }
  function openLand() {
    setView("land");
  }
  function renderLand() {
    var _a, _b;
    const st = P.site;
    st.photos || (st.photos = []);
    const sel2 = (k) => `<select data-l="${k}">${LAND_OPT[k].map((v) => {
      var _a2;
      return `<option ${v === ((_a2 = st[k]) != null ? _a2 : "") ? "selected" : ""} value="${esc(v)}">${v || "\u2014"}</option>`;
    }).join("")}</select>`;
    const num = (k, lab, ph = "", step = "0.01") => {
      var _a2;
      return `<div><label>${lab}</label><input type="number" inputmode="decimal" step="${step}" data-l="${k}" value="${(_a2 = st[k]) != null ? _a2 : ""}" placeholder="${ph}"></div>`;
    };
    const txt = (k, lab, ph = "") => {
      var _a2;
      return `<div><label>${lab}</label><input data-l="${k}" value="${esc((_a2 = st[k]) != null ? _a2 : "")}" placeholder="${ph}"></div>`;
    };
    const ai = st.landAI;
    const m = $("#land");
    m.innerHTML = `
    <div class="land">
    <div class="pagehd"><h2>\u571F\u5730${st.landName ? `\u300C${esc(st.landName)}\u300D` : ""}</h2><span class="sub">\u300C${esc(P.name)}\u300D\u306E\u571F\u5730</span></div>
    <div class="ai-row">
      <label class="btn pri"><input type="file" accept="image/*" capture="environment" class="hidden" data-lr>\u{1F4F7} \u8CC7\u6599\u3092\u64AE\u3063\u3066\u8AAD\u3080</label>
      <label class="btn"><input type="file" accept="image/*,application/pdf" multiple class="hidden" data-lr>\u{1F4C4} \u8CC7\u6599\u30D5\u30A1\u30A4\u30EB</label>
      <button class="btn" id="lAsk">\u{1F916} \u6CE8\u610F\u70B9\u3092\u805E\u304F</button>
    </div>
    <p class="hint">\u8CA9\u58F2\u56F3\u9762\u30FB\u91CD\u8981\u4E8B\u9805\u8AAC\u660E\u66F8\u30FB\u6E2C\u91CF\u56F3\u30FB\u516C\u56F3\u306A\u3069\u3092\u64AE\u308B\u3068\u3001AI\u304C\u6570\u5B57\u3092\u8AAD\u307F\u53D6\u3063\u3066\u4E0B\u306B\u5165\u308C\u307E\u3059\u3002</p>
    <div id="lCalc"></div>
    <div id="lAI">${ai ? landAIHtml(ai) : ""}</div>
    <div id="lCheck">${LC.html(st)}</div>
    <div class="form">
    <h4>\u57FA\u672C</h4>
    <div class="row2">${txt("landName", "\u540D\u524D\uFF08\u547C\u3073\u65B9\uFF09", "\u4F8B\uFF1A\u25CB\u25CB\u753A\u306E\u571F\u5730")}${num("price", "\u571F\u5730\u306E\u4FA1\u683C\uFF08\u4E07\u5186\uFF09", "\u4F8B\uFF1A2480", "1")}</div>
    <div class="row"><label>\u6240\u5728\u5730\u30FB\u4F4F\u6240</label><div style="display:flex;gap:6px"><input data-l="address" value="${esc((_a = st.address) != null ? _a : "")}" placeholder="\u4F8B\uFF1A\u6A2A\u6D5C\u5E02\u25CB\u25CB\u533A\u25CB\u25CB\u753A1-2" style="flex:1"><a class="btn" id="lMap" target="_blank" rel="noopener">\u5730\u56F3</a></div></div>
    <div class="row2"><div><label>\u5730\u76EE</label>${sel2("chimoku")}</div><div><label>\u571F\u5730\u306E\u5F62</label>${sel2("shape")}</div></div>
    <h4>\u5927\u304D\u3055</h4>
    <div class="row2">${num("w", "\u9593\u53E3\u30FB\u6A2A\uFF08m\uFF09")}${num("d", "\u5965\u884C\u30FB\u7E26\uFF08m\uFF09")}</div>
    <div class="row2">${num("area", "\u6577\u5730\u9762\u7A4D\uFF08\u767B\u8A18\u30FB\u5B9F\u6E2C \u33A1\uFF09", "\u7A7A\u6B04\u306A\u3089 \u9593\u53E3\xD7\u5965\u884C")}${num("diff", "\u9053\u8DEF\u3068\u306E\u9AD8\u4F4E\u5DEE\uFF08m\uFF09", "\u9AD8\u3044\uFF0B / \u4F4E\u3044\u2212", "0.1")}</div>
    <h4>\u9053\u8DEF</h4>
    <div class="row3">${num("road", "\u5E45\u54E1\uFF08m\uFF09", "", "0.1")}<div><label>\u65B9\u89D2</label><select data-l="roadDir">${["\u5357", "\u5317", "\u6771", "\u897F"].map((d) => `<option ${d === st.roadDir ? "selected" : ""}>${d}</option>`).join("")}</select></div>${num("frontage", "\u63A5\u9053\u306E\u9577\u3055\uFF08m\uFF09", "2m\u4EE5\u4E0A\u5FC5\u8981", "0.1")}</div>
    <div class="row2"><div><label>\u9053\u8DEF\u306E\u7A2E\u985E</label>${sel2("roadType")}</div><div><label>\u5BB9\u7A4D\u7387\u306E\u9053\u8DEF\u4FC2\u6570</label><select data-l="coef"><option value="0.4" ${+st.coef === 0.4 ? "selected" : ""}>4/10\uFF08\u4F4F\u5C45\u7CFB\uFF09</option><option value="0.6" ${+st.coef === 0.6 ? "selected" : ""}>6/10\uFF08\u305D\u306E\u4ED6\uFF09</option></select></div></div>
    <label class="cbx"><input type="checkbox" data-l="corner" ${st.corner ? "checked" : ""}> \u89D2\u5730\uFF08\u5EFA\u853D\u7387 +10% \u306E\u7DE9\u548C\u3042\u308A\uFF09</label>
    <div class="row2">${num("cornerCut", "\u9685\u5207\u308A\u306E\u9762\u7A4D\uFF08\u33A1\uFF09", "\u89D2\u5730\u3067\u6577\u5730\u304B\u3089\u9664\u304F\u5206", "0.01")}<div><label>\u9685\u5207\u308A\u306E\u6271\u3044</label><select data-l="cornerCutMode"><option value="out" ${st.cornerCutMode !== "in" ? "selected" : ""}>\u6577\u5730\u9762\u7A4D\u304B\u3089\u9664\u304F</option><option value="in" ${st.cornerCutMode === "in" ? "selected" : ""}>\u6577\u5730\u9762\u7A4D\u306B\u542B\u3081\u308B</option></select></div></div>
    <h4>\u6CD5\u5F8B\u306E\u6C7A\u307E\u308A</h4>
    <div class="row"><label>\u7528\u9014\u5730\u57DF\uFF08\u9078\u3076\u3068\u3088\u304F\u3042\u308B\u5024\u304C\u5165\u308A\u307E\u3059\uFF09</label><select data-l="zone">${Object.keys(ZONES).map((z) => `<option ${z === st.zone ? "selected" : ""}>${z}</option>`).join("")}</select></div>
    <div class="row3">${num("kenpei", "\u5EFA\u853D\u7387\uFF08%\uFF09", "", "1")}${num("youseki", "\u5BB9\u7A4D\u7387\uFF08%\uFF09", "", "1")}${num("setback", "\u5916\u58C1\u5F8C\u9000\uFF08m\uFF09", "", "0.1")}</div>
    <label class="cbx"><input type="checkbox" data-l="fireproof" ${st.fireproof ? "checked" : ""}> \u6E96\u8010\u706B\u5EFA\u7BC9\u7269\uFF08\u9632\u706B\u5730\u57DF\u306A\u3089\u8010\u706B\u5EFA\u7BC9\u7269\uFF09\u306B\u3059\u308B \u2192 \u6E96\u9632\u706B\u30FB\u9632\u706B\u5730\u57DF\u306A\u3089\u5EFA\u853D\u7387 +10%</label>
    <div class="row3"><div><label>\u9632\u706B</label>${sel2("fire")}</div><div><label>\u9AD8\u5EA6\u5730\u533A</label>${sel2("koudo")}</div>${num("absH", "\u7D76\u5BFE\u9AD8\u3055\uFF08m\uFF09", LOW_ZONES.includes(st.zone) ? "10" : "\u306A\u3057", "0.5")}</div>
    <h4>\u6C34\u9053\u30FB\u30AC\u30B9\u30FB\u5730\u76E4</h4>
    <div class="row3"><div><label>\u4E0A\u6C34\u9053</label>${sel2("water")}</div><div><label>\u4E0B\u6C34</label>${sel2("sewer")}</div><div><label>\u30AC\u30B9</label>${sel2("gas")}</div></div>
    <div class="row2"><div><label>\u5730\u76E4</label>${sel2("ground")}</div>${num("groundCost", "\u5730\u76E4\u6539\u826F\u306E\u898B\u8FBC\u307F\uFF08\u4E07\u5186\uFF09", "\u4F8B\uFF1A100", "1")}</div>
    <h4>\u571F\u5730\u307E\u308F\u308A\u306E\u8CBB\u7528</h4>
    <div class="row3">${num("landFeePct", "\u4EF2\u4ECB\u30FB\u767B\u8A18\u306A\u3069\uFF08\u571F\u5730\u4FA1\u683C\u306E%\uFF09", "\u4F8B\uFF1A6", "0.5")}${num("infraCost", "\u5F15\u8FBC\u307F\u30FB\u89E3\u4F53\u306A\u3069\uFF08\u4E07\u5186\uFF09", "", "1")}${num("extCost", "\u5916\u69CB\uFF08\u4E07\u5186\uFF09", "\u4F8B\uFF1A200", "1")}</div>
    <h4>\u307E\u308F\u308A\u306E\u69D8\u5B50\u30FB\u30E1\u30E2</h4>
    <div class="row2">${txt("nbN", "\u5317\u5074\u306E\u3068\u306A\u308A", "\u4F8B\uFF1A2\u968E\u5EFA\u3066\u306E\u5BB6")}${txt("nbE", "\u6771\u5074")}</div>
    <div class="row2">${txt("nbW", "\u897F\u5074")}${txt("hazard", "\u30CF\u30B6\u30FC\u30C9\uFF08\u6D78\u6C34\u30FB\u571F\u7802\uFF09", "\u4F8B\uFF1A\u6D78\u6C340.5m\u672A\u6E80")}</div>
    <div class="row"><label>\u30E1\u30E2\uFF08\u5EFA\u7BC9\u6761\u4EF6\u30FB\u5730\u533A\u8A08\u753B\u30FB\u64C1\u58C1\u30FB\u96FB\u67F1\u306A\u3069\uFF09</label><textarea data-l="memo">${esc((_b = st.memo) != null ? _b : "")}</textarea></div>
    <h4>\u73FE\u5730\u306E\u5199\u771F</h4>
    <div class="thumbs" id="lPh">${st.photos.map((src, i) => `<span class="ph"><img src="${src}" alt=""><button data-lpd="${i}">\xD7</button></span>`).join("")}</div>
    <label class="drop"><input type="file" accept="image/*" multiple data-lp>\u{1F4F7} \u5199\u771F\u3092\u8DB3\u3059\uFF086\u679A\u307E\u3067\uFF09</label>
    </div>
    <p class="hint">\u5317\u5074\u659C\u7DDA\u30FB\u9AD8\u3055\u30FB\u9053\u8DEF\u659C\u7DDA\u306F\u3001\u3053\u3053\u3067\u5165\u308C\u305F\u5024\u3068\u9593\u53D6\u308A\u304B\u3089\u300C\u78BA\u8A8D\u300D\u30BF\u30D6\u3067\u304A\u304A\u3088\u305D\u30C1\u30A7\u30C3\u30AF\u3057\u307E\u3059\u3002\u5EFA\u853D\u7387\u30FB\u5BB9\u7A4D\u7387\u306A\u3069\u306F\u3001\u5E02\u306E\u90FD\u5E02\u8A08\u753B\u60C5\u5831\uFF08\u6A2A\u6D5C\u5E02\u306A\u3089\u300Ci\u30DE\u30C3\u30D4\u30FC\u300D\uFF09\u304B\u91CD\u8981\u4E8B\u9805\u8AAC\u660E\u66F8\u3067\u78BA\u304B\u3081\u3066\u304F\u3060\u3055\u3044\u3002</p>
    </div>`;
    const calc = () => {
      var _a2;
      const s = stats(), c = landCosts(st), sb2 = roadSetback(st);
      const bld = s.tsubo * (+((_a2 = (st.makers || []).find((x) => +x.price)) == null ? void 0 : _a2.price) || +st.tsubo || 0) * (1 + (+st.extraPct || 0) / 100);
      $("#lCalc", m).innerHTML = `<div class="lsum">
      <div><b>${fmt(s.site, 2)}</b>\u33A1<small>${fmt(s.site / TSUBO, 2)}\u576A${sb2 ? `\uFF08\u30BB\u30C3\u30C8\u30D0\u30C3\u30AF \u2212${fmt(sb2 * st.w, 2)}\u33A1\uFF09` : ""}</small></div>
      <div><b>${fmt(s.maxB, 1)}</b>\u33A1<small>\u5EFA\u3066\u3089\u308C\u308B\u5EFA\u7BC9\u9762\u7A4D</small></div>
      <div><b>${fmt(s.maxF, 1)}</b>\u33A1<small>\u5EF6\u5E8A\u306E\u4E0A\u9650\uFF08${fmt(s.maxF / TSUBO, 1)}\u576A\uFF09</small></div>
      ${c.price ? `<div><b>${fmt(c.price / (s.site / TSUBO), 1)}</b>\u4E07<small>\u576A\u5358\u4FA1\uFF08\u571F\u5730\uFF09</small></div>` : ""}
      ${c.sum ? `<div><b>${fmt(c.sum + bld, 0)}</b>\u4E07<small>\u571F\u5730\uFF0B\u5EFA\u7269\u306E\u7DCF\u984D\u76EE\u5B89</small></div>` : ""}
    </div>`;
      const a = $("#lMap", m);
      if (st.address) {
        a.href = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(st.address)}`;
        a.classList.remove("dis");
      } else {
        a.removeAttribute("href");
        a.classList.add("dis");
      }
    };
    calc();
    LC.bind($("#lCheck", m), st, renderLand);
    const NUMS = ["w", "d", "kenpei", "youseki", "road", "coef", "setback", "cornerCut", "price", "diff", "frontage", "absH", "groundCost", "landFeePct", "infraCost", "extCost"];
    $$("[data-l]", m).forEach((inp) => inp.onchange = () => {
      const k = inp.dataset.l;
      let v = inp.type === "checkbox" ? inp.checked : inp.value;
      commit();
      if (NUMS.includes(k)) {
        if (v === "") v = k === "w" || k === "d" || k === "road" ? st[k] : "";
        else {
          v = +v;
          if (!isFinite(v)) return;
        }
      }
      if (k === "area") v = v === "" ? "" : +v;
      st[k] = v;
      if (k === "zone" && ZONES[v]) {
        const [a, b, c] = ZONES[v];
        st.kenpei = a;
        st.youseki = b;
        st.coef = c;
        $("[data-l=kenpei]", m).value = a;
        $("[data-l=youseki]", m).value = b;
        $("[data-l=coef]", m).value = String(c);
      }
      if (k === "w" || k === "d") V.fitted = false;
      changed();
      calc();
      if (k === "landName") renderLand();
    });
    $$("[data-lp]", m).forEach((inp) => inp.onchange = async (e) => {
      for (const f of [...e.target.files]) {
        if (st.photos.length >= 6) break;
        try {
          st.photos.push("data:image/jpeg;base64," + await imgToJpeg(f, 900, 0.75));
        } catch (err) {
          toast(err.message, "ng");
        }
      }
      touch();
      renderLand();
    });
    $$("[data-lpd]", m).forEach((b) => b.onclick = () => {
      st.photos.splice(+b.dataset.lpd, 1);
      touch();
      renderLand();
    });
    $$("[data-lr]", m).forEach((inp) => inp.onchange = async (e) => {
      const files = [...e.target.files];
      if (!files.length) return;
      if (!session) return toast("AI\u3067\u8AAD\u307F\u53D6\u308B\u306B\u306F\u30ED\u30B0\u30A4\u30F3\u304C\u5FC5\u8981\u3067\u3059", "ng");
      busy("\u8CC7\u6599\u3092\u6E96\u5099\u4E2D\u2026");
      try {
        const imgs = await prepFiles(files, busyMsg);
        busyMsg("AI\u304C\u571F\u5730\u306E\u8CC7\u6599\u3092\u8AAD\u307F\u53D6\u3063\u3066\u3044\u307E\u3059\u2026\uFF0830\u79D2\u301C1\u5206\uFF09");
        const d = await callAI({ action: "land", images: imgs.map((x) => x.b64), land: landBrief(st) });
        unbusy();
        landResult(d.land);
      } catch (err) {
        unbusy();
        toast(err.message, "ng");
      }
    });
    $("#lAsk", m).onclick = async () => {
      if (!session) return toast("AI\u3092\u4F7F\u3046\u306B\u306F\u30ED\u30B0\u30A4\u30F3\u304C\u5FC5\u8981\u3067\u3059", "ng");
      busy("AI\u304C\u3053\u306E\u571F\u5730\u306E\u6CE8\u610F\u70B9\u3092\u8003\u3048\u3066\u3044\u307E\u3059\u2026");
      try {
        const d = await callAI({ action: "land", images: [], land: { ...landBrief(st), plan_floors: P.floors.filter((f) => f.rooms.length).length, plan_total_m2: +stats().total.toFixed(1) } });
        unbusy();
        st.landAI = { summary: d.land.summary, cautions: d.land.cautions, at: Date.now() };
        touch();
        renderLand();
      } catch (err) {
        unbusy();
        toast(err.message, "ng");
      }
    };
  }
  function landBrief(st) {
    const o = {};
    for (const k of ["landName", "address", "price", "area", "w", "d", "chimoku", "shape", "zone", "kenpei", "youseki", "fire", "koudo", "absH", "road", "roadDir", "frontage", "roadType", "setback", "corner", "cornerCut", "cornerCutMode", "fireproof", "diff", "water", "sewer", "gas", "ground", "hazard", "memo", "nbN", "nbE", "nbW"]) if (st[k] !== "" && st[k] != null) o[k] = st[k];
    if (st.landCheck) o.landCheck = LC.brief(st.landCheck);
    return o;
  }
  function landAIHtml(ai) {
    const ic = { ng: "\u2715", warn: "\u25B3", info: "i" };
    return `<div class="card lai"><h3>\u{1F916} \u3053\u306E\u571F\u5730\u3067\u6C17\u3092\u3064\u3051\u308B\u3053\u3068</h3>${ai.summary ? `<p>${esc(ai.summary)}</p>` : ""}
    ${(ai.cautions || []).map((c) => `<div class="ck ${c.level}"><span class="ic">${ic[c.level] || "i"}</span><div><b>${esc(c.title)}</b><p>${esc(c.detail)}</p></div></div>`).join("")}
    <div class="sub">${new Date(ai.at || Date.now()).toLocaleDateString("ja-JP")} \u306EAI\u306E\u610F\u898B\u3002\u6700\u7D42\u7684\u306B\u306F\u4E0D\u52D5\u7523\u4F1A\u793E\u30FB\u30CF\u30A6\u30B9\u30E1\u30FC\u30AB\u30FC\u306B\u78BA\u8A8D\u3057\u3066\u304F\u3060\u3055\u3044\u3002</div></div>`;
  }
  function landResult(res) {
    var _a;
    const st = P.site;
    const f = res.fields || {};
    const LAB = { address: "\u6240\u5728\u5730", price: "\u4FA1\u683C\uFF08\u4E07\u5186\uFF09", area: "\u6577\u5730\u9762\u7A4D\uFF08\u33A1\uFF09", w: "\u9593\u53E3\uFF08m\uFF09", d: "\u5965\u884C\uFF08m\uFF09", chimoku: "\u5730\u76EE", zone: "\u7528\u9014\u5730\u57DF", kenpei: "\u5EFA\u853D\u7387\uFF08%\uFF09", youseki: "\u5BB9\u7A4D\u7387\uFF08%\uFF09", fire: "\u9632\u706B", koudo: "\u9AD8\u5EA6\u5730\u533A", absH: "\u7D76\u5BFE\u9AD8\u3055\uFF08m\uFF09", road: "\u9053\u8DEF\u5E45\u54E1\uFF08m\uFF09", roadDir: "\u9053\u8DEF\u306E\u65B9\u89D2", frontage: "\u63A5\u9053\uFF08m\uFF09", roadType: "\u9053\u8DEF\u306E\u7A2E\u985E", setback: "\u5916\u58C1\u5F8C\u9000\uFF08m\uFF09", corner: "\u89D2\u5730", diff: "\u9AD8\u4F4E\u5DEE\uFF08m\uFF09", water: "\u4E0A\u6C34\u9053", sewer: "\u4E0B\u6C34", gas: "\u30AC\u30B9", ground: "\u5730\u76E4", hazard: "\u30CF\u30B6\u30FC\u30C9", memo: "\u305D\u306E\u4ED6" };
    const norm = (k, v) => {
      var _a2, _b;
      if (LAND_OPT[k]) {
        const hit = LAND_OPT[k].find((o) => o && (o === v || o.startsWith(String(v)) || String(v).includes(o.replace(/（.*$/, ""))));
        return hit != null ? hit : null;
      }
      if (k === "zone") return ZONES[v] !== void 0 ? v : (_a2 = Object.keys(ZONES).find((z) => String(v).includes(z.replace("\u5730\u57DF", "")))) != null ? _a2 : null;
      if (k === "roadDir") return (_b = ["\u5357", "\u5317", "\u6771", "\u897F"].find((d) => String(v).includes(d))) != null ? _b : null;
      return v;
    };
    const rows = Object.entries(f).filter(([k, v]) => LAB[k] && v !== null && v !== "" && v !== void 0).map(([k, v]) => [k, norm(k, v)]).filter(([, v]) => v !== null);
    if (!rows.length && !((_a = res.cautions) == null ? void 0 : _a.length)) return toast("\u8CC7\u6599\u304B\u3089\u5024\u3092\u8AAD\u307F\u53D6\u308C\u307E\u305B\u3093\u3067\u3057\u305F", "ng");
    modal("\u8CC7\u6599\u304B\u3089\u8AAD\u307F\u53D6\u3063\u305F\u5024", `
    ${res.summary ? `<p>${esc(res.summary)}</p>` : ""}
    <table class="t"><tr><th></th><th>\u3044\u307E</th><th>\u8CC7\u6599</th></tr>${rows.map(([k, v]) => {
      var _a2;
      return `<tr><td><label class="cbx"><input type="checkbox" data-take="${k}" checked> ${LAB[k]}</label></td><td>${esc(st[k] === true ? "\u3042\u308A" : st[k] === false ? "\u306A\u3057" : (_a2 = st[k]) != null ? _a2 : "\u2014")}</td><td><b>${esc(v === true ? "\u3042\u308A" : v === false ? "\u306A\u3057" : v)}</b></td></tr>`;
    }).join("")}</table>
    <p class="hint">\u30C1\u30A7\u30C3\u30AF\u3057\u305F\u9805\u76EE\u3060\u3051\u5165\u308C\u307E\u3059\u3002\u8AAD\u307F\u9593\u9055\u3044\u304C\u306A\u3044\u304B\u3001\u5143\u306E\u8CC7\u6599\u3068\u898B\u6BD4\u3079\u3066\u304F\u3060\u3055\u3044\u3002</p>
    <div class="btns"><button class="btn pri" id="takeBtn">\u30C1\u30A7\u30C3\u30AF\u3057\u305F\u5024\u3092\u5165\u308C\u308B</button></div>`);
    $("#takeBtn").onclick = () => {
      var _a2;
      const take = new Set($$("[data-take]").filter((x) => x.checked).map((x) => x.dataset.take));
      closeModal();
      commit();
      for (const [k, v] of rows) if (take.has(k)) st[k] = v;
      if (take.has("zone") && ZONES[st.zone] && !take.has("kenpei")) {
        const [a, b, c] = ZONES[st.zone];
        st.kenpei = a;
        st.youseki = b;
        st.coef = c;
      }
      if ((_a2 = res.cautions) == null ? void 0 : _a2.length) st.landAI = { summary: res.summary, cautions: res.cautions, at: Date.now() };
      V.fitted = false;
      changed();
      renderLand();
      toast("\u571F\u5730\u306E\u60C5\u5831\u3092\u5165\u308C\u307E\u3057\u305F");
    };
  }
  function makeFurnFlow(preFiles) {
    const box = modal(
      "\u5199\u771F\u304B\u3089\u5BB6\u5177\u3092\u3064\u304F\u308B",
      `
    <p class="hint">\u4ECA\u4F7F\u3063\u3066\u3044\u308B\u5BB6\u5177\u30FB\u8CB7\u3044\u305F\u3044\u5BB6\u5177\u306E\u5199\u771F\u3084\u3001\u5546\u54C1\u30DA\u30FC\u30B8\u306E\u30B9\u30AF\u30B7\u30E7\u3092\u9078\u3093\u3067\u304F\u3060\u3055\u3044\u3002AI\u304C\u5927\u304D\u3055\u30FB\u5F62\u30FB\u8272\u3092\u8AAD\u307F\u53D6\u3063\u3066\u30013D\u3067\u7F6E\u3051\u308B\u5BB6\u5177\u306B\u3057\u307E\u3059\u3002\u4F55\u679A\u304B\u89D2\u5EA6\u3092\u5909\u3048\u305F\u5199\u771F\u304C\u3042\u308B\u3068\u6B63\u78BA\u306B\u306A\u308A\u307E\u3059\u3002</p>
    <label class="drop"><input type="file" id="fIn" accept="image/*" multiple>\u{1F4F7} \u5BB6\u5177\u306E\u5199\u771F\u3092\u9078\u3076</label><div id="fTh"></div>
    <div class="form" style="margin-top:10px"><div class="row"><label>\u308F\u304B\u308C\u3070\u5BF8\u6CD5\u306A\u3069\uFF08\u4EFB\u610F\uFF09</label><textarea id="fNote" placeholder="\u4F8B\uFF1A\u5E452100 \u5965\u884C900 \u9AD8\u3055780\u3002\u30CB\u30C8\u30EA\u306E\u30BD\u30D5\u30A1"></textarea></div></div>`,
      [["go", "AI\u30673D\u306B\u3059\u308B", "pri"]],
      async (act) => {
        if (act === "go") await doFurn();
      }
    );
    let imgs = preFiles || [];
    const show = () => {
      $("#fTh", box).innerHTML = imgs.length ? `<div class="thumbs">${imgs.map((x) => `<img src="data:image/jpeg;base64,${x.b64}">`).join("")}</div>` : "";
    };
    show();
    $("#fIn", box).onchange = async (e) => {
      const fs = [...e.target.files];
      if (!fs.length) return;
      busy("\u5199\u771F\u3092\u6E96\u5099\u4E2D\u2026");
      try {
        imgs = await prepFiles(fs.slice(0, 4));
      } catch (err) {
        toast(err.message, "ng");
      }
      unbusy();
      show();
    };
    let note = "";
    $("#fNote", box).oninput = (e) => note = e.target.value;
    async function doFurn() {
      if (!imgs.length) {
        toast("\u5199\u771F\u3092\u9078\u3093\u3067\u304F\u3060\u3055\u3044", "ng");
        makeFurnFlow();
        return;
      }
      busy("AI\u304C\u5BB6\u5177\u306E\u5F62\u3092\u8AAD\u307F\u53D6\u3063\u3066\u3044\u307E\u3059\u2026\uFF0820\u301C40\u79D2\uFF09");
      try {
        const d = await callAI({ action: "furniture", images: imgs.map((x) => x.b64), note });
        const m = d.model3d;
        unbusy();
        const thumb = await thumbOf(imgs[0].b64);
        const id = uid();
        const def = { name: String(m.name || "\u5BB6\u5177").slice(0, 30), category: m.category || "\u305D\u306E\u4ED6", w: r3(+m.w / 1e3), d: r3(+m.d / 1e3), h: r3(+m.h / 1e3), parts: m.parts, thumb, notes: m.notes || "", basis: m.size_basis || "", updated: Date.now() };
        const prev = modal(
          `\u3067\u304D\u305F\u5BB6\u5177\uFF1A${esc(def.name)}`,
          `<div id="fp" style="height:260px;border-radius:12px;background:#f3f0e8"></div>
        <div class="kv"><span>\u5927\u304D\u3055</span><span>\u5E45${fmm(def.w)} \xD7 \u5965\u884C${fmm(def.d)} \xD7 \u9AD8\u3055${fmm(def.h)}mm</span></div>
        <div class="sub">${esc(def.basis)}</div>${def.notes ? `<p class="hint">${esc(def.notes)}</p>` : ""}`,
          [["save", "\u4FDD\u5B58\u3057\u3066\u9593\u53D6\u308A\u306B\u7F6E\u304F", "pri"], ["retry", "\u64AE\u308A\u76F4\u3059", ""]],
          (act) => {
            var _a;
            pv == null ? void 0 : pv.stop();
            if (act === "save") {
              DB.lib[id] = def;
              CUSTOM[id] = def;
              saveDB();
              pushFurn(id);
              renderFurnPane();
              const kind = ((_a = TYPES.find((t) => t[1] === def.category || def.name.includes(t[1]))) == null ? void 0 : _a[0]) || "other";
              const inv = newInv({ kind, name: def.name, w: def.w, d: def.d, h: def.h, model: id, photo: thumb, sort: "\u672A\u5B9A" });
              toast("\u6301\u3061\u7269\u306B\u767B\u9332\u3057\u307E\u3057\u305F\u3002\u4ED5\u5206\u3051\u3068\u6301\u3061\u4E3B\u3092\u9078\u3093\u3067\u304F\u3060\u3055\u3044");
              openEditor({ inv: inv.id });
            }
            if (act === "retry") makeFurnFlow();
          }
        );
        CUSTOM["_tmp"] = def;
        const pv = furnPreview($("#fp", prev), { kind: "custom:_tmp" });
        delete CUSTOM["_tmp"];
        prev.querySelector(".mh button").addEventListener("click", () => pv == null ? void 0 : pv.stop());
      } catch (e) {
        unbusy();
        toast(e.message, "ng");
      }
    }
  }
  function thumbOf(b64) {
    return new Promise((res) => {
      const im = new Image();
      im.onload = () => res("data:image/jpeg;base64," + drawJpeg(im, im.naturalWidth, im.naturalHeight, 160, 0.7));
      im.onerror = () => res("");
      im.src = "data:image/jpeg;base64," + b64;
    });
  }
  function delCustom(id) {
    var _a;
    if (!confirm(`\u300C${(_a = CUSTOM[id]) == null ? void 0 : _a.name}\u300D\u3092\u5BB6\u5177\u306E\u4E00\u89A7\u304B\u3089\u6D88\u3057\u307E\u3059\u304B\uFF1F\uFF08\u7F6E\u3044\u3066\u3042\u308B\u5BB6\u5177\u3082\u6D88\u3048\u307E\u3059\uFF09`)) return;
    commit();
    for (const p of DB.plans) for (const f of p.floors) f.furn = f.furn.filter((o) => o.kind !== "custom:" + id);
    delete DB.lib[id];
    delete CUSTOM[id];
    libDeleted.add(id);
    pushFurn(id);
    sel = null;
    changed();
    renderFurnPane();
  }
  function renderFlow() {
    if (!V3) return;
    const presets = ["\u30CA\u30C1\u30E5\u30E9\u30EB\uFF08\u660E\u308B\u3044\u6728\u30FB\u767D\uFF09", "\u30DB\u30C6\u30EB\u30E9\u30A4\u30AF\uFF08\u30C0\u30FC\u30AF\u30FB\u9593\u63A5\u7167\u660E\uFF09", "\u5317\u6B27\uFF08\u767D\u30FB\u30B0\u30EC\u30FC\u30FB\u6728\uFF09", "\u548C\u30E2\u30C0\u30F3\uFF08\u6728\u30FB\u7573\u30FB\u969C\u5B50\uFF09", "\u30A4\u30F3\u30C0\u30B9\u30C8\u30EA\u30A2\u30EB\uFF08\u9ED2\u30A2\u30A4\u30A2\u30F3\u30FB\u30B3\u30F3\u30AF\u30EA\uFF09", "\u30AB\u30D5\u30A7\u98A8\uFF08\u7121\u57A2\u6750\u30FB\u30B0\u30EA\u30FC\u30F3\uFF09"];
    const where = V3.mode === "walk" ? $("#eyeBadge").textContent : "\u5916\u89B3\u30FB\u5168\u4F53";
    const box = modal(
      "\u2728 \u5B8C\u6210\u30A4\u30E1\u30FC\u30B8\u3092\u3064\u304F\u308B",
      `
    <p class="hint">\u3044\u307E\u306E3D\u306E\u898B\u3048\u65B9\uFF08${esc(where)}\uFF09\u3092\u3001AI\u304C\u5199\u771F\u306E\u3088\u3046\u306A\u30EA\u30A2\u30EB\u306A\u5B8C\u6210\u30A4\u30E1\u30FC\u30B8\u306B\u63CF\u304D\u76F4\u3057\u307E\u3059\u3002\u90E8\u5C4B\u306E\u5F62\u30FB\u7A93\u30FB\u5BB6\u5177\u306E\u4F4D\u7F6E\u306F\u305D\u306E\u307E\u307E\u3067\u3059\u3002\u4E2D\u3092\u6B69\u3044\u3066\u597D\u304D\u306A\u89D2\u5EA6\u306B\u3057\u3066\u304B\u3089\u62BC\u3059\u306E\u304C\u304A\u3059\u3059\u3081\u3002</p>
    <div class="filt">${presets.map((p) => `<button class="tb" data-ps="${esc(p)}">${esc(p.replace(/（.*/, ""))}</button>`).join("")}</div>
    <div class="form"><div class="row"><label>\u96F0\u56F2\u6C17\u30FB\u7D20\u6750\u306E\u5E0C\u671B</label><textarea id="stIn" placeholder="\u4F8B\uFF1A\u5E8A\u306F\u30AA\u30FC\u30AF\u3001\u58C1\u306F\u767D\u3001\u30AD\u30C3\u30C1\u30F3\u306F\u9ED2\u3001\u89B3\u8449\u690D\u7269\u3092\u591A\u3081\u306B">${esc(P.style || "")}</textarea></div></div>
    <p class="hint">1\u679A \u7D0410\u301C30\u5186\uFF08OpenAI\u306E\u753B\u50CFAI\uFF09\u300230\u79D2\u301C1\u5206\u307B\u3069\u304B\u304B\u308A\u307E\u3059\u3002</p>`,
      [["go", "\u5B8C\u6210\u30A4\u30E1\u30FC\u30B8\u3092\u3064\u304F\u308B", "pri"]],
      (act) => {
        if (act === "go") go();
      }
    );
    $$("[data-ps]", box).forEach((b) => b.onclick = () => {
      $("#stIn", box).value = b.dataset.ps;
    });
    let style = P.style || "";
    $("#stIn", box).oninput = (e) => style = e.target.value;
    $$("[data-ps]", box).forEach((b) => b.addEventListener("click", () => style = b.dataset.ps));
    async function go() {
      P.style = style;
      touch();
      const url = V3.shot();
      const im = new Image();
      await new Promise((r) => {
        im.onload = r;
        im.src = url;
      });
      const sc = Math.min(1, 1536 / Math.max(im.width, im.height));
      const c = document.createElement("canvas");
      c.width = Math.round(im.width * sc);
      c.height = Math.round(im.height * sc);
      c.getContext("2d").drawImage(im, 0, 0, c.width, c.height);
      const png = c.toDataURL("image/png").split(",")[1];
      busy("AI\u304C\u5B8C\u6210\u30A4\u30E1\u30FC\u30B8\u3092\u63CF\u3044\u3066\u3044\u307E\u3059\u2026\uFF0830\u79D2\u301C1\u5206\uFF09");
      try {
        const d = await callAI({ action: "render", image: png, style, room: V3.mode === "walk" ? where : "exterior and site of the house", portrait: c.height > c.width });
        unbusy();
        const src = "data:image/png;base64," + d.image;
        modal(
          "\u2728 \u5B8C\u6210\u30A4\u30E1\u30FC\u30B8",
          `<img class="render-img" src="${src}"><p class="hint">AI\u304C\u63CF\u3044\u305F\u30A4\u30E1\u30FC\u30B8\u3067\u3059\u3002\u7D30\u90E8\uFF08\u7A93\u306E\u6570\u30FB\u5BB6\u5177\u306E\u5F62\u306A\u3069\uFF09\u306F\u5B9F\u969B\u3068\u9055\u3046\u3053\u3068\u304C\u3042\u308A\u307E\u3059\u3002</p>`,
          [["save", "\u753B\u50CF\u3092\u4FDD\u5B58", "pri"], ["again", "\u3082\u3046\u4E00\u5EA6", ""]],
          (act) => {
            if (act === "save") shareImage(src, `${P.name}_\u5B8C\u6210\u30A4\u30E1\u30FC\u30B8.png`);
            if (act === "again") renderFlow();
          }
        );
      } catch (e) {
        unbusy();
        toast(e.message, "ng");
      }
    }
  }
  async function doGenerate() {
    const wish = $("#genNote").value.trim();
    AI.genNote = wish;
    if (!wish) return toast("\u5BB6\u65CF\u69CB\u6210\u3084\u8981\u671B\u3092\u66F8\u3044\u3066\u304F\u3060\u3055\u3044", "ng");
    busy("AI\u304C\u9593\u53D6\u308A\u3092\u8003\u3048\u3066\u3044\u307E\u3059\u2026\uFF081\u301C2\u5206\u307B\u3069\uFF09");
    try {
      const d = await callAI({ action: "generate", wish, site: siteInfo(), images: AI.gen.map((x) => x.b64) });
      unbusy();
      applyResult(d.plan, { title: "AI\u304C\u3064\u304F\u3063\u305F\u9593\u53D6\u308A\u6848", name: "AI\u306E\u63D0\u6848", onlyNew: true });
    } catch (e) {
      unbusy();
      toast(e.message, "ng");
    }
  }
  async function doFurnish(target) {
    var _a;
    busy("AI\u304C\u5BB6\u5177\u3092\u7F6E\u3044\u3066\u3044\u307E\u3059\u2026\uFF0830\u79D2\u301C1\u5206\uFF09");
    try {
      const custom = Object.entries(CUSTOM).filter(([k]) => k !== "_tmp").map(([id, c]) => ({ kind: "custom:" + id, name: c.name, w: mm(c.w), d: mm(c.d) }));
      const d = await callAI({ action: "furnish", plan: compact(), custom, target: target || "", wish: AI.furnNote || "" });
      unbusy();
      const res = d.result;
      const np = JSON.parse(JSON.stringify(P));
      np.floors.forEach((f) => f.furn = []);
      for (const o of res.furniture || []) {
        if (!fdef(o.kind) || String(o.kind).startsWith("custom:") && !CUSTOM[o.kind.slice(7)]) continue;
        const fi = flIdx(o.floor);
        (_a = np.floors[fi]) == null ? void 0 : _a.furn.push({ id: uid(), kind: o.kind, x: r3(+o.x / 1e3), y: r3(+o.y / 1e3), rot: [0, 90, 180, 270].includes(+o.rot) ? +o.rot : 0 });
      }
      let fiv = cur;
      const show = () => {
        var _a2;
        const box = modal(
          "AI\u306E\u5BB6\u5177\u914D\u7F6E",
          `
        <div class="seg" style="margin-bottom:8px;display:inline-flex">${fvSeg(np, fiv)}</div>
        <div class="minis"><figure>${miniSVG(P, fiv, true)}<figcaption>\u3044\u307E</figcaption></figure><figure>${miniSVG(np, fiv, true)}<figcaption>AI\u306E\u914D\u7F6E</figcaption></figure></div>
        ${((_a2 = res.notes) == null ? void 0 : _a2.length) ? `<b>\u30DD\u30A4\u30F3\u30C8</b><ul class="tight">${res.notes.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>` : ""}`,
          [["ok", "\u3053\u306E\u914D\u7F6E\u306B\u3059\u308B", "pri"]],
          (act) => {
            if (act === "ok") {
              commit();
              P.floors.forEach((f, i) => f.furn = np.floors[i].furn);
              changed();
              toast("\u5BB6\u5177\u3092\u7F6E\u304D\u307E\u3057\u305F\uFF08\u21B6\u3067\u5143\u306B\u623B\u305B\u307E\u3059\uFF09");
              setView("3d");
            }
          }
        );
        $$("[data-fv]", box).forEach((x) => x.onclick = () => {
          fiv = +x.dataset.fv;
          closeModal();
          show();
        });
      };
      show();
    } catch (e) {
      unbusy();
      toast(e.message, "ng");
    }
  }
  function renderSettings() {
    const st = P.site;
    const s = stats();
    $("#settings").innerHTML = `
  <div class="pagehd"><h2>\u8A2D\u5B9A</h2><span class="sub">\u300C${esc(P.name)}\u300D</span></div>
  <div class="card"><h3>\u5EFA\u7269\u306E\u8CBB\u7528\uFF08\u576A\u5358\u4FA1\uFF09</h3>
    ${(st.makers || []).map((m, i) => `<div class="row2"><div><label>\u4F1A\u793E\u540D</label><input data-mk="${i}" data-k="name" value="${esc(m.name)}"></div><div><label>\u576A\u5358\u4FA1\uFF08\u4E07\u5186\uFF09</label><input type="number" inputmode="decimal" data-mk="${i}" data-k="price" value="${m.price}" placeholder="\u898B\u7A4D\u3082\u308A \xF7 \u576A\u6570"></div></div>`).join("")}
    <div class="btns"><button class="btn" id="addMk">\uFF0B \u4F1A\u793E\u3092\u8FFD\u52A0</button></div>
    <div class="row2" style="margin-top:10px"><div><label>\u76EE\u5B89\u306E\u576A\u5358\u4FA1\uFF08\u4E07\u5186\uFF09</label><input type="number" inputmode="decimal" data-s="tsubo" value="${st.tsubo}"></div><div><label>\u4ED8\u5E2F\u5DE5\u4E8B\u30FB\u8AF8\u8CBB\u7528\uFF08\u672C\u4F53\u306E%\uFF09</label><input type="number" inputmode="decimal" data-s="extraPct" value="${st.extraPct}"></div></div>
    <p class="hint">\u3044\u307E\u306E\u5EF6\u5E8A ${fmt(s.tsubo, 2)}\u576A \u3067\u3001\u300C\u6570\u5B57\u300D\u30BF\u30D6\u306B\u4F1A\u793E\u3054\u3068\u306E\u76EE\u5B89\u304C\u51FA\u307E\u3059\u3002\u898B\u7A4D\u3082\u308A\u306E\u672C\u4F53\u4FA1\u683C \xF7 \u898B\u7A4D\u3082\u308A\u306E\u576A\u6570 \u3067\u576A\u5358\u4FA1\u3092\u51FA\u3059\u3068\u6BD4\u3079\u3084\u3059\u3044\u3067\u3059\u3002</p></div>

  <div class="card"><h3>\u5BB6\u65CF\u30FB\u66AE\u3089\u3057\u65B9</h3>
    <textarea data-s2="family" placeholder="\u4F8B\uFF1A\u592B\u5A66\uFF0B\u5B50\u3069\u30822\u4EBA\u3002\u5171\u50CD\u304D\u3002\u5728\u5B85\u52E4\u52D9\u3042\u308A\u3002\u8ECA1\u53F0\uFF0B\u81EA\u8EE2\u8ECA2\u53F0\u3002">${esc(P.family || "")}</textarea>
    <p class="hint">AI\u306E\u30C1\u30A7\u30C3\u30AF\u3067\u4F7F\u3044\u307E\u3059\u3002</p></div>

  <div class="card"><h3>\u66F8\u304D\u51FA\u3057\u30FB\u8AAD\u307F\u8FBC\u307F</h3>
    <div class="btns"><button class="btn pri" id="pngBtn">\u9593\u53D6\u308A\u56F3\u3092\u753B\u50CF\u3067\u4FDD\u5B58</button><button class="btn" id="jsonOut">\u30C7\u30FC\u30BF\u3092\u4FDD\u5B58\uFF08JSON\uFF09</button><button class="btn" id="jsonInBtn">\u30C7\u30FC\u30BF\u3092\u8AAD\u307F\u8FBC\u3080</button></div>
    <p class="hint">\u753B\u50CF\u306F\u5404\u968E\u3092\u4E26\u3079\u305F\u56F3\u306B\u3001\u9762\u7A4D\u3068\u5EFA\u853D\u7387\u30FB\u5BB9\u7A4D\u7387\u3092\u66F8\u304D\u8FBC\u307F\u307E\u3059\u3002\u6253\u3061\u5408\u308F\u305B\u3067\u30CF\u30A6\u30B9\u30E1\u30FC\u30AB\u30FC\u306B\u898B\u305B\u308B\u306E\u306B\u3069\u3046\u305E\u3002</p></div>


  <div class="card"><h3>\u30A2\u30AB\u30A6\u30F3\u30C8\u30FB\u540C\u671F</h3><div id="acct"></div></div>
  <p class="hint">House builder \u306F\u81EA\u5206\u306E\u5BB6\u3065\u304F\u308A\u306E\u691C\u8A0E\u7528\u3067\u3059\u3002\u9762\u7A4D\u30FB\u6CD5\u898F\u306E\u6570\u5B57\u306F\u76EE\u5B89\u3067\u3001\u6700\u7D42\u7684\u306A\u5224\u65AD\u306F\u8A2D\u8A08\u8005\u30FB\u30CF\u30A6\u30B9\u30E1\u30FC\u30AB\u30FC\u306B\u78BA\u8A8D\u3057\u3066\u304F\u3060\u3055\u3044\u3002</p>`;
    $$("[data-s]").forEach((inp) => inp.onchange = () => {
      const k = inp.dataset.s;
      let v = inp.type === "checkbox" ? inp.checked : inp.value;
      commit();
      if (["w", "d", "kenpei", "youseki", "road", "coef", "tsubo", "extraPct", "setback"].includes(k)) {
        v = +v;
        if (!isFinite(v) || v < 0) {
          renderSettings();
          return;
        }
      }
      if (k === "area") v = v === "" ? "" : +v;
      st[k] = v;
      if (k === "zone" && ZONES[v]) {
        const [a, b, c] = ZONES[v];
        st.kenpei = a;
        st.youseki = b;
        st.coef = c;
      }
      if (k === "w" || k === "d") V.fitted = false;
      changed();
      renderSettings();
    });
    $$("[data-mk]").forEach((inp) => inp.onchange = () => {
      commit();
      st.makers[+inp.dataset.mk][inp.dataset.k] = inp.dataset.k === "price" ? inp.value : inp.value.trim();
      changed();
    });
    $("#addMk").onclick = () => {
      commit();
      st.makers.push({ name: "", price: "" });
      changed();
    };
    $("[data-s2=family]").onchange = (e) => {
      P.family = e.target.value;
      touch();
    };
    $("#pngBtn").onclick = exportPNG;
    $("#jsonOut").onclick = () => {
      const blob = new Blob([JSON.stringify(P, null, 1)], { type: "application/json" });
      const a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = `${P.name}.json`;
      a.click();
    };
    $("#jsonInBtn").onclick = () => $("#jsonIn").click();
    renderAcct();
  }
  function planAction(a, id) {
    const p = DB.plans.find((x) => x.id === id);
    if (!p) return;
    if (a === "open") {
      setPlan(id);
      setView("plan");
    }
    if (a === "dup") {
      const c = JSON.parse(JSON.stringify(p));
      c.id = uid();
      c.name = p.name + " \u306E\u30B3\u30D4\u30FC";
      c.updated = Date.now();
      DB.plans.push(c);
      saveDB();
      markDirty(c.id);
      toast("\u8907\u88FD\u3057\u307E\u3057\u305F");
      openPlanSheet();
    }
    if (a === "ren") {
      const n = prompt("\u6848\u306E\u540D\u524D", p.name);
      if (n && n.trim()) {
        p.name = n.trim().slice(0, 40);
        p.updated = Date.now();
        saveDB();
        markDirty(p.id);
        changed(false);
      }
      openPlanSheet();
    }
    if (a === "del") {
      if (DB.plans.length === 1) return toast("\u6700\u5F8C\u306E\u6848\u306F\u6D88\u305B\u307E\u305B\u3093");
      if (!confirm(`\u300C${p.name}\u300D\u3092\u524A\u9664\u3057\u307E\u3059\u304B\uFF1F\uFF08\u5143\u306B\u623B\u305B\u307E\u305B\u3093\uFF09`)) return openPlanSheet();
      DB.plans = DB.plans.filter((x) => x.id !== id);
      deleted.add(id);
      markDirty(id);
      if (P.id === id) setPlan(DB.plans[0].id);
      saveDB();
      openPlanSheet();
    }
  }
  $("#jsonIn").onchange = async (e) => {
    var _a;
    const f = e.target.files[0];
    if (!f) return;
    try {
      const p = fixPlan(JSON.parse(await f.text()));
      if (!((_a = p.floors) == null ? void 0 : _a.length)) throw new Error();
      p.id = uid();
      p.updated = Date.now();
      DB.plans.push(p);
      setPlan(p.id);
      markDirty(p.id);
      toast("\u8AAD\u307F\u8FBC\u307F\u307E\u3057\u305F");
    } catch {
      toast("\u8AAD\u307F\u8FBC\u3081\u307E\u305B\u3093\u3067\u3057\u305F\uFF08House builder \u306EJSON\u3092\u9078\u3093\u3067\u304F\u3060\u3055\u3044\uFF09", "ng");
    }
    e.target.value = "";
  };
  async function exportPNG() {
    const st = P.site, s = stats();
    const W = st.w + 3.2, Hh = st.d + st.road + 3.6, k = 70;
    const head = 2.2;
    const one = (fi, ox) => `<g transform="translate(${ox + 1.6},${head + 1.6})"><text x="${st.w / 2}" y="${-1.45}" font-size="0.5" font-weight="700" text-anchor="middle" fill="#26292e">${fi + 1}F\u3000${fmt(s.fa[fi], 2)}\u33A1\uFF08${fmt(s.fa[fi] / TSUBO, 2)}\u576A\uFF09</text>${planSVG(P, fi, { k, fs: 12, ghost: false, under: false, furn: showFurn })}</g>`;
    const L = limitState(s);
    const nF = P.floors.length, totalW = W * nF, totalH = Hh + head;
    const svgStr = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${totalW} ${totalH}" width="${Math.round(totalW * k)}" height="${Math.round(totalH * k)}" font-family="-apple-system,'Hiragino Sans',sans-serif">
    <rect width="100%" height="100%" fill="#ffffff"/>
    <text x="0.6" y="0.85" font-size="0.62" font-weight="800" fill="#26292e">${esc(P.name)}</text>
    <text x="0.6" y="1.6" font-size="0.36" fill="#55585e">\u5EF6\u5E8A ${fmt(s.total, 2)}\u33A1\uFF08${fmt(s.tsubo, 2)}\u576A\uFF09\u30FB\u5EFA\u7BC9\u9762\u7A4D ${fmt(s.build, 2)}\u33A1\u30FB\u5EFA\u853D\u7387 ${fmt(s.kr)}%/${s.kl}%${L.ngB ? "\uFF08\u8D85\u904E\uFF09" : ""}\u30FB\u5BB9\u7A4D\u7387 ${fmt(s.yr)}%/${fmt(s.yl, 0)}%${L.ngY ? "\uFF08\u8D85\u904E\uFF09" : ""}\u30FB\u6577\u5730 ${fmt(s.site, 2)}\u33A1</text>
    ${P.floors.map((_, i) => one(i, W * i)).join("")}</svg>`.replace(/class="t"/g, "");
    const img = new Image();
    const url = URL.createObjectURL(new Blob([svgStr], { type: "image/svg+xml" }));
    await new Promise((res, rej) => {
      img.onload = res;
      img.onerror = rej;
      img.src = url;
    });
    const c = document.createElement("canvas");
    c.width = img.width;
    c.height = img.height;
    c.getContext("2d").drawImage(img, 0, 0);
    URL.revokeObjectURL(url);
    await shareImage(c.toDataURL("image/png"), `${P.name}_\u9593\u53D6\u308A.png`);
  }
  async function shareImage(dataUrl, name) {
    var _a;
    try {
      const blob = await (await fetch(dataUrl)).blob();
      const file = new File([blob], name, { type: "image/png" });
      if ((_a = navigator.canShare) == null ? void 0 : _a.call(navigator, { files: [file] })) {
        await navigator.share({ files: [file], title: name });
        return;
      }
    } catch (e) {
      if ((e == null ? void 0 : e.name) === "AbortError") return;
    }
    const a = document.createElement("a");
    a.href = dataUrl;
    a.download = name;
    a.click();
  }
  var sb = null;
  var session = null;
  var dirty = /* @__PURE__ */ new Set();
  var deleted = /* @__PURE__ */ new Set();
  var libDeleted = /* @__PURE__ */ new Set();
  var invDeleted = /* @__PURE__ */ new Set();
  var syncT = null;
  var syncing = false;
  var member = false;
  async function ensureMember() {
    if (member) return true;
    try {
      await callAI({ action: "join" });
      member = true;
      return true;
    } catch (e) {
      setSync("\u3053\u306E\u30A2\u30AB\u30A6\u30F3\u30C8\u3067\u306F\u4F7F\u3048\u307E\u305B\u3093");
      toast(e.message.includes("\u4F7F\u3048\u307E\u305B\u3093") ? "\u3053\u306E\u30A2\u30AB\u30A6\u30F3\u30C8\u3067\u306F House builder \u3092\u4F7F\u3048\u307E\u305B\u3093\uFF08\u5BB6\u65CF\u306E\u767B\u9332\u304C\u5FC5\u8981\u3067\u3059\uFF09" : e.message, "ng");
      return false;
    }
  }
  async function pushFurn(id) {
    if (!sb || !session || !member) return;
    const def = DB.lib[id];
    const row = def ? { id, user_id: session.user.id, data: def, deleted: false, updated_at: new Date(def.updated || Date.now()).toISOString() } : { id, user_id: session.user.id, data: {}, deleted: true, updated_at: (/* @__PURE__ */ new Date()).toISOString() };
    const { error } = await sb.from("hb_furn").upsert(row);
    if (error) console.warn(error);
  }
  async function pushInv(id) {
    if (!sb || !session || !member) return;
    const it = DB.inv[id];
    const row = it ? { id: "inv_" + id, user_id: session.user.id, data: { inv: true, ...it }, deleted: false, updated_at: new Date(it.updated || Date.now()).toISOString() } : { id: "inv_" + id, user_id: session.user.id, data: {}, deleted: true, updated_at: (/* @__PURE__ */ new Date()).toISOString() };
    const { error } = await sb.from("hb_furn").upsert(row);
    if (error) console.warn(error);
  }
  async function pushMeta() {
    if (!sb || !session || !member) return;
    const { error } = await sb.from("hb_furn").upsert({ id: "meta_owners", user_id: session.user.id, data: { owners: DB.owners }, deleted: false, updated_at: (/* @__PURE__ */ new Date()).toISOString() });
    if (error) console.warn(error);
  }
  async function pullFurn() {
    var _a;
    const { data, error } = await sb.from("hb_furn").select("id,data,updated_at,deleted");
    if (error) return console.warn(error);
    const remote = /* @__PURE__ */ new Set(), remoteInv = /* @__PURE__ */ new Set();
    for (const r of data || []) {
      if (r.id === "meta_owners") {
        if (Array.isArray((_a = r.data) == null ? void 0 : _a.owners) && r.data.owners.length) {
          DB.owners = [.../* @__PURE__ */ new Set([...r.data.owners, ...DB.owners])];
        }
        continue;
      }
      if (r.id.startsWith("inv_")) {
        const id = r.id.slice(4);
        remoteInv.add(id);
        if (r.deleted) {
          delete DB.inv[id];
          delete INV[id];
          continue;
        }
        const l2 = DB.inv[id];
        if (!l2 || (l2.updated || 0) < Date.parse(r.updated_at)) {
          const { inv: _i, ...it } = r.data;
          DB.inv[id] = it;
          INV[id] = it;
        }
        continue;
      }
      remote.add(r.id);
      if (r.deleted) {
        delete DB.lib[r.id];
        delete CUSTOM[r.id];
        continue;
      }
      const l = DB.lib[r.id];
      if (!l || (l.updated || 0) < Date.parse(r.updated_at)) {
        DB.lib[r.id] = r.data;
        CUSTOM[r.id] = r.data;
      }
    }
    for (const id of Object.keys(DB.lib)) if (!remote.has(id)) pushFurn(id);
    for (const id of Object.keys(DB.inv)) if (!remoteInv.has(id)) pushInv(id);
    pushMeta();
    saveDB();
    renderFurnPane();
    renderTray();
    if (view === "items") renderItems();
  }
  function markDirty(id) {
    dirty.add(id);
    clearTimeout(syncT);
    syncT = setTimeout(pushDirty, 1500);
  }
  function setSync(t) {
    $("#syncState").textContent = t;
  }
  async function initAuth() {
    try {
      const m = await import("https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm");
      sb = m.createClient(CFG.url, CFG.key, { auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true } });
      const { data } = await sb.auth.getSession();
      session = data.session;
      sb.auth.onAuthStateChange((_e, s) => {
        const was = !!session;
        session = s;
        if (!s) member = false;
        if (!was && s) pullAll();
        renderAcct();
        if (view === "ai") renderAI();
        setSync(s ? "" : "\u672A\u30ED\u30B0\u30A4\u30F3");
      });
      if (session) pullAll();
      else setSync("\u672A\u30ED\u30B0\u30A4\u30F3");
    } catch (e) {
      console.warn(e);
      setSync("\u30AA\u30D5\u30E9\u30A4\u30F3");
    }
    renderAcct();
  }
  var pulling = false;
  async function pullAll() {
    if (!sb || !session || pulling) return;
    pulling = true;
    try {
      await pullAllInner();
    } finally {
      pulling = false;
    }
  }
  async function pullAllInner() {
    setSync("\u540C\u671F\u4E2D\u2026");
    if (!await ensureMember()) return;
    await pullFurn();
    await pullMeets();
    await EQ.pull();
    await ES.pull();
    await BD.pull();
    await PT.pull();
    const { data, error } = await sb.from("hb_plans").select("id,name,data,updated_at,deleted");
    if (error) {
      setSync("\u540C\u671F\u3067\u304D\u307E\u305B\u3093");
      console.warn(error);
      return;
    }
    let changedAny = false;
    for (const row of data || []) {
      const ru = Date.parse(row.updated_at);
      const i = DB.plans.findIndex((p) => p.id === row.id);
      if (row.deleted) {
        if (i >= 0 && (DB.plans[i].updated || 0) <= ru && DB.plans.length > 1) {
          DB.plans.splice(i, 1);
          changedAny = true;
        }
        continue;
      }
      if (i < 0) {
        DB.plans.push(fixPlan(row.data));
        changedAny = true;
      } else if ((DB.plans[i].updated || 0) < ru) {
        DB.plans[i] = fixPlan(row.data);
        changedAny = true;
      } else if ((DB.plans[i].updated || 0) > ru) dirty.add(row.id);
    }
    const remote = new Set((data || []).map((r) => r.id));
    for (const p of DB.plans) if (!remote.has(p.id)) dirty.add(p.id);
    if (changedAny) {
      P = DB.plans.find((p) => p.id === DB.curId) || DB.plans[0];
      DB.curId = P.id;
      saveDB(true);
      changed(false);
      fit();
    }
    await pushDirty();
    setSync("");
  }
  async function pushDirty() {
    if (!sb || !session || !member || syncing || !dirty.size) return;
    syncing = true;
    setSync("\u4FDD\u5B58\u4E2D\u2026");
    try {
      const rows = [...dirty].map((id) => {
        if (deleted.has(id)) return { id, user_id: session.user.id, name: "", data: {}, deleted: true, updated_at: (/* @__PURE__ */ new Date()).toISOString() };
        const p = DB.plans.find((x) => x.id === id);
        if (!p) return null;
        return { id, user_id: session.user.id, name: p.name, data: p, deleted: false, updated_at: new Date(p.updated || Date.now()).toISOString() };
      }).filter(Boolean);
      dirty.clear();
      const { error } = await sb.from("hb_plans").upsert(rows);
      if (error) {
        rows.forEach((r) => dirty.add(r.id));
        throw error;
      }
      setSync("\u4FDD\u5B58\u6E08\u307F \u2713");
      setTimeout(() => setSync(""), 1500);
    } catch (e) {
      console.warn(e);
      setSync("\u672A\u4FDD\u5B58\uFF08\u3042\u3068\u3067\u518D\u9001\uFF09");
    } finally {
      syncing = false;
      if (dirty.size) {
        clearTimeout(syncT);
        syncT = setTimeout(pushDirty, 5e3);
      }
    }
  }
  function renderAcct() {
    const el = $("#acct");
    if (!el) return;
    if (!sb) {
      el.innerHTML = `<p class="hint">\u901A\u4FE1\u3067\u304D\u306A\u3044\u305F\u3081\u3001\u3053\u306E\u7AEF\u672B\u306E\u4E2D\u3060\u3051\u306B\u4FDD\u5B58\u3057\u3066\u3044\u307E\u3059\u3002</p>`;
      return;
    }
    if (session) {
      el.innerHTML = `<div class="kv"><span>\u30ED\u30B0\u30A4\u30F3\u4E2D</span><span>${esc(session.user.email)}</span></div><p class="hint">\u6848\u3068\u300C\u308F\u304C\u5BB6\u306E\u5BB6\u5177\u300D\u306F\u30AF\u30E9\u30A6\u30C9\u306B\u81EA\u52D5\u4FDD\u5B58\u3055\u308C\u3001iPhone\u30FBiPad\u30FBMacBook \u3067\u540C\u3058\u5185\u5BB9\u3092\u958B\u3051\u307E\u3059\u3002\u5BB6\u65CF\u306E\u30A2\u30AB\u30A6\u30F3\u30C8\u3067\u30ED\u30B0\u30A4\u30F3\u3059\u308B\u3068\u3001\u540C\u3058\u6848\u3092\u4E00\u7DD2\u306B\u898B\u3066\u7DE8\u96C6\u3067\u304D\u307E\u3059\uFF08\u3042\u3068\u304B\u3089\u4FDD\u5B58\u3057\u305F\u65B9\u304C\u6B8B\u308A\u307E\u3059\uFF09\u3002</p><button class="btn" id="logout">\u30ED\u30B0\u30A2\u30A6\u30C8</button>`;
      $("#logout").onclick = async () => {
        await sb.auth.signOut();
        session = null;
        renderAcct();
      };
    } else {
      el.innerHTML = `<p class="hint">\u307B\u304B\u306E\u81EA\u4F5C\u30A2\u30D7\u30EA\u3068\u540C\u3058\u30E1\u30FC\u30EB\u30A2\u30C9\u30EC\u30B9\u30FB\u30D1\u30B9\u30EF\u30FC\u30C9\u3067\u30ED\u30B0\u30A4\u30F3\u3059\u308B\u3068\u3001\u6848\u304C\u30AF\u30E9\u30A6\u30C9\u306B\u4FDD\u5B58\u3055\u308C\u3066\u7AEF\u672B\u3069\u3046\u3057\u3067\u540C\u671F\u3055\u308C\u3001AI\u6A5F\u80FD\u304C\u4F7F\u3048\u308B\u3088\u3046\u306B\u306A\u308A\u307E\u3059\u3002</p>
      <div class="row"><label>\u30E1\u30FC\u30EB\u30A2\u30C9\u30EC\u30B9</label><input type="email" id="lgE" autocomplete="username"></div>
      <div class="row"><label>\u30D1\u30B9\u30EF\u30FC\u30C9</label><input type="password" id="lgP" autocomplete="current-password"></div>
      <button class="btn pri big" id="lgGo">\u30ED\u30B0\u30A4\u30F3</button>`;
      $("#lgGo").onclick = async () => {
        const { error } = await sb.auth.signInWithPassword({ email: $("#lgE").value.trim(), password: $("#lgP").value });
        if (error) toast("\u30ED\u30B0\u30A4\u30F3\u3067\u304D\u307E\u305B\u3093\u3067\u3057\u305F\uFF1A" + error.message, "ng");
        else toast("\u30ED\u30B0\u30A4\u30F3\u3057\u307E\u3057\u305F");
      };
    }
  }
  var toastT = null;
  function toast(msg, cls = "") {
    var _a;
    (_a = document.querySelector(".toast")) == null ? void 0 : _a.remove();
    clearTimeout(toastT);
    const t = document.createElement("div");
    t.className = "toast " + cls;
    t.textContent = msg;
    document.body.appendChild(t);
    toastT = setTimeout(() => t.remove(), cls === "ng" ? 4500 : 2600);
  }
  function busy(msg) {
    unbusy();
    const b = document.createElement("div");
    b.className = "busy";
    b.innerHTML = `<div class="spin"></div><div id="busyMsg">${esc(msg)}</div>`;
    document.body.appendChild(b);
  }
  function busyMsg(m) {
    const e = $("#busyMsg");
    if (e) e.textContent = m;
  }
  function unbusy() {
    var _a;
    (_a = document.querySelector(".busy")) == null ? void 0 : _a.remove();
  }
  function modal(title, body, actions = [], onAct) {
    closeModal();
    const m = document.createElement("div");
    m.className = "modal";
    m.innerHTML = `<div class="box"><div class="mh">${title}<button aria-label="\u9589\u3058\u308B">\xD7</button></div><div class="mb">${body}</div>${actions.length ? `<div class="mf">${actions.map(([k, n, c]) => `<button class="btn ${c}" data-act="${k}">${n}</button>`).join("")}</div>` : ""}</div>`;
    document.body.appendChild(m);
    m.querySelector(".mh button").onclick = closeModal;
    m.addEventListener("click", (e) => {
      if (e.target === m) closeModal();
    });
    $$("[data-act]", m).forEach((b) => b.onclick = () => {
      closeModal();
      onAct == null ? void 0 : onAct(b.dataset.act);
    });
    return m;
  }
  function closeModal() {
    var _a;
    (_a = document.querySelector(".modal")) == null ? void 0 : _a.remove();
  }
  var MAKER_LIST = ["\u30A6\u30C3\u30C9\u30E9\u30F3\u30C9", "\u30B1\u30FC\u30CA\u30A4\u30F3", "\u30D5\u30A9\u30FC\u30E9\u30A4\u30D5", "\u30E4\u30B6\u30EF\u30E9\u30F3\u30D0\u30FC"];
  var meetOpen = null;
  var meetMaker = "";
  var meetQ = "";
  var meetEdit = false;
  var meetMode = "rec";
  var meetBackTo = "";
  var MT = () => DB.meets || (DB.meets = {});
  function meetTouch(m) {
    m.updated = Date.now();
    MT()[m.id] = m;
    saveDB();
    pushMeet(m.id);
  }
  async function pushMeet(id) {
    if (!sb || !session || !member) return;
    const m = MT()[id];
    const row = m ? { id, user_id: session.user.id, data: m, deleted: false, updated_at: new Date(m.updated || Date.now()).toISOString() } : { id, user_id: session.user.id, data: {}, deleted: true, updated_at: (/* @__PURE__ */ new Date()).toISOString() };
    const { error } = await sb.from("hb_meetings").upsert(row);
    if (error) {
      console.warn(error);
      setSync("\u6253\u3061\u5408\u308F\u305B\u3092\u4FDD\u5B58\u3067\u304D\u307E\u305B\u3093\u3067\u3057\u305F");
    }
  }
  async function pullMeets() {
    if (!sb || !session || !member) return;
    const { data, error } = await sb.from("hb_meetings").select("id,data,updated_at,deleted");
    if (error) return console.warn(error);
    const remote = /* @__PURE__ */ new Set();
    for (const r of data || []) {
      remote.add(r.id);
      if (r.deleted) {
        delete MT()[r.id];
        continue;
      }
      const l = MT()[r.id];
      if (!l || (l.updated || 0) < Date.parse(r.updated_at)) MT()[r.id] = r.data;
    }
    for (const id of Object.keys(MT())) if (!remote.has(id)) pushMeet(id);
    saveDB();
    if (view === "meet") renderMeets();
  }
  var meetText = (m) => [m.title, m.maker, m.counterpart, m.summary, m.memo, ...m.decisions || [], ...(m.todos || []).map((t) => t.task), ...m.money || [], ...m.pros || [], ...m.cons || [], ...(m.qa || []).flatMap((x) => [x.q, x.a]), ...(m.proposal || []).flatMap((g) => [g.heading, ...g.points]), ...(m.extra || []).flatMap((g) => [g.heading, ...g.points])].join("\n");
  var meetBody = (m) => [m.summary, m.memo, ...m.decisions || [], ...(m.todos || []).map((t) => t.task), ...m.money || [], ...m.pros || [], ...m.cons || [], ...(m.qa || []).flatMap((x) => [x.q, x.a]), ...(m.proposal || []).flatMap((g) => g.points), ...(m.extra || []).flatMap((g) => g.points)].filter(Boolean).join(" / ");
  var fdate = (d) => {
    if (!d) return "\u65E5\u4ED8\u306A\u3057";
    const t = new Date(d.length <= 10 ? d + "T00:00:00+09:00" : d);
    return isNaN(t) ? d : t.toLocaleDateString("ja-JP", { year: "numeric", month: "numeric", day: "numeric", weekday: "short", timeZone: "Asia/Tokyo" });
  };
  function snip(text, q, n = 46) {
    const i = text.toLowerCase().indexOf(q.toLowerCase());
    if (i < 0) return "";
    const a = Math.max(0, i - n), b = Math.min(text.length, i + q.length + n);
    return `${a > 0 ? "\u2026" : ""}${esc(text.slice(a, i))}<mark>${esc(text.slice(i, i + q.length))}</mark>${esc(text.slice(i + q.length, b))}${b < text.length ? "\u2026" : ""}`;
  }
  function renderMeets() {
    const box = $("#meets");
    if (!box) return;
    if (meetMode === "chk" && !meetOpen) return renderRegret(box);
    if (meetMode === "chk" && meetOpen && MT()[meetOpen]) return renderMeet(MT()[meetOpen]);
    if (meetOpen && MT()[meetOpen]) return renderMeet(MT()[meetOpen]);
    meetOpen = null;
    const all = Object.values(MT()).filter(isMeetRec).sort((a, b) => String(b.date || "").localeCompare(String(a.date || "")) || (b.updated || 0) - (a.updated || 0));
    const q = meetQ.trim();
    const list = all.filter((m) => (!meetMaker || (meetMaker === "\u305D\u306E\u4ED6" ? !MAKER_LIST.includes(m.maker) : m.maker === meetMaker)) && (!q || (meetText(m) + "\n" + (m.transcript || "")).toLowerCase().includes(q.toLowerCase())));
    const cnt = (k) => all.filter((m) => k === "\u305D\u306E\u4ED6" ? !MAKER_LIST.includes(m.maker) : m.maker === k).length;
    const makers = ["", ...MAKER_LIST, ...cnt("\u305D\u306E\u4ED6") ? ["\u305D\u306E\u4ED6"] : []];
    box.innerHTML = `
    <h1 class="pg">\u6253\u3061\u5408\u308F\u305B<small>${all.length}</small></h1>
    <div class="subseg"><div class="seg"><button data-mm="rec" class="on">\u8A18\u9332</button><button data-mm="chk">\u5F8C\u6094\u30C1\u30A7\u30C3\u30AF</button></div></div>
    <div class="btns" style="margin:0 0 12px"><button class="btn pri" id="mtAdd">\uFF0B \u8A18\u9332\u3092\u8FFD\u52A0</button><button class="btn" id="mtNotion">Notion\u304B\u3089\u53D6\u308A\u8FBC\u3080</button></div>
    <div class="row" style="margin-bottom:10px"><input type="search" id="mtQ" placeholder="\u3053\u3068\u3070\u3067\u63A2\u3059\uFF08\u4F8B\uFF1A\u7A93\u3001\u5F15\u6E21\u3057\u3001\u65AD\u71B1\uFF09" value="${esc(meetQ)}" style="width:100%;border:0;border-radius:14px;padding:10px 12px;background:#fff"></div>
    <div class="filt">${makers.map((k) => `<button class="tb ${meetMaker === k ? "on" : ""}" data-mk="${esc(k)}">${k ? `${esc(k)} ${cnt(k)}` : "\u3059\u3079\u3066"}</button>`).join("")}</div>
    ${list.length ? `<div class="list">${list.map((m) => {
      const open = (m.todos || []).filter((t) => !t.done).length, au = (m.audio || []).length;
      const hit = q ? snip(meetBody(m), q) || snip(m.transcript || "", q) || snip(meetText(m), q) : "";
      return `<button class="li mtli" data-mt="${esc(m.id)}"><span class="lic">${au ? "\u{1F399}" : "\u{1F4DD}"}</span><span style="min-width:0"><small>${fdate(m.date)}${m.maker ? `\u30FB<b class="mk">${esc(m.maker)}</b>` : ""}</small><b>${esc(m.title || "\uFF08\u30BF\u30A4\u30C8\u30EB\u306A\u3057\uFF09")}</b><small class="clamp">${hit || esc((m.summary || "").slice(0, 90))}</small><span>${au ? `<span class="tag">\u9332\u97F3 ${au}</span> ` : ""}${open ? `<span class="tag sell">\u5BBF\u984C ${open}</span>` : ""}</span></span><span class="chev">\u203A</span></button>`;
    }).join("")}</div>` : `<div class="card"><p class="hint">${all.length ? "\u898B\u3064\u304B\u308A\u307E\u305B\u3093\u3067\u3057\u305F\u3002\u307B\u304B\u306E\u3053\u3068\u3070\u3067\u63A2\u3057\u3066\u307F\u3066\u304F\u3060\u3055\u3044\u3002" : "\u30CF\u30A6\u30B9\u30E1\u30FC\u30AB\u30FC\u3068\u306E\u6253\u3061\u5408\u308F\u305B\u306E\u9332\u97F3\u3068\u307E\u3068\u3081\u3092\u3001\u3053\u3053\u306B\u6B8B\u305B\u307E\u3059\u3002\u300CNotion\u304B\u3089\u53D6\u308A\u8FBC\u3080\u300D\u3067\u3001\u8B70\u4E8B\u9332\u30A2\u30D7\u30EA\u3067\u9332\u3063\u305F\u6253\u3061\u5408\u308F\u305B\u3092\u307E\u3068\u3081\u3066\u5165\u308C\u3089\u308C\u307E\u3059\u3002"}</p></div>`}
    <p class="hint" style="margin-top:12px">\u6253\u3061\u5408\u308F\u305B\u306E\u8A18\u9332\u306F\u5BB6\u65CF\u306E\u30A2\u30AB\u30A6\u30F3\u30C8\u3068\u3082\u5171\u6709\u3055\u308C\u307E\u3059\u3002${session ? "" : "\u4F7F\u3046\u306B\u306F\u53F3\u4E0A\u306E\u2699\uFE0E\uFF08\u8A2D\u5B9A\uFF09\u3067\u30ED\u30B0\u30A4\u30F3\u3057\u3066\u304F\u3060\u3055\u3044\u3002"}</p>`;
    $("#mtAdd").onclick = () => {
      if (!session) return toast("\u8A18\u9332\u3092\u6B8B\u3059\u306B\u306F\u30ED\u30B0\u30A4\u30F3\u304C\u5FC5\u8981\u3067\u3059\uFF08\u53F3\u4E0A\u306E\u2699\uFE0E\uFF09", "ng");
      const m = { id: uid(), date: new Date(Date.now() + 9 * 36e5).toISOString().slice(0, 10), maker: meetMaker && meetMaker !== "\u305D\u306E\u4ED6" ? meetMaker : "", title: "", summary: "", decisions: [], todos: [], audio: [], updated: Date.now() };
      MT()[m.id] = m;
      meetOpen = m.id;
      meetEdit = true;
      renderMeets();
    };
    $("#mtNotion").onclick = () => notionImportFlow();
    const qi = $("#mtQ");
    let qt = null;
    qi.oninput = () => {
      clearTimeout(qt);
      qt = setTimeout(() => {
        meetQ = qi.value;
        renderMeets();
        const n = $("#mtQ");
        n.focus();
        n.setSelectionRange(n.value.length, n.value.length);
      }, 250);
    };
    $$("[data-mk]").forEach((b) => b.onclick = () => {
      meetMaker = b.dataset.mk;
      renderMeets();
    });
    $$("[data-mm]", box).forEach((b) => b.onclick = () => {
      meetMode = b.dataset.mm;
      renderMeets();
    });
    $$("[data-mt]").forEach((b) => b.onclick = () => {
      meetOpen = b.dataset.mt;
      meetEdit = false;
      renderMeets();
      $("#v-meet .scroll").scrollTop = 0;
    });
  }
  var lines = (s) => String(s || "").split("\n").map((x) => x.replace(/^[・\-•\s]+/, "").trim()).filter(Boolean);
  function sec(title, inner, open = true) {
    return `<details class="card mtsec" ${open ? "open" : ""}><summary><h3>${title}</h3></summary>${inner}</details>`;
  }
  function renderMeet(m) {
    const box = $("#meets");
    const q = meetQ.trim();
    if (meetEdit) {
      box.innerHTML = `
      <div class="btns" style="margin:0 0 10px"><button class="btn" id="mtBack">\u2039 \u3082\u3069\u308B</button></div>
      <div class="card form">
        <div class="row2"><div><label>\u65E5\u4ED8</label><input type="date" id="meD" value="${esc((m.date || "").slice(0, 10))}"></div>
        <div><label>\u30CF\u30A6\u30B9\u30E1\u30FC\u30AB\u30FC</label><select id="meM">${["", ...MAKER_LIST, ...m.maker && !MAKER_LIST.includes(m.maker) ? [m.maker] : []].map((k) => `<option value="${esc(k)}" ${m.maker === k ? "selected" : ""}>${k ? esc(k) : "\uFF08\u306A\u3057\u30FB\u305D\u306E\u4ED6\uFF09"}</option>`).join("")}</select></div></div>
        <div class="row"><label>\u30BF\u30A4\u30C8\u30EB</label><input id="meT" value="${esc(m.title || "")}" placeholder="\u4F8B\uFF1A\u30D7\u30E9\u30F3\u306E\u6253\u3061\u5408\u308F\u305B\uFF082\u56DE\u76EE\uFF09"></div>
        <div class="row"><label>\u307E\u3068\u3081</label><textarea id="meS" rows="5" placeholder="\u6253\u3061\u5408\u308F\u305B\u306E\u8981\u70B9">${esc(m.summary || "")}</textarea></div>
        <div class="row"><label>\u6C7A\u307E\u3063\u305F\u3053\u3068\uFF081\u884C\u306B1\u3064\uFF09</label><textarea id="meDec" rows="4" placeholder="\u4F8B\uFF1ALDK\u306E\u58C1\u3092\u5317\u306B455mm\u52D5\u304B\u3059\uFF08\u53CE\u7D0D\u3092\u5E83\u3052\u308B\u305F\u3081\uFF09">${esc((m.decisions || []).join("\n"))}</textarea></div>
        <div class="row"><label>\u5BBF\u984C\u30FB\u78BA\u8A8D\u3059\u308B\u3053\u3068\uFF081\u884C\u306B1\u3064\uFF09</label><textarea id="meTodo" rows="4">${esc((m.todos || []).map((t) => t.task).join("\n"))}</textarea></div>
        <div class="row"><label>\u30E1\u30E2</label><textarea id="meMemo" rows="3">${esc(m.memo || "")}</textarea></div>
        <button class="btn pri big" id="meSave">\u4FDD\u5B58</button>
        ${m.notion_id ? `<p class="hint">Notion\u304B\u3089\u53D6\u308A\u8FBC\u3093\u3060\u8A18\u9332\u3067\u3059\u3002\u3053\u3053\u3067\u76F4\u3057\u3066\u3082\u3001Notion\u306E\u30DA\u30FC\u30B8\u306F\u5909\u308F\u308A\u307E\u305B\u3093\u3002</p>` : ""}
      </div>`;
      $("#mtBack").onclick = () => {
        if (!m.title && !m.summary && !(m.audio || []).length && !m.notion_id && !m.updated2) {
          delete MT()[m.id];
          meetOpen = null;
        }
        meetEdit = false;
        renderMeets();
      };
      $("#meSave").onclick = () => {
        const old = new Map((m.todos || []).map((t) => [t.task, t.done]));
        Object.assign(m, { date: $("#meD").value, maker: $("#meM").value, title: $("#meT").value.trim(), summary: $("#meS").value.trim(), decisions: lines($("#meDec").value), todos: lines($("#meTodo").value).map((task) => ({ task, done: !!old.get(task) })), memo: $("#meMemo").value.trim(), updated2: true });
        meetEdit = false;
        meetTouch(m);
        toast("\u4FDD\u5B58\u3057\u307E\u3057\u305F");
        renderMeets();
      };
      return;
    }
    const au = m.audio || [], pend = au.filter((a) => !a.path).length;
    const hl = (s) => q ? esc(s).split(esc(q)).join(`<mark>${esc(q)}</mark>`) : esc(s);
    const ulh = (a) => `<ul class="mtul">${a.map((x) => `<li>${hl(x)}</li>`).join("")}</ul>`;
    const tHits = q && m.transcript ? (() => {
      const out = [];
      const low = m.transcript.toLowerCase(), ql = q.toLowerCase();
      let i = low.indexOf(ql);
      while (i >= 0 && out.length < 8) {
        out.push(snip(m.transcript.slice(Math.max(0, i - 60), i + q.length + 60), q, 60));
        i = low.indexOf(ql, i + q.length + 60);
      }
      return out;
    })() : [];
    box.innerHTML = `
    <div class="btns" style="margin:0 0 10px"><button class="btn" id="mtBack">\u2039 \u4E00\u89A7</button><button class="btn" id="mtEdit" style="margin-left:auto">\u76F4\u3059</button></div>
    <div class="card"><small class="hint">${fdate(m.date)}${m.duration ? `\u30FB\u9332\u97F3 ${esc(m.duration)}` : ""}</small>
      <h2 style="margin:2px 0 6px;font-size:19px">${esc(m.title || "\uFF08\u30BF\u30A4\u30C8\u30EB\u306A\u3057\uFF09")}</h2>
      <div>${m.maker ? `<span class="tag placed">${esc(m.maker)}</span> ` : ""}${m.counterpart ? `<span class="hint">${esc(m.counterpart)}</span>` : ""}</div>
      ${m.summary ? `<p style="margin:10px 0 0;white-space:pre-wrap">${hl(m.summary)}</p>` : ""}
      ${m.memo ? `<p class="hint" style="white-space:pre-wrap;margin-top:8px">\u30E1\u30E2\uFF1A${hl(m.memo)}</p>` : ""}
    </div>
    <div class="card"><h3>\u9332\u97F3${au.length ? `<small class="hint"> ${au.length}\u672C</small>` : ""}</h3>
      ${au.length ? `<audio id="mtAudio" controls preload="none" style="width:100%"></audio>
        <div class="mtparts">${au.map((a, k) => `<button class="tb" data-play="${k}" ${a.path ? "" : "disabled"}>${au.length > 1 ? `${k + 1}/${au.length}` : "\u25B6 \u518D\u751F"}</button>`).join("")}</div>
        ${au.length > 1 ? `<p class="hint">1\u672C\u76EE\u3092\u62BC\u3059\u3068\u3001\u7D42\u308F\u3063\u305F\u3089\u6B21\u306E\u672C\u306B\u7D9A\u3051\u3066\u518D\u751F\u3057\u307E\u3059\u3002</p>` : ""}` : `<p class="hint">\u307E\u3060\u9332\u97F3\u304C\u3042\u308A\u307E\u305B\u3093\u3002</p>`}
      ${pend ? `<button class="btn pri" id="mtCopy">Notion\u304B\u3089\u9332\u97F3\u3092\u5199\u3059\uFF08\u6B8B\u308A ${pend}\u672C\uFF09</button>` : ""}
      <label class="btn" style="display:inline-block;margin-top:6px">\uFF0B \u9332\u97F3\u30D5\u30A1\u30A4\u30EB\u3092\u8DB3\u3059<input type="file" id="mtUp" accept="audio/*,.m4a,.mp3,.wav,.aac" multiple class="hidden"></label>
    </div>
    ${tHits.length ? sec(`\u6587\u5B57\u8D77\u3053\u3057\u306E\u300C${esc(q)}\u300D`, `<ul class="mtul">${tHits.map((h) => `<li>${h}</li>`).join("")}</ul>`) : ""}
    ${(m.decisions || []).length ? sec("\u6C7A\u307E\u3063\u305F\u3053\u3068", ulh(m.decisions)) : ""}
    ${sec(`\u5BBF\u984C\u30FB\u78BA\u8A8D\u3059\u308B\u3053\u3068${(m.todos || []).length ? `<small class="hint"> \u6B8B\u308A ${(m.todos || []).filter((t) => !t.done).length}</small>` : ""}`, (m.todos || []).length ? `<div class="mttodo">${m.todos.map((t, k) => `<label><input type="checkbox" data-td="${k}" ${t.done ? "checked" : ""}><span class="${t.done ? "done" : ""}">${hl(t.task)}</span></label>`).join("")}</div>` : `<p class="hint">\u300C\u76F4\u3059\u300D\u3067\u8DB3\u305B\u307E\u3059\u3002</p>`)}
    ${(m.money || []).length ? sec("\u91D1\u984D\u30FB\u6761\u4EF6", ulh(m.money)) : ""}
    ${(m.pros || []).length ? sec("\u826F\u3044\u70B9", ulh(m.pros), false) : ""}
    ${(m.cons || []).length ? sec("\u6C17\u306B\u306A\u308B\u70B9", ulh(m.cons), false) : ""}
    ${(m.qa || []).length ? sec("\u8CEA\u7591\u5FDC\u7B54", m.qa.map((x) => `<p style="margin:6px 0"><b>Q. ${hl(x.q)}</b><br>${hl(x.a)}</p>`).join(""), false) : ""}
    ${(m.proposal || []).length ? sec("\u8AAC\u660E\u3055\u308C\u305F\u5185\u5BB9", m.proposal.map((g) => `${g.heading ? `<h4 style="margin:10px 0 2px">${hl(g.heading)}</h4>` : ""}${ulh(g.points)}`).join(""), false) : ""}
    ${(m.extra || []).filter((g) => g.points.length).map((g) => sec(esc(g.heading), ulh(g.points), false)).join("")}
    ${m.transcript ? sec("\u6587\u5B57\u8D77\u3053\u3057\u5168\u6587", `<p style="white-space:pre-wrap;font-size:13px;line-height:1.8">${hl(m.transcript)}</p>`, false) : ""}
    <div class="btns">${m.notion_url ? `<a class="btn" href="${esc(m.notion_url)}" target="_blank" rel="noopener">Notion\u3067\u958B\u304F</a>` : ""}<button class="btn danger" id="mtDel">\u3053\u306E\u8A18\u9332\u3092\u6D88\u3059</button></div>`;
    $("#mtBack").onclick = () => {
      meetOpen = null;
      if (meetBackTo) {
        meetMode = meetBackTo;
        meetBackTo = "";
      }
      renderMeets();
    };
    $("#mtEdit").onclick = () => {
      meetEdit = true;
      renderMeets();
    };
    $$("[data-td]").forEach((c) => c.onchange = () => {
      m.todos[+c.dataset.td].done = c.checked;
      meetTouch(m);
      renderMeet(m);
    });
    $("#mtDel").onclick = () => modal("\u3053\u306E\u8A18\u9332\u3092\u6D88\u3057\u307E\u3059\u304B\uFF1F", `<p>\u300C${esc(m.title || "\u3053\u306E\u6253\u3061\u5408\u308F\u305B")}\u300D\u306E\u8A18\u9332${au.some((a) => a.path) ? "\u3068\u9332\u97F3" : ""}\u3092\u6D88\u3057\u307E\u3059\u3002${m.notion_id ? "Notion\u306E\u30DA\u30FC\u30B8\u306F\u6D88\u3048\u307E\u305B\u3093\u3002" : ""}\u5BB6\u65CF\u306E\u7AEF\u672B\u304B\u3089\u3082\u6D88\u3048\u307E\u3059\u3002</p>`, [["no", "\u3084\u3081\u308B", ""], ["del", "\u6D88\u3059", "danger"]], async (a) => {
      if (a !== "del") return;
      const paths = au.map((x) => x.path).filter(Boolean);
      if (paths.length && sb && session) await sb.storage.from("house-builder").remove(paths).catch(() => {
      });
      delete MT()[m.id];
      saveDB();
      pushMeet(m.id);
      meetOpen = null;
      renderMeets();
      toast("\u6D88\u3057\u307E\u3057\u305F");
    });
    const player = $("#mtAudio");
    let curK = -1;
    const play = async (k) => {
      const a = au[k];
      if (!(a == null ? void 0 : a.path) || !sb) return;
      const { data, error } = await sb.storage.from("house-builder").createSignedUrl(a.path, 3600);
      if (error) return toast("\u9332\u97F3\u3092\u958B\u3051\u307E\u305B\u3093\u3067\u3057\u305F\uFF1A" + error.message, "ng");
      curK = k;
      player.src = data.signedUrl;
      player.play().catch(() => {
      });
      $$("[data-play]").forEach((b) => b.classList.toggle("on", +b.dataset.play === k));
    };
    if (player) player.onended = () => {
      const n = au.findIndex((a, k) => k > curK && a.path);
      if (n >= 0) play(n);
    };
    $$("[data-play]").forEach((b) => b.onclick = () => play(+b.dataset.play));
    const cp = $("#mtCopy");
    if (cp) cp.onclick = () => copyAudio(m);
    $("#mtUp").onchange = async (e) => {
      const files = [...e.target.files];
      if (!files.length) return;
      if (!sb || !session) return toast("\u9332\u97F3\u3092\u8DB3\u3059\u306B\u306F\u30ED\u30B0\u30A4\u30F3\u304C\u5FC5\u8981\u3067\u3059", "ng");
      if (!await ensureMember()) return;
      busy("\u9332\u97F3\u3092\u4FDD\u5B58\u3057\u3066\u3044\u307E\u3059\u2026");
      try {
        for (let k = 0; k < files.length; k++) {
          const f = files[k];
          busyMsg(`\u9332\u97F3\u3092\u4FDD\u5B58\u3057\u3066\u3044\u307E\u3059\u2026\uFF08${k + 1}/${files.length}\uFF09`);
          if (f.size > 50 * 1024 * 1024) {
            toast(`${f.name} \u306F50MB\u3092\u8D85\u3048\u308B\u306E\u3067\u5165\u308C\u3089\u308C\u307E\u305B\u3093\u3067\u3057\u305F`, "ng");
            continue;
          }
          const ext = (f.name.split(".").pop() || "m4a").toLowerCase().replace(/[^a-z0-9]/g, "") || "m4a";
          const path = `meetings/${m.id}/u${Date.now().toString(36)}${k}.${ext}`;
          const { error } = await sb.storage.from("house-builder").upload(path, f, { contentType: f.type || "audio/mp4", upsert: false });
          if (error) throw error;
          (m.audio || (m.audio = [])).push({ name: f.name, path, size: f.size, user: true });
          meetTouch(m);
        }
        unbusy();
        toast("\u9332\u97F3\u3092\u8DB3\u3057\u307E\u3057\u305F");
        renderMeet(m);
      } catch (err) {
        unbusy();
        toast("\u9332\u97F3\u3092\u4FDD\u5B58\u3067\u304D\u307E\u305B\u3093\u3067\u3057\u305F\uFF1A" + (err.message || err), "ng");
        renderMeet(m);
      }
    };
  }
  var REGRET_SRC = { name: "\u30A2\u30C3\u30C8\u30DB\u30FC\u30E0\u300C\u6CE8\u6587\u4F4F\u5B85\u3067\u5F8C\u6094\u3057\u305F\u3053\u3068\u300D\u30A2\u30F3\u30B1\u30FC\u30C8\uFF082024\u5E744\u6708\u30FB\u30A4\u30F3\u30BF\u30FC\u30CD\u30C3\u30C8\u8ABF\u67FB\uFF09", url: "https://www.athome.co.jp/contents/custom/build-experience/regret/", top: "\u4E0A\u4F4D\u306F \u9593\u53D6\u308A\u30FB\u8A2D\u5099\u30FB\u53CE\u7D0D\u304C\u5C11\u306A\u3044\u30FB\u30B3\u30F3\u30BB\u30F3\u30C8\u306E\u4F4D\u7F6E\u3084\u6570\u30FB\u7A93\u306E\u4F4D\u7F6E\u3084\u6570\u3084\u5927\u304D\u3055" };
  var RG = [
    ["\u96FB\u6C17\u30FB\u30B3\u30F3\u30BB\u30F3\u30C8", [
      ["c1", "\u30B3\u30F3\u30BB\u30F3\u30C8\u306E\u4F4D\u7F6E\u3068\u6570", "\u5BB6\u5177\u3092\u7F6E\u3044\u305F\u3042\u3068\u306B\u96A0\u308C\u306A\u3044\u6240\u304B\u3002\u30D9\u30C3\u30C9\u306E\u6A2A\u30FB\u30C0\u30A4\u30CB\u30F3\u30B0\u30FB\u30AD\u30C3\u30C1\u30F3\u306E\u4F5C\u696D\u53F0\u30FB\u6D17\u9762\u53F0\u307E\u308F\u308A", "\u30B3\u30F3\u30BB\u30F3\u30C8"],
      ["c2", "\u6383\u9664\u6A5F\u30FB\u5145\u96FB\u7528\u306E\u30B3\u30F3\u30BB\u30F3\u30C8", "\u5ECA\u4E0B\u30FB\u968E\u6BB5\u30FB\u7384\u95A2\u306B\u3082\u3002\u30ED\u30DC\u30C3\u30C8\u6383\u9664\u6A5F\u306E\u57FA\u5730\u306E\u5834\u6240", "\u30B3\u30F3\u30BB\u30F3\u30C8|\u5145\u96FB|\u30ED\u30DC\u30C3\u30C8\u6383\u9664\u6A5F|\u30EB\u30F3\u30D0"],
      ["c3", "\u7167\u660E\u3068\u30B9\u30A4\u30C3\u30C1\u306E\u5834\u6240", "\u5E30\u3063\u3066\u304D\u3066\u6700\u521D\u306B\u62BC\u3059\u6240\u3001\u968E\u6BB5\u306E\u4E0A\u3068\u4E0B\uFF083\u8DEF\uFF09\u3001\u5BDD\u308B\u524D\u306B\u6D88\u3059\u6240", "\u7167\u660E|\u30B9\u30A4\u30C3\u30C1|\u30C0\u30A6\u30F3\u30E9\u30A4\u30C8|\u30E9\u30A4\u30C8"],
      ["c4", "\u30C6\u30EC\u30D3\u30FB\u30CD\u30C3\u30C8\u306E\u914D\u7DDA", "\u30C6\u30EC\u30D3\u306E\u4F4D\u7F6E\u3001LAN\u306E\u5DEE\u3057\u8FBC\u307F\u53E3\u3001Wi\u2011Fi\u30EB\u30FC\u30BF\u30FC\u3092\u7F6E\u304F\u6240", "LAN|Wi-?Fi|\u30EF\u30A4\u30D5\u30A1\u30A4|\u30EB\u30FC\u30BF\u30FC|\u30C6\u30EC\u30D3|\u914D\u7DDA|\u5149\u56DE\u7DDA|\u30CD\u30C3\u30C8"],
      ["c5", "\u5916\u306E\u30B3\u30F3\u30BB\u30F3\u30C8", "\u99D0\u8ECA\u5834\uFF08\u96FB\u6C17\u81EA\u52D5\u8ECA\u306E\u5145\u96FB\uFF09\u30FB\u5EAD\u30FB\u30D9\u30E9\u30F3\u30C0", "\u5916\u90E8\u30B3\u30F3\u30BB\u30F3\u30C8|\u5C4B\u5916\u30B3\u30F3\u30BB\u30F3\u30C8|\u9632\u6C34\u30B3\u30F3\u30BB\u30F3\u30C8|EV|\u96FB\u6C17\u81EA\u52D5\u8ECA"]
    ]],
    ["\u53CE\u7D0D", [
      ["s1", "\u53CE\u7D0D\u306E\u91CF\u3068\u5834\u6240", "\u4F7F\u3046\u5834\u6240\u306E\u8FD1\u304F\u306B\u3042\u308B\u304B\u3002\u5EF6\u5E8A\u306E10\u301C15%\u304C\u76EE\u5B89", "\u53CE\u7D0D|\u30AF\u30ED\u30FC\u30BC\u30C3\u30C8|\u7269\u5165", (p) => {
        const s = stats(p);
        const st = p.floors.flatMap((f) => f.rooms).filter((r) => rt(r.type).cat === "store").reduce((a, r) => a + r.w * r.h, 0);
        return s.total > 0 ? `\u4ECA\u306E\u9593\u53D6\u308A\u306E\u53CE\u7D0D\u7387 ${fmt(st / s.total * 100)}%` : "";
      }],
      ["s2", "\u53CE\u7D0D\u306E\u5965\u884C\u304D", "\u6DF1\u3059\u304E\u308B\u3068\u5965\u304C\u4F7F\u3048\u305A\u3001\u6D45\u3059\u304E\u308B\u3068\u5165\u3089\u306A\u3044\u3002\u5165\u308C\u308B\u7269\u3092\u6C7A\u3081\u3066\u304B\u3089", "\u5965\u884C"],
      ["s3", "\u7384\u95A2\u306E\u53CE\u7D0D", "\u9774\u3060\u3051\u3067\u306A\u304F\u30D9\u30D3\u30FC\u30AB\u30FC\u30FB\u5916\u904A\u3073\u9053\u5177\u30FB\u30B3\u30FC\u30C8\u306E\u7F6E\u304D\u5834", "\u30B7\u30E5\u30FC\u30BA|\u7384\u95A2\u53CE\u7D0D|SIC|\u571F\u9593\u53CE\u7D0D|\u4E0B\u8DB3", (p) => roomHas(p, ["SIC"]) ? "\u4ECA\u306E\u9593\u53D6\u308A\u306BSIC\uFF08\u30B7\u30E5\u30FC\u30BA\u30AF\u30ED\u30FC\u30AF\uFF09\u3042\u308A" : "\u4ECA\u306E\u9593\u53D6\u308A\u306BSIC\u306F\u3042\u308A\u307E\u305B\u3093"],
      ["s4", "\u30D1\u30F3\u30C8\u30EA\u30FC\uFF08\u98DF\u54C1\u306E\u8CB7\u3044\u7F6E\u304D\uFF09", "\u30AD\u30C3\u30C1\u30F3\u304B\u3089\u8FD1\u3044\u304B\u3002\u51B7\u8535\u5EAB\u30FB\u30B4\u30DF\u7BB1\u306E\u7F6E\u304D\u5834\u3068\u4E00\u7DD2\u306B", "\u30D1\u30F3\u30C8\u30EA\u30FC|\u98DF\u54C1\u5EAB|\u98DF\u5668\u68DA", (p) => roomHas(p, ["\u30D1\u30F3\u30C8\u30EA\u30FC"]) ? "\u4ECA\u306E\u9593\u53D6\u308A\u306B\u30D1\u30F3\u30C8\u30EA\u30FC\u3042\u308A" : "\u4ECA\u306E\u9593\u53D6\u308A\u306B\u30D1\u30F3\u30C8\u30EA\u30FC\u306F\u3042\u308A\u307E\u305B\u3093"],
      ["s5", "\u6383\u9664\u7528\u5177\u30FB\u65E5\u7528\u54C1\u306E\u7F6E\u304D\u5834", "\u6383\u9664\u6A5F\u30FB\u30B9\u30C8\u30C3\u30AF\u30FB\u30EA\u30CD\u30F3\u985E\u3092\u3057\u307E\u3046\u6240", "\u6383\u9664\u7528\u5177|\u65E5\u7528\u54C1|\u30EA\u30CD\u30F3|\u30B9\u30C8\u30C3\u30AF"]
    ]],
    ["\u7A93\u30FB\u65E5\u5F53\u305F\u308A", [
      ["w1", "\u7A93\u306E\u4F4D\u7F6E\u3068\u5927\u304D\u3055", "\u96A3\u306E\u5BB6\u306E\u7A93\u3068\u5411\u304B\u3044\u5408\u308F\u306A\u3044\u304B\u3002\u76EE\u96A0\u3057\u3084\u66C7\u308A\u30AC\u30E9\u30B9\u306B\u3059\u308B\u7A93", "\u7A93|\u66C7\u308A|\u578B\u30AC\u30E9\u30B9|\u3059\u308A\u30AC\u30E9\u30B9|\u76EE\u96A0\u3057"],
      ["w2", "\u897F\u65E5\u3068\u590F\u306E\u6691\u3055", "\u897F\u3084\u5357\u306E\u5927\u304D\u306A\u7A93\u306B\u3001\u3072\u3055\u3057\u30FB\u906E\u71B1\u30AC\u30E9\u30B9\u30FB\u5916\u306E\u30B7\u30A7\u30FC\u30C9", "\u897F\u65E5|\u906E\u71B1|\u3072\u3055\u3057|\u5E87|\u30B7\u30A7\u30FC\u30C9|\u65E5\u5C04"],
      ["w3", "\u30AB\u30FC\u30C6\u30F3\u30FB\u30D6\u30E9\u30A4\u30F3\u30C9", "\u4ED8\u3051\u65B9\uFF08\u30AB\u30FC\u30C6\u30F3\u30EC\u30FC\u30EB\u304B\u3001\u5929\u4E95\u4ED8\u3051\u304B\uFF09\u3068\u8CBB\u7528\u304C\u898B\u7A4D\u3082\u308A\u306B\u5165\u3063\u3066\u3044\u308B\u304B", "\u30AB\u30FC\u30C6\u30F3|\u30D6\u30E9\u30A4\u30F3\u30C9|\u30ED\u30FC\u30EB\u30B9\u30AF\u30EA\u30FC\u30F3"],
      ["w4", "\u6697\u304F\u306A\u308B\u90E8\u5C4B\u304C\u306A\u3044\u304B", "\u5317\u5074\u30FB1\u968E\u30FB\u96A3\u304C\u8FD1\u3044\u90E8\u5C4B\u306E\u660E\u308B\u3055", "\u63A1\u5149|\u6697\u3044|\u65E5\u5F53\u305F\u308A|\u660E\u308B\u3055"]
    ]],
    ["\u52D5\u7DDA\u30FB\u5BB6\u4E8B", [
      ["d1", "\u6D17\u6FEF\u306E\u52D5\u7DDA\uFF08\u6D17\u3046\u30FB\u5E72\u3059\u30FB\u3057\u307E\u3046\uFF09", "\u6D17\u6FEF\u6A5F\u304B\u3089\u5E72\u3059\u6240\u3001\u3057\u307E\u3046\u6240\u307E\u3067\u306E\u8DDD\u96E2\u3002\u96E8\u306E\u65E5\u306E\u5E72\u3057\u5834", "\u6D17\u6FEF|\u7269\u5E72|\u30E9\u30F3\u30C9\u30EA\u30FC|\u4E7E\u71E5\u6A5F|\u30AC\u30B9\u4E7E\u71E5", (p) => roomHas(p, ["\u30E9\u30F3\u30C9\u30EA\u30FC"]) ? "\u4ECA\u306E\u9593\u53D6\u308A\u306B\u30E9\u30F3\u30C9\u30EA\u30FC\u3042\u308A" : ""],
      ["d2", "\u30AD\u30C3\u30C1\u30F3\u306E\u901A\u8DEF\u3068\u4F5C\u696D\u30B9\u30DA\u30FC\u30B9", "2\u4EBA\u3067\u7ACB\u3066\u308B\u5E45\u304B\u3001\u98DF\u6D17\u6A5F\u30FB\u30AB\u30C3\u30D7\u30DC\u30FC\u30C9\u30FB\u30B4\u30DF\u7BB1\u306E\u4F4D\u7F6E", "\u30AD\u30C3\u30C1\u30F3|\u30AB\u30C3\u30D7\u30DC\u30FC\u30C9|\u98DF\u6D17|\u901A\u8DEF"],
      ["d3", "\u30B4\u30DF\u306E\u7F6E\u304D\u5834", "\u5BB6\u306E\u4E2D\u3067\u5206\u5225\u3057\u3066\u7F6E\u304F\u6240\u3001\u51FA\u3059\u65E5\u307E\u3067\u5916\u306B\u7F6E\u304F\u6240", "\u30B4\u30DF"],
      ["d4", "\u968E\u6BB5\u3068\u4E0A\u308A\u4E0B\u308A", "3\u968E\u5EFA\u3066\u3067\u6BCE\u65E5\u4F55\u56DE\u4E0A\u308A\u4E0B\u308A\u3059\u308B\u304B\u3002\u6D17\u6FEF\u30FB\u5BDD\u308B\u30FB\u30C8\u30A4\u30EC\u306E\u968E", "\u968E\u6BB5|\u4E0A\u308A\u4E0B\u308A|\u6607\u308A\u964D\u308A|\u30A8\u30EC\u30D9\u30FC\u30BF\u30FC|\u30DB\u30FC\u30E0\u30A8\u30EC\u30D9\u30FC\u30BF\u30FC"]
    ]],
    ["\u6C34\u307E\u308F\u308A", [
      ["m1", "\u30C8\u30A4\u30EC\u306E\u6570\u3068\u5834\u6240", "\u6765\u5BA2\u6642\u306E\u6C17\u307E\u305A\u3055\u3001\u5BDD\u5BA4\u306E\u8FD1\u304F\u306E\u97F3\u3001\u671D\u306E\u6DF7\u96D1", "\u30C8\u30A4\u30EC", (p) => {
        const n = p.floors.flatMap((f) => f.rooms).filter((r) => r.type === "\u30C8\u30A4\u30EC").length;
        return `\u4ECA\u306E\u9593\u53D6\u308A\u306E\u30C8\u30A4\u30EC ${n}\u304B\u6240`;
      }],
      ["m2", "\u6D17\u9762\u6240\u3068\u8131\u8863\u6240\u3092\u5206\u3051\u308B\u304B", "\u5BB6\u65CF\u304C\u304A\u98A8\u5442\u306E\u9593\u3082\u6D17\u9762\u53F0\u3092\u4F7F\u3048\u308B\u304B", "\u6D17\u9762|\u8131\u8863"],
      ["m3", "\u304A\u98A8\u5442\u306E\u5E83\u3055\u30FB\u63DB\u6C17\u30FB\u4E7E\u71E5", "\u6D74\u69FD\u306E\u5927\u304D\u3055\u3001\u6D74\u5BA4\u4E7E\u71E5\u3001\u7A93\u306E\u3042\u308B\u306A\u3057", "\u6D74\u5BA4|\u304A\u98A8\u5442|\u98A8\u5442|\u6D74\u69FD|\u30E6\u30CB\u30C3\u30C8\u30D0\u30B9"]
    ]],
    ["\u97F3\u30FB\u8996\u7DDA", [
      ["p1", "\u5BDD\u5BA4\u30FB\u5B50\u3069\u3082\u90E8\u5C4B\u306E\u97F3", "\u4E0A\u306E\u968E\u306E\u8DB3\u97F3\u3001\u30C8\u30A4\u30EC\u3084\u6D17\u6FEF\u6A5F\u306E\u97F3\u304C\u5BDD\u5BA4\u306B\u97FF\u304B\u306A\u3044\u304B", "\u9632\u97F3|\u906E\u97F3|\u8DB3\u97F3|\u97F3\u304C"],
      ["p2", "\u6765\u5BA2\u306E\u8996\u7DDA", "\u7384\u95A2\u3084\u30EA\u30D3\u30F3\u30B0\u304B\u3089\u898B\u3048\u308B\u7BC4\u56F2\u3002\u6D17\u9762\u6240\u30FB\u30AD\u30C3\u30C1\u30F3\u304C\u4E38\u898B\u3048\u306B\u306A\u3089\u306A\u3044\u304B", "\u8996\u7DDA|\u6765\u5BA2|\u4E38\u898B\u3048"],
      ["p3", "\u8CC3\u8CB8\u90E8\u5206\u3068\u306E\u97F3\u3068\u51FA\u5165\u308A", "\u8CC3\u8CB8\u3068\u4F4F\u307E\u3044\u306E\u9593\u306E\u58C1\u30FB\u5E8A\u3001\u7384\u95A2\u3084\u90F5\u4FBF\u53D7\u3051\u306E\u5206\u3051\u65B9", "\u8CC3\u8CB8|\u5165\u5C45\u8005|\u754C\u58C1|\u906E\u97F3"]
    ]],
    ["\u5916\u307E\u308F\u308A", [
      ["o1", "\u99D0\u8ECA\u5834\u306E\u5E83\u3055\u3068\u51FA\u3057\u3084\u3059\u3055", "\u53F0\u6570\u3001\u30C9\u30A2\u3092\u958B\u3051\u308B\u4F59\u88D5\u3001\u524D\u306E\u9053\u8DEF\u306E\u5E45", "\u99D0\u8ECA|\u30AB\u30FC\u30DD\u30FC\u30C8|\u8ECA\u5EAB|\u8ECA"],
      ["o2", "\u5916\u69CB\u306E\u8CBB\u7528", "\u30D5\u30A7\u30F3\u30B9\u30FB\u571F\u9593\u30B3\u30F3\u30AF\u30EA\u30FC\u30C8\u30FB\u690D\u683D\u304C\u898B\u7A4D\u3082\u308A\u306B\u5165\u3063\u3066\u3044\u308B\u304B", "\u5916\u69CB|\u30D5\u30A7\u30F3\u30B9|\u690D\u683D|\u690D\u6728|\u571F\u9593"],
      ["o3", "\u5BA4\u5916\u6A5F\u30FB\u7D66\u6E6F\u5668\u306E\u4F4D\u7F6E", "\u96A3\u306E\u5BB6\u306E\u7A93\u306E\u524D\u306B\u306A\u3089\u306A\u3044\u304B\u3001\u97F3\u3068\u71B1", "\u5BA4\u5916\u6A5F|\u7D66\u6E6F\u5668"],
      ["o4", "\u5B85\u914D\u30DC\u30C3\u30AF\u30B9\u30FB\u30DD\u30B9\u30C8", "\u7F6E\u304D\u5834\u6240\u3068\u3001\u8CC3\u8CB8\u306E\u5165\u5C45\u8005\u7528\u306E\u5206", "\u5B85\u914D|\u30DD\u30B9\u30C8|\u90F5\u4FBF"],
      ["o5", "\u30D9\u30E9\u30F3\u30C0\u306E\u5E83\u3055\u30FB\u5411\u304D\u30FB\u9632\u6C34", "\u672C\u5F53\u306B\u5E72\u3059\u304B\u3001\u9632\u6C34\u306E\u30E1\u30F3\u30C6\u30CA\u30F3\u30B9\u8CBB\u7528", "\u30D9\u30E9\u30F3\u30C0|\u30D0\u30EB\u30B3\u30CB\u30FC|\u9632\u6C34", (p) => roomHas(p, ["\u30D0\u30EB\u30B3\u30CB\u30FC"]) ? "\u4ECA\u306E\u9593\u53D6\u308A\u306B\u30D0\u30EB\u30B3\u30CB\u30FC\u3042\u308A" : ""]
    ]],
    ["\u8A2D\u5099\u30FB\u6027\u80FD", [
      ["e1", "\u51B7\u6696\u623F\u306E\u52B9\u304D", "\u30A8\u30A2\u30B3\u30F3\u306E\u53F0\u6570\u3068\u4F4D\u7F6E\u3001\u5439\u629C\u3084\u968E\u6BB5\u307E\u308F\u308A\u306E\u5BD2\u3055\u30FB\u6691\u3055", "\u30A8\u30A2\u30B3\u30F3|\u51B7\u6696\u623F|\u7A7A\u8ABF|\u5439\u629C|\u5168\u9928"],
      ["e2", "\u65AD\u71B1\u30FB\u6C17\u5BC6\u306E\u6570\u5024", "UA\u5024\u30FBC\u5024\u3001\u6C17\u5BC6\u6E2C\u5B9A\u3092\u3059\u308B\u304B\u3001\u65AD\u71B1\u6750\u306E\u7A2E\u985E\u3068\u539A\u3055", "\u65AD\u71B1|UA|C\u5024|\u6C17\u5BC6"],
      ["e3", "\u63DB\u6C17\u306E\u65B9\u5F0F", "\u7B2C1\u7A2E\u304B\u7B2C3\u7A2E\u304B\u3001\u30D5\u30A3\u30EB\u30BF\u30FC\u6383\u9664\u306E\u3057\u3084\u3059\u3055", "\u63DB\u6C17"],
      ["e4", "\u5E8A\u6696\u623F\u30FB\u7D66\u6E6F", "\u5E8A\u6696\u623F\u306E\u8981\u5426\u3001\u7D66\u6E6F\u5668\u306E\u7A2E\u985E\uFF08\u30A8\u30B3\u30AD\u30E5\u30FC\u30C8\u306A\u3069\uFF09\u3068\u7F6E\u304D\u5834", "\u5E8A\u6696|\u7D66\u6E6F|\u30A8\u30B3\u30AD\u30E5\u30FC\u30C8|\u30A8\u30B3\u30B8\u30E7\u30FC\u30BA"],
      ["e5", "\u592A\u967D\u5149\u30FB\u84C4\u96FB\u6C60", "\u8F09\u305B\u308B\u304B\u3001\u8F09\u305B\u308B\u306A\u3089\u5BB9\u91CF\u3068\u8CBB\u7528\u3001\u5C4B\u6839\u306E\u5F62", "\u592A\u967D\u5149|\u84C4\u96FB\u6C60|\u30BD\u30FC\u30E9\u30FC|\u30D1\u30CD\u30EB"]
    ]],
    ["\u304A\u91D1\u30FB\u5951\u7D04", [
      ["f1", "\u898B\u7A4D\u3082\u308A\u306E\u300C\u5225\u9014\u300D\u300C\u66AB\u5B9A\u300D", "\u5730\u76E4\u6539\u826F\u30FB\u6C34\u9053\u306E\u5F15\u304D\u8FBC\u307F\u30FB\u8FD1\u96A3\u5BFE\u7B56\u306A\u3069\u3001\u3042\u3068\u3067\u5897\u3048\u308B\u6240\u306E\u91D1\u984D", "\u5225\u9014|\u66AB\u5B9A|\u5730\u76E4\u6539\u826F|\u6C34\u9053\u52A0\u5165"],
      ["f2", "\u30AA\u30D7\u30B7\u30E7\u30F3\u3067\u4E88\u7B97\u3092\u8D85\u3048\u306A\u3044\u304B", "\u6A19\u6E96\u3068\u30AA\u30D7\u30B7\u30E7\u30F3\u306E\u7DDA\u5F15\u304D\u3001\u8FFD\u52A0\u306E\u5408\u8A08", "\u30AA\u30D7\u30B7\u30E7\u30F3|\u8FFD\u52A0|\u4E88\u7B97|\u6A19\u6E96\u4ED5\u69D8"],
      ["f3", "\u5F15\u6E21\u3057\u306E\u6642\u671F\u3068\u5F15\u3063\u8D8A\u3057", "\u4ECA\u306E\u5BB6\u306E\u5BB6\u8CC3\u30FB\u66F4\u65B0\u3001\u5B50\u3069\u3082\u306E\u5B66\u6821\u306E\u533A\u5207\u308A", "\u5F15\u6E21|\u5F15\u304D\u6E21|\u7740\u5DE5|\u7AE3\u5DE5|\u5DE5\u671F"],
      ["f4", "\u4FDD\u8A3C\u3068\u30E1\u30F3\u30C6\u30CA\u30F3\u30B9\u8CBB\u7528", "\u4F55\u5E74\u4FDD\u8A3C\u304B\u3001\u5916\u58C1\u30FB\u9632\u6C34\u306E\u5857\u308A\u76F4\u3057\u306E\u6642\u671F\u3068\u8CBB\u7528", "\u4FDD\u8A3C|\u30E1\u30F3\u30C6\u30CA\u30F3\u30B9|\u70B9\u691C|\u5857\u308A\u76F4"],
      ["f5", "\u9593\u53D6\u308A\u3092\u78BA\u5B9A\u3059\u308B\u6642\u671F", "\u69CB\u9020\u8A08\u7B97\u306E\u3042\u3068\u306E\u5909\u66F4\u306F\u3084\u308A\u76F4\u3057\u8CBB\u7528\u304C\u304B\u304B\u308B", "\u69CB\u9020\u8A08\u7B97|\u30D7\u30E9\u30F3\u78BA\u5B9A|\u5909\u66F4\u5951\u7D04|\u78BA\u5B9A"]
    ]]
  ];
  var chkOnlyOpen = false;
  var roomHas = (p, types) => p.floors.some((f) => f.rooms.some((r) => types.includes(r.type)));
  var chkData = () => {
    var _a;
    return (_a = MT()).meta_check || (_a.meta_check = { id: "meta_check", meta: true, items: {}, updated: 0 });
  };
  var isMeetRec = (m) => m && !m.meta && !String(m.id).startsWith("meta_");
  function regretHits(kw) {
    const re = new RegExp(kw, "i");
    const out = [];
    for (const m of Object.values(MT()).filter(isMeetRec)) {
      const look = [["\u6C7A\u307E\u3063\u305F\u3053\u3068", m.decisions || [], 3], ["\u5BBF\u984C", (m.todos || []).map((t) => (t.done ? "\uFF08\u6E08\uFF09" : "") + t.task), 2], ["\u307E\u3068\u3081", [m.summary, m.memo, ...m.money || [], ...m.pros || [], ...m.cons || [], ...(m.qa || []).flatMap((x) => [x.q, x.a]), ...(m.proposal || []).flatMap((g) => g.points)].filter(Boolean), 1]];
      let best = null;
      for (const [where, arr, w] of look) {
        const t = arr.find((x) => re.test(x));
        if (t && (!best || w > best.w)) best = { where, text: t, w };
      }
      if (!best && m.transcript && re.test(m.transcript)) {
        const i = m.transcript.search(re);
        best = { where: "\u6587\u5B57\u8D77\u3053\u3057", text: m.transcript.slice(Math.max(0, i - 40), i + 60), w: 0 };
      }
      if (best) out.push({ m, ...best });
    }
    return out.sort((a, b) => b.w - a.w || String(b.m.date).localeCompare(String(a.m.date)));
  }
  function renderRegret(box) {
    const C = chkData();
    const items = RG.flatMap(([cat, xs]) => xs.map((x) => ({ cat, id: x[0], title: x[1], hint: x[2], kw: x[3], plan: x[4] })));
    const st = (it) => {
      var _a;
      return ((_a = C.items[it.id]) == null ? void 0 : _a.s) || "";
    };
    const n = { done: items.filter((it) => st(it) === "done").length, na: items.filter((it) => st(it) === "na").length };
    const open = items.length - n.done - n.na;
    const nRec = Object.values(MT()).filter(isMeetRec).length;
    box.innerHTML = `
    <h1 class="pg">\u6253\u3061\u5408\u308F\u305B</h1>
    <div class="subseg"><div class="seg"><button data-mm="rec">\u8A18\u9332</button><button data-mm="chk" class="on">\u5F8C\u6094\u30C1\u30A7\u30C3\u30AF</button></div></div>
    <div class="card"><p style="margin:0">\u5BB6\u3092\u5EFA\u3066\u305F\u4EBA\u304C\u3088\u304F\u300C\u3053\u3053\u3067\u5931\u6557\u3057\u305F\u300D\u3068\u8A00\u3046\u6240\u3067\u3059\u3002<b>\u307E\u3060\u6C7A\u3081\u3066\u3044\u306A\u3044 ${open}\u4EF6</b>\u30FB\u6C7A\u3081\u305F ${n.done}\u4EF6\u30FB\u95A2\u4FC2\u306A\u3057 ${n.na}\u4EF6</p>
      <p class="hint">${nRec ? `\u6253\u3061\u5408\u308F\u305B\u306E\u8A18\u9332${nRec}\u4EF6\u3068\u4ECA\u306E\u9593\u53D6\u308A\u300C${esc(P.name)}\u300D\u304B\u3089\u3001\u8A71\u306B\u51FA\u305F\u6240\u306B\u5370\u3092\u51FA\u3057\u3066\u3044\u307E\u3059\u3002\u8A71\u306B\u51FA\u305F\u3060\u3051\u3067\u306F\u300C\u6C7A\u3081\u305F\u300D\u306B\u306A\u3089\u306A\u3044\u306E\u3067\u3001\u6C7A\u3081\u305F\u3089\u81EA\u5206\u3067\u5370\u3092\u3064\u3051\u3066\u304F\u3060\u3055\u3044\u3002` : "\u6253\u3061\u5408\u308F\u305B\u306E\u8A18\u9332\u3092\u5165\u308C\u308B\u3068\u3001\u8A71\u306B\u51FA\u305F\u6240\u306B\u5370\u304C\u51FA\u307E\u3059\u3002"}</p>
      <div class="btns"><button class="btn pri" id="rgCopy">\u6B21\u306E\u6253\u3061\u5408\u308F\u305B\u3067\u805E\u304F\u3053\u3068\u3092\u30B3\u30D4\u30FC</button><button class="tb ${chkOnlyOpen ? "on" : ""}" id="rgOpen">\u307E\u3060\u6C7A\u3081\u3066\u3044\u306A\u3044\u6240\u3060\u3051</button></div>
      <p class="hint" style="margin-top:8px">\u9805\u76EE\u306F\u4E00\u822C\u7684\u306A\u5BB6\u3065\u304F\u308A\u306E\u6CE8\u610F\u70B9\u3092\u307E\u3068\u3081\u305F\u3082\u306E\u3067\u3059\u3002\u53C2\u8003\uFF1A<a href="${REGRET_SRC.url}" target="_blank" rel="noopener">${esc(REGRET_SRC.name)}</a>\uFF08${esc(REGRET_SRC.top)}\uFF09</p></div>
    ${RG.map(([cat]) => {
      const xs = items.filter((it) => it.cat === cat && (!chkOnlyOpen || !st(it)));
      if (!xs.length) return "";
      return `<div class="card"><h3>${esc(cat)}</h3>${xs.map((it) => {
        var _a;
        const s = st(it), hits = regretHits(it.kw), pl = it.plan ? it.plan(P) : "", note = ((_a = C.items[it.id]) == null ? void 0 : _a.note) || "";
        const h = hits[0];
        return `<div class="rg ${s}"><div class="rgh"><b>${esc(it.title)}</b><span class="rgs">${s === "done" ? "\u6C7A\u3081\u305F" : s === "na" ? "\u95A2\u4FC2\u306A\u3057" : "\u307E\u3060"}</span></div>
          <small class="hint">${esc(it.hint)}</small>
          ${pl ? `<div class="rgi">\u{1F4D0} ${esc(pl)}</div>` : ""}
          ${h ? `<button class="rgi rgm" data-rgm="${esc(h.m.id)}">\u{1F5D2} ${fdate(h.m.date)}${h.m.maker ? `\u30FB${esc(h.m.maker)}` : ""}\u306E${h.where}\uFF1A${esc(h.text.slice(0, 70))}${h.text.length > 70 ? "\u2026" : ""}${hits.length > 1 ? `\uFF08\u307B\u304B${hits.length - 1}\u4EF6\uFF09` : ""}</button>` : ""}
          ${note ? `<div class="rgi">\u270E ${esc(note)}</div>` : ""}
          <div class="mtparts"><button class="tb ${s === "done" ? "on" : ""}" data-rs="${it.id}" data-v="done">\u6C7A\u3081\u305F</button><button class="tb ${s === "na" ? "on" : ""}" data-rs="${it.id}" data-v="na">\u95A2\u4FC2\u306A\u3057</button><button class="tb" data-rn="${it.id}">\u30E1\u30E2</button></div></div>`;
      }).join("")}</div>`;
    }).join("") || `<div class="card"><p class="hint">\u307E\u3060\u6C7A\u3081\u3066\u3044\u306A\u3044\u6240\u306F\u3042\u308A\u307E\u305B\u3093\u3002</p></div>`}`;
    $$("[data-mm]", box).forEach((b) => b.onclick = () => {
      meetMode = b.dataset.mm;
      renderMeets();
    });
    $("#rgOpen").onclick = () => {
      chkOnlyOpen = !chkOnlyOpen;
      renderMeets();
    };
    const save = () => {
      C.updated = Date.now();
      MT().meta_check = C;
      saveDB();
      pushMeet("meta_check");
    };
    $$("[data-rs]", box).forEach((b) => b.onclick = () => {
      var _a, _b;
      const it = (_a = C.items)[_b = b.dataset.rs] || (_a[_b] = {});
      it.s = it.s === b.dataset.v ? "" : b.dataset.v;
      it.at = Date.now();
      save();
      renderMeets();
    });
    $$("[data-rn]", box).forEach((b) => b.onclick = () => {
      var _a, _b;
      const it = (_a = C.items)[_b = b.dataset.rn] || (_a[_b] = {});
      const t = items.find((x) => x.id === b.dataset.rn);
      const md = modal(esc(t.title), `<div class="form"><label>\u30E1\u30E2\uFF08\u6C7A\u3081\u305F\u5185\u5BB9\u30FB\u7406\u7531\u30FB\u805E\u304F\u3053\u3068\uFF09</label><textarea id="rgNote" rows="4">${esc(it.note || "")}</textarea></div>`, [["no", "\u3084\u3081\u308B", ""], ["ok", "\u4FDD\u5B58", "pri"]], (a) => {
        const v = it._tmp;
        delete it._tmp;
        if (a === "ok" && v !== void 0) {
          it.note = v.trim();
          save();
          renderMeets();
        }
      });
      const ta = $("#rgNote", md);
      ta.oninput = () => {
        it._tmp = ta.value;
      };
    });
    $$("[data-rgm]", box).forEach((b) => b.onclick = () => {
      meetBackTo = "chk";
      meetOpen = b.dataset.rgm;
      meetEdit = false;
      renderMeets();
      $("#v-meet .scroll").scrollTop = 0;
    });
    $("#rgCopy").onclick = async () => {
      const lines2 = RG.flatMap(([cat, xs]) => {
        const o = xs.filter((x) => {
          var _a;
          return !((_a = C.items[x[0]]) == null ? void 0 : _a.s);
        });
        return o.length ? [`\u3010${cat}\u3011`, ...o.map((x) => `\u30FB${x[1]}\uFF1A${x[2]}`)] : [];
      });
      const text = `\u6B21\u306E\u6253\u3061\u5408\u308F\u305B\u3067\u78BA\u8A8D\u3057\u305F\u3044\u3053\u3068\uFF08${(/* @__PURE__ */ new Date()).toLocaleDateString("ja-JP", { timeZone: "Asia/Tokyo" })}\uFF09
` + lines2.join("\n");
      try {
        await navigator.clipboard.writeText(text);
        toast(`\u307E\u3060\u6C7A\u3081\u3066\u3044\u306A\u3044${open}\u4EF6\u3092\u30B3\u30D4\u30FC\u3057\u307E\u3057\u305F`);
      } catch {
        modal("\u30B3\u30D4\u30FC\u3067\u304D\u307E\u305B\u3093\u3067\u3057\u305F", `<p class="hint">\u4E0B\u306E\u6587\u3092\u9577\u62BC\u3057\u3067\u30B3\u30D4\u30FC\u3057\u3066\u304F\u3060\u3055\u3044\u3002</p><textarea style="width:100%;min-height:200px">${esc(text)}</textarea>`);
      }
    };
  }
  async function notionImportFlow() {
    if (!session) return toast("\u53D6\u308A\u8FBC\u3080\u306B\u306F\u30ED\u30B0\u30A4\u30F3\u304C\u5FC5\u8981\u3067\u3059\uFF08\u53F3\u4E0A\u306E\u2699\uFE0E\uFF09", "ng");
    if (!await ensureMember()) return;
    busy("Notion\u306E\u8B70\u4E8B\u9332\u3092\u63A2\u3057\u3066\u3044\u307E\u3059\u2026");
    let pages = [];
    try {
      pages = (await callAI({ action: "notionList" })).pages || [];
      unbusy();
    } catch (e) {
      unbusy();
      return toast("Notion\u3092\u8AAD\u3081\u307E\u305B\u3093\u3067\u3057\u305F\uFF1A" + e.message, "ng");
    }
    const have = new Map(Object.values(MT()).filter((m2) => m2.notion_id).map((m2) => [m2.notion_id, m2]));
    const fresh = pages.filter((p) => !have.has(p.id));
    const m = modal(
      "Notion\u304B\u3089\u53D6\u308A\u8FBC\u3080",
      `
    <p class="hint">\u8B70\u4E8B\u9332\u30A2\u30D7\u30EA\u306ENotion\u30C7\u30FC\u30BF\u30D9\u30FC\u30B9\u304B\u3089\u3001\u5BB6\u3065\u304F\u308A\u306E\u6253\u3061\u5408\u308F\u305B\uFF08\u30CF\u30A6\u30B9\u30E1\u30FC\u30AB\u30FC\u540D\u3084\u300C\u898B\u7A4D\u300D\u300C\u9593\u53D6\u308A\u300D\u306A\u3069\u304C\u30BF\u30A4\u30C8\u30EB\u306B\u3042\u308B\u3082\u306E\uFF09\u3060\u3051\u3092\u51FA\u3057\u3066\u3044\u307E\u3059\u3002\u4ED5\u4E8B\u306E\u8B70\u4E8B\u9332\u306F\u51FA\u3057\u307E\u305B\u3093\u3002</p>
    ${pages.length ? `<div class="mtpick">${pages.map((p) => `<label><input type="checkbox" data-pg="${esc(p.id)}" ${have.has(p.id) ? "" : "checked"}><span><small>${fdate(p.date)}${p.maker ? `\u30FB${esc(p.maker)}` : ""}\u30FB\u9332\u97F3 ${p.audio}\u672C${have.has(p.id) ? "\u30FB<b>\u53D6\u308A\u8FBC\u307F\u6E08\u307F\uFF08\u9078\u3076\u3068\u5165\u308C\u76F4\u3057\u307E\u3059\uFF09</b>" : ""}</small><b>${esc(p.title)}</b></span></label>`).join("")}</div>` : `<p>\u5BB6\u3065\u304F\u308A\u306E\u6253\u3061\u5408\u308F\u305B\u306F\u898B\u3064\u304B\u308A\u307E\u305B\u3093\u3067\u3057\u305F\u3002</p>`}
    <div class="form" style="margin-top:10px"><label>\u4E00\u89A7\u306B\u306A\u3044\u30DA\u30FC\u30B8\u306F\u3001Notion\u306E\u30DA\u30FC\u30B8\u306EURL\u3092\u8CBC\u3063\u3066\u53D6\u308A\u8FBC\u3081\u307E\u3059</label><input id="pgUrl" placeholder="https://www.notion.so/\u2026"></div>
    <label style="display:flex;gap:8px;align-items:center;margin-top:10px;font-size:13px"><input type="checkbox" id="pgAudio" checked>\u9332\u97F3\u3082\u4E00\u7DD2\u306B\u5199\u3059\uFF081\u672C\u305A\u3064\u5199\u3059\u306E\u3067\u5C11\u3057\u6642\u9593\u304C\u304B\u304B\u308A\u307E\u3059\uFF09</label>`,
      [["no", "\u3084\u3081\u308B", ""], ["go", `\u53D6\u308A\u8FBC\u3080`, "pri"]],
      async (a) => {
        if (a !== "go") return;
        const ids = [.../* @__PURE__ */ new Set([...$$("[data-pg]", m).filter((c) => c.checked).map((c) => c.dataset.pg), ...($("#pgUrl", m).value.match(/[0-9a-f]{32}/i) || [])[0] ? [$("#pgUrl", m).value.match(/[0-9a-f]{32}/i)[0].toLowerCase()] : []])];
        const withAudio = $("#pgAudio", m).checked;
        if (!ids.length) return toast("\u53D6\u308A\u8FBC\u3080\u30DA\u30FC\u30B8\u3092\u9078\u3093\u3067\u304F\u3060\u3055\u3044", "ng");
        busy("\u53D6\u308A\u8FBC\u3093\u3067\u3044\u307E\u3059\u2026");
        let ok = 0;
        const done = [];
        try {
          for (let k = 0; k < ids.length; k++) {
            busyMsg(`\u672C\u6587\u3092\u8AAD\u3093\u3067\u3044\u307E\u3059\u2026\uFF08${k + 1}/${ids.length}\uFF09`);
            const { meeting: x } = await callAI({ action: "notionImport", page: ids[k] });
            const old = have.get(x.notion_id);
            const id = (old == null ? void 0 : old.id) || "n_" + x.notion_id;
            const keepDone = new Map(((old == null ? void 0 : old.todos) || []).map((t) => [t.task, t.done]));
            const audio = x.audio.map((a2) => {
              const o = ((old == null ? void 0 : old.audio) || []).find((b) => !b.user && b.i === a2.i && b.path);
              return o ? { ...a2, path: o.path, size: o.size } : a2;
            });
            const userAudio = ((old == null ? void 0 : old.audio) || []).filter((b) => b.user);
            const mt = { ...old || {}, ...x, id, maker: (old == null ? void 0 : old.updated2) ? old.maker : x.maker, todos: x.todos.map((t) => ({ ...t, done: keepDone.has(t.task) ? keepDone.get(t.task) : t.done })), audio: [...audio, ...userAudio], memo: (old == null ? void 0 : old.memo) || "" };
            meetTouch(mt);
            done.push(mt);
            ok++;
          }
          unbusy();
          if (withAudio) for (const mt of done) await copyAudio(mt, true);
          toast(`${ok}\u4EF6\u306E\u6253\u3061\u5408\u308F\u305B\u3092\u53D6\u308A\u8FBC\u307F\u307E\u3057\u305F`);
          renderMeets();
        } catch (e) {
          unbusy();
          toast(`${ok}\u4EF6\u307E\u3067\u53D6\u308A\u8FBC\u307F\u307E\u3057\u305F\u3002\u7D9A\u304D\u306F\u6B62\u307E\u308A\u307E\u3057\u305F\uFF1A${e.message}`, "ng");
          renderMeets();
        }
      }
    );
    if (!fresh.length && pages.length) $(".mb", m).insertAdjacentHTML("afterbegin", `<p class="hint"><b>\u65B0\u3057\u3044\u6253\u3061\u5408\u308F\u305B\u306F\u3042\u308A\u307E\u305B\u3093\u3002</b></p>`);
  }
  async function copyAudio(m, quiet = false) {
    const todo = (m.audio || []).filter((a) => !a.path && !a.user && a.i != null);
    if (!todo.length || !m.notion_id) return;
    busy(`\u9332\u97F3\u3092\u5199\u3057\u3066\u3044\u307E\u3059\u2026\uFF08${m.title.slice(0, 16)}\uFF09`);
    let n = 0;
    try {
      for (const a of todo) {
        busyMsg(`\u9332\u97F3\u3092\u5199\u3057\u3066\u3044\u307E\u3059\u2026 ${++n}/${todo.length}\uFF08${m.title.slice(0, 16)}\uFF09`);
        const r = await callAI({ action: "notionAudio", page: m.notion_id, meeting: m.id, index: a.i });
        a.path = r.path;
        a.size = r.size;
        meetTouch(m);
      }
      unbusy();
      if (!quiet) toast("\u9332\u97F3\u3092\u5199\u3057\u307E\u3057\u305F");
    } catch (e) {
      unbusy();
      toast(`\u9332\u97F3\u306F ${n - 1}/${todo.length} \u672C\u307E\u3067\u5199\u3057\u307E\u3057\u305F\u3002\u300CNotion\u304B\u3089\u9332\u97F3\u3092\u5199\u3059\u300D\u3067\u7D9A\u304D\u304C\u3067\u304D\u307E\u3059\uFF1A${e.message}`, "ng");
    }
    if (view === "meet") renderMeets();
  }
  var lastMode = "plan";
  var lastCheck = "num";
  var lastBoard = "board";
  function setView(v) {
    if (v === "plan" || v === "3d") lastMode = v;
    if (v === "3d" && view !== "3d") {
      o3.levels = cur + 1;
      $$("#lvSeg button").forEach((x) => x.classList.toggle("on", +x.dataset.l === o3.levels));
    }
    view = v;
    closeMenu();
    $$(".view").forEach((x) => x.classList.toggle("on", x.id === "v-" + v));
    if (v === "num" || v === "chk" || v === "lay") lastCheck = v;
    if (v === "board" || v === "paint") lastBoard = v;
    const tab = v === "3d" ? "plan" : v === "num" || v === "chk" || v === "lay" ? "check" : v === "paint" ? "board" : v;
    $$(".subseg [data-sub]").forEach((b) => b.classList.toggle("on", b.dataset.sub === v));
    document.body.dataset.view = v;
    $("#setBtn").classList.toggle("on", v === "set");
    $$("#tabbar button").forEach((b) => b.classList.toggle("on", b.dataset.v === tab));
    $$("#modeCtl [data-mode]").forEach((b) => b.classList.toggle("on", b.dataset.mode === v));
    if (v !== "3d") {
      V3 == null ? void 0 : V3.stop();
      if ((V3 == null ? void 0 : V3.mode) === "walk") exitWalk();
    }
    if (v === "plan") {
      if (!V.fitted) fit();
      else renderPlan();
      renderTray();
    }
    if (v === "3d") requestAnimationFrame(show3d);
    if (v === "num") renderNums();
    if (v === "chk") {
      if (P.review) P.review.stale = P.review.ver !== P.updated;
      renderChecks();
    }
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
  function closeMenu() {
    $("#menu").classList.add("hidden");
  }
  $("#moreBtn").onclick = (e) => {
    e.stopPropagation();
    $("#menu").classList.toggle("hidden");
  };
  document.addEventListener("pointerdown", (e) => {
    if (!e.target.closest("#menu,#moreBtn")) closeMenu();
  });
  $("#mUnder").onclick = () => {
    setView("plan");
    showSheet("under");
  };
  $("#mPng").onclick = () => {
    closeMenu();
    exportPNG();
  };
  $$(".stabs button[data-s]").forEach((b) => b.onclick = () => showSheet(b.dataset.s));
  $("#grip").onclick = () => {
    const s = $("#sheet");
    s.classList.toggle("min");
    $("#grip").textContent = s.classList.contains("min") ? "\u25B4" : "\u25BE";
  };
  $("#undoBtn").onclick = undo;
  $("#redoBtn").onclick = redo;
  $("#ghostBtn").onclick = (e) => {
    ghost = !ghost;
    e.currentTarget.classList.toggle("on", ghost);
    renderPlan();
    closeMenu();
  };
  $("#snapBtn").onclick = (e) => {
    snapOn = !snapOn;
    e.currentTarget.classList.toggle("on", snapOn);
    closeMenu();
    toast(snapOn ? "910mm\uFF08\u534A\u9593455mm\uFF09\u306E\u30DE\u30B9\u76EE\u306B\u305D\u308D\u3048\u307E\u3059" : "\u81EA\u7531\u306B\u52D5\u304B\u305B\u307E\u3059\uFF081cm\u5358\u4F4D\uFF09");
  };
  $("#furnBtn").onclick = toggleFurn;
  $("#fitBtn").onclick = () => {
    closeMenu();
    fit();
  };
  $("#zoomIn").onclick = () => {
    const b = svg.getBoundingClientRect();
    zoomAt(b.left + b.width / 2, b.top + b.height / 2, 1.25);
  };
  $("#zoomOut").onclick = () => {
    const b = svg.getBoundingClientRect();
    zoomAt(b.left + b.width / 2, b.top + b.height / 2, 0.8);
  };
  $("#planBtn").onclick = () => openPlanSheet();
  window.addEventListener("pagehide", () => {
    saveDB(true);
    pushDirty();
  });
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "hidden") {
      saveDB(true);
      pushDirty();
    } else if (session) pullAll();
  });
  setInterval(() => {
    if (session && member && document.visibilityState === "visible" && !drag && !document.querySelector(".modal,.busy")) pullAll();
  }, 6e4);
  var EQ = initEquip({
    $,
    $$,
    esc,
    toast,
    busy,
    busyMsg,
    unbusy,
    modal,
    ensureMember,
    uid,
    saveDB,
    imgToJpeg,
    loadPdfJs,
    setSync,
    DB,
    P: () => P,
    view: () => view,
    sb: () => sb,
    session: () => session,
    member: () => member
  });
  var ES = initEstimate({
    $,
    $$,
    esc,
    toast,
    busy,
    busyMsg,
    unbusy,
    modal,
    ensureMember,
    uid,
    saveDB,
    imgToJpeg,
    loadPdfJs,
    setSync,
    DB,
    view: () => view,
    sb: () => sb,
    session: () => session,
    member: () => member
  });
  var LC = initLandCheck({ $, $$, esc, toast, busy, unbusy, modal, touch, changed, ZONES, sb: () => sb });
  var BD = initBoard({
    $,
    $$,
    esc,
    toast,
    busy,
    busyMsg,
    unbusy,
    modal,
    ensureMember,
    uid,
    saveDB,
    setSync,
    DB,
    view: () => view,
    sb: () => sb,
    session: () => session,
    member: () => member
  });
  var PT = initPaint({
    $,
    $$,
    esc,
    toast,
    busy,
    busyMsg,
    unbusy,
    modal,
    ensureMember,
    uid,
    saveDB,
    setSync,
    DB,
    view: () => view,
    sb: () => sb,
    session: () => session,
    member: () => member
  });
  var LY = initLayout({
    $,
    $$,
    esc,
    toast,
    busy,
    unbusy,
    touch,
    P: () => P,
    cur: () => cur,
    sb: () => sb,
    renderPlan,
    goto: (fi, go) => {
      setFloor(fi);
      if (go) sel = { t: go.t, id: go.id };
      setView("plan");
      renderPlan();
      if (go) {
        renderSel();
        showSheet("sel");
      }
    }
  });
  window.__LY = LY;
  renderPickers();
  updUndo();
  $("#planName").textContent = P.name;
  ["ghostBtn", "snapBtn", "furnBtn"].forEach((id) => $("#" + id).classList.add("on"));
  document.body.dataset.view = view;
  renderFloorUI();
  renderChips();
  renderSel();
  renderTray();
  renderCkDot();
  requestAnimationFrame(fit);
  initAuth();
  if ("serviceWorker" in navigator && location.protocol === "https:" && !location.hostname.endsWith("claude.ai")) navigator.serviceWorker.register("sw.js").catch(() => {
  });
  window.__hb = { get P() {
    return P;
  }, INV, stats, runChecks, setView, setFloor, planFromAIWith, applyResult, readResult, CUSTOM, DB, addFurn, renderFurnPane, startWalk, furnPreview, modal };
})();
