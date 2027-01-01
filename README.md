# מה בסיר

ארוחות ערב לפי תקציב, בעברית ובשקלים, עם מחירי רשתות השיווק.

- `www/` האפליקציה. `catalog.js` מצרכים וכללי זיהוי, `recipes.js` מתכונים, `engine.js` התכנון והסל, `config.js` כתובת מחירים ומזהי פרסומות.
- `pipeline/prices.py` איסוף קובצי שקיפות המחירים ובניית `prices.json`.
- `.github/workflows/prices.yml` רץ כל שעה ומעלה ל-GitHub Pages. `android.yml` בונה APK.

## לפני חנויות
1. ב-`www/config.js`: מזהי AdMob אמיתיים ו-`test:false`. במשתני ה-repo: `ADMOB_ANDROID`, `ADMOB_IOS`.
2. חסומות מחוץ לישראל (לפי בדיקת פרויקט הסורק, 28.12.2026): קרפור ויינות ביתן, ויקטורי, חצי חינם, מחסני השוק, נתיב החסד. הן צריכות runner בישראל.

בדיקות: `npm test`
