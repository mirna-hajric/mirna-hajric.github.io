// Level 2: Linear models
(()=>{
const U=LessonKit.ui,{fr,sy,mat}=U;
// the five plants from Level 1: hours of light and leaves
const LIGHT=[1,2,3,4,5],LEAVES=[2,4,5,4,5],DATA=LIGHT.map((x,i)=>[x,LEAVES[i]]);
const one=v=>U.num(v,1),lim=(v,a,b)=>Math.max(a,Math.min(b,v)),tenth=v=>Math.round(v*10)/10;
const eq=(...a)=>`<div class="eq">${a.map(x=>x[0]==='<'?x:`<span>${x}</span>`).join('')}</div>`;
const chips=(a,c='')=>`<div class="chips ${c}">${a.join('')}</div>`,chip=(d,t,on)=>`<button type="button" class="chip" ${d} ${on===undefined?'':`aria-pressed="${!!on}"`}>${t}</button>`;
const stats=(...a)=>`<div class="stats">${a.map(([t,v])=>`<div>${t}<b>${v}</b></div>`).join('')}</div>`;
const slide=(id,t,a,b,st,v,show)=>`<label class="sl" for="${id}"><span>${t}<b id="${id}-v">${show}</b></span><input type="range" id="${id}" min="${a}" max="${b}" step="${st}" value="${v}"></label>`;
const tbl=(head,rows,now)=>`<div class="book"><table class="kv"><thead><tr>${head.map(h=>`<th><span>${h}</span></th>`).join('')}</tr></thead><tbody>${rows.map((r,i)=>`<tr>${r.map((v,j)=>j?`<td class="${now&&now[0]===i&&now[1]===j?'now':''}"><span>${v}</span></td>`:`<th><span>${v}</span></th>`).join('')}</tr>`).join('')}</tbody></table></div>`;
// a chart that remembers its size, a straight line a + bx that stays inside it, and the best line through some points
const chart=o=>({...U.plot(o),o});
const line=(p,a,b,col='#a84a28',dash='')=>{const{x:[l,r],y:[lo,hi]}=p.o;let s=l,e=r;if(b){const u=(lo-a)/b,v=(hi-a)/b;s=Math.max(l,Math.min(u,v));e=Math.min(r,Math.max(u,v))}else if(a<lo||a>hi)return'';return s<e?`<path d="M${p.X(s)} ${p.Y(a+b*s)}L${p.X(e)} ${p.Y(a+b*e)}" stroke="${col}" stroke-width="4" fill="none" stroke-dasharray="${dash}"/>`:''};
const fit=v=>{const a=v.map(q=>q[0]),b=v.map(q=>q[1]),xx=U.cov(a,a)*(v.length-1),k=U.cov(a,b)/U.cov(a,a),i=U.mean(b)-k*U.mean(a),ss=v.reduce((s,[x,y])=>s+(y-i-k*x)**2,0);return{a:i,b:k,ss,se:Math.sqrt(ss/(v.length-2)/xx)}};
const dots=(p,v,c='#6f8a3a')=>v.map(([x,y])=>U.dot(p.X(x),p.Y(y),c)).join('');
const PLANTS=()=>chart({x:[0,6],y:[0,6.6],h:250,xt:[1,2,3,4,5],yt:[1,2,3,4,5,6],xl:'Hours of light',yl:'Leaves'});
// each miss as a real square between the plant and the line
const misses=(p,v,a,b)=>v.map(([x,y])=>{const h=a+b*x,s=Math.abs(p.Y(y)-p.Y(h)),l=p.X(x)+s>p.X(p.o.x[1])?p.X(x)-s:p.X(x);return s>1?`<rect x="${l}" y="${Math.min(p.Y(y),p.Y(h))}" width="${s}" height="${s}" fill="#d0562f" fill-opacity=".32" stroke="#8f3219" stroke-width="1.5"/>`:''}).join('');
const miss2=(m,b)=>DATA.reduce((s,[x,y])=>s+(y-m-b*(x-3))**2,0);
const stickPic=(m,b)=>{const p=PLANTS();return p.svg(misses(p,DATA,m-3*b,b)+line(p,m-3*b,b)+dots(p,DATA),`Five plants and a line. It starts at ${one(m-3*b)} leaves and changes by ${one(b)} for each hour of light.`)};
// repeatable luck, so that everyone sees the same plants
const rnd=n=>{const x=Math.sin(n*127.1+311.7)*43758.5453;return x-Math.floor(x)},bell=n=>Math.sqrt(-2*Math.log(1-rnd(n)))*Math.cos(6.28318*rnd(n+.5));

// ---------- The best line ----------
const SAYS=[2.8,3.4,4,4.6,5.2],OFF=['−0.8','0.6','1.0','−0.6','−0.2'],SQ=['0.64','0.36','1.00','0.36','0.04'];
const missTable=(v,n)=>{const g=[[3,2],[3,3],[0,4]],w=(i,j,x)=>{const k=g.findIndex(q=>q[0]===i&&q[1]===j);return k<0||k<n?x:'?'};return tbl(['Light','Leaves','Line','Miss','Squared'],DATA.map(([x,y],i)=>[x,y,w(i,2,one(SAYS[i])),w(i,3,OFF[i]),w(i,4,SQ[i])]),g[n])};
LessonKit.add({id:'line',title:'The best line',scene:LessonKit.scene('stick'),custom:{
 stick:{ok:(K,s)=>!!K.st(s).g,
  html(K,s){const c=K.st(s);c.m??=3;c.b??=0;return(c.g?'':'<p class="tag">Make the squares as small as you can. Get the sum down to 2.5.</p>')+`<div id="mv">${stickPic(c.m,c.b)}</div><div id="st">${stats(['All squares together',U.num(miss2(c.m,c.b),1)])}</div>`+(c.g?K.fb(1,'No straight line gets lower','This is the smallest sum you can get: 2.4. The line that reaches it is called the <strong>regression line</strong>.'):slide('lift','Lift the stick',1,6,.1,c.m,one(c.m))+slide('tilt','Tilt the stick',-1,1.5,.1,c.b,one(c.b)))},
  mount(K,root,s){const c=K.st(s);K.S.c.stick={m:c.m,b:c.b};K.paint();for(const[id,k]of[['lift','m'],['tilt','b']]){const e=root.querySelector('#'+id);if(!e)return;e.addEventListener('input',()=>{c[k]=tenth(+e.value);K.S.c.stick={m:c.m,b:c.b};root.querySelector(`#${id}-v`).textContent=one(c[k]);root.querySelector('#mv').innerHTML=stickPic(c.m,c.b);root.querySelector('#st').innerHTML=stats(['All squares together',U.num(miss2(c.m,c.b),1)]);K.paint()});e.addEventListener('change',()=>{if(miss2(c.m,c.b)<2.55){c.g=1;c.m=4;c.b=.6;K.redraw('[data-a=next]')}})}}}},STEPS:[
{k:'intro',pic:'stick',h:'The best line',t:'<p>Your five plants are back. You want to use their light to guess their leaves, so you hold a straight stick in front of them.</p><p>No stick can touch all five plants. Which position is the best one?</p>',go:'Take the stick'},
{k:'stick',pic:'stick',h:'Lift it and tilt it',t:'<p>Each plant misses the stick by a bit. The red squares show how much.</p>'},
{k:'fill',pic:'stick',h:'What the line says',t:'<p>The best line starts at 2.2 leaves, and each hour of light adds 0.6. So it makes a guess for each plant.</p>',show:missTable,
 tasks:[{q:'What does the line say for 4 hours? 2.2 + 0.6 · 4',o:['11.2','4.6','2.8'],a:'4.6',yes:'0.6 · 4 = 2.4, and 2.2 + 2.4 = 4.6.',no:'Multiply first: 0.6 · 4 = 2.4. Then add 2.2.'},{q:'That plant has 4 leaves. By how much does it miss?',o:['0.6','8.6','−0.6'],a:'−0.6',yes:'4 − 4.6 = −0.6. The minus means that the plant is below the line.',no:'Take the plant minus the line: 4 − 4.6.'},{q:'The first plant misses by −0.8. What is the square of that?',o:['0.64','−0.64','1.6'],a:'0.64',yes:'0.8 · 0.8 = 0.64. Minus times minus is plus.',no:'Multiply −0.8 by itself. Minus times minus is plus.'}],
 after:U.word('A miss has a name','The distance between a plant and the line is called a <strong>residual</strong>. If you add up the squares, you get 2.4 again.')},
{k:'math',pic:'stick',h:'How books say “best”',t:'<p>The best line is the one that makes this sum as small as possible.</p>',
 f:`${sy('S','Σ')}(${sy('y','y')} − ${sy('h','ŷ')})${sy('q','²')} &nbsp;→ smallest`,
 y:{S:['Σ means “add them all up”','One square for each plant.'],y:['y is what you see','Here, it is the real number of leaves of a plant.'],h:['ŷ is what the line says','You say “y hat”. It is the guess for a plant with this much light. So y − ŷ is the residual.'],q:['² makes squares','Without the squares, plants above and below the line would cancel out.']},
 et:'Is the line better than no line?',ex:['Without light, your best guess for each plant is the average: 4 leaves.','Then the misses are −2, 0, 1, 0 and 1.','Their squares add up to 4 + 0 + 1 + 0 + 1 = 6.','With the line, only 2.4 is left. So the light helps you to guess.'],
 hood:['Why squares?','Plain misses cancel out: for every line through the middle of the plants, they add up to 0, even if the line is silly. Squares can’t cancel out. They also make large misses count more. You could add up the sizes of the misses instead. That gives a slightly different line, which cares less about odd plants.']},
{k:'ask',id:'q1',name:'Work out a residual',pic:'stick',h:'The line says 6 leaves. The plant has 4. What is its residual?',o:[
 ['2',0,'That is the line minus the plant. It’s the other way round: the plant minus the line.'],
 ['−2',1,'4 − 6 = −2. The plant is below the line.'],
 ['10',0,'You added the two. A residual is a distance, so subtract: 4 − 6.']],
 v:{pic:'stick',h:'A plant has a residual of +3. What does that mean?',o:[
 ['It has 3 more leaves than the line says',1,'The plant is above the line.'],
 ['It has 3 leaves',0,'The residual is the distance from the line, not the number of leaves.'],
 ['It has 3 fewer leaves than the line says',0,'Then the residual would be −3.']]}},
{k:'ask',id:'q2',name:'Choose the best line',pic:'stick',h:'Three lines go through the same plants. Their squared misses add up to 12, 7 and 9. Which line is the best?',o:[
 ['The one with 12',0,'It misses the plants by the most.'],
 ['The one with 9',0,'Another line leaves smaller squares.'],
 ['The one with 7',1,'The smallest sum wins. But there may be a line that is even better than these three.']],
 v:{pic:'stick',h:'You have found the regression line. Can another straight line have smaller squares?',o:[
 ['Yes, if you tilt it a bit more',0,'Every change makes the sum larger. That’s what makes it the regression line.'],
 ['No, it is the best one',1,'It is the straight line with the smallest sum of squares.'],
 ['Only for large samples',0,'The size of the sample doesn’t matter for this. The regression line always has the smallest sum.']]}},
{k:'ask',id:'q3',name:'Understand the squares',pic:'stick',h:'Plant A misses the line by 1 leaf, plant B by 3 leaves. How much more does plant B count?',o:[
 ['9 times as much',1,'1 squared is 1, and 3 squared is 9. Large misses count a lot.'],
 ['3 times as much',0,'That would be true for the plain misses. But they get squared: 3 · 3 = 9.'],
 ['The same',0,'The larger the miss, the larger its square.']],
 v:{pic:'stick',h:'You add one odd plant, far away from all the others. What will the line do?',o:[
 ['Nothing, it’s only one plant',0,'One plant is enough if its miss is large. Its square is huge.'],
 ['It disappears',0,'There is always a line with the smallest squares.'],
 ['It moves toward the odd plant',1,'A large miss has a huge square, so the line tries to make it smaller. You will test this later in this level.']]}},
{k:'ask',id:'q4',name:'Stay where your data are',pic:'stick',h:'Your plants got 1 to 5 hours of light. What does the line tell you about 20 hours?',o:[
 ['The plant will have 14.2 leaves',0,'That is what the formula gives. But nobody knows if the line goes on like that. The plant may dry out.'],
 ['Not much, because you have no data there',1,'The line is only tested between 1 and 5 hours. Further out, everything could be different.'],
 ['The plant will have 5 leaves, like the last one',0,'You can’t know that either. You have no data there.']],
 v:{pic:'people',h:'A line describes how weight goes with height in adults. Can you use it for babies?',o:[
 ['Yes, a line works for all heights',0,'A line is only tested where you have data. Here, these are adults.'],
 ['Yes, but only for tall babies',0,'Even tall babies are far away from the data.'],
 ['No, there were no babies in the data',1,'Outside your data, a line is only a guess.']]}}
],end:{h:'You found the best line',t:'<p>The <strong>regression line</strong> makes the squared misses as small as possible. A miss is called a <strong>residual</strong>: what you see minus what the line says. Trust the line only where you have data.</p>',
 paper:['The model was estimated with ordinary least squares (OLS).','“Least squares” is what you did with the stick: you made the squares as small as possible.']}});

// ---------- Slope and intercept ----------
const READ=[{a:1,b:1,s:'A plant without light has 1 leaf, and each hour adds 1 leaf.',t:'ŷ = 1 + 1 · x',y:'The start is called the <strong>intercept</strong>. The change for each hour is called the <strong>slope</strong>.'},{a:5,b:-.5,s:'A plant without light has 5 leaves, and each hour takes half a leaf away.',t:'ŷ = 5 − 0.5 · x',y:'The slope is negative, so the line falls.'},{a:3,b:0,s:'All plants have 3 leaves, however much light they get.',t:'ŷ = 3 + 0 · x',y:'The slope is 0, so the line is flat. Knowing the light doesn’t help you.'}];
const readPic=(a,b)=>{const p=chart({x:[0,6],y:[0,7.6],h:230,xt:[0,1,2,3,4,5,6],yt:[1,2,3,4,5,6,7],xl:'Hours of light',yl:'Leaves'});return p.svg(line(p,a,b)+(a>=0?`<circle cx="${p.X(0)}" cy="${p.Y(a)}" r="6" fill="#a84a28" stroke="#1d1210" stroke-width="2"/>`:''),`A line that starts at ${one(a)} and changes by ${one(b)} for each hour`)};
const MANY=n=>n===5?DATA:Array.from({length:n},(_,i)=>{const x=1+Math.round(rnd(i+981)*40)/10;return[x,2.2+.6*x+.9*bell(i+3379+n)]}),TC={5:3.182,25:2.069,100:1.984},FITS=Object.fromEntries([5,25,100].map(n=>[n,fit(MANY(n))]));
LessonKit.add({id:'slope',title:'Slope and intercept',scene:LessonKit.scene('stairs'),custom:{
 read:{ok:(K,s)=>(K.st(s).n||0)>=READ.length,
  html(K,s){const c=K.st(s),n=c.n||0,q=READ[n-(c.show?1:0)];c.a??=2.5;c.b??=.5;return(q&&!c.show?`<p class="tag">${q.s}</p>`:'')+`<div id="mv">${readPic(c.a,c.b)}</div>`+(c.show?K.fb(1,q.t,q.y)+(n<READ.length?chips([chip('data-new="1"','Next line')]):''):slide('start','Start, without light',0,6,.5,c.a,one(c.a))+slide('step','Change for each hour',-1,1.5,.5,c.b,one(c.b)))},
  click(K,d,s){if(!d.new)return false;K.st(s).show=0;return'#start'},
  mount(K,root,s){const c=K.st(s);for(const[id,k]of[['start','a'],['step','b']]){const e=root.querySelector('#'+id);if(!e)return;e.addEventListener('input',()=>{c[k]=+e.value;root.querySelector(`#${id}-v`).textContent=one(c[k]);root.querySelector('#mv').innerHTML=readPic(c.a,c.b)});e.addEventListener('change',()=>{const q=READ[c.n||0];if(q&&q.a===c.a&&q.b===c.b){c.n=(c.n||0)+1;c.show=1;K.redraw(c.n<READ.length?'[data-new]':'[data-a=next]')}})}}},
 more:{ok:(K,s)=>(K.st(s).f||[]).length>2,
  html(K,s){const c=K.st(s),f=c.f||[],n=c.at,p=chart({x:[0,6],y:[0,8],h:190,xt:[1,2,3,4,5],yt:[2,4,6],xl:'Hours of light',yl:'Leaves'}),q=chart({x:[-.5,1.7],y:[0,3],h:132,xt:['0','0.5','1','1.5'],xl:'Slope: leaves for each hour'}),v=n?MANY(n):[];
   return chips([5,25,100].map(k=>chip(`data-n="${k}"`,`${k} plants`,n===k)),'sm')+(n?p.svg((n>50?v.map(([x,y])=>`<circle cx="${p.X(x)}" cy="${p.Y(y)}" r="4" fill="#6f8a3a" stroke="#1d1210" stroke-width="1"/>`).join(''):dots(p,v))+line(p,FITS[n].a,FITS[n].b),`${n} plants and their best line`):'')
   +q.svg(`<path d="M${q.X(0)} 10V${q.Y(0)}" stroke="#6e4a34" stroke-width="2" stroke-dasharray="5 4"/>`+[5,25,100].map((k,i)=>{if(!f.includes(k))return'';const e=FITS[k],y=q.Y(2.5-i),h=TC[k]*e.se;return`<path d="M${q.X(e.b-h)} ${y}H${q.X(e.b+h)}M${q.X(e.b-h)} ${y-6}v12M${q.X(e.b+h)} ${y-6}v12" stroke="${k===n?'#a84a28':'#6e4a34'}" stroke-width="4"/><rect x="${q.X(e.b)-5}" y="${y-5}" width="10" height="10" fill="${k===n?'#a84a28':'#6e4a34'}"/>`}).join(''),`Nets for the slope. ${f.map(k=>`${k} plants: from ${U.num(FITS[k].b-TC[k]*FITS[k].se)} to ${U.num(FITS[k].b+TC[k]*FITS[k].se)}`).join('. ')}`)
   +(n?stats(['Slope',U.num(FITS[n].b)],['Standard error',U.num(FITS[n].se)]):'')+(f.length>2?K.fb(1,'More plants, smaller net',`With 5 plants, the slope could be anything from ${U.num(FITS[5].b-TC[5]*FITS[5].se,1)} to ${U.num(FITS[5].b+TC[5]*FITS[5].se,1)}, and even 0 fits. With 100 plants, the net only goes from ${U.num(FITS[100].b-TC[100]*FITS[100].se,1)} to ${U.num(FITS[100].b+TC[100]*FITS[100].se,1)}.`):`<p class="tag">${f.length?'Try the other sizes, too.':'Start with your five plants.'}</p>`)},
  click(K,d,s){if(!d.n)return false;const c=K.st(s);c.at=+d.n;c.f=[...new Set([...(c.f||[]),c.at])];return c.f.length>2?0:`[data-n="${d.n}"]`}}},STEPS:[
{k:'intro',pic:'stairs',h:'Slope and intercept',t:'<p>A straight line is like a staircase. You need to know only two things: where it starts, and how high each step is.</p><p>Can you turn a sentence into a line?</p>',go:'Try it'},
{k:'read',pic:'stairs',h:'Say it with a line',t:'<p>Move the line until it fits the sentence.</p>'},
{k:'math',pic:'stairs',h:'Where the two numbers come from',t:'<p>You don’t have to search for the best line. The covariance and the variance from Level 1 give it to you.</p>',
 f:`${sy('h','ŷ')} = ${sy('a','b<sub>0</sub>')} + ${sy('b','b<sub>1</sub>')} · x<br>b<sub>1</sub> = ${fr(sy('c','cov'),sy('v','var(x)'))}`,
 y:{h:['ŷ is what the line says','The guess for a plant that gets x hours of light.'],a:['b<sub>0</sub> is the intercept','What the line says if x is 0. Here: a plant without any light.'],b:['b<sub>1</sub> is the slope','How much ŷ changes if x goes up by 1. Here: leaves for each hour of light.'],c:['cov is the covariance of x and y','It shows if the two go up and down together.'],v:['var(x) is the variance of x','It turns the covariance into “for each hour”.']},
 et:'Your five plants',ex:['From Level 1, you know that cov = 1.5 and the variance of the light is 2.5.','b<sub>1</sub> = 1.5 / 2.5 = 0.6 leaves for each hour','The line always goes through both averages: 3 hours and 4 leaves.','So b<sub>0</sub> = 4 − 0.6 · 3 = 2.2','ŷ = 2.2 + 0.6 · x'],
 hood:['How sure is the slope?','The slope has a standard error, too. First, how far are the plants from the line? √(2.4 / 3) = 0.89. The 3 comes from 5 plants minus 2 numbers, b<sub>0</sub> and b<sub>1</sub>. Then divide by the root of Σ(x − x̄)² = 10: 0.89 / √10 = 0.28. So you know the slope better if the misses are small, if you have many plants, and if their light differs a lot.']},
{k:'more',pic:'stairs',h:'Another garden, another slope',t:'<p>A slope is only an estimate, like an average. The bar is its net: the 95% confidence interval.</p>'},
{k:'intro',pic:'stairs',h:'Is the slope more than luck?',t:`<p>Divide the slope by its standard error. This gives you <strong>t</strong>: how many standard errors the slope is away from 0.</p><p>For your five plants, t = 0.6 / 0.283 = 2.12. With so few plants, t would have to be larger than 3.18. The p-value is .124.</p><p>You will also meet the slope in SDs. It is called β (beta):</p>${tbl(['','What it says'],[['b = 0.60','1 hour more light goes with 0.6 more leaves'],['β = .77','1 SD more light goes with 0.77 SDs more leaves']])}<p>With only one predictor, β is the same as the correlation r.</p>`,go:'Got it'},
{k:'ask',id:'q1',name:'Read a slope',pic:'people',h:'Hours of sleep = 8.5 − 0.4 · cups of coffee. What does the −0.4 say?',o:[
 ['People drink 0.4 cups on average',0,'The slope tells you about change, not about averages.'],
 ['Each cup takes exactly 0.4 hours of sleep from everyone',0,'The line describes a tendency. Single people can differ a lot, and a slope alone can’t show what causes what.'],
 ['People who drink one cup more tend to sleep 0.4 hours less',1,'The slope is the change in y if x goes up by 1.']],
 v:{pic:'people',h:'Points in a test = 40 + 5 · hours of study. What does the 40 say?',o:[
 ['Someone who doesn’t study gets about 40 points',1,'The intercept is what the line says if x is 0.'],
 ['Each hour adds 40 points',0,'Each hour adds 5 points. The 40 is where the line starts.'],
 ['The average is 40 points',0,'That would only be true if nobody had studied. The 40 belongs to 0 hours.']]}},
{k:'ask',id:'q2',name:'Use the line',pic:'stairs',h:'ŷ = 2.2 + 0.6 · x. How many leaves does the line say for 2 hours of light?',o:[
 ['5.6',0,'You added first. Multiply first: 0.6 · 2 = 1.2. Then add 2.2.'],
 ['3.4',1,'0.6 · 2 = 1.2, and 2.2 + 1.2 = 3.4.'],
 ['2.8',0,'That is for 1 hour. For 2 hours, take 0.6 twice.']],
 v:{pic:'stairs',h:'ŷ = 10 + 3 · x. What does the line say for x = 4?',o:[
 ['52',0,'You added first. Multiply first: 3 · 4 = 12. Then add 10.'],
 ['17',0,'You added all the numbers. The 3 has to be multiplied by 4.'],
 ['22',1,'3 · 4 = 12, and 10 + 12 = 22.']]}},
{k:'ask',id:'q3',name:'Judge how sure it is',pic:'stairs',h:'The slope is 0.6, 95% CI [−0.3, 1.5]. What do you conclude?',o:[
 ['Light has no effect',0,'0 is inside the net, but so is 1.5. The data can’t rule out either of them.'],
 ['There may be an effect, but these data can’t tell',1,'Everything from −0.3 to 1.5 fits. More plants would make the net smaller.'],
 ['Each hour adds 0.6 leaves for sure',0,'0.6 is your best guess, but the net is very wide.']],
 v:{pic:'stairs',h:'A slope is 2.0, and its standard error is 0.5. How large is t?',o:[
 ['4',1,'2.0 / 0.5 = 4. The slope is 4 standard errors away from 0.'],
 ['1',0,'You multiplied. Divide the slope by its standard error.'],
 ['0.25',0,'It’s the other way round: the slope divided by its standard error.']]}},
{k:'ask',id:'q4',name:'Beware of the units',pic:'stairs',h:'The slope is 0.6 leaves for each hour. What is it for each minute?',o:[
 ['36',0,'That is 60 times larger. But one minute is much less than one hour.'],
 ['0.6, because the plants are the same',0,'The plants are the same, but one step is now only a minute long.'],
 ['0.01',1,'An hour has 60 minutes: 0.6 / 60 = 0.01. A small slope can simply mean small steps.']],
 v:{pic:'people',h:'Income goes with happiness, b = 0.0001 for each dollar. Is this a tiny effect?',o:[
 ['Yes, it is almost 0',0,'One dollar is a tiny step. For 10,000 dollars, the line goes up by 1 point.'],
 ['You can’t tell without the units',1,'For 10,000 dollars more, it is 1 point. If that is a lot depends on the scale of happiness.'],
 ['No, all effects of money are large',0,'You can’t know that in advance. Look at the units first.']]}},
{k:'ask',id:'q5',name:'Read a beta',pic:'people',h:'Sleep predicts mood with β = .30. What does that mean?',o:[
 ['1 SD more sleep goes with 0.3 SDs better mood',1,'β measures both in SDs, so you can compare effects across scales.'],
 ['1 hour more sleep goes with 0.3 points better mood',0,'That would be b, the slope in the original units.'],
 ['Sleep explains 30% of the mood',0,'β is not a percentage. How much is explained is the topic of the next lesson.']],
 v:{pic:'people',h:'There is only one predictor, and r = .50. How large is β?',o:[
 ['.25',0,'That is r squared. It’s useful, but for something else.'],
 ['You need the units to know that',0,'You need them for b. β has no units, just like r.'],
 ['.50',1,'With one predictor, β and r are the same.']]}}
],end:{h:'You can read a line',t:'<p>The <strong>intercept</strong> is where the line starts. The <strong>slope</strong> tells you how much y changes if x goes up by 1. It has a standard error, and more data make it more certain. In SDs, it is called <strong>β</strong>.</p>',
 paper:['Light did not significantly predict the number of leaves, b = 0.60, SE = 0.28, t(3) = 2.12, p = .124.','The 3 is the number of plants minus 2, because the line has two numbers. “Not significant” means that five plants can’t settle it.']}});

// ---------- How much is explained ----------
const pourPic=b=>stickPic(4,b),pourStats=b=>{const l=miss2(4,b);return stats(['Explained',one(6-l)],['Left over',one(l)])};
LessonKit.add({id:'explained',title:'How much is explained',scene:LessonKit.scene('cans'),custom:{
 pour:{ok:(K,s)=>!!K.st(s).g,
  html(K,s){const c=K.st(s);c.b??=0;return(c.g?'':'<p class="tag">Pour as much as you can into “Explained”.</p>')+`<div id="mv">${pourPic(c.b)}</div><div id="st">${pourStats(c.b)}</div>`+(c.g?K.fb(1,'The first can is as full as it gets','The best line explains 3.6 of 6. That is <strong>60%</strong>. The other 2.4 stay in the second can, because the light can’t explain them.'):slide('tilt','Tilt the line',0,1.2,.1,c.b,one(c.b)))},
  mount(K,root,s){const c=K.st(s),e=root.querySelector('#tilt'),set=()=>{K.S.c.cans=(6-miss2(4,c.b))/6;K.paint()};set();if(!e)return;e.addEventListener('input',()=>{c.b=tenth(+e.value);root.querySelector('#tilt-v').textContent=one(c.b);root.querySelector('#mv').innerHTML=pourPic(c.b);root.querySelector('#st').innerHTML=pourStats(c.b);set()});e.addEventListener('change',()=>{if(c.b===.6){c.g=1;K.redraw('[data-a=next]')}})}}},STEPS:[
{k:'intro',pic:'cans',h:'How much is explained',t:'<p>Your plants don’t all have the same number of leaves. If you guess the average for all of them, the squared misses add up to 6. That’s everything there is to explain.</p><p>You have two watering cans: one for what the light explains, and one for what is left over.</p>',go:'Start pouring'},
{k:'pour',pic:'cans',h:'Two cans, six to share',t:'<p>A flat line guesses the average for everyone, so it explains nothing. What happens if you tilt it?</p>'},
{k:'math',pic:'cans',h:'The formula for R²',t:'<p>R² is the share that the line explains. You say “R squared”.</p>',
 f:`${sy('R','R²')} = 1 − ${fr(sy('r','SS<sub>res</sub>'),sy('t','SS<sub>tot</sub>'))}`,
 y:{R:['R² is the explained share','It lies between 0 (nothing) and 1 (everything).'],r:['SS<sub>res</sub> is what is left over','SS means “sum of squares”. These are the squared misses from the line.'],t:['SS<sub>tot</sub> is the total','The squared distances from the average. So it’s what you would miss without a line.']},
 et:'Your five plants',ex:['The total: 4 + 0 + 1 + 0 + 1 = 6','Left over with the best line: 2.4','The share that is left over: 2.4 / 6 = .40','R² = 1 − .40 = .60','You could also square the correlation from Level 1: .77 · .77 = .60, rounded. With one predictor, R² is r squared.'],
 hood:['What is the adjusted R²?','If you add another predictor, R² never goes down, even if the predictor is nonsense. The adjusted R² takes something off for each predictor: 1 − (1 − R²) · (n − 1) / (n − k − 1), with k predictors. For your five plants, that is 1 − .40 · 4 / 3 = .47.']},
{k:'sort',pic:'cans',h:'What R² tells you',t:'<p>R² is a useful number, but people often read too much into it. Your line has R² = .60.</p>',bins:['It tells you','It doesn’t'],hint:['Think of the two cans. This is what they show.','The two cans can’t show you that.'],
 cards:[['The line guesses better than the average does',0,'Yes. Compared with the average, 60% of the squared misses are gone.'],['Light makes leaves grow',1,'R² is about guessing, not about causes. Something else could drive both.'],['A straight line is the right shape',1,'A line can explain a lot and still miss a bend. You have to look at the picture.'],['40% of the differences have other reasons, or are luck',0,'That’s the second can. It holds everything the light can’t explain.'],['The line will guess new plants just as well',1,'The line was made for these plants. For new ones, it usually does a bit worse.']]},
{k:'ask',id:'q1',name:'Read an R²',pic:'people',h:'Hours of study explain exam points with R² = .25. What does that mean?',o:[
 ['The line is right for 25% of the students',0,'R² doesn’t count people. It is a share of the differences between them.'],
 ['A quarter of the differences in points goes with study time',1,'The other three quarters have other reasons, or are luck.'],
 ['Each hour adds 0.25 points',0,'That would be the slope. R² tells you nothing about single hours.']],
 v:{pic:'cans',h:'A line has R² = 0. What does that mean?',o:[
 ['The line is as good as guessing the average for everyone',1,'Knowing x doesn’t help at all, at least not with a straight line.'],
 ['There must be a mistake',0,'It can happen. If x and y have no straight-line relation, the best line is flat.'],
 ['The line is perfect',0,'That would be R² = 1. With 0, nothing is explained.']]}},
{k:'ask',id:'q2',name:'Get from r to R²',pic:'cans',h:'Sleep and mood correlate with r = .50. How much of the differences in mood does sleep explain?',o:[
 ['50%',0,'That is r. You have to square it first.'],
 ['100%',0,'You doubled it. You have to square it: .50 · .50.'],
 ['25%',1,'.50 · .50 = .25. That is less than most people expect.']],
 v:{pic:'cans',h:'And if r = −.60?',o:[
 ['−36%',0,'Minus times minus is plus. A share can’t be negative here.'],
 ['36%',1,'(−.60) · (−.60) = .36. The direction doesn’t matter.'],
 ['60%',0,'You left out the square: .60 · .60 = .36.']]}},
{k:'ask',id:'q3',name:'Judge the size',pic:'people',h:'A study predicts how happy people are from how often they exercise, R² = .04. What do you make of it?',o:[
 ['Exercise explains a small part, as you would expect',1,'Happiness depends on many things. One of them alone rarely explains much, but it can still matter.'],
 ['The study is useless',0,'A small share is normal for one single reason. It can still matter for many people.'],
 ['Something must be wrong with the data',0,'Small values are common when you study people.']],
 v:{pic:'people',h:'One mood questionnaire predicts another mood questionnaire with R² = .90. What is likely?',o:[
 ['The first mood causes the second',0,'R² can’t show causes. Think of what the two questionnaires ask.'],
 ['The study has discovered something big',0,'Look closer: both questionnaires ask about mood.'],
 ['Both measure nearly the same thing',1,'If something looks too good, check if you predict a thing with itself.']]}},
{k:'ask',id:'q4',name:'Don’t trust R² alone',pic:'cans',h:'You add the gardener’s shoe size as a predictor. R² goes from .60 to .61. What does that tell you?',o:[
 ['Shoe size helps plants to grow',0,'R² never goes down when you add a predictor, even if it’s nonsense.'],
 ['Nearly nothing, because R² never goes down',1,'Any new predictor picks up a bit of luck. In the last lesson of this level, you will learn how to check if it is worth it.'],
 ['The first model was wrong',0,'One percent more is what you would expect from luck.']],
 v:{pic:'lens',h:'A straight line has R² = .85. Do you still need to look at the picture?',o:[
 ['No, .85 is very high',0,'It is, but the plants could still follow a bend that the line misses.'],
 ['Only if R² is below .50',0,'There is no such limit. A high R² can hide a bend or an odd plant.'],
 ['Yes, the plants could still follow a curve',1,'R² only compares the line with the average. A curve might fit even better.']]}}
],end:{h:'You know what R² means',t:'<p><strong>R²</strong> is the share of the differences that your model explains. Without a line, you miss by the total. With the line, less is left over. It doesn’t show what causes what, and it never goes down when you add predictors.</p>',
 paper:['The model explained 60% of the variance in the number of leaves, R² = .60, adjusted R² = .47.','“Variance explained” is what is in the first can. The adjusted value is much lower because there are only five plants.']}});

// ---------- Two predictors at once ----------
const WET=[1,2,1,4,5,3,4,7,7,5,6,7,7,8,10],TALL=[2,4,3,1,4,7,3,4,7,3,7,6,3,6,6],YARD=WET.map((x,i)=>[x,TALL[i],Math.floor(i/5)]),VIEW=['All plants','Little light','Some light','Much light'];
LessonKit.add({id:'twopred',title:'Two predictors at once',scene:LessonKit.scene('drops'),custom:{
 hold:{ok:(K,s)=>(K.st(s).f||[]).length>3,
  html(K,s){const c=K.st(s),v=c.at??0,f=c.f||[0],p=chart({x:[0,11],y:[0,8],h:220,xt:[2,4,6,8,10],yt:[2,4,6],xl:'Glasses of water per week',yl:'Leaves'}),on=YARD.filter(q=>!v||q[2]===v-1),e=fit(on),l=fit(on);
   return chips(VIEW.map((t,i)=>chip(`data-n="${i}"`,t,i===v)),'sm')+p.svg(YARD.filter(q=>!on.includes(q)).map(([x,y])=>`<g opacity=".28">${U.dot(p.X(x),p.Y(y),'#d3b88e')}</g>`).join('')+line(p,l.a,l.b)+on.map(([x,y])=>U.dot(p.X(x),p.Y(y),v?'#f0b45a':'#6f8a3a')).join(''),`${VIEW[v]}: ${on.length} plants. The line changes by ${U.num(e.b)} leaves for each glass of water.`)
   +stats([`Leaves for each glass of water`,U.num(e.b)])+(f.length>3?K.fb(1,'Water only looked useful','Plants with much light also got much water. If you compare plants with the <strong>same light</strong>, water hardly changes anything.'):`<p class="tag">${v?'Now look at the other groups.':'Water seems to help. But is it the water?'}</p>`)},
  click(K,d,s){if(!d.n)return false;const c=K.st(s);c.at=+d.n;c.f=[...new Set([...(c.f||[0]),c.at])];return c.f.length>3?0:`[data-n="${d.n}"]`}}},STEPS:[
{k:'intro',pic:'drops',h:'Two predictors at once',t:'<p>In a larger garden, you write down light and water. Plants with more water have more leaves. So should you water more?</p><p>But look: the plants near the lamps also get the most water. How can you tell the two apart?</p>',go:'Compare the plants'},
{k:'hold',pic:'drops',h:'Hold the light still',t:'<p>First look at all plants. Then compare only plants that get the same amount of light.</p>'},
{k:'sort',pic:'drops',h:'What happens to the first slope?',t:'<p>You start with one predictor and add a second one. The first slope can shrink, stay or even grow.</p>',bins:['Shrinks','Stays','Grows'],
 hint:['The second predictor goes with the first one, and it pushes in the same direction. So the first one had borrowed some of its effect.','The two predictors have nothing to do with each other. So there is nothing to share.','The two predictors work against each other. One had been hiding the other.'],
 cards:[['Ice cream predicts sunburn. You add hours of sunshine.',0,'Ice cream only stood in for the sunshine. With the sun in the model, little is left for it.'],['Light predicts leaves. You add the color of the pot, which was picked at random.',1,'The color has nothing to do with the light, so the slope of the light stays about the same.'],['Study time predicts points. You add how hard the class is.',2,'Hard classes make people study more and give fewer points. That had hidden what studying does.'],['Shoe size predicts how well children read. You add their age.',0,'Older children have larger feet and read better. Among children of the same age, shoe size tells you almost nothing.']]},
{k:'math',pic:'drops',h:'The formula for two predictors',t:'<p>The model gets one more slope: ŷ = b<sub>0</sub> + b<sub>1</sub> · light + b<sub>2</sub> · water. Each slope now means: with the other one <strong>held constant</strong>. In SDs, you get it from three correlations.</p>',
 f:`${sy('b','β<sub>1</sub>')} = ${fr(`${sy('y','r<sub>y1</sub>')} − ${sy('z','r<sub>y2</sub>')} · ${sy('r','r<sub>12</sub>')}`,sy('d','1 − r<sub>12</sub>²'))}`,
 y:{b:['β<sub>1</sub> is the slope of the first predictor','Here: light, while the water stays the same. For the water, swap the 1 and the 2.'],y:['r<sub>y1</sub> is what you see without the second one','The correlation of leaves and light.'],z:['r<sub>y2</sub> belongs to the other predictor','The correlation of leaves and water.'],r:['r<sub>12</sub> shows how much the two go together','The correlation of light and water. If it is 0, there is nothing to take away.'],d:['1 − r<sub>12</sub>² is what light has for itself','The share of the light that doesn’t go along with the water.']},
 et:'Leaves with light: .6, leaves with water: .5, light with water: .8',ex:['For the light: .6 − .5 · .8 = .6 − .4 = .2','What light has for itself: 1 − .8² = 1 − .64 = .36','β for the light = .2 / .36 = .56','For the water: .5 − .6 · .8 = .5 − .48 = .02','β for the water = .02 / .36 = .06','Alone, the water looked good (.5). With the light held constant, almost nothing is left.'],
 hood:['What if the two are almost the same?','If r<sub>12</sub> gets close to 1, the lower part gets close to 0. Then tiny changes in the data make the slopes jump. This is called multicollinearity. The number for it is the VIF: 1 / (1 − r<sub>12</sub>²). Here, it is 1 / .36 = 2.8. So the standard errors are √2.8 = 1.7 times as large as without the overlap.']},
{k:'ask',id:'q1',name:'Read a slope with company',pic:'people',h:'Points = 30 + 4 · hours of study + 2 · hours of sleep. What does the 4 say?',o:[
 ['One hour more study goes with 4 more points, among people who sleep equally long',1,'The other predictor is held constant.'],
 ['One hour more study goes with 4 more points, and sleep doesn’t matter',0,'Sleep has its own slope of 2. It matters, but it is held constant here.'],
 ['Everyone gets 4 points for studying',0,'You get 4 points for each hour, and only on average.']],
 v:{pic:'people',h:'Points = 30 + 4 · study + 2 · sleep. What does the model say for 5 hours of study and 8 hours of sleep?',o:[
 ['50',0,'You left out the sleep. Add 2 · 8 = 16.'],
 ['66',1,'30 + 4 · 5 + 2 · 8 = 30 + 20 + 16 = 66.'],
 ['36',0,'You added the slopes without the hours. Multiply each slope by its hours first.']]}},
{k:'ask',id:'q2',name:'Explain a lost effect',pic:'people',h:'Alone, coffee predicts heart problems. Once you add smoking, the slope of coffee is almost 0. Why?',o:[
 ['Smoking makes coffee healthy',0,'The slope of coffee changed because of what coffee drinkers also do.'],
 ['The new model has a mistake',0,'It can be perfectly fine. A slope often changes when a second predictor comes in.'],
 ['Coffee drinkers smoked more often, and the smoking was behind it',1,'Coffee only stood in for the smoking. Among people who smoke equally much, coffee tells you almost nothing.']],
 v:{pic:'drops',h:'Two predictors have nothing to do with each other, r<sub>12</sub> = 0. You add the second one. What happens to the slope of the first?',o:[
 ['It disappears',0,'There is no overlap, so nothing is taken away.'],
 ['It stays the same',1,'With r<sub>12</sub> = 0, the formula gives β<sub>1</sub> = r<sub>y1</sub>. That’s why random assignment is so useful.'],
 ['It doubles',0,'With no overlap, nothing is added and nothing is taken away.']]}},
{k:'ask',id:'q3',name:'Notice twins',pic:'people',h:'You put height in inches and height in centimeters into the same model. What happens?',o:[
 ['The guesses get twice as good',0,'The second one brings nothing new. It’s the same information.'],
 ['Both slopes get smaller by half',0,'It’s worse: there are endless ways to share the effect between the two.'],
 ['The model can’t tell them apart',1,'“Change one and hold the other constant” is impossible here. Most programs will drop one of them.']],
 v:{pic:'drops',h:'Two predictors correlate with .95. What happens to their slopes?',o:[
 ['They get very uncertain',1,'There are hardly any cases where one changes and the other doesn’t. So the standard errors get large.'],
 ['They get more exact, because the two agree',0,'It’s the other way round: the model hardly knows which of the two deserves the credit.'],
 ['Nothing special',0,'The guesses stay fine, but the single slopes get very uncertain.']]}},
{k:'ask',id:'q4',name:'Know what is held constant',pic:'drops',h:'Your model has light and water in it. Does the slope of the light now show what the light causes?',o:[
 ['Yes, because water is held constant',0,'Only the water is. Soil, warmth or something nobody measured could still be behind it.'],
 ['Not by itself, because other things could still be behind it',1,'A model only holds constant what you put in. Level 4 is all about this.'],
 ['No, because water isn’t important',0,'Even a predictor that doesn’t matter can’t rule out all the others.']],
 v:{pic:'tools',h:'So should you put everything you have measured into the model?',o:[
 ['Yes, the more the better',0,'Some predictors make things worse, for example if they are a result of what you study.'],
 ['No, use one predictor at most',0,'You often need more than one. But each of them needs a reason.'],
 ['No, think first about what each one does',1,'Some predictors help and others mislead. In Level 4, you will learn how to choose.']]}},
{k:'ask',id:'q5',name:'Compare two predictors',pic:'people',h:'Mood is predicted by hours of sleep (b = 0.5) and by steps per day (b = 0.001). Which one matters more?',o:[
 ['Sleep, because 0.5 is larger',0,'One hour is a big step, and one step is a tiny one. You can’t compare the two b’s.'],
 ['You need β to compare them',1,'β measures both in SDs. Then “one step” means the same for sleep and for walking.'],
 ['Steps, because there are more of them',0,'The number of steps alone doesn’t tell you how strongly they go with mood.']],
 v:{pic:'people',h:'In one model, sleep has β = .40 and coffee has β = −.10. Which one goes more strongly with mood?',o:[
 ['Coffee, because it is negative',0,'The minus is only the direction: more coffee, lower mood.'],
 ['They are equal, because both are significant',0,'You don’t know that. And significant doesn’t mean equally strong.'],
 ['Sleep',1,'.40 is further away from 0 than −.10.']]}}
],end:{h:'You can hold things constant',t:'<p>With several predictors, each slope tells you what happens if this one changes and the others are <strong>held constant</strong>. A slope can shrink, stay or grow when you add another predictor. The model only holds constant what you put in.</p>',
 paper:['Light predicted the number of leaves (β = .56, p < .001), but water did not (β = .06, p = .68). Both were entered together.','“Entered together” means that both were in the same model. So each β is about plants that don’t differ in the other one. This study had 100 plants.']}});

// ---------- Regression with matrices ----------
const XM=LIGHT.map(x=>[1,x]),XT=[[1,1,1,1,1],LIGHT],q4=v=>[v[0]??'?',v[1]??'?',v[2]??'?',v[3]??'?'];
LessonKit.add({id:'regmatrix',title:'Regression with matrices',scene:LessonKit.scene('mill'),STEPS:[
{k:'intro',pic:'mill',h:'Regression with matrices',t:`<p>You know b<sub>0</sub> = 2.2 and b<sub>1</sub> = 0.6. For two or ten predictors, you would need longer and longer formulas.</p><p>With matrices, one short line works for all of them. First, put your plants into X and y:</p>${eq('X =',mat(XM),'y =',mat(LEAVES.map(v=>[v])))}<p>The light is in the second column. The first column holds only ones. It belongs to the intercept, because each plant gets b<sub>0</sub> exactly once.</p>`,go:'Start the mill'},
{k:'fill',pic:'mill',h:'Step 1: flip and multiply',t:'<p>Multiply the flipped X by X, as in Level 1. Then multiply it by y.</p>',
 show:(v,n)=>{const r=n===0?[0,0]:n===1?[0,1]:n===2?[1,1]:null,on=(i,j)=>r&&i===r[0]&&j===r[1]?'on':'';return eq(mat(XT,{on:i=>r?i===r[0]?'on':'':i===(n===3?0:n===4?1:9)?'on':''}),'·',n<3?mat(XM,{on:(i,j)=>j===r[1]?'on':''}):mat(LEAVES.map(k=>[k]),{on:()=>n<5?'on':''}))+eq('X<sup>T</sup>X =',mat([[v[0]??'?',v[1]??'?'],[v[1]??'?',v[2]??'?']],{on}),'<span style="margin-left:8px">X<sup>T</sup>y =</span>',mat([[v[3]??'?'],[v[4]??'?']],{on:i=>i===n-3?'on':''}))},
 tasks:[{q:'Ones times ones: 1 + 1 + 1 + 1 + 1',o:[1,5,15],a:5,yes:'This is simply the number of plants.',no:'Count the ones. There is one for each plant.'},{q:'Ones times light: 1 + 2 + 3 + 4 + 5',o:[15,5,120],a:15,yes:'This is all the light added up. It appears twice, because the result is a mirror image.',no:'Add up the hours of light.'},{q:'Light times light: 1 + 4 + 9 + 16 + 25',o:[15,225,55],a:55,yes:'Each number of hours is multiplied by itself, then you add up.',no:'Add up the five squares: 1, 4, 9, 16 and 25.'},{q:'Ones times leaves: 2 + 4 + 5 + 4 + 5',o:[20,4,66],a:20,yes:'All leaves together.',no:'Add up the leaves of all five plants.'},{q:'Light times leaves: 2 + 8 + 15 + 16 + 25',o:[300,66,20],a:66,yes:'Partner by partner: 1 · 2, 2 · 4, 3 · 5, 4 · 4 and 5 · 5.',no:'Add up the five products: 2, 8, 15, 16 and 25.'}]},
{k:'intro',pic:'mill',h:'How do you undo a matrix?',t:`<p>If 5 · b = 20, you undo the 5: you multiply by 1/5 and get b = 4.</p><p>A matrix can be undone, too. Its undo button is called the <strong>inverse</strong> and gets a small −1. A matrix times its inverse gives the matrix that changes nothing. It is called the <strong>identity matrix</strong>:</p>${eq('A<sup>−1</sup> · A =',mat([[1,0],[0,1]]))}`,go:'Find the inverse'},
{k:'fill',pic:'mill',h:'Step 2: find the inverse',t:'<p>A 2 × 2 matrix has a recipe. Work out one number, the <strong>determinant</strong>. Swap the two numbers on the diagonal, put a minus in front of the other two, and divide everything by the determinant.</p>',
 show:(v,n)=>eq('X<sup>T</sup>X =',mat([[5,15],[15,55]],{on:(i,j)=>n===0||n===1&&i&&j||n===2&&i!==j||n===3&&!i&&!j?'on':''}))+eq(`(X<sup>T</sup>X)<sup>−1</sup> =`,mat([[v[1]??'?',v[2]??'?'],[v[2]??'?',v[3]??'?']],{on:(i,j)=>n===1&&!i&&!j||n===2&&i!==j||n===3&&i&&j?'on':''})),
 tasks:[{q:'The determinant: 5 · 55 − 15 · 15',o:['50','500','−50'],a:'50',yes:'275 − 225 = 50. If it were 0, you couldn’t undo the matrix.',no:'5 · 55 = 275 and 15 · 15 = 225. Take the second away from the first.'},{q:'Upper left: the 55 moves here. 55 / 50',o:['0.1','1.1','11'],a:'1.1',yes:'The 5 and the 55 have changed places.',no:'Divide 55 by 50.'},{q:'The other two get a minus: −15 / 50',o:['0.3','−3','−0.3'],a:'−0.3',yes:'Both of them are the same, so you fill in two at once.',no:'15 / 50 = 0.3. And don’t forget the minus.'},{q:'Lower right: the 5 moves here. 5 / 50',o:['0.1','1.1','10'],a:'0.1',yes:'That was the last one. You have found the inverse.',no:'Divide 5 by 50.'}]},
{k:'fill',pic:'mill',h:'Step 3: get your line',t:'<p>Multiply the inverse by X<sup>T</sup>y. A row times a column, as always.</p>',
 show:(v,n)=>eq(mat([['1.1','−0.3'],['−0.3','0.1']],{on:i=>i===n?'on':''}),'·',mat([[20],[66]],{on:()=>n<2?'on':''}),'=',mat([[v[0]??'?'],[v[1]??'?']],{on:i=>i===n?'on':''})),
 tasks:[{q:'1.1 · 20 − 0.3 · 66 = 22 − 19.8',o:['2.2','41.8','−2.2'],a:'2.2',yes:'There is your intercept!',no:'Take 19.8 away from 22.'},{q:'−0.3 · 20 + 0.1 · 66 = −6 + 6.6',o:['12.6','−0.6','0.6'],a:'0.6',yes:'There is your slope!',no:'Start at −6 and go up by 6.6.'}],
 after:U.word('It’s the same line as before','ŷ = 2.2 + 0.6 · x. The mill has found it without any searching, and it can do that for any number of predictors.')},
{k:'math',pic:'mill',h:'The famous line',t:'<p>At the end of “Flipping and multiplying”, you could read only parts of it. Now you can read all of it.</p>',
 f:`${sy('b','b')} = (${sy('T','X<sup>T</sup>')}${sy('X','X')})${sy('i','<sup>−1</sup>')} X<sup>T</sup>${sy('y','y')}`,
 y:{b:['b holds all the numbers you want','First the intercept, then one slope for each predictor.'],T:['X<sup>T</sup> is the flipped X','Its rows are the ones and the predictors.'],X:['X holds a column of ones and the predictors','One row for each plant, one column for each number in b.'],i:['The small −1 means “undo”','It is the inverse. It only exists if no column repeats what the others already say.'],y:['y is what you want to predict','Here: the leaves of all plants.']},
 et:'One more gift: the standard errors',ex:['Average squared miss: 2.4 / 3 = 0.8. Again, the 3 is 5 plants minus 2 numbers in b.',`Multiply the inverse by it: 0.8 · ${mat([['1.1','−0.3'],['−0.3','0.1']])}`,'For the slope, that is 0.8 · 0.1 = 0.08.','Take the root: √0.08 = 0.28. This is the standard error of the slope.'],
 hood:['Where does the line come from?','You want y = Xb, but X isn’t square, so it can’t be undone. Multiply both sides by X<sup>T</sup>: now you have X<sup>T</sup>y = X<sup>T</sup>Xb, and X<sup>T</sup>X is square. Undo it, and b stands alone. It isn’t obvious that this gives the smallest squares, but it does: with this b, the misses have nothing left in common with any column of X.']},
{k:'ask',id:'q1',name:'Explain the ones',pic:'mill',h:'Why does X have a column full of ones?',o:[
 ['To make the matrix square',0,'X is still 5 × 2, so it isn’t square.'],
 ['For the intercept',1,'Each plant gets b<sub>0</sub> exactly once: b<sub>0</sub> · 1 + b<sub>1</sub> · light.'],
 ['Because each plant is measured once',0,'It has nothing to do with how often you measure. The ones belong to the intercept.']],
 v:{pic:'mill',h:'Your model has an intercept and 3 predictors. How many columns does X have?',o:[
 ['3',0,'Don’t forget the column of ones for the intercept.'],
 ['1',0,'Each predictor gets its own column, and so does the intercept.'],
 ['4',1,'One column of ones and three predictors.']]}},
{k:'ask',id:'q2',name:'Undo a matrix',pic:'mill',h:'What do you get if you multiply a matrix by its inverse?',o:[
 [mat([[1,0],[0,1]]),1,'The identity matrix. It works like the number 1: it changes nothing.'],
 [mat([[0,0],[0,0]]),0,'5 · 1/5 isn’t 0, it is 1. It works the same way for matrices.'],
 [mat([[1,1],[1,1]]),0,'Almost. The ones are only on the diagonal, and the rest is 0.']],
 v:{pic:'mill',h:'What is the determinant of this matrix?',t:eq(mat([[2,1],[4,3]])),o:[
 ['10',0,'You added. It is 2 · 3 minus 1 · 4.'],
 ['2',1,'2 · 3 − 1 · 4 = 6 − 4 = 2.'],
 ['6',0,'That is only the first part: 2 · 3. Now take away 1 · 4.']]}},
{k:'ask',id:'q3',name:'Predict the size',pic:'mill',h:'You have 100 people, an intercept and 2 predictors. How big is X<sup>T</sup>X?',o:[
 ['100 × 100',0,'The people disappear: 3 × 100 times 100 × 3.'],
 ['2 × 2',0,'Don’t forget the column of ones. X has 3 columns.'],
 ['3 × 3',1,'3 × 100 times 100 × 3 gives 3 × 3. It stays small, however many people you ask.']],
 v:{pic:'mill',h:'And how many numbers are in b?',o:[
 ['3',1,'One intercept and two slopes: one number for each column of X.'],
 ['100',0,'That would be one number for each person. There is one for each column of X.'],
 ['1',0,'You need an intercept and a slope for each predictor.']]}},
{k:'ask',id:'q4',name:'Know when it fails',pic:'mill',h:'One column of X is an exact copy of another. What happens?',o:[
 ['The slopes get more exact',0,'A copy adds nothing new. It even causes trouble.'],
 ['X<sup>T</sup>X can’t be undone',1,'The determinant is 0, and you can’t divide by 0. The model can’t tell the two columns apart.'],
 ['Both columns get the slope 0',0,'There is no single best answer, because the effect could be shared in endless ways.']],
 v:{pic:'mill',h:'Can you undo this matrix?',t:eq(mat([[1,2],[2,4]])),o:[
 ['Yes, every matrix can be undone',0,'Work out the determinant first: 1 · 4 − 2 · 2.'],
 ['Yes, because it is square',0,'It has to be square, but that isn’t enough. Work out the determinant.'],
 ['No, its determinant is 0',1,'1 · 4 − 2 · 2 = 0. The second row is just twice the first one.']]}}
],end:{h:'You can run the mill',t:'<p>With matrices, one line gives you the intercept and all slopes: b = (X<sup>T</sup>X)<sup>−1</sup>X<sup>T</sup>y. The <strong>inverse</strong> undoes a matrix. It only exists if no predictor is a copy of the others.</p>',
 paper:['We obtained b = (X<sup>T</sup>X)<sup>−1</sup>X<sup>T</sup>y, where X is the n × (p + 1) design matrix.','The + 1 is the column of ones. “Design matrix” is another name for X. Your computer does all this for you, but now you know what happens inside.']}});

// ---------- Checking the model ----------
const flat=v=>{const f=fit(v);return v.map(([x,y])=>[x,y-f.a-f.b*x])},row=(n,g)=>flat(Array.from({length:n},(_,i)=>{const x=1+i*10/(n-1);return[x,g(x,i)]}));
const RES=[row(24,(x,i)=>1.6*lim(bell(i+40774),-1.9,1.9)),row(24,(x,i)=>-.27*(x-6)**2+.55*lim(bell(i+40774),-1.9,1.9)),row(28,(x,i)=>x*.3*lim(bell(i+69745),-1.7,1.7)),row(24,(x,i)=>i===15?5.4:.6*lim(bell(i+40774),-1.9,1.9))];
const RW=['Looks fine','A bend','A funnel','One odd plant'],RY=['The misses are scattered around 0 without any pattern. That’s what you want to see.','First below, then above, then below again. A straight line misses the bend.','On the left, the misses are small. On the right, they are large. So the line is less sure there, but it doesn’t tell you that.','One plant is far away from all the others. Find out what happened to it.'],RX=['Is there really a pattern? Look again: the plants are scattered evenly around the line.','Follow the plants from left to right. First they go up, then down.','Compare the left side with the right side. How far do the plants spread?','Most plants are close to the line. One of them isn’t.'];
const resPic=i=>{const p=chart({x:[0,12],y:[-6,6],h:220,yt:['0'],xl:'What the line says',yl:'Misses'});return p.svg(`<path d="M${p.X(0)} ${p.Y(0)}H${p.X(12)}" stroke="#6e4a34" stroke-width="2" stroke-dasharray="5 4"/>`+dots(p,RES[i].map(([x,y])=>[x,lim(y,-5.6,5.6)])),`${RES[i].length} misses around the line at 0`)};
const CROWD=[[2,3.6],[3,3.4],[4,4.9],[5,4.6],[6,6],[7,5.8],[8,7.2],[9,7]],CF=fit(CROWD),PULL=[
 {q:'Lift the orange plant far up, but keep it in the middle.',ok:([x,y],g)=>Math.abs(x-5.5)<=1&&y-g>=3.5,t:'The line moves up a bit',y:'But its tilt stays almost the same. A plant far away from the line is called an <strong>outlier</strong>.'},
 {q:'Now move it to the far right, right onto the dashed line.',ok:([x,y],g)=>x>=12&&Math.abs(y-g)<=.8,t:'Far out, but nothing happens',y:'This plant has a lot of <strong>leverage</strong>: it sits where it could pull hard. But it agrees with the others, so the line stays.'},
 {q:'Stay on the far right and pull it down.',ok:([x,y],g)=>x>=12&&g-y>=5,t:'Now it pulls the whole line',y:'Far out and far off the line: this plant is <strong>influential</strong>. One single plant changes your result.'}];
const pullPic=v=>{const p=chart({x:[0,14],y:[0,12],h:260,xt:[2,4,6,8,10,12],yt:[2,4,6,8,10],xl:'Hours of light',yl:'Leaves'}),f=fit([...CROWD,v]);return p.svg(line(p,CF.a,CF.b,'#6e4a34','7 5')+line(p,f.a,f.b)+dots(p,CROWD)+`<g class="drag" data-p="0" tabindex="0" role="button" aria-label="Orange plant: ${v[0]} hours, ${v[1]} leaves. Move it with the arrow keys."><circle cx="${p.X(v[0])}" cy="${p.Y(v[1])}" r="24" fill="transparent"/><g transform="translate(${p.X(v[0])} ${p.Y(v[1])}) scale(1.35)">${U.dot(0,0,'#f0a03a')}</g></g>`,'Nine plants. The dashed line leaves out the orange plant, the red line includes it.')+stats(['Slope without it',U.num(CF.b)],['Slope with it',U.num(f.b)]).replace('"stats"','"stats" style="margin-top:10px"')};
LessonKit.add({id:'checks',title:'Checking the model',scene:LessonKit.scene('lens'),custom:{
 spot:{ok:(K,s)=>(K.st(s).n||0)>3,
  html(K,s){const c=K.st(s),n=c.n||0,sh=c.show,i=n-(sh?1:0);return(i<4&&!(n>3&&!sh)?`<p class="tag">Line ${i+1} of 4</p>${resPic(i)}`:'')+(sh?'':n>3?'':chips(RW.map((w,j)=>chip(`data-w="${j}"`,w)),'sm'))+(c.say?K.fb(c.say[0],c.say[0]?RW[i]:'Not quite',c.say[1]):'')+(sh&&n<4?chips([chip('data-new="1"','Next line')]):'')},
  click(K,d,s){const c=K.st(s),n=c.n||0;if(d.new){c.show=0;c.say=0;return'[data-w]'}if(d.w===undefined)return false;const ok=+d.w===n;c.say=[ok,ok?RY[n]:RX[n]];if(ok){c.n=n+1;c.show=1}return ok?n<3?'[data-new]':0:`[data-w="${d.w}"]`}},
 tug:{ok:(K,s)=>(K.st(s).g||0)>=PULL.length,
  html(K,s){const c=K.st(s),g=c.g||0;c.v??=[5.5,5.5];return(g<PULL.length?`<p class="tag">${PULL[g].q}</p>`:'')+`<div id="mv">${pullPic(c.v)}</div>`+(g?K.fb(1,PULL[g-1].t,PULL[g-1].y):'')},
  mount(K,root,s){const c=K.st(s),box=root.querySelector('#mv'),svg=box.querySelector('svg'),pl=chart({x:[0,14],y:[0,12],h:260,xt:[2],yt:[2],xl:'x',yl:'y'});let end=0;const half=v=>Math.round(v*2)/2;
   U.drag(svg,pl,.5,(i,x,y,dx,dy)=>{const nx=lim(half(x??c.v[0]+dx),.5,13.5),ny=lim(half(y??c.v[1]+dy),.5,11.5);if(nx===c.v[0]&&ny===c.v[1])return;c.v=[nx,ny];const t=document.createElement('div');t.innerHTML=pullPic(c.v);svg.innerHTML=t.querySelector('svg').innerHTML;box.querySelector('.stats').replaceWith(t.querySelector('.stats'));if(dx!==undefined)svg.querySelector('[data-p]').focus({preventScroll:true})});
   const check=()=>{const g=c.g||0;if(!end&&g<PULL.length&&PULL[g].ok(c.v,CF.a+CF.b*c.v[0])){end=1;c.g=g+1;K.redraw(c.g<PULL.length?'[data-p]':'[data-a=next]')}};svg.addEventListener('pointerup',check);svg.addEventListener('keyup',check)}}},STEPS:[
{k:'intro',pic:'lens',h:'Checking the model',t:'<p>A computer draws a line through anything, even if a line makes no sense. It won’t warn you.</p><p>But the misses give it away. If the line fits, they look like pure luck. If you see a pattern in them, something is wrong.</p>',go:'Look at the misses'},
{k:'spot',pic:'lens',h:'What do the misses look like?',t:'<p>In each picture, the dashed line is the regression line, laid flat. The plants show by how much they miss it.</p>'},
{k:'tug',pic:'lens',h:'One plant against all others',t:'<p>The dashed line leaves out the orange plant. The red line includes it.</p>'},
{k:'math',pic:'lens',h:'What the model takes for granted',t:'<p>Books write the whole model in one line. Each part of it is a promise that you should check.</p>',
 f:`y = ${sy('b','β<sub>0</sub> + β<sub>1</sub>x')} + ${sy('e','ε')}<br>${sy('e2','ε')} ~ ${sy('N','N')}(${sy('0','0')}, ${sy('s','σ²')})`,
 y:{b:['Promise 1: a straight line','Each hour adds the same amount. If the misses bend, this promise is broken.'],e:['ε is the miss','You say “epsilon”. It is everything that the line can’t explain.'],e2:['Promise 2: the misses are independent','One miss tells you nothing about the next. This is broken if you measure the same plant many times. The formula leaves this promise out, but it is the most important one.'],N:['Promise 3: the misses follow a normal curve','Only the misses have to, not the light or the leaves. In large samples, it matters less.'],0:['On average, the misses are 0','For every amount of light, there are as many reasons to miss above as below.'],s:['Promise 4: the same spread everywhere','σ² is the variance of the misses. A funnel breaks this promise.']},
 et:'What to do if a promise is broken',ex:['A bend: add a curve to the model, for example light squared.','Several measurements of the same plant: use a multilevel model. You will learn it in Level 5.','A funnel: use robust standard errors. They don’t need the same spread.','An odd plant: look for mistakes first. Then report the results with and without it.'],
 hood:['Can you measure how much a plant pulls?','Yes, with Cook’s distance. Leave out one plant, draw the line again, and see how much all guesses change. Do this for each plant. If one plant stands out, take a closer look at it. Some people use 1 as a limit, but it’s better to compare the plants with each other.']},
{k:'ask',id:'q1',name:'Know what must be normal',pic:'lens',h:'Your data don’t follow a normal curve: most people have low scores, a few have very high ones. Can you use a regression?',o:[
 ['No, all variables must be normal',0,'This is a common mix-up. Only the misses should be close to normal.'],
 ['It depends on the misses, not on the scores',1,'The model makes a promise about the residuals only. So look at them.'],
 ['Yes, because nothing has to be normal',0,'The misses should be roughly normal, above all in small samples.']],
 v:{pic:'lens',h:'You have 1,000 people. The misses are slightly lopsided. How bad is that?',o:[
 ['Not very, the sample is large',1,'In large samples, the slopes and their standard errors still work well.'],
 ['The slopes are useless',0,'A slight lopsidedness hardly matters with so many people.'],
 ['You have to collect new data',0,'That won’t change the shape, and with 1,000 people it hardly matters.']]}},
{k:'ask',id:'q2',name:'Spot a broken promise',pic:'people',h:'20 people rate their mood 50 times each. You put all 1,000 ratings into one regression. Which promise is broken?',o:[
 ['The straight line',0,'That could be, but there is a problem that you can see without any picture.'],
 ['Independent misses',1,'Ratings from the same person are alike. You don’t have 1,000 separate cases, but 20 people. Level 5 shows you what to do.'],
 ['None, 1,000 is a lot of data',0,'It looks like a lot, but ratings from the same person repeat each other.']],
 v:{pic:'people',h:'You predict spending from income. With low incomes, the misses are small. With high incomes, they are huge. Which promise is broken?',o:[
 ['Independent misses',0,'Nothing suggests that people are measured twice or belong together.'],
 ['No promise is broken',0,'The spread should be the same everywhere, and here it isn’t.'],
 ['The same spread everywhere',1,'This is the funnel. Robust standard errors can help.']]}},
{k:'ask',id:'q3',name:'Find the plant that pulls',pic:'lens',h:'Which plant can change the slope the most?',o:[
 ['One in the middle, far above the line',0,'It lifts the line a bit, but it hardly tilts it.'],
 ['One on the far right, exactly on the line',0,'It sits where it could pull, but it agrees with the others.'],
 ['One on the far right, far below the line',1,'Far out and far off: this is an influential plant.']],
 v:{pic:'lens',h:'A plant gets far more light than all the others. Its leaves are exactly as the line says. What do you do?',o:[
 ['Nothing special, it fits',1,'It has leverage, but it doesn’t pull. It even helps you to know the slope better.'],
 ['Remove it, because it is so far out',0,'Far out is not wrong. It agrees with the other plants.'],
 ['Move it closer to the others',0,'Never change data so that they look nicer.']]}},
{k:'ask',id:'q4',name:'Don’t trust R² here',pic:'lens',h:'A model has R² = .90. Do you still have to check the misses?',o:[
 ['No, such a high value proves that the line fits',0,'R² can be high even if the misses bend clearly.'],
 ['Yes, a high R² can hide a broken promise',1,'R² tells you how much is explained, not if the model is right.'],
 ['Only if p is larger than .05',0,'The p-value takes the promises for granted. If they are broken, it can be wrong as well.']],
 v:{pic:'lens',h:'The misses are first below 0, then above, then below again. What helps?',o:[
 ['Collect more of the same data',0,'You would only see the same bend more clearly.'],
 ['Remove the plants in the middle',0,'They aren’t wrong. The straight line is.'],
 ['Add a curve to the model',1,'For example, light squared. Then the line can bend. It’s still called a linear model, because you only add up terms.']]}}
],end:{h:'You can check a model',t:'<p>Always look at the <strong>residuals</strong>. A bend, a funnel or an odd plant tells you that something is wrong. A plant is <strong>influential</strong> if it is far out and far off the line. And measuring the same people many times needs a different model.</p>',
 paper:['Residual plots showed no signs of nonlinearity or unequal variances. No case had a large Cook’s distance.','The authors looked for bends, funnels and plants that pull. If a paper doesn’t say this, you may wonder.']}});

// ---------- Comparing models ----------
const TOOLS=[['Light',36],['Water',.8],['Plant food',14],['Pot color',.5],['Shoe size',.2]];
const left=b=>100-b.reduce((s,i)=>s+TOOLS[i][1],0),aic=b=>50*(Math.log(left(b)/50)+1+Math.log(2*Math.PI))+2*(b.length+2);
LessonKit.add({id:'compare',title:'Comparing models',scene:LessonKit.scene('tools'),custom:{
 belt:{ok:(K,s)=>!!K.st(s).g,
  html(K,s){const c=K.st(s),b=c.b||[],t=c.t||[],lo=Math.min(...(c.seen||[aic([])]));return chips(TOOLS.map(([n],i)=>chip(`data-n="${i}" ${c.g?'disabled':''}`,n,b.includes(i))),'sm')+stats(['Left over',one(left(b))],['Tools',b.length],['AIC',one(aic(b))])
   +(c.g?K.fb(1,'Light and plant food are worth it','All five tools leave even less over: 48.5 instead of 50. But the other three bring less than they cost. Without them, the model is simpler and has the lowest AIC.'):`<p>Lowest AIC so far: <strong>${one(lo)}</strong></p><p class="tag">${t.length<5?'Try each tool at least once.':'You have tried them all. Now find the belt with the lowest AIC.'}</p>`)},
  click(K,d,s){if(d.n===undefined)return false;const c=K.st(s),i=+d.n,b=c.b||[];c.b=b.includes(i)?b.filter(x=>x!==i):[...b,i].sort();c.t=[...new Set([...(c.t||[]),i])];c.seen=[...new Set([...(c.seen||[aic([])]),aic(c.b)])];K.S.c.belt=c.b;if(c.t.length>4&&c.b.join()==='0,2')c.g=1;return c.g?0:`[data-n="${i}"]`}}},STEPS:[
{k:'intro',pic:'tools',h:'Comparing models',t:'<p>You can hang many predictors on your tool belt: light, water, plant food, even the gardener’s shoe size. Each one makes R² a bit larger.</p><p>But a heavy belt is no fun, and tools you don’t need get in the way. Which ones are worth carrying?</p>',go:'Pack your belt'},
{k:'belt',pic:'tools',h:'Every tool has a price',t:'<p>50 plants, five possible predictors. The <strong>AIC</strong> looks at two things: how much is left over, and a price of 2 for each tool. Lower is better.</p>'},
{k:'math',pic:'tools',h:'The F-test for two models',t:'<p>Is the drop in the squared misses larger than you would expect from luck?</p>',
 f:`${sy('F','F')} = ${fr(`(${sy('s','SS<sub>small</sub>')} − ${sy('b','SS<sub>big</sub>')}) / ${sy('k','k')}`,`SS<sub>big</sub> / ${sy('d','df')}`)}`,
 y:{F:['F compares the gain with luck','If the new predictors are useless, F is around 1. The larger it is, the more they are worth.'],s:['SS<sub>small</sub> is left over in the small model','The model with fewer predictors.'],b:['SS<sub>big</sub> is left over in the big model','It is never larger than the other one.'],k:['k is the number of new predictors','So the upper part is the gain for each new predictor.'],d:['df means “degrees of freedom”','The number of plants minus all the numbers in the big model, with the intercept.']},
 et:'Your five plants: the average against the line',ex:['Small model, only the average: 6 is left over. Big model, with light: 2.4.','The gain: 6 − 2.4 = 3.6, for k = 1 new predictor.','What luck looks like: df = 5 − 2 = 3, so 2.4 / 3 = 0.8.','F = 3.6 / 0.8 = 4.5','With so few plants, F would have to be larger than 10.1. So the line isn’t clearly better than the average yet.','And 4.5 is 2.12 squared. For one new predictor, F is t², and the p-value is the same: .124.'],
 hood:['Where does the price of the AIC come from?','AIC = 2 · (numbers in the model) − 2 · (log-likelihood). The likelihood tells you how well the model fits the data, so a better fit makes the AIC smaller. The price of 2 is there because the data were already used to find the numbers. The BIC works the same way, but its price is ln(n) for each number. From 8 cases on, that is more than 2, so the BIC likes smaller models.']},
{k:'sort',pic:'tools',h:'Which test fits?',t:'<p>The F-test only works if the big model contains the whole small one. These models are called <strong>nested</strong>, like bowls that fit into each other. For all others, you can compare the AIC.</p>',bins:['Nested','Not nested'],hint:['Look at the predictors of the small model. Are all of them in the big one?','Each of the two has something that the other one lacks.'],
 cards:[['Light against light + water',0,'The big model has everything from the small one, plus water.'],['Light against water',1,'Neither of them contains the other.'],['Only the average against light + plant food',0,'The average is the intercept, and that is in every model.'],['Light + water against light + plant food',1,'Both have light, but each one also has something of its own.']]},
{k:'ask',id:'q1',name:'Don’t fall for R²',pic:'tools',h:'Model A has 2 predictors and R² = .40. Model B has 12 predictors and R² = .43. Which one is better?',o:[
 ['Model B, it explains more',0,'With 10 more predictors, R² goes up from luck alone. You have to take the price into account.'],
 ['You can’t tell from R² alone',1,'R² always goes up. Look at the F-test, the AIC or the adjusted R².'],
 ['Model A, because fewer is always better',0,'Not always. An important predictor is worth its price.']],
 v:{pic:'tools',h:'A model fits your 30 plants almost perfectly, but it fails with new plants. What happened?',o:[
 ['The new plants are wrong',0,'Data aren’t wrong because they don’t fit a model.'],
 ['The model was too simple',0,'A model that is too simple fits badly from the start.'],
 ['The model has learned the luck in your data',1,'This is called <strong>overfitting</strong>. It happens if a model has too many tools for too few plants.']]}},
{k:'ask',id:'q2',name:'Read the AIC',pic:'tools',h:'Three models of the same data have an AIC of 210, 204 and 215. Which one do you choose?',o:[
 ['204',1,'Lower is better. It offers the best balance of fit and price.'],
 ['215',0,'For the AIC, lower is better.'],
 ['210, because it is in the middle',0,'The middle is nothing special. Lower is better.']],
 v:{pic:'tools',h:'A paper says: “Our model has an AIC of 204.” Is that good?',o:[
 ['Yes, it is far above 0',0,'The number means nothing on its own. It depends on the data.'],
 ['No, it should be below 100',0,'There is no such limit. The AIC depends on the size of your data.'],
 ['You need a second model to compare it with',1,'Only differences count, and only for the same data.']]}},
{k:'ask',id:'q3',name:'Work out an F',pic:'tools',h:'50 is left over in the small model, 40 in the big one. There is 1 new predictor, and df = 40. How large is F?',o:[
 ['1.25',0,'You divided 50 by 40. Take the gain first: 50 − 40.'],
 ['10',1,'The gain is 10 / 1 = 10. Luck looks like 40 / 40 = 1. So F = 10 / 1 = 10.'],
 ['0.1',0,'It’s the other way round: the gain goes on top.']],
 v:{pic:'tools',h:'You add a predictor and get F = 1.02. What does that mean?',o:[
 ['The new predictor brings about as much as luck would',1,'If a predictor is useless, F is around 1.'],
 ['The new model is 2% better',0,'F isn’t a percentage. It compares the gain with luck.'],
 ['The new predictor is significant',0,'For that, F would have to be clearly larger than 1.']]}},
{k:'ask',id:'q4',name:'Don’t go fishing',pic:'tools',h:'A team tries 40 models and reports only the best one. What is the problem?',o:[
 ['None, that’s what comparing is for',0,'If you try enough models, one of them looks good by luck.'],
 ['They should have tried more',0,'That would make it worse. More tries mean more chances for luck.'],
 ['It looks better than it is',1,'The best of 40 also had the most luck. They should at least tell you about the other 39.']],
 v:{pic:'tools',h:'What should decide which predictors you compare?',o:[
 ['The p-values from a first try',0,'Then luck decides, and later tests look better than they are.'],
 ['Your question and what is already known',1,'Choose a few models that make sense, before you look at the results.'],
 ['The computer should add and drop them one by one',0,'This is called stepwise regression. It often picks up luck and gives you p-values that are too small.']]}}
],end:{h:'You can compare models',t:'<p>A bigger model always fits a bit better. The <strong>F-test</strong> asks if the gain is larger than luck, for models that are <strong>nested</strong>. The <strong>AIC</strong> puts a price on each predictor, and lower is better. Choose your models before you look.</p>',
 paper:['Adding water did not improve the model, F(1, 97) = 0.17, p = .68, ΔR² = .001.','ΔR² is how much R² went up. Water explains a tenth of a percent more, so it isn’t worth carrying.']}});
})();
