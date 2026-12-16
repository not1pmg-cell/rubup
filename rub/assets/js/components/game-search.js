var J=Object.defineProperty;var n=(e,t)=>J(e,"name",{value:t,configurable:!0});import{html as c,raw as R,esc as j,render as Z,qs as I,qsa as H}from"../ui-core.js";import{icon as m}from"../icons.js";import*as Q from"../store.js";import{onlineActive as ee,onlineLabel as te}from"../online.js";const g="assets/img/",U=g+"covers/",se={manor:{src:U+"manor-bg.webp",pos:"50% 45%"},cow:{src:g+"games/cow-mascot.webp",fit:"contain",pos:"50% 60%",scene:"road"},reys:{src:g+"reys-poster.webp",pos:"24% 58%"},rocket:{src:g+"games/rocket-scene.svg",pos:"78% 30%"},roulette:{src:g+"games/roulette-scene.svg",pos:"50% 38%"},upgrade:{src:g+"games/upgrade-scene.svg",pos:"50% 50%"},arena:{src:g+"games/arena-scene.svg",pos:"50% 50%"},mines:{src:g+"games/mines-scene.svg",pos:"0% 70%"},jumper:{src:g+"games/jumper-scene.svg",pos:"42% 40%"},plinko:{src:g+"games/plinko-scene.svg",pos:"50% 45%"},merge:{src:g+"games/merge-poster.webp",pos:"50% 34%"},scratch:{src:g+"cards/scratch.svg",pos:"50% 50%",fit:"contain"},blackjack:{src:g+"blackjack-poster.webp",pos:"50% 36%"}},ae={manor:"особняк дом замок двери дверь монстры монстр призрак привидения хэллоуин хеллоуин halloween manor mansion тыква подарки краш",cow:"коровка корова дорога полосы люки перейди cow road chicken курица",reys:"рейс самолет самолётик полет полёт авиа aviamasters краш crash plane",rocket:"ракетка ракета краш crash rocket aviator авиатор",roulette:"рулетка кейсы кейс подарки nft case roulette",upgrade:"апгрейд улучшить колесо шанс подарки upgrade upgrader",arena:"арена pvp пвп банк джекпот jackpot игроки",mines:"мины бомбы клетки поле mines сапер сапёр",jumper:"прыгун прыжки блоки высота краш jump jumper",plinko:"плинко шарик шарики лотереи plinko",merge:"гифт мердж слияние подарки gift merge",scratch:"скретч лотерея лотерейка билет стереть лотереи scratch",blackjack:"блэкджек блекджек карты 21 очко blackjack"},W=[{q:"краш",label:"Краш",ic:"rocket"},{q:"подарки",label:"Подарки",ic:"gift"},{q:"карты",label:"Карты",ic:"cards"},{q:"лотереи",label:"Лотереи",ic:"ticket"},{q:"pvp",label:"PvP",ic:"swords"}],E=n(e=>String(e||"").toLowerCase().replace(/ё/g,"е").trim(),"norm"),re="qwertyuiop[]asdfghjkl;'zxcvbnm,.`",oe="йцукенгшщзхъфывапролджэячсмитьбюё",ne=n(e=>[...e].map(t=>{const s=re.indexOf(t);return s>=0?oe[s]:t}).join(""),"layoutFix");function ie(e,t){if(!t)return 1;const s=E(e.name),f=E(`${e.tag} ${ae[e.id]||""} ${e.id}`).split(/[\s·,]+/);let a=0;return s.startsWith(t)?a=100:s.split(/\s+/).some(i=>i.startsWith(t))?a=90:s.includes(t)&&(a=80),a<60&&f.some(i=>i.startsWith(t))&&(a=60),a<30&&f.some(i=>i.includes(t))&&(a=30),a}n(ie,"score");function pe(e,t){const s=E(t),f=n(h=>e.map((x,p)=>({g:x,i:p,s:ie(x,h)})).filter(x=>x.s>0).sort((x,p)=>p.s-x.s||x.i-p.i).map(x=>x.g),"run");let a=f(s),i=null;if(!a.length&&/[a-z\[\];',.`]/.test(s)){const h=ne(s);h!==s&&(a=f(h),a.length&&(i=h))}return{list:a,q:i||s,fixed:i}}n(pe,"search");function le(e,t){if(!t)return j(e);const s=E(e).indexOf(t);return s<0?j(e):j(e.slice(0,s))+"<mark>"+j(e.slice(s,s+t.length))+"</mark>"+j(e.slice(s+t.length))}n(le,"mark");function ce(e,t){const s=e.cover;return s&&typeof s=="object"?t==="pop"?s.full||s.thumb:s.thumb||s.full:typeof s=="string"&&s?s:`${U}${e.id}${t==="pop"?"":"-thumb"}.webp`}n(ce,"coverSrc");const de=n(e=>se[e.id]||{src:e.photo||e.poster||"",pos:"50% 50%"},"tempOf");function B(e,t,s){return c`<span class="${`gs-th ${t||""} is-cover`}" style="--gc:${e.color||"#18203A"}" data-cover="${e.id}" aria-hidden="true"><img src="${ce(e,s)}" alt="" decoding="async" draggable="false"></span>`}n(B,"thumb");function ge(e){const t=e.target;if(!(t instanceof HTMLImageElement)||t.dataset.fallback)return;const s=t.closest(".gs-th");if(!s)return;const f=(L?.games||[]).find(i=>i.id===s.dataset.cover)||{id:s.dataset.cover},a=de(f);t.dataset.fallback="1",s.classList.remove("is-cover"),a.scene&&s.classList.add(`gs-th--${a.scene}`),t.style.objectFit=a.fit||"cover",t.style.objectPosition=a.pos||"50% 50%",t.src=a.src}n(ge,"onThumbError");const K=n(e=>e.badge==="pvp"?"PvP":e.badge==="nft"?"NFT":e.rtp?`RTP ${e.rtp} %`:"","rtp"),F=n(e=>ee()?c`<span class="gs-on" data-online-game="${e.id}"${e.online>0?"":R(' hidden style="display:none"')}><i aria-hidden="true"></i><span data-online-number>${e.online>0?te(e.online):""}</span></span>`:e.online?c`<span class="gs-on"><i aria-hidden="true"></i>${e.online}</span>`:"","online"),fe=n((e,t)=>c`<a class="gs-pop gs-item" id="gs-opt-${t}" role="option" aria-selected="false" href="#/game/${e.id}" data-i="${t}" style="--gc:${e.color||"#18203A"}">
  ${B(e,"gs-th--pop","pop")}
  <span class="gs-pop__shade" aria-hidden="true"></span>
  ${K(e)?c`<span class="gs-pop__rtp">${K(e)}</span>`:""}
  <span class="gs-pop__body"><span class="gs-pop__name">${e.name}</span><span class="gs-pop__meta">${F(e)}<span>${e.tag}</span></span></span>
</a>`,"popCard"),V=n((e,t,s)=>c`<a class="gs-row gs-item" id="gs-opt-${t}" role="option" aria-selected="false" href="#/game/${e.id}" data-i="${t}">
  ${B(e,"gs-th--row","row")}
  <span class="gs-row__txt"><span class="gs-row__name">${R(le(e.name,s))}</span><span class="gs-row__tag">${e.tag}</span></span>
  <span class="gs-row__end">${K(e)?c`<span class="gs-row__rtp">${K(e)}</span>`:""}${F(e)}</span>
  <span class="gs-row__go" aria-hidden="true">${m("arrow-right",{size:18,mono:!0})}</span>
</a>`,"row"),D=n((e,t)=>c`<kbd class="gs-kbd"${t?R(` aria-label="${j(t)}"`):""}>${e}</kbd>`,"kbd");let L=null;export function openGameSearch({games:e=Q.get().games||[],trigger:t,onClose:s}={}){if(L)return L.focus(),L;xe();const f=t||document.activeElement,a=document.createElement("dialog");a.className="gs",a.setAttribute("aria-label","Поиск игр"),a.innerHTML=String(c`<div class="gs__panel">
    <div class="gs__head">
      <label class="gs__field">
        <span class="gs__lens">${m("search",{size:22})}</span>
        <span class="sr-only">Поиск игр</span>
        <input class="gs__input" type="search" placeholder="Найти игру: Коровка, краш, подарки…" autocomplete="off" spellcheck="false" enterkeyhint="go"
          role="combobox" aria-expanded="true" aria-controls="gs-list" aria-autocomplete="list">
        <button type="button" class="gs__clear" data-gs-clear hidden aria-label="Очистить">${m("close",{size:16})}</button>
      </label>
      <button type="button" class="gs__esc" data-gs-close aria-label="Закрыть поиск"><span class="gs__esc-k">Esc</span>${m("close",{size:20,cls:"gs__esc-x"})}</button>
      <button type="button" class="gs__cancel" data-gs-close>Отмена</button>
    </div>
    <div class="gs__chips" role="group" aria-label="Быстрый поиск по жанру">
      ${W.map(r=>c`<button type="button" class="gs-chip" data-gs-q="${r.q}" aria-pressed="false">${m(r.ic,{size:16})}${r.label}</button>`)}
    </div>
    <div class="gs__body" id="gs-list" role="listbox" aria-label="Игры"></div>
    <div class="gs__foot">
      <span class="gs__hint">${D(m("arrow-up",{size:13,mono:!0}),"Стрелка вверх")}${D(m("arrow-down",{size:13,mono:!0}),"Стрелка вниз")}выбрать</span>
      <span class="gs__hint">${D("Enter")}открыть</span>
      <span class="gs__hint">${D("Esc")}закрыть</span>
      <a class="gs__all" href="#/games">Все игры${m("chevron-right",{size:16})}</a>
    </div>
  </div>`),document.body.appendChild(a),document.documentElement.classList.add("is-modal-open");const i=I(".gs__input",a);matchMedia("(max-width: 767px)").matches&&(i.placeholder="Найти игру или жанр");const h=I(".gs__body",a),x=I("[data-gs-clear]",a);let p=[],d=-1;const X=[...e].sort((r,o)=>(o.online||0)-(r.online||0)).slice(0,4);function T(){const r=i.value,{list:o,q:l,fixed:b}=pe(e,r);x.hidden=!r,H("[data-gs-q]",a).forEach(u=>u.setAttribute("aria-pressed",String(E(r)===u.dataset.gsQ)));let k=0,$;if(E(r))o.length?$=c`<section class="gs-grp" role="group" aria-label="Результаты">
          <div class="gs-grp__t" aria-hidden="true">${m("search",{size:16})}${b?c`Показаны игры по запросу «${b}»`:"Найдено"}<span class="gs-grp__n">${o.length}</span></div>
          <div class="gs-rows">${o.map(u=>V(u,k++,l))}</div>
        </section>`:$=c`<div class="gs-empty">
          <span class="gs-empty__ico" aria-hidden="true">${m("search",{size:28})}</span>
          <p class="gs-empty__t">Ничего не нашлось по запросу «${r.trim()}»</p>
          <p class="gs-empty__s">Попробуйте жанр: ${W.slice(0,3).map((u,w)=>c`${w?", ":""}<button type="button" class="gs-link" data-gs-q="${u.q}">${u.label.toLowerCase()}</button>`)} или откройте <a class="gs-link" href="#/games">все игры</a>.</p>
        </div>`;else{const u=e;$=c`<section class="gs-grp" role="group" aria-label="Популярные">
          <div class="gs-grp__t" aria-hidden="true">${m("flame",{size:16})}Популярные<span class="gs-grp__n">сейчас больше всего игроков</span></div>
          <div class="gs-pops">${X.map(w=>fe(w,k++))}</div>
        </section>
        <section class="gs-grp" role="group" aria-label="Все игры">
          <div class="gs-grp__t" aria-hidden="true">${m("games",{size:16})}Все игры<span class="gs-grp__n">${u.length}</span></div>
          <div class="gs-rows">${u.map(w=>V(w,k++,""))}</div>
        </section>`}Z(h,$),p=H(".gs-item",h),v(p.length?0:-1,{scroll:!1}),h.scrollTop=0}n(T,"paint");function v(r,{scroll:o=!0}={}){p[d]&&(p[d].classList.remove("is-active"),p[d].setAttribute("aria-selected","false")),d=r;const l=p[d];if(!l){i.removeAttribute("aria-activedescendant");return}l.classList.add("is-active"),l.setAttribute("aria-selected","true"),i.setAttribute("aria-activedescendant",l.id),o&&l.scrollIntoView({block:"nearest"})}n(v,"setActive");function P(r){if(!p.length)return;if(d<0){v(0);return}const o=p[d].getBoundingClientRect(),l=o.left+o.width/2,b=o.top+o.height/2;let k=-1,$=1/0;p.forEach((u,w)=>{if(w===d)return;const y=u.getBoundingClientRect(),q=y.left+y.width/2,z=y.top+y.height/2;let C,S;if(r==="down"){if(y.top<o.bottom-4)return;C=z-b,S=Math.abs(q-l)}else if(r==="up"){if(y.bottom>o.top+4)return;C=b-z,S=Math.abs(q-l)}else if(r==="right"){if(Math.abs(z-b)>o.height/2||y.left<o.right-4)return;C=q-l,S=Math.abs(z-b)}else{if(Math.abs(z-b)>o.height/2||y.right>o.left+4)return;C=l-q,S=Math.abs(z-b)}const G=C+S*2.2;G<$&&($=G,k=w)}),k>=0?v(k):v(r==="down"||r==="right"?Math.min(p.length-1,d+1):Math.max(0,d-1))}n(P,"move");function Y(r){const o=r.key;o==="ArrowDown"?(r.preventDefault(),P("down")):o==="ArrowUp"?(r.preventDefault(),P("up")):(o==="ArrowRight"||o==="ArrowLeft")&&!i.value&&p[d]?(r.preventDefault(),P(o==="ArrowRight"?"right":"left")):o==="Enter"?p[d]&&(r.preventDefault(),p[d].click()):o==="Home"&&r.ctrlKey?(r.preventDefault(),v(0)):o==="End"&&r.ctrlKey&&(r.preventDefault(),v(p.length-1))}n(Y,"onKey"),h.addEventListener("error",ge,!0),i.addEventListener("input",T),i.addEventListener("keydown",Y),x.addEventListener("click",()=>{i.value="",T(),i.focus()}),h.addEventListener("pointermove",r=>{const o=r.target.closest(".gs-item");if(!o)return;const l=p.indexOf(o);l!==d&&v(l,{scroll:!1})}),a.addEventListener("click",r=>{if(r.target===a||r.target.closest("[data-gs-close]")){M();return}const o=r.target.closest("[data-gs-q]");if(o){i.value=E(i.value)===o.dataset.gsQ?"":o.dataset.gsQ,T(),i.focus();return}r.target.closest("a[href]")&&M({restore:!1})}),a.addEventListener("cancel",r=>{r.preventDefault(),M()});const N=n(()=>M({restore:!1}),"onHash");window.addEventListener("hashchange",N);const _=window.visualViewport,A=n(()=>{a.style.setProperty("--gs-vh",`${Math.round(_.height)}px`),a.style.setProperty("--gs-vt",`${Math.round(_.offsetTop)}px`)},"fit");_&&(A(),_.addEventListener("resize",A),_.addEventListener("scroll",A));let O=!1;function M({restore:r=!0}={}){if(O)return;O=!0,window.removeEventListener("hashchange",N),_&&(_.removeEventListener("resize",A),_.removeEventListener("scroll",A));try{s?.()}catch(b){console.error(b)}a.classList.add("is-closing");const o=n(()=>{a.open&&a.close(),a.remove(),document.querySelector("dialog[open]")||document.documentElement.classList.remove("is-modal-open"),L=null,r&&f?.focus&&f.focus({preventScroll:!0})},"done");matchMedia("(prefers-reduced-motion: reduce)").matches?o():setTimeout(o,140)}return n(M,"close"),L={close:M,focus:n(()=>i.focus(),"focus"),el:a,games:e},T(),a.showModal(),i.focus(),L}n(openGameSearch,"openGameSearch"),typeof window<"u"&&!window.__rubupGameSearchKeys&&(window.__rubupGameSearchKeys=!0,document.addEventListener("keydown",e=>{if(e.defaultPrevented||e.altKey)return;const t=e.target,s=t&&(t.isContentEditable||/^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName)),f=(e.key==="k"||e.key==="K"||e.key==="л"||e.key==="Л")&&(e.metaKey||e.ctrlKey),a=e.key==="/"&&!s&&!e.metaKey&&!e.ctrlKey;!f&&!a||document.querySelector("dialog[open]:not(.gs)")||Q.get().games?.length&&(e.preventDefault(),openGameSearch({trigger:document.querySelector('[data-action="search"]')}))}));function xe(){if(document.getElementById("rubup-gs-css"))return;const e=document.createElement("style");e.id="rubup-gs-css",e.textContent=ue,document.head.appendChild(e)}n(xe,"injectCss");const ue=`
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
