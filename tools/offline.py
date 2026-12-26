"""Test the packaged Pages entry on a real localhost origin and optionally over HTTPS."""
from base64 import b64encode
from functools import partial
from hashlib import sha256
from http.server import SimpleHTTPRequestHandler,ThreadingHTTPServer
from pathlib import Path
from tempfile import TemporaryDirectory
from threading import Thread
import os
import re
from urllib.parse import urljoin
import sys
import shutil
from playwright.sync_api import sync_playwright
from exercise_all import DOCS

class Handler(SimpleHTTPRequestHandler):
    def do_GET(self):
        # Only the worker fetches the font licence. Simulate a transient CDN
        # failure on one file without interfering with the page's own load.
        if getattr(self.server,'test_blip',False) and self.path.endswith('/fusion-pixel/OFL.txt'):
            self.server.blip_count+=1
            if self.server.blip_count==1:
                self.send_error(503,'Transient test failure')
                return
        return super().do_GET()

    def log_message(self,*args):
        if os.getenv('OFFLINE_TRACE'):
            print('server',self.path,args,flush=True)
    def end_headers(self):
        self.send_header('Cache-Control','no-store')
        super().end_headers()

def serve(folder):
    paths=Path(folder)/'LiHuaGo'
    paths.mkdir()
    for f in ('index.html','mark.svg','manifest.webmanifest','sw.js'):
        shutil.copy(DOCS/f,paths/f)
    shutil.copytree(DOCS/'dist-site',paths/'dist-site')
    shutil.copytree(DOCS/'vendor',paths/'vendor')
    # Online-only assets still exist on the Pages origin. The service worker
    # must keep them out of the precache, not the local HTTP test server.
    shutil.copytree(DOCS/'optional',paths/'optional')
    server=ThreadingHTTPServer(('127.0.0.1',0),partial(Handler,directory=folder))
    Thread(target=server.serve_forever,daemon=True).start()
    return server,'http://127.0.0.1:%d/LiHuaGo/' % server.server_port,paths

def update(paths,version,good):
    def digest(value):
        return 'sha256-'+b64encode(sha256(value.encode()).digest()).decode()
    old=(DOCS/'index.html').read_text()
    new=old.replace(version,'next-version-' + str(good))
    worker=(DOCS/'sw.js').read_text().replace(version,'next-version-' + str(good))
    # Only a complete release may install. The previous version must remain usable.
    if good:
        worker=worker.replace(digest(old),digest(new))
    (paths/'index.html').write_text(new)
    (paths/'sw.js').write_text(worker)

def run(browser,url,paths=None):
    ctx=browser.new_context(viewport={'width':348,'height':780},reduced_motion='reduce')
    pg=ctx.new_page()
    pg.set_default_timeout(30000 if paths is None else 10000)
    errors=[]
    pg.on('pageerror',lambda exc:errors.append(str(exc)))
    def act(cmd):
        pg.locator('[data-act="'+cmd+'"]:visible').first.click()
    js=pg.evaluate
    pg.goto(url+'#/lesson/P14-2',timeout=90000)
    version=pg.locator('meta[name=island-release]').get_attribute('content')
    if paths is None:
        assert version in (DOCS/'index.html').read_text()
    try:
        pg.wait_for_function("offline.state()==='active'&&navigator.serviceWorker.controller",timeout=60000 if paths is None else 20000)
    except Exception:
        print(js("""async()=>{
          const reg=await navigator.serviceWorker.getRegistration()
          return {state:offline.state(),worker:reg?.active?.state,install:reg?.installing?.state,
             build:document.querySelector('meta[name=island-release]')?.content,caches:await caches.keys()}
        }"""),errors[:3],flush=True)
        raise
    assert js("route==='lesson'&&args[0]==='P14-2'&&!document.querySelector('.class-after').open")
    pg.click('.class-after > summary')
    act('readPart:trial')
    assert pg.locator('#probeBody > *').first.is_visible()
    used=js("""async ()=>{
       const names=(await caches.keys()).filter(x=>x.startsWith('lihuago:'))
       if(names.length!==1)throw Error('unexpected caches '+names)
       const cache=await caches.open(names[0])
       return (await cache.keys()).map(r=>r.url)
    }""")
    # Include late-loading original-paper diagrams and the exact build hashes.
    # A stale script under the right filename must not pass the cache check.
    entry=(DOCS/'index.html').read_text()
    expected={url,url+'mark.svg',url+'manifest.webmanifest'}
    expected.update(urljoin(url,p.relative_to(DOCS).as_posix()) for p in (DOCS/'vendor').rglob('*') if p.is_file())
    expected.update(urljoin(url,s) for s in re.findall(r'dist-site/[\w-]+\.(?:js|css)\?v=[0-9a-f]{14}',entry))
    expected.update(url+'dist-site/lighthouse-'+size+'.png' for size in ('192','512'))
    assert len(used)==len(expected) and set(used)==expected,sorted(expected.symmetric_difference(used))
    js("handlers.settings()")
    assert '已下载' in pg.inner_text('#offlineSettings')
    assert js("document.querySelector('#modal').scrollWidth<=document.querySelector('#modal').clientWidth+1")
    act('close')
    print('PASS release',version,'cached',len(used),'files',flush=True)
    ctx.set_offline(True)
    pg.reload()
    pg.wait_for_function("offline.state()==='active'")
    assert pg.locator('#networkHint').is_visible()
    for route in ['home','exams/C','lab/experiment/5','lesson/C10-1','review','expedition/P','course']:
        js("r=>jump(r)",route)
        assert js('route')==route.split('/')[0]
    js("start(subQuestions().filter(q=>q.type==='number').slice(0,4),'two')")
    pg.fill('#answer','117.07')
    pg.reload()
    assert pg.input_value('#answer')=='117.07'
    js("handlers.leave()")
    pg.close()
    pg=ctx.new_page()
    pg.on('pageerror',lambda exc:errors.append(str(exc)))
    pg.set_default_timeout(15000)
    pg.goto(url+'index.html#/run')
    assert pg.input_value('#answer')=='117.07'
    print('PASS airplane mode, close, relaunch, draft, lab, exam index, expedition and course.',flush=True)
    ctx.set_offline(False)
    if paths:
        js=pg.evaluate
        pg.wait_for_function("offline.state()==='active'")
        js("caches.open('unrelated-sibling-site')")
        update(paths,version,False)
        failed=js("""async()=>{
           const reg=await navigator.serviceWorker.getRegistration()
           await reg.update()
           const updating=reg.installing
           if(!updating)return reg.active.state==='activated'
           return new Promise(resolve=>{
              updating.onstatechange=()=>{if(['redundant','activated'].includes(updating.state))resolve(updating.state==='redundant')}
           })
        }""")
        assert failed and js('offline.state()')=='active'
        ctx.set_offline(True)
        pg.reload()
        assert pg.input_value('#answer')=='117.07'
        ctx.set_offline(False)
        pg.wait_for_function("offline.state()==='active'")
        update(paths,version,True)
        js("async()=>{const reg=await navigator.serviceWorker.getRegistration();await reg.update()}")
        try:
            pg.wait_for_function("offline.state()==='pending'")
        except Exception:
            print(js("""async()=>{
              const r=await navigator.serviceWorker.getRegistration()
              return {active:r.active?.state,install:r.installing?.state,wait:r.waiting?.state,names:await caches.keys(),state:offline.state()}
            }"""))
            raise
        assert pg.input_value('#answer')=='117.07'
        js("handlers.settings()")
        with pg.expect_navigation():
            act('newCourses')
        pg.wait_for_function("offline.state()==='active'")
        assert pg.input_value('#answer')=='117.07'
        names=js('caches.keys()')
        assert len(names)==2 and 'unrelated-sibling-site' in names,names
        assert pg.locator('meta[name=island-release]').get_attribute('content')=='next-version-True'
        print('PASS incomplete update rejected, verified version activated, unfinished paper and unrelated cache preserved.',flush=True)
    assert not errors,errors
    ctx.close()

if __name__=='__main__':
    with sync_playwright() as pw, TemporaryDirectory() as folder:
        browser=pw.chromium.launch(executable_path=os.getenv('CHROMIUM','/usr/bin/chromium'))
        server=None
        try:
            if len(sys.argv)>1:
                run(browser,sys.argv[1])
            else:
                server,url,paths=serve(folder)
                server.test_blip=True
                server.blip_count=0
                run(browser,url,paths)
                assert server.blip_count==2,server.blip_count
                print('PASS interrupted asset retried once, verified copy reused across upgrades.')
        finally:
            browser.close()
            if server:
                server.shutdown()
