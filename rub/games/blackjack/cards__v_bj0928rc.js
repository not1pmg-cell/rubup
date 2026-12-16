var j=Object.defineProperty;var i=(t,e)=>j(t,"name",{value:e,configurable:!0});const w='viewBox="0 0 250 350"';export const SUIT_PATH={hearts:"M50 93C43 84 6 61 6 33.5 6 17.5 17.8 6.5 31.5 6.5c8.6 0 15.3 4.6 18.5 11.8C53.2 11.1 59.9 6.5 68.5 6.5 82.2 6.5 94 17.5 94 33.5 94 61 57 84 50 93z",diamonds:"M50 3.5C58.6 20.5 71 36 86.5 50 71 64 58.6 79.5 50 96.5 41.4 79.5 29 64 13.5 50 29 36 41.4 20.5 50 3.5z",spades:"M50 4c6.8 13.6 44 34.2 44 57.4 0 13.2-10.4 21.6-22.4 21.6-8.4 0-14.8-4.2-18.2-10.4.9 9.6 4.6 16.9 11.6 23.4H35c7-6.5 10.7-13.8 11.6-23.4-3.4 6.2-9.8 10.4-18.2 10.4C16.4 83 6 74.6 6 61.4 6 38.2 43.2 17.6 50 4z",clubs:"M50 6.5a19.5 19.5 0 0 1 16.4 30A19.5 19.5 0 1 1 55.5 67.8c1 11 4.4 18.9 10.6 28.2H33.9c6.2-9.3 9.6-17.2 10.6-28.2A19.5 19.5 0 1 1 33.6 36.5 19.5 19.5 0 0 1 50 6.5z"};const n={hearts:!0,diamonds:!0},y={r:{stroke:"#6A0F35",gems:["#2F62E0","#1E9A6A","#E8EEFF"]},b:{stroke:"#241C74",gems:["#D8243F","#1E9A6A","#E8EEFF"]}},f=i((t,e,o,s)=>`<circle cx="${t}" cy="${e}" r="${o}" fill="${s}"/><circle cx="${t-o*.32}" cy="${e-o*.34}" r="${(o*.34).toFixed(2)}" fill="#fff" fill-opacity=".75"/>`,"GEM"),c=i((t,e,o)=>`<circle cx="${t}" cy="${e}" r="${o}" fill="url(#bjdPearl)"/><circle cx="${t}" cy="${e}" r="${o}" fill="none" stroke="#5B6690" stroke-opacity=".4" stroke-width=".6"/>`,"PEARL");function g(t,e){const o=`url(#bjdMet${e})`,s=`url(#bjdMet${e}D)`,r=y[e].stroke,[l,p,h]=y[e].gems;if(t==="K")return`<path d="M9 50 5 17.5c5.6 6.8 10.6 10.4 14.6 10.8 3.9-.4 6.6-4 8.6-11.3 3.2 8.7 6.6 12.9 10.6 13 4.2-.4 8-7.4 11.2-21.8 3.2 14.4 7 21.4 11.2 21.8 4 0 7.4-4.3 10.6-13 2 7.3 4.7 10.9 8.6 11.3 4-.4 9-4 14.6-10.8L91 50z" fill="${o}" stroke="${r}" stroke-width="1" stroke-linejoin="round"/>
    <path d="M13 44.5c10-3 22-4.2 37-4.2s27 1.2 37 4.2" fill="none" stroke="#fff" stroke-opacity=".55" stroke-width="1"/>
    <rect x="8" y="47" width="84" height="12.5" rx="3" fill="${s}" stroke="${r}" stroke-width="1"/>
    <path d="M10 49.2h80" stroke="#fff" stroke-opacity=".45" stroke-width=".9"/>
    ${f(50,53.3,3.6,h)}${f(30,53.3,2.7,l)}${f(70,53.3,2.7,l)}${f(16,53.3,2,p)}${f(84,53.3,2,p)}
    ${c(5,15.5,3.4)}${c(28.2,14.6,3)}${c(71.8,14.6,3)}${c(95,15.5,3.4)}
    <path d="M48.3 1.5h3.4v3.2h3.2v3.4h-3.2v4.6h-3.4V8.1h-3.2V4.7h3.2z" fill="${o}" stroke="${r}" stroke-width=".8" stroke-linejoin="round"/>`;if(t==="Q")return`<path d="M6 52C8 38 16 30 24 30c3.2 0 5.6 1.4 7.2 3.4C33.6 25 40.6 18.6 50 13.6c9.4 5 16.4 11.4 18.8 19.8 1.6-2 4-3.4 7.2-3.4 8 0 16 8 18 22-14-4.4-28-6.4-44-6.4S20 47.6 6 52z" fill="${o}" stroke="${r}" stroke-width="1" stroke-linejoin="round"/>
    <path d="M9 57.5C22 52.5 35 50.5 50 50.5s28 2 41 7l1.2-6C78 46.3 64.4 44 50 44s-28 2.3-42.2 7.5z" fill="${s}" stroke="${r}" stroke-width="1" stroke-linejoin="round"/>
    <path d="M15 48.5c11-3.2 22.4-4.6 35-4.6s24 1.4 35 4.6" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width=".9"/>
    <path d="M50 20.5c4.4 5.2 6.6 9.6 6.6 13.2a6.6 6.6 0 0 1-13.2 0c0-3.6 2.2-8 6.6-13.2z" fill="${e==="r"?"#2F62E0":"#D8243F"}" stroke="${e==="r"?"#132E86":"#7A1024"}" stroke-width=".8"/>
    <path d="M47.4 29.6c.6-2 1.4-3.6 2.6-5.2" stroke="#fff" stroke-opacity=".8" stroke-width="1.3" stroke-linecap="round" fill="none"/>
    ${c(24,27.4,2.8)}${c(76,27.4,2.8)}${c(50,10.4,3)}${c(12.6,38.6,2.2)}${c(87.4,38.6,2.2)}
    ${f(32,50.6,2.2,l)}${f(68,50.6,2.2,l)}${f(50,49.2,2.6,h)}`;const $=i(b=>`<g transform="rotate(${b} 50 40)">
      <path d="M48.1 58V9.5L50 2l1.9 7.5V58z" fill="url(#bjdSteel)" stroke="#4F5A78" stroke-width=".9" stroke-linejoin="round"/><path d="M50 6v50" stroke="#fff" stroke-opacity=".75" stroke-width=".7"/>
      <path d="M38 58.5c4 1.6 8 2.2 12 2.2s8-.6 12-2.2l-.8 4.4c-3.8 1.2-7.4 1.7-11.2 1.7s-7.4-.5-11.2-1.7z" fill="${o}" stroke="${r}" stroke-width=".8" stroke-linejoin="round"/>
      <rect x="48.1" y="64" width="3.8" height="11" rx="1.2" fill="#1C2340"/><path d="M48.1 66.5h3.8M48.1 69.5h3.8M48.1 72.5h3.8" stroke="#8C98C0" stroke-width=".7"/>
      <circle cx="50" cy="78.2" r="3.6" fill="${o}" stroke="${r}" stroke-width=".8"/></g>`,"sword");return $(-36)+$(36)}i(g,"crest");const G=[86,125,164],F=[66,138.7,211.3,284],C={2:[[1,66],[1,284,1]],3:[[1,66],[1,175],[1,284,1]],4:[[0,66],[2,66],[0,284,1],[2,284,1]],5:[[0,66],[2,66],[1,175],[0,284,1],[2,284,1]],6:[[0,66],[2,66],[0,175],[2,175],[0,284,1],[2,284,1]],7:[[0,66],[2,66],[1,120.5],[0,175],[2,175],[0,284,1],[2,284,1]],8:[[0,66],[2,66],[1,120.5],[0,175],[2,175],[1,229.5,1],[0,284,1],[2,284,1]],9:[...[0,2].flatMap(t=>F.map((e,o)=>[t,e,o>1?1:0])),[1,175]],10:[...[0,2].flatMap(t=>F.map((e,o)=>[t,e,o>1?1:0])),[1,102.3],[1,247.7,1]]};export function deckDefs(t){const e=i(s=>`<symbol id="bjs-${s}" viewBox="0 0 100 100" overflow="visible"><path d="${SUIT_PATH[s]}"/></symbol>`,"suitSym"),o=i(s=>`<symbol id="bjS-${s}" viewBox="0 0 100 100" overflow="visible">
    <path d="${SUIT_PATH[s]}" fill="url(#${n[s]?"bjdRed":"bjdInk"})"/>
    <path d="${SUIT_PATH[s]}" fill="url(#bjdGloss)"/>
    <path d="${SUIT_PATH[s]}" fill="none" stroke="${n[s]?"#7E0F24":"#05081A"}" stroke-opacity=".35" stroke-width="1.2"/></symbol>`,"suitRich");return`
  <linearGradient id="bjdRed" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F0405A"/><stop offset=".55" stop-color="#D5213D"/><stop offset="1" stop-color="#A9142D"/></linearGradient>
  <linearGradient id="bjdInk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2C3761"/><stop offset=".55" stop-color="#18203F"/><stop offset="1" stop-color="#0A0E22"/></linearGradient>
  <radialGradient id="bjdGloss" cx="36%" cy="22%" r="62%"><stop offset="0" stop-color="#fff" stop-opacity=".42"/><stop offset=".55" stop-color="#fff" stop-opacity=".06"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>
  <linearGradient id="bjdMetr" x1="0" y1="0" x2=".35" y2="1"><stop offset="0" stop-color="#FFC6D7"/><stop offset=".32" stop-color="#F2628F"/><stop offset=".68" stop-color="#CE2D67"/><stop offset="1" stop-color="#8F1647"/></linearGradient>
  <linearGradient id="bjdMetrD" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#E5467F"/><stop offset="1" stop-color="#8F1647"/></linearGradient>
  <linearGradient id="bjdMetb" x1="0" y1="0" x2=".35" y2="1"><stop offset="0" stop-color="#D3DAFF"/><stop offset=".32" stop-color="#7F8CFF"/><stop offset=".68" stop-color="#5C4EE4"/><stop offset="1" stop-color="#3A2CA2"/></linearGradient>
  <linearGradient id="bjdMetbD" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6B67F6"/><stop offset="1" stop-color="#3A2CA2"/></linearGradient>
  <linearGradient id="bjdLiner" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#F07AA0"/><stop offset=".5" stop-color="#C92A63"/><stop offset="1" stop-color="#E0407A"/></linearGradient>
  <linearGradient id="bjdLineb" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#4C6BFF"/><stop offset=".5" stop-color="#5B4FE6"/><stop offset="1" stop-color="#8B5CF6"/></linearGradient>
  <linearGradient id="bjdSteel" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#E9EEF8"/><stop offset=".5" stop-color="#B9C3DA"/><stop offset="1" stop-color="#8591AE"/></linearGradient>
  <radialGradient id="bjdPearl" cx="38%" cy="32%" r="70%"><stop offset="0" stop-color="#FFFFFF"/><stop offset=".6" stop-color="#E9EDF8"/><stop offset="1" stop-color="#B7C0D9"/></radialGradient>
  <linearGradient id="bjdPanelR" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFF5F8"/><stop offset=".5" stop-color="#FCE6EE"/><stop offset="1" stop-color="#FFF5F8"/></linearGradient>
  <linearGradient id="bjdPanelB" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F5F6FE"/><stop offset=".5" stop-color="#E5E8FB"/><stop offset="1" stop-color="#F5F6FE"/></linearGradient>
  <clipPath id="bjdPanelClip"><rect x="61" y="24" width="128" height="302" rx="9"/></clipPath>
  <radialGradient id="bjdHalor" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#E0407A" stop-opacity=".16"/><stop offset="1" stop-color="#E0407A" stop-opacity="0"/></radialGradient>
  <radialGradient id="bjdHalob" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#6A63FF" stop-opacity=".18"/><stop offset="1" stop-color="#6A63FF" stop-opacity="0"/></radialGradient>
  ${Object.keys(SUIT_PATH).map(e).join("")}
  ${Object.keys(SUIT_PATH).map(o).join("")}
  ${["K","Q","J"].flatMap(s=>["r","b"].map(r=>`<symbol id="bjc-crest-${s}-${r}" viewBox="0 0 100 ${s==="J"?90:64}" overflow="visible">${g(s,r)}</symbol>`)).join("")}
  ${M(t)}`}i(deckDefs,"deckDefs");function M(t){const x=49.39181717655732,k=i(a=>`<g transform="translate(125 ${a})">
      <path d="M-64 0H-15M15 0H64" fill="none" stroke="#F9CC52" stroke-opacity=".9" stroke-width="1.6" stroke-linecap="round"/>
      <path d="M-40 0-35.5-4.5-31 0-35.5 4.5ZM40 0 35.5-4.5 31 0 35.5 4.5Z" fill="#1E1F23" stroke="#F9CC52" stroke-opacity=".85" stroke-width="1"/>
      <path d="M-50 4.2H-17M17 4.2H50M-50 -4.2H-17M17 -4.2H50" fill="none" stroke="#FFE7A0" stroke-opacity=".3" stroke-width=".8" stroke-linecap="round"/>
      <circle cx="-69" cy="0" r="2.3" fill="#F9CC52" fill-opacity=".9"/><circle cx="69" cy="0" r="2.3" fill="#F9CC52" fill-opacity=".9"/>
      <path d="M0 -10.5 10.5 0 0 10.5 -10.5 0Z" fill="#1E1F23" stroke="#F9CC52" stroke-opacity=".95" stroke-width="1.4" stroke-linejoin="round"/>
      <path d="M0 -4.6 4.6 0 0 4.6 -4.6 0Z" fill="#FFD866" fill-opacity=".95"/></g>`,"orn");return`<symbol id="bjBack" viewBox="0 0 250 350">
    <defs>
      <linearGradient id="bjbIvory" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FDFDFD"/><stop offset="1" stop-color="#DFE0E5"/></linearGradient>
      <linearGradient id="bjbField" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#3A3B41"/><stop offset=".5" stop-color="#2C2D32"/><stop offset="1" stop-color="#222327"/></linearGradient>
      <pattern id="bjbStripe" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="3.1" height="7" fill="#F9CC52" fill-opacity=".075"/></pattern>
      <radialGradient id="bjbVig" cx="50%" cy="46%" r="72%"><stop offset=".5" stop-color="#0A0A0C" stop-opacity="0"/><stop offset="1" stop-color="#0A0A0C" stop-opacity=".6"/></radialGradient>
      <radialGradient id="bjbWinGlow" cx="50%" cy="50%" r="50%"><stop offset=".4" stop-color="#FFD866" stop-opacity=".2"/><stop offset="1" stop-color="#FFD866" stop-opacity="0"/></radialGradient>
      <linearGradient id="bjbGlass" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#232428"/><stop offset=".5" stop-color="#141417"/><stop offset="1" stop-color="#0C0C0E"/></linearGradient>
      <linearGradient id="bjbGlassHi" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".16"/><stop offset=".48" stop-color="#fff" stop-opacity=".03"/><stop offset=".5" stop-color="#fff" stop-opacity="0"/></linearGradient>
      <linearGradient id="bjbLine" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FFE7A0" stop-opacity=".95"/><stop offset=".5" stop-color="#F9CC52" stop-opacity=".8"/><stop offset="1" stop-color="#FFE7A0" stop-opacity=".95"/></linearGradient>
      <linearGradient id="bjbSheen" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".18"/><stop offset=".34" stop-color="#fff" stop-opacity="0"/><stop offset=".66" stop-color="#fff" stop-opacity=".05"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>
      <filter id="bjbSoft" x="-30%" y="-40%" width="160%" height="180%"><feGaussianBlur stdDeviation="5"/></filter>
      <clipPath id="bjbClip"><rect x="11" y="11" width="228" height="328" rx="10"/></clipPath>
    </defs>
    <rect width="250" height="350" rx="21" fill="url(#bjbIvory)"/>
    <rect x="11" y="11" width="228" height="328" rx="10" fill="url(#bjbField)"/>
    <g clip-path="url(#bjbClip)">
      <rect x="11" y="11" width="228" height="328" fill="url(#bjbStripe)"/>
      <rect x="11" y="11" width="228" height="328" fill="url(#bjbVig)"/>
      <ellipse cx="125" cy="175" rx="118" ry="64" fill="url(#bjbWinGlow)"/>
    </g>
    <rect x="11.4" y="11.4" width="227.2" height="327.2" rx="9.7" fill="none" stroke="#000" stroke-opacity=".5" stroke-width=".8"/>
    <rect x="19" y="19" width="212" height="312" rx="6" fill="none" stroke="url(#bjbLine)" stroke-width="1.6"/>
    <rect x="23.5" y="23.5" width="203" height="303" rx="3.5" fill="none" stroke="#F9CC52" stroke-opacity=".3" stroke-width=".7"/>
    ${[[19,19],[231,19],[19,331],[231,331]].map(([a,d])=>`<path d="M${a},${d-5} L${a+5},${d} L${a},${d+5} L${a-5},${d} Z" fill="#1E1F23" stroke="#F9CC52" stroke-opacity=".95" stroke-width="1.2"/>`).join("")}
    ${k(66)}${k(284)}
    <rect x="41" y="142" width="168" height="78" rx="20" fill="#000" fill-opacity=".6" filter="url(#bjbSoft)"/>
    <rect x="41" y="136" width="168" height="78" rx="20" fill="url(#bjbGlass)"/>
    <rect x="41" y="136" width="168" height="78" rx="20" fill="url(#bjbGlassHi)"/>
    <rect x="41" y="136" width="168" height="78" rx="20" fill="none" stroke="url(#bjbLine)" stroke-width="2"/>
    <rect x="45" y="140" width="160" height="70" rx="16" fill="none" stroke="#fff" stroke-opacity=".08" stroke-width=".9"/>
    ${t?`<image href="${t}" x="${125-134/2}" y="${175-x/2+1}" width="134" height="${x}"/>`:""}
    <rect x="11" y="11" width="228" height="328" rx="10" fill="url(#bjbSheen)"/>
  </symbol>`}i(M,"backSymbol");const u=i((t,e,o,s,r)=>`<use href="#bjs-${t}" x="${e-s/2}" y="${o-s/2}" width="${s}" height="${s}"${r?` transform="rotate(180 ${e} ${o})"`:""}/>`,"pip");function E(t){const o=`<text class="bj-face__rank${t.rank==="10"?" is-10":""}" x="33.5" y="66" text-anchor="middle">${t.rank}</text>`,s=u(t.suit,33.5,94,32,!1);return`<g class="bj-face__idx">${o}${s}</g><g class="bj-face__idx" transform="rotate(180 125 175)">${o}${s}</g>`}i(E,"index");const A=(()=>{const o=i(r=>`${(125+240*Math.cos(r)).toFixed(1)} ${(175+240*Math.sin(r)).toFixed(1)}`,"pt");let s="";for(let r=0;r<36;r+=2){const l=r/36*Math.PI*2,p=(r+1)/36*Math.PI*2;s+=`M125 175L${o(l)}L${o(p)}Z`}return`<path d="${s}"/>`})();function m(t){const e=n[t.suit],o=e?"r":"b",s=t.rank==="J"?`<use href="#bjc-crest-J-${o}" x="${125-50*1.5}" y="${104-40*1.5}" width="${100*1.5}" height="${90*1.5}"/>
       <use href="#bjS-${t.suit}" x="92" y="71" width="66" height="66"/>`:`<use href="#bjc-crest-${t.rank}-${o}" x="71" y="34" width="108" height="${108*.64}"/>
       <use href="#bjS-${t.suit}" x="93" y="104" width="64" height="64"/>`;return`<g class="bj-face__court">
      <rect x="61" y="24" width="128" height="302" rx="9" fill="url(#${e?"bjdPanelR":"bjdPanelB"})"/>
      <g clip-path="url(#bjdPanelClip)" fill="${e?"#E0406E":"#4B55C8"}" fill-opacity=".07">${A}</g>
      <ellipse cx="125" cy="${t.rank==="J"?104:118}" rx="62" ry="58" fill="url(#bjdHalo${o})"/><ellipse cx="125" cy="${t.rank==="J"?246:232}" rx="62" ry="58" fill="url(#bjdHalo${o})"/>
      <g>${s}</g><g transform="rotate(180 125 175)">${s}</g>
      <path d="M68 175H112M138 175H182" stroke="url(#bjdLine${o})" stroke-width="1.2"/>
      <path d="M125 168.5 131.5 175 125 181.5 118.5 175z" fill="url(#bjdMet${o})" stroke="${y[o].stroke}" stroke-width=".8"/>
      <rect x="61" y="24" width="128" height="302" rx="9" fill="none" stroke="url(#bjdLine${o})" stroke-width="2.2"/>
      <rect x="66" y="29" width="118" height="292" rx="6" fill="none" stroke="${e?"#D23A70":"#6A63F0"}" stroke-opacity=".42" stroke-width=".8"/>
    </g>`}i(m,"court");function D(t){const e=t.suit==="spades"?118:108,o=n[t.suit]?"r":"b";return`<g class="bj-face__ace">
      <circle cx="125" cy="175" r="82" fill="url(#bjdHalo${o})"/>
      <circle cx="125" cy="175" r="79" fill="none" stroke="url(#bjdLine${o})" stroke-width="1.6"/>
      <circle cx="125" cy="175" r="73.5" fill="none" stroke="${o==="r"?"#D23A70":"#6A63F0"}" stroke-opacity=".5" stroke-width=".7" stroke-dasharray="1.2 3.4" stroke-linecap="round"/>
      <use href="#bjS-${t.suit}" x="${125-e/2}" y="${175-e/2+(t.suit==="spades"||t.suit==="clubs"?-2:0)}" width="${e}" height="${e}"/>
    </g>`}i(D,"ace");export function faceSvg(t){const e=n[t.suit];let o="";return t.rank==="A"?o=D(t):t.rank==="K"||t.rank==="Q"||t.rank==="J"?o=m(t):o=`<g class="bj-face__pips">${(C[t.rank]||[]).map(([s,r,l])=>u(t.suit,G[s],r,46,!!l)).join("")}</g>`,`<svg class="bj-face ${e?"is-red":"is-black"}" ${w} aria-hidden="true" focusable="false">
    <rect x="7" y="7" width="236" height="336" rx="13" fill="none" stroke="#1B2140" stroke-opacity=".08" stroke-width="1.2"/>${o}${E(t)}</svg>`}i(faceSvg,"faceSvg");export function backSvg(t="bj-back"){return`<svg class="${t}" ${w} preserveAspectRatio="none" aria-hidden="true" focusable="false"><use href="#bjBack" width="250" height="350"/></svg>`}i(backSvg,"backSvg");export const isRed=i(t=>!!n[t],"isRed");
