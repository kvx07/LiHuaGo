"""Cross-tab saves, explicit stale-write handling, import and unavailable local storage."""
import json
import os
import sys
from playwright.sync_api import sync_playwright
from exercise_all import BASE,local

def test(browser,url):
    errors=[]
    ctx=browser.new_context(viewport={'width':320,'height':800},reduced_motion='reduce')
    if url==BASE:
        ctx.route(BASE+'**',local)
    def open_tab(route='home',setup=''):
        pg=ctx.new_page()
        pg.set_default_timeout(8000)
        pg.on('pageerror',lambda ex:errors.append(str(ex)))
        if setup:
            pg.add_init_script(setup)
        pg.goto(url+'#/'+route,timeout=90000)
        return pg
    def act(p,cmd):
        p.locator('[data-act="'+cmd+'"]:visible').first.click()
    def check_banner(p,kind):
        p.wait_for_selector(f'#storageNotice[data-status="{kind}"]:visible')
        assert p.evaluate('document.documentElement.scrollWidth<=innerWidth+1')
        assert not p.evaluate('storageOK')
    a=open_tab()
    b=open_tab('lesson/C01-1')
    a.evaluate("writeToJournal('P01-1','物理练习需要列式')")
    b.evaluate("writeToJournal('C01-1','先检查元素守恒')")
    a.wait_for_function("Object.keys(db.journal).length===2")
    assert a.evaluate("ss()==='P'") and b.evaluate("ss()==='C'")
    # A physics session and a chemistry session can be active at the same time.
    for p in (a,b):
        p.evaluate("start(subQuestions().filter(q=>q.type==='number').slice(0,2),'stage')")
    a.fill('#answer','1234567')
    b.fill('#answer','3072')
    for p in (a,b):
        p.wait_for_function("storageOK&&Object.keys(db.runs).length===2&&db.runs.P.draft[db.runs.P.keys[0]]==='1234567'&&db.runs.C.draft[db.runs.C.keys[0]]==='3072'")
    for p in (a,b):
        act(p,'submit')
        p.evaluate('handlers.next()')
        p.evaluate('handlers.skip()')
        p.evaluate('handlers.finish()')
    for p in (a,b):
        p.wait_for_function("storageOK&&db.reports.length===2&&db.history.length===4&&Object.keys(db.answers).length===4")
    print('PASS separate subjects, notes, drafts, scores and reports',flush=True)
    b.close()
    a.evaluate("save();start(subQuestions().filter(q=>q.type==='number').slice(2,4),'stage')")
    a.fill('#answer','140')
    c=open_tab('run')
    assert c.input_value('#answer')=='140'
    a.fill('#answer','141')
    check_banner(c,'overlap')
    c.fill('#answer','144')
    assert c.input_value('#answer')=='144'
    with c.expect_download() as d:
        act(c,'backup')
    snapshot=json.loads(d.value.path().read_text())['data']
    assert '144' in snapshot['runs']['P']['draft'].values()
    act(c,'reloadProgress')
    with c.expect_navigation():
        act(c,'acceptReload')
    assert c.input_value('#answer')=='141'
    assert a.evaluate('storageOK')
    c.close()
    a.reload()
    assert a.input_value('#answer')=='141'
    a.evaluate("handlers.leave()")
    print('PASS same-session draft preserved in backup, reload and pagehide protection',flush=True)
    # Imports must not be reverted by an inactive tab saving at pagehide.
    d=open_tab('run')
    with a.expect_navigation():
        a.evaluate("replaceData(initial())")
    check_banner(d,'imported')
    d.close()
    a.reload()
    assert a.evaluate("storageOK&&!db.history.length&&!currentRun()")
    e=open_tab()
    a.evaluate("localStorage.removeItem(keyName)")
    check_banner(e,'cleared')
    e.evaluate("writeToJournal('P01-1','仅本页可见')")
    assert a.evaluate("localStorage.getItem(keyName)===null")
    a.close()
    e.close()
    print('PASS import and erase in a second tab',flush=True)
    f=open_tab(setup="localStorage.setItem('lihuago:1','{bad')")
    check_banner(f,'broken')
    f.evaluate("writeToJournal('P01-1','测试')")
    with f.expect_download() as out:
        act(f,'damagedData')
    assert out.value.path().read_text()=='{bad'
    assert f.evaluate("localStorage.getItem(keyName)==='{bad'")
    f.evaluate('localStorage.removeItem(keyName)')
    f.close()
    g=open_tab(setup="""window.originalStorage=Storage.prototype.setItem
    Storage.prototype.setItem=()=>{throw new DOMException('Quota exceeded','QuotaExceededError')}""")
    g.evaluate("writeToJournal('P01-1','可重试存储')")
    check_banner(g,'failed')
    g.evaluate('()=>{Storage.prototype.setItem=window.originalStorage}')
    act(g,'retrySave')
    assert g.is_hidden('#storageNotice')
    assert g.evaluate("storageOK&&JSON.parse(localStorage.getItem(keyName)).journal['P01-1'].text==='可重试存储'")
    print('PASS unreadable records recoverable, quota notification, retry',flush=True)
    assert not errors,errors
    ctx.close()

if __name__=='__main__':
    with sync_playwright() as pw:
        browser=pw.chromium.launch(executable_path=os.getenv('CHROMIUM','/usr/bin/chromium'))
        try:
            test(browser,sys.argv[1] if len(sys.argv)>1 else BASE)
        finally:
            browser.close()
