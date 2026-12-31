// Level 3: Groups and moderation
(()=>{
const U=LessonKit.ui,{fr,sy,one,num,chips,chip,stats,slide,tbl,chart,under,line,dots,misses}=U;
const BLUE='#4d7f9e',GOLD='#f0b45a',INK='#1d1210';
// one or more sliders that redraw a picture while they move: l = [[id, key], …], draw(c) fills the page, done(c) runs when a slider stops
const live=(K,root,c,l,draw,done,say=one)=>{for(const[id,k]of l){const e=root.querySelector('#'+id);if(!e)return;e.addEventListener('input',()=>{c[k]=+e.value;root.querySelector(`#${id}-v`).textContent=say(c[k]);draw()});e.addEventListener('change',done)}};
const flag=(x,y,t,col,a='start')=>`<text x="${x}" y="${y}" text-anchor="${a}" style="fill:${col};font-size:19px">${t}</text>`;

// ---------- Two groups ----------
const SHADE=[2,3,4,5,6],SUN=[5,6,7,8,9],SIDES=[...SHADE.map(y=>[0,y]),...SUN.map(y=>[1,y])];
const twoMiss=(a,b)=>SIDES.reduce((s,[x,y])=>s+(y-a-b*x)**2,0);
const twoPic=(a,b)=>{const p=chart({x:[-.6,1.6],y:[0,10],h:250,yt:[2,4,6,8],yl:'Leaves'});return p.svg(misses(p,SIDES,a,b)+line(p,a,b)+dots(p,SIDES.slice(0,5),BLUE)+dots(p,SIDES.slice(5),GOLD)+under(p,[[0,'Shade = 0'],[1,'Sun = 1']]),`Five shade plants at 0 and five sun plants at 1. The line says ${one(a)} for the shade and ${one(a+b)} for the sun.`)};
LessonKit.add({id:'twogroups',title:'Two groups',scene:LessonKit.scene('sunshade'),custom:{
 place:{ok:(K,s)=>!!K.st(s).g,
  html(K,s){const c=K.st(s);c.a??=6;c.b??=0;return(c.g?'':'<p class="tag">Make the squares as small as you can. Get the sum down to 20.</p>')+`<div id="mv">${twoPic(c.a,c.b)}</div><div id="st">${stats(['All squares together',one(twoMiss(c.a,c.b))])}</div>`+(c.g?K.fb(1,'The line goes through both averages','It starts at 4, the average of the shade plants. It goes up by 3, and 7 is the average of the sun plants. So the slope is the <strong>difference between the groups</strong>.'):slide('low','Start, for the shade',0,9,.5,c.a,one(c.a))+slide('up','Change from shade to sun',-2,5,.5,c.b,one(c.b)))},
  mount(K,root,s){const c=K.st(s);live(K,root,c,[['low','a'],['up','b']],()=>{root.querySelector('#mv').innerHTML=twoPic(c.a,c.b);root.querySelector('#st').innerHTML=stats(['All squares together',one(twoMiss(c.a,c.b))])},()=>{if(twoMiss(c.a,c.b)<20.01){c.g=1;K.redraw('[data-a=next]')}})}}},STEPS:[
{k:'intro',pic:'sunshade',h:'Two groups',t:'<p>Five plants stand in the shade and five in the sun. Do the sun plants have more leaves?</p><p>“Shade” and “sun” are only names, so you can’t draw a line through them. But there is a trick: turn the names into numbers. Shade becomes 0, sun becomes 1. This is called <strong>dummy coding</strong>.</p>',go:'Try the trick'},
{k:'place',pic:'sunshade',h:'A line through two groups',t:'<p>Now you can use the regression line from Level 2.</p>'},
{k:'fill',pic:'sunshade',h:'Read the line',t:'<p>Your line is ŷ = 4 + 3 · sun. The word “sun” stands for 0 or 1.</p>',
 show:(v,n)=>tbl(['Group','sun','4 + 3 · sun'],[['Shade','0',v[0]??'?'],['Sun','1',v[1]??'?']],n<2?[n,2]:null),
 tasks:[{q:'What does the line say for the shade? 4 + 3 · 0',o:['7','4','0'],a:'4',yes:'3 · 0 is 0, so only the start is left. It is the average of the shade plants.',no:'Multiply first: 3 · 0 = 0. Then add 4.'},{q:'And for the sun? 4 + 3 · 1',o:['7','3','4'],a:'7',yes:'This is the average of the sun plants.',no:'3 · 1 = 3. Then add 4.'},{q:'What if you swap the codes: sun is 0, shade is 1? Then the start is 7. What is the slope?',o:['3','4','−3'],a:'−3',yes:'From 7 down to 4. The difference is the same, only the direction has changed.',no:'Now the line goes from the sun (7) to the shade (4).'}],
 after:U.word('The group with 0 is the reference','The intercept is the average of the reference group. The slope tells you how the other group differs from it. You can choose the reference freely.')},
{k:'math',pic:'sunshade',h:'Is the difference more than luck?',t:'<p>It works like any other slope: divide it by its standard error. This is the <strong style="white-space:nowrap">t-test</strong> for two groups.</p>',
 f:`${sy('t','t')} = ${fr(sy('b','b<sub>1</sub>'),sy('s','SE'))} = ${fr(sy('d','x̄<sub>1</sub> − x̄<sub>0</sub>'),'SE')}`,
 y:{t:['t counts standard errors','How many standard errors is the difference away from 0?'],b:['b<sub>1</sub> is the slope','With the codes 0 and 1, it is the difference between the two averages.'],s:['SE is the standard error of the difference','It is small if the plants inside each group are alike, and if there are many of them.'],d:['x̄<sub>1</sub> − x̄<sub>0</sub> is the difference between the averages','Here: sun minus shade.']},
 et:'Five plants in each group',ex:['The difference: 7 − 4 = 3 leaves','Inside each group, the squared distances from the average add up to 10. Together, that is 20.','Average: 20 / (10 − 2) = 2.5. The 2 is for the two averages.','SE = √(2.5 / 5 + 2.5 / 5) = √1 = 1','t = 3 / 1 = 3, with df = 8. This gives p = .017.'],
 hood:['What if one group is much more spread out?','The test above assumes the same spread in both groups. Welch’s t-test doesn’t. It uses the spread of each group separately and changes the df a bit. If the spreads are alike, you lose almost nothing. So many people always use Welch’s test for two groups.']},
{k:'ask',id:'q1',name:'Read a dummy',pic:'people',h:'Points = 60 + 8 · coffee. Coffee is 1 for people who drink it and 0 for all others. What is the average of the coffee drinkers?',o:[
 ['68',1,'60 + 8 · 1 = 68.'],
 ['8',0,'That is the difference between the two groups.'],
 ['60',0,'That is the average of the people who don’t drink coffee.']],
 v:{pic:'people',h:'Points = 60 + 8 · coffee. What does the 60 tell you?',o:[
 ['The average of all people',0,'It belongs to the group with the code 0.'],
 ['The difference between the groups',0,'That is the slope, 8.'],
 ['The average of the people without coffee',1,'If coffee is 0, only the intercept is left.']]}},
{k:'ask',id:'q2',name:'Swap the codes',pic:'sunshade',h:'You swap the codes, so sun is 0 and shade is 1. What happens to the p-value?',o:[
 ['It gets larger',0,'The plants are the same, and so is the evidence.'],
 ['Nothing',1,'The slope changes from 3 to −3, but it is still 3 standard errors away from 0.'],
 ['It gets negative',0,'A p-value is a probability. It can’t be negative. Only the slope changes its sign.']],
 v:{pic:'sunshade',h:'Someone uses the codes 1 and 2 instead of 0 and 1. Is the slope still the difference between the groups?',o:[
 ['Yes, because one step is still one group further',1,'Only the intercept changes. It now belongs to a “group 0” that doesn’t exist.'],
 ['No, it is twice as large',0,'From 1 to 2 is still one step, just like from 0 to 1.'],
 ['No, this makes the test impossible',0,'The test works fine. Only the intercept is harder to read.']]}},
{k:'ask',id:'q3',name:'Notice the same plants',pic:'sunshade',h:'You measure 10 plants in the shade. Then you move the same 10 plants into the sun and measure them again. Can you use this t-test?',o:[
 ['Yes, there are two groups',0,'It’s the same 10 plants twice. A plant that was tall before will be tall afterwards.'],
 ['No, you can’t test this at all',0,'You can. You need a test that knows that the values belong together.'],
 ['No, the measurements belong together in pairs',1,'The misses aren’t independent. Take the change of each plant and test if it differs from 0. This is called a paired t-test.']],
 v:{pic:'people',h:'In group A, all people are alike. In group B, they are very different from each other. Which test do you choose?',o:[
 ['The one from this lesson, the spread doesn’t matter',0,'It assumes the same spread in both groups, and here it clearly differs.'],
 ['Welch’s t-test',1,'It doesn’t need the same spread in both groups.'],
 ['No test, the data are broken',0,'Different spreads are normal. There is a test for that.']]}},
{k:'ask',id:'q4',name:'Think about the groups',pic:'people',h:'People who go to a gym are happier than people who don’t, p = .001. What can you say?',o:[
 ['Going to the gym makes people happy',0,'Maybe. But people chose their group themselves. Happy people may also be more likely to go.'],
 ['The two groups differ, but you can’t say why',1,'If you had tossed a coin to make the groups, you could say more. Level 4 is all about this.'],
 ['There is no difference, because it wasn’t an experiment',0,'There is a difference. You just can’t tell where it comes from.']],
 v:{pic:'sunshade',h:'The difference is 3 leaves, 95% CI [0.7, 5.3]. What do you conclude?',o:[
 ['There is a difference, but it could be small or large',1,'0 is outside the net. But with only 10 plants, everything from 0.7 to 5.3 fits.'],
 ['Each sun plant has at least 0.7 more leaves than each shade plant',0,'The interval is about the averages. Single plants can overlap.'],
 ['There may be no difference at all',0,'0 is outside the interval, so “no difference” doesn’t fit the data well.']]}}
],end:{h:'You can compare two groups',t:'<p>With <strong>dummy coding</strong> (0 and 1), two groups become a line. The intercept is the average of the reference group, and the slope is the difference. The <strong>t-test</strong> asks if this difference is more than luck.</p>',
 paper:['Sun plants had more leaves (M = 7.0, SD = 1.6) than shade plants (M = 4.0, SD = 1.6), t(8) = 3.00, p = .017, d = 1.90.','M is the average. The 8 is the number of plants minus 2. And d says that the averages are almost two SDs apart, which is a lot.']}});

// ---------- Three or more groups ----------
const FC=5.14,ratio=(g,s)=>3*g*g/(s*s);
const threePic=(g,s)=>{const p=chart({x:[.4,3.6],y:[0,12],h:240,yt:[2,4,6,8,10],yl:'Leaves'});return p.svg(`<path d="M${p.X(.4)} ${p.Y(6)}H${p.X(3.6)}" stroke="#6e4a34" stroke-width="2" stroke-dasharray="5 4"/>`+[0,1,2].map(i=>{const m=6+(i-1)*g;return`<path d="M${p.X(i+1)-30} ${p.Y(m)}h60" stroke="#a84a28" stroke-width="4"/>`+dots(p,[[i+.86,m-s],[i+1,m],[i+1.14,m+s]],[BLUE,'#6f8a3a',GOLD][i])}).join('')+under(p,[[1,'No light'],[2,'Some'],[3,'Much']]),`Three groups with averages of ${one(6-g)}, 6 and ${one(6+g)} leaves. Inside each group, the plants are ${one(s)} leaves apart.`)};
const threeStats=(g,s)=>stats(['Between',one(3*g*g)],['Within',num(s*s,2)],['F',ratio(g,s)>99?'over 99':one(ratio(g,s))]);
LessonKit.add({id:'moregroups',title:'Three or more groups',scene:LessonKit.scene('trio'),custom:{
 apart:{ok:(K,s)=>(K.st(s).n||0)>1,
  html(K,s){const c=K.st(s),n=c.n||0;c.g??=1;c.s??=2;return(n>1?'':`<p class="tag">${n?'The groups are close together again. Get F above 5.14 without moving them.':'Get F above 5.14 by pushing the groups apart.'}</p>`)+`<div id="mv">${threePic(c.g,c.s)}</div><div id="st">${threeStats(c.g,c.s)}</div>`+(n>1?K.fb(1,'Small differences can count, too','The averages are only 1 leaf apart. But inside each group, the plants are now nearly the same, so even a small difference stands out.'):(c.t?K.fb(1,'That worked',`With averages ${one(c.t)} leaves apart, the groups differed more than you would expect from luck.`):'')+(n?slide('ins','Distance inside the groups',.5,3,.5,c.s,one(c.s)):slide('gap','Distance between the groups',0,3,.5,c.g,one(c.g))))},
  mount(K,root,s){const c=K.st(s),n=c.n||0;live(K,root,c,n?[['ins','s']]:[['gap','g']],()=>{root.querySelector('#mv').innerHTML=threePic(c.g,c.s);root.querySelector('#st').innerHTML=threeStats(c.g,c.s)},()=>{if(ratio(c.g,c.s)<=FC)return;c.n=n+1;if(!n){c.t=c.g;c.g=1}K.redraw(c.n>1?'[data-a=next]':'#ins')})}}},STEPS:[
{k:'intro',pic:'trio',h:'Three or more groups',t:'<p>Now you have three groups: no light, some light and much light. Do they differ?</p><p>You could compare them two by two, but every test is another chance for a false alarm. It’s better to ask one question first: are the groups further apart than the plants inside them?</p>',go:'Move the groups'},
{k:'apart',pic:'trio',h:'Between and within',t:'<p>“Between” shows how far the groups are apart, “within” how much the plants differ inside them. <strong>F</strong> is one divided by the other.</p>'},
{k:'math',pic:'trio',h:'The F-test for groups',t:'<p>This test is called <strong>ANOVA</strong>, short for “analysis of variance”.</p>',
 f:`${sy('F','F')} = ${fr(sy('b','MS<sub>between</sub>'),sy('w','MS<sub>within</sub>'))}`,
 y:{F:['F compares the groups with luck','Around 1: the groups differ no more than you would expect from luck. Much larger: something is going on.'],b:['MS<sub>between</sub> shows how far the groups are apart','MS means “mean square”. For each plant, square the distance from its group’s average to the overall average. Add them up and divide by the number of groups minus 1.'],w:['MS<sub>within</sub> shows how different plants are anyway','The squared distances from the own group’s average, divided by the number of plants minus the number of groups.']},
 et:'Leaves: 3, 4, 5 and 5, 6, 7 and 7, 8, 9',ex:['The group averages are 4, 6 and 8. The overall average is 6.','Between: each plant counts with its group, 3 · (−2)² + 3 · 0² + 3 · 2² = 24','MS<sub>between</sub> = 24 / (3 − 1) = 12','Within: each group gives 1 + 0 + 1 = 2, so 6 together. MS<sub>within</sub> = 6 / (9 − 3) = 1','F = 12 / 1 = 12. With 2 and 6 df, this gives p = .008.','The share between the groups is 24 / (24 + 6) = .80. It is called η² (eta squared), and it’s the R² of this model.'],
 hood:['Is this the F from Level 2?','Yes. The small model only knows the overall average, and 24 + 6 = 30 is left over. The big model knows the three group averages, and 6 is left over. The gain is 24 for 2 new numbers: F = (24 / 2) / (6 / 6) = 12.']},
{k:'fill',pic:'trio',h:'Three groups need two dummies',t:'<p>To put three groups into a line, you use two dummies. The group without light is the reference: ŷ = b<sub>0</sub> + b<sub>1</sub> · some + b<sub>2</sub> · much</p>',
 show:(v,n)=>tbl(['Group','Average','some','much'],[['No light','4','0','0'],['Some light','6',v[0]??'?',v[1]??'?'],['Much light','8','0','1']],n<2?[1,n+2]:null),
 tasks:[{q:'A plant with some light: what is “some”?',o:['0','1','2'],a:'1',yes:'1 means yes: this plant belongs to the group.',no:'A dummy is 1 if the plant belongs to the group, and 0 if not.'},{q:'And what is “much” for this plant?',o:['0','1','0.5'],a:'0',yes:'It can only be in one group.',no:'This plant gets some light, not much light. So the answer to “much?” is no.'},{q:'What is b<sub>2</sub>, the slope of “much”?',o:['8','2','4'],a:'4',yes:'8 − 4 = 4. Each slope compares one group with the reference.',no:'Compare the average of “much light” with the reference group: 8 and 4.'}],
 after:U.word('Always one dummy less than groups','The reference group has 0 everywhere. That already tells you who is in it. A third dummy would repeat what the others say, and then X<sup>T</sup>X can’t be undone.')},
{k:'ask',id:'q1',name:'Read an F-test',pic:'trio',h:'Three groups, F(2, 6) = 12, p = .008. What do you know?',o:[
 ['All three groups differ from each other',0,'Maybe, but the F-test doesn’t say that. One group that differs is enough.'],
 ['The third group is the best',0,'The F-test doesn’t tell you which group it is.'],
 ['At least one group differs from the others',1,'Which one? For that, you compare the groups in pairs. More about this at the end of this level.']],
 v:{pic:'trio',h:'Three groups, F = 0.9. What does that mean?',o:[
 ['The groups differ about as much as you would expect from luck',1,'If nothing is going on, F is around 1.'],
 ['The groups are exactly the same',0,'Their averages differ a bit, but no more than luck would give you.'],
 ['There is a mistake, because F must be above 1',0,'F can be anything from 0 up.']]}},
{k:'ask',id:'q2',name:'Count the dummies',pic:'people',h:'You compare 4 teaching methods. How many dummies do you need?',o:[
 ['4',0,'One of them is the reference. It has 0 everywhere.'],
 ['3',1,'One less than the number of groups.'],
 ['1',0,'One dummy can only tell two groups apart.']],
 v:{pic:'people',h:'Pot colors are red, blue and white. Someone codes them as 1, 2 and 3 and uses that as one predictor. What is the problem?',o:[
 ['The numbers are too small',0,'The size doesn’t matter. Think of what one step from 1 to 2 would mean.'],
 ['There is none',0,'The model would now believe that blue is exactly halfway between red and white.'],
 ['The colors have no order and no equal steps',1,'They are only names. So they need two dummies.']]}},
{k:'ask',id:'q3',name:'Make F larger',pic:'trio',h:'What makes F larger?',o:[
 ['Groups that are far apart, and plants that are alike inside them',1,'A large upper part and a small lower part.'],
 ['Groups that are close together',0,'Then the upper part gets smaller, and so does F.'],
 ['Plants that differ a lot inside the groups',0,'Then the lower part gets larger, and F gets smaller.']],
 v:{pic:'trio',h:'The averages are 4, 6 and 8 in two studies. In study A, the plants inside each group are very alike. In study B, they differ a lot. Which one has the larger F?',o:[
 ['Study B',0,'Large differences inside the groups make the lower part larger. So F gets smaller.'],
 ['Study A',1,'The same distance between the groups, but less noise inside them.'],
 ['Both have the same F',0,'Only the upper part is the same. Look at the lower part, too.']]}},
{k:'ask',id:'q4',name:'Choose the reference',pic:'trio',h:'In the model with “no light” as the reference, b<sub>1</sub> = 2 and b<sub>2</sub> = 4. How do “some” and “much” differ from each other?',o:[
 ['By 6 leaves',0,'You added the two. Both are measured from the same starting point.'],
 ['You can’t tell from this model',0,'You can. Both slopes start at the same reference.'],
 ['By 2 leaves',1,'4 − 2 = 2. To test it, choose one of the two as the new reference.']],
 v:{pic:'trio',h:'You choose another reference group. What happens to F?',o:[
 ['It stays the same',1,'The three averages are the same, and so is what is left over. Only the slopes compare other groups.'],
 ['It gets larger',0,'You only describe the same three averages in another way.'],
 ['It depends on which group you choose',0,'Only the slopes depend on that. The model as a whole stays the same.']]}}
],end:{h:'You can compare many groups',t:'<p><strong>ANOVA</strong> compares the differences between the groups with the differences inside them. A large <strong>F</strong> says that at least one group differs, but not which one. As a line, it needs one dummy less than there are groups.</p>',
 paper:['The number of leaves differed between the three groups, F(2, 6) = 12.00, p = .008, η² = .80.','The 2 is the number of groups minus 1. The 6 is the number of plants minus the number of groups. And 80% of the differences go with the group.']}});

// ---------- Groups plus other predictors ----------
const E5=[.5,-.5,0,-.5,.5],POT0=[7,8,9,10,11].map((x,i)=>[x,x-5+E5[i]]),POT1=[9,10,11,12,13].map((x,i)=>[x,x-4+E5[i]]),POT2=[7,8,9,10,11].map((x,i)=>[x,x-4+E5[i]]);
const potChart=()=>chart({x:[5.6,14.4],y:[0,10.5],h:240,xt:[6,8,10,12,14],yt:[2,4,6,8,10],xl:'Width of the pot in cm',yl:'Leaves'});
const star=(p,x,y,c)=>`<path d="M${p.X(x)} ${p.Y(y)-13}l13 13l-13 13l-13 -13z" fill="${c}" stroke="${INK}" stroke-width="3"/>`;
const samePic=t=>{const p=potChart(),k=t/10,mv=v=>v.map(([x,y])=>[x+(10-x)*k,y+(10-x)*k]),m=v=>[U.mean(v.map(q=>q[0])),U.mean(v.map(q=>q[1]))],a=m(mv(POT0)),b=m(mv(POT1));return p.svg(line(p,-5,1,BLUE,'6 5')+line(p,-4,1,'#c98632','6 5')+dots(p,mv(POT0),BLUE)+dots(p,mv(POT1),GOLD)+star(p,...a,BLUE)+star(p,...b,GOLD)+flag(p.X(6),p.Y(9.4),'Diamonds: averages',INK),`Shade plants and sun plants slide along their lines to a pot of 10 cm. The averages are now ${one(a[1])} and ${one(b[1])}.`)+`<div style="margin-top:10px">${stats(['Shade',one(a[1])],['Sun',one(b[1])],['Difference',one(b[1]-a[1])])}</div>`};
const noisePic=on=>{const p=potChart();return p.svg((on?line(p,-5,1,BLUE)+line(p,-4,1,'#c98632'):line(p,4,0,BLUE)+line(p,5,0,'#c98632'))+[...POT0.map(q=>[q,BLUE,on?q[0]-5:4]),...POT2.map(q=>[q,GOLD,on?q[0]-4:5])].map(([[x,y],c,h],i)=>{const s=i<5?-4:4;return`<path d="M${p.X(x)+s} ${p.Y(y)}V${p.Y(h)}" stroke="#8f3219" stroke-width="2.5"/>`+U.dot(p.X(x)+s,p.Y(y),c)}).join(''),on?'The two lines rise with the size of the pot. The misses are small.':'Two flat lines at the averages, 4 and 5 leaves. The misses are large.')};
LessonKit.add({id:'adjust',title:'Groups plus other predictors',scene:LessonKit.scene('pots'),custom:{
 samepot:{ok:(K,s)=>!!K.st(s).g,
  html(K,s){const c=K.st(s);c.t??=0;return(c.g?'':'<p class="tag">Slide all plants to a pot of 10 cm.</p>')+`<div id="mv">${samePic(c.t)}</div>`+(c.g?K.fb(1,'Only 1 leaf is left','In pots of the same size, sun plants have just 1 leaf more. The other 2 leaves came from the larger pots. This is called the <strong>adjusted</strong> difference.'):slide('go10','Move to 10 cm',0,10,1,c.t,`${c.t*10}%`))},
  mount(K,root,s){const c=K.st(s);live(K,root,c,[['go10','t']],()=>{root.querySelector('#mv').innerHTML=samePic(c.t)},()=>{if(c.t===10){c.g=1;K.redraw('[data-a=next]')}},v=>v*10+'%')}},
 noise:{ok:(K,s)=>!!K.st(s).g,
  html(K,s){const c=K.st(s),on=!!c.on;return chips([chip('data-n="0"','Ignore the pots',!on),chip('data-n="1"','Use the pots',on)],'sm')+noisePic(on)+stats(['Difference','1.0'],['SE',on?'0.34':'1.05'],['t',on?'2.96':'0.95'])+(c.g?K.fb(1,'Same difference, less noise','The difference is 1 leaf both times. But once the pots explain why plants differ, the misses shrink. So the standard error is much smaller, and the same difference stands out.'):'<p class="tag">The red lines are the misses. What happens if the model knows the pots?</p>')},
  click(K,d,s){if(d.n===undefined)return false;const c=K.st(s);c.on=+d.n;if(c.on)c.g=1;return`[data-n="${d.n}"]`}}},STEPS:[
{k:'intro',pic:'pots',h:'Groups plus other predictors',t:'<p>Sun plants have 3 leaves more than shade plants. But then you notice something: they also stand in larger pots, and larger pots mean more leaves.</p><p>So is it the sun, or is it the pots?</p>',go:'Make it fair'},
{k:'samepot',pic:'pots',h:'The same pot for everyone',t:'<p>You can’t change the pots now. But you know that each cm of pot goes with 1 more leaf. So you can work out what each plant would have in a pot of 10 cm.</p>'},
{k:'math',pic:'pots',h:'The adjusted difference',t:'<p>A model with both predictors does this for you: ŷ = b<sub>0</sub> + b<sub>1</sub> · sun + b<sub>2</sub> · pot. Then b<sub>1</sub> is the adjusted difference.</p>',
 f:`${sy('a','b<sub>1</sub>')} = ${sy('r','raw')} − ${sy('b','b<sub>2</sub>')} · ${sy('g','gap')}`,
 y:{a:['b<sub>1</sub> is the adjusted difference','The difference between sun and shade, with the pot size held constant.'],r:['raw is the difference you see','The average of the sun plants minus the average of the shade plants.'],b:['b<sub>2</sub> is the slope of the pots','How many leaves go with 1 cm more, inside each group.'],g:['gap is how unfair the comparison is','How much larger the pots of the sun plants are, on average.']},
 et:'Sun against shade',ex:['Raw: 7 − 4 = 3 leaves','Gap: 11 − 9 = 2 cm. So the sun plants have larger pots.','What the pots do: 1 leaf per cm · 2 cm = 2 leaves','Adjusted: 3 − 2 = 1 leaf','A model like this is often called <strong>ANCOVA</strong>. The pot size is the covariate.'],
 hood:['When does this go wrong?','First, the two lines have to be parallel. If pots matter more in the sun, there isn’t just one difference. The next two lessons show you what to do then. Second, the groups have to overlap. If all shade pots were tiny and all sun pots huge, you would compare plants that don’t exist.']},
{k:'noise',pic:'pots',h:'A second good reason',t:'<p>This time, both groups have the same pots, so the comparison is already fair. Can the pots still help?</p>'},
{k:'ask',id:'q1',name:'Adjust a difference',pic:'people',h:'Group A scores 10 points more than group B. But A is also 2 years older, and each year brings 3 points. What is the adjusted difference?',o:[
 ['4',1,'10 − 3 · 2 = 10 − 6 = 4.'],
 ['7',0,'You took away one year. The gap is 2 years, so take away 3 · 2 = 6.'],
 ['16',0,'You added it. Group A had an advantage, so take it away.']],
 v:{pic:'people',h:'Both groups are equally old on average. You adjust for age. What happens to the difference?',o:[
 ['It gets smaller',0,'The gap is 0, so nothing is taken away.'],
 ['It disappears',0,'The gap is 0, so nothing is taken away.'],
 ['It stays about the same',1,'There is no gap to correct. But the standard error may get smaller.']]}},
{k:'ask',id:'q2',name:'Say what adjusted means',pic:'people',h:'“Adjusted for age, the groups differ by 4 points.” What does that mean?',o:[
 ['Everyone in the study was equally old',0,'They weren’t. That’s why the model had to adjust.'],
 ['Among people of the same age, the groups differ by 4 points',1,'Age is held constant, as you learned in Level 2.'],
 ['Age makes a difference of 4 points',0,'The 4 is the difference between the groups. Age has its own slope.']],
 v:{pic:'people',h:'People chose their group themselves. You adjust for age. Is the comparison fair now?',o:[
 ['For age, yes. For everything else, no',1,'You only correct for what is in the model. The groups could still differ in many other things.'],
 ['Yes, completely',0,'Age is only one of many things in which the groups could differ.'],
 ['No, adjusting never helps',0,'It helps with age. But it can’t help with things you didn’t measure.']]}},
{k:'ask',id:'q3',name:'Keep the effect',pic:'people',h:'A therapy helps people to sleep better, and good sleep lifts their mood. You compare the mood with and without therapy. Should you adjust for sleep after the therapy?',o:[
 ['Yes, always adjust for everything',0,'The better sleep comes from the therapy. If you take it away, you take away part of what the therapy does.'],
 ['Yes, because sleep changes the mood',0,'It does, but here it’s part of how the therapy works.'],
 ['No, you would remove a part of the effect',1,'Only adjust for things that the therapy can’t change, such as age. Level 4 gives you clear rules.']],
 v:{pic:'people',h:'Which one is safe to adjust for, if you want to know what a therapy does?',o:[
 ['How often people came to the therapy',0,'That is part of the therapy itself.'],
 ['Their mood before the therapy started',1,'It was there before, so the therapy can’t have changed it. It also takes away a lot of noise.'],
 ['How hopeful they feel afterwards',0,'That may be a result of the therapy. You would remove a part of its effect.']]}},
{k:'ask',id:'q4',name:'Explain a smaller p',pic:'pots',h:'People were put into two groups at random. You add age to the model. The difference stays the same, but p drops from .08 to .02. Why?',o:[
 ['Age explains some of the noise, so the standard error is smaller',1,'It’s the same difference, but it stands out better. Decide on this before you look at the results.'],
 ['The groups had different ages',0,'Then the difference would have changed as well.'],
 ['Something is wrong, because p can’t change like this',0,'It can. p depends on the difference and on the noise around it.']],
 v:{pic:'pots',h:'You add a covariate that has nothing to do with the leaves, such as the day you bought the plant. What does it bring you?',o:[
 ['A smaller standard error',0,'For that, it would have to explain why plants differ.'],
 ['Nothing, it even costs you one df',1,'It explains no noise, but the model has one more number to find.'],
 ['A fairer comparison',0,'It could only do that if it had something to do with the leaves.']]}}
],end:{h:'You can make a fair comparison',t:'<p>Groups can differ in more than one thing. An <strong>adjusted</strong> difference holds the other thing constant. A good covariate can also take away noise, so that a difference stands out better. But don’t adjust for something that the group itself has changed.</p>',
 paper:['Controlling for pot size, sun plants still had more leaves, b = 1.00, SE = 0.41, t(7) = 2.42, p = .046.','“Controlling for” means the same as “adjusted for”: the pot size is held constant. Before, the difference was 3 leaves.']}});

// ---------- Two groups that work together ----------
const TASK=[{q:'Set it so that plant food always adds 1 leaf, with or without light.',ok:v=>v===7,t:'The lines are parallel',y:'Light adds 2, plant food adds 1, and both together add 3: 4 + 3 = 7. Each one simply does its own job. There is <strong>no interaction</strong>.'},{q:'Let the two help each other: together, they do clearly more than their sum.',ok:v=>v>=9,t:'The lines move apart',y:'Light does more for plants that also get plant food. This is an <strong>interaction</strong>.'},{q:'Now make the light useless for plants with plant food.',ok:v=>v===5,t:'One line is flat',y:'Light only helps plants without plant food. This is an interaction, too: what light does depends on the plant food.'}];
const bothPic=v=>{const p=chart({x:[-.35,1.75],y:[0,13],h:250,yt:[2,4,6,8,10,12],yl:'Leaves'}),seg=(a,b,c)=>`<path d="M${p.X(0)} ${p.Y(a)}L${p.X(1)} ${p.Y(b)}" stroke="${c}" stroke-width="4"/>`+[[0,a],[1,b]].map(([x,y])=>`<rect x="${p.X(x)-7}" y="${p.Y(y)-7}" width="14" height="14" fill="${c}" stroke="${INK}" stroke-width="2.5"/>`).join(''),y2=Math.abs(v-6)<1.2?p.Y(v)+(v>6?-8:14):p.Y(v)+5;return p.svg(seg(4,6,BLUE)+seg(5,v,'#dc9a45')+flag(p.X(1)+13,Math.abs(v-6)<1.2?p.Y(6)+(v>6?14:-8):p.Y(6)+5,'No food','#2f5a75')+flag(p.X(1)+13,y2,'With food','#8a5410')+under(p,[[0,'No light'],[1,'Light']]),`Without plant food, light brings the plants from 4 to 6 leaves. With plant food, from 5 to ${v}.`)};
const bothStats=v=>stats(['Light without food','+2'],['Light with food',(v<5?'−':v>5?'+':'')+Math.abs(v-5)]);
LessonKit.add({id:'together',title:'When two things work together',scene:LessonKit.scene('grid4'),custom:{
 both:{ok:(K,s)=>(K.st(s).n||0)>=TASK.length,
  html(K,s){const c=K.st(s),n=c.n||0;c.v??=11;return(n<3?`<p class="tag">${TASK[n].q}</p>`:'')+`<div id="mv">${bothPic(c.v)}</div><div id="st">${bothStats(c.v)}</div>`+(n<3?slide('bo','Leaves with light and plant food',3,12,1,c.v,c.v):'')+(n?K.fb(1,TASK[n-1].t,TASK[n-1].y):'')},
  mount(K,root,s){const c=K.st(s),n=c.n||0,set=()=>{K.S.c.both=c.v;K.paint()};set();live(K,root,c,[['bo','v']],()=>{root.querySelector('#mv').innerHTML=bothPic(c.v);root.querySelector('#st').innerHTML=bothStats(c.v);set()},()=>{if(TASK[n]?.ok(c.v)){c.n=n+1;K.redraw(c.n<3?'#bo':'[data-a=next]')}},v=>v)}}},STEPS:[
{k:'intro',pic:'grid4',h:'When two things work together',t:'<p>You try two things: light and plant food. Some plants get neither, some get one of them, and some get both.</p><p>Light alone adds 2 leaves. Plant food alone adds 1. What will both do together? 3 leaves, or something else?</p>',go:'Find out'},
{k:'both',pic:'grid4',h:'Two lines, one question',t:'<p>Move the plants that get both. The question is always the same: does light do the same for both lines?</p>'},
{k:'fill',pic:'grid4',h:'Take four averages apart',t:'<p>In your garden, plants with both have 10 leaves. Four averages give you four numbers.</p>',
 show:(v,n)=>tbl(['','No light','Light'],[['No food','4','6'],['Food','5','10']],[[0,2],[1,1],[1,2],[1,2]][n]),
 tasks:[{q:'What does light add if there is no plant food?',o:['2','5','6'],a:'2',yes:'6 − 4 = 2.',no:'Stay in the first row: from 4 to 6.'},{q:'What does plant food add if there is no light?',o:['5','1','6'],a:'1',yes:'5 − 4 = 1.',no:'Stay in the first column: from 4 to 5.'},{q:'If both just added up, how many leaves would plants with both have?',o:['7','11','3'],a:'7',yes:'4 + 2 + 1 = 7.',no:'Start at 4, then add 2 for the light and 1 for the plant food.'},{q:'They really have 10. How much is extra?',o:['10','5','3'],a:'3',yes:'10 − 7 = 3. This extra is the interaction.',no:'Take the 7 that you expected away from the 10 that you see.'}]},
{k:'math',pic:'grid4',h:'The model with an interaction',t:'<p>To let the two work together, multiply them and add the product as another predictor.</p>',long:1,
 f:`ŷ = ${sy('a','4')} + ${sy('l','2')} · light + ${sy('f','1')} · food<br>+ ${sy('i','3')} · ${sy('p','light · food')}`,
 y:{a:['4 is the start','Plants with neither light nor plant food.'],l:['2 is what light does without plant food','Careful: with an interaction in the model, this is not the effect of light for all plants. It only holds if food is 0.'],f:['1 is what plant food does without light','It only holds if light is 0.'],i:['3 is the interaction','How much more light does if there is also plant food. If it is 0, the lines are parallel.'],p:['light · food is the product','It is 1 only if both are 1. So the extra only goes to plants that get both.']},
 et:'All four groups',ex:['Neither: 4 + 0 + 0 + 0 = 4','Only light: 4 + 2 = 6','Only plant food: 4 + 1 = 5','Both: 4 + 2 + 1 + 3 · 1 · 1 = 10','So light adds 2 without plant food, and 2 + 3 = 5 with it.'],
 hood:['What is a main effect?','It is the effect on average over the other groups. For the light: (2 + 5) / 2 = 3.5 leaves. For the plant food: (1 + 4) / 2 = 2.5 leaves. An ANOVA table usually shows these. If the lines cross, a main effect can be 0, although light matters a lot in both groups, just in opposite directions. So look at the interaction first.']},
{k:'ask',id:'q1',name:'Read two lines',pic:'grid4',h:'In a picture of four averages, the two lines are parallel. What does that mean?',o:[
 ['The two things don’t matter',0,'They can both matter. Parallel lines only say that they don’t influence each other.'],
 ['Each one does the same, whatever the other one is',1,'No interaction. You can simply add up what they do.'],
 ['There is an interaction',0,'It’s the other way round. For an interaction, the lines must not be parallel.']],
 v:{pic:'people',h:'Coffee helps tired people and disturbs people who are wide awake. What does the picture of the averages look like?',o:[
 ['The lines are parallel',0,'Then coffee would do the same for everyone.'],
 ['Both lines are flat',0,'Then coffee would do nothing for anyone.'],
 ['One line goes up and the other goes down',1,'The effect turns around. On average, coffee might even seem to do nothing.']]}},
{k:'ask',id:'q2',name:'Work out the extra',pic:'people',h:'Average mood without any help: 10. With therapy: 14. With exercise: 12. With both: 16. How large is the interaction?',o:[
 ['0',1,'10 + 4 + 2 = 16. That is just the sum, so nothing is extra.'],
 ['6',0,'That is what both do together. But the sum of 4 and 2 is 6 as well, so nothing is extra.'],
 ['16',0,'That is the average with both. Compare it with 10 + 4 + 2.']],
 v:{pic:'people',h:'Now people with both have 20. How large is the interaction?',o:[
 ['10',0,'That is what both do together. Take away 4 and 2, which they do alone.'],
 ['4',1,'10 + 4 + 2 = 16, and 20 − 16 = 4. Together, they do more than their sum.'],
 ['0',0,'The sum would be 16, but they have 20.']]}},
{k:'ask',id:'q3',name:'Don’t misread a slope',pic:'grid4',h:'ŷ = 4 + 2 · light + 1 · food + 3 · light · food. What does light do for plants with plant food?',o:[
 ['It adds 2 leaves',0,'That only holds for plants without plant food.'],
 ['It adds 3 leaves',0,'The 3 is only the extra. Don’t forget the 2.'],
 ['It adds 5 leaves',1,'2 + 3 · 1 = 5.']],
 v:{pic:'grid4',h:'In the same model, what does the 2 in front of “light” tell you?',o:[
 ['What light does if there is no plant food',1,'If food is 0, the product is 0, too. Only the 2 is left.'],
 ['What light does on average',0,'That would be 3.5. With dummies for 0 and 1, the 2 belongs to one group only.'],
 ['That light doubles the leaves',0,'It adds 2 leaves. It doesn’t multiply them by 2.']]}},
{k:'ask',id:'q4',name:'Test the difference itself',pic:'people',h:'A training helps women, p = .03. For men, it gives p = .08. Does it help women more than men?',o:[
 ['Yes, it only works for women',0,'.03 and .08 are close to each other. “Not significant” isn’t the same as “no effect”.'],
 ['You can’t tell from this, you have to test the interaction',1,'You want to know if the two effects differ. That is what the interaction tests.'],
 ['No, the effects are the same',0,'You don’t know that either. Only the interaction can tell you.']],
 v:{pic:'grid4',h:'Light helps, but plant food switches this effect off. To see that light helps, you need 128 plants. How many do you need to see the interaction just as clearly?',o:[
 ['128 as well',0,'An interaction is a difference between two differences, so it’s much noisier.'],
 ['64',0,'You need more, not fewer.'],
 ['512',1,'Four times as many. Many studies are too small for the interactions they report.']]}}
],end:{h:'You know what an interaction is',t:'<p>There is an <strong>interaction</strong> if what one thing does depends on another thing. In a picture, the lines aren’t parallel. In a model, it is the slope of the product. Then the other slopes only hold where the other variable is 0.</p>',
 paper:['There was an interaction between light and plant food, F(1, 36) = 9.00, p = .005. Light added 5 leaves with plant food, but only 2 without it.','A good paper doesn’t stop at the F. It also tells you what the effect looks like in each group. This study had 40 plants.']}});

// ---------- Moderation with numbers ----------
const TURN=[{q:'Turn the water dial until each hour of light adds 2 leaves.',ok:v=>v===5,t:'5 glasses: the slope is 2',y:'1 + 0.2 · 5 = 2. Each glass of water makes the line 0.2 steeper.'},{q:'Now make the line as steep as you can.',ok:v=>v===10,t:'10 glasses: the slope is 3',y:'1 + 0.2 · 10 = 3. With a lot of water, light does three times as much as without any.'},{q:'And what does light do for a plant without any water?',ok:v=>v===0,t:'No water: the slope is 1',y:'The product is 0, so only the 1 is left. Water changes what light does, so it is called a <strong>moderator</strong>.'}];
const dialPic=w=>{const p=chart({x:[0,5.2],y:[0,20],h:240,xt:[0,1,2,3,4,5],yt:[5,10,15,20],xl:'Hours of light',yl:'Leaves'});return p.svg([0,5,10].map(k=>line(p,1+.3*k,1+.2*k,'#d3b88e')).join('')+line(p,1+.3*w,1+.2*w),`With ${w} glasses of water, each hour of light adds ${one(1+.2*w)} leaves. The pale lines are for 0, 5 and 10 glasses.`)};
LessonKit.add({id:'moderate',title:'Moderation with numbers',scene:LessonKit.scene('dial'),custom:{
 dial:{ok:(K,s)=>(K.st(s).n||0)>=TURN.length,
  html(K,s){const c=K.st(s),n=c.n||0;c.w??=2;return(n<3?`<p class="tag">${TURN[n].q}</p>`:'')+`<div id="mv">${dialPic(c.w)}</div><div id="st">${stats(['Leaves for each hour of light',one(1+.2*c.w)])}</div>`+(n<3?slide('wat','Glasses of water per week',0,10,1,c.w,c.w):'')+(n?K.fb(1,TURN[n-1].t,TURN[n-1].y):'')},
  mount(K,root,s){const c=K.st(s),n=c.n||0,set=()=>{K.S.c.dial=c.w;K.paint()};set();live(K,root,c,[['wat','w']],()=>{root.querySelector('#mv').innerHTML=dialPic(c.w);root.querySelector('#st').innerHTML=stats(['Leaves for each hour of light',one(1+.2*c.w)]);set()},()=>{if(TURN[n]?.ok(c.w)){c.n=n+1;K.redraw(c.n<3?'#wat':'[data-a=next]')}},v=>v)}}},STEPS:[
{k:'intro',pic:'dial',h:'Moderation with numbers',t:'<p>Light helps plants. But a dry plant can’t do much with it. The more water it gets, the more it can use the light.</p><p>So there isn’t one slope for the light. There is one for every amount of water. How do you put that into a model?</p>',go:'Turn the dial'},
{k:'dial',pic:'dial',h:'One dial, many lines',t:'<p>The red line shows what light does. The dial sets the water.</p>'},
{k:'math',pic:'dial',h:'A slope that can change',t:'<p>The model is the same as with groups: ŷ = b<sub>0</sub> + b<sub>1</sub> · light + b<sub>2</sub> · water + b<sub>3</sub> · light · water. Put everything that belongs to the light together:</p>',
 f:`slope of light = ${sy('b','b<sub>1</sub>')} + ${sy('i','b<sub>3</sub>')} · ${sy('w','water')}`,
 y:{b:['b<sub>1</sub> is the slope of the light if water is 0','It’s not the slope for all plants. It only holds for plants without any water.'],i:['b<sub>3</sub> is the interaction','How much the slope of the light changes with each glass of water.'],w:['water is the moderator','You can put in any amount that makes sense, and you get the slope for it.']},
 et:'With b<sub>1</sub> = 1 and b<sub>3</sub> = 0.2',ex:['Plants get 5 glasses on average, with an SD of 2.','1 SD below the average, that is 3 glasses: 1 + 0.2 · 3 = 1.6','On average, 5 glasses: 1 + 0.2 · 5 = 2.0','1 SD above the average, 7 glasses: 1 + 0.2 · 7 = 2.4','These are called <strong>simple slopes</strong>. Papers often show the lines for these three values.'],
 hood:['Where is the slope clearly not 0?','The slope changes along the dial, and so does its standard error. So light may help clearly with 8 glasses, but not clearly with 1. You don’t have to pick three values. A Johnson-Neyman plot shows the slope and its net for every amount of water, and where the net leaves out 0.']},
{k:'fill',pic:'dial',h:'A better zero',t:'<p>b<sub>1</sub> tells you what light does with no water at all. Hardly any plant is that dry. So take the average, 5 glasses, away from each value. Now 0 means “average water”. This is called <strong>centering</strong>.</p>',
 show:(v,n)=>tbl(['','Water','Water − 5'],[['Start','1.0','2.5'],['Light','1.0',v[0]??'?'],['Water','0.3','0.3'],['Light · water','0.2',v[1]??'?']],[[1,2],[3,2]][n]),
 tasks:[{q:'What is the slope of the light at the new zero, so at 5 glasses? 1 + 0.2 · 5',o:['1.0','6.0','2.0'],a:'2.0',yes:'This number is much more useful: it is what light does for a plant with average water.',no:'Multiply first: 0.2 · 5 = 1. Then add 1.'},{q:'With each glass more, how much steeper does the line get now?',o:['0.2','0','1.0'],a:'0.2',yes:'The interaction doesn’t care where the zero is.',no:'One glass more is still one glass more. Has the picture changed?'}],
 after:U.word('Same lines, better numbers','Centering doesn’t change the picture, the guesses or the interaction. It only moves the zero to a place that makes sense.')},
{k:'ask',id:'q1',name:'Work out a simple slope',pic:'people',h:'What stress does to mood depends on support: slope of stress = −2 + 0.3 · support. What is the slope if support is 5?',o:[
 ['−0.5',1,'−2 + 0.3 · 5 = −2 + 1.5 = −0.5. With good support, stress hurts much less.'],
 ['−8.5',0,'You multiplied −1.7 by 5. Multiply first: 0.3 · 5 = 1.5. Then add it to −2.'],
 ['1.5',0,'That is only the second part. Don’t forget the −2.']],
 v:{pic:'people',h:'And what does the −2 tell you?',o:[
 ['What stress does on average',0,'It only holds at one point: where support is 0.'],
 ['What stress does if someone has no support at all',1,'If support is 0, the product is 0, and only −2 is left.'],
 ['What support does',0,'The −2 belongs to the stress. Support has its own slope in the model.']]}},
{k:'ask',id:'q2',name:'Know what centering does',pic:'dial',h:'You center water. What happens to the interaction, b<sub>3</sub>?',o:[
 ['It gets smaller',0,'Each glass still makes the line steeper by the same amount.'],
 ['It becomes 0',0,'The lines are still not parallel, so it can’t be 0.'],
 ['It stays the same',1,'Only the slopes that depend on where the zero is will change.']],
 v:{pic:'dial',h:'In a model with light · water, the slope of light has p = .40. Does this mean that light doesn’t matter?',o:[
 ['Yes, .40 is far above .05',0,'This p-value is only about plants with 0 glasses of water.'],
 ['No, it is only the slope at 0 glasses of water',1,'With more water, light may do a lot. Center the water, or look at the simple slopes.'],
 ['Yes, but water matters',0,'You can’t say either from this number. It’s about one single point on the dial.']]}},
{k:'ask',id:'q3',name:'Don’t cut your data in half',pic:'dial',h:'To make things easier, someone splits the plants into “dry” and “wet” at the middle value. What do you think?',o:[
 ['Good idea, groups are easier to understand',0,'Easier to draw, but you throw away a lot of what you know.'],
 ['It makes no difference',0,'It does. Plants with 4.9 and 5.1 glasses now count as opposites.'],
 ['Better use the numbers as they are',1,'Splitting loses information and makes effects harder to find. A model can handle the numbers.']],
 v:{pic:'dial',h:'Your plants got 0 to 10 glasses. The model says that the slope at 30 glasses would be 7. Do you believe it?',o:[
 ['No, there are no data out there',1,'As with every line: trust it only where you have data. At 30 glasses, the roots may rot.'],
 ['Yes, 1 + 0.2 · 30 = 7',0,'The calculation is right. But nobody knows if the model still holds there.'],
 ['Yes, more water is always better',0,'The model only knows plants with up to 10 glasses.']]}},
{k:'ask',id:'q4',name:'Tell moderator from mediator',pic:'people',h:'Exercise lowers stress because it helps people to sleep better. Is sleep a moderator?',o:[
 ['Yes, sleep changes the effect',0,'Here, sleep doesn’t change how strong the effect is. It’s the way in which the effect happens.'],
 ['Yes, everything in between is a moderator',0,'What lies in between has another name: mediator.'],
 ['No, sleep is how it works. That’s a mediator',1,'A moderator answers “for whom?”, a mediator answers “how?”. Mediators come in Level 4.']],
 v:{pic:'people',h:'Exercise lowers stress more in people who sleep well. What is sleep here?',o:[
 ['A moderator',1,'How much exercise helps depends on sleep. In the model, it is the product exercise · sleep.'],
 ['A mediator',0,'Then exercise would first change sleep, and sleep would change stress.'],
 ['The outcome',0,'The outcome is stress. Sleep changes how strongly exercise works.']]}}
],end:{h:'You can turn the dial',t:'<p>A <strong>moderator</strong> changes what another variable does. The model has a product, and the slope is different for each value of the moderator. <strong>Simple slopes</strong> show some of these values. <strong>Centering</strong> moves the zero to a useful place.</p>',
 paper:['Water moderated the effect of light, b = 0.20, SE = 0.06, p = .001. The slope of light was 1.6 at low (−1 SD) and 2.4 at high (+1 SD) levels of water.','The b is the interaction. The two simple slopes then tell you what it looks like.']}});

// ---------- Many comparisons ----------
LessonKit.add({id:'manytests',title:'Many comparisons',scene:LessonKit.scene('packets'),custom:{
 foods:{ok:(K,s)=>!!K.st(s).g,
  html(K,s){const c=K.st(s),n=c.n||0,L=c.strict?.0025:.05,p=c.p||[],hit=p.filter(v=>v<L).length,bad=c.strict?c.bad2:c.bad;
   return(c.g?'':chips([chip('data-r="1"',n?'1 more round':'Test all 20'),...(n?[chip('data-r="10"','10 more rounds')]:[])]))+(n?`<div style="display:grid;grid-template-columns:repeat(5,1fr);gap:5px" role="img" aria-label="The 20 p-values of the last round. ${hit} of them ${hit===1?'is':'are'} below ${c.strict?'.0025':'.05'}.">${p.map(v=>`<span style="border:2px solid var(--pale);padding:3px 0;text-align:center;background:${v<L?'var(--glow)':'var(--cream)'}">${v<.0005?'<.001':num(v,v<.0995?3:2,false)}</span>`).join('')}</div><p>${hit?`This time, ${hit} plant food${hit>1?'s':''} “work${hit>1?'':'s'}”. But it’s only luck.`:'This time, there was no false alarm.'}</p>`+stats(['Rounds',n],['With a false alarm',bad],['Share',Math.round(100*bad/n)+'%']):'<p class="tag">None of these plant foods does anything. Test them all.</p>')
   +(n>20&&!c.g?`<p class="tag">Many rounds have a false alarm. Can you stop that?</p>${chips([chip('data-strict="1"','Use a stricter limit: .05 / 20 = .0025')])}`:n&&n<21?'<p class="tag">Run at least 21 rounds.</p>':'')+(c.g?K.fb(1,'Far fewer false alarms',`With the limit of .05, ${Math.round(100*c.bad/n)}% of your rounds had a false alarm. In the long run, it’s 64%. With .0025, it was ${Math.round(100*c.bad2/n)}%, and in the long run it’s 5%. This is the <strong>Bonferroni correction</strong>.`):'')},
  click(K,d,s){const c=K.st(s);if(d.strict){c.strict=1;c.g=1;K.S.c.hits=c.p.flatMap((v,i)=>v<.0025?[i]:[]);return 0}if(!d.r)return false;c.bad??=0;c.bad2??=0;for(let i=0;i<+d.r;i++){c.p=Array.from({length:20},()=>Math.random());c.bad+=c.p.some(v=>v<.05);c.bad2+=c.p.some(v=>v<.0025);c.n=(c.n||0)+1}K.S.c.hits=c.p.flatMap((v,i)=>v<.05?[i]:[]);return`[data-r="${d.r}"]`}}},STEPS:[
{k:'intro',pic:'packets',h:'Many comparisons',t:'<p>A shop sells 20 plant foods. You test each of them against plain water, always with a limit of .05.</p><p>Here is a secret: none of them does anything. What will you find?</p>',go:'Start testing'},
{k:'foods',pic:'packets',h:'20 useless plant foods',t:'<p>Each box is the p-value of one plant food. Everything below the limit lights up.</p>'},
{k:'math',pic:'packets',h:'How fast luck adds up',t:'<p>What is the chance of at least one false alarm?</p>',
 f:`1 − (1 − ${sy('a','α')})<sup>${sy('k','k')}</sup>`,
 y:{a:['α is the limit for each test','Usually .05. So 1 − α = .95 is the chance that one test stays silent, as it should.'],k:['k is the number of tests','All k tests have to stay silent. So you multiply .95 by itself k times.']},
 et:'With α = .05',ex:['1 test: 1 − .95 = .05, so 5%','3 tests: .95 · .95 · .95 = .86, so 1 − .86 = 14%','10 tests: .95<sup>10</sup> = .60, so 40%','20 tests: .95<sup>20</sup> = .36, so 64%','With Bonferroni, each of the 20 tests gets α = .05 / 20 = .0025. Then the chance is back at 5%.'],
 hood:['Are there other corrections?','Bonferroni is safe, but strict. Holm’s method is never worse, and you will try it on the next page. If you test hundreds of things, you may accept a few false alarms. Then you can control the false discovery rate (FDR): of all the things you “discover”, only 5% should be false on average.']},
{k:'fill',pic:'packets',h:'Holm’s method, step by step',t:'<p>You compared 3 groups in pairs. Sorted by size, the p-values are .001, .020 and .040.</p>',
 show:(v,n)=>tbl(['p-value','Bonferroni','Holm'],[['.001','limit '+(v[0]??'?'),'.05 / 3 = .017'],['.020','limit '+(v[0]??'?'),`.05 / 2 = ${v[2]??'?'}`],['.040','limit '+(v[0]??'?'),'.05 / 1 = .050']],[[0,1],null,[1,2],null][n]),
 tasks:[{q:'Bonferroni: divide .05 by the number of tests.',o:['.150','.017','.050'],a:'.017',yes:'.05 / 3 = .017. This limit holds for all three.',no:'There are 3 tests: .05 / 3.'},{q:'How many of the three p-values are below .017?',o:['1','2','3'],a:'1',yes:'Only .001 passes.',no:'Compare each one with .017: .001, .020 and .040.'},{q:'Holm: the smallest one has passed, so only 2 tests are left. What is the next limit? .05 / 2',o:['.017','.100','.025'],a:'.025',yes:'And .020 is below .025, so it passes, too.',no:'Divide .05 by 2.'},{q:'Now only one is left, and its limit is .05. How many pass in the end?',o:['1','2','3'],a:'3',yes:'.040 is below .050. With Holm, all three count, and you still have only 5% false alarms.',no:'.001 has passed, .020 has passed. And .040 is below .050.'}],
 after:U.word('Why use Bonferroni at all?','It’s easy to do in your head. But Holm’s method finds more and protects you just as well. It stops at the first p-value that doesn’t pass.')},
{k:'sort',pic:'packets',h:'When do you need it?',t:'<p>Ask yourself: would a single lucky result be enough for me to claim something?</p>',bins:['Correct','No need'],hint:['One lucky result would be enough here. So luck has many chances.','Here, one lucky result isn’t enough, or luck has only one chance.'],
 cards:[['You say that a therapy works if at least one of 5 outcomes improves.',0,'Five chances for luck, and one is enough. So correct for 5 tests.'],['You planned one test and ran one test.',1,'One test, one chance. Its α is already 5%.'],['You compare 6 groups in all pairs and report what stands out.',0,'That is 15 tests. Something will nearly always stand out.'],['You say that a therapy works only if sleep and mood both improve.',1,'Both have to pass. Luck would have to strike twice, so this is already strict.']]},
{k:'ask',id:'q1',name:'Count the pairs',pic:'packets',h:'You compare 4 groups in all possible pairs. How many tests are that?',o:[
 ['4',0,'Each group has three partners. Count the pairs: 1–2, 1–3, 1–4, 2–3, 2–4, 3–4.'],
 ['6',1,'4 · 3 / 2 = 6.'],
 ['12',0,'You counted each pair twice.']],
 v:{pic:'packets',h:'And with 5 groups?',o:[
 ['5',0,'Each group has four partners: 5 · 4 / 2.'],
 ['20',0,'You counted each pair twice.'],
 ['10',1,'5 · 4 / 2 = 10. With α = .05 each, the chance of a false alarm would be up to 40%.']]}},
{k:'ask',id:'q2',name:'Use Bonferroni',pic:'packets',h:'You run 5 tests. One of them has p = .02. Does it count after a Bonferroni correction?',o:[
 ['Yes, .02 is below .05',0,'That is the limit for a single test. With 5 tests, it is .05 / 5.'],
 ['Yes, because the others don’t count',0,'You ran them, so luck had 5 chances. All of them count.'],
 ['No, the limit is .01',1,'.05 / 5 = .01, and .02 is larger.']],
 v:{pic:'packets',h:'What is the Bonferroni limit for 10 tests?',o:[
 ['.005',1,'.05 / 10 = .005.'],
 ['.5',0,'You multiplied. A correction makes the limit stricter, so divide.'],
 ['.05',0,'That is the limit for one test.']]}},
{k:'ask',id:'q3',name:'Know the price',pic:'packets',h:'What is the price of a stricter limit?',o:[
 ['You miss more real effects',1,'Fewer false alarms, less power. So plan few tests that you really need.'],
 ['You get more false alarms',0,'It’s the other way round: you get fewer of them.'],
 ['There is no price',0,'Remember the frost alarm: if it rings less often, it misses more frost.']],
 v:{pic:'packets',h:'How can you keep your power and still avoid false alarms?',o:[
 ['Report only the tests that worked',0,'That hides the problem. Luck still had all its chances.'],
 ['Plan a few comparisons before you look at the data',1,'If you test only 2 things, you only correct for 2.'],
 ['Use a limit of .10',0,'Then you get more false alarms, not fewer.']]}},
{k:'ask',id:'q4',name:'Read with care',pic:'people',h:'A study measured 20 outcomes. The authors celebrate one of them: p = .03. What do you think?',o:[
 ['A clear success',0,'With 20 tests, you expect one like this from luck alone.'],
 ['The study is a fraud',0,'They told you about all 20 outcomes, and that’s good. But the result is weak.'],
 ['This is about what you would expect from luck',1,'20 · .05 = 1. So wait until another study finds the same outcome again.']],
 v:{pic:'people',h:'A study of 5,000 genes controls the FDR at 5% and reports 100 discoveries. How many of them are probably false?',o:[
 ['None',0,'The FDR accepts a small share of false discoveries.'],
 ['About 5',1,'5% of 100. You don’t know which ones, so they need another check.'],
 ['About 250',0,'5% of all 5,000 would be 250. But the FDR is about the 100 discoveries.']]}}
],end:{h:'You don’t fall for luck',t:'<p>The more you test, the more false alarms you get. With 20 tests, there is a 64% chance of at least one. <strong>Bonferroni</strong> divides α by the number of tests. <strong>Holm</strong> protects you just as well and finds more. The best protection is a good plan.</p>',
 paper:['Pairwise comparisons were corrected with Holm’s method. Only the groups with no light and much light differed (adjusted p = .008).','Some programs raise the p-values instead of lowering the limit. These are the “adjusted” p-values. You compare them with .05 as usual.']}});
})();
