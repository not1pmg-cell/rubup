// A distinct id per click, reused only to resolve an interrupted request.
(function(){
 let queue=Promise.resolve();
 window.trainingArena=function(action,stake,pool,gift=false){
   const next=queue.then(()=>exchange(action,stake,pool,gift));
   queue=next.catch(()=>{});
   return next;
 };
 async function exchange(action,stake,pool,gift){
   const tg=parent.Telegram?.WebApp, wallet=window.RubupDemoWallet;
   if(!tg?.initData)throw Error("Для Арены откройте приложение через Telegram");
   const key="arena-training:"+tg.initDataUnsafe?.user?.id;
   const local=JSON.parse(localStorage.getItem(key)||"{}");
   const save=()=>localStorage.setItem(key,JSON.stringify(local));
   if(action==="bet"){
     if(local.pending)throw Error("Проверяем предыдущую ставку");
     if(!gift&&stake>wallet.balance())throw Error("Недостаточно средств");
     local.pending={op:crypto.randomUUID(),pool,stake,gift,before:local.view===pool?local.total:0};
     save();
   }
   const item=local.pending;
   const r=await fetch("/bapi/arena",{method:"POST",headers:{"Content-Type":"application/json"},
      body:JSON.stringify({initData:tg.initData,op:item?.op,before:item?.before,stake,pool,action,gift,ack:local.ack}),
      signal:AbortSignal.timeout(6000)});
   const data=await r.json();
   if(!r.ok||data.error){
     if(r.ok&&data.error){delete local.pending;save()}
     throw Error(data.error||"Перезапустите приложение");
   }
   const changed=local.view!==data.pool.id||local.total!==data.me.amount;
   local.view=data.pool.id;
   local.total=data.me.amount;
   if(!item&&changed)save();
   if(item){
     if(item.pool===data.pool.id&&data.me.confirmed===item.stake){
       if(!item.gift&&!wallet.debit(item.stake))throw Error("Недостаточно средств");
       local.pool=item.pool;local.gift=item.gift;
       parent.postMessage({type:"training:round"},location.origin);
     }
     delete local.pending;
     save();
   }
   if(data.payment&&local.ack!==data.payment.id){
     if(!local.gift&&local.pool===data.payment.id)wallet.credit(data.payment.amount);
     local.ack=data.payment.id;save();
   }
   return data;
 }
})();
