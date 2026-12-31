// Level 4: Causes, then structural equation models
(()=>{
const U=LessonKit.ui,{fr,rt,sy,mat,one,num,lim,chips,chip,stats,slide,tbl,chart,under,line,net}=U;
const BLUE='#4d7f9e',GOLD='#f0b45a',RED='#d0562f',PALE='#b9a07a',INK='#1d1210',p2=v=>num(v,2,false);
// sliders that redraw a picture while they move: l = [[id, key], …]
const live=(K,root,c,l,draw,done,say=one)=>{for(const[id,k]of l){const e=root.querySelector('#'+id);if(!e)return;e.addEventListener('input',()=>{c[k]=Math.round(+e.value*100)/100;root.querySelector(`#${id}-v`).textContent=say(c[k]);draw()});e.addEventListener('change',done)}};
const word=U.word;

// ---------- Cause or correlation? ----------
const FATE=[[3,5],[6,7],[4,7]],STRONG=[5,6,6,7,6,5,7,6,6,6],WEAK=[2,3,3,4,3,2,4,3,3,3],CROWD=[...STRONG,...WEAK],GARD=CROWD.map((_,i)=>i<8||i===10||i===11?1:0);
const seen=w=>{const g=k=>U.mean(CROWD.map((v,i)=>v+2*w[i]).filter((_,i)=>w[i]===k));return[g(0),g(1)]};
const toss=()=>{const a=CROWD.map((_,i)=>i);for(let i=19;i;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}const w=Array(20).fill(0);a.slice(0,10).forEach(i=>w[i]=1);return w};
const crowdPic=w=>{const p=chart({x:[-.6,1.6],y:[0,10.5],h:230,yt:[2,4,6,8,10],yl:'Leaves'}),[a,b]=seen(w),n=[{},{}];return p.svg(CROWD.map((v,i)=>{const g=w[i],y=v+2*g,k=n[g][y]=(n[g][y]||0)+1;return U.dot(p.X(g)+(k%2?1:-1)*Math.ceil((k-1)/2)*15,p.Y(y),i<10?GOLD:BLUE)}).join('')+[a,b].map((m,g)=>`<path d="M${p.X(g)-52} ${p.Y(m)}h104" stroke="#a84a28" stroke-width="4"/>`).join('')+under(p,[[0,'Dry'],[1,'Watered']]),`20 plants. The dry ones have ${one(a)} leaves on average, the watered ones ${one(b)}.`)};
LessonKit.add({id:'cause',title:'Cause or correlation?',scene:LessonKit.scene('split'),custom:{
 worlds:{ok:(K,s)=>Object.keys(K.st(s)).length>2,
  html(K,s){const c=K.st(s),n=Object.keys(c).length;return tbl(['','If dry','If watered'],FATE.map((r,i)=>[`Plant ${i+1}`,...r.map((v,j)=>c[i]===undefined?`<button type="button" data-w="${i},${j}" aria-label="Plant ${i+1}: ${j?'water it':'keep it dry'}">?</button>`:c[i]===j?`<strong>${v} leaves</strong>`:'never seen')]))+(n>2?K.fb(1,'Half of the table stays empty','What water does to a plant is the difference between its two cells. But you only ever see one of them. The other one is what <strong>would have happened</strong>.'):`<p class="tag">${n?'Now the next plant.':'Tap a question mark. You can only choose once for each plant.'}</p>`)},
  click(K,d,s){if(!d.w)return false;const[i,j]=d.w.split(',').map(Number),c=K.st(s);c[i]=j;return Object.keys(c).length>2?0:'[data-w]'}},
 crowd:{ok:(K,s)=>(K.st(s).n||0)>20,
  html(K,s){const c=K.st(s),n=c.n||0,w=c.w||GARD,[a,b]=seen(w);return chips([chip('data-g="1"','The gardener chooses',!c.w),chip('data-t="1"','Toss coins',!!c.w),...(n?[chip('data-t="20"','20 more tosses')]:[])],'sm')+crowdPic(w)+'<p class="note">Yellow plants stand in a sunny spot, blue ones in a dark corner.</p>'+stats(['Difference now',one(b-a)],...(n?[['Average of all tosses',one(c.sum/n)]]:[]))
   +(n>20?K.fb(1,'The coin gets it right on average',`Water really adds 2 leaves. The gardener mostly watered plants in the sun, so it looked like ${one(seen(GARD)[1]-seen(GARD)[0])}. A single toss can miss, but the coin doesn’t favor anyone.`):`<p class="tag">${n?'One toss can miss. Toss some more.':'Where are the yellow plants? Now let a coin decide.'}</p>`)},
  click(K,d,s){const c=K.st(s);if(d.g){c.w=0;return'[data-g]'}if(!d.t)return false;for(let i=0;i<+d.t;i++){c.w=toss();const[a,b]=seen(c.w);c.sum=(c.sum||0)+b-a;c.n=(c.n||0)+1}return`[data-t="${d.t}"]`}}},STEPS:[
{k:'intro',pic:'split',h:'Cause or correlation?',t:'<p>Watered plants have more leaves. Does the water cause that?</p><p>“Cause” means: if you <strong>changed</strong> the water, the leaves would change, too. So you would have to see the same plant twice, once with water and once without, at the same time.</p>',go:'Try it'},
{k:'worlds',pic:'split',h:'One plant, two worlds',t:'<p>Decide for each plant: keep it dry, or water it?</p>'},
{k:'crowd',pic:'split',h:'Who decides?',t:'<p>With many plants, you can compare averages. But it matters a lot who gets the water.</p>'},
{k:'math',pic:'split',h:'What an effect is',t:'<p>You can’t see the effect on one plant. But you can find the effect <strong>on average</strong>.</p>',
 f:`effect = ${sy('a','average of Y<sup>1</sup>')} − ${sy('b','average of Y<sup>0</sup>')}`,long:1,
 y:{a:['Y<sup>1</sup> is the outcome with treatment','The leaves that all plants would have if you watered every one of them.'],b:['Y<sup>0</sup> is the outcome without it','The leaves that the same plants would have if you watered none of them.']},
 et:'Four plants, and a gardener who picks',ex:['Imagine you could see everything. Dry: 6, 6, 3 and 3 leaves. Watered: 8, 8, 5 and 5.','The effect is 2 for each plant, so it is 2 on average.','The gardener waters the two strong plants. You see 8 and 8, and 3 and 3 for the dry ones.','That looks like 8 − 3 = 5. It is 2 from the water and 3 from the better plants.','With a coin, strong and weak plants end up in both groups. So on average, the difference is 2.'],
 hood:['What do you have to assume?','Three things. The groups would be alike without the treatment: a coin takes care of that. Everyone could have ended up in either group. And “water” means the same thing for all plants. If you can’t toss a coin, you have to make a good case for each of them. The next two lessons help you with the first one.']},
{k:'ask',id:'q1',name:'Say what a cause is',pic:'split',h:'“Sleep improves memory.” What does this sentence claim?',o:[
 ['People who sleep more have a better memory',0,'That only says that the two go together. A cause claims more.'],
 ['If people slept more, their memory would get better',1,'A cause is about change: change one thing, and the other one changes, too.'],
 ['Everyone with a good memory sleeps a lot',0,'A cause doesn’t have to work for everyone, and this only describes who goes with what.']],
 v:{pic:'split',h:'The rooster crows every morning before the sun rises. How would you test if it causes the sunrise?',o:[
 ['Count how often both happen',0,'They always go together. That still doesn’t make the rooster the cause.'],
 ['Check which one comes first',0,'The rooster comes first, but that isn’t enough.'],
 ['Keep the rooster quiet and see if the sun still rises',1,'Change the supposed cause and see what happens. The sun won’t mind.']]}},
{k:'ask',id:'q2',name:'Know what a coin does',pic:'people',h:'Why do researchers let chance decide who gets the therapy?',o:[
 ['So that both groups are alike on average, even in things nobody measured',1,'This is called random assignment. It’s the strongest tool there is for finding causes.'],
 ['So that both groups are exactly the same',0,'They are only alike on average. In small groups, luck can still make them differ.'],
 ['Because it’s fairer to the people',0,'Maybe, but the main reason is that no hidden difference can sneak in.']],
 v:{pic:'people',h:'You toss a coin for 10 people. By luck, all the young ones get the therapy. What helps most?',o:[
 ['Swap people until it looks right',0,'Then you decide again, and hidden differences can sneak in.'],
 ['More people',1,'The larger the groups, the more alike they become. You can also hold age constant, as in Level 3.'],
 ['Nothing, the study is lost',0,'Luck is part of every study. The standard error already includes it.']]}},
{k:'ask',id:'q3',name:'Look for another story',pic:'people',h:'People who take vitamins are healthier than people who don’t. What is a good explanation, apart from the vitamins?',o:[
 ['There is none, the difference is real',0,'The difference can be real without coming from the vitamins.'],
 ['The study must be wrong',0,'It may be fine. The question is what the difference means.'],
 ['People who care about their health also take vitamins',1,'They may also sleep more and smoke less. They chose the vitamins themselves, just like the gardener chose the plants.']],
 v:{pic:'people',h:'Which study could show that vitamins make people healthier?',o:[
 ['One that asks 100,000 people about vitamins and health',0,'A huge sample makes luck smaller. It doesn’t change who chooses to take vitamins.'],
 ['One that gives vitamins or empty pills by chance',1,'Now chance decides, not the people. The empty pills make sure that nobody knows what they got.'],
 ['One that asks people if vitamins helped them',0,'They can’t know what would have happened without the vitamins.']]}},
{k:'ask',id:'q4',name:'Go on without a coin',pic:'people',h:'You can’t make people smoke by tossing a coin. Can you still learn something about its effect?',o:[
 ['No, without a coin you can only describe',0,'That’s too strict. Most of what we know about smoking came without a coin.'],
 ['Yes, if you think hard about what else could be behind it',1,'You need a clear idea of what causes what, and you have to say what you assume. That’s what the next lessons are about.'],
 ['Yes, a small p-value is enough',0,'A p-value is about luck. It doesn’t tell you who chose to smoke, or why.']],
 v:{pic:'people',h:'A therapy raises mood by 2 points on average. What do you know about one single person?',o:[
 ['The therapy raises their mood by 2 points',0,'2 is only the average. For some people it may be 5, for others 0 or even less.'],
 ['The therapy will help them at least a bit',0,'You can’t know that. An average can hide people who get no help at all.'],
 ['Not much, because the effect can differ from person to person',1,'You never see what would have happened to this person otherwise.']]}}
],end:{h:'You know what a cause is',t:'<p>A <strong>cause</strong> means: change it, and the outcome changes. You never see both versions of the same person. With <strong>random assignment</strong>, groups are alike on average, so you can find the average effect.</p>',
 paper:['Participants were randomly assigned to the therapy group or to a waiting list.','“Randomly assigned” is the key word. It tells you that chance decided, not the people and not the researchers.']}});

// ---------- Confounders, mediators, colliders ----------
const TALES=[{s:'Sunny days make people buy more ice cream, and they also bring more sunburn.',n:['Ice cream','Sunny day','Sunburn'],w:['out','out'],t:'Sunny day is a confounder',y:'It causes both. So ice cream and sunburn go together, although neither one causes the other. This shape is also called a <strong>fork</strong>.'},{s:'Exercise helps people sleep, and good sleep lifts their mood.',n:['Exercise','Sleep','Mood'],w:['in','out'],t:'Sleep is a mediator',y:'It passes the effect on. Exercise works <strong>through</strong> sleep. This shape is also called a <strong>chain</strong>.'},{s:'The lawn gets wet if it rains, and it gets wet if the sprinkler is on.',n:['Rain','Wet lawn','Sprinkler'],w:['in','in'],t:'Wet lawn is a collider',y:'Two arrows run into it. Rain and the sprinkler have nothing to do with each other, they only have a <strong>common result</strong>.'}];
const tale=(q,e)=>net({h:168,n:{a:[q.n[0],58,128],m:[q.n[1],170,36],b:[q.n[2],282,128]},a:[e[0]==='in'?['a','m']:e[0]?['m','a']:['a','m',{none:1,dash:'5 6',c:PALE}],e[1]==='in'?['b','m']:e[1]?['m','b']:['m','b',{none:1,dash:'5 6',c:PALE}]]});
LessonKit.add({id:'threearrows',title:'Confounders, mediators, colliders',scene:LessonKit.scene('signs'),custom:{
 draw:{ok:(K,s)=>(K.st(s).n||0)>=TALES.length,
  html(K,s){const c=K.st(s),n=c.n||0,sh=c.show,q=TALES[n-(sh?1:0)],e=sh?q.w:c.e||[0,0];return`<p class="tag">${q.s}</p>`+tale(q,e)+(sh?'':chips([chip('data-e="0"','Turn the left arrow'),chip('data-e="1"','Turn the right arrow'),...(e[0]&&e[1]?[chip('data-ok="1"','Check my drawing')]:[])]))+(c.say?K.fb(c.say[0],...c.say.slice(1)):'')+(sh&&n<TALES.length?chips([chip('data-new="1"','Next story')]):'')},
  click(K,d,s){const c=K.st(s),q=TALES[c.n||0];if(d.new){c.show=0;c.say=0;c.e=[0,0];return'[data-e="0"]'}if(d.e){c.e=[...(c.e||[0,0])];c.e[+d.e]=c.e[+d.e]==='in'?'out':'in';c.say=0;return`[data-e="${d.e}"]`}if(!d.ok)return false;
   if(c.e.join()===q.w.join()){c.n=(c.n||0)+1;c.show=1;c.say=[1,q.t,q.y];return c.n<TALES.length?'[data-new]':0}const i=c.e[0]===q.w[0]?1:0,[f,t]=c.e[i]==='in'?[q.n[i*2],q.n[1]]:[q.n[1],q.n[i*2]];c.say=[0,'Not quite',`Your drawing says that “${f}” causes “${t}”. Read the story again: is it the other way round?`];return'[data-ok]'}}},STEPS:[
{k:'intro',pic:'signs',h:'Three little patterns',t:'<p>To think about causes, draw them. An arrow from A to B means: if you changed A, B would change.</p><p>With three things, there are three patterns you need to know. Most mix-ups in research come from confusing them.</p>',go:'Draw some arrows'},
{k:'draw',pic:'signs',h:'Turn a story into arrows',t:'<p>Which way do the arrows point? Turn them until they fit the story.</p>'},
{k:'sort',pic:'signs',h:'Who is in the middle?',t:'<p>Name the role of the thing in quotation marks.</p>',bins:['Confounder','Mediator','Collider'],hint:['It comes first and causes both of the others.','It lies between the two and passes the effect on.','It comes last. Both of the others lead to it.'],
 cards:[['“Age”, if you ask why children with larger feet read better',0,'Age makes feet grow, and it makes children better readers.'],['“Being in the final”, which you reach through talent or through luck',2,'Talent and luck both lead to the final. They don’t cause each other.'],['“Blood pressure”: a drug lowers it, and this prevents strokes',1,'The drug works through the blood pressure.'],['“Warm weather”, if you ask why heating costs go down when more people swim',0,'It lowers the heating costs and brings people to the lake.'],['“Skipping class”: anxiety makes students stay home, and then their grades drop',1,'Part of what anxiety does to grades goes through the missed classes.']]},
{k:'math',pic:'signs',h:'What you see in the data',t:'<p>Here is why the patterns matter. Do A and B correlate? And what happens if you hold the middle one constant?</p>',
 f:`A ← ${sy('C','C')} → B<br>A → ${sy('M','M')} → B<br>A → ${sy('K','K')} ← B`,
 y:{C:['Confounder: A and B correlate','Hold C constant, and the correlation is gone. Among days with the same weather, ice cream tells you nothing about sunburn.'],M:['Mediator: A and B correlate','Hold M constant, and the correlation is gone, too. But this time you have removed a real effect.'],K:['Collider: A and B don’t correlate','Hold K constant, and a correlation <strong>appears</strong> out of nowhere.']},
 et:'With arrows of .6 and .5',ex:['Confounder: r between A and B is .6 · .5 = .30. With C held constant, it is 0.','Mediator: r is .6 · .5 = .30 as well. With M held constant, it is 0.','So the data alone can’t tell these two apart!','Collider: r is 0. With K held constant, it is −.43.','The lawn is wet, and it hasn’t rained? Then the sprinkler must have been on. That’s where the −.43 comes from.'],
 hood:['What does a missing arrow say?','A lot! Drawing no arrow between A and B claims that neither one causes the other directly. That’s a stronger claim than drawing one, because an arrow may be weak or strong. These drawings are called DAGs: directed acyclic graphs. “Directed” means that arrows have a direction. “Acyclic” means that you can’t walk along them in a circle.']},
{k:'ask',id:'q1',name:'Name the middle one',pic:'signs',h:'Poverty leads to bad housing, and bad housing makes people ill. What is bad housing here?',o:[
 ['A collider',0,'For that, both arrows would have to run into it. But one of them leaves it.'],
 ['A confounder',0,'A confounder causes both of the others. But housing doesn’t cause poverty here.'],
 ['A mediator',1,'Poverty → bad housing → illness. It passes the effect on.']],
 v:{pic:'signs',h:'Rich parents can pay for good schools, and they can also pay for good doctors. So good schools and good health go together. What is the money?',o:[
 ['A confounder',1,'Good school ← money → good health. It causes both.'],
 ['A mediator',0,'It would have to lie between school and health. But it comes before both of them.'],
 ['A collider',0,'It would have to be caused by school and health. It’s the other way round.']]}},
{k:'ask',id:'q2',name:'Know the limits of data',pic:'signs',h:'A and B correlate with .30. Once you hold a third thing constant, the correlation is gone. What is this third thing?',o:[
 ['A confounder',0,'It could be, but a mediator gives you exactly the same numbers.'],
 ['A confounder or a mediator, the numbers can’t tell',1,'You need to know what causes what. No statistical test can decide this for you.'],
 ['A collider',0,'With a collider, the correlation would appear, not disappear.']],
 v:{pic:'signs',h:'Which pattern leaves A and B uncorrelated, as long as you don’t touch the middle one?',o:[
 ['A ← C → B',0,'Here, C makes A and B go together.'],
 ['A → M → B',0,'Here, A works on B through M, so they go together.'],
 ['A → K ← B',1,'Two separate causes of the same thing. They only get mixed up if you hold K constant.']]}},
{k:'ask',id:'q3',name:'Read an arrow',pic:'signs',h:'What does the arrow “noise → stress” claim?',o:[
 ['Noise and stress go together',0,'A line without a head could say that. The arrow claims more.'],
 ['If there were less noise, people would have less stress',1,'An arrow is a claim about what would happen if you changed something.'],
 ['Noise is the only cause of stress',0,'There can be many other causes, drawn or not.']],
 v:{pic:'signs',h:'There is no arrow between “shoe size” and “income” in a drawing. What does that say?',o:[
 ['Nobody has tested it yet',0,'In a DAG, leaving out an arrow is a claim, not a question mark.'],
 ['Shoe size and income can’t correlate',0,'They could, for example because children have small feet and no income.'],
 ['Neither one causes the other directly',1,'They could still go together because of something else in the drawing.']]}},
{k:'ask',id:'q4',name:'Use the clock',pic:'signs',h:'Someone was ill as a child. As an adult, they earn little. Could the low income have caused the illness?',o:[
 ['Yes, both are possible',0,'The illness came many years before. Causes have to come first.'],
 ['No, a cause has to come before its effect',1,'The order in time can rule out arrows. That is one reason to measure things at different times.'],
 ['Only if the correlation is strong',0,'No correlation can turn time around.']],
 v:{pic:'signs',h:'So if A comes before B and they correlate, does A cause B?',o:[
 ['Yes, the order proves it',0,'The rooster comes before the sunrise, too.'],
 ['Yes, if p is small enough',0,'A small p only rules out luck. Something else could still be behind both.'],
 ['Not necessarily, something else could cause both',1,'Coming first is needed, but it isn’t enough.']]}}
],end:{h:'You know the three patterns',t:'<p>A <strong>confounder</strong> causes both. A <strong>mediator</strong> passes the effect on. A <strong>collider</strong> is caused by both. The data can’t tell you which one you have. For that, you need to know something about the world.</p>',
 paper:['We drew a directed acyclic graph (DAG) to make our causal assumptions explicit.','The authors show you their arrows, so you can check if you agree. That’s honest, because no statistical test can do it for them.']}});

// ---------- What to control for ----------
const SEEN={'':.5,C:.3,M:.3,K:-.14,CM:.1,CK:-.2,MK:-.2,CMK:-.27},PIPE=[['C','Health before'],['M','Sleep'],['K','Gym friends']];
const flow=on=>{const has=k=>on.includes(k),real={c:BLUE,w:6},bad={c:RED,w:6},off={c:PALE,dash:'5 6'},c=has('C')?off:bad,m=has('M')?off:real,k=has('K')?bad:off;return net({h:246,n:{x:['Exercise',56,138],y:['Mood',290,138],c:['Health before',172,24,{on:has('C')}],m:['Sleep',172,88,{on:has('M')}],k:['Gym friends',172,220,{on:has('K')}]},a:[['c','x',c],['c','y',c],['x','m',m],['m','y',m],['x','y',real],['x','k',k],['y','k',k]],say:`Water runs from exercise to mood directly${has('M')?'':' and through sleep'}. ${has('C')?'':'False water comes through health. '}${has('K')?'False water comes through gym friends.':''}`})};
const HOSE=[{q:'One hose brings false water. It doesn’t start at exercise. Close it.',ok:'C',t:'Only the real water is left',y:'Good health makes people exercise and lifts their mood. Held constant, it can’t fake an effect any more. The true effect of exercise is .30.'},{q:'Now hold the gym friends constant as well. What happens?',ok:'CK',t:'A new false hose opens',y:'Exercise brings gym friends, and so does a good mood. Hold this common result constant, and exercise seems to <strong>harm</strong> the mood: −.20. More control isn’t always better.'},{q:'Let go of the gym friends. Then show only what exercise does without better sleep.',ok:'CM',t:'Only the direct hose is left',y:'.10 is what exercise does without sleep. If you want to know everything that exercise does, leave the sleep alone.'}];
LessonKit.add({id:'control',title:'What to control for',scene:LessonKit.scene('hoses'),custom:{
 hoses:{ok:(K,s)=>(K.st(s).n||0)>=HOSE.length,
  html(K,s){const c=K.st(s),n=c.n||0,on=c.on||'';return(n<HOSE.length?`<p class="tag">${HOSE[n].q}</p>`:'')+flow(on)+chips(PIPE.map(([k,t])=>chip(`data-h="${k}" ${n<HOSE.length?'':'disabled'}`,t,on.includes(k))),'sm')+stats(['The effect of exercise you would see',p2(SEEN[on])])+(n?K.fb(1,HOSE[n-1].t,HOSE[n-1].y):'<p class="note">Blue hoses carry real effects, red ones carry false ones. Tap a button to hold something constant.</p>')},
  click(K,d,s){if(!d.h)return false;const c=K.st(s),n=c.n||0,a=c.on||'';c.on='CMK'.split('').filter(k=>k===d.h?!a.includes(k):a.includes(k)).join('');K.S.c.hose=c.on;if(HOSE[n]?.ok===c.on)c.n=n+1;return(c.n||0)<HOSE.length?`[data-h="${d.h}"]`:0}},
 clinic:{ok:(K,s)=>!!K.st(s).g,
  html(K,s){const c=K.st(s),o=c.o;return chips([chip('data-c="0"','Everyone',!o),chip('data-c="1"','Only the clinic',o)],'sm')+tbl(['','People','Also have B','Share'],o?[['With A','1,000','100','10%'],['Without A','900','900','100%']]:[['With A','1,000','100','10%'],['Without A','9,000','900','10%']])+(c.g?K.fb(1,'A link out of nowhere','At the clinic, people without A must have B. Otherwise they wouldn’t be there! So B seems ten times rarer in people with A. Studying only the clinic holds a <strong>collider</strong> constant.'):'<p class="tag">Among all 10,000 people, A and B have nothing to do with each other. Now look only at the clinic.</p>')},
  click(K,d,s){if(!d.c)return false;const c=K.st(s);c.o=+d.c;if(c.o)c.g=1;return`[data-c="${d.c}"]`}}},STEPS:[
{k:'intro',pic:'hoses',h:'What to control for',t:'<p>You want to know what exercise does to mood. You have measured many other things, too. Which ones belong in the model?</p><p>Think of effects as water that runs through hoses. Holding something constant works like a tap. Usually it closes a hose. But sometimes, it opens one.</p>',go:'Turn the taps'},
{k:'hoses',pic:'hoses',h:'Only the real water should run',t:'<p>All arrows that leave exercise are part of its effect.</p>'},
{k:'clinic',pic:'hoses',h:'You can control without noticing',t:'<p>Illness A and illness B are unrelated. One clinic treats both of them, and nobody else.</p>'},
{k:'math',pic:'hoses',h:'How much is false?',t:'<p>A confounder adds its own route to what you see. In SDs, a route is worth the product of its arrows.</p>',
 f:`${sy('s','seen')} = ${sy('t','true')} + ${sy('a','a')} · ${sy('b','b')}`,
 y:{s:['seen is the slope without any control','Here: .50 between exercise and mood.'],t:['true is the real effect','Everything that runs through arrows leaving exercise. Here: .30.'],a:['a is the arrow from the confounder to exercise','Healthy people exercise more: .5.'],b:['b is the arrow from the confounder to mood','Healthy people are in a better mood: .4.']},
 et:'Health behind exercise and mood',ex:['The false route: .5 · .4 = .20','Seen: .30 + .20 = .50','Now hold health constant, with the formula from “Two predictors at once”. Mood and health correlate with .4 + .5 · .3 = .55.','(.50 − .55 · .5) / (1 − .5²) = .225 / .75 = .30','The true effect is back.'],
 hood:['Is there a rule for any drawing?','Yes, the backdoor rule. Look for routes that start with an arrow <strong>into</strong> your cause. These are the back doors. Your control variables have to close all of them, and none of them may be something that your cause has changed. A route with a collider is already closed, so leave it alone. And careful: something that is caused by a collider opens the route as well.']},
{k:'ask',id:'q1',name:'Close the back door',pic:'hoses',h:'People chose for themselves if they want a therapy. Older people choose it more often, and older people are also happier. Should you control for age?',o:[
 ['No, age isn’t part of the question',0,'It opens a back door: therapy ← age → mood.'],
 ['Yes, it is a confounder',1,'It causes both. Hold it constant to close the back door.'],
 ['Only if age is significant',0,'A p-value can’t tell you if something is a confounder. The arrows can.']],
 v:{pic:'hoses',h:'The therapy helps people to go out more, and going out lifts their mood. You want to know the whole effect of the therapy. Should you control for going out?',o:[
 ['Yes, it influences the mood',0,'It does, but it’s part of how the therapy works. You would remove a real effect.'],
 ['Yes, just to be safe',0,'More control isn’t safer. Here, it hides part of the effect.'],
 ['No, it is a mediator',1,'Therapy → going out → mood. This water is real, so let it run.']]}},
{k:'ask',id:'q2',name:'Spot a hidden collider',pic:'people',h:'Among movie stars, good looks and acting talent seem to exclude each other. What is a likely reason?',o:[
 ['Good-looking people don’t learn to act',0,'Maybe, but there is a simpler reason. Think of how people become stars.'],
 ['Talent makes people less attractive',0,'Unlikely! Think of what you need to become a star.'],
 ['You only look at stars, and either one can make you a star',1,'Stardom is a collider. A star who can’t act must have another reason to be there.']],
 v:{pic:'people',h:'A university takes students with great grades or a great test score. Among its students, grades and test scores are negatively related. What about all applicants?',o:[
 ['There, they may well be unrelated or even positively related',1,'You only see those who got in. Being admitted is a collider.'],
 ['There, it must be negative as well',0,'Those who had neither are missing from your data. They change the whole picture.'],
 ['There, it must be exactly 0',0,'It could be anything. You can’t tell from the admitted students alone.']]}},
{k:'ask',id:'q3',name:'Resist the kitchen sink',pic:'tools',h:'Someone puts all 15 variables they have into the model, “to be safe”. What do you think?',o:[
 ['Good, now everything is under control',0,'Among the 15, there may be mediators and colliders. They make things worse.'],
 ['It doesn’t matter, extra variables can’t hurt',0,'They can. In the hoses, one extra variable turned .30 into −.20.'],
 ['They should first draw what causes what',1,'Then they can see which variables close back doors and which ones cause trouble.']],
 v:{pic:'tools',h:'A program picks the control variables with the smallest p-values. Is that a good way to find confounders?',o:[
 ['Yes, small p-values show what is important',0,'A collider can have a tiny p-value, too. It looks just as important.'],
 ['No, it can’t tell confounders from colliders',1,'Both go together with cause and outcome. Only knowledge about the world can tell them apart.'],
 ['Yes, if the sample is large',0,'A larger sample makes the p-values smaller, but it doesn’t show the arrows.']]}},
{k:'ask',id:'q4',name:'Be honest about gaps',pic:'hoses',h:'You know that stress could be behind both, but you haven’t measured it. What do you do?',o:[
 ['Say so, and be careful with your conclusion',1,'You can also work out how strong stress would have to be to explain your result. This is called a sensitivity analysis.'],
 ['Leave it out and say nothing',0,'Then your readers can’t judge how much to trust your result.'],
 ['Use another variable, any one will do',0,'Any other variable won’t close this back door. It could even open one.']],
 v:{pic:'hoses',h:'What closes all back doors at once, even the ones you don’t know about?',o:[
 ['A very large sample',0,'Then you know the wrong number very exactly.'],
 ['A model with many predictors',0,'It can only hold constant what you have measured.'],
 ['Random assignment',1,'If a coin decides, no arrow can run into your cause. So there are no back doors.']]}},
{k:'ask',id:'q5',name:'Don’t read every slope',pic:'hoses',h:'Your model for mood has exercise and health in it. You chose health to close a back door. What does the slope of <strong>health</strong> tell you?',o:[
 ['The whole effect of health on mood',0,'Part of what health does goes through exercise. That part is held constant here.'],
 ['Not its whole effect, because exercise is held constant',1,'For health, exercise is a mediator. A model is built for one question. Don’t read the other slopes as effects.'],
 ['Nothing, it’s only a control variable',0,'It tells you something, but not the whole effect of health.']],
 v:{pic:'hoses',h:'A paper has a table with 12 predictors and calls all 12 slopes “effects”. What is the problem?',o:[
 ['There is none, all of them are in the model',0,'Being in the same model doesn’t make them all effects.'],
 ['12 predictors are always too many',0,'It depends on the sample. The problem is something else.'],
 ['Each effect would need its own set of control variables',1,'What closes the back doors for one predictor may hide the effect of another.']]}}
],end:{h:'You know which taps to turn',t:'<p>Control for <strong>confounders</strong>. Leave <strong>mediators</strong> alone if you want the whole effect. Never control for <strong>colliders</strong>, and watch out for who is in your sample. Decide this with a drawing, not with p-values.</p>',
 paper:['Based on our DAG, we adjusted for health at the start of the study. We did not adjust for sleep, because it is a mediator.','A good paper doesn’t only list its control variables. It tells you why each one is in the model, and why others aren’t.']}});

// ---------- Path models ----------
const WAYS=[['e','s','Exercise → sleep'],['s','m','Sleep → mood'],['e','m','Exercise → mood'],['m','s','Mood → sleep']],PLAN=[{q:'Draw two arrows: exercise helps sleep, and sleep lifts the mood.',ok:'01',t:'One left over',y:'You know 6 numbers and ask for 5. One is left over, so the model could be wrong. That’s good, because now you can <strong>test</strong> it.'},{q:'Now let exercise lift the mood directly, too.',ok:'012',t:'Nothing left over',y:'You ask for as many numbers as you know. Such a model always fits perfectly, right or wrong. So its fit tells you nothing.'},{q:'And one more: good mood helps people to sleep.',ok:'0123',t:'You ask for too much',y:'7 numbers from 6? That’s like asking for x and y when all you know is x + y = 10. There are endless answers. The model is <strong>not identified</strong>.'}];
const wayNet=on=>net({h:176,n:{e:['Exercise',58,140],s:['Sleep',170,32],m:['Mood',284,140]},a:WAYS.flatMap(([f,t],i)=>on.includes(i)?[[f,t,{bend:i===3?20:i===1&&on.includes('3')?14:0,c:i===3?RED:INK}]]:[]),say:on?WAYS.filter((_,i)=>on.includes(i)).map(w=>w[2]).join(', '):'Three boxes without arrows: exercise, sleep and mood'});
LessonKit.add({id:'paths',title:'Path models',scene:LessonKit.scene('board'),custom:{
 build:{ok:(K,s)=>(K.st(s).n||0)>=PLAN.length,
  html(K,s){const c=K.st(s),n=c.n||0,on=c.on||'',q=3+on.length;return(n<PLAN.length?`<p class="tag">${PLAN[n].q}</p>`:'')+wayNet(on)+chips(WAYS.map((w,i)=>chip(`data-r="${i}" ${n<PLAN.length?'':'disabled'}`,w[2],on.includes(i))),'sm')+stats(['You know','6'],['You ask for',q],['Left over (df)',num(6-q,0)])+(n?K.fb(1,PLAN[n-1].t,PLAN[n-1].y):'<p class="note">You always ask for 3 variances, and for 1 number for each arrow.</p>')},
  click(K,d,s){if(d.r===undefined)return false;const c=K.st(s),n=c.n||0,a=c.on||'';c.on='0123'.split('').filter(k=>k===d.r?!a.includes(k):a.includes(k)).join('');if(PLAN[n]?.ok===c.on)c.n=n+1;return(c.n||0)<PLAN.length?`[data-r="${d.r}"]`:0}}},STEPS:[
{k:'intro',pic:'board',h:'Path models',t:'<p>So far, each model had one outcome. But your drawings have several arrows in a row. Sleep is an outcome of exercise <strong>and</strong> a cause of mood.</p><p>A path model takes the whole drawing at once. It asks: if these arrows were true, what would the covariance matrix look like?</p>',go:'Build one'},
{k:'build',pic:'board',h:'What you know and what you ask for',t:'<p>Three variables give you 3 · 4 / 2 = 6 numbers: 3 variances and 3 covariances. That’s all you know.</p>'},
{k:'fill',pic:'board',h:'What the model predicts',t:`<p>Exercise → sleep is .5, sleep → mood is .4, and there is no direct arrow. What correlations should you find?</p>${net({w:340,h:60,n:{e:['Exercise',52,30],s:['Sleep',180,30],m:['Mood',300,30]},a:[['e','s',{t:'.5'}],['s','m',{t:'.4'}]]})}`,
 show:(v,n)=>tbl(['','Exercise','Sleep'],[['Sleep',v[0]??'?',''],['Mood',v[2]??'?',v[1]??'?']],[[0,1],[1,2],[1,1]][n]),
 tasks:[{q:'Exercise with sleep: one arrow of .5',o:['.5','.25','.9'],a:'.5',yes:'Only one arrow connects them, so it’s simply .5.',no:'There is only one arrow between them.'},{q:'Sleep with mood: one arrow of .4',o:['.2','.8','.4'],a:'.4',yes:'Again, only one arrow.',no:'There is only one arrow between them.'},{q:'Exercise with mood: first .5, then .4',o:['.9','.20','.45'],a:'.20',yes:'.5 · .4 = .20. Along a route, you multiply.',no:'The effect gets weaker with each step, so multiply: .5 · .4.'}],
 after:word('And what do you really find?','Let’s say that exercise and mood correlate with .30, not .20. Then the model misses something. Maybe there is a direct arrow after all. How to judge such a gap is the topic of “Does the model fit?”.')},
{k:'math',pic:'board',h:'All predictions at once',t:'<p>For large models, matrices do this work. Don’t worry, you have met all the pieces before.</p>',
 f:`${sy('S','Σ')} = (${sy('I','I')} − ${sy('B','B')})${sy('v','<sup>−1</sup>')} ${sy('P','Ψ')} (I − B)<sup>−1T</sup>`,
 y:{S:['Σ is the predicted covariance matrix','The model says: if my arrows are true, your data should look like this.'],I:['I is the identity matrix','Ones on the diagonal, zeros elsewhere. It works like the number 1.'],B:['B holds the arrows','One number for each arrow. The row is where it ends, the column is where it starts.'],v:['−1 undoes the matrix','Here, it finds all routes, also the ones with several steps.'],P:['Ψ holds what the arrows don’t explain','You say “psi”. It has the variance of exercise and the residual variances of sleep and mood.']},
 et:'Exercise, sleep, mood',ex:[`The arrows: B = ${mat([[0,0,0],['.5',0,0],[0,'.4',0]])}`,`Undone: (I − B)<sup>−1</sup> = ${mat([[1,0,0],['.5',1,0],['.2','.4',1]])}`,'Look at the lower left: the .2 is .5 · .4. The matrix has found the route by itself!',`Then the rest: Σ = ${mat([[1,'.5','.2'],['.5',1,'.4'],['.2','.4',1]])}`,'A program tries many values for B and Ψ, until Σ is as close as possible to your real matrix S.'],
 hood:['Where does the inverse come from?','Each variable is the sum of its arrows and its rest: y = By + ζ. Bring By to the other side: (I − B)y = ζ. Undo the matrix: y = (I − B)<sup>−1</sup>ζ. So everything is made of the rests ζ, and their variances are in Ψ. The rest follows from there.']},
{k:'ask',id:'q1',name:'Count what you know',pic:'board',h:'Your model has 4 variables. How many variances and covariances do you know?',o:[
 ['16',0,'The matrix has 16 cells, but the ones below the diagonal repeat the ones above.'],
 ['10',1,'4 · 5 / 2 = 10. You counted this in “The covariance matrix”.'],
 ['4',0,'Those are only the variances. Don’t forget the 6 covariances.']],
 v:{pic:'board',h:'And with 5 variables?',o:[
 ['15',1,'5 · 6 / 2 = 15.'],
 ['25',0,'Many of the 25 cells repeat each other.'],
 ['10',0,'Those are only the covariances. Add the 5 variances.']]}},
{k:'ask',id:'q2',name:'Read the df',pic:'board',h:'You know 10 numbers, and your model asks for 8. What are the df?',o:[
 ['18',0,'You added them. The df are what is left over.'],
 ['8',0,'That is what you ask for. How many are left over?'],
 ['2',1,'10 − 8 = 2. So the model can be tested.']],
 v:{pic:'board',h:'A model has 0 df, and it fits perfectly. What does that tell you?',o:[
 ['The model must be true',0,'Every model with 0 df fits perfectly, even a silly one.'],
 ['Nothing about the arrows, it had to fit',1,'You asked for as many numbers as you had. The arrows can still be interesting, but the fit isn’t.'],
 ['There is a mistake in the data',0,'This is normal for models with 0 df. It just isn’t a test.']]}},
{k:'ask',id:'q3',name:'Tell causes from outcomes',pic:'board',h:'In a path model, which variables have a residual?',o:[
 ['All variables with an arrow running into them',1,'The model explains a part of them. The residual is the part that it doesn’t explain. These variables are called endogenous.'],
 ['Only the last one',0,'Sleep is in the middle, but the model explains it, too. So it also has a residual.'],
 ['Only those without any arrow running into them',0,'The model doesn’t try to explain those. They are called exogenous.']],
 v:{pic:'board',h:'What is in the residual of “mood”?',o:[
 ['Only measurement error',0,'That’s part of it, but there is more.'],
 ['The effect of sleep',0,'That is in the arrow from sleep to mood.'],
 ['Everything else that makes people’s moods differ',1,'All causes that aren’t in the drawing, plus luck and measurement error.']]}},
{k:'ask',id:'q4',name:'Follow the routes',pic:'board',h:'Support → confidence is .6, and confidence → mood is .5. There is no other route. Which correlation of support and mood does the model predict?',t:net({w:340,h:60,n:{a:['Support',48,30],b:['Confidence',178,30],c:['Mood',302,30]},a:[['a','b',{t:'.6'}],['b','c',{t:'.5'}]]}),o:[
 ['1.1',0,'You added them. Along a route, you multiply. And a correlation can’t be larger than 1.'],
 ['.30',1,'.6 · .5 = .30.'],
 ['.55',0,'That’s the average. Along a route, you multiply.']],
 v:{pic:'board',h:'Now there is also a direct arrow of .2 from support to mood. What does the model predict?',t:net({w:340,h:104,n:{a:['Support',48,34],b:['Confidence',176,34],c:['Mood',302,34]},a:[['a','b',{t:'.6'}],['b','c',{t:'.5'}],['a','c',{t:'.2',bend:-34}]]}),o:[
 ['.06',0,'You multiplied everything. Multiply along a route, but add the two routes.'],
 ['.30',0,'That’s only the route through confidence. Add the direct one.'],
 ['.50',1,'.6 · .5 = .30 along the first route, plus .20 along the second one.']]}}
],end:{h:'You can build a path model',t:'<p>A <strong>path model</strong> tests a whole drawing at once. Multiply along a route, and add up the routes. You can’t ask for more numbers than you know. What is left over are the <strong>df</strong>, and they make the model testable.</p>',
 paper:['The path model had 1 degree of freedom, because it did not include a direct effect of exercise on mood.','The authors left out one arrow on purpose. This is the claim that the model tests.']}});

// ---------- Indirect effects ----------
const DROP=[{q:'Send .20 along the route through sleep.',ok:c=>Math.abs(c.a*c.b-.2)<.004,t:'.20 arrives',y:c=>`${p2(c.a)} · ${p2(c.b)} = .20. Along a route, you multiply. This is the <strong>indirect effect</strong>.`},{q:'Now make a strong route through sleep, at least .30, without any direct effect.',ok:c=>c.a*c.b>=.299&&!c.d,t:'Everything goes through sleep',y:()=>'The direct arrow is 0, but exercise still works. If you only looked at the direct arrow, you would miss it.'},{q:'And now something strange: a total of 0, although the route through sleep works.',ok:c=>c.a*c.b>.05&&Math.abs(c.a*c.b+c.d)<.006,t:'The two cancel each other out',y:()=>'Exercise helps through sleep, but it hurts in another way, maybe because it costs time. In total, you see nothing. A total of 0 doesn’t mean that nothing is going on.'}];
const dropNet=c=>net({h:176,n:{e:['Exercise',58,140],s:['Sleep',170,30],m:['Mood',284,140]},a:[['e','s',{t:p2(c.a),c:BLUE,w:2+c.a*7}],['s','m',{t:p2(c.b),c:BLUE,w:2+c.b*7}],['e','m',{t:p2(c.d),c:c.d<0?RED:'#6f8a3a',w:2+Math.abs(c.d)*7}]]});
const dropStats=c=>stats(['Through sleep',p2(c.a*c.b)],['Direct',p2(c.d)],['Total',p2(c.a*c.b+c.d)]);
// 40 people, always the same ones: exercise, sleep, mood
const rnd=n=>{const x=Math.sin(n*127.1+311.7)*43758.5453;return x-Math.floor(x)},bell=n=>Math.sqrt(-2*Math.log(1-rnd(n)))*Math.cos(6.28318*rnd(n+.5));
const FOLK=Array.from({length:40},(_,i)=>{const k=i+30943,x=bell(k),m=.42*x+.9*bell(k+4000);return[x,m,.42*m+.1*x+.88*bell(k+8000)]});
const via=v=>{const n=v.length,m=[0,1,2].map(k=>v.reduce((s,q)=>s+q[k],0)/n),c=(a,b)=>v.reduce((s,q)=>s+(q[a]-m[a])*(q[b]-m[b]),0),xx=c(0,0),mm=c(1,1),xm=c(0,1),xy=c(0,2),my=c(1,2),D=xx*mm-xm*xm,a=xm/xx,b=(my*xx-xy*xm)/D,d=(xy*mm-my*xm)/D;return{a,b,ab:a*b,se:Math.hypot(b*Math.sqrt((mm-a*xm)/(n-2)/xx),a*Math.sqrt((c(2,2)-b*my-d*xy)/(n-3)*xx/D))}},REAL=via(FOLK);
LessonKit.add({id:'indirect',title:'Indirect effects',scene:LessonKit.scene('stream'),custom:{
 drops:{ok:(K,s)=>(K.st(s).n||0)>=DROP.length,
  html(K,s){const c=K.st(s),n=c.n||0;c.a??=.3;c.b??=.3;c.d??=.1;return(n<DROP.length?`<p class="tag">${DROP[n].q}</p>`:'')+`<div id="mv">${dropNet(c)}</div><div id="st">${dropStats(c)}</div>`+(n<DROP.length?slide('da','Exercise → sleep',0,.8,.1,c.a,p2(c.a))+slide('db','Sleep → mood',0,.8,.1,c.b,p2(c.b))+slide('dc','Exercise → mood, directly',-.4,.4,.1,c.d,p2(c.d)):'')+(n?K.fb(1,DROP[n-1].t,c.y):'')},
  mount(K,root,s){const c=K.st(s);live(K,root,c,[['da','a'],['db','b'],['dc','d']],()=>{root.querySelector('#mv').innerHTML=dropNet(c);root.querySelector('#st').innerHTML=dropStats(c)},()=>{const n=c.n||0;if(DROP[n]?.ok(c)){c.y=DROP[n].y(c);c.n=n+1;K.redraw(c.n<DROP.length?'#da':'[data-a=next]')}},p2)}},
 boot:{ok:(K,s)=>(K.st(s).v||[]).length>999,
  html(K,s){const c=K.st(s),v=c.v||[],n=v.length,p=chart({x:[-.1,.6],y:[0,1],h:190,xt:['0','0.2','0.4'],xl:'Indirect effect in each new sample'}),b=Array(28).fill(0);v.forEach(x=>b[lim(Math.floor((x+.1)/.025),0,27)]++);const m=Math.max(6,...b),w=p.X(.025)-p.X(0),q=k=>v[Math.min(n-1,Math.floor(k*n))],bar=(lo,hi,y,col)=>`<path d="M${p.X(lo)} ${y}H${p.X(Math.min(.6,hi))}M${p.X(lo)} ${y-6}v12M${p.X(Math.min(.6,hi))} ${y-6}v12" stroke="${col}" stroke-width="4"/>`,lo=REAL.ab-1.96*REAL.se,hi=REAL.ab+1.96*REAL.se;
   return chips([chip('data-b="1"','1 new sample'),...(n?[chip('data-b="250"','250 more')]:[])])+p.svg(b.map((k,i)=>k?`<rect x="${p.X(-.1+i*.025)+.5}" y="${p.Y(k/m*.72)}" width="${w-1}" height="${p.Y(0)-p.Y(k/m*.72)}" fill="#6f8a3a"/>`:'').join('')+`<path d="M${p.X(0)} 10V${p.Y(0)}" stroke="#6e4a34" stroke-width="2" stroke-dasharray="5 4"/>`+(n>999?bar(lo,hi,20,PALE)+bar(q(.025),q(.975),38,'#a84a28'):''),`${n} new samples`)
    +stats(['In your study',p2(REAL.ab)],['New samples',n.toLocaleString('en-US')])+(n>999?K.fb(1,'The hill leans to one side',`The pale bar takes the same distance to both sides: ${p2(lo)} to ${p2(hi)}. The red bar holds the middle 95% of your samples: ${p2(q(.025))} to ${p2(q(.975))}. It follows the shape of the hill, and it leaves out 0.`):`<p class="tag">${n?'Go on until you have 1,000 samples.':'Draw your first new sample.'}</p>`)},
  click(K,d,s){if(!d.b)return false;const c=K.st(s);c.v=[...(c.v||[]),...Array.from({length:+d.b},()=>Math.round(via(FOLK.map(()=>FOLK[Math.random()*40|0])).ab*1000)/1000)].sort((a,b)=>a-b);return c.v.length>999?0:'[data-b="250"]'}}},STEPS:[
{k:'intro',pic:'stream',h:'Indirect effects',t:'<p>Exercise makes people happier. But how? Maybe because they sleep better.</p><p>An effect that travels through another variable is called an <strong>indirect effect</strong>. The variable in between is the mediator. How much arrives at the end?</p>',go:'Send a drop'},
{k:'drops',pic:'stream',h:'Two ways to the sea',t:'<p>The water can go through sleep or take the direct way.</p>'},
{k:'math',pic:'stream',h:'Total = direct + indirect',t:'<p>Papers use fixed letters for the three arrows.</p>',
 f:`${sy('t','total')} = ${sy('d','c′')} + ${sy('a','a')} · ${sy('b','b')}`,
 y:{t:['total is everything that exercise does','All routes together. It’s the slope of exercise if the mediator isn’t in the model.'],d:['c′ is the direct effect','You say “c prime”. What exercise does with sleep held constant. It may contain other routes that you haven’t drawn.'],a:['a is the first arrow','From exercise to sleep.'],b:['b is the second arrow','From sleep to mood, with exercise held constant.']},
 et:'With a = .5, b = .4 and c′ = .10',ex:['Indirect: .5 · .4 = .20','Total: .10 + .20 = .30','So .20 of .30 goes through sleep. That’s two thirds.','You need two models for this: one for sleep (it gives you a), and one for mood (it gives you b and c′). A path model fits both at once.'],
 hood:['How sure are you about a · b?','There is a formula for the standard error: √(b² · SE<sub>a</sub>² + a² · SE<sub>b</sub>²). It’s called the Sobel test. But if you multiply two uncertain numbers, the result doesn’t follow a normal curve. It leans to one side. So most people use another way, and you’ll try it on the next page.']},
{k:'boot',pic:'stream',h:'Pull yourself up by your bootstraps',t:'<p>40 people took part in your study. How much could your result change with other people? Draw new samples from your own 40, and put each person back after drawing. This is called <strong>bootstrapping</strong>.</p>'},
{k:'ask',id:'q1',name:'Work out an indirect effect',pic:'stream',h:'Support → confidence is .6, and confidence → mood is .5. The direct effect of support on mood is .10. How large is the total effect?',o:[
 ['.40',1,'.6 · .5 = .30 through confidence, plus .10 directly.'],
 ['1.20',0,'You added everything. Multiply along the route first.'],
 ['.30',0,'That’s only the indirect effect. Add the direct one.']],
 v:{pic:'stream',h:'The total effect is .50, and the direct effect is .20. How large is the indirect effect?',o:[
 ['.70',0,'You added them. The total already contains the direct effect.'],
 ['.10',0,'You multiplied them. Take the direct part away from the total.'],
 ['.30',1,'.50 − .20 = .30. This part goes through the mediator.']]}},
{k:'ask',id:'q2',name:'Read its interval',pic:'stream',h:'The indirect effect is .20, 95% bootstrap CI [.03, .46]. What do you conclude?',o:[
 ['The indirect effect is exactly .20',0,'That’s your best guess. The interval shows how far off it could be.'],
 ['0 doesn’t fit the data well, but the effect could be small or large',1,'0 is outside the interval. But everything from .03 to .46 fits.'],
 ['There is a mistake, because .20 isn’t in the middle',0,'That’s normal here. The product of two numbers leans to one side.']],
 v:{pic:'stream',h:'Why do people use the bootstrap for indirect effects?',o:[
 ['It makes the sample larger',0,'You still have only 40 people. The bootstrap reuses them, it doesn’t add any.'],
 ['It proves that the arrows are right',0,'It only tells you how uncertain the number is. The arrows are your own assumption.'],
 ['It doesn’t need the product to follow a normal curve',1,'It takes the shape from the data, even if it leans to one side.']]}},
{k:'ask',id:'q3',name:'Look beyond the total',pic:'stream',h:'The total effect of a training is 0. Is it worth looking for indirect effects?',o:[
 ['No, there is nothing to explain',0,'Two routes could cancel each other out, as you saw with the water.'],
 ['Yes, two routes may work against each other',1,'For example, the training gives people more skill, but also more stress.'],
 ['Yes, because the total must be wrong',0,'The total can be perfectly right. It just doesn’t show what is inside.']],
 v:{pic:'stream',h:'With the mediator in the model, the direct effect is no longer significant. Does this prove that everything goes through the mediator?',o:[
 ['Yes, this is called full mediation',0,'Some papers call it that. But “not significant” isn’t the same as 0.'],
 ['Yes, if the indirect effect is significant',0,'Then part of the effect goes through it. The direct part may still be there.'],
 ['No, the direct effect may just be too small for this study',1,'Report both effects with their intervals. Then everyone can see how sure you are.']]}},
{k:'ask',id:'q4',name:'Check both arrows',pic:'people',h:'A coin decided who exercises. Later, you measure sleep and mood. Can you trust the arrow from sleep to mood?',o:[
 ['Yes, it was a real experiment',0,'The coin decided about exercise, not about sleep.'],
 ['Not automatically, because nobody assigned the sleep',1,'Something like stress could ruin both sleep and mood. You have to think about confounders for this arrow, too.'],
 ['No, and exercise can’t be trusted either',0,'The effects of exercise are fine, thanks to the coin.']],
 v:{pic:'people',h:'You measure exercise, sleep and mood in one single questionnaire. What is the main problem for a mediation?',o:[
 ['You can’t know which one came first',1,'Maybe a bad mood ruins sleep. The numbers would look just as good. It’s better to measure at several times.'],
 ['Questionnaires can’t measure sleep',0,'They can, more or less. The main problem is the order in time.'],
 ['There is no problem if the CI leaves out 0',0,'The CI is about luck. It can’t tell you which way the arrows point.']]}}
],end:{h:'You can follow the water',t:'<p>An <strong>indirect effect</strong> is the product of the arrows on its route. Together with the direct effect, it gives you the total. Use a <strong>bootstrap</strong> interval, because a product leans to one side. And remember that every arrow needs its own good reason.</p>',
 paper:['Exercise was related to mood through better sleep, indirect effect = 0.20, 95% bootstrap CI [0.03, 0.46].','The authors write “was related to” and not “caused”. That’s fair if they only observed people and didn’t assign anything.']}});

// ---------- Does the model fit? ----------
const GAPS=[{n:['Exercise','Sleep','Mood'],r:[['.50'],['.30','.40']],m:[['.50'],['.20','.40']],w:'1,0',net:{h:60,n:{e:['Exercise',52,30],s:['Sleep',180,30],m:['Mood',300,30]},a:[['e','s'],['s','m']]},y:'Exercise and mood go together more than the model says. Maybe a direct arrow is missing.'},{n:['Exercise','Sleep','Mood','Grades'],r:[['.50'],['.21','.40'],['.11','.35','.50']],m:[['.50'],['.20','.40'],['.10','.20','.50']],w:'2,1',net:{h:60,n:{e:['Exercise',42,30],s:['Sleep',142,30],m:['Mood',226,30],g:['Grades',306,30]},a:[['e','s'],['s','m'],['m','g']]},y:'Sleep and grades go together more than the model says. Sleep may help grades in another way than through mood.'}];
const TWINS=[['Exercise → sleep → mood',[['e','s',{t:'.5'}],['s','m',{t:'.4'}]]],['Mood → sleep → exercise',[['s','e',{t:'.5'}],['m','s',{t:'.4'}]]],['Exercise ← sleep → mood',[['s','e',{t:'.5'}],['s','m',{t:'.4'}]]]];
LessonKit.add({id:'modelfit',title:'Does the model fit?',scene:LessonKit.scene('frames'),custom:{
 spotgap:{ok:(K,s)=>(K.st(s).n||0)>=GAPS.length,
  html(K,s){const c=K.st(s),n=c.n||0,sh=c.show,q=GAPS[n-(sh?1:0)],H=['',...q.n.slice(0,-1)],T=(a,b)=>tbl(H,a.map((r,i)=>[q.n[i+1],...q.n.slice(0,-1).map((_,j)=>r[j]?b?`<button type="button" data-c="${i},${j}" aria-label="${q.n[i+1]} with ${q.n[j]}: ${r[j]}">${r[j]}</button>`:r[j]:'')]),sh?[+q.w[0],+q.w[2]+1]:null);
   return net(q.net)+'<p class="tag">What the model predicts</p>'+T(q.m)+`<p class="tag">What you really find${sh?'':'. Tap the largest gap'}</p>`+T(q.r,!sh)+(c.say?K.fb(...c.say):'')+(sh&&n<GAPS.length?chips([chip('data-new="1"','Next model')]):'')},
  click(K,d,s){const c=K.st(s),q=GAPS[c.n||0];if(d.new){c.show=0;c.say=0;return'[data-c]'}if(!d.c)return false;const[i,j]=d.c.split(',').map(Number),g=p2(+q.r[i][j]-+q.m[i][j]);if(d.c===q.w){c.n=(c.n||0)+1;c.show=1;c.say=[1,`A gap of ${g}`,q.y];return c.n<GAPS.length?'[data-new]':0}c.say=[0,'There is a larger gap',`Here, the model says ${q.m[i][j]} and you find ${q.r[i][j]}. That’s ${+q.r[i][j]===+q.m[i][j]?'the same':'nearly the same'}.`];return`[data-c="${d.c}"]`}},
 twins:{ok:(K,s)=>(K.st(s).f||[]).length>2,
  html(K,s){const c=K.st(s),i=c.at??0,f=c.f||[0];return chips(TWINS.map(([t],k)=>chip(`data-m="${k}"`,t,k===i)))+net({h:60,n:{e:['Exercise',52,30],s:['Sleep',180,30],m:['Mood',300,30]},a:TWINS[i][1]})+'<p class="tag">What it predicts</p>'+tbl(['','Exercise','Sleep'],[['Sleep','.50',''],['Mood','.20','.40']])+(f.length>2?K.fb(1,'Three stories, one matrix','All three predict exactly the same numbers, so they fit equally well. These are called <strong>equivalent models</strong>. Only knowledge about the world can choose between them.'):'<p class="tag">Look at all three. What changes in the table?</p>')},
  click(K,d,s){if(!d.m)return false;const c=K.st(s);c.at=+d.m;c.f=[...new Set([...(c.f||[0]),c.at])];return c.f.length>2?0:`[data-m="${d.m}"]`}}},STEPS:[
{k:'intro',pic:'frames',h:'Does the model fit?',t:'<p>Your model has made a prediction: if my arrows are true, the matrix looks like this. Your data give you the real matrix.</p><p>Now it’s a game of “spot the difference”. The smaller the differences, the better the fit.</p>',go:'Spot the difference'},
{k:'spotgap',pic:'frames',h:'Where does the model miss?',t:'<p>Compare the two tables cell by cell.</p>'},
{k:'math',pic:'frames',h:'One number for all gaps',t:'<p>A program adds up all the gaps. The result is called χ² (chi-square). But with many people, even tiny gaps give you a large χ². The RMSEA corrects for that.</p>',
 f:`RMSEA = ${rt(fr(`${sy('x','χ²')} − ${sy('d','df')}`,`df · (${sy('N','N')} − 1)`))}`,
 y:{x:['χ² sums up all gaps','If the model is exactly right, it is about as large as the df. Here, a <strong>small</strong> p-value is bad news: the model doesn’t fit exactly.'],d:['df is what was left over','The numbers you know minus the numbers you ask for. Each arrow you leave out gives you one more.'],N:['N is the number of people','χ² grows with every person you add. Dividing by the number of people corrects for that.']},
 et:'χ² = 12, df = 5, 201 people',ex:['χ² − df = 12 − 5 = 7','df · (N − 1) = 5 · 200 = 1,000','RMSEA = √(7 / 1,000) = √.007 = .084','Rough guide: up to .05 is good, up to .08 is okay, above .10 is poor. So this one is only so-so.','The CFI asks how much better your model is than one where nothing is related. If that one has χ² = 210 with 10 df: CFI = 1 − (12 − 5) / (210 − 10) = .965. Here, you want values above .95.'],
 hood:['How do you compare two models?','If one model is the other plus an extra arrow, they are nested. Then look at how much χ² drops. For one arrow, a drop of more than 3.84 is more than luck. An example: without the direct arrow, χ² = 7.4 with 2 df. With it, χ² = 0.4 with 1 df. The drop is 7.0, p = .008, so the arrow is worth it. For models that aren’t nested, use the AIC from Level 2.']},
{k:'twins',pic:'frames',h:'Same fit, other arrows',t:'<p>Your model fits perfectly. So are its arrows right?</p>'},
{k:'ask',id:'q1',name:'Read the chi-square',pic:'frames',h:'A path model has χ²(5) = 12.0, p = .035. What does the small p-value mean?',o:[
 ['The model is significant, so it’s good',0,'Here, it’s the other way round. The test asks if the model is exactly right.'],
 ['The model doesn’t fit exactly',1,'The gaps are larger than you would expect from luck. How bad it is, the RMSEA and the CFI can tell you.'],
 ['All arrows are significant',0,'This test is about the whole model, not about single arrows.']],
 v:{pic:'frames',h:'With 10,000 people, a model gets p < .001 for χ², but RMSEA = .02 and CFI = .99. What do you make of it?',o:[
 ['The gaps are real but tiny, so the model is still useful',1,'With so many people, even tiny gaps are significant. No model is exactly right.'],
 ['The model is useless',0,'Look at the size of the gaps. RMSEA and CFI say that they are very small.'],
 ['One of the numbers must be wrong',0,'They answer different questions: “Is it exact?” and “How close is it?”']]}},
{k:'ask',id:'q2',name:'Know what fit can’t do',pic:'frames',h:'Your model fits very well: RMSEA = .03, CFI = .99. What have you shown?',o:[
 ['That the arrows are right',0,'A model with turned arrows may fit just as well. You have seen it with the three stories.'],
 ['That the effects are large',0,'A model with tiny effects can fit perfectly.'],
 ['That the arrows could be right',1,'The data don’t speak against them. That’s good, but it’s not a proof.']],
 v:{pic:'frames',h:'Two models fit equally well. In one, stress causes bad sleep. In the other, bad sleep causes stress. How can you decide?',o:[
 ['Take the one with more significant arrows',0,'Both have the same number of arrows and predict the same numbers.'],
 ['With knowledge or another study, not with these numbers',1,'For example, you could measure over time, or help people to sleep and see if their stress drops.'],
 ['Take the average of both',0,'They make opposite claims. An average would mean nothing.']]}},
{k:'ask',id:'q3',name:'Judge an extra arrow',pic:'frames',h:'With one more arrow, χ² drops from 9.0 to 7.5. Is the arrow worth it?',o:[
 ['Not clearly, the drop is smaller than 3.84',1,'A drop of 1.5 for one arrow can easily be luck. Keep the simpler model.'],
 ['Yes, the smaller χ² always wins',0,'χ² never goes up if you add an arrow. The question is if it drops by enough.'],
 ['No, you can never add arrows',0,'You can, if the drop is large and the arrow makes sense.']],
 v:{pic:'frames',h:'And if χ² drops from 9.0 to 2.0?',o:[
 ['The arrow isn’t worth it',0,'A drop of 7 for one arrow is far more than 3.84.'],
 ['The larger model now has more df',0,'It has one less, because you ask for one more number.'],
 ['The larger model fits clearly better',1,'A drop of 7.0 is more than you would expect from luck.']]}},
{k:'ask',id:'q4',name:'Don’t follow every hint',pic:'frames',h:'Your model doesn’t fit well. The program suggests 8 extra arrows that would help. What do you do?',o:[
 ['Add all of them, then the fit is good',0,'Then your model learns the luck in your data. With new people, it may fail.'],
 ['Only think about arrows that make sense, and say that you added them later',1,'And test the new model with new people. What the data suggested can’t be tested with the same data.'],
 ['Delete the people who don’t fit',0,'That’s cheating. The people aren’t wrong, the model may be.']],
 v:{pic:'frames',h:'A paper says: “After several changes, the model fit well.” What would you like to know?',o:[
 ['Which changes, and why',1,'After enough changes, every model fits. So the changes should be reported and tested with new people.'],
 ['Nothing, the fit is good now',0,'A good fit after many changes is worth much less than a good fit at the first try.'],
 ['If the authors used the latest software',0,'That hardly matters. It matters how they got to the final model.']]}}
],end:{h:'You can judge the fit',t:'<p>Fit means that the predicted and the real matrix look alike. Check <strong>χ²</strong>, <strong>RMSEA</strong> and <strong>CFI</strong>, and look at the single gaps, too. A good fit doesn’t prove your arrows, because other arrows may fit just as well.</p>',
 paper:['The model fit the data well, χ²(5) = 6.10, p = .297, RMSEA = .03, CFI = .99.','The p-value is large, and that’s good news here. RMSEA is below .05, and the CFI is above .95.']}});

// ---------- Latent factors ----------
const LOAD=[{q:'Make the two questions correlate with .56.',ok:(a,b)=>Math.abs(a*b-.56)<.004,t:'.8 · .7 = .56',y:'They correlate because the same hidden thing is behind both. It’s the route rule again: from question 1 up to confidence, then down to question 2.'},{q:'Now question 2 should have nothing to do with confidence.',ok:(a,b)=>b===0&&a>=.5,t:'No link, no correlation',y:'Question 2 now only measures its own things. It doesn’t belong to this scale.'}];
const loadNet=(a,b)=>net({h:186,n:{f:['Confidence',170,34,{oval:1}],q:['Question 1',86,150],r:['Question 2',254,150]},a:[['f','q',{t:p2(a),w:2+a*6,c:'#6f8a3a'}],['f','r',{t:p2(b),w:2+b*6,c:'#6f8a3a'}]]}),loadStats=(a,b)=>stats(['They correlate',p2(a*b)],['Own part of 1',p2(1-a*a)],['Own part of 2',p2(1-b*b)]);
LessonKit.add({id:'factors',title:'Latent factors',scene:LessonKit.scene('roots'),custom:{
 loads:{ok:(K,s)=>(K.st(s).n||0)>=LOAD.length,
  html(K,s){const c=K.st(s),n=c.n||0;c.a??=.5;c.b??=.5;return(n<LOAD.length?`<p class="tag">${LOAD[n].q}</p>`:'')+`<div id="mv">${loadNet(c.a,c.b)}</div><div id="st">${loadStats(c.a,c.b)}</div>`+(n<LOAD.length?slide('la','Loading of question 1',0,.9,.1,c.a,p2(c.a))+slide('lb','Loading of question 2',0,.9,.1,c.b,p2(c.b)):'')+(n?K.fb(1,LOAD[n-1].t,LOAD[n-1].y):'')},
  mount(K,root,s){const c=K.st(s);live(K,root,c,[['la','a'],['lb','b']],()=>{root.querySelector('#mv').innerHTML=loadNet(c.a,c.b);root.querySelector('#st').innerHTML=loadStats(c.a,c.b)},()=>{const n=c.n||0;if(LOAD[n]?.ok(c.a,c.b)){c.n=n+1;K.redraw(c.n<LOAD.length?'#la':'[data-a=next]')}},p2)}}},STEPS:[
{k:'intro',pic:'roots',h:'Latent factors',t:'<p>Three mushrooms pop up in your garden. They always grow at the same time. Under the ground, they are all part of one big network.</p><p>You can’t see confidence or worry either. But you can ask questions, and the answers go together because the same hidden thing is behind them. This hidden thing is called a <strong>latent factor</strong>.</p>',go:'Look for what’s hidden'},
{k:'sort',pic:'roots',h:'What is behind the answers?',t:'<p>Two hidden things are behind these six questions. Sort them.</p>',bins:['Confidence','Worry'],hint:['Is this about trusting yourself?','Is this about thinking that something bad could happen?'],
 cards:[['“I can solve most problems if I try.”',0,'People who trust themselves say yes to this.'],['“I often think about what could go wrong.”',1,'People who worry a lot say yes to this.'],['“I trust my own decisions.”',0,'This goes together with the first question.'],['“My thoughts keep me awake at night.”',1,'This goes together with the other worry question.'],['“It’s hard for me to stop worrying.”',1,'Three questions for one hidden thing. That’s a good number to start with.'],['“I stay calm because I know I can cope.”',0,'It sounds a bit like worry, too, only turned around. Such questions may belong to both factors a little.']],
 after:word('You just did a factor analysis','Researchers do the same with numbers. Questions that belong together correlate strongly with each other, and less with the rest.')},
{k:'loads',pic:'roots',h:'How strongly is it connected?',t:'<p>A <strong>loading</strong> shows how strongly a question depends on the hidden factor. The rest is the question’s own part: other reasons and measurement error.</p>'},
{k:'math',pic:'roots',h:'The factor model',t:'<p>Again, the model predicts a matrix. This time, hidden factors are behind it.</p>',
 f:`${sy('S','Σ')} = ${sy('L','Λ')} ${sy('F','Φ')} Λ<sup>T</sup> + ${sy('T','Θ')}`,
 y:{S:['Σ is the predicted matrix','The correlations of all questions, if the hidden factors are true.'],L:['Λ holds the loadings','You say “lambda”. One row for each question, one column for each factor.'],F:['Φ holds the factors','You say “phi”. Their variances, and how much they correlate. With one factor of variance 1, it’s just the number 1.'],T:['Θ holds the own parts','You say “theta”. What each question measures apart from the factor.']},
 et:'Three questions, loadings of .8, .7 and .6',ex:['Questions 1 and 2: .8 · .7 = .56','Questions 1 and 3: .8 · .6 = .48','Questions 2 and 3: .7 · .6 = .42','Own part of question 1: 1 − .8² = 1 − .64 = .36','You know 6 numbers and ask for 6: three loadings and three own parts. So 3 questions are the minimum for one factor. With 4 questions, you know 10 and ask for 8, so you can test the model.'],
 hood:['How large is something you can’t see?','A hidden factor has no unit, so you have to give it one. There are two common ways. You can set its variance to 1, as we did here. Or you can fix one loading at 1, so that the factor borrows the unit of that question. Both ways fit equally well.']},
{k:'ask',id:'q1',name:'Read the arrows',pic:'roots',h:'In a factor model, the arrows run from the factor to the questions. What does that say?',o:[
 ['The answers create the hidden factor',0,'Then the arrows would run the other way.'],
 ['The hidden factor makes people answer as they do',1,'It’s the common cause of all answers. That’s why the answers correlate.'],
 ['The questions influence each other',0,'In this model, they only go together because of the factor.']],
 v:{pic:'roots',h:'A factor model fits well. Does this prove that “confidence” is a real thing in people’s heads?',o:[
 ['Yes, otherwise the questions wouldn’t correlate',0,'They could correlate for other reasons, for example because they influence each other.'],
 ['No, and factor models are useless',0,'They are very useful. But a factor is a model, not a photo of the mind.'],
 ['No, it only shows that one hidden factor can explain the answers',1,'If the factor is something real is a question for theory and for more research.']]}},
{k:'ask',id:'q2',name:'Use a loading',pic:'roots',h:'A question has a loading of .9. How large is its own part?',o:[
 ['.19',1,'1 − .9² = 1 − .81 = .19. This question is a very good one.'],
 ['.10',0,'You left out the square: 1 − .9 · .9.'],
 ['.81',0,'That’s the part that comes from the factor. The own part is the rest.']],
 v:{pic:'roots',h:'Four questions have loadings of .8, .7, .2 and .8. Which one would you look at again?',o:[
 ['One of those with .8, they are too high',0,'High loadings are good. They show that the question measures the factor.'],
 ['The one with .2',1,'Only .2² = 4% of it comes from the factor. Maybe people misunderstand it.'],
 ['None of them',0,'One of them hardly measures the hidden factor at all.']]}},
{k:'ask',id:'q3',name:'Predict a correlation',pic:'roots',h:'Two questions measure the same factor, with loadings of .6 and .5. Which correlation do you expect?',o:[
 ['1.1',0,'You added them. Along a route, you multiply.'],
 ['.55',0,'That’s the average. Along a route, you multiply.'],
 ['.30',1,'.6 · .5 = .30: up to the factor and down again.']],
 v:{pic:'roots',h:'You really find a correlation of .60 between these two questions, not .30. What could be the reason?',o:[
 ['They share something apart from the factor, such as nearly the same words',1,'Then their own parts correlate. You can add this to the model, if you have a good reason.'],
 ['The factor has disappeared',0,'The factor explains .30. Something else explains the rest.'],
 ['Correlations are always twice as large',0,'If the model is right, the correlation is close to the product of the loadings.']]}},
{k:'ask',id:'q4',name:'Know your plan',pic:'roots',h:'You know in advance which question belongs to which factor, and you want to test that. What do you use?',o:[
 ['Exploratory factor analysis (EFA)',0,'It lets the data suggest the groups. You already have a plan.'],
 ['Confirmatory factor analysis (CFA)',1,'You draw your plan and check if it fits, just like a path model.'],
 ['A correlation of all questions',0,'That’s a start, but it doesn’t test your plan.']],
 v:{pic:'roots',h:'The question “I doubt everything I do” has a loading of −.7 on confidence. Is this a problem?',o:[
 ['Yes, loadings can’t be negative',0,'They can. The sign shows the direction.'],
 ['Yes, the question is bad',0,'−.7 is as strong as .7. It just points the other way.'],
 ['No, the question is simply turned around',1,'People with high confidence say no to it. Before you add up a score, turn such answers around.']]}}
],end:{h:'You can see what’s hidden',t:'<p>A <strong>latent factor</strong> is a hidden cause behind several questions. The <strong>loading</strong> shows how strongly a question depends on it. Two questions of the same factor correlate by the product of their loadings. Plan at least three questions for each factor.</p>',
 paper:['A model with one factor fit the data well. All standardized loadings were between .62 and .84.','“Standardized” means that everything is measured in SDs. Even the weakest question gets .62² = 38% of its differences from the factor.']}});

// ---------- The full SEM ----------
const MIST=[{q:'Two weak questionnaires: set the reliability to .60.',ok:v=>v===.6,t:'Only .30 is left',y:'The true link is .50. But with so much noise in both scales, you only see .50 · .60 = .30.'},{q:'Now clean the window completely.',ok:v=>v===1,t:'A clear view',y:'Without measurement error, you see the true link. No real questionnaire is this good. But a model with hidden factors can take the noise out.'}];
const mistNet=v=>net({h:62,n:{a:['Support',58,31,{oval:1}],b:['Mood',282,31,{oval:1}]},a:[['a','b',{t:p2(.5*v),w:2+v*5,c:BLUE}]]}),mistStats=v=>stats(['The true link','.50'],['The link you see',p2(.5*v)]);
const BIG={h:252,n:{f:['Support',84,72,{oval:1}],g:['Mood',258,72,{oval:1}],a:['Q1',30,190],b:['Q2',84,190],c:['Q3',138,190],d:['Q4',204,190],e:['Q5',258,190],i:['Q6',312,190]},a:[['f','g',{t:'.50',w:5,c:BLUE}],['f','a',{t:'.8'}],['f','b',{t:'.7'}],['f','c',{t:'.8'}],['g','d',{t:'.7'}],['g','e',{t:'.9'}],['g','i',{t:'.8'}]],w:342};
LessonKit.add({id:'fullsem',title:'The full SEM',scene:LessonKit.scene('fogwin'),custom:{
 fog:{ok:(K,s)=>(K.st(s).n||0)>=MIST.length,
  html(K,s){const c=K.st(s),n=c.n||0;c.v??=.8;return(n<MIST.length?`<p class="tag">${MIST[n].q}</p>`:'')+`<div id="mv">${mistNet(c.v)}</div><div id="st">${mistStats(c.v)}</div>`+(n<MIST.length?slide('fg','Reliability of both questionnaires',.4,1,.1,c.v,num(c.v,2,c.v===1)):'')+(n?K.fb(1,MIST[n-1].t,MIST[n-1].y):'')},
  mount(K,root,s){const c=K.st(s),set=()=>{K.S.c.fog=1-c.v;K.paint()};set();live(K,root,c,[['fg','v']],()=>{root.querySelector('#mv').innerHTML=mistNet(c.v);root.querySelector('#st').innerHTML=mistStats(c.v);set()},()=>{const n=c.n||0;if(MIST[n]?.ok(c.v)){c.n=n+1;K.redraw(c.n<MIST.length?'#fg':'[data-a=next]')}},v=>num(v,2,v===1))}}},STEPS:[
{k:'intro',pic:'fogwin',h:'The full SEM',t:'<p>You want to know how support goes with mood. But questionnaires are never perfect. It’s like looking through a foggy window: the link is there, but it looks weaker than it is.</p><p>Now you have both tools to clean the window: path models and latent factors.</p>',go:'Clean the window'},
{k:'fog',pic:'fogwin',h:'Fog makes effects smaller',t:'<p>Reliability tells you how much of a score is real, and how much is noise. 1 means no noise at all.</p>'},
{k:'math',pic:'fogwin',h:'How much gets lost',t:'<p>This is called <strong>attenuation</strong>: noise waters down a correlation.</p>',
 f:`${sy('s','r<sub>seen</sub>')} = ${sy('t','r<sub>true</sub>')} · ${rt(`${sy('a','rel<sub>1</sub>')} · ${sy('b','rel<sub>2</sub>')}`)}`,
 y:{s:['r<sub>seen</sub> is what you find with the scores','You add up the answers and correlate the sums.'],t:['r<sub>true</sub> is the link of the hidden factors','What you would find without any measurement error.'],a:['rel<sub>1</sub> is the reliability of the first scale','The share of its differences that is real. The rest is noise.'],b:['rel<sub>2</sub> is the reliability of the second scale','The same for the other scale.']},
 et:'A true link of .50',ex:['Both scales have a reliability of .80: √(.80 · .80) = .80','Seen: .50 · .80 = .40','With .60 and .70: √.42 = .65, so you see .50 · .65 = .32','And backward: you see .40, and both reliabilities are .80. Then the true link is .40 / .80 = .50.','A full SEM does this for you. It separates each question into the factor and its own part, and it connects only the factors.'],
 hood:['What does the whole model look like?','You put the path model in the middle and the factor model around it: Σ = Λ(I − B)<sup>−1</sup>Ψ(I − B)<sup>−1T</sup>Λ<sup>T</sup> + Θ. From the inside out: the arrows between the factors predict how the factors go together. The loadings turn that into the correlations of the questions. And Θ adds each question’s own part.']},
{k:'intro',pic:'fogwin',h:'Two parts, one drawing',t:`${net(BIG)}<p>Round shapes are hidden, boxes are measured. The <strong>measurement part</strong> connects factors with questions. The <strong>structural part</strong> connects factors with each other.</p><p>Check the measurement part first. If the questions don’t measure what you think, the arrows between the factors mean nothing.</p>`,go:'Got it'},
{k:'sort',pic:'fogwin',h:'Which part is it?',t:'<p>Where in the drawing do these belong?</p>',bins:['Measurement','Structure'],hint:['This connects a hidden factor with a question.','This connects hidden factors with each other.'],
 cards:[['“Question 2 has a loading of .70.”',0,'A loading connects a factor with a question.'],['“Support predicts mood with β = .50.”',1,'This is an arrow between two factors.'],['“Question 6 belongs to mood, not to support.”',0,'It’s about which question measures which factor.'],['“Part of the effect goes through confidence.”',1,'An indirect effect between factors.'],['“The own parts of questions 1 and 2 correlate.”',0,'They share something apart from the factor. That belongs to the measurement.']]},
{k:'ask',id:'q1',name:'Work with the fog',pic:'fogwin',h:'The true link is .60. Both questionnaires have a reliability of .70. What do you see in the scores?',o:[
 ['.60',0,'You would only see that without any noise.'],
 ['.42',1,'√(.70 · .70) = .70, and .60 · .70 = .42.'],
 ['.86',0,'You divided. Noise makes a link look weaker, not stronger.']],
 v:{pic:'fogwin',h:'You see a correlation of .30. Both scales have a reliability of .75. How strong is the true link?',o:[
 ['.40',1,'.30 / .75 = .40.'],
 ['.225',0,'You multiplied. That’s the way from the true link to the scores. You want to go back.'],
 ['.30',0,'The scores contain noise, so the true link is stronger.']]}},
{k:'ask',id:'q2',name:'Keep the order',pic:'fogwin',h:'Your full SEM doesn’t fit. What do you check first?',o:[
 ['If there are enough arrows between the factors',0,'That comes later. First you need to know what the factors are.'],
 ['If the sample is random',0,'That’s important, but it’s not the first place to look for bad fit.'],
 ['If the questions measure their factors well',1,'Fit the measurement part alone. If it doesn’t fit, the rest can’t work.']],
 v:{pic:'fogwin',h:'The measurement part fits well, but the full model doesn’t. Where is the problem?',o:[
 ['In the questions',0,'They passed their test.'],
 ['In the arrows between the factors',1,'You left out an arrow that the data want. Look for the largest gap.'],
 ['In the computer',0,'Unlikely. Compare the two models: what is different?']]}},
{k:'ask',id:'q3',name:'Know what it can’t fix',pic:'fogwin',h:'What does an SEM with latent factors correct for?',o:[
 ['Random measurement error',1,'The noise goes into the own parts of the questions, not into the links.'],
 ['Questions that measure the wrong thing',0,'If all questions ask about tiredness, the factor is tiredness, whatever you call it.'],
 ['Confounders that you haven’t measured',0,'No model can hold constant what you haven’t measured.']],
 v:{pic:'fogwin',h:'“We used SEM, so our results are causal.” What do you think?',o:[
 ['Right, the arrows show causes',0,'You drew the arrows yourself. The model takes them for granted.'],
 ['Wrong, SEM can never be used for causes',0,'It can, if the design and the drawing are good. But the method alone isn’t enough.'],
 ['The method doesn’t make them causal, the design has to',1,'SEM works out numbers for your arrows. If the arrows are right depends on what you know and how you collected the data.']]}},
{k:'ask',id:'q4',name:'Read a diagram',pic:'fogwin',h:'In a diagram, one variable is drawn as a circle and three as boxes. Arrows run from the circle to the boxes. What is it?',t:net({h:150,n:{f:['?',170,34,{oval:1}],a:['Q1',90,120],b:['Q2',170,120],c:['Q3',250,120]},a:[['f','a'],['f','b'],['f','c']]}),o:[
 ['Three causes of one outcome',0,'Then the arrows would run from the boxes to the circle.'],
 ['One hidden factor, measured by three questions',1,'Circles are hidden, boxes are measured.'],
 ['Three groups with one average',0,'Groups would look different. Circles are hidden factors, and boxes are measured variables.']],
 v:{pic:'fogwin',h:'You have 40 people and a model with 5 factors and 25 questions. What is the problem?',o:[
 ['There are too many people',0,'More people are always welcome here.'],
 ['There is none, SEM works with small samples',0,'With so few people, the numbers jump around, or the program finds no answer at all.'],
 ['The model asks for far too many numbers from so few people',1,'SEM needs large samples. A few hundred people are common.']]}}
],end:{h:'You can read a full SEM',t:'<p>A full SEM has two parts. The <strong>measurement part</strong> connects hidden factors with questions, and the <strong>structural part</strong> connects the factors with each other. This takes out random measurement error, which makes links look weaker. It can’t fix bad questions or missing confounders.</p>',
 paper:['In the structural model, support predicted mood (β = .50, p < .001). The correlation of the sum scores was .40.','The same people, the same questions. The difference between .40 and .50 is the fog that the model has taken away.']}});

// ---------- The same measure in different groups? ----------
const ODD=[{w:2,t:'Question 3 has another starting point',y:'At the same confidence, people in group B give higher answers to this question. Its <strong>intercept</strong> differs. If you compare averages, group B looks more confident than it is.',L:[[[1.5,.5],[1.5,.5]],[[1,.45],[1,.45]],[[1.2,.42],[2.8,.42]],[[2,.4],[2,.4]]]},{w:1,t:'Question 2 has another slope',y:'In group B, this question hardly depends on confidence. Its <strong>loading</strong> differs, so it doesn’t even measure the same thing in both groups.',L:[[[1.5,.5],[1.5,.5]],[[1,.5],[2.9,.12]],[[1.8,.4],[1.8,.4]],[[1.2,.48],[1.2,.48]]]}];
const oddPic=(q,i)=>{const p=chart({x:[0,10],y:[0,7.4],h:206,yt:[1,3,5,7],xl:'Hidden confidence',yl:'Answer'}),[a,b]=q.L[i];return p.svg(line(p,...a,BLUE)+line(p,...b,'#dc9a45','9 7')+`<text x="${p.X(.4)}" y="24" style="fill:#2f5a75;font-size:19px">Group A</text><text x="${p.X(.4)}" y="44" style="fill:#8a5410;font-size:19px">- - Group B</text>`,`Question ${i+1}. Group A starts at ${a[0]} and rises by ${a[1]}. Group B starts at ${b[0]} and rises by ${b[1]}.`)};
LessonKit.add({id:'invariance',title:'The same measure in different groups?',scene:LessonKit.scene('rulers'),custom:{
 oddone:{ok:(K,s)=>(K.st(s).n||0)>=ODD.length,
  html(K,s){const c=K.st(s),n=c.n||0,sh=c.show,q=ODD[n-(sh?1:0)],i=c.at??0;return`<p class="tag">${sh?'':`Questionnaire ${n+1}: which question treats the groups differently?`}</p>`+chips([0,1,2,3].map(k=>chip(`data-q="${k}"`,`Question ${k+1}`,k===i)),'sm')+oddPic(q,i)+(sh?'':chips([chip('data-pick="1"',`It’s question ${i+1}`)]))+(c.say?K.fb(...c.say):'')+(sh&&n<ODD.length?chips([chip('data-new="1"','Next questionnaire')]):'')},
  click(K,d,s){const c=K.st(s),n=c.n||0;if(d.new){c.show=0;c.say=0;c.at=0;return'[data-q="0"]'}if(d.q!==undefined){c.at=+d.q;if(!c.show)c.say=0;return`[data-q="${d.q}"]`}if(!d.pick)return false;const q=ODD[n],i=c.at??0;if(i===q.w){c.n=n+1;c.show=1;c.say=[1,q.t,q.y];return c.n<ODD.length?'[data-new]':0}c.say=[0,'This one is fair','Both lines are the same. Someone with a given confidence answers in the same way, in both groups.'];return'[data-pick]'}}},STEPS:[
{k:'intro',pic:'rulers',h:'The same measure in different groups?',t:'<p>You compare the confidence of younger and older people, with the same questionnaire. The older ones score higher.</p><p>But what if a question means something else to them? Then you compare two people with two different rulers. Before you compare groups, check the ruler. This is called <strong>measurement invariance</strong>.</p>',go:'Check the rulers'},
{k:'oddone',pic:'rulers',h:'Find the unfair question',t:'<p>Each line shows how people with more or less confidence answer. A fair question has the same line in both groups.</p>'},
{k:'fill',pic:'rulers',h:'What one unfair question does',t:'<p>Both groups are equally confident. Question 3 gives group B one point extra. What do the averages say?</p>',
 show:(v,n)=>tbl(['','Q1','Q2','Q3','Q4','Average'],[['Group A','3','3','3','3',v[0]??'?'],['Group B','3','3','4','3',v[1]??'?']],n<2?[n,5]:null),
 tasks:[{q:'Group A: (3 + 3 + 3 + 3) / 4',o:['3.0','12','4.0'],a:'3.0',yes:'All answers are 3, so the average is 3.',no:'Add up the four answers and divide by 4.'},{q:'Group B: (3 + 3 + 4 + 3) / 4',o:['4.00','3.00','3.25'],a:'3.25',yes:'13 / 4 = 3.25.',no:'The sum is 13. Divide it by 4.'},{q:'How much of the difference of 0.25 is real?',o:['All of it','Nothing','Half of it'],a:'Nothing',yes:'Both groups are equally confident. The whole difference comes from question 3.',no:'Remember: the hidden confidence is the same in both groups.'}],
 after:word('A false difference','With many people, this 0.25 would even be significant. A large sample can’t repair an unfair question.')},
{k:'math',pic:'rulers',h:'What has to be the same?',t:'<p>Each answer follows a line, just like in Level 2. Only this time, the predictor is hidden.</p>',
 f:`answer = ${sy('t','τ')} + ${sy('l','λ')} · ${sy('x','ξ')} + ${sy('e','ε')}`,
 y:{t:['τ is the intercept','You say “tau”. The answer you expect if the hidden factor is 0. To compare <strong>averages</strong>, it has to be the same in all groups.'],l:['λ is the loading','How much the answer rises with the hidden factor. To compare <strong>links</strong> with other things, it has to be the same.'],x:['ξ is the hidden factor','You say “xi”. This is what you really want to compare.'],e:['ε is the question’s own part','It may differ between groups. For most comparisons, that’s no problem.']},
 et:'Test it step by step',ex:['1. Same pattern: the same questions belong to the same factors in both groups. χ² = 60, df = 48.','2. Same loadings: χ² = 65, df = 54. It rises by 5 for 6 df, p = .54. That’s fine.','3. Same intercepts: χ² = 85, df = 60. It rises by 20 for 6 df, p = .003. Something is wrong here.','Let question 3 have its own intercept in each group: now χ² = 69, df = 59. Compared with step 2, that’s a rise of 4 for 5 df, p = .55. Fine again.','The steps are called <strong>configural</strong>, <strong>metric</strong> and <strong>scalar</strong> invariance.'],
 hood:['Can you still compare the groups?','Yes, if enough questions are fair. This is called partial invariance. As a rule of thumb, at least two questions for each factor should have the same loadings and intercepts. They connect the two rulers. The unfair question stays in the model, but with its own numbers in each group, so it no longer creates a false difference.']},
{k:'ask',id:'q1',name:'Know what you need',pic:'rulers',h:'You want to compare the average confidence of two groups. What has to be the same in both?',o:[
 ['Only the number of people',0,'Groups can have different sizes. The questions have to work in the same way.'],
 ['The loadings and the intercepts',1,'Then the same answer means the same confidence in both groups.'],
 ['The average answers',0,'If they had to be the same, there would be nothing to compare.']],
 v:{pic:'rulers',h:'You only want to know if confidence is linked to mood in the same way in both groups. What has to be the same?',o:[
 ['The loadings',1,'The unit of the ruler has to be the same. A different starting point doesn’t change a slope.'],
 ['The intercepts, but not the loadings',0,'It’s the other way round. Without the same loadings, one step means something else in each group.'],
 ['Nothing at all',0,'If one step on the scale means something else in each group, you can’t compare the slopes.']]}},
{k:'ask',id:'q2',name:'Find the unfair question',pic:'people',h:'A questionnaire about depression asks: “Do you wake up at night?” You compare new parents with other people. What could happen?',o:[
 ['Nothing, it’s the same question for everyone',0,'The words are the same. But parents may wake up for another reason.'],
 ['New parents look more depressed than they are',1,'They wake up because of the baby. At the same level of depression, they say yes more often: a different intercept.'],
 ['New parents look less depressed than they are',0,'They wake up more often, so their score goes up, not down.']],
 v:{pic:'people',h:'You translate a questionnaire into another language. One question now sounds much stronger. What may happen?',o:[
 ['People agree with it less often, although they feel the same',1,'The ruler is different now. Check the invariance before you compare the two countries.'],
 ['It has no effect, the numbers are the same',0,'The numbers are the same, but the words behind them have changed.'],
 ['The whole questionnaire is ruined',0,'If the other questions are fair, you can still compare the groups.']]}},
{k:'ask',id:'q3',name:'Handle a broken step',pic:'rulers',h:'The loadings are the same, but the intercepts are not. What do you do?',o:[
 ['Compare the averages anyway',0,'Then a false difference may slip in.'],
 ['Give up on the whole study',0,'That’s too early. Maybe it’s only one question.'],
 ['Find the unfair question and give it its own intercept in each group',1,'Then say so in your paper. This is called partial invariance.']],
 v:{pic:'rulers',h:'Someone deletes questions until the test passes, and doesn’t mention it. What is wrong with that?',o:[
 ['Nothing, the remaining questions are fair',0,'Perhaps, but nobody can check it. And the scale may no longer measure the same thing.'],
 ['The readers don’t know what was measured in the end',1,'Changes are fine if you report them and explain why.'],
 ['You must never delete a question',0,'You can, if you have a good reason and tell your readers.']]}},
{k:'ask',id:'q4',name:'Think of time, too',pic:'rulers',h:'You ask the same people about their stress every year. Do you need to think about invariance?',o:[
 ['No, they are the same people',0,'But the questions may change their meaning as people get older.'],
 ['Yes, the questions have to mean the same every year',1,'Otherwise you can’t tell if the stress has changed or the ruler. You will need this in Level 8.'],
 ['Only if someone drops out',0,'That’s another problem. Here, it’s about the meaning of the questions.']],
 v:{pic:'rulers',h:'Two groups differ by half a point on a scale. Nobody has checked the invariance. What can you say?',o:[
 ['The groups differ in the hidden thing',0,'Maybe. But one unfair question could be behind it.'],
 ['The difference must be false',0,'It may be real. You just can’t know it yet.'],
 ['The answers differ, but the reason isn’t clear yet',1,'It could be the hidden thing or the ruler. Check the ruler first.']]}}
],end:{h:'You can check the ruler',t:'<p>Before you compare groups, the questions have to work in the same way in all of them. Same <strong>loadings</strong> let you compare links, and same <strong>intercepts</strong> let you compare averages. If one question is unfair, let it differ and say so.</p>',
 paper:['We found partial scalar invariance: the intercept of item 3 differed between the groups, so we let it vary.','All other loadings and intercepts were the same. So the authors can still compare the averages of the hidden factor.']}});
})();
