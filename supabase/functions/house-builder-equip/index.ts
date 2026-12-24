// House builder の「設備」タブ用 Edge Function（house-builder とは別にして、打合せなどの変更とぶつからないようにしている）
// ・equipRead：住宅設備（キッチン・浴室・トイレなど）のカタログ・見積の画像／PDFの文字／URL／貼り付けた文から、
//              サイズ・機能・値段を読み取る（書いていない値は入れない）。画像や文は読み取りにだけ使い、保存しない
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

function images(body: { images?: unknown }) {
  // deno-lint-ignore no-explicit-any
  const list: string[] = (Array.isArray(body.images) ? body.images : []).filter((x: any) => typeof x === "string" && x.length > 100);
  if (list.length > 12) throw new HttpError(400, "画像は12枚までです");
  const total = list.reduce((n, x) => n + x.length, 0);
  if (total > 9_000_000) throw new HttpError(413, "画像が大きすぎます。枚数を減らしてください");
  return list;
}
// deno-lint-ignore no-explicit-any
function imageBlocks(list: string[], kinds: string[] = []): any[] {
  // deno-lint-ignore no-explicit-any
  const c: any[] = [];
  list.forEach((data, i) => {
    c.push({ type: "text", text: `【画像${i + 1}${kinds[i] ? `（${kinds[i]}）` : ""}】` });
    c.push({ type: "image", source: { type: "base64", media_type: "image/jpeg", data } });
  });
  return c;
}

const S = (d: string) => ({ type: ["string", "null"], description: d });
const N = (d: string) => ({ type: ["number", "null"], description: d });

// ── 住宅設備のカタログを読む ──
const EQUIP_LABELS: Record<string, string[]> = {
  "キッチン": ["形（I型・L型・対面など）", "間口", "奥行", "天板", "扉のグレード", "シンク", "水栓", "加熱機器", "レンジフード", "食洗機", "収納", "お手入れ"],
  "浴室": ["サイズ", "浴槽", "床", "壁", "断熱（浴槽・床）", "水栓・シャワー", "換気・乾燥", "窓", "照明", "お手入れ"],
  "トイレ": ["タンク", "便器の素材", "洗浄方式", "洗浄水量", "便座の機能", "自動開閉・自動洗浄", "手洗い", "お手入れ"],
  "洗面": ["間口", "ボウル", "水栓", "鏡・収納", "照明", "お手入れ"],
  "給湯": ["種類", "号数・タンク容量", "追いだき", "床暖房", "停電・断水時", "設置場所"],
  "その他": [],
};
const EQUIP_TOOL = {
  name: "save_equipment",
  description: "資料に載っている住宅設備の候補（シリーズ・グレードごと）を記録する",
  input_schema: {
    type: "object",
    properties: {
      ok: { type: "boolean", description: "設備の資料として読めたら true" },
      items: {
        type: "array",
        description: "資料に載っている候補。シリーズやグレードが複数あれば分ける（最大6件）。利用者が品番・シリーズを指定していれば、それだけにする。",
        items: {
          type: "object",
          properties: {
            maker: S("メーカー名（LIXIL、TOTO、Panasonic、クリナップ、タカラスタンダードなど）"),
            series: S("シリーズ名"), grade: S("グレード・プラン名"), model_no: S("品番・型番（書いてあれば）"),
            w: N("幅・間口（mm）"), d: N("奥行（mm）"), h: N("高さ（mm）"), size_note: S("サイズの補足（1616サイズ、1坪 など）"),
            price: N("値段（円）。資料に書いてある数字だけ。書いていなければ null。推測・相場で埋めない"),
            price_kind: S("値段の種類：定価 / 見積 / 割引後 のどれか"), price_tax: S("税込 / 税抜 / 不明"),
            price_note: S("その値段に入っているもの・条件（基本プラン、工事費別 など）"),
            features: { type: "array", items: { type: "string" }, description: "主な機能・売りを短く（3〜8個）" },
            specs: { type: "array", items: { type: "object", properties: { label: { type: "string" }, value: { type: "string" } }, required: ["label", "value"] }, description: "仕様。決まった項目名があればその名前を使う。資料にない項目は入れない" },
            where: S("資料のどこに書いてあったか（ページ・見出し）"),
          },
          required: ["features", "specs"],
        },
      },
      notes: S("読み取りの注意（ページが足りない、値段が見当たらない など）"),
    },
    required: ["ok", "items"],
  },
};
// 名前の付いた https のページだけを読む（文字だけにして渡す）
async function pageText(url: string): Promise<string> {
  let u: URL;
  try { u = new URL(url); } catch { throw new HttpError(400, "URLの形が正しくありません"); }
  if (u.protocol !== "https:" || /^(localhost|127\.|10\.|192\.168\.|172\.(1[6-9]|2\d|3[01])\.|169\.254\.)/.test(u.hostname)) throw new HttpError(400, "https のページだけ読めます");
  const ac = new AbortController(); const t = setTimeout(() => ac.abort(), 15000);
  try {
    const r = await fetch(u, { signal: ac.signal, headers: { "User-Agent": "Mozilla/5.0 (house-builder)", "Accept-Language": "ja" } });
    if (!r.ok) throw new HttpError(422, `ページを開けませんでした（${r.status}）`);
    const html = (await r.text()).slice(0, 2_000_000);
    return html.replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>|<noscript[\s\S]*?<\/noscript>/gi, " ")
      .replace(/<br\s*\/?>|<\/(p|div|li|tr|h\d|dt|dd)>/gi, "\n").replace(/<[^>]+>/g, " ")
      .replace(/&nbsp;/g, " ").replace(/&amp;/g, "&").replace(/&yen;|&#165;/g, "¥").replace(/[ \t]+/g, " ").replace(/\n\s*\n+/g, "\n").trim().slice(0, 60000);
  } catch (e) {
    if (e instanceof HttpError) throw e;
    throw new HttpError(422, "ページを読めませんでした。PDFや画面のスクショでお試しください");
  } finally { clearTimeout(t); }
}
// deno-lint-ignore no-explicit-any
async function equipRead(body: any) {
  const list = images(body);
  const cat = Object.keys(EQUIP_LABELS).includes(body.category) ? body.category : "その他";
  let text = String(body.text ?? "").slice(0, 60000);
  const url = String(body.url ?? "").trim();
  if (url) text = `【ページ ${url} の文字】\n${await pageText(url)}\n\n${text}`;
  if (!list.length && text.trim().length < 20) throw new HttpError(400, "カタログの画像・PDF・URL・文のどれかを入れてください");
  const focus = String(body.focus ?? "").slice(0, 200);
  const labels = EQUIP_LABELS[cat];
  const content = [
    ...imageBlocks(list),
    ...(text.trim() ? [{ type: "text", text: `【資料の文字】\n${text}` }] : []),
    {
      type: "text",
      text: [
        `これは「${cat}」の住宅設備のカタログ・見積・商品ページです。候補を save_equipment に記録してください。`,
        labels.length ? `仕様の項目名は、なるべく次の名前にそろえる（比べるため）：${labels.join("、")}` : "",
        "サイズは mm の数字にする。値段は資料に書いてある数字だけ入れ、書いていなければ null。相場や推測で値段を入れない。",
        "オプションの値段は price に足さず、price_note か features に「（オプション ◯円）」と書く。",
        focus ? `利用者が見たいもの：${focus}` : "",
      ].filter(Boolean).join("\n"),
    },
  ];
  const model = await setting("read_model", "claude-opus-5-5");
  const { input } = await claude(model, content, EQUIP_TOOL, "あなたは日本の住宅設備（キッチン・浴室・トイレ・洗面・給湯）にくわしいアシスタントです。カタログや見積から、書いてあることだけを正確に読み取ります。出力は日本語。", 8000);
  if (input.ok === false || !(input.items || []).length) throw new HttpError(422, "設備の内容を読み取れませんでした。仕様や値段のページを入れてお試しください");
  return { items: input.items.slice(0, 6), notes: input.notes ?? "", category: cat, model };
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
    switch (body.action) {
      case "equipRead": await mustMember(uid); return json(await equipRead(body));
      default: return json({ error: "unknown action" }, 400);
    }
  } catch (e) {
    const status = e instanceof HttpError ? e.status : 500;
    console.error(e);
    return json({ error: e instanceof Error ? e.message : String(e) }, status);
  }
});
