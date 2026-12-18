// RubUP: сайт + бонусы + Telegram-бот с админ-панелью. Без внешних зависимостей (Node 18+).
"use strict";
const http = require("http");
const fs = require("fs");
const path = require("path");
const crypto = require("crypto");

const PORT = Number(process.env.PORT || 8080);
const HOST = process.env.HOST || "127.0.0.1";
const BOT_TOKEN = process.env.BOT_TOKEN || "";
const BOT_USERNAME = (process.env.BOT_USERNAME || "").replace(/^@/, "");
const PUBLIC_URL = (process.env.PUBLIC_URL || "").replace(/\/+$/, ""); // https://rubup.duckdns.org
const ADMIN_IDS = new Set(String(process.env.ADMIN_IDS || "").split(/[\s,]+/).filter(Boolean));
const ROOT = path.resolve(__dirname, "..");
const SITE = path.join(ROOT, "rub");
const DATA_FILE = process.env.DATA_FILE || path.join(__dirname, "data.json");
const DEV = process.env.DEV === "1"; // без BOT_TOKEN принимать initData без проверки (только для тестов)
const INITDATA_MAX_AGE = Number(process.env.INITDATA_MAX_AGE || 86400); // макс. возраст initData (секунд)

if (!ADMIN_IDS.size) console.warn("[rubup] ADMIN_IDS yo'q: /admin hech kimga ochilmaydi. Botga /admin yozib, ID'ingizni bilib oling.");

// ---------- хранилище ----------
let db = { settings: { welcome_ton: 0, ref_ton: 0, ton_rate: 284.5 }, users: {}, codes: {} };
try { db = { ...db, ...JSON.parse(fs.readFileSync(DATA_FILE, "utf8")) }; } catch {}
for (const u of Object.values(db.users)) if (u.opened === undefined) u.opened = true; // старые записи: welcome уже выдан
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
const num = (s) => Number(String(s || "").replace(",", "."));

// ---------- Telegram initData ----------
function checkInitData(initData) {
  const params = new URLSearchParams(initData || "");
  const user = (() => { try { return JSON.parse(params.get("user") || "null"); } catch { return null; } })();
  if (!user || !user.id) return null;
  const authDate = Number(params.get("auth_date") || 0);
  if (authDate && (!Number.isFinite(authDate) || Date.now() / 1000 - authDate > INITDATA_MAX_AGE)) return null;
  if (!BOT_TOKEN) return DEV ? user : null;
  const hash = params.get("hash");
  params.delete("hash");
  const check = [...params.entries()].map(([k, v]) => `${k}=${v}`).sort().join("\n");
  const secret = crypto.createHmac("sha256", "WebAppData").update(BOT_TOKEN).digest();
  const calc = crypto.createHmac("sha256", secret).update(check).digest("hex");
  if (!hash || hash.length !== calc.length || !crypto.timingSafeEqual(Buffer.from(hash), Buffer.from(calc))) return null;
  return user;
}

// ---------- пользователи и бонусы ----------
function userName(user) {
  return [user.first_name, user.last_name].filter(Boolean).join(" ") || user.username || String(user.id);
}
function ensureUser(user) {
  const id = String(user.id);
  let u = db.users[id], isNew = false;
  if (!u) {
    isNew = true;
    u = db.users[id] = { id, name: userName(user), username: user.username || null, created: Date.now(), ref_by: null, codes: [], pending: [], got_ton: 0, opened: false };
  }
  u.name = userName(user);
  if (user.username) u.username = user.username;
  return { u, isNew };
}
function applyRef(u, start) {
  if (u.ref_by || !/^\d+$/.test(start || "") || start === u.id || !db.users[start]) return;
  u.ref_by = start;
  if (db.settings.ref_ton > 0) db.users[start].pending.push({ ton: db.settings.ref_ton, label: `Бонус за друга: ${u.name}` });
}

// Вызывается сайтом при открытии Mini App.
function claim(user, start, balanceRub) {
  const { u } = ensureUser(user);
  const credits = [];
  if (!u.opened) {
    u.opened = true;
    if (db.settings.welcome_ton > 0) credits.push({ ton: db.settings.welcome_ton, label: "Приветственный бонус" });
    applyRef(u, start); // реферал засчитывается только новому игроку
  }
  if (/^b_[A-Za-z0-9]+$/.test(start || "")) {
    const code = start.slice(2), c = db.codes[code];
    if (c && c.active && !u.codes.includes(code) && (!c.max_uses || c.uses < c.max_uses)) {
      c.uses++; u.codes.push(code);
      credits.push({ ton: c.ton, label: c.note || "Бонус по ссылке" });
    }
  }
  credits.push(...u.pending.splice(0));
  for (const c of credits) if (c.ton > 0) u.got_ton = ton(u.got_ton + c.ton);
  if (Number.isFinite(balanceRub)) u.balance_ton = Math.round((balanceRub / db.settings.ton_rate) * 1000) / 1000;
  u.seen = Date.now();
  save();
  return credits;
}

function codeLink(code) {
  return BOT_USERNAME ? `https://t.me/${BOT_USERNAME}?start=b_${code}` : `?start=b_${code}`;
}
function findUser(ref) {
  ref = String(ref || "").trim().replace(/^@/, "");
  if (db.users[ref]) return db.users[ref];
  return Object.values(db.users).find((u) => u.username && u.username.toLowerCase() === ref.toLowerCase()) || null;
}

// ---------- HTTP ----------
const MIME = { ".html": "text/html; charset=utf-8", ".js": "text/javascript; charset=utf-8", ".mjs": "text/javascript; charset=utf-8", ".css": "text/css; charset=utf-8", ".json": "application/json; charset=utf-8", ".svg": "image/svg+xml", ".png": "image/png", ".jpg": "image/jpeg", ".jpeg": "image/jpeg", ".gif": "image/gif", ".webp": "image/webp", ".avif": "image/avif", ".ico": "image/x-icon", ".woff": "font/woff", ".woff2": "font/woff2", ".mp3": "audio/mpeg", ".ogg": "audio/ogg", ".wav": "audio/wav", ".mp4": "video/mp4", ".webm": "video/webm", ".txt": "text/plain; charset=utf-8" };

function send(res, code, body, type = "application/json; charset=utf-8") {
  res.writeHead(code, { "content-type": type, "cache-control": "no-store" });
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
      return send(res, 200, { credits: claim(user, start, Number(body.balance)), ton_rate: db.settings.ton_rate });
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

// ---------- Telegram-бот ----------
async function tg(method, body) {
  const r = await fetch(`https://api.telegram.org/bot${BOT_TOKEN}/${method}`, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(body || {}) });
  return r.json();
}
function appUrl(param) {
  const ok = /^[A-Za-z0-9_-]{1,64}$/.test(param || "");
  return `${PUBLIC_URL}/rub/${ok ? `?tgWebAppStartParam=${param}` : ""}`;
}
const esc = (s) => String(s ?? "").replace(/[&<>]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;" }[c]));
const say = (chat_id, text, reply_markup) => tg("sendMessage", { chat_id, text, parse_mode: "HTML", disable_web_page_preview: true, reply_markup });

// Ожидаемый ввод от админа: chatId -> действие
const waiting = new Map();

const MENU = { inline_keyboard: [
  [{ text: "📊 Statistika", callback_data: "a:stats" }, { text: "⚙️ Sozlamalar", callback_data: "a:settings" }],
  [{ text: "🎁 Bonus link yaratish", callback_data: "a:newlink" }, { text: "📋 Linklar", callback_data: "a:links" }],
  [{ text: "➕ Balans qo'shish", callback_data: "a:add" }, { text: "➖ Balans ayirish", callback_data: "a:sub" }],
  [{ text: "👥 Oxirgi foydalanuvchilar", callback_data: "a:users" }],
] };
const BACK = { inline_keyboard: [[{ text: "⬅️ Menyu", callback_data: "a:menu" }]] };
const CANCEL = { inline_keyboard: [[{ text: "✖️ Bekor qilish", callback_data: "a:menu" }]] };

function statsText() {
  const users = Object.values(db.users);
  const given = ton(users.reduce((s, u) => s + (u.got_ton || 0), 0));
  return `📊 <b>Statistika</b>\n\nFoydalanuvchilar: <b>${users.length}</b>\nReferal orqali kelgan: <b>${users.filter((u) => u.ref_by).length}</b>\nBerilgan bonuslar: <b>${given} TON</b>\nBonus linklar: <b>${Object.keys(db.codes).length}</b>`;
}
function settingsText() {
  const s = db.settings;
  return `⚙️ <b>Sozlamalar</b>\n\nWelcome bonus: <b>${s.welcome_ton} TON</b>\nHar bir referal uchun: <b>${s.ref_ton} TON</b>\n1 TON = <b>${s.ton_rate} ₽</b>`;
}
const SETTINGS_KB = { inline_keyboard: [
  [{ text: "Welcome bonus", callback_data: "a:set:welcome_ton" }, { text: "Referal bonus", callback_data: "a:set:ref_ton" }],
  [{ text: "TON kursi", callback_data: "a:set:ton_rate" }],
  [{ text: "⬅️ Menyu", callback_data: "a:menu" }],
] };
function linksView() {
  const list = Object.entries(db.codes).sort((a, b) => b[1].created - a[1].created).slice(0, 15);
  if (!list.length) return { text: "📋 Hali bonus link yo'q.", kb: BACK };
  const text = "📋 <b>Bonus linklar</b>\n\n" + list.map(([code, c]) =>
    `${c.active ? "🟢" : "⚪️"} <b>${c.ton} TON</b> · ${c.uses}/${c.max_uses || "∞"}${c.note ? ` · ${esc(c.note)}` : ""}\n<code>${esc(codeLink(code))}</code>`).join("\n\n");
  const kb = { inline_keyboard: [
    ...list.map(([code, c]) => [
      { text: `${c.active ? "⏸ O'chirish" : "▶️ Yoqish"} ${code}`, callback_data: `a:tg:${code}` },
      { text: `🗑 ${code}`, callback_data: `a:del:${code}` },
    ]),
    [{ text: "⬅️ Menyu", callback_data: "a:menu" }],
  ] };
  return { text, kb };
}
function usersText() {
  const list = Object.values(db.users).sort((a, b) => (b.seen || b.created) - (a.seen || a.created)).slice(0, 15);
  if (!list.length) return "👥 Hali hech kim kirmagan.";
  return "👥 <b>Oxirgi foydalanuvchilar</b>\n\n" + list.map((u) =>
    `${esc(u.name)}${u.username ? ` @${esc(u.username)}` : ""}\nID: <code>${u.id}</code> · balans: ${u.balance_ton ?? "?"} TON · bonus: ${u.got_ton || 0} TON${u.ref_by ? ` · ref: ${u.ref_by}` : ""}`).join("\n\n");
}

async function onAdminButton(chat, data) {
  const [, act, arg] = data.split(":");
  if (act === "menu") { waiting.delete(chat); return say(chat, "🛠 <b>Admin panel</b>", MENU); }
  if (act === "stats") return say(chat, statsText(), BACK);
  if (act === "settings") return say(chat, settingsText(), SETTINGS_KB);
  if (act === "set") {
    waiting.set(chat, { act: "set", key: arg });
    const label = { welcome_ton: "welcome bonus (TON)", ref_ton: "har bir referal uchun bonus (TON)", ton_rate: "1 TON necha rubl" }[arg];
    return say(chat, `Yangi qiymatni yozing: <b>${label}</b>\nMasalan: <code>5</code>`, CANCEL);
  }
  if (act === "newlink") {
    waiting.set(chat, { act: "newlink" });
    return say(chat, "🎁 Bonus link uchun yozing:\n<code>summa limit izoh</code>\n\nMasalan: <code>10 100 Yangi yil sovg'asi</code>\n(10 TON, 100 kishi; limit 0 = cheksiz; izoh ixtiyoriy)", CANCEL);
  }
  if (act === "links") { const v = linksView(); return say(chat, v.text, v.kb); }
  if (act === "tg" && db.codes[arg]) { db.codes[arg].active = !db.codes[arg].active; save(); const v = linksView(); return say(chat, v.text, v.kb); }
  if (act === "del" && db.codes[arg]) { delete db.codes[arg]; save(); const v = linksView(); return say(chat, v.text, v.kb); }
  if (act === "add" || act === "sub") {
    waiting.set(chat, { act });
    return say(chat, `${act === "add" ? "➕ Balans qo'shish" : "➖ Balans ayirish"}\n\nYozing: <code>ID summa</code> yoki <code>@username summa</code>\nMasalan: <code>123456789 5</code>\n\nFoydalanuvchi ilovani keyingi ochganda balansi o'zgaradi.`, CANCEL);
  }
  if (act === "users") return say(chat, usersText(), BACK);
}

async function onAdminText(chat, text) {
  const w = waiting.get(chat);
  if (!w) return false;
  const parts = text.trim().split(/\s+/);
  if (w.act === "set") {
    const v = num(parts[0]);
    if (!(v >= 0) || (w.key === "ton_rate" && !(v > 0))) { await say(chat, "❗️ Raqam yozing, masalan <code>5</code>", CANCEL); return true; }
    db.settings[w.key] = w.key === "ton_rate" ? v : ton(v);
    save(); waiting.delete(chat);
    await say(chat, "✅ Saqlandi\n\n" + settingsText(), SETTINGS_KB);
    return true;
  }
  if (w.act === "newlink") {
    const amount = ton(num(parts[0]));
    const max = Math.max(0, Math.floor(num(parts[1]) || 0));
    const note = parts.slice(2).join(" ").slice(0, 80);
    if (!(amount > 0)) { await say(chat, "❗️ Format: <code>summa limit izoh</code>, masalan <code>10 100</code>", CANCEL); return true; }
    const code = crypto.randomBytes(4).toString("hex");
    db.codes[code] = { ton: amount, max_uses: max, uses: 0, note, active: true, created: Date.now() };
    save(); waiting.delete(chat);
    await say(chat, `✅ Link yaratildi: <b>${amount} TON</b>, ${max || "cheksiz"} kishi\n\n<code>${esc(codeLink(code))}</code>`, BACK);
    return true;
  }
  if (w.act === "add" || w.act === "sub") {
    const u = findUser(parts[0]);
    const amount = ton(num(parts[1]));
    if (!u) { await say(chat, "❗️ Bunday foydalanuvchi topilmadi. U kamida bir marta botga kirgan bo'lishi kerak.\nFormat: <code>ID summa</code>", CANCEL); return true; }
    if (!(amount > 0)) { await say(chat, "❗️ Summani yozing, masalan <code>123456789 5</code>", CANCEL); return true; }
    const sign = w.act === "add" ? 1 : -1;
    u.pending.push({ ton: sign * amount, label: sign > 0 ? "Начисление от администратора" : "Списание администратором" });
    save(); waiting.delete(chat);
    await say(chat, `✅ ${esc(u.name)} (<code>${u.id}</code>): ${sign > 0 ? "+" : "−"}${amount} TON\nIlovani ochganda balansiga tushadi.`, BACK);
    if (sign > 0) say(u.id, `🎁 Вам начислено <b>${amount} TON</b>. Откройте игру, чтобы получить.`, { inline_keyboard: [[{ text: "🎮 Играть", web_app: { url: appUrl("") } }]] }).catch(() => {});
    return true;
  }
  return false;
}

async function onMessage(m) {
  const chat = m.chat.id, from = String(m.from?.id || ""), text = m.text || "";
  if (m.chat.type !== "private") return;
  const isAdmin = ADMIN_IDS.has(from);
  if (text.startsWith("/start")) {
    const param = text.split(/\s+/)[1] || "";
    if (m.from) { const { u } = ensureUser(m.from); if (!u.opened) applyRef(u, param); save(); }
    return say(chat, "Добро пожаловать в RubUP! Нажмите кнопку, чтобы начать игру.", { inline_keyboard: [[{ text: "🎮 Играть", web_app: { url: appUrl(param) } }]] });
  }
  if (text.startsWith("/admin")) {
    if (!isAdmin) return say(chat, `Sizning Telegram ID: <code>${from}</code>\nAdmin bo'lish uchun serverdagi .env fayliga <code>ADMIN_IDS=${from}</code> yozing va serverni qayta ishga tushiring.`);
    waiting.delete(chat);
    return say(chat, "🛠 <b>Admin panel</b>", MENU);
  }
  if (isAdmin && text && !text.startsWith("/")) await onAdminText(chat, text);
}

async function botLoop() {
  if (!BOT_TOKEN || !PUBLIC_URL) { console.warn("[bot] BOT_TOKEN yoki PUBLIC_URL yo'q: bot ishlamaydi."); return; }
  try {
    const info = await tg("getWebhookInfo");
    if (info.result?.url) console.warn(`[bot] eski webhook o'chirildi: ${info.result.url}`);
    await tg("deleteWebhook", {});
    await tg("setChatMenuButton", { menu_button: { type: "web_app", text: "Играть", web_app: { url: appUrl("") } } });
    await tg("setMyCommands", { commands: [{ command: "start", description: "Открыть игру" }] });
    console.log("[bot] ishga tushdi, menyu tugmasi:", appUrl(""), "| adminlar:", [...ADMIN_IDS].join(",") || "yo'q");
  } catch (e) { console.error("[bot] sozlashda xato:", e.message); }
  let offset = 0;
  for (;;) {
    try {
      const r = await tg("getUpdates", { offset, timeout: 50, allowed_updates: ["message", "callback_query"] });
      if (!r.ok) { console.error("[bot] getUpdates:", r.description); await new Promise((f) => setTimeout(f, 5000)); continue; }
      for (const up of r.result) {
        offset = up.update_id + 1;
        try {
          if (up.message) await onMessage(up.message);
          const q = up.callback_query;
          if (q) {
            tg("answerCallbackQuery", { callback_query_id: q.id }).catch(() => {});
            if (ADMIN_IDS.has(String(q.from.id)) && q.message && String(q.data || "").startsWith("a:")) await onAdminButton(q.message.chat.id, q.data);
          }
        } catch (e) { console.error("[bot] update:", e.message); }
      }
    } catch (e) { console.error("[bot]", e.message); await new Promise((f) => setTimeout(f, 5000)); }
  }
}

if (require.main === module) {
  botLoop();
  server.listen(PORT, HOST, () => console.log(`[rubup] http://${HOST}:${PORT}/rub/`));
}
module.exports = { claim, onMessage, onAdminButton, db };
