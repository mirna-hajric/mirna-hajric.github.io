// The picture of every single page. A picture has to show what the text below it describes: the same plants, the same people, the same numbers.
// The parts of a picture are separated by |, and = puts a sign under a part:
//   l4  a plant with 4 leaves (the sign shows the 4)      h80  a plant that is 80 high, compared with the other h plants
//   m5  five small plants, or m2,4,5 with these leaves    oRED  a red pot      p  a person, p#7 with a shirt number, p4 with look 4
//   g20  a group of 20 people, g5s five who look the same. An a at the end (g5a) means: the page names no number  b:A/B  a board with the lines A and B      c:cup  a card with a little picture
//   > <> + * x ?  signs between the parts                  @beds  one of the big pictures from scenes.js
// In texts, ~ stands for =, * for a times sign and ^ for a small 2.
(()=>{
const O='#1d1210',FOLK=LessonKit.folk,WHO={ANA:0,TOM:1,LEA:2,BEN:3,MIA:4,MAX:5,CEM:6,CLEO:7,DAN:1};
const FONT=Object.fromEntries(('A 2,5,7,5,5;B 6,5,6,5,6;C 3,4,4,4,3;D 6,5,5,5,6;E 7,4,6,4,7;F 7,4,6,4,4;G 3,4,5,5,3;H 5,5,7,5,5;I 1,1,1,1,1,1;J 1,1,1,5,2;K 5,5,6,5,5;L 4,4,4,4,7;M 17,27,21,17,17,5;N 9,13,11,9,9,4;O 2,5,5,5,2;P 6,5,6,4,4;Q 2,5,5,7,3;R 6,5,6,5,5;S 3,4,2,1,6;T 7,2,2,2,2;U 5,5,5,5,7;V 5,5,5,5,2;W 17,17,21,27,17,5;X 5,5,2,5,5;Y 5,5,2,2,2;Z 7,1,2,4,7;0 7,5,5,5,7;1 2,6,2,2,7;2 7,1,7,4,7;3 7,1,7,1,7;4 5,5,7,1,1;5 7,4,7,1,7;6 7,4,7,5,7;7 7,1,1,2,2;8 7,5,7,5,7;9 7,5,7,1,7;. 0,0,0,0,1,1;, 0,0,0,1,1,1;- 0,0,7,0,0;+ 0,2,7,2,0;~ 0,7,0,7,0;* 0,5,2,5,0;% 5,1,2,4,5;? 6,1,2,0,2;! 1,1,1,0,1,1;< 1,2,4,2,1;: 0,1,0,1,0,1;^ 6,2,4,6,0;( 1,2,2,2,1,2;) 2,1,1,1,2,2;° 2,5,2,0,0').split(';').map(s=>{const k=s[0],v=s.slice(2).split(',').map(Number);return[k,{r:v.slice(0,5),w:v[5]||3}]}));
const wide=s=>[...s].reduce((n,k)=>n+(k===' '?2:FONT[k]?FONT[k].w+1:0),-1);
const write=(a,s,x,y,f,z=1)=>{for(const k of s){const q=FONT[k];if(k===' '){x+=2*z;continue}if(!q)continue;q.r.forEach((r,j)=>{for(let i=0;i<q.w;i++)if(r>>(q.w-1-i)&1)a.px(x+i*z,y+j*z,z,z,f)});x+=(q.w+1)*z}};
const PAL={o:O,y:'#f7cf6b',Y:'#dc9a45',r:'#d0562f',b:'#8fc0d8',B:'#4d7f9e',g:'#6f8a3a',G:'#9db35a',w:'#f6e8cc',k:'#8f5c37',s:'#a9afbd',p:'#e3a0a0'};
const ICON=Object.fromEntries(Object.entries({
moon:'...yyy.....,..yyy......,.yyy.......,.yyy.......,.yyy.......,.yyy.....y.,..yyy...yy.,..yyyyyyy..,...yyyyy...',
face:'...yyyyy...,..yyyyyyy..,.yyyyyyyyy.,.yyoyyyoyy.,.yyoyyyoyy.,.yyyyyyyyy.,.yoyyyyyoy.,.yyoooooyy.,..yyyyyyy..,...yyyyy...',
sad:'...bbbbb...,..bbbbbbb..,.bbbbbbbbb.,.bbobbbobb.,.bbobbbobb.,.bbbbbbbbb.,.bbbooobbb.,.bbobbbobb.,..bbbbbbb..,...bbbbb...',
bolt:'......yyy..,.....yyy...,....yyy....,...yyyyyy..,.....yyy...,....yyy....,...yyy.....,...yy......,..yy.......',
cup:'...s.s.....,....s.s....,...........,.wwwwwww...,.wkkkkkwww.,.wwwwwww.w.,.wwwwwwwww.,.wwwwwww...,..wwwww....',
book:'.rrrr.rrrr.,.rwww.wwwr.,.rwswwwswr.,.rwww.wwwr.,.rwsw.wswr.,.rwww.wwwr.,.rrrr.rrrr.,.....r.....',
sun:'.....y.....,.y...y...y.,...yyyyy...,..yyyyyyy..,yyyyyyyyyyy,..yyyyyyy..,...yyyyy...,.y...y...y.,.....y.....',
cone:'....ppp....,...ppppp...,..ppppppp..,..pppwppp..,..kkkkkkk..,...kYkYk...,...YkYkY...,....kYk....,....YkY....,.....k.....',
heart:'..rr...rr..,.rrrr.rrrr.,.rwrrrrrrr.,.rrrrrrrrr.,..rrrrrrr..,...rrrrr...,....rrr....,.....r.....',
coin:'...yyyyy...,..yYYYYYy..,.yYYyyyYYy.,.yYYyYYYYy.,.yYYyyyYYy.,.yYYYYyYYy.,.yYYyyyYYy.,..yYYYYYy..,...yyyyy...',
school:'.....r.....,.....rr....,.....k.....,...kkkkk...,..kkkkkkk..,.wwwwwwwww.,.wbwwwwwbw.,.wwwwkwwww.,.wbwwkwwbw.,.wwwwkwwww.',
cross:'.wwwwwwwww.,.wwwrrrwww.,.wwwrrrwww.,.wrrrrrrrw.,.wrrrrrrrw.,.wwwrrrwww.,.wwwrrrwww.,.wwwwwwwww.',
phone:'...sssss...,...sbbbs...,...sbbbs...,...sbwbs...,...sbbbs...,...sbbbs...,...sssss...,...ssoss...,...sssss...',
pill:'......rrr..,.....rrrrr.,....rrrrrr.,...wrrrrr..,..wwwrrr...,.wwwwwr....,.wwwwww....,..www......',
dog:'.kk.....kk.,.kkkkkkkkk.,.kkYYYYYkk.,.k.YoYoY.k.,...YYYYY...,...YoooY...,....YoY....,....YYY....',
cat:'.Y.......Y.,.YY.....YY.,.YYYYYYYYY.,.YYYYYYYYY.,.YYoYYYoYY.,.YYYYYYYYY.,.YYYYpYYYY.,.YYYoYoYYY.,..YYYYYYY..',
elephant:'..sssssss..,.ssssssssss,sssssssssss,ssossssssss,sssssssssss,ss.ssssssss,ss.ss..ss.s,s..ss..ss..',
shoe:'...........,.rrr.......,.rrrr......,.rwrrr.....,.rrrrrrrr..,.rrrrrrrrr.,.wwwwwwwww.',
drop:'.....b.....,.....b.....,....bbb....,...bbbbb...,...bwbbb...,..bwbbbbb..,..bbbbbbb..,..bbbbbbb..,...bbbbb...',
lamp:'....sss....,...sssss...,...yyyyy...,..yyyyyyy..,..yywwwyy..,..yywwwyy..,..yyyyyyy..,...yyyyy...,....sss....',
food:'...kkkkk...,..kkkkkkk..,..wwwwwww..,..wwwGwww..,..wwGGGww..,..wGGgGGw..,..wwwgwww..,..wwwwwww..,..kkkkkkk..',
clock:'...wwwww...,..wwwowww..,.wwwwowwww.,.wwwwowwww.,.wwwwoooww.,.wwwwwwwww.,.wwwwwwwww.,..wwwwwww..,...wwwww...',
scale:'.sssssssss.,....sss....,..BBBBBBB..,.BBBwwwBBB.,.BBBwrwBBB.,.BBBwwwBBB.,.BBBBBBBBB.',
gym:'...........,.ss.....ss.,sss.....sss,sssssssssss,sssssssssss,sss.....sss,.ss.....ss.',
tv:'...s...s...,....s.s....,.kkkkkkkkk.,.kbbbbbbkk.,.kbwbbbbkr.,.kbbbbbbkk.,.kbbbbbbky.,.kkkkkkkkk.,..k.....k..',
baby:'.....k.....,....kk.....,...ppppp...,..ppppppp..,..popppop..,..ppppppp..,..pppoppp..,...ppppp...,..bbbbbbb..',
smoke:'.....s.....,......s....,.....s.....,......s....,...........,.YYwwwwwwr.,.YYwwwwwwr.',
house:'.....r.....,....rrr....,...rrrrr...,..rrrrrrr..,.rrrrrrrrr.,..wwwwwww..,..wbwwkkw..,..wwwwkkw..,..wwwwkkw..',
star:'.....y.....,.....y.....,....yyy....,yyyyyyyyyyy,..yyyyyyy..,...yyyyy...,..yyy.yyy..,..y.....y..',
seed:'....YY.....,...YYYY....,...YYYY....,....YY..YY.,..YY...YYYY,.YYYY..YYYY,.YYYY...YY.,..YY.......'}).map(([k,v])=>[k,v.split(',')]));
const POT={RED:'#d0562f',BLUE:'#4d7f9e',WHITE:'#f6e8cc'};
// small stem with leaves, fitted into the room above it
const stem=(a,x,b,h,n,col)=>{a.px(x-1,b-h,3,h+1,O);a.px(x,b-h,1,h,'#6f8a3a');for(let i=0;i<n;i++){const y=Math.round(b-3-(i+.5)*(h-4)/n);a.px(i%2?x-5:x+2,y,4,2,i%3?'#6f8a3a':'#9db35a')}if(col)a.px(x-1,b-h-3,3,3,col)};
const small=(a,x,b,n,col)=>{const h=4+n*2;a.px(x,b-5-h,1,h,'#6f8a3a');for(let i=0;i<n;i++)a.px(i%2?x-2:x+1,b-7-i*2,2,1,i%3?'#6f8a3a':'#9db35a');if(col)a.px(x-1,b-6-h,3,2,col);a.box(x-2,b-5,5,6,'#a84a28')};
const person=(a,x,b,look,t,n)=>a.person(x-6,b,n===undefined?look:{...look,shirt:4,jacket:0,n},t);
const cols=n=>n<6?n:n<13?Math.ceil(n/2):n<25?Math.ceil(n/3):n<37?Math.ceil(n/4):Math.ceil(n/5);
// one part of a picture: how wide it is, and how to draw it around x on the ground b
const part=(s,all,auto)=>{const[q,...r]=s.split('=');let sign=r.join('=');const k=q[0],v=q.slice(1),fit=(w,draw,h=0)=>({w,draw,sign});
 if(q.startsWith('b:')){const L=q.slice(2).split('/'),m=Math.max(...L.map(wide)),z=all.length===1&&m*2+10<108&&L.length<3?2:1,w=m*z+6+2*z,h=L.length*7*z+6;return fit(w,(a,x,b)=>{const l=Math.round(x-w/2),y=b-h-9;a.box(l+3,b-10,3,11,'#5b3a26');a.box(l+w-6,b-10,3,11,'#5b3a26');a.box(l,y,w,h+2,'#6e4a34');a.px(l+2,y+2,w-4,h-2,'#2f4a3d');L.forEach((t,i)=>write(a,t,Math.round(x-wide(t)*z/2),y+3+z+i*7*z,'#f3e4c8',z))})}
 if(q.startsWith('c:')){const I=ICON[q.slice(2)];return fit(17,(a,x,b)=>{const l=x-8,y=b-27;a.box(x-1,b-11,3,12,'#5b3a26');a.box(l,y,17,17,'#8f5c37');a.px(l+2,y+2,13,13,'#22304a');const d=Math.floor((11-I.length)/2);I.forEach((R,j)=>[...R].forEach((c,i)=>c!=='.'&&a.px(l+3+i,y+3+d+j,1,1,PAL[c])))})}
 if(k==='l'){const n=parseInt(v)||0;sign=sign||String(n);return fit(15,(a,x,b,H)=>{const h=Math.min(4+n*4,b-20);stem(a,x,b-10,h,n);a.box(x-7,b-11,15,5,'#b5562f');a.px(x-6,b-10,13,1,'#d98052');a.box(x-5,b-7,11,8,'#a84a28')})}
 if(k==='h'){const n=+v,max=Math.max(...all.filter(z=>/^h[\d.]/.test(z)).map(z=>parseFloat(z.slice(1))));return fit(11,(a,x,b)=>{const h=Math.max(3,Math.round(Math.min(44,b-14)*n/max));stem(a,x,b-6,h,Math.max(1,Math.round(h/6)),n===max?'#f7cf6b':null);a.box(x-5,b-6,11,7,'#a84a28');a.px(x-4,b-5,9,1,'#d98052')})}
 if(k==='m'){const L=v.includes(',')?v.split(',').map(Number):Array(parseInt(v)).fill(2),c=L.length>5?Math.ceil(L.length/2):L.length;return fit(c*7,(a,x,b)=>L.forEach((n,i)=>{const row=L.length>5&&i<c?1:0,j=i%c;small(a,Math.round(x-c*3.5+3+j*7),b-row*16,n)}))}
 if(k==='o')return{...fit(13,(a,x,b)=>{a.box(x-6,b-12,13,5,POT[v]);a.box(x-5,b-8,11,9,POT[v])}),sign};
 if(k==='p'){const m=/^p(\d*)(?:#(\d+))?$/.exec(q),i=m[1]!==''?+m[1]:WHO[sign]??auto();return fit(17,(a,x,b,H,t)=>person(a,x,b+1,FOLK[i%8],t+i*9,m[2]))}
 if(k==='g'){const n=parseInt(v),same=v.includes('s'),c=cols(n),rows=Math.ceil(n/c);return fit(c*8+5,(a,x,b,H,t)=>{const G=a.g,sm=G.imageSmoothingEnabled;G.imageSmoothingEnabled=false;for(let r=rows-1;r>=0;r--)for(let j=0;j<c;j++){const i=r*c+j;if(i>=n)continue;G.drawImage(PIXEL.sprite(FOLK[same?2:(i*3+r)%8],{blink:(t+i*7)%31===0}),Math.round(x-c*4+j*8-3+(r%2?3:0)),b-19-r*8,14,21)}G.imageSmoothingEnabled=sm})}
 const A=(a,x,y,f)=>{a.px(x-4,y,7,2,f);for(let i=0;i<4;i++)a.px(x+i,y-3+i,1,8-2*i,f)},B=(a,x,y,f)=>{a.px(x-2,y,7,2,f);for(let i=0;i<4;i++)a.px(x-i,y-3+i,1,8-2*i,f)};
 return fit(q==='<>'?13:9,(a,x,b)=>{const y=b-19,f='#f0b45a';if(q==='>')A(a,x,y,f);else if(q==='<>'){A(a,x+2,y,f);B(a,x-2,y,f)}else if(q==='+'){a.px(x-3,y,8,2,f);a.px(x,y-3,2,8,f)}else if(q==='x'||q==='*')for(let i=-3;i<4;i++){a.px(x+i,y+i,2,1,q==='x'?'#d0562f':f);a.px(x+i,y-i,2,1,q==='x'?'#d0562f':f)}else if(q==='?'){a.px(x-2,y-5,5,2,f);a.px(x+2,y-4,2,3,f);a.px(x,y-1,2,3,f);a.px(x,y+3,2,2,f)}})};
const plan=text=>{const all=text.split('|');let n=0;const order=[0,1,2,6,3,5,7,4];return all.map(s=>part(s,all,()=>order[n++%8]))};
const room=text=>plan(text).reduce((s,q)=>s+Math.max(q.w,q.sign?wide(q.sign)+5:0),0);
const show=(a,text,c)=>{const P=plan(text),{W,H,B,t}=c,w=P.map(q=>Math.max(q.w,q.sign?wide(q.sign)+5:0)),sum=w.reduce((s,v)=>s+v,0),gap=Math.max(1,Math.min(9,(W-sum-2)/(P.length+1)));
 a.px(0,B,W,H-B,'#5b3a26');a.px(0,B,W,1,'#8f5c37');for(let i=0;i<W;i+=19)a.px(i,B+1,1,H-B,'#3d2619');if(H>100)for(let i=0;i<2;i++)a.lamp(Math.round(W*(i+.5)/2),Math.max(10,H-94),W,H,1);else a.glow(W>>1,B-22,46,W,H);
 let x=(W-sum-gap*(P.length-1))/2;P.forEach((q,i)=>{const m=Math.round(x+w[i]/2);q.draw(a,m,B,H,t);if(q.sign){const s=wide(q.sign)+5;a.box(m-(s>>1)-1,B+2,s+2,11,'#f3e4c8');write(a,q.sign,m-(s>>1)+2,B+5,'#2a1813')}x+=w[i]+gap});return text};
// what a screen reader says about it
const NAME={'>':'arrow','<>':'arrow in both directions','x':'crossed out','*':'times','+':'plus','?':'question mark'},say=text=>text.split('|').map(s=>{const[q,...r]=s.split('='),n=r.join('='),v=q.slice(1),w=q.startsWith('b:')?'a board: '+q.slice(2).split('/').join(', '):q.startsWith('c:')?'a card with a '+q.slice(2):NAME[q]||{l:`a plant with ${parseInt(v)} leaves`,h:'a plant',m:`${v.includes(',')?v.split(',').length:parseInt(v)} small plants`,o:`a ${v.toLowerCase()} pot`,p:'a person'+(/#(\d+)/.test(q)?' with the number '+/#(\d+)/.exec(q)[1]:''),g:`a group of ${parseInt(v)} people`}[q[0]];return w+(n?`, sign: ${n}`:'')}).join('; ').replace(/~/g,'=').replace(/\*/g,'×').replace(/\^/g,'²');
LessonKit.picture={pages:{},room,say,get:(id,tag)=>LessonKit.picture.pages[id]?.[tag],draw:(a,text,c)=>{if(text[0]==='@')return LessonKit.scene('x')(a,text.slice(1),c);show(a,text,c);return say(text)}};
})();
