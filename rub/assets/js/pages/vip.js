var Ma=Object.defineProperty;var r=(s,a)=>Ma(s,"name",{value:a,configurable:true});import*as m from"../ui.js";import{bonusScene as Ta}from"../components/bonus-scene.js";import{mountPagePerf as Ea}from"./_page-perf.js";import*as b from"../format.js";import{vipMedal as x,VIP as B,VIP_ORDER as na,medalFilesReady as Sa}from"../vip-medal.js";import{renderTurn as La,ensureCss as Ca,skeletonPage as Ia,errorView as Aa,humanMsg as Ra,busy as Fa,startBars as Va,bump as la,ic as ca,openBonusInfo as za,openStakeModal as Wa,stakeRate as qa,stakeTotal as oa,dayPctText as Oa,rbBetPct as Na,incomeMoney as ra,bonusArt as ia,tileMoney as D,tileRowVars as Ba}from"./_account-kit.js";import{account as Da,act as L,onAccount as Ya,cashier as ja,DEMO as z,demo as Q,giftStake as Ua}from"./_account-data.js";const{html:o,raw:Y,esc:Ga,cx:$,qs:f,qsa:Ha,on:Xa,btn:Z,exampleMark:Ja}=m,j=r(s=>`assets/img/icons0930/vip-${s}.webp`,"VIP_ART"),K=r(()=>o`<header class="page-head v-head">
    <div class="v-head__row">
      <span class="v-head__art" aria-hidden="true"><img src="${j(128)}" srcset="${`${j(128)} 128w, ${j(256)} 256w, ${j(512)} 512w`}" sizes="(min-width: 768px) 48px, 40px" alt="" width="48" height="48" decoding="async" draggable="false"></span>
      <h1 class="page-head__title" id="page-title" tabindex="-1">VIP-клуб</h1>
    </div>
  </header>`,"HEAD"),aa={status:"v-status",rakeback:"v-rakeback",cashback:"v-cashback",staking:"v-staking",friends:"v-friends",top:"v-top"},y=" ",pa={rakeback:"rakeback",cashback:"cashback",staking:"staking",top:"staking"},T=[{t:"Рейкбек",from:0,rate:true,s:"Рейкбек с первой ставки"},{t:"Эксклюзивное задание",soon:true,from:0,s:"Экскл. задание"},{t:"Денежные бонусы",from:1,s:"Денежные бонусы"},{t:"Эксклюзивные промокоды",from:2,s:"Промокоды"},{t:"Эксклюзивные VIP-розыгрыши",from:2,s:"VIP-розыгрыши"},{t:"Спонтанные раздачи подарков",from:3,s:"Раздачи подарков"}],U=r((s=12)=>m.icon("clock",{size:s,sw:2.2,style:"background:none;color:var(--text-3);opacity:.8"}),"soonIc"),sa=r((s=14)=>o`<span class="v-mx__no" role="img" aria-label="скоро">${U(s)}</span>`,"soonCell"),Qa=[{name:"Марина",av:5,stake:96500},{name:"Denis",av:1,stake:74e3},{name:"Кирилл",av:2,stake:61200},{name:"Ольга",av:7,stake:48e3},{name:"Артём",av:6,stake:40500},{name:"Sergey",av:1,stake:33e3},{name:"Никита",av:8,stake:27800},{name:"Алина",av:4,stake:24e3},{name:"Тимур",av:2,stake:21e3},{name:"Вика",av:5,stake:18e3}];let d=null,W=null,da=null;export async function render(s,a){const e=La(s,"vip");if(await Ca(["account","vip"]),e())return;const t=a.state.authed;m.render(s,Ia(K(),[{h:[380]},{cols:"1fr 1fr",h:[112,112]},{cols:"1fr 1fr",h:[112,112]},{h:[420]}]));let p,c=null,n=null,l=null;try{[p,c,n,l]=await Promise.all([a.api.vipLevels(),t?Da(a):null,t?a.api.stake().catch(()=>null):null,t&&z?ja(a).then(i=>i?.dep?.bonus||null).catch(()=>null):null])}catch(i){if(e())return;d=null,m.render(s,Aa(K(),i));return}if(!e()){if(z&&c&&c.st.per_day>0&&c.st.pending>=c.st.per_day)try{c=(await L.stakeIncome(a)).state}catch{}d={levels:p,a:c,authed:t,top:n?.top?{rank:n.top.rank,holders:n.top.holders}:null,apr:Number(n?.apr)||0,me:a.state.user?.first_name||"Вы",user:a.state.user||null,depBonus:l,tab:a.query.tab||null},O(s,a,{still:!!d.tab}),await Sa()}}r(render,"render");export function mount(s,a){W=s,da=a;const e=[Ea(s)],t=r((n,l,i)=>e.push(Xa(s,n,l,i)),"add"),p=r(n=>{if(!n.target.closest?.(".v-bonus"))return;const l=performance.now();[...J.values()].some(i=>i>l)&&(n.preventDefault(),n.stopImmediatePropagation())},"shield");s.addEventListener("click",p,true),e.push(()=>s.removeEventListener("click",p,true)),t("click",'[data-action="v-rb-claim"]',(n,l)=>N(s,a,l,()=>L.rakeback(a),i=>`Рейкбек ${m.money(i.amount)} зачислен на баланс`,"[data-rb-amount]")),t("click",'[data-action="v-cb-claim"]',(n,l)=>N(s,a,l,()=>L.cashback(a),i=>`Кэшбек ${m.money(i.amount)} зачислен на баланс`,"[data-cb-amount]")),t("click",'[data-action="v-levels"]',(n,l)=>X(l.dataset.lvl||null)),t("click",'[data-action="v-info"]',(n,l)=>ta(l.dataset.info,a)),t("click",'[data-action="v-stake"]',(n,l)=>xa(s,a,l.dataset.mode)),t("click",'[data-action="v-ref"]',(n,l)=>N(s,a,l,()=>L.refIncome(a),i=>`${m.money(i.amount)} дохода с друзей зачислены на баланс`,"[data-ref-amount]")),t("click",'[data-action="v-top-all"]',()=>ms()),t("click",'[data-action="v-ls-prev"]',()=>ha(s,-1)),t("click",'[data-action="v-ls-next"]',()=>ha(s,1)),t("click",'[data-action="v-ls-go"]',(n,l)=>cs(s,l.dataset.lvl)),t("keydown",".v-road__btn",(n,l)=>{n.key==="Escape"&&l.blur()});const c=r(n=>{n.key==="Escape"&&Ha(".v-road__stop:hover",s).forEach(l=>{l.classList.add("is-quiet"),l.addEventListener("mouseleave",()=>l.classList.remove("is-quiet"),{once:true})})},"onEsc");if(document.addEventListener("keydown",c),e.push(()=>document.removeEventListener("keydown",c)),d?.tab){const n=d.tab;d.tab=null;const l=r(()=>!!(d?.authed&&f(".v-road",s)?.offsetWidth),"club");if(n==="levels"||n==="perks"){const i=setTimeout(()=>{l()?X(A().key):n==="levels"&&X(null)},60);e.push(()=>clearTimeout(i))}else if(n==="cashback"){const i=setTimeout(()=>{s.isConnected&&s.dataset.page==="vip"&&ta("cashback",a)},60);e.push(()=>clearTimeout(i))}else if(Object.hasOwn(aa,n)&&s.querySelector(`#${aa[n]}`))e.push(Ka(s,aa[n]));else if(n==="friends")a.navigate("/friends",{replace:true});else if(pa[n]){const i=setTimeout(()=>{s.isConnected&&s.dataset.page==="vip"&&ta(pa[n],a)},60);e.push(()=>clearTimeout(i))}}if(d?.a&&z){e.push(Ya(l=>{if(!d?.a)return;const i=Math.round((d.a.rb?.available||0)*100);d.a=l,i!==Math.round((l.rb.available||0)*100)&&H(s,"#v-rakeback",ba())}));const n=r(l=>[l.cb.claimable>=1,Math.round((l.cb.claimable||0)*100),l.ref.can_take&&l.ref.available>0,Math.round((l.ref.available||0)*100),oa(l.st).rub],"sig");e.push(Q.on("sync",l=>{if(!d?.a||!l||!s.isConnected)return;const i=n(d.a),v=n(l);d.a=l,(i[0]!==v[0]||i[1]!==v[1])&&H(s,"#v-cashback",_a()),(i[2]!==v[2]||i[3]!==v[3])&&H(s,"#v-friends",fa()),i[4]!==v[4]&&H(s,"#v-staking",$a())}))}return e.push(()=>m.closeAllModals()),()=>e.forEach(n=>n())}r(mount,"mount");export function onCurrency(s,a){if(!d){render(s,a);return}const e=scrollY;O(s,a,{still:true}),window.scrollTo(0,e)}r(onCurrency,"onCurrency");function A(){const{levels:s,a}=d,e=a?.level||"novice",t=Math.max(0,s.findIndex(v=>v.key===e)),p=s[t],c=s[t+1]||null,n=a?.turnover??0,l=c?Math.max(0,Math.min(1,(n-p.from)/(c.from-p.from))):1,i=c?Math.max(0,c.from-n):0;return{key:e,idx:t,lv:p,next:c,turnover:n,p:l,toNext:i}}r(A,"levelState");const g=r(s=>B[s]||B.novice,"V"),C=r(s=>`--lvl:var(--lvl-${B[s]?s:"novice"})`,"coinVars");function G(){return qa(d.a?.st,z&&Q.STAKE_DAY>0?Q.STAKE_DAY:d.apr>0?d.apr/100/365:0)}r(G,"dayRate");const w=r(s=>`${b.num(Na(s),2,0)}${y}%`,"betPct"),E=r(s=>m.money(s),"turnoverMoney");const q=r(s=>Y(Ga(s).replace(/(\S+-\S+)/g,'<span class="v-nw">$1</span>')),"nw");function O(s,a,{still:e}={}){m.render(s,o`${K()}
    <div class="${$("acc vip",e&&"is-still")}">
      <div class="${$("v9",d.authed&&"is-club")}">${""}
        ${d.authed?as():os()}
        ${ns()}
        ${d.authed?ts():""}
        ${d.authed?rs():""}
      </div>
    </div>`),Va(s),ls(s),Za(s)}r(O,"paint");function Za(s){const a=f(".v-road__stops",s);if(!a)return;const e=r(()=>{if(!a.isConnected||a.dataset.touched||a.scrollWidth<=a.clientWidth+1)return;const t=f(".v-road__stop.is-cur",a);if(!t)return;const c=(t.previousElementSibling||t).offsetLeft-(parseFloat(getComputedStyle(a).scrollPaddingLeft)||0);a.scrollLeft=Math.max(0,Math.min(a.scrollWidth-a.clientWidth,c))},"place");["pointerdown","touchstart","wheel","keydown"].forEach(t=>a.addEventListener(t,()=>{a.dataset.touched="1"},{passive:true,once:true})),requestAnimationFrame(()=>requestAnimationFrame(e)),document.fonts?.ready?.then(()=>requestAnimationFrame(e)).catch(()=>{})}r(Za,"placeRoad");function H(s,a,e){const t=f(a,s);if(!t)return;const p=document.createElement("template");p.innerHTML=String(e);const c=p.content.firstElementChild;c&&(c.classList.remove("acc-rise"),t.replaceWith(c))}r(H,"swap");function Ka(s,a){if(!a)return()=>{};const e=r(()=>s.querySelector(`#${CSS.escape(a)}`),"find"),t=location.hash;let p=false;const c=new Set,n=new Set,l=["wheel","touchstart","keydown","mousedown"],i=r(()=>{p=true,c.forEach(clearTimeout),c.clear(),n.forEach(cancelAnimationFrame),n.clear(),l.forEach(_=>removeEventListener(_,i))},"stop"),v=r(()=>!p&&s.isConnected&&location.hash===t,"current"),h=r((_,S)=>{const V=setTimeout(()=>{c.delete(V),v()?_():i()},S);return c.add(V),V},"later"),u=r(_=>{const S=requestAnimationFrame(()=>{n.delete(S),v()?_():i()});n.add(S)},"frame");l.forEach(_=>addEventListener(_,i,{passive:true}));const M=r(()=>{if(!v())return;const _=e();if(!_)return;const S=parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--header-h"))||72,V=Math.max(0,Math.round(_.getBoundingClientRect().top+scrollY-S-16));Math.abs(scrollY-V)>2&&window.scrollTo({top:V,behavior:"instant"})},"place"),P=document.fonts?.ready||Promise.resolve();let k;return Promise.race([P,new Promise(_=>{k=h(_,1500)})]).then(()=>{if(clearTimeout(k),c.delete(k),!v()){i();return}u(()=>u(()=>{M();const _=e()?.querySelector("h2, h3");_&&(_.hasAttribute("tabindex")||_.setAttribute("tabindex","-1"),_.focus({preventScroll:true})),[120,350,800,1500,2500].forEach(S=>h(M,S)),h(i,2700)}))}),i}r(Ka,"goToSection");function as(){const{key:s,lv:a,next:e,turnover:t,p,toNext:c}=A(),n=g(s),l=e?g(e.key):null;return o`<section class="v-hero acc-rise acc-bars" id="v-status" aria-labelledby="v-status-h" style="${C(s)};--lvl-next:var(--lvl-${e?e.key:s})">
    <div class="v-hero__main">
      <div class="v-hero__head">
        <span class="v-hero__coin" aria-hidden="true">${x(s,56,{label:false})}</span>
        <p class="v-hero__eye" aria-hidden="true"><span class="v-nw">VIP-статус</span><span class="v-hero__eye-sep"> · </span><span class="v-nw">уровень ${n.n} из 8</span></p>${""}
        <h2 class="v-hero__name" id="v-status-h">${n.name}</h2>
        <p class="v-kicker"><span>Уровень ${n.n} из 8</span><span class="v-kicker__sep" aria-hidden="true"> · </span><span class="v-kicker__turn">оборот <b>${E(t)}</b></span></p>
        ${""}
        <div class="v-hero__now" aria-label="Ваш уровень даёт">
          ${""}
          <span class="v-hero__chip v-hero__chip--rk v-hero__chip--art">${ia("rakeback",32,"v-hero__chip-art")}Рейкбек <b class="num">${w(a.rakeback)}</b></span>
          ${a.cashback!=null?o`<span class="v-hero__chip v-hero__chip--cb v-hero__chip--art">${ia("cashback",32,"v-hero__chip-art")}Кэшбек <b class="num">${b.pct(a.cashback)}</b></span>`:""}
        </div>
        <span class="v-hero__all">${ma("Все уровни")}</span>
      </div>
      <div class="v-prog">
        <div class="v-prog__hd" aria-hidden="true">
          <span class="v-prog__turn"><small>Оборот ставок</small><b class="num">${E(t)}</b></span>
          ${e?o`<span class="v-prog__nx"><span class="v-prog__nxt"><small>до ${l.name}</small><b class="num">${E(c)}</b></span><span class="v-prog__nxc">${x(e.key,40,{label:false})}</span></span>`:o`<span class="v-prog__max">Высший уровень</span>`}
        </div>
        <div class="v-progress__track" role="progressbar" aria-label="${e?`Прогресс до уровня ${l.name}`:"Максимальный уровень"}" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${Math.round(p*100)}">
          <span class="v-progress__bar" style="width:${(p*100).toFixed(1)}%"></span>
          <span class="v-progress__dot" style="left:${(p*100).toFixed(1)}%" aria-hidden="true"></span>
        </div>
        <p class="v-prog__to">${e?o`до ${l.name} — ещё <b>${E(c)}</b> оборота`:o`Высший уровень`}</p>
        <div class="v-prog__ends"><span><i>${n.name}</i><i>${E(a.from)}</i></span><span>${e?o`<i>${l.name}</i><i>${E(e.from)}</i>`:""}</span></div>${""}
        ${e?ss(a,e):""}
      </div>
      ${es(s)}
    </div>
  </section>`}r(as,"statusView");function va(s){const a=T.filter(p=>p.from===s&&!p.soon);if(a.length)return{fresh:true,text:a.slice(0,2).map(p=>p.s).join(" и ")};const e=d.levels[s],t=d.levels[s-1];return s===d.levels.length-1?{fresh:false,text:"Максимальный рейкбек"}:{fresh:false,text:t&&t.cashback!=null&&e.cashback>t.cashback?"Выше рейкбек и кэшбек":"Выше рейкбек"}}r(va,"levelGain");const ua=r(()=>o`<span class="v-new">новое</span>`,"newTag");function ss(s,a){const e=d.levels.indexOf(a),t=a.cashback!=null&&(s.cashback==null||a.cashback>s.cashback),p=T.find(n=>!n.rate&&n.from===e),c=va(e);return o`<button type="button" class="v-nl" data-action="v-levels" data-lvl="${a.key}" aria-haspopup="dialog" style="${C(a.key)}">
    <span class="v-nl__coin" aria-hidden="true">${x(a.key,48,{label:false})}</span>
    <span class="v-nl__t">
      <small>Следующий уровень</small><b>${g(a.key).name}</b>
      <span class="v-nl__p"><span class="v-nw">Рейкбек <span class="is-up">${w(a.rakeback)}</span></span><span class="v-nl__was"> вместо ${w(s.rakeback)}</span>${t?o` <span class="v-nw v-nl__cb"><span class="v-nl__dot">· </span>кэшбек <span class="is-up">${b.pct(a.cashback)}</span></span>`:""}</span>${""}
      <span class="v-nl__p v-nl__p--new">${p?o`${ua()}<span class="v-nl__s">${p.s}</span><span class="v-nl__f">${p.t}</span>`:o`<span>${c.text}</span>`}</span>
    </span>
    ${m.icon("chevron-right",{size:18})}
  </button>`}r(ss,"nextTile");function es(s){const a=na.indexOf(s),e=m.icon("check",{size:12,sw:3}),t=m.icon("plus",{size:12,sw:3}),p=d.levels;return o`<div class="v-road">
    <h3 class="v-road__h">Путь уровней</h3>
    <ol class="v-road__stops list-reset" aria-label="Путь уровней" style="--ci:${Math.max(0,a)}">
      ${na.map((c,n)=>{const l=p[n]||null,i=va(n),v=n<=a,h=`v-road-pop-${c}`,u=T.filter(k=>!k.rate&&k.from<=n).sort((k,_)=>+!!k.soon-+!!_.soon||_.from-k.from),M=u.length>4?u.slice(0,3):u,P=u.length-M.length;return o`<li class="${$("v-road__stop",n<a&&"is-past",n===a&&"is-cur",n>a&&"is-next",n<2&&"is-l",n>5&&"is-r")}" style="${C(c)}">
          <button type="button" class="v-road__btn" data-action="v-levels" data-lvl="${c}" aria-haspopup="dialog" aria-describedby="${h}"${n===a?Y(' aria-current="step"'):""} aria-label="${g(c).name}${n>a?" (ещё не открыт)":""}: что даёт уровень">
            <span class="v-road__coin">${n===a?o`<span class="v-road__tag">вы здесь</span>`:""}${x(c,n===a?76:56,{label:false})}${n>a?o`<span class="v-road__lock" aria-hidden="true">${ca("lock",10)}</span>`:""}</span>
            <span class="v-road__nm">${g(c).name}</span>
            <span class="v-road__from">${l&&l.from?o`<span class="v-road__ot">от </span>${E(l.from)}`:"с первой ставки"}</span>${""}
            <span class="v-road__g">${v?e:t}<span>${q(i.text)}</span></span>${""}
          </button>
          ${l?o`<div class="v-road__pop" id="${h}" role="tooltip">
            <div class="v-road__ph">${x(c,32,{label:false})}<span><b>${g(c).name}</b><small>${l.from?`от ${E(l.from)} оборота`:"с первой ставки"}</small></span></div>
            <div class="v-road__nums"><span><small>Рейкбек</small><b class="num">${w(l.rakeback)}</b></span>${l.cashback!=null?o`<span><small>Кэшбек</small><b class="num">${b.pct(l.cashback)}</b></span>`:""}</div>
            ${u.length?o`<ul class="v-road__pl list-reset">
              ${M.map(k=>o`<li>${k.soon?o`<span class="v-road__ok" style="background:none">${U(10)}</span>`:k.from===n?ua():o`<span class="v-road__ok">${e}</span>`}<span>${q(k.t)}${k.soon?o` <span class="v-soon">скоро</span>`:""}</span></li>`)}
              ${P?o`<li><span class="v-road__ok">${e}</span><span>и ещё ${b.count(P,["привилегия","привилегии","привилегий"])}</span></li>`:""}
            </ul>`:""}
            <span class="v-road__more">Подробнее${m.icon("chevron-right",{size:14})}</span>
          </div>`:""}
        </li>`})}
    </ol>
  </div>`}r(es,"road");function ts(){const{key:s,idx:a,lv:e,next:t}=A(),p=t?a+1:-1,c=o`<span class="v-pk__yes" role="img" aria-label="есть">${m.icon("check",{size:14,sw:3})}</span>`,n=o`<span class="v-pk__no" role="img" aria-label="нет">—</span>`,l=r((u,M)=>o`<span class="${$("v-pk__c",M&&"is-up")}">${u}</span>`,"cell"),i=[{t:"Рейкбек",now:w(e.rakeback),nx:t?w(t.rakeback):null,up:t&&t.rakeback>e.rakeback},e.cashback!=null?{t:"Кэшбек",now:b.pct(e.cashback),nx:t&&t.cashback!=null?b.pct(t.cashback):null,up:t&&t.cashback>e.cashback}:null,...T.filter(u=>!u.rate&&(t?u.from===p:u.from<=a)).map(u=>({t:o`${q(u.t)}${u.soon?o` <span class="v-soon">скоро</span>`:""}`,now:u.soon?sa():u.from<=a?c:n,nx:t?u.soon?sa():c:null,up:!!t&&!u.soon}))].filter(Boolean),v=t?T.filter(u=>!u.rate&&u.from<=a).length:0;v&&i.push({t:`Ещё ${b.count(v,["привилегия","привилегии","привилегий"])}`,now:c,nx:c});const h=r(u=>o`<span class="v-pk__hc">${x(u,20,{label:false})}<span>${g(u).name}</span></span>`,"head");return o`<section class="v-pk acc-rise" id="v-perks" aria-labelledby="v-pk-h">
    <div class="v-pk__top">
      ${t?o`<span class="v-pk__coin" aria-hidden="true">${x(t.key,44,{label:false})}</span>`:""}
      <h2 class="v-pk__h" id="v-pk-h">${t?o`Что даст ${g(t.key).name}`:"Ваш уровень даёт"}</h2>
      ${ma("Все уровни")}
    </div>
    <div class="${$("v-pk__grid",!t&&"is-max")}" role="table" aria-label="${t?`Сейчас и на уровне ${g(t.key).name}`:"Привилегии уровня"}">
      <div class="v-pk__r v-pk__r--h" role="row"><span role="columnheader" class="v-pk__t"></span><span role="columnheader">${h(s)}</span>${t?o`<span role="columnheader">${h(t.key)}</span>`:""}</div>
      ${i.map(u=>o`<div class="${$("v-pk__r",u.up&&"is-new")}" role="row"><span role="rowheader" class="v-pk__t">${u.t}</span><span role="cell">${l(u.now)}</span>${t?o`<span role="cell">${l(u.nx??n,u.up)}</span>`:""}</div>`)}
    </div>
  </section>`}r(ts,"perksView");const ma=r((s="Уровни")=>o`<button type="button" class="v-lvbtn" data-action="v-levels" aria-haspopup="dialog">${s}${m.icon("chevron-right",{size:16})}</button>`,"levelsBtn");function ns(){const s=d.authed?A().idx:-1,a=m.icon("check",{size:12,sw:3}),e=r(t=>b.count(t,["привилегия","привилегии","привилегий"]),"extra");return o`<section class="v-ls acc-rise" id="v-levels" aria-labelledby="v-ls-h">
    <div class="v-ls__top">
      <h2 class="v-pk__h" id="v-ls-h">Что дают уровни</h2>
      <span class="v-ls__nav">
        <button type="button" class="v-ls__arr" data-action="v-ls-prev" aria-label="Предыдущие уровни">${m.icon("chevron-left",{size:18})}</button>
        <button type="button" class="v-ls__arr" data-action="v-ls-next" aria-label="Следующие уровни">${m.icon("chevron-right",{size:18})}</button>
      </span>
    </div>
    <ol class="v-ls__row list-reset" tabindex="0" aria-label="Уровни VIP: листайте вбок">
      ${d.levels.map((t,p)=>{const c=B[t.key]?t.key:"novice",n=T.filter(u=>!u.rate&&u.from===p),l=n.slice(0,1),i=T.filter(u=>!u.rate&&u.from<p).length+n.length-l.length,v=s>=0&&p>s,h=p>0&&!l.length?d.levels[p-1]:null;return o`<li class="${$("v-ls__i",p===s&&"is-cur",s>=0&&p<s&&"is-past",v&&"is-next")}" style="${C(c)}" data-lvl="${c}"${p===s?Y(' aria-current="step"'):""}>
          <div class="v-ls__hd">
            <span class="v-ls__coin" aria-hidden="true">${x(c,44,{label:false})}${v?o`<span class="v-ls__lock">${ca("lock",10)}</span>`:""}</span>
            <span class="v-ls__nm"><b>${g(c).name}</b><small>${t.from?`от ${E(t.from)}`:"с первой ставки"}</small></span>
            ${p===s?o`<span class="v-ls__tag">вы здесь</span>`:""}
          </div>
          <div class="v-ls__nums">
            <span class="v-ls__n"><small>Рейкбек</small><b class="num">${w(t.rakeback)}</b></span>
            ${t.cashback!=null?o`<span class="v-ls__n"><small>Кэшбек</small><b class="num">${b.pct(t.cashback)}</b></span>`:""}
          </div>
          <ul class="v-ls__perks list-reset">
            ${l.map(u=>o`<li class="is-new">${u.soon?U():a}<span>${q(u.t)}${u.soon?o` <span class="v-soon">скоро</span>`:""}</span></li>`)}
            ${!l.length&&h?o`<li class="is-new">${a}<span>${h.cashback!=null&&t.cashback>h.cashback?"Выше рейкбек и кэшбек":"Выше рейкбек"}</span></li>`:""}
            ${i?o`<li>${a}<span>${l.length||h?`и ещё ${e(i)}`:`Все ${e(i)} прошлых уровней`}</span></li>`:""}
          </ul>
        </li>`})}
    </ol>
  </section>`}r(ns,"levelStrip");function ls(s){const a=f(".v-ls__row",s);if(!a)return;const e=r(()=>{const c=a.scrollWidth-a.clientWidth,n=f('[data-action="v-ls-prev"]',s),l=f('[data-action="v-ls-next"]',s);n&&(n.disabled=a.scrollLeft<=2),l&&(l.disabled=a.scrollLeft>=c-2)},"sync"),t=r(()=>{if(!a.isConnected||!a.clientWidth)return;const c=f(".v-ls__i.is-cur",a);if(!a.dataset.touched&&c&&a.scrollWidth>a.clientWidth+1){const n=parseFloat(getComputedStyle(a).scrollPaddingLeft)||0,l=Math.max(0,Math.min(a.scrollWidth-a.clientWidth,c.offsetLeft-n));a.style.scrollSnapType="none",a.scrollLeft=l,a.dataset.want=String(Math.round(a.scrollLeft)),requestAnimationFrame(()=>{a.style.scrollSnapType=""})}e()},"place");["pointerdown","touchstart","wheel","keydown"].forEach(c=>a.addEventListener(c,()=>{a.dataset.touched="1"},{passive:true,once:true})),a.addEventListener("scroll",()=>{!a.dataset.touched&&a.dataset.want&&Math.abs(a.scrollLeft-+a.dataset.want)>2?t():e()},{passive:true});const p=r(()=>requestAnimationFrame(()=>requestAnimationFrame(t)),"twice");if(p(),document.fonts?.ready?.then(p).catch(()=>{}),typeof ResizeObserver=="function"){let c=a.clientWidth;const n=new ResizeObserver(()=>{if(!a.isConnected){n.disconnect();return}a.clientWidth!==c&&(c=a.clientWidth,t())});n.observe(a)}}r(ls,"placeStrip");function ha(s,a){const e=f(".v-ls__row",s),t=e&&f(".v-ls__i",e);if(!t)return;e.dataset.touched="1";const p=parseFloat(getComputedStyle(e).columnGap)||0,c=t.offsetWidth+p,n=Math.max(1,Math.floor((e.clientWidth-(parseFloat(getComputedStyle(e).scrollPaddingLeft)||0))/c)),l=matchMedia("(prefers-reduced-motion: reduce)").matches;e.scrollBy({left:a*n*c,behavior:l?"auto":"smooth"})}r(ha,"stepStrip");function cs(s,a){const e=f(".v-ls__row",s),t=e&&a&&f(`.v-ls__i[data-lvl="${a}"]`,e);if(!t)return;e.dataset.touched="1";const p=matchMedia("(prefers-reduced-motion: reduce)").matches,c=parseFloat(getComputedStyle(e).scrollPaddingLeft)||0;e.scrollTo({left:Math.max(0,Math.min(e.scrollWidth-e.clientWidth,t.offsetLeft-c)),behavior:p?"auto":"smooth"}),e.closest(".v-ls")?.scrollIntoView({block:"nearest",behavior:p?"auto":"smooth"})}r(cs,"goStrip");function os(){return o`<section class="v-hero v-hero--guest acc-rise" id="v-status" aria-labelledby="v-guest-h" style="${C("gold")}">
    <div class="v-hero__main">
      <div class="v-hero__head">
        <span class="v-hero__coin" aria-hidden="true">${x("gold",56,{label:false})}</span>
        <h2 class="v-hero__name v-hero__name--guest" id="v-guest-h">8 уровней статуса</h2>
        <p class="v-kicker">VIP-клуб RubUP</p>
      </div>
      <p class="v-guest__p">Рейкбек, кэшбек по пятницам и стейкинг. Уровень растёт с оборотом ставок во всех играх.</p>
      <div class="v-hero__acts">
        ${Z({label:"Войти через Telegram",icon:"telegram",size:"lg",href:"#/login?next=%2Fvip",attrs:{"data-auth-open":"","data-next":"/vip"}})}
      </div>
    </div>
  </section>`}r(os,"guestView");const F=r((s,a)=>({action:"v-info",label:`${a}: подробнее`,attrs:{"data-info":s}}),"infoBtn"),ws={rk:"rakeback",cb:"cashbackBlue",st:"staking",fr:"friendsPink",dep:"vip"};function I({kind:s,id:a,title:e,rate:t,amount:p,amountAttrs:c={},note:n,info:l,link:i,button:v}){const h=window.matchMedia("(max-width: 1023.98px)").matches,u=h&&s==="st"&&v?.action==="v-stake"?{...v,variant:"primary"}:v,M=l?o`<button type="button" class="v-bn__q"${m.attrs({"data-action":l.action,"aria-label":l.label,"aria-haspopup":"dialog",...l.attrs||{}})}>?</button>`:i?o`<a class="v-bn__q" href="${i.href}" aria-label="${i.label}">?</a>`:"",P=Ta(s,{className:"v-bn__scene"}),k=l?o`<span class="v-bn__art"${m.attrs({"data-action":l.action,"aria-hidden":"true",...l.attrs||{}})}>${P}</span>`:i?o`<a class="v-bn__art" href="${i.href}" tabindex="-1" aria-hidden="true">${P}</a>`:o`<span class="v-bn__art" aria-hidden="true">${P}</span>`;return o`<section class="${$("v-bn","v-bn6","v-bn9",`v-bn--${s}`)}" id="${a}" aria-labelledby="${a}-h">
    ${k}
    ${h?M:""}
    <div class="v-bn__hd"><h3 class="v-bn__t" id="${a}-h">${e}</h3>${!h&&(t||M)?o`<p class="v-bn__sub">${t?o`<span class="v-bn__rate">${t}</span>`:""}${M}</p>`:""}</div>
    <div class="v-bn__sum num"${m.attrs(c)}>${p}</div>
    ${n?o`<p class="v-bn__note">${n}</p>`:""}
    ${u?Z({size:"sm",variant:"secondary",...u,cls:$("v-bn__btn",u.cls)}):""}
  </section>`}r(I,"bonusTile");function rs(){const s=(d.authed?[ba(),$a(),fa(),_a()]:is()).filter(Boolean);return o`<section class="v-bonus-sec" aria-labelledby="v-bonus-h">
    <div class="v-sec-head"><h2 class="v-sec-head__t" id="v-bonus-h">Бонусы</h2></div>
    <div class="${$("v-bonus",!d.authed&&"v-bonus--guest")}" style="--n:${s.length};${Ba(s)}">${s}</div>${""}
  </section>`}r(rs,"bonusPanel");function is(){const s=d.levels[d.levels.length-1].rakeback,a={label:"Войти",href:"#/login?next=%2Fvip",attrs:{"data-auth-open":"","data-next":"/vip"}};return[I({kind:"rk",id:"v-rakeback",ic:"refresh",title:"Рейкбек",amount:`до ${w(s)}`,note:"в любой игре",info:F("rakeback","Рейкбек"),button:a}),I({kind:"cb",id:"v-cashback",ic:"percent",title:"Кэшбек",amount:"по пятницам",note:`часть минуса недели, 18:00${y}МСК`,info:F("cashback","Кэшбек"),button:a}),I({kind:"st",id:"v-staking",ic:"lock",title:"Стейкинг",amount:"каждый день",note:"доход с суммы в стейкинге",info:F("staking","Стейкинг"),button:a})]}r(is,"guestCards");function ba(){const{lv:s}=A(),a=d.a.rb.available||0,e=a>=1;return I({kind:"rk",id:"v-rakeback",ic:"refresh",title:"Рейкбек",rate:w(s.rakeback),amount:D(a),amountAttrs:{"data-rb-amount":true},note:"",info:F("rakeback",`Рейкбек ${b.pct(s.rakeback)}`),button:{label:e?"Забрать":"Копится",variant:e?"primary":"secondary",action:"v-rb-claim",disabled:!e}})}r(ba,"rakebackCard");function _a(){const s=d.a.cb,a=s.claimable||0,e=a>=1;return I({kind:"cb",id:"v-cashback",ic:"percent",title:"Кэшбек",rate:b.pct(s.rate),amount:D(e?a:s.preview||0,{approx:!e}),amountAttrs:{"data-cb-amount":true},note:e?"":"Начислим в пятницу",info:F("cashback","Кэшбек"),button:{label:e?"Забрать":"Копится",variant:e?"primary":"secondary",action:"v-cb-claim",disabled:!e}})}r(_a,"cashbackCard");const ea=r(s=>Number(s?.min)||100,"stMin");function $a(){const s=d.a.st,a=G(),e=s.can_add>=ea(s),t=oa(s);return I({kind:"st",id:"v-staking",ic:"lock",title:"Стейкинг",rate:a?Oa(a):"",amount:D(t.rub),amountAttrs:{"data-st-staked":true},note:t.rub>0?o`+${ra(t.day,{inline:true})} в${y}сутки`:`От ${m.money(ea(s),{ceil:true})}, доход раз в${y}сутки`,info:F("staking","Стейкинг"),button:{label:"Открыть",action:"v-stake",attrs:{"aria-haspopup":"dialog","data-mode":e?"put":"take"}}})}r($a,"stakeCard");function fa(){const s=d.a.ref||{},a=Math.max(0,s.available||0),e=!!s.can_take&&a>0,t=d.user?.ref_prog?.percent??s.percent;return I({kind:"fr",id:"v-friends",ic:"users",title:"Друзья",rate:t!=null?`${b.num(t)}${y}%`:"",amount:D(a),amountAttrs:{"data-ref-amount":true},note:"",info:F("friends","Друзья"),button:e?{label:"Забрать",variant:"primary",action:"v-ref"}:{label:"Пригласить",variant:"secondary",href:"#/friends"}})}r(fa,"refCard");const ka=["sbp","card","stars","usdt","ton"],ps={sbp:"СБП",card:"карту",stars:"звёзды",usdt:"крипту",ton:"крипту"};function ds(){const s=d.user?.topup||{},a=Number(s.bonus_pct)||0,e=s.promo_on&&Number(s.promo_pct)||0;if(a>0||e>0){const i=Math.max(a,e),v=Number(s.min)||0,h=[e>a?a>0?`по акции, обычно +${b.num(a)}${y}%`:"по акции":"",v?`при пополнении от ${b.rub(v)}`:"к каждому пополнению"].filter(Boolean);return{pct:i,note:o`<span data-fx-fixed="topup">${h.join(", ")}</span>`,method:null}}const t=d.depBonus||{},p=Math.max(0,...Object.values(t).map(i=>Number(i)||0));if(!(p>0))return null;const c=ka.filter(i=>Number(t[i])===p).concat(Object.keys(t).filter(i=>!ka.includes(i)&&Number(t[i])===p)),n=[...new Set(c.map(i=>ps[i]||i))],l=n.length>1?`${n.slice(0,-1).join(", ")} и${y}${n[n.length-1]}`:n[0];return{pct:p,note:`за ${l}`,method:c[0]||null}}r(ds,"depOffer");function xs(){const s=ds();if(!s)return"";const a=`#/wallet?tab=deposit${s.method?`&m=${encodeURIComponent(s.method)}`:""}`;return I({kind:"dep",id:"v-deposit",ic:"gift",title:"Бонус к пополнению",amount:`+${b.num(s.pct)}${y}%`,note:s.note,button:{label:"Пополнить",variant:"deposit",href:a}})}r(xs,"depCard");function vs(){const s=(d.a.st.top||[]).filter(a=>!a.you);return z&&(s.length<10||s.some(a=>/\*/.test(String(a.name))))?Qa.map(a=>({...a})):s.map(a=>({...a}))}r(vs,"topSource");function us(){const s=vs().sort((l,i)=>i.stake-l.stake),a=d.a.st.staked||0,e=s.slice(),t=e[e.length-1];a>0&&(!t||a>t.stake)&&(e.push({name:d.me,av:3,stake:a,you:true}),e.sort((l,i)=>i.stake-l.stake||(l.you?1:-1)),s.length&&e.length>s.length&&e.pop()),e.forEach((l,i)=>{l.rank=i+1});const p=e.find(l=>l.you)||null,c=e.filter(l=>!l.you).pop(),n=p||{name:d.me,av:3,stake:a,you:true,rank:Math.max(d.top?.rank||0,e.length+1),gap:c?Math.max(1,c.stake-a+1):0};return{list:e,me:n,inTop:!!p}}r(us,"topRows");function ya(s,a){return o`<table class="v-table v-table--top">
    <caption class="sr-only">Места с 4-го по ${s.length+3}-е</caption>
    <thead><tr><th scope="col" class="v-w-rank">Место</th><th scope="col">Игрок</th><th scope="col" class="ta-r v-w-sum">В стейкинге</th><th scope="col" class="ta-r v-col-day v-w-day">В день</th></tr></thead>
    <tbody>${s.map(e=>o`<tr class="${$(e.you&&"is-you")}">
      <td><span class="v-rank">${b.num(e.rank)}</span></td>
      <td><span class="v-who">${m.avatar({name:e.name,av:e.av,size:"sm",round:true})}<span class="v-who__n">${e.name}</span>${e.you?o`<span class="v-you">вы</span>`:""}</span></td>
      <td class="ta-r"><b class="v-num">${m.money(e.stake)}</b><span class="v-num-day">${a(e.stake)} в${y}день</span></td>
      <td class="ta-r v-col-day"><span class="v-num v-num--win">${a(e.stake)}</span></td>
    </tr>`)}</tbody>
  </table>`}r(ya,"topTable");function ga(){const{list:s,me:a,inTop:e}=us(),t=G()||0;return{list:s,me:a,inTop:e,perDay:r(c=>t?o`+${ra(c*t)}`:o`—`,"perDay"),pod:s.slice(0,3),rest:s.slice(3)}}r(ga,"topParts");function Ms(){const{list:s,me:a,inTop:e,perDay:t,pod:p,rest:c}=ga(),n=d.top?.holders,l=r((v,h)=>v?o`<div class="${$("v-pod",`v-pod--${h+1}`,v.you&&"is-you")}">
      <div class="v-pod__who">
        <span class="v-pod__av">${m.avatar({name:v.name,av:v.av,size:"lg",round:true})}</span>
        <span class="v-pod__name">${v.name}${v.you?o`<span class="v-you">вы</span>`:""}</span>
        <b class="v-pod__sum">${m.money(v.stake)}</b>
        <span class="v-pod__day">${t(v.stake)} в${y}день</span>
      </div>
      <div class="v-pod__base"><span>${h+1}</span></div>
    </div>`:o`<div class="v-pod v-pod--${h+1} is-empty" aria-hidden="true"><div class="v-pod__base"><span>${h+1}</span></div></div>`,"podEl"),i=a.gap?o`До ${s.length===10?"десятки":`${s.length}-го места`} не хватает <b>${m.money(a.gap)}</b>`:"";return o`<section class="panel v-top acc-rise" style="--i:4" id="v-top" aria-labelledby="v-top-h">
    <div class="v-sec-head">
      <h2 class="v-sec-head__t" id="v-top-h">Топ стейкинга</h2>
      ${z?Ja():""}
      ${c.length?o`<button type="button" class="v-top__all" data-action="v-top-all" aria-haspopup="dialog">Весь топ${m.icon("chevron-right",{size:16})}</button>`:""}
      ${n?o`<span class="v-sec-head__meta">${b.count(n,["человек","человека","человек"])} в стейкинге</span>`:""}
    </div>
    <div class="v-top__body">
      <div class="v-podium" role="list" aria-label="Первые три места">
        ${[1,0,2].map(v=>o`<div role="listitem" class="v-podium__slot">${l(p[v],v)}</div>`)}
      </div>
      ${c.length?o`<div class="v-top__table">${ya(c,t)}</div>`:""}
    </div>
    <div class="${$("v-me",e&&"is-in")}" role="group" aria-label="Ваше место в топе">
      <span class="v-rank v-rank--me">${a.stake>0?b.num(a.rank):"—"}</span>
      <span class="v-me__who">${m.avatar({name:d.me,av:3,size:"sm",round:true})}<span><b>Вы</b><small>${a.stake>0?`${b.num(a.rank)} место`:"пока не в стейкинге"}</small></span></span>
      ${a.stake>0?o`<span class="v-me__sum"><b>${m.money(a.stake)}</b><small>${t(a.stake)} в${y}день</small></span>`:""}
      <p class="v-me__txt">${a.stake<=0?o`Положите от ${m.money(ea(d.a.st),{ceil:true})} — и место появится в таблице.`:e?o`Вы в первой ${s.length===10?"десятке":"таблице"} по сумме в стейкинге.`:i}</p>
      ${Z({label:a.stake>0?"Добавить в стейкинг":"В стейкинг",size:"md",variant:e?"secondary":"primary",action:"v-stake",icon:"plus",cls:"v-me__btn",attrs:{"aria-haspopup":"dialog"}})}
    </div>
  </section>`}r(Ms,"topView");function ms(){if(!d?.a)return;const{rest:s,perDay:a}=ga();m.openModal({title:"Топ стейкинга",body:o`<div class="v-top v-top--modal">${ya(s,a)}</div>`}).el.classList.add("v-modal","v-modal--top")}r(ms,"openTop");function hs(s,a){const e=d.levels,t=m.icon("check",{size:14,sw:3}),p=r((c,n)=>n>=c.from,"has");return o`<table class="v-mx">
        <caption class="sr-only">Что даёт каждый уровень</caption>
        <thead><tr><th scope="col" class="v-mx__corner">Уровень<small>порог — оборот ставок</small></th>
          ${e.map((c,n)=>o`<th scope="col" class="${$("v-mx__lv",n===s&&"is-cur",c.key===a&&"is-focus")}" data-lvl-col="${c.key}" style="${C(c.key)}">
            ${n===s?o`<span class="v-mx__tag">вы здесь</span>`:""}
            ${x(c.key,44,{label:false})}<span class="v-mx__n">${g(c.key).name}</span><span class="v-mx__f">${c.from?`от ${E(c.from)}`:"с первой ставки"}</span>
          </th>`)}
        </tr></thead>
        <tbody>${T.map(c=>o`<tr>
          <th scope="row">${q(c.t)}${c.soon?o` <span class="v-soon">скоро</span>`:""}</th>
          ${e.map((n,l)=>o`<td class="${$(l===s&&"is-cur",n.key===a&&"is-focus")}">${c.rate?o`<b class="v-mx__rate">${w(n.rakeback)}</b><small class="v-mx__sub">${b.pct(n.rakeback)} комиссии</small>`:p(c,l)?c.soon?sa():o`<span class="v-mx__yes" role="img" aria-label="есть">${t}</span>`:o`<span class="v-mx__no" role="img" aria-label="нет">—</span>`}</td>`)}
        </tr>`)}</tbody>
      </table>`}r(hs,"levelsTable");function X(s){const a=d?.authed?A():null,e=a?a.idx:-1,t=d.levels,p=m.icon("check",{size:14,sw:3}),c=r((v,h)=>h>=v.from,"has"),n=a?a.lv.rakeback:t[0]?.rakeback||0,l=o`<div class="v-lv">
    ${a?o`<div class="v-lv__me" style="${C(a.key)}">
      ${x(a.key,44,{label:false})}
      <span class="v-lv__me-t"><span class="v-lv__me-l">Ваш уровень</span><b>${g(a.key).name}</b></span>
      <span class="v-lv__me-r">${a.next?o`оборот <b>${E(a.turnover)}</b> · до ${g(a.next.key).name} <b>${E(a.toNext)}</b>`:o`оборот <b>${E(a.turnover)}</b> · высший уровень`}</span>
    </div>`:""}
    <div class="v-lv__wrap">
      ${hs(e,s)}
      <ol class="v-lvc list-reset">
        ${t.map((v,h)=>o`<li class="${$("v-lvc__i",h===e&&"is-cur",v.key===s&&"is-focus")}" data-lvl-card="${v.key}" style="${C(v.key)}">
          <div class="v-lvc__hd">${x(v.key,40,{label:false})}<span class="v-lvc__nm"><b>${g(v.key).name}${h===e?o`<span class="v-mx__tag">вы здесь</span>`:""}</b><small>${v.from?`от ${E(v.from)} оборота`:"с первой ставки"}</small></span><span class="v-lvc__pct"><b class="num">${w(v.rakeback)}</b><small>рейкбек</small>${v.cashback!=null?o`<small class="v-lvc__cb">кэшбек ${b.pct(v.cashback)}</small>`:""}</span></div>${""}
          <ul class="v-lvc__perks list-reset">${T.filter(u=>c(u,h)).map(u=>o`<li class="${$(u.rate&&"is-hi")}"${u.soon?Y(' style="color:var(--text-3)"'):""}>${u.soon?U(18):p}<span>${u.rate?`Рейкбек ${w(v.rakeback)}`:q(u.t)}${u.soon?o` <span class="v-soon">скоро</span>`:""}</span></li>`)}</ul>
        </li>`)}
      </ol>
    </div>
    <p class="v-lv__note">${m.icon("info",{size:15})}<span>Уровень считается по обороту ставок во всех играх RubUP. Порог пройден — новый уровень открывается сразу. Рейкбек — ${w(n)} от ставки (${b.pct(n)} комиссии игр). Копится на счёте рейкбека.</span></p>
  </div>`,i=m.openModal({title:"Что дают уровни",body:l,size:"wide"});i.el.classList.add("v-modal","v-modal--levels"),s&&requestAnimationFrame(()=>{const v=f(`[data-lvl-card="${s}"]`,i.el),h=f(`[data-lvl-col="${s}"]`,i.el);(v&&v.offsetParent?v:h)?.scrollIntoView({block:v&&v.offsetParent?"start":"nearest",inline:"center"})})}r(X,"openLevels");function ta(s,a){const e=da||a;za(s,{a:d?.a||null,levels:d?.levels||[],rate:G(),refPct:d?.user?.ref_prog?.percent??d?.a?.ref?.percent},{onLevels:r(()=>X(d?.authed?A().key:null),"onLevels"),onInvite:r(()=>e?.navigate?.("/friends"),"onInvite"),onClaim:s==="rakeback"?()=>wa("rakeback",e):s==="cashback"?()=>wa("cashback",e):null,onStake:d?.authed?()=>xa(W,e):()=>e?.navigate?.("/login?next=%2Fvip")})}r(ta,"openInfo");function wa(s,a){if(!W)return;const e=f(s==="rakeback"?'[data-action="v-rb-claim"]':'[data-action="v-cb-claim"]',W);s==="rakeback"?N(W,a,e,()=>L.rakeback(a),t=>`Рейкбек ${m.money(t.amount)} зачислен на баланс`,"[data-rb-amount]"):N(W,a,e,()=>L.cashback(a),t=>`Кэшбек ${m.money(t.amount)} зачислен на баланс`,"[data-cb-amount]")}r(wa,"claimFromInfo");function xa(s,a,e){!d?.a||!s||Wa({st:d.a.st,rate:G(),mode:e==="take"?"take":"put",submit:r(async(t,p)=>(t==="put"?await L.stakePut(a,p):await L.stakeTake(a,p)).state,"submit"),gifts:Ua(a),onSync:r(t=>{if(!d||!s.isConnected)return;d.a=t;const p=scrollY;O(s,a,{still:true}),window.scrollTo(0,p)},"onSync"),onDone:r((t,p,c)=>{d.a=t;const n=scrollY;O(s,a,{still:true}),window.scrollTo(0,n),la(f("[data-st-staked]",s))},"onDone")})}r(xa,"openStake");const J=new Map;async function N(s,a,e,t,p,c){if(!((J.get(c)||0)>performance.now())){J.set(c,1/0);try{await Fa(e,async()=>{try{const n=await t();d.a=n.state;const l=scrollY;O(s,a,{still:true}),window.scrollTo(0,l),la(f(c,s))}catch(n){m.toast(Ra(n,"Не получилось, попробуйте еще раз"),{type:"error"})}})}finally{J.set(c,performance.now()+700)}}}r(N,"run");
