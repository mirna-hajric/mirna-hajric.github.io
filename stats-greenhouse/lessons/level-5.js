// Level 5: Multilevel models
(()=>{
const U=LessonKit.ui,{fr,sy,one,num,lim,chips,chip,stats,slide,tbl,chart,under,line,fit,dots,live,word}=U;
const BLUE='#4d7f9e',GOLD='#f0b45a',RED='#d0562f',GREEN='#6f8a3a',BROWN='#8f5c37',PALE='#d3b88e',INK='#1d1210',p2=v=>num(v,2,false),sum=a=>a.reduce((s,v)=>s+v,0);
const normal=U.normal;

// ---------- Why clusters matter ----------
const FIVE=[[1,2],[2,4],[3,5],[4,4],[5,5]],COPY={1:['0.28','.124'],2:['0.17','.009'],4:['0.12','< .001'],8:['0.08','< .001']};
// one study with 10 beds of 10 plants; 5 beds get a plant food that does nothing. Half of the test below counts plants, the other half beds.
const study=()=>{const y=Array.from({length:10},()=>{const u=normal()*Math.SQRT2;return Array.from({length:10},()=>u+normal()*Math.sqrt(8))}),m=y.map(U.mean),v=a=>{const q=U.mean(a);return sum(a.map(x=>(x-q)**2))/(a.length-1)},A=y.slice(0,5).flat(),B=y.slice(5).flat(),a=m.slice(0,5),b=m.slice(5),d=U.mean(a)-U.mean(b);return{m:m.map(x=>Math.round(x*100)/100),p:Math.abs(d)/Math.sqrt((v(A)+v(B))/50)>1.984?1:0,b:Math.abs(d)/Math.sqrt((v(a)+v(b))/5)>2.306?1:0}};
LessonKit.add({id:'clusters',title:'Why clusters matter',scene:LessonKit.scene('copies'),custom:{
 copy:{ok:(K,s)=>(K.st(s).k||1)>7,
  html(K,s){const c=K.st(s),k=c.k||1,p=chart({x:[0,6],y:[0,6.6],h:220,xt:[1,2,3,4,5],yt:[1,2,3,4,5,6],xl:'Hours of light',yl:'Leaves'});return p.svg(line(p,2.2,.6)+Array.from({length:k},(_,i)=>k-1-i).map(i=>FIVE.map(([x,y])=>U.dot(p.X(x)+i*3.2,p.Y(y)-i*3.2,i?'#9db35a':GREEN)).join('')).join(''),`${5*k} plants: each of the five plants appears ${k===1?'once':k+' times'}`)+(k<8?chips([chip('data-k="1"','Copy all plants')]):'')+stats(['Plants',5*k],['Slope','0.60'],['SE',COPY[k][0]],['p',COPY[k][1]])
   +(k>7?K.fb(1,'Very sure, for no reason','The slope is still 0.6, and you still know only five plants. But the model believes that you have 40, so it’s far too sure of itself.'):`<p class="tag">${k>1?'And once more.':'Copy your plants and watch SE and p.'}</p>`)},
  click(K,d,s){if(!d.k)return false;const c=K.st(s);c.k=(c.k||1)*2;return c.k>7?0:'[data-k]'}},
 falsebeds:{ok:(K,s)=>(K.st(s).n||0)>200,
  html(K,s){const c=K.st(s),n=c.n||0,p=chart({x:[.4,10.6],y:[-6,6],h:170,yl:'Bed average',yt:['0']});return(n?p.svg(`<path d="M${p.X(.4)} ${p.Y(0)}H${p.X(10.6)}M${p.X(5.5)} 10V${p.Y(-6)}" stroke="#6e4a34" stroke-width="2" stroke-dasharray="5 4"/>`+c.m.map((v,i)=>U.dot(p.X(i+1),p.Y(lim(v,-5.6,5.6)),i<5?GOLD:BLUE)).join('')+under(p,[[3,'Plant food'],[8,'Water']]),'The averages of five beds with plant food and five beds with water'):'')+chips([chip('data-n="1"',n?'1 more study':'Run a study'),...(n?[chip('data-n="100"','100 more studies')]:[])])
   +(n?stats(['Studies',n],['False alarms, counting plants',Math.round(100*c.p/n)+'%'],['False alarms, counting beds',Math.round(100*c.b/n)+'%']):'')+(n>200?K.fb(1,'100 plants, but only 10 beds','If you treat all plants as separate cases, you get about 25% false alarms in the long run, not 5%. A bed is lucky or unlucky as a whole. If you compare the 10 bed averages, it’s 5% again.'):`<p class="tag">${n?'Run at least 201 studies.':'The plant food does nothing. How often will you believe that it works?'}</p>`)},
  click(K,d,s){if(!d.n)return false;const c=K.st(s);for(let i=0;i<+d.n;i++){const r=study();c.m=r.m;c.p=(c.p||0)+r.p;c.b=(c.b||0)+r.b;c.n=(c.n||0)+1}return`[data-n="${d.n}"]`}}},STEPS:[
{k:'intro',pic:'copies',h:'Why clusters matter',t:'<p>Your plants grow in beds. Plants in the same bed share soil, water and sun, so they are alike. The same goes for students in a class, or for 50 answers from the same person.</p><p>All models so far believed that each case brings something new. What happens if that isn’t true?</p>',go:'Try something silly'},
{k:'copy',pic:'copies',h:'The copy machine',t:'<p>Here are your five plants from Level 2. With so few plants, you couldn’t be sure about the slope. So let’s just copy them!</p>'},
{k:'falsebeds',pic:'copies',h:'Lucky beds',t:'<p>Real plants aren’t exact copies, but the problem is the same. You have 10 beds with 10 plants each. 5 beds get plant food, 5 get only water.</p>'},
{k:'math',pic:'copies',h:'How many plants do you really have?',t:'<p>This number tells you how much information you lose. It’s called the <strong>design effect</strong>.</p>',
 f:`design effect = 1 + (${sy('m','m')} − 1) · ${sy('i','ICC')}`,long:1,
 y:{m:['m is the number of plants in each bed','The larger the beds, the more you lose.'],i:['ICC shows how alike plants in a bed are','0 means: not more alike than any two plants. 1 means: exact copies. The next lesson is all about it.']},
 et:'10 beds with 10 plants each, ICC = .2',ex:['1 + (10 − 1) · .2 = 1 + 1.8 = 2.8','100 plants / 2.8 = 36. Your 100 plants tell you as much as about 36 separate ones.','The true standard error is √2.8 = 1.67 times as large as the one you would get without thinking.','With ICC = 0, it’s 1: nothing is lost. With ICC = 1, it’s 10: then you really have only 10 cases, the beds.'],
 hood:['Does this hold for every question?','No. It holds for averages, and for things that are the same for a whole bed, like the plant food here. If plants in the same bed get different treatments, you can compare them inside each bed. Then the luck of the bed cancels out, and you can even be surer than without beds.']},
{k:'sort',pic:'copies',h:'Separate or clustered?',t:'<p>Do these cases each bring something new, or do some of them belong together?</p>',bins:['Separate','Clustered'],hint:['Nothing connects these people. Knowing one tells you nothing about the next.','Some of these cases share something. Knowing one tells you something about the others.'],
 cards:[['90 students from 3 school classes',1,'Students in a class share teachers, lessons and friends.'],['200 people picked at random from a whole country',0,'They have nothing special in common.'],['20 people who rate their mood 50 times each',1,'1,000 ratings, but from only 20 people. Ratings from the same person are alike.'],['60 couples, and both partners answer',1,'Partners share a home and a life.'],['150 strangers who each do an online test once',0,'One case each, and nothing connects them.']]},
{k:'ask',id:'q1',name:'Spot false certainty',pic:'people',h:'A study has 1,000 mood ratings from 20 people. Someone runs a normal regression with 1,000 cases. What goes wrong?',o:[
 ['The slope will be completely wrong',0,'The slope can be fine. The problem is how sure the model is about it.'],
 ['The standard error gets too small',1,'The model believes in 1,000 separate cases. So p-values get too small and false alarms get too common.'],
 ['Nothing, more data are always better',0,'More ratings from the same people repeat a lot of what you already know.']],
 v:{pic:'copies',h:'You ignore the beds in your data. What do you get more often than you should?',o:[
 ['False alarms',1,'The luck of a whole bed looks like an effect.'],
 ['Misses',0,'It’s the other way round: the model is too sure, so it sees too much.'],
 ['Missing values',0,'Ignoring the beds doesn’t remove any data.']]}},
{k:'ask',id:'q2',name:'Work out what is left',pic:'people',h:'There are 21 students in each class, and the ICC is .10. How large is the design effect?',o:[
 ['2.1',0,'You multiplied 21 by .10. Take 1 away from 21 first, and add 1 at the end.'],
 ['3',1,'1 + (21 − 1) · .10 = 1 + 2 = 3.'],
 ['1.1',0,'You left out the size of the class. It makes a big difference.']],
 v:{pic:'people',h:'The design effect is 3, and you have 300 students. How many separate students are they worth?',o:[
 ['900',0,'You multiplied. Clusters take information away, so divide.'],
 ['297',0,'You subtracted. Divide the number of students by the design effect.'],
 ['100',1,'300 / 3 = 100.']]}},
{k:'ask',id:'q3',name:'Plan a better study',pic:'copies',h:'You can afford 200 plants, and whole beds get the plant food. What is best?',o:[
 ['4 beds with 50 plants',0,'Then you have only 4 lucky or unlucky beds. That’s very little.'],
 ['40 beds with 5 plants',1,'More beds bring more new information than more plants in the same bed.'],
 ['It doesn’t matter, it’s 200 plants either way',0,'It matters a lot. The design effect grows with the size of the beds.']],
 v:{pic:'copies',h:'All plants in a bed are exact copies of each other. You add 100 more plants to the same beds. What do you gain?',o:[
 ['Nothing',1,'You already know what they look like. Only new beds would help.'],
 ['A much smaller standard error',0,'The normal formula would say so, but it’s wrong here.'],
 ['100 new cases',0,'They look like new cases, but they don’t tell you anything new.']]}},
{k:'ask',id:'q4',name:'Know the ways out',pic:'people',h:'You take the average of each bed and compare the 10 averages. What do you think of that?',o:[
 ['It’s wrong, you throw away 90 plants',0,'For a treatment of whole beds, it’s a fair test. You get 5% false alarms, as you should.'],
 ['It’s always the best way',0,'It’s fine here. But you can no longer ask what happens inside a bed.'],
 ['It works here, but you lose what happens inside the beds',1,'A multilevel model does both at once. That’s what this level is about.']],
 v:{pic:'people',h:'What does a multilevel model do with plants in beds?',o:[
 ['It knows which plants belong together, and counts both plants and beds',1,'So it can be as sure as it should be, and not surer.'],
 ['It deletes plants until all cases are separate',0,'It keeps all of them.'],
 ['It treats each bed as a study of its own',0,'It looks at all beds together. You will see this soon, in “Random intercepts”.']]}}
],end:{h:'You know why clusters matter',t:'<p>Cases that belong together are alike, so they tell you less than separate ones. If you ignore this, your standard errors are too small and you get false alarms. The <strong>design effect</strong> tells you how much you lose. More clusters help more than larger clusters.</p>',
 paper:['Because students were nested in classes (25 per class, ICC = .12), we used multilevel models.','“Nested” means that each student belongs to one class. The design effect would be 1 + 24 · .12 = 3.9, so ignoring the classes would have been a serious mistake.']}});

// ---------- How alike are cluster members? ----------
// 5 beds of 5 plants: bed averages and distances, scaled so that the shares come out exactly
const BZ=[-1.265,-.632,0,.632,1.265].map(v=>v*1.118*.8944),EZ=[[-1.4,-.5,.1,.6,1.2],[-1.1,-.8,.3,.2,1.4],[-1.3,-.4,-.2,.7,1.2],[-1.2,-.9,.4,.6,1.1],[-1.5,-.2,.1,.5,1.1]],ES=Math.sqrt(sum(EZ.flat().map(v=>v*v))/25),BS=Math.sqrt(sum(BZ.map(v=>v*v))/5);
const iccPic=r=>{const p=chart({x:[.4,5.6],y:[0,16],h:230,yt:[4,8,12],yl:'Leaves'});return p.svg(BZ.map((b,j)=>{const m=8+b/BS*Math.sqrt(10*r);return EZ[j].map((e,i)=>U.dot(p.X(j+1)+(i-2)*8,p.Y(m+e/ES*Math.sqrt(10*(1-r))),[BLUE,GREEN,GOLD,RED,BROWN][j])).join('')+`<path d="M${p.X(j+1)-26} ${p.Y(m)}h52" stroke="${INK}" stroke-width="3"/>`}).join('')+under(p,[1,2,3,4,5].map(i=>[i,'Bed '+i])),`Five beds with five plants each. ${Math.round(r*100)} percent of the differences lie between the beds.`)};
const iccStats=r=>stats(['Between beds (τ²)',one(10*r)],['Inside beds (σ²)',one(10*(1-r))],['ICC',num(r,2,r===1)]),MIX=[{q:'Mix the plants until all beds have the same average.',ok:v=>v===0,t:'ICC = 0',y:'All differences are inside the beds. Knowing the bed tells you nothing about a plant.'},{q:'Now sort them until all plants in a bed are the same.',ok:v=>v===1,t:'ICC = 1',y:'All differences are between the beds. If you know one plant, you know the whole bed.'},{q:'Real groups are somewhere in between. Set the ICC to .20.',ok:v=>v===.2,t:'ICC = .20',y:'2 of 10 parts lie between the beds. That’s typical for students in classes. It looks like very little, but you have seen what it can do.'}];
LessonKit.add({id:'icc',title:'How alike are cluster members?',scene:LessonKit.scene('beds'),custom:{
 mixbeds:{ok:(K,s)=>(K.st(s).n||0)>=MIX.length,
  html(K,s){const c=K.st(s),n=c.n||0;c.v??=.5;return(n<MIX.length?`<p class="tag">${MIX[n].q}</p>`:'')+`<div id="mv">${iccPic(c.v)}</div><div id="st">${iccStats(c.v)}</div>`+(n<MIX.length?slide('mx','Mixed or sorted?',0,1,.1,c.v,num(c.v,2,c.v===1)):'')+(n?K.fb(1,MIX[n-1].t,MIX[n-1].y):'')},
  mount(K,root,s){const c=K.st(s),set=()=>{K.S.c.icc=c.v;K.paint()};set();live(K,root,c,[['mx','v']],()=>{root.querySelector('#mv').innerHTML=iccPic(c.v);root.querySelector('#st').innerHTML=iccStats(c.v);set()},()=>{const n=c.n||0;if(MIX[n]?.ok(c.v)){c.n=n+1;K.redraw(c.n<MIX.length?'#mx':'[data-a=next]')}},v=>num(v,2,v===1))}}},STEPS:[
{k:'intro',pic:'beds',h:'How alike are cluster members?',t:'<p>Plants differ for two reasons. Some beds are better than others. And inside each bed, some plants do better than their neighbors.</p><p>So you can split all differences into two parts: <strong>between</strong> the beds and <strong>inside</strong> them. How large is each part?</p>',go:'Move some plants'},
{k:'mixbeds',pic:'beds',h:'Mix them, sort them',t:'<p>The black lines are the bed averages. In total, the plants always differ by the same amount.</p>'},
{k:'math',pic:'beds',h:'One number for being alike',t:'<p>The <strong>intraclass correlation</strong>, or ICC, is the share that lies between the beds.</p>',
 f:`ICC = ${fr(sy('t','τ²'),`${sy('t2','τ²')} + ${sy('s','σ²')}`)}`,
 y:{t:['τ² is the variance between beds','You say “tau squared”. How much the true bed averages differ from each other.'],t2:['τ² + σ² is everything','Both parts together are the total variance.'],s:['σ² is the variance inside beds','You say “sigma squared”. How much plants differ from the average of their own bed.']},
 et:'With τ² = 2 and σ² = 8',ex:['The total: 2 + 8 = 10','ICC = 2 / 10 = .20','So 20% of all differences lie between the beds, and 80% inside them.','There is a second way to read it: pick two plants from the same bed. Their leaves correlate with .20.','The model behind it has no predictors at all: leaves = overall average + bed + rest. It’s often the first model in a paper, and it’s called the <strong>null model</strong>.'],
 hood:['Can you just take the variance of the bed averages?','Not quite. Even if all beds were equally good, their averages would differ a bit by luck. With 10 plants in each bed, the averages vary by τ² + σ² / 10 = 2 + 0.8 = 2.8. So a part of what you see is only noise from inside the beds. The model takes this part away and gives you the 2.']},
{k:'fill',pic:'people',h:'People as clusters',t:'<p>30 people rate their stress every day for two weeks. Here, each <strong>person</strong> is a cluster, and the days are inside. Between people, the variance is 6. Inside people, it is 4.</p>',
 show:(v,n)=>tbl(['','Variance'],[['Between people','6'],['Inside people','4'],['Total',v[0]??'?'],['ICC',v[1]??'?']],[[2,1],[3,1],null][n]),
 tasks:[{q:'What is the total variance?',o:['24','10','2'],a:'10',yes:'6 + 4 = 10.',no:'Add the two parts: 6 and 4.'},{q:'What is the ICC?',o:['.40','.67','.60'],a:'.60',yes:'6 / 10 = .60.',no:'Divide the part between people by the total: 6 / 10.'},{q:'So how much of the stress changes from day to day?',o:['40%','60%','0%'],a:'40%',yes:'The other 60% are stable differences between people. So it’s worth asking about each day.',no:'The part inside people is 4 of 10.'}],
 after:word('Why this matters for daily studies','If the ICC were 1, each person would give the same answer every day. Then one single day would be enough. The lower the ICC, the more there is to learn from many days.')},
{k:'ask',id:'q1',name:'Work out an ICC',pic:'beds',h:'The variance is 3 between classes and 9 inside them. What is the ICC?',o:[
 ['.33',0,'You divided 3 by 9. Divide by the total: 3 + 9.'],
 ['.75',0,'That’s the share inside the classes. The ICC is the other one.'],
 ['.25',1,'3 / (3 + 9) = 3 / 12 = .25.']],
 v:{pic:'beds',h:'And if it is 6 between classes and 2 inside them?',o:[
 ['.75',1,'6 / 8 = .75. Students in the same class are very much alike.'],
 ['3',0,'You divided 6 by 2. An ICC can’t be larger than 1.'],
 ['.25',0,'That’s the share inside the classes.']]}},
{k:'ask',id:'q2',name:'Say what it means',pic:'people',h:'Daily mood has an ICC of .45. What does that mean?',o:[
 ['People are in a good mood on 45% of the days',0,'The ICC says nothing about how good the mood is. It splits up the differences.'],
 ['45% of the differences lie between people, 55% between the days of the same person',1,'So mood is partly a stable trait and partly changes from day to day.'],
 ['45% of the people were alike',0,'The ICC doesn’t count people. It is a share of the variance.']],
 v:{pic:'people',h:'With an ICC of .45, how strongly do two mood ratings of the same person correlate?',o:[
 ['.20',0,'You squared it. The ICC itself is already the correlation.'],
 ['You can’t tell',0,'You can. This is the second way to read the ICC.'],
 ['.45',1,'The ICC is the correlation of two members of the same cluster.']]}},
{k:'ask',id:'q3',name:'Don’t trust small numbers',pic:'beds',h:'The ICC is only .03, but each cluster has 100 people. Can you ignore the clusters?',o:[
 ['No, the design effect is still about 4',1,'1 + 99 · .03 = 3.97. In large clusters, even a tiny ICC matters a lot.'],
 ['Yes, .03 is almost 0',0,'Work out the design effect: 1 + (100 − 1) · .03.'],
 ['Yes, because 100 people are a lot',0,'That’s exactly the problem. The larger the clusters, the more a small ICC hurts.']],
 v:{pic:'beds',h:'The ICC is exactly 0. What does that tell you?',o:[
 ['All plants are the same',0,'They can differ a lot. But the beds don’t.'],
 ['The beds don’t matter for this outcome',1,'Plants in the same bed are not more alike than any other plants. A normal regression would be fine.'],
 ['All beds are different',0,'It’s the other way round: the true bed averages don’t differ at all.']]}},
{k:'ask',id:'q4',name:'Guess the ICC',pic:'people',h:'You measure the same adults every day. Which outcome has the highest ICC?',o:[
 ['Their hunger at noon',0,'That changes a lot from day to day.'],
 ['Their height',1,'It differs between people, but it hardly changes from day to day. So the ICC is close to 1.'],
 ['Their mood',0,'Mood is partly stable, but it also changes a lot.']],
 v:{pic:'people',h:'You put people into groups by tossing coins, and nobody ever meets. What ICC do you expect?',o:[
 ['About 1',0,'Then all people in a group would be the same.'],
 ['About .5',0,'Nothing makes people in the same group alike.'],
 ['About 0',1,'The groups are only names on a list. They share nothing.']]}}
],end:{h:'You can read an ICC',t:'<p>The <strong>ICC</strong> is the share of all differences that lies between clusters. It’s also the correlation of two members of the same cluster. 0 means that the clusters don’t matter, and 1 means that all members are the same.</p>',
 paper:['The intraclass correlation was .45, so 45% of the variance in mood was between persons.','The other 55% lie between the days of the same person. That’s the part that you can only see if you ask people many times.']}});

// ---------- Random intercepts ----------
const trust=n=>2/(2+8/n),pullPic=n=>{const p=chart({x:[.3,6.7],y:[6,16.5],h:240,yt:[8,10,12,14,16],yl:'Leaves'}),g=10+4*trust(n);return p.svg(`<path d="M${p.X(.3)} ${p.Y(10)}H${p.X(6.7)}" stroke="#6e4a34" stroke-width="2" stroke-dasharray="6 5"/>`+[7.4,8.6,9.7,10.3,10].map((v,i)=>`<path d="M${p.X(i<3?i+1:i+2)-16} ${p.Y(v)}h32" stroke="${PALE}" stroke-width="5"/>`).join('')+Array.from({length:n},(_,i)=>{const z=[.4,-1.2,1.1,-.3,-.9,.8,.2,1.6,-1.5,-.2][i%10],m=n===1?.4:n<10?U.mean([.4,-1.2,1.1,-.3,-.9,.8,.2,1.6,-1.5,-.2].slice(0,n)):0;return`<circle cx="${p.X(4)+((i*7)%9-4)*6}" cy="${p.Y(14+(z-m)*1.4)}" r="4" fill="${GOLD}" stroke="${INK}" stroke-width="1.5"/>`}).join('')+`<path d="M${p.X(4)-34} ${p.Y(14)}h68" stroke="#dc9a45" stroke-width="5"/><path d="M${p.X(4)-34} ${p.Y(g)}h68" stroke="#a84a28" stroke-width="6"/>`+under(p,[[4,'Orange bed']]),`The orange bed has ${n} plants with an average of 14 leaves. The model’s guess is ${one(g)}. The overall average is 10.`)};
const pullStats=n=>stats(['Average of its plants','14.0'],['The model’s guess',one(10+4*trust(n))]),PULLS=[{q:'Take plants away until only 1 is left in the orange bed.',ok:n=>n===1,t:'One plant isn’t much to go by',y:'Maybe it was just a lucky plant. So the model stays close to the overall average of 10. This pull is called <strong>shrinkage</strong>.'},{q:'Now add plants until the model’s guess is at least 13.5.',ok:n=>n>27,t:'Now it trusts the bed',y:'With many plants, luck evens out. If they still average 14, this bed really is good.'}];
// five beds, the last one with only two plants
const PLOT=[[[1,3.1],[2,2.6],[3,4.9],[4,3.7],[5,5.9]],[[1,5.4],[2,3.9],[3,6.2],[4,6],[5,8.1]],[[1,5.2],[2,6.9],[3,6],[4,8.3],[5,7.5]],[[1,7.6],[2,6.7],[3,9.2],[4,8.2],[5,10.1]],[[2,12.6],[4,11.2]]],PC=[BLUE,GREEN,BROWN,RED,'#c98632'];
const BEDS=PLOT.map(fit),SL=(()=>{let a=0,b=0;PLOT.forEach(v=>{const mx=U.mean(v.map(q=>q[0])),my=U.mean(v.map(q=>q[1]));v.forEach(([x,y])=>{a+=(x-mx)*(y-my);b+=(x-mx)**2})});return a/b})(),START=PLOT.map(v=>U.mean(v.map(q=>q[1]))-SL*U.mean(v.map(q=>q[0]))),WT=PLOT.map(v=>2.5/(2.5+2.5/v.length)),MID=sum(START.map((a,i)=>a*WT[i]))/sum(WT);
const VIEWS=[['One line for all','It ignores the beds. The line fits none of them well, and the standard errors are wrong.'],['Each bed alone','Look at the orange bed: two plants, and its line falls. That’s only luck. Each bed knows nothing about the others.'],['Random intercepts','All beds share one slope, but each one has its own start. The dotted line shows where the orange bed would be on its own. The model pulls it a bit toward the others.']];
const viewPic=k=>{const p=chart({x:[.5,5.5],y:[1,14],h:240,xt:[1,2,3,4,5],yt:[2,4,6,8,10,12],xl:'Hours of light',yl:'Leaves'}),f=fit(PLOT.flat());return p.svg((k===0?line(p,f.a,f.b,INK):k===1?BEDS.map((b,j)=>line(p,b.a,b.b,PC[j])).join(''):START.map((a,j)=>line(p,MID+WT[j]*(a-MID),SL,PC[j])).join('')+line(p,START[4],SL,PC[4],'3 6'))+PLOT.map((v,j)=>dots(p,v,PC[j])).join(''),VIEWS[k].join(': '))};
LessonKit.add({id:'ranint',title:'Random intercepts',scene:LessonKit.scene('balloons'),custom:{
 viewbeds:{ok:(K,s)=>(K.st(s).f||[]).length>2,
  html(K,s){const c=K.st(s),k=c.at??0,f=c.f||[0];return chips(VIEWS.map(([t],i)=>chip(`data-v="${i}"`,t,i===k)),'sm')+viewPic(k)+word(VIEWS[k][0],VIEWS[k][1])+(f.length>2?'':'<p class="tag">Look at all three.</p>')},
  click(K,d,s){if(!d.v)return false;const c=K.st(s);c.at=+d.v;c.f=[...new Set([...(c.f||[0]),c.at])];return`[data-v="${d.v}"]`}},
 shrinkbed:{ok:(K,s)=>(K.st(s).n||0)>=PULLS.length,
  html(K,s){const c=K.st(s),n=c.n||0;c.v??=10;return(n<PULLS.length?`<p class="tag">${PULLS[n].q}</p>`:'')+`<div id="mv">${pullPic(c.v)}</div><div id="st">${pullStats(c.v)}</div>`+(n<PULLS.length?slide('pl','Plants in the orange bed',1,40,1,c.v,c.v):'')+(n?K.fb(1,PULLS[n-1].t,PULLS[n-1].y):'<p class="note">Orange line: the average of its plants. Red line: the model’s guess. Dashed line: all beds.</p>')},
  mount(K,root,s){const c=K.st(s);live(K,root,c,[['pl','v']],()=>{root.querySelector('#mv').innerHTML=pullPic(c.v);root.querySelector('#st').innerHTML=pullStats(c.v)},()=>{const n=c.n||0;if(PULLS[n]?.ok(c.v)){c.n=n+1;K.redraw(c.n<PULLS.length?'#pl':'[data-a=next]')}},v=>v)}}},STEPS:[
{k:'intro',pic:'balloons',h:'Random intercepts',t:'<p>Some beds are better than others. How do you tell this to a model?</p><p>You could ignore it. You could give each bed its own model. Or you could let each bed have its own starting level, and let all beds learn from each other. The third way is called <strong>random intercepts</strong>. Think of balloons: each bed floats at its own height, and all of them float around the same line.</p>',go:'Compare the three'},
{k:'viewbeds',pic:'balloons',h:'Three ways to see five beds',t:'<p>Each color is a bed. The orange bed has only two plants.</p>'},
{k:'shrinkbed',pic:'balloons',h:'The pull to the middle',t:'<p>The plants in the orange bed have 14 leaves on average. All beds together have 10. How good is the orange bed really?</p>'},
{k:'math',pic:'balloons',h:'The model',t:'<p>Two small letters tell you who is who: i is the plant, and j is its bed.</p>',
 f:`y<sub>ij</sub> = ${sy('g','γ<sub>00</sub>')} + ${sy('u','u<sub>j</sub>')} + ${sy('e','e<sub>ij</sub>')}`,
 y:{g:['γ<sub>00</sub> is the overall average','You say “gamma zero zero”. Here: 10 leaves.'],u:['u<sub>j</sub> is how much bed j differs','Plus for good beds, minus for bad ones. It’s the same for all plants in the bed. Its variance is τ².'],e:['e<sub>ij</sub> is what is left for the single plant','How much a plant differs from its own bed. Its variance is σ².']},
 et:'How strong is the pull? With τ² = 2 and σ² = 8',ex:['How far to trust a bed: τ² / (τ² + σ² / n), with n plants in it.','10 plants: 2 / (2 + 8 / 10) = 2 / 2.8 = .71','The bed is 4 leaves above the average. The model believes .71 of that: 10 + .71 · 4 = 12.9.','2 plants: 2 / (2 + 8 / 2) = 2 / 6 = .33. So 10 + .33 · 4 = 11.3.','Few plants, little trust. The beds borrow strength from each other.'],
 hood:['Why are they called random?','It doesn’t mean chaos. It means that your beds are a sample from many possible beds, as if you had picked them at random. The model doesn’t look for one number for each bed. It only asks how much beds differ in general, and that’s one single number: τ². So 5 or 500 beds cost the same. The numbers that are the same for all beds, like γ<sub>00</sub>, are called fixed effects.']},
{k:'ask',id:'q1',name:'Predict the pull',pic:'balloons',h:'Two classes have the same high average. Class A has 4 students, class B has 40. Which one is pulled more toward the middle?',o:[
 ['Class A',1,'4 students can be good by luck. So the model trusts their average less.'],
 ['Class B',0,'40 students are strong evidence that this class is really good.'],
 ['Both are pulled equally',0,'The pull depends on how much you know about a class.']],
 v:{pic:'balloons',h:'Why does the model pull small clusters toward the middle at all?',o:[
 ['To make all clusters equal',0,'They stay different. Only the part that is probably luck gets smaller.'],
 ['Because extreme averages in small clusters are often luck',1,'So the pulled guesses are closer to the truth, on average.'],
 ['Because small clusters are less important',0,'They count, too. But you know less about them.']]}},
{k:'ask',id:'q2',name:'Read the letters',pic:'balloons',h:'For one bed, u<sub>j</sub> = −2. What does that mean?',o:[
 ['Each plant in it has 2 leaves',0,'u<sub>j</sub> is a difference from the overall average, not a number of leaves.'],
 ['There is a mistake, because it is negative',0,'Beds below the average have a negative u<sub>j</sub>.'],
 ['The bed lies 2 leaves below the overall average',1,'This holds for all plants in the bed. Each plant can still differ by its own e<sub>ij</sub>.']],
 v:{pic:'balloons',h:'The overall average is 10. A plant grows in a bed with u<sub>j</sub> = 3, and its own e<sub>ij</sub> is −1. How many leaves does it have?',o:[
 ['14',0,'The −1 makes it smaller: 10 + 3 − 1.'],
 ['12',1,'10 + 3 − 1 = 12. A weak plant in a good bed.'],
 ['13',0,'That’s the average of its bed. The plant itself lies 1 below it.']]}},
{k:'ask',id:'q3',name:'Choose your tool',pic:'people',h:'You have students from 40 classes. The classes themselves don’t interest you. What do you use for them?',o:[
 ['39 dummies',0,'That’s possible, but it costs 39 numbers, and you can no longer study anything that belongs to a whole class.'],
 ['Random intercepts',1,'One number, τ², describes how much the classes differ. And you can say something about other classes, too.'],
 ['Nothing, just leave the classes out',0,'Then your standard errors are too small, as you saw in the first lesson.']],
 v:{pic:'people',h:'You have only 3 classes. Are random intercepts a good idea?',o:[
 ['Yes, they always work',0,'The model has to learn from 3 classes how much classes differ in general. That’s hardly possible.'],
 ['Better use two dummies',1,'With so few clusters, τ² is nearly impossible to estimate. Dummies are the safer way.'],
 ['Better leave out the classes',0,'They still matter. Dummies can take care of them.']]}},
{k:'ask',id:'q4',name:'Know what it changes',pic:'balloons',h:'What do random intercepts do for the rest of your model?',o:[
 ['They make all effects larger',0,'The effects may hardly change. The main thing is how sure you are about them.'],
 ['They turn correlations into causes',0,'No model can do that by itself. That was the lesson of Level 4.'],
 ['They keep the standard errors honest',1,'The model knows which plants belong together, so it doesn’t count them as separate cases.']],
 v:{pic:'balloons',h:'What does the word “random” mean in “random intercepts”?',o:[
 ['The clusters are seen as a sample from many possible ones',1,'So you learn something about beds in general, not only about your own.'],
 ['The numbers are made up by the computer',0,'They are estimated from your data.'],
 ['The plants were put into the beds by chance',0,'That would be random assignment. Here, the word means something else.']]}}
],end:{h:'You can give beds a start',t:'<p>With <strong>random intercepts</strong>, each cluster has its own starting level. The model only asks how much clusters differ in general. Clusters with few members are pulled toward the middle, because extreme averages are often luck. This is called <strong>shrinkage</strong>.</p>',
 paper:['We fit a linear mixed model with random intercepts for beds (SD = 1.41).','“Mixed model” is another name for a multilevel model: it mixes fixed and random effects. An SD of 1.41 is the root of τ² = 2. So most beds lie within about 3 leaves of the average.']}});

// ---------- Predictors on two levels ----------
const parts=o=>[o.includes('s')?1:4,o.includes('l')?3.5:6],partPic=o=>{const p=chart({x:[0,7],y:[0,3],h:140,xt:[0,2,4,6],xl:'Variance that is left over'}),[b,w]=parts(o);return p.svg([[2.3,4,b,'#a84a28','Between beds'],[1,6,w,GREEN,'Inside beds']].map(([y,full,v,c,t])=>`<rect x="${p.X(0)}" y="${p.Y(y)-6}" width="${p.X(full)-p.X(0)}" height="20" fill="none" stroke="${INK}" stroke-width="2" stroke-dasharray="4 4"/><rect x="${p.X(0)}" y="${p.Y(y)-6}" width="${p.X(v)-p.X(0)}" height="20" fill="${c}" stroke="${INK}" stroke-width="2"/><text x="${p.X(0)+4}" y="${p.Y(y)-11}">${t}: ${one(v)}</text>`).join(''),`Between beds, ${one(b)} is left. Inside beds, ${one(w)} is left.`)};
LessonKit.add({id:'twolevels',title:'Predictors on two levels',scene:LessonKit.scene('soil'),custom:{
 explainparts:{ok:(K,s)=>!!K.st(s).g,
  html(K,s){const c=K.st(s),o=c.o||'',[b,w]=parts(o);return chips([chip('data-p="l"','Light of each plant',o.includes('l')),chip('data-p="s"','Soil of each bed',o.includes('s'))])+partPic(o)+stats(['Explained between',Math.round((4-b)/4*100)+'%'],['Explained inside',Math.round((6-w)/6*100)+'%'])+(c.g?K.fb(1,'Each works on its own level','Light explains why plants in the <strong>same bed</strong> differ. Soil explains why <strong>beds</strong> differ. All plants in a bed share the same soil, so it can’t explain anything inside it.'):'<p class="tag">Add the predictors one by one. Which bar shrinks?</p>')},
  click(K,d,s){if(!d.p)return false;const c=K.st(s),o=c.o||'';c.o=o.includes(d.p)?o.replace(d.p,''):o+d.p;c.t=[...new Set([...(c.t||[]),d.p])];if(c.o.length>1)c.g=1;return`[data-p="${d.p}"]`}}},STEPS:[
{k:'intro',pic:'soil',h:'Predictors on two levels',t:'<p>Light belongs to a single plant: one stands near the lamp, its neighbor doesn’t. Soil belongs to the whole bed.</p><p>So your predictors live on two different levels. In books, the inside is called <strong>Level 1</strong> and the clusters are called <strong>Level 2</strong>. (These have nothing to do with the levels of this app!)</p>',go:'Sort them'},
{k:'sort',pic:'soil',h:'Whose is it?',t:'<p>Does it belong to the single case or to the whole cluster?</p>',bins:['The case','The cluster'],hint:['It can differ between two members of the same cluster.','It is the same for all members of the cluster.'],
 cards:[['How much light a plant gets (plants in beds)',0,'Two plants in the same bed can get different amounts.'],['The size of the class (students in classes)',1,'All students in a class have the same class size.'],['How long a student slept (students in classes)',0,'Each student has their own number.'],['A person’s age (days in persons)',1,'Here, the person is the cluster! During a two-week study, their age stays the same.'],['How stressful a day was (days in persons)',0,'It changes from day to day, so it belongs to the single case.']],
 after:word('The same thing can change its place','Age belongs to the case if you study students in classes. It belongs to the cluster if you study days in persons. So always ask first: what is the case, and what is the cluster?')},
{k:'explainparts',pic:'soil',h:'Which part gets smaller?',t:'<p>Without predictors, the variance is 4 between the beds and 6 inside them. The dashed boxes show where you started.</p>'},
{k:'math',pic:'soil',h:'Both in one model',t:'<p>The model looks like a normal regression with one extra piece, u<sub>j</sub>.</p>',long:1,
 f:`y<sub>ij</sub> = ${sy('g','γ<sub>00</sub>')} + ${sy('l','γ<sub>10</sub>')} light<sub>ij</sub><br>+ ${sy('s','γ<sub>01</sub>')} soil<sub>j</sub> + ${sy('u','u<sub>j</sub>')} + ${sy('e','e<sub>ij</sub>')}`,
 y:{g:['γ<sub>00</sub> is the intercept','The leaves of a plant without light in a normal bed with poor soil.'],l:['γ<sub>10</sub> is the slope of the light','light has two small letters, because it belongs to plant i in bed j.'],s:['γ<sub>01</sub> is the slope of the soil','soil has only the letter j, because it’s the same for the whole bed.'],u:['u<sub>j</sub> is what is still special about the bed','What the soil can’t explain.'],e:['e<sub>ij</sub> is what is still special about the plant','What the light can’t explain.']},
 et:'With γ<sub>00</sub> = 4, γ<sub>10</sub> = 0.6 and γ<sub>01</sub> = 1.5',ex:['A plant with 3 hours of light in rich soil (1): 4 + 0.6 · 3 + 1.5 · 1 = 7.3','Its bed is even better than the soil says, u<sub>j</sub> = 1: 7.3 + 1 = 8.3','The plant itself is a bit weak, e<sub>ij</sub> = −0.3: 8.3 − 0.3 = 8.0 leaves','For the soil, the number of <strong>beds</strong> counts. With 10 beds, you have only 10 cases to learn from, however many plants there are.'],
 hood:['Why do some books show two formulas?','They write one for each level. Inside: y<sub>ij</sub> = β<sub>0j</sub> + γ<sub>10</sub> light<sub>ij</sub> + e<sub>ij</sub>. Between: β<sub>0j</sub> = γ<sub>00</sub> + γ<sub>01</sub> soil<sub>j</sub> + u<sub>j</sub>. The second one says where the starting level of each bed comes from. Put it into the first one, and you get the line above.']},
{k:'ask',id:'q1',name:'Find the level',pic:'people',h:'A study has 1,000 students in 40 schools. Where does “size of the school” belong?',o:[
 ['To the student',0,'All students of a school share the same number.'],
 ['To the school',1,'It’s the same for all students of a school, so it can only explain why schools differ.'],
 ['To neither of them',0,'It belongs to the unit that it describes. Which one is that?']],
 v:{pic:'people',h:'Nurses rate their stress every day. They work in different hospitals. How many levels are there?',o:[
 ['One',0,'Days belong to nurses, so there are at least two.'],
 ['Two',0,'Days are inside nurses. But nurses are also inside something.'],
 ['Three: days, nurses, hospitals',1,'Days are nested in nurses, and nurses are nested in hospitals.']]}},
{k:'ask',id:'q2',name:'Know its reach',pic:'soil',h:'The soil is the same everywhere in a bed. What can it explain?',o:[
 ['Only why beds differ from each other',1,'Inside a bed, it’s the same for everyone. So it can’t explain any differences there.'],
 ['Only why plants in the same bed differ',0,'They all share the same soil. So the soil can’t be the reason.'],
 ['Both',0,'For the inside, it would have to differ between plants of the same bed.']],
 v:{pic:'soil',h:'You add a predictor, and only the variance <strong>inside</strong> the beds gets smaller. What kind of predictor was it?',o:[
 ['One that belongs to the bed',0,'That one could only change the variance between the beds.'],
 ['One that is useless',0,'It did explain something: a part of the inside.'],
 ['One that differs between plants, but has the same average in all beds',1,'If its averages differed between beds, it could explain a part of the between variance, too.']]}},
{k:'ask',id:'q3',name:'Count the right thing',pic:'people',h:'You want to know if small classes are better. You have 2,000 students in 8 classes. What is the problem?',o:[
 ['There is none, 2,000 is a lot',0,'For the size of a class, students don’t count. Classes do.'],
 ['You have only 8 cases for this question',1,'Class size belongs to the class. 8 classes can’t tell you much.'],
 ['There are too many students in each class',0,'That’s true, but it isn’t the statistical problem here.']],
 v:{pic:'people',h:'How could you learn more about the effect of class size?',o:[
 ['By asking more classes',1,'Each new class is a new case for this question.'],
 ['By asking the same students more often',0,'Then you know these 8 classes even better. But there are still only 8.'],
 ['By asking more questions',0,'That may improve the measure. But the number of classes stays the same.']]}},
{k:'ask',id:'q4',name:'Make a prediction',pic:'soil',h:'leaves = 5 + 0.5 · light + 2 · rich soil. What do you expect for 4 hours of light in rich soil (1)?',o:[
 ['7.5',0,'You forgot to multiply: 0.5 · 4 = 2.'],
 ['9',1,'5 + 0.5 · 4 + 2 · 1 = 5 + 2 + 2 = 9.'],
 ['7',0,'You left out the soil. It adds 2.']],
 v:{pic:'soil',h:'Your best guess for a plant is 9. But you know that its bed has u<sub>j</sub> = −1.5. What do you expect now?',o:[
 ['10.5',0,'The minus means that this bed is worse than expected.'],
 ['9, because the bed is already in the soil',0,'The soil explains a part of the bed. u<sub>j</sub> is what it can’t explain.'],
 ['7.5',1,'9 − 1.5 = 7.5. The bed is worse than its soil suggests.']]}}
],end:{h:'You can sort your predictors',t:'<p>Some predictors belong to the single case, others to the whole cluster. A cluster predictor can only explain why clusters differ, and only the number of <strong>clusters</strong> counts for it. Always ask first: what is the case, and what is the cluster?</p>',
 paper:['At Level 1, light predicted the number of leaves (b = 0.60, p < .001). At Level 2, plants in rich soil had more leaves (b = 1.50, p = .012).','Level 1 is the inside, here the plants. Level 2 is the cluster, here the beds. The p-value of the soil is larger, because there are far fewer beds than plants.']}});

// ---------- Within or between? ----------
const DX=[-1.5,-.75,0,.75,1.5],EE=[.4,-.5,.2,-.5,.4],MB=[[2.5,3],[4.5,5],[6.5,7],[8.5,9]],TERR=MB.map(([x,y])=>DX.map((d,i)=>[x+d,y-.5*d+EE[i]])),TC=[BLUE,GREEN,RED,'#c98632'],WHOLE=fit(TERR.flat());
const zoomPic=k=>{const f=k<0?null:MB[k],p=f?chart({x:[f[0]-2.4,f[0]+2.4],y:[f[1]-2.4,f[1]+2.4],h:240,xt:[f[0]-1.5,f[0],f[0]+1.5],yt:[f[1]-2,f[1],f[1]+2],xl:'Glasses of water',yl:'Leaves'}):chart({x:[0,11],y:[0,11.5],h:240,xt:[2,4,6,8,10],yt:[2,4,6,8,10],xl:'Glasses of water',yl:'Leaves'});return p.svg(f?line(p,f[1]+.5*f[0],-.5,TC[k])+dots(p,TERR[k],TC[k]):line(p,WHOLE.a,WHOLE.b,INK)+TERR.map((v,j)=>dots(p,v,TC[j])).join(''),k<0?'The whole garden: four beds. More water goes with more leaves.':`Bed ${k+1} alone. More water goes with fewer leaves.`)};
LessonKit.add({id:'within',title:'Within or between?',scene:LessonKit.scene('terraces'),custom:{
 zoombed:{ok:(K,s)=>(K.st(s).f||[]).length>4,
  html(K,s){const c=K.st(s),k=c.at??-1,f=c.f||[-1];return chips(['Whole garden','Bed 1','Bed 2','Bed 3','Bed 4'].map((t,i)=>chip(`data-z="${i-1}"`,t,i-1===k)),'sm')+zoomPic(k)+stats(['Leaves for each glass of water',k<0?num(WHOLE.b):'−0.50'])+(f.length>4?K.fb(1,'Two answers, both true','<strong>Between</strong> beds: beds that get more water have more leaves. Maybe someone takes better care of them. <strong>Within</strong> a bed: a plant that gets more water than its neighbors has fewer leaves. Too much water is bad for it.'):`<p class="tag">${k<0?'More water, more leaves! Now zoom into each bed.':'And the other beds?'}</p>`)},
  click(K,d,s){if(!d.z)return false;const c=K.st(s);c.at=+d.z;c.f=[...new Set([...(c.f||[-1]),c.at])];return`[data-z="${d.z}"]`}}},STEPS:[
{k:'intro',pic:'terraces',h:'Within or between?',t:'<p>Does more water mean more leaves? You ask four beds with five plants each.</p><p>This sounds like one question. But it’s two, and they can have opposite answers.</p>',go:'Look at the garden'},
{k:'zoombed',pic:'terraces',h:'Zoom in',t:'<p>Look at the whole garden first, and then at each bed alone.</p>'},
{k:'fill',pic:'terraces',h:'Split the predictor',t:'<p>To get both answers, cut the water into two parts: the <strong>average of the bed</strong>, and each plant’s <strong>distance</strong> from it. A plant in bed 2 gets 6 glasses. The average of bed 2 is 4.5.</p>',
 show:(v,n)=>tbl(['Water','Bed average','Distance'],[['6','4.5',v[0]??'?'],['3',v[2]?'4.5':'4.5',v[1]??'?']],[[0,2],[1,2],null][n]),
 tasks:[{q:'How far is this plant from the average of its bed? 6 − 4.5',o:['1.5','10.5','−1.5'],a:'1.5',yes:'It gets 1.5 glasses more than usual for its bed.',no:'Take the average of the bed away from the 6 glasses.'},{q:'Its neighbor gets 3 glasses. What is its distance?',o:['1.5','−1.5','7.5'],a:'−1.5',yes:'It gets less than usual for its bed.',no:'3 − 4.5. This plant gets less than the average.'},{q:'What do all the distances in a bed add up to?',o:['4.5','The number of plants','0'],a:'0',yes:'So the distances know nothing about the beds. They only describe what happens inside.',no:'The ones above and below the average cancel each other out.'}],
 after:word('This is called centering within clusters','If your clusters are people, it’s called person-mean centering. Then the question becomes: what happens on days when this person has more stress <strong>than usual</strong>?')},
{k:'math',pic:'terraces',h:'One model, two slopes',t:'<p>Put both parts into the model. Each one gets its own slope.</p>',long:1,
 f:`y<sub>ij</sub> = γ<sub>00</sub> + ${sy('w','γ<sub>W</sub>')} ${sy('d','(x<sub>ij</sub> − x̄<sub>j</sub>)')}<br>+ ${sy('b','γ<sub>B</sub>')} ${sy('m','x̄<sub>j</sub>')} + u<sub>j</sub> + e<sub>ij</sub>`,
 y:{w:['γ<sub>W</sub> is the within slope','Compare two plants in the same bed. Here: −0.5 leaves for each glass more.'],d:['The distance from the bed’s average','How much more or less water this plant gets than usual in its bed.'],b:['γ<sub>B</sub> is the between slope','Compare the averages of two beds. Here: +1 leaf for each glass more.'],m:['x̄<sub>j</sub> is the average of the bed','The same number for all plants in the bed.']},
 et:'The plant with 6 glasses in bed 2',ex:['Here, γ<sub>00</sub> is 0.5.','From the bed: 1 · 4.5 = 4.5','From its distance: −0.5 · 1.5 = −0.75','Together: 0.5 + 4.5 − 0.75 = 4.25 leaves','What if you put the water into the model without splitting it? Then you get a mix of both slopes. In a normal regression, that’s 0.72 here. It answers neither of the two questions.'],
 hood:['Why is the within slope so useful?','Inside a bed, everything that belongs to the bed is the same: soil, place, care. So none of it can be a confounder. If your clusters are people, this means that their age, their genes and their childhood can’t fake a within effect. But things that change from day to day still can. You know this from Level 4: hold constant what could be behind both.']},
{k:'ask',id:'q1',name:'Tell the two apart',pic:'people',h:'People who type faster make fewer mistakes. But if you type faster than you normally do, you make more mistakes. What is going on?',o:[
 ['One of the two must be wrong',0,'Both are true. They compare different things.'],
 ['The second one is only luck',0,'You can try it yourself! Type this sentence as fast as you can.'],
 ['Between people, the slope is negative. Within a person, it is positive',1,'Fast typists have more practice. But everyone gets sloppy if they hurry.']],
 v:{pic:'people',h:'“On days when people sleep longer than usual, they feel better.” What kind of effect is this?',o:[
 ['A within effect',1,'It compares days of the same person. “Than usual” is the clue.'],
 ['A between effect',0,'That would compare long sleepers with short sleepers.'],
 ['Both at once',0,'The sentence only talks about days of the same person.']]}},
{k:'ask',id:'q2',name:'Don’t jump between levels',pic:'people',h:'Countries with more TVs for each person have a longer life expectancy. So should you buy a second TV to live longer?',o:[
 ['Yes, the link is strong',0,'It’s a link between countries. It says nothing about you and your TV.'],
 ['No, what holds between countries may not hold for single people',1,'Rich countries have more TVs and better hospitals. This mistake is called the ecological fallacy.'],
 ['Only if your country has few TVs',0,'Your own TV won’t change your country’s hospitals.']],
 v:{pic:'people',h:'You want to know if a short walk would lift your own mood today. Which slope helps you more?',o:[
 ['The between slope: do active people feel better?',0,'Active people may differ from you in many other ways.'],
 ['The within slope: do people feel better on days when they walk more than usual?',1,'It compares each person with themselves. That’s much closer to your question.'],
 ['The mix of both',0,'It answers neither question well.']]}},
{k:'ask',id:'q3',name:'Center a value',pic:'people',h:'Mia’s average stress is 3. Today it is 5. What is today’s value after person-mean centering?',o:[
 ['8',0,'You added them. Take the average away.'],
 ['−2',0,'Today is more stressful than usual, so the number has to be positive.'],
 ['2',1,'5 − 3 = 2. Today is 2 points more stressful than usual for Mia.']],
 v:{pic:'people',h:'Tom’s average stress is 6. Today it is 5, just like Mia’s. What is his centered value?',o:[
 ['−1',1,'5 − 6 = −1. The same 5 is a calm day for Tom and a stressful day for Mia.'],
 ['1',0,'Today is calmer than usual for Tom, so the number is negative.'],
 ['2, the same as Mia',0,'His own average is different. That’s the whole point of centering.']]}},
{k:'ask',id:'q4',name:'Find what can’t fool you',pic:'people',h:'On days with more coffee than usual, people sleep worse. Which of these <strong>can’t</strong> be behind this within effect?',o:[
 ['A deadline on that day',0,'It could be. It changes from day to day, and it brings both more coffee and worse sleep.'],
 ['Their age',1,'During the study, it’s the same on all of a person’s days. So it can’t explain why one day differs from another.'],
 ['A noisy night before',0,'It could be. It makes people tired, so they drink more coffee, and they may sleep badly again.']],
 v:{pic:'people',h:'So does a within effect prove a cause?',o:[
 ['Yes, because each person is compared with themselves',0,'That rules out everything stable about the person. But not everything that changes from day to day.'],
 ['No, it’s not better than a between effect',0,'It is often better, because many confounders are gone.'],
 ['No, things that change from day to day could still be behind it',1,'It’s a big step forward, but not a proof.']]}},
{k:'ask',id:'q5',name:'Avoid the mix',pic:'terraces',h:'You put the uncentered predictor into a multilevel model, and nothing else. What does its slope tell you?',o:[
 ['The within effect',0,'Only if the between effect happens to be the same.'],
 ['A mix of within and between',1,'How much of each depends on your data. Split the predictor, and you get both answers.'],
 ['The between effect',0,'The model also uses the differences inside the clusters.']],
 v:{pic:'terraces',h:'When is it fine not to split the predictor?',o:[
 ['If the within and the between slope are the same',1,'Then the mix is the same as well. But you have to split it first to find out.'],
 ['If you have many clusters',0,'The mix stays a mix, however many clusters you have.'],
 ['If the slope is significant',0,'A mix can be significant, too. It still doesn’t tell you what you want to know.']]}}
],end:{h:'You can zoom in and out',t:'<p>One predictor can have two effects: <strong>between</strong> clusters and <strong>within</strong> them. Split it into the cluster average and the distance from it, and you get both. Within effects can’t be faked by anything that stays the same in a cluster.</p>',
 paper:['On days with more stress than usual, people slept less (within-person b = −0.30, p < .001). People with more stress on average did not sleep less (between-person b = 0.05, p = .62).','The authors split stress into two parts. So stress goes with less sleep from day to day, but stressed people don’t sleep less in general.']}});

// ---------- Random slopes ----------
const FZ=[-1.55,-.9,-.5,-.15,.15,.5,.9,1.55],RICH=[-.95,-.35,.35,.95],FAN=[{q:'Make all beds react to light in the same way.',ok:v=>v===0,t:'Only one slope',y:'The lines are parallel, like in the last lessons. Beds have different starts, but light does the same everywhere.'},{q:'Now let the beds differ: set the SD of the slopes to .20.',ok:v=>v===.2,t:'The lines fan out',y:'On average, the slope is still .50. But some beds gain a lot from light, and others only a little. These are <strong>random slopes</strong>.'},{q:'Let them differ so much that light does harm in a few beds.',ok:v=>v>=.3,t:'Some slopes are negative',y:'The average is .50, and still light hurts in a few beds. An average alone would hide this.'}];
const fanLines=a=>{const p=chart({x:[0,5.2],y:[0,9],h:240,xt:[0,1,2,3,4,5],yt:[2,4,6,8],xl:'Hours of light',yl:'Leaves'});return[p,a.map(([s,b,c])=>line(p,s,b,c)).join('')]},FS=[3.4,2.2,4.3,2.8,3.7,2.5,3.1,3.9];
const fanPic=v=>{const[p,l]=fanLines(FZ.map((z,i)=>[FS[i],.5+z*v,'#9db35a']));return p.svg(l+line(p,3.24,.5,'#a84a28'),`Eight beds. Their slopes are .50 on average, with an SD of ${p2(v)}.`)},fanStats=v=>stats(['Average slope','.50'],['95% of beds between',`${p2(.5-1.96*v)} and ${p2(.5+1.96*v)}`]);
const soilPic=on=>{const L=[...RICH.map((z,i)=>[FS[i],.3+z*.12,on?BLUE:'#9db35a']),...RICH.map((z,i)=>[FS[i+4],.7+z*.12,on?'#c98632':'#9db35a'])],[p,l]=fanLines(L);return p.svg(l+(on?`<text x="${p.X(.15)}" y="26" style="fill:#8a5410;font-size:19px">Rich soil: slope .70</text><text x="${p.X(.15)}" y="46" style="fill:#2f5a75;font-size:19px">Poor soil: slope .30</text>`:''),on?'Beds with rich soil have steeper lines than beds with poor soil':'Eight beds with different slopes')};
LessonKit.add({id:'ranslopes',title:'Random slopes',scene:LessonKit.scene('kites'),custom:{
 fan:{ok:(K,s)=>(K.st(s).n||0)>=FAN.length,
  html(K,s){const c=K.st(s),n=c.n||0;c.v??=.1;return(n<FAN.length?`<p class="tag">${FAN[n].q}</p>`:'')+`<div id="mv">${fanPic(c.v)}</div><div id="st">${fanStats(c.v)}</div>`+(n<FAN.length?slide('fn','How much the slopes differ (SD)',0,.4,.05,c.v,p2(c.v)):'')+(n?K.fb(1,FAN[n-1].t,FAN[n-1].y):'')},
  mount(K,root,s){const c=K.st(s),set=()=>{K.S.c.fan=c.v;K.paint()};set();live(K,root,c,[['fn','v']],()=>{root.querySelector('#mv').innerHTML=fanPic(c.v);root.querySelector('#st').innerHTML=fanStats(c.v);set()},()=>{const n=c.n||0;if(FAN[n]?.ok(c.v)){c.n=n+1;K.redraw(c.n<FAN.length?'#fn':'[data-a=next]')}},p2)}},
 whyfan:{ok:(K,s)=>!!K.st(s).g,
  html(K,s){const c=K.st(s),on=!!c.on;return chips([chip('data-s="0"','All beds',!on),chip('data-s="1"','Color by soil',on)],'sm')+soilPic(on)+stats(['SD of the slopes',on?'.10':'.23'])+(c.g?K.fb(1,'The soil explains the fan','In rich soil, plants can use the light better. Among beds with the same soil, the slopes hardly differ any more. A bed predictor changes the slope of a plant predictor. This is called a <strong>cross-level interaction</strong>.'):'<p class="tag">Why do the beds differ? Look at their soil.</p>')},
  click(K,d,s){if(!d.s)return false;const c=K.st(s);c.on=+d.s;if(c.on)c.g=1;return`[data-s="${d.s}"]`}}},STEPS:[
{k:'intro',pic:'kites',h:'Random slopes',t:'<p>So far, light did the same in all beds. But maybe some beds gain more from it than others.</p><p>It’s the same with people. For some, a stressful day ruins the mood. Others hardly notice it. Think of five kites in one hand: each of them rises at its own angle. Can a model allow for that?</p>',go:'Let the lines fan out'},
{k:'fan',pic:'kites',h:'How much do beds differ?',t:'<p>Each green line is a bed. The red line is the average.</p>'},
{k:'math',pic:'kites',h:'A slope for each bed',t:'<p>It works just like random intercepts, only for the slope.</p>',
 f:`slope<sub>j</sub> = ${sy('g','γ<sub>10</sub>')} + ${sy('u','u<sub>1j</sub>')}`,
 y:{g:['γ<sub>10</sub> is the average slope','Here: .50. It’s also called the fixed effect of light.'],u:['u<sub>1j</sub> is how much bed j differs from it','The 1 stands for the first slope. The random intercepts are now called u<sub>0j</sub>. The model estimates how much the u<sub>1j</sub> vary.']},
 et:'With an average of .50 and an SD of .20',ex:['About 95% of the beds lie within 1.96 SDs of the average.','Lower end: .50 − 1.96 · .20 = .11','Upper end: .50 + 1.96 · .20 = .89','So light helps in nearly all beds, but not equally well.','Careful: this isn’t a confidence interval. It doesn’t tell you how sure you are about the average. It tells you how much the beds really differ.'],
 hood:['Do good starters also gain more?','The model can answer this, too. It estimates if the starting levels and the slopes go together. If this correlation is negative, beds that start high gain less from light. Maybe they are already close to their best. So one random slope costs you two more numbers: how much the slopes vary, and how they go with the intercepts.']},
{k:'whyfan',pic:'kites',h:'Why do they differ?',t:'<p>If slopes differ, you can ask why. Only something that belongs to the bed can explain it.</p>'},
{k:'ask',id:'q1',name:'Work out the range',pic:'kites',h:'The average slope is .40, with an SD of .10 across clusters. Where do about 95% of the slopes lie?',o:[
 ['Between .30 and .50',0,'That’s only 1 SD to each side, so about 68%.'],
 ['Between .20 and .60',1,'.40 ± 1.96 · .10, so about .20 to .60.'],
 ['Exactly at .40',0,'Then the SD would be 0.']],
 v:{pic:'kites',h:'The average slope is .20, with an SD of .20. What do you know?',o:[
 ['The effect is positive for everyone',0,'.20 − 1.96 · .20 is about −.19. So some slopes are negative.'],
 ['There is no effect',0,'On average, there is one. It just differs a lot.'],
 ['In some clusters, the effect goes the other way',1,'About 16% of the slopes are below 0, because 0 lies one SD below the average.']]}},
{k:'ask',id:'q2',name:'Read an average',pic:'people',h:'“On average, stress lowers the mood by 0.5 points.” The model has random slopes. What does the 0.5 tell you about Mia?',o:[
 ['Her mood drops by 0.5 points on a stressful day',0,'That’s the average person. Mia may react more or less strongly.'],
 ['Nothing certain, her own slope can differ',1,'Look at the SD of the slopes. It tells you how far people are from the average.'],
 ['She isn’t affected by stress',0,'You can’t know that. She may even react more strongly than others.']],
 v:{pic:'people',h:'A model has random slopes for stress. What does it estimate for the slopes?',o:[
 ['Only the average',0,'That would be a model without random slopes.'],
 ['The average and how much people differ from it',1,'And usually also if slopes and starting levels go together.'],
 ['One separate, unrelated slope for each person',0,'The slopes belong together. People with few days are pulled toward the average, just like small beds.']]}},
{k:'ask',id:'q3',name:'Read a cross-level interaction',pic:'people',h:'Stress lowers the mood less in people with many friends. Stress was measured every day, friends only once. What is this?',o:[
 ['A cross-level interaction',1,'Friends belong to the person, stress belongs to the day. One changes the slope of the other.'],
 ['A mediation',0,'Stress doesn’t work through the number of friends. The friends change how strongly it works.'],
 ['A confounder',0,'Friends don’t cause the stress of a single day here. They change its effect.']],
 v:{pic:'kites',h:'What could explain why slopes differ from bed to bed?',o:[
 ['How much light a single plant gets',0,'It differs inside each bed. To explain differences between beds, you need something that belongs to the bed.'],
 ['The luck of a single plant',0,'It’s different for each plant, not for each bed.'],
 ['The soil of the bed',1,'It belongs to the bed, and so does the slope.']]}},
{k:'ask',id:'q4',name:'Keep it simple enough',pic:'tools',h:'You have 12 clusters and want 5 random slopes. The program says “did not converge”. What is the likely reason?',o:[
 ['The program is broken',0,'It’s telling you something useful: it couldn’t find a stable answer.'],
 ['The model asks for too much',1,'5 random slopes and an intercept need 21 numbers just for how clusters differ and how that goes together. 12 clusters can’t give you that. Keep only the slopes you need.'],
 ['There are too many clusters',0,'There are too few of them for such a large model.']],
 v:{pic:'kites',h:'The slopes hardly differ: their SD is close to 0. What can you do?',o:[
 ['Leave out the random slopes and keep the average slope',1,'If all clusters react in the same way, one slope is enough.'],
 ['Leave out the whole predictor',0,'Its average effect can still be strong. It just doesn’t differ between clusters.'],
 ['Add more random slopes',0,'That makes the model more complicated, and there is no need for it.']]}}
],end:{h:'You can let lines fan out',t:'<p>With <strong>random slopes</strong>, an effect can differ from cluster to cluster. The model tells you the average and how much the slopes vary. If something about the cluster explains the differences, it’s a <strong>cross-level interaction</strong>.</p>',
 paper:['The effect of light varied between beds (SD = 0.23). It was stronger in rich soil, cross-level interaction b = 0.40, p = .003.','In poor soil, the slope is .30. In rich soil, it is .30 + .40 = .70. The soil belongs to the bed, and the light belongs to the plant.']}});
})();
