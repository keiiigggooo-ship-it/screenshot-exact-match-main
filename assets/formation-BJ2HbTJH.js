import{a as e}from"./math-BeznQeaw.js";var t=[`tide`,`ember`],n=e=>e===`tide`?`ember`:`tide`,r=[`top`,`mid`,`bot`],i=[`Q`,`W`,`E`,`R`],a=[`Q`,`W`,`E`,`R`,`D`,`F`,`B`],o={id:`sola`,name:`索拉`,title:`the Dawn Lancer`,desc:`A Tide lancer who crosses walls on a ray of daylight. Her first strike after gliding burns with stored light.`,short:`Reach and poke with a lance of light`,radius:10,base:{hp:560,mana:400,attack:64,armour:26,resist:30,attackSpeed:.68,range:125,speed:155,hpRegen:1.4,manaRegen:1.6},growth:{hp:88,mana:35,attack:3.6,armour:3.6,resist:1.3,hpRegen:.12,manaRegen:.1},attack:{windup:.26,recovery:.29},skills:{Q:{key:`Q`,name:`Lumen Bolt`,short:`Pierce lane minions with a bolt of light`,desc:`Deal magic damage through minions, stopping at the first enemy Pilot or garden creature.`,maxRank:5,cost:45,cooldown:[6,5.5,5,4.5,4],windup:.2,recovery:.14,effect:{kind:`bolt`,speed:1900,range:900,width:60,pierce:!1,squadPierce:`lane`,damage:{base:[84,132,180,228,276],power:.6,type:`magic`}}},W:{key:`W`,name:`Noon dial`,short:`A ring of light that erupts and slows`,desc:`Trace a dial of sunlight. After a short delay it erupts, dealing magic damage and slowing enemies by 30% for 1.5 seconds.`,maxRank:5,cost:70,cooldown:[11,11,11,11,11],windup:.24,recovery:.16,effect:{kind:`zone`,range:700,radius:170,delay:.6,linger:.35,damage:{base:[65,100,135,170,210],power:.7,type:`magic`},slow:{pct:.3,sec:1.5}}},E:{key:`E`,name:`Glide`,short:`Cross a low wall and charge your next strike`,desc:`Sola glides along the ground over low walls. Her next attack within 4 s deals bonus magic damage.`,maxRank:5,cost:50,cooldown:[14,13,12,11,10],windup:0,recovery:0,effect:{kind:`dash`,toPoint:!1,distance:380,speed:1250,air:0,arc:0,maxWallCross:140,landSec:.08,empower:{sec:4,damage:{base:[25,40,55,70,85],type:`magic`}}}},R:{key:`R`,name:`Dawn Lance`,short:`Hold a great beam of light down a long line`,desc:`Sola braces, then holds a great beam of light down a long line, burning everything in it.`,maxRank:3,cost:100,cooldown:[90,75,60],windup:1,recovery:0,locks:!0,effect:{kind:`beam`,length:1800,width:150,duration:1.2,end:.35,ticks:6,damage:{base:[300,480,660],power:1,type:`magic`}}}}},s={id:`vesk`,name:`維斯克`,title:`the Emberwright`,desc:`An Ember smith who guards the furnaces of Aster Reach. The heat stored in his armor bursts out when his shield breaks.`,short:`Dive in and hold the line`,radius:12,base:{hp:640,mana:320,attack:64,armour:34,resist:32,attackSpeed:.62,range:90,speed:150,hpRegen:1.7,manaRegen:1.4},growth:{hp:102,mana:30,attack:3.6,armour:4.2,resist:1.6,hpRegen:.15,manaRegen:.09},attack:{windup:.3,recovery:.3},skills:{Q:{key:`Q`,name:`Kiln seam`,short:`Split the ground to slow a line of enemies`,desc:`Open a seam of molten stone. It deals physical damage and slows enemies along its path by 35% for 1.5 seconds.`,maxRank:5,cost:50,cooldown:[8,7.5,7,6.5,6],windup:.3,recovery:.2,effect:{kind:`bolt`,speed:2600,range:520,width:70,pierce:!0,damage:{base:[65,105,145,185,225],bonusAttack:.9,type:`physical`},slow:{pct:.35,sec:1.5}}},W:{key:`W`,name:`Cinder Guard`,short:`A burning shield that bursts when it ends`,desc:`A shell of ember light shields Vesk for 3 s. When it ends or breaks it bursts, burning enemies around him.`,maxRank:5,cost:60,cooldown:[14,14,14,14,14],windup:0,recovery:0,instant:!0,effect:{kind:`shield`,amount:[80,120,160,200,240],maxHp:.08,sec:3,burst:{radius:150,damage:{base:[60,90,120,150,180],type:`magic`}}}},E:{key:`E`,name:`Forge Leap`,short:`Leap a low wall and stun on landing`,desc:`Vesk leaps to a point, over low walls. The landing deals physical damage around him and stuns for 0.5 s.`,maxRank:5,cost:60,cooldown:[13,12,11,10,9],windup:0,recovery:0,effect:{kind:`dash`,toPoint:!0,distance:420,speed:0,air:.45,arc:26,maxWallCross:160,landSec:.18,land:{radius:130,damage:{base:[70,110,150,190,230],bonusAttack:.6,type:`physical`},stun:.5}}},R:{key:`R`,name:`Molten Verdict`,short:`Bring the hammer down: a great circle stuns`,desc:`Vesk raises his hammer, then brings it down: a great circle ahead of him erupts for physical damage and a 1 s stun. Nothing slows or stops the wind-up.`,maxRank:3,cost:100,cooldown:[100,85,70],windup:.8,recovery:.35,ccImmune:!0,locks:!0,effect:{kind:`circle`,ahead:180,radius:230,damage:{base:[300,450,600],bonusAttack:1,type:`physical`},stun:1}}}};function c(e,t,n,r,i,a,o,s,c={}){let l=e===`R`?3:5;return{key:e,name:t,desc:o,short:o,maxRank:l,cost:n,cooldown:Array.from({length:l},(t,n)=>Math.round(r*(1-n*(e===`R`?.155:.075))*10)/10),windup:i,recovery:a,effect:s,...c}}var l=(e,t)=>[e,e+t,e+t*2,e+t*3,e+t*4],u=(e,t,n)=>({type:`magic`,base:l(e,t),power:n}),d=(e,t,n)=>({type:`physical`,base:l(e,t),bonusAttack:n}),f=u(0,0,0);function p(e,t,n,r,i,a,o=[.21,.25]){let[s,c,l,u,d,f,p,m,h]=i,g=c>=620;return{id:e,name:t,title:n,desc:r,short:r,radius:s,base:{hp:c,mana:l,speed:h,attack:u,armour:d,resist:f,range:m,attackSpeed:p,hpRegen:g?2.1:1.6,manaRegen:l>=415?2.75:2.1},growth:{hp:g?103:m>235?78:90,mana:32,attack:m>290?3.3:3.8,armour:g?4.15:3.15,resist:g?1.85:1.3,hpRegen:.15,manaRegen:.13},attack:{windup:o[0],recovery:o[1]},skills:a}}var m={sola:o,vesk:s,kiri:p(`kiri`,`琪里`,`Storm scout`,`Kiri patrols the high passes above the city. Bend the wind around walls and strike from above.`,[12,588,360,66,30,29,.76,123,177],{Q:c(`Q`,`Wind shear`,34,4.6,.11,.17,`Cast a crescent of wind. It can bounce off two walls before striking the first enemy in its path.`,{kind:`bolt`,speed:1320,range:1380,width:69,pierce:!1,damage:d(104,47,.95)}),W:c(`W`,`Crosswind`,40,11,0,0,`Raise a wind shield for 2.1 seconds. Move 37% faster while it holds.`,{kind:`shield`,amount:l(75,29),maxHp:.05,sec:2.1,burst:{radius:0,damage:f}},{instant:!0}),E:c(`E`,`Ridge vault`,42,9,0,0,`Vault over low walls. Your next attack within 4 seconds deals extra damage.`,{kind:`dash`,toPoint:!0,distance:320,speed:1450,air:0,arc:5,maxWallCross:115,landSec:.048,empower:{sec:4,damage:d(55,29,.54)}}),R:c(`R`,`Stormbreak`,75,59,0,0,`Ride a storm to the target. A shock wave on landing stuns nearby enemies for 1 second.`,{kind:`dash`,toPoint:!0,distance:560,speed:0,air:.48,arc:55,maxWallCross:225,landSec:.13,land:{radius:182,damage:d(215,130,1.1),stun:1}})}),orro:p(`orro`,`奧羅`,`Bell keeper`,`A clockwork conductor who locks down a lane with gilded feathers and peals of thunder.`,[14,634,385,60,32,34,.635,149,150],{Q:c(`Q`,`Flight of three`,47,6.4,.204,.18,`Loose a fan of three feathers. Overlapping paths count as one hit per enemy.`,{kind:`bolt`,speed:1320,range:635,width:53,pierce:!1,damage:u(93,46,.58)}),W:c(`W`,`Sky bell`,55,12,.22,.16,`Mark a patch of air. A bell falls after a short delay, stunning enemies for 0.85 seconds.`,{kind:`zone`,range:620,radius:139,delay:.48,linger:.33,damage:u(75,39,.49)}),E:c(`E`,`Bellwing`,48,13,0,0,`Spread both wings and swoop over low walls. Your next strike hits harder.`,{kind:`dash`,toPoint:!0,distance:350,speed:0,air:.36,arc:44,maxWallCross:161,landSec:.035,empower:{sec:4,damage:u(43,24,.35)}}),R:c(`R`,`Grand chime`,85,77,.64,.245,`Sound a chime around you. Its shock wave knocks Pilots away and stuns for 1.2 seconds.`,{kind:`circle`,ahead:0,radius:289,damage:u(202,117,.77),stun:1.2},{locks:!0,ccImmune:!0})}),vela:p(`vela`,`維拉`,`Eclipse weaver`,`Vela bends gravity between two moons. Draw enemies into the path of a returning ring.`,[11,537,455,55,24,30,.672,232,157],{Q:c(`Q`,`Return arc`,50,6.6,.148,.165,`Send a ring out and back. Each pass can hit every enemy once.`,{kind:`bolt`,speed:1340,range:677,width:68,pierce:!0,damage:u(54,23,.37)}),W:c(`W`,`Orbit knot`,67,11.8,.21,.125,`Knot two ribbons around a point. Enemies slide to the crossing and slow by 26%.`,{kind:`zone`,range:645,radius:163,delay:.417,linger:.41,damage:u(64,38,.48),slow:{pct:.26,sec:1.18}}),E:c(`E`,`Ribbon step`,54,13,0,0,`Flip over low walls and scatter sparks on landing.`,{kind:`dash`,toPoint:!0,distance:295,speed:0,air:.322,arc:36,maxWallCross:145,landSec:.022,land:{radius:119,damage:u(51,25,.36),stun:0}}),R:c(`R`,`Double helix`,90,82,.56,0,`Unwind both ribbons into a wide spiral of gravity that deals repeated damage for 0.77 seconds.`,{kind:`beam`,length:942,width:192,duration:.77,end:.196,ticks:5,damage:u(254,153,1.08)},{locks:!0})}),pip:p(`pip`,`塔薇`,`Siege engineer`,`Tavi kept the gates standing during the siege. Lay traps across escape routes and cut off a retreat with flares.`,[12,544,390,62,25,27,.762,310,149],{Q:c(`Q`,`Signal flare`,41,5.7,.19,.16,`Launch a bright flare. It bursts on the first enemy or at maximum range.`,{kind:`bolt`,speed:1350,range:730,width:59,pierce:!1,damage:d(86,40,.83)}),W:c(`W`,`Spring snare`,47,10.5,.2,.17,`Wind a coil under the road. It arms after 0.45 seconds and lasts 12 seconds. The first enemy Pilot to cross it is stunned for one second.`,{kind:`zone`,range:580,radius:100,delay:.45,linger:.34,damage:u(67,36,.62)}),E:c(`E`,`Pressure roll`,48,12,0,0,`Roll forward and release a burst of pressure that briefly stuns nearby enemies.`,{kind:`dash`,toPoint:!0,distance:262,speed:0,air:.34,arc:22,maxWallCross:65,landSec:.092,land:{radius:117,damage:d(56,22,.5),stun:.3}}),R:c(`R`,`Flare barrage`,98,68,.47,.21,`Fire three flares in a line across the target. Each blast slows enemies by 30%.`,{kind:`zone`,range:920,radius:150,delay:.36,linger:.47,damage:u(153,92,.52),slow:{pct:.3,sec:1.45}},{locks:!0})}),rook:p(`rook`,`魯克`,`Star navigator`,`An astronomer who draws sight lines between stars. Use a beacon flare to set up a distant shot.`,[11,539,356,63,24,26,.74,341,150],{Q:c(`Q`,`Parallax`,42,6.1,.42,.21,`Draw back and send a shaft of starlight through every enemy in its path.`,{kind:`bolt`,speed:1730,range:963,width:58,pierce:!0,damage:d(74,38,.91)}),W:c(`W`,`Sight flare`,54,12,.22,.18,`Light up an area for 4 seconds. Reveal Pilots in the flash and mark them to take 20% more damage from you.`,{kind:`zone`,range:845,radius:183,delay:.26,linger:4,damage:u(42,24,.41),slow:{pct:.22,sec:1.07}}),E:c(`E`,`Half orbit`,51,15,0,0,`Spring toward the pointer and draw an empowered shot. Fire it within 4 seconds.`,{kind:`dash`,toPoint:!0,distance:247,speed:0,air:.29,arc:14,maxWallCross:95,landSec:.07,empower:{sec:4,damage:d(45,22,.42)}}),R:c(`R`,`Pole star`,100,81,1.08,0,`Hold your position, then thread a far-reaching ray of light through anything in the way.`,{kind:`beam`,length:2240,width:103,duration:.21,end:.13,ticks:1,damage:d(286,149,1.38)},{locks:!0})},[.2,.23]),ossa:p(`ossa`,`奧莎`,`Temple guard`,`A walking sanctuary of jade and brass. Step between your allies and danger.`,[18,706,355,63,39,34,.598,112,145],{Q:c(`Q`,`Drumbeat`,39,7.5,.39,.29,`Strike the road ahead with a rolling pulse that briefly stuns enemies.`,{kind:`circle`,ahead:134,radius:142,damage:u(78,39,.43),stun:.52}),W:c(`W`,`Hearth dome`,60,14,0,0,`Brace both drum shields for 3 seconds. Nearby allies take 35% less damage while the shield holds.`,{kind:`shield`,amount:l(95,40),maxHp:.08,sec:3,burst:{radius:0,damage:f}},{instant:!0}),E:c(`E`,`Drum rush`,52,12,0,0,`Charge shoulder first. The impact stuns enemies caught at the end of the rush.`,{kind:`dash`,toPoint:!0,distance:321,speed:0,air:.36,arc:4,maxWallCross:0,landSec:.125,land:{radius:119,damage:d(56,26,.51),stun:.64}}),R:c(`R`,`Quake chorus`,90,86,.76,.34,`Set off a tremor that launches nearby enemies into the air and stuns them for 1.55 seconds.`,{kind:`circle`,ahead:0,radius:245,damage:u(169,109,.64),stun:1.55},{locks:!0,ccImmune:!0})},[.34,.35]),luma:p(`luma`,`露瑪`,`Shinobi medic`,`Luma knows every rooftop in Aster Reach. When a patrol goes missing, she sends her paper swallows ahead and brings the wounded home.`,[11,537,465,54,26,30,.66,263,154],{Q:c(`Q`,`Folded dart`,41,5.8,.19,.2,`Send a folded dart straight ahead. The first enemy hit takes magic damage and slows by 24%.`,{kind:`bolt`,speed:1450,range:786,width:68,pierce:!1,damage:u(79,42,.55),slow:{pct:.24,sec:1.1}}),W:c(`W`,`Mercy seal`,69,11,.26,.22,`Unfold a paper seal that heals you and your allies inside the circle.`,{kind:`zone`,range:646,radius:167,delay:.18,linger:.73,damage:u(102,40,.53)}),E:c(`E`,`Silk snare`,56,13,.36,.26,`Draw silk threads tight across the ground. Enemies caught inside cannot move or dash for 1.4 seconds.`,{kind:`zone`,range:636,radius:124,delay:.3,linger:1.4,damage:u(68,32,.47)}),R:c(`R`,`Homeward flight`,110,96,.71,.34,`Release a flock of paper swallows. Nearby allied Pilots recover health and shed slows and roots.`,{kind:`circle`,ahead:0,radius:490,damage:u(212,122,.72),stun:0},{locks:!0})},[.23,.23]),nix:p(`nix`,`尼克斯`,`Spire prowler`,`Nix hunts from the rooftops. Use cover to isolate a target and strike from the side.`,[13,592,338,68,30,29,.765,103,173],{Q:c(`Q`,`Crosscut`,38,5.1,.17,.21,`Sweep both claws in crossing arcs directly ahead.`,{kind:`circle`,ahead:102,radius:128,damage:d(98,43,.93),stun:0}),W:c(`W`,`Night veil`,50,13,0,0,`Slip out of sight for 2.75 seconds and gain 24% speed. Attacking, losing the veil or getting too close reveals you.`,{kind:`shield`,amount:l(62,21),maxHp:.035,sec:2.75,burst:{radius:0,damage:f}},{instant:!0}),E:c(`E`,`Roof leap`,48,10,0,0,`Pounce over a wall and stun enemies at the landing point for half a second.`,{kind:`dash`,toPoint:!0,distance:397,speed:0,air:.32,arc:30,maxWallCross:165,landSec:.094,land:{radius:100,damage:d(67,31,.69),stun:.5}}),R:c(`R`,`Midnight rend`,82,68,.44,0,`Rush your claws through a short, wide arc. Targets below 35% health take 40% more damage.`,{kind:`beam`,length:364,width:211,duration:.31,end:.07,ticks:4,damage:d(235,125,1.31)},{locks:!0})},[.156,.22])},h=[`sola`,`vesk`,`kiri`,`orro`,`vela`,`pip`,`rook`,`ossa`,`luma`,`nix`],g=new Map,_=`./art/`,v=[`arbor/district.bin.gz`,`arcana/court.arc.gz`,`legion/company.lgr.gz`,`arbor/plots.bin.gz`,`wildlife/spirits.wld.gz`];async function y(e,t=!1){let n=_+e,r=await fetch(n,t?{priority:`low`}:{});if(!r.ok)throw Error(`Missing game assets `+e+` (`+r.status+`)`);let i=await r.arrayBuffer();if(i.byteLength<48)throw Error(`Empty pack `+e);return i}function b(e){let t=g.get(e);return t?(g.delete(e),t.catch(()=>y(e))):y(e)}async function x(e){for(let t of v){if(!e())return;if(g.has(t))continue;let n=y(t,!0);g.set(t,n);try{await n}catch{g.get(t)===n&&g.delete(t);return}}}var S=[`top`,`mid`,`jungle`,`carry`,`support`],C=e=>e===`carry`||e===`support`?`bot`:e===`jungle`?`mid`:e,w={sola:`mid`,vesk:`top`,kiri:`jungle`,orro:`top`,vela:`mid`,pip:`carry`,rook:`carry`,ossa:`support`,luma:`support`,nix:`jungle`};
const pilotNames={"ada":"亞達亞","alba":"亞拉貝亞","amos":"亞梅奧絲","anise":"亞娜伊絲艾","anka":"亞娜卡亞","anki":"亞娜卡伊","ari":"亞爾伊","arlo":"阿洛","ash":"亞絲哈","balto":"貝亞拉特奧","basil":"貝亞絲伊拉","benoit":"貝艾娜奧伊特","berry":"貝艾爾爾伊","beryl":"貝艾爾伊拉","bex":"貝艾克","bijou":"貝伊傑奧烏","bina":"貝伊娜亞","bindi":"貝伊娜達伊","bjorn":"貝傑奧爾娜","blythe":"貝拉伊特哈艾","bora":"貝奧爾亞","bram":"貝爾亞梅","brin":"布林","calder":"可亞拉達艾爾","castor":"可亞絲特奧爾","cato":"可亞特奧","chai":"可哈亞伊","cilla":"可伊拉拉亞","cleo":"可拉艾奧","clove":"可拉奧維艾","coda":"柯達","corvin":"可奧爾維伊娜","dagny":"達亞格娜伊","dara":"達亞爾亞","dax":"達亞克","della":"達艾拉拉亞","dex":"達艾克","dirk":"達伊爾卡","dorian":"達奧爾伊亞娜","dove":"達奧維艾","dune":"達烏娜艾","edda":"艾達達亞","eira":"艾拉","elara":"艾拉亞爾亞","elio":"艾利奧","elowen":"艾拉奧瓦艾娜","enid":"艾娜伊達","eris":"艾爾伊絲","faris":"弗亞爾伊絲","felix":"弗艾拉伊克","fen":"芬","fennel":"弗艾娜娜艾拉","fern":"弗艾爾娜","fjord":"弗傑奧爾達","flint":"弗拉伊娜特","flor":"弗拉奧爾","garth":"格亞爾特哈","giza":"格伊茲亞","glen":"格拉艾娜","gunnar":"格烏娜娜亞爾","halden":"哈亞拉達艾娜","harlow":"哈亞爾拉奧瓦","hazel":"哈亞茲艾拉","hoban":"哈奧貝亞娜","hugo":"哈烏格奧","ibis":"伊比斯","indra":"伊娜達爾亞","inga":"伊娜格亞","ione":"伊奧娜艾","ivy":"伊維伊","jettie":"傑艾特特伊艾","joelle":"傑奧艾拉拉艾","juna":"傑烏娜亞","kara":"卡亞爾亞","keir":"卡艾伊爾","kest":"凱斯特","kian":"卡伊亞娜","kiko":"卡伊卡奧","kiri":"琪里","kirra":"卡伊爾爾亞","kit":"卡伊特","koa":"卡奧亞","kody":"卡奧達伊","koji":"卡奧傑伊","lark":"拉亞爾卡","lawson":"拉亞瓦絲奧娜","leif":"拉艾伊弗","linn":"拉伊娜娜","linus":"拉伊娜烏絲","lua":"拉烏亞","ludo":"拉烏達奧","luma":"露瑪","lyra":"萊拉","mace":"梅亞可艾","mae":"梅亞艾","mako":"梅亞卡奧","mallow":"梅亞拉拉奧瓦","mara":"梅亞爾亞","marlis":"梅亞爾拉伊絲","marlo":"梅亞爾拉奧","marta":"梅亞爾特亞","maud":"梅亞烏達","meli":"梅艾拉伊","mikko":"梅伊卡卡奧","mila":"梅伊拉亞","mimi":"梅伊梅伊","mira":"梅伊爾亞","muir":"繆爾","naima":"娜亞伊梅亞","nell":"娜艾拉拉","nera":"內拉","nerio":"娜艾爾伊奧","nessa":"娜艾絲絲亞","neve":"娜艾維艾","nico":"娜伊可奧","nila":"娜伊拉亞","niles":"娜伊拉艾絲","nix":"尼克斯","nomi":"娜奧梅伊","noor":"娜奧奧爾","nori":"娜奧爾伊","odo":"奧達奧","olan":"奧拉亞娜","olive":"奧拉伊維艾","orin":"奧爾伊娜","orla":"奧爾拉亞","orro":"奧羅","osric":"奧絲爾伊可","ossa":"奧莎","otis":"奧特伊絲","otto":"奧特特奧","page":"皮亞格艾","paz":"帕茲","peaches":"皮艾亞可哈艾絲","penn":"皮艾娜娜","pepin":"皮艾皮伊娜","petra":"皮艾特爾亞","pike":"皮伊卡艾","pip":"塔薇","pippa":"皮伊皮皮亞","pollen":"皮奧拉拉艾娜","polly":"皮奧拉拉伊","puck":"皮烏可卡","quin":"維特拉","raff":"爾亞弗弗","raul":"爾亞烏拉","rhoda":"爾哈奧達亞","rigel":"爾伊格艾拉","rin":"爾伊娜","romi":"爾奧梅伊","ronan":"爾奧娜亞娜","rook":"魯克","rue":"露","rumi":"爾烏梅伊","russo":"爾烏絲絲奧","sabine":"絲亞貝伊娜艾","sable":"絲亞貝拉艾","saffron":"絲亞弗弗爾奧娜","selma":"絲艾拉梅亞","senn":"森","shelby":"絲哈艾拉貝伊","silvio":"絲伊拉維伊奧","sola":"索拉","sonnet":"絲奧娜娜艾特","soren":"絲奧爾艾娜","tao":"特亞奧","tarn":"塔恩","tess":"泰絲","thalia":"特哈亞拉伊亞","tilda":"特伊拉達亞","tobin":"特奧貝伊娜","tor":"托爾","tora":"特奧爾亞","tycho":"特伊可哈奧","ugo":"烏格奧","umber":"烏梅貝艾爾","ursa":"烏爾絲亞","vale":"維亞拉艾","vela":"維拉","vera":"維艾爾亞","vesk":"維斯克","veya":"維艾伊亞","vico":"維伊可奧","vida":"維伊達亞","voss":"維奧絲絲","vulcan":"維烏拉可亞娜","wes":"瓦艾絲","wilbur":"瓦伊拉貝烏爾","wisteria":"瓦伊絲特艾爾伊亞","wren":"瓦爾艾娜","wynn":"溫","yara":"伊亞爾亞","yasmin":"伊亞絲梅伊娜","yuki":"伊烏卡伊","yves":"伊維艾絲","zeph":"茲艾皮哈","zest":"茲艾絲特","zinnia":"茲伊娜娜伊亞","zoya":"茲奧伊亞","zuri":"祖里"};
// The second flight. Each Pilot owns its gameplay data. Motion families refer
// to compatible joint choreography, telegraph shapes and non-verbal sounds.
{
 const bolt=(range,width,speed,damage,pierce=false,extra={})=>({kind:"bolt",range,width,speed,damage,pierce,...extra});
 const circle=(ahead,radius,damage,stun=0)=>({kind:"circle",ahead,radius,damage,stun});
 const zone=(range,radius,delay,damage,extra={})=>({kind:"zone",range,radius,delay,linger:.43,damage,...extra});
 const slow=(pct,sec)=>({slow:{pct,sec}});
 const beam=(length,width,duration,ticks,damage)=>({kind:"beam",length,width,duration,ticks,damage,end:.16});
 const shield=(hp,inc,maxHp,sec,extra={})=>({kind:"shield",amount:l(hp,inc),maxHp,sec,burst:{radius:0,damage:f},...extra});
 const vault=(distance,air,arc,maxWallCross,damage,radius,stun=0)=>({
   kind:"dash",toPoint:true,distance,speed:0,air,arc,maxWallCross,landSec:.09,
   ...(radius?{land:{radius,damage,stun}}:{empower:{sec:4,damage}})
 });
 const instant={instant:true}, lock={locks:true}, brace={locks:true,ccImmune:true};
 function add(id,slot,family,light,title,desc,stats,moves){
   const def=p(id,pilotNames[id]||id[0].toUpperCase()+id.slice(1),title,desc,stats,
       Object.fromEntries(moves.map(move=>[move.key,move])),Object.values(m[family].attack));
   Object.assign(def,{slot,family,light});
   h.push(id); m[id]=def; w[id]=slot;
 }
 add("tor","top","vesk","#f7b875","Pass warden",
 "Hold the pass with a wool guard. Strike while the guard holds, or let it break in the middle of a crowd.",
 [15,647,338,64,34,31,.63,105,149],[
  c("Q","Scree split",44,7,.28,.19,"Split a short line of rock. The blow slows enemies by 28% and hits 30% harder while guarded.",bolt(484,82,2050,d(72,35,.86),true,{...slow(.28,1.3),guardBonus:.3})),
  c("W","Felt mantle",55,13,0,0,"Guard for 2.6 seconds. The mantle scatters hot shards around you when it breaks or expires.",shield(73,32,.074,2.6,{burst:{radius:166,damage:u(53,27,.22)}}),instant),
  c("E","Scramble",52,12,0,0,"Bound over a low wall and briefly stun the enemies where you land.",vault(360,.39,22,132,d(64,31,.58),137,.38)),
  c("R","Avalanche",92,89,.69,.29,"Brace against crowd control, then collapse the slope in front of you. Stuns for 1.15 seconds.",circle(139,247,d(265,143,1.08),1.15),brace)
 ]);
 add("brin","top","orro","#69e0d4","Salvage diver",
 "Drag a group into a whirlpool, then dive through the middle to set up a pressure burst.",
 [16,639,385,59,34,36,.64,145,151],[
  c("Q","Rip current",41,6.3,.21,.18,"A dense current cuts through a line of enemies, slowing them by 26% for 1.3 seconds.",bolt(636,74,1400,u(81,40,.58),true,slow(.26,1.3))),
  c("W","Sinkhole",65,13,.24,.16,"Open a whirlpool that draws enemies halfway to its center after a short delay.",zone(559,167,.52,u(72,39,.51),{draw:.5})),
  c("E","Deep dive",46,12,0,0,"Dive over low walls. Your next attack within 4 seconds deals bonus magic damage.",vault(327,.37,32,133,u(52,29,.41))),
  c("R","Decompression",90,79,.57,.27,"Brace, then release a pressure wave around you. Stuns for a second and hits slowed targets 25% harder.",{...circle(0,275,u(220,130,.85),1),slowBonus:.25},brace)
 ]);
 add("senn","mid","vela","#ffb098","Kite maker",
 "Cut through the lane with folded paper. Hit a Pilot with your kite to bring your next leap closer.",
 [11,542,445,55,25,30,.665,224,158],[
  c("Q","Folded edge",43,5.8,.16,.16,"A paper kite slices through the wave. Hitting a Pilot restores 2 seconds of Slack line.",bolt(753,61,1540,u(85,42,.59),true,{refund:"E",seconds:2})),
  c("W","Tangle",59,11,.22,.15,"Stretch kite string across a circle. Foes inside are rooted for one second when it tightens.",zone(658,141,.55,u(69,35,.46),{root:1})),
  c("E","Slack line",52,14,0,0,"Ride a gust over a low wall, scattering sharp paper folds on landing.",vault(316,.34,36,141,u(56,29,.42),124)),
  c("R","Long ribbon",98,83,.65,0,"Draw a long ribbon across the field. It deals magic damage in five pulses over 0.8 seconds.",beam(1170,164,.8,5,u(281,159,1.07)),lock)
 ]);
 add("eira","mid","rook","#a6e8ff","Rime watcher",
 "Lay down frost before committing to a long shot. Slowed targets freeze in the path of your quill.",
 [11,524,454,55,24,30,.665,242,154],[
  c("Q","Ice quill",45,6.5,.28,.16,"Pierce a line of enemies. Slowed Pilots are rooted for 0.85 seconds.",bolt(855,65,1680,u(85,40,.59),true,{freeze:.85})),
  c("W","Whiteout",66,11,.21,.17,"Snow hits the ground after a short delay, slowing enemies by 35% for 2 seconds.",zone(710,168,.4,u(72,33,.54),slow(.35,2))),
  c("E","Rime skip",48,13,0,0,"Hop across a narrow gap. Your next attack within 4 seconds deals bonus magic damage.",vault(279,.29,14,92,u(48,24,.4))),
  c("R","Cold front",100,86,.86,0,"Send a single broad front of ice down the lane. It deals 20% more damage to slowed targets.",{...beam(1500,156,.24,1,u(269,148,1)),slowBonus:.2},lock)
 ]);
 add("tarn","jungle","kiri","#f59c61","Cedar runner",
 "Hunt through the gardens. Use the trail left by a clean hit to bring your guard back sooner.",
 [12,601,359,66,31,30,.75,121,174],[
  c("Q","Red trail",35,4.9,.13,.16,"A cedar leaf hits the first enemy, slowing it by 24%. Hitting a Pilot cuts 3 seconds off Barkskin.",bolt(759,74,1570,d(99,44,.95),false,{...slow(.24,1),refund:"W",seconds:3})),
  c("W","Barkskin",43,12,0,0,"Take cover in a light bark shield. Move 27% faster for up to 2.4 seconds while it holds.",shield(72,27,.045,2.4,{haste:.27}),instant),
  c("E","Switchback",42,9.7,0,0,"Skip a small wall. Your next attack within 4 seconds lands a second physical hit.",vault(335,.245,9,124,d(54,31,.58))),
  c("R","Canopy drop",78,65,0,0,"Leap over terrain and pin nearby enemies with the landing. Stuns for 0.8 seconds.",vault(518,.46,49,209,d(233,138,1.14),175,.8))
 ]);
 add("ibis","jungle","nix","#efcc81","Reed dancer",
 "Circle the edge of a fight, then cross the gap. A clean landing sets up your sweeping finish.",
 [12,589,348,66,30,29,.738,105,172],[
  c("Q","Reaping arc",37,5.3,.18,.18,"Sweep the ground ahead. Hitting a Pilot restores 2 seconds of Skim.",{...circle(112,139,d(96,43,.9)),refund:"E",seconds:2}),
  c("W","Reed cloak",46,12,0,0,"Gain a 2.3 second shield and 32% movement speed while it holds.",shield(72,29,.045,2.3,{haste:.32}),instant),
  c("E","Skim",49,11,0,0,"Clear a low wall and snare nearby enemies in reeds. Stuns for 0.65 seconds.",vault(374,.31,23,151,d(70,32,.65),118,.65)),
  c("R","Flood tide",82,72,.41,0,"Sweep four currents through a short, wide path. Each pulse deals up to 33% more damage as the target loses health.",{...beam(408,198,.36,4,d(225,128,1.2)),missing:.33},lock)
 ]);
 add("fen","carry","pip","#ffd77a","Orchard courier",
 "Steer rivals into a narrow lane with bitter fruit, then drop a heavy harvest crate from above.",
 [12,557,398,64,25,27,.767,322,151],[
  c("Q","Skipping stone",39,5.5,.19,.16,"A polished fruit stone strikes the first enemy. Hitting a Pilot restores 2.5 seconds of Sidestep.",bolt(758,60,1540,d(94,42,.87),false,{refund:"E",seconds:2.5})),
  c("W","Bitter peel",49,10,.22,.16,"Scatter slippery peels across a patch of ground. Enemies hit lose 40% movement speed for 1.6 seconds.",zone(654,158,.37,u(78,38,.5),slow(.4,1.6))),
  c("E","Sidestep",48,13,0,0,"Roll across a short gap. Your next attack within 4 seconds hits harder.",vault(257,.3,16,63,d(53,25,.57))),
  c("R","Special delivery",95,75,.45,.18,"Drop a single heavy crate at long range. Enemies under it take physical damage and are stunned for 0.85 seconds.",zone(987,211,.51,d(248,143,1.16),{stun:.85}),lock)
 ]);
 add("quin","carry","rook","#9becc9","Prism cutter",
 "Keep a stretch of open ground between you and your target. Your glass shards gain force over distance.",
 [10,527,371,62,23,27,.747,326,153],[
  c("Q","Long cut",43,6,.35,.2,"Fire a thin shard through the lane. It gains up to 35% damage over 800 units of travel.",bolt(980,52,1810,d(70,34,.82),true,{travel:.35})),
  c("W","Silica",53,12,.23,.16,"Glass dust lingers in the light. The first burst slows by 27% for 1.4 seconds and reveals Pilots for 3 seconds.",zone(790,164,.31,u(49,27,.35),{...slow(.27,1.4),reveal:3,linger:3})),
  c("E","Mirror step",46,14,0,0,"Refract across a ledge. Your next attack within 4 seconds deals bonus physical damage.",vault(266,.28,15,93,d(43,23,.44))),
  c("R","Sightline",100,82,.96,0,"Line up a single long shot. It gains 25% damage against targets more than 750 units away.",{...beam(2110,96,.205,1,d(266,140,1.28)),far:.25},lock)
 ]);
 add("muir","support","ossa","#97d1a4","Ferry keeper",
 "Stay beside an ally. Opening your shell gives nearby friends an immediate heal, leaving you free to charge.",
 [17,685,383,61,37,35,.615,123,148],[
  c("Q","Mooring",41,7.2,.32,.22,"Sweep a circle in front of you. Enemies hit are stunned for 0.6 seconds.",circle(141,143,u(77,37,.49),.6)),
  c("W","Safe harbor",65,13,0,0,"Raise a shield for 2.8 seconds and heal nearby allies for 75–195 health. You receive 80% of the heal.",shield(61,26,.057,2.8,{mend:l(75,30),reach:246}),instant),
  c("E","Bow wave",51,12,0,0,"Rush ahead along the ground, stunning enemies for half a second on arrival.",vault(322,.37,4,0,d(61,28,.55),127,.5)),
  c("R","Breakwater",90,86,.7,.31,"Brace against crowd control and send out a wave. Enemies around you are stunned for 1.4 seconds.",circle(0,259,u(183,112,.71),1.4),brace)
 ]);
 add("rue","support","luma","#ffac91","Spore tender",
 "Grow a shelter for an injured ally. Land a spore on a rival to bring the next bloom closer.",
 [11,548,454,54,26,31,.655,251,153],[
  c("Q","Puffball",40,6,.19,.18,"A drifting spore strikes the first enemy. Hitting a Pilot restores 2.5 seconds of Nursery.",bolt(768,73,1380,u(84,41,.58),false,{refund:"W",seconds:2.5})),
  c("W","Nursery",68,11.8,.27,.2,"Heal allies in a small patch of moss after a short delay. You receive 80% of the heal.",zone(676,149,.23,u(108,41,.52),{heal:true,linger:.68})),
  c("E","Mycelium",57,12,.29,.19,"Threads erupt below your target, dealing magic damage and slowing enemies by 49% for 1.9 seconds.",zone(655,154,.39,u(77,34,.5),slow(.49,1.9))),
  c("R","After rain",109,94,.63,.3,"Restore health in a wide circle around you. Clears roots and slows from everyone healed.",{...circle(0,433,u(225,114,.76)),heal:true},lock)
 ]);
 // Third flight
 add("arlo","top","vesk","#ffc354","Clocksmith",
 "Time your blows to the life of your shield. Close the gap just before the casing breaks.",
 [15,655,351,65,35,30,.65,120,152],[
  c("Q","Ratchet",39,5.9,.2,.18,"Swing a brass arc. While shielded, deal 32% more damage.",{...circle(122,165,d(83,38,.92)),guardBonus:.32}),
  c("W","Mainspring",58,13,0,0,"Wind a shield for 2.4 seconds. Release a burst of cogs when it ends.",shield(71,32,.08,2.4,{burst:{radius:185,damage:u(56,28,.26)}}),instant),
  c("E","Overwind",49,11,0,0,"Spring over a ledge and stun nearby enemies for 0.44 seconds.",vault(362,.33,24,126,d(57,29,.54),129,.44)),
  c("R","Strike twelve",90,84,.59,.3,"Brace, then stun enemies around you for 1.1 seconds. Deals up to 30% more damage against wounded targets.",{...circle(0,246,d(237,135,1.03),1.1),missing:.3},brace)
 ]);
 add("nera","top","orro","#a9deec","Glacier ram",
 "Bunch rivals together, charge through the snow and pin stragglers under the ice.",
 [16,651,369,60,34,34,.632,137,150],[
  c("Q","Rime trail",42,6.4,.23,.17,"A ridge of ice cuts through the lane. Hitting a Pilot takes 2 seconds off Ramble.",bolt(585,79,1570,u(82,39,.6),true,{refund:"E",seconds:2})),
  c("W","Crevasse",59,12,.23,.19,"Snow collapses inward, pulling enemies a third of the way in and slowing them by 30% for 2 seconds.",zone(526,153,.48,u(66,34,.48),{draw:.34,...slow(.3,2)})),
  c("E","Ramble",50,12.8,0,0,"Bound up a ridge and stun enemies on landing for 0.45 seconds.",vault(303,.39,24,112,u(58,29,.43),127,.45)),
  c("R","Permafrost",95,81,.52,.29,"Brace and shatter the ice ahead. Stuns for 0.8 seconds and deals 28% more damage to slowed targets.",{...circle(133,225,u(221,127,.86),.8),slowBonus:.28},brace)
 ]);
 add("lyra","mid","vela","#de99ff","Glass musician",
 "Play a low note to slow a group. Catch them with a second note before the echo fades.",
 [11,535,450,54,24,30,.67,238,155],[
  c("Q","Resonance",42,5.7,.18,.16,"A clear note passes through enemies and deals 24% more damage to slowed targets.",bolt(803,59,1600,u(77,36,.56),true,{slowBonus:.24})),
  c("W","Undertone",56,10.6,.24,.15,"A low chord slows enemies by 38% for 2.2 seconds.",zone(688,161,.36,u(71,35,.51),slow(.38,2.2))),
  c("E","Glissando",53,14,0,0,"Glide over a wall, stunning nearby enemies for 0.4 seconds on landing.",vault(311,.35,22,125,u(51,24,.39),114,.4)),
  c("R","Standing wave",102,81,.57,0,"Hold a chord for six pulses. Each pulse deals 20% more damage to slowed targets.",{...beam(1075,178,.9,6,u(260,150,1)),slowBonus:.2},lock)
 ]);
 add("elio","mid","rook","#ffae61","Sun keeper",
 "Light up the brush. Line up a distant shot or bring down a burst of daylight on a trapped foe.",
 [11,533,446,54,25,30,.66,235,155],[
  c("Q","First ray",45,6.2,.24,.17,"Lance through the lane, revealing Pilots for 2.5 seconds. Gains up to 22% damage over 800 units.",bolt(883,57,1690,u(75,36,.54),true,{reveal:2.5,travel:.22})),
  c("W","Long shadow",61,11.8,.23,.18,"Pin enemy Pilots to their shadows for 1.1 seconds after a delay.",zone(690,140,.55,u(68,32,.5),{root:1.1})),
  c("E","Sunspot",47,13,0,0,"Skip a gap. Your next attack within 4 seconds deals extra magic damage.",vault(275,.26,14,92,u(55,26,.43))),
  c("R","High noon",102,85,.51,.25,"Call down a column of light. It deals 22% more damage beyond 750 units.",zone(1200,192,.55,u(268,143,1.02),{far:.22}),lock)
 ]);
 add("kest","jungle","kiri","#a9ed75","Hill hare",
 "Stalk the edges of the brush. Tag a rival to keep them in sight as you cross a wall.",
 [12,601,364,66,31,30,.753,126,174],[
  c("Q","Trail marker",36,5,.16,.14,"Mark the first enemy. Reveal Pilots for 3 seconds and slow the target by 33% for 1.6 seconds.",bolt(740,67,1550,d(101,44,.96),false,{reveal:3,...slow(.33,1.6)})),
  c("W","Tailwind",46,12,0,0,"Raise a shield for 2.2 seconds and move 31% faster while it lasts.",shield(77,28,.045,2.2,{haste:.31}),instant),
  c("E","Switch trail",43,10,0,0,"Hop a low wall. Your next attack within 4 seconds deals bonus damage.",vault(362,.275,17,131,d(60,29,.6))),
  c("R","Jackknife",82,68,0,0,"Leap into a group and stun for 0.83 seconds. Slowed enemies take 25% more damage.",{...vault(505,.42,44,195,d(225,133,1.1),182,.83),slowBonus:.25})
 ]);
 add("zuri","jungle","nix","#c78aff","Dusk lynx",
 "Strike from cover. Hold your shield for the final sweep or spend it to chase.",
 [12,581,355,64,30,30,.728,108,168],[
  c("Q","Velvet paw",37,5.1,.16,.16,"A quick sweep ahead. Deals up to 32% more damage as enemies lose health.",{...circle(118,138,d(84,37,.82)),missing:.32}),
  c("W","Prowl",46,12,0,0,"Gain a shield for 2.6 seconds. Move 25% faster while it lasts.",shield(73,28,.049,2.6,{haste:.25}),instant),
  c("E","Ambush",48,11,0,0,"Pounce across a wall. Stun for 0.6 seconds on landing.",vault(377,.3,24,137,d(65,31,.61),116,.6)),
  c("R","Night chorus",85,73,.34,0,"Rake the ground three times in a wide line. While shielded, each hit deals 27% more damage.",{...beam(429,178,.39,3,d(222,126,1.13)),guardBonus:.27},lock)
 ]);
 add("coda","carry","pip","#ff9265","Street drummer",
 "Break up a formation with a rolling beat. Land a hit to bring the next drumroll closer.",
 [12,546,387,63,25,27,.759,317,152],[
  c("Q","Backbeat",40,5.7,.17,.16,"Hit the first enemy with a sharp beat. Hitting a Pilot takes 3 seconds off Drumroll.",bolt(786,62,1610,d(94,43,.91),false,{refund:"W",seconds:3})),
  c("W","Drumroll",53,12,.21,.17,"A rolling beat erupts after a delay, rooting enemy Pilots for 0.8 seconds.",zone(673,142,.5,u(67,34,.46),{root:.8})),
  c("E","Kick turn",45,13,0,0,"Bounce across a gap. Your next attack within 4 seconds hits harder.",vault(266,.29,17,76,d(52,24,.52))),
  c("R","Downbeat",90,78,.39,.22,"Drop a heavy beat on a distant crowd. Deals up to 36% extra damage to wounded enemies.",zone(1037,219,.5,d(240,139,1.14),{missing:.36}),lock)
 ]);
 add("wynn","carry","rook","#8bd9ff","Gale falconer",
 "Watch from the back line. Catch a rival in a crosswind to keep them under your sights.",
 [10,532,386,63,24,27,.748,328,153],[
  c("Q","Pinion",44,6.3,.29,.21,"Pierce a line of enemies, rooting slowed Pilots for 0.7 seconds.",bolt(913,55,1750,d(76,36,.85),true,{freeze:.7})),
  c("W","Crosswind",52,11,.21,.15,"A gust sweeps a circle, slowing by 32% for 1.8 seconds.",zone(754,172,.38,u(57,28,.38),slow(.32,1.8))),
  c("E","Slipstream",47,14,0,0,"Ride the wind over a ledge. Enhance your next attack within 4 seconds.",vault(278,.29,18,91,d(44,23,.45))),
  c("R","Sky hunt",99,80,.88,0,"Send two waves down a long path. Slowed enemies take 26% extra damage.",{...beam(1800,114,.39,2,d(257,141,1.23)),slowBonus:.26},lock)
 ]);
 add("paz","support","ossa","#bdef86","Tea steward",
 "Carry a kettle to the front. Pour for your allies and keep rivals away from the table.",
 [17,649,389,59,35,34,.621,120,147],[
  c("Q","Steam cloud",43,7,.26,.19,"Steam drifts through enemies, slowing by 31% for 1.45 seconds.",bolt(477,92,1230,u(72,34,.46),true,slow(.31,1.45))),
  c("W","Second steep",66,13.6,0,0,"Shield yourself for 2.6 seconds. Heal nearby allies for 75–183 health and yourself for 80% of that.",shield(61,25,.061,2.6,{mend:l(75,27),reach:247}),instant),
  c("E","Short pour",50,12,0,0,"Slide forward, stunning nearby enemies for 0.55 seconds.",vault(311,.34,4,0,d(54,27,.51),130,.55)),
  c("R","Rolling boil",92,87,.65,.29,"Brace, then stun enemies ahead for 1.12 seconds. Deals 30% more damage to slowed enemies.",{...circle(104,246,u(177,103,.68),1.12),slowBonus:.3},brace)
 ]);
 add("tess","support","luma","#fff078","Firefly guide",
 "Light a path through the dark. Catch a rival in the lantern glow to escape with your team.",
 [11,552,470,54,27,31,.66,261,155],[
  c("Q","Beacon bug",39,6.2,.17,.16,"A firefly strikes the first enemy, revealing Pilots for 3 seconds and slowing by 25% for 1.4 seconds.",bolt(797,66,1430,u(78,38,.55),false,{reveal:3,...slow(.25,1.4)})),
  c("W","Lantern light",65,11.1,.27,.18,"After a delay, heal allies in a circle. You receive 80% of the heal.",zone(728,165,.32,u(106,40,.49),{heal:true,linger:.61})),
  c("E","Glow net",60,12.8,.25,.18,"A web of light tightens after a delay, rooting enemy Pilots for 1.05 seconds.",zone(671,153,.46,u(65,31,.46),{root:1.05})),
  c("R","Star swarm",109,96,.62,.3,"Gather fireflies to heal nearby allies and clear roots and slows.",{...circle(0,464,u(210,110,.74)),heal:true},lock)
 ]);

 // The touring roster. Each score specifies reach, a hit perk, utility,
 // traversal and finisher independently of the skeleton chosen for animation.
 const cast=[
  ["Mako","Breakwater captain","shark 198 anchor","asbjf","Keel cut/Dry dock/Surf crash/Rogue wave","Breakwater Club/Blue Marlin","Salt coast","#6ecef7","Take the wave head-on. Slow the front line with Keel cut, then leap behind it and stun the rear."],
  ["Della","Pearl diver","bun 168 shell","pwplo","Pearl line/Riptide/Free dive/Black oyster","Sea Glass/Pearl Room","Salt coast","#6ef7dc","Drag a crowd into your wake. A well-aimed Pearl line brings the next pull closer."],
  ["Olan","Lighthouse keeper","beard 34 sun","prsrb","Lamp wick/Fog bank/Short watch/First light","Sun Deck/Beacon Theatre","Salt coast","#f7bc6e","Sweep the fog with Lamp wick. Train the lighthouse beam on anything the light reveals."],
  ["Cilla","Reef sculptor","coral 326 coral","zxswt","Reef bloom/Coquina/Anemone/Living reef","Pink Lagoon/Coral Revue","Salt coast","#f76ebc","Shape the reef around their feet. Your first blast hits harder if the current has slowed them."],
  ["Corvin","Osprey courier","hawk 211 wing","sedvj","Fish hook/Salt wind/Slip dive/Catch of the day","Floatplane/Peregrine Club","Salt coast","#6eb0f7","Fly the short route over a wall. Hit a Pilot with Fish hook to cut time off the return trip."],
  ["Veya","Harbor ghost","veil 180 moon","ambjx","Keening/Sea mist/Drowned step/Last ferry","After Hours/Phantom Suite","Salt coast","#6ef7f7","Haunt the docks from behind a shield. Both your sweep and your last strike punish low health."],
  ["Joelle","Tide cartographer","cap 24 compass","strvz","Sounding/Chart table/Port tack/Beyond the shoal","Marina Map/Silk Atlas","Salt coast","#f7a56e","Measure the distance before firing. Pin a target, vault away, then let Sounding travel."],
  ["Nomi","Flying fish","fin 188 fin","pfslb","Fin blade/High spray/Glide path/Sea horizon","Wave Runner/Lagoon Lights","Salt coast","#6ee5f7","Skim over the water to slow a crowd. Thread Fin blade through them before they recover."],
  ["Balto","Island porter","bear 39 barrel","asmdo","Dockside shove/Full barrel/Cargo slide/All ashore","Pool Porter/Velvet Rope","Salt coast","#f7c76e","Put yourself between the enemy and your crew. Full barrel shares a heal while you hold the line."],
  ["Ione","Tidal astronomer","sweep 248 star","pwhsh","Moonrise/Tide table/Neap tide/Celestial sea","Astral Spa/Midnight Tide","Salt coast","#806ef7","Read the tide from the back row. Heal first, then line up a shot through several Pilots."],
  ["Fennel","Switch operator","ram 12 mallet","abbdj","Ballast/Signal box/Rail slide/Track change","Rail Excursion/Express Line","Alpine railway","#f7896e","The switch closes fast. Slide into the gap, swing while shielded and leap out of danger."],
  ["Maud","Summit shepherd","wool 202 bell","asplf","Shear/Shepherd’s call/Flock jump/White valley","Cloud Lodge/High Society","Alpine railway","#6ec5f7","Herd stragglers into a tight group. Land just ahead of them to cut off their escape."],
  ["Silvio","Brass conductor","cap 45 wheel","pervb","Hole punch/Red signal/Transfer/Through service","Grand Terminal/Royal Coach","Alpine railway","#f7d56e","Set the tempo with Red signal. Each Pilot you hit with Hole punch brings your next vault closer."],
  ["Yuki","Snow calligrapher","braid 211 scroll","pfswz","Fine brush/Snow ink/Silent script/Final stroke","Ice Bath/Frost Script","Alpine railway","#6eb0f7","Draw a slow stroke across the snow, then trace it again with Fine brush to pin Pilots in place."],
  ["Orin","Pine marten","marten 22 axe","pmblx","Bark chip/Hideaway/Needle drop/Pinefall","Trail Picnic/Amber Club","Alpine railway","#f7a06e","Leap from the pines to slow your quarry. Save both finishing strikes for wounded targets."],
  ["Tilda","Cable mechanic","braid 347 gear","awdjf","Wire snip/Tension/Hook turn/Runaway car","Zipline Crew/Skyroom","Alpine railway","#f76e8b","Chase a broken line at speed. Strike with Wire snip while your haste shield is on cooldown."],
  ["Bex","Cliff surveyor","goggle 50 prism","pspvb","Survey pin/Plumb line/Ridge walk/True bearing","Scenic Route/Geometric Cut","Alpine railway","#f7e06e","Sight along a cliff edge. Pull rivals together, then fire a single shot through the group."],
  ["Halden","Ice angler","beard 190 fish","stalt","Cold lure/Thin ice/Tackle box/Deep winter","Lake Pass/Lucky Catch","Alpine railway","#6ee0f7","Fish from the far bank. Catch a Pilot in Thin ice and let your line run as far as it can."],
  ["Edda","Bell ringer","hood 252 bell","pwmdf","Chapel note/Evening peal/Low chime/Great toll","Wake Up Call/Cathedral Gold","Alpine railway","#896ef7","Ring in a rescue. Use Evening peal, strike through the attackers and bring your next heal forward."],
  ["Juna","Mountain medic","hare 4 cross","swhwa","Red flare/Field kit/Rescue net/Head count","First Aid/Silver Cross","Alpine railway","#f7776e","Race the avalanche. Hold enemies in place while you close in for a quick group cleanse."],
  ["Russo","Cider maker","boar 27 mallet","awblo","Crabapple/Hard press/Barrel drop/Orchard crush","Apple Bar/Copper Still","Orchard","#f7ac6e","Build up pressure, then leap into a crowd just before your shield bursts."],
  ["Alba","Pear gardener","blossom 92 fruit","pspjj","Pear slice/Espalier/Windfall/Heavy bough","Pear Parasol/Orchard Gold","Orchard","#aef76e","Bend a line of enemies inward. Stagger your two landings to keep the group off balance."],
  ["Indra","Weather reader","waves 225 storm","pxswb","Rain needle/Drizzle/Thunderhead/Cloud break","Rain Spa/Storm Glass","Aerodrome","#6e90f7","Wait for the air to turn heavy. Rain needle deals extra damage to anyone caught in your slow."],
  ["Harlow","Honey broker","curls 46 honey","zrswb","Wax seal/Thick honey/Comb wall/Golden path","Honeycomb/Bee Grand","Orchard","#f7d76e","Mark a rival with Wax seal. Keep them in sight long enough to land the delayed snare."],
  ["Lark","Barnstormer","hawk 11 fan","ssdlj","Wing clip/Tail spin/Barrel roll/Loop the loop","Parasail/Red Baroness","Aerodrome","#f7876e","Clip the lead runner with a slowing shot, then come in low and leap again to stun."],
  ["Rin","Foxglove scout","fox 302 flower","ahdvt","Nectar bite/Sly cover/Trail jump/Purple season","Garden Swim/Orchid Act","Orchard","#f76ef3","Glide past a wall and strike a Pilot to recover health. Keep your short beam lined up."],
  ["Peaches","Apricot picker","wrap 26 fruit","pwsjz","Stone toss/Sticky juice/Branch hop/Basket drop","Fruit Stand/Apricot Royale","Orchard","#f7a96e","Scatter a slow field across the lane. Each Pilot pierced brings the next field closer."],
  ["Glen","Vine keeper","vine 131 leaf","sfsvb","Stem shot/Vine knot/Grapevine/Straight row","Terrace Green/Vintage Reserve","Orchard","#6ef787","Set the vines before you fire. A slowed Pilot struck by Stem shot takes root."],
  ["Odo","Badger farmer","badger 13 kettle","aemjo","Loam sweep/Warm broth/Root clump/Turn the soil","Weekend Brunch/Cellar Keeper","Orchard","#f78b6e","Tend the front row. Jump in to stun, heal your neighbours and sweep for a quicker escape."],
  ["Zinnia","Seed collector","bud 145 seed","phhsh","Seed puff/Seed bed/Bramble ring/Open garden","Garden Party/Bloom Room","Orchard","#6ef7a7","Plant a healing patch under the group. A line of enemy Pilots can refill your own health."],
  ["Jettie","Hangar foreman","goggle 25 wrench","abdvf","Torque/Work gloves/Quick repair/Full rotation","Runway Crew/Chrome Piston","Aerodrome","#f7a76e","Seal the hangar doors. Slide across the lane and deliver a shielded sweep before the breach."],
  ["Kara","Test pilot","helmet 196 wing","pwsjo","Airfoil/Jet wash/Touchdown/Pressure drop","Sky Pool/Air Show","Aerodrome","#6ed3f7","Test the brakes on a crowd. Land a stun, slow their retreat and pierce the line to slow them again sooner."],
  ["Kirra","Stained glass artist","crown 290 prism","ptpvb","Lead line/Rose window/Refraction/Spectrum","Prism Spa/Prismatic Star","Foundry","#e06ef7","Find a long angle through the glass. Pull targets onto one line and fire from a distance."],
  ["Tobin","Airship designer","sweep 34 wheel","zerlt","Brass wing/Mooring lines/Lift off/Propeller song","Air Yacht/Golden Airship","Aerodrome","#f7bc6e","Set a snare below the airship. Leap clear and land Brass wing to shorten the wait for another jump."],
  ["Kody","Alloy climber","horn 171 hook","pedvj","Steel thread/Tempered grip/Snap hook/Overhang","Diving Bell/Hard Emerald","Foundry","#6ef7e3","Climb straight over cover. Land an empowered attack and pierce a Pilot to recharge your vault."],
  ["Orla","Night glider","bat 269 moon","aebvx","Folded wing/Dark canopy/Bank turn/Final descent","Sunset Glide/Night Flight","Aerodrome","#b06ef7","Glide into striking distance, clip a group with Folded wing and save the beam for their retreat."],
  ["Basil","Lookout","cap 102 scope","ptrvz","Rangefinder/Flares/High ground/Drop zone","Observation Deck/Sky Lounge","Aerodrome","#97f76e","Watch the longest approach. Root a runner and vault backwards to open up a longer shot."],
  ["Cato","Copper spinner","curls 22 coil","ptrlb","Wound wire/Solder/Spring step/Draw plate","Copper Slide/Live Wire","Foundry","#f7a06e","Spin a line across the lane. Slowing enemies on landing buys time to line up the beam."],
  ["Garth","Balloon engineer","beard 18 balloon","pmmdo","Clinker/Hot air/Sandbag/Hard landing","Balloon Ride/Big Top","Aerodrome","#f7976e","Keep a crew together through a rough landing. Shield, heal and slide into anyone in pursuit."],
  ["Neve","Tailwind nurse","bun 174 wing","pehwa","Feather touch/Second wind/Still air/Easy landing","Cobalt Cruise/First Class","Aerodrome","#6ef7ea","Catch a falling ally with a quick cleanse. Shots through Pilots shorten the wait for your snare."],
  ["Dirk","Iron caster","golem 24 hammer","abblf","Rivet/Furnace door/Casting leap/Molten floor","Steam Room/Heavy Brass","Foundry","#f7a56e","Pour the first blow into your shield. Swing before it cools and leap into the next group."],
  ["Enid","Porcelain smith","mask 199 mask","zrpdo","Glaze/Slip cast/Kiln step/Crazing","White Clay/Ivory Mask","Foundry","#6eccf7","Mark the fault line with Glaze. Pull enemies together and slide into the fracture."],
  ["Bijou","Perfumer","blossom 315 vial","zerwb","Bergamot/Jasmine cloud/Heart note/Lasting scent","Rose Water/Scent of Silk","Night market","#f76ed5","Layer two snares like notes in a perfume. A blast under several Pilots restores time on Heart note."],
  ["Romi","Coal painter","wrap 12 ember","smrlz","Charcoal mark/Black dust/Cinder dance/Burning mural","Charcoal Mask/Black Opal","Foundry","#f7896e","Sketch a boundary with Black dust. Leap across the line and finish a wounded target with Charcoal mark."],
  ["Kian","Street acrobat","crest 169 staff","swdjf","Balance rod/Safety silk/Handspring/Split jump","Splash Show/Center Ring","Night market","#6ef7de","Carry the speed of your shield into a jump. A clean hit on a Pilot brings the next shield closer."],
  ["Dax","Chimney sweep","cap 215 brush","asbjx","Bristle fan/Soot cloud/Flue hop/Last ember","Clean Slate/Top Hat Act","Foundry","#6ea7f7","Drop into a cluster just before your shield bursts. Sweep the survivors and finish with Last ember."],
  ["Yara","Crystal grader","goggle 168 jewel","zmsvt","Stone chip/Fault detection/Close look/Facet storm","Aquamarine/Grand Appraisal","Foundry","#6ef7dc","Wait for a crack to appear. Slow the group and aim your delayed blast at the weakest rival."],
  ["Anki","Silk weaver","bun 169 spool","pxslb","Silken point/Brocade/Loom step/Long weave","Silk Coverup/Damask Night","Night market","#6ef7de","Catch a runner in silk before threading Silken point through them. Both your field and your landing slow."],
  ["Bora","Hearth giant","golem 16 ember","asmjo","Coal shovel/Banked heat/Coal scuttle/Roaring hearth","Hot Stones/Grand Hearth","Foundry","#f7926e","Keep the hearth behind you. Your shield heals nearby allies while you jump to block pursuit."],
  ["Meli","Enamel restorer","bob 216 vase","srhsa","Fine dust/Repair coat/Blue glaze/Good as new","Ceramic Pool/Delft Room","Foundry","#6ea5f7","Find the first crack in a retreat. Mark one Pilot and slow the rest while your allies recover."],
  ["Hoban","Tea importer","beard 101 kettle","aebdf","Tea brick/Clay pot/Cart push/Steeping time","Mint Ice/Private Blend","Night market","#99f76e","Bring the cargo through. Slide into a crowd, shield the impact and sweep to shorten the trip back."],
  ["Dara","Spice merchant","wrap 17 pepper","psslj","Peppercorn/Paprika haze/Wok toss/Flash fry","Chili Lime/Scarlet Chef","Night market","#f7956e","Spill spices across the lane. Space out three slows so a chase lasts as long as possible."],
  ["Mira","Comet finder","pony 345 comet","prsvt","Comet tail/Solar wind/Sling orbit/Returning light","Comet Slide/Star Chaser","Observatory","#f76e90","Spot a comet with Comet tail. Slow its path, vault for a better angle and follow with a stream of light."],
  ["Tao","Paper lantern maker","knot 7 lantern","phplt","Wick spark/Paper whirl/Lantern lift/Red river","Lantern Swim/Dragon Lights","Night market","#f77e6e","Draw a crowd into the lantern light. A shot through several Pilots restores health for each one."],
  ["Rigel","Satellite guide","helm 161 satellite","seblj","Orbital key/Gravity shell/Atmospheric skip/Reentry","High Orbit/Orbital Club","Observatory","#6ef7cc","Jump between orbits. Tag a Pilot after landing to cut the wait for your next leap."],
  ["Nessa","Alley cat","cat 269 fish","ambvt","Quick claw/Velvet coat/Roof skip/Nine lives","Pool Cat/Backstage Pass","Night market","#b06ef7","Keep a way out of the alley. Vault to strike once and catch a wounded rival with your sweep."],
  ["Koji","Firework dealer","spike 353 rocket","ssrvz","Flash paper/Spinning fuse/Match strike/Peony shell","Sparkler Night/Firecracker","Night market","#f76e7e","Light the slow fuse first. Root a Pilot and drop the last firework where they stand."],
  ["Blythe","Spectrum analyst","mask 196 prism","sfslt","Photon pin/Phase lock/Phase skip/Visible light","Pool Spectrum/Laser Lounge","Observatory","#6ed3f7","Split the spectrum across a group. Slow them on landing and catch the first Pilot with Photon pin."],
  ["Bram","Oyster cook","boar 206 pan","pwmjf","Hot pan/Shell broth/Oyster toss/Full house","Raw Bar/Supper Club","Night market","#6ebcf7","Crack a formation with a jump. Heal your crew and pierce the line to refresh your guard sooner."],
  ["Mara","Fruit vendor","braid 328 citrus","pehsh","Lime wedge/Citrus bowl/Sour patch/Market feast","Fresh Juice/Pink Grapefruit","Night market","#f76eb7","Set up a stall behind the front line. Slow the approach and shoot through the crowd to do it again."],
  ["Tycho","Planet mover","helmet 219 planet","abbjo","Minor planet/Stratosphere/Gravity well/Orbital fall","Planetarium/Blue Giant","Observatory","#6e9ef7","Put your shield into orbit, jump to the centre and swing before the shell breaks."],
  ["Ursa","Bear of the north","bear 236 star","aspdf","Polar paw/Great dipper/Star trail/Northern crown","Polar Plunge/North Star","Observatory","#6e77f7","Pull a pack into reach. Slide across its path and time your forward stun to cover a retreat."],
  ["Sonnet","Opera singer","plume 274 note","pxslt","Overtone/Low register/Soprano leap/Resonant hall","Pool Serenade/Grand Aria","Playhouse","#bc6ef7","Begin on a low note. Both your landing and your field set up a stronger opening shot."],
  ["Niles","Astrolabe keeper","crown 41 astrolabe","stpwb","Parallax/Alignment/Sidereal knot/Zenith","Sun Dial/Solar Ballroom","Observatory","#f7cc6e","Align the stars at a distance. Draw rivals into one spot, bind them and fire down the line."],
  ["Kit","Tightrope artist","cat 166 rope","psdvj","Tight wire/Soft shoes/Slingshot/No safety net","High Wire/Trapeze","Playhouse","#6ef7d7","Step off the wire with a slowing shot. Keep your long leap for the moment the crowd gathers."],
  ["Rhoda","Eclipse dancer","veil 266 moon","ahdjx","Shadow edge/Penumbra/Lunar leap/Totality","Crescent Beach/Moon Palace","Observatory","#a96ef7","Cross the lane under cover of your shield. Recover health up close and finish along a short line."],
  ["Nico","Juggler","curls 23 ball","swalz","Club toss/Three balls/Backflip/Grand catch","Beach Juggler/Royal Flush","Playhouse","#f7a26e","Keep a Pilot juggling between two delayed blasts. Hit them with Club toss to start the next act sooner."],
  ["Mae","Spotlight operator","bob 53 lantern","ptsvb","Follow spot/Footlights/Blackout/High beam","Sun Lamp/Golden Spotlight","Playhouse","#f7e76e","Set the spotlight on a distant runner. Slow the approach and vault backwards before firing."],
  ["Castor","Solar technician","goggle 37 sun","aemdf","Solar brush/Collector plate/Day turn/Solar flare","Sunblock/Casino Sol","Observatory","#f7c36e","Step into the glare for an ally. A sweep through several Pilots speeds up your next slide."],
  ["Elara","Aurora guide","waves 155 veil","pwhwa","Polar ribbon/Green curtain/Magnetic field/Aurora oval","Northern Spa/Green Mirage","Observatory","#6ef7be","Gather allies under the aurora. Heal early, pierce the enemy line and save the cleanse for roots."],
  ["Marlo","Stage carpenter","beard 34 hammer","awbjo","Stage hook/False wall/Trapdoor/Set change","Boardwalk/Stage Manager","Playhouse","#f7bc6e","Set the stage for a shield burst. Leap into a crowd and swing to prepare the next one."],
  ["Vera","Marionettist","mask 342 doll","zsprf","String cut/String pull/Trap knot/Curtain crash","Toy Cabana/Red Curtain","Playhouse","#f76e97","Move a group in two pulls. Slow them between beats and stun the line as it comes together."],
  ["Zoya","Mirage maker","horn 291 prism","serwz","False ray/Heat shimmer/Sand mirror/Twin suns","Shimmer Pool/Double Vision","Desert caravan","#e36ef7","Pin a Pilot in the mirage, lay a second trap ahead of them and call the sky down."],
  ["Vale","Shadow puppeteer","hood 231 fan","zmrwb","Silhouette/Screen test/Shadow fold/Lantern show","Shadow Lounge/Sleight of Hand","Playhouse","#6e82f7","Hold the shadow still with one of two snares. Save your blast for a wounded group."],
  ["Raff","Dune skipper","fox 34 fan","ahblj","Sand bite/Dust coat/Dune run/Drifting hill","Dune Buggy/Sand Fox","Desert caravan","#f7bc6e","Skim a dune and slow everyone on landing. Sweep through Pilots to recover health."],
  ["Sabine","Sword dancer","ponytail 7 ribbon","ambjf","Half turn/Ribbon guard/Heel turn/Red finale","Ribbon Dive/Velvet Dancer","Playhouse","#f77e6e","Meet a rush with a jump. Let your shield burst, then sweep the wounded front row."],
  ["Dune","Caravan guide","wrap 25 compass","pesvz","Guide stone/Slip sand/Shortcut/Caravan fall","Desert Tour/Red Route","Desert caravan","#f7a76e","Lead the caravan past danger. Vault away, slow the pursuit and fire back to shorten your next vault."],
  ["Selma","Star navigator","veil 226 star","stplb","Star bead/Constellation/Star vault/Path by night","Night Sail/Compass Rose","Desert caravan","#6e8ef7","Take a bearing on distant targets. Draw them into your line and let Star bead travel."],
  ["Wilbur","Prop master","ram 0 mask","armdo","Stage sweep/Spare set/Quick change/House lights","Costume Pool/The Host","Playhouse","#f76e6e","Raise a guard for the cast. Reveal the first rush and slide in to stop it."],
  ["Flor","Scenic painter","flower 138 brush","shhsh","Paint fleck/Fresh coat/Green wash/Painted garden","Cabana Prints/Emerald Stage","Playhouse","#6ef797","Paint a safe patch behind the fight. Heal your allies there and recover health with a direct hit."],
  ["Bjorn","Icebreaker","walrus 198 anchor","abbdf","Split floe/Steel hull/Cold front/Ice shelf","Cold Shower/Blue Steel","Harbor ice","#6ecef7","Cut a passage through the ice. Strike while shielded, then slide through the gap and stun."],
  ["Naima","Oasis keeper","veil 178 water","pwpdo","Spring line/Draw water/Rushing spring/Oasis flood","Oasis Host/Sapphire Well","Desert caravan","#6ef7f3","Defend the spring with a pull. Fire through grouped Pilots and the next tide comes sooner."],
  ["Fern","Fern diviner","vine 141 scroll","zspwb","Spore ring/Root curl/Fern cage/Unfurl","Fern Terrace/Jade Scroll","Deep forest","#6ef79e","Read the path in the ferns. Draw your targets into a slow patch, root them and fire."],
  ["Faris","Sundial maker","knot 44 sun","ptrsb","Minute blade/Stolen hour/Shade line/Day arc","Solar Deck/Golden Hour","Desert caravan","#f7d36e","Let the shadow stretch. Snare a target at the far end of the lane to make the most of Minute blade."],
  ["Fjord","Puffin pilot","puffin 17 fish","ssdjj","Fish spear/Diving coat/Beak dive/Fjord drop","Sea Safari/Tuxedo Club","Harbor ice","#f7956e","Dive once to interrupt a chase. Hold the second landing until the first stun wears off."],
  ["Yasmin","Scorpion tamer","scorpion 339 thorn","smdvt","Sting/Chitin guard/Tail flick/Poison dance","Palm Shade/Scorpion Queen","Desert caravan","#f76e9e","Keep just beyond reach with a haste shield. Vault in to strike when the target is wounded."],
  ["Mikko","Snowball artisan","cap 196 snow","strjz","Packed snow/Cold fingers/Drift hop/Giant snowball","Snow Cone/Crystal Dome","Harbor ice","#6ed3f7","Let the snowball gather speed. Root a Pilot at range and aim your final blast under their feet."],
  ["Dagny","Ice lens grinder","goggle 236 scope","pxsvb","Light needle/Frozen lens/Side slip/Burning ice","Ice Blue/Violet Lens","Harbor ice","#6e77f7","Focus through the ice. Slow a group before your piercing shot and vault to keep your distance."],
  ["Gunnar","Sled builder","beard 31 hammer","awmdo","Iron runner/Wool blanket/Sled rush/Pileup","Sled Slide/Champagne Run","Harbor ice","#f7b56e","Bring the rescue sled through. Heal your crew before a sweep to bring the next heal closer."],
  ["Anise","Incense tender","bob 169 incense","prhra","Sweet smoke/Sacred bowl/Smoke loop/Sandalwood","Ginger Spa/Perfume House","Desert caravan","#6ef7de","Draw enemies into a small circle and mark them. Stay close enough to cleanse allies quickly."],
  ["Otis","Old growth guardian","tree 124 log","asblo","Root strike/Bark coat/Lumber fall/Great oak","Timber Deck/Old Oak","Deep forest","#6ef777","Stand like an old oak. Slow an advance with a sweep and leap across the path of the next wave."],
  ["Inga","Seal guardian","seal 188 shell","ahpjo","Whisker slap/Whirlpool/Snow bank/Glacial roar","Seal Show/Sea Silk","Harbor ice","#6ee5f7","Bring the strays back to the herd. Draw enemies in and sweep through them to restore health."],
  ["Ada","Living dictionary","owl 198 book","peplt","Hyphen/Run on/Long pause/Epic verse","Book Club/Quill Society","Library","#6ecef7","Start with a pull. Each Pilot pierced by Hyphen trims time from your next jump."],
  ["Linn","Skating champion","braid 330 skate","zwsrb","Edge pick/Crystal trace/Spiral hold/Figure eight","Roller Rink/Silver Skate","Harbor ice","#f76eb3","Trace a slow curve on the ice. Pull a group back into the path of your beam."],
  ["Ash","Lynx climber","cat 196 claw","pwdvj","Catkin/Deep shade/Canopy chase/Wild pounce","Tree House/Blue Velvet","Deep forest","#6ed3f7","Scale a ledge under a haste shield. Strike, then fire through the group to prepare another shield."],
  ["Ivy","Moss tracker","hood 134 leaf","aeblx","Reed cut/Camouflage/Soft landing/Moss harvest","Leaf Canopy/Malachite","Deep forest","#6ef78e","Find a soft landing in the moss. Sweep to recover your leap sooner and chase down wounded targets."],
  ["Puck","Acorn courier","squirrel 23 nut","seavz","Acorn toss/Nut shell/Branch swing/Cache spill","Trail Mix/Chestnut Club","Deep forest","#f7a26e","Vault with an acorn in hand. Hit a Pilot after landing and the next delivery comes sooner."],
  ["Leif","Yew bowyer","antler 167 feather","ptrvt","Yew pin/Green snare/Bent wood/Needle rain","Shade Court/Forest King","Deep forest","#6ef7da","Stretch the yew to its limit. Snare a faraway runner and pierce everyone between you."],
  ["Hazel","Hollow tree innkeeper","mushroom 32 kettle","ahmjf","Broom sweep/Sweet cider/Hearth hop/Last orders","Guest House/Gold Leaf","Deep forest","#f7b76e","Meet trouble at the door. Your shield heals the guests and a sweep restores your own health."],
  ["Mallow","Morel tender","mushroom 279 mushroom","swhsh","Morel cap/Healing spores/Ring of moss/Mycelial tide","Mushroom Float/Lilac Club","Deep forest","#c76ef7","Grow a haven behind the group. Heal first, then strike a Pilot to shorten the wait for another patch."],
  ["Dorian","Index keeper","beard 224 book","aeblo","Endpaper/Hardcover/Book drop/Closed stacks","Reading Room/First Edition","Library","#6e92f7","Keep a finger on the right page. Leap, sweep through the crowd and use the shorter wait to reposition."],
  ["Elowen","Thorn knight","antler 84 thorn","pepvf","Thorn lance/Binding roots/Leapfrog/Forest gate","Pine Spa/Thorn Crown","Deep forest","#c0f76e","Catch a group in the thorns. Vault into reach and pierce the front row to recover your vault sooner."],
  ["Otto","Automaton scribe","clock 37 gear","ptsvt","Cog point/Slow hand/Coil step/Pendulum","Brass Key/Timepiece","Clockwork district","#f7c36e","Set the nib at the far end of the lane. Your ink hits harder after a long flight."],
  ["Keir","Atlas illustrator","cap 39 map","zmsrb","Landmark/Border ink/Scale bar/World line","Tour Guide/Golden Globe","Library","#f7c76e","Mark a slow route across the map. Pull enemies onto it and blast the most wounded group."],
  ["Penn","Quill thief","hawk 276 feather","smbvj","Ink dart/Oilskin/Margin leap/Blank page","Feather Hat/Inkwell","Library","#c06ef7","Slip over a wall, take one quick strike and save your quill for a wounded Pilot."],
  ["Eris","Errata hunter","mask 354 pen","asdjx","Red pen/Strike through/Proof leap/Final edit","Proof Reader/Signed Edition","Library","#f76e7b","Strike through the first mistake. Sweep to slow, jump to stun and finish the line with Final edit."],
  ["Dex","Paper engineer","sweep 180 kite","pwajz","Paper plane/Pop up/Unfold/Paper city","Paper Boat/Dealer’s Cut","Library","#6ef7f7","Fold the lane shut around a delayed stun. Jump in and pierce a crowd to refresh the trap sooner."],
  ["Wren","Archive scout","owl 21 feather","pfsvt","Flight feather/Quiet zone/Bookmark/Long chapter","Night Reader/Amber Quill","Library","#f79e6e","Slow a line of intruders. Flight feather pins slowed Pilots while you get clear of the shelves."],
  ["Ludo","Librarian","goggle 37 lantern","pemdo","Date stamp/Reading light/Shelf slide/Quiet please","Study Break/Gold Standard","Library","#f7c36e","Keep the reading room quiet. Slide to interrupt a rush, then pierce the line to get your slide back sooner."],
  ["Page","Story restorer","braid 292 book","pwhra","Opening line/Spine repair/Paper chain/Happy ending","Travel Journal/Story Hour","Library","#e56ef7","Draw the scattered pages together. A piercing shot after a heal helps you mend the crew again."],
  ["Koa","Canal builder","otter 170 mallet","awbjf","Mud paddle/Sluice gate/Pier dive/River wall","Water Polo/Reed Palace","River city","#6ef7e0","Meet the flood behind your shield. Jump into a group and sweep while the shield recharges."],
  ["Beryl","Book binder","bun 355 spool","pspdj","Binding pin/Book glue/Spine rush/Leather bound","Library Cart/Red Leather","Library","#f76e79","Pull the covers together. Slow the line with Binding pin and alternate a slide with a long leap."],
  ["Nerio","Reed flutist","fin 122 flute","sxswt","Short note/Low tide/Counterpoint/Reed choir","Flute Deck/Venetian Waltz","River city","#6ef772","Play the slow passage first. Short note strikes harder while the note lingers."],
  ["Sable","Music box engineer","bob 324 note","serlz","Chime pin/Pinned drum/Key change/Music hall","Winding Key/Mechanical Waltz","Clockwork district","#f76ec0","Set a snare, leap away and tag a Pilot to wind your jump back up. Save the last blast for the snare."],
  ["Vico","Locksmith","rat 210 key","aedvj","Lock pick/Bolt slide/Key turn/Vault door","Cabana Key/Vault Runner","Clockwork district","#6eb2f7","Find the gap in the lock. Vault under a haste shield and sweep the crowd for a faster way out."],
  ["Voss","Clocktower climber","goggle 25 hook","swbjx","Grapple hook/Belay/Wall spring/Hour hand","Rope Course/High Roller","Clockwork district","#f7a76e","Drop from the clocktower behind a shield. A direct hit on a Pilot brings your next shield closer."],
  ["Polly","Toy maker","twin 329 doll","ssalz","Jack spring/Winding box/Roll back/Giant toy","Rubber Duck/Penny Arcade","Clockwork district","#f76eb5","Set a toy trap under a slowed group. Keep them there long enough for the second blast."],
  ["Calder","Telescope maker","helmet 192 scope","prsvb","Narrow lens/Eye relief/Back focus/Focal point","Pool Optics/Blue Ray","Clockwork district","#6edcf7","Find the longest sight line. Reveal hidden movement with Narrow lens and vault to adjust your aim."],
  ["Ugo","Train clock keeper","clock 37 bell","aemdj","Second bell/Dinner bell/Turnstile/Last train","Breakfast Bell/Midnight Train","Clockwork district","#f7c36e","Keep the train on time. Slide into a rush and sweep through several Pilots to get moving again sooner."],
  ["Mimi","Pocket watch spirit","mouse 281 clock","phhwa","Tiny tick/Time loan/Minute loop/Found time","Tea Time/Midnight Hour","Clockwork district","#cc6ef7","Turn back a bad moment with a quick cleanse. Pierce a crowd to recover your own health."],
  ["Mace","Iron chef","chef 9 pan","asbdo","Pan flip/Lid guard/Hot slide/Kitchen rush","Grill Master/Fire Grill","Kitchen quarter","#f7826e","Hold the line at the kitchen door. Slow the crowd with a sweep and let your shield burst in the middle."],
  ["Mila","Watchmaker","knot 157 clock","zspro","Tick mark/Reverse time/Setback/Quarter hour","Pool Timer/Tourbillon","Clockwork district","#6ef7c3","Set two pulls a beat apart. Slow rivals between them and stun everyone gathered around you."],
  ["Chai","Tea astrologer","braid 18 cup","srswz","Tea leaf/Tea stain/Tea ring/Cup reading","Boba Bar/Spiced Chai","Kitchen quarter","#f7976e","Read the leaves beneath a retreating rival. Mark them, snare them and aim the last blast ahead."],
  ["Lua","Watercolorist","braid 206 brush","zrrlb","Blue blot/Wet edge/Brush glide/Wash away","Azure Cabana/Water Portrait","River city","#6ebcf7","Trace a bright mark across the water. Hold a group still and send a beam through the colour."],
  ["Pike","Heron ranger","bird 190 feather","pedlj","Spear bill/Wing shield/Long stride/Shallows strike","Poolside Bird/Heron Tower","River city","#6ee0f7","Leap low over the reeds. Fire through several Pilots to shorten the wait for another landing."],
  ["Tora","Koi keeper","koi 18 fish","aebvt","Fan tail/Scale coat/Flash turn/Golden school","Koi Pond/Golden Fish","River city","#f7976e","Glide across a wall before your shield bursts. Strike close and sweep to recover your vault sooner."],
  ["Amos","River mail carrier","cap 43 letter","swpvz","Postage/Return mail/Courier step/Air delivery","Hotel Post/Sealed Bid","River city","#f7d06e","Gather a crowd at the river crossing. A direct hit on a Pilot brings your next pull closer."],
  ["Vida","Glassblower","waves 174 vase","strjb","Glass bead/Hot glass/Bubble hop/Clear line","Glass Pool/Crystal Vase","River city","#6ef7ea","Leave a long stretch of air between you and the target. Fire at range and jump to finish the chase."],
  ["Umber","Bridge troll","golem 122 stone","psmjo","River rock/Toll booth/Stone hop/Bridge fall","Stone Bath/Marble Hall","River city","#6ef772","Hold the bridge for allies behind you. Slow a rush, leap to interrupt and share a heal."],
  ["Nila","Lotus priestess","lotus 325 flower","pwhlh","Lotus seed/Sacred bloom/Slow current/River hymn","Lotus Spa/Silk Lily","River city","#f76ebe","Set a healing pool before you jump. Fire through the slowed crowd to prepare another pool."],
  ["Flint","Basalt breaker","golem 12 stone","ambdf","Basalt fist/Black mantle/Lava slide/Fault line","Lava Rock/Black Diamond","Volcanic isles","#f7896e","Slide across the fault line. Save your heavy sweep until the front rank is wounded."],
  ["Marta","Lock keeper","bun 235 key","pmpdo","Gate pin/Canal pull/Lock step/Full reservoir","Locks Tour/Canal Queen","River city","#6e79f7","Open the lock to draw a group inward. Slide into their path and pierce the wounded line."],
  ["Saffron","Ember witch","witch 37 flame","psrlt","Spark trail/Coal circle/Smoke jump/Flame tongue","Golden Sunscreen/Fire Act","Volcanic isles","#f7c36e","Light a trail with your slowing shot. Leap past a rooted group and channel back across them."],
  ["Noor","Sugar sculptor","crown 339 candy","pfssb","Candy spear/Hard crack/Caramel/Glass sugar","Candy Stripe/Rose Sugar","Kitchen quarter","#f76e9e","Spin a web of sugar with either slow. A piercing shot binds every slowed Pilot in its path."],
  ["Clove","Spice grinder","rat 32 pestle","aebvj","Clove cut/Cinnamon/Quick grind/Star anise","Spice Rack/Cinnamon Suit","Kitchen quarter","#f7b76e","Crack the line with a leap. Sweep nearby Pilots to vault again sooner, then land an empowered hit."],
  ["Zest","Citrus runner","fin 48 citrus","pmdlx","Lemon peel/Zing/Lime spring/Bitter finish","Lemonade/Highball","Kitchen quarter","#f7dc6e","Race between targets under a haste shield. Both your piercing shot and your last beam reward a late hit."],
  ["Pippa","Popcorn seller","twin 15 jar","sealz","Kernel pop/Hot butter/Pop hop/Corn shower","Snack Bar/Box Office","Kitchen quarter","#f7906e","Set two bursts to pop in sequence. Slow a group on landing and strike a Pilot to jump again sooner."],
  ["Benoit","Pastry chef","chef 190 cake","strvt","Sugar shard/Frosting/Quick fold/Croquembouche","Cake Cart/Palace Pastry","Kitchen quarter","#6ee0f7","Give the first shot room to rise. Root a target, vault back and fire from the edge of the lane."],
  ["Wes","Breakfast cook","bear 24 pan","awmjf","Skillet/First meal/Stack jump/Breakfast rush","Pool Brunch/All Night Diner","Kitchen quarter","#f7a56e","Serve a heal before you jump. Sweep through Pilots to make the next one ready sooner."],
  ["Berry","Sorbet maker","curls 322 fruit","swhsa","Berry burst/Cold scoop/Sorbet spill/Double scoop","Sorbet Cart/Frozen Rose","Kitchen quarter","#f76ec5","Chill the approach, then place a heal on the retreat. A direct hit brings the next heal closer."],
  ["Osric","Hanging gardener","tree 156 vine","ahbjf","Liana/Leaf armor/Canopy vault/Jungle crush","Roof Garden/Verdant Gate","Sky garden","#6ef7c0","Drop into a crowd from the hanging gardens. Each Pilot within your sweep restores health."],
  ["Olive","Orchard baker","bun 62 bread","pepjo","Flour wave/Dough pull/Butter leap/Oven door","Bakery Tray/Golden Crust","Kitchen quarter","#f3f76e","Gather the whole batch with a pull. Jump to stun and fire through them to shorten your next jump."],
  ["Wisteria","Flower oracle","flower 274 petal","zssrb","Petal drift/Purple haze/Garland/Flowering path","Lavender Spa/Violet Garden","Sky garden","#bc6ef7","Draw enemies back into a bed of flowers. Chain the two slows before firing the beam."],
  ["Vulcan","Ash poet","sweep 255 smoke","zeswb","Ash mark/Ember net/Smolder/Cinder verse","Ash Grey/Smoke Screen","Volcanic isles","#906ef7","Write a slow line in ash. Bind the group, then land Ash mark to bring back your snare sooner."],
  ["Kiko","Hummingbird","bird 172 wing","swdlj","Needle beak/Wing beat/Short flight/Nectar dive","Hummingbird/Green Streak","Sky garden","#6ef7e5","Dart across cover and slow the landing. A clean shot buys time on your next haste shield."],
  ["Nell","Praying mantis","mantis 114 claw","ambvx","Scissor cut/Leaf disguise/Side lunge/Green flash","Leaf Slide/Green Glove","Sky garden","#7bf76e","Wait just beyond reach. Vault from cover and sweep a wounded group before sending a beam through it."],
  ["Pepin","Smoke signaler","goggle 43 flare","pralz","Hot flare/Smoke bomb/Fuse hop/Ash cloud","Signal Flags/Gold Spark","Volcanic isles","#f7d06e","Mark a Pilot with smoke. Place the delayed stun along their escape route and leap to slow them."],
  ["Soren","Obsidian carver","mask 265 shard","ptslb","Black glass/Sharp dust/Wall skim/Obsidian line","Black Sand/Onyx Room","Volcanic isles","#a76ef7","Sight along the edge of the stone. Fire from afar, then land a slowing jump across their path."],
  ["Linus","Cloud farmer","wool 208 water","phmdo","Raindrop/Cloud cover/Low rush/Thunder roll","Rain Shower/Cloud Nine","Sky garden","#6eb7f7","Keep the cloud bank between your allies and the chase. Pierce enemy Pilots to recover health."],
  ["Cleo","Moth lantern","moth 297 lantern","pehsa","Moon dust/Lantern glow/Velvet dust/Lantern field","Moon Bath/Luna Moth","Sky garden","#f06ef7","Guide allies back into your light. Slow a pursuit, then fire through Pilots for a quicker second slow."],
  ["Hugo","Relic hunter","hat 26 relic","abbdx","Clay hammer/Bronze shield/Dig site/Ruins fall","Museum Tour/Gold Relic","Museum","#f7a96e","Carry a shield into the ruins. Swing while it holds and use your last strike on wounded targets."],
  ["Bina","Beetle rider","beetle 213 shell","pwplj","Horn charge/Chitin net/Wing jump/Great beetle","Beetle Float/Blue Scarab","Sky garden","#6eacf7","Pull the group into a tight curve. Pierce several Pilots to draw them together again sooner."],
  ["Nori","Fossil reader","bun 170 fossil","zwrwb","Shell imprint/Stone circle/Buried vines/Ancient sea","Tide Exhibit/Fossil Gold","Museum","#6ef7e0","Uncover a trail with two snares. Land Shell imprint on a trapped group to prepare Stone circle sooner."],
  ["Raul","Wind chime keeper","knot 184 bell","pervt","Wind bead/Wire cage/Air step/Ten chimes","Wind Bells/Jade Chimes","Sky garden","#6eeef7","Catch a runner in a snare and vault away. A shot through Pilots gives you a quicker return."],
  ["Rumi","Artifact thief","hood 275 jewel","aedlx","Hidden blade/Decoy cloak/Window vault/Stolen jewel","Rooftop Dip/The Heist","Museum","#be6ef7","Leave a slow trail after a leap. Sweep across your pursuers and finish the wounded with a beam."],
  ["Giza","Tomb runner","cat 37 scarab","smbjj","Cobra tooth/Gold wrap/Sand vault/Sealed chamber","Sphinx Terrace/Cat’s Eye","Museum","#f7c36e","Bound over the first ledge and stun on landing. Hold the longer jump for anyone who gets away."],
  ["Pollen","Bee scout","bee 44 honey","ptrjz","Pollen dart/Honey trap/Wing flick/Hive drop","Honey Spa/Queen Bee","Sky garden","#f7d36e","Follow a distant target. Pin them in a circle, shoot from afar and use the landing to keep them there."],
  ["Yves","Dragonfly","fin 197 wing","sxsvt","Wing needle/Still pond/Bank left/Skimmer","Lagoon Cruise/Turquoise Wings","Sky garden","#6ed0f7","Hover outside the skirmish. Slow a target before your shot and vault away from the counterattack."],
  ["Petra","Gallery guard","helm 29 key","pemdj","Brass key/Safety cord/Blockade/Night watch","Guest Security/Private Gallery","Museum","#f7b06e","Guard the gallery with two landings. Slide to stop a rush and pierce the line to recover the slide sooner."],
  ["Dove","Textile restorer","dove 218 spool","shhwh","Cotton thread/Silver lining/Knotted silk/Tapestry","Cotton Robe/White Satin","Museum","#6ea0f7","Stitch a snare across the path. Heal nearby allies and recover your own health with a direct hit."],
  ["Ronan","Starboard chief","walrus 190 anchor","awbdf","Anchor bite/Ship bell/Deck rush/Heavy swell","Sail Club/Admiral","Open sea","#6ee0f7","Secure the deck behind a shield. Sweep the boarding party and get the next shield back sooner."],
  ["Anka","Marble sentinel","statue 44 column","aspjo","Marble palm/Column pull/Heavy step/Pantheon","Pool Statue/Marble Crown","Museum","#f7d36e","Pull a group off the stairs and jump into its centre. Time your next stun as the first one ends."],
  ["Marlis","Siren composer","waves 197 note","sfrst","Siren note/Sea rope/Tide pool/Siren song","Pool Choir/Blue Cabaret","Open sea","#6ed0f7","Strike a low chord to slow a group. Your next shot roots a slowed Pilot for the refrain."],
  ["Felix","Frame maker","curls 39 frame","prslz","Gold corner/Frame drag/Canvas roll/Gallery wall","Picture Pool/Gold Frame","Museum","#f7c76e","Mark the edge of the frame. Leap across the group to slow them before the final blast falls."],
  ["Zeph","Sail cutter","hawk 165 wing","pmdvj","Wind slash/Sail cloth/Rig leap/Deck landing","Sail Race/Teal Tails","Open sea","#6ef7d5","Catch a gust with your haste shield. Vault to strike, then pierce a line of wounded targets."],
  ["Ari","Squid scout","squid 284 ink","asblt","Tentacle/Ink shell/Jet jump/Ink stream","Bubble Dive/Purple Ink","Open sea","#d36ef7","Sweep a slow arc across the deck. Leap to spread the slow and channel a short beam at close range."],
  ["Bindi","Coin curator","braid 45 coin","stpvz","Copper coin/Loose change/Quick count/Coin shower","Pool Tokens/Jackpot","Museum","#f7d56e","Gather scattered targets with a pull. Back away for a longer shot and aim the last blast at their feet."],
  ["Lawson","Lens archivist","cap 169 scope","pxsvt","Focal shot/Lens flare/Negative/Long exposure","Tour Photos/Flash Bulb","Museum","#6ef7de","Focus the lens on slowed targets. Pierce their formation and vault to a clear angle for the beam."],
  ["Shelby","Hermit crab","crab 19 shell","asmjf","Pincer sweep/Spare shell/Sand hop/Shell shock","Beach Walk/Red Claw","Open sea","#f7996e","Carry shelter into the fight. Heal the crew before you jump and face the next wave with a stun."],
  ["Thalia","Coral gardener","coral 328 seed","pwhsa","Polyp seed/Coral nursery/Reef trap/Coral sea","Coral Pool/Sea Jewel","Open sea","#f76eb7","Grow a healing reef beneath the team. Each Pilot pierced brings the next patch closer."]
 ];
 const tuning={
 "della": {
  "reach": 8,
  "attack": 2
 },
 "inga": {
  "hp": 13,
  "attack": 2
 },
 "bjorn": {
  "hp": 11,
  "reach": 6
 },
 "koa": {
  "reach": -5
 },
 "enid": {
  "hp": -13,
  "attack": -1
 },
 "mila": {
  "hp": -13,
  "attack": -1
 },
 "marlis": {
  "hp": 12
 },
 "chai": {
  "attack": 1,
  "reach": 5
 },
 "niles": {
  "hp": 17,
  "reach": 8,
  "attack": 2,
  "speed": 1
 },
 "tao": {
  "reach": -7,
  "attack": -1
 },
 "vale": {
  "hp": -9
 },
 "rin": {
  "attack": 3,
  "hp": 11,
  "reach": 9
 },
 "corvin": {
  "hp": 16,
  "rate": 0.008
 },
 "orin": {
  "attack": -2
 },
 "clove": {
  "attack": -1,
  "hp": -9
 },
 "kody": {
  "hp": -10,
  "attack": -1
 },
 "glen": {
  "reach": 6,
  "attack": 2
 },
 "koji": {
  "attack": 2
 },
 "pepin": {
  "reach": -5,
  "attack": -1
 },
 "wren": {
  "reach": -6
 },
 "bindi": {
  "reach": -6,
  "hp": -8
 },
 "petra": {
  "hp": 13,
  "attack": 2
 },
 "balto": {
  "hp": 14
 },
 "wes": {
  "reach": 6
 },
 "mara": {
  "hp": -8,
  "attack": -1
 },
 "berry": {
  "attack": -1
 },
 "nerio": {
  "reach": 10,
  "attack": 2
 },
 "romi": {
  "hp": 28,
  "attack": 4,
  "reach": 11,
  "rate": 0.021
 },
 "yves": {
  "rate": 0.016,
  "reach": 6,
  "attack": 3
 },
 "sable": {
  "reach": 9,
  "attack": 2,
  "hp": 10
 },
 "ash": {
  "reach": -8,
  "speed": -2,
  "rate": -0.013
 },
 "pike": {
  "hp": -17,
  "attack": -2,
  "speed": -1
 },
 "zest": {
  "hp": -9,
  "attack": -1,
  "rate": -0.011
 },
 "thalia": {
  "reach": -6,
  "attack": -1,
  "hp": -9
 }
};
 for(const [idx,[name,title,design,kit,moves,outfits,district,light,tip]] of cast.entries()){
   const id=name.toLowerCase(),col=idx%10,row=Math.floor(idx/10);
   const base=m[["arlo","nera","lyra","elio","kest","zuri","coda","wynn","paz","tess"][col]];
   const {slot,family}=base,style=["bruiser","guard","mage","mage","diver","diver","marks","marks","guard","support"][col];
   const [head,hue,prop]=design.split(" "),[pool,city]=outfits.split("/");
   const [q,mod,wk,ek,rk]=kit,[Q,W,E,R]=moves.split("/");
   const mage=slot==="mid",bot=slot==="carry",roam=slot==="jungle",aid=col===9,bulwark=col===8;
   const long=mage||bot||aid,physical=col===0||bot||roam,hit=physical?d:u;
   const short=q==="a",single=q==="s",ground=q==="z";
   const stride=(row*7+col*2)%9-4,focus=(row*3+col)%7-3,pace=(row*8+2*col)%5-2;
   const b=base.base, reach=3*stride, tough=focus*6-2*reach;
   const tune=tuning[id]||{};
   const stats=[base.radius,b.hp+tough+(tune.hp||0),b.mana+pace*7,b.attack+pace+(tune.attack||0),b.armour-focus,b.resist+focus,
     +(b.attackSpeed-pace*.013+(tune.rate||0)).toFixed(3),b.range+reach+(tune.reach||0),b.speed-pace+(tune.speed||0)];
   // Single-hit mages give up lane pressure to stop a bolt on the first unit.
   // Piercing shots in the Gardens can hit an entire camp from safety.
   const crossfire=mage&&single, trail=roam&&q==="p";
   const boost=crossfire?21:single?16:short?7:ground?9:trail?-6:0;
   const span=short?0:(long?823:trail?628:roam?669:525)+stride*16-(ground?90:0);
   const qD=hit((aid||bulwark?65:roam?81:77)+boost+focus, (aid||bulwark?31:36)+(crossfire?9:single?6:trail?-3:0),physical?(single?.97:trail?.78:.85):(single?.62:.53));
   const [bonus,hint]={
     s:[slow(.32,1.65),"Slow targets by 32% for 1.65s."],
     r:[{reveal:3,...slow(.2,1.2)},"Reveal Pilots for 3s and slow targets by 20% for 1.2s."],
     e:[{refund:"E",seconds:2},"Each Pilot hit takes 2s off "+E+"."],
     w:[{refund:"W",seconds:2.5},"Each Pilot hit takes 2.5s off "+W+"."],
     x:[{slowBonus:.29},"Deal 29% more damage to slowed targets."],
     b:[{guardBonus:.32},"Deal 32% more damage while shielded."],
     m:[{missing:.35},"Deal up to 35% more damage as targets lose health."],
     f:[{freeze:.72},"Root slowed Pilots for 0.72s."],
     t:[{travel:.32},"Gain up to 32% damage over 800 units."],
     h:[{siphon:true},"Restore 17 health plus 2 per level for each Pilot hit."]
   }[mod];
   const first=short?circle(120+stride*4,153+focus*4,qD):ground?zone(span,128+4*pace,.32+.02*pace,qD):bolt(span,65+focus*3,(single?1580:1490)+45*focus,qD,!single);
   // A stopped bolt needs some wave clear in the Crossing. Splash never
   // applies the special hit perk, and cannot affect Pilots or structures.
   if(single&&(mage||bot))first.splash=mage?.73:.26;
   const quick=c("Q",Q,39+focus,+( (roam?5.2:bulwark?6.6:5.9)+focus*.15).toFixed(2),.2+.02*focus,.17,
     ({a:"Sweep the ground ahead. ",s:"Strike the first enemy. ",p:"Pierce a line of enemies. ",z:"Detonate a circle after a delay. "})[q]+hint+(first.splash?" Nearby minions take "+Math.round(100*first.splash)+"% damage.":""),{...first,...bonus});
   const ward=wk==="m",snap="bdm".includes(wk);
   const field=zone(long?703+12*stride:501,147+focus*4,wk==="a"?.57:wk==="s"?.33:.46,
       aid?u(107+2*focus,40,.5):u(bot?60:68,32,.46),
       {p:{draw:.36,...slow(.28,1.7)},s:slow(.38,2.1),a:{stun:.56},r:{root:1.04},h:{heal:true,linger:.65}}[wk]);
   const block=shield(ward?58:72,ward?25:30,ward?.06:roam?.045:.07,2.4,
     {b:{burst:{radius:173+focus*4,damage:u(54,26,.27)}},d:{haste:.3},m:{mend:l(73,27),reach:255}}[wk]);
   const middle=c("W",W,ward||aid?65:roam?47:55,(ward?13.5:snap?12:11.5)+focus*.2,snap?0:.24,snap?0:.18,
     {b:"Shield for 2.4s. Burst outwards when the shield ends.",d:"Raise a shield for 2.4s and move 30% faster while protected.",
      m:"Shield for 2.4s and heal allies close by. You receive 80% of the heal.",p:"Draw enemies towards the centre and slow them by 28% for 1.7s.",
      s:"Slow enemies in a circle by 38% for 2.1s.",a:"Stun enemies in a circle for 0.56s after a delay.",
      r:"Root Pilots in a circle for 1.04s after a delay.",h:"Heal friendly Pilots in a circle. You receive 80% of the heal."}[wk],snap?block:field,snap?instant:{});
   const leap="jldv".includes(ek),flat=ek==="d",empower=ek==="v",landing=ek==="l";
   const meters=(roam?371:long?275:324)+stride*8;
   const jump=vault(meters,(empower?.26:.34)+pace*.018,flat?4:empower?16:25+focus*2,flat?0:Math.floor(meters*.35),
     hit(roam?62:54,27,physical?.56:.43),empower?0:(landing?148:120)+3*focus,landing?0:flat?.58:.43);
   const shift=c("E",E,roam?45:leap?49:58,(roam?10.8:long?13:11.8)+stride*.25,leap?0:.24,leap?0:.18,
      {j:"Jump a wall and stun nearby enemies for 0.43s on landing.",l:"Leap over terrain and slow nearby enemies by 37% for 2s.",
       d:"Slide forward and stun enemies at your destination for 0.58s.",v:"Vault over a ledge. Your next attack within 4s hits harder.",
       r:"Pull enemies halfway to the centre of a delayed blast.",w:"Root Pilots in a circle for 1s after a delay.",s:"Slow enemies in a circle by 35% for 2s."}[ek],
       leap?(landing?{...jump,...slow(.37,2)}:jump):zone(670+stride*15,146+pace*6,.44,u(62,30,.44),{w:{root:1},s:slow(.35,2),r:{draw:.5}}[ek]));
   const nova=bulwark?178:roam?225:223,ult=hit(nova+4*focus,bulwark?106:130,physical?1.09:.86);
   const line=hit((long?251:223)+4*focus, long?144:125,physical?1.16:.96);
   const final={
     j:[0,0,"Leap into a group and stun for 0.88s.",vault(482+stride*9,.41,42,184,ult,184,.88),{}],
     o:[.55,.28,"Brace, then stun enemies within reach for 1.15s.",circle(0,249+stride*5,ult,1.15),brace],
     f:[.54,.3,"Brace and stun enemies in front of you for 0.94s.",circle(145,220+stride*4,ult,.94),brace],
     b:[long?.7:.4,0,"Fire a single powerful shot through a line of enemies.",beam((bot?1560:1075)+25*stride,152+7*focus,.25,1,line),lock],
     t:[long?.48:.31,0,"Channel "+(4+pace)+" pulses through a wide path.",beam((bot?1360:mage?1060:460)+stride*16,185+4*focus,.66+pace*.08,4+pace,line),lock],
     z:[.42,.22,"Drop a delayed blast and stun enemies for 0.74s.",zone(894+stride*18,226+focus*6,.59,line,{stun:.74}),lock],
     x:[.33,0,"Pierce a short line. Deal up to 43% more damage as enemies lose health.",{...beam(547+stride*13,153,.28,1,ult),missing:.43},lock],
     h:[.62,.3,"Heal nearby allies and cleanse roots and slows.",{...circle(0,469+stride*8,u(209,110,.73)),heal:true},lock],
     a:[.32,.25,"Quickly cleanse roots and slows and heal allies in a tight circle.",{...circle(0,354+stride*7,u(240,120,.77)),heal:true},lock]
   }[rk];
   const finisher=c("R",R,aid?108:roam?85:97,(aid?96:roam?72:82)+2*focus,...final);
   add(id,slot,family,light,title,tip,stats,[quick,middle,shift,finisher]);
   m[id].atlas={idx,head,hue:+hue,prop,pool,city,district,style,kit};
 }


}


// Role tuning after side-swapped, full team games. Sola and Vesk had the
// lowest sustain and reach in their lanes. Keep both in the short-range band.
{
 Object.assign(m.vesk.base,{hp:662,range:109,mana:351,manaRegen:1.72,attackSpeed:.64});
 Object.assign(m.orro.base,{hp:651,attackSpeed:.65});
 Object.assign(m.sola.base,{hp:582,range:184,hpRegen:1.65,manaRegen:2.05,attackSpeed:.697});
 Object.assign(m.sola.growth,{hp:90});
 Object.assign(m.kiri.base,{hp:595,range:128});
 Object.assign(m.rook.base,{range:328,attackSpeed:.727});
 Object.assign(m.pip.base,{range:319});
 Object.assign(m.ossa.base,{speed:147,range:119});
 Object.assign(m.luma.base,{hp:541,armour:26});
}

function T(t,n,r,i){let a=e(n),o={tide:[],ember:[]},s={},c=w[t],l=r===`bottom`?i??(c===`support`?`support`:`carry`):r??c;for(let e of S){let n=Object.keys(w).filter(t=>w[t]===e);// Draw two different Pilots for each position, including off-role picks.
    const ally=n.splice(e===c?n.indexOf(t):a.int(n.length),1)[0];
    n=[ally,n[a.int(n.length)]];
    let r=e===c?l:e===l?c:e;s[n[0]]={team:`tide`,slot:r},s[n[1]]={team:`ember`,slot:e},n[0]===t?o.tide.unshift(t):o.tide.push(n[0]),o.ember.push(n[1])}return{lineups:o,slots:s}}export{x as a,a as c,t as d,n as f,b as i,r as l,w as n,m as o,C as r,h as s,T as t,i as u};