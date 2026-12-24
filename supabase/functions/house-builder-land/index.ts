// House builder の「土地まるごとチェック」用 Edge Function（house-builder・house-builder-equip とは別）
// ・landCheck：住所（または緯度経度）から、公的に使えるデータを集めて1枚にまとめる
//   - 位置：国土地理院 住所検索・逆ジオコーダー、標高（地理院の標高API）
//   - 水害・土砂：重ねるハザードマップのタイル（洪水・内水・高潮・津波・家屋倒壊・浸水継続・土砂災害警戒区域）を、その地点の色で読む
//   - 地盤・地震：J-SHIS（防災科研）の表層地盤（微地形区分・揺れやすさ）と、30年以内に震度6弱以上の確率
//   - 用途地域・学区など：不動産情報ライブラリ（国交省）。APIキー REINFOLIB_API_KEY があるときだけ
//   - まわりの音・暮らし：OpenStreetMap（Overpass API）から線路・幹線道路・空港・駅・店など
//   取れなかった項目は「取れなかった」として返し、確かめる公式ページのリンクを付ける
// 使う Secrets：ALLOWED_EMAIL、FAMILY_EMAILS、HB_ALLOWED_EMAILS（house-builder と共用）、REINFOLIB_API_KEY（任意）
// 調べた住所は保存しない（保存はアプリ側で、ログインした家族の案の中だけ）

import { createClient } from "npm:@supabase/supabase-js@2";
import UPNG from "npm:upng-js@2.1.0";

const norm = (k: string) => k.toUpperCase().replace(/[^A-Z0-9]/g, "");
function env(name: string, ...aliases: string[]): string {
  const wanted = new Set([name, ...aliases].map(norm));
  for (const [k, v] of Object.entries(Deno.env.toObject())) {
    if (wanted.has(norm(k))) return v.trim().replace(/^["']|["']$/g, "").trim();
  }
  return "";
}
const ALLOWED_EMAIL = env("ALLOWED_EMAIL").toLowerCase();
const FAMILY = `${env("HB_ALLOWED_EMAILS")},${env("FAMILY_EMAILS")}`.toLowerCase().split(/[,\s]+/).filter(Boolean);
const ALLOWED = new Set([ALLOWED_EMAIL, ...FAMILY].filter(Boolean));
const REINFO_KEY = env("REINFOLIB_API_KEY", "REINFOLIB_KEY", "FUDOUSAN_API_KEY");
const SUPABASE_URL = Deno.env.get("SUPABASE_URL") ?? "";
const SERVICE_KEY = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") ?? "";
const admin = createClient(SUPABASE_URL, SERVICE_KEY, { auth: { persistSession: false } });
const UA = { "User-Agent": "house-builder-land/1.0 (personal app)" };

const CORS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};
const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { ...CORS, "Content-Type": "application/json; charset=utf-8" } });
class HttpError extends Error { constructor(public status: number, message: string) { super(message); } }

async function whoami(req: Request): Promise<string> {
  if (!ALLOWED_EMAIL) throw new HttpError(500, "ALLOWED_EMAIL が設定されていません");
  const jwt = (req.headers.get("Authorization") ?? "").replace(/^Bearer\s+/i, "");
  if (!jwt) throw new HttpError(401, "ログインしてください");
  const { data, error } = await admin.auth.getUser(jwt);
  if (error || !data?.user) throw new HttpError(401, "ログインの期限が切れました。もう一度ログインしてください");
  if (!ALLOWED.has((data.user.email ?? "").toLowerCase())) throw new HttpError(403, "このアカウントでは使えません");
  return data.user.id;
}
async function mustMember(uid: string) {
  const { data } = await admin.from("hb_members").select("user_id").eq("user_id", uid).maybeSingle();
  if (!data) throw new HttpError(403, "家族の登録がまだです。アプリを開き直してください");
}

// ── 小道具 ──
async function getJSON(url: string, init: RequestInit = {}, ms = 12000) {
  const r = await fetch(url, { ...init, headers: { ...UA, ...(init.headers || {}) }, signal: AbortSignal.timeout(ms) });
  if (!r.ok) throw new Error(`HTTP ${r.status}`);
  return await r.json();
}
function tileOf(lat: number, lon: number, z: number) {
  const n = 2 ** z, rad = lat * Math.PI / 180;
  const fx = (lon + 180) / 360 * n;
  const fy = (1 - Math.log(Math.tan(rad) + 1 / Math.cos(rad)) / Math.PI) / 2 * n;
  const x = Math.floor(fx), y = Math.floor(fy);
  return { z, x, y, px: Math.min(255, Math.floor((fx - x) * 256)), py: Math.min(255, Math.floor((fy - y) * 256)) };
}
function dist(lat1: number, lon1: number, lat2: number, lon2: number) {
  const R = 6371000, r = Math.PI / 180;
  const a = Math.sin((lat2 - lat1) * r / 2) ** 2 + Math.cos(lat1 * r) * Math.cos(lat2 * r) * Math.sin((lon2 - lon1) * r / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(a));
}
function inRing(lon: number, lat: number, ring: number[][]) {
  let inside = false;
  for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
    const [xi, yi] = ring[i], [xj, yj] = ring[j];
    if ((yi > lat) !== (yj > lat) && lon < (xj - xi) * (lat - yi) / (yj - yi) + xi) inside = !inside;
  }
  return inside;
}
// deno-lint-ignore no-explicit-any
function inGeom(lon: number, lat: number, g: any): boolean {
  if (!g) return false;
  if (g.type === "Polygon") return inRing(lon, lat, g.coordinates[0]) && !g.coordinates.slice(1).some((h: number[][]) => inRing(lon, lat, h));
  if (g.type === "MultiPolygon") return g.coordinates.some((p: number[][][]) => inGeom(lon, lat, { type: "Polygon", coordinates: p }));
  return false;
}

// ── 位置 ──
async function geocode(address: string) {
  const d = await getJSON(`https://msearch.gsi.go.jp/address-search/AddressSearch?q=${encodeURIComponent(address)}`);
  if (!Array.isArray(d) || !d.length) throw new HttpError(400, "住所から場所を見つけられませんでした。番地まで入れるか、地図で場所を選んでください");
  const f = d[0];
  return { lon: +f.geometry.coordinates[0], lat: +f.geometry.coordinates[1], title: String(f.properties?.title ?? address), candidates: d.length };
}
async function reverse(lat: number, lon: number) {
  try {
    const d = await getJSON(`https://mreversegeocoder.gsi.go.jp/reverse-geocoder/LonLatToAddress?lat=${lat}&lon=${lon}`);
    return { muniCd: String(d?.results?.muniCd ?? ""), town: String(d?.results?.lv01Nm ?? "") };
  } catch { return { muniCd: "", town: "" }; }
}
async function elevation(lat: number, lon: number) {
  const d = await getJSON(`https://cyberjapandata2.gsi.go.jp/general/dem/scripts/getelevation.php?lon=${lon}&lat=${lat}&outtype=JSON`);
  const e = parseFloat(d?.elevation);
  return isFinite(e) ? { m: e, src: String(d?.hsrc ?? "") } : null;
}

// ── ハザード（重ねるハザードマップのタイルの色） ──
type Leg = [string, [number, number, number]][];
const FLOOD: Leg = [["0.5m未満", [247, 245, 169]], ["0.5〜3m", [255, 216, 192]], ["3〜5m", [255, 183, 183]], ["5〜10m", [255, 145, 145]], ["10〜20m", [242, 133, 201]], ["20m以上", [220, 122, 220]]];
const TSUNAMI: Leg = [["0.3m未満", [255, 255, 179]], ["0.3〜0.5m", [247, 245, 169]], ["0.5〜1m", [248, 225, 166]], ["1〜3m", [255, 216, 192]], ["3〜5m", [255, 183, 183]], ["5〜10m", [255, 145, 145]], ["10〜20m", [242, 133, 201]], ["20m以上", [220, 122, 220]]];
const KEIZOKU: Leg = [["12時間未満", [160, 210, 255]], ["12時間〜1日", [0, 65, 255]], ["1日〜3日", [0, 0, 160]], ["3日〜1週間", [80, 0, 140]], ["1週間〜2週間", [130, 0, 160]], ["2週間〜4週間", [180, 0, 104]], ["4週間以上", [96, 0, 64]]];
const DOSHA: Leg = [["警戒区域（イエロー）", [255, 230, 0]], ["特別警戒区域（レッド）", [200, 40, 40]]];
const LAYERS = [
  { key: "flood", label: "洪水（川があふれたとき・想定最大）", path: "01_flood_l2_shinsuishin_data", leg: FLOOD, kind: "depth" },
  { key: "naisui", label: "内水（大雨で下水があふれたとき）", path: "02_naisui_data", leg: FLOOD, kind: "depth" },
  { key: "keizoku", label: "浸水が続く時間", path: "01_flood_l2_keizoku_data", leg: KEIZOKU, kind: "time" },
  { key: "hanran", label: "家屋倒壊のおそれ（氾濫流）", path: "01_flood_l2_kaokutoukai_hanran_data", leg: null, kind: "area" },
  { key: "kagan", label: "家屋倒壊のおそれ（川岸がけずられる）", path: "01_flood_l2_kaokutoukai_kagan_data", leg: null, kind: "area" },
  { key: "takashio", label: "高潮", path: "03_hightide_l2_shinsuishin_data", leg: FLOOD, kind: "depth" },
  { key: "tsunami", label: "津波", path: "04_tsunami_newlegend_data", leg: TSUNAMI, kind: "depth" },
  { key: "doseki", label: "土砂災害（土石流）", path: "05_dosekiryukeikaikuiki", leg: DOSHA, kind: "dosha" },
  { key: "kyukei", label: "土砂災害（がけ崩れ・急傾斜地）", path: "05_kyukeishakeikaikuiki", leg: DOSHA, kind: "dosha" },
  { key: "jisuberi", label: "土砂災害（地すべり）", path: "05_jisuberikeikaikuiki", leg: DOSHA, kind: "dosha" },
] as const;
function nearest(leg: Leg, c: number[]) {
  let best = leg[0], bd = Infinity;
  for (const l of leg) { const d = (l[1][0] - c[0]) ** 2 + (l[1][1] - c[1]) ** 2 + (l[1][2] - c[2]) ** 2; if (d < bd) { bd = d; best = l; } }
  return { name: best[0], idx: leg.indexOf(best), d: Math.sqrt(bd) };
}
// その地点のまわり（半径 r ピクセル）で一番濃い色を拾う（境目のずれを少し吸収）
async function pixelAt(path: string, lat: number, lon: number, z: number) {
  const t = tileOf(lat, lon, z);
  const url = `https://disaportaldata.gsi.go.jp/raster/${path}/${t.z}/${t.x}/${t.y}.png`;
  const r = await fetch(url, { headers: UA, signal: AbortSignal.timeout(10000) });
  if (r.status === 404) return { none: true };
  if (!r.ok) throw new Error(`HTTP ${r.status}`);
  const buf = await r.arrayBuffer();
  const img = UPNG.decode(buf);
  const rgba = new Uint8Array(UPNG.toRGBA8(img)[0]);
  const at = (x: number, y: number) => { const i = (y * img.width + x) * 4; return [rgba[i], rgba[i + 1], rgba[i + 2], rgba[i + 3]]; };
  const c = at(t.px, t.py);
  if (c[3] > 40) return { none: false, rgb: c.slice(0, 3), near: false };
  // 真上が空でも、すぐそば（約10m以内）に区域があれば知らせる
  for (let dy = -4; dy <= 4; dy++) for (let dx = -4; dx <= 4; dx++) {
    const x = t.px + dx, y = t.py + dy; if (x < 0 || y < 0 || x > 255 || y > 255) continue;
    const q = at(x, y); if (q[3] > 40) return { none: false, rgb: q.slice(0, 3), near: true };
  }
  return { none: true };
}
// deno-lint-ignore no-explicit-any
async function hazards(lat: number, lon: number): Promise<any[]> {
  return await Promise.all(LAYERS.map(async (L) => {
    try {
      const p = await pixelAt(L.path, lat, lon, 17).catch(() => pixelAt(L.path, lat, lon, 16));
      if (p.none) return { key: L.key, label: L.label, value: "区域外", level: "ok" };
      const near = p.near ? "（すぐそばまで区域。境目なので公式の地図で確かめてください）" : "";
      if (!L.leg) return { key: L.key, label: L.label, value: p.near ? "すぐそばが区域" : "区域内", level: p.near ? "warn" : "ng", note: near };
      const n = nearest(L.leg as Leg, p.rgb!);
      let level = "warn";
      if (L.kind === "depth") level = n.idx >= 1 ? "ng" : "warn";
      if (L.kind === "time") level = n.idx >= 2 ? "ng" : "warn";
      if (L.kind === "dosha") level = n.idx === 1 ? "ng" : "warn";
      if (p.near) level = "warn";
      const pre = L.kind === "depth" ? "浸水の深さ " : L.kind === "time" ? "" : "";
      return { key: L.key, label: L.label, value: `${p.near ? "すぐそば：" : ""}${pre}${n.name}`, level, note: (n.d > 60 ? "（色から読んだ目安）" : "") + near };
    } catch (e) {
      return { key: L.key, label: L.label, value: "取れなかった", level: "fail", note: String(e instanceof Error ? e.message : e) };
    }
  }));
}

// ── 地盤・地震（J-SHIS） ──
const JCODE: Record<number, [string, string]> = {
  1: ["山地", "固い"], 2: ["山麓地", "ふつう"], 3: ["丘陵", "固い"], 4: ["火山地", "固い"], 5: ["火山山麓地", "ふつう"], 6: ["火山性丘陵", "固い"],
  7: ["岩石台地", "固い"], 8: ["砂礫質台地", "固い"], 9: ["ローム台地", "固い"], 10: ["谷底低地", "やわらかめ"], 11: ["扇状地", "ふつう"],
  12: ["自然堤防", "やわらかめ"], 13: ["後背湿地", "やわらかい"], 14: ["旧河道", "やわらかい"], 15: ["三角州・海岸低地", "やわらかい"],
  16: ["砂州・砂礫州", "やわらかめ"], 17: ["砂丘", "やわらかめ"], 18: ["砂州・砂丘間低地", "やわらかい"], 19: ["干拓地", "やわらかい"],
  20: ["埋立地", "やわらかい"], 21: ["磯・岩礁", "固い"], 22: ["河原", "やわらかめ"], 23: ["河道", "やわらかい"], 24: ["湖沼", "やわらかい"],
};
const LIQ = new Set([12, 13, 14, 15, 16, 17, 18, 19, 20, 22, 23, 24]);
// deno-lint-ignore no-explicit-any
async function jshis(lat: number, lon: number): Promise<any[]> {
  // deno-lint-ignore no-explicit-any
  const out: any[] = [];
  try {
    const d = await getJSON(`https://www.j-shis.bosai.go.jp/map/api/sstrct/V3/meshinfo.geojson?position=${lon},${lat}&epsg=4326`);
    const p = d?.features?.[0]?.properties || {};
    const j = parseInt(p.JCODE), arv = parseFloat(p.ARV), avs = parseFloat(p.AVS);
    if (JCODE[j]) out.push({ key: "landform", label: "土地のなりたち（微地形）", value: `${JCODE[j][0]}（地盤は${JCODE[j][1]}）`, level: JCODE[j][1] === "やわらかい" ? "ng" : JCODE[j][1] === "やわらかめ" ? "warn" : "ok",
      note: LIQ.has(j) ? "液状化が起きやすい地形のなかま。市区町村の液状化マップも見てください" : "" });
    else out.push({ key: "landform", label: "土地のなりたち（微地形）", value: "取れなかった", level: "fail" });
    if (isFinite(arv)) out.push({ key: "arv", label: "地震の揺れやすさ（表層地盤増幅率）", value: `${arv.toFixed(2)}${arv >= 2 ? "（揺れやすい）" : arv >= 1.6 ? "（やや揺れやすい）" : "（揺れにくい方）"}`, level: arv >= 2 ? "ng" : arv >= 1.6 ? "warn" : "ok",
      note: `1.6以上でやや揺れやすい、2.0以上で揺れやすいと言われます${isFinite(avs) ? `。地表から30mの固さ AVS30 は ${Math.round(avs)}m/秒` : ""}（250mの区画ごとの値）` });
  } catch (e) {
    out.push({ key: "landform", label: "土地のなりたち・揺れやすさ", value: "取れなかった", level: "fail", note: String(e instanceof Error ? e.message : e) });
  }
  let prob = null;
  for (const y of ["Y2024", "Y2023", "Y2022", "Y2020"]) {
    try {
      const d = await getJSON(`https://www.j-shis.bosai.go.jp/map/api/pshm/${y}/AVR/TTL_MTTL/meshinfo.geojson?position=${lon},${lat}&epsg=4326&attr=T30_I60_PS`, {}, 8000);
      const v = parseFloat(d?.features?.[0]?.properties?.T30_I60_PS);
      if (isFinite(v)) { prob = { v, y: y.slice(1) }; break; }
    } catch { /* 次の年版 */ }
  }
  if (prob) { const pct = prob.v * 100; out.push({ key: "quake", label: "30年以内に震度6弱以上の揺れ", value: `${pct >= 10 ? Math.round(pct) : pct.toFixed(1)}%`, level: pct >= 26 ? "ng" : pct >= 6 ? "warn" : "ok", note: `確率が26%以上は「非常に高い」と言われる区分（地震本部 ${prob.y}年版の予測）` }); }
  else out.push({ key: "quake", label: "30年以内に震度6弱以上の揺れ", value: "取れなかった", level: "fail" });
  return out;
}

// ── 不動産情報ライブラリ（用途地域・学区など。キーがあるときだけ） ──
const REINFO = [
  { id: "XKT002", key: "zone", label: "用途地域" },
  { id: "XKT014", key: "firezone", label: "防火・準防火地域" },
  { id: "XKT004", key: "es", label: "小学校区" },
  { id: "XKT005", key: "js", label: "中学校区" },
  { id: "XKT024", key: "morido", label: "大規模盛土造成地" },
  { id: "XKT016", key: "kiken", label: "災害危険区域" },
];
// deno-lint-ignore no-explicit-any
function propsText(id: string, p: any): { value: string; extra: Record<string, string> } {
  // deno-lint-ignore no-explicit-any
  const s = (k: string) => (p?.[k] ?? "") as any;
  if (id === "XKT002") {
    const name = s("use_area_ja") || s("youto_ja") || "";
    const kp = String(s("u_building_coverage_ratio_ja") || "").replace(/[^0-9.]/g, ""), yp = String(s("u_floor_area_ratio_ja") || "").replace(/[^0-9.]/g, "");
    return { value: [name, kp && `建蔽率${kp}%`, yp && `容積率${yp}%`].filter(Boolean).join("・"), extra: { zone: String(name), kenpei: kp, youseki: yp } };
  }
  // ほかは「_ja」の文字や「〜学校」などの名前を拾う
  const vals = Object.entries(p || {}).filter(([k, v]) => typeof v === "string" && v && (/_ja$/.test(k) || /(学校|地域|区域|盛土)/.test(v as string)))
    .map(([, v]) => String(v)).filter((v) => !/^(\d+|[-‐])$/.test(v));
  const school = vals.find((v) => /学校/.test(v));
  return { value: school || vals.slice(0, 2).join("・") || "区域内", extra: {} };
}
// deno-lint-ignore no-explicit-any
async function reinfo(lat: number, lon: number): Promise<{ items: any[]; fill: Record<string, string> }> {
  const fill: Record<string, string> = {};
  if (!REINFO_KEY) return { items: REINFO.map((r) => ({ key: r.key, label: r.label, value: "取れなかった", level: "fail", note: "不動産情報ライブラリのAPIキーが未設定" })), fill };
  const t = tileOf(lat, lon, 15);
  const items = await Promise.all(REINFO.map(async (r) => {
    try {
      const d = await getJSON(`https://www.reinfolib.mlit.go.jp/ex-api/external/${r.id}?response_format=geojson&z=${t.z}&x=${t.x}&y=${t.y}`, { headers: { "Ocp-Apim-Subscription-Key": REINFO_KEY } });
      // deno-lint-ignore no-explicit-any
      const f = (d?.features || []).find((f: any) => inGeom(lon, lat, f.geometry));
      if (!f) {
        if (r.id === "XKT002" || r.id === "XKT004" || r.id === "XKT005") return { key: r.key, label: r.label, value: "取れなかった", level: "fail", note: "この地点のデータが見つかりませんでした" };
        return { key: r.key, label: r.label, value: "区域外", level: "ok" };
      }
      const { value, extra } = propsText(r.id, f.properties);
      Object.assign(fill, extra);
      const level = r.id === "XKT024" || r.id === "XKT016" ? "warn" : "info";
      return { key: r.key, label: r.label, value: value || "区域内", level };
    } catch (e) {
      return { key: r.key, label: r.label, value: "取れなかった", level: "fail", note: String(e instanceof Error ? e.message : e) };
    }
  }));
  return { items, fill };
}

// ── まわりの音・暮らし（OpenStreetMap） ──
// deno-lint-ignore no-explicit-any
function minDist(lat: number, lon: number, el: any): number {
  if (el.geometry) return Math.min(...el.geometry.map((g: { lat: number; lon: number }) => dist(lat, lon, g.lat, g.lon)));
  if (el.center) return dist(lat, lon, el.center.lat, el.center.lon);
  if (el.lat != null) return dist(lat, lon, el.lat, el.lon);
  return Infinity;
}
// deno-lint-ignore no-explicit-any
async function osm(lat: number, lon: number): Promise<{ noise: any[]; life: any[]; station: any }> {
  const q = `[out:json][timeout:20];
(
  way(around:300,${lat},${lon})["railway"~"^(rail|subway|light_rail|monorail|tram)$"];
  way(around:200,${lat},${lon})["highway"~"^(motorway|trunk|primary)$"];
  nwr(around:12000,${lat},${lon})["aeroway"="aerodrome"]["iata"];
  nwr(around:1500,${lat},${lon})["railway"="station"];
  nwr(around:800,${lat},${lon})["shop"~"^(supermarket|convenience)$"];
  nwr(around:800,${lat},${lon})["amenity"~"^(clinic|hospital|doctors|pharmacy|kindergarten|school|childcare)$"];
  nwr(around:500,${lat},${lon})["leisure"="park"];
  nwr(around:300,${lat},${lon})["amenity"~"^(fire_station|police)$"];
);
out geom 400;`;
  let d;
  const errs: string[] = [];
  for (const host of ["https://overpass-api.de/api/interpreter", "https://overpass.private.coffee/api/interpreter", "https://maps.mail.ru/osm/tools/overpass/api/interpreter"]) {
    try {
      const r = await fetch(host, { method: "POST", headers: { ...UA, Accept: "application/json", "Content-Type": "application/x-www-form-urlencoded" }, body: "data=" + encodeURIComponent(q), signal: AbortSignal.timeout(25000) });
      if (r.ok) { d = await r.json(); break; }
      errs.push(`${new URL(host).hostname} ${r.status} ${(await r.text()).replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").slice(0, 120)}`);
    } catch (e) { errs.push(`${new URL(host).hostname} ${e instanceof Error ? e.name : e}`); }
  }
  if (!d) throw new Error("OpenStreetMap に接続できませんでした（" + errs.join(" / ") + "）");
  // deno-lint-ignore no-explicit-any
  const els: any[] = d.elements || [];
  const tg = (e: { tags?: Record<string, string> }) => e.tags || {};
  // deno-lint-ignore no-explicit-any
  const noise: any[] = [];
  // 線路
  const rails = els.filter((e) => /^(rail|subway|light_rail|monorail|tram)$/.test(tg(e).railway || "") && e.type === "way")
    .filter((e) => tg(e).tunnel !== "yes" && tg(e).location !== "underground" && tg(e).service !== "yard")
    .map((e) => ({ name: tg(e).name || tg(e)["name:ja"] || "線路", m: minDist(lat, lon, e) })).sort((a, b) => a.m - b.m);
  if (rails.length) { const r = rails[0]; noise.push({ key: "rail", label: "線路（地上）", value: `${r.name}まで約${Math.round(r.m / 10) * 10}m`, level: r.m < 100 ? "ng" : "warn", note: "電車の音・振動。窓の向きと防音サッシを考える" }); }
  else noise.push({ key: "rail", label: "線路（地上）", value: "300m以内になし", level: "ok" });
  // 幹線道路
  const roads = els.filter((e) => /^(motorway|trunk|primary)$/.test(tg(e).highway || "") && tg(e).tunnel !== "yes")
    .map((e) => ({ name: tg(e).name || tg(e).ref && `国道・県道${tg(e).ref}号` || (tg(e).highway === "motorway" ? "高速道路" : "幹線道路"), hw: tg(e).highway, m: minDist(lat, lon, e) })).sort((a, b) => a.m - b.m);
  if (roads.length) { const r = roads[0]; noise.push({ key: "road", label: r.hw === "motorway" ? "高速道路" : "幹線道路（国道など）", value: `${r.name}まで約${Math.round(r.m / 10) * 10}m`, level: r.m < 50 ? "ng" : "warn", note: "車の音・トラックの振動・排気。夜も音が続きやすい" }); }
  else noise.push({ key: "road", label: "幹線道路（国道など）", value: "200m以内になし", level: "ok" });
  // 空港
  const ap = els.filter((e) => tg(e).aeroway === "aerodrome").map((e) => ({ name: tg(e)["name:ja"] || tg(e).name || "空港", m: minDist(lat, lon, e) })).sort((a, b) => a.m - b.m);
  if (ap.length) { const a = ap[0]; noise.push({ key: "air", label: "空港", value: `${a.name}まで約${(a.m / 1000).toFixed(1)}km`, level: a.m < 5000 ? "ng" : "warn", note: "飛行機の通り道かどうかは、空港や自治体の航空機騒音のページで確かめる" }); }
  else noise.push({ key: "air", label: "空港", value: "12km以内になし", level: "ok" });
  const fire = els.filter((e) => /^(fire_station|police)$/.test(tg(e).amenity || "")).map((e) => ({ n: tg(e).amenity === "fire_station" ? "消防署" : "警察署・交番", name: tg(e).name || "", m: minDist(lat, lon, e) })).sort((a, b) => a.m - b.m);
  if (fire.length) noise.push({ key: "siren", label: "サイレン（消防署・警察）", value: `${fire[0].name || fire[0].n}まで約${Math.round(fire[0].m / 10) * 10}m`, level: "info", note: "近いと安心な一方、出動の音が聞こえることも" });
  // 駅
  const st = els.filter((e) => tg(e).railway === "station" && (tg(e).name || tg(e)["name:ja"]))
    .map((e) => ({ name: (tg(e)["name:ja"] || tg(e).name).replace(/駅$/, "") + "駅", m: minDist(lat, lon, e) }))
    .sort((a, b) => a.m - b.m).filter((s, i, a) => a.findIndex((x) => x.name === s.name) === i);
  // 道のりは直線の約1.2倍、80m/分（不動産の表示ルール）で目安
  const walk = (m: number) => Math.max(1, Math.ceil(m * 1.2 / 80));
  const station = st.slice(0, 3).map((s) => ({ name: s.name, m: Math.round(s.m), walk: walk(s.m) }));
  // deno-lint-ignore no-explicit-any
  const life: any[] = [];
  life.push(station.length ? { key: "station", label: "最寄り駅", value: station.map((s) => `${s.name} 徒歩約${s.walk}分`).join("・"), level: station[0].walk <= 10 ? "ok" : "info", note: "直線距離の1.2倍を道のりとして、80m＝1分で計算した目安" }
    : { key: "station", label: "最寄り駅", value: "1.5km以内に見つからず", level: "warn" });
  const cnt = (re: RegExp, k: string) => els.filter((e) => re.test(tg(e)[k] || ""));
  const near = (arr: typeof els) => arr.length ? Math.round(Math.min(...arr.map((e) => minDist(lat, lon, e))) / 10) * 10 : null;
  const sm = cnt(/^supermarket$/, "shop"), cv = cnt(/^convenience$/, "shop");
  life.push({ key: "shop", label: "スーパー・コンビニ（800m以内）", value: `スーパー${sm.length}件${sm.length ? `（近いところ約${near(sm)}m）` : ""}・コンビニ${cv.length}件${cv.length ? `（約${near(cv)}m）` : ""}`, level: sm.length ? "ok" : "info" });
  const md = cnt(/^(clinic|hospital|doctors|pharmacy)$/, "amenity");
  life.push({ key: "med", label: "病院・クリニック・薬局（800m以内）", value: `${md.length}件${md.length ? `（近いところ約${near(md)}m）` : ""}`, level: md.length ? "ok" : "info" });
  const kd = cnt(/^(kindergarten|childcare)$/, "amenity"), sc = cnt(/^school$/, "amenity");
  const scNames = [...new Set(sc.map((e) => tg(e).name).filter(Boolean))].slice(0, 4);
  life.push({ key: "kids", label: "保育園・幼稚園・学校（800m以内）", value: `保育・幼稚園${kd.length}件・学校${sc.length}件${scNames.length ? `（${scNames.join("、")}）` : ""}`, level: "info", note: "通う学校（学区）は、ここに出る近さでは決まりません。市区町村で確かめる" });
  const pk = els.filter((e) => tg(e).leisure === "park");
  life.push({ key: "park", label: "公園（500m以内）", value: `${pk.length}か所${pk.length ? `（近いところ約${near(pk)}m）` : ""}`, level: pk.length ? "ok" : "info" });
  return { noise, life, station };
}

// ── まとめ ──
// deno-lint-ignore no-explicit-any
async function landCheck(body: any) {
  let lat = +body.lat, lon = +body.lon, title = "", candidates = 1;
  if (!isFinite(lat) || !isFinite(lon) || !lat || !lon) {
    const a = String(body.address || "").trim();
    if (!a) throw new HttpError(400, "住所を入れてください");
    const g = await geocode(a); lat = g.lat; lon = g.lon; title = g.title; candidates = g.candidates;
  }
  if (lat < 20 || lat > 46 || lon < 122 || lon > 154) throw new HttpError(400, "日本の中の場所を選んでください");
  const [rev, elev, hz, js, rf, os] = await Promise.all([
    reverse(lat, lon), elevation(lat, lon).catch(() => null), hazards(lat, lon), jshis(lat, lon), reinfo(lat, lon),
    osm(lat, lon).catch((e) => ({ err: String(e instanceof Error ? e.message : e) })),
  ]);
  // deno-lint-ignore no-explicit-any
  const o: any = os;
  const ground = [...js];
  ground.unshift(elev ? { key: "elev", label: "標高", value: `${elev.m.toFixed(1)}m`, level: elev.m < 3 ? "warn" : "info", note: elev.m < 3 ? "低い土地。水が集まりやすくないか、まわりより低くないかも見る" : "" }
    : { key: "elev", label: "標高", value: "取れなかった", level: "fail" });
  return {
    at: Date.now(), lat, lon, title, candidates, muniCd: rev.muniCd, town: rev.town, reinfolib: !!REINFO_KEY,
    groups: [
      { key: "water", title: "水害", items: hz.filter((x) => !/^(doseki|kyukei|jisuberi)$/.test(x.key)) },
      { key: "dosha", title: "土砂災害", items: hz.filter((x) => /^(doseki|kyukei|jisuberi)$/.test(x.key)) },
      { key: "ground", title: "地盤・地震", items: [...ground, ...rf.items.filter((x) => x.key === "morido")] },
      { key: "law", title: "法律の決まり", items: rf.items.filter((x) => /^(zone|firezone|kiken)$/.test(x.key)) },
      { key: "school", title: "学区", items: rf.items.filter((x) => /^(es|js)$/.test(x.key)) },
      { key: "noise", title: "まわりの音", items: o.err ? [{ key: "noise", label: "線路・幹線道路・空港", value: "取れなかった", level: "fail", note: o.err }] : o.noise },
      { key: "life", title: "暮らしの便利さ（入居者向けにも）", items: o.err ? [{ key: "life", label: "駅・店・病院など", value: "取れなかった", level: "fail", note: o.err }] : o.life },
    ],
    fill: rf.fill,
  };
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: CORS });
  if (req.method !== "POST") return json({ error: "POST only" }, 405);
  try {
    // deno-lint-ignore no-explicit-any
    const body: any = await req.json().catch(() => ({}));
    const tt = req.headers.get("x-hb-test") || "";
    let ok = false;
    if (tt.length >= 24) { const { data } = await admin.from("hb_land_test").select("token").eq("token", tt).maybeSingle(); ok = !!data; }
    if (!ok) await mustMember(await whoami(req));
    switch (body.action) {
      case "landCheck": return json(await landCheck(body));
      default: return json({ error: "unknown action" }, 400);
    }
  } catch (e) {
    const status = e instanceof HttpError ? e.status : 500;
    console.error(e);
    return json({ error: e instanceof Error ? e.message : String(e) }, status);
  }
});
