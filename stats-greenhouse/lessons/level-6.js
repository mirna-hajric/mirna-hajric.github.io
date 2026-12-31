// Level 6: Multilevel SEM
(()=>{
const U=LessonKit.ui,{fr,sy,mat,eq,one,num,lim,chips,chip,stats,slide,tbl,chart,line,net,live,word}=U;
const BLUE='#4d7f9e',GOLD='#f0b45a',RED='#d0562f',GREEN='#6f8a3a',BROWN='#8f5c37',INK='#1d1210',p2=v=>num(v,2,false),sum=a=>a.reduce((s,v)=>s+v,0);
// repeatable luck, so that everyone sees the same people
const rnd=n=>{const x=Math.sin(n*127.1+311.7)*43758.5453;return x-Math.floor(x)},bell=n=>Math.sqrt(-2*Math.log(1-rnd(n)))*Math.cos(6.28318*rnd(n+.5));
// moves pairs of numbers around until they have exactly this variance (the same for both) and covariance
const exact=(v,s,c)=>{const n=v.length,m=[0,1].map(k=>sum(v.map(q=>q[k]))/n),z=v.map(q=>[q[0]-m[0],q[1]-m[1]]),a=Math.sqrt(sum(z.map(q=>q[0]**2))/n),y=z.map(q=>[q[0]/a,q[1]]),b=sum(y.map(q=>q[0]*q[1]))/n,w=y.map(q=>[q[0],q[1]-b*q[0]]),e=Math.sqrt(sum(w.map(q=>q[1]**2))/n);return w.map(q=>[q[0]*Math.sqrt(s),q[0]*c/Math.sqrt(s)+q[1]/e*Math.sqrt(s-c*c/s)])};

// ---------- Splitting the covariance matrix ----------
const ROOMS=8,PUPILS=9,MU=exact(Array.from({length:ROOMS},(_,j)=>[bell(j+34505),bell(j+41551)]),2,1.5),OWN=(()=>{const v=[];for(let j=0;j<ROOMS;j++){const q=Array.from({length:PUPILS},(_,i)=>[bell(j*50+i+162404),bell(j*50+i+252004)]),m=[0,1].map(k=>sum(q.map(r=>r[k]))/PUPILS);q.forEach(r=>v.push([r[0]-m[0],r[1]-m[1]]))}return exact(v,8,-2)})();
const HUE=[BLUE,GREEN,GOLD,RED,BROWN,'#8fc0d8','#9db35a','#7a5a86'],apart=t=>OWN.map((q,i)=>{const m=MU[i/PUPILS|0],a=1-Math.max(0,t),b=1-Math.max(0,-t);return[m[0]*a+q[0]*b,m[1]*a+q[1]*b]});
const cor=v=>{const s=k=>sum(v.map(q=>q[k]*q[k]));return sum(v.map(q=>q[0]*q[1]))/Math.sqrt(s(0)*s(1))};
const cloudPic=t=>{const w=t<0?8+4.6*t:8,p=chart({x:[-w,w],y:[-w,w],h:250,xl:'Homework time',yl:'Grades'}),v=apart(t);return p.svg(line(p,0,cor(v),'#6e4a34','7 5')+v.map(([x,y],i)=>`<circle cx="${p.X(lim(x,-w*.97,w*.97))}" cy="${p.Y(lim(y,-w*.97,w*.97))}" r="${t<-.95?7:4.5}" fill="${HUE[i/PUPILS|0]}" stroke="${INK}" stroke-width="1.5"/>`).join(''),`72 students in 8 classes. The correlation is ${p2(cor(v))}.`)};
const cloudStats=t=>stats([t<-.95?'Between classes':t>.95?'Within classes':t?'On the way':'Everyone together',`r = ${p2(cor(apart(t)))}`]),SPLIT=[{q:'Slide all the way to the left. Then only the class averages are left.',ok:t=>t===-1,t:'Between classes: r = .75',y:'Classes with more homework have better grades. Maybe their teachers expect more.'},{q:'Now slide all the way to the right. Then only the distances from the own class are left.',ok:t=>t===1,t:'Within classes: r = −.25',y:'Students who spend more time on their homework than their classmates have lower grades. Maybe they need longer because it’s hard for them.'}];
LessonKit.add({id:'splitcov',title:'Splitting the covariance matrix',scene:LessonKit.scene('clouds'),custom:{
 splitcloud:{ok:(K,s)=>(K.st(s).n||0)>=SPLIT.length,
  html(K,s){const c=K.st(s),n=c.n||0;c.t??=0;return(n<SPLIT.length?`<p class="tag">${SPLIT[n].q}</p>`:'')+`<div id="mv">${cloudPic(c.t)}</div><div id="st">${cloudStats(c.t)}</div>`+(n<SPLIT.length?slide('sp','Classes ← all → students',-1,1,.1,c.t,''):'')+(n?K.fb(1,SPLIT[n-1].t,SPLIT[n-1].y):'<p class="note">Each color is a class. The dashed line shows the direction of the cloud.</p>')},
  mount(K,root,s){const c=K.st(s);live(K,root,c,[['sp','t']],()=>{root.querySelector('#mv').innerHTML=cloudPic(c.t);root.querySelector('#st').innerHTML=cloudStats(c.t)},()=>{const n=c.n||0;if(SPLIT[n]?.ok(c.t)){c.n=n+1;K.redraw(c.n<SPLIT.length?'#sp':'[data-a=next]')}},()=>'')}}},STEPS:[
{k:'intro',pic:'clouds',h:'Splitting the covariance matrix',t:'<p>Do students who spend more time on homework get better grades? You ask 72 students in 8 classes, and you find nothing: r = −.05.</p><p>In Level 5, you split one predictor into two parts. A multilevel SEM does this with <strong>everything</strong>: every variable, and the whole covariance matrix. Then you get two clouds. In one of them, the dots rise, and in the other one, they fall.</p>',go:'Pull the cloud apart'},
{k:'splitcloud',pic:'clouds',h:'Two clouds in one',t:'<p>All students together look like one round cloud. But there are two clouds inside.</p>'},
{k:'fill',pic:'clouds',h:'Two tables add up to one',t:'<p>Each cloud has its own covariance matrix. Add them up, and you get the matrix of everyone together.</p>',
 show:(v,n)=>eq(mat([[2,'1.5'],['1.5',2]],{on:(i,j)=>n===0&&!i&&!j||n===1&&!i&&j||n===2?'on':''}),'+',mat([[8,'−2'],['−2',8]],{on:(i,j)=>n===0&&!i&&!j||n===1&&!i&&j||n===3?'on':''}),'=',mat([[v[0]??'?',v[1]??'?'],[v[1]??'?',v[0]??'?']],{on:(i,j)=>n===0&&!i&&!j||n===1&&!i&&j?'on':''}))+'<p class="note">Between + within = total. Homework comes first, then grades.</p>',
 tasks:[{q:'Variance of homework: 2 + 8',o:['16','10','6'],a:'10',yes:'2 parts lie between classes and 8 within them. So the ICC is 2 / 10 = .20.',no:'You add matrices seat by seat: 2 + 8.'},{q:'Covariance: 1.5 + (−2)',o:['−0.5','3.5','0.5'],a:'−0.5',yes:'The two almost cancel each other out. That’s why you see nothing in total.',no:'1.5 − 2 is a bit below 0.'},{q:'What is the correlation between classes? 1.5 / 2',o:['.75','1.5','.50'],a:'.75',yes:'Both variances are 2, so you divide by √(2 · 2) = 2.',no:'Divide the covariance by the root of both variances: 1.5 / 2.'},{q:'And within classes? −2 / 8',o:['−.50','.25','−.25'],a:'−.25',yes:'A strong plus between classes and a weak minus within them.',no:'Divide −2 by 8.'}]},
{k:'math',pic:'clouds',h:'What the model does',t:'<p>It splits each answer into two hidden parts. Then it builds one covariance matrix for each part.</p>',
 f:`y<sub>ij</sub> = ${sy('m','μ<sub>j</sub>')} + ${sy('e','η<sub>ij</sub>')}<br>${sy('t','Σ<sub>total</sub>')} = ${sy('b','Σ<sub>B</sub>')} + ${sy('w','Σ<sub>W</sub>')}`,
 y:{m:['μ<sub>j</sub> is the true average of class j','You say “mu”. It’s the same for all students of the class.'],e:['η<sub>ij</sub> is the distance from it','You say “eta”. How much student i differs from their own class.'],t:['Σ<sub>total</sub> is what you see','The covariance matrix of all students, as if there were no classes.'],b:['Σ<sub>B</sub> is the between matrix','How the true class averages go together.'],w:['Σ<sub>W</sub> is the within matrix','How the distances from the own class go together.']},
 et:'Can’t you just correlate the class averages?',ex:['It sounds simple. But an average of 10 students is still a bit lucky or unlucky.','So the averages you see contain Σ<sub>B</sub> plus a tenth of Σ<sub>W</sub>.',`${mat([[2,'1.5'],['1.5',2]])} + ${mat([['0.8','−0.2'],['−0.2','0.8']])} = ${mat([['2.8','1.3'],['1.3','2.8']])}`,'Their correlation is 1.3 / 2.8 = .46. But the true one is .75!','The model knows how much noise there is in an average, and takes it out. So the class averages are hidden, just like the factors in Level 4.'],
 hood:['Why is this better than two separate analyses?','Each of the two matrices gets its own model, with its own arrows and its own fit. But both are estimated at once, from the same students. For p variables, you know p(p + 1) / 2 numbers on each level. So with 3 variables, you know 6 within and 6 between. The averages belong to the between part, because the distances from the own class are always 0 on average.']},
{k:'ask',id:'q1',name:'Take a matrix apart',pic:'clouds',h:'The total covariance of two variables is 5. Within classes, it is 3. What is it between classes?',o:[
 ['8',0,'You added them. The total already contains both parts.'],
 ['2',1,'5 = between + 3, so between is 2.'],
 ['15',0,'You multiplied. The two parts add up.']],
 v:{pic:'clouds',h:'Between classes, two variables have a covariance of 1. Both variances are 4. How strong is their correlation between classes?',o:[
 ['.25',1,'1 / √(4 · 4) = 1 / 4 = .25.'],
 ['4',0,'You divided 4 by 1. A correlation can’t be larger than 1.'],
 ['1',0,'That’s the covariance. Divide it by the root of both variances.']]}},
{k:'ask',id:'q2',name:'Don’t trust a zero',pic:'clouds',h:'In total, two variables don’t correlate at all. What does that tell you about the levels?',o:[
 ['They don’t correlate within or between',0,'A plus on one level and a minus on the other can cancel each other out.'],
 ['There must be a mistake in the data',0,'It’s quite possible, as you saw with the homework.'],
 ['Nothing yet, you have to look at both levels',1,'The total is a mix. Only the two parts tell you what is going on.']],
 v:{pic:'clouds',h:'The total correlation is .30. Can the correlation within classes be larger than that?',o:[
 ['No, a part can’t be larger than the whole',0,'Correlations aren’t parts of a cake. A negative one between classes could pull the total down.'],
 ['Yes, for example if it is lower between classes',1,'Then the total lies somewhere between the two.'],
 ['Only if the classes are very small',0,'The size of the classes isn’t the point. The two levels can simply differ.']]}},
{k:'ask',id:'q3',name:'Pick the right level',pic:'classroom',h:'“Would Mia get better grades if she did more homework than now?” Which number is closest to this question?',o:[
 ['The correlation within classes',1,'It compares students who share the same class and the same teacher. It’s still no proof: Mia may need more time because the subject is hard for her.'],
 ['The correlation between classes',0,'It compares whole classes. Mia can’t change her class average by herself.'],
 ['The total correlation',0,'It mixes both levels, so it answers neither question.']],
 v:{pic:'classroom',h:'“Do schools with stricter teachers have better grades?” Which number fits?',o:[
 ['The one within schools',0,'All students of a school share its teachers. So the question is about schools.'],
 ['The total one',0,'It mixes differences between schools with differences between students.'],
 ['The one between schools',1,'The question compares schools, so you need the between part.']]}},
{k:'ask',id:'q4',name:'See the noise in averages',pic:'clouds',h:'You correlate the averages of classes with only 5 students each. Why is the result off?',o:[
 ['Averages always make correlations stronger',0,'They can also make them weaker. It depends on what is mixed in.'],
 ['Each average still contains luck and a bit of the within part',1,'With few students, a lot of it. A multilevel SEM takes this part out.'],
 ['You need at least 5 variables',0,'The number of variables isn’t the problem here.']],
 v:{pic:'clouds',h:'What happens to this problem if the classes get very large?',o:[
 ['It gets worse',0,'With more students, luck evens out.'],
 ['It gets smaller',1,'With 100 students in each class, you would see .71 in our example. The truth is .75.'],
 ['It stays the same',0,'The luck in an average gets smaller with every student.']]}}
],end:{h:'You can split a matrix',t:'<p>A multilevel SEM splits every variable into a <strong>between</strong> and a <strong>within</strong> part. The two covariance matrices add up to the total one, but they can tell opposite stories. The true class averages are treated as hidden, so the luck in them is taken out.</p>',
 paper:['Homework time and grades were positively related between classes (r = .75), but negatively within classes (r = −.25).','Two correlations for the same two variables. If a paper with classes or groups shows only one, ask yourself which level it is about.']}});

// ---------- Multilevel path models ----------
const lvl=(t,a,b,c)=>`<p class="tag">${t}</p>${net({h:58,n:{s:['Support',50,29],m:['Motivation',178,29],g:['Grades',304,29]},a:[['s','m',{t:a,c}],['m','g',{t:b,c}]]})}`;
const joy=(own,c)=>3+.5*own-.4*c,pondPic=c=>{const p=chart({x:[0,12],y:[0,8],h:236,xt:[2,4,6,8,10],yt:[2,4,6],xl:'Ability',yl:'Confidence'}),l=Math.max(0,c-3.5),r=Math.min(12,c+3.5);return p.svg(line(p,3,.1,'#6e4a34','6 5')+[2,6,10].map(k=>`<path d="M${p.X(Math.max(0,k-3))} ${p.Y(joy(Math.max(0,k-3),k))}L${p.X(Math.min(12,k+3))} ${p.Y(joy(Math.min(12,k+3),k))}" stroke="#d3b88e" stroke-width="3"/>`).join('')+`<path d="M${p.X(Math.min(l,6))} ${p.Y(joy(Math.min(l,6),c))}L${p.X(Math.max(r,6))} ${p.Y(joy(Math.max(r,6),c))}" stroke="${BLUE}" stroke-width="4"/><rect x="${p.X(c)-7}" y="${p.Y(joy(c,c))-7}" width="14" height="14" fill="${BLUE}" stroke="${INK}" stroke-width="2.5"/><g transform="translate(${p.X(6)} ${p.Y(joy(6,c))}) scale(1.3)">${U.dot(0,0,GOLD)}</g>`,`Mia has an ability of 6. In a class with an average of ${c}, her confidence is ${one(joy(6,c))}.`)};
const pondStats=c=>stats(['Mia’s ability','6'],['Her class',c],['Her confidence',one(joy(6,c))]),PONDS=[{q:'Put Mia into the strongest class: set the class average to 10.',ok:c=>c===10,t:'A small fish in a big pond',y:'Mia is as good as before. But everyone around her is better, so she feels less sure of herself.'},{q:'Now put her into the weakest class: 2.',ok:c=>c===2,t:'A big fish in a small pond',y:'The same Mia, and her confidence is much higher. What her class does to her, on top of her own ability, is called the <strong>contextual effect</strong>.'}];
LessonKit.add({id:'mlpath',title:'Multilevel path models',scene:LessonKit.scene('bigpond'),custom:{
 bigfish:{ok:(K,s)=>(K.st(s).n||0)>=PONDS.length,
  html(K,s){const c=K.st(s),n=c.n||0;c.v??=6;return(n<PONDS.length?`<p class="tag">${PONDS[n].q}</p>`:'')+`<div id="mv">${pondPic(c.v)}</div><div id="st">${pondStats(c.v)}</div>`+(n<PONDS.length?slide('bf','Average ability of her class',2,10,1,c.v,c.v):'')+(n?K.fb(1,PONDS[n-1].t,PONDS[n-1].y):'<p class="note">Yellow: Mia. Blue: her class, with the square as its average. Dashed: all class averages.</p>')},
  mount(K,root,s){const c=K.st(s),set=()=>{K.S.c.pond=c.v;K.paint()};set();live(K,root,c,[['bf','v']],()=>{root.querySelector('#mv').innerHTML=pondPic(c.v);root.querySelector('#st').innerHTML=pondStats(c.v);set()},()=>{const n=c.n||0;if(PONDS[n]?.ok(c.v)){c.n=n+1;K.redraw(c.n<PONDS.length?'#bf':'[data-a=next]')}},v=>v)}}},STEPS:[
{k:'intro',pic:'classroom',h:'Multilevel path models',t:'<p>Support from the teacher motivates students, and motivated students get better grades. That’s a path model with a mediator, as in Level 4.</p><p>But now you have two covariance matrices. So you draw <strong>two</strong> path models: one for students within a class, and one for whole classes.</p>',go:'Draw both'},
{k:'fill',pic:'classroom',h:'The same chain, twice',t:`${lvl('Within classes','.3','.2',GREEN)}${lvl('Between classes','.5','.6','#a84a28')}`,
 show:(v,n)=>tbl(['','Indirect effect'],[['Within','.3 · .2 = '+(v[0]??'?')],['Between','.5 · .6 = '+(v[1]??'?')]],n<2?[n,1]:null),
 tasks:[{q:'How large is the indirect effect within classes?',o:['.50','.06','.60'],a:'.06',yes:'A student who feels more supported than their classmates is a bit more motivated, and gets slightly better grades.',no:'Along a route, you multiply: .3 · .2.'},{q:'And between classes?',o:['.30','1.1','.11'],a:'.30',yes:'Classes with more support are more motivated as a whole, and that goes with clearly better grades.',no:'Multiply again: .5 · .6.'},{q:'You ignore the classes and fit one single path model. What do you get?',o:['The within effect','A mix of both','The between effect'],a:'A mix of both',yes:'And you couldn’t tell that the chain works mostly between classes.',no:'The total matrix contains both levels. So what does one single model describe?'}]},
{k:'sort',pic:'classroom',h:'Where can the chain live?',t:'<p>Look at the <strong>first</strong> variable of each chain. If it is the same for the whole cluster, it can’t explain anything inside it.</p>',bins:['Only between','On both levels'],hint:['The first variable is the same for everyone in the cluster.','The first variable differs inside the clusters, too.'],
 cards:[['A new teaching method for whole classes → motivation → grades',0,'All students of a class get the same method. So the method can only explain why classes differ.'],['How well each student slept → attention → grades',1,'Sleep differs from student to student, and perhaps from class to class as well.'],['A garden at the school → mood of the students → grades (students in schools)',0,'A school either has a garden or not. It’s the same for all of its students.'],['Stress of each day → sleep → mood of the next day (days in persons)',1,'Stress changes from day to day, and some people are more stressed than others.']],
 after:word('Papers have a short code for this','They write down the level of each variable. <strong>2-1-1</strong> means: the first one belongs to the cluster (Level 2), the other two to the single case. The new teaching method is a 2-1-1 design, and the sleep example is 1-1-1. In a 2-1-1 design, the indirect effect only exists between clusters.')},
{k:'math',pic:'bigpond',h:'One more effect: the context',t:'<p>If you have both slopes, you can ask: what does the class do to you, on top of what you bring yourself?</p>',
 f:`${sy('c','β<sub>C</sub>')} = ${sy('b','β<sub>B</sub>')} − ${sy('w','β<sub>W</sub>')}`,
 y:{c:['β<sub>C</sub> is the contextual effect','Compare two students with the <strong>same</strong> ability. One is in a stronger class. How much does that change?'],b:['β<sub>B</sub> is the between slope','How much the averages of two classes differ if one class is stronger by 1.'],w:['β<sub>W</sub> is the within slope','How much two students of the same class differ if one is better by 1.']},
 et:'Ability and confidence',ex:['Within a class: better students are more confident, β<sub>W</sub> = 0.5','Between classes: stronger classes are only a bit more confident, β<sub>B</sub> = 0.1','The context: 0.1 − 0.5 = −0.4','So if you are in a class that is stronger by 1, and you are just as good as before, you lose 0.4 points of confidence.','This is known as the big-fish-little-pond effect. You’ll try it on the next page.'],
 hood:['How does the model test this?','There are two ways. You can fit the model twice: once with the same slope on both levels, and once with two different ones. If the fit gets clearly worse with the same slope, there is a contextual effect. Or you let the program work out β<sub>B</sub> − β<sub>W</sub> as a new number, with its own standard error. That’s the same trick as with a · b.']},
{k:'bigfish',pic:'bigpond',h:'Mia changes her class',t:'<p>Mia has an ability of 6, and it doesn’t change. How sure does she feel in different classes?</p>'},
{k:'ask',id:'q1',name:'Work on two levels',pic:'classroom',h:'Within classes, the arrows are .4 and .5. Between classes, they are .2 and .5. Where is the indirect effect larger?',o:[
 ['Between classes',0,'There, it is only .2 · .5 = .10.'],
 ['Within classes',1,'.4 · .5 = .20 within, and .2 · .5 = .10 between.'],
 ['It’s the same',0,'The first arrow differs. Multiply on each level.']],
 v:{pic:'classroom',h:'Within and between, you fit the same model with 3 variables and 5 numbers each. How many df does the whole model have?',o:[
 ['2',1,'You know 6 numbers on each level and ask for 5. That’s 1 left over on each level, so 2 in total.'],
 ['1',0,'That’s only one of the two levels.'],
 ['12',0,'That’s how many numbers you know: 6 on each level. How many are left over?']]}},
{k:'ask',id:'q2',name:'Know where it lives',pic:'classroom',h:'Whole classes get a new training. Could the training explain why Mia is more motivated than her classmate Tom?',o:[
 ['Yes, the training motivates students',0,'It may, but Mia and Tom are in the same class. Both had the same training.'],
 ['Yes, if the effect is strong enough',0,'Even a strong effect is the same for both of them.'],
 ['No, both got the same training',1,'It can only explain why their class differs from other classes. So its indirect effect lives between classes.']],
 v:{pic:'classroom',h:'A paper calls its design “2-1-1”. What does that mean?',o:[
 ['There are 2 classes and 11 students',0,'The numbers stand for levels, not for people.'],
 ['The first variable belongs to the cluster, the mediator and the outcome to the single case',1,'For example, a training for whole classes, the motivation of each student, and the grade of each student.'],
 ['The model was fitted twice',0,'The numbers tell you which level each of the three variables belongs to.']]}},
{k:'ask',id:'q3',name:'Read a contextual effect',pic:'bigpond',h:'For reading at home and test scores, β<sub>W</sub> = 0.2 and β<sub>B</sub> = 0.5. What is the contextual effect?',o:[
 ['0.3',1,'0.5 − 0.2 = 0.3. A student gains from classmates who read a lot, even if they read no more themselves.'],
 ['0.7',0,'You added them. The context is what is left if you take the own part away.'],
 ['−0.3',0,'It’s the other way round: between minus within.']],
 v:{pic:'bigpond',h:'The contextual effect is 0. What does that mean?',o:[
 ['The predictor has no effect at all',0,'It can have a strong effect. It’s just the same within and between.'],
 ['The class adds nothing on top of the student’s own value',1,'Then both slopes are the same, and one slope is enough.'],
 ['The classes are all the same',0,'They can differ. But their differences only come from the students who are in them.']]}},
{k:'ask',id:'q4',name:'Choose how much you need',pic:'classroom',h:'Your question is only about single students. The classes are just how you found them. What is the simplest honest way?',o:[
 ['One path model, with standard errors that are corrected for the classes',1,'These are called cluster-robust standard errors. They keep you from being too sure. But the arrows remain a mix of both levels.'],
 ['One path model, and ignore the classes',0,'Then your standard errors are too small, as you saw in Level 5.'],
 ['No model at all',0,'There is a simple way. You only have to correct how sure you are.']],
 v:{pic:'classroom',h:'When do you need the two-level path model?',o:[
 ['Always, as soon as there are classes',0,'If the classes don’t interest you, corrected standard errors can be enough.'],
 ['Only if you have more than 1,000 students',0,'The number of students doesn’t decide this. Your question does.'],
 ['If you want to know what happens within and between classes',1,'Only then do you get separate arrows for each level.']]}}
],end:{h:'You can draw two models',t:'<p>A multilevel path model has one drawing for each level. An effect can be strong on one level and weak on the other. If the first variable is the same for the whole cluster, its effect only exists <strong>between</strong> clusters. The <strong>contextual effect</strong> is the between slope minus the within slope.</p>',
 paper:['The indirect effect of support on grades through motivation was larger between classes (0.30, 95% CI [0.08, 0.58]) than within classes (0.06, 95% CI [0.03, 0.10]).','Look at the intervals: the one between classes is much wider, because there are far fewer classes than students.']}});

// ---------- Multilevel factors ----------
const QS=['“I feel sure of myself.”','“I can solve hard tasks.”','“I like to speak in class.”','“I trust my answers.”'],LW=['.80','.75','.70','.80'],LB=['.80','.75','.20','.80'];
const itemICC=n=>.3/(1.5+n),noisePic=n=>{const p=chart({x:[0,4.8],y:[0,2],h:112,xt:[0,1,2,3,4],xl:'Variance of one question'}),X=v=>p.X(v),b=(a,w,c)=>w?`<rect x="${X(a)}" y="24" width="${X(a+w)-X(a)}" height="34" fill="${c}" stroke="${INK}" stroke-width="2"/>`:'';return p.svg(b(0,.3,'#a84a28')+b(.3,1.2,GREEN)+b(1.5,n,'#c3c6cf'),`Of the variance, 0.3 is between classes, 1.2 within classes, and ${one(n)} is noise.`)+'<p class="note">Red: the factor between classes. Green: the factor within classes. Gray: noise.</p>'};
const noiseStats=n=>stats(['ICC of the question',p2(itemICC(n))],['ICC of the factor','.20']),NOISE=[{q:'Take all the noise out of the question.',ok:n=>n===0,t:'Now both are the same',y:'Without noise, the question shows exactly how much the classes differ in confidence: .20.'},{q:'Now add noise until the ICC of the question is only .10.',ok:n=>n===1.5,t:'Noise hides the classes',y:'The classes differ as much as before. But noise belongs to the single student, so it makes the class part look small. The <strong>factor</strong> doesn’t have this problem.'}];
LessonKit.add({id:'mlfactor',title:'Multilevel factors',scene:LessonKit.scene('tworoots'),custom:{
 crosslevel:{ok:(K,s)=>!!K.st(s).g,
  html(K,s){const c=K.st(s);return tbl(['Question','Within','Between'],QS.map((q,i)=>[q,LW[i],LB[i]]),c.g?[2,2]:null)+(c.g?'':chips(QS.map((_,i)=>chip(`data-q="${i}"`,`Question ${i+1}`)),'sm'))+(c.say?K.fb(...c.say):'<p class="tag">Which question means something else on the class level?</p>')},
  click(K,d,s){if(d.q===undefined)return false;const c=K.st(s);if(d.q==='2'){c.g=1;c.say=[1,'Question 3 is different','Among classmates, confident students like to speak in class. But if a whole class likes to speak, this says little about its confidence. Maybe the teacher is just good at starting discussions.'];return 0}c.say=[0,'This one is fine','Its loading is the same on both levels. So it says the same about students and about classes.'];return`[data-q="${d.q}"]`}},
 noiseicc:{ok:(K,s)=>(K.st(s).n||0)>=NOISE.length,
  html(K,s){const c=K.st(s),n=c.n||0;c.v??=.5;return(n<NOISE.length?`<p class="tag">${NOISE[n].q}</p>`:'')+`<div id="mv">${noisePic(c.v)}</div><div id="st">${noiseStats(c.v)}</div>`+(n<NOISE.length?slide('ns','Noise in the question',0,3,.5,c.v,one(c.v)):'')+(n?K.fb(1,NOISE[n-1].t,NOISE[n-1].y):'')},
  mount(K,root,s){const c=K.st(s);live(K,root,c,[['ns','v']],()=>{root.querySelector('#mv').innerHTML=noisePic(c.v);root.querySelector('#st').innerHTML=noiseStats(c.v)},()=>{const n=c.n||0;if(NOISE[n]?.ok(c.v)){c.n=n+1;K.redraw(c.n<NOISE.length?'#ns':'[data-a=next]')}})}}},STEPS:[
{k:'intro',pic:'tworoots',h:'Multilevel factors',t:'<p>In Level 4, several questions shared one hidden factor, like mushrooms with one network under the ground.</p><p>Now your students sit in classes. Some students are more confident than their classmates. And some whole classes are more confident than others. So the hidden factor has two parts as well. Do the questions measure the <strong>same thing</strong> on both levels?</p>',go:'Check the questions'},
{k:'crosslevel',pic:'tworoots',h:'The same thing on both levels?',t:'<p>These are the loadings of four questions about confidence. They show how strongly each question depends on the hidden factor.</p>'},
{k:'math',pic:'tworoots',h:'Two factor models at once',t:'<p>Each matrix gets the factor model from Level 4. The loadings are the same in both.</p>',
 f:`Σ<sub>W</sub> = ${sy('l','Λ')} ${sy('w','Φ<sub>W</sub>')} Λ<sup>T</sup> + ${sy('t','Θ<sub>W</sub>')}<br>Σ<sub>B</sub> = Λ ${sy('b','Φ<sub>B</sub>')} Λ<sup>T</sup> + ${sy('u','Θ<sub>B</sub>')}`,
 y:{l:['Λ holds the loadings','The same ones on both levels. Only then are the two parts of the factor the same thing: confident students and confident classes.'],w:['Φ<sub>W</sub> is the factor within classes','How much students differ from their classmates in the hidden confidence.'],b:['Φ<sub>B</sub> is the factor between classes','How much whole classes differ in it.'],t:['Θ<sub>W</sub> is the noise of single students','Other reasons and measurement error. There is always some.'],u:['Θ<sub>B</sub> should be close to 0','If it isn’t, classes differ in a question for another reason than the factor. Then this question isn’t fair to all classes.']},
 et:'How much do classes differ in the hidden factor?',ex:['Within classes: Φ<sub>W</sub> = 1.2. Between classes: Φ<sub>B</sub> = 0.3.','ICC of the factor = 0.3 / (0.3 + 1.2) = 0.3 / 1.5 = .20','So 20% of the differences in confidence lie between classes.','This only makes sense if the loadings are the same on both levels. Otherwise, you would add apples and oranges.'],
 hood:['Do you know this from somewhere?','Yes, from “The same measure in different groups?”. There, you compared two groups. Here, every class is a group. Testing 50 classes one by one would be impossible. But if the ruler works in the same way in all classes, two things follow: the loadings are the same on both levels, and Θ<sub>B</sub> is 0. So you can check the ruler for all classes at once.']},
{k:'noiseicc',pic:'tworoots',h:'A question or a factor?',t:'<p>You could also work out the ICC of a single question. But each question contains noise.</p>'},
{k:'ask',id:'q1',name:'Work out the ICC of a factor',pic:'tworoots',h:'The factor has a variance of 1.5 within classes and 0.5 between them. What is its ICC?',o:[
 ['.33',0,'You divided 0.5 by 1.5. Divide by the total: 0.5 + 1.5.'],
 ['.25',1,'0.5 / (0.5 + 1.5) = 0.5 / 2 = .25.'],
 ['.75',0,'That’s the share within the classes.']],
 v:{pic:'tworoots',h:'A program fixes Φ<sub>W</sub> at 1 and finds Φ<sub>B</sub> = 0.25. What is the ICC?',o:[
 ['.20',1,'0.25 / (0.25 + 1) = 0.25 / 1.25 = .20.'],
 ['.25',0,'You forgot to add both parts in the lower half: 0.25 + 1.'],
 ['.80',0,'That’s the share within the clusters: 1 / 1.25.']]}},
{k:'ask',id:'q2',name:'Know why loadings must match',pic:'tworoots',h:'Why should the loadings be the same within and between classes?',o:[
 ['Otherwise the program can’t find an answer',0,'It usually can. But the answer would be hard to interpret.'],
 ['So that the fit gets better',0,'Fixing numbers never makes the fit better. It makes the meaning clearer.'],
 ['So that the factor means the same on both levels',1,'Only then can you say that classes differ in the same confidence as students do.']],
 v:{pic:'tworoots',h:'Within classes, all four questions have strong loadings. Between classes, two of them have loadings near 0. What does that mean?',o:[
 ['The class-level factor is something else than the student-level factor',1,'It’s made of other questions, so it needs another name. You can’t compare the two parts.'],
 ['The questions are bad',0,'They work well for students. They just don’t describe classes in the same way.'],
 ['The classes are all the same',0,'Then there would be no variance between them. But here, the pattern of the questions differs.']]}},
{k:'ask',id:'q3',name:'Notice an unfair question',pic:'tworoots',h:'For one question, Θ<sub>B</sub> is clearly above 0. What does that tell you?',o:[
 ['Classes differ in this question for a reason other than the factor',1,'For example, one teacher asks students to speak up a lot. Then the question isn’t equally fair in all classes.'],
 ['The question has no measurement error',0,'It’s the other way round: there is something extra in it.'],
 ['The whole model is useless',0,'You can let this one question differ and say so, just like in Level 4.']],
 v:{pic:'tworoots',h:'For all questions, Θ<sub>B</sub> is close to 0 and the loadings are the same on both levels. What follows?',o:[
 ['The classes don’t differ',0,'They can differ. But then they differ in the hidden factor, not in how the questions work.'],
 ['The ruler works in the same way in all classes',1,'So you can compare the classes in the hidden factor.'],
 ['The questions are perfect',0,'There is still noise within the classes, in Θ<sub>W</sub>.']]}},
{k:'ask',id:'q4',name:'See through the noise',pic:'tworoots',h:'The ICC of a single question is .08. The ICC of its factor is .20. How can that be?',o:[
 ['One of them must be wrong',0,'Both can be right. They describe different things.'],
 ['Factors always make numbers larger',0,'Not in general. Think of what is in a question, but not in the factor.'],
 ['The question contains noise, and noise counts as “within”',1,'So the class part looks smaller than it really is.']],
 v:{pic:'tworoots',h:'You want to know how much classes really differ in their confidence. Which ICC do you report?',o:[
 ['The one of the best single question',0,'Even the best question contains noise.'],
 ['The one of the factor',1,'It leaves out the noise of the single questions. Say that the loadings were the same on both levels.'],
 ['The average of all four questions’ ICCs',0,'All of them contain noise, so their average is too small as well.']]}}
],end:{h:'You can measure on two levels',t:'<p>With students in classes, a hidden factor has two parts: students differ, and classes differ. If the <strong>loadings are the same on both levels</strong>, both parts mean the same thing, and you can work out the ICC of the factor. A single question contains noise, so its ICC is too small.</p>',
 paper:['Loadings were constrained to be equal across levels. The intraclass correlation of the factor was .20.','“Constrained to be equal” means that the authors made sure to measure the same thing on both levels. Without this sentence, you couldn’t interpret the .20.']}});

// ---------- What a group-level factor means ----------
const relOf=n=>n*.2/(1+(n-1)*.2),ratePic=n=>{const p=chart({x:[0,31],y:[0,1],h:200,xt:[1,10,20,30],yt:['0','0.5','1'],xl:'Students who rate the class',yl:'Reliability'}),d=Array.from({length:61},(_,i)=>1+i*.4833).map((x,i)=>`${i?'L':'M'}${p.X(x)} ${p.Y(relOf(x))}`).join('');return p.svg(`<path d="M${p.X(0)} ${p.Y(.8)}H${p.X(31)}" stroke="#6e4a34" stroke-width="2" stroke-dasharray="6 5"/><path d="${d}" fill="none" stroke="${GREEN}" stroke-width="4"/>`+`<g transform="translate(${p.X(n)} ${p.Y(relOf(n))}) scale(1.3)">${U.dot(0,0,GOLD)}</g>`,`With ${n} students, the reliability of the class average is ${p2(relOf(n))}`)};
const PLANS=[['A','10 classes with 90 students each','10','.96','You know each class very well. But for a question about classes, you have only 10 cases.'],['B','90 classes with 10 students each','90','.71','Enough classes, and enough students in each to know it quite well. And the model takes the rest of the noise out.'],['C','900 classes with 1 student each','900','.20','With one student for each class, nobody can tell what belongs to the class and what belongs to the student.']];
LessonKit.add({id:'climate',title:'What a group-level factor means',scene:LessonKit.scene('classroom'),custom:{
 raters:{ok:(K,s)=>!!K.st(s).g,
  html(K,s){const c=K.st(s);c.v??=2;return(c.g?'':'<p class="tag">How many students do you need for a reliability of .80?</p>')+`<div id="mv">${ratePic(c.v)}</div><div id="st">${stats(['Students',c.v],['Reliability',p2(relOf(c.v))])}</div>`+(c.g?K.fb(1,'16 students are enough','One student alone gives you only .20. But opinions even out, and the average of 16 students is quite a good measure of the class.'):slide('rt','Students in each class',1,30,1,c.v,c.v))},
  mount(K,root,s){const c=K.st(s);live(K,root,c,[['rt','v']],()=>{root.querySelector('#mv').innerHTML=ratePic(c.v);root.querySelector('#st').innerHTML=stats(['Students',c.v],['Reliability',p2(relOf(c.v))])},()=>{if(c.v===16){c.g=1;K.redraw('[data-a=next]')}else root.querySelector('.tag').textContent=c.v>16?'That’s more than you need. Can you reach .80 with fewer?':'Not .80 yet. Try more students.'},v=>v)}},
 pickdesign:{ok:(K,s)=>!!K.st(s).g,
  html(K,s){const c=K.st(s);return tbl(['Plan','Classes × students','Reliability'],PLANS.map(q=>[q[0],`${q[2]} × ${900/+q[2]}`,q[3]]),c.g?[1,1]:null)+(c.g?'':chips(PLANS.map((q,i)=>chip(`data-p="${i}"`,`Plan ${q[0]}`))))+(c.say?K.fb(...c.say):'<p class="tag">Which plan do you choose?</p>')},
  click(K,d,s){if(!d.p)return false;const c=K.st(s),q=PLANS[+d.p];c.say=[d.p==='1',d.p==='1'?'A good balance':'Not the best choice',q[4]];if(d.p==='1'){c.g=1;return 0}return`[data-p="${d.p}"]`}}},STEPS:[
{k:'intro',pic:'classroom',h:'What a group-level factor means',t:'<p>“I like my class.” “My class is fun.” These two sentences sound almost the same.</p><p>But if you take the average over a whole class, they tell you different things. One is about 25 people. The other is about one thing that 25 people look at together.</p>',go:'Sort the questions'},
{k:'sort',pic:'classroom',h:'Who is it about?',t:'<p>Is the question about the student or about the class?</p>',bins:['The student','The class'],hint:['Each student has their own true answer.','All students look at the same thing.'],
 cards:[['“I like going to class.”',0,'Mia may love it and Tom may hate it, and both are right.'],['“In our class, people help each other.”',1,'All of them describe the same class. If they disagree, someone sees it differently.'],['“I’m afraid to ask questions here.”',0,'It’s about the student’s own fear.'],['“Our teacher explains things well.”',1,'There is one teacher, and many people who rate them.'],['“I often feel lonely.”',0,'It’s about the student, even if the answer has to do with the class.'],['“It’s often too loud in our class to concentrate.”',1,'It’s about the noise in the room that all of them share.']],
 after:word('Two kinds of class-level factors','Questions about the student give you a <strong>contextual</strong> factor: what kind of students are in this class? Questions about the class give you a <strong>climate</strong> factor: what is this class like? The model is the same for both. But the meaning isn’t.')},
{k:'math',pic:'classroom',h:'Students as measuring tools',t:'<p>For a climate factor, each student is like a question: a small, noisy measure of the class. So how reliable is the average of n students?</p>',
 f:`rel = ${fr(`${sy('n','n')} · ${sy('i','ICC')}`,`1 + (n − 1) · ICC`)}`,
 y:{n:['n is the number of students in each class','More students, less noise in the average.'],i:['ICC shows how much they agree','If all students of a class say the same, it’s 1. Then one student would be enough.']},
 et:'With ICC = .20',ex:['1 student: .20 / 1 = .20','4 students: 4 · .20 / (1 + 3 · .20) = .80 / 1.60 = .50','16 students: 16 · .20 / (1 + 15 · .20) = 3.2 / 4 = .80','You know the lower part already: it’s the design effect from Level 5.','And the whole number is the “trust” from “Random intercepts”: how far the model believes the average of a bed.'],
 hood:['What do differences within a class mean?','That depends on the question. With “I like going to class”, students really are different, and both levels are interesting. With “Our teacher explains things well”, all students describe the same teacher. So the differences within the class are mostly noise: different taste, different moods, different memories. Then the class level is what you want to know, and the within level tells you how much people disagree.']},
{k:'raters',pic:'classroom',h:'How many students are enough?',t:'<p>Move the slider and watch how well the average describes the class.</p>'},
{k:'pickdesign',pic:'classroom',h:'You have money for 900 students',t:'<p>You want to know if classes with a better climate get better grades. How do you spread the 900 students?</p>'},
{k:'ask',id:'q1',name:'Tell climate from context',pic:'classroom',h:'“I can concentrate well in class.” You average the answers for each class. What does the average describe?',o:[
 ['What kind of students are in the class',1,'The question is about the student. So the average is a contextual factor.'],
 ['How quiet the class is',0,'That may be one reason. But the question asks about the student, not about the room.'],
 ['How good the teacher is',0,'The question doesn’t ask about the teacher.']],
 v:{pic:'classroom',h:'You want to know how fair a boss is, and you ask the team. Which question fits best?',o:[
 ['“I feel good at work.”',0,'This is about the person who answers. Many other things play a role in it.'],
 ['“I am a fair person.”',0,'This is about the person who answers, not about the boss.'],
 ['“Our boss treats everyone in the same way.”',1,'The whole team rates the same boss. So the average is a climate measure.']]}},
{k:'ask',id:'q2',name:'Read a disagreement',pic:'classroom',h:'“Our teacher explains things well.” In one class, the answers go from 1 to 5. What does that mean?',o:[
 ['The class has five different teachers',0,'It’s the same teacher for all of them.'],
 ['The students see the same teacher very differently',1,'So their average isn’t a very exact measure of this teacher.'],
 ['Some of the students are lying',0,'People can honestly see the same thing in different ways.']],
 v:{pic:'classroom',h:'“I often feel lonely.” In one class, the answers go from 1 to 5. What does that mean?',o:[
 ['Some students feel lonely, others don’t',1,'Here, the differences are real. They are not a disagreement about one thing.'],
 ['The question is unreliable',0,'Students can really differ in how lonely they feel.'],
 ['The students disagree about their class',0,'The question isn’t about the class. Each student describes their own feeling.']]}},
{k:'ask',id:'q3',name:'Work out the reliability',pic:'classroom',h:'The ICC is .50, and 4 students rate each class. How reliable is the average?',o:[
 ['.50',0,'That’s for one student. With 4, it gets better.'],
 ['2.00',0,'You forgot the lower part: 1 + 3 · .50. A reliability can’t be larger than 1.'],
 ['.80',1,'4 · .50 / (1 + 3 · .50) = 2 / 2.5 = .80.']],
 v:{pic:'classroom',h:'You add more students to each class. What happens to the reliability of the class averages?',o:[
 ['It goes up, but more and more slowly',1,'From 1 to 5 students, you gain a lot. From 25 to 30, almost nothing.'],
 ['It goes up by the same amount each time',0,'Look at the curve: it’s steep at first and then gets flat.'],
 ['It goes down',0,'More opinions even out the noise.']]}},
{k:'ask',id:'q4',name:'Keep it small',pic:'tools',h:'You have 800 students and 44 teachers. For the teachers, you plan a model with 5 factors and 10 arrows. What do you think?',o:[
 ['Fine, 800 is a large sample',0,'On the teacher level, you have only 44 cases.'],
 ['Too much for 44 teachers',1,'Keep the model for the clusters as simple as you can, or ask more teachers.'],
 ['You need more students for each teacher',0,'That makes each teacher’s average more exact. But there are still only 44 teachers.']],
 v:{pic:'tools',h:'Two studies have 1,000 students each. Study A has 20 classes, study B has 100. Which one tells you more about what makes a good class?',o:[
 ['Study A, it knows each class better',0,'It does. But it has only 20 classes to compare.'],
 ['Both the same, it’s 1,000 students either way',0,'For a question about classes, the number of classes counts.'],
 ['Study B, it can compare more classes',1,'10 students in each class are enough to get a fair picture of it.']]}}
],end:{h:'You know what a group factor means',t:'<p>Questions about the person give you a <strong>contextual</strong> factor: who is in this group? Questions about the group give you a <strong>climate</strong> factor: what is this group like? For questions about groups, you need many groups. Keep the model for the groups small.</p>',
 paper:['Classroom climate was modeled as a class-level factor, based on the ratings of about 16 students per class (ICC = .20, reliability of the class means = .80).','The students are the measuring tools here. The authors tell you how much they agreed, and how exact the class averages are.']}});
})();
