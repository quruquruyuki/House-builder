// House builder の「確認 → 家具配置」のAI講評用 Edge Function（house-builder・board・equip・land とは別）
// ・layoutReview：画面で計算した家具配置のチェック結果（通路の幅・ドアの開き・家具の前のスペースなど）と、
//   部屋・家具・ドアの寸法を読んで、直し方の講評を日本語でまとめる。寸法の判定は画面側の計算で、ここでは測り直さない
// 使う Secrets（house-builder と共用）：ANTHROPIC_API_KEY、ALLOWED_EMAIL、FAMILY_EMAILS、HB_ALLOWED_EMAILS
// モデルは共通設定（app_settings: house-builder/review_model）から読む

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



const S = (d: string) => ({ type: "string", description: d });
const A = (d: string) => ({ type: "array", items: { type: "string" }, description: d });
const TOOL = {
  name: "save_review",
  description: "家具配置の講評を記録する",
  input_schema: {
    type: "object",
    properties: {
      overall: S("全体のひとこと。2〜3文。いちばん大事な点から"),
      good: A("よいところ（0〜3個）。数字で裏づけられることだけ"),
      fixes: {
        type: "array", description: "直すとよい所。大事な順に最大8個",
        items: {
          type: "object",
          properties: {
            level: { type: "string", enum: ["high", "mid", "low"], description: "high=通れない・ドアが開かない／mid=狭い・使いにくい／low=好みで直せる" },
            title: S("何をどうするか（短く）"),
            why: S("なぜか。渡された数字（cm・度）をそのまま使う"),
            how: S("具体的な直し方。どの家具をどちらへ何cm動かす・回す・置き換えるなど。動かした先でほかの家具や壁に当たらないか、渡された寸法で確かめてから書く"),
          },
          required: ["level", "title", "why", "how"],
        },
      },
      ask_builder: A("ハウスメーカーとの打ち合わせで聞く・頼むとよいこと（0〜4個）。ドアの向き・引き戸への変更・コンセントの位置など"),
    },
    required: ["overall", "good", "fixes", "ask_builder"],
  },
};
// deno-lint-ignore no-explicit-any
async function layoutReview(body: any) {
  // deno-lint-ignore no-explicit-any
  const floors: any[] = (Array.isArray(body.floors) ? body.floors : []).slice(0, 4);
  if (!floors.some((f) => (f.furniture || []).length)) throw new HttpError(400, "家具が置かれていません");
  const text = JSON.stringify(floors).slice(0, 100000);
  const content = [{ type: "text", text: [
    "新しい家の間取りに、今の家具を寸法どおりに置きました。部屋・家具・ドアの寸法と、アプリが計算したチェック結果は次のとおりです（長さはcm、家具の位置は部屋の壁の内側からの距離）。",
    text,
    "save_review に講評を記録してください。",
    "・寸法の判定（通れる幅・ドアの角度・前のスペース）はアプリの計算を正しいものとして使い、自分で別の数字を作らない。計算結果にないことを問題として書くときは「念のため」と分かる書き方にする",
    "・直し方は、家具を動かす・回す・別の部屋に移す・小さいものに買い替える・ドアの向きや引き戸を相談する、など具体的に。動かす先の寸法が足りるかを、渡された寸法で確かめる",
    "・目安：通路60cm以上（45cm未満は横向きでやっと）、ベッドの横50〜60cm、ダイニングのいすを引く60〜75cm、冷蔵庫の前70〜90cm、キッチンの作業通路80〜90cm、引き出しの前60〜90cm",
    "・出力は日本語。やさしい言葉で、専門用語は言い換える",
  ].join("\n\n") }];
  const model = await setting("review_model", await setting("read_model", ""));
  if (!model) throw new HttpError(500, "AIのモデルが設定されていません（app_settings の house-builder/review_model）");
  const { input } = await claude(model, content, TOOL, "あなたは日本の住宅のインテリアと家具配置にくわしいアシスタントです。施主が新居に今の家具を置いたときの使いやすさを、計算結果にもとづいて講評します。", 4000);
  return { review: input, model };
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
      case "layoutReview": return json(await layoutReview(body));
      default: return json({ error: "unknown action" }, 400);
    }
  } catch (e) {
    const status = e instanceof HttpError ? e.status : 500;
    console.error(e);
    return json({ error: e instanceof Error ? e.message : String(e) }, status);
  }
});
