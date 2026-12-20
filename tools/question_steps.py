"""Packaged-site invariants for scoped guidance, retry accounting and paper handoff.

Unlike mobile_journeys.py, these checks exercise every data entry against the
actual renderer. They verify bindings, markup and behavior, not answer keys.
"""
import os
from tempfile import TemporaryDirectory
from playwright.sync_api import sync_playwright
from offline import serve


CHECKS = r"""({start,limit,checksOnly})=>{
  const need=(value,reason)=>{ if(!value) throw Error(reason) }
  const entries=checksOnly ? Object.keys(questionChecks) : Object.keys(workedScenes)
  const probes=Object.values(firstSoundings).flatMap(o=>Object.values(o).flatMap(k=>k.split(' ')))
  need(probes.every(k=>questionChecks[k]),'missing first diagnostic check')
  need(Object.keys(lessonContrasts).every(k=>questions[k]&&workedScenes[k]),'orphan lesson note')
  for(const id of ['P03-2','P04-3','P05-2','P18-1','P18-2','P18-3','C06-1','C06-2','C06-3','C10-2','C18-5']){
    const s=bySkill[id]
    need([...s.qs,s.transfer].every(q=>questionChecks[q.key]),id+' missing intermediate question')
  }
  const before=JSON.stringify(db)
  const m=$('modal')
  const tap=k=>m.querySelector('[data-step-action="'+k+'"]').click()
  const layout=(key,part)=>{
    const root=$('stepBody')
    const here=key+' step '+part+' width '+innerWidth
    need(m.open && m.clientWidth>=200 && m.scrollWidth<=m.clientWidth+1,here+' dialog overflow')
    for(const e of root.querySelectorAll('.step-actions button,.step-picks button,.step-stem summary,.step-picture')){
      const b=e.getBoundingClientRect()
      need(b.width>0&&b.left>=0&&b.right<=innerWidth+1,here+' clipped button '+e.innerText)
      if(!e.classList.contains('step-picture')) need(e.scrollWidth<=e.clientWidth+1,here+' button content')
    }
    need(!root.querySelector('.katex-error') && !/\b(undefined|NaN|null)\b/.test(root.innerText),here+' broken text')
    const svg=root.querySelector('.step-picture svg')
    need(svg?.getBoundingClientRect().height>0 && svg.getBoundingClientRect().width>160,here+' absent diagram')
    need(root.querySelectorAll('.step-picture svg').length>=1,here+' no plate')
  }
  let count=0,frames=0,picks=0
  for(const key of entries.slice(start,start+limit)){
    const q=questions[key], scene=workedScenes[key]
    need(q?.key===key && scene?.key===key, key+' wrong binding')
    const source = {kind:'quest',id:q.s.id,stage:6,spot:q.level}
    need(readingExercise(q.s,source)===q && !readingExercise(q.s,{...source,stage:7}), key+' wrong lesson origin')
    const lead=document.createElement('div')
    lead.innerHTML=exerciseLead(q.s,source)
    need(lead.querySelector('[data-act="readExercise"]')&&lead.innerText.includes(partName(q)),key+' missing question link')
    const item=questionChecks[key]
    if(item) need(item.length===4 && item.every(v=>v.trim()) && item[1]!==item[2],key+' choices')
    let resumed=0
    const open=()=>questionSteps(q,'合上图解重做',()=>resumed++)
    open()
    layout(key,0)
    need(islandMath.source(m.querySelector('.step-stem p'))===q.text,key+' wrong stem')
    need(!m.querySelector('.step-reason') && !m.querySelector('.worked-caption'),key+' early explanation')
    frames++
    if(item){
      tap('pick2')
      layout(key,'wrong')
      need(m.querySelector('.step-picks .wrong') && m.querySelector('.step-picks .right'),key+' no correction')
      need(islandMath.source(m.querySelector('.step-reason p'))===item[3],key+' wrong explanation')
      need(!m.querySelector('.step-picks button:enabled'),key+' duplicate mark')
      tap('resume')
      need(resumed===1&&!m.open,key+' resume')
      open()
      tap('pick1')
      layout(key,'right')
      need(!m.querySelector('.step-picks .wrong') && m.querySelector('.step-reason b').innerText==='这一步对了',key+' correct')
      picks+=2
    }else{
      need(islandMath.source(m.querySelector('.step-hint'))===learningHints(q)[0],key+' wrong hint')
    }
    if(!checksOnly) {
      for(let i=1;i<scene.steps.length;i++){
        tap('more')
        layout(key,i)
        const here=key+' '+i
        need(islandMath.source(m.querySelector('.step-heading b'))===scene.steps[i][0],here+' title')
        need(islandMath.source(m.querySelector('.step-hint'))===scene.steps[i][1],here+' caption')
        need(!!m.querySelector('[data-step-action="more"]')===(i+1<scene.steps.length),here+' step count')
        frames++
      }
      tap('back')
      layout(key,'back')
    }
    tap('resume')
    need(!m.open && resumed===(item?2:1),key+' exit')
    count++
  }
  need(before===JSON.stringify(db),'viewing a diagram modified student evidence')
  return [count,frames,picks,new Set(probes).size]
}"""

PAPERS=r"""()=>{
  let keys=0, switched=0, drafts=0
  const need=(value,label)=>{if(!value)throw Error(label)}
  for(const id of Object.keys(islandMissions)){
    const s=bySkill[id]
    db.subject=s.sub
    for(const key of Object.keys(tripPapers(s))){
      const v=db.voyages[id]={stage:7,spot:1,spots:{7:1},tasks:{},
        paper:{key,started:true,drill:true,variant:true},passedPaper:key}
      for(const i of [0,1])v.tasks[tripQuestionKey(7,i,key)]={solo:true,tries:1,passed:true,result:'correct'}
      const block=missionSet(s,7)
      keys++
      if(Object.keys(tripPapers(s)).length>1) {
        need(block.key!==key,id+' did not offer new material')
        need(tripResume(s,7,block,NaN)===0,key+' stale variant cursor')
        const draft=tripQuestionKey(7,1,block.key)
        v.tasks[draft]={help:true,hints:1}
        const resumed=missionSet(s,7)
        need(resumed.key===block.key && tripResume(s,7,resumed,NaN)===1,key+' lost draft')
        const href='go:'+tripRoute(s,7,1,block.key)
        need(missionOrigin(s,missionSet(s,7,key)).includes(href),key+' manual switch dropped draft')
        v.tasks[draft]={}
        v.tasks[tripQuestionKey(7,0,block.key)]={tries:1,solo:true,result:'correct'}
        need(paperPart(s,block.key)===1,key+' manual switch ignored passed question')
        drafts++
        switched++
      }
      const pinned=missionSet(s,7,key)
      need(pinned.key===key && tripResume(s,7,pinned,1)===1,key+' explicit return')
      const late=v.tasks[tripQuestionKey(7,0,key)]
      late.weak=true
      late.result='wrong'
      need(!paperDone(s,key) && missionSet(s,7).key===key,key+' historical pass suppressed current error')
      need(tripResume(s,7,pinned,NaN)===0,key+' retry wrong question')
      delete db.voyages[id]
    }
  }
  return [keys,switched,drafts]
}"""

def run(browser, url):
    pg = browser.new_page(viewport={'width': 320, 'height': 610}, reduced_motion='reduce')
    errors = []
    pg.on('pageerror', lambda exc: errors.append(str(exc)))
    pg.goto(url, timeout=60000)
    pg.wait_for_selector('#app h1')
    pg.evaluate('document.fonts.ready')
    keys, checks = pg.evaluate('[Object.keys(workedScenes).length,Object.keys(questionChecks).length]')
    for width, h in [(320,610), (390,760), (1280,820)]:
        pg.set_viewport_size({'width':width, 'height':h})
        short = width != 320
        n = checks if short else keys
        counts = [0,0,0]
        for i in range(0,n,20):
            res = pg.evaluate(CHECKS, dict(start=i, limit=20, checksOnly=short))
            counts = [a+b for a,b in zip(counts, res)]
            assert not errors, errors[:4]
        assert counts[0] == n and counts[2] == 2*checks
        print(f'PASS {width} px: {n} problems, {counts[1]} frames, {counts[2]} decisions, '
              f'{res[3]} distinct first diagnostic questions',flush=True)
    keys, switches, drafts = pg.evaluate(PAPERS)
    assert keys >= 390 and switches == drafts and switches > 0
    assert not errors, errors[:4]
    assert pg.evaluate('islandMath.errors.length') == 0
    print(f'PASS {keys} pinned sources, {switches} new sources at part 1, {drafts} resumed at part 2', flush=True)
    pg.close()


if __name__=='__main__':
    with TemporaryDirectory() as folder, sync_playwright() as pw:
        server, base, _ = serve(folder)
        try:
            browser=pw.chromium.launch(executable_path=os.getenv('CHROMIUM','/usr/bin/chromium'))
            run(browser, base)
            browser.close()
        finally:
            server.shutdown()
            server.server_close()
