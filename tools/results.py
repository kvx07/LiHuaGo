"""Reports retain the order of choices, evidence and rubric after a retry."""
import os
import sys
from playwright.sync_api import sync_playwright
from exercise_all import BASE, local

SEED=r"""sub=>{
 db=initial()
 db.subject=sub
 const pool=subQuestions()
 const p=pool.filter(q=>q.type==='pick'),n=pool.filter(q=>q.type==='number'),w=pool.filter(q=>q.type==='written'&&q.ans.points.length>1)
 const ids=[]
 const answer=(r,q,i)=>{
   r.time[q.key]=40*(i+1)
   if(i===2&&r.mode!=='diagnostic')r.help[q.key]=2
   const ok=i!==1&&i!==3
   const response=q.type==='pick'?+!ok:q.type==='number'?String(q.ans+(ok?0:1)):'<b>条件</b>先确定对象'
   r.draft[q.key]=response
   storeAnswer(r,q,i===4,q.type==='written'?(ok?q.ans.points.map((_,j)=>j):[0]):response)
 }
 const seed=(qs,mode)=>{
   start(qs,mode,null,mode==='two'?300:0)
   const r=currentRun()
   if(r.deferred){
     r.deferred.duration=372
     r.deferred.flagged[qs[1].key]=true
     r.deferred.flagged[qs[2].key]=true
   }
   qs.forEach((q,i)=>answer(r,q,i))
   handlers.finish()
   const first=db.reports[0]
   ids.push(first.date)
 }
 const frozen=Date.now
 try{
   const now=Date.now()
   Date.now=()=>now
   seed([p[0],p[1],n[0],n[1],p[2],n[2]],'diagnostic')
   delete db.reports[0].order
   delete db.reports[0].flags
   seed(p[0].s.qs,'lesson')
   seed(pool.slice(16,36),'stage')
   seed(buildSelection('one',selectionPool('one',mainChapters(sub)),8),'one')
   seed([p[0],p[1],w[0],w[1],n[0],p[2]],'two')
 }finally{Date.now=frozen}
 if(ids.length!==new Set(ids).size)throw Error('duplicate dates')
 return [ids,db.reports[0].keys]
}"""

LAYOUT=r"""async ids=>{
 const need=(b,msg)=>{if(!b)throw Error(msg+' at width '+innerWidth+' in '+location.hash)}
 for(const id of ids){
   jump('result/'+id)
   const r=db.reports.find(t=>t.date===id)
   for(const el of document.querySelectorAll('[data-result-key],.pair-answer'))el.open=true
   await new Promise(ok=>setTimeout(ok,15))
   need(document.querySelectorAll('.answer-review').length===r.keys.length,'missing details')
   need(document.documentElement.scrollWidth<=innerWidth+1,'overflow')
   need(document.querySelectorAll('.timing-column').length===r.keys.length,'pace navigation')
   if(r.mode==='one')need(document.querySelectorAll('.pair-answer').length===4,'pair analysis')
   if(r.mode==='diagnostic')need(document.querySelector('.breakdown'),'missing placement')
 }
}"""

def check(browser,url):
    pg=browser.new_page(viewport={'width':320,'height':810},reduced_motion='reduce')
    errors=[]
    pg.on('pageerror',lambda err:errors.append(str(err)))
    pg.set_default_timeout(6800)
    if url==BASE:
        pg.route(BASE+'**',local)
    pg.goto(url,timeout=90000)
    js=pg.evaluate
    def act(k):
        pg.locator('[data-act="'+k+'"]:visible').first.click()
    for sub in ['P','C']:
        ids,keys=js(SEED,sub)
        for w in [320,350,375,415,560,650,760,805,997,1150,1480]:
            pg.set_viewport_size({'width':w,'height':800})
            js(LAYOUT,ids)
        report=ids[-1]
        assert pg.inner_text('.resultstats strong:first-child >> nth=0')=='2 / 6'
        assert '超时' in pg.inner_text('.time-cap')
        assert pg.locator('.point-comparison .missed').count()>=1
        assert '<b>条件</b>' in pg.inner_text('.question-review')
        assert '当时跳过' in pg.inner_text('.question-review')
        original=js('db.reports[0].results')
        pg.select_option('#resultFilter','duration')
        assert pg.locator('[data-result-key]:visible').first.get_attribute('data-result-key')==keys[5]
        pg.select_option('#resultFilter','weak')
        assert pg.locator('[data-result-key]:visible').count()==4
        pg.select_option('#resultFilter','marked')
        assert pg.locator('[data-result-key]:visible').count()==2
        options=js("key=>[...document.querySelectorAll('[data-result-key=\"'+key+'\"] .sheet-options li')].map(el=>islandMath.source(el))", keys[1])
        pg.click('#printReportSet')
        assert pg.locator('.sheet-item').count()==2
        assert js("[...document.querySelectorAll('.sheet-item .sheet-options li')].map(el=>islandMath.source(el))")==options
        pg.check('#includeKey')
        idx='ABCD'.index(pg.locator('.sheet-answer').first.text_content()[0])
        assert options[idx]==js('questions[db.reports[0].keys[1]].ans[0]')
        act('close')
        act('resultItem:'+keys[3])
        assert pg.input_value('#resultFilter')=='all'
        reason=f'reportCause:{report}:{keys[3]}:3'
        act(reason)
        assert js('stat(questions[db.reports[0].keys[3]]).error===errTypes[3]')
        pg.reload()
        act('resultItem:'+keys[3])
        assert pg.locator('[data-act="'+reason+'"]').get_attribute('aria-pressed')=='true'
        act('redo:'+str(report))
        assert js('currentRun().keys')==keys[1:5]
        js("""()=>{
         const r=currentRun()
         for(const k of r.keys){
          const q=questions[k]
          const answer=q.type==='pick'?0:q.type==='number'?String(q.ans):q.ans.points.map((v,i)=>i)
          r.draft[k]=q.type==='written'?'过程正确':answer
          storeAnswer(r,q,false,answer)
         }
         handlers.finish()
        }""")
        assert pg.locator('.resultstats strong').first.text_content()=='4 / 4'
        act('report')
        pg.select_option('#reportMode','two')
        assert pg.locator('.reportrow:visible').count()==1
        act('go:result/'+str(report))
        assert pg.locator('.resultstats strong').first.text_content()=='2 / 6'
        original[keys[3]]['reason']='条件判断'
        assert js('db.reports[1].results')==original
        pg.set_viewport_size({'width':320,'height':680})
        act('sub:'+('C' if sub=='P' else 'P'))
        js("id=>jump('result/'+id)",ids[0])
        assert js('ss()')==sub
        old=js("()=>sheetOrder(questions[db.reports.at(-1).keys[0]],db.reports.at(-1))")
        pg.reload()
        assert old==js("()=>sheetOrder(questions[db.reports.at(-1).keys[0]],db.reports.at(-1))")
        print('PASS',sub,'5 report modes, 11 widths, legacy order, filtered print, stable history and retry.',flush=True)
    assert not errors,errors
    pg.close()

if __name__=='__main__':
    with sync_playwright() as pw:
        browser=pw.chromium.launch(executable_path=os.getenv('CHROMIUM','/usr/bin/chromium'))
        try:
            check(browser,sys.argv[1] if len(sys.argv)>1 else BASE)
        finally:
            browser.close()
