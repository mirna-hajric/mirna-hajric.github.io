// Level 0: First steps
// ---------- What are data? ----------
(()=>{
const PLANTS=[[4,'red'],[6,'yellow'],[3,'blue'],[5,'red']];
const book=(n=8)=>({head:['Plant','Leaves','Flower'],rows:PLANTS.map(([l,c],i)=>['Plant '+(i+1),i*2<n?l:'',i*2+1<n?c:''])});
const STEPS=[
{k:'intro',pic:'shelf',h:'What are data?',t:'<p>You have just been given a small greenhouse. Four plants already live in it.</p><p>You want to keep track of them, so you take out a notebook. That is all you need to start with statistics.</p>',go:'Open the notebook'},
{k:'record',pic:'record',h:'Look closely, then write it down',t:'<p>Plant 1 is done. Fill in the other three.</p>'},
{k:'parts',pic:'shelf',h:'You just made data',t:S=>S.c.hit?'':'<p><strong>Data</strong> are facts you write down about things you have looked at. A table keeps them tidy, and its parts have names.</p>'},
{k:'ask',id:'q1',name:'Spot a variable',pic:'shelf',h:'Which of these is a variable?',t:'<p>Think of your notebook.</p>',table:book(),o:[
 ['Plant 3',0,'Plant 3 is one of the things you looked at, so it is a case. A variable is something you note about every plant.'],
 ['Flower color',1,'You noted it for every plant, and it can differ from plant to plant.'],
 ['Red',0,'Red is what you wrote down for plants 1 and 4, so it is a value. The variable is flower color.']],
 v:{pic:'people',h:'A teacher notes how each student travels to school. Which one is the variable?',o:[
 ['Way of traveling',1,'It is noted for every student, and it can differ from one to the next.'],
 ['By bus',0,'“By bus” is what the teacher writes down for one student, so it is a value.'],
 ['One of the students',0,'A student is one of the things being looked at, so that is a case.']]}},
{k:'ask',id:'q2',name:'Add a case',pic:'five',h:'You buy a fifth plant. What changes in your table?',table:book(),o:[
 ['It gets one more row',1,'Each plant is a case, and each case has its own row.'],
 ['It gets one more column',0,'A new column would be a new variable, such as height. A new plant is a new case, so it needs a row.'],
 ['One entry changes',0,'The entries for your four plants stay as they are. The new plant needs a row of its own.']],
 v:{pic:'shelf',h:'You decide to note the height of all your plants too. What changes in your table?',o:[
 ['It gets one more row',0,'A new row would be a new plant. Height is something you note about every plant.'],
 ['Nothing changes',0,'You need somewhere to write the heights down.'],
 ['It gets one more column',1,'Height is a new variable, and each variable has its own column.']]}},
{k:'sort',pic:'shelf',h:'Two kinds of variables',t:S=>S.c.s>=4?'<p>In books, amounts are called <strong>numerical</strong> variables. Groups are called <strong>categorical</strong> variables.</p>':'<p>Some variables are <strong>amounts</strong>. You can say how much more one plant has than another.</p><p>Others only tell you which <strong>group</strong> something belongs to.</p>'},
{k:'ask',id:'q3',name:'Tell amounts from groups',pic:'tables',h:'Your shelves are numbered 1, 2 and 3. For each plant, you note its shelf. What kind of variable is that?',o:[
 ['An amount, because it is a number',0,'The number is only a name here. Shelf 3 is not “more” than shelf 1. You could call them A, B and C instead.'],
 ['It is not a variable',0,'You note it for every plant and it can differ, so it is a variable.'],
 ['A group, because the number is only a name',1,'You could call the shelves A, B and C, and nothing would be lost.']],
 v:{pic:'shirts',h:'Players in a team wear numbers on their shirts. What kind of variable is the shirt number?',o:[
 ['A group, because it only tells players apart',1,'Number 10 is not twice as much as number 5. The number works like a name.'],
 ['An amount, because you can add the numbers up',0,'You can add them up, but the total means nothing. The number works like a name.'],
 ['An amount, because higher numbers are better',0,'A higher shirt number does not mean more of anything. It works like a name.']]}},
{k:'ask',id:'q4',name:'Find the case in a study',pic:'people',h:'A psychologist asks three students about sleep and mood. What is a case here?',t:'<p>They rate their mood from 1 to 10.</p>',table:{head:['Student','Sleep','Mood'],rows:[['Ana','7 hours','6'],['Ben','5 hours','4'],['Cem','8 hours','7']]},o:[
 ['Mood',0,'Mood is noted for every student, so it is a variable.'],
 ['One student',1,'Each student has one row. In psychology, a case is often one person.'],
 ['7 hours',0,'That is what was written down for Ana’s sleep, so it is a value.']],
 v:{pic:'schools',h:'A researcher compares 12 schools. For each school, she notes the town and the number of pupils. What is a case here?',o:[
 ['One pupil',0,'She writes nothing down about single pupils. Each row describes a whole school.'],
 ['One town',0,'The town is noted for every school, so it is a variable.'],
 ['One school',1,'Each row describes a school. A case is not always a person.']]}},
{k:'ask',id:'q5',name:'Plan a small study',pic:'study',h:'Do plants under a lamp grow more leaves?',t:'<p>A study starts with a question like this one. You put some plants under a lamp and leave others without. After a month, what do you need to write down for every plant?</p>',o:[
 ['If it had a lamp, and its number of leaves',1,'Your question connects these two variables, so you need both for every plant.'],
 ['Its number of leaves, and its flower color',0,'Then you could not tell which plants had a lamp. Your question is about the lamp and the leaves.'],
 ['If it had a lamp, and its flower color',0,'Then you could not tell which plants grew more leaves. Your question is about the lamp and the leaves.']],
 v:{pic:'people',h:'Do students who sleep longer remember more words? What do you need to write down for every student?',o:[
 ['Words remembered, and age',0,'Then you would not know how long each student slept.'],
 ['Hours of sleep, and words remembered',1,'The question connects these two variables, so you need both for every student.'],
 ['Hours of sleep, and favorite subject',0,'Then you would not know how many words each student remembered.']]}}
];
// what to fill in: plants 2 to 4, two facts each
const TASK=[[1,0,[5,6,7]],[1,1,['red','yellow','blue']],[2,0,[2,3,4]],[2,1,['red','yellow','blue']],[3,0,[4,5,6]],[3,1,['red','yellow','blue']]];
const CARDS=[['Number of leaves',0,'You can count leaves, and 6 leaves are 2 more than 4.'],['Flower color',1,'Red is not more or less than blue. It is just a different group.'],['Height in centimeters',0,'You can measure it, and say how much taller one plant is.'],['Clay pot or plastic pot',1,'Each plant belongs to one of the two groups.']];
const custom={
record:{ok:K=>(K.S.c.n||0)>=6,
 html(K){const n=K.S.c.n||0,q=TASK[n];return(q?`<p class="tag">Plant ${q[0]+1}: ${q[1]?'what color is its flower?':'how many leaves does it have?'}</p><div class="chips">${q[2].map(v=>`<button type="button" class="chip" data-v="${v}">${v}</button>`).join('')}</div>`+(K.S.c.miss?K.fb(0,'Look again',q[1]?'Look at the flower on top of the plant with the arrow.':'Count the leaves on both sides of the stem, on the plant with the arrow.'):''):K.fb(1,'Your notebook is full','You looked at four plants and wrote down two facts about each one.'))+K.table(book(n+2),q?{now:[q[0],q[1]]}:{})},
 click(K,d){if(d.v===undefined)return;const c=K.S.c,q=TASK[c.n||0];if(String(PLANTS[q[0]][q[1]])===d.v){c.n=(c.n||0)+1;c.miss=0;return c.n<6?'.chip':0}c.miss=1;return`[data-v="${d.v}"]`}},
parts:{ok:K=>{const f=K.S.c.f||{};return f.row&&f.col&&f.cell},
 html(K){const c=K.S.c,f=c.f||{},n=['row','col','cell'].filter(k=>f[k]).length,h=c.hit;let w='<p class="tag">Tap a plant’s name, a column heading and a single entry.</p>';
  if(h){const[r,k]=h,V=['leaves','flower color'];w=k<0?`<div class="word" role="status"><b>A row is a case</b>A case is one of the things you looked at. Here, every case is a plant. This one is plant ${r+1}.</div>`:r<0?`<div class="word" role="status"><b>A column is a variable</b>A variable is something you note about every case. It can differ from one case to the next. This one is ${k?'flower color':'the number of leaves'}.</div>`:`<div class="word" role="status"><b>An entry is a value</b>A value is what you wrote down for one case. For plant ${r+1}, the value for ${V[k]} is ${PLANTS[r][k]}.</div>`;
   w+=n<3?`<p class="tag">${n} of 3 found. Now tap ${!f.row?'a plant’s name':!f.col?'a column heading':'a single entry'}.</p>`:'<p class="tag">You found all three.</p>'}
  return w+K.table(book(),{tap:1,hit:h})},
 click(K,d){if(!d.cell)return;const c=K.S.c,[r,k]=d.cell.split(',').map(Number);c.hit=[r,k];c.f={...c.f,[k<0?'row':r<0?'col':'cell']:1};return`[data-cell="${d.cell}"]`}},
sort:{ok:K=>(K.S.c.s||0)>=4,
 html(K){const c=K.S.c,n=c.s||0,q=CARDS[n],bin=b=>CARDS.slice(0,n).filter(x=>x[1]===b).map(x=>`<p>${x[0]}</p>`).join('');
  return(q?`<p class="tag">${q[0]}</p><div class="chips"><button type="button" class="chip" data-b="0">Amount</button><button type="button" class="chip" data-b="1">Group</button></div>`:'')
  +(c.say?K.fb(c.say[0],c.say[0]?'Yes':'Not quite',c.say[1]):'')+`<div class="bins"><div><b>Amounts</b>${bin(0)}</div><div><b>Groups</b>${bin(1)}</div></div>`},
 click(K,d){if(d.b===undefined)return;const c=K.S.c,q=CARDS[c.s||0],ok=q[1]===+d.b;c.say=[ok,ok?q[2]:q[1]?'Can you say how much more one has than another? Here you can only say which group it is in.':'You can say how much more one plant has than another, so it is an amount.'];if(ok)c.s=(c.s||0)+1;return c.s<4||!ok?`[data-b="${d.b}"]`:0}}
};
const FOLK=LessonKit.folk.slice(0,3),TEAM=[1,6,7].map((d,i)=>({...FOLK[i],shirt:0,jacket:0,pants:2,shoes:9,extra:0,dyes:{shirt:d,pants:2},n:[5,10,7][i]}));
function scene(a,p,{W,H,B,t,S}){
 const at=(i,n)=>Math.round(W*(i+.5)/n),sw=i=>Math.round(Math.sin(t/7+i*2)*.6),say=PLANTS.map(([l,c],i)=>`Plant ${i+1} has ${l} leaves and a ${c} flower.`).join(' ');
 const tall=H>100,ly=tall?H-116:0,lamps=(xs,on)=>{if(tall)xs.forEach(x=>a.lamp(x,Math.max(10,ly+22),W,H,on))};
 if(p==='shelf'||p==='record'||p==='five'||p==='end'){
  const L=p==='five'?[...PLANTS,[2,null]]:PLANTS,n=L.length,q=p==='record'?TASK[S.c.n||0]:null;
  lamps([at(0,2),at(1,2)],1);if(!tall)a.glow(at(0,2),B-30,38,W,H),a.glow(at(1,2),B-30,38,W,H);
  a.bench(2,B-1,W-4,H);L.forEach(([l,c],i)=>a.plant(at(i,n),B,l,c,sw(i)));
  if(q){const[l]=PLANTS[q[0]];a.arrow(at(q[0],n),B-10-8-l*4-11+(t>>2&1))}
  return'Plants on a wooden bench in a greenhouse at night. '+say+(p==='five'?' Plant 5 is new and has 2 leaves.':'')}
 if(p==='tables'){lamps([at(0,2),at(1,2)],1);const w=Math.floor(W/3)-6;for(let i=0;i<3;i++){const m=at(i,3);a.bench(m-(w>>1),B-6,w,H);[[4,'red'],[3,'blue'],[5,'yellow']].slice(i,i+1).forEach(([l,c])=>a.plant(m+5,B-5,l,c,sw(i)));a.sign(m-(w>>1)+2,B-18,i+1)}return'Three shelves with the numbers 1, 2 and 3, each with a plant'}
 if(p==='study'){const m=at(0,2);if(!tall)a.lamp(m,4,W,H);else a.lamp(m,Math.max(10,ly+30),W,H);a.bench(2,B-1,W-4,H);[4,5,3,4].forEach((l,i)=>a.plant(at(i,4),B,l,null));return'Two plants under a lamp and two plants without one'}
 a.px(0,B,W,13,'#5b3a26');a.px(0,B,W,1,'#8f5c37');for(let i=0;i<W;i+=19)a.px(i,B+1,1,12,'#3d2619');
 if(p==='schools'){for(let i=0;i<3;i++)a.house(at(i,3)-14,B+4,['#a84a28','#8f5c37','#6f7338'][i]);return'Three school buildings'}
 a.glow(W>>1,B-14,46,W,H);
 (p==='shirts'?TEAM:FOLK).forEach((o,i)=>a.person(at(i,3)-6,B+6,o,t+i*9));
 return p==='shirts'?'Three players with the shirt numbers 5, 10 and 7':'Three students standing in the greenhouse';
}
LessonKit.add({id:'what-are-data',title:'What are data?',STEPS,custom,scene,
 end:{h:'Now you know what data are',t:'<p>Data are facts you write down about things you have looked at. Each <strong>case</strong> has a row, each <strong>variable</strong> has a column, and each entry is a <strong>value</strong>.</p>',note:'The plants, people and studies are invented.'}});
})();
// ---------- Kinds of variables ----------
(()=>{
const {word}=LessonKit.ui;
LessonKit.add({id:'kinds',title:'Kinds of variables',scene:LessonKit.scene('show'),STEPS:[
{k:'intro',pic:'show',h:'Kinds of variables',t:'<p>It is the day of the garden show. A judge walks past your table and writes down all sorts of things about your plants.</p><p>Some of the notes are numbers, but not all numbers are alike. Which ones can you calculate with?</p>',go:'Look at the notes'},
{k:'sort',pic:'show',h:'Names and ranks',t:'<p>Some notes are only <strong>names</strong>. They tell things apart.</p><p>Others are <strong>ranks</strong>. They have an order, but you don’t know how big the gaps are.</p>',bins:['Name','Rank'],hint:['Is one of them more than the other? If not, it is only a name.','There is an order here: one comes before the other. So it is more than a name.'],
 cards:[['Flower color',0,'Red and blue are different, but neither is more.'],['First, second or third prize',1,'First beats second. How close it was, you can’t tell.'],['The number on the judge’s badge',0,'Badge 12 is not “more” than badge 7. The number works like a name.'],['Health: poor, fair or good',1,'Good is better than fair, and fair is better than poor. The gaps may differ.']],
 after:word('In books','Names are called <strong>nominal</strong> variables. Ranks are called <strong>ordinal</strong> variables.')},
{k:'sort',pic:'show',h:'Steps and amounts',t:'<p>With the next two kinds, all gaps are the same size. So you can calculate with them. The difference is the zero.</p><p>For <strong>amounts</strong>, zero means “nothing there”. For <strong>steps</strong>, zero is just another point on the scale.</p>',bins:['Step','Amount'],hint:['Ask yourself: does zero mean “nothing there”? Here it doesn’t.','Ask yourself: does zero mean “nothing there”? Here it does.'],
 cards:[['Height in centimeters',1,'0 cm means no height at all. So 20 cm is twice as tall as 10 cm.'],['Temperature in °C',0,'0 °C doesn’t mean “no temperature”. It is just the point where water freezes.'],['Number of leaves',1,'0 leaves means no leaves at all.'],['The year you bought the plant',0,'The year 0 is not the beginning of time. You can say “5 years later”, but not “twice as late”.']],
 after:word('In books','Steps are called <strong>interval</strong> variables. Amounts are called <strong>ratio</strong> variables.')},
{k:'intro',pic:'show',h:'What each kind lets you do',t:'<p>Every line can do everything the lines above it can, plus something new.</p><div class="book"><table class="kv"><thead><tr><th><span>Kind</span></th><th><span>What’s new</span></th></tr></thead><tbody><tr><th><span>Names</span></th><td><span>Count how often each one appears</span></td></tr><tr><th><span>Ranks</span></th><td><span>Put them in order and find the middle one</span></td></tr><tr><th><span>Steps</span></th><td><span>Take averages and compare gaps</span></td></tr><tr><th><span>Amounts</span></th><td><span>Say “twice as much”</span></td></tr></tbody></table></div>',go:'Try some questions'},
{k:'ask',id:'q1',name:'Spot a name in disguise',pic:'people',h:'Three players wear the numbers 4, 7 and 10. The average is 7. What does that tell you?',o:[
 ['The team is of average strength',0,'The numbers say nothing about strength. They only tell the players apart.'],
 ['Nothing, because the numbers are only names',1,'You can calculate it, but the result has no meaning. Numbers on shirts work like names.'],
 ['The players are the seventh best on average',0,'Shirt numbers are not ranks. Number 4 is not better or worse than number 10.']],
 v:{pic:'people',h:'A survey notes everyone’s ZIP code. Which sentence makes sense?',o:[
 ['The most common ZIP code is 60614',1,'You can always count how often a name appears.'],
 ['The average ZIP code is 48,220',0,'ZIP codes are names for places. Their average is not a place that means anything.'],
 ['ZIP code 80000 is twice as high as 40000',0,'As numbers, yes. But ZIP codes are names, so “twice as high” has no meaning.']]}},
{k:'ask',id:'q2',name:'Remember the gaps',pic:'show',h:'Your fern came first, your cactus second and your ivy third. What do you know?',o:[
 ['The fern is three times as good as the ivy',0,'First and third are places in an order. They don’t tell you how good a plant is.'],
 ['First to second is the same distance as second to third',0,'That could be, but ranks don’t tell you. Maybe the first two were very close.'],
 ['Which plant did better, but not by how much',1,'Ranks give you the order and nothing about the gaps.']],
 v:{pic:'people',h:'“How often do you feel stressed: never, sometimes, often or always?” What kind of variable is that?',o:[
 ['A rank',1,'“Often” is more than “sometimes”, but you can’t say how much more.'],
 ['A name',0,'There is an order: “often” is more than “sometimes”. So it is more than a name.'],
 ['An amount',0,'For an amount, you would need equal gaps, such as days per week.']]}},
{k:'ask',id:'q3',name:'Check the zero',pic:'shelf',h:'Yesterday it was 10 °C, today it is 20 °C. What can you say?',o:[
 ['Today is 10 degrees warmer',1,'The gaps on the scale are equal, so you can compare differences.'],
 ['Today is twice as warm',0,'0 °C doesn’t mean “no warmth”. In °F, the same two days are 50 and 68 degrees, and nobody would call that twice as warm.'],
 ['You can’t compare the two days',0,'You can. The gaps on the scale are equal, so the difference means something.']],
 v:{pic:'shelf',h:'Your fern was planted in the year 2000, your cactus in 2020. What can you say?',o:[
 ['The cactus is younger, but you can’t say by how much',0,'You can. All years are equally long, so the gap is 20 years.'],
 ['The cactus was planted 20 years later',1,'Years have equal gaps, so you can compare the difference.'],
 ['The cactus was planted 1% later',0,'For that, the year 0 would have to mean “no time at all”, and it doesn’t.']]}},
{k:'ask',id:'q4',name:'Judge a rating scale',pic:'people',h:'People rate their mood from 1 to 7. Strictly speaking, what kind of variable is that?',o:[
 ['A name',0,'There is an order: 5 is a better mood than 4.'],
 ['An amount',0,'There is no zero that means “no mood at all”, and 6 is not twice as good as 3.'],
 ['A rank, though researchers often treat it like steps',1,'You know that 5 is better than 4, but not that all gaps feel the same. Many researchers take averages anyway. It’s a choice, and good to know about.']],
 v:{pic:'people',h:'A computer measures how many seconds people need to press a key. What kind of variable is that?',o:[
 ['An amount',1,'All gaps are equal, and 0 seconds means no time at all. So 2 seconds are twice as long as 1.'],
 ['A step',0,'All gaps are equal, but there is more: 0 seconds really means “no time”.'],
 ['A rank',0,'You also know how big the gaps are, so it is more than a rank.']]}}
],end:{h:'You know the four kinds',t:'<p><strong>Names</strong> tell things apart and <strong>ranks</strong> put them in order. <strong>Steps</strong> have equal gaps, and <strong>amounts</strong> also have a real zero. The kind decides what you may calculate.</p>',
 paper:['Mood was rated on a 7-point scale (1 = very bad, 7 = very good).','You learn how many steps the scale has and what its two ends mean.']}});
})();
// ---------- Measuring well ----------
(()=>{
const U=LessonKit.ui,SCALES=[[500,501,499,500],[530,530,531,530],[460,540,485,525],[21,21,21,21]],L='ABCD';
const custom={
scales:{ok:(K,s)=>{const r=K.st(s).r||{};return[0,1,2,3].every(i=>r[i]>=3)},
 html(K,s){const c=K.st(s),r=c.r||{},i=c.i||0,n=r[i]||0,p=U.plot({x:[440,560],y:[0,4],h:178,xt:[450,500,550],xl:'Grams on the display'});
  let b=`<path d="M${p.X(500)} 10V${p.Y(0)}" stroke="#a84a28" stroke-width="2" stroke-dasharray="5 4"/>`;
  SCALES.forEach((v,j)=>{const y=p.Y(3.55-j);b+=`<text x="20" y="${y+5}">${L[j]}</text>`;for(let q=0;q<(r[j]||0);q++)b+=j===3?q===0?`<text x="36" y="${y+5}">← ${r[j]} × 21, far off to the left</text>`:'':U.dot(p.X(v[q]),y+(v.slice(0,q).filter(z=>Math.abs(z-v[q])<4).length%2?-4:3),['#6f8a3a','#4d7f9e','#a84a28'][j])});
  return`<div class="chips sm" role="group" aria-label="Choose a scale">${SCALES.map((_,j)=>`<button type="button" class="chip" data-sc="${j}" aria-pressed="${i===j}">Scale ${L[j]}</button>`).join('')}</div>`
  +`<div class="chips"><button type="button" class="chip" data-put="1" ${n>3?'disabled':''}>${n>3?`Scale ${L[i]} is tested`:n?'Weigh it again':`Put the stone on scale ${L[i]}`}</button></div>`
  +p.svg(b,'Readings of the four scales. The dashed line marks 500 grams.')
  +(this.ok(K,s)?`<p class="tag">All four are tested. Did you spot the odd one out?</p>`:`<p class="tag">${n&&n<3?`Scale ${L[i]} shows ${SCALES[i][n-1]}. Weigh the stone at least 3 times.`:n?`Scale ${L[i]} shows ${SCALES[i][n-1]}. ${n>=3?'Now try another one.':''}`:'Test every scale at least 3 times.'}</p>`)},
 click(K,d,s){const c=K.st(s);c.r??={};if(d.sc!==undefined){c.i=+d.sc;const n=c.r[c.i]||0;K.S.c.scale={i:c.i,v:n?SCALES[c.i][n-1]:0};return`[data-sc="${d.sc}"]`}
  if(d.put){const i=c.i||0,n=c.r[i]=(c.r[i]||0)+1;K.S.c.scale={i,v:SCALES[i][n-1]};return n<4?'[data-put]':`[data-sc="${i}"]`}}}
};
LessonKit.add({id:'measure',title:'Measuring well',custom,scene:LessonKit.scene('scale'),STEPS:[
{k:'intro',pic:'scale',h:'Measuring well',t:'<p>You want to sell seeds by weight, so you need a good scale. Four old ones stand in the shed.</p><p>You also find a stone with “500” stamped on it. It weighs exactly 500 grams, so it can test the scales for you.</p>',go:'Test the scales'},
{k:'scales',pic:'scale',h:'Weigh the same stone again and again',t:'<p>A good scale should show 500 every time.</p>'},
{k:'sort',pic:'scale',h:'Which scale is which?',bins:['Steady and right','Steady but wrong','Jumps around'],hint:['The readings are close together, and they are close to 500.','The readings are close together, so the scale is steady. But are they right?','Look at how far the readings are from each other.'],
 cards:[['A: 500, 501, 499, 500',0,'This is the one to keep.'],['B: 530, 530, 531, 530',1,'It gives the same answer each time, but always about 30 grams too much.'],['C: 460, 540, 485, 525',2,'You never know what you’ll get. One reading alone tells you little.'],['D: 21, 21, 21, 21',1,'Very steady! But it is a room thermometer. It measures something else.']],
 after:U.word('Two words to keep','A measure is <strong>reliable</strong> if it gives the same answer again. It is <strong>valid</strong> if it measures what you want to know. B and D are reliable, but not valid.')},
{k:'intro',pic:'people',h:'Questions are scales, too',t:'<p>In psychology, you can’t put stress on a scale. So you ask people several questions and add up their answers.</p><p>The thing you want to know about, such as stress, is called a <strong>construct</strong>. The same two checks apply: does the questionnaire give steady answers, and are they really about stress?</p>',go:'Try some questions'},
{k:'ask',id:'q1',name:'Tell reliable from valid',pic:'people',h:'A new stress questionnaire gives you nearly the same score every time. What do you know?',o:[
 ['It really measures stress',0,'It gives steady answers, but it might measure something else, such as tiredness. Remember scale D.'],
 ['It is reliable, but maybe not valid',1,'Steady answers are a good start. Whether they are about stress is a second question.'],
 ['It is neither reliable nor valid',0,'The same score again and again means that it is reliable.']],
 v:{pic:'scale',h:'A clock is always exactly 10 minutes fast. What is it?',o:[
 ['Reliable, but not right',1,'It is steady, just like scale B. You can count on it to be wrong by 10 minutes.'],
 ['Right on average',0,'It is always 10 minutes ahead, so its average is 10 minutes ahead, too.'],
 ['Neither steady nor right',0,'It is very steady. It is wrong by the same amount every time.']]}},
{k:'ask',id:'q2',name:'Deal with a jumpy measure',pic:'people',h:'A test calls you very shy on Monday and very outgoing on Tuesday. You haven’t changed. Can it measure your personality?',o:[
 ['Yes, it was right on one of the two days',0,'Maybe, but you can’t tell which day. So its answer doesn’t help you.'],
 ['Yes, if many other people take it, too',0,'That makes the average of the group steadier, but not your own score.'],
 ['No, a measure that jumps around can’t tell you much',1,'Personality is quite stable. If the score isn’t, something else is moving it.']],
 v:{pic:'scale',h:'Scale C showed 460, 540, 485 and 525 for the 500-gram stone. What could help?',o:[
 ['Add 10 grams to each reading',0,'The readings are too low at times and too high at others. Adding the same amount doesn’t fix that.'],
 ['Weigh several times and take the average',1,'Too high and too low partly cancel out. That is also why questionnaires ask several questions about one thing.'],
 ['Only trust the first reading',0,'The first reading is no better than the others. Here it was 40 grams off.']]}},
{k:'ask',id:'q3',name:'Turn an idea into a measure',pic:'people',h:'You want to know how well people slept last night. Which measure fits best?',o:[
 ['Their answers to several questions about last night’s sleep',1,'It isn’t perfect, but it asks about the thing you care about, and it asks more than once.'],
 ['How many hours they spent in bed',0,'People can lie awake for hours. Time in bed is related to good sleep, but it isn’t the same.'],
 ['The time they went to bed',0,'That is easy to measure exactly, but it says little about how well they slept.']],
 v:{pic:'counter',h:'You want to measure how friendly a shop is. Which measure fits best?',o:[
 ['The number of customers per day',0,'People may come because it is cheap or close by.'],
 ['The prices of its plants',0,'You can note prices exactly, but they tell you nothing about friendliness.'],
 ['How often the staff greet and help people',1,'You can count it, and it is about the thing you want to know.']]}},
{k:'ask',id:'q4',name:'Compare two observers',pic:'people',h:'Two people watch the same video and count how often a child laughs. They get 12 and 3. What is the problem?',o:[
 ['The child didn’t laugh often enough',0,'Any number of laughs is fine. The problem is that the two counts don’t match.'],
 ['They need a clearer rule for what counts as a laugh',1,'If two observers differ this much, the measure isn’t reliable. A clear rule helps.'],
 ['One of them must be lying',0,'They probably just count different things. Is a smile already a laugh?']],
 v:{pic:'people',h:'You take the same test twice, two weeks apart, and compare the scores. What are you checking?',o:[
 ['If the test gives the same answer again',1,'This is a check of reliability. In books, it is called test-retest reliability.'],
 ['If the test measures the right thing',0,'It could give the same wrong answer twice. For that, you need another check.'],
 ['If two observers agree',0,'There is only one test here and nobody who observes.']]}}
],end:{h:'You can test a measure',t:'<p>A <strong>reliable</strong> measure gives the same answer again. A <strong>valid</strong> one measures what you want to know. A measure that jumps around can’t be valid, but a steady one can still be wrong.</p>',
 paper:['The stress scale showed good internal consistency (α = .86).','The questions of the scale go together well. That is one kind of reliability. It doesn’t tell you yet if the scale is really about stress.']}});
})();
// ---------- Average and spread ----------
(()=>{
const U=LessonKit.ui,{fr,rt,sy}=U,START=[2,4,4,4,6];
const custom={
// plants give leaves to each other until all have the same number
share:{ok:(K,s)=>K.st(s).f===3,
 now(c){const f=c.f||0;return f===0?c.v||START:f===1?START.map(()=>4):f===2?[...START,22]:Array(6).fill(7)},
 // a row of plants: every little square is one leaf. With tap, each plant is a button. The plants in mid are marked.
 row(v,tap,mid=[]){const big=Math.max(...v)>9,h=big?6:Math.max(...v)>6?13:15;return`<div style="display:grid;grid-template-columns:repeat(${v.length},1fr);gap:${big?5:7}px">${v.map((n,i)=>{const pic=`<svg viewBox="0 0 48 ${big?164:118}" style="display:block;width:100%;max-width:74px;margin:auto" aria-hidden="true" shape-rendering="crispEdges"><rect x="22" y="${(big?142:98)-n*h}" width="4" height="${n*h}" fill="#4d642c"/>${Array.from({length:n},(_,k)=>`<rect x="${k%2?26:6}" y="${(big?136:84)-k*h}" width="16" height="${big?5:11}" fill="#1d1210"/><rect x="${k%2?28:8}" y="${(big?137:86)-k*h}" width="12" height="${big?3:7}" fill="${k%2?'#9db35a':'#6f8a3a'}"/>`).join('')}<rect x="8" y="${big?142:98}" width="32" height="20" fill="#1d1210"/><rect x="10" y="${big?144:100}" width="28" height="16" fill="#a84a28"/><rect x="10" y="${big?144:100}" width="28" height="4" fill="#d98052"/></svg><span style="display:block;text-align:center;font:400 28px/1 var(--head);padding-top:4px">${n}</span>`;
  const css=`padding:8px 2px;border:var(--s) solid var(--line);background:${mid.includes(i)?'var(--glow)':'var(--cream)'}`;return tap?`<button type="button" class="opt" style="display:block;padding:8px 2px" data-give="${i}" aria-label="Plant ${i+1} has ${n} leaves">${pic}</button>`:`<div style="${css}" role="img" aria-label="Plant ${i+1} has ${n} leaves">${pic}</div>`}).join('')}</div>`},
 html(K,s){const c=K.st(s),f=c.f||0,v=this.now(c);
  return(f===0?'<p class="tag">Tap the plant that can give a leaf away.</p>':f===2?'<p class="tag">Oh! The new plant has 22 leaves.</p>':'')+this.row(v,f===0)
  +(f===0?(c.say?K.fb(...c.say):'<p class="note">The number tells you how many leaves a plant has.</p>'):'')
  +(f===1?K.fb(1,'4 leaves for everyone','This is the <strong>average</strong>, also called the mean. You can calculate it, too: add up all leaves, 2 + 4 + 4 + 4 + 6 = 20, and divide by the 5 plants. 20 / 5 = 4.')+'<div class="chips"><button type="button" class="chip" data-add="1">A giant sunflower moves in</button></div>':'')
  +(f===2?'<div class="chips"><button type="button" class="chip" data-all="1">Share all the leaves again</button></div>':'')
  +(f===3?K.fb(1,'7 leaves for everyone','One giant pulled the average from 4 up to 7. But before sharing, none of the others had more than 6 leaves! So the average doesn’t describe a typical plant any more.')+U.word('The middle value stays calm','Put the plants back in order and look at the middle. There, you still find 4. This is called the <strong>median</strong>. It hardly notices giants.')+this.row([...START,22],false,[2,3]):'')},
 mount(K,root,s){K.S.c.leaves=this.now(K.st(s));K.paint()},
 click(K,d,s){const c=K.st(s);if(d.add){c.f=2;return'[data-all]'}if(d.all){c.f=3;return'[data-a=next]'}if(d.give===undefined)return false;
  const v=[...this.now(c)],i=+d.give,top=Math.max(...v),low=Math.min(...v),q=`[data-give="${i}"]`;
  if(v[i]!==top){c.say=[0,'Look for another plant',v[i]===low?`This plant has only ${low} leaves. It should get some!`:`This plant has ${v[i]} leaves. Another one has more.`];return q}
  const j=v.indexOf(low);v[i]--;v[j]++;c.v=v;if(Math.max(...v)===Math.min(...v)){c.f=1;return'[data-add]'}c.say=[1,'One leaf moved','The smallest plant got it. But they aren’t all the same yet.'];return q}},
spread:{ok:(K,s)=>(K.st(s).g||0)>1,
 html(K,s){const c=K.st(s),v=c.v??2,g=c.g||0;return`<div id="sp">${this.pic(v)}</div><label class="sl" for="spr"><span>How different are the plants?</span><input type="range" id="spr" min="0" max="5" step="1" value="${v}" aria-label="How far the plants are apart"></label>`
  +(g<2?`<p class="tag">${g?'Now make the standard deviation 4.':'Make the standard deviation 0.'}</p>`:'')+(g?K.fb(1,g===1?'All plants are the same':'Wide apart, same average',g===1?'With 5, 5 and 5 leaves, nobody differs from the average. So the spread is 0.':'With 1, 5 and 9 leaves, the average is still 5. Only the spread has grown.'):'')},
 pic(v){const p=U.plot({x:[-.6,10.6],y:[0,2],h:112,xt:[0,1,2,3,4,5,6,7,8,9,10],xl:'Leaves'});return p.svg(`<path d="M${p.X(5)} 8V${p.Y(0)}" stroke="#a84a28" stroke-width="2" stroke-dasharray="5 4"/>`+[5-v,5,5+v].map((x,i)=>U.dot(p.X(x),p.Y(v?.9:.45+i*.6),['#6f8a3a','#dc9a45','#4d7f9e'][i])).join(''),`Three plants with ${5-v}, 5 and ${5+v} leaves`)+`<div class="stats" style="margin-top:10px"><div>Average<b>5</b></div><div>Standard deviation<b>${v}</b></div></div>`},
 mount(K,root,s){const b=root.querySelector('#spr'),c=K.st(s);K.S.c.apart=c.v??2;K.paint();b.addEventListener('input',()=>{c.v=K.S.c.apart=+b.value;root.querySelector('#sp').innerHTML=this.pic(c.v);K.paint()});b.addEventListener('change',()=>{if((c.g||0)<2&&c.v===[0,4][c.g||0]){c.g=(c.g||0)+1;K.redraw(c.g>1?'[data-a=next]':'#spr')}})}}
};
LessonKit.add({id:'average',title:'Average and spread',custom,scene:LessonKit.scene('leafrow'),STEPS:[
{k:'intro',pic:'leafrow',h:'Average and spread',t:'<p>You have five plants. They have 2, 4, 4, 4 and 6 leaves. How can you describe them with <strong>one</strong> number?</p><p>Imagine that they share their leaves until everyone has the same number. That number is the average.</p>',go:'Share the leaves'},
{k:'share',pic:'leafrow',h:'Everyone gets the same',t:'<p>All plants should end up with the same number of leaves.</p>'},
{k:'spread',pic:'leafrow',h:'Same average, different gardens',t:'<p>The average doesn’t tell you if plants are alike. For that, you need the spread. The usual measure is the <strong>standard deviation</strong>, or SD.</p><p>Here are three plants. Each dot shows how many leaves one plant has. The red line is their average.</p>'},
{k:'math',pic:'shelf',h:'How to calculate the spread',t:'<p>The SD tells you how far values usually are from the average.</p>',
 f:`${sy('s','SD')} = ${rt(fr(`${sy('S','Σ')}(${sy('x','x')} − ${sy('m','x̄')})²`,`${sy('n','n')} − 1`))}`,
 y:{s:['SD is the standard deviation','It is what you want to find. In many books, the formula says s instead. It means the same.'],S:['Σ means “add them all up”','It is the Greek letter S, for sum. Do what comes after it for every plant, then add up the results.'],x:['x is one value','Here, it is the number of leaves of one plant.'],m:['x̄ is the average','You say “x bar”. It is the average of all your values.'],n:['n is the number of values','Here, it is how many plants you have.']},
 et:'Three plants with 3, 5 and 7 leaves',ex:['Their average is 5.','Distances from the average: 3 − 5 = −2, 5 − 5 = 0 and 7 − 5 = 2.','Squared: 4, 0 and 4. Together, that is 8.','Divide by n − 1, so by 2: 8 / 2 = 4. This is called the <strong>variance</strong>.','Take the root: √4 = 2. The SD is 2 leaves.','A plant with 9 leaves is (9 − 5) / 2 = 2 SDs above the average. This number is its <strong>z-score</strong>.'],
 hood:['Why n − 1 and not n?','You measure the distances from the average of your own plants. That average always sits right in the middle of them, so the distances come out a bit too small. Dividing by n − 1 instead of n makes up for that.']},
{k:'ask',id:'q1',name:'Read a standard deviation',pic:'people',h:'Two classes both have an average of 70 points. The SD is 2 in class A and 15 in class B. What is different?',o:[
 ['Class A did better',0,'Both classes have the same average. The SD doesn’t say who did better.'],
 ['The points in class B are further apart',1,'In class A, almost everyone is close to 70. In class B, some are far above and some far below.'],
 ['Class B has more students',0,'The SD doesn’t tell you how many students there are.']],
 v:{pic:'shelf',h:'In which garden is the SD the largest?',o:[
 ['5, 5, 5 and 5 leaves',0,'All plants are the same, so the SD is 0.'],
 ['4, 5, 5 and 6 leaves',0,'All plants are within 1 leaf of the average. There is a garden with a larger spread.'],
 ['1, 3, 7 and 9 leaves',1,'These plants are the furthest from their average, which is 5.']]}},
{k:'ask',id:'q2',name:'Choose average or median',pic:'people',h:'Five families on a street earn about $3,000 a month. A sixth earns $100,000. Which number describes a typical family better?',o:[
 ['The median',1,'The middle value is still about $3,000. The average is close to $20,000, and nobody on the street earns that.'],
 ['The average',0,'One very rich family pulls the average to almost $20,000. Nobody on the street earns that.'],
 ['The highest value',0,'That is the one family that is not typical at all.']],
 v:{pic:'people',h:'You type 70 instead of 7 for one person’s hours of sleep. What does the mistake change the most?',o:[
 ['The median',0,'The median only looks at who is in the middle. One extreme value hardly moves it.'],
 ['Both by the same amount',0,'They react very differently to one extreme value.'],
 ['The average',1,'The average uses every value, so one huge number pulls it up. That is also a good way to notice mistakes.']]}},
{k:'ask',id:'q3',name:'Work out a z-score',pic:'shelf',h:'Plants are 10 cm tall on average, with an SD of 2 cm. Yours is 14 cm tall. Where does it stand?',o:[
 ['4 SDs above the average',0,'It is 4 centimeters above. Now divide by the SD, which is 2 cm.'],
 ['2 SDs above the average',1,'(14 − 10) / 2 = 2. That is quite tall.'],
 ['Right at the average',0,'The average is 10 cm, and your plant has 14 cm.']],
 v:{pic:'people',h:'The average on a test is 50 points, with an SD of 10. You have 45. Where do you stand?',o:[
 ['Half an SD below the average',1,'(45 − 50) / 10 = −0.5. The minus means “below”.'],
 ['5 SDs below the average',0,'You are 5 points below. Now divide by the SD, which is 10 points.'],
 ['Half an SD above the average',0,'45 is less than 50, so you are below the average.']]}},
{k:'ask',id:'q4',name:'Understand the squares',pic:'shelf',h:'Why are the distances squared before you add them up?',o:[
 ['To get larger numbers',0,'Large numbers are not the goal. The root at the end makes them smaller again.'],
 ['Because every garden has two sides',0,'Squaring has nothing to do with the shape of the garden.'],
 ['Otherwise the distances above and below would cancel out',1,'−2 and 2 add up to 0, as if there were no spread. Squared, both count as 4.']],
 v:{pic:'shelf',h:'Overnight, every plant grows exactly 3 more leaves. What happens?',o:[
 ['The average and the SD both go up by 3',0,'The average does. But the plants are still equally far apart, so the SD stays.'],
 ['The average goes up by 3, the SD stays the same',1,'Everyone moves by the same amount, so the distances don’t change.'],
 ['Nothing changes',0,'Everyone has 3 more leaves, so the average is 3 higher.']]}}
],end:{h:'You can describe a group',t:'<p>The <strong>average</strong> is what everyone would get if they shared equally. The <strong>median</strong> is the value in the middle, and giants can’t move it much. The <strong>standard deviation</strong> tells you how far values usually are from the average.</p>',
 paper:['Participants were 24.4 years old on average (SD = 5.1).','The typical distance from 24.4 is about 5 years. So many people were between 19 and 30.']}});
})();
// ---------- Samples and luck ----------
(()=>{
const U=LessonKit.ui,{fr,rt,sy}=U,SIZES=[4,25,100];
// the normal curve with its two best-known parts
const bell=(()=>{const p=U.plot({x:[-3.3,3.3],y:[0,.43],h:170,xt:[-3,-2,-1,0,1,2,3],xl:'SDs from the middle'}),f=z=>.399*Math.exp(-z*z/2),area=(a,b,c)=>{let d=`M${p.X(a)} ${p.Y(0)}`;for(let z=a;z<=b+.001;z+=.1)d+=`L${p.X(z).toFixed(1)} ${p.Y(f(z)).toFixed(1)}`;return`<path d="${d}L${p.X(b)} ${p.Y(0)}Z" fill="${c}"/>`};
 return p.svg(area(-3.2,3.2,'#d3b88e')+area(-2,2,'#dc9a45')+area(-1,1,'#a84a28')+`<text x="${p.X(0)}" y="${p.Y(.13)}" text-anchor="middle" style="fill:#fff">68 of 100</text><text x="${p.X(2.35)}" y="${p.Y(.2)}" text-anchor="middle">95 of 100</text><path d="M${p.X(2.2)} ${p.Y(.18)}L${p.X(1.6)} ${p.Y(.07)}" stroke="#2a1813" stroke-width="2"/>`,'A bell-shaped curve. 68 of 100 values lie within 1 SD of the middle, 95 of 100 within 2 SDs.')})();
const custom={
pull:{ok:(K,s)=>Object.values(K.st(s).h||{}).filter(h=>h.n>=50).length>1,
 html(K,s){const c=K.st(s),h=c.h||{},i=c.i??4,q=h[i],p=U.plot({x:[30,70],y:[0,Math.max(6,...(q?.b||[0]))*1.05],h:180,xt:[30,40,50,60,70],xl:'Average weight of a handful (mg)'});
  const sd=x=>Math.sqrt(Math.max(0,x.q/x.n-(x.s/x.n)**2));
  return`<div class="chips sm" role="group" aria-label="Seeds per handful">${SIZES.map(v=>`<button type="button" class="chip" data-size="${v}" aria-pressed="${i===v}">${v} seeds</button>`).join('')}</div><div class="chips"><button type="button" class="chip" data-pull="1">Pull 1 handful</button><button type="button" class="chip" data-pull="50">Pull 50</button></div>`
  +p.svg(q?q.b.map((n,j)=>n?`<rect x="${p.X(30+j)+.5}" y="${p.Y(n)}" width="${p.X(31)-p.X(30)-1}" height="${p.Y(0)-p.Y(n)}" fill="#a84a28"/>`:'').join(''):'',q?`Averages of ${q.n} handfuls with ${i} seeds each`:'No handfuls yet')
  +`<div class="book"><table><thead><tr><th><span>Seeds</span></th><th><span>Handfuls</span></th><th><span>SD of their averages</span></th></tr></thead><tbody>${SIZES.map(v=>`<tr><th class="${i===v?'hit':''}"><span>${v}</span></th><td><span>${h[v]?.n||0}</span></td><td><span>${h[v]?.n>9?U.num(sd(h[v]),1):'–'}</span></td></tr>`).join('')}</tbody></table></div>`
  +(this.ok(K,s)?K.fb(1,'Bigger handfuls, narrower hill','Luck never goes away, but it gets smaller. Averages of large handfuls stay close to each other, and close to the truth.'):`<p class="tag">Pull at least 50 handfuls. Then try another size.</p>`)},
 click(K,d,s){const c=K.st(s);if(d.size){c.i=+d.size;return`[data-size="${d.size}"]`}if(!d.pull)return;c.h??={};const v=c.i??=4,q=c.h[v]??={n:0,s:0,q:0,b:Array(40).fill(0)};
  for(let k=0;k<+d.pull;k++){let m=0;for(let j=0;j<v;j++)m+=50+10*U.normal();m/=v;q.n++;q.s+=m;q.q+=m*m;q.b[Math.max(0,Math.min(39,Math.floor(m-30)))]++}return`[data-pull="${d.pull}"]`}}
};
LessonKit.add({id:'samples',title:'Samples and luck',custom,scene:LessonKit.scene('sack'),STEPS:[
{k:'intro',pic:'sack',h:'Samples and luck',t:'<p>This sack holds thousands of seeds. How heavy is one seed on average? You can’t weigh them all.</p><p>So you take a handful and use its average. The handful is your <strong>sample</strong>, and the whole sack is the <strong>population</strong>. How far can you trust one handful?</p>',go:'Take a handful'},
{k:'pull',pic:'sack',h:'Every handful is a bit different',t:'<p>Each handful gives one average, and each average is added to the picture. Watch the hill grow.</p>'},
{k:'intro',pic:'sack',h:'This hill has a name',t:`<p>If you pull many large handfuls, their averages always pile up in this shape. It is called the <strong>normal curve</strong>, or bell curve.</p>${bell}<p>About 68 of 100 values lie within 1 SD of the middle, and about 95 of 100 within 2 SDs.</p>`,go:'Got it'},
{k:'math',pic:'sack',h:'How wrong could one handful be?',t:'<p>You don’t need to pull hundreds of handfuls. One is enough to work out how much the averages would jump around. This number is called the <strong>standard error</strong>, or SE.</p>',
 f:`${sy('E','SE')} = ${fr(sy('s','SD'),rt(sy('n','n')))}`,
 y:{E:['SE is the standard error','It tells you how far the average of a sample usually is from the true average.'],s:['SD is the standard deviation','It tells you how different single seeds are.'],n:['n is the size of your sample','Here, it is the number of seeds in your handful.']},
 et:'Single seeds have an SD of 10 mg',ex:['A handful of 25 seeds: √25 = 5.','SE = 10 / 5 = 2 mg.','A handful of 100 seeds: √100 = 10.','SE = 10 / 10 = 1 mg.','So you need <strong>four times</strong> as many seeds to cut the error in <strong>half</strong>.'],
 hood:['Where does the root come from?','When you add up independent values, their variances add up, too. The average of n values has a variance of SD² / n. The root of that is SD / √n.']},
{k:'ask',id:'q1',name:'Tell SD from SE',pic:'sack',h:'What does the standard error tell you?',o:[
 ['How different single seeds are',0,'That is the standard deviation, or SD.'],
 ['How many seeds are in the sack',0,'Neither the SD nor the SE tells you how many there are.'],
 ['How far a sample’s average usually is from the true one',1,'The SE is about averages. The SD is about single seeds.']],
 v:{pic:'sack',h:'You weigh 100 seeds instead of 25. What happens to the SD of the seeds?',o:[
 ['It stays about the same',1,'Single seeds don’t get more alike because you weigh more of them. Only the standard error gets smaller.'],
 ['It is cut in half',0,'That happens to the standard error. The seeds themselves stay as different as they were.'],
 ['It doubles',0,'Weighing more seeds doesn’t make them more different.']]}},
{k:'ask',id:'q2',name:'Work out a standard error',pic:'sack',h:'The SD is 12 and you measure 36 people. What is the standard error?',o:[
 ['0.33',0,'You divided by 36. Take the root first: √36 = 6.'],
 ['2',1,'√36 = 6, and 12 / 6 = 2.'],
 ['12',0,'That is the SD. Divide it by the root of 36.']],
 v:{pic:'sack',h:'The SD is 20 and you measure 100 people. What is the standard error?',o:[
 ['2',1,'√100 = 10, and 20 / 10 = 2.'],
 ['0.2',0,'You divided by 100. Take the root first: √100 = 10.'],
 ['10',0,'10 is the root of 100. Now divide the SD by it.']]}},
{k:'ask',id:'q3',name:'Watch who gets picked',pic:'people',h:'100,000 readers of a dog magazine answer a poll. 90% prefer dogs to cats. What about people in general?',o:[
 ['With so many answers, it must be right',0,'A large sample makes luck smaller. It doesn’t help if the wrong people were asked.'],
 ['It says little, because mostly dog lovers answered',1,'This is called a biased sample. More answers of the same kind don’t fix it.'],
 ['It is wrong, because 100,000 is too few',0,'The number is huge. The problem is who answered.']],
 v:{pic:'people',h:'You want to learn about all students at a university. Which sample is better?',o:[
 ['2,000 members of its sports clubs',0,'They are many, but probably fitter than most. A larger sample doesn’t fix that.'],
 ['200 students drawn at random',1,'Everyone had the same chance to be picked, so no group is favored.'],
 ['Both are equally good',0,'Who gets picked matters a lot, and only one of them was drawn at random.']]}},
{k:'ask',id:'q4',name:'Cut the error in half',pic:'sack',h:'You want a standard error that is half as large. How many people do you need?',o:[
 ['Twice as many',0,'With twice as many, the error only shrinks to about 71%, because of the root.'],
 ['Half as many',0,'With fewer people, the error grows.'],
 ['Four times as many',1,'√4 = 2, so four times as many people cut the error in half.']],
 v:{pic:'people',h:'Two teams draw random samples from the same town. Their averages are 6.1 and 6.4. What is the most likely reason?',o:[
 ['One team made a mistake',0,'That can happen, but you don’t need a mistake to explain it. Samples always differ a little.'],
 ['The luck of the draw',1,'Every random sample gives a slightly different average.'],
 ['The people in the town have changed',0,'You don’t need that to explain a small difference. Samples always differ a little.']]}}
],end:{h:'You know how luck works',t:'<p>Every <strong>sample</strong> gives a slightly different average. The <strong>standard error</strong> tells you by how much. It shrinks as the sample grows, but it can’t repair a sample of the wrong people.</p>',
 paper:['Error bars show ± 1 SE.','You find this line under many charts. The bars show how far the averages may be off, not how different the people are.']}});
})();
// ---------- Confidence intervals ----------
(()=>{
const U=LessonKit.ui,{sy}=U,NET=[['Small net',1.28,80],['Usual net',1.96,95],['Large net',2.58,99]];
const custom={
nets:{ok:(K,s)=>(K.st(s).e||[]).length>=20&&K.st(s).chg,
 html(K,s){const c=K.st(s),e=c.e||[],z=c.z??1,done=e.length>=20,mu=c.mu,p=U.plot({bare:1,x:[34,66],y:[0,20],h:236}),hit=v=>Math.abs(v-mu)<=NET[z][1]*2,n=e.filter(hit).length;
  let b=done?`<path d="M${p.X(mu)} 8V${p.Y(0)}" stroke="#d0562f" stroke-width="3"/>`:'';e.forEach((v,i)=>{const y=p.Y(19.5-i),r=NET[z][1]*2,k=!done?'#6e4a34':hit(v)?'#6f8a3a':'#d0562f';b+=`<path d="M${p.X(v-r)} ${y-4}v8M${p.X(v+r)} ${y-4}v8M${p.X(v-r)} ${y}H${p.X(v+r)}" stroke="${k}" stroke-width="3" fill="none"/><rect x="${p.X(v)-3}" y="${y-3}" width="6" height="6" fill="${k}"/>`});
  return`<div class="chips sm" role="group" aria-label="Size of the net">${NET.map((v,i)=>`<button type="button" class="chip" data-net="${i}" aria-pressed="${z===i}">${v[0]}</button>`).join('')}</div>`
  +(done?'':`<div class="chips"><button type="button" class="chip" data-throw="1">Throw 1 net</button><button type="button" class="chip" data-throw="10">Throw 10</button></div>`)
  +p.svg(b,done?`${n} of 20 nets catch the fish`:`${e.length} nets thrown`)
  +(done?K.fb(1,`${n} of 20 nets caught the fish`,c.chg?`This is the ${NET[z][0].toLowerCase()}. In the long run, it catches the fish in ${NET[z][2]} of 100 throws. A larger net catches more, but it tells you less about where the fish is.`:'The red line is the fish. It never moved, but your nets landed a bit differently each time. Now try another size of net.'):`<p class="tag">${e.length?`${e.length} of 20 nets thrown. You can’t see yet which ones caught it.`:'Throw 20 nets.'}</p>`)},
 click(K,d,s){const c=K.st(s);c.mu??=46+Math.random()*8;if(d.net){const z=+d.net;if((c.e||[]).length>=20&&z!==(c.z??1))c.chg=1;c.z=z;return`[data-net="${d.net}"]`}
  if(d.throw){c.e??=[];for(let i=0;i<+d.throw&&c.e.length<20;i++)c.e.push(Math.max(40,Math.min(60,c.mu+2*U.normal())));if(c.e.length>=20){K.S.c.fish=1;return'[data-net="2"]'}return`[data-throw="${d.throw}"]`}}}
};
LessonKit.add({id:'intervals',title:'Confidence intervals',custom,scene:LessonKit.scene('pond'),STEPS:[
{k:'intro',pic:'pond',h:'Confidence intervals',t:'<p>Somewhere in this pond, there is a fish. It stays in one place, but the water is dark and you can’t see it.</p><p>The fish is like the true average of a population: it is there, but you can only try to catch it. Each study you run is one throw of the net.</p>',go:'Throw some nets'},
{k:'nets',pic:'pond',h:'Catch the fish',t:'<p>Each bar is one net. The square in the middle is the average of that sample.</p>'},
{k:'math',pic:'pond',h:'How to make a net',t:'<p>A net like this is called a <strong>confidence interval</strong>, or CI. The usual one is made so that it catches the true value in 95 of 100 studies.</p>',
 f:`${sy('m','x̄')} ± ${sy('z','1.96')} · ${sy('E','SE')}`,
 y:{m:['x̄ is the average of your sample','It is the middle of the net.'],z:['1.96 sets the size of the net','In a normal curve, 95 of 100 values lie within 1.96 SDs of the middle. For 99 of 100, you would use 2.58.'],E:['SE is the standard error','It tells you how far the average of a sample usually is from the true one. You get it from s / √n.']},
 et:'An average of 50 with an SE of 2',ex:['How far does the net reach? 1.96 · 2 = 3.92.','Lower end: 50 − 3.92 = 46.08.','Upper end: 50 + 3.92 = 53.92.','In a paper, you would write: 95% CI [46.1, 53.9].'],
 hood:['What about small samples?','1.96 is only right for large samples. In small ones, you don’t know the SD very well, so the net has to be a bit larger. With 10 people, you would use 2.26 instead. These numbers come from the t distribution.']},
{k:'ask',id:'q1',name:'Read an interval',pic:'pond',h:'A study finds an average of 50, 95% CI [46, 54]. What is correct?',o:[
 ['There is a 95% chance that the true value is between 46 and 54',0,'Almost everyone reads it like this. But the fish doesn’t move: this one net has caught it or it hasn’t. The 95% describe how well such nets work in general.'],
 ['95% of the people are between 46 and 54',0,'The interval is about the average, not about single people. People usually differ much more.'],
 ['Intervals made this way catch the true value in 95 of 100 studies',1,'The 95% belong to the method. You can’t know if this one net is among the lucky ones.']],
 v:{pic:'pond',h:'100 teams run the same study, and each one reports a 95% CI. About how many intervals miss the true value?',o:[
 ['None',0,'Then they would be 100% intervals, and those would have to be endless.'],
 ['5',1,'95 of 100 catch it, so about 5 miss it. None of the teams can tell if it is theirs.'],
 ['95',0,'95 is about how many catch it.']]}},
{k:'ask',id:'q2',name:'Compare the width',pic:'pond',h:'Three studies ask the same question. Which one has the narrowest interval?',o:[
 ['The one with 400 people',1,'More people make the standard error smaller, so the net can be smaller, too.'],
 ['The one with 100 people',0,'Another study has more people, so its standard error is smaller.'],
 ['The one with 25 people',0,'Few people mean a large standard error, so this interval is the widest.']],
 v:{pic:'pond',h:'What makes an interval wider?',o:[
 ['More people in the study',0,'More people make the standard error smaller, so the interval gets narrower.'],
 ['People who are more alike',0,'Then the SD is smaller, and so is the interval.'],
 ['Asking for 99% instead of 95%',1,'To catch the fish more often, you need a larger net.']]}},
{k:'ask',id:'q3',name:'Look for the zero',pic:'people',h:'Two groups differ by 3 points, 95% CI [−1, 7]. What does that mean?',o:[
 ['There is no difference between the groups',0,'0 is inside the interval, but so is 7. The study can’t rule out either of them.'],
 ['No difference fits the data, and so does a clear one',1,'Everything between −1 and 7 fits quite well. You need more people to say more.'],
 ['The difference is exactly 3',0,'3 is your best guess, but the interval shows that it could be off by several points.']],
 v:{pic:'people',h:'Two groups differ by 5 points, 95% CI [2, 8]. What does that mean?',o:[
 ['Everyone in the better group has at least 2 points more',0,'The interval is about the averages. Single people can be anywhere.'],
 ['A difference of 0 doesn’t fit the data well',1,'0 lies outside the interval. So the data speak against “no difference”.'],
 ['The difference is large',0,'If 5 points are a lot depends on the scale. The interval only shows which values fit.']]}},
{k:'ask',id:'q4',name:'Make your own interval',pic:'pond',h:'The average is 20 and the SE is 1. What is the 95% CI, roughly?',o:[
 ['18 to 22',1,'1.96 is almost 2. So go about 2 standard errors to each side.'],
 ['19 to 21',0,'That is only 1 standard error to each side. For 95%, you need about 2.'],
 ['10 to 30',0,'That is 10 standard errors to each side. You only need about 2.']],
 v:{pic:'pond',h:'The average is 100 and the SE is 5. What is the 95% CI, roughly?',o:[
 ['95 to 105',0,'That is only 1 standard error to each side. For 95%, you need about 2.'],
 ['0 to 200',0,'That is 20 standard errors to each side. You only need about 2.'],
 ['90 to 110',1,'2 · 5 = 10 to each side.']]}}
],end:{h:'You can read an interval',t:'<p>A <strong>confidence interval</strong> is a net for the true value. The usual kind works in 95 of 100 studies. A narrow interval means that you know more, and more people make it narrower.</p>',
 paper:['The groups differed by 3.0 points, 95% CI [−1.0, 7.0].','The best guess is 3 points. Everything from −1 to 7 fits the data, too, so nobody can be sure yet.']}});
})();
// ---------- Tests and p-values ----------
(()=>{
const U=LessonKit.ui,{fr,sy}=U;
const custom={
guess:{ok:(K,s)=>(K.st(s).n||0)>=500,
 html(K,s){const c=K.st(s),b=c.b||Array(11).fill(0),n=c.n||0,x=b[9]+b[10],p=U.plot({x:[-.6,10.6],y:[0,Math.max(5,...b)*1.08],h:200,xt:[0,1,2,3,4,5,6,7,8,9,10],xl:'Right answers in 10 tries'}),w=p.X(1)-p.X(0)-4;
  return`<div class="chips"><button type="button" class="chip" data-g="1">1 guesser</button><button type="button" class="chip" data-g="100">100 guessers</button></div>`
  +p.svg(b.map((v,i)=>v?`<rect x="${p.X(i)-w/2}" y="${Math.min(p.Y(v),p.Y(0)-2)}" width="${w}" height="${Math.max(2,p.Y(0)-p.Y(v))}" fill="${i>8?'#d0562f':'#6f8a3a'}"/>`:'').join('')+`<text x="${p.X(9.5)}" y="${p.Y(0)-(Math.max(b[9],b[10])?p.Y(0)-p.Y(Math.max(b[9],b[10]))+22:24)}" text-anchor="middle">Robin</text><path d="M${p.X(8.5)} ${p.Y(0)}h${p.X(10)-p.X(8)+4}" stroke="#d0562f" stroke-width="4"/>`,`${n} guessers. ${x} of them got 9 or 10 right.`)
  +`<div class="stats"><div>Guessers<b>${n.toLocaleString('en-US')}</b></div><div>9 or more right<b>${x}</b></div>${n?`<div>Share<b>${U.num(x/n,3,false)}</b></div>`:''}</div>`
  +(n>=500?K.fb(1,'It’s rare, but it happens',`${x} of ${n.toLocaleString('en-US')} guessers did as well as Robin, by luck alone. If you count every possible outcome, the share is exactly .011. This is the <strong>p-value</strong>.`):`<p class="tag">${n?'Go on until 500 people have guessed.':'Let the first person guess.'}</p>`)},
 click(K,d,s){if(!d.g)return;const c=K.st(s);c.b??=Array(11).fill(0);for(let i=0;i<+d.g;i++){let k=0;for(let j=0;j<10;j++)k+=Math.random()<.5;c.b[k]++;c.n=(c.n||0)+1}return`[data-g="${d.g}"]`}}
};
LessonKit.add({id:'pvalues',title:'Tests and p-values',custom,scene:LessonKit.scene('sniff'),STEPS:[
{k:'intro',pic:'sniff',h:'Tests and p-values',t:'<p>“I can smell fresh soil,” says your friend Robin. So you cover two pots, and only one holds fresh soil. Robin sniffs and points.</p><p>You play 10 rounds, and Robin is right in 9 of them. Is that a good nose, or just luck?</p>',go:'Find out'},
{k:'guess',pic:'sniff',h:'What would luck alone look like?',t:'<p>Imagine people who can’t smell anything. They only guess, 10 rounds each. How often do they do as well as Robin?</p>'},
{k:'math',long:1,pic:'sniff',h:'What a p-value is',t:'<p>A p-value tells you how surprising your data would be if nothing were going on.</p>',
 f:`${sy('p','p')} = P(${sy('d','data this extreme or more')} | ${sy('H','H<sub>0</sub>')})`,
 y:{p:['p is a probability','It lies between 0 and 1. A small p means: if nothing were going on, data like yours would be rare.'],d:['“This extreme or more”','Not only 9 right answers count, but 10 as well. Both would be at least as impressive as what you saw.'],H:['H<sub>0</sub> is the null hypothesis','It says that nothing is going on. Here: Robin only guesses. The line | means “if this is true”.']},
 et:'9 right answers in 10 rounds',ex:['Each round is right or wrong, so there are 2 · 2 · 2 … = 1,024 possible ways for 10 rounds to go.','Exactly 9 right: 10 of these ways, because the one mistake can happen in any round.','All 10 right: only 1 way.','Together, 11 of 1,024 ways are this good or better.','p = 11 / 1,024 = .011'],
 hood:['One side or two?','You only counted very good noses. Someone who is wrong 9 times would be surprising, too. If you want to count both sides, p = 22 / 1,024 = .021. Decide which one you want before you look at the data.']},
{k:'intro',pic:'court',h:'The null hypothesis stands trial',t:'<p>A test works like a court. The null hypothesis is innocent until the evidence against it is strong enough.</p><p>How strong? You set the limit before the trial. It is called <strong>α</strong> (alpha) and is usually .05. Robin’s p = .011 is smaller, so you <strong>reject</strong> the null hypothesis. The result is called <strong>significant</strong>.</p><p>If p is larger than α, the verdict is “not enough evidence”. That is not the same as “innocent”.</p>',go:'Try some questions'},
{k:'ask',id:'q1',name:'Say what p means',pic:'sniff',h:'Robin’s test gave p = .011. What does that mean?',o:[
 ['There is a 1.1% chance that Robin only guessed',0,'This is the most common mix-up. The p-value starts by imagining that Robin only guesses. So it can’t tell you how likely that is.'],
 ['If Robin only guessed, a result this good would be rare: about 1 in 100',1,'The p-value is about the data, seen from a world where nothing is going on.'],
 ['Robin is right 98.9% of the time',0,'The p-value doesn’t tell you how good Robin’s nose is. In the test, Robin was right in 90% of the rounds.']],
 v:{pic:'people',h:'A new tea seems to help people sleep, p = .04. What does that mean?',o:[
 ['The tea works with a probability of 96%',0,'The p-value can’t tell you how likely it is that the tea works. It starts by imagining that it does nothing.'],
 ['4% of the people sleep better',0,'The p-value says nothing about how many people sleep better.'],
 ['If the tea did nothing, a difference this large or larger would show up in about 4 of 100 studies',1,'It is always about data in a world where nothing is going on.']]}},
{k:'ask',id:'q2',name:'Read a large p-value',pic:'court',h:'A study finds p = .30. What can you say?',o:[
 ['There is no effect',0,'“Not enough evidence” is not “innocent”. The effect may be there, but too small for this study.'],
 ['The study was done badly',0,'A large p-value can come from a very good study.'],
 ['The data don’t clearly speak against “nothing is going on”',1,'That is all. There may still be an effect that this study could not see.']],
 v:{pic:'court',h:'A judge says “not guilty”. What does that tell you?',o:[
 ['There was not enough evidence',1,'It is the same with tests. A large p-value doesn’t prove that nothing is going on.'],
 ['The person is surely innocent',0,'Maybe, but the court only said that the evidence was too weak.'],
 ['The trial was a mistake',0,'A fair trial can end with “not guilty”.']]}},
{k:'ask',id:'q3',name:'Significant or important?',pic:'people',h:'In a study with 100,000 people, an app improves memory by 0.5 of 100 points, p &lt; .001. What does that mean?',o:[
 ['The effect is large',0,'Half a point out of 100 is tiny. A small p-value doesn’t mean a large effect.'],
 ['The effect is probably real, but tiny',1,'With so many people, even tiny effects become significant. Always look at the size as well.'],
 ['Everyone should buy the app',0,'For half a point out of 100? Nobody would notice that in everyday life.']],
 v:{pic:'people',h:'Which number tells you how big an effect is?',o:[
 ['The p-value',0,'The p-value mixes the size of the effect with the number of people. It can’t tell you the size.'],
 ['The number of people',0,'It tells you how large the study is, not how large the effect is.'],
 ['The difference between the averages',1,'This is one kind of effect size. You will meet another one in the next lesson.']]}},
{k:'ask',id:'q4',name:'Compare two p-values',pic:'sniff',h:'Study A finds p = .04, study B finds p = .06. What do you make of it?',o:[
 ['The evidence is almost the same',1,'.05 is a limit that people agreed on, not a cliff. .04 and .06 are very close.'],
 ['The two studies contradict each other',0,'One is just below the limit and one just above. That is a tiny difference.'],
 ['Study B shows that there is no effect',0,'A p-value above .05 never shows that there is no effect.']],
 v:{pic:'sniff',h:'Which p-value fits worst with “nothing is going on”?',o:[
 ['.80',0,'If nothing is going on, data like these are very common.'],
 ['.001',1,'If nothing is going on, data like these turn up in only 1 of 1,000 studies.'],
 ['.20',0,'If nothing is going on, data like these turn up in 1 of 5 studies. That is not rare.']]}}
],end:{h:'You can read a p-value',t:'<p>A <strong>p-value</strong> tells you how surprising your data would be if nothing were going on. A small one speaks against the <strong>null hypothesis</strong>. It doesn’t tell you how likely an effect is, or how large.</p>',
 paper:['Robin chose the right pot more often than expected by chance (9 of 10), one-sided p = .011.','The authors tell you what they saw and how surprising it would be for someone who only guesses. “One-sided” means that they only counted very good noses.']}});
})();
// ---------- Errors, power and effect size ----------
(()=>{
const U=LessonKit.ui,{fr,sy}=U,phi=z=>{const t=1/(1+.2316419*Math.abs(z)),q=.39894228*Math.exp(-z*z/2)*t*(.31938153+t*(-.356563782+t*(1.781477937+t*(-1.821255978+t*1.330274429))));return z>0?1-q:q};
const custom={
alarm:{ok:(K,s)=>(K.st(s).g||0)>1,
 pic(c){const p=U.plot({x:[-3.4,7.4],y:[0,.45],h:200}),f=(z,m)=>.399*Math.exp(-((z-m)**2)/2),area=(a,b,m,k,o)=>{if(b<=a)return'';let d=`M${p.X(a)} ${p.Y(0)}`;for(let z=a;z<b;z+=.1)d+=`L${p.X(z).toFixed(1)} ${p.Y(f(z,m)).toFixed(1)}`;return`<path d="${d}L${p.X(b)} ${p.Y(f(b,m)).toFixed(1)}V${p.Y(0)}Z" fill="${k}" fill-opacity="${o}"/>`},line=(m,k)=>{let d='';for(let z=Math.max(-3.4,m-3.4);z<=Math.min(7.4,m+3.4);z+=.1)d+=`${d?'L':'M'}${p.X(z).toFixed(1)} ${p.Y(f(z,m)).toFixed(1)}`;return`<path d="${d}" fill="none" stroke="${k}" stroke-width="3"/>`};
  const a=100*(1-phi(c.c)),b=100*phi(c.c-c.d);
  return p.svg(area(c.c,3.4,0,'#d0562f',.85)+area(Math.max(-3.4,c.d-3.4),c.c,c.d,'#4d7f9e',.7)+line(0,'#7f3519')+line(c.d,'#2f5a75')+`<path d="M${p.X(c.c)} 8V${p.Y(0)}" stroke="#2a1813" stroke-width="3"/><text x="${p.X(-1.2)}" y="24" text-anchor="middle">Mild nights</text><text x="${p.X(Math.max(3.6,c.d+1.3))}" y="24" text-anchor="middle">Frosty nights</text>`,`Two hills. The alarm rings to the right of the line. ${a.toFixed(0)} of 100 mild nights are false alarms, ${b.toFixed(0)} of 100 frosty nights are missed.`)
  +`<div class="stats" style="margin-top:10px"><div>False alarms<b>${a<10?U.num(a,1):Math.round(a)}%</b></div><div>Missed frost<b style="color:#2f5a75">${b<10?U.num(b,1):Math.round(b)}%</b></div></div>`},
 html(K,s){const c=K.st(s),g=c.g||0;c.c??=.4;c.d??=2;return`<div id="al">${this.pic(c)}</div><label class="sl" for="lim"><span>The alarm rings from here on</span><input type="range" id="lim" min="-1" max="4" step="0.1" value="${c.c}"></label>`+(g?`<label class="sl" for="dis"><span>How cold the frosty nights are</span><input type="range" id="dis" min="1" max="4" step="0.1" value="${c.d}"></label>`:'')
  +(g===0?'<p class="tag">Move the line until about 5% of the mild nights are false alarms.</p>':g===1?K.fb(1,'Only about 5% false alarms','But now the alarm misses more than a third of the frosty nights. You can’t have both, unless the two hills move apart.')+'<p class="tag">Make the frosty nights colder, until fewer than 20% are missed.</p>':K.fb(1,'Few false alarms, few misses','A stronger effect is easier to notice. More measurements help in the same way, because they make both hills narrower.'))},
 mount(K,root,s){const c=K.st(s),go=e=>{const b=e.target;c[b.id==='lim'?'c':'d']=+b.value;root.querySelector('#al').innerHTML=this.pic(c)},end=e=>{const g=c.g||0,a=1-phi(c.c),m=phi(c.c-c.d);if(g===0&&a>.04&&a<.06||g===1&&a<.065&&m<.2){c.g=g+1;K.redraw(c.g>1?'[data-a=next]':'#dis')}};
  for(const q of['#lim','#dis']){const b=root.querySelector(q);b?.addEventListener('input',go);b?.addEventListener('change',end)}}}
};
LessonKit.add({id:'errors',title:'Errors, power and effect size',custom,scene:LessonKit.scene('frost'),STEPS:[
{k:'intro',pic:'frost',h:'Two ways to be wrong',t:'<p>A frost alarm hangs in your greenhouse. If it is too sensitive, it rings on mild nights and you jump out of bed for nothing.</p><p>If it is too relaxed, it stays silent on frosty nights and your plants freeze. Every statistical test has the same problem.</p>',go:'Set the alarm'},
{k:'alarm',pic:'frost',h:'Set the frost alarm',t:'<p>The left hill shows what the thermometer says on mild nights, the right one on frosty nights. The two overlap.</p>'},
{k:'intro',pic:'frost',h:'The mistakes have names',t:`<div class="book"><table class="kv"><thead><tr><th><span></span></th><th><span>Nothing is going on</span></th><th><span>Something is going on</span></th></tr></thead><tbody><tr><th><span>Test says yes</span></th><td><span>False alarm (type I error)</span></td><td><span>Found it!</span></td></tr><tr><th><span>Test says no</span></th><td><span>Correct</span></td><td><span>Miss (type II error)</span></td></tr></tbody></table></div><p>You choose how many false alarms you accept. That is <strong>α</strong>, usually 5%.</p><p><strong>Power</strong> is the chance to find an effect that is really there. Many researchers aim for 80%.</p>`,go:'Got it'},
{k:'math',pic:'frost',h:'How big is an effect?',t:'<p>Is a difference of 2 leaves a lot? That depends on how different plants are anyway. So you compare the difference with the spread.</p>',
 f:`${sy('d','d')} = ${fr(`${sy('a','x̄<sub>1</sub>')} − ${sy('b','x̄<sub>2</sub>')}`,sy('s','SD'))}`,
 y:{d:['d is the effect size','Its full name is Cohen’s d. It tells you how many SDs lie between the two averages.'],a:['x̄<sub>1</sub> is the average of the first group','For example, the plants that got plant food.'],b:['x̄<sub>2</sub> is the average of the second group','For example, the plants that got none.'],s:['SD is the standard deviation inside the groups','It tells you how different plants are, even if they are treated the same.']},
 et:'With plant food 12 leaves, without 10, SD 4',ex:['The difference: 12 − 10 = 2 leaves.','Compared with the spread: 2 / 4 = 0.5.','So d = 0.5. The averages are half an SD apart.','To find an effect of this size with a power of 80%, you need about 64 plants in each group.','For a small effect of d = 0.2, you need about 394 in each group.'],
 hood:['Is 0.5 a lot?','People often call 0.2 small, 0.5 medium and 0.8 large. These are only rough words. A small effect can matter a lot if it is about survival, and a large one can be useless.']},
{k:'ask',id:'q1',name:'Name the mistake',pic:'frost',h:'A new plant food does nothing. By bad luck, your test says that it works. Which mistake is this?',o:[
 ['A miss (type II error)',0,'For a miss, there has to be a real effect. Here, the plant food does nothing.'],
 ['A false alarm (type I error)',1,'The alarm rang, but there was no frost.'],
 ['Not a mistake, because p was below .05',0,'If nothing is going on, 5 of 100 tests still end up below .05. This was one of them.']],
 v:{pic:'people',h:'A therapy really helps. Your small study doesn’t find anything. Which mistake is this?',o:[
 ['A miss (type II error)',1,'There was frost, but the alarm stayed silent. This happens a lot in small studies.'],
 ['A false alarm (type I error)',0,'For a false alarm, the test has to say “yes”. Here, it said “no”.'],
 ['Not a mistake, because the study was small',0,'The study missed something real, so it is a mistake, even if nobody is to blame.']]}},
{k:'ask',id:'q2',name:'Raise the power',pic:'frost',h:'What makes it less likely that you miss a real effect?',o:[
 ['A stricter limit, such as α = .01',0,'This gives you fewer false alarms, but more misses.'],
 ['A smaller effect',0,'Small effects are harder to see, so you would miss them more often.'],
 ['More plants in each group',1,'More plants make both hills narrower, so they overlap less.']],
 v:{pic:'people',h:'A study has a power of 80%. What does that mean?',o:[
 ['80% of its significant results are true',0,'That is a different question. Its answer also depends on how many of the tested ideas are true.'],
 ['If the effect is there, about 80 of 100 such studies would find it',1,'And about 20 of 100 would miss it, just by bad luck.'],
 ['The effect is 80% large',0,'Power is about the chance to find an effect, not about its size.']]}},
{k:'ask',id:'q3',name:'Work out an effect size',pic:'frost',h:'Two groups have averages of 30 and 24. The SD inside the groups is 12. How large is d?',o:[
 ['0.5',1,'(30 − 24) / 12 = 6 / 12 = 0.5.'],
 ['6',0,'That is the difference. Now divide it by the SD.'],
 ['2',0,'You divided the SD by the difference. It is the other way round: 6 / 12.']],
 v:{pic:'frost',h:'Two groups have averages of 8 and 5. The SD inside the groups is 3. How large is d?',o:[
 ['3',0,'That is the difference. Now divide it by the SD.'],
 ['1',1,'(8 − 5) / 3 = 1. The averages are one whole SD apart.'],
 ['0.6',0,'You divided 5 by 8. Take the difference, 8 − 5, and divide it by the SD.']]}},
{k:'ask',id:'q4',name:'Don’t peek',pic:'frost',h:'You test after every 10 people and stop as soon as p &lt; .05. What happens?',o:[
 ['Nothing special, each test has its 5%',0,'Each single test does. But you give luck many chances, and you stop at the first lucky one.'],
 ['You get fewer false alarms',0,'It is the opposite. The more often you look, the more chances luck has.'],
 ['You get more false alarms than 5%',1,'Every look is another chance for luck. Decide how many people you need before you start.']],
 v:{pic:'shelf',h:'You test 20 plant foods. None of them does anything, and α is .05. How many will seem to work, on average?',o:[
 ['1',1,'20 · .05 = 1. So if one of 20 tests is significant, be careful.'],
 ['0',0,'Even if nothing works, each test has a 5% chance of a false alarm.'],
 ['5',0,'5% is the chance for each test. With 20 tests, you expect 20 · .05.']]}}
],end:{h:'You know both mistakes',t:'<p>A <strong>false alarm</strong> sees an effect that isn’t there. A <strong>miss</strong> overlooks a real one. More people and larger effects give you more <strong>power</strong>. The <strong>effect size</strong> d tells you how large a difference is, compared with the spread.</p>',
 paper:['The groups differed, t(126) = 2.83, p = .005, d = 0.50.','First comes the test, then the p-value and the effect size. The averages are half an SD apart. You will learn what t is in a later level.']}});
})();
