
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
})();
