// Level 8: Longitudinal multilevel SEM
(()=>{
const U=LessonKit.ui,{fr,sy,rt,one,num,lim,chips,chip,stats,slide,tbl,chart,net,live,word}=U;
const BLUE='#4d7f9e',GOLD='#f0b45a',RED='#d0562f',GREEN='#6f8a3a',BROWN='#8f5c37',GRAY='#b9a88c',INK='#1d1210',HUE=[BLUE,GREEN,GOLD,RED,'#7a5a86'];

// ---------- Growth as a factor model ----------
const YX=[42,127,213,298],growNet=(from,labels)=>net({h:176,n:{s:['Start',100,30,{oval:1,on:from==='s'}],g:['Speed',240,30,{oval:1,on:from==='g'}],...Object.fromEntries(YX.map((x,i)=>['y'+i,['Week '+i,x,144]]))},a:[...YX.map((_,i)=>[from,'y'+i,{t:labels[i],c:from==='s'?'#a84a28':BLUE}]),['s','g',{both:1,bend:-14,c:GRAY}]],say:`An oval called ${from==='s'?'Start':'Speed'} points to the heights in week 0 to 3. The arrows say: ${labels.join(', ')}.`});
const bendPic=(a,b)=>{const p=chart({x:[-.2,3.2],y:[0,14],h:224,xt:[0,1,2,3],yt:[0,4,8,12],xl:'Week',yl:'Height in cm'}),v=[0,1,a,b].map(l=>4+2*l);return p.svg(`<path d="${v.map((y,i)=>`${i?'L':'M'}${p.X(i)} ${p.Y(y)}`).join('')}" fill="none" stroke="${GREEN}" stroke-width="4"/>`+v.map((y,i)=>`<g transform="translate(${p.X(i)} ${p.Y(y)}) scale(1.2)">${U.dot(0,0,i>1?GOLD:GREEN)}</g>`).join(''),`The average plant in week 0 to 3: ${v.map(one).join(', ')} cm`)};
const bendStats=(a,b)=>stats(['Loadings of the speed',`0, 1, ${a}, ${b}`]),BENDS=[{q:'Make the plant grow by the same amount every week.',ok:(a,b)=>a===2&&b===3,t:'A straight line',y:'With the loadings 0, 1, 2, 3, each week adds one full “speed”. These are simply the weeks themselves.'},{q:'Now the plant stops growing after week 1.',ok:(a,b)=>a===1&&b===1,t:'The loadings are the shape',y:'With 0, 1, 1, 1, all the growth happens in the first week. You can also let the model find the last two loadings. Then the data tell you the shape. This is called a <strong>latent basis</strong> model.'}];
LessonKit.add({id:'growfactor',title:'Growth as a factor model',scene:LessonKit.scene('growroots'),custom:{
 bendline:{ok:(K,s)=>(K.st(s).n||0)>=BENDS.length,
  html(K,s){const c=K.st(s),n=c.n||0;c.a??=.5;c.b??=2;return(n<BENDS.length?`<p class="tag">${BENDS[n].q}</p>`:'')+`<div id="mv">${bendPic(c.a,c.b)}</div><div id="st">${bendStats(c.a,c.b)}</div>`+(n<BENDS.length?slide('la','Loading of week 2',0,4,.5,c.a,one(c.a))+slide('lb','Loading of week 3',0,4,.5,c.b,one(c.b)):'')+(n?K.fb(1,BENDS[n-1].t,BENDS[n-1].y):'')},
  mount(K,root,s){const c=K.st(s);live(K,root,c,[['la','a'],['lb','b']],()=>{root.querySelector('#mv').innerHTML=bendPic(c.a,c.b);root.querySelector('#st').innerHTML=bendStats(c.a,c.b)},()=>{const n=c.n||0;if(BENDS[n]?.ok(c.a,c.b)){c.n=n+1;K.redraw(c.n<BENDS.length?'#la':'[data-a=next]')}})}}},STEPS:[
{k:'intro',pic:'growroots',h:'Growth as a factor model',t:'<p>In Level 7, every plant had its own start and its own speed. But did you ever <strong>see</strong> them? No! You only saw heights, and the model worked out the rest.</p><p>Something that you can’t see, but that is behind several measurements: that’s a hidden factor, as in Level 4. So growth is a factor model, too. In the picture, start and speed are the two bulbs under the ground.</p>',go:'Draw it'},
{k:'fill',pic:'growroots',h:'Two hidden factors',t:'<p>Start and speed are behind all four heights. The numbers on the arrows are the loadings: how much of the factor goes into each height.</p>',
 show:(v,n)=>n===0?growNet('s',['?','?','?','?']):n===1?growNet('g',['?','?','?','?']):growNet('g',v[2]?['−3','−2','−1','0']:['0','1','2','3']),
 tasks:[{q:'The start is in every height, always fully. Which loadings does it need?',o:['0, 1, 2, 3','1, 1, 1, 1','1, 2, 3, 4'],a:'1, 1, 1, 1',yes:'Every height contains the start exactly once.',no:'“Always fully” means: once in each week.'},{q:'In week 0, nothing has grown yet. Each week adds the speed once more. Which loadings does the speed need?',o:['1, 1, 1, 1','3, 2, 1, 0','0, 1, 2, 3'],a:'0, 1, 2, 3',yes:'Week 3 = start + 3 · speed. The loadings are the weeks!',no:'How many times has the plant grown by week 0? And by week 3?'},{q:'You want “start” to mean the height in the <strong>last</strong> week. Which loadings does the speed need now?',o:['0, 1, 2, 3','−3, −2, −1, 0','3, 3, 3, 3'],a:'−3, −2, −1, 0',yes:'You know this from “Where time starts”. The zero moves to week 3.',no:'The zero has to be in the last week.'}],
 after:word('You choose these loadings','In Level 4, the model had to find the loadings. Here, you set them yourself, because they stand for time. What the model finds are the averages of start and speed, how much people differ in them, and how they go together.')},
{k:'bendline',pic:'growroots',h:'The loadings are the shape',t:'<p>The average plant starts at 4 cm, and its speed is 2 cm. What happens if you change the loadings?</p>'},
{k:'math',pic:'growroots',h:'What the model predicts',t:'<p>As in Level 4, the model predicts a covariance matrix. Here is the variance of the heights in week t.</p>',long:1,
 f:`Var(y<sub>t</sub>) = ${sy('s','ψ<sub>S</sub>')} + 2${sy('t','t')} · ${sy('c','ψ<sub>SG</sub>')} + t² · ${sy('g','ψ<sub>G</sub>')} + ${sy('e','θ<sub>t</sub>')}`,
 y:{s:['ψ<sub>S</sub> is the variance of the starts','You say “psi”. How much plants differ in week 0. Here: 2.'],t:['t is the week','It’s the loading of the speed, so it’s 0, 1, 2 or 3.'],c:['ψ<sub>SG</sub> is how start and speed go together','Their covariance. Here: 0.25, so tall starters grow a bit faster.'],g:['ψ<sub>G</sub> is the variance of the speeds','How much plants differ in how fast they grow. Here: 0.1.'],e:['θ<sub>t</sub> is the noise in week t','You say “theta”. Here: 1 in every week. But each week may have its own.']},
 et:'Week 2, step by step',ex:['The starts: 2','Start and speed together: 2 · 2 · 0.25 = 1','The speeds: 2² · 0.1 = 0.4','The noise: 1','Var(y<sub>2</sub>) = 2 + 1 + 0.4 + 1 = 4.4','In week 0, it’s only 2 + 1 = 3. The plants drift apart, just as in Level 7.'],
 hood:['Is this really the same model as in Level 7?','Yes. I made up 300 plants and used both ways. The multilevel model says: start 4.15, speed 1.97, variances 1.76 and 0.08, noise 0.96. The factor model says: 4.15, 1.97, 1.76, 0.08 and 0.96. They only write it differently. One needs a long table, the other a wide one. The small print: the noise has to be the same in every week in both, and nobody may have their own measurement days.']},
{k:'sort',pic:'tools',h:'So which one do you use?',t:'<p>The simple model is the same. But each way makes some extras easier.</p>',bins:['Multilevel model','SEM'],hint:['It works with a long table: one row for each moment.','It works with hidden factors, arrows and fit.'],
 cards:[['Everyone was measured on different days',0,'In a long table, each row has its own time. In the wide one, everybody shares the same columns.'],['The speed should predict something else, like happiness ten years later',1,'In a SEM, the speed is a hidden factor, and factors can send out arrows.'],['You want to know how well a straight line fits, with CFI and RMSEA',1,'A SEM compares its predicted matrix with the real one.'],['Moments are inside patients, inside doctors, inside hospitals',0,'Many levels are easy here. In a SEM, they quickly become difficult.']],
 after:word('And if you need both?','Some programs can do both at once. This is called multilevel SEM, and you know it from Level 6. In the last lesson of this level, you’ll use it for a study over nine years.')},
{k:'ask',id:'q1',name:'Set the loadings',pic:'growroots',h:'You measure people in month 0, 1, 3 and 6. Which loadings does the speed need for a straight line?',o:[
 ['0, 1, 2, 3',0,'This would mean that the same time passed between all measurements.'],
 ['0, 1, 3, 6',1,'The loadings are the months. Between the last two, people have three months to change.'],
 ['1, 1, 1, 1',0,'Those are the loadings of the start.']],
 v:{pic:'growroots',h:'The speed has the loadings −2, −1, 0, 1, 2. Where is the zero of time?',o:[
 ['At the third measurement',1,'Its loading is 0. So “start” means the level in the middle of the study.'],
 ['At the first measurement',0,'Its loading is −2. Look for the 0.'],
 ['There is none, because some are negative',0,'Negative times are fine. They are simply before the zero.']]}},
{k:'ask',id:'q2',name:'Count the df',pic:'tools',h:'With 4 waves, you know 14 numbers: 10 variances and covariances, and 4 averages. A straight growth line asks for 9. How many df are left?',o:[
 ['23',0,'You added them. How many are left over?'],
 ['9',0,'That’s how many numbers the model asks for.'],
 ['5',1,'14 − 9 = 5. So you can test how well the straight line fits.']],
 v:{pic:'tools',h:'With 2 waves, you know 5 numbers. A growth line with its own noise in each wave asks for 7. What does that mean?',o:[
 ['The model fits perfectly',0,'It asks for more than you know. So there isn’t one single answer.'],
 ['You can’t estimate it, you need more waves',1,'With 3 waves, you know 9 numbers and ask for 8. So 3 is the minimum, and more is better.'],
 ['You need more people',0,'More people don’t give you more averages and covariances. More waves do.']]}},
{k:'ask',id:'q3',name:'Tell the two kinds of loadings apart',pic:'growroots',h:'In Level 4, the model found the loadings. Why do you set them yourself in a growth model?',o:[
 ['Because the program can’t find them',0,'It can, if you let it. That’s the latent basis model.'],
 ['Because they stand for time, and you know when you measured',1,'They tell the model what “start” and “speed” mean.'],
 ['Because it makes the fit better',0,'Fixed numbers never make the fit better. They give the factors their meaning.']],
 v:{pic:'growroots',h:'The model is free to find the last two loadings and says: 0, 1, 1.8, 2.1. What happened?',o:[
 ['The growth got faster and faster',0,'Then the steps would get larger. Here, they are 1, 0.8 and 0.3.'],
 ['People grew at the same speed all the time',0,'Then the loadings would be close to 0, 1, 2, 3.'],
 ['The growth slowed down',1,'The steps get smaller: 1, then 0.8, then 0.3.']]}},
{k:'ask',id:'q4',name:'Judge a straight line',pic:'growroots',h:'A growth model with a straight line: χ²(5) = 8.2, p = .15. What does this tell you?',o:[
 ['There is no growth',0,'Growth would show in the average of the speed, not in χ².'],
 ['The straight line is wrong',0,'Then p would be small. Here, the model isn’t clearly different from the data.'],
 ['A straight line is good enough for these data',1,'The predicted matrix is close to the real one. A curve isn’t necessary.']],
 v:{pic:'growroots',h:'With a straight line, RMSEA = .15 and χ²(5) = 48, p < .001. What do you try next?',o:[
 ['A line that can bend',1,'Add a curve, or let the model find some of the loadings. Then compare the models.'],
 ['Nothing, the model fits well',0,'RMSEA should be below about .06 to .08.'],
 ['A model without any growth',0,'That one is even simpler, so it can’t fit better.']]}}
],end:{h:'You can draw growth',t:'<p>Start and speed are two <strong>hidden factors</strong> behind all measurements. The start has the loadings 1, 1, 1, 1. The loadings of the speed are the time points, and you choose them. It’s the same model as in Level 7, but now you can check the fit and let the speed predict other things.</p>',
 paper:['A linear latent growth curve model fit the data well, χ²(5) = 8.2, p = .15, RMSEA = .04, CFI = .99. The slope factor had significant variance.','“Slope factor” is the speed. The last sentence says that people differ in how fast they change.']}});

// ---------- Same measure over time? ----------
const ASKS=['I worry a lot.','I sleep badly.','I cry when I’m upset.','I feel tense.'],WHO=['Only the person','Only a question','Both'],CHANGE=[
 {a:[2,2.5,2,3],b:[3,3.5,3,4],w:0,t:'The person changed',y:'All four answers went up by 1. If only the stress has grown, this is exactly what you expect.'},
 {a:[2,2.5,3,3],b:[2,2.5,1,3],w:1,t:'Only a question changed',y:'Three answers are the same as before. Only “I cry” went down. Maybe a 16-year-old simply cries less than a 10-year-old, whatever the stress is like.'},
 {a:[2,2.5,3,3],b:[3,3.5,2,4],w:2,t:'Both at once',y:'Three answers went up by 1: the stress has grown. But “I cry” went down by 1. This question now means something else.'}];
const chgPic=q=>{const p=chart({x:[0,5.4],y:[.4,4.2],h:190,bare:1});return p.svg(ASKS.map((t,i)=>{const y=p.Y(3.75-i),a=q.a[i],b=q.b[i],d=b-a,c=d>0?RED:d<0?BLUE:GRAY;return`<text x="${p.X(0)}" y="${y+5}">${t}</text>`+[1,2,3,4,5].map(v=>`<circle cx="${p.X(2.3+v*.6)}" cy="${y}" r="3" fill="#d3b88e"/>`).join('')+`<path d="M${p.X(2.3+a*.6)} ${y}H${p.X(2.3+b*.6)}" stroke="${c}" stroke-width="6"/><rect x="${p.X(2.3+a*.6)-6}" y="${y-6}" width="12" height="12" fill="#fffaf0" stroke="${INK}" stroke-width="2.5"/><g transform="translate(${p.X(2.3+b*.6)} ${y})">${U.dot(0,0,c)}</g>`}).join(''),ASKS.map((t,i)=>`${t} from ${q.a[i]} to ${q.b[i]}`).join('. '))};
const topNet=()=>net({h:210,n:{s:['Start',110,26,{oval:1}],g:['Speed',230,26,{oval:1}],...Object.fromEntries([0,1,2].flatMap(i=>[['f'+i,['Stress '+(i+1),62+i*108,108,{oval:1,c:'#f3dcae'}]],...[0,1].map(k=>[`q${i}${k}`,['Q'+(k+1),62+i*108+(k?26:-26),184]])]))},a:[0,1,2].flatMap(i=>[['s','f'+i,{c:'#a84a28',w:2}],['g','f'+i,{c:BLUE,w:2}],...[0,1].map(k=>['f'+i,`q${i}${k}`,{w:2,c:GRAY}])]),say:'Start and Speed point to the hidden stress at three times. Each hidden stress points to its own questions.'});
LessonKit.add({id:'sametime',title:'Same measure over time?',scene:LessonKit.scene('threerulers'),custom:{
 whochanged:{ok:(K,s)=>(K.st(s).n||0)>=CHANGE.length,
  html(K,s){const c=K.st(s),n=c.n||0,sh=c.show,q=CHANGE[n-(sh?1:0)];return(sh?'':`<p class="tag">Child ${n+1}: what has changed since the age of 10?</p>`)+chgPic(q)+'<p class="note">White square: answer at the age of 10. Dot: at 16.</p>'+(sh?'':chips(WHO.map((t,i)=>chip(`data-c="${i}"`,t)),'sm'))+(c.say?K.fb(...c.say):'')+(sh&&n<CHANGE.length?chips([chip('data-new="1"','Next child')]):'')},
  click(K,d,s){const c=K.st(s),n=c.n||0;if(d.new){c.show=0;c.say=null;return'[data-c="0"]'}if(d.c===undefined)return false;const q=CHANGE[n];if(+d.c===q.w){c.n=n+1;c.show=1;c.say=[1,q.t,q.y];return c.n<CHANGE.length?'[data-new]':0}c.say=[0,'Look again',q.w===0?'All four answers moved in the same way. Is that likely if only one question changed?':q.w===1?'If the stress had changed, more than one answer should have moved.':'Three answers went up, and one went down. Can one single change explain that?'];return`[data-c="${d.c}"]`}}},STEPS:[
{k:'intro',pic:'threerulers',h:'Same measure over time?',t:'<p>You ask children about their stress at the age of 10, and again at 16. The score has changed. So did their stress change?</p><p>Maybe. Or maybe the <strong>questions</strong> mean something else to them now. In Level 4, you checked if a ruler works in different groups. Now check if it stays the same over time.</p>',go:'Meet three children'},
{k:'whochanged',pic:'threerulers',h:'The person or the question?',t:'<p>Three children answered four questions about their stress, on a scale from 1 to 5.</p>'},
{k:'fill',pic:'threerulers',h:'False growth',t:'<p>From one year to the next, three fair questions go up by 1 point. The fourth question became much easier to agree with, so it goes up by 3.</p>',
 show:(v,n)=>tbl(['','Q1','Q2','Q3','Q4','Average'],[['Change','+1','+1','+1','+3',v[0]?'+'+v[0]:'?']],n===0?[0,5]:n===1?[0,1]:null)+(v[1]?stats(['Real change','+'+v[1]],['False change',v[2]?'+'+v[2]:'?']):''),
 tasks:[{q:'How much does the average of all four go up?',o:['1.0','1.5','3.0'],a:'1.5',yes:'(1 + 1 + 1 + 3) / 4 = 1.5.',no:'Add up the four changes and divide by 4.'},{q:'How much did the person really change, if you believe the three fair questions?',o:['1.0','1.5','2.0'],a:'1.0',yes:'The fair questions agree with each other: +1.',no:'What do the first three questions say?'},{q:'So how much of the 1.5 is false?',o:['Nothing','1.0','0.5'],a:'0.5',yes:'A third of the growth comes from one question that changed its meaning.',no:'Take the real change away from the 1.5.'}]},
{k:'math',pic:'threerulers',h:'What has to stay the same?',t:'<p>It’s the formula from Level 4, now with a small t for time. Look closely where there is <strong>no</strong> t.</p>',
 f:`y<sub>t</sub> = ${sy('t','τ')} + ${sy('l','λ')} · ${sy('x','ξ<sub>t</sub>')} + ${sy('e','ε<sub>t</sub>')}`,
 y:{t:['τ is the intercept of the question','It has no t: it must be the same at every time. Otherwise, a question alone can create growth.'],l:['λ is the loading','No t here either. One step more stress has to change the answer by the same amount every time.'],x:['ξ<sub>t</sub> is the hidden stress at time t','This is what may change. It’s what you’re interested in!'],e:['ε<sub>t</sub> is what is left over','It may change, too. And it has a memory: Mia always reads question 2 in her own way. So the leftovers of the <strong>same</strong> question go together over time, and the model has to know this.']},
 et:'4 questions, 3 times, tested step by step',ex:['1. Same pattern at all times: χ² = 44, df = 39.','2. Same loadings: χ² = 49, df = 45. It rises by 5 for 6 df, p = .54. Fine.','3. Same intercepts: χ² = 70, df = 51. It rises by 21 for 6 df, p = .002. A question has changed!','Let the “I cry” question have its own intercept each time: χ² = 53, df = 49. Compared with step 2, that’s 4 for 4 df, p = .41. Fine again.','These are the same steps as in Level 4: configural, metric and scalar.'],
 hood:['And where is the growth?','It comes on top. Once the ruler is fair, you have a hidden stress for each time, without noise. Then you put a start and a speed behind these hidden values: factors behind factors! This is called a curve-of-factors or second-order growth model. One detail: a hidden factor has no natural zero. So you set the average stress at the first time to 0, and all growth is counted from there.']},
{k:'sort',pic:'people',h:'Real change or a new ruler?',t:'<p>What is the more likely reason?</p>',bins:['The people changed','The ruler changed'],hint:['All questions move together.','One question moves alone, or the scale means something new.'],
 cards:[['After a therapy, people worry less, sleep better and feel calmer',0,'Everything moves in the same direction. That’s what real change looks like.'],['During a lockdown, “I meet friends often” drops. All other questions about happiness stay the same',1,'Nobody could meet friends. The question no longer tells you how happy people are.'],['After a course on stress, people know better what stress is, and rate the same week more strictly',1,'Their inner scale has moved. This is called a response shift.'],['In spring, all questions about mood go up a little',0,'They move together, so the mood itself has probably changed.']],
 after:word('This is the whole model',topNet()+'At the top: growth. In the middle: the hidden stress at three times. At the bottom: the questions, with the same loadings and intercepts each time.')},
{k:'ask',id:'q1',name:'Know what must stay',pic:'threerulers',h:'You want to compare the average hidden stress in three years. What has to be the same every year?',o:[
 ['The average stress',0,'If it had to be the same, there would be no change to find.'],
 ['The noise of each question',0,'It may differ from year to year. That doesn’t create a false change.'],
 ['The loadings and the intercepts',1,'Then a point on the scale means the same every year.']],
 v:{pic:'threerulers',h:'What may differ from year to year without a problem?',o:[
 ['The hidden factor and the noise',1,'The factor is what you want to see change. The noise doesn’t fake a change in the average.'],
 ['The intercepts',0,'Then a question can go up although the stress is the same.'],
 ['The loadings',0,'Then one step of stress would mean something else each year.']]}},
{k:'ask',id:'q2',name:'Expect a memory',pic:'people',h:'Tom always agrees a bit too much with “I sleep badly”, because his street is loud. You ask him three times. What do you expect?',o:[
 ['His leftover for this question is similar every time',1,'So you let the leftovers of the same question go together over time.'],
 ['His leftovers are pure luck',0,'The loud street is there every year.'],
 ['His hidden stress must be higher',0,'The other questions don’t say so. It’s only about this one.']],
 v:{pic:'threerulers',h:'You forget to link the leftovers of the same question over time. What can happen?',o:[
 ['The hidden factor disappears',0,'It’s still there. But something else is missing in the model.'],
 ['The model fits badly, although the ruler is fine',1,'The same question is more alike over time than the model expects.'],
 ['Nothing, they are only noise',0,'They are noise with a memory. The real matrix shows it.']]}},
{k:'ask',id:'q3',name:'Repair a ruler',pic:'threerulers',h:'One of six questions changed its meaning between the years. What is a good solution?',o:[
 ['Use only the year in which it worked',0,'Then you can’t study any change.'],
 ['Let this question have its own intercept each year, and say so',1,'The other five connect the years. That’s partial invariance, as in Level 4.'],
 ['Ignore it, five questions are fine',0,'If you ignore it, it can still create false growth in the average.']],
 v:{pic:'threerulers',h:'In the third year, you change the answers from a 5-point to a 7-point scale. What is the problem?',o:[
 ['There is none, more points are more exact',0,'But is a 5 in year three the same as a 5 in year two?'],
 ['People will answer more slowly',0,'Perhaps. But the real problem is about comparing the years.'],
 ['You can’t tell a change in people from the change of the scale',1,'You made a new ruler in the middle of the study. Keep it the same from the start!']]}},
{k:'ask',id:'q4',name:'See why one question isn’t enough',pic:'people',h:'Every year, you ask one single question: “How stressed are you?” Can you check if its meaning has changed?',o:[
 ['Yes, if there are enough people',0,'Even with a million people, you have nothing to compare it with.'],
 ['No, you need several questions to compare',1,'You only notice that a question moves alone if there are others that don’t.'],
 ['It isn’t necessary with one question',0,'One question can change its meaning, too. You just won’t notice.']],
 v:{pic:'threerulers',h:'What do you gain if you model the growth of a hidden factor instead of the growth of an average score?',o:[
 ['The noise is taken out, and you can check the ruler',1,'That’s why it’s worth the extra work.'],
 ['You need fewer people',0,'A larger model usually needs more people, not fewer.'],
 ['You no longer have to think about time',0,'Time is still in there, in the loadings of the speed.']]}}
],end:{h:'You can check a ruler over time',t:'<p>Before you talk about change, make sure that the questions still mean the same: the same <strong>loadings</strong> and <strong>intercepts</strong> at every time. The leftovers of the same question may go together. Then put start and speed on top of the hidden factor.</p>',
 paper:['Longitudinal scalar invariance was supported, so we estimated a second-order latent growth model of depressive symptoms.','“Longitudinal scalar” means: same loadings and intercepts at all times. “Second-order” means: growth on top of a hidden factor.']}});

// ---------- Two things growing together ----------
const PAIR=[{m:[1.2,1.9,3.3,3.8,5],w:0,t:'They grow together',y:'The person with the steepest line on the left also has the steepest line on the right. r = .99.'},{m:[2,5,3,1,4],w:1,t:'No link',y:'Everyone sleeps better over time, and everyone’s mood gets better. But who improves faster in one says nothing about the other. r = .00.'},{m:[4.8,4.2,2.7,2.1,1.2],w:2,t:'The other way round',y:'Those who gain the most sleep gain the least in mood. r = −.99.'}];
const twoPic=q=>{const w=340,h=216,P=(x0,title,v)=>{const X=k=>x0+k*118,Y=y=>h-36-y*26;return`<path d="M${x0-6} 28V${h-30}H${x0+140}" fill="none" stroke="#2a1813" stroke-width="2"/><text x="${x0+66}" y="18" text-anchor="middle">${title}</text><text x="${x0+66}" y="${h-10}" text-anchor="middle">Time</text>`+v.map((k,i)=>`<path d="M${X(0)} ${Y(.3)}L${X(1)} ${Y(.3+k)}" stroke="${INK}" stroke-width="6.5"/><path d="M${X(0)} ${Y(.3)}L${X(1)} ${Y(.3+k)}" stroke="${HUE[i]}" stroke-width="4"/>`).join('')+v.map((k,i)=>`<rect x="${X(1)-1}" y="${Y(.3+k)-7}" width="15" height="15" fill="${HUE[i]}" stroke="${INK}" stroke-width="2.5"/>`).join('')};return`<div class="plot"><svg viewBox="0 0 ${w} ${h}" role="img" aria-label="Growth lines of five people for sleep and for mood. Steepness for sleep: 1 to 5. For mood, in the same order: ${q.m.join(', ')}.">${P(18,'Sleep',[1,2,3,4,5])}${P(190,'Mood',q.m)}</svg></div>`};
const fourNet=v=>net({h:190,n:{a:['Start of|sleep',76,42,{oval:1}],b:['Speed of|sleep',264,42,{oval:1,on:1}],c:['Start of|mood',76,148,{oval:1}],d:['Speed of|mood',264,148,{oval:1,on:1}]},a:[['a','c',{both:1,t:'.30',c:GRAY}],['b','d',{both:1,t:v,c:'#a84a28',w:4}],['a','b',{both:1,c:GRAY,t:'−.20'}],['c','d',{both:1,c:GRAY,t:'−.10'}]]});
LessonKit.add({id:'parallel',title:'Two things growing together',scene:LessonKit.scene('twinvines'),custom:{
 twincurves:{ok:(K,s)=>(K.st(s).n||0)>=PAIR.length,
  html(K,s){const c=K.st(s),n=c.n||0,sh=c.show,q=PAIR[n-(sh?1:0)];return(sh?'':`<p class="tag">Study ${n+1}: do the two <strong>speeds</strong> go together?</p>`)+twoPic(q)+'<p class="note">Each color is one person. All lines begin at the same point, so that you can compare how steep they are.</p>'+(sh?'':chips(['Yes','No link','The opposite'].map((t,i)=>chip(`data-r="${i}"`,t)),'sm'))+(c.say?K.fb(...c.say):'')+(sh&&n<PAIR.length?chips([chip('data-new="1"','Next study')]):'')},
  click(K,d,s){const c=K.st(s),n=c.n||0;if(d.new){c.show=0;c.say=null;return'[data-r="0"]'}if(d.r===undefined)return false;const q=PAIR[n];if(+d.r===q.w){c.n=n+1;c.show=1;c.say=[1,q.t,q.y];return c.n<PAIR.length?'[data-new]':0}c.say=[0,'Look again','Find the steepest line on the left (purple). How steep is the same color on the right? Then do the same with the flattest one (blue).'];return`[data-r="${d.r}"]`}}},STEPS:[
{k:'intro',pic:'twinvines',h:'Two things growing together',t:'<p>Over a year, some people start to sleep better, and some people’s mood gets better. Are they the <strong>same</strong> people?</p><p>With growth factors, you can ask this directly. Sleep has a start and a speed, and so does mood. Then you look at how these four hidden factors go together. In the picture, each pot is one person, with a vine for sleep (the moon) and a vine for mood (the smiley).</p>',go:'Compare the lines'},
{k:'twincurves',pic:'twinvines',h:'Who improves faster?',t:'<p>Three studies, each with five people.</p>'},
{k:'fill',pic:'twinvines',h:'Work out the link',t:'<p>The model gives you the variances of both speeds and their covariance. You know how to turn this into a correlation.</p>',
 show:(v,n)=>fourNet(v[1]??'?')+tbl(['Speeds','Sleep','Mood'],[['Sleep','0.04','0.03'],['Mood','0.03','0.09']],n===1?[0,2]:null),
 tasks:[{q:'First, the lower part: √(0.04 · 0.09)',o:['0.06','0.13','0.0036'],a:'0.06',yes:'0.2 · 0.3 = 0.06. These are the two standard deviations.',no:'Take the root of each: √0.04 = 0.2 and √0.09 = 0.3. Then multiply.'},{q:'Now the correlation: 0.03 / 0.06',o:['2.00','.03','.50'],a:'.50',yes:'People who improve faster in sleep tend to improve faster in mood.',no:'Half of 0.06 is 0.03.'},{q:'The two starts correlate at .30. What does that mean?',o:['Sleep comes first','Good sleepers start in a better mood','Sleep improves by .30'],a:'Good sleepers start in a better mood',yes:'This one is about the first day. It says nothing about change.',no:'It links the two starts. So it’s about differences between people on the first day.'}]},
{k:'math',pic:'twinvines',h:'Two growth models, linked',t:'<p>Each thing has its own growth model. The links are between the hidden factors.</p>',
 f:`r = ${fr(sy('c','ψ<sub>GH</sub>'),rt(`${sy('g','ψ<sub>G</sub>')} · ${sy('h','ψ<sub>H</sub>')}`))}`,
 y:{c:['ψ<sub>GH</sub> is the covariance of the two speeds','Above 0: who gets better faster in one also gets better faster in the other.'],g:['ψ<sub>G</sub> is the variance of the first speed','How much people differ in how fast their sleep changes.'],h:['ψ<sub>H</sub> is the variance of the second speed','How much they differ in how fast their mood changes.']},
 et:'Why not simply subtract the first value from the last?',ex:['For each person: change in sleep = last − first, and the same for mood. Then correlate the two.','But both values contain noise, so the difference contains it twice.','Say that half of the differences between people in each change score is noise. Then a true correlation of .50 shrinks to .50 · √(.5 · .5) = .25.','The growth model takes the noise out, so it can find the .50.'],
 hood:['What if everybody changes in the same way?','Then you can’t correlate anything. A correlation between speeds needs people who <strong>differ</strong> in their speed. If the variance of a speed is close to 0, its correlations jump around wildly or go above 1. So look at the variances first. And remember that the zero of time matters for everything that contains a start.']},
{k:'sort',pic:'twinvines',h:'What can you say now?',t:'<p>The two speeds correlate at .50. Which sentences follow from it?</p>',bins:['Follows','Doesn’t follow'],hint:['It only says that the two changes go together.','It says more than a correlation can.'],
 cards:[['People whose sleep improves faster also tend to improve faster in mood',0,'That’s exactly what the .50 means.'],['Better sleep causes a better mood',1,'Mood could also improve sleep. Or something else helps with both, like a new job.'],['First the sleep got better, and then the mood followed',1,'Both lines run at the same time. The model doesn’t say which one was first.'],['Someone whose sleep improves more slowly than average will probably improve more slowly in mood, too',0,'It’s the same sentence from the other side.']],
 after:word('Which one comes first?','For this, you need another kind of model. It asks: if my sleep is worse than usual this month, is my mood worse <strong>next</strong> month? That’s Level 9.')},
{k:'ask',id:'q1',name:'Correlate two speeds',pic:'twinvines',h:'The speeds have variances of 0.01 and 0.16, and a covariance of 0.02. How strongly do they correlate?',o:[
 ['.02',0,'That’s the covariance. Divide it by √(0.01 · 0.16).'],
 ['.50',1,'√(0.01 · 0.16) = 0.1 · 0.4 = 0.04, and 0.02 / 0.04 = .50.'],
 ['.80',0,'Try again: 0.1 · 0.4 = 0.04. How often does it fit into 0.02?']],
 v:{pic:'twinvines',h:'The variance of one speed is almost 0. What does that mean for its correlation with another speed?',o:[
 ['It must be 0',0,'It could be anything. There are hardly any differences to correlate.'],
 ['It must be very strong',0,'The model may even say so, but you shouldn’t believe it.'],
 ['You can’t trust it',1,'If everyone changes at the same speed, there is nothing that could go together.']]}},
{k:'ask',id:'q2',name:'Separate averages from links',pic:'twinvines',h:'Over a year, sleep and mood both get better <strong>on average</strong>. The speeds correlate at 0. Is that possible?',o:[
 ['No, both go up, so they must be linked',0,'The averages are about everyone. The correlation is about who is faster than others.'],
 ['Yes, you saw it in Study 2',1,'Everyone improved in both. But the fastest in one weren’t the fastest in the other.'],
 ['Only if someone made a mistake',0,'It’s quite common. Spring may help everyone a bit, for example.']],
 v:{pic:'twinvines',h:'On average, nothing changes in sleep or mood. Can the speeds still correlate?',o:[
 ['Yes, if some people go up in both and others go down in both',1,'The average change is 0, but people differ, and their changes go together.'],
 ['No, without change there is nothing to correlate',0,'The average is 0, but single people can still go up or down.'],
 ['Only with more than 1,000 people',0,'The size of the sample isn’t the point here.']]}},
{k:'ask',id:'q3',name:'Stay honest about causes',pic:'twinvines',h:'Children who grow faster in reading also grow faster in math. Which explanation is possible?',o:[
 ['Only that reading helps with math',0,'It’s possible, but not the only explanation.'],
 ['Only that math helps with reading',0,'It’s possible, but not the only explanation.'],
 ['Any of them, or something else like a good teacher',1,'The model shows that they grow together. It doesn’t show why.']],
 v:{pic:'people',h:'The speeds of sleep and mood correlate at .60. Will Mia be in a better mood on days when she sleeps longer than usual?',o:[
 ['Yes, .60 is strong',0,'The .60 compares people and their long-term change. It’s not about single days.'],
 ['You can’t tell from this number',1,'That would be a within effect, as in “Ups and downs within a person”.'],
 ['No, the opposite is true',0,'You can’t say that either. The number is about something else.']]}},
{k:'ask',id:'q4',name:'Read the four factors',pic:'twinvines',h:'The start of sleep and the speed of sleep correlate at −.40. The zero is at the first wave. What does it mean?',o:[
 ['People who sleep badly at first tend to improve more',1,'They have more room to improve. But part of it can also be luck in the first wave, if the model is too simple.'],
 ['Sleep gets worse on average',0,'That would be in the average of the speed, not in this correlation.'],
 ['Sleep and mood are not linked',0,'This number is only about sleep.']],
 v:{pic:'twinvines',h:'The starts of sleep and mood correlate at .60, and the speeds at .05. What do you see?',o:[
 ['Sleep and mood have nothing to do with each other',0,'Look at the starts: .60 is quite strong.'],
 ['Sleep and mood change together',0,'Then the speeds would correlate more strongly.'],
 ['Good sleepers are in a better mood, but the changes hardly go together',1,'There is a link between people, but not between their long-term changes.']]}}
],end:{h:'You can link two growth lines',t:'<p>If you model two things at once, you can ask if their <strong>speeds</strong> go together: do people who change faster in one also change faster in the other? It’s about differences between people. It doesn’t tell you what comes first, or what causes what.</p>',
 paper:['In a parallel process growth model, the slopes of sleep quality and positive affect were correlated (r = .50, p = .003).','“Parallel process” means two growth models side by side. The authors may say that the changes go together, but not that sleep improves mood.']}});

// ---------- Growth inside clusters ----------
const ORDER=['Day','Diary','Person'],RED9='#a84a28',reactPic=k=>{const p=chart({x:[-.35,1.35],y:[0,.27],h:216,yt:[0,.1,.2],yl:'Bad mood'}),D=[[.053,.185],[.054,.223]],X=i=>p.X(i);return p.svg(D.slice(0,k).map(([a,b],i)=>`<path d="M${X(i)-26} ${p.Y(a)}L${X(i)+26} ${p.Y(b)}" stroke="${INK}" stroke-width="7"/><path d="M${X(i)-26} ${p.Y(a)}L${X(i)+26} ${p.Y(b)}" stroke="${i?RED:GOLD}" stroke-width="4"/><g transform="translate(${X(i)-26} ${p.Y(a)})">${U.dot(0,0,BLUE)}</g><g transform="translate(${X(i)+26} ${p.Y(b)})">${U.dot(0,0,RED9)}</g><text x="${X(i)}" y="${p.Y(b)-14}" text-anchor="middle" style="font-size:20px">+${['0.13','0.17'][i]}</text>`).join('')+`<text x="${X(0)}" y="${p.Y(0)+19}" text-anchor="middle">First diary</text><text x="${X(1)}" y="${p.Y(0)+19}" text-anchor="middle">9 years later</text>`,k<1?'An empty chart for the bad mood in two diaries':k<2?'In the first diary, bad mood is 0.05 on calm days and 0.13 higher on stressful days':'In the first diary, a stressful day adds 0.13 to the bad mood. Nine years later, it adds 0.17.')};
LessonKit.add({id:'growclusters',title:'Growth inside clusters',scene:LessonKit.scene('diaries'),custom:{
 burststudy:{ok:(K,s)=>(K.st(s).p||0)>3,
  html(K,s){const c=K.st(s),p=c.p||0,o=c.o||[];
   return(p<1?`<p class="tag">What is inside what? Tap from the inside to the outside.</p>${chips([1,2,0].map(i=>chip(`data-l="${i}"`,ORDER[i],o.includes(i))),'sm')}${o.length?`<p class="note">${o.map(i=>ORDER[i]).join(' → ')}</p>`:''}`:reactPic(Math.min(2,p-1))+(p<2?chips([chip('data-l="d"','Ask for 8 days')]):p<3?chips([chip('data-l="y"','Wait 9 years and ask again')]):p<4?`<p class="tag">What has grown in these nine years?</p>${chips(['The number of stressful days','The bad mood in general','The reaction to stress'].map((t,i)=>chip(`data-l="q${i}"`,t)),'sm')}`:''))+(c.say?K.fb(...c.say):'')+(p>1?'<p class="note">Blue: calm days. Red: stressful days. Bad mood goes from 0 to 4.</p>':'')},
  mount(K,root,s){K.S.c.burst=K.st(s).p||0;K.paint()},
  click(K,d,s){if(!d.l)return false;const c=K.st(s),l=d.l,p=c.p||0;
   if(p<1){const o=c.o||[],i=+l;if(o.includes(i))return`[data-l="${l}"]`;if(i!==o.length){c.say=[0,'Not yet',o.length?'A person fills in more than one diary. So what is inside the person?':'What is the smallest piece? Each diary has 8 of them.'];return`[data-l="${l}"]`}c.o=[...o,i];c.say=null;if(c.o.length>2){c.p=1;c.say=[1,'Three levels','Days are inside a diary week, and the two diaries are inside a person.'];return'[data-l=d]'}return`[data-l="${l}"]`}
   if(l==='d'){c.p=2;c.say=[1,'The first diary','On stressful days, people are in a worse mood: +0.13. That’s the reaction to stress, a slope within the person.'];return'[data-l=y]'}
   if(l==='y'){c.p=3;c.say=null;return'[data-l=q0]'}
   if(l==='q2'){c.p=4;c.say=[1,'A slope has grown','On calm days, the mood is the same as before. But a stressful day now hurts more: +0.17 instead of +0.13. So it’s not a <strong>level</strong> that grew, but an <strong>effect</strong>.'];return 0}
   c.say=[0,'Look at the chart',l==='q0'?'The chart doesn’t count the stressful days. It shows how the mood on such days differs from calm days.':'Compare the two blue dots. On calm days, the mood is almost the same as nine years ago.'];return`[data-l="${l}"]`}}},STEPS:[
{k:'intro',pic:'diaries',h:'Growth inside clusters',t:'<p>So far, heights and moods could grow. But can an <strong>effect</strong> grow, too?</p><p>A real study asked 2,485 people about their stress and their mood. They kept a diary for 8 days, and 793 of them did it twice, nine years apart. So there are days, inside diaries, inside people.</p>',go:'Build the study'},
{k:'burststudy',pic:'diaries',h:'Build it step by step',t:'<p>A short, intense series of days is called a <strong>burst</strong>. This study has two of them.</p>'},
{k:'fill',pic:'diaries',h:'Everyone has their own change',t:'<p>0.13 and 0.17 are only averages. Each person has their own reaction to stress, and their own change.</p>',
 show:(v,n)=>tbl(['Reaction','First diary','9 years later','Change'],[['Average','0.13','0.17',v[0]??'?'],['Mia','0.20','0.20',v[1]??'?'],['Tom','0.10','0.18','+0.08']],[[0,3],[1,3],null][n]),
 tasks:[{q:'How much has the average reaction grown?',o:['+0.04','+0.30','+0.17'],a:'+0.04',yes:'0.17 − 0.13 = 0.04. A small change, but clearly above 0 in this study.',no:'Take the first number away from the second.'},{q:'And Mia’s reaction?',o:['+0.20','+0.40','0'],a:'0',yes:'She reacts strongly, but not more than before.',no:'0.20 − 0.20.'},{q:'In the study, people whose reaction grew more were less satisfied with their lives. Who is probably less satisfied than their first diary would suggest?',o:['Mia','Tom','Both the same'],a:'Tom',yes:'Not the reaction itself was linked to satisfaction, but its <strong>change</strong>.',no:'It’s about who changed, not about who reacts most.'}],
 after:word('What makes this special?','The change of a slope is a hidden number for each person. And this hidden number predicts something else: life satisfaction. A multilevel model alone can’t draw this last arrow in one step. A multilevel SEM can.')},
{k:'math',pic:'diaries',h:'Three levels, one model',t:'<p>Read it from top to bottom: from days, to diaries, to people.</p>',long:1,
 f:`mood = … + ${sy('b','β<sub>wi</sub>')} · stress + e<br>β<sub>wi</sub> = ${sy('r','r<sub>i</sub>')} + ${sy('c','c<sub>i</sub>')} · ${sy('l','later<sub>w</sub>')} + v<sub>wi</sub><br>satisfied<sub>i</sub> = … + ${sy('g','b')} · c<sub>i</sub> + …`,
 y:{b:['β<sub>wi</sub> is the reaction of person i in diary w','How much worse the mood is on a stressful day.'],r:['r<sub>i</sub> is their reaction in the first diary','0.13 on average, but everyone has their own.'],c:['c<sub>i</sub> is the change of the reaction','0.04 on average. It’s a hidden factor, just like the speed.'],l:['later<sub>w</sub> is 0 or 1','0 in the first diary, 1 nine years later.'],g:['b is the arrow to life satisfaction','It uses the hidden change as a predictor. This is the SEM part.']},
 et:'What did the study find?',ex:['Reaction to stress in the first diary: 0.13. Change: +0.04 (SE = 0.01, p < .001).','Of all differences in bad mood, 47% were between days, 21% between diaries and 32% between people.','People whose reaction grew more than that of others were less satisfied nine years later. This held even if you know their age, their average stress and their satisfaction at the start.','The study is by Jonathan Rush and colleagues (2019). You find it on the page “Books and papers behind the lessons”.'],
 hood:['Why not do it in two steps?','You could first work out a slope for each person, write it into a table, and then use it as a predictor. Many studies do. But a slope from 8 days is a very noisy number. In step two, you would treat it as if it were exact. Then the link usually looks weaker than it is, and you are too sure of it. The multilevel SEM does both at once, so it knows how unsure each slope is. This needs a lot of data. And even here, nobody knows what comes first: a stronger reaction may lower satisfaction, or the other way round.']},
{k:'ask',id:'q1',name:'Put three levels in order',pic:'diaries',h:'Teenagers answer 5 times a day, for one week each year, over 4 years. What are the levels, from the inside to the outside?',o:[
 ['Person → year → moment',0,'That’s from the outside to the inside.'],
 ['Moment → week of the year → person',1,'Moments are inside a diary week, and the four weeks are inside a person. (You could even add days.)'],
 ['Year → moment → person',0,'Each year contains many moments, so the moments are further inside.']],
 v:{pic:'diaries',h:'200 people keep a diary for 8 days, and again for 8 days a year later. Nobody misses a day. How many rows does the long table have?',o:[
 ['1,600',0,'That’s for one diary. There are two.'],
 ['400',0,'That’s the number of diaries. Each one has 8 days.'],
 ['3,200',1,'200 · 2 · 8 = 3,200.']]}},
{k:'ask',id:'q2',name:'Spot a growing effect',pic:'diaries',h:'At 20, a coffee in the evening cost Ben 5 minutes of sleep. At 40, it costs him 30 minutes. What has grown?',o:[
 ['The effect of the coffee',1,'The same coffee now changes his sleep more. That’s a slope that grew.'],
 ['The amount of coffee',0,'It’s one coffee both times.'],
 ['His sleep',0,'We only know how much a coffee takes away from it.']],
 v:{pic:'diaries',h:'A table says: stress b = 0.13, stress × later b = 0.04 (p < .001). What does the second row tell you?',o:[
 ['There is more stress later',0,'The row isn’t about how much stress there is.'],
 ['The mood is 0.04 worse later',0,'That would be the row “later” alone.'],
 ['Stress has a stronger effect later',1,'It’s an interaction: the effect of stress depends on the time.']]}},
{k:'ask',id:'q3',name:'Count for the right question',pic:'diaries',h:'150 people fill in 2 diaries with 10 days each. You ask: are people whose reaction <strong>changed</strong> more less satisfied? How many cases do you have?',o:[
 ['3,000 days',0,'They help to measure each reaction. But each person has only one change.'],
 ['150 people',1,'One change and one satisfaction for each person.'],
 ['300 diaries',0,'You need two diaries to get one change.']],
 v:{pic:'diaries',h:'Why does each diary need several days, and not just one?',o:[
 ['To find out how someone reacts, you need calm and stressful days',1,'A slope needs at least two different values. And with more days, it gets less noisy.'],
 ['To make the study look more serious',0,'There is a better reason. Can you draw a slope with one day?'],
 ['Because one day has too few hours',0,'It’s about comparing days with each other.']]}},
{k:'ask',id:'q4',name:'Read it honestly',pic:'diaries',h:'People whose reaction to stress grew were less satisfied nine years later. What can the authors say?',o:[
 ['A stronger reaction makes people unhappy',0,'It could also be the other way round, or a third thing, like an illness.'],
 ['The change in the reaction and later satisfaction go together',1,'That’s what the model shows. The authors themselves say that the direction isn’t clear.'],
 ['Satisfied people have no stress',0,'The study is about the reaction to stress, not about how much stress people have.']],
 v:{pic:'diaries',h:'Someone takes the slope of each person from a table and uses it as if it were exact. What is the problem?',o:[
 ['There is none, a slope is a number',0,'It’s a number, but a noisy one if it comes from a few days.'],
 ['The table gets too long',0,'It gets shorter: one row for each person.'],
 ['The slopes are noisy, and the next step doesn’t know it',1,'A multilevel SEM does both steps at once, so it keeps the uncertainty.']]}}
],end:{h:'You can let an effect grow',t:'<p>With days inside diaries inside people, even a <strong>slope</strong> can change over the years. This change is a hidden number for each person. In a multilevel SEM, it can predict something else, in one single model. For such a question, the number of people counts.</p>',
 paper:['Daily stress reactivity increased across bursts (b = 0.04, SE = 0.01, p < .001), and individuals with larger increases reported lower life satisfaction.','“Stress reactivity” is the slope: how much worse the mood is on a stressful day. “Bursts” are the short diary weeks, years apart.']}});
})();
