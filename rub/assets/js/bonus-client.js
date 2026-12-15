// Бонусы с сервера (welcome, рефералы, бонус-ссылки) -> демо-кошелёк.
import { me } from "./data/mock.js";

const tg = globalThis.Telegram?.WebApp;
const user = tg?.initDataUnsafe?.user;
if (user?.id) {
  me.tg_id = user.id;
  me.first_name = user.first_name || me.first_name;
  me.username = user.username || null;
  me.photo_url = user.photo_url || null;
}

const start = tg?.initDataUnsafe?.start_param || new URLSearchParams(location.search).get("tgWebAppStartParam") || "";

fetch("/bapi/config").then((r) => (r.ok ? r.json() : null)).then((c) => { if (c?.bot) me.bot_username = c.bot; }).catch(() => {});

async function claim() {
  if (!tg?.initData) return;
  const acc = await import("./demo-account.js");
  await acc.load();
  const balance = acc.wallet.get();
  const r = await fetch("/bapi/claim", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ initData: tg.initData, start, balance }) });
  if (!r.ok) return;
  const d = await r.json();
  if (!d.credits?.length) return;
  let plus = 0, minus = 0;
  for (const c of d.credits) {
    const rub = Math.round(Math.abs(c.ton) * (d.ton_rate || 284.5) * 100) / 100;
    if (!(rub > 0)) continue;
    if (c.ton > 0) { acc.topup(rub, "__bonus", { note: c.label }); plus += c.ton; }
    else { acc.wallet.set(Math.max(0, acc.wallet.get() - rub)); minus += -c.ton; }
  }
  const r3 = (n) => Math.round(n * 1000) / 1000;
  import("./ui.js").then((ui) => {
    if (plus > 0) ui.toast(`Начислено ${r3(plus)} TON`, { type: "success", timeout: 5000 });
    if (minus > 0) ui.toast(`Списано ${r3(minus)} TON`, { type: "info", timeout: 5000 });
  }).catch(() => {});
}
setTimeout(() => claim().catch((e) => console.warn("[bonus]", e)), 1500);
