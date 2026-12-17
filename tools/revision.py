"""Check lesson-pair structure, book boundaries, delayed transfer, agenda and self-recall intervals."""
import os
import sys
from datetime import datetime,timedelta,timezone
from playwright.sync_api import sync_playwright
from exercise_all import BASE,local

PLAN=r"""sub=>{
 db=initial()
 db.subject=sub
 const need=(val,msg)=>{if(!val)throw Error(sub+' '+msg)}
 const chapters=courseChapters(),main=mainChapters(sub)
 let papers=0
 function test(scope,chs,mode,kind,n){
   const pool=selectionPool(mode,chs,kind)
   const result=buildSelection(mode,pool,n,kind)
   need(result.length===Math.min(n,pool.length),scope+' insufficient items for '+mode+' '+n)
   need(new Set(result).size===result.length,scope+' duplicates')
   need(result.every(q=>chs.includes(q.s.ch)&&pool.includes(q)),scope+' outside range')
   if(kind==='key')need(result.every(q=>q.s.priority===1),'focus')
   if(mode==='stage')need(result.every(q=>q.level<3),scope+' stage')
   if(mode==='two')need(result.every(q=>q.level===2||q.level===3),'premature transfer')
   if(mode==='one')for(let j=0;j<result.length;j+=2){
      const [a,b]=result.slice(j,j+2)
      need(a.s===b.s&&a.level<2&&b.level>=2,'unpaired '+scope+' '+n)
   }
   papers++
 }
 for(const ch of chapters){
    for(const mode of ['stage','one','two'])for(const n of [4,8,12,16,20])test(ch.code,[ch],mode,'balance',n)
 }
 for(const last of main){
   db.scope[sub]=last.code
   for(const mode of ['stage','one','two']){
      const chs=main.filter(ch=>ch.code<=rangeEnd(sub,currentScope()))
      test(last.code,chs,mode,'balance',8)
      test(last.code,chs,mode,'key',12)
      test(last.code,chs,mode,'fresh',16)
   }
 }
 const s=main[0].list[0]
 need(selectionPool('one',main,'weak').length===0,'empty weak')
 record(s.qs[1],false,false,60,'one')
 need(selectionPool('one',main,'weak').length===4,'target')
 need(!selectionPool('two',main).includes(s.transfer),'transfer on day zero')
 stat(s.qs[1]).first-=7
 need(selectionPool('two',main).includes(s.transfer),'due transfer excluded')
 const groups=weekQueue()
 need(groups[0].qs.includes(s.transfer)&&groups[1].qs.includes(s.qs[1]),'calendar')
 need(weakLinks()[0].s===s,'targeted practice')
 jump('review')
 return [papers,main.length]
}"""
CONFIG=r"""sub=>{
 const need=(c,msg)=>{if(!c)throw Error(msg+' @ '+innerWidth)}
 const change=(id,value)=>{
   $(id).value=value;$(id).dispatchEvent(new Event('change',{bubbles:true}))
 }
 const check=(id)=>{
   const modal=$('modal')
   need(document.documentElement.scrollWidth<=innerWidth+1,'viewport '+id)
   need(modal.scrollWidth<=modal.clientWidth+1,'modal '+id)
 }
 const chapters=courseChapters()
 for(const mode of ['stage','one','two']){
   handlers.config(mode)
   check(mode)
   for(let j=0;j<books[sub].length;j++){
     change('scope',j)
     need(previewPlan.qs.every(q=>q.s.ch.i===j),'book')
     const c=chapters.find(c=>c.i===j)
     change('pickChapter',c.code)
     need(previewPlan.qs.every(q=>q.s.code===c.code),'chapter')
   }
   change('scope','specific')
   for(const box of $('chapterChoice').querySelectorAll('input:checked'))box.click()
   need($('planActions').querySelector('.primary').disabled,'empty selection')
   const boxes=$('chapterChoice').querySelectorAll('input')
   boxes[0].click();boxes[boxes.length-1].click()
   change('quantity','20')
   need(previewPlan.qs.every(q=>q.s.ch===chapters[0]||q.s.ch===chapters.at(-1)),'custom set')
   check(mode+' range')
   change('intent','weak')
   need(previewPlan.qs.every(q=>q.s===chapters[0].list[0]),'only weak')
   closePop()
 }
 for(const op of ['calendar','intervals','dayQueue:0','dayQueue:1','targeted:'+chapters[0].list[0].id,'atlas:'+chapters[0].code]){
     dispatch(op);check(op);closePop()
 }
}"""
def run(browser,url):
    pg=browser.new_page(viewport={'width':320,'height':780},reduced_motion='reduce')
    errors=[]
    pg.on('pageerror',lambda e:errors.append(str(e)))
    if url==BASE:
        pg.route(BASE+'**',local)
    pg.goto(url,timeout=90000)
    pg.set_default_timeout(7000)
    js=pg.evaluate
    n,main=0,0
    def act(k):
        pg.locator('[data-act="'+k+'"]:visible').first.click()
    start=datetime(2027,1,29,6,tzinfo=timezone.utc)
    for sub in ['P','C']:
        pg.clock.set_fixed_time(start)
        a,b=js(PLAN,sub)
        n+=a;main+=b
        for w in [320,375,605,760,790,835,1050,1240]:
            pg.set_viewport_size({'width':w,'height':770})
            js(CONFIG,sub)
        act('config:stage')
        pg.select_option('#feedbackMode','paper')
        key=js('previewPlan.qs.map(q=>q.key)')
        act('assemble:stage')
        assert js("!!currentRun().deferred&&currentRun().mode==='stage'")
        assert js("currentRun().keys")==key
        act('paperCheck');act('paperSubmit')
        js("jump('review')")
        act('config:one')
        act('paperPlan:one')
        assert pg.locator('.sheet-item').count()==8
        act('close')
        js("""()=>{
           db.memory={}
           const s=mainS()[0]
           saveRecall('lesson',s.id,2)
           saveRecall('lesson',s.id,2)
           const ex=recallPool('exam')[0]
           saveRecall('exam',ex.key,1)
           if(!validRecall(db.memory)||recallCount('exam')!==1||recallCount('lesson')!==0||weekQueue()[1].lesson.length!==1)throw Error('initial scheduling')
           render()
        }""")
        pg.reload()
        assert js("weekQueue()[0].exam.length===1")
        act('dayQueue:0');act('sprintDue:exam')
        pg.fill('#retrievalWrite','守恒 <b>检查</b>')
        act('quickReveal')
        assert pg.inner_text('.quick .last-attempt p')=='守恒 <b>检查</b>'
        act('quickRate:1')
        act('reviewMisses')
        act('quickReveal')
        act('quickRate:2')
        act('close')
        assert js("weekQueue()[0].exam.length===0")
        for day,interval in [(1,3),(4,7),(11,14),(25,30),(55,30)]:
            pg.clock.set_fixed_time(start+timedelta(days=day))
            js("jump('review')")
            assert js('weekQueue()[0].lesson.length===1&&weekQueue()[0].exam.length===1')
            for kind in ['lesson','exam']:
                act('dayQueue:0')
                act('sprintDue:'+kind)
                act('quickReveal')
                act('quickRate:2')
                act('close')
                assert js(f'weekQueue()[{interval}].{kind}.length===1'),day
        assert js('validRecall(db.memory)')
        print('PASS',sub,a,'sets, all book filters, stage hand-in, day 1/4/11/25/55 recall and cross-month dates.',flush=True)
    print('PASS',n,'plans including all',main,'progress boundaries.')
    assert not errors, errors[:5]
    pg.close()

if __name__=='__main__':
    with sync_playwright() as pw:
        browser=pw.chromium.launch(executable_path=os.getenv('CHROMIUM','/usr/bin/chromium'))
        try:
            run(browser,sys.argv[1] if len(sys.argv)>1 else BASE)
        finally:
            browser.close()
