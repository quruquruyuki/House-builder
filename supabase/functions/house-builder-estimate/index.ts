// House builder の「見積もり」タブ用 Edge Function（house-builder 本体や設備タブの関数とは別にしている）
// ・estimateRead：ハウスメーカーの見積書・仕様書の画像（PDFのページ）と文字から、明細・仕様・別途工事を読み取る。
//                 長い見積書は画面が数ページずつに分けて何回か呼ぶ（1回 6枚まで）。画像や文は読み取りにだけ使い、保存しない
// ・estimateCompare：読み取ったあとの見積もり（明細と仕様の文字だけ）を2つ以上受け取り、
//                 会社どうし（mode: companies）か同じ会社の版どうし（mode: versions）で、違い・抜け・打ち合わせで聞くことをまとめる
// ・price：画面の「約◯円」に使う、今のモデルの料金（共通設定 global/prices・usd_jpy）
// 使う Secrets（house-builder と共用）：ANTHROPIC_API_KEY、ALLOWED_EMAIL、FAMILY_EMAILS、HB_ALLOWED_EMAILS
// モデルは共通設定（app_settings: house-builder/read_model＝読み取り、review_model＝まとめ）から読む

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
async function settings() {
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
const readModel = () => setting("read_model", "claude-opus-5-6");
const reviewModel = () => setting("review_model", "claude-sonnet-5-6");
async function priceOf(model: string): Promise<{ in: number; out: number; usdJpy: number } | null> {
  const m = await settings();
  // deno-lint-ignore no-explicit-any
  const p = (m["global.prices"] as any)?.[model];
  const usdJpy = Number(m["global.usd_jpy"]) || 150;
  if (!p || typeof p.in !== "number" || typeof p.out !== "number") return null;
  return { in: p.in, out: p.out, usdJpy };
}
// deno-lint-ignore no-explicit-any
async function costOf(model: string, usage: any) {
  const p = await priceOf(model);
  if (!p || !usage) return null;
  const tin = (Number(usage.input_tokens) || 0) + (Number(usage.cache_read_input_tokens) || 0) + (Number(usage.cache_creation_input_tokens) || 0);
  const tout = Number(usage.output_tokens) || 0;
  const usd = (tin * p.in + tout * p.out) / 1e6;
  return { usd: Math.round(usd * 10000) / 10000, yen: Math.round(usd * p.usdJpy * 10) / 10 };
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
const N = (d: string) => ({ type: ["number", "null"], description: d });

// 画面（estimate.js）と同じ並び。比べる表の行になる
export const GROUPS = ["本体工事", "付帯工事", "設備", "オプション・追加", "諸費用", "別途・見積外", "値引き", "その他"];
export const SPEC_KEYS = [
  "構造・工法", "基礎", "耐震等級", "断熱（壁）", "断熱（天井・屋根）", "断熱（床・基礎）", "断熱性能（UA値など）", "気密（C値）",
  "窓・サッシ", "ガラス", "玄関ドア", "外壁", "屋根", "換気", "給湯", "太陽光", "キッチン", "浴室", "トイレ", "洗面", "床材", "建具・収納",
  "地盤改良", "保証・アフター",
];

// ── 見積書を読む ──
const READ_TOOL = {
  name: "save_estimate",
  description: "見積書・仕様書のこのページたちに書いてあることを記録する",
  input_schema: {
    type: "object",
    properties: {
      ok: { type: "boolean", description: "見積書・仕様書として読めたら true" },
      company: S("ハウスメーカー・工務店の名前（書いてあれば）"),
      title: S("見積書の名前・版（例：概算見積、第2回見積、変更見積）"),
      date: S("見積の日付（YYYY-MM-DD。書いてあれば）"),
      totals: {
        type: "array", description: "このページにある合計・小計（総額、本体工事計、付帯工事計、消費税、値引きなど）。書いてある数字だけ",
        items: { type: "object", properties: { label: { type: "string" }, amount: { type: "number" }, tax: S("税込 / 税抜 / 不明") }, required: ["label", "amount"] },
      },
      lines: {
        type: "array",
        description: "明細の行。表の1行を1つに。小計・合計の行は lines に入れず totals に入れる。数量と金額は書いてある数字だけ（なければ null）",
        items: {
          type: "object",
          properties: {
            g: { type: "string", enum: GROUPS, description: "区分" },
            name: { type: "string", description: "項目名（見積書の書き方のまま短く）" },
            spec: S("仕様・品番・グレード（書いてあれば短く）"),
            qty: N("数量"), unit: S("単位（式・㎡・坪・箇所など）"),
            amount: N("金額（円）。書いてある数字だけ。値引きはマイナス"),
            note: S("備考（標準、オプション、概算、未定、別途、含む/含まない など）"),
            page: N("何ページ目か"),
          },
          required: ["g", "name"],
        },
      },
      specs: {
        type: "array",
        description: `見えにくい所のグレードがわかる仕様。決まった項目名（${SPEC_KEYS.join("、")}）にそろえる。メーカー名・品番・厚み・性能値を短く。書いていない項目は入れない`,
        items: { type: "object", properties: { key: { type: "string" }, value: { type: "string" }, page: N("ページ") }, required: ["key", "value"] },
      },
      excluded: { type: "array", items: { type: "string" }, description: "別途・見積に含まない・施主支給・未定と書いてあるもの（例：地盤改良は別途、外構工事は含まない）" },
      notes: S("読み取りの注意（字がつぶれている、ページの途中で切れている など）"),
    },
    required: ["ok", "lines", "specs", "excluded", "totals"],
  },
};

function images(body: { images?: unknown }) {
  // deno-lint-ignore no-explicit-any
  const list: string[] = (Array.isArray(body.images) ? body.images : []).filter((x: any) => typeof x === "string" && x.length > 100);
  if (list.length > 6) throw new HttpError(400, "1回に読める画像は6枚までです");
  const total = list.reduce((n, x) => n + x.length, 0);
  if (total > 9_000_000) throw new HttpError(413, "画像が大きすぎます。ページを減らしてください");
  return list;
}
const clean = (v: unknown, n: number) => String(v ?? "").slice(0, n);

// deno-lint-ignore no-explicit-any
async function estimateRead(body: any) {
  const list = images(body);
  // deno-lint-ignore no-explicit-any
  const pages: number[] = (Array.isArray(body.pages) ? body.pages : []).map((x: any) => Number(x)).filter((x: number) => x > 0).slice(0, 6);
  const text = clean(body.text, 40000);
  if (!list.length && text.trim().length < 20) throw new HttpError(400, "見積書の画像・PDF・文のどれかを入れてください");
  // deno-lint-ignore no-explicit-any
  const content: any[] = [];
  list.forEach((data, i) => {
    content.push({ type: "text", text: `【${pages[i] ? `${pages[i]}ページ` : `画像${i + 1}`}】` });
    content.push({ type: "image", source: { type: "base64", media_type: "image/jpeg", data } });
  });
  if (text.trim()) content.push({ type: "text", text: `【資料の文字（PDFから取り出したもの。画像と同じページ）】\n${text}` });
  content.push({
    type: "text",
    text: [
      "これは日本の注文住宅のハウスメーカー・工務店の見積書（または仕様書・仕様一覧）の一部です。save_estimate に記録してください。",
      body.company ? `会社：${clean(body.company, 60)}` : "",
      body.part ? `（${clean(body.part, 20)}。ほかのページは別に読むので、このページにあることだけでよい）` : "",
      "・明細は表の1行を1つにして、区分（g）を次から選ぶ：" + GROUPS.join("、"),
      "・金額・数量は書いてある数字だけ。読めない・書いていないなら null。推測や相場で入れない。値引きはマイナスの金額で区分「値引き」",
      "・「別途」「含まない」「施主支給」「未定」「概算」は、明細の note に書き、見積に入っていないものは excluded にも短く書く",
      "・仕様書・仕様一覧のページなら、明細ではなく specs に入れる。断熱材は種類・厚み（例：高性能グラスウール16K 105mm）、窓はメーカー・シリーズ・ガラス（例：YKK APW330 樹脂 ペアLow-E）のように短く",
      "・同じ内容のくり返しはしない。表紙・約款・会社案内だけのページなら、ほぼ空でよい",
    ].filter(Boolean).join("\n"),
  });
  const model = await readModel();
  const { input, stop, usage } = await claude(model, content, READ_TOOL,
    "あなたは日本の注文住宅の見積書にくわしいアシスタントです。見積書に書いてあることだけを正確に読み取ります。出力は日本語。", 16000);
  // deno-lint-ignore no-explicit-any
  const lines = (input.lines ?? []).filter((l: any) => l && l.name).map((l: any) => ({
    g: GROUPS.includes(l.g) ? l.g : "その他", name: clean(l.name, 120), spec: clean(l.spec, 200) || "", qty: typeof l.qty === "number" ? l.qty : null,
    unit: clean(l.unit, 20) || "", amount: typeof l.amount === "number" ? Math.round(l.amount) : null, note: clean(l.note, 120) || "", page: typeof l.page === "number" ? l.page : null,
  }));
  return {
    ok: input.ok !== false, company: input.company ?? "", title: input.title ?? "", date: input.date ?? "",
    // deno-lint-ignore no-explicit-any
    totals: (input.totals ?? []).filter((t: any) => t && t.label && typeof t.amount === "number"),
    lines,
    // deno-lint-ignore no-explicit-any
    specs: (input.specs ?? []).filter((s: any) => s && s.key && s.value),
    excluded: (input.excluded ?? []).filter(Boolean).map((x: unknown) => clean(x, 160)),
    notes: (input.notes ?? "") + (stop === "max_tokens" ? "（このページたちは明細が多く、途中までしか読めませんでした。ページを分けて読み直してください）" : ""),
    model, usage, cost: await costOf(model, usage),
  };
}

// ── 比べてまとめる ──
const CMP_TOOL = {
  name: "save_comparison",
  description: "見積もりどうしを比べた結果を記録する",
  input_schema: {
    type: "object",
    properties: {
      summary: { type: "string", description: "全体のまとめ（3〜5文。金額の差と、いちばん大きな違い）" },
      grades: {
        type: "array", description: "グレード・仕様の違い（断熱材・窓・外壁・設備など）。見えにくい所のグレードダウンや、片方だけ書いていない所を優先",
        items: { type: "object", properties: {
          topic: { type: "string", description: "何の違いか（例：壁の断熱材）" },
          values: { type: "array", items: { type: "string" }, description: "見積もりごとの中身。渡した順。書いていなければ「書いていない」" },
          note: { type: "string", description: "どちらがどう良い・悪いか、気をつける所（1〜2文）" },
          level: { type: "string", enum: ["大", "中", "小"], description: "家の性能や金額への影響の大きさ" },
        }, required: ["topic", "values", "note", "level"] },
      },
      missing: {
        type: "array", description: "抜けている・別途になっている・入っているか書いていない項目（ほかの見積もりにはあるのに、ないもの。どの家でも要るのに書いていないもの：地盤改良、給排水の引き込み、外構、照明、カーテン、エアコン、設計・申請費、地鎮祭、登記、火災保険、ローン手数料 など）",
        items: { type: "object", properties: {
          est: { type: "number", description: "どの見積もりか（渡した順に 1, 2, …）" },
          item: { type: "string" }, why: { type: "string", description: "なぜ気をつけるか・相場の目安があれば（推測とわかるように）" },
        }, required: ["est", "item", "why"] },
      },
      changes: {
        type: "array", description: "版どうし（mode: versions）のとき：前の版から変わった所（増えた・減った・金額が変わった・仕様が変わった）。会社どうしのときは空",
        items: { type: "object", properties: {
          kind: { type: "string", enum: ["増えた", "減った", "金額", "仕様"] }, item: { type: "string" },
          before: { type: "string" }, after: { type: "string" }, note: { type: "string", description: "頼んだ変更か、頼んでいないのに変わったように見えるか など" },
        }, required: ["kind", "item", "before", "after"] },
      },
      questions: {
        type: "array", description: "打ち合わせで聞くこと。具体的に、そのまま聞ける文で。大事な順",
        items: { type: "object", properties: {
          est: { type: "number", description: "どの見積もりの会社に聞くか（渡した順に 1, 2, …）" },
          q: { type: "string" }, why: { type: "string" },
        }, required: ["est", "q", "why"] },
      },
    },
    required: ["summary", "grades", "missing", "changes", "questions"],
  },
};
// deno-lint-ignore no-explicit-any
function estText(e: any, i: number) {
  const yen = (n: unknown) => typeof n === "number" ? `${Math.round(n).toLocaleString("ja-JP")}円` : "金額なし";
  const head = `■見積もり${i + 1}：${clean(e.company, 60) || "会社名なし"}／${clean(e.label, 60) || "版名なし"}${e.date ? `／${clean(e.date, 20)}` : ""}／総額 ${e.total != null ? `${yen(e.total)}（${clean(e.total_tax, 6) || "税不明"}）` : "不明"}`;
  // deno-lint-ignore no-explicit-any
  const lines = (e.lines ?? []).slice(0, 400).map((l: any) => `- [${clean(l.g, 12)}] ${clean(l.name, 80)}${l.spec ? `（${clean(l.spec, 120)}）` : ""}${l.qty != null ? ` ${l.qty}${clean(l.unit, 10)}` : ""} ${yen(l.amount)}${l.note ? ` ※${clean(l.note, 60)}` : ""}`).join("\n");
  // deno-lint-ignore no-explicit-any
  const specs = Object.entries(e.specs ?? {}).filter(([, v]) => v).map(([k, v]) => `- ${clean(k, 30)}：${clean(v, 200)}`).join("\n");
  // deno-lint-ignore no-explicit-any
  const ex = (e.excluded ?? []).slice(0, 60).map((x: any) => `- ${clean(x, 160)}`).join("\n");
  return `${head}\n［明細］\n${lines || "（なし）"}\n［仕様］\n${specs || "（書いていない）"}\n［別途・含まない］\n${ex || "（書いていない）"}${e.memo ? `\n［自分のメモ］${clean(e.memo, 400)}` : ""}`;
}
// deno-lint-ignore no-explicit-any
async function estimateCompare(body: any) {
  // deno-lint-ignore no-explicit-any
  const list: any[] = (Array.isArray(body.estimates) ? body.estimates : []).slice(0, 5);
  if (list.length < 2) throw new HttpError(400, "見積もりを2つ以上選んでください");
  const mode = body.mode === "versions" ? "versions" : "companies";
  const text = list.map(estText).join("\n\n").slice(0, 200000);
  const content = [{ type: "text", text: [
    mode === "versions"
      ? "次は同じハウスメーカーの見積もりの版です（古い順）。前の版から何が変わったか、頼んでいないのに減った・グレードが下がったように見える所、新しく出てきた別途・未定の項目を見つけてください。"
      : "次は注文住宅のハウスメーカー・工務店どうしの見積もりです（同じ間取りの条件で頼んだもの）。会社によって項目の分け方や名前が違うので、中身でそろえて比べてください。",
    "見えにくい所（断熱材・窓・換気・構造・基礎・外壁・屋根・防水）のグレードの違いと、見積もりに入っていない・別途の項目を特に見てください。",
    "書いていないことは「書いていない」とし、推測で埋めない。相場の目安を書くときは目安とわかるように。",
    body.focus ? `利用者が特に知りたいこと：${clean(body.focus, 300)}` : "",
    "", text,
  ].filter((x) => x !== "").join("\n") }];
  const model = await reviewModel();
  const { input, usage } = await claude(model, content, CMP_TOOL,
    "あなたは日本の注文住宅の見積もりにくわしい、施主の味方のアドバイザーです。出力は日本語。決めつけず、確かめる質問の形にします。", 12000);
  return { mode, ...input, model, usage, cost: await costOf(model, usage) };
}

async function price() {
  const [rm, vm] = [await readModel(), await reviewModel()];
  return { read: { model: rm, price: await priceOf(rm) }, review: { model: vm, price: await priceOf(vm) } };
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
      case "estimateRead": return json(await estimateRead(body));
      case "estimateCompare": return json(await estimateCompare(body));
      case "price": return json(await price());
      default: return json({ error: "unknown action" }, 400);
    }
  } catch (e) {
    const status = e instanceof HttpError ? e.status : 500;
    console.error(e);
    return json({ error: e instanceof Error ? e.message : String(e) }, status);
  }
});
