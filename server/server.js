// RubUP: сайт + бонусы + админ-панель. Без внешних зависимостей (Node 18+).
"use strict";
const http = require("http");
const fs = require("fs");
const path = require("path");
const crypto = require("crypto");

const PORT = Number(process.env.PORT || 8080);
const HOST = process.env.HOST || "127.0.0.1";
const BOT_TOKEN = process.env.BOT_TOKEN || "";
const BOT_USERNAME = (process.env.BOT_USERNAME || "").replace(/^@/, "");
const APP_NAME = process.env.APP_NAME || ""; // короткое имя Mini App (необязательно)
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || "";
const ROOT = path.resolve(__dirname, "..");
const SITE = path.join(ROOT, "rub");
const DATA_FILE = process.env.DATA_FILE || path.join(__dirname, "data.json");
const DEV = process.env.DEV === "1";
const PUBLIC_URL = (process.env.PUBLIC_URL || "").replace(/\/+$/, ""); // https://rubup.duckdns.org

if (!ADMIN_PASSWORD) console.warn("[rubup] ADMIN_PASSWORD не задан: админ-панель закрыта.");
if (!BOT_TOKEN && !DEV) console.warn("[rubup] BOT_TOKEN не задан: бонусы не выдаются (или запустите с DEV=1).");

// ---------- хранилище ----------
let db = { settings: { welcome_ton: 0, ref_ton: 0, ton_rate: 284.5 }, users: {}, codes: {} };
try { db = { ...db, ...JSON.parse(fs.readFileSync(DATA_FILE, "utf8")) }; } catch {}
let saveTimer = null;
function save() {
  clearTimeout(saveTimer);
  saveTimer = setTimeout(() => {
    const tmp = DATA_FILE + ".tmp";
    fs.writeFileSync(tmp, JSON.stringify(db, null, 1));
    fs.renameSync(tmp, DATA_FILE);
  }, 200);
}
const ton = (v) => Math.max(0, Math.round((Number(v) || 0) * 1000) / 1000);

// ---------- Telegram initData ----------
function checkInitData(initData) {
  const params = new URLSearchParams(initData || "");
  const user = (() => { try { return JSON.parse(params.get("user") || "null"); } catch { return null; } })();
  if (!user || !user.id) return null;
  if (!BOT_TOKEN) return DEV ? user : null;
  const hash = params.get("hash");
  params.delete("hash");
  const check = [...params.entries()].map(([k, v]) => `${k}=${v}`).sort().join("\n");
  const secret = crypto.createHmac("sha256", "WebAppData").update(BOT_TOKEN).digest();
  const calc = crypto.createHmac("sha256", secret).update(check).digest("hex");
  if (!hash || hash.length !== calc.length || !crypto.timingSafeEqual(Buffer.from(hash), Buffer.from(calc))) return null;
  return user;
}

// ---------- бонусы ----------
function claim(user, start) {
  const id = String(user.id);
  const name = [user.first_name, user.last_name].filter(Boolean).join(" ") || user.username || id;
  let u = db.users[id];
  const credits = [];
  if (!u) {
    u = db.users[id] = { id, name, username: user.username || null, created: Date.now(), ref_by: null, codes: [], pending: [], got_ton: 0 };
    if (db.settings.welcome_ton > 0) credits.push({ ton: db.settings.welcome_ton, label: "Приветственный бонус" });
    if (/^\d+$/.test(start || "") && start !== id && db.users[start]) {
      u.ref_by = start;
      if (db.settings.ref_ton > 0) db.users[start].pending.push({ ton: db.settings.ref_ton, label: `Бонус за друга: ${name}` });
    }
  }
  u.name = name; u.username = user.username || u.username; u.seen = Date.now();
  if (/^b_[A-Za-z0-9]+$/.test(start || "")) {
    const code = start.slice(2);
    const c = db.codes[code];
    if (c && c.active && !u.codes.includes(code) && (!c.max_uses || c.uses < c.max_uses)) {
      c.uses++; u.codes.push(code);
      credits.push({ ton: c.ton, label: c.note || "Бонус по ссылке" });
    }
  }
  credits.push(...u.pending.splice(0));
  for (const c of credits) u.got_ton = ton(u.got_ton + c.ton);
  save();
  return credits;
}

function codeLink(code) {
  if (!BOT_USERNAME) return `?start=b_${code}`;
  return APP_NAME ? `https://t.me/${BOT_USERNAME}/${APP_NAME}?startapp=b_${code}` : `https://t.me/${BOT_USERNAME}?start=b_${code}`;
}

function adminState() {
  const users = Object.values(db.users);
  return {
    settings: db.settings,
    bot: BOT_USERNAME,
    stats: { users: users.length, refs: users.filter((u) => u.ref_by).length, given_ton: ton(users.reduce((s, u) => s + (u.got_ton || 0), 0)) },
    codes: Object.entries(db.codes).map(([code, c]) => ({ code, ...c, link: codeLink(code) })).sort((a, b) => b.created - a.created),
    users: users.sort((a, b) => b.created - a.created).slice(0, 200).map(({ pending, codes, ...u }) => u),
  };
}

// ---------- HTTP ----------
const MIME = { ".html": "text/html; charset=utf-8", ".js": "text/javascript; charset=utf-8", ".mjs": "text/javascript; charset=utf-8", ".css": "text/css; charset=utf-8", ".json": "application/json; charset=utf-8", ".svg": "image/svg+xml", ".png": "image/png", ".jpg": "image/jpeg", ".jpeg": "image/jpeg", ".gif": "image/gif", ".webp": "image/webp", ".avif": "image/avif", ".ico": "image/x-icon", ".woff": "font/woff", ".woff2": "font/woff2", ".mp3": "audio/mpeg", ".ogg": "audio/ogg", ".wav": "audio/wav", ".mp4": "video/mp4", ".webm": "video/webm", ".txt": "text/plain; charset=utf-8" };

function send(res, code, body, type = "application/json; charset=utf-8", extra = {}) {
  res.writeHead(code, { "content-type": type, "cache-control": "no-store", ...extra });
  res.end(typeof body === "string" || Buffer.isBuffer(body) ? body : JSON.stringify(body));
}
function readBody(req) {
  return new Promise((resolve, reject) => {
    let size = 0; const parts = [];
    req.on("data", (c) => { size += c.length; if (size > 64 * 1024) { reject(new Error("too big")); req.destroy(); } else parts.push(c); });
    req.on("end", () => { try { resolve(JSON.parse(Buffer.concat(parts).toString("utf8") || "{}")); } catch { resolve({}); } });
    req.on("error", reject);
  });
}
function isAdmin(req) {
  if (!ADMIN_PASSWORD) return false;
  const m = /^Basic (.+)$/.exec(req.headers.authorization || "");
  if (!m) return false;
  const pass = Buffer.from(m[1], "base64").toString("utf8").split(":").slice(1).join(":");
  const a = crypto.createHash("sha256").update(pass).digest(), b = crypto.createHash("sha256").update(ADMIN_PASSWORD).digest();
  return crypto.timingSafeEqual(a, b);
}
function serveFile(req, res, file) {
  fs.stat(file, (err, st) => {
    if (err || !st.isFile()) return send(res, 404, "Not found", "text/plain; charset=utf-8");
    const ext = path.extname(file).toLowerCase();
    const cache = ext === ".html" || file.endsWith("sw.js") ? "no-cache" : "public, max-age=3600";
    res.writeHead(200, { "content-type": MIME[ext] || "application/octet-stream", "content-length": st.size, "cache-control": cache });
    if (req.method === "HEAD") return res.end();
    fs.createReadStream(file).pipe(res);
  });
}

const server = http.createServer(async (req, res) => {
  try {
    const url = new URL(req.url, "http://x");
    const p = decodeURIComponent(url.pathname);

    if (p === "/bapi/config") return send(res, 200, { bot: BOT_USERNAME, ton_rate: db.settings.ton_rate });
    if (p === "/bapi/claim" && req.method === "POST") {
      const body = await readBody(req);
      const user = checkInitData(body.initData);
      if (!user) return send(res, 401, { error: "bad initData" });
      const start = String(body.start || "").slice(0, 64);
      return send(res, 200, { credits: claim(user, start), ton_rate: db.settings.ton_rate });
    }

    if (p === "/admin" || p.startsWith("/bapi/admin")) {
      if (!isAdmin(req)) return send(res, 401, "Нужен пароль", "text/plain; charset=utf-8", { "www-authenticate": 'Basic realm="RubUP admin", charset="UTF-8"' });
      if (p === "/admin") return serveFile(req, res, path.join(__dirname, "admin.html"));
      if (p === "/bapi/admin/state") return send(res, 200, adminState());
      if (req.method !== "POST") return send(res, 405, { error: "POST only" });
      const b = await readBody(req);
      if (p === "/bapi/admin/settings") {
        if (b.welcome_ton != null) db.settings.welcome_ton = ton(b.welcome_ton);
        if (b.ref_ton != null) db.settings.ref_ton = ton(b.ref_ton);
        if (b.ton_rate != null && Number(b.ton_rate) > 0) db.settings.ton_rate = Number(b.ton_rate);
        save(); return send(res, 200, adminState());
      }
      if (p === "/bapi/admin/code") {
        const amount = ton(b.ton);
        if (!(amount > 0)) return send(res, 400, { error: "Укажите сумму TON" });
        let code = String(b.code || "").replace(/[^A-Za-z0-9]/g, "").slice(0, 32) || crypto.randomBytes(5).toString("hex");
        if (db.codes[code]) return send(res, 400, { error: "Такой код уже есть" });
        db.codes[code] = { ton: amount, max_uses: Math.max(0, Math.floor(Number(b.max_uses) || 0)), uses: 0, note: String(b.note || "").slice(0, 80), active: true, created: Date.now() };
        save(); return send(res, 200, adminState());
      }
      if (p === "/bapi/admin/code/toggle" && db.codes[b.code]) { db.codes[b.code].active = !db.codes[b.code].active; save(); return send(res, 200, adminState()); }
      if (p === "/bapi/admin/code/delete" && db.codes[b.code]) { delete db.codes[b.code]; save(); return send(res, 200, adminState()); }
      return send(res, 404, { error: "not found" });
    }

    if (p.startsWith("/api/")) return send(res, 404, { error: "demo" });
    if (p === "/" || p === "/index.html" || p === "/rub") { res.writeHead(302, { location: "/rub/" + (url.search || "") }); return res.end(); }
    if (p.startsWith("/rub/")) {
      let file = path.normalize(path.join(SITE, p.slice(5)));
      if (!file.startsWith(SITE)) return send(res, 403, "Forbidden", "text/plain");
      if (p.endsWith("/")) file = path.join(file, "index.html");
      return serveFile(req, res, file);
    }
    send(res, 404, "Not found", "text/plain; charset=utf-8");
  } catch (e) {
    console.error(e);
    if (!res.headersSent) send(res, 500, { error: "server" });
  }
});
// ---------- Telegram-бот: /start -> кнопка Mini App ----------
async function tg(method, body) {
  const r = await fetch(`https://api.telegram.org/bot${BOT_TOKEN}/${method}`, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(body || {}) });
  return r.json();
}
function appUrl(param) {
  const ok = /^[A-Za-z0-9_-]{1,64}$/.test(param || "");
  return `${PUBLIC_URL}/rub/${ok ? `?tgWebAppStartParam=${param}` : ""}`;
}
async function botLoop() {
  if (!BOT_TOKEN || !PUBLIC_URL) { console.warn("[bot] BOT_TOKEN yoki PUBLIC_URL yo'q: bot /start ga javob bermaydi."); return; }
  try {
    const info = await tg("getWebhookInfo");
    if (info.result?.url) console.warn(`[bot] eski webhook o'chirildi: ${info.result.url}`);
    await tg("deleteWebhook", {});
    await tg("setChatMenuButton", { menu_button: { type: "web_app", text: "Играть", web_app: { url: appUrl("") } } });
    console.log("[bot] ishga tushdi, menyu tugmasi:", appUrl(""));
  } catch (e) { console.error("[bot] sozlashda xato:", e.message); }
  let offset = 0;
  for (;;) {
    try {
      const r = await tg("getUpdates", { offset, timeout: 50, allowed_updates: ["message"] });
      if (!r.ok) { console.error("[bot] getUpdates:", r.description); await new Promise((f) => setTimeout(f, 5000)); continue; }
      for (const u of r.result) {
        offset = u.update_id + 1;
        const m = u.message;
        if (!m?.text || !m.text.startsWith("/start")) continue;
        const param = m.text.split(/\s+/)[1] || "";
        await tg("sendMessage", {
          chat_id: m.chat.id,
          text: "Добро пожаловать в RubUP! Нажмите кнопку, чтобы начать игру.",
          reply_markup: { inline_keyboard: [[{ text: "🎮 Играть", web_app: { url: appUrl(param) } }]] },
        }).catch(() => {});
      }
    } catch (e) { console.error("[bot]", e.message); await new Promise((f) => setTimeout(f, 5000)); }
  }
}
botLoop();

server.listen(PORT, HOST, () => console.log(`[rubup] http://${HOST}:${PORT}/rub/  admin: /admin`));
