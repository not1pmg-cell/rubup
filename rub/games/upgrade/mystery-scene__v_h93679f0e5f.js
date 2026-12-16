var at=Object.defineProperty;var l=(i,w)=>at(i,"name",{value:w,configurable:!0});export const MYSTERY_TIMINGS=Object.freeze({star:.55,radar:1.5,swirl:1,ping:1.1,minReveal:2.5,afterResult:1.15,ghost:.7,caption:.04,hold:1,abort:.35,period:1.05});const R=MYSTERY_TIMINGS,it="attribute vec2 a_position;void main(){gl_Position=vec4(a_position,0.,1.);}",nt=`
precision highp float;
uniform vec2 u_resolution;
uniform float u_time, u_phase, u_elapsed, u_foreground, u_opacity, u_seed, u_charge;


float hash(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * .1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}
float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  f = f*f*f*(f*(f*6.-15.)+10.);
  return mix(mix(hash(i), hash(i+vec2(1.,0.)), f.x),
             mix(hash(i+vec2(0.,1.)), hash(i+vec2(1.,1.)), f.x), f.y);
}
float fbm(vec2 p) {
  float v=0., a=.54;
  mat2 m=mat2(.80,.60,-.60,.80);
  for(int i=0;i<4;i++) {
    v+=a*noise(p); p=m*p*2.03+vec2(13.17,7.93); a*=.48;
  }
  return v;
}
float hash3(vec3 p) {
  p=fract(p*.1031);
  p+=dot(p,p.zyx+31.32);
  return fract((p.x+p.y)*p.z);
}
float noise3(vec3 p) {
  vec3 i=floor(p), f=fract(p);
  f=f*f*f*(f*(f*6.-15.)+10.);
  float low=mix(mix(hash3(i),hash3(i+vec3(1,0,0)),f.x),
                mix(hash3(i+vec3(0,1,0)),hash3(i+vec3(1,1,0)),f.x),f.y);
  float high=mix(mix(hash3(i+vec3(0,0,1)),hash3(i+vec3(1,0,1)),f.x),
                 mix(hash3(i+vec3(0,1,1)),hash3(i+vec3(1,1,1)),f.x),f.y);
  return mix(low,high,f.z);
}
float cloud(vec3 p) {
  float value=0., amplitude=.54;
  mat3 turn=mat3(0.,.8,.6, -.8,.36,-.48, -.6,-.48,.64);
  for(int i=0;i<4;i++) {
    value+=amplitude*noise3(p);
    p=turn*p*2.02+vec3(13.1,7.7,19.3); amplitude*=.48;
  }
  return value;
}
vec2 swirl(vec2 p, vec2 center, float amount) {
  vec2 d=p-center;
  float a=amount*exp(-dot(d,d)*5.5);
  float s=sin(a), c=cos(a);
  return center+mat2(c,-s,s,c)*d;
}
void main() {
  vec2 uv=gl_FragCoord.xy/u_resolution;
  vec2 p=(uv-.5)*vec2(u_resolution.x/u_resolution.y,1.);
  float radius=length(p);
  float run=step(.5,u_phase)*(1.-step(2.5,u_phase));
  float radar=step(1.5,u_phase)*(1.-step(2.5,u_phase));
  float reveal=step(2.5,u_phase);
  float clear=smoothstep(0.,1.05,u_elapsed)*reveal;
  float t=u_time;

  
  
  vec2 flow=p;
  flow=swirl(flow, vec2(-.23+.06*sin(t*.29),-.10+.08*cos(t*.23)),
             .45*sin(t*.33)+.3+.9*u_charge*run);
  flow=swirl(flow, vec2(.22+.06*cos(t*.21),.19+.08*sin(t*.27)),
             -.42*cos(t*.30)-.25-.9*u_charge*run);
  flow-=normalize(p+vec2(.0001))*.22*clear;
  vec2 q=flow*3.5+vec2(u_seed, -t*.12);
  vec2 warp=vec2(fbm(q+vec2(t*.075,0.)),
                 fbm(q+vec2(5.2,1.3)-vec2(t*.04,t*.055)));
  
  
  
  vec3 volume=vec3(flow*4.2+.72*(warp-.48)+u_seed,t*.15+u_seed*.31);
  float body=cloud(volume);
  float fine=noise3(volume*3.3+vec3(0.,0.,t*.12));
  float billow=smoothstep(.26,.74,body+.045*(fine-.5));
  float ridge=pow(max(0.,1.-abs(body-.53)*4.6),2.);

  
  
  float edge=smoothstep(.10,.48,radius);
  float lower=1.-smoothstep(.02,.72,uv.y);
  float bank=.20+.62*edge+.24*lower;
  float breathing=.90+.10*sin(t*.73+warp.x*5.);
  float density=billow*bank*breathing;
  density*=1.+.18*run+.08*radar*sin(t*4.2);
  float opening=smoothstep(.12,.44,radius);
  density*=mix(1.,opening,clear*.4);   
  density*=1.+.35*u_charge;

  
  
  vec3 dark=vec3(.006,.052,.028);   
  vec3 shadow=vec3(.003,.043,.022);
  vec3 green=vec3(.022,.40,.18);
  vec3 light=vec3(.12,.54,.28);
  float lit=smoothstep(.35,.66,body);
  vec3 smoke=mix(shadow,green,lit);
  smoke=mix(smoke,light,ridge*.20*lit);
  smoke*=.90+.16*warp.y;
  
  float lightDensity=cloud(volume+vec3(.15,.20,.12));
  smoke*=clamp(.95+4.1*(lightDensity-body),.55,1.42);
  smoke*=1.+.82*u_charge;
  float alpha=clamp(density*1.50,0.,.93);
  float vignette=1.-.27*smoothstep(.35,.72,radius);

  if(u_foreground>.5) {
    
    float veil=smoothstep(.33,.68,body)*(.28+.55*edge+.19*lower);
    veil*=.67+.25*sin(t*.51+warp.y*6.);
    veil*=mix(1.,opening,max(clear,.7*run))*(1.-.30*run+.25*u_charge);   
    alpha=clamp(veil*.58*u_opacity,0.,.76);
    gl_FragColor=vec4(smoke*vignette,alpha);
  } else {
    vec3 color=mix(dark,smoke,alpha*u_opacity);
    
    color+=vec3(.002,.018,.009)*edge*billow;
    color+=vec3(.008,.10,.036)*u_charge*(.45+.55*billow);
    color+=vec3(.020,.15,.075)*clear*(1.-smoothstep(.0,.48,radius));   
    gl_FragColor=vec4(color*vignette,1.);
  }
}`,Me=new WeakMap,he=l((i,w=0,K=1)=>Math.max(w,Math.min(K,i)),"clamp"),_=l(i=>(i=he(i),i*i*(3-2*i)),"smooth"),Be=l(i=>{i=he(i);const w=1.9;return 1+(w+1)*Math.pow(i-1,3)+w*Math.pow(i-1,2)},"backOut"),Re=l((i,w=0)=>Number.isFinite(Number(i))?Number(i):w,"finite");function De(i,{foreground:w=!1,seed:K=7,scale:ae=.8,speed:ie=1.2}={}){const n=i.getContext("webgl",{alpha:!0,antialias:!1,depth:!1,stencil:!1,premultipliedAlpha:!1,preserveDrawingBuffer:!0,powerPreference:"low-power"});let $=!1,x=0,k=0,m,D;const y={idle:0,run:1,radar:2,reveal:3};if(!n){const h=i.getContext("2d");return{backend:"canvas2d",render(j,W,q,ue=0){if($||!h)return;const F=i.getBoundingClientRect(),I=ae*Math.min(2,i.ownerDocument?.defaultView?.devicePixelRatio||1),v=Math.max(1,Math.round(F.width*I)),X=Math.max(1,Math.round(F.height*I));(v!==x||X!==k)&&(i.width=x=v,i.height=k=X),h.clearRect(0,0,v,X),w||(h.fillStyle="#03110a",h.fillRect(0,0,v,X));const be=(W==="reveal"?1-_(q/1.25)*.6:1)*(1+ue*.7);for(let G=0;G<14;G++){const O=G*2.39996+j*.08,S=v*(.12+G%4*.09),se=v*.5+Math.cos(O)*S,fe=X*.5+Math.sin(O*1.13)*S,J=v*(.22+.04*Math.sin(j*.4+G)),Q=h.createRadialGradient(se,fe,0,se,fe,J);Q.addColorStop(0,`rgba(30,153,80,${be*(w?.065:.16)})`),Q.addColorStop(1,"rgba(2,22,12,0)"),h.fillStyle=Q,h.fillRect(se-J,fe-J,J*2,J*2)}},destroy(){$=!0,h?.clearRect(0,0,x,k)}}}const H=l((h,j)=>{const W=n.createShader(h);if(n.shaderSource(W,j),n.compileShader(W),!n.getShaderParameter(W,n.COMPILE_STATUS))throw n.deleteShader(W),new Error("Mystery smoke shader compile failed");return W},"compile"),ne=H(n.VERTEX_SHADER,it),s=H(n.FRAGMENT_SHADER,nt);if(m=n.createProgram(),n.attachShader(m,ne),n.attachShader(m,s),n.linkProgram(m),n.deleteShader(ne),n.deleteShader(s),!n.getProgramParameter(m,n.LINK_STATUS))throw n.deleteProgram(m),new Error("Mystery smoke shader link failed");D=n.createBuffer(),n.bindBuffer(n.ARRAY_BUFFER,D),n.bufferData(n.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,-1,1,1,-1,1,1]),n.STATIC_DRAW),n.useProgram(m);const b=n.getAttribLocation(m,"a_position");n.enableVertexAttribArray(b),n.vertexAttribPointer(b,2,n.FLOAT,!1,0,0);const p=Object.fromEntries(["resolution","time","phase","elapsed","foreground","opacity","seed","charge"].map(h=>[h,n.getUniformLocation(m,`u_${h}`)])),g=l(h=>{h.preventDefault(),$=!0},"lost");return i.addEventListener("webglcontextlost",g),{backend:"webgl",render(h,j,W,q=0){if($)return;const ue=i.getBoundingClientRect(),F=ae*Math.min(2,i.ownerDocument?.defaultView?.devicePixelRatio||1),I=Math.max(1,Math.round(ue.width*F)),v=Math.max(1,Math.round(ue.height*F));(I!==x||v!==k)&&(i.width=x=I,i.height=k=v,n.viewport(0,0,I,v)),n.useProgram(m),n.uniform2f(p.resolution,x,k),n.uniform1f(p.time,h*ie+K*.1),n.uniform1f(p.phase,y[j]??0),n.uniform1f(p.elapsed,Math.max(0,W)),n.uniform1f(p.foreground,w?1:0),n.uniform1f(p.opacity,w?.3:1),n.uniform1f(p.charge,he(q)),n.uniform1f(p.seed,K),n.drawArrays(n.TRIANGLES,0,6)},destroy(){i.removeEventListener("webglcontextlost",g),$||(n.deleteBuffer(D),n.deleteProgram(m),n.clearColor(0,0,0,0),n.clear(n.COLOR_BUFFER_BIT)),$=!0}}}l(De,"createSmokeLayer");function Ce(i){const w={low:[],high:[],jack:[]},K=l(s=>/^rub:/.test(String(s?.key||"")),"cash"),ae=i.some(s=>!K(s)),ie=i.map((s,b)=>({index:b,rub:Number(s.rub)||0,group:s.group})).filter(s=>!ae||!K(i[s.index])).filter((s,b,p)=>s.group!=="low"||!p.some(g=>g.group==="high"||g.group==="jack"));ie.every(s=>!w[s.group])?ie.slice().sort((s,b)=>s.rub-b.rub).forEach((s,b,p)=>{w[b<p.length/3?"low":b<p.length*2/3?"high":"jack"].push(s.index)}):ie.forEach(s=>(w[s.group]||w.high).push(s.index));const n={low:.42,high:.42,jack:.35},$={low:[],high:[],jack:[]},x=l(s=>{for(let b=s.length-1;b>0;b--){const p=Math.floor(Math.random()*(b+1));[s[b],s[p]]=[s[p],s[b]]}return s},"shuffle");let k=0,m=[],D=-1,y=0,H="";function ne(){let s=Object.keys(w).filter(h=>w[h].length);if(!s.length)return-1;y>=2&&s.length>1&&(s=s.filter(h=>h!==H));let b=Math.random()*s.reduce((h,j)=>h+n[j],0),p=s[s.length-1];for(const h of s)if(b-=n[h],b<=0){p=h;break}$[p].length||($[p]=x(w[p].slice()));let g=$[p].pop();if(g===D&&$[p].length){const h=$[p].pop();$[p].unshift(g),g=h}return y=p===H?y+1:1,H=p,D=g,g}return l(ne,"next"),{at(s){for((!m.length||s<k||s-k-m.length>8)&&(k=s,m=[]);s>=k+m.length;)m.push(ne());return s-k>6&&(m.splice(0,s-k-2),k=s-2),m[s-k]}}}l(Ce,"createShowcase");export function mountMysteryScene({ring:i,center:w,source:K,onPhase:ae,onCycle:ie,keepSource:n=!1}={}){if(!i?.ownerDocument||!i.querySelector)throw new TypeError("Mystery scene requires a native ring element");if(Me.has(i))return Me.get(i);const $=i.ownerDocument,x=$.defaultView;w||=i.querySelector(".u9-center, .up-ring__center, [data-center]");const k=x.matchMedia?.("(prefers-reduced-motion: reduce)").matches===!0,m=l((e,o,t)=>{const a=$.createElement(e);return a.className=o,t?.append(a),a},"own"),D=m("div","m7m-halo",i);D.setAttribute("aria-hidden","true");const y=m("div","m7m-stage",i);y.setAttribute("aria-hidden","true");const H=m("canvas","m7m-smoke m7m-smoke--back",y),ne=m("div","m7m-items",y),s=m("canvas","m7m-smoke m7m-smoke--front",y),b=m("canvas","m7m-effects",y),p=b.getContext("2d"),g=m("img","m7m-item m7m-winner",y);g.alt="",g.draggable=!1;const h=m("strong","m7m-result m7m-victory",y);h.innerHTML="<span>ПОБЕДА</span>";const j=m("span","m7m-result m7m-quiet",y);j.innerHTML="<span>Выпало</span>";const W=[h,j].map(e=>{const o=$.createElement("em");return o.className="m7m-plus",o.hidden=!0,e.append(o),o}),q=[m("img","m7m-item",ne),m("img","m7m-item",ne)];for(const e of q)e.alt="",e.draggable=!1,e.decoding="async";const ue=w?.classList.contains("m7m-native-center");w?.classList.add("m7m-native-center"),i.classList.add("m7m-ring");let F=!1,I=!1,v=0,X=0,be=x.performance.now(),G=0,O=!1,S=0,se=0,fe=0,J=0,Q="normal",E=[],Y=null,d=null,We=0,ve=null,Z=Promise.resolve(),me=[],V=null,_e=0,$e=0;const we=new Map,Ve=k?.18:.85,ee=l(()=>I?v:X+(x.performance.now()-be)/1e3,"now");function le(e,o){we.has(e)||we.set(e,[i.style.getPropertyValue(e),i.style.getPropertyPriority(e)]),i.style.setProperty(e,String(o))}l(le,"setVar");function Fe(){i.classList.remove("m7m-active");for(const[e,[o,t]]of we)o?i.style.setProperty(e,o,t):i.style.removeProperty(e);we.clear(),V=null}l(Fe,"restoreRing");function Te(){if(V)return;const e=[...i.querySelectorAll('[id="upArc"] stop')],o=i.querySelector("[data-arc]"),t=l((c,r,u)=>c&&x.getComputedStyle(c).getPropertyValue(r)||u,"color"),a=o?parseFloat(x.getComputedStyle(o).strokeDasharray):0;V={a:t(e[0],"stop-color","#ffe18a"),m:t(e[1],"stop-color","#fcd45e"),b:t(e[2],"stop-color","#f7c43b"),dash:Number.isFinite(a)?he(a,0,360):0,track:t(i.querySelector(".u9-ring__track,.up-ring__track"),"stroke","#343e56")}}l(Te,"capturePalette");function Ue(){me.length||(me=[De(H,{seed:7,scale:.8,speed:1.25}),De(s,{foreground:!0,seed:19,scale:.65,speed:1.15})])}l(Ue,"ensureSmoke");function ke(){const e=i.querySelector(".u9-ring__disc,.up-ring__disc"),t=e?.ownerSVGElement?.viewBox?.baseVal;if(e&&t?.width&&t?.height){const L=Re(e.getAttribute("r")),U=Re(e.getAttribute("cx")),T=Re(e.getAttribute("cy"));Object.assign(y.style,{left:`${(U-L-t.x)/t.width*100}%`,top:`${(T-L-t.y)/t.height*100}%`,width:`${2*L/t.width*100}%`,height:`${2*L/t.height*100}%`}),Object.assign(D.style,{left:y.style.left,top:y.style.top,width:y.style.width,height:y.style.height})}const a=y.getBoundingClientRect(),c=Math.min(1.5,x.devicePixelRatio||1);y.style.setProperty("--m7m-caption-size",`${Math.min(20,Math.max(10,a.width*.12))}px`);const r=Math.max(1,Math.round(a.width*c)),u=Math.max(1,Math.round(a.height*c));(b.width!==r||b.height!==u)&&(b.width=r,b.height=u)}l(ke,"measure");const ze=typeof x.ResizeObserver=="function"?new x.ResizeObserver(ke):null;ze?.observe(i),x.addEventListener("resize",ke,{passive:!0}),ke();function Ee(e){if(typeof e=="string")return E.find(a=>a.key===e)||null;if(!e||typeof e!="object")return null;const o=typeof e.img=="string"?e.img:e.img?.md||e.img?.sm;if(typeof o!="string"||!o.trim())return null;let t;try{t=new URL(o,$.baseURI)}catch{return null}return!["http:","https:","data:","blob:"].includes(t.protocol)||t.pathname.startsWith("/api/")?null:{...e,key:String(e.key||e.id||t.pathname),name:String(e.name||""),img:t.href}}l(Ee,"normalized");function Le(e){const o=new Map;for(const t of Array.isArray(e)?e:[]){const a=Ee(t);a&&!o.has(a.key)&&o.set(a.key,a)}return[...o.values()]}l(Le,"normalizeList");const Ke=l(e=>Math.floor(Math.max(0,e)/R.period),"slotOf");function pe(e,o){const t=E[o];return t?(e.dataset.key!==t.key&&(e.dataset.key=t.key,e.src=t.img),t):(e.removeAttribute("src"),e.dataset.key="",null)}l(pe,"want");function Ne(e){if(E=e.slice(),Y=E.length?Ce(E):null,!Y){for(const a of q)pe(a,-1);return Z=Promise.resolve(),Z}const o=Ke(ee());pe(q[o&1],Y.at(o)),pe(q[o+1&1],Y.at(o+1));const t=q[o&1];return Z=Promise.race([t.decode().then(()=>!0,()=>!1),new Promise(a=>x.setTimeout(()=>a(!1),1200))]),Z}l(Ne,"showPool");function xe(e=!1,o){!d||d.resolved||(d.resolved=!0,d.resolve({prize:d.prize,stake:d.stake,upgraded:d.upgraded,caption:d.upgraded?"ПОБЕДА":"Выпало",cancelled:e,...o?{reason:o}:{}}))}l(xe,"resolveRound");function je(e){if(typeof ae=="function")try{ae({phase:e,mode:O,roundId:d?.id||null,upgraded:d?.upgraded??null,jack:!!d?.jack})}catch{}}l(je,"emit");function Ye(e){Q!==e&&(Q=e,y.dataset.phase=e,je(e))}l(Ye,"publish");const Se=l(e=>e?Math.max(0,v-e.start)*e.speed:0,"elapsedOf");function Ie(e,o){const t=[.15,.65],a=Math.min(o,Number.isFinite(e.ghostAt)?e.ghostAt-.2:o);for(let c=.65+R.ping;c<=a;c+=R.ping)t.push(c);return t.filter(c=>c<=o)}l(Ie,"waves");function He(e,o){if(o<=.001)return;const t=e.createRadialGradient(0,0,0,0,0,66);t.addColorStop(0,`rgba(252,255,249,${o*.98})`),t.addColorStop(.1,`rgba(213,255,230,${o*.83})`),t.addColorStop(.45,`rgba(52,239,143,${o*.27})`),t.addColorStop(1,"rgba(30,218,128,0)"),e.fillStyle=t,e.fillRect(-72,-72,144,144);for(let a=0;a<8;a++){const c=a*Math.PI/4+.18,r=(a%2?51:91)*(.68+.32*o);e.save(),e.rotate(c);const u=e.createLinearGradient(0,0,r,0);u.addColorStop(0,`rgba(245,255,248,${o})`),u.addColorStop(.35,`rgba(163,255,205,${o*.78})`),u.addColorStop(1,"rgba(80,255,174,0)"),e.strokeStyle=u,e.lineWidth=a%2?1:1.55,e.beginPath(),e.moveTo(0,0),e.lineTo(r,0),e.stroke(),e.restore()}}l(He,"drawStar");function Xe(e,o,t,a,c){if(!p)return;const r=p,u=b.width,L=b.height;if(r.setTransform(1,0,0,1,0,0),r.clearRect(0,0,u,L),k)return;r.save(),r.translate(u/2,L/2);const U=Math.min(u,L)/210;r.scale(U,U);const T=e?e.abortAt!=null?1-c:0:1;if(T>.001&&E.length){for(let N=0;N<2;N++)r.save(),r.rotate(v*(N?-.19:.22)+N*1.6),r.strokeStyle=`rgba(77,189,132,${(N?.28:.36)*T})`,r.lineWidth=.65,r.beginPath(),r.arc(0,0,54+N*15,.35,Math.PI*1.78),r.stroke(),r.restore();const P=v%2.8/2.8;r.strokeStyle=`rgba(120,240,176,${.2*T*(1-P)*_(P/.08)})`,r.lineWidth=.7,r.beginPath(),r.arc(0,0,16+P*84,0,Math.PI*2),r.stroke()}if(!e||c<=.001){r.restore();return}if(r.globalCompositeOperation="lighter",t){const P=a,N=_(P/.5),z=Math.exp(-Math.max(0,P-.9)*1.9),f=e.upgraded?e.jack?1.25:1:.32,A=(1-_(P/.24))*(e.upgraded?.85:.38);if(A>.001){const M=r.createRadialGradient(0,-4,0,0,-4,96);M.addColorStop(0,`rgba(245,255,248,${A})`),M.addColorStop(.4,`rgba(150,255,196,${A*.45})`),M.addColorStop(1,"rgba(40,230,130,0)"),r.fillStyle=M,r.fillRect(-105,-105,210,210)}const C=N*z*f,B=r.createRadialGradient(0,-4,2,0,-4,98);B.addColorStop(0,`rgba(242,255,246,${C*.46})`),B.addColorStop(.27,`rgba(149,255,193,${C*.31})`),B.addColorStop(.65,`rgba(68,224,139,${C*.09})`),B.addColorStop(1,"rgba(26,226,116,0)"),r.fillStyle=B,r.fillRect(-105,-105,210,210);const re=r.createRadialGradient(0,-4,38,0,-4,104);re.addColorStop(0,"rgba(129,255,177,0)"),re.addColorStop(.48,`rgba(154,255,190,${C*.21})`),re.addColorStop(.76,`rgba(84,243,153,${C*.14})`),re.addColorStop(1,"rgba(36,224,121,0)"),r.fillStyle=re,r.fillRect(-105,-109,210,210);for(let M=0;M<(e.upgraded?12:6);M++){const oe=M*2.399963+.15,ge=(80+M*17%25)*(.7+.3*N),ye=25+M%3*4,Ae=C*(.44+M%4*.12);r.save(),r.rotate(oe+Math.sin(P*.7+M)*.012);const de=r.createLinearGradient(ye,0,ge,0);de.addColorStop(0,"rgba(130,255,182,0)"),de.addColorStop(.24,`rgba(224,255,234,${Ae})`),de.addColorStop(.72,`rgba(147,255,191,${Ae*.68})`),de.addColorStop(1,"rgba(57,240,133,0)"),r.strokeStyle=de,r.lineWidth=M%3?1.35:2.15,r.shadowColor=`rgba(141,255,184,${C*.62})`,r.shadowBlur=5,r.beginPath(),r.moveTo(ye,0),r.lineTo(ge,0),r.stroke(),r.restore()}if(e.upgraded){r.strokeStyle=`rgba(128,243,171,${C*.28})`,r.lineWidth=.65;for(const M of[62,67])r.beginPath(),r.arc(0,0,M+N*2,0,Math.PI*2),r.stroke()}const Pe=e.upgraded?e.jack?26:16:5;for(let M=0;M<Pe;M++){const oe=P-.12-M%5*.05;if(oe<=0||oe>1.5)continue;const ge=M*2.399963+.7,ye=32+oe*(18+M%4*10),Ae=Math.sin(oe/1.5*Math.PI)*f*.7,de=Math.cos(ge)*ye,ot=Math.sin(ge)*ye-oe*oe*4;r.fillStyle=`rgba(187,255,212,${Ae})`,r.beginPath(),r.arc(de,ot,M%3?.7:1.1,0,Math.PI*2),r.fill()}}else{He(r,_(o/.14)*(1-_((o-.2)/.34))*c);const P=!e.prize&&o>R.radar,N=Math.max(_((o-.08)/.25)*(1-_((o-1.2)/.45)),P?.32+.1*Math.sin(o*4):0)*c*(Number.isFinite(e.ghostAt)?1-_((o-e.ghostAt+.3)/.3):1);if(N>.001)for(let z=0;z<4;z++){const f=25+z*16+3*Math.sin(o*1.8+z*.4);r.lineWidth=z===1?1.3:.7,r.strokeStyle=`rgba(${z===1?"127,255,191":"45,217,143"},${N*(z===3?.48:.76)})`,r.beginPath(),r.arc(0,0,f,0,Math.PI*2),r.stroke()}for(const z of Ie(e,o)){const f=o-z;f>.95||(r.strokeStyle=`rgba(152,255,201,${(1-f/.95)*.7*c})`,r.lineWidth=.9,r.beginPath(),r.arc(0,0,8+f/.95*92,0,Math.PI*2),r.stroke())}if(o>.55){const z=_((o-.55)/.3)*(e.prize?1-_((o-e.ghostAt)/.35):1)*c;for(let f=0;f<4;f++){const A=Math.pow(Math.max(0,Math.sin(o*6.3+f*2.7)),10)*z;A<.015||(r.save(),r.rotate(f*2.13+.4+o*.05),r.strokeStyle=`rgba(91,223,151,${A*.34})`,r.lineWidth=.65,r.beginPath(),r.moveTo(14,-5),r.lineTo(27,3),r.lineTo(34,-3),r.lineTo(45,5),r.lineTo(65,2),r.stroke(),r.restore())}}if(o>R.swirl){const z=Number.isFinite(e.ghostAt)?e.ghostAt:o+1.2,f=_((o-R.swirl)/Math.max(.4,z-R.swirl))*.5*c;r.globalCompositeOperation="source-over";const A=r.createRadialGradient(0,0,4,0,0,104);A.addColorStop(0,`rgba(0,10,5,${f})`),A.addColorStop(.6,`rgba(0,10,5,${f*.7})`),A.addColorStop(1,"rgba(0,10,5,0)"),r.fillStyle=A,r.fillRect(-105,-105,210,210)}}r.restore()}l(Xe,"effects");function te(e){if(F)return;const o=v;if(v=Math.max(0,Re(e)),S=se+(fe-se)*_((v-J)/Ve),!O&&S<=1e-4&&(S=0),S>0||O){Te(),i.classList.add("m7m-active"),le("--m7m-mix",S.toFixed(5)),le("--m7m-normal",(1-S).toFixed(5));const f=l((A,C)=>`color-mix(in srgb, ${A} ${(100-S*100).toFixed(3)}%, ${C})`,"blend");le("--m7m-arc-a",f(V.a,"#65e99b")),le("--m7m-arc-m",f(V.m,"#36cc7d")),le("--m7m-arc-b",f(V.b,"#14864a")),le("--m7m-track",f(V.track,"#234e36")),le("--m7m-dash",`${V.dash+(360-V.dash)*S} ${360-V.dash-(360-V.dash)*S}`)}else Fe();y.style.opacity=String(S),y.style.visibility=S>1e-4?"visible":"hidden",y.setAttribute("aria-hidden",String(S<.001));for(const f of q)f.style.opacity="0";g.style.opacity="0",ve=null,h.style.opacity="0",j.style.opacity="0";let t=d,a=Se(t),c=1;t&&t.abortAt!=null&&(c=1-_((a-t.abortAt)/R.abort),c<=0&&(xe(!0,t.abortReason||"abort"),d=null,t=null,a=0,c=1)),t&&t.prize&&!t.winnerReady&&a>=t.ghostAt&&a<t.arrived+2.5&&(t.ghostAt=a,t.revealAt=a+R.ghost,t.settleAt=t.revealAt+R.hold);const r=!!t&&a>=t.revealAt,u=r?a-t.revealAt:0;let L="idle",U=v,T=0,P=S>.001&&S<.999?"morph":O?"mystery":"normal";if(t){if(P=r?t.upgraded?"win":"cheap":a>=t.ghostAt?"ghost":a>=R.swirl?"charge":a>=.12?"radar":"launch",t.abortAt!=null&&(P="abort"),r)L="reveal",U=u,T=Math.exp(-u*1.45)*(t.upgraded?1:.65);else{L=a<R.radar?"radar":"run";const A=Number.isFinite(t.revealAt)?t.revealAt:a+1.6;T=a>R.swirl?_((a-R.swirl)/Math.max(.5,A-R.swirl))*(t.prize?1:.72+.06*Math.sin(a*5)):0,T*=c}const f=t.prize&&r?t.pings:Ie(t,a).length;f>t.pings&&t.abortAt==null&&(t.pings=f,je("ping"))}const N=he(v-o,0,.1);_e+=N*(1+1.8*T),$e=v;const z=t?t.abortAt!=null?1-c:1-_(a/.15):1;if(S>.001&&Y&&z>.001){const f=Math.max(0,v)/R.period,A=Math.floor(f),C=f-A,B=q[A&1],re=pe(B,Y.at(A));if(pe(q[A+1&1],Y.at(A+1)),re&&B.complete&&B.naturalWidth>0){const Pe=_(C/.2)*(1-_((C-.58)/.36))*z;B.style.opacity=String(Pe),B.style.transform=k?"none":`translateY(${6-9*C}px) scale(${.92+C*.07}) rotate(${1.5-C*3}deg)`,B.style.filter="drop-shadow(0 6px 14px rgba(0,0,0,.5))",ve=re.key}}if(t&&t.prize&&!t.cash&&!r&&a>=t.ghostAt){const f=_((a-t.ghostAt)/(R.ghost*.8));g.style.opacity=String(_((a-t.ghostAt)/.1)*.95*c),g.style.clipPath=k?"none":`inset(0 ${(100-100*f).toFixed(1)}% 0 0)`,g.style.transform=k?"none":"scale(.92)",g.style.filter="brightness(0) drop-shadow(0 0 1px #c4ffdc) drop-shadow(0 0 1px #c4ffdc) drop-shadow(0 0 7px #3ddc84)",g.classList.remove("m7m-winner--quiet")}if(r){const f=k?1:Be(u/.32);g.style.filter="drop-shadow(0 8px 18px rgba(0,0,0,.5))",g.style.clipPath="none",g.style.opacity=String(Math.max(_(u/.08),.95)),g.style.transform=k?"none":`scale(${(.84+.12*f).toFixed(4)})`,g.classList.toggle("m7m-winner--quiet",!t.upgraded);const A=t.upgraded?h:j,C=he((u-R.caption)/.14);A.style.opacity=String(_(C)),A.style.transform=k?"none":`scale(${(1.22-.22*Be(C)).toFixed(4)})`,ve=t.prize.key}if(D.style.opacity=String(S*(.1+T*.45+(r?Math.exp(-u*.9)*(t.upgraded?.32:.1):0))),S>.001){Ue();for(const f of me)f.render(_e,L,U,T)}Xe(t,a,r,u,c),Ye(P),t&&Number.isFinite(t.settleAt)&&a>=t.settleAt&&xe()}l(te,"draw");function Je(){G=0,!(F||I)&&(te(ee()),ce())}l(Je,"tick");function ce(){!F&&!I&&!G&&(O||S>1e-4||d&&!d.resolved)&&(G=x.requestAnimationFrame(Je))}l(ce,"schedule");function qe(e,o={}){if(F)return;const t=ee();te(t);const a=!!e;if(a===O&&!o.immediate){ce();return}a?(Te(),d||Ne(E)):(xe(!0,"mode-off"),d=null),O=a,se=o.immediate?Number(a):S,fe=Number(a),J=t,o.immediate&&(S=Number(a)),te(t),ce()}l(qe,"setMode");function Qe(e){if(F)return Promise.resolve([]);const o=Le(e);if(d?.resolved&&(d=null),!d){const t=Ne(o);return te(ee()),t}return E=o,Y=E.length?Ce(E):null,Z}l(Qe,"setPool");function Ge({fast:e=!1}={}){if(F)return null;if(d&&!d.resolved&&d.abortAt==null)return d.id;const o=ee();O||qe(!0,{immediate:!0});let t;const a=new Promise(c=>{t=c});return d={id:++We,start:o,speed:e||k?3.2:1,prize:null,stake:0,upgraded:null,jack:!1,arrived:null,ghostAt:1/0,revealAt:1/0,settleAt:1/0,abortAt:null,abortReason:"",winnerReady:!1,pings:0,resolved:!1,resolve:t,promise:a},g.removeAttribute("src"),Q="",te(o),ce(),d.id}l(Ge,"launch");function Ze(e="error"){F||!d||d.resolved||d.prize||d.abortAt!=null||(d.abortAt=Se(d),d.abortReason=String(e),te(ee()),ce())}l(Ze,"abort");function et({prize:e,stake:o,pool_seen:t,fast:a=!1}={}){if(F)return Promise.reject(new Error("Mystery scene is destroyed"));if(d&&!d.resolved&&d.prize)return d.promise;const c=Ee(e),r=Number(typeof o=="object"?o?.rub:o);if(!c||!Number.isFinite(Number(c.rub))||Number(c.rub)<=0||!Number.isFinite(r)||r<=0)return Promise.reject(new TypeError("Mystery requires a gift with img/rub and a positive stake"));Array.isArray(t)&&(E=Le(t),Y=E.length?Ce(E):null),(!d||d.resolved||d.abortAt!=null)&&Ge({fast:a});const u=d,L=ee();v=Math.max(v,L);const U=Se(u);u.prize=c,u.stake=r,u.upgraded=Number(c.rub)>r,u.cash=/^rub:/.test(String(c.key));const T=Math.max(0,Math.floor(Number(u.cash?c.rub:c.change)||0));for(const P of W)P.hidden=!T,P.textContent=T?"+"+T.toLocaleString("ru-RU")+" ₽ на баланс":"",P.parentElement.classList.toggle("m7m-with-plus",!!T);return y.classList.toggle("m7m-has-plus",!!T),u.jack=c.group==="jack"||Number(c.rub)>r*10,u.arrived=U,u.revealAt=Math.max(R.minReveal,U+R.afterResult),u.ghostAt=u.revealAt-R.ghost,u.settleAt=u.revealAt+R.hold,u.winnerReady=!1,g.src=c.img,g.decode().then(()=>{u.winnerReady=!0},()=>{u.winnerReady=!0}),Z=Promise.all([Z,g.decode().catch(()=>!1)]),te(L),ce(),u.promise}l(et,"play");function tt(e){F||I===!!e||(v=ee(),I=!!e,x.cancelAnimationFrame(G),G=0,X=v,be=x.performance.now(),ce())}l(tt,"setManual");function rt(){if(!F){xe(!0,"destroy"),F=!0,x.cancelAnimationFrame(G),ze?.disconnect(),x.removeEventListener("resize",ke);for(const e of me)e.destroy();Fe(),y.remove(),D.remove(),i.classList.remove("m7m-ring"),ue||w?.classList.remove("m7m-native-center"),Me.delete(i)}}l(rt,"destroy");const Oe={get ready(){return Z},setMode:qe,setPool:Qe,launch:Ge,abort:Ze,play:et,setManual:tt,render(e){te(e)},destroy:rt,getState(){const e=d;return{mode:O,mix:S,phase:Q,manual:I,busy:!!e&&!e.resolved,elapsed:Se(e),poolKeys:E.map(o=>o.key),shownKeys:E.map(o=>o.key),displayedKey:ve,upgraded:e?.upgraded??null,caption:e?.prize?e.upgraded?"ПОБЕДА":"Выпало":null,timings:MYSTERY_TIMINGS,prizeKey:e?.prize?.key||null,arrived:e?.arrived??null,ghostAt:e&&Number.isFinite(e.ghostAt)?e.ghostAt:null,revealAt:e&&Number.isFinite(e.revealAt)?e.revealAt:null,smokeTime:_e,smokeClock:$e,smokeBackends:me.map(o=>o.backend),reducedMotion:k,destroyed:F}}};return Me.set(i,Oe),Oe}l(mountMysteryScene,"mountMysteryScene");export default mountMysteryScene;
