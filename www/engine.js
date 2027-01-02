/* המנוע: סינון מתכונים, סל קניות, תכנון לפי תקציב. בלי DOM, כדי שאפשר יהיה לבדוק אוטומטית. */
(function(root){
var ING=root.ING, R_RAW=root.R_RAW, PH=root.PHOTOS||{};
/* תמונה רק אם היא באמת של המנה. אין התאמה: מחרוזת ריקה, והמתכון מוצג בלי תמונה */
function photo(r){var l=PH[r.id];if(!l)return '';var h=0;for(var i=0;i<r.id.length;i++)h=(h*31+r.id.charCodeAt(i))>>>0;return l[h%l.length]}
var REC=R_RAW.map(function(r){
  var al={},av={};
  r.i.forEach(function(x){var g=ING[x[0]];g.f.split('').forEach(function(f){al[f]=1});if(g.a)av[g.a]=1});
  if(r.k==='meat')av.redmeat=1;
  var has=function(id){return r.i.some(function(x){return x[0]===id})};
  var veg=r.k==='parve'||r.k==='dairy';
  var pr=[];if(r.n[1]>=30)pr.push('protein');if(r.n[2]<=45)pr.push('lowcarb');if(r.n[0]<=450)pr.push('lowcal');if(r.n[3]<=14)pr.push('lowfat');
  if(r.i.some(function(x){return ING[x[0]].a==='beans'&&x[1]>=100}))pr.push('fiber');
  if(r.s.length<=5&&r.i.length<=11)pr.push('easy');
  var lv=[];['chicken','beef','fish'].forEach(function(k){if(av[k])lv.push(k)});
  if(has('egg')&&r.i.some(function(x){return x[0]==='egg'&&x[1]>=4}))lv.push('eggs');
  if(av.tofu)lv.push('tofu');if(av.beans)lv.push('beans');if(has('pasta')||has('lasagna')||has('gnocchi'))lv.push('pasta');
  if(/soup/.test(r.st))lv.push('soup');if(/sandwich/.test(r.st))lv.push('sandwich');if(has('rice')||has('arborio')||has('couscous')||has('ptitim'))lv.push('grain');if(has('lettuce')||(has('tomato')&&has('cucumber')))lv.push('salad');if(al.D&&(has('yellowcheese')||has('mozzarella')||has('parmesan')||has('feta')))lv.push('cheese');
  return Object.assign({},r,{al:al,av:av,veg:veg,vegan:r.k==='parve'&&!al.E&&!al.D&&!al.F&&!has('honey'),pesc:veg||r.k==='fish',pr:pr,lv:lv,sty:r.st.split(' '),img:photo(r),fam:r.fam||r.id,base:r.ph||r.id});
});
var RB={};REC.forEach(function(r){RB[r.id]=r});

function eqOk(r,have){return r.eq.split('|').some(function(a){return a.split('+').every(function(e){return have.indexOf(e)>=0})})}
function hardOk(r,p,ignoreSoft){
  if(r.mix&&p.kosher!==false)return false;
  if(p.diet==='vegetarian'&&!r.veg)return false;
  if(p.diet==='vegan'&&!r.vegan)return false;
  if(p.diet==='pescatarian'&&!r.pesc)return false;
  if(p.allergy.some(function(a){return r.al[a]}))return false;
  if(p.avoid.some(function(a){return r.av[a]}))return false;
  if(ignoreSoft)return true;
  if(r.m>p.time)return false;
  if(r.sp>p.spice+(p.spice>0?1:0))return false;
  return eqOk(r,p.eq);
}
function people(p){return p.adults+p.kids}
function portions(p){return p.adults+p.kids*.6}

/* מחירים: קודם מחיר חי של הרשת, אחרת הערכה */
function price(id,chain,live){
  var g=ING[id],c=live&&live.chains&&live.chains[chain],e=c&&c.items&&c.items[id];
  if(e&&e.p>0&&e.s>0)return {p:e.p,s:e.s,w:!!e.w,n:e.n||'',live:true};
  return {p:g.price,s:g.size,w:g.w,n:'',live:false};
}
function buy(id,amt,pr){ // כמה קונים בפועל
  var g=ING[id];
  if(pr.w){var step=g.u||(g.cat==='meat'?100:50),q=Math.max(1,Math.ceil(amt/step-.08))*step;return {q:q,packs:0,cost:Math.round(q/1000*pr.p*100)/100}}
  var k=Math.max(1,Math.ceil(amt/pr.s-.06));return {q:k*pr.s,packs:k,cost:Math.round(k*pr.p*100)/100};
}
function cart(meals,pantry,chain,live){
  var need={};
  meals.forEach(function(m){var r=RB[m.id];if(!r)return;r.i.forEach(function(x){need[x[0]]=(need[x[0]]||0)+x[1]*m.mult})});
  var items=[],total=0,home=[];
  Object.keys(need).forEach(function(id){
    if(pantry.indexOf(id)>=0){home.push(id);return}
    var pr=price(id,chain,live),b=buy(id,need[id],pr);total+=b.cost;
    items.push({id:id,need:need[id],q:b.q,packs:b.packs,cost:b.cost,pr:pr});
  });
  return {items:items,total:Math.round(total*100)/100,home:home,live:items.filter(function(i){return i.pr.live}).length};
}
function mealCost(id,mult,pantry,chain,live){var t=0;RB[id].i.forEach(function(x){if(pantry.indexOf(x[0])>=0)return;var pr=price(x[0],chain,live);t+=x[1]*mult/pr.s*pr.p});return t}

function score(r,p,fav){
  var s=0;
  if(p.cuis.indexOf(r.c)>=0)s+=3;
  p.love.forEach(function(l){if(r.lv.indexOf(l)>=0)s+=1.2});
  p.style.forEach(function(l){if(r.sty.indexOf(l)>=0)s+=1.3});
  p.prio.forEach(function(l){if(r.pr.indexOf(l)>=0)s+=2.2});
  if(p.kids>0&&p.kid)s+=r.kid?2.5:-2;
  if(fav&&fav.indexOf(r.id)>=0)s+=1.5;
  s-=Math.abs(r.sp-p.spice)*.35;
  return s;
}
function plan(p,n,budget,opts){
  opts=opts||{};var rnd=opts.rnd||Math.random,used=opts.used||[],relaxed=false,mult=portions(p)/4;
  var pool=REC.filter(function(r){return hardOk(r,p)});
  if(pool.length<Math.min(n,3)){var wide=REC.filter(function(r){return hardOk(r,p,true)});if(wide.length>pool.length){pool=wide;relaxed=true}}
  if(!pool.length)return {ids:[],relaxed:relaxed,pool:0};
  var sc={};pool.forEach(function(r){sc[r.id]=score(r,p,opts.fav)+(r.img?.9:0)+rnd()*2.4-(used.indexOf(r.id)>=0?4:0)});
  /* ספרייה גדולה: בודקים לעומק את המתאימים ביותר ואת הזולים ביותר */
  var full=pool.length;
  if(pool.length>130){var by=pool.slice().sort(function(a,b){return sc[b.id]-sc[a.id]}),top=by.slice(0,80),rest=by.slice(80),mc={};
    rest.forEach(function(r){mc[r.id]=mealCost(r.id,mult,p.pantry,p.chain,opts.live)-sc[r.id]*1.5});
    pool=top.concat(rest.sort(function(a,b){return mc[a.id]-mc[b.id]}).slice(0,50))}
  var costOf=function(ids){return cart(ids.map(function(i){return {id:i,mult:mult}}),p.pantry,p.chain,opts.live).total};
  var val=function(ids){
    var c=costOf(ids),v=0,cnt={},kinds={},fam={};
    ids.forEach(function(i){cnt[i]=(cnt[i]||0)+1;v+=sc[i];var R=RB[i],k=R.k+R.c,f='f:'+R.fam,g='g:'+R.img;kinds[k]=(kinds[k]||0)+1;fam[f]=(fam[f]||0)+1;if(R.img)fam[g]=(fam[g]||0)+1});
    for(var a in cnt)if(cnt[a]>1)v-=(cnt[a]-1)*9;
    for(var b in kinds)if(kinds[b]>1)v-=(kinds[b]-1)*.8;
    for(var e in fam)if(fam[e]>1)v-=(fam[e]-1)*3.5;
    var ov=c-budget;if(ov>0)v-=30+ov/Math.max(1,budget)*220;
    v-=c/Math.max(1,budget)*(p.low?14:1.2);
    return v;
  };
  var ids=pool.map(function(r){return r.id}).sort(function(a,b){return sc[b]-sc[a]}),cur=[];
  for(var i=0;i<n;i++)cur.push(ids[i%ids.length]);
  var best=val(cur),moved=true,guard=0;
  while(moved&&guard++<8){moved=false;
    for(var s=0;s<n;s++)for(var j=0;j<ids.length;j++){if(ids[j]===cur[s])continue;var t=cur.slice();t[s]=ids[j];var v=val(t);if(v>best+1e-9){best=v;cur=t;moved=true}}
  }
  cur.sort(function(){return rnd()-.5});
  return {ids:cur,relaxed:relaxed,pool:full,cost:costOf(cur)};
}
function range(p,n){var k=Math.max(1,portions(p)*n);var lo=Math.max(30,Math.round(k*6/10)*10),hi=Math.max(lo+100,Math.round(k*45/10)*10);return {lo:lo,hi:hi,mid:Math.round(k*17/10)*10}}

/* תצוגת כמויות */
function nf(x){return String(Math.round(x*10)/10)}
function frac(x){var w=Math.floor(x+.001),f=x-w,s=f<.13?'':f<.38?'¼':f<.63?'½':f<.88?'¾':'';if(f>=.88)w++;return (w||!s?w:'')+s}
function qty(id,a){
  var g=ING[id];
  if(g.unit==='u'){var u=Math.max(.25,Math.round(a*4)/4);if(!g.pl)return frac(Math.ceil(a-.2)||1);if(u<1)return frac(u)+' '+g.s;if(u===1)return g.s+(/ה$|ייה$|ת$/.test(g.s)?' אחת':' אחד');return frac(u)+' '+g.pl}
  if(g.pl&&g.u)return Math.max(1,Math.round(a/g.u))+' '+g.pl;
  if(g.b&&g.unit==='ml'||id==='soy'){var tb=a/15;return tb<.9?frac(Math.max(.25,Math.round(a/5*2)/2))+' כפיות':tb<12?(Math.round(tb)===1?'כף':Math.round(tb)+' כפות'):Math.round(a/10)*10+' מ״ל'}
  if(g.cat==='spice'||(id==='soup')){var ts=a/(id==='salt'?6:id==='oregano'?1.5:id==='soup'?4:3);ts=Math.max(.25,Math.round(ts*2)/2);return ts===1?'כפית':ts<1?frac(ts)+' כפית':frac(ts)+' כפיות'}
  if(g.unit==='g'&&g.u&&g.cat==='veg'){var n=Math.max(.5,Math.round(a/g.u*2)/2);return n===1?'1':frac(n)}
  if(a>=1000)return nf(a/1000)+(g.unit==='ml'?' ליטר':' ק״ג');
  return Math.max(5,Math.round(a/5)*5)+(g.unit==='ml'?' מ״ל':' גרם');
}
function size(s,unit){if(unit==='u')return s+' יח׳';if(s>=1000)return nf(s/1000)+(unit==='ml'?' ליטר':' ק״ג');return Math.round(s)+(unit==='ml'?' מ״ל':' גרם')}
function buyText(it){var g=ING[it.id];if(it.pr.w)return (g.u?Math.round(it.q/g.u)+' יח׳, כ־':'')+size(it.q,'g');
  if(g.unit==='u'&&it.pr.s===1)return it.packs===1?g.s||'1':it.packs+' '+(g.pl||'');return (it.packs>1?it.packs+' × ':'')+size(it.pr.s,g.unit)}
root.E={REC:REC,RB:RB,hardOk:hardOk,people:people,portions:portions,price:price,cart:cart,mealCost:mealCost,plan:plan,range:range,qty:qty,buyText:buyText,score:score};
if(typeof module!=='undefined')module.exports=root.E;
})(typeof window!=='undefined'?window:globalThis);
