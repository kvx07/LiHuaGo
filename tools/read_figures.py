"""Exercise figure controls in the rendered reader, including answer locks and STEM checks."""
import os
import sys
from playwright.sync_api import sync_playwright
from exercise_all import BASE, local
from pairs import INSTALL

SWITCH = r"""ids=>{
  const {need,one,fig,width}=pairQA
  let frames=0
  for(const id of ids){
    jump('lesson/'+id)
    const host=one('.teachingfig .field-lesson')
    need(host,'missing scene')
    const f=fieldFigures[id],buttons=[...host.querySelectorAll('.field-switch button')]
    need(f.views.length===buttons.length&&buttons.length>1,'missing controls')
    const images=new Set()
    for(let i=0;i<buttons.length;i++){
      const b=buttons[i]
      b.scrollIntoView({block:'center',behavior:'instant'})
      const rect=b.getBoundingClientRect()
      need(b.contains(document.elementFromPoint(rect.left+rect.width/2,rect.top+rect.height/2)),'covered button '+i)
      b.click()
      width()
      need(b.getAttribute('aria-pressed')==='true'&&host.querySelectorAll('[aria-pressed=true]').length===1,'mode')
      const svg=host.querySelector('.field-body svg')
      need(svg.getAttribute('aria-label')===f.name+' · '+f.views[i][0],'scene name')
      need(svg.hasAttribute('data-pxf')&&svg.getAttribute('data-ink')==='scene','unpainted')
      fig(svg)
      const note=host.querySelector('.field-notice')
      need(islandMath.source(note)===(i&&f.views[i][1]||f.note),'caption changed')
      need(note.clientWidth+4>=note.scrollWidth,'caption clipping '+i+' '+note.scrollWidth+' vs '+note.clientWidth)
      need(!note.querySelector('.katex-error,.math-error')&&!islandMath.errors.length,'math error')
      images.add(svg.innerHTML.replace(/<title>.*?<\/title>/g,''))
      frames++
    }
    need(images.size===buttons.length,'duplicate image')
    if(innerWidth===375){
      host.closest('.artboard').querySelector('.enlarge').click()
      need(one('#paperSheet svg[data-ink]')?.getAttribute('aria-label')===host.querySelector('svg').getAttribute('aria-label'),'enlarged a stale frame')
      closePop()
    }
    buttons[0].click()
    need(buttons[0].getAttribute('aria-pressed')==='true','reset')
  }
  return frames
}"""

REVEAL = r"""ids=>{
 const {need,one,width,fig}=pairQA
 for(const id of ids){
   const leaf=handbook[id]
   jump(guideUrl(leaf.sub,id))
   const host=one('#guideAssess .guide-sketch')
   const svg=()=>host.querySelector('svg[role=img]')
   const before=svg().outerHTML
   need(!host.querySelector('.explain-view'),'early solution')
   one('#guideAssess [data-forecast="1"]').click()
   const control=i=>host.querySelectorAll('.explain-view')[i]
   const after=svg().outerHTML
   need(before!==after&&control(1)?.getAttribute('aria-pressed')==='true','solution')
   fig(svg())
   width()
   control(0).click()
   need(svg().outerHTML===before&&document.activeElement===control(0),'prompt')
   control(1).click()
   need(svg().outerHTML===after&&document.activeElement===control(1),'compare')
 }
}"""

SCIENCE = r"""()=>{
 const {need,one}=pairQA
 const scene=(k,i=0)=>{
   const f=fieldFigures[k]
   const node=document.createElement('div')
   node.innerHTML=fieldSvg(f.name,f.draw(i),f.h)
   return node.querySelector('svg')
 }
 const tags=(svg,k)=>Array.from(svg.querySelectorAll(k))
 for(let i=0;i<=4;i++){
   const view=scene('C15-2',i)
   const sites=tags(view,'[data-site]')
   need(new Set(sites.map(a=>a.dataset.coord)).size===27,'duplicate atom')
   for(const kind of [0,1,2,3]){
     const nodes=sites.filter(a=>a.dataset.site==kind)
     need(nodes.length===[8,12,6,1][kind],'counts')
     for(const n of nodes){
       const coords=n.dataset.coord.split(' ').map(Number)
       need(coords.filter(x=>x===.5).length===kind&&coords.every(x=>[0,.5,1].includes(x)),'classification')
       need(n.hasAttribute('opacity')===!!(i&&i!==kind+1),'highlight')
     }
   }
   if(i)need(tags(view,'[data-neighbour]').length===2**(4-i),'share')
 }
 const host=document.createElement('div')
 host.innerHTML=figureFrame(diagram(questions['C15-4_2']))
 document.body.append(host)
 for(const k of [0,1,2,3,'all']){
    host.querySelector('[data-act="sites:'+k+'"]').click()
    need(tags(host,'[data-site]').filter(n=>+n.getAttribute('opacity')===1).length===([8,12,6,1][k]||27),'site filter '+k)
 }
 host.remove()
 const xy=(frame,name)=>tags(frame,'[data-detail^="'+name+'-"] > g').map(g=>{
    const m=g.transform.baseVal.consolidate().matrix
    return [m.e,m.f]
 })
 const ranges=[]
 for(const i of [0,1,2]){
   const view=scene('P05-2',i),fall=xy(view,'drop'),thrown=xy(view,'throw')
   need(fall.length===4&&thrown.length===4,'read strobe')
   for(let j=0;j<4;j++){
      need(fall[j][0]===fall[0][0]&&fall[j][1]===thrown[j][1],'vertical motion')
      need(fall[j][1]-fall[0][1]===(fall[1][1]-fall[0][1])*j*j,'vertical ratio')
      need(thrown[j][0]-thrown[0][0]===(thrown[1][0]-thrown[0][0])*j,'horizontal spacing')
   }
   ranges.push(thrown[3][0]-thrown[0][0])
 }
 need(ranges[0]===ranges[2]&&ranges[0]*2===ranges[1]*3,'horizontal speed')
 for(const i of [0,1,2]){
   const view=scene('C11-4',i)
   need(view.querySelector('[data-burette=base]'),'NaOH burette')
   const ph=tags(view,'text').find(n=>n.textContent.startsWith('pH ')).textContent.slice(3)
   // At the equivalence point, c(NaAc) = 0.050 mol/L. Weak hydrolysis.
   const expected=i===1?7:14+Math.log10(Math.sqrt(.05*1e-14/1.8e-5))
   need(Math.abs(+ph-expected)<.006,'titration pH')
 }
}"""


def run(browser, url):
    page = browser.new_page(reduced_motion='reduce', viewport={'width': 375, 'height': 820})
    if url == BASE:
        page.route(BASE+'**',local)
    errors=[]
    page.on('pageerror',lambda e:errors.append(str(e)))
    page.goto(url,timeout=70000)
    js=page.evaluate
    js(INSTALL)
    js(SCIENCE)
    print('PASS crystal sites, sharing, motion ratios and titration', flush=True)
    lessons=js("Object.keys(fieldFigures)")
    leaves=js("Object.keys(guideSolutions)")
    for width in [320,375,768,1440]:
        page.set_viewport_size({'width':width,'height':820})
        total=0
        for j in range(0,len(lessons),8):
            total+=js(SWITCH,lessons[j:j+8])
        for j in range(0,len(leaves),16):
            js(REVEAL,leaves[j:j+16])
        assert not errors,errors[:3]
        print('PASS',width,'px',len(lessons),'lessons',total,'views',len(leaves),'answer comparisons',flush=True)
    page.close()

if __name__=='__main__':
    with sync_playwright() as pw:
        br=pw.chromium.launch(executable_path=os.getenv('CHROMIUM','/usr/bin/chromium'))
        run(br,sys.argv[1] if len(sys.argv)>1 else BASE)
        br.close()
