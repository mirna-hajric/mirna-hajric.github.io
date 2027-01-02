// LessonKit: the engine, look and pixel art that all lessons share. The lessons themselves are in level-0.js, level-1.js and so on.
window.LessonKit||(()=>{
const CSS=`
.ls{--ink:#2a1813;--paper:#f3e4c8;--pale:#d3b88e;--soft:#6e4a34;--cream:#f6e8cc;--glow:#f0b45a;--line:#1d1210;--ok:#b9cfae;--no:#ecbd8a;--s:3px;--head:"Jersey 10",Jersey,VT323,monospace;
 box-sizing:border-box;position:relative;min-height:100dvh;display:flex;flex-direction:column;background:#1c1517;color:var(--ink);font:22px/1.15 VT323,"Jersey 10",ui-monospace,Menlo,Consolas,monospace;font-variant-ligatures:none;color-scheme:dark}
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
.ls .word[role]{min-height:calc(4.6em + 58px);scroll-margin-bottom:96px}.ls .word{padding:10px 12px;border:var(--s) solid var(--line);background:var(--cream)}.ls .word b{font:400 28px/1 var(--head);display:block;margin-bottom:2px;color:#8f3c1f}
@keyframes lspop{from{transform:scale(.9)}}
.ls .book{border:var(--s) solid var(--line);background:var(--cream)}
.ls table{width:100%;border-collapse:collapse;table-layout:fixed}
.ls th,.ls td{border:2px solid var(--pale);font-weight:400;text-align:left;padding:0;height:34px}
.ls thead th{background:var(--pale);font:400 23px/1 var(--head)}.ls tbody th{font:400 23px/1 var(--head)}
.ls td>span,.ls th>span{display:block;padding:4px 10px}.ls td.now{background:var(--glow)}.ls td.new{animation:lspop .2s steps(4)}
.ls table button{width:100%;height:44px;text-align:left;padding:4px 10px;background:none}.ls table button:hover{background:#0000000f;text-decoration:underline;text-underline-offset:4px}
.ls .hit{background:var(--glow)!important}
.ls .bins{display:grid;grid-template-columns:1fr 1fr;gap:10px}.ls .bins>div{border:var(--s) solid var(--line);background:var(--cream);padding:8px 10px;min-height:92px}.ls .bins b{font:400 24px/1 var(--head);display:block;border-bottom:var(--s) solid var(--pale);padding-bottom:5px;margin-bottom:5px}
.ls .res li{display:flex;justify-content:space-between;gap:14px;padding:6px 0;border-bottom:2px solid var(--pale)}.ls .res span:last-child{color:var(--soft);text-align:right}
.ls .foot{z-index:1;position:sticky;bottom:0;display:flex;gap:10px;padding:10px 16px calc(10px + env(safe-area-inset-bottom));background:#1c1517;border-top:var(--s) solid var(--line)}
.ls .go{flex:1;min-height:52px;background:#a84a28;color:#fff;box-shadow:inset 0 calc(var(--s)*-1) 0 #7f3519;font:400 28px/1 var(--head);padding:6px 14px 10px}
.ls .go:not(:disabled):hover{text-decoration:underline;text-underline-offset:4px;transform:translateY(calc(var(--s)*-1))}.ls .go:not(:disabled):active{transform:translateY(var(--s))}
.ls .go:disabled{background:#4a342a;box-shadow:inset 0 calc(var(--s)*-1) 0 #33231c;color:#d3b88e;cursor:default}.ls .go.alt{background:#6e4a34;box-shadow:inset 0 calc(var(--s)*-1) 0 #4a342a}
.ls .go.grow2{flex:2}.ls .chip:disabled{opacity:.45;cursor:default}.ls .chip[aria-pressed=true]{background:var(--ink);color:var(--cream);box-shadow:none}.ls .chip{justify-content:center;max-width:none}.ls h1:focus-visible{outline:0}.ls .chips.sm .chip{font-size:24px;padding:6px 10px 9px;flex-basis:64px}
.ls .fx{border:var(--s) solid var(--line);background:#fffaf0;padding:14px 10px;text-align:center;overflow-x:auto;font:27px/1.7 Georgia,"Times New Roman",serif}
.ls .sy{font:inherit;color:#8a3212;background:none;padding:2px 3px;min-width:26px;min-height:44px;text-decoration:underline dotted 2px;text-underline-offset:7px}.ls .sy:hover{background:var(--cream)}.ls .sy[aria-pressed=true]{background:var(--glow);color:var(--ink)}
.ls .fr{display:inline-grid;vertical-align:middle;text-align:center}.ls .fr>:first-child{border-bottom:2px solid var(--ink);padding:0 6px}.ls .fr>:last-child{padding:0 6px}
.ls .rt{display:inline-flex;align-items:stretch;vertical-align:middle}.ls .rt>i{display:block;width:18px;flex:none}.ls .rt>i svg{width:100%;height:100%;display:block}.ls .rt>span{border-top:2px solid var(--ink);padding:0 4px}
.ls sup,.ls sub{font-size:.66em;line-height:0}
.ls .mx{display:inline-grid;gap:0 14px;vertical-align:middle;margin:3px 4px;padding:3px 11px;border:solid var(--ink);border-width:0 3px;position:relative;text-align:right;font-family:VT323,monospace;line-height:1.15}.ls .mx:before,.ls .mx:after{content:"";position:absolute;top:0;bottom:0;width:7px;border:solid var(--ink);border-width:3px 0}.ls .mx:before{left:0}.ls .mx:after{right:0}
.ls .mx>*{padding:0 3px;min-width:1.1em}.ls .mx .on{background:var(--glow)}.ls .mx .dim{background:#f3dcae}.ls .mx .gap{color:#a84a28}.ls .mx.big{font-size:30px;gap:4px 8px;padding:6px 14px}.ls .mx.big>button{min-width:52px;height:44px;background:var(--cream);border:2px solid var(--pale);text-align:center}.ls .mx.big>button:hover{background:#fff3da}.ls .mx.big>.hit{background:var(--glow)!important}
.ls .eq{display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:4px 6px;padding:12px 8px;border:var(--s) solid var(--line);background:#fffaf0;font-size:26px}
.ls .lines{border:var(--s) solid var(--line);background:var(--cream)}.ls .lines>p{padding:7px 12px;border-bottom:2px solid var(--pale)}.ls .lines>p:last-child{border:0}.ls .lines>p.new{background:#fff3da}
.ls .plot{border:var(--s) solid var(--line);background:#fffaf0;padding:4px}.ls .plot svg{display:block;width:100%;height:auto;max-height:46vh;margin:auto;touch-action:pan-y}.ls .plot text{font:17px VT323,monospace;fill:var(--ink)}.ls .plot .drag{cursor:grab;touch-action:none}.ls .plot [tabindex]:focus-visible{outline:3px solid #a84a28}
.ls label.sl{display:grid;gap:0;font:400 24px/1 var(--head)}.ls label.sl span{display:flex;justify-content:space-between;gap:10px}
.ls input[type=range]{-webkit-appearance:none;appearance:none;width:100%;height:44px;margin:0;padding:0;border:0;background:none;cursor:pointer}
.ls input[type=range]::-webkit-slider-runnable-track{height:12px;background:var(--pale);border:var(--s) solid var(--line)}.ls input[type=range]::-moz-range-track{height:6px;background:var(--pale);border:var(--s) solid var(--line)}
.ls input[type=range]::-webkit-slider-thumb{-webkit-appearance:none;width:26px;height:34px;margin-top:-14px;background:#a84a28;border:var(--s) solid var(--line);border-radius:0}.ls input[type=range]::-moz-range-thumb{width:20px;height:28px;background:#a84a28;border:var(--s) solid var(--line);border-radius:0}
.ls .hood{border:var(--s) dashed var(--soft);padding:10px 12px}.ls .hood b{font:400 26px/1 var(--head);display:block;margin-bottom:4px}.ls .link{background:none;text-decoration:underline;text-underline-offset:4px;min-height:44px;text-align:left;padding:4px 0;font:400 25px/1 var(--head);color:#8a3212;align-self:start}
.ls .cite{border-left:8px solid var(--glow);background:#fffaf0;padding:10px 14px}.ls .cite q{quotes:"“" "”";font:20px/1.35 Georgia,"Times New Roman",serif;display:block;margin-bottom:6px}.ls .cite b{font:400 26px/1 var(--head);display:block;margin-bottom:6px}
.ls .big{font:400 38px/1 var(--head)}.ls .stats{display:grid;grid-template-columns:repeat(auto-fit,minmax(110px,1fr));gap:10px}.ls .stats>div{border:var(--s) solid var(--line);background:var(--cream);padding:8px 12px 10px}.ls .stats b{display:block;font:400 34px/1 var(--head);color:#8f3c1f}
.ls .bins.b1{grid-template-columns:1fr}.ls .bins p+p{border-top:2px solid var(--pale)}
.ls .kv td,.ls .kv th{height:auto}.ls .kv{table-layout:auto}
@media(max-width:480px){.ls .fx{font-size:23px;padding:12px 4px}.ls .fx.long{font-size:18.5px}.ls .fx.long .sy{padding:2px 1px;min-width:0}.ls .mx{gap:0 8px;padding:3px 8px;margin:3px 1px}.ls .eq{font-size:23px;gap:4px 3px;padding:12px 2px}}
@media(max-width:359px),(max-height:700px) and (max-width:899px){.ls .pic{height:216px}.ls h1{font-size:32px}.ls{font-size:21px}}
@media(min-width:900px){.ls{--s:4px;display:grid;grid-template:auto 1fr auto/minmax(0,1fr) minmax(0,600px);font-size:24px}
 .ls .pic{grid-area:1/1/4/2;height:100dvh;margin-bottom:-100dvh;position:sticky;top:0}.ls .bar{grid-area:1/2;padding:10px 28px}.ls .page{grid-area:2/2;padding:26px 28px;gap:16px;border-left:var(--s) solid var(--line)}.ls .foot{grid-area:3/2;padding:14px 28px;border-left:var(--s) solid var(--line)}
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
const DIG=['757','262','717','717','557','747','747','711','757','757'].map((_,i)=>['757 757'][0]&&[[7,5,5,5,7],[2,6,2,2,7],[7,1,7,4,7],[7,1,7,1,7],[5,5,7,1,1],[7,4,7,1,7],[7,4,7,5,7],[7,1,1,2,2],[7,5,7,5,7],[7,5,7,1,7]][i]);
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
 // a person, drawn with the same art as the player's own character (character.js). x is the left side of the body, b the ground, t makes them breathe and blink.
 // o is a look like the ones people make themselves, and n puts a number on the shirt
 const person=(x,b,o,t=0)=>{const{n,...look}=o,X=Math.round(x)-7,Y=Math.round(b)-41,low=Math.floor(t/6)%2;g.drawImage(PIXEL.sprite(look,{blink:t%27===0,breathe:!!low}),X,Y);
  if(n){const s=String(n),w=s.length*4-1;[...s].forEach((d,i)=>digit(+d,X+14-Math.ceil(w/2)+i*4,Y+27+low,'#fff6e0'))}};
 const house=(x,b,f)=>{box(x,b-22,28,22,f);for(let i=0;i<9;i++){px(x-2+i,b-22-i,32-2*i,1,O);if(i<8)px(x-1+i,b-22-i,30-2*i,1,'#4a5068')}box(x+11,b-10,6,10,'#5b3a26');for(const k of[3,19]){box(x+k,b-17,6,6,'#f0b45a')}box(x+11,b-19,6,6,'#f0b45a')};
 return{g,px,box,digit,back,bench,lamp,plant,sign,arrow,person,house,glow};
}
const P=(rows,f)=>`<svg viewBox="0 0 ${rows[0].length} ${rows.length}" shape-rendering="crispEdges" aria-hidden="true">${rows.map((r,y)=>[...r].map((k,x)=>k==='.'?'':`<rect x="${x}" y="${y}" width="1" height="1" fill="${f[k]}"/>`).join('')).join('')}</svg>`;
const IC={yes:P(['.......','......#','.....##','#...##.','##.##..','.###...','..#....'],{'#':'#2a1813'}),no:P(['##...##','###.###','.#####.','..###..','.#####.','###.###','##...##'],{'#':'#2a1813'}),
 seed:P(['...oo..','..oaao.','.oabao.','oabaao.','oaaaao.','.oaao..','..oo...'],{o:'#8f5c37',a:'#f0b45a',b:'#fff0c0'}),
 pause:P(['##.##','##.##','##.##','##.##','##.##'],{'#':'#d3b88e'}),play:P(['##...','####.','#####','####.','##...'],{'#':'#d3b88e'})};
// The people in the lessons. The numbers are places in the lists of PIXEL.SLOTS.
const FOLK=[
 {skin:2,hair:3,hairC:0,eyes:0,eyesC:1,shirt:9,jacket:0,pants:0,shoes:0,dyes:{shirt:1}},
 {skin:5,hair:1,hairC:1,eyes:0,eyesC:2,shirt:0,jacket:3,pants:1,shoes:1,dyes:{shirt:3,jacket:0}},
 {skin:1,hair:7,hairC:4,eyes:0,eyesC:3,shirt:2,jacket:0,pants:5,shoes:3,dyes:{pants:7}},
 {skin:7,hair:5,hairC:2,eyes:2,eyesC:2,shirt:1,jacket:7,pants:3,shoes:7,dyes:{shirt:4,jacket:6}},
 {skin:3,hair:0,hairC:3,eyes:0,eyesC:5,shirt:4,jacket:0,pants:1,shoes:5,face:1,extra:7,dyes:{shirt:3}},
 {skin:0,hair:2,hairC:7,eyes:2,eyesC:0,shirt:3,jacket:9,pants:4,shoes:7,dyes:{shirt:3,jacket:8}},
 {skin:4,hair:4,hairC:1,eyes:0,eyesC:1,shirt:0,jacket:6,pants:0,shoes:3,head:2,dyes:{jacket:4}},
 {skin:2,hair:12,hairC:6,eyes:0,eyesC:4,shirt:4,jacket:10,pants:1,shoes:0,face:1,dyes:{shirt:3,jacket:2}}
];
// ---------- building blocks for lesson pages ----------
const UI={
 // a fraction, a root, and a symbol that explains itself when tapped
 fr:(a,b)=>`<span class="fr"><span>${a}</span><span>${b}</span></span>`,
 rt:a=>`<span class="rt"><i><svg viewBox="0 0 18 40" preserveAspectRatio="none" aria-hidden="true"><path d="M1 24l4-3 6 17L17 1" fill="none" stroke="#2a1813" stroke-width="2" vector-effect="non-scaling-stroke"/></svg></i><span>${a}</span></span>`,
 sy:(k,t)=>`<button type="button" class="sy" data-y="${k}">${t}</button>`,
 // a matrix; o.on marks cells, o.btn turns them into buttons
 mat(rows,o={}){const on=o.on||(()=>'');return`<span class="mx ${o.btn?'big':''}" ${o.btn?'':`role="img" aria-label="Matrix. ${rows.map((r,i)=>`Row ${i+1}: ${r.map(v=>v==='?'?'blank':v).join(', ')}`).join('. ')}"`} style="grid-template-columns:repeat(${rows[0].length},auto)">${rows.flatMap((r,i)=>r.map((v,j)=>{const c=[on(i,j)||'',v==='?'?'gap':''].join(' ').trim();return o.btn?`<button type="button" class="${c}" data-cell="${i},${j}" aria-label="Row ${i+1}, column ${j+1}: ${v}">${v}</button>`:`<span class="${c}">${v}</span>`})).join('')}</span>`},
 // axes for a small chart. X and Y turn data into places in the picture.
 plot(o){const w=o.w||340,h=o.h||230,L=o.yl?46:o.yt?30:14,B=o.xl?44:26,T=10,R=12,X=v=>L+(v-o.x[0])/(o.x[1]-o.x[0])*(w-L-R),Y=v=>h-B-(v-o.y[0])/(o.y[1]-o.y[0])*(h-B-T);
  const ax=o.bare?'':`<path d="M${L} ${T}V${h-B}H${w-R}" fill="none" stroke="#2a1813" stroke-width="2"/>`+(o.xt||[]).map(v=>`<path d="M${X(v)} ${h-B}v5" stroke="#2a1813" stroke-width="2"/><text x="${X(v)}" y="${h-B+19}" text-anchor="middle">${v}</text>`).join('')+(o.yt||[]).map(v=>`<path d="M${L} ${Y(v)}h-5" stroke="#2a1813" stroke-width="2"/><text x="${L-8}" y="${Y(v)+5}" text-anchor="end">${v}</text>`).join('')
   +(o.xl?`<text x="${(L+w-R)/2}" y="${h-5}" text-anchor="middle">${o.xl}</text>`:'')+(o.yl?`<text transform="translate(13 ${(T+h-B)/2}) rotate(-90)" text-anchor="middle">${o.yl}</text>`:'');
  return{X,Y,x:p=>o.x[0]+(p-L)/(w-L-R)*(o.x[1]-o.x[0]),y:p=>o.y[0]+(h-B-p)/(h-B-T)*(o.y[1]-o.y[0]),svg:(body,say)=>`<div class="plot"><svg viewBox="0 0 ${w} ${h}" role="group" aria-label="${say||''}">${ax}${body}</svg></div>`}},
 // a plant seen from far away, as a dot in a chart
 dot:(x,y,c='#6f8a3a',a='')=>`<g ${a} transform="translate(${Math.round(x)} ${Math.round(y)})" shape-rendering="crispEdges"><path d="M-3-7h6v2h2v2h2v6h-2v2h-2v2h-6v-2h-2v-2h-2v-6h2v-2h2z" fill="#1d1210"/><path d="M-3-5h6v2h2v6h-2v2h-6v-2h-2v-6h2z" fill="${c}"/><path d="M-3-5h4v2h-4z" fill="#ffffff66"/></g>`,
 // lets people drag the things marked data-p, or move them with the arrow keys
 drag(svg,pl,step,move){let p=null;const at=e=>{const q=new DOMPoint(e.clientX,e.clientY).matrixTransform(svg.getScreenCTM().inverse());return[pl.x(q.x),pl.y(q.y)]};
  svg.addEventListener('touchstart',e=>{if(e.target.closest('[data-p]'))e.preventDefault()},{passive:false}); // a finger on a plant moves the plant, not the page
  svg.addEventListener('pointerdown',e=>{const g=e.target.closest('[data-p]');if(!g)return;p=+g.dataset.p;svg.setPointerCapture(e.pointerId);e.preventDefault();g.focus({preventScroll:true})});
  svg.addEventListener('pointermove',e=>{if(p!==null)move(p,...at(e))});for(const k of['pointerup','pointercancel'])svg.addEventListener(k,()=>p=null);
  svg.addEventListener('keydown',e=>{const g=e.target.closest('[data-p]'),d={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,1],ArrowDown:[0,-1]}[e.key];if(g&&d){e.preventDefault();move(+g.dataset.p,null,null,d[0]*step,d[1]*step)}})},
 mean:a=>a.reduce((s,v)=>s+v,0)/a.length,
 cov(a,b){const m=UI.mean(a),n=UI.mean(b);return a.reduce((s,v,i)=>s+(v-m)*(b[i]-n),0)/(a.length-1)},
 r(a,b){const d=Math.sqrt(UI.cov(a,a)*UI.cov(b,b));return d?UI.cov(a,b)/d:0},
 // 0.70 as .70, with a real minus sign
 num:(v,d=2,lead=true)=>{const s=Math.abs(v).toFixed(d);return(v<0&&+s?'−':'')+(lead?s:s.replace(/^0/,''))},
 normal(){return Math.sqrt(-2*Math.log(1-Math.random()))*Math.cos(2*Math.PI*Math.random())},
 word:(b,t)=>`<div class="word"><b>${b}</b>${t}</div>`,
 one:v=>U.num(v,1),lim:(v,a,b)=>Math.max(a,Math.min(b,v)),
 // a line of matrices and signs, buttons, number boxes, a slider and a table
 eq:(...a)=>`<div class="eq">${a.map(x=>x[0]==='<'?x:`<span>${x}</span>`).join('')}</div>`,
 chips:(a,c='')=>`<div class="chips ${c}">${a.join('')}</div>`,
 chip:(d,t,on)=>`<button type="button" class="chip" ${d} ${on===undefined?'':`aria-pressed="${!!on}"`}>${t}</button>`,
 stats:(...a)=>`<div class="stats">${a.map(([t,v])=>`<div>${t}<b>${v}</b></div>`).join('')}</div>`,
 slide:(id,t,a,b,st,v,show)=>`<label class="sl" for="${id}"><span>${t}<b id="${id}-v">${show}</b></span><input type="range" id="${id}" min="${a}" max="${b}" step="${st}" value="${v}"></label>`,
 tbl:(head,rows,now)=>`<div class="book"><table class="kv"><thead><tr>${head.map(h=>`<th><span>${h}</span></th>`).join('')}</tr></thead><tbody>${rows.map((r,i)=>`<tr>${r.map((v,j)=>j?`<td class="${now&&now[0]===i&&now[1]===j?'now':''}"><span>${v}</span></td>`:`<th><span>${v}</span></th>`).join('')}</tr>`).join('')}</tbody></table></div>`,
 // a chart that remembers its size (p.o), words below its axis, a straight line a + bx that stays inside it, and dots
 chart:o=>({...U.plot(o),o}),
 under:(p,a)=>a.map(([x,t])=>`<text x="${p.X(x)}" y="${p.Y(p.o.y[0])+19}" text-anchor="middle">${t}</text>`).join(''),
 line(p,a,b,col='#a84a28',dash=''){const{x:[l,r],y:[lo,hi]}=p.o;let s=l,e=r;if(b){const u=(lo-a)/b,v=(hi-a)/b;s=Math.max(l,Math.min(u,v));e=Math.min(r,Math.max(u,v))}else if(a<lo||a>hi)return'';return s<e?`<path d="M${p.X(s)} ${p.Y(a+b*s)}L${p.X(e)} ${p.Y(a+b*e)}" stroke="${col}" stroke-width="4" fill="none" stroke-dasharray="${dash}"/>`:''},
 dots:(p,v,c='#6f8a3a')=>v.map(([x,y])=>U.dot(p.X(x),p.Y(y),c)).join(''),
 // each miss as a real square between the plant and the line
 misses:(p,v,a,b)=>v.map(([x,y])=>{const h=a+b*x,s=Math.abs(p.Y(y)-p.Y(h)),l=p.X(x)+s>p.X(p.o.x[1])?p.X(x)-s:p.X(x);return s>1?`<rect x="${l}" y="${Math.min(p.Y(y),p.Y(h))}" width="${s}" height="${s}" fill="#d0562f" fill-opacity=".32" stroke="#8f3219" stroke-width="1.5"/>`:''}).join(''),
 // a diagram with arrows. n: {id:[text, x, y, {oval, on, c}]}, | starts a new line. a: [[from, to, {t: text on it, c: color, w: width, dash, bend, both}]]
 net(o){const N={},w=o.w||340,h=o.h||180;for(const[k,[t,x,y,q={}]]of Object.entries(o.n)){const L=t.split('|'),W=Math.max(46,Math.max(...L.map(s=>s.replace(/<[^>]*>/g,'').length))*7.2+(q.oval?30:18)),H=L.length*18+(q.oval?20:14);N[k]={L,x,y,q,W,H}}
  const edge=(n,dx,dy)=>{const s=n.q.oval?1/Math.hypot(dx/(n.W/2),dy/(n.H/2)):Math.min(dx?n.W/2/Math.abs(dx):9e9,dy?n.H/2/Math.abs(dy):9e9);return[n.x+dx*s,n.y+dy*s]};
  const head=(x,y,dx,dy,c)=>{const l=Math.hypot(dx,dy),u=dx/l,v=dy/l;return`<path d="M${x} ${y}L${x-u*12-v*6} ${y-v*12+u*6}L${x-u*12+v*6} ${y-v*12-u*6}z" fill="${c}"/>`};
  const arrows=(o.a||[]).map(([f,t,q={}])=>{const A=N[f],Z=N[t],c=q.c||'#2a1813',b=q.bend||0,l=Math.hypot(Z.x-A.x,Z.y-A.y),mx=(A.x+Z.x)/2+(Z.y-A.y)/l*b*2,my=(A.y+Z.y)/2-(Z.x-A.x)/l*b*2,p=edge(A,mx-A.x,my-A.y),e=edge(Z,mx-Z.x,my-Z.y),dx=e[0]-mx,dy=e[1]-my,d=Math.hypot(dx,dy)||1,s=[e[0]-dx/d*(q.none?0:8),e[1]-dy/d*(q.none?0:8)],lx=(p[0]+e[0])/4+mx/2,ly=(p[1]+e[1])/4+my/2;
   return`<path d="M${p}Q${mx} ${my} ${s}" fill="none" stroke="${c}" stroke-width="${q.w||3}" stroke-dasharray="${q.dash||''}"/>${q.none?'':head(...e,dx,dy,c)}${q.both?head(...p,p[0]-mx,p[1]-my,c):''}${q.t!==undefined?`<rect x="${lx-String(q.t).length*3.8-3}" y="${ly-10}" width="${String(q.t).length*7.6+6}" height="19" fill="#fffaf0"/><text x="${lx}" y="${ly+5}" text-anchor="middle" style="fill:${c};font-size:19px">${q.t}</text>`:''}`}).join('');
  const nodes=Object.values(N).map(({L,x,y,q,W,H})=>(q.oval?`<ellipse cx="${x}" cy="${y}" rx="${W/2}" ry="${H/2}" fill="${q.on?'#f0b45a':q.c||'#dbe8cf'}" stroke="#1d1210" stroke-width="3"/>`:`<rect x="${x-W/2}" y="${y-H/2}" width="${W}" height="${H}" fill="${q.on?'#f0b45a':q.c||'#f6e8cc'}" stroke="#1d1210" stroke-width="3"/>`)+L.map((s,i)=>`<text x="${x}" y="${y+5+(i-(L.length-1)/2)*18}" text-anchor="middle">${s}</text>`).join('')).join('');
  const say=o.say||(o.a||[]).map(([f,t,q={}])=>`${N[f].L.join(' ')} ${q.none?'and':q.both?'goes with':'points to'} ${N[t].L.join(' ')}${q.t!==undefined?', '+q.t:''}`).join('. ');
  return`<div class="plot"><svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${say.replace(/<[^>]*>/g,'').replace(/"/g,'')}">${arrows}${nodes}</svg></div>`},
 // sliders that redraw a picture while they move: l = [[id, key in c], …], draw() fills the page, done() runs when a slider stops
 live(K,root,c,l,draw,done,say=U.one){for(const[id,k]of l){const e=root.querySelector('#'+id);if(!e)return;e.addEventListener('input',()=>{c[k]=Math.round(+e.value*100)/100;root.querySelector(`#${id}-v`).textContent=say(c[k]);draw()});e.addEventListener('change',done)}},
 // the best line through some points: start, slope, what is left over, and the standard error of the slope
 fit(v){const a=v.map(q=>q[0]),b=v.map(q=>q[1]),xx=U.cov(a,a)*(v.length-1),k=U.cov(a,b)/U.cov(a,a),i=U.mean(b)-k*U.mean(a),ss=v.reduce((s,[x,y])=>s+(y-i-k*x)**2,0);return{a:i,b:k,ss,se:Math.sqrt(ss/(v.length-2)/xx)}}
};
// Steps that several lessons use. Each one says what it shows, what a tap does and when people can go on.
const U=UI;
const KINDS={
 // s.f formula, s.y its symbols, s.ex a worked example line by line, s.hood the longer reason
 math:{ok:()=>true,
  html(K,s){const c=K.st(s),i=K.S.c.y||{},k=s._i,y=i[k],n=c.n||1,open=i['h'+k];
   return`<div class="fx ${s.long?'long':''}">${y?s.f.replaceAll(`data-y="${y}"`,`data-y="${y}" aria-pressed="true"`):s.f}</div><div class="word" role="status">${y?`<b>${s.y[y][0]}</b>${s.y[y][1]}`:'<b>Tap a symbol</b>Each red part of the formula tells you what it means.'}</div>`
   +`<p class="tag">${s.et||'With numbers'}</p><div class="lines">${s.ex.slice(0,n).map((l,j)=>`<p class="${j&&j===n-1?'new':''}">${l}</p>`).join('')}</div>${n<s.ex.length?'<div class="chips"><button type="button" class="chip" data-line="1">Show the next step</button></div>':''}`
   +(s.hood?`<button type="button" class="link" data-hood="1" aria-expanded="${!!open}">${open?'Close the hood':'Look under the hood'}</button>${open?`<div class="hood"><b>${s.hood[0]}</b>${s.hood[1]}</div>`:''}`:'')},
  click(K,d,s){const c=K.st(s);if(d.line){c.n=(c.n||1)+1;return c.n<s.ex.length?'[data-line]':0}}},
 // cards that belong into two to four trays
 sort:{ok:(K,s)=>(K.st(s).n||0)>=s.cards.length,
  html(K,s){const c=K.st(s),n=c.n||0,q=s.cards[n],bin=b=>s.cards.slice(0,n).filter(x=>x[1]===b).map(x=>`<p>${x[0]}</p>`).join('');
   return(q?`<p class="tag">${q[0]}</p><div class="chips">${s.bins.map((b,i)=>`<button type="button" class="chip" data-b="${i}">${b}</button>`).join('')}</div>`:'')+(c.say?K.fb(c.say[0],c.say[0]?`Yes: ${s.cards[n-1][0]}`:'Not quite',c.say[1]):'')
   +`<div class="bins ">${s.bins.map((b,i)=>`<div><b>${b}</b>${bin(i)}</div>`).join('')}</div>${q?'':s.after||''}`},
  click(K,d,s){if(d.b===undefined)return;const c=K.st(s),q=s.cards[c.n||0],ok=q[1]===+d.b;c.say=[ok,ok?q[2]:q[3]||s.hint[q[1]]];if(ok)c.n=(c.n||0)+1;return c.n<s.cards.length||!ok?`[data-b="${d.b}"]`:0}},
 // blanks that get filled one after the other: s.show(answers so far, number of the blank)
 fill:{ok:(K,s)=>(K.st(s).n||0)>=s.tasks.length,
  html(K,s){const c=K.st(s),n=c.n||0,q=s.tasks[n];return s.show(s.tasks.slice(0,n).map(x=>x.a),n)+(q?`<p class="tag">${q.q}</p><div class="chips">${q.o.map((v,i)=>`<button type="button" class="chip" data-v="${i}">${v}</button>`).join('')}</div>`:'')+(c.say?K.fb(c.say[0],c.say[0]?'Yes':'Not quite',c.say[1]):'')+(q?'':s.after||'')},
  click(K,d,s){if(d.v===undefined)return;const c=K.st(s),q=s.tasks[c.n||0],ok=q.o[+d.v]===q.a;c.say=[ok,ok?q.yes:q.no];if(ok)c.n=(c.n||0)+1;return c.n<s.tasks.length||!ok?`[data-v="${d.v}"]`:0}}
};
// ---------- engine ----------
function start(def,el,api={},saved){
 if(!document.getElementById('ls-css')){const s=document.createElement('style');s.id='ls-css';s.textContent=CSS;document.head.append(s)}
 const {STEPS,scene,end}=def,custom={...KINDS,...def.custom},ASK=STEPS.filter(s=>s.id);
 const fresh=()=>({i:0,pick:null,done:false,res:{},queue:null,got:0,paid:0,c:{}});
 let S=saved&&saved.c?saved:fresh(),calm=matchMedia('(prefers-reduced-motion:reduce)').matches,tick=0;
 const off=new AbortController();
 el.innerHTML='<div class="ls"><div class="bar"><div class="prog" role="progressbar" aria-label="Lesson progress" aria-valuemin="0"></div><div class="seeds"></div></div><div class="pic"><canvas role="img"></canvas><button class="still" type="button"></button></div><div class="page"></div><div class="foot"></div></div>';
 const $=q=>el.querySelector(q),cv=$('canvas'),art=Art(cv),base=document.createElement('canvas'),bart=Art(base);
 const cur=()=>S.queue?S.i<S.queue.length?{...STEPS.find(s=>s.id===S.queue[S.i]),second:true}:{k:'end',pic:'end'}:STEPS[S.i];
 const askOf=s=>s.second?s.v:s,picOf=s=>s.second?s.v.pic:s.pic;
 STEPS.forEach((s,i)=>s._i=i);
 let W=0,H=0,key='';
 function paint(){
  const r=$('.pic').getBoundingClientRect();if(!r.width)return;
  const z=r.width>=900?6:r.width>=480&&r.height>=520?r.height>=800&&r.width>=620?6:5:3;
  const w=Math.ceil(r.width/z),h=Math.ceil(r.height/z);
  if(w!==W||h!==H){W=w;H=h;for(const c of[cv,base]){c.width=W;c.height=H}cv.style.width=W*z+'px';cv.style.height=H*z+'px';key=''}
  if(key!=='k'){bart.back(W,H);key='k'}
  art.g.drawImage(base,0,0);
  for(let i=0;i<W*H/420;i++){const sp=.35+rnd(i+3)*.4,y=(rnd(i)*H+tick*sp)%(H-13);art.px((rnd(i+40)*W+Math.sin(tick/14+i)*2+W)%W,y,1,1,rnd(i+3)>.5?'#f6e8cc':'#a9afbd')}
  const k=cur(),c={W,H,B:H-13,t:tick,S,cur:k},own=LessonKit.picture?.get(def.id,k.k==='end'?'end':k.id?k.id+(k.second?'v':''):'#'+k._i);cv.setAttribute('aria-label',(own?LessonKit.picture.draw(art,own,c):scene(art,picOf(k),c))||'A greenhouse at night');
 }
 const pay=(id,kind)=>{const n=api.award?.({id:def.id+'/'+id,kind});if(typeof n==='number'){S.got+=n;return n}return 0};
 const more=()=>{const n=api.left?.()||0;return n>0?`<p class="note">${n} seeds are still waiting here. To collect them, play again and answer every question right the first time.</p>`:''};
 const plus=n=>n?`<span>+${n} seeds</span>`:'';
 const table=(t,o={})=>{const cell=(tag,r,c,v)=>{const hit=o.hit&&(o.hit[0]===r&&o.hit[1]===c||o.hit[0]===r&&c>=0&&o.hit[1]===-1||o.hit[1]===c&&r>=0&&o.hit[0]===-1);const a=o.tap&&!(r===-1&&c===-1);const cl=[hit?'hit':'',o.now&&o.now[0]===r&&o.now[1]===c?'now':''].join(' ').trim();return`<${tag}${tag==='th'?` scope="${r<0?'col':'row'}"`:''} class="${cl}">${a?`<button type="button" data-cell="${r},${c}">${v}</button>`:`<span>${v}</span>`}</${tag}>`};
  return`<div class="book"><table><thead><tr>${t.head.map((h,c)=>cell('th',-1,c-1,h)).join('')}</tr></thead><tbody>${t.rows.map((r,i)=>`<tr>${r.map((v,c)=>cell(c?'td':'th',i,c-1,v)).join('')}</tr>`).join('')}</tbody></table></div>`};
 const K={get S(){return S},table,paint:()=>paint(),st:s=>S.c['s'+STEPS.indexOf(s)]??={},ready(){const b=$('[data-a=next]'),s=cur();if(b&&custom[s.k])b.disabled=!custom[s.k].ok(K,s)},redraw:q=>{draw();const t=q&&$(q);if(t)t.focus({preventScroll:true})},fb:(ok,title,t,n)=>`<div class="fb ${ok?'':'n'}" role="status"><b>${title}${plus(n)}</b><p>${t}</p></div>`};
 function page(s){
  if(s.k==='end')return`<h1 tabindex="-1">${end.h}</h1>${end.t}${end.paper?`<div class="cite"><b>How it looks in a paper</b><q>${end.paper[0]}</q>${end.paper[1]}</div>`:''}<ul class="res">${ASK.map(x=>`<li><span>${x.name}</span><span>${{1:'Right first time',2:'Right on second look',0:'Worth another look'}[S.res[x.id]]}</span></li>`).join('')}</ul>${S.got?`<div class="word"><b>You collected ${S.got} seeds</b>${S.paid?`${S.paid} of them are for finishing the lesson.`:''}</div>`:''}${more()}${end.note?`<p class="note">${end.note}</p>`:''}`;
  const a=askOf(s);let h=(s.second?`<p class="tag">Second look: ${s.name}</p>`:'')+`<h1 tabindex="-1">${a.h}</h1>${typeof a.t==='function'?a.t(S):a.t||''}${a.table?table(a.table):''}`;
  if(custom[s.k])return h+custom[s.k].html(K,s);
  if(a.o){h+=`<div class="opts">${a.o.map(([t,ok],i)=>`<button type="button" class="opt ${S.done?ok?'right':S.pick===i?'wrong':'':S.pick===i?'pick':''}" data-o="${i}" aria-pressed="${S.pick===i}" ${S.done?'disabled':''}><span>${t}</span>${S.done?ok?IC.yes:S.pick===i?IC.no:'':''}</button>`).join('')}</div>`;if(S.done)h+=K.fb(a.o[S.pick][1],a.o[S.pick][1]?'That’s right':'Not quite',a.o[S.pick][2],S.last)}
  return h}
 function foot(s){
  if(s.k==='end')return`${api.next?'<button type="button" class="go" data-a="on">Next lesson</button>':''}${api.exit?`<button type="button" class="go ${api.next?'alt':''}" data-a="exit">${api.next?'Greenhouse':'Back to the greenhouse'}</button>`:''}${api.next?'':'<button type="button" class="go alt" data-a="again">Start again</button>'}`;
  if(custom[s.k])return`<button type="button" class="go" data-a="next" ${custom[s.k].ok(K,s)?'':'disabled'}>Continue</button>`;
  if(s.k==='intro')return`<button type="button" class="go" data-a="next">${s.go}</button>`;
  return S.done?'<button type="button" class="go" data-a="next">Continue</button>':`<button type="button" class="go" data-a="check" ${S.pick===null?'disabled':''}>Check</button>`}
 function draw(isNew){const s=cur(),all=STEPS.length+(S.queue?.length||0),at=S.queue?STEPS.length+S.i:S.i,p=$('.prog');
  p.innerHTML=Array.from({length:all},(_,i)=>`<i class="${i<at?'on':''}"></i>`).join('');p.setAttribute('aria-valuemax',all);p.setAttribute('aria-valuenow',at);p.setAttribute('aria-valuetext',at>=all?'Finished':`Step ${at+1} of ${all}`);
  $('.seeds').innerHTML=IC.seed+`<span>${S.got} seeds</span>`;$('.page').innerHTML=page(s);$('.foot').innerHTML=foot(s);custom[s.k]?.mount?.(K,$('.page'),s);paint();
  if(isNew){el.scrollIntoView({block:'start'});$('h1').focus({preventScroll:true})}}
 function still(){const b=$('.still');b.innerHTML=calm?IC.play:IC.pause;b.setAttribute('aria-label',calm?'Play animation':'Pause animation')}
 function next(){S.i++;S.pick=null;S.done=false;S.last=0;if(!S.queue&&S.i>=STEPS.length){S.queue=ASK.filter(x=>!S.res[x.id]).map(x=>x.id);S.i=0}if(cur().k==='end')S.paid=pay('lesson','lesson');draw(true)}
 function check(){const s=cur(),ok=!!askOf(s).o[S.pick][1];S.done=true;S.last=ok?pay(s.id,s.second?'second':'first'):0;S.res[s.id]=ok?s.second?2:1:0;draw();$('.fb').scrollIntoView({block:'nearest'});$('[data-a=next]').focus({preventScroll:true})}
 el.addEventListener('click',e=>{const b=e.target.closest('button');if(!b||b.disabled)return;const d=b.dataset,s=cur();
  if(b.classList.contains('still')){calm=!calm;still()}
  else if(d.y!==undefined||d.hood!==undefined){const c=S.c.y??={},k=STEPS.indexOf(s);if(d.hood!==undefined)c['h'+k]=!c['h'+k];else c[k]=c[k]===d.y?null:d.y;draw();$(d.hood!==undefined?'[data-hood]':`[data-y="${d.y}"]`).focus({preventScroll:true});if(d.y!==undefined&&c[k])$('.word[role]')?.scrollIntoView({block:'nearest'})}
  else if(d.o!==undefined){S.pick=+d.o;draw();$(`[data-o="${d.o}"]`).focus({preventScroll:true})}
  else if(d.a==='next')next();else if(d.a==='check')check();else if(d.a==='again'){S=fresh();draw(true)}
  else if(d.a==='exit'||d.a==='on'){stop();api.exit(d.a==='on')}
  else if(custom[s.k]?.click){const f=custom[s.k].click(K,d,s);if(f===false)return;draw();const t=$(f||'[data-a=next]');if(t&&!t.disabled)t.focus({preventScroll:true});$('.fb')?.scrollIntoView({block:'nearest'})}
 },{signal:off.signal});
 const ro=new ResizeObserver(paint);ro.observe($('.pic'));
 const timer=setInterval(()=>{if(!calm&&!document.hidden){tick++;paint()}},160);
 function stop(){clearInterval(timer);ro.disconnect();off.abort()}
 still();draw();
 return{stop,snapshot:()=>S};
}
window.LessonKit={ui:UI,add(def){(window.LESSONS??={})[def.id]={title:def.title,max:20+5*def.STEPS.filter(s=>s.id).length,start:(el,api,saved)=>start(def,el,api,saved)}},Art,folk:FOLK};
})();
