# The main things in WebKit, Safari's engine. Ubuntu: apt install webkit2gtk-driver xvfb; xvfb-run python3 test/webkit.py
import json,subprocess,time,urllib.request,base64,sys,os
srv=subprocess.Popen(['node','scripts/serve.mjs','8077'],stdout=subprocess.PIPE);srv.stdout.readline()
drv=subprocess.Popen(['WebKitWebDriver','--port=4477'],stderr=subprocess.DEVNULL);time.sleep(1)
op=urllib.request.build_opener(urllib.request.ProxyHandler({}))
def rq(m,p,b=None):
    r=urllib.request.Request('http://127.0.0.1:4477'+p,method=m,data=None if b is None else json.dumps(b).encode(),headers={'content-type':'application/json'})
    try: return json.load(op.open(r,timeout=30))['value']
    except urllib.error.HTTPError as e: raise Exception(e.read().decode()[:400])
bad=0
def ok(n,v,s=''):
    global bad; bad+=not v; print('ok  ' if v else 'FAIL',n,'' if v else s)
try:
    s=rq('POST','/session',{'capabilities':{'alwaysMatch':{'webkitgtk:browserOptions':{'binary':sys.argv[1] if len(sys.argv)>1 else '/usr/lib/x86_64-linux-gnu/webkit2gtk-4.1/MiniBrowser','args':['--automation']}}}});S='/session/'+s['sessionId'];print(s['capabilities'].get('browserVersion'))
    js=lambda c:rq('POST',S+'/execute/sync',{'script':c,'args':[]})
    def wait(c,t=6):
        e=time.time()+t
        while time.time()<e:
            if js('return !!('+c+')'): return True
            time.sleep(.1)
        return False
    num=lambda:int(js("return document.querySelector('#num').textContent"))
    def shot(n): open('/tmp/w-'+n+'.png','wb').write(base64.b64decode(rq('GET',S+'/screenshot')))
    rq('POST',S+'/window/rect',{'width':430,'height':900})
    rq('POST',S+'/url',{'url':'http://localhost:8077/#625'}); ok('opens',wait("!document.querySelector('#shown').hidden")); js("window.errs=[];addEventListener('error',e=>errs.push(e.message));addEventListener('unhandledrejection',e=>errs.push(String(e.reason)))")
    shot('a'); click=lambda q:js("document.querySelector(%s).click()"%json.dumps(q))
    click('#toggle'); ok('answer',wait("!document.querySelector('#answer').hidden")); time.sleep(.6); shot('b')
    w,h=js('return [innerWidth,innerHeight]'); y=h-150
    def drag(x0,x1,ms): rq('POST',S+'/actions',{'actions':[{'type':'pointer','id':'m','parameters':{'pointerType':'mouse'},'actions':[{'type':'pointerMove','duration':0,'x':x0,'y':y},{'type':'pointerDown','button':0}]+[{'type':'pointerMove','duration':ms//8,'x':int(x0+(x1-x0)*i/8),'y':y} for i in range(1,9)]+[{'type':'pointerUp','button':0}]}]})
    drag(320,90,120); time.sleep(.3); a=num(); time.sleep(4); ok('drag turns the dial',num()!=625 and a!=625,(a,num())); ok('stopped',js("return !document.documentElement.classList.contains('passing')"))
    click('#openSearch'); ok('search opens',wait("document.querySelector('#list').open")); js("const q=document.querySelector('#query');q.value='jesus';q.dispatchEvent(new Event('input'))"); ok('25 found',js("return document.querySelector('#listNote').textContent")=='25 questions'); time.sleep(.3); shot('c'); click('#putOnDial'); ok('on the dial',wait("!document.querySelector('#dialHead').hidden")); time.sleep(.3); shot('d')
    click('#clearFilter'); js("location.hash='#625'"); wait("document.querySelector('#num').textContent==='625'"); time.sleep(1.2); click('#openCard'); ok('picture',wait("document.querySelector('#picture').naturalWidth===1080")); time.sleep(.3); shot('e'); js('history.back()'); ok('back closes',wait("!document.querySelector('dialog[open]')"))
    click('#openMenu'); ok('menu',wait("document.querySelector('#menu').open")); time.sleep(.5); shot('f'); click('#menu .close'); ok('menu closes',wait("!document.querySelector('dialog[open]')"))
    ok('no errors',js('return errs.length')==0,js('return errs')); rq('DELETE',S)
except Exception as e: ok('run',False,e)
finally: drv.terminate();srv.terminate()
sys.exit(1 if bad else 0)
