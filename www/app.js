/* מה בסיר: ממשק */
(function(){
'use strict';
var NAME='מה בסיר',KEY='mabasir.v1',$=document.getElementById('app'),rootEl=document.getElementById('root');
var RB=E.RB,REC=E.REC,live=null,RED=matchMedia('(prefers-reduced-motion:reduce)').matches;
var esc=function(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})};
var BASIC=Object.keys(ING).filter(function(k){return ING[k].b});
var D0={city:'',chain:'',adults:2,kids:0,kid:true,nights:[0,1,2,3,4],diet:'',prio:[],style:[],allergy:[],love:[],avoid:[],spice:1,time:0,eq:['stove','oven','microwave'],cuis:[],pantry:BASIC.slice(),budget:0,period:'week',low:false};
var S={p:JSON.parse(JSON.stringify(D0)),plan:null,check:{},extra:[],fav:[],opened:0};
try{var sv=JSON.parse(localStorage.getItem(KEY)||'null');if(sv&&sv.p){S=Object.assign(S,sv);S.p=Object.assign(JSON.parse(JSON.stringify(D0)),sv.p);
  if(S.plan)S.plan.weeks.forEach(function(w){w.days.forEach(function(d){if(d.id&&!RB[d.id])d.id=null})});
  S.p.pantry=S.p.pantry.filter(function(i){return ING[i]});S.fav=S.fav.filter(function(i){return RB[i]})}}catch(e){}
function save(){try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}}
var V={v:S.plan?'main':'hi',tab:'plan',step:0,week:0,sheet:null,pop:null,rq:'',rf:'all',rn:40,pq:'',cq:'',edit:false};
var HD=['ראשון','שני','שלישי','רביעי','חמישי','שישי','שבת'],HS=['א׳','ב׳','ג׳','ד׳','ה׳','ו׳','ש׳'];

/* עזרי תצוגה */
function ic(n,s){return '<svg class="ico" width="'+(s||30)+'" height="'+(s||30)+'" viewBox="0 0 32 32" aria-hidden="true">'+(ICONS[n]||'')+'</svg>'}
var P={back:'M9 5l7 7-7 7',check:'M5 12.5l4.5 4.5L19 7.5',plus:'M12 5v14M5 12h14',minus:'M5 12h14',x:'M6 6l12 12M18 6L6 18',swap:'M4 9h14l-4-4M20 15H6l4 4',cal:'M4 6h16v14H4zM4 10h16M8 3v5M16 3v5',cart:'M3 4h3l2.5 11h9L20 8H7M10 20h.01M17 20h.01',book:'M12 6C10 4.300 7 4 4 4.500V18c3-.5 6-.2 8 1.500 2-1.700 5-2 8-1.500V4.500C17 4 14 4.300 12 6zM12 6v13.500',user:'M12 12a4 4 0 100-8 4 4 0 000 8zM4.500 20c.5-4 3.500-6 7.500-6s7 2 7.500 6',share:'M12 15V4M8 7.500L12 3.500l4 4M5 12v8h14v-8',dots:'M5 12h.01M12 12h.01M19 12h.01',dice:'M5 5h14v14H5zM9 9h.01M15 15h.01M12 12h.01',play:'M8 5l11 7-11 7z',trash:'M5 7h14M10 7V4h4v3M7 7l1 13h8l1-13',scale:'M12 4v16M7 20h10M5 7h14M5 7l-3 7h6zM19 7l-3 7h6z'};
function ln(n,s,w){return '<svg class="ico" width="'+(s||24)+'" height="'+(s||24)+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="'+(w||2.2)+'" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+P[n]+'"/></svg>'}
function heart(on){return '<svg class="ico" width="24" height="24" viewBox="0 0 24 24" fill="'+(on?'#d8321f':'none')+'" stroke="'+(on?'#d8321f':'currentColor')+'" stroke-width="2.200" stroke-linejoin="round" aria-hidden="true"><path d="M12 20C5 15 3 11.500 3 8.500A4.500 4.500 0 0112 7a4.500 4.500 0 019 1.500c0 3-2 6.500-9 11.500z"/></svg>'}
function logo(s){return '<svg class="ico" width="'+s+'" height="'+s+'" viewBox="0 0 64 64" aria-hidden="true"><rect width="64" height="64" rx="15" fill="#1b3fab"/><path d="M14 30h36v10a11 11 0 01-11 11H25a11 11 0 01-11-11z" fill="#ffd21f"/><path d="M8.500 33h6M49.500 33h6" stroke="#ffd21f" stroke-width="5" stroke-linecap="round"/><path d="M13 26.500h38" stroke="#fff" stroke-width="5" stroke-linecap="round"/><path d="M26 19c-3-3 2-4-.5-7.500M38 19c-3-3 2-4-.5-7.500" stroke="#fff" stroke-width="3.500" stroke-linecap="round" fill="none"/></svg>'}
function nis(x){return '₪'+(Math.round(x*100)/100).toLocaleString('he-IL',{minimumFractionDigits:2,maximumFractionDigits:2})}
function nis0(x){return '₪'+Math.round(x).toLocaleString('he-IL')}
function tag(x,m){var a=Math.floor(x+1e-6),b=Math.round((x-a)*100);if(b===100){a++;b=0}return '<span class="tag '+(m||'')+'" aria-label="'+x.toFixed(2)+' שקלים"><i>₪</i><b>'+a.toLocaleString('he-IL')+'</b><i>'+(b<10?'0':'')+b+'</i></span>'}
function B(a,c,h,x){return '<button data-a="'+a+'" class="'+(c||'')+'" '+(x||'')+'>'+h+'</button>'}
function pr(on){return 'aria-pressed="'+!!on+'"'}
function chain(id){return CHAINS.find(function(c){return c.id===id})||CHAINS[CHAINS.length-1]}
function toast(t){var o=document.querySelector('.toast');if(o)o.remove();var d=document.createElement('div');d.className='toast';d.setAttribute('role','status');d.textContent=t;rootEl.appendChild(d);setTimeout(function(){d.remove()},2600)}
function day(s){var a=s.split('-');return new Date(+a[0],a[1]-1,+a[2])}
function iso(d){return d.getFullYear()+'-'+('0'+(d.getMonth()+1)).slice(-2)+'-'+('0'+d.getDate()).slice(-2)}
function plural(n,o,m){return n===1?o:n+' '+m}
function to(n,o,m){return n===1?'ל'+o:'ל־'+n+' '+m}
function mult(){return E.portions(S.p)/4}
function ago(t){var m=Math.round((Date.now()-new Date(t))/6e4);return m<2?'עכשיו':m<60?'לפני '+m+' דקות':m<120?'לפני שעה':m<1440?'לפני '+Math.round(m/60)+' שעות':m<2880?'אתמול':'לפני '+Math.round(m/1440)+' ימים'}
function liveChain(id){var c=live&&live.chains[id];return c&&Object.keys(c.items||{}).length?c:null}
function priceNote(ct){var c=liveChain(S.p.chain);if(!c)return 'מחירים משוערים. המחיר בקופה יכול להיות שונה.';
  var miss=ct?ct.items.length-ct.live:0;return 'מחירי '+esc(chain(S.p.chain).name)+', עודכנו '+ago(c.updated)+'.'+(miss>0?' '+to(miss,'מוצר אחד','מוצרים')+' אין מחיר ברשת, ולכן המחיר משוער.':'')}

/* אפשרויות האשף */
var CITIES='ירושלים,תל אביב-יפו,חיפה,ראשון לציון,פתח תקווה,אשדוד,נתניה,באר שבע,בני ברק,חולון,רמת גן,אשקלון,רחובות,בת ים,בית שמש,כפר סבא,הרצליה,חדרה,מודיעין-מכבים-רעות,לוד,רמלה,רעננה,הוד השרון,נצרת,גבעתיים,קריית אתא,נהרייה,קריית גת,ביתר עילית,אום אל-פחם,אילת,ראש העין,עפולה,נס ציונה,עכו,אלעד,רמת השרון,כרמיאל,טבריה,קריית מוצקין,טייבה,שפרעם,נוף הגליל,קריית ביאליק,קריית ים,קריית אונו,צפת,נתיבות,אור יהודה,דימונה,סחנין,יבנה,באקה אל-גרבייה,אופקים,מודיעין עילית,מעלה אדומים,אריאל,טירת כרמל,מגדל העמק,שדרות,קריית מלאכי,ערד,נשר,גבעת שמואל,יקנעם עילית,קריית שמונה,מעלות-תרשיחא,בית שאן,יהוד-מונוסון,באר יעקב,גדרה,גן יבנה,זכרון יעקב,פרדס חנה-כרכור,שוהם,מבשרת ציון,כפר יונה,חריש,טירה,טמרה,ערערה,דלית אל-כרמל,רהט,מצפה רמון,ירוחם,קצרין,תל מונד,אבן יהודה,קדימה-צורן,עומר,מיתר,להבים,בנימינה-גבעת עדה,כפר קאסם,קלנסווה,יישוב אחר'.split(',');
var OPT={
 diet:[['any','הכול','בשר, עוף, דגים וחלבי','pot-of-food'],['pescatarian','דגים וצמחוני','בלי בשר ועוף','tropical-fish'],['vegetarian','צמחוני','בלי בשר, עוף ודגים','green-salad'],['vegan','טבעוני','רק מהצומח','avocado']],
 prio:[['protein','עתיר חלבון','30 גרם ומעלה למנה','egg'],['lowcarb','דל פחמימות','עד 45 גרם למנה','leafy-green'],['lowcal','דל קלוריות','עד 450 למנה','feather'],['lowfat','דל שומן','עד 14 גרם למנה','sweat-droplets'],['fiber','עתיר סיבים','עדשים, חומוס וקטניות','beans'],['easy','פשוט להכנה','מעט צעדים ומצרכים','high-voltage']],
 style:[['comfort','אוכל מנחם','pot-of-food'],['meat','תמיד עם בשר','cut-of-meat'],['light','קליל ורענן','green-salad'],['hearty','משביע','curry-rice'],['global','מטבחי עולם','globe-showing-europe-africa'],['bowl','הכול בקערה','bowl-with-spoon'],['baked','אפוי בתנור','bread'],['quick','מהיר וקל','high-voltage']],
 allergy:[['D','חלב','glass-of-milk'],['E','ביצים','egg'],['G','גלוטן','bread'],['P','בוטנים','peanuts'],['N','אגוזים ושקדים','chestnut'],['S','סויה','pea-pod'],['T','שומשום','jar'],['F','דגים','fish']],
 love:[['chicken','עוף','poultry-leg'],['beef','בקר','cut-of-meat'],['fish','דגים','fish'],['eggs','ביצים','egg'],['cheese','גבינות','cheese-wedge'],['pasta','פסטה','spaghetti'],['grain','אורז ודגנים','cooked-rice'],['beans','קטניות','beans'],['tofu','טופו','butter'],['soup','מרקים','pot-of-food'],['salad','סלטים','green-salad'],['sandwich','כריכים ופיתות','stuffed-flatbread']],
 avoid:[['redmeat','בשר אדום','cow'],['chicken','עוף','chicken'],['fish','דגים','fish'],['mushroom','פטריות','mushroom'],['olives','זיתים','olive'],['cilantro','כוסברה','herb'],['onion','בצל','onion'],['tomato','עגבניות','tomato'],['pepper','פלפלים','red-pepper'],['eggplant','חציל','eggplant'],['feta','בולגרית','cheese-wedge'],['coconut','קוקוס','coconut'],['tofu','טופו','butter'],['beans','קטניות','beans'],['eggs','ביצים','egg'],['mayo','מיונז','jar'],['pickles','חמוצים','cucumber'],['celery','סלרי','leafy-green'],['greenbeans','שעועית ירוקה','pea-pod'],['peas','אפונה','pea-pod'],['sweetpotato','בטטה','roasted-sweet-potato'],['squash','דלעת','melon'],['zucchini','קישוא','cucumber'],['ginger','ג׳ינג׳ר','ginger-root'],['sourcream','שמנת חמוצה','bowl-with-spoon'],['cucumber','מלפפון','cucumber'],['mustard','חרדל','jar'],['broccoli','ברוקולי','broccoli'],['cauliflower','כרובית','broccoli'],['cabbage','כרוב','leafy-green'],['spinach','תרד','leafy-green'],['beet','סלק','tomato'],['fennel','שומר','leafy-green'],['corn','תירס','ear-of-corn'],['avocado','אבוקדו','avocado'],['potato','תפוחי אדמה','potato']],
 time:[[30,'עד 30 דקות'],[45,'עד 45 דקות'],[60,'עד שעה'],[999,'לא ממהרים']],
 spice:['בלי חריף','עדין','פיקנטי','חריף!'],
 eq:[['stove','כיריים'],['oven','תנור'],['microwave','מיקרוגל'],['slow','סיר בישול איטי'],['pressure','סיר לחץ'],['airfryer','סיר טיגון באוויר'],['grill','גריל'],['blender','בלנדר']],
 cuis:[['israeli','ישראלי','shakshuka'],['mediterranean','ים תיכוני','couscous'],['italian','איטלקי','arrabbiata'],['asian','אסייתי','friedrice'],['indian','הודי','chana'],['american','אמריקאי','mac'],['mexican','מקסיקני','quesadilla'],['french','צרפתי','quiche'],['european','אירופי','fishchips']]
};
/* ציורי ציוד */
var EQ={stove:'<rect x="5" y="12" width="38" height="28" rx="5" fill="#1b3fab"/><circle cx="16" cy="22" r="6" fill="#ffd21f"/><circle cx="32" cy="22" r="6" fill="#ffd21f"/><circle cx="16" cy="22" r="2.500" fill="#1b3fab"/><circle cx="32" cy="22" r="2.500" fill="#1b3fab"/><path d="M12 35h.1M20 35h.1M28 35h.1M36 35h.1" stroke="#fff" stroke-width="4" stroke-linecap="round"/>',
oven:'<rect x="7" y="5" width="34" height="38" rx="5" fill="#1b3fab"/><rect x="12" y="18" width="24" height="18" rx="3" fill="#ffd21f"/><path d="M13 11.500h.1M20 11.500h.1M28 11.500h7" stroke="#fff" stroke-width="4" stroke-linecap="round"/><path d="M15 30h18" stroke="#d8321f" stroke-width="3" stroke-linecap="round"/>',
microwave:'<rect x="3" y="11" width="42" height="27" rx="5" fill="#1b3fab"/><rect x="8" y="16" width="23" height="17" rx="3" fill="#ffd21f"/><path d="M38 18h.1M38 25h.1M38 32h.1" stroke="#fff" stroke-width="4.500" stroke-linecap="round"/>',
slow:'<path d="M8 21h32v13a7 7 0 01-7 7H15a7 7 0 01-7-7z" fill="#1b3fab"/><path d="M9 19c2-8 28-8 30 0z" fill="#ffd21f"/><path d="M24 11V8M4 25h4M40 25h4" stroke="#14204a" stroke-width="4" stroke-linecap="round"/><circle cx="24" cy="33" r="3.500" fill="#fff"/>',
pressure:'<rect x="8" y="18" width="32" height="24" rx="6" fill="#1b3fab"/><rect x="6" y="12" width="36" height="8" rx="4" fill="#ffd21f"/><path d="M24 11V6M19 6h10" stroke="#d8321f" stroke-width="4" stroke-linecap="round"/><rect x="17" y="26" width="14" height="9" rx="2" fill="#fff"/>',
airfryer:'<path d="M10 14a8 8 0 018-8h12a8 8 0 018 8v22a7 7 0 01-7 7H17a7 7 0 01-7-7z" fill="#1b3fab"/><path d="M10 25h28v8H10z" fill="#ffd21f"/><path d="M24 29v8" stroke="#14204a" stroke-width="5" stroke-linecap="round"/><circle cx="24" cy="15" r="4" fill="#fff"/>',
grill:'<path d="M7 17h34a17 14 0 01-34 0z" fill="#1b3fab"/><path d="M7 14h34" stroke="#ffd21f" stroke-width="5" stroke-linecap="round"/><path d="M17 29l-5 14M31 29l5 14M24 31v8" stroke="#14204a" stroke-width="3.500" stroke-linecap="round"/><path d="M17 9c-2-2 1-3 0-6M25 9c-2-2 1-3 0-6M33 9c-2-2 1-3 0-6" stroke="#d8321f" stroke-width="2.500" stroke-linecap="round" fill="none"/>',
blender:'<path d="M13 5h22l-3 24H16z" fill="#ffd21f"/><path d="M15 19h18l-1 10H16z" fill="#d8321f"/><path d="M14 31h20l3 12H11z" fill="#1b3fab"/><circle cx="24" cy="37" r="2.500" fill="#fff"/>'};
function opt1(k,o,multi,cls){var on=multi?S.p[k].indexOf(o[0])>=0:S.p[k]===o[0];return B(multi?'tog':'set','opt '+(multi?'':'one'),(o[3]||(multi&&o[2]&&ICONS[o[2]])?ic(o[3]||o[2],34):'')+'<span class="sp">'+o[1]+(o[3]?'<small>'+o[2]+'</small>':'')+'</span><span class="mark">'+ln('check',17,3.2)+'</span>',pr(on)+' data-k="'+k+'" data-v="'+o[0]+'"')}
function grid(k,cls){return '<div class="g4">'+OPT[k].map(function(o){return B('tog','cell '+(cls||''),ic(o[2],34)+'<span>'+o[1]+'</span>',pr(S.p[k].indexOf(o[0])>=0)+' data-k="'+k+'" data-v="'+o[0]+'"')}).join('')+'</div>'}
function q(t,s){return '<div class="q"><h1>'+t+'</h1>'+(s?'<p>'+s+'</p>':'')+'</div>'}
function dinN(){return S.p.nights.length}
var STEPS=[
 {k:'city',h:function(){var l=CITIES.filter(function(c){return !V.cq||c.indexOf(V.cq)>=0});if(!l.length)l=['יישוב אחר'];
   return q('איפה אתם גרים?')+'<input class="search" id="cq" type="search" enterkeyhint="search" autocomplete="off" aria-label="חיפוש עיר" placeholder="חיפוש עיר" value="'+esc(V.cq)+'"><div class="opts" id="clist">'+cityList(l)+'</div>'},ok:function(){return S.p.city}},
 {k:'chain',h:function(){return q('איפה אתם קונים?','בוחרים רשת אחת. אפשר להשוות ולהחליף בכל רגע.')+'<div class="g3">'+CHAINS.map(function(c){var n=live&&live.branches&&live.branches[c.id]&&live.branches[c.id][S.p.city];
   return B('set','cell','<span class="chain" style="background:'+c.color+'">'+c.name+'</span>'+(n?'<small class="mute">יש בעיר</small>':''),pr(S.p.chain===c.id)+' data-k="chain" data-v="'+c.id+'" aria-label="'+c.name+'" style="min-height:74px;padding:9px"')}).join('')+'</div>'},ok:function(){return S.p.chain}},
 {k:'people',h:function(){return q('לכמה אתם מבשלים?')+['adults','kids'].map(function(k){var v=S.p[k],lo=k==='adults'?1:0;return '<p class="center mute" style="margin-top:14px">'+(k==='adults'?'מבוגרים ובני נוער':'ילדים עד גיל 13')+'</p><div class="stepper">'+B('dec','',ln('minus'),'data-k="'+k+'" aria-label="פחות" '+(v<=lo?'disabled':''))+'<span class="num">'+v+'</span>'+B('inc','',ln('plus'),'data-k="'+k+'" aria-label="עוד" '+(v>=15?'disabled':''))+'</div>'}).join('')+(S.p.kids?B('flip','sw','<span class="sp">להעדיף ארוחות שילדים אוהבים</span><u></u>','data-k="kid" '+pr(S.p.kid)):'')}},
 {k:'nights',h:function(){return q('באילו ערבים מבשלים?')+'<div class="center" style="padding-top:20px"><span class="num big">'+dinN()+'</span><p class="mute">'+(dinN()===1?'ארוחת ערב':'ארוחות ערב')+' '+to(E.people(S.p),'אדם אחד','סועדים')+'</p></div><div class="days">'+HS.map(function(d,i){var on=S.p.nights.indexOf(i)>=0;return B('night',on?'on':'',d+'<span class="mark">'+ln('check',16,3.2)+'</span>',pr(on)+' data-v="'+i+'" aria-label="יום '+HD[i]+'"')}).join('')+'</div>'},ok:dinN},
 {k:'diet',h:function(){return q('איך אתם אוכלים?','אין באפליקציה מתכונים שמערבבים בשר וחלב.')+'<div class="opts">'+OPT.diet.map(function(o){return opt1('diet',o)}).join('')+'</div>'},ok:function(){return S.p.diet}},
 {k:'prio',skip:1,h:function(){return q('מה חשוב לכם?')+'<div class="opts">'+OPT.prio.map(function(o){return opt1('prio',o,1)}).join('')+'</div>'}},
 {k:'style',skip:1,h:function(){return q('מה הסגנון שלכם?','עד שלוש בחירות.')+'<div class="g2">'+OPT.style.map(function(o){return B('tog','cell',ic(o[2],38)+'<span>'+o[1]+'</span>'+'<span class="tick">'+ln('check',15,3.4)+'</span>',pr(S.p.style.indexOf(o[0])>=0)+' data-k="style" data-v="'+o[0]+'" data-max="3"')}).join('')+'</div>'}},
 {k:'allergy',skip:1,h:function(){return q('יש אלרגיות?','נסנן מתכונים לפי המצרכים. תמיד לבדוק גם את התווית על המוצר, כולל "עלול להכיל".')+'<div class="opts">'+OPT.allergy.map(function(o){return opt1('allergy',o,1)}).join('')+'</div>'}},
 {k:'love',skip:1,h:function(){return q('מה אתם הכי אוהבים?')+'<div class="g3">'+OPT.love.map(function(o){return B('tog','cell',ic(o[2],36)+'<span>'+o[1]+'</span><span class="tick">'+ln('check',15,3.4)+'</span>',pr(S.p.love.indexOf(o[0])>=0)+' data-k="love" data-v="'+o[0]+'"')}).join('')+'</div>'}},
 {k:'avoid',skip:1,h:function(){return q('מה לא נכנס אליכם לצלחת?')+grid('avoid','no')}},
 {k:'spice',h:function(){return q('כמה חריף?')+'<div class="center" style="padding:26px 0"><span id="chili" style="display:inline-block;filter:'+(S.p.spice?'none':'grayscale(1)')+';transform:scale('+(.75+S.p.spice*.14)+')">'+ic('hot-pepper',150)+'</span><h2 id="chilit" style="margin-top:20px">'+OPT.spice[S.p.spice]+'</h2></div><input type="range" id="spice" min="0" max="3" step="1" value="'+S.p.spice+'" aria-label="רמת חריפות">'}},
 {k:'time',h:function(){return q('כמה זמן יש לבישול?')+'<div class="opts">'+OPT.time.map(function(o){return B('set','opt one',pie(o[0])+'<span class="sp">'+o[1]+'</span><span class="mark">'+ln('check',17,3.2)+'</span>',pr(S.p.time===o[0])+' data-k="time" data-n="1" data-v="'+o[0]+'"')}).join('')+'</div>'},ok:function(){return S.p.time}},
 {k:'eq',h:function(){return q('במה אתם מבשלים?')+'<div class="g2">'+OPT.eq.map(function(o){return B('tog','cell','<svg width="62" height="62" viewBox="0 0 48 48" aria-hidden="true">'+EQ[o[0]]+'</svg><span style="font-size:16px">'+o[1]+'</span><span class="tick">'+ln('check',15,3.4)+'</span>',pr(S.p.eq.indexOf(o[0])>=0)+' data-k="eq" data-v="'+o[0]+'" style="min-height:118px"')}).join('')+'</div>'},ok:function(){return S.p.eq.length}},
 {k:'cuis',skip:1,h:function(){return q('איזה מטבח בא לכם?')+'<div class="g3">'+OPT.cuis.map(function(o){return B('tog','cell pic','<img src="img/'+o[2]+'.jpg" alt=""><span>'+o[1]+'</span><span class="tick">'+ln('check',15,3.4)+'</span>',pr(S.p.cuis.indexOf(o[0])>=0)+' data-k="cuis" data-v="'+o[0]+'"')}).join('')+'</div>'}},
 {k:'pantry',h:function(){return q('מה כבר יש בבית?','מה שמסומן לא ייכנס לרשימת הקניות.')+'<input class="search" id="pq" type="search" autocomplete="off" aria-label="חיפוש מוצר" placeholder="חיפוש מוצר" value="'+esc(V.pq)+'"><div style="height:10px"></div>'+B('basics','sw',ic('house',30)+'<span class="sp">יש לי את הבסיס<small>שמן, מלח, קמח, סוכר ותבלינים</small></span><u></u>',pr(BASIC.every(function(b){return S.p.pantry.indexOf(b)>=0})))+'<div class="g3" id="plist">'+pantryList()+'</div>'}},
 {k:'budget',cta:function(){return S.p.period==='month'?'לבנות לי חודש':'לבנות לי שבוע'},h:function(){var r=bud();return q('מה התקציב '+to(dinN()*wk(),'ארוחה אחת','ארוחות')+'?')+'<div class="seg" style="margin-top:14px">'+B('period','','שבוע אחד',pr(S.p.period==='week')+' data-v="week"')+B('period','','החודש',pr(S.p.period==='month')+' data-v="month"')+'</div><div class="center" style="padding:28px 0 12px"><span class="tag"><i>₪</i><b id="bv">'+S.p.budget.toLocaleString('he-IL')+'</b></span><p class="mute" id="bs" style="margin-top:14px">'+budSub()+'</p></div><input type="range" id="budget" min="'+r.lo+'" max="'+r.hi+'" step="10" value="'+S.p.budget+'" aria-label="תקציב בשקלים"><div class="row sm mute"><span>'+nis0(r.lo)+'</span><span class="sp"></span><span>'+nis0(r.hi)+'</span></div>'+B('draw','cta alt',ln('dice')+'&nbsp; להגריל תקציב','style="margin:12px 0"')+B('flip','sw',ic('money-bag',30)+'<span class="sp">הכי זול שאפשר<small>קודם מחיר, אחר כך טעם</small></span><u></u>','data-k="low" '+pr(S.p.low))}}
];
function cityList(l){return l.slice(0,V.cq?30:100).map(function(c){return B('set','opt one',(c==='יישוב אחר'?'':ic('round-pushpin',26))+'<span class="sp">'+c+'</span><span class="mark">'+ln('check',17,3.2)+'</span>',pr(S.p.city===c)+' data-k="city" data-v="'+esc(c)+'"')}).join('')}
function pantryList(){var k=Object.keys(ING).filter(function(i){var c=ING[i].cat;return (V.pq?ING[i].name.indexOf(V.pq)>=0:(ING[i].b||['dry','cans','spice','frozen'].indexOf(c)>=0||['egg','milk','butter','onion','garlic','potato'].indexOf(i)>=0))});
  k.sort(function(a,b){return ING[b].b-ING[a].b});return k.length?k.map(function(i){return B('tog','cell',ic(ING[i].icon,32)+'<span>'+ING[i].name+'</span><span class="tick">'+ln('check',15,3.4)+'</span>',pr(S.p.pantry.indexOf(i)>=0)+' data-k="pantry" data-v="'+i+'"')}).join(''):'<p class="mute" style="grid-column:1/-1">לא מצאנו מוצר כזה. אפשר להמשיך בלעדיו.</p>'}
function pie(m){var f=m===999?1:m/60,a=f*2*Math.PI,x=16+13*Math.sin(a),y=16-13*Math.cos(a);return '<svg width="34" height="34" viewBox="0 0 32 32" aria-hidden="true"><circle cx="16" cy="16" r="13" fill="#edf2ff" stroke="#1b3fab" stroke-width="2"/>'+(f>=1?'<circle cx="16" cy="16" r="13" fill="'+(m===999?'#ffd21f':'#1b3fab')+'"/>':'<path d="M16 16V3A13 13 0 '+(f>.5?1:0)+' 1 '+x.toFixed(2)+' '+y.toFixed(2)+'z" fill="#1b3fab"/>')+'</svg>'}
function wk(){return S.p.period==='month'?4:1}
function bud(){var r=E.range(S.p,dinN()*wk());if(!S.p.budget)S.p.budget=r.mid;S.p.budget=Math.min(r.hi,Math.max(r.lo,S.p.budget));return r}
function budSub(){var n=dinN()*wk();return nis0(S.p.budget/n)+' לארוחה, '+nis(S.p.budget/n/E.people(S.p))+' לסועד'}

/* מסכים */
function render(keep){
  var sc=$.querySelector('.scroll'),top=keep&&sc?sc.scrollTop:0,h='';
  if(V.v==='hi')h=hi();else if(V.v==='wiz')h=wiz();else if(V.v==='main')h=main();else if(V.v==='done')h=done();else return;
  $.innerHTML=h+(V.sheet?sheet():'')+(V.pop?pop():'');
  sc=$.querySelector('.sheet .scroll')||$.querySelector('.scroll');
  if(keep&&sc)sc.scrollTop=top;
}
function rr(){ // רענון בתוך גיליון או מסך, עם שמירת גלילה
  var s=$.querySelector('.sheet .scroll'),b=$.querySelectorAll('.scroll'),t=Array.prototype.map.call(b,function(x){return x.scrollTop}),c=$.querySelector('.chips.line'),cl=c?c.scrollLeft:0;
  render();$.querySelectorAll('.scroll').forEach(function(x,i){x.scrollTop=t[i]||0});c=$.querySelector('.chips.line');if(c)c.scrollLeft=cl;var sh=$.querySelector('.sheet');if(sh&&s)sh.style.animation='none';
}
function hi(){return '<div class="full blue" style="justify-content:space-between"><div></div><div><div>'+logo(104)+'</div><h1 style="font-size:54px;margin-top:20px">'+NAME+'</h1><p style="font-size:20px;margin-top:10px">שבוע של ארוחות ערב, בתקציב שלכם</p><div class="orbit" style="max-width:330px;margin:14px auto 0">'+['tomato','eggplant','cheese-wedge','egg','stuffed-flatbread','lemon','poultry-leg','avocado'].map(function(i){return ic(i,52)}).join('')+'</div></div><div style="width:100%">'+B('start','cta yel','יאללה, מתחילים')+'<p class="sm" style="margin-top:12px;opacity:.9">חינם, בלי הרשמה. מסומנות פרסומות.</p></div></div>'}
function wiz(){var s=STEPS[V.step],ok=s.ok?!!s.ok():true,emp=s.skip&&!S.p[s.k].length;
  return '<div class="whead">'+B('wback','rnd',ln('back'),'aria-label="חזרה"')+'<div class="bar" role="progressbar" aria-valuemin="1" aria-valuemax="'+STEPS.length+'" aria-valuenow="'+(V.step+1)+'" aria-label="התקדמות"><i style="width:'+((V.step+1)/STEPS.length*100)+'%"></i></div>'+logo(34)+'</div><div class="scroll">'+s.h()+'</div><div class="foot">'+B('next','cta',V.edit?'שמירה':s.cta?s.cta():emp?'דילוג':'המשך',ok?'':'disabled')+'</div>'}
function mapScreen(cb){V.v='anim';var cs=CHAINS.filter(function(c){return c.id!=='other'});if(live&&live.branches){var f=cs.filter(function(c){return live.branches[c.id]&&live.branches[c.id][S.p.city]});if(f.length)cs=f}
  var pos=[[26,24],[72,18],[80,46],[22,58],[64,76],[34,84],[82,68]];
  $.innerHTML='<div class="full"><div class="map"><svg viewBox="0 0 340 340" aria-hidden="true"><rect width="340" height="340" fill="#dfe8ff"/><path d="M0 250c80-30 120 30 340-30v120H0z" fill="#bcd0ff"/><g stroke="#fff" stroke-width="13" fill="none"><path d="M-10 90L350 130M90-10L60 350M230-10l30 360M-10 205l360-25M150 105l-15 250"/></g><g stroke="#fff" stroke-width="5" fill="none"><path d="M-10 45l360 20M-10 155h360M40-10L10 350M170-10l-10 360M300-10l20 360M-10 290l360-10"/></g></svg></div><div><h2 id="mt">מחפשים רשתות</h2><p class="mute">'+(S.p.city==='יישוב אחר'?'בכל הארץ':esc(S.p.city))+'</p></div></div>';
  var m=$.querySelector('.map'),i=0;m.insertAdjacentHTML('beforeend','<span style="position:absolute;left:50%;top:50%;transform:translate(-50%,-80%)">'+ic('round-pushpin',64)+'</span>');
  var t=setInterval(function(){if(i<Math.min(7,cs.length)){var c=cs[i];m.insertAdjacentHTML('beforeend','<span class="pin" style="left:'+pos[i][0]+'%;top:'+pos[i][1]+'%;background:'+c.color+'">'+c.name+'</span>');i++}else{clearInterval(t);$.querySelector('#mt').textContent=cs.length+' רשתות להשוואה';setTimeout(cb,RED?300:900)}},RED?30:210)}

function weekCart(w,ch){var W=S.plan.weeks[w];return E.cart(W.days.filter(function(d){return d.id}).map(function(d){return {id:d.id,mult:(d.serv||E.portions(S.p))/4}}),S.p.pantry,ch||S.p.chain,live)}
function extraSum(){return S.extra.reduce(function(a,x){return a+(x.p||0)},0)}
function startBuild(onlyWeek){
  var p=S.p,wks=wk(),t0=new Date(),used=[],weeks=[],res=[],base=iso(t0),n=p.nights.length;
  if(onlyWeek!=null){t0=day(S.plan.start);wks=S.plan.weeks.length;base=S.plan.start}
  for(var w=0;w<wks;w++){
    if(onlyWeek!=null&&w!==onlyWeek){weeks.push(S.plan.weeks[w]);S.plan.weeks[w].days.forEach(function(d){if(d.id)used.push(d.id)});continue}
    var b=onlyWeek!=null?S.plan.weeks[w].budget:p.budget/wks,r=E.plan(p,n,b,{used:used,live:live,fav:S.fav});res.push(r);used=used.concat(r.ids);
    var days=[],k=0;for(var i=0;i<7;i++){var d=new Date(t0);d.setDate(d.getDate()+w*7+i);var on=p.nights.indexOf(d.getDay())>=0;days.push({d:iso(d),id:on&&r.ids.length?r.ids[k++]:null})}
    weeks.push({budget:b,days:days});
  }
  if(!res[0].ids.length){V.v='wiz';V.pop={t:'none'};render();return}
  S.plan={start:base,weeks:weeks};S.check={};V.week=onlyWeek||0;V.relaxed=res.some(function(r){return r.relaxed});save();anim(res[0]);
}
function anim(r){
  V.v='anim';V.sheet=V.pop=null;var ct=weekCart(V.week),bd=S.plan.weeks[V.week].budget,sp=RED?.25:1,C=2*Math.PI*116;
  $.innerHTML='<div class="full" aria-live="polite"><div style="min-height:66px"><h2 id="at" style="font-size:27px"></h2><p class="mute" id="as"></p></div><div class="ring"><svg class="r" viewBox="0 0 250 250"><circle cx="125" cy="125" r="116" fill="none" stroke="#edf2ff" stroke-width="11"/><circle id="ar" cx="125" cy="125" r="116" fill="none" stroke="#1b3fab" stroke-width="11" stroke-linecap="round" stroke-dasharray="'+C+'" stroke-dashoffset="'+C+'" style="transition:stroke-dashoffset .9s"/></svg><div class="in" id="ai"></div></div></div>';
  var at=$.querySelector('#at'),as=$.querySelector('#as'),ai=$.querySelector('#ai'),ar=$.querySelector('#ar'),n=S.plan.weeks[V.week].days.filter(function(d){return d.id}).length,iv;
  var set=function(t,s,f){at.textContent=t;as.textContent=s;ar.style.strokeDashoffset=C*(1-f)};
  var cyc=function(l,ms){clearInterval(iv);var i=0;ai.innerHTML=l[0];iv=setInterval(function(){i++;ai.innerHTML=l[i%l.length]},ms)};
  var alive=function(){return document.body.contains(ai)};
  var T=[[0,function(){set('מתכננים ל־'+E.people(S.p),plural(n,'ארוחה אחת','ארוחות')+', תקציב '+nis0(bd),.15);ai.innerHTML='<div class="orbit">'+['tomato','carrot','egg','bread','lemon','pot-of-food'].map(function(x){return ic(x,42)}).join('')+'</div>'}],
   [1300,function(){set('מתאימים לטעם שלכם',REC.length.toLocaleString('he-IL')+' מתכונים נבדקו',.38);cyc(REC.slice().sort(function(){return Math.random()-.5}).slice(0,8).map(function(x){return '<img src="img/'+x.img+'.jpg" alt="">'}),230)}],
   [3000,function(){set('מחשבים מחירים',chain(S.p.chain).name+(liveChain(S.p.chain)?'':', מחירים משוערים'),.6);cyc(ct.items.slice(0,9).map(function(x){return '<div>'+ic(ING[x.id].icon,58)+'<div class="num" style="font-size:31px;margin:6px 0 2px">'+nis(x.cost)+'</div><span class="sm mute">'+ING[x.id].name+'</span></div>'}),240)}],
   [4700,function(){set('בודקים מה יש בבית',plural(ct.home.length,'מוצר אחד','מוצרים')+' כבר אצלכם',.8);clearInterval(iv);ai.innerHTML='<div style="display:grid;gap:7px">'+(ct.home.slice(0,4).map(function(i){return '<span class="row sm" style="background:#edf2ff;border-radius:20px;padding:4px 12px">'+ic('check-mark-button',18)+ING[i].name+'</span>'}).join('')||ic('shopping-cart',80))+'</div>'}],
   [5900,function(){var df=bd-ct.total;set(df>=0?nis0(df)+' מתחת לתקציב':nis0(-df)+' מעל התקציב',plural(n,'ארוחה אחת','ארוחות')+' '+to(E.people(S.p),'אדם אחד','סועדים'),1);ai.innerHTML='<div><span class="sm mute">קניות</span><div style="margin:6px 0">'+tag(ct.total,'m')+'</div><span class="sm mute">מתוך '+nis0(bd)+'</span></div>'}],
   [7600,function(){clearInterval(iv);V.v='done';ADS.inter(function(){render()})}]];
  T.forEach(function(x){setTimeout(function(){if(x[0]===7600||alive())x[1]()},x[0]*sp)});
}
function moneyHero(w){var ct=weekCart(w),b=S.plan.weeks[w].budget,ex=extraSum(),t=ct.total+ex,df=b-t;
  return '<div class="hero '+(df<0?'over':'')+'"><div class="row" style="align-items:flex-end">'+tag(t)+'<span style="padding-bottom:4px">מתוך '+nis0(b)+'</span><span class="sp"></span></div><div class="meter"><i style="width:'+Math.min(100,t/b*100)+'%"></i></div><div class="row sm"><span>'+(df>=0?nis(df)+' מתחת לתקציב':nis(-df)+' מעל התקציב')+'</span><span class="sp"></span><span>'+(ct.items.length+S.extra.length)+' מוצרים</span></div></div>'}
function meta(r,serv){return r.m+' דק׳, '+nis(E.mealCost(r.id,1/4,S.p.pantry,S.p.chain,live))+' למנה'}
function done(){var W=S.plan.weeks[V.week],ds=W.days.filter(function(d){return d.id}),ct=weekCart(V.week);
  return '<div class="top"><h1>השבוע שלכם מוכן!</h1>'+logo(38)+'</div><div class="scroll">'+moneyHero(V.week)+'<p class="note">'+priceNote(ct)+'</p>'+(V.relaxed?'<p class="tip" style="margin:0 0 12px">לא היו מספיק מתכונים לפי הזמן, החריפות והציוד שבחרתם, אז הרחבנו מעט. על האלרגיות ועל מה שלא אוכלים לא ויתרנו.</p>':'')+ds.map(function(d,i){var r=RB[d.id],x=day(d.d);return i?'<div class="day"><div class="d">'+HS[x.getDay()]+'<b>'+x.getDate()+'</b></div>'+mini(r,d.d)+'</div>':bigDish(r,d.d)}).join('')+'</div><div class="foot btns" style="margin:0">'+B('tomain','cta','לתוכנית שלי')+B('rebuild','cta alt',ln('swap',20)+'&nbsp; אחרות','style="flex:.6"')+'</div>'}
function dlabel(s){var x=day(s),t=iso(new Date()),tm=new Date();tm.setDate(tm.getDate()+1);return s===t?'הערב':s===iso(tm)?'מחר':'יום '+HD[x.getDay()]}
function bigDish(r,d){return B('open','dish','<img src="img/'+r.img+'.jpg" alt=""><span class="b" style="display:block"><span class="mute sm">'+dlabel(d)+'</span><h2>'+r.t+'</h2><span class="mute sm">'+meta(r)+'</span></span>','data-id="'+r.id+'" data-d="'+d+'"')}
function mini(r,d){return B('open','mini','<img src="img/'+r.img+'.jpg" alt=""><span><b>'+r.t+'</b><span class="mute sm">'+meta(r)+'</span></span>','data-id="'+r.id+'"'+(d?' data-d="'+d+'"':''))}
function main(){
  var T={plan:tPlan,list:tList,rec:tRec,me:tMe}[V.tab]();
  return T+'<nav class="tabs" aria-label="ניווט">'+[['plan','cal','תוכנית'],['list','cart','קניות'],['rec','book','מתכונים'],['me','user','פרופיל']].map(function(t){return B('tab','',ln(t[1])+t[2],'data-v="'+t[0]+'" '+(V.tab===t[0]?'aria-current="page"':''))}).join('')+'</nav>'}
function weekSeg(all){var n=S.plan.weeks.length;if(n<2)return '';return '<div class="chips line" style="margin-top:0;margin-bottom:4px">'+(all?B('week','chip','כל השבועות',pr(V.week===-1)+' data-v="-1"'):'')+S.plan.weeks.map(function(w,i){return B('week','chip',i===0?'השבוע':i===1?'שבוע הבא':'שבוע '+(i+1),pr(V.week===i)+' data-v="'+i+'"')}).join('')+'</div>'}
function dayRow(d){var x=day(d.d);return '<div class="day"><div class="d">'+HS[x.getDay()]+'<b>'+x.getDate()+'</b></div>'+(d.id?mini(RB[d.id],d.d):B('adddin','add','+ הוספת ארוחה','data-d="'+d.d+'"'))+'</div>'}
function tPlan(){
  var all=V.week===-1&&S.plan.weeks.length>1,w=all?0:Math.max(0,Math.min(V.week,S.plan.weeks.length-1)),W=S.plan.weeks[w],today=iso(new Date()),nx=W.days.find(function(d){return d.id&&d.d>=today})||W.days.find(function(d){return d.id}),old=W.days[6].d<today&&w===S.plan.weeks.length-1;
  var h='<div class="top">'+logo(34)+'<h1>'+NAME+'</h1>'+B('menu','rnd',ln('dots',24,3.600),'aria-label="עוד אפשרויות"')+'</div><div class="scroll">';
  if(all)return h+'<div style="height:14px"></div>'+weekSeg(1)+S.plan.weeks.map(function(W,i){var t=weekCart(i).total;return '<div class="sec"><h2>'+(i===0?'השבוע':i===1?'שבוע הבא':'שבוע '+(i+1))+'</h2><span class="num">'+nis(t)+'</span></div>'+W.days.filter(function(d){return d.id}).map(dayRow).join('')}).join('')+'</div>';
  h+=moneyHero(w)+'<div style="height:14px"></div>'+weekSeg(1);
  if(old)h+='<div class="tip" style="margin:0 0 14px"><b>השבוע הזה נגמר</b><p>בונים תוכנית חדשה עם אותן העדפות?</p>'+B('newplan','cta','לבנות שבוע חדש','style="margin-top:12px"')+'</div>';
  if(nx)h+=bigDish(RB[nx.id],nx.d)+'<div class="btns">'+B('cook','cta',ln('play',18)+'&nbsp; מתחילים לבשל','data-id="'+nx.id+'" data-d="'+nx.d+'"')+B('swap','cta alt',ln('swap',20)+'&nbsp; החלפה','data-d="'+nx.d+'" style="flex:.7"')+'</div>';
  return h+W.days.filter(function(d){return d!==nx}).map(dayRow).join('')+'<p class="note">'+priceNote(weekCart(w))+'</p></div>'}
function lw(){return Math.max(0,V.week)}
function tList(){
  var w=lw(),ct=weekCart(w),by={};ct.items.forEach(function(i){(by[ING[i.id].cat]=by[ING[i.id].cat]||[]).push(i)});
  var c=chain(S.p.chain),dn=ct.items.filter(function(i){return S.check[w+':'+i.id]}).length+S.extra.filter(function(x){return x.on}).length,tot=ct.items.length+S.extra.length;
  var h='<div class="top"><h1>קניות</h1>'+B('addx','rnd',ln('plus'),'aria-label="הוספת מוצר"')+B('share','rnd',ln('share'),'aria-label="שיתוף הרשימה"')+'</div><div class="scroll">'+moneyHero(w)+'<div style="height:14px"></div>'+weekSeg();
  h+='<div class="btns" style="margin-top:0">'+B('compare','cta alt',ln('scale',20)+'&nbsp; השוואת רשתות')+(c.url?'<a class="cta alt" style="text-decoration:none;flex:.8" target="_blank" rel="noopener" href="'+c.url+'">לאתר '+c.name+'</a>':'')+'</div><p class="note">'+priceNote(ct)+(dn?' סומנו '+dn+' מתוך '+tot+'.':'')+'</p>';
  Object.keys(CATS).forEach(function(k){if(!by[k])return;h+='<div class="sec"><h3>'+CATS[k]+'</h3><span class="mute">'+by[k].length+'</span></div>'+by[k].map(function(i){var g=ING[i.id],on=S.check[w+':'+i.id];return B('chk','item '+(on?'on':''),ic(g.icon,32)+'<span class="t"><b>'+g.name+'</b><small>'+E.buyText(i)+(i.pr.n?', '+esc(i.pr.n):'')+'</small></span><span class="p">'+nis(i.cost)+'</span><span class="mark">'+ln('check',17,3.2)+'</span>',pr(on)+' data-v="'+w+':'+i.id+'"')}).join('')});
  if(S.extra.length)h+='<div class="sec"><h3>הוספתם בעצמכם</h3></div>'+S.extra.map(function(x,i){return '<div class="item '+(x.on?'on':'')+'">'+B('delx','',ln('trash',22),'data-v="'+i+'" aria-label="מחיקת '+esc(x.n)+'" style="min-height:44px;padding:0 4px;color:var(--mute)"')+B('chkx','row sp','<span class="t"><b>'+esc(x.n)+'</b></span><span class="p">'+(x.p?nis(x.p):'')+'</span><span class="mark">'+ln('check',17,3.2)+'</span>',pr(x.on)+' data-v="'+i+'" style="min-height:48px"')+'</div>'}).join('');
  if(ct.home.length)h+='<div class="tip"><b>כבר יש בבית</b><p>'+ct.home.map(function(i){return ING[i].name}).join(', ')+'</p></div>';
  return h+'</div>'}
var RF=[['all','הכול'],['fav','שמורים'],['quick','עד חצי שעה'],['cheap','הכי זולים'],['kid','ילדים אוהבים'],['meat','בשר ועוף'],['fish','דגים'],['veg','צמחוני'],['vegan','טבעוני'],['pasta','פסטה'],['soup','מרקים'],['salad','סלטים'],['bowl','קערות'],['grain','אורז ודגנים'],['baked','מהתנור'],['sandwich','כריכים ופיתות'],['protein','עתיר חלבון']];
var RFT={fav:function(r){return S.fav.indexOf(r.id)>=0},quick:function(r){return r.m<=30},kid:function(r){return r.kid},meat:function(r){return r.k==='meat'||r.k==='chicken'},fish:function(r){return r.k==='fish'},veg:function(r){return r.veg},vegan:function(r){return r.vegan},pasta:function(r){return r.lv.indexOf('pasta')>=0},salad:function(r){return r.base.indexOf('salad')===0||/סלט/.test(r.t.split(' ')[0])},grain:function(r){return r.lv.indexOf('grain')>=0},protein:function(r){return r.pr.indexOf('protein')>=0}};
['soup','bowl','baked','sandwich'].forEach(function(k){RFT[k]=function(r){return r.sty.indexOf(k)>=0}});
/* חיפוש: כל מילה צריכה להופיע בשם או במצרכים */
function recHit(r,ws){if(!r.q)r.q=r.t+' '+r.i.map(function(x){return ING[x[0]].name}).join(' ');return ws.every(function(w){return r.q.indexOf(w)>=0})}
/* מפזר מתכונים דומים, כדי שלא יופיעו ברצף */
function mix(l){var g={},k=[],o=[];l.forEach(function(r){var f=r.fam;if(!g[f]){g[f]=[];k.push(f)}g[f].push(r)});for(var i=0;o.length<l.length;i++)k.forEach(function(f){var a=g[f],n=a.length,s=n>6?7:1;while(n%s===0&&s>1)s++;if(i<n)o.push(a[(i*s)%n])});return o}
function recList(){var ok=REC.filter(function(r){return E.hardOk(r,S.p,true)}),hid=REC.length-ok.length,ws=V.rq.split(/\s+/).filter(Boolean),f=RFT[V.rf];
  var l=ok.filter(function(r){return (!f||f(r))&&(!ws.length||recHit(r,ws))});
  if(V.rf==='cheap'){var c={};l.forEach(function(r){c[r.id]=E.mealCost(r.id,1/4,S.p.pantry,S.p.chain,live)});l.sort(function(a,b){return c[a.id]-c[b.id]})}
  else if(ws.length)l.sort(function(a,b){var h=function(r){return ws.every(function(w){return r.t.indexOf(w)>=0})?0:1};return h(a)-h(b)});
  else if(V.rf!=='fav')l=mix(l);
  var n=Math.min(V.rn,l.length);
  return (l.length?'<p class="note" role="status">'+plural(l.length,'מתכון אחד','מתכונים').replace(/^\d+/,function(x){return (+x).toLocaleString('he-IL')})+'</p><div class="rgrid">'+l.slice(0,n).map(function(r){return B('open','rc','<img loading="lazy" decoding="async" src="img/'+r.img+'.jpg" alt=""><span class="b" style="display:block"><b>'+r.t+'</b><span class="mute">'+meta(r)+'</span></span>','data-id="'+r.id+'"')}).join('')+'</div>'+(l.length>n?B('rmore','cta alt','עוד מתכונים','style="margin:16px 0 4px"'):''):'<p class="mute center" style="padding:40px 10px">'+(V.rf==='fav'&&!V.rq?'עוד לא שמרתם מתכונים. לוחצים על הלב בתוך מתכון, והוא יופיע כאן.':'אין מתכון שמתאים לחיפוש. אפשר לנסות מצרך אחר.')+'</p>')+(hid?'<p class="note">'+plural(hid,'מתכון אחד מוסתר','מתכונים מוסתרים')+' לפי האלרגיות, התזונה ומה שלא אוכלים אצלכם.</p>':'')}
function tRec(){return '<div class="top"><h1>מתכונים</h1></div><div class="scroll"><div style="height:14px"></div><input class="search" id="rq" type="search" autocomplete="off" aria-label="חיפוש מתכון או מצרך" placeholder="חיפוש מתכון או מצרך" value="'+esc(V.rq)+'"><div class="chips line">'+RF.map(function(f){return B('rf','chip',f[1],pr(V.rf===f[0])+' data-v="'+f[0]+'"')}).join('')+'</div><div id="rl">'+recList()+'</div></div>'}
function names(k,i){var a=S.p[k];if(!a.length)return 'לא נבחר';return a.map(function(v){var o=OPT[k].find(function(o){return o[0]===v});return o?o[1]:''}).join(', ')}
function tMe(){var p=S.p,rows=[['city','עיר',esc(p.city)],['chain','רשת',chain(p.chain).name],['people','סועדים',plural(p.adults,'מבוגר אחד','מבוגרים')+(p.kids?', '+plural(p.kids,'ילד אחד','ילדים'):'')],['nights','ערבים',p.nights.slice().sort().map(function(n){return HS[n]}).join(' ')],['diet','תזונה',(OPT.diet.find(function(o){return o[0]===p.diet})||['',''])[1]],['allergy','אלרגיות',names('allergy')],['avoid','לא אוכלים',names('avoid')],['love','אוהבים',names('love')],['prio','חשוב לנו',names('prio')],['style','סגנון',names('style')],['cuis','מטבחים',names('cuis')],['spice','חריפות',OPT.spice[p.spice]],['time','זמן בישול',(OPT.time.find(function(o){return o[0]===p.time})||['',''])[1]],['eq','ציוד',names('eq')],['pantry','מזווה',plural(p.pantry.length,'מוצר אחד','מוצרים')],['budget','תקציב',nis0(p.budget)+(p.period==='month'?' לחודש':' לשבוע')]];
  return '<div class="top"><h1>פרופיל</h1></div><div class="scroll"><p class="note">שינוי נשמר מיד. כדי שהתפריט יתעדכן, בונים תוכנית חדשה.</p>'+B('newplan','cta','לבנות תוכנית חדשה')+'<div style="height:8px"></div>'+rows.map(function(r){return B('edit','item','<span class="t"><small>'+r[1]+'</small><b>'+r[2]+'</b></span><span class="mute" style="transform:scaleX(-1)">'+ln('back',20)+'</span>','data-v="'+r[0]+'"')}).join('')+'<div class="sec"><h3>מידע</h3></div>'+[['about','איך מחושבים המחירים'],['privacy','פרטיות'],['access','נגישות'],['credits','קרדיט לתמונות']].map(function(r){return B('info','item','<span class="t"><b>'+r[1]+'</b></span>','data-v="'+r[0]+'"')}).join('')+B('reset','item','<span class="t"><b style="color:var(--tomato)">התחלה מחדש</b></span>')+'</div>'}

/* גיליונות */
function sheet(){var s=V.sheet;
  if(s.t==='rec')return recSheet(s);if(s.t==='cook')return cookSheet(s);
  var hd=function(t){return '<div class="top"><h1>'+t+'</h1>'+B('close','rnd',ln('x'),'aria-label="סגירה"')+'</div>'};
  if(s.t==='pick'){var wkI=S.plan.weeks.findIndex(function(w){return w.days.some(function(d){return d.d===s.d})}),cur=S.plan.weeks[wkI].days.find(function(d){return d.d===s.d}).id,have=S.plan.weeks[wkI].days.map(function(d){return d.id}),b0=weekCart(wkI).total;
    var l=REC.filter(function(r){return r.id!==cur&&E.hardOk(r,S.p)});if(l.length<3)l=REC.filter(function(r){return r.id!==cur&&E.hardOk(r,S.p,true)});
    var tot=l.length,sc0={},lim=s.n||40;l.forEach(function(r){sc0[r.id]=s.sort==='price'?E.mealCost(r.id,mult(),S.p.pantry,S.p.chain,live):-(E.score(r,S.p,S.fav)-(have.indexOf(r.id)>=0?6:0))});l.sort(function(a,b){return sc0[a.id]-sc0[b.id]});if(s.sort!=='price')l=mix(l.slice(0,Math.max(lim*3,120)));l=l.slice(0,s.sort==='price'?lim*2:lim);
    l=l.map(function(r){var ms=S.plan.weeks[wkI].days.filter(function(d){return d.id&&d.d!==s.d}).map(function(d){return {id:d.id,mult:(d.serv||E.portions(S.p))/4}});ms.push({id:r.id,mult:mult()});return {r:r,df:E.cart(ms,S.p.pantry,S.p.chain,live).total-b0,v:E.score(r,S.p,S.fav)-(have.indexOf(r.id)>=0?6:0)}});
    if(s.sort==='price')l.sort(function(a,b){return a.df-b.df});l=l.slice(0,lim);
    return '<div class="sheet" role="dialog" aria-label="בחירת ארוחה">'+hd(cur?'במה להחליף?':'מה מוסיפים?')+'<div class="scroll"><p class="note">'+dlabel(s.d)+'. ליד כל מנה: כמה היא משנה את הקנייה.</p><div class="seg">'+B('psort','','הכי מתאים',pr(s.sort!=='price')+' data-v="fit"')+B('psort','','הכי זול',pr(s.sort==='price')+' data-v="price"')+'</div>'+(cur?B('rmdin','add','להסיר את הארוחה מהיום הזה','style="margin-top:12px;color:var(--tomato)"'):'')+l.map(function(x){return B('choose','mini','<img loading="lazy" src="img/'+x.r.img+'.jpg" alt=""><span class="sp"><b>'+x.r.t+'</b><span class="mute sm">'+x.r.m+' דק׳</span></span><span class="num" dir="ltr" style="color:'+(x.df>0?'var(--tomato)':'var(--blue)')+'">'+(x.df>0?'+':'−')+nis0(Math.abs(x.df))+'</span>','data-id="'+x.r.id+'" style="margin-top:10px"')}).join('')+(tot>l.length?B('pmore','cta alt','עוד אפשרויות','style="margin-top:14px"'):'')+'</div></div>'}
  if(s.t==='compare'){var w=lw(),cs=CHAINS.filter(function(c){return liveChain(c.id)}).map(function(c){var k=weekCart(w,c.id);return {c:c,t:k.total,m:k.items.length-k.live,n:k.items.length,u:live.chains[c.id].updated}}).sort(function(a,b){return a.t-b.t});
    return '<div class="sheet" role="dialog" aria-label="השוואת רשתות">'+hd('אותה קנייה, כל הרשתות')+'<div class="scroll">'+(cs.length?'<p class="note">מהזול ליקר. מוצר שאין לו מחיר ברשת מחושב לפי הערכה.</p>'+cs.map(function(x,i){return B('pickchain','item','<span class="chain" style="background:'+x.c.color+';width:96px;flex:none">'+x.c.name+'</span><span class="t"><small>עודכן '+ago(x.u)+(x.m?'<br>'+(x.n-x.m)+' מתוך '+x.n+' מוצרים נמצאו':'')+'</small></span><span class="p" style="font-size:21px">'+nis(x.t)+'</span>',pr(S.p.chain===x.c.id)+' data-v="'+x.c.id+'"')}).join(''):'<div class="center" style="padding:40px 8px">'+ic('shopping-cart',84)+'<h2 style="margin:16px 0 8px">אין כרגע מחירים חיים</h2><p class="mute">ההשוואה מופיעה כאן ברגע שקובצי המחירים של הרשתות נטענים. עד אז כל הסכומים באפליקציה הם הערכה אחת, זהה לכל הרשתות.</p></div>'+B('reload','cta alt','לנסות שוב'))+'</div></div>'}
  if(s.t==='info'){var T={
    about:['איך מחושבים המחירים','<p>רשתות המזון הגדולות בישראל מחויבות בחוק לפרסם את מחירי המוצרים בקבצים פתוחים. האפליקציה קוראת את הקבצים, מתאימה לכל מצרך את המוצר הזול שמתאים לו, ומחשבת את הסל.</p><h3>מחיר הרשת</h3><p>זהו המחיר האמצעי בין כמה סניפים של אותה רשת. בסניף שלכם הוא יכול להיות מעט שונה.</p><h3>מבצעים</h3><p>מחירי מועדון ומבצעים לא נכללים, ולכן בקופה זה יכול לצאת זול יותר.</p><h3>מחיר משוער</h3><p>כשאין מחיר חי למוצר, מוצגת הערכה לפי המחיר האמצעי שנאסף מהרשתות, והדבר נכתב ליד הסכום.</p><h3>מחיר למנה</h3><p>מחושב לפי הכמות שנכנסת למנה. בקופה משלמים על אריזה שלמה, ולכן סכום הקנייה גבוה יותר.</p><h3>ערכים תזונתיים</h3><p>הערכים במתכונים הם הערכה כללית ולא ייעוץ תזונתי.</p>'],
    privacy:['פרטיות','<p>ההעדפות, התוכניות והרשימות נשמרות רק במכשיר שלכם. אין הרשמה, ואנחנו לא מקבלים אותן.</p><h3>פרסומות</h3><p>באפליקציה מוצגות פרסומות של Google AdMob, שיכולה להשתמש במזהה הפרסום של המכשיר לפי ההרשאות שנתתם. אפשר לשנות זאת בהגדרות המכשיר.</p><h3>מחיקה</h3><p>"התחלה מחדש" בפרופיל, או הסרת האפליקציה, מוחקת הכול.</p>'],
    access:['נגישות','<p>האפליקציה תומכת בקורא מסך, בניווט במקלדת ובהפחתת תנועה, ובנויה בניגודיות גבוהה ובכפתורים גדולים.</p><p style="margin-top:12px">נתקלתם בבעיה? כתבו לנו: social@sapirfamily.co.il</p>'],
    credits:['קרדיט לתמונות','<p>התמונות מוויקישיתוף, ברישיון חופשי. הן נחתכו והוקטנו, ומתכונים דומים חולקים תמונה, כך שהמנה בתמונה יכולה להיות שונה מעט מהמתכון. האייקונים: Fluent Emoji של Microsoft, ברישיון MIT.</p>'+Object.keys(CREDITS).map(function(k){var c=CREDITS[k];return '<p class="sm" style="margin-top:12px"><b dir="ltr" style="overflow-wrap:anywhere">'+esc(c[0].replace(/\.\w+$/,''))+'</b><br><a dir="ltr" style="color:var(--blue);overflow-wrap:anywhere" target="_blank" rel="noopener" href="https://commons.wikimedia.org/wiki/File:'+encodeURIComponent(c[0].replace(/ /g,'_'))+'">'+esc(c[1])+', '+c[2]+'</a></p>'}).join('')]}[s.v];
    return '<div class="sheet" role="dialog" aria-label="'+T[0]+'">'+hd(T[0])+'<div class="scroll txt" style="padding-top:16px">'+T[1]+'</div></div>'}
  return ''}
function planDay(d){var f=null;if(S.plan&&d)S.plan.weeks.forEach(function(w){w.days.forEach(function(x){if(x.d===d)f=x})});return f}
function serv(s){var d=planDay(s.d);return s.serv||(d&&d.serv)||E.portions(S.p)}
function recSheet(s){var r=RB[s.id],n=serv(s),m=n/4,d=planDay(s.d),W=d&&d.id===r.id,al=Object.keys(r.al).map(function(a){return OPT.allergy.find(function(o){return o[0]===a})[1]});
  return '<div class="sheet" role="dialog" aria-label="'+r.t+'"><div class="float">'+B('close','rnd',ln('back'),'aria-label="חזרה"')+B('fav','rnd',heart(S.fav.indexOf(r.id)>=0),'data-id="'+r.id+'" aria-label="שמירה למועדפים" '+pr(S.fav.indexOf(r.id)>=0))+'</div><div class="scroll"><div class="photo"><img src="img/'+r.img+'.jpg" alt="'+r.t+'"></div><div style="padding-top:16px">'+(W?'<span class="mute">'+dlabel(s.d)+'</span>':'')+'<h1>'+r.t+'</h1><p class="mute" style="margin-top:6px">'+r.d+'</p></div><div class="facts" style="grid-template-columns:repeat(3,1fr)"><div><b>'+r.m+' דק׳</b>זמן</div><div><b>'+nis(E.mealCost(r.id,1/4,S.p.pantry,S.p.chain,live))+'</b>למנה</div><div><b>'+OPT.spice[r.sp].replace('!','')+'</b>חריפות</div></div><div class="row" style="background:var(--wash);border-radius:16px;padding:8px 12px">'+B('serv','rnd',ln('minus'),'data-v="-1" aria-label="פחות מנות" style="background:#fff"'+(n<=1?' disabled':''))+'<span class="sp center"><b class="num" style="font-size:22px">'+plural(Math.round(n*10)/10,'מנה אחת','מנות')+'</b>'+(!s.serv&&!(d&&d.serv)&&S.p.kids?'<small class="mute" style="display:block">ילד מחושב כ־0.6 מנה</small>':'')+'</span>'+B('serv','rnd',ln('plus'),'data-v="1" aria-label="עוד מנות" style="background:#fff"')+'</div><div class="sec"><h2>ערכים תזונתיים</h2><span class="mute sm">הערכה למנה</span></div><div class="facts" style="margin-top:4px"><div><b>'+r.n[0]+'</b>קלוריות</div><div><b>'+r.n[1]+' ג׳</b>חלבון</div><div><b>'+r.n[2]+' ג׳</b>פחמימות</div><div><b>'+r.n[3]+' ג׳</b>שומן</div></div><div class="sec"><h2>מצרכים</h2></div>'+r.i.map(function(x){var g=ING[x[0]],hm=S.p.pantry.indexOf(x[0])>=0;return '<div class="item" style="min-height:52px">'+ic(g.icon,28)+'<span class="t"><b>'+g.name+'</b>'+(hm?'<small>יש בבית</small>':'')+'</span><span>'+E.qty(x[0],x[1]*m)+'</span></div>'}).join('')+(al.length?'<p class="note">מכיל: '+al.join(', ')+'. לבדוק גם את התווית על המוצרים.</p>':'')+'<div class="sec"><h2>הכנה</h2></div><ol class="steps">'+r.s.map(function(t,i){return '<li><b>'+(i+1)+'</b><span>'+t.split('|')[0]+'</span></li>'}).join('')+'</ol><div class="tip"><b>טיפ</b><p>'+r.tip+'</p><b>שאריות</b><p>'+r.l+'</p></div></div><div class="foot btns" style="margin:0">'+B('cook','cta',ln('play',18)+'&nbsp; מתחילים לבשל','data-id="'+r.id+'"'+(s.d?' data-d="'+s.d+'"':''))+(W?B('swap','cta alt','החלפה','data-d="'+s.d+'" style="flex:.5"'):B('toplan','cta alt','לתוכנית','data-id="'+r.id+'" style="flex:.55"'))+'</div></div>'}
var tm={end:0,left:0,on:false,iv:null};
function cookSheet(s){var r=RB[s.id],t=r.s[s.i].split('|'),last=s.i===r.s.length-1;
  return '<div class="sheet cook" role="dialog" aria-label="מצב בישול"><div class="whead">'+B('close','rnd',ln('x'),'aria-label="יציאה ממצב בישול" style="background:rgba(255,255,255,.14);color:#fff"')+'<div class="bar" style="background:rgba(255,255,255,.2)"><i style="background:var(--tag);width:'+((s.i+1)/r.s.length*100)+'%"></i></div><span>'+(s.i+1)+' מתוך '+r.s.length+'</span></div><div class="scroll"><p>'+t[0]+'</p>'+(t[1]||tm.on||tm.left?'<div class="center">'+(tm.on||tm.left>0||tm.end===-1?'<div class="timer" id="tmr">'+tmTxt()+'</div>'+B('tstop','chip','עצירת הטיימר','style="background:none;color:#fff;margin:auto"'):B('tgo','cta yel','טיימר ל־'+(t[1]==='1'?'דקה':t[1]+' דקות'),'data-v="'+t[1]+'"'))+'</div>':'')+'</div><div class="foot btns" style="margin:0;background:none">'+B('cnext','cta yel',last?'בתיאבון!':'הבא')+(s.i?B('cprev','cta','הקודם','style="flex:.5"'):'')+'</div></div>'}
function tmTxt(){var l=Math.max(0,Math.ceil((tm.end-Date.now())/1000));return tm.end===-1?'מוכן!':Math.floor(l/60)+':'+('0'+l%60).slice(-2)}
function beep(){try{var a=new (window.AudioContext||window.webkitAudioContext)();[0,.3,.6].forEach(function(t){var o=a.createOscillator(),g=a.createGain();o.frequency.value=880;o.connect(g);g.connect(a.destination);g.gain.setValueAtTime(.25,a.currentTime+t);g.gain.exponentialRampToValueAtTime(.001,a.currentTime+t+.22);o.start(a.currentTime+t);o.stop(a.currentTime+t+.25)})}catch(e){}try{navigator.vibrate&&navigator.vibrate([300,120,300])}catch(e){}}
function tstart(m){tm.end=Date.now()+m*6e4;tm.on=true;clearInterval(tm.iv);tm.iv=setInterval(function(){if(Date.now()>=tm.end&&tm.on){tm.on=false;tm.end=-1;clearInterval(tm.iv);beep();if(!V.sheet||V.sheet.t!=='cook')toast('הטיימר הסתיים')}var e=document.getElementById('tmr');if(e)e.textContent=tmTxt()},250)}
function tstop(){clearInterval(tm.iv);tm={end:0,left:0,on:false,iv:null}}
var wake=null;function keepOn(on){try{if(on&&navigator.wakeLock)navigator.wakeLock.request('screen').then(function(w){wake=w},function(){});else if(wake){wake.release();wake=null}}catch(e){}}

function pop(){var s=V.pop,x='';
  if(s.t==='menu')x='<h2>התוכנית</h2>'+[['newweek','swap','ארוחות חדשות לשבוע הזה'],['newplan','cal','תוכנית חדשה ותקציב חדש'],['share','share','שיתוף רשימת הקניות'],['compare','scale','השוואת רשתות']].map(function(r){return B(r[0],'item',ln(r[1])+'<span class="t"><b>'+r[2]+'</b></span>')}).join('');
  if(s.t==='addx')x='<h2>הוספת מוצר</h2><p class="mute">כל מה שלא קשור לארוחות: חיתולים, קפה, סבון.</p><input class="search" id="xn" maxlength="60" autocomplete="off" aria-label="שם המוצר" placeholder="שם המוצר" style="margin-top:12px"><input class="search" id="xp" inputmode="decimal" autocomplete="off" aria-label="מחיר, לא חובה" placeholder="מחיר בשקלים (לא חובה)" style="margin-top:10px">'+B('addxok','cta','הוספה לרשימה','style="margin-top:12px"');
  if(s.t==='days')x='<h2>לאיזה יום?</h2>'+S.plan.weeks[lw()].days.map(function(d){return B('setday','item','<span class="t"><b>'+dlabel(d.d)+', '+day(d.d).getDate()+'.'+(day(d.d).getMonth()+1)+'</b><small>'+(d.id?'במקום '+RB[d.id].t:'ערב פנוי')+'</small></span>','data-d="'+d.d+'"')}).join('');
  if(s.t==='reset')x='<h2>להתחיל מחדש?</h2><p class="mute">התוכנית, הרשימה, המועדפים וההעדפות יימחקו מהמכשיר.</p><div class="btns" style="margin-top:16px">'+B('resetok','cta','למחוק הכול','style="background:var(--tomato)"')+B('nopop','cta alt','ביטול')+'</div>';
  if(s.t==='none')x='<h2>לא נמצא מתכון שמתאים</h2><p class="mute">השילוב של תזונה, אלרגיות ומה שלא אוכלים לא השאיר אף מתכון. נסו לבטל משהו ברשימת "לא נכנס לצלחת".</p>'+B('fixavoid','cta','לעדכן את הרשימה','style="margin-top:16px"');
  if(s.t==='share')x='<h2>רשימת הקניות</h2><textarea readonly aria-label="רשימת הקניות" style="width:100%;height:220px;border:2px solid var(--line);border-radius:14px;padding:12px;font:inherit;margin:12px 0">'+esc(s.x)+'</textarea>'+B('copy','cta','העתקה');
  return '<div class="pop" data-a="nopop"><div role="dialog" aria-modal="true">'+x+'</div></div>'}
function listText(){var w=lw(),ct=weekCart(w),o=['רשימת קניות, '+NAME,chain(S.p.chain).name+': '+nis(ct.total+extraSum())+(ct.live?'':' (מחיר משוער)'),''];Object.keys(CATS).forEach(function(k){var l=ct.items.filter(function(i){return ING[i.id].cat===k});if(l.length){o.push('*'+CATS[k]+'*');l.forEach(function(i){o.push((S.check[w+':'+i.id]?'✓ ':'▢ ')+ING[i.id].name+', '+E.buyText(i))});o.push('')}});if(S.extra.length){o.push('*עוד*');S.extra.forEach(function(x){o.push((x.on?'✓ ':'▢ ')+x.n)})}return o.join('\n')}

/* פעולות */
function openRec(id,d){V.sheet={t:'rec',id:id,d:d};S.opened++;save();render()}
var A={
 start:function(){V.v='wiz';V.step=0;render()},
 wback:function(){if(V.edit){V.edit=false;V.v='main';V.tab='me';return render()}if(V.step)V.step--;else if(S.plan)V.v='main';else V.v='hi';render()},
 next:function(){var s=STEPS[V.step];V.cq=V.pq='';
   if(V.edit){V.edit=false;V.v='main';V.tab='me';bud();save();return render()}
   save();if(s.k==='city'){return mapScreen(function(){V.v='wiz';V.step++;render()})}
   if(s.k==='budget')return startBuild();V.step++;if(STEPS[V.step].k==='budget')bud();render()},
 set:function(e){var k=e.dataset.k,v=e.dataset.v;S.p[k]=e.dataset.n?+v:v;rr()},
 tog:function(e){var a=S.p[e.dataset.k],v=e.dataset.v,i=a.indexOf(v);if(i>=0)a.splice(i,1);else{if(e.dataset.max&&a.length>=+e.dataset.max)a.shift();a.push(v)}
   if(i<0&&e.dataset.k==='love'){var x=S.p.avoid.indexOf(v);if(x>=0)S.p.avoid.splice(x,1)}if(i<0&&e.dataset.k==='avoid'){var y=S.p.love.indexOf(v);if(y>=0)S.p.love.splice(y,1)}rr()},
 flip:function(e){S.p[e.dataset.k]=!S.p[e.dataset.k];rr()},
 inc:function(e){S.p[e.dataset.k]++;S.p.budget=0;rr()},dec:function(e){S.p[e.dataset.k]--;S.p.budget=0;rr()},
 night:function(e){var v=+e.dataset.v,a=S.p.nights,i=a.indexOf(v);i>=0?a.splice(i,1):a.push(v);S.p.budget=0;rr()},
 basics:function(){var all=BASIC.every(function(b){return S.p.pantry.indexOf(b)>=0});S.p.pantry=S.p.pantry.filter(function(i){return BASIC.indexOf(i)<0});if(!all)S.p.pantry=S.p.pantry.concat(BASIC);rr()},
 period:function(e){if(S.p.period!==e.dataset.v){S.p.budget=Math.round((e.dataset.v==='month'?S.p.budget*4:S.p.budget/4)/10)*10;S.p.period=e.dataset.v}rr()},
 draw:function(e){var r=bud(),n=0,f=r.lo+Math.round(Math.random()*(r.hi-r.lo)*.75/10)*10,b=document.getElementById('bv');e.disabled=true;var t=setInterval(function(){if(++n>(RED?1:16)){clearInterval(t);S.p.budget=f;rr();return}if(document.body.contains(b))b.textContent=(r.lo+Math.round(Math.random()*(r.hi-r.lo)/10)*10).toLocaleString('he-IL')},75)},
 tomain:function(){V.v='main';V.tab='plan';V.relaxed=false;render()},
 rebuild:function(){startBuild(V.week)},newweek:function(){startBuild(lw())},
 newplan:function(){V.pop=V.sheet=null;V.edit=false;V.v='wiz';V.step=STEPS.length-1;bud();render()},
 tab:function(e){V.tab=e.dataset.v;if(V.tab!=='plan'&&V.week<0)V.week=0;V.rq='';V.rn=40;render()},
 week:function(e){V.week=+e.dataset.v;rr()},
 open:function(e){openRec(e.dataset.id,e.dataset.d)},
 close:function(){var was=V.sheet&&V.sheet.t;if(was==='cook'){keepOn(false);if(!tm.on)tstop();V.sheet={t:'rec',id:V.sheet.id,d:V.sheet.d};return render()}
   var go=function(){V.sheet=null;render()};if(was==='rec'&&S.opened%4===0)ADS.inter(go);else go()},
 fav:function(e){var i=S.fav.indexOf(e.dataset.id);i>=0?S.fav.splice(i,1):S.fav.push(e.dataset.id);rr()},
 serv:function(e){var s=V.sheet,d=planDay(s.d),n=Math.max(1,Math.min(30,Math.round(serv(s))+(+e.dataset.v)));if(d&&d.id===s.id)d.serv=n;else s.serv=n;rr()},
 cook:function(e){tstop();V.sheet={t:'cook',id:e.dataset.id,d:e.dataset.d,i:0};keepOn(true);render()},
 cnext:function(){var s=V.sheet;if(tm.end===-1)tstop();if(s.i<RB[s.id].s.length-1){s.i++;rr()}else{keepOn(false);tstop();V.sheet=null;render();toast('בתיאבון!')}},
 cprev:function(){V.sheet.i--;rr()},tgo:function(e){tstart(+e.dataset.v);rr()},tstop:function(){tstop();rr()},
 swap:function(e){V.sheet={t:'pick',d:e.dataset.d};render()},adddin:function(e){V.sheet={t:'pick',d:e.dataset.d};render()},
 psort:function(e){V.sheet.sort=e.dataset.v;rr()},
 choose:function(e){var d=planDay(V.sheet.d);d.id=e.dataset.id;delete d.serv;V.sheet=null;render();toast('התוכנית ורשימת הקניות עודכנו')},
 rmdin:function(){var d=planDay(V.sheet.d);d.id=null;delete d.serv;V.sheet=null;render();toast('הארוחה הוסרה')},
 toplan:function(e){V.pop={t:'days',id:e.dataset.id};render()},
 setday:function(e){var d=planDay(e.dataset.d);d.id=V.pop.id;delete d.serv;V.pop=V.sheet=null;V.tab='plan';render();toast('נוסף לתוכנית')},
 chk:function(e){var k=e.dataset.v;if(S.check[k])delete S.check[k];else S.check[k]=1;rr()},
 chkx:function(e){var x=S.extra[+e.dataset.v];x.on=!x.on;rr()},delx:function(e){S.extra.splice(+e.dataset.v,1);rr()},
 addx:function(){V.pop={t:'addx'};render();var i=document.getElementById('xn');if(i)i.focus()},
 addxok:function(){var n=document.getElementById('xn').value.trim(),p=parseFloat(document.getElementById('xp').value.replace(',','.'));if(!n){document.getElementById('xn').focus();return}S.extra.push({n:n,p:p>0&&p<1e5?Math.round(p*100)/100:0,on:false});V.pop=null;rr()},
 share:async function(){var x=listText();V.pop=null;var C=window.Capacitor;
   try{if(C&&C.isNativePlatform&&C.isNativePlatform()&&C.Plugins.Share){await C.Plugins.Share.share({title:'רשימת קניות',text:x});return}if(navigator.share&&/Mobi|Android|iPhone|iPad/.test(navigator.userAgent)){await navigator.share({text:x});return}}catch(e){if(e&&(e.name==='AbortError'||/cancel/i.test(e.message||'')))return}
   V.pop={t:'share',x:x};render()},
 copy:function(){var t=document.querySelector('.pop textarea'),ok=function(){V.pop=null;render();toast('הרשימה הועתקה')};var old=function(){t.focus();t.select();try{if(document.execCommand('copy'))return ok()}catch(e){}toast('סמנו את הטקסט והעתיקו')};try{navigator.clipboard.writeText(t.value).then(ok,old)}catch(e){old()}},
 compare:function(){V.pop=null;V.sheet={t:'compare'};render()},pickchain:function(e){S.p.chain=e.dataset.v;V.sheet=null;render();toast('עברנו ל'+chain(S.p.chain).name)},
 reload:function(){loadPrices(true)},
 rf:function(e){V.rf=e.dataset.v;V.rn=40;rr();var x=$.querySelector('.scroll');if(x)x.scrollTop=0},
 rmore:function(){V.rn+=40;document.getElementById('rl').innerHTML=recList()},
 pmore:function(){V.sheet.n=(V.sheet.n||40)+40;rr()},
 edit:function(e){V.edit=true;V.v='wiz';V.step=STEPS.findIndex(function(s){return s.k===e.dataset.v});if(e.dataset.v==='budget')bud();render()},
 info:function(e){V.sheet={t:'info',v:e.dataset.v};render()},
 menu:function(){V.pop={t:'menu'};render()},nopop:function(){V.pop=null;rr()},
 fixavoid:function(){V.pop=null;V.v='wiz';V.step=STEPS.findIndex(function(s){return s.k==='avoid'});render()},
 reset:function(){V.pop={t:'reset'};render()},
 resetok:function(){try{localStorage.removeItem(KEY)}catch(e){}S={p:JSON.parse(JSON.stringify(D0)),plan:null,check:{},extra:[],fav:[],opened:0};V={v:'hi',tab:'plan',step:0,week:0,sheet:null,pop:null,rq:'',rf:'all',rn:40,pq:'',cq:''};render()}
};
$.addEventListener('click',function(ev){var e=ev.target.closest('[data-a]');if(!e||e.disabled)return;if(e.classList.contains('pop')&&ev.target!==e)return;var f=A[e.dataset.a];if(f){f(e);if(S.p&&e.dataset.a!=='resetok')save()}});
$.addEventListener('input',function(ev){var e=ev.target,v=e.value;
  if(e.id==='budget'){S.p.budget=+v;document.getElementById('bv').textContent=S.p.budget.toLocaleString('he-IL');document.getElementById('bs').textContent=budSub()}
  if(e.id==='spice'){S.p.spice=+v;var c=document.getElementById('chili');c.style.filter=+v?'none':'grayscale(1)';c.style.transform='scale('+(.75+v*.14)+')';document.getElementById('chilit').textContent=OPT.spice[+v]}
  if(e.id==='cq'){V.cq=v.trim();var l=CITIES.filter(function(c){return c.indexOf(V.cq)>=0});document.getElementById('clist').innerHTML=cityList(l.length?l:['יישוב אחר'])}
  if(e.id==='pq'){V.pq=v.trim();document.getElementById('plist').innerHTML=pantryList()}
  if(e.id==='rq'){V.rq=v.trim();V.rn=40;document.getElementById('rl').innerHTML=recList()}});
$.addEventListener('change',function(e){if(e.target.type==='range')save()});
document.addEventListener('keydown',function(e){if(e.key==='Escape'){if(V.pop)A.nopop();else if(V.sheet)A.close()}if(e.key==='Enter'&&e.target.id==='xp')A.addxok()});
function goBack(){if(document.querySelector('.inter')){document.querySelector('.inter .x').click();return true}if(V.pop){A.nopop();return true}if(V.sheet){A.close();return true}if(V.v==='wiz'){A.wback();return true}if(V.v==='done'){A.tomain();return true}if(V.v==='main'&&V.tab!=='plan'){V.tab='plan';render();return true}return false}
/* מחירים חיים */
function loadPrices(say){return fetch(CFG.PRICES+(CFG.PRICES.indexOf('?')<0?'?':'&')+'t='+Math.floor(Date.now()/3e5),{cache:'no-store'}).then(function(r){if(!r.ok)throw 0;return r.json()}).then(function(j){if(!j||!j.chains)throw 0;var ch=JSON.stringify(j)!==JSON.stringify(live);live=j;try{localStorage.setItem(KEY+'.prices',JSON.stringify(j))}catch(e){}if(ch&&V.v==='main'&&!V.pop&&(!V.sheet||V.sheet.t==='compare')&&document.activeElement.tagName!=='INPUT')rr()}).catch(function(){if(say)toast('אין כרגע חיבור למחירים. נסו שוב בעוד כמה דקות')})}
try{live=JSON.parse(localStorage.getItem(KEY+'.prices')||'null')}catch(e){}
loadPrices();setInterval(loadPrices,CFG.REFRESH_MIN*6e4);document.addEventListener('visibilitychange',function(){if(!document.hidden)loadPrices()});
var CP=window.Capacitor&&window.Capacitor.Plugins;if(CP&&CP.App&&window.Capacitor.isNativePlatform())CP.App.addListener('backButton',function(){if(!goBack())CP.App.exitApp()});
window.__app={V:V,get S(){return S},render:render,back:goBack};
render();ADS.start();
})();
