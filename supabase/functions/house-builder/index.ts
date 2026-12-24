// House builder（間取り設計）用 Edge Function
// ・read   ：間取り図の写真・PDF（画像にしたもの）・動画のコマを読んで、部屋・窓・ドアの配置を返す
// ・apply  ：Instagram などの参考画像やリクエストを、今の間取りに反映した新しい間取りを返す
// ・review ：今の間取りを見て、失敗しやすい点・よい点・改善案を返す
// ・generate：家族構成・要望から、敷地に合う間取り案をつくる
// ・furnish ：部屋に家具を自動で置く
// ・furniture：家具の写真から、3Dで置ける家具（大きさ・形・色）をつくる
// ・render ：3D画面の画像を、リアルな完成イメージ（パース）に描き直す（OpenAI）
// ・join   ：家族の一員として登録する（案を家族で共有するため）
// ・notionList ：議事録アプリのNotionデータベースから、家づくりの打ち合わせだけを一覧にする（仕事など家づくり以外の議事録は返さない）
// ・notionImport：その1件の本文（要約・金額・良い点・気になる点・質疑応答・確認すること・文字起こし）を読んで、打ち合わせの記録の形で返す
// ・notionAudio ：そのページの録音（「音声」の1ファイル）を Storage「house-builder」に写す
// 画像は読み取りにだけ使い、保存しない
//
// 使う Secrets:
//   ANTHROPIC_API_KEY … 読み取り・反映・チェックなど（共用・設定済み）
//   OPENAI_API_KEY    … 完成イメージ（共用・設定済み）
//   ALLOWED_EMAIL     … 本人のログイン用メールアドレス（共用・設定済み）
//   FAMILY_EMAILS     … 家族のログイン用メールアドレス（家族に使ってもらうアプリ共通・カンマ区切り・本人がダッシュボードで設定）
//   HB_ALLOWED_EMAILS … このアプリだけ使える人（任意・カンマ区切り）
//   NOTION_API_KEY    … 打ち合わせの取り込み（議事録アプリと共用・設定済み）
//   MINUTES_DATA_SOURCE_ID … 議事録アプリのデータベース（任意。なければ議事録アプリと同じ既定値）
// モデルは共通設定（app_settings: house-builder/read_model, review_model, render_model）から読む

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
const OPENAI_API_KEY = env("OPENAI_API_KEY");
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

// ── アプリ側と同じ種類の一覧 ──
const ROOM_TYPES = [
  "LDK", "リビング", "ダイニング", "キッチン", "洋室", "主寝室", "子ども部屋", "和室", "書斎",
  "浴室", "洗面所", "トイレ", "ランドリー", "玄関", "ホール", "廊下", "階段", "WIC", "収納", "納戸",
  "SIC", "パントリー", "ガレージ", "吹抜", "バルコニー", "ポーチ", "ウッドデッキ",
];
const OPENING_KINDS = ["door", "sliding", "entrance", "window", "tall_window", "small_window"];
const FURN_KINDS = [
  "sofa3", "sofa2", "dining4", "dining6", "lowtable", "tv", "kitchenI", "kitchenIs", "fridge", "cupboard",
  "bedS", "bedSD", "bedD", "bedQ", "desk", "shelf", "wardrobe", "washer", "tub", "vanity", "toilet",
  "piano", "car", "carK", "bike", "plant",
];

const ROOM_ITEM = {
  type: "object",
  properties: {
    floor: { type: "integer", enum: [1, 2, 3], description: "階" },
    type: { type: "string", enum: ROOM_TYPES, description: "部屋の種類。いちばん近いもの" },
    name: { type: "string", description: "図に書かれている部屋名（例：LDK 18帖、洋室1）。なければ種類名" },
    x: { type: "number", description: "左端（mm）" },
    y: { type: "number", description: "上端（mm）" },
    w: { type: "number", description: "横の長さ（mm）" },
    h: { type: "number", description: "縦の長さ（mm）" },
  },
  required: ["floor", "type", "name", "x", "y", "w", "h"],
};
const OPENING_ITEM = {
  type: "object",
  properties: {
    floor: { type: "integer", enum: [1, 2, 3] },
    kind: { type: "string", enum: OPENING_KINDS, description: "door=開き戸, sliding=引き戸, entrance=玄関ドア, window=腰窓, tall_window=掃き出し窓, small_window=小窓・トイレや浴室の窓" },
    x: { type: "number", description: "中心のX（mm）。壁の線の上" },
    y: { type: "number", description: "中心のY（mm）。壁の線の上" },
    w: { type: "number", description: "幅（mm）" },
    dir: { type: "string", enum: ["h", "v"], description: "h=横の壁（左右に伸びる壁）にある, v=縦の壁にある" },
  },
  required: ["floor", "kind", "x", "y", "w", "dir"],
};
const FURN_ITEM = {
  type: "object",
  properties: {
    floor: { type: "integer", enum: [1, 2, 3] },
    kind: { type: "string", enum: FURN_KINDS },
    x: { type: "number", description: "中心X（mm）" },
    y: { type: "number", description: "中心Y（mm）" },
    rot: { type: "integer", enum: [0, 90, 180, 270], description: "回転（時計回り）。0は背もたれ・ベッドの頭が上（北）側" },
  },
  required: ["floor", "kind", "x", "y", "rot"],
};

const PLAN_RULES = `座標のルール：
- 単位は mm。画像の上を「上」とし、X は右へ、Y は下へ増える。
- 日本の木造住宅は 910mm（半間 455mm）のマス目でできていることが多い。寸法線・帖数・マス目から縮尺を決め、部屋の端はできるだけ 455mm の倍数にそろえる。
- 1つの階の部屋どうしは重ならず、すき間なく並ぶようにする（壁の厚みは考えず、壁の中心線で区切る）。
- 階段は上下の階（1階と2階、3階があれば2階と3階）で同じ位置・同じ大きさにする。3階建ての図面なら3階もすべて読み取り、floor=3 で入れる。
- 吹抜は上の階の部屋として入れる。バルコニーは2階か3階、ポーチ・ウッドデッキは1階。
- 帖数から寸法を出すときは 1帖＝1.62㎡ で考える。
- 窓・ドアは部屋の境目（壁の線）の上に置く。図に描かれているものだけでよい。`;

const READ_TOOL = {
  name: "save_plan",
  description: "読み取った間取りを記録する",
  input_schema: {
    type: "object",
    properties: {
      readable: { type: "boolean", description: "間取り図・建物の写真や動画として読み取れたら true" },
      source: { type: "string", enum: ["drawing", "photo", "video", "sketch"], description: "drawing=間取り図, photo=部屋の写真, video=ルームツアー動画のコマ, sketch=手書き" },
      title: { type: "string", description: "短い名前（例：4LDK 総二階 31坪）" },
      floors: { type: "integer", enum: [1, 2, 3] },
      building_w: { type: "number", description: "建物全体の横幅（mm）" },
      building_d: { type: "number", description: "建物全体の縦（mm）" },
      scale_basis: { type: "string", description: "縮尺を何で決めたか（寸法線、帖数、マス目、家具の大きさから推定 など）" },
      confidence: { type: "string", enum: ["high", "mid", "low"], description: "寸法の確からしさ" },
      rooms: { type: "array", items: ROOM_ITEM },
      openings: { type: "array", items: OPENING_ITEM },
      furniture: { type: "array", items: FURN_ITEM, description: "図や写真に描かれている主な家具（あれば）" },
      features: { type: "array", items: { type: "string" }, description: "この間取りのよいところ・特徴（回遊動線、ファミリークローゼット、室内窓 など）。3〜8個" },
      notes: { type: "string", description: "読めなかった所・推測した所。なければ空" },
    },
    required: ["readable", "title", "floors", "rooms", "openings", "features", "confidence", "scale_basis"],
  },
};

const APPLY_TOOL = {
  name: "save_plan",
  description: "参考を反映した新しい間取りを記録する",
  input_schema: {
    type: "object",
    properties: {
      ok: { type: "boolean", description: "反映できたら true" },
      summary: { type: "string", description: "どんな考え方で反映したか。2〜3文" },
      changes: { type: "array", items: { type: "string" }, description: "変えたところを具体的に（例：洗面所を1820×1820から2730×1820に広げ、ファミクロを追加）" },
      cautions: { type: "array", items: { type: "string" }, description: "反映したことで悪くなった点・確認が必要な点（狭くなった部屋、容積率、コスト増 など）" },
      rooms: { type: "array", items: ROOM_ITEM, description: "反映後のすべての部屋（変えていない部屋も全部入れる）" },
      openings: { type: "array", items: OPENING_ITEM, description: "反映後のすべての窓・ドア" },
      furniture: { type: "array", items: FURN_ITEM, description: "反映後のすべての家具（変えていない家具も全部入れる）" },
    },
    required: ["ok", "summary", "changes", "cautions", "rooms", "openings", "furniture"],
  },
};

const REVIEW_TOOL = {
  name: "save_review",
  description: "間取りのチェック結果を記録する",
  input_schema: {
    type: "object",
    properties: {
      overall: { type: "string", description: "全体の印象を2〜3文" },
      good: { type: "array", items: { type: "string" }, description: "よいところ（3〜6個）" },
      issues: {
        type: "array",
        items: {
          type: "object",
          properties: {
            level: { type: "string", enum: ["high", "mid", "low"], description: "high=住んでから後悔しやすい・直すのが大変／mid=暮らし方次第で困る／low=好みの範囲" },
            category: { type: "string", enum: ["動線", "収納", "採光・通風", "音・プライバシー", "家事", "子育て・将来", "コスト", "構造", "法規", "家具・寸法", "その他"] },
            title: { type: "string" },
            detail: { type: "string", description: "どういう場面で困るか。具体的な部屋名・寸法を入れて2〜3文" },
            suggestion: { type: "string", description: "どう直すとよいか。1〜2文" },
          },
          required: ["level", "category", "title", "detail", "suggestion"],
        },
      },
      ask_builder: { type: "array", items: { type: "string" }, description: "ハウスメーカーの打ち合わせで聞くとよいこと（3〜8個）" },
    },
    required: ["overall", "good", "issues", "ask_builder"],
  },
};

const SYSTEM = `あなたは日本の注文住宅にくわしい一級建築士のアシスタントです。間取り図を正確に数値化し、暮らしやすさとコストの両方から、施主が後悔しないように手伝います。
- 出力はすべて日本語。
- 推測で埋めたところは notes や cautions で正直に伝える。
- 法律の最終判断はせず、確認すべき点として伝える。

${PLAN_RULES}`;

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

// ── 土地の資料を読む・土地の注意点 ──
const S = (d: string) => ({ type: ["string", "null"], description: d });
const N = (d: string) => ({ type: ["number", "null"], description: d });
const LAND_TOOL = {
  name: "save_land",
  description: "土地の情報と、この土地で家を建てるときの注意点を記録する",
  input_schema: {
    type: "object",
    properties: {
      fields: {
        type: "object",
        description: "資料から読み取れた値だけ入れる。読めない・書いていない項目は null。推測で埋めない。",
        properties: {
          address: S("所在地・住所"), price: N("土地の価格（万円）"), area: N("敷地面積（㎡、登記・実測の値）"),
          w: N("間口（m）"), d: N("奥行（m）"), chimoku: S("地目（宅地など）"),
          zone: S("用途地域。次のどれか：第一種低層住居専用地域/第二種低層住居専用地域/田園住居地域/第一種中高層住居専用地域/第二種中高層住居専用地域/第一種住居地域/第二種住居地域/準住居地域/近隣商業地域/準工業地域"),
          kenpei: N("建蔽率（%）"), youseki: N("容積率（%）"),
          fire: S("防火の指定。なし/法22条区域/準防火地域/防火地域 のどれか"),
          koudo: S("高度地区。なし/第1種/第2種/第3種/その他 のどれか"), absH: N("絶対高さ制限（m）"),
          road: N("前面道路の幅員（m）"), roadDir: S("道路の方角。南/北/東/西"), frontage: N("接道の長さ（m）"),
          roadType: S("道路の種類。公道/私道/42条2項道路/位置指定道路 のどれか"),
          setback: N("外壁後退（m）"), corner: { type: ["boolean", "null"] },
          diff: N("道路との高低差（m、敷地が高ければ正）"),
          water: S("上水道（引込済/前面道路まで/なし）"), sewer: S("下水（公共下水/浄化槽）"), gas: S("ガス（都市ガス/プロパン/なし）"),
          ground: S("地盤（良い/普通/弱い/不明）"), hazard: S("ハザード（浸水・土砂など）"), memo: S("その他の重要な条件（建築条件・地区計画・建築協定・擁壁など）"),
        },
      },
      cautions: { type: "array", items: { type: "object", properties: { level: { type: "string", enum: ["ng", "warn", "info"] }, title: { type: "string" }, detail: { type: "string" } }, required: ["level", "title", "detail"] }, description: "この土地で家を建てるときに気をつけること・確認すべきこと（3〜10件）" },
      summary: { type: "string", description: "この土地のひとことまとめ" },
    },
    required: ["fields", "cautions", "summary"],
  },
};
async function land(body: any) {
  const list = images(body);
  const cur = JSON.stringify(body.land ?? {}).slice(0, 8000);
  const content = [
    ...imageBlocks(list),
    {
      type: "text",
      text: [
        list.length ? "これらは土地の資料（販売図面・重要事項説明書・測量図・公図・登記・現地の写真など）です。書かれている値を正確に読み取って save_land の fields に入れてください。" : "次の土地の情報をもとに、注意点をまとめて save_land に記録してください（fields は空のオブジェクトでかまいません）。",
        `今アプリに入っている土地の情報：${cur}`,
        "cautions には、この土地に家（木造2〜3階建て）を建てるときに施主が後悔しないための注意点を入れる。例：セットバック、接道2m、北側斜線・高さ制限で3階が難しいか、防火地域の窓や外壁のコスト、高低差・擁壁・地盤改良の費用、上下水道の引込み費用、浸水リスク、建築条件、日当たり。金額の目安があれば書く。",
      ].join("\n"),
    },
  ];
  const model = await setting("review_model", "claude-sonnet-5-5");
  const { input } = await claude(model, content, LAND_TOOL, SYSTEM, 6000);
  return { land: input, model };
}

// ── 読み取り ──
// deno-lint-ignore no-explicit-any
async function read(body: any) {
  const list = images(body);
  if (!list.length) throw new HttpError(400, "画像がありません");
  const note = String(body.note ?? "").trim().slice(0, 800);
  const kinds = Array.isArray(body.kinds) ? body.kinds.map((x: unknown) => String(x).slice(0, 40)) : [];
  const content = [
    ...imageBlocks(list, kinds),
    {
      type: "text",
      text: [
        "これらの画像から、家の間取りを読み取って save_plan に記録してください。",
        "間取り図なら寸法線・帖数から正確に。部屋の写真や動画のコマしかない場合は、家具や建具の大きさから部屋の広さと並びを推定し、confidence を low にしてください。",
        "動画のコマは同じ家を順番に歩いて撮ったものです。部屋のつながりを考えて1つの間取りにまとめてください。",
        "座標は建物の左上を (0,0) にしてください。",
        note ? `利用者からのメモ：${note}` : "",
      ].filter(Boolean).join("\n"),
    },
  ];
  const model = await setting("read_model", "claude-opus-5-5");
  const { input, stop } = await claude(model, content, READ_TOOL, SYSTEM, 16000);
  if (input.readable === false) throw new HttpError(422, "間取りとして読み取れませんでした。間取り図全体が写るように撮るか、別の画像でお試しください");
  if (stop === "max_tokens") input.notes = [input.notes, "間取りが大きいため、途中までしか読めていない可能性があります"].filter(Boolean).join(" / ");
  return { plan: input, model };
}

// ── 今の間取りに反映 ──
// deno-lint-ignore no-explicit-any
async function apply(body: any) {
  const list = images(body);
  const note = String(body.note ?? "").trim().slice(0, 1500);
  if (!list.length && !note) throw new HttpError(400, "参考の画像か、変えたいことを入れてください");
  const current = JSON.stringify(body.current ?? {}).slice(0, 60000);
  const site = JSON.stringify(body.site ?? {}).slice(0, 2000);
  const content = [
    ...imageBlocks(list),
    {
      type: "text",
      text: [
        "今の間取り（座標は敷地の左上が (0,0)、単位mm。Yが大きいほど道路側）：",
        current,
        "敷地と制限：",
        site,
        list.length ? "上の画像は、Instagram などで見つけた「こうしたい」という参考です。参考のよいところ（動線・収納・つくりなど）を読み取り、今の間取りに取り入れてください。" : "",
        note ? `利用者のリクエスト：${note}` : "",
        "ルール：",
        "- 今の間取りの外形・敷地内の位置はできるだけ保つ。どうしても広げる場合は、建蔽率・容積率の上限を超えないこと。",
        "- 変える必要のない部屋・窓・ドア・家具は、座標をそのまま残して全部入れる。",
        "- 座標は今の間取りと同じ（敷地の左上が原点）。",
        "- 参考を取り入れられない・取り入れると悪くなる点は cautions に正直に書く。",
      ].filter(Boolean).join("\n"),
    },
  ];
  const model = await setting("read_model", "claude-opus-5-5");
  const { input, stop } = await claude(model, content, APPLY_TOOL, SYSTEM, 20000);
  if (stop === "max_tokens") throw new HttpError(502, "間取りが大きすぎて最後まで作れませんでした。リクエストを小さく分けてお試しください");
  return { plan: input, model };
}

// ── AIチェック ──
// deno-lint-ignore no-explicit-any
async function review(body: any) {
  const plan = JSON.stringify(body.plan ?? {}).slice(0, 60000);
  const family = String(body.family ?? "").slice(0, 800);
  const content = [{
    type: "text",
    text: [
      "次の間取りを、住んでから後悔しないかという目で細かくチェックして save_review に記録してください。",
      "座標は敷地の左上が原点、単位mm、Yが大きいほど道路側。roadDir は道路の方角です。",
      plan,
      family ? `家族・暮らし方：${family}` : "",
      "見る点の例：玄関〜洗面〜キッチンの動線、洗濯動線（洗う・干す・しまう）、収納量と場所、来客時の視線、トイレの音、寝室と子ども部屋の音、日当たり（方角）、窓の数と位置、家具を置いたときの通路幅（60cm以上）、ドアと家具のぶつかり、コンセント・テレビ位置、将来の子ども部屋の分け方、老後の1階だけでの生活、総二階かどうか・凹凸の多さによるコスト、階段の位置。",
    ].filter(Boolean).join("\n"),
  }];
  const model = await setting("review_model", "claude-sonnet-5-5");
  const { input } = await claude(model, content, REVIEW_TOOL, SYSTEM, 8000);
  return { review: input, model };
}


// ── 要望から間取りをつくる ──
// deno-lint-ignore no-explicit-any
async function generate(body: any) {
  const wish = String(body.wish ?? "").trim().slice(0, 2000);
  const site = JSON.stringify(body.site ?? {}).slice(0, 3000);
  const list = images(body);
  const content = [
    ...imageBlocks(list),
    {
      type: "text",
      text: [
        "次の敷地と要望に合う、日本の木造2階建て（要望や敷地が狭い場合は3階建て、または平屋）の間取りを1案つくって save_plan に記録してください。",
        "座標は敷地の左上が (0,0)、単位mm。Yが大きいほど道路側。roadDir は道路の方角（日当たりを考えて、LDKは南側を優先）。",
        "建蔽率・容積率の上限を必ず守る。外壁は敷地境界から600mm以上離す。駐車場の要望があれば、道路側に車を置けるスペースを残し、furniture に car を入れる。",
        "910mmのマス目にそろえ、上下の階の階段は同じ位置。窓・ドアもすべての部屋に入れる。主な家具（キッチン・冷蔵庫・ダイニング・ソファ・テレビ台・ベッド・洗濯機・浴槽・便器）も置く。",
        `敷地と制限：${site}`,
        wish ? `家族・要望：${wish}` : "",
        list.length ? "画像は、好みの雰囲気や間取りの参考です。" : "",
      ].filter(Boolean).join("\n"),
    },
  ];
  const model = await setting("read_model", "claude-opus-5-5");
  const { input, stop } = await claude(model, content, APPLY_TOOL, SYSTEM, 20000);
  if (stop === "max_tokens") throw new HttpError(502, "間取りが大きすぎて最後まで作れませんでした。要望を短くしてお試しください");
  return { plan: input, model };
}

// ── 家具の自動配置 ──
const FURNISH_TOOL = {
  name: "save_furniture",
  description: "置いた家具を記録する",
  input_schema: {
    type: "object",
    properties: {
      furniture: { type: "array", items: FURN_ITEM, description: "置いた家具（既存の家具も残すなら全部）" },
      notes: { type: "array", items: { type: "string" }, description: "置き方のポイント・気をつけること（通路幅、ドアとの干渉、コンセント位置など）" },
    },
    required: ["furniture", "notes"],
  },
};
// deno-lint-ignore no-explicit-any
async function furnish(body: any) {
  const plan = JSON.stringify(body.plan ?? {}).slice(0, 60000);
  const custom = JSON.stringify(body.custom ?? []).slice(0, 4000);
  const target = String(body.target ?? "").slice(0, 200);
  const wish = String(body.wish ?? "").slice(0, 800);
  const content = [{
    type: "text",
    text: [
      "次の間取りに、暮らしやすい家具の配置をして save_furniture に記録してください。座標は敷地の左上が原点、単位mm、x,y は家具の中心。",
      "家具の大きさ（mm、回転0のとき 幅×奥行）：sofa3 2000×880, sofa2 1600×850, lowtable 1000×500, tv 1800×420, dining4 1350×800（椅子込みで周りに600mm）, dining6 1800×900, kitchenI 2550×650, kitchenIs 2590×970, fridge 690×740, cupboard 1200×450, bedS 970×1950, bedSD 1200×1950, bedD 1400×1950, bedQ 1600×1950, desk 1000×600, shelf 900×350, wardrobe 1000×600, washer 640×640, tub 1600×800, vanity 750×550, toilet 400×700, piano 1550×650, plant 400×400, car 1750×4700, carK 1480×3400, bike 600×1800。",
      "回転0のとき、背もたれ・ベッドの頭・テレビ台の背・便器のタンクは上（Yが小さい側）。rot は時計回り。",
      "家具は部屋の中に収め、壁に寄せる。家具どうし・ドアの開く範囲と重ねない。通路は600mm以上あける。窓の前に背の高い家具を置かない。",
      custom !== "[]" ? `家族が持っている家具（kind に "custom:id" と書けば置けます）：${custom}` : "",
      target ? `対象：${target}（それ以外の部屋の家具はそのまま残して全部返す）` : "全部の部屋に置く。今ある家具はよければ残してよい。",
      wish ? `要望：${wish}` : "",
      plan,
    ].filter(Boolean).join("\n"),
  }];
  // 家族の家具も置けるように kind の制限をゆるめる
  const tool = JSON.parse(JSON.stringify(FURNISH_TOOL));
  delete tool.input_schema.properties.furniture.items.properties.kind.enum;
  tool.input_schema.properties.furniture.items.properties.kind.description = `家具の種類：${FURN_KINDS.join(", ")} または custom:id`;
  const model = await setting("review_model", "claude-sonnet-5-5");
  const { input } = await claude(model, content, tool, SYSTEM, 12000);
  return { result: input, model };
}

// ── 写真から3D家具 ──
const PART = {
  type: "object",
  properties: {
    shape: { type: "string", enum: ["box", "cylinder", "sphere", "cone"], description: "形" },
    x: { type: "number", description: "部品の中心X（mm）。家具の中心が0、右が＋" },
    y: { type: "number", description: "部品の中心の高さ（mm）。床が0" },
    z: { type: "number", description: "部品の中心Z（mm）。家具の中心が0、正面（手前）が＋" },
    w: { type: "number", description: "幅 X方向（mm）。cylinder/sphere/cone は直径" },
    h: { type: "number", description: "高さ（mm）" },
    d: { type: "number", description: "奥行 Z方向（mm）。cylinder/sphere/cone は直径（w と同じでよい）" },
    color: { type: "string", description: "色 #rrggbb（写真の色に近く）" },
    material: { type: "string", enum: ["wood", "fabric", "metal", "glass", "plastic", "leather", "stone", "plant"], description: "質感" },
    rx: { type: "number", description: "X軸まわりの傾き（度）。背もたれの傾きなど。なければ0" },
  },
  required: ["shape", "x", "y", "z", "w", "h", "d", "color", "material"],
};
const FURNITURE_TOOL = {
  name: "save_model",
  description: "写真の家具を、部品の組み合わせで3Dにしたものを記録する",
  input_schema: {
    type: "object",
    properties: {
      ok: { type: "boolean", description: "家具が写っていて形を作れたら true" },
      name: { type: "string", description: "短い名前（例：グレーの3人掛けソファ）" },
      category: { type: "string", enum: ["リビング", "ダイニング・キッチン", "寝室・個室", "水まわり", "その他", "外"] },
      w: { type: "number", description: "全体の幅（mm）" },
      d: { type: "number", description: "全体の奥行（mm）" },
      h: { type: "number", description: "全体の高さ（mm）" },
      size_basis: { type: "string", description: "大きさを何から決めたか（商品ページの寸法、一般的な大きさから推定 など）" },
      parts: { type: "array", items: PART, description: "部品（6〜40個）。脚・座面・背もたれ・ひじ掛け・クッション・天板・扉・取っ手など、見た目の特徴がわかるように" },
      notes: { type: "string", description: "置くときのポイント（必要な通路、扉の開く向きなど）" },
    },
    required: ["ok", "name", "category", "w", "d", "h", "parts", "size_basis"],
  },
};
// deno-lint-ignore no-explicit-any
async function furniture(body: any) {
  const list = images(body);
  if (!list.length) throw new HttpError(400, "家具の写真がありません");
  const note = String(body.note ?? "").slice(0, 600);
  const content = [
    ...imageBlocks(list),
    {
      type: "text",
      text: [
        "写真の家具を、箱・円柱・球・円すいの部品を組み合わせて3Dにして save_model に記録してください。",
        "全体は x: -w/2〜w/2、z: -d/2〜d/2、y: 0〜h に収める。正面（座る側・扉の側）を z の＋側にする。",
        "部品は重なってよい。色は写真に合わせる。寸法が写っていれば（商品ページのスクショなど）その数字を使う。",
        note ? `利用者のメモ（寸法など）：${note}` : "",
      ].filter(Boolean).join("\n"),
    },
  ];
  const model = await setting("review_model", "claude-sonnet-5-5");
  const { input } = await claude(model, content, FURNITURE_TOOL, "あなたは家具の写真から、正確な大きさと形を読み取る3Dモデラーです。出力は日本語。", 8000);
  if (input.ok === false || !(input.parts || []).length) throw new HttpError(422, "家具の形を読み取れませんでした。家具全体が写った写真でお試しください");
  return { model3d: input, model };
}

// ── 完成イメージ（OpenAI の画像モデル） ──
// deno-lint-ignore no-explicit-any
async function render(body: any) {
  if (!OPENAI_API_KEY) throw new HttpError(500, "OPENAI_API_KEY が設定されていません");
  const img = String(body.image ?? "");
  if (img.length < 100) throw new HttpError(400, "画像がありません");
  if (img.length > 8_000_000) throw new HttpError(413, "画像が大きすぎます");
  const style = String(body.style ?? "").slice(0, 600);
  const room = String(body.room ?? "").slice(0, 200);
  const prompt = [
    "This is a rough 3D screenshot of a planned Japanese wooden house interior (or exterior). Re-render it as a photorealistic architectural visualization photo.",
    "Keep exactly the same camera angle, room shape, wall and window/door positions, furniture positions and sizes. Do not add or remove windows, doors or rooms.",
    "Make materials realistic: wood flooring, white wallpaper, natural daylight through the windows, soft shadows, realistic furniture of the same type and color.",
    room ? `Room: ${room}.` : "",
    style ? `Interior style requested by the owner (in Japanese): ${style}` : "Style: warm, simple modern Japanese home.",
    "No text, no people, no watermark.",
  ].filter(Boolean).join(" ");
  const bytes = Uint8Array.from(atob(img), (c) => c.charCodeAt(0));
  const first = await setting("render_model", "gpt-image-2.5-flare");
  const models = [...new Set([first, "gpt-image-2.6-flare", "gpt-image-2.5-flare", "chatgpt-image-latest"])];
  let last = "";
  for (const model of models) {
    const fd = new FormData();
    fd.append("model", model);
    fd.append("prompt", prompt);
    fd.append("image[]", new Blob([bytes], { type: "image/png" }), "view.png");
    fd.append("size", body.portrait ? "1024x1536" : "1536x1024");
    fd.append("quality", "medium");
    const r = await fetch("https://api.openai.com/v1/images/edits", { method: "POST", headers: { Authorization: `Bearer ${OPENAI_API_KEY}` }, body: fd });
    const txt = await r.text();
    if (r.ok) {
      const d = JSON.parse(txt);
      const b64 = d.data?.[0]?.b64_json;
      if (b64) return { image: b64, model };
      last = "画像が返ってきませんでした"; continue;
    }
    console.error("openai image", model, r.status, txt.slice(0, 600));
    last = `(${r.status}) ${txt.slice(0, 200)}`;
    if (r.status === 400 || r.status === 404) {
      if (/model|not found|does not exist|invalid_model|unsupported/i.test(txt)) continue;
      const m = txt.match(/"message"\s*:\s*"([^"]+)"/);
      throw new HttpError(502, `画像を作れませんでした：${m ? m[1] : txt.slice(0, 200)}`);
    }
    if (r.status === 429 || r.status >= 500) { await new Promise((s) => setTimeout(s, 2000)); continue; }
    throw new HttpError(502, `画像を作れませんでした ${last}`);
  }
  throw new HttpError(502, `画像を作れませんでした ${last}`);
}

// ── 打ち合わせの記録（Notionの議事録から取り込む）──
const NOTION_KEY = () => env("NOTION_API_KEY", "NOTION_TOKEN");
const MINUTES_DS = () => env("MINUTES_DATA_SOURCE_ID") || "41a85790-2406-818c-9fb4-000b58841972";
// deno-lint-ignore no-explicit-any
async function notion(path: string, method = "GET", body?: unknown): Promise<any> {
  if (!NOTION_KEY()) throw new HttpError(500, "NOTION_API_KEY が設定されていません");
  const r = await fetch(`https://api.notion.com/v1/${path}`, {
    method, headers: { Authorization: `Bearer ${NOTION_KEY()}`, "Notion-Version": "2025-09-03", "Content-Type": "application/json" },
    body: body === undefined ? undefined : JSON.stringify(body),
  });
  const d = await r.json().catch(() => ({}));
  if (!r.ok) throw new HttpError(r.status === 404 ? 404 : 502, `Notion: ${d.message ?? r.status}`);
  return d;
}
// deno-lint-ignore no-explicit-any
const plain = (rt: any[] = []) => rt.map((t) => t.plain_text ?? "").join("");
// 家づくりの打ち合わせかどうか（タイトルで見分ける。仕事の議事録は家族に見せない）
const HOUSE_WORDS = /ウッドランド|ケーナイン|フォーライフ|ヤザワ|矢澤|矢沢|住宅|間取り|見積|ハウス|工務店|注文住宅|土地|賃貸併用|家づくり|新居|新築|外構|ショールーム|地盤|着工|引渡|引き渡|請負|重要事項|設計|施工|仕様|オプション|坪|断熱|キッチン|ローン/;
const NOT_HOUSE = /先生|病院|医院|クリニック|薬局|漢方|処方|外科|内科|医師|ドクター|MR|面談|セミナー|講演|勉強会|製品|副作用/;
const isHouse = (title: string) => HOUSE_WORDS.test(title) && !NOT_HOUSE.test(title);
const MAKERS: [RegExp, string][] = [[/ウッドランド/, "ウッドランド"], [/ケーナイン/, "ケーナイン"], [/フォーライフ/, "フォーライフ"], [/ヤザワ|矢澤|矢沢/, "ヤザワランバー"]];
const makerOf = (s: string) => MAKERS.find(([re]) => re.test(s))?.[1] ?? "";
const pageIdOf = (s: string) => {
  const m = String(s ?? "").replace(/-/g, "").match(/([0-9a-f]{32})(?![0-9a-f])/i);
  if (!m) throw new HttpError(400, "Notionのページが見つかりません");
  return m[1].toLowerCase();
};
// deno-lint-ignore no-explicit-any
function pageMeta(p: any) {
  const props = p.properties ?? {};
  // deno-lint-ignore no-explicit-any
  const vals = Object.values(props) as any[];
  const title = plain(vals.find((v) => v.type === "title")?.title);
  const date = (props["日付"]?.date?.start ?? vals.find((v) => v.type === "date")?.date?.start ?? p.created_time ?? "").toString();
  const files = (props["音声"]?.type === "files" ? props["音声"] : vals.find((v) => v.type === "files"))?.files ?? [];
  return { title, date, files };
}

async function notionList() {
  // deno-lint-ignore no-explicit-any
  const out: any[] = [];
  let cursor: string | undefined;
  let n = 0;
  do {
    const r = await notion(`data_sources/${MINUTES_DS()}/query`, "POST", { page_size: 100, sorts: [{ timestamp: "created_time", direction: "descending" }], ...(cursor ? { start_cursor: cursor } : {}) });
    for (const p of r.results ?? []) {
      if (p.archived || p.in_trash) continue;
      const m = pageMeta(p);
      if (!isHouse(m.title)) continue;
      out.push({ id: p.id.replace(/-/g, ""), title: m.title, date: m.date, maker: makerOf(m.title), audio: m.files.length, url: p.url });
    }
    cursor = r.has_more ? r.next_cursor : undefined;
  } while (cursor && ++n < 10);
  return { pages: out };
}

// deno-lint-ignore no-explicit-any
async function children(id: string): Promise<any[]> {
  // deno-lint-ignore no-explicit-any
  const all: any[] = [];
  let cursor = "";
  do {
    const r = await notion(`blocks/${id}/children?page_size=100${cursor ? `&start_cursor=${cursor}` : ""}`);
    all.push(...(r.results ?? []));
    cursor = r.has_more ? r.next_cursor : "";
  } while (cursor);
  return all;
}

// 議事録アプリが書いた本文を、見出しごとに分けて読む
// deno-lint-ignore no-explicit-any
function parseBlocks(blocks: any[]) {
  // deno-lint-ignore no-explicit-any
  const out: any = { meta: "", summary: "", proposal: [], money: [], pros: [], cons: [], qa: [], todos: [], decisions: [], extra: [], transcript: "" };
  let sec = "", group: { heading: string; points: string[] } | null = null;
  const KEYS: Record<string, string> = { "要約": "summary", "提案・説明の内容": "proposal", "議題と要点": "proposal", "話した内容": "proposal", "要点": "proposal", "金額・条件": "money", "良い点": "pros", "気になる点": "cons", "質疑応答": "qa", "確認・検討すること": "todos", "ToDo": "todos", "やること・確認すること": "todos", "決定事項": "decisions", "文字起こし全文": "transcript" };
  const tr: string[] = [], sum: string[] = [];
  for (const b of blocks) {
    const t = b.type, v = b[t] ?? {};
    const text = plain(v.rich_text).trim();
    if (t === "heading_1" || t === "heading_2") {
      sec = KEYS[text] ?? `x:${text}`; group = null;
      if (sec.startsWith("x:") && text !== "音声") { group = { heading: text, points: [] }; out.extra.push(group); }
      continue;
    }
    if (!sec) { if (t === "paragraph" && text && !out.meta) out.meta = text; continue; }
    if (!text && t !== "to_do") continue;
    if (sec === "summary") { if (text) sum.push(text); continue; }
    if (sec === "transcript") { tr.push(plain(v.rich_text)); continue; }
    if (sec === "proposal") {
      if (t === "heading_3") { group = { heading: text, points: [] }; out.proposal.push(group); }
      else { if (!group) { group = { heading: "", points: [] }; out.proposal.push(group); } group.points.push(text); }
      continue;
    }
    if (sec === "qa") {
      if (/^Q[.．:：]\s*/.test(text) || t === "bulleted_list_item") out.qa.push({ q: text.replace(/^Q[.．:：]\s*/, ""), a: "" });
      else if (out.qa.length) { const last = out.qa[out.qa.length - 1]; last.a = (last.a ? last.a + "\n" : "") + text.replace(/^A[.．:：]\s*/, ""); }
      continue;
    }
    if (sec === "todos") { if (text) out.todos.push({ task: text, done: !!v.checked }); continue; }
    if (sec === "money" || sec === "pros" || sec === "cons" || sec === "decisions") { out[sec].push(text); continue; }
    if (group) { if (t === "heading_3") group.points.push(`【${text}】`); else group.points.push(text); }
  }
  out.summary = sum.join("\n");
  out.transcript = tr.join("");
  return out;
}

async function notionImport(body: { page?: string }) {
  const id = pageIdOf(body.page ?? "");
  const p = await notion(`pages/${id}`);
  const parent = String(p.parent?.data_source_id ?? "").replace(/-/g, "");
  if (parent !== MINUTES_DS().replace(/-/g, "")) throw new HttpError(400, "議事録アプリのページだけ取り込めます");
  const m = pageMeta(p);
  if (NOT_HOUSE.test(m.title)) throw new HttpError(400, "家づくり以外の議事録は取り込めません");
  const x = parseBlocks(await children(id));
  const who = (x.meta.match(/相手[:：]\s*([^　]+?)(?=\s{2,}|　|録音時間|$)/)?.[1] ?? "").trim();
  const dur = x.meta.match(/録音時間[:：]\s*([0-9:]+)/)?.[1] ?? "";
  return {
    meeting: {
      notion_id: id, notion_url: p.url, title: m.title, date: m.date.slice(0, 10), time: m.date.length > 10 ? m.date : "",
      maker: makerOf(`${m.title} ${who}`), counterpart: who, duration: dur,
      summary: x.summary, proposal: x.proposal, money: x.money, pros: x.pros, cons: x.cons, qa: x.qa, todos: x.todos, decisions: x.decisions, extra: x.extra,
      transcript: x.transcript,
      // deno-lint-ignore no-explicit-any
      audio: m.files.map((f: any, i: number) => ({ i, name: f.name || `録音${i + 1}`, path: "" })),
    },
  };
}

// 録音を1ファイルずつ Storage に写す（Notionのファイルの住所は1時間で切れるので、毎回ページを読み直す）
async function notionAudio(body: { page?: string; meeting?: string; index?: number }) {
  const id = pageIdOf(body.page ?? "");
  const mid = String(body.meeting ?? "").replace(/[^A-Za-z0-9_-]/g, "");
  if (!mid) throw new HttpError(400, "打ち合わせが指定されていません");
  const p = await notion(`pages/${id}`);
  if (String(p.parent?.data_source_id ?? "").replace(/-/g, "") !== MINUTES_DS().replace(/-/g, "")) throw new HttpError(400, "議事録アプリのページだけ取り込めます");
  const m = pageMeta(p);
  const i = Number(body.index ?? 0);
  const f = m.files[i];
  if (!f) throw new HttpError(404, "その録音はNotionにありません");
  const url = f.file?.url ?? f.external?.url;
  if (!url) throw new HttpError(404, "録音の住所が読めません");
  const r = await fetch(url);
  if (!r.ok) throw new HttpError(502, `録音を読み込めませんでした（${r.status}）`);
  const bytes = new Uint8Array(await r.arrayBuffer());
  const name = String(f.name || `録音${i + 1}.m4a`);
  const ext = (name.split(".").pop() || "m4a").toLowerCase().replace(/[^a-z0-9]/g, "") || "m4a";
  const type = ext === "mp3" ? "audio/mpeg" : ext === "wav" ? "audio/wav" : ext === "webm" ? "audio/webm" : "audio/mp4";
  const path = `meetings/${mid}/${String(i + 1).padStart(2, "0")}.${ext}`;
  const { error } = await admin.storage.from("house-builder").upload(path, bytes, { contentType: type, upsert: true });
  if (error) throw new HttpError(500, `録音を保存できませんでした：${error.message}`);
  return { i, name, path, size: bytes.length, type };
}

// ── 家族として登録 ──
async function join(uid: string) {
  const { error } = await admin.from("hb_members").upsert({ user_id: uid });
  if (error) throw new HttpError(500, error.message);
  return { ok: true };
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
      case "join": return json(await join(uid));
      case "read": return json(await read(body));
      case "generate": return json(await generate(body));
      case "furnish": return json(await furnish(body));
      case "furniture": return json(await furniture(body));
      case "render": return json(await render(body));
      case "apply": return json(await apply(body));
      case "review": return json(await review(body));
      case "land": return json(await land(body));
      case "notionList": await mustMember(uid); return json(await notionList());
      case "notionImport": await mustMember(uid); return json(await notionImport(body));
      case "notionAudio": await mustMember(uid); return json(await notionAudio(body));
      default: return json({ error: "unknown action" }, 400);
    }
  } catch (e) {
    const status = e instanceof HttpError ? e.status : 500;
    console.error(e);
    return json({ error: e instanceof Error ? e.message : String(e) }, status);
  }
});
