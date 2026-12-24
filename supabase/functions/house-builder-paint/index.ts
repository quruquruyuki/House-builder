// House builder の「塗り替え」（内装の塗り替えプレビュー）用 Edge Function（house-builder・board・equip・land・layout とは別）
// ・paint：部屋の写真の床・壁・天井・建具などを、選んだ色や素材に張り替えた姿をAI（OpenAI の画像編集）で描く
//   画面が元の写真を Storage「house-builder」の paint/ か board/ に置き、hb_paint に行（status: pending）を作ってから呼ぶ。
//   ここではすぐに「始めた」と返し、裏で画像を作って paint/<id>_out.png に置き、行を done（または error）にする。
// ・price：今のモデルの料金（共通設定 global/prices・usd_jpy）を返す。画面の「1回 約◯円」に使う
// 使う Secrets（house-builder と共用）：OPENAI_API_KEY、ALLOWED_EMAIL、FAMILY_EMAILS、HB_ALLOWED_EMAILS
// モデルは共通設定（app_settings: house-builder/paint_model → なければ render_model）から読む

import { createClient } from "npm:@supabase/supabase-js@2";

const norm = (k: string) => k.toUpperCase().replace(/[^A-Z0-9]/g, "");
function env(name: string, ...aliases: string[]): string {
  const wanted = new Set([name, ...aliases].map(norm));
  for (const [k, v] of Object.entries(Deno.env.toObject())) {
    if (wanted.has(norm(k))) return v.trim().replace(/^["']|["']$/g, "").trim();
  }
  return "";
}
const OPENAI_API_KEY = env("OPENAI_API_KEY");
const ALLOWED_EMAIL = env("ALLOWED_EMAIL").toLowerCase();
const FAMILY = `${env("HB_ALLOWED_EMAILS")},${env("FAMILY_EMAILS")}`.toLowerCase().split(/[,\s]+/).filter(Boolean);
const ALLOWED = new Set([ALLOWED_EMAIL, ...FAMILY].filter(Boolean));
const SUPABASE_URL = Deno.env.get("SUPABASE_URL") ?? "";
const SERVICE_KEY = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") ?? "";
const admin = createClient(SUPABASE_URL, SERVICE_KEY, { auth: { persistSession: false } });
const APP = "house-builder";
const BUCKET = "house-builder";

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
async function settings(): Promise<Record<string, unknown>> {
  if (!settingsCache || Date.now() - settingsCache.at > 60_000) {
    const map: Record<string, unknown> = {};
    const { data } = await admin.from("app_settings").select("app,key,value").in("app", ["global", APP]);
    for (const r of data ?? []) map[r.app === "global" ? `global.${r.key}` : r.key] = r.value;
    settingsCache = { at: Date.now(), map };
  }
  return settingsCache.map;
}
async function setting(key: string, fallback: string): Promise<string> {
  const v = (await settings())[key];
  return typeof v === "string" && v.trim() ? v.trim() : fallback;
}
async function paintModel() { return await setting("paint_model", await setting("render_model", "gpt-image-2.6-flare")); }
// deno-lint-ignore no-explicit-any
async function priceOf(model: string): Promise<{ in: number; out: number; usdJpy: number } | null> {
  const m = await settings();
  // deno-lint-ignore no-explicit-any
  const p = (m["global.prices"] as any)?.[model];
  const usdJpy = Number(m["global.usd_jpy"]) || 150;
  if (!p || typeof p.in !== "number" || typeof p.out !== "number") return null;
  return { in: p.in, out: p.out, usdJpy };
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
async function mustMember(uid: string) {
  const { data } = await admin.from("hb_members").select("user_id").eq("user_id", uid).maybeSingle();
  if (!data) throw new HttpError(403, "家族の登録がまだです。アプリを開き直してください");
}

// ── 指示文 ──
const PART_EN: Record<string, string> = {
  floor: "the floor",
  wall: "all the walls (wall surfaces only)",
  accent: "only ONE accent wall: the largest wall that faces the camera (other walls stay as they are)",
  ceiling: "the ceiling",
  doors: "the interior doors, door frames, window frames, baseboards and trim",
  cabinet: "the kitchen cabinet doors and built-in storage doors (fronts only, keep handles, countertop and appliances)",
  counter: "the kitchen countertop / work surface",
  stairs: "the staircase treads and handrail",
};
const clean = (s: unknown, n: number) => String(s ?? "").replace(/[\u0000-\u001f]/g, " ").trim().slice(0, n);
// deno-lint-ignore no-explicit-any
function buildPrompt(d: any): string {
  // deno-lint-ignore no-explicit-any
  const parts = (Array.isArray(d.parts) ? d.parts : []).filter((p: any) => p && PART_EN[p.k]).slice(0, 8);
  if (!parts.length) throw new HttpError(400, "変える所を1つ以上選んでください");
  // deno-lint-ignore no-explicit-any
  const lines = parts.map((p: any, i: number) => {
    const bits = [clean(p.en, 300), clean(p.label, 80) ? `(${clean(p.label, 80)})` : "", /^#[0-9a-f]{6}$/i.test(p.color || "") ? `color ${p.color}` : "", clean(p.text, 200) ? `owner's note in Japanese: ${clean(p.text, 200)}` : ""].filter(Boolean).join(", ");
    return `${i + 1}. Change ${PART_EN[p.k]} to: ${bits}.`;
  });
  return [
    "This is a real photo of a room in a Japanese home (or a model house). Edit it as a realistic interior renovation preview, like a photo taken after re-finishing.",
    "Change ONLY these surfaces:",
    ...lines,
    "Keep EVERYTHING else exactly the same as the original photo: the camera position, lens and perspective, room shape, windows and the view outside, doors and their positions, all furniture, appliances, lights, curtains, plants, small objects and people. Do not add, remove or move anything.",
    "Keep the original lighting direction, time of day, shadows and reflections, and apply them naturally to the new materials (wood grain follows the floor perspective, realistic scale of planks and tiles, natural seams and texture).",
    "Photorealistic, same image composition, no text, no watermark, no borders.",
    clean(d.note, 300) ? `Additional request from the owner (in Japanese): ${clean(d.note, 300)}` : "",
  ].filter(Boolean).join("\n");
}

// ── 画像を作る（OpenAI の画像編集） ──
function sizeFor(w: number, h: number) {
  const r = w && h ? w / h : 1.5;
  return r > 1.2 ? "1536x1024" : r < 0.83 ? "1024x1536" : "1024x1024";
}
// deno-lint-ignore no-explicit-any
async function openaiEdit(bytes: Uint8Array, type: string, prompt: string, size: string, quality: string): Promise<{ png: Uint8Array; model: string; usage: any }> {
  if (!OPENAI_API_KEY) throw new HttpError(500, "OPENAI_API_KEY が設定されていません");
  const first = await paintModel();
  const models = [...new Set([first, "gpt-image-2.6-flare", "gpt-image-2.5-flare", "chatgpt-image-latest"])];
  let last = "";
  for (const model of models) {
    let fidelity = true;
    for (let tries = 0; tries < 3; tries++) {
      const fd = new FormData();
      fd.append("model", model);
      fd.append("prompt", prompt);
      fd.append("image[]", new Blob([bytes], { type }), type === "image/png" ? "room.png" : "room.jpg");
      fd.append("size", size);
      fd.append("quality", quality);
      if (fidelity) fd.append("input_fidelity", "high"); // 元の写真をできるだけそのまま残す
      const r = await fetch("https://api.openai.com/v1/images/edits", { method: "POST", headers: { Authorization: `Bearer ${OPENAI_API_KEY}` }, body: fd });
      const txt = await r.text();
      if (r.ok) {
        const d = JSON.parse(txt);
        const b64 = d.data?.[0]?.b64_json;
        if (!b64) { last = "画像が返ってきませんでした"; break; }
        return { png: Uint8Array.from(atob(b64), (c) => c.charCodeAt(0)), model, usage: d.usage ?? null };
      }
      console.error("openai paint", model, r.status, txt.slice(0, 600));
      last = `(${r.status}) ${txt.slice(0, 200)}`;
      if (r.status === 400 && fidelity && /input_fidelity/i.test(txt)) { fidelity = false; continue; }
      if (r.status === 400 || r.status === 404) {
        if (/model|not found|does not exist|invalid_model|unsupported/i.test(txt) && !/safety|moderation/i.test(txt)) break; // 次のモデルへ
        const m = txt.match(/"message"\s*:\s*"([^"]+)"/);
        throw new HttpError(502, /safety|moderation/i.test(txt) ? "AIの安全チェックで止められました。写真を変えてお試しください" : `画像を作れませんでした：${m ? m[1] : txt.slice(0, 200)}`);
      }
      if (r.status === 401) throw new HttpError(502, "OpenAIのキーが使えませんでした（401）");
      if (r.status === 429 && /quota|billing|insufficient/i.test(txt)) throw new HttpError(502, "OpenAIの利用上限か残高が足りません（429）");
      if (r.status === 429 || r.status >= 500) { await new Promise((s) => setTimeout(s, 2500)); continue; }
      throw new HttpError(502, `画像を作れませんでした ${last}`);
    }
  }
  throw new HttpError(502, `画像を作れませんでした ${last}`);
}
// deno-lint-ignore no-explicit-any
async function costOf(model: string, usage: any) {
  const p = await priceOf(model);
  if (!p || !usage) return null;
  const tin = Number(usage.input_tokens) || 0, tout = Number(usage.output_tokens) || 0;
  const usd = (tin * p.in + tout * p.out) / 1e6;
  return { usd: Math.round(usd * 10000) / 10000, yen: Math.round(usd * p.usdJpy * 10) / 10 };
}

// ── 行を書き換える（画面が書いた ♥・メモなどは残す） ──
// deno-lint-ignore no-explicit-any
async function patchRow(id: string, patch: any) {
  const { data } = await admin.from("hb_paint").select("data").eq("id", id).maybeSingle();
  const d = { ...(data?.data ?? {}), ...patch, updated: Date.now() };
  const { error } = await admin.from("hb_paint").update({ data: d, updated_at: new Date(d.updated).toISOString() }).eq("id", id);
  if (error) console.error("hb_paint update", id, error.message);
}

// deno-lint-ignore no-explicit-any
async function work(id: string, d: any) {
  try {
    const srcPath = String(d.src?.path ?? "");
    const { data: blob, error } = await admin.storage.from(BUCKET).download(srcPath);
    if (error || !blob) throw new HttpError(422, "元の写真を開けませんでした");
    const bytes = new Uint8Array(await blob.arrayBuffer());
    const type = /\.png$/i.test(srcPath) ? "image/png" : "image/jpeg";
    const prompt = buildPrompt(d);
    const quality = d.quality === "medium" ? "medium" : "high";
    const size = sizeFor(Number(d.srcW) || 0, Number(d.srcH) || 0);
    const { png, model, usage } = await openaiEdit(bytes, type, prompt, size, quality);
    const out = `paint/${id}_out.png`;
    const up = await admin.storage.from(BUCKET).upload(out, png, { contentType: "image/png", upsert: true });
    if (up.error) throw new HttpError(500, "できた画像を保存できませんでした：" + up.error.message);
    const [ow, oh] = size.split("x").map(Number);
    await patchRow(id, { status: "done", out, outW: ow, outH: oh, model, usage, cost: await costOf(model, usage), err: null, done: Date.now() });
  } catch (e) {
    console.error("paint work", id, e instanceof Error ? e.message : e);
    await patchRow(id, { status: "error", err: e instanceof Error ? e.message : String(e), done: Date.now() });
  }
}

// deno-lint-ignore no-explicit-any
async function paint(body: any) {
  const id = clean(body.id, 64);
  if (!/^[A-Za-z0-9_-]{4,64}$/.test(id)) throw new HttpError(400, "id がありません");
  const { data: row } = await admin.from("hb_paint").select("data,deleted").eq("id", id).maybeSingle();
  if (!row || row.deleted) throw new HttpError(404, "塗り替えの行が見つかりません。もう一度お試しください");
  const d = row.data ?? {};
  const srcPath = String(d.src?.path ?? "");
  if (!/^(paint|board)\/[A-Za-z0-9_-]+\.(jpg|png)$/.test(srcPath)) throw new HttpError(400, "元の写真の場所が正しくありません");
  if (d.status === "pending" && d.started && Date.now() - d.started < 4 * 60e3) return { started: true, already: true };
  buildPrompt(d); // 中身の確認だけ先に（だめならすぐに知らせる）
  await patchRow(id, { status: "pending", started: Date.now(), err: null });
  const job = work(id, d);
  // deno-lint-ignore no-explicit-any
  const ER = (globalThis as any).EdgeRuntime;
  if (ER?.waitUntil) { ER.waitUntil(job); return { started: true }; }
  await job; return { started: true, waited: true };
}

async function price() {
  const model = await paintModel();
  const p = await priceOf(model);
  return { model, price: p };
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: CORS });
  if (req.method !== "POST") return json({ error: "POST only" }, 405);
  try {
    const body = await req.json().catch(() => ({}));
    const uid = await whoami(req);
    await mustMember(uid);
    switch (body.action) {
      case "paint": return json(await paint(body));
      case "price": return json(await price());
      default: throw new HttpError(400, "action が正しくありません");
    }
  } catch (e) {
    if (e instanceof HttpError) return json({ error: e.message }, e.status);
    console.error(e);
    return json({ error: "うまくいきませんでした：" + (e instanceof Error ? e.message : String(e)) }, 500);
  }
});
