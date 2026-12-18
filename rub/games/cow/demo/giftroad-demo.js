
(function(){
  function mkStore(key){
    var k=key||'rubup-demo-cow';
    return {
      load:function(){ try{return JSON.parse(localStorage.getItem(k)||"null"); }catch(_){ return null; } },
      save:function(v){ try{localStorage.setItem(k, JSON.stringify(v)); }catch(_){ } },
      get:function(){ try{return JSON.parse(localStorage.getItem(k)||"null"); }catch(_){ return null; } },
      set:function(v){ try{localStorage.setItem(k, JSON.stringify(v)); }catch(_){ } }
    };
  }
  function pick(arr){ return arr && arr.length ? arr[Math.floor(Math.random()*arr.length)] : null; }
  function clone(v){ try{return JSON.parse(JSON.stringify(v)); }catch(_){ return v; } }
  var LEVELS=[
    {id:'easy',value:'easy',name:'Лёгкий',label:'Лёгкий',mult:1.1,steps:8},
    {id:'medium',value:'medium',name:'Средний',label:'Средний',mult:1.25,steps:6},
    {id:'hard',value:'hard',name:'Сложный',label:'Сложный',mult:1.5,steps:5},
    {id:'hardcore',value:'hardcore',name:'Хардкор',label:'Хардкор',mult:2,steps:4}
  ];
  function withLadders(list){ return list.map(function(m){ var c=clone(m); c.ladder = makeLadder(m.id||m.value); return c; }); }
  var MODES = withLadders(LEVELS);
  var MODE_MAP = {easy:MODES[0], medium:MODES[1], hard:MODES[2], hardcore:MODES[3]};
  function makeLadder(mode){
    var base = mode==='hardcore'?2:mode==='hard'?1.6:mode==='medium'?1.3:1.15;
    var out=[]; var x=base;
    for(var i=0;i<12;i++){ out.push(+x.toFixed(2)); x = x * (mode==='hardcore'?1.55:mode==='hard'?1.38:mode==='medium'?1.28:1.2); }
    return out;
  }
  function ladders(){ return {easy:makeLadder('easy'), medium:makeLadder('medium'), hard:makeLadder('hard'), hardcore:makeLadder('hardcore')}; }
  function createServer(opts){
    opts=opts||{};
    var wallet=opts.wallet||window.RubupDemoWallet||{get:function(){return 0;},debit:function(){return true;},credit:function(){return 0;}};
    var gifts=Array.isArray(opts.gifts)?opts.gifts:[];
    var store=opts.store||mkStore(opts.storageKey||'rubup-demo-cow');
    var state=(store && store.load && store.load()) || {inventory:[], history:[], round:0};
    function persist(){ try{ store && store.save && store.save(state); }catch(_){} }
    function awardFrom(pool){
      pool = Array.isArray(pool)&&pool.length ? pool : gifts;
      var g = pick(pool); if(!g) return null;
      var it = { id:'g'+Math.random().toString(36).slice(2,10), giftId:g.id||g.giftId||'', name:g.name||g.title||'Gift', title:g.title||g.name||'Gift', rub:Number(g.rub||g.price||g.amount||0)||0, img:g.img||g.image||g.icon||g.thumb||'', ts:Date.now() };
      state.inventory = [it].concat(state.inventory||[]).slice(0,60);
      persist();
      return it;
    }
    function bet(userId, amount, mode){
      amount=Number(amount)||0;
      if(wallet.debit && !wallet.debit(amount,'cow:bet')) return {ok:false,error:'INSUFFICIENT_FUNDS'};
      var run={userId:userId||'demo', amount:amount, mode:mode||'easy', step:0, alive:true, cashed:false, startedAt:Date.now(), seed:Math.random().toString(36).slice(2)};
      state.current=run; state.round=(state.round||0)+1; persist();
      return {ok:true, run:clone(run), state:clone(state)};
    }
    function step(userId){
      var r=state.current; if(!r||!r.alive) return {ok:false,error:'NO_RUN', state:clone(state)};
      r.step = (r.step||0)+1;
      var crashChance = Math.min(0.05 + r.step*0.045, 0.55);
      var crash = Math.random() < crashChance;
      if(crash){ r.alive=false; r.crash=true; persist(); return {ok:true, crash:true, step:r.step, run:clone(r), state:clone(state)}; }
      var mult = +(1 + r.step*0.12).toFixed(2);
      persist();
      return {ok:true, crash:false, step:r.step, mult:mult, run:clone(r), state:clone(state)};
    }
    function cashout(userId){
      var r=state.current; if(!r||!r.alive) return {ok:false,error:'NO_RUN', state:clone(state)};
      r.alive=false; r.cashed=true;
      var mult = +(1 + (r.step||0)*0.12).toFixed(2);
      var win = Math.max(0, Math.floor((Number(r.amount)||0) * mult));
      if(wallet.credit) wallet.credit(win,'cow:win');
      var gift = Math.random() > 0.72 ? awardFrom(gifts) : null;
      state.history = [{type:'cashout', amount:r.amount, mult:mult, win:win, ts:Date.now()}].concat(state.history||[]).slice(0,50);
      persist();
      return {ok:true, win:win, mult:mult, gift:gift, run:clone(r), state:clone(state)};
    }
    function config(){
      var l=ladders();
      return { ok:true, demo:true, rtp:97, min_bet:1, max_bet:1000000, modes: clone(MODES), levels: clone(LEVELS), modeMap: clone(MODE_MAP), ladders:l, ladder:l, easy:l.easy, medium:l.medium, hard:l.hard, hardcore:l.hardcore, byMode:l };
    }
    function getState(){ return clone(state); }
    return { wallet:wallet, store:store, bet:bet, step:step, cashout:cashout, award:awardFrom, state:getState, getState:getState, config:config, ladders:ladders, полос:полос, ЛЕСТНИЦЫ:ЛЕСТНИЦЫ, "лестницы":ЛЕСТНИЦЫ, sync:function(){ return Promise.resolve({ok:true,state:getState(),config:config()}); }, pick:function(pool){ return awardFrom(pool); } };
  }
  var storageApi = { "локальное": function(key){ return mkStore(key||'rubup-demo-cow'); }, local: function(key){ return mkStore(key||'rubup-demo-cow'); } };
  function полос(stake, mode){
    // number of lanes/steps visible for stake+mode (demo-safe visual)
    var m = String(mode||'easy');
    var base = m==='hardcore'?5 : m==='hard'?6 : m==='medium'?7 : 8;
    var s = Number(stake)||0;
    var extra = s>=5000?2:s>=1000?1:0;
    return Math.max(3, Math.min(12, base+extra));
  }
  var ЛЕСТНИЦЫ = { easy:makeLadder('easy'), medium:makeLadder('medium'), hard:makeLadder('hard'), hardcore:makeLadder('hardcore') };
  var GiftRoadDemo = { createServer:createServer, config:function(){return createServer().config();}, ladders:ladders, "ЛЕСТНИЦЫ":ЛЕСТНИЦЫ, "лестницы":ЛЕСТНИЦЫ, полос:полос, modes:clone(MODES), levels:clone(LEVELS), "хранилища": storageApi, storage: storageApi, Storage: storageApi };
  window.GiftRoadDemo = GiftRoadDemo;
})();
window.practiceLanes("cow",window.GiftRoadDemo);
