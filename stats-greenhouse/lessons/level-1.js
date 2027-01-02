// Level 1: From matrices to correlation
(()=>{
const U=LessonKit.ui,{fr,rt,sy,mat}=U;
// the five plants that Levels 1 and 2 use again and again
const LIGHT=[1,2,3,4,5],LEAVES=[2,4,5,4,5],WEEDS=[4,2,3,1,0],DATA=LIGHT.map((x,i)=>[x,LEAVES[i]]);
const NAMES='<div class="book"><table><thead><tr><th><span>Plant</span></th><th><span>Hours of light</span></th><th><span>Leaves</span></th></tr></thead><tbody>'+DATA.map((r,i)=>`<tr><th><span>Plant ${i+1}</span></th><td><span>${r[0]}</span></td><td><span>${r[1]}</span></td></tr>`).join('')+'</tbody></table></div>';
const eq=(...a)=>`<div class="eq">${a.map(x=>x[0]==='<'?x:`<span>${x}</span>`).join('')}</div>`;

// ---------- Your data table is a matrix ----------
const SEATS=[[2,0,'Row 3, column 1','3 is the light of plant 3.'],[1,1,'Row 2, column 2','4 is the number of leaves of plant 2.'],[3,0,'x<sub>41</sub>','The first number is the row, the second one the column. So this is row 4, column 1.'],[0,1,'x<sub>12</sub>','Row 1, column 2: the leaves of plant 1.']];
LessonKit.add({id:'matrix',title:'Your data table is a matrix',scene:LessonKit.scene('rack'),custom:{
 seats:{ok:(K,s)=>(K.st(s).n||0)>=SEATS.length,
  html(K,s){const c=K.st(s),n=c.n||0,q=SEATS[n];return(q?`<p class="tag">Tap this seat: ${q[2]}</p>`:'')+`<div class="eq">${mat(DATA,{btn:1,on:(i,j)=>c.hit&&c.hit[0]===i&&c.hit[1]===j?'hit':''})}</div>`+(c.say?K.fb(c.say[0],c.say[0]?'Yes':'Not quite',c.say[1]):'')},
  click(K,d,s){if(!d.cell)return;const c=K.st(s),q=SEATS[c.n||0],[i,j]=d.cell.split(',').map(Number);if(!q)return false;c.hit=[i,j];K.S.c.seat=[i,j];const ok=q[0]===i&&q[1]===j;c.say=[ok,ok?q[3]:`That is row ${i+1}, column ${j+1}. First count down to the row, then go across to the column.`];if(ok)c.n=(c.n||0)+1;return c.n<SEATS.length||!ok?`[data-cell="${d.cell}"]`:0}}},STEPS:[
{k:'intro',pic:'rack',h:'Your data table is a matrix',t:`<p>Here are five plants from your notebook. Take away the names and headings, and only a block of numbers is left. That block is a <strong>matrix</strong>.</p>${NAMES}`,go:'Take the names away'},
{k:'seats',pic:'rack',h:'Every number has its seat',t:'<p>It works like in a theater. First comes the row, then the seat in that row.</p><p>A matrix with 5 rows and 2 columns is called a 5 × 2 matrix.</p>'},
{k:'fill',pic:'rack',h:'Adding two matrices',t:'<p>Two plants had some leaves and flowers. A week later, they have grown more. To add two matrices, add the numbers that sit in the same seat.</p>',
 show:(v,n)=>eq(mat([[2,1],[0,3]],{on:(i,j)=>i*2+j===n?'on':''}),'+',mat([[1,1],[2,0]],{on:(i,j)=>i*2+j===n?'on':''}),'=',mat([[v[0]??'?',v[1]??'?'],[v[2]??'?',v[3]??'?']],{on:(i,j)=>i*2+j===n?'on':''})),
 tasks:[{q:'Row 1, column 1: 2 + 1',o:[3,2,1],a:3,yes:'2 + 1 = 3.',no:'Add the two marked numbers: 2 and 1.'},{q:'Row 1, column 2: 1 + 1',o:[1,3,2],a:2,yes:'1 + 1 = 2.',no:'Add the two marked numbers: 1 and 1.'},{q:'Row 2, column 1',o:[0,2,20],a:2,yes:'0 + 2 = 2.',no:'The two marked numbers are 0 and 2. Add them.'},{q:'Row 2, column 2',o:[3,30,0],a:3,yes:'3 + 0 = 3.',no:'The two marked numbers are 3 and 0. Add them.'}],
 after:U.word('Seat by seat','This only works if both matrices have the same size. Otherwise some numbers would have no partner.')},
{k:'math',pic:'rack',h:'How books write it',t:'<p>Matrices get capital letters. The numbers inside get the small letter and their address.</p>',
 f:`${sy('X','X')} = ${mat([['x<sub>11</sub>','x<sub>12</sub>'],['x<sub>21</sub>','x<sub>22</sub>']]).replace(/aria-label="[^"]*"/,'aria-label="A matrix with the seats x 1 1, x 1 2, x 2 1 and x 2 2"')} &nbsp; ${sy('x','x<sub>ij</sub>')} &nbsp; ${sy('n','n × p')}`,
 y:{X:['X is the whole matrix','In statistics, X is often your data: people in the rows, variables in the columns.'],x:['x<sub>ij</sub> is one number inside','i is its row and j is its column. The row always comes first.'],n:['n × p is the size','n rows and p columns. You say “n by p”. For your five plants with two variables, it is 5 × 2.']},
 et:'With your five plants',ex:['X has 5 rows and 2 columns, so it is a 5 × 2 matrix with 10 numbers.','x<sub>32</sub> = 5: plant 3 has 5 leaves.','You can also multiply a whole matrix by one number. Then every number inside is multiplied:',`2 · ${mat([[1,2],[3,4]])} = ${mat([[2,4],[6,8]])}`],
 hood:['What is a vector?','A matrix with only one column (or one row) is called a vector. The leaves of all five plants are a vector with 5 numbers. A single number is called a scalar.']},
{k:'ask',id:'q1',name:'Name the size',pic:'people',h:'20 people answer 3 questions each. How big is the matrix, with people in the rows?',o:[
 ['3 × 20',0,'That would be 3 rows and 20 columns. The rows come first, and here the people are in the rows.'],
 ['20 × 3',1,'20 rows for the people, 3 columns for the questions. Rows always come first.'],
 ['60 × 1',0,'There are 60 numbers, but they are not all in one column.']],
 v:{pic:'rack',h:'A matrix has the size 4 × 6. How many numbers are in it?',o:[
 ['24',1,'4 rows with 6 numbers each: 4 · 6 = 24.'],
 ['10',0,'You added 4 and 6. But each of the 4 rows holds 6 numbers.'],
 ['6',0,'That is only one row. There are 4 of them.']]}},
{k:'ask',id:'q2',name:'Find an address',pic:'rack',h:'What is x<sub>21</sub> in this matrix?',t:eq(mat([[7,1],[3,9],[5,2]])),o:[
 ['1',0,'That is row 1, column 2, so x<sub>12</sub>. The row comes first.'],
 ['9',0,'That is row 2, column 2, so x<sub>22</sub>.'],
 ['3',1,'Row 2, column 1.']],
 v:{pic:'rack',h:'What is x<sub>32</sub> in this matrix?',t:eq(mat([[4,8],[6,1],[0,5]])),o:[
 ['5',1,'Row 3, column 2.'],
 ['1',0,'That is row 2, column 2. Go down one more row.'],
 ['0',0,'That is row 3, column 1. Now go across to column 2.']]}},
{k:'ask',id:'q3',name:'Check if you can add',pic:'rack',h:'Which two matrices can you add?',o:[
 ['A 2 × 3 and a 3 × 2 matrix',0,'Both hold 6 numbers, but in different seats. Some would have no partner.'],
 ['Two 2 × 2 matrices',1,'Same size, so every number has a partner in the same seat.'],
 ['A 5 × 2 and a 2 × 2 matrix',0,'The first one has 3 more rows. Those numbers would have no partner.']],
 v:{pic:'rack',h:'What do you get?',t:eq(mat([[1,2]]),'+',mat([[3,4]])),o:[
 [mat([[4,6]]),1,'1 + 3 = 4 and 2 + 4 = 6. Each number is added to its partner.'],
 ['10',0,'Don’t add everything up. The result has the same size as the two matrices.'],
 [mat([[1,2,3,4]]),0,'That puts the two next to each other. Adding works seat by seat.']]}},
{k:'ask',id:'q4',name:'Read rows and columns',pic:'rack',h:'In your plant matrix, what is in column 2?',o:[
 ['Everything about plant 2',0,'That is row 2. Each plant has its own row.'],
 ['The leaves of plant 2',0,'That is only one number: x<sub>22</sub>. A column has five of them.'],
 ['The leaves of all five plants',1,'Each column holds one variable for everyone.']],
 v:{pic:'rack',h:'In your plant matrix, what is in row 4?',o:[
 ['The light and the leaves of plant 4',1,'Each row holds everything you know about one plant.'],
 ['The fourth variable',0,'Variables are in the columns, and there are only two of them.'],
 ['The leaves of all plants',0,'That is column 2.']]}}
],end:{h:'You can read a matrix',t:'<p>A <strong>matrix</strong> is a block of numbers, and each one has an address: first the row, then the column. In a data matrix, rows are cases and columns are variables.</p>',
 paper:['Let X be the n × p data matrix.','n people are in the rows and p variables are in the columns. That’s all this sentence says.']}});

// ---------- Flipping and multiplying ----------
LessonKit.add({id:'multiply',title:'Flipping and multiplying',scene:LessonKit.scene('counter'),STEPS:[
{k:'intro',pic:'counter',h:'Flipping and multiplying',t:'<p>Your first two customers stand at the counter. Ana wants 2 pots and 1 fern. Ben wants 3 ferns and no pot.</p><p>A pot costs 3 and a fern costs 4. You could work out each bill alone, or do both at once with a matrix.</p>',go:'Write the bills'},
{k:'fill',pic:'counter',h:'A row times a column',t:'<p>Each row is one order, and the column holds the prices. Multiply partner by partner, then add up.</p>',
 show:(v,n)=>eq(mat([[2,1],[0,3]],{on:i=>i===n%2&&n<4?'on':''}),'·',n<2?mat([[3],[4]],{on:()=>'on'}):mat([[3,2],[4,3]],{on:(i,j)=>j===(n<4?n>>1:9)?'on':''}),'=',n<2?mat([[v[0]??'?'],[v[1]??'?']],{on:i=>i===n?'on':''}):mat([[v[0],v[2]??'?'],[v[1],v[3]??'?']],{on:(i,j)=>j===1&&i===n-2?'on':''})),
 tasks:[{q:'Ana’s bill: 2 · 3 + 1 · 4',o:[7,10,12],a:10,yes:'2 pots for 3 each make 6. One fern for 4 makes 10.',no:'First 2 · 3 = 6, then 1 · 4 = 4. Add them up.'},{q:'Ben’s bill: 0 · 3 + 3 · 4',o:[12,7,16],a:12,yes:'No pots, and 3 ferns for 4 each make 12.',no:'0 · 3 = 0 and 3 · 4 = 12. Add them up.'},{q:'It’s sale day! The new column holds lower prices. What does Ana pay?',o:[5,10,7],a:7,yes:'2 · 2 + 1 · 3 = 7. The same row, a new column.',no:'Take Ana’s row and the new column: 2 · 2 and 1 · 3. Add them up.'},{q:'And Ben, on sale day?',o:[9,12,6],a:9,yes:'0 · 2 + 3 · 3 = 9.',no:'Take Ben’s row and the new column: 0 · 2 and 3 · 3. Add them up.'}],
 after:U.word('That was matrix multiplication','Every number in the result is one row of the first matrix times one column of the second.')},
{k:'sort',pic:'counter',h:'Do they fit together?',t:'<p>Each number in a row needs a partner in the column. So the two <strong>inner</strong> numbers of the sizes must match: 2 × <strong>2</strong> times <strong>2</strong> × 1.</p>',bins:['Fits','Doesn’t fit'],hint:['Look at the two numbers in the middle. Here they are the same.','Look at the two numbers in the middle. Here they are different.'],
 cards:[['2 × 3 times 3 × 2',0,'3 and 3 match. The result has the size of the outer numbers: 2 × 2.'],['5 × 2 times 5 × 2',1,'2 and 5 don’t match. A row with 2 numbers can’t meet a column with 5.'],['2 × 5 times 5 × 2',0,'5 and 5 match. Remember this one: you’ll meet it again soon.']],
 after:'<p>5 × 2 times 5 × 2 didn’t fit, but 2 × 5 times 5 × 2 did. So it would help to turn a matrix on its side.</p>'},
{k:'fill',pic:'counter',h:'Flip it',t:'<p>To <strong>flip</strong> a matrix, turn its rows into columns. The first row becomes the first column, and so on. In books, this is called “to transpose”, and a small T marks it.</p>',
 show:(v,n)=>eq('X =',mat([[1,2,3],[4,5,6]],{on:(i,j)=>i===1&&j===n?'on':''}),'<span style="margin-left:8px">X<sup>T</sup> =</span>',mat([[1,v[0]??'?'],[2,v[1]??'?'],[3,v[2]??'?']],{on:(i,j)=>j===1&&i===n?'on':''})),
 tasks:[{q:'The first row is already a column. Which number comes next?',o:[4,6,2],a:4,yes:'The second row starts with 4, so the second column does, too.',no:'The second row is 4, 5, 6. It becomes the second column, from top to bottom.'},{q:'And below it?',o:[6,3,5],a:5,yes:'5 comes after 4.',no:'Go along the second row: 4, 5, 6. What comes after 4?'},{q:'And the last one?',o:[5,6,1],a:6,yes:'Done. The 2 × 3 matrix is now 3 × 2.',no:'Go along the second row: 4, 5, 6. What comes last?'}]},
{k:'math',pic:'counter',h:'How books write it',t:'<p>This looks heavy, but it only says what you did with the bills.</p>',
 f:`(${sy('A','AB')})<sub>${sy('i','ij')}</sub> = ${sy('S','Σ')} ${sy('a','a<sub>ik</sub>')} · ${sy('b','b<sub>kj</sub>')}`,
 y:{A:['AB is the result','A times B. In the shop: orders times prices gives the bills.'],i:['ij is the address in the result','Row i, column j. For Ana’s normal bill, that is row 1, column 1.'],S:['Σ means “add them all up”','Go through all partners k: first the pots, then the ferns.'],a:['a<sub>ik</sub> comes from row i of the first matrix','For example, how many pots Ana wants.'],b:['b<sub>kj</sub> comes from column j of the second matrix','For example, the price of a pot.']},
 et:'Both bills on both days',ex:[`Orders times prices: ${mat([[2,1],[0,3]])} · ${mat([[3,2],[4,3]])}`,'Row 1, column 1: 2 · 3 + 1 · 4 = 10','Row 1, column 2: 2 · 2 + 1 · 3 = 7','Row 2, column 1: 0 · 3 + 3 · 4 = 12','Row 2, column 2: 0 · 2 + 3 · 3 = 9',`The bills: ${mat([[10,7],[12,9]])}`],
 hood:['The order matters','With normal numbers, 2 · 3 and 3 · 2 are the same. With matrices, A · B and B · A are usually different, and often only one of them fits. A row of orders times a column of prices makes sense. The other way round, it doesn’t.']},
{k:'ask',id:'q1',name:'Multiply a row by a column',pic:'counter',h:'What do you get?',t:eq(mat([[1,2]]),'·',mat([[3],[5]])),o:[
 ['13',1,'1 · 3 + 2 · 5 = 3 + 10 = 13.'],
 ['11',0,'You added all the numbers. First multiply partner by partner, then add.'],
 [mat([[3,10]]),0,'Almost! 3 and 10 are right. Now add them up.']],
 v:{pic:'counter',h:'What do you get?',t:eq(mat([[4,1]]),'·',mat([[2],[3]])),o:[
 ['10',0,'You added all the numbers. First multiply partner by partner, then add.'],
 ['11',1,'4 · 2 + 1 · 3 = 8 + 3 = 11.'],
 ['24',0,'You multiplied everything. Multiply partner by partner, then add: 4 · 2 and 1 · 3.']]}},
{k:'ask',id:'q2',name:'Predict the size',pic:'counter',h:'You multiply a 2 × 3 matrix by a 3 × 4 matrix. How big is the result?',o:[
 ['3 × 3',0,'Those are the inner numbers. They must match, and then they disappear.'],
 ['They don’t fit together',0,'They do: the inner numbers are 3 and 3.'],
 ['2 × 4',1,'The outer numbers stay: 2 rows from the first, 4 columns from the second.']],
 v:{pic:'counter',h:'You flip a 5 × 2 matrix. How big is it now?',o:[
 ['5 × 2',0,'Flipping turns rows into columns, so the size turns around, too.'],
 ['2 × 5',1,'5 rows become 5 columns, and 2 columns become 2 rows.'],
 ['10 × 1',0,'The 10 numbers don’t end up in one column. Rows become columns.']]}},
{k:'ask',id:'q3',name:'Flip a matrix',pic:'counter',h:'What does this matrix look like when you flip it?',t:eq(mat([[1,2],[3,4]])),o:[
 [mat([[3,4],[1,2]]),0,'Here, the two rows changed places. For a flip, the first row becomes the first column.'],
 [mat([[1,3],[2,4]]),1,'The first row, 1 and 2, is now the first column.'],
 [mat([[2,1],[4,3]]),0,'Here, the two columns changed places. For a flip, the first row becomes the first column.']],
 v:{pic:'counter',h:'A number sits in row 2, column 5. You flip the matrix. Where is it now?',o:[
 ['Row 5, column 2',1,'Row and column change places.'],
 ['Row 2, column 5',0,'It would only stay there if row and column had the same number.'],
 ['It’s gone',0,'Flipping moves the numbers, but none of them gets lost.']]}},
{k:'ask',id:'q4',name:'Meet X<sup>T</sup>X',pic:'people',h:'X holds 100 people and 3 variables, so it is 100 × 3. How big is X<sup>T</sup>X?',o:[
 ['100 × 100',0,'That would be X times X<sup>T</sup>. Here, the flipped one comes first: 3 × 100 times 100 × 3.'],
 ['3 × 3',1,'3 × 100 times 100 × 3. The people disappear, and one row and column per variable is left. You will need this soon.'],
 ['100 × 3',0,'Write down both sizes: 3 × 100 times 100 × 3. The outer numbers stay.']],
 v:{pic:'people',h:'X is a 100 × 3 matrix. Can you multiply X by X without flipping one of them?',o:[
 ['Yes, because both have the same size',0,'The same size helps for adding. For multiplying, the inner numbers must match.'],
 ['Yes, and the result is 100 × 3',0,'100 × 3 times 100 × 3: the inner numbers are 3 and 100.'],
 ['No, the inner numbers don’t match',1,'3 and 100 don’t match. That’s why you will often see X<sup>T</sup>X.']]}}
],end:{h:'You can multiply matrices',t:'<p>To <strong>multiply</strong>, take a row times a column, partner by partner, and add up. The inner numbers of the sizes must match. To <strong>flip</strong> a matrix, turn its rows into columns.</p>',
 paper:['b = (X<sup>T</sup>X)<sup>−1</sup>X<sup>T</sup>y','This is one of the most famous lines in statistics, and you can already read parts of it: a flip and several multiplications. The rest follows in Level 2.']}});

// ---------- Covariance ----------
const plotXY=()=>U.plot({x:[0,6],y:[0,6.6],h:250,xt:[1,2,3,4,5],yt:[1,2,3,4,5,6],xl:'Hours of light',yl:'Leaves'});
const cross=(p,mx,my)=>`<path d="M${p.X(mx)} 10V${p.Y(0)}M${p.X(0)} ${p.Y(my)}H${p.X(6)}" stroke="#6e4a34" stroke-width="2" stroke-dasharray="5 4"/>`;
const rect=(p,x,y,mx,my)=>{const k=(x-mx)*(y-my);return k?`<rect x="${Math.min(p.X(x),p.X(mx))}" y="${Math.min(p.Y(y),p.Y(my))}" width="${Math.abs(p.X(x)-p.X(mx))}" height="${Math.abs(p.Y(y)-p.Y(my))}" fill="${k>0?'#6f8a3a':'#d0562f'}" fill-opacity=".45"/>`:''};
const M=v=>U.num(v,v%1?1:0);
LessonKit.add({id:'covariance',title:'Covariance',scene:LessonKit.scene('lamps'),custom:{
 boxes:{ok:(K,s)=>(K.st(s).f||[]).length>4,
  html(K,s){const c=K.st(s),f=c.f||[],p=plotXY(),l=f[f.length-1],sum=f.reduce((q,i)=>q+(LIGHT[i]-3)*(LEAVES[i]-4),0);
   return p.svg(cross(p,3,4)+f.map(i=>rect(p,LIGHT[i],LEAVES[i],3,4)).join('')+DATA.map(([x,y],i)=>U.dot(p.X(x),p.Y(y),f.includes(i)?'#6f8a3a':'#f0b45a',`data-tap="${i}" role="button" tabindex="0" aria-label="Plant ${i+1}: ${x} hours of light, ${y} leaves" style="cursor:pointer"`)+`<circle data-tap="${i}" cx="${p.X(x)}" cy="${p.Y(y)}" r="22" fill="transparent" style="cursor:pointer"/>`).join(''),'Five plants. The dashed lines are the averages: 3 hours and 4 leaves.')
   +(l===undefined?'<p class="tag">Tap a plant.</p>':`<div class="word" role="status"><b>Plant ${l+1}</b>Light: ${LIGHT[l]} − 3 = ${M(LIGHT[l]-3)}. Leaves: ${LEAVES[l]} − 4 = ${M(LEAVES[l]-4)}.<br>${M(LIGHT[l]-3)} · ${M(LEAVES[l]-4)} = <strong>${M((LIGHT[l]-3)*(LEAVES[l]-4))}</strong>${(LIGHT[l]-3)*(LEAVES[l]-4)?'':', because it sits right on one of the lines'}</div><p class="tag">${f.length} of 5 plants. Sum so far: ${M(sum)}</p>`)
   +(f.length>4?K.fb(1,'The sum is 6','Divide it by n − 1 = 4, just like for the spread: 6 / 4 = 1.5. This is the <strong>covariance</strong> of light and leaves.'):'')},
  mount(K,root,s){const go=i=>{const c=K.st(s);c.f=[...(c.f||[]).filter(v=>v!==i),i];K.redraw(c.f.length>4?'[data-a=next]':`g[data-tap="${i}"]`)};root.querySelectorAll('[data-tap]').forEach(g=>{g.addEventListener('click',()=>go(+g.dataset.tap));g.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();go(+g.dataset.tap)}})})}},
 move:{ok:(K,s)=>(K.st(s).g||0)>1,
  pic(v){const p=plotXY(),a=v.map(q=>q[0]),b=v.map(q=>q[1]),mx=U.mean(a),my=U.mean(b),k=U.cov(a,b);return p.svg(cross(p,mx,my)+v.map(([x,y])=>rect(p,x,y,mx,my)).join('')+v.map(([x,y],i)=>`<g class="drag" data-p="${i}" tabindex="0" role="button" aria-label="Plant ${i+1}: ${x} hours, ${y} leaves. Move it with the arrow keys."><circle cx="${p.X(x)}" cy="${p.Y(y)}" r="22" fill="transparent"/>${U.dot(p.X(x),p.Y(y),'#dc9a45')}</g>`).join(''),'Five plants that you can move')+`<div class="stats" style="margin-top:10px"><div>Covariance<b>${U.num(k)}</b></div></div>`},
  html(K,s){const c=K.st(s),g=c.g||0;c.v??=DATA.map(q=>[...q]);return`<div id="mv">${this.pic(c.v)}</div>`+(g<2?`<p class="tag">${g?'Now bring the covariance close to 0, between −0.3 and 0.3.':'Drag the plants until the covariance is −1 or lower.'}</p>`:'')+(g?K.fb(1,g===1?'Now it’s negative':'Close to zero',g===1?'More light, fewer leaves: most rectangles are red and count minus.':'Green and red cancel each other out. Knowing the light no longer helps you to guess the leaves, at least not with a straight line.'):'')},
  mount(K,root,s){const c=K.st(s),box=root.querySelector('#mv'),p=plotXY();let end=0;const bind=()=>{const svg=box.querySelector('svg');U.drag(svg,p,.5,(i,x,y,dx,dy)=>{const q=c.v[i],r=v=>Math.round(v*2)/2,lim=(v,a,b)=>Math.max(a,Math.min(b,v)),nx=lim(r(x??q[0]+dx),.5,5.5),ny=lim(r(y??q[1]+dy),0,6);if(nx===q[0]&&ny===q[1])return;c.v[i]=[nx,ny];paint(i,dx!==undefined)});svg.addEventListener('pointerup',check);svg.addEventListener('keyup',check)},
    paint=(i,key)=>{const svg=box.querySelector('svg'),t=document.createElement('div');t.innerHTML=this.pic(c.v);svg.innerHTML=t.querySelector('svg').innerHTML;box.querySelector('.stats').replaceWith(t.querySelector('.stats'));if(key)svg.querySelector(`[data-p="${i}"]`).focus({preventScroll:true})},
    check=()=>{const g=c.g||0,k=U.cov(c.v.map(q=>q[0]),c.v.map(q=>q[1]));if(!end&&(g===0&&k<=-1||g===1&&Math.abs(k)<=.3)){end=1;c.g=g+1;K.redraw(c.g>1?'[data-a=next]':0)}};bind()}}},STEPS:[
{k:'intro',pic:'lamps',h:'Covariance',t:'<p>Five plants get 1, 2, 3, 4 and 5 hours of light. They have 2, 4, 5, 4 and 5 leaves.</p><p>More light seems to go with more leaves. Can you put this into one number?</p>',go:'Try it'},
{k:'boxes',pic:'lamps',h:'Each plant draws a rectangle',t:'<p>The dashed lines are the averages: 3 hours and 4 leaves. How far is each plant from both lines?</p>'},
{k:'move',pic:'lamps',h:'Move the plants yourself',t:'<p>Green rectangles count plus, red ones count minus. In the upper right and lower left, they are green.</p>'},
{k:'math',pic:'lamps',h:'The formula for the covariance',t:'<p>It tells you if two things go up and down together.</p>',
 f:`cov = ${fr(`${sy('S','Σ')}(${sy('x','x − x̄')})(${sy('y','y − ȳ')})`,sy('n','n − 1'))}`,
 y:{S:['Σ means “add them all up”','One product for each plant.'],x:['x − x̄ is the distance from the average light','Plus if a plant gets more light than average, minus if it gets less.'],y:['y − ȳ is the distance from the average leaves','Plus if a plant has more leaves than average, minus if it has fewer.'],n:['n − 1 is one less than the number of plants','The same as for the standard deviation. Here, it is 5 − 1 = 4.']},
 et:'Your five plants',ex:['Plant 1: (1 − 3) · (2 − 4) = (−2) · (−2) = 4','Plants 2, 3 and 4 sit on one of the lines, so they add 0.','Plant 5: (5 − 3) · (5 − 4) = 2 · 1 = 2','The sum: 4 + 0 + 0 + 0 + 2 = 6','cov = 6 / 4 = 1.5'],
 hood:['The variance is a covariance, too','What if you use the same variable twice? Then you get Σ(x − x̄)(x − x̄) / (n − 1), and that is the variance. So the variance is the covariance of a variable with itself. For the light, it is 10 / 4 = 2.5.']},
{k:'ask',id:'q1',name:'Read the sign',pic:'people',h:'The covariance of screen time and sleep is negative. What does that mean?',o:[
 ['Screens make people sleep badly',0,'That may be true, but a covariance can’t show what causes what. It only shows that the two go together.'],
 ['People with more screen time tend to sleep less',1,'One goes up while the other goes down.'],
 ['Screen time and sleep have nothing to do with each other',0,'Then the covariance would be close to 0.']],
 v:{pic:'lamps',h:'The covariance of height and shoe size is positive. What does that mean?',o:[
 ['Taller people tend to have larger feet',1,'Both go up together.'],
 ['Everyone who is taller has larger feet',0,'It is only a tendency. There are tall people with small feet.'],
 ['Taller people tend to have smaller feet',0,'Then the covariance would be negative.']]}},
{k:'ask',id:'q2',name:'Find plus and minus',pic:'lamps',h:'A plant has less light than average and fewer leaves than average. What does it add to the covariance?',o:[
 ['Something negative',0,'Both distances are negative, but minus times minus is plus.'],
 ['Nothing',0,'Only plants that sit on one of the average lines add nothing.'],
 ['Something positive',1,'Minus times minus is plus. This plant fits the pattern “both low”.']],
 v:{pic:'lamps',h:'A plant has more light than average, but fewer leaves. What does it add to the covariance?',o:[
 ['Something negative',1,'Plus times minus is minus. This plant goes against the pattern.'],
 ['Something positive',0,'One distance is positive and the other one negative. Their product is negative.'],
 ['Nothing',0,'Only plants that sit on one of the average lines add nothing.']]}},
{k:'ask',id:'q3',name:'Beware of the units',pic:'lamps',h:'You measure the light in minutes instead of hours. The covariance jumps from 1.5 to 90. What happened?',o:[
 ['The relation got 60 times stronger',0,'The plants haven’t changed at all. Only the unit has.'],
 ['Only the unit changed',1,'60 times larger numbers give a 60 times larger covariance. So you can’t tell from it how strong a relation is.'],
 ['There must be a mistake',0,'It’s correct: 1.5 · 60 = 90. The covariance depends on the unit.']],
 v:{pic:'people',h:'Someone tells you: “The covariance is 250.” Is that a strong relation?',o:[
 ['Yes, 250 is a lot',0,'In other units, the same data could give 0.25.'],
 ['No, it should be close to 1',0,'A covariance can be any number. You are thinking of the correlation, which comes later.'],
 ['You can’t tell from this number alone',1,'It depends on the units and on how much both things vary.']]}},
{k:'ask',id:'q4',name:'Understand zero',pic:'lamps',h:'The covariance of two variables is 0. What do you know?',o:[
 ['They have nothing to do with each other',0,'Careful! They could follow a curve: first up, then down. The covariance only sees straight lines.'],
 ['There is no straight-line relation between them',1,'There could still be a curve, so always look at the picture as well.'],
 ['They are equal',0,'If they were equal, both would go up and down together, and the covariance would be positive.']],
 v:{pic:'lamps',h:'What is the covariance of a variable with itself?',o:[
 ['Its variance',1,'Every distance is multiplied by itself, and that is how you get the variance.'],
 ['Always 0',0,'Every distance is multiplied by itself, so all products are 0 or larger.'],
 ['Always 1',0,'It depends on how much the variable varies. It is 1 only by chance.']]}}
],end:{h:'You know the covariance',t:'<p>The <strong>covariance</strong> is positive if two things go up together, and negative if one goes up while the other goes down. Its size depends on the units, so don’t read too much into it.</p>',
 paper:['Light and number of leaves covaried positively (cov = 1.50).','You rarely see a single covariance in a paper. You will soon see why: there is something handier.']}});

// ---------- The covariance matrix ----------
const L3=['Light','Leaves','Weeds'],COV=[LIGHT,LEAVES,WEEDS].map(a=>[LIGHT,LEAVES,WEEDS].map(b=>U.cov(a,b))),c2=v=>U.num(v,v*10%1?2:1);
const covTable=(cells,now)=>`<div class="book"><table><thead><tr><th><span></span></th>${L3.map(x=>`<th><span>${x}</span></th>`).join('')}</tr></thead><tbody>${L3.map((x,i)=>`<tr><th><span>${x}</span></th>${L3.map((_,j)=>`<td class="${now&&now[0]===i&&now[1]===j?'now':''}"><span>${cells(i,j)}</span></td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
const GAP=[[1,0],[1,1],[2,0],[2,1]];
LessonKit.add({id:'covmatrix',title:'The covariance matrix',scene:LessonKit.scene('weeds'),STEPS:[
{k:'intro',pic:'weeds',h:'The covariance matrix',t:'<p>You also count the weeds in each pot: 4, 2, 3, 1 and 0. Now every plant has three variables: light, leaves and weeds.</p><p>Three variables make three pairs. With ten variables, there would be 45. You need a tidy place for all these numbers.</p>',go:'Make a table'},
{k:'fill',pic:'weeds',h:'One table for everything',t:'<p>Each cell holds the covariance of its row and its column. Some are missing. Can you fill them in?</p>',
 show:(v,n)=>covTable((i,j)=>{const g=GAP.findIndex(q=>q[0]===i&&q[1]===j);return g<0||g<n?c2(COV[i][j]):'?'},GAP[n]),
 tasks:[{q:'Leaves with light. You already know light with leaves.',o:['−1.5','1.5','0'],a:'1.5',yes:'Light with leaves and leaves with light are the same thing.',no:'Look at the cell for light with leaves, in the first row. Does the order matter?'},{q:'Leaves with leaves. The squared distances add up to 6, and n − 1 is 4.',o:['1.5','−1.5','6'],a:'1.5',yes:'6 / 4 = 1.5. A variable with itself gives its <strong>variance</strong>.',no:'Divide the sum of 6 by 4. And remember: squared distances are never negative.'},{q:'Weeds with light',o:['2.25','2.5','−2.25'],a:'−2.25',yes:'The same as light with weeds: more light, fewer weeds.',no:'Look for light with weeds, in the first row. It’s the same pair.'},{q:'Weeds with leaves',o:['−1.25','1.25','1.5'],a:'−1.25',yes:'The same as leaves with weeds.',no:'Look for leaves with weeds, in the second row. It’s the same pair.'}],
 after:U.word('It’s a mirror image','The line from the upper left to the lower right is called the <strong>diagonal</strong>. It holds the variances. Everything below it repeats what is above.')},
{k:'math',pic:'weeds',h:'All at once, with matrices',t:'<p>You don’t have to work out every pair on its own. One multiplication gives you the whole table.</p>',
 f:`${sy('S','S')} = ${fr(`${sy('T','X<sub>c</sub><sup>T</sup>')} ${sy('X','X<sub>c</sub>')}`,sy('n','n − 1'))}`,
 y:{S:['S is the covariance matrix','One row and one column for each variable.'],T:['X<sub>c</sub><sup>T</sup> is the flipped matrix','Without the flip, the sizes wouldn’t fit together.'],X:['X<sub>c</sub> is your data, centered','“Centered” means that you take the average away from each number. So it holds the distances from the averages.'],n:['n − 1 is one less than the number of plants','You divide every number in the matrix by it.']},
 et:'Light and leaves of your five plants',ex:[`Take away the averages, 3 and 4: X<sub>c</sub> = ${mat([['−2','−2'],['−1',0],[0,1],[1,0],[2,1]])}`,`Flip and multiply. Row 1 times column 1: 4 + 1 + 0 + 1 + 4 = 10.`,'Row 1 times column 2: 4 + 0 + 0 + 0 + 2 = 6. These are the rectangles from the last lesson.',`X<sub>c</sub><sup>T</sup>X<sub>c</sub> = ${mat([[10,6],[6,6]])}`,`Divide by n − 1 = 4: S = ${mat([['2.5','1.5'],['1.5','1.5']])}`],
 hood:['Why does this table matter so much?','Many models in the later levels only need this table. They predict what the covariance matrix should look like and compare it with yours. You can forget the single plants and still fit the model.']},
{k:'ask',id:'q1',name:'Read the table',pic:'weeds',h:'What is the variance of the second variable?',t:eq(mat([[4,'−1'],['−1',9]])),o:[
 ['−1',0,'That is the covariance of the two variables. A variance can’t be negative.'],
 ['9',1,'Row 2, column 2. Variances are on the diagonal.'],
 ['4',0,'That is the variance of the first variable.']],
 v:{pic:'weeds',h:'What is the covariance of the two variables?',t:eq(mat([[5,2],[2,3]])),o:[
 ['5',0,'That is on the diagonal, so it is the variance of the first variable.'],
 ['3',0,'That is on the diagonal, so it is the variance of the second variable.'],
 ['2',1,'It’s next to the diagonal, and it appears twice.']]}},
{k:'ask',id:'q2',name:'Use the mirror',pic:'weeds',h:'Which of these can’t be a covariance matrix?',o:[
 [mat([[4,1],[2,9]]),1,'The two covariances are 1 and 2, but they belong to the same pair. They must be equal.'],
 [mat([[4,0],[0,9]]),0,'This one is fine. The two variables just don’t covary.'],
 [mat([[1,'−0.5'],['−0.5',1]]),0,'This one is fine. A covariance can be negative.']],
 v:{pic:'weeds',h:'In row 1, column 3 of a covariance matrix, you find 3.2. What is in row 3, column 1?',o:[
 ['−3.2',0,'The mirror doesn’t change the sign. It’s the same pair of variables.'],
 ['3.2',1,'It’s the same pair, only the other way round.'],
 ['You can’t know that',0,'You can. The upper half and the lower half mirror each other.']]}},
{k:'ask',id:'q3',name:'Count the numbers',pic:'people',h:'A questionnaire has 5 variables. How many different numbers does its covariance matrix hold?',o:[
 ['25',0,'The table has 25 cells, but many of them appear twice.'],
 ['10',0,'There are 10 pairs. Don’t forget the 5 variances.'],
 ['15',1,'10 pairs and 5 variances. The short way: 5 · 6 / 2 = 15. This number will be important in Level 4.']],
 v:{pic:'people',h:'And with 4 variables?',o:[
 ['10',1,'6 pairs and 4 variances. The short way: 4 · 5 / 2 = 10.'],
 ['16',0,'The table has 16 cells, but many of them appear twice.'],
 ['6',0,'There are 6 pairs. Don’t forget the 4 variances.']]}},
{k:'ask',id:'q4',name:'Spot a mistake',pic:'weeds',h:'You find a −2 on the diagonal of a covariance matrix. What does that mean?',o:[
 ['The variable goes down over time',0,'The diagonal says nothing about time. It holds the variances.'],
 ['Something went wrong',1,'The diagonal holds variances. They come from squares, so they can’t be negative.'],
 ['The variable is negatively related to the others',0,'That would show next to the diagonal, not on it.']],
 v:{pic:'weeds',h:'Next to the diagonal, all numbers are 0. What does that mean?',o:[
 ['The variables don’t vary',0,'For that, the numbers on the diagonal would have to be 0.'],
 ['Something went wrong',0,'It’s rare in real data, but possible.'],
 ['No two variables are related in a straight line',1,'All covariances are 0. The variables can still vary, each on its own.']]}}
],end:{h:'You know the most important table',t:'<p>The <strong>covariance matrix</strong> holds all variances (on the diagonal) and all covariances (next to it). Its lower half mirrors the upper half.</p>',
 paper:['The models were fitted to the covariance matrix.','The authors didn’t need every single person, only this one table. You will do the same in Level 4.']}});

// ---------- Correlation ----------
const CLOUDS=[[.9,[[8.5,6.4],[3.8,3.5],[7.6,7.5],[4,5.5],[8.4,9.8],[3.3,3.3],[5,5.3],[5.2,5],[2.2,1.4],[8,8],[3.3,2.9],[3.8,4],[5.2,5.8],[7.8,7.5],[4.8,5.7],[10.2,9.2],[6.3,6.2],[5.8,5.9],[7.2,5.5],[6.1,6.6],[4.3,4.8],[5.3,6.7],[6.7,6.5],[9.4,9.9],[6.8,7.4],[7.2,5.7]]],
 [-.6,[[2.8,8.3],[3.6,8.3],[3.5,5.5],[5.5,8.8],[1.7,8.1],[5.8,3.4],[4.3,7.4],[8,7],[8.1,4.2],[8.9,6.5],[7.7,7.3],[6.1,5.1],[7.9,1.7],[9.2,2.5],[4.9,8.7],[7.4,4.3],[6.1,4.2],[9,2.5],[4.6,7.3],[5.6,6.6],[6.9,6.9],[6.7,7.2],[3,7.1],[6.9,5.5],[6,4.8],[5.7,6.6]]],
 [0,[[7,6.9],[4.3,2.2],[3.4,7.4],[1.2,4.8],[5.3,7.6],[7.9,5.4],[6,3.5],[6.7,5.5],[7.6,3.3],[4.5,8.2],[10.2,5.1],[4.5,7.8],[6.5,3.2],[10.3,8.8],[5.7,5.1],[6.1,8.8],[5.1,7.7],[6.5,3.2],[2.5,6.9],[4.9,4.7],[8.6,6.3],[6.3,8.9],[5.5,7.3],[6.5,8],[6.6,3.1],[6.2,6.2]]],
 [.4,[[6.3,6.3],[8.4,10.2],[2.4,3.8],[8.8,7.3],[5.6,7.2],[4.2,3.6],[4.2,2.8],[3.7,8.5],[5.3,7.3],[7.2,5.6],[6.7,7],[6.8,4.2],[2.6,6.4],[2.8,4.2],[8.5,6.6],[7.5,8.6],[9.7,5.3],[7.9,8.3],[3.8,3.2],[8,5.3],[6.8,2.5],[6.1,5.7],[4.2,6.1],[5.7,5.4],[5.4,5.2],[7.3,9.5]]]];
const gv=v=>Math.abs(v)<.05?'0':U.num(v,1,Math.abs(v)>.95);
const cloud=(v,say,o={})=>{const p=U.plot({x:[0,12],y:[0,12],h:o.h||210,w:o.w});return p.svg(v.map(([x,y],i)=>U.dot(p.X(x),p.Y(y),o.col?.(i)||'#6f8a3a',o.a?.(i)||'')).join(''),say)};
LessonKit.add({id:'correlation',title:'Correlation',scene:LessonKit.scene('meadow'),custom:{
 units:{ok:(K,s)=>K.st(s).seen>1,
  html(K,s){const c=K.st(s),m=c.m||0;return`<div class="chips" role="group" aria-label="Unit of the light"><button type="button" class="chip" data-m="0" aria-pressed="${!m}">Light in hours</button><button type="button" class="chip" data-m="1" aria-pressed="${!!m}">Light in minutes</button></div>`
   +eq(mat(LIGHT.map((x,i)=>[m?x*60:x,LEAVES[i]])))+`<div class="stats"><div>Covariance<b>${m?'90':'1.5'}</b></div><div>Correlation<b>.77</b></div></div>`+(c.seen>1?K.fb(1,'Only one of them jumped','The covariance follows the unit. The correlation stays, because it divides the units away.'):'<p class="tag">Switch to minutes. What changes?</p>')},
  click(K,d,s){if(d.m===undefined)return;const c=K.st(s);c.m=+d.m;c.seen=d.m==='1'?2:c.seen||0;return`[data-m="${d.m}"]`}},
 guess:{ok:(K,s)=>(K.st(s).n||0)>=CLOUDS.length,
  html(K,s){const c=K.st(s),n=c.n||0,sh=c.show,i=Math.min(CLOUDS.length-1,n-(sh?1:0)),[r,v]=CLOUDS[i];c.g??=0;const off=Math.abs(c.g-r);
   return`<p class="tag">Cloud ${i+1} of ${CLOUDS.length}</p>`+cloud(v,'A cloud of 26 plants')+(sh?K.fb(off<.25,off<.05?'Spot on!':off<.25?'Close!':'A bit off',`Your guess: ${gv(c.g)}. The correlation is <strong>${gv(r)}</strong>. ${['The plants rise in a narrow band, so it is strong.','The band falls and is quite wide.','No direction at all. A round cloud means a correlation near 0.','You can see that it rises a little, but there are many exceptions.'][i]}`)+(n<CLOUDS.length?'<div class="chips"><button type="button" class="chip" data-new="1">Next cloud</button></div>':''):
   `<label class="sl" for="gs"><span>Your guess <b id="gv">${gv(c.g)}</b></span><input type="range" id="gs" min="-1" max="1" step="0.1" value="${c.g}"></label><div class="chips"><button type="button" class="chip" data-tell="1">Check my guess</button></div>`)},
  mount(K,root,s){const b=root.querySelector('#gs');b?.addEventListener('input',()=>{K.st(s).g=+b.value;root.querySelector('#gv').textContent=gv(+b.value)})},
  click(K,d,s){const c=K.st(s);if(d.tell){c.show=1;c.n=(c.n||0)+1;return c.n<CLOUDS.length?'[data-new]':0}if(d.new){c.show=0;c.g=0;return'#gs'}}}},STEPS:[
{k:'intro',pic:'meadow',h:'Correlation',t:'<p>A covariance of 1.5: is that a lot? If you measure the light in minutes, the same plants give you 90. That’s not very helpful.</p><p>You need a number that doesn’t care about units. So you can compare plants with people, and hours with points.</p>',go:'Show me'},
{k:'units',pic:'meadow',h:'Hours or minutes?',t:'<p>These are your five plants again: light on the left, leaves on the right.</p>'},
{k:'guess',pic:'meadow',h:'Guess the correlation',t:'<p>The correlation always lies between −1 and 1. At 1, all plants sit on one rising line. At −1, the line falls. At 0, there is no direction.</p>'},
{k:'math',pic:'meadow',h:'The formula for the correlation',t:'<p>Take the covariance and divide it by both standard deviations. The units cancel out.</p>',
 f:`${sy('r','r')} = ${fr(sy('c','cov'),`${sy('x','SD<sub>x</sub>')} · ${sy('y','SD<sub>y</sub>')}`)}`,
 y:{r:['r is the correlation','Its full name is Pearson’s correlation. It always lies between −1 and 1.'],c:['cov is the covariance','It has the right sign, but it depends on the units.'],x:['SD<sub>x</sub> is the standard deviation of x','Here, it is the SD of the light, in hours or in minutes.'],y:['SD<sub>y</sub> is the standard deviation of y','Here, it is the SD of the leaves.']},
 et:'Your five plants',ex:[`From the covariance matrix ${mat([['2.5','1.5'],['1.5','1.5']])}, you know both variances and the covariance.`,'SD of the light: √2.5 = 1.58','SD of the leaves: √1.5 = 1.22','Both together: 1.58 · 1.22 = 1.94','r = 1.5 / 1.94 = .77'],
 hood:['Another way to see it','Turn all values into z-scores first. Then the correlation is just the covariance of the z-scores. z-scores have no units, so the correlation has none either.']},
{k:'ask',id:'q1',name:'Compare the strength',pic:'meadow',h:'Which correlation is the strongest?',o:[
 ['r = .50',0,'There is one that is further away from 0. The minus only tells you the direction.'],
 ['r = −.80',1,'It is the furthest from 0. The minus only says that the line falls.'],
 ['r = .10',0,'This one is close to 0, so it is the weakest.']],
 v:{pic:'meadow',h:'Someone finds r = 1.3. What do you say?',o:[
 ['That’s a very strong relation',0,'It can’t be. A correlation is never larger than 1.'],
 ['That’s common in large samples',0,'The size of the sample doesn’t matter. A correlation is never larger than 1.'],
 ['There must be a mistake',1,'A correlation always lies between −1 and 1.']]}},
{k:'ask',id:'q2',name:'Say what r means',pic:'people',h:'In a study with 500 students, sleep and mood correlate with r = .30. What does that mean?',o:[
 ['30% of the students sleep well',0,'r is not a percentage of people.'],
 ['Students who sleep more tend to be in a better mood, but there are many exceptions',1,'A tendency with many exceptions. In psychology, correlations of this size are quite common.'],
 ['Sleep improves the mood by 30%',0,'r doesn’t tell you how much something improves, or what causes what.']],
 v:{pic:'people',h:'Age and reaction time correlate with r = .60. What does that mean?',o:[
 ['Older people tend to need more time to react',1,'Both go up together. It’s a tendency, not a rule for everyone.'],
 ['Older people tend to react faster',0,'r is positive, so more years go with more time. More time means slower.'],
 ['60% of older people react slowly',0,'r is not a percentage of people.']]}},
{k:'ask',id:'q3',name:'Change the units',pic:'meadow',h:'You measure people’s height in inches instead of centimeters. What happens to its correlation with weight?',o:[
 ['It gets smaller, because inches give smaller numbers',0,'That happens to the covariance. The correlation divides the units away.'],
 ['It gets larger',0,'The people haven’t changed, and the correlation doesn’t care about units.'],
 ['Nothing',1,'The correlation has no units.']],
 v:{pic:'people',h:'A teacher gives everyone 10 extra points. What happens to the correlation of points and hours of study?',o:[
 ['It stays the same',1,'Everyone moves up by the same amount, so all distances from the average stay the same.'],
 ['It goes up',0,'The average goes up, but the distances from the average don’t change.'],
 ['It goes up by .10',0,'Extra points for everyone don’t change who is above or below the average.']]}},
{k:'ask',id:'q4',name:'Don’t jump to causes',pic:'people',h:'On days when people buy more ice cream, more people get a sunburn, r = .80. What is the best explanation?',o:[
 ['Ice cream causes sunburn',0,'A strong correlation can’t show that. Look for something that could drive both.'],
 ['Sunny days bring both',1,'A third variable drives both. You will learn more about this in Level 4.'],
 ['It’s only luck',0,'With r = .80 over many days, luck is unlikely. But there is a third variable behind it.']],
 v:{pic:'people',h:'In a primary school, children with larger feet read better, r = .70. What is the best explanation?',o:[
 ['Large feet help with reading',0,'A strong correlation can’t show that. Think of what makes both feet and skills grow.'],
 ['Reading makes the feet grow',0,'It would be nice, but no. Something else drives both.'],
 ['Older children have larger feet and read better',1,'Age drives both. Among children of the same age, the correlation would almost disappear.']]}}
],end:{h:'You can read a correlation',t:'<p>The <strong>correlation</strong> r is a covariance without units. It lies between −1 and 1. The sign shows the direction, and the distance from 0 shows how strong it is. It never shows what causes what.</p>',
 paper:['Sleep and mood were positively correlated, r(498) = .30, p &lt; .001.','The 498 is the number of people minus 2, so 500 people took part. Then come the correlation and its p-value.']}});

// ---------- When correlations fool you ----------
const GARDENS=[['A','clean',[[1.5,5.5],[2,2],[3.5,5],[3.5,3],[4,6],[5,4.5],[5.5,6],[6,3.5],[7,5.5],[7.5,5.5],[8,10],[9.5,10.5],[10.5,5.5],[11,11]]],
 ['B','curve',[[1.5,.5],[2,2.5],[3,4.5],[3.5,6],[4,7],[5,8],[5.5,9],[6.5,9.5],[6.5,10],[7.5,10],[8.5,10],[9.5,9],[10.5,8.5],[11,6.8]]],
 ['C','odd',[[2.5,3],[4.5,5],[3.5,5.5],[3,4],[5,2.5],[5,4],[3,5],[2,5.5],[2.5,1.5],[2.5,2],[2,4.5],[4,1],[4.5,5.5],[11,11]]],
 ['D','groups',[[1.5,5],[1,3],[1.5,2],[3.5,2],[4,5],[1.5,6],[3,6],[9,6.5],[9.5,7.5],[10.5,9.5],[9,5.5],[7,8],[8.5,8.5],[9.5,5.5]]]];
const RR=v=>U.r(v.map(q=>q[0]),v.map(q=>q[1])),ODD=GARDENS[2][2];
LessonKit.add({id:'fooled',title:'When correlations fool you',scene:LessonKit.scene('lens'),custom:{
 match:{ok:(K,s)=>(K.st(s).n||0)>3,W:['A straight band','A curve','One odd plant','Two groups'],
  Y:['The plants rise in a band. Here, .70 describes the picture well.','First up fast, then flat, then down. One straight line can’t describe this.','Without the giant in the corner, there would be no pattern at all.','Inside each group, there is no pattern. The correlation only comes from the gap between the groups.'],
  X:['Is there a bend, a loner or a gap? If not, it is just a band.','Follow the plants from left to right. Do they keep rising?','Look at the upper right corner. Who is standing there?','Look at the middle of the picture. Is anyone there?'],
  html(K,s){const c=K.st(s),n=c.n||0,sh=c.show,i=n-(sh?1:0),g=GARDENS[i];return(i<4&&!(n>3&&!sh)?`<p class="tag">Garden ${g[0]}: r = ${U.num(RR(g[2]),2,false)}</p>${cloud(g[2],'14 plants')}`:'')+(sh?'':`<div class="chips">${this.W.map((w,j)=>`<button type="button" class="chip" data-w="${j}">${w}</button>`).join('')}</div>`)+(c.say?K.fb(c.say[0],c.say[0]?this.W[i]:'Not quite',c.say[1]):'')+(sh&&n<4?'<div class="chips"><button type="button" class="chip" data-new="1">Next garden</button></div>':'')+(n>3?`<div class="bins">${GARDENS.map((q,j)=>`<div><b>${q[0]}: r = .70</b>${this.W[j]}</div>`).join('')}</div>`:'')},
  click(K,d,s){const c=K.st(s),n=c.n||0;if(d.new){c.show=0;c.say=0;return'[data-w]'}if(d.w===undefined)return;const ok=+d.w===n;c.say=[ok,ok?this.Y[n]:this.X[n]];if(ok){c.n=n+1;c.show=1}return ok?n<3?'[data-new]':0:`[data-w="${d.w}"]`}},
 dig:{ok:(K,s)=>!!K.st(s).won,
  html(K,s){const c=K.st(s),o=c.o||[],v=ODD.filter((_,i)=>!o.includes(i)),p=U.plot({x:[0,12],y:[0,12],h:210});return p.svg(ODD.map(([x,y],i)=>`<g data-tap="${i}" role="button" tabindex="0" aria-pressed="${o.includes(i)}" aria-label="Plant at ${x}, ${y}" style="cursor:pointer"><rect x="${p.X(x)-13}" y="${p.Y(y)-13}" width="26" height="26" fill="transparent"/><g opacity="${o.includes(i)?.2:1}">${U.dot(p.X(x),p.Y(y),'#dc9a45')}</g></g>`).join(''),'Garden C with 14 plants. Tap one to take it out or put it back.')
   +`<div class="stats"><div>Plants<b>${v.length}</b></div><div>Correlation<b>${v.length>2?U.num(RR(v),2,false):'–'}</b></div></div>`+(c.won?K.fb(1,'You found it','One single plant made the whole correlation. Without it, r is close to 0.'):'<p class="tag">Take out the one plant that makes the correlation. Tap a plant again to put it back.</p>')},
  mount(K,root,s){const go=i=>{const c=K.st(s),o=c.o||[];c.o=o.includes(i)?o.filter(v=>v!==i):[...o,i];if(c.o.length===1&&c.o[0]===13)c.won=1;K.redraw(c.won?'[data-a=next]':`[data-tap="${i}"]`)};root.querySelectorAll('[data-tap]').forEach(g=>{g.addEventListener('click',()=>go(+g.dataset.tap));g.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();go(+g.dataset.tap)}})})}}},STEPS:[
{k:'intro',pic:'lens',h:'When correlations fool you',t:'<p>Four gardeners measure light and height, and all four find the same correlation: r = .70.</p><p>“So our gardens are alike,” they say. Are they? Take your magnifying glass.</p>',go:'Look closely'},
{k:'match',pic:'lens',h:'Four gardens, one number',t:'<p>What do you see in each picture?</p>'},
{k:'dig',pic:'lens',h:'Who makes the correlation?',t:'<p>This is garden C. Which plant is behind its correlation?</p>'},
{k:'math',pic:'lens',h:'A way out: use ranks',t:'<p>If a pattern keeps rising but bends, or if one value is extreme, you can correlate the <strong>ranks</strong> instead of the values. This is called Spearman’s correlation.</p>',
 f:`${sy('r','r<sub>s</sub>')} = ${sy('c','r')} of the ${sy('k','ranks')}`,
 y:{r:['r<sub>s</sub> is Spearman’s correlation','The small s stands for Spearman. You read it like the normal correlation, between −1 and 1.'],c:['r is the correlation you already know','The formula stays the same. Only the numbers you put in are different.'],k:['Ranks are places in an order','The smallest value gets 1, the next one 2, and so on. How big the gaps are no longer matters.']},
 et:'Five plants that double their height',ex:['Light: 1, 2, 3, 4 and 5 hours. Height: 1, 2, 4, 8 and 16 cm.','More light always means a taller plant, but the line bends. So the normal correlation is only r = .93.','Ranks of the light: 1, 2, 3, 4, 5. Ranks of the height: 1, 2, 3, 4, 5.','The ranks match perfectly, so r<sub>s</sub> = 1.'],
 hood:['Ranks can’t fix everything','Garden B first rises and then falls. Ranks don’t help there, because “more light, taller plant” isn’t true all the way. For such a curve, you need a model that can bend. And for two mixed groups, look at each group on its own.']},
{k:'ask',id:'q1',name:'Take the first step',pic:'lens',h:'You find a correlation of r = .02. What do you do first?',o:[
 ['Write that the two have nothing to do with each other',0,'Not yet. A curve that goes up and then down can also give a correlation near 0.'],
 ['Look at the picture',1,'A curve, a loner or two groups can hide a pattern. The picture shows you.'],
 ['Collect data until the correlation is larger',0,'That would be cheating. First find out what your data look like.']],
 v:{pic:'lens',h:'You find a strong correlation of r = .85. Do you still need to look at the picture?',o:[
 ['No, a strong correlation speaks for itself',0,'One odd plant can create a strong correlation all alone.'],
 ['Only if the sample is small',0,'Curves and mixed groups can fool you in large samples, too.'],
 ['Yes, one odd value or two groups could be behind it',1,'The number is the same, whatever creates it. Only the picture shows you.']]}},
{k:'ask',id:'q2',name:'Notice mixed groups',pic:'people',h:'Among cats and elephants together, heavier animals live longer, r = .90. Among cats alone, r = .05. What is going on?',o:[
 ['The gap between the two groups creates the correlation',1,'Elephants are heavier and live longer. Inside each group, weight tells you almost nothing.'],
 ['Heavier cats live longer',0,'Among cats alone, the correlation is close to 0.'],
 ['One of the numbers must be wrong',0,'Both can be right. They answer different questions.']],
 v:{pic:'people',h:'In every class, students who study more get better grades. In the whole school, it looks the other way round. How can that be?',o:[
 ['That’s impossible',0,'It’s surprising, but it happens. It is even famous: people call it Simpson’s paradox.'],
 ['Hard classes make students study more and still give lower grades',1,'The classes differ in both things. That can turn the whole picture around. In Level 5, you will learn to pull the two apart.'],
 ['The students made mistakes in the survey',0,'You don’t need mistakes to explain it. Think of how the classes differ.']]}},
{k:'ask',id:'q3',name:'Choose ranks',pic:'lens',h:'When do ranks help?',o:[
 ['When the pattern first rises and then falls',0,'Then “more is more” isn’t true all the way, not even for ranks.'],
 ['When there are two mixed groups',0,'Ranks would still mix the groups. Look at each group on its own.'],
 ['When the pattern keeps rising, but bends',1,'Ranks only care about the order, so the bend no longer matters.']],
 v:{pic:'people',h:'One person in your study earns 100 times as much as the others. What happens if you use ranks?',o:[
 ['The person just gets the highest rank',1,'100 times as much or 2 times as much: it’s the top rank either way. So one extreme value can’t take over.'],
 ['The person is removed',0,'Nobody gets removed. The person keeps a rank like everyone else.'],
 ['Nothing changes',0,'It changes a lot: the huge gap to the others disappears.']]}},
{k:'ask',id:'q4',name:'Treat odd values fairly',pic:'lens',h:'One odd plant makes your whole correlation. What do you do?',o:[
 ['Delete it and say nothing',0,'Then nobody can check your decision. Odd values are sometimes the most interesting ones.'],
 ['Keep it and say nothing',0,'Then your readers believe in a pattern that hangs on one single plant.'],
 ['Check it, and report the result with and without it',1,'First check for typing mistakes. If the value is real, show both results, so that everyone can judge.']],
 v:{pic:'lens',h:'You find a plant that is 900 cm tall. All others are between 80 and 120 cm. What is the best first step?',o:[
 ['Delete it at once',0,'Maybe it has to go, but first find out what happened.'],
 ['Look it up in your notes',1,'It may be a typing mistake for 90 cm. If you can check it, you don’t have to guess.'],
 ['Replace it with the average',0,'That would make up a value. First find out what happened.']]}}
],end:{h:'You don’t trust numbers blindly',t:'<p>Very different pictures can have the same correlation. Watch out for <strong>curves</strong>, <strong>odd values</strong> and <strong>mixed groups</strong>. So always look at the picture before you believe the number.</p>',
 paper:['Because of one extreme value, we report Spearman’s rank correlation, r<sub>s</sub> = .41.','The authors looked at their data first, and they tell you why they chose ranks.']}});
})();
