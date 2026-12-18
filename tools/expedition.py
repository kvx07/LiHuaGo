"""Play the lighthouse game with, and without, remediation. Check every challenge and trip scope."""
import json
import os
import sys
from playwright.sync_api import sync_playwright
from exercise_all import BASE, local

TOOLS=r"""() => {
  const need=(b,name)=>{if(!b)throw Error('at '+location.hash+' '+name+' '+innerWidth+'px')}
  const one=sel=>document.querySelector(sel)
  const click=sel=>{
    const el=one(sel)
    need(el?.getBoundingClientRect().width&&!el.disabled,sel)
    el.click()
  }
  const act=key=>click('[data-act="'+key+'"]')
  function width(){
    need(document.documentElement.scrollWidth<=innerWidth+1,'horizontal overflow')
    for(const el of document.querySelectorAll('#walkTask button,.walk-head button,.trip-pips button,#modal[open] button')){
      const rect=el.getBoundingClientRect()
      need(rect.left>=-1&&rect.right<=innerWidth+1,el.innerText+' cropped')
    }
  }
  function pick(incorrect){
    const t=db.treks[ss()],item=t.items[t.pos],task=tripQuestion(item)
    const n=task.options.length
    need(islandMath.source($('taskStem'))===task.prompt,'title '+item.id)
    width()
    click('#walkTask [data-forecast="'+(task.key+Number(incorrect))%n+'"]')
    need(islandMath.source($('trailAnswer')).includes(task.explanation),'feedback '+item.id)
    need(validTreks(db.treks),'backup '+item.id+JSON.stringify(item))
    width()
  }
  function allScopes(){
    let total=0
    for(const sub of ['P','C']){
      const scopes=['first','main','comp',...mainChapters(sub).map(ch=>ch.code),...books[sub].map((_,i)=>'book'+i)]
      for(const scope of scopes){
        const expected=trekScope(sub,scope)
        const t=pickTrip(sub,scope)
        need(validTreks({[sub]:t})&&t.items.length===Math.min(5,expected.skills.length),'size '+scope)
        need(t.items.every(it=>expected.skills.includes(bySkill[it.id])),'wrong scope '+scope)
        need(new Set(t.items.map(it=>it.id)).size===t.items.length,'duplicate')
        total++
      }
    }
    return total
  }
  function finish(){
    const t=db.treks[ss()],items=t.items
    while(t.pos<items.length){
      const it=items[t.pos]
      if(!$('walkAdvance'))pick(false)
      click('#walkAdvance')
    }
    need(trekCount(t)===items.length&&validTreks(db.treks),'finish')
    need(one('.walk-recap')&&one('.walk-status b').textContent===items.length+' / '+items.length,'result')
    width()
  }
  function sweep(ids){
    for(const id of ids){
      const m=changes[id],scope='book'+bySkill[id].ch.i
      db.subject=id[0]
      const t=pickTrip(ss(),scope)
      if(!t.items.find(it=>it.id===id)){
        t.items[0]={id,i:0,order:m.options.map((_,i)=>i),repair:false,mistakes:0}
      }
      t.items.sort((a,b)=>(b.id===id)-(a.id===id))
      db.treks[ss()]=t
      jump('expedition/'+ss())
      pick(true)
      need(trekCount(t)===0,'wrong counted')
      click('#walkAdvance')
      need(t.items[0].repair,'no correction')
      pick(true)
      need(trekCount(t)===0&&db.probes[id].weak&32,'incorrect grounding')
      click('#walkAdvance')
      pick(false)
      need(trekCount(t)===1&&db.probes[id].weak&&!(db.probes[id].weak&32),'did not repair')
      act('trekReview:0')
      need(one('.walk-record')&&islandMath.source(one('#modal')).includes(grounds[id].explanation),'result review')
      if(m.fn)need(one('#walkCurve svg[role=img]'),'curve '+id)
      width()
      act('close')
      handlers.ground(id)
      click('#extraGround [data-forecast="0"]')
      need(one('#extraGround .change-response:not(.revise)'),'lesson check '+id)
      width()
      act('close')
    }
  }
  window.trekQA={act,pick,allScopes,finish,sweep,width}
}"""

def run(browser,url):
    pg=browser.new_page(viewport={'width':390,'height':820},reduced_motion='reduce')
    errors=[]
    pg.on('pageerror',lambda e:errors.append(str(e)))
    pg.on('response',lambda r:errors.append(str(r.status)+' '+r.url) if r.status>=400 else None)
    if url==BASE:
        pg.route(BASE+'**',local)
    pg.goto(url,timeout=90000)
    pg.set_default_timeout(6000)
    js=pg.evaluate
    def act(key):
        pg.locator('[data-act="'+key+'"]:visible').first.click()
    act('go:expedition/P')
    js(TOOLS)
    print('Checked',js('trekQA.allScopes()'),'ranges and book filters.',flush=True)
    assert js('db.treks.P.items.length===5')
    js('trekQA.pick(true)')
    pg.keyboard.press('Enter')
    assert js('db.treks.P.items[0].repair')
    js('trekQA.pick(true)')
    before=js('db.treks.P')
    pg.reload()
    assert js('db.treks.P')==before
    pg.click('#walkAdvance')
    pg.keyboard.press(js("String(1+db.treks.P.items[0].order.indexOf(0))"))
    assert js('trekCount(db.treks.P)===1')
    act('sub:C')
    act('trekSettings')
    pg.select_option('#trekPool','book5')
    act('newTrip')
    assert js('db.treks.C.items.length===3&&db.treks.C.scope==="book5"')
    js(TOOLS)
    js('trekQA.finish()')
    assert js('db.treks.C.times===1&&db.treks.P.pos===0')
    act('sub:P')
    assert js('trekCount(db.treks.P)===1')
    act('settings')
    with pg.expect_download() as d:
        act('backup')
    contents=json.loads(d.value.path().read_text())
    act('close')
    js('trekQA.finish()')
    assert js('db.treks.P.times===1')
    act('newTrip')
    assert js('db.treks.P.pos===0&&db.treks.P.times===1')
    act('settings')
    with pg.expect_file_chooser() as chooser:
        act('restore')
    chooser.value.set_files(d.value.path())
    with pg.expect_navigation():
        act('applyBackup')
    assert js('db.treks')==contents['data']['treks']
    js(TOOLS)
    js('trekQA.finish()')
    assert js("db.treks.P.times===1&&document.querySelectorAll('.walk-row .repaired').length===1")
    assert js("""()=>{
      const copy=JSON.parse(JSON.stringify(db.treks))
      copy.C.items[0].order=[1,1,1]
      return !validTreks(copy)&&!validTreks(null)&&!validTreks({P:{items:[]}})&&validTreks(undefined)
    }""")
    print('PASS saved progress, keyboard, replay, trip range, subject change, export, restore and score.',flush=True)
    for width in [320,360,390,520,640,760,761,864,1024,1280]:
        pg.set_viewport_size({'width':width,'height':865})
        js('trekQA.width()')
        js("trekQA.act('trekSettings');trekQA.width();trekQA.act('close')")
    ids=js('Object.keys(grounds)')
    assert len(ids)==161
    pg.set_viewport_size({'width':320,'height':700})
    for start in range(0,len(ids),15):
        js('list=>trekQA.sweep(list)',ids[start:start+15])
    assert js('Object.keys(db.answers).length===0&&Object.keys(db.probes).length===161&&db.history.length===0')
    print('PASS',len(ids),'trips with incorrect, retried and corrected answers at 320px.',flush=True)
    # The clock can be paused and played even under reduced-motion preferences.
    js("jump('expedition/C')")
    view="document.getElementById('walkView').toDataURL()"
    still=js(view)
    act('motion')
    pg.wait_for_function('data=>'+view+'!==data',arg=still)
    act('motion')
    frozen=js(view)
    pg.wait_for_timeout(340)
    assert js(view)==frozen
    assert not errors,errors[:10]
    pg.close()
    print('PASS scenery and motion preferences.')

if __name__=='__main__':
    with sync_playwright() as pw:
        browser=pw.chromium.launch(executable_path=os.getenv('CHROMIUM','/usr/bin/chromium'))
        try:
            run(browser,sys.argv[1] if len(sys.argv)>1 else BASE)
        finally:
            browser.close()
