"""מביא מועמדות לתמונות מוויקישיתוף (רישיון חופשי בלבד), בקצב עדין. התוצאה נשמרת בענף photos לבחירה ידנית."""
import json,os,re,time,urllib.parse,urllib.request,html,sys
UA={'User-Agent':'mabasir-recipe-app/1.0 (https://github.com/MASE101010/mabasir)'}
T0=time.time()
def get(u,tries=3):
    for i in range(tries):
        try: return urllib.request.urlopen(urllib.request.Request(u,headers=UA),timeout=40).read()
        except Exception as e:
            w=getattr(e,'headers',None) and e.headers.get('Retry-After');print('  ',getattr(e,'code',e),'wait',w,flush=True)
            if i==tries-1: raise
            time.sleep(min(60,int(w)) if w and w.isdigit() else 8*(i+1))
Q=json.load(open('tools/photo_queries.json'));only=sys.argv[1:] or (open('tools/photo_only.txt').read().split() if os.path.exists('tools/photo_only.txt') else []);os.makedirs('ph',exist_ok=True);M={}
for k,q in Q.items():
    if only and k not in only: continue
    if time.time()-T0>40*60: break
    p={'action':'query','format':'json','formatversion':2,'generator':'search','gsrnamespace':6,'gsrlimit':16,'gsrsearch':q+' filetype:bitmap','prop':'imageinfo','iiprop':'url|size|extmetadata','iiurlwidth':500,'iiextmetadatafilter':'Artist|LicenseShortName'}
    j={}
    for t in range(6):
        try: j=json.loads(get('https://commons.wikimedia.org/w/api.php?'+urllib.parse.urlencode(p)))
        except Exception as e: j={'error':str(e)}
        if 'error' not in j: break
        print(k,j['error'],flush=True);time.sleep(10*(t+1))
    n=0;M[k]=[]
    for pg in sorted(j.get('query',{}).get('pages',[]),key=lambda x:x['index']):
        i=pg['imageinfo'][0];m=i.get('extmetadata',{});lic=m.get('LicenseShortName',{}).get('value','');r=i['width']/max(1,i['height'])
        if not re.match(r'^(CC0|CC BY(-SA)? [1-4]\.0|CC BY(-SA)? 2\.5|Public domain)$',lic) or i['width']<800 or not .7<r<2.1: continue
        if re.search(r'pork|bacon|ham\b|shrimp|prawn|lard|chorizo|crab|lobster|clam|mussel|squid|menu|package|raw ',pg['title'],re.I): continue
        try: b=get(i['thumburl'])
        except Exception: continue
        f=f'{k}__{n}.jpg';open('ph/'+f,'wb').write(b)
        M[k].append({'f':f,'t':pg['title'][5:],'a':re.sub(r'\s+',' ',html.unescape(re.sub('<[^>]+>','',m.get('Artist',{}).get('value','')))).strip()[:60],'l':lic});n+=1;time.sleep(1.1)
        if n==5: break
    print(k,n,flush=True);time.sleep(1)
json.dump(M,open('ph/meta.json','w'),ensure_ascii=False)
