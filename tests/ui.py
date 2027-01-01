import sys,json,re
from playwright.sync_api import sync_playwright
import http.server,threading,functools
H=functools.partial(http.server.SimpleHTTPRequestHandler,directory='www');H.log_message=lambda *a:None
class Q(http.server.SimpleHTTPRequestHandler):
    def __init__(s,*a,**k):super().__init__(*a,directory='www',**k)
    def log_message(s,*a):pass
srv=http.server.ThreadingHTTPServer(('127.0.0.1',8123),Q);threading.Thread(target=srv.serve_forever,daemon=True).start()
W,HH=int(sys.argv[1]),int(sys.argv[2]);errs=[];n=0
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome');c=b.new_context(viewport={'width':W,'height':HH},device_scale_factor=1,has_touch=True,is_mobile=True,reduced_motion='reduce');g=c.new_page()
    g.on('pageerror',lambda e:errs.append(str(e)));g.on('console',lambda m:errs.append(m.text) if m.type=='error' and '404' not in m.text else None)
    def shot(t):
        global n;n+=1;g.wait_for_timeout(60);g.screenshot(path=f'/tmp/{W}_{n:02d}_{t}.png')
        o=g.evaluate('''()=>{const r=[];const R=document.getElementById('root').getBoundingClientRect();document.querySelectorAll('#app *').forEach(e=>{const x=e.getBoundingClientRect();if(x.width&&(x.left<R.left-1||x.right>R.right+1)&&!e.closest('.chips.line,.map,svg'))r.push('H '+e.className+' '+e.textContent.slice(0,30));if(e.tagName=='BUTTON'||e.matches('.cell span,.chain,.opt span')){if(e.scrollWidth>e.clientWidth+2&&e.clientWidth)r.push('CLIP '+e.className+' '+e.textContent.slice(0,30))}});document.querySelectorAll('img').forEach(i=>{if(i.complete&&!i.naturalWidth)r.push('IMG '+i.src)});const bn=document.getElementById('banner').getBoundingClientRect();if(bn.bottom>innerHeight+1||bn.height<50)r.push('BANNER');return r.slice(0,6)}''')
        if o:errs.append((t,o))
    def a(s,i=0):g.locator(s).nth(i).click()
    nx='[data-a=next]'
    g.goto('http://127.0.0.1:8123/');shot('hi');a('[data-a=start]')
    shot('city');g.fill('#cq','חול');shot('cityq');a('#clist button');a(nx);g.wait_for_selector('.signs .chain');shot('map');g.wait_for_selector('.g3');shot('chain');a('[data-v=ramilevy]');a(nx)
    for _ in range(3):a('[data-a=inc]',1)
    shot('people');a(nx);shot('nights');a(nx);a('[data-a=kosher]',0);shot('kosher');a(nx);a('[data-v=any]');shot('diet');a(nx);shot('prio');a(nx);a('[data-v=comfort]');shot('style');a(nx);shot('allergy');a(nx);a('[data-v=pasta]');shot('love');a(nx);a('[data-v=eggplant]');shot('avoid');a(nx);shot('spice');a(nx);a('[data-v="60"]');shot('time');a(nx);shot('eq');a(nx);shot('cuis');a(nx);shot('pantry');a(nx);shot('budget');a('[data-a=draw]');g.wait_for_timeout(400);a('[data-a=period]',1);shot('month');a(nx);g.wait_for_timeout(700);shot('anim');g.wait_for_selector('[data-a=tomain]',timeout=9000);shot('done');a('[data-a=tomain]');shot('plan')
    a('[data-a=week]',0);shot('allweeks');a('[data-a=week]',1);a('.dish');shot('recipe');a('[data-a=serv]',1);g.evaluate("document.querySelector('.sheet .scroll').scrollTop=620");shot('recipe2');g.evaluate("document.querySelector('.sheet .scroll').scrollTop=99999");shot('recipe3');a('.sheet [data-a=cook]');shot('cook')
    while g.locator('[data-a=tgo]').count()==0:a('[data-a=cnext]')
    a('[data-a=tgo]');shot('timer');a('[data-a=close]');a('[data-a=close]');a('[data-a=swap]');shot('swap');a('[data-a=choose]');g.wait_for_timeout(50);shot('swapped')
    a('[data-a=tab]',1);shot('list');a('.item[data-a=chk]');a('[data-a=addx]');g.fill('#xn','<b>קפה</b>');g.fill('#xp','22.9');shot('addx');a('[data-a=addxok]');g.evaluate("document.querySelector('.scroll').scrollTop=99999");shot('list2');a('[data-a=wa]');shot('wa');a('[data-k=price]');shot('wa2');h=g.locator('.pop a.cta').get_attribute('href');assert h.startswith('https://wa.me/?text=') and len(h)<9000,len(h);print('wa url',len(h))
    g.keyboard.press('Escape');a('[data-a=compare]');shot('compare');a('[data-a=close]');a('[data-a=tab]',2);shot('recipes');g.fill('#rq','עדשים');shot('recq');a('.rc');a('.sheet [data-a=fav]');g.evaluate("document.querySelector('.sheet .scroll').scrollTop=700");a('.sheet [data-a=wa]');shot('warec');g.keyboard.press('Escape');a('.sheet [data-a=close]');a('[data-a=tab]',3);shot('saved');a('[data-a=sv]',1);a('[data-a=keep]');shot('savedplans');a('[data-a=hist]');shot('hist');a('[data-a=close]');a('[data-a=sv]',2);shot('seen');a('[data-a=tab]',4);shot('me');a('[data-v=about]');shot('about');a('[data-a=close]');a('[data-v=credits]');shot('credits');a('[data-a=close]');a('[data-v=allergy]');shot('edit');a(nx);a('[data-a=tab]',0);a('[data-a=menu]');shot('menu')
    g.keyboard.press('Escape');g.evaluate("ADS._age();ADS.inter()");shot('inter');a('.inter .x');g.reload();g.wait_for_selector('.tabs');shot('reload')
    b.close()
print(W,n,'errs',json.dumps(errs,ensure_ascii=False,indent=0))
