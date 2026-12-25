import { draftField as m, bindChoice, roleFilter, resetRoles } from './choices.js';
import { P2PSession } from './session.js'
const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./portrait-BIrRc5Aw.js","./rolldown-runtime-P3Pd_6ND.js","./three-BwUlB-bb.js","./math-BeznQeaw.js","./formation-BJ2HbTJH.js","./models-Dr93gRH9.js","./index-BUc-f9XV.js","./index-m5UqC7Ds.css"])))=>i.map(i=>d[i]);
import{a as e,n as t,o as n,s as r,u as i}from"./formation-BJ2HbTJH.js";import{_ as a,d as o,g as s,h as c,m as l,p as u,t as d}from"./index-BUc-f9XV.js";var h={pose:`Idle`,walk:`Walk`,run:`Run`,attack:`Attack`},g={top:`Upper lane`,mid:`Crossing`,jungle:`Gardens`,carry:`Lower carry`,support:`Lower support`},_={easy:`Easy`,normal:`Normal`,hard:`Hard`},v={sola:`Dawn lancer`,vesk:`Emberwright`,kiri:`Storm scout`,orro:`Bell keeper`,vela:`Eclipse weaver`,pip:`Siege engineer`,rook:`Star navigator`,ossa:`Temple guard`,luma:`Shinobi medic`,nix:`Spire prowler`},y={sola:`Glide over a low wall and spend the stored sunlight on your next strike.`,vesk:`Leap into a crowd, stun the front line and hold your ground behind a shield of embers.`,kiri:`Send a gust around a corner, then vault the wall to finish the chase.`,orro:`Drop a sky bell into the lane, then spread your wings and sweep over a wall.`,vela:`Draw enemies into orbit and catch them on the return of your ring.`,pip:`Trap a narrow path and close the escape route with a barrage of flares.`,rook:`Find hidden enemies, then draw a line through their ranks from a safe distance.`,ossa:`Lead the charge with twin drums. Shield your squad while they catch up.`,luma:`Bind enemies with silk and send paper swallows to heal your team.`,nix:`Slip across rooftops, vanish under a veil and single out a rival.`},b=e=>`./art/start/${e}.webp`;
function x(e){let n=e.id&&r.includes(e.id)?e.id:`sola`,i=e.lane;return{id:n,slot:i===`bottom`?e.role===`support`?`support`:`carry`:i===`jungle`||i===`mid`||i===`top`?i:t[n],rank:e.difficulty===`easy`||e.difficulty===`hard`?e.difficulty:`normal`}}var S=class{root;options;motion=`pose`;displaySlot;displayMotion;current;preview;closed=!1;paused=!1;ticket=0;active;handlers=new AbortController;find=e=>this.root.querySelector(e);constructor(e,t,i,f=!0){this.root=e,this.options=i,this.current=x(t);this.pool=themeIndex(t?.theme);let{slot:p,rank:v}=this.current;e.innerHTML=`<div class="sky-draft">
       <div class="sky-distant" aria-hidden="true"></div>${l(20)}
       <header class="pick-head">${a(`home`,`Back to title`,`back`)}<h2><span>Choose your </span>Pilot</h2>
         <div class="pick-arena" role="group" aria-label="Level theme">
           <button type="button" data-arena="aster"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 19 8 8l4 7 4-6 6 10H2ZM11 6l2-4 2 4-2 3Z"/></svg>Aster Reach</button>
           <button type="button" data-arena="palma"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 14V6a3 3 0 0 1 6 0m3 8V6a3 3 0 0 1 6 0M5 8h9m-9 4h9M2 16q2 2 5 0t5 0 5 0 5 0M2 20q2 2 5 0t5 0 5 0 5 0"/></svg>Hotel Palma</button>
           <button type="button" data-arena="jackpot"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 9l5-6h10l5 6-10 12zM2 9h20M12 3L8 9l4 12 4-12z"/></svg>Jackpot City</button>
           <button type="button" id="theme" class="theme-choice" aria-label="Level theme"></button>
         </div>
         <div class="pick-mini"></div>
         ${u(i.muted)}</header>
       <div class="pick-body">
         <div class="pick-view">
            <div class="pick-astrolabe" aria-hidden="true"><i></i><i></i><i></i></div>
            <div class="pick-wash"></div>
            <div class="pick-photo"><img alt="" draggable="false"></div>
            <canvas id="fitting" tabindex="0" aria-label="Rotate the selected Pilot by dragging or using arrow keys"></canvas>
            <div class="pick-trial" role="group" aria-label="Preview motion">
               ${Object.entries(h).map(([e,t])=>`<button type="button" data-motion="${e}" aria-pressed="${e===`pose`}">${t}</button>`).join(``)}
            </div>
            <span class="pick-motion">${s(`turn`)}<span>Drag to turn</span></span>
         </div>
         <section class="pick-browser" aria-label="Pilot roster">
          <div class="roster-filter">
           <label><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10" cy="10" r="6.5"/><path d="m15 15 6 6"/></svg><input type="search" enterkeyhint="search" aria-label="Find a pilot or skin" placeholder="Search 200" spellcheck="false" autocomplete="off" maxlength="48"></label>
           <button type="button" class="role-choice" id="draft-role" aria-label="Filter by position"></button>
          </div>
          <nav class="pick-list" aria-label="Pilots"></nav>
          <div class="roster-pages"><button type="button" class="roster-prev" aria-label="Previous pilots">‹</button><span class="roster-count"></span><output aria-live="polite"></output><button type="button" class="roster-next" aria-label="Next pilots">›</button></div>
         </section>
         <section class="pick-about">
           <div class="pick-name" aria-live="polite"><h3></h3><p></p></div>
           <div class="pick-tools" role="group" aria-label="Preview abilities"></div>
           <div class="pick-copy" aria-live="polite"><b></b><p></p></div>
         </section>
       </div>
       <footer class="pick-tail">
         <div class="pick-field pick-slot"></div>
         <div class="pick-field pick-rank"></div>
         <button type="button" class="sky-quiet net-play" data-action="p2p">P2P 連線</button>
         ${c(`Start match`,`launch`)}
       </footer>
    </div>`;let y={signal:this.handlers.signal};this.displaySlot=m(this.find(`.pick-slot`),`slot`,`Position`,g,p,e=>{this.current.slot=e},y.signal),m(this.find(`.pick-rank`),`rank`,`Bot difficulty`,_,v,e=>{this.current.rank=e},y.signal),this.displayMotion=m(this.find(`.pick-mini`),`motion`,`Preview motion`,h,this.motion,e=>this.setMotion(e),y.signal),this.find(`.pick-list`).addEventListener(`click`,e=>{let t=e.target.closest(`button`)?.dataset.pilot;t&&t!==this.current.id?this.show(t):t&&this.find(`.pick-view`).classList.contains(`still`)&&this.fit(t)},y),this.find(`.pick-trial`).addEventListener(`click`,e=>{let t=e.target.closest(`[data-motion]`)?.dataset.motion;t&&Object.hasOwn(h,t)&&this.setMotion(t)},y),this.find(`.pick-tools`).addEventListener(`click`,e=>{let t=e.target.closest(`button`)?.dataset.move;t&&this.move(t)},y),window.addEventListener(`resize`,()=>this.reveal(),y),pilotBrowser(this,y),setupArena(this,y),f&&!i.saving&&!o()&&setTimeout(()=>this.prime(),1120);let S=this.find(`#fitting`),C=!1,w=()=>d(async()=>{let{Fitting:e}=await import(`./portrait-BIrRc5Aw.js`).then(e=>e.n);return{Fitting:e}},__vite__mapDeps([0,1,2,3,4,5,6,7]),import.meta.url).then(({Fitting:e})=>{this.closed||C||this.preview||(this.preview=new e(S,this.options.reduced),this.preview.sleep(this.paused),this.fit(this.current.id))}).catch(e=>this.fallback(e));S.addEventListener(`webglcontextlost`,e=>{e.preventDefault(),C=!0,this.ticket++,this.find(`.pick-view`).classList.add(`context-lost`),this.preview?.dispose(),this.preview=void 0},y),S.addEventListener(`webglcontextrestored`,()=>{C=!1,w()},y),w(),p2p.attach(this)}prime(){let t=()=>!this.closed&&!this.options.saving&&!document.hidden&&!o();t()&&e(t)}fallback(e){this.closed||(this.find(`.pick-view`).classList.add(`still`),this.find(`.pick-motion span`).textContent=`Pilot portrait`,console.warn(`Preview unavailable`,e))}fit(e){if(!this.preview)return;let t=++this.ticket;this.find(`.pick-view`).classList.remove(`still`),this.find(`.pick-motion span`).textContent=`Drag to turn`,this.preview.choose(e,this.pool).then(()=>{this.closed||t!==this.ticket||(this.find(`.pick-view`).classList.remove(`context-lost`),this.preview?.motion(this.motion),this.active&&this.preview?.perform(this.active))}).catch(e=>{t===this.ticket&&this.fallback(e)})}reveal(){this.browse?.refresh()}show(e,a=!1){this.current.id=e,this.active=void 0,a||(this.current.slot=t[e]);let o=n[e];this.displaySlot(this.current.slot);for(let t of this.root.querySelectorAll(`[data-pilot]`))t.setAttribute(`aria-pressed`,String(t.dataset.pilot===e));this.find(`.sky-draft`).style.setProperty(`--pilot-light`,[`#ffc76d`,`#ff9867`,`#85f5d6`,`#96d8ff`,`#debdff`,`#ffcd71`,`#82ebff`,`#88ead6`,`#ffafc4`,`#d6b6ff`][r.indexOf(e)]??o.light),this.find(`.pick-name h3`).textContent=o.name,this.find(`.pick-name p`).textContent=this.pool===2?cityNames[e]:this.pool?palmaNames[e]:v[e]??o.title,this.find(`.pick-copy b`).textContent=``,this.find(`.pick-copy p`).textContent=y[e]??o.desc,this.find(`.pick-copy`).scrollTop=0,this.find(`.pick-photo img`).src=this.pool?"./art/"+themeKey(this.pool)+"/"+e+".webp":b(e),this.find(`.pick-tools`).innerHTML=i.map((t,n)=>`<button data-move="${t}" aria-label="Preview ${o.skills[t].name}" aria-pressed="false" type="button">
      <i style="background-position:${n*100/3}% ${r.indexOf(e)%10*100/9}%;${r.indexOf(e)>=30?"background-image:url(./art/start/deck"+Math.floor(r.indexOf(e)/10)+".webp)":r.indexOf(e)>=20?"background-image:url(./art/start/encore.webp)":o.family?"background-image:url(./art/start/flight.webp)":""}"></i><b>${t}</b></button>`).join(``),this.reveal(),this.fit(e)}setMotion(e){this.motion=e,this.active=void 0,this.displayMotion(e);for(let t of this.root.querySelectorAll(`[data-motion]`))t.setAttribute(`aria-pressed`,String(t.dataset.motion===e));for(let e of this.root.querySelectorAll(`[data-move]`))e.setAttribute(`aria-pressed`,`false`);this.find(`.pick-copy b`).textContent=``,this.find(`.pick-copy p`).textContent=y[this.current.id]??n[this.current.id].desc,this.find(`.pick-copy`).scrollTop=0,this.preview?.motion(e)}move(e){let t=n[this.current.id].skills[e];this.active=e;for(let t of this.root.querySelectorAll(`[data-move]`))t.setAttribute(`aria-pressed`,String(t.dataset.move===e));this.find(`.pick-copy b`).textContent=t.name,this.find(`.pick-copy p`).textContent=t.desc,this.find(`.pick-copy`).scrollTop=0,this.find(`.pick-view`).classList.contains(`still`)?this.fit(this.current.id):this.preview?.perform(e)}key(e){
 if(e.target.closest?.('.pick-arena')){
   if(e.target.matches('button')&&['ArrowLeft','ArrowRight'].includes(e.key)){
     e.preventDefault();
     const all=[...this.root.querySelectorAll('[data-arena]')];
     const option=all[(all.indexOf(e.target)+(e.key==='ArrowLeft'?2:1))%3];
     option.focus();option.click();
   }
   return;
 }
 if(e.repeat||e.ctrlKey||e.altKey||e.metaKey)return;let t=e.key.toUpperCase();i.includes(t)&&(e.preventDefault(),this.move(t)),(e.key===`ArrowLeft`||e.key===`ArrowRight`)&&(e.preventDefault(),this.browse.advance(e.key==="ArrowLeft"?-1:1),e.target.closest(`[data-pilot]`)&&this.root.querySelector(`[data-pilot][aria-pressed=true]`)?.focus({preventScroll:!0}))}selection(){let{id:e,slot:t,rank:n}=this.current;return{id:e,theme:themeKey(this.pool),difficulty:n,...t===`support`||t===`carry`?{lane:`bottom`,role:t}:{lane:t}}}pause(e){this.paused=e,this.preview?.sleep(e)}update(e){this.options=e,this.preview?.setMotion(e.reduced)}destroy(){this.closed=!0,this.handlers.abort(),this.ticket++,this.preview?.dispose(),this.preview=void 0}};export{S as Select};
// The draft choice stays local until Start match. A suspended match keeps
// its original arena even if the player previews a different collection.
const cityNames = {
  "sola": "Scarlet Ace",
  "vesk": "Golden Lion",
  "kiri": "Velvet Curtain",
  "orro": "Midnight Regent",
  "vela": "Ros\u00e9 Revue",
  "pip": "Pocket Aces",
  "rook": "The Illusionist",
  "ossa": "Gilded Guard",
  "luma": "Starlight Suite",
  "nix": "House Edge",
  "tor": "Red Velvet",
  "brin": "Deep Fortune",
  "senn": "Fan Dance",
  "eira": "Diamond Club",
  "tarn": "Stage Door",
  "ibis": "High Stakes",
  "fen": "Cherry Soda",
  "quin": "Aurora Lounge",
  "muir": "Pit Boss",
  "rue": "Maraschino",
  "arlo": "Brass Band",
  "nera": "Polar Lights",
  "lyra": "Violet Hour",
  "elio": "Sun King",
  "kest": "Hat Trick",
  "zuri": "Orchid Nights",
  "coda": "Syncopation",
  "wynn": "Blue Note",
  "paz": "Jade Room",
  "tess": "Firefly Cabaret"
};
const themeKey = pool => pool === 2 ? 'jackpot' : pool ? 'palma' : 'aster';
const themeIndex = key => key === 'jackpot' ? 2 : key === 'palma';
const palmaNames = {
  "arlo": "Cabana Crew",
  "nera": "Seabreeze",
  "lyra": "Ocean Terrace",
  "elio": "Daybreak",
  "kest": "Tennis Pro",
  "zuri": "Moonlight Dive",
  "coda": "Poolside DJ",
  "wynn": "Yacht Club",
  "paz": "Mint Cooler",
  "tess": "Melon Sorbet",
  sola: 'Pool Patrol',
  vesk: 'Garden Club',
  kiri: 'Paddle Club',
  orro: 'Marina Captain',
  vela: 'Citrus Terrace',
  pip: 'Snorkel Club',
  rook: 'Concierge',
  ossa: 'Longboard',
  luma: 'Hibiscus',
  nix: 'Night Swim',
  tor: 'Bell Captain',
  brin: 'Reef Dive',
  senn: 'Sunset Lounge',
  eira: 'Day Spa',
  tarn: 'Racquet Club',
  ibis: 'Room Service',
  fen: 'Ice Pop Cart',
  quin: 'Flying Disc',
  muir: 'Beach Patrol',
  rue: 'Watermelon',
};
function showArena(draft) {
  const pool = draft.pool;
  draft.find('.sky-draft').classList.toggle('palma', pool === true);
  draft.find('.sky-draft').classList.toggle('jackpot', pool === 2);
  for (const option of draft.root.querySelectorAll('[data-arena]'))
    option.setAttribute('aria-pressed', String(option.dataset.arena === themeKey(pool)));
  draft.displayTheme(themeKey(pool));
  draft.show(draft.current.id, true);
}
function setupArena(draft, events) {
  const options = draft.find('.pick-arena');
  function change(key) {
    if (!key || draft.pool === themeIndex(key)) return;
    draft.pool = themeIndex(key);
    showArena(draft);
  }
  options.addEventListener('click', (event) => change(event.target.closest('button')?.dataset.arena), events);
  const themes = Object.fromEntries([...options.querySelectorAll('[data-arena]')].map(tab => [tab.dataset.arena, tab.textContent]));
  draft.displayTheme = bindChoice(options.querySelector('#theme'), themes, themeKey(draft.pool), change, events.signal);
  showArena(draft);
}

for(const id of r)if(n[id].atlas){palmaNames[id]=n[id].atlas.pool;cityNames[id]=n[id].atlas.city}

// Prioritize the displayed Pilot name, then an exact wardrobe match.
// Some original Pilots have internal IDs that differ from their name.
function pilotLookup(phrase){
  const fold=value=>(value||"").trim().toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"");
  const needle=fold(phrase);
  return (name,...terms)=>{
    if(!needle)return 0;
    const display=fold(name);
    if(display===needle)return 0;
    const tags=terms.map(fold);
    if(tags.includes(needle))return 1;
    if(display.startsWith(needle))return 2;
    if(display.includes(needle))return 3;
    return tags.some(term=>term.includes(needle))?4:-1;
  };
}

// A page is sized to the available space. Only visible cards own an image.
function pilotBrowser(draft,events){
  const browser=draft.find(".pick-browser"),list=draft.find(".pick-list");
  const field=browser.querySelector("input"),role=browser.querySelector(".role-choice");
  const count=browser.querySelector("output"),back=browser.querySelector(".roster-prev"),next=browser.querySelector(".roster-next");
  let page=0,all=r,limit=20,cols=5,rows=4,signature="",start;
  function paint(){
    const pages=Math.max(1,Math.ceil(all.length/limit));
    page=(page+pages)%pages;
    const batch=all.slice(page*limit,(page+1)*limit);
    const token=[draft.pool,rows,cols,batch.join(",")].join("/");
    list.style.setProperty("--cols",cols);
    list.style.setProperty("--rows",rows);
    if(token!==signature){
      signature=token;
      if(batch.length){
        list.replaceChildren(...batch.map(id=>{
          const def=n[id],btn=document.createElement("button"),img=new Image(),medal=document.createElement("i"),label=document.createElement("span");
          btn.type="button";btn.dataset.pilot=id;
          label.textContent=def.name;
          const skin=draft.pool===2?cityNames[id]:draft.pool?palmaNames[id]:def.title;
          btn.title=def.name+" · "+g[t[id]]+" · "+skin;
          btn.setAttribute("aria-label","Choose "+def.name);
          img.draggable=false;img.alt="";img.decoding="async";
          img.src=draft.pool?"./art/"+themeKey(draft.pool)+"/"+id+".webp":b(id);
          medal.append(img);btn.append(medal,label);
          return btn;
        }));
      }else{
        const empty=document.createElement("button");empty.type="button";empty.className="empty-pilots";
        empty.textContent="No matches · Clear filters";empty.onclick=()=>{field.value="";resetRoles(role);filter();field.focus()};
        list.replaceChildren(empty);
      }
    }
    for(const btn of list.querySelectorAll("[data-pilot]"))btn.setAttribute("aria-pressed",String(btn.dataset.pilot===draft.current.id));
    count.textContent=all.length?((page+1)+" / "+pages):"0";
    count.title=all.length+" pilots";
    count.setAttribute("aria-label",all.length+" pilots, page "+(page+1)+" of "+pages);
    browser.querySelector(".roster-count").textContent=all.length+" pilot"+(all.length===1?"":"s");
    back.disabled=next.disabled=pages===1;
  }
  function filter(){
    const score=pilotLookup(field.value),rank=new Map();
    all=r.filter(id=>{
      if(role.value&&role.value!==t[id])return false;
      const pilot=n[id],weight=score(pilot.name,pilot.title,palmaNames[id],cityNames[id],pilot.atlas?.district);
      rank.set(id,weight);
      return weight>=0;
    });
    all.sort((a,b)=>rank.get(a)-rank.get(b));
    page=0;paint();
  }
  function resize(){
    const portrait=matchMedia("(max-aspect-ratio:10/11),(max-width:580px) and (min-height:591px)").matches;
    const small=innerHeight<=590;
    const current=all.indexOf(draft.current.id),first=page*limit;
    cols=portrait?Math.min(10,Math.max(5,Math.floor(browser.clientWidth/56))):small?Math.max(3,Math.min(6,Math.floor(browser.clientWidth/44))):innerWidth<1000?4:5;
    rows=portrait?(innerHeight<=670?1:2):small?Math.max(2,Math.min(4,Math.floor((browser.clientHeight-73)/48))):4;
    const newSize=cols*rows;
    if(newSize!==limit)page=Math.floor((current>=first&&current<first+limit?current:first)/newSize);
    limit=newSize;paint();
  }
  draft.browse={
    refresh:paint,
    advance(direction){
      if(!all.length)return;
      const current=all.indexOf(draft.current.id);
      const i=current<0||Math.floor(current/limit)!==page?page*limit:(current+direction+all.length)%all.length;
      page=Math.floor(i/limit);paint();draft.show(all[i]);
    }
  };
  field.addEventListener("input",filter,events);roleFilter(role,filter,events.signal);
  field.addEventListener("keydown",ev=>{
    ev.stopPropagation();
    if(ev.key==="Escape"){ev.preventDefault();field.value="";filter();field.blur()}
    if(ev.key==="Enter"&&all.length){ev.preventDefault();field.blur();draft.show(all[page*limit]);list.querySelector("[aria-pressed=true]")?.focus({preventScroll:true})}
  },events);

  back.addEventListener("click",()=>{page--;paint()},events);
  next.addEventListener("click",()=>{page++;paint()},events);
  list.addEventListener("touchstart",e=>{start=e.touches.length===1?e.touches[0]:null},events);
  list.addEventListener("touchend",e=>{
    if(!start)return;
    const end=e.changedTouches[0],dx=end.clientX-start.clientX,dy=end.clientY-start.clientY;start=null;
    if(Math.abs(dx)>38&&Math.abs(dx)>Math.abs(dy)*1.7){page+=dx<0?1:-1;paint()}
  },events);
  window.addEventListener("resize",resize,events);
  resize();page=Math.floor(Math.max(0,all.indexOf(draft.current.id))/limit);paint();
}

const projectUrl = 'https://jjlghxudbvaqgudgnvjc.supabase.co'
const publishableKey = 'sb_publishable_CUV4zo92TFiSaX1_CG72kw_SxeQs6-F'
const themeKeys = new Set(['aster', 'palma', 'jackpot'])
const p2pPositions = ['top', 'mid', 'jungle', 'carry', 'support']
const positions = new Set(p2pPositions)
const difficulties = new Set(['easy', 'normal', 'hard'])

const randomRoomCode = () => {
  const digits = []
  const bytes = new Uint8Array(16)
  while (digits.length < 4) {
    crypto.getRandomValues(bytes)
    for (const byte of bytes) {
      if (byte < 250) digits.push(String(byte % 10))
      if (digits.length === 4) break
    }
  }
  return digits.join('')
}

const validPick = (pick) =>
  pick &&
  typeof pick.id === 'string' &&
  /^[a-z0-9-]{1,32}$/.test(pick.id) &&
  themeKeys.has(pick.theme) &&
  positions.has(pick.role || pick.lane) &&
  difficulties.has(pick.difficulty)

const validP2PPick = (pick) =>
  pick &&
  validPick({
    id: pick.id,
    role: pick.position,
    theme: pick.theme,
    difficulty: pick.difficulty,
  }) &&
  typeof pick.name === 'string' &&
  pick.name.length <= 64

const validP2PRound = (round, host, guest) => {
  if (
    !round ||
    !Number.isSafeInteger(round.seed) ||
    round.seed < 1 ||
    round.seed > 0x7fffffff ||
    typeof round.sessionId !== 'string' ||
    !/^[\da-f-]{36}$/i.test(round.sessionId) ||
    round.theme !== host.theme ||
    round.difficulty !== host.difficulty ||
    !round.lineups ||
    !round.slots ||
    !Array.isArray(round.players) ||
    round.players.length !== 2 ||
    !round.players.every((player) => player && typeof player === 'object')
  )
    return false

  const ids = new Set()
  for (const team of ['tide', 'ember']) {
    const lineup = round.lineups[team]
    if (!Array.isArray(lineup) || lineup.length !== 5) return false
    const assigned = new Set()
    for (const [index, id] of lineup.entries()) {
      const slot = round.slots[id]
      if (
        typeof id !== 'string' ||
        !/^[a-z0-9-]{1,32}$/.test(id) ||
        ids.has(id) ||
        !slot ||
        slot.team !== team ||
        !positions.has(slot.slot) ||
        assigned.has(slot.slot)
      )
        return false
      ids.add(id)
      assigned.add(slot.slot)
      const player = round.players.find((entry) => entry.pilot === id)
      if (player) {
        const seat = (team === 'tide' ? 0 : 5) + index
        if (player.team !== team || player.seat !== seat || player.slot !== slot.slot)
          return false
      }
    }
    if (assigned.size !== 5) return false
  }

  return (
    round.players.some(
      (player) =>
        player.pilot === host.id &&
        player.team === 'tide' &&
        player.slot === host.position &&
        round.lineups.tide[player.seat] === host.id,
    ) &&
    round.players.some(
      (player) =>
        player.pilot === guest.id &&
        player.team === 'tide' &&
        player.slot ===
          (guest.position === host.position
            ? p2pPositions.find((position) => position !== host.position)
            : guest.position) &&
        round.lineups.tide[player.seat] === guest.id,
    )
  )
}

export class P2P {
  constructor() {
    this.dialog = document.createElement('dialog')
    this.dialog.id = 'p2p-dialog'
    this.dialog.setAttribute('aria-labelledby', 'p2p-title')
    this.dialog.addEventListener('click', (event) => {
      const button = event.target.closest('[data-p2p]')
      if (button && !button.disabled) this.handle(button.dataset.p2p)
    })
    this.dialog.addEventListener('submit', (event) => {
      event.preventDefault()
      this.handle('join')
    })
    this.dialog.addEventListener('cancel', (event) => {
      event.preventDefault()
      this.dialog.close()
    })
    this.dialog.addEventListener('keydown', (event) => event.stopPropagation())
    document.body.append(this.dialog)
    this.socket = null
    this.role = null
    this.roomCode = null
    this.picker = null
    this.peers = new Map()
    this.pendingStart = null
    this.sequence = 0
    this.leavePicker = null
    this.joinTimer = 0
    this.heartbeat = 0
    this.joined = false
    this.joinRef = null
    this.peerKey = null
    this.bypassLaunch = false
    this.selectionTimer = 0
    this.started = false
    this.starting = false
    this.session = null
    window.addEventListener('pagehide', () => this.leave())
    window.addEventListener('zenith-home', () => this.role && this.leave())
    window.addEventListener('starglade-p2p-leave', () => this.leave())
  }

  attach(picker) {
    this.detachPicker()
    this.picker = picker
    const root = picker.root
    const capture = (event) => {
      const button = event.target.closest('button[data-action]')
      if (!button) return
      if (button.dataset.action === 'p2p') {
        event.preventDefault()
        event.stopImmediatePropagation()
        this.open()
      } else if (button.dataset.action === 'launch') {
        if (this.bypassLaunch) {
          this.bypassLaunch = false
          return
        }
        if (this.role) {
          event.preventDefault()
          event.stopImmediatePropagation()
          this.handleLaunch().catch((error) => {
            console.error('Unable to start P2P match', error)
            this.showRoom('無法通知好友開始，請確認連線後重試。')
          })
        }
      } else if (button.dataset.action === 'home' && this.role) {
        this.leave()
      }
    }
    const changed = () => {
      clearTimeout(this.selectionTimer)
      this.selectionTimer = setTimeout(() => this.sendPick(), 0)
    }
    root.addEventListener('click', capture, true)
    root.addEventListener('click', changed)
    root.addEventListener('change', changed)
    this.leavePicker = () => {
      root.removeEventListener('click', capture, true)
      root.removeEventListener('click', changed)
      root.removeEventListener('change', changed)
      clearTimeout(this.selectionTimer)
      this.leavePicker = null
    }
    picker.p2pDetach = () => this.detachPicker()
    if (this.role) this.updateLaunchButton()
  }

  detachPicker() {
    this.leavePicker?.()
    if (this.picker) {
      const button = this.picker.root.querySelector('[data-launch]')
      if (button) button.disabled = false
      delete this.picker.p2pDetach
    }
    this.picker = null
  }

  open() {
    if (this.role) {
      this.showRoom()
      return
    }
    this.dialog.className = ''
    this.dialog.innerHTML = `<div class="p2p-content">
      <button type="button" class="p2p-close" data-p2p="close" aria-label="關閉">×</button>
      <p class="p2p-kicker">星谷 · 好友連線</p>
      <h2 id="p2p-title">P2P 連線</h2>
      <p class="p2p-info">建立四位數房號，或輸入好友提供的房號加入。</p>
      <div class="p2p-actions">
        <button type="button" class="p2p-primary" data-p2p="create">建立房間</button>
      </div>
      <form class="p2p-join">
        <label for="p2p-code">加入房間</label>
        <div><input id="p2p-code" inputmode="numeric" autocomplete="one-time-code" maxlength="4" pattern="[0-9]{4}" placeholder="輸入 4 位數房號" required>
        <button type="submit">加入</button></div>
      </form>
      <p class="p2p-status" role="status"></p>
    </div>`
    if (!this.dialog.open) this.dialog.showModal()
  }

  async handle(action) {
    if (action === 'close') {
      this.dialog.close()
      return
    }
    if (action === 'leave') {
      this.leave()
      this.open()
      return
    }
    if (action === 'copy') {
      try {
        await navigator.clipboard.writeText(this.roomCode)
        this.status('房號已複製。')
      } catch (error) {
        console.error('Unable to copy P2P room code', error)
        this.status('無法複製房號，請手動告知好友。')
      }
      return
    }
    if (action === 'create') {
      this.connect(randomRoomCode(), 'host')
      return
    }
    if (action === 'join') {
      const code = this.dialog.querySelector('#p2p-code').value.trim()
      if (!/^\d{4}$/.test(code)) {
        this.status('請輸入 4 位數房號。')
        return
      }
      this.connect(code, 'guest')
    }
  }

  async connect(code, role) {
    const picker = this.picker
    this.leave()
    if (picker) this.attach(picker)
    this.roomCode = code
    this.role = role
    this.peers.clear()
    this.started = false
    this.showRoom('正在連線…')
    const url = new URL('/realtime/v1/websocket', projectUrl)
    url.protocol = 'wss:'
    url.searchParams.set('apikey', publishableKey)
    url.searchParams.set('vsn', '1.0.0')
    try {
      const socket = (this.socket = new WebSocket(url))
      const topic = 'realtime:starglade-room-' + code
      this.topic = topic
      socket.addEventListener('open', () => {
        if (socket !== this.socket) return
        this.joinRef = String(this.sequence + 1)
        this.sendPhoenix('phx_join', {
          config: {
            broadcast: { ack: false, self: false },
            presence: { enabled: true, key: (this.peerKey = crypto.randomUUID()) },
            postgres_changes: [],
            private: false,
          },
        }, this.topic, this.joinRef)
        this.joinTimer = window.setTimeout(() => {
          if (!this.joined) this.fail('連線逾時，請稍後再試。')
        }, 10000)
      })
      socket.addEventListener('message', (event) => {
        if (socket === this.socket) this.receive(event.data)
      })
      socket.addEventListener('error', () => {
        if (socket === this.socket) this.fail('無法連線至 Supabase Realtime。')
      })
      socket.addEventListener('close', () => {
        if (socket === this.socket && !this.started)
          this.fail('房間連線中斷，請重新連線。')
      })
      this.heartbeat = window.setInterval(() => {
        if (socket === this.socket && socket.readyState === WebSocket.OPEN)
          this.sendPhoenix('heartbeat', {}, 'phoenix', null)
      }, 25000)
    } catch (error) {
      console.error('Unable to connect to P2P room', error)
      this.fail('無法建立房間連線。')
    }
  }

  sendPhoenix(event, payload, topic = this.topic, joinRef = this.joinRef) {
    if (this.socket?.readyState !== WebSocket.OPEN) return false
    this.socket.send(
      JSON.stringify({
        topic,
        event,
        payload,
        ref: String(++this.sequence),
        join_ref: joinRef ?? null,
      }),
    )
    return true
  }

  receive(raw) {
    let message
    try {
      message = JSON.parse(raw)
    } catch (error) {
      console.error('Invalid Supabase Realtime message', error)
      return
    }
    if (message.event === 'phx_reply') {
      if (message.payload?.status !== 'ok') {
        this.fail('Supabase Realtime 拒絕加入房間。')
        return
      }
      if (message.ref && !this.joined) {
        clearTimeout(this.joinTimer)
        this.joined = true
        this.joinRef = message.join_ref || message.ref
        this.sendPhoenix('presence', {
          type: 'presence',
          event: 'track',
          payload: { role: this.role },
        })
        this.sendRoom({ kind: 'hello', role: this.role })
        this.listenForJoin()
        this.refreshRoom()
      }
      return
    }
    if (message.event === 'phx_error' || message.event === 'phx_close') {
      this.fail('房間連線發生錯誤，請重新加入。')
      return
    }
    if (message.event === 'presence_state') {
      this.updatePeers(message.payload)
      return
    }
    if (message.event === 'presence_diff') {
      this.updatePeers(message.payload?.joins, true)
      for (const key of Object.keys(message.payload?.leaves || {})) this.peers.delete(key)
      this.remoteOnline = this.peers.size > 0
      this.refreshRoom()
      return
    }
    if (message.event !== 'broadcast' || message.payload?.event !== 'p2p')
      return
    this.receiveRoom(message.payload.payload)
  }

  updatePeers(data, merge = false) {
    if (!merge) this.peers.clear()
    for (const [key, value] of Object.entries(data || {})) {
      if (key === this.peerKey) continue
      for (const meta of value.metas || []) {
        if (meta.role === 'host' || meta.role === 'guest')
          this.peers.set(key, meta.role)
      }
    }
    this.remoteOnline = this.peers.size > 0
    const conflict = [...this.peers.values()].some((peerRole) => peerRole === this.role)
    if (conflict) {
      this.fail('房間號碼已有人使用，請重新建立房間或確認房號。')
      return
    }
    this.refreshRoom()
  }

  listenForJoin() {
    clearTimeout(this.joinTimer)
    this.joinTimer = window.setTimeout(() => {
      if (this.role === 'guest' && !this.remoteOnline)
        this.status('尚未找到房主，請確認房號後再試。')
    }, 7000)
  }

  sendRoom(message) {
    return this.sendPhoenix('broadcast', {
      type: 'broadcast',
      event: 'p2p',
      payload: message,
    })
  }

  receiveRoom(message) {
    if (!message || typeof message !== 'object') return
    if (message.kind === 'hello') {
      if (message.role === this.role) {
        this.fail('房間號碼已有人使用，請重新建立房間或確認房號。')
        return
      }
      this.remoteOnline = true
      if (this.role === 'host') {
        this.sendRoom({ kind: 'welcome', pick: this.currentPick() })
      } else {
        this.sendPick()
      }
      this.refreshRoom()
    } else if (message.kind === 'welcome' && this.role === 'guest') {
      this.remoteOnline = true
      this.acceptPick(message.pick)
      this.refreshRoom()
    } else if (message.kind === 'pick') {
      this.acceptPick(message.pick)
      this.remoteOnline = true
      this.refreshRoom()
    } else if (message.kind === 'start' && this.role === 'guest' && !this.started) {
      const host = message.pick
      const guest = message.guestPick
      const ownPick = this.currentPick()
      if (
        !validP2PPick(host) ||
        !validP2PPick(guest) ||
        !validP2PRound(message.round, host, guest) ||
        !ownPick ||
        ownPick.id !== guest.id ||
        ownPick.position !== guest.position
      ) {
        this.status('選角資料不一致，請確認雙方選角後再重新開始。')
        return
      }
      try {
        this.startSession(message.round, 'tide', ownPick.id)
      } catch (error) {
        console.error('Unable to prepare P2P match', error)
        this.status('無法準備對戰，請重新加入房間。')
        return
      }
      this.started = true
      this.acceptPick(host)
      this.sendRoom({ kind: 'start-ready' })
      this.launch()
    } else if (message.kind === 'start-ready' && this.role === 'host') {
      this.pendingStart?.()
      this.pendingStart = null
    } else if (message.kind === 'battle-ready' || message.kind === 'battle-state') {
      this.session?.receive(message)
    }
  }

  startSession(round, localTeam, localPilot) {
    this.session = new P2PSession(
      { ...round, localTeam, localPilot },
      (message) => this.sendRoom(message),
    )
    window.dispatchEvent(
      new CustomEvent('starglade-p2p-session', { detail: this.session }),
    )
  }

  currentPick() {
    const selection = this.picker?.selection()
    if (!selection || !validPick(selection)) return null
    return {
      id: selection.id,
      name: this.picker.root.querySelector('.pick-name h3')?.textContent || selection.id,
      position: selection.role || selection.lane,
      theme: selection.theme,
      difficulty: selection.difficulty,
    }
  }

  acceptPick(pick) {
    if (
      !pick ||
      !validPick({
        id: pick.id,
        role: pick.position,
        theme: pick.theme,
        difficulty: pick.difficulty,
      }) ||
      typeof pick.name !== 'string' ||
      pick.name.length > 64
    )
      return
    this.remotePick = pick
  }

  sendPick() {
    if (!this.role || !this.joined) return
    const pick = this.currentPick()
    if (pick) this.sendRoom({ kind: 'pick', pick })
    this.refreshRoom()
  }

  async handleLaunch() {
    if (this.role === 'guest') {
      this.status('請等待房主開始對戰。')
      this.showRoom('等待房主開始對戰。')
      return
    }
    if (this.starting) return
    if (!this.remoteOnline) {
      this.showRoom('請先等待好友加入房間。')
      return
    }
    const hostPick = this.currentPick()
    const guestPick = this.remotePick
    if (!validP2PPick(hostPick) || !validP2PPick(guestPick)) {
      this.showRoom('請等待好友完成選角後再開始。')
      return
    }
    if (hostPick.id === guestPick.id) {
      this.showRoom('雙方請選擇不同角色後再開始。')
      return
    }
    if (!this.joined) {
      this.showRoom('房間尚未連線完成，請稍後再試。')
      return
    }
    this.starting = true
    try {
      const { makeP2PRound } = await import('./match.js')
      const seed = (crypto.getRandomValues(new Uint32Array(1))[0] % 0x7fffffff) || 1
      const round = makeP2PRound(hostPick, guestPick, seed, crypto.randomUUID())
      if (!this.sendRoom({ kind: 'start', pick: hostPick, guestPick, round })) {
        this.starting = false
        this.showRoom('房間尚未連線完成，請稍後再試。')
        return
      }
      this.startSession(round, 'tide', hostPick.id)
      this.showRoom('正在通知好友開始對戰…')
      await new Promise((resolve, reject) => {
        const timeout = window.setTimeout(() => {
          this.pendingStart = null
          reject(new Error('Timed out waiting for the guest to prepare'))
        }, 1200)
        this.pendingStart = () => {
          clearTimeout(timeout)
          resolve()
        }
      })
      this.launch()
    } catch (error) {
      this.starting = false
      console.error('Unable to notify P2P guest to start', error)
      this.showRoom('好友尚未準備完成，請確認連線後重試。')
    }
  }

  launch() {
    if (!this.picker) return
    this.started = true
    this.dialog.close()
    this.bypassLaunch = true
    const button = this.picker.root.querySelector('[data-launch]')
    if (button) {
      button.disabled = false
      button.click()
    }
  }

  updateLaunchButton() {
    const button = this.picker?.root.querySelector('[data-launch]')
    if (button) button.disabled = this.role === 'guest'
  }

  refreshRoom() {
    if (!this.role || !this.dialog.open || !this.dialog.classList.contains('p2p-room'))
      return
    const state = this.dialog.querySelector('.p2p-status')
    const friend = this.dialog.querySelector('.p2p-friend')
    const start = this.dialog.querySelector('[data-p2p="leave"]')
    if (state) {
      state.textContent = this.remoteOnline
        ? '好友已連線' + (this.remotePick ? ' · ' + this.remotePick.name : ' · 正在選角')
        : this.role === 'host'
          ? '等待好友加入…'
          : '正在尋找房主…'
    }
    if (friend)
      friend.textContent = this.remotePick
        ? this.remotePick.name + ' · ' + this.remotePick.position
        : '尚未選角'
    if (start) start.textContent = this.role === 'host' ? '離開房間' : '離開房間'
    this.updateLaunchButton()
  }

  showRoom(status = '') {
    const code = this.roomCode || ''
    this.dialog.className = 'p2p-room'
    this.dialog.innerHTML = `<div class="p2p-content">
      <button type="button" class="p2p-close" data-p2p="close" aria-label="關閉">×</button>
      <p class="p2p-kicker">${this.role === 'host' ? '房主' : '好友'} · P2P 連線</p>
      <h2 id="p2p-title">${this.role === 'host' ? '房間已建立' : '加入房間'}</h2>
      <p class="p2p-info">將房號提供給好友，雙方選角後由房主開始對戰。</p>
      <div class="p2p-code"><span>房間號碼</span><strong></strong><button type="button" data-p2p="copy">複製房號</button></div>
      <div class="p2p-friend-row"><span>好友選角</span><b class="p2p-friend">尚未選角</b></div>
      <p class="p2p-status" role="status">${status}</p>
      <div class="p2p-room-actions"><button type="button" data-p2p="leave">離開房間</button></div>
    </div>`
    this.dialog.querySelector('.p2p-code strong').textContent = code
    if (!this.dialog.open) this.dialog.showModal()
    this.refreshRoom()
  }

  status(message) {
    const status = this.dialog.querySelector('.p2p-status')
    if (status) status.textContent = message
  }

  fail(message) {
    clearInterval(this.heartbeat)
    clearTimeout(this.joinTimer)
    this.socket?.close()
    this.socket = null
    this.role = null
    this.roomCode = null
    this.joined = false
    this.joinRef = null
    this.peerKey = null
    this.remoteOnline = false
    this.remotePick = null
    this.starting = false
    this.updateLaunchButton()
    this.open()
    this.status(message)
  }

  leave() {
    clearInterval(this.heartbeat)
    clearTimeout(this.joinTimer)
    this.pendingStart?.()
    this.pendingStart = null
    if (this.socket?.readyState === WebSocket.OPEN)
      this.sendPhoenix('phx_leave', {})
    this.socket?.close()
    this.socket = null
    this.role = null
    this.roomCode = null
    this.joined = false
    this.joinRef = null
    this.peerKey = null
    this.remoteOnline = false
    this.remotePick = null
    this.peers.clear()
    this.started = false
    this.starting = false
    this.session?.disconnect()
    this.session = null
    window.dispatchEvent(new CustomEvent('starglade-p2p-session', { detail: null }))
    this.detachPicker()
  }
}

export const p2p = new P2P()
