"""Render figures at small/large widths, including the alternate interpretation states."""
import os
import sys
from collections import Counter
from playwright.sync_api import sync_playwright
from exercise_all import load_all_diagrams, BASE, local

INVENTORY = r"""()=>{
  window.figIndex=new Map()
  const add=(id,source)=>figIndex.set(id,source)
  for(const s of skills) add(s.id,()=>teachingVisual(s))
  for(const x of Object.values(handbook)) add(x.id,()=>guideIllustration(x))
  for(const q of Object.values(questions)) add(q.key,()=>diagram(q))
  for(const s of Object.values(workedScenes))for(let i=1;i<s.steps.length;i++)
    add('worked/'+s.key+'/'+i,()=>pixelFigures.transform(s.plate(i)))
  for(const c of Object.values(caseFiles)){
    add('case/'+c.id+'/0/0',()=>caseImage(c))
    for(const i of [0,1,2,3])for(const j of [1,2,3])
      add('case/'+c.id+'/'+(i+1)+'/'+j,()=>caseImage(c,i,j))
  }
  for(const pair of Object.values(comparisons))for(const i of [0,1])for(const j of [0,1,2,3])
    add('pair/'+pair.id+'/'+(i+1)+'/'+j,()=>pairedFigure(pair,i,j))
  for(const item of Object.values(pastItems)){
   const raw=paperDiagram(item)
   if(raw?.includes('<svg'))add('exam/'+item.key,()=>raw)
  }
  for(const s of Object.values(examScenes))for(let i=1;i<s.steps.length;i++)
    add('exam/'+s.key+'/'+i,()=>pixelFigures.transform(s.plate(i)))
  for(const [id,fn] of Object.entries(guideSolutions))add('answer/'+id,()=>pixelFigures.transform(fn()))
  for(const f of Object.values(fieldFigures))for(let i=1;i<f.views.length;i++)
     add('variant/'+f.id+'/'+i,()=>pixelFigures.transform(fieldSvg(f.name,f.draw(i),f.h)))
  return [...figIndex.keys()]
}"""

LAYOUT = r"""async ([width,ids,strict=false])=>{
 const area=document.createElement('div')
 area.className='layout-audit'
 area.style.cssText='width:'+width+'px;position:absolute;left:0;top:0;z-index:1000'
 document.body.append(area)
 const faults=[],measure={scenes:0,parts:0}
 for(const id of ids) {
    const node=document.createElement('div')
    node.dataset.key=id
    try{
      const src=figIndex.get(id)()
      if(pixelFigures.transform(src)!==src)faults.push([id,'not idempotent'])
      node.innerHTML=src
    }catch(e){faults.push([id,'render',e.message]);continue}
    area.append(node)
 }
 await document.fonts.ready
 for(const node of area.children){
    const id=node.dataset.key
    const fail=(...msg)=>faults.push([id,...msg])
    const svg=node.querySelector('svg[role="img"]')||node.querySelector('svg')
    if(!svg||!svg.getAttribute('aria-label')||!svg.hasAttribute('data-pxf')){fail('missing figure or label');continue}
    if(!svg.querySelector('path,line,circle,text,ellipse,rect:not([data-pxf-ground])'))fail('empty')
    if(svg.querySelector('image,foreignObject,script'))fail('non-native')
    if(svg.hasAttribute('data-ink'))measure.scenes++
    else if(svg.querySelector('[data-material]'))measure.parts++
    const box=svg.getBoundingClientRect(),vb=svg.viewBox.baseVal
    if(!box.width||box.width>width+1)fail('width',box.width)
    const k=box.width/vb.width
    const text=Array.from(svg.querySelectorAll('text')).filter(e=>e.textContent.trim()).map(e=>[e.textContent,e.getBoundingClientRect()])
    for(const [idx,[msg,a]] of text.entries()){
      const loss=Math.max(box.left-a.left,a.right-box.right,box.top-a.top,a.bottom-box.bottom)/k
      if(loss>(strict?0.54:0.6))fail('clipped',msg,+loss.toFixed(1))
      for(const [other,b] of text.slice(0,idx)){
        const dx=(Math.min(a.right,b.right)-Math.max(a.left,b.left))/k
        const dy=(Math.min(a.bottom,b.bottom)-Math.max(a.top,b.top))/k
        if(dx>1.1&&(strict?dy>1.7:dy>2.35&&dy*k/Math.min(a.height,b.height)>.18))fail('overlap',other,msg,+dx.toFixed(1),+dy.toFixed(1))
      }
    }
    // 按绘制顺序检查后画的曲线和刻度。原子下方的键、表盘底纹等背景不记入。
    if(width===540 && svg.hasAttribute('data-study-view')){
      const labels=[]
      for(const el of svg.querySelectorAll('text,path,line,circle,ellipse,polyline')){
        if(el.localName==='text'){
          if(!el.textContent.trim())continue
          const {left,right,top,bottom}=el.getBoundingClientRect()
          const em=Number(el.getAttribute('font-size'))*k
          const side=Math.min((right-left)*.23,em*.13)
          labels.push({name:el.textContent,l:left+side,r:right-side,t:top+em*.26,b:bottom-em*.25})
          continue
        }
        if(!labels.length||!el.hasAttribute('stroke')||el.getAttribute('stroke')==='none'||
            Number(el.getAttribute('stroke-width'))<1.16)continue
        const {left,right,top,bottom}=el.getBoundingClientRect()
        const nearby=labels.filter(a=>left<=a.r&&right>=a.l&&top<=a.b&&bottom>=a.t)
        if(!nearby.length)continue
        const transform=el.getScreenCTM(),len=el.getTotalLength()
        const parts=Math.min(620,Math.max(3,Math.ceil(len/1.4)))
        const hits=new Map()
        for(let i=0;i<=parts;i++){
          const {x,y}=el.getPointAtLength(len*i/parts).matrixTransform(transform)
          for(const a of nearby){
            if(x>=a.l&&x<=a.r&&y>=a.t&&y<=a.b)hits.set(a,(hits.get(a)||0)+len/parts)
          }
        }
        for(const [a,length] of hits)if(length>1.2)fail('前景线条穿过标签',a.name,el.localName)
      }
    }
    const bb=svg.getBBox()
    let loss=Math.max(-bb.x,-bb.y,bb.x+bb.width-vb.width,bb.y+bb.height-vb.height)
    if(loss>0.7)fail('out of frame',+loss.toFixed(2))
    if(/NaN|Infinity|undefined/.test(svg.outerHTML.replace(/NaN(?=O|H[₂2])/g,'sodium N')))fail('invalid value')
    for(const el of svg.querySelectorAll('[fill],[stroke]'))for(const n of ['fill','stroke']){
     const value=el.getAttribute(n)
     if(value&&value!=='none'&&!CSS.supports('color',value))fail('non-colour paint',n,value)
    }
 }
 area.remove()
 return {faults,measure}
}"""

def run(browser, url, study_only=False):
    page = browser.new_page(viewport={'width': 1020, 'height': 810}, reduced_motion='reduce')
    if url == BASE:
        page.route(BASE + '**', local)
    errors = []
    page.on("pageerror", lambda exc: errors.append(str(exc)))
    page.goto(url, wait_until="load", timeout=70000)
    load_all_diagrams(page)
    keys = page.evaluate(INVENTORY)
    print('figure inventory', len(keys), flush=True)
    originals = [key for key in keys if key.startswith('exam/')]
    assert len(originals) >= 3 * 3343 and len(keys) > len(originals), (len(keys),len(originals))
    study = [key for key in keys if key.startswith(('case/', 'pair/'))]
    assert len(study) == 322 * 4 + 40 * 13, len(study)
    bad = set()
    # Enlarged paper plates sometimes have tight labels that don't quite
    # overlap at phone scale. Use a smaller tolerance at high scale in night mode.
    layouts = [(300, keys, False), (480, keys, False), (254, study, True), (540, originals + study, True), (810, study, True)]
    if study_only:
        layouts = [(w, study, True) for w in (254, 300, 360, 480, 540, 810)]
    for width, group, strict in layouts:
        if strict and (not study_only or width >= 480):
            page.emulate_media(color_scheme='dark')
            page.evaluate("setShore('night')")
        count = Counter()
        for offset in range(0, len(group), 84):
            batch = group[offset:offset + 84]
            result = page.evaluate(LAYOUT, [width, batch, strict])
            count.update(result['measure'])
            for problem in result['faults']:
                key = str(problem[:4])
                if key not in bad:
                    print(width, *problem, flush=True)
                    bad.add(key)
        print(width, 'px', count, flush=True)
    assert not bad and not errors, (len(bad),errors[:5])
    page.close()

if __name__ == '__main__':
    with sync_playwright() as pw:
        browser = pw.chromium.launch(executable_path=os.getenv('CHROMIUM', '/usr/bin/chromium'), headless=True)
        entry = next((arg for arg in sys.argv[1:] if not arg.startswith('--')), BASE)
        run(browser, entry, '--study-only' in sys.argv)
        browser.close()
    print('PASS rendered geometry, labels and idempotent pixel layers.')
