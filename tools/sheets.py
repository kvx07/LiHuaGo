"""Check public-paper lookup, personal drafts, every scored letter, and spaced practice."""
import json
import os
import sys
from playwright.sync_api import sync_playwright
from exercise_all import BASE, local

INSTALL=r"""() => {
  function need(ok,label){if(!ok)throw Error(innerWidth+'px '+location.hash+' '+label)}
  const one=sel=>document.querySelector(sel)
  const tap=s=>{
    const b=one(s)
    need(b&&!b.disabled&&b.getClientRects().length,s)
    b.click()
  }
  const act=k=>tap('[data-act="'+k+'"]')
  const width=()=>{
    need(document.documentElement.scrollWidth<=innerWidth+1,'page overflow')
    for(const e of document.querySelectorAll('#app button,#app input,#app h1,#app h2,#app a,#app small,#app p')){
      const r=e.getBoundingClientRect()
      need(!r.width || r.left>=-1&&r.right<=innerWidth+1&&e.scrollWidth<=e.clientWidth+2,e.outerHTML.slice(0,130)+' width '+r.width+' / '+e.scrollWidth)
    }
  }
  function onePaper(id){
    const p=sheetPapers.get(id)
    jump('sheet/'+p.sub+'/'+id)
    const items=choiceItems(p),r=liveSheet?.r
    need(r&&r.keys.join()===items.map(i=>i.key).join(),id+' items')
    for(const [i,it] of items.entries()){
      if(i)act('sheetGo:'+i)
      const letter=answerLetters(it)
      need(r.index===i && !one('.sheet-record')&&!one('.solution'),'leak '+it.key)
      need(islandMath.source(one('.sheet-heading h2'))===examLabel(it),'heading')
      need(one('.sheet-from .student-paper').getAttribute('href')===(chemistrySource(it)?.url||studentBooklet(it)?.url),'source')
      if(it.p.sub==='C')need(!one('#sheetSource img'),'third party on entry')
      need(one('.bubble-head').textContent.includes(choiceFormat(it)),'format')
      for(const k of [...letter].reverse())act('sheetPick:'+k)
      need(r.answers[i]===letter&&one('#sheetPicked').innerText.includes(letter),it.key+' '+r.answers[i]+' vs '+letter)
    }
    act('sheetEnd')
    need(one('#modal .bubble-grid')&&one('#modal').open,'no confirm')
    act('sheetSubmit')
    need(!liveSheet&&args[1]==='r'+r.stamp&&db.sheetLog[r.stamp]===r,'handoff')
    need(countSheet(r).right===items.length&&!one('.sheet-record.bad'),'score')
    need(validAnswerSheets(db),'backup')
    for (const [i,d]of Array.from(document.querySelectorAll('.sheet-record')).entries()){
      const it=items[i]
      need(islandMath.source(d).includes(it.method)&&db.originals[it.key].correct,'review '+it.key)
    }
    return r.keys.length
  }
  function layouts(){
    for(const sub of ['P','C']){
      const key=sub==='P'?'P2023-山东-12':'C2022-重庆-14'
      const path='sheet/'+sub+'/one-'+key
      jump(path)
      width()
      need(!one('#sheetMap,#sheetProgress,.sheet-move [data-act^="sheetGo:"],.sheet-heading h2'),'single question navigation')
      need(one('.single-source .student-paper')&&document.querySelectorAll('#app [data-act="sheetEnd"]').length===1,'single original')
      act('sheetEnd')
      need(one('#modal').innerText.includes('还没作答')&&!one('#modal .bubble-grid'),'blank handoff')
      act('close')
      act('sheetFlag')
      act('sheetPick:B')
      act('sheetLeave')
      jump(path)
      need(liveSheet.r.mark[0] && liveSheet.r.answers[0]==='B','single resume')
      width()
      act('sheetEnd')
      need(one('#modal').innerText.includes('你选了 B'),'confirm selected option')
      act('close')
      act('sheetDrop');act('dropNow')
      jump('sheet/'+sub)
      width()
      const id=sub==='P'?'P2026-浙江（6月）':'C2026-黑吉辽蒙'
      jump('sheet/'+sub+'/'+id)
      width()
      act('sheetFlag')
      act('sheetPick:A')
      act('sheetPick:B')
      need(liveSheet.r.answers[0]==='B','single replacement')
      act('sheetGo:4')
      act('sheetJump:flag')
      act('sheetJump:blank')
      need(liveSheet.r.index===1,'go first blank')
      act('sheetPrint')
      need(document.querySelectorAll('.answer-print').length===liveSheet.r.keys.length&&!one('.answer-print').innerText.includes('参考'),'print blank')
      act('close')
      act('sheetLeave')
      width()
      jump('sheet/'+sub+'/'+id)
      width()
      act('sheetEnd');act('sheetSubmit')
      width()
      act('sheetPrint')
      need(one('.answer-print').innerText.includes('参考'),'print key')
      act('close')
      tap('#resultTabs [data-filter=flagged]')
      need(document.querySelectorAll('.sheet-record:not([hidden])').length===1,'flags')
      tap('#resultTabs [data-filter=bad]')
      need(!one('.sheet-record.good:not([hidden])'),'errors')
      tap('.sheet-result .btn')
      need(liveSheet?.r.keys.length>1&&!liveSheet.r.answers.some(Boolean),'retry')
      act('sheetDrop');act('dropNow')
      act('sheetMode:errors');width()
      act('sheetMode:history');width()
      jump('review');width()
      jump('errors');width()
      tap('.original-door')
      need(one('.sheet-fixes'),'notebook to papers')
      tap('.sheet-fixes button')
      need(liveSheet.r.keys.every(k=>!db.originals[k].correct),'error selection')
      act('sheetDrop');act('dropNow')
    }
  }
  function calendar(){
    jump('sheet/C/C2022-河北')
    const r=liveSheet.r
    const multi=r.keys.findIndex(k=>answerLetters(pastItems[k]).length>1)
    need(multi!=-1,'multiple')
    act('sheetGo:'+multi)
    act('sheetPick:D');act('sheetPick:A')
    need(r.answers[multi]==='AD','sorted')
    act('sheetPick:D')
    need(r.answers[multi]==='A','erase')
    act('sheetClear')
    const key=r.keys[multi]
    act('sheetPick:'+answerLetters(pastItems[key])[0])
    act('sheetFlag')
    act('sheetEnd');act('sheetSubmit')
    need(one('.sheet-record.flagged .sheet-verdict').textContent==='少选','partial credit')
    const sel=one('.sheet-record.flagged select')
    sel.selectedIndex=1
    sel.dispatchEvent(new Event('change'))
    need(db.originals[key].reason===errTypes[0],'reason')
    const n=r.keys.length
    need(!Object.keys(db.answers).length&&!Object.keys(db.examStudy).length&&!Object.keys(db.memory).length,'independent results')
    need(weekQueue()[1].original.length===n,'day one')
    const orig=today()
    const Native=Date
    const time=d=>{window.Date=class extends Native{
       constructor(...a){super(...(a.length?a:[Native.now()+d*86400000]))}
       static now(){return Native.now()+d*86400000}
    }}
    for (const [day,next] of [[1,2],[2,5],[5,12],[12,26],[26,56]]){
      time(day)
      jump('review')
      need(weekQueue()[0].original.some(it=>it.key===key),'due '+day)
      act('dayQueue:0')
      tap('#modal [data-act="go:sheet/C/due-C"]')
      need(liveSheet.r.keys.length<=8,'short review')
      act('sheetDrop');act('dropNow')
      for(let repeat=0;repeat<2;repeat++){
        jump('sheet/C/one-'+key)
        for(const k of answerLetters(pastItems[key]))act('sheetPick:'+k)
        act('sheetEnd');act('sheetSubmit')
        need(db.originals[key].due===orig+next,'spacing '+day+' '+db.originals[key].due+' vs '+(orig+next))
      }
      need(originalErrors().length===n-1,'one correction')
    }
    window.Date=Native
    need(r.answers[multi].length===1&&r.mark[multi],'snapshot')
    const rerun=selectOriginals('again-'+r.sub+r.stamp,r.sub)
    need(rerun.map(x=>x.key).join()===r.keys.join(),'same list on replay')
    const state=structuredClone(db)
    need(validAnswerSheets(state),'backup valid')
    for (const test of [r=>r.answers[0]='BA',r=>r.keys[0]='P00',r=>r.mark[0]='yes',r=>r.index=-1,r=>r.work[0]='x'.repeat(361),r=>r.expected[0]='']){
      const x=structuredClone(state)
      test(Object.values(x.sheetLog)[0])
      need(!validAnswerSheets(x),'corrupt backup')
    }
  }
  function withdrawn(){
    reviewOld('C2026-福建','5','6','B')
    reviewOld('C2023-江苏','3','2','C')
  }
  function reviewOld(paper,num,keep,previous){
    const old=paper+'-'+num,active=paper+'-'+keep
    const draft={id:paper,sub:'C',keys:[old,active],index:1,stamp:111,day:today(),
                 elapsed:38,work:['旧演算 <img>','新演算'],answers:['D','C'],mark:[true,false]}
    const report={...structuredClone(draft),expected:[previous,'C']}
    db.sheetLog[report.stamp]=report
    db.sheets[draft.id]=draft
    db.originals[old]={attempts:1,correct:false,day:today(),level:0,miss:1,due:today(),last:'D',lastBad:'D'}
    need(validAnswerSheets(db),'prior scoring policy')
    jump('sheet/C/r111')
    need(!originalErrors().length&&!originalDue().length,'only active keys for review')
    need(!answerLetters(pastItems[old])&&!one('[data-act="go:sheet/C/one-'+old+'"]'),'study only')
    need(sheetKeys('again-C111','C').length===1&&!sheetKeys('miss-C111','C').length,'filtered replay')
    need(report.expected[0]===previous&&one('#app').innerText.includes('1'),'unchanged history')
    jump('sheet/C/'+draft.id)
    need(liveSheet.r.index===0&&liveSheet.r.keys.length===1&&liveSheet.r.keys[0]===active,'current position')
    need(one('#sheetWork').value==='新演算'&&liveSheet.r.answers[0]==='C','current draft')
    need(one('.sheet-scratch').textContent.includes('旧演算 <img>')&&!one('.sheet-scratch img'),'preserved draft')
    act('sheetFlag')
    need(validAnswerSheets(db)&&db.sheets[draft.id].withdrawn[0].answer==='D','updated draft valid')
    act('sheetEnd');act('sheetSubmit')
    need(validAnswerSheets(db)&&db.originals[old].attempts===1,'no new score')
    need(Object.values(db.sheetLog).some(o=>o.withdrawn?.[0].work==='旧演算 <img>'),'saved prior work')
    const id='one-'+old
    db.sheets[id]={...draft,id,keys:[old],index:0,work:['只剩研读'],answers:['D'],mark:[true]}
    jump('sheet/C/'+id)
    need(!liveSheet&&!currentSheets().length&&validAnswerSheets(db),'all withdrawn')
    jump('sheet/C/history')
    need(one('#sheetEntries').textContent.includes('只剩研读'),'audit trail')
    jump('home')
    db=initial()
  }
  window.sheetQA={width,act,need,onePaper,layouts,calendar,withdrawn}
}"""
def test(browser,url):
    errors=[]
    def page():
        p=browser.new_page(viewport={'width':390,'height':844},reduced_motion='reduce')
        p.set_default_timeout(14000)
        p.set_default_navigation_timeout(55000)
        p.on('pageerror',lambda e: errors.append(str(e)))
        if url==BASE:
            p.route(BASE+'**',local)
        p.goto(url,timeout=55000)
        p.evaluate(INSTALL)
        return p
    p=page()
    js=p.evaluate
    js('sheetQA.withdrawn()')
    print('PASS study-only update, previous results and partially answered papers',flush=True)
    js('sheetQA.calendar()')
    js("jump('sheet/P/P2023-天津')")
    p.keyboard.press('d')
    p.keyboard.press('ArrowRight')
    p.keyboard.press('a')
    p.locator('#sheetFlag').click()
    p.locator('.sheet-scratch summary').click()
    p.locator('#sheetWork').fill('v = Δx/Δt　<=> <p>米每秒</p>')
    p.locator('#sheetClockButton').click()
    p.reload()
    p.evaluate(INSTALL)
    assert js('[liveSheet.r.index,liveSheet.r.mark[1],liveSheet.r.answers[0],liveSheet.r.answers[1],!!liveSheet.start]')==[1,True,'D','A',False]
    assert '<p>米每秒</p>' in p.locator('#sheetWork').input_value()
    def act(name): p.locator('[data-act="'+name+'"]:visible').first.click()
    act('settings')
    with p.expect_download() as task:act('backup')
    file=task.value.path()
    original=json.loads(file.read_text())['data']
    act('close')
    act('sheetDrop')
    act('dropNow')
    act('settings')
    with p.expect_file_chooser() as pick:act('restore')
    pick.value.set_files(file)
    with p.expect_navigation():act('applyBackup')
    assert js('db.sheets')==original['sheets'] and js('db.sheetLog')==original['sheetLog']
    print('PASS review day 1/2/5/12/26/56, blank, partial, ordered multi, tags, keyboard, reload, backup',flush=True)
    p.close()
    p=page()
    for w in (320,340,360,375,390,420,560,640,768,802,930,1024,1440):
        p.set_viewport_size({'width':w,'height':870})
        p.evaluate('sheetQA.layouts()')
    print('PASS 13 responsive layouts, single originals and full papers, flags, print, notebook, drafts, retry',flush=True)
    p.close()
    p=page()
    ids=p.evaluate('papers.filter(p=>choiceItems(p).length).map(p=>p.id)')
    count=0
    for id in ids:
        count+=p.evaluate('id=>sheetQA.onePaper(id)',id)
    assert p.evaluate('Object.keys(db.originals).length')==count
    assert p.evaluate('Object.keys(db.sheetLog).length')==min(32,len(ids))
    assert not errors,errors
    print('PASS',len(ids),'papers,',count,'graded originals, choices, source links and reports',flush=True)
    p.close()

if __name__=='__main__':
    with sync_playwright() as pw:
        browser=pw.chromium.launch(executable_path=os.getenv('CHROMIUM','/usr/bin/chromium'),args=['--no-sandbox'])
        test(browser, sys.argv[1] if len(sys.argv)>1 else BASE)
        browser.close()
