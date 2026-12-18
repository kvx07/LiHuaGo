"""Rendered-size guard for pixel figures + native showpiece resolution checks."""
import os
import sys
from playwright.sync_api import sync_playwright

URL = sys.argv[1] if len(sys.argv) > 1 else os.getenv('LIHUAGO_TEST_URL', 'http://127.0.0.1:3123/dev.html')
CHROMIUM = os.getenv('CHROMIUM')
CHECK = r"""async()=>{
  const measure=(html,width)=>{const host=document.createElement('div');host.style='position:absolute;left:-99999px;top:0;width:'+width+'px';document.body.appendChild(host);host.innerHTML=html;const svg=host.querySelector('svg');if(!svg){host.remove();return null}const r=svg.getBoundingClientRect();const vb=svg.viewBox.baseVal;host.remove();return {w:r.width,h:r.height,vbw:vb.width,vbh:vb.height}}
  const pairs=[]
  const hb=Object.values(handbook)
  for(let i=0;i<hb.length;i+=25){const l=hb[i];pairs.push(['handbook:'+l.id,guidePlates[l.id](),guideIllustration(l)])}
  for(const id of ['PB315c','PB113b','CS24b','CB34b','PS131a','CB35c','PS132a','PB211a','CB24a','CB25a','PB313a','PS111a','PS131b','PB321b','CB31a','PS112c','PB333b','PS133c','PB225a','PS213a','PS311a','PS133a','PS332a']){const l=handbook[id];pairs.push(['showpiece:'+id,guidePlates[id](),guideIllustration(l)])}
  const sk=skills
  for(let i=0;i<sk.length;i+=8){const s=sk[i];const raw=s.custom?'':s.sub==='P'?conceptPhysics(s):conceptChemistry(s);pairs.push(['teaching:'+s.id,raw,teachingVisual(s)])}
  {const s=skills.find(x=>x.id==='P01-1');pairs.push(['showpiece:lesson:P01-1',conceptPhysics(s),teachingVisual(s)])}
  {const s=skills.find(x=>x.id==='P02-1');pairs.push(['showpiece:lesson:P02-1',conceptPhysics(s),teachingVisual(s)])}
  {const s=skills.find(x=>x.id==='P02-2');pairs.push(['showpiece:lesson:P02-2',conceptPhysics(s),teachingVisual(s)])}
  {const s=skills.find(x=>x.id==='P03-1');pairs.push(['showpiece:lesson:P03-1',conceptPhysics(s),teachingVisual(s)])}
  {for(const id of ['P15-2','P19-1','C11-4','C06-1','C09-1','P05-2','C18-3','C12-1','C05-3','P02-3','P17-1','C02-1','P06-1','P18-1','C19-1','P08-3','P09-1','C07-2']){const s=skills.find(x=>x.id===id);const raw=s.sub==='P'?conceptPhysics(s):conceptChemistry(s);pairs.push(['showpiece:lesson:'+id,raw,teachingVisual(s)])}}
  {const s=skills.find(x=>x.id==='P16-1');pairs.push(['showpiece:lesson:P16-1',conceptPhysics(s),teachingVisual(s)])}
  const qs=Object.values(questions)
  for(let i=0;i<qs.length;i+=40){const q=qs[i];const raw=q.s.sub==='P'?(physicsFig(q)||drawPhysics(q)||physicsSupplement(q)):(chemistryFig(q)||drawChemistry(q)||chemistrySupplement(q));pairs.push(['question:'+q.key,raw,diagram(q)])}
  {const q=questions['P01-2_3'];const raw=physicsFig(q)||drawPhysics(q)||physicsSupplement(q);pairs.push(['showpiece:question:P01-2_3',raw,diagram(q)])}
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
    for(const width of [480,360]){
      const a=measure(raw,width),b=measure(out,width)
      if(!a||!b){bad.push(name+' missing svg');continue}
      if(Math.abs(a.w-b.w)>.6||Math.abs(a.h-b.h)>.6)bad.push(name+' @'+width+' raw '+a.w.toFixed(1)+'x'+a.h.toFixed(1)+' -> '+b.w.toFixed(1)+'x'+b.h.toFixed(1))
      if(Math.abs(a.vbw/a.vbh-b.vbw/b.vbh)>1e-9)bad.push(name+' aspect')
      if(b.w<1||b.h<1)bad.push(name+' zero size')
    }
    checked++
  }
  // showpiece assets: decode PNG header, require exact integer 2x of the viewBox
  const special={}
  for(const [id,item] of Object.entries(pixelShowpieces)){
    const buf=await (await fetch(new URL(item.href,location.href))).arrayBuffer();const u=new Uint8Array(buf)
    const w=(u[16]<<24)|(u[17]<<16)|(u[18]<<8)|u[19],h=(u[20]<<24)|(u[21]<<16)|(u[22]<<8)|u[23]
    special[id]={w,h,imgW:item.w,imgH:item.h,ok:w===item.w&&h===item.h}
  }
  return {checked,total,bad:bad.slice(0,20),special}
}"""
with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=CHROMIUM, headless=True) if CHROMIUM else pw.chromium.launch(headless=True)
    page = browser.new_page(viewport={'width': 1280, 'height': 900})
    errors = []
    page.on('pageerror', lambda e: errors.append(str(e)))
    page.goto(URL, wait_until='domcontentloaded', timeout=60000); page.wait_for_timeout(600)
    page.wait_for_function("typeof guidePlates === 'object' && Object.keys(guidePlates).length > 490 && typeof questions === 'object' && typeof skills === 'object' && typeof pixelFigures === 'object' && typeof pixelShowpieces === 'object'", timeout=30000)
    res = page.evaluate(CHECK)
    assert res['checked'] == res['total'] and res['checked'] >= 80 and not res['bad'] and not errors, (res['checked'], res['bad'], errors[:3])
    want = {'PB315c':(720,300),'PB113b':(720,300),'CS24b':(720,300),'CB34b':(720,308),'PS131a':(720,300),'CB35c':(720,308),'lesson:P01-1':(660,272),'question:P01-2_3':(660,332),'PS132a':(720,300),'PB211a':(720,276),'CB24a':(720,300),'lesson:P02-1':(660,272),'lesson:P02-2':(660,272),'lesson:P03-1':(660,272),'CB25a':(720,300),'PB313a':(720,266),'PS111a':(720,300),'lesson:P15-2':(660,272),'lesson:P19-1':(660,272),'lesson:C11-4':(720,384),'PS131b':(720,300),'PB321b':(720,258),'CB31a':(720,272),'lesson:P16-1':(660,272),'lesson:C06-1':(720,384),'lesson:C09-1':(720,384),'PS112c':(720,276),'PB333b':(720,300),'PS133c':(720,300),'lesson:P05-2':(660,272),'lesson:C18-3':(720,384),'lesson:C12-1':(720,384),'lesson:C05-3':(720,384),'PB225a':(720,300),'lesson:P02-3':(660,272),'lesson:P17-1':(660,272),'PS213a':(720,314),'lesson:C02-1':(720,384),'PS311a':(720,300),'lesson:P06-1':(660,272),'lesson:P18-1':(660,272),'lesson:C19-1':(720,384),'PS133a':(720,302),'lesson:P08-3':(660,272),'lesson:P09-1':(660,272),'lesson:C07-2':(720,384),'PS332a':(720,280)}
    assert set(res['special']) == set(want), res['special']
    for id, s in res['special'].items(): assert s['ok'] and (s['w'], s['h']) == want[id], (id, s)
    browser.close()
sp = res['special']; summary = ', '.join(f"{k}={v['w']}x{v['h']}" for k, v in sp.items())
print(f"PASS pixel render: {res['checked']} figures at 480px and 360px keep identical rendered box/aspect; bad=0; showpieces PNG {summary} (exact 2x)")
