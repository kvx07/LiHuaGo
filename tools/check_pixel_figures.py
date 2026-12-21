"""Coverage & safety checks for the generic pixel-art figure layer (same viewBox, same labels, no added chrome)."""
import os
import sys
from playwright.sync_api import sync_playwright
from exercise_all import load_all_diagrams, BASE, local

URL = sys.argv[1] if len(sys.argv) > 1 else os.getenv('LIHUAGO_TEST_URL', BASE)
CHROMIUM = os.getenv('CHROMIUM', '/usr/bin/chromium')

CHECK = r"""()=>{
  const problems=[]
  const vb=s=>{const m=/viewBox="([^"]+)"/.exec(s||'');return m?m[1]:''}
  const strip=s=>s.replace(/<svg[\s\S]*?<\/svg>/g,'[SVG]').replace(/\s+/g,' ').trim()
  const texts=s=>{const d=new DOMParser().parseFromString('<div id="r">'+(s||'')+'</div>','text/html');return Array.from(d.querySelectorAll('svg text'),e=>e.textContent)}
  const aria=s=>{const m=/<svg\b[^>]*aria-label="([^"]*)"/.exec(s||'');return m?m[1]:''}
  let total=0,pxf=0,textsOk=0,wrapperOk=0,attrOk=0,special=0
  const check=(name,list)=>{
    for(const [raw,out] of list){
      if(!raw||!raw.includes('<svg'))continue
      total++
      if(!out||!out.includes('<svg')){problems.push(name+' missing output');continue}
      if(out.includes('data-pxf="1"'))pxf++;else problems.push(name+' not marked')
      if(out.includes('data-pxf-showpiece=')||out.includes('data-showpiece-plate')){special++;problems.push(name+' bespoke showpiece remains')}
      if(vb(raw)!==vb(out))problems.push(name+' viewBox '+vb(raw)+' -> '+vb(out))
      const a=texts(raw),b=texts(out)
      JSON.stringify(a)===JSON.stringify(b)?textsOk++:problems.push(name+' labels changed '+a.length+'->'+b.length)
      if(strip(out)===strip(raw)||strip(out).includes(strip(raw)))wrapperOk++;else problems.push(name+' wrapper changed')
      if(aria(raw)!==aria(out))problems.push(name+' aria-label changed')
      if(/NaN|Infinity|undefined/.test(out.replace(/NaN(?=O|H[₂2])/g,'')))problems.push(name+' invalid number')
      const bad=(out.match(/(?:fill|stroke)="(?!none|currentColor|#[0-9a-fA-F]{3,8}\b|rgba?\(|transparent)[^"]*"/g)||[]).filter(x=>x.includes('url(')||x.includes('var('))
      if(bad.length)problems.push(name+' non-colour paint '+bad[0])
      // Only vector primitives derived from the source: no baked image, foreignObject, or extra chrome.
      const d=new DOMParser().parseFromString('<div id="r">'+out+'</div>','text/html')
      if(d.querySelector('foreignObject,img,image'))problems.push(name+' non-vector insert')
      if(d.querySelector('[data-plate],.plate,.fieldplate'))problems.push(name+' plate chrome')
      attrOk++
    }
  }
  const wrap=(name,fn)=>{try{fn()}catch(e){problems.push(name+' ERR '+e.message)}}
  let ht=[]
  for(const l of Object.values(handbook)){const raw=guidePlates[l.id]();const out=guideIllustration(l);ht.push([raw,out])}
  check('handbook',ht)
  let tt=[]
  for(const s of skills){const raw=s.custom?'':fieldLesson(s);tt.push([raw,teachingVisual(s)])}
  check('teaching',tt)
  let qt=[]
  for(const q of Object.values(questions)){const raw=workedScenes[q.key].plate();qt.push([raw,diagram(q)])}
  check('question',qt)
  let pt=[]
  for(const p of Object.values(comparisons))for(const i of [0,1])for(const j of [0,1,2,3])
    pt.push([comparisonArt[p.id](i,j),pairedFigure(p,i,j)])
  check('comparison',pt)
  let ct=[]
  for(const cf of Object.values(caseFiles))for(const st of [-1,0,1,2,3])for(const j of st<0?[0]:[1,2,3])
    ct.push([caseArt[cf.i](cf.art,cf.alt,st,j),caseImage(cf,st,j)])
  check('case',ct)
  let et=[]
  for(const it of Object.values(pastItems)){if(!it||!it.p)continue;const raw=it.p.sub==='P'?examVisualP(it):examVisualC(it);if(raw&&raw.includes('<svg'))et.push([raw,paperDiagram(it)])}
  check('exam',et)
  return {total,pxf,textsOk,wrapperOk,attrOk,special,problems:problems.slice(0,30)}
}"""
with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=CHROMIUM, headless=True) if CHROMIUM else pw.chromium.launch(headless=True)
    page = browser.new_page(viewport={'width': 1280, 'height': 900})
    if URL==BASE: page.route(BASE+'**',local)
    errors = []
    page.on('pageerror', lambda e: errors.append(str(e)))
    ready = False
    for attempt in range(3):
        page.goto(URL, wait_until='domcontentloaded', timeout=60000)
        load_all_diagrams(page)
        for _ in range(30):
            ready = page.evaluate("typeof guidePool !== 'undefined' && typeof pendingComparisons === 'function' && typeof guidePlates === 'object' && Object.keys(guidePlates).length > 490 && typeof questions === 'object' && typeof skills === 'object' && typeof pixelFigures === 'object' && document.readyState === 'complete'")
            if ready: break
            page.wait_for_timeout(500)
        if ready:
            errors.clear()
            break
    if not ready:
        raise RuntimeError('dev page did not finish loading scripts: ' + str(errors[:4]))
    page.wait_for_timeout(900)
    res = page.evaluate(CHECK)
    exams = page.evaluate("Object.keys(examScenes).length")
    expected = 501 + 161 + 805 + 322 * 4 + 40 * 13 + exams
    assert exams >= 123 and res['total'] == expected, res
    assert res['pxf'] == res['textsOk'] == res['wrapperOk'] == expected, res
    assert res['special'] == 0, res
    assert not res['problems'] and not errors, (res['problems'], errors[:3])
    regular = page.evaluate("Object.keys(guidePlates).find(id => id[0] === 'C' && /<text /.test(guidePlates[id]()))")
    page.evaluate("(id) => jump('handbook/C/' + id)", regular)
    # Custom scientific diagrams use clear system labels. Short legacy
    # labels still use the bundled pixel font, loaded on demand.
    font = page.evaluate("""async ()=>{
        const graphic=document.querySelector('svg[data-ink][data-pxf="1"] text')
        if(!graphic || !graphic.getComputedTextLength())return false
        const sample=document.createElement('div')
        sample.innerHTML=pixelFigures.transform('<svg viewBox="0 0 100 30"><text x="0" y="15">读数</text></svg>')
        document.body.append(sample)
        const style=getComputedStyle(sample.querySelector('text'))
        const loaded=await document.fonts.load('12px "Fusion Pixel"', '读数')
        const ok=style.fontFamily.includes('Fusion Pixel') && loaded.length && loaded[0].status==='loaded'
        sample.remove()
        return ok
    }""")
    assert font, 'Fusion Pixel font not loaded on figure'
    browser.close()
print(f"PASS pixel figures: {res['total']} outputs, {res['pxf']} marked, {res['textsOk']} labels preserved, {res['wrapperOk']} wrappers unchanged, 0 bespoke overrides, font loaded")
