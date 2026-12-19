// Balansni to'ldirish: Telegram Stars (invoice) va TON (depozit hamyoniga o'tkazma).
// Kurslar serverdan keladi: 1 TON = 1000 TON balans, 100 Stars = 1000 TON balans.
import { post, claim } from "../bonus-client.js";

const number = new Intl.NumberFormat("ru-RU");
const isUzbek = () => /^uz(?:-|$)/i.test(globalThis.Telegram?.WebApp?.initDataUnsafe?.user?.language_code || navigator.language);
const DEFAULT_RATES = { TON: { units: 1, credit: 1000, step: 0.001, min: 0.1, max: 10000 }, STARS: { units: 100, credit: 1000, step: 1, min: 10, max: 100000 } };

// TON izohi: bitta oddiy yacheyka, havolasiz (op=0 + matn).
function commentPayload(text) {
  const data = [0, 0, 0, 0, ...new TextEncoder().encode(text)];
  const boc = [0xb5, 0xee, 0x9c, 0x72, 1, 1, 1, 1, 0, data.length + 2, 0, 0, data.length * 2, ...data];
  return btoa(String.fromCharCode(...boc));
}

// Hech qanday kutish cheksiz qolmasin: kechikkanda havola bilan ochiladi.
const deadline = (promise, ms) => Promise.race([promise, new Promise((_, reject) => setTimeout(() => reject(Error("timeout")), ms))]);

// TON Connect: istalgan hamyon (Wallet in Telegram, Tonkeeper, MyTonWallet, ...).
// Mini App ichida qaytib kelish uchun `twaReturnUrl` shart, aks holda ulanish uziladi.
let tonConnectUI;
async function tonConnect(bot) {
  if (tonConnectUI) return tonConnectUI;
  if (!window.TON_CONNECT_UI) {
    await new Promise((resolve, reject) => {
      const tag = document.createElement("script");
      tag.src = "/rub/assets/vendor/tonconnect-ui1001.min.js";
      tag.onload = resolve;
      tag.onerror = () => reject(Error("tonconnect"));
      document.head.append(tag);
    });
  }
  if (!window.TON_CONNECT_UI) throw Error("tonconnect");
  tonConnectUI = new window.TON_CONNECT_UI.TonConnectUI({
    manifestUrl: new URL("/bapi/tonconnect-manifest.json", location.href).href,
    ...(bot ? { actionsConfiguration: { twaReturnUrl: `https://t.me/${bot}` } } : {}),
  });
  await tonConnectUI.connectionRestored.catch(() => {});   // avvalgi ulanish tiklansin
  return tonConnectUI;
}
const shortAddress = (a) => (a && a.length > 12 ? a.slice(0, 6) + "…" + a.slice(-6) : a || "");

export function renderDeposit(root, ctx) {
  const sheet = !!ctx.depositSheet;
  const uz = isUzbek();
  const label = (ru, uzbek) => (uz ? uzbek : ru);
  const view = document.createElement("section");
  view.className = "practice-deposit";
  view.innerHTML = `<style>
 .practice-deposit{box-sizing:border-box;width:100%;max-width:520px;margin:auto;padding:18px 14px 30px;color:#f5f6ff;font:500 15px/1.45 system-ui}
 .ds-content .practice-deposit{padding:4px 0 14px}
 .practice-deposit h1{font:800 24px/1.2 system-ui;margin:0 0 16px}
 .practice-deposit p{margin:8px 0;color:#bac2de;font-size:14px}
 .practice-deposit form{display:grid;gap:10px;background:#212740;border:1px solid #353e60;padding:16px;border-radius:24px}
 .practice-deposit .td-head{font-weight:750;font-size:18px}
 .practice-deposit .td-notice{background:linear-gradient(110deg,#273563,#322d57);padding:13px 15px;border:1px solid #485487;border-radius:16px}
 .practice-deposit .td-notice p{color:#d6dffb;margin:6px 0 0;font-size:13px}
 .practice-deposit .td-result{padding:12px 0 6px;display:grid;gap:3px;color:#c2cbe7;font-size:14px}
 .practice-deposit .td-result small{color:#c2cbe7;font-size:13px}
 .practice-deposit input[aria-invalid=true],.practice-deposit output[data-invalid]{color:#ffce94}
 .practice-deposit output[data-invalid]{font-size:16px}
 .practice-deposit button:focus-visible{outline:2px solid #adbeff;outline-offset:2px}
 .practice-deposit .td-methods{display:flex;gap:6px;background:#161b30;padding:4px;border-radius:18px}
 .practice-deposit .td-methods button{display:flex;align-items:center;justify-content:center;gap:7px;background:transparent;padding:9px 4px}
 .practice-deposit .td-methods svg{width:20px;height:20px}
 .practice-deposit [role=status]:empty{display:none}
 .practice-deposit .td-rate{font-size:14px;color:#b7c3ff;margin-top:2px}
 .practice-deposit .td-row{display:flex;align-items:center;background:#171b30;border-radius:15px;border:1px solid #444e75;padding:0 14px;gap:10px}
 .practice-deposit .td-row:focus-within{border-color:#8b87ff}
 .practice-deposit input{min-width:0;width:100%;font:700 22px/1.3 system-ui;color:#fff;background:none;border:none;padding:12px 0;outline:none}
 .practice-deposit .td-presets{display:flex;gap:8px}
 .practice-deposit button,.practice-deposit a{cursor:pointer;flex:1;text-align:center;padding:11px 8px;border:0;border-radius:15px;background:#343d5d;font:inherit;font-weight:700;color:#f8f9ff;text-decoration:none}
 .practice-deposit button[aria-pressed=true]{background:#514f90;box-shadow:inset 0 0 0 1px #9c9bff}
 .practice-deposit output{font-size:24px;font-weight:800;color:#8fe6d5;overflow-wrap:anywhere}
 .practice-deposit button[type=submit]{padding:14px;background:linear-gradient(120deg,#557dff,#805cf6);border-radius:26px}
 .practice-deposit button:disabled{cursor:default;opacity:.58}
 .practice-deposit .td-links{display:grid;gap:10px;margin-top:14px}
 .practice-deposit [role=status]{font-size:14px;color:#e3e7ff}
 .practice-deposit [hidden]{display:none!important}
 .practice-deposit .td-manual{display:grid;gap:8px;background:#171b30;border:1px solid #39436a;border-radius:18px;padding:13px 14px;font-size:13px;color:#c2cbe7}
 .practice-deposit .td-manual b{display:block;color:#8ea4ff;font-size:12px;text-transform:uppercase;letter-spacing:.04em}
 .practice-deposit .td-copy{display:flex;align-items:center;gap:8px}
 .practice-deposit .td-copy code{flex:1;min-width:0;overflow-wrap:anywhere;font:600 13px/1.4 ui-monospace,monospace;color:#f2f5ff}
 .practice-deposit .td-copy button{flex:0 0 auto;padding:7px 12px;font-size:13px;border-radius:11px}
 .practice-deposit .td-log{margin-top:14px;display:grid;gap:6px;font-size:13px;color:#b9c2e0}
 .practice-deposit .td-log div{display:flex;justify-content:space-between;gap:10px}
 .practice-deposit .td-log span{color:#8fe6d5;font-weight:700}
 .practice-deposit .td-wallet{display:grid;gap:8px;background:#171b30;border:1px solid #39436a;border-radius:18px;padding:13px 14px}
 .practice-deposit .td-wallet b{color:#8ea4ff;font-size:12px;text-transform:uppercase;letter-spacing:.04em}
 .practice-deposit .td-wallet .td-copy code{font:600 13px/1.4 ui-monospace,monospace;color:#f2f5ff}
 .practice-deposit .td-wallet [data-wallet-action]{flex:0 0 auto;padding:9px 14px;font-size:13px;border-radius:12px;background:#3f4bd8}
 .practice-deposit .td-wallet [data-wallet-action][data-off]{background:#343d5d}
 </style>
 ${sheet ? "" : '<h1 id="page-title">' + label("Пополнить баланс", "Balansni to‘ldirish") + "</h1>"}
 <form>
   <div class="td-notice" id="td-notice">
     <div class="td-head">${label("Пополнение баланса", "Balansni to‘ldirish")}</div>
     <p>${label("Оплата проходит в Telegram: звёздами или переводом TON. Баланс зачисляется автоматически после подтверждения сети.", "To‘lov Telegram orqali: Stars yoki TON o‘tkazmasi. Tarmoq tasdiqlagach, balans avtomatik to‘ladi.")}</p>
   </div>
   <div class="td-methods" role="group" aria-label="${label("Способ оплаты", "To‘lov usuli")}">
     <button type="button" data-currency="TON"><svg aria-hidden="true" viewBox="0 0 24 24"><circle cx="12" cy="12" r="12" fill="#26a5f5"/><path d="M5 7H19L12 19Z M12 7V19" fill="none" stroke="white" stroke-width="2" stroke-linejoin="round"/></svg>TON</button>
     <button type="button" data-currency="STARS"><svg aria-hidden="true" viewBox="0 0 24 24"><path fill="#ffca46" d="M12 1 15.4 8 23 9.1 17.5 14.5 18.8 22 12 18.4 5.2 22 6.5 14.5 1 9.1 8.6 8Z"/></svg>Stars</button>
   </div>
   <div class="td-rate"></div>
   <div class="td-wallet" data-wallet hidden>
     <b>${label("Кошелёк TON", "TON hamyon")}</b>
     <div class="td-copy"><code data-wallet-address></code><button type="button" data-wallet-action></button></div>
   </div>
   <div><label for="td-amount">${label("Сумма оплаты", "To‘lov miqdori")}</label>
    <div class="td-row"><input id="td-amount" aria-describedby="td-notice" type="text" inputmode="decimal" maxlength="12" autocomplete="off" required value="1"><b>TON</b></div>
   </div>
   <div class="td-presets">${[1, 2, 5, 10].map((n) => `<button type="button" data-value="${n}">${n}</button>`).join("")}</div>
   <div class="td-result">
     <span>${label("К зачислению", "Hisobga tushadi")}</span>
     <output for="td-amount" aria-live="polite"></output>
     <small>${label("Зачисление автоматическое. Средства появятся на балансе после подтверждения оплаты.", "Hisobga o‘tish avtomatik. To‘lov tasdiqlangach, mablag‘ balansda ko‘rinadi.")}</small>
   </div>
   <div role="status" aria-live="polite"></div>
   <button type="submit" disabled>${label("Пополнить", "To‘ldirish")}</button>
   <button type="button" data-refresh>${label("Проверить оплату", "To‘lovni tekshirish")}</button>
   <div class="td-manual" data-manual hidden>
     <div><b>${label("Адрес кошелька", "Hamyon manzili")}</b><div class="td-copy"><code data-address></code><button type="button" data-copy="address">${label("Копировать", "Nusxalash")}</button></div></div>
     <div><b>${label("Комментарий (обязательно)", "Izoh (majburiy)")}</b><div class="td-copy"><code data-comment></code><button type="button" data-copy="comment">${label("Копировать", "Nusxalash")}</button></div></div>
     <p>${label("Перевод без этого комментария зачислится только с привязанного кошелька.", "Bu izohsiz o‘tkazma faqat bog‘langan hamyondan hisobga o‘tadi.")}</p>
   </div>
   <div class="td-log" data-log hidden></div>
 </form>
 ${sheet ? "" : `<div class="td-links"><a href="#/wallet/history">${label("История операций", "Amaliyotlar tarixi")}</a><a href="#/friends">${label("Пригласить друзей", "Do‘stlarni taklif qilish")}</a><a href="#/">${label("К играм", "O‘yinlarga qaytish")}</a></div>`}`;
  root.replaceChildren(view);

  const el = (s) => view.querySelector(s);
  const form = el("form"), amount = el("input"), submit = el("[type=submit]"), refresh = el("[data-refresh]"), status = el("[role=status]");
  const manual = el("[data-manual]"), logBox = el("[data-log]");
  const walletBox = el("[data-wallet]"), walletAddress = el("[data-wallet-address]"), walletAction = el("[data-wallet-action]");
  const presets = [...view.querySelectorAll("[data-value]")];
  const methods = [...view.querySelectorAll("[data-currency]")];
  const values = { TON: [1, 2, 5, 10], STARS: [50, 100, 250, 500] };
  let currency = "TON", rates = DEFAULT_RATES, info = null, busy = false, timer, waiting = 0;
  let ui = null, account = null, linking = false;

  function units() {
    const raw = amount.value.trim().replace(",", ".");
    if (!(currency === "TON" ? /^\d+(?:\.\d{1,3})?$/ : /^\d+$/).test(raw)) return NaN;
    return Number(raw);
  }
  function enabled() {
    return currency === "TON" ? !!info?.ton : !!info?.stars;
  }
  function update() {
    const n = units(), rate = rates[currency], ok = n >= rate.min && n <= rate.max;
    const unit = currency === "TON" ? "TON" : "Stars";
    amount.inputMode = currency === "TON" ? "decimal" : "numeric";
    el(".td-row b").textContent = unit;
    el(".td-rate").textContent = `${number.format(rate.units)} ${unit} → ${number.format(rate.credit)} TON ${label("на баланс", "balansga")}`;
    const credit = Math.round((n * rate.credit * 1000) / rate.units) / 1000;
    amount.setAttribute("aria-invalid", String(!ok));
    el("output").toggleAttribute("data-invalid", !ok);
    el("output").textContent = ok ? number.format(credit) + " TON" : number.format(rate.min) + " – " + number.format(rate.max) + " " + unit;
    for (const btn of methods) {
      btn.disabled = busy;
      btn.setAttribute("aria-pressed", String(btn.dataset.currency === currency));
    }
    presets.forEach((btn, i) => { btn.textContent = btn.dataset.value = String(values[currency][i]); });
    submit.disabled = busy || !ok || !enabled();
    refresh.disabled = busy;
    amount.disabled = busy;
    for (const btn of presets) {
      btn.disabled = busy;
      btn.setAttribute("aria-pressed", String(Number(btn.dataset.value) === n));
    }
    walletBox.hidden = currency !== "TON" || !info?.ton;
    walletAddress.textContent = account
      ? shortAddress(account)
      : label("Не подключён", "Ulanmagan");
    walletAction.textContent = linking
      ? label("Открываем…", "Ochilmoqda…")
      : account ? label("Отключить", "Uzish") : label("Подключить", "Ulash");
    walletAction.disabled = linking;
    walletAction.toggleAttribute("data-off", !!account);
    manual.hidden = currency !== "TON" || !info?.address;
    if (info?.address) {
      el("[data-address]").textContent = info.address;
      el("[data-comment]").textContent = info.comment;
    }
    const log = info?.deposits || [];
    logBox.hidden = !log.length;
    logBox.innerHTML = log.map((d) => `<div><span>+${number.format(d.amount)} TON</span><em>${d.units} · ${new Date(d.t).toLocaleDateString()}</em></div>`).join("");
  }
  function note(text) { status.textContent = text; }
  function offNote() {
    note(currency === "TON"
      ? label("TON-пополнение сейчас отключено.", "TON orqali to‘ldirish hozir o‘chiq.")
      : label("Оплата звёздами сейчас недоступна.", "Stars orqali to‘lov hozir mavjud emas."));
  }

  async function load(action, params) {
    const data = await post("deposit", { action, ...params });
    info = data;
    rates = data.rates || rates;
    return data;
  }
  async function sync(quiet) {
    if (busy) return;
    clearTimeout(timer);
    if (!window.Telegram?.WebApp?.initData) {
      note(label("Откройте Mini App в Telegram, чтобы пополнить баланс.", "Balansni to‘ldirish uchun Mini App’ni Telegram orqali oching."));
      return update();
    }
    busy = !quiet; update();
    try {
      const data = await load("info");
      if (data.pending) {
        await claim();
        await load("info");
        waiting = 0;
        note(label("Баланс пополнен.", "Balans to‘ldirildi."));
      } else if (!enabled()) offNote();
      else if (!quiet) note("");
    } catch {
      note(label("Не удалось связаться с сервером. Попробуйте ещё раз.", "Server bilan bog‘lanib bo‘lmadi. Qayta urinib ko‘ring."));
    } finally {
      busy = false; update();
      if (waiting > Date.now()) timer = setTimeout(() => { if (view.isConnected) sync(true); }, 5000);
    }
  }
  // To'lov boshlangach, server tushumni ko'rguncha kuzatib turadi.
  function awaitPayment(minutes = 10) {
    waiting = Date.now() + minutes * 60000;
    clearTimeout(timer);
    timer = setTimeout(() => { if (view.isConnected) sync(true); }, 4000);
  }

  function openStars(data) {
    const tg = window.Telegram?.WebApp;
    if (!data.link) throw Error("link");
    if (typeof tg?.openInvoice !== "function") {
      note(label("Обновите Telegram, чтобы платить звёздами.", "Stars bilan to‘lash uchun Telegram’ni yangilang."));
      return;
    }
    tg.openInvoice(data.link, (state) => {
      if (state === "paid") { note(label("Оплата прошла, зачисляем на баланс…", "To‘lov o‘tdi, balansga yozilmoqda…")); awaitPayment(); }
      else if (state === "pending") { note(label("Оплата обрабатывается, баланс обновится сам.", "To‘lov tekshirilmoqda, balans o‘zi yangilanadi.")); awaitPayment(); }
      else if (state === "failed") note(label("Оплата не прошла. Проверьте баланс звёзд.", "To‘lov amalga oshmadi. Stars balansini tekshiring."));
      else note("");
    });
  }

  // Istalgan TON hamyonini ulaydi va ulangan holatni eslab qoladi.
  async function tonUI() {
    if (ui) return ui;
    ui = await deadline(tonConnect(info?.bot), 20000);
    account = ui.account?.address || null;
    ui.onStatusChange((state) => {
      account = state?.account?.address || null;
      // Bog'langan hamyon: izohsiz o'tkazma ham egasini topadi.
      if (account) post("deposit", { action: "bind", address: account }).catch(() => {});
      update();
    });
    return ui;
  }
  async function toggleWallet() {
    if (linking) return;
    linking = true; update(); note("");
    try {
      const tc = await tonUI();
      if (account) await tc.disconnect();
      else await tc.connectWallet();
      account = tc.account?.address || null;
    } catch {
      note(label("Кошелёк не подключён. Можно перевести вручную по адресу ниже.", "Hamyon ulanmadi. Quyidagi manzil bo‘yicha qo‘lda o‘tkazsa ham bo‘ladi."));
    } finally { linking = false; update(); }
  }

  async function payTon(value) {
    const nano = String(Math.round(value * 1e9));
    const tx = { validUntil: Math.floor(Date.now() / 1000) + 600, messages: [{ address: info.address, amount: nano, payload: commentPayload(info.comment) }] };
    let ready = false; // hamyon oynasi ochilganda tashqi havola o'z-o'zidan ochilmaydi
    try {
      const tc = await tonUI();
      ready = true;
      if (!account) { await tc.connectWallet(); account = tc.account?.address || null; }
      await tc.sendTransaction(tx);
      note(label("Перевод отправлен. Баланс пополнится после подтверждения сети.", "O‘tkazma yuborildi. Tarmoq tasdiqlagach, balans to‘ladi."));
      awaitPayment();
    } catch {
      if (ready) {
        note(label("Перевод не отправлен. Переведите вручную по адресу ниже.", "O‘tkazma yuborilmadi. Quyidagi manzil bo‘yicha qo‘lda o‘tkazing."));
        return;
      }
      // Кошелёк недоступен: открываем перевод ссылкой, адрес и комментарий уже на экране.
      const link = `https://app.tonkeeper.com/transfer/${info.address}?amount=${nano}&text=${encodeURIComponent(info.comment)}`;
      const tg = window.Telegram?.WebApp;
      if (typeof tg?.openLink === "function") tg.openLink(link); else window.open(link, "_blank", "noopener");
      note(label("Откройте кошелёк и подтвердите перевод с комментарием ниже.", "Hamyonni oching va quyidagi izoh bilan o‘tkazmani tasdiqlang."));
      awaitPayment();
    }
  }

  async function pay() {
    const value = units();
    if (busy || !enabled() || !(value >= rates[currency].min)) return;
    busy = true; update(); note("");
    try {
      // Hamyon yoki Telegram to'lov oynasi ochiqligida tugma bloklanmaydi.
      if (currency === "STARS") {
        const data = await load("stars", { stars: value });
        busy = false; update();
        openStars(data);
      } else {
        busy = false; update();
        await payTon(value);
      }
    } catch (error) {
      note(error?.status === 400
        ? label("Проверьте сумму пополнения.", "To‘lov miqdorini tekshiring.")
        : label("Не удалось создать оплату. Попробуйте ещё раз.", "To‘lovni yaratib bo‘lmadi. Qayta urinib ko‘ring."));
    } finally { busy = false; update(); }
  }

  for (const btn of methods) btn.onclick = () => {
    if (currency === btn.dataset.currency) return;
    currency = btn.dataset.currency;
    amount.value = values[currency][0];
    update();
    if (info && !enabled()) offNote(); else note("");
  };
  for (const btn of presets) btn.onclick = () => { amount.value = btn.dataset.value; update(); };
  for (const btn of view.querySelectorAll("[data-copy]")) btn.onclick = async () => {
    const text = btn.dataset.copy === "address" ? info?.address : info?.comment;
    if (!text) return;
    try { await navigator.clipboard.writeText(text); note(label("Скопировано.", "Nusxalandi.")); }
    catch { note(label("Скопируйте вручную.", "Qo‘lda nusxalang.")); }
  };
  amount.oninput = update;
  walletAction.onclick = toggleWallet;
  form.onsubmit = (e) => { e.preventDefault(); pay(); };
  refresh.onclick = () => sync(false);
  update();
  // Oldingi seans hamyoni jim tiklanadi — oyna ochilmaydi.
  sync(true).then(() => { if (view.isConnected && info?.ton) tonUI().then(update).catch(() => {}); });
}
