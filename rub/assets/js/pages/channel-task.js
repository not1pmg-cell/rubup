import {post,refreshWallet} from "../bonus-client.js?v=sync1";
import {recordTrainingCredit} from "../demo-account.js";

export function render(root,ctx) {
  const title = ctx.route.page === "tasks" ? "Задания" : "Бонусы";
  root.innerHTML = `
  <style>
    .join-page{width:min(100%,640px);margin:0 auto;padding:clamp(12px,3vw,32px) 4px 32px;box-sizing:border-box;color:#fff}
    .join-page h1{font:800 clamp(24px,5vw,32px)/1.25 var(--font-body,system-ui);margin:0 0 18px}
    .join-card{border-radius:26px;border:1px solid #404a74;background:#222740;overflow:hidden;box-shadow:0 12px 32px #10132833}
    .join-hero{position:relative;isolation:isolate;background:radial-gradient(ellipse at 86% 9%,#4889ff 0,transparent 55%),linear-gradient(120deg,#2e346c,#5144a6 92%);padding:24px clamp(16px,5vw,30px);overflow:hidden}
    .join-hero svg{position:absolute;right:0;top:50%;width:min(40%,185px);transform:translateY(-50%);z-index:-1}
    .join-hero small{display:block;font-size:13px;color:#dee3ff;font-weight:600}
    .join-hero strong{display:block;font:800 clamp(25px,6.3vw,40px)/1.15 var(--font-body,system-ui);letter-spacing:-.04em;margin:7px 0}
    .join-content{padding:clamp(16px,5vw,26px);display:grid;gap:14px}
    .join-content h2{margin:0;font-size:clamp(18px,4vw,22px);font-weight:750;line-height:1.25}
    .join-content p{margin:0;color:#c2cae6;font:500 14px/1.5 var(--font-body,system-ui)}
    .join-actions{display:grid;grid-template-columns:1fr 1fr;gap:8px}
    .join-actions>*{min-height:48px;display:flex;gap:7px;align-items:center;justify-content:center;background:#383f62;color:white;text-decoration:none;border:0;border-radius:24px;font:700 15px/1.2 var(--font-body,system-ui);cursor:pointer;padding:10px 8px}
    .join-actions a{background:linear-gradient(115deg,#417fff,#8658fa)}
    .join-actions svg{width:19px;height:19px;flex:none}
    .join-actions :focus-visible{outline:2px solid #a2beff;outline-offset:2px}
    .join-actions button:disabled,.join-actions a:not([href]){cursor:default;opacity:.55}
    .join-content [role=status]{color:#ffdc8c}
    .join-content [role=status]:empty,.join-content [hidden]{display:none!important}
    .join-card[data-done] [role=status]{color:#8cf0cf;padding:13px;border-radius:16px;background:#1b413f;text-align:center;font-weight:700}
    @media(max-width:395px){.join-actions{grid-template-columns:1fr}}
  </style>
  <div class="join-page">
    <h1 id="page-title" tabindex="-1">${title}</h1>
    <section class="join-card" aria-labelledby="join-title">
      <div class="join-hero">
        <small>Бонус за подписку</small>
        <strong>+100 TON</strong>
        <small>На тренировочный счёт</small>
        <svg viewBox="0 0 180 180" fill="none" aria-hidden="true">
          <defs><linearGradient id="join-blue" x1="0" y1="0" x2=".8" y2="1"><stop stop-color="#8ef1ff"/><stop offset=".42" stop-color="#27b7ff"/><stop offset="1" stop-color="#2164ed"/></linearGradient></defs>
          <g transform="rotate(-14 90 90)">
            <circle cx="90" cy="90" r="82" stroke="#ffffff2e"/><circle cx="90" cy="90" r="66" stroke="#ffffff42"/>
            <circle cx="89" cy="98" r="52" fill="#1e44ae"/>
            <circle cx="90" cy="90" r="52" fill="url(#join-blue)" stroke="#9ae5ff" stroke-width="2"/>
            <path d="M63 73Q61 68 67 68H113Q119 68 117 73L92 118Q90 122 88 118Z M90 70V117" stroke="#fff" stroke-width="6" stroke-linejoin="round"/>
          </g>
          <path fill="#ffde79" d="m28 29 3 9 9 3-9 3-3 9-3-9-9-3 9-3zm110 90 4 12 12 4-12 4-4 12-4-12-12-4 12-4z"/>
        </svg>
      </div>
      <div class="join-content">
        <h2 id="join-title">Подпишитесь на канал в Telegram</h2>
        <p>Откройте канал, подпишитесь и нажмите «Проверить». В разделах «Задания» и «Бонусы» одна общая награда.</p>
        <div class="join-actions">
          <a target="_blank" rel="noopener noreferrer"><svg aria-hidden="true" viewBox="0 0 24 24"><path fill="currentColor" d="M2 11 21 3c1-.4 1.6.2 1.3 1.6l-3.2 15c-.3 1.3-1 1.5-2 .9l-6-4.5c-.7-.5-.6-1 .1-1.7l6.2-6c.6-.6.1-.8-.5-.4L8 13.6c-.6.4-1.2.5-2 .2L2 12.5c-1-.3-1-.9 0-1.5Z"/></svg>Подписаться</a>
          <button type="button" disabled>Проверить</button>
        </div>
        <p role="status" aria-live="polite"></p>
      </div>
    </section>
  </div>`;
}

export function mount(root,ctx) {
  const tg = globalThis.Telegram?.WebApp;
  const card=root.querySelector(".join-card"), actions=card.querySelector(".join-actions");
  const link=card.querySelector("a"), button=card.querySelector("button"), message=card.querySelector("[role=status]");
  let closed=false, busy=false, done=false;
  if (!tg?.initData) {
    actions.hidden=true;
    message.textContent="Откройте мини-приложение в Telegram, чтобы получить бонус.";
    return;
  }
  async function update(action) {
    if (closed || busy || done) return;
    busy=true; button.disabled=true;
    if (action==="check") button.textContent="Проверяем…";
    message.textContent="";
    try {
      const info=await post("channel-task",{action});
      if (info.credited) recordTrainingCredit({ton:info.credited,label:"Бонус за подписку на канал"});
      if (info.claimed) {
        done=true;
        card.dataset.done="";
        actions.hidden=true;
        card.querySelector("h2").textContent="Подписка подтверждена";
        card.querySelector("p").textContent="Бонус за этот канал начисляется один раз на аккаунт Telegram.";
        message.textContent="✓ Награда получена · +"+info.reward+" TON";
        try { await refreshWallet(); }
        catch { message.textContent+=". Баланс обновится при подключении."; }
      } else {
        link.href=info.url;
        if (info.error==="not_subscribed") message.textContent="Подписка пока не найдена. Вступите в канал и проверьте ещё раз.";
        else if (info.error) message.textContent="Telegram не подтвердил подписку. Попробуйте позже.";
      }
    } catch {
      message.textContent="Не удалось проверить подписку. Попробуйте ещё раз.";
    } finally {
      busy=false; button.disabled=false; button.textContent=link.hasAttribute("href")?"Проверить":"Повторить";
    }
  }
  link.onclick=e=>{
    if (!link.hasAttribute("href") || !tg.openTelegramLink) return;
    e.preventDefault();tg.openTelegramLink(link.href);
  };
  button.onclick=()=>update(link.hasAttribute("href")?"check":"status");
  const resume=()=>{if(!document.hidden) update("status")};
  document.addEventListener("visibilitychange",resume);
  const off=ctx.store.on("balance",resume);
  update("status");
  return ()=>{closed=true;off();document.removeEventListener("visibilitychange",resume)};
}

export function onCurrency() {} // The promotion has a fixed TON denomination.
