var l=Object.defineProperty;var t=(a,d)=>l(a,"name",{value:d,configurable:true});import*as e from"../ui.js";export function showWithdrawCreated(a,d,i,n,payoutLabel){if(innerWidth>=1024||document.querySelector(".w-wd-created-modal"))return;e.openModal({title:"Заявка создана",body:e.html`<div class="w-wd-created">
      <span class="w-wd-created__check" aria-hidden="true">${e.icon("check",{size:34,sw:2.5})}</span>
      <b>${payoutLabel??e.money(d)}</b>
      ${a?.id!=null?e.html`<span>Заявка №${a.id}</span>`:""}
      <p>${a?.status==="paid"?"Выплата завершена.":"На проверке."}</p>
    </div>`,actions:[{label:"История выводов",variant:"secondary",onClick:n},{label:"К заявкам",variant:"primary",onClick:i}]}).el.classList.add("w-wd-created-modal")}t(showWithdrawCreated,"showWithdrawCreated");
