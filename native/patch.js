// מוסיף את מזהי AdMob לפרויקטים שנוצרו ב-cap add. ברירת המחדל: מזהי הבדיקה הרשמיים של Google.
const fs=require('fs');
const AND=process.env.ADMOB_ANDROID||'ca-app-pub-3940256099942544~3347511713',IOS=process.env.ADMOB_IOS||'ca-app-pub-3940256099942544~1458002511';
const m='android/app/src/main/AndroidManifest.xml';
if(fs.existsSync(m)){let s=fs.readFileSync(m,'utf8');s=s.replace(/\s*<meta-data android:name="com.google.android.gms.ads.APPLICATION_ID"[^>]*\/>/,'').replace('</application>','    <meta-data android:name="com.google.android.gms.ads.APPLICATION_ID" android:value="'+AND+'"/>\n    </application>');
 if(!/screenOrientation/.test(s))s=s.replace('<activity','<activity android:screenOrientation="portrait"');fs.writeFileSync(m,s)}
const p='ios/App/App/Info.plist';
if(fs.existsSync(p)){let s=fs.readFileSync(p,'utf8');const add=(k,v)=>{if(!s.includes('<key>'+k+'</key>'))s=s.replace(/<\/dict>\s*<\/plist>\s*$/,'\t<key>'+k+'</key>\n\t'+v+'\n</dict>\n</plist>\n')};
 add('GADApplicationIdentifier','<string>'+IOS+'</string>');add('NSUserTrackingUsageDescription','<string>המזהה משמש להצגת פרסומות רלוונטיות יותר.</string>');add('ITSAppUsesNonExemptEncryption','<false/>');
 add('SKAdNetworkItems','<array><dict><key>SKAdNetworkIdentifier</key><string>cstr6suwn9.skadnetwork</string></dict></array>');fs.writeFileSync(p,s)}
console.log('native patched');
