var m=Object.defineProperty;var a=(t,e)=>m(t,"name",{value:e,configurable:!0});import{html as l,render as v,icon as u}from"../ui.js";import*as o from"../format.js";const b="https://t.me/rubuptiktok_bot",g="https://t.me/rubuptiktok",_=new URL("../../img/tasks/telegram-official.svg",import.meta.url).href,i=new URL("../../img/partners/tiktok.svg",import.meta.url).href,n=new URL("../../css/pages/ttvideo.css?h=5f8e29dfe2",import.meta.url).href,s="\u00a0",k=a(t=>new Intl.NumberFormat("ru-RU",{maximumFractionDigits:2}).format(t).replace(/\s/g,s),"num"),c=a(t=>o.niceRub(t*(o.getRates().USDT||82),{down:!0}),"usd"),p=[["Контент о ТГ подарках",[1,90,700],6e3],["Переписки о ТГ подарках",[1,90,700],6e3],["Контент о ТГ подарках, сделанный нейросетями (ИИ)",[0.4,30,200],6e3],["CS контент",[1,90,700],1e4],["Dota 2 контент",[0.6,50,500],1e4],["Контент со стримерами (любыми, даже не игровыми)",[0.3,25,225],1e4],["Креативы и другой контент (даже если вставлен баннер)",[0.1,8,80],1e4],["Креативы о RubUP",[0.45,45,450],6e3],["Геймплей игры в RubUP и длинные ролики на YouTube о RubUP",[3.5,250,2000],6e3]],$=Math.max(...p.map(([,t])=>t[2])),f=["Снимите ролик на любую тему, от 10 секунд","Вставьте в середину баннер RubUP со звуком","Выложите ролик в TikTok или YouTube Shorts",`Наберите от 6${s}000 просмотров (CS, Dota 2, стримеры, креативы и другой контент от 10${s}000)`,"Запишите экран телефона: статистика видео со всех разделов, включая географию по странам","Подайте заявку в @rubuptiktok_bot"],T=["Баннер со звуком, не меньше 25% экрана, не в углу","Видео длиннее минуты: баннер на каждую минуту","Заявка в течение 7 дней после публикации","Нужна запись экрана с телефона со всей статистикой, скриншотов мало","Без рекламы TikTok и без упоминания других проектов","За одно видео одна заявка"];function w(){if(document.querySelector(`link[data-ttv-css="${n}"]`))return;const t=document.createElement("link");t.rel="stylesheet",t.href=n,t.dataset.ttvCss=n,document.head.appendChild(t)}a(w,"ensureCss");export function renderTiktokTask(t){w(),v(t,l`<div class="tk tk--partner is-pc2 nr3-page ttv-page" data-rp-explicit="1">
    <section class="ttv-hero" aria-labelledby="ttv-title">
      <img class="ttv-hero__logo" src="${i}" width="72" height="72" alt="" decoding="async" draggable="false">
      <h1 class="ttv-hero__t" id="ttv-title">Ролики в TikTok и Shorts</h1>
      <p class="ttv-hero__sum"><b>${c($)}</b> <span>за 1${s}000${s}000 просмотров</span></p>
    </section>
    <a class="ttv-channel" href="${g}" target="_blank" rel="noopener noreferrer">
      <span class="ttv-channel__mark"><img src="${i}" width="30" height="30" alt="" decoding="async" draggable="false"></span>
      <span class="ttv-channel__t"><b>Баннеры и примеры роликов</b><small>Начните с канала: там баннеры и все правила</small></span>
      <span class="ttv-channel__go" aria-hidden="true">${u("chevron-right",{size:20})}</span>
    </a>
    <section class="ttv-box" aria-labelledby="ttv-rates">
      <h2 class="ttv-h" id="ttv-rates">Сколько платим</h2>
      <div class="ttv-rates" role="table" aria-label="Выплата по тематикам">
        <div class="ttv-rates__head" role="row"><span role="columnheader">Просмотров</span><span role="columnheader">1${s}000</span><span role="columnheader">100${s}000</span><span role="columnheader">1${s}млн</span></div>
        ${p.map(([e,r,h])=>l`<div class="ttv-rates__row" role="row"><span class="ttv-rates__name" role="rowheader">${e}<small class="ttv-rates__min"> · заявка от ${k(h)}</small></span>${r.map(d=>l`<b role="cell">${c(d)}</b>`)}</div>`)}
      </div>
      <p class="ttv-note">YouTube Shorts: половина ставки. Выплата на баланс RubUP. Приглашайте друзей и получайте 5% от их выплат</p>
    </section>
    <section class="ttv-box" aria-labelledby="ttv-how">
      <h2 class="ttv-h" id="ttv-how">Как получить выплату</h2>
      <ol class="ttv-steps list-reset">${f.map((e,r)=>l`<li><b>${r+1}</b><span>${e}</span></li>`)}</ol>
    </section>
    <section class="ttv-box" aria-labelledby="ttv-rules">
      <h2 class="ttv-h" id="ttv-rules">Правила</h2>
      <ul class="ttv-rules list-reset">${T.map(e=>l`<li>${e}</li>`)}</ul>
    </section>
    <section class="ttv-final" aria-label="Заявка на выплату">
      <p class="ttv-final__t">Сняли ролик, набрали просмотры и записали статистику? Подавайте заявку</p>
      <a class="ttv-tg" href="${b}" target="_blank" rel="noopener noreferrer">
        <img src="${_}" width="26" height="26" alt="" decoding="async" draggable="false"><span>Подать заявку</span>
      </a>
    </section>
  </div>`)}a(renderTiktokTask,"renderTiktokTask");
