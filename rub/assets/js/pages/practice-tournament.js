import {playerFace} from "../online.js";
export function render(root){
 root.dataset.page="tournaments";
 root.innerHTML=`<section class="tr-arena">
 <style>
 .tr-arena{max-width:700px;margin:auto;padding:16px 14px 105px;color:#f8f8ff}
 .tr-arena h1{font-size:26px;margin:0 0 16px}
 .tr-arena header{padding:22px;background:radial-gradient(ellipse at top right,#664bc8,#34397b 55%,#232849);border:1px solid #6463a3;border-radius:24px}
 .tr-arena h2{margin:0 0 10px;font-size:20px}
 .tr-arena p{font:500 14px/1.5 system-ui;color:#d3d6f3;margin:8px 0 16px}
 .tr-arena header a{display:block;padding:14px;text-align:center;color:#fff;text-decoration:none;border-radius:30px;background:linear-gradient(110deg,#557aff,#8158ef)}
 .tr-arena article{display:flex;align-items:center;gap:12px;justify-content:space-between;padding:16px;margin:6px 0;background:#252b43;border-radius:15px}
 .tr-arena article b{flex:1}
 .tr-arena article.me{background:#494888}
 .tr-arena [data-rank]{margin:16px 0;padding:14px;background:#303655;border-radius:16px}
 </style>
 <h1 id="page-title">Турниры</h1>
 <header><h2>🏆 Арена дня</h2>
 <p>Каждая победа в Арене даёт одно очко. Участие автоматическое. При равенстве очков выше тот, кто набрал их раньше.</p>
 <p>Новый турнир ежедневно в 00:00 по Ташкенту. Только тренировочный рейтинг, без выплат.</p>
 <a href="#/game/arena">Играть в Арене</a></header>
 <div data-rank aria-live="polite">Загружаем рейтинг…</div>
 <h2>Лидеры дня</h2><div data-board></div></section>`;
}
export function mount(root){
 const board=root.querySelector("[data-board]"),rank=root.querySelector("[data-rank]");
 let timer,closed=false;
 async function refresh(){
   if(closed||!board?.isConnected)return;
   const initData=window.Telegram?.WebApp?.initData;
   if(!initData){rank.textContent="Откройте приложение в Telegram, чтобы увидеть рейтинг.";return}
   try{
     const r=await fetch("/bapi/tournament",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({initData}),signal:AbortSignal.timeout(8000)});
     if(!r.ok)throw Error();
     const data=await r.json();
     if(closed)return;
     rank.textContent="Ваше место · "+(data.rank||"—")+"     /     Очки · "+data.wins;
     board.replaceChildren();
     if(!data.rows.length)board.textContent="Сегодня ещё нет победителей.";
     for(const row of data.rows){
       const tile=document.createElement("article");
       if(row.me)tile.className="me";
       const name=document.createElement("b");name.textContent=row.me?"Вы":row.name;
       tile.append("#"+row.rank,playerFace(row),name,String(row.wins));board.append(tile);
     }
   }catch{rank.textContent="Рейтинг временно недоступен. Пробуем снова…"}
   if(!closed)timer=setTimeout(refresh,15000);
 }
 refresh();return ()=>{closed=true;clearTimeout(timer)};
}
