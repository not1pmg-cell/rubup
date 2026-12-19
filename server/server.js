// RubUP: сайт + бонусы + Telegram-бот с админ-панелью. Без внешних зависимостей (Node 18+).
"use strict";
const {access,channels}=require("./access");
const wallet = require("./training-wallet");
const deposit = require("./deposit");
const task = require("./channel-task");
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
try { db = { ...db, ...JSON.parse(fs.readFileSync(DATA_FILE, "utf8")) }; } catch (e) { if(e.code!=="ENOENT") throw e; }
for (const u of Object.values(db.users)) if (u.opened === undefined) u.opened = true; // старые записи: welcome уже выдан
let saveTimer = null;
function flush() {
  clearTimeout(saveTimer);
  const tmp = DATA_FILE + ".tmp";
  fs.writeFileSync(tmp, JSON.stringify(db, null, 1), {mode:0o600});
  fs.renameSync(tmp, DATA_FILE);
  saveTimer = null;
}
function save() {
  if (!saveTimer) saveTimer = setTimeout(flush, 200);
}
const ton = (v) => Math.max(0, Math.round((Number(v) || 0) * 1000) / 1000);
const num = (s) => Number(String(s || "").replace(",", "."));

// Haqiqiy to'lov (TON yoki Telegram Stars) tushganda balansga yoziladi.
// Pul darhol `pending` ga qo'shiladi — ilova keyingi sinxronda uni hisobga oladi.
function depositUser(uid){
  uid=String(uid);
  return db.users[uid] ||= {id:uid,name:uid,username:null,created:Date.now(),ref_by:null,codes:[],pending:[],got_ton:0,opened:false};
}
function creditDeposit(uid,amount,src,note,text){
  amount=ton(amount);
  if(!(amount>0))return null;
  const u=depositUser(uid);
  u.pending.push({ton:amount,label:`Депозит · ${text}`,dep:true});
  u.dep_ton=ton((u.dep_ton||0)+amount);
  deposit.record(db,{uid:u.id,amount,src,units:text,note,t:Date.now()});
  flush();
  console.log(`[deposit] ${u.id} +${amount} TON (${src} ${text} ${note})`);
  if(BOT_TOKEN)say(u.id,`✅ Депозит зачислен: <b>+${amount} TON</b>\n${esc(text)} · ${esc(src)}`).catch(()=>{});
  return amount;
}

// ---------- Telegram initData ----------
function checkInitData(initData) {
  const params = new URLSearchParams(initData || "");
  const user = (() => { try { return JSON.parse(params.get("user") || "null"); } catch { return null; } })();
  if (!user || !Number.isSafeInteger(user.id) || user.id<=0) return null;
  const authDate = Number(params.get("auth_date") || 0);
  if (BOT_TOKEN && (!authDate || authDate>Date.now()/1000+60)) return null;
  if (authDate && (!Number.isFinite(authDate) || Date.now() / 1000 - authDate > INITDATA_MAX_AGE)) return null;
  if (!BOT_TOKEN) return DEV && ["127.0.0.1","localhost","::1"].includes(HOST) ? user : null;
  const hash = params.get("hash");
  params.delete("hash");
  const check = [...params.entries()].map(([k, v]) => `${k}=${v}`).sort().join("\n");
  const secret = crypto.createHmac("sha256", "WebAppData").update(BOT_TOKEN).digest();
  const calc = crypto.createHmac("sha256", secret).update(check).digest("hex");
  if (!hash || !/^[a-f0-9]{64}$/.test(hash) || hash.length !== calc.length || !crypto.timingSafeEqual(Buffer.from(hash), Buffer.from(calc))) return null;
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
  if (db.settings.refs_off || u.ref_by || !/^\d+$/.test(start || "") || start === u.id || !db.users[start]?.opened) return;
  u.ref_by = start;
  if (db.settings.ref_ton > 0) db.users[start].pending.push({ ton: db.settings.ref_ton, label: `Бонус за друга: ${u.name}` });
}

// Вызывается сайтом при открытии Mini App.
function claim(user, start) {
  const { u } = ensureUser(user);
  const credits = [];
  if (!u.opened) {
    u.opened = true;
    if (db.settings.welcome_ton > 0) credits.push({ ton: db.settings.welcome_ton, label: "Приветственный бонус" });
    applyRef(u, u.invite || start); delete u.invite; // реферал засчитывается только новому игроку
  }
  if (/^b_[A-Za-z0-9]+$/.test(start || "")) {
    const code = start.slice(2), c = db.codes[code];
    if (c && c.active && !u.codes.includes(code) && (!c.max_uses || c.uses < c.max_uses)) {
      c.uses++; u.codes.push(code);
      credits.push({ ton: c.ton, label: c.note || "Бонус по ссылке" });
    }
  }
  credits.push(...u.pending.splice(0));
  // Eski versiyadagi tasdiqlangan, lekin hali olinmagan so'rov yo'qolmasin.
  if(u.practiceRequest?.status==="approved"){
    const old=u.practiceRequest;
    credits.push({ton:old.credit,label:`Депозит · ${old.units} ${old.currency==="STARS"?"Stars":"TON"}`,dep:true});
    old.status="claimed";
  }
  for (const c of credits) if (c.ton > 0 && !c.dep) u.got_ton = ton(u.got_ton + c.ton);
  wallet.award(u, db.settings.ton_rate, credits);
  u.seen = Date.now();
  save();
  return credits;
}

function codeLink(code) {
  return BOT_USERNAME ? `https://t.me/${BOT_USERNAME}?start=b_${code}` : `?start=b_${code}`;
}
function findUser(ref) {
  ref = String(ref || "").trim().replace(/^@/, "");
  if (Object.hasOwn(db.users,ref)) return db.users[ref];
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

const {allowPhoto,avatar,photo}=require("./avatar");
const { presence } = require("./training.js");
const { rocket } = require("./rocket.js");
const { arena, onWinner, resume, onPayout } = require("./arena.js");
resume(db.trainingArena,checkpoint=>{db.trainingArena=checkpoint;save()});
// Arena yutug'i va bekor qilingan raund qaytarimi serverda yoziladi: ochiq
// qurilmalarning hammasi keyingi sinxronda bir xil balansni ko'radi.
onPayout((id,amount,round,kind)=>{
  const u=db.users[id];
  if(!u)return console.warn(`[arena] to'lov egasi topilmadi: ${id} +${amount}`);
  if(!wallet.credit(u,db.settings.ton_rate,amount))return;
  console.log(`[arena] ${id} +${amount} ₽ (${kind} #${round})`);
  save();
});
const dayAt=now=>Math.floor((now+5*3600000)/86400000);
onWinner((id,round,at)=>{
  const user=db.users[id];
  if(!user)return;
  const day=dayAt(at);
  if(user.contest?.round===round)return;
  user.contest={round,day,wins:(user.contest?.day===day?user.contest.wins:0)+1};
  save();
});
function standings(user){
  const day=dayAt(Date.now());
  const players=Object.values(db.users).filter(u=>u.contest?.day===day&&u.contest.wins>0)
    .sort((a,b)=>b.contest.wins-a.contest.wins||a.contest.round-b.contest.round);
  const pos=players.findIndex(u=>String(user.id)===u.id);
  return {ends:(day+1)*86400000-5*3600000,total:players.length,rank:pos+1,wins:pos>=0?players[pos].contest.wins:0,
    rows:players.slice(0,50).map((u,i)=>({rank:i+1,avatar:photo(u,false),wins:u.contest.wins,me:String(user.id)===u.id,
      name:(Array.from(String(u.name||"").replace(/[^\p{L}\p{N}]/gu,""))[0]||"•")+"•••"}))};
}
const { market, missingImage, preview, resolveArt } = require("./market.js");
const server = http.createServer(async (req, res) => {
  try {
    const url = new URL(req.url, "http://x");
    const p = decodeURIComponent(url.pathname);

    if(req.method==="GET"&&/^\/bapi\/avatar\/[a-f0-9]{36}$/.test(p)){
      const pic=await avatar(p.slice("/bapi/avatar/".length),tg,BOT_TOKEN);
      if(!pic)return send(res,404,"","text/plain");
      res.writeHead(200,{"Content-Type":pic.type,"Cache-Control":pic.initial?"private, max-age=20":"private, max-age=300","Content-Security-Policy":"default-src 'none'; sandbox","X-Content-Type-Options":"nosniff","Cross-Origin-Resource-Policy":"same-origin"});
      return res.end(pic.data);
    }
    if (["/bapi/access","/bapi/tournament","/bapi/deposit","/bapi/training-wallet","/bapi/channel-task","/bapi/presence","/bapi/claim","/bapi/arena","/bapi/rocket","/bapi/referrals"].includes(p) && req.method === "POST") {
      const body = await readBody(req);
      const user = checkInitData(body.initData);
      const issued = Number(new URLSearchParams(body.initData || "").get("auth_date"));
      if (!user || !Number.isFinite(issued) || !issued || issued > Date.now()/1000 + 60) return send(res,401,{error:"bad initData"});
      const {u}=ensureUser(user);
      if(p==="/bapi/access" && body.accept===true && !u.acceptedAt) {u.acceptedAt=Date.now();save()}
      const gate=await access(db,user,tg,p==="/bapi/access"&&body.refresh===true);
      if(gate)return send(res,403,gate);
      if(p==="/bapi/access"&&body.accept===true&&body.photos===true&&!u.photoNotice){
        u.photoNotice=true;save();
      }
      // Reattach on the next signed poll after a server restart. No photo links are persisted.
      if(u.photoNotice)allowPhoto(user);
      if(p==="/bapi/tournament")return send(res,200,standings(user));
      if(p==="/bapi/training-wallet"){
        const rate = db.settings.ton_rate;
        const result = body.op === undefined ? "read" : wallet.settle(u, rate, body.op);
        if(result === "invalid") return send(res,400,{error:"invalid_operation"});
        if(result === "saved") flush();
        return send(res,200,{result,wallet:wallet.snapshot(u,rate),ton_rate:rate,
          pending:u.pending.length>0});
      }
      if(p==="/bapi/channel-task"){
        const info = await task.channelTask(u,body.action,tg,amount=>{
          wallet.award(u,db.settings.ton_rate,[{ton:amount}]);
          u.got_ton=ton(u.got_ton+amount);
        });
        if(info.credited) flush();
        return send(res,200,info);
      }
      if(p==="/bapi/deposit"){
        const starsOn=!!BOT_TOKEN;
        const state=()=>({...deposit.info(db,user,starsOn,BOT_USERNAME),pending:u.pending.length>0});
        if(body.action==="stars"){
          if(!starsOn)return send(res,503,{error:"stars_off"});
          const link=await deposit.invoice(db,user,body.stars,tg,"RubUP");
          if(link.error)return send(res,link.error==="amount"?400:502,{error:link.error});
          return send(res,200,{...state(),link:link.link});
        }
        if(body.action==="bind"){
          if(!deposit.bind(db,user.id,body.address))return send(res,400,{error:"address"});
          flush();
        }
        return send(res,200,state());
      }
      if(p==="/bapi/referrals")return send(res,200,{link:!db.settings.refs_off&&BOT_USERNAME&&u.opened?"https://t.me/"+BOT_USERNAME+"?start="+u.id:null,bonus:db.settings.ref_ton,count:Object.values(db.users).filter(x=>x.ref_by===u.id).length});
      if(p==="/bapi/access") return send(res,200,{ok:true,avatar:photo(user)});
      if(p==="/bapi/presence")return send(res,200,presence(user,body));
      if(p==="/bapi/rocket")return send(res,200,rocket(user,body));
      if(p==="/bapi/arena")return send(res,200,arena(user,body));
      const param=String(new URLSearchParams(body.initData).get("start_param") || body.start || u.start || "").slice(0,64);
      const result=claim(user,param);
      delete u.start;
      const rate=db.settings.ton_rate;
      const state=wallet.snapshot(u,rate);
      flush();
      return send(res,200,{credits:result,wallet:state,ton_rate:rate});
    }
    if (p === "/bapi/market" && req.method === "GET") return send(res,200,await market(db.settings.ton_rate,BOT_TOKEN?tg:null));
    if (p === "/bapi/config") return send(res, 200, { requiresTelegram: !!channels(db.settings).length, bot: BOT_USERNAME, ton_rate: db.settings.ton_rate });
    // TON Connect hamyonlari shu manifestni o'qiydi.
    if (p === "/bapi/tonconnect-manifest.json") {
      const base = PUBLIC_URL || "http://" + (req.headers.host || HOST + ":" + PORT);
      return send(res, 200, { url: base + "/rub/", name: "RubUP", iconUrl: base + "/rub/tonconnect-icon-bot1016.png" });
    }
    if (p.startsWith("/api/")) return send(res, 404, { error: "demo" });
    if (p === "/" || p === "/index.html" || p === "/rub") { res.writeHead(302, { location: "/rub/" + (url.search || "") }); return res.end(); }
    if (p.startsWith("/rub/")) {
      // Resolve the directory index before checking containment, including /rub/ itself.
      const file = path.join(SITE, p.slice(5), p.endsWith("/") ? "index.html" : "");
      if (!file.startsWith(SITE+path.sep)) return send(res, 403, "Forbidden", "text/plain");
      if(/\b(?:nft|gifts)\//.test(p)&&!fs.existsSync(file)){
        const art=await resolveArt(p.slice(5));
        if(art){
          const exact=path.join(SITE,art);
          if(fs.existsSync(exact))return serveFile(req,res,exact);
          const location=await missingImage(art);
          if(location?.startsWith("/rub/"))return serveFile(req,res,path.join(SITE,location.slice(5)));
          if(location){
            const png=await preview(location);
            if(png){
              res.writeHead(200,{"content-type":"image/png","content-length":png.length,"cache-control":"public,max-age=86400"});
              return res.end(req.method==="HEAD"?undefined:png);
            }
            const sample=require("./market").collectionPreview(art);
            if(sample){
              res.writeHead(200,{"content-type":"image/svg+xml","content-length":sample.length,"cache-control":"private,max-age=15","X-Rubup-Preview":"collection"});
              return res.end(req.method==="HEAD"?undefined:sample);
            }
          }
        }
      }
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
  const r = await fetch(`https://api.telegram.org/bot${BOT_TOKEN}/${method}`, { method: "POST", headers: { "content-type": "application/json" }, signal: AbortSignal.timeout(method==="getUpdates"?65000:9000), body: JSON.stringify(body || {}) });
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
  [{ text: "📢 Majburiy obuna", callback_data:"a:channels" },{text:"👥 Referallar",callback_data:"a:refs"}],
  [{text:"💳 Depozitlar",callback_data:"a:deposits"},{text:"🧪 Test TON / Stars",callback_data:"a:simulate"}],
  [{ text: "📊 Statistika", callback_data: "a:stats" }, { text: "⚙️ Sozlamalar", callback_data: "a:settings" }],
  [{ text: "🎁 Bonus link yaratish", callback_data: "a:newlink" }, { text: "📋 Linklar", callback_data: "a:links" }],
  [{ text: "➕ Balans qo'shish", callback_data: "a:add" }, { text: "➖ Balans ayirish", callback_data: "a:sub" }],
  [{ text: "💰 Balanslar", callback_data: "a:bal" }, { text: "0️⃣ Nolga tushirish", callback_data: "a:zero" }],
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
  const s = db.settings, r = deposit.rates(db);
  return `⚙️ <b>Sozlamalar</b>\n\nWelcome bonus: <b>${s.welcome_ton} TON</b>\nHar bir referal uchun: <b>${s.ref_ton} TON</b>\n1 TON = <b>${s.ton_rate} ₽</b>\n\n💎 Depozit: 1 TON = <b>${r.TON.credit}</b> TON\n⭐ Depozit: ${r.STARS.units} Stars = <b>${r.STARS.credit}</b> TON\nMinimal TON depozit: <b>${r.TON.min}</b>`;
}
const SETTINGS_KB = { inline_keyboard: [
  [{ text: "Welcome bonus", callback_data: "a:set:welcome_ton" }, { text: "Referal bonus", callback_data: "a:set:ref_ton" }],
  [{ text: "TON kursi (₽)", callback_data: "a:set:ton_rate" }],
  [{ text: "💎 1 TON = ?", callback_data: "a:set:ton_credit" }, { text: "⭐ 1 Star = ?", callback_data: "a:set:stars_credit" }],
  [{ text: "Minimal TON depozit", callback_data: "a:set:min_ton" }],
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
const PAGE = 10;
// O'yinchi balansi (TON'da): server hamyoni haqiqat manbai.
function balanceOf(u) {
  return u.trainingWallet ? ton(u.trainingWallet.cents / 100 / db.settings.ton_rate) : ton(u.balance_ton || 0);
}
// Balansni nolga tushiradi: kutilayotgan yozuvlar ham bekor bo'ladi.
function zeroUser(u) {
  u.pending.length = 0;
  delete u.practiceRequest;
  wallet.reset(u, db.settings.ton_rate);
}
function usersText() {
  const list = Object.values(db.users).sort((a, b) => (b.seen || b.created) - (a.seen || a.created)).slice(0, 15);
  if (!list.length) return "👥 Hali hech kim kirmagan.";
  return "👥 <b>Oxirgi foydalanuvchilar</b>\n\n" + list.map((u) =>
    `${esc(u.name)}${u.username ? ` @${esc(u.username)}` : ""}\nID: <code>${u.id}</code> · balans: ${u.trainingWallet ? ton(u.trainingWallet.cents / 100 / db.settings.ton_rate) : (u.balance_ton ?? "?")} TON · bonus: ${u.got_ton || 0} TON${u.ref_by ? ` · ref: ${u.ref_by}` : ""}`).join("\n\n");
}

async function onAdminButton(chat, data) {
  const [, act, arg] = data.split(":");
  if (act === "menu") { waiting.delete(chat); return say(chat, "🛠 <b>Admin panel</b>", MENU); }
  waiting.delete(chat);
  if(act==="deposits"||act==="depaddr"){
    if(!ADMIN_IDS.has(String(chat)))return;
    if(act==="depaddr"){
      waiting.set(chat,{act:"depaddr"});
      return say(chat,"💎 Depozit qabul qiladigan <b>TON hamyon</b> manzilini yuboring (UQ… yoki EQ…, Tonkeeper → Receive).\nTON depozitni o‘chirish uchun <code>-</code> yuboring.",CANCEL);
    }
    const addr=deposit.address(db),rate=deposit.rates(db),log=db.deposits||[];
    const sum=ton(log.reduce((t,d)=>t+d.amount,0));
    const lines=[`💳 <b>Depozitlar</b> · ${log.length} ta · ${sum} TON`,
      `💎 TON hamyon: ${addr?`<code>${esc(addr)}</code>`:"⚠️ qo‘yilmagan — TON depozit o‘chiq"}`,
      `⭐ Stars: ${BOT_TOKEN?"yoqilgan":"⚠️ BOT_TOKEN yo‘q"}`,
      `💱 1 TON = ${rate.TON.credit} · ${rate.STARS.units} Stars = ${rate.STARS.credit} · min ${rate.TON.min} TON`,""];
    for(const d of log.slice(0,10))
      lines.push(`${new Date(d.t).toISOString().slice(5,16).replace("T"," ")} · <code>${esc(d.uid)}</code> · ${esc(d.units)} → +${d.amount} TON · ${esc(d.src)}`);
    if(!log.length)lines.push("Hali depozit yo‘q.");
    return say(chat,lines.join("\n"),{inline_keyboard:[[{text:"💎 TON hamyonni o‘zgartirish",callback_data:"a:depaddr"}],...BACK.inline_keyboard]});
  }
  if(act==="channeladd"||act==="simulate"){
    waiting.set(chat,{act});
    return say(chat,act==="simulate"?`Bepul test hisobi (pul olinmaydi). <code>123456789 1 TON</code> → ${deposit.rates(db).TON.credit} TON yoki <code>123456789 100 STARS</code> → ${deposit.rates(db).STARS.credit} TON.`:"Botni kanalga admin qiling. Keyin kanal @username yoki https://t.me/username manzilini yuboring.",CANCEL);
  }
  if(act==="removechannel"||act==="channels"){
    if(act==="removechannel"){db.settings.channels=channels(db.settings).filter(n=>n!==arg);save()}
    const rows=channels(db.settings).map(n=>[{text:"❌ @"+n,callback_data:"a:removechannel:"+n}]);
    rows.push([{text:"➕ Kanal qo‘shish",callback_data:"a:channeladd"}],...BACK.inline_keyboard);
    return say(chat,"📢 Majburiy obuna · "+channels(db.settings).length+" ta kanal. Olib tashlash uchun nomini bosing.",{inline_keyboard:rows});
  }
  if(act==="refs"||act==="toggle"){
    if(act==="toggle"){db.settings.refs_off=!db.settings.refs_off;save()}
    const counts=new Map();
    for (const u of Object.values(db.users)) if(u.ref_by)counts.set(u.ref_by,1+(counts.get(u.ref_by)||0));
    const top=[...counts].sort((a,b)=>b[1]-a[1]).slice(0,10).map(([id,n])=>esc(db.users[id]?.name)+" · "+n);
    return say(chat,["👥 Referallar · "+(db.settings.refs_off?"o‘chiq":"faol"),"Bonus "+db.settings.ref_ton+" trening TON","Taklif qilinganlar "+[...counts.values()].reduce((a,b)=>a+b,0),...top].join("\n"),{inline_keyboard:[[{text:db.settings.refs_off?"Yoqish":"O‘chirish",callback_data:"a:toggle"},{text:"Bonus",callback_data:"a:set:ref_ton"}],...BACK.inline_keyboard]});
  }
  if (act === "stats") return say(chat, statsText(), BACK);
  if (act === "settings") return say(chat, settingsText(), SETTINGS_KB);
  if (act === "set" && ["welcome_ton","ref_ton","ton_rate","ton_credit","stars_credit","min_ton"].includes(arg)) {
    waiting.set(chat, { act: "set", key: arg });
    const label = { welcome_ton: "welcome bonus (TON)", ref_ton: "har bir referal uchun bonus (TON)", ton_rate: "1 TON necha rubl",
      ton_credit: "1 haqiqiy TON uchun necha balans TON (masalan 1000)", stars_credit: "1 Star uchun necha balans TON (masalan 10 → 100 Stars = 1000)",
      min_ton: "minimal TON depozit (masalan 0.1)" }[arg];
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
  if (act === "bal") {
    if (!ADMIN_IDS.has(String(chat))) return;
    const page = Math.max(0, Number(arg) || 0);
    const list = Object.values(db.users).sort((a, b) => balanceOf(b) - balanceOf(a) || String(a.id).localeCompare(String(b.id)));
    const total = ton(list.reduce((sum, u) => sum + balanceOf(u), 0));
    const deposited = ton(list.reduce((sum, u) => sum + (u.dep_ton || 0), 0));
    const lines = [`💰 <b>Balanslar</b> · ${list.length} o‘yinchi`, `Jami balans: <b>${total} TON</b> · depozit: <b>${deposited} TON</b>`, ""];
    const slice = list.slice(page * PAGE, page * PAGE + PAGE);
    slice.forEach((u, i) => lines.push(`${page * PAGE + i + 1}. ${esc(String(u.name).slice(0, 28))}${u.username ? " @" + esc(u.username) : ""}\n<code>${esc(u.id)}</code> · <b>${balanceOf(u)}</b> TON · depozit ${u.dep_ton || 0} TON`));
    if (!slice.length) lines.push("Bo‘sh.");
    const nav = [];
    if (page > 0) nav.push({ text: "⬅️", callback_data: "a:bal:" + (page - 1) });
    if (list.length > (page + 1) * PAGE) nav.push({ text: "➡️", callback_data: "a:bal:" + (page + 1) });
    return say(chat, lines.join("\n"), { inline_keyboard: [...(nav.length ? [nav] : []),
      [{ text: "0️⃣ Bittasini nolga", callback_data: "a:zero" }, { text: "♻️ Hammasini nolga", callback_data: "a:zeroall" }], ...BACK.inline_keyboard] });
  }
  if (act === "zero") {
    if (!ADMIN_IDS.has(String(chat))) return;
    waiting.set(chat, { act: "zero" });
    return say(chat, "0️⃣ Kimning balansi nolga tushsin?\nYozing: <code>ID</code> yoki <code>@username</code>\n\nKutilayotgan bonuslar ham bekor bo‘ladi.", CANCEL);
  }
  if (act === "zeroall") {
    if (!ADMIN_IDS.has(String(chat))) return;
    if (arg !== "yes") return say(chat, "♻️ <b>Hamma o‘yinchilar balansi nolga tushadi.</b>\nO‘yinchilar, depozit tarixi va sozlamalar saqlanadi. Buni qaytarib bo‘lmaydi.",
      { inline_keyboard: [[{ text: "Ha, hammasini nolga", callback_data: "a:zeroall:yes" }], ...BACK.inline_keyboard] });
    let n = 0;
    for (const u of Object.values(db.users)) if (balanceOf(u) > 0 || u.pending.length) { zeroUser(u); n++; }
    flush();
    return say(chat, `✅ ${n} ta balans nolga tushirildi.`, BACK);
  }
}

async function onAdminText(chat, text) {
  const w = waiting.get(chat);
  if (!w) return false;
  const parts = text.trim().split(/\s+/);
  if(w.act==="channeladd"){
    const name=text.trim().replace(/^https?:\/\/t\.me\//i,"").replace(/^@/,"").replace(/\/$/,"").toLowerCase();
    const list=channels(db.settings);
    if(!/^[a-z][a-z0-9_]{3,31}$/.test(name)||list.includes(name)||list.length>=8){
      await say(chat,"Ochiq kanal nomini tekshiring. Eng ko‘pi 8 ta har xil kanal.",CANCEL);return true;
    }
    const bot=await tg("getMe");
    const status=bot.ok&&await tg("getChatMember",{chat_id:"@"+name,user_id:bot.result.id});
    if(!status?.ok||!["creator","administrator"].includes(status.result.status)){
      await say(chat,"Bot kanal administratori ekanini tekshiring.",CANCEL);return true;
    }
    db.settings.channels=[...list,name];save();await onAdminButton(chat,"a:channels");return true;
  }
  if(w.act==="depaddr"){
    const value=parts[0];
    if(value!=="-"&&!deposit.tonRaw(value)){await say(chat,"❗️ Manzil xato. UQ… yoki EQ… ko‘rinishida yuboring.",CANCEL);return true}
    db.settings.dep_addr=value==="-"?"off":value;
    flush();waiting.delete(chat);
    await say(chat,value==="-"?"✅ TON depozit o‘chirildi.":"✅ Hamyon saqlandi — depozitlar shu manzilda kuzatiladi.",BACK);
    await onAdminButton(chat,"a:deposits");
    return true;
  }
  if(w.act==="simulate"){
    const u=findUser(parts[0]),input=num(parts[1]);
    const currency=(parts[2]||"TON").toUpperCase();
    const amount=deposit.creditFor(db,currency,input);
    if(!u||!amount||parts.length>3){await say(chat,"ID, miqdor yoki valyuta xato. Faqat TON yoki STARS.",CANCEL);return true}
    u.pending.push({ton:amount,label:"Тестовое начисление · "+deposit.label(currency,input)});
    save();waiting.delete(chat);
    await say(chat,esc(u.name)+" · +"+amount+" TON (test). Ilovani qayta ochganda tushadi.",BACK);
    return true;
  }
  if (w.act === "set") {
    const v = num(parts[0]);
    const mustBePositive = ["ton_rate","ton_credit","stars_credit","min_ton"].includes(w.key);
    if (!Number.isFinite(v) || !(v >= 0) || (mustBePositive && !(v > 0))) { await say(chat, "❗️ Raqam yozing, masalan <code>5</code>", CANCEL); return true; }
    db.settings[w.key] = w.key === "ton_rate" ? v : ton(v);
    save(); waiting.delete(chat);
    await say(chat, "✅ Saqlandi\n\n" + settingsText(), SETTINGS_KB);
    return true;
  }
  if (w.act === "newlink") {
    const amount = ton(num(parts[0]));
    const max = Math.max(0, Math.floor(num(parts[1]) || 0));
    const note = parts.slice(2).join(" ").slice(0, 80);
    if (!Number.isFinite(amount) || !(amount > 0)) { await say(chat, "❗️ Format: <code>summa limit izoh</code>, masalan <code>10 100</code>", CANCEL); return true; }
    const code = crypto.randomBytes(4).toString("hex");
    db.codes[code] = { ton: amount, max_uses: max, uses: 0, note, active: true, created: Date.now() };
    save(); waiting.delete(chat);
    await say(chat, `✅ Link yaratildi: <b>${amount} TON</b>, ${max || "cheksiz"} kishi\n\n<code>${esc(codeLink(code))}</code>`, BACK);
    return true;
  }
  if (w.act === "zero") {
    const u = findUser(parts[0]);
    if (!u || parts.length > 1) { await say(chat, "❗️ Faqat <code>ID</code> yoki <code>@username</code> yozing.", CANCEL); return true; }
    const before = balanceOf(u);
    zeroUser(u); flush(); waiting.delete(chat);
    await say(chat, `✅ ${esc(u.name)} (<code>${u.id}</code>) · ${before} → <b>0 TON</b>\nIlova ochiq bo‘lsa, bir necha soniyada yangilanadi.`, BACK);
    return true;
  }
  if (w.act === "add" || w.act === "sub") {
    const u = findUser(parts[0]);
    const amount = ton(num(parts[1]));
    if (!u) { await say(chat, "❗️ Bunday foydalanuvchi topilmadi. U kamida bir marta botga kirgan bo'lishi kerak.\nFormat: <code>ID summa</code>", CANCEL); return true; }
    if (!Number.isFinite(amount) || !(amount > 0)) { await say(chat, "❗️ Summani yozing, masalan <code>123456789 5</code>", CANCEL); return true; }
    const sign = w.act === "add" ? 1 : -1;
    u.pending.push({ ton: sign * amount, label: sign > 0 ? "Начисление от администратора" : "Списание администратором" });
    save(); waiting.delete(chat);
    await say(chat, `✅ ${esc(u.name)} (<code>${u.id}</code>): ${sign > 0 ? "+" : "−"}${amount} TON\nIlovani ochganda balansiga tushadi.`, BACK);
    if (sign > 0) say(u.id, `🎁 Вам начислено в тренировочном режиме <b>${amount} TON</b>. Откройте игру, чтобы получить.`, { inline_keyboard: [[{ text: "🎮 Играть", web_app: { url: appUrl("") } }]] }).catch(() => {});
    return true;
  }
  return false;
}

async function enter(user) {
  const {u}=ensureUser(user);
  save();
  return say(user.id,"Добро пожаловать в RubUP!",{inline_keyboard:[
    [{text:"🎮 Играть",web_app:{url:appUrl(u.start)}}],
    [{text:"👥 Referal",callback_data:"entry:ref"}]
  ]});
}
function invite(user) {
  const {u}=ensureUser(user);
  if(!u.opened||db.settings.refs_off||!BOT_USERNAME)return say(user.id,"Avval Mini App’ni oching yoki referal bo‘limi yoqilishini kuting.");
  const count=Object.values(db.users).filter(x=>x.ref_by===u.id).length;
  return say(user.id,`https://t.me/${BOT_USERNAME}?start=${u.id}\nTaklif qilinganlar · ${count}\nHar biri uchun ${db.settings.ref_ton} trening TON`);
}
async function onMessage(m) {
  const chat = m.chat.id, from = String(m.from?.id || ""), text = m.text || "";
  if (m.chat.type !== "private") return;
  // Telegram Stars to'lovi: bir charge_id faqat bir marta hisoblanadi.
  if (m.successful_payment) { ensureUser(m.from); return deposit.paid(db, m, creditDeposit); }
  const isAdmin = ADMIN_IDS.has(from);
  if (text.startsWith("/start")) {
    const param = text.split(/\s+/)[1] || "";
    const {u}=ensureUser(m.from);
    if(!u.opened && !u.invite && /^\d+$/.test(param) && !db.settings.refs_off && db.users[param]?.opened && param!==u.id)u.invite=param;
    if(/^[A-Za-z0-9_-]{1,64}$/.test(param))u.start=param;
    return enter(m.from);
  }
  if(text==="/ref")return invite(m.from);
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
    await tg("setMyCommands", { commands: [{ command: "start", description: "Открыть игру" },{command:"ref",description:"Пригласить друзей"}] });
    console.log("[bot] ishga tushdi, menyu tugmasi:", appUrl(""), "| adminlar:", [...ADMIN_IDS].join(",") || "yo'q");
  } catch (e) { console.error("[bot] sozlashda xato:", e.message); }
  let offset = 0;
  for (;;) {
    try {
      const r = await tg("getUpdates", { offset, timeout: 50, allowed_updates: ["message", "callback_query", "pre_checkout_query"] });
      if (!r.ok) { console.error("[bot] getUpdates:", r.description); await new Promise((f) => setTimeout(f, 5000)); continue; }
      for (const up of r.result) {
        offset = up.update_id + 1;
        try {
          if (up.pre_checkout_query) await deposit.preCheckout(up.pre_checkout_query, tg);
          if (up.message) await onMessage(up.message);
          const q = up.callback_query;
          if (q) {
            tg("answerCallbackQuery", { callback_query_id: q.id }).catch(() => {});
            if(q.message?.chat?.type!=="private"||q.message.chat.id!==q.from.id) continue;
            if(q.data==="entry:accept"||q.data==="entry:check")await enter(q.from);
            if(q.data==="entry:ref")await invite(q.from);
            if (ADMIN_IDS.has(String(q.from.id)) && q.message && String(q.data || "").startsWith("a:")) await onAdminButton(q.message.chat.id, q.data);
          }
        } catch (e) { console.error("[bot] update:", e.message); }
      }
    } catch (e) { console.error("[bot]", e.message); await new Promise((f) => setTimeout(f, 5000)); }
  }
}

if (require.main === module) {
  botLoop();
  deposit.watch(db, creditDeposit, save);
  server.listen(PORT, HOST, () => console.log(`[rubup] http://${HOST}:${PORT}/rub/`));
}
module.exports = { server,enter,checkInitData,claim, onMessage, onAdminButton, creditDeposit, db };
