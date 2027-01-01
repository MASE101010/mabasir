# היסטוריה, כשרות, שמירה במכשיר, הודעת וואטסאפ
import json,threading,http.server,datetime,urllib.parse
from playwright.sync_api import sync_playwright
class Q(http.server.SimpleHTTPRequestHandler):
    def __init__(s,*a,**k):super().__init__(*a,directory='www',**k)
    def log_message(s,*a):pass
srv=http.server.ThreadingHTTPServer(('127.0.0.1',8125),Q);threading.Thread(target=srv.serve_forever,daemon=True).start()
old=datetime.date.today()-datetime.timedelta(days=17)
seed={'p':{'city':'חולון','chain':'shufersal','diet':'any','time':999,'budget':500,'adults':2,'kids':2,'kosher':False},'plan':{'start':old.isoformat(),'weeks':[{'budget':400,'days':[{'d':(old+datetime.timedelta(days=i)).isoformat(),'id':x} for i,x in enumerate(['schnitzel','mujaddara',None,'salmon','NOPE','arroz','toast'])]}]}}
err=[]
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome');c=b.new_context(viewport={'width':390,'height':844},reduced_motion='reduce');g=c.new_page();g.on('pageerror',lambda e:err.append(str(e)) if 'Access is denied' not in str(e) else None)
    g.add_init_script("if(!localStorage.getItem('mabasir.v1'))localStorage.setItem('mabasir.v1',"+json.dumps(json.dumps(seed))+")")
    S=lambda:g.evaluate('__app.S');a=lambda s,i=0:g.locator(s).nth(i).click()
    g.goto('http://127.0.0.1:8125/');assert g.get_by_text('השבוע הזה נגמר').count()==1
    a('[data-a=newplan]');a('[data-a=next]');g.wait_for_selector('[data-a=tomain]',timeout=9000);a('[data-a=tomain]')
    s=S();assert len(s['hist'])==1 and s['hist'][0]['plan']['weeks'][0]['days'][0]['id']=='schnitzel',s['hist']
    new=[d['id'] for d in s['plan']['weeks'][0]['days']]
    a('[data-a=tab]',3);a('[data-a=sv]',1);a('[data-a=hist]');a('.sheet .mini');assert g.locator('.sheet .photo').count();a('.sheet [data-a=close]');a('[data-a=hback]')
    s=S();d=s['plan']['weeks'][0]['days'];assert d[0]['id']=='schnitzel' and d[6]['d']>=datetime.date.today().isoformat()>=d[0]['d'],d
    assert datetime.date.fromisoformat(d[0]['d']).weekday()==old.weekday();assert any([x['id'] for x in h['plan']['weeks'][0]['days']]==new for h in s['hist'])
    # שמירה ביד, טעינה מחדש
    a('[data-a=menu]');a('.pop [data-a=keep]');g.reload();g.wait_for_selector('.tabs');s=S();assert any(h['keep'] for h in s['hist'])
    # וואטסאפ: כל מוצר מופיע פעם אחת, לפי מחלקות, ומה שסומן לא נכלל
    a('[data-a=tab]',1);n=g.locator('.item[data-a=chk]').count();first=g.locator('.item[data-a=chk] b').first.inner_text();a('.item[data-a=chk]');a('[data-a=wa]')
    t=urllib.parse.unquote(g.locator('.pop a.cta').get_attribute('href').split('text=')[1]);assert t.count('\n- ')==n-1 and '- '+first+',' not in t and '*ירקות ופירות*' in t,t
    a('[data-k=all]');t=urllib.parse.unquote(g.locator('.pop a.cta').get_attribute('href').split('text=')[1]);assert t.count('\n- ')==n;print(t)
    c.grant_permissions(['clipboard-read','clipboard-write']);a('[data-a=copy]');g.wait_for_selector('.toast');assert g.evaluate('navigator.clipboard.readText()')==t
    # כשר מסתיר תערובות, לא כשר מציג
    cnt=lambda k:g.evaluate("k=>E.REC.filter(r=>r.mix&&E.hardOk(r,Object.assign({},__app.S.p,{kosher:k}),true)).length",k);print('mix',cnt(True),cnt(False),cnt(None));assert cnt(True)==0==cnt(None) and cnt(False)>60
    # נתונים פגומים לא מפילים
    for bad in ['{','null','{"p":{}}','{"p":{},"plan":{"weeks":null},"hist":[1,{"plan":{}}],"fav":5}']:
        g.evaluate("x=>{localStorage.setItem('mabasir.v1',x);__app.S.p}",bad);g.goto('about:blank');g.goto('http://127.0.0.1:8125/');assert g.locator('[data-a=start],.tabs').count()
    print('history ok',err);assert not err;b.close()
