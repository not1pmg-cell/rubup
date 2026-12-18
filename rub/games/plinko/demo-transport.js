(function(){
 const engine=window.PlinkoDemo=window.PlinkoDemoEngine.create({storage:localStorage,deferPayout:true});
 window.PlinkoDemoFetch=async (url,opts={})=>{
   const path=new URL(url,location.href).pathname.replace(/^\/api\/plinko/,'');
   const {status,body}=await engine.exec(opts.method||'GET',path,opts.body?JSON.parse(opts.body):{});
   return new Response(JSON.stringify(body),{status,headers:{'content-type':'application/json'}});
 };
})();
