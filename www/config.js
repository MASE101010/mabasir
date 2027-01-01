/* הגדרות. אחרי ההעלאה לאוויר מחליפים כאן את כתובת המחירים ואת מזהי AdMob. */
window.CFG={
  PRICES:'prices.json',
  PRICES_NATIVE:'https://raw.githubusercontent.com/MASE101010/mabasir/data/prices.json', /* הכתובת שהאפליקציה בטלפון קוראת ממנה */
  REFRESH_MIN:10,
  INTER_GAP_SEC:180,
  ADMOB:{test:true,
    android:{banner:'ca-app-pub-3940256099942544/9214589741',inter:'ca-app-pub-3940256099942544/1033173712'},
    ios:{banner:'ca-app-pub-3940256099942544/2435281174',inter:'ca-app-pub-3940256099942544/4411468910'}},
  HOUSE:[
    {g:'נ',t:'נחש את המילה',s:'משחק מילים בעברית, מילה אחרי מילה',u:'https://sapirfamily.co.il/nahesh'},
    {g:'ס',t:'האפליקציות של משפחת ספיר',s:'משחקים וסרטונים לכל המשפחה',u:'https://sapirfamily.co.il/apps'}]
};
if(window.Capacitor&&Capacitor.isNativePlatform&&Capacitor.isNativePlatform())CFG.PRICES=CFG.PRICES_NATIVE;
