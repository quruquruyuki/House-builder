// House builder の「好み」タブ（好きな部屋ボード）用 Edge Function（house-builder・house-builder-equip とは別）
// ・boardRead：部屋の写真から、床・壁・天井の色と素材、照明、雰囲気などを読み取る。URLなら画像を取ってきて返す
// ・boardSummary：写真ごとの読み取り結果と「だれが気に入ったか」から、二人の共通点・違い・打ち合わせで伝える言葉をまとめる
// 画像は読み取りにだけ使い、ここでは保存しない（保存は画面側で Storage「house-builder」の board/ に置く）
// 使う Secrets（house-builder と共用）：ANTHROPIC_API_KEY、ALLOWED_EMAIL、FAMILY_EMAILS、HB_ALLOWED_EMAILS
// モデルは共通設定（app_settings: house-builder/read_model）から読む

import { createClient } from "npm:@supabase/supabase-js@2";

const norm = (k: string) => k.toUpperCase().replace(/[^A-Z0-9]/g, "");
function env(name: string, ...aliases: string[]): string {
  const wanted = new Set([name, ...aliases].map(norm));
  for (const [k, v] of Object.entries(Deno.env.toObject())) {
    if (wanted.has(norm(k))) return v.trim().replace(/^["']|["']$/g, "").trim();
  }
  return "";
}
const ANTHROPIC_API_KEY = env("ANTHROPIC_API_KEY", "CLAUDE_API_KEY");
const ALLOWED_EMAIL = env("ALLOWED_EMAIL").toLowerCase();
const FAMILY = `${env("HB_ALLOWED_EMAILS")},${env("FAMILY_EMAILS")}`.toLowerCase().split(/[,\s]+/).filter(Boolean);
const ALLOWED = new Set([ALLOWED_EMAIL, ...FAMILY].filter(Boolean));
const SUPABASE_URL = Deno.env.get("SUPABASE_URL") ?? "";
const SERVICE_KEY = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") ?? "";
const admin = createClient(SUPABASE_URL, SERVICE_KEY, { auth: { persistSession: false } });
const APP = "house-builder";

const CORS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};
const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { ...CORS, "Content-Type": "application/json; charset=utf-8" } });
class HttpError extends Error { constructor(public status: number, message: string) { super(message); } }

// ── 共通設定 ──
let settingsCache: { at: number; map: Record<string, unknown> } | null = null;
async function setting(key: string, fallback: string): Promise<string> {
  if (!settingsCache || Date.now() - settingsCache.at > 60_000) {
    const map: Record<string, unknown> = {};
    const { data } = await admin.from("app_settings").select("app,key,value").in("app", ["global", APP]);
    for (const r of data ?? []) map[r.app === "global" ? `global.${r.key}` : r.key] = r.value;
    settingsCache = { at: Date.now(), map };
  }
  const v = settingsCache.map[key];
  return typeof v === "string" && v.trim() ? v.trim() : fallback;
}

// ── ログイン確認 ──
async function whoami(req: Request): Promise<string> {
  if (!ALLOWED_EMAIL) throw new HttpError(500, "ALLOWED_EMAIL が設定されていません");
  const jwt = (req.headers.get("Authorization") ?? "").replace(/^Bearer\s+/i, "");
  if (!jwt) throw new HttpError(401, "ログインしてください");
  const { data, error } = await admin.auth.getUser(jwt);
  if (error || !data?.user) throw new HttpError(401, "ログインの期限が切れました。もう一度ログインしてください");
  if (!ALLOWED.has((data.user.email ?? "").toLowerCase())) throw new HttpError(403, "このアカウントでは使えません");
  return data.user.id;
}

// ── Claude ──
// deno-lint-ignore no-explicit-any
async function claude(model: string, content: any[], tool: any, system: string, maxTokens: number) {
  if (!ANTHROPIC_API_KEY) throw new HttpError(500, "ANTHROPIC_API_KEY が設定されていません");
  let forced = true;
  for (let i = 0; i < 4; i++) {
    const r = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: { "x-api-key": ANTHROPIC_API_KEY, "anthropic-version": "2023-06-01", "content-type": "application/json" },
      body: JSON.stringify({
        model, max_tokens: maxTokens,
        system: forced ? system : `${system}\n\n必ず ${tool.name} ツールを1回だけ呼び出して、結果を記録してください。ツール以外の文章は書かないでください。`,
        tools: [tool],
        tool_choice: forced ? { type: "tool", name: tool.name } : { type: "auto" },
        messages: [{ role: "user", content }],
      }),
    });
    if (r.ok) {
      const d = await r.json();
      // deno-lint-ignore no-explicit-any
      const t = (d.content ?? []).find((c: any) => c.type === "tool_use");
      if (t) return { input: t.input, stop: d.stop_reason as string, usage: d.usage };
      throw new HttpError(502, "AIの返事を読めませんでした");
    }
    const txt = await r.text();
    console.error("anthropic", model, r.status, txt.slice(0, 800));
    if (r.status === 400 && forced && /tool_choice/i.test(txt)) { forced = false; continue; }
    if (r.status === 429 || r.status >= 500) { await new Promise((s) => setTimeout(s, 1500 * 2 ** i)); continue; }
    throw new HttpError(502, `AIエラー (${r.status}): ${txt.slice(0, 300)}`);
  }
  throw new HttpError(502, "AIが混み合っています。少し待ってもう一度お試しください");
}


const S = (d: string) => ({ type: ["string", "null"], description: d });
const A = (d: string) => ({ type: "array", items: { type: "string" }, description: d });
const CATS = ["雰囲気", "床", "壁", "天井", "照明", "素材", "色", "つくり", "家具"];

// ── 写真を取ってくる（URL） ──
function safeUrl(url: string): URL {
  let u: URL;
  try { u = new URL(url); } catch { throw new HttpError(400, "URLの形が正しくありません"); }
  if (u.protocol !== "https:" || /^(localhost|127\.|10\.|192\.168\.|172\.(1[6-9]|2\d|3[01])\.|169\.254\.|\[)/.test(u.hostname)) throw new HttpError(400, "https のページだけ読めます");
  return u;
}
async function get(u: URL, ms = 15000) {
  const ac = new AbortController(); const t = setTimeout(() => ac.abort(), ms);
  try { return await fetch(u, { signal: ac.signal, redirect: "follow", headers: { "User-Agent": "Mozilla/5.0 (house-builder)", "Accept-Language": "ja" } }); }
  catch { throw new HttpError(422, "ページを開けませんでした"); }
  finally { clearTimeout(t); }
}
function b64(buf: Uint8Array) {
  let s = ""; const n = 0x8000;
  for (let i = 0; i < buf.length; i += n) s += String.fromCharCode(...buf.subarray(i, i + n));
  return btoa(s);
}
async function fetchImage(url: string): Promise<{ data: string; type: string; page?: string }> {
  let u = safeUrl(url), page: string | undefined;
  let r = await get(u);
  if (!r.ok) throw new HttpError(422, `ページを開けませんでした（${r.status}）。写真を保存するか、スクショを入れてください`);
  let type = (r.headers.get("content-type") || "").toLowerCase();
  if (!type.startsWith("image/")) {
    // ページなら、そのページの代表の写真（og:image）を使う
    const html = (await r.text()).slice(0, 1_500_000);
    const m = html.match(/<meta[^>]+(?:property|name)=["'](?:og:image(?::secure_url)?|twitter:image)["'][^>]*>/i);
    const c = m?.[0].match(/content=["']([^"']+)["']/i)?.[1];
    if (!c) throw new HttpError(422, "このページから写真を取れませんでした（ログインが必要なページなど）。写真を保存するか、スクショを入れてください");
    page = u.toString();
    u = safeUrl(new URL(c.replace(/&amp;/g, "&"), u).toString());
    r = await get(u);
    if (!r.ok) throw new HttpError(422, `写真を開けませんでした（${r.status}）`);
    type = (r.headers.get("content-type") || "").toLowerCase();
    if (!type.startsWith("image/")) throw new HttpError(422, "写真を取れませんでした。写真を保存するか、スクショを入れてください");
  }
  const buf = new Uint8Array(await r.arrayBuffer());
  if (buf.length > 12_000_000) throw new HttpError(413, "写真が大きすぎます（12MBまで）");
  return { data: b64(buf), type: type.split(";")[0], page };
}

// ── 写真1枚を読む ──
const READ_TOOL = {
  name: "save_room",
  description: "部屋の写真から読み取った、内装の好みにつながる特徴を記録する",
  input_schema: {
    type: "object",
    properties: {
      ok: { type: "boolean", description: "部屋（家の中・外観・庭など住まいの写真）として読めたら true" },
      room: S("部屋の種類（LDK、キッチン、寝室、洗面所、玄関、外観 など）"),
      style: A("雰囲気・スタイルを短く1〜3個（ナチュラル、北欧、ホテルライク、和モダン、インダストリアル、カフェ風 など）"),
      floor: S("床の色と素材（例：明るいオークの無垢フローリング、グレーの大判タイル）"),
      wall: S("壁の色と仕上げ（例：白の塗り壁、アクセントにくすみグリーンのクロス）"),
      ceiling: S("天井（高さ・色・板張り・梁見せ など）"),
      lighting: S("照明の種類と光の色（例：ダウンライトと間接照明、電球色）"),
      materials: A("目立つ素材（無垢材、タイル、モルタル、アイアン、ラタン、石 など）"),
      colors: { type: "array", description: "写真の主な色を3〜5個", items: { type: "object", properties: { name: { type: "string", description: "色の名前（生成り、ウォールナット など）" }, hex: { type: "string", description: "#rrggbb" } }, required: ["name", "hex"] } },
      features: A("間取りやつくりの特徴（造作棚、室内窓、吹き抜け、腰壁、アーチ壁、小上がり、見せる収納 など）"),
      furniture: A("家具・小物の特徴（低めのソファ、ペンダントライト、観葉植物 など）。2〜4個"),
      mood: S("この部屋の感じを一言（20字くらい）"),
      keys: { type: "array", items: { type: "string" }, description: `比べるための短い言葉。「分類:言葉」の形で8〜16個。分類は ${CATS.join("・")} のどれか。言葉はなるべく一般的な短い言い方にそろえる（例：床:明るい木、床:無垢材、照明:間接照明、照明:電球色、壁:白、雰囲気:ナチュラル、つくり:造作棚）` },
    },
    required: ["ok", "keys"],
  },
};
// deno-lint-ignore no-explicit-any
async function boardRead(body: any) {
  // URLは画像を取ってくるだけ（画面側で縮めてから、保存と読み取りに回す）
  if (body.url) return { fetched: await fetchImage(String(body.url).trim()) };
  const data = typeof body.image === "string" ? body.image : "";
  if (data.length < 100) throw new HttpError(400, "写真を入れてください");
  if (data.length > 7_000_000) throw new HttpError(413, "写真が大きすぎます");
  const mt = "image/jpeg";
  const note = String(body.note ?? "").slice(0, 300);
  const content = [
    { type: "image", source: { type: "base64", media_type: mt, data } },
    { type: "text", text: [
      "家づくりの参考にするため、気に入った部屋の写真を集めています。この写真から、内装の好みにつながる特徴を save_room に記録してください。",
      "写真に見えていることだけを書く。見えないもの（値段・メーカー・広さの数字など）は書かない。",
      note ? `写真を入れた人のメモ：${note}` : "",
    ].filter(Boolean).join("\n") },
  ];
  const model = await setting("read_model", "claude-opus-5-5");
  const { input } = await claude(model, content, READ_TOOL, "あなたは日本の住宅のインテリアにくわしいアシスタントです。写真から床・壁・天井・照明・素材・色・雰囲気を、施主がハウスメーカーに伝えやすい言葉で読み取ります。出力は日本語。", 3000);
  if (input.ok === false) throw new HttpError(422, "部屋の写真として読み取れませんでした");
  // deno-lint-ignore no-explicit-any
  input.keys = [...new Set((input.keys || []).map((k: any) => String(k).replace(/：/g, ":").replace(/\s+/g, "").trim()).filter((k: string) => /^.+:.+$/.test(k)))].slice(0, 20);
  return { tags: input, model };
}

// ── 二人の好みをまとめる ──
const SUM_TOOL = {
  name: "save_summary",
  description: "集めた部屋の写真から、家族それぞれの好みと共通点をまとめる",
  input_schema: {
    type: "object",
    properties: {
      common: { type: "array", description: "みんなが気に入った写真に共通する好み（強いものから最大8個）", items: { type: "object", properties: { point: { type: "string", description: "好み（例：明るい木の床）" }, why: { type: "string", description: "根拠（どの写真に何回出たか、短く）" } }, required: ["point", "why"] } },
      people: { type: "array", description: "人ごとの、その人だけに目立つ好み", items: { type: "object", properties: { name: { type: "string" }, points: { type: "array", items: { type: "string" } } }, required: ["name", "points"] } },
      gaps: { type: "array", items: { type: "string" }, description: "好みが分かれていて、話し合ったほうがよいところ（なければ空）" },
      palette: { type: "array", description: "二人に共通する色を3〜6個", items: { type: "object", properties: { name: { type: "string" }, hex: { type: "string" } }, required: ["name", "hex"] } },
      pitch: { type: "string", description: "ハウスメーカーの打ち合わせでそのまま伝えられる、施主の言葉としての短い説明（3〜4文。「〜な感じが好きです」）" },
      ask: { type: "array", items: { type: "string" }, description: "打ち合わせで聞くとよいこと（標準仕様でできるか、など。最大5個）" },
    },
    required: ["common", "people", "gaps", "pitch"],
  },
};
// deno-lint-ignore no-explicit-any
async function boardSummary(body: any) {
  // deno-lint-ignore no-explicit-any
  const photos: any[] = (Array.isArray(body.photos) ? body.photos : []).slice(0, 200);
  const people: string[] = (Array.isArray(body.people) ? body.people : []).map(String).filter(Boolean).slice(0, 6);
  if (photos.filter((p) => (p.likes || []).length).length < 2) throw new HttpError(400, "気に入った写真が2枚以上になったら、まとめられます");
  const lines = photos.map((p, i) => {
    const t = p.tags || {};
    return [`写真${i + 1}　気に入った人：${(p.likes || []).join("・") || "なし"}${p.no?.length ? `　好きじゃない人：${p.no.join("・")}` : ""}`,
      t.room ? `部屋：${t.room}` : "", t.mood ? `感じ：${t.mood}` : "",
      `特徴：${(t.keys || []).join("、")}`,
      (t.colors || []).length ? `色：${t.colors.map((c: { name: string; hex: string }) => `${c.name}${c.hex}`).join("、")}` : "",
      p.memo ? `メモ：${String(p.memo).slice(0, 200)}` : ""].filter(Boolean).join("\n");
  }).join("\n\n").slice(0, 120000);
  const content = [{ type: "text", text: [
    `家族（${people.join("・")}）が、家づくりの参考に気に入った部屋の写真を集めました。写真ごとの特徴と、だれが気に入ったかは次のとおりです。`,
    lines,
    "save_summary に、みんなの好みの共通点、人ごとの好み、分かれているところ、打ち合わせで伝える言葉をまとめてください。",
    "共通点は、二人以上が気に入った写真に出てくる特徴を重く見る。写真にない好みを足さない。",
  ].join("\n\n") }];
  const model = await setting("read_model", "claude-opus-5-5");
  const { input } = await claude(model, content, SUM_TOOL, "あなたは日本の住宅のインテリアにくわしいアシスタントです。施主の家族の好みを、ハウスメーカーに伝わる言葉でまとめます。出力は日本語。", 4000);
  return { summary: input, model };
}

async function mustMember(uid: string) {
  const { data } = await admin.from("hb_members").select("user_id").eq("user_id", uid).maybeSingle();
  if (!data) throw new HttpError(403, "家族の登録がまだです。アプリを開き直してください");
}
Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: CORS });
  if (req.method !== "POST") return json({ error: "POST only" }, 405);
  try {
    // deno-lint-ignore no-explicit-any
    const body: any = await req.json().catch(() => ({}));
    const uid = await whoami(req);
    await mustMember(uid);
    switch (body.action) {
      case "boardRead": return json(await boardRead(body));
      case "boardSummary": return json(await boardSummary(body));
      default: return json({ error: "unknown action" }, 400);
    }
  } catch (e) {
    const status = e instanceof HttpError ? e.status : 500;
    console.error(e);
    return json({ error: e instanceof Error ? e.message : String(e) }, status);
  }
});
