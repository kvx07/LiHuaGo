"""Check all illustrated cards, sorting, answer locks, recall intervals, ink and recovery."""
import json
import os
import sys
from datetime import datetime, timedelta, timezone
from playwright.sync_api import sync_playwright
from exercise_all import BASE, local
from pairs import INSTALL


SWEEP = r"""keys=>{
  const {need,one,act,fig,width}=pairQA
  for(const id of keys) {
    const l=handbook[id]
    jump(guideUrl(l.sub,id))
    const svg=one('#guideAssess .island-fig svg')
    need(ss()===l.sub && islandMath.source(one('h1'))===l.name,'reader')
    need(islandMath.source($('guideAssess')).includes(l.task.prompt),'prompt')
    fig(svg)
    const b=svg.getBBox(),s=svg.viewBox.baseVal
    need(b.x>=-.5&&b.x+b.width<=s.width+.5&&b.y>=-.5&&b.y+b.height<=s.height+.5,'out of frame')
    width()
    need(!one('.change-response')&&!leafLog(l).tries&&leafLog(l).read,'reading cannot answer')
    one('[data-forecast="1"]').click()
    width()
    need(leafFailed(l)&&leafDue(l)&&leafLog(l).tries===1,'failure')
    if(guideSolutions[id])need(one('.explain-view[aria-pressed=true]')?.textContent==='图解','answer diagram')
    need(document.querySelectorAll('#guideAssess [data-forecast]:disabled').length===3,'locks')
    need(islandMath.source(one('.change-response')).includes(l.task.explanation)&&one('[data-forecast="0"]').classList.contains('valid'),'answer')
    one('[data-forecast="0"]').click()
    need(leafLog(l).tries===1,'double answer')
  }
  need(validHandbook(db),'backup')
}"""

BLIND = r"""keys=>{
  const {need,one,act,fig,width}=pairQA
  jump('handbook/'+keys[0][0])
  openRecital(keys.map(id=>handbook[id]),'手册自测',12,false)
  for(const id of keys){
    const l=handbook[id], r=db.recitals[l.sub]
    need(r.keys[r.index]===id,'question index')
    need(!one('.explain-view'),'early answer view')
    need(islandMath.source(one('#recitalPrompt'))===l.task.prompt&&!one('.change-response')&&!one('.knowledge-body'),'blind')
    need([...document.querySelectorAll('[data-forecast]')].map(b=>b.dataset.forecast).join()===r.order[r.index].join(),'option order')
    width()
    fig(one('#guideAssess .island-fig svg'))
    one('[data-forecast="0"]').click()
    one('.after-reason').open=true
    need(islandMath.source(one('.knowledge-body')).includes(l.statement),'unlocked')
    if(guideSolutions[id])need(one('.explain-view[aria-pressed=true]')?.textContent==='图解','blind answer view')
    const log=leafLog(l)
    need(!leafFailed(l)&&log.blind&&log.tries===3&&log.miss===1&&log.due===today()+1&&!log.streak,'same-day retry')
    width()
    act('reciteNext')
  }
  const results=db.guideRecaps[ss()]
  need(results.keys.join()===keys.join()&&!db.recitals[ss()]&&validHandbook(db),'recap')
  need(document.querySelectorAll('.recap-leaf').length===keys.length,'result rows')
  width()
}"""

SIZES = r"""()=>{
  const {need,one,width,act}=pairQA
  for(const p of ['P','C']){
    for(const path of ['','/find/b=current','/find/f=flag','/find/q=%3Cbutton%3E']){
      jump('handbook/'+p+path)
      width()
    }
    jump('handbook/'+p)
    act('guideContents')
    const total=document.querySelectorAll('.guide-chapter button').length
    need(total===guidePool().length+guideModulesFor(ss()).size,'index coverage')
    for(const el of document.querySelectorAll('.guide-contents details'))el.open=true
    need($('modal').scrollWidth<=$('modal').clientWidth+2,'wide modal')
    closePop()
    act('guideTurn:1')
    need(guideBrowse.page===1&&location.hash.endsWith('p=1'),'paging')
    act('guideChoose')
    need(+$('reciteCount').value===8,'quantity')
    $('reciteCount').value=12
    $('reciteStart').click()
    need(db.recitals[p].keys.every(k=>guidePracticeSet().includes(handbook[k])),'default scope')
    width()
    act('guideSkip')
    width()
    delete db.recitals[p]
    db.guideLog={}
    save()
  }
}"""

RECOVER = r"""s=>{
  const {need,one,act}=pairQA
  jump('errors/checks/'+s)
  const n=guidePool().length
  need(pendingLeaves().length===n&&weekQueue()[0].leaves.length===n,'pending')
  for(let i=0;i<n;i++){
    const r=one('#checkAgain')
    need(r.querySelector('.guide-sketch .island-fig svg')&&!r.querySelector('.explain-view'),'figure in notebook')
    r.querySelector('[data-forecast="0"]').click()
    need(r.querySelector('.change-response:not(.revise)'),'correct')
    r.querySelector('.forecast-reveal button').click()
  }
  need(!pendingLeaves().length&&weekQueue()[1].leaves.length===n,'retest')
  need(guidePool().every(l=>leafLog(l).tries===2&&leafLog(l).miss===1),'counts')
}"""


def run(browser, url):
    pg = browser.new_page(viewport={'width':375,'height':812},reduced_motion='reduce')
    pg.set_default_timeout(8000)
    errors=[]
    pg.on('pageerror',lambda e:errors.append(e))
    pg.on('response',lambda r:errors.append((r.url,r.status)) if r.status>=400 else None)
    if url==BASE:
        pg.route(BASE+'**',local)
    pg.goto(url,timeout=80000)
    js=pg.evaluate
    def act(k):
        target=pg.locator('#modal[open]') if pg.locator('#modal[open]').count() else pg
        target.locator('[data-act="'+k+'"]:visible').first.click()
    def restore(data):
        act('settings')
        with pg.expect_file_chooser() as box:
            act('restore')
        box.value.set_files({'name':'records.json','mimeType':'application/json','buffer':json.dumps(data).encode()})
        with pg.expect_navigation():
            act('applyBackup')
    def clear():
        js("db=initial();save();jump('home')")
    start=datetime(2026,12,30,4,tzinfo=timezone.utc)
    pg.clock.set_fixed_time(start)
    js("jump('lesson/P14-2')")
    pg.locator('.class-after > summary').click()
    pg.locator('.guide-at-lesson summary').click()
    act('guideLesson:P14-2')
    assert js("db.recitals.P.keys.length===4")
    key=js('db.recitals.P.keys[0]')
    act('reciteScratch')
    box=pg.locator('#paperSheet').bounding_box()
    x,y=box['x']+20,box['y']+30
    pg.mouse.move(x,y)
    pg.mouse.down()
    pg.mouse.move(x+85,y+55,steps=10)
    pg.mouse.up()
    act('close')
    assert js("db.recitals.P.scratch[db.recitals.P.keys[0]].grid.length===1")
    pg.keyboard.press('a')
    order=js("db.recitals.P")
    assert order['picks']==[order['order'][0][0]]
    pg.reload()
    assert js("db.recitals.P")==order
    pg.keyboard.press('Tab')
    act('reciteNext')
    act('guideSkip')
    act('jot:'+order['keys'][1])
    pg.fill('#jotField','先画出力的方向 <分解>')
    pg.click('#saveJot')
    act('leafSave:'+order['keys'][1])
    act('go:handbook/P')
    act('guideQuick')
    assert pg.locator('#confirmRecital').is_visible()
    act('go:recite/P')
    act('settings')
    with pg.expect_download() as task:
        act('backup')
    backup=json.loads(task.value.path().read_text())
    act('close')
    act('reciteNext')
    restore(backup)
    assert js('db.recitals')==backup['data']['recitals']
    assert js("db.guideLog")==backup['data']['guideLog']
    assert js("db.journal")==backup['data']['journal']
    assert js("""()=>{
      const rec=db.recitals.P
      const bad=[
        {index:8},{keys:['PB111a','PB111a']},{order:[[1,1,1]]},{picks:[3,0]},
        {keys:rec.keys.map(()=> 'CB11a')},{scratch:{wrong:{figure:[],grid:[]}}},
        {scratch:{[rec.keys[0]]:{grid:[[1,[1001,0]]],figure:[]}}}
      ]
      return bad.every(b=>!validHandbook({recitals:{P:{...rec,...b}}}))&&
        !validHandbook({guideLog:{PB111a:{...db.guideLog[rec.keys[0]],streak:8}}})&&
        !validHandbook({guideRecaps:db.recitals})&&validHandbook({})
    }""")
    for _ in [2,3]:
        act('reciteNext')
        pg.keyboard.press('b')
    act('reciteNext')
    last=js('db.guideRecaps.P')
    assert 'scratch' not in last and last['picks'][1]==-1
    pg.reload()
    assert pg.locator('.recap-leaf').count()==4
    pg.click('#recitePaper')
    assert pg.locator('.leaf-print').count()==4 and pg.locator('.leaf-key').count()==0
    pg.click('#guidePaperToggle')
    assert pg.locator('.leaf-key').count()==4
    act('close')
    pg.click('#recallMisses')
    assert sorted(js('db.recitals.P.keys'))==sorted(k for i,k in enumerate(last['keys']) if last['picks'][i])
    assert js('validHandbook(db)')
    legacy=backup
    for field in ['guideLog','guideRecaps','recitals','journal']:
        legacy['data'].pop(field)
    restore(legacy)
    assert js("!db.recitals.P&&!db.guideRecaps.P&&!Object.keys(db.guideLog).length")
    js("jump('handbook/C')")
    pg.fill('#guideInput','Fe3+ 检验')
    assert 'CB27a' in js("guideBrowse.list.map(l=>l.id)")
    pg.reload()
    assert pg.input_value('#guideInput')=='Fe3+ 检验'
    js("jump('handbook/P/find/q=PB113b')")
    act('leafSave:PB113b')
    act('guideFacet:flag')
    pg.locator('.guide-row a').click()
    assert js("args[1]==='PB113b'")
    js("jump('handbook/P/find/x=PB1.1.3')")
    assert js("guideBrowse.list.length===5")
    act('guidePageTest')
    assert js("db.recitals.P.keys.length===5")
    js("jump('handbook/P')")
    act('guideQuick')
    pg.click('#confirmRecital')
    assert js("db.recitals.P.keys.length===8")
    print('PASS searchable index, complete and legacy restores, ink, keyboard, skip, bookmarks, recap, printing',flush=True)

    clear()
    for day,dt,streak in [(0,1,1),(0,1,1),(1,3,2),(2,2,2),(4,7,3),(11,14,4),(25,30,5),(55,30,5)]:
        pg.clock.set_fixed_time(start+timedelta(days=day))
        js("""()=>{openRecital([handbook.PB113b],'一次独立回忆')}""")
        pg.locator('[data-forecast="0"]').click()
        assert js("db.guideLog.PB113b.streak")==streak
        assert js("i=>weekQueue()[i].leaves[0]?.id==='PB113b'",dt)
        pg.keyboard.press('Enter')
        assert js("location.hash.endsWith('recite/P/last')")
    pg.clock.set_fixed_time(start+timedelta(days=85))
    js("jump('review')")
    act('dayQueue:0')
    pg.locator('#modal [data-act=guideDue]').click()
    act('guideSkip')
    assert js("db.guideLog.PB113b.streak===0&&weekQueue()[0].leaves.length===1")
    act('reciteNext')
    js("jump('handbook/P/PB113b')")
    pg.locator('[data-forecast="0"]').click()
    assert js("db.guideLog.PB113b.streak===0&&weekQueue()[1].leaves.length===1")
    clear()
    js(INSTALL)
    for w in [1280,1140,1024,1001,940,801,800,680,571,570,440,385,360,320]:
        pg.set_viewport_size({'width':w,'height':780})
        js(SIZES)
    clear()
    print('PASS 14 layouts and independent, assisted, missed and early recalls through day 85',flush=True)
    pg.set_viewport_size({'width':1120,'height':800})
    js("""()=>{
      const test=document.createElement('style')
      test.textContent='.guide-sketch .island-fig{width:700px;max-width:none}'
      document.head.append(test)
      // Glyph metrics can change at zoom. Include the explanation-only layer,
      // which never appears on an unsubmitted reading or worksheet.
      for(let i=0;i<guideLeaves.length;i+=32){
        const stack=guideLeaves.slice(i,i+32).flatMap(l=>{
          const views=[[l.id,guideIllustration(l)]]
          if(guideSolutions[l.id])views.push([l.id+' answer',pixelFigures.transform(guideSolutions[l.id]())])
          return views
        })
        $('app').innerHTML=stack.map(([id,html])=>'<div class="guide-sketch">'+html+'</div>').join('')
        const frames=document.querySelectorAll('.guide-sketch .island-fig svg[role=img]')
        if(frames.length!==stack.length)throw Error('Missing figure near '+stack[0][0])
        frames.forEach((svg,j)=>{
          try{pairQA.fig(svg)}catch(err){throw Error(stack[j][0]+' '+err.message)}
        })
      }
      test.remove()
    }""")
    for sub in ['P','C']:
        keys=js("s=>guidePool(s).map(l=>l.id)",sub)
        pg.set_viewport_size({'width':320,'height':765})
        for i in range(0,len(keys),18):
            js(SWEEP,keys[i:i+18])
        js(RECOVER,sub)
        for i in range(0,len(keys),12):
            pg.set_viewport_size({'width':[320,801,1280][i//12%3],'height':765})
            js(BLIND,keys[i:i+12])
        assert js("validHandbook(db)&&!Object.keys(db.answers).length&&!Object.keys(db.seen).length")
        print('PASS',len(keys),sub,'guides and figures, notebook retries, blind checks and calendar',flush=True)
    assert not errors,errors[:4]
    pg.close()


if __name__=='__main__':
    with sync_playwright() as pw:
        browser=pw.chromium.launch(executable_path=os.getenv('CHROMIUM','/usr/bin/chromium'))
        try:
            run(browser,sys.argv[1] if len(sys.argv)>1 else BASE)
        finally:
            browser.close()
