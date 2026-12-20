"""Check the student/solution boundary for teachings based on named exam items."""
import os
import sys
from playwright.sync_api import sync_playwright
from exercise_all import load_all_diagrams, BASE, local
from pairs import INSTALL

STEPS=r"""async keys=>{
  const {need,one,fig}=pairQA
  const tap=s=>one(s).click()
  let count=0
  for(const key of keys){
    const item=pastItems[key],scene=examScenes[key]
    need(item&&scene&&scene.steps.length>=3,'source '+key)
    need(scene.steps.every(([heading,text,...tail],i)=>heading.trim()&&(!i||text.trim())&&!tail.length),'caption '+key)
    const absolute={'P2026-云南-6':'|x−d|','P2026-福建-5':'|a|','P2025-甘肃-14':'|mg cosθ−F sinθ|','P2025-河南-7':'|Δv|'}
    if(absolute[key])need(scene.steps.some(([h,t])=>t.includes(absolute[key])),'lost absolute value '+key)
    const go=()=>jump(itemAct(item).slice(3),true)
    go()
    const first=one('.exam-preview svg[role=img]')
    need(first&&first.getAttribute('aria-label').startsWith('教学示意')&&$('methodCard').hidden&&!one('#app .worked-figure'),'preview '+key)
    fig(first)
    const zoom=one('.exam-preview .enlarge')
    need(zoom&&zoom.scrollWidth<=zoom.clientWidth+2&&zoom.getBoundingClientRect().right<=innerWidth+1,'zoom width '+key)
    const original=first.outerHTML
    if(innerWidth===320){
      need($('methodCard').hidden && !one('#methodCard .guide-plate'),'sealed '+key)
      tap('#seePrompt')
      need(islandMath.source($('paperCue'))===paperCues[key] && !$('methodCue').open,'item cue '+key)
      tap('#methodCue summary')
      need($('methodCue').open && $('methodCard').hidden && !one('#methodCard .worked-figure'),'hint is independent '+key)
      tap('#startWalk')
      need(one('.paper-outlets').hidden,'recommendations should wait for solution '+key)
      need($('fullReasoning').hidden && !one('#methodCard .field-switch'),'full solution already visible '+key)
      for(let id=1;id<scene.steps.length;id++){
        if(id>1)tap('[data-act="paperPart:'+id+'"]')
        const section=one('#methodCard .guide-plate')
        need(+section.dataset.part===id && section.querySelector('svg').outerHTML!==original,'step not reached '+key)
        need(islandMath.source(section.querySelector('.worked-caption'))===scene.steps[id][1],'wrong text '+key)
        need($('fullReasoning').hidden && db.examWork[key].walk===id,'saved stage '+key)
        need(document.documentElement.scrollWidth<=innerWidth+1,'guided width '+key+' '+id)
      }
      tap('#finishWalk')
      need(!$('fullReasoning').hidden && db.examWork[key]?.walk==null,'unseal '+key)
      tap('#writeAgain')
      need(!one('#methodCard .guide-plate') && !$('methodCue').open,'reset '+key)
    }
    tap('#openMethod')
    const block=one('#methodCard .worked-figure')
    need(block&&block.dataset.figureKey===key&&!$('methodCard').hidden,'response '+key)
    const buttons=Array.from(block.querySelectorAll('.field-switch button'))
    need(buttons.length===scene.steps.length,'controls '+key)
    const different=new Set()
    for(const [i,b] of buttons.entries()){
      b.scrollIntoView({block:'center',behavior:'instant'})
      b.click()
      islandMath.typeset(block)
      const node=block.querySelector('svg[role=img]')
      const caption=block.querySelector('.worked-caption')
      need(b.getAttribute('aria-pressed')==='true'&&buttons.filter(a=>a.getAttribute('aria-pressed')==='true').length===1,'active state '+key)
      need(islandMath.source(caption)===scene.steps[i][1]&&!islandMath.errors.length,'formula '+key+' '+i)
      need(!/\$|\\[A-Za-z]+/.test(caption.innerText),'unparsed '+key)
      need(!i?node.outerHTML===original:node.outerHTML!==original,'step '+key)
      fig(node)
      different.add(node.innerHTML.replace(/<title>.*?<\/title>/g,''))
      for(const z of [block,caption,b]){
        const rect=z.getBoundingClientRect()
        need(!rect.width||(rect.left>=-1&&rect.right<=innerWidth+1&&z.scrollWidth<=z.clientWidth+10),'overflow '+key+' '+i+' '+z.tagName+' '+[rect.left,rect.right,z.clientWidth,z.scrollWidth])
      }
      count++
    }
    need(different.size===buttons.length,'duplicate step '+key)
    need(document.documentElement.scrollWidth<=innerWidth+1,'page width '+key)
    const title=block.querySelector('svg[role=img]').getAttribute('aria-label')
    tap('#methodCard .enlarge')
    need($('modal').open&&one('#paperSheet svg'),'zoom '+key)
    need($('paperSheet').innerHTML.includes('<title>'),'zoom title '+key)
    closePop()
    quickSet={kind:'exam',list:[item],scope:'normal',i:0,missed:[],shown:false,time:0}
    showQuick()
    need(one('.quick .island-fig')&&!one('.quick .worked-figure'),'recall preview '+key)
    handlers.quickReveal()
    const recall=one('.quick .worked-figure')
    need(recall?.dataset.figureKey===key&&!recall.querySelector('.enlarge'),'recall method '+key)
    recall.querySelector('.field-switch button:last-child').click()
    islandMath.typeset(recall)
    need(recall.querySelector('svg').getAttribute('aria-label')===title,'recall last step '+key)
    need($('modal').scrollWidth<=$('modal').clientWidth+1,'recall overflow '+key)
    closePop()
    $('app').innerHTML=questionCard(item)
    need(!one('#app .worked-figure'),'browser preview '+key)
    const d=one('.examitem details.solution')
    const toggled=new Promise(done=>d.addEventListener('toggle',done,{once:true}))
    d.open=true
    await toggled
    need(d.querySelector('.worked-figure')?.dataset.figureKey===key,'browser response '+key)
    if(answerLetters(item)){
       jump('sheet/'+item.p.sub+'/one-'+key,true)
       need(!one('#app .worked-figure')&&!one('#app .exam-preview'),'test '+key)
       handlers.sheetPick('A')
       handlers.sheetSubmit()
       need(one('.sheet-details .worked-figure')?.dataset.figureKey===key,'report '+key)
       islandMath.typeset($('app'))
       need(document.documentElement.scrollWidth<=innerWidth+1&&!islandMath.errors.length,'report width '+key)
    }
  }
  return count
}"""

def run(browser,url):
    pg=browser.new_page(viewport={'width':320,'height':820},reduced_motion='reduce')
    errors=[]
    pg.on('pageerror',lambda e:errors.append(str(e)))
    if url==BASE:pg.route(BASE+'**',local)
    pg.goto(url,timeout=55000)
    load_all_diagrams(pg)
    pg.evaluate(INSTALL)
    # Deferred packs have no guaranteed arrival order. Shard the stable ID
    # order so independent workers cannot duplicate or miss a paper.
    keys=sorted(pg.evaluate('Object.keys(examScenes)'))
    assert len(keys)==3343 and keys==sorted(pg.evaluate('Object.keys(pastItems)')), len(keys)
    shard,count=map(int,os.getenv('FIGURE_SHARD','1/1').split('/'))
    assert 1<=shard<=count<=len(keys)
    keys=keys[shard-1::count]
    print('Shard',shard,'of',count,'checking',len(keys),'items',flush=True)
    for w in (320,410,1160):
        pg.set_viewport_size({'width':w,'height':820})
        n=0
        for i in range(0,len(keys),12):
            if i and i%120==0:
                print('Checked',w,'px',i,flush=True)
            # Isolate answers across items. Large unrelated histories are
            # exercised by storage.py and do not belong to a rendering pass.
            pg.evaluate("db = initial(); save()")
            try:
                n+=pg.evaluate(STEPS,keys[i:i+12])
            except Exception:
                print('Failed batch',w,'px',i,keys[i:i+12],flush=True)
                raise
            assert not errors,errors[:3]
        print('PASS',w,'px',len(keys),'exam teaching figures',n,'views, study, zoom, recall, cards, sheets',flush=True)
    pg.close()

if __name__=='__main__':
    with sync_playwright() as pw:
        br=pw.chromium.launch(executable_path=os.getenv('CHROMIUM','/usr/bin/chromium'),headless=True)
        run(br,sys.argv[1] if len(sys.argv)>1 else BASE)
        br.close()
