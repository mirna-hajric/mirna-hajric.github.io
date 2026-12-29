// Pixel helpers and the player character. No dependencies.
// PIXEL.drawCharacter(canvas, look, {scale, step, blink, breathe}) draws a look; PIXEL.SLOTS lists every option.
window.PIXEL=(()=>{
const hex=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));
const mix=(a,b,t)=>{const x=hex(a),y=hex(b);return'#'+x.map((v,i)=>Math.round(v+(y[i]-v)*t).toString(16).padStart(2,'0')).join('')};
// colour ramp: 0 outline, 1 shade, 2 base, 3 light, 4 highlight
const ramp=c=>[mix(c,'#140e12',.78),mix(c,'#1c1428',.36),c,mix(c,'#fff0d0',.24),mix(c,'#fff6e0',.48)];
class Px{
 constructor(w,h,ox=0,oy=0){this.w=w;this.h=h;this.ox=ox;this.oy=oy;this.a=new Array(w*h).fill(null)}
 set(x,y,c){x=Math.round(x)+this.ox;y=Math.round(y)+this.oy;if(x>=0&&y>=0&&x<this.w&&y<this.h)this.a[y*this.w+x]=c;return this}
 get(x,y){x+=this.ox;y+=this.oy;return x>=0&&y>=0&&x<this.w&&y<this.h?this.a[y*this.w+x]:null}
 rect(x,y,w,h,c){for(let j=0;j<h;j++)for(let i=0;i<w;i++)this.set(x+i,y+j,c);return this}
 // rows of characters: digits index the ramp, letters index extra colours, . is empty
 str(x,y,rows,r,ex={}){rows.forEach((s,j)=>[...s].forEach((k,i)=>{if(k!=='.')this.set(x+i,y+j,ex[k]??r[k])}));return this}
 ell(cx,cy,rx,ry,f){for(let y=Math.floor(cy-ry);y<=cy+ry;y++)for(let x=Math.floor(cx-rx);x<=cx+rx;x++){const u=(x-cx)/(rx+.3),v=(y-cy)/(ry+.3);if(u*u+v*v<=1)this.set(x,y,typeof f==='function'?f(u,v,x,y):f)}return this}
 line(x0,y0,x1,y1,c){const n=Math.max(Math.abs(x1-x0),Math.abs(y1-y0),1);for(let i=0;i<=n;i++)this.set(x0+(x1-x0)*i/n,y0+(y1-y0)*i/n,c);return this}
 curve(x0,y0,cx,cy,x1,y1,f,n=26){for(let i=0;i<=n;i++){const t=i/n,s=1-t,x=s*s*x0+2*s*t*cx+t*t*x1,y=s*s*y0+2*s*t*cy+t*t*y1;typeof f==='function'?f(x,y,t):this.set(x,y,f)}return this}
 outline(c){const add=[];for(let y=0;y<this.h;y++)for(let x=0;x<this.w;x++){const i=y*this.w+x;if(this.a[i])continue;if((x&&this.a[i-1])||(x<this.w-1&&this.a[i+1])||(y&&this.a[i-this.w])||(y<this.h-1&&this.a[i+this.w]))add.push(i)}for(const i of add)this.a[i]=c;return this}
 put(p){p.a.forEach((c,i)=>{if(c)this.a[i]=c});return this}
 canvas(){const c=document.createElement('canvas');c.width=this.w;c.height=this.h;this.paint(c.getContext('2d'));return c}
 paint(g,x=0,y=0){for(let j=0;j<this.h;j++)for(let i=0;i<this.w;i++){const c=this.a[j*this.w+i];if(c){g.fillStyle=c;g.fillRect(x+i,y+j,1,1)}}}
}
const W=28,H=42,OX=4,OY=9;            // sprite size, and where the 20 x 32 body sits in it
const layer=()=>new Px(W,H,OX,OY);
const CREAM='#f3e4c8',DARK='#1d1210',GOLD='#d9a441',RED='#a84a28';

const SKIN=[['Porcelain','#fbe3cf'],['Peach','#f7d5b1'],['Warm sand','#efc09a'],['Honey','#dfa878'],['Caramel','#c98d5e'],['Amber','#b07446'],['Chestnut','#8f5a36'],['Cocoa','#6f4329'],['Espresso','#53311f'],['Moss sprite','#a5c795']];
const HAIRC=[['Chestnut','#7a4a2e'],['Black','#34303c'],['Dark brown','#4f3222'],['Copper','#b5562c'],['Honey blond','#d3a04e'],['Platinum','#e9dcb8'],['Silver','#a9adb8'],['Auburn','#7f2f28'],['Sage','#6f9070'],['Teal','#357a78'],['Lilac','#a58acb',40],['Rose','#d9798f',40],['Midnight blue','#3b4c8c',40],['Moonlight','#cfe6ea',60]];
const EYEC=[['Teal','#2fa39a'],['Brown','#7a4a2a'],['Dark brown','#3d261c'],['Blue','#3f7fc4'],['Grey','#7d8694'],['Green','#4f8f42'],['Hazel','#a07a32'],['Amber','#d08a28'],['Violet','#8a62c0'],['Navy','#2d3f78'],['Ruby','#c23b48',40],['Gold','#e8c02e',40]];
const DYES=[['Pine','#3f6660'],['Rust','#a84a28'],['Ink','#38343f'],['Cream','#e6d6b4'],['Mustard','#cf9434'],['Berry','#8a3348'],['Denim','#47658f'],['Moss','#6b7a3a'],['Plum','#66477a'],['Rose','#cf7f86'],['Sky','#7fb0c4'],['Walnut','#6b4129']];
const c=i=>DYES[i][1];

// ---------- hair ----------
const CAP=['.......333332.......','......33443322......','.....3344332222.....','.....3433222221.....','.....2332222221.....'];
const cap=(p,r)=>p.str(0,6,CAP,r);
const sides=(p,r,to)=>{for(let y=11;y<=to;y++){p.set(5,y,r[y%3?2:3]);p.set(14,y,r[y%3?1:2])}};
const HAIR=[
['Top knot',(p,r)=>{cap(p,r).str(0,2,['........3322........','.......343221.......','........2221........'],r);sides(p,r,14)}],
['Short crop',(p,r)=>{cap(p,r);sides(p,r,11)}],
['Bob',(p,r)=>{cap(p,r);sides(p,r,16);p.set(4,14,r[3]).set(4,15,r[2]).set(4,16,r[2]).set(15,14,r[1]).set(15,15,r[1]).set(15,16,r[1])}],
['Long and straight',(p,r)=>{cap(p,r);sides(p,r,20);for(let y=13;y<21;y++)p.set(4,y,r[y%4?2:3]).set(15,y,r[1])},(p,r)=>p.rect(4,10,12,11,r[1])],
['Ponytail',(p,r)=>{cap(p,r);sides(p,r,11)},(p,r)=>p.str(14,5,['.33..','3432.','.3322','..322','..322','..221','..221','..21.','..1..'],r)],
['Big curls',(p,r)=>{p.str(0,4,['......33..332.......','....3343334322......','...334333333222.....','...33333322322221...','..3333322222222211..','..33332222222222211.','...33222222222211...'],r);for(let y=11;y<16;y++)p.set(3+(y%2),y,r[3]).set(4,y,r[2]).set(5,y,r[y%2+1]).set(14,y,r[2]).set(15,y,r[1]).set(16-(y%2),y,r[1])},(p,r)=>p.ell(9.5,10,8,7,r[1])],
['Two braids',(p,r)=>{cap(p,r).set(9,6,r[1]).set(9,7,r[1]);sides(p,r,15);for(let y=15;y<22;y++){p.set(4,y,r[y%2?3:1]).set(5,y,r[y%2?2:3]).set(14,y,r[y%2?1:2]).set(15,y,r[y%2?2:1])}p.rect(4,20,2,1,GOLD).rect(14,20,2,1,GOLD)}],
['Side swoop',(p,r)=>{cap(p,r).str(5,10,['3433222221','33322....1','332......1'],r);p.set(5,13,r[2])}],
['Spikes',(p,r)=>{cap(p,r).str(0,3,['....3...3...2.......','....33.333.322..2...','.....33333322222....'],r);sides(p,r,12);p.set(3,8,r[3]).set(4,8,r[3]).set(15,8,r[1]).set(16,7,r[1])}],
['Buzz cut',(p,r)=>p.str(0,6,['.......222221.......','......22222211......','......21212121......'],r)],
['Shaved',()=>{}],
['Space buns',(p,r)=>{cap(p,r).str(3,2,['.332.....332..','33322...33221.','33222...32221.','.222.....221..'],r);sides(p,r,13)},null,50],
['Loose waves',(p,r)=>{cap(p,r);sides(p,r,19);for(let y=9;y<21;y++){const s=y%4<2?1:0;p.set(4-s,y,r[3]).set(4,y,r[2]).set(15,y,r[1]).set(15+s,y,r[2])}},(p,r)=>p.rect(4,10,12,11,r[1]),50],
['Mohawk',(p,r)=>p.str(7,1,['..33..','.3432.','.3432.','.3322.','.3322.','.3322.','.3221.','..21..'],r),null,60],
['Braided crown',(p,r)=>{cap(p,r);for(let x=5;x<15;x++)p.set(x,7+(x<7||x>12?1:0),r[x%2?4:1]).set(x,8+(x<7||x>12?1:0),r[x%2?1:3]);sides(p,r,15)},null,60]
];
const EYES=['Round','Sleepy','Lashes','Wide','Smiling','Starry'];

// ---------- clothes: t is a ramp, x and y are body pixels ----------
const BODY=['.....023....320.....','.....0223333220.....','....02023333202 0....'.replace(' ',''),'....020233332020....','....020223322020....','...0..022222 2..0...'.replace(' ',''),'....000111111000....'];
const inside=(x,y)=>x>6&&x<13&&y>16&&y<23;
const shirt=(p,t,o,sk)=>{
 p.str(0,17,BODY,t);
 if(o.sleeve!=='long'){const from=o.sleeve==='none'?18:20;for(let y=from;y<22;y++)p.set(5,y,sk[2]).set(14,y,sk[1]);if(o.sleeve==='none')p.set(6,18,sk[2]).set(13,18,sk[1])}
 if(o.f)for(let y=17;y<23;y++)for(let x=5;x<15;x++){if(!p.get(x,y)||p.get(x,y)===t[0])continue;if((x<7||x>12)&&(o.sleeve!=='long'&&y>19))continue;const k=o.f(x,y,t);if(k)p.set(x,y,k)}
};
const SHIRT=[
['T-shirt',{},1],['Long sleeve',{sleeve:'long'},0],
['Striped',{sleeve:'long',f:(x,y,t)=>y%2?CREAM:t[2]},6],
['Turtleneck',{sleeve:'long',neck:1},5],
['Button-up',{sleeve:'long',f:(x,y,t)=>x===9&&y>17?(y%2?t[0]:t[1]):(y===17&&(x===7||x===12)?t[4]:0)},3],
['Checked',{sleeve:'long',f:(x,y,t)=>x%3===1&&y%3===0?t[4]:x%3===1||y%3===0?t[1]:0},7],
['Star tee',{f:(x,y)=>((x===9||x===10)&&y>18&&y<22)||(y===20&&x>7&&x<12)?'#f2cf6a':0},2],
['Heart tee',{f:(x,y)=>(y===19&&(x===8||x===11))||(y===20&&x>7&&x<12)||(y===21&&(x===9||x===10))?'#d9535a':0},3],
['Tank top',{sleeve:'none'},4],
['Knit jumper',{sleeve:'long',f:(x,y,t)=>(x+y)%2?t[3]:t[1]},9],
['Bell curve tee',{f:(x,y)=>inside(x,y)&&(y===22||(y===21&&x>7&&x<12)||(y>18&&(x===9||x===10)))?'#f2cf6a':0},6,50],
['Scatter plot tee',{f:(x,y)=>[[7,21],[8,20],[9,21],[9,19],[10,19],[11,18],[12,19],[12,18]].some(q=>q[0]===x&&q[1]===y)?'#d9535a':0},3,50],
['Rainbow jumper',{sleeve:'long',f:(x,y)=>['#c94f4a','#dd8a3c','#e6c44c','#6d9a56','#4a83a8','#7a5aa0'][y-17]},3,80],
['Galaxy top',{sleeve:'long',f:(x,y,t)=>(x*7+y*5)%11===0?'#fff3c4':(x+y)%4===0?'#7a5aa0':'#33305e'},8,90]
];
const jacket=(p,t,o)=>{
 const to=o.len||23,gap=o.closed?0:o.gap||2;
 p.str(0,17,BODY,t);
 for(let y=24;y<=to;y++){p.set(5,y,t[0]).set(14,y,t[0]);for(let x=6;x<14;x++)p.set(x,y,t[x<9?2:1]);if(y===to)for(let x=5;x<15;x++)p.set(x,y,t[0])}
 if(!gap){for(let y=18;y<=to-1;y++)p.set(9,y,t[1]);}
 else for(let y=17;y<=to;y++)for(let x=10-gap/2;x<10+gap/2;x++)p.a[(y+OY)*W+x+OX]=null;
 if(gap)for(let y=18;y<=to;y++)p.set(9-gap/2,y,t[3]).set(10+gap/2,y,t[1]);
 if(o.sleeve==='none')for(let y=18;y<23;y++)for(const x of[3,4,5,14,15,16])p.a[(y+OY)*W+x+OX]=null;
 if(o.f)for(let y=17;y<=to;y++)for(let x=5;x<15;x++){const q=p.get(x,y);if(!q||q===t[0])continue;const k=o.f(x,y,t);if(k)p.set(x,y,k)}
 if(o.hood)p.str(5,16,['.23....31.','2223..3211'],t);
};
const JACKET=[
['None',null],
['Open jacket',{},0],
['Denim jacket',{f:(x,y,t)=>y===19&&(x===7||x===12)?GOLD:y===18?t[3]:0},6],
['Cardigan',{f:(x,y,t)=>(x===8&&y%2)?CREAM:x%2?t[1]:0},4],
['Lab coat',{len:27,gap:2,f:(x,y,t)=>y===20&&x===12?'#47658f':0},'#eef0ea'],
['Hoodie',{closed:1,hood:1,f:(x,y,t)=>y===21&&x>7&&x<12?t[1]:0},2],
['Raincoat',{closed:1,len:26,hood:1,f:(x,y)=>x===9&&y%3===0?DARK:0},'#e2b32f'],
['Gilet',{sleeve:'none',f:(x,y,t)=>y%2?t[1]:0},7],
['Puffer',{closed:1,f:(x,y,t)=>y%2?t[1]:t[3]},1],
['Blazer',{f:(x,y,t)=>(y===18&&(x===7||x===12))||(y===19&&(x===8||x===11))?t[4]:0},8],
['Long coat',{len:27,f:(x,y,t)=>y===22?t[0]:0},11],
['Greenhouse robe',{len:29,gap:2,f:(x,y,t)=>x===8||x===11?GOLD:0},0,90],
['Starry robe',{len:29,gap:2,f:(x,y,t)=>(x*5+y*3)%13===0?'#ffe6a0':x===8||x===11?'#b9c4e8':0},'#34386e',120],
['Patchwork coat',{len:26,f:(x,y)=>[['#a84a28','#cf9434'],['#3f6660','#e6d6b4']][(y>>1)%2][(x>>1)%2]},1,90],
['Fern jacket',{f:(x,y)=>(x+y)%3===0?'#a9c96a':(x-y+30)%4===0?'#36592f':0},7,80]
];
const leg=(x)=>x<10;
const PANTS=[
['Jeans',{},6],['Trousers',{},2],
['Shorts',{to:25},7],
['Skirt',{skirt:26},5],
['Long skirt',{skirt:28},8],
['Dungarees',{bib:1},6],
['Leggings',{f:(x,y,t)=>y%2?t[1]:0},0],
['Wide legs',{wide:1},4],
['Cargo trousers',{f:(x,y,t)=>y===26&&(x===7||x===12)?t[4]:0},7],
['Checked trousers',{f:(x,y,t)=>(x+y)%2?t[4]:0},11],
['Starry trousers',{f:(x,y)=>(x*3+y*5)%7===0?'#ffe6a0':0},'#34386e',50],
['Petal skirt',{skirt:26,f:(x,y,t)=>y===25&&x%2?'#ffe0e0':y===24&&!(x%3)?t[4]:0},9,60],
['Moss trousers',{f:(x,y)=>(x*2+y*3)%5===0?'#a9c96a':(x+y)%6===0?'#e8a0b0':0},7,60]
];
const pants=(p,t,o)=>{
 p.str(0,23,['......02233220......','......02233220......','......02322320......','......02200220......','......020..020......'],t);
 if(o.to)p.rect(6,26,3,2,null).rect(11,26,3,2,null).rect(6,o.to,8,1,null).str(6,o.to,['01100110'],t);
 if(o.wide)p.str(5,25,['0223003220','0223003220','02220.2220'.replace('.','0')],t);
 if(o.skirt){for(let y=23;y<=o.skirt;y++){const w=Math.min(5+Math.floor((y-22)/2),6);for(let x=10-w;x<10+w;x++)p.set(x,y,t[x===10-w||x===9+w||y===o.skirt?0:x%3===0?1:x<9?3:2])}}
 if(o.f)for(let y=23;y<29;y++)for(let x=4;x<16;x++){const q=p.get(x,y);if(q&&q!==t[0]){const k=o.f(x,y,t);if(k)p.set(x,y,k)}}
};
const BOOT=['......020..020......','.....0220..0220.....','.....0000..0000.....'];
const both=(p,x,y,r,t,ex)=>{p.str(x,y,r,t,ex);p.str(19-x-r[0].length+1,y,r.map(s=>[...s].reverse().join('')),t,ex)};
const SHOES=[
['Boots',(p,t)=>both(p,5,27,['.030','.020','0220','0000'],t),11],
['Trainers',(p,t)=>both(p,5,28,['.0..','0230','wwww'],t,{w:'#efe6d2'}),1],
['High tops',(p,t)=>both(p,5,27,['.020','.w20','0220','wwww'],t,{w:'#efe6d2'}),2],
['Wellies',(p,t)=>both(p,5,26,['0330','0230','.020','0220','0000'],t),'#e2b32f'],
['Sandals',(p,t,sk)=>both(p,5,28,['....','0f20','0000'],t,{f:sk[2]}),11],
['Loafers',(p,t)=>both(p,5,29,['0320','0000'],t),5],
['Slippers',(p,t)=>both(p,5,29,['0440','0220'],t),9],
['Ankle boots',(p,t)=>both(p,5,28,['.030','0220','0000'],t),0],
['Clogs',(p,t)=>both(p,5,29,['0330','0110'],t),4],
['Running shoes',(p,t)=>both(p,5,28,['.0..','0w20','4444'],t,{w:'#fff'}),10],
['Frog wellies',(p,t)=>both(p,5,26,['0330','0230','.020','wd20','0000'],t,{w:'#fff',d:DARK}),'#6d9a56',50],
['Winged boots',(p,t)=>both(p,3,26,['w...30','ww.020','.ww020','..0220','..0000'],t,{w:'#f4f0e4'}),4,80],
['Glow boots',(p,t)=>both(p,5,27,['.030','.020','0220','gggg'],t,{g:'#8ff0dc'}),2,80]
];
// ---------- things on the head: cut hides hair above that row ----------
const HEAD=[
['None',null],
['Beanie',(p,t)=>p.str(0,3,['.......333222.......','......33232221......','.....3323232221.....','.....3323232221.....','.....gggggggggg.....'],t,{g:GOLD}).outline(t[0]),5,7],
['Straw hat',(p,t)=>p.str(0,4,['.......334432.......','......33434322......','......rrrrrrrr......','..3343434343434322..','...22222222222211...'],t,{r:RED}).outline(t[0]),'#d9b25c',7],
['Beret',(p,t)=>p.str(0,3,['..........1.........','....333333222.......','...33433322222......','....2222222221......'],t).outline(t[0]),5,6],
['Cap',(p,t)=>p.str(0,4,['.......333222.......','......33432221......','.....3343322221.....','.....22222222221111.','.............1111111'],t).outline(t[0]),6,7],
['Flower crown',p=>{for(let i=0;i<10;i++)p.set(5+i,7+(i<2||i>7?1:0),'#4f7a3a');[[5,8,'#e8a0b0'],[7,7,'#fff3d8'],[9,6,'#d9535a'],[10,7,'#f2cf6a'],[12,7,'#e8a0b0'],[14,8,'#fff3d8']].forEach(([x,y,k])=>p.set(x,y,k).set(x,y-1,k));p.outline('#22301c')}],
['Headband',(p,t)=>p.str(5,8,['3332222211'],t),1],
['Bow',(p,t)=>p.str(11,3,['33.22','34122','33.22'],t).outline(t[0]),5],
['Headphones',(p,t)=>{p.curve(4,10,4,3,9.5,3.6,DARK).curve(9.5,3.6,15,3,15,10,DARK).rect(3,10,2,4,t[2]).rect(15,10,2,4,t[1]).set(3,10,t[4])},1],
['Headscarf',(p,t)=>{p.str(0,5,['.......333332.......','......33333322......','.....3333322222.....','.....3332222222.....','....3332....2221....','....32........21....','....32........21....','....32........21....','....32........21....','....332......221....','.....332....221.....','.....3332222211.....','.....0333222110.....'],t).outline(t[0])},9,99],
['Little sprout',p=>p.str(8,1,['33.44','.323.','..2..','..2..'],ramp('#7fa84a')).outline('#22301c')],
['Pointy hat',(p,t)=>p.str(0,-5,['............22......','...........321......','..........332.......','.........3322.......','.........3322.......','........33322.......','........333222......','.......3332222......','.......3333222......','......gggggggg......','..33333333222222....'.replace('....','....'),'..22222222222111....'],t,{g:GOLD}).outline(t[0]),8,6,70],
['Mushroom cap',(p,t)=>p.str(0,1,['......333332........','....3ww3333222......','...33ww333ww222.....','..3333333 3ww2222....'.replace(' ',''),'..3ww33333322222....','.33ww3333333322ww...','.3333333333222ww....','..ccccccccccccc.....'],t,{w:CREAM,c:'#d9c39a'}).outline(t[0]),'#b8402f',7,70],
['Cat ears',(p,t)=>p.str(4,2,['3.........2','33.......22','3k3.....2k2','3333...2222'],t,{k:'#e8a0b0'}).outline(t[0]),2,0,50],
['Bobble hat',(p,t)=>p.str(0,0,['........wwww........','........wwww........','.......333222.......','......3w3w2w21......','.....3333222221.....','.....3w3w2w2w21.....','.....wwwwwwwwww.....'],t,{w:CREAM}).outline(t[0]),0,7,50],
['Graduation cap',(p,t)=>p.str(0,1,['.........33.........','.....3333332222.....','..333333332222222...','.....3333222222.g...','......33322222..g...','......22222111.gg...'],t,{g:GOLD}).outline(t[0]),2,6,100],
['Golden crown',p=>p.str(5,2,['3...3...2.','33.343.22.','3333r32222','2222222111'],ramp('#e0ae3a'),{r:'#c23b48'}).outline('#3a2410'),null,0,150]
];
const lens=(p,k,g)=>{for(const x of[6,11]){p.rect(x,11,4,4,k);p.rect(x+1,12,2,2,null)}if(g)p.rect(7,12,2,2,g).rect(12-1+1,12,2,2,g)};
const FACE=[
['None',null],
['Round glasses',p=>{const k='#3a2a22';for(const x of[6,10])p.set(x+1,11,k).set(x+2,11,k).set(x+1,14,k).set(x+2,14,k);p.set(6,12,k).set(6,13,k).set(13,12,k).set(13,13,k).set(9,12,k).set(10,12,k)}],
['Gold glasses',p=>{const k='#c99a34';p.rect(6,11,3,1,k).rect(11,11,3,1,k).rect(6,14,3,1,k).rect(11,14,3,1,k).rect(9,12,2,1,k)}],
['Freckles',(p,t,sk)=>p.set(6,14,sk[1]).set(8,14,sk[1]).set(11,14,sk[1]).set(13,14,sk[1]).set(9,13,sk[1])],
['Rosy cheeks',p=>p.rect(6,14,2,1,'#e58a80').rect(12,14,2,1,'#e58a80')],
['Plaster',p=>p.rect(11,14,3,1,'#f0d9b0').set(12,14,'#c98a70')],
['Sunglasses',p=>p.rect(6,12,3,2,'#17141c').rect(11,12,3,2,'#17141c').rect(9,12,2,1,'#17141c').set(6,12,'#5a5f78').set(11,12,'#5a5f78')],
['Moustache',(p,t,sk,h)=>p.rect(8,14,4,1,h[1]).set(7,15,h[1]).set(12,15,h[1])],
['Beard',(p,t,sk,h)=>p.str(6,13,['1......1','11....11','.111111.','..2222..'],h)],
['Star sticker',p=>p.set(12,14,'#f2cf6a').set(13,13,'#f2cf6a').set(13,14,'#f2cf6a').set(13,15,'#f2cf6a')],
['Whiskers',p=>p.set(5,14,'#3a2a22').set(6,14,'#3a2a22').set(13,14,'#3a2a22').set(14,14,'#3a2a22').set(9,14,'#c46a6a').set(10,14,'#c46a6a')],
['Heart glasses',p=>{const k='#d9535a';for(const x of[6,11])p.set(x,11,k).set(x+2,11,k).rect(x,12,3,2,k).set(x+1,14,k);p.set(9,12,k).set(10,12,k).set(6,12,'#ffb3b0').set(11,12,'#ffb3b0')},null,40],
['Moon marks',p=>p.set(9,9,'#cfe6ea').set(8,10,'#cfe6ea').set(9,11,'#cfe6ea').set(6,14,'#8fc7d6').set(13,14,'#8fc7d6'),null,40]
];
const EXTRA=[
['None',null],
['Scarf',(p,t)=>p.str(5,16,['.33322221.','3333222211','......332.','......322.','......221.'],t),4],
['Satchel',(p,t)=>{p.line(7,17,13,22,t[1]);p.rect(12,21,5,4,t[2]).rect(12,21,5,1,t[3]).set(14,22,GOLD);for(let x=12;x<17;x++)p.set(x,25,t[0])},11],
['Apron',(p,t)=>{p.rect(8,18,4,2,t[2]).rect(7,20,6,6,t[2]).rect(8,22,4,2,t[1]).set(7,17,t[1]).set(12,17,t[1]);for(let x=7;x<13;x++)p.set(x,26,t[0])},3],
['Pendant',p=>p.set(8,17,GOLD).set(11,17,GOLD).set(8,18,GOLD).set(11,18,GOLD).set(9,19,'#5fc7bb').set(10,19,'#5fc7bb').set(9,20,'#2f8f88')],
['Bow tie',(p,t)=>p.str(7,17,['3.33.2','.3202.'.replace('0','1'),'3....2'],t),1],
['Tie',(p,t)=>p.rect(9,17,2,1,t[1]).rect(9,18,2,4,t[2]).set(9,18,t[3]).set(9,20,t[3]).set(10,21,t[1]),5],
['Braces',(p,t)=>p.rect(8,18,1,6,t[2]).rect(11,18,1,6,t[1]),11],
['Name badge',p=>{p.line(8,17,9,20,'#47658f').line(11,17,10,20,'#47658f').rect(8,20,4,3,'#f6efdc').set(8,21,'#a84a28').set(10,21,'#8a8f9c').set(11,21,'#8a8f9c')}],
['Belt',(p,t)=>p.rect(6,23,8,1,t[1]).rect(9,23,2,1,GOLD),11],
['Shawl',(p,t)=>p.str(4,17,['.322....221.'.slice(0,12),'33322..32211','333222222111','.3.2.2.2.1..'],t),8],
['Medal',p=>p.line(8,17,9,19,'#c23b48').line(11,17,10,19,'#c23b48').rect(9,20,2,2,'#e0ae3a').set(9,20,'#fff0b0'),null,40],
['Backpack',(p,t)=>p.rect(7,17,1,5,t[1]).rect(12,17,1,5,t[1]),1,60,(p,t)=>p.rect(3,16,14,9,t[2]).rect(3,16,14,1,t[3]).rect(15,17,2,8,t[1]).outline(t[0])],
['Cape',(p,t)=>p.str(5,16,['.333g2221.'],t,{g:GOLD}),5,80,(p,t)=>{for(let y=17;y<30;y++){const w=Math.min(6+Math.floor((y-17)/3),9);for(let x=10-w;x<10+w;x++)p.set(x,y,t[x%4===0?1:2])}p.outline(t[0])}],
['Fairy wings',()=>{},10,120,(p,t)=>{const w=[t[2],t[3],t[4]];p.ell(1,17,3.4,5,(u,v)=>w[u<-.3?2:1]).ell(18,17,3.4,5,(u,v)=>w[u>.3?2:1]).ell(2,24,2.6,3,w[0]).ell(17,24,2.6,3,w[0]).outline(mix(t[2],'#ffffff',.1))}]
];
const HELD=[
['Nothing',null],
['Watering can',(p,t)=>p.str(15,19,['..333...','3.....3.','.32222.3','..2222.3','..2221..','..1111..'].map(s=>s),t).outline(t[0]),0],
['Book',(p,t)=>p.str(15,20,['3322','3w22','3222','wwww'],t,{w:CREAM}).outline(t[0]),1],
['Mug',(p,t)=>p.set(17,17,'#cfc8c0').set(16,18,'#cfc8c0').str(15,20,['332.','3222','332.'],t).outline(t[0]),3],
['Trowel',p=>p.rect(16,21,1,2,'#7a4a2a').str(15,16,['.3.','332','322','.2.','.1.'],ramp('#a9adb8')).outline(DARK)],
['Flower',p=>p.rect(16,17,1,6,'#5f8a3e').set(17,20,'#7fa84a').str(14,13,['.r.r.','rrrrr','.ryr.','rrrrr','.r.r.'],[],{r:'#d9798f',y:'#f2cf6a'}).set(15,22,'#5f8a3e')],
['Clipboard',p=>p.rect(15,18,5,6,'#8a5a34').rect(16,19,3,4,CREAM).set(17,18,'#a9adb8').set(16,20,'#6e4a34').set(17,20,'#6e4a34').set(16,22,'#a84a28').set(17,21,'#a84a28').set(18,20,'#a84a28').outline(DARK)],
['Magnifying glass',p=>p.ell(18,17,2,2,'#b9d6c0').set(17,16,'#fff').outline('#3a2a22').line(16,20,15,22,RED)],
['Pencil',p=>p.rect(16,16,2,6,'#e2b32f').rect(16,16,1,6,'#f2cf6a').rect(16,22,2,1,'#e8a0b0').set(16,15,'#efc09a').set(16,14,DARK).outline('#3a2410')],
['Basket',p=>p.curve(15,22,18,16,21,22,'#8a5a34').rect(15,22,7,3,'#b5803f').set(16,23,'#8a5a34').set(18,23,'#8a5a34').set(20,23,'#8a5a34').set(16,21,'#d9535a').set(18,21,'#d9535a').set(19,21,'#6d9a56').outline('#3a2410')],
['Apple',p=>p.str(15,20,['.g..','3322','3222','.21.'],ramp('#c23b48'),{g:'#6d9a56'}).outline('#3a1414')],
['Lantern',p=>p.rect(17,17,1,2,DARK).rect(16,19,3,1,'#6e4a34').rect(16,20,3,3,'#ffdf86').set(17,21,'#fff8d8').rect(16,23,3,1,'#6e4a34').outline(DARK),null,60],
['Butterfly net',p=>p.line(15,24,18,11,'#8a5a34').ell(19,8,2.6,3.4,(u,v,x,y)=>(x+y)%2?'#e8efe6':'#b9cfc8').outline('#6e4a34'),null,50],
['Umbrella',(p,t)=>p.rect(16,4,1,20,'#6e4a34').str(9,-1,['......3......','...3333222...','.33343322221.','3333332222211','3..3..2..2..1'],t).outline(t[0]),1,70]
];
const opt=(a,priceAt,dyeAt)=>a.map((o,i)=>({i,name:o[0],price:o[priceAt]||0,dye:o[dyeAt]}));
const dyeOf=d=>d===undefined||d===null?null:typeof d==='string'?d:c(d);
// what the player can choose; colour = which list tints it
const SLOTS={
 skin:{n:'Skin',opts:SKIN.map(([name,hex],i)=>({i,name,hex,price:0}))},
 hair:{n:'Hair',opts:HAIR.map((o,i)=>({i,name:o[0],price:o[3]||0})),color:'hairC'},
 hairC:{n:'Hair colour',opts:HAIRC.map(([name,hex,price=0],i)=>({i,name,hex,price}))},
 eyes:{n:'Eyes',opts:EYES.map((name,i)=>({i,name,price:0})),color:'eyesC'},
 eyesC:{n:'Eye colour',opts:EYEC.map(([name,hex,price=0],i)=>({i,name,hex,price}))},
 shirt:{n:'Shirt',opts:opt(SHIRT,3,2),color:'dye'},
 jacket:{n:'Jacket',opts:opt(JACKET,3,2),color:'dye'},
 pants:{n:'Bottoms',opts:opt(PANTS,3,2),color:'dye'},
 shoes:{n:'Shoes',opts:opt(SHOES,3,2),color:'dye'},
 head:{n:'Headwear',opts:HEAD.map((o,i)=>({i,name:o[0],price:o[4]||0,dye:o[2]})),color:'dye'},
 face:{n:'Face',opts:opt(FACE,3,9)},
 extra:{n:'Accessory',opts:opt(EXTRA,3,2),color:'dye'},
 held:{n:'In hand',opts:opt(HELD,3,2),color:'dye'}
};
const START={skin:1,hair:0,hairC:0,eyes:0,eyesC:0,shirt:0,jacket:1,pants:1,shoes:0,head:0,face:0,extra:0,held:0,dyes:{}};
function build(look,{blink=false}={}){
 const L={...START,...look},d=L.dyes||{},g=k=>SLOTS[k].opts[L[k]]?L[k]:0;
 const tint=k=>{const o=SLOTS[k].opts[g(k)],h=d[k]!==undefined?c(d[k]):dyeOf(o.dye);return ramp(h||c(1))};
 const sk=ramp(SKIN[g('skin')][1]);sk[0]=mix(sk[2],'#2a1210',.72);sk[1]=mix(sk[2],'#8a3a28',.3);
 const h=ramp(HAIRC[g('hairC')][1]),out=layer(),add=f=>{const p=layer();f(p);out.put(p)};
 const ex=EXTRA[g('extra')],hd=HEAD[g('head')],hr=HAIR[g('hair')],te=tint('extra'),th=tint('head');
 const cut=p=>{const n=hd[3]||0;if(n)for(let y=-OY;y<(n>90?40:n);y++)for(let x=-OX;x<W-OX;x++)p.a[(y+OY)*W+x+OX]=null};
 if(ex[4])add(p=>ex[4](p,te));
 if(hr[2])add(p=>{hr[2](p,h);p.outline(h[0]);cut(p)});
 add(p=>{ // skin
  p.str(0,6,['.......222222.......','......22222222......','......22222222......','......22222222......','......22222222......','......22222222......','......22222222......','......22222222......','......2k2222k1......','.......222221.......'],sk,{k:mix(sk[2],'#e0645a',.28)}).outline(sk[0]);
  p.rect(9,16,2,2,sk[1]).rect(4,22,2,1,sk[2]).set(5,22,sk[1]).rect(14,22,2,1,sk[1]).set(15,22,sk[2]);
  p.str(3,22,['0..0'],sk).str(13,22,['0..0'],sk).rect(4,23,2,1,sk[0]).rect(14,23,2,1,sk[0]);
  p.str(6,23,['02222220','02222220','02200220','020..020','020..020','020..020'],sk).str(5,29,['0220..0220','0000..0000'],sk)});
 const pn=PANTS[g('pants')],tp=tint('pants');
 const sh=SHOES[g('shoes')];
 if(pn[1].skirt||pn[1].wide){add(p=>sh[1](p,tint('shoes'),sk));add(p=>pants(p,tp,pn[1]))}else{add(p=>pants(p,tp,pn[1]));add(p=>sh[1](p,tint('shoes'),sk))}
 const st=SHIRT[g('shirt')],ts=tint('shirt');
 add(p=>{shirt(p,ts,st[1],sk);if(st[1].neck)p.rect(8,16,4,1,ts[3]).rect(8,17,4,1,ts[2])});
 if(pn[1].bib)add(p=>p.rect(8,19,4,5,tp[2]).rect(8,19,1,5,tp[3]).rect(9,20,2,2,tp[1]).set(8,18,tp[1]).set(11,18,tp[1]).set(8,17,tp[1]).set(11,17,tp[1]).rect(7,22,6,2,tp[2]).set(8,19,GOLD).set(11,19,GOLD));
 const jk=JACKET[g('jacket')];if(jk[1])add(p=>jacket(p,tint('jacket'),jk[1]));
 if(ex[1])add(p=>ex[1](p,te));
 add(p=>{hr[1](p,h);if(hr[0]!=='Shaved'&&hr[0]!=='Buzz cut')p.outline(h[0]);cut(p)});
 add(p=>{ // eyes
  const i=EYEC[g('eyesC')][1],k='#1d1a1c',w='#f7f8f2',b='#b9dfdc',s=EYES[g('eyes')];
  const pair=(dx,y,col)=>p.set(9-dx,y,col).set(10+dx,y,col); // dx 1 is next to the nose, 2 is outside
  if(blink){pair(1,13,k);pair(2,13,k);return}
  if(s==='Round'){pair(2,12,b);pair(1,12,k);pair(2,13,w);pair(1,13,i)}
  if(s==='Sleepy'){pair(2,12,k);pair(1,12,k);pair(2,13,w);pair(1,13,i)}
  if(s==='Lashes'){pair(3,12,k);pair(3,11,k);pair(2,12,k);pair(1,12,k);pair(2,13,w);pair(1,13,i)}
  if(s==='Wide'){pair(2,11,k);pair(1,11,k);pair(2,12,w);pair(1,12,k);pair(2,13,w);pair(1,13,i)}
  if(s==='Smiling'){pair(3,14,k);pair(2,13,k);pair(1,13,k)}
  if(s==='Starry'){pair(2,12,i);pair(1,12,w);pair(2,13,mix(i,'#ffffff',.5));pair(1,13,i)}
 });
 const fc=FACE[g('face')];if(fc[1])add(p=>fc[1](p,null,sk,h));
 if(hd[1])add(p=>hd[1](p,th));
 const hl=HELD[g('held')];if(hl[1])add(p=>{hl[1](p,tint('held'))});
 if(hl[1])out.set(15,22,sk[2]).set(14,22,sk[1]);
 return out;
}
const cache=new Map();
// step 1 and 2 lift one foot, breathe lowers the upper body by a pixel
function sprite(look,{step=0,blink=false,breathe=false}={}){
 const key=JSON.stringify([look,step,blink,breathe]);if(cache.has(key))return cache.get(key);
 const p=build(look,{blink}),cv=document.createElement('canvas');cv.width=W;cv.height=H;const g=cv.getContext('2d');
 const src=p.canvas(),knee=OY+24;
 if(step){const m=OX+10,a=step===1?0:m,b=step===1?m:W-m,o=step===1?m:0,q=step===1?W-m:m;g.drawImage(src,0,0,W,knee,0,0,W,knee);g.drawImage(src,o,knee,q,H-knee,o,knee,q,H-knee);g.drawImage(src,a,knee+1,b,H-knee-1,a,knee,b,H-knee-1)}
 else if(breathe){g.drawImage(src,0,knee,W,H-knee,0,knee,W,H-knee);g.drawImage(src,0,0,W,knee-1,0,1,W,knee-1)}
 else g.drawImage(src,0,0);
 if(cache.size>400)cache.clear();cache.set(key,cv);return cv;
}
// crop is [x, y, w, h] in sprite pixels
function drawCharacter(cv,look,{scale=4,crop=[0,0,W,H],...o}={}){
 cv.width=crop[2]*scale;cv.height=crop[3]*scale;const g=cv.getContext('2d');g.imageSmoothingEnabled=false;
 g.drawImage(sprite(look,o),...crop,0,0,cv.width,cv.height);
}
return{Px,ramp,mix,hex,SLOTS,DYES,START,W,H,sprite,drawCharacter,build}})();
