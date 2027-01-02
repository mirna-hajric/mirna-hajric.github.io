{
const $=q=>document.querySelector(q),P=PIXEL,W=WORLD.S,esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
// ---------- icons ----------
const ic=(rows,f)=>`<svg viewBox="0 0 ${rows[0].length} ${rows.length}" shape-rendering="crispEdges" aria-hidden="true">${rows.map((r,y)=>[...r].map((k,x)=>k==='.'?'':`<rect x="${x}" y="${y}" width="1" height="1" fill="${f[k]}"/>`).join('')).join('')}</svg>`;
const D='#2a1813',C='#d3b88e';
const IC={seed:ic(['...oo..','..oaao.','.oabao.','oabaao.','oaaaao.','.oaao..','..oo...'],{o:'#8f5c37',a:'#f0b45a',b:'#fff0c0'}),
 book:ic(['...........','.oooo.oooo.','owwwwowwwwo','owggwowrrwo','owwwwowwwwo','owggwowrrwo','owwwwowwwwo','occccoccco.'.replace('.','o'),'.oooo.oooo.'],{o:D,w:'#fffaf0',g:'#6f8a3a',r:'#a84a28',c:C}),
 bag:ic(['...oooo....','..o....o...','.oooooooo..','.orrrrrro..','.orryyrro..','.orryyrro..','.orrrrrro..','.oRRRRRRo..','.oooooooo..'].map(s=>s.slice(0,10)+'.'),{o:D,r:'#cf9434',R:'#a86c24',y:'#6f8a3a'}),
 shirt:ic(['..ooo.ooo..','.ottooottoo'.slice(0,10)+'.','ottttttttto','ootttttttoo','.o.tttttt.o'.replace(/\./g,'t').replace(/^t/,'.').replace(/t$/,'.'),'..ottttto..','..ottttto..','..oTTTTTo..','..ooooooo..'],{o:D,t:'#47706a',T:'#2c4843'}),
 hand:ic(['....ooo....','...oggGo...','..oggogGo..','..oogoGoo..','....ogo....','..ooooooo..','..orrrrRo..','...orrRo...','...ooooo...'],{o:D,g:'#8fb04a',G:'#5f8a3e',r:'#b5603a',R:'#7f3519'}),
 x:ic(['##...##','###.###','.#####.','..###..','.#####.','###.###','##...##'],{'#':D}),xl:ic(['##...##','###.###','.#####.','..###..','.#####.','###.###','##...##'],{'#':C}),
 pause:ic(['##.##','##.##','##.##','##.##','##.##'],{'#':C}),play:ic(['##...','####.','#####','####.','##...'],{'#':C}),
 day:ic(['...#...','.#...#.','..###..','#.###.#','..###..','.#...#.','...#...'],{'#':'#f0b45a'}),dusk:ic(['...#...','.#...#.','..###..','#.###.#','#######','.......','.#####.'],{'#':'#e08a4a'}),night:ic(['..###..','.##....','##.....','##.....','##....#','.######','..####.'],{'#':'#f6e8cc'}),
 packet:ic(['ooooooooo','owwwwwwwo','ooooooooo','orrrrrrro','orrrgrrro','orrgggrro','orrrgrrro','orrrrrrro','oRRRRRRRo','ooooooooo'],{o:D,w:'#f6e8cc',r:'#cf9434',R:'#a86c24',g:'#4d642c'}),more:ic(['#######','.#####.','..###..','...#...'],{'#':D}),less:ic(['...#...','..###..','.#####.','#######'],{'#':D}),
 down:ic(['#######','.#####.','..###..','...#...'],{'#':'#f0b45a'}),up:ic(['...#...','..###..','.#####.','#######'],{'#':'#f0b45a'}),right:ic(['#...','##..','###.','####','###.','##..','#...'],{'#':'#f0b45a'}),left:ic(['...#','..##','.###','####','.###','..##','...#'],{'#':'#f0b45a'}),
 gear:ic(['...###...','.#.###.#.','.#######.','###...###','###...###','###...###','.#######.','.#.###.#.','...###...'],{'#':C}),info:ic(['.#####.','#######','###.###','#######','##..###','###.###','###.###','##...##','.#####.'],{'#':C}),lock:ic(['.ooo.','o...o','ooooo','oyyyo','ooooo'],{o:D,y:'#f0b45a'})};
const I=k=>`<i>${IC[k]}</i>`;document.querySelectorAll('[data-ic]').forEach(e=>e.innerHTML=IC[e.dataset.ic]);
// ---------- state: seeds left = everything paid minus everything owned ----------
const PAY={first:5,second:3,lesson:20},KEY='stats-greenhouse-v1',GROW=[10,30];
const HOUSE=[['Small greenhouse',0],['Long greenhouse',150],['Grand greenhouse',320]];
const fresh=()=>({v:1,rev:0,made:false,name:'',look:{...P.START,dyes:{}},paid:{},items:{},wear:{},level:0,placed:[],uid:1,prog:{},stash:{}});
let S=fresh(),level=null,view='make',tab='',trial=null,drill=null,lesson=null,test=0;
const sum=o=>Object.values(o).reduce((a,b)=>a+b,0);
const spent=()=>Object.entries(S.items).reduce((a,[k,n])=>a+(ITEMS[k]?ITEMS[k].price*n:0),0)+Object.keys(S.wear).reduce((a,k)=>{const[s,i]=k.split(':');return a+(P.SLOTS[s]?.opts[i]?.price||0)},0)+HOUSE.slice(0,S.level+1).reduce((a,h)=>a+h[1],0)-(S.gift||0);
const bal=()=>Math.max(0,sum(S.paid)-spent());
const learned=()=>sum(S.paid)-(S.paid.welcome||0);
W.stageOf=it=>{const e=learned()-(it.e??0);return it.full||e>=GROW[1]?2:e>=GROW[0]?1:0};
// thirst: fine for a day after watering, then one step drier each day, up to 3. Plants never die.
const DAY=864e5,plant=it=>ITEMS[it.id].cat==='plants';
W.dryOf=it=>plant(it)&&it.w?Math.max(0,Math.min(3,Math.floor((Date.now()-it.w)/DAY))):0;
const thirsty=()=>{const n=S.placed.filter(W.dryOf).length;if(n&&view==='home'&&tour<0)toast(n===1?'One plant is thirsty. Tap it to water it.':`${n} plants are thirsty. Tap them to water them.`)};
// a plant that has never been watered is thirsty on the next visit
const firstWater=()=>{const L=S.placed.filter(p=>plant(p)&&!p.w);if(S.made&&L.length){L.forEach(p=>p.w=Date.now()-DAY);save()}};
// each question pays once; a better answer later pays the difference
const award=({id,kind})=>{const n=PAY[kind]||0,had=S.paid[id]||0;if(n<=had)return 0;const before=W.placed.map(W.stageOf);S.paid[id]=n;hud();save();const grew=W.placed.some((it,i)=>ITEMS[it.id].cat==='plants'&&W.stageOf(it)>before[i]);if(grew)S.news=1;return n-had};
// ---------- saving: this browser at once, the account when it answers ----------
let kept=true,filer=null,ref=null,busy=false,dirty=false,timer=0;
const good=d=>d&&d.v===1&&d.look&&d.paid&&Array.isArray(d.placed);
// Several tabs can be open at once, and they share one saved greenhouse. seen is the version this tab last read or wrote.
// If another tab has saved since then, take over its version first, so that an old tab never overwrites a newer greenhouse.
let seen=0;const stored=()=>{try{return JSON.parse(localStorage.getItem(KEY))}catch{return null}},moved=()=>(stored()?.rev??0)!==seen;
const keepHere=()=>{try{localStorage.setItem(KEY,JSON.stringify(S));seen=S.rev;kept=true}catch{kept=false}};
function catchUp(){if(!kept||!moved())return;const d=stored(),was=S.made;if(d&&!good(d))return;seen=d?.rev??0;if(d&&!d.made&&S.made)return;S=d?{...fresh(),...d}:fresh();
 if(d&&(lesson||drill)){sync();hud();return}if(lesson){lesson.run.stop();lesson=null;$('#lesson').hidden=true;$('#lesson').innerHTML='';W.off=false}
 const v=view;sync();if(S.made!==was||v==='intro'||v==='make')show(S.made?'home':S.rev?'make':'intro');else{hud();if(v!=='home'&&!trial)render()}}
addEventListener('storage',e=>{if(e.key===KEY||e.key===null)catchUp()});addEventListener('pageshow',e=>{if(e.persisted)catchUp()});document.addEventListener('visibilitychange',()=>{if(!document.hidden)catchUp()});
function save(){S.rev++;keepHere();dirty=true;clearTimeout(timer);timer=setTimeout(push,900)}
async function push(){if(!ref||busy||!dirty)return;busy=true;dirty=false;try{await ref.set(JSON.parse(JSON.stringify(S)))}catch{dirty=true}busy=false;if(dirty)timer=setTimeout(push,4000)}
async function account(){try{const[db,user]=await Promise.all([claude.use('db'),claude.use('user')]);if(!db||!user)return;const id=await user.id();if(!id)return;const r=db.doc('data/users/'+id+'/save'),snap=await r.get();
 if(snap.metadata?.fromCache&&!snap.exists)return;const d=snap.exists?JSON.parse(JSON.stringify(snap.data())):null;ref=r;
 if(good(d)){const paid={...d.paid};for(const k in S.paid)paid[k]=Math.max(paid[k]||0,S.paid[k]);if(d.rev>S.rev||!S.made&&d.made){const wasNew=!S.made;S={...fresh(),...d,paid};sync();if(wasNew&&S.made||view==='home')show('home')}else S.paid=paid;hud()}
 if(S.rev&&S.made){dirty=true;push()}}catch{}finally{firstWater();thirsty()}}
// ---------- small helpers ----------
let tt=0;const toast=t=>{const e=$('#toast');e.textContent=t;e.classList.add('on');e.classList.toggle('low',tour>=0);clearTimeout(tt);tt=setTimeout(()=>e.classList.remove('on'),2600)};
const price=n=>`<span class="seeds">${I('seed')}${n}</span>`;
// Season and light follow the device's clock. Sunrise and sunset are worked out for central Europe (47 degrees north), summer time included.
const sun=d=>{const n=(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())-Date.UTC(d.getFullYear(),0,0))/864e5,dec=-.4093*Math.cos(2*Math.PI*(n+10)/365),half=Math.acos(-Math.tan(.8238)*Math.tan(dec))*12/Math.PI+.1,
 off=m=>new Date(d.getFullYear(),m,1).getTimezoneOffset(),noon=12.2+(Math.max(off(0),off(6))-d.getTimezoneOffset())/60;return[noon-half,noon+half]};
const autoTod=(d=new Date())=>{const h=d.getHours()+d.getMinutes()/60,[a,b]=sun(d);return h<a-.6||h>b+.6?'night':h<a+.5||h>b-.7?'dusk':'day'};
const season=(d=new Date())=>['winter','spring','summer','autumn'][Math.floor((d.getMonth()+1)%12/3)];
const sky=()=>{const[s,t]=[season(),autoTod()];if(W.season===s&&W.tod===t)return false;W.season=s;W.tod=t;return true};
setInterval(()=>{if(sky())WORLD.refresh()},20000);document.addEventListener('visibilitychange',()=>{if(!document.hidden&&sky())WORLD.refresh()});
const own=(s,i)=>!P.SLOTS[s].opts[i].price||S.wear[s+':'+i];
const look=()=>trial?{...S.look,[trial[0]]:trial[1]}:S.look;
function sync(){W.placed=view==='intro'?SHOW:S.placed;W.level=S.level;S.placed.forEach(p=>ITEMS[p.id].where==='hang'&&WORLD.snap(p));W.look=S.look;sky();WORLD.sizeUp();WORLD.refresh()}
function hud(){$('#who').textContent=S.name||'Gardener';$('#bal').textContent=bal();$('#pbal').innerHTML=I('seed')+bal();$('#pbal').setAttribute('aria-label',bal()+' seeds');
 $('#calm').innerHTML=I(W.calm?'play':'pause');$('#calm').setAttribute('aria-label',W.calm?'Play animation':'Pause animation')}
// ---------- views ----------
const TITLES={intro:'Welcome to Stats & Greenhouse',opts:'Options',make:'Make your character',wear:'Wardrobe',learn:'Learn',shop:'Shop',deco:'Decorate'};
function pad(){const open=view!=='home',wide=innerWidth>=900,side=wide||innerHeight<=560&&innerWidth>=600,p=$('#panel').getBoundingClientRect();
 W.pad=open?side?{r:innerWidth-p.left,b:0}:{r:0,b:p.height}:{r:0,b:$('#nav').getBoundingClientRect().height-14};
 const st=$('#stage');const hi=$('#hello');hi.style.width=innerWidth-W.pad.r+'px';st.style.width=innerWidth-W.pad.r+'px';st.style.height=innerHeight-W.pad.b+'px';$('#toast').style.left=(innerWidth-W.pad.r)/2+'px';$('#tour').style.left=$('#toast').style.left;$('#tour').style.maxWidth=innerWidth-W.pad.r-24+'px';$('#tour').style.top=$('#tour').style.width='';$('#toast').style.maxWidth=innerWidth-W.pad.r-32+'px';WORLD.sizeUp();if(view==='intro')hi.style.fontSize=Math.max(14,Math.floor(Math.min((innerWidth-W.pad.r-28)/15.6,((W.gy-128)*W.scale-18)/2.75)))+'px';if(!st.hidden)big();WORLD.draw();seat()}
// what grows in the greenhouse on the welcome screen
const SHOW=[['lantern',0,-82],['lavender',-54,-46],['cactus',-29,-46],['fern',32,-15],['candle',57,-15],['bell',-48,10],['cat',45,27]].map(([id,x,y],i)=>({u:i+1,id,x,y,full:1,on:true}));
let pending=null; // what the options are asking about: a greenhouse to load, or 'delete'
function adopt(d,msg){try{if(S.made)localStorage.setItem(KEY+'-before',JSON.stringify(S))}catch{}const rev=Math.max(S.rev,d.rev);S={...fresh(),...d,rev};pending=null;save();sync();show('home');toast(msg)}
const before=()=>{try{const d=JSON.parse(localStorage.getItem(KEY+'-before'));return good(d)?d:null}catch{return null}};
function offer(t){const d=SAVE.read(t);if(!d){toast('That is not a saved greenhouse. Please check that you copied all of it.');return}pending=d;render(true);$('#yes')?.focus({preventScroll:true})}
const worth=d=>{const old=S;S=d;const n=bal();S=old;return n};
// ---------- the tour ----------
const fern=()=>S.placed.find(p=>p.id==='fern')||S.placed.find(plant);
const TOUR=[
 {v:'home',h:()=>`Welcome${S.name?', '+S.name:''}`,p:'This is your greenhouse. Outside, the light and the season are the same as in real life. Shall I show you around?',b:'Yes, please'},
 {v:'home',h:'Walk around',p:'Tap the stone floor, and your character walks there.',pt:()=>({x:-34,y:22}),on:'walk'},
 {v:'home',h:'Water your plants',p:'Tap the plant with the arrow. A drop on the pot shows that it has been watered. Plants want water once a day, or they slowly wither.',pt:()=>fern()&&{u:fern().u},on:'water',skip:()=>!fern()},
 {v:'home',h:'Learn to earn seeds',p:'You pay with seeds here, and you earn them by learning. Open Learn.',hl:'[data-go=learn]',on:'view:learn'},
 {v:'learn',h:'Lessons and practice',p:'A right answer earns 5 seeds and a finished lesson 20. Wrong answers cost nothing. Your plants grow with every seed you earn.'},
 {v:'home',h:'Spend your seeds',p:'Now open the Shop.',hl:'[data-go=shop]',on:'view:shop'},
 {v:'shop',h:()=>`You have ${bal()} seeds`,p:'There are plants, lights, decorations, animals, clothes and bigger greenhouses. Buy something, or just go on.',on:'buy'},
 {v:'home',h:'Make it yours',p:'In Decorate, you drag things to where you like them. In the Wardrobe, you can change your look at any time.',hl:'[data-go=deco],[data-go=wear]'},
 {v:'home',h:'No account needed',p:'Everything is saved on this device. If you get a new phone, open the options and take a copy with you.',hl:'#opts'},
 {v:'home',h:'That’s it. Enjoy!',p:'You can see this tour again in the options.',b:'Start the first lesson',b2:'Look around'}];
let tour=-1;
function drawTour(focus){const e=$('#tour'),t=TOUR[tour];document.querySelectorAll('.hl').forEach(x=>x.classList.remove('hl'));e.hidden=!t;W.point=t?.pt?.()||null;if(!t)return;
 $('#toast').classList.remove('on');const f=x=>typeof x==='function'?x():x;if(t.hl)document.querySelectorAll(t.hl).forEach(x=>x.classList.add('hl'));e.classList.toggle('up',t.v!=='home');
 e.innerHTML=`<h2>${esc(f(t.h))}</h2><p>${esc(t.p)}</p><div>${t.b2?`<button type="button" class="alt" id="tend">${t.b2}</button>`:`<span class="soft">${tour+1} of ${TOUR.length}</span><button type="button" class="link" id="tend">Skip tour</button>`}<button type="button" class="go" id="tnext">${t.b||'Next'}</button></div>`;
 pad();if(focus)$('#tnext').focus({preventScroll:true})}
// the box moves aside when it would cover what the arrow points at: below, then left, then right
function seat(){const e=$('#tour'),p=W.point;if(!p||e.hidden)return;const it=p.u&&S.placed.find(q=>q.u===p.u),b=it?WORLD.box(it):[p.x-6,p.y,12,6];if(it)WORLD.lookAt(it.x);
 const[l,t]=WORLD.toScreen(b[0]-3,b[1]-18),[r,d]=WORLD.toScreen(b[0]+b[2]+3,b[1]+b[3]),over=()=>{const q=e.getBoundingClientRect();return Math.max(0,Math.min(r,q.right)-Math.max(l,q.left))*Math.max(0,Math.min(d,q.bottom)-Math.max(t,q.top))};
 const mid=e.style.left,low=innerHeight-$('#nav').getBoundingClientRect().height-e.offsetHeight-4+'px',wl=Math.max(230,Math.min(430,l-18)),wr=Math.max(230,Math.min(430,innerWidth-r-18)),spots=[[mid,'',''],[mid,low,''],[10+wl/2+'px','',wl+'px'],[innerWidth-10-wr/2+'px','',wr+'px']];
 const put=s=>[e.style.left,e.style.top,e.style.width]=s;let best=spots[0],least=1/0;for(const s of spots){put(s);const o=over()+(e.getBoundingClientRect().bottom>innerHeight?1e4:0);if(o<least){least=o;best=s}if(!o)break}put(best)}
function goTour(i,focus){while(TOUR[i]?.skip?.())i++;tour=i;const t=TOUR[i];if(!t){endTour();return}if(view!==t.v)show(t.v);drawTour(focus)}
function endTour(){tour=-1;S.tut=1;save();drawTour()}
// moves on when the person does what the step asks for
const did=k=>{if(tour>=0&&TOUR[tour].on===k){const i=tour;setTimeout(()=>{if(tour===i)goTour(i+1)},k==='walk'||k==='water'||k==='buy'?1100:0)}};
function show(v,t){view=v;trial=null;drill=null;W.sel=null;const dressing=v==='make'||v==='wear';W.mode=dressing?'out':'home';
 const hi=v==='intro';W.air=hi?65:0;W.placed=hi?SHOW:S.placed;$('#hello').hidden=!hi;$('#panel').classList.toggle('hi',hi);$('#hud').hidden=v!=='home';$('#nav').hidden=v!=='home';$('#panel').hidden=v==='home';$('#stage').hidden=!dressing;$('#close').hidden=v==='make'||hi;$('#pbal').hidden=v==='make'||v==='opts'||hi;pending=null;did('view:'+v);
 tab=t||(dressing?'skin':v==='shop'?'plants':'');$('#pt').textContent=TITLES[v]||'';hud();if(v!=='home'){$('#tabs').scrollLeft=0;render(true);$(hi?'#hello':'#pt').focus({preventScroll:true})}pad();
 if(v==='home'&&S.news){S.news=0;toast('Your plants grew while you were learning')}
 if(v==='deco'&&!S.placed.length)toast('Buy something in the shop first')}
const V={
 intro:()=>`<div class="say">${$('#about .say').innerHTML}</div>`,
 dress(){const s=tab,o=P.SLOTS[s],L=look(),wear=view==='wear',list=o.opts.filter(x=>wear||!x.price),crop={skin:[3,8,22,19,3],hair:[1,1,26,30,3],eyes:[7,18,14,9,5],face:[7,16,14,12,5],head:[0,0,28,27,3],shirt:[3,24,22,16,4],jacket:[3,24,22,18,4],extra:[0,20,28,20,3],held:[8,10,20,28,3],pants:[5,31,18,11,4],shoes:[5,33,18,9,4]}[s];
  const cover={shirt:{jacket:0,extra:0,held:0,hair:1},jacket:{extra:0,held:0,hair:1},extra:{held:0},pants:{jacket:0,extra:0,held:0},shoes:{pants:1,jacket:0},skin:{head:0,face:0},hair:{head:0},head:{},eyes:{face:0}}[s]||{};
  let h=`<div class="grid">${list.map(x=>`<button type="button" class="tile" data-pick="${x.i}" aria-pressed="${L[s]===x.i}"><canvas data-look='${esc(JSON.stringify({...L,...cover,[s]:x.i}))}' data-crop="${crop}"></canvas>${esc(x.name)}${own(s,x.i)?'':price(x.price)}</button>`).join('')}</div>`;
  if(o.color==='hairC'||o.color==='eyesC'){const c=P.SLOTS[o.color];h=`<h2>${c.n}</h2>`+swatch(c.opts.filter(x=>wear||!x.price).map(x=>[x.i,x.hex,x.name,own(o.color,x.i)?0:x.price]),L[o.color],o.color)+`<h2>${s==='hair'?'Style':'Shape'}</h2>`+h}
  if(o.color==='dye'&&L[s]!==undefined&&(o.opts[L[s]].dye!==undefined&&o.opts[L[s]].dye!==null))h=`<div class="sw" role="group" aria-label="Color"><button type="button" class="auto" data-dye="-1" aria-pressed="${L.dyes[s]===undefined}">Original</button>${P.DYES.map(([n,x],i)=>`<button type="button" data-dye="${i}" style="background:${x}" aria-label="${n}" title="${n}" aria-pressed="${L.dyes[s]===i}"></button>`).join('')}</div>`+h;
  if(view==='make')h+=s==='skin'?'<button type="button" class="link" id="have">I already have a greenhouse</button>':['hair','eyes'].includes(s)?'':'<p class="soft">You can buy more later with the seeds you earn.</p>';return h},
 dressFoot(){if(view==='make')return`<label class="name" for="name">Name<input id="name" maxlength="16" autocomplete="off" value="${esc(S.name)}"></label><button type="button" class="alt" id="dice" title="Suggest a name">Surprise me</button><button type="button" class="go grow" id="enter">Go to my greenhouse</button>`;
  if(trial){const x=P.SLOTS[trial[0]].opts[trial[1]],m=x.price-bal();return`<span class="grow">You’re trying on: ${esc(x.name)}</span><button type="button" class="alt" id="untry">Take off</button><button type="button" class="go" id="buyw" ${m>0?'disabled':''}>${m>0?`${m} more seeds needed`:`Buy for ${x.price}`}</button>`}
  return'<button type="button" class="go grow" id="done">Done</button>'},
 shop(){if(tab==='clothes'){const L=[];for(const[s,o]of Object.entries(P.SLOTS))for(const x of o.opts)if(x.price)L.push([s,x]);L.sort((a,b)=>a[1].price-b[1].price);
   return`<div class="grid shop">${L.map(([s,x])=>{const l={...S.look,[s]:x.i,...(s==='shirt'||s==='pants'?{jacket:0,extra:0}:{}),...(s==='hair'||s==='hairC'?{head:0}:{})};return`<div class="tile"><div class="art"><canvas data-look='${esc(JSON.stringify(l))}' data-crop="0,0,28,42,2"></canvas></div><span>${esc(x.name)}<br><small>${esc(P.SLOTS[s].n)}</small></span>${own(s,x.i)?`<button type="button" class="alt" data-wear="${s}:${x.i}">Wear</button>`:buy(x.price,`data-cloth="${s}:${x.i}" aria-label="Buy ${esc(x.name)} for ${x.price} seeds"`)}</div>`}).join('')}</div>`}
  if(tab==='house')return HOUSE.map(([n,c],i)=>`<div class="card"><h2>${n}</h2><p>${['Where everyone starts. One shelf and one bench.','More room, a second shelf and a second bench.','The full glasshouse, with three shelves and three benches.'][i]}</p>${S.level>=i?`<span class="soft">${S.level===i?'You live here':'Yours'}</span>`:S.level===i-1?buy(c,`data-house="${i}"`):`<span class="soft">Later</span>`}</div>`).join('');
  return(tab==='plants'?'<p class="soft">New plants start as sprouts. They grow when you answer questions. Water them every day by tapping them, or they slowly wither. One tap brings them back.</p>':'')+`<div class="grid shop">${Object.values(ITEMS).filter(o=>o.cat===tab).sort((a,b)=>a.price-b.price).map(o=>`<div class="tile"><div class="art"><canvas data-item="${o.id}"></canvas></div><span>${esc(o.n)}<br><small>${S.items[o.id]?`You have ${S.items[o.id]}`:{pot:'Shelf, bench or floor',floor:'Floor',hang:'Hangs from the beam',wall:'Wall'}[o.where]}</small></span>${buy(o.price,`data-buy="${o.id}" aria-label="Buy ${esc(o.n)} for ${o.price} seeds"`)}</div>`).join('')}</div>`},
 deco(){const it=S.placed.find(p=>p.u===W.sel),n={};S.placed.forEach(p=>n[p.id]=(n[p.id]||0)+1);const away=Object.entries(S.items).flatMap(([k,c])=>Array(Math.max(0,c-(n[k]||0))).fill(k));
  return`<p class="soft">Drag things around in the greenhouse. You can also pick one here and move it with the arrow keys.</p>`+(away.length?`<h2>In storage</h2><div class="grid">${away.map(k=>`<button type="button" class="tile" data-out="${k}"><canvas data-item="${k}"></canvas>${esc(ITEMS[k].n)}</button>`).join('')}</div>`:'')+(S.placed.length?`<h2>In the greenhouse</h2><div class="grid">${S.placed.map(p=>`<button type="button" class="tile" data-sel="${p.u}" aria-pressed="${p===it}"><canvas data-item="${p.id}" data-st="${plant(p)?W.stageOf(p):2}" data-dry="${W.dryOf(p)}"></canvas>${esc(ITEMS[p.id].n)}</button>`).join('')}</div>`:'')},
 decoFoot(){const it=S.placed.find(p=>p.u===W.sel);return it?`<b class="grow" style="font:400 27px/1 var(--head)">${esc(ITEMS[it.id].n)}</b><button type="button" class="alt" id="flip">Turn</button><button type="button" class="alt" id="away">Put away</button>${it.gift?'':`<button type="button" class="alt" id="sell">Return for ${ITEMS[it.id].price}</button>`}`:''},
 opts(){const n=pending,make=!S.made,old=before();
  if(n==='delete')return`<div class="box warn"><h2>Delete everything?</h2><p>Your character, greenhouse, seeds and lesson progress will be gone for good. Save a copy first if you might want them back.</p><div class="row"><button type="button" class="alt" id="no">Keep everything</button><button type="button" class="go" id="yes">Delete everything</button></div></div>`;
  if(n){const k=Object.keys(n.paid).filter(x=>x.endsWith('/lesson')).length;return`<div class="box"><h2>${esc(n.name||'Gardener')}’s greenhouse</h2><p>It comes with ${worth(n)} seeds, ${n.placed.length} things in the greenhouse and ${k} finished lesson${k===1?'':'s'}.${make?'':' It will replace the greenhouse on this device.'}</p><div class="row"><button type="button" class="alt" id="no">Cancel</button><button type="button" class="go" id="yes">${make?'Load it':'Replace mine'}</button></div></div>`}
  return(kept?'':'<div class="box warn"><h2>Not being saved</h2><p>This browser does not let the app keep your data. Save a copy before you close it.</p></div>')
  +(make?'':`<div class="box"><label for="rename">Your name<input id="rename" maxlength="16" autocomplete="off" value="${esc(S.name)}"></label></div>
  <div class="box"><h2>Save a copy</h2><p>You don’t need an account. Everything is stored on this device${ref?', and also with your Claude account while you open the app in Claude':''}. Clearing your browser data can delete it, so keep a copy, or take one to a new phone.</p><div class="row">${filer?'<button type="button" class="go" id="file">Save as a file</button>':''}<button type="button" class="${filer?'alt':'go'}" id="copy">Copy as text</button></div><div id="out"></div></div>`)
  +`<div class="box"><h2>Load a copy</h2><p>Choose the file you saved, or paste the text.</p><div class="row"><input type="file" id="pick" accept=".json,.txt,application/json,text/plain"><label class="alt" for="pick">Choose a file</label></div><label for="paste">Or paste it here<textarea id="paste" spellcheck="false" autocomplete="off"></textarea></label><div class="row"><button type="button" class="alt" id="load">Load the text</button></div></div>`
  +(make?'':`${old?`<div class="box"><h2>Undo the last load</h2><p>Bring back ${esc(old.name||'Gardener')}’s greenhouse, which was here before.</p><div class="row"><button type="button" class="alt" id="undo">Bring it back</button></div></div>`:''}<div class="box"><h2>Tour</h2><p>See the short introduction again.</p><div class="row"><button type="button" class="alt" id="again">Start the tour</button></div></div><div class="box"><h2>Delete my data</h2><p>Removes everything and starts from the beginning.</p><div class="row"><button type="button" class="alt" id="wipe">Delete everything</button></div></div>`)},
 learn(){if(drill)return V.drill();const now=nextUp(),open=level??(now?levelOf(now):0),got=gained;
  return(now?'':`<div class="fb"><b>You did it!</b>You finished all ${ORDER.length} lessons, from your first plant to continuous time. Your greenhouse stays open: you can play every lesson and every round again.</div>`)+`<p>A right answer earns 5 seeds, or 3 on a second look. Finishing a lesson earns 20. Wrong answers never cost anything. If some seeds are missing, play again to collect them.</p>`+LEVELS.map((l,i)=>{if(!l.lessons)return'';const n=l.lessons.filter(finished).length,all=l.lessons.length,is=i===open;
   return`<section class="lvl"><button type="button" class="lvh" data-level="${i}" aria-expanded="${is}"><span>Level ${i}</span><b>${esc(l.t)}</b><span class="soft">${n===all?`All ${all} lessons done`:`${n} of ${all} lessons done`}</span>${I(is?'less':'more')}</button>`
   +(is?`<div class="lvb">${l.lessons.map(id=>card(LESSONS[id].title,got(id),LESSONS[id].max,`data-lesson="${id}"`,S.prog[id]?'Continue':finished(id)?'Play again':'Start',id===now)).join('')}<h2>Practice</h2>${l.practice.map(id=>{const r=PRACTICE.find(x=>x.id===id),g=r.q.reduce((a,_,i)=>a+(S.paid[`${id}/q${i+1}`]||0),0);return card(r.title,g,r.q.length*5,`data-drill="${id}"`,g?'Play again':'Start')}).join('')}</div>`:'')+'</section>'}).join('')
   +(LEVELS.every(l=>l.lessons)?'':`<h2>Still in their seed bags</h2><p class="soft">These levels are being written.</p><ul class="bags">${LEVELS.map((l,i)=>l.lessons?'':`<li>${I('packet')}<span>Level ${i}<b>${esc(l.t)}</b></span></li>`).join('')}</ul>`)+`<button type="button" class="link" id="books">Books and papers behind the lessons</button>`},
 drill(){const d=drill,r=d.r;if(d.end)return`<h2>${r.title}: done</h2><div class="fb"><b>${d.got?`You earned ${d.got} seeds`:'Nicely repeated'}</b>${d.first} of ${r.q.length} right the first time.${d.got?'':' You had already collected these seeds.'}</div>`;
  const q=r.q[d.list[d.at]],n=d.pick;let h=`<p class="soft">${d.second?'Second look':`Question ${d.at+1} of ${d.list.length}`}</p><h2 style="font-size:31px" tabindex="-1" id="qh">${esc(q.h)}</h2>`;
  if(q.cloud){const p=LessonKit.ui.plot({x:[0,12],y:[0,12],h:190});h+=p.svg(q.cloud.map(([x,y])=>LessonKit.ui.dot(p.X(x),p.Y(y))).join(''),`${q.cloud.length} plants in a chart`)}
  if(q.net)h+=LessonKit.ui.net(q.net);
  if(q.table)h+=`<table class="regt"><thead><tr>${q.table[0].map(x=>`<th scope="col">${esc(x)}</th>`).join('')}</tr></thead><tbody>${q.table.slice(1).map(r=>`<tr>${r.map((x,i)=>i?`<td>${esc(x)}</td>`:`<th scope="row">${esc(x)}</th>`).join('')}</tr>`).join('')}</tbody></table>${q.under?`<p class="soft">${esc(q.under)}</p>`:''}`;
  if(q.bars){const[l,v,c]=q.bars,m=Math.max(...v);h+=`<div role="img" aria-label="Bar chart. ${esc(c)}: ${l.map((x,i)=>`${x}: ${v[i]}`).join(', ')}"><div class="bars">${v.map(x=>`<div><span style="text-align:center">${x}</span><i class="${x?'':'z'}" style="height:${Math.round(x/m*84)}px"></i></div>`).join('')}</div><div class="labs">${l.map(x=>`<span>${x}</span>`).join('')}</div><p class="cap">${esc(c)}</p></div>`}
  h+=`<div class="opts">${q.o.map(([t,ok],i)=>`<button type="button" class="opt ${n===null?'':ok&&(q.o[n][1]||d.second)?'right':n===i?ok?'right':'wrong':''}" data-ans="${i}" ${n===null?'':'disabled'}>${esc(t)}</button>`).join('')}</div>`;
  if(n!==null)h+=`<div class="fb ${q.o[n][1]?'':'n'}" role="status"><b><span>${q.o[n][1]?'That’s right':'Not quite'}</span>${d.last?`<span>+${d.last} seeds</span>`:''}</b>${esc(q.o[n][2])}${!q.o[n][1]&&!d.second?' You’ll see this one again at the end.':''}</div>`;return h},
 drillFoot(){return drill?drill.end?'<button type="button" class="alt" id="more">More practice</button><button type="button" class="go grow" id="toShop">Spend my seeds</button>':`<button type="button" class="alt" id="more">Stop</button><button type="button" class="go grow" id="next" ${drill.pick===null?'disabled':''}>Continue</button>`:''}
};
const swatch=(L,cur,k)=>`<div class="sw" role="group">${L.map(([i,h,n,p])=>`<button type="button" data-col="${k}:${i}" style="background:${h}" aria-label="${esc(n)}${p?`, ${p} seeds`:''}" title="${esc(n)}" aria-pressed="${cur===i}">${p?I('lock'):''}</button>`).join('')}</div>`;
const buy=(c,a)=>{const m=c-bal();return`<button type="button" class="go" ${a} ${m>0?'disabled':''}>${I('seed')}${c}${m>0?` (${m} short)`:''}</button>`};
const card=(t,g,max,a,b,now)=>`<div class="card ${now?'now':''}"><h2>${esc(t)}</h2><p class="soft">${now?'Next for you. ':''}${g} of ${max} seeds collected</p><button type="button" class="${g>=max?'alt':'go'}" ${a} aria-label="${b}: ${esc(t)}">${b}</button><div class="meter"><i style="width:${Math.min(100,g/max*100)}%"></i></div>${b==='Play again'&&g<max?`<p class="soft topup">To get the other ${max-g}, answer every question right the first time.</p>`:''}</div>`;
const TABS={make:['skin','hair','eyes','shirt','jacket','pants','shoes','head','face','extra','held'].map(k=>[k,P.SLOTS[k].n]),shop:[['plants','Plants'],['lights','Lights'],['decor','Decorations'],['pets','Companions'],['clothes','Clothes'],['house','Greenhouse']]};TABS.wear=TABS.make;
function render(top){const b=$('#body'),y=b.scrollTop,T=TABS[view],d=view==='make'||view==='wear';
 const tx=$('#tabs').scrollLeft;$('#tabs').innerHTML=T?T.map(([k,n])=>`<button type="button" data-tab="${k}" aria-pressed="${k===tab}">${n}</button>`).join(''):'';$('#tabs').scrollLeft=tx;
 b.innerHTML=d?V.dress():V[view]();$('#foot').innerHTML=d?V.dressFoot():view==='intro'?'<button type="button" class="go grow" id="begin">Let’s go</button>':view==='deco'?V.decoFoot():view==='learn'?V.drillFoot():'';paint();b.scrollTop=top?0:y;if(d)big()} // paint first: the pictures give the list its full height
function paint(){document.querySelectorAll('#body canvas').forEach(c=>{if(c.dataset.look){const q=c.dataset.crop.split(',').map(Number),z=q.pop();P.drawCharacter(c,JSON.parse(c.dataset.look),{scale:z,crop:q})}
 else{const s=ITEMS.sprite(c.dataset.item,+(c.dataset.st??2),true,+(c.dataset.dry||0)),shop=c.closest('.shop'),z=Math.max(1,Math.min(3,Math.floor(Math.min((shop?92:62)/s.height,(shop?118:84)/s.width))));c.width=s.width*z;c.height=s.height*z;const g=c.getContext('2d');g.imageSmoothingEnabled=false;g.drawImage(s,0,0,c.width,c.height)}})}
let blink=false;function big(){const st=$('#stage'),h=st.clientHeight,w=st.clientWidth;if(!w)return;const z=Math.max(2,Math.floor(Math.min(h*.78/P.H,w*.8/P.W)));P.drawCharacter($('#big'),look(),{scale:z,blink});st.style.paddingBottom=Math.round(h*.1)+'px'}
setInterval(()=>{if($('#stage').hidden||W.calm)return;blink=true;big();setTimeout(()=>{blink=false;big()},150)},3800);
// ---------- buying and placing ----------
function place(id,x={}){const p={u:S.uid++,id,...WORLD.free(id),on:true,e:learned(),w:Date.now(),...x};S.placed.push(p);W.placed=S.placed;return p}
function get(id){if(ITEMS[id].price>bal())return;S.items[id]=(S.items[id]||0)+1;did('buy');const p=place(id);save();hud();render();const b=WORLD.box(p);WORLD.burst(p.x,b[1]+b[3]/2,['#f0b45a','#fff0c0','#8fb04a'],14);toast(ITEMS[id].cat==='plants'?`${ITEMS[id].n} planted and watered. It grows as you learn.`:`${ITEMS[id].n} is in your greenhouse`)}
function takeOut(u){S.placed.splice(S.placed.findIndex(p=>p.u===u),1);S.placed.filter(p=>p.on2===u).forEach(p=>{p.y=12;WORLD.snap(p)})}
const starter=()=>{S.items={fern:1,lantern:1};S.gift=ITEMS.fern.price+ITEMS.lantern.price;S.paid.welcome=40;place('lantern',{x:0,y:-76,gift:1});place('fern',{x:34,y:-15,full:1,gift:1,w:0})};
const equip=(s,i)=>{S.look={...S.look,[s]:i};W.look=S.look;save()};
const NAMES=['Fern','Ivy','Basil','Sage','Juniper','Clover','Hazel','Willow','Moss','Poppy','Rowan','Marigold','Olive','Bramble','Thistle','Maple','Aster','Linden','Pip','Sprout','Bean','Pickle','Acorn','Nettle','Captain Cactus','Professor Fern','Doctor Daisy','Agent Acorn','Median Moss','Random Rowan','Outlier Olive','Bell Curve Basil'];
// ---------- lessons and practice ----------
const gained=id=>sum(Object.fromEntries(Object.entries(S.paid).filter(([k])=>k.startsWith(id+'/')))); // seeds from one lesson
const ORDER=LEVELS.flatMap(l=>l.lessons||[]),finished=id=>!!S.paid[id+'/lesson'],levelOf=id=>LEVELS.findIndex(l=>l.lessons?.includes(id)),nextUp=()=>ORDER.find(id=>!finished(id));
function openLesson(id){const el=$('#lesson'),after=ORDER[ORDER.indexOf(id)+1];level=null;el.hidden=false;el.scrollTop=0;W.off=true;const out=()=>{lesson=null;el.hidden=true;el.innerHTML='';W.off=false;save();hud();show('home')};
 lesson={id,run:LESSONS[id].start(el,{award,left:()=>LESSONS[id].max-gained(id),look:S.look,next:!!after,exit(on){delete S.prog[id];out();if(on)openLesson(after)}},S.prog[id])};
 const b=document.createElement('button');b.type='button';b.className='leave';b.innerHTML=I('xl');b.setAttribute('aria-label','Leave the lesson. Your place is kept.');b.onclick=e=>{e.stopPropagation();keep();lesson.run.stop();out()};el.querySelector('.bar')?.prepend(b)}
function keep(){if(!lesson)return;const s=lesson.run.snapshot();if(s?.queue&&s.i>=s.queue.length)delete S.prog[lesson.id];else S.prog[lesson.id]=JSON.parse(JSON.stringify(s))}
$('#lesson').addEventListener('click',()=>setTimeout(()=>{if(lesson){keep();save()}}));
const begin=id=>{const r=PRACTICE.find(x=>x.id===id);drill={r,list:r.q.map((_,i)=>i),at:0,pick:null,miss:[],got:0,first:0,last:0};render(true)};
function answer(i){const d=drill,k=d.list[d.at],ok=d.r.q[k].o[i][1];d.pick=i;d.last=0;if(ok){d.last=award({id:`${d.r.id}/q${k+1}`,kind:d.second?'second':'first'});d.got+=d.last;if(!d.second)d.first++}else if(!d.second)d.miss.push(k);render();$('.fb').scrollIntoView({block:'nearest'});$('#next').focus({preventScroll:true})}
function nextQ(){const d=drill;d.pick=null;d.last=0;d.at++;if(d.at>=d.list.length){if(!d.second&&d.miss.length){d.second=true;d.list=d.miss;d.at=0}else d.end=true}render(true);($('#qh')||$('#toShop')).focus({preventScroll:true})}
// ---------- events ----------
document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b||b.disabled||!b.isConnected||b.closest('#lesson'))return;const d=b.dataset,refocus=q=>$(q)?.focus({preventScroll:true});
 if(d.go)show(d.go);
 else if(d.tab){tab=d.tab;trial=null;render(true);refocus(`[data-tab="${tab}"]`);$(`[data-tab="${tab}"]`).scrollIntoView({block:'nearest',inline:'nearest'})}
 else if(d.pick!==undefined){const i=+d.pick;if(own(tab,i)){trial=null;equip(tab,i)}else trial=[tab,i];render();refocus(`[data-pick="${i}"]`)}
 else if(d.col){const[k,i]=d.col.split(':');if(own(k,+i)){trial=null;equip(k,+i)}else trial=[k,+i];render();refocus(`[data-col="${d.col}"]`)}
 else if(d.dye!==undefined){const y={...S.look.dyes};if(d.dye==='-1')delete y[tab];else y[tab]=+d.dye;S.look={...S.look,dyes:y};W.look=S.look;save();render();refocus(`[data-dye="${d.dye}"]`)}
 else if(d.buy)get(d.buy);
 else if(d.cloth){const[s,i]=d.cloth.split(':'),x=P.SLOTS[s].opts[i];if(x.price<=bal()){S.wear[d.cloth]=1;equip(s,+i);hud();render();toast(`You’re wearing it: ${x.name}`)}}
 else if(d.wear){const[s,i]=d.wear.split(':');equip(s,+i);toast('You’re wearing it')}
 else if(d.house){const i=+d.house;if(HOUSE[i][1]<=bal()){S.level=i;save();sync();hud();render();toast(`Welcome to your ${HOUSE[i][0].toLowerCase()}`)}}
 else if(d.level!==undefined){const now=nextUp(),was=level??(now?levelOf(now):0);level=was===+d.level?-1:+d.level;render();refocus(`[data-level="${d.level}"]`);$(`[data-level="${d.level}"]`).scrollIntoView({block:'nearest'})}
 else if(d.lesson)openLesson(d.lesson);else if(d.drill)begin(d.drill);else if(d.ans!==undefined)answer(+d.ans);
 else if(d.sel){W.sel=W.sel===+d.sel?null:+d.sel;const p=S.placed.find(q=>q.u===W.sel);if(p)W.cam=p.x;render();refocus(`[data-sel="${d.sel}"]`)}
 else if(d.out){const{age=0,...was}=S.stash?.[d.out]?.pop()||{},p=place(d.out,{...was,w:Date.now()-age});W.sel=p.u;save();render()}
 else switch(b.id){
  case'close':show(S.made?'home':'make');$('#scene').focus({preventScroll:true});break;
  case'begin':show('make');break;
  case'info':$('#about').showModal();break;case'shut':$('#about').close();break;
  case'books':$('#credits').showModal();break;case'shut2':$('#credits').close();break;
  case'opts':case'have':show('opts');break;
  case'tnext':if(TOUR[tour].b2){endTour();openLesson('what-are-data')}else goTour(tour+1,true);break;
  case'tend':endTour();cv.focus({preventScroll:true});break;
  case'again':goTour(0,true);break;
  case'file':{const name=`stats-greenhouse-${new Date().toLocaleDateString('sv')}.json`;filer(name,SAVE.text(S)).then(()=>toast('Your copy is ready')).catch(e=>{if(e?.code==='declined')return;toast('The file could not be saved here. Please copy the text instead.')});break}
  case'copy':{const t=SAVE.text(S),put=m=>{$('#out').innerHTML='<label for="outt"></label><textarea id="outt" readonly></textarea>';$('#out label').textContent=m;$('#outt').value=t;$('#outt').select()};(navigator.clipboard?.writeText(t)??Promise.reject()).then(()=>put('Copied. Paste it into a note or a message to yourself.'),()=>put('Select all of this text and copy it.'));break}
  case'load':offer($('#paste').value);break;
  case'no':pending=null;render(true);$('#pt').focus({preventScroll:true});break;
  case'yes':if(pending==='delete'){const rev=S.rev+1;S={...fresh(),rev};try{localStorage.removeItem(KEY);localStorage.removeItem(KEY+'-before')}catch{}seen=0;clearTimeout(timer);dirty=false;ref?.delete?.().catch(()=>{});sync();show('make');toast('Everything has been deleted')}else adopt(pending,'Your greenhouse is here');break;
  case'undo':adopt(before(),'Your previous greenhouse is back');break;
  case'wipe':pending='delete';render(true);$('#no').focus({preventScroll:true});break;
  case'calm':W.calm=!W.calm;hud();break;
  case'dice':{const n=NAMES.filter(x=>x!==S.name);S.name=n[Math.random()*n.length|0];$('#name').value=S.name;save();break}
  case'enter':S.made=true;starter();save();sync();show('home');goTour(0,true);break;
  case'done':show('home');break;case'untry':trial=null;render();break;
  case'buyw':{const[s,i]=trial,x=P.SLOTS[s].opts[i];if(x.price<=bal()){S.wear[s+':'+i]=1;trial=null;equip(s,i);hud();render();toast(`It’s yours: ${x.name}`)}break}
  case'next':nextQ();break;case'more':drill=null;render(true);break;case'toShop':show('shop');break;
  case'flip':{const p=S.placed.find(q=>q.u===W.sel);p.f=!p.f;save();WORLD.draw();break}
  case'away':{const p=S.placed.find(q=>q.u===W.sel);((S.stash??={})[p.id]??=[]).push({e:p.e??0,full:!!p.full,gift:!!p.gift,f:!!p.f,on:p.on!==false,age:p.w?Date.now()-p.w:0})}takeOut(W.sel);W.sel=null;save();render();break;
  case'sell':{const p=S.placed.find(q=>q.u===W.sel);takeOut(p.u);if(!--S.items[p.id])delete S.items[p.id];W.sel=null;save();hud();render();toast(`${ITEMS[p.id].price} seeds back`)}}
});
document.addEventListener('change',e=>{if(e.target.id==='pick'&&e.target.files[0]){const f=e.target.files[0];if(f.size>5e6)toast('That file is too large to be a saved greenhouse.');else f.text().then(offer);e.target.value=''}});
document.addEventListener('input',e=>{if(e.target.id==='name'||e.target.id==='rename'){S.name=e.target.value.trim();save()}});
function touch(it){const o=ITEMS[it.id],b=WORLD.box(it),y=b[1];
 if(o.cat==='plants'){did('water');WORLD.burst(it.x,y-4,['#8fd0e6','#bfe6f0','#5f9fc4'],12,{w:o.w*.7,up:4,v:8,g:70});const s=W.stageOf(it),was=W.dryOf(it);it.w=Date.now();save();if(was){WORLD.burst(it.x,y+o.h*.4,['#a9d06a','#e6f5b0','#fff0c0'],16,{w:o.w,up:14});toast(`${o.n} is fresh again`);return}const n=s===2?0:(it.e??0)+GROW[s]-learned();toast(s===2?`${o.n} is watered and happy`:`${o.n} is watered. Earn ${n} more seeds and it grows.`)}
 else if(o.cat==='lights'){it.on=it.on===false;save()}
 else if(o.pet){it.hop=W.t+.9;WORLD.burst(it.x,y,['#e58a80','#d9535a'],6,{w:8,g:-10})}
 else WORLD.burst(it.x,y+4,['#f0b45a','#fff0c0'],6)}
const cv=$('#scene');let g=null;
cv.addEventListener('pointerdown',e=>{if(W.mode!=='home'||view==='intro')return;const[x,y]=WORLD.toWorld(e.clientX,e.clientY),it=WORLD.hit(x,y);g={x,y,cx:e.clientX,cy:e.clientY,cam:W.cam,it,moved:false,dx:it?it.x-x:0,dy:it?it.y-y:0};try{cv.setPointerCapture(e.pointerId)}catch{}if(view==='deco'){W.sel=it?it.u:null;WORLD.draw()}});
cv.addEventListener('pointermove',e=>{if(!g)return;if(!g.moved&&Math.hypot(e.clientX-g.cx,e.clientY-g.cy)<6)return;g.moved=true;
 if(view==='deco'&&g.it){const[x,y]=WORLD.toWorld(e.clientX,e.clientY);g.it.x=x+g.dx;g.it.y=y+g.dy;WORLD.snap(g.it)}
 else{W.cam=g.cam-(e.clientX-g.cx)/W.scale;W.me.tx=W.me.x;W.me.ty=W.me.y}});
const end=()=>{if(!g)return;const q=g;g=null;if(view==='deco'){if(q.moved&&q.it)save();render();if(q.it)$(`[data-sel="${q.it.u}"]`)?.scrollIntoView({block:'nearest'});return}
 if(q.moved||W.mode!=='home')return;if(q.it){touch(q.it);return}if(q.y>-20&&q.y<WORLD.FLOOR+8)walk(q.x,q.y)};
cv.addEventListener('pointerup',end);cv.addEventListener('pointercancel',()=>g=null);
const walk=(x,y)=>{did('walk');const h=WORLD.half()-9;W.me.tx=Math.max(-h,Math.min(h,x));W.me.ty=Math.max(6,Math.min(WORLD.FLOOR-2,y))};
document.addEventListener('keydown',e=>{const k={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[e.key];if(!$('#lesson').hidden||e.target.tagName==='INPUT'||$('#about').open)return;
 if(e.key==='Escape'&&tour>=0){endTour();return}
 if(e.key==='Escape'&&!['home','make','intro'].includes(view)){show('home');return}
 const it=view==='deco'&&S.placed.find(p=>p.u===W.sel);
 if(k&&it){e.preventDefault();const o=ITEMS[it.id],y0=it.y;it.x+=k[0]*3;if(k[1]){for(let d=3;d<90;d+=3){it.y=y0+k[1]*d;WORLD.snap(it);if((it.y-y0)*k[1]>0)break;it.y=y0}WORLD.snap(it)}else WORLD.snap(it);save();return}
 if(document.activeElement===cv&&view==='home'){if(k){e.preventDefault();walk(W.me.x+k[0]*14,W.me.y+k[1]*7)}else if(e.key==='Enter'||e.key===' '){e.preventDefault();const n=[...S.placed].sort((a,b)=>Math.abs(a.x-W.me.x)-Math.abs(b.x-W.me.x))[0];if(n)touch(n)}}});
$('#about').addEventListener('click',e=>{if(e.target===e.currentTarget)e.currentTarget.close()});
addEventListener('resize',pad);addEventListener('pagehide',()=>{if(moved())return;keep();if(S.rev&&S.made)keepHere()});
// ---------- small arrows where there is more to scroll to ----------
function arrows(el,ways,home=document.body,area=()=>el.getBoundingClientRect(),top=''){
 const L=ways.map(d=>{const b=document.createElement('button'),s=d==='up'||d==='left'?-1:1,x=d==='left'||d==='right';b.type='button';b.className='more '+d+top;b.tabIndex=-1;b.hidden=true;b.setAttribute('aria-hidden','true');b.innerHTML=I(d);
  b.onclick=e=>{e.stopPropagation();el.scrollBy({[x?'left':'top']:s*(x?el.clientWidth:el.clientHeight)*.7,behavior:W.calm?'auto':'smooth'})};home.append(b);return[d,b]});
 let due=0;const set=()=>{due=0;const r=area(),mid=r.left+Math.min(r.width,el.clientWidth)/2-21,rest={up:el.scrollTop,down:el.scrollHeight-el.clientHeight-el.scrollTop,left:el.scrollLeft,right:el.scrollWidth-el.clientWidth-el.scrollLeft};
  for(const[d,b]of L){b.hidden=!r.width||!r.height||rest[d]<8;if(b.hidden)continue;const s=b.style;
   if(d==='up'||d==='down'){s.left=mid+'px';s.top=(d==='up'?r.top-3:Math.min(r.bottom-22,innerHeight-32))+'px'}else{s.top=r.top+'px';s.height=el.clientHeight+'px';s.left=(d==='left'?r.left:r.right-30)+'px'}}};
 const ask=()=>{due||=requestAnimationFrame(set)};el.addEventListener('scroll',ask,{passive:true});addEventListener('resize',ask);new ResizeObserver(ask).observe(el);new MutationObserver(ask).observe(el,{childList:true,subtree:true,attributes:true,attributeFilter:['height','hidden']})}
arrows($('#tabs'),['left','right']);arrows($('#body'),['up','down']);arrows($('#about'),['up','down'],$('#about'));arrows($('#credits'),['up','down'],$('#credits'));
arrows($('#lesson'),['down'],document.body,()=>{const p=$('#lesson .page')?.getBoundingClientRect(),f=$('#lesson .foot')?.getBoundingClientRect();return p&&f?{left:p.left,width:p.width,top:0,bottom:f.top,height:f.top}:{width:0}},' over');
// ---------- start ----------
W.calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
function start(h){let d=h?.S;if(!good(d))try{d=JSON.parse(localStorage.getItem(KEY))}catch{}if(good(d))S={...fresh(),...d};seen=stored()?.rev??0;
 W.look=S.look;W.level=S.level;W.placed=S.placed;sky();WORLD.start(cv);show(S.made?h?.view&&!['make','intro'].includes(h.view)?h.view:'home':h?.view==='make'||S.rev?'make':'intro',h?.tab);sync();pad();
 if(S.made&&(h?.tour>=0||!S.tut))goTour(Math.max(0,h?.tour??0));
 if(h?.lesson&&window.LESSONS?.[h.lesson])openLesson(h.lesson);account();
 // saving a file: the Claude way inside Claude, an ordinary download anywhere else
 if(window.claude?.use)claude.use('downloads').then(d=>{if(d){filer=(filename,data)=>d.save({filename,data});if(view==='opts'&&!pending)render()}}).catch(()=>{});
 else filer=async(n,t)=>{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([t],{type:'application/json'}));a.download=n;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5000)};
 document.fonts?.ready.then(pad)}
const hot=window.claude?.hot;hot?.snapshot?.(()=>{keep();return{S,view,tab,tour,lesson:lesson?.id}});
hot?.ready?hot.ready(start):start(hot?.data);
}
