"""Offline reader and quiz checks for the new mechanics study diagrams.

Pass chapter prefixes to inspect a subset, e.g. python3 tools/work_mechanics.py P03.
"""
import os
import sys

from playwright.sync_api import sync_playwright

from exercise_all import BASE, local
from figure_audit import INVENTORY, LAYOUT
from pairs import INSTALL
from read_figures import SWITCH
from worked_figures import TRIAL

SKILLS = """P03-1 P03-2 P03-3 P04-1 P04-2 P04-4 P05-1 P05-3 P06-1 P06-2 P07-1 P07-2 P08-1 P08-2 P08-3 P08-4 P14-1 P14-2 P14-3 P15-1 P15-2 P16-1 P16-2 P16-3 P31-1 P31-2 P31-3 P33-1""".split()

SCIENCE = r"""
ids=>{
 const {need}=pairQA
 const read=(k,i)=>{
   const f=fieldFigures[k], node=document.createElement('div')
   node.innerHTML=f?fieldSvg(f.name,f.draw(i),f.h):workedScenes[k].plate(i)
   return node.querySelector('svg')
 }
 // islandInk draws an arrow as the shaft path immediately followed by
 // a translated arrowhead. Read both ends, including the arrowhead.
 function arrows(svg){
    return [...svg.querySelectorAll(':scope > g[transform]')].flatMap(el=>{
      if(!el.firstElementChild?.getAttribute('d')?.startsWith('M0 0L'))return []
      const d=el.previousElementSibling?.getAttribute('d')
      if(!d?.startsWith('M'))return []
      const [a,b]=d.slice(1).split('L')[0].split(' ').map(Number)
      const {e,f}=el.transform.baseVal.consolidate().matrix
      const x=e-a,y=f-b
      return [{x,y,r:Math.hypot(x,y)}]
    })
 }
 const near=(a,b,desc)=>need(Math.abs(a-b)<.002,desc+' '+a+' vs '+b)
 if(ids.includes('P03-1')){
   for(let i=0;i<4;i++){
     const forces=arrows(read('P03-1',i))
     near(forces.reduce((s,v)=>s+v.y,0),0,'spring and support balance')
     near(forces.length,i===1?3:2,'nonzero forces')
   }
 }
 if(ids.includes('P03-3')){
   for(let i=0;i<3;i++){
     const [a,b,result]=arrows(read('P03-3',i))
     near(a.x+b.x,0,'horizontal forces cancel')
     near(a.y+b.y,result.y,'vertical force triangle')
     near(10*b.r/result.r,[7.5,6,7.5][i],'tow force')
   }
   const vs=arrows(read('P03-3_0',1))
   for(let j=0;j<2;j++){
     const [a,b,result]=vs.slice(3*j)
     near(a.r/b.r,7/4,'force ratio')
     near(a.x+b.x,result.x,'collinear resultant')
   }
   const [a,b,c]=arrows(read('P03-3_2',2))
   near(a.r/b.r,4/3,'dynamometers')
   near(Math.hypot(a.r,b.r),c.r,'parallelogram')
 }

 if(ids.includes('P04-1')){
   const [left,right,first,second]=arrows(read('P04-1',2))
   near(left.x+right.x,0,'interaction forces')
   near(first.x+2*second.x,0,'acceleration ratio')
   const [u,,d]=arrows(read('P04-1_4',2))
   near(-u.x/d.x,3,'force vs friction')
 }
 if(ids.includes('P04-2')){
   for(let i=1;i<=3;i++){
     const vs=arrows(read('P04-2',i))
     near(vs[0].y+(i===3?0:vs[1].y),vs.at(-1).y,'resultant force in lift')
   }
 }
 if(ids.includes('P04-4')){
   for(let i=0;i<4;i++){
     const vs=arrows(read('P04-4',i))
     if(i)near(vs[0].x/vs[1].x,i===1?4:1,'relative speeds at '+i)
   }
   const [drive,drag,friction]=arrows(read('P04-4_2',1))
   near(drive.x/friction.x,8/3,'board load')
   near(drag.x+friction.x,0,'sliding friction')
 }

 if(ids.includes('P05-1')){
   for(let i=0;i<3;i++){
      const [boat,current,result]=arrows(read('P05-1',i)).slice(-3)
      near(boat.r/current.r,5/3,'speed composition')
      near(boat.x+current.x,result.x,'current compensation')
      near(boat.y,result.y,'crossing component')
      near(result.x/-result.y,[36/60,0,-20/60][i],'drift')
   }
   const [current,boat,result]=arrows(read('P05-1_3',1))
   near(boat.r/current.r,4/5,'velocity circle')
   near((boat.x*result.x+boat.y*result.y)/boat.r,0,'tangency')
   near(result.x/-result.y,18/24,'least downstream drift')
 }
 if(ids.includes('P05-3')){
   for(let i=0;i<4;i++){
      const vectors=arrows(read('P05-3',i)),u=vectors.at(-1)
      near(-u.y/u.x,[5,0,-5,-20][i]/7,'projectile component ratio')
   }
   const [a,b]=arrows(read('P05-3_4',1))
   near(a.x*b.x+a.y*b.y,0,'right angle velocities')
   near(a.x,b.x,'constant horizontal velocity')
 }

 if(ids.includes('P06-1')){
   for(const phase of [1,2]){
     // Keep only the axis-aligned radial forces or tangent velocities,
     // excluding arc arrowheads.
     const vs=arrows(read('P06-1_1',phase)).filter(v=>Math.min(Math.abs(v.x),Math.abs(v.y))<1e-5)
     near(vs[0].r/vs[1].r,phase===1?1:2,'doubled radius, halved angular speed')
   }
   const [normal,weight,inward]=arrows(read('P06-1_3',1))
   near(normal.y+weight.y,0,'bank height')
   near(normal.x/inward.x,1,'bank horizontal acceleration')
   near(-normal.x/weight.y,.2,'bank slope')
 }
 if(ids.includes('P06-2')){
   const [v,G,T,sum]=arrows(read('P06-2_1',2))
   near(G.y+T.y,sum.y,'swing force balance')
   near(-T.y/G.y,3,'swing load factor')
   const [a,weight,N,net]=arrows(read('P06-2_2',2))
   near(weight.y+N.y,net.y,'crest resultant')
   near(-N.y/weight.y,.5,'bridge load factor')
   const [w,u]=arrows(read('P06-2_3',2))
   near(-u.y/w.y,6,'bottom loop limiting load factor')
 }

 if(ids.includes('P07-1')){
    let [a,b]=arrows(read('P07-1_0',1))
    near(a.r/b.r,1/3,'different masses, unequal forces')
    ;[a,b]=arrows(read('P07-1_0',2))
    near(a.r/b.r,1,'same orbit, same acceleration magnitude')
    ;[a,,b]=arrows(read('P07-1_1',2))
    near(a.r/b.r,4,'inverse square in centre distance')
    ;[a,b]=arrows(read('P07-1_4',2))
    near(a.r/b.r,3,'equal density, same scaled height and period')
 }
 if(ids.includes('P07-2')){
    const vs=[0,1,2,3].map(i=>arrows(read('P07-2',i))[0].r)
    near(vs[1]/vs[2],3,'constant angular momentum on transfer')
    near(vs[0]/vs[3],Math.sqrt(3),'ratio of circular speeds')
    near((vs[1]**2-vs[2]**2)/vs[0]**2,2*(1-1/3),'transfer energy')
    const [g1,v1,g2,v2]=arrows(read('P07-2_2',2))
    near(g1.x,g2.x,'instantaneous gravitational acceleration')
    need(v1.y<0&&v2.y<v1.y,'tangential speed increase')
    const circles=[...read('P07-2_4',1).querySelectorAll(':scope > circle')]
        .map(el=>el.r.baseVal.value).sort((a,b)=>b-a)
    near((circles[0]/circles[1])**1.5,1.5,'Kepler orbit periods')
 }

 if(ids.includes('P08-1')){
   for(const phase of [0,1,2,3]){
     const [traction,resistance]=arrows(read('P08-1',phase))
     near(-traction.x/resistance.x,[3,3,1.5,1][phase],'tractive effort at power limit')
   }
   const [pull,v,h]=arrows(read('P08-1_1',1))
   near(-pull.y/pull.x,Math.sqrt(3),'cord slope')
   near(h.r/pull.r,.5,'horizontal component')
   const [F,f,,net]=arrows(read('P08-1_2',2))
   near(F.x+f.x,net.x,'engine net force')
 }
 if(ids.includes('P08-2')){
   const [a,b]=arrows(read('P08-2_1',2))
   near(b.r/a.r,5/3,'kinetic energy speed ratio')
   const speed=i=>arrows(read('P08-2_3',i))[0].x
   near((speed(1)/speed(0))**2,12/8,'work before force removal')
 }
 if(ids.includes('P08-3')){
   const [a,b]=arrows(read('P08-3_2',1))
   near(b.r/a.r,3,'gate velocity comparison')
   const [left,right]=arrows(read('P08-3_4',2))
   near(left.r,right.r,'same fall, same terminal speed')
   near(right.y/right.x,1.55*113/253,'end tangent')
 }
 if(ids.includes('P08-4')){
   const [box,belt]=arrows(read('P08-4_3',0))
   near(box.x/belt.x,-3,'opposite belt and load')
   const [plateA,plateB]=arrows(read('P08-4_4',2))
   near(plateA.x-plateB.x,0,'final common speed')
   const speed=i=>arrows(read('P08-4',i))[0].x
   near(speed(1)/speed(0),3,'belt midpoint velocity')
   near(speed(2)/speed(0),5,'belt common velocity')
 }

 if(ids.includes('P14-1')){
   const [vi,vf,pi,pf,dp]=arrows(read('P14-1_1',2))
   near(vi.x/vf.x,-10/6,'rebounding speed')
   near(pi.x/pf.x,-10/6,'rebounding momentum')
   near(pf.x-pi.x,dp.x,'wall impulse')
   const [down,up,N,mg]=arrows(read('P14-1_3',2))
   near(-down.y/up.y,Math.sqrt(1.8/.8),'bounce height and speeds')
   near(-N.y/mg.y,(5/.1+5)/5,'support vs weight')
   const [,onWater,onDeflector]=arrows(read('P14-1_4',2))
   near(onWater.x+onDeflector.x,0,'water stream reaction')
 }
 if(ids.includes('P14-2')){
   const u=arrows(read('P14-2_1',0))[0],v=arrows(read('P14-2_1',2))[0]
   near(2*u.x,3*v.x,'sticking collision')
   const [b,a]=arrows(read('P14-2_3',1)),v0=arrows(read('P14-2_3',0))[0]
   near(v0.x,a.x+2*b.x,'two-body elastic momentum')
   near(v0.r**2,a.r**2+2*b.r**2,'two-body elastic energy')
   const [car]=arrows(read('P14-2_4',0)),[captured]=arrows(read('P14-2_4',2))
   near(4*car.x,5*captured.x,'vertical drop, horizontal momentum')
 }
 if(ids.includes('P14-3')){
   for(const i of [1,2,3]){
     const [boat,person]=arrows(read('P14-3',i))
     near(60*person.x+90*boat.x,0,'fixed centre of mass')
   }
   const [boat,person]=arrows(read('P14-3_2',2))
   near(-person.x/boat.x,3,'mass displacement ratio')
   const [relative,cart,bag]=arrows(read('P14-3_3',2))
   near(bag.x-cart.x,relative.x,'relative velocity in recoil')
   const [light,heavy]=arrows(read('P14-3_4',2))
   near(-light.x/heavy.x,60/40,'skater displacements')
 }

 if(ids.includes('P15-1')){
   const [depart,force1]=arrows(read('P15-1',1)),[returning,force2]=arrows(read('P15-1',3))
   near(depart.x+returning.x,0,'SHM at equal positions, opposite motion')
   near(force1.x,force2.x,'same restoring force')
   const [maxV]=arrows(read('P15-1',2))
   near((depart.x/maxV.x)**2+.6**2,1,'SHM energy partition')
   const [v,drop]=arrows(read('P15-1_3',0)),[newV]=arrows(read('P15-1_3',1))
   near(drop.x,0,'clay has no horizontal momentum')
   near(v.x/newV.x,2,'horizontal impulse at capture')
 }
 if(ids.includes('P15-2')){
   const gates=arrows(read('P15-2_0',2))
   near(gates[0].x+gates[1].x,0,'first return over the gate')
   near(gates[2].x,gates[0].x,'full cycle at the gate')
   const [lift,secondHand]=arrows(read('P15-2_4',2))
   near(lift.x,0,'vertical lift')
   near(Math.atan2(secondHand.x,-secondHand.y),Math.PI*2*6/60,'clock gains 6 seconds')
 }

 if(ids.includes('P16-1')){
   const dirs=arrows(read('P16-1_0',2))
   need(dirs.at(-2).x>0&&dirs.at(-1).y>0,'right-travelling rising slope moves down')
   const marker=(i)=>[...read('P16-1',i).querySelectorAll('circle')].filter(el=>Number(el.getAttribute('r'))===4.4)
   const stages=[0,1,2,3].map(marker)
   const X=n=>Number(n.getAttribute('cx')),Y=n=>Number(n.getAttribute('cy'))
   for(const [point] of stages)near(X(point),183,'fixed probe horizontal position')
   const [base,moved,peak,trough]=stages.map(([el])=>Y(el))
   near(base,moved,'no displacement before arrival')
   near(base-peak,trough-base,'downstream crest and trough')
   need(peak<base,'initial upward motion')
 }
 if(ids.includes('P16-2')){
    const tracking=i=>arrows(read('P16-2',i)).at(-1).x
    near(tracking(1)-tracking(0),146.5,'one additional wavelength')
    near(tracking(0)-tracking(2),146.5,'left and right matches')
    const q0=i=>arrows(read('P16-2_0',i)).at(-1).x
    near(q0(2)/q0(1),8/2,'crest identification')
 }
 if(ids.includes('P16-3')){
   const positions=i=>[...read('P16-3_3',i).querySelectorAll('circle')].filter(el=>Number(el.getAttribute('r'))===4.8).map(el=>(Number(el.getAttribute('cx'))-39)/94)
   for(const phase of [1,2]){
     const dots=positions(phase)
     near(dots.length,phase===1?7:8,'maxima count')
     for(const x of dots){
       const cycles=Math.abs(2*x-3)/.8+(phase===2?.5:0)
       near(cycles,Math.round(cycles),'path-difference condition')
     }
   }
   const [listener,sound,approach]=arrows(read('P16-3_0',2))
   near(sound.x-listener.x,approach.x,'Doppler relative velocity diagram')
 }

 if(ids.includes('P31-1')){
   const incident=arrows(read('P31-1',0))[0]
   const joint=arrows(read('P31-1',1))[0]
   near(incident.x,3*joint.x,'inelastic mass ratio')
   const [input,output]=arrows(read('P31-1_1',1))
   near(input.x,4*output.x,'preserved momentum after coupling')
   const [shot,wood]=arrows(read('P31-1_4',2))
   near(shot.x/wood.x,3/2,'exit velocity ratio')
 }
 if(ids.includes('P31-2')){
   for(let i=0;i<3;i++){
     const [cargo,deck]=arrows(read('P31-2',i))
     near(cargo.x+2*deck.x,33,'constant horizontal momentum')
     near(cargo.x-deck.x,(9-4.5*i)*11,'relative speed')
   }
   const [,,f1,f2]=arrows(read('P31-2_0',1))
   near(f1.x+f2.x,0,'friction pair')
   const [u,U,v,V]=arrows(read('P31-2_4',2))
   near(u.x+U.x,v.x+V.x,'counterpropagating p balance')
   near(v.x,V.x,'common speed')
 }
 if(ids.includes('P31-3')){
    const [,low,mg]=arrows(read('P31-3',0))
    near(-low.y/mg.y,9,'bottom contact load')
    const [weight,normal]=arrows(read('P31-3',2))
    near(normal.y/weight.y,3,'top contact load')
    const [,weight2,top]=arrows(read('P31-3_4',2))
    near(top.y/weight2.y,.8,'elevated launcher')
    const flight=[...read('P31-3',3).querySelectorAll('circle')].filter(el=>+el.getAttribute('r')===3).map(el=>[+el.getAttribute('cx'),+el.getAttribute('cy')])
    near(flight.length,4,'free flight markers')
    for(const [x,y] of flight)near((y-53)/80,5*((x-116)/(80*5))**2,'parabolic flight')
 }

 if(ids.includes('P33-1')){
   const dots=(key,i)=>[...read(key,i).querySelectorAll('circle')].filter(el=>+el.getAttribute('r')===4)
    .map(el=>[+el.getAttribute('cx'),+el.getAttribute('cy')])
   const first=dots('P33-1',1),square=dots('P33-1',2)
   near(first.length,4,'four photogate readings')
   for(const [i,[x,y]] of first.entries()){
      const speed=(208-y)/22
      near(speed**2,(208-square[i][1])/5.5,'speed vs squared speed')
      near(speed**2+4*(x-45)*4/(286-45),16,'constant acceleration')
   }
   const graphSlope=(key,i,dx,dy)=>{
      const [[x0,y0],[x1,y1]]=dots(key,i)
      return (y0-y1)/(x1-x0)*dx/dy
   }
   near(graphSlope('P33-1_1',1,233/1.2,119/6),4,'slope twice acceleration')
   near(graphSlope('P33-1_3',2,224/.8,121/3.2),3.2,'horizontal launch slope')
   near(graphSlope('P33-1_4',1,230/2.1,120/8.4),3.2,'force slope')
   for(const i of [1,2]){
      const rows=[...read('P33-1_2',i).querySelectorAll('rect[x="108"][height="14"]')]
      const [actual,scaled]=rows.map(el=>+el.getAttribute('width'))
      near(scaled/actual,1.1**i,'propagation of width bias')
   }
 }
}
"""


def run(browser, selected):
    lessons = [k for k in selected if k != "P14-2"]  # Existing momentum lesson has its own controls.
    questions = [f"{k}_{i}" for k in selected for i in range(5)]
    pg = browser.new_page(viewport={"width": 320, "height": 820}, reduced_motion="reduce")
    errors = []
    pg.on("pageerror", lambda e: errors.append(str(e)))
    pg.route("**/*", lambda route: local(route) if route.request.url.startswith(BASE) else route.abort())
    pg.goto(BASE, timeout=120000)
    read = pg.evaluate
    read(INSTALL)
    pg.wait_for_function("() => document.fonts.status === 'loaded'")
    read(SCIENCE, selected)
    keys = read(INVENTORY)
    wanted = set(lessons + questions)
    keys = [key for key in keys if key in wanted or (
        key.startswith(("variant/", "worked/")) and key.split("/")[1] in wanted)]
    assert wanted <= set(keys)
    for width in (270, 490):
        for offset in range(0, len(keys), 54):
            out = read(LAYOUT, [width, keys[offset:offset+54]])
            assert not out["faults"], out["faults"][:4]
        print("PASS", width, "px", len(keys), "illustrations, labels and layers", flush=True)
    for width in (320, 375, 1130):
        pg.set_viewport_size({"width": width, "height": 820})
        n = read(SWITCH, lessons)
        m = 0
        for i in range(0, len(questions), 5):
            m += read(TRIAL, {"ids": questions[i:i+5], "width": width})
        assert m >= 3 * len(questions) and n >= 2 * len(lessons)
        assert m+n == len(keys), (m,n,len(keys))
        assert not errors, errors[:3]
        print("PASS", width, "px", n, "course views and", m,
              "exercise steps, no early solutions, fit, focus and TeX", flush=True)
    pg.close()


if __name__ == "__main__":
    ids = [k for k in SKILLS if len(sys.argv) == 1 or k.startswith(tuple(sys.argv[1:]))]
    assert ids, "Supply a known chapter prefix."
    with sync_playwright() as pw:
        browser = pw.chromium.launch(executable_path=os.getenv("CHROMIUM", "/usr/bin/chromium"), headless=True)
        run(browser, ids)
        browser.close()
