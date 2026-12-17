"""End-to-end timed paper, flagging, incomplete entries, reload and frozen rubric phase."""
import os
import sys
from playwright.sync_api import sync_playwright
from exercise_all import BASE, local

SET=r"""sub=>{
 db=initial();db.subject=sub
 const q=subQuestions().filter(q=>q.level===2||q.level===3)
 const p=q.filter(q=>q.type==='pick'),n=q.filter(q=>q.type==='number'),w=q.filter(q=>q.type==='written')
 const mix=[p[0],n[0],w[0],p[1],w[1],n[1],w[2],n[2]]
 start(mix,'two',null,600)
 return mix.map(q=>q.key)
}"""
LAYOUT=r"""()=>{
 const r=currentRun()
 for(let i=0;i<r.keys.length;i++){
   handlers.paperItem(i)
   const need=(b,msg)=>{if(!b)throw Error(msg+' @ '+innerWidth)}
   need(!document.querySelector('.help,[data-act=help],#feedback,.rubric,.answer-review'),'leaked')
   need(document.documentElement.scrollWidth<=innerWidth+1,'overflow')
   need(document.querySelector('.timed-steps .active').textContent.trim()==(i+1),'current')
 }
 handlers.paperItem(0)
}"""

def check(browser,url):
    pg=browser.new_page(viewport={'width':320,'height':810},reduced_motion='reduce')
    errors=[]
    pg.on('pageerror',lambda err:errors.append(str(err)))
    pg.set_default_timeout(6500)
    if url==BASE:
        pg.route(BASE+'**',local)
    pg.goto(url,timeout=90000)
    js=pg.evaluate
    def act(k):
        pg.locator('[data-act="'+k+'"]:visible').first.click()
    for sub in ['P','C']:
        keys=js(SET,sub)
        for w in [320,355,375,414,520,665,760,834,1010,1180,1440]:
            pg.set_viewport_size({'width':w,'height':790})
            js(LAYOUT)
        act('pick:1');act('paperFlag')
        assert js('currentRun().deferred.flagged[currentQ().key]')
        act('paperNext')
        pg.fill('#answer','12/0')
        pg.press('#answer','Enter')
        assert pg.get_attribute('#answer','aria-invalid')=='true'
        act('paperCheck')
        assert pg.locator('[data-act=paperSubmit]').count()==0
        assert '格式有误' in pg.inner_text('#modal')
        act('close')
        pg.fill('#answer',js('String(currentQ().ans)'))
        pg.press('#answer','Enter')
        assert js('currentRun().index===2&&!currentRun().results[currentQ().key]')
        pg.fill('#answer','手动填写的过程')
        act('paperItem:4')
        pg.check('#onPaper')
        act('paperItem:3')
        act('pick:2')
        act('paperItem:7')
        pg.fill('#answer','-9988776655')
        assert js("paperOverview(currentRun()).answered===6 && Object.keys(db.answers).length===0")
        js('currentRun().start-=621000;save()')
        pg.reload()
        assert '超时' in pg.inner_text('#clock')
        act('paperItem:0')
        assert js("currentRun().draft[currentQ().key]===1")
        act('pick:0');act('paperFlag')
        act('paperItem:3');act('paperFlag')
        act('paperCheck')
        assert '还有 2 题' in pg.inner_text('#modal')
        act('paperSubmit')
        assert js("freezeRun(currentRun())&&currentRun().index===2")
        assert js('currentRun().deferred.duration>=621&&!Object.keys(db.answers).length')
        time=js('currentRun().deferred.duration')
        frozen=pg.inner_text('#clock')
        assert pg.input_value('#answer')=='手动填写的过程'
        assert pg.locator('#answer').get_attribute('readonly') is not None
        for point in pg.locator('[name=point]').all():
            point.check()
        act('scoreWritten')
        pg.set_viewport_size({'width':320,'height':770})
        assert js('currentRun().index===4')
        pg.reload()
        assert pg.inner_text('#clock')==frozen
        act('leave')
        js("handlers.settings()")
        with pg.expect_download() as dl:
            act('backup')
        with pg.expect_file_chooser() as f:
            act('restore')
        f.value.set_files(dl.value.path())
        with pg.expect_navigation():
            act('applyBackup')
        js("jump('run')")
        assert pg.inner_text('#clock')==frozen
        assert js("validDeferred(currentRun())&&currentRun().index===4")
        act('paperItem:2')
        assert js("document.querySelectorAll('[name=point]:checked').length===currentQ().ans.points.length")
        act('scoreWritten')
        act('scoreWritten')
        data=js('db.reports[0]')
        assert data['duration']==time and data['flags']==[keys[3]]
        assert [data['results'][k]['ok'] for k in keys]==[True]*3+[False]*5
        assert [data['results'][k]['skip'] for k in keys]==[False]*5+[True]*2+[False]
        assert js("route==='result'&&db.history.length===8&&!currentRun()&&Object.values(db.answers).every(r=>r.attempts===1)")
        pg.reload()
        assert js("route==='result'&&db.history.length===8&&!currentRun()")
        js("""()=>{
          start(subQuestions().filter(q=>q.level===2&&q.type==='number').slice(0,4),'two',null,1200)
          handlers.paperCheck()
        }""")
        act('paperSubmit')
        assert js("route==='result'&&db.history.length===12&&Object.values(db.reports[0].results).every(x=>x.skip)")
        print('PASS',sub,'timed paper in 11 widths, revisions, warning, frozen rubric, restore, final scoring, blank hand-in.',flush=True)
    assert not errors,errors
    pg.close()

if __name__=='__main__':
    with sync_playwright() as pw:
        browser=pw.chromium.launch(executable_path=os.getenv('CHROMIUM','/usr/bin/chromium'))
        try:
            check(browser,sys.argv[1] if len(sys.argv)>1 else BASE)
        finally:
            browser.close()
