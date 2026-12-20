"""Spot-check scientific encodings in the island notebooks.

Run python3 tools/work_structure.py [C10 C11 ...] in addition to the generic
reader, worked-figure and layout checks. The probes operate on the actual
SVG shapes and readings. LIHUAGO_RELEASE=1 selects a pre-built local release.
"""
import os
import sys

from playwright.sync_api import sync_playwright

from exercise_all import BASE, local


SCIENCE = r"""prefixes=>{
  let n=0
  const need=(test,msg)=>{if(!test)throw Error(msg); n++}
  const same=(got,want,msg)=>need(JSON.stringify(got)===JSON.stringify(want),
                                    msg+': '+JSON.stringify(got))
  const near=(a,b,msg)=>need(Math.abs(a-b)<1e-6,msg+' '+a+' vs '+b)
  const run=(chapter,check)=>{if(!prefixes.length||prefixes.includes(chapter))check()}
  const tags=(svg,query)=>Array.from(svg.querySelectorAll(query))
  const attr=(svg,name)=>tags(svg,'['+name+']').map(x=>x.getAttribute(name))
  const nums=(svg,name)=>attr(svg,name).map(Number)
  function shot(id,index=0) {
    const root=document.createElement('div')
    if(id.includes('_'))root.innerHTML=workedScenes[id].plate(index)
    else {
      const f=fieldFigures[id]
      root.innerHTML=fieldSvg(f.name,f.draw(index),f.h)
    }
    const svg=root.querySelector('svg[role=img]')
    need(svg&&!svg.querySelector('script,image,foreignObject'),id+' native SVG')
    return svg
  }
  function blind(key,leak){
    const svg=shot(key)
    need(!leak.test(svg.textContent+' '+svg.getAttribute('aria-label')),key+' blind view')
  }
  run('C10',()=>{
    for(const i of [0,1,2]){
      same(nums(shot('C10-1',i),'data-volume'),[30,30],'parallel trials')
      same(nums(shot('C10-1_3',i),'data-volume'),[30,i===2?30:20],'same dilution')
      const [p,q]=nums(shot('C10-1_4',i?1:0),'data-fraction')
      near(q/p,1.30,'pressure ratio')
    }
    for(const [key,ratio] of [['C10-3_0',1],['C10-3_2',2],['C10-3_4',.5]]){
      const cell=shot(key)
      const [h1,h2]=nums(cell,'data-depth'),[w1,w2]=nums(cell,'data-chamber')
      near(w2*h2/(w1*h1),ratio,key+' piston displacement')
    }
    const depths=[0,1,2].map(i=>nums(shot('C10-3',i),'data-depth')[0])
    same(depths.map(x=>x/depths[0]),[1,1,2],'fixed and moving piston')
    for(const [key,values] of [['C10-4_2',[30,46,60,60]],['C10-4_3',[18,70,32,45,24,25]]]){
      const plot=shot(key)
      same(nums(plot,'data-percent'),values,key+' observations')
      let scale
      for(const el of tags(plot,'[data-percent]')){
        const width=+el.querySelectorAll('rect')[1].getAttribute('width')
        scale??=width/(+el.dataset.percent)
        near(width,scale*el.dataset.percent,key+' bar length')
      }
    }
    blind('C10-1_4',/0\.008/)
    blind('C10-3_3',/8\s*bar/)
  })
  run('C11',()=>{
    for(const [key,i,values] of [
      ['C11-1_1',0,['3']],['C11-1_3',0,['3','3']],['C11-1_3',2,['4','＜ 4']],
      ['C11-2',0,['7.0']],['C11-2',1,['6.5']],['C11-2',2,['＞ 7']],['C11-2',3,['＜ 7']],
      ['C11-2_4',0,['9.00']],
    ])same(attr(shot(key,i),'data-ph'),values,key+' pH display')
    same(nums(shot('C11-3_4'),'data-volume'),[20,30],'mixing volumes')
    same(nums(shot('C11-3',2),'data-units'),[1,1,1,2,1],'carbon and charge counts')
    for(const j of [0,2,3]){
      need(shot('C11-4_'+j).querySelector('[data-burette=base]'),'alkaline burette')
    }
    same(nums(shot('C11-4_1'),'data-volume-ml'),[18.60,18.62,20.12],'titration trials')
    for(const i of [2,3]){
      const graph=shot('C11-5_3',i)
      const endpoints=tags(graph,'circle').slice(-2)
      const x0=+tags(graph,'text').find(x=>x.textContent==='2').getAttribute('x')
      const dx=+tags(graph,'text').find(x=>x.textContent==='3').getAttribute('x')-x0
      const limits=endpoints.map(el=>2+(+el.getAttribute('cx')-x0)/dx)
      same(limits,[3,i===2?5:4.5],'pH interval')
      same(endpoints.map(x=>x.getAttribute('fill')),[islandInk.teal,islandInk.ivory],
           'closed lower and open upper endpoints')
    }
    blind('C11-4_1',/18\.61|0\.09305/)
    blind('C11-5_4',/25\s*μmol/)
  })
  run('C13',()=>{
    const boxes=(svg)=>tags(svg,'[data-orbitals]').map(bank=>{
      let counts=nums(bank,'data-electrons')
      need(counts.length===+bank.dataset.orbitals,'orbital count')
      const singles=counts.filter(x=>x===1).length
      need(!counts.includes(0)||!counts.includes(2),'premature pairing')
      return [counts.reduce((a,b)=>a+b),singles]
    })
    for(const i of [0,1,2,3]){
      const d=i===3?5:6,s=Math.max(0,2-i)
      same(boxes(shot('C13-1',i)),[[d,10-d],[s,s===1?1:0]],'iron ground state')
    }
    same(boxes(shot('C13-1_0',2)),[[2,0],[2,0],[3,3]],'nitrogen')
    same(boxes(shot('C13-1_2',1)),[[5,5],[1,1],[10,0],[1,1]],'Cr and Cu')
    same(boxes(shot('C13-1_4',2)),[[5,5]],'manganese ion')
    for(const i of [0,1,2]){
      const rows=tags(shot('C13-2',i),'[data-ionisation]')
      const energies=rows.map(x=>+x.dataset.ionisation)
      const increments=energies.slice(1).map((x,k)=>x-energies[k])
      same(increments.indexOf(Math.max(...increments)),i,'ionisation jump')
      for(const row of rows){
        const [track,bar]=tags(row,'rect').slice(-3)
        near(+bar.getAttribute('width')/+track.getAttribute('width'),
             row.dataset.ionisation/12000,'ionisation bar scale')
      }
    }
    blind('C13-1_3',/Fe|铁/)
    blind('C13-1_4',/Mn|锰/)
    blind('C13-2_1',/Mg|镁/)
    blind('C13-2_4',/PH₃|磷/)
  })

  run('C14',()=>{
    const domains=(svg,amount,lone)=>{
      const vectors=attr(svg,'data-direction').map(s=>s.split(' ').map(Number))
      same(vectors.length,amount,'domain count')
      same(tags(svg,'[data-domain=lone]').length,lone,'lone pairs')
      for(const [i,a] of vectors.entries())for(const [j,b] of vectors.entries()){
        near(a.reduce((s,x,k)=>s+x*b[k],0),i===j?1:-1/(amount-1),'domain angle')
      }
    }
    for(let i=0;i<3;i++){
      for(const q of tags(shot('C14-1',i),'[data-domains]'))domains(q,4,i)
    }
    const [sulfite,trioxide]=tags(shot('C14-1_2',3),'[data-domains]')
    domains(sulfite,4,1)
    domains(trioxide,3,0)
    same(nums(shot('C14-1_3',3),'data-slice-angle'),[107,109.47],'N-H bond angles')
    same(nums(shot('C14-1_4',2),'data-domains'),[3,4],'carbonyl reduction')
    const order=(key,i,count,h,sigma,pi)=>{
      const q=shot(key,i),n=nums(q,'data-bond-order'),a=attr(q,'data-atom')
      same([a.length,a.filter(x=>x==='H').length,n.length,n.reduce((s,x)=>s+x-1,0)],
        [count,h,sigma,pi],key+' atoms and bonds')
    }
    order('C14-2',3,9,6,8,1)
    order('C14-2_0',2,4,2,3,2)
    order('C14-2_1',2,7,3,6,3)
    order('C14-2_3',3,12,6,11,1)
    const sum=svg=>attr(svg,'data-vector').map(v=>v.split(' ').map(Number))
       .reduce(([x,y],[u,v])=>[x+u,y+v],[0,0])
    const [cis,trans]=tags(shot('C14-3_4',2),'[data-alkene]')
    for(const q of [cis,trans])same(attr(q,'data-vector').length,4,'polar bonds')
    near(sum(cis)[0],0,'cis horizontal cancellation')
    near(sum(cis)[1],-47*Math.sqrt(3),'cis vertical sum')
    near(Math.hypot(...sum(trans)),0,'trans cancellation')
    near(Math.hypot(...sum(shot('C14-3',0))),0,'CO2')
    need(sum(shot('C14-3',1))[1]<0,'H2O')
    for(const key of ['C14-3_1','C14-3_2','C14-3_3']){
      for(const i of [1,2])same(tags(shot(key,i),'[data-attraction]').length,1,'hydrogen bond')
    }
    blind('C14-1_1',/锥形|V 形/)
    blind('C14-1_2',/锥形|三角形/)
    blind('C14-2_3',/sp|11/)
    blind('C14-3_4',/抵消|非极性/)
  })


  run('C15',()=>{
    for(const i of [0,1,2]){
      same(attr(shot('C15-1_0',i),'data-molecule'),Array(i?8:4).fill('CO2'),'intact molecules')
      same(nums(shot('C15-1_2',i),'data-separation'),[42,55],'unlike ion spacings')
      if(i)same(nums(shot('C15-1_4',i),'data-neighbours'),[3],'graphite')
      same(nums(shot('C15-3_1',i),'data-units'),[i===1?1:4],'representative atom count')
    }
    for(const [key,counts] of [
      ['C15-2_0',[8,0,6,0]],['C15-2_1',[8,0,6,1]],['C15-2_2',[8,12,6,1]],
      ['C15-2_3',[8,0,6,0]],['C15-2_4',[8,0,4,0]],['C15-4_2',[8,12,6,1]]
    ]){
      const svg=shot(key),kinds=nums(svg,'data-site')
      same(counts.map((_,k)=>kinds.filter(x=>x===k).length),counts,'lattice sites')
      same(new Set(attr(svg,'data-coord')).size,kinds.length,'unique site coordinates')
    }
    same(nums(shot('C15-2_3'),'data-occupancy'),[3/8],'partial occupancy')
    same(nums(shot('C15-2_4',2),'data-occupancy'),[3/8],'partial occupancy inverse')
    for(const i of [2,3]){
      const vals=nums(shot('C15-3_3',i),'data-metal-valence')
      same(vals.length,20,'metal sites')
      same(vals.filter(v=>!v).length,1,'vacancy')
      same(vals.filter(v=>v===3).length,i===2?0:2,'trivalent ions')
      same(vals.reduce((a,b)=>a+b),i===2?38:40,'charge sum')
    }
    for(const i of [0,1]){
      const [a,b]=nums(shot('C15-3_4',i),'data-side')
      near(2*(a/b)**3,1.024,'density ratio')
    }
    same(attr(shot('C15-4_0',2),'data-neighbour').length,8,'bcc neighbours')
    same(nums(shot('C15-4_2',2),'data-step'),[1,1,1,-1,-1,-1],'extend the axes')
    function spheres(id,i,size,rRatio){
      const svg=shot(id,i),r=nums(svg,'data-radius')
      const pts=attr(svg,'data-center').map(s=>s.split(' ').map(Number))
      same(pts.length,size,'sphere count '+id)
      near(r[1]/r[0],rRatio,'sphere radius ratio '+id)
      for(const [j,[x,y]] of pts.entries())for(let k=0;k<j;k++){
        const [u,v]=pts[k],gap=Math.hypot(x-u,y-v)-r[j]-r[k]
        need(gap>=-1e-6,id+' non-overlap')
        if(size===5?j===1||k===1:j===k+1)near(gap,0,id+' tangent spheres')
      }
    }
    spheres('C15-4_1',1,5,1)
    spheres('C15-4_3',1,3,1)
    spheres('C15-4_4',1,2,1)
    spheres('C15-4_4',2,3,Math.sqrt(3)-1)
    const octa=(svg,chloride,bridges=0)=>{
      const dirs=attr(svg,'data-direction').map(s=>s.split(' ').map(Number))
      same(attr(svg,'data-donor').filter(a=>a==='Cl').length,chloride,'chloride count')
      same(attr(svg,'data-chelate').length,bridges,'bidentate ligands')
      same(dirs.length,6,'coordination number')
      for(const [i,a] of dirs.entries())for(const [j,b] of dirs.entries()){
        near(a.reduce((s,x,k)=>s+x*b[k],0),i===j?1:Math.abs(i-j)===3?-1:0,'octahedral angle')
      }
    }
    octa(shot('C15-5_1'),1)
    octa(shot('C15-5_2',1),2,2)
    octa(shot('C15-5_4',2),0,2)
    const shapes=tags(shot('C15-5_3',3),'[data-octahedral]')
    for(const [i,shape] of shapes.entries()){
      octa(shape,2)
      const [a,b]=tags(shape,'[data-donor="Cl"]').map(x=>x.dataset.direction.split(' ').map(Number))
      near(a.reduce((s,x,k)=>s+x*b[k],0),i?-1:0,'cis and trans')
    }
    blind('C15-2_4',/37\.5%|3\/8/)
    blind('C15-3_3',/10\.53%|0\.05/)
    blind('C15-4_2',/282/)
    blind('C15-5_1',/[＋+]3/)
    blind('C15-5_3',/90°|180°|反式|顺式/)
  })


  run('C26',()=>{
    for(const key of ['C26-1_0','C26-1_3']){
      const kinds=nums(shot(key),'data-site')
      same([0,1,2,3].map(i=>kinds.filter(k=>i===k).length),[8,12,6,1],'oxide lattice')
    }
    for(const i of [1,2]){
      const a=nums(shot('C26-1_1',i),'data-ionic-charge')
      const b=nums(shot('C26-1_2',i),'data-iron-charge')
      same(a.reduce((x,y)=>x+y),i===1?-2:0,'mixed oxide neutrality')
      same(b.length,9,'iron amount')
      same(b.reduce((x,y)=>x+y),i===1?18:20,'iron ion charge sum')
    }
    const oxy=nums(shot('C26-1_4',2),'data-oxygen')
    same(oxy.length,20,'original oxygen sites')
    same(oxy.filter(v=>!v).length,1,'oxygen vacancy')
    for(const i of [0,1,2]){
      const view=shot('C26-2',i)
      const [a,b]=attr(view,'data-snapshot')[0].split(' ').map(Number)
      const d=nums(view,'data-depth')[0]
      near(a*d,52,'fixed amount of A')
      near(b*d,104,'fixed amount of B')
      near(nums(view,'data-quotient')[0],b*b/a,'concentration quotient')
      same(nums(shot('C26-2_2',i),'data-conversion'),[60,40,70,70],'matched experiments')
    }
    const [p,q]=nums(shot('C26-2_0'),'data-depth')
    near(p/q,2,'compression')
    blind('C26-1_3',/Fe₁₉|17 ∶ 2|0\.020/)
    blind('C26-1_4',/\b5%/)
    blind('C26-2_0',/不移动/)
    blind('C26-2_1',/2\.25/)
    blind('C26-2_3',/9\/4|4\/9|吸热|放热/)
    blind('C26-2_4',/1\.50/)
  })


  run('P23',()=>{
    same(nums(shot('P23-1_0'),'data-observation'),[0,1,2,3,4,5,6,7,8],'tracked pollen')
    for (const i of [0,1,2]){
      same(nums(shot('P23-1_1',i),'data-level'),[.6,.8],'absolute temperature scale')
      same(nums(shot('P23-1_4',i),'data-grain-r'),i<2?[15,7]:Array(18).fill(7),'control size')
    }
    for(const i of [1,2]){
      same(nums(shot('P23-1_2',i),'data-potential'),i===1?[0,-5]:[0,-5,-2],'potential levels')
    }
    const d=nums(shot('P23-1_4',2),'data-displacement')
    same(d.length,18,'equal-time displacement count')
    const total2=vals=>vals.reduce((a,b)=>a+b*b,0)
    need(total2(d.slice(0,9))<total2(d.slice(9)),'mean square displacement')
    blind('P23-1_1',/33\.3/)
    blind('P23-1_3',/总动能最大/)
    const [A,B]=nums(shot('P23-2',3),'data-column-count')
    const [m,n]=nums(shot('P23-2',3),'data-layer-count')
    same([A*m,B*n],[8,8],'same oil volume in two packings')
    for(const i of [0,1,2]){
      const [outer,actual]=nums(shot('P23-2_0',i),'data-oil-scale')
      need(outer>actual,'outside contour')
      const drops=attr(shot('P23-2_1',i),'data-drop')
      same(drops.length,50,'solution drops')
      same(drops.filter(x=>x==='ochre').length,i?1:0,'selected drop')
      const grid=shot('P23-2_2',i)
      same(nums(grid,'data-grid-columns')[0]*nums(grid,'data-grid-rows')[0],800,'equivalent squares')
      const cube=nums(shot('P23-2_3',i),'data-cube-edge')
      same(cube.filter(x=>x===20).length,27,'liquid volume model')
      const trial=shot('P23-2_4',i)
      same(attr(trial,'data-drop').length,3,'first and second drops')
      const [a,b]=nums(trial,'data-oil-scale')
      near((b/a)**2,400/240,'observed areas')
      near(2*(a/b)**2,1.2,'thickness ratio')
    }
    blind('P23-2_0',/偏小|偏大/)
    blind('P23-2_1',/0\.020|0\.001/)
    blind('P23-2_2',/1\.5|200 cm/)
    blind('P23-2_3',/75 cm|平均间距/)
    blind('P23-2_4',/1\.20/)
  })


  run('P24',()=>{
    for(const i of [0,1,2]){
      const gas=shot('P24-1',i),[a,b]=nums(gas,'data-depth')
      same(nums(gas,'data-gas-count'),[12,12],'sealed quantity')
      near(b/a,i===2?4/3:1,'fixed or mobile piston')
      same(nums(shot('P24-1_1',i),'data-fraction'),i===2?[.5,.8]:[.5],'gauge pressure')
      const fill=shot('P24-1_4',i), [w1,w2]=nums(fill,'data-chamber')
      near(w1/w2,3,'connected volumes')
      same(nums(fill,'data-gas-count'),i?[9,3]:[12],'transfer into vacuum')
    }
    const [r,s]=tags(shot('P24-1_2',2),'[data-bubble] circle').filter(c=>
      c.getAttribute('stroke-width')==='1.95').map(c=>+c.getAttribute('r'))
    near((s/r)**3,6.3/3,'expansion and warming')
    same(nums(shot('P24-1_3',1),'data-gas-count'),[12,6],'after venting')
    same(nums(shot('P24-1_3',3),'data-gas-count'),[6,6],'equivalent amount released')
    blind('P24-1_1',/80 kPa|180 kPa/)
    blind('P24-1_2',/6\.3/)
    blind('P24-1_3',/50%|一半|3\.0 L/)
    blind('P24-1_4',/180 kPa/)
    for(const [key,ratios,kind] of [
      ['P24-2',[1/1.4,1.28/1.4,1],'top'],
      ['P24-2_3',[20/24,1,1],'top'],
      ['P24-2_4',[5/4,1,1],'bottom'],
    ])ratios.forEach((value,i)=>{
      const current=shot(key,i)
      same(attr(current,'data-side'),[kind],key+' support direction')
      near(nums(current,'data-depth')[0]/nums(current,'data-stop')[0],value,key+' stroke')
    })
    blind('P24-2_1',/120 kPa/)
    blind('P24-2_2',/450|120 kPa/)
    blind('P24-2_3',/150 N|24 J|360 K/)
    blind('P24-2_4',/320|300 N/)
    same(new Set(nums(shot('P24-3_0',1),'data-orientation')).size,9,'multiple grain orientations')
    const [d1,d2,d3]=nums(shot('P24-3',1),'data-droplet')
    near(d1**3+d2**3,d3**3,'conserved droplet volume')
    need(d1**2+d2**2>d3**2,'drop surface area')
    same(nums(shot('P24-3',2),'data-rise'),[40,-40],'wetting and non-wetting')
    same(nums(shot('P24-3_3',2),'data-down-mn'),[-6,4,2],'rod force balance')
    const [h,k]=[2,3].map(i=>nums(shot('P24-3_3',i),'data-film-height')[0])
    near((k-h)/nums(shot('P24-3_3',3),'data-span')[0],.5,'rod travel relative to length')
    const cap=shot('P24-3_4',3)
    const [a,b]=nums(cap,'data-bore'),[u,v]=nums(cap,'data-rise')
    near(a/b,2,'half bore')
    near(a*u,b*v,'capillary rise')
    blind('P24-3_0',/多晶体/)
    blind('P24-3_1',/升高|凹液面|边缘高/)
    blind('P24-3_2',/4 mN/)
    blind('P24-3_3',/2 mN|6 mN/)
    blind('P24-3_4',/2π|2γ/)
  })


  run('P25',()=>{
    const energy=(id,i,vec)=>{
      const e=nums(shot(id,i),'data-energy')
      same(e,vec,id+' signed energy flows')
    }
    energy('P25-1',0,[50,-90])
    energy('P25-1_1',1,[120,-80])
    energy('P25-1_4',2,[450,-170])
    energy('P25-2',1,[800,-560,-240])
    energy('P25-2_2',2,[12,-18,6])
    energy('P25-2_4',3,[9,-12.6,3.6])
    same(nums(shot('P25-2',2),'data-power'),[960],'four cycles')
    for(const item of tags(shot('P25-2_1',2),'[data-kj]')){
      near(+item.querySelector('rect').getAttribute('width')/+item.dataset.kj,130,'energy bar scale')
    }
    const work=(key,i,expected)=>{
      const s=shot(key,i)
      const integrate=points=>points.split(' ').map(pt=>pt.split(',').map(Number))
        .reduce((sum,[v,p],k,arr)=>!k?sum:sum+(v-arr[k-1][0])*(p+arr[k-1][1])/2,0)
      same(attr(s,'data-pv').map(integrate),expected,key+' leg work')
      near(integrate(attr(s,'data-shade')[0]),expected.reduce((s,x)=>s+x),key+' shaded area')
    }
    work('P25-1_2',1,[450])
    work('P25-1_3',2,[200])
    work('P25-1_3',3,[400])
    work('P25-2_3',1,[900,-300])
    blind('P25-1_0',/温度升高|内能增大/)
    blind('P25-1_1',/40 J/)
    blind('P25-1_2',/450 J|1050 J/)
    blind('P25-1_3',/400 J|200 J/)
    blind('P25-1_4',/170 J/)
    blind('P25-2_0',/违反|不能|错误/)
    blind('P25-2_1',/37\.5%|0\.9 kJ/)
    blind('P25-2_2',/18 kJ|6 kJ/)
    blind('P25-2_3',/600 J|900 J|40%/)
    blind('P25-2_4',/9\.0 MJ|3\.6 MJ/)
  })

  return n
}"""


if __name__ == '__main__':
    with sync_playwright() as p:
        browser = p.chromium.launch(executable_path=os.getenv('CHROMIUM', '/usr/bin/chromium'))
        page = browser.new_page(reduced_motion='reduce')
        page.route('**/*', lambda r: local(r) if r.request.url.startswith(BASE) else r.abort())
        errors = []
        page.on('pageerror', lambda exc: errors.append(str(exc)))
        page.goto(BASE, timeout=70000)
        checks = page.evaluate(SCIENCE, sys.argv[1:])
        assert checks and not errors, errors[:4]
        browser.close()
        print('PASS', checks, 'scientific diagram checks')
