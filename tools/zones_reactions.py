"""Exercise the C01–09 and C12 chapter workshops on local files in Chromium.

Run python3 tools/zones_reactions.py, optionally listing one or more chapters
(e.g. C03 C04) or skills. C06-2 has a separate apparatus in quest_cell.py.
The tests complement a manual review of the chemistry, pedagogy and artwork.
"""
import os
import sys

from playwright.sync_api import sync_playwright

from exercise_all import BASE, local


COUNTS = {1: 4, 2: 5, 3: 2, 4: 3, 5: 4, 6: 3, 7: 3, 8: 3, 9: 3, 12: 4}
SKILLS = [f'C{c:02}-{k}' for c, n in COUNTS.items() for k in range(1, n + 1)
          if (c, k) != (6, 2)]

# Enumerate the full selector space, not just the winning positions. Inspect
# the SVG as seen by the student, after the ordinary site art transformation.
MODEL = r"""id=>{
  const m=islandMissions[id], w=m.operate.mount.spec, seen=new Set()
  const need=(ok,msg)=>{if(!ok)throw Error(id+' '+msg)}
  const math=x=>{
    if(typeof x==='string'&&x.includes('$')){
      for(const part of islandMath.splitMath(x)){
        if(part.tex===undefined)need(!part.text.includes('$'),'math '+x)
        else katex.renderToString(part.tex,{strict:'ignore',throwOnError:true})
      }
    }else if(x&&typeof x==='object')Object.values(x).forEach(math)
  }
  math(m)
  math(w)
  // Audit a representative set of conserved quantities independently of
  // the pass message. Include limiting cases (zero reagents, open circuits,
  // truncated charging and the effects of side reactions).
  const audit=(v,result)=>{
    const [a,b,c,d]=v
    const values=w.meters(v).map(row=>row[1])
    const val=i=>parseFloat(String(values[i]).replace('−','-'))
    const eq=(x,y,eps=1e-7)=>Math.abs(x-y)<=eps
    const expect=(ok,what)=>need(ok,what+' at '+v)
    const won=x=>expect(!!x===(result===true),'incorrect acceptance')
    switch(id){
      case 'C01-1': {
        const upper=[8,120,1200][a],lower=[.4,3,60][b]
        won(upper>=24&&upper<860&&lower>=.7&&lower<24)
        break
      }
      case 'C01-2':
        expect(val(0)+val(1)===3&&2*val(0)+val(2)===a*2*(b+1),'Cu or OH count')
        won(!val(1)&&!val(2))
        break
      case 'C02-1': {
        const acid=[2,4,5,6,7,8][b]
        expect(val(0)===6-2*a&&val(2)===Math.max(0,Math.min(6,acid-2*a)),'acid uptake')
        won(2*a>=4&&acid-2*a===3)
        break
      }
      case 'C02-3':
        expect(eq(val(0),(a+b)/10)&&eq(val(1),(2*a+3*b)/10),'molecule or atom count')
        won(a+b===5&&2*a+3*b===13)
        break
      case 'C02-4':
        expect(eq(val(0),[28,32,44][a]*(b+1)/4)&&eq(val(1),[22.4,24,48][c]*(b+1)/4),'m or V')
        won(val(0)===14&&val(1)===12)
        break
      case 'C03-2':
        expect(eq(val(0),[5.6,15.6,9][a]*(b+1))&&
          eq(val(1),[1.6,4,3][a]*(b+[0,.5,.9][a])),'remaining strength')
        won(val(0)<=28&&val(1)>=8)
        break
      case 'C04-2': {
        const [u,z]=[[1,1],[1,2],[2,1],[2,3],[3,2]][c]
        expect(val(1)===u+z&&val(2)===u*(a+1)-z*(b%2?1:2),'electroneutrality')
        won(val(0)===10&&u+z===5&&!val(2))
        break
      }
      case 'C05-2':
        expect(a+val(0)===4&&3*a+val(0)===val(1),'NOx electron count')
        won(val(1)===6&&val(2)===6)
        break
      case 'C05-3':
        expect(val(2)+val(1)===20&&val(1)===val(0)*b/4,'gas inventory')
        won(val(2)===14)
        break
      case 'C06-3':
        expect(eq(val(1),.8+.4*a)&&eq(val(0),val(1)*(1-.5**(2**b)),.00051),'half-time')
        won(eq(val(0),.9)&&eq(val(1),1.2))
        break
      case 'C08-1':
        expect(a+2-val(0)===3-val(1)&&b+2-val(3)===2+val(0)-val(2),'precipitate balance')
        won(c===2&&val(0)===1&&val(3)===1)
        break
      case 'C08-2': {
        const metal=val(0)+val(1)
        expect(eq(metal+val(2),val(3),.0051)&&metal<=50,'material balance')
        won(metal>=45&&metal>=.92*val(3))
        break
      }
      case 'C08-3':
        expect(eq(val(1)*val(2)/1000,val(0)*[1,.5,.25][b]),'dye recovery')
        won(val(1)*val(2)<=800&&val(1)<=5&&val(3)<=20)
        break
      case 'C09-2': {
        const x=[0,1,-1][a],y=[1,.5,-1,-.5][b],z=[0,1,-1][c]
        expect(eq(val(0),-1411-242*x-3121*y+44*z),'Hess sum')
        won(x===1&&2*y===-1&&x+z===0)
        break
      }
      case 'C09-3': {
        const v=20*(a+1)+30*(b+1),q=15*(Math.min(a,b)+1)*57
        expect(eq(val(2)*(30+4.2*v),q*(c?1:.85),.0051*(30+4.2*v)),'calorimeter')
        won(v<=120&&a===b&&val(2)>=3.7)
        break
      }
      case 'C12-1':
        expect(val(0)+val(2)===a+1&&val(1)*2+val(2)===2*(b+1),'carbon or oxygen balance')
        expect(val(2)===(c?Math.min(a+1,2*b+2):0),'limiting gas')
        won(c&&a+1===4&&b+1===2)
        break
      case 'C12-2':
        expect(val(0)===(!a||!b?0:Math.min(c+1,2*a)*9650),'capacity cutoff')
        won(a===2&&b&&eq((.2+val(0)/96500)*23,11.5))
        break
      case 'C12-3':
        expect(eq(val(1),2**(b+c)*48.25)&&eq(val(2),.75*val(1)),'plating current')
        won(a&&b<=1&&c<=1&&eq(108000*val(2)/96500,162))
        break
      case 'C12-4':
        expect(val(0)===13*(d+1)&&eq(val(2),a*b*c*2*val(0)/65),'sacrificial charge')
        won(val(2)>=1&&val(0)<=40)
        break
    }
  }

  const board=document.createElement('div'), markup=[]
  board.style='position:absolute;top:0;left:0;width:360px;visibility:hidden'
  const push=src=>{
    need(!/undefined|NaN|Infinity|null|\[object /.test(src),'invalid diagram')
    markup.push(pixelFigures.transform(src))
  }
  const start=w.controls.map(c=>c.start??0)
  need(w.check(start)!==true,'already solved')
  let solution
  const vectors=w.controls.reduce((all,c)=>all.flatMap(v=>c.labels.map((_,i)=>v.concat(i))),[[]])
  for(const v of vectors){
    const result=w.check(v),raw=w.picture(v,false)
    push(raw)
    const key=raw.replace(/<text[^>]*>[^<]*<\/text>|aria-label="[^"]*"|<title>[^<]*<\/title>/g,'')
    need(!seen.has(key),'only text changed at '+v)
    seen.add(key)
    if(w.meters){math(w.meters(v));audit(v,result)}
    if(result===true){
      need(!solution,'multiple solutions')
      solution=v
      const solved=w.picture(v,true)
      need(solved!==raw,'missing success layer')
      push(solved)
      const pass=typeof w.pass==='function'?w.pass(v):w.pass
      need(pass&&pass.length<=120,'invalid completion note')
      math(pass)
    }else{
      need(typeof result==='string'&&result.length>3,'diagnosis at '+v)
      math(result)
    }
  }
  need(solution,'no solution')
  const steps=[]
  for(const phase of [1,3,4,5]){
    const part=m[tripKeys[phase]]
    need(part.title&&part.lead&&part.steps.length>=(phase>=4?2:1),'thin section '+phase)
    part.steps.forEach((q,i)=>{
      const p=phase+'.'+i, before=part.figure(i,false),after=part.figure(i,true)
      need(q.why&&q.feedback&&q.hints.length>=2&&q.hints.length<=3,'teaching '+p)
      if(q.options)need(q.options.length===q.feedback.length&&
         new Set(q.options).size===q.options.length,'distractors '+p)
      else need(Number.isFinite(q.answer),'numeric '+p)
      need(before!==after,'no reveal '+p)
      push(before)
      push(after)
      steps.push([phase,i])
    })
  }
  board.innerHTML=markup.join('')
  document.body.append(board)
  const svgs=board.querySelectorAll('svg')
  need(svgs.length===markup.length,'figure count')
  for(const svg of svgs){
    need(svg.getAttribute('aria-label'),'missing alternative text')
    const vb=svg.viewBox.baseVal,bb=svg.getBBox()
    const loss=Math.max(-bb.x,-bb.y,bb.x+bb.width-vb.width,bb.y+bb.height-vb.height)
    need(loss<=.7,'drawing outside '+loss.toFixed(1))
    for(const el of svg.querySelectorAll('[fill],[stroke]'))for(const field of ['fill','stroke']){
      const value=el.getAttribute(field)
      need(!value||value==='none'||CSS.supports('color',value),'paint '+field+' '+value)
    }
    const area=svg.getBoundingClientRect(),boxes=[]
    for(const t of svg.querySelectorAll('text')){
      const b=t.getBoundingClientRect()
      need(b.left>=area.left-1&&b.right<=area.right+1&&b.top>=area.top-1&&
           b.bottom<=area.bottom+1,'clipped '+t.textContent)
      for(const a of boxes){
        const x=Math.min(a.right,b.right)-Math.max(a.left,b.left)
        const y=Math.min(a.bottom,b.bottom)-Math.max(a.top,b.top)
        need(x<1||y<1,'overlapping '+t.textContent)
      }
      boxes.push(b)
    }
  }
  board.remove()
  return {id,start,solution,steps,figures:svgs.length,states:vectors.length}
}"""

BENCH = r"""({id,start,solution})=>{
  const s=bySkill[id],w=islandMissions[id].operate.mount.spec
  const need=(ok,msg)=>{if(!ok)throw Error(id+' '+msg)}
  const one=name=>document.querySelector('[data-station="'+name+'"]')
  const press=name=>{
    const el=one(name)
    need(el&&!el.disabled&&el.getClientRects().length,'control '+name)
    const box=el.getBoundingClientRect()
    need(box.width>=34&&box.height>=34&&box.left>=-1&&box.right<=innerWidth+1,'size '+name)
    el.click()
  }
  const match=v=>v.every((n,i)=>one('set.'+i+'.'+n).getAttribute('aria-pressed')==='true')
  const solve=()=>{
    solution.forEach((value,i)=>press('set.'+i+'.'+value))
    need(match(solution),'settings')
    press('test')
    need(one('test').disabled&&tripState(s).controls.done,'completion not saved')
    need(document.querySelector('.station-board .success'),'missing confirmation')
    need(document.documentElement.scrollWidth<=innerWidth+1,'overflow')
  }
  jump('quest/'+id+'/2')
  need(match(start),'initial position')
  press('test')
  need(!tripState(s).operation&&document.querySelector('.station-board .rethink'),'incorrect promoted')
  press('pin')
  const i=start.findIndex((n,i)=>n!==solution[i])
  press('set.'+i+'.'+solution[i])
  need(!match(start),'inactive selector')
  press('back')
  need(match(start),'failed comparison')
  for(const _ of w.hints)press('cue')
  need(one('cue').disabled,'hint count')
  solve()
  need(!tripState(s).operation.solo,'assisted credit')
  jump('quest/'+id+'/1')
  jump('quest/'+id+'/2')
  need(match(solution)&&one('test').disabled,'lost saved controls')
  press('reset')
  need(match(start)&&!one('cue').disabled,'reset')
  solve()
  need(tripState(s).operation.solo,'independent credit')
}"""

TEACH = r"""({id,steps})=>{
  const s=bySkill[id],m=islandMissions[id]
  const need=(ok,msg)=>{if(!ok)throw Error(location.hash+' '+msg)}
  const one=sel=>document.querySelector(sel)
  const text=sel=>islandMath.source(one(sel))
  const press=k=>{
    const button=one('[data-quest="'+k+'"]')
    need(button&&!button.disabled&&button.getClientRects().length,k)
    button.click()
  }
  for(const [phase,i] of steps){
    jump('quest/'+id+'/'+phase+'/'+(i+1))
    const part=m[tripKeys[phase]],q=part.steps[i],row=tripTask(s,phase,i)
    const check=done=>{
      const tmp=document.createElement('div')
      tmp.innerHTML=part.figure(i,done)
      const title=tmp.querySelector('svg').getAttribute('aria-label')
      need(one('.quest-illustration svg[data-ink]').getAttribute('aria-label')===title,'wrong layer')
      need(document.documentElement.scrollWidth<=innerWidth+1,'overflow')
    }
    const answer=j=>{
      if(q.options)press('pick'+row.order.indexOf(j))
      else{
        const field=one('#questField')
        field.value=String(j?q.answer+97:q.answer)
        field.dispatchEvent(new Event('input',{bubbles:true}))
      }
      press('answer')
    }
    need(text('#questPrompt')===q.prompt,'prompt')
    check(false)
    answer(1)
    need(row.result==='wrong'&&!row.passed,'wrong answer promoted')
    need(text('#questFeedback').includes(q.options?q.feedback[1]:q.feedback),'diagnosis')
    check(false)
    press('adjust')
    for(const hint of q.hints){
      press('hint')
      need(text('#questHints').includes(hint),'hint')
    }
    answer(0)
    need(row.passed&&!row.solo&&text('#questFeedback').includes(q.why),'assisted solution')
    check(true)
    press('retry')
    need(!one('#questHints')&&!one('#questFeedback'),'did not withdraw help')
    check(false)
    answer(0)
    need(row.solo&&row.result==='correct','independent retry')
    check(true)
  }
}"""


def run(browser, keys):
    page = browser.new_page(viewport={'width': 360, 'height': 820}, reduced_motion='reduce')
    errors = []
    page.on('pageerror', lambda e: errors.append(str(e)))
    page.route('**/*', lambda r: local(r) if r.request.url.startswith(BASE) else r.abort())
    page.goto(BASE + '#/quest/' + keys[0] + '/1', timeout=90000)
    js = page.evaluate
    models = [js(MODEL, key) for key in keys]
    for width in (320, 1260):
        page.set_viewport_size({'width': width, 'height': 880})
        if width > 500:
            js('localStorage.clear()')
            page.reload(timeout=90000)
        for m in models:
            js(BENCH, m)
            js(TEACH, m)
            assert not errors and not js('islandMath.errors.length'), (m['id'], errors)
    page.close()
    counts = [sum(m[k] for m in models) for k in ('states', 'figures')]
    print(f'{len(models)} rooms, {counts[0]} control states, {counts[1]} figures, '
          f'{sum(len(m["steps"]) for m in models)} teaching items at both widths.')


if __name__ == '__main__':
    requested = sys.argv[1:]
    keys = [k for k in SKILLS if not requested or k.startswith(tuple(requested))]
    assert keys, 'Specify an included chapter (C01–C09 or C12).'
    with sync_playwright() as lib:
        browser = lib.chromium.launch(executable_path=os.getenv('CHROMIUM', '/usr/bin/chromium'))
        run(browser, keys)
        browser.close()
