var i=Object.defineProperty;var s=(t,a)=>i(t,"name",{value:a,configurable:!0});import{html as c,render as p}from"../ui.js";import{taskOfferBody as m}from"./_partner-restore.js";import*as d from"./tasks-fx.js";const u="https://t.me/rubupcomment_bot",b=new URL("../../img/tasks/telegram-official.svg",import.meta.url).href,r=new URL("../../css/pages/ttcomments.css?h=ba98dab99d",import.meta.url).href,e=" ",f=[["10","14"],["100","105"],[`1${e}000`,`1${e}050`]];function o(){if(document.querySelector(`link[data-ttc-css="${r}"]`))return;const t=document.createElement("link");t.rel="stylesheet",t.href=r,t.dataset.ttcCss=r,document.head.appendChild(t)}s(o,"ensureCss");const h=new URL("../../img/tasks/ttc-icon-256.webp?v=tt1007",import.meta.url).href,l=s((t=48)=>c`<span class="ttc-mark"><img src="${h}" width="${t}" height="${t}" alt="" decoding="async" draggable="false"></span>`,"mark");export function commentsTaskHtml(){return o(),c`<section class="tk-offer nr3-offer" data-partner="ttcomments">
    <a class="tk-offer__cover" href="#/tasks?task=ttcomments">${m({title:"Напиши коммент",mark:l(),amount:`1${e}000${e}₽ в${e}день`})}</a>
  </section>`}s(commentsTaskHtml,"commentsTaskHtml");export function renderCommentsTask(t){o(),p(t,c`<div class="tk tk--partner is-pc2 nr3-page ttc-page" data-rp-explicit="1">
    <section class="ttc-hero" aria-labelledby="ttc-title">
      <span class="ttc-hero__mark">${l(64)}</span>
      <h1 class="ttc-hero__t" id="ttc-title">Напиши коммент</h1>
      <p class="ttc-hero__sum"><span>до</span> <b data-ttc-sum>1${e}000${e}₽</b> <span>в день</span></p>
      <p class="ttc-hero__lead">За комментарии с @RubUP под видео в TikTok про Telegram, подарки и NFT</p>
    </section>
    <section class="ttc-price" aria-label="Сколько платим">
      ${f.map(([a,n])=>c`<div class="ttc-price__row"><span>${a} комментариев</span><b>${n}${e}₽</b></div>`)}
      <p class="ttc-price__note">Выплата от 10 комментариев на баланс RubUP</p>
    </section>
    <ol class="ttc-steps list-reset">
      <li><b>1</b><span>Привяжите свой TikTok в @rubupcomment_bot</span></li>
      <li><b>2</b><span>Пишите комментарии с @RubUP под видео про Telegram и подарки</span></li>
      <li><b>3</b><span>Присылайте в бот скриншоты и ссылки на комментарии</span></li>
      <li><b>4</b><span>После проверки выплата приходит на баланс RubUP</span></li>
    </ol>
    <a class="ttc-tg" href="${u}" target="_blank" rel="noopener noreferrer" data-ttc-open>
      <img src="${b}" width="26" height="26" alt="" decoding="async" draggable="false"><span>Отправить отчет</span>
    </a>
  </div>`),mountCommentsTask(t)}s(renderCommentsTask,"renderCommentsTask");export function mountCommentsTask(t){const a=t.querySelector("[data-ttc-sum]");return a?d.countUp(a,0,1e3,{dur:1100,delay:120,fmt:s(n=>new Intl.NumberFormat("ru-RU").format(n).replace(/\s/g,e)+e+"₽","fmt"),lock:"center"}):()=>{}}s(mountCommentsTask,"mountCommentsTask");
