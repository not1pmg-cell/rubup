var za=Object.defineProperty;var r=(s,a)=>za(s,"name",{value:a,configurable:!0});import*as m from"../ui.js";import{bonusScene as ua}from"../components/bonus-scene.js";import{mountPagePerf as Aa}from"./_page-perf.js";import*as b from"../format.js";import*as Fa from"../store.js";import{vipMedal as P,VIP as j,VIP_ORDER as ha,medalFilesReady as Va}from"../vip-medal.js";import{renderTurn as Ra,ensureCss as Wa,skeletonPage as Na,errorView as Ba,humanMsg as Oa,busy as Da,startBars as Ya,bump as ma,ic as H,openBonusInfo as Ua,openStakeModal as ja,stakeRate as Ha,stakeTotal as ba,dayPctText as Ga,rbBetPct as Qa,incomeMoney as _a,bonusArt as na,tileMoney as Z,tileRowVars as Xa}from"./_account-kit.js";import{account as Ja,act as V,onAccount as Za,cashier as Ka,DEMO as W,demo as la,giftStake as as}from"./_account-data.js";import{pcSite as z,watchPc as ss,SITE as q}from"./_site-guest-a.js?v=hc677a7c961";const T=r((s,a)=>q?s:a,"siteT"),{html:l,raw:G,esc:es,cx:f,qs:k,qsa:ca,on:ts,btn:K,exampleMark:ns}=m,N=r(s=>`assets/img/icons0930/vip-${s}.webp`,"VIP_ART"),oa=r(()=>l`<header class="page-head v-head">
    <div class="v-head__row">
      <span class="v-head__art" aria-hidden="true"><img src="${N(128)}" srcset="${`${N(128)} 128w, ${N(256)} 256w, ${N(512)} 512w`}" sizes="(min-width: 768px) 48px, 40px" alt="" width="48" height="48" decoding="async" draggable="false"></span>
      <h1 class="page-head__title" id="page-title" tabindex="-1">VIP-клуб</h1>
    </div>
  </header>`,"HEAD"),ra={status:"v-status",rakeback:"v-rakeback",cashback:"v-cashback",staking:"v-staking",friends:"v-friends",top:"v-top"},M=" ",$a={rakeback:"rakeback",cashback:"cashback",staking:"staking",top:"staking"},w=[{t:"Рейкбек",from:0,rate:!0,s:"Рейкбек с первой ставки"},{t:"Эксклюзивное задание",soon:!0,from:0,s:"Экскл. задание"},{t:"Денежные бонусы",from:1,s:"Денежные бонусы"},{t:"Эксклюзивные промокоды",from:2,s:"Промокоды"},{t:"Эксклюзивные VIP-розыгрыши",from:2,s:"VIP-розыгрыши"},{t:"Спонтанные раздачи подарков",from:3,s:"Раздачи подарков"}],D=r((s=12)=>m.icon("clock",{size:s,sw:2.2,style:"background:none;color:var(--text-3);opacity:.8"}),"soonIc"),aa=r((s=14)=>l`<span class="v-mx__no" role="img" aria-label="скоро">${D(s)}</span>`,"soonCell");if(q)for(let s=w.length-1;s>=0;s--)w[s].soon&&w.splice(s,1);const ls=[{name:"Марина",av:5,stake:96500},{name:"Denis",av:1,stake:74e3},{name:"Кирилл",av:2,stake:61200},{name:"Ольга",av:7,stake:48e3},{name:"Артём",av:6,stake:40500},{name:"Sergey",av:1,stake:33e3},{name:"Никита",av:8,stake:27800},{name:"Алина",av:4,stake:24e3},{name:"Тимур",av:2,stake:21e3},{name:"Вика",av:5,stake:18e3}];let d=null,Y=null,fa=null;export async function render(s,a){const e=Ra(s,"vip");if(await Wa(["account","vip"]),e())return;const t=a.state.authed;m.render(s,Na(oa(),[{h:[380]},{cols:"1fr 1fr",h:[112,112]},{cols:"1fr 1fr",h:[112,112]},{h:[420]}]));let i,c=null,n=null,o=null;try{[i,c,n,o]=await Promise.all([a.api.vipLevels(),t?Ja(a):null,t?a.api.stake().catch(()=>null):null,t&&W?Ka(a).then(v=>v?.dep?.bonus||null).catch(()=>null):null])}catch(v){if(e())return;d=null,m.render(s,Ba(oa(),v));return}if(e())return;let p=0;if(W&&c&&c.st.per_day>0&&c.st.pending>=c.st.per_day)try{const v=await V.stakeIncome(a);c=v.state,p=v.amount||0}catch{}d={levels:i,a:c,authed:t,top:n?.top?{rank:n.top.rank,holders:n.top.holders}:null,apr:Number(n?.apr)||0,me:a.state.user?.first_name||"Вы",user:a.state.user||null,depBonus:o,tab:a.query.tab||null},U(s,a,{still:!!d.tab}),await Va()}r(render,"render");export function mount(s,a){Y=s,fa=a;const e=[Aa(s)];e.push(ss(()=>{d&&s.isConnected&&s.dataset.page==="vip"&&U(s,a,{still:!0})}));const t=r((n,o,p)=>e.push(ts(s,n,o,p)),"add"),i=r(n=>{if(!n.target.closest?.(".v-bonus"))return;const o=performance.now();[...ta.values()].some(p=>p>o)&&(n.preventDefault(),n.stopImmediatePropagation())},"shield");s.addEventListener("click",i,!0),e.push(()=>s.removeEventListener("click",i,!0)),t("click",'[data-action="v-rb-claim"]',(n,o)=>J(s,a,o,()=>V.rakeback(a),p=>`Рейкбек ${m.money(p.amount)} зачислен на баланс`,"[data-rb-amount]")),t("click",'[data-action="v-cb-claim"]',(n,o)=>J(s,a,o,()=>V.cashback(a),p=>`Кэшбек ${m.money(p.amount)} зачислен на баланс`,"[data-cb-amount]")),t("click",'[data-action="v-levels"]',(n,o)=>X(o.dataset.lvl||null)),t("click",'[data-action="v-mx-go"]',()=>us(s)),t("click",'[data-action="p3v-go"]',(n,o)=>Ms(o)),t("click",'[data-action="v-info"]',(n,o)=>va(o.dataset.info,a)),t("click",'[data-action="v-stake"]',(n,o)=>Ia(s,a,o.dataset.mode)),t("click",'[data-action="v-ref"]',(n,o)=>J(s,a,o,()=>V.refIncome(a),p=>`${m.money(p.amount)} дохода с друзей зачислены на баланс`,"[data-ref-amount]")),t("click",'[data-action="v-top-all"]',()=>zs()),t("click",'[data-action="v-ls-prev"]',()=>ya(s,-1)),t("click",'[data-action="v-ls-next"]',()=>ya(s,1)),t("click",'[data-action="v-ls-go"]',(n,o)=>$s(s,o.dataset.lvl)),t("keydown",".v-road__btn",(n,o)=>{n.key==="Escape"&&o.blur()});const c=r(n=>{n.key==="Escape"&&ca(".v-road__stop:hover",s).forEach(o=>{o.classList.add("is-quiet"),o.addEventListener("mouseleave",()=>o.classList.remove("is-quiet"),{once:!0})})},"onEsc");if(document.addEventListener("keydown",c),e.push(()=>document.removeEventListener("keydown",c)),d?.tab){const n=d.tab;d.tab=null;const o=r(()=>!!(d?.authed&&k(".v-road",s)?.offsetWidth),"club");if(n==="levels"||n==="perks"){const p=setTimeout(()=>{o()?X(E().key):n==="levels"&&X(null)},60);e.push(()=>clearTimeout(p))}else if(n==="cashback"){const p=setTimeout(()=>{s.isConnected&&s.dataset.page==="vip"&&va("cashback",a)},60);e.push(()=>clearTimeout(p))}else if(Object.hasOwn(ra,n)&&s.querySelector(`#${ra[n]}`))e.push(os(s,ra[n]));else if(n==="friends")a.navigate("/friends",{replace:!0});else if($a[n]){const p=setTimeout(()=>{s.isConnected&&s.dataset.page==="vip"&&va($a[n],a)},60);e.push(()=>clearTimeout(p))}}if(d?.a&&W){e.push(Za(o=>{if(!d?.a)return;const p=Math.round((d.a.rb?.available||0)*100);d.a=o,p!==Math.round((o.rb.available||0)*100)&&ea(s,"#v-rakeback",Ma())}));const n=r(o=>[o.cb.claimable>=1,Math.round((o.cb.claimable||0)*100),o.ref.can_take&&o.ref.available>0,Math.round((o.ref.available||0)*100),ba(o.st).rub],"sig");e.push(la.on("sync",o=>{if(!d?.a||!o||!s.isConnected)return;const p=n(d.a),v=n(o);d.a=o,(p[0]!==v[0]||p[1]!==v[1])&&ea(s,"#v-cashback",Pa()),(p[2]!==v[2]||p[3]!==v[3])&&ea(s,"#v-friends",Ta()),p[4]!==v[4]&&ea(s,"#v-staking",Sa())}))}return e.push(()=>m.closeAllModals()),()=>e.forEach(n=>n())}r(mount,"mount");export function onCurrency(s,a){if(!d){render(s,a);return}const e=scrollY;U(s,a,{still:!0}),window.scrollTo(0,e)}r(onCurrency,"onCurrency");function E(){const{levels:s,a}=d,e=a?.level||"novice",t=Math.max(0,s.findIndex(v=>v.key===e)),i=s[t],c=s[t+1]||null,n=a?.turnover??0,o=c?Math.max(0,Math.min(1,(n-i.from)/(c.from-i.from))):1,p=c?Math.max(0,c.from-n):0;return{key:e,idx:t,lv:i,next:c,turnover:n,p:o,toNext:p}}r(E,"levelState");const y=r(s=>j[s]||j.novice,"V"),C=r(s=>`--lvl:var(--lvl-${j[s]?s:"novice"})`,"coinVars");function sa(){return Ha(d.a?.st,W&&la.STAKE_DAY>0?la.STAKE_DAY:d.apr>0?d.apr/100/365:0)}r(sa,"dayRate");const x=r(s=>`${b.num(Qa(s),2,0)}${M}%`,"betPct"),L=r(s=>m.money(s),"turnoverMoney");function A(s){return Fa.get().currency!=="RUB"?m.money(s,{compact:!0}):s>=1e6?`${b.num(s/1e6,1,0)}${M}млн${M}₽`:b.rub(s)}r(A,"compactRub");const I=r(s=>G(es(s).replace(/(\S+-\S+)/g,'<span class="v-nw">$1</span>')),"nw");function U(s,a,{still:e}={}){m.render(s,l`${oa()}
    <div class="${f("acc vip",e&&"is-still")}">
      ${d.authed?"":ks()}${""}
      <div class="${f("v9",d.authed&&"is-club")}">${""}
        ${d.authed?rs():Ss()}
        ${(d.authed&&z())?ws():""}${""}
        ${z()?"":bs()}${""}
        ${d.authed?ds():""}
        ${d.authed?Ts():""}
        ${z()?Ps():""}${""}
      </div>
      ${""}${""}
    </div>`),Ya(s),_s(s),cs(s),xs(s)}r(U,"paint");function cs(s){const a=k(".v-road__stops",s);if(!a)return;const e=r(()=>{if(!a.isConnected||a.dataset.touched||a.scrollWidth<=a.clientWidth+1)return;const t=k(".v-road__stop.is-cur",a);if(!t)return;const c=(t.previousElementSibling||t).offsetLeft-(parseFloat(getComputedStyle(a).scrollPaddingLeft)||0);a.scrollLeft=Math.max(0,Math.min(a.scrollWidth-a.clientWidth,c))},"place");["pointerdown","touchstart","wheel","keydown"].forEach(t=>a.addEventListener(t,()=>{a.dataset.touched="1"},{passive:!0,once:!0})),requestAnimationFrame(()=>requestAnimationFrame(e)),document.fonts?.ready?.then(()=>requestAnimationFrame(e)).catch(()=>{})}r(cs,"placeRoad");function ea(s,a,e){const t=k(a,s);if(!t)return;const i=document.createElement("template");i.innerHTML=String(e);const c=i.content.firstElementChild;c&&(c.classList.remove("acc-rise"),t.replaceWith(c))}r(ea,"swap");function os(s,a){if(!a)return()=>{};const e=r(()=>s.querySelector(`#${CSS.escape(a)}`),"find"),t=location.hash;let i=!1;const c=new Set,n=new Set,o=["wheel","touchstart","keydown","mousedown"],p=r(()=>{i=!0,c.forEach(clearTimeout),c.clear(),n.forEach(cancelAnimationFrame),n.clear(),o.forEach($=>removeEventListener($,p))},"stop"),v=r(()=>!i&&s.isConnected&&location.hash===t,"current"),h=r(($,F)=>{const O=setTimeout(()=>{c.delete(O),v()?$():p()},F);return c.add(O),O},"later"),u=r($=>{const F=requestAnimationFrame(()=>{n.delete(F),v()?$():p()});n.add(F)},"frame");o.forEach($=>addEventListener($,p,{passive:!0}));const g=r(()=>{if(!v())return;const $=e();if(!$)return;const F=parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--header-h"))||72,O=Math.max(0,Math.round($.getBoundingClientRect().top+scrollY-F-16));Math.abs(scrollY-O)>2&&window.scrollTo({top:O,behavior:"instant"})},"place"),S=document.fonts?.ready||Promise.resolve();let _;return Promise.race([S,new Promise($=>{_=h($,1500)})]).then(()=>{if(clearTimeout(_),c.delete(_),!v()){p();return}u(()=>u(()=>{g();const $=e()?.querySelector("h2, h3");$&&($.hasAttribute("tabindex")||$.setAttribute("tabindex","-1"),$.focus({preventScroll:!0})),[120,350,800,1500,2500].forEach(F=>h(g,F)),h(p,2700)}))}),p}r(os,"goToSection");function rs(){const{key:s,lv:a,next:e,turnover:t,p:i,toNext:c}=E(),n=y(s),o=e?y(e.key):null;return l`<section class="v-hero acc-rise acc-bars" id="v-status" aria-labelledby="v-status-h" style="${C(s)};--lvl-next:var(--lvl-${e?e.key:s})">
    <div class="v-hero__main">
      <div class="v-hero__head">
        <span class="v-hero__coin" aria-hidden="true">${P(s,56,{label:!1})}</span>
        <p class="v-hero__eye" aria-hidden="true"><span class="v-nw">VIP-статус</span><span class="v-hero__eye-sep"> · </span><span class="v-nw">уровень ${n.n} из 8</span></p>${""}
        <h2 class="v-hero__name" id="v-status-h">${n.name}</h2>
        <p class="v-kicker"><span>Уровень ${n.n} из 8</span><span class="v-kicker__sep" aria-hidden="true"> · </span><span class="v-kicker__turn">оборот <b>${L(t)}</b></span></p>
        ${""}
        <div class="v-hero__now" aria-label="Ваш уровень даёт">
          ${""}
          <span class="v-hero__chip v-hero__chip--rk v-hero__chip--art">${na("rakeback",32,"v-hero__chip-art")}Рейкбек <b class="num">${x(a.rakeback)}</b></span>
          ${a.cashback!=null?l`<span class="v-hero__chip v-hero__chip--cb v-hero__chip--art">${na("cashback",32,"v-hero__chip-art")}Кэшбек <b class="num">${b.pct(a.cashback)}</b></span>`:""}
        </div>
        <span class="v-hero__all">${pa("Все уровни")}</span>
      </div>
      <div class="v-prog">
        <div class="v-prog__hd" aria-hidden="true">
          <span class="v-prog__turn"><small>Оборот ставок</small><b class="num">${L(t)}</b></span>
          ${e?l`<span class="v-prog__nx"><span class="v-prog__nxt"><small>до ${o.name}</small><b class="num">${L(c)}</b></span><span class="v-prog__nxc">${P(e.key,40,{label:!1})}</span></span>`:l`<span class="v-prog__max">Высший уровень</span>`}
        </div>
        <div class="v-progress__track" role="progressbar" aria-label="${e?`Прогресс до уровня ${o.name}`:"Максимальный уровень"}" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${Math.round(i*100)}">
          <span class="v-progress__bar" style="width:${(i*100).toFixed(1)}%"></span>
          <span class="v-progress__dot" style="left:${(i*100).toFixed(1)}%" aria-hidden="true"></span>
        </div>
        <p class="v-prog__to">${e?l`до ${o.name} — ещё <b>${L(c)}</b> оборота`:l`Высший уровень`}</p>${""}
        <div class="v-prog__ends"><span><i>${n.name}</i><i><span class="v-prog__ends-f">${L(a.from)}</span><span class="v-prog__ends-s">${A(a.from)}</span></i></span><span>${e?l`<i>${o.name}</i><i><span class="v-prog__ends-f">${L(e.from)}</span><span class="v-prog__ends-s">${A(e.from)}</span></i>`:""}</span></div>${""}
        ${e?is(a,e):""}
      </div>
      ${ps(s)}
    </div>
  </section>`}r(rs,"statusView");function ia(s){const a=w.filter(i=>i.from===s&&!i.soon);if(a.length)return{fresh:!0,text:a.slice(0,2).map(i=>i.s).join(" и ")};const e=d.levels[s],t=d.levels[s-1];return s===d.levels.length-1?{fresh:!1,text:"Максимальный рейкбек"}:{fresh:!1,text:t&&t.cashback!=null&&e.cashback>t.cashback?"Выше рейкбек и кэшбек":"Выше рейкбек"}}r(ia,"levelGain");const ka=r(()=>l`<span class="v-new">новое</span>`,"newTag");function is(s,a){const e=d.levels.indexOf(a),t=a.cashback!=null&&(s.cashback==null||a.cashback>s.cashback),i=w.find(n=>!n.rate&&n.from===e),c=ia(e);return l`<button type="button" class="v-nl" data-action="v-levels" data-lvl="${a.key}" aria-haspopup="dialog" style="${C(a.key)}">
    <span class="v-nl__coin" aria-hidden="true">${P(a.key,48,{label:!1})}</span>
    <span class="v-nl__t">
      <small>Следующий уровень</small><b>${y(a.key).name}</b>
      <span class="v-nl__p"><span class="v-nw">Рейкбек <span class="is-up">${x(a.rakeback)}</span></span><span class="v-nl__was"> вместо ${x(s.rakeback)}</span>${t?l` <span class="v-nw v-nl__cb"><span class="v-nl__dot">· </span>кэшбек <span class="is-up">${b.pct(a.cashback)}</span></span>`:""}</span>${""}
      <span class="v-nl__p v-nl__p--new">${i?l`${ka()}<span class="v-nl__s">${i.s}</span><span class="v-nl__f">${i.t}</span>`:l`<span>${c.text}</span>`}</span>
    </span>
    ${m.icon("chevron-right",{size:18})}
  </button>`}r(is,"nextTile");function ps(s){const a=ha.indexOf(s),e=m.icon("check",{size:12,sw:3}),t=m.icon("plus",{size:12,sw:3}),i=d.levels;return l`<div class="v-road">
    <h3 class="v-road__h">Путь уровней</h3>
    <ol class="v-road__stops list-reset" aria-label="Путь уровней" style="--ci:${Math.max(0,a)}">
      ${ha.map((c,n)=>{const o=i[n]||null,p=ia(n),v=n<=a,h=`v-road-pop-${c}`,u=w.filter(_=>!_.rate&&_.from<=n).sort((_,$)=>+!!_.soon-+!!$.soon||$.from-_.from),g=u.length>4?u.slice(0,3):u,S=u.length-g.length;return l`<li class="${f("v-road__stop",n<a&&"is-past",n===a&&"is-cur",n>a&&"is-next",n<2&&"is-l",n>5&&"is-r")}" style="${C(c)}">
          <button type="button" class="v-road__btn" data-action="v-levels" data-lvl="${c}" aria-haspopup="dialog" aria-describedby="${h}"${n===a?G(' aria-current="step"'):""} aria-label="${y(c).name}${n>a?T(" (еще не открыт)"," (ещё не открыт)"):""}: ${T("что дает уровень","что даёт уровень")}${""}">
            <span class="v-road__coin">${n===a?l`<span class="v-road__tag">вы здесь</span>`:""}${P(c,n===a?76:56,{label:!1})}${n>a?l`<span class="v-road__lock" aria-hidden="true">${H("lock",10)}</span>`:""}</span>
            <span class="v-road__nm">${y(c).name}</span>
            <span class="v-road__from">${o&&o.from?l`<span class="v-road__ot">от </span>${L(o.from)}`:"с первой ставки"}</span>${""}
            <span class="v-road__g">${v?e:t}<span>${I(p.text)}</span></span>${""}
          </button>
          ${o?l`<div class="v-road__pop" id="${h}" role="tooltip">
            <div class="v-road__ph">${P(c,32,{label:!1})}<span><b>${y(c).name}</b><small>${o.from?`от ${L(o.from)} оборота`:"с первой ставки"}</small></span></div>
            <div class="v-road__nums"><span><small>Рейкбек</small><b class="num">${x(o.rakeback)}</b></span>${o.cashback!=null?l`<span><small>Кэшбек</small><b class="num">${b.pct(o.cashback)}</b></span>`:""}</div>
            ${u.length?l`<ul class="v-road__pl list-reset">
              ${g.map(_=>l`<li>${_.soon?l`<span class="v-road__ok" style="background:none">${D(10)}</span>`:_.from===n?ka():l`<span class="v-road__ok">${e}</span>`}<span>${I(_.t)}${_.soon?l` <span class="v-soon">скоро</span>`:""}</span></li>`)}
              ${S?l`<li><span class="v-road__ok">${e}</span><span>${T("и еще","и ещё")}${""} ${b.count(S,["привилегия","привилегии","привилегий"])}</span></li>`:""}
            </ul>`:""}
            <span class="v-road__more">Подробнее${m.icon("chevron-right",{size:14})}</span>
          </div>`:""}
        </li>`})}
    </ol>
  </div>`}r(ps,"road");function ds(){const{key:s,idx:a,lv:e,next:t}=E(),i=t?a+1:-1,c=l`<span class="v-pk__yes" role="img" aria-label="есть">${m.icon("check",{size:14,sw:3})}</span>`,n=l`<span class="v-pk__no" role="img" aria-label="нет">—</span>`,o=r((u,g)=>l`<span class="${f("v-pk__c",g&&"is-up")}">${u}</span>`,"cell"),p=[{t:"Рейкбек",now:x(e.rakeback),nx:t?x(t.rakeback):null,up:t&&t.rakeback>e.rakeback},e.cashback!=null?{t:"Кэшбек",now:b.pct(e.cashback),nx:t&&t.cashback!=null?b.pct(t.cashback):null,up:t&&t.cashback>e.cashback}:null,...w.filter(u=>!u.rate&&(t?u.from===i:u.from<=a)).map(u=>({t:l`${I(u.t)}${u.soon?l` <span class="v-soon">скоро</span>`:""}`,now:u.soon?aa():u.from<=a?c:n,nx:t?u.soon?aa():c:null,up:!!t&&!u.soon}))].filter(Boolean),v=t?w.filter(u=>!u.rate&&u.from<=a).length:0;v&&p.push({t:`${T("Еще","Ещё")} ${b.count(v,["привилегия","привилегии","привилегий"])}`,now:c,nx:c});const h=r(u=>l`<span class="v-pk__hc">${P(u,20,{label:!1})}<span>${y(u).name}</span></span>`,"head");return l`<section class="v-pk acc-rise" id="v-perks" aria-labelledby="v-pk-h">
    <div class="v-pk__top">
      ${t?l`<span class="v-pk__coin" aria-hidden="true">${P(t.key,44,{label:!1})}</span>`:""}
      <h2 class="v-pk__h" id="v-pk-h">${t?l`Что даст ${y(t.key).name}`:T("Ваш уровень дает","Ваш уровень даёт")}</h2>${""}
      ${pa("Все уровни")}
    </div>
    <div class="${f("v-pk__grid",!t&&"is-max")}" role="table" aria-label="${t?`Сейчас и на уровне ${y(t.key).name}`:"Привилегии уровня"}">
      <div class="v-pk__r v-pk__r--h" role="row"><span role="columnheader" class="v-pk__t"></span><span role="columnheader">${h(s)}</span>${t?l`<span role="columnheader">${h(t.key)}</span>`:""}</div>
      ${p.map(u=>l`<div class="${f("v-pk__r",u.up&&"is-new")}" role="row"><span role="rowheader" class="v-pk__t">${u.t}</span><span role="cell">${o(u.now)}</span>${t?l`<span role="cell">${o(u.nx??n,u.up)}</span>`:""}</div>`)}
    </div>
  </section>`}r(ds,"perksView");const pa=r((s="Уровни")=>l`<button type="button" class="v-lvbtn" data-action="v-levels" aria-haspopup="dialog">${s}${m.icon("chevron-right",{size:16})}</button>`,"levelsBtn");function us(s){const a=k(".p3v-mx",s)||k(".p3v-lv",s);if(!a||!a.offsetHeight){X(d?.authed?E().key:null);return}const e=parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--header-h"))||72,t=matchMedia("(prefers-reduced-motion: reduce)").matches;window.scrollTo({top:Math.max(0,Math.round(a.getBoundingClientRect().top+scrollY-e-16)),behavior:t?"auto":"smooth"});const i=k("#p3v-mx-h, #p3v-lv-h",a);i&&(i.hasAttribute("tabindex")||i.setAttribute("tabindex","-1"),i.focus({preventScroll:!0}))}r(us,"goMatrix");const Q=document.documentElement.classList.contains("rb-site");function hs(s){const a=m.icon("check",{size:12,sw:3});return l`<ul class="ph-perks list-reset" aria-label="Привилегии уровня">${w.filter(e=>!e.rate).map(e=>{const t=e.from<=s;return l`<li class="${f("ph-perks__i",t?"is-on":"is-off")}"><span class="ph-perks__ic" aria-hidden="true">${t?e.soon?D(12):a:H("lock",12)}</span><span class="ph-perks__t">${I(e.s&&!e.s.includes(".")?e.s:e.t)}${t&&e.soon?l` <span class="v-soon">скоро</span>`:""}<span class="sr-only">${t?e.soon?": скоро":": есть":": на следующих уровнях"}</span></span></li>`})}</ul>`}r(hs,"phPerks");const ga=[["Как растет уровень?","Уровень растет с оборотом ставок во всех играх. Порог каждого уровня указан на его карточке."],["Что такое рейкбек?","Часть комиссии игр возвращается вам в любой игре, выиграли вы или нет. Рейкбек копится сразу после каждой ставки, забрать его можно кнопкой «Забрать» в любой момент, деньги сразу на балансе. Выше уровень, больше процент."],["Когда приходит кэшбек?","Каждую пятницу в 18:00 МСК, если неделя закончилась в минусе. Считается от чистого проигрыша недели: ставки минус выигрыши. Неделя в плюсе: кэшбека нет."],["Где забрать бонусы?","Рейкбек, кэшбек, доход с друзей и стейкинг собраны в разделе «Бонусы» и в блоке «Бонусы» на этой странице."],["На каких условиях действуют бонусы?","Бонусы, промокоды, кэшбек, рейкбек, подарки за пополнение и стейкинг действуют на условиях, показанных при их начислении. Если платеж возвращен или оспорен, бонусы и призы, полученные за него, отменяются (Правила, п. 2.6)."]];function ms(){return l`<section class="ph-faq" aria-labelledby="ph-faq-h">
    <h2 class="ph-faq__h" id="ph-faq-h">Частые вопросы</h2>
    ${ga.map(([s,a])=>l`<details class="ph-faq__i"><summary class="ph-faq__q">${s}</summary><p class="ph-faq__a">${a}</p></details>`)}
  </section>`}r(ms,"phFaq");function bs(){const s=d.authed?E().idx:-1,a=m.icon("check",{size:12,sw:3}),e=r(t=>b.count(t,["привилегия","привилегии","привилегий"]),"extra");return l`<section class="v-ls acc-rise" id="v-levels" aria-labelledby="v-ls-h">
    <div class="v-ls__top">
      <h2 class="v-pk__h" id="v-ls-h">Что дают уровни</h2>
      <span class="v-ls__nav">
        <button type="button" class="v-ls__arr" data-action="v-ls-prev" aria-label="Предыдущие уровни">${m.icon("chevron-left",{size:18})}</button>
        <button type="button" class="v-ls__arr" data-action="v-ls-next" aria-label="Следующие уровни">${m.icon("chevron-right",{size:18})}</button>
      </span>
    </div>
    <ol class="v-ls__row list-reset" tabindex="0" aria-label="Уровни VIP: листайте вбок">
      ${d.levels.map((t,i)=>{const c=j[t.key]?t.key:"novice",n=w.filter(u=>!u.rate&&u.from===i),o=n.slice(0,1),p=w.filter(u=>!u.rate&&u.from<i).length+n.length-o.length,v=s>=0&&i>s,h=i>0&&!o.length?d.levels[i-1]:null;return l`<li class="${f("v-ls__i",i===s&&"is-cur",s>=0&&i<s&&"is-past",v&&"is-next")}" style="${C(c)}" data-lvl="${c}"${i===s?G(' aria-current="step"'):""}>
          <div class="v-ls__hd">
            <span class="v-ls__coin" aria-hidden="true">${P(c,44,{label:!1})}${v?l`<span class="v-ls__lock">${H("lock",10)}</span>`:""}</span>
            <span class="v-ls__nm"><b>${y(c).name}</b><small>${t.from?`от ${L(t.from)}`:"с первой ставки"}</small></span>
            ${i===s?l`<span class="v-ls__tag">вы здесь</span>`:""}
          </div>
          <div class="v-ls__nums">
            <span class="v-ls__n"><small>Рейкбек</small><b class="num">${x(t.rakeback)}</b></span>
            ${t.cashback!=null?l`<span class="v-ls__n"><small>Кэшбек</small><b class="num">${b.pct(t.cashback)}</b></span>`:""}
          </div>
          ${""}
          <ul class="v-ls__perks list-reset">
            ${o.map(u=>l`<li class="is-new">${u.soon?D():a}<span>${I(u.t)}${u.soon?l` <span class="v-soon">скоро</span>`:""}</span></li>`)}
            ${!o.length&&h?l`<li class="is-new">${a}<span>${h.cashback!=null&&t.cashback>h.cashback?"Выше рейкбек и кэшбек":"Выше рейкбек"}</span></li>`:""}
            ${p?l`<li>${a}<span>${o.length||h?`${T("и еще","и ещё")} ${e(p)}`:`Все ${e(p)} прошлых уровней`}${""}</span></li>`:""}
          </ul>
        </li>`})}
    </ol>
  </section>`}r(bs,"levelStrip");function _s(s){const a=k(".v-ls__row",s);if(!a)return;const e=r(()=>{const c=a.scrollWidth-a.clientWidth,n=k('[data-action="v-ls-prev"]',s),o=k('[data-action="v-ls-next"]',s);n&&(n.disabled=a.scrollLeft<=2),o&&(o.disabled=a.scrollLeft>=c-2)},"sync"),t=r(()=>{if(!a.isConnected||!a.clientWidth)return;const c=k(".v-ls__i.is-cur",a);if(!a.dataset.touched&&c&&a.scrollWidth>a.clientWidth+1){const n=parseFloat(getComputedStyle(a).scrollPaddingLeft)||0,o=Math.max(0,Math.min(a.scrollWidth-a.clientWidth,c.offsetLeft-n));a.style.scrollSnapType="none",a.scrollLeft=o,a.dataset.want=String(Math.round(a.scrollLeft)),requestAnimationFrame(()=>{a.style.scrollSnapType=""})}e()},"place");["pointerdown","touchstart","wheel","keydown"].forEach(c=>a.addEventListener(c,()=>{a.dataset.touched="1"},{passive:!0,once:!0})),a.addEventListener("scroll",()=>{!a.dataset.touched&&a.dataset.want&&Math.abs(a.scrollLeft-+a.dataset.want)>2?t():e()},{passive:!0});const i=r(()=>requestAnimationFrame(()=>requestAnimationFrame(t)),"twice");if(i(),document.fonts?.ready?.then(i).catch(()=>{}),typeof ResizeObserver=="function"){let c=a.clientWidth;const n=new ResizeObserver(()=>{if(!a.isConnected){n.disconnect();return}a.clientWidth!==c&&(c=a.clientWidth,t())});n.observe(a)}}r(_s,"placeStrip");function ya(s,a){const e=k(".v-ls__row",s),t=e&&k(".v-ls__i",e);if(!t)return;e.dataset.touched="1";const i=parseFloat(getComputedStyle(e).columnGap)||0,c=t.offsetWidth+i,n=Math.max(1,Math.floor((e.clientWidth-(parseFloat(getComputedStyle(e).scrollPaddingLeft)||0))/c)),o=matchMedia("(prefers-reduced-motion: reduce)").matches;e.scrollBy({left:a*n*c,behavior:o?"auto":"smooth"})}r(ya,"stepStrip");function $s(s,a){const e=k(".v-ls__row",s),t=e&&a&&k(`.v-ls__i[data-lvl="${a}"]`,e);if(!t)return;e.dataset.touched="1";const i=matchMedia("(prefers-reduced-motion: reduce)").matches,c=parseFloat(getComputedStyle(e).scrollPaddingLeft)||0;e.scrollTo({left:Math.max(0,Math.min(e.scrollWidth-e.clientWidth,t.offsetLeft-c)),behavior:i?"auto":"smooth"}),e.closest(".v-ls")?.scrollIntoView({block:"nearest",behavior:i?"auto":"smooth"})}r($s,"goStrip");const fs=r(()=>z(),"gbPc");function ks(){if(!fs())return"";const s=d.levels||[],a=s.map(h=>Number(h.rakeback)).filter(h=>h>0),e=s.map(h=>Number(h.cashback)).filter(h=>h>0),t=a.length?x(Math.max(...a)):"",i=m.icon("check",{size:12,sw:3}),c=m.icon("chevron-right",{size:16}),n=r(h=>b.count(h,["привилегия","привилегии","привилегий"]),"extra"),o=[["rakeback",t?`до ${t}`:"Рейкбек","рейкбек в любой игре"],["cashback",e.length?`до ${b.pct(Math.max(...e))}`:"Кэшбек","кэшбек по пятницам"],["staking","Каждый день","доход от стейкинга"]],p=r(h=>{const u=w.filter(_=>_.from===h),g=w.filter(_=>!_.rate&&_.from<h).length,S=u.length?u.map(_=>l`<li class="${f(_.soon&&"is-soon")}">${_.soon?D(12):i}<span>${I(_.rate?_.s:_.t)}${_.soon?l` <span class="v-soon">скоро</span>`:""}</span></li>`):[l`<li>${i}<span>${ia(h).text}</span></li>`];return g&&S.push(l`<li class="is-kept">${i}<span>и еще ${n(g)}</span></li>`),S},"perks"),v=[{kind:"rk",info:"rakeback",t:"Рейкбек",v:t?`до ${t}`:"В любой игре",n:"от ставок в любой игре"},{kind:"cb",info:"cashback",t:"Кэшбек",v:"По пятницам",n:`часть минуса недели, 18:00${M}МСК`},{kind:"st",info:"staking",t:"Стейкинг",v:"Каждый день",n:"доход с суммы в стейкинге"}];return l`<section class="gbp gbp--vip" aria-labelledby="gbp-vip-h">
    <div class="gbp-hero">
      <div class="gbp-hero__txt">
        <p class="gbp-eye">VIP-клуб RubUP</p>
        <h2 class="gbp-h" id="gbp-vip-h">${b.count(s.length||8,["уровень","уровня","уровней"])} статуса</h2>
        <p class="gbp-p">Рейкбек, кэшбек по пятницам и стейкинг. Уровень растет с оборотом ставок во всех играх, новый открывается сразу.</p>
        <ul class="gbp-facts list-reset">${o.map(([h,u,g])=>l`<li class="gbp-fact"><span class="gbp-fact__art" aria-hidden="true">${na(h,52,"","52px")}</span><span class="gbp-fact__t"><b class="num">${u}</b><small>${g}</small></span></li>`)}</ul>
        <div class="gbp-acts">
          ${K({label:"Войти через Telegram",icon:"telegram",size:"xl",iconSize:22,cls:"gbp-cta",href:"#/login?next=%2Fvip",attrs:{"data-auth-open":"","data-next":"/vip"}})}
          <p class="gbp-note">Тот же аккаунт, что в @rubup: уровень и бонусы общие</p>
        </div>
      </div>
      <div class="gbp-hero__art" aria-hidden="true"><span class="gbp-stage"><img src="${N(512)}" srcset="${`${N(256)} 256w, ${N(512)} 512w`}" sizes="(min-width: 1440px) 340px, 24vw" alt="" width="340" height="340" decoding="async" draggable="false"></span></div>
    </div>
    <section class="gbp-sec" aria-labelledby="gbp-lv-h">
      <div class="gbp-sec__hd">
        <div><h2 class="gbp-sec__h" id="gbp-lv-h">Что дают уровни</h2><p class="gbp-sec__sub">Нажмите на уровень, чтобы увидеть все привилегии</p></div>
        <span class="p3v-lv__acts">${ys()}<button type="button" class="gbp-more" data-action="v-levels" aria-haspopup="dialog">Сравнить уровни${c}</button></span>${""}
      </div>
      ${wa(-1)}${""}
    </section>
    <section class="gbp-sec" aria-labelledby="gbp-bn-h">
      <div class="gbp-sec__hd"><h2 class="gbp-sec__h" id="gbp-bn-h">Бонусы клуба</h2></div>
      <div class="gbp-bn">${v.map(h=>l`<article class="gbp-bn__i gbp-bn__i--${h.kind}">
        <span class="gbp-bn__art" aria-hidden="true">${ua(h.kind,{className:"gbp-bn__scene",sizes:"(min-width: 1440px) 280px, 20vw"})}</span>
        <h3 class="gbp-bn__t">${h.t}</h3>
        <p class="gbp-bn__v num">${h.v}</p>
        <p class="gbp-bn__n">${h.n}</p>
        <button type="button" class="gbp-bn__q" data-action="v-info" data-info="${h.info}" aria-haspopup="dialog">Подробнее${c}</button>
      </article>`)}</div>
    </section>
  </section>`}r(ks,"gbVip");function gs(s,a,e){const t=j[s.key]?s.key:"novice",i=a===e,c=e>=0&&a<e,n=e>=0&&a>e,o=i?E():null,p=m.icon("check",{size:12,sw:3}),v=n?H("lock",11):p,h=w.filter($=>!$.rate&&$.from===a),u=w.filter($=>!$.rate&&$.from<a).length,g=a>0?d.levels[a-1]:null,S=a===0?"Рейкбек с первой ставки":g&&g.cashback!=null&&s.cashback>g.cashback?"Выше рейкбек и кэшбек":a===d.levels.length-1?"Максимальный рейкбек":"Выше рейкбек",_=h.length?h.map($=>l`<li class="${f("p3v-pk",n?"is-off":"is-on")}"><span class="p3v-pk__ic" aria-hidden="true">${v}</span><span class="p3v-pk__t">${I($.t)}</span></li>`):[l`<li class="${f("p3v-pk",n?"is-off":"is-on")}"><span class="p3v-pk__ic" aria-hidden="true">${v}</span><span class="p3v-pk__t">${S}</span></li>`];return u&&_.push(l`<li class="p3v-pk is-kept"><span class="p3v-pk__ic" aria-hidden="true">${p}</span><span class="p3v-pk__t">и еще ${b.count(u,["привилегия","привилегии","привилегий"])}</span></li>`),l`<li class="${f("p3v-lc","p3v-lc6","p3v-lc7",i&&"is-cur",c&&"is-past",n&&"is-lock")}" style="${C(t)}" data-lvl="${t}"${i?G(' aria-current="step"'):""}>
    <button type="button" class="p3v-lc__hit" data-action="v-levels" data-lvl="${t}" aria-haspopup="dialog" aria-label="${y(t).name}${n?" (еще не открыт)":""}: что дает уровень"></button>
    <span class="${f("p3v-lc__from",i&&"is-cur")}">${i?"Вы здесь":l`${n?H("lock",11):""}${s.from?`от ${L(s.from)}`:"С первой ставки"}`}</span>
    <span class="p3v-lc__emb" aria-hidden="true"><span class="p3v-lc__coin">${P(t,104,{label:!1})}</span><b class="p3v-lc__no num">${y(t).n}</b></span>
    <b class="p3v-lc__nm">${y(t).name}</b>
    <dl class="p3v-lc__nums"><div><dt>Рейкбек</dt><dd class="num">${x(s.rakeback)}</dd></div><div><dt>Кэшбек</dt><dd class="num">${s.cashback!=null?b.pct(s.cashback):"нет"}</dd></div></dl>
    <ul class="p3v-lc__perks p3v-pks list-reset" aria-label="Что открывает уровень">${_}</ul>
    ${i&&o?l`<div class="p3v-lc__prog">${o.next?l`<span class="p3v-lc__pt">до ${y(o.next.key).name} <b class="num">${L(o.toNext)}</b></span>`:l`<span class="p3v-lc__pt">Высший уровень</span>`}<i class="p3v-lc__bar" aria-hidden="true"><i style="${`width:${Math.max(3,o.p*100).toFixed(1)}%`}"></i></i></div>`:""}
  </li>`}r(gs,"siteLevelCard");function wa(s){return l`<ol class="p3v-lv__row list-reset" aria-label="Уровни VIP" data-p3v-row>${(d.levels||[]).map((a,e)=>gs(a,e,s))}</ol>`}r(wa,"siteLevelRow");const ys=r(()=>l`<span class="p3v-lv__nav"><button type="button" class="p3v-lv__arr" data-action="p3v-go" data-dir="-1" aria-label="Предыдущие уровни">${m.icon("chevron-left",{size:18})}</button><button type="button" class="p3v-lv__arr" data-action="p3v-go" data-dir="1" aria-label="Следующие уровни">${m.icon("chevron-right",{size:18})}</button></span>`,"lvArrows");function ws(){const s=d.authed?E().idx:-1;return l`<section class="p3v-lv p3v-lv6 p3v-lv7" aria-labelledby="p3v-lv-h">
    <div class="p3-sec p3v-lv__hd"><div class="p3v-lv__ttl"><h2 class="p3-sec__h" id="p3v-lv-h">Уровни и привилегии</h2></div>
      <span class="p3v-lv__acts">${pa("Сравнить уровни")}</span></div>
    ${wa(s)}
  </section>`}r(ws,"siteLevels");function xs(s){for(const a of ca("[data-p3v-row]",s)){const e=k(".p3v-lc.is-cur",a),t=(a.firstElementChild?.getBoundingClientRect().width||0)+(parseFloat(getComputedStyle(a).columnGap)||12);e&&t>0&&a.scrollWidth>a.clientWidth+2&&(a.scrollLeft=Math.max(0,[...a.children].indexOf(e)-1)*t),xa(a),a.__p3vScroll||(a.__p3vScroll=!0,a.addEventListener("scroll",()=>xa(a),{passive:!0}))}}r(xs,"placeLv");function xa(s){const a=s.closest(".p3v-lv, .gbp-sec");if(!a)return;const e=s.scrollWidth-s.clientWidth;for(const t of ca('[data-action="p3v-go"]',a))t.disabled=Number(t.dataset.dir)<0?s.scrollLeft<=2:s.scrollLeft>=e-2;a.classList.toggle("is-fit",e<=2)}r(xa,"lvEdges");function Ms(s){const a=k("[data-p3v-row]",s.closest(".p3v-lv, .gbp-sec"));if(!a)return;const e=(a.firstElementChild?.getBoundingClientRect().width||240)+(parseFloat(getComputedStyle(a).columnGap)||16),t=matchMedia("(prefers-reduced-motion: reduce)").matches;a.scrollBy({left:Number(s.dataset.dir)*e,behavior:t?"auto":"smooth"})}r(Ms,"stepLv");function Ps(){return l`<section class="p3v-faq" aria-labelledby="p3v-faq-h">
    <div class="p3v-faq__l"><h2 class="p3v-faq__h" id="p3v-faq-h">Частые вопросы</h2></div>
    <div class="p3v-faq__r">${ga.map(([s,a])=>l`<details class="p3v-faq__i"><summary class="p3v-faq__q">${s}</summary><p class="p3v-faq__a">${a}</p></details>`)}</div>
  </section>`}r(Ps,"siteFaq");function Ys(){const s=d.authed?E().idx:-1,a=d.levels||[],e=l`<span class="v-mx__yes" role="img" aria-label="есть">${m.icon("check",{size:14,sw:3})}</span>`,t=l`<span class="p3v-no" role="img" aria-label="нет"></span>`,i=r((c,n)=>l`<td class="${f(c===s&&"is-cur")}">${n}</td>`,"td");return l`<section class="p3v-mx" aria-labelledby="p3v-mx-h">
    <div class="p3-sec"><h2 class="p3-sec__h" id="p3v-mx-h">Что дает VIP</h2></div>
    <div class="p3v-mx__box"><table class="v-mx p3v-tbl">
      <caption class="sr-only">Что дает каждый уровень VIP</caption>
      <thead><tr><th scope="col" class="v-mx__corner">Уровень<small>порог по обороту ставок</small></th>
        ${a.map((c,n)=>l`<th scope="col" class="${f("v-mx__lv",n===s&&"is-cur")}" style="${C(c.key)}">${n===s?l`<span class="v-mx__tag">Вы здесь</span>`:""}${""}${P(c.key,44,{label:!1})}<span class="v-mx__n">${y(c.key).name}</span><span class="v-mx__f">${c.from?`от ${L(c.from)}`:"с первой ставки"}</span></th>`)}
      </tr></thead>
      <tbody>
        <tr><th scope="row">Рейкбек от ставки</th>${a.map((c,n)=>i(n,l`<b class="v-mx__rate">${x(c.rakeback)}</b><small class="v-mx__sub">${b.pct(c.rakeback)} комиссии</small>`))}</tr>
        ${a.some(c=>c.cashback!=null)?l`<tr><th scope="row">Кэшбек по пятницам</th>${a.map((c,n)=>i(n,c.cashback!=null?l`<b class="v-mx__rate">${b.pct(c.cashback)}</b>`:t))}</tr>`:""}
        ${w.filter(c=>!c.rate).map(c=>l`<tr><th scope="row">${I(c.t)}${c.soon?l` <span class="v-soon">скоро</span>`:""}</th>${a.map((n,o)=>i(o,o>=c.from?c.soon?aa():e:t))}</tr>`)}
      </tbody>
    </table></div>
  </section>`}r(Ys,"siteMatrix");function Ss(){return l`<section class="v-hero v-hero--guest acc-rise" id="v-status" aria-labelledby="v-guest-h" style="${C("gold")}">
    <div class="v-hero__main">
      <div class="v-hero__head">
        <span class="v-hero__coin" aria-hidden="true">${P("gold",56,{label:!1})}</span>
        <h2 class="v-hero__name v-hero__name--guest" id="v-guest-h">8 уровней статуса</h2>
        <p class="v-kicker">VIP-клуб RubUP</p>
      </div>
      <p class="v-guest__p">Рейкбек, кэшбек по пятницам и стейкинг. Уровень ${T("растет","растёт")} с оборотом ставок во всех играх.</p>${""}
      <div class="v-hero__acts">
        ${K({label:"Войти через Telegram",icon:"telegram",size:"lg",href:"#/login?next=%2Fvip",attrs:{"data-auth-open":"","data-next":"/vip"}})}
      </div>
    </div>
  </section>`}r(Ss,"guestView");const B=r((s,a)=>({action:"v-info",label:`${a}: подробнее`,attrs:{"data-info":s}}),"infoBtn");
function R({kind, id, title, rate, amount, amountAttrs = {}, note, info, link, button}) {
  const siteCard = q;
  const narrow = window.matchMedia("(max-width: 1023.98px)").matches;
  const action = !siteCard && narrow && kind === "st" && button?.action === "v-stake"
    ? {...button, variant: "primary"} : button;
  const rateButton = siteCard && rate && (info || link);
  const helpClass = f("v-bn__q", rateButton && "v-bn__rate");
  const helpText = rateButton ? rate : "?";
  const helpLabel = rateButton ? `${title}, ${rate}: подробнее` : (info?.label || link?.label);
  const help = info ? l`<button type="button" class="${helpClass}"${m.attrs({"data-action":info.action, "aria-label":helpLabel, "aria-haspopup":"dialog", title:rateButton ? helpLabel : undefined, ...info.attrs})}>${helpText}</button>`
    : link ? l`<a class="${helpClass}" href="${link.href}" aria-label="${helpLabel}">${helpText}</a>` : "";
  let art = "";
  if (!siteCard) {
    const scene = ua(kind, {className: "v-bn__scene"});
    art = link && !info ? l`<a class="v-bn__art" href="${link.href}" tabindex="-1" aria-hidden="true">${scene}</a>`
      : l`<span class="v-bn__art" aria-hidden="true"${m.attrs(info ? {"data-action":info.action, ...info.attrs} : {})}>${scene}</span>`;
  }
  const inlineHelp = (!narrow || q) && (rate || help);
  const claimable = siteCard && button?.variant === "primary" && !button.disabled;
  return l`<section class="${f("v-bn","v-bn6",siteCard ? "v-bn--site" : "v-bn9",claimable && "v-bn--claimable",`v-bn--${kind}`)}" id="${id}" aria-labelledby="${id}-h">
    ${art}${narrow && !q ? help : ""}
    <div class="v-bn__hd"><h3 class="v-bn__t" id="${id}-h">${title}</h3>${inlineHelp ? l`<p class="v-bn__sub">${rate && !rateButton ? l`<span class="v-bn__rate">${rate}</span>` : ""}${help}</p>` : ""}</div>
    <div class="v-bn__sum num"${m.attrs(amountAttrs)}>${amount}</div>
    ${note ? l`<p class="v-bn__note">${note}</p>` : ""}
    ${action ? K({size:"sm",variant:"secondary",...action,cls:f("v-bn__btn",action.cls)}) : ""}
  </section>`;
}
r(R,"bonusTile");function Ts(){const s=(d.authed?[Ma(),Sa(),Ta(),Pa()]:Es()).filter(Boolean);return l`<section class="v-bonus-sec" aria-labelledby="v-bonus-h">
    <div class="v-sec-head"><h2 class="v-sec-head__t" id="v-bonus-h">Бонусы</h2></div>
    <div class="${f("v-bonus",!d.authed&&"v-bonus--guest")}" style="--n:${s.length};${Xa(s)}">${s}</div>${""}
  </section>`}r(Ts,"bonusPanel");function Es(){const s=d.levels[d.levels.length-1].rakeback,a={label:"Войти",href:"#/login?next=%2Fvip",attrs:{"data-auth-open":"","data-next":"/vip"}};return[R({kind:"rk",id:"v-rakeback",ic:"refresh",title:"Рейкбек",amount:`до ${x(s)}`,note:"в любой игре",info:B("rakeback","Рейкбек"),button:a}),R({kind:"cb",id:"v-cashback",ic:"percent",title:"Кэшбек",amount:"по пятницам",note:`часть минуса недели, 18:00${M}МСК`,info:B("cashback","Кэшбек"),button:a}),R({kind:"st",id:"v-staking",ic:"lock",title:"Стейкинг",amount:"каждый день",note:"доход с суммы в стейкинге",info:B("staking","Стейкинг"),button:a})]}r(Es,"guestCards");function Ma(){const{lv:s}=E(),a=d.a.rb.available||0,e=a>=1;return R({kind:"rk",id:"v-rakeback",ic:"refresh",title:"Рейкбек",rate:x(s.rakeback),amount:Z(a),amountAttrs:{"data-rb-amount":!0},note:"",info:B("rakeback",`Рейкбек ${b.pct(s.rakeback)}`),button:{label:e?"Забрать":"Копится",variant:e?"primary":"secondary",action:"v-rb-claim",disabled:!e}})}r(Ma,"rakebackCard");function Pa(){const s=d.a.cb,a=s.claimable||0,e=a>=1;return R({kind:"cb",id:"v-cashback",ic:"percent",title:"Кэшбек",rate:b.pct(s.rate),amount:Z(e?a:s.preview||0,{approx:!e}),amountAttrs:{"data-cb-amount":!0},note:e?"":"Начислим в пятницу",info:B("cashback","Кэшбек"),button:{label:e?"Забрать":"Копится",variant:e?"primary":"secondary",action:"v-cb-claim",disabled:!e}})}r(Pa,"cashbackCard");const da=r(s=>Number(s?.min)||100,"stMin");function Sa(){const s=d.a.st,a=sa(),e=s.can_add>=da(s),t=ba(s);return R({kind:"st",id:"v-staking",ic:"lock",title:"Стейкинг",rate:a?Ga(a):"",amount:Z(t.rub),amountAttrs:{"data-st-staked":!0},note:t.rub>0?l`+${_a(t.day,{inline:!0})} в${M}сутки`:`От ${m.money(da(s),{ceil:!0})}, доход раз в${M}сутки`,info:B("staking","Стейкинг"),button:{label:"Открыть",action:"v-stake",attrs:{"aria-haspopup":"dialog","data-mode":e?"put":"take"}}})}r(Sa,"stakeCard");function Ta(){const s=d.a.ref||{},a=Math.max(0,s.available||0),e=!!s.can_take&&a>0,t=d.user?.ref_prog?.percent??s.percent;return R({kind:"fr",id:"v-friends",ic:"users",title:"Друзья",rate:t!=null?`${b.num(t)}${M}%`:"",amount:Z(a),amountAttrs:{"data-ref-amount":!0},note:"",info:B("friends","Друзья"),button:e?{label:"Забрать",variant:"primary",action:"v-ref"}:{label:"Пригласить",variant:"secondary",href:"#/friends"}})}r(Ta,"refCard");const Ea=["sbp","card","stars","usdt","ton"],Ls={sbp:"СБП",card:"карту",stars:T("звезды","звёзды"),usdt:"крипту",ton:"крипту"};function qs(){const s=d.user?.topup||{},a=Number(s.bonus_pct)||0,e=s.promo_on&&Number(s.promo_pct)||0;if(a>0||e>0){const p=Math.max(a,e),v=Number(s.min)||0,h=[e>a?a>0?`по акции, обычно +${b.num(a)}${M}%`:"по акции":"",v?`при пополнении от ${b.rub(v)}`:"к каждому пополнению"].filter(Boolean);return{pct:p,note:l`<span data-fx-fixed="topup">${h.join(", ")}</span>`,method:null}}const t=d.depBonus||{},i=Math.max(0,...Object.values(t).map(p=>Number(p)||0));if(!(i>0))return null;const c=Ea.filter(p=>Number(t[p])===i).concat(Object.keys(t).filter(p=>!Ea.includes(p)&&Number(t[p])===i)),n=[...new Set(c.map(p=>Ls[p]||p))],o=n.length>1?`${n.slice(0,-1).join(", ")} и${M}${n[n.length-1]}`:n[0];return{pct:i,note:`за ${o}`,method:c[0]||null}}r(qs,"depOffer");function js(){const s=qs();if(!s)return"";const a=`#/wallet?tab=deposit${s.method?`&m=${encodeURIComponent(s.method)}`:""}`;return R({kind:"dep",id:"v-deposit",ic:"gift",title:"Бонус к пополнению",amount:`+${b.num(s.pct)}${M}%`,note:s.note,button:{label:"Пополнить",variant:"deposit",href:a}})}r(js,"depCard");function Cs(){const s=(d.a.st.top||[]).filter(a=>!a.you);return W&&(s.length<10||s.some(a=>/\*/.test(String(a.name))))?ls.map(a=>({...a})):s.map(a=>({...a}))}r(Cs,"topSource");function Is(){const s=Cs().sort((o,p)=>p.stake-o.stake),a=d.a.st.staked||0,e=s.slice(),t=e[e.length-1];a>0&&(!t||a>t.stake)&&(e.push({name:d.me,av:3,stake:a,you:!0}),e.sort((o,p)=>p.stake-o.stake||(o.you?1:-1)),s.length&&e.length>s.length&&e.pop()),e.forEach((o,p)=>{o.rank=p+1});const i=e.find(o=>o.you)||null,c=e.filter(o=>!o.you).pop(),n=i||{name:d.me,av:3,stake:a,you:!0,rank:Math.max(d.top?.rank||0,e.length+1),gap:c?Math.max(1,c.stake-a+1):0};return{list:e,me:n,inTop:!!i}}r(Is,"topRows");function La(s,a){return l`<table class="v-table v-table--top">
    <caption class="sr-only">Места с 4-го по ${s.length+3}-е</caption>
    <thead><tr><th scope="col" class="v-w-rank">Место</th><th scope="col">Игрок</th><th scope="col" class="ta-r v-w-sum">В стейкинге</th><th scope="col" class="ta-r v-col-day v-w-day">В день</th></tr></thead>
    <tbody>${s.map(e=>l`<tr class="${f(e.you&&"is-you")}">
      <td><span class="v-rank">${b.num(e.rank)}</span></td>
      <td><span class="v-who">${m.avatar({name:e.name,av:e.av,size:"sm",round:!0})}<span class="v-who__n">${e.name}</span>${e.you?l`<span class="v-you">вы</span>`:""}</span></td>
      <td class="ta-r"><b class="v-num">${m.money(e.stake)}</b><span class="v-num-day">${a(e.stake)} в${M}день</span></td>
      <td class="ta-r v-col-day"><span class="v-num v-num--win">${a(e.stake)}</span></td>
    </tr>`)}</tbody>
  </table>`}r(La,"topTable");function qa(){const{list:s,me:a,inTop:e}=Is(),t=sa()||0;return{list:s,me:a,inTop:e,perDay:r(c=>t?l`+${_a(c*t)}`:l`—`,"perDay"),pod:s.slice(0,3),rest:s.slice(3)}}r(qa,"topParts");function Hs(){const{list:s,me:a,inTop:e,perDay:t,pod:i,rest:c}=qa(),n=d.top?.holders,o=r((v,h)=>v?l`<div class="${f("v-pod",`v-pod--${h+1}`,v.you&&"is-you")}">
      <div class="v-pod__who">
        <span class="v-pod__av">${m.avatar({name:v.name,av:v.av,size:"lg",round:!0})}</span>
        <span class="v-pod__name">${v.name}${v.you?l`<span class="v-you">вы</span>`:""}</span>
        <b class="v-pod__sum">${m.money(v.stake)}</b>
        <span class="v-pod__day">${t(v.stake)} в${M}день</span>
      </div>
      <div class="v-pod__base"><span>${h+1}</span></div>
    </div>`:l`<div class="v-pod v-pod--${h+1} is-empty" aria-hidden="true"><div class="v-pod__base"><span>${h+1}</span></div></div>`,"podEl"),p=a.gap?l`До ${s.length===10?"десятки":`${s.length}-го места`} не хватает <b>${m.money(a.gap)}</b>`:"";return l`<section class="panel v-top acc-rise" style="--i:4" id="v-top" aria-labelledby="v-top-h">
    <div class="v-sec-head">
      <h2 class="v-sec-head__t" id="v-top-h">Топ стейкинга</h2>
      ${W?ns():""}
      ${c.length?l`<button type="button" class="v-top__all" data-action="v-top-all" aria-haspopup="dialog">Весь топ${m.icon("chevron-right",{size:16})}</button>`:""}
      ${n?l`<span class="v-sec-head__meta">${b.count(n,["человек","человека","человек"])} в стейкинге</span>`:""}
    </div>
    <div class="v-top__body">
      <div class="v-podium" role="list" aria-label="Первые три места">
        ${[1,0,2].map(v=>l`<div role="listitem" class="v-podium__slot">${o(i[v],v)}</div>`)}
      </div>
      ${c.length?l`<div class="v-top__table">${La(c,t)}</div>`:""}
    </div>
    <div class="${f("v-me",e&&"is-in")}" role="group" aria-label="Ваше место в топе">
      <span class="v-rank v-rank--me">${a.stake>0?b.num(a.rank):"—"}</span>
      <span class="v-me__who">${m.avatar({name:d.me,av:3,size:"sm",round:!0})}<span><b>Вы</b><small>${a.stake>0?`${b.num(a.rank)} место`:"пока не в стейкинге"}</small></span></span>
      ${a.stake>0?l`<span class="v-me__sum"><b>${m.money(a.stake)}</b><small>${t(a.stake)} в${M}день</small></span>`:""}
      <p class="v-me__txt">${a.stake<=0?l`Положите от ${m.money(da(d.a.st),{ceil:!0})} — и место появится в таблице.`:e?l`Вы в первой ${s.length===10?"десятке":"таблице"} по сумме в стейкинге.`:p}</p>
      ${K({label:a.stake>0?"Добавить в стейкинг":"В стейкинг",size:"md",variant:e?"secondary":"primary",action:"v-stake",icon:"plus",cls:"v-me__btn",attrs:{"aria-haspopup":"dialog"}})}
    </div>
  </section>`}r(Hs,"topView");function zs(){if(!d?.a)return;const{rest:s,perDay:a}=qa();m.openModal({title:"Топ стейкинга",body:l`<div class="v-top v-top--modal">${La(s,a)}</div>`}).el.classList.add("v-modal","v-modal--top")}r(zs,"openTop");function As(s,a){const e=d.levels,t=m.icon("check",{size:14,sw:3}),i=r((c,n)=>n>=c.from,"has");return l`<table class="v-mx">
        <caption class="sr-only">${q?"Что дает каждый уровень":"Что даёт каждый уровень"}</caption>${""}
        <thead><tr><th scope="col" class="v-mx__corner">Уровень<small>${q?"порог по обороту ставок":"порог — оборот ставок"}</small></th>
          ${e.map((c,n)=>l`<th scope="col" class="${f("v-mx__lv",n===s&&"is-cur",c.key===a&&"is-focus")}" data-lvl-col="${c.key}" style="${C(c.key)}">
            ${n===s?l`<span class="v-mx__tag">${z()?"Вы здесь":"вы здесь"}</span>`:""}${""}
            ${P(c.key,44,{label:!1})}<span class="v-mx__n">${y(c.key).name}</span><span class="v-mx__f">${c.from?`от ${L(c.from)}`:"с первой ставки"}</span>
          </th>`)}
        </tr></thead>
        <tbody>${w.map(c=>l`<tr>
          <th scope="row">${I(c.t)}${c.soon?l` <span class="v-soon">скоро</span>`:""}</th>
          ${e.map((n,o)=>l`<td class="${f(o===s&&"is-cur",n.key===a&&"is-focus")}">${c.rate?l`<b class="v-mx__rate">${x(n.rakeback)}</b><small class="v-mx__sub">${b.pct(n.rakeback)} комиссии</small>`:i(c,o)?c.soon?aa():l`<span class="v-mx__yes" role="img" aria-label="есть">${t}</span>`:z()?l`<span class="p3v-no" role="img" aria-label="нет"></span>`:l`<span class="v-mx__no" role="img" aria-label="нет">—</span>`}</td>`)}${""}
        </tr>`)}</tbody>
      </table>`}r(As,"levelsTable");function X(s){const a=d?.authed?E():null,e=a?a.idx:-1,t=d.levels,i=m.icon("check",{size:14,sw:3}),c=r((v,h)=>h>=v.from,"has"),n=a?a.lv.rakeback:t[0]?.rakeback||0,o=l`<div class="v-lv">
    ${a?l`<div class="v-lv__me" style="${C(a.key)}">
      ${P(a.key,44,{label:!1})}
      <span class="v-lv__me-t"><span class="v-lv__me-l">Ваш уровень</span><b>${y(a.key).name}</b></span>
      <span class="v-lv__me-r">${a.next?l`оборот <b>${L(a.turnover)}</b> · до ${y(a.next.key).name} <b>${L(a.toNext)}</b>`:l`оборот <b>${L(a.turnover)}</b> · высший уровень`}</span>
    </div>`:""}
    <div class="v-lv__wrap">
      ${As(e,s)}
      <ol class="v-lvc list-reset">
        ${t.map((v,h)=>l`<li class="${f("v-lvc__i",h===e&&"is-cur",v.key===s&&"is-focus")}" data-lvl-card="${v.key}" style="${C(v.key)}">
          <div class="v-lvc__hd">${P(v.key,40,{label:!1})}<span class="v-lvc__nm"><b>${y(v.key).name}${h===e?l`<span class="v-mx__tag">вы здесь</span>`:""}</b><small>${v.from?`от ${L(v.from)} оборота`:"с первой ставки"}</small></span><span class="v-lvc__pct"><b class="num">${x(v.rakeback)}</b><small>рейкбек</small>${v.cashback!=null?l`<small class="v-lvc__cb">кэшбек ${b.pct(v.cashback)}</small>`:""}</span></div>${""}
          <ul class="v-lvc__perks list-reset">${w.filter(u=>c(u,h)).map(u=>l`<li class="${f(u.rate&&"is-hi")}"${u.soon?G(' style="color:var(--text-3)"'):""}>${u.soon?D(18):i}<span>${u.rate?`Рейкбек ${x(v.rakeback)}`:I(u.t)}${u.soon?l` <span class="v-soon">скоро</span>`:""}</span></li>`)}</ul>
        </li>`)}
      </ol>
    </div>
    <p class="v-lv__note">${m.icon("info",{size:15})}<span>${q?l`Уровень считается по обороту ставок во всех играх RubUP. Порог пройден, новый уровень открывается сразу. Рейкбек ${x(n)} от ставки (${b.pct(n)} комиссии игр). Копится на счете рейкбека.`:l`Уровень считается по обороту ставок во всех играх RubUP. Порог пройден — новый уровень открывается сразу. Рейкбек — ${x(n)} от ставки (${b.pct(n)} комиссии игр). Копится на счёте рейкбека.`}</span></p>
  </div>`,p=m.openModal({title:"Что дают уровни",body:o,size:"wide"});p.el.classList.add("v-modal","v-modal--levels"),s&&requestAnimationFrame(()=>{const v=k(`[data-lvl-card="${s}"]`,p.el),h=k(`[data-lvl-col="${s}"]`,p.el);(v&&v.offsetParent?v:h)?.scrollIntoView({block:v&&v.offsetParent?"start":"nearest",inline:"center"})})}r(X,"openLevels");function va(s,a){const e=fa||a;Ua(s,{a:d?.a||null,levels:d?.levels||[],rate:sa(),refPct:d?.user?.ref_prog?.percent??d?.a?.ref?.percent},{onLevels:r(()=>X(d?.authed?E().key:null),"onLevels"),onInvite:r(()=>e?.navigate?.("/friends"),"onInvite"),onClaim:s==="rakeback"?()=>Ca("rakeback",e):s==="cashback"?()=>Ca("cashback",e):null,onStake:d?.authed?()=>Ia(Y,e):()=>e?.navigate?.("/login?next=%2Fvip")})}r(va,"openInfo");function Ca(s,a){if(!Y)return;const e=k(s==="rakeback"?'[data-action="v-rb-claim"]':'[data-action="v-cb-claim"]',Y);s==="rakeback"?J(Y,a,e,()=>V.rakeback(a),t=>`Рейкбек ${m.money(t.amount)} зачислен на баланс`,"[data-rb-amount]"):J(Y,a,e,()=>V.cashback(a),t=>`Кэшбек ${m.money(t.amount)} зачислен на баланс`,"[data-cb-amount]")}r(Ca,"claimFromInfo");function Ia(s,a,e){!d?.a||!s||ja({st:d.a.st,rate:sa(),mode:e==="take"?"take":"put",submit:r(async(t,i)=>(t==="put"?await V.stakePut(a,i):await V.stakeTake(a,i)).state,"submit"),gifts:as(a),onSync:r(t=>{if(!d||!s.isConnected)return;d.a=t;const i=scrollY;U(s,a,{still:!0}),window.scrollTo(0,i)},"onSync"),onDone:r((t,i,c)=>{d.a=t;const n=scrollY;U(s,a,{still:!0}),window.scrollTo(0,n),ma(k("[data-st-staked]",s))},"onDone")})}r(Ia,"openStake");const ta=new Map;async function J(s,a,e,t,i,c){if(!((ta.get(c)||0)>performance.now())){ta.set(c,1/0);try{await Da(e,async()=>{try{const n=await t();d.a=n.state;const o=scrollY;U(s,a,{still:!0}),window.scrollTo(0,o),ma(k(c,s))}catch(n){m.toast(Oa(n,"Не получилось, попробуйте еще раз"),{type:"error"})}})}finally{ta.set(c,performance.now()+700)}}}r(J,"run");
