"""Check the student/solution boundary for teachings based on named exam items."""
import os
import sys
from playwright.sync_api import sync_playwright
from exercise_all import BASE, local
from pairs import INSTALL

STEPS=r"""async keys=>{
  const {need,one,fig}=pairQA
  const tap=s=>one(s).click()
  let count=0
  for(const key of keys){
    const item=pastItems[key],scene=examScenes[key]
    need(item&&scene&&scene.steps.length>=2,'source '+key)
    const go=()=>jump(itemAct(item).slice(3),true)
    go()
    const first=one('.exam-preview svg[role=img]')
    need(first&&first.getAttribute('aria-label').startsWith('教学示意')&&$('methodCard').hidden&&!one('#app .worked-figure'),'preview '+key)
    fig(first)
    const zoom=one('.exam-preview .enlarge')
    need(zoom&&zoom.scrollWidth<=zoom.clientWidth+2&&zoom.getBoundingClientRect().right<=innerWidth+1,'zoom width '+key)
    const original=first.outerHTML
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
    pg.evaluate(INSTALL)
    keys=pg.evaluate('Object.keys(examScenes)')
    assert keys
    for w in (320,410,1160):
        pg.set_viewport_size({'width':w,'height':820})
        n=0
        for i in range(0,len(keys),6):
            n+=pg.evaluate(STEPS,keys[i:i+6])
            assert not errors,errors[:3]
        print('PASS',w,'px',len(keys),'exam teaching figures',n,'views, study, zoom, recall, cards, sheets',flush=True)
    pg.close()

if __name__=='__main__':
    with sync_playwright() as pw:
        br=pw.chromium.launch(executable_path=os.getenv('CHROMIUM','/usr/bin/chromium'),headless=True)
        run(br,sys.argv[1] if len(sys.argv)>1 else BASE)
        br.close()
