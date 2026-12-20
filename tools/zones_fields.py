"""Check the physics workshops on local pages: models, artwork and learning flow.

Run python3 tools/zones_fields.py, optionally with skill or chapter prefixes.
LIHUAGO_RELEASE=1 exercises the corresponding bundled HTML.
"""
import os
import sys

from playwright.sync_api import sync_playwright

from exercise_all import BASE, local


# Each digit is a selector position in the displayed order. Independent of the
# meter checks below, even an accidental second solution fails the regression.
ACCEPT = {
    'P09-1': ['001', '111'], 'P09-2': ['32'], 'P09-3': ['13'],
    'P10-1': ['02'], 'P10-2': ['111'], 'P10-3': ['12'],
    'P11-1': ['121'], 'P11-2': ['11'], 'P11-3': ['121'],
    'P12-1': ['11'], 'P12-2': ['001'], 'P12-3': ['02'],
    'P13-1': ['02'], 'P13-2': ['11'],
    'P17-1': ['02'], 'P17-2': ['021'],
    'P18-1': ['011'], 'P18-2': ['012'], 'P18-3': ['111'],
    'P19-1': ['121'], 'P19-2': ['111'], 'P19-3': ['111'],
    'P20-1': ['111'], 'P20-2': ['222'],
    'P21-1': ['110'], 'P21-2': ['121'],
    'P22-1': ['221'], 'P22-2': ['111'],
    'P26-1': ['201'], 'P26-2': ['11'], 'P26-3': ['11'],
    'P27-1': ['110'], 'P27-2': ['11'],
    'P28-1': ['111'], 'P29-1': ['111'], 'P30-1': ['12'],
    'P32-1': ['11'], 'P32-2': ['111'], 'P33-2': ['111'],
}


# Compute expected readouts from each workshop's physical data, including
# off-target positions. Work in display units and allow half a final place.
MODEL = r"""([id,accepted])=>{
  const site=islandMissions[id]
  const w=site.operate.mount.spec
  const need=(ok,msg)=>{if(!ok)throw Error(id+' '+msg)}
  const all=w.controls.reduce((vs,c)=>vs.flatMap(v=>c.labels.map((_,j)=>[...v,j])),[[]])
  const marks=new Map()
  function readings(v,rows){
    const [a,b,c]=v
    const text=i=>String(rows[i][1])
    const val=i=>parseFloat(text(i).replace('−','-').replace('$',''))
    const test=(ok,where)=>need(ok,v.join('')+' '+where)
    const eq=(i,n,places=2)=>test(Math.abs(val(i)-n)<=.500001*10**-places,
      rows[i][0]+' read '+text(i)+' expected '+n)
    const is=(i,msg)=>test(text(i)===msg,rows[i][0]+' read '+text(i)+' expected '+msg)
    switch(id){
      case 'P09-1':
        is(0,a===b?'乙 → 甲':'甲 → 乙')
        eq(1,0)
        break
      case 'P09-2':
        eq(0,9e-3*[1,1,2,4][a]/(.30+.15*b)**2,3)
        eq(1,.1)
        break
      case 'P09-3': {
        const q=[-5,3,4,5][b]
        eq(0,3-q*[-.6,.6,.8][a])
        eq(1,4-q*(a===2?.6:.8))
        break
      }
      case 'P10-1':
        eq(0,[-6,0,0][b])
        eq(1,[12,6,-6][b])
        break
      case 'P10-2': {
        const C=40*(1-b/4)*2**c
        eq(0,a?360:9*C)
        eq(1,a?360/C:9)
        break
      }
      case 'P10-3': {
        const y=3*[-30,15,30,45][b]/[60,90,120][a]
        if(Math.abs(y)>=1.5){
          is(0,y>0?'碰上板':'碰下板')
          is(1,'无出射点')
        }else{
          is(0,'穿出')
          eq(1,y)
        }
        break
      }
      case 'P11-1':
        eq(0,(c+1)/2)
        eq(1,[.25,.5,.8][a]*(1+b)/(1+c),3)
        break
      case 'P11-2': {
        const r=[10,12,20,60][b]
        eq(0,a?8*r/(60+r):8,3)
        eq(1,a?480/(60+r):8,3)
        break
      }
      case 'P11-3':
        is(0,c?'满偏':'满偏的 80%')
        eq(1,100/((c?1:1.25)+(a?1200:800)/(20*10**b)),1)
        break
      case 'P12-1':
        eq(0,(10+2*a)*(2+2*b))
        eq(1,(2+2*b)**2)
        break
      case 'P12-2': {
        const A=2+2*a,B=[3,8,12][b],R=c?A+B:A*B/(A+B)
        eq(0,12/(3+R),3)
        eq(1,12*R/(3+R),3)
        break
      }
      case 'P12-3':
        for(const [i,R]of [[0,[14,9,5][a]],[1,[9,5,4,2][b]]]){
          eq(i,3/(1+R))
          test(Math.abs(parseFloat(text(i).split('·')[1])-3*R/(1+R))<.00501,'terminal voltage')
        }
        break
      case 'P13-1':
        eq(0,[.4,.2,0][a])
        eq(1,[.2,0,-.2,-.4][b])
        break
      case 'P13-2':
        eq(0,3000/(440+110*a),3)
        eq(1,1.98e3*(.8+.2*b)/(440+110*a))
        break
      case 'P17-1':
        eq(0,Math.asin([.6,2/3,.8,Math.sqrt(3)/2][b])*180/Math.PI)
        eq(1,Math.asin([1,1.2,4/3][a]/1.5)*180/Math.PI)
        break
      case 'P17-2':
        eq(0,[100,50,0][a])
        if(a===2)is(1,'无光')
        else eq(1,.56*(1+.2*c)/(.20+.04*b),3)
        break
      case 'P18-1': {
        const F=.2*[3,3.75,5][c]
        eq(0,F)
        eq(1,1+(a?-1:1)*F*[0,.6,.8][b])
        break
      }
      case 'P18-2': {
        // A top/bottom hit can precede the far wall. Use the chord
        // lengths rather than the trajectory parameter in the renderer.
        const B=[.4,.5,.8][b],r=10*(1.2+.4*c)/B
        const y=r>=30-1e-8?r-Math.sqrt(r*r-24*24):12
        const angle=2*Math.asin(Math.sqrt(y/(2*r)))
        eq(0,r)
        eq(1,100*angle/B,1)
        break
      }
      case 'P18-3':
        is(0,['向上','为零','向下'][a])
        if(a===1)eq(1,3/[.25,.30,.50][c])
        else is(1,'未开闸')
        break
      case 'P19-1':
        eq(0,5*(2+2**a)/[20,30,60][c],3)
        eq(1,5*(2**a+2-b)/40,3)
        break
      case 'P19-2': {
        const BL=.4+.2*b,k=BL**2/[.4,.9,1.6][c]
        eq(0,a?.8/k*(1-Math.exp(-5*k)):4,3)
        if(a)eq(1,.8/BL,3)
        else is(1,'不能稳定')
        break
      }
      case 'P19-3':
        eq(0,20*(1+a)/2**b)
        eq(1,3*(1+a)/2**b)
        break
      case 'P20-1':
        eq(0,20*(1+a)*(1+c))
        eq(1,-10*(1+b)*(5-c))
        eq(2,10*(5-c))
        break
      case 'P20-2': {
        const from=36*[3,4,7][a],n=[4,5,10][b]
        const R=12*n*n/(c+1),I=from/(20+R)
        eq(0,from)
        eq(1,from-20*I)
        eq(2,I*R/n)
        break
      }
      case 'P21-1':
        eq(0,2*Math.PI*Math.sqrt(250*2**(a+b)))
        eq(1,36*2**b)
        break
      case 'P21-2':
        eq(0,150/Math.sqrt([16,25,100][a]))
        eq(1,[33,63,65][c])
        break
      case 'P22-1':
        for(const [i,force]of [0,20,10+2*c].entries()){
          const U=(.4+.08*force-[0,.2,.4,.5][a])*[2,2.5,3,4][b]
          eq(i,Math.min(5,Math.max(0,U)))
        }
        break
      case 'P22-2':
        for(const [i,R]of [9,18,4].entries()){
          const fixed=3*(b+1)
          eq(i,8*(a?R:fixed)/(R+fixed))
        }
        break
      case 'P26-1': {
        is(0,['未激发','−2 eV','−1 eV','电离'][a])
        let e=[3.5,6,7,8.5][a],steps=0
        for(const delta of [[1,3,4][b],[3,6,7][c]]){
          if(![3,6,7].includes(e)||![0,3,6].includes(e-delta))break
          e-=delta
          steps++
        }
        eq(1,steps)
        break
      }
      case 'P26-2':
        for(const [i,E]of [2,2.8,3.2].entries()){
          const K=E-[1.8,2.4,3.4][a]
          if(K<0)is(i,'无逸出')
          else eq(i,K)
        }
        break
      case 'P26-3': {
        const lambda=1.23/Math.sqrt([400,900,1600][a]),x=lambda*[64,120,180][b]
        eq(0,lambda,5)
        eq(1,x/.40)
        eq(2,x/.25)
        break
      }
      case 'P27-1':
        for(let i=0;i<3;i++){
          const q=2**(i*(1+c))
          eq(i,12+(48+16*a)/(q*q)+(24+16*b)/q)
        }
        break
      case 'P27-2':
        eq(0,[120.46,155.92,188.94][a])
        eq(1,[127.62,160.64,198.26][b])
        if(a===b)eq(2,[7.16,4.72,9.32][a])
        else is(2,'先配平')
        break
      case 'P28-1':
        eq(0,[4.8,7.2,8.4][a])
        eq(1,4*(a+2))
        eq(2,[3.5,5,3].filter((p,i)=>1+(b===i?2+a:0)+(i===2-c?0:2)>p).length)
        break
      case 'P29-1':
        for(const [i,t]of [4.5,16.5,[10.1,10.9,10.5][c]].entries())
          eq(i,[.72,.75,.8][a]*(t-.5*b),3)
        break
      case 'P30-1': {
        const L=240+a*120,beta=[.5,.6,.8][b],length=L*Math.sqrt(1-beta**2)
        eq(0,L/150)
        eq(1,length)
        eq(2,length/(300*(1-beta))+length/(300*(1+beta)))
        break
      }
      case 'P32-1': {
        const r=.025*(a+1)
        eq(0,1+a)
        eq(1,100*r)
        if(a===0){
          is(2,'未抵屏')
          is(3,'折回')
        }else{
          const dx=Math.sqrt(r*r-.03*.03),dt=.06/(4e6*dx)
          const end=120000-1.6e11*(b+1)*dt
          eq(2,100*(r-dx+(120000+end)*dt/2),3)
          is(3,Math.abs(end)<1e-6?'水平向右':end>0?'斜向右上':'斜向右下')
        }
        break
      }
      case 'P32-2': {
        const m=.2+.1*a,u=[3,4,6][b],R=[.3,.4,.6][c]
        const common=(m*u-1.2)/(m+.4),heat=1.8+m*u*u/2-(m+.4)*common**2/2
        eq(0,common)
        eq(1,m*(u-common)*R/.16)
        eq(2,heat*.2/R)
        eq(3,heat)
        break
      }
      case 'P33-2': {
        const E=[5,6,7.5][a],r=[20,30,25][b],load=[50,75,100][c]
        const I=E/(load+r*(1+load/150))
        eq(0,150*E/(150+r),3)
        eq(1,.01/(1/r+1/150),3)
        eq(2,I*1000)
        break
      }
      default: throw Error('missing meter check '+id)
    }
  }


  const alt=document.createElement('div')
  alt.style='width:300px;position:absolute;visibility:hidden;top:0;left:0'
  document.body.append(alt)
  function draw(raw,where){
    need(raw&&!/NaN|Infinity|undefined/.test(raw),'bad diagram '+where)
    alt.innerHTML=pixelFigures.transform(raw)
    const svg=alt.querySelector('svg[role=img]')
    need(svg?.getAttribute('aria-label')&&svg.querySelector('title'),'missing name '+where)
    const frame=svg.getBoundingClientRect(),seen=[]
    for(const n of svg.querySelectorAll('text')){
      const b=n.getBoundingClientRect(),msg=n.textContent
      need(b.left>=frame.left-1&&b.right<=frame.right+1&&b.top>=frame.top-1&&
           b.bottom<=frame.bottom+1,'out of frame '+where+' '+msg)
      for(const [caption,a]of seen){
        const dx=Math.min(a.right,b.right)-Math.max(a.left,b.left)
        const dy=Math.min(a.bottom,b.bottom)-Math.max(a.top,b.top)
        need(dx<=1||dy<=1,'overlap '+where+' '+caption+' / '+msg)
      }
      seen.push([msg,b])
    }
    svg.querySelectorAll('text,title').forEach(n=>n.remove())
    return svg.innerHTML
  }
  const strings=new Set()
  function collect(x){
    if(typeof x==='string')strings.add(x)
    else if(x&&typeof x==='object')Object.values(x).forEach(collect)
  }
  const wins=[]
  collect(w)
  collect(site)
  for(const v of all){
    const pos=v.join(''),result=w.check(v),rows=w.meters(v)
    readings(v,rows)
    collect(rows)
    need(rows.every(([,amount])=>!/[+−]0(?:$|[^\d.])/.test(String(amount))),'signed zero '+pos)
    if(result===true){
      wins.push(pos)
      collect(typeof w.pass==='function'?w.pass(v):w.pass)
      draw(w.picture(v,true),'accepted '+pos)
    }else{
      need(typeof result==='string'&&result.length>4,'feedback '+pos)
      collect(result)
    }
    const art=draw(w.picture(v,false),pos)
    for(let k=0;k<v.length;k++){
      if(!v[k])continue
      const u=v.slice()
      u[k]--
      need(marks.get(u.join(''))!==art,'selector '+k+' changed text only at '+pos)
    }
    marks.set(pos,art)
  }
  need(wins.join('/')===accepted.join('/'),'unexpected solutions '+wins)
  let steps=0
  for(const key of ['observe','discover','derive','guide']){
    const block=site[key]
    for(const [i,item]of block.steps.entries()){
      steps++
      const prefix=key+'/'+i
      need(item.why&&item.hints.length>=2&&item.feedback,'teaching support '+prefix)
      if(item.options)need(item.options.length===item.feedback.length,'distractors '+prefix)
      else need(Number.isFinite(item.answer)&&typeof item.unit==='string','number '+prefix)
      const before=block.figure(i,false),after=block.figure(i,true)
      need(before!==after,'no reveal '+prefix)
      draw(before,prefix+' question')
      draw(after,prefix+' review')
    }
  }
  for(const s of strings){
    const fields=s.split('$')
    need(fields.length%2===1,'unpaired math '+s)
    for(let k=1;k<fields.length;k+=2)
      katex.renderToString(fields[k],{throwOnError:true,strict:'error'})
  }
  alt.remove()
  return [all.length,steps]
}"""


# Exercise both a first independent run and a run after requesting help.
# Each approach should survive the next visit to the station.
STATION = r"""([id,solution,hinted])=>{
  const spec=islandMissions[id].operate.mount.spec
  const need=(ok,msg)=>{if(!ok)throw Error(id+' '+msg)}
  const q=s=>document.querySelector(s)
  const station=key=>q('[data-station="'+key+'"]')
  const click=k=>{
    const el=station(k)
    need(el&&!el.disabled,'missing '+k)
    el.click()
  }
  const set=v=>[...v].forEach((n,i)=>click('set.'+i+'.'+n))
  const read=()=>[...document.querySelectorAll('[data-axis]')].map(row=>
    [...row.children].findIndex(n=>n.getAttribute('aria-pressed')==='true')).join('')
  const check=()=>{
    need(document.documentElement.scrollWidth<=innerWidth+1,'page overflow '+innerWidth)
    need(!islandMath.errors.length&&!q('.katex-error'),'formula')
  }
  jump('quest/'+id+'/2')
  check()
  const initial=read()
  need(initial===spec.controls.map(c=>c.start).join('')&&initial!==solution,'initial state')
  click('test')
  need(q('[data-tile=result] .rethink')&&!q('#questExit .done'),'invalid accepted')
  if(hinted){
    for(const hint of spec.hints){
      click('cue')
      need(islandMath.source(q('[data-tile=hints]')).includes(hint),'hint order')
    }
  }
  click('pin')
  set(solution)
  need(q('.station-diff .changed')&&read()===solution,'pinned comparison')
  check()
  click('back')
  need(read()===initial,'restore')
  set(solution)
  click('test')
  const data=db.voyages[id]
  need(q('[data-tile=result] .success')&&q('#questExit .done'),'solution rejected')
  need(data.operation.solo===!hinted&&data.controls.done,'assistance')
  check()
  jump('quest/'+id+'/1/1')
  jump('quest/'+id+'/2')
  need(read()===solution&&station('test').disabled,'revisit')
  check()
}"""


# The correct option is shuffled. Use its current on-screen position.
LESSONS = r"""id=>{
  const site=islandMissions[id]
  let visited=0
  for(const phase of [1,3,4,5]){
    const block=site[tripKeys[phase]]
    for(const [i,step]of block.steps.entries()){
      const path='quest/'+id+'/'+phase+'/'+(i+1)
      jump(path)
      const need=(ok,msg)=>{if(!ok)throw Error(path+' '+msg)}
      const q=s=>document.querySelector(s)
      const row=tripTask(bySkill[id],phase,i)
      const press=k=>{
        const n=q('[data-quest="'+k+'"]')
        need(n&&!n.disabled,'button '+k)
        n.click()
      }
      const answer=wrong=>{
        if(step.options)press('pick'+row.order.indexOf(wrong?1:0))
        else{
          const n=q('#questField')
          n.value=wrong?'999999999':String(step.answer)
          n.dispatchEvent(new Event('input',{bubbles:true}))
        }
        press('answer')
      }
      const view=()=>q('.quest-illustration svg[role=img]').innerHTML
      const before=view()
      need(islandMath.source(q('#questPrompt'))===step.prompt&&!q('#questFeedback'),'prompt')
      if(phase===1){
        answer(true)
        need(view()===before&&row.result==='wrong'&&!row.passed,'answer leaked')
        press('adjust')
        press('hint')
        need(islandMath.source(q('#questHints')).includes(step.hints[0]),'hint')
        answer(false)
        need(row.passed&&!row.solo,'guided')
        press('retry')
        need(view()===before,'retry')
      }
      answer(false)
      need(row.solo&&row.passed&&view()!==before,'grade and reveal')
      need(islandMath.source(q('#questFeedback')).includes(step.why),'missing explanation')
      need(!islandMath.errors.length&&!q('.katex-error'),'math')
      need(document.documentElement.scrollWidth<=innerWidth+1,'page overflow')
      visited++
    }
  }
  return visited
}"""


def main():
    selected = {k: v for k, v in ACCEPT.items()
                if not sys.argv[1:] or k.startswith(tuple(sys.argv[1:]))}
    if not selected:
        raise SystemExit('No matching skill')
    counts = {}
    errors = []
    with sync_playwright() as pw:
        browser = pw.chromium.launch(executable_path=os.getenv('CHROMIUM', '/usr/bin/chromium'))
        for width in (320, 1160):
            page = browser.new_page(viewport={'width': width, 'height': 925}, reduced_motion='reduce')
            page.route(BASE + '**', local)
            page.on('pageerror', lambda error: errors.append(str(error)))
            page.goto(BASE + '#/quest/' + next(iter(selected)) + '/2', timeout=90000)
            page.evaluate('document.fonts.ready')
            for skill, solutions in selected.items():
                if width == 320:
                    counts[skill] = page.evaluate(MODEL, [skill, solutions])
                page.evaluate(STATION, [skill, solutions[0 if width == 320 else -1], width == 320])
                if width == 320:
                    assert page.evaluate(LESSONS, skill) == counts[skill][1]
                assert not errors, errors[:2]
            page.close()
        browser.close()
    total, steps = map(sum, zip(*counts.values()))
    print(f'{len(counts)} physics workshops, {total} control settings, {steps} learning steps OK.')


if __name__ == '__main__':
    main()
