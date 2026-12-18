"""Coverage & safety checks for the pixel-art figure layer (same viewBox, same labels, no added chrome)."""
import os
import sys
from playwright.sync_api import sync_playwright

URL = sys.argv[1] if len(sys.argv) > 1 else os.getenv('LIHUAGO_TEST_URL', 'http://127.0.0.1:3123/dev.html')
CHROMIUM = os.getenv('CHROMIUM')

CHECK = r"""()=>{
  const problems=[]
  const vb=s=>{const m=/viewBox="([^"]+)"/.exec(s||'');return m?m[1]:''}
  const strip=s=>s.replace(/<svg[\s\S]*?<\/svg>/g,'[SVG]').replace(/\s+/g,' ').trim()
  const texts=s=>{const d=new DOMParser().parseFromString('<div id="r">'+(s||'')+'</div>','text/html');return Array.from(d.querySelectorAll('svg text'),e=>e.textContent)}
  const aria=s=>{const m=/<svg\b[^>]*aria-label="([^"]*)"/.exec(s||'');return m?m[1]:''}
  let total=0,pxf=0,textsOk=0,wrapperOk=0,attrOk=0,special=0
  const ms=[0,0]
  const check=(name,list)=>{
    for(const [raw,out] of list){
      if(!raw||!raw.includes('<svg'))continue
      total++
      if(!out||!out.includes('<svg')){problems.push(name+' missing output');continue}
      if(out.includes('data-pxf="1"'))pxf++;else problems.push(name+' not marked')
      const isSpecial=out.includes('data-pxf-showpiece=')
      if(vb(raw)!==vb(out))problems.push(name+' viewBox '+vb(raw)+' -> '+vb(out))
      const a=texts(raw),b=texts(out)
      if(isSpecial){
        special++
        if(b.length)problems.push(name+' special should bake its labels')
        if(!out.includes('<image')||!out.includes('data-showpiece-plate'))problems.push(name+' special image missing')
        textsOk++
      } else {
        JSON.stringify(a)===JSON.stringify(b)?textsOk++:problems.push(name+' labels changed '+a.length+'->'+b.length)
      }
      if(strip(out)===strip(raw)||strip(out).includes(strip(raw)))wrapperOk++;else problems.push(name+' wrapper changed')
      if(!isSpecial&&aria(raw)!==aria(out))problems.push(name+' aria-label changed')
      if(/NaN|Infinity|undefined/.test(out.replace(/NaNO₃/g,'')))problems.push(name+' invalid number')
      const bad=(out.match(/(?:fill|stroke)="(?!none|currentColor|#[0-9a-fA-F]{3,8}\b|rgba?\(|transparent)[^"]*"/g)||[]).filter(x=>x.includes('url(')||x.includes('var('))
      if(bad.length)problems.push(name+' non-colour paint '+bad[0])
      // No new text, no images/foreignObject, no class-* frame/plate/heading injected.
      const d=new DOMParser().parseFromString('<div id="r">'+out+'</div>','text/html')
      if(!isSpecial&&d.querySelector('foreignObject,img,image'))problems.push(name+' non-vector insert')
      if(d.querySelector('[data-plate],.plate,.fieldplate'))problems.push(name+' plate chrome')
      attrOk++
    }
  }
  const wrap=(name,fn)=>{const t=performance.now();try{fn()}catch(e){problems.push(name+' ERR '+e.message)}ms[1]+=performance.now()-t}
  let ht=[]
  for(const l of Object.values(handbook)){const raw=guidePlates[l.id]();const out=guideIllustration(l);ht.push([raw,out])}
  check('handbook',ht)
  let tt=[]
  for(const s of skills){const raw=s.custom?'':s.sub==='P'?conceptPhysics(s):conceptChemistry(s);tt.push([raw,teachingVisual(s)])}
  check('teaching',tt)
  let qt=[]
  for(const q of Object.values(questions)){const raw=q.s.sub==='P'?(physicsFig(q)||drawPhysics(q)||physicsSupplement(q)):(chemistryFig(q)||drawChemistry(q)||chemistrySupplement(q));qt.push([raw,diagram(q)])}
  check('question',qt)
  let pt=[]
  for(const p of Object.values(comparisons))for(const i of [0,1])pt.push([comparisonArt[p.id](i),pairedFigure(p,i)])
  check('comparison',pt)
  let ct=[]
  for(const cf of Object.values(caseFiles))for(const st of [-1,0,1,2,3])ct.push([caseArt[cf.i](cf.art,cf.alt,st),caseImage(cf,st)])
  check('case',ct)
  let et=[]
  for(const it of Object.values(pastItems)){if(!it||!it.p)continue;const raw=it.p.sub==='P'?examVisualP(it):examVisualC(it);if(raw&&raw.includes('<svg'))et.push([raw,paperDiagram(it)])}
  check('exam',et)
  return {total,pxf,textsOk,wrapperOk,attrOk,special,problems:problems.slice(0,30),ms:Math.round(ms[1])}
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
            ready = page.evaluate("typeof guidePool !== 'undefined' && typeof pendingComparisons === 'function' && typeof guidePlates === 'object' && Object.keys(guidePlates).length > 490 && typeof questions === 'object' && typeof skills === 'object' && typeof pixelFigures === 'object' && typeof pixelShowpieces === 'object' && document.readyState === 'complete'")
            if ready: break
            page.wait_for_timeout(500)
        if ready:
            errors.clear()  # drop transient errors from a failed earlier load attempt
            break
    if not ready:
        raise RuntimeError('dev page did not finish loading scripts: ' + str(errors[:4]))
    page.wait_for_timeout(900)
    res = page.evaluate(CHECK)
    assert res['total'] == 2039, res
    assert res['pxf'] == 2039 and res['textsOk'] == 2039 and res['wrapperOk'] == 2039, res
    assert res['special'] == 43, res
    assert not res['problems'] and not errors, (res['problems'], errors[:3])
    # font loads on a regular (non-showpiece) figure with live SVG text
    regular = page.evaluate("Object.values(handbook).find(l => l.id[0] === 'C' && !pixelShowpieces[l.id]).id")
    page.evaluate("(id) => jump('handbook/C/' + id)", regular); page.wait_for_timeout(500)
    font = page.evaluate("document.fonts.check('12px \"Fusion Pixel\"') && document.querySelectorAll('svg[data-pxf=\"1\"]').length>0")
    assert font, 'Fusion Pixel font not loaded on figure'
    browser.close()
print(f"PASS pixel figures: {res['total']} outputs, {res['pxf']} marked, {res['special']} native showpieces, {res['textsOk']} labels, {res['wrapperOk']} wrappers unchanged, font loaded")
