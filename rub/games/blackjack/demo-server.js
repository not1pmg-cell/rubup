
(function(){
  var API_BASE = '/api/bj';
  function createServer(){ return { state:function(){return {ok:true};} }; }
  window.RubupBjDemo = { API_BASE: API_BASE, createServer:createServer, create:createServer, url:function(p){ return API_BASE + (p||''); } };
})();
