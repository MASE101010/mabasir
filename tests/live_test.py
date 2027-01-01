# בדיקת מסכים עם מחירים מלאכותיים. לבדיקה בלבד, לא נשלח עם האפליקציה.
import json,threading,http.server,datetime,random
from playwright.sync_api import sync_playwright
class Q(http.server.SimpleHTTPRequestHandler):
    def __init__(s,*a,**k):super().__init__(*a,directory='www',**k)
    def log_message(s,*a):pass
srv=http.server.ThreadingHTTPServer(('127.0.0.1',8124),Q);threading.Thread(target=srv.serve_forever,daemon=True).start()
cat=json.load(open('pipeline/catalog.json'))['items'];now=datetime.datetime.now(datetime.timezone.utc);random.seed(3)
def mk(f,drop):
    return {k:{'p':round(g['price']*f*random.uniform(.9,1.1),2),'s':g['size'],'n':g['name']+' בדיקה',**({'w':1} if g['w'] else {})} for k,g in cat.items() if k not in drop}
pj={'updated':now.isoformat(),'chains':{'shufersal':{'updated':(now-datetime.timedelta(minutes=12)).isoformat(),'items':mk(1.1,[])},'ramilevy':{'updated':(now-datetime.timedelta(hours=2)).isoformat(),'items':mk(.9,['rice'])}},'branches':{'shufersal':{'חולון':4},'ramilevy':{'חולון':1}}}
plan={'p':{'city':'חולון','chain':'shufersal','diet':'any','time':60,'budget':400,'adults':2,'kids':2},'plan':{'start':now.date().isoformat(),'weeks':[{'budget':400,'days':[{'d':(now.date()+datetime.timedelta(days=i)).isoformat(),'id':x} for i,x in enumerate(['schnitzel','mujaddara',None,'salmon','pesto','arroz','toast'])]}]}}
err=[]
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome');g=b.new_page(viewport={'width':390,'height':844},device_scale_factor=2)
    g.on('pageerror',lambda e:err.append(str(e)));g.route('**/prices.json*',lambda r:r.fulfill(json=pj))
    g.add_init_script("if(!localStorage.getItem('mabasir.v1'))localStorage.setItem('mabasir.v1',"+json.dumps(json.dumps(plan))+")")
    g.goto('http://127.0.0.1:8124/');g.wait_for_timeout(500);g.screenshot(path='/tmp/L1.png')
    g.click('[data-a=tab][data-v=list]');g.screenshot(path='/tmp/L2.png');t1=g.locator('.money .tag').get_attribute('aria-label')
    g.click('[data-a=compare]');g.wait_for_timeout(300);g.screenshot(path='/tmp/L3.png');g.click('[data-a=pickchain][data-v=ramilevy]');t2=g.locator('.money .tag').get_attribute('aria-label');n=g.locator('.note').first.inner_text()
    # רשת נופלת: נשארים המחירים האחרונים
    g.unroute('**/prices.json*');g.route('**/prices.json*',lambda r:r.abort());g.reload();g.wait_for_timeout(300);g.click('[data-a=tab][data-v=list]');t3=g.locator('.money .tag').get_attribute('aria-label')
    print(t1,t2,t3,n,err);assert t2==t3 and t1!=t2 and not err
    b.close()
