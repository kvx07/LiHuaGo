"""Simulate a public picture server and a private PDF. No live requests or fixtures."""
import os
import sys
from playwright.sync_api import sync_playwright
from exercise_all import BASE,local

def check(browser,url):
    pg=browser.new_page(viewport={'width':390,'height':844},reduced_motion='reduce')
    pg.set_default_timeout(18000)
    errors=[]
    requests=[]
    pg.on('pageerror',lambda e:errors.append(str(e)))
    if url==BASE:pg.route(BASE+'**',local)
    def image(route):
        req=route.request
        assert 'referer' not in req.headers
        requests.append(req.url)
        if '__q3.webp' in req.url:
            route.fulfill(status=503,body='Unavailable')
            return
        route.fulfill(content_type='image/svg+xml',body='<svg xmlns="http://www.w3.org/2000/svg" width="1075" height="420"><text x="25" y="45">42.</text></svg>')
    pg.route('https://*.doubao.link/**',image)
    pg.goto(url,timeout=50000)
    go=lambda path:pg.evaluate('value=>jump(value)',path)
    act=lambda key:pg.locator('[data-act="'+key+'"]:visible').first.click()
    click=lambda selector:pg.locator(selector).first.click()
    js=pg.evaluate
    go('item/C/C2022-河北-1')
    assert not requests
    click('#readHere')
    pg.wait_for_selector('#examImages .photo-loaded')
    assert len(requests)==1 and requests[0].endswith('__q1.webp')
    click('#growPhoto')
    assert not pg.locator('.reader-pick').is_visible()
    click('#readerLarger')
    assert js("$('readerPhoto').scrollWidth>$('readerPhoto').clientWidth")
    act('close')
    click('#readWhole')
    pg.wait_for_selector('#examImages .photo-loaded')
    assert requests[-1].endswith('__p0.webp')
    click('#cutPhoto')
    go('sheet/C/C2022-河北')
    count=len(requests)
    act('sheetGo:1')
    assert len(requests)==count
    click('#readHere')
    pg.wait_for_selector('#examImages .photo-loaded')
    for w,h in ((320,550),(375,720),(768,950),(844,390),(1000,780),(1180,850)):
        pg.set_viewport_size({'width':w,'height':h})
        click('#growPhoto')
        assert js("""[...document.querySelectorAll('#modal button')].every(b=>{
            const r=b.getBoundingClientRect()
            return r.width>0&&r.left>=-1&&r.right<=innerWidth+1&&r.top>=-1&&r.bottom<=innerHeight+1
        })"""),(w,h)
        click('.reader-pick button:nth-child(2)')
        assert js('liveSheet.r.answers[1]')=='B'
        click('.reader-pick button:nth-child(2)')
        assert js('liveSheet.r.answers[1]')==''
        act('close')
    act('sheetGo:2')
    pg.wait_for_selector('.photo-error')
    assert js("document.querySelector('.photo-error a').href===chemistrySource(readingOriginal?.item||pastItems[liveSheet.r.keys[2]]).full")
    go('sheet/C/one-C2026-福建-2')
    click('#readHere')
    pg.wait_for_selector('#examImages .photo-loaded:nth-child(2)')
    assert pg.locator('#examImages .photo-loaded').count()==2
    go('sheet/P/P2022-山东')
    if js('navigator.pdfViewerEnabled'):
        pg.locator('#localPaper').set_input_files({'name':'local-test.pdf','mimeType':'application/pdf','buffer':pg.pdf()})
        pg.wait_for_selector('#localViewer')
        src=js("$('localViewer').src")
        assert src.startswith('blob:') and '#page=1' in src
        act('sheetGo:1')
        assert js("$('localNumber').textContent")=='2'
        assert js("$('localViewer').src")==src
        act('sheetGo:8')
        assert js("$('localViewer').src")!=src
        assert not js("JSON.stringify(db).includes('local-test.pdf')")
        click('#unloadPaper')
        assert js("!$('localViewer') && !liveSheet.pdf")
    assert not errors,errors
    print('PASS opt-in images, context, zoom, in-picture answer, unavailable server, local PDF paging.')
    pg.close()

if __name__=='__main__':
    with sync_playwright() as pw:
        browser=pw.chromium.launch(executable_path=os.getenv('CHROMIUM','/usr/bin/chromium'),args=['--no-sandbox'])
        check(browser,sys.argv[1] if len(sys.argv)>1 else BASE)
        browser.close()
