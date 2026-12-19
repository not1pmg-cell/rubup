
(function(){
  if(window.RubupDemoWallet && typeof window.RubupDemoWallet.subscribe==='function' && typeof window.RubupDemoWallet.announce==='function') return;
  var KEY='rubup-demo-wallet';
  var listeners=[];
  function emit(reason){ var v=api.get(); listeners.slice().forEach(function(fn){ try{ fn(v, reason||'change'); }catch(_){} }); }
  function read(){
    try{
      var raw=localStorage.getItem(KEY);
      if(raw==null) return 0;
      var v=JSON.parse(raw);
      if(typeof v==='number' && isFinite(v)) return v;
      if(v && typeof v.rub==='number') return v.rub;
      if(v && typeof v.balance==='number') return v.balance;
    }catch(_){}
    return 0;
  }
  function write(v){
    try{ localStorage.setItem(KEY, JSON.stringify({rub:Math.max(0,Math.round((Number(v)||0)*100)/100), balance:Math.max(0,Math.round((Number(v)||0)*100)/100), updated:Date.now()})); }catch(_){}
  }
  var bal=read();
  window.addEventListener?.('storage',function(event){
    if(event.key!==KEY) return;
    var next=read();
    if(next!==bal){ bal=next; emit('sync'); }
  });
  var api={
    get:function(){ return bal; },
    rub:function(){return bal;},balance:function(){ return bal; },
    set:function(v){ bal=Math.max(0,Math.round((Number(v)||0)*100)/100); write(bal); emit('set'); return bal; },
    debit:function(a, reason){ a=Math.max(0,Math.floor(Number(a)||0)); bal=read(); if(bal<a) return false; bal-=a; write(bal); emit(reason||'debit'); return true; },
    credit:function(a, reason){ a=Math.max(0,Math.floor(Number(a)||0)); bal=read()+a; write(bal); emit(reason||'credit'); return bal; },
    reset:function(){ bal=0; write(bal); emit('reset'); return bal; },
    subscribe:function(fn){ if(typeof fn==='function') listeners.push(fn); return function(){ listeners=listeners.filter(function(x){return x!==fn;}); }; },
    onChange:function(fn){ return api.subscribe(fn); },
    announce:function(){
      var v=api.get();
      try{ if(window.parent!==window) window.parent.postMessage({type:'rubup:balance',rub:v},'*'); }catch(_){}
      emit('announce');
      return v;
    }
  };
  window.RubupDemoWallet = api;
})();
