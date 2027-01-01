// The greenhouse as a building, with side walls, roof and base, and the garden around it: path, fence, beds, lanterns.
// It is painted once and then reused. Positions are measured as in world.js; e is the outer edge of the greenhouse.
window.YARD=(()=>{
const {mix}=PIXEL,EV=5,BASE=8;let D=15; // D: how far the side walls come toward you (less on phones), EV: how much higher the front edge of the roof is, BASE: height of the brick base
const rnd=s=>()=>{s=Math.imul(s^s>>>15,1|s);s=s+Math.imul(s^s>>>7,61|s)^s;return((s^s>>>14)>>>0)/4294967296};
const BAY=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5],bay=(x,y)=>(BAY[(y&3)*4+(x&3)]+.5)/16;
const SNOW={night:['#a3aeca','#7d89a8','#5d6886'],dusk:['#ecd0cc','#cda9ad','#a98795'],day:['#ffffff','#e6eef0','#c6d5dc']};
const dim=(c,tod)=>tod==='night'?mix(c,'#161a3c',.24):tod==='dusk'?mix(c,'#4a2038',.2):c;
const FR=['#1d2422','#30443f','#476a61','#6a9285'];
function house(S,P,C){
 const {hw,WALL,FLOOR,roofTop}=C,fw=hw+D,rise=S.rise,w=fw*2+30,h=WALL+EV+rise+20+FLOOR+BASE+14,c=document.createElement('canvas');c.width=w;c.height=h;c.ox=w/2;c.oy=h-FLOOR-BASE-14;
 const p=c.getContext('2d'),X=c.ox,Y=c.oy,px=(x,y,a,b,k)=>{p.fillStyle=k;p.fillRect(X+x,Y+y,a,b)},win=S.season==='winter',sn=SNOW[S.tod];
 const front=x=>{const u=Math.min(1,Math.abs(x)/fw);return -WALL-EV-Math.round(rise*(1-u**1.9))};
 const at=t=>({x:hw+D*t,top:-WALL-EV*t,bot:FLOOR*t}); // a place on the side wall, 0 = back corner, 1 = front corner
 // glass: back wall, side walls and the roof between the two arches
 for(let x=-fw;x<fw;x++){const a=Math.abs(x+.5);if(a<hw){p.fillStyle=P.glass;p.fillRect(X+x,Y+roofTop(x),1,-roofTop(x)-14);px(x,front(x),1,roofTop(x)-front(x),S.tod==='day'?'rgba(230,250,245,.34)':'rgba(120,165,180,.22)')}
  else{const q=at((a-hw)/D);px(x,front(x),1,Math.round(q.bot-16-3*(a-hw)/D)-front(x),S.tod==='day'?'rgba(220,244,240,.3)':'rgba(96,140,165,.2)')}}
 for(let x=-hw;x<hw;x++){const top=roofTop(x);for(let y=top;y<-14;y++){const d=((x+y*.6)%46+46)%46;if(d<5&&bay(x+hw,y+400)<.4)px(x,y,1,1,'rgba(235,250,250,.16)')}}
 // snow that lies on the glass roof
 if(win)for(let x=-fw;x<fw;x++){const t=front(x),b=Math.abs(x)<hw?roofTop(x):t+9;for(let y=t;y<b+2;y++)if(bay(x+fw,y+400)>(y-t)/(b-t+3)*.9)px(x,y,1,1,sn[y-t<2?1:2])}
 // back wall: bars and arches
 for(let x=-hw+16;x<hw;x+=16){const t=roofTop(x);px(x,t,1,-t-14,FR[1]);px(x+1,t,1,-t-14,FR[2])}
 for(let x=-hw;x<hw;x+=16)for(let i=0;i<15;i++)px(x+1+i,-65-Math.round(Math.sin(i/15*Math.PI)*5),1,1,FR[2]);
 for(let x=-hw;x<hw;x++)px(x,roofTop(x)-1,1,2,FR[1]);
 px(-hw,-WALL-1,hw*2,1,FR[3]);px(-hw,-WALL,hw*2,2,FR[2]);px(-hw,-WALL+2,hw*2,1,FR[0]);px(-hw,-32,hw*2,1,FR[1]);
 // rafters from the back arch to the front arch
 const line=(x0,y0,x1,y1,k,t=1)=>{const n=Math.max(Math.abs(x1-x0),Math.abs(y1-y0),1);for(let i=0;i<=n;i++)px(Math.round(x0+(x1-x0)*i/n),Math.round(y0+(y1-y0)*i/n),1,t,k)};
 for(let x=-hw+16;x<hw;x+=16){const f=Math.round(x*fw/hw);line(x,roofTop(x),f,front(f),FR[2])}
 // brick of the back wall
 const br=['#6b3d2e','#7f4a36','#5a3228'];px(-hw,-14,hw*2,14,'#3a221c');for(let r=0;r<3;r++)for(let i=-hw-(r%2?4:0);i<hw;i+=8){const a=Math.max(i,-hw),b=Math.min(i+7,hw),k=br[(i*3+r*5+900)%3];if(b>a){px(a,-13+r*4,b-a,3,k);px(a,-13+r*4,b-a,1,mix(k,'#f0b45a',.16))}}
 px(-hw,-16,hw*2,2,'#8a8178');px(-hw,-14,hw*2,1,'#4a4440');
 for(let i=0,r=rnd(5);i<hw*.9;i++){const x=-hw+r()*hw*2|0,l=1+r()*4|0;px(x,-15,1,l,r()<.5?'#5f8a3e':'#3f6a3a')}
 // the floor gets wider toward the front
 const edge=y=>hw+Math.round(D*y/FLOOR);
 for(let y=0;y<FLOOR;y++)px(-edge(y),y,edge(y)*2,1,'#38302e');
 for(let r=0,y=1;y<FLOOR;r++){const hh=3+(r>1)+(r>3),ww=9+r*2;for(let i=-fw-12-((r*5)%ww);i<fw;i+=ww){const k=['#6a5f59','#756860','#5e544f','#7b6c5f'][((i*7+r*13)%4+4)%4];for(let j=0;j<Math.min(hh,FLOOR-y);j++){const e=edge(y+j),a=Math.max(i,-e),b=Math.min(i+ww-1,e);if(b>a)px(a,y+j,b-a,1,j?k:mix(k,'#f3e4c8',.18))}}y+=hh+1}
 for(let i=0,r=rnd(8);i<hw*.5;i++)px(-hw+r()*hw*2|0,3+r()*(FLOOR-5)|0,2,1,'#55703c');
 // side walls: brick below, glass above, drawn column by column
 for(const s of[-1,1])for(let i=0;i<D;i++){const t=(i+.5)/D,q=at(t),x=s<0?-hw-1-i:hw+i,hi=14+3*t,b=Math.round(q.bot),a=Math.round(q.bot-hi),shade=s<0?.1:.24;
  const base=mix('#6b3d2e','#1a1014',shade),n=b-a;px(x,a,1,n,base);px(x,a,1,1,mix(base,'#f0b45a',.16));
  for(const f of[1/3,2/3]){const y=a+Math.round(n*f),g=mix(base,'#1a1014',.38);px(x,y-1,1,2,g)}
  for(let r=0;r<3;r++)if((i+(r%2?4:1))%7===0)px(x,a+Math.round(n*r/3)+1,1,Math.round(n/3)-2,mix(base,'#1a1014',.38));px(x,b-2,1,2,mix(base,'#1a1014',.5));
  px(x,a-2,1,2,mix('#8a8178','#1a1014',shade*.6));px(x,a,1,1,'#3d3835');
  px(x,Math.round(-32+4*t),1,1,FR[1]);px(x,Math.round(q.top)-1,1,1,FR[3]);px(x,Math.round(q.top),1,2,FR[2]);px(x,Math.round(q.top)+2,1,1,FR[0]);px(x,b,1,1,'rgba(20,10,8,.45)')}
 for(const s of[-1,1]){const m=7,q=at(m/D),x=s<0?-hw-1-m:hw+m;px(x,Math.round(q.top)+2,1,Math.round(q.bot-16)-Math.round(q.top)-2,FR[1]);const k=s<0?-hw-1:hw;px(k,-WALL,1,WALL-16,FR[0]);px(s<0?k+1:k-1,-WALL,1,WALL-16,FR[2])}
 // benches and shelves
 const wd=['#2a1813','#5a3524','#7a4a30','#9a6641','#b88452'];
 for(const[a,b,y]of C.SHELF.slice(0,S.level+1)){px(a,y,b-a,1,wd[4]);px(a,y+1,b-a,2,wd[2]);px(a,y+3,b-a,1,wd[0]);for(const q of[a+4,b-6]){px(q,y+4,2,5,wd[1]);px(q+1,y+4,1,3,wd[3])}}
 for(const[a,b,y]of C.BENCH.slice(0,S.level+1)){px(a,y,b-a,2,wd[4]);px(a,y+2,b-a,2,wd[3]);px(a,y+4,b-a,1,wd[0]);for(const q of[a+2,b-5]){px(q,y+5,3,12,wd[2]);px(q+2,y+5,1,12,wd[1])}px(a+3,y+13,b-a-6,2,wd[2]);px(a,y+17,b-a,1,'rgba(20,10,8,.4)');if(b-a>30){px(a+9,y+8,7,5,'#b5603a');px(a+9,y+8,7,1,'#d08258');px(a+19,y+9,9,4,'#6b7a3a')}}
 // the base: a stone edge, bricks below it, and three steps in the middle
 const bw=fw+4,K=k=>dim(k,S.tod==='night'?'dusk':'day'),B=FLOOR; // the lamp inside makes the base a bit brighter than the garden
 px(-bw,B,bw*2,1,K('#b3a899'));px(-bw,B+1,bw*2,2,K('#8a8178'));px(-bw,B+3,bw*2,1,'#2b2220');px(-bw+1,B+4,bw*2-2,BASE-4,'#33201b');
 for(let r=0;r<1;r++)for(let i=-bw-(r?4:0);i<bw;i+=8){const a=Math.max(i,-bw+1),b=Math.min(i+7,bw-1),k=K(br[(i*3+r*5+900)%3]);if(b>a){px(a,B+4+r*3,b-a,3,k);px(a,B+4+r*3,b-a,1,mix(k,'#f0b45a',.14))}}
 for(let i=0;i<bw*2;i+=19)px(-bw+i,B,1,3,K('#6b625b'));
 const st=[[17,0],[20,3],[23,6]];for(const[q,y]of st){px(-q,B+y,q*2,1,K('#cbbfae'));px(-q,B+y+1,q*2,1,K('#9d9286'));px(-q,B+y+2,q*2,1,K('#5b524c'))}
 // front frame
 for(const s of[-1,1]){const x=s<0?-fw-3:fw;px(x,-WALL-EV-1,3,WALL+EV+FLOOR+1,FR[2]);px(x,-WALL-EV-1,1,WALL+EV+FLOOR+1,FR[3]);px(x+2,-WALL-EV-1,1,WALL+EV+FLOOR+1,FR[0]);px(x-1,-WALL-EV-4,5,4,FR[2]);px(x-1,-WALL-EV-4,5,1,FR[3]);px(x-1,FLOOR-3,5,3,FR[1])}
 for(let x=-fw-3;x<fw+3;x++){const t=front(x),n=front(Math.abs(x)>=fw?fw:x+(x<0?1:-1)),d=Math.max(1,Math.abs(t-n));px(x,t-2,1,d+2,FR[2]);px(x,t+d,1,1,FR[0]);px(x,t-3,1,1,FR[3]);if(win){px(x,t-5,1,2,sn[0]);px(x,t-3,1,1,sn[1]);if((x*7+x*x)%11<3)px(x,t-2,1,1,sn[1])}}
 if(win)for(let x=-fw+3;x<fw-3;x+=1){const i=((x*13)%17+17)%17;if(i<2){const t=front(x);px(x,t+1,1,3+i*2,'#b9cde0')}} // icicles
 const t0=front(0);px(-7,t0-8,14,6,FR[1]);px(-7,t0-8,14,1,FR[3]);for(const q of[-4,1])px(q,t0-6,3,3,S.tod==='day'?'#cfe5df':'#f6c768');px(-9,t0-9,18,1,FR[2]);if(win){px(-9,t0-10,18,1,sn[0])}px(-2,t0-12,4,2,'#d9a441');
 // snow blown against the base
 if(win)for(let x=-bw-10;x<bw+10;x++){if(Math.abs(x)<24)continue;const a=Math.abs(x),e=a>bw?Math.max(0,1-(a-bw)/9):Math.max(0,1-(bw-a)/20),q=Math.round((a>bw?0:1.2+Math.sin(x*.23)+Math.sin(x*.71)*.8)+e*e*5);if(q>0){px(x,B+BASE-q,1,q+1,sn[1]);px(x,B+BASE-q,1,1,sn[0])}}
 c.front=front;return c}
// ----- the garden -----
// half the width of the garden picture: it also has to cover the places you only see after walking there
const wide=(S,reach)=>Math.ceil(Math.max(S.vw/2,S.w-S.vw/2)+reach)+10;
function yard(S,P,gr,C){
 const {hw,FLOOR,reach}=C,e=hw+D+4,R=wide(S,reach),sheet=()=>{const c=document.createElement('canvas');c.width=R*2;c.height=S.h;c.ox=R;return c},c=sheet();c.lights=[];
 let p=c.getContext('2d');const Y=S.gy,px=(x,y,a,b,k)=>{p.fillStyle=k;p.fillRect(Math.round(R+x),Math.round(Y+y),a,b)},win=S.season==='winter',sn=SNOW[S.tod],T=k=>dim(k,S.tod),half=S.vw/2+reach,low=S.h-S.gy,night=S.tod!=='day';
 const room=half-e; // free space on each side: decides how much of the garden fits
 const top=(x,y,w)=>{if(win){px(x,y-1,w,1,sn[0]);px(x,y,w,1,sn[1])}};
 // the path: cobbles along a few lines
 const B=FLOOR+BASE+2,L=room>70?[[[0,B],[0,B+7]],[[0,B+9],[-e-6,B+8],[-e-60,B+6],[-e-103,30],[-e-112,8],[-e-116,-6]],[[0,B+9],[e+8,B+10],[e+56,B+17],[e+88,B+36],[e+100,B+90]]]:[[[0,B],[2,B+16],[-7,B+34],[4,B+60],[-4,B+150]]];
 // how far a place is from the middle of the path; 1 is its edge
 const near=(x,y)=>{let m=9;for(const l of L)for(let i=1;i<l.length;i++){const[a,b]=l[i-1],[u,v]=l[i],dx=u-a,dy=(v-b)*1.9,t=Math.max(0,Math.min(1,((x-a)*dx+(y-b)*1.9*dy)/(dx*dx+dy*dy||1))),yy=b+(v-b)*t,r=5+Math.max(0,yy+8)*.19;m=Math.min(m,Math.hypot(x-a-dx*t,(y-b)*1.9-dy*t)/r)}return m};
 for(let y=-6;y<low;y++)for(let x=-R;x<R;x++){if(room>70&&y<FLOOR-14&&(x>-e-70))continue;const n=near(x,y);if(n<1.25&&(1.25-n)*2.6>bay(x+R,y+40))px(x,y,1,1,win?mix(gr[1],'#20243c',.3):mix(gr[2],'#4a3a2c',.5))}
 const ST=['#8b8079','#978a80','#7c716b','#a09284'],rs=rnd(31);for(let y=-6,r=0;y<low;r++){const hh=2+(y>10)+(y>34)+(y>60),ww=6+Math.round(Math.max(0,y+6)*.1);for(let x=-R-(r%2?ww>>1:0);x<R;x+=ww+1){const j=rs(),w=ww-(j<.35?2:0);if(near(x+w/2,y+hh/2)<.92-j*.16){const k=T(ST[j*40&3]);px(x+1,y,w-2,1,mix(k,'#f3e4c8',.2));px(x,y+(hh>2?1:0),w,Math.max(1,hh-(hh>2?2:1)),k);px(x+1,y+hh-1,w-2,1,mix(k,'#1a1420',.3));if(win&&j>.8)px(x+1,y,w-3,1,sn[1])}}y+=hh+1}
 const wd=['#4a3226','#6a4a36','#86624a','#a07a5c'].map(T);
 // fence at the back, and toward the front at both ends
 const picket=(x,y,h,w=3)=>{px(x,y-h+1,w,h-1,wd[2]);px(x+(w>>1),y-h,1,1,wd[2]);px(x+w-1,y-h+1,1,h-1,wd[1]);px(x,y-h+1,1,h-1,wd[3]);if(win){px(x,y-h,w,1,sn[0]);px(x-1,y,w+2,1,sn[1])}};
 const gate=room>70?-e-114:null,side=room>190,end=side?e+132:half+10;
 for(const s of[-1,1]){for(let x=e+1;x<end;x++)if(!gate||Math.abs(s*x-gate)>10){px(s*x,-5,1,1,wd[1]);px(s*x,0,1,1,wd[1])}for(let x=e+3;x<end;x+=6)if(!gate||Math.abs(s*x-gate)>11)picket(s*x-1,4,13)}
 if(side)for(const s of[-1,1]){let x=e+134,y=6,h=14,q=null;while(y<low+16){if(q)for(const f of[.38,.78]){const a=q[1]-q[2]*f,b=y-h*f,n=Math.max(1,x-q[0]);for(let i=0;i<=n;i++)px(s*(q[0]+(x-q[0])*i/n),a+(b-a)*i/n,2,2,wd[1])}q=[x,y,h];picket(s*x-1,y,h,y>40?4:3);x+=5+(y>40);y+=6.2+y*.07;h+=.7}}
 if(gate){for(const q of[-11,10]){px(gate+q-1,-13,4,18,wd[1]);px(gate+q-1,-13,1,18,wd[3]);px(gate+q+2,-13,1,18,wd[0]);top(gate+q-2,-14,6)}}
 // shadows under things
 const sh=(x,y,w)=>{px(x,y,w,1,win?sn[2]:'rgba(15,12,20,.3)');px(x+1,y+1,w-2,1,win?mix(gr[1],'#1a1e38',.25):'rgba(15,12,20,.2)')};
 const disc=(x,y,r,k,sq=1)=>{for(let j=-r;j<=r;j++){const q=Math.round(Math.sqrt(r*r-j*j));px(x-q,y+Math.round(j*sq),q*2+1,1,k)}};
 const bed=(x,y,w,kind)=>{x-=w>>1;sh(x-1,y,w+2);px(x,y-13,w,7,T('#3a2a22'));for(let i=0;i<w-2;i++)if(win?(i*7)%5<3:(i*7)%5<1)px(x+1+i,y-12+((i*5)%5),1,1,win?sn[1]:T('#54402f'));px(x,y-14,w,1,wd[1]);
  for(let i=0,n=Math.floor((w-6)/9);i<n;i++){const u=x+7+i*9,v=y-7;if(kind==='cabbage'){const g=(win?['#6c8f78','#8fb095','#4d705c']:['#5f9a4e','#8cc06a','#3f7438']).map(T);px(u-3,v-3,7,3,g[2]);px(u-2,v-5,5,4,g[0]);px(u-1,v-5,3,1,g[1]);px(u-3,v-3,1,1,g[1]);px(u+3,v-3,1,1,g[1]);if(win&&i%2)px(u-1,v-6,3,1,sn[0])}
   else{const g=(win?['#7d8a5a','#a0a878']:['#5a9440','#86b85a']).map(T);px(u,v-9,1,9,g[0]);px(u-2,v-7,1,4,g[1]);px(u+2,v-8,1,5,g[1]);px(u-1,v-4,3,1,g[0]);if(!win){px(u-1,v-11,3,3,T(['#e0574a','#f0c04a','#c77bd0'][i%3]));px(u,v-10,1,1,'#fff1c0')}else if(i%2)px(u-1,v-10,3,1,sn[0])}}
  px(x,y-6,w,6,wd[1]);px(x,y-6,w,1,wd[3]);px(x,y-3,w,1,wd[0]);px(x,y-1,w,1,wd[0]);for(const q of[x-1,x+w-2]){px(q,y-8,3,8,wd[2]);px(q+2,y-8,1,8,wd[0]);top(q,y-8,3)}if(win)for(let i=3;i<w-3;i++)if((i*3+i*i)%7<4)px(x+i,y-7,1,1,sn[0])};
 const barrel=(x,y)=>{sh(x-7,y,15);px(x-6,y-16,13,16,wd[1]);px(x-7,y-12,15,8,wd[1]);for(let i=-6;i<7;i+=3)px(x+i,y-15,1,15,wd[0]);px(x-5,y-15,2,14,wd[3]);px(x-7,y-12,15,1,T('#4b5560'));px(x-7,y-5,15,1,T('#4b5560'));px(x-6,y-17,13,3,wd[2]);px(x-5,y-16,11,1,T(win?'#b9d3e6':'#4f86a8'));if(win){px(x-6,y-18,13,1,sn[0]);px(x-6,y-17,3,1,sn[0]);px(x+4,y-17,3,1,sn[0])}};
 const wood=(x,y)=>{sh(x-14,y,29);px(x-13,y-15,27,15,T('#2a1c18'));for(const q of[-15,13]){px(x+q,y-19,2,19,wd[2]);px(x+q+1,y-19,1,19,wd[0]);top(x+q,y-19,2)}for(let r=0;r<3;r++)for(let i=0;i<(r%2?4:5);i++){const u=x-11+i*5+(r%2?3:0),v=y-3-r*5+1;px(u-1,v-2,4,5,T('#8a5c3c'));px(u-2,v-1,6,3,T('#8a5c3c'));px(u-1,v-1,4,3,T('#d3a672'));px(u,v,1,1,T('#9a6c44'))}if(win){for(let i=-13;i<14;i++){const q=1+(Math.sin(i*.5)+1.2)|0;px(x+i,y-15-q,1,q+1,sn[1]);px(x+i,y-15-q,1,1,sn[0])}}};
 const bench=(x,y)=>{sh(x-17,y,35);for(const q of[-14,12]){px(x+q,y-17,2,17,wd[0]);px(x+q-1,y-7,2,7,wd[1])}for(const q of[-16,-12]){px(x-16,y+q,33,3,wd[2]);px(x-16,y+q,33,1,wd[3])}px(x-17,y-8,35,3,wd[2]);px(x-17,y-8,35,1,wd[3]);px(x-17,y-5,35,1,wd[0]);top(x-16,y-16,33);if(win){px(x-14,y-10,27,2,sn[1]);px(x-12,y-11,21,1,sn[0])}};
 const mail=(x,y)=>{sh(x-3,y,8);px(x,y-14,2,14,wd[1]);px(x+1,y-14,1,14,wd[0]);const k=['#a8453a','#c9604e','#7c2f2a'].map(T);px(x-5,y-21,13,7,k[0]);px(x-4,y-22,11,1,k[0]);px(x-5,y-21,13,1,k[1]);px(x-5,y-15,13,1,k[2]);px(x-5,y-20,4,5,k[2]);px(x-4,y-19,1,1,'#f0d9a0');px(x+5,y-26,1,6,T('#d8d2c4'));px(x+5,y-26,4,3,T('#f0b45a'));if(win){px(x-4,y-24,9,1,sn[0]);px(x-5,y-23,11,1,sn[0]);px(x-5,y-22,13,1,sn[1])}};
 const barrow=(x,y)=>{sh(x-12,y,25);const k=['#4f7a72','#6c9a90','#355650'].map(T);px(x+6,y-3,10,1,wd[2]);px(x+6,y-9,13,2,wd[2]);px(x+6,y-9,13,1,wd[3]);px(x+5,y-5,2,5,wd[1]);for(let j=0;j<7;j++)px(x-11+(j>>1),y-13+j,20-j,1,j?k[0]:k[1]);px(x-8,y-6,13,1,k[2]);px(x-9,y-16,7,4,T('#b5603a'));px(x-10,y-17,9,1,T('#d08258'));px(x,y-15,6,3,T('#b5603a'));px(x-1,y-16,8,1,T('#d08258'));disc(x-9,y-3,3,T('#2a2422'));px(x-10,y-4,3,3,T('#8a8178'));if(win){px(x-10,y-18,9,1,sn[0]);px(x-1,y-17,8,1,sn[0])}};
 const lamp=(x,y)=>{sh(x-3,y,8);px(x,y-20,2,20,T('#2c3436'));px(x,y-20,1,20,T('#55646a'));px(x-1,y-2,4,2,T('#2c3436'));px(x-3,y-29,8,9,T('#2c3436'));px(x-2,y-28,6,7,night?'#f6c768':T('#cfe5df'));if(night){px(x-1,y-26,4,4,'#fff1c0')}px(x-4,y-30,10,1,T('#3c484c'));px(x-2,y-31,6,1,T('#3c484c'));if(win){px(x-4,y-31,10,1,sn[0]);px(x-2,y-32,6,1,sn[0])}c.lights.push([x+1,y-24,26,.85],[x+1,y-1,20,.35])};
 const small=(x,y)=>{sh(x-3,y,9);px(x-3,y-9,8,9,T('#2c3436'));px(x-2,y-8,6,7,night?'#f6c768':T('#cfe5df'));if(night)px(x-1,y-6,4,4,'#fff1c0');px(x-4,y-10,10,1,T('#3c484c'));px(x-1,y-12,1,2,T('#55646a'));px(x+2,y-12,1,2,T('#55646a'));px(x-1,y-13,4,1,T('#55646a'));if(win)px(x-4,y-11,3,1,sn[0]);c.lights.push([x+1,y-4,20,.8])};
 const pots=(x,y)=>{sh(x-5,y,17);for(const[a,h,w]of[[0,8,8],[8,5,6]]){px(x-4+a,y-h,w,h,T('#a8553a'));px(x-5+a,y-h-1,w+2,2,T('#c87450'));px(x-4+a,y-h,2,h,T('#c06a48'));if(win)px(x-5+a,y-h-2,w+2,1,sn[0])}};
 // everything that fits, from back to front
 const Q=[];const put=(z,x,w,f)=>{if(Math.abs(x)+w/2<half+2)Q.push([z,f])};
 put(12,-e-10,14,()=>barrel(-e-10,13));put(15,e+18,30,()=>wood(e+18,13));
 put(20,-e-50,46,()=>bed(-e-50,21,44,'stalk'));put(44,-e-46,52,()=>bed(-e-46,45,50,'cabbage'));
 put(19,e+64,36,()=>bench(e+64,19));put(40,e+30,30,()=>barrow(e+32,42));put(39,e+101,14,()=>mail(e+104,40));
 put(37,-e-86,8,()=>lamp(-e-86,38));put(41,e+78,8,()=>lamp(e+80,46));
 // footprints from the bench to the path
 if(win&&room>70){const k=mix(gr[2],'#1c2040',.3);for(let i=0;i<8;i++){const u=i/7,x=e+50+u*9,y=B+6-u*(B-18);px(x+(i%2?3:0),y,2,1,k);px(x+(i%2?3:0),y+1,2,1,sn[2])}}
 Q.sort((a,b)=>a[0]-b[0]);for(const q of Q)q[1]();
 // what stands in front of the base is drawn over the greenhouse
 c.fore=sheet();p=c.fore.getContext('2d');small(-31,B);small(29,B);pots(-50,B);pots(44,B);return c}
// warm light that falls through the glass onto the ground
function spill(S,C){
 const {hw,FLOOR,reach}=C,fw=hw+D+4,R=wide(S,reach),c=document.createElement('canvas');c.width=R*2;c.height=S.h;c.ox=R;if(S.tod==='day')return c;const p=c.getContext('2d'),k=S.tod==='night'?1:.6;
 for(let y=2;y<S.h-S.gy;y++)for(let x=-R;x<R;x++){const a=Math.abs(x)-fw;let v=0;
  if(a>0&&y<FLOOR+26){const u=a/62,mid=10+a*.34,half=13+a*.2,w=Math.abs(y-mid-6)/half;if(u<1&&w<1){v=(1-u)*(1-w*w*.6)*.95;if(Math.abs((a*1.05+y*.5)%17)<2||Math.abs(y-mid-6)<1)v*=.35}}
  if(y>FLOOR+BASE-1){const d=(y-FLOOR-BASE)/42,w=Math.abs(x)/(fw-8+(y-FLOOR-BASE)*.9);if(d<1&&w<1)v=Math.max(v,(1-d)*(1-w**4)*.9)}
  v*=k;const n=Math.floor(v*3+bay(x+R,y+40));if(n>0){p.fillStyle=`rgba(244,176,92,${[0,.13,.22,.32][Math.min(3,n)]})`;p.fillRect(R+x,S.gy+y,1,1)}}
 return c}
return{house,yard,spill,get D(){return D},set D(v){D=v},EV,BASE}})();
