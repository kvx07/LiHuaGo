"""Operate conditional lesson challenges, scene tabs, graphs, personal notes and recall."""
import os
import sys
from playwright.sync_api import sync_playwright
from exercise_all import BASE, local

HELPERS=r"""() => {
 const select=(s)=>document.querySelector(s)
 const all=s=>Array.from(document.querySelectorAll(s))
 const need=(state,what)=>{if(!state) throw Error(location.hash+' '+what+' at '+innerWidth+'px')}
 const click=s=>{const b=select(s);need(b&&!b.disabled&&b.getBoundingClientRect().width>0,s); b.click()}
 const validateSize=()=>{
   need(document.documentElement.scrollWidth<=innerWidth+1,'page width')
   const surface=select('#trial').getBoundingClientRect()
   for(const el of all('#trial button,#trial svg[role=img],.probe-slider input,.probe-values b')){
     const r=el.getBoundingClientRect()
     need(!r.width||r.left>=surface.left-1&&r.right<=surface.right+1,'clipped '+el.outerHTML.slice(0,120))
   }
 }
 // Ignore paths crossing labels. Flag cropped, truncated or overlapping text.
 function checkSVG(){
   const el=select('.probe-canvas svg')
   need(el?.getAttribute('aria-label')&&!/NaN|undefined|Infinity/.test(el.outerHTML),'invalid scene')
   need(el.hasAttribute('data-pxf'),'scene not pixel-styled')
   const frame=el.getBoundingClientRect()
   const words=Array.from(el.querySelectorAll('text')).map(n=>[n.textContent,n.getBoundingClientRect()])
   for(let i=0;i<words.length;i++){
     const [label,a]=words[i]
     need(a.left>=frame.left-.75&&a.right<=frame.right+.75&&a.top>=frame.top-.75&&a.bottom<=frame.bottom+.75,'cropped '+label)
     for(const [other,b] of words.slice(i+1)){
        const dx=Math.min(a.right,b.right)-Math.max(a.left,b.left)
        const dy=Math.min(a.bottom,b.bottom)-Math.max(a.top,b.top)
        need(!(dx>1.1&&dy>1.6&&dy/Math.min(a.height,b.height)>.24),'label overlap '+label+' '+other)
     }
   }
 }
 function drag(pos){
   const input=select('.probe-board input')
   input.value=pos
   input.dispatchEvent(new Event('input',{bubbles:true}))
 }
 // Use an isolated, full-sized canvas so clipping checks are independent of CSS scaling.
 function frames(ids){
   const root=document.createElement('div')
   root.className='probe-canvas'
   root.style.cssText='position:absolute;top:0;left:0;width:360px;visibility:hidden'
   document.body.prepend(root)
   let tested=0
   for(const id of ids){
      const m=changes[id]
      if(!m.points)continue
      const scene=probeScenes[id]
      need(scene,'no scene '+id)
      const phases=scene.duration?[0,.16,.5,.83,1]:[1]
      const found=new Set()
      for(const x of m.points)for(const phase of phases){
        try{
          const raw=scene.draw(x,phase)
          root.innerHTML=typeof pixelFigures!=='undefined'&&raw?pixelFigures.transform(raw):raw
          need(!/ (?:r|width|height|rx|ry)="-\d/.test(root.innerHTML),'negative dimension')
          checkSVG()
          tested++
        }catch(e){
          if(!found.has(e.message)){
            failures.push(id+' x='+x+' u='+phase+' '+e.message)
            found.add(e.message)
          }
        }
      }
   }
   root.remove()
   return tested
 }
 function verify(id,full){
   jump('lesson/'+id)
   const m=changes[id],body=select('#probeBody')
   need(body&&ss()===id[0],'skill')
   need(!select('.change-response'),'answer shown too early')
   click('.class-after > summary')
   if(!full)click('[data-act="readPart:trial"]')
   if(full){
     click('[data-act="flipStudy:'+id+'"]')
     need(!select('#preview').getBoundingClientRect().width&&!select('#readerBack').getBoundingClientRect().width,'recall title')
     need(!document.title.includes(bySkill[id].name),'title visible')
     click('#unmask')
     click('[data-act="readPart:trial"]')
     const wrong=(changeTask(m).key+1)%m.options.length
     click('[data-forecast="'+wrong+'"]')
     need(db.probes[id]?.weak===1&&select('.change-response.revise'),'wrong record')
     click('.probe-tools .retry')
     need(!select('.change-response'),'retry')
   }
   for(let i=0;i<(m.cases?.length||1);i++){
     if(i)click('.probe-tools .advance')
     const task=changeTask(m,i)
     need(islandMath.source(body.querySelector('.probe-prompt'))===task.prompt,'prompt')
     click('[data-forecast="'+task.key+'"]')
     need(islandMath.source(select('.change-response p'))===task.explanation,'feedback')
     need(all('[data-forecast]').every(b=>b.disabled),'option unlocked')
     if(m.cases)validateSize()
   }
   need(db.probes[id].weak===0,'did not clear')
   if(m.cases){
     click('.comparenotes summary')
     need(all('.comparenotes li').length===m.cases.length,'comparison count')
     validateSize()
     return
   }
   const scenes=probeScenes[id]
   if(scenes){
      const positions=full?[m.from,m.to,m.min,m.max,m.points[Math.round(m.count/2)]]:[m.to]
      for(const x of positions){
        drag(m.points.indexOf(x));checkSVG()
      }
      click('[data-chart="graph"]')
   }
   checkSVG()
   validateSize()
   click('[data-knob="from"]')
   need(select('.probe-values b').textContent===changeFmt(m.from,m.xu),'jump to original')
   click('[data-knob="to"]')
   need(select('.probe-values b').textContent===changeFmt(m.to,m.xu),'jump to changed')
   if(full){
     const input=select('.probe-board input')
     for(const pos of [0,Math.floor(m.count/2),m.count]){
       drag(pos)
       const x=m.points[pos]
       const values=all('.probe-values b').map(el=>el.textContent)
       need(values[0]===changeFmt(x,m.xu)&&values[1]===changeFmt(m.fn(x),m.yu),'changing values')
       checkSVG()
     }
     const target=select('.seek-row b').textContent
     const hit=m.points.findIndex(x=>changeFmt(m.fn(x),m.yu)===target)
     need(hit>=0,'impossible challenge '+target)
     drag(hit)
     need(select('.seek-row.found'),'target ignored')
     click('[data-knob="target"]')
     need(!select('.seek-row.found'),'same target')
     click('.probe-tools .retry')
     need(!select('.probe-canvas'),'reset')
   }
 }
 const failures=[]
 return window.checkProbe={batch:(ids,wide)=>{for(const id of ids){try{verify(id,!wide)}catch(e){failures.push(e.message)}}return failures},checkSVG,frames,failures},true
}"""


def run(browser,url):
    pg=browser.new_page(viewport={'width':320,'height':800},reduced_motion='reduce')
    errors=[]
    pg.on('pageerror',lambda e:errors.append(str(e)))
    pg.on('response',lambda r:errors.append(str(r.status)+' '+r.url) if r.status>=400 else None)
    if url==BASE:
        pg.route(BASE+'**',local)
    pg.goto(url,timeout=75000)
    js=pg.evaluate
    assert not errors,errors
    js(HELPERS)
    ids=js('Object.keys(changes)')
    assert len(ids)==161
    issues=[]
    for width in [320,992]:
        pg.set_viewport_size({'width':width,'height':900})
        for j in range(0,len(ids),14):
            issues=js('ids=>checkProbe.batch(ids,innerWidth>320)',ids[j:j+14])
        print(width,'px',len(ids),'probes,',len(issues),'issues',flush=True)
    tested=sum(js('ids=>checkProbe.frames(ids)',ids[j:j+8]) for j in range(0,len(ids),8))
    issues=js('checkProbe.failures')
    print(tested,'scene frames validated,',len(issues),'issues',flush=True)
    assert not issues,issues[:35]
    assert js('Object.keys(db.probes).length===161&&Object.keys(db.answers).length===0')
    assert js('validJournal(db,new Set(Object.keys(questions)))')
    js("jump('lesson/P14-2')")
    pg.click('[data-act="jot:P14-2"]')
    note='先确定系统，选正方向。\n若外力冲量远小于内冲量 < 记录在这里 >'
    pg.fill('#jotField',note)
    pg.click('#saveJot')
    pg.reload()
    assert pg.text_content('.note-strip span')==note
    pg.click('.note-strip')
    pg.fill('#jotField','')
    pg.click('#saveJot')
    assert js("db.journal['P14-2']?.text") == note
    pg.click('#saveJot')
    assert not js("db.journal['P14-2']")
    pg.click('.attempt-steps summary')
    pg.fill('#working','v₁ + v₂')
    pg.click('[data-act="keepExample:P14-2"]')
    pg.click('#saveJot')
    assert js("db.journal['P14-2'].text==='v₁ + v₂'")
    pg.click('[data-act="inspect"]')
    assert pg.locator('#paperSheet svg').count()==2
    pg.keyboard.press('Escape')
    assert not errors,errors[:8]
    print('PASS prediction choices, contrast cases, graph labels, control limits, reverse readings, notes, conceal and restore.')
    pg.close()


if __name__=='__main__':
    with sync_playwright() as pw:
        browser=pw.chromium.launch(executable_path=os.getenv('CHROMIUM','/usr/bin/chromium'))
        try:
            run(browser,sys.argv[1] if len(sys.argv)>1 else BASE)
        finally:
            browser.close()
