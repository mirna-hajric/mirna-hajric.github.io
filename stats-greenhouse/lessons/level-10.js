// Level 10: DSEM and continuous time
(()=>{
const U=LessonKit.ui,{fr,sy,one,num,lim,chips,chip,stats,slide,tbl,chart,live,word}=U;
const BLUE='#4d7f9e',GOLD='#f0b45a',RED='#d0562f',GREEN='#6f8a3a',GRAY='#b9a88c',INK='#1d1210',CLAY='#a84a28',SOFT='#6e4a34',p2=v=>num(v,2,false);
// a smooth curve y = f(x) from a to b
const curve=(p,f,a,b,col,w=4)=>`<path d="${Array.from({length:81},(_,i)=>a+(b-a)*i/80).map((x,i)=>`${i?'L':'M'}${p.X(x)} ${p.Y(f(x))}`).join('')}" fill="none" stroke="${col}" stroke-width="${w}"/>`;

// ---------- A little Bayes ----------
const YEL=i=>i<8||i>=10&&(i*7)%90<18,trayPic=p=>{const w=340,h=258,c=[...Array(100).keys()];return`<div class="plot"><svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${['','A tray with 100 green plants','10 of the 100 plants have a red bug','8 plants with a bug and 18 plants without one have yellow leaves','Only the 26 plants with yellow leaves are left. 8 of them have a bug.'][p]}">${c.map(i=>{const x=26+(i%10)*32,y=22+(i/10|0)*24,yel=p>2&&YEL(i),bug=p>1&&i<10,off=p>3&&!yel;return`<g opacity="${off?.12:1}" shape-rendering="crispEdges"><rect x="${x-9}" y="${y-8}" width="18" height="16" fill="${INK}"/><rect x="${x-7}" y="${y-6}" width="14" height="12" fill="${yel?'#f7cf6b':GREEN}"/><rect x="${x-7}" y="${y-6}" width="6" height="3" fill="#ffffff55"/>${bug?`<rect x="${x-1}" y="${y-2}" width="10" height="9" fill="${INK}"/><rect x="${x+1}" y="${y}" width="6" height="5" fill="${RED}"/>`:''}</g>`}).join('')}</svg></div>`};
const GUESS=['8%','31%','80%'],TRAY=['Show the 10 plants with pests','Turn the leaves yellow','Keep only the yellow ones'];
LessonKit.add({id:'bayes',title:'A little Bayes',scene:LessonKit.scene('leaftray'),custom:{
 tray:{ok:(K,s)=>(K.st(s).p||0)>3,
  html(K,s){const c=K.st(s),p=c.p||0;return(p<1?`<p class="tag">One plant has a yellow leaf. How likely does it have pests? Take a guess!</p>${chips(GUESS.map((g,i)=>chip(`data-n="g${i}"`,g)),'sm')}`:trayPic(p)+(p<4?chips([chip('data-n="go"',TRAY[p-1])]):stats(['Yellow','26'],['With pests','8'],['8 / 26','31%'])))+(c.say?K.fb(...c.say):'')},
  click(K,d,s){if(!d.n)return false;const c=K.st(s);if(d.n!=='go'){c.g=+d.n[1];c.p=1;c.say=null;return'[data-n=go]'}c.p=(c.p||1)+1;c.say=c.p===2?[1,'10 of 100','These are your pests. Most plants are healthy.']:c.p===3?[1,'8 and 18','8 of the 10 plants with pests turn yellow. That’s 80%. But 18 of the 90 healthy ones turn yellow, too. That’s only 20%, but of many more plants!']:[1,c.g===1?'You guessed it!':'Only 31%',(c.g===2?'You guessed 80%, like most people. ':'')+'26 plants are yellow, and 8 of them have pests. The leaf made pests more likely: from 10% to 31%. But they are still rare.'];return c.p>3?0:'[data-n=go]'}}},STEPS:[
{k:'intro',pic:'leaftray',h:'A little Bayes',t:'<p>So far, you asked: if nothing is going on, how surprising are my data? That’s the p-value.</p><p>But often you want to turn this around: now that I have seen the data, what should I <strong>believe</strong>? This way of thinking is named after Thomas Bayes. You need it now, because the models in this level are usually estimated in this way. Start with a tray of plants: some of them have yellow leaves.</p>',go:'Look at a leaf'},
{k:'tray',pic:'leaftray',h:'100 plants in a tray',t:'<p>10 of 100 plants have pests. With pests, 80% get yellow leaves. Without pests, 20% get them, too.</p>'},
{k:'fill',pic:'leaftray',h:'And another sign',t:'<p>You have 26 yellow plants: 8 with pests and 18 without. Now you check for sticky leaves. Again, 80% of the plants with pests have them, and 20% of the healthy ones.</p>',
 show:(v,n)=>tbl(['','Pests','Healthy'],[['Yellow',8,18],['Yellow and sticky',v[0]??'?',v[1]??'?']],n<2?[1,n+1]:null)+(v[2]?stats(['Likely to have pests',v[2]]):''),
 tasks:[{q:'How many plants with pests are also sticky? 80% of 8',o:['8','6.4','1.6'],a:'6.4',yes:'On average, 6.4 of the 8.',no:'.80 · 8.'},{q:'And how many healthy ones? 20% of 18',o:['14.4','2.0','3.6'],a:'3.6',yes:'So you have 6.4 + 3.6 = 10 plants with both signs.',no:'.20 · 18.'},{q:'Now a plant is yellow <strong>and</strong> sticky. How likely does it have pests? 6.4 / 10',o:['.64','.31','.96'],a:'.64',yes:'10%, then 31%, then 64%. Each sign changes your belief a bit more.',no:'Divide the plants with pests by all plants with both signs.'}],
 after:word('Today’s answer is tomorrow’s start','After the first sign, you believed 31%. This was your new starting point for the second sign. That’s the whole idea: you learn step by step.')},
{k:'math',pic:'leaftray',h:'Bayes’ rule',t:'<p>You did it by counting. Here is the same thing as a formula.</p>',
 f:`${sy('p','P(H | D)')} = ${fr(`${sy('l','P(D | H)')} · ${sy('h','P(H)')}`,sy('d','P(D)'))}`,
 y:{p:['The posterior: what you believe afterwards','H is your idea: “This plant has pests.” D is what you see: a yellow leaf. The line means “if you know that”.'],l:['The likelihood: how well the data fit your idea','If a plant has pests, how often are its leaves yellow? Here: .80.'],h:['The prior: what you believed before','1 in 10 plants has pests: .10.'],d:['How common the data are in general','26 of 100 plants are yellow: .26.']},
 et:'The yellow leaf',ex:['P(H | D) = .80 · .10 / .26','= .08 / .26 = .31','Look how different the two sides are: P(yellow | pests) = .80, but P(pests | yellow) = .31.','A p-value is of the first kind: the data, if an idea is true. The posterior is of the second kind: the idea, if you know the data.'],
 hood:['What do you get for a whole model?','A model has many unknown numbers. For each of them, you start with a prior, for example “it could be anything”. The program then draws thousands of values that fit both the prior and the data. The middle of these values is your estimate. The range that holds 95% of them is the <strong>95% credible interval</strong>. It says what many people think a confidence interval says: given the model and the prior, the true value lies in it with a probability of 95%.']},
{k:'sort',pic:'leaftray',h:'Before, data, after',t:'<p>Which piece of Bayes’ rule is it?</p>',bins:['Prior','Likelihood','Posterior'],hint:['It’s what you believed before you looked.','It says how often you see such data if the idea is true.','It’s what you believe after you looked.'],
 cards:[['“About 1 in 10 plants has pests.”',0,'You know this before you look at any leaf.'],['“If it has pests, the leaves are yellow in 8 of 10 cases.”',1,'The data, if the idea is true.'],['“Now that I’ve seen the leaf, I’m 31% sure that it has pests.”',2,'Your belief after the data.'],['“Before the study, most experts expected a small effect.”',0,'This is a belief from before the data. In a paper, it can become the prior.']],
 after:word('Is a prior unfair?','Two people can start with different beliefs. So say openly which prior you used. With a lot of data, the prior hardly matters any more, and both end up in almost the same place.')},
{k:'ask',id:'q1',name:'Think of the rare case',pic:'leaftray',h:'1% of people have an illness. A test finds 90% of them, but it’s also positive for 9% of healthy people. Your test is positive. How likely are you ill?',o:[
 ['About 90%',0,'That’s how often ill people get a positive test. You need it the other way round.'],
 ['About 9%',1,'Think of 1,000 people: 10 are ill, and 9 of them test positive. 990 are healthy, and 89 of them test positive. 9 / 98 = .09.'],
 ['About 50%',0,'Think of 1,000 people and count, just like with the plants.']],
 v:{pic:'leaftray',h:'Half of your plants have pests. 80% of those and 20% of the healthy ones have yellow leaves. How likely does a yellow plant have pests?',o:[
 ['.80',1,'Of 100 plants: 40 with pests and 10 healthy ones are yellow. 40 / 50 = .80. With another prior, you get another answer!'],
 ['.31',0,'That was with a prior of 10%.'],
 ['.50',0,'That’s the prior. The yellow leaf tells you something, too.']]}},
{k:'ask',id:'q2',name:'Don’t mix up the two sides',pic:'people',h:'A study finds p = .03. Someone says: “So the null hypothesis has a probability of 3%.” Is that right?',o:[
 ['Yes, that’s what p means',0,'p says how rare such data are <strong>if</strong> the null hypothesis is true.'],
 ['Only if the sample is large',0,'The size of the sample doesn’t turn the sentence around.'],
 ['No, that would be a posterior, and you need a prior for it',1,'p is about the data, not about the idea. You know this from Level 0.']],
 v:{pic:'people',h:'A paper reports: carry-over .30, 95% <strong>credible</strong> interval [.18, .42]. What may you say?',o:[
 ['95% of all people lie between .18 and .42',0,'The interval is about one number, not about people.'],
 ['Given the model and the prior, the value lies in there with a probability of 95%',1,'With a credible interval, this sentence is allowed.'],
 ['The value is exactly .30',0,'.30 is only the middle of what is plausible.']]}},
{k:'ask',id:'q3',name:'Know when the prior matters',pic:'leaftray',h:'Two researchers start with very different beliefs. Then they see data from 10,000 people. What happens?',o:[
 ['They end up with almost the same belief',1,'With so much data, the starting point hardly matters.'],
 ['They will never agree',0,'The data pull both of them to the same place.'],
 ['The one with the stronger belief is right',0,'The strength of a belief doesn’t make it true.']],
 v:{pic:'leaftray',h:'You have data from only 5 people. How much does your prior matter?',o:[
 ['Not at all, data are data',0,'5 people don’t tell you much. So what you believed before still counts.'],
 ['It decides everything, always',0,'With more data, it matters less and less.'],
 ['A lot, so explain it and try other priors, too',1,'If the result changes a lot with another prior, say so.']]}},
{k:'ask',id:'q4',name:'Update your belief',pic:'leaftray',h:'After the first sign, you are 31% sure. Then you see a second sign. What is your prior now?',o:[
 ['10%, as at the beginning',0,'You have learned something since then.'],
 ['31%',1,'The posterior of the first step is the prior of the next one.'],
 ['0%, you start again',0,'Then you would throw away what you know.']],
 v:{pic:'leaftray',h:'A plant with a prior of 10% has <strong>green</strong> leaves. What happens to your belief that it has pests?',o:[
 ['It gets smaller',1,'Most plants with pests are yellow. Of 74 green plants, only 2 have pests: about 3%.'],
 ['It stays at 10%',0,'Green leaves are a sign, too.'],
 ['It gets larger',0,'Plants with pests are usually yellow. So green speaks against it.']]}}
],end:{h:'You can update a belief',t:'<p>Bayes’ rule turns the question around: how likely is my idea, now that I have seen the data? You start with a <strong>prior</strong>, look at the data, and get a <strong>posterior</strong>. Its 95% range is called a <strong>credible interval</strong>.</p>',
 paper:['The model was estimated with Bayesian methods and weakly informative priors. The effect was 0.30, 95% CrI [0.18, 0.42].','“CrI” is the credible interval. 0 isn’t in it, so an effect of 0 isn’t among the most plausible values.']}});

// ---------- Many moments per person ----------
const WAVE=[.3,.7,0,.6,1.2,-.2,.1,0,-.3,-1.3,-.9,.1,.2,-.7,.3,-1,-.4,-.2,-.3,.1,-.3,-.1,.4,.1,.7,-1.3,-.6,.8,.9,.8],MISS=[7,16,22],DAYT=[-1.3,.4,.9],moodAt=(i,n)=>5+WAVE[i]+(n<1?(i/3-5)*.32:0)+(n<2?DAYT[i%3]:0);
const diaryPic=n=>{const p=chart({x:[.7,11.2],y:[1,9.4],h:244,xt:[1,4,7,10],yt:[2,5,8],xl:'Day',yl:'Mia’s mood'}),X=i=>p.X(1+i/3+.1),I=WAVE.map((_,i)=>i).filter(i=>!MISS.includes(i));return p.svg((n>2?`<path d="M${p.X(.7)} ${p.Y(5)}H${p.X(11.2)}" stroke="${SOFT}" stroke-width="2" stroke-dasharray="6 5"/>`:'')+`<path d="${I.map((i,k)=>`${!k||n>2&&I[k-1]!==i-1?'M':'L'}${X(i)} ${p.Y(moodAt(i,n))}`).join('')}" fill="none" stroke="${GRAY}" stroke-width="2.5"/>`+(n<1?`<path d="M${X(0)} ${p.Y(5-1.6)}L${X(29)} ${p.Y(5+1.5)}" stroke="${RED}" stroke-width="4" stroke-dasharray="8 6"/>`:'')+I.map(i=>`<rect x="${X(i)-4}" y="${p.Y(moodAt(i,n))-4}" width="8" height="8" fill="${n===1&&i%3===0?BLUE:GREEN}" stroke="${INK}" stroke-width="1.5"/>`).join('')+(n===2?MISS.map(i=>`<text x="${X(i)}" y="${p.Y(8.2)}" text-anchor="middle" style="font-size:26px;fill:${CLAY}">?</text><path d="M${X(i)} ${p.Y(7.9)}V${p.Y(1)}" stroke="${CLAY}" stroke-width="2" stroke-dasharray="3 4"/>`).join(''):''),['Mia’s mood rises over ten days and zigzags','Without the trend, the mornings are still lower','Three moments are missing','Only ups and downs around the usual level of 5 are left'][n])};
const CLEAN=[{q:'Look at the red dashed line. What is it?',w:1,t:'A trend',y:'Mia’s mood rises slowly, maybe because her vacation is coming closer. A trend makes neighboring moments look alike, even if nothing carries over. So take it out.'},{q:'And the blue squares: what do they have in common?',w:0,t:'A daily rhythm',y:'They are all mornings. Mia isn’t a morning person! This happens every day, so take it out, too.'},{q:'What is behind the question marks?',w:2,t:'Missed moments',y:'Mia didn’t hear her phone. Leave these places empty, but don’t push the rest together. Otherwise, the time between two moments would be wrong. Now only the ups and downs around her usual level are left.'}];
LessonKit.add({id:'moments',title:'Many moments per person',scene:LessonKit.scene('signals'),custom:{
 cleandiary:{ok:(K,s)=>(K.st(s).n||0)>=CLEAN.length,
  html(K,s){const c=K.st(s),n=c.n||0,q=CLEAN[n];return diaryPic(n)+(c.say&&c.say[0]?K.fb(...c.say):'')+(q?`<p class="tag">${q.q}</p>${chips(['A daily rhythm','A trend','Missed moments'].map((t,i)=>chip(`data-k2="${i}"`,t)),'sm')}`:'')+(c.say&&!c.say[0]?K.fb(...c.say):'')},
  click(K,d,s){if(d.k2===undefined)return false;const c=K.st(s),q=CLEAN[c.n||0];if(+d.k2===q.w){c.n=(c.n||0)+1;c.say=[1,q.t,q.y];return c.n<CLEAN.length?`[data-k2="${d.k2}"]`:0}c.say=[0,'Look again',['The line goes from the bottom left to the top right. Does this repeat every day, or is it one slow change?','Count the days between two blue squares. How often do they come?','There is no square at these places at all.'][c.n||0]];return`[data-k2="${d.k2}"]`}}},STEPS:[
{k:'intro',pic:'signals',h:'Many moments per person',t:'<p>Phones made a new kind of study possible. They ring five times a day and ask: how do you feel right now? After two weeks, you have dozens of moments for each person.</p><p>Level 7 asked how people <strong>grow</strong>. Here, the usual level stays where it is. The ups and downs are the interesting part: what goes on inside a person from one moment to the next?</p>',go:'Open a diary'},
{k:'cleandiary',pic:'signals',h:'Clean up the diary',t:'<p>Mia answered three times a day for ten days. Three things hide her real ups and downs.</p>'},
{k:'fill',pic:'signals',h:'How many moments?',t:'<p>In a real study, 43 people with tinnitus, a constant ringing in the ears, answered questions on their phones. On average, each of them answered 118 times.</p>',
 show:(v,n)=>tbl(['Study','Moments'],[['43 people, 118 answers each',v[0]??'?'],['Your study: 5 a day for 14 days',v[1]??'?'],['… if people miss 20%',v[2]??'?']],n<3?[n,1]:null),
 tasks:[{q:'How many moments are that in total? 43 · 118',o:['161','5,074','50,740'],a:'5,074',yes:'The study had 5,079, because 118 is rounded. With so few people, this is still a lot of data!',no:'About 40 times 120.'},{q:'You plan 5 signals a day for 14 days. How many moments does each person have at most?',o:['19','700','70'],a:'70',yes:'5 · 14 = 70.',no:'Multiply the signals by the days.'},{q:'People usually miss some signals. If they miss 20%, how many are left?',o:['50','56','14'],a:'56',yes:'.80 · 70 = 56. Plan for this from the start.',no:'80% of 70 are left.'}]},
{k:'math',pic:'signals',h:'What is a moment made of?',t:'<p>The model takes each answer apart.</p>',long:1,
 f:`mood<sub>ti</sub> = ${sy('m','μ<sub>i</sub>')} + ${sy('b','β<sub>1</sub>')} day + ${sy('r','β<sub>2</sub>')} morning + ${sy('w','w<sub>ti</sub>')}`,
 y:{m:['μ<sub>i</sub> is the usual level of person i','It stays the same during the whole study. It’s the anchor from Level 9.'],b:['β<sub>1</sub> is the trend','How much the mood changes from day to day, for everyone.'],r:['β<sub>2</sub> is the daily rhythm','How different mornings are.'],w:['w<sub>ti</sub> is the wave','What is left: the ups and downs that you want to understand.']},
 et:'Day 10 in the morning',ex:['Mia’s usual level: 5. Trend: +0.1 a day. Mornings: −1.','You expect 5 + 0.1 · 10 − 1 = 5.','She answers 4. So the wave is −1: this moment is worse than you would expect.','<strong>If you forget the trend:</strong> I made up long diaries with a true carry-over of .30. With a trend that nobody took out, it looked like .75!'],
 hood:['When is a diary “stationary”?','When three things stay the same over the whole study: the usual level, how strongly it swings, and how much carries over. Then it doesn’t matter if you look at the first week or the second one. Trends and rhythms break this rule, so you put them into the model. But if somebody’s whole pattern changes in the middle, for example after a breakup, a simple model like this isn’t enough.']},
{k:'sort',pic:'signals',h:'Growth or ups and downs?',t:'<p>Do you need a growth model from Level 7, or a model for ups and downs?</p>',bins:['Growth','Ups and downs'],hint:['It goes in one direction over a long time.','It goes up and down around a usual level.'],
 cards:[['How many words a child knows from age 1 to 6',0,'It goes up and doesn’t come back down.'],['How strong the wish for a cigarette is during a day',1,'It comes and goes.'],['How well people walk in the months after an operation',0,'They get better step by step.'],['How healthy adults feel over two weeks',1,'Good and bad moments around a level that stays the same.']],
 after:word('The name of the model','Models for many moments of many people are called <strong>dynamic structural equation models</strong>, or DSEM. They bring three things together: many moments over time, many people, and arrows as in a SEM. As a very rough guide, you want dozens of moments for each person.')},
{k:'ask',id:'q1',name:'Choose the kind of model',pic:'signals',h:'You want to know if a stressful moment is followed by a worse mood a few hours later. What do you need?',o:[
 ['One questionnaire a year for five years',0,'A few hours are much shorter than a year.'],
 ['Many moments on each day, and a model for ups and downs',1,'The study has to be as fast as the thing that you want to see.'],
 ['A growth model with a start and a speed',0,'The mood doesn’t grow in one direction here. It goes up and down.']],
 v:{pic:'signals',h:'What is the difference to the models in Level 9?',o:[
 ['There are many more moments for each person',1,'So you can even see how single people differ in their ups and downs.'],
 ['There are no usual levels any more',0,'There are. Everyone still has their own.'],
 ['There are no arrows any more',0,'There are. From one moment to the next.']]}},
{k:'ask',id:'q2',name:'Beware of trends',pic:'signals',h:'People feel a bit better every day of the study. You forget to put the day into the model. What happens?',o:[
 ['The carry-over looks smaller than it is',0,'With a trend, neighbors look more alike, not less.'],
 ['Nothing, a trend doesn’t matter',0,'You saw that .30 can turn into .75.'],
 ['The carry-over looks larger than it is',1,'Neighboring moments are alike because of the trend, not because something carries over.']],
 v:{pic:'signals',h:'Everyone is more tired in the evening. Why should the model know the time of day?',o:[
 ['Otherwise it takes the daily rhythm for real ups and downs',1,'The rhythm repeats every day. You want to know what happens on top of it.'],
 ['Because people like clocks',0,'Maybe! But there is a better reason.'],
 ['To make the table longer',0,'It adds a column, not rows.']]}},
{k:'ask',id:'q3',name:'Handle a gap',pic:'signals',h:'Tom answered at 9, 12 and 21 o’clock. He missed the signals at 15 and 18. What do you do?',o:[
 ['Pretend that 21 came right after 12',0,'Then 9 hours look like 3 hours.'],
 ['Leave two empty places in between',1,'Then the model knows that more time has passed.'],
 ['Delete the whole day',0,'You would lose three good answers.']],
 v:{pic:'signals',h:'People miss signals mostly when they are very stressed. What is the problem?',o:[
 ['None, a few gaps are normal',0,'Gaps are normal. But these gaps have a reason.'],
 ['The program can’t work with gaps',0,'It can. The problem is which moments are missing.'],
 ['The most stressful moments are missing, so stress looks lower than it is',1,'You know this from “Long and wide tables”.']]}},
{k:'ask',id:'q4',name:'Spend your moments well',pic:'signals',h:'What do you gain if you ask each person 100 times instead of 10 times?',o:[
 ['You can see how single people differ in their ups and downs',1,'With 10 moments, everyone’s pattern would be mostly noise.'],
 ['You can say more about all people in the world',0,'For this, you need more <strong>people</strong>.'],
 ['You no longer need a model',0,'You still have to separate usual levels, trends and waves.']],
 v:{pic:'people',h:'A study has 5 people with 1,000 moments each. What can’t it tell you well?',o:[
 ['How these 5 people work',0,'With so many moments, it tells you a lot about them.'],
 ['How people in general differ',1,'For this, you have only 5 cases, however many moments there are.'],
 ['If something carries over inside a person',0,'1,000 moments are great for this.']]}}
],end:{h:'You can read a diary',t:'<p>With many moments per person, you look at <strong>ups and downs</strong> around a usual level. First take out what isn’t part of them: trends and daily rhythms. Leave missed moments empty, so that the time stays right. Models of this kind are called <strong>DSEM</strong>.</p>',
 paper:['Participants received five prompts per day for 14 days (compliance: 80%). Day of study and time of day were included to account for trends.','“Prompts” are the signals of the phone. The second sentence tells you that the authors cleaned up the diary, just like you did.']}});

// ---------- Carry-over differs between people ----------
const dipPic=(f,g)=>{const p=chart({x:[-.3,6.3],y:[-2.3,.35],h:226,xt:[0,1,2,3,4,5,6],yt:['−2','−1','0'].map((_,i)=>i-2),xl:'Moment',yl:'Compared with usual'}),v=Array.from({length:7},(_,k)=>-2*f**k);return p.svg(`<path d="M${p.X(-.3)} ${p.Y(0)}H${p.X(6.3)}" stroke="${SOFT}" stroke-width="2" stroke-dasharray="6 5"/><path d="${v.map((y,k)=>`${k?'L':'M'}${p.X(k)} ${p.Y(y)}`).join('')}" fill="none" stroke="${BLUE}" stroke-width="4"/>`+(g===null?'':`<rect x="${p.X(2)-9}" y="${p.Y(g)-9}" width="18" height="18" fill="none" stroke="${CLAY}" stroke-width="4"/>`)+v.map((y,k)=>U.dot(p.X(k),p.Y(y),BLUE)).join(''),`A bad moment of −2. After two moments, ${num(-2*f*f)} is left.`).replace(/>-(\d)<\/text>/g,'>−$1</text>')};
const DIPS=[{q:'Two moments later, Mia is still at −0.72. How much carries over for her?',g:-.72,ok:f=>f===.6,t:'Mia: φ = .6',y:'−2 · .6 · .6 = −0.72. A bad moment stays with her for quite a while.'},{q:'Tom had the same bad moment. Two moments later, he is at −0.08. Find his number.',g:-.08,ok:f=>f===.2,t:'Tom: φ = .2',y:'−2 · .2 · .2 = −0.08. He shakes it off almost at once.'}];
LessonKit.add({id:'inertia',title:'Carry-over differs between people',scene:LessonKit.scene('stoneponds'),custom:{
 dropstone:{ok:(K,s)=>(K.st(s).n||0)>=DIPS.length,
  html(K,s){const c=K.st(s),n=c.n||0,q=DIPS[n];c.f??=.9;return(q?`<p class="tag">${q.q}</p>`:'')+`<div id="mv">${dipPic(c.f,q?q.g:null)}</div><div id="st">${stats(['After 2 moments',num(-2*c.f*c.f)])}</div>`+(q?slide('ds','What carries over (φ)',0,.9,.1,c.f,p2(c.f)):'')+(n?K.fb(1,DIPS[n-1].t,DIPS[n-1].y):'<p class="note">Bring the blue line into the frame.</p>')},
  mount(K,root,s){const c=K.st(s);live(K,root,c,[['ds','f']],()=>{root.querySelector('#mv').innerHTML=dipPic(c.f,DIPS[c.n||0].g);root.querySelector('#st').innerHTML=stats(['After 2 moments',num(-2*c.f*c.f)])},()=>{const n=c.n||0;if(DIPS[n]?.ok(c.f)){c.n=n+1;K.redraw(c.n<DIPS.length?'#ds':'[data-a=next]')}},p2)}}},STEPS:[
{k:'intro',pic:'stoneponds',h:'Carry-over differs between people',t:'<p>Drop a stone into two ponds. In one of them, the water is calm again after a moment. In the other one, the waves go on and on.</p><p>People are like this, too. For some, a nasty message ruins the whole day. Others have forgotten it an hour later. With many moments per person, a model can find a number for <strong>each</strong> of them.</p>',go:'Drop a stone'},
{k:'dropstone',pic:'stoneponds',h:'How long do the waves last?',t:'<p>At moment 0, something bad happens: the mood drops to 2 points below usual.</p>'},
{k:'fill',pic:'stoneponds',h:'How different are people?',t:'<p>In a study, the average carry-over is .30. Between people, it has an SD of .10.</p>',
 show:(v,n)=>tbl(['Carry-over','Value'],[['Average','.30'],['Lower end for 95% of people',v[0]??'?'],['Upper end for 95% of people',v[1]??'?']],n<2?[n+1,1]:null),
 tasks:[{q:'Lower end: .30 − 1.96 · .10',o:['.10','.20','.28'],a:'.10',yes:'.30 − .196 is about .10.',no:'1.96 · .10 is about .20. Take it away from .30.'},{q:'Upper end: .30 + 1.96 · .10',o:['.32','.40','.50'],a:'.50',yes:'You know this range from “Random slopes” in Level 5.',no:'.30 + .20.'},{q:'What does this range tell you?',o:['The average is uncertain','Something carries over for nearly everyone, but not equally much','Half of the people have no carry-over'],a:'Something carries over for nearly everyone, but not equally much',yes:'The carry-over is a random slope: yesterday predicts today, and everyone has their own slope.',no:'It’s not about how sure you are. It’s about how much people differ.'}]},
{k:'math',pic:'stoneponds',h:'A slope for each person',t:'<p>It’s the wave from Level 9, but now the carry-over has a small letter i.</p>',
 f:`${sy('w','w<sub>ti</sub>')} = ${sy('f','φ<sub>i</sub>')} · w<sub>t−1,i</sub> + ${sy('z','ζ<sub>ti</sub>')}`,
 y:{w:['w<sub>ti</sub> is the wave of person i at moment t','How far they are from their own usual level.'],f:['φ<sub>i</sub> is the carry-over of person i','You say “phi”. It’s also called <strong>inertia</strong>: how slowly someone returns to their usual level.'],z:['ζ<sub>ti</sub> is the new push','You say “zeta”. Everything new that happens at this moment: good news, a headache, a stone in the pond.']},
 et:'The same bad moment, two people',ex:['Both drop to −2 at moment 0, and nothing new happens.','Mia with φ = .6: −1.2, then −0.72, then −0.43','Tom with φ = .2: −0.4, then −0.08, then −0.02','If something new happens to Tom, ζ = −1, he is at −0.4 − 1 = −1.4. So he can feel bad again soon. But it’s a new stone, not the old waves.'],
 hood:['What else can differ?','Three things make up a pattern: the usual level μ<sub>i</sub>, the carry-over φ<sub>i</sub>, and how strong the pushes are. The last one is the variance of ζ, and it can have its own value for each person, too. Then you can ask if these numbers go together with other things. For example: do people with more inertia have more symptoms of depression? In the model, this is an arrow between people, as in Level 6. There can also be cross-lagged arrows that differ from person to person.']},
{k:'sort',pic:'people',h:'What makes them different?',t:'<p>Which part of the pattern is special about this person?</p>',bins:['Usual level','Carry-over','Strength of the swings'],hint:['It’s about where the person is most of the time.','It’s about how long something stays.','It’s about how far it goes up and down.'],
 cards:[['Ana is nearly always cheerful',0,'Her anchor lies high.'],['One nasty message ruins Ben’s whole day',1,'The waves last long: high inertia.'],['Cleo jumps between great and terrible, many times a day',2,'Strong new pushes, again and again.'],['After trouble at work, Dan is fine again within an hour',1,'The waves are gone quickly: low inertia.']],
 after:word('A third pond','Imagine a pond where the wind blows all the time. The waves don’t last longer than elsewhere, but there are always new ones. So a rough pond can have a low carry-over. That’s why these models keep the two apart.')},
{k:'ask',id:'q1',name:'Follow a dip',pic:'stoneponds',h:'A person has φ = .5 and drops to −4. Nothing new happens. Where are they two moments later?',o:[
 ['−2',0,'That’s after one moment.'],
 ['0',0,'Something is still left. Multiply by .5 twice.'],
 ['−1',1,'−4 · .5 · .5 = −1.']],
 v:{pic:'stoneponds',h:'Lea has φ = .1, and Max has φ = .7. Both just got bad news. Who feels it longer?',o:[
 ['Max',1,'After one moment, 70% of it is still there. For Lea, it’s only 10%.'],
 ['Lea',0,'With φ = .1, almost nothing is left after one moment.'],
 ['Both equally long',0,'Then their φ would be the same.']]}},
{k:'ask',id:'q2',name:'Look behind the average',pic:'people',h:'In a study, stress has a carry-over of .30 on average, with an SD of .20 between people. What do you know about Mia?',o:[
 ['Her carry-over is .30',0,'That’s the average person. Mia may be quite different.'],
 ['Hers is probably somewhere between about −.10 and .70',1,'.30 ± 1.96 · .20. For her own number, you need her own moments.'],
 ['She has no stress',0,'The number doesn’t say how much stress people have.']],
 v:{pic:'people',h:'In the tinnitus study, the result for the whole group didn’t fit most of the single people. What do you learn from this?',o:[
 ['The study was useless',0,'It showed something important: the average person may not exist.'],
 ['Group results are always wrong',0,'They can be right about the group. But not about each person.'],
 ['What is true on average may not be true for a single person',1,'The authors add that they may also have had too little data to be sure about single people.']]}},
{k:'ask',id:'q3',name:'Keep waves and wind apart',pic:'stoneponds',h:'Someone’s mood goes up and down very strongly, but φ is close to 0. What does that mean?',o:[
 ['It’s a mistake, strong swings need a high φ',0,'Think of the windy pond: always new waves, but none of them lasts.'],
 ['A lot of new things happen, but nothing stays for long',1,'Strong pushes, low carry-over.'],
 ['The person has a low usual level',0,'The usual level is something else. It can be high or low.']],
 v:{pic:'stoneponds',h:'Someone has a high φ of .8, but hardly ever leaves their usual level. How is that possible?',o:[
 ['The pushes are very small',1,'If something happened, it would last long. But not much happens.'],
 ['φ must be wrong',0,'φ only says how long waves last, not how high they are.'],
 ['They have no usual level',0,'They have one, and they stay close to it.']]}},
{k:'ask',id:'q4',name:'Explain the difference',pic:'people',h:'People who sleep badly in general have a higher carry-over of bad mood. Sleep was measured once. What kind of effect is this?',o:[
 ['Something about the person changes a slope within the person',1,'You know this from Level 5: a cross-level interaction.'],
 ['A trend',0,'Nothing rises or falls over the days here.'],
 ['A missing moment',0,'It’s about why people differ in their φ.']],
 v:{pic:'people',h:'A table says: age → φ: 0.00, 95% CrI [−0.02, 0.02]. What do you conclude?',o:[
 ['Older people have more inertia',0,'The number is 0, and the interval is very narrow around it.'],
 ['The data show no sign that inertia changes with age',1,'And because the interval is so narrow, a large effect isn’t plausible.'],
 ['Nobody has any inertia',0,'It’s about differences between ages, not about φ itself.']]}}
],end:{h:'You can give everyone their own waves',t:'<p>With many moments, everyone gets their own <strong>usual level</strong>, their own <strong>carry-over</strong> φ, and their own strength of swings. The carry-over is also called inertia: how long a good or bad moment stays with you. The average can hide how different people are.</p>',
 paper:['Inertia of negative affect was positive on average (φ = .30, 95% CrI [.24, .36]) and varied between persons (SD = .10).','“Inertia of negative affect” means: how much of a bad mood carries over to the next moment. The SD tells you that people differ.']}});

// ---------- Why the time gap matters ----------
const gapPic=g=>{const p=chart({x:[0,7.4],y:[0,1.05],h:226,xt:[0,1,2,3,4,5,6,7],yt:[0,.5,1],xl:'Days between two questions',yl:'Carry-over'});return p.svg(curve(p,d=>.8**d,0,7,GREEN)+`<path d="M${p.X(g)} ${p.Y(0)}V${p.Y(.8**g)}H${p.X(0)}" fill="none" stroke="${CLAY}" stroke-width="2.5" stroke-dasharray="6 5"/><g transform="translate(${p.X(g)} ${p.Y(.8**g)}) scale(1.3)">${U.dot(0,0,GOLD)}</g>`,`With ${g} days between two questions, the carry-over is ${p2(.8**g)}`)};
const TEAMS=[{q:'Team A asks once a day and finds .80. Team B finds .64 in the <strong>same</strong> pond. How often does it ask?',ok:g=>g===2,t:'Every two days',y:'.80 · .80 = .64. The waves had two days to calm down. Both teams are right!'},{q:'Team C finds .89. How many days lie between its questions?',ok:g=>g===.5,t:'Half a day',y:'Team C asks twice a day. √.80 = .89, because .89 · .89 = .80. It’s still the same pond.'}];
LessonKit.add({id:'timegap',title:'Why the time gap matters',scene:LessonKit.scene('clocks'),custom:{
 findgap:{ok:(K,s)=>(K.st(s).n||0)>=TEAMS.length,
  html(K,s){const c=K.st(s),n=c.n||0,q=TEAMS[n];c.g??=1;return(q?`<p class="tag">${q.q}</p>`:'')+`<div id="mv">${gapPic(c.g)}</div><div id="st">${stats(['Days in between',String(c.g)],['Carry-over',p2(.8**c.g)])}</div>`+(q?slide('fg','Days between two questions',.5,7,.5,c.g,String(c.g)):'')+(n?K.fb(1,TEAMS[n-1].t,TEAMS[n-1].y):'')},
  mount(K,root,s){const c=K.st(s);live(K,root,c,[['fg','g']],()=>{root.querySelector('#mv').innerHTML=gapPic(c.g);root.querySelector('#st').innerHTML=stats(['Days in between',String(c.g)],['Carry-over',p2(.8**c.g)])},()=>{const n=c.n||0;if(TEAMS[n]?.ok(c.g)){c.n=n+1;K.redraw(c.n<TEAMS.length?'#fg':'[data-a=next]')}},v=>String(v))}}},STEPS:[
{k:'intro',pic:'clocks',h:'Why the time gap matters',t:'<p>Two teams study the same pond. One says: “.80 of a wave is left.” The other one says: “No, only .64!” They argue for weeks.</p><p>Then someone asks: “How long do you wait before you look again?”</p>',go:'Help the teams'},
{k:'findgap',pic:'clocks',h:'One pond, many numbers',t:'<p>The curve shows how much of a wave is left after some days.</p>'},
{k:'fill',pic:'clocks',h:'Change the gap yourself',t:'<p>Carry-over is .70 over 3 hours.</p>',
 show:(v,n)=>tbl(['Gap','Carry-over'],[['3 hours','.70'],['6 hours',v[0]??'?'],['9 hours',v[1]??'?']],n<2?[n+1,1]:null),
 tasks:[{q:'Over 6 hours: .70 · .70',o:['1.40','.49','.35'],a:'.49',yes:'6 hours are two steps of 3 hours.',no:'Multiply .70 by itself.'},{q:'Over 9 hours: .70 · .70 · .70',o:['.34','.49','.21'],a:'.34',yes:'Three steps: .70³ = .343.',no:'Multiply .49 by .70 once more.'},{q:'The phone rings at 9, 12 and 21 o’clock. A model treats all gaps as equal. What goes wrong?',o:['Nothing','It mixes .70 and .34 into one number','It loses the first signal'],a:'It mixes .70 and .34 into one number',yes:'The gaps are 3 and 9 hours. One single number fits neither of them.',no:'How long are the two gaps?'}]},
{k:'math',pic:'clocks',h:'From one gap to another',t:'<p>If you know the carry-over for one gap, you can work it out for others.</p>',
 f:`<span style="font-size:42px">${sy('n','φ(k)')} = ${sy('f','φ')}<sup>${sy('k','k')}</sup></span>`,
 y:{n:['φ(k) is the carry-over for the new gap','What is left after k steps.'],f:['φ is the carry-over for one step','For example, .80 for one day.'],k:['k is how many steps fit into the new gap','2 for two days. It can also be ½ for half a day: then you take the root.']},
 et:'Can you compare two papers?',ex:['Paper A: .80 per day. Paper B: .21 per week.','Sounds very different! But a week has 7 days: .80⁷ = .21.','So both papers may have seen exactly the same process.','<strong>If you ignore unequal gaps:</strong> I made up a long diary with .80 per day, but half of the gaps were two days long. A model that treats them all as one step found .71. That’s wrong for one day and wrong for two.'],
 hood:['Is it also like this for cross-lagged arrows?','It’s even trickier. A carry-over always gets smaller with more time. But an effect from one thing on another needs time to build up. So it can be small after an hour, large after a day, and small again after a week. If two studies disagree about a cross-lagged arrow, look at their gaps first. In the next lesson, you’ll see such an effect rise and fall.']},
{k:'sort',pic:'clocks',h:'The same process?',t:'<p>Could both studies have seen the same process?</p>',bins:['Yes, the same','No, different'],hint:['Raise the first number to the power of the steps. It fits.','Raise the first number to the power of the steps. It doesn’t fit.'],
 cards:[['.80 per day, and .64 per two days',0,'.80² = .64.'],['.50 per week, and .50 per two weeks',1,'The same number, but a different process! You would expect .50² = .25.'],['.90 per hour, and .73 per three hours',0,'.90³ = .729.'],['.60 per day, and .60 per three days',1,'You would expect .60³ = .22.']],
 after:word('Always read the gap','A number like .50 means nothing without its gap. Write “.50 per week”, just as you write “50 km per <strong>hour</strong>”.')},
{k:'ask',id:'q1',name:'Change the gap',pic:'clocks',h:'Carry-over is .60 per day. What do you expect over two days?',o:[
 ['.36',1,'.60 · .60 = .36.'],
 ['1.20',0,'It fades, so it has to get smaller.'],
 ['.30',0,'You divided by 2. But each day takes away 40% of what is left.']],
 v:{pic:'clocks',h:'Carry-over is .49 over two days. What is it over one day?',o:[
 ['.98',0,'You multiplied by 2. Look for a number that gives .49 if you multiply it by itself.'],
 ['.25',0,'You divided by 2. Take the root instead.'],
 ['.70',1,'.70 · .70 = .49.']]}},
{k:'ask',id:'q2',name:'Settle an argument',pic:'clocks',h:'Study A asks every hour and finds a carry-over of .85. Study B asks once a day and finds .02. Who is right?',o:[
 ['Study A, its number is larger',0,'A larger number isn’t a better one.'],
 ['Both can be right',1,'.85²⁴ = .02. After a whole day, hardly anything is left.'],
 ['Study B, it took longer',0,'It looked at another gap. That doesn’t make the other study wrong.']],
 v:{pic:'clocks',h:'Two studies both find .40. Study A waited one day, study B one month. Did they find the same thing?',o:[
 ['Yes, .40 is .40',0,'Is 40 km per hour the same as 40 km per day?'],
 ['No, the process in study B is much slower',1,'If .40 is left after a month, almost everything is left after a day.'],
 ['You can’t say anything about it',0,'You can. Compare how fast each of them fades.']]}},
{k:'ask',id:'q3',name:'Choose a good gap',pic:'clocks',h:'A bad mood is usually gone after a few hours. You ask people once a <strong>month</strong>. What will you find?',o:[
 ['Bad moods carry over strongly',0,'After a month, nothing is left of a single bad mood.'],
 ['Exactly what you would find with hourly questions',0,'Within a month, all the waves have come and gone.'],
 ['Almost no carry-over, although there is a lot from hour to hour',1,'You looked too late. The gap has to fit the process.']],
 v:{pic:'clocks',h:'A new diet needs weeks to change the weight. You weigh people every ten minutes. What is the problem?',o:[
 ['There is none, more data are always better',0,'More data at the wrong speed don’t help much.'],
 ['Between two measurements, nothing has had time to happen',1,'The effect from one moment to the next is almost 0. That doesn’t mean that the diet doesn’t work.'],
 ['The scale gets tired',0,'Luckily not. But think about how fast the diet works.']]}},
{k:'ask',id:'q4',name:'Respect unequal gaps',pic:'signals',h:'Your app sends signals at random times. Sometimes 1 hour lies between two answers, sometimes 6. What should you do?',o:[
 ['Treat all gaps as one step',0,'Then you mix numbers that belong to different gaps.'],
 ['Use only people with equal gaps',0,'With random signals, there won’t be any.'],
 ['Tell the model how much time has passed each time',1,'Either with empty places in a fine time grid, or with a model for continuous time. That’s the last lesson!']],
 v:{pic:'signals',h:'Nights are longer gaps than the time between two signals of a day. Why does this matter?',o:[
 ['Because less carries over from evening to morning than from noon to afternoon',1,'More hours, less carry-over. The model should know about it.'],
 ['Because people don’t have moods at night',0,'Who knows! But it’s about the hours in between.'],
 ['It doesn’t matter if the phone is charged',0,'The model still has to know how long the gap was.']]}}
],end:{h:'You always ask for the gap',t:'<p>The same process gives <strong>different numbers</strong> for different time gaps. If you know the carry-over for one step, you get the others by multiplying: φ, φ², φ³. So never compare two numbers without their gaps, and choose a gap that fits the speed of the process.</p>',
 paper:['Prompts were spaced unequally, so we specified a time interval of 1 hour and treated the hours without data as missing.','This is the trick with the empty places: a fine grid of hours, with answers in some of them.']}});

// ---------- Continuous time ----------
const push=d=>.2*(Math.exp(-.2*d)-Math.exp(-.5*d))/.3,pushPic=g=>{const p=chart({x:[0,14.4],y:[0,.27],h:236,xt:[0,2,4,6,8,10,12,14],yt:[0,.1,.2],xl:'Days between stress and mood',yl:'Effect'});return p.svg(curve(p,push,0,14,CLAY)+`<path d="M${p.X(g)} ${p.Y(0)}V${p.Y(push(g))}" fill="none" stroke="${SOFT}" stroke-width="2.5" stroke-dasharray="6 5"/><g transform="translate(${p.X(g)} ${p.Y(push(g))}) scale(1.3)">${U.dot(0,0,GOLD)}</g>`,`With a gap of ${g} days, the effect of stress on bad mood is ${p2(push(g))}`)};
const PEAKS=[{q:'Find the gap at which the effect is strongest.',ok:g=>g===3,t:'After 3 days: .22',y:'Stress needs some time to get into the mood. Then its effect rises, reaches a peak, and fades again.'},{q:'Another team asks only once a week. Set the gap to 7 days.',ok:g=>g===7,t:'.14, just like after 1 day!',y:'A study with a gap of 1 day and one with 7 days find the same number. Both would miss that the effect is strongest in between. Only the whole curve tells the full story.'}];
LessonKit.add({id:'continuous',title:'Continuous time',scene:LessonKit.scene('party'),custom:{
 crossgap:{ok:(K,s)=>(K.st(s).n||0)>=PEAKS.length,
  html(K,s){const c=K.st(s),n=c.n||0,q=PEAKS[n];c.g??=1;return(q?`<p class="tag">${q.q}</p>`:'')+`<div id="mv">${pushPic(c.g)}</div><div id="st">${stats(['Gap',c.g+(c.g===1?' day':' days')],['Effect',p2(push(c.g))])}</div>`+(q?slide('cg','Days in between',0,14,1,c.g,String(c.g)):'')+(n?K.fb(1,PEAKS[n-1].t,PEAKS[n-1].y):'')},
  mount(K,root,s){const c=K.st(s);live(K,root,c,[['cg','g']],()=>{root.querySelector('#mv').innerHTML=pushPic(c.g);root.querySelector('#st').innerHTML=stats(['Gap',c.g+(c.g===1?' day':' days')],['Effect',p2(push(c.g))])},()=>{const n=c.n||0;if(PEAKS[n]?.ok(c.g)){c.n=n+1;K.redraw(c.n<PEAKS.length?'#cg':'[data-a=next]')}},v=>String(v))}}},STEPS:[
{k:'intro',pic:'hourglass',h:'Continuous time',t:'<p>A mood doesn’t jump from signal to signal. It’s there all the time, also when nobody asks, just like the sand in an hourglass never stops running. Your study only looks at it now and then, like someone who peeks through a door.</p><p>So why not describe what happens at <strong>every</strong> moment? Then you can work out the effect for any gap you like. This is called a continuous-time model, and it’s the last stop of this course!</p>',go:'Slide through time'},
{k:'crossgap',pic:'hourglass',h:'An effect rises and fades',t:'<p>How strongly does stress today affect a bad mood later? It depends on how much later.</p>'},
{k:'fill',pic:'hourglass',h:'Half of it is gone',t:'<p>A wave of 8 calms down. After 3.1 days, half of it is gone. This time is called the <strong>half-life</strong>.</p>',
 show:(v,n)=>tbl(['Time','What is left'],[['0 days','8'],['3.1 days','4'],['6.2 days',v[0]??'?'],['9.3 days',v[1]??'?']],n<2?[n+2,1]:null)+(v[2]?stats(['Return per day','−0.223'],['Return per week',v[2]]):''),
 tasks:[{q:'What is left after 6.2 days? That’s two half-lives.',o:['2','0','3'],a:'2',yes:'Half of 4.',no:'After each half-life, half of the rest is left.'},{q:'And after 9.3 days?',o:['0','1','0.5'],a:'1',yes:'Half of 2. It never gets exactly to 0, but soon you won’t see it any more.',no:'Half of 2.'},{q:'In the model, this pond has a number for how fast it returns: −0.223 per <strong>day</strong>. What is it per week?',o:['−0.032','−0.223','−1.56'],a:'−1.56',yes:'−0.223 · 7 = −1.56. It’s a speed, so you can change its unit, just like km per hour.',no:'A week has 7 days. How much more can happen in it?'}]},
{k:'math',pic:'hourglass',h:'From a speed to any gap',t:'<p>One number describes how fast the pond returns. From it, you get the carry-over for every gap.</p>',
 f:`<span style="font-size:40px">${sy('f','φ(Δt)')} = ${sy('e','e')}<sup>${sy('a','a')} · ${sy('d','Δt')}</sup></span>`,
 y:{f:['φ(Δt) is the carry-over for this gap','What would you find if you wait for a time of Δt?'],e:['e is a fixed number, about 2.718','It shows up wherever something grows or fades all the time and not in steps.'],a:['a is the speed of the return, also called drift','It’s negative, because waves get smaller. The further it is below 0, the faster they fade. With a = 0, nothing would ever fade.'],d:['Δt is the gap','You say “delta t”. It can be any number: 1, 0.5 or 2.7 days.']},
 et:'With a = −0.223 per day',ex:['1 day: e<sup>−0.223</sup> = .80','2 days: e<sup>−0.446</sup> = .64','Half a day: e<sup>−0.112</sup> = .89','These are the numbers of Teams A, B and C! One pond, one speed, and every gap comes out right.','The half-life is 0.693 / 0.223 = 3.1 days. (0.693 is the number for “half”.)'],
 hood:['What about the curve with the peak?','With two things, a turns into a small table: how fast each of them returns, and how strongly one pushes the other. Here, stress returns with −0.5 per day and mood with −0.2, and stress pushes mood with 0.2. Put this table into e<sup>A · Δt</sup>, and you get the curve. That’s matrix algebra again, just like in Level 1! The models are also written as dη = (A η + b) dt + G dW. It reads: the change in a tiny moment is the return plus a bit of random wind.']},
{k:'sort',pic:'hourglass',h:'Do you need it?',t:'<p>A model with fixed steps is simpler. When is it good enough?</p>',bins:['Fixed steps are fine','Continuous time helps'],hint:['All gaps are the same, and this gap is what you care about.','The gaps differ, or you want to know about other gaps.'],
 cards:[['Everyone answers every evening at 9',0,'All gaps are one day.'],['The phone rings at random times',1,'Each gap is different, and the model can use the real times.'],['You want to combine a study with weekly questions and one with monthly questions',1,'Both can share the same speed, even if their gaps differ.'],['You want to know what tomorrow looks like, and you ask once a day',0,'Your question and your gap are the same.']],
 after:word('The price','Continuous-time models are harder to estimate and to explain. They also assume that the same rules hold at every moment, even at 4 in the morning. So use them if you need them, and keep it simple if you don’t.')},
{k:'ask',id:'q1',name:'Use a half-life',pic:'hourglass',h:'A bad mood has a half-life of 2 hours. How much of it is left after 6 hours?',o:[
 ['Nothing',0,'After each half-life, half of the rest is still there.'],
 ['An eighth',1,'Three half-lives: ½ · ½ · ½ = ⅛.'],
 ['A third',0,'6 / 2 = 3 half-lives. But each of them halves the rest.']],
 v:{pic:'hourglass',h:'Pond A has a = −0.1 per day, and pond B has a = −0.8 per day. Which one calms down faster?',o:[
 ['Pond B',1,'Its number is further below 0, so it returns faster.'],
 ['Pond A, −0.1 is larger than −0.8',0,'Look at how far below 0 it is. That’s the speed of the return.'],
 ['Both equally fast',0,'Then their a would be the same.']]}},
{k:'ask',id:'q2',name:'Read a curve',pic:'hourglass',h:'An effect of stress on sleep is 0 at once, .20 after 2 days and .03 after 10 days. A study with a gap of 10 days finds .03. Is stress unimportant for sleep?',o:[
 ['Yes, .03 is tiny',0,'The study looked when most of the effect was already gone.'],
 ['No, its effect is strongest much earlier',1,'One study with one gap shows one single point of the curve.'],
 ['You need more people to know',0,'More people make the .03 more exact. But it’s still only about 10 days.']],
 v:{pic:'hourglass',h:'Why is the effect of stress on mood 0 at a gap of 0 days?',o:[
 ['Because stress has no effect at all',0,'It has one. Look at the curve a bit later.'],
 ['Because of a mistake in the model',0,'It’s supposed to be like this.'],
 ['Because an effect needs time to happen',1,'If no time has passed, nothing can have changed yet.']]}},
{k:'ask',id:'q3',name:'Choose the simpler model',pic:'tools',h:'You ask everyone once a day at the same time, and you want to know what carries over from day to day. Do you need continuous time?',o:[
 ['No, fixed steps of one day answer the question',1,'All gaps are the same, and you are interested in exactly this gap.'],
 ['Yes, it’s always better',0,'It’s also harder. If you don’t need it, keep it simple.'],
 ['Yes, because time really is continuous',0,'That’s true! But the simpler model gives you the same answer here.']],
 v:{pic:'signals',h:'People answer whenever they want, sometimes after 20 minutes and sometimes after 2 days. What fits well?',o:[
 ['A model with fixed steps',0,'20 minutes and 2 days would count as the same step.'],
 ['A continuous-time model',1,'It uses the real time between two answers.'],
 ['No model at all',0,'There is one that was made for exactly this.']]}},
{k:'ask',id:'q4',name:'See the hidden middle',pic:'hourglass',h:'Stress affects sleep, and sleep affects mood. There is <strong>no</strong> direct arrow from stress to mood. You ask once a week, and your model shows an arrow from stress to later mood. Why?',o:[
 ['The model has a bug',0,'It does what it should. Think about what happens within a week.'],
 ['There must be a direct effect after all',0,'Not necessarily. There is another way from stress to mood.'],
 ['Within a week, the effect had time to travel through sleep',1,'With long gaps, a detour looks like a direct arrow. A continuous-time model can tell the two apart.']],
 v:{pic:'hourglass',h:'What is the main advantage of describing every moment?',o:[
 ['You can work out the effect for any gap',1,'One set of speeds, and all gaps follow from it.'],
 ['You need no data',0,'You still need data, and quite a lot of them.'],
 ['The results are always significant',0,'No model can promise that. And it shouldn’t.']]}}
],end:{h:'You reached the last stop!',t:'<p>A continuous-time model describes how fast things return and how they push each other at <strong>every moment</strong>. From this, you can work out the effect for any gap.</p><p>And with this, you’ve reached the end of the course. You began with one plant and a ruler. Now you can read models that many researchers find difficult. Be proud of yourself!</p>',
 paper:['In a continuous-time model, the effect of stress on negative affect peaked after 3.1 days (0.22) and then declined.','Instead of a single arrow, the authors tell you when the effect is strongest. Now you know why this is the more complete answer.'],
 note:'One round is still waiting for you: “The big mix”. It has one question from every level.'}});
})();
