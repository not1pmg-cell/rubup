"use strict";

// The mini games use RUB to two decimals. Keep the same unit across rate and
// display-currency changes. Only the non-redeemable simulator reports game deltas.
const limit = Number.MAX_SAFE_INTEGER;
function wallet(u, rate) {
  if (!u.trainingWallet) {
    const legacy = Math.round(u.balance_ton * rate * 100);
    u.trainingWallet = {
      cents: Number.isSafeInteger(legacy) && legacy > 0 ? legacy : 0,
      version: 0, receipts: []
    };
  }
  return u.trainingWallet;
}

function snapshot(u, rate) {
  const {cents, version} = wallet(u, rate);
  return {owner: u.id, cents, version};
}

function apply(u, rate, cents) {
  const w = wallet(u, rate);
  w.cents = cents;
  w.version++;
  u.balance_ton = Math.round(cents * 10 / rate) / 1000;
}

function award(u, rate, credits) {
  let {cents} = wallet(u, rate);
  for (const credit of credits) {
    const amount = Math.round(Math.abs(credit.ton) * rate * 100);
    if (!Number.isSafeInteger(amount)) throw Error("invalid practice credit");
    cents = Math.max(0, Math.min(limit, cents + Math.sign(credit.ton) * amount));
  }
  if (credits.length) apply(u, rate, cents);
}

// A retry after a lost HTTP reply must not apply a round twice. A different
// device can advance the version at any time. Never accept its old full balance.
function settle(u, rate, op) {
  if (op?.owner !== u.id || typeof op.id !== "string" || !/^[a-f0-9-]{32,36}$/.test(op.id)
      || !Number.isSafeInteger(op.version) || op.version < 0 ||
      !Number.isSafeInteger(op.delta) || op.delta === 0) return "invalid";
  const w = wallet(u, rate);
  if (w.receipts.includes(op.id)) return "duplicate";
  if (w.version !== op.version) return "stale";
  const next = w.cents + op.delta;
  if (!Number.isSafeInteger(next) || next < 0) return "rejected";
  apply(u, rate, next);
  w.receipts.push(op.id);
  if (w.receipts.length > 128) w.receipts.shift();
  return "saved";
}

// Umumiy xonadan (Arena) kelgan to'lov: summa rublda, serverda hisoblanadi.
// Mijoz o'zi yozmaydi — shu sababli ikki qurilmada balans bir xil qoladi.
function credit(u, rate, rub) {
  const w = wallet(u, rate);
  const cents = Math.round(Math.abs(Number(rub) || 0) * 100);
  if (!Number.isSafeInteger(cents) || cents <= 0) return 0;
  apply(u, rate, Math.min(limit, w.cents + cents));
  return cents;
}

// Admin balansni nolga tushiradi. Versiya o'sadi, shuning uchun ochiq qurilmalar
// o'z eski qiymatini emas, serverdagi nolni qabul qiladi.
function reset(u, rate) {
  apply(u, rate, 0);
}

module.exports = {snapshot, award, settle, reset, credit};
