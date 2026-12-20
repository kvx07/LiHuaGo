"""All paper pages must be reachable, open the correct references, and save independently."""
import json
import os
import sys
from playwright.sync_api import sync_playwright
from exercise_all import load_all_diagrams, BASE,local

INSTALL=r"""() => {
  const need=(v,text)=>{if(!v)throw Error(location.hash+' '+innerWidth+'px '+text)}
  const one=s=>document.querySelector(s)
  const tap=sel=>{
    const e=one(sel)
    need(e&&!e.disabled&&e.getClientRects().length,'no button '+sel)
    e.click()
  }
  const act=k=>tap('[data-act="'+k+'"]')
  const type=(e,v)=>{
    e.value=v
    e.dispatchEvent(new Event('input'))
    e.dispatchEvent(new Event('change'))
  }
  function width(){
    need(document.documentElement.scrollWidth<=innerWidth+1,'overflow '+document.documentElement.scrollWidth)
    for(const e of document.querySelectorAll('#app button,#app a,#app h2,#app p,#app .solution,#app textarea,#app .paper-study small')){
      if(e.closest('.papergrid aside'))continue
      const b=e.getBoundingClientRect()
      if(!b.width)continue
      need(b.left>=-1&&b.right<=innerWidth+1&&e.scrollWidth<=e.clientWidth+3,e.outerHTML.slice(0,210)+' '+[e.clientWidth,e.scrollWidth,b.left,b.right])
    }
  }
  function visit(list){
    for(const key of list){
      const it=pastItems[key]
      jump(itemAct(it).slice(3),true)
      need(readingOriginal.item===it&&ss()===it.p.sub,'item')
      need(islandMath.source(one('.read-original h2'))===it.task&&$('methodCard').hidden,'intro')
      need(one('.sheet-from .student-paper').getAttribute('href')===(studentBooklet(it)?.url||chemistrySource(it)?.url),'original')
      need(!one('#sheetSource img')&&!one('#sheetSource iframe'),'unwanted load')
      tap('#seePrompt')
      need(islandMath.source($('paperCue'))===paperCues[key] && paperCues[key].trim().length>0,'original prompt')
      need($('seePrompt').getAttribute('aria-expanded')==='true' && !$('methodCue').open && $('methodCard').hidden,'initial only')
      tap('#methodCue summary')
      need(islandMath.source($('methodCue')).includes(modelCoaches[it.ids[0]].first),'model cue')
      if(innerWidth<=360)width()
      tap('#seePrompt')
      need(!$('methodCue').open && $('moveHint').hidden && $('methodCard').hidden,'hide hints')
      tap('#openMethod')
      need(islandMath.source(one('.reason-method'))===it.method&&!$('methodCard').hidden,'method')
      need(document.querySelectorAll('.reason-points details').length===it.ids.length,'missing topics')
      need(one('.examcredits a.original-paper').getAttribute('href')===fixedSource(it),'source')
      if(studyCompanion(it)&&!paperDiagram(it))need(one('figure.associate-art svg'),'figure')
      if(innerWidth<=360)width()
      tap('#writeAgain')
      need($('methodCard').hidden&&!$('firstMove').readOnly,'retry')
    }
  }
  function catalog(sub){
    jump('exams/'+sub+'/all')
    width()
    for(const [id] of areaChoices(examViews()).filter(([k])=>k.startsWith('@'))){
      type($('exam-region'),id)
      const chosen=papers.filter(p=>p.sub===sub&&provinceNames(p.region).includes(id.slice(1)))
      need(chosen.length===sampleFor().length&&chosen.every(p=>sampleFor().includes(p)),'common regions '+id)
      width()
    }
    act('examReset')
    const first=one('.model')
    first.open=true;first.ontoggle()
    const id=first.id.slice(5)
    const seen=new Set()
    const found=examTopicCache.get(id)
    for(let p=0;p<Math.ceil(found.length/5);p++){
      if(p)act('topicTurn:'+id+':'+p)
      for(const e of first.querySelectorAll('.examitem'))seen.add(e.dataset.paper)
    }
    need(seen.size===found.length&&found.every(it=>seen.has(it.key)),'pagination')
    type(first.querySelector('[data-pager]'),0)
    for(const k of Array.from(first.querySelector('[data-range]').options).map(e=>e.value)){
      type(first.querySelector('[data-range]'),k)
      const list=classifyTopic(found,id).rows
      need(first.querySelector('.examitem').dataset.paper===list[0].key,'batch '+k)
      width()
    }
    act('examMode:extra')
    for(const group of supplementGroups()){
      act('examPaper:'+group.id)
      need(document.querySelectorAll('.examitem').length===group.items.length,'supplement grouping')
      width()
    }
    act('examMode:papers')
    type($('examQuery'),sub==='P'?'速度':'溶液')
    act('searchPage:1');width()
    const key=one('.examitem').dataset.paper
    act(itemAct(pastItems[key]))
    need(key===readingOriginal.key,'jump to item')
    act('go:'+itemPath(pastItems[key].p))
    need(one('.papergrid .book.active').dataset.act.endsWith(pastItems[key].p.id),'back to paper')
  }
  window.archiveQA={need,one,act,width,type,visit,catalog}
}"""

def test(browser,url):
    errors=[]
    p=browser.new_page(viewport={'width':320,'height':800},reduced_motion='reduce')
    p.set_default_timeout(18000)
    p.on('pageerror',lambda e:errors.append(str(e)))
    if url==BASE:p.route(BASE+'**',local)
    p.goto(url,timeout=60000)
    load_all_diagrams(p)
    js=p.evaluate
    js(INSTALL)
    js("jump('item/P/P2026-北京-18')")
    entry='F向 = mv²/r　<保留> &\n先检查条件。'
    p.locator('#firstMove').fill(entry)
    p.reload()
    js(INSTALL)
    assert p.locator('#firstMove').input_value()==entry
    js("""()=>{
      const {tap,act,one,need}= {...window.archiveQA,tap:s=>document.querySelector(s).click()}
      tap('#openMethod')
      act('rate:exam:P2026-北京-18:1')
      need($('moveReview').textContent.includes('今天'),'due')
      tap('#noteMove');tap('#saveJot')
      need($('itemNoteSlot').innerText.includes('<保留>'),'escape')
      tap('#writeAgain');tap('#pastMove')
      need($('modal').innerText.includes('<保留>'),'prior')
      act('close')
      jump('errors/notes/P')
      need(savedNotices()[0].kind==='真题笔记','notebook')
      act('go:item/P/'+encodeURIComponent('P2026-北京-18'))
      need($('itemNoteSlot').innerText.includes('<保留>'),'deep link')
      need(validReading(db.examWork)&&validJournal(db,new Set()),'restore')
      need(!validReading({oops:{draft:'',prior:'',day:today()}}),'reject unknown')
      jump('exams/P/all')
      act('examMode:saved')
      need(one('.examitem').dataset.paper==='P2026-北京-18','saved')
    }""")
    for w in (320,375,410,580,760,860,1280):
        p.set_viewport_size({'width':w,'height':844})
        js('archiveQA.catalog("P");archiveQA.catalog("C")')
    print('PASS filters, joint papers, supplemental material, paging, first step, refresh and notebook',flush=True)
    p.set_viewport_size({'width':320,'height':850})
    keys=js('Object.keys(pastItems)')
    for i in range(0,len(keys),60):
        js('list=>archiveQA.visit(list)',keys[i:i+60])
    assert not errors,errors
    print('PASS',len(keys),'study pages, methods, hints, sources and retry at 320px',flush=True)
    p.close()

if __name__=='__main__':
    with sync_playwright() as pw:
        browser=pw.chromium.launch(executable_path=os.getenv('CHROMIUM','/usr/bin/chromium'),args=['--no-sandbox'])
        test(browser,sys.argv[1] if len(sys.argv)>1 else BASE)
        browser.close()
