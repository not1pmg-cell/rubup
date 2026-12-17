
(function(){
  // demo-engine.js should define RUBUP_UP2.create + RUBUP_UPGRADE_DEMO.sha256.
  // This file is only a fallback.
  if(window.RUBUP_UP2 && typeof window.RUBUP_UP2.create === 'function' && window.RUBUP_UPGRADE_DEMO && typeof window.RUBUP_UPGRADE_DEMO.sha256==='function') return;
  var LIMITS=(window.RUBUP_UP2&&window.RUBUP_UP2.LIMITS) || {min_bet:1,max_bet:1000000,max_win:10000000,min:1,max:1000000};
  function fakeSha256(s){s=String(s||'demo');var h=2166136261;for(var i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)>>>0;}var out=h.toString(16).padStart(8,'0');while(out.length<64){h=Math.imul(h^out.length,16777619)>>>0;out+=h.toString(16).padStart(8,'0');}return out.slice(0,64);} 
  if(!window.RUBUP_UPGRADE_DEMO) window.RUBUP_UPGRADE_DEMO={sha256:fakeSha256, LIMITS:LIMITS, demo:true};
  if(!window.RUBUP_UP2) window.RUBUP_UP2={live:false,demo:true,LIMITS:LIMITS,limits:LIMITS,ready:Promise.resolve(),create:function(){ return window.RubupUpDemo||window.RubupUpEngine||{LIMITS:LIMITS,limits:LIMITS,state:function(){return {ok:true,history:[]};},rounds:function(){return [];},inventory:function(){return [];},seedGifts:function(){return [];}}; }};
  if(typeof window.RUBUP_UP2.create!=='function') window.RUBUP_UP2.create=function(){ return window.RubupUpDemo||window.RubupUpEngine||{LIMITS:LIMITS,limits:LIMITS,state:function(){return {ok:true,history:[]};},rounds:function(){return [];},inventory:function(){return [];},seedGifts:function(){return [];}}; };
})();
