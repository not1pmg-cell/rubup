var ae=Object.defineProperty;var n=(e,t)=>ae(e,"name",{value:t,configurable:!0});import{html as l,raw as P,esc as A,render as oe,qs as D,qsa as F}from"../ui-core.js";import{icon as x}from"../icons.js";import*as H from"../store.js";import{onlineActive as re,onlineLabel as ne}from"../online.js";const ie=typeof document<"u"&&document.documentElement.classList.contains("rb-site"),pe=typeof matchMedia=="function"?matchMedia("(min-width: 1024px)"):null,le=n(()=>ie&&!!pe?.matches,"pcSite"),b="assets/img/",V=b+"covers/",ce={manor:{src:V+"manor-bg.webp",pos:"50% 45%"},cow:{src:b+"games/cow-mascot.webp",fit:"contain",pos:"50% 60%",scene:"road"},reys:{src:b+"reys-poster.webp",pos:"24% 58%"},rocket:{src:b+"games/rocket-scene.svg",pos:"78% 30%"},roulette:{src:b+"games/roulette-scene.svg",pos:"50% 38%"},upgrade:{src:b+"games/upgrade-scene.svg",pos:"50% 50%"},arena:{src:b+"games/arena-scene.svg",pos:"50% 50%"},mines:{src:b+"games/mines-scene.svg",pos:"0% 70%"},jumper:{src:b+"games/jumper-scene.svg",pos:"42% 40%"},plinko:{src:b+"games/plinko-scene.svg",pos:"50% 45%"},merge:{src:b+"games/merge-poster.webp",pos:"50% 34%"},scratch:{src:b+"cards/scratch.svg",pos:"50% 50%",fit:"contain"},blackjack:{src:b+"blackjack-poster.webp",pos:"50% 36%"}},de={manor:"особняк дом замок двери дверь монстры монстр призрак привидения хэллоуин хеллоуин halloween manor mansion тыква подарки краш",cow:"коровка корова дорога полосы люки перейди cow road chicken курица",reys:"рейс самолет самолётик полет полёт авиа aviamasters краш crash plane",rocket:"ракетка ракета краш crash rocket aviator авиатор",roulette:"рулетка кейсы кейс подарки nft case roulette",upgrade:"апгрейд улучшить колесо шанс подарки upgrade upgrader",arena:"арена pvp пвп банк джекпот jackpot игроки",mines:"мины бомбы клетки поле mines сапер сапёр",jumper:"прыгун прыжки блоки высота краш jump jumper",plinko:"плинко шарик шарики лотереи plinko",merge:"гифт мердж слияние подарки gift merge",scratch:"скретч лотерея лотерейка билет стереть лотереи scratch",blackjack:"блэкджек блекджек карты 21 очко blackjack"},W=[{q:"краш",label:"Краш",ic:"rocket"},{q:"подарки",label:"Подарки",ic:"gift"},{q:"карты",label:"Карты",ic:"cards"},{q:"лотереи",label:"Лотереи",ic:"ticket"},{q:"pvp",label:"PvP",ic:"swords"}],k=n(e=>String(e||"").toLowerCase().replace(/ё/g,"е").trim(),"norm"),ge="qwertyuiop[]asdfghjkl;'zxcvbnm,.`",fe="йцукенгшщзхъфывапролджэячсмитьбюё",ue=n(e=>[...e].map(t=>{const s=ge.indexOf(t);return s>=0?fe[s]:t}).join(""),"layoutFix");function xe(e,t){if(!t)return 1;const s=k(e.name),c=k(`${e.tag} ${de[e.id]||""} ${e.id}`).split(/[\s·,]+/);let r=0;return s.startsWith(t)?r=100:s.split(/\s+/).some(g=>g.startsWith(t))?r=90:s.includes(t)&&(r=80),r<60&&c.some(g=>g.startsWith(t))&&(r=60),r<30&&c.some(g=>g.includes(t))&&(r=30),r}n(xe,"score");function me(e,t){const s=k(t),c=n(i=>e.map((p,w)=>({g:p,i:w,s:xe(p,i)})).filter(p=>p.s>0).sort((p,w)=>w.s-p.s||p.i-w.i).map(p=>p.g),"run");let r=c(s),g=null;if(!r.length&&/[a-z\[\];',.`]/.test(s)){const i=ue(s);i!==s&&(r=c(i),r.length&&(g=i))}return{list:r,q:g||s,fixed:g}}n(me,"search");function X(e,t){if(!t)return A(e);const s=k(e).indexOf(t);return s<0?A(e):A(e.slice(0,s))+"<mark>"+A(e.slice(s,s+t.length))+"</mark>"+A(e.slice(s+t.length))}n(X,"mark");function he(e,t){const s=e.cover;return s&&typeof s=="object"?t==="pop"?s.full||s.thumb:s.thumb||s.full:typeof s=="string"&&s?s:`${V}${e.id}${t==="pop"?"":"-thumb"}.webp`}n(he,"coverSrc");const be=n(e=>ce[e.id]||{src:e.photo||e.poster||"",pos:"50% 50%"},"tempOf");function Y(e,t,s){return l`<span class="${`gs-th ${t||""} is-cover`}" style="--gc:${e.color||"#18203A"}" data-cover="${e.id}" aria-hidden="true"><img src="${he(e,s)}" alt="" decoding="async" draggable="false"></span>`}n(Y,"thumb");function ve(e){const t=e.target;if(!(t instanceof HTMLImageElement)||t.dataset.fallback)return;const s=t.closest(".gs-th");if(!s)return;const c=(L?.games||[]).find(g=>g.id===s.dataset.cover)||{id:s.dataset.cover},r=be(c);t.dataset.fallback="1",s.classList.remove("is-cover"),r.scene&&s.classList.add(`gs-th--${r.scene}`),t.style.objectFit=r.fit||"cover",t.style.objectPosition=r.pos||"50% 50%",t.src=r.src}n(ve,"onThumbError");const R=n(e=>e.badge==="pvp"?"PvP":e.badge==="nft"?"NFT":e.rtp?`RTP ${e.rtp} %`:"","rtp"),J=n(e=>re()?l`<span class="gs-on" data-online-game="${e.id}"${e.online>0?"":P(' hidden style="display:none"')}><i aria-hidden="true"></i><span data-online-number>${e.online>0?ne(e.online):""}</span></span>`:e.online?l`<span class="gs-on"><i aria-hidden="true"></i>${e.online}</span>`:"","online"),_e=n((e,t)=>l`<a class="gs-pop gs-item" id="gs-opt-${t}" role="option" aria-selected="false" href="#/game/${e.id}" data-i="${t}" style="--gc:${e.color||"#18203A"}">
  ${Y(e,"gs-th--pop","pop")}
  <span class="gs-pop__shade" aria-hidden="true"></span>
  ${R(e)?l`<span class="gs-pop__rtp">${R(e)}</span>`:""}
  <span class="gs-pop__body"><span class="gs-pop__name">${e.name}</span><span class="gs-pop__meta">${J(e)}<span>${e.tag}</span></span></span>
</a>`,"popCard"),Z=n((e,t,s)=>l`<a class="gs-row gs-item" id="gs-opt-${t}" role="option" aria-selected="false" href="#/game/${e.id}" data-i="${t}">
  ${Y(e,"gs-th--row","row")}
  <span class="gs-row__txt"><span class="gs-row__name">${P(X(e.name,s))}</span><span class="gs-row__tag">${e.tag}</span></span>
  <span class="gs-row__end">${R(e)?l`<span class="gs-row__rtp">${R(e)}</span>`:""}${J(e)}</span>
  <span class="gs-row__go" aria-hidden="true">${x("arrow-right",{size:18,mono:!0})}</span>
</a>`,"row"),I=n((e,t)=>l`<kbd class="gs-kbd"${t?P(` aria-label="${A(t)}"`):""}>${e}</kbd>`,"kbd");let U=null,ee=null;const we=n(()=>ee||=Promise.all([import("../cases/engine.js"),import("../cases/search.js"),import("../cases/view.js")]).then(([e,t,s])=>U={E:e,S:t,V:s},e=>{throw ee=null,e}),"loadCases"),ye=8;function ke(e){if(!U?.E)return[];const{E:t,S:s}=U;let c=[];try{c=s.searchCases(t.casesOfGroup("gifts"),e)}catch{return[]}const r=c.slice(0,ye);return r.total=c.length,r}n(ke,"findCases");const $e=n(({c:e,by:t},s,c)=>{const{V:r}=U;return l`<a class="gs-row gs-row--case gs-item" id="gs-opt-${s}" role="option" aria-selected="false" href="#/cases/${encodeURIComponent(e.id)}" data-i="${s}">
  <span class="gs-th gs-th--row gs-th--case is-cover" style="--gc:#1B2140" aria-hidden="true"><img src="${r.coverUrl(e,"-360")}" alt="" decoding="async" loading="lazy" draggable="false"></span>
  <span class="gs-row__txt"><span class="gs-row__name">${P(X(e.name,c))}</span><span class="gs-row__tag">${t==="gift"?"Подарок внутри кейса":"Кейс"}</span></span>
  <span class="gs-row__end"><span class="gs-row__price num">${r.money(e.price)}</span></span>
  <span class="gs-row__go" aria-hidden="true">${x("arrow-right",{size:18,mono:!0})}</span>
</a>`},"caseRow");let L=null;export function openGameSearch({games:e=H.get().games||[],trigger:t,onClose:s,cases:c=!1}={}){if(L)return L.focus(),L;const r=!!c;r&&we().then(()=>{L&&!N&&j()},()=>{}),Ee();const g=t||document.activeElement,i=document.createElement("dialog");i.className="gs",i.setAttribute("aria-label",r?"Поиск игр и кейсов":"Поиск игр"),i.innerHTML=String(l`<div class="gs__panel">
    <div class="gs__head">
      <label class="gs__field">
        <span class="gs__lens">${x("search",{size:22})}</span>
        <span class="sr-only">Поиск игр</span>
        <input class="gs__input" type="search" placeholder="Найти игру: Коровка, краш, подарки…" autocomplete="off" spellcheck="false" enterkeyhint="go"
          role="combobox" aria-expanded="true" aria-controls="gs-list" aria-autocomplete="list">
        <button type="button" class="gs__clear" data-gs-clear hidden aria-label="Очистить">${x("close",{size:16})}</button>
      </label>
      <button type="button" class="gs__esc" data-gs-close aria-label="Закрыть поиск"><span class="gs__esc-k">Esc</span>${x("close",{size:20,cls:"gs__esc-x"})}</button>
      <button type="button" class="gs__cancel" data-gs-close>Отмена</button>
    </div>
    <div class="gs__chips" role="group" aria-label="Быстрый поиск по жанру">
      ${W.map(a=>l`<button type="button" class="gs-chip" data-gs-q="${a.q}" aria-pressed="false">${x(a.ic,{size:16})}${a.label}</button>`)}
    </div>
    <div class="gs__body" id="gs-list" role="listbox" aria-label="Игры"></div>
    <div class="gs__foot">
      <span class="gs__hint">${I(x("arrow-up",{size:13,mono:!0}),"Стрелка вверх")}${I(x("arrow-down",{size:13,mono:!0}),"Стрелка вниз")}выбрать</span>
      <span class="gs__hint">${I("Enter")}открыть</span>
      <span class="gs__hint">${I("Esc")}закрыть</span>
      <a class="gs__all" href="#/games">Все игры${x("chevron-right",{size:16})}</a>
    </div>
  </div>`),document.body.appendChild(i),document.documentElement.classList.add("is-modal-open");const p=D(".gs__input",i);matchMedia("(max-width: 767px)").matches?p.placeholder="Найти игру или жанр":r&&(p.placeholder="Игра, кейс или подарок: Коровка, коты, NFT…",D(".gs__field .sr-only",i).textContent="Поиск игр и кейсов");const w=D(".gs__body",i),G=D("[data-gs-clear]",i);let f=[],m=-1,N=!1;const te=[...e].sort((a,o)=>(o.online||0)-(a.online||0)).slice(0,4);function j(){const a=p.value,{list:o,q:d,fixed:v}=me(e,a),_=r&&k(a)?ke(a):[];G.hidden=!a,F("[data-gs-q]",i).forEach(u=>u.setAttribute("aria-pressed",String(k(a)===u.dataset.gsQ)));let y=0,C;if(k(a))o.length||_.length?C=l`${o.length?l`<section class="gs-grp" role="group" aria-label="${r?"Игры":"Результаты"}">
          <div class="gs-grp__t" aria-hidden="true">${x(r?"games":"search",{size:16})}${v?l`Показаны игры по запросу «${v}»`:r?"Игры":"Найдено"}<span class="gs-grp__n">${o.length}</span></div>
          <div class="gs-rows">${o.map(u=>Z(u,y++,d))}</div>
        </section>`:""}${_.length?l`<section class="gs-grp" role="group" aria-label="Кейсы">
          <div class="gs-grp__t" aria-hidden="true">${x("case",{size:16})}Кейсы<span class="gs-grp__n">${_.total}</span></div>
          <div class="gs-rows gs-rows--cases">${_.map(u=>$e(u,y++,k(a)))}</div>
          ${_.total>_.length?l`<a class="gs-more gs-item" id="gs-opt-${y}" data-i="${y++}" role="option" aria-selected="false" href="#/cases?q=${encodeURIComponent(a.trim())}">Все кейсы по запросу «${a.trim()}»<span class="gs-grp__n">${_.total}</span>${x("chevron-right",{size:16})}</a>`:""}
        </section>`:""}`:C=l`<div class="gs-empty">
          <span class="gs-empty__ico" aria-hidden="true">${x("search",{size:28})}</span>
          <p class="gs-empty__t">Ничего не нашлось по запросу «${a.trim()}»</p>
          <p class="gs-empty__s">Попробуйте жанр: ${W.slice(0,3).map((u,h)=>l`${h?", ":""}<button type="button" class="gs-link" data-gs-q="${u.q}">${u.label.toLowerCase()}</button>`)} или откройте <a class="gs-link" href="#/games">все игры</a>${r?l` и <a class="gs-link" href="#/cases">все кейсы</a>`:""}.</p>
        </div>`;else{const u=e;C=l`<section class="gs-grp" role="group" aria-label="Популярные">
          <div class="gs-grp__t" aria-hidden="true">${x("flame",{size:16})}Популярные<span class="gs-grp__n">сейчас больше всего игроков</span></div>
          <div class="gs-pops">${te.map(h=>_e(h,y++))}</div>
        </section>
        <section class="gs-grp" role="group" aria-label="Все игры">
          <div class="gs-grp__t" aria-hidden="true">${x("games",{size:16})}Все игры<span class="gs-grp__n">${u.length}</span></div>
          <div class="gs-rows">${u.map(h=>Z(h,y++,""))}</div>
        </section>`}oe(w,C),f=F(".gs-item",w),$(f.length?0:-1,{scroll:!1}),w.scrollTop=0}n(j,"paint");function $(a,{scroll:o=!0}={}){f[m]&&(f[m].classList.remove("is-active"),f[m].setAttribute("aria-selected","false")),m=a;const d=f[m];if(!d){p.removeAttribute("aria-activedescendant");return}d.classList.add("is-active"),d.setAttribute("aria-selected","true"),p.setAttribute("aria-activedescendant",d.id),o&&d.scrollIntoView({block:"nearest"})}n($,"setActive");function O(a){if(!f.length)return;if(m<0){$(0);return}const o=f[m].getBoundingClientRect(),d=o.left+o.width/2,v=o.top+o.height/2;let _=-1,y=1/0;f.forEach((C,u)=>{if(u===m)return;const h=C.getBoundingClientRect(),K=h.left+h.width/2,M=h.top+h.height/2;let T,q;if(a==="down"){if(h.top<o.bottom-4)return;T=M-v,q=Math.abs(K-d)}else if(a==="up"){if(h.bottom>o.top+4)return;T=v-M,q=Math.abs(K-d)}else if(a==="right"){if(Math.abs(M-v)>o.height/2||h.left<o.right-4)return;T=K-d,q=Math.abs(M-v)}else{if(Math.abs(M-v)>o.height/2||h.right>o.left+4)return;T=d-K,q=Math.abs(M-v)}const B=T+q*2.2;B<y&&(y=B,_=u)}),_>=0?$(_):$(a==="down"||a==="right"?Math.min(f.length-1,m+1):Math.max(0,m-1))}n(O,"move");function se(a){const o=a.key;o==="ArrowDown"?(a.preventDefault(),O("down")):o==="ArrowUp"?(a.preventDefault(),O("up")):(o==="ArrowRight"||o==="ArrowLeft")&&!p.value&&f[m]?(a.preventDefault(),O(o==="ArrowRight"?"right":"left")):o==="Enter"?f[m]&&(a.preventDefault(),f[m].click()):o==="Home"&&a.ctrlKey?(a.preventDefault(),$(0)):o==="End"&&a.ctrlKey?(a.preventDefault(),$(f.length-1)):o==="Escape"&&!a.isComposing&&le()&&(a.preventDefault(),z())}n(se,"onKey"),w.addEventListener("error",ve,!0),p.addEventListener("input",j),p.addEventListener("keydown",se),G.addEventListener("click",()=>{p.value="",j(),p.focus()}),w.addEventListener("pointermove",a=>{const o=a.target.closest(".gs-item");if(!o)return;const d=f.indexOf(o);d!==m&&$(d,{scroll:!1})}),i.addEventListener("click",a=>{if(a.target===i||a.target.closest("[data-gs-close]")){z();return}const o=a.target.closest("[data-gs-q]");if(o){p.value=k(p.value)===o.dataset.gsQ?"":o.dataset.gsQ,j(),p.focus();return}a.target.closest("a[href]")&&z({restore:!1})}),i.addEventListener("cancel",a=>{a.preventDefault(),z()});const Q=n(()=>z({restore:!1}),"onHash");window.addEventListener("hashchange",Q);const E=window.visualViewport,S=n(()=>{i.style.setProperty("--gs-vh",`${Math.round(E.height)}px`),i.style.setProperty("--gs-vt",`${Math.round(E.offsetTop)}px`)},"fit");E&&(S(),E.addEventListener("resize",S),E.addEventListener("scroll",S));function z({restore:a=!0}={}){if(N)return;N=!0,window.removeEventListener("hashchange",Q),E&&(E.removeEventListener("resize",S),E.removeEventListener("scroll",S));try{s?.()}catch(v){console.error(v)}i.classList.add("is-closing");const o=n(()=>{i.open&&i.close(),i.remove(),document.querySelector("dialog[open]")||document.documentElement.classList.remove("is-modal-open"),L=null,a&&g?.focus&&g.focus({preventScroll:!0})},"done");matchMedia("(prefers-reduced-motion: reduce)").matches?o():setTimeout(o,140)}return n(z,"close"),L={close:z,focus:n(()=>p.focus(),"focus"),el:i,games:e},j(),i.showModal(),p.focus(),L}n(openGameSearch,"openGameSearch"),typeof window<"u"&&!window.__rubupGameSearchKeys&&(window.__rubupGameSearchKeys=!0,document.addEventListener("keydown",e=>{if(e.defaultPrevented||e.altKey)return;const t=e.target,s=t&&(t.isContentEditable||/^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName)),c=(e.key==="k"||e.key==="K"||e.key==="л"||e.key==="Л")&&(e.metaKey||e.ctrlKey),r=e.key==="/"&&!s&&!e.metaKey&&!e.ctrlKey;!c&&!r||document.querySelector("dialog[open]:not(.gs)")||H.get().games?.length&&(e.preventDefault(),openGameSearch({trigger:document.querySelector('[data-action="search"]')}))}));function Ee(){if(document.getElementById("rubup-gs-css"))return;const e=document.createElement("style");e.id="rubup-gs-css",e.textContent=Le,document.head.appendChild(e)}n(Ee,"injectCss");const Le=`
.gs{position:fixed;inset:0;width:100%;max-width:none;height:100%;max-height:none;margin:0;padding:0;border:0;background:transparent;color:var(--text);overflow:hidden}
.gs[open]{display:block}
.gs::backdrop{background:rgba(4,6,12,.74);backdrop-filter:blur(6px);-webkit-backdrop-filter:blur(6px)}
.gs__panel{position:absolute;left:50%;top:clamp(20px,8vh,88px);transform:translateX(-50%);width:min(860px,calc(100vw - 32px));max-height:calc(100dvh - 2*clamp(20px,8vh,88px));
  display:flex;flex-direction:column;border-radius:26px;overflow:hidden;
  background:radial-gradient(120% 60% at 50% -10%,rgba(249,204,82,.07),transparent 60%),linear-gradient(180deg,#161E33 0%,#111727 100%);
  box-shadow:0 40px 90px rgba(0,0,0,.6),0 0 0 1px rgba(255,255,255,.08),inset 0 1px 0 rgba(255,255,255,.05);
  animation:gs-in .18s cubic-bezier(.2,.8,.2,1)}
.gs.is-closing .gs__panel{animation:gs-out .14s ease-in forwards}
.gs.is-closing::backdrop{opacity:0;transition:opacity .14s}
@keyframes gs-in{from{opacity:0;transform:translate(-50%,-10px) scale(.985)}to{opacity:1;transform:translate(-50%,0)}}
@keyframes gs-out{to{opacity:0;transform:translate(-50%,-6px) scale(.99)}}

.gs__head{flex:none;display:flex;align-items:center;gap:10px;padding:16px 16px 0}
.gs__field{flex:1;min-width:0;display:flex;align-items:center;gap:12px;height:64px;padding:0 10px 0 20px;border-radius:18px;background:var(--bg-inset);
  box-shadow:inset 0 0 0 1px var(--line-strong);transition:box-shadow .15s}
.gs__field:focus-within{box-shadow:inset 0 0 0 1.5px var(--primary-line),0 0 0 5px rgba(249,204,82,.08)}
.gs__lens{display:flex;color:var(--primary-text)}
.gs__input{flex:1;min-width:0;height:100%;border:0;outline:0;background:transparent;color:var(--text);font:500 19px/1.2 var(--font-body);letter-spacing:-.005em}
.gs__input::placeholder{color:var(--text-3);opacity:1}
.gs__input::-webkit-search-cancel-button{display:none}
.gs__clear{flex:none;display:grid;place-items:center;width:34px;height:34px;border-radius:11px;border:0;background:var(--surface-4);color:var(--text-2);cursor:pointer}
.gs__clear[hidden]{display:none}
.gs__clear:hover{background:var(--surface-active);color:var(--text)}
.gs__esc{flex:none;display:flex;align-items:center;justify-content:center;height:64px;min-width:64px;padding:0 14px;border-radius:18px;border:0;cursor:pointer;
  background:var(--surface);box-shadow:inset 0 0 0 1px var(--line-strong);color:var(--text-2);font:600 13px/1 var(--font-body)}
.gs__esc:hover{background:var(--surface-2);color:var(--text)}
.gs__esc-x{display:none}
.gs__cancel{display:none}

.gs__chips{flex:none;display:flex;flex-wrap:wrap;gap:8px;padding:14px 16px 4px}
.gs-chip{display:inline-flex;align-items:center;gap:7px;height:36px;padding:0 14px 0 11px;border-radius:12px;border:0;cursor:pointer;
  background:rgba(255,255,255,.035);box-shadow:inset 0 0 0 1px var(--line-strong);color:var(--text-2);font:600 14px/1 var(--font-body);transition:background .15s,color .15s,box-shadow .15s}
.gs-chip:hover{background:var(--surface-2);color:var(--text)}
.gs-chip[aria-pressed="true"]{background:var(--primary-soft);color:var(--primary-text);box-shadow:inset 0 0 0 1px var(--primary-line)}

.gs__body{flex:1;min-height:0;overflow-y:auto;overscroll-behavior:contain;padding:6px 16px 16px;scrollbar-width:thin;scrollbar-color:var(--line-btn) transparent}
.gs-grp{padding-top:14px}
.gs-grp__t{display:flex;align-items:center;gap:8px;margin:0 4px 12px;font:700 12px/1 var(--font-body);letter-spacing:.08em;text-transform:uppercase;color:var(--text-3)}
.gs-grp__t .ico{color:var(--text-2)}
.gs-grp__n{margin-left:auto;font-weight:600;letter-spacing:0;text-transform:none;font-size:12.5px;color:var(--text-3)}


.gs-th{position:relative;display:block;flex:none;overflow:hidden;isolation:isolate;
  background:radial-gradient(120% 90% at 50% 0%,color-mix(in srgb,var(--gc) 100%,#fff 12%) 0%,var(--gc) 55%,color-mix(in srgb,var(--gc) 70%,#000) 100%)}
.gs-th img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;transition:opacity .25s,transform .35s cubic-bezier(.2,.8,.2,1)}
.gs-th::after{content:"";position:absolute;inset:0;border-radius:inherit;box-shadow:inset 0 0 0 1px rgba(255,255,255,.10),inset 0 1px 0 rgba(255,255,255,.14);pointer-events:none}
.gs-th.is-swap img{opacity:0}
.gs-th--road{background:linear-gradient(180deg,#3E8E3A 0 18%,#2E3346 18% 82%,#3E8E3A 82%)}
.gs-th--road::before{content:"";position:absolute;left:0;right:0;top:50%;height:2px;margin-top:-1px;background:repeating-linear-gradient(90deg,rgba(238,241,252,.85) 0 8px,transparent 8px 15px);opacity:.7;z-index:-1}
.gs-th--road img{inset:8% 4% 4%;width:92%;height:88%;filter:drop-shadow(0 4px 6px rgba(0,0,0,.35))}
.gs-th--row{width:60px;height:60px;border-radius:15px}
.gs-th--pop{position:absolute;inset:0;border-radius:inherit}
.gs-th--pop.is-cover img{object-position:50% 22%}
.gs-th--pop.gs-th--road img{inset:14% 10% 26%;width:80%;height:60%}


.gs-pops{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:12px}
.gs-pop{position:relative;display:block;aspect-ratio:3/3.55;border-radius:18px;overflow:hidden;color:var(--text);text-decoration:none;isolation:isolate;
  box-shadow:0 10px 24px rgba(0,0,0,.28);transition:transform .2s cubic-bezier(.2,.8,.2,1),box-shadow .2s}
.gs-pop__shade{position:absolute;inset:0;background:linear-gradient(180deg,rgba(9,12,22,0) 38%,rgba(9,12,22,.55) 70%,rgba(9,12,22,.9) 100%);pointer-events:none}
.gs-pop__rtp{position:absolute;top:10px;left:10px;padding:5px 8px;border-radius:9px;background:rgba(9,12,22,.55);backdrop-filter:blur(6px);-webkit-backdrop-filter:blur(6px);
  font:700 11px/1 var(--font-body);color:#fff;letter-spacing:.01em}
.gs-pop__body{position:absolute;left:12px;right:12px;bottom:11px;display:flex;flex-direction:column;gap:5px}
.gs-pop__name{font:700 16px/1.1 var(--font-display);letter-spacing:-.01em;text-shadow:0 2px 10px rgba(0,0,0,.4)}
.gs-pop__meta{display:flex;align-items:center;gap:8px;min-width:0;font:500 12px/1 var(--font-body);color:rgba(238,241,252,.78)}
.gs-pop__meta > span:last-child{overflow:hidden;white-space:nowrap;text-overflow:ellipsis}
.gs-pop.is-active{transform:translateY(-3px);box-shadow:0 16px 34px rgba(0,0,0,.4),0 0 0 2px var(--primary-text)}
.gs-pop.is-active .gs-th img{transform:scale(1.045)}


.gs-rows{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:4px 10px}
.gs-row{position:relative;display:flex;align-items:center;gap:14px;min-height:76px;padding:8px 12px 8px 8px;border-radius:18px;color:var(--text);text-decoration:none;transition:background .12s}
.gs-row__txt{flex:1;min-width:0;display:flex;flex-direction:column;gap:5px}
.gs-row__name{font:600 15.5px/1.15 var(--font-display);letter-spacing:-.005em;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.gs-row__name mark{background:none;color:var(--primary-text)}
.gs-row__tag{font:500 13px/1.2 var(--font-body);color:var(--text-3);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.gs-row__end{flex:none;display:flex;flex-direction:column;align-items:flex-end;gap:6px;transition:opacity .12s}
.gs-row__rtp{font:700 11px/1 var(--font-body);color:var(--win);padding:4px 7px;border-radius:8px;background:var(--win-soft)}
.gs-row__go{position:absolute;right:12px;top:50%;display:grid;place-items:center;width:36px;height:36px;margin-top:-18px;border-radius:12px;background:var(--primary-fill);color:var(--on-primary);
  opacity:0;transform:translateX(-6px);transition:opacity .15s,transform .15s}
.gs-row.is-active{background:rgba(255,255,255,.055);box-shadow:inset 0 0 0 1px rgba(255,255,255,.07)}
.gs-row.is-active .gs-row__go{opacity:1;transform:none}
.gs-row.is-active .gs-row__end{opacity:0}
.gs-row.is-active .gs-th img{transform:scale(1.06)}
.gs-on{display:inline-flex;align-items:center;gap:5px;font:600 12px/1 var(--font-body);color:var(--text-3);font-variant-numeric:tabular-nums}
.gs-on i{width:6px;height:6px;border-radius:50%;background:var(--online,#22C55E);box-shadow:0 0 0 3px var(--online-soft,rgba(34,197,94,.16))}
.gs-pop .gs-on{color:rgba(238,241,252,.85)}


.gs-empty{display:flex;flex-direction:column;align-items:center;text-align:center;padding:40px 16px 36px}
.gs-empty__ico{display:grid;place-items:center;width:64px;height:64px;border-radius:20px;background:var(--surface-4);color:var(--text-2);margin-bottom:16px}
.gs-empty__t{margin:0 0 6px;font:700 17px/1.3 var(--font-display)}
.gs-empty__s{margin:0;color:var(--text-2);font-size:14.5px;line-height:1.55}
.gs-link{display:inline;padding:0;border:0;background:none;color:var(--primary-text);font:inherit;cursor:pointer;text-decoration:underline;text-underline-offset:3px;text-decoration-color:var(--primary-line)}


.gs__foot{flex:none;display:flex;align-items:center;gap:18px;padding:12px 20px;border-top:1px solid var(--line);background:rgba(9,12,22,.35);color:var(--text-3);font:500 12.5px/1 var(--font-body)}
.gs__hint{display:inline-flex;align-items:center;gap:6px}
.gs-kbd{display:inline-flex;align-items:center;justify-content:center;min-width:24px;height:24px;padding:0 6px;border-radius:7px;background:var(--surface-2);
  box-shadow:inset 0 -1.5px 0 rgba(0,0,0,.35),inset 0 0 0 1px var(--line-btn);color:var(--text-2);font:600 11.5px/1 var(--font-body)}
.gs-kbd + .gs-kbd{margin-left:-2px}
.gs__all{margin-left:auto;display:inline-flex;align-items:center;gap:4px;color:var(--text-2);font-weight:600;font-size:13.5px;text-decoration:none}
.gs__all:hover{color:var(--text)}

@media (hover:hover){
  .gs-row:hover .gs-row__go{opacity:1;transform:none}
}
@media (max-width:900px){
  .gs-rows{grid-template-columns:1fr}
}
@media (max-width:767px){
  .gs__panel{inset:auto 0 auto 0;left:0;top:var(--gs-vt,0px);transform:none;width:100%;max-height:none;height:var(--gs-vh,100dvh);border-radius:0;animation:gs-in-m .2s ease-out}
  @keyframes gs-in-m{from{opacity:0;transform:translateY(12px)}to{opacity:1;transform:none}}
  .gs.is-closing .gs__panel{animation:none;opacity:0;transition:opacity .12s}
  .gs__head{padding:max(12px,env(safe-area-inset-top)) 12px 0}
  .gs__field{height:54px;padding:0 8px 0 16px;border-radius:16px}
  .gs__input{font-size:17px}
  .gs__esc{display:none}
  .gs__cancel{display:block;flex:none;height:54px;padding:0 6px 0 4px;border:0;background:none;color:var(--text-2);font:600 15px/1 var(--font-body);cursor:pointer}
  .gs__chips{flex-wrap:nowrap;overflow-x:auto;scrollbar-width:none;padding:12px 12px 2px}
  .gs__chips::-webkit-scrollbar{display:none}
  .gs-chip{flex:none}
  .gs__body{padding:4px 12px calc(16px + env(safe-area-inset-bottom))}
  .gs-pops{display:flex;overflow-x:auto;scroll-snap-type:x mandatory;scroll-padding-inline:12px;gap:10px;margin:0 -12px;padding:0 12px 4px;scrollbar-width:none}
  .gs-pops::-webkit-scrollbar{display:none}
  .gs-pop{flex:none;width:min(62vw,240px);scroll-snap-align:start}
  .gs-row{min-height:72px}
  .gs-th--row{width:56px;height:56px;border-radius:14px}
  .gs__foot{display:none}
}
@media (prefers-reduced-motion:reduce){
  .gs__panel,.gs.is-closing .gs__panel{animation:none}
  .gs-pop,.gs-th img,.gs-row__go{transition:none}
}
`;
