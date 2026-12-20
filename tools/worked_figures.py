"""A worked diagram belongs to locked attempts only. Test each layer in the actual quiz UI."""
import os,sys
from playwright.sync_api import sync_playwright
from exercise_all import BASE, local
from pairs import INSTALL

TRIAL=r"""({ids,width})=>{
 const {need,one,act,fig}=pairQA
 const sub=ids[0][0]
 jump('lesson/'+questions[ids[0]].s.id)
 delete db.runs[sub]
 start(ids.map(k=>questions[k]),'daily','题图测试')
 let n=0
 for (const key of ids){
    const q=currentQ(),run=currentRun()
    need(q.key===key,'current question')
    const scene=workedScenes[key]
    const prompt=()=>one('.prompt-side .artboard svg[role=img]')
    const src=prompt().outerHTML
    need(src&&!one('.worked-figure')&&!one('[data-act=showWork]'),'premature solution '+key)
    const aside=document.createElement('div')
    aside.innerHTML=promptView({...run,deferred:{},results:{[key]:{ok:true}}},q)
    need(!aside.querySelector('.worked-figure')&&aside.querySelector('svg[role=img]').outerHTML===src,'timed solution '+key)
    act('skip')
    need(run.results[key]?.skip,'scoring')
    const host=one('.prompt-side .worked-figure')
    need(host?.dataset.figureKey===key,'binding '+key)
    act('showWork')
    const btns=host.querySelectorAll(':scope > .field-switch button')
    need(btns.length===scene.steps.length&&document.activeElement===btns[1],'focus '+key)
    const layers=new Set()
    for(let i=0;i<btns.length;i++){
      const btn=btns[i]
      btn.scrollIntoView({block:'center',behavior:'instant'})
      const b=btn.getBoundingClientRect()
      need(btn.contains(document.elementFromPoint(b.x+b.width/2,b.y+b.height/2)),'covered control '+key)
      btn.click()
      islandMath.typeset(host)
      const svg=prompt()
      const note=host.querySelector('.worked-caption')
      need(islandMath.source(note)===scene.steps[i][1]&&!islandMath.errors.length,'caption '+key+' '+i)
      need(!i?svg.outerHTML===src:svg.outerHTML!==src,'wrong view '+key)
      need(btn.getAttribute('aria-pressed')==='true','button state')
      fig(svg)
      layers.add(svg.innerHTML.replace(/<title>.*?<\/title>/g,''))
      // The zoom icon overhangs the frame. Require the complete touch target on screen.
      const zoom=host.querySelector('.enlarge').getBoundingClientRect()
      const box=host.getBoundingClientRect()
      need(zoom.right<=innerWidth&&zoom.left>=0&&document.documentElement.scrollWidth<=innerWidth+1,'zoom '+key)
      need(host.scrollWidth<=Math.ceil(Math.max(box.right,zoom.right)-box.left)+1,'overflow '+key)
      need(!note.clientWidth||note.scrollWidth<=note.clientWidth+3,'note width '+key)
      n++
    }
    need(layers.size===btns.length,'duplicate drawing '+key)
    if(key!==ids.at(-1))act('next')
 }
 pauseTime()
 delete db.runs[sub]
 return n
}"""

def run(browser,url):
    pg=browser.new_page(viewport={'width':320,'height':820}, reduced_motion='reduce')
    errors=[]
    pg.on('pageerror',lambda e:errors.append(str(e)))
    if url==BASE:
        pg.route(BASE+'**',local)
    pg.goto(url,timeout=60000)
    pg.evaluate(INSTALL)
    keys=pg.evaluate("Object.keys(workedScenes)")
    assert keys
    for w in (320,410,1120):
        n=0
        pg.set_viewport_size({'width':w,'height':820})
        for sub in 'PC':
            ids=[k for k in keys if k.startswith(sub)]
            for i in range(0,len(ids),6):
                n+=pg.evaluate(TRIAL,{'ids':ids[i:i+6],'width':w})
        assert not errors,errors[:4]
        print('PASS',w,'px',len(keys),'questions',n,'stages, blind and timed conditions, focus and solution controls',flush=True)
    pg.close()

if __name__=='__main__':
    with sync_playwright() as pw:
        br=pw.chromium.launch(executable_path=os.getenv('CHROMIUM','/usr/bin/chromium'),headless=True)
        run(br,sys.argv[1] if len(sys.argv)>1 else BASE)
        br.close()
