
(function(){
  function fakeSha256(str){
    // simple deterministic hex (non-crypto, demo-only visual mode)
    var s=String(str||'rubup-upgrade-demo');
    var h=2166136261;
    for(var i=0;i<s.length;i++){ h ^= s.charCodeAt(i); h = Math.imul(h, 16777619)>>>0; }
    var out=h.toString(16).padStart(8,'0');
    while(out.length<64){ h = Math.imul(h ^ out.length, 16777619)>>>0; out += h.toString(16).padStart(8,'0'); }
    return out.slice(0,64);
  }
  var LIMITS = { min_bet:1, max_bet:1000000, min:1, max:1000000, max_win:10000000, maxMultiplier:100, minMultiplier:1.01 };
  function mkApi(opts){
    opts=opts||{};
    var state={history:[], live:[]};
    return {
      LIMITS:LIMITS,
      limits:LIMITS,
      state:function(){ return {ok:true, history:state.history.slice(), live:state.live.slice()}; },
      spin:function(req){
        req=req||{};
        var amount=Number(req.amount||req.bet||0)||0;
        var chance=Math.max(1, Math.min(95, Number(req.chance||50)));
        var win = Math.random()*100 < chance;
        var mult = +(100/Math.max(1,chance)).toFixed(4);
        var payout = win ? Math.floor(amount*mult) : 0;
        var item={id:'up'+Math.random().toString(36).slice(2), ok:true, win:win, amount:amount, chance:chance, multiplier:mult, payout:payout, ts:Date.now()};
        state.history.unshift(item); state.history=state.history.slice(0,50);
        return item;
      },
      roll:function(req){ return this.spin(req); },
      getState:function(){ return this.state(); },
      rounds:function(){ return state.history.slice(); },
      inventory:function(){ return []; },
      getInventory:function(){ return []; },
      quote:function(stake,targetRub,targetKey){ stake=Number(stake)||0; targetRub=Number(targetRub)||0; var minMult=(this.LIMITS&&this.LIMITS.min_mult)||1.05; var chance = targetRub>0 ? Math.max(1, Math.min(95, (stake/Math.max(1,targetRub))*100*minMult)) : 50; var mult = targetRub>0 ? Math.max(minMult, targetRub/Math.max(1,stake)) : 2; return {ok:true,chance:+chance.toFixed(4),multiplier:+mult.toFixed(4),min_mult:minMult,stake:stake,targetRub:targetRub,targetKey:targetKey||null}; },
      rubCap:function(){ return (this.LIMITS&&this.LIMITS.max_bet)||1000000; },
      notice:function(){ return null; },
      cashAllowed:function(){ return false; },
      cashGoal:function(){ return 0; },
      cbChoose:function(){ return null; },
      cbRub:function(){ return 0; },
      claimCashback:function(){ return {ok:false}; },
      defaultTarget:function(){ return null; },
      poolVersion:function(){ return 1; },
      prepare:function(){ return Promise.resolve(); },
      publicFair:function(){ return null; },
      refresh:function(){ return Promise.resolve(); },
      refreshModelTargets:function(){ return Promise.resolve(); },
      reload:function(){ return Promise.resolve(); },
      rotateAsync:function(){ return Promise.resolve(); },
      sell:function(){ return {ok:false}; },
      settle:function(){ return {ok:false}; },
      settleAll:function(){ return {ok:false}; },
      source:function(){ return 'demo'; },
      spinAsync:function(req){ return Promise.resolve(this.spin(req)); },
      stakeFor:function(){ return 0; },
      targetFor:function(){ return null; },
      targetQuote:function(){ return this.quote(0,0,null); },
      targetStatus:function(){ return {ok:true}; },
      targetsError:function(){ return null; },
      verify:function(){ return {ok:true,demo:true}; },
      seedGifts:function(){ return []; },
      on:function(){},
      off:function(){}
    };
  }
  var api = mkApi();
  window.RubupUpDemo = window.RubupUpDemo || api;
  window.RubupUpEngine = window.RubupUpEngine || api;
  window.RUBUP_UPGRADE_DEMO = window.RUBUP_UPGRADE_DEMO || { sha256: fakeSha256, LIMITS:LIMITS, limits:LIMITS, demo:true };
  if(!window.RUBUP_UP2){
    window.RUBUP_UP2 = {
      live:false, demo:true, LIMITS:LIMITS, limits:LIMITS, ready:Promise.resolve(),
      create:function(opts){ return mkApi(opts); }
    };
  } else {
    window.RUBUP_UP2.LIMITS = window.RUBUP_UP2.LIMITS || LIMITS;
    window.RUBUP_UP2.limits = window.RUBUP_UP2.limits || LIMITS;
    if(!window.RUBUP_UP2.create) window.RUBUP_UP2.create = function(opts){ return mkApi(opts); };
    if(!window.RUBUP_UP2.ready) window.RUBUP_UP2.ready = Promise.resolve();
  }
  // Preserve the local gift inventory format used by the other practice games.
  const INV_KEY="rubup-demo-inventory", STATE_KEY="training-upgrade-v1";
  Object.assign(LIMITS,{min_mult:1.05,max_mult:100,min_stake:1,max_items:10,cb_lo:0,cb_hi:0});
  const base=mkApi;
  function practice(opts){
    const api=base(opts);
    const read=()=>JSON.parse(localStorage.getItem(INV_KEY)||"[]");
    const all=()=>{const store=read();return Array.isArray(store)?store:store.items||[]};
    const inv=()=>all().filter(item=>(item.state||"inv")==="inv"&&item.id!=null&&item.rub>0);
    const write=items=>{const store=read();localStorage.setItem(INV_KEY,JSON.stringify(Array.isArray(store)?items:{...store,items}))};
    const rounds=()=>JSON.parse(localStorage.getItem(STATE_KEY)||"[]");
    const save=rows=>localStorage.setItem(STATE_KEY,JSON.stringify(rows.slice(0,40)));
    const quote=(stake,price)=>{
      const mult=price/stake,chance=stake>0&&price>0?Math.min(1,stake/price):0;
      const ok=Number.isFinite(mult)&&stake>=LIMITS.min_stake&&price<=LIMITS.max_win&&mult>=LIMITS.min_mult&&mult<=LIMITS.max_mult;
      return {stake,ok,chance,mult:chance?mult:0,why:mult<LIMITS.min_mult?"low":"high"};
    };
    function settle(id){
      const rows=rounds(),round=rows.find(item=>item.id===id);
      if(!round||round.settled)return round;
      if(round.win){
         const items=all();
         if(!items.some(x=>x.id===round.got))write([{...round.target,key:round.target.key.split("/")[0],name:round.target.coll_name||round.target.name,state:"inv",id:round.got,at:round.at,source:"upgrade"},...items]);
      }
      round.settled=true;save(rows);
      return round;
    }
    return Object.assign(api,{
      INV_KEY,STATE_KEY,inventory:inv,getInventory:inv,rounds,quote,settle,
      stakeFor:(chance,rub)=>Math.max(1,Math.round(chance*rub)),
      targetFor:(stake,chance)=>Math.round(stake/chance),
      sell(id){
        const items=all(),i=items.findIndex(x=>(x.state||"inv")==="inv"&&String(x.id)===String(id));
        if(i<0)return {error:"Подарок не найден"};
        const item=items[i],rub=Number(item.rub);
        if(!(rub>0&&Number.isFinite(rub)))return {error:"Цена недоступна"};
        items.splice(i,1);write(items);opts.wallet.set(opts.wallet.get()+rub);return {rub};
      },
      settleAll(){for(const item of rounds())if(!item.settled)settle(item.id)},
      async spinAsync({itemIds=[],balance,target,key}){
        const rows=rounds();
        const existing=rows.find(x=>x.key===key);
        if(existing)return {round:existing};
        const items=inv(),ids=new Set(itemIds.map(String)),used=items.filter(t=>ids.has(String(t.id)));
        const gift=opts.byKey(target);
        if(!gift||gift.available===false)return {error:"Выберите доступный подарок"};
        if(used.length!==ids.size||ids.size>LIMITS.max_items)return {error:"Проверьте инвентарь"};
        const cash=Number(balance),available=opts.wallet.get();
        if(!Number.isFinite(cash)||!Number.isFinite(available)||cash<0||cash>available||cash>0&&ids.size)return {error:"Недостаточно средств"};
        const stake=cash+used.reduce((sum,t)=>sum+Math.floor(t.rub),0);
        const price=Number(gift.рублей),q=quote(stake,price);
        if(!q.ok)return {error:"Проверьте сумму и стоимость цели"};
        const u=crypto.getRandomValues(new Uint32Array(1))[0]/4294967296;
        const win=u<q.chance,id=crypto.randomUUID();
        const prize={kind:gift.модель?0:gift.std?1:"item",stars:gift.stars,permille:gift.permille,ton:gift.ton,name:gift.имя,key:target,model:gift.модель?.slug,model_name:gift.имя,coll_name:gift.коллекция,rub:price,img:typeof gift.img==="string"?gift.img:gift.img?.sm||gift.img?.md||""};
        const round={id,key,at:new Date().toISOString(),stake,balance:cash,target:prize,items:used,win,u,mult:q.mult,chance:q.chance,got:win?"up-"+id:null,payout:win?price:0};
        const before=all();
        try{
          if(ids.size)write(before.filter(t=>!ids.has(String(t.id))));
          if(cash>0)opts.wallet.set(available-cash);
          save([round,...rows]);
          // Persist the result immediately, even if the iframe closes during animation.
          settle(id);
        }catch(error){
          if(cash>0)opts.wallet.set(available);
          write(before);save(rows);
          throw error;
        }
        parent.postMessage({type:"training:round",gift:win?target:null},location.origin);
        return {round};
      }
    });
  }
  window.RUBUP_UP2.create=practice;
})();
