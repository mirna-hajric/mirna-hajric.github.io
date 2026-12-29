// LessonKit: shared engine, style and pixel art for every lesson. Loaded once, however many lessons include it.
window.LessonKit||(()=>{
const CSS=`
.ls{--ink:#2a1813;--paper:#f3e4c8;--pale:#d3b88e;--soft:#6e4a34;--cream:#f6e8cc;--glow:#f0b45a;--line:#1d1210;--ok:#b9cfae;--no:#ecbd8a;--s:3px;--head:"Jersey 10",Jersey,VT323,monospace;
 box-sizing:border-box;position:relative;min-height:100dvh;display:flex;flex-direction:column;background:#1c1517;color:var(--ink);font:22px/1.15 VT323,VT,ui-monospace,Menlo,Consolas,monospace;font-variant-ligatures:none;color-scheme:dark}
.ls *{box-sizing:border-box;min-width:0}
.ls h1,.ls h2,.ls p,.ls ul{margin:0;padding:0}.ls ul{list-style:none}
.ls h1{font:400 36px/.95 var(--head);outline:0;text-wrap:balance}
.ls button{font:inherit;color:inherit;border:0;margin:0;border-radius:0;cursor:pointer;-webkit-tap-highlight-color:transparent}
.ls :focus-visible{outline:var(--s) solid #a84a28;outline-offset:2px}
.ls .bar{display:flex;align-items:center;gap:12px;padding:6px 12px;color:var(--cream);min-height:44px}
.ls .prog{flex:1;display:flex;gap:var(--s)}.ls .prog i{flex:1;height:calc(var(--s)*3);background:#4a342a}.ls .prog i.on{background:var(--glow)}
.ls .seeds{display:flex;align-items:center;gap:8px;font:400 26px/1 var(--head);white-space:nowrap}.ls .seeds svg{width:21px;flex:none}
.ls .pic{position:relative;height:252px;overflow:hidden;background:#12151f}
.ls canvas{position:absolute;left:0;bottom:0;image-rendering:pixelated;display:block}
.ls .still{position:absolute;right:6px;top:6px;width:44px;height:44px;background:#1d1210b0;color:var(--cream);display:grid;place-items:center;padding:0}.ls .still svg{width:18px}
.ls .pic .still:focus-visible,.ls .foot :focus-visible{outline-color:var(--glow)}
.ls .page{flex:1;background:var(--paper);border-top:var(--s) solid var(--line);padding:16px 16px 20px;display:grid;gap:12px;align-content:start}
.ls .tag{font:400 24px/1 var(--head);color:#8f3c1f}
.ls .page strong{font-weight:400;background:linear-gradient(transparent 82%,var(--glow) 82%)}
.ls .note{color:var(--soft);font-size:20px}
.ls .opts{display:grid;gap:10px}
.ls .opt,.ls .chip{min-height:48px;text-align:left;padding:8px 12px 11px;background:var(--cream);border:var(--s) solid var(--line);box-shadow:inset 0 calc(var(--s)*-1) 0 var(--pale)}
.ls .opt{display:flex;gap:10px;align-items:center}.ls .opt span{flex:1}.ls .opt svg{width:21px;flex:none}
.ls .opt:not(:disabled):hover,.ls .chip:hover{background:#fff3da}.ls .opt:not(:disabled):active,.ls .chip:active{transform:translateY(var(--s))}
.ls .opt.pick{background:var(--glow)!important;box-shadow:inset 0 calc(var(--s)*-1) 0 #c98632}
.ls .opt.right{background:var(--ok)!important;box-shadow:none}.ls .opt.wrong{background:var(--no)!important;box-shadow:none}
.ls .opt:disabled{cursor:default;color:var(--ink)}
.ls .chips{display:flex;flex-wrap:wrap;gap:10px}.ls .chip{font:400 26px/1 var(--head);padding:8px 18px 11px;text-align:center;flex:1 1 84px}
.ls .fb{padding:10px 12px;border:var(--s) solid var(--line);background:var(--ok);scroll-margin-bottom:96px;animation:lspop .2s steps(4)}.ls .fb.n{background:var(--no)}
.ls .fb b{font:400 26px/1 var(--head);display:flex;justify-content:space-between;gap:10px;margin-bottom:4px}
.ls .word[role]{min-height:calc(4.6em + 58px)}.ls .word{padding:10px 12px;border:var(--s) solid var(--line);background:var(--cream)}.ls .word b{font:400 28px/1 var(--head);display:block;margin-bottom:2px;color:#8f3c1f}
@keyframes lspop{from{transform:scale(.9)}}
.ls .book{border:var(--s) solid var(--line);background:var(--cream)}
.ls table{width:100%;border-collapse:collapse;table-layout:fixed}
.ls th,.ls td{border:2px solid var(--pale);font-weight:400;text-align:left;padding:0;height:34px}
.ls thead th{background:var(--pale);font:400 23px/1 var(--head)}.ls tbody th{font:400 23px/1 var(--head)}
.ls td>span,.ls th>span{display:block;padding:4px 10px}.ls td.now{background:var(--glow)}.ls td.new{animation:lspop .2s steps(4)}
.ls table button{width:100%;height:44px;text-align:left;padding:4px 10px;background:none}.ls table button:hover{background:#0000000f;text-decoration:underline;text-underline-offset:4px}
.ls .hit{background:var(--glow)!important}
.ls .bins{display:grid;grid-template-columns:1fr 1fr;gap:10px}.ls .bins>div{border:var(--s) solid var(--line);background:var(--cream);padding:8px 10px;min-height:92px}.ls .bins b{font:400 24px/1 var(--head);display:block;border-bottom:var(--s) solid var(--pale);padding-bottom:5px;margin-bottom:5px}
.ls .res li{display:flex;justify-content:space-between;gap:14px;padding:6px 0;border-bottom:2px solid var(--pale)}.ls .res span{color:var(--soft);text-align:right}
.ls .foot{position:sticky;bottom:0;display:flex;gap:10px;padding:10px 16px calc(10px + env(safe-area-inset-bottom));background:#1c1517;border-top:var(--s) solid var(--line)}
.ls .go{flex:1;min-height:52px;background:#a84a28;color:#fff;box-shadow:inset 0 calc(var(--s)*-1) 0 #7f3519;font:400 28px/1 var(--head);padding:6px 14px 10px}
.ls .go:not(:disabled):hover{text-decoration:underline;text-underline-offset:4px;transform:translateY(calc(var(--s)*-1))}.ls .go:not(:disabled):active{transform:translateY(var(--s))}
.ls .go:disabled{background:#4a342a;box-shadow:inset 0 calc(var(--s)*-1) 0 #33231c;color:#d3b88e;cursor:default}.ls .go.alt{background:#6e4a34;box-shadow:inset 0 calc(var(--s)*-1) 0 #4a342a}
@media(max-width:359px),(max-height:700px) and (max-width:899px){.ls .pic{height:216px}.ls h1{font-size:32px}.ls{font-size:21px}}
@media(min-width:900px){.ls{--s:4px;display:grid;grid-template:auto 1fr auto/minmax(0,1fr) minmax(0,600px);font-size:24px}
 .ls .pic{grid-area:1/1/4/2;height:100dvh;position:sticky;top:0}.ls .bar{grid-area:1/2;padding:10px 28px}.ls .page{grid-area:2/2;padding:26px 28px;gap:16px;border-left:var(--s) solid var(--line)}.ls .foot{grid-area:3/2;padding:14px 28px;border-left:var(--s) solid var(--line)}
 .ls h1{font-size:46px}.ls .note{font-size:22px}.ls .page>*{max-width:560px}.ls .page>*{width:100%}}
@media(prefers-reduced-motion:reduce){.ls *{animation:none!important}}`;
// ---------- pixel art ----------
const BAY=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5].map(v=>(v+.5)/16);
const rnd=n=>{const x=Math.sin(n*127.1+311.7)*43758.5453;return x-Math.floor(x)};
const O='#1d1210';
const PAL={o:O,l:'#9db35a',g:'#6f8a3a',d:'#4d642c',r:'#d0562f',R:'#8f3219',y:'#f7cf6b',Y:'#dc9a45',b:'#8fc0d8',B:'#4d7f9e',w:'#f6e8cc',k:'#8f5c37'};
const LEAF=['..ooo.','oollgo','lgggdo','.oooo.'];
const FLOWER={red:['.o.o.o.','orororo','orrrrro','orrrrRo','orrrRRo','.orRRo.','..ooo..'],
 yellow:['..ooo..','.oyyyo.','oyyYyyo','oyYkYyo','oyyYyyo','.oyyyo.','..ooo..'],
 blue:['..ooo..','.obbbo.','obbbBBo','obbbBBo','obbbbBo','obobobo','.o.o.o.']};
const DIG=['757','262','717','717','557','747','747','711','757','757'].map((_,i)=>['757 757'][0]&&[[7,5,5,5,7],[2,6,2,2,7],[7,1,7,4,7],[7,1,7,1,7],[5,5,7,1,1],[7,4,7,1,7],[7,4,7,5,7],[7,1,1,1,1],[7,5,7,5,7],[7,5,7,1,7]][i]);
function Art(c){
 const g=c.getContext('2d');
 const px=(x,y,w,h,f)=>{g.fillStyle=f;g.fillRect(Math.round(x),Math.round(y),w,h)};
 const spr=(rows,x,y,flip)=>rows.forEach((r,j)=>{for(let i=0;i<r.length;i++){const k=r[flip?r.length-1-i:i];if(k!=='.')px(x+i,y+j,1,1,PAL[k])}});
 const digit=(n,x,y,f)=>DIG[n].forEach((r,j)=>{for(let i=0;i<3;i++)if(r>>(2-i)&1)px(x+i,y+j,1,1,f)});
 const box=(x,y,w,h,f)=>{px(x,y,w,h,O);px(x+1,y+1,w-2,h-2,f)};
 const glow=(cx,cy,R,W,H)=>{for(let y=Math.max(0,cy-R);y<Math.min(H,cy+R);y++)for(let x=Math.max(0,cx-R);x<Math.min(W,cx+R);x++){const d=Math.hypot(x-cx,y-cy)/R;if(d<1&&(1-d)*.95>BAY[(y&3)*4+(x&3)])px(x,y,1,1,d<.4?'#f0b45a5c':'#dc9a4538')}};
 const back=(W,H)=>{ // night sky, mountains and the glass wall
  px(0,H-13,W,13,'#151922');const C=['#10131c','#171c29','#222a3b','#323b50','#46506a'],B=H-13;
  for(let y=0;y<B;y++)for(let x=0;x<W;x++){const v=y/B*3.6,i=Math.floor(v);px(x,y,1,1,C[Math.min(4,i+(v-i>BAY[(y&3)*4+(x&3)]?1:0))])}
  for(let i=0;i<W*B/260;i++)px(rnd(i)*W,rnd(i+90)*B*.6,1,1,rnd(i+7)>.6?'#f6e8cc':'#8b93a8');
  for(let x=0;x<W;x++){const t=(x+18)%74,h=Math.round(38-Math.abs(t-37)*.95+rnd(x>>1)*2),t2=(x+60)%52,h2=Math.round(24-Math.abs(t2-26)*.7+rnd(x>>1)*2);
   px(x,B-h,1,h,t<37?'#3b4259':'#4c546c');if(h>28)px(x,B-h,1,h-27,t<37?'#8b93a8':'#c3c6cf');px(x,B-h2,1,h2,t2<26?'#262c3d':'#2d3447')}
  for(let k=-4;k<W;k+=13){const h=15+Math.floor(rnd(k+50)*9);for(let j=0;j<h;j++){const w=1+Math.floor(j%5+j/4);px(k+6-w/2,B-h+j,w,1,'#141c1c')}}
  const bar=(x,y,w,h)=>{px(x,y,w,h,'#5b3a26');w>h?px(x,y,w,1,'#8f5c37'):px(x,y,1,h,'#8f5c37')};
  const roof=B-68>14?B-66:-99,n=Math.max(4,Math.round(W/30));
  for(let i=1;i<n;i++)bar(Math.round(i*W/n)-1,Math.max(0,roof),2,B);
  bar(0,B-34,W,2);
  if(roof>0){for(let i=0;i<=n;i++){const x0=i*W/n;for(let y=0;y<roof;y++){const x=W/2+(x0-W/2)*(.35+.65*y/roof);px(x-1,y,2,1,'#5b3a26');px(x-1,y,1,1,'#8f5c37')}}px(0,roof-1,W,5,O);px(0,roof,W,3,'#8f5c37');px(0,roof,W,1,'#b5764a')}
  for(let i=0;i<n;i++)for(let j=0;j<9;j++){px((i+.35)*W/n+8-j,Math.max(0,roof)+7+j,1,1,'#f6e8cc22');px((i+.35)*W/n+11-j,Math.max(0,roof)+7+j,2,1,'#f6e8cc22')}
 };
 const bench=(x,y,w,H)=>{for(const l of[x+3,x+w-7])box(l,y+4,4,H-y,'#5b3a26');box(x,y,w,6,'#8f5c37');px(x+1,y+1,w-2,1,'#c08050');for(let i=x+9;i<x+w-3;i+=17)px(i,y+2,1,3,'#5b3a26')};
 const lamp=(x,y,W,H,on=1)=>{px(x,0,1,y,O);if(on)glow(x,y+5,30,W,H);box(x-3,y,7,2,'#5b3a26');box(x-3,y+1,7,8,on?'#f0b45a':'#4a5068');if(on)px(x-1,y+3,3,4,'#fff0c0');px(x-1,y+9,3,1,O)};
 const plant=(x,b,n,col,sway=0)=>{ // x is the middle, b the top of the bench
  const h=8+n*4,top=b-10-h;px(x-1,top,3,h,O);px(x,top,1,h,'#6f8a3a');
  for(let i=0;i<n;i++){const y=b-17-i*4;i%2?spr(LEAF,x-6,y,1):spr(LEAF,x+1,y)}
  if(col)spr(FLOWER[col],x-3+sway,top-6);
  box(x-7,b-11,15,5,'#b5562f');px(x-6,b-10,13,1,'#d98052');box(x-5,b-7,11,7,'#a84a28');px(x+2,b-6,3,5,'#7f3519');
 };
 const sign=(x,y,n)=>{px(x+3,y+8,2,6,'#5b3a26');box(x,y,9,9,'#f3e4c8');digit(n,x+3,y+2,'#2a1813')};
 const arrow=(x,y)=>{px(x-1,y-5,3,4,'#f6e8cc');for(let i=0;i<4;i++)px(x-3+i,y-1+i,7-2*i,1,'#f6e8cc')};
 const person=(x,b,o)=>{const y=b-31; // 13 wide, 31 tall
  box(x+2,y,9,12,o.skin);box(x+1,y-1,11,5,o.hair);if(o.long){box(x,y+2,3,11,o.hair);box(x+10,y+2,3,11,o.hair)}
  px(x+4,y+6,1,2,O);px(x+8,y+6,1,2,O);px(x+6,y+9,2,1,'#8f3c1f');
  box(x+1,y+11,11,11,o.top);px(x+2,y+12,2,8,o.top2);box(x-1,y+12,3,8,o.top);box(x+11,y+12,3,8,o.top);px(x,y+18,1,1,o.skin);px(x+12,y+18,1,1,o.skin);
  box(x+2,y+21,5,9,'#3b4259');box(x+6,y+21,5,9,'#3b4259');box(x+1,y+28,6,3,'#5b3a26');box(x+6,y+28,6,3,'#5b3a26');
  if(o.n){String(o.n).length>1?(digit(+String(o.n)[0],x+3,y+14,'#f6e8cc'),digit(+String(o.n)[1],x+7,y+14,'#f6e8cc')):digit(o.n,x+5,y+14,'#f6e8cc')}};
 const house=(x,b,f)=>{box(x,b-22,28,22,f);for(let i=0;i<9;i++){px(x-2+i,b-22-i,32-2*i,1,O);if(i<8)px(x-1+i,b-22-i,30-2*i,1,'#4a5068')}box(x+11,b-10,6,10,'#5b3a26');for(const k of[3,19]){box(x+k,b-17,6,6,'#f0b45a')}box(x+11,b-19,6,6,'#f0b45a')};
 return{g,px,box,back,bench,lamp,plant,sign,arrow,person,house,glow};
}
const P=(rows,f)=>`<svg viewBox="0 0 ${rows[0].length} ${rows.length}" shape-rendering="crispEdges" aria-hidden="true">${rows.map((r,y)=>[...r].map((k,x)=>k==='.'?'':`<rect x="${x}" y="${y}" width="1" height="1" fill="${f[k]}"/>`).join('')).join('')}</svg>`;
const IC={yes:P(['.......','......#','.....##','#...##.','##.##..','.###...','..#....'],{'#':'#2a1813'}),no:P(['##...##','###.###','.#####.','..###..','.#####.','###.###','##...##'],{'#':'#2a1813'}),
 seed:P(['...oo..','..oaao.','.oabao.','oabaao.','oaaaao.','.oaao..','..oo...'],{o:'#8f5c37',a:'#f0b45a',b:'#fff0c0'}),
 pause:P(['##.##','##.##','##.##','##.##','##.##'],{'#':'#d3b88e'}),play:P(['##...','####.','#####','####.','##...'],{'#':'#d3b88e'})};
// ---------- engine ----------
function start(def,el,api={},saved){
 if(!document.getElementById('ls-css')){const s=document.createElement('style');s.id='ls-css';s.textContent=CSS;document.head.append(s)}
 const {STEPS,scene,custom,end}=def,ASK=STEPS.filter(s=>s.id);
 const fresh=()=>({i:0,pick:null,done:false,res:{},queue:null,got:0,paid:0,c:{}});
 let S=saved&&saved.c?saved:fresh(),calm=matchMedia('(prefers-reduced-motion:reduce)').matches,tick=0;
 const off=new AbortController();
 el.innerHTML='<div class="ls"><div class="bar"><div class="prog" role="progressbar" aria-label="Lesson progress" aria-valuemin="0"></div><div class="seeds"></div></div><div class="pic"><canvas role="img"></canvas><button class="still" type="button"></button></div><div class="page"></div><div class="foot"></div></div>';
 const $=q=>el.querySelector(q),cv=$('canvas'),art=Art(cv),base=document.createElement('canvas'),bart=Art(base);
 const cur=()=>S.queue?S.i<S.queue.length?{...STEPS.find(s=>s.id===S.queue[S.i]),second:true}:{k:'end',pic:'end'}:STEPS[S.i];
 const askOf=s=>s.second?s.v:s,picOf=s=>s.second?s.v.pic:s.pic;
 let W=0,H=0,key='';
 function paint(){
  const r=$('.pic').getBoundingClientRect();if(!r.width)return;
  const z=r.width>=900?6:r.width>=480&&r.height>=520?r.height>=800&&r.width>=620?6:5:3;
  const w=Math.ceil(r.width/z),h=Math.ceil(r.height/z);
  if(w!==W||h!==H){W=w;H=h;for(const c of[cv,base]){c.width=W;c.height=H}cv.style.width=W*z+'px';cv.style.height=H*z+'px';key=''}
  if(key!=='k'){bart.back(W,H);key='k'}
  art.g.drawImage(base,0,0);
  for(let i=0;i<W*H/420;i++){const sp=.35+rnd(i+3)*.4,y=(rnd(i)*H+tick*sp)%(H-13);art.px((rnd(i+40)*W+Math.sin(tick/14+i)*2+W)%W,y,1,1,rnd(i+3)>.5?'#f6e8cc':'#a9afbd')}
  cv.setAttribute('aria-label',scene(art,picOf(cur()),{W,H,B:H-13,t:tick,S,cur:cur()})||'A greenhouse at night');
 }
 const pay=(id,kind)=>{const n=api.award?.({id:def.id+'/'+id,kind});if(typeof n==='number'){S.got+=n;return n}return 0};
 const plus=n=>n?`<span>+${n} seeds</span>`:'';
 const table=(t,o={})=>{const cell=(tag,r,c,v)=>{const hit=o.hit&&(o.hit[0]===r&&o.hit[1]===c||o.hit[0]===r&&c>=0&&o.hit[1]===-1||o.hit[1]===c&&r>=0&&o.hit[0]===-1);const a=o.tap&&!(r===-1&&c===-1);const cl=[hit?'hit':'',o.now&&o.now[0]===r&&o.now[1]===c?'now':''].join(' ').trim();return`<${tag}${tag==='th'?` scope="${r<0?'col':'row'}"`:''} class="${cl}">${a?`<button type="button" data-cell="${r},${c}">${v}</button>`:`<span>${v}</span>`}</${tag}>`};
  return`<div class="book"><table><thead><tr>${t.head.map((h,c)=>cell('th',-1,c-1,h)).join('')}</tr></thead><tbody>${t.rows.map((r,i)=>`<tr>${r.map((v,c)=>cell(c?'td':'th',i,c-1,v)).join('')}</tr>`).join('')}</tbody></table></div>`};
 const K={get S(){return S},table,fb:(ok,title,t,n)=>`<div class="fb ${ok?'':'n'}" role="status"><b>${title}${plus(n)}</b><p>${t}</p></div>`};
 function page(s){
  if(s.k==='end')return`<h1 tabindex="-1">${end.h}</h1>${end.t}<ul class="res">${ASK.map(x=>`<li>${x.name}<span>${{1:'Right first time',2:'Right on second look',0:'Worth another look'}[S.res[x.id]]}</span></li>`).join('')}</ul>${S.got?`<div class="word"><b>You collected ${S.got} seeds</b>${S.paid?`${S.paid} of them are for finishing the lesson.`:''}</div>`:''}<p class="note">${end.note}</p>`;
  const a=askOf(s);let h=(s.second?`<p class="tag">Second look: ${s.name}</p>`:'')+`<h1 tabindex="-1">${a.h}</h1>${typeof a.t==='function'?a.t(S):a.t||''}${a.table?table(a.table):''}`;
  if(custom[s.k])return h+custom[s.k].html(K,s);
  if(a.o){h+=`<div class="opts">${a.o.map(([t,ok],i)=>`<button type="button" class="opt ${S.done?ok?'right':S.pick===i?'wrong':'':S.pick===i?'pick':''}" data-o="${i}" aria-pressed="${S.pick===i}" ${S.done?'disabled':''}><span>${t}</span>${S.done?ok?IC.yes:S.pick===i?IC.no:'':''}</button>`).join('')}</div>`;if(S.done)h+=K.fb(a.o[S.pick][1],a.o[S.pick][1]?'That’s right':'Not quite',a.o[S.pick][2],S.last)}
  return h}
 function foot(s){
  if(s.k==='end')return`${api.exit?'<button type="button" class="go" data-a="exit">Back to the greenhouse</button>':''}<button type="button" class="go ${api.exit?'alt':''}" data-a="again">Start again</button>`;
  if(custom[s.k])return`<button type="button" class="go" data-a="next" ${custom[s.k].ok(K,s)?'':'disabled'}>Continue</button>`;
  if(s.k==='intro')return`<button type="button" class="go" data-a="next">${s.go}</button>`;
  return S.done?'<button type="button" class="go" data-a="next">Continue</button>':`<button type="button" class="go" data-a="check" ${S.pick===null?'disabled':''}>Check</button>`}
 function draw(isNew){const s=cur(),all=STEPS.length+(S.queue?.length||0),at=S.queue?STEPS.length+S.i:S.i,p=$('.prog');
  p.innerHTML=Array.from({length:all},(_,i)=>`<i class="${i<at?'on':''}"></i>`).join('');p.setAttribute('aria-valuemax',all);p.setAttribute('aria-valuenow',at);p.setAttribute('aria-valuetext',at>=all?'Finished':`Step ${at+1} of ${all}`);
  $('.seeds').innerHTML=IC.seed+`<span>${S.got} seeds</span>`;$('.page').innerHTML=page(s);$('.foot').innerHTML=foot(s);paint();
  if(isNew){el.scrollIntoView({block:'start'});$('h1').focus({preventScroll:true})}}
 function still(){const b=$('.still');b.innerHTML=calm?IC.play:IC.pause;b.setAttribute('aria-label',calm?'Play animation':'Pause animation')}
 function next(){S.i++;S.pick=null;S.done=false;S.last=0;if(!S.queue&&S.i>=STEPS.length){S.queue=ASK.filter(x=>!S.res[x.id]).map(x=>x.id);S.i=0}if(cur().k==='end')S.paid=pay('lesson','lesson');draw(true)}
 function check(){const s=cur(),ok=!!askOf(s).o[S.pick][1];S.done=true;S.last=ok?pay(s.id,s.second?'second':'first'):0;S.res[s.id]=ok?s.second?2:1:0;draw();$('.fb').scrollIntoView({block:'nearest'});$('[data-a=next]').focus({preventScroll:true})}
 el.addEventListener('click',e=>{const b=e.target.closest('button');if(!b||b.disabled)return;const d=b.dataset,s=cur();
  if(b.classList.contains('still')){calm=!calm;still()}
  else if(d.o!==undefined){S.pick=+d.o;draw();$(`[data-o="${d.o}"]`).focus({preventScroll:true})}
  else if(d.a==='next')next();else if(d.a==='check')check();else if(d.a==='again'){S=fresh();draw(true)}
  else if(d.a==='exit'){stop();api.exit()}
  else if(custom[s.k]){const f=custom[s.k].click(K,d,s);draw();const t=$(f||'[data-a=next]');if(t&&!t.disabled)t.focus({preventScroll:true});$('.fb')?.scrollIntoView({block:'nearest'})}
 },{signal:off.signal});
 const ro=new ResizeObserver(paint);ro.observe($('.pic'));
 const timer=setInterval(()=>{if(!calm&&!document.hidden){tick++;paint()}},160);
 function stop(){clearInterval(timer);ro.disconnect();off.abort()}
 still();draw();
 return{stop,snapshot:()=>S};
}
window.LessonKit={add(def){(window.LESSONS??={})[def.id]={title:def.title,stage:def.stage,start:(el,api,saved)=>start(def,el,api,saved)}},Art};
})();
(()=>{
const PLANTS=[[4,'red'],[6,'yellow'],[3,'blue'],[5,'red']];
const book=(n=8)=>({head:['Plant','Leaves','Flower'],rows:PLANTS.map(([l,c],i)=>['Plant '+(i+1),i*2<n?l:'',i*2+1<n?c:''])});
const STEPS=[
{k:'intro',pic:'shelf',h:'What are data?',t:'<p>You have just been given a small greenhouse. Four plants already live in it.</p><p>You want to keep track of them, so you take out a notebook. That is all you need to start with statistics.</p>',go:'Open the notebook'},
{k:'record',pic:'record',h:'Look closely, then write it down',t:'<p>Plant 1 is done. Fill in the other three.</p>'},
{k:'parts',pic:'shelf',h:'You just made data',t:S=>S.c.hit?'':'<p><strong>Data</strong> are facts you write down about things you have looked at. A table keeps them tidy, and its parts have names.</p>'},
{k:'ask',id:'q1',name:'Spot a variable',pic:'shelf',h:'Which of these is a variable?',t:'<p>Think of your notebook.</p>',table:book(),o:[
 ['Plant 3',0,'Plant 3 is one of the things you looked at, so it is a case. A variable is something you note about every plant.'],
 ['Flower colour',1,'You noted it for every plant, and it can differ from plant to plant.'],
 ['Red',0,'Red is what you wrote down for plants 1 and 4, so it is a value. The variable is flower colour.']],
 v:{pic:'people',h:'A teacher notes how each student travels to school. Which one is the variable?',o:[
 ['Way of travelling',1,'It is noted for every student, and it can differ from one to the next.'],
 ['By bus',0,'“By bus” is what the teacher writes down for one student, so it is a value.'],
 ['One of the students',0,'A student is one of the things being looked at, so that is a case.']]}},
{k:'ask',id:'q2',name:'Add a case',pic:'five',h:'You buy a fifth plant. What changes in your table?',table:book(),o:[
 ['It gets one more row',1,'Each plant is a case, and each case has its own row.'],
 ['It gets one more column',0,'A new column would be a new variable, such as height. A new plant is a new case, so it needs a row.'],
 ['One entry changes',0,'The entries for your four plants stay as they are. The new plant needs a row of its own.']],
 v:{pic:'shelf',h:'You decide to note the height of all your plants too. What changes in your table?',o:[
 ['It gets one more row',0,'A new row would be a new plant. Height is something you note about every plant.'],
 ['Nothing changes',0,'You need somewhere to write the heights down.'],
 ['It gets one more column',1,'Height is a new variable, and each variable has its own column.']]}},
{k:'sort',pic:'shelf',h:'Two kinds of variables',t:S=>S.c.s>=4?'<p>In books, amounts are called <strong>numerical</strong> variables. Groups are called <strong>categorical</strong> variables.</p>':'<p>Some variables are <strong>amounts</strong>. You can say how much more one plant has than another.</p><p>Others only tell you which <strong>group</strong> something belongs to.</p>'},
{k:'ask',id:'q3',name:'Tell amounts from groups',pic:'tables',h:'Your shelves are numbered 1, 2 and 3. For each plant, you note its shelf. What kind of variable is that?',o:[
 ['An amount, because it is a number',0,'The number is only a name here. Shelf 3 is not “more” than shelf 1. You could call them A, B and C instead.'],
 ['It is not a variable',0,'You note it for every plant and it can differ, so it is a variable.'],
 ['A group, because the number is only a name',1,'You could call the shelves A, B and C, and nothing would be lost.']],
 v:{pic:'shirts',h:'Players in a team wear numbers on their shirts. What kind of variable is the shirt number?',o:[
 ['A group, because it only tells players apart',1,'Number 10 is not twice as much as number 5. The number works like a name.'],
 ['An amount, because you can add the numbers up',0,'You can add them up, but the total means nothing. The number works like a name.'],
 ['An amount, because higher numbers are better',0,'A higher shirt number does not mean more of anything. It works like a name.']]}},
{k:'ask',id:'q4',name:'Find the case in a study',pic:'people',h:'A psychologist asks three students about sleep and mood. What is a case here?',t:'<p>They rate their mood from 1 to 10.</p>',table:{head:['Student','Sleep','Mood'],rows:[['Ana','7 hours','6'],['Ben','5 hours','4'],['Cem','8 hours','7']]},o:[
 ['Mood',0,'Mood is noted for every student, so it is a variable.'],
 ['One student',1,'Each student has one row. In psychology, a case is often one person.'],
 ['7 hours',0,'That is what was written down for Ana’s sleep, so it is a value.']],
 v:{pic:'schools',h:'A researcher compares 12 schools. For each school, she notes the town and the number of pupils. What is a case here?',o:[
 ['One pupil',0,'She writes nothing down about single pupils. Each row describes a whole school.'],
 ['One town',0,'The town is noted for every school, so it is a variable.'],
 ['One school',1,'Each row describes a school. A case is not always a person.']]}},
{k:'ask',id:'q5',name:'Plan a small study',pic:'study',h:'Do plants under a lamp grow more leaves?',t:'<p>A study starts with a question like this one. You put some plants under a lamp and leave others without. After a month, what do you need to write down for every plant?</p>',o:[
 ['If it had a lamp, and its number of leaves',1,'Your question connects these two variables, so you need both for every plant.'],
 ['Its number of leaves, and its flower colour',0,'Then you could not tell which plants had a lamp. Your question is about the lamp and the leaves.'],
 ['If it had a lamp, and its flower colour',0,'Then you could not tell which plants grew more leaves. Your question is about the lamp and the leaves.']],
 v:{pic:'people',h:'Do students who sleep longer remember more words? What do you need to write down for every student?',o:[
 ['Words remembered, and age',0,'Then you would not know how long each student slept.'],
 ['Hours of sleep, and words remembered',1,'The question connects these two variables, so you need both for every student.'],
 ['Hours of sleep, and favourite subject',0,'Then you would not know how many words each student remembered.']]}}
];
// what to fill in: plants 2 to 4, two facts each
const TASK=[[1,0,[5,6,7]],[1,1,['red','yellow','blue']],[2,0,[2,3,4]],[2,1,['red','yellow','blue']],[3,0,[4,5,6]],[3,1,['red','yellow','blue']]];
const CARDS=[['Number of leaves',0,'You can count leaves, and 6 leaves are 2 more than 4.'],['Flower colour',1,'Red is not more or less than blue. It is just a different group.'],['Height in centimetres',0,'You can measure it, and say how much taller one plant is.'],['Clay pot or plastic pot',1,'Each plant belongs to one of the two groups.']];
const custom={
record:{ok:K=>(K.S.c.n||0)>=6,
 html(K){const n=K.S.c.n||0,q=TASK[n];return(q?`<p class="tag">Plant ${q[0]+1}: ${q[1]?'what colour is its flower?':'how many leaves does it have?'}</p><div class="chips">${q[2].map(v=>`<button type="button" class="chip" data-v="${v}">${v}</button>`).join('')}</div>`+(K.S.c.miss?K.fb(0,'Look again',q[1]?'Look at the flower on top of the plant with the arrow.':'Count the leaves on both sides of the stem, on the plant with the arrow.'):''):K.fb(1,'Your notebook is full','You looked at four plants and wrote down two facts about each one.'))+K.table(book(n+2),q?{now:[q[0],q[1]]}:{})},
 click(K,d){if(d.v===undefined)return;const c=K.S.c,q=TASK[c.n||0];if(String(PLANTS[q[0]][q[1]])===d.v){c.n=(c.n||0)+1;c.miss=0;return c.n<6?'.chip':0}c.miss=1;return`[data-v="${d.v}"]`}},
parts:{ok:K=>{const f=K.S.c.f||{};return f.row&&f.col&&f.cell},
 html(K){const c=K.S.c,f=c.f||{},n=['row','col','cell'].filter(k=>f[k]).length,h=c.hit;let w='<p class="tag">Tap a plant’s name, a column heading and a single entry.</p>';
  if(h){const[r,k]=h,V=['leaves','flower colour'];w=k<0?`<div class="word" role="status"><b>A row is a case</b>A case is one of the things you looked at. Here, every case is a plant. This one is plant ${r+1}.</div>`:r<0?`<div class="word" role="status"><b>A column is a variable</b>A variable is something you note about every case. It can differ from one case to the next. This one is ${k?'flower colour':'the number of leaves'}.</div>`:`<div class="word" role="status"><b>An entry is a value</b>A value is what you wrote down for one case. For plant ${r+1}, the value for ${V[k]} is ${PLANTS[r][k]}.</div>`;
   w+=n<3?`<p class="tag">${n} of 3 found. Now tap ${!f.row?'a plant’s name':!f.col?'a column heading':'a single entry'}.</p>`:'<p class="tag">You found all three.</p>'}
  return w+K.table(book(),{tap:1,hit:h})},
 click(K,d){if(!d.cell)return;const c=K.S.c,[r,k]=d.cell.split(',').map(Number);c.hit=[r,k];c.f={...c.f,[k<0?'row':r<0?'col':'cell']:1};return`[data-cell="${d.cell}"]`}},
sort:{ok:K=>(K.S.c.s||0)>=4,
 html(K){const c=K.S.c,n=c.s||0,q=CARDS[n],bin=b=>CARDS.slice(0,n).filter(x=>x[1]===b).map(x=>`<p>${x[0]}</p>`).join('');
  return(q?`<p class="tag">${q[0]}</p><div class="chips"><button type="button" class="chip" data-b="0">Amount</button><button type="button" class="chip" data-b="1">Group</button></div>`:'')
  +(c.say?K.fb(c.say[0],c.say[0]?'Yes':'Not quite',c.say[1]):'')+`<div class="bins"><div><b>Amounts</b>${bin(0)}</div><div><b>Groups</b>${bin(1)}</div></div>`},
 click(K,d){if(d.b===undefined)return;const c=K.S.c,q=CARDS[c.s||0],ok=q[1]===+d.b;c.say=[ok,ok?q[2]:q[1]?'Can you say how much more one has than another? Here you can only say which group it is in.':'You can say how much more one plant has than another, so it is an amount.'];if(ok)c.s=(c.s||0)+1;return c.s<4||!ok?`[data-b="${d.b}"]`:0}}
};
const FOLK=[{skin:'#e8b88a',hair:'#5b3a26',top:'#a84a28',top2:'#c9683f',long:1},{skin:'#c98a5c',hair:'#2a1813',top:'#5f8a78',top2:'#7ba894'},{skin:'#f0cfa8',hair:'#dc9a45',top:'#6f7338',top2:'#8c9148'}];
function scene(a,p,{W,H,B,t,S}){
 const at=(i,n)=>Math.round(W*(i+.5)/n),sw=i=>Math.round(Math.sin(t/7+i*2)*.6),say=PLANTS.map(([l,c],i)=>`Plant ${i+1} has ${l} leaves and a ${c} flower.`).join(' ');
 const tall=H>100,ly=tall?H-116:0,lamps=(xs,on)=>{if(tall)xs.forEach(x=>a.lamp(x,Math.max(10,ly+22),W,H,on))};
 if(p==='shelf'||p==='record'||p==='five'||p==='end'){
  const L=p==='five'?[...PLANTS,[2,null]]:PLANTS,n=L.length,q=p==='record'?TASK[S.c.n||0]:null;
  lamps([at(0,2),at(1,2)],1);if(!tall)a.glow(at(0,2),B-30,38,W,H),a.glow(at(1,2),B-30,38,W,H);
  a.bench(2,B-1,W-4,H);L.forEach(([l,c],i)=>a.plant(at(i,n),B,l,c,sw(i)));
  if(q){const[l]=PLANTS[q[0]];a.arrow(at(q[0],n),B-10-8-l*4-11+(t>>2&1))}
  return'Plants on a wooden bench in a greenhouse at night. '+say+(p==='five'?' Plant 5 is new and has 2 leaves.':'')}
 if(p==='tables'){lamps([at(0,2),at(1,2)],1);const w=Math.floor(W/3)-6;for(let i=0;i<3;i++){const m=at(i,3);a.bench(m-(w>>1),B-6,w,H);[[4,'red'],[3,'blue'],[5,'yellow']].slice(i,i+1).forEach(([l,c])=>a.plant(m+5,B-5,l,c,sw(i)));a.sign(m-(w>>1)+2,B-18,i+1)}return'Three shelves with the numbers 1, 2 and 3, each with a plant'}
 if(p==='study'){const m=at(0,2);if(!tall)a.lamp(m,4,W,H);else a.lamp(m,Math.max(10,ly+30),W,H);a.bench(2,B-1,W-4,H);[4,5,3,4].forEach((l,i)=>a.plant(at(i,4),B,l,null));return'Two plants under a lamp and two plants without one'}
 a.px(0,B,W,13,'#5b3a26');a.px(0,B,W,1,'#8f5c37');for(let i=0;i<W;i+=19)a.px(i,B+1,1,12,'#3d2619');
 if(p==='schools'){for(let i=0;i<3;i++)a.house(at(i,3)-14,B+4,['#a84a28','#8f5c37','#6f7338'][i]);return'Three school buildings'}
 a.glow(W>>1,B-14,46,W,H);
 FOLK.forEach((o,i)=>a.person(at(i,3)-6,B+6-(((t>>3)+i)%5===0?1:0),p==='shirts'?{...o,n:[5,10,7][i]}:o));
 return p==='shirts'?'Three players with the shirt numbers 5, 10 and 7':'Three students standing in the greenhouse';
}
LessonKit.add({id:'what-are-data',title:'What are data?',stage:1,STEPS,custom,scene,
 end:{h:'Now you know what data are',t:'<p>Data are facts you write down about things you have looked at. Each <strong>case</strong> has a row, each <strong>variable</strong> has a column, and each entry is a <strong>value</strong>.</p>',note:'The plants, people and studies are invented. Next on the path: samples, or who you ask and why it matters.'}});
})();
