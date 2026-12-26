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
        # Question 2 recovers automatically. Question 3 needs a manual retry.
        # Close question 6 before a delayed request can start.
        if (('__q2.webp' in req.url and requests.count(req.url)==1) or
                ('__q3.webp' in req.url and requests.count(req.url)<=2) or
                '__q6.webp' in req.url):
            route.fulfill(status=503,body='Unavailable')
            return
        height=400 if '__q4.webp' in req.url else 420
        route.fulfill(content_type='image/svg+xml',body=f'<svg xmlns="http://www.w3.org/2000/svg" width="1075" height="{height}"><text x="25" y="45">42.</text></svg>')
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
    assert requests[-1].endswith('__q2.webp') and requests.count(requests[-1])==2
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
    failed=requests[-1]
    assert failed.endswith('__q3.webp') and requests.count(failed)==2
    assert js("document.querySelector('.photo-error a').href===chemistrySource(readingOriginal?.item||pastItems[liveSheet.r.keys[2]]).full")
    click('#sheetBubbles button')
    answer=js('liveSheet.r.answers[2]')
    assert answer
    click('#growPhoto')
    click('#readerPhoto .photo-retry')
    pg.wait_for_selector('#readerPhoto .photo-loaded')
    act('close')
    assert requests.count(failed)==3 and js('liveSheet.r.answers[2]')==answer
    assert pg.locator('#examImages .photo-loaded').is_visible()
    with pg.expect_response(lambda response: response.url.endswith('__q6.webp') and response.status==503):
        act('sheetGo:5')
    cancelled=requests[-1]
    click('#cutPhoto')
    pg.wait_for_timeout(1200)
    assert requests.count(cancelled)==1 and not pg.locator('#examImages').count()
    go('sheet/C/one-C2026-福建-2')
    click('#readHere')
    pg.wait_for_selector('#examImages .photo-loaded:nth-child(2)')
    assert pg.locator('#examImages .photo-loaded').count()==2
    for code,n,pages in [('12',1,[3,4]),('17',2,[7,8,9])]:
        go(('sheet/C/one-' if code=='12' else 'item/C/')+'C2025-贵州-'+code)
        click('#readHere')
        pg.wait_for_selector('#examImages .photo-loaded:nth-child('+str(n+1)+')')
        assert [int(url.rsplit('__p',1)[1].split('.')[0]) for url in js("Array.from($('examImages').querySelectorAll('img'),im=>im.src)")]==pages
        click('#growPhoto')
        assert pg.locator('#readerPhoto img').count()==n+1
        act('close')
        click('#cutPhoto')
    # The source pictures omit some formulae. Keep verified condition notes
    # above the image in both views without showing the solution.
    pg.set_viewport_size({'width':320,'height':770})
    for code,fragment in [(5,'NO₃⁻'), (9,'对甲苯磺酸钠'), (10,'0.85'), (12,'催化剂'), (13,'Al³⁺'), (14,'pH')]:
        go(f'sheet/C/one-C2026-河北-{code}')
        if pg.locator('#readHere').count(): click('#readHere')
        pg.wait_for_selector('#examImages .photo-loaded')
        assert fragment in pg.locator('#examImages .reader-context').inner_text()
        assert js('document.documentElement.scrollWidth<=innerWidth+1')
        click('#growPhoto')
        assert fragment in pg.locator('#readerPhoto .reader-context').inner_text()
        assert '解析' not in pg.locator('#readerPhoto .reader-context').inner_text()
        act('close')
        click('#cutPhoto')
    assert js("['3','11'].every(n=>!answerLetters(pastItems['C2026-河北-'+n]))")
    go('sheet/C/one-C2025-广西-4')
    click('#readHere')
    pg.wait_for_selector('#examImages .only-stem')
    assert pg.locator('#readWhole').count()==0 and '硅胶' in pg.locator('.reader-context').inner_text()
    def masked(id):
        return pg.locator(id+' .only-stem').evaluate("""f=>{
            const image=f.querySelector('img').getBoundingClientRect(),box=f.getBoundingClientRect()
            // On a portrait phone the reader rotates 90 degrees. Image
            // height then projects onto screen width, with the top at right.
            const rotated=f.closest('#readerPhoto')&&matchMedia('(max-width: 760px) and (orientation: portrait)').matches
            const extent=rotated?'width':'height',edge=rotated?'right':'top'
            return image[extent]>1 && Math.abs(box[extent]/image[extent]-156/400)<0.005 &&
              ['clip','hidden'].includes(getComputedStyle(f).overflow) && Math.abs(box[edge]-image[edge])<1
        }""")
    for w,h in [(320,770),(390,844),(880,400),(1180,850)]:
        pg.set_viewport_size({'width':w,'height':h})
        assert masked('#examImages')
        click('#growPhoto')
        assert masked('#readerPhoto')
        click('#readerLarger')
        assert masked('#readerPhoto')
        act('close')
    go('sheet/C/one-C2025-广西-5')
    click('#readHere')
    pg.wait_for_selector('#examImages .photo-error')
    assert '版式' in pg.locator('.photo-error').inner_text() and not pg.locator('#examImages img').count()
    go('sheet/C/one-C2025-天津-2')
    click('#readHere')
    pg.wait_for_selector('#examImages .photo-loaded')
    assert '__p' in requests[-1] and pg.locator('#readWhole').count()==0
    # An explicit choice carries across "答原题" for this question only.
    # Subsequent standalone visits, including reloads, are still opt-in.
    go('item/C/C2022-重庆-14')
    click('#readHere')
    pg.wait_for_selector('#examImages .photo-loaded')
    pg.get_by_text('答原题',exact=True).first.click()
    pg.wait_for_selector('#sheetBubbles')
    pg.wait_for_selector('#examImages .photo-loaded')
    assert not pg.locator('#readHere').count()
    assert js("liveSheet.r.id==='one-C2022-重庆-14' && !history.state?.sourceOpen")
    count=len(requests)
    pg.reload()
    pg.wait_for_selector('#readHere')
    assert not pg.locator('#examImages img').count() and count==len(requests)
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
    print('PASS opt-in images, context, zoom, answer-safe retry, cancellation, one-time handoff, local PDF paging.')
    pg.close()

if __name__=='__main__':
    with sync_playwright() as pw:
        browser=pw.chromium.launch(executable_path=os.getenv('CHROMIUM','/usr/bin/chromium'),args=['--no-sandbox'])
        check(browser,sys.argv[1] if len(sys.argv)>1 else BASE)
        browser.close()
