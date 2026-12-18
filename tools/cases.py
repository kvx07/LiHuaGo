"""Follow multi-part scenarios through both modes, scoring, notebooks and saved state."""
import json
import os
import sys
from playwright.sync_api import sync_playwright
from exercise_all import BASE, local
from pairs import INSTALL as FIGURES

INSTALL=r"""()=>{
 const {need,one,act,width,fig}=pairQA
 const select=k=>one('[data-forecast="'+k+'"]').click()
 const input=text=>{
    $('answer').value=String(text)
    $('answer').dispatchEvent(new Event('input',{bubbles:true}))
 }
 function structure(){
   width()
   const row=liveCase
   if(!row)return
   const {r,file}=row
   need(validCases({[file.id]:r}),'invalid '+JSON.stringify(r))
   const svg=one('#caseRef .island-fig svg')
   fig(svg)
   need(islandMath.source($('caseRef')).includes(file.setup),'no material')
   const q=file.tasks[r.pos]
   need(islandMath.source($('caseQuestion')).includes(q.text),'prompt absent')
   if(!(r.checked&1<<r.pos))need(!$('caseReply')&&!islandMath.source($('caseQuestion')).includes(q.solution),'leak')
   else need(islandMath.source($('caseReply')).includes(q.solution),'no reasoning')
 }
 function sweep(ids,miss){
   for(const id of ids){
     const file=caseFiles[id]
     jump('cases/'+file.sub+'/'+id)
     need(ss()===file.sub,'deep link')
     if(db.cases[id]?.status==='done'){
       act('caseAgain')
       act('resetCase:'+(file.alt?'coach':'exam'))
     }
     const r=liveCase.r, c=r.mode==='coach'
     need(!r.checked&&!r.help&&r.status==='solve','reset')
     if(miss)need(c!==file.alt,'default mode')
     for(let i=0;i<4;i++){
       const q=file.tasks[i]
       need(r.pos===i,'wrong index')
       structure()
       if(!i)select(miss?1:0)
       else if(i!==3)input(miss?'-1':q.ans)
       else input('<script>untrusted</script> 方法与结论。')
       need(caseAnswered(q,r),'not accepted')
       if(c){
         if(miss&&i===2){
           act('caseClue')
           need(islandMath.source($('caseQuestion')).includes(q.hint),'hint missing')
         }
         act('caseLock')
         if(i!==3){
            need(r.checked&(1<<i),'locked bit')
            structure()
            act('caseNext')
         }
       }else{
         need(!$('caseReply')&&!one('.rubric')&&!one('.valid[data-forecast]')&&!one('[data-act="caseClue"]'),'early feedback')
         if(i<3)act('caseGo:'+(i+1))
         else {
           act('caseSubmit')
           need($('modal').open&&document.querySelectorAll('.case-line').length===4,'confirmation')
           need(!one('#modal script'),'entered HTML')
           act('caseFinish')
         }
       }
     }
     need(r.status==='mark'&&r.checked===7&&r.pos===3&&$('answer').readOnly,'missing self review')
     structure()
     need(!one('#app script'),'markup')
     if(!miss)document.querySelectorAll('[name=point]').forEach(e=>e.click())
     else one('[name=point]').click()
     act('caseConfirmMark')
     need(r.rounds===(miss?1:2)&&r.status==='done'&&r.checked===15,'not done')
     need(caseScore(file,r)===(miss?1:12)&&r.solo===r.best&&r.best===(miss?1:12),'bad score')
     need(r.weak===(miss?15:0),'weak')
     need($('caseReport')&&document.querySelectorAll('.case-scores button').length===4,'no feedback')
     structure()
     for(let i=0;i<4;i++){
       act('caseGo:'+i)
       structure()
       need(r.pos===i,'feedback navigation')
     }
     act('printCase')
     need(one('#modal .case-print')&&!one('.sheet-answers'),'print blanks')
     $('includeKey').click()
     need(document.querySelectorAll('.sheet-solution').length===4,'print answers')
     act('close')
   }
 }
 function correct(sub) {
   jump('review')
   need(one('.case-door'),'review link')
   jump('errors/checks/'+sub)
   const n=pendingCaseChecks().length
   need(n===40,'dedup '+n)
   one('#checkAgain [data-forecast="1"]').click()
   need(one('.forecast-reveal .revise')&&n===pendingCaseChecks().length,'false clear')
   one('#checkAgain .forecast-reveal button').click()
   for(let i=0;i<n;i++){
     one('#checkAgain [data-forecast="0"]').click()
     need(one('.forecast-reveal .change-response:not(.revise)'),'not marked')
     one('#checkAgain .forecast-reveal button').click()
     need(pendingCaseChecks().length===n-i-1,'not cleared')
   }
   need(Object.entries(db.cases).every(([k,r])=>r.best===1&&r.rounds===1&&(k[0]!==sub||!r.weak)),'rewritten score')
 }
 window.caseQA={structure,select,input,sweep,correct}
}"""

def run(browser,url):
    pg=browser.new_page(viewport={'width':320,'height':707},reduced_motion='reduce')
    pg.set_default_timeout(6500)
    errors=[]
    pg.on('pageerror',lambda e:errors.append(str(e)))
    pg.on('response',lambda r:errors.append((r.status,r.url)) if r.status>=400 else None)
    if url==BASE:
        pg.route(BASE+'**',local)
    pg.goto(url,timeout=90000)
    js=pg.evaluate
    def act(k):
        pg.locator('[data-act="'+k+'"]:visible').first.click()
    def install():
        js(FIGURES)
        js(INSTALL)
    install()
    ids=js("Object.keys(caseFiles)")
    assert len(ids)==40
    for w in [320,350,360,387,440,520,600,768,820,821,870,1024,1080,1280,1440]:
        pg.set_viewport_size({'width':w,'height':730})
        js("""()=>{
           for(const route of ['cases/P','cases/C','cases/C/C01b','cases/P/P10a','cases/P/P07b']){
             jump(route);caseQA.structure()
           }
        }""")
    pg.set_viewport_size({'width':320,'height':724})
    js("jump('cases/C/C04a')")
    act('casePeek')
    assert '0.1000' in js("islandMath.source(document.querySelector('#modal'))")
    act('close')
    js("""()=>{
      const a=caseFiles.C04a,b=caseFiles.C04b
      const r=db.cases.C04a=blankCase(a)
      for(let j=0;j<4;j++)caseLock(a,r,j)
      if(weekQueue()[3].scenarios[0]!==b)throw Error('not scheduled')
      r.completed-=3
      if(weekQueue()[0].scenarios[0]!==b)throw Error('not due')
      jump('review')
    }""")
    assert '综合变式到期' in pg.locator('.revision-priority').inner_text()
    act('dayQueue:0')
    pg.locator('#modal [data-act="go:cases/C/C04b"]').click()
    js("""()=>{
      const b=caseFiles.C04b,r=db.cases.C04b=blankCase(b)
      for(let j=0;j<4;j++)caseLock(b,r,j)
      if(weekQueue().some(d=>d.scenarios.length))throw Error('scheduled after both completed')
      delete db.cases.C04a
      delete db.cases.C04b
      save()
    }""")
    for i in range(0,40,5):
        js('ids=>caseQA.sweep(ids,true)',ids[i:i+5])
    print("PASS 40 case papers, 15 layouts, 160 first attempts and scores.",flush=True)
    for sub in 'PC':
        js('sub=>caseQA.correct(sub)',sub)
    print('PASS all 80 notebook retests with A/B merge.',flush=True)
    pg.set_viewport_size({'width':1160,'height':910})
    for i in range(0,40,5):
        js('ids=>caseQA.sweep(ids,false)',ids[i:i+5])
    assert js("validCases(db.cases)&&Object.values(db.cases).every(r=>r.rounds===2&&r.solo===12&&!r.weak)")
    assert js('!Object.keys(db.answers).length&&!db.reports.length')
    print("PASS 160 reattempts in the other mode, answers on paper and separation from skills.",flush=True)
    js("jump('cases/C')")
    pg.locator('#caseQuery').fill('电解 效率')
    assert pg.locator('.case-card').count()==1
    act('go:cases/C/C05b')
    act('caseAgain')
    act('resetCase:exam')
    pg.locator('[data-forecast="0"]').click()
    act('caseFlag')
    act('caseGo:1')
    pg.locator('#answer').fill('0/0')
    act('caseSubmit')
    assert pg.locator('#answer').get_attribute('aria-invalid')=='true'
    pg.locator('#answer').fill('1152/100')
    act('caseScratch')
    pg.click('#paperSheet',position={'x':39,'y':43})
    pg.locator('[data-tool="figure"]').click()
    pg.click('#paperSheet',position={'x':49,'y':47})
    act('close')
    pg.reload()
    assert js("liveCase.r.flags===1&&liveCase.r.pos===1&&$('answer').value==='1152/100'&&validCases(db.cases)")
    act('inspect')
    assert pg.locator('#paperSheet>svg:last-child path').count()==1
    act('close')
    act('caseGo:2')
    pg.locator('#answer').fill('4×10⁻¹')
    pg.locator('#answer').press('Enter')
    pg.locator('#caseOnPaper').check()
    act('caseSubmit')
    act('caseEdit:0')
    assert pg.locator('[data-forecast="0"]').get_attribute('aria-pressed')=='true'
    act('caseSubmit')
    act('caseFinish')
    pg.locator('[name=point]').first.check()
    pg.reload()
    assert js("liveCase.r.status==='mark'&&$('answer').readOnly&&document.querySelector('[name=point]').checked")
    act('caseConfirmMark')
    assert js("liveCase.r.rounds===3&&caseScore(liveCase.file,liveCase.r)===9&&liveCase.r.solo===12")
    act('jot:C05b')
    pg.locator('#jotField').fill('膜通量与总电流')
    pg.locator('#saveJot').click()
    js("jump('errors/notes/C')")
    assert '膜通量' in pg.locator('#bookEntry').inner_text()
    act('go:cases/C/C05b')
    act('settings')
    with pg.expect_download() as task:
        act('backup')
    backup=task.value.path()
    state=json.loads(backup.read_text())
    act('close')
    act('caseAgain')
    act('resetCase:coach')
    act('caseLock')
    act('caseSkip')
    assert js("liveCase.r.checked===1&&liveCase.r.weak===9")
    act('settings')
    with pg.expect_file_chooser() as chooser:
        act('restore')
    chooser.value.set_files(backup)
    with pg.expect_navigation():
        act('applyBackup')
    assert js('db.cases')==state['data']['cases']
    assert js("""()=>{
       const r=liveCase.r
       return validCases(undefined)&&!validCases(null)&&!validCases({Bad:r})&&
        ['checked','status','pos','flags','solo','times','paper','seed','day','mode','weak','marked','scratch','draft'].every(k=>!validCases({'C05b':{...r,[k]:-1}}))
    }""")
    print("PASS papers, resume, flags, invalid input, drawing, notes, backup and malformed records.",flush=True)
    assert not errors,errors[:5]
    pg.close()


if __name__=='__main__':
    with sync_playwright() as pw:
        browser=pw.chromium.launch(executable_path=os.getenv('CHROMIUM','/usr/bin/chromium'))
        try:
            run(browser,sys.argv[1] if len(sys.argv)>1 else BASE)
        finally:
            browser.close()
