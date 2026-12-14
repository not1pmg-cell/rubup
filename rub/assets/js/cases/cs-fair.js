var y=Object.defineProperty;var i=(e,r)=>y(e,"name",{value:r,configurable:!0});import*as m from"../api.js";import*as u from"../ui.js";import*as c from"./fair.js";import{openDlg as v,dlgHead as h,shortHash as b}from"./view.js";const{html:n,raw:$,icon:o}=u,f=i((e,r)=>n`<button type="button" class="fr-copy" data-copy="${e}" aria-label="${`Скопировать: ${r}`}" title="Скопировать">${o("copy",{size:16})}</button>`,"copyBtn"),d=i((e,r,a="")=>n`<div class="fr-row"><span class="fr-row__k">${e}</span><span class="fr-row__v">${r}</span>${a}</div>`,"row"),p=i((e,r="")=>n`<span class="${`fr-mono ${r}`}">${e}</span>`,"mono"),w=i((e,r)=>{const a=Math.abs(e)%100,s=a%10;return r[a>10&&a<20?2:s>1&&s<5?1:s===1?0:2]},"plural");function _(e){const r=e.fair||{},a=e.revealed;return n`${h("Честная игра")}
    <p class="fq-lead">Скин считается по сидам «Апгрейда»: каждое открытие CS-кейса берет следующий номер игры той же пары сидов.</p>
    ${e.err&&!e.fair?n`<p class="fq-note">${e.err}</p>`:""}
    ${e.fair?n`<div class="fr-block">
      ${d("Хеш сида сервера",p(b(r.commit)),f(r.commit,"хеш сида сервера"))}
      ${d("Ваш сид",p(r.client_seed),f(r.client_seed,"ваш сид"))}
      ${d("Игр на этой паре",n`${Number(r.nonce)||0}`)}
      ${r.next_commit?d("Хеш следующего сида",p(b(r.next_commit)),f(r.next_commit,"хеш следующего сида сервера")):""}
    </div>`:n`<p class="fq-note">Загружаем сиды…</p>`}
    ${a?n`<div class="fr-note fr-note--ok">${o("check",{size:18})}<div><b>Прошлый сид сервера раскрыт</b>
      <span class="fr-mono fr-wrap">${a.seed}</span>${f(a.seed,"раскрытый сид сервера")}
      <p>${a.spins?`Им проверяются ${a.spins} ${w(a.spins,["игра","игры","игр"])}: «История» → открытие → «Проверить».`:"На прошлой паре игр не было."}</p></div></div>`:""}
    <p class="fq-more__p">Смена сидов раскроет сид сервера прошедших игр и начнет новую серию. Уже выпавшие скины не изменятся. Сиды общие с «Апгрейдом».</p>
    <form class="fr-form" data-csfair-form novalidate>
      <label class="fr-field"><span class="fr-field__label">Новый ваш сид</span>
        <span class="fr-field__row"><input class="input" name="client" value="${e.draft}" maxlength="64" autocomplete="off" spellcheck="false" aria-describedby="csfair-hint">
        <button type="button" class="btn btn--secondary" data-csfair="random" aria-label="Случайный сид" title="Случайный">${o("dice",{size:18})}</button></span>
        <span class="${`fr-field__hint${e.err&&e.fair?" is-err":""}`}" id="csfair-hint">${e.err&&e.fair?e.err:"10–64 символа: латиница, цифры, знаки."}</span></label>
      <div class="fr-actions">
        <button type="submit" class="btn btn--secondary btn--lg fr-actions__main" ${e.busy||!e.fair?$("disabled"):""}${e.busy?$(' aria-busy="true"'):""}>${o("refresh",{size:18})}${e.busy?"Раскрываем…":"Сменить сиды"}</button>
      </div>
    </form>
    <div class="fq-technical">
      <p class="fq-more__p">Билет: первые 13 hex от HMAC-SHA256 (ключ: сид сервера, сообщение: «ваш сид:номер игры»), деленные на 2^52 и умноженные на 1 000 000. Скин: строка таблицы кейса, в диапазон которой попал билет. Шансы строк видны в «Что может выпасть».</p>
    </div>`}i(_,"body");export function openCsFair(){const e={fair:null,revealed:null,draft:c.newClientSeed(),err:"",busy:!1,repeatUntil:0},r=v({cls:"cs-dlg--fair cs-dlg--case-fair",label:"Честная игра",content:_(e)}),a=i(()=>{r.el.isConnected&&r.set(_(e))},"redraw");return r.el.addEventListener("click",s=>{const l=s.target.closest("[data-copy]");if(l){u.copyText(l.dataset.copy,"Скопировано");return}e.busy||s.target.closest('[data-csfair="random"]')&&(e.draft=c.newClientSeed(),e.err="",a())}),r.el.addEventListener("submit",async s=>{if(s.preventDefault(),e.busy||!e.fair||performance.now()<e.repeatUntil)return;const l=c.cleanClientSeed(r.el.querySelector('[name="client"]')?.value);if(!c.CLIENT_SEED_RE.test(l)){e.draft=l,e.err="Нужно от 10 до 64 символов: латиница, цифры, знаки, без пробелов",a();return}e.draft=l,e.busy=!0,a();try{const t=await m.request("POST","/up/seed",{client_seed:l});e.revealed=t?.revealed_seed?{seed:t.revealed_seed,spins:Number(t.spins)||0}:null,e.fair={commit:t?.commit,client_seed:t?.client_seed,nonce:t?.nonce,next_commit:t?.next_commit},e.draft=c.newClientSeed(),e.err=""}catch(t){e.err=t?.message||"Не удалось сменить сиды, попробуйте еще раз"}finally{e.busy=!1,e.repeatUntil=performance.now()+400,a()}}),m.request("GET","/up/fair").then(s=>{e.fair=s||null,s||(e.err="Сиды сейчас недоступны, попробуйте позже"),a()}).catch(()=>{e.err="Сиды сейчас недоступны, попробуйте позже",a()}),r}i(openCsFair,"openCsFair");
