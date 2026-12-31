// Level 7: Longitudinal multilevel models
(()=>{
const U=LessonKit.ui,{fr,sy,one,num,lim,chips,chip,stats,slide,tbl,chart,under,line,live,word}=U;
const BLUE='#4d7f9e',GOLD='#f0b45a',RED='#d0562f',GREEN='#6f8a3a',BROWN='#8f5c37',GRAY='#b9a88c',INK='#1d1210',SOFT='#6e4a34',p2=v=>num(v,2,false);
// repeatable luck, so that everyone sees the same plants
const rnd=n=>{const x=Math.sin(n*127.1+311.7)*43758.5453;return x-Math.floor(x)};
// a straight growth line from x1 to x2
const grow=(p,a,b,x1,x2,col,w=3,dash='')=>`<path d="M${p.X(x1)} ${p.Y(a+b*x1)}L${p.X(x2)} ${p.Y(a+b*x2)}" stroke="${col}" stroke-width="${w}" fill="none" stroke-dasharray="${dash}"/>`;

// ---------- Long and wide tables ----------
const WIDE=[['A',4,6,8],['B',8,6,4]],WDAYS=[0,5,10],CELL=n=>[n/3|0,n%3];
LessonKit.add({id:'longwide',title:'Long and wide tables',scene:LessonKit.scene('stages'),custom:{
 unfold:{ok:(K,s)=>(K.st(s).n??1)>5,
  html(K,s){const c=K.st(s),n=c.n??1,[i,j]=CELL(n),done=n>5;
   return`<div class="book"><table class="kv"><thead><tr>${['Plant','Day 0','Day 5','Day 10'].map(h=>`<th><span>${h}</span></th>`).join('')}</tr></thead><tbody>${WIDE.map((r,y)=>`<tr><th><span>${r[0]}</span></th>${r.slice(1).map((v,x)=>`<td class="${y*3+x===n-1&&!done?'now':''}">${done?`<span>${v} cm</span>`:`<button type="button" data-w="${y*3+x}" aria-label="Plant ${r[0]}, day ${WDAYS[x]}: ${v} cm">${v} cm</button>`}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`
   +(done?'':`<p class="tag">Plant ${WIDE[i][0]} on day ${WDAYS[j]}: tap the right place above.</p>`)
   +tbl(['Plant','Day','Height'],Array.from({length:Math.min(n+1,6)},(_,q)=>{const[y,x]=CELL(q);return[WIDE[y][0],WDAYS[x],q<n?WIDE[y][x+1]+' cm':'?']}),done?null:[n,2])
   +(c.say?K.fb(...c.say):'')},
  click(K,d,s){if(d.w===undefined)return false;const c=K.st(s),n=c.n??1,w=+d.w;if(w===n){c.n=n+1;c.say=c.n>5?[1,'2 rows became 6 rows','The top table is <strong>wide</strong>: one row for each plant. The bottom one is <strong>long</strong>: one row for each moment. Both hold the same numbers.']:null;return c.n>5?0:`[data-w="${w}"]`}const[y,x]=CELL(w);c.say=[0,'Not this one',`That’s plant ${WIDE[y][0]} on day ${WDAYS[x]}.`];return`[data-w="${w}"]`}}},STEPS:[
{k:'intro',pic:'stages',h:'Long and wide tables',t:'<p>So far, plants stood in beds and students sat in classes. Now you measure the <strong>same</strong> plant again and again.</p><p>Then the moments are inside the plant, just as plants are inside a bed. So the plant itself is the cluster! But first, you need a table that shows this.</p>',go:'Turn the table'},
{k:'unfold',pic:'stages',h:'Unfold the table',t:'<p>You measured two plants on three days. Move the numbers into the long table.</p>'},
{k:'fill',pic:'stages',h:'Same average, different story',t:'<p>Why not simply take the average of each plant?</p>',
 show:(v,n)=>tbl(['','Plant A','Plant B'],[['Day 0',4,8],['Day 5',6,6],['Day 10',8,4],['Average',v[0]??'?',v[0]??'?'],['Change',v[1]??'?',v[2]??'?']],[[3,1],[4,1],[4,2]][n]),
 tasks:[{q:'What is the average height of each plant?',o:['8','6','18'],a:'6',yes:'(4 + 6 + 8) / 3 = 6, and it’s the same for plant B.',no:'Add up the three heights and divide by 3.'},{q:'How much did plant A change from day 0 to day 10?',o:['+4','+8','+2'],a:'+4',yes:'From 4 to 8. It grows well.',no:'Take the first height away from the last one: 8 − 4.'},{q:'And plant B?',o:['+4','0','−4'],a:'−4',yes:'It’s dying! The average hides this completely.',no:'From 8 to 4. Is that more or less than before?'}]},
{k:'sort',pic:'stages',h:'Wide or long?',t:'<p>Which table is it?</p>',bins:['Wide','Long'],hint:['One row for each person.','One row for each moment.'],
 cards:[['The columns are called mood_day1, mood_day2, mood_day3 …',0,'Each day has its own column, so each person needs only one row.'],['Mia appears in 14 rows',1,'One row for each of her 14 days.'],['There is one column called “day”',1,'The table needs it to know when each row was measured.'],['You add a new day, and the table gets a new column',0,'In a long table, you would get new rows instead.']],
 after:word('Which one do you need?','Multilevel models want the <strong>long</strong> table. There, everyone can have their own days, and their own number of days. Many structural equation models want the wide one. You’ll meet them in Level 8.')},
{k:'math',pic:'stages',h:'Two small letters',t:'<p>Each number in the long table has an address: which moment, and which person?</p>',
 f:`<span style="font-size:44px">${sy('y','y')}<sub>${sy('t','t')}${sy('i','i')}</sub></span>`,
 y:{y:['y is what you measured','The height of a plant, or the mood of a person.'],t:['t is the moment','You could say “time”. The moments are Level 1, the inside.'],i:['i is the person or the plant','People are now Level 2, the clusters. In Level 5, they were on the inside.']},
 et:'How long is the table?',ex:['50 people answer a question on each of 14 days: 50 · 14 = 700 rows','They miss 35 of these days in total: 700 − 35 = 665 rows','A missed day is just a row that isn’t there. The person stays in the study with all of their other days.','In a wide table, the same person has a hole in their row. Some programs then throw away the whole row!'],
 hood:['When can missing days fool you?','It depends on the reason. If a day is missing by pure luck, you only lose a bit of precision. If it is missing for a reason that you measured, the model can still handle it, as long as this reason is in the model. For example, older people skip more days, and age is in the model. But if people skip days <strong>because</strong> they feel very bad on that day, the worst days are missing, and no table can tell you so. Then all results look better than they are.']},
{k:'ask',id:'q1',name:'Count the rows',pic:'people',h:'40 people rate their mood on 5 days. Nobody misses a day. How many rows does the long table have?',o:[
 ['40',0,'That’s the wide table, with one row for each person.'],
 ['200',1,'40 · 5 = 200. One row for each moment.'],
 ['45',0,'You added them. Each of the 40 people needs 5 rows.']],
 v:{pic:'people',h:'A long table has 300 rows. 30 people took part, and nobody missed a day. How many days did the study take?',o:[
 ['30',0,'That’s the number of people.'],
 ['270',0,'You took 30 away. How many rows does each person have?'],
 ['10',1,'300 / 30 = 10 rows for each person.']]}},
{k:'ask',id:'q2',name:'Know who is the cluster',pic:'people',h:'You ask 80 people about their stress every evening for a week. What are the clusters?',o:[
 ['The people',1,'The evenings of one person belong together, just like plants in one bed.'],
 ['The evenings',0,'The evenings are inside something. What do they belong to?'],
 ['There are none, because nobody is in a group',0,'You don’t need groups of people. The evenings themselves are grouped.']],
 v:{pic:'people',h:'In a long table, Mia has 14 rows. What does the column “age” look like?',o:[
 ['Her age is only in the first row',0,'Each row has to stand on its own. Otherwise, the model wouldn’t know her age on the other days.'],
 ['There is no place for her age',0,'There is. It’s a column like any other.'],
 ['Her age is the same in all 14 rows',1,'It belongs to the person, so it repeats. That’s how you can spot a Level 2 variable.']]}},
{k:'ask',id:'q3',name:'Don’t trust an average',pic:'stages',h:'Two patients have the same average pain over 10 weeks. Did the therapy work equally well for both?',o:[
 ['Yes, the averages are the same',0,'One could start high and get better, while the other one gets worse.'],
 ['You can’t tell from the averages',1,'You have to look at how the pain changed over time.'],
 ['No, averages are always wrong',0,'They aren’t wrong. They just don’t show any change.']],
 v:{pic:'stages',h:'You ask people <strong>once</strong>: those aged 70 know fewer words than those aged 60. Do people lose words as they get older?',o:[
 ['Yes, the older ones know fewer',0,'You compared different people. The older ones may have gone to school for fewer years.'],
 ['No, that’s impossible',0,'It may be true. But this study can’t show it.'],
 ['You can’t tell, you have to follow the same people',1,'Only repeated measurements show how a person changes.']]}},
{k:'ask',id:'q4',name:'Handle missing days',pic:'people',h:'Tom answered on 11 of 14 days. What does a multilevel model do with him?',o:[
 ['It uses his 11 days',1,'Everyone can have their own number of rows.'],
 ['It throws him out',0,'It doesn’t have to. Only his 3 missing rows are gone.'],
 ['It fills in the 3 missing days with a 0',0,'A 0 would be a real answer, and a wrong one.']],
 v:{pic:'people',h:'People skip the evening question when they are exhausted. What happens to the average exhaustion?',o:[
 ['Nothing, a few missing days don’t matter',0,'It matters which days are missing. Here, it’s the worst ones.'],
 ['It looks lower than it is',1,'The most exhausting days are missing, and the model can’t see that.'],
 ['It looks higher than it is',0,'Which days are left: the easy ones or the hard ones?']]}}
],end:{h:'You can turn a table',t:'<p>A <strong>wide</strong> table has one row for each person, a <strong>long</strong> one has one row for each moment. Multilevel models use the long one. The moments are on the inside (Level 1), and the person is the cluster (Level 2). If you only look at averages, you miss how people change.</p>',
 paper:['We collected 665 daily reports from 50 participants (95% of 700 possible reports).','The first number is the rows of the long table. The 95% tells you how many days people answered. It’s often called compliance.']}});

// ---------- A growth line for everyone ----------
const KIDS=[[3,.4],[5,.6],[4,.3],[4.5,.8],[3.5,.5],[4,.4]],TIMES=[0,2,4,6,8,10],GCOL=[BLUE,GREEN,BROWN,RED,'#7a5a86','#c98632'],size=(i,t)=>KIDS[i][0]+KIDS[i][1]*t+(rnd(i*20+t+3)-.5)*.9;
const spag=(on,extra='')=>{const p=chart({x:[-.4,10.6],y:[0,14],h:250,xt:TIMES,yt:[0,4,8,12],xl:'Day',yl:'Height in cm'});return[p,KIDS.map((k,i)=>{const lit=on.includes(i);return TIMES.map(t=>`<rect x="${p.X(t)-3}" y="${p.Y(size(i,t))-3}" width="6" height="6" fill="${lit?GCOL[i]:GRAY}"/>`).join('')+(lit?grow(p,...k,0,10,GCOL[i],i===on.at(-1)?5:2.5):'')}).join('')+extra]};
const avgPic=(a,b)=>{const[p]=spag([]);return p.svg(KIDS.map(k=>grow(p,...k,0,10,GRAY,2)).join('')+TIMES.map(t=>`<rect x="${p.X(t)-6}" y="${p.Y(4+.5*t)-6}" width="12" height="12" fill="${GOLD}" stroke="${INK}" stroke-width="2.5"/>`).join('')+grow(p,a,b,0,10,RED,4),`Six gray growth lines. The yellow squares are the averages of each day. Your red line starts at ${one(a)} and rises by ${one(b)} a day.`)};
LessonKit.add({id:'growth',title:'A growth line for everyone',scene:LessonKit.scene('growers'),custom:{
 growlines:{ok:(K,s)=>(K.st(s).f||[]).length>5,
  html(K,s){const c=K.st(s),f=c.f||[],l=f.at(-1),[p,b]=spag(f);return chips(KIDS.map((_,i)=>chip(`data-g="${i}"`,`Plant ${i+1}`,f.includes(i))),'sm')+p.svg(b,`Heights of six plants on six days. ${f.length} of them have a line.`)+(f.length?stats([`Plant ${l+1} starts at`,num(KIDS[l][0],1)+' cm'],['It grows by',num(KIDS[l][1],1)+' cm a day']):'')+(f.length>5?K.fb(1,'Everyone has their own line','Each plant has its own <strong>start</strong> and its own <strong>speed</strong>. A chart like this one is called a spaghetti plot. You can see why!'):'<p class="tag">Tap all six plants to draw their lines.</p>')},
  click(K,d,s){if(!d.g)return false;const c=K.st(s),i=+d.g;c.f=[...(c.f||[]).filter(v=>v!==i),i];return`[data-g="${d.g}"]`}},
 avgline:{ok:(K,s)=>!!K.st(s).g,
  html(K,s){const c=K.st(s);c.a??=2.5;c.b??=.1;return(c.g?'':'<p class="tag">Move your red line through the yellow squares.</p>')+`<div id="mv">${avgPic(c.a,c.b)}</div>`+(c.g?stats(['Average start','4.0 cm'],['Average speed','0.5 cm'])+K.fb(1,'That’s the average plant','It starts at 4 cm and grows by 0.5 cm a day. No real plant has to be exactly like this. But every plant is described by how far it is from this line.'):slide('ga','Start',2,6,.5,c.a,one(c.a))+slide('gb','Growth per day',0,1,.1,c.b,one(c.b)))},
  mount(K,root,s){const c=K.st(s);live(K,root,c,[['ga','a'],['gb','b']],()=>{root.querySelector('#mv').innerHTML=avgPic(c.a,c.b)},()=>{const a=c.a===4,b=c.b===.5;if(a&&b){c.g=1;K.redraw('[data-a=next]')}else root.querySelector('.tag').textContent=a?'The start is right. Now find the growth.':b?'The growth is right. Now find the start.':'Move your red line through the yellow squares.'})}}},STEPS:[
{k:'intro',pic:'growers',h:'A growth line for everyone',t:'<p>You plant six seeds and measure them on six days. Some start a bit taller. Some grow faster.</p><p>In Level 5, each bed got its own intercept and its own slope. Now each <strong>plant</strong> gets them, and the predictor is time itself.</p>',go:'Draw the lines'},
{k:'growlines',pic:'growers',h:'Six plants, six lines',t:'<p>The small squares are the heights that you measured.</p>'},
{k:'avgline',pic:'growers',h:'Find the average line',t:'<p>Each yellow square is the average of all six plants on that day.</p>'},
{k:'math',pic:'growers',h:'The growth model',t:'<p>First, each plant gets a line. Then the model describes how these lines differ.</p>',long:1,
 f:`y<sub>ti</sub> = ${sy('a','π<sub>0i</sub>')} + ${sy('b','π<sub>1i</sub>')} · ${sy('t','t')} + ${sy('e','e<sub>ti</sub>')}<br>π<sub>0i</sub> = ${sy('g','γ<sub>00</sub>')} + ${sy('u','u<sub>0i</sub>')}<br>π<sub>1i</sub> = ${sy('h','γ<sub>10</sub>')} + ${sy('v','u<sub>1i</sub>')}`,
 y:{a:['π<sub>0i</sub> is the start of plant i','You say “pi”. Its height on day 0. It has nothing to do with circles here!'],b:['π<sub>1i</sub> is the speed of plant i','How many cm it grows each day.'],t:['t is the time','The number of days since the start: 0, 2, 4 and so on.'],e:['e<sub>ti</sub> is the luck of one day','How far the plant is from its own line on that day.'],g:['γ<sub>00</sub> is the average start','Here: 4 cm.'],u:['u<sub>0i</sub> is what is special about its start','Above 0: plant i starts taller than average.'],h:['γ<sub>10</sub> is the average speed','Here: 0.5 cm a day.'],v:['u<sub>1i</sub> is what is special about its speed','Above 0: plant i grows faster than average.']},
 et:'Plant 4',ex:['It starts 0.5 cm above the average: 4 + 0.5 = 4.5 cm','It grows 0.3 cm a day faster than average: 0.5 + 0.3 = 0.8 cm','On day 10, the model expects 4.5 + 0.8 · 10 = 12.5 cm.','The speeds of all six plants have an SD of about 0.18. So about 95% of such plants grow between 0.15 and 0.85 cm a day (0.5 ± 1.96 · 0.18).'],
 hood:['Why do the plants drift apart?','On day 0, they only differ in their starts and in luck. But with different speeds, the gaps get larger every day. If starts and speeds don’t go together, the variance on day t is σ²<sub>start</sub> + t² · σ²<sub>speed</sub> + σ²<sub>luck</sub>. With 2, 0.04 and 1, that’s 2 + 0 + 1 = 3 on day 0, and 2 + 100 · 0.04 + 1 = 7 on day 10. A normal regression assumes that the spread is the same everywhere. The growth model knows that it isn’t.']},
{k:'ask',id:'q1',name:'Follow a line',pic:'growers',h:'A plant starts at 6 cm and grows by 0.3 cm a day. How tall do you expect it to be on day 10?',o:[
 ['6.3 cm',0,'That’s after one day. It grows on 10 days.'],
 ['9 cm',1,'6 + 0.3 · 10 = 9.'],
 ['63 cm',0,'You multiplied everything by 10. The 6 cm are already there on day 0.']],
 v:{pic:'people',h:'Mia’s pain starts at 8 and changes by −0.5 each week. What do you expect in week 4?',o:[
 ['6',1,'8 − 0.5 · 4 = 6.'],
 ['7.5',0,'That’s after one week.'],
 ['10',0,'The minus means that the pain goes down.']]}},
{k:'ask',id:'q2',name:'Read what is special',pic:'growers',h:'On average, plants grow by 0.5 cm a day. For one plant, u<sub>1i</sub> = −0.2. How fast does it grow?',o:[
 ['It shrinks by 0.2 cm a day',0,'The −0.2 is only its distance from the average.'],
 ['0.7 cm a day',0,'u<sub>1i</sub> is negative, so this plant is slower than average.'],
 ['0.3 cm a day',1,'0.5 − 0.2 = 0.3.']],
 v:{pic:'growers',h:'One plant has u<sub>0i</sub> = 2 and u<sub>1i</sub> = 0. What do you know about it?',o:[
 ['It starts 2 cm taller than average and grows at average speed',1,'The first one is about the start, the second one about the speed.'],
 ['It doesn’t grow',0,'0 means that its speed isn’t special. It grows like the average plant.'],
 ['It grows by 2 cm a day',0,'The 2 belongs to the start.']]}},
{k:'ask',id:'q3',name:'Notice a curve',pic:'people',h:'In a training, people learn a lot in the first weeks and then less and less. Is a straight line a good model?',o:[
 ['Yes, they get better all the time',0,'They do, but not at the same speed all the time.'],
 ['No, growth models only work for plants',0,'They work for everything that changes over time.'],
 ['No, the line should be able to bend',1,'You can add t², as you know it from “Can you trust the line?”. Or you use two lines: one for the first weeks and one for the time after.']],
 v:{pic:'stages',h:'You measure each person only twice. Can you see if they change in a straight line or in a curve?',o:[
 ['No, two points always fit on a straight line',1,'To see a curve, you need at least three moments. More are better.'],
 ['Yes, if you have enough people',0,'More people don’t help. You need more moments for each of them.'],
 ['Yes, two points are enough',0,'You can always connect two points with a straight line.']]}},
{k:'ask',id:'q4',name:'Remember the pull',pic:'growers',h:'Most people answer on 14 days, but Tom only on 2. How does the model draw his line?',o:[
 ['Right through his 2 points',0,'2 points are easily a bit lucky or unlucky. The model knows that.'],
 ['Pulled toward the average line',1,'It’s the same as with small beds in Level 5: with little data, the model trusts the average more.'],
 ['It draws no line for him',0,'It does. The average line helps out.']],
 v:{pic:'growers',h:'The model says: starts and speeds have a correlation of −.40. What does that mean?',o:[
 ['All plants shrink',0,'It says nothing about the average speed.'],
 ['Tall plants grow faster',0,'That would be a positive correlation.'],
 ['Plants that start taller tend to grow more slowly',1,'And small ones tend to catch up.']]}}
],end:{h:'You can model growth',t:'<p>In a growth model, everyone has their own <strong>start</strong> and their own <strong>speed</strong>. The model estimates the average line, and how much people differ from it. It’s a multilevel model with random intercepts and random slopes, and time is the predictor.</p>',
 paper:['Well-being increased by 0.50 points per week on average (SE = 0.06, p < .001), but people differed in their rate of change (SD = 0.18).','The first part is about the average line. The second part says that the lines fan out: for some people, almost nothing changed.']}});

// ---------- Where time starts ----------
const SIX=[[7.3,.2],[5.5,.32],[4.8,.44],[3,.56],[2.5,.68],[.9,.8]],atZero=z=>U.r(SIX.map(k=>k[0]+k[1]*z),SIX.map(k=>k[1]));
const zeroPic=z=>{const p=chart({x:[-.6,20.8],y:[0,18],h:260,yt:[0,5,10,15],xl:'Day',yl:'Height in cm'});return p.svg(`<path d="M${p.X(z)} ${p.Y(18)}V${p.Y(0)}" stroke="${RED}" stroke-width="3" stroke-dasharray="6 5"/>`+SIX.map(k=>grow(p,...k,0,20,k[1]>.5?GREEN:BLUE,2)).join('')+grow(p,4,.5,0,20,INK,4)+`<g transform="translate(${p.X(z)} ${p.Y(4+.5*z)}) scale(1.3)">${U.dot(0,0,GOLD)}</g>`+under(p,[0,5,10,15,20].map(v=>[v,v-z<0?'−'+(z-v):v-z])),`Six growth lines and their average. Day 0 is set to the ${z}th day of the study. There, the average height is ${one(4+.5*z)}.`)};
const zeroStats=z=>stats(['Average start',one(4+.5*z)+' cm'],['Average speed','0.5 cm'],['Start and speed','r = '+p2(atZero(z))]),ZEROS=[{q:'Move the zero 10 days to the right.',ok:z=>z===10,t:'New start, same speed',y:'The “start” is now 9 cm, because that’s how tall the average plant is on this day. But no plant grows any faster or slower than before.'},{q:'Now move it to the last day, 20 days after the first one.',ok:z=>z===20,t:'Even the correlation turns around',y:'On the first day, the fast plants (green) were the smallest: r = −.99. On the last day, they are the tallest: r = .99. The plants are the same. You only look at them on another day.'}];
LessonKit.add({id:'timezero',title:'Where time starts',scene:LessonKit.scene('timeline'),custom:{
 slidezero:{ok:(K,s)=>(K.st(s).n||0)>=ZEROS.length,
  html(K,s){const c=K.st(s),n=c.n||0;c.z??=0;return(n<ZEROS.length?`<p class="tag">${ZEROS[n].q}</p>`:'')+`<div id="mv">${zeroPic(c.z)}</div><div id="st">${zeroStats(c.z)}</div>`+(n<ZEROS.length?slide('zr','Where is day 0?',0,20,5,c.z,''):'')+(n?K.fb(1,ZEROS[n-1].t,ZEROS[n-1].y):'<p class="note">Black: the average plant. Green: fast plants. Blue: slow plants.</p>')},
  mount(K,root,s){const c=K.st(s),set=()=>{K.S.c.zero=c.z;K.paint()};set();live(K,root,c,[['zr','z']],()=>{root.querySelector('#mv').innerHTML=zeroPic(c.z);root.querySelector('#st').innerHTML=zeroStats(c.z);set()},()=>{const n=c.n||0;if(ZEROS[n]?.ok(c.z)){c.n=n+1;K.redraw(c.n<ZEROS.length?'#zr':'[data-a=next]')}},()=>'')}}},STEPS:[
{k:'intro',pic:'timeline',h:'Where time starts',t:'<p>The intercept is what you expect when everything is 0. In a growth model, that’s <strong>day 0</strong>.</p><p>But who says when day 0 is? You do! It can be the first day, the last day, or the day of an operation. So plant the red flag where you like. Your choice changes what the start means.</p>',go:'Move the zero'},
{k:'slidezero',pic:'timeline',h:'Slide the zero',t:'<p>The red line shows day 0. Watch the numbers below the chart.</p>'},
{k:'fill',pic:'timeline',h:'Predict the numbers',t:'<p>The average plant is 4 cm tall on the first day and grows by 0.5 cm a day.</p>',
 show:(v,n)=>tbl(['Zero','Start','Speed'],[['First day','4 cm','0.5 a day'],['4 days later',v[0]?v[0]:'?',v[1]?v[1]:'?'],['First day, time in weeks','4 cm',v[2]?v[2]:'?']],[[1,1],[1,2],[2,2]][n]),
 tasks:[{q:'You put the zero 4 days later. What is the new start?',o:['8 cm','6 cm','4 cm'],a:'6 cm',yes:'4 + 0.5 · 4 = 6. That’s the average height on that day.',no:'How tall is the average plant after 4 days? 4 + 0.5 · 4.'},{q:'And the speed?',o:['0.5 a day','0.9 a day','2 a day'],a:'0.5 a day',yes:'Moving the zero never changes the speed of a straight line.',no:'Do the plants grow any faster because you count the days in another way?'},{q:'Now you count in weeks instead of days. What is the speed?',o:['0.07 a week','0.5 a week','3.5 a week'],a:'3.5 a week',yes:'0.5 · 7 = 3.5. The same growth, in larger steps.',no:'A week has 7 days, and the plant grows 0.5 cm on each of them.'}]},
{k:'math',pic:'timeline',h:'The same line, twice',t:'<p>To move the zero, you take a number away from every day.</p>',
 f:`4 + 0.5 · t = ${sy('n','9')} + ${sy('b','0.5')} · ${sy('c','(t − 10)')}`,
 y:{n:['9 is the new start','The average height on day 10: 4 + 0.5 · 10.'],b:['0.5 is still the speed','It’s the same on both sides.'],c:['t − 10 is the new time','Day 10 becomes 0. Day 8 becomes −2, and day 13 becomes 3. Negative times are fine!']},
 et:'Check it for day 12',ex:['On the left: 4 + 0.5 · 12 = 10 cm','On the right: 9 + 0.5 · (12 − 10) = 9 + 1 = 10 cm','Both give the same height for every single day. So the fit is the same, too.','In general: new start = old start + speed · how far you move the zero.'],
 hood:['What else changes?','Everything that is about the start: its average, its standard error, how much people differ in it, and how it goes together with the speed. With a curve (t²), even the speed changes, because a curve is steeper in some places than in others. So always check where zero is before you read an intercept or a correlation between start and speed. Papers often call the intercept “initial status”. That’s only true if zero is at the beginning.']},
{k:'sort',pic:'timeline',h:'Where do you put the zero?',t:'<p>Put it where your question is.</p>',bins:['First day','Last day'],hint:['The question is about the beginning.','The question is about the end.'],
 cards:[['How different were the children when they started school?',0,'With zero on the first day, the intercept is exactly that.'],['Which patients are healthiest when the therapy ends?',1,'Then the intercept tells you how people are doing at the end.'],['Were both groups equally depressed before the treatment?',0,'You want to compare the groups before anything has happened.'],['Who speaks best after one year in the course?',1,'The result of the course is what counts here.']],
 after:word('And the middle?','If you have no special day in mind, the middle of the study is a good place, too. Then the intercept is close to a person’s average. The first or last day is at the edge, where the lines are least certain.')},
{k:'ask',id:'q1',name:'Move the zero',pic:'timeline',h:'A model says: words = 10 + 2 · week. You put the zero into week 3. What is the new intercept?',o:[
 ['16',1,'10 + 2 · 3 = 16. That’s how many words you expect in week 3.'],
 ['13',0,'You added 3. But people learn 2 words in each week.'],
 ['10',0,'10 is the number of words in week 0. How many are there in week 3?']],
 v:{pic:'timeline',h:'Pain = 8 − 1 · week. You put the zero into week 5. What do you get?',o:[
 ['Pain = 8 − 1 · (week − 5)',0,'The start has to change. In week 5, the pain isn’t 8 any more.'],
 ['Pain = 3 − 1 · (week − 5)',1,'8 − 5 = 3. The slope stays the same.'],
 ['Pain = 3 − 6 · (week − 5)',0,'The start is right, but the slope never changes.']]}},
{k:'ask',id:'q2',name:'Find a useful zero',pic:'people',h:'A study follows people from age 60 to 90. The authors use age as it is. What is the intercept?',o:[
 ['The memory of newborn babies',1,'Age 0 is very far from the data. It would be better to take 60 away from every age.'],
 ['The memory at age 60',0,'Only if the authors take 60 away first. Where is the zero now?'],
 ['The average memory',0,'The intercept belongs to one point in time: zero.']],
 v:{pic:'people',h:'A paper says: “Age was centered at 60.” What does the intercept tell you?',o:[
 ['That people were 60 years old on average',0,'They could be. But the sentence says where the authors put the zero.'],
 ['The expected value at age 0',0,'Not any more. The zero was moved.'],
 ['The expected value for someone aged 60',1,'Age − 60 is 0 for them.']]}},
{k:'ask',id:'q3',name:'Be careful with “start and speed”',pic:'timeline',h:'Two teams use the same data. Team A finds a negative correlation between start and speed, team B a positive one. Is one of them wrong?',o:[
 ['Yes, the same data must give the same number',0,'The data are the same. But the word “start” can mean two different days.'],
 ['Yes, correlations can’t be negative here',0,'They can. It means that high starters grow more slowly.'],
 ['No, they may have put the zero on different days',1,'You saw it yourself: the same six plants gave −.99 and .99.']],
 v:{pic:'timeline',h:'The zero is on the <strong>last</strong> day of a course. Intercepts and slopes have a correlation of .60. What does that mean?',o:[
 ['People who knew more before the course learned more',0,'That would be true if the zero were on the first day.'],
 ['People who learned faster know more at the end',1,'Here, the intercept is the level on the last day.'],
 ['Everyone learned at the same speed',0,'Then the slopes couldn’t correlate with anything.']]}},
{k:'ask',id:'q4',name:'Change the unit',pic:'timeline',h:'Mood goes up by 0.1 points a day. How much is that in a week?',o:[
 ['0.1 points',0,'That’s one day. A week has 7 of them.'],
 ['0.7 points',1,'0.1 · 7 = 0.7. A small number per day can be a lot over time.'],
 ['0.014 points',0,'You divided by 7. In a whole week, more happens than on one day.']],
 v:{pic:'timeline',h:'A paper reports a slope of 1.4 points a <strong>week</strong>. How much is that a day?',o:[
 ['9.8',0,'You multiplied. On one day, less happens than in a week.'],
 ['1.4',0,'That’s for 7 days.'],
 ['0.2',1,'1.4 / 7 = 0.2.']]}}
],end:{h:'You decide where time starts',t:'<p>The intercept of a growth model is the level on <strong>day 0</strong>, and you choose this day. If you move it, the start and everything about it changes. The speed of a straight line stays the same. So put the zero where your question is.</p>',
 paper:['Time was centered at the final assessment, so that the intercept represents the outcome at the end of treatment.','Look for a sentence like this one before you read the intercept. Here, a group difference in the intercept is a difference at the end.']}});

// ---------- Who grows faster? ----------
const RACE=[['A',3,.65,1],['B',5.5,.45,0],['C',4,.5,0],['D',5.5,.7,1],['E',2.5,.55,0],['F',3.5,.75,1]];
const racePic=(sel,done)=>{const p=chart({x:[-.3,11.9],y:[0,14],h:260,xt:[0,5,10],yt:[0,4,8,12],xl:'Day',yl:'Height in cm'}),C=q=>done?q[3]?'#c98632':BLUE:sel.includes(q[0])?'#a84a28':GRAY;return p.svg(RACE.map((q,i)=>grow(p,q[1],q[2],0,10,C(q),done?1.8:sel.includes(q[0])?4:2.5)+`<text x="${p.X(10)+7+[18,0,0,0,0,0][i]}" y="${p.Y(q[1]+q[2]*10)+5}">${q[0]}</text>`).join('')+(done?[[.7,GOLD],[.5,BLUE]].map(([v,k])=>grow(p,4,v,0,10,INK,9)+grow(p,4,v,0,10,k,5)).join(''):''),done?'Growth lines of six plants. The three with a lamp are steeper.':'Growth lines of six plants, A to F. They have different starts and slopes.')};
LessonKit.add({id:'faster',title:'Who grows faster?',scene:LessonKit.scene('twolights'),custom:{
 guesslamp:{ok:(K,s)=>!!K.st(s).g,
  html(K,s){const c=K.st(s),v=c.v||[];return racePic(v,c.g)+(c.g?stats(['With a lamp','0.7 cm a day'],['Without','0.5 cm a day']):chips(RACE.map(q=>chip(`data-l="${q[0]}"`,q[0],v.includes(q[0]))),'sm'))+(c.say?K.fb(...c.say):'<p class="tag">Three of these plants stand under a lamp. Which ones?</p>')},
  click(K,d,s){if(!d.l)return false;const c=K.st(s),v=c.v||[];c.v=v.includes(d.l)?v.filter(x=>x!==d.l):v.length>2?v:[...v,d.l];const got=[...c.v].sort().join('');c.say=null;
   if(got==='ADF'){c.g=1;c.say=[1,'You looked at the speed','Yellow: with a lamp. Blue: without. The thick lines are the averages. Both groups start at 4 cm on average, but the lamp makes the lines steeper. A lamp belongs to the plant, and it explains why plants differ in their <strong>speed</strong>.'];return 0}
   if(c.v.length>2)c.say=[0,'Not these three',got.includes('B')?'Plant B is tall at the end, but it was already tall at the start. Look for the steepest lines and tap a plant again to take it out.':'Look for the steepest lines, not for the tallest plants. Tap a plant again to take it out.'];return`[data-l="${d.l}"]`}}},STEPS:[
{k:'intro',pic:'twolights',h:'Who grows faster?',t:'<p>Plants differ in how fast they grow. So the next question is: <strong>why</strong>?</p><p>Some of your plants stand under a lamp. The lamp is on every day, so it belongs to the plant and not to the moment. Can it explain the different speeds?</p>',go:'Find the lamps'},
{k:'guesslamp',pic:'twolights',h:'Who had a lamp?',t:'<p>Plants under a lamp should grow faster. Look closely!</p>'},
{k:'fill',pic:'twolights',h:'The gap gets larger',t:'<p>Both groups start at 4 cm. Without a lamp, plants grow by 0.5 cm a day. With a lamp, they grow by 0.2 cm <strong>more</strong>.</p>',
 show:(v,n)=>tbl(['Day','No lamp','Lamp','Gap'],[['0','4 cm','4 cm','0 cm'],['5','6.5 cm','7.5 cm','1 cm'],['10','9 cm',v[1]??'?',v[2]??'?']],[null,[2,2],[2,3]][n]),
 tasks:[{q:'How fast do plants with a lamp grow?',o:['0.2 cm a day','0.7 cm a day','0.1 cm a day'],a:'0.7 cm a day',yes:'0.5 + 0.2 = 0.7. The 0.2 is only the extra.',no:'The 0.2 comes on top of the 0.5.'},{q:'How tall are they on day 10? 4 + 0.7 · 10',o:['11 cm','7 cm','47 cm'],a:'11 cm',yes:'And without a lamp, it’s 9 cm.',no:'First 0.7 · 10 = 7, then add the 4 cm from the start.'},{q:'How large is the gap on day 10?',o:['0.2 cm','1 cm','2 cm'],a:'2 cm',yes:'11 − 9 = 2. Every day, the gap grows by 0.2 cm.',no:'Compare the two heights on day 10.'}]},
{k:'math',pic:'twolights',h:'Time times lamp',t:'<p>The lamp gets a place in the formula of the speed.</p>',long:1,
 f:`speed<sub>i</sub> = ${sy('g','0.5')} + ${sy('h','0.2')} · ${sy('l','lamp<sub>i</sub>')} + ${sy('u','u<sub>1i</sub>')}<br>y<sub>ti</sub> = start<sub>i</sub> + speed<sub>i</sub> · t + e<sub>ti</sub>`,
 y:{g:['0.5 is the speed without a lamp','If lamp is 0, only this part is left.'],h:['0.2 is what the lamp adds','It changes the speed, not the height. Its symbol is γ<sub>11</sub>.'],l:['lamp<sub>i</sub> is 1 or 0','It has only the letter i, because it’s the same on all days.'],u:['u<sub>1i</sub> is what is still special','The lamp doesn’t explain everything. Plants still differ in their speed.']},
 et:'What does the program call it?',ex:['Put the first line into the second one:','y = start + (0.5 + 0.2 · lamp) · t','y = start + 0.5 · t + 0.2 · lamp · t','The last part is time multiplied by lamp. It’s an <strong>interaction</strong>, as in Level 3!','So in a table, look for a row like “time × lamp”. It answers the question: do the groups change at different speeds?'],
 hood:['Does the lamp also change the start?','You can let it. Then the start gets a formula, too: start = 4 + γ<sub>01</sub> · lamp. In a table, this is the row “lamp”. If you gave out the lamps by chance, it should be close to 0 on day 0. If it isn’t, the groups were already different before you began. Then be careful: whatever made them different at the start may also change their speed.']},
{k:'sort',pic:'people',h:'Start or speed?',t:'<p>What is different between the groups?</p>',bins:['The start','The speed'],hint:['The groups are different from the first day on.','The groups change differently over time.'],
 cards:[['Children with many books at home know more words on their first day of school',0,'This is about day 0.'],['With therapy, people get better by 2 more points each month',1,'The gap gets larger from month to month.'],['Group A is healthier from day one, but both groups recover equally fast',0,'The lines are parallel. Only the start differs.'],['Older patients need more time to recover',1,'Their line is less steep.']],
 after:word('In a table','“The start” is the row with only the group. “The speed” is the row <strong>time × group</strong>. For most studies of a treatment, the second one is the row that counts.')},
{k:'ask',id:'q1',name:'Work out the gap',pic:'people',h:'With a tutor, students learn 3 words a day. Without one, they learn 2. Both groups start with 10 words. How large is the gap after 4 days?',o:[
 ['1 word',0,'That’s the gap after one day.'],
 ['22 words',0,'That’s what students with a tutor know: 10 + 3 · 4. Compare it with the others.'],
 ['4 words',1,'One word more on each of 4 days: 22 − 18 = 4.']],
 v:{pic:'people',h:'Healing speed = 3 − 1 · smoker. How fast do smokers heal?',o:[
 ['2',1,'3 − 1 = 2. More slowly than the 3 of non-smokers.'],
 ['−1',0,'−1 is only the difference between the two groups.'],
 ['3',0,'That’s for people who don’t smoke (0).']]}},
{k:'ask',id:'q2',name:'Read time × group',pic:'people',h:'A table says: time × therapy, b = −0.40, p < .001. The outcome is anxiety. What does it mean?',o:[
 ['With therapy, anxiety goes down faster',1,'Each week, the therapy group loses 0.4 points more than the other group.'],
 ['The therapy group has less anxiety from the start',0,'That would be the row “therapy” alone.'],
 ['Anxiety goes down by 0.40 for everyone',0,'It’s the <strong>difference</strong> between the slopes of the two groups.']],
 v:{pic:'people',h:'A table says: group, b = 2.0, p < .001. Time × group, b = 0.01, p = .85. Zero is the first day. What do you see?',o:[
 ['One group improves much faster',0,'Then time × group would be clearly different from 0.'],
 ['The groups are the same',0,'One of them is 2 points higher on the first day.'],
 ['One group starts 2 points higher, and I see no sign of different speeds',1,'The lines are almost parallel.']]}},
{k:'ask',id:'q3',name:'Pick what can explain speed',pic:'people',h:'People recover at different speeds after an operation. Which of these could explain the differences between <strong>people</strong>?',o:[
 ['How well someone slept last night',0,'It changes from day to day. It can explain why one day is better than another.'],
 ['How old someone was at the operation',1,'It belongs to the person, and so does the speed.'],
 ['How many days have passed',0,'That’s the time itself. It’s the same for everyone.']],
 v:{pic:'twolights',h:'A lamp is on every day. Can it explain why a plant is above its own line <strong>today</strong>?',o:[
 ['Yes, light makes plants grow',0,'But the lamp was on yesterday, too. What is special about today?'],
 ['No, it’s the same on all days',1,'It can only explain why one plant differs from another.'],
 ['Only if the lamp is strong',0,'Even a strong lamp is the same every day.']]}},
{k:'ask',id:'q4',name:'Ask how the lamps were given out',pic:'twolights',h:'Plants with a lamp grow faster. But the gardener gave the lamps to the strongest seedlings. What do you conclude?',o:[
 ['The lamp works',0,'Maybe. But strong seedlings might have grown faster without it, too.'],
 ['The lamp doesn’t work',0,'You can’t say that either. Both could be true at once.'],
 ['You can’t tell the lamp from the strength of the seedlings',1,'Strength could be behind both. It’s a confounder, as in Level 4.']],
 v:{pic:'twolights',h:'How could you be more certain that the lamp makes plants grow faster?',o:[
 ['Draw lots to decide who gets a lamp',1,'Then strong and weak seedlings end up in both groups, just by chance.'],
 ['Measure the plants more often',0,'Then you know each line better. But the strong ones still have the lamps.'],
 ['Give the lamps to the weakest ones',0,'That’s the same problem the other way round.']]}}
],end:{h:'You can explain growth',t:'<p>Something that belongs to the person can explain why people change at different speeds. In a table, this is the row <strong>time × group</strong>. It tells you how much faster one group changes. The row with only the group tells you the difference on day 0.</p>',
 paper:['There was a significant time × treatment interaction (b = −0.40, SE = 0.10, p < .001), indicating a faster decline in symptoms in the treatment group.','This is the key sentence in many therapy studies. Check two more things: where is time 0, and were people put into the groups by chance?']}});

// ---------- Ups and downs within a person ----------
const nightPic=h=>{const p=chart({x:[3,11],y:[0,2],h:176,xt:[4,5,6,7,8,9,10],xl:'Hours of sleep'}),row=(n,u,y)=>{const d=h-u;return`<text x="${p.X(3)+8}" y="${p.Y(y)-17}">${n}</text><path d="M${p.X(u)} ${p.Y(y)}H${p.X(h)}" stroke="${d>0?GREEN:RED}" stroke-width="7"/><rect x="${p.X(u)-7}" y="${p.Y(y)-7}" width="14" height="14" fill="${BLUE}" stroke="${INK}" stroke-width="2.5"/><g transform="translate(${p.X(h)} ${p.Y(y)}) scale(1.2)">${U.dot(0,0,GOLD)}</g>`};return p.svg(row('Mia',6,1.35)+row('Tom',8,.4),`Tonight, both sleep ${h} hours. Mia usually sleeps 6, Tom usually 8.`)};
const plus=v=>v>0?'+'+v:v<0?'−'+-v:'0',nightStats=h=>stats(['Mia’s night',plus(h-6)],['Tom’s night',plus(h-8)]);
const EXAM=[[1.4,2.8,2.6,3.6,4,4,4.7,3.1,5,6,5.4,5.7,6.5,6],[4,2.1,3.4,3,2.1,4,4.5,3.8,5.4,6.2,6.4,6.9,7.3,6.1]],flat=v=>{const f=U.fit(v.map((y,i)=>[i,y])),m=U.mean(v);return v.map((y,i)=>y-f.a-f.b*i+m)};
const examPic=on=>{const p=chart({x:[.4,14.6],y:[0,8.4],h:236,xt:[1,4,7,10,14],yt:[0,4,8],xl:'Day',yl:'Mia’s rating'});return p.svg(EXAM.map((v,k)=>{const q=on?flat(v):v,c=[RED,BLUE][k];return`<path d="${q.map((y,i)=>`${i?'L':'M'}${p.X(i+1)} ${p.Y(y)}`).join('')}" fill="none" stroke="${c}" stroke-width="3.5"/>`+q.map((y,i)=>`<rect x="${p.X(i+1)-3.5}" y="${p.Y(y)-3.5}" width="7" height="7" fill="${c}" stroke="${INK}" stroke-width="1.5"/>`).join('')}).join(''),on?'Stress and tiredness without their trend. The ups and downs don’t match.':'Stress and tiredness on 14 days. Both rise.')};
const LAG=[2,6,3,4],MOOD=[7,6,3,5];
LessonKit.add({id:'updown',title:'Ups and downs within a person',scene:LessonKit.scene('nights'),custom:{
 samenight:{ok:(K,s)=>!!K.st(s).g,
  html(K,s){const c=K.st(s);c.h??=4;return(c.g?'':'<p class="tag">Find a night that is long for Mia, but short for Tom.</p>')+`<div id="mv">${nightPic(c.h)}</div><div id="st">${nightStats(c.h)}</div>`+(c.g?K.fb(1,'The same 7 hours','For Mia, it’s one hour more than usual. For Tom, it’s one hour less. If you put the 7 hours into the model as they are, it can’t see this difference.'):slide('nt','Both sleep tonight',4,10,1,c.h,c.h+' h')+'<p class="note">Blue square: what is usual for this person. Yellow: tonight.</p>')},
  mount(K,root,s){const c=K.st(s),set=()=>{K.S.c.night=c.h;K.paint()};set();live(K,root,c,[['nt','h']],()=>{root.querySelector('#mv').innerHTML=nightPic(c.h);root.querySelector('#st').innerHTML=nightStats(c.h);set()},()=>{if(c.h===7){c.g=1;K.redraw('[data-a=next]')}},v=>v+' h')}},
 detrend:{ok:(K,s)=>!!K.st(s).g,
  html(K,s){const c=K.st(s),on=!!c.on;return chips([chip('data-t="0"','As measured',!on),chip('data-t="1"','Without the trend',on)],'sm')+examPic(on)+stats(['Stress and tiredness','r = '+p2(U.r(...(on?EXAM.map(flat):EXAM)))])+(c.g?K.fb(1,'It was only the time','The exam comes closer, so both go up. But on days with more stress than the trend says, Mia isn’t more tired than the trend says. If you put the <strong>day</strong> into the model, it takes the trend out for you.'):'<p class="tag">Does stress make Mia tired? Take out the trend and look again.</p><p class="note">Red: stress. Blue: tiredness.</p>')},
  click(K,d,s){if(!d.t)return false;const c=K.st(s);c.on=+d.t;if(c.on)c.g=1;return`[data-t="${d.t}"]`}}},STEPS:[
{k:'intro',pic:'nights',h:'Ups and downs within a person',t:'<p>Not everything grows. Mood, sleep and stress go up and down from day to day.</p><p>Then you often ask: what happens on days when something is higher <strong>than usual</strong>? You know this from “Within or between?”. With time, two new traps are waiting for you.</p>',go:'Start with a night'},
{k:'samenight',pic:'nights',h:'What is usual for you?',t:'<p>Mia usually sleeps 6 hours, Tom usually 8. Tonight, both sleep equally long.</p>'},
{k:'detrend',pic:'nights',h:'Trap 1: time itself',t:'<p>Mia has an exam in two weeks. Each day, she rates her stress and how tired she is.</p>'},
{k:'fill',pic:'nights',h:'Trap 2: what came first?',t:'<p>Stress and mood on the <strong>same</strong> day: did the stress ruin the mood, or the other way round? It helps to look at the stress of the day before.</p>',
 show:(v,n)=>tbl(['Day','Stress','Stress the day before','Mood'],LAG.map((x,i)=>[i+1,x,i===0?(v[2]?'–':'?'):i===3?3:v[i-1]??'?',MOOD[i]]),[[1,2],[2,2],[0,2]][n]),
 tasks:[{q:'What was the stress on the day before day 2?',o:['6','2','3'],a:'2',yes:'It’s the stress of day 1, moved down by one row.',no:'Look at the stress of day 1.'},{q:'And on the day before day 3?',o:['6','3','4'],a:'6',yes:'A stressful day 2, and then a bad mood on day 3.',no:'Look at the stress of day 2.'},{q:'And on the day before day 1?',o:['0','4','Nobody knows'],a:'Nobody knows',yes:'You didn’t ask yet. So each person loses their first day.',no:'The study began on day 1. Did you measure anything before it?'}],
 after:word('This is called a lag','A predictor from the day before comes first, so today’s mood can’t have caused it. That’s better than two answers from the same evening. But it’s still no proof: something else could be behind both. In Level 9, you’ll look at both directions at once.')},
{k:'math',pic:'nights',h:'All in one model',t:'<p>What is usual, what is different today, and what changes with time: each part gets its own slope.</p>',long:1,
 f:`y<sub>ti</sub> = ${sy('a','β<sub>0i</sub>')} + ${sy('w','β<sub>W</sub>')} ${sy('d','(x<sub>ti</sub> − x̄<sub>i</sub>)')}<br>+ ${sy('b','β<sub>B</sub>')} ${sy('m','x̄<sub>i</sub>')} + ${sy('t','β<sub>T</sub>')} t + e<sub>ti</sub>`,
 y:{a:['β<sub>0i</sub> is the starting level of person i','Everyone has their own, as always in a multilevel model.'],w:['β<sub>W</sub> is the within slope','What happens after a night that is one hour longer than usual.'],d:['Today’s distance from the usual','+1 for Mia, and −1 for Tom.'],b:['β<sub>B</sub> is the between slope','How people who usually sleep longer differ from people who usually sleep less.'],m:['x̄<sub>i</sub> is what is usual for person i','6 hours for Mia, 8 for Tom.'],t:['β<sub>T</sub> is the trend','How much y changes each day, for whatever reason.']},
 et:'Mood after 7 hours of sleep, on day 3',ex:['Let β<sub>0i</sub> = 5, β<sub>W</sub> = 0.5, β<sub>B</sub> = 0.1 and β<sub>T</sub> = −0.1.','Mia: 5 + 0.5 · 1 + 0.1 · 6 − 0.1 · 3 = 5.8','Tom: 5 + 0.5 · (−1) + 0.1 · 8 − 0.1 · 3 = 5.0','The same 7 hours, but a better mood for Mia.'],
 hood:['Why are neighbors so similar?','Your mood today is more like your mood of yesterday than like your mood two weeks ago. A model with only a random intercept thinks that all days of a person are equally similar. If that’s wrong, it is a bit too sure of its results. You can tell the model that similarity fades: neighbors correlate with ρ, days two apart with ρ², and so on. With ρ = .5, that’s .50, .25, .13. This is called an autoregressive structure, or AR(1). In Level 10, it becomes the main topic.']},
{k:'ask',id:'q1',name:'See through a trend',pic:'nights',h:'Over a year, a child’s shoe size and vocabulary both go up. They correlate at .90. What is the best explanation?',o:[
 ['Larger feet help with learning words',0,'Funny idea! But is there something that makes both go up?'],
 ['Both simply grow with time',1,'If you put the age into the model, little will be left of the .90.'],
 ['Learning words makes feet grow',0,'Both go up. That doesn’t mean that one of them causes the other.']],
 v:{pic:'nights',h:'You only care about stress and sleep. Why should you still put the day into the model?',o:[
 ['To get more rows',0,'The number of rows stays the same.'],
 ['Because the program needs it',0,'The model works without it. But the result may fool you.'],
 ['Because a trend in both could look like an effect',1,'With the day in the model, only the ups and downs around the trend are left.']]}},
{k:'ask',id:'q2',name:'Get the order right',pic:'nights',h:'You want to know if stress during the day makes people sleep worse. Which sleep do you need?',o:[
 ['The night after that day',1,'The cause has to come before the effect.'],
 ['The night before that day',0,'This night was over before the stress began.'],
 ['The average of all nights',0,'Then you can’t tell what happened after a stressful day.']],
 v:{pic:'nights',h:'30 people answer on 10 days. You use the stress of the day before as a predictor. How many rows can you use?',o:[
 ['300',0,'On the first day, nobody has a day before.'],
 ['270',1,'Each person loses their first day: 30 · 9 = 270.'],
 ['299',0,'It’s not only the very first row. <strong>Each</strong> person has a first day.']]}},
{k:'ask',id:'q3',name:'Read “than usual”',pic:'nights',h:'Mood and sleep: β<sub>W</sub> = 0.50 (p < .001), β<sub>B</sub> = 0.02 (p = .80). What do you conclude?',o:[
 ['People who sleep longer in general are happier',0,'That’s the between slope, and it’s close to 0.'],
 ['Sleep doesn’t matter for mood',0,'It does: look at the within slope.'],
 ['After a night that is longer than usual, people are in a better mood',1,'But people who always sleep long aren’t clearly happier than others.']],
 v:{pic:'nights',h:'Ben slept 7 hours. Was this a good night for him?',o:[
 ['Yes, 7 hours are healthy',0,'Maybe in general. But for Ben, it depends on something else.'],
 ['You need to know how long he usually sleeps',1,'If it’s 5, this was a long night. If it’s 9, it was a short one.'],
 ['No, everyone needs 8 hours',0,'People differ in how much sleep they need.']]}},
{k:'ask',id:'q4',name:'Remember the neighbors',pic:'nights',h:'Mood today and mood tomorrow correlate at .60. Mood today and in 10 days, only at .10. What does this tell you?',o:[
 ['Days close to each other are more alike',1,'Similarity fades with time. The model should know about it.'],
 ['The question about mood is unreliable',0,'Then neighboring days wouldn’t be so similar either.'],
 ['There must be a mistake in the data',0,'It’s what you should expect: moods last for a while and then pass.']],
 v:{pic:'nights',h:'Neighboring days are very alike, but the model doesn’t know it. What can happen?',o:[
 ['The effects get larger',0,'It’s mostly about how sure you are, not about the size.'],
 ['The model loses rows',0,'All rows stay.'],
 ['The model can be too sure of its results',1,'It counts very similar days as if each of them told you something new.']]}}
],end:{h:'You can read ups and downs',t:'<p>For things that go up and down, compare each day with what is <strong>usual for this person</strong>. Put time into the model, so that a trend can’t fool you. If you want to know what came first, use the value from the day before.</p>',
 paper:['On days following higher-than-usual stress, participants reported lower mood (b = −0.25, p < .001), controlling for day of study and mean stress.','It’s all in one sentence: the day before (“following”), the within effect (“than usual”), the trend (“day of study”) and the between part (“mean stress”).']}});

// ---------- Seeds in pots in soils ----------
const PV=[.36,.55,.60,.40,.65,.44],PS=[0,1,1,0,1,0],DEV=[-.06,-.02,.02,.06],SEEDS=PV.flatMap((v,j)=>DEV.map((d,i)=>[v+DEV[(i+j)%4],PS[j],2,j*4+i])),CS=['#b98a4e','#4d642c'];
const seedPic=(d,done)=>{const p=chart({x:[-.6,20.8],y:[0,16.5],h:240,xt:[0,5,10,15,20],yt:[0,5,10,15],xl:'Day',yl:'Height in cm'}),h=(q,t)=>q[2]+q[0]*t+(t?(rnd(q[3]*30+t)-.5)*.8:(rnd(q[3])-.5)*.5);return p.svg(SEEDS.map(q=>{const T=[0,5,10,15,20].filter(t=>t<=d);return`<path d="${T.map((t,i)=>`${i?'L':'M'}${p.X(t)} ${p.Y(h(q,t))}`).join('')}" fill="none" stroke="${CS[q[1]]}" stroke-width="2"/>`+T.map(t=>`<rect x="${p.X(t)-2.5}" y="${p.Y(h(q,t))-2.5}" width="5" height="5" fill="${CS[q[1]]}"/>`).join('')}).join('')+(done?[0,1].map(k=>grow(p,2,[.4,.6][k],0,20,INK,8)+grow(p,2,[.4,.6][k],0,20,CS[k],4)).join(''):''),`Heights of 24 plants in 6 pots up to day ${d}`)};
const PARTS=[6,3,1],PCOL=[BLUE,GREEN,'#a84a28'],barPic=()=>{const p=chart({x:[0,10],y:[0,2],h:92,bare:1});let a=0;return p.svg(PARTS.map((v,i)=>{const x=p.X(a),w=p.X(a+v)-x;a+=v;return`<rect x="${x}" y="12" width="${w}" height="40" fill="${PCOL[i]}" stroke="${INK}" stroke-width="2.5"/><text x="${x+w/2}" y="38" text-anchor="middle" style="fill:#fffaf0;font-size:22px">${v}</text><text x="${x+w/2}" y="76" text-anchor="middle">${['Time','Plants','Pots'][i]}</text>`}).join(''),'The variance is 6 for time, 3 for plants and 1 for pots')};
LessonKit.add({id:'threelevels',title:'Seeds in pots in soils',scene:LessonKit.scene('potrows'),custom:{
 seedstudy:{ok:(K,s)=>(K.st(s).p||0)>2,
  html(K,s){const c=K.st(s),p=c.p||0,d=c.d||0;
   return(p<1?`<p class="tag">You have 6 pots. Which 3 get the rich soil?</p>${chips(['The nicest pots','Draw lots','The pots at the window'].map((t,i)=>chip(`data-z="s${i}"`,t)))}`:seedPic(d*5,p>2)+(p<2?chips([chip('data-z="w"','Wait 5 days')]):p<3?`<p class="tag">You want to compare the two soils. How many cases do you have for that?</p>${chips(['120 heights','24 plants','6 pots'].map((t,i)=>chip(`data-z="c${i}"`,t)),'sm')}`:stats(['Rich soil','0.6 cm a day'],['Normal soil','0.4 cm a day'])))+(c.say?K.fb(...c.say):'')+(p===1||p===2?'<p class="note">Dark green: rich soil. Light brown: normal soil.</p>':'')},
  mount(K,root,s){const c=K.st(s);K.S.c.seeds=[c.p||0,c.d||0];K.paint()},
  click(K,d,s){if(!d.z)return false;const c=K.st(s),z=d.z;
   if(z[0]==='s'){if(z==='s1'){c.p=1;c.d=0;c.say=[1,'Fair for both soils','Now only luck decides, so the two groups should be similar. You plant 4 seeds in each pot. Wait and measure!'];return'[data-z=w]'}c.say=[0,'Not fair',z==='s0'?'If these plants grow better, was it the soil or the nice pot?':'The rich soil would also get more light. Then you couldn’t tell which of the two helped.'];return`[data-z="${z}"]`}
   if(z==='w'){c.d=(c.d||0)+1;c.say=null;if(c.d>3){c.p=2;return'[data-z=c0]'}return'[data-z=w]'}
   if(z==='c2'){c.p=3;c.say=[1,'6 pots, 6 cases','The soil belongs to the pot. Plants in rich soil grow 0.2 cm a day faster (SE = 0.04, p = .006). If you counted the 24 plants, you would get a p-value that is about 100,000 times smaller. It would be far too good to be true!'];return 0}
   c.say=[0,'That’s too many',z==='c0'?'120 is the number of rows in your long table. But most of these rows share a plant and a pot.':'All 4 plants in a pot share the same soil. So they can’t count as 4 separate tests of it.'];return`[data-z="${z}"]`}}},STEPS:[
{k:'intro',pic:'potrows',h:'Seeds in pots in soils',t:'<p>Now everything comes together. You measure plants over time. The plants stand in pots. And each pot has one kind of soil.</p><p>So there are <strong>three levels</strong>: days inside plants, and plants inside pots. It’s the same with days of students in classes, or visits of patients in hospitals.</p>',go:'Run a study'},
{k:'seedstudy',pic:'potrows',h:'Your seed study',t:'<p>Does rich soil make plants grow faster?</p>'},
{k:'sort',pic:'potrows',h:'Three places to live',t:'<p>Which level does it belong to?</p>',bins:['Day','Plant','Pot'],hint:['It can change from day to day.','It’s the same on all days, but differs between the plants of a pot.','It’s the same for all plants in the pot.'],
 cards:[['How much water the plant got today',0,'It changes from day to day.'],['The kind of soil',2,'All plants in a pot share it.'],['The size of the seed',1,'Each plant grew from one seed. It doesn’t change any more.'],['How big the pot is',2,'It’s the same for all plants in it.']],
 after:word('With people','A daily diary with students from 40 schools has the same three levels: how the day was (day), how old someone is (student), and how large the school is (school).')},
{k:'fill',pic:'potrows',h:'Where do the differences come from?',t:'<p>The model cuts the variance into three parts now.</p>',
 show:(v,n)=>barPic()+tbl(['Level','Variance','Share'],[['Time',6,v[0]?'60%':'?'],['Plants',3,v[0]?'30%':'?'],['Pots',1,v[1]?'10%':'?']],[[0,2],[2,2],null][n]),
 tasks:[{q:'All parts add up to 10. How large is the share of time?',o:['6%','60%','40%'],a:'60%',yes:'6 / 10. Most differences lie inside a plant, because it changes over time.',no:'Divide the part by the total: 6 / 10.'},{q:'And the share of the pots?',o:['10%','1%','30%'],a:'10%',yes:'1 / 10. The pots don’t differ much.',no:'1 out of 10 is …'},{q:'How similar are two heights of the <strong>same plant</strong>? They share the plant and the pot: (3 + 1) / 10',o:['.30','.10','.40'],a:'.40',yes:'Two plants in the same pot only share the pot: 1 / 10 = .10.',no:'Add what they share, and divide by the total: 4 / 10.'}]},
{k:'math',pic:'potrows',h:'One more letter',t:'<p>Each level gets its own piece in the formula. That’s all!</p>',long:1,
 f:`y<sub>tij</sub> = ${sy('g','γ<sub>0</sub>')} + ${sy('h','γ<sub>1</sub>')} t + ${sy('s','γ<sub>2</sub>')} soil<sub>j</sub> · t<br>+ ${sy('v','v<sub>j</sub>')} + ${sy('u','u<sub>ij</sub>')} + ${sy('e','e<sub>tij</sub>')}`,
 y:{g:['γ<sub>0</sub> is the average start','2 cm on day 0.'],h:['γ<sub>1</sub> is the speed in normal soil','0.4 cm a day.'],s:['γ<sub>2</sub> is what rich soil adds to the speed','0.2 cm a day. It’s time × soil, as in the last lessons.'],v:['v<sub>j</sub> is what is special about pot j','All plants in this pot share it.'],u:['u<sub>ij</sub> is what is special about plant i in pot j','All heights of this plant share it.'],e:['e<sub>tij</sub> is the luck of one day','It belongs to a single height.']},
 et:'A plant in rich soil on day 10',ex:['The average plant: 2 + 0.4 · 10 + 0.2 · 1 · 10 = 8 cm','Its pot is a bit better than others, v<sub>j</sub> = 0.5: 8.5 cm','The plant itself is a bit weak, u<sub>ij</sub> = −1: 7.5 cm','On this day, it was measured a bit too tall, e<sub>tij</sub> = 0.2: 7.7 cm'],
 hood:['Why not let everything vary?','Pots could also differ in their speed, and so could plants. But each random piece costs a lot. With a start and a speed on one level, you need 3 numbers: two variances and how they go together. With 3 random pieces, you need 6, and with 5 you need 15. And that’s on <strong>each</strong> level! With 6 pots, you can’t estimate this. So keep the random pieces that your question needs. If the program says that a variance is 0 or a correlation is exactly 1 or −1, it’s telling you that the model asks for too much.']},
{k:'ask',id:'q1',name:'Find three levels',pic:'classroom',h:'Students from 30 classes rate their mood every day for two weeks. What is on Level 1, the inside?',o:[
 ['The classes',0,'They are at the top: they contain students.'],
 ['The days',1,'Days are inside students, and students are inside classes.'],
 ['The students',0,'They are in the middle. What is inside a student?']],
 v:{pic:'people',h:'Patients visit a hospital every month. The study has 20 hospitals. What is Level 3, the top?',o:[
 ['The visits',0,'They are on the inside. Each patient has several of them.'],
 ['The patients',0,'They are in the middle: they have visits, and they belong to something.'],
 ['The hospitals',1,'Visits are inside patients, and patients are inside hospitals.']]}},
{k:'ask',id:'q2',name:'Count the right cases',pic:'potrows',h:'You test two soils in 8 pots. Each pot has 10 plants, and you measure them 5 times. How many cases do you have for the soil?',o:[
 ['8',1,'The soil belongs to the pot, so the pots count.'],
 ['80',0,'That’s the number of plants. But the plants in a pot share the soil.'],
 ['400',0,'That’s the number of rows. They help you to measure each plant well, but not to compare soils.']],
 v:{pic:'potrows',h:'You have the money for more work. What helps you most to compare the two soils?',o:[
 ['Measuring each plant more often',0,'Then you know each plant better. But the number of pots stays the same.'],
 ['More plants in each pot',0,'They share the soil and the pot.'],
 ['More pots',1,'Each new pot is a new test of its soil.']]}},
{k:'ask',id:'q3',name:'Read three parts',pic:'classroom',h:'Variance of mood: days 4, students 5, classes 1. How large is the share of the classes?',o:[
 ['1%',0,'The total is 10, not 100.'],
 ['50%',0,'That’s the share of the students.'],
 ['10%',1,'1 / (4 + 5 + 1) = .10.']],
 v:{pic:'classroom',h:'Variance of mood: days 4, students 5, classes 1. How similar are two days of the <strong>same student</strong>?',o:[
 ['.50',0,'They share the student, but also something else.'],
 ['.60',1,'They share the student and the class: (5 + 1) / 10.'],
 ['.40',0,'The 4 is what they don’t share: each day is different.']]}},
{k:'ask',id:'q4',name:'Know when to simplify',pic:'tools',h:'Your three-level model has many random pieces. The program says: “variance of the pot slopes = 0”. What do you do?',o:[
 ['Leave the pot slopes out and say so',1,'The data show no differences there, so the model gets simpler and more stable.'],
 ['Add more random pieces',0,'The model already asks for too much.'],
 ['Throw the pots out completely',0,'The pots can still differ in their starts. And the soil belongs to them.']],
 v:{pic:'potrows',h:'You ignore the pots and only tell the model about plants and days. What happens to the p-value of the soil?',o:[
 ['It gets too large',0,'The model thinks that it has more cases than it really has.'],
 ['It gets too small',1,'The model counts plants as if each of them had its own soil. So it’s too sure.'],
 ['Nothing',0,'The soil belongs to the pots. If they are missing, the model counts the wrong thing.']]}}
],end:{h:'You ran a three-level study',t:'<p>Days are inside plants, and plants are inside pots. Each level gets its own part of the variance and its own predictors. For a question about the soil, the number of <strong>pots</strong> counts. Keep the random pieces that you need, and leave out the rest.</p>',
 paper:['We fitted a three-level growth model with measurements nested in plants and plants nested in pots. Growth was faster in rich soil (time × soil: b = 0.20, SE = 0.04, p = .006).','Now you can read this whole sentence: three levels, a growth line for every plant, and soil as a pot-level reason for the speed.']}});
})();
