// ───────── 土地まるごとチェック（土地タブの中） ─────────
// 住所（または地図で選んだ地点）から、公的なデータで水害・土砂・地盤・地震・用途地域・学区・まわりの音・暮らしの便利さを1枚にまとめる。
// 読むのは Edge Function「house-builder-land」（ほかの関数とは別）。結果は案の土地（P.site.landCheck）に入れ、案といっしょにクラウドへ保存される。
// ここに出る数字は目安。最後は市区町村・不動産会社・ハウスメーカーに確かめる。
const LV = { ng: ["✕", "気をつける"], warn: ["△", "確かめる"], ok: ["○", "問題なさそう"], info: ["i", "参考"], fail: ["?", "取れなかった"] };
const LEAFLET = "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/";

export function initLandCheck(X) {
  const { $, $$, esc, toast, busy, unbusy, modal } = X;
  if (!document.getElementById("lcStyle")) {
    const s = document.createElement("style"); s.id = "lcStyle";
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
    const sb = X.sb(); if (!sb) throw new Error("通信の準備ができていません。ネットにつながっているか確認してください");
    const { data } = await sb.auth.getSession(); const ses = data.session;
    if (!ses) throw new Error("調べるにはログインしてください（右上の⚙︎）");
    const C = window.MD_CONFIG || {};
    const r = await fetch(`${C.url}/functions/v1/house-builder-land`, { method: "POST", headers: { "Content-Type": "application/json", Authorization: `Bearer ${ses.access_token}`, apikey: C.key }, body: JSON.stringify(body) });
    const d = await r.json().catch(() => ({}));
    if (!r.ok) throw new Error(d.error || `エラー（${r.status}）`);
    return d;
  }
  const muni = (res, st) => { const t = res?.title || st.address || ""; const m = t.replace(/^(東京都|北海道|(?:京都|大阪)府|.{2,3}県)/, "").match(/^(.+?[市区町村])/); return m ? m[1] : ""; };
  const g = (q) => `https://www.google.com/search?q=${encodeURIComponent(q)}`;
  function links(res, st) {
    const { lat, lon } = res, mu = muni(res, st);
    return [
      ["重ねるハザードマップ", `https://disaportal.gsi.go.jp/maps/?ll=${lat},${lon}&z=16&base=pale`],
      ["わがまちハザードマップ（市区町村）", "https://disaportal.gsi.go.jp/hazardmap/"],
      ["地理院地図（土地の成り立ち）", `https://maps.gsi.go.jp/#16/${lat}/${lon}/&base=pale&ls=pale%7Clandformclassification1&disp=11`],
      ["地震ハザード（J-SHIS）", "https://www.j-shis.bosai.go.jp/map/"],
      ["不動産情報ライブラリ", "https://www.reinfolib.mlit.go.jp/"],
      ...(mu ? [[`${mu}の都市計画（用途地域）`, g(`${mu} 都市計画情報 用途地域 地図`)], [`${mu}の通学区域（学区）`, g(`${mu} 通学区域 小学校`)], [`${mu}の液状化マップ`, g(`${mu} 液状化 マップ`)]] : []),
    ];
  }
  function counts(res) { const c = { ng: 0, warn: 0, fail: 0 }; for (const gr of res.groups || []) for (const it of gr.items) if (c[it.level] != null) c[it.level]++; return c; }

  function html(st) {
    const res = st.landCheck;
    const head = `<div class="lch"><h3>🗺 土地まるごとチェック</h3><span class="sub">${res ? `${esc(res.title || res.address || "")}・${new Date(res.at).toLocaleDateString("ja-JP")} に調べた結果` : "住所から、水害・土砂・地盤・地震・用途地域・学区・まわりの音・駅や店を1枚にまとめます"}</span></div>`;
    const btns = `<div class="ai-row"><button class="btn pri" data-lc="addr">📍 ${res ? "この住所で調べ直す" : "住所で調べる"}</button><button class="btn" data-lc="map">🗺 地図で場所を選ぶ</button>${res ? `<button class="btn" data-lc="fill">✍️ 土地の欄に入れる</button><button class="btn" data-lc="copy">📋 入居者向けにコピー</button>` : ""}</div>`;
    if (!res) return `<div class="card lc">${head}${btns}<p class="hint">住所は上の「所在地・住所」を使います。番地まで入れると正確になります。</p></div>`;
    const c = counts(res);
    const sum = `<div class="lcs">${c.ng ? `<span class="ng">✕ 気をつける ${c.ng}</span>` : ""}${c.warn ? `<span class="warn">△ 確かめる ${c.warn}</span>` : ""}${c.fail ? `<span>? 取れなかった ${c.fail}</span>` : ""}${!c.ng && !c.warn ? `<span>大きな注意点は見つかりませんでした</span>` : ""}</div>`;
    const groups = (res.groups || []).map((gr) => `<h4>${esc(gr.title)}</h4>${gr.items.map((it) => `<div class="ck ${it.level}"><span class="ic">${LV[it.level]?.[0] || "i"}</span><div><b>${esc(it.label)}</b><p><span class="v">${esc(it.value)}</span>${it.note ? `　${esc(it.note)}` : ""}</p></div></div>`).join("")}`).join("");
    const keyNote = res.reinfolib ? "" : `<div class="ck info"><span class="ic">i</span><div><b>用途地域・学区・盛土などは、まだ取れません</b><p>国交省の「不動産情報ライブラリ」のAPIキー（無料・利用申請が必要）を入れると、ここに出るようになります。それまでは下のリンクの市区町村のページで確かめてください。</p></div></div>`;
    return `<div class="card lc">${head}${sum}${btns}${groups}${keyNote}
      <h4>公式の地図・ページで確かめる</h4><div class="lcl">${links(res, st).map(([n, u]) => `<a href="${esc(u)}" target="_blank" rel="noopener">${esc(n)} ↗</a>`).join("")}</div>
      <p class="hint">データ：国土地理院（重ねるハザードマップ・標高・住所検索）、防災科研 J-SHIS、${res.reinfolib ? "国交省 不動産情報ライブラリ、" : ""}© OpenStreetMap contributors。ハザードは公開地図の色をその地点で読んだもので、境目は少しずれることがあります。最後は市区町村・不動産会社・ハウスメーカーに確かめてください。</p></div>`;
  }

  async function run(st, body, rerender) {
    busy("土地のデータを集めています…（20秒ほど）");
    try {
      const res = await call({ action: "landCheck", ...body });
      unbusy();
      st.landCheck = { ...res, address: body.address || st.address || "" };
      if (!st.address && res.title) st.address = res.title;
      X.touch(); rerender();
      if (res.candidates > 1 && body.address) toast("同じ名前の場所がいくつかありました。違っていたら「地図で場所を選ぶ」で直してください");
    } catch (e) { unbusy(); toast(e.message, "ng"); }
  }

  function loadLeaflet() {
    if (window.L) return Promise.resolve(window.L);
    return new Promise((ok, ng) => {
      const css = document.createElement("link"); css.rel = "stylesheet"; css.href = LEAFLET + "leaflet.min.css"; document.head.appendChild(css);
      const s = document.createElement("script"); s.src = LEAFLET + "leaflet.min.js"; s.crossOrigin = "anonymous";
      s.onload = () => ok(window.L); s.onerror = () => ng(new Error("地図を読み込めませんでした")); document.head.appendChild(s);
    });
  }
  async function pickOnMap(st, rerender) {
    let L; try { L = await loadLeaflet(); } catch (e) { return toast(e.message, "ng"); }
    const m = modal("地図で場所を選ぶ", `<p class="hint" style="margin-top:0">土地の場所をタップすると、ピンが動きます。</p><div class="lcmap" id="lcMap"></div>`, [["cancel", "やめる", ""], ["go", "ここで調べる", "pri"]], (a) => { if (a === "go" && pos) run(st, { lat: pos.lat, lon: pos.lng }, rerender); });
    const c = st.landCheck; let pos = c ? L.latLng(c.lat, c.lon) : null;
    const map = L.map($("#lcMap", m), { zoomControl: true, attributionControl: true }).setView(pos || [35.68, 139.76], pos ? 17 : 10);
    L.tileLayer("https://cyberjapandata.gsi.go.jp/xyz/std/{z}/{x}/{y}.png", { maxZoom: 18, attribution: '<a href="https://maps.gsi.go.jp/development/ichiran.html" target="_blank">地理院タイル</a>' }).addTo(map);
    let mk = pos ? L.marker(pos).addTo(map) : null;
    map.on("click", (e) => { pos = e.latlng; if (mk) mk.setLatLng(pos); else mk = L.marker(pos).addTo(map); });
    setTimeout(() => map.invalidateSize(), 200);
  }

  function fill(st, rerender) {
    const res = st.landCheck; if (!res) return;
    const all = (res.groups || []).flatMap((gr) => gr.items);
    const hz = all.filter((it) => /^(flood|naisui|takashio|tsunami|doseki|kyukei|jisuberi|hanran|kagan)$/.test(it.key) && (it.level === "ng" || it.level === "warn"))
      .map((it) => `${it.label.replace(/（.*$/, "")} ${it.value}`);
    const done = [];
    const hzText = hz.length ? hz.join("、") : (all.some((it) => it.level === "fail" && /^(flood|tsunami|doseki)$/.test(it.key)) ? "" : "洪水・土砂・津波の区域外（重ねるハザードマップ）");
    if (hzText) { st.hazard = hzText; done.push("ハザード"); }
    const f = res.fill || {};
    if (f.zone && X.ZONES && X.ZONES[f.zone] !== undefined) { st.zone = f.zone; done.push("用途地域"); }
    if (f.kenpei) { st.kenpei = +f.kenpei; done.push("建蔽率"); }
    if (f.youseki) { st.youseki = +f.youseki; done.push("容積率"); }
    if (!done.length) return toast("入れられる値がありませんでした");
    X.changed(); rerender(); toast(`${done.join("・")}を土地の欄に入れました`);
  }

  async function copyTenant(st) {
    const res = st.landCheck; if (!res) return;
    const all = Object.fromEntries((res.groups || []).flatMap((gr) => gr.items).map((it) => [it.key, it]));
    const ok = (k) => all[k] && all[k].level !== "fail";
    const lines = [];
    if (ok("station")) lines.push(`最寄り駅：${all.station.value}`);
    for (const k of ["shop", "med", "kids", "park"]) if (ok(k)) lines.push(`${all[k].label.replace(/（.*$/, "")}：${all[k].value}`);
    if (ok("es") || ok("js")) lines.push(`学区：${[ok("es") && all.es.value, ok("js") && all.js.value].filter(Boolean).join("・")}`);
    const hz = ["flood", "naisui", "takashio", "tsunami", "doseki", "kyukei", "jisuberi"].filter((k) => all[k] && all[k].level !== "fail");
    if (hz.length) lines.push(`ハザードマップ：${hz.map((k) => `${all[k].label.replace(/（.*$/, "")} ${all[k].value}`).join("、")}`);
    const text = `【周辺の情報】\n${lines.join("\n")}\n※徒歩分数・距離は地図からの目安です。ハザードは国土地理院「重ねるハザードマップ」より（${new Date(res.at).toLocaleDateString("ja-JP")}時点）。`;
    try { await navigator.clipboard.writeText(text); toast("入居者向けのまとめをコピーしました"); }
    catch { modal("入居者向けのまとめ", `<textarea style="width:100%;height:240px">${esc(text)}</textarea>`); }
  }

  return {
    html,
    bind(m, st, rerender) {
      $$("[data-lc]", m).forEach((b) => b.onclick = () => {
        const a = b.dataset.lc;
        if (a === "addr") { if (!st.address) return toast("先に「所在地・住所」を入れてください", "ng"); run(st, { address: st.address }, rerender); }
        if (a === "map") pickOnMap(st, rerender);
        if (a === "fill") fill(st, rerender);
        if (a === "copy") copyTenant(st);
      });
    },
    // AI の「注意点を聞く」に渡す短いまとめ
    brief(res) {
      if (!res) return null;
      return (res.groups || []).flatMap((gr) => gr.items.filter((it) => it.level !== "fail").map((it) => `${gr.title}｜${it.label}：${it.value}`));
    },
  };
}
