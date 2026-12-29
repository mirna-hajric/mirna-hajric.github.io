// Copies of a greenhouse that people can keep or carry to another device. read() accepts nothing it does not recognize.
window.SAVE=(()=>{
const num=(v,lo,hi,d)=>typeof v==='number'&&isFinite(v)?Math.min(hi,Math.max(lo,v)):d,int=(v,lo,hi,d)=>Math.round(num(v,lo,hi,d)),obj=v=>v&&typeof v==='object'&&!Array.isArray(v)?v:{};
const tame=(v,n=0)=>typeof v==='string'?!/[<>&"]/.test(v)&&v.length<400:v===null||typeof v==='number'||typeof v==='boolean'?true:n<8&&typeof v==='object'&&Object.entries(v).every(([k,x])=>tame(k)&&tame(x,n+1));
const text=S=>JSON.stringify({app:'stats-greenhouse',format:1,saved:new Date().toISOString(),data:S});
function read(t){let j;try{j=JSON.parse(String(t).trim())}catch{return null}
 const d=j?.app==='stats-greenhouse'?j.data:null;if(!d||typeof d!=='object'||!d.look||!d.paid||!Array.isArray(d.placed))return null;
 const now=Date.now(),L=PIXEL.SLOTS,plantTime=w=>int(w,now-400*864e5,now,now);
 const out={v:1,rev:int(d.rev,0,1e9,0),made:true,name:typeof d.name==='string'?d.name.trim().slice(0,16):'',look:{dyes:{}},paid:{},items:{},wear:{},level:int(d.level,0,2,0),gift:int(d.gift,0,1000,0),tut:d.tut?1:0,placed:[],stash:{},prog:{}};
 for(const k of Object.keys(d.paid).slice(0,5000))if(/^[\w\-\/]{1,80}$/.test(k)&&k!=='__proto__'){const n=int(d.paid[k],0,200,0);if(n)out.paid[k]=n}
 for(const k of Object.keys(obj(d.wear))){const[s,i]=k.split(':');if(Object.hasOwn(L,s)&&L[s].opts[i]?.price)out.wear[s+':'+ +i]=1}
 for(const s of Object.keys(L)){const i=int(d.look[s],0,L[s].opts.length-1,PIXEL.START[s]??0);out.look[s]=L[s].opts[i].price&&!out.wear[s+':'+i]?PIXEL.START[s]??0:i;const y=obj(d.look.dyes)[s];if(Number.isInteger(y)&&PIXEL.DYES[y])out.look.dyes[s]=y}
 for(const k of Object.keys(obj(d.items)))if(Object.hasOwn(ITEMS,k)){const n=int(d.items[k],0,99,0);if(n)out.items[k]=n}
 const count={};let u=1;const renum={};
 for(const p of d.placed.slice(0,600)){if(!p||!Object.hasOwn(ITEMS,p.id)||(count[p.id]=(count[p.id]||0)+1)>(out.items[p.id]||0))continue;renum[p.u]=u;out.placed.push({u:u++,id:p.id,x:int(p.x,-200,200,0),y:int(p.y,-100,60,10),on:p.on!==false,f:!!p.f,full:!!p.full,gift:!!p.gift,e:num(p.e,-1e6,1e6,0),w:p.w?plantTime(p.w):0,on2:p.on2})}
 for(const p of out.placed)if(renum[p.on2])p.on2=renum[p.on2];else delete p.on2;
 for(const k of Object.keys(obj(d.stash)))if(Object.hasOwn(ITEMS,k)&&Array.isArray(d.stash[k]))out.stash[k]=d.stash[k].slice(0,99).map(p=>({e:num(p?.e,-1e6,1e6,0),full:!!p?.full,gift:!!p?.gift,f:!!p?.f,on:p?.on!==false,age:num(p?.age,0,400*864e5,0)}));
 for(const k of Object.keys(obj(d.prog)))if(window.LESSONS&&Object.hasOwn(LESSONS,k)&&tame(d.prog[k]))out.prog[k]=d.prog[k];
 out.uid=u;return out}
return{text,read}})();
