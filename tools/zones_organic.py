"""Check the material-analysis expeditions, including their numerical models.

    python3 tools/zones_organic.py
    python3 tools/zones_organic.py C16 C18-4
    LIHUAGO_RELEASE=1 python3 tools/zones_organic.py
"""
import os
import sys

from playwright.sync_api import sync_playwright

from exercise_all import BASE, local

# Independently solve each workshop. Each entry lists accepted selector settings.
SOLUTIONS = {
    "C16-1": [[1, 1, 1]],  # C4H6O2, 20 mmol gives 1.72 / 3.52 / 1.08 g
    "C16-2": [[2, 1]],  # pentan-3-one, two equivalent ethyl groups
    "C16-3": [[0, 2, 1]],  # P, four fresh 5 mL portions, lower phase
    "C17-1": [[2, 2], [2, 4]],  # 2,3-dimethylbutane; D and F are the distal methyls
    "C17-2": [[2, 2, 1]],  # propanal + butanone, anti-oriented ethyl groups
    "C17-3": [[2, 3, 1], [3, 2, 1]],  # meta i-Pr and t-Bu, either drawing orientation
    "C18-1": [[2, 1]],  # Br on C3, adjacent H on C2
    "C18-2": [[3, 2, 1]],  # 6 mmol phenol, 4 benzyl alcohol, 2 benzoic acid
    "C18-3": [[3, 2, 3]],  # 3 mmol 4-oxopentanal, 8 mmol available Ag(I)
    "C18-4": [[0, 1, 1]],  # cuts A and D, 2 acetates plus 1 phenoxide
    "C18-5": [[3, 1]],  # butan-2-one plus marked ethyl fragment
    "C19-1": [[1, 3, 1]],  # 8 starch packets, six hydrolysed, three quarters recovered
    "C19-2": [[1, 1, 2]],  # one open hexapeptide and two open tetrapeptides
    "C19-3": [[2, 1, 2]],  # aggregate base counts only, A=3 T=2 G=3 C=4 on strand I
    "C20-1": [[1, 1, 2]],  # 1,4-polyisoprene, 0.15 mol of repeating units
    "C20-2": [[1, 2, 1]],  # 4 diacid, 5 diol, two chains give 7 ester links and 3 hydroxyl ends
    "C21-1": [[1, 0, 1]],  # first and second crop washed once, 16.50 g in 16.90 g
    "C22-1": [[2, 0, 1]],  # three large cases over ten rounds, 12 L and 2400 g
    "C23-1": [[1, 1, 2]],  # 0.50 g of B at 30 min gives c = 15 mg/L and q = 65 mg/g
    "C24-1": [[1, 3]],  # 2 mmol oxide and 4 mmol metal, 4 mmol H+ and 8 mmol Fe(III)
    "C24-2": [[2, 3]],  # Ag+ = 10 nmol/L, Br- remaining 0.05 mmol/L; four rinses
    "C24-3": [[1, 2, 1]],  # 60 g hydrate, 120 g mother liquor and 12 g salt returned
    "C25-1": [[1, 2, 1]],  # independent H₂O and CO₂ uptake, full sweep
    "C25-2": [[1, 1, 2]],  # first colourless drop in the requested interval
    "C25-3": [[1, 0, 2]],  # matched temperature and first qualifying crossing
}

AUDIT = r"""([id,expected])=>{
 const m=islandMissions[id],skill=bySkill[id]
 const need=(ok,why)=>{if(!ok)throw Error(id+' '+why)}
 need(m&&skill&&m.title&&m.brief&&m.intro&&islandCrew[m.crew],'metadata')
 const list=new Set(), checks=new Set()
 const root=document.createElement('div')
 root.style='width:264px;position:absolute;top:0;left:0;background:#fff'
 document.body.append(root)
 let plots=0,n=0
 function art(plate,where){
   need(plate&&!/NaN|Infinity|undefined/.test(plate),'invalid SVG '+where)
   root.innerHTML=plate
   const svg=root.querySelector('svg[role=img]')
   need(svg?.getAttribute('aria-label')&&svg.querySelector('title'),'diagram name '+where)
   const box=svg.getBoundingClientRect(),old=[]
   need(box.width>20&&box.height>20,'empty SVG '+where)
   for(const el of svg.querySelectorAll('text')){
      const name=el.textContent,b=el.getBoundingClientRect()
      need(b.left>=box.left-1&&b.right<=box.right+1&&b.top>=box.top-1&&b.bottom<=box.bottom+1,'clipped '+where+': '+name)
      for(const [msg,r] of old){
       const dx=Math.min(b.right,r.right)-Math.max(b.left,r.left)
       const dy=Math.min(b.bottom,r.bottom)-Math.max(b.top,r.top)
       need(dx<1||dy<1,'overlap '+where+' '+name+' / '+msg)
      }
      old.push([name,b])
   }
   plots++
 }
 const texts=obj=>{
   if(typeof obj==='string')list.add(obj)
   else if(obj&&typeof obj==='object')Object.values(obj).forEach(texts)
 }
 for(const key of ['observe','discover','derive','guide']){
   const block=m[key]
   need(block.title&&block.lead&&block.figure&&block.steps?.length,key)
   need((key==='observe'?block.steps.length===1:key==='discover'?block.steps.length<=2:block.steps.length>=2&&block.steps.length<=4),'count '+key)
   texts(block.lead)
   block.steps.forEach((step,i)=>{
     const what=key+' '+i
     need(step.prompt&&step.why&&step.hints?.length>=2&&step.hints.length<=3,what+' instruction')
     need(!checks.has(step.prompt)&&![...skill.qs,skill.transfer].some(q=>q.text===step.prompt),'duplicate '+what)
     checks.add(step.prompt)
     if(step.options){
       need(step.options.length>=2&&new Set(step.options).size===step.options.length,what+' distractors')
       need(Array.isArray(step.feedback)&&step.feedback.length===step.options.length&&step.feedback.every(Boolean),what+' feedback')
     }else{
       need(Number.isFinite(step.answer)&&typeof step.feedback==='string',what+' number')
     }
     texts(step)
     const plate=d=>typeof block.figure==='function'?block.figure(i,d):block.figure
     art(plate(false),what+' locked')
     art(plate(true),what+' review')
     n++
   })
 }
 need(n>=6,'too few steps')
 const w=m.operate.mount.spec,config=w.controls
 need(config.length>=1&&config.length<=4&&w.goal&&w.hints.length>=2&&w.hints.length<=3,'controls')
 texts([m.operate.lead,w.goal,w.hints,config])
 let combos=[[]]
 for(const {labels} of config){
   need(labels.length>=2,'selector')
   combos=combos.flatMap(a=>labels.map((_,j)=>[...a,j]))
 }
 const initial=config.map(c=>c.start??0)
 need(w.check(initial)!==true,'start already solves task')
 let wins=0
 const bars=text=>parseFloat(text)
 const close=(x,y)=>Math.abs(x-y)<0.00001
 for(const v of combos){
   const value=w.check(v),ans=expected.some(a=>String(a)===String(v))
   need((value===true)===ans,'incorrect outcome '+v+' '+value)
   const msg=ans?(typeof w.pass==='function'?w.pass(v):w.pass):value
   need(typeof msg==='string'&&msg.length&&(!ans||msg.length<=120),'explanation '+v)
   const state=w.picture(v,false)
   art(state,'workshop '+v)
   if(ans){wins++;art(w.picture(v,true),'workshop completed '+v)}
   const meters=w.meters?w.meters(v):[]
   need(meters.length<=4&&meters.every(a=>a.length===2&&a[0]&&String(a[1]).length),'meters')
   texts([meters,msg])
   const [a,b,c]=v
   if(id==='C16-1'){
     const x=a+3,y=4+2*b,z=1+c
     need(+meters[1][1]===12*x+y+16*z,'molecular mass '+v)
     const labels=Array.from(root.querySelectorAll('text'),e=>e.textContent).filter(s=>s.endsWith(' g'))
     const want=[.02*meters[1][1],.02*44*x,.01*18*y]
     need(want.every((m,i)=>labels[i*2+1]===m.toFixed(2)+' g'),'combustion '+v)
   }
   if(id==='C16-2'){
     const peaks=[ [2,3,4,3], [1,3,4,3], [3,2,5,4] ]
     need(bars(meters[1][1])===peaks[a][b],'symmetry '+v)
     const total=[...root.querySelectorAll('text')].map(e=>e.textContent).filter(s=>/^\d+$/.test(s)).reduce((x,y)=>x+Number(y),0)
     need(total===2*(1+a+[1,2,3,3][b]),'integral sum '+v)
   }
   if(id==='C16-3'){
     const n=2**b,k=a?2:4,retained=100/(1+k*20/(40*n))**n
     need(close(bars(meters[2][1]),+retained.toFixed(1)),'distribution '+v)
   }
   if(id==='C17-1'){
     need(bars(meters[0][1])===[5,4,4,5][a],'longest path '+v)
     need(bars(meters[1][1])===[1,2,3,2,1+a][b],'separation '+v)
     const all=[...root.querySelectorAll('text')].map(e=>e.textContent)
     const hs=all.slice(0,12).filter((x,k)=>k%2===1)
     need(hs.length===6&&hs.reduce((n,x)=>n+['C','CH','CH₂','CH₃'].indexOf(x),0)===14,'valence '+v)
   }
   if(id==='C17-2'){
     const x=[1,2,3,3][a]+[2,3,4][b]
     need(meters[0][1]==='C'+'₀₁₂₃₄₅₆₇₈₉'[x]+'H'+String(2*x).split('').map(n=>'₀₁₂₃₄₅₆₇₈₉'[n]).join(''),'hydrocarbon '+v)
     need(meters[1][1]===((a===1&&b===0)||(a===2&&b===1)?'一种':'两种'),'cleavage '+v)
     need(w.picture([a,b,1-c],false)!==state,'orientation '+v)
   }
   if(id==='C17-3'){
     const index=n=>String(n).split('').map(x=>'₀₁₂₃₄₅₆₇₈₉'[x]).join('')
     need(meters[0][1]==='C'+index(8+a+b)+'H'+index(10+2*a+2*b),'arene '+v)
     need(bars(meters[1][1])===8+3*(Number(a===3)+Number(b===3)),'retained carbons '+v)
     need(bars(meters[2][1])===3-a&&bars(meters[3][1])===3-b,'benzylic H '+v)
     const acids=[...root.querySelectorAll('text')].filter(t=>['COOH','HOOC'].includes(t.textContent))
     need(acids.length===Number(a<3)+Number(b<3),'carboxyl groups '+v)
   }
   if(id==='C18-1'){
     const neigh=[[1],[0,2,5],[1,3],[2,4],[3],[1]]
     need(bars(meters[1][1])===4-neigh[b].length-Number(a===b),'candidate hydrogens '+v)
     need(state.includes('双键两端的编号')===neigh[a].includes(b),'elimination route '+v)
     need(state.includes('该碳仍带 '+(3-neigh[a].length)+' 个氢'),'hydrolysis '+v)
   }
   if(id==='C18-2'){
     const amounts=[2*a,2*b,2*c]
     const want=[amounts.reduce((sum,x)=>sum+x,0)/2,amounts[0]+amounts[2],amounts[2]]
     need(want.every((x,k)=>meters[k][1]===x+' mmol'),'selectivity '+v)
   }
   if(id==='C18-3'){
     const demand=[2,0,4,2][a]*(b+1),can=2+2*c
     need(bars(meters[0][1])===Math.min(can,demand),'silver available '+v)
     need(bars(meters[0][1])+bars(meters[1][1])===can,'Ag balance '+v)
     need(bars(meters[2][1])===(1+b)*(a>=2?2:1),'carbonyl count '+v)
   }
   if(id==='C18-4'){
     need(bars(meters[0][1])===1-a+b,'ester oxygen trace '+v)
     need(bars(meters[1][1])===c+2,'equivalents reserved '+v)
     need(state.includes('标记 '+(a?'B':'A')+'、'+(b?'D':'C')),'cleavage labels '+v)
   }
   if(id==='C18-5'){
     need(bars(meters[0][1])===[2,3,3,4,5][a]+[1,2,3,3][b],'chain mapping '+v)
     need(bars(meters[1][1])===Number(a<2),'carbinol H '+v)
     need(state.includes('*'+['CH₃','CH₂CH₃','CH₂CH₂CH₃','CH(CH₃)₂'][b]),'marked carbon '+v)
   }
   if(id==='C19-1'){
     const initial=12.96*(a+1),fraction=b/4,loss=(2-c)/4
     const amount=initial*fraction*180/162
     const known=[initial*(1-fraction),amount-initial*fraction,amount,amount*loss]
     need(known.every((value,k)=>close(bars(meters[k][1]),value)),'starch mass balance '+v)
     need(close(initial+bars(meters[1][1]),bars(meters[0][1])+bars(meters[2][1])),'mass discrepancy '+v)
     need(state.includes('水解 '+(a+1)*b+' 格')&&state.includes('收集进度 '+(1-loss)*100+'%'),'packet allocation '+v)
   }
   if(id==='C19-2'){
     const total=12+2*a,ends=b+c
     const labels=[...root.querySelectorAll('text')].filter(t=>+t.getAttribute('y')<180).map(t=>t.textContent)
     need(+bars(meters[0][1])===total&&bars(meters[1][1])===Number(b===0)+Number(c===0),'graph sizes '+v)
     need(labels.filter(t=>t==='N').length===ends&&labels.filter(t=>t==='C').length===ends,'open peptide termini '+v)
     for(let j=0;j<2;j++){
      const n=(a+j>=2?8:6),g=v[j+1],chain=meters[2+j][1]
      need(chain===(g===0?'无开链':Array(g).fill(String(n/g)).join('、')+' 个残基'),'connected components '+v)
     }
     need(root.querySelectorAll('svg path[stroke-width="3"]').length===total-ends,'bond count '+v)
   }
   if(id==='C19-3'){
     const labels=[...root.querySelectorAll('text')].map(t=>t.textContent)
     const alpha=labels.slice(2,18).filter((_,k)=>k%4===0).map(Number)
     const beta=labels.slice(2,18).filter((_,k)=>k%4===2).map(Number)
     const one=[a+1,b+1,c+1,9-a-b-c]
     need(one.every((q,j)=>q===alpha[j]&&q===beta[j]),'paired counts '+v)
     need(labels.slice(2,18).filter((_,j)=>j%2===1).join('')==='ATTAGCCG','pair types '+v)
     need([one[3],one[1],one[0]+one[1],12-one[0]-one[1]].every((q,j)=>bars(meters[j][1])===q),'whole/strand counts '+v)
   }
   if(id==='C20-1'){
     const mol=0.05*(c+1),M=12*(a+4)+6+2*a
     need(bars(meters[1][1])===M&&close(bars(meters[2][1]),M*mol)&&close(bars(meters[3][1]),mol),'diene mass '+v)
     const carbon=Array.from(root.querySelectorAll('text'),t=>t.textContent)
     need(carbon.includes('CH=CH₂')===(!a&&!b||a===1&&!b)&&carbon.includes('C(CH₃)=CH₂')===(a===2&&!b),'pendant alkene '+v)
     need(carbon.filter(x=>x==='CH₃').length===a+(b?a:Number(a>0)),'methyl groups '+v)
     need(state.includes((b?'1,4':'1,2')+' 加聚'),'polyaddition '+v)
   }
   if(id==='C20-2'){
     const acid=a+3,alcohol=b+3,chains=c+1
     const ester=Math.min(acid+alcohol-chains,2*acid,2*alcohol)
     const loose=Math.abs(acid-alcohol)>chains?Math.abs(acid-alcohol)-chains:0
     const balance=[ester,loose,2*acid-ester-(acid>alcohol?2*loose:0),2*alcohol-ester-(alcohol>acid?2*loose:0)]
     need(balance.every((n,j)=>n===bars(meters[j][1])),'end groups '+v)
     const chainLabels=[...root.querySelectorAll('text')].filter(t=>+t.getAttribute('y')>65&&+t.getAttribute('y')<210)
     const ends=chainLabels.filter(t=>['COOH','OH'].includes(t.textContent))
     need(ends.length===2*chains&&ends.filter(t=>t.textContent==='OH').length===balance[3],'drawn chain ends '+v)
     for(const y of new Set(chainLabels.map(t=>t.getAttribute('y')))){
      const row=chainLabels.filter(t=>t.getAttribute('y')===y&&/^[AB]$/.test(t.textContent)).map(t=>t.textContent).join('')
      need(row.length>=2&&!/(A{2}|B{2})/.test(row),'alternating residues '+v)
     }
   }
   if(id==='C21-1'){
     const batches=1+a+b
     const salt=12+5*a+2*b-batches*c/4
     const impurity=(.2+.6*a+1.2*b)/Math.pow(2,c)
     need(close(bars(meters[0][1]),salt)&&close(bars(meters[1][1]),impurity)&&close(bars(meters[2][1]),salt+impurity),'dry balance '+v)
     need((salt/20>=.82&&salt/(salt+impurity)>=.975)===ans,'shipping limits '+v)
   }
   if(id==='C22-1'){
     const n=b+3,trips=n*10,newCases=n*(a===2?1:2)
     const fixed=[115,220,580][a]*newCases
     const service=trips*((a===0?6:8)+(c?14:5))
     const water=trips*(c?.4:1.5)
     need([newCases,fixed,service,water].every((y,j)=>close(bars(meters[j][1]),y)),'packing ledger '+v)
     need((n*(4+2*a)>=24&&water<=20&&(fixed+service)/240<=10.5)===ans,'packing constraints '+v)
   }
   if(id==='C23-1'){
     const levels=[[54,46,42],[42,34,29],[35,26,23],[40,31,27],[27,19,15],[20,14,11]]
     const y=levels[3*a+b][c],m=.25*(b+1)
     need(close(bars(meters[0][1]),y)&&close(bars(meters[1][1]),m)&&close(bars(meters[2][1]),.5),'sample '+v)
     need((y<=15&&(80-y)/(m*2)>=60)===ans,'adsorption '+v)
   }
   if(id==='C24-1'){
     const original=[2,4,5][a],dissolved=Math.min(original,b+1)
     const oxide=6-original
     need([oxide,original,2*oxide,oxide+dissolved].every((n,j)=>bars(meters[j][1])===n),'leaching and acid '+v)
     need(state.includes('亚铁离子 '+(2*dissolved)+'、剩余铁离子 '+(2*(b+1-dissolved)))&&state.includes('滤渣含金属铜 '+(original-dissolved)),'redox '+v)
   }
   if(id==='C24-2'){
     const silver=[2,5,10,20,40][a]*1e-9
     const remain=5e-13/silver*1e3,cl=Math.min(10,1.8e-10/silver*1e3)
     let tracer=100
     for(let j=0;j<=b;j++)tracer=tracer/(1+4/(b+1))
     need(close(bars(meters[0][1]),remain)&&close(bars(meters[1][1]),10-cl)&&Math.abs(bars(meters[2][1])-tracer)<.0051,'halide separation '+v)
     need((remain<=.050001&&cl===10&&tracer<=7)===ans,'rinse and threshold '+v)
   }
   if(id==='C24-3'){
     const [mc,s,h]=meters.map(m=>bars(m[1]))
     need(Math.abs(.6*mc+s-60)<.009&&Math.abs(.4*mc+h+10*b-140)<.008,'salt and water '+v)
     need(Math.abs(100*s/h-20-5*a)<.02,'mother liquor '+v)
     const actual=state.match(/返回的溶液共 ([0-9.]+) g/)
     need(actual&&Math.abs(+actual[1]-(s+h)*(c+1)/4)<.015,'return flow '+v)
     need((Math.abs(mc-60)<.01&&Math.abs(s*(c+1)/4-12)<.01)===ans,'shipment '+v)
   }
   if(id==='C25-1'){
     const gains=meters.map(m=>bars(m[1]))
     need(close(gains.reduce((x,y)=>x+y,0),1.86),'mass across train '+v)
     const h=c?.54:.45,k=c?1.32:1.10
     const want=[(a?h:0)+(a===2?k:0),(!a&&b?h:0)+(a!==2&&b===2?k:0),c?0:.31,(!a&&!b?h:0)+(a!==2&&b!==2?k:0)]
     need(want.every((n,j)=>close(gains[j],n)),'selective catch '+v)
   }
   if(id==='C25-2'){
     const sample=[10,20,25][a],last=[10,20,25][b]+.05*c,needMl=1.005*sample
     need([sample,last-.05,last].every((x,j)=>close(bars(meters[j][1]),x)),'paired delivery '+v)
     const blue=q=>q+1e-9<needMl
     need(meters[3][1]===(blue(last)?'有蓝色':'无蓝色'),'iodine transition '+v)
     need((blue(last-.05)&&!blue(last)&&last>=19&&last<=21)===ans,'first crossing '+v)
     need([...root.querySelectorAll('text')].filter(t=>t.textContent==='仍有蓝色').length===Number(blue(last-.05))+Number(blue(last)),'paired colours '+v)
   }
   if(id==='C25-3'){
     const table=[[31,67,null,null],[18,36,60,null],[13,27,44,69],[8,18,30,46],[24,49,75,null],[7,16,29,43]]
     const u=table[a][c],t=table[3+b][c],temp=[30,20,40][b]
     need(bars(meters[0][1])===20+10*a&&bars(meters[1][1])===temp,'temperatures '+v)
     need([u,t].every((q,j)=>meters[2+j][1]===(q?q+' s':'未达到')),'observed times '+v)
     need((temp===20+10*a&&c>=2&&Boolean(u&&t)&&u===2*t)===ans,'matched progress '+v)
     const circles=[...root.querySelectorAll('circle')].filter(o=>+o.getAttribute('r')===7)
     need(circles.length===Number(Boolean(u))+Number(Boolean(t)),'marked intersections '+v)
   }
 }
 need(wins===expected.length&&wins>0,'solutions')
 root.innerHTML=[...list].map(s=>'<p>'+esc(s)+'</p>').join('')
 islandMath.typeset(root)
 need(!islandMath.errors.length&&!root.querySelector('.katex-error,.math-error'),'formula '+islandMath.errors.slice(-2))
 for(const p of root.children)need(!/\$|\\[A-Za-z]+/.test(p.innerText),'unrendered '+p.innerText)
 const math=root.querySelectorAll('.katex').length
 root.remove()
 return [n,plots,combos.length,math]
}"""

VISIT = r"""([id,answer])=>{
 const m=islandMissions[id],s=bySkill[id]
 const need=(ok,why)=>{if(!ok)throw Error(location.hash+' '+innerWidth+' px '+why)}
 const one=sel=>document.querySelector(sel)
 const tap=sel=>{
   const b=one(sel);need(b&&!b.disabled&&b.getClientRects().length,'button '+sel)
   b.click()
 }
 const control=k=>tap('[data-station="'+k+'"]')
 const pick=k=>tap('[data-quest="'+k+'"]')
 const check=()=>{
   const host=one('#questPage');islandMath.typeset(host)
   need(host&&host.querySelector('.artboard svg[role=img]'),'scene')
   need(!islandMath.errors.length&&!host.querySelector('.katex-error,.math-error'),'formula')
   need(document.documentElement.scrollWidth<=innerWidth+1,'page overflow')
   for(const z of host.querySelectorAll('button:not(.enlarge),.station-board,.station-slots,.quest-tutor,.quest-feedback,.quest-hints')){
     const r=z.getBoundingClientRect()
     if(!r.width)continue
     need(r.left>=-1&&r.right<=innerWidth+1&&z.scrollWidth<=z.clientWidth+4,'overflow: '+z.className+' '+z.textContent.slice(0,48))
   }
 }
 const go=(n,i=0)=>jump('quest/'+id+'/'+n+'/'+(i+1),true)
 go(2);check()
 control('test')
 need(one('.station-grid .rethink')&&!tripState(s).operation,'failed start')
 control('cue');control('pin')
 answer.forEach((x,j)=>control('set.'+j+'.'+x))
 check()
 control('back')
 need([...document.querySelectorAll('[data-axis]')].every((e,i)=>e.children[m.operate.mount.spec.controls[i].start??0].getAttribute('aria-pressed')==='true'),'pinned')
 answer.forEach((x,j)=>control('set.'+j+'.'+x))
 control('test');check()
 need(one('.station-grid .success')&&tripState(s).operation,'workshop acceptance')
 go(1);go(2)
 need(one('.station-grid .success'),'saved state')
 for(const stage of [1,3,4,5]){
   const block=m[tripKeys[stage]]
   for(const [i,task] of block.steps.entries()){
     go(stage,i);check()
     const row=tripTask(s,stage,i)
     const image=()=>one('#questPage .artboard svg[role=img]').getAttribute('aria-label')
     const expected=done=>{
       const temp=document.createElement('div')
       temp.innerHTML=typeof block.figure==='function'?block.figure(i,done):block.figure
       return temp.querySelector('svg').getAttribute('aria-label')
     }
     const enter=(wrong=false)=>{
       if(task.options)pick('pick'+row.order.indexOf(wrong?1:0))
       else {
          const input=one('#questField')
          input.value=wrong?'99999997':String(task.answer)
          input.dispatchEvent(new Event('input',{bubbles:true}))
       }
       pick('answer')
     }
     need(!row.result&&!one('#questFeedback')&&image()===expected(false),'locked')
     enter(true);check()
     need(row.result==='wrong'&&image()===expected(false),'wrong response')
     pick('adjust')
     for(const _ of task.hints)pick('hint')
     check()
     enter();check()
     need(row.result==='correct'&&image()===expected(true),'correct')
   }
 }
 return true
}"""


def run(browser, topics):
    errors = []
    pg = browser.new_page(viewport={"width": 320, "height": 848}, reduced_motion="reduce")
    pg.route(BASE + "**", local)
    pg.on("pageerror", lambda e: errors.append(str(e)))
    pg.goto(BASE, timeout=60000)
    ids = pg.evaluate(r"Object.keys(bySkill).filter(k=>/^C(1[6-9]|2[0-5])-/.test(k)).sort()")
    if topics:
        ids = [s for s in ids if s.startswith(tuple(topics))]
    else:
        assert ids == sorted(SOLUTIONS), (ids, sorted(SOLUTIONS))
    assert ids
    stats = []
    for name in ids:
        stats.append(pg.evaluate(AUDIT, [name, SOLUTIONS[name]]))
        assert not errors, errors[:4]
    print("PASS", len(ids), "missions; steps, SVG states, selector settings, formulas:", list(map(sum, zip(*stats))), flush=True)
    pg.close()
    for width in [320, 412, 1160]:
        page = browser.new_page(viewport={"width": width, "height": 850}, reduced_motion="reduce")
        page.on("pageerror", lambda e: errors.append(str(e)))
        page.route(BASE + "**", local)
        page.goto(BASE, timeout=60000)
        for name in ids:
            page.evaluate(VISIT, [name, SOLUTIONS[name][0]])
            assert not errors, errors[:4]
        print("PASS", width, "px", len(ids), "stations; lock, wrong, retry, hints, pin, restore", flush=True)
        page.close()


if __name__ == "__main__":
    with sync_playwright() as worker:
        browser = worker.chromium.launch(executable_path=os.getenv("CHROMIUM", "/usr/bin/chromium"))
        run(browser, sys.argv[1:])
        browser.close()
