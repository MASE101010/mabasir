Object.assign(globalThis,require('./www/catalog.js'),require('./www/recipes.js'),require('./www/nutrition.js'));require('./www/recipes_more.js');try{Object.assign(globalThis,require('./www/photos.js'))}catch(e){}const E=require('./www/engine.js');
const pick=(a,n)=>a.slice().sort(()=>Math.random()-.5).slice(0,n);const ri=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
let over=0,empty=0,relaxed=0,N=1500,bad=0,t=0,mx=0,dup=0;
const basics=Object.keys(ING).filter(k=>ING[k].b);
for(let z=0;z<N;z++){
 const p={kosher:Math.random()<.6,chain:'x',adults:ri(1,6),kids:ri(0,6),kid:true,diet:pick(['any','any','vegetarian','vegan','pescatarian'],1)[0],prio:pick(['protein','lowcarb','fiber'],ri(0,1)),style:pick(['quick','soup'],ri(0,2)),allergy:pick('DEGPNSTF'.split(''),pick([0,0,1,2],1)[0]),avoid:pick(['eggplant','tofu','onion','mushroom','fish'],ri(0,2)),love:pick(['pasta','chicken'],ri(0,2)),spice:ri(0,3),time:pick([30,45,60,999],1)[0],eq:pick([['stove'],['stove','oven'],['stove','oven','microwave','blender']],1)[0],cuis:pick(['italian','asian'],ri(0,2)),pantry:pick([basics,[]],1)[0],low:Math.random()<.3};
 const n=ri(1,7),r=E.range(p,n),b=ri(r.lo/10,r.hi/10)*10;const s=Date.now();const o=E.plan(p,n,b,{});const d=Date.now()-s;t+=d;mx=Math.max(mx,d);
 if(!o.ids.length){empty++;continue}
 if(o.ids.length!==n)bad++;if(o.relaxed)relaxed++;if(new Set(o.ids).size<n)dup++;
 for(const id of o.ids){const x=E.RB[id];if(!E.hardOk(x,p,o.relaxed))bad++;
  // בדיקת אלרגנים בלתי תלויה
  for(const [i] of x.i)for(const a of p.allergy)if(ING[i].f.includes(a)){bad++;console.log('ALLERGEN',id,i,a)}
  if(p.kosher&&(x.mix||(x.i.some(([i])=>ING[i].cat==='meat'&&!ING[i].f.includes('F'))&&x.i.some(([i])=>ING[i].f.includes('D'))))){bad++;console.log('KOSHERPLAN',id)}
  if(p.diet==='vegan'&&x.i.some(([i])=>/[DEF]/.test(ING[i].f)||ING[i].cat==='meat'||i==='honey')){bad++;console.log('VEGAN',id)}}
 const c=E.cart(o.ids.map(id=>({id,mult:E.portions(p)/4})),p.pantry,'x',null);if(Math.abs(c.items.reduce((a,i)=>a+i.cost,0)-c.total)>.02)bad++;if(c.total>b)over++;
}
// ללא ערבוב בשר וחלב
for(const r of E.REC)if((r.k==='meat'||r.k==='chicken'||r.av.beef||r.av.chicken)&&!!r.al.D!==!!r.mix){bad++;console.log('KOSHER',r.id)}
for(const r of E.REC){const k=r.i.map(x=>ING[x[0]]);const m=k.some(g=>g.cat==='meat'&&!g.f.includes('F'));if(m!==(r.k==='meat'||r.k==='chicken')){bad++;console.log('KIND',r.id)}if(r.al.D&&r.k!=='dairy'&&r.k!=='fish'&&!r.mix){bad++;console.log('DAIRY?',r.id)}if(!r.al.D&&r.k==='dairy'){bad++;console.log('NOTDAIRY',r.id)}if(r.al.F&&r.k!=='fish'){bad++;console.log('FISH',r.id)}
 for(const q of [.15,.25,1,2.5])for(const [i,a] of r.i){const s=E.qty(i,a*q);if(/NaN|undefined/.test(s)||!s||/^0/.test(s)){bad++;console.log('QTY',r.id,i,s)}}}
console.log({N,bad,over,empty,relaxed,dup,avg:(t/N).toFixed(1)+'ms',mx});
const p={chain:'x',adults:2,kids:3,kid:true,diet:'any',prio:[],style:[],allergy:[],avoid:[],love:[],spice:1,time:60,eq:['stove','oven','microwave'],cuis:[],pantry:basics,low:false};
for(const b of [150,250,400]){const o=E.plan(p,5,b);console.log(b,o.cost,o.ids.join(' '))}
for(const id of ['shakshuka','goulash','arroz'])console.log(id,E.RB[id].i.map(([i,a])=>ING[i].name+' '+E.qty(i,a)).join(', '));
console.log('vegan',E.REC.filter(r=>r.vegan).length,'veg',E.REC.filter(r=>r.veg).length,'noG',E.REC.filter(r=>!r.al.G).map(r=>r.id).join());
