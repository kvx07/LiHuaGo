"""Measure pixelFigures.transform cost on cold static figures and animated probe frames."""
import os
import sys
from playwright.sync_api import sync_playwright

URL = sys.argv[1] if len(sys.argv) > 1 else os.getenv('LIHUAGO_TEST_URL', 'http://127.0.0.1:3123/dev.html')
CHROMIUM = os.getenv('CHROMIUM')
MEASURE = r"""()=>{
  const stat=a=>{a=[...a].sort((x,y)=>x-y);return {n:a.length,avg:+(a.reduce((s,x)=>s+x,0)/a.length).toFixed(2),p95:+a[Math.floor(a.length*.95)].toFixed(2),max:+a[a.length-1].toFixed(2)}}
  const t0=performance.now()
  const raws=[]
  for(const id of ['PB315c','PB113b','CS24b','CB34b','PS131a','CB35c','P01-1','P02-1','PB312a','PS211a']){
    if(!handbook[id])continue
    const raw=guidePlates[id]()
    if(raw&&!raw.includes('data-pxf'))raws.push(raw)
  }
  for(const k of Object.keys(questions).slice(0,40)){
    const q=questions[k]
    const raw=q.s.sub==='P'?(physicsFig(q)||drawPhysics(q)||physicsSupplement(q)):(chemistryFig(q)||drawChemistry(q)||chemistrySupplement(q))
    if(raw&&!raw.includes('data-pxf'))raws.push(raw)
  }
  const staticTimes=[]
  let marked=0
  for(const raw of raws){
    const t=performance.now()
    const out=pixelFigures.transform(raw)
    staticTimes.push(performance.now()-t)
    if(out.includes('data-pxf="1"'))marked++
  }
  const probeTimes=[]
  let frames=0, probeMarked=0
  const ids=Object.keys(probeScenes).slice(0,12)
  for(const id of ids){
    const alt=probeScenes[id]
    if(!alt||!alt.draw)continue
    for(let i=0;i<15;i++){
      const raw=alt.draw(0.2+i*0.05,(i%5)/4)
      if(!raw)continue
      const t=performance.now()
      const out=pixelFigures.transform(raw)
      probeTimes.push(performance.now()-t)
      frames++
      if(out.includes('data-pxf="1"'))probeMarked++
    }
  }
  return {static:stat(staticTimes),probe:stat(probeTimes),marked,frames,probeMarked,wall:+(performance.now()-t0).toFixed(1)}
}"""
with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=CHROMIUM, headless=True) if CHROMIUM else pw.chromium.launch(headless=True)
    page = browser.new_page(viewport={'width': 1100, 'height': 900})
    errors = []
    page.on('pageerror', lambda e: errors.append(str(e)))
    ready = False
    for attempt in range(3):
        page.goto(URL, wait_until='domcontentloaded', timeout=60000)
        for _ in range(30):
            ready = page.evaluate("typeof handbook === 'object' && typeof guidePlates === 'object' && Object.keys(guidePlates).length > 490 && typeof questions === 'object' && typeof probeScenes === 'object' && typeof pixelFigures === 'object'")
            if ready: break
            page.wait_for_timeout(500)
        if ready:
            errors.clear()
            break
    if not ready:
        raise RuntimeError('dev page did not finish loading scripts: ' + str(errors[:4]))
    page.wait_for_timeout(500)
    res = page.evaluate(MEASURE)
    s, p = res['static'], res['probe']
    assert res['marked'] == s['n'] == 48, res
    assert res['probeMarked'] == p['n'] == res['frames'] == 180, res
    assert s['avg'] < 5 and s['p95'] < 10 and s['max'] < 25, s
    assert p['avg'] < 5 and p['p95'] < 10 and p['max'] < 25, p
    assert not errors, errors[:3]
    browser.close()
print(f"PASS pixel performance: static n={s['n']} avg={s['avg']} ms p95={s['p95']} max={s['max']}; probe frames n={p['n']} avg={p['avg']} ms p95={p['p95']} max={p['max']} (budget 33 ms/frame at 30 fps); total {res['wall']} ms")
