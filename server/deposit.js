"use strict";
// RubUP: haqiqiy depozit — Telegram Stars (XTR invoice) va TON (bitta hamyonga o'tkazma).
// Kurs sozlamalardan: 1 TON = 1000 balans TON, 100 Stars = 1000 balans TON.
// Hech qanday tashqi kutubxona yo'q (Node 18+): Bot API va toncenter faqat fetch orqali.
const crypto = require("crypto");

const TONCENTER = (process.env.TONCENTER_URL || "https://toncenter.com/api/v2").replace(/\/+$/, "");
const TONCENTER_KEY = process.env.TONCENTER_KEY || "";
const ENV_ADDRESS = (process.env.DEPOSIT_ADDRESS || "").trim();
const POLL_MS = Math.max(5000, Number(process.env.TON_POLL_MS || 15000));
const SEEN_MAX = 4000;      // takrorlanmasligi uchun eslab qolinadigan to'lov kalitlari
const LOG_MAX = 1000;       // saqlanadigan depozit tarixi

// Chegaralar: TON uchun 3 kasr, Stars butun son.
const LIMITS = {
  TON: { units: 1, step: 0.001, min: 0.1, max: 10000 },
  STARS: { units: 100, step: 1, min: 10, max: 100000 },
};
const DEFAULT_CREDIT = { TON: 1000, STARS: 10 }; // 1 TON -> 1000, 1 Star -> 10 (100 Stars -> 1000)

const round3 = (v) => Math.round(Number(v) * 1000) / 1000;
const positive = (v, fallback) => (Number.isFinite(Number(v)) && Number(v) > 0 ? Number(v) : fallback);

// Har qanday TON manzilini "0:hex" (raw) ko'rinishiga keltiradi. Noto'g'ri bo'lsa "".
function tonRaw(addr) {
  addr = String(addr || "").trim();
  if (!addr) return "";
  if (addr.includes(":")) {
    const [wc, hex] = addr.split(":");
    if (!/^-?\d{1,10}$/.test(wc) || !/^[0-9a-fA-F]{64}$/.test(hex)) return "";
    return Number(wc) + ":" + hex.toLowerCase();
  }
  if (!/^[A-Za-z0-9_+/-]{48}$/.test(addr)) return "";
  const raw = Buffer.from(addr.replace(/-/g, "+").replace(/_/g, "/"), "base64");
  if (raw.length !== 36) return "";
  return (raw[1] < 128 ? raw[1] : raw[1] - 256) + ":" + raw.subarray(2, 34).toString("hex");
}

// Depozit qabul qiladigan hamyon: admin paneldagi qiymat, bo'lmasa .env.
function address(db) {
  const saved = String(db.settings.dep_addr || "").trim();
  if (saved === "off") return "";
  return saved || ENV_ADDRESS;
}

function rates(db) {
  const out = {};
  for (const [currency, limit] of Object.entries(LIMITS)) {
    const per = positive(db.settings[currency === "TON" ? "ton_credit" : "stars_credit"], DEFAULT_CREDIT[currency]);
    out[currency] = { ...limit, credit: round3(per * limit.units) };
  }
  out.TON.min = Math.max(out.TON.step, positive(db.settings.min_ton, LIMITS.TON.min));
  return out;
}

// Foydalanuvchi kiritgan miqdor -> balansga tushadigan TON. Noto'g'ri bo'lsa null.
function creditFor(db, currency, value) {
  const table = rates(db);
  if (typeof currency !== "string" || !Object.hasOwn(table, currency) || typeof value !== "number" || !Number.isFinite(value)) return null;
  const rate = table[currency];
  const scale = currency === "TON" ? 1000 : 1;
  const units = Math.round(value * scale);
  if (value < rate.min || value > rate.max || units / scale !== value) return null;
  return round3((units * rate.credit) / (scale * rate.units));
}

// Haqiqatda kelib tushgan to'lov: chegaralarsiz, faqat kurs bo'yicha.
function received(db, currency, value) {
  const rate = rates(db)[currency];
  return round3((value * rate.credit) / rate.units);
}

function label(currency, units) {
  return units + " " + (currency === "STARS" ? "Stars" : "TON");
}

// ---------- takroriy to'lovdan himoya ----------
function fresh(db, key) {
  const seen = (db.depSeen ||= []);
  if (seen.includes(key)) return false;
  seen.push(key);
  if (seen.length > SEEN_MAX) seen.splice(0, seen.length - SEEN_MAX);
  return true;
}

function record(db, entry) {
  const log = (db.deposits ||= []);
  log.unshift(entry);
  log.splice(LOG_MAX);
}

function history(db, uid, n = 5) {
  return (db.deposits || []).filter((d) => d.uid === String(uid)).slice(0, n);
}

// ---------- Telegram Stars ----------
async function invoice(db, user, stars, tg, brand = "RubUP") {
  const rate = rates(db).STARS;
  if (!Number.isSafeInteger(stars) || stars < rate.min || stars > rate.max) return { error: "amount" };
  const credit = received(db, "STARS", stars);
  const r = await tg("createInvoiceLink", {
    title: `${brand} · ${stars} ⭐`,
    description: `Balansni to'ldirish · +${credit} TON`,
    payload: `dep:${user.id}:${crypto.randomBytes(6).toString("hex")}`,
    currency: "XTR",
    prices: [{ label: `${stars} Stars`, amount: stars }],
  });
  if (!r?.ok || typeof r.result !== "string") return { error: "invoice" };
  return { link: r.result, stars, credit };
}

// To'lovdan oldingi so'rov: payload faqat shu foydalanuvchiniki bo'lishi kerak.
function preCheckout(query, tg) {
  const ok = query.currency === "XTR" && String(query.invoice_payload || "").startsWith(`dep:${query.from?.id}:`);
  return tg("answerPreCheckoutQuery", { pre_checkout_query_id: query.id, ok, ...(ok ? {} : { error_message: "To'lov eskirgan, qaytadan urinib ko'ring." }) });
}

// Muvaffaqiyatli Stars to'lovi -> balans. Bir charge_id faqat bir marta hisoblanadi.
function paid(db, message, grant) {
  const sp = message?.successful_payment;
  const uid = String(message?.from?.id || "");
  if (!sp || sp.currency !== "XTR" || !uid) return null;
  if (!fresh(db, "stars:" + sp.telegram_payment_charge_id)) return null;
  const stars = Number(sp.total_amount) || 0;
  if (stars <= 0) return null;
  return grant(uid, received(db, "STARS", stars), "Stars", sp.telegram_payment_charge_id, label("STARS", stars));
}

// ---------- TON ----------
// Hamyonni foydalanuvchiga bog'laydi: izohsiz kelgan o'tkazma ham egasini topadi.
// Bitta hamyonni ikki akkaunt bog'lasa, u "?" bo'lib qoladi: begona odam boshqaning
// izohsiz o'tkazmasini o'ziga yozdira olmaydi, bunday tushumni admin hal qiladi.
function bind(db, uid, addr) {
  const raw = tonRaw(addr);
  if (!raw) return false;
  const map = (db.wallets ||= {});
  const owner = map[raw];
  map[raw] = owner && owner !== String(uid) ? "?" : String(uid);
  return true;
}

async function poll(db, grant, log = console) {
  const addr = address(db);
  if (!addr) return false;
  const url = `${TONCENTER}/getTransactions?address=${encodeURIComponent(addr)}&limit=50`;
  const r = await fetch(url, { headers: TONCENTER_KEY ? { "X-API-Key": TONCENTER_KEY } : {}, signal: AbortSignal.timeout(20000) });
  const data = await r.json();
  if (!data?.ok && !Array.isArray(data?.result)) throw new Error(data?.error || "toncenter " + r.status);
  // Yangi hamyon ulanganda eski tranzaksiyalar hisoblanmaydi.
  const first = !db.tonInit || db.tonInitAddr !== addr;
  db.tonInitAddr = addr;
  let credited = false;
  for (const tx of [...(data.result || [])].reverse()) {
    const hash = tx?.transaction_id?.hash;
    if (!hash || !fresh(db, "ton:" + hash)) continue;
    if (first) continue;
    const msg = tx.in_msg || {};
    const value = Number(msg.value || 0) / 1e9;
    if (!(value >= rates(db).TON.min)) continue;
    const comment = String(msg.message || "").trim();
    const uid = /^dep_\d{1,20}$/.test(comment) ? comment.slice(4) : (db.wallets || {})[tonRaw(msg.source || "")];
    if (!/^\d{1,20}$/.test(String(uid))) { log.warn?.(`[deposit] egasi noma'lum TON tushum: ${value} TON, izoh=${JSON.stringify(comment)}`); continue; }
    grant(String(uid), received(db, "TON", value), "TON", hash.slice(0, 16), label("TON", round3(value)));
    credited = true;
  }
  db.tonInit = true;
  return credited;
}

function watch(db, grant, save, log = console) {
  const timer = setInterval(async () => {
    try {
      await poll(db, grant, log);
      save();
    } catch (e) { log.warn?.("[deposit] toncenter:", e.message); }
  }, POLL_MS);
  timer.unref?.();
  return timer;
}

// Mini App uchun ma'lumot. `bot` — TON Connect Mini App'ga qaytishi uchun.
function info(db, user, starsOn, bot = "") {
  return {
    address: address(db),
    comment: "dep_" + user.id,
    rates: rates(db),
    ton: !!address(db),
    stars: !!starsOn,
    bot,
    deposits: history(db, user.id),
  };
}

module.exports = { address, rates, creditFor, received, label, info, invoice, preCheckout, paid, bind, poll, watch, tonRaw, record, history, fresh };
