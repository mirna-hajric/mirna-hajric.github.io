// The scene: landscape, greenhouse, placed items, the walking player, weather and light.
// Item positions are measured from the middle of the greenhouse (x) and from the top of the floor (y, negative is up).
window.WORLD=(()=>{
const {Px,ramp,mix,sprite,W,H}=PIXEL;
const BAY=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5];const bay=(x,y)=>(BAY[(y&3)*4+(x&3)]+.5)/16;
const rnd=s=>()=>{s=Math.imul(s^s>>>15,1|s);s=s+Math.imul(s^s>>>7,61|s)^s;return((s^s>>>14)>>>0)/4294967296};
const HALF=[80,112,144],WALL=84,FLOOR=38;
const SHELF=[[-68,-16,-46],[20,68,-54],[76,134,-46]],BENCH=[[16,68,-15],[-106,-76,-15],[-138,-110,-15]];
const PAL={
 night:{sky:['#0c0f15','#121925','#1b2737','#2a3a4c','#39495a'],far:['#3c465e','#30394f'],mid:['#262d40','#1f2636'],tree:['#18211f','#111917'],glass:'rgba(110,160,180,.13)',tint:'rgba(18,20,58,.27)',glow:1},
 dusk:{sky:['#2a2340','#553655','#94504f','#d07d50','#f0b468'],far:['#6a5070','#573f5e'],mid:['#453452','#3a2b45'],tree:['#2b2c30','#1f2024'],glass:'rgba(240,190,150,.13)',tint:'rgba(70,24,40,.14)',glow:.8},
 day:{sky:['#6fa9c9','#8dc0d5','#aed4dc','#cfe5df','#efeed4'],far:['#93a9b8','#7f95a8'],mid:['#6e8794','#5f7784'],tree:['#355545','#294438'],glass:'rgba(230,250,245,.2)',tint:null,glow:.45}};
const GROUND={winter:{night:['#4c556e','#414a63','#38405a'],dusk:['#b795a0','#9c7e90','#836a80'],day:['#eef2f0','#d8e2e4','#c0cfd6']},spring:{night:['#2f4a3a','#273f33','#20352c'],dusk:['#6a6a48','#58583f','#484936'],day:['#8fb866','#7ea758','#6d954c']},summer:{night:['#2c4634','#243b2c','#1d3126'],dusk:['#6a653e','#585536','#48472f'],day:['#7faa50','#6f9945','#5f873b']},autumn:{night:['#4a4034','#3f362d','#342d27'],dusk:['#8a5f3c','#744f34','#5f412d'],day:['#c39a56','#ad8447','#94703c']}};
const S={canvas:null,g:null,w:0,h:0,scale:4,tod:'night',season:'winter',level:0,placed:[],look:null,mode:'home',pad:{r:0,b:0},cam:0,air:0,t:0,calm:false,sel:null,point:null,me:{x:0,y:20,tx:0,ty:20,face:1,step:0},fx:[],drops:[],paid:0,base:null,front:null,stageOf:()=>2,dryOf:()=>0};
const half=()=>HALF[S.level];
const roofTop=x=>{const u=Math.min(1,Math.abs(x)/half());return -WALL-Math.round((30+S.level*5)*(1-u**1.9))};
function sizeUp(){
 const r=S.canvas.parentElement.getBoundingClientRect(),d=window.devicePixelRatio||1;if(!r.width||!r.height)return;
 const vw=r.width-S.pad.r,vh=r.height-S.pad.b;
 const need=S.mode==='out'?150:166+S.air; // air: more sky, for the title on the welcome screen
 let k=Math.min(vw/(S.mode==='out'?120:HALF[0]*2+6),vh/need);k=Math.max(1,Math.floor(k*d)/d);
 S.scale=k;S.w=Math.ceil(r.width/k);S.h=Math.ceil(r.height/k);S.vw=vw/k;S.vh=vh/k;
 S.canvas.width=S.w;S.canvas.height=S.h;S.canvas.style.width=S.w*k+'px';S.canvas.style.height=S.h*k+'px';
 // floor height on screen, and the x of the greenhouse middle
 S.gy=Math.round(S.vh-Math.max(FLOOR+7,Math.min(S.vh*.27,S.vh>300?120:74)));S.base=null}
const cx=()=>Math.round(S.vw/2-S.cam);
function camClamp(){const m=Math.max(0,half()+8-S.vw/2);S.cam=Math.max(-m,Math.min(m,S.cam))}
function conifer(p,x,b,h,c,snow){const hw=h*.3;for(let j=0;j<h;j++){const t=j/h,layer=(t*4)%1,w=Math.max(0,Math.round(hw*(t*.62+layer*.38)));for(let i=-w;i<=w;i++){const y=b-h+j;p.fillStyle=snow&&layer<.32&&i<w*.6&&(i+j)%3?snow:i<w*.1?c[0]:c[1];p.fillRect(x+i,y,1,1)}}p.fillStyle='#2a1a16';p.fillRect(x-1,b,2,3)}
function bare(p,x,b,h,c,r){p.fillStyle=c;const br=(x0,y0,l,a,w)=>{let X=x0,Y=y0;for(let i=0;i<l;i++){p.fillRect(Math.round(X),Math.round(Y),w,1);X+=Math.sin(a);Y-=Math.cos(a)}if(l>5){br(X,Y,l*.62,a-.45-r()*.3,Math.max(1,w-1));br(X,Y,l*.6,a+.4+r()*.35,Math.max(1,w-1))}};br(x,b,h*.42,0,3)}
function paintBase(){
 const c=document.createElement('canvas');c.width=S.w;c.height=S.h;const p=c.getContext('2d'),P=PAL[S.tod],gr=GROUND[S.season][S.tod],R=rnd(7),hz=S.gy-14;
 const im=p.createImageData(S.w,S.h),sky=P.sky.map(PIXEL.hex),last=P.sky.length-1;
 for(let y=0;y<S.h;y++)for(let x=0;x<S.w;x++){const f=Math.min(.999,Math.max(0,y/(hz-8)))*last,k=Math.floor(f),q=sky[Math.min(last,k+(f-k>bay(x,y)?1:0))],i=(y*S.w+x)*4;im.data[i]=q[0];im.data[i+1]=q[1];im.data[i+2]=q[2];im.data[i+3]=255}
 p.putImageData(im,0,0);
 if(S.tod!=='day')for(let i=0;i<S.w*S.h/900;i++){p.fillStyle=R()<.3?'#fff6da':'#b9bfcc';p.fillRect(R()*S.w|0,R()*hz*.7|0,R()<.12?2:1,1)}
 if(S.tod==='night'){const mx=S.vw*(S.air?.92:.86)|0,my=S.air?S.gy-104:Math.max(16,S.h*.1)|0;for(let y=-8;y<=8;y++)for(let x=-8;x<=8;x++){if(x*x+y*y<=60&&(x-4)**2+(y+2)**2>44){p.fillStyle=x<-2?'#fff6da':'#e6dcb8';p.fillRect(mx+x,my+y,1,1)}}}
 const ridge=(amp,step,c0,off,sn)=>{const r=rnd(off);let x=-20;while(x<S.w+30){const w=step*(.7+r()*.7),h=amp*(.55+r()*.6);for(let i=-w|0;i<w;i++){const t=1-Math.abs(i)/w,top=Math.round(h*t+(r()-.5)*1.4);for(let j=0;j<top;j++){const y=hz-j,lit=i<0;p.fillStyle=sn&&j>h*.66+((i*7)%5)?(lit?mix(c0[0],'#ffffff',.3):mix(c0[1],'#ffffff',.16)):c0[lit?0:1];p.fillRect(x+w+i|0,y,1,1)}}x+=w*1.25}};
 ridge(Math.min(64,S.h*.3),42,P.far,21,1);ridge(Math.min(30,S.h*.16),30,P.mid,33,0);
 p.fillStyle=gr[2];p.fillRect(0,hz-1,S.w,S.h);
 const snow=S.season==='winter'?mix(gr[0],P.far[0],.35):null,leafc=S.season==='autumn'?[mix(P.tree[0],'#a85a28',.35),mix(P.tree[1],'#7a3c1e',.35)]:P.tree;
 for(let x=-4,r=rnd(90);x<S.w+10;x+=9+r()*12)conifer(p,x|0,hz+(r()*4|0),20+r()*18|0,[mix(P.tree[0],P.mid[0],.45),mix(P.tree[1],P.mid[1],.45)],null);
 for(let x=2,r=rnd(55);x<S.w+20;x+=22+r()*26){const b=hz+6+(r()*5|0),h=34+r()*26|0;if(r()<.24&&S.season!=='summer')bare(p,x|0,b,h,P.tree[1],r);else conifer(p,x|0,b,h,leafc,snow)}
 for(let y=hz+9;y<S.h;y++)for(let x=0;x<S.w;x++){const f=(y-hz-9)/26,n=f>bay(x,y)?1:2;p.fillStyle=gr[y-hz>52&&(y-hz-52)/30>bay(x,y)?2:n];p.fillRect(x,y,1,1)}
 for(let i=0,r=rnd(12);i<S.w*.5;i++){p.fillStyle=gr[0];p.fillRect(r()*S.w|0,hz+12+r()*(S.h-hz)|0,2+r()*5|0,1)}
 S.base=c;S.house=paintHouse()}
// ----- the greenhouse itself, drawn once per level and light -----
function paintHouse(){
 const hw=half(),w=hw*2+16,h=WALL+30+S.level*5+FLOOR+20,c=document.createElement('canvas');c.width=w;c.height=h;c.ox=hw+8;c.oy=h-FLOOR-6;
 const p=c.getContext('2d'),P=PAL[S.tod],X=c.ox,Y=c.oy,px=(x,y,a,b,k)=>{p.fillStyle=k;p.fillRect(X+x,Y+y,a,b)};
 const FR=['#1d2422','#30443f','#476a61','#6a9285'];
 for(let x=-hw;x<hw;x++){const top=roofTop(x);p.fillStyle=P.glass;p.fillRect(X+x,Y+top,1,-top-14)}
 for(let x=-hw;x<hw;x++){const top=roofTop(x);for(let y=top;y<-14;y++){const d=((x+y*.6)%46+46)%46;if(d<5&&bay(x+hw,y+400)<.4)px(x,y,1,1,'rgba(235,250,250,.16)');if(S.season==='winter'&&y-top<5&&bay(x+hw,y+400)>(y-top)/5)px(x,y,1,1,S.tod==='night'?'#6b7894':S.tod==='dusk'?'#c4a3aa':'#f0f5f4')}}
 for(let x=-hw+16;x<hw;x+=16){const t=roofTop(x);px(x,t,1,-t-14,FR[1]);px(x+1,t,1,-t-14,FR[2])} // glazing bars
 for(let x=-hw;x<hw;x+=16)for(let i=0;i<15;i++){const y=-65-Math.round(Math.sin(i/15*Math.PI)*5);px(x+1+i,y,1,1,FR[2])} // arches in every pane
 px(-hw,-WALL-1,hw*2,1,FR[3]);px(-hw,-WALL,hw*2,2,FR[2]);px(-hw,-WALL+2,hw*2,1,FR[0]);px(-hw,-32,hw*2,1,FR[1]);
 // knee wall in old brick
 const br=['#6b3d2e','#7f4a36','#5a3228'];px(-hw,-14,hw*2,14,'#3a221c');for(let r=0;r<3;r++)for(let i=-hw-(r%2?4:0);i<hw;i+=8){const a=Math.max(i,-hw),b=Math.min(i+7,hw);if(b>a){px(a,-13+r*4,b-a,3,br[(i*3+r*5+900)%3]);px(a,-13+r*4,b-a,1,mix(br[(i*3+r*5+900)%3],'#f0b45a',.16))}}
 px(-hw,-16,hw*2,2,'#8a8178');px(-hw,-14,hw*2,1,'#4a4440');
 // moss on the wall
 for(let i=0,r=rnd(5);i<hw*.9;i++){const x=-hw+r()*hw*2|0,l=1+r()*4|0;px(x,-15,1,l,r()<.5?'#5f8a3e':'#3f6a3a')}
 // cobbled floor
 px(-hw,0,hw*2,FLOOR,'#38302e');for(let r=0,y=1;y<FLOOR;r++){const hh=3+(r>1)+(r>3),ww=9+r*2;for(let i=-hw-((r*5)%ww);i<hw;i+=ww){const a=Math.max(i,-hw),b=Math.min(i+ww-1,hw),k=['#6a5f59','#756860','#5e544f','#7b6c5f'][((i*7+r*13)%4+4)%4];if(b>a){px(a,y,b-a,Math.min(hh,FLOOR-y),k);px(a,y,b-a,1,mix(k,'#f3e4c8',.18))}}y+=hh+1}
 for(let i=0,r=rnd(8);i<hw*.5;i++)px(-hw+r()*hw*2|0,3+r()*(FLOOR-5)|0,2,1,'#55703c');
 // benches and shelves
 const wd=['#2a1813','#5a3524','#7a4a30','#9a6641','#b88452'];
 for(const[a,b,y]of SHELF.slice(0,S.level+1)){px(a,y,b-a,1,wd[4]);px(a,y+1,b-a,2,wd[2]);px(a,y+3,b-a,1,wd[0]);for(const q of[a+4,b-6]){px(q,y+4,2,5,wd[1]);px(q+1,y+4,1,3,wd[3])}}
 for(const[a,b,y]of BENCH.slice(0,S.level+1)){px(a,y,b-a,2,wd[4]);px(a,y+2,b-a,2,wd[3]);px(a,y+4,b-a,1,wd[0]);for(const q of[a+2,b-5]){px(q,y+5,3,12,wd[2]);px(q+2,y+5,1,12,wd[1])}px(a+3,y+13,b-a-6,2,wd[2]);px(a,y+17,b-a,1,'rgba(20,10,8,.4)');if(b-a>30){px(a+9,y+8,7,5,'#b5603a');px(a+9,y+8,7,1,'#d08258');px(a+19,y+9,9,4,'#6b7a3a')}}
 // outer frame: side posts, curved roof edge, finial
 for(const s of[-1,1]){const x=s<0?-hw-3:hw;px(x,-WALL-1,3,WALL+FLOOR,FR[1]);px(x,-WALL-1,1,WALL+FLOOR,FR[3]);px(x+2,-WALL-1,1,WALL+FLOOR,FR[0]);px(s<0?x-1:x-1,-WALL-4,5,4,FR[2])}
 for(let x=-hw-3;x<hw+3;x++){const t=roofTop(x),n=roofTop(Math.abs(x)>=hw?hw:x+(x<0?1:-1));const d=Math.max(1,Math.abs(t-n));px(x,t-2-0,1,d+1,FR[2]);px(x,t-3,1,1,S.season==='winter'?(S.tod==='night'?'#8d99b4':S.tod==='dusk'?'#d8b6b8':'#ffffff'):FR[3])}
 const t0=roofTop(0);px(-7,t0-7,14,5,FR[1]);px(-7,t0-7,14,1,FR[3]);px(-4,t0-6,3,3,S.tod==='day'?'#cfe5df':'#f6c768');px(1,t0-6,3,3,S.tod==='day'?'#cfe5df':'#f6c768');px(-9,t0-8,18,1,FR[2]);px(-1,t0-13,2,5,FR[2]);px(-2,t0-11,4,2,'#d9a441');
 px(-hw-3,FLOOR,hw*2+6,2,'#8a8178');px(-hw-3,FLOOR+2,hw*2+6,3,'#4a4440');
 return c}
const glows={};
function glow(g,x,y,r,col='#f0b45a',a=1){const key=r+col;let c=glows[key];if(!c){c=document.createElement('canvas');c.width=c.height=r*2;const p=c.getContext('2d');for(let j=0;j<r*2;j++)for(let i=0;i<r*2;i++){const d=Math.hypot(i-r+.5,j-r+.5)/r;if(d>=1)continue;const f=(1-d)*3.2,k=Math.floor(f),q=k+(f-k>bay(i,j)?1:0);if(q){p.globalAlpha=[0,.13,.24,.36,.5][Math.min(4,q)];p.fillStyle=col;p.fillRect(i,j,1,1)}}glows[key]=c}
 g.save();g.globalCompositeOperation='screen';g.globalAlpha=a;g.drawImage(c,Math.round(x-r),Math.round(y-r));g.restore()}
const lit=(it,o)=>o.glow.length&&(o.always||o.cat==='plants'?S.stageOf(it)===2&&S.dryOf(it)<2||o.always:it.on!==false);
const depth=it=>{const o=ITEMS[it.id];return o.flat?-1:o.where==='wall'?-100:o.where==='hang'?-60:it.y<0?-20+it.y/100:it.y};
const box=it=>{const o=ITEMS[it.id];return o.where==='hang'||o.where==='wall'?[it.x-o.w/2|0,it.y,o.w,o.h]:[it.x-o.w/2|0,it.y-o.h+1,o.w,o.h]};
// a drop on the pot: this plant has been watered
const wet=(l,x,y)=>{for(const[a,c,w,k]of[[-1,-1,3,'#16222e'],[-1,0,3,'#16222e'],[-2,1,5,'#16222e'],[-2,2,5,'#16222e'],[-2,3,5,'#16222e'],[-1,4,3,'#16222e'],[0,0,1,'#cfeefa'],[0,1,1,'#9fdcf2'],[-1,2,3,'#7fd0f0'],[-1,3,3,'#5fb8e6'],[-1,2,1,'#f4fcff']]){l.fillStyle=k;l.fillRect(x+a,y+c,w,1)}};
function draw(){
 const g=S.g;if(!S.w)return;if(!S.base)paintBase();g.imageSmoothingEnabled=false;g.drawImage(S.base,0,0);
 const X=cx(),Y=S.gy,P=PAL[S.tod];
 if(S.mode==='home'){
  g.drawImage(S.house,X-S.house.ox,Y-S.house.oy);
  if(!S.lay||S.lay.width!==S.w||S.lay.height!==S.h){S.lay=document.createElement('canvas');S.lay.width=S.w;S.lay.height=S.h}
  const l=S.lay.getContext('2d');l.globalCompositeOperation='source-over';l.clearRect(0,0,S.w,S.h);
  const me=S.me,all=[...S.placed.map(it=>({z:depth(it),it})),{z:me.y,me:1}].sort((a,b)=>a.z-b.z);
  const late=[];
  for(const e of all){
   if(e.me){const st=me.step?1+(Math.floor(S.t*6)%2):0,im=sprite(S.look,{step:st,breathe:!st&&!S.calm&&Math.floor(S.t*1.1)%2===1,blink:!S.calm&&S.t%4.2<.16});l.save();l.translate(X+Math.round(me.x),Y+Math.round(me.y)-H+1);l.scale(me.face,1);l.drawImage(im,-W/2,0);l.restore();continue}
   const it=e.it,o=ITEMS[it.id],b=box(it),on=it.on!==false;
   if(o.where==='floor'&&!o.flat||it.y>=0&&o.where==='pot'){l.fillStyle='rgba(15,8,8,.32)';l.fillRect(X+b[0]+2,Y+it.y-1,o.w-4,2)}
   const hop=o.pet&&!S.calm&&it.hop>S.t?-Math.abs(Math.round(Math.sin((it.hop-S.t)*9)*4)):0;
   const im=ITEMS.sprite(it.id,o.cat==='plants'?S.stageOf(it):2,on,S.dryOf(it));l.save();l.translate(X+b[0]+(it.f?o.w:0),Y+b[1]+hop);l.scale(it.f?-1:1,1);l.drawImage(im,0,0);l.restore();
   if(o.cat==='plants'&&it.w&&!S.dryOf(it))wet(l,X+b[0]+(o.w>>1),Y+b[1]+(o.where==='hang'?12:o.h-7));
   if(o.cat==='lights'&&on)late.push([im,X+b[0]+(it.f?o.w:0),Y+b[1],it.f]);
   if(S.sel===it.u){l.fillStyle='#ffe6a0';const[x,y,w,h]=[X+b[0]-2,Y+b[1]-2,b[2]+4,b[3]+4];for(const[a,c]of[[0,0],[w-4,0],[0,h-1],[w-4,h-1]])l.fillRect(x+a,y+c,4,1);for(const[a,c]of[[0,0],[w-1,0],[0,h-4],[w-1,h-4]])l.fillRect(x+a,y+c,1,4)}
  }
  if(P.tint){l.globalCompositeOperation='source-atop';l.fillStyle=P.tint;l.fillRect(0,0,S.w,S.h)}
  g.drawImage(S.lay,0,0);
  for(const[im,x,y,f]of late.filter(e=>e)){g.save();g.translate(x,y);g.scale(f?-1:1,1);g.globalAlpha=.55;g.drawImage(im,0,0);g.restore()}
  if(S.tod!=='day'){glow(g,X,Y-WALL+14,46,'#f0b45a',.5*P.glow);glow(g,X,Y+16,60,'#f0b45a',.22)}
  for(const it of S.placed){const o=ITEMS[it.id];if(!lit(it,o))continue;const b=box(it);for(const[x,y,r,c]of o.glow){const a=P.glow*(S.calm?1:.94+.06*Math.sin(S.t*3+it.x));glow(g,X+b[0]+(it.f?o.w-x:x),Y+b[1]+y,r,c,a)}}
 }
 weather(g,X,Y);
 if(S.mode==='home')for(const it of S.placed)if(S.dryOf(it)&&S.point?.u!==it.u){const b=box(it),x=X+Math.round(it.x)-2,y=Y+b[1]-8+(ITEMS[it.id].where==='hang'?b[3]+9:S.dryOf(it)*2)+(!S.calm&&Math.floor(S.t*2)%2);for(const[a,c,w,k]of[[2,0,1,'#dff3fa'],[1,1,3,'#8fd0e6'],[0,2,5,'#8fd0e6'],[0,3,5,'#5f9fc4'],[1,4,3,'#5f9fc4']]){g.fillStyle='#16222e';g.fillRect(x+a-1,y+c,w+2,1);g.fillStyle=k;g.fillRect(x+a,y+c,w,1)}g.fillStyle='#16222e';g.fillRect(x+2,y-1,1,1);g.fillRect(x+1,y+5,3,1)}
 if(S.mode==='home'&&S.point){const it=S.placed.find(p=>p.u===S.point.u),b=it&&box(it),o=it&&ITEMS[it.id],x=X+Math.round(it?it.x:S.point.x),y=Y+(it?b[1]-13:S.point.y)+(!S.calm&&Math.floor(S.t*3)%2);for(const[c,e]of[['#1d1210',1],['#f0b45a',0]]){g.fillStyle=c;g.fillRect(x-1-e,y-4-e,3+2*e,5+2*e);for(let j=0;j<4;j++)g.fillRect(x-3+j-e,y+1+j-(j?0:e),7-2*j+2*e,1+e)}}
 for(const d of S.fx){g.fillStyle=d.c;g.fillRect(X+Math.round(d.x),Y+Math.round(d.y),d.s||1,d.s||1)}
}
function weather(g,X,Y){
 const n=Math.round(S.w*S.h/1500),r=rnd(77),t=S.t,h=S.season,hw=half();
 if(h==='summer'&&S.tod==='day')return;
 for(let i=0;i<n;i++){const a=r(),b=r(),c=r();let x,y;
  if(h==='summer'){if(i>14)break;x=(a*S.w+Math.sin(t*.5+i)*12);y=S.gy-30+b*60+Math.cos(t*.7+i*2)*5;if(Math.sin(t*2+i*4)<0)continue;g.fillStyle='#e8f08a'}
  else{const v=6+c*7;x=((a*S.w-(h==='winter'?Math.sin(t*.6+i)*3:t*7))%S.w+S.w)%S.w;y=(b*S.h+t*v)%S.h;g.fillStyle=h==='winter'?(c>.5?'#e8ebee':'#b4bccb'):h==='spring'?(c>.5?'#f3c0cc':'#e59ab0'):(c>.5?'#d98a3a':'#a8512a')}
  x=Math.round(x);y=Math.round(y);
  if(S.mode==='home'){const u=x-X;if(Math.abs(u)<hw+3&&y>Y+roofTop(u)-3&&y<Y+FLOOR+4)continue}
  g.fillRect(x,y,c>.75?2:1,1)}}
function step(dt){
 const m=S.me,dx=m.tx-m.x,dy=m.ty-m.y,d=Math.hypot(dx,dy);
 if(d>1){const v=Math.min(d,38*dt);m.x+=dx/d*v;m.y+=dy/d*v;m.step=1;if(Math.abs(dx)>2)m.face=dx<0?-1:1}else m.step=0;
 if(half()+8>S.vw/2&&m.step){const q=m.x-S.cam;if(Math.abs(q)>S.vw*.22)S.cam+=(q-Math.sign(q)*S.vw*.22)*Math.min(1,dt*3)}
 camClamp();
 S.fx=S.fx.filter(f=>(f.l-=dt)>0);for(const f of S.fx){f.x+=f.vx*dt;f.y+=f.vy*dt;f.vy+=(f.g??60)*dt}}
let last=0,acc=0;
function frame(now){requestAnimationFrame(frame);const dt=Math.min(.1,(now-last)/1000||0);last=now;acc+=dt;if(acc<1/20)return;if(!document.hidden&&S.g&&!S.off){if(!S.calm)S.t+=acc;step(acc);draw()}acc=0}
const surf=(list,x)=>list.slice(0,S.level+1).filter(([a,b])=>x>=a-2&&x<=b+2);
// put an item on the nearest place that suits it
function snap(it){const o=ITEMS[it.id],hw=half();it.x=Math.round(Math.max(-hw+o.w/2,Math.min(hw-o.w/2,it.x)));
 if(o.where==='hang'){it.y=-WALL+2;return it}
 if(o.where==='wall'){it.y=Math.round(Math.max(-WALL+2,Math.min(-18-o.h,it.y)));return it}
 const fy=Math.round(Math.max(3,Math.min(FLOOR-2,it.y)));if(o.where==='floor'){it.y=fy;return it}
 const c=[...surf(SHELF,it.x),...surf(BENCH,it.x)].map(s=>s[2]);
 for(const q of S.placed){const k=ITEMS[q.id];if(k.top!==undefined&&q.u!==it.u&&Math.abs(q.x-it.x)<k.w/2-3)c.push(-1000-S.placed.indexOf(q))}
 const real=v=>{if(v>-1000)return v;const q=S.placed[-1000-v];return q.y-ITEMS[q.id].h+1+ITEMS[q.id].top};
 let best=fy,bd=it.y>2?0:Math.abs(it.y-3);it.on2=undefined;for(const v of c){const y=real(v),d=Math.abs(it.y-y)-(v<=-1000?3:0);if(d<bd){bd=d;best=y;it.on2=v<=-1000?S.placed[-1000-v].u:undefined}}
 it.y=best;return it}
function free(id){const o=ITEMS[id],hw=half(),t={id,x:0,y:0},ok=q=>{const a=box(q);return S.placed.filter(p=>!ITEMS[p.id].flat&&!o.flat).every(p=>{const b=box(p);return a[0]+a[2]<b[0]+3||b[0]+b[2]<a[0]+3||a[1]+a[3]<b[1]+3||b[1]+b[3]<a[1]+3})};
 const xs=[...Array(60)].map((_,i)=>(i%2?-1:1)*Math.ceil(i/2)*5).filter(x=>Math.abs(x)<hw-o.w/2);
 if(o.where==='floor'&&!o.flat)xs.reverse();
 const spots=o.where==='hang'?[[-WALL+2]]:o.where==='wall'?[[-WALL+(o.w>40?4:16)],[-52],[-40]]:o.where==='floor'?(o.flat?[[24]]:[[10],[20],[30]]):[...SHELF.slice(0,S.level+1).map(s=>[s[2],s]),...BENCH.slice(0,S.level+1).map(s=>[s[2],s]),[12],[22],[31]];
 for(const[y,s]of spots)for(const x of xs){if(s&&(x-o.w/2<s[0]-4||x+o.w/2>s[1]+4))continue;const q={...t,x,y};if(ok(q))return{x,y}}
 return snap({...t,x:Math.random()*hw-hw/2,y:o.where==='wall'?-50:20})}
const toWorld=(ex,ey)=>{const r=S.canvas.getBoundingClientRect();return[(ex-r.left)/S.scale-cx(),(ey-r.top)/S.scale-S.gy]};
const toScreen=(x,y)=>{const r=S.canvas.getBoundingClientRect();return[(x+cx())*S.scale+r.left,(y+S.gy)*S.scale+r.top]};
const lookAt=x=>{S.cam=x;camClamp()};
const hit=(x,y)=>[...S.placed].sort((a,b)=>depth(b)-depth(a)).find(it=>{const b=box(it);return x>=b[0]-2&&x<=b[0]+b[2]+2&&y>=b[1]-2&&y<=b[1]+b[3]+1});
const burst=(x,y,cols,n=10,o={})=>{if(S.calm)n=Math.min(n,4);for(let i=0;i<n;i++)S.fx.push({x:x+(Math.random()-.5)*(o.w||12),y,vx:(Math.random()-.5)*(o.v||24),vy:-(o.up??20)-Math.random()*16,l:.5+Math.random()*.6,c:cols[i%cols.length],s:i%3?1:2,g:o.g})};
return{S,sizeUp,draw,snap,free,hit,toWorld,toScreen,lookAt,box,burst,half,FLOOR,start(cv){S.canvas=cv;S.g=cv.getContext('2d');sizeUp();new ResizeObserver(()=>{sizeUp();draw()}).observe(cv.parentElement);requestAnimationFrame(frame)},
 refresh(){S.base=null;draw()},
 thumb(id,stage=2){return ITEMS.sprite(id,stage,true)}}})();
