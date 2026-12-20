"""Validate the structure, equilibrium and thermal study stations in Chromium.

Run python3 tools/zones_structure.py with optional chapter prefixes (e.g. C10).
Set LIHUAGO_RELEASE=1 to check an already prepared release instead of dev.html.
All browser requests use local fixtures. The views, controls and explanations
are checked independently of the shared exam and progress tests.
"""
import math
import os
import sys

from playwright.sync_api import sync_playwright

from exercise_all import BASE, local


# Independent control solutions, followed by the numeric prompts in lesson
# order. The apparatus itself never stores or consumes these expected answers.
CASES = {
    'C10-1': ([1, 1, 1], [10, 1, .12, .006]),
    'C10-3': ([1, 4], [4, 16, 2.5, 2]),
    'C10-4': ([2, 2], [-21.6, -2.4, 1.5]),
    'C11-1': ([1, 3], [2.2, 2, 2, 6, 5.9]),
    'C11-2': ([1, 1], [1, 8, 2]),
    'C11-3': ([2, 3], [.12, .006]),
    'C11-4': ([2, 5], [15, 5, 18.4, .092]),
    'C11-5': ([2, 1], [5, 1, .05]),
    'C13-1': ([2, 0, 2], [6, 3, 29, 1]),
    'C13-2': ([2, 2], [3471, 2, 1735, 1]),
    'C14-1': ([2, 1, 1], [18, 1, 8, 1]),
    'C14-2': ([2, 2, 1], [4, 7, 2, 2, 11]),
    'C14-3': ([1, 1, 1], [1, .30, 97]),
    'C15-1': ([1, 1, 1], [48, 16, 3]),
    'C15-2': ([2, 2], [3, 1.5, 3, 10, 1]),
    'C15-3': ([1, 1, 2], [6, 24, 4, 3, 5, 3, 6.19]),
    'C15-4': ([2, 1, 1], [1, 52.4, 346.4, 156.4, 69.9]),
    'C15-5': ([1, 2, 2], [4, -2, 2, .8, 2, 5]),
    'C26-1': ([2, 2, 1], [35, 7, 20, 3.3, 1.95, 2.5, .10]),
    'C26-2': ([1, 2, 4], [1, .50, .2, .6, 1, 4]),
    'P23-1': ([4, 1, 1], [3.5, 2.5, 60, 1.5]),
    'P23-2': ([1, 2, 2], [5, 40, 1.25, 1.2, 2.5, .50]),
    'P24-1': ([2, 1, 1], [250, 2.8, 180, 225, 3.75, 16]),
    'P24-2': ([1, 1, 3], [110, 360, 121, 27.5, 120, 300, 12, 12]),
    'P24-3': ([1, 1], [1, 30, 12, 1.8, .03, 96]),
    'P25-1': ([3, 0, 1], [50, 120, -120, 150, 400, 2.75, 330]),
    'P25-2': ([3, 2, 1], [50, 20, 420, 240, 3, 166, 40]),
}


def close(actual, expected, digits=2):
    number = float(str(actual).split(' ')[0].rstrip('%').replace('−', '-'))
    assert abs(number - expected) <= .5001 * 10 ** (-digits), (actual, expected)


def scientific(value):
    factor, exponent = value.split('×10')
    n = int(exponent.translate(str.maketrans('⁰¹²³⁴⁵⁶⁷⁸⁹⁻', '0123456789-')))
    return float(factor)*10**n


def acid_ph(acid, sodium, ka, kw=1e-14):
    # Find the one positive root of the charge-balance cubic in [H⁺].
    left, right = 0., 1.
    for _ in range(100):
        x = (left+right)/2
        residual = x**3+(ka+sodium)*x*x+(ka*(sodium-acid)-kw)*x-kw*ka
        if residual > 0:
            right = x
        else:
            left = x
    return -math.log10(x)


def validate(skill, v, meters):
    """Cross-check live readings, not only the final selector positions."""
    if skill == 'C10-1':
        a, b, water = 2 + v[0]*2, 2 + v[1]*2, 2*v[2]
        volume = a + b + water
        ca, cb = .1*a/volume, .1*b/volume
        close(meters[0], ca*1000, 1)
        close(meters[1], cb*1000, 1)
        close(meters[2], 25000*ca*cb**2)
        close(meters[3], .8)
    elif skill == 'C10-3':
        total = 4 + [0, 1, 2, 3, 4, 6][v[1]]
        pressure = 8 if v[0] else 2*total
        close(meters[0], total*2/pressure)
        for i, moles in enumerate([1, 1, 2]):
            close(meters[i+1], pressure*moles/total)
    elif skill == 'C10-4':
        t = 320 + 20*v[0]
        ratio = math.exp((60*t - 24000)/(8.314*t))
        limit = 1/(1 + ratio)
        k = .03*(1 + v[1])*math.exp(50000*(t-360)/(8.314*t*360))
        close(meters[0], 100*limit*(1-math.exp(-20*k/limit)), 1)
        close(meters[1], 100*limit, 1)

    elif skill == 'C11-1':
        volume = [25, 50, 75, 100, 150, 200][v[1]]
        units = 110*(v[0]+1)
        total = units/volume  # mmol/L
        h = (math.sqrt(.02**2+4*.02*total)-.02)/2
        for value, expected, digits in zip(meters, [units, 100*h/total, h, h*volume], [0, 2, 3, 2]):
            close(value, expected, digits)
    elif skill == 'C11-2':
        hot, salt = v
        kw = [1e-14, 1e-13][hot]
        neutral = (14-hot)/2
        ph = neutral if salt == 0 else acid_ph(.01, .01 if salt < 3 else 0,
                                               [0, 1e-5, 1e-7, kw/1.8e-5][salt], kw)
        close(meters[0], neutral)
        close(meters[1], ph)
        for mark, expected in zip(meters[2:], [10**(-ph), kw*10**ph]):
            assert math.isclose(scientific(mark), expected, rel_tol=.0051)
    elif skill == 'C11-3':
        acid, dianion = .2*(1+v[0]), .2*(4+v[1])
        close(meters[0], acid+2+dianion)
        close(meters[1], 2.2+2*dianion)
    elif skill == 'C11-4':
        def curve(volume):
            return acid_ph(1.2/(15+volume), .1*volume/(15+volume), 1e-5)
        close(meters[0], curve([0, 2, 6, 10, 11.95, 12, 12.05, 14][v[1]]))
        assert meters[1] == ['3.1～4.4', '4.4～6.2', '8.2～10.0'][v[0]]
        close(meters[2], curve(11.95))
        close(meters[3], curve(12.05))
    elif skill == 'C11-5':
        hydroxide = 10**(v[0]-11)
        x, y = min(.01, 1e-32/hydroxide**3), min(.001, 1e-19/hydroxide**2)
        for mark, expected in zip(meters, [x, y, hydroxide]):
            assert math.isclose(scientific(mark), expected)
        assert meters[3] == ['无', '无', '仅 X(OH)₃', '仅 X(OH)₃', '两种沉淀'][v[0]]

    elif skill == 'C13-1':
        d, outer, policy = v[0]+5, v[1], v[2]
        occupied = [(d+1)//2, 5, 5, min(5, d-1)][policy]
        singles = 2*occupied-d + int(outer == 1)
        for reading, expected in zip(meters, [18+d+outer, 9-d-outer, occupied, singles]):
            close(reading, expected, 0)
    elif skill == 'C13-2':
        sample, end = v
        # RSC Periodic Table: Si, Na, Al, Mg. Round each before adding.
        levels = [round(x) for x in [
            [786.518, 1577.134, 3231.585, 4355.523, 16090.571],
            [495.845, 4562.444, 6910.28, 9543.36, 13353.6],
            [577.539, 1816.679, 2744.781, 11577.469, 14841.857],
            [737.75, 1450.683, 7732.692, 10542.519, 13630.48],
        ][sample]]
        expected = [end+1, levels[end], sum(levels[:end+1]), levels[end+1]]
        for reading, number in zip(meters, expected):
            close(reading, number, 0)

    elif skill == 'C14-1':
        valence, n, lp = 3+v[0], 2+v[1], v[2]
        expected = [valence+7*n, 8*n+2*lp, 2*(n+lp), n+lp]
        for reading, number in zip(meters, expected):
            close(reading, number, 0)
    elif skill == 'C14-2':
        left, right, up = v
        atoms = 2+[4, 5, 3][left]+[4, 5, 7][right]+[1, 2, 4][up]
        hydrogen = 1+[3, 3, 1][left]+[3, 3, 5][right]+[0, 1, 3][up]
        expected = [atoms, hydrogen, (left == 1)+(right == 1), int(left == 2)]
        for reading, number in zip(meters, expected):
            close(reading, number, 0)
    elif skill == 'C14-3':
        index, row, turn = v
        assert meters[0] == ['O', 'N', 'O', 'H'][index]
        # Use the cosine rule on the triangle O-H-X.
        dy, angle = 28*(1-row), math.radians(35*(turn-1))
        hx = math.hypot(112-32*math.cos(angle), dy-32*math.sin(angle))
        cos = (32**2+hx**2-112**2-dy**2)/(64*hx)
        close(meters[1].rstrip('°'), math.degrees(math.acos(max(-1, min(1, cos)))), 1)

    elif skill == 'C15-1':
        kind, melt, wire = v
        conducts = kind == 0 or (melt and kind == 1)
        assert meters[0] == ['规则排列', '无固定格点'][melt]
        assert meters[1] == ['无', '向左', '向右'][wire]
        assert meters[2] == ('亮' if wire and conducts else '灭')
    elif skill == 'C15-2':
        y, oxygen = v
        close(meters[2], y, 0)
        close(meters[3], 4-oxygen, 0)
    elif skill == 'C15-3':
        kind, size, vacancies = v
        a = 20*(14+size)
        filled = 1-[0, .005, .01, .02][vacancies]
        n = [1, 2, 4][kind]*filled
        close(meters[0], a/5, 1)
        close(meters[1], n, 3)
        close(meters[2], n*9, 3)
        close(meters[3], a**3/1e7, 4)
    elif skill == 'C15-4':
        kind, axis, size = v
        length = math.hypot(*([400]*(axis+1)))
        n = 2 if (kind, axis) in [(1, 2), (2, 1)] else 1
        close(meters[0], [1, 2, 4][kind], 0)
        close(meters[1], length, 1)
        close(meters[2], length/n, 1)
        close(meters[3], math.hypot(*([200]*(size+1))), 1)
    elif skill == 'C15-5':
        en, nh3, cl = v
        for value, expected in zip(meters, [en+nh3+cl, 2*en+nh3+cl, 3, -cl]):
            close(value.replace('＋', '+'), expected, 0)

    elif skill == 'C26-1':
        sr, ferric_high, vacancies = v
        for reading, n in zip(meters, [10 - 2*sr, 10 - ferric_high, 30 - vacancies]):
            close(reading, n, 0)
    elif skill == 'C26-2':
        level, acid, separator = v
        a, b, k = acid+1, 5-acid, 2**(3-level)

        def equil(d):
            lo, hi = d, min(a, b)
            for _ in range(100):
                x = (lo+hi)/2
                if x*(x-d) > k*(a-x)*(b-x):
                    hi = x
                else:
                    lo = x
            return (lo+hi)/2

        first = equil(0)
        lost = first*separator/4
        last = equil(lost)
        for reading, amount in zip(meters[:3], [first, lost, a-last]):
            close(reading, amount, 3)
        close(meters[3], [75, 50, 40][level], 0)

    elif skill == 'P23-1':
        start, end, reference = v
        for n, pos in zip(meters, [start, end]):
            u = [1, -3, -4, -3.5, -2, -.5][pos]+4*reference
            close(n, u, 1)
    elif skill == 'P23-2':
        dose, time, method = v
        close(meters[0], 1/125, 3)
        close(meters[1], (dose+1)*.0002/125*1e6, 1)
        for mark in meters[2:]:
            n = int(mark.split()[0])
            assert 0 < n < 80
        if time == 2:
            # Independently counted complete, intersecting and majority cells.
            covered = [[7, 25, 16], [21, 45, 32], [32, 64, 48]][dose][method]
            close(meters[2], covered, 0)
            assert meters[2] == meters[3]

    elif skill == 'P24-1':
        fill, level, cool = v
        t = [294, 285, 282, 279][level] if cool else 300
        depth = 5*(level+1)
        p = 1e5 + 1000*10*depth
        volume = (4+fill)*1e5/p*t/300
        close(meters[0], p/1e3-100)
        close(meters[1], t, 0)
        close(meters[2], volume, 3)
    elif skill == 'P24-2':
        mass, height, temp = v
        force = 10*(2+2*mass)
        p = 100+force/.002/1e3
        initial = 1800/p
        limit = 17+height
        T = 330+30*temp
        touch = 300*limit/initial
        close(meters[0], initial)
        close(meters[1], limit if T>=touch else initial*T/300)
        close(meters[2], p)
        close(meters[3], p*T/touch if T>=touch else p)
    elif skill == 'P24-3':
        tube, coating = v
        radius = .0002+.0001*tube
        factor = math.cos(math.radians([0, 60, 90, 120][coating]))
        height = .060*factor*2/(1000*10*radius)
        close(meters[0], 1000*height, 1)
        close(meters[1], 1000*radius, 2)
        close(meters[2], factor, 1)

    elif skill == 'P25-1':
        size, pressure, route = v
        V, p = [1, 1.5, 2.5, 3][size], [60, 80, 120, 150][pressure]
        average = [p, (p+100)/2, 100][route]
        close(meters[0], 300*(p*V/200))
        close(meters[1], average*(V-2))
    elif skill == 'P25-2':
        pressure, size, rate = v
        p, V = 140+20*pressure, 1.5+.50*size
        # Heat and work for each leg, calculated from the two endpoints.
        path = [[1, 100], [1, p], [V, p], [V, 100], [1, 100]]
        heat = []
        for (a,b), (c,d) in zip(path, path[1:]):
            heat.append(1.5*(c*d-a*b) + (b+d)/2*(c-a))
        close(meters[0], sum(heat[:2]))
        close(meters[1], -sum(heat[2:]))
        close(meters[2], rate+1, 0)


INSPECT = r"""id=>{
  const fail=msg=>{throw Error(id+' '+msg)}
  const site=islandMissions[id],spec=site?.operate.mount.spec
  if(!spec)fail('missing workshop')
  const pictures=[],texts=new Set(),numbers=[],trials=[],views=new Set()
  const add=(...items)=>items.flat(Infinity).forEach(a=>{
    if(typeof a==='string'&&a.includes('$'))texts.add(a)
  })
  let steps=0
  for(const stage of ['observe','discover','derive','guide']){
    const block=site[stage]
    add(block.title,block.lead)
    for(const [i,task] of block.steps.entries()){
      steps++
      if(!task.why||task.hints?.length<2||!task.feedback)fail(stage+' '+i+' guidance')
      if(task.options){
        if(task.options.length<3||task.feedback.length!==task.options.length||
           new Set(task.options).size!==task.options.length)fail('options '+stage+' '+i)
      }else numbers.push(task.answer)
      add(task.prompt,task.unit,task.options,task.feedback,task.hints,task.why)
      for(const d of [false,true])pictures.push([stage+i+' '+d,block.figure(i,d)])
    }
  }
  if(steps<6)fail('too few steps')
  const options=spec.controls.map(k=>k.labels)
  add(site.operate.lead,spec.goal,spec.hints,options,spec.controls.map(k=>k.name))
  const initial=spec.controls.map(k=>k.start??0)
  if(spec.check(initial)===true)fail('initially solved')
  const vectors=options.reduce((prev,opt)=>prev.flatMap(p=>opt.map((_,k)=>p.concat(k))),[[]])
  for(const v of vectors){
    const response=spec.check(v),picture=spec.picture(v,false),meter=spec.meters?.(v)||[]
    if(typeof response!=='string'&&response!==true||!response)fail('no evaluation '+v)
    if(views.has(picture))fail('control settings indistinguishable '+v)
    views.add(picture)
    pictures.push([v.toString(),picture])
    if(response===true){
      const reason=typeof spec.pass==='function'?spec.pass(v):spec.pass
      if(!reason||reason.length>120)fail('completion note '+v)
      add(reason)
      pictures.push(['success '+v,spec.picture(v,true)])
    }
    add(response,meter)
    trials.push([v,response===true,meter.map(entry=>entry[1])])
  }

  const frame=document.createElement('div')
  frame.style='position:absolute;top:0;left:0;visibility:hidden;'
  document.body.append(frame)
  frame.innerHTML=pictures.map(([,html])=>'<section>'+html+'</section>').join('')
  if(/NaN|Infinity|undefined/.test(frame.innerHTML))fail('invalid geometry')
  for(const w of [268,540]){
    frame.style.width=w+'px'
    for(const [j,item] of [...frame.children].entries()){
      const where=pictures[j][0]+' @ '+w+'px'
      const svg=item.querySelector('svg[data-ink]')
      if(!svg?.getAttribute('aria-label'))fail('missing diagram '+where)
      if(w===268 && /^\d/.test(where)){
        const [a,b,c]=pictures[j][0].split(',').map(Number)
        const marked=prop=>[...svg.querySelectorAll('['+prop+']')]
        if(id==='C15-1'){
          const field=[0,-1,1][c]
          for(const [name,count,drift] of [
            ['electron',a===0?8:0,-field],
            ['cation',a===1?4:0,field*b],['anion',a===1?4:0,-field*b],
          ]){
            const prop='data-drift-'+name,particles=marked(prop)
            if(particles.length!==count||particles.some(p=>+p.getAttribute(prop)!==drift))
              fail('charge transport '+where)
          }
        }
        if(id==='C15-2'){
          const inner=marked('data-interior').map(pt=>pt.dataset.interior)
          if(svg.querySelectorAll('[data-site="0"]').length!==8 ||
             svg.querySelectorAll('[data-site="2"]').length!==6 ||
             new Set(inner).size!==8)fail('fluorite lattice '+where)
          for(const p of inner)for(const u of p.split(' ')){
            if(Math.abs(+u-.5)!==.25)fail('tetrahedral site '+where)
          }
          const [y,o]=marked('data-active').map(el=>el.dataset.active/el.dataset.slots)
          if(Math.abs(y-a/12)>1e-6||Math.abs(o-(44+b)/48)>1e-6)fail('occupancy '+where)
        }
        if(id==='C15-3'||id==='C15-4'){
          const z=marked('data-site').reduce((sum,e)=>sum+2**(e.dataset.site-3),0)
          if(z!==2**a)fail('population '+where)
        }
        if(id==='C15-4'){
          const pts=marked('data-ball-x'),n=(a===1&&b===2||a===2&&b===1)?2:1
          if(pts.length!==n+1)fail('scan line '+where)
          for(let k=1;k<pts.length;k++){
            const dx=pts[k].dataset.ballX-pts[k-1].dataset.ballX
            const radii=+pts[k].dataset.ballRadius + +pts[k-1].dataset.ballRadius
            if(Math.abs(dx/radii-2*Math.sqrt((b+1)/(c+1))/n)>1e-6)fail('tangency '+where)
          }
        }
        if(id==='C15-5'){
          const donors=marked('data-donor').map(e=>e.dataset.donor)
          if(marked('data-chelate').length!==a || donors.filter(t=>t==='en').length!==2*a ||
            donors.length!==Math.min(6,2*a+b+c))fail('coordination '+where)
        }
        if(id==='P23-1'){
          const pts=marked('data-stop')
          if(pts.length!==2)fail('probe count '+where)
          const values=pts.map((pt,j)=>{
            const x=+pt.dataset.distance,s=[a,b][j]
            if(Math.sign(x-1)!==Math.sign(s-2))fail('force direction '+where)
            const u=4*(x**-12-2*x**-6+c)
            const reading=+spec.meters([a,b,c])[j][1].split(' ')[0].replace('−','-')
            if(Math.abs(u-reading)>1e-6)fail('intermolecular potential '+where)
            return u
          })
          if((spec.check([a,b,c])===true)!==(a>2&&b<2&&values[1]>0&&
              Math.abs(values[0]-values[1]-1)<1e-6))fail('work '+where)
        }
        if(id==='P23-2'){
          const dots=marked('data-square'),filled=marked('data-film-area')[0]
          const set=new Set(dots.map(x=>x.dataset.square))
          if(set.size!==dots.length||dots.length!==parseInt(spec.meters([a,b,c])[2][1]))
            fail('cell markers '+where)
          for(const dot of dots){
            const frac=+dot.dataset.fraction
            if(frac<=[1-1e-8,1e-8,.5][c]||frac>1+1e-8)fail('edge rule '+where)
          }
          const s=+filled.dataset.filmArea
          if(Math.abs(s-16*(a+1)*[.55,.8,1][b])>1e-8)fail('film area '+where)
          // Independent shoelace sum on the actual closed curve. The
          // transparent overlay is the second path, five seconds later.
          const outline=[...filled.querySelectorAll('path')].find(q=>
            (q.getAttribute('d').match(/L/g)||[]).length===95)
          const pts=outline.getAttribute('d').slice(1,-1).split('L').map(v=>v.split(' ').map(Number))
          let twice=0
          for(let k=0;k<pts.length;k++){
            const [x,y]=pts[k],[u,v]=pts[(k+1)%pts.length]
            if(x<16||x>226||y<17||y>185)fail('film clipped '+where)
            twice+=x*v-y*u
          }
          if(Math.abs(Math.abs(twice)/882-s)>1e-6)fail('contour area '+where)
        }
        if(id==='P24-1'){
          const bag=marked('data-bag-radius')[0]
          const p=100+50*(1+b),t=c?[294,285,282,279][b]:300
          const V=100*(4+a)/300*t/p
          const rad=+bag.querySelector('circle').getAttribute('r')
          if(Math.abs((rad/17)**3-V)>1e-6)fail('float scaling '+where)
          if((spec.check([a,b,c])===true)!==(Math.abs(10*V-28.5)<1e-6))
            fail('neutral buoyancy '+where)
        }
        if(id==='P24-2'){
          const plate=marked('data-reference')[0]
          const g=20*(a+1),pFree=100+g/2,p=+spec.meters([a,b,c])[3][1].split(' ')[0]
          const h=+plate.dataset.height,h0=+plate.dataset.reference,limit=+plate.dataset.limit
          if(Math.abs(h0*pFree-1800)>1e-6||h>limit||limit!==17+b)fail('stroke '+where)
          if(Math.abs(h*p/(330+30*c)-6)>.0004)fail('state law '+where)
          if(h<limit&&p!==pFree)fail('free piston '+where)
          const N=(p-100)*2-g,ok=Math.abs(h-h0-3)<1e-6&&Math.abs(N-40)<.02
          if((spec.check([a,b,c])===true)!==ok)fail('stop reaction '+where)
        }
        if(id==='P24-3'){
          const tube=marked('data-radius')[0]
          const h=+tube.dataset.height,r=+tube.dataset.radius,angle=+tube.dataset.wall
          const force=.060*2*Math.PI*r/1000*Math.cos(angle*Math.PI/180)
          const v=Math.PI*r*r*h
          if(Math.abs(force-10000*v/1e9)>1e-9)fail('meniscus force '+where)
          if((spec.check([a,b])===true)!==(Math.abs(h-20)<1e-6&&v<=6))
            fail('height and retained volume '+where)
        }
        if(id==='P25-1'||id==='P25-2'){
          const name=id==='P25-1'?'data-pv-path':'data-cycle'
          const points=marked(name)[0].getAttribute(name).split(' ').map(x=>x.split(',').map(Number))
          const [v0,p0]=points[0],[v1,p1]=points.at(-1)
          let work=0
          for(let k=1;k<points.length;k++){
            const [v,p]=points[k-1],[u,q]=points[k]
            work+=(u-v)*(p+q)/2
          }
          const meter=spec.meters([a,b,c]).map(e=>+e[1].split(' ')[0].replace('−','-'))
          const ok=spec.check([a,b,c])===true
          if(id==='P25-1'){
            const Q=1.5*(p1*v1-p0*v0)+work
            if(work!==meter[1]||Q!==meter[0]-300+work)fail('process energy '+where)
            if((Q===50&&work===80)!==ok)fail('heat meter '+where)
          }else{
            if(p1!==p0||v1!==v0||points.length!==5)fail('closed cycle '+where)
            if(meter[0]-meter[1]!==work)fail('cycle area '+where)
            if((work*meter[2]===300&&meter[0]*meter[2]<=1850)!==ok)fail('power '+where)
          }
        }
        if(id==='C26-1'){
          const masks=marked('data-window').map(e=>e.dataset.window)
          const counts={La:10-2*a,Sr:2*a,Fe3:10-b,Fe4:b,O:30-c,vacant:c}
          for(const [sym,n] of Object.entries(counts))
            if(masks.filter(x=>x===sym).length!==n)fail('site counts '+where)
          const z=3*counts.La+2*counts.Sr+3*counts.Fe3+4*counts.Fe4-2*counts.O
          if((spec.check([a,b,c])===true)!==(z===0&&c===1&&b===2))fail('charge '+where)
        }
        if(id==='C26-2'){
          const gauges=marked('data-meter-mol'),k=2**(3-a)
          if(gauges.length!==2)fail('tank count '+where)
          for(const g of gauges){
            const bar=g.querySelectorAll('rect')[1]
            if(Math.abs(+bar.getAttribute('width')-14*g.dataset.meterMol)>1e-5)
              fail('tank scale '+where)
          }
          const [x,r]=gauges.map(el=>+el.dataset.meterMol),y=b+1-r
          const residual=(n,d)=>n*(n-d)-k*(b+1-n)*(5-b-n)
          if(Math.abs(residual(x,0))>1e-7||Math.abs(residual(y,x*c/4))>1e-7||
            y< x-1e-9||y>=Math.min(b+1,5-b))fail('residual after separation '+where)
        }
        if(id==='C14-1'){
          const [,f,lp]=pictures[j][0].split(',').map(Number),d=f+2+lp
          const axes=[...svg.querySelectorAll('[data-unit-vector]')].map(
            a=>a.dataset.unitVector.split(' ').map(Number))
          if(axes.length!==(d>4?0:d))fail('domains '+where)
          for(const [i,u] of axes.entries())for(const [j,v] of axes.entries()){
            const dot=u.reduce((s,n,k)=>s+n*v[k],0)
            if(Math.abs(dot-(i===j?1:-1/(d-1)))>1e-8)fail('angle '+where)
          }
        }
        if(id==='C14-2'){
          const atoms=[...svg.querySelectorAll('[data-element]')]
          const edges=[...svg.querySelectorAll('[data-edge]')]
          if(atoms.length!==edges.length+1)fail('tree '+where)
          for(const a of atoms){
            const count=edges.filter(e=>e.dataset.edge.split(' ').includes(a.dataset.node))
                     .reduce((s,e)=>s+Number(e.dataset.order),0)
            if(count!=={C:4,H:1,O:2,F:1}[a.dataset.element])fail('valence '+where)
          }
        }
      }
      const box=svg.getBoundingClientRect(),vb=svg.viewBox.baseVal,bounds=svg.getBBox()
      if(box.width<230||box.width>w+1||bounds.x<-.9||bounds.y<-.9||
        bounds.x+bounds.width>vb.width+.9||bounds.y+bounds.height>vb.height+.9)
        fail('clipped drawing '+where)
      const used=[]
      for(const el of svg.querySelectorAll('text')){
        const z=el.getBoundingClientRect()
        if(z.left<box.left-1||z.right>box.right+1||z.top<box.top-1||z.bottom>box.bottom+1)
          fail('clipped '+el.textContent+' '+where)
        for(const [old,b] of used)
          if(Math.min(b.right,z.right)-Math.max(b.left,z.left)>.8&&
             Math.min(b.bottom,z.bottom)-Math.max(b.top,z.top)>.8)
            fail('overlap '+old+' '+el.textContent+' '+where)
        used.push([el.textContent,z])
      }
    }
  }
  frame.innerHTML=[...texts].map(t=>'<p>'+esc(t)+'</p>').join('')
  islandMath.typeset(frame)
  if(islandMath.errors.length||frame.querySelector('.katex-error,.math-error'))fail('typesetting')
  frame.remove()
  return {steps,numbers,trials}
}"""


BENCH = r"""([id,values,assisted])=>{
  const fail=msg=>{throw Error(id+' '+msg)}
  jump('quest/'+id+'/2')
  const state=tripState(bySkill[id])
  const click=cmd=>{
    const b=document.querySelector('[data-station="'+cmd+'"]')
    if(!b||b.disabled||!b.getClientRects().length)fail('unavailable '+cmd)
    b.click()
  }
  const check=()=>{
    islandMath.typeset(document.getElementById('questPage'))
    if(document.documentElement.scrollWidth>innerWidth+1||islandMath.errors.length)fail('layout')
  }
  if(assisted){
    click('test')
    if(state.operation)fail('early completion')
    click('cue')
    click('pin')
  }else click('reset')
  values.forEach((v,i)=>click('set.'+i+'.'+v))
  check()
  click('test')
  if(state.operation?.solo!==!assisted||
     !document.querySelector('[data-tile="result"] .success'))fail('completion flags')
  check()
}"""


def run(browser, prefixes):
    page = browser.new_page(viewport={'width': 320, 'height': 850}, reduced_motion='reduce')
    errors = []
    page.on('pageerror', lambda e: errors.append(str(e)))
    page.on('response', lambda r: errors.append(r.url) if r.status >= 400 else None)
    page.route('**/*', lambda r: local(r) if r.request.url.startswith(BASE) else r.abort())
    page.goto(BASE + '#/quest/C10-2/1', timeout=90000)
    page.evaluate('document.fonts.ready')
    chosen = [id for id in CASES if not prefixes or id.startswith(prefixes)]
    assert chosen, prefixes
    nsteps = ntrials = 0
    for skill in chosen:
        expected, answers = CASES[skill]
        info = page.evaluate(INSPECT, skill)
        assert info['numbers'] == answers, (skill, info['numbers'])
        nsteps += info['steps']
        winners = []
        for v, ok, meters in info['trials']:
            validate(skill, v, meters)
            ntrials += 1
            if ok:
                winners.append(v)
        assert winners == [expected], (skill, winners)
        page.evaluate(BENCH, [skill, expected, True])
    page.set_viewport_size({'width': 1280, 'height': 840})
    page.evaluate("jump('quest/C10-2/1')")
    for skill in chosen:
        page.evaluate(BENCH, [skill, CASES[skill][0], False])
    assert not errors, errors
    page.close()
    print(f'{len(chosen)} missions passed · {nsteps} steps, {ntrials} configurations, assisted and solo')


if __name__ == '__main__':
    with sync_playwright() as pw:
        browser = pw.chromium.launch(executable_path=os.environ.get('CHROMIUM', '/usr/bin/chromium'))
        run(browser, tuple(sys.argv[1:]))
        browser.close()
