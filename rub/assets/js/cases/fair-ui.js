var F=Object.defineProperty;var i=(e,s)=>F(e,"name",{value:s,configurable:!0});import*as w from"../ui.js";import*as y from"./engine.js";import*as $ from"./fair.js";import{openDlg as E,dlgHead as H,gift as S,money as U,pct as g,digits as b,shortHash as k,phonePrizeNames as L,prizeDisplayName as D}from"./view.js";import*as C from"./server-fair.js";const z=i(e=>L()?D(e):e.name,"fairGiftName"),o=C.ON?C:y,{html:r,raw:_,icon:p,esc:M}=w,m=i((e,s)=>r`<button type="button" class="fr-copy" data-copy="${e}" aria-label="${`Скопировать: ${s}`}" title="Скопировать">${p("copy",{size:16})}</button>`,"copyBtn"),u=i((e,s,a="")=>r`<div class="fr-row"><span class="fr-row__k">${e}</span><span class="fr-row__v">${s}</span>${a}</div>`,"row"),N=i((e,s)=>{const a=Math.abs(e)%100,t=a%10;return s[a>10&&a<20?2:t>1&&t<5?1:t===1?0:2]},"plural"),h=i((e,s="")=>r`<span class="${`fr-mono ${s}`}">${e}</span>`,"mono"),v=i(e=>r`<span class="${e?"fq-ok":"fq-bad"}" aria-hidden="true">${p(e?"check":"close",{size:13})}</span>`,"okIco");function x(e){e.addEventListener("click",s=>{const a=s.target.closest("[data-copy]");a&&w.copyText(a.dataset.copy,"Скопировано")})}i(x,"bindCopy");function O(e,s){const a=y.caseById(e.case),t=S(e.key),l=(e.to-e.from+1)/$.TICKETS,n=!s.seed,f=o.isCurrentPair(e),c=s.check;return r`${H("Проверка раунда")}
    <p class="fq-lead">Пересчитаем результат раунда в вашем браузере и сравним выпавший подарок.</p>
    <div class="fq-res">
      <span class="${`fq-res__img rar-spot is-r${y.tierOf(e.rub)}`}"><img src="${t.img.sm}" alt="" width="56" height="56" decoding="async"></span>
      <span class="fq-res__t"><b>${z(t)}</b><span>${U(e.rub)} · <a class="fr-link" href="${`#/cases/${e.case}`}" data-dlg-close>${a?.name||e.case_name}</a></span></span>
    </div>
    ${c?T(e,c,l):n?r`<p class="fq-note" role="status">${f?"Проверка раскроет код сервера и начнёт новую серию. Выпавшие подарки не изменятся.":"Код этого раунда недоступен на этом устройстве. Смена текущих сидов его не восстановит."}</p>`:r`<p class="fq-note">Код сервера раскрыт. Сравним его хеш, билет и подарок.</p>`}
    ${s.err?r`<p class="fq-error" role="alert">${s.err}</p>`:""}
    <div class="fr-actions">
      <button type="button" class="btn btn--primary btn--lg fr-actions__main" data-fr="check" ${s.busy?_('disabled aria-busy="true"'):""}>${p("shield",{size:18})}${s.busy?"Проверяем…":"Проверить"}</button>
    </div>
    <details class="fq-more"${s.open?_(" open"):""}><summary>${p("chevron-down",{size:16})}Подробнее</summary>
      <p class="fq-more__p">Раунд №${b(e.n)} · билет ${b(e.ticket)}. Технические данные для независимой проверки.</p>
      ${c?B(e,c,l):""}
      ${n&&f?r`<div class="fq-reveal">
        <p class="fq-more__p">Смена сидов раскроет код прошедших игр. Следующие игры пойдут с новым кодом; уже выпавшие подарки не изменятся.</p>
        <button type="button" class="btn btn--secondary" data-fr="reveal" ${s.busy?_("disabled"):""}>Раскрыть код и начать новую серию</button>
      </div>`:""}
      <div class="fr-block">
        ${u("Хеш сида сервера (до игры)",h(k(e.hash)),m(e.hash,"хеш сида сервера"))}
        ${u("Сид сервера",s.seed?h(k(s.seed)):r`<span class="fr-dim">скрыт до смены сидов</span>`,s.seed?m(s.seed,"сид сервера"):"")}
        ${u("Ваш сид · номер игры (нонс)",r`${h(e.client)} <span class="fr-dim">· ${e.nonce}</span>`,m(`${e.client}:${e.nonce}`,"сообщение для HMAC"))}
        ${u("Билеты приза",r`${h(`${b(e.from)} – ${b(e.to)}`)} <span class="fr-dim">· шанс ${g(l)}</span>`)}
        ${u("Таблица шансов",r`№${e.table} <span class="fr-dim" title="${`sha256 ${e.table_hash}`}">· ${k(e.table_hash,8,4)}</span>`)}
      </div>
      ${c?r`<div class="fr-block fq-calc">
        ${u("HMAC-SHA256 (сид сервера, «ваш сид:нонс»)",r`<span class="fr-mono fr-wrap"><mark>${c.hmac.slice(0,$.HEX_TAKE)}</mark>${c.hmac.slice($.HEX_TAKE)}</span>`)}
        ${u("Первые 13 hex → билет",r`<span class="fr-mono fr-wrap">${b(c.int52)} / 2^52 × 1 000 000 = <b>${b(c.ticket)}</b></span>`)}
      </div>`:""}
      <p class="fr-formula"><span>${$.FORMULA}</span></p>
    </details>`}i(O,"gameBody");function T(e,s,a){const t=S(e.key),l=s.partial?"Билет совпал":s.ok?"Результат совпал":"Результат не совпал",n=s.partial?"Старая таблица недоступна. Подарок и его цену подтвердить нельзя.":s.ok?"Пересчитали в браузере — результат тот же.":"Пересчёт в браузере дал другой результат.";return r`<div class="${`fq-verdict${s.ok||s.partial?"":" is-bad"}`}" role="${s.ok||s.partial?"status":"alert"}" aria-atomic="true">
      <span class="fq-verdict__ico" aria-hidden="true">${p(s.partial?"info":s.ok?"shield":"warning",{size:26})}</span>
      <span class="fq-verdict__t"><b>${l}</b><span>${n}</span></span>
    </div>`}i(T,"verdictHtml");function B(e,s,a){const t=S(e.key);return r`<ul class="fq-checks">
      <li>${v(s.hashOk)}${s.hashOk?"Код сервера совпал с хешем, показанным до игры":"Код сервера не совпал с хешем, показанным до игры"}</li>
      <li>${v(s.ticketOk)}${s.ticketOk?"Билет совпал:":"Билет не совпал: рассчитан"} ${b(s.ticket)} из ${b(1e6)}</li>
      ${s.partial?r`<li>${p("info",{size:13})}Для проверки подарка нужна исходная таблица шансов</li>`:r`<li>${v(s.itemOk)}${s.itemOk?"Подарок, цена и диапазон совпали:":"Подарок, цена или диапазон не подтверждены:"} «${z(t)}» · ${g(a)}</li>
          <li>${v(s.priceOk)}${s.priceOk?"Цена кейса совпала с таблицей":"Цена кейса не подтверждена таблицей"}</li>`}
    </ul>`}i(B,"checksHtml");export function openGame(e,{onRotate:s}={}){const a=typeof e=="object"?e:o.gameByNo(e);if(!a)return w.toast("Раунд не найден. История есть только на устройстве, где играли",{type:"error"}),null;const t={seed:o.seedFor(a),check:null,busy:!1,open:!1,err:"",repeatUntil:0},l=E({cls:"cs-dlg--fair cs-dlg--case-fair",label:`Проверка раунда ${a.n}`,content:O(a,t),initial:['[data-fr="check"]']});x(l.el);const n=i(()=>{t.open=!!l.el.querySelector(".fq-more")?.open,l.el.isConnected&&l.set(O(a,t))},"redraw");return l.el.addEventListener("click",async f=>{if(performance.now()<t.repeatUntil&&f.target.closest(".fq-more > summary")){f.preventDefault();return}const c=f.target.closest("[data-fr]");if(!c||t.busy||performance.now()<t.repeatUntil)return;const d=c.dataset.fr;if(!(d!=="check"&&d!=="reveal")&&(t.seed=o.seedFor(a),!(d==="reveal"&&!o.isCurrentPair(a)))){t.busy=!0,t.err="",t.check=null,n();try{!t.seed&&o.isCurrentPair(a)&&(await o.rotate(),t.seed=o.seedFor(a),s?.()),t.check=await o.verify(a,t.seed),t.check||(t.err="Код этого раунда недоступен. Проверка не выполнена.")}catch(q){t.err=q.message||"Не удалось выполнить действие. Попробуйте ещё раз."}finally{t.busy=!1,t.repeatUntil=performance.now()+400,l.el.isConnected&&(n(),l.el.querySelector('[data-fr="check"]')?.focus({preventScroll:!0}))}}}),l}i(openGame,"openGame");function A(e){const s=o.fairState(),a=e.revealed,t=o.games()[0];return r`${H("Честная игра")}
    <p class="fq-lead">Проверка пересчитает выпавший подарок по данным вашего раунда — прямо в браузере.</p>
    <p class="fq-note">${t?`Последний сохранённый раунд — №${b(t.n)}. Проверим код, билет и подарок.`:"Здесь пока нет раундов. Откройте кейс — его результат можно будет проверить."}</p>
    ${t?r`<div class="fr-actions"><button type="button" class="btn btn--primary btn--lg fr-actions__main" data-fr="latest">${p("shield",{size:18})}Проверить раунд</button></div>`:""}
    <details class="fq-more"${e.open?_(" open"):""}><summary>${p("chevron-down",{size:16})}Подробнее</summary>
    <p class="fq-more__p">Сид — код, из которого рассчитывается результат. До смены сидов код сервера скрыт; доступен только его хеш.</p>
    <div class="fr-block">
      ${u("Хеш сида сервера",h(k(s.hash)),m(s.hash,"хеш сида сервера"))}
      ${u("Ваш сид",h(s.client),m(s.client,"ваш сид"))}
      ${u("Игр на этой паре",r`${s.nonce}`)}
    </div>
    ${a?r`<div class="fr-note fr-note--ok">${p("check",{size:18})}<div><b>Прошлый сид сервера раскрыт</b>
      <span class="fr-mono fr-wrap">${a.seed}</span>${m(a.seed,"раскрытый сид сервера")}
      <p>${a.nonce?`Им проверяются ${a.nonce} ${N(a.nonce,["игра","игры","игр"])} — кнопка «Проверить» у каждой игры.`:"На прошлой паре игр не было."}</p></div></div>`:""}
    <p class="fq-more__p">Смена сидов раскроет код прошедших игр и начнёт новую серию. Уже выпавшие подарки не изменятся.</p>
    <form class="fr-form" data-fr-form novalidate>
      <label class="fr-field"><span class="fr-field__label">Новый ваш сид</span>
        <span class="fr-field__row"><input class="input" name="client" value="${e.draft}" maxlength="64" autocomplete="off" spellcheck="false" aria-describedby="fr-client-hint">
        <button type="button" class="btn btn--secondary" data-fr="random" aria-label="Случайный сид" title="Случайный">${p("dice",{size:18})}</button></span>
        <span class="${`fr-field__hint${e.err?" is-err":""}`}" id="fr-client-hint">${e.err||"10–64 символа: латиница, цифры, знаки."}</span></label>
      <div class="fr-actions">
        <button type="submit" class="btn btn--secondary btn--lg fr-actions__main" ${e.busy?_('disabled aria-busy="true"'):""}>${p("refresh",{size:18})}${e.busy?"Раскрываем…":"Раскрыть код и начать новую серию"}</button>
      </div>
    </form>
    <div class="fq-technical">
      <p class="fq-more__p">Билет = первые 13 hex от HMAC-SHA256 (ключ — сид сервера, сообщение — «ваш сид:номер игры»), делённые на 2^52 и умноженные на 1 000 000. Приз — строка таблицы шансов кейса, в чей диапазон попал билет.</p>
      ${o===y||s.nextHash?u("Хеш следующего сида сервера",h(k(s.nextHash)),m(s.nextHash,"хеш следующего сида сервера")):""}
      <p class="fr-formula"><span>${$.FORMULA}</span></p>
    </div></details>`}i(A,"seedsBody");export function openSeeds({onRotate:e,fresh:s=!1,canOpen:a=i(()=>!0,"canOpen")}={}){if(!a())return null;if(o!==y&&!s)return C.whenFresh(()=>openSeeds({onRotate:e,fresh:!0,canOpen:a}),{canOpen:a});const t={draft:$.newClientSeed(),err:"",revealed:null,busy:!1,repeatUntil:0,open:!1};let l=null;const n=E({cls:"cs-dlg--fair cs-dlg--case-fair",label:"Честная игра",content:A(t),initial:['[data-fr="latest"]']});x(n.el);const f=i(()=>{t.open=!!n.el.querySelector(".fq-more")?.open,n.el.isConnected&&n.set(A(t))},"redraw");return n.el.addEventListener("click",c=>{if(c.target.closest('[data-fr="latest"]')){if(t.busy||l?.el.open)return;t.draft=n.el.querySelector('[name="client"]')?.value??t.draft;const d=o.games()[0];d?(l=openGame(d,{onRotate:e}),l.el.addEventListener("close",()=>{n.el.isConnected&&(f(),n.el.querySelector('[data-fr="latest"]')?.focus({preventScroll:!0}))},{once:!0})):f();return}t.busy||c.target.closest('[data-fr="random"]')&&(t.draft=$.newClientSeed(),t.err="",f())}),n.el.addEventListener("submit",async c=>{if(c.preventDefault(),t.busy||performance.now()<t.repeatUntil)return;const d=$.cleanClientSeed(n.el.querySelector('[name="client"]')?.value);if(!$.CLIENT_SEED_RE.test(d)){t.draft=d,t.err="Нужно от 10 до 64 символов: латиница, цифры, знаки, без пробелов",f();return}t.draft=d,t.busy=!0,f();try{t.revealed=await o.rotate(d),t.draft=$.newClientSeed(),t.err="",e?.()}catch(q){t.err=q.message}finally{t.busy=!1,t.repeatUntil=performance.now()+400,n.el.isConnected&&f()}}),n}i(openSeeds,"openSeeds");export const escHtml=M;
