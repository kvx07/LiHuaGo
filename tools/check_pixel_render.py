"""Rendered-size guard for the generic pixel-art figure layer: raw vs pixelized boxes at 480px and 360px."""
import os
import sys
from playwright.sync_api import sync_playwright

URL = sys.argv[1] if len(sys.argv) > 1 else os.getenv('LIHUAGO_TEST_URL', 'http://127.0.0.1:3123/dev.html')
CHROMIUM = os.getenv('CHROMIUM')
CHECK = r"""()=>{
  const measure=(html,width)=>{const host=document.createElement('div');host.style='position:absolute;left:-99999px;top:0;width:'+width+'px';document.body.appendChild(host);host.innerHTML=html;const svg=host.querySelector('svg');if(!svg){host.remove();return null}const r=svg.getBoundingClientRect();const vb=svg.viewBox.baseVal;host.remove();return {w:r.width,h:r.height,vbw:vb.width,vbh:vb.height}}
  const pairs=[]
  const hb=Object.values(handbook)
  for(let i=0;i<hb.length;i+=15){const l=hb[i];pairs.push(['handbook:'+l.id,guidePlates[l.id](),guideIllustration(l)])}
  const sk=skills
  for(let i=0;i<sk.length;i+=6){const s=sk[i];const raw=s.custom?'':s.sub==='P'?conceptPhysics(s):conceptChemistry(s);pairs.push(['teaching:'+s.id,raw,teachingVisual(s)])}
  const qs=Object.values(questions)
  for(let i=0;i<qs.length;i+=25){const q=qs[i];const raw=q.s.sub==='P'?(physicsFig(q)||drawPhysics(q)||physicsSupplement(q)):(chemistryFig(q)||drawChemistry(q)||chemistrySupplement(q));pairs.push(['question:'+q.key,raw,diagram(q)])}
  const ps=Object.values(comparisons)
  for(let i=0;i<ps.length;i+=8)for(const j of [0,1])pairs.push(['pair:'+ps[i].id+':'+j,comparisonArt[ps[i].id](j),pairedFigure(ps[i],j)])
  const cs=Object.values(caseFiles)
  for(let i=0;i<cs.length;i+=8)for(const st of [-1,0,1,2,3])pairs.push(['case:'+cs[i].id+':'+st,caseArt[cs[i].i](cs[i].art,cs[i].alt,st),caseImage(cs[i],st)])
  let ei=0
  for(const it of Object.values(pastItems)){if(!it||!it.p)continue;const raw=it.p.sub==='P'?examVisualP(it):examVisualC(it);if(raw&&raw.includes('<svg')){if(ei%7===0)pairs.push(['exam:'+(it.id||ei),raw,paperDiagram(it)]);ei++}}
  const bad=[]
  let checked=0, total=0
  for(const [name,raw,out] of pairs){
    if(!raw||!out||!raw.includes('<svg')||!out.includes('<svg'))continue
    total++
    if(out.includes('<image')||out.includes('data-pxf-showpiece'))bad.push(name+' bespoke image present')
    for(const width of [480,360]){
      const a=measure(raw,width),b=measure(out,width)
      if(!a||!b){bad.push(name+' missing svg');continue}
      if(Math.abs(a.w-b.w)>.6||Math.abs(a.h-b.h)>.6)bad.push(name+' @'+width+' raw '+a.w.toFixed(1)+'x'+a.h.toFixed(1)+' -> '+b.w.toFixed(1)+'x'+b.h.toFixed(1))
      if(Math.abs(a.vbw/a.vbh-b.vbw/b.vbh)>1e-9)bad.push(name+' aspect')
      if(b.w<1||b.h<1)bad.push(name+' zero size')
    }
    checked++
  }
  return {checked,total,bad:bad.slice(0,20)}
}"""
with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=CHROMIUM, headless=True) if CHROMIUM else pw.chromium.launch(headless=True)
    page = browser.new_page(viewport={'width': 1280, 'height': 900})
    errors = []
    page.on('pageerror', lambda e: errors.append(str(e)))
    ready = False
    for attempt in range(3):
        page.goto(URL, wait_until='domcontentloaded', timeout=60000)
        for _ in range(30):
            ready = page.evaluate("typeof guidePlates === 'object' && Object.keys(guidePlates).length > 490 && typeof questions === 'object' && typeof skills === 'object' && typeof pixelFigures === 'object' && document.readyState === 'complete'")
            if ready: break
            page.wait_for_timeout(500)
        if ready:
            errors.clear()
            break
    if not ready:
        raise RuntimeError('dev page did not finish loading scripts: ' + str(errors[:4]))
    page.wait_for_timeout(500)
    res = page.evaluate(CHECK)
    assert res['checked'] == res['total'] and res['checked'] >= 80 and not res['bad'] and not errors, (res['checked'], res['bad'], errors[:3])
    browser.close()
print(f"PASS pixel render: {res['checked']} generic figures at 480px and 360px keep identical rendered box/aspect; bad=0")
