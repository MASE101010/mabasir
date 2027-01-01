/* פרסומות: AdMob באפליקציה, פרסומת עצמית בדפדפן. הבאנר תמיד מתחת לתפריט ולא מכסה תוכן. */
(function(){
var C=window.CFG,cap=window.Capacitor,nat=cap&&cap.isNativePlatform&&cap.isNativePlatform(),A=nat&&cap.Plugins&&cap.Plugins.AdMob;
var ids=A?C.ADMOB[cap.getPlatform()]:null,last=Date.now(),ready=false,el=document.getElementById('banner'),k=0;
var ec=function(s){return String(s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})};
function house(){var h=C.HOUSE[k++%C.HOUSE.length];el.innerHTML='<a href="'+ec(h.u)+'" target="_blank" rel="noopener"><span class="adic" aria-hidden="true">'+ec(h.g)+'</span><span style="flex:1"><b>'+ec(h.t)+'</b><small>'+ec(h.s)+'</small></span><span class="ad">פרסומת</span></a>'}
function prep(){return A.prepareInterstitial({adId:ids.inter,isTesting:C.ADMOB.test}).then(function(){ready=true}).catch(function(){ready=false})}
async function start(){
  house();setInterval(house,12000);
  if(!A)return;
  try{
    await A.initialize({initializeForTesting:C.ADMOB.test});
    try{var ci=await A.requestConsentInfo();if(ci.isConsentFormAvailable&&ci.status==='REQUIRED')await A.showConsentForm()}catch(e){}
    A.addListener('bannerAdSizeChanged',function(s){if(s&&s.height>0){el.style.height='calc('+s.height+'px + var(--sb))';el.innerHTML=''}});
    A.addListener('interstitialAdDismissed',function(){ready=false;last=Date.now();done();prep()});
    A.addListener('interstitialAdFailedToShow',function(){ready=false;done();prep()});
    await A.showBanner({adId:ids.banner,adSize:'ADAPTIVE_BANNER',position:'BOTTOM_CENTER',margin:0,isTesting:C.ADMOB.test});
    prep();
  }catch(e){house()}
}
var cb=null;function done(){var f=cb;cb=null;if(f)f()}
/* נקרא רק ברגעי מעבר טבעיים. אם אין פרסומת מוכנה ממשיכים מיד. */
function inter(next){
  next=next||function(){};
  if(Date.now()-last<C.INTER_GAP_SEC*1000)return next();
  if(A){if(!ready)return next();cb=next;last=Date.now();setTimeout(done,90000);A.showInterstitial().catch(done);return}
  last=Date.now();var h=C.HOUSE[k%C.HOUSE.length],d=document.createElement('div');d.className='inter';d.setAttribute('role','dialog');d.setAttribute('aria-label','פרסומת');
  d.innerHTML='<button class="x">סגירה</button><span class="adic" aria-hidden="true">'+ec(h.g)+'</span><h1>'+ec(h.t)+'</h1><p>'+ec(h.s)+'</p><a class="cta" style="text-decoration:none" target="_blank" rel="noopener" href="'+ec(h.u)+'">לפרטים</a><small>פרסומת</small>';
  d.querySelector('.x').onclick=function(){d.remove();next()};document.getElementById('root').appendChild(d);d.querySelector('.x').focus();
}
window.ADS={start:start,inter:inter,_age:function(){last=0}};
})();
