"""Browser tests for GitHub Pages and local assets. Run python3 tools/smoke.py [published url]."""
import os
import sys
import json
from playwright.sync_api import sync_playwright
from exercise_all import local, BASE


def run(browser, url):
    page = browser.new_page(viewport={"width": 1280, "height": 860}, reduced_motion="reduce")
    page.set_default_timeout(6500)
    # Each import and restore navigates as well. Reuse the opening navigation
    # budget when the test server is feeding every file through Playwright.
    page.set_default_navigation_timeout(60000)
    failures=[]
    if url==BASE:
        page.route(BASE+'**',local)
    page.on('pageerror',lambda e: failures.append(str(e)))
    page.on('response',lambda r: failures.append((r.url,r.status)) if r.status>=400 else None)
    response=page.goto(url,wait_until='load',timeout=60000)
    assert response.ok,(response.status,url)
    assert not failures, failures
    def js(code):
        return page.evaluate(code)
    def act(k):
        page.locator('[data-act="'+k+'"]').first.click()
    def go(k):
        js("jump("+json.dumps(k)+")")
    assert js('Object.keys(questions).length')==805
    assert js('links.every(l=>l.ids.every(id=>bySkill[id]&&bySkill[id].sub===l.sub))')
    for sub in ['P','C']:
        act('sub:'+sub)
        for w in [320,375,390,540,720,768,920,1060,1360]:
            page.set_viewport_size({'width':w,'height':842})
            errors=js("""()=>{
                const errors=[]
                const check=n=>{
                  if(document.documentElement.scrollWidth>innerWidth+1)errors.push(n)
                }
                for(const p of ['home','review','course','errors','lab','lab/experiments',ss()==='P'?'lab/conveyor':'lab/balance']){
                  jump(p);check(p);
                  if(p==='course'){
                    handlers.book(-1)
                    document.querySelectorAll('details').forEach(d=>d.open=true)
                    check('open units')
                  }
                }
                return errors
            }""")
            assert not errors,(sub,w,errors)
        go('home');act('diag')
        page.select_option('#diagScope','first');act('diagnose')
        assert js('currentRun().keys.length===6 && currentRun().keys.every(k=>questions[k].s.ch.i===0)')
        for i in range(6):
            act('skip')
            act('next' if i<5 else 'finish')
        assert js('db.focus[ss()].length===6')
        go('lab')
        act('go:lab/drop' if sub=='P' else 'go:lab/tank')
        page.locator('[data-pred]').first.click()
        page.locator('#variable').fill('15' if sub=='P' else '6')
        page.click('#trial')
        page.wait_for_function("document.getElementById('observations').children.length===1")
        assert ('正中' if sub=='P' else '恰好') in page.inner_text('#readout')
        go('lab/experiments')
        summaries=page.locator('.recap')
        assert summaries.count()==(21 if sub=='P' else 18)
        summaries.first.locator('summary').first.click()
        summaries.first.locator('.memo summary').click()
        summaries.first.locator('input').check()
        page.reload()
        assert '已复盘' in summaries.first.inner_text()
        for mode in ['stage','one','two']:
            go('review');act('config:'+mode)
            page.select_option('#scope','0');page.select_option('#quantity','4')
            act('assemble:'+mode)
            assert js("currentRun().keys.length===4 && currentRun().keys.every(k=>questions[k].s.ch.i===0)")
            if mode=='two':
                assert js("currentRun().keys.every(k=>questions[k].level>=2)")
                assert page.locator('[data-act=help]').count()==0
                for _ in range(4):
                    act('paperNext')
                act('paperSubmit')
                assert js("route==='result' && db.reports[0].delayed")
                continue
            if mode=='one':
                assert js("currentRun().keys[0].split('_')[0]===currentRun().keys[1].split('_')[0]")
            for i in range(4):
                act('skip');act('next' if i<3 else 'finish')
        go('home')
    act('sub:P')
    go('course')
    page.fill('#search','电偏转')
    act('learn:P10-3')
    assert js("route === 'quest' && args[0]==='P10-3' && args[1]==='6'")
    # Old saved lesson groups are still resumable, including during import.
    js("start(bySkill['P10-3'].qs,'lesson',bySkill['P10-3'].name)")
    act('item:3')
    page.fill('#answer','先画图')
    act('submit')
    page.locator('[name=point]').first.check()
    act('item:2');act('item:3')
    page.reload()
    assert page.locator('[name=point]:checked').count()==1
    assert page.input_value('#answer')=='先画图'
    # Import while still training. The pagehide save must not overwrite the import.
    page.locator('#foot [data-act=settings]').click()
    with page.expect_download() as template:
        act('template')
    with page.expect_download() as backup:
        act('backup')
    orig=json.loads(backup.value.path().read_text())
    with page.expect_file_chooser() as f:
        act('upload')
    with page.expect_navigation():
        f.value.set_files(template.value.path())
    assert js('db.custom.length===4')
    assert js('route')=='run'
    page.locator('#foot [data-act=settings]').click()
    with page.expect_file_chooser() as f:
        act('restore')
    f.value.set_files(backup.value.path())
    with page.expect_navigation():
        act('applyBackup')
    assert js('db.custom.length===0')
    assert js('currentRun().draft')==orig['data']['runs']['P']['draft']
    assert not failures, failures
    print('PASS:',url,'9 widths, both subjects, diagnostics, tests, review, simulations, restart, teacher import, backup + restore.')
    page.close()


if __name__=='__main__':
    with sync_playwright() as pw:
        b=pw.chromium.launch(executable_path=os.environ.get('CHROMIUM','/usr/bin/chromium'))
        try:
            run(b,sys.argv[1] if len(sys.argv)>1 else BASE)
        finally:
            b.close()
