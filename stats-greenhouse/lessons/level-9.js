// Level 9: Random-intercept cross-lagged panel models
(()=>{
const U=LessonKit.ui,{fr,sy,one,num,chips,chip,stats,slide,tbl,chart,net,live,word}=U;
const BLUE='#4d7f9e',GOLD='#f0b45a',RED='#d0562f',GREEN='#6f8a3a',GRAY='#b9a88c',INK='#1d1210',CLAY='#a84a28',HUE=[BLUE,GREEN,GOLD,RED,'#7a5a86'],p2=v=>num(v,2,false),signed=v=>v>0?'+'+v:v<0?'−'+-v:'0';

// ---------- Stability over time ----------
const fadePic=b=>{const p=chart({x:[-.3,6.3],y:[0,9],h:232,xt:[0,1,2,3,4,5,6],yt:[0,2,4,6,8],xl:'Month',yl:'Head start in cm'}),v=Array.from({length:7},(_,k)=>8*b**k);return p.svg(v.map((y,k)=>`<path d="M${p.X(k)} ${p.Y(0)}V${p.Y(y)}" stroke="${GOLD}" stroke-width="14"/>`).join('')+`<path d="${v.map((y,k)=>`${k?'L':'M'}${p.X(k)} ${p.Y(y)}`).join('')}" fill="none" stroke="${CLAY}" stroke-width="3"/>`+v.map((y,k)=>U.dot(p.X(k),p.Y(y),GREEN)).join(''),`The head start in month 0 to 6: ${v.map(one).join(', ')} cm`)};
const fadeStats=b=>stats(['After 1 month',one(8*b)+' cm'],['After 2 months',one(8*b*b)+' cm']),FADES=[{q:'Let half of the head start remain after one month.',ok:b=>b===.5,t:'Half, and half again',y:'With β = .5, the 8 cm become 4, then 2, then 1. After a few months, hardly anything is left.'},{q:'Now let the head start disappear at once.',ok:b=>b===0,t:'The past doesn’t matter',y:'With β = 0, last month tells you nothing about this month. With β = 1, the head start would last forever.'}];
LessonKit.add({id:'stability',title:'Stability over time',scene:LessonKit.scene('fadeplants'),custom:{
 headstart:{ok:(K,s)=>(K.st(s).n||0)>=FADES.length,
  html(K,s){const c=K.st(s),n=c.n||0;c.b??=.9;return(n<FADES.length?`<p class="tag">${FADES[n].q}</p>`:'')+`<div id="mv">${fadePic(c.b)}</div><div id="st">${fadeStats(c.b)}</div>`+(n<FADES.length?slide('hs','What carries over (β)',0,1,.1,c.b,p2(c.b)):'')+(n?K.fb(1,FADES[n-1].t,FADES[n-1].y):'')},
  mount(K,root,s){const c=K.st(s),set=()=>{K.S.c.fade=c.b;K.paint()};set();live(K,root,c,[['hs','b']],()=>{root.querySelector('#mv').innerHTML=fadePic(c.b);root.querySelector('#st').innerHTML=fadeStats(c.b);set()},()=>{const n=c.n||0;if(FADES[n]?.ok(c.b)){c.n=n+1;K.redraw(c.n<FADES.length?'#hs':'[data-a=next]')}},p2)}}},STEPS:[
{k:'intro',pic:'fadeplants',h:'Stability over time',t:'<p>Two plants look the same, but one of them gets a head start of 8 cm. Will it still be ahead next month? And in half a year?</p><p>For people, you can ask the same: if you are more stressed than others today, will you still be next month? This is called <strong>stability</strong>.</p>',go:'Watch it fade'},
{k:'headstart',pic:'fadeplants',h:'How fast does it fade?',t:'<p>Every month, a part of the head start carries over. This part is called β.</p>'},
{k:'fill',pic:'fadeplants',h:'Follow a head start',t:'<p>β is .5, and the plant starts 8 cm ahead.</p>',
 show:(v,n)=>tbl(['Month','Head start'],[['0','8 cm'],['1',v[0]??'?'],['2',v[1]??'?'],['3',v[2]??'?']],n<3?[n+1,1]:null),
 tasks:[{q:'Month 1: .5 · 8',o:['4 cm','7.5 cm','16 cm'],a:'4 cm',yes:'Half of it is left.',no:'Half of 8.'},{q:'Month 2: .5 · 4',o:['0 cm','2 cm','3.5 cm'],a:'2 cm',yes:'That’s a quarter of the 8 cm: .5 · .5 = .25.',no:'Take half of what was left in month 1, not half of the 8.'},{q:'And in month 3?',o:['0 cm','0.5 cm','1 cm'],a:'1 cm',yes:'.5³ · 8 = 1. Each month, you multiply once more.',no:'Half of 2.'}]},
{k:'math',pic:'fadeplants',h:'Predicting yourself',t:'<p>The predictor is the same thing, one step earlier. “Auto” means “self”, so this is called <strong>autoregression</strong>.</p>',
 f:`${sy('y','y<sub>t</sub>')} = ${sy('b','β')} · ${sy('p','y<sub>t−1</sub>')} + ${sy('e','e<sub>t</sub>')}`,
 y:{y:['y<sub>t</sub> is the value now','Here, 0 is the average of all plants. So y is how far you are above or below others.'],b:['β is what carries over','Papers call it the autoregressive path or the stability.'],p:['y<sub>t−1</sub> is the value one step earlier','t − 1 is the last month.'],e:['e<sub>t</sub> is what is new','Rain, luck, a new pot: everything that the past didn’t know.']},
 et:'A plant with news',ex:['Last month, it was 8 cm above average, and β = .5.','You expect .5 · 8 = 4 cm above average.','But it rained on this plant, e<sub>t</sub> = 3: 4 + 3 = 7 cm.','Next month, you expect .5 · 7 = 3.5 cm. The rain is now part of the past, and it fades, too.'],
 hood:['Does a high β mean that nothing changes?','No! It means that people keep their <strong>places</strong>. All children in a class grow, but the tallest one usually stays the tallest. The averages rise, and the stability is still close to 1. So β tells you nothing about growth. If both variables are standardized, β is simply the correlation between the two times.']},
{k:'sort',pic:'people',h:'High or low?',t:'<p>How strong is the stability from one time to the next?</p>',bins:['High','Low'],hint:['People keep their places.','The places are mixed anew.'],
 cards:[['All children grow by 5 cm, and the tallest stays the tallest',0,'Everyone changes, but nobody changes places.'],['Who wins the lottery this month and next month',1,'The past tells you nothing.'],['How tall adults are at 30 and at 35',0,'Hardly anything changes, and the places stay the same.'],['Who is in the worst mood today and in exactly one year',1,'A single bad day is long forgotten by then.']],
 after:word('Time matters','The same thing can be very stable over a day and not at all over a year. So a β only makes sense together with its <strong>gap</strong>: “.60 over one month”. In Level 10, you’ll learn how to compare different gaps.')},
{k:'ask',id:'q1',name:'Follow a head start',pic:'fadeplants',h:'Someone scores 10 points above average. β = .8 for one month. Where do you expect them after two months?',o:[
 ['8 points above average',0,'That’s after one month. Multiply once more.'],
 ['6.4 points above average',1,'10 · .8 · .8 = 6.4.'],
 ['1.6 points above average',0,'.8 is what remains, not what is lost.']],
 v:{pic:'fadeplants',h:'Mia is 5 points <strong>below</strong> average. β = .4. Where do you expect her next time?',o:[
 ['2 points below average',1,'−5 · .4 = −2. She comes closer to the others.'],
 ['5.4 points below average',0,'Multiply by .4, don’t add it.'],
 ['4.6 points above average',0,'A part of the distance remains, on the same side.']]}},
{k:'ask',id:'q2',name:'Tell places from growth',pic:'people',h:'In a school, reading has a stability of .90 from year to year. Do the children learn anything?',o:[
 ['No, their reading is stable',0,'“Stable” is about their places, not about their skills.'],
 ['Only 10% of them',0,'β isn’t a share of children.'],
 ['You can’t tell from this number',1,'They may all learn a lot and still keep their places. Look at the averages.']],
 v:{pic:'people',h:'The stability of happiness is close to 0 from one year to the next. What does this mean?',o:[
 ['Everyone is equally happy',0,'People can differ a lot at each time.'],
 ['Who is happy this year tells you nothing about next year',1,'The places are mixed anew.'],
 ['People get less happy',0,'It says nothing about the averages.']]}},
{k:'ask',id:'q3',name:'Mind the gap',pic:'fadeplants',h:'Study A finds a stability of .80 for stress, study B only .20. Study A asked again after a week, study B after a year. Is one of them wrong?',o:[
 ['Yes, stress can’t have two stabilities',0,'It can, because stability depends on how much time has passed.'],
 ['Study B has too few people',0,'You don’t know that. There is a simpler reason.'],
 ['No, more fades in a year than in a week',1,'A stability is only complete with its gap.']],
 v:{pic:'fadeplants',h:'β = .5 for one month. Nothing else is going on. What is the stability over <strong>two</strong> months?',o:[
 ['.25',1,'.5 · .5 = .25.'],
 ['1.00',0,'You added them. It fades, so it has to get smaller.'],
 ['.50',0,'Then nothing would fade in the second month.']]}},
{k:'ask',id:'q4',name:'Spot what doesn’t fade',pic:'fadeplants',h:'You measure four times. The first time correlates with the later ones at .60, .59 and .60. Is this a head start that fades?',o:[
 ['Yes, .60 is less than 1',0,'It drops once, but then it stays. A fading head start would go .60, .36, .22.'],
 ['No, something seems to stay the same all the time',1,'Maybe people have a usual level that never fades. This becomes important in two lessons.'],
 ['There must be a mistake in the data',0,'This pattern is very common with people.']],
 v:{pic:'fadeplants',h:'The first time correlates with the later ones at .50, .25 and .13. What does this look like?',o:[
 ['A usual level that never changes',0,'Then the numbers would stay about the same.'],
 ['Pure luck at each time',0,'Then all of them would be close to 0.'],
 ['A head start that fades by half each time',1,'.5, .5² = .25, .5³ = .125. That’s exactly the pattern.']]}}
],end:{h:'You can see the past fade',t:'<p>The <strong>stability</strong> β tells you how much of a difference between people carries over to the next time. With each step, you multiply by β again. It’s about people’s places, not about growth. And it always belongs to a certain gap of time.</p>',
 paper:['Loneliness was moderately stable over one year (β = .48, p < .001).','People who were lonelier than others tended to still be lonelier a year later, but many changed places. The gap of one year belongs to the number.']}});

// ---------- The cross-lagged panel model ----------
const LAGS=[['x1','x2'],['y1','y2'],['x1','y2'],['y1','x2']],lagNet=(t,on=-1,h=206)=>net({h,n:{x1:['Sleep|now',58,42],x2:['Sleep|later',282,42],y1:['Mood|now',58,h-42],y2:['Mood|later',282,h-42]},a:[['x1','y1',{both:1,c:GRAY,w:2}],...LAGS.map(([a,b],i)=>[a,b,{t:t[i],bend:i===2?-24:i===3?24:0,c:on===i?CLAY:on<0?i<2?'#6e4a34':i===2?BLUE:GREEN:GRAY,w:on===i?5:3}])]});
const ALOUD=[{q:'“People in a better mood than others are <strong>still</strong> in a better mood later.”',w:1,t:'Mood predicts itself',y:'That’s the stability of mood, as in the last lesson.'},{q:'“People who sleep better than others have a better mood <strong>later</strong>, even if you know their mood now.”',w:2,t:'A cross-lagged arrow',y:'It crosses over from sleep to mood, and it lags: one step of time lies between them.'},{q:'“People in a better mood than others sleep better <strong>later</strong>, even if you know their sleep now.”',w:3,t:'And the way back',y:'Both directions are in the same model. So the data can tell you if one of them is stronger, or if both are there.'}];
LessonKit.add({id:'crosslag',title:'The cross-lagged panel model',scene:LessonKit.scene('crosspaths'),custom:{
 readarrows:{ok:(K,s)=>(K.st(s).n||0)>=ALOUD.length,
  html(K,s){const c=K.st(s),n=c.n||0,q=ALOUD[n];return lagNet(['A','B','C','D'],c.say&&c.say[0]?ALOUD[n-1].w:-1)+(c.say&&c.say[0]?K.fb(...c.say):'')+(q?`<p class="tag">${q.q}</p>`+chips(['A','B','C','D'].map((t,i)=>chip(`data-w="${i}"`,'Arrow '+t)),'sm'):'')+(c.say&&!c.say[0]?K.fb(...c.say):'')},
  click(K,d,s){if(d.w===undefined)return false;const c=K.st(s),q=ALOUD[c.n||0],i=+d.w;if(i===q.w){c.n=(c.n||0)+1;c.say=[1,q.t,q.y];return c.n<ALOUD.length?`[data-w="${i}"]`:0}c.say=[0,'Not this one',['Arrow A goes from sleep now to sleep later.','Arrow B goes from mood now to mood later.','Arrow C goes from sleep now to mood later.','Arrow D goes from mood now to sleep later.'][i]+' Where does the sentence begin, and where does it end?'];return`[data-w="${i}"]`}}},STEPS:[
{k:'intro',pic:'crosspaths',h:'The cross-lagged panel model',t:'<p>Does bad sleep ruin the mood, or does a bad mood ruin the sleep? If you ask only once, you can’t tell.</p><p>So ask the same people twice. Then you can look at both directions: from sleep now to mood later, and from mood now to sleep later. In the picture, the moon stands for sleep and the smiley for mood. A study with the same people at several times is called a <strong>panel</strong>.</p>',go:'Read the arrows'},
{k:'readarrows',pic:'crosspaths',h:'Which arrow says this?',t:'<p>Each arrow is a sentence. Find the right one.</p>'},
{k:'fill',pic:'crosspaths',h:'Predict a mood',t:`<p>Tom’s mood is 2 points above average, and his sleep is 1 point above average.</p>${lagNet(['.50','.60','.20','.10'],-1,196)}`,
 show:(v,n)=>tbl(['For Tom’s mood later','Points'],[['From his mood now',v[0]??'?'],['From his sleep now',v[1]??'?'],['Together',v[2]??'?']],n<3?[n,1]:null),
 tasks:[{q:'What carries over from his mood? .60 · 2',o:['0.6','2.6','1.2'],a:'1.2',yes:'More than half of his good mood is still there.',no:'Multiply the arrow by his distance from the average.'},{q:'What does his sleep add? .20 · 1',o:['0.2','1.2','0.1'],a:'0.2',yes:'A small push from good sleep.',no:'The arrow from sleep to mood is .20, and he is 1 point above average.'},{q:'So where do you expect his mood later?',o:['1.0 above average','1.4 above average','3.0 above average'],a:'1.4 above average',yes:'1.2 + 0.2 = 1.4. It’s a regression with two predictors, as in Level 2.',no:'Add the two parts.'}]},
{k:'math',pic:'crosspaths',h:'Two regressions at once',t:'<p>Each variable is predicted by its own past and by the past of the other one.</p>',long:1,
 f:`mood<sub>t</sub> = ${sy('b','β')} mood<sub>t−1</sub> + ${sy('c','γ')} sleep<sub>t−1</sub> + ${sy('e','e<sub>t</sub>')}<br>sleep<sub>t</sub> = α sleep<sub>t−1</sub> + ${sy('d','δ')} mood<sub>t−1</sub> + u<sub>t</sub>`,
 y:{b:['β is the stability of mood','What carries over from mood to mood. For sleep, it’s called α here.'],c:['γ is the cross-lagged effect of sleep on mood','You say “gamma”. What sleep tells you about later mood, if you already know the mood of today.'],d:['δ is the way back','You say “delta”. From mood now to sleep later.'],e:['e<sub>t</sub> is what is new in mood','It may go together with u<sub>t</sub>: a new job can change mood and sleep at the same time.']},
 et:'Why do you need the own past?',ex:['Say that sleep and mood correlate at .50 today, and mood has a stability of .60.','Even if sleep does <strong>nothing</strong>, sleep now and mood later will correlate: .50 · .60 = .30.','Why? Good sleepers are in a better mood today, and some of it is still there later.','The model takes this detour out. Only what is left goes to the cross-lagged arrow.','With an arrow of .20, the correlation would be .20 + .30 = .50.'],
 hood:['How do you compare the two directions?','Sleep and mood are often measured on different scales. So compare the standardized arrows. And don’t just look at which one has a small p-value. If one arrow has p = .04 and the other p = .07, this isn’t a clear difference. You can fit the model again with both arrows set to the same size. If the fit gets clearly worse, one direction is really stronger.']},
{k:'sort',pic:'crosspaths',h:'What does the model take care of?',t:'<p>You find an arrow from sleep to later mood. Which other explanations can you rule out?</p>',bins:['Taken care of','Still a problem'],hint:['The model has an arrow or a predictor for this.','The model knows nothing about it.'],
 cards:[['Good sleepers were already in a better mood at the start',0,'The model knows the mood at the start.'],['It’s the other way round: mood changes sleep',0,'This direction has its own arrow.'],['Healthy people always sleep better and are always in a better mood',1,'Health is always there, at every time. The model doesn’t know about it.'],['Some people had a baby between the two times',1,'Something new can change both, and the model doesn’t see it.']],
 after:word('Remember the third one','A trait that is always there causes a special problem. It’s so common that a new model was made for it. That’s the topic of the next two lessons.')},
{k:'ask',id:'q1',name:'Read an arrow aloud',pic:'crosspaths',h:'In a cross-lagged panel model, stress now → headache later is .15. What does it say?',o:[
 ['People with more stress than others have more headaches later, even if you know their headaches now',1,'That’s the whole sentence. Don’t forget the last part!'],
 ['Stress and headache correlate at .15 today',0,'The arrow goes from now to later.'],
 ['15% of people with stress get a headache',0,'The number isn’t a share of people.']],
 v:{pic:'crosspaths',h:'And the arrow headache now → headache later?',o:[
 ['It shows how headaches cause stress',0,'Stress isn’t part of this arrow.'],
 ['It shows if people get more headaches on average',0,'That would be in the averages.'],
 ['It’s the stability of headaches',1,'Do people who have more headaches than others still have more later?']]}},
{k:'ask',id:'q2',name:'Predict from two pasts',pic:'crosspaths',h:'mood later = .5 · mood now + .3 · sleep now. Mia’s mood is 0 (average), and her sleep is 2 above average. What do you expect?',o:[
 ['0, because her mood is average',0,'Her sleep adds something, too.'],
 ['0.6 above average',1,'.5 · 0 + .3 · 2 = 0.6.'],
 ['1.6 above average',0,'The .5 belongs to her mood, and that’s 0.']],
 v:{pic:'crosspaths',h:'mood later = .5 · mood now + .3 · sleep now. Ben’s mood is 2 below average, and his sleep is 1 above. What do you expect?',o:[
 ['0.7 below average',1,'.5 · (−2) + .3 · 1 = −1 + 0.3 = −0.7.'],
 ['1.3 above average',0,'His mood is below average, so its part is negative.'],
 ['1.3 below average',0,'His good sleep helps a bit: +0.3, not −0.3.']]}},
{k:'ask',id:'q3',name:'Know why the past is in there',pic:'crosspaths',h:'Why does the model include mood <strong>now</strong> if you want to predict mood <strong>later</strong> from sleep?',o:[
 ['To make the model look more complicated',0,'There is a good reason.'],
 ['Because mood now causes sleep now',0,'Maybe, but that’s not why it’s in there.'],
 ['Because good sleepers may already be in a better mood',1,'Without it, you would think that sleep does something, although the good mood was there from the start.']],
 v:{pic:'crosspaths',h:'Sleep now and mood now correlate at .40. The stability of mood is .50. Sleep has no effect at all. How strongly do sleep now and mood later correlate?',o:[
 ['0, because sleep has no effect',0,'There is a detour: sleep now ↔ mood now → mood later.'],
 ['.20',1,'.40 · .50 = .20. A correlation without any effect.'],
 ['.90',0,'Along a route, you multiply.']]}},
{k:'ask',id:'q4',name:'Compare two directions',pic:'crosspaths',h:'Sleep → later mood: .20, p = .001. Mood → later sleep: .02, p = .60. Both numbers are standardized. What do you conclude?',o:[
 ['Mood has no effect on sleep, that’s proven',0,'A large p-value never proves that there is nothing.'],
 ['There is a sign that sleep comes first, but it isn’t proof',1,'The first arrow is much stronger. Still, something that the model doesn’t know could be behind it.'],
 ['Sleep causes 20% of the mood',0,'.20 isn’t a share, and an arrow in a model isn’t a cause by itself.']],
 v:{pic:'crosspaths',h:'One direction has p = .04, the other p = .07. The two arrows are .12 and .10. Is one direction stronger?',o:[
 ['Yes, only the first one is significant',0,'One number is just below .05 and the other just above. The arrows are almost the same.'],
 ['No, the data show no clear difference',1,'.12 and .10 are very close. To be sure, test if both could be the same size.'],
 ['Yes, .12 is larger than .10',0,'A little bit. But is this more than luck?']]}}
],end:{h:'You can read crossing arrows',t:'<p>In a cross-lagged panel model, each variable is predicted by its own past and by the past of the other one. The arrows that cross over tell you: if someone is higher than <strong>others</strong> in one thing now, are they higher in the other thing later?</p>',
 paper:['Self-esteem predicted later depressive symptoms (β = −.13), whereas the reverse effect was smaller (β = −.06).','Both directions are in the same model. The minus means: people with less self-esteem than others had more symptoms later.']}});

// ---------- Why stable traits get in the way ----------
const US=[2,3.6,5,6.4,8],UM=[2.4,3.2,5.2,6,7.8],WS=[[-.1,.5,-.6,-.5,.7],[-.5,.3,-.7,.2,.7],[.2,-.1,-.5,0,.4],[0,-.3,.6,.4,-.7],[-.7,.1,.7,-.3,.2]],WM=[[.4,.3,-.5,-.6,.4],[-.5,-.2,.5,.7,-.5],[-.2,.3,-.2,-.5,.6],[.3,.6,-.2,-.4,-.3],[-.2,-.7,.3,.1,.5]];
const five=(u,w,off)=>w.map((r,i)=>r.map(v=>v+(off?0:u[i]))),lagR=(a,b)=>U.r(a.flatMap(r=>r.slice(0,4)),b.flatMap(r=>r.slice(1)));
const flatPic=off=>{const w=340,h=214,P=(x0,title,v)=>{const X=t=>x0+6+t*31,Y=y=>off?h/2-6-y*30:h-34-y*17.5;return`<path d="M${x0-4} 28V${h-30}H${x0+138}" fill="none" stroke="#2a1813" stroke-width="2"/>${off?`<path d="M${x0-4} ${Y(0)}H${x0+138}" stroke="#6e4a34" stroke-width="2" stroke-dasharray="6 5"/>`:''}<text x="${x0+66}" y="18" text-anchor="middle">${title}</text><text x="${x0+66}" y="${h-10}" text-anchor="middle">Month 1 to 5</text>`+v.map((r,i)=>`<path d="${r.map((y,t)=>`${t?'L':'M'}${X(t)} ${Y(y)}`).join('')}" fill="none" stroke="${HUE[i]}" stroke-width="3.5"/>`+r.map((y,t)=>`<rect x="${X(t)-3.5}" y="${Y(y)-3.5}" width="7" height="7" fill="${HUE[i]}" stroke="${INK}" stroke-width="1.5"/>`).join('')).join('')};return`<div class="plot"><svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${off?'The ups and downs of five people around their own usual level. The lines are tangled.':'Sleep and mood of five people over five months. Each person stays close to their own level.'}">${P(20,'Sleep',five(US,WS,off))}${P(192,'Mood',five(UM,WM,off))}</svg></div>`};
LessonKit.add({id:'traits',title:'Why stable traits get in the way',scene:LessonKit.scene('pedestals'),custom:{
 unmix:{ok:(K,s)=>!!K.st(s).g,
  html(K,s){const c=K.st(s),on=!!c.on,S=five(US,WS,on),M=five(UM,WM,on);return chips([chip('data-t="0"','As measured',!on),chip('data-t="1"','Without the usual level',on)],'sm')+flatPic(on)+stats(['Mood → mood later','r = '+p2(lagR(M,M))],['Sleep → mood later','r = '+p2(lagR(S,M))])+(c.g?K.fb(1,'Both links are gone','Everyone just wobbles around their own usual level. Whoever sleeps better than usual isn’t in a better mood the month after. The strong links only came from the fact that some people are <strong>always</strong> higher than others.'):'<p class="tag">Very strong links! Take out what is usual for each person.</p>')},
  mount(K,root,s){K.S.c.flat=K.st(s).on?1:0;K.paint()},
  click(K,d,s){if(!d.t)return false;const c=K.st(s);c.on=+d.t;if(c.on)c.g=1;return`[data-t="${d.t}"]`}}},STEPS:[
{k:'intro',pic:'pedestals',h:'Why stable traits get in the way',t:'<p>Some people are always in a better mood than others. They were born cheerful, or they have a good life. Others are always a bit gloomy.</p><p>If you compare people over time, you will find that a good mood “predicts” a good mood. But has anything carried over from month to month? Or do people just stay who they are?</p>',go:'Take a look'},
{k:'unmix',pic:'pedestals',h:'Two reasons for a link',t:'<p>Sleep and mood of five people, once a month. Each color is one person.</p>'},
{k:'fill',pic:'pedestals',h:'Lower than whom?',t:'<p>The average mood of all people is 5. Mia usually has a 3, and Tom usually has a 7. This month, Mia has a 4 and Tom has a 6.</p>',
 show:(v,n)=>tbl(['','Mia','Tom'],[['Usual',3,7],['Now',4,6],['Compared with others',v[0]??'?','+1'],['Compared with usual',v[1]??'?',v[2]??'?']],[[2,1],[3,1],[3,2]][n]),
 tasks:[{q:'Mia, compared with others: 4 − 5',o:['+1','−1','−2'],a:'−1',yes:'Her mood is lower than that of others.',no:'Her 4 is below the average of 5.'},{q:'Mia, compared with her own usual level: 4 − 3',o:['+1','−1','0'],a:'+1',yes:'For Mia, this is a good month!',no:'She usually has a 3. Is 4 more or less than that?'},{q:'And Tom, compared with his usual level?',o:['+1','+2','−1'],a:'−1',yes:'His mood is better than that of others, but it’s a bad month for him.',no:'6 − 7. He usually has a 7.'}],
 after:word('Two different questions','“Are people who are lower than <strong>others</strong> worse off later?” That’s about differences between people. “If I’m lower than <strong>usual</strong>, am I worse off later?” That’s about what happens inside a person. The cross-lagged panel model mixes them.')},
{k:'math',pic:'pedestals',h:'A link that never fades',t:'<p>If people only wobble around their usual level, how strongly do two months correlate?</p>',
 f:`r = ${fr(sy('u','usual levels'),`usual levels + ${sy('w','wobbles')}`)}`,
 y:{u:['The variance of the usual levels','How much people differ in what is usual for them. Papers call it the trait variance.'],w:['The variance of the wobbles','How much people go up and down around their own level.']},
 et:'What does a cross-lagged panel model make of it?',ex:['Let the usual levels have a variance of 3, and the wobbles 1. Then r = 3 / (3 + 1) = .75. You know this number: it’s the ICC from Level 5.','It’s .75 after one month, and still .75 after ten. A real head start would fade: .75, .56, .42.','I made up 20,000 such people. Sleep never does anything to their mood. But their usual levels go together, as in real life.','The cross-lagged panel model still says: sleep → later mood = .14.','An arrow out of nothing! It isn’t luck either. More people wouldn’t help.'],
 hood:['Where does the .14 come from?','The mood of one month is only a noisy hint at a person’s usual mood. Their sleep is another hint, because the two usual levels go together. So sleep helps the model to guess the usual mood, and with it the mood of next month. The model has no place for a usual level, so it draws an arrow instead. You could subtract each person’s average first. But with only a few months, this average is noisy, too. The next lesson shows a better way.']},
{k:'sort',pic:'pedestals',h:'Others or usual?',t:'<p>What is each question about?</p>',bins:['Compared with others','Compared with usual'],hint:['It compares different people.','It compares a person with themselves.'],
 cards:[['Do shy children have fewer friends a year later than outgoing children?',0,'Shy children are compared with other children.'],['If someone sleeps worse than they normally do, are they sadder the next week?',1,'“Than they normally do” is the clue.'],['Are people with low self-esteem more likely to get depressed?',0,'It compares people with low and high self-esteem.'],['When a couple argues more than usual, are they less happy the month after?',1,'Each couple is compared with itself.']],
 after:word('Both are good questions','The first kind helps you find out <strong>who</strong> needs help. The second kind helps you find out <strong>when</strong> someone needs it, and what might change it. Just make sure that your model answers the question you asked.')},
{k:'ask',id:'q1',name:'Read a flat pattern',pic:'pedestals',h:'The correlations of the first month with the later ones are .74, .75 and .73. What is the best explanation?',o:[
 ['Each month causes the next one',0,'Then the link would fade: .74, .55, .41.'],
 ['People have a usual level that stays the same',1,'It doesn’t matter how much time has passed: people stay who they are.'],
 ['There is no link',0,'.74 is a strong link.']],
 v:{pic:'pedestals',h:'Usual levels have a variance of 2, wobbles also 2. Nothing carries over. How strongly do two months correlate?',o:[
 ['1.00',0,'Only without any wobbles.'],
 ['.25',0,'Divide the usual part by the total: 2 / (2 + 2).'],
 ['.50',1,'2 / (2 + 2) = .50, no matter how far apart the months are.']]}},
{k:'ask',id:'q2',name:'Compare with the right thing',pic:'pedestals',h:'Ben’s stress is 6. The average is 4, and Ben usually has an 8. What is true?',o:[
 ['He has more stress than others, but less than usual',1,'+2 compared with others, and −2 compared with himself.'],
 ['He has less stress than others, but more than usual',0,'It’s the other way round.'],
 ['He has more stress than others and more than usual',0,'He usually has an 8.']],
 v:{pic:'pedestals',h:'Lea’s mood is 3. The average is 6, and she usually has a 3. What is her value compared with her usual level?',o:[
 ['−3',0,'That’s compared with others.'],
 ['0',1,'It’s a perfectly normal month for her.'],
 ['+3',0,'She is exactly where she usually is.']]}},
{k:'ask',id:'q3',name:'Doubt an arrow',pic:'crosspaths',h:'A cross-lagged panel model finds an arrow of .14 from sleep to later mood. What else could be behind it?',o:[
 ['Nothing, the model has checked everything',0,'It doesn’t know that people have a usual level.'],
 ['Only luck',0,'With many people, luck gets smaller. But this problem doesn’t.'],
 ['People who always sleep well may also always be in a good mood',1,'Then the arrow shows who people are, not what sleep does.']],
 v:{pic:'crosspaths',h:'Would 100,000 more people solve this problem?',o:[
 ['No, the arrow would just look even more certain',1,'More people reduce luck. But the model would still mix two things.'],
 ['Yes, with more people every model is right',0,'A model with a gap stays a model with a gap.'],
 ['Yes, but only with a smaller p-value',0,'A smaller p-value makes it look better, not more right.']]}},
{k:'ask',id:'q4',name:'Ask the right question',pic:'people',h:'A therapist wants to know: “If I help Mia to sleep better than she does now, will her mood improve?” Which comparison helps more?',o:[
 ['Good sleepers compared with bad sleepers',0,'These are different people. They may differ in many other ways, too.'],
 ['Mia’s good months compared with her bad months',1,'It’s about a change inside a person. It’s still no proof, but much closer to the question.'],
 ['Neither of the two helps at all',0,'One of them is clearly closer to what the therapist wants to know.']],
 v:{pic:'people',h:'A school wants to know <strong>which</strong> children are most likely to need help next year. Which comparison helps more?',o:[
 ['Children compared with their own usual level',0,'This tells you when a child has a bad month. But the school asks which children.'],
 ['Neither of the two',0,'One of them fits well.'],
 ['Children compared with other children',1,'It’s about differences between children. For this question, that’s exactly right.']]}}
],end:{h:'You can tell others from usual',t:'<p>People have a <strong>usual level</strong>, and it doesn’t fade. A cross-lagged panel model has no place for it. So it mixes two things: being different from others, and being different from your usual self. It can even show arrows where nothing happens.</p>',
 paper:['Because the traditional model does not separate stable between-person differences from within-person processes, its cross-lagged paths may be misleading.','You’ll find sentences like this one in many newer papers. Now you know what is behind them.']}});

// ---------- Adding the random intercept ----------
const TWO=[{t:['.66','.46','−.13','−.06'],n:'Compared with others'},{t:['.24','.15','−.03','−.04'],n:'Compared with usual'}],flipNet=m=>{const t=TWO[m].t,d=m?42:0;return net({h:206+d*2,n:{...(m?{r:['Usual self-esteem',170,22,{oval:1}],q:['Usual depression',170,268,{oval:1}]}:{}),x1:['Self-|esteem 1',58,42+d],x2:['Self-|esteem 2',282,42+d],y1:['Depres-|sion 1',58,164+d],y2:['Depres-|sion 2',282,164+d]},a:[...(m?[['r','x1',{c:GRAY,w:2}],['r','x2',{c:GRAY,w:2}],['q','y1',{c:GRAY,w:2}],['q','y2',{c:GRAY,w:2}]]:[]),...LAGS.map(([a,b],i)=>[a,b,{t:t[i],bend:i===2?-24:i===3?24:0,c:i<2?'#6e4a34':i===2?BLUE:GREEN,w:m?i<2?3:2:i<2?6:4}])]})};
LessonKit.add({id:'riclpm',title:'Adding the random intercept',scene:LessonKit.scene('boats'),custom:{
 flipmodel:{ok:(K,s)=>!!K.st(s).g,
  html(K,s){const c=K.st(s),m=c.m||0;return chips(TWO.map((q,i)=>chip(`data-m="${i}"`,q.n,m===i)),'sm')+flipNet(m)+(!c.f?'<p class="tag">This is the cross-lagged panel model. Now add the usual levels.</p>':c.g?'':`<p class="tag">Which arrow has shrunk so much that it could be 0?</p>${chips(['Self-esteem → self-esteem','Self-esteem → depression','Depression → depression'].map((t,i)=>chip(`data-a2="${i}"`,t)),'sm')}`)+(c.say?K.fb(...c.say):'')},
  click(K,d,s){const c=K.st(s);if(d.m!==undefined){c.m=+d.m;if(c.m)c.f=1;if(!c.g)c.say=null;return`[data-m="${d.m}"]`}if(d.a2===undefined)return false;if(d.a2==='1'){c.g=1;c.m=1;c.say=[1,'From −.13 to −.03','People with less self-esteem than <strong>others</strong> have more depressive symptoms later: −.13. But if someone’s self-esteem is lower than <strong>usual</strong>, this hardly tells you anything about later: −.03, with a 95% CI from −.06 to .00.'];return 0}c.say=[0,'Not this one','It got smaller, but it’s still clearly different from 0. Switch between the two models and compare the thin arrows.'];return`[data-a2="${d.a2}"]`}}},STEPS:[
{k:'intro',pic:'boats',h:'Adding the random intercept',t:'<p>Look at the two boats. Each has an anchor, and the waves push it around. The anchor is the <strong>usual level</strong>. The place of the boat right now is the usual level plus a bit of wave.</p><p>So give every person an anchor! You know how from Level 5: with a random intercept. The new model is called <strong>RI-CLPM</strong>, short for random-intercept cross-lagged panel model.</p>',go:'Add the anchors'},
{k:'fill',pic:'boats',h:'Anchor and wave',t:'<p>The average mood of all people is 5. Mia’s anchor is 2 below that. This month, her mood is 4. And .3 of a wave carries over to the next month.</p>',
 show:(v,n)=>tbl(['Mia','Mood'],[['Her usual level',v[0]??'?'],['Her wave this month',v[1]??'?'],['Expected next month',v[2]??'?']],n<3?[n,1]:null),
 tasks:[{q:'What is Mia’s usual level? 5 − 2',o:['7','3','2'],a:'3',yes:'That’s where her anchor lies.',no:'Her anchor is 2 below the average of 5.'},{q:'How large is her wave this month? 4 − 3',o:['−1','+4','+1'],a:'+1',yes:'She is 1 point above her own usual level.',no:'Her mood is 4, and usually it’s 3.'},{q:'What do you expect next month? Her usual level plus .3 of the wave',o:['3.3','4.3','1.2'],a:'3.3',yes:'3 + .3 · 1 = 3.3. She drifts back toward her anchor, <strong>not</strong> toward the average of all people.',no:'3 + .3 · 1. Only a part of the wave is left, but the anchor stays.'}]},
{k:'flipmodel',pic:'boats',h:'The same data, two models',t:'<p>These are real numbers. Orth and colleagues (2021) put ten studies with 12,766 people into both models.</p>'},
{k:'math',pic:'boats',h:'The model with anchors',t:'<p>First, split each value into three parts. Then draw the arrows only between the waves.</p>',long:1,
 f:`y<sub>it</sub> = ${sy('m','μ<sub>t</sub>')} + ${sy('r','RI<sub>i</sub>')} + ${sy('w','w<sub>it</sub>')}<br>w<sup>y</sup><sub>it</sub> = ${sy('b','β')} w<sup>y</sup><sub>i,t−1</sub> + ${sy('c','γ')} w<sup>x</sup><sub>i,t−1</sub> + e<sub>it</sub>`,
 y:{m:['μ<sub>t</sub> is the average of all people at time t','It may go up or down over the years.'],r:['RI<sub>i</sub> is the random intercept of person i','Their anchor: how far their usual level is from the average. It’s a hidden factor with loadings of 1 at all times. You know it from Level 8!'],w:['w<sub>it</sub> is the wave','How far person i is from their own usual level at time t.'],b:['β is the carry-over','If I’m higher than usual now, am I still higher than usual next time?'],c:['γ is the cross-lagged effect within a person','If my x is higher than usual now, is my y higher than usual next time?']},
 et:'How many times do you need?',ex:['Two variables, three times: that’s 6 columns, so you know 6 · 7 / 2 = 21 variances and covariances.','The model asks for 20: 3 for the anchors, 3 for the first waves, 8 arrows, and 6 for what is new.','21 − 20 = 1 df. It just works!','With two times, you know 10 numbers and ask for 13. That’s impossible.','So you need <strong>at least three times</strong>. Four or five are much better.'],
 hood:['Is an arrow in this model a cause?','Not by itself. The anchors take care of everything that stays the same: genes, childhood, a cheerful nature. That’s a big step. But things that <strong>change</strong> can still be behind both, like a new job or an illness. The standard errors also get larger than in the old model. That’s no weakness: the old model was too sure, because it mixed two kinds of differences. And if the usual level itself changes slowly over the years, even this model isn’t enough.']},
{k:'sort',pic:'people',h:'A real debate',t:'<p>Researchers don’t agree on which model is better. Who says what?</p>',bins:['For the RI-CLPM','For the older CLPM'],hint:['They care about what happens inside a person.','They care about differences between people.'],
 cards:[['“Without anchors, an arrow can come from traits that never change.”',0,'That’s the main criticism of the older model, by Hamaker and colleagues.'],['“I want to know what happens to people who have less self-esteem than others.”',1,'The RI-CLPM can’t answer this. There, the usual levels only correlate.'],['“Theories are mostly about what goes on inside a person.”',0,'Then the arrows should be about the waves.'],['“An effect that lasts for years becomes part of the anchor, and you no longer see it.”',1,'A fair point: the RI-CLPM only shows effects that fade.']],
 after:word('What should you do?','In the ten studies from before, the RI-CLPM fit the data better. But the older model gave more similar results from study to study. So the numbers alone don’t end the debate. Decide on your question <strong>before</strong> you look at the results. Is it about being different from others, or different from your usual self? Then choose the model, and say why. You can also show both. But never pick the one with the nicer p-value.')},
{k:'ask',id:'q1',name:'Plan enough times',pic:'boats',h:'You plan a study with an RI-CLPM. How often do you need to ask people?',o:[
 ['Once',0,'With one time, you can’t separate the anchor from the wave.'],
 ['Twice',0,'The model asks for 13 numbers, but you know only 10.'],
 ['At least three times, better more often',1,'With three times, it just works. With four or five, it’s much more stable.']],
 v:{pic:'boats',h:'Why can’t you find someone’s anchor with a single measurement?',o:[
 ['You don’t know if they are just on top of a wave',1,'A high value can be a high anchor or a good day. Only more times can tell.'],
 ['Because anchors are only for boats',0,'Fair point! But in the model, every person has one.'],
 ['Because you need more people',0,'More people don’t help you to know this one person.']]}},
{k:'ask',id:'q2',name:'Read the new arrow',pic:'boats',h:'In an RI-CLPM, stress now → sleep problems later is .10 (p = .01). What does it say?',o:[
 ['People with more stress than others have more sleep problems later',0,'That’s how you would read the older model.'],
 ['If someone has more stress than usual, they have more sleep problems than usual later',1,'Everything is compared with the person’s own usual level.'],
 ['Stress and sleep problems correlate at .10',0,'It’s an arrow from now to later, not a simple correlation.']],
 v:{pic:'boats',h:'In an RI-CLPM, the two random intercepts correlate at .60: one for stress, one for sleep problems. What does this mean?',o:[
 ['Stress leads to sleep problems a month later',0,'That would be a cross-lagged arrow.'],
 ['Whoever has a stressful month sleeps badly in it',0,'That’s about the waves.'],
 ['People who usually have more stress usually also have more sleep problems',1,'The anchors go together. It’s a link between people.']]}},
{k:'ask',id:'q3',name:'Catch an overclaim',pic:'people',h:'An abstract says: “Our RI-CLPM <strong>proves</strong> that social media makes teenagers lonely.” What is wrong with it?',o:[
 ['Nothing, the model has removed all other reasons',0,'It only removes what stays the same.'],
 ['The model can’t prove a cause, because things that change can be behind both',1,'For example, a move to a new city: more time online and more loneliness.'],
 ['You can’t study teenagers with this model',0,'You can. The problem is the word “proves”.']],
 v:{pic:'boats',h:'Which of these does the random intercept take care of?',o:[
 ['A cheerful nature that someone was born with',1,'It’s the same at all times, so it’s part of the anchor.'],
 ['A breakup in the middle of the study',0,'It’s new. It can change several things at once, and the anchor doesn’t know it.'],
 ['A mistake in the questionnaire that only happened once',0,'It’s part of the waves, not of the anchor.']]}},
{k:'ask',id:'q4',name:'Judge two answers',pic:'boats',h:'With the same data, the CLPM says −.13, and the RI-CLPM says −.03. Which one is wrong?',o:[
 ['The CLPM, it is older',0,'Its age isn’t the point. What does each number stand for?'],
 ['The RI-CLPM, its number is smaller',0,'A smaller number can be the more honest one.'],
 ['They answer different questions',1,'One compares people with others, the other compares them with their usual selves.']],
 v:{pic:'boats',h:'The standard errors in the RI-CLPM are larger than in the CLPM. Is that a bad sign?',o:[
 ['Yes, choose the model with the smaller ones',0,'Being too sure isn’t an advantage.'],
 ['No, it no longer mixes two kinds of differences',1,'It has less information about the changes within people, and it says so honestly.'],
 ['It means that you made a mistake',0,'It’s what you should expect with this model.']]}}
],end:{h:'You can give everyone an anchor',t:'<p>The <strong>RI-CLPM</strong> gives each person a random intercept, their usual level. The arrows then connect only the distances from it: if I’m higher than usual now, what happens next? You need at least three times. And even here, an arrow isn’t proof of a cause.</p>',
 paper:['At the within-person level, higher-than-usual stress predicted subsequent increases in sleep problems (β = .10, p = .01), but not vice versa (β = .02, p = .55).','“Within-person” and “higher-than-usual” tell you that it’s an RI-CLPM. “But not vice versa” is a bit too strong: p = .55 only means that they didn’t find it.']}});
})();
