
"""Check all illustrated mechanics workshops, outcomes and assisted retries locally."""
import os
import sys

from playwright.sync_api import sync_playwright

from exercise_all import BASE, local

# Independent expected settings (zero-based, in the order presented). Each
# number question below has a separate calculation using SI unless noted.
EXPECT = {
    # +8 m of ship translation in four seconds, −12 m on deck.
    'P01-1': ([[1, 2]], {'4.1': (-12 - 6)/6, '4.2': 4 + 22, '5.1': 30/3, '5.2': 42/3}),
    # v=6−2t, t=3 s, height=9 m. Guided car spacing is least at vA=vB.
    'P01-2': ([[2, 2]], {'4.0': (2 + 4)/3, '4.1': (-4 + 2)*3/2, '5.1': 3 - (6 - 4)*2/2}),
    # 0.3 m/s and 3 m/s². Check the timer, instantaneous reading and large windows.
    'P02-1': ([[1, 3]], {'4.0': (2 + 6)/2, '5.0': 3/25,
                         '5.1': .1152/.24, '5.2': (.2376 - .1080)/(.36**2)}),
    # 6 m before braking, 18 m braking and 2 m clear. Closing area is 5+6 m.
    'P02-2': ([[1, 2]], {'3.0': .5*12 + 12**2/6, '4.0': .8*10 + 10**2/4, '4.1': 2*2**2/2,
                         '5.0': 14 - (10 - 2), '5.1': 1 + 6/(5 - 2), '5.2': 14 - 5 - 6}),
    # y(2)=30 m, v(2)<0. In the guided pair, height difference is 50−20t.
    'P02-3': ([[3, 1]], {'4.1': -(10**2 + 20*15)**.5, '4.2': 5*(4 - 1),
                         '5.1': 50/20, '5.2': 20 - 10*50/20}),
    # Two springs pull equally at 4 N with 4 cm and 2 cm extensions.
    'P03-1': ([[1, 2]], {'4.0': 12, '4.1': (9 - 3)/.04, '5.0': 20 + 10/2,
                         '5.1': 10 - 200*.03, '5.3': 10 - 200*.05}),
    # The upper static boundary is F−G=μsN>0.
    'P03-2': ([[2, 3]], {'4.0': 20, '4.2': .3*20, '5.1': 6/20}),
    # Vector closure (−24,32)+(24,18)=(0,50). Check unconstrained and limited optima.
    'P03-3': ([[1, 2]], {'4.0': 25*3/5, '4.1': 28 - 25*4/5, '4.2': (8**2 + 15**2)**.5,
                         '5.2': 45*4/5, '5.3': 45/(2*.6)}),
    # Net thrust of 2 N, mass 0.8 kg in the comparison trial.
    'P04-1': ([[2, 3]], {'4.1': 1/2, '4.2': 4/2,
                         '5.1': .2*(10-2), '5.2': .3*10/(.7+.3)}),
    # N=48 N and a=+2 require 4 kg. Right box needs C=3+4a.
    'P04-2': ([[1, 3]], {'4.1': 110/10-10, '4.2': 2*(110/10), '5.0': (15-3)/6,
                         '5.1': 3+4*2, '5.2': 4*(15/2)}),
    # Static limit f=6 N on the 3 kg board. Integrate velocity differences
    # in both phases, ending when 7−3t=1+t.
    'P04-4': ([[0, 1]], {'4.0': 4*4/5, '4.1': 5/(4/5), '4.2': 5/(1/5),
                         '5.0': 10-3-3/3, '5.1': 6/(3+1), '5.2': 6*(1+1.5)/2}),
    # Hold ground velocity (0,8). In the windy landing example the
    # 5–12–13 velocity triangle maximises the angle north of east.
    'P05-1': ([[3, 1]], {'4.0': -6, '4.1': 90/(10**2-6**2)**.5,
                         '5.1': (13**2-5**2)**.5, '5.2': 60*12/5}),
    # Common fall for 2 s at x=16 m, y=10 m. Use later of two equal-height times.
    'P05-3': ([[2, 2]], {'4.0': 12**2/20, '4.1': 9*2*12/10, '5.1': 1+(1-3.75/5)**.5,
                         '5.2': 9/1.5}),
    # 2.4 m/s belt, B radius .60 m. Only the largest sensor ring permits
    # 1.2 m/s without exceeding the available 6 m/s².
    'P06-1': ([[3, 3]], {'4.2': .5*4**2/2, '5.0': 30/.8, '5.1': 30*.6/.8,
                         '5.2': (10*.75*120)**.5}),
    # h−2R = 1.8 m. 2 m overloads the base, 4 m requires negative top reaction.
    'P06-2': ([[1, 4]], {'4.0': 20*(6-4), '4.1': .5*(10+120/2),
                         '4.2': .5*(40/2-10), '5.0': 2.5**2/1.25,
                         '5.2': (2.5**2+40*1.25)**.5}),
    # a=GM/r². The observed v² and surface gravity coincide for R=4000 km.
    'P07-1': ([[1, 2]], {'4.0': 2*8000/4000, '4.1': 8e6*4000**2/1e14,
                         '5.0': 360/4/2}),
    # rB/rA=2 so conservation of angular momentum requires vA²=4 vB².
    # Energy then fixes vA²=32, vB²=8, and circularization at B needs v²=12.
    'P07-2': ([[2, 2]], {'4.2': (1+2)/2, '5.0': (7000+25000)/2,
                         '5.1': 12.5*(16000/25000)**1.5/2}),

    # Directional power, then 2 t climbing at a grade with sin θ=3/20.
    'P08-1': ([[2, 2]], {'4.0': 5*.8, '4.1': 5*.8*18/9, '4.2': 5*.8*3,
                         '5.0': 2*10*3/20+1, '5.1': 48/6/(2/2), '5.2': 48/4,
                         '5.3': 48*(.5*8+4)}),
    # Magnetic rail: sufficient end energy cannot override an earlier reversal.
    'P08-2': ([[2, 2]], {'3.1': .5*4**2/5, '4.1': 6, '4.2': (6-2)*8/2,
                         '4.3': (3**2+16)**.5, '5.0': (17-5)/4,
                         '5.1': (17-9)/2+3, '5.3': (3*6-14)**.5}),
    # h=1.05 m, x=25 cm, k=200 N/m, kinetic remainder exactly 1 J.
    'P08-3': ([[3, 3]], {'4.1': 2/50*100, '4.2': 2*.04-25*.04**2,
                         '4.3': 4/50*100, '5.0': .02/.005,
                         '5.2': .4*10*.8-.2*(16-1),
                         '5.3': .4*(10-(16-1)/1.6)}),
    # Over the same polishing line twice. The faster belt requires the other
    # root when given total dissipated energy instead of an initial direction.
    'P08-4': ([[1, 1]], {'3.0': .5*3*3, '3.1': 2*(.5*3*3)*2,
                         '4.1': 5*(7-3), '4.2': 5*(7+3), '5.0': (6-2)/2,
                         '5.1': .5*2*(6-2)**2, '5.3': 6+(16*2/2)**.5}),

    # Upward pulse peak 80 N over 0.5 s. The horizontal stream reverses
    # only its x component, so multiply mass flow by 10−(−5) m/s.
    'P14-1': ([[1, 3]], {'4.1': .5*(-4)+3, '5.0': 1000*4e-4*10,
                         '5.1': -10/2, '5.2': 4*(10+5)}),
    # Non-negative left speed, right speed 2 m/s, separation strictly
    # positive: s=2 only. Photogate times in ms, energy loss in mJ.
    'P14-2': ([[2, 1]], {'4.1': (3*3-1)/4, '5.0': -12/60,
                         '5.1': 12*.4/(.2*1.2-.4*.3+.2*.2),
                         '5.2': 500*(.2*(1.2**2-.2**2)+.4*(.3**2-.4**2))}),
    # The combined-system drift in the moving boat variant is +2 m.
    # The pendulum rotates about a horizontally translating support.
    'P14-3': ([[3, 2]], {'4.1': -40*3.6/160, '4.2': .5*4-40*3.6/160,
                         '5.1': (2*10*.6/(3+3**2))**.5, '5.2': 3+1,
                         '5.3': 10+(3+1)**2/2}),

    # A=10 cm has the two x=5 cm passages at T/6 and 5T/6. Only the
    # latter is rightward. Turning points are separated by 12 cm.
    'P15-1': ([[2, 7]], {'4.0': 50*.12/.5, '4.1': 25*(.20**2-.12**2),
                         '4.2': (100*(.2**2-.12**2))**.5,
                         '5.0': 1.4-.2, '5.2': 3+3*12+3}),
    # 12 return crossings per 6 s fixes f=1 Hz. Including bob radius,
    # 23 cm of string gives an undamped period of 1 s.
    'P15-2': ([[1, 2]], {'4.2': 2*.49**.5, '5.0': (48.2-16.2)/20,
                         '5.1': 16.2-10*1.6, '5.2': 4*9.87*.64/1.6**2,
                         '5.3': 1.6*.64**.5}),

    # Receiver B at x=6 m sees the first crest after another T/4.
    # The target instant is one more complete period later.
    'P16-1': ([[2, 1]], {'3.0': 2-1, '3.1': 5-1, '4.0': 6/1.5,
                         '4.1': (5-2)/4, '5.1': 8/4, '5.2': 2+4+2*4}),
    # 10 m wavelength. A leftward 16 m advance matches a rightward
    # 4 m shift. The multi-exposure problem admits both signs of propagation.
    'P16-2': ([[1, 3]], {'3.0': 9-3, '4.2': (24-15)/.25/9,
                         '5.1': (1+2*12)/.50, '5.2': (12-1+2*12)/.50}),
    # r1−r2 is +1 m at P, −2 m at Q. Coherent sources at 2 Hz
    # in this medium have λ=2 m, so minima and maxima are simultaneous.
    'P16-3': ([[2, 0]], {'4.0': (5-3)/4, '5.0': 4/2.5, '5.3': (4+2)/(4/2.5)}),

    # M=2 gives K'=18 J. A resisting force of 12 N absorbs 12 J over
    # the target metre and the k=12 N/m buffer stores the remaining 6 J.
    'P31-1': ([[1, 2]], {'4.0': (2*5-1)/3, '4.1': (2*25+1-3*9)/2,
                         '4.2': 3**2/20, '5.0': (20*.8)**.5,
                         '5.1': (4+2)/3, '5.2': 2**2/(20*(.6+.25*.8))}),
    # s_rel=54/f m. On the rough floor, motion after common speed
    # contributes another 0.5 m to the board's travel.
    'P31-2': ([[2, 1]], {'4.0': (7-1)/(2+1), '4.1': 6*2/2,
                         '4.2': (6-(36-6*4.5)**.5)/3, '4.3': 2*4.5,
                         '5.0': (4-3)/2, '5.1': 9**2/(2*4.5),
                         '5.3': (2*1/2+1*1/2)*3}),
    # x>=2R. k=20 J, R=1.6 m gives 4 J at release and N=30 N at entry.
    'P31-3': ([[2, 3]], {'4.0': (8**2-40*1.2)**.5, '4.1': .3*(16/1.2-10),
                         '4.2': ((2.6+2*1.2)/5)**.5, '4.3': 4*(5/5)**.5,
                         '5.0': .9/((.8-.35)/5)**.5, '5.1': (10*.4)**.5,
                         '5.2': (9*10*.4)**.5}),

    # The five pairs obey T²/s² = m/kg + .050 exactly. Keep dimensions
    # distinct in the rough table experiment, where Δx²/ΔL is a length.
    'P33-1': ([[1, 2]], {'3.1': 1000*.05/((.49-.09)/(.44-.04)),
                         '4.1': (7-3)/(2*(.75-.25)), '4.2': (3-8*.25)**.5,
                         '4.3': (6-4)/8, '5.1': (7.5-3)/(4-1)/(4*1.25),
                         '5.2': ((7.5+1.5)*10/(2*1.25))**.5}),
}

AUDIT = r"""
([width,ids])=>{
 const pane=document.createElement('div')
 pane.style.cssText='width:'+width+'px;position:absolute;inset:0 auto auto -3000px'
 document.body.appendChild(pane)
 const errors=[],stats=[],solved={}
 let key='',count=0
 const issues=new Set()
 function fault(msg) {
   if(!issues.has(msg)){errors.push([key,msg]);issues.add(msg)}
 }
 function need(test,msg){if(!test)fault(msg)}
 function math(v) {
   if(typeof v==='string'){
     if(!v.includes('$'))return
     for (const part of islandMath.splitMath(v)) {
       if(part.text?.includes('$'))fault('Unbalanced math '+v)
       if(part.tex)try{katex.renderToString(part.tex,{throwOnError:true,strict:'ignore'})}catch(e){fault(e.message)}
     }
   } else if(v&&typeof v==='object')Object.values(v).forEach(math)
 }
 function inspect(raw) {
   count++
   need(raw&&typeof raw==='string','no illustration')
   pane.innerHTML=raw
   const svg=pane.querySelector('svg')
   if(!svg||!svg.getAttribute('aria-label')){fault('unnamed svg');return}
   const box=svg.getBoundingClientRect(),vb=svg.viewBox.baseVal,b=svg.getBBox()
   const loss=Math.max(-b.x,-b.y,b.x+b.width-vb.width,b.y+b.height-vb.height)
   need(loss<.72,'frame '+loss.toFixed(1)+' ['+[b.x,b.y,b.width,b.height].map(x=>x.toFixed(1))+']')
   need(!/NaN|Infinity|undefined/.test(svg.outerHTML),'invalid SVG')
   need(!svg.querySelector('rect[width^="-"],rect[height^="-"],circle[r^="-"]'),'negative SVG extent')
   const k=box.width/vb.width
   const text=Array.from(svg.querySelectorAll('text')).map(n=>[n.textContent,n.getBoundingClientRect(),n])
   for(const [i,[a,r,tag]] of text.entries()) {
     need(+tag.getAttribute('font-size')>=12.95,'small '+a)
     need(Math.max(box.left-r.left,r.right-box.right,box.top-r.top,r.bottom-box.bottom)<.6*k,'crop '+a)
     for(const [b,s] of text.slice(i+1)){
       const dx=(Math.min(r.right,s.right)-Math.max(r.left,s.left))/k
       const dy=(Math.min(r.bottom,s.bottom)-Math.max(r.top,s.top))/k
       if(dx>1.1&&dy>2.1)fault('overlap '+a+' '+b+' '+dx.toFixed(1)+'×'+dy.toFixed(1))
     }
   }
 }
 for(const id of ids){
   key=id
   issues.clear()
   const m=islandMissions[id]
   if(!m){fault('missing'); continue}
   const count0=count
   math(m)
   let n=0
   for(const stage of ['observe','discover','derive','guide']) {
     const part=m[stage]
     for (const [i,item] of part.steps.entries()){
       key=id+' '+stage+'/'+(i+1)
       need(item.why&&item.hints.length>=2&&item.hints.length<=3,'missing explanation or hints')
       need(item.options?new Set(item.options).size===item.options.length&&item.options.length===item.feedback.length:
          Number.isFinite(item.answer)&&typeof item.feedback==='string','invalid response')
       const before=part.figure(i,false),after=part.figure(i,true)
       need(before!==after,'same diagram')
       inspect(before);key+=' solved';inspect(after)
       n++
     }
   }
   need(n>=6,'not enough questions')
   key=id+' lab'
   const spec=m.operate.mount.spec
   math(spec)
   const orig=spec.controls.map(c=>c.start??0)
   need(typeof spec.check(orig)==='string','start solved')
   let states=[[]]
   for(const ctrl of spec.controls) states=states.flatMap(s=>ctrl.labels.map((_,i)=>[...s,i]))
   let solutions=[]
   for(const [idx,v] of states.entries()){
     key=id+' lab '+v
     const result=spec.check(v),ok=result===true
     if(ok)solutions.push(v)
     need(ok||typeof result==='string'&&result.trim(),'invalid feedback')
     math(result)
     const live=spec.meters?.(v)||[]
     need(live.length<=4&&live.every(([a,b])=>a&&!/NaN|undefined|Infinity/.test(b)),'invalid meter')
     math(live)
     const raw=spec.picture(v,false)
     inspect(raw)
     if(ok){
       const why=typeof spec.pass==='function'?spec.pass(v):spec.pass
       math(why)
       need(why&&why.length<=120,'winning line too long '+why.length)
       const solved=spec.picture(v,true)
       need(raw!==solved,'no solved layer')
       key+=' solved'
       inspect(solved)
     }
   }
   key=id
   need(solutions.length>0,'no solution')
   solved[id]=solutions
   stats.push([id,n,states.length,count-count0])
 }
 pane.remove()
 return {errors,stats,solved}
}
"""

INTEGRATION = r"""
async ([id,expected])=>{
  const [solutions,numbers]=expected
  const use=solutions[0]
  const site=islandMissions[id]
  const route=part=>jump('quest/'+id+'/'+part)
  const state=()=>db.voyages[id]
  const get=s=>document.querySelector(s)
  const need=(ok,what)=>{if(!ok)throw Error(location.hash+' @'+innerWidth+' '+what)}
  const next=()=>new Promise(resolve=>requestAnimationFrame(resolve))
  const action=(key,name)=>{
    const el=get('[data-'+key+'="'+name+'"]')
    need(el&&!el.disabled&&el.getClientRects().length,'unavailable '+name)
    el.click()
  }
  const desk=name=>action('station',name)
  const assess=name=>action('quest',name)
  const submit=()=>{use.forEach((value,i)=>desk('set.'+i+'.'+value));desk('test')}
  const art=()=>get('#questPage svg[data-ink="scene"]')?.outerHTML
  const layout=async()=>{
    await next()
    need(document.documentElement.scrollWidth<=innerWidth+1,'page width')
    need(!islandMath.errors.length&&!get('#questPage .katex-error,#questPage .math-error'),'math errors')
    const surface=get('#questPage').getBoundingClientRect()
    for(const item of document.querySelectorAll('#questPage button,#questPage input,#questPage svg[data-ink]')) {
      const r=item.getBoundingClientRect()
      need(!r.width||r.left>=surface.left-1&&r.right<=surface.right+1,'clipped '+item.outerHTML.slice(0,95))
    }
  }
  route(2)
  const initial=art()
  need(initial&&!state().operation,'initial')
  await layout()
  desk('test')
  need(!state().operation&&get('[data-tile=result]').innerText,'bad setting accepted')
  desk('pin')
  const spec=site.operate.mount.spec
  const axis=use.findIndex((u,j)=>u!==(spec.controls[j].start??0))
  desk('set.'+axis+'.'+use[axis])
  need(art()!==initial,'no change in trial picture')
  desk('back')
  need(art()===initial,'restoring comparison')
  desk('pin')
  for(const _ of spec.hints)desk('cue')
  await layout()
  submit()
  need(state().operation?.solo===false&&get('[data-tile=result] .success'),'hinted trial')
  await layout()
  route(2)
  need(get('[data-tile=result] .success'),'restored success')
  desk('reset')
  submit()
  need(state().operation?.solo===true,'fresh attempt')
  let count=0
  const numeric=[]
  for (const [n,name] of [[1,'observe'],[3,'discover'],[4,'derive'],[5,'guide']]) {
    for (const [i,q] of site[name].steps.entries()) {
      route(n+'/'+(i+1))
      const key=n+'.'+i,row=state().tasks[key]
      const before=art()
      need(before&&!row.result,'initial question')
      await layout()
      if (q.options) {
        if(n===1) {
          assess('pick'+row.order.indexOf(1))
          assess('answer')
          need(row.result==='wrong'&&art()===before,'review layer leaked')
          assess('adjust')
          for(const _ of q.hints)assess('hint')
          need(art()===before,'revealed on hint')
          await layout()
        }
        assess('pick'+row.order.indexOf(0))
      } else {
        numeric.push(key)
        const field=get('#questField')
        need(Number.isFinite(numbers[key]),'missing numeric oracle '+key)
        field.value=String(numbers[key])
        field.dispatchEvent(new Event('input',{bubbles:true}))
      }
      assess('answer')
      need(row.result==='correct'&&art()!==before,'answer or worked diagram')
      await layout()
      count++
    }
  }
  need(numeric.length===Object.keys(numbers).length,'unused numeric oracle')
  return count
}
"""


def run(browser, width, ids):
    errors = []
    pg = browser.new_page(viewport={'width': width, 'height': 960}, reduced_motion='reduce')
    pg.on('pageerror', lambda error: errors.append(str(error)))
    pg.route('**/*', lambda route: local(route) if route.request.url.startswith(BASE) else route.abort())
    pg.goto(BASE + '#/quest/' + ids[0] + '/2', timeout=120000)
    pg.evaluate('()=>document.fonts.ready')
    logical = 268 if width < 400 else 540
    steps = settings = diagrams = 0
    for code in ids:
        data = pg.evaluate(AUDIT, [logical, [code]])
        assert not data['errors'], (code, logical, data['errors'][:10])
        assert data['solved'][code] == EXPECT[code][0], (code, data['solved'][code])
        _, lessons, states, figures = data['stats'][0]
        actual = pg.evaluate(INTEGRATION, [code, EXPECT[code]])
        assert actual == lessons, code
        steps += lessons
        settings += states
        diagrams += figures
    pg.close()
    assert not errors, errors[:8]
    print(f'{width}px / {len(ids)} workshops / {settings} settings / {steps} questions / {diagrams} diagrams')


def main():
    ids = [code for code in EXPECT if not sys.argv[1:] or code.startswith(tuple(sys.argv[1:]))]
    assert ids, 'No matching mechanics missions'
    with sync_playwright() as pw:
        browser = pw.chromium.launch(executable_path=os.getenv('CHROMIUM', '/usr/bin/chromium'),
                                     args=['--no-sandbox', '--disable-background-networking'])
        for width in (320, 1320):
            run(browser, width, ids)
        browser.close()


if __name__ == '__main__':
    main()
