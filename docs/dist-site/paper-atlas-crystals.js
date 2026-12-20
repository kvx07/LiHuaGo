'use strict'
;
// paper-atlas-crystals.js
'use strict'
// The short scene records encode connectivity, substitutions, candidate
// structures and annotations. An unmarked bond represents a single bond.
;(()=>{
 const {ink,edge,gray,light,line,ivory,white,pine,teal,mint,fog,ice,blue,sea,brick,orange,rust,peach,warm,honey,sun,plum,lilac,num,rep,p,l,o,ellipse,g,f,crisp,group,tint,layer,r,dot,bulb,glyphs,t,sub,label,tag,chip,dash,arrow,vec,dim,brace,grid,axis,path,curve,xy,arc,arcArrow,hatch,pixels,tile,ball,panel,shelf,split,caption}=islandInk
 const {polygon,skeleton,ring,bond}=inkBonds
 const paper='#f6faf7'
 const species=(x,y,s,c=ink,n=15)=>inkBonds.species(x,y,s,c,n)
 const left=(x,y,s,c=ink,n=14)=>t(x,y,s,c,n,'start')
 const right=(x,y,s,c=ink,n=14)=>t(x,y,s,c,n,'end')
 const tip=(s,y=221,c=edge)=>t(180,y,s,c,14)
 const marks={'!':brick,'*':teal,'%':blue,'&':plum,'?':gray}
 function colored(v){
   return marks[v[0]]?[v.slice(1),marks[v[0]]]:[v,ink]
 }
 function word(x,y,v,size=14){
   const [s,c]=colored(v)
   return t(x,y,s,c,size)
 }
 function seq(v){
   const m=v[0],n=m==='='?2:m==='~'?3:1
   const [s,c]=colored(n>1?v.slice(1):v)
   return [s,c,n]
 }
 // Draw a named substituent along the given direction, anchored at
 // the bonded atom. Vertical multiletter groups may be offset with +.
 function branch(x,y,a,len,v,pad=0){
   if(!v||v==='.')return ''
   const [label,c,n]=seq(v),s=label.replace(/^\+/,'')
   const [px,py]=xy(x,y,pad,a),[u,w]=xy(x,y,len,a)
   let out=bond(px,py,u,w,n,c)
   if(s==='_')return out
   if(Math.abs(u-x)<3)return out+species(u+(s!==label?Math.max(0,s.length*4.2-4):0),w+(w>y?11:-11),s,c,14)
   return out+(u<x?right(u-2,w+5,s,c):left(u+2,w+5,s,c))
 }
 function cycle(name,x,y,arr){
   const [part,ds='',rot,size]=name.split('/')
   const n=part==='b'||part==='a'?6:+part.slice(1)
   const start=rot!==undefined?+rot:part==='a'?0:-90
   const R=+size||36
   const pts=polygon(x,y,R,n,start)
   const dbl=part==='b'||part==='a'?[0,2,4]:[...ds].map(Number)
   let out=skeleton(pts,dbl,ink,4.5,2.1),over=''
   for(const a of arr){
     const j=+a[0], [u,v]=pts[j],angle=start+j*360/n
     const [label,degree,len]=a.slice(1).split('/')
     if(label.startsWith('@')){
       const [s,c]=colored(label.slice(1))
       over+=dot(u,v,s.length===1?6:9,paper)+species(u,v,s,c,14)
     }else if(label.startsWith('#'))over+=dot(u,v,4.8,colored(label.slice(1))[1])
     else out+=branch(u,v,degree!==undefined?+degree:angle,+len||26,label)
   }
   return out+over
 }
 // Rows of explicitly labelled atoms, including bonds above/below.
 function row(x,y,arr,extent){
   const u=arr.map(node=>{
     const [a,up,dn]=node.split(':')
     const [s,c,n]=seq(a)
     const width=[...s].reduce((z,w)=>z+(/[₀-₉]/.test(w)?6.2:/[il]/.test(w)?4.4:/[A-Za-z0-9]/.test(w)?9.7:12.5),0)+5
     return {s,c,n,width,up,dn}
   })
   const width=u.reduce((s,p)=>s+p.width,0),gap=Math.min(34,(320-width)/(u.length-1||1))
   const half=(width+gap*(u.length-1))/2
   let at=x-half
   if(extent)extent.half=half
   return u.map(({s,c,n,width,up,dn},j)=>{
     const z=at+width/2
     const out=(j?bond(at-gap,y,at,y,n,c):'')+species(z,y,s,c,15)+branch(z,y,-90,39,up,11)+branch(z,y,90,39,dn,11)
     at+=width+gap
     return out
   }).join('')
 }
 const art={
   c:row,
   t:(x,y,v)=>word(x,y,v.join(' ')),
   T:(x,y,v)=>word(x,y,v.join(' '),16),
   h:(x,y,[u,v,c])=>dash(x,y,+u,+v,marks[c]||brick,1.8),
   w:(x,y,[u,v,c])=>arrow(x,y,+u,+v,marks[c]||teal,1.8),
   q:(x,y,[u,v,c])=>l(x,y,+u,+v,marks[c]||ink,1.9),
   m:(x,y,[v])=>dot(x,y,5,marks[v]||brick),
   z:(x,y,[n,h='jade',s=8])=>rep(+n,i=>ball(x+(i-(n-1)/2)*(2*s+4),y,+s,h))
 }
 function scene(spec){
   return spec.split(';').map(code=>{
     const [op,...arr]=code.trim().split(' ')
     const [name,u=180,v=122]=op.split(',')
     return art[name]?art[name](+u,+v,arr):cycle(name,+u,+v,arr)
   }).join('')
 }
 function teach([key,title,pic,first,middle,a,last,final,b]){
   examFigure(key,title,i=>{
     const head=[title,first,last][i]
     return tag(180,24,head,pine,14,0,fog)+scene([pic,middle,final][i])
   },[[first,a],[last,b]],228)
 }

 // Local functional groups and peptide fragments.
 art.cB=(x,y,[stage])=>g(x,y,
   species(-43,0,stage==='4'?'B⁻':'B',brick,17)+branch(-43,0,180,54,'R',13)+
   branch(-43,0,-90,36,'+OH',11)+branch(-43,0,90,36,'+OH',11)+
   (stage==='4'?bond(-28,0,36,0,1,teal):stage==='3'?arrow(30,-19,-24,-19,teal,2)+art.pair(30,0,['*','v']):'')+
   species(47,0,'O',teal,16)+branch(47,0,0,48,'R′',11)+(stage==='4'?'':branch(47,0,90,35,'H',11)))
 art.cLac=(x,y,[stage])=>g(x,y,cycle('r8//-112.5/42',0,0,[])+
   (stage==='open'?branch(-16,-39,-132,40,'H₂N')+branch(16,-39,-48,40,'COOH'):
    bond(-16,-39,-16,-59)+right(-10,-65,'HN',teal,15)+bond(-5,-70,16,-70)+
    bond(16,-70,16,-39)+bond(16,-70,40,-87,2)+species(49,-92,'O')+
    (stage?dash(4,-86,4,-51,brick,2):'')))
 art.cHair=(x,y,[stage])=>g(x,y,rep(2,j=>{
   const k=2*j-1
   return p('M'+k*63+' -52 q'+k*17+' 12 0 24 t0 24 t0 24 t0 24',j?blue:teal,5)+
   rep(2,m=>{
     const v=m*48-28
     return l(k*63,v,k*38,v,ink,2)+species(k*30,v,'S',brick,16)+
       (stage==='split'?bond(k*22,v,k*15,v)+species(k*9,v,'H'):
       j?l(-22,v,22,v,stage?teal:ink,2):'')
   })
 }))
 art.cStrand=(x,y)=>g(x,y,rep(2,j=>{
   const v=j?30:-28
   const n=j?10:8
   return rep(n,i=>{
     const u=(i-(n-1)/2)*23
     return (i?l(u-23,v,u,v,edge,3):'')+ball(u,v,7,j?'jade':'azure')
   })
 })+rep(2,k=>l(k?57.5:-57.5,-20,k?57.5:-57.5,22,brick,2.3)+word(k?88:-88,6,'!S—S'))+
   p('M-34.5 -36v-10h46v10',brick,2.3))
 art.cGlucose=(x,y)=>g(x,y,rep(3,i=>{
   const u=(i-1)*103
   return cycle('r6//0/29',u,0,['5@O','4+CH₂OH/-90/19'])+
     (i<2?l(u+29,0,u+42,0,ink,2)+species(u+51.5,0,'O',teal,16)+l(u+61,0,u+74,0,ink,2):'')
 })+l(-150,0,-132,0,ink,2)+l(132,0,150,0,ink,2))
 art.cNAG=(x,y,[stage])=>g(x,y,cycle('r6//0/45',0,0,['5@O', '4+CH₂OH/-90/18',
    '0'+(stage?'*OH':'OH'),'1NHCOCH₃/34/29','2HO/134/27','3'+(stage?'*HO':'HO')]))
 // Shapes stand for sugar units. An opened gap marks hydrolysis.
 art.cSugar=(x,y,[seq,mode,s='26'])=>g(x,y,rep(seq.length,j=>{
   const u=(j-(seq.length-1)*.5)*s*3
   const fr=seq[j]==='f',c=fr?brick:teal
   const pts=polygon(u,0,+s,fr?5:6,fr?-90:0)
   return (j&&mode!=='cut'?l(u-s*2,0,u-s,0,ink,2):
      j&&mode==='cut'?word(u-s*1.5,5,'＋'):'')+
      f('M'+pts.map(([v,w])=>v+' '+w).join('L')+'Z',fr?peach:fog)+
      rep(pts.length,i=>l(...pts[i],...pts[(i+1)%pts.length],c,1.8))+
      (s>17?word(u,5,fr?'!果':'*葡'):'')
 }))
 art.cCarb=(x,y,[s,mode])=>g(x,y,
     rep(4,i=>(i<3?l((i-1.5)*52+20,0,(i-.5)*52-20,0,ink,1.8):'')+
       p('M'+((i-1.5)*52-13)+' -14h26l7 14 -7 14h-26l-7 -14Z',s==='α'?teal:blue,2))+
     (mode?rep(3,i=>dash((i-1)*52,-19,(i-1)*52,19,brick,1.7)):''))
 art.cPaper=(x,y,[mode])=>g(x,y,rep(mode==='sheet'?2:1,j=>{
   const fibers=rep(7,i=>{
     const v=12*i-36
     return p('M-118 '+v+'q34 -6 68 1t72 0t79 -1',j?blue:teal,j?1.1:mode==='sheet'?2.3:4.8)+
       (mode==='raw'?rep(6,k=>dot(k*35-96+(i%2)*12,v+3,3.6,rust)):'')
   })
   return j?'<g transform="scale(2.8 .34) rotate(88)">'+fibers+'</g>':fibers
 }))
 // Cutaways of specific apparatus. Dimensions are schematic.
 art.cPrep=(x,y,[stage])=>{
   const gel=stage==='gel'||stage==='wet',focus=stage==='look'
   const bg=stage==='gel'?'#8dc6ea':stage==='wet'?'#c8aff0':'#bce1df'
   return g(x,y,p('M-13 -61v26a37 37 0 1 0 26 0v-26',glass,2,clear)+
     f('M-34.1 -8A35 35 0 1 0 34.1 -8Z',bg)+l(-34,-8,34,-8,blue,1.4)+
     r(-15,-69,30,10,rust)+l(-15,-67,15,-67,orange,2)+
     (gel?p('M-6 -57v-17h-10v-27M6 -57v-17h10v-27',glass,2)+
       rep(6,k=>ball((k%3-1)*10,-94+Math.floor(k/3)*10,4.7,stage==='gel'?'azure':'rose')):
       p('M13 -47h59M13 -54h59',glass,2)+p('M-4 6v-103a4 4 0 0 1 8 0V6Z',glass,1.7,white)+
       rep(8,i=>l(4,-93+3*i,0,-93+3*i,gray,1))+l(0,-80,0,7,brick,2.3)+dot(0,8,6,brick)+
       (focus?o(0,8,12,'none',brick,1.8)+dash(-49,-8,68,-8,teal,1.7):'')))
 }
 art.cReceiver=(x,y,[stage])=>{
   const bulb=['ball','rise'].includes(stage)
   const d=stage==='high'?-78:bulb?-37:-35
   return g(x,y,tube(0,0,'water',bulb?74:116,68,bulb?.58:.48)+

     rep(2,j=>{
       const k=j?1:-1
       return p('M-73 '+(-132+k*5)+'H'+k*5+(bulb?'V-117a18 18 0 0 '+j+' 0 34':'')+'V'+d,glass,2)
     })+(stage==='rise'?f('M-4 -37v-47a16.9 16.9 0 0 1 -12 -11h32a16.9 16.9 0 0 1 -12 11v47Z','#7ad1cf')+
       arrow(0,-42,0,-109,teal,2):stage==='back'?r(-4,-111,8,65,'#72c2c5')+arrow(0,-35,0,-120,brick,2):
       stage==='high'?dash(-45,-56,45,-56,teal,1.4):''))
 }
 art.cMol=(x,y,[k,c])=>g(x,y,rep(+k,j=>r(56*j,0,54,19,marks[c]||teal)+r(56*j+2,2,50,15,c==='!'?peach:fog)))
 art.cAA=(x,y)=>cycle('r5/2',x,y,['0@O','1=O','2OR′','3HO','4R'])

 // Atomic positions from the projections in the individual questions.
 art.cMn=(x,y,[mode])=>{
   const at=([i,j,k])=>[x+j*112-i*39,y-k*65+i*25]
   const surface=[.3,.7].flatMap(i=>[0,1].map(k=>[i,1-i,k]))
   const inside=[.3,.7].map(i=>[i,i,.5])
   const rack=seeds.map(p=>[0,1,2].map(j=>p[j]?'':l(...at(p),...at(p.map((v,k)=>j===k?1:v)),edge,1.5)).join('')).join('')
   return rack+(mode==='oxy'?'':seeds.concat([[.5,.5,.5]]).map(a=>ball(...at(a),7,'iris')).join(''))+
     (mode==='mn'?'':surface.concat(inside).map((a,i)=>ball(...at(a),6,mode&&i>3?'ochre':'jade')).join(''))
 }
 art.cCe=(x,y,[stage])=>{
   const {rack,at,atoms}=inkCrystal.layout(x,y,103)
   const ce=[[1,.5,.5],[.5,0,.5]]
   return rack+atoms([stage?null:'slate',null,stage?null:'slate'],{radius:6.4})+
     (stage==='face'?[0,1].map(k=>dash(...at([1,k,0]),...at([1,1-k,1]),teal,1.5)+dash(...at([k,0,0]),...at([1-k,0,1]),teal,1.5)).join(''):
       '')+
       ce.map(a=>ball(...at(a),7,'rose')).join('')
 }
 art.cComp=(x,y,values)=>g(x,y,values.map((v,j)=>{
    const u=(j-(values.length-1)/2)*58
    if(v==='.')return o(u,0,20,paper,gray,2)+dash(u-12,-12,u+12,12,gray,1.4)
    return art.ion(u,0,[v,({'Li⁺':'azure','La³⁺':'jade','Mg²⁺':'ochre','Ce⁴⁺':'ochre','Ce³⁺':'rose','Hg²⁺':'ochre'})[v]||'slate','21'])
 }).join(''))
 art.cMg=(x,y,[stage])=>{
   const {rack,atoms}=inkCrystal.layout(x,y,102)
   return rack+atoms((k,[i,j,z])=>{
     if(k===1&&j!==.5)return 'ochre'
     if(stage)return null
     if(k===1&&j===.5)return 'iris'
     if(k===2&&j!==.5)return 'jade'
     if(k===3)return 'azure'
   },{radius:[0,6.8,7.2,7]})
 }
 art.cTi=(x,y)=>g(x,y,rep(9,k=>{
   const u=(k%3)*40,v=Math.floor(k/3)*40
   return r(u-19,v-19,38,38,ice)+(k<8?ball(u,v,11,k<3?'azure':'jade'):o(u,v,10,paper,edge,2))
 }))
 art.cHg=(x,y,[stage])=>{
   const {at,base}=cRack(x,y,108,(k,[,j])=>k===2&&j===.5?stage==='cu'?null:'ochre':stage!=='hg'&&(k===0||k===2)?'azure':null)
   return base+
     (stage==='hg'?'':[[.25,.75,.25],[.75,.75,.75],[.25,.25,.75],[.75,.25,.25]].map(a=>ball(...at(a),6,'iris')).join(''))
 }
 art.cLiH=(x,y,[phase])=>{
   const {rack,at,atoms}=inkCrystal.layout(x,y,phase?89:101)
   const coords=[[0,.5,.5],[1,.5,.5]]
   return rack+atoms(['slate','azure','slate','azure'],{radius:[7,5.3,7,5.3]})+
    (phase?coords.map(a=>phase==='vac'?o(...at(a),7.5,paper,brick,1.8):ball(...at(a),7.5,'rose')).join(''):'')
 }
 art.cFace=(x,y)=>g(x,y,art.sq(0,-92,['92'])+l(0,0,46,-46,brick,3)+dash(0,-46,46,-46,gray,1.5)+
   dash(46,0,46,-46,gray,1.5)+rep(4,k=>ball(92*(k%2),-92*(k>>1),7,'slate'))+
   ball(46,-46,7,'slate')+word(46,25,'a')+word(11,-27,'!c'))

 art.cGC=(x,y,[mode])=>g(x,y,rep(3,j=>{
   const y0=42*(j-1),left=j!==0
   const group=(u,isDonor,k)=>{
      const txt=k===1?['O','N','HN'][j]:['NH','N','O'][j]
      return species(u,y0,txt,isDonor?brick:teal)+
        (isDonor?bond(u+k*14,y0,u+k*35,y0)+species(u+k*44,y0,'H',brick):'')
   }

   return group(-82,left,1)+group(82,!left,-1)+
     (mode==='all'||(mode&&j===0)?dash(left?-28:-72,y0,left?72:28,y0,teal,2):'')
 }))
 art.cPair=(x,y,[mode])=>g(x,y,rep(2,j=>{
   const k=j?1:-1,u=(mode==='ring'?36:59)*k
   return species(u,-27,'C')+bond(u,-16,u,16,mode==='ring'?1:2)+species(u,27,'CH')+
     branch(u,-27,-90,34,'+CH₃',10)+
     rep(2,i=>l(u+k*14,i?27:-27,u+k*41,i?36:-36,ink,2)+word(u+k*52,i?40:-32,'⋯'))
 })+(mode==='ring'?bond(-26,-27,26,-27,1,teal)+bond(-21,27,21,27,1,teal):
    mode?dash(-49,-27,49,-27,brick,2)+dash(-44,27,44,27,brick,2):''))
 art.cRib=(x,y,[mode])=>g(x,y,cycle('r5//-90/46',0,0,['0@O','4ROCH₂/197/21','1'+(mode?'B':'胸腺嘧啶')+'/-20/24',
    '3R′O/129/27','2H/32/31','2'+(mode==='rna'?'*+OH':'!H')+'/90/28'])+
   (mode?word(12,29,'2′')+word(27,-2,'1′'):''))
 art.cExtract=(x,y,[color])=>g(x,y,tube(0,0,color?'water':'#fff3be',99,62,46/99)+
     p('M-29 -46h58v-30h-58Z',rust,1,color||'#ed9d50')+l(-28,-46,28,-46,rust,1.3))
 art.cMolOil=(x,y)=>g(x,y,f('M0-57C-9-33-41-8-41 9A41 41 0 1 0 41 9C41-8 10-32 0-57Z','#543d32')+
   p('M-12 -22Q-45 16 -18 30',honey,4)+p('M-23 2l-2 9',white,2))

 // A shallower projection separates the interior sites from face centres.
 function cRack(x,y,a,populate){
    const at=([i,j,k])=>[x+a*(i+.23*k),y-a*(j+.18*k)]
    const rack=seeds.map(u=>u.map((v,j)=>v?'':l(...at(u),...at(u.map((w,n)=>n===j?1:w)),edge,1.5)).join('')).join('')
    const pts=[]
    for(const i of [0,.5,1])for(const j of [0,.5,1])for(const k of [0,.5,1]){
      const q=[i,j,k],color=populate(q.filter(v=>v===.5).length,q)
      if(color)pts.push(ball(...at(q),6.4,color))
    }
    return {at,base:rack+pts.join('')}
 }
 art.cNa=(x,y)=>{const {at,base}=cRack(x,y,108,k=>k===0||k===2?'iris':null)
    return base+pockets.map(a=>ball(...at(a),5,'azure')).join('')
 }
 art.cLess=(x,y,[s])=>g(x,y,r(0,-8,124,16,gray)+r(1,-7,122,14,ice)+r(0,-8,78,16,marks[s])+word(101,5,'y'))



 const {tube,beaker,bubbles,sediment,colors,vessel,conical,strip,bench,glass,clear}=inkLab
 art.jar=(x,y,[c='water',effect])=>tube(x,y+98,c,98,39,.59)+
  (effect==='gas'?bubbles(x,y+70,8,teal,6):
   effect==='oil'?r(x-17,y+25,34,15,'#f6d58f')+l(x-16,y+25,x+16,y+25,'#a6762e',1.6):
   effect?sediment(x-14,y+89,28,7,effect):'')

 art.acidPair=(x,y)=>g(x,y,rep(2,j=>{
   const a=j?1:-1
   return g(0,0,species(133*a,0,'R')+bond(123*a,0,87*a,0)+species(77*a,0,'C')+
    bond(71*a,-7*a,48*a,-34*a,2)+species(41*a,-42*a,'O')+
    bond(71*a,7*a,48*a,34*a)+species(41*a,42*a,'O')+
    bond(32*a,42*a,10*a,42*a,1,teal)+species(0,42*a,'H',teal)+
    dash(-10*a,42*a,-32*a,42*a,brick,1.9))
 }))


 // Regular pentagon sharing the right side of a benzene hexagon.
 art.imid=(x,y)=>cycle('r5/1/-72/30.62',x,y,['0@N','0Bn','1CH₃','2@N'])


 // First-shell coordination. Positions in the six-site projection are
 // ordered clockwise from the axial ligand above the central atom.
 const layouts={
  axial:[[0,-58],[53,-26],[53,26],[0,58],[-53,26],[-53,-26]],
  plane:[[-42,-42],[42,-42],[42,42],[-42,42]],
  cross:[[0,-54],[54,0],[0,54],[-54,0]],
  tetra:[[0,-62],[-57,20],[57,20],[0,57]],
  tri:[[0,-56],[49,28],[-49,28]],
  linear:[[-70,0],[70,0]]
 }
 art.met=(x,y,[metal,form,...parts])=>{
   const pts=layouts[form], [m,c]=colored(metal)
   return g(x,y,pts.map(([u,v],j)=>{
     const label=parts[j%parts.length]
     if(label==='.')return ''
     const [s,k]=colored(label)
     const h=Math.hypot(u,v),trim=Math.min(28,s.length*3.6+6),end=1-trim/h
     const col=k===ink?edge:k
     const path=form==='tetra'&&j===3?dash(0,0,u*end,v*end,col,2):
       form==='tetra'&&j===1?f('M0 0L'+(u*end-1)+' '+(v*end-4)+'l3 8Z',col):
       l(0,0,u*end,v*end,col,1.9)
     return path+species(u,v,s,k,14)
   }).join('')+ball(0,0,18,'ochre')+label(0,5,m,c,14))
 }
 art.cell=(x,y,[len,...types])=>{
   const rack=inkCrystal.layout(x,y,+len)
   return rack.rack+rack.atoms(types.map(v=>v==='.'?null:v))
 }
 art.qty=(x,y,[a,b,w='70',m=''])=>word(x,y-9,a)+l(x-w/2,y,x+w/2,y,marks[m]||ink,1.5)+word(x,y+20,b)
 art.pair=(x,y,[c='ink',dir='h'])=>rep(2,j=>dot(x+(dir==='h'?j*7-3.5:0),y+(dir==='v'?j*7-3.5:0),2.1,marks[c]||ink))
 function axes(x=54,y=173,u=315,v=57){
   return arrow(x,y,u,y,edge,1.6)+arrow(x,y,x,v,edge,1.6)
 }
 function dotsLine(points,c=teal,mark=0){
   return p('M'+points.map(q=>q.join(' ')).join('L'),c,2.3)+
    (mark?points.map(a=>dot(...a,mark,c)).join(''):'')
 }
 art.rhodium=(x,y,[step])=>{
   const k=+step
   if(k===2)return axes(56,177,320,48)+t(31,57,'lg Y',edge,14)+
    p('M57 56Q161 114 302 120',teal,2.35)+p('M57 119Q180 156 302 158',brick,2.35)+
    t(286,104,'Rh³⁺',teal,14)+t(286,145,'Ir³⁺',brick,14)+
    t(182,207,'c(H⁺) 增大，分配比均降低',edge,14)+arrow(180,68,217,90,teal,1.8)
   return axes(60,173,317,46)+
    p('M60 173Q80 63 118 63H293',teal,2.45)+p('M60 173Q90 98.2 118 98.2H293',brick,2.45)+
    dash(118,62,118,173,gray,1.4)+
    t(118,192,'1',ink,14)+right(51,68,'25',teal)+right(51,103,'17',brick)+
    left(299,68,'Rh³⁺',teal)+left(299,104,'Ir³⁺',brick)+t(287,192,'t / h',edge,14)+
    t(180,214,'纵轴按原卷吸附量刻度示意',edge,14)
 }
 art.nitrile=(x,y,[stage])=>{
   const focus=stage==='1'
   const levels=[[73,'X₁',teal],[86,'X₃',blue],[137,'X₂',brick],[165,'X₄',plum]]
   return axes(52,179,312,46)+t(28,56,'c(X)',edge,14)+
    levels.map(([v,s,k],j)=>{
     const b=focus?k:edge
     return p('M52 60 Q95 '+(v-3)+' 199 '+(v-3)+' L278 '+v,b,2.15)+
      t(302,v+(j===0?0:7),s,b,14)+(focus?dot(278,v,3.3,b):'')
    }).join('')+(focus?dash(278,48,278,179,gray,1.45):'')+
    tip('平衡乙腈浓度增大 →　趋势示意',206)
 }
 art.signals=(x,y,[mode])=>{
   const h=mode==='1'
   return [[0,0,32],[8,6,28],[29,19,0]].map((z,j)=>{
     const y=83+j*56
     return t(70,y-7,['pH 7.1','pH 4.4','pH 1.7'][j],ink,14)+
      l(128,y,318,y,gray,1.4)+z.map((a,k)=>{
        if(!a)return ''
        const x=167+k*53,c=h?[teal,blue,brick][k]:edge
        return p('M'+(x-16)+' '+y+'q12 0 16 -'+a+'q4 '+a+' 16 '+a,c,2.15)+
         t(x+19,y-a+2,['Ⅲ','Ⅱ','Ⅰ'][k],c,14)
      }).join('')
   }).join('')+tip('峰位和峰高只表示变化趋势',217)
 }
 art.absorb=(x,y,[ext])=>{
   const table=[[0,.003],[.1,.055],[.2,.113],[.3,.163],[.5,.258],[.75,.364],[1,.435],[2,.546],[3,.579],[4,.603],[5,.606],[6,.608]]
   const map=([x,y])=>[58+42*x,173-178*y]
   return axes(58,173,330,45)+right(41,45,'A')+
    right(51,72,'0.6',edge)+l(53,66.2,58,66.2,edge,1.2)+
    rep(7,j=>t(58+42*j,191,j+'',ink,13))+
    dotsLine(table.map(map),teal,2.9)+tip('c(L) / c(Cu²⁺)',214)+
    (ext==='1'?dash(58,173,111,54,brick,1.6)+dash(58,65,310,65,brick,1.6)+
      dot(106,65,3.8,brick)+dash(106,65,106,173,brick,1.6):'')
 }


 art.octants=()=>{
   const {rack,at}=inkCrystal.layout(28,180,97)
   return rack+rep(3,j=>rep(2,k=>{
     const point=h=>at([j===0?0.5:j===1?h:k,j===0?k:j===1?0.5:h,j===0?h:j===1?k:0.5])
     return l(...point(0),...point(1),gray,1.6,k?'4 2':'none')
   }))+rep(3,j=>{
     const origin=[[0,.5,.5],[.5,0,.5],[.5,.5,0]][j]
     const end=[...origin];end[j]=1
     return l(...at(origin),...at(end),gray,1.2,'3 2')
   })
 }
 art.traces=()=>rep(3,j=>{
   const x=62+118*j,c=[brick,blue,teal][j]
   const a=[52,0,0][j],b=[40,6,8][j],u=[0,22,47][j]
   return t(x,66,'信号'+'ⅠⅡⅢ'[j],c,14)+dotsLine([[x-35,158-a],[x,158-b],[x+35,158-u]],c,3.6)+
    t(x,185,['逐渐减弱','逐渐增强','逐渐增强'][j],edge,14)
 })+tip('从 S1 到 S3，只比较峰高变化趋势',214)
 art.bars=(x,y,vals)=>{
   const top=Math.max(...vals.map(v=>+v)),w=202
   return vals.map((v,j)=>crisp(r(x,y+48*j,w,16,line)+r(x,y+48*j,v*w/top,16,j===0?teal:brick)+r(x+1,y+48*j+1,v*w/top-2,2,j===0?mint:peach))).join('')
 }
 art.unknownBond=()=>p('M153 156q3 -8 6 0t6 0t6 0t6 0t6 0t6 0',edge,1.75)



 // Unit-cell overlays use fractional sites. In an inset, xyz is given
 // in the order horizontal, vertical, receding into the page.
 function packed(x,y,a,types,extra=[],under){
   const {rack,at,atoms}=inkCrystal.layout(x,y,a)
   return rack+(under?under(at):'')+atoms(types,{radius:a*.064})+
    extra.map(([u,v,w,hue,R])=>ball(...at([u,v,w]),R||a*.052,hue)).join('')
 }
 const seeds=[0,1].flatMap(i=>[0,1].flatMap(j=>[0,1].map(k=>[i,j,k])))
 const pockets=seeds.map(p=>p.map(d=>.25+.5*d))
 art.inside=(x,y,[size,col,outer,mark])=>{
   const a=+size
   return packed(x,y,a,outer&&outer!=='.'?[outer,null,outer]:[],pockets.map(p=>[...p,col]),mark?at=>
     l(...at(pockets[0]),...at(pockets[4]),brick,3):null)
 }
 art.sq=(x,y,[side,style])=>{
   const a=+side
   return g(x,y,p('M0 0h'+a+'v'+a+'h-'+a+'Z',edge,1.7)+
    (style?rep(+style-1,i=>{
      const w=a*(i+1)/style
      return dash(0,w,a,w,gray,1)+dash(w,0,w,a,gray,1)
    }):''))
 }
 art.gate=(x,y,[col,outer])=>art.sq(x-57,y-57,['114','2'])+
  rep(3,u=>rep(3,v=>ball(x+(u-1)*57,y+(v-1)*57,7,outer)))+
  rep(2,u=>rep(2,v=>ball(x+(u-.5)*57,y+(v-.5)*57,6,col)))
 art.halo12=(x,y,[middle='slate',ligand='jade'])=>{
   const rest=[]
   for(let u of [-1,1])for(let v of [-1,1])
    rest.push([u,v,0],[u,0,v],[0,u,v])
   const coords=rest.map(([u,v,w])=>[x+(u+.36*w)*51,y-(v+.27*w)*51])
   return coords.map(pos=>l(x,y,...pos,gray,1.2)).join('')+
    coords.map(pos=>ball(...pos,6.5,ligand)).join('')+ball(x,y,10,middle)
 }
 art.czts=(x,y,[step])=>{
   const side=72,height=132
   const at=([i,j,k])=>[x+(j-.48*i)*side,y-k*height+i*25]
   const A=[.75,.25,.125],B=[.25,.75,.625]
   let s=seeds.map(p=>[0,1,2].map(j=>p[j]?'':l(...at(p),...at(p.map((v,k)=>k===j?1:v)),edge,1.4)).join('')).join('')
   const project=([u,v,w],name,c)=>{
      const pos=at([u,v,w])
      return (step?dash(...pos,...at([0,v,w]),brick,1.6):'')+dash(...pos,...at([u,v,0]),gray,1.4)+ball(...pos,6,c)+word(pos[0]+12,pos[1]-4,name)
   }
   return s+project(A,'A','jade')+project(B,'B','clay')+(step?rep(7,i=>{
     const py=y-height*(i+1)/8
     return l(x-4,py,x+4,py,ink,1.4)+dash(x+5,py,x+side,py,i===4?brick:gray,1)
   }):'')
 }
 art.junction=(x,y,[show])=>{
   const extra=seeds.slice(0,4).map(([,u,v])=>[u,.5,v,'ochre',8])
   return packed(x,y,108,['azure'],show?[]:extra)
 }
 art.kit=(x,y,[h,...s])=>ball(x,y-5,7,h)+left(x+15,y,s.join(' '))
 art.hydrazine=(x,y,[phase])=>{
    const n=phase==='2'
    return g(x,y,rep(2,j=>{
      const a=j?1:-1,b=n&&j?-38:-27
      return species(43*a,0,j&&n?'N⁺':'N')+
        branch(43*a,0,a<0?180-b:b,48,'H',12)+branch(43*a,0,a<0?180+b:-b,48,'H',12)+
        (j&&n?branch(43,0,-90,43,'!H',12):art.pair(43*a,-23,['!']))
    })+bond(-32,0,n?26:32,0))
 }


 art.sodiumLattice=(x,y,[part])=>{
   const {rack,at,atoms}=inkCrystal.layout(x,y,102)
   if(!part)return rack+atoms(['iris','azure','azure','iris'],{radius:[8,5.4,5.4,8]})
   return rack+atoms([null,'azure','azure'],{radius:6})
 }
 art.sodiumTop=(x,y,[step])=>{
   let s=art.sq(x,y,['105'])
   for(let i=0;i<3;i++)for(let j=0;j<3;j++){
     const u=x+i*52.5,v=y+j*52.5
     if((i+j)%2===0){
       if(step)s+=rep(4,m=>{
         const a=xy(u,v,16,45+m*90)
         return l(u,v,...a,edge,1.5)+ball(...a,5,'jade')
       })
       s+=ball(u,v,8,'iris')
     }else s+=ball(u,v,6,'azure')
   }
   return s
 }
 art.prism=(x,y,[mode])=>{
   const high=mode==='mg'?74:123,a=mode==='mg'?100:74,b=a*.38
   const at=([u,v,w])=>[x+u*a+w*b,y-v*high-.57*b*w]
   const frame=seeds.map(p=>[0,1,2].map(j=>p[j]?'':l(...at(p),...at(p.map((v,k)=>k===j?1:v)),edge,1.45)).join('')).join('')
   let nodes=seeds.map(v=>ball(...at(v),6.7,mode==='mg'?'slate':'clay')).join('')
   const center=(color='jade')=>ball(...at([.5,.5,.5]),8,color)
   const axis=()=>rep(2,k=>rep(2,m=>ball(...at([k,.5,m]),7,'azure')))
   if(mode==='mg')nodes+=center('slate')
   if(mode==='cu')nodes+=rep(2,k=>rep(2,m=>rep(2,j=>ball(...at([k,j?.65:.35,m]),6,'clay'))))
   if(mode==='chal'||mode==='body')nodes+=axis()+rep(2,k=>ball(...at([.5,k,.5]),7,'azure'))+
     rep(2,k=>ball(...at([k,.75,.5]),6.5,'clay')+ball(...at([.5,.25,k]),6.5,'clay')+ball(...at([k,.25,.5]),6.5,'azure')+ball(...at([.5,.75,k]),6.5,'azure'))+(mode==='body'?center('iris'):'')
   return frame+nodes
 }
 art.cla=(x,y,[show])=>packed(x,y,104,[null,null,'slate'],
   show?[]:pockets.filter((_,j)=>[0,3,5,6].includes(j)).map(p=>[...p,'jade',6]),show?null:at=>
   pockets.map((p,j)=>[0,3,5,6].includes(j)?rep(3,i=>{
     const dest=p.map((v,k)=>k===i?+(v>.5):.5)
     return l(...at(p),...at(dest),gray,1.45)
   }):'').join(''))
 art.v3si=(x,y,[hide])=>{
   const extra=[]
   for(let j=0;j<3;j++)for(let m of [0,1])for(let v of [.25,.75]){
     const coord=[.5,.5,.5]
     coord[j]=m
     coord[(j+2)%3]=v
     extra.push([...coord,'slate',6.4])
   }
   return packed(x,y,107,hide?[]:['jade',null,null,'jade'],extra)
 }
 // Every permutation of (0, ±1, ±2) occurs once. Adjacent vertices
 // differ by ±1 in exactly two coordinates.
 art.poly24=(x,y,[highlight])=>{
   const points=[]
   for(let a of [1,-1])for(let b of [2,-2])
    for(let i=0;i<3;i++)for(let j=0;j<3;j++)if(i!==j){
      let v=[0,0,0];v[i]=a;v[j]=b;points.push(v)
    }
   const at=([i,j,k])=>[x+26*i+16.9*k,y-24.4*j-10.4*i+16*k]
   const adjacent=(u,v)=>u.reduce((s,z,n)=>s+(z-v[n])**2,0)===2
   let edges=''
   const colors=[0]
   for(let i=0;i<24;i++)for(let j=i+1;j<24;j++){
     const u=points[i],v=points[j]
     if(!adjacent(u,v))continue
     const red=highlight==='node'?!i:highlight==='face'?u[2]===-2&&v[2]===-2:false
     edges+=l(...at(u),...at(v),red?brick:gray,red?3:1.5)
   }
   for(let k=0;k<6;k++)points.forEach((u,i)=>{
     if(colors[i]!==undefined)points.forEach((v,j)=>{if(adjacent(u,v))colors[j]=1-colors[i]})
   })
   return edges+points.map((u,i)=>ball(...at(u),4.8,highlight==='node'&&!i?'clay':colors[i]?'slate':'jade')).join('')
 }

 art.rep5=(x,y)=>rep(8,i=>g(x+(i-3.5)*38,y,ball(0,0,4.7,'azure')+rep(4,j=>ball(...xy(0,0,12,45+j*90),4,'jade'))))


 // Only the ordering and local reversals matter in these first
 // ionization energy trends. No numerical scale is shown.
 const firstIon={
   H:13.60,Li:5.39,Be:9.32,B:8.30,C:11.26,N:14.53,O:13.62,F:17.42,Ne:21.56,
   Na:5.14,Mg:7.65,Al:5.99,Si:8.15,P:10.49,S:10.36,Cl:12.97,Ar:15.76,K:4.34,Mn:7.43
 }
 art.ie=(x,y,v)=>{
   const step=270/(v.length-1),pts=v.map((s,i)=>[x-135+step*i,y-firstIon[s]*5.12])
   return arrow(x-147,y,x-147,y-127,gray,1.6)+l(x-147,y,x+145,y,edge,1.7)+
     pts.map(([u,w],i)=>(i?l(...pts[i-1],u,w,teal,2.1):'')+
      dot(u,w,4.5,i&&firstIon[v[i-1]]>firstIon[v[i]]?brick:teal)+
      word(u,y+19,v[i]==='Ne'&&v.length===9?'f':v.length===9?'abcdefghi'[i]:v[i])).join('')
 }
 art.ionBars=(x,y,arr)=>{
   const step=Math.min(101,246/arr.length),max=Math.max(...arr.map(s=>firstIon[s]))
   return arr.map((s,i)=>{
     const u=x+step*(i-(arr.length-1)/2),h=firstIon[s]*95/max
     return r(u-13,y-h,26,h,i===0?teal:i===1?blue:brick)+r(u-13,y-h,26,4,edge)+word(u,y+20,s)
   }).join('')
 }
 art.sp=(x,y,[name,vals])=>art.box(x-57,y,['s',vals[0]])+art.box(x+21,y,['p',vals.slice(1)])+word(x-3,y-33,name)
 art.missing=(x,y,[name,n])=>word(x,y-38,name,16)+art.box(x,y,['p',n])
 art.salPart=(x,y,[on])=>g(x,y,
   art.rowBasis(0,0,[on?'O':'X',on?'P':'Z',on?'O⁻':'X'])+
   branch(0,0,90,38,'C',11)+branch(0,0,-90,38,on?'OH':'XH',11))
 art.rowBasis=(x,y,[a,b,c])=>species(x,y,b)+branch(x,y,180,50,'='+a,10)+branch(x,y,0,50,c,10)
 art.amineRing=(x,y,[step])=>g(x,y,rep(2,k=>{
    const d=k?1:-1
    return rep(2,j=>{
      const v=j?1:-1,u=53*d,w=31*v
      return bond(12*d,7*v,39*d,23*v)+species(u,w,step?'O':'Z')+
       bond(65*d,31*v,86*d,31*v)+species(96*d,31*v,step?'C':'Y')
    })+bond(96*d,20,96*d,-19)
 })+species(0,0,step?'B':'X'))


 art.moon=(x,y)=>['O','Si','Fe','Ca','Al','Mg'].map((s,j)=>{
   const u=x+45*(j-2.5),h=[104,52,31,20,16,14][j]
   return r(u-14,y-h,28,h,j?teal:blue)+word(u,y+20,s)
 }).join('')



 // Piecewise or smooth guide traces for qualitative diagrams; use the
 // crossing constants to calculate the distribution plots below.
 art.axes=(x,y,[u,v])=>axes(x,y,+u||315,+v||50)
 art.trace=(x,y,[a,...pts])=>p('M'+x+' '+y+pts.join(' ').replaceAll('_',' '),marks[a]||edge,2.2)
 art.dist=(x,y,[lo,hi,stage,...pairs])=>{
   const a=+lo,b=+hi,roots=pairs.map(Number),names=[blue,teal,brick,plum]
   const pos=u=>52+259*(u-a)/(b-a)
   const frac=u=>{
     const w=[1]
     roots.forEach(d=>w.push(w.at(-1)*10**(u-d)))
     const sum=w.reduce((a,b)=>a+b)
     return w.map(z=>z/sum)
   }
   const ord=v=>167-105*v
   let out=axes(52,167,330,47)+right(41,65,'δ')+right(43,120,'0.5',gray)+dash(52,114.5,314,114.5,gray,1)
   for(let j=0;j<=roots.length;j++){
     out+=dotsLine(Array.from({length:83},(_,k)=>{
       const u=a+(b-a)*k/82
       return [pos(u),ord(frac(u)[j])]
     }),names[j])
   }
   if(stage!=='0')roots.forEach((u,j)=>{
     const xp=pos(u),yp=ord(frac(u)[j])
     out+=dash(xp,yp,xp,167,edge,1.2)+dot(xp,yp,3.8,edge)+t(xp,187,(stage==='?'&&j===1?'?':u+'').replace('-','−'),ink,14)
   })
   return out
 }
 art.above=(x,y,[k])=>r(x,y,7,7,marks[k]||brick)


 art.cage=(x,y,[inside])=>{
   const nodes=[[0,-64],[66,39],[7,12],[-64,39]]
   return g(x,y,nodes.map(([u,v],j)=>nodes.slice(j+1).map(([a,b],d)=>
    (j===2||j+d+1===2?dash(u,v,a,b,edge,1.7):l(u,v,a,b,teal,3.3))).join('')).join('')+
    (inside?ball(-12,-6,13,'clay'):'')+nodes.map(([u,v])=>ball(u,v,11,'ochre')).join(''))
 }
 art.ammine=(x,y,[mode])=>{
   let out=art.met(x,y,['Cu','plane',...(mode==='water'?['H₂O','OH₂','OH₂','H₂O']:['*H₃N','*NH₃','*NH₃','*H₃N'])])
   return out
 }
 art.organop=(x,y,[on])=>{
   let s=cycle('r4//-45/42',x-30,y-30,['1@P','1_/90','0_/-120','0_/-50','2_/60','2_/130'])
   if(on)return s+word(x+10,y-9,'!+')+bond(x+9,y,x+42,y,1,teal)+species(x+50,y,'N',teal)+
     bond(x+58,y,x+83,y,2)+species(x+91,y,'N')+bond(x+99,y,x+124,y)+species(x+138,y,'O⁻')
   return s+art.pair(x+13,y,['!','v'])
 }


 art.crown=(x,y,[ion])=>{
   const ligand=polygon(x,y,52,12,-90)
   return skeleton(ligand,[],edge,3,2)+ligand.filter((_,j)=>j%3===0).map(([u,v])=>
    dot(u,v,9,paper)+species(u,v,'O',teal)).join('')+
    (ion?ball(x,y,+ion,'ochre'):'')
 }
 art.bridge=(x,y,[atom,show])=>{
   const label=show?'!'+atom:atom
   const b=cycle('r4//-90/48',x,y,['0@'+label,'1@Al','2@'+label,'3@Al'])
   return b+rep(2,k=>rep(2,j=>branch(x+(k?48:-48),y,(k?0:180)+(j?34:-34),54,atom,13)))
 }
 art.bracket=(x,y,[w,h])=>rep(2,k=>{
   const a=k?-1:1
   return p('M'+(x-a*(w-8))+' '+(y-h)+'h'+(-8*a)+'v'+(2*h)+'h'+(8*a),blue,2)
 })
 art.pts=(x,y,[w,k,c='*'])=>rep(+k,i=>dot(x+i*w,y,4.2,marks[c]||teal))
 art.flame=(x,y)=>g(x,y,f('M-13 4Q-36-18 -15 -39L-11-31Q-18-53 6-79Q5-52 22-28Q30-10 12 4Z','#5cba85')+
  f('M-6 3Q-18-21 2-47Q0-32 13-21L5 3Z','#96de96')+r(-62,3,124,5,edge))



 art.water=(x,y,[dir=0,show])=>{
   const a=+dir,c=show?'!H':'H'
   return species(x,y,'O',teal)+branch(x,y,a,30,c,10)+branch(x,y,a+104.5,30,c,10)
 }
 art.hf=(x,y,[left])=>row(x,y,left?['F','H']:['H','F'])
 art.network=(x,y,[type])=>{
   if(type==='F')return row(x-104,y,['H','F'])+
    dash(x-70,y,x-34,y,brick,1.8)+row(x,y,['H','F'])+
    dash(x+34,y,x+70,y,brick,1.8)+row(x+104,y,['H','F'])
   return art.water(x-90,y,[0])+dash(x-42,y,x-9,y,brick,1.8)+art.water(x,y,[0])+
    dash(x+48,y,x+81,y,brick,1.8)+art.water(x+90,y,[0])
 }
 art.chain=(x,y,[n=10,s=19,h=15,col])=>
  dotsLine(Array.from({length:+n},(_,j)=>[x+j*s,y+j%2*h]),marks[col]||edge)
 art.cup=(x,y,[on])=>g(x,y,f('M-112 -10 Q0 169 112 -10L112 -5Q0 180-112-5Z',teal)+
   p('M-112 -8Q0 -132 112 -8',teal,2.8)+dash(-112,-8,112,-8,light,1)+
   (on?art.met(0,0,['N⁺','cross','CH₃','CH₃','CH₃','H₃C']):''))
 const loop=(x,c)=>p('M'+(x-70)+' 0a70 48 0 1 0 140 0a70 48 0 1 0 -140 0',c,5.5)
 art.locks=(x,y,[state])=>g(x,y,loop(-46,teal)+
    loop(46,brick)+
    p('M-13 -42.33a70 48 0 0 1 23 13.53',paper,10)+p('M-46 -48a70 48 0 0 1 70 48',teal,5.5)+p('M-10 28.8a70 48 0 0 0 23 13.53',paper,10)+p('M-24 0a70 48 0 0 0 70 48',brick,5.5)+
    (state==='cut'?r(-120,-13,13,26,paper)+dot(-113,13,4.3,teal)+dot(-113,-13,4.3,teal):''))
 art.fullerene=(x,y)=>{
   let top=polygon(x,y,15,5,-90),mid=polygon(x,y,29,5,-90)
   return dot(x,y,41,'#fce6bd')+skeleton(top,[],rust,3,1.8)+
    rep(5,j=>{
     const a=-90+72*j
     return l(...top[j],...mid[j],rust,1.8)+
       rep(2,k=>l(...mid[j],...xy(x,y,39,a+(k?20:-20)),rust,1.6))
    })+ellipse(x,y,40,40,'none',edge,1.6)
 }
 art.hoop=(x,y,[n])=>rep(+n||10,j=>{
   const a=-90+360*j/(+n||10)
   const u=xy(x,y,56,a),v=xy(x,y,56,a+360/(+n||10)),dir=a+90+180/(+n||10)
   return cycle('b//'+dir+'/14',...u,[])+l(...xy(...u,14,dir),...xy(...v,14,dir+180),edge,1.8)
 })
 art.olefin=(x,y,[a='H',b='H',c='H',d='H'])=>g(x,y,species(-33,0,'C')+
    bond(-24,0,24,0,2)+species(33,0,'C')+branch(-33,0,-120,42,a,9)+
    branch(33,0,-60,42,b,9)+branch(-33,0,120,42,c,9)+branch(33,0,60,42,d,9))
 art.hydrox=(x,y,[show])=>g(x,y,cycle('a',-47,14,[])+
   bond(-11,14,22,14)+species(31,14,'C')+branch(31,14,37,32,'H',9)+
   bond(36,6,47,-15,2)+species(53,-25,'O')+
   bond(-29,-17,-12,-46)+species(-7,-55,'O')+bond(1,-55,19,-55)+species(27,-55,'H')+
   (show?dash(32,-49,47,-32,brick,2):''))


 art.crown6=(x,y,[bound])=>{
   const list=polygon(x,y,65,18,-90)
   return skeleton(list,[],edge,4,1.95)+list.filter((_,j)=>j%3===0).map(([u,v],j)=>
    dot(u,v,9,paper)+species(u,v,'O',teal)+
    (bound&&j%2?dash(...xy(x,y,38,-90+j*60),...xy(x,y,55,-90+j*60),brick,1.6):'')
   ).join('')+(bound?species(x,y,'N⁺')+rep(3,j=>{
     const a=-30+j*120
     return l(...xy(x,y,10,a),...xy(x,y,21,a),ink,1.7)+species(...xy(x,y,30,a),'H')
   }):'')
 }


 // Fused hexagons. The shared side is drawn once and coincident
 // vertices in the seven-ring fragment are merged before labelling.
 art.naph=(x,y,[type])=>{
   const Z=32,d=Z*.866025
   if(type==='Y'){
     return cycle('b//-90/32',x-d,y,[])+cycle('r6/02/-90/32',x+d,y,['0_/-90','1OH'])+
      branch(x+d,y-58,-150,22,'H₃C')+branch(x+d,y-58,-26,22,'=O')
   }
   return cycle('b//-90/32',x-d,y,['4_'])+cycle('r6/02/-90/32',x+d,y,['1OH'])+branch(x-2*d-22.52,y+29,90,20,'=O')+branch(x-2*d-22.52,y+29,-150,22,'H₃C')
 }
 art.mesh=(x,y,[type])=>{
   const pts=new Map(),d=18
   let s=''
   for(let h=-1;h<6;h++){
     const [cx,cy]=h<0?[x,y]:xy(x,y,d*Math.sqrt(3),h*60)
     const poly=polygon(cx,cy,d,6,-90)
     s+=skeleton(poly,[],edge,3,1.65)
     poly.forEach(([u,v],j)=>{pts.set(Math.round(u)+','+Math.round(v),[u,v,j%2])})
   }
   return s+[...pts.values()].map(([u,v,j])=>dot(u,v,5.1,type==='C'?gray:j?teal:brick)).join('')
 }
 art.orbitals=(x,y,[base='Cl',space='36'])=>{
   return rep(2,j=>{
     const d=j?1:-1, u=x+d*space
     return species(u,y,base)+art.pair(u+15*d,y,['','v'])+
       art.pair(u,y-16,['!'])+art.pair(u,y+16,['!'])
   })+bond(x-space+10,y,x+(+space)-10,y)
 }
 art.cabin=(x,y,[show])=>{
   const rh=4
   return g(x,y,r(-112,-39,224,8,teal)+r(-112,31,224,8,teal)+
    dash(-110,-31,-110,31,gray,1.5)+dash(110,-31,110,31,gray,1.5)+
    (show==='edge'?rep(4,j=>cycle('r6//-90/18',(j-1.5)*31.18,0,[])):
     show==='flat'?r(-62,-4,124,8,brick)+rep(4,j=>dash((j-1.5)*31,-10,(j-1.5)*31,-30,brick,1.6)+
       dash((j-1.5)*31,10,(j-1.5)*31,30,brick,1.6)):''))
 }
 art.adeni=(x,y,[mode])=>{
   const pent=26/(2*Math.sin(Math.PI/5))
   return cycle('r6/024/-90/26',x,y,['0'+(mode?'!NH₂':'NH₂'),'3@N','5@N'])+
     cycle('r5/0/-72/'+pent,x+26*.866025+pent*Math.cos(Math.PI/5),y,['0@N','2@NH'])
 }
 art.tube6=(x,y,[d])=>g(x,y,f('M-90-40H90L60 35H-60Z','#bae2ce')+
    l(-90,-40,-60,35,teal,2.3)+l(90,-40,60,35,teal,2.3)+ellipse(0,35,60,14,line,teal)+
    ellipse(0,-40,90,23,fog,teal)+ellipse(0,-40,58,16,light,pine)+(d?ball(0,+d>52?-34:-15,+d,'ochre'):''))
 art.polyol=(x,y,[n='5'])=>row(x,y,['H₃C',...Array(+n-1).fill('CH₂'),'!OH'])


 art.belt=(x,y,[show])=>g(x,y,ellipse(0,0,85,36,'none',pine)+
   ellipse(0,-11,85,36,'none',teal)+(show?art.fullerene(0,-15):'')+
   p('M-85 -11C-85 34 85 34 85 -11',teal,18)+
   rep(11,j=>{
    const a=(j+1)*Math.PI/12
    return l(Math.cos(a)*85,-19+34*Math.sin(a),Math.cos(a)*85,-3+34*Math.sin(a),mint,1.5)
   }))
 art.hydrate=(x,y,[sign])=>{
   const anion=sign==='-',v=anion?72:49
   return g(x,y,ball(0,0,anion?19:16,anion?'azure':'ochre')+label(0,5,anion?'Cl⁻':'Na⁺',ink,14)+
    rep(4,j=>{
     const a=j*90-45
     const [u,w]=xy(0,0,v,a)
     return dot(u,w,8,brick)+rep(2,k=>{
       const [b,c]=xy(u,w,19,a+(anion?180:0)+(k?.5:-.5)*104.5)
       return l(u,w,b,c,edge,2)+dot(u,w,7.4,brick)+dot(b,c,5,edge)+dot(b,c,3.6,white)
     })
    }))
 }
 art.bent=(x,y,[m='O',a='F',b='F'])=>species(x,y,m)+branch(x,y,32,53,a,10)+branch(x,y,148,53,b,10)
 art.glycan=(x,y,[mode])=>rep(3,k=>cycle('r6//-90/25',x+(k-1)*92,y,['1@O','2O/0/19','3OH/90/11','4HO/148/10','0CH₂OH/-90/10']))
 art.uprights=(x,y,[n='6',col])=>rep(+n,j=>r(x+j*17,y-(j%2)*4,12,26,marks[col]||teal))
 art.sphere=(x,y,[col,r0])=>ball(x,y,+r0,col)



 // Electron domains around a central atom. A lobe with two dots denotes
 // a lone pair; a wedge comes out of the paper, dashes go behind it.
 art.vse=(x,y,[center,kind,...a])=>{
   const preset={
    tet:[-90,11,90,169],line:[0,180],plane:[-90,30,150],pyr:[-90,11,90,169],
    fold:[-90,35,145],water:[-55,-125,38,142],penta:[0,180,-90,30,150]
   }[kind]
   const [m,c]=colored(center)
   return g(x,y,preset.map((angle,j)=>{
     const v=a[j%a.length]
     if(v=== '.')return ''
     if(v===':'){
       const [X,Y]=xy(0,0,30,angle)
       return dot(X,Y,12,warm)+dot(...xy(X,Y,4,angle+90),2.5,brick)+dot(...xy(X,Y,4,angle-90),2.5,brick)
     }
     const [s,k,n]=seq(v),sz=Math.min(s.length*3+6,18)
     const [u,w]=xy(0,0,59,angle),end=xy(0,0,59-sz,angle),start=xy(0,0,m.length>1?15:10,angle)
     const draw=(kind==='pyr'||kind==='tet')&&j===2?
       f('M'+start.join(' ')+'L'+(end[0]-5)+' '+end[1]+'h10Z',k):
       (kind==='pyr'||kind==='tet')&&j===1?dash(...start,...end,k,2.1):
       bond(...start,...end,n,k)
     return draw+species(u,w,s,k,14)
   }).join('')+species(0,0,m,c,16))
 }
 art.box=(x,y,[level,vals,marked])=>{
    const size=29,b=x-size*vals.length/2
    return t(x,y+41,level,ink,14)+[...vals].map((v,j)=>{
      const a=b+j*size
      return p('M'+a+' '+(y-15)+'h29v29h-29Z',edge,1.5)+
       (v==='0'?'':rep(v==='2'||v==='='?2:1,f=>{
         const u=a+size/2+(v==='2'||v==='='?(f?5:-5):0)
         const d=v==='-'||f&&v==='2'?-1:1
         return p('M'+u+' '+(y+9*d)+'v'+(-18*d)+'l-3 '+(4*d),marked?brick:teal,1.85)
       }))
    }).join('')
 }
 art.azides=(x,y,[show])=>{
   return g(x,y,species(0,0,'N',show?brick:ink,16)+rep(2,j=>rep(2,k=>{
     const d=k?1:-1,h=(j?1:-1)*38
     return bond(8*d,h/5,38*d,h*.83)+species(47*d,h,'N')+
       bond(56*d,h,83*d,h,2)+species(92*d,h,'N')+
       bond(101*d,h,128*d,h,2)+species(137*d,h,'N')
   })))
 }
 art.triiodide=(x,y,[show])=>row(x,y,['I','I','I'])+art.bracket(x,y,['88','42'])+
   t(x+103,y-35,'−',ink,15)+(show?rep(3,j=>{
      const u=x+(j-1)*48.7
      return [j===1?-90:j===0?180:0, ...(j===1?[30,150]:[90,-90])].map(a=>
        art.pair(...xy(u,y,20,a),[j===1?'!':'*',a%180?'h':'v'])).join('')
   }):'')
 art.iodate=(x,y,[labels])=>g(x,y,rep(2,j=>{
    const u=j*128-64, h=j?19:-19,angle=j?38:0
    return rep(3,k=>{
      const a=j?[-45,130,45][k]:(k+1)*90,b=xy(u,h,49,a),col=k===1?gray:white
      return (k===0?l(...b,b[0]+(j?32:-21),b[1]+(j?0:20),edge,2.1):'')+l(u,h,...b,edge,2.3)+dot(...b,9,edge)+dot(...b,7.5,col)+
        (labels?species(...b,k===1?'F':'O',k===1?white:ink,14):'')
    })+l(u,h,0,-20,edge,2.1)+ball(u,h,14,'slate')+(labels?label(u,h+5,'I',ink,15):'')
  })+dot(0,-20,9,edge)+dot(0,-20,7.5,white)+(labels?species(0,-20,'O',brick,13):''))


 const elements={F:['jade',13],H:['slate',8],O:['clay',12],N:['azure',12],C:['slate',12],Cl:['jade',17],W:['iris',16],Xe:['iris',16],S:['ochre',14],Si:['sand',15],B:['ochre',13],P:['iris',13]}
 art.sticks=(x,y,[mol,center,...arr])=>{
   const pts={
     tetra:[[0,-51],[50,6],[-52,21],[13,53]],plane:[[0,-58],[50,29],[-50,29]],
     bent:[[-46,36],[46,36]],pyr:[[-50,10],[18,50],[50,4]],
     line:[[-58,0],[58,0]]
   }[mol]
   const atom=(u,v,m)=>{
     if(m===':')return dot(u,v,13,warm)+art.pair(u,v,['!'])
     const [shade,rad]=elements[m]||['slate',13]
     return ball(u,v,rad,shade)+(m==='H'?'':label(u,v+5,m,ink,14))
   }
   const a=arr.length===1&&!arr[0].includes(':')?pts.map(()=>arr[0]):arr
   return g(x,y,pts.map(([u,v],j)=>a[j]===':'?dash(0,0,u,v,gray,1.4):
       l(0,0,u,v,edge,mol==='tetra'?[3.2,2,3,5][j]:3.2)).join('')+
     pts.map(([u,v],j)=>atom(u,v,a[j])).join('')+atom(0,0,center))
 }
 art.angle=(x,y,[size='109.5',tag=''])=>{
   const center=+size,deg=(180-center)/2
   const [a,b]=xy(x,y,69,deg),[u,v]=xy(x,y,69,180-deg)
   const start=xy(x,y,33,deg),end=xy(x,y,33,180-deg)
   return l(a,b,x,y,edge,2)+l(u,v,x,y,edge,2)+dot(a,b,6,teal)+dot(u,v,6,teal)+
     dot(x,y,8,ink)+p('M'+start.join(' ')+'A33 33 0 0 1 '+end.join(' '),brick,2)+
     t(x,y+58,tag||size+'°',brick,14)
 }
 art.domains=(x,y,[k,n])=>rep(+k+ +n,j=>{
   const u=x+(j-(+k+ +n-1)/2)*33
   return j<+k?ball(u,y,11,'jade'):dot(u,y,12,warm)+art.pair(u,y,['!'])
 })
 art.sum=(x,y,[a,b,txt])=>art.domains(x-64,y,[a,b])+word(x+71,y+5,txt)



 // In rectangular cells and projected planes keep the counted sets
 // explicit. Coordinates of sites on non-midpoint edges are schematic.
 function wire(at){
   return seeds.map(p=>[0,1,2].map(j=>p[j]?'':l(...at(p),...at(p.map((v,k)=>k===j?1:v)),edge,1.5)).join('')).join('')
 }
 function cuboid(x,y,w,h,d=0.43,d2=.32){
    const at=([i,j,k])=>[x+w*(i+k*d),y-h*j-w*k*d2]
    return {at,rack:wire(at)}
 }
 const four=[[0,0],[1,0],[0,1],[1,1]]
 const sides=[[0,.5],[1,.5],[.5,0],[.5,1]]
 const beadList=(at,list,hue,s=6)=>list.map(p=>ball(...at(p),s,hue)).join('')
 function stack(at,grid,ys,hue,s){
    return ys.map(y=>beadList(at,grid.map(([u,v])=>[u,y,v]),hue,s)).join('')
 }
 art.tall=(x,y,[w='83',h='115',sites])=>{
   const {at,rack}=cuboid(x,y,+w,+h)
   return rack+(sites?beadList(at,seeds,sites,7.2):'')
 }
 art.kcu=(x,y,[show])=>{
   const {at,rack}=cuboid(x,y,78,130,.43,.22)
   const sk=stack(at,four,[.33,.67],'slate',5.8)+stack(at,[[.5,.5]],[.15,.85],'slate',5.8)
   const cu=beadList(at,[...seeds,[.5,.5,.5]],'jade',6)
   return rack+(show!=='cu'?sk:'')+(show!=='k'?cu:'')
 }
 art.caCo=(x,y,[show])=>{
   const {at,rack}=cuboid(x,y,55,134,.43,.33)
   return rack+beadList(at,seeds,'jade',5.1)+stack(at,four,[.5],'jade',5.1)+
     (show?'':stack(at,four,[.25,.75],'clay',4.6))
 }
 art.oxideZ=(x,y,[stage])=>{
   const {rack,atoms,at}=inkCrystal.layout(x,y,110)
   return rack+(stage==='zr'?'':atoms(['clay','clay','clay','clay'],{radius:4.8}))+
    (stage==='o'?'':beadList(at,pockets.filter((p,j)=>[0,3,5,6].includes(j)),'slate',5.8))
 }
 art.base120=(x,y,[height])=>g(x,y,p('M0 0H100L50 -86.6H-50Z',edge,2.1)+
   (height?dash(50,-86.6,50,0,brick,1.85)+p('M41 0V-9H50',brick,1.8):
     rep(4,k=>ball([0,100,50,-50][k],[0,0,-86.6,-86.6][k],7,'jade'))+
     ball(25,-43.3,7,'jade'))+
   p('M20 0A20 20 0 0 0 -10 -17.32',teal,1.9)+word(10,-27,'*120°')+
   word(50,22,'a')+word(-39,-35,'a'))
 art.wcell=(x,y,[show])=>{
   const at=([i,j,k])=>[x+(i-k)*78,y-j*73+21*(i+k)]
   return wire(at)+(show?stack(at,[...sides,[.5,.5]],[0,1],'jade',6.7):ball(...at([.5,.5,.5]),7,'clay'))
 }
 art.densityRatio=(x,y)=>g(x,y,rep(2,i=>{
   const v=i*60
   return word(-114,v+4,i?'体积比':'质量比')+r(-77,v-8,i?98*639**3/634**3:98*121/76,16,i?teal:orange)+
     left(i?30:88,v+5,i?'≈ 1.02':'≈ 1.59')
 })+dash(21,-21,21,82,gray,1.4)+word(21,103,'1'))
 art.unitWO=(x,y,[kind])=>g(x,y,(kind?rep(4,k=>art.ion((k-1.5)*42,0,['O','clay','16']))+
   art.ion(0,-43,['W','slate','18'])+art.ion(0,43,['Ca','jade','18']):
   art.ion(-90,0,['Ca²⁺','jade','26'])+art.ion(50,0,['WO₄²⁻','iris','36'])))


 art.densityH=(x,y)=>r(x,y-8,600/3.4*.45,15,teal)+r(x+172,y-8,224/(.96**3)*.45,15,brick)



 // Pictograms used for everyday materials. Beads indicate connected
 // residues only, never an actual protein fold or a known sequence.
 art.pep=(x,y,[stage])=>{
   const a=stage==='flat'||stage==='cut'
   const pts=a?Array.from({length:12},(_,k)=>[20*(k-5.5)+(stage==='cut'?(k>5?15:-15):0),k%2?9:-9]):
    stage==='open'?[[-64,-28],[-44,-20],[-24,-30],[-9,-15],[12,-23],[30,-12],[52,-18],[60,4],[40,16],[19,13],[0,24],[-22,22]]:
    [[-44,23],[-23,29],[-19,8],[-38,-2],[-27,-22],[-6,-26],[3,-6],[3,17],[21,28],[39,17],[29,-2],[32,-23]]
   return g(x,y,(stage==='cut'?dotsLine(pts.slice(0,6))+dotsLine(pts.slice(6)):dotsLine(pts))+
     pts.map(([u,v],j)=>ball(u,v,7,['jade','rose','slate','jade','ochre'][j%5])).join(''))
 }
 art.peptide=(x,y,[style])=>row(x,y,['R',style==='plain'?'C:=O':'C:=!O',style==='plain'?'NH':'!NH','R′'])
 art.proof=(x,y,[c])=>g(x,y,art.jar(0,-19,[c||'water'])+r(-5,-62,10,25,edge)+
   r(-3,-58,6,20,ice)+r(-7,-74,14,15,brick)+r(-4,-77,8,5,brick)+r(-2,-37,4,7,edge)+dot(0,-23,3,blue))
 art.bottle=(x,y,[type])=>g(x,y,crisp(r(-16,-54,32,20,edge)+r(-13,-45,26,21,type?'#7d4123':ice)+
   f('M-17-35H17V-29H26V-22H32V47H27V52H-27V47H-32V-22H-26V-29H-17Z',edge)+
   f('M-15-33H15V-26H23V-19H29V45H24V49H-24V45H-29V-19H-23V-26H-15Z',type?'#995123':ice)+
   r(-23,-16,5,59,type?'#d78436':white)+r(-29,-8,58,35,ivory))+word(0,15,'AgNO₃'))
 art.rays=(x,y,[n=3])=>rep(+n,j=>arrow(x,y+j*21,x+49,y+j*21+13,orange,2.3))
 art.fat=(x,y,[step])=>g(x,y,
   rep(2,j=>bond(64,-41+j*52,64,-11+j*52))+
   rep(3,j=>{
     const v=(j-1)*52,col=step==='ester'||step==='cut'?brick:ink
     const s=step==='sat'?'C₁₇H₃₅':['R₁','R₂','R₃'][j]
     return right(-70,v+5,s,ink,15)+bond(-68,v,-40,v)+species(-15,v,'COO',col)+
       bond(10,v,54,v)+left(57,v+5,j===1?'CH':'CH₂',ink,15)+
       (step==='cut'?dash(-9,v-18,-9,v+18,brick,2):'')
   }))
 art.trunk=(x,y,[kind])=>g(x,y,rep(4,i=>{
   const d=i*25-39
   return rep(7,j=>r(-70+20*j,d,17,10,j%2?teal:pine))+
      (i<3&&kind!=='pulp'?p('M-66 '+(d+17)+'l26-3 19 6 57-5 29 3',rust,5):'')
 }))
 art.parasol=(x,y)=>g(x,y,r(-4,-62,8,125,'#8e4c35')+
   rep(2,j=>l(0,21,j?59:-59,-14,rust,3))+
   f('M-86-6L0-55 86-6 50 1 0 4 -50 1Z',brick)+f('M-50 1L0-55 50 1 0 4Z',orange)+
   f('M-13 3L0-55 13 3 0 4Z',honey)+r(-87,-7,174,4,rust)+
   rep(5,j=>r(j*31-64,-18,6,6,ivory)))
 art.drop=(x,y,[c])=>g(x,y,
   f('M0-20L13 1V10L6 17H-6L-13 10V1Z',c==='oil'?honey:sea)+r(-7,1,5,7,white))
 art.fish=(x,y)=>g(x,y,
  tile(-51,-24,['......##........','....##tt##....##','..##tttttt##.#t#','.#wwttwttwtt#tt#','#ww#wtwtwtwtwtt#','#wwwttwtwtwt#tt#','.##wwwwwww##.#t#','...#######....##','.....#tt#.......','......##........'],{'#':edge,w:ice,t:teal},6))
 art.boat=(x,y)=>g(x,y,
   rep(4,j=>r(-55+j*15,8+j*5,110-j*30,6,'#975225'))+r(-59,3,118,7,edge)+
   r(-25,-30,51,33,'#b66f33')+r(-13,-18,18,21,warm)+r(-30,-35,61,9,rust)+
   rep(3,j=>r(j*36-56,31,29,4,sea)))
 art.arch=(x,y)=>g(x,y,r(-56,-26,112,57,gray)+r(-59,-30,118,7,edge)+
   f('M-40 31V12L-32 0L-16-11H16L32 0L40 12V31Z',paper)+rep(3,j=>r(-52+j*37,-21,31,6,light))+
   rep(4,j=>r(-56+j*29,29,24,5,sea)))
 art.bowl=(x,y,[style])=>g(x,y,(style==='beef'?
   rep(5,j=>ball((j%3-1)*27+(j>2?13:0),j>2?-29:-9,15,'clay')):
   rep(15,j=>r((j%5-2)*13,-9-9*Math.floor(j/5)+Math.abs(j%5-2)*4,11,7,warm)))+
   f('M-56-7H56L43 15 26 26H-26L-43 15Z',teal)+r(-57,-9,114,7,edge)+r(-30,23,60,7,pine)+
   rep(4,j=>r(j*20-34,4,8,7,mint)))
 art.drink=(x,y,[style])=>g(x,y,
   f('M-33-42H33L23 44H-23Z',edge)+f('M-29-37H29L20 41H-20Z',ice)+
   f('M-27-24H27L19 39H-19Z',style==='plain'?sea:style==='juice'?honey:'#c8844a')+
   r(-19,-18,5,21,white))
 art.fibre=(x,y,[tag])=>g(x,y,rep(4,i=>dotsLine(Array.from({length:12},(_,j)=>[
   (j-5.5)*12,14*(i-1.5)+Math.sin(j*.9)*6]),i%2?teal:blue,tag?3.5:0)))
 art.unit=(x,y,[n,c='jade',kind='row'])=>rep(+n,i=>{
   const d=kind==='split'?48:32,u=x+(i-(n-1)/2)*d
   return (i&&kind!=='split'?bond(u-d+9,y,u-9,y):'')+ball(u,y,12,c)
 })


 art.braces=(x,y)=>g(x,y,
   r(-15,12,30,43,rust)+r(-18,33,36,9,'#7d4123')+
   rep(3,j=>r(11*j-59,27*j-35,118-22*j,14,'#9e4d32')+
     rep(3,k=>r((k-1)*(45-j*11)-9,27*j-27,18,20,rust)+r((k-1)*(45-j*11)-6,27*j-25,12,14,peach)))+
   r(-71,-46,142,11,pine)+rep(8,k=>r(k*17-64,-58,11,19,edge)))
 art.tiles=(x,y,[glazed])=>g(x,y,rep(6,j=>{
   const u=(j-2.5)*19
   return r(u-9,-33,18,65,glazed?pine:gray)+r(u-8,-29,4,58,glazed?mint:light)+
    rep(3,k=>r(u-9,-30+k*20,18,3,glazed?teal:edge))
 }))
 art.weave=(x,y,[a])=>g(x,y,rep(7,i=>r((i-3)*16-6,-44,12,88,a?brick:pine))+
   rep(6,j=>r(-58,(j-2.5)*14-5,116,10,a?honey:sea)+
     rep(4-j%2,k=>r((2*k-3+j%2)*16-6,(j-2.5)*14-5,12,10,a?orange:teal))))
 art.sugarPair=(x,y,[apart])=>g(x,y,
  (apart?'':bond(-15,0,15,0))+ball(apart?-55:-31,0,20,'jade')+ball(apart?55:31,0,20,'ochre'))
 art.carb=(x,y,[type])=>g(x,y,rep(3,i=>r(-45,-33+20*i,90,15,teal)+
  rep(4,j=>r(-41+22*j,-30+20*i,14,9,j===0?mint:fog)))+
  (type?r(-41,-12,80,27,ice):''))
 art.bamboo=(x,y)=>g(x,y,rep(5,j=>{
   const k=22*(j-2)
   return r(k-9,-44,18,88,'#ae7419')+r(k-7,-41,13,81,honey)+
    rep(4,i=>r(k-4,-24+i*12,8,4,rust))
 })+rep(2,j=>r(-58,j*63-34,116,4,pine)))
 art.sheets=(x,y)=>g(x,y,rep(3,j=>r(-49+j*8,-35-j*6,85,83,light)+r(-47+j*8,-33-j*6,81,79,ivory))+
  rep(4,j=>r(-15,j*14-31,j===3?32:51,4,gray)))
 art.cane=(x,y)=>g(x,y,rep(3,j=>rep(4,i=>{
   const u=(j-1)*20,v=(i-1.5)*23
   return r(u-9,v-11,17,22,pine)+r(u-7,v-9,12,17,teal)+r(u-7,v-9,3,16,mint)
 }))+f('M1-40L12-57 44-60 25-50Z',teal)+f('M-21-40L-49-54 -33-56 -22-51Z',pine))
 art.skirt=(x,y)=>g(x,y,f('M-25-35H25L63 48H-63Z',edge)+r(-30,-47,60,16,ink)+
   rep(5,k=>l((k-2)*10,-34,(k-2)*22,48,sea,4))+
   r(-38,-6,76,8,ice)+r(-49,18,98,12,ice)+
   rep(7,j=>r((j-3)*14-3,21,6,6,pine)))
 art.vase=(x,y)=>g(x,y,
   f('M-26-42H26V-22L41-4V25L24 44H-24L-41 25V-4L-26-22Z',teal)+
   r(-30,-47,60,10,pine)+r(-29,-20,58,7,mint)+r(-39,7,78,6,mint)+r(-30,27,60,4,pine))
 art.emulsion=(x,y,[mode])=>g(x,y,
   r(-66,-37,132,74,ice)+p('M-66-47V38H66V-47',edge,3)+l(-66,-37,66,-37,blue,1.4)+
   (mode==='mix'?rep(7,j=>ball((j%4-1.5)*32+(j>3?15:0),j>3?17:-13,9,'ochre')):
      r(-64,-36,128,23,honey)))
 art.orient=(x,y)=>ball(x,y,35,'ochre')+
  rep(12,j=>l(...xy(x,y,23,j*30),...xy(x,y,55,j*30),teal,3)+ball(...xy(x,y,55,j*30),8,'azure'))


 art.amino=(x,y)=>rep(12,j=>ball(x+24*(j-5.5),y,7,['jade','rose','slate','jade','ochre'][j%5]))
 art.carbonCycle=(x,y)=>g(x,y,
   word(-100,-8,'淀粉')+word(0,-53,'CO₂')+word(100,-8,'CO')+
   word(72,59,'乙酸')+word(-72,59,'葡萄糖')+
   arrow(-87,-29,-25,-53,teal)+arrow(24,-53,84,-29,teal)+
   arrow(100,4,77,36,teal)+arrow(43,54,-38,54,teal)+arrow(-82,36,-98,5,teal))


 art.protTube=(x,y,[mode])=>art.jar(x,y,['water'])+
   rep(7,i=>{
     const [u,v]=mode==='salt'?[i%4*7-(i>3?7:11),i>3?82:89]:
       [-9+((i*7)%19),48+i*6]
     return ball(x+u,y+v,3.4,'iris')
   })
 art.soap=(x,y)=>g(x,y,chip(-51,-17,102,43,pine,7)+chip(-51,-23,102,39,mint,8)+
    rep(4,j=>bulb(j*13+7,j%2?-30:-22,j%2?9:5,blue)))
 art.pack=(x,y,[s,kind])=>g(x,y,
    r(-35,-44,70,88,line)+r(-32,-41,64,82,ivory)+r(-35,-46,70,7,gray)+r(-35,39,70,7,gray)+
    r(-32,-7,64,22,kind?brick:blue)+t(0,9,s,white,14))
 art.food=(x,y,[warm])=>art.bowl(x,y,[])+(warm?rep(3,j=>p('M'+(x-24+j*24)+' '+(y-36)+'q-6-6 0-12t0-12',gray,2)):'')
 art.pot=(x,y,[gas])=>g(x,y,
   f('M-37-42H37V-29L60-18V22L38 51H-38L-60 22V-18L-37-29Z',edge)+
   f('M-55-10H55V20L36 46H-36L-55 20Z','#bc7743')+
   r(-41,-46,82,11,'#99633a')+
   (gas?rep(7,k=>o((k%4-1.5)*24+(k>3?8:0),k>3?27:5,k%2?8:5,'none',ivory,1.8)):''))
 art.peanut=(x,y)=>g(x,y,
   rep(2,j=>g((j-.5)*35,0,ellipse(0,0,24,27,honey,rust,2)+
    rep(3,i=>l((i-1)*10,-16,(i-1)*10,17,ivory,1.7)+l(-14,(i-1)*10,15,(i-1)*10,ivory,1.7)))))
 art.choc=(x,y)=>g(x,y,r(-43,-55,86,110,'#502920')+rep(12,i=>{
   const u=i%3*26-39,v=Math.floor(i/3)*25-50
   return r(u,v,24,23,'#88482f')+r(u+3,v+2,19,3,'#c07a50')+r(u+2,v+3,3,15,'#b16646')
 }))
 art.dragon=(x,y)=>g(x,y,
  tile(-56,-52,['.....####......','...##gggg##....','..#ggwwgggg#...','.#gwgg..gggg#..','.#gg#....#gg#..','#gg#......#gg#.','#gw#.......#g#.','#gw#..g..g.#g#.','#gg#..gggg#g#..','.#gg##g#ggg#...','.#ggggggggg#...','..#gggg####....','...####........'],{'#':pine,w:ice,g:mint},8))



 // Local insets keep the two end sites, with the dashed orthogonal
 // components drawn before each highlighted nearest-neighbour vector.
 const axisDirs=[[1,0,0],[0,1,0],[0,0,1],[-1,0,0],[0,-1,0],[0,0,-1]]
 const targets={
    edge:[[.5,.5,.5],[0,.5,0],[.5,.5,0]],
    face:[[0,0,0],[.5,.5,0],[.5,0,0]],
    other:[[.5,.5,0],[1,.5,.5],[1,.5,0]],
    center:[[.5,.5,.5],[.5,.5,0]],
    line:[[0,0,0],[1,1,1]],
    be:[[.5,.5,.5],[1,1,0]],
    nbr:[[0,0,0],[0,.5,0]],
    nb:[[0,.5,0],[.5,1,.5]]
 }
 art.span=(x,y,[kind,colA='jade',colB='slate',w='100'])=>{
   const {at,rack}=inkCrystal.layout(x,y,+w)
   const [start,end,via]=targets[kind],u=at(start),v=at(end)
   return rack+(via?dash(...u,...at(via),teal,1.9)+dash(...at(via),...v,teal,1.9):'')+
    l(...u,...v,brick,3)+ball(...u,8,colA)+ball(...v,8,colB)
 }
 art.sixAround=(x,y,[a,b,mode])=>{
   const others=axisDirs.slice(0,mode==='half'?3:6).map(([u,v,w])=>[x+62*u+37*w,y-63*v+35*w])
   return others.map((p,j)=>j>2?dash(x,y,...p,teal,2.1):l(x,y,...p,edge,2.2)).join('')+
     others.map(p=>ball(...p,9,b)).join('')+ball(x,y,12,a)
 }
 art.flatFace=(x,y,[a='jade',b='jade',mode])=>g(x,y,art.sq(-57,-57,['114'])+
    (mode==='none'?'':dash(-57,57,57,-57,gray,1.65)+l(-57,57,0,0,brick,3))+
    (mode==='right'?l(-57,57,-57,0,teal,2)+l(-57,0,0,0,teal,2)+p('M-47 0V10H-57',teal,1.7):'')+
    rep(4,j=>ball((j%2-.5)*114,(Math.floor(j/2)-.5)*114,7,a))+ball(0,0,8,b))
 art.rectTriangle=(x,y,[a,b,d='90',h='90'])=>g(x,y,
    p('M0 0H'+d+'V-'+h,edge,2.1)+l(0,0,+d,-h,brick,3)+
    p('M'+(d-11)+' 0V-11H'+d,edge,1.6)+word(d/2,23,a)+left(+d+10,-h/2+5,b))
 art.li3n=(x,y,[mode])=>{
   if(mode==='column')return g(x,y,l(0,-65,0,65,edge,2)+l(0,-65,0,0,brick,3.2)+
      ball(0,65,10,'slate')+ball(0,-65,10,'slate')+ball(0,0,7,'jade')+
      dash(20,-65,47,-65,gray,1.5)+dash(20,65,47,65,gray,1.5)+l(35,-65,35,65,gray,1.7)+
      left(49,5,'388 pm'))
   const pts=polygon(x,y,66,3,-90)
   return skeleton(pts,[],gray,4,1.7)+(mode?pts.map(p=>l(x,y,...p,brick,2.2)).join(''):'')+
    pts.map(p=>ball(...p,10,'slate')).join('')+ball(x,y,7,'jade')+word(x,y+61,'365 pm')
 }
 art.bag=(x,y,[show])=>{
   const {at,rack}=cuboid(x,y,99,99,.42,.26)
   const groups=seeds.filter((p,j)=>[0,3,5,6].includes(j))
   const c=[.5,.5,.5]
   return rack+groups.map(p=>l(...at(c),...at(p),edge,1.7)).join('')+
      beadList(at,seeds,'jade',6.7)+groups.map(p=>[.45,.71].map((d,j)=>
        ball(...at(p.map(v=>.5+d*(v-.5))),4.7,j?'slate':'ochre')).join('')).join('')+
      (show?l(...at(seeds[0]),...at(seeds[7]),brick,2):'')+ball(...at(c),9,'iris')
 }
 art.bproj=(x,y,[mode])=>{
   const pts=polygon(x,y,72,6,0)
   return skeleton(pts,[],gray,4,1.8)+
    rep(3,j=>{
      const a=j*120
      return l(x,y,...xy(x,y,72,a),mode?brick:light,1.9)+
       (mode?ball(...xy(x,y,29,a),6,'ochre')+ball(...xy(x,y,51,a),6,'slate'):'')
    })+pts.map(p=>ball(...p,8,'jade')).join('')+
    ball(x,y,12,'iris')+ball(x,y,5,'jade')
 }
 art.radiusSum=(x,y,[q])=>g(x,y,rep(2,j=>{
   const w=j?37.8:54,v=j?33:-33
   return r(0,v-10,100,20,teal)+r(100,v-10,w,20,orange)+
      t(50,v+5,'1',white,14)+left(167,v+5,j?'1 ＋ 0.378':'1 ＋ 0.54')
 }))
 art.window=(x,y)=>g(x,y,l(-143,0,143,0,edge,2.4)+r(-101,-4,185,8,teal)+
  [-101,84,-74.6,123.6].map((u,j)=>dot(u,0,j<2?5:6,j===3?brick:j===2?teal:paper)+
    (j<2?o(u,0,5,'none',teal,1.8):'')+word(u,j<2?30:-19,['1.27','1.41','*1.29','!1.44'][j])).join(''))
 art.so2s=(x,y,[focus])=>{
   const {at,rack}=cuboid(x,y,112,97,.4,.3)
   const center=at([.5,.5,.5])
   const ext=seeds.slice(0,4).flatMap(([,i,j])=>[[.5,i,j],[i,.5,j],[i,j,.5]])
   return rack+(focus?ext.map((pt,j)=>l(...center,...at(pt),[brick,teal,blue][j%3],1.85)).join(''):'')+
     beadList(at,ext,'clay',6.5)+ball(...center,8.5,'clay')
 }
 art.coplanar=(x,y,[w='72',h='49',col='jade',outer])=>rep(2,k=>l(x-w,y+(k?1:-1)*h,x+ +w,y+(k?1:-1)*h,gray,1.65)+
    l(x+(k?1:-1)*w,y-h,x+(k?1:-1)*w,y+ +h,gray,1.65))+
   four.map(([u,v])=>l(x,y,x+(2*u-1)*w,y+(2*v-1)*h,brick,2.1)+ball(x+(2*u-1)*w,y+(2*v-1)*h,8,outer||col)).join('')+
   ball(x,y,9,col)
 art.lithium2=(x,y,[stage])=>packed(x,y,99,[null,'jade',null,'jade'],
    stage?[]:pockets.map(p=>[...p,'slate',5]),stage?at=>l(...at([.5,.5,.5]),...at([0,.5,0]),brick,3):null)
 art.smco=(x,y,[show])=>{
   const at=([i,j,k])=>[x+j*87-i*56,y-k*89+22*i]
   const c=[.5,.5,.5],q=[0,.5,1]
   return wire(at)+stack(at,[...four,...sides],[0,1],'slate',5.4)+
    (show?l(...at(c),...at(q),brick,2.65)+dash(...at(c),...at([.5,.5,1]),teal,1.8)+dash(...at([.5,.5,1]),...at(q),teal,1.8):
     beadList(at,[[5/6,1/6,.5],[1/6,5/6,.5]],'slate',5.5))+
    ball(...at(c),7.4,'jade')+ball(...at(q),5.9,'clay')+word(at(q)[0],at(q)[1]-13,'!Q')
 }


 art.silver2=(x,y,[state='coa'])=>{
   const data={
     coa:['slate',null,'slate','clay'],cob:['ochre',null,'slate','clay'],
     pfa:['iris','jade','iris','jade'],lab:['slate','ochre','slate','ochre'],
     bifa:['clay','slate','clay','slate'],kcf:['iris',null,'jade','slate']
   }
   const {rack,at,atoms}=inkCrystal.layout(x,y,104)
   return rack+atoms(data[state],{radius:state==='bifa'?4.7:6.4})+(state==='bifa'?beadList(at,pockets,'clay',5.3):'')
 }
 art.coLine=(x,y,[state])=>packed(x,y,101,[null,null,'slate','clay'],[],at=>
    l(...at([.5,.5,0]),...at([1,.5,.5]),brick,3))
 art.hCage=(x,y,[focus])=>{
   const {rack,at}=cuboid(x,y,91,96,.58,.28)
   const la=[.5,.5,-7/6]
   return rack+(focus?seeds.filter(v=>!v[2]).map(p=>l(...at(la),...at(p),teal,1.7)).join('')+ball(...at(la),9,'slate'):'')+
     seeds.map(p=>ball(...at(p),6,p[2]?'azure':'jade')).join('')+ball(...at([.5,.5,.5]),8,'ochre')
 }
 art.tetEight=(x,y,[connect])=>{
   const {rack,at}=inkCrystal.layout(x,y,103)
   const mid=[.5,.5,.5]
   return rack+(connect?seeds.map(v=>l(...at(mid),...at(v),teal,1.7)).join(''):'')+
    beadList(at,seeds,'clay',7)+ball(...at(mid),8,'slate')
 }
 art.nb=(x,y,[step])=>{
   const {rack,at,atoms}=inkCrystal.layout(x,y,110)
   const route=[[0,.5,0],[.5,.5,0],[.5,.5,.5],[.5,1,.5]]
   const A=at(route[0]),B=at(route[3])
   return rack+(step?rep(3,j=>l(...at(route[j]),...at(route[j+1]),[brick,teal,blue][j],3.1))+
     ball(...A,8,'clay')+ball(...B,8,'slate'):atoms([null,'clay','slate'],{radius:6}))+
     word(A[0]-18,A[1]+5,'P')+word(B[0]-12,B[1]-22,'M')
 }
 art.ax3=(x,y)=>g(x,y,
   arrow(0,0,69,0,brick,2.5)+arrow(0,0,39,-26,teal,2.5)+arrow(0,0,0,-54,blue,2.5)+
   word(82,6,'!x')+word(50,-27,'*y')+word(0,-63,'%z'))
 art.mgLan=(x,y,[state])=>{
   const dirs=polygon(x,y,60,6,-90)
   return dirs.map((pt,j)=>(state==='one'&&j%2?'':j%2?dash(x,y,...pt,teal,2):l(x,y,...pt,gray,2.2))).join('')+
     dirs.map((pt,j)=>state==='one'&&j%2?'':ball(...pt,9,state&&j%2?'azure':'jade')).join('')+ball(x,y,12,'slate')
 }
 art.mgStack=(x,y,[full])=>g(x,y,rep(full?2:1,j=>{
   const k=j?1:-1
   return rep(3,i=>{
     const a=(j*60+120*i)*Math.PI/180
     const u=66*Math.cos(a),v=k*42+23*Math.sin(a)
     return (j?dash(0,0,u,v,teal,1.7):l(0,0,u,v,gray,1.9))+ball(u,v,8,j?'azure':'jade')
   })
 })+ball(0,0,11,'slate'))



 // A nuclide is read by position. Rows and bars count nucleons,
 // without implying their arrangement or a nuclear radius.
 art.nu=(x,y,[s,a,z])=>left(x-3,y+8,s,ink,23)+right(x-7,y-3,a,brick,15)+right(x-7,y+16,z,teal,15)
 art.nuc=(x,y,[z,n,k='6',rad='7'])=>{
   const d=rad*2+3,m=+z+ +n
   return rep(m,i=>{
      const row=Math.floor(i/k),cols=Math.min(k,m-row*k)
      return ball(x+(i%k-(cols-1)/2)*d,y+(row-(Math.ceil(m/k)-1)/2)*d,+rad,i<z?'jade':'ochre')
   })
 }
 art.counts=(x,y,[z,n,w='2'])=>r(x,y-8,z*w,16,teal)+r(x+z*w,y-8,n*w,16,honey)+
   t(x+z*w/2,y+5,z,white,14)+t(x+z*w+n*w/2,y+5,n,ink,14)
 art.crumbs=(x,y,[k])=>rep(+k,j=>g(x+(j-(k-1)/2)*35,y,
    r(-9,-13,18,24,warm)+r(-12,-10,24,18,honey)+r(-6,-7,5,5,ivory)+r(5,4,5,5,orange)))
 art.marks7=(x,y,[s])=>rep(7,j=>art.ion(x+38*(j-3),y,[s,s==='Y'?'azure':'jade','14']))
 art.decay=(x,y,[n='8'])=>rep(+n,k=>ball(x+(k%4-1.5)*18,y+Math.floor(k/4)*18,7,'jade'))


 art.soil=(x,y,[plant])=>g(x,y,r(-60,-8,120,47,edge)+r(-58,-6,116,43,'#b77945')+
  rep(5,j=>r(-50+22*j,j%2?3:17,10,10,warm))+
  (plant?l(0,35,0,-52,pine,4)+l(0,0,-15,21,pine,2)+l(0,11,14,17,pine,2)+
   f('M-1-25H-14V-29H-24V-36H-33V-51H-18V-47H-10V-38H-5Z',teal)+
   f('M0-35V-48H5V-55H13V-60H32V-46H23V-40H15V-35Z',pine):''))
 art.rowNeut=(x,y,[n])=>rep(+n,k=>ball(x+(k-(n-1)/2)*18,y,7,'ochre')+word(x+(k-(n-1)/2)*18,y+37,''+(k+1)))



 art.light=(x,y,[up])=>g(x,y,l(-132,-48,-8,-48,edge,2.3)+l(-132,44,-8,44,edge,2.3)+
   (up?arrow(-70,38,-70,-31,brick,2.5)+ball(-70,43,8,'azure'):arrow(-70,-33,-70,34,teal,2.5)+ball(-70,-48,8,'azure'))+
   p('M-62 -2q8-16 16 0t16 0t16 0t16 0t16 0t16 0',orange,2)+
   t(76,-24,up?'吸收能量':'发出光子',ink,14)+t(74,21,up?'向高能级跃迁':'回到低能级',ink,14))
 art.spect=(x,y,[mode])=>g(x,y,r(-119,-14,238,28,ink)+[0,1,2,3,4].map((i)=>{
   const u=[-83,-57,-5,29,94][i]
   return i===2&&mode==='extra'?r(u+18,-12,3,24,sun):
     r(u-1.5,-12,3,24,[lilac,ice,mint,sun,peach][i])
 }).join(''))
 art.anvil=(x,y,[s])=>g(x,y,rep(2,j=>g(0,j?35:-34,
    crisp(r(-76,-8,152,16,edge)+r(-74,-6,148,12,light)+r(-74,-6,148,4,white))+
    f(j?'M-56-8L-38-23H38L56-8Z':'M-56 8L-38 23H38L56 8Z',sea)))+
    (s==='1'?art.z(0,0,['10','slate','5']):rep(2,j=>art.z(j?8:-8,j?6:-6,['5','slate','6']))))
 art.tile=(x,y,[id,s,term])=>g(x,y,r(-49,-52,98,104,edge)+r(-47,-50,94,100,ice)+
   left(-37,-29,id,edge)+t(0,7,s,ink,25)+t(0,35,term,ink,15))
 art.cloud=(x,y,[axis])=>g(x,y,
   (axis==='z'?rep(2,j=>{
     const d=j?1:-1
     return rep(5,k=>tint(.19,ellipse(0,d*27,23-3*k,25-3*k,teal,teal)))
   }):'')+
   arrow(0,0,92,0,ink,1.6)+arrow(0,51,0,-68,ink,1.6)+arrow(0,0,-60,42,ink,1.6)+
   t(0,-74,'z',ink,14)+t(104,5,'y',ink,14)+t(-71,54,'x',ink,14)+dot(0,0,3.5,ink))
 art.electrons=(x,y,[vals])=>[...vals].map((n,j)=>art.z(x,y+j*40,[n,'jade','7'])).join('')
 art.drow=(x,y,[sym,n])=>g(x,y,rep(10,j=>{
   const col=j+3===+n
   return r((j-5)*29,-14,27,29,col?teal:line)+t((j-4.55)*29,col?6:5,col?sym:j+3+'',col?white:ink,14)
 }))



 const periods=['','H . . . . . . He','Li Be B C N O F Ne','Na Mg Al Si P S Cl Ar','K Ca Ga Ge As Se Br Kr','Rb Sr In Sn Sb Te I Xe','Cs Ba Tl Pb Bi Po At Rn'].map(s=>s.split(' '))
 // Main-group columns only; periods 4 and 5 deliberately omit the
 // d block. A marker follows the chemical symbol in the input data.
 art.pt=(x,y,[first,last,...v])=>{
   const spec=new Map(v.map(a=>{const [s,c]=colored(a);return [s,c]}))
   const dy=32
   const rows=+last-first+1
   let out=rep(8,j=>t(x+(j-3.5)*37,y-(rows+1)*dy/2+6,['ⅠA','ⅡA','ⅢA','ⅣA','ⅤA','ⅥA','ⅦA','0'][j],gray,13))
   for(let i=0;i<rows;i++){
     const period=+first+i,Y=y+(i-(rows-1)*.5)*dy
     out+=t(x-168,Y+5,period+'',gray,13)
     periods[period].forEach((s,j)=>{
       if(s==='.')return
       const c=spec.get(s),X=x+(j-3.5)*37
       out+=crisp(r(X-17,Y-14,34,28,c?c:line)+r(X-16,Y-13,32,26,c?(c===teal?fog:c===blue?ice:c===plum?lilac:warm):paper))+
         (c?t(X,Y+5,s,c,15):'')
     })
   }
   return out
 }
 art.atom=(x,y,[sym,shells])=>{
   const u=shells.split('').map(Number)
   const radii={1:[37],2:[26,53],3:[26,44,63],4:[21,37,53,69]}[u.length]
   return ball(x,y,14,'ochre')+label(x,y+5,sym,ink,14)+u.map((n,j)=>{
     const R=radii[j],col=j===u.length-1?brick:teal
     return ellipse(x,y,R,R,'none',light)+rep(n,k=>dot(...xy(x,y,R,-90+360*k/n),3.45,col))
   }).join('')
 }
 art.phos=(x,y,[show])=>{
   const X=show?'P':'X',Y=show?'N':'Y',Z=show?'Cl':'Z'
   return cycle('b//-90/39',x,y,['0@'+X,'1@'+Y,'2@'+X,'3@'+Y,'4@'+X,'5@'+Y])+
     rep(3,j=>rep(2,k=>branch(...xy(x,y,39,-90+j*120),-90+j*120+(k?36:-36),28,Z,10)))
 }
 art.p4o6=(x,y,[on])=>{
   const nodes=[[0,-64],[74,39],[3,-4],[-74,39]]
   return g(x,y,nodes.map(([u,v],j)=>nodes.slice(j+1).map(([a,b],d)=>{
      const m=(u+a)/2,n=(v+b)/2
      return l(u,v,a,b,edge,2.1)+(on?ball(m,n,9,'clay'):'')
   }).join('')).join('')+nodes.map(([u,v])=>ball(u,v,13,'iris')+label(u,v+5,'P',ink,14)).join(''))
 }
 art.edge=(x,y,[s1,s2])=>row(x,y,[s1,s2])
 art.ion=(x,y,[s,col='azure',sz='20'])=>ball(x,y,+sz,col)+label(x,y+5,s,ink,14)


 art.tileMap=(x,y,[a,b,c,d,e])=>[a,'.',b,c,d,e].map((v,j)=>{
   const X=x+(j%3-1)*56,Y=y+((j>2)?0.5:-0.5)*43
   return v==='.'?'':r(X-26,Y-19,52,38,line)+r(X-24,Y-17,48,34,paper)+word(X,Y+5,v,16)
 }).join('')
 art.shelfIon=(x,y,[v,n,c])=>rep(+n,j=>art.ion(x+(j-(n-1)/2)*49,y,[v,c]))
 art.f5=(x,y,[a,b,d])=>row(x,y,[a,b+':'+a+':'+a,d])
 art.flameNa=(x,y)=>g(x,y,f('M-16 4Q-36-25 -12-52L-10-33Q0-50 6-83Q28-47 19-30L27-35Q28-14 15 4Z','#d68619')+
     f('M-7 4Q-22-21 3-50Q0-31 14-17L7 4Z',sun)+r(-62,3,124,5,edge))
 art.fluoroborane=(x,y,[a,b,c,d])=>g(x,y,
   row(0,0,[a,b+':'+a+':'+a,c+':'+d+':'+d,d]) )
 art.shortBond=(x,y,[s,len])=>species(x-len/2,y,'H')+bond(x-len/2+9,y,x+len/2-9,y)+species(x+len/2,y,s)
 art.radius=(x,y,[s,a,b,c])=>(s==='CSiGe'?['C','Si','Ge']:[...s]).map((v,j)=>{
   const p=75+105*j
   return ball(p,y,+[a,b,c][j],['iris','slate','clay'][j])+label(p,y+6,v,ink,16)
 }).join('')


 art.netSi=(x,y,[kind])=>g(x,y,rep(2,j=>rep(3,k=>{
   const u=(k-1)*58+j*14,v=(j-.5)*66
   return (k<2?l(u,v,u+58,v,edge,2)+ball(u+29,v,8,'clay'):'')+
      (j===0?l(u,v,u+14,v+66,edge,2)+ball(u+7,v+33,8,'clay'):'')+
      l(u,v,u-7+14*j,v-31+j*62,gray,2,'3 3')+(k!==1?l(u,v,u+(k?28:-28),v,gray,2,'3 3'):'')+
      ball(u,v,12,'sand')+label(u,v+5,'Si',ink,13)
 })))
 art.satellite=(x,y)=>g(x,y,rep(2,j=>g(j?49:-95,-20,r(0,0,46,40,edge)+rep(3,m=>rep(3,n=>r(3+m*14,3+n*12,12,10,sea)))))+
  r(-49,-4,98,8,gray)+r(-35,-28,70,56,ink)+r(-32,-25,64,50,honey)+r(-30,-22,60,9,sun)+
  f('M-20-30L-38-48L-52-52L-54-42L-45-32L-29-25Z',light)+l(-48,-42,-57,-56,gray,2)+dot(-57,-56,4,blue)+
  r(28,27,7,17,gray)+r(17,44,29,4,gray)+t(0,6,'Rb',ink,17))
 art.ezone=(x,y,[s])=>g(x,y,rep(3,k=>r(-31+k*34,-23,32,46,k===1?fog:ice))+word(19,5,s,16))
 art.pval=(x,y,[s,qn,cut])=>art.atom(x,y,[s,qn])+word(x,y+81,cut)



 art.joins=(x,y,[n,stage])=>{
    const step=Math.min(89,255/(n-1)),start=x-(n-1)*step/2
    return rep(+n,k=>{
      const u=start+step*k
      return (k&&stage?bond(u-step+19,y,u-19,y,1,teal)+dot(u-step/2,y,4.7,brick):'')+
        r(u-20,y-14,40,28,pine)+r(u-18,y-12,36,24,fog)+word(u,y+5,String(k+1),15)
    })
 }
 art.rh=(x,y,[type])=>{
    const am=type==='amide'
    return row(x,y,['R','C:=O',am?'NH':'O','R′'])+
      dash(x+(am?-7:0),y-22,x+(am?-7:0),y+23,brick,1.9)
 }
 art.lactic=(x,y,[m])=>{
    if(m==='1')return row(x,y,['HO','CH:+CH₃','COOH'])
    return row(x,y,['HO','CH:+CH₃','C:=O','O','CH:+CH₃','COOH'])
 }
 art.ethPair=(x,y,[state])=>{
   const a=state?'NH₂':'OEt'
   return cycle('r4/2/-135/42',x,y,['0=O','1=O','2'+a,'3'+(state?'H₂N':'EtO')])
 }
 art.parar=(x,y,[a,b])=>cycle('a',x,y,['0'+b,'3'+a])
 art.bridgePh=(x,y,[show])=>g(x,y,rep(2,j=>{
   const d=j?1:-1
   return cycle('a',82*d,0,[j?'5OH':'4HO'])+bond(46*d,0,17*d,0)
 })+species(0,0,'CH₂',show?brick:ink,15))
 art.material=(x,y,[n])=>g(x,y,rep(4,k=>{
    const pts=Array.from({length:9},(_,j)=>[-98+j*23,(k-1.5)*22+(j%2)*9])
    return dotsLine(pts,k%2?teal:blue)
 }))


 art.peek=(x,y,[show])=>g(x,y,rep(2,j=>{
    const d=j?1:-1
    return cycle('a///33',d*62,0,[j?'0F':'3F'])+bond(d*29,0,d*10,0)
 })+species(0,0,'C')+branch(0,0,-90,42,'=O',12)+(show?
    rep(2,j=>word((j?1:-1)*62,59,'*3 H₂'))+word(42,-47,'!1 H₂'):''))
 art.barrier=(x,y,[show])=>g(x,y,rep(4,k=>r((k-2)*58+5,-8,39,16,edge)+r((k-2)*58+7,-7,35,12,sea))+
   rep(4,k=>ball((k-2)*53+31,-35,k===2?15:6,k===2?'slate':'azure'))+
   rep(3,k=>ball((k-1)*59-3,36,6,'azure'))+
   (show?arrow(34,0,62,24,brick,1.7)+ball(74,31,5,'clay')+ball(-79,37,5,'clay')+ball(-65,22,5,'clay'):''))
 art.pekether=(x,y,[focus])=>g(x,y,rep(3,k=>cycle('a///23',(k-1)*100,0,[]))+
   rep(2,k=>{
      const z=(k-.5)*100
      return bond(z-27,0,z-11,0)+species(z,0,k?'C':'O',focus?brick:ink)+bond(z+11,0,z+27,0)+
       (k?branch(z,0,-90,36,'=O',11):'')
   })+bond(-145,0,-123,0)+bond(123,0,145,0))
 art.board=(x,y,[show])=>g(x,y,rep(3,k=>g(0,(k-1)*36,
   r(-118,-12,236,24,'#75442d')+r(-115,-10,230,20,'#d8a56c')+
   rep(3,j=>r(j*75-105,-4+(j%2)*7,58,2,'#b26941'))))+
   (show?rep(2,j=>r(-116,(j-.5)*36-4,232,8,teal)):''))


 art.pha=(x,y)=>g(x,y,rep(4,k=>bond((k-1.5)*46,0,(k-.5)*46,0))+
   bond(-69,0,-69,-35,2)+species(-69,-45,'O')+branch(-69,0,180,48,'HO')+
   bond(-23,0,-40,32)+bond(-23,0,-6,32)+bond(23,0,23,-34)+
   dot(69,0,9,paper)+species(69,0,'O')+species(124,0,'H')+
   art.bracket(0,0,[94,55])+word(106,59,'n'))


 art.poly=(x,y,[h,...parts])=>{
    const span={},body=row(x,y,parts,span),w=span.half,extra=parts.at(-1).includes('COOCH₃')?47:0
    return body+rep(2,j=>{
      const d=j?1:-1
      return bond(x+w*d,y,x+(w+31+extra)*d,y)
    })+art.bracket(x,y,[w+18+extra,+h])+word(x+w+31+extra,y+ +h,'n')
 }
 art.disc=(x,y)=>dot(x,y,67,ink)+rep(7,k=>o(x,y,30+5*k,'none',gray,1.4))+
   dot(x,y,24,teal)+r(x-13,y+8,26,2,mint)+dot(x,y,5,paper)
 art.dotsPoly=(x,y,[n,c])=>rep(+n,j=>{
   const u=x+(j-(n-1)*.5)*31
   return (j?bond(u-23,y,u,y):'')+ball(u,y,9,c)
 })
 art.gel=(x,y,[on])=>rep(4,k=>{
   const u=x+(k-1.5)*51,v=y+(k%2?27:-27)
   return art.water(u,v,[k%2?48:-149])
 })+art.dotsPoly(x,y,['7','slate'])



 // Hand-traced connectivity in exam-specific skeletal formulas. Each
 // digit or letter indexes one vertex. A chain may cross a ring closure.
 const structures={
   bioY:['0,-40 35,-20 35,20 0,40 -35,20 -35,-20,O 0,-74,O 70,-40 104,-20 -70,40 -103,20','0123450 0=6 1=78 49=a'],
   bioOpen:['-70,-10 -42,8 -15,-10 14,8 41,-10 68,8,O -70,-43,O -96,7,HO -42,43 -15,58 41,-45 67,-59 96,8,H','012345c 0=6 07 1=89 4a=b'],
   macro:['-48,-28 -48,-54 -24,-67 0,-54 24,-67,O 48,-54 48,-28 72,-12 72,14,O 48,27 48,54 24,67 0,54 -24,67,O -48,54 -48,27 -72,14 -72,-12,O -72,-41 0,-24,O 73,-42 24,-12 24,14,O 73,41 0,24,O -72,41 -24,14 -24,-12,O',
     '0123456789abcdefgh0 0i 3=j 6k 6lm9 9n c=o fp fqr0'],
   triol:['0,0 -30,18 -57,4,HO 30,18 57,4,OH 0,34 0,-31 -29,-48,HO','012 034 05 067'],
   ginger:['-25,0 5,0 20,-26 5,-52 -25,-52 -40,-26 -40,26 -25,52 5,52 20,26 -71,-26,HO -52,9 48,26,OH 53,-26 20,78 50,78 4,99','0123450 067891 5a 0b 9c 2=d 8ef eg'],
   gingerOpen:['-25,0 5,0 20,-26 5,-52 -25,-52 -40,-26 -40,26 -25,52 5,52 20,26 -69,-26 -52,9 47,26,O 53,-26 20,78 50,78 4,99 75,26','0123450 067891 5a 0b 9ch 2=d 8ef eg'],
   methylene:['-37,-6 -12,-50,O 38,-40,O 43,9 -2,32 69,-66,O 73,26 103,9 103,51,O -13,68 -41,82 23,82 -80,-27 -106,-14','012340'],
   lactone:['0,-45 32,-26,O 32,13 0,32 -32,13 -32,-26 0,-75,O -39,54 39,54 -39,85,O 39,85,O -68,34,O 68,34,O -101,50 101,50','0123450 0=6 37=9 38=a 7bd 8ce'],
   lactam:['-30,-25 0,-42 30,-25 30,10 0,27 -30,10 -57,-40 -57,25 -85,-7,N -78,-64,O -78,49,O -119,-7,Ar 66,-47 66,-77,O 102,-26,NH 133,-45,Ar',
     '01=23=45=0 06 5786 6=9 7=a 8b 2c=d cef'],
   peek:['-30,0 -60,-26 -93,-14 -100,23 -70,46 -37,35 0,-13 0,-45,O 30,0 37,35 70,46 100,23 93,-14 60,-26 -129,31,F 129,31,F',
     '0=12=34=50 06=7 68=9a=bc=d8 3e bf'],
   eagle:['-60,-12 -36,-27 -12,-12,O -12,15,O -36,29 -60,15 -83,1 -83,29 -60,43 -60,70 -59,-43 -10,-41 14,-29 39,-44 39,-70,OH 64,-31 64,0,OH 88,-49 93,-16',
    '0123450 06784 89 1a 1b=cde df fg fh fi'],
   esc:['-25,-16 -25,16 -53,32 -81,16 -81,-16 -53,-32 3,-32 31,-16 31,16 3,32,O 60,33,O -113,31,HO -113,-31,HO',
    '0=12=34=50 06=7891 8=a 3b 4c'],
   gan:['-101,59 -82,39 -82,19 -101,0 -120,19 -120,39 -150,57,HO -111,75 -91,75 -82,62,H -82,-2 -63,59 -44,39 -44,19 -63,0 -15,56,OH -63,-20 -86,-33,O -44,-39 -25,-20 -25,0 -25,-42 -25,22 -3,13 7,40,O 14,-11 -3,-33 20,-40,H -3,-52 -17,-65 16,-71 35,-52 35,-25,O 54,-71 73,-52 73,-30 93,-71 93,-99,O 123,-51,OH',
    '0123450 56 07 08 19 2a 1bcd=e2 cf eg=h gijkd jl km kn=o npqj qr qst suv=w vxyz yA=B AC'],
   flu:['-19,-17 9,-24 25,-2 9,21 -19,12 -45,-30 21,-52 50,-56 68,-34 55,-7 14,50 -8,69 -36,60 -42,31',
    '01=23=40 0=5 16=78=92 3a=bc=d4'],
   coral:['0,0 -54,0 -54,-31 -27,-47 0,-31 0,31 -27,47 -54,31 54,0 54,31 27,47 75,-22,O 27,70 -81,0 -27,-79,COOH 26,-47',
    '012=340 05671 089a5 8=b ac 1d 3e 4f'],
   ketal:['-35,-14 -6,-31 23,-14 23,16 -6,32 -35,16,O -6,-61,O -35,-47 -66,-56,O -84,-31 -62,-7,O -106,-51 -112,-16 52,-24,O 72,0 52,24,O 98,-15 98,15',
    '0123450 1=6 0789a0 9b 9c 2def3 eg eh'],
   bridgeDrug:['-47,-5 -18,-45 35,-20 5,21 87,-45 87,-4 61,47 -18,-75,COOH -84,-5 -84,-39,O -127,-5,ArNH',
    '01263 24530 17 08=9 8a'],
   cyclicCarbonate:['0,-35 38,-8,O 24,36 -24,36 -38,-8,O 0,-70,O 38,68',
    '012340 0=5 26'],
   azaOH:['-30,17,N -30,-20 8,-32 31,0 8,32 -70,35 -70,70,O -97,16,O -126,31,Bn 31,-62,Ph -13,-60,HO 41,56,COOH',
    '012340 05=6 578 29 2a 4b'],
   oxo:['-33,-23 0,-38 32,-22 36,12 17,37 -14,37,O -37,10 0,-6,O -60,-47,O',
    '01=234560 673 0=8'],
   oxoAdd:['-33,-23 0,-38 32,-22 36,12 17,37 -14,37,O -37,10 0,-6,O -60,-47,N 69,-43,S -91,-28,RHN 96,-29,Ar',
    '01234560 673 0=8a 29b'],
   binary:['-88,-49,Ar -109,0,Ar -88,48,Ar -43,0,C₁ 43,0,C₂ 88,-49,Ar 109,0,Ar 88,48,Ar',
    '03 13 23 45 46 47'],
   pentaz:['-123,-15,N -77,12,N⁺ -31,37,N⁻ 13,13,N 19,-33,N 65,-44,N 89,-4,N 58,31,N',
    '0~1234=56=73'],
   fused:['0,-17 0,11 -28,19 -45,-4 -28,-25 22,-34 50,-28 62,-3 50,22 22,29 -2,-45 20,-61,OH 73,43 72,67,OH 17,58,O -34,49 -58,55 -17,68',
    '012340 0567=891 0a 5b 8cd 9=e 2fg fh'],
   ceph:['-141,-24,R -118,-9 -118,23,O -88,-26,NH -61,-9 -30,-9 -30,21,N -61,21 -83,43,O -1,-27,S 27,-9 27,21 0,37 0,65,COOH 54,37 76,21,O 102,37 102,64,O 136,21,CH₃',
    '01=2 1345674 7=8 59ab=c6 cd befg=h gi'],
   orli:['-108,-29,H -87,-15 -87,15,O -61,-31,NH -35,-15 -4,-31 -4,-61,O 22,-15,O 49,-31 49,-59,R 78,-15 104,-31 104,-60,O 131,-60 131,-31 156,-9,R′ 150,-77,O -35,16 -35,47 -64,62 -8,62',
    '01=2 1345=6 5789 8abcdeb d=g ef 4hij ik'],
   rose:['-24,0 -6,-28 27,-28 43,0 27,28 -6,28 -59,0 60,-36,OH 79,0 98,-31 98,31',
    '0=123450 06 37 389 8a'],
   aza:['-61,-17 -30,-35 1,-17,N 1,19 -30,36 -61,18 -44,0 33,-35 58,-19 33,-61,Ph 33,36 33,65,O 59,21,O 86,36 111,21',
    '012345=0 164 278 79 3a=b acde'],
   aloin:['0,-62,O 0,-40 -22,-29 -22,-5 0,6 22,-5 22,-29 -44,-40 -66,-29 -66,-5 -44,6 -100,-43,HO 44,-40 66,-29 66,-5 44,6 44,-63,OH 87,8 87,32,OH 0,29 -21,41,O -21,64 0,76 21,64 21,41 50,26,OH 50,77,OH 0,101,OH -45,76 -75,60,HO',
    '0=12=345=61 27=89=a3 8b 6c=de=f5 cg ehi 4jklmnoj op nq mr lst'],
   hormone:['-146,9 -115,-3 -115,-32 -91,-45 -115,23,O -90,10 -65,-3 -40,10 -15,-3 -15,-32 9,-45 11,10 36,-3 61,10 61,37 86,-3 86,-31 111,10 166,-17,COOCH₃',
    '0123 1451 56789a 8=bcde dfg f=hi'],
   dark:['0,0 0,30 -28,39 -44,14 -27,-10 25,-14 51,1 51,30 25,45 -1,57 -39,63 -76,14 -90,-11,O -92,40,H 25,-42 50,-56 50,-84 74,-98 74,-124,O 96,-85,H 25,-97 0,-83 -26,-97,HO 0,-57,O 49,-30 76,-12',
    '012=340 056781 19 2a 3b=c bd 5ef=gh=i hj gklm l=n 5o 6p']
 }
 art.sketch=(x,y,[name,focus='',factor='1'])=>{
   const [sites,chains]=structures[name]
   const refs='0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ'
   const pts=sites.split(' ').map(v=>{
     const [u,w,s]=v.split(',')
     return [x+u*factor,y+w*factor,s]
   })
   const pos=v=>pts[refs.indexOf(v)]
   let out=''
   for(const path of chains.split(' ')){
     let a,order=1
     for(const cur of path){
       if(cur==='='||cur==='~'){order=cur==='='?2:3;continue}
       const b=pos(cur)
       if(a){
         const [u,v]=a,[U,V]=b,h=Math.hypot(U-u,V-v)
         const d=q=>q[2]?Math.min(8+4*(q[2].length-1)*Math.abs(U-u)/h,h*.7):0
         const k=d(a)/h,m=d(b)/h
         out+=bond(u+(U-u)*k,v+(V-v)*k,U-(U-u)*m,V-(V-v)*m,order,ink,3.6,1.8)
       }
       a=b;order=1
     }
   }
   pts.forEach(([u,v,s],j)=>{
     const on=focus.includes(refs[j])
     if(s)out+=species(u,v,s,on?brick:ink,14)
     else if(on)out+=dot(u,v,4.9,brick)
   })
   return out
 }


 art.meso=(x,y,[swap])=>g(x,y,rep(2,k=>{
   const d=k?1:-1
   return l(0,d*23,0,d*51,edge,2)+l(-25,d*23,25,d*23,edge,2)+species(0,d*62,'COOH')+
     species(-38,d*23,swap?'HO':'H')+species(38,d*23,swap?'H':'OH')+dot(0,d*23,4.2,brick)
 })+l(0,-22,0,22,edge,2))
 art.emitter=(x,y,[focus])=>g(x,y,cycle('a///26',-99,-14,['3Cl','5COOH/-60/22'])+
    bond(-73,-14,-56,-14)+species(-47,-14,'N')+bond(-41,-7,-29,14,2)+
    bond(-29,14,-9,14)+cycle('a///26',17,14,[])+bond(43,14,65,14)+
    species(73,14,'N')+rep(2,k=>{
      const d=k?1:-1
      return bond(79,14+d*7,95,14+d*29)+bond(95,14+d*29,121,14+d*29)+
        (focus?dot(95,14+d*29,4,brick)+dot(121,14+d*29,4,brick):'')
    }))



 art.molecularCell=(x,y,[stage])=>packed(x,y,98,stage==='face'?[]:['iris'],
    stage==='corner'?[]:[[.5,0,.5,'iris',6.8],[.5,1,.5,'iris',6.8]])
 art.layerI=(x,y,[show])=>rep(3,j=>rep(4,k=>{
   const u=x+(k-1.5)*58,v=y+(j-1)*38,d=(k%2?1:-1)*10
   return (k&&!show?dash(u-43,v-d,u-15,v-d,gray,1.75):'')+
      l(u-15,v-d,u+15,v+d,edge,3.1)+ball(u-15,v-d,7,'iris')+ball(u+15,v+d,7,'iris')
 }))
 art.salt=(x,y,[a,b])=>rep(3,j=>rep(4,k=>{
   const u=x+(k-1.5)*38,v=y+(j-1)*38,positive=(j+k)%2===0
   return ball(u,v,positive?13:16,positive?'ochre':'azure')+label(u,v+5,positive?a:b,ink,14)
 }))
 art.slip=(x,y,[mode])=>rep(3,j=>rep(5,k=>{
   const u=x+(k-2)*48+(mode&&j===0?22:0),v=y+(j-1)*44
   return ball(u,v,14,'slate')+label(u,v+5,'＋',ink,14)+dot(x+(k-2)*48+20,v-16,3,brick)
 }))
 art.clasp=(x,y,[a,b])=>g(x,y,dash(-39,0,39,0,brick,2)+art.ion(-62,0,[a,'ochre'])+art.ion(62,0,[b,'azure']))
 art.traceX=(x,y,[style])=>g(x,y,l(-65,37,65,37,edge,1.6)+l(-65,37,-65,-50,edge,1.6)+
   (style==='broad'?p('M-65 34Q-43 34 -25 19Q-5 -54 24 16Q40 34 62 34',teal,2.2):
   (style==='2'?[[-47,18],[-28,56],[23,76],[39,43],[51,14]]:[[-43,26],[-20,80],[32,47],[55,25]]).map(([u,h])=>
   p('M'+(u-5)+' 37l5 -'+h+'l5 '+h,teal,2)).join('')))
 art.twin=(x,y,[s,m,d,b])=>{
    return bond(x-d/2,y,x+d/2,y)+art.ion(x-d/2,y,[s,'slate',b])+art.ion(x+d/2,y,[m,'jade','15'])
 }
 art.fLayer=(x,y,[plain])=>{
   let out=''
   for(let i=0;i<4;i++){
     const u=x+(i-1.5)*51
     const pts=[[u-25.5,y-11],[u,y-28],[u+25.5,y-11],[u+25.5,y+18],[u,y+35],[u-25.5,y+18]]
     out+=skeleton(pts,[],edge)
     pts.forEach(([px,py],k)=>{
       if(i&&(!k||k===5))return
       const h=k===0||k===2||k===4?-32:32
       if(!plain)out+=l(px,py,px+8,py+h,gray,1.6)+ball(px+8,py+h,5,'jade')
       out+=ball(px,py,7,'slate')
     })
   }
   return out
 }
 art.gas=(x,y,[n,caption])=>rep(+n,k=>row(x,y+(k-(n-1)/2)*42,['O','=C','=O']))
 art.pills=(x,y,[n,c])=>rep(+n,j=>ball(x+12*j,y,4.5,c))
 art.metalRow=(x,y,[s,amount,close])=>rep(+amount,i=>art.ion(x+(i-(amount-1)/2)*close,y,[s,'slate','17'])+dot(x+(i-(amount-1)/2)*close+16,y+20,3.1,brick))
 art.glass=(x,y,[order])=>rep(4,j=>rep(5,i=>{
   const u=x+(i-2)*28,v=y+(j-1.5)*28
   const A=order?0:([5,-3,-7,6,1,2,8,-4,5,-6,4,0,-8,1,7,-4,5,0,6,-2][5*j+i])
   const B=order?0:([4,5,-7,8,-2,2,-6,6,-2,3,-5,-2,1,6,4,7,0,-5,3,-5][5*j+i])
   return ball(u+A,v+B,6,'azure')
 }))
 art.nlist=(x,y,[m,a,b,c])=>{
    const u=x-83
    return rep(3,i=>art.ion(u+i*83,y,[[a,b,c][i],i===0?'clay':i===1?'jade':'azure','20']))
 }
 art.cubePair=(x,y,[s,c])=>g(x,y,rep(2,j=>art.vse((j-.5)*169,0,[j?s:c,'tet',j?c:s,j?c:s,j?c:s,j?c:s])))
 art.needle=(x,y,[s,n,col])=>g(x,y,r(-10,0,20,86,ice)+r(-10,86-n*.035,20,n*.035,marks[col]||teal)+
    dot(0,88,14,marks[col]||teal)+rep(4,j=>l(12,81-j*20,20,81-j*20,edge,1.5))+word(0,124,s))


 art.linkNet=(x,y,[elem='C',kind='C'])=>g(x,y,rep(4,i=>{
   const [u,v]=[[-57,-29],[46,-45],[60,18],[-35,43]][i]
   const a=Math.atan2(v,u)*180/Math.PI
   return (i===1?dash(0,0,u,v,edge,2):i===3?f('M0 0L'+(u-5)+' '+(v-3)+'l10 6Z',edge):l(0,0,u,v,edge,2))+
    rep(kind==='O'?1:3,j=>{
      const end=xy(u,v,24,a+(kind==='O'?-32:(j-1)*58))
      return l(u,v,...end,gray,1.5)+dot(...end,3.8,gray)
    })+art.ion(u,v,[kind,kind==='O'?'clay':'jade','12'])
 })+art.ion(0,0,[elem,'slate','15']))
 art.graphite=(x,y)=>g(x,y,rep(3,j=>{
   const h=(j-1)*40,d=(j%2)*15
   return g(d,h,rep(5,k=>{
     const a=(k-2)*44
     return p('M'+a+' -13l22 8v11l-22 8l-22 -8v-11Z',edge,2)+
     ball(a,-13,4.5,'slate')+ball(a,14,4.5,'slate')
   }))
 }))
 art.ccd=(x,y,[show])=>g(x,y,r(-67,-55,134,110,edge)+r(-62,-50,124,100,ice)+
   rep(6,k=>rep(5,j=>r(k*20-59,j*20-49,18,18,[teal,blue,teal,brick][(k%2)+2*(j%2)])))+
   rep(7,k=>rep(2,j=>r(k*18-56,j?55:-66,7,11,ochreCol))))
 const ochreCol='#da9939'
 art.knife=(x,y)=>g(x,y,f('M-96 -47h101l62 62l-27 27L-96 -18Z',edge)+
    f('M-96-41H3L43 1L21 17L-96-24Z',sea)+
    f('M34 24L73 20L83 47L55 51Z',teal)+f('M34 24L73 20L55 51Z',mint)+
    r(-120,51,250,13,gray)+rep(3,i=>r(94+i*12,12-i*12,6,6,orange)))
 art.fiber=(x,y)=>g(x,y,r(-135,-29,270,58,ice)+r(-135,-36,270,7,edge)+r(-135,29,270,7,edge)+
    p('M-135 4L-88 -28L-30 28L28 -28L86 28L134 -10',brick,3)+arrow(108,11,134,-10,brick,3))
 art.rock=(x,y)=>g(x,y,f('M-82 9L-65 -15L-49 -18L-35 -51L4 -57L22 -23L42 -31L78 10L71 31L-29 46L-78 31Z',edge)+
   f('M-74 10L-63 -10L-41 -15L-31 -45L-2 -50L13 -14L41 -23L70 12L53 28L-29 39L-72 26Z',gray)+
   f('M-55-2L-29 -41L-8 -43L3 -14L-14 1Z',light)+rep(3,i=>r(i*38-39,12-i*3,9,9,ink)))
 art.fourP=(x,y)=>g(x,y,rep(3,i=>{
   const a=xy(0,0,34,-90+120*i),b=xy(0,0,34,30+120*i)
   return l(0,0,...a,edge,1.7)+l(...a,...b,edge,2)
 })+rep(3,i=>ball(...xy(0,0,34,-90+120*i),7,'iris'))+ball(0,0,7,'iris'))


 art.flash=(x,y,[phase])=>g(x,y,r(-124,0,248,76,ice)+r(-124,-4,248,5,edge)+
   rep(2,i=>art.metalRow(0,i*34+19,['＋','6','39']))+arrow(-111,-66,-2,-6,brick,3)+
   (phase?arrow(0,-6,110,-66,teal,3):''))
 art.gibbs=(x,y,[phase])=>g(x,y,arrow(-93,13,118,13,edge,1.7)+arrow(-93,61,-93,-68,edge,1.7)+
    word(124,33,'T/K')+word(-125,-52,'ΔG')+l(-93,-49,90,50,teal,2.6)+
    (phase?dot(-93,-49,5,brick)+word(-38,-55,'!ΔH')+word(69,-22,'*斜率为 −ΔS'):''))
 art.alu=(x,y)=>rep(3,j=>{
    const h=[100,24.7,28.7][j],u=x+(j-1)*96
    return r(u-18,y-h,36,h,j===0?brick:teal)+word(u,y-h-9,['1500','370','430'][j])+
       word(u,y+21,['AlF₃','AlCl₃','AlBr₃'][j])
 })



 // In Lewis formulas, lower-case sides are pairs, capitals single dots.
 art.lewis=(x,y,arr)=>arr.map((item,j)=>{
   const [name,solitary='']=item.split(':')
   const [s,c,n]=seq(name),u=x+(j-(arr.length-1)/2)*54
   return species(u,y,s,c,16)+
    (j?rep(n,i=>art.pair(u-27+(i-(n-1)/2)*8,y,['*','v'])):'')+
    [...solitary].map(side=>{
      const d=side.toLowerCase(),a={r:0,d:90,l:180,u:-90}[d]
      const pos=xy(u,y,s.length>1&&(d==='l'||d==='r')?15:12,a)
      return side===d?art.pair(...pos,['!',d==='r'||d==='l'?'v':'h']):dot(...pos,2.35,brick)
    }).join('')
 }).join('')
 art.anion=(x,y,[v,k='⁻'])=>art.lewis(x,y,[v+':uldr'])+art.bracket(x,y,[24,21])+word(x+35,y-11,'%'+k,17)
 art.nLength=(x,y,[n,col])=>{
   const d=n*.57
   return l(x-d/2,y,x+d/2,y,edge,5.5)+rep(2,i=>ball(x+(i-.5)*d,y,14,col||'slate')+label(x+(i-.5)*d,y+5,'N',ink,14))
 }
 art.cyclo4=(x,y,[show])=>{
    const a=30
    return g(x,y,rep(2,k=>{
     const d=k?1:-1
     return bond(a*d,-a,a*d,a,1,show?brick:ink)+bond(-a,a*d,a,a*d)+
     branch(-a,-a*d,d>0?-135:135,34,d>0?'Ph':'B')+
     branch(a,-a*d,d>0?-45:45,34,d>0?'B':'Ph')
    }))
 }
 art.carbonRun=(x,y,[n])=>rep(+n,i=>ball(x+(i-(n-1)/2)*18,y,6,'slate'))
 art.c2=(x,y,[stage])=>{
   const s=stage==='charge'
   return art.lewis(x,y,s?['C:l','~C:r']:['C','~C'])+art.bracket(x,y,[55,27])+word(x+69,y-16,'%²⁻',18)
 }
 art.dihalogen=(x,y,[s,a,r])=>rep(2,j=>{
    const u=x+(j-.5)*a
    return ball(u,y,+r,s==='Cl'?'jade':'iris')+label(u,y+5,s,ink,14)
 })+l(x-a/2+ +r,y,x+a/2-r,y,edge,2)


 art.snowMetal=(x,y,[show])=>{
   const pts=Array.from({length:15},(_,j)=>xy(x,y,j%3?65:46,-126+24*j))
   return skeleton(pts,[1,3,5,7,10,12,14],ink,4.4,2)+
     rep(5,j=>bond(...pts[3*j],...xy(x,y,18,-126+j*72),j===3?2:1))+
     word(x,y+4,'[M]')+(show?branch(...pts[2],-58,23,'!H')+dot(...pts[2],4,brick):'')
 }
 art.hops=(x,y,[show])=>g(x,y,rep(3,j=>rep(4,k=>ball(k*67-100,j*55-55,11,'azure')))+
   rep(2,i=>rep(3,j=>{
     const u=j*67-71,v=i*55-27
     return ball(u,v,6,'clay')+(show?arrow(u+10,v,u+44,v,brick,1.65):'')
   })))
 art.crossLewis=(x,y,[main,side,style])=>{
   const v=side==='Cl'?'Cl:ulr':side
   return art.lewis(x,y,[side==='Cl'?'Cl:uld':side,main,side==='Cl'?'Cl:urd':side])+
    (style==='4'?art.pair(x,y-27,['*'])+art.lewis(x,y-54,[v]):style==='3'?art.pair(x,y-12,['!']):'')+
    art.pair(x,y+27,['*'])+art.lewis(x,y+54,[side==='Cl'?'Cl:ldr':side])
 }
 art.overlap=(x,y,[joined])=>rep(2,j=>{
    const a=j?1:-1,u=x+a*(joined?34:70)
    return rep(2,k=>ellipse(u+a*(k?20:-20),y,22,14,k?ice:mint,edge,1.5))+
     dot(u,y,5,edge)+(joined?'':dot(u-24*a,y,2.6,brick))
 })+(joined?art.pair(x,y,['!','v']):'')
 art.ethane=(x,y,[compact])=>{
   const atoms=[]
   for(let k of [-1,1]){
      const base=[x+k*(compact?19:24),y]
      atoms.push([base,'slate',compact?26:14])
      for(let a of [-61,10,68]){
        const pt=xy(...base,compact?29:46, k===1?a:180+a)
        atoms.push([pt,'azure',compact?18:8,base])
      }
   }
   return (compact?'':l(x-24,y,x+24,y,edge,3)+atoms.map(([pt,,,base])=>base?l(...pt,...base,edge,2.5):'').join(''))+
    atoms.map(([pt,c,s])=>ball(...pt,s,c)).join('')
 }
 art.matches=(x,y,[n])=>rep(+n,j=>{
    const a=x+(j-(n-1)/2)*41
    return r(a-3,y-16,6,32,'#b37532')+r(a-5,y-20,10,10,brick)
 })


 art.pLine=(x,y,[kind])=>{
   const coords=kind==='back'?[.72,-.68]:[0,1]
   return g(x,y,rep(3,k=>{
     const u=(k-1)*63
     return rep(2,j=>{
       const m=j?1:-1
       return ball(u+m*coords[0]*26,m*coords[1]*26,9,j?'azure':'jade')
     })
   })+rep(2,j=>{
      const a=(j?1:-1)*26
      return l(-63+coords[0]*a,coords[1]*a,63+coords[0]*a,coords[1]*a,j?blue:teal,2.7)
   })+row(0,0,['N','N','O']))
 }
 art.longp=(x,y,[atom])=>g(x,y,ellipse(0,0,32,15,mint,teal,1.4)+
   ellipse(61,0,31,15,ice,edge,1.3)+species(31,0,atom))
 art.sLobe=(x,y,[atom])=>dot(x,y,22,ice)+o(x,y,22,'none',gray,1.5)+species(x,y,atom)
 art.slab=(x,y,[size,style])=>rep(3,j=>r(x-49,y-21+16*j,98,12,j===0?teal:(j===2&&style==='3'?teal:ice)))
 art.aminoCarbon=(x,y,[stage])=>g(x,y,art.vse(0,0,['C','tet','Br','H','C₂H₅','Ph']))


;[
  ["C2026-陕晋青宁-18","A 的两个羟基各连着哪种碳？","b 0+CH₂CH₂OH 3OH","按邻位对照 A 与 B","b 0+CH₂CH₂OH 3*OH 2!I 4%H;h,180,78 180 165 ?","直接连在苯环上的是酚羟基。它的两个邻位原来等效，碘替换其中一个环氢。","沿原来的酚氧找新键","b,142 0+CH₂CH₂OH 2I 3*OCH₂C₆H₅;w,290,183 215 191;t,285,169 !苄基","B 到 C 时酚羟基形成苄醚，侧链醇羟基保留。比较三步时，以相同的两个对位取代位置为基准。"],
  ["C2025-江苏-15","A 中两处碳氢键的邻近基团","c CH₃OOC CH:+COOCH₃ CH₂ COOCH₃;t,139,166 ①;t,210,166 ②","沿两个方向找酯基","c *CH₃OOC !CH:*+COOCH₃:!H CH₂ COOCH₃;w,55,70 72 103;w,220,54 186 62","①号碳两侧都直接连酯基的羰基碳。受两个吸电子基团影响，它的碳氢键极性较大。","从二醇看聚酯中的成键点","c,180,84 *HO CH₂ CH::C₆H₁₁ CH₂ *OH;c,180,189 !HOOC CH₂ !COOH","末问二醇两端的羟基来自两个酯基的还原。另一份丙二酸二甲酯给出丙二酸，两个双官能团单体可缩聚。"],
  ["C2025-河南-18","B 的苯环上有哪些取代基？","b 5Cl 1COCl 4CH₃","分清两个氯原子的位置","b 5!H 1*COCl 4CH₃;w,66,60 106 75;t,58,50 A","芳环上的氯由取代反应引入。将这个氯换回氢，保留酰氯中的氯，可反推 A。","用对称性筛选 G 的异构体","c *H₃C C:*CH₃:*CH₃ C:=!O !H;t,262,192 !醛基","G 含五个碳。把能发生银镜反应的醛基连到叔丁基上，三个甲基等效，九个甲基氢和一个醛基氢只给两组峰。"],
  ["C2026-云南-18","F 的异构体有四组氢峰","z,58,104 2;z,139,104 2 clay;z,220,104 1 azure;z,301,104 1 iris;T,180,159 C₇H₆O₃;t,180,194 圆点表示各组氢原子数","把显色和银镜条件放在同一结构中","b 0!+CHO 1*OH 5*HO;h,180,79 180 185 ?","可先试含醛基和酚羟基的芳香族结构。将两个羟基放在醛基的两个邻位，这两处羟基氢等效。","按对称轴给六个氢分组","b 0!+CHO 1*OH 5*HO 2%H 4%H 3&H;h,180,82 180 167 ?","两个羟基氢同组，蓝色两个环氢同组。剩下的环氢和醛基氢各一组，正好符合 2∶2∶1∶1。"],
  ["C2026-河南-18","比较 A 的酚羟基邻位与对位","b 0OH 5(CH₃)₂CH","先标出暂时引入溴的位置","b 0*OH 5(CH₃)₂CH 3!Br 1%H;h,180,77 180 164 ?","一个邻位已有异丙基，对位又被溴占据。按题给重排规律，另一个邻位可接收酰基。","从 F 核对酰基落点","b,157 0OH 5(CH₃)₂CH 1*CO 3!H;r3//180/18,288,77;q,238,91 270 77","移去溴后，对位重新连氢，酰基留在原先空出的邻位。引入再移去溴可以控制重排的位置。"],
  ["C2026-甘肃-18","苄醇的氧连在苯环还是侧链？","a,148 0CH₂OH;t,180,196 BnOH","按显色条件把羟基移到环上","b 0*OH 1#! 2#! 3#!","分子式保持为 C₇H₈O。要与氯化铁显色，可考虑甲酚。固定酚羟基，甲基有邻、间、对三种位置。","用氢谱检验对位异构体","b 0*OH 1%H 5%H 2&H 4&H 3!CH₃;h,180,79 180 174 ?","对甲酚的四个环氢分成两组，另有三个甲基氢和一个羟基氢。四组峰的面积比为 3∶2∶2∶1。"],
  ["C2026-河北-18","E 的两碳侧链怎样改变？","c R CH₂ CH₂ Cl;t,180,192 R 表示已形成的含氧环系","在相邻两碳上标出消去部位","c R CH::!H CH₂ !Cl;h,130,148 157 148;h,231,102 231 142","氯原子所在的碳与相邻的亚甲基碳之间将形成双键。相邻碳有氢，满足消去条件。","核对消去前后两碳上的氢数","c,180,87 R *CH =*CH₂;z,151,155 1;z,215,155 2;t,180,199 侧链氢由 4 个变为 3 个","R 保持不变，去掉一个氢和一个氯后形成末端烯基。按每个碳形成四个共价键检查氢数。"],
  ["C2025-云南-18","D 侧链与 E 的烯键怎样重组？","c,180,87 R CH =CH₂;c,180,164 CH₃OOC CH =CH₂","按题给规律重组烯碳","c,180,88 R *CH =*CH COOCH₃;c,180,173 !H₂C =!CH₂","R 表示 D 的其余部分。把分别与两个末端亚甲基相连的烯碳配成一对。剩下两个末端亚甲基配成乙烯。","把 F 与 D 原有的内酯环对齐","r5//-90/39,144,116 0=O 1_ 4@O 3BrCH₂CH₂CH₂/136 2!CH₂CH＝CHCOOCH₃/18","D 的内酯环保留，F 的双键在酯侧链中。含溴侧链也保留，注意与饱和烷基段相连的碳数。"],
  ["C2025-安徽-18","B 中两个含氧基团的位置","r6/14/0 0=O 3=O","从对苯醌到对苯二酚","a 0*OH 3*HO;w,100,70 151 87","两个酮羰基还原为酚羟基，环恢复芳香性。生成的对苯二酚具有两个能参与缩聚的位点。","追踪聚合时形成的芳醚键","a,98,111 3_;a,262,111 0_;c,180,111 *O;q,134,111 170 111 *;q,190,111 226 111 *;t,180,195 仅画两个芳环的连接处","酚氧与原来连氟的芳环碳形成新键。把连接点延伸到两端时，保留含氟单体原有的酮羰基。"],
  ["C2025-湖南-17","A 的两处双键分别连接哪些原子？","c H₃C C:=O CH =CH₂","先标出溴加成的两个碳","c H₃C C:=O *CH::!Br *CH₂:!Br","A 含酮羰基和碳碳双键。加成时只在烯键两端各加一个溴原子，B 的羰基保持不变。","由 B 到 C 检查消去的位置","c H₃C C:=O *C::!Br =*CH₂;t,180,201 C₄H₅BrO","根据 C 中溴仍与羰基旁的碳相连，推知消去的是末端的溴和相邻碳上的氢，形成新的碳碳双键。"],
  ["C2026-广西-18","含三个甲氧基的分子与氢谱","c H₃C C:+OCH₃:+OCH₃ OCH₃","保留两个甲氧基，再安排羟基","c *H₃CO C:!CH₃:*OCH₃ CH₂ %OH","题设要求有两个甲氧基，且能与钠反应。可让一个羟基连在末端亚甲基上，把两个甲氧基连在同一个碳上。","按同一环境合并氢数","z,99,84 6;z,257,84 3 clay;z,99,162 2 iris;z,257,162 1 azure;t,99,116 *两个甲氧基;t,257,116 !甲基;t,99,195 &亚甲基;t,257,195 %羟基","两个甲氧基因对称性给一组峰。再把甲基、亚甲基与羟基各算一组，峰面积比为 6∶3∶2∶1。"],
  ["C2026-江西-15","B 中与氮相连的碳链","c C₆H₅ CH =N CH:+CH₃ CH₂OH","由双键加氢确定 C","c C₆H₅ *CH₂ *NH CH:+CH₃ CH₂OH","碳氮双键两端各增加一个氢，羟基保留。还原后得到的氮可以继续参与后面的取代反应。","数一数闭环后有几个原子","r4//45/49 2@!N 2C₆H₅CH₂/160/40 0CH₃ 1ROOC/135/24;t,180,202 R 代表酯中的叔丁基","E 中邻氮且连接酯基的亚甲基碳与含氯碳形成新碳碳键。氮与三个碳构成四元环，带甲基的碳与氮相对。"],
  ["C2026-重庆-18","B 末端的氨基与甲酸乙酯","c,180,81 Ar CH₂ CH₂ NH₂;c,180,169 H C:=O OC₂H₅","先找 D 中的甲酰基","c R *NH !C:=!O !H;t,180,197 R 代表保留芳环的碳链","氨基与甲酸乙酯形成酰胺，甲酸乙酯中的羰基碳和与它相连的氢一起保留，另生成乙醇。","对照信息反应中的异氰基","c,180,86 R *N⁺ ~!C⁻;w,180,109 180 145;t,180,181 *碳链先连氮，再连末端碳","追踪酰胺脱水前后的氮和碳，得到的是 R—NC。异氰基通过氮连接有机基团，不能写成氰基 R—CN。"],
  ["C2025-河北-18","A 中酚羟基和醛基的相对位置","b 0OH 1CH₃ 5H₃C 3CHO","先按酸碱反应标出 B 的酚氧","b 0!O⁻ 1CH₃ 5H₃C 3CHO;t,219,62 !Na⁺;w,267,64 246 61","氢氧化钠使酚羟基变成酚盐。对位醛基仍在，可据此检查后面 E 的芳环。","在氧上接入来自 D 的支链","a,110 0*O—C(CH₃)₂COONa 1CH₃ 5CH₃ 3OHC;h,192,101 192 141","D 的溴被芳氧基取代。把两个甲基都接到与氧相连的碳上，羧基在碱性溶液中写成盐。"],
  ["C2026-黑吉辽蒙-19","B 中溴与醛基的相邻位置","c H₃C CH::Br C:=O H","从 B 的取代位置倒推 A","c H₃C CH::!H C:=*O *H;w,260,188 252 146;t,255,207 *醛基","把溴换回氢，得到三碳醛，即丙醛。醛基碳也计入主链。","末问先处理芳环上的甲基","a,180,81 3!BrCH₂ 0CH₂COOH;a,180,171 3*HOCH₂ 0CH₂COOCH₃","甲基溴代得到溴甲基，再将其水解为羟甲基。目标中的甲酯来自另一侧羧基与甲醇的反应。"],
  ["C2025-黑吉辽蒙-19","A 中相邻的两个含氧取代基","b 0OH 1COOH","从甲酯追踪到 C 的羟甲基","b 0OH 1*CH₂OH;t,180,199 酯基还原，苯环上的羟基保留","B 是水杨酸甲酯，酯基还原为羟甲基。C 中有酚羟基和醇羟基两种羟基。","检查 D 到 E 的碳数变化","b,127 0OH 1!CH＝CBr₂;w,275,139 243 106;t,266,165 !新增一个碳","C 中的羟甲基氧化为醛基得到 D。D 到 E 时，侧链变为二溴取代的烯基，随后才形成苯并呋喃环。"],
  ["C2026-广东-20","Ⅰ 的炔键和Ⅲ 的羟基位置","c,180,84 C₆H₅ C ~C CH₃;c,180,168 C₆H₅ CH::OH CH₂ CH₃","把仲醇逆推到酮","c C₆H₅ !C:=!O CH₂ CH₃;t,180,201 Ⅱ 的羰基碳直接连苯环","从Ⅲ去掉两个氢并恢复羰基，得到苯丙酮。由Ⅰ到Ⅱ的原子总数增加两个氢和一个氧，对应一分子水。","用五组氢峰检查Ⅱ","a,140 0COCH₂CH₃ 1*H 5*H 2%H 4%H 3!H;h,92,122 176 122 ?","单取代苯环贡献邻、间、对三组氢，侧链亚甲基和甲基各一组，总共五组。"],
  ["C2026-江苏-15","丙烯酸的三个碳分别怎样成键？","c H₂C =CH C:=O OH","按三个共面键的方向判断杂化","c *H₂C =*CH *C:=O OH;t,180,181 *烯碳与羧基碳均为 sp²","双键两端的碳以及羧基碳都各形成三个 σ 键，三个碳都采用 sp² 杂化。","用碳酸氢钠水溶液区分酸与酯","jar,94,59 water gas;jar,268,59 water oil;t,94,189 丙烯酸;t,268,189 丙烯酸乙酯;t,94,214 *放出 CO₂;t,268,214 分层","酸与碳酸氢钠反应，生成水溶性盐并放出二氧化碳。酯不发生这种反应，液体分层。"],
  ["C2026-海南-18","A 和 B 的侧链碳在何处？","b 1CH₃ 2NO₂;t,180,202 B","把邻位硝基换回氢","b 1*CH₃ 2!H;w,288,172 263 159;t,263,194 取代位置","B 的硝基由硝化引入。去掉硝基并补氢得到 A，甲基的位置不动。","先氧化甲基，再看含氮基团","b 1!COOH 2*NH₂;t,180,201 D 中羧基与氨基相邻","甲基氧化成羧基得到 C，硝基再还原为氨基得到 D。芳环上两个取代位置始终相邻。"],
  ["C2026-湖北-17","B 的环外双键与分子离子峰","c R¹ C::R² =CH₂;t,180,203 B 的分子离子峰　m/z 195","把末端亚甲基换成氧","c R¹ !C::R² =!O;T,180,202 !195 − 14 ＋ 16 ＝ 197","R¹、R² 表示原环的两条路径。双键断裂后保留下来的部分少一个 CH₂，多一个 O，与 C 的分子离子峰相符。","从 C 到 D 检查手性","c R¹ *C:*OH:!H R²;w,250,174 209 143;t,180,206 两条环路不等效","酮羰基被还原为仲醇。这个碳连接羟基、氢以及不同的两条环路，成为新的手性碳。"],
  ["C2026-四川-19","B 与乙醇酯化时哪些原子保留？","c,180,94 Br CH₂ C:=O OH;c,180,177 HO CH₂ CH₃","核对 C 中的四个碳","c Br CH₂ C:=O *O *C₂H₅;T,180,199 C₄H₇BrO₂","B 的羧基与乙醇酯化，乙氧基进入酯基。原有碳溴键保留，可供后续取代。","从 E 中氮的位置断开侧链","b,134 0*+NH—CH₂COOC₂H₅ 1CH₃ 5H₃C;h,159,40 159 75;t,228,204 切开新形成的碳氮键","把氮右侧的碳补回溴，得到 C。氮上补回一个氢，得到 2,6-二甲基苯胺。碳酸钾能中和生成的酸。"],
  ["C2025-天津-14","E 中的醇羟基和相邻碳链","c (CH₃)₂CHCH₂ CH:OH CH₂CH₂Ar;t,180,201 Ar 代表对甲苯基","在同一个碳上找到 F 的氯","c (CH₃)₂CHCH₂ *CH:!Cl CH₂CH₂Ar;w,243,68 213 79","E 到 F 是羟基被氯取代。定位含氯碳后，沿两侧数碳，原有骨架没有改变。","从羧酸追到乙酯新增的碳","c,180,60 R¹ CH::!COOH R²;c,180,156 R¹ CH::*COOCH₂CH₃ R²","R¹ 和 R² 代表原先的左右碳链。二氧化碳提供羧基碳，乙醇再提供两个碳。羧基始终连在原先带氯的碳上。"],
  ["C2025-甘肃-18","A 中醛基和两个羟基的位置","b 0CHO 5HO 4HO","跟踪 C 中两种不同的醚键","b 0CHO 5*CH₃O 4!BnO;t,180,202 Bn 表示苄基","靠近醛基的羟基变为甲醚，另一个羟基变成苄醚。记录这两个位置可防止后面画反。","保留芳环位置，只改醛基","b 0!+CH₂OH 5CH₃O 4BnO;w,274,59 235 59;t,174,202 C → D　羰基被还原","硼氢化钠使醛基变为羟甲基，原来的两个醚键保留。羟甲基的碳就是原醛基碳。"],
  ["C2025-福建-13","B 中酰胺氮连接的酯侧链","c Ar C:=O N::CH₃ CH₂ COOCH₃","由 B 的酯基找 C 的羧基","c Ar C:=O N::CH₃ CH₂ !COOH;t,180,203 Ar 为邻溴苯基","水解和酸化使末端甲酯转化为羧基。苯环旁的酰胺基及其氮上的甲基保留。","解释羧酸分子之间的吸引","acidPair;t,180,213 羧基之间可形成氢键","羧基含有可提供氢的 O—H，也有可接受氢键的羰基氧。羧酸分子之间能形成氢键，分子间作用增强。"],
  ["C2026-浙江（1月）-20","B 的羟基和酯基位于链的两端","c HO CH₂ CH₂ CH₂ COOC₂H₅","沿侧链寻找 PCC 氧化的位置","c H !C:=!O CH₂ CH₂ COOC₂H₅;t,180,202 右端酯基保留","伯醇羟基所在碳氧化后形成醛基，右端的乙酯仍在。先对准羰基碳，避免少画一个亚甲基。","用银镜反应检验醛基","c,180,111 R C:=O !H;w,251,127 251 161;c,180,194 R C:=O *O⁻;t,311,155 Ag","含醛基的产物能还原银氨溶液，产生银镜。在碱性条件下，醛基被氧化成羧酸根。图中省略其他离子。"],
  ["C2025-广西-18","恩沙替尼路线起点 A 的芳环","b 0COOH 3NO₂","按对位追踪硝基还原的位置","b 0+CONR₂ 3*NH₂;h,180,80 180 165 ?","A 为对硝基苯甲酸。羧基先转为酰胺，硝基再还原为氨基。图中 R 表示氮连接的碳链。","选碱时检查氮上有没有氢","c,180,75 R N::R R;c,180,151 R !N::R !H;t,279,79 叔胺;t,279,156 仲胺","叔胺能结合生成的酸，又没有可被酰基取代的氮氢键。含氮氢键的胺还可能参与酰化，形成副产物。"],
  ["C2025-江西-15","A 中四元环的羰基和环外的酯基","r4//45/50 0=O 2C₂H₅OOC","找出与乙二醇共同成环的碳","r4//0/43,135 2C₂H₅OOC;r5//180/41,219 1@!O 4@!O;m,178,122 *","酮羰基与乙二醇形成环状缩酮。绿点是两个环共用的碳，原先的酯基没有参加这次成环。","H 到 I 重新出现环酮","r4//45/50 0=!O 2R;t,175,211 R 代表连接四元环的含氮杂环","酸性水解拆去缩酮的五元环，原来的酮羰基重新出现。这个碳在整个过程中都留在四元环里。"],
  ["C2025-贵州-18","发光材料路线中 A 的四个取代基","b 1CH₃ 2Br 4Br 5H₃C","追踪两个甲基的氧化","b 1!COOH 2Br 4Br 5!HOOC;t,180,199 两个苄位都被氧化","侧链甲基变为羧基，原有两个溴的位置保留。B 每个分子含两个羧基。","沿对称轴检查二乙酯的氢谱","b 1*COOC₂H₅ 2Br 4Br 5*C₂H₅OOC 0!H 3%H;h,180,76 180 171 ?","C 的两个乙氧基等效，贡献两组氢。两个环氢分处两个酯基之间和两个溴之间，各给一组峰。"],
  ["C2025-重庆-18","A 中含溴碳连着哪些基团？","c H₃C CH:Br C:=O OC₂H₅","把 D 的芳氧基拆回酚","b 0CHO 1*OH 3+OCH₃;w,286,63 254 83;t,295,51 B","断开 D 中酚氧与原含溴碳的键，氧上补氢。B 保留与酚羟基相邻的醛基和醛基对位的甲氧基。","跟踪乙酯水解时离去的部分","c,180,74 ArO CH::CH₃ C::=O !OC₂H₅;c,180,154 ArO CH::CH₃ C::=O *OH","D 中乙酯经碱性水解、酸化得到 E 和乙醇。Ar 表示带醛基、甲氧基的芳基，芳醚键保留。"],
  ["C2026-贵州-18","B 的三个取代位置","b 0NO₂ 1OH 4Br","把硝基所在位置补回氢","b 0!H 1*OH 4*Br;h,122,156 238 89 ?","羟基和溴处于对位，故 A 为对溴苯酚。两个邻羟基的环氢彼此等效。","找到还原后继续成环的两个基团","b 0*NH₂ 1*OH 4!Br;w,272,57 251 81;t,291,50 邻位","B 的硝基被还原为氨基。氨基与酚羟基相邻，可参与后续成环，碳溴键暂时保留。"],
  ["C2025-广东-20","从羰基两侧观察丙酮的一溴代物","c Br CH₂ C:=O CH₃","先查丙酮的对称性","c,180,112 *H₃C C:=O *CH₃;h,180,141 180 205 ?;z,109,173 3;z,251,173 3","丙酮两端的甲基等效，六个氢处在同一化学环境。替换其中一个氢后，原有的对称性消失。","对照取代后保留的五个氢","c,180,99 Br !CH₂ C:=O *CH₃;z,144,154 2 clay;z,249,154 3;t,180,203 !亚甲基与甲基的峰面积比为 2∶3","一侧为溴甲基，另一侧仍是甲基。按甲基、亚甲基顺序书写，峰面积比为 3∶2。"],
  ["C2025-陕晋青宁-18","A 的硝基与酚羟基怎样排列？","b 0NO₂ 2OH","醚化后复核氮的位置","b,144 0*NH₂ 2OCH₂CH₂CH₂OCH₃;w,244,59 185 59;t,280,63 D","形成醚键后，催化氢化把硝基还原为氨基。含氮基团和醚侧链仍处于间位。","看清 E 中氯连在哪个原子上","c Ar !S:=!O:=!O *Cl;t,180,201 Ar 为带醚侧链的芳基","从 D 到 E，氨基所在位置先形成重氮盐，最终引入磺酰氯基。氯与硫直接相连，并未直接连到芳环碳上。"],
  ["C2026-福建-11","内酯 A 中溴连在哪个环碳上？","r5//90/42 0@O 4=O 3Br","把 A 的取代位置与 B 对齐","r5//90/42 0@O 4=O 3*NH—PG;t,180,205 PG 表示氮上的保护基","原来连接溴的位置换成含氮基团，内酯保留。PG 接在氮上，后续可以选择性脱去。","比较 H 与 I 中四元环上的氮","r4//45/39,82 0@N 0!PG 2_ 1#*;r4//45/39,264 0@N 0*H 2_ 1#*;w,151,122 204 122;t,180,207 局部示意，省略共用碳上的五元环","在同一氮上比较，PG 被氢替换，说明第ⅶ步是脱保护。四元环和另一个环共有的碳仍然保留。"],
  ["C2025-四川-19","对氯苯磺酸上已有的两个取代基","b 0Cl 3+SO₃H","对照 B 中引入硝基的位置","b 0Cl 1!NO₂ 3+SO₃H;w,286,57 257 80;t,274,126 氯的邻位","硝基进入氯的邻位，位于磺酸基的间位。对照原来的两个取代位置，可以排除把硝基画到氯的间位。","由 C 的硝基推断 D 的氨基","b 0Cl 1*NH₂ 3!H;t,285,165 邻氯苯胺","脱去磺酸基后原处补氢。再把硝基还原为氨基，氨基与氯相邻，D 的分子式为 C₆H₆ClN。"],
  ["C2025-湖北-17","A 中氨基和酚羟基的相对位置","b 0NH₂ 3OH","区分 B 中的酰胺和酚酯","b 0*+NHCOCH₃ 3!+OCOCH₃;t,275,68 *经氮连接;t,275,203 !经氧连接","乙酰基通过氮相连形成酰胺，通过氧相连形成酯。观察后续反应时，应分别追踪这两处连接。","从 C 到 D 恢复氨基","b 0*NH₂ 2!COCH₃ 3OH;w,279,104 246 134;t,279,86 酮羰基","C 中连于芳环碳的乙酰基保留，氮上的乙酰基水解脱去，重新出现氨基。"],
  ["C2026-浙江（6月）-20","环戊酮衍生物 C 中的两个酯基","r5 0=O 1COOCH₃/-52 1CH₂COOCH₃/24","两处酯基水解后再酸化","r5 0=O 1!COOH/-52 1*CH₂COOH/24;w,300,68 257 78","两处酯基均水解。红色羧基与环酮羰基之间只隔一个饱和碳，构成 β-酮酸片段，更易受热脱羧。","脱羧后核对 M 的碳数","r5 0=O 1*CH₂COOH;t,180,202 环上 5 个碳，侧链 2 个碳","直接连环的羧基脱去，另一条侧链上的亚甲基和羧基都保留。M 仍含环酮羰基。"],
  ["C2024-重庆-18","F 中两个相邻的羟基与氘代甲醇","b 5HO 4HO 1CH₂CH₂NHCHO;t,180,206 G　CD₃OD","按两个甲氧基追踪氘的去向","b 5*D₃CO 4*D₃CO 1CH₂CH₂NHCHO;z,148,190 3;z,237,190 3","G 中与碳相连的三个氘一起进入一个甲氧基。两个邻位甲氧基共含六个氘，羟基上的氘并未留在这两个甲基中。","把引入氘的步骤放在最后","T,60,98 1;w,102,92 145 92;w,214,92 257 92;T,180,98 a;T,299,98 a²;t,61,143 1 mol F;t,285,143 a² mol 中间体;t,180,194 !此时只需 2a² mol G","先做两次成环，再引入两个氘代甲基。前两步的产率均为 a 时，进入最后一步的物质为 a² mol，理论上只需原来 a² 倍的 G。"],
  ["C2024-黑吉辽-19","特戈拉赞路线 F 的两类酯基","b,161 5C₂H₅OOC 3+OCOCH₃;imid,217,122","沿两条酯键水解，再酸化","b,161 5!HOOC 3*OH;imid,217,122;t,269,182 G","乙酯的羰基碳直接连芳环，水解、酸化得到羧基。酚酯的氧直接连芳环，水解、酸化后得到酚羟基。咪唑环不变。","在咪唑环上检查脱苄基","r5/13/-90/32,87 0@N 0!Bn 2@N 1_;r5/13/-90/32,272 0@N 0*H 2@N 1_;w,131,126 218 126;t,180,205 J 与 K 的含氮环局部","J 到 K 时，同一个咪唑氮上的苄基被氢替换，原有环系和甲基仍保留。"],
  ["C2025-山东-19","布比卡因的酰胺氮与环上氮","c Ar NH C:=O CH:R¹:R²;t,180,206 R¹、R² 表示环上的两条路径","先看酰胺氮与羰基的连接","c Ar !NH C:=!O R;w,116,97 156 79 !;t,180,191 孤电子对可与羰基共轭","酰胺氮直接连羰基碳，氮上的孤电子对参与共轭，接受质子的能力较弱。","比较环上叔胺接受质子的能力","r6//-90/34 0@*N 0+CH₂CH₂CH₂CH₃ 1CONHAr;t,180,199 *环氮的孤电子对更容易接受质子","环氮与羰基之间隔着饱和碳，孤电子对没有直接与羰基共轭。因此这个环氮比酰胺氮碱性强。"],
  ["C2025-北京-17","苯胺的氨基在前几步怎样变化？","b 0NH₂;t,180,205 A 与乙酸反应","给氮接上暂时保留的乙酰基","b 0*+NHCOCH₃ 3!H;w,270,63 239 61;t,286,52 B","氨基转变为酰胺结构，降低氮的反应性。由后面的对位二胺回看，待硝化位置是红色氢所在处。","保留硝基，水解酰胺","b 0*NH₂ 3!NO₂;t,286,142 对位取代","D 的氮仍在原来的芳环位置，酰胺水解使氨基重新出现。对位的硝基随后可以另外还原。"],
  ["C2025-浙江（1月）-20","发光材料路线起点 A 的溴与羧基","b 0COOH 3Br","将 B 的酯基与肼的氮对齐","c,180,80 BrC₆H₄ C::=O !OC₂H₅;c,180,179 *H₂N NH₂","酯基中的羰基碳保留，乙氧基将被含氮基团取代。对位溴原子暂不参与反应。","检查所得酰肼中的两个氮","c BrC₆H₄ C:=O *NH *NH₂;t,180,195 C　保留对位的碳溴键","按已知反应，离去的乙氧基与氢结合生成乙醇。C 中保留氮氮单键，两个氮的成键环境不同。"],
  ["C2025-浙江（6月）-20","A 的羰基和环上氮的位置","r6 0=O 3@NH","检查 B 中哪一个氮氢键改变","r6 0=O 3@N 3*+COOC₂H₅;t,285,173 保护基","A 到 B 时，氮上的氢被乙氧羰基替换。这样可以暂时降低氮的反应性，环上的酮羰基仍保留。","追踪环上酮羰基变成的羟基","r6 0!HO/-142 0*C≡CH/-40 3@N 3+COOC₂H₅","B 到 C 时，羰基碳连接炔基，羰基氧变为羟基。此时氮上的保护基仍在，后续才水解除去。"],
  ["C2025-海南-18","丙酸与酰氯中的三碳片段","c CH₃ CH₂ C:=O OH;t,180,200 从羧基碳开始数碳","比较酰基在芳环上的连接点","b 0*+COCH₂CH₃ 3+OCH₂CH₃;t,273,136 E","E 中丙酰基的羰基碳直接连芳环，三个碳都保留。乙氧基在其对位。","从 F 的碳溴键找取代位置","c,180,81 Ar CO CH::!Br CH₃;c,180,165 Ar CO CH::*NHR CH₃","溴在羰基旁边的碳上。用含氮基团替换溴，原羰基保留。Ar 表示含乙氧基的芳基，R 表示胺的碳链。"],
  ["C2026-山东-18","氰基乙酸与未知原料 A 的酯化","c N ~C CH₂ C:=O OH;t,180,203 B 的分子式为 C₅H₇NO₂","从 B 的五个碳中扣去酸的三个碳","z,123,98 3;z,248,98 2 clay;t,123,144 *氰基乙酸;t,248,144 !A;t,180,191 C₅H₇NO₂ ＋ H₂O − C₃H₃NO₂ ＝ C₂H₆O","先把酯化时生成的水加回来，再扣去酸的组成，得到 A 的分子式 C₂H₆O。结合成酯条件，A 为乙醇。","用结构式检查碳数","c N ~C CH₂ C:=O !O !CH₂ !CH₃;t,180,202 氰基中的碳也计入总数","乙醇提供乙氧基，氰基和酯基中各有一个碳。B 中共有五个碳，结构与分子式相符。"],
  ["C2024-福建-13","七元环酮 A 的同分异构体线索","r7/5 0=O;t,180,202 Y 有两组氢峰，面积比为 9∶1","给九个等效氢安排同一环境","c *H₃C C:*CH₃:*CH₃ R;t,180,207 叔丁基贡献 9 个氢","A 的分子式为 C₇H₁₀O。Y 能发生银镜反应，可把一个氢分给醛基，让另九个氢来自三个等效甲基。","给剩余两个碳安排三键","c (CH₃)₃C *C ~*C !C:=!O !H;t,180,204 剩余两个碳都不能再连氢","叔丁基与醛基共占五个碳，所有氢也已用完。中间的两个碳以三键相连，各再连接左右片段，满足碳四价。"],
  ["C2026-北京-17","A 的氯与醛基相对位置","b 5Cl 1CHO","从后续结构反推硝基位置","b 5Cl 1CHO 2!NO₂;t,180,198 硝基与氯对位，与醛基邻位","从成环所需的两个相邻位置回看，硝基必须紧邻原醛基。再对照后面结构中氯的位置，选定图示一侧。","用键的极性判断加成方向","c Ar !C:=*O CF₃;w,139,193 172 139 !;t,122,210 !富电子端;t,196,114 δ⁺;t,196,73 *δ⁻","羰基氧吸引共用电子对，使羰基碳显正电性。按题给加成关系，新的碳碳键形成在这个羰基碳上。Ar 表示含氯与硝基的芳基。"],
  ["C2024-贵州-18","Ⅱ 中含氧基团与氨基保护","b 0+COOCH₃ 1OCH₃ 4HO₃S 3+NHCOCH₃","对照Ⅲ，找到氨基恢复的位置","b 0+COOCH₃ 1*OCH₃ 4HO₃S 3!NH₂;t,266,153 *醚键保留","Ⅱ 除酯基和磺酸基外，还含醚键和酰胺基。Ⅱ 到Ⅲ 时酰胺转回游离氨基。","比较Ⅵ 与Ⅶ 中硫的成键","c,180,78 Ar S CH₂CH₃;c,180,155 Ar *S:=!O:=!O CH₂CH₃","硫原子新连两个氧，被氧化成砜。再看末步，Ⅷ 的羧基与Ⅸ 的氨基形成酰胺键，原来的芳氨基保留。"],
  ["C2026-山东-13","M 中羟基、羰基与稠环的位置","b,142 0OH;r5//-72/30.62,198 2=O","在 M 的酚氧上追踪新键","b,142 0*+O—CH₂R;r5//-72/30.62,198 2=O;h,156,40 156 71;t,180,201 R 代表含氮的环状片段","M 中酚羟基的氢被有机基团替换，原来的酚氧变为醚氧，五元环上的羰基不变。","P 中的羟基连在哪个碳上？","b,142 0+O—CH₂R;r5//-72/30.62,198 2!OH;w,286,136 226 156;t,282,116 醇羟基","N 的酮羰基还原为醇羟基，P 中没有游离酚羟基。不要因 P 含有羟基就认为能像 M 一样与碳酸钠反应。"],
  ["C2025-上海-20","福辛普利路线中 A 的环上氮","r5//180/43 0@NH 2OH 4HOOC","对照 B 追踪氮上新增的基团","r5//180/43,218,109 0@N 0!C₆H₅CH₂OCO 2OH 4HOOC;t,190,210 保留羟基和羧基","A 到 B 在环氮上引入苄氧羰基，降低氮的反应性。这样可以减小下一步氧化对氮的影响。","用 E 到 F 反查保护目的","r5/2/180/43,180,109 0@*NH 2C₆H₅ 4HOOC;t,190,210 F 中重新出现氮氢键","后续芳基已经接入，E 到 F 去掉氮上的保护基，恢复仲胺。成对核对引入和去除两步，可识别保护策略。"],
  ["C2026-福建-13","等浓度铑、铱溶液的树脂吸附量","rhodium 0","谁更易取得六个氯配体？","met,88,117 Rh axial Cl;met,272,117 Ir axial *Cl;w,153,117 207 117;t,180,205 K₃ ＝ K₂ / K₁ ＞ 1","把铑配位反应倒写，再加上铱配位反应。交换反应的平衡常数大于 1，说明铱离子与氯离子的配位能力更强。","将酸度与分配比一起比较","rhodium 2","铱与氯离子配位较强，供树脂吸附的游离离子较少。树脂吸附时放出氢离子，提高酸度会抑制两种离子的吸附。"],
  ["C2026-江西-18","乙腈与原配体竞争时的浓度曲线","nitrile 0","固定同一个平衡乙腈浓度","nitrile 1","沿竖虚线从上往下读，同一乙腈浓度下，剩余配合物浓度由大到小为 X₁、X₃、X₂、X₄。","用保持不变的取代基作对照","t,83,59 R₁ 相同;t,275,59 R₂ 相同;T,83,102 *X₁;T,275,102 %X₃;w,83,119 83 154;w,275,119 275 154;T,83,182 %X₃;T,275,182 &X₄;t,180,212 向下表示保留量减少","比较 X₁ 和 X₃ 时固定 R₁，比较 X₃ 和 X₄ 时固定 R₂。只改变一个取代基，才能判断其对竞争配位的影响。"],
  ["C2025-福建-14","酸化后胸苷特征氢的信号变化","signals 0","从配体数确定平衡常数的幂次","met,87,118 Pt plane NH₃ NH₃ H₂O H₂O;met,269,118 Pt plane NH₃ NH₃ *T⁻ *T⁻;w,151,120 205 120;t,180,200 K ＝ K₁² K₂","要替换两个水配体，需两个胸苷负离子。反应 i 正向取两次，再与反应 ii 相加，因此 K₁ 要平方。","沿同一化学位移追踪三组信号","traces","未酸化时只有信号Ⅰ，归属于两配体均为 T⁻ 的配合物。酸化后配位的 T⁻ 逐步脱离。只观察一个峰不能判断整个体系已达平衡。"],
  ["C2025-江西-18","磺基水杨酸配体与铜的浓度比","absorb 0","分别延长上升段和近水平段","absorb 1","先延长低浓度比一侧的近直线部分，再延长配体明显过量时的平台。两线交点的横坐标接近 1，取简单整数比。","用一个铜离子对应一个配体复核","z,93,105 1 ochre 20;z,264,105 1 jade 20;q,117,105 240 105 *;t,93,152 Cu²⁺;t,264,152 *L;t,180,203 物质的量比为 1∶1，不代表配位数","交点对应配体和铜的组成比。由于存在配位平衡，当两者按该比例混合时仍有游离配体和铜离子，实测曲线在转折处弯曲。"],
  ["C2025-海南-19","水换成 ND₃ 后怎样追踪三个氘？","c D N::D D;t,180,203 用 D 标记外来氘原子","拆分供给金属与碳链的两个片段","c,180,101 Ru *N:*D *D;c,180,163 C =CH P;t,279,128 !D;w,256,131 202 149 !;t,166,204 仅示相关局部","对照水形成羟基配体的变化，ND₃ 失去一个氘后，剩余 ND₂ 与钌相连。另一个氘要在配体碳链上寻找。","按原图字母找 e 对应的碳","c C *CH:!D P;t,180,171 e 位;t,130,151 d 位;t,180,207 !该处的一个氘与 ND₂ 中的两个氘合计为 3","原图中 d 与 e 之间的双键变成单键，e 增加一个氘。原有 Ru—H 的氢不来自这次引入的 ND₃，不能一并换成 D。"],
  ["C2022-重庆-18","多孔晶体的一个小立方体","cell,101,183 102 ochre jade;t,180,213 顶点为簇，棱心为配体","分别按顶点与棱心均摊","cell,42,161 72 ochre;cell,207,161 72 . jade;t,93,197 8 × ⅛ ＝ 1;t,256,197 12 × ¼ ＝ 3","每个顶点的锌氧簇由八个小立方体共用，每个棱心的配体由四个共用。因此每个小立方体有一个簇和三个配体。","沿三条边各排列两个小立方体","octants;T,259,89 2 × 2 × 2;t,261,128 8 个簇;t,261,163 24 个配体;t,180,209 完整晶胞边长为 2a nm","完整晶胞包含八份。计算密度时，晶胞质量为八个锌氧簇与二十四个配体的总质量，体积为边长 2a 换算成厘米后的三次方。"],
  ["C2023-湖南-17","三甲基镓的配位与构型","c R O R;t,180,200 醚氧与 Ga(CH₃)₃ 相互作用","先数游离分子中镓的成键方向","met Ga tri CH₃ CH₃ H₃C;t,180,201 近似平面三角形，键角约 120°","游离三甲基镓中，镓与三个甲基相连，中心原子没有孤电子对，三个成键方向接近共面。","接收醚氧提供的一对电子","met,180,116 Ga tetra *OR₂ H₃C CH₃ CH₃;t,180,209 四个成键方向，构型趋向四面体","醚氧提供孤电子对后，镓周围的成键方向增加到四个。原来的碳镓碳键角随之减小。"],
  ["C2024-江西-17","变色传感器的两种配位状态","jar,88,52 red;jar,271,52 #388e9c;w,140,102 217 102;t,88,184 Z　红色;t,271,184 W　蓝绿色","先数 Z 中与镍直接相连的原子","met,180,114 Ni plane *N !O !O *N;q,129,72 116 87 *;q,116,87 116 141 *;q,116,141 129 156 *;q,231,72 246 87 !;q,246,87 246 141 !;q,246,141 231 156 !;t,180,205 两个氮、两个氧与镍共面","题目给出四个配位原子和镍共面，所以可排除四面体。X 贡献两个氮，乙酰丙酮失去质子后贡献两个氧。","低温时再结合两个溶剂配体","met,180,119 Ni axial %L !O !O %L *N *N;t,180,207 W 比 Z 多两个 L，颜色随之改变","低温下 Z 结合两个 L 形成 W，升温则脱去两个 L。两种颜色之间的变化可反映温度变化。"],
  ["C2023-海南-19","钒配合物Ⅰ 的第一配位层","met V axial P OR′ Cl P C .;t,180,209 只标与钒直接成键的部分","按种类合并重复出现的磷","met,114,120 V axial *P !O Cl *P %C .;t,267,86 磷有 2 个;t,267,126 碳、氧、氯;t,267,156 各有 1 个;t,180,208 共 4 种配位原子","判断配位原子只看与钒直接相连的一端。两个磷属于同一种元素，不能把隔着磷的氧也算进去。","比较氮氮键保留的键级","c,180,82 N ~N;T,142,161 V;unknownBond;T,200,161 N;q,210,156 239 156;T,259,161 NH₂;t,180,208 Ⅱ 的含氮片段，波线不指定键级","游离氮分子有氮氮三键。结合两个钒中心的价态与含氮配体所得电子，Ⅱ 的氮氮键级较低，键长最大。"],
  ["C2024-湖北-18","实验Ⅰ、Ⅱ、Ⅲ 的溶液与气泡","jar,63,57 pink;jar,180,57 red gas;jar,297,57 #28735d gas;t,63,187 Ⅰ;t,180,187 Ⅱ;t,297,187 Ⅲ","比较Ⅱ中两种离子的投料量","t,49,90 Co²⁺;t,49,138 HCO₃⁻;bars,85,77 6 64;t,128,64 6 mmol;t,296,166 64 mmol;t,180,206 HCO₃⁻ 与 Co²⁺ 的投料比为 32∶3","按体积和浓度分别算出钴离子 6 mmol、碳酸氢根 64 mmol。后者超过形成二价钴碳酸根配合物所需的四倍。","把Ⅳ的两次放气分开看","jar,81,51 #28735d;jar,180,51 #6c9dc8 gas;jar,285,51 pink gas;w,111,93 145 93;w,210,93 250 93;t,81,184 墨绿色;t,180,184 CO₂;t,285,184 O₂;t,180,211 先酸化，后静置","酸化时碳酸根与氢离子反应释放二氧化碳。随后水合三价钴离子氧化水，放出氧气，溶液变回粉红色。"],
  ["C2024-海南-19","锂电解质中两种不同的缔合方式","T,73,95 Li⁺;h,95,90 139 90;c,216,90 N S CF₃;t,302,94 G;T,73,158 Li⁺;h,95,153 139 153;c,216,153 O S N;t,302,158 H;t,180,205 局部示意，比较锂离子附近的原子","比较锂离子到负电荷中心的距离","T,56,93 Li⁺;h,82,88 150 88;T,172,93 !N⁻;q,189,88 217 88;t,230,93 S;t,310,93 G;T,56,160 Li⁺;h,82,155 133 155;t,146,160 O;q,157,155 188 155;t,200,160 S;q,211,155 242 155;T,258,160 !N⁻;t,310,160 H;t,180,208 只画与缔合有关的片段","G 中锂离子直接靠近带负电的氮，H 中先靠近氧。两种相反电荷的中心越近，静电吸引越强。","从缔合程度推到电导率","z,85,85 1 ochre 16;z,123,85 1 jade 16;t,240,90 G 中缔合较强;z,52,151 1 ochre 16;z,156,151 1 jade 16;w,36,151 18 151;w,172,151 190 151;t,263,156 H 中较易分开;t,180,207 同浓度下比较自由移动的离子数","电导率取决于能自由移动的带电微粒。G 的离子缔合较强，能自由迁移的离子较少，电导率较低。"],
  ["C2022-湖南-18","比较两种硒氧微粒的键角","T,93,84 SeO₃;T,267,84 SeO₃²⁻;z,93,126 3 jade 12;z,267,126 3 jade 12;t,180,177 两者都含三个氧;t,180,205 中心原子是否还有孤电子对？","先画中性 SeO₃ 的三个成键方向","vse,121,122 Se plane O;t,268,107 无孤电子对;t,268,145 平面三角形;t,180,201 只示成键方向，键角为 120°","中性三氧化硒的中心硒有三个键域，没有孤电子对。三个成键方向在同一平面内均匀分布。","再给亚硒酸根补上一对孤电子","vse,125,115 Se pyr : O O O;t,267,94 !孤电子对;t,267,143 三角锥形;t,180,209 孤电子对占据较大空间，键角减小","亚硒酸根在三个键域之外还有一对孤电子。它对成键电子对排斥较强，使氧硒氧键角小于 120°。"],
  ["C2025-广东-12","氯化亚铜溶于浓盐酸","jar,77,54 water #e7e4d8;jar,280,54 water;t,77,180 CuCl 固体;t,280,180 完全溶解;w,114,104 244 104;t,180,88 浓盐酸","单独考察多结合一个氯离子的平衡","met,82,125 Cu linear Cl Cl;met,273,125 Cu tri !Cl Cl Cl;w,180,109 221 109;t,177,84 !Cl⁻;t,82,185 [CuCl₂]⁻;t,273,185 [CuCl₃]²⁻","把两个配离子相减，右侧多了一个氯离子。稀释使游离氯离子浓度下降，结合第三个氯离子的趋势减弱。","再把总铜浓度的变化算进去","jar,63,61 water;w,109,110 153 110;t,62,192 加水稀释;t,200,83 总铜浓度;t,237,148 [CuCl₃]²⁻ 占比;w,264,56 264 98 !;w,313,123 313 165 !;t,211,207 *两项相乘得到它的浓度","三氯合铜离子的浓度等于总铜浓度乘以它在含铜微粒中的占比。两项都下降，所以乘积一定下降。"],
  ["C2026-福建-10","M 点附近的两条含铜曲线","axes,59,167 313 51;trace,61,68 * Q146_159_300_162;trace,61,160 ! Q194_126_300_73;t,49,53 c;t,182,203 总氯浓度增大，局部趋势","交点处先用等浓关系消元","axes,59,167 313 51;trace,61,68 * Q146_159_300_162;trace,61,160 ! Q194_126_300_73;t,90,58 *Cu²⁺;t,275,65 !CuCl₂;m,152,131;t,157,111 M;t,180,206 K₂ c²(Cl⁻) ＝ 1","M 处二氯合物与游离铜离子等浓。由累积配合常数得游离氯离子浓度的对数为 0.35。横轴给的是总氯浓度。","把两个累积常数相除","qty,85,104 c(CuCl₃⁻) c(CuCl₂) 91;T,152,110 ＝;qty,190,104 K₃ K₂ 40;T,266,110 × c(Cl⁻);h,105,148 105 166;h,190,148 190 166;T,180,198 !取对数后用 −2.3 ＋ 0.7 ＋ 0.35","三级与二级的累积常数相除，同一项游离铜离子浓度约去，氯离子浓度还剩一次方，据此判断浓度比。"],
  ["C2024-北京-15","从锡的价电子到氯化物构型","box,98,114 5s 0;box,238,114 5p 000;t,180,197 第五周期第 ⅣA 族的锡","先填最外层的四个电子","box,98,111 5s 2;box,238,111 5p 110;t,180,198 先占不同的 5p 轨道，自旋方向相同","基态锡原子的最外层有四个电子。两个填入 5s 轨道，另两个分别占据两个 5p 轨道。","比较两种氯化物的键域与孤对","vse,91,114 Sn fold : Cl Cl;met,270,115 Sn tetra Cl Cl Cl Cl;t,91,198 SnCl₂　V 形;t,270,198 SnCl₄　四面体","二氯化锡有两个键域和一对孤电子，电子对构型是平面三角形，去掉孤电子对后分子呈 V 形。四氯化锡有四个成键方向。"],
  ["C2025-河北-14","含铜微粒的三条分布曲线","dist -10.6 -6 0 -9.4 -7.2;t,180,205 随 lg c(L³⁻) 增大，配体数逐次增加","读相邻交点，再看首尾交点","dist -10.6 -6 1 -9.4 -7.2;h,181,158 181 116;t,180,108 !a 对应处;t,180,211 首尾等浓时取两个横坐标的平均值","两步反应相乘，首尾微粒等浓时有 K₁K₂c²(L³⁻)＝1。把相邻交点对应的两个对数取平均，得到 −8.3。","回到 HL²⁻ 的电离平衡","T,180,80 HL²⁻;w,163,86 98 125 !;w,197,86 265 125 *;T,84,149 !H⁺;T,277,149 *L³⁻;t,180,181 pH ＝ 11.6 ＋ lg c(L³⁻) − lg c(HL²⁻);t,180,209 !代入 −8.3 和 −1，得 4.3","从原图实线读得 a 处一氢配体的浓度对数为 −1。代入电离常数表达式，注意减去负数这一项。"],
  ["C2025-河南-9","配合物的第一段热失重","axes,70,168 317 48;trace,72,71 * L91_71_Q111_71_130_86_T182_101_H261_Q270_101_273_144;t,41,74 100;t,40,105 96.5;h,70,101 184 101 ?;t,180,205 升温时的剩余质量百分数，局部","量出起点到平台的差","axes,70,168 317 48;trace,72,71 * L91_71_Q111_71_130_86_T182_101_H261;h,71,71 238 71;w,234,71 234 99 !;t,270,90 !3.5%;t,180,139 失去的是晶体中的甲醇;t,180,204 试代 x ＝ 1","先识别稳定平台。第一段质量减少 3.5%，假设每个化学式单位失去一个甲醇分子，就用 32 除以 870＋32 检查。","配体个数与配位数分开数","met,129,117 Fe axial *N *N *O !N !N !O;t,275,89 *O、N、N;t,275,124 !O、N、N;t,263,162 两个三齿配体;t,180,207 只画与铁直接成键的原子","每个配体用两个氮和一个氧结合铁，两个配体合计提供六个配位原子。硝酸根和甲醇都在配位层之外。"],
  ["C2025-河南-14","银离子与乙二胺的配合平衡","met,110,120 Ag linear Y Y;t,264,114 Y 代表乙二胺;t,264,141 每个 Y 单独计数;t,180,202 示意两个配体的计量关系","先由等浓配离子计算用去的 Y","z,62,80 1 ochre 12;z,139,80 1 jade 9;z,62,139 1 ochre 12;z,139,139 2 jade 9;t,251,85 [AgY]⁺;t,251,145 [AgY₂]⁺;t,180,201 等物质的量时，每份银平均结合 1.5 份 Y","当游离 Y 浓度为 10⁻³ mol/L，两配离子等浓。总银约为 10⁻³ mol/L，扣除配位耗去的 Y 后，未配位部分约为 0.010 mol/L。","在质子化分布图找一成的位置","dist 4 12 1 6.85 9.93;h,52,156 210 156;m,212,156 !;t,177,135 !Y 占一成;t,180,211 横轴为 pH，中间一条是 HY⁺","游离 Y 约占未配位部分的一成。沿 Y 曲线找到该处，HY⁺ 的分数最高，H₂Y²⁺ 的分数低于 Y。"],
  ["C2025-浙江（6月）-13","联氨和硫酸根连接的锌配合物","c,180,127 Zn NH₂ NH₂ Zn;t,180,204 局部连接，省略其余配体","辨认联氨中两个氮的成键情况","c Zn *N:!H:H *N:H:H Zn;t,180,209 每个氮都还连着两个氢","补回原图省略的氢。氮用孤电子对结合锌，氮氢键仍存在，可以继续寻找氢键受体。","检查附近硫酸根中的氧","c,115,111 N !H;h,158,111 213 111 *;c,254,111 *O S;t,180,74 *氢键;t,180,164 N—H 提供氢，O 提供孤电子对;t,180,202 仅画形成氢键的局部","硫酸根中的氧有孤电子对。即使配位氮不再有可用的孤电子对，晶体里仍可能存在 N—H…O 氢键。"],
  ["C2025-湖北-14","铜与乙腈的逐级配位","dist -3 .4 0 -2.63 -1.39 -.27;t,180,207 横轴为 lg c(L)，L 代表乙腈","用相邻交点消去两种含铜微粒","dist -3 .4 1 -2.63 -1.39 -.27;t,180,211 在每个交点处 K × c(L) ＝ 1","每一步只多结合一个 L。相邻含铜微粒等浓时，逐级配合常数等于游离乙腈浓度的倒数。","把交点横坐标逐个变号","axes,61,174 319 50;trace,86,65 * L177_113_L268_157;m,86,65;m,177,113;m,268,157;t,38,62 lg K;t,109,58 2.63;t,202,103 1.39;t,289,146 0.27;t,86,198 第一步;t,177,198 第二步;t,268,198 第三步","从左到右读出三个交点对应的浓度对数，取相反数后逐步降低。这表明继续结合一个配体越来越困难。"],
  ["C2023-湖北-14","铁配合物在 pH 约为 4 时的分布","axes,60,167 319 49;trace,66,67 * H93_C164_67_164_165_246_165;trace,66,165 ! H93_C164_165_164_67_246_67;t,88,57 *[FeL]⁺;t,264,58 ![FeL₂]⁻;t,180,203 两条相邻曲线的局部趋势","两种配合物各占一半左右","axes,60,167 319 49;trace,66,67 * H93_C164_67_164_165_246_165;trace,66,165 ! H93_C164_165_164_67_246_67;h,165,117 165 167;h,60,117 165 117;m,165,117;t,33,121 0.5;t,165,187 4;t,283,187 pH;t,180,212 此处 K ＝ 1 / c(L²⁻)","两种配合物等浓时，第二步配合常数只取决于游离 L²⁻ 的浓度。总配体浓度还包含已配位部分，不能直接代入。","从未配位的酸算游离配体","T,63,86 H₂L;w,91,81 147 81;T,179,86 HL⁻;w,210,81 263 81;T,295,86 L²⁻;t,121,66 *Kₐ₁;t,236,66 *Kₐ₂;qty,197,151 Kₐ₁Kₐ₂c(H₂L) c²(H⁺) 122;t,92,156 c(L²⁻) ＝;t,180,210 由两级电离常数相乘得到","平均每个铁结合约 1.5 个配体，未配位的酸约为 4.7×10⁻³ mol/L。代入两级电离常数，游离二价配体浓度约为 6.5×10⁻¹⁵ mol/L。"],
  ["C2023-湖南-14","钌催化循环中的含氮片段","c,180,109 L Ru NH₃;t,180,166 起始配离子总电荷为 ＋1;t,180,201 钌的化合价为 ＋2","先确定配体 L 的电荷","c,180,108 !L Ru *NH₃;t,122,76 !−1;t,170,76 ＋2;t,239,76 *0;h,112,135 252 135;t,180,174 配体与中心离子电荷相加为 ＋1","起始配离子中的氨为中性，钌为正二价。总电荷为正一，所以 L 带一个单位负电荷。","辨认 M 中氮旁的小点","c,180,113 L !Ru *NH₂;m,228,94 *;t,114,76 −1;t,170,76 !待求;t,243,76 *0;t,180,169 带单电子的氨基按中性自由基处理;t,180,202 M 的总电荷仍是 ＋1","M 中的氨基自由基不带电。由 L 的电荷和配离子总电荷反推，钌仍为正二价。"],
  ["C2025-江西-13","电解质的四种短周期元素","T,180,70 NaXY₃ZW₃;t,48,125 Y;t,139,125 W;t,224,125 X;t,306,125 Z;w,66,120 120 120;w,159,120 204 120;w,244,120 289 120;t,180,171 原子半径从左到右增大;t,180,201 四种元素的价电子数之和为 23","先从同主族的 W 和 Z 入手","pt,187,121 2 3 *O *S !C %F;t,180,188 W、Z 为氧和硫，X、Y 为碳和氟;t,180,211 6 ＋ 6 ＋ 4 ＋ 7 ＝ 23","用同族、不同周期及半径顺序限制候选元素，再用价电子总数核对。把 X₃W₂ 写回 C₃O₂。","依次检查三个碳的成键方向","c,180,119 O =C =C =C =O;h,73,95 287 95 ?;t,180,166 每个碳各有两个成键方向;t,180,201 五个原子处在同一直线上","每个碳两侧各有一个双键，两个双键占两个方向，碳上没有孤电子对。三个碳分别满足直线形排布。"],
  ["C2024-河北-11","X 与 Z 两条直线交于 Q","axes,64,172 315 49;trace,64,158 * L284_66;trace,64,120 ! L284_89;t,300,70 *X;t,300,95 !Z;t,201,93 Q;t,180,207 横轴为 −lg c(CN⁻)，局部示意","加入 Y 盐后看交点的哪一侧？","axes,64,172 315 49;trace,64,158 * L284_66;trace,64,120 ! L284_89;m,201,101;t,188,86 Q;w,201,146 271 146 %;h,201,101 201 172 ?;t,180,205 游离配体减少，横坐标增大","Y 与配体结合，使游离配体浓度降低。横坐标取浓度的负对数，读图位置向右移动。","在同一横坐标比较纵坐标","axes,64,172 315 49;trace,64,158 * L284_66;trace,64,120 ! L284_89;h,276,58 276 171 ?;m,276,69 *;m,276,90 !;t,302,70 *X;t,302,96 !Z;t,180,205 纵轴为游离态与配合态浓度比的对数","Q 点右侧，X 的直线在 Z 上方。取对数不改变大小顺序，所以 X 的游离态与配合态浓度比更大。"],
  ["C2026-海南-10","乙二胺与三价钴的配合","c H₂N CH₂ CH₂ NH₂;t,180,203 乙二胺简写为 en，原题省略氢原子","用两端的氮数配位原子","met,154,121 Co axial *N *N %S !N !N &N;t,279,87 *一组 en;t,279,117 !一组 en;t,279,147 另有 S、N;t,180,208 两个双齿配体，另有两个单齿配体","两个乙二胺共提供四个氮。再加上含硫配体的硫和亚硝酸根的氮，直接连钴的原子共有六个。","分别数三个硫的电子域","c,180,126 Co *S !S %S:=O:=O O⁻;pair,131,104 *;pair,131,146 *;pair,180,104 !;pair,180,146 !;t,180,205 从钴一侧起，键域数依次为 2、2、4","前两个硫各有两个键域和两对孤电子，最右边的硫有四个键域。双键只算一个键域，三个硫周围的价层电子对构型均为四面体。"],
  ["C2025-北京-12","氯化铁溶液的连续变色","jar,60,60 #edc349;jar,180,60 red;jar,300,60 water;w,89,107 151 107;w,209,107 271 107;t,60,187 ① 深黄;t,180,187 ② 红;t,300,187 ③ 无色","把氟离子加入前后分开看","jar,78,55 red;w,116,102 244 102;t,180,84 加 NaF;met,284,112 Fe axial F F F F F F;t,81,185 [Fe(SCN)]²⁺;t,180,209 !红色褪去，游离 Fe³⁺ 浓度改变","加入氟离子后，铁主要以无色配离子的形式存在。游离铁离子浓度降低，红色配离子的浓度也随之降低。","检验起始液要另取样品","jar,79,52 #edc349;jar,281,52 water;t,79,182 ① 未加 NaF;t,281,182 ③ 已加 NaF;t,180,76 KI、淀粉;w,173,85 111 121;w,187,85 249 121;t,180,211 ③ 的观察结果不能代替 ①","实验④检验的是加过氟离子的溶液。要判断起始黄色溶液能否氧化碘离子，需让同样的检验试剂直接接触它。"],
  ["C2025-安徽-7","氨分子可以提供什么？","c H N::H H;pair,180,108 !;t,180,208 比较氨与两种阳离子的结合","把氨看成电子对的给体","ammine,98,121 NH3;jar,271,59 #224d9b;t,101,196 [Cu(NH₃)₄]²⁺;t,271,196 深蓝色","一个氨分子的氮能提供一对孤电子。铜离子与氨形成的配离子使溶液呈深蓝色。","借助酸化后的颜色判断","jar,73,61 cu;t,74,193 蓝色;c,235,125 H N:!H:H H;t,261,92 !＋;t,237,206 NH₃ ＋ H⁺ → NH₄⁺","加酸时氨被质子结合成铵根，游离氨减少，铜氨配离子解离，溶液恢复水合铜离子的蓝色。用这个变化判断竞争结果。"],
  ["C2025-河南-8","硫酸铜遇氨水和乙醇","jar,66,56 cu #67b3da;jar,181,56 #234998;jar,295,56 #2856b5 #193584;t,66,185 蓝色沉淀;t,181,185 深蓝溶液;t,295,185 深蓝沉淀;w,94,105 151 105;w,211,105 265 105;t,122,81 氨水;t,238,81 乙醇","多加氨水与加乙醇的作用不同","ammine,102,114 NH3;jar,270,59 #7798d8 #1e3f9d;w,168,106 228 106;t,201,90 乙醇;t,180,194 同一配盐在两种溶剂中的溶解度不同","过量氨水能形成可溶的铜氨配离子。再加入乙醇，配盐溶解度降低，于是析出深蓝色固体。","浓盐酸同时引入两种离子","T,180,62 浓盐酸;w,168,74 97 111;w,192,74 262 111;t,86,134 H⁺ 结合 NH₃;t,273,134 Cl⁻ 参与配位;jar,180,83 #a9be47;t,180,206 ⑥ 呈黄绿色，稀硫酸不能提供 Cl⁻","两种酸都能提供氢离子，但浓盐酸还能提供大量氯离子形成含铜的氯配离子。不能只凭酸性预测最终颜色。"],
  ["C2025-浙江（1月）-13","氯化亚铁氨合晶体的局部","met,180,113 Fe linear H₃N NH₃;t,180,174 Fe(NH₃)₂Cl₂;t,180,205 只画与氨相连的方向","找氮原子上的孤电子对","c,91,119 H N:H:H;pair,130,119 * v;w,145,119 228 119;T,259,125 Fe²⁺;t,180,209 氨分子可向亚铁离子提供一对电子","在氨分子中，氮与三个氢成键后还有一对孤电子。这对电子能用于形成氮与亚铁离子之间的配位键。","热稳定性还要考虑脱氨","met,100,122 Fe linear H₃N .;t,205,122 !NH₃;w,138,122 173 122 !;w,233,122 296 75 !;t,262,145 可能离开;t,180,204 需要比较受热后的实际变化","晶体里存在氨配体，受热时可能先发生脱氨。仅凭有配位键这一点，不能断定它比无水氯化亚铁更耐热。"],
  ["C2026-四川-7","四个镓中心围成的分子胶囊","cage,120,126;t,270,96 顶点代表 Ga³⁺;t,270,132 棱代表配体;t,180,202 用线段简化连接各顶点的配体","在一个顶点追踪三条棱","met,113,119 Ga axial *O *O !O !O %O %O;t,259,89 *一条棱给两个氧;t,259,122 !第二条同样给两个;t,259,155 %第三条再给两个;t,180,207 直接连到一个镓的氧共有六个","每个镓中心附近汇合三条棱，每个配体在这一端都提供两个氧。只数与同一个镓相连的原子。","区分空腔识别和中心离子的作用","cage,116,124 guest;T,265,88 Ga³⁺;w,265,99 265 135 !;T,265,158 !Si⁴⁺;t,180,206 红色小球示意大小适合的客体","改变配体骨架长度会改变空腔大小。若替换中心离子，半径和电荷也会改变，从而影响骨架中的电子云分布。"],
  ["C2026-广西-7","硫酸铜与氨反应后加入乙醇","jar,75,56 cu;jar,284,56 #25469a #112883;w,110,107 246 107;t,180,88 氨、乙醇;t,75,186 硫酸铜溶液;t,283,186 蓝色晶体","先比较两种配体与铜的结合","ammine,90,118 water;w,161,118 198 118;ammine,268,118 NH3;t,180,201 左右只画配体取代的主要部分","氨能替换原先与铜结合的水。这里要比较含铜配离子的稳定性，水和氨本身受热是否容易分解与此无直接关系。","再看析出晶体时的溶剂","jar,85,57 #204998;jar,275,57 #658bcd #14327f;w,124,108 236 108;t,180,90 加乙醇;t,85,184 原水溶液;t,275,184 分出固体;t,180,211 极性变化使这种配盐的溶解度降低","配合物形成后再加乙醇，溶剂组成发生变化，配盐的溶解度下降。出现晶体不能说明配合物分解。"],
  ["C2026-江苏-9","白色氯化亚铜加氨后的颜色","jar,64,53 water #e4e0d2;jar,180,53 water;jar,296,53 #184196;w,93,103 149 103;w,210,103 265 103;t,64,182 白色沉淀;t,180,182 无色溶液;t,296,182 深蓝溶液","先跟踪沉淀溶解后的铜价态","met,180,118 Cu linear H₃N NH₃;T,180,72 [Cu(NH₃)₂]⁺;t,180,174 NH₃ 为中性配体;t,180,205 铜仍为 ＋1 价","氯化亚铜中的铜为正一价。与氨形成题给的无色配离子时配体不带电，因此铜的价态保持不变。","用氧气解释后续的快速变色","jar,63,59 water;w,100,109 202 109 !;t,151,88 !空气中 O₂;ammine,269,111 NH3;t,64,187 Cu(Ⅰ);t,269,187 Cu(Ⅱ);t,180,211 铜被氧化，形成深蓝色配离子","一价铜氨配离子具有较强的还原性，能被空气中的氧气氧化。铜的价态升高后形成深蓝色的二价铜氨配离子。"],
  ["C2026-浙江（1月）-14","有机磷催化循环中的Ⅰ","organop,190,130;t,180,201 追踪 N₂O 加入前的磷原子","先数磷原子周围的单键","organop,141,131;t,235,105 !一对孤电子;w,226,112 170 130 !;t,180,201 三个单键消耗磷的三个价电子","Ⅰ 中磷与三个碳各形成一个单键。磷有五个价电子，剩下的一对可用于形成配位键。","看Ⅱ 中增加的一条 P—N 键","organop,138,131 on;w,158,180 164 145 *;t,234,186 *新形成的键;t,180,210 成键后磷有四个键，形式电荷为 ＋1","与Ⅰ对照，P—N 键的成键电子对来自原来三配位的磷。把电子对的给体和受体互换，就与前后的结构变化不符。"],
  ["C2026-湖北-10","从 M₂O 到两种氨配离子","met,180,91 M linear H₃N NH₃;t,180,136 [M(NH₃)₂]⁺;w,180,146 180 173;t,228,165 空气;t,180,199 [M(NH₃)₄]²⁺","由碱式盐与氨配离子推断金属","jar,69,51 water #6da998;jar,181,51 water #ab4528;jar,292,51 #254295;w,100,103 150 103;w,212,103 260 103;t,69,182 碱式碳酸铜;t,181,182 Cu₂O;t,292,182 深蓝配离子;t,180,211 仅列转化链中的三处特征","铜能够形成题给的碱式碳酸盐，也有一价和二价氨配离子。沿转化链核对金属价态，确定 M 是铜。","比较过量氢氧化钠和过量氨水","jar,80,54 water #75bce6;ammine,266,111 NH3;t,80,184 Cu(OH)₂ 沉淀;t,266,184 可溶配离子;t,180,210 过量氨水会使蓝色沉淀再溶解","氢氧化钠提供氢氧根生成氢氧化铜。氨水过量时，氨还可以与铜离子配位，不能保留题目所需的沉淀。"],
  ["C2026-甘肃-7","前药转化为奥沙利铂","met,91,119 Pt axial OH O O OH N N;met,269,119 Pt plane N O O N;w,166,119 196 119;t,91,207 前药;t,269,207 奥沙利铂","先按配体合并相连的原子","met,119,117 Pt plane *N !O !O *N;t,265,106 *二胺为中性;t,265,144 !草酸根为 −2;t,180,200 奥沙利铂为中性分子","右侧两个氧来自同一个草酸根，左侧两个氮来自同一个中性二胺。按总电荷为零计算，奥沙利铂中铂为正二价。","给前药补上两个羟基配体","met,117,118 Pt axial %OH !O !O %OH *N *N;t,272,85 %两个 OH⁻;t,272,121 %再贡献 −2;t,272,157 Pt 为 ＋4 价;t,180,207 两个分子中的铂价态不同","前药多了两个各带一个负电荷的羟基配体。配体电荷的总和变为负四，中心铂应为正四价。"],
  ["C2026-贵州-8","过量氨水使硫酸铜溶液变色","jar,85,56 cu;jar,275,56 #254296;w,119,106 241 106;t,180,91 过量氨水;t,85,185 蓝色;t,275,185 深蓝色","把颜色变化对应到配体取代","ammine,90,115 water;ammine,270,115 NH3;w,161,115 199 115;t,90,195 水作配体;t,270,195 氨作配体","通过过量氨水得到深蓝溶液，是氨取代配位水的证据。在题设条件下可用它判断两种配离子的相对稳定性。","同样检查褪色现象有无干扰","jar,286,58 #ba74ba;T,83,92 丙烯;T,83,154 !乙醇蒸气;w,127,87 247 103;w,127,149 247 118 !;t,280,185 酸性高锰酸钾;t,180,212 两种物质都可能使紫色褪去","检验消去反应产物时，随气体带出的乙醇也能使酸性高锰酸钾褪色。未排除这个干扰，就不能由褪色证明生成丙烯。"],
  ["C2026-贵州-9","荧光探针中的两个含氮位点","b,151,122 0CN 1NH₂ 2@N;t,180,204 仅示探针中与结合汞有关的局部","对照两个氨基结合前后的氢数","c,99,103 R *N:H:H;c,261,103 *N:H:H R;w,124,166 124 185 !;w,236,166 236 185 !;t,180,208 两个氨基各失去一个 H⁺","先比较游离探针和结合汞后的结构。只有原来氨基上的氢数从两个变成一个，氰基的氮仍保留三键。","按配合物整体电中性求价态","met,180,121 Hg plane CN NC *NH HN;t,61,125 !−1;t,299,125 !−1;t,180,205 仅列配位部分，两个配体共带 −2","一个探针失去一个氢离子后带一个单位负电荷。两个这样的配体与汞组成中性配合物，所以汞的化合价是正二。"],
  ["C2026-贵州-7","离子液体阴离子中的短周期元素","T,180,78 [QY₃(ZX₂)₂W]⁻;z,180,124 4 jade 11;t,180,175 Q 的电子占据四个空间运动状态;t,180,205 X 与 Z 在同一主族","把五种元素放回周期表","T,71,90 C;T,144,90 N;T,217,90 O;T,290,90 F;T,217,164 S;h,217,102 217 143;t,71,64 Q;t,144,64 W;t,217,64 X;t,290,64 Y;t,217,191 Z;t,116,162 同主族","碳的 1s、2s 及两个 2p 轨道上有电子。结合原子序数递增、X 与 Z 同族、Y 的价电子数最多，逐个确定元素。","按氢化物的常压沸点比较","T,76,114 NH₃;T,181,114 HF;T,284,114 H₂O;w,107,109 150 109;w,213,109 247 109;t,76,152 W;t,181,152 Y;t,284,152 X;t,180,201 沸点从左到右升高","三种氢化物之间都要考虑氢键。水能形成较充分的空间氢键网络，常压沸点高于氟化氢，氨最低。"],
  ["C2022-浙江（1月）-26","甲酰胺与二甲基甲酰胺的沸点","c,135,97 H C:=O NH₂;c,135,166 H C:=O N(CH₃)₂;t,276,102 220 ℃;t,276,171 153 ℃","在不同分子间寻找 N—H…O","c,95,115 H C:=O N::H H;c,266,115 O =C::H NH₂;h,177,115 200 115 !;t,180,206 相邻甲酰胺分子之间可以形成氢键","甲酰胺中的氮上有氢，另一个分子的羰基氧有孤电子对。两者能形成分子间氢键，使分子不易分开。","用甲基替换两个氢","c,180,115 H C:=O !N::!CH₃ !CH₃;t,180,202 两个氮氢键都被替换","二甲基甲酰胺仍有羰基氧，却失去了氮氢键。在纯液体中不能再形成原有的这类氢键，故分子较重而沸点较低。"],
  ["C2022-海南-19","传感材料中氧原子的电子排布","box,76,111 1s 0;box,151,111 2s 0;box,263,111 2p 000;t,180,204 将氧原子的八个电子填入轨道","先单占三个 2p 轨道，再成对","box,76,112 1s 2;box,151,112 2s 2;box,263,112 2p 211 red;t,180,189 最后两个 2p 轨道各有一个单电子","氧的基态电子排布是 1s²2s²2p⁴。三个 2p 轨道先各占一个电子，第四个再与其中一个电子成对，因此有两个未成对电子。","再比较锌与氧、氮成键时的极性","c,109,85 Zn O;c,109,151 Zn N;w,179,85 278 85 !;w,179,151 240 151 %;t,180,205 箭头表示电子偏向程度的相对大小","氧和氮同周期，氧的电负性较大。锌与氧之间的电负性差大于锌与氮之间的差，因此锌氧键中的离子键成分较高。"],
  ["C2025-湖北-7","石蜡油和水的流动性","jar,84,60 #f0d788;jar,276,60 water;t,84,184 石蜡油;t,276,184 水;t,180,212 石蜡油的流动性较差","观察长链烃的接触范围","chain,47,81 14 20 15 *;chain,47,136 14 20 15 *;h,67,103 67 143;h,147,103 147 143;h,227,103 227 143;h,307,103 307 143;t,180,199 接触范围较大，链间存在色散作用","石蜡油含有长链烃。随分子增大，电子云更容易变形，相邻链之间的许多部位都可产生色散作用。","把流动理解为分子相对移动","chain,68,86 13 17 13 *;chain,33,133 13 17 13 %;w,148,66 265 66;w,190,165 73 165 %;t,180,206 相对移动还受链长和形状影响","分子相对移动时要克服分子间作用，链形也影响流动。不能用分子间作用力小解释石蜡油黏度大。"],
  ["C2025-甘肃-9","杯状主体如何包合四甲基铵？","cup,180,105 inside;t,180,209 轮廓示意，省略杯状主体上的基团","先数季铵离子中的氮碳键","met,114,116 N⁺ tetra CH₃ H₃C CH₃ CH₃;t,264,101 四个 σ 键;t,264,139 sp³ 杂化;t,180,208 客体内部共价键的形成情况","四甲基铵离子中，氮和四个甲基直接相连。氮已有四个成键方向，按四面体构型分析。","再看主体和客体之间的作用","cup,180,112;z,180,100 1 ochre 19;h,148,100 105 100;h,212,100 255 100;t,180,209 虚线只表示主客体间的吸引","杯状主体用空腔容纳客体，二者靠非共价作用结合。客体内部有共价键，不能据此断定主客体之间也形成了共价键。"],
  ["C2025-陕晋青宁-5","索烃的两个互锁大环","locks,180,121;t,180,204 每种颜色代表一个闭合大环","把环间作用与机械互锁分开","locks,180,128;h,157,114 203 114;h,157,143 203 143;t,180,57 近距离仍有分子间作用;t,180,208 虚线表示两环间可能的吸引","两个大环保持各自的共价骨架。空间互锁并没有消除环与环之间的分子间作用力。","怎样分开两个互锁的大环？","locks,188,124 cut;w,29,124 60 124 !;t,180,208 需打开一个大环，图中示意断口","让两个环相互远离不能解除互锁。必须先断开至少一个大环的共价骨架，才能让另一个环从断口脱出。"],
  ["C2026-云南-12","分子大环捕获 C₆₀","hoop,94,122 11;fullerene,265,122;T,189,128 ＋;t,180,209 大环和客体只画轮廓","观察包合物中的两层结构","hoop,180,122 11;fullerene,180,122;t,180,212 两个分子的内部骨架均保留","捕获后，客体分子仍可辨认。大环内和 C₆₀ 内有共价键，两个分子之间则依靠分子间作用结合。","释放后仍能识别独立分子","hoop,95,122 11;fullerene,287,122;w,178,122 230 122;T,206,94 释放;t,180,211 晶体类型取决于分子之间的结合方式","能够释放出独立的 C₆₀ 分子，说明不能把分子内部的共价骨架直接推广为贯穿整个晶体的共价网络。"],
  ["C2026-四川-8","三氟化硼与水反应前后","met,97,117 B tri F F F;water,253,112;t,98,189 BF₃;t,272,189 H₂O","硼酸分子间可以形成氢键吗？","c,83,116 B O H;h,142,116 235 116;c,263,116 O::H B;t,181,84 !氢键;t,180,205 只画相邻硼酸分子中的两个羟基","硼酸的羟基中有氧氢键，氧还含孤电子对。因此分子间除范德华力外，还能形成氢键。","分别数硼周围的成键方向","met,91,116 B tri F F F;met,270,116 B tetra F F F F;t,91,200 平面三角形;t,270,200 正四面体","BF₃ 中硼连接三个氟，BF₄⁻ 中硼连接四个氟。前者与后者的空间构型不同。"],
  ["C2026-湖北-8","比较双键两侧原子的排布","olefin,90,122;olefin,270,122 Cl Cl H H;t,90,202 乙烯;t,270,202 顺式二氯乙烯","沿两条碳氯键标出极性方向","olefin,180,125 !Cl !Cl H H;w,120,125 101 91 !;w,240,125 259 91 !;t,180,204 氯比碳更能吸引共用电子对","双键限制旋转，两个氯在同一侧。把两个碳氯键的极性方向都画向氯，观察哪些分量能相互抵消。","把两个方向合成","w,180,155 133 79 !;w,180,155 227 79 !;h,133,79 227 79 ?;w,180,155 180 56 *;t,90,86 向左;t,271,86 向右;t,180,192 水平分量抵消，竖直分量同向;t,180,216 *合成方向示意","两个碳氯键的水平分量相反，垂直于双键的分量却同向。因此顺式二氯乙烯有极性。"],
  ["C2024-广东-13","冠醚的空腔和离子半径","crown,113,122;z,256,89 1 ochre 11;z,256,148 1 ochre 21;t,306,94 Li⁺;t,306,153 K⁺;t,180,207 环大小及离子半径仅作示意","观察围向空腔的氧原子","crown,180,121 24;h,180,79 180 95 *;h,180,147 180 162 *;h,138,121 154 121 *;h,206,121 222 121 *;t,180,208 多个氧可以同时靠近合适的阳离子","氧上的孤电子对使冠醚有结合阳离子的能力。考察题给冠醚时，先比较空腔大小与离子半径是否匹配。","同一冠醚对应两种离子","crown,91,118 22;crown,267,118 37;t,91,201 *Li⁺ 大小合适;t,267,201 !K⁺ 半径较大","半径不同会影响离子与一圈氧的距离。题给冠醚能识别较小的锂离子，这一结论只针对该冠醚。"],
  ["C2023-海南-12","车叶草苷酸的糖环局部","r6//-90/34,180,108 0@O 1CH₂OH 2OH 3OH 4HO 5RO;t,180,204 R 代表其余部分","沿相邻碳寻找能提供电子对的原子","r6//-90/34,180,108 0@O 1CH₂OH 2!OH 3!OH 4HO 5RO;t,180,206 红色两处为相邻的醇羟基","分子含有多个羟基。先找到相邻的两个带羟基的碳，再看氧上有没有可供出的电子对。","判断配位的可能性","c,180,100 C::!OH C::!OH;h,155,162 170 180;h,205,162 190 180;T,180,199 *M;t,180,66 局部示意，未指定质子化状态","羟基氧有孤电子对。适当条件下，邻近的含氧基团可同时结合同一个金属离子。这里只判断可能性，不限定配合物组成。"],
  ["C2024-福建-4","氯化亚铜体系的往返变色","jar,83,61 water;jar,277,61 #2a64ac;w,125,94 235 94;w,235,133 125 133;t,180,77 空气;t,180,157 铜粉;t,83,194 无色;t,277,194 蓝色","沿反应④找氧化产物","met,93,117 Cu linear H₃N NH₃;w,182,117 209 117;ammine,286,117 NH3;t,181,91 O₂;t,94,192 *正一价铜;t,284,192 !正二价铜","通入空气后，一价铜被氧化成二价铜。反应式右边的铜仍与氨结合，溶液呈蓝色。","同时生成氢氧根，还能说明什么？","jar,95,54 #2a64ac;t,243,88 [Cu(NH₃)₄]²⁺;t,243,136 OH⁻;h,129,98 178 98 *;h,129,124 210 124 *;t,180,200 两种离子共存，未见持久沉淀","反应④在生成氢氧根的同时仍得到可溶配离子。由此比较题设条件下氨与氢氧根结合铜离子的能力。"],
  ["C2026-山东-9","胺质子化后与 18-冠-6 结合","crown6,106,116;c,263,123 R NH₂;t,180,211 R 代表原题的含碳基团","先补上氮接受的一个质子","c,180,116 R N:H:H !H;T,199,82 !＋;t,180,201 N 与三个氢和一个碳相连","氨基接受一个质子后形成带正电的铵基。氮周围原有的孤电子对用于形成新的氮氢键。","观察铵基与环上氧之间的作用","crown6,119,122 on;t,259,87 !N—H…O;t,259,124 氢键;t,259,161 冠醚不带电;t,180,211 省略 R，整体仍带一个正电荷","氮氢键中的氢可与冠醚氧形成氢键。中性冠醚和阳离子形成的整体内部没有相应的阴离子，不能把这种作用算成离子键。"],
  ["C2026-广东-8","邻羟基苯甲醛中的两个含氧基团","hydrox,180,129;t,180,211 观察羟基和醛基的相对位置","先分清氢键连接的是谁","hydrox,124,127 yes;t,269,91 !O—H…O;t,270,126 分子内氢键;t,180,207 羟基氢和羰基氧属于同一个分子","两个基团在苯环上相邻，便于同一分子内的羟基氢靠近羰基氧。这类氢键不会直接把两个分子连在一起。","再看沸腾时需要分开的对象","hydrox,97,129 yes;hydrox,266,129 yes;w,167,189 138 189;w,193,189 222 189;t,180,210 沸腾主要克服分子间作用力","分子内氢键会减少分子间形成氢键的机会。与水比较沸点，还要考虑分子大小和色散作用，不能单凭分子内氢键下结论。"],
  ["C2026-四川-6","功能材料中最外层电子数是内层三倍","z,106,119 1 ochre 16;z,252,119 3 jade 16;t,106,170 内层;t,252,170 最外层;t,180,208 一个球表示一份电子数","由氧往前找两个未成对电子","box,82,113 1s 2;box,158,113 2s 2;box,267,113 2p 110;t,180,181 这是碳的基态电子排布;t,180,207 W 是碳，X 是氮，Y 是氧","由丰度知 Q 是氢，内外层电子数关系给出 Y 为氧。氧之前有两个未成对电子且满足排序的是碳，二者之间为氮。","将 XQ₃ 和 Q₂Y 还原后比键角","vse,91,112 N pyr : H H H;vse,268,112 O water : : H H;t,91,199 NH₃;t,268,199 H₂O;t,180,221 水多一对孤电子，键角较小","氨和水的中心都占四个电子域。氧周围有两对孤电子，对成键电子对的排斥更明显，所以水的键角更小。"],
  ["C2026-河南-8","三个能级中的电子数相同","box,73,112 1s 0;box,144,112 2s 0;box,257,112 2p 000;t,180,202 从基态 Q 原子的 1s 能级开始填","由 1s 的两个电子确定 Q 和 W","box,73,112 1s 2;box,144,112 2s 2;box,257,112 2p 110;t,180,182 Q 为碳，最外层有四个电子;t,180,209 W 的核电荷数是 8","基态原子占据三个能级，且每个能级电子数相同，所以共六个电子。碳有四个价电子，是 W 核电荷数的一半，故 W 为氧。","比较 X 的价电子和 Y 的 p 电子","pt,187,121 2 3 *C %O !F &Al;t,180,181 F 有七个价电子，Al 有七个 p 电子;t,180,208 同周期的氟比氧电负性大","X、Y 分属不同周期。铝的 2p 和 3p 电子共七个，与氟的价电子数相同。X 在氧的右侧，电负性较大。"],
  ["C2024-湖北-8","铂溶解时氯离子的作用","z,105,127 4 slate 13;z,120,97 4 slate 13;t,103,171 金属铂;t,271,98 Cl⁻;t,245,126 Cl⁻;t,287,154 Cl⁻;t,180,209 只分析配位对溶解平衡的影响","分开考虑氧化和配位","z,67,114 2 slate 13;w,112,114 186 114;t,148,96 失电子;T,238,119 Pt⁴⁺;t,180,193 先有金属铂转化为离子的过程","铂被氧化时产生含铂离子。继续追踪离子的去向，才能解释氯离子为什么能促进铂溶解。","氯离子结合氧化产物","met,112,117 Pt axial Cl Cl Cl Cl Cl Cl;t,266,98 [PtCl₆]²⁻;w,266,116 266 156 !;t,266,179 游离铂离子减少;t,180,209 产物被结合，有利于铂继续溶解","稳定配离子的形成降低了游离铂离子浓度，使氧化反应更易进行。不能由此推出氯离子增强了硝酸本身的氧化性。"],
  ["C2024-安徽-8","镍催化剂中磷连接的基团","c,180,119 Ph P:Ph:Ph Ni;t,180,202 Ph 表示苯基，只画一侧配体","先看一个苯环碳原子","a,144,122 0!P 0#!;q,181,122 203 122 !;t,262,107 三个 σ 键;t,262,141 *sp² 杂化;t,180,200 与磷相连的碳还与相邻两个碳成键","苯环碳有三个成键方向，另有一个未杂化的 p 轨道参与形成离域 π 键。","再数磷形成的 σ 键","met,131,116 P tetra !Ni Ph Ph Ph;t,270,105 三个苯基;t,270,136 一个镍原子;t,180,206 共四个成键方向，按 sp³ 杂化判断","磷与三个苯基相连，又向镍提供孤电子对形成第四个 σ 键。故磷与苯环碳的杂化方式不同。"],
  ["C2024-广西-7","铼配离子与三种气体","met,133,117 Re axial WY WY WY Z X X;t,282,100 WY 与 X₂;t,282,132 密度相同;t,180,206 Z₂ 是黄绿色气体","用气体颜色和相对分子质量辨认","c,86,106 C ~O;c,266,106 N ~N;t,86,149 28;t,266,149 28;t,182,149 ＝;t,180,199 Z₂ 是 Cl₂，WY 是 CO，X₂ 是 N₂","同温同压下等密度气体的摩尔质量相等。结合短周期元素顺序和气体颜色，可将四种元素依次对应到碳、氮、氧、氯。","按配离子总电荷推测 Z 的形式","met,128,117 Re axial CO CO CO !Cl N N;t,270,90 Re 为 ＋2 价;t,270,123 总电荷 ＋1;t,270,157 !相差 −1;t,180,206 其余配体均为中性","三个羰基配体与含氮配体均不带电。铼为正二价，配离子带一个正电荷，故与铼结合的氯以氯离子形式存在。"],
  ["C2024-甘肃-11","提银流程中的铜氨配离子","ammine,121,118 NH3;w,200,118 284 118;t,245,98 盐酸;t,180,203 只跟踪反应①中的铜和氨","先看一个配体如何变化","c,87,112 H N::H H;pair,87,97 !;w,170,112 213 112 !;t,191,96 !H⁺;c,280,112 H N:!H:H H;t,314,68 !＋;t,180,201 每个 NH₃ 消耗一个 H⁺","氨从配离子中解离后结合质子，形成铵根。先写清一个氨分子对应一个氢离子。","数出每个铜离子对应的氢离子","z,101,92 4 jade 10;z,101,143 4 clay 10;t,243,97 四个 NH₃;t,243,148 四个 H⁺;t,180,201 铜的价态仍为 ＋2","一个四氨合铜离子需四个氢离子，生成一个铜离子和四个铵根。反应前后电荷总数都是正六。"],
  ["C2024-重庆-11","向硝酸铜溶液中逐滴加入氨水","jar,69,54 cu;jar,181,54 cu #77b8df;jar,293,54 #223f93;w,100,102 150 102;w,212,102 262 102;t,69,184 蓝色;t,181,184 蓝色沉淀;t,293,184 深蓝色","生成沉淀时还有哪些离子？","jar,91,55 water #66acd4;z,227,96 1 azure 10;z,227,145 2 jade 10;t,278,101 Cu²⁺;t,290,150 NH₄⁺;t,180,202 每沉淀一份铜离子，生成两份铵根","一水合氨提供氢氧根。铜离子以氢氧化铜沉淀的形式析出时，溶液中积累了铵根。","沉淀部分溶解时再找游离铜","jar,90,53 #274994 #72b9d6;ammine,264,111 NH3;t,90,183 沉淀尚在;t,264,183 已有配离子;t,180,210 !游离铜离子只占很少一部分","此时铜一部分留在沉淀中，另一部分已形成配离子。比较浓度时只计游离铜离子，其浓度低于铵根。"],
  ["C2024-黑吉辽-11","绿色焰色和氨水反应","flame,179,155;t,180,200 Q 属于 ds 区，焰色呈绿色","根据焰色和沉淀变化锁定铜","jar,74,53 cu;jar,182,53 cu #76bce1;jar,291,53 #264e9d;w,105,107 151 107;w,213,107 260 107;t,74,184 CuSO₄;t,182,184 Cu(OH)₂;t,291,184 配合物;t,180,211 从左向右增加氨水的量","结合元素顺序和未成对电子数，把反应对应到硫酸铜遇过量氨水。蓝色沉淀会在氨水过量时溶解。","在内界中寻找配位原子","ammine,114,117 NH3;bracket,114,117 77 66;t,209,61 %2＋;T,273,122 SO₄²⁻;t,180,207 X 是氨中的氮，Y 是硫酸根中的氧","观察与铜离子直接相连的原子。每个氨分子用氮参与配位，硫酸根在外界，其中的氧未参与这里的配位。"],
  ["C2025-北京-9","同主族氢化物的沸点类推","water,76,83;T,253,91 HF;t,78,163 H₂S;t,253,163 HCl;h,78,133 78 147;h,253,109 253 147;t,180,202 比较上、下两种氢化物的沸点","先解释水为何比硫化氢难汽化","network,157,101 O;t,180,181 !O—H…O 氢键;t,180,209 水分子之间的局部连接","水分子能以氢键相互结合，汽化时分开这些分子需要较多能量。硫化氢分子间没有这种典型氢键。","核对氟化氢有无相同机制","network,180,93 F;c,112,156 H Cl;c,249,156 H Cl;t,180,207 上行虚线表示氟化氢分子间的氢键","氟化氢分子间能形成氢键，氯化氢分子间没有相应的典型氢键。两组比较都可以用分子间氢键解释。"],
  ["C2026-河南-10","苯环的结构与水溶性","a,107,115;water,252,106;t,107,189 苯;t,264,189 水","看六个碳氢键的对称性","a,180,121 0H 1H 2H 3H 4H 5H;t,180,212 六个方向对称分布，分子整体非极性","苯分子呈平面正六边形，六个碳氢键对称分布，键偶极互相抵消。不能只由有无大 π 键判断水溶性。","比较苯与水的整体极性","a,85,120;water,246,126;w,296,104 263 115;w,213,164 223 127;t,85,202 非极性;t,264,202 极性","水分子为折线形，两个氧氢键的极性方向不能相互抵消。苯和水极性相差较大，这有助于解释苯难溶于水。"],
  ["C2025-福建-3","电解质阴离子中的 X 和 R","c,180,121 Q₃X R:=Z:=Z Y R:=Z:XQ₃;h,272,121 314 121 ?;t,180,206 仅画题中一段，比较两类中心原子","由成键数和顺序确定元素","c,180,121 F₃C !S:=O:=O N !S:=O:CF₃;h,272,121 314 121 ?;t,180,206 X 为碳，Z 为氧，R 为硫","末端 X 与三个 Q 及一个 R 相连，R 周围有多个含氧基团。结合原子序数顺序，把两种待比较的氧化物还原为 CO₂ 和 SO₂。","比较中心原子上的孤电子对","vse,87,115 C line =O;vse,267,115 S fold : =O =O;t,88,181 二氧化碳;t,267,181 二氧化硫;t,180,211 直线形的键角大于折线形的键角","二氧化碳中碳没有孤电子对，两条键的方向相反。二氧化硫中的硫有一对孤电子，分子弯折，键角较小。"],
  ["C2022-浙江（6月）-26","乙醇和水都含有氧氢键","c,180,87 H₃C CH₂ O H;water,158,139;t,180,211 比较常温下的挥发性","对照水分子间的氢键网络","network,158,98 O;h,147,150 139 175;T,137,191 O;t,180,216 同一个水分子可向多个方向形成氢键","水分子有两个可参与氢键的氢，还有两对孤电子，能在多个方向上彼此结合。","再看乙醇中乙基的影响","c,98,104 !C₂H₅ O H;h,168,104 220 104;c,277,104 O::H !C₂H₅;t,180,186 乙基本身不能提供羟基氢;t,180,210 氢键网络受限，乙醇更易挥发","乙醇虽有羟基，但乙基占据一部分空间，氢键网络不如水充分。在相同条件下乙醇更易挥发。"],
  ["C2022-福建-4","钾盐中两对相邻的元素","t,59,97 X;t,139,97 Y;t,219,97 Z;t,299,97 W;q,43,112 155 112;q,201,112 315 112;h,99,79 99 111 ?;h,259,79 259 111 ?;t,180,151 Z 在地壳中的含量最高;t,180,188 X 的电子总数是最外层电子数的两倍","由氧向两侧定位元素","t,61,93 Be;t,139,93 B;T,219,93 *O;T,299,93 !F;w,236,88 276 88;T,219,154 H₂O;T,299,154 HF;t,180,202 只需先确定相邻的 Z 和 W","地壳中含量最高的是氧。紧邻其右侧的元素是氟，相应最简单氢化物为水和氟化氢。","比较每个分子提供氢的数目","water,88,110;hf,261,110;t,85,175 两个氢;t,261,175 一个氢;t,180,208 两者都能形成分子间氢键","水分子可以形成较充分的氢键网络，氟化氢更多形成链状缔合体。常压下水的沸点较高。"],
  ["C2026-河北-11","电子对数与未成对电子数都等于周期数","box,81,107 1s 0;box,154,107 2s 0;box,266,107 2p 000;t,180,193 先检验第二周期原子的排布","找到两对电子和两个单电子","box,81,107 1s 2;box,154,107 2s 2;box,266,107 2p 110 red;t,180,176 X 是碳，紧邻的 Y 是氮;t,180,203 M 与氮同主族且序数较大，是磷","碳满足两对电子、两个未成对电子的条件。沿原子序数增大的方向找氮，再由同主族关系找到磷。","比较碳与磷的最简单氢化物","sticks,91,108 tetra C H;sticks,268,108 tetra P : H H H;t,91,187 CH₄;t,268,187 PH₃;t,180,212 甲烷的氢碳氢键角较大","甲烷呈正四面体，键角约为 109°28′。磷化氢中磷有一对孤电子，分子呈三角锥形，氢磷氢键角较小。"],
  ["C2026-黑吉辽蒙-10","颜料中的五个元素怎样定位？","pt,187,121 2 3;t,180,195 X 是地壳中含量最高的金属元素","按题设原子序数依次定位","pt,187,121 2 3 *O %Na !Al &Si *S;t,180,192 M、W、X、Y、Z;t,180,213 依次为 O、Na、Al、Si、S","用地壳丰度确定 X 是铝，Y 是相邻的硅。M 的最外层电子数是内层的三倍，故为氧，与它同主族的 Z 为硫。","判断沸点顺序要留意氢键","network,158,104 O;t,180,167 水分子之间有氢键;t,180,194 沸点　SiH₄ ＜ H₂S ＜ H₂O","水的分子间氢键使沸点明显升高。硫化氢的沸点也高于硅烷，应把 Y、Z、M 的对应关系核清后再比较。"],
  ["C2025-云南-9","钙霞石中的元素序数之和","t,88,86 半径最小;t,262,86 地壳含量最高;w,88,102 88 149;w,262,102 262 149;T,88,175 M;T,262,175 R;t,180,208 Z 的序数是 M、R、T 的序数之和","用不超过 20 排除较大的 T","pt,187,128 1 4 *H !O %Na &Ca;t,180,214 1 ＋ 8 ＋ 11 ＝ 20","M 和 R 分别为氢、氧。结合其余元素在同一周期及原子序数上限，T 只能取钠，Z 对应钙。","从两种离子的电荷写氢化物","ion,180,114 Ca²⁺ ochre 25;ion,83,114 H⁻ azure;ion,277,114 H⁻ azure;h,113,114 145 114 *;h,215,114 247 114 *;t,180,177 CaH₂ 由钙离子和氢负离子构成;t,180,207 只示离子配比","氢在活泼金属氢化物中可形成氢负离子。一个钙离子对应两个氢负离子，电荷抵消，形成离子化合物。"],
  ["C2025-四川-8","由链状结构和同族关系定位元素","c,180,122 X Y W:=Y:=Y Z;t,180,203 X 的核外电子数与电子层数相同","把 X 换成氢，再找两种同族元素","c,180,122 H O S:=O:=O F;t,180,203 F 的价电子数等于 H 与 O 的和","X 为氢。与氢相连且能形成两根键的 Y 为氧，同族的 W 为硫。Z 的价电子数为 1＋6，结合元素顺序定为氟。","同周期向右、同主族向上比较","pt,187,121 2 3 *O !F %S;t,180,185 F 在 O 右侧，O 在 S 上方;t,180,210 电负性　F ＞ O ＞ S","同周期主族元素由左到右电负性通常增大，同主族由下向上通常增大。将氟、氧、硫的顺序还原为 Z、Y、W。"],
  ["C2025-河南-6","基态 X 的 s 电子比 p 电子多一个","box,76,119 1s 2;box,152,119 2s 2;box,263,119 2p 000;t,180,200 先从第二周期的原子开始检查","四个 s 电子对应三个 p 电子","box,76,114 1s 2;box,152,114 2s 2;box,263,114 2p 111 red;t,180,194 X 是氮，有三个未成对电子","氮的 1s 和 2s 各有两个电子，三个 2p 轨道各有一个未成对电子。核对二者的总数之差确为一。","看两个氮原子间的三键","c,180,115 N ~N;pair,141,115 ! v;pair,219,115 ! v;t,180,166 一根 σ 键和两根 π 键;t,180,201 氮分子两端各保留一对孤电子","氮分子中两核之间有三对共用电子。一根键沿核间轴形成，另两根为 π 键，所以一个氮分子含两根 π 键。"],
  ["C2025-甘肃-5","两种元素的价电子数都是 K 层的三倍","z,92,96 2 ochre 11;w,144,96 223 96;t,183,79 三倍;T,277,100 ？;t,92,148 K 层;t,277,148 价电子数;t,180,201 先按 K 层有两个电子检验","用序数和确定同族的 X 和 Z","pt,187,121 1 3 *H !O *Na %Mg !S;t,180,193 1 ＋ 11 ＝ 12，对应 H、Na 和 Mg;t,180,214 Y 是氧，Q 是硫","六个价电子确定氧、硫。同族的 X、Z 依次为氢和钠，二者的原子序数相加得到镁，符合题设顺序。","分别考虑两种硫氧化物","T,84,92 SO₂;w,132,87 218 87;t,267,92 亚硫酸;T,84,152 SO₃;w,132,147 218 147;t,267,152 硫酸;t,175,72 水;t,175,132 水;t,180,207 两种氧化物与水作用均使溶液显酸性","硫的常见氧化物是二氧化硫和三氧化硫。前者溶于水后部分转化为亚硫酸，后者与水反应生成硫酸，均不产生碱性溶液。"],
  ["C2025-贵州-10","矿物制酸反应中的两个同族元素","T,180,68 W₂ZX₄;t,86,113 X;t,274,113 Z;w,109,108 251 108;t,180,93 同主族;t,180,161 X 的最外层电子数为内层的三倍;t,180,196 两者的原子序数均不超过 20","由最外层电子数还原两种酸","pt,187,129 1 4 *H %O !P %S &Ca;t,180,213 W₂ZX₄ 是 H₂SO₄，W₃YX₄ 是 H₃PO₄","先由内外层电子数确定 X 是氧，再由同族关系确定 Z 是硫。对照矿物中磷酸根以及产物磷酸，定位磷和钙。","逐一检查氢与另外四种元素的组合","t,92,81 H₂O;t,268,81 PH₃;vse,92,121 O fold . H H;vse,268,102 P pyr : H H H;t,92,193 H₂S;t,268,193 CaH₂;t,180,216 另两种示例也只含两种元素","水、磷化氢、硫化氢和氢化钙分别说明氢能与氧、磷、硫和钙组成二元化合物。判断存在性时逐项举例即可。"],
  ["C2025-重庆-11","失去一个电子后 4p 能级全满","box,184,107 4p 222;t,180,174 Z⁺ 的最高能级;t,180,204 中性 Z 比这个离子多一个电子","从氪的排布还原中性原子","box,101,113 4p 222;box,255,113 5s 1 red;w,167,113 210 113;t,180,194 在氪的排布外增加一个 5s 电子","4p 填满形成氪型排布，共三十六个电子。中性 Z 有三十七个电子，是第五周期的铷。","再由同周期的价电子数定位 X 和 Y","pt,187,121 4 5 *Ge !Br %Kr &Rb;t,180,187 只列主族和零族，省略中间的过渡元素;t,180,211 锗、溴、铷中铷的原子半径最大","第四周期主族元素中，锗有四个价电子，后面的溴有一个未成对电子。铷多一个电子层且处于下一周期最左侧，原子半径较大。"],
  ["C2025-陕晋青宁-9","无机橡胶的环状三聚体","phos,180,118;t,180,207 六元环内 X 与 Y 交替排列","由 2p 半充满定位 Y","box,80,111 1s 2;box,151,111 2s 2;box,266,111 2p 111;t,180,181 Y 为氮，X 与它的价电子数相同;t,180,208 X、Z 同周期，Z 的最外层有一个单电子","基态 Y 的三个 2p 轨道各有一个电子，所以是氮。环内的 X 与氮价电子数相同，为磷。每个端基 Z 只成一根键，为氯。","将三个元素代入结构核对","phos,180,118 yes;t,180,207 氮和磷在环内，氯在环外","核对每个磷都连两个氯和两个氮。氮、磷、氯都能形成多种氧化物，可分别用各元素的不同氧化态检验。"],
  ["C2026-云南-8","水滑石中的六种主族元素","pt,187,129 1 4;t,180,213 Y 的氧化物有两性，X 与 Z 同主族","先确定铝和与它相邻的镁","pt,187,130 1 4 *H !C %O &Mg !Al &Ca;t,180,213 Z、X 的原子序数相减　20 − 12 ＝ 8","两性氧化物对应铝。X、Z 同主族且 X 最外层有两个电子，结合顺序得到镁和钙。用两者序数相减可得 W 是氧。","原子半径最小的 U 能与氧组成什么？","water,74,87;c,246,107 O O;q,218,114 193 144;h,274,114 299 144 ?;T,182,158 H;T,310,158 H;t,91,190 水;t,249,190 过氧化氢;t,180,215 两种纯物质在常温常压下都是液体","U 为氢。除水以外，过氧化氢也是由氢和氧组成的化合物。题目问能否形成两种常见液态化合物，不能只想到水。"],
  ["C2026-江西-10","四种同周期原子的内层电子数之和","z,180,87 8 jade 11;t,180,138 内层电子共八个;t,180,177 四种原子在同一周期;t,180,207 每种原子内层电子数相同","均分后确定所在周期","z,67,104 2 jade 9;z,141,104 2 jade 9;z,215,104 2 jade 9;z,289,104 2 jade 9;t,67,153 X;t,141,153 Y;t,215,153 Z;t,289,153 M;t,180,201 每个原子只有两个内层电子，属第二周期","四种原子的内层电子数相同，八除以四得二，所以都在第二周期。然后看阴离子中有四个成键方向的中心 Y。","由四个单键和负电荷锁定 Y","met,100,114 B tetra CF₃ F₃C CF₃ CF₃;t,259,90 硼有三个价电子;t,259,135 再得到一个电子;t,180,207 同周期从 B 到 C、N、F，电负性增大","中心原子形成四个单键，整体还带一个负电荷，符合硼的成键情况。硼位于碳、氮、氟的左侧，电负性最小。"],
  ["C2026-甘肃-8","文物修复材料的四种元素","T,180,70 W₁₀(ZY₄)₆(XY)₂;z,180,120 4 jade 13;t,180,165 X、Y、Z、W 分居第一至第四周期;t,180,202 X 的核外电子只有一种自旋取向","从 X 的排布与 Y 的能级电子数入手","box,78,109 1s 2;box,152,109 2s 2;box,266,109 2p 211;t,180,177 上图为 Y，s 电子和 p 电子各四个;t,180,204 X、Y 依次为氢、氧","X 只有一个电子，为氢。第二周期元素中，氧的 s 电子总数和 p 电子总数相等。再由自燃现象及价电子数依次确定磷和钙。","分清燃烧物与助燃物","c,88,111 H H;c,271,111 O =O;t,88,157 可燃气体;t,271,157 助燃气体;t,180,204 两种气体在燃烧中作用不同","氢气可以在空气中燃烧。氧气在通常的空气燃烧现象中作氧化剂，帮助其他物质燃烧，本身并非可燃气体。"],
  ["C2025-四川-6","四氟化硅和水都含极性键","c,89,117 F Si:F:F F;c,268,117 H O H;t,180,206 只画连接关系，暂不表示构型","把四个硅氟键放回空间中","met,119,116 Si tetra F F F F;t,266,102 正四面体;t,266,139 四个相同的键;t,180,206 键的极性效应相互抵消","硅原子周围有四个成键方向，没有孤电子对。四个相同的硅氟键对称分布，四氟化硅是非极性分子。","水中的两个氧氢键能抵消吗？","vse,123,111 O water : : H H;t,259,102 两对孤电子;t,259,141 折线形;t,180,203 水分子有极性","氧的两对孤电子使水分子呈折线形，两个键的极性方向不能抵消。有极性键并不保证分子有极性。"],
  ["C2025-甘肃-10","双折射材料中的三碘离子","z,174,114 3 iris 17;bracket,174,114 80 47;T,272,77 −;t,180,197 从三个碘原子的价电子总数入手","扣除两根单键中的共用电子","triiodide,180,104;t,180,172 总数　3 × 7 ＋ 1 ＝ 22;t,180,201 两根单键共用 4 个电子","三个碘各贡献七个价电子，负电荷再带来一个。连成两根单键后还剩十八个电子，组成九对孤电子。","先分给两端，再数中心","triiodide,180,115 yes;t,180,189 两端的碘各有三对孤电子;t,180,213 中心的碘也剩三对孤电子","两端的碘各形成一根单键，各需三对孤电子满足八电子。把六对扣除后，中心碘还有三对孤电子。"],
  ["C2025-黑吉辽蒙-7","从含铵无机盐到尿素","T,79,117 YW₄ZXY;w,133,112 221 112;T,282,117 (YW₂)₂XZ;t,180,164 X、Y、Z 在同一周期;t,180,199 比较转化前后 X 的成键环境","先把无机盐拆成两个离子","T,83,119 NH₄⁺;bracket,228,113 87 37;c,228,113 O C ~N;T,329,78 −;t,180,188 氰酸根中碳有两个成键方向;t,180,212 直线形，sp 杂化","把四种元素依次还原为氢、碳、氮、氧。氰酸根中碳连氧和氮，不论采用哪种共振式，都只有两个成键方向。","再数尿素中羰基碳的成键方向","vse,164,120 C plane =O NH₂ H₂N;t,180,186 三个键域，平面三角形;t,180,212 羰基碳采用 sp² 杂化","尿素里碳与两个氮和一个氧分别成键。双键只算一个键域，三个成键方向对应 sp² 杂化。"],
  ["C2026-浙江（1月）-11","七氧化二氯中的七个氧","z,180,91 2 jade 14;z,180,148 7 clay 10;t,180,199 两个氯、七个氧，怎样相连？","先画把两个氯连接起来的氧","c,180,111 Cl !O Cl;t,180,161 !桥氧同时与两个氯相连;t,180,197 先省略每端的三个氧","把七氧化二氯写成两个 ClO₃ 基团由一个氧相连的形式。先在两个氯之间找出桥氧。","再补全每一端的三个氧","c,180,122 O =Cl:=O:=O !O Cl:=O:=O =O;t,180,207 六个端氧只连一个氯，桥氧连两个氯","两端各有三个氧只与一个氯连接，和桥氧的成键环境不同。不能认为七个氧的化学环境完全相同。"],
  ["C2026-陕晋青宁-8","由含氮基团追踪硫氧化物","c,180,117 X =Y =W;t,180,174 原分子中的 X＝Y＝W 片段;t,180,205 Y 的最外层电子数是电子层数的两倍","由电子数识别 X 和 Y","z,176,74 2 ochre 8;z,176,115 8 azure 8;z,176,156 6 jade 8;t,56,79 第一层;t,56,120 第二层;t,56,161 第三层;t,180,205 硫有三个电子层，最外层有六个电子","由右端羰基确定 X 为氧，W 为氮。Y 的原子序数大于氧，最外层电子数为电子层数的两倍，故为硫。","比较同一中心原子的两种环境","vse,91,119 S fold : O O;vse,268,119 S plane O;t,91,187 SO₂ 有孤对;t,268,187 SO₃ 无孤对;t,180,213 只示成键方向，SO₂ 的键角较小","两种分子的硫周围都有三个电子域。二氧化硫的孤电子对排斥较强，会压小氧硫氧键角，故其键角小于 120°。"],
  ["C2023-浙江（1月）-12","双聚氯化铝的成键要求","z,176,93 2 ochre 14;z,176,145 6 jade 9;t,249,98 铝;t,276,150 氯;t,180,204 各原子均需满足八电子结构","区分桥氯和端氯","bridge,180,118 Cl yes;t,180,205 红色的氯同时连着两个铝","两个铝通过两个氯原子相连。与氨反应时，氨分子能提供孤电子对，替代桥联配位。","比较桥联作用的强弱","bridge,180,115 Br yes;w,180,97 180 138 !;t,180,204 Br 半径较大，桥联较弱","溴的原子半径大于氯，桥联作用较弱，双聚溴化铝更容易解聚。再看题目比较反应难易时把哪一种写在前面。"],
  ["C2026-北京-8","氨与银离子能否在常温配位？","c,107,115 H N::H H;T,261,120 Ag⁺;t,180,201 比较配位与加热分解两种过程","先辨认氨中氮的孤电子对","c,85,109 H N::H H;pair,85,93 !;w,155,109 171 109;met,259,109 Ag linear H₃N NH₃;t,180,200 常温可形成二氨合银离子","氨分子能向银离子提供孤电子对。常温即可形成配离子，可以据此判断相应的试剂和反应条件。","再核对氯化铵单独受热的情形","T,72,124 NH₄Cl;w,116,99 219 99 !;w,219,146 116 146;t,166,80 !受热;t,166,172 遇冷;T,279,124 NH₃ ＋ HCl;t,180,208 两种气体遇冷会重新化合","受热分解的两个产物会一起逸出，冷却后又生成氯化铵。因此不能只用氯化铵受热来获得纯氨。"],
  ["C2022-辽宁-7","三种卤素单质的常压沸点","c,64,116 Cl Cl;c,182,116 Br Br;c,298,116 I I;t,180,187 沸点从左到右升高","比较另一组同核双原子分子","c,67,106 H H;c,180,106 N ~N;c,294,106 O =O;t,67,153 2;t,180,153 14;t,294,153 16;t,180,201 下方标出每个分子的电子总数","两组物质都由非极性分子组成。同一组中电子数增多，电子云更易变形，分子间色散作用通常增强。","检查银盐的溶度积能否直接类比","z,86,93 1 azure 10;z,120,93 1 jade 10;z,86,146 2 azure 10;z,127,146 1 clay 10;t,213,98 AgCl;t,213,151 Ag₂CrO₄;t,293,98 s²;t,293,151 4s³;t,180,203 s 为各自的摩尔溶解度","两种盐解离出的离子数不同，溶度积与摩尔溶解度的关系也不同。因此不能由溶度积的大小直接比较二者的溶解度。"],
  ["C2023-天津-6","甲醇被氧化后生成的二氧化碳","c,180,113 H₃C OH;T,180,171 CH₃OH → CO₂;t,180,208 看含碳产物的成键方向","碳周围有几个成键方向？","c,180,116 O =C =O;h,51,138 307 138 ?;t,180,178 两个双键，两个方向;t,180,204 键角为 180°","二氧化碳中，碳与两个氧各形成一个双键。每个双键只占一个方向，分子呈直线形。","沿碳氧键画出电子偏移方向","c,180,133 O =C =O;w,178,94 124 94 !;w,182,94 236 94 !;t,180,178 两个键偶极大小相等、方向相反;t,180,204 整个分子无极性","氧的电负性高于碳，两个碳氧键均有极性。由于分子结构对称，两键的极性效应正好抵消。"],
  ["C2023-河北-5","萘酚酯重排得到的两种产物","naph,180,142 Y;t,58,93 Y;t,180,207 先观察羟基和乙酰基的相对位置","相邻基团可在同一分子内结合","naph,157,141 Y;h,215,81 244 104;T,289,73 !氢键;t,180,207 Y 中两个含氧基团相邻","Y 中酚羟基和乙酰基相邻，羟基氢可与同一分子中的羰基氧形成氢键。","换成 Z，两个含氧基团相距较远","naph,195,119 Z;t,180,213 Z 更易形成分子间氢键","Z 中两个含氧基团分处两端，更易与邻近分子形成氢键。比较熔点时还要看分子排列，不能认为 Y 一定更高。"],
  ["C2024-安徽-7","羟胺可形成哪些分子间氢键？","c H N::H O H;t,180,208 同时存在氮氢键和氧氢键","画出两种同类原子间的氢键","c,104,91 O H;h,139,91 218 91 !;c,255,91 O N;c,104,153 N H;h,139,153 218 153 %;c,255,153 N O;t,180,211 仅画与氢键有关的片段","上行是氧氢键提供氢，另一分子的氧接受氢键。下行则由氮提供相应的两个位点。","比较原子半径和电负性","z,78,103 1 jade 17;z,78,160 1 azure 21;t,125,108 O;t,125,165 N;t,247,108 电负性较大;t,247,165 原子半径较大;t,180,211 O—H…O 与 N—H…N 相比更强","氧的半径较小、电负性较大，氧氢键的极性更强。对题中这两种同类原子间的氢键，氧参与的一种较强。"],
  ["C2024-江西-10","海水淡化材料的亲水链段","c,180,119 S CH₂ CH:OH CH::OH CH₂ S;t,180,205 只画交联点之间的一段","寻找反应后仍保留的羟基","c,180,117 S CH₂ CH:!OH CH::!OH CH₂ S;t,180,208 两个羟基仍在碳链上","观察产物中的含氧基团。两个相邻羟基保留下来，能与周围水分子形成氢键。","把羟基与聚乙烯链段作比较","c,77,91 C O H;h,136,91 201 91;water,211,91;chain,51,167 13 21 13;t,180,212 下方聚乙烯只有碳氢骨架","上方的羟基可与水形成氢键。聚乙烯链段只有碳、氢，缺少这种亲水位点，二者的亲水性因而不同。"],
  ["C2024-浙江（6月）-10","由最外层和内层电子数确定 Z","z,180,88 2 ochre 11;z,180,141 6 jade 11;t,72,93 内层;t,54,146 最外层;t,180,201 外层电子数是内层的三倍","确定元素后先画乙炔","c,180,114 H C ~C H;w,89,84 143 84;w,271,84 217 84;t,180,173 四个原子共线，两端相同;t,180,205 乙炔是非极性分子","Z 是氧。结合周期和同主族关系，得到 X、Y、M 分别为氢、碳、硅。乙炔的两个碳氢键对称分布，键偶极相互抵消。","再看过氧化氢的空间结构","c,180,117 O O;q,147,123 118 153;T,103,169 H;h,213,123 242 153 ?;T,257,169 H;t,180,78 虚线端伸向纸面后方;t,180,207 两个氧氢键不在同一条直线上","过氧化氢为非平面折曲结构，两个氧氢键的极性效应不能完全抵消。比较极性时要看分子的整体结构。"],
  ["C2024-湖南-9","两个六元并环骨架","mesh,89,122 C;mesh,268,122 BN;t,89,198 P，碳骨架;t,268,198 Q，硼氮交替;t,180,220 两图都省略外围的氢","在硼氮骨架中寻找旋转对称性","mesh,126,119 BN;w,126,57 126 101 !;w,180,150 142 128 !;w,72,150 110 128 !;t,272,104 旋转 120°;t,272,140 同种原子重合;t,180,206 三个等价方向的极性效应相互抵消","硼氮键有极性，但整个分子存在三重旋转对称性，且所有原子共面。分子整体仍为非极性。","再核对相同位置的电子总数","z,95,91 2 slate 11;z,81,148 1 clay 11;z,109,148 1 jade 11;t,235,96 C、C　6 ＋ 6;t,235,153 B、N　5 ＋ 7;t,180,207 每替换一对，电子总数保持不变","用一个硼和一个氮替换两个碳，电子总数都是十二。外围的氢数也相同，所以两个分子的电子总数相等。"],
  ["C2024-黑吉辽-9","环六糊精的空腔和外表面","tube6,180,139;t,180,205 外表面亲水，内腔疏水","判断客体与腔内环境是否匹配","tube6,180,142 31;t,180,63 非极性客体;t,180,213 包合需要客体能够进入空腔","先比较极性。非极性客体较适合疏水内腔，但还要检查能否进入空腔。","再核对大小和形状","tube6,180,152 70;t,180,218 过大的客体只能停留在入口处","即使客体极性合适，尺寸过大仍无法被包合。不能从内腔疏水推出它能包合所有非极性分子。"],
  ["C2023-浙江（6月）-17","无环氮多烯的氢原子数","box,99,112 2s 0;box,249,112 2p 000;t,180,195 从氮原子的五个价电子入手","先按三价氮搭一个无环单键骨架","c,180,89 H₂N N::H N::H NH₂;t,180,175 四个氮、三根氮氮单键;t,180,208 n 个氮的无环单键骨架有 n − 1 根键","基态氮的价层排布为 2s²2p³。按每个氮形成三根键计，无环单键骨架需扣除两倍的氮氮键数，余下 n＋2 个位置可连氢。","每增加一根双键就少两个氢","c,180,96 H₂N !N =!N NH₂;t,180,154 两个中间氮各少连一个氢;t,180,184 若有 m 根双键;t,180,210 氢原子数为 n ＋ 2 − 2m","一根单键改成双键时，两侧氮原子各少连接一个氢。无环骨架中有 m 根双键，氢数就减少 2m。"],
  ["C2025-海南-6","生命体中质量占比最大的物质","T,180,91 H₂X;z,180,139 2 slate 10;z,218,139 1 jade 14;t,180,195 先由熟悉的二元化合物确定 X","由水和白磷定位 X 和 Z","pt,187,116 2 3 *O %Al !P;t,180,177 H₂X 是水，Z 的一种同素异形体是白磷;t,180,202 待判断的氧化物为 P₄O₆","由水确定氧，由容易自燃的单质确定磷。将 Z₄X₆ 还原为 P₄O₆，再看其中原子的连接。","四个磷之间插入六个桥氧","p4o6,180,127 yes;t,180,198 每两个磷之间有一个氧作桥;t,180,220 形成独立分子，不能归为离子晶体","四个磷组成四面体的四个顶点，六条棱各有一个桥氧，每个氧连接两个磷。全部由共价键组成独立分子。"],
  ["C2023-北京-10","氟和氯的电负性差异能解释什么？","c,100,116 F F;c,260,116 Cl Cl;t,180,190 两组都是同核双原子分子","先看同一个键两端的差值","orbitals,98,114 F 23;orbitals,266,114 Cl 34;t,98,169 差值为零;t,266,169 差值为零;t,180,208 同核键两端的电负性差相同","氟比氯更能吸引电子，但氟氟键和氯氯键各自两端的电负性差均为零，无法直接解释两种键的强弱。","还要考虑相邻孤电子对的排斥","orbitals,180,123 F 25;w,178,103 164 103 !;w,182,103 196 103 !;w,178,143 164 143 !;w,182,143 196 143 !;t,180,199 氟原子半径小，孤电子对靠得较近","两个氟原子的孤电子对距离较小，排斥作用明显。解释氟氟键较弱时，需要考虑这种排斥。"],
  ["C2024-湖北-15","纳米分子客车的空腔尺寸","cabin,173,124;t,173,71 2.2 nm;t,317,130 0.7 nm;t,180,202 仅画侧面轮廓","直立装载时观察上下接触范围","cabin,180,117 edge;t,180,185 并四苯的四个稠合环;t,180,212 环面直立时，上下面的接触较少","先看形状。并四苯的四个环连成一个较大的平面，直立装载时只有边缘靠近空腔上下表面。","平放后大平面更容易贴近内壁","cabin,180,124 flat;t,180,64 虚线表示与内壁的相互作用;t,180,201 侧视时，平放的并四苯呈窄条状","平放时芳环平面可与空腔内壁更充分地接触，分子间作用更强。不能只由客体相同就认为两种装载方式稳定性相同。"],
  ["C2022-河北-10","由氰基和桥接原子还原结构","c,180,120 Z Q:Y:=Z X ~Y;t,180,203 只画右侧化合物的局部","从末端三键识别 X 和 Y","c,180,103 O P:N:=O !C ~!N;t,180,184 末端氰基对应 —C≡N;t,180,208 二价桥原子为氧，中心 Q 为磷","末端三键和桥接位置指向碳、氮和氧。结合原子序数顺序，可把 Q 对应到磷，再回到图中逐根数键。","按结构式数磷周围的共用电子","c,180,118 O !P:N:=O C ~N;h,59,118 94 118 ?;t,180,203 磷周围三根单键加一根双键，共五对电子","结构式中磷连接三根单键和一根双键。按该式计，磷周围有十个共用电子，不能说所有原子都满足八电子结构。"],
  ["C2022-海南-11","由水的组成和相邻关系判断元素","water,156,96;t,180,176 Y 是水的组成元素之一;t,180,203 同周期紧邻它的前一个元素是 X","排除第一周期的氢","pt,187,119 1 3 *N *O !Na %Cl;t,180,190 氢左侧没有同周期元素;t,180,214 因此 X、Y 依次为氮和氧","水中有氢和氧。氢在第一周期最左侧，不符合有相邻前一元素的条件。由金属性和原子半径再定出钠和氯。","比较氧化钠与过氧化钠","ion,77,89 Na⁺ ochre;ion,180,89 O²⁻ azure;ion,284,89 Na⁺ ochre;ion,77,154 Na⁺ ochre;c,180,154 O O;bracket,180,154 48 22;t,244,136 2−;ion,284,154 Na⁺ ochre;t,180,208 两者都有离子键，过氧根内另有共价键","氧化钠和过氧化钠都是由阴、阳离子构成的化合物。过氧根内部还有氧氧单键，离子化合物内部也可能含共价键。"],
  ["C2024-广东-12","运动补剂结构中的相邻元素","c,180,119 X =Y:XR:XR X W:R:R;h,268,119 306 119 ?;t,180,205 取原图左端，R 与系列中的其他元素相连","把元素代号替换为真实元素","c,180,119 O =P:OH:OH O C:H:H;h,268,119 306 119 ?;t,180,205 R、W、Z、X、Y 依次为 H、C、N、O、P","R 只形成一条键，W 通常有四个成键方向。Z 和 Y 同主族，结合给出的原子序数顺序，可把两种待比较的离子还原为硝酸根和碳酸根。","分别数中心原子周围的键域","vse,91,118 N plane O;vse,269,118 C plane O;t,91,182 NO₃⁻;t,269,182 CO₃²⁻;t,180,211 均为平面三角形，只画成键方向","硝酸根和碳酸根的中心原子均有三个成键方向，无孤电子对。三条键共面，键角约为 120°。"],
  ["C2026-福建-2","从路线图找腺嘌呤的含氮位点","adeni,162,126;t,180,201 腺嘌呤中的两个并环","辨认能提供氢的氮氢键","adeni,112,128 yes;c,261,123 N H;t,259,162 提供氢;t,180,208 氨基中含有两个氮氢键","先看外接氨基和环上的氮氢键。它们能提供氢，但形成分子间氢键还需要另一个分子上的受体。","再找另一个分子的环氮","c,82,128 N H;h,119,128 200 128 !;adeni,235,141;t,158,109 !氢键;t,180,207 左侧只画另一个分子的 N—H","另一个腺嘌呤分子上，有的环氮具有可接受氢键的孤电子对。因此分子之间能形成 N—H…N 氢键。"],
  ["C2025-山东-7","叠氮离子与二氧化碳的电子数","z,180,90 3 jade 13;z,180,149 1 slate 13;z,149,149 1 clay 13;z,211,149 1 clay 13;t,89,95 N₃⁻;t,89,154 CO₂;t,180,207 两者都含三个原子","把负电荷带来的一个电子算上","t,57,95 N₃⁻;t,57,143 CO₂;bars,97,81 16 16;t,198,68 3 × 5 ＋ 1;t,198,168 4 ＋ 2 × 6;t,180,208 价电子总数都为 16","三个氮原子各有五个价电子，负电荷再增加一个，共十六个。二氧化碳的价电子总数也是十六个。","按等电子关系比较两条键的方向","c,180,86 O =C =O;c,180,153 N =N =N;bracket,180,153 87 26;T,278,135 −;t,180,210 只画叠氮根的一种共振式","叠氮根与二氧化碳具有相同的原子数和价电子总数。中心氮有两个成键方向，没有孤电子对，三原子共线。"],
  ["C2026-海南-19","锗化物分解时氢去了哪里？","vse,92,125 Ge tet H Cl Cl Cl;w,171,120 209 120;T,272,108 GeCl₂;T,272,146 ＋ HCl↑;t,180,208 对照反应前后的成键对象","先在两种化合物里标出氢的化合价","c,91,126 Ge !H;c,273,126 !H Cl;w,149,126 204 126;t,122,93 !−1;t,243,93 !＋1;t,180,178 电负性从小到大为 Ge、H、Cl;t,180,207 氢由得到电子的一方变为失去电子的一方","只截取含氢的键。氢比锗吸引电子的能力强，遇到氯却相反。按化合价规则，氢从 −1 价升到 ＋1 价。","用锗降价核对电子守恒","T,64,89 H;T,76,163 Ge;w,116,89 258 89 !;w,258,157 116 157 *;t,108,69 −1;t,268,69 ＋1;t,108,187 ＋4;t,268,187 ＋2;t,180,80 !失去 2e⁻;t,180,148 *得到 2e⁻;t,180,214 氯在反应前后均为 −1 价","氯的化合价不变。按化合物中各元素化合价代数和为零，算出锗从 ＋4 价降到 ＋2 价，与氢的升价数相等。"],
  ["C2025-湖南-14","钛沸石催化循环中的含氧片段","c,93,113 H O O H;c,265,113 H₃C CH =CH₂;t,93,161 过氧化氢;t,265,161 丙烯;t,180,201 先从原料中找出相连的原子","沿生成环氧丙烷的一支追踪氧","c,86,118 H₃C CH =CH₂;w,175,120 217 120;r3///37,279,117 0@!O 2H₃C;t,180,191 氧与双键两端的碳分别成键;t,180,214 新形成的是极性 C—O 键","把丙烯双键的两个碳与三元环中的两个碳对齐。生成物中的氧连接这两个碳，碳氧键的形成属于极性键的形成。","再查产生氧气的支路","c,180,80 H !O !O H;w,180,98 180 132;c,108,154 O =!O;c,253,154 H O H;t,180,192 过氧键断开，另有 O＝O 键形成;t,180,214 这里只比较键型，未表示计量关系","另一支路生成氧气和水。过氧化氢的氧氧单键与氧气中的双键不同，两者均为非极性键。把两条支路合起来再判断。"],
  ["C2026-北京-13","焦炭转化时碳骨架去了哪里？","mesh,95,124 C;c,263,124 O =C =O;t,96,195 焦炭局部示意;t,263,195 另一种原料","先将催化循环中再生的物质消去","T,76,93 C ＋ CO₂;w,132,88 220 88;t,178,72 总反应;T,269,93 2CO;z,60,148 1 slate 9;z,94,148 1 clay 9;z,117,148 1 slate 9;z,140,148 1 clay 9;w,163,148 195 148;z,223,148 1 slate 9;z,245,148 1 clay 9;z,282,148 1 slate 9;z,304,148 1 clay 9;t,180,197 产物中有一个碳来自焦炭","把两步相加并抵消催化剂及中间物质，留下碳和二氧化碳生成一氧化碳。用碳原子守恒判断焦炭中的碳一定进入产物。","沿焦炭中某一个碳找旧键","mesh,96,124 C;w,166,120 221 120;c,278,121 C ~O;t,94,203 碳骨架含 C—C;t,275,203 CO 不含 C—C","原来连接在骨架上的碳进入一氧化碳，就要与邻近碳原子分开。除了碳氧键的变化，至少还涉及碳碳非极性键的断裂。"],
  ["C2024-河北-7","把制碱反应中的元素代号还原","T,85,91 QR;T,272,91 YW₃;T,85,155 XZ₂;T,272,155 W₂Z;h,180,59 180 172 ?;h,53,116 305 116 ?;t,180,207 对照侯氏制碱法的四种反应物","先认出食盐、水、氨和二氧化碳","T,89,83 QR　NaCl;T,261,83 W₂Z　H₂O;t,89,136 YW₃　NH₃;t,261,136 XZ₂　CO₂;h,51,106 309 106 ?;t,180,197 Z、R、Q 分别是 O、Cl、Na","先用水确定氢和氧，再用氨及二氧化碳定位氮和碳。食盐给出钠和氯。比较单质沸点时把元素代号换成实际单质。","区分两种分子和金属晶体","c,67,108 O =O;c,180,108 Cl Cl;z,290,93 2 ochre 11;z,290,119 2 ochre 11;t,67,160 氧气;t,180,160 氯气;t,290,160 金属钠;t,180,205 单质沸点　O₂ ＜ Cl₂ ＜ Na","氯分子的电子云更易变形，色散作用比氧分子强。金属钠汽化还需要克服金属键，所以这三种单质中钠的沸点最高。"],
  ["C2022-湖北-10","铍与铝的相似性从何而来？","ion,89,109 Be²⁺ ochre 21;ion,270,109 Al³⁺ azure 27;qty,180,107 电荷 半径 66;t,180,191 二者的电荷与半径之比接近","从周期表找到对角线位置","pt,187,121 2 3 *Be !Al;t,180,183 铍和铝的氢氧化物都显两性;t,180,209 两性指既能与酸作用又能与强碱作用","处在对角线位置的铍和铝有部分相似的性质。比较两性时要看相应氢氧化物能否与酸和强碱反应。","氨水中的反应还要单独检验","jar,87,55 water #dbdfdc;jar,273,55 water #dadfd9;t,87,187 Be(OH)₂;t,273,187 Al(OH)₃;t,180,210 先考虑生成难溶的氢氧化物","加入氨水时先考虑氢氧化物沉淀。只凭电荷与半径之比相近，推不出二者都能在水中形成稳定的氨配离子。"],
  ["C2023-湖北-6","三个相邻元素和一种强氧化性单质","t,71,83 X;t,180,83 Y;t,289,83 Z;q,50,101 310 101;h,126,71 126 105 ?;h,234,71 234 105 ?;t,180,150 X、Y、Z 是同周期相邻元素;t,180,186 Z₂ 的氧化性最强","从氟向左寻找相邻元素","pt,187,118 2 2 !B %N *O *F;t,180,167 X 为氮，Y 为氧，Z 为氟;t,180,200 W 有五个电子，对应硼","由单质氧化性确定 Z 是氟。同周期往前依次找到氧和氮，氮有五个价电子，因此 W 为有五个电子的硼。","比较 BF₃ 与 NF₃ 的空间构型","vse,89,120 B plane F;vse,269,108 N pyr : F F F;t,89,191 平面三角形;t,269,191 三角锥形;t,180,216 前者的键偶极抵消，后者不能抵消","三氟化硼分子结构对称，无极性。三氟化氮有一对孤电子，三个键的极性效应不能抵消，分子有极性。"],
  ["C2022-湖南-5","从桥原子和末端基团解读结构","c,180,114 Z₅X₂ W:X₂Z₅:X₂Z₅ Y W:X₂Z₅:X₂Z₅ X₂Z₅;t,180,206 W 的原子序数等于 X 与 Y 的序数之和","从 X₂Z₅ 中找只成一根键的原子","c,180,117 F C:F:F C:F:F Si;t,180,199 每个碳成四键，氟只成一键","把末端基团还原为两个碳和五个氟，X 为碳、Z 为氟。二价桥原子 Y 是氧，序数相加可得 W 为硅。","核对氟单质的得电子倾向","c,82,115 F F;w,126,115 210 115;t,168,95 得 2e⁻;shelfIon,272,115 F⁻ 2 jade;t,180,200 氟分子接受电子，体现强氧化性","两个氟原子各得到一个电子可达到稳定的稀有气体电子排布。氟气易得电子，具有很强的氧化性。"],
  ["C2023-河北-8","杂环中 Z、Q 的电子数相差一倍","r6/13,180,127 0=Z 1W 2W 3@Y 4WQ 5@Y 5W;t,180,205 环中未标出的顶点均为 X","从最外侧的单键确定氢","r6/13,180,127 0=!O 1H 2H 3@N 4*HS 5@N 5H;t,180,205 Z、Q 都能形成两根键，分别为 O、S","末端 W 为氢，四价 X 为碳，环内 Y 为氮。Z、Q 的原子序数成倍数关系，对应氧和硫。","比较同族元素氢化物的键强弱","bent,89,109 O H H;bent,267,109 S H H;t,89,180 水;t,267,180 硫化氢;t,180,208 氧原子半径较小，氧氢键较强","同主族从氧到硫，原子半径增大。水中的氧氢键比硫化氢中的硫氢键更难断裂，所以水的热稳定性较高。"],
  ["C2024-江西-5","六中心大 π 键与直线形分子","r6//-90/28,111,117 0W 1W 2W 3W 4W 5W;t,257,112 X₆W₆;t,257,145 六中心大 π 键;t,180,214 只标连接骨架，暂略 π 键","先识别苯和二氧化碳","b,90,117;c,263,117 O =C =O;t,90,184 C₆H₆;t,263,184 CO₂;t,180,209 W、X、Z 依次是 H、C、O","满足六中心大 π 键的是苯，确定氢和碳。直线形 XZ₂ 对应二氧化碳，因此 Z 为氧。","在前二十号元素中找半径最大的原子","pt,187,129 1 4 *H !C %O &K;t,180,214 M 是钾，MZW 对应强碱 KOH","前二十号元素中，钾位于第四周期最左侧，原子半径最大。由此得到 MZW 是氢氧化钾。"],
  ["C2024-甘肃-5","黄色焰色和同主族的两个元素","flameNa,111,153;t,267,114 W 的焰色;t,267,151 为黄色;t,180,204 Z、Q 同主族，原子序数之比为 1∶2","由焰色确定钠，再锁定氧和硫","pt,187,122 2 3 *O !Na *S;t,180,180 氧和硫的原子序数分别为 8、16;t,180,207 W 与 Q 的化合物为 Na₂S","黄色焰色表明 W 是钠。短周期中符合题给顺序和同族倍数关系的元素为氧、硫，故 Q 为硫。","检查硫化钠水溶液的酸碱性","ion,49,104 S²⁻ azure;water,115,102;w,170,104 216 104;T,244,110 HS⁻;T,307,110 !OH⁻;t,180,187 S²⁻ 从水中接受一个质子;t,180,214 产生 OH⁻，溶液呈碱性","硫离子水解生成硫氢根和氢氧根。钠离子不使溶液显酸性，因此硫化钠的水溶液呈碱性。"],
  ["C2024-重庆-12","配位前后两端原子的成键数","fluoroborane Y X Z R;t,180,204 R 的电子只有一种自旋取向","用电子数匹配中间两个原子","box,93,112 2p 221;T,250,116 5 个电子;t,180,171 Y 为氟，最高能级有五个电子;t,180,199 X 的电子总数为五，故 X 为硼","R 为氢。结合末端 Y 只成一键、与 X 同周期，以及电子数限制，定位氟和硼。Z 的价电子数等于五，同周期对应氮。","回到氨与三氟化硼的结合位置","fluoroborane F B N H;w,195,91 165 91 !;t,75,76 !氮提供电子对;t,180,202 同周期氮在硼右侧，原子半径较小","硼可接受氮提供的电子对。将对应元素代回结构核对后，沿第二周期比较氮、硼的原子半径。"],
  ["C2022-湖北-11","磷酰三叠氮的中心原子","c,180,121 O =P:N₃:N₃ N₃;t,180,207 结构简式中的三个 N₃ 基团","数中心磷周围的成键方向","met,119,117 P tetra !O N₃ N₃ N₃;t,263,98 一个氧端;t,263,140 三个叠氮端;t,180,205 仅示方向，磷氧双键只计一个键域","中心磷连接一个氧和三个叠氮基团，周围有四个成键方向，可按四面体形分析。","检查四个顶点是否完全等价","vse,124,118 P tet =!O N₃ N₃ N₃;w,148,103 148 69 !;t,268,108 氧端不同;t,268,140 极性难以抵消;t,180,208 不符合正四面体的完全对称条件","磷氧键与磷氮键并不等价。不能因为成键方向有四个就认定分子为正四面体，更不能据此判定分子无极性。"],
  ["C2022-辽宁-8","十三氮正离子中的四条支链","azides,180,122;t,180,201 按题给路易斯结构，暂略形式电荷","先数中心氮周围的单键","azides,180,119 on;w,180,61 180 102 !;t,180,203 四个 σ 键，中心氮为 sp³ 杂化","中心氮与四个支链各形成一个单键。四个成键方向对应 sp³ 杂化，不能由平面结构简图直接判断空间外形。","沿一条支链继续看","c,180,111 N !N =*N =N;pair,153,95 !;t,153,159 !sp²;t,203,159 *sp;t,180,204 红色氮还有一对孤电子","近中心的支链氮有两个键域和一对孤电子，按 sp² 杂化判断。支链中部的氮在两个方向上形成双键，按 sp 杂化判断。"],
  ["C2023-重庆-10","三氯化氮水解时的键变化","c,169,115 Cl N:Cl Cl;water,278,126;t,180,207 每次比较一根 N—Cl 键","先对照第一步的两个产物","c,97,123 Cl N:Cl !H;c,265,123 H O !Cl;t,100,183 NHCl₂;t,268,183 HClO;t,180,211 氮上还留下两根氮氯键","一根氮氯键被氮氢键替代，脱离的氯与水中的羟基部分组成次氯酸。先确认哪些键还未被替换。","再跟踪剩余两根氮氯键","c,90,115 H N:H !Cl;w,167,115 193 115;c,266,115 H N:H !H;t,89,180 NH₂Cl;t,266,180 NH₃;t,180,211 每替换一个氯，都可再形成一份 HClO","二氯胺和一氯胺都还含有氮氯键。按照题示逐级水解的方式继续替换，氮上的氯最终可全部换成氢。"],
  ["C2024-浙江（1月）-12","由基态原子的 s、p 电子数反推 Z","box,78,112 1s 0;box,152,112 2s 0;box,262,112 2p 000;t,180,201 Z 的 s 能级与 p 能级电子总数相等","比较填入各能级的电子总数","box,78,112 1s 2;box,152,112 2s 2;box,262,112 2p 211;t,180,198 s 电子四个，p 电子也有四个","符合题中关系的是氧。再由相邻元素和原子序数顺序，确定待比较的离子为硝酸根和亚硫酸根。","对照中心原子的孤电子对","vse,91,113 N plane O;vse,269,108 S pyr : O O O;t,91,190 NO₃⁻;t,269,190 SO₃²⁻;t,180,213 左边共面，右边为三角锥形","硝酸根中氮的三个成键方向共面。亚硫酸根的硫还有一对孤电子，三个氧与中心硫不共面。这里只比较成键方向。"],
  ["C2024-湖南-12","人工固氮产物中的含氮阴离子","z,180,86 2 ochre 14;z,180,145 1 slate 14;z,144,145 1 jade 14;z,216,145 1 jade 14;t,85,91 2Li⁺;t,85,150 CN₂²⁻;t,180,205 先由锂离子数核对阴离子的电荷","把碳、氮和额外电子合计","t,66,87 碳;t,66,130 两个氮;t,66,173 负电荷;z,210,82 4 slate 8;z,210,125 10 jade 8;z,210,168 2 clay 8;t,180,209 4 ＋ 2 × 5 ＋ 2 ＝ 16 个价电子","中心碳贡献四个，两个氮共贡献十个，负二价电荷再带来两个，总计十六个价电子。","与二氧化碳作等电子比较","c,180,88 O =C =O;c,180,151 N =C =N;bracket,180,151 86 31;T,284,126 2−;t,180,210 中心碳无孤电子对，两个方向相反","两种微粒都有三个原子、十六个价电子。中心碳两侧的双键各占一个方向，所以阴离子呈直线形。"],
  ["C2026-甘肃-6","铂前药中的配位层","met,180,116 Pt axial OH O O OH N N;t,180,207 仅标铂周围直接相连的基团","先沿六条键数配位原子","met,109,114 Pt axial !OH !O !O !OH *N *N;t,269,99 *两个氮;t,269,139 !四个氧;t,180,206 配位数按直接成键的原子个数计算","上、下两个羟基各提供一个氧，右侧草酸根提供两个氧，左侧二胺提供两个氮。配位数为六。","再按配体的结构归类","z,82,114 2 jade 10;z,180,114 2 clay 10;z,281,114 2 azure 10;t,82,163 二胺;t,180,163 草酸根;t,281,163 两个羟基;t,180,73 每个小球代表一个配位原子;t,180,205 同类配体只计一次","二胺、草酸根都是双齿配体，两个羟基则是同一种单齿配体。配体种类数为三，与配位数不能混用。"],
  ["C2026-河北-8","乙二醇和水组成的防冻液","c,180,89 HO CH₂ CH₂ OH;water,161,143;t,180,211 关注混合前后的凝固点","把纯水和混合液分开看","z,85,88 4 azure 10;z,85,114 4 azure 10;z,85,140 4 azure 10;z,267,88 4 azure 10;z,243,114 2 azure 10;z,291,114 2 jade 10;z,267,140 4 azure 10;t,85,187 纯水;t,267,187 含乙二醇;t,180,211 蓝色代表水，绿色代表乙二醇","开始结冰时，要比较液相中的水和冰能否平衡。在水中混入乙二醇会改变液相中水的状态。","比较开始结冰时的温度","q,87,78 87 180;q,263,78 263 180;q,56,98 119 98 %;q,232,150 295 150 *;h,119,98 259 98 ?;w,214,98 214 150 !;t,87,64 纯水;t,263,64 防冻液;t,145,89 0 ℃;t,180,207 同一压强下比较凝固点，纵向为温度","混合使液相中水的化学势降低，需要降到更低温度才开始结冰。仅比较两种纯物质的范德华力，推不出这个结论。"],
  ["C2025-江西-2","两种卤化氢的常压沸点","c,180,88 H Cl;c,180,155 H I;t,180,207 HCl 和 HI 都是极性分子","区别分子内部与分子之间","c,77,107 H Cl;c,281,107 H Cl;h,118,107 234 107;t,180,88 !分子间作用;t,77,150 共价键;t,281,150 共价键;t,180,205 汽化时主要克服分子间作用","汽化时分子彼此分离，氢卤键并未断裂。两种卤化氢之间也不涉及氟化氢那样的典型氢键。","比较电子云变形的难易","z,74,90 1 jade 15;z,74,155 1 iris 26;t,124,95 Cl;t,124,160 I;t,235,95 电子数较少;t,235,160 电子云易变形;t,180,208 HI 的分子间色散作用较强","碘的电子云较大，更易发生瞬时偏移。HI 分子之间的色散作用较强，因此沸点高于 HCl。"],
  ["C2025-浙江（6月）-6","乙醇和正戊醇的水溶性","polyol,180,86 2;polyol,180,153 5;t,180,207 两种醇都只有一个羟基","比较不含羟基的碳链","z,117,87 2 slate 13;z,162,149 5 slate 13;t,187,92 !OH;t,278,154 !OH;t,180,206 每个灰色小球表示一个碳原子","先保持羟基数相同。正戊醇比乙醇多三个碳，分子中不易与水相互作用的部分更大。","再看羟基与水的相互作用","chain,28,109 5 30 19;q,148,109 171 109;T,183,114 O;q,194,109 213 109;T,224,114 H;h,235,109 276 109;water,286,109;t,180,201 正戊醇疏水部分更大，水溶性较低","羟基虽可与水形成氢键，但碳链增长带来的疏水性不能忽略。仅由两者羟基数相同，不能推断水溶性相近。"],
  ["C2026-江苏-5","尿素与油脂的结构辨认","c,180,116 H₂N C:=O NH₂;t,180,196 先看尿素的氨基和羰基","找两个尿素分子间可以配对的基团","c,92,123 H₂N C:=O N::H H;h,185,123 204 123;c,272,123 O =C::NH₂ NH₂;t,180,207 左侧提供氢，右侧提供羰基氧","氨基的氢能与邻近尿素分子的羰基氧形成氢键。注意要跨越两个分子去寻找。","再追踪油脂水解后保留的碳链","c,180,114 CH₂:!OH CH::!OH CH₂:!OH;t,180,192 三个羟基在同一条三碳链上;t,180,214 油脂完全水解得到的醇是甘油","把油脂中三个酯基的醇一侧保留下来，补回三个羟基，得到丙三醇。不要把羟基总数误认成醇的分子数。"],
  ["C2026-湖南-5","两种戊烷的碳骨架","chain,34,112 5 30 21;trace,224,121 * H310;trace,267,78 * V164;t,91,195 正戊烷;t,267,195 新戊烷","分子式相同，比较支链多少","c,180,62 H₃C CH₂ CH₂ CH₂ CH₃;c,180,137 H₃C C:CH₃:CH₃ CH₃;t,180,217 两者的分子式均为 C₅H₁₂","两个分子相对分子质量相同，差别在于碳骨架。正戊烷无支链，新戊烷的四个甲基连在同一个碳上。","比较相邻分子的接触范围","chain,32,89 5 29 17;chain,32,145 5 29 17;h,61,111 61 157;h,119,111 119 157;trace,230,85 * H300;trace,265,55 * V115;trace,230,164 * H300;trace,265,134 * V194;h,265,117 265 132;t,180,217 正戊烷分子间接触较充分","直链形分子彼此接触的范围较大，色散作用较强，因此正戊烷的沸点高于形状较紧凑的新戊烷。"],
  ["C2026-甘肃-3","5-羟基麦芽酚的六元环","r6/14,180,127 0=O 1OH 3@O 4H₃C 5HO;t,180,203 区分环上的氧和环外的氧","先标出极性较强的键","r6/14,180,127 0=!O 1!OH 3@!O 4H₃C 5!HO;w,198,87 198 64 !;t,180,204 羰基、羟基和醚键中均有氧","氧比碳和氢的电负性大，碳氧键和氧氢键都有极性。下一步要看这些极性效应能否相互抵消。","沿竖直方向检查两侧是否对称","r6/14,180,127 0=O 1OH 3@O 4!H₃C 5HO 2*H;h,180,103 180 149 ?;t,180,204 两侧是甲基和氢，整体不对称","环上两侧取代基不同，形状与极性键的方向都不能配成完全相反的组。该分子有极性。"],
  ["C2026-甘肃-4","尿素晶体中相邻分子的作用","c,180,116 H₂N C:=O NH₂;t,180,199 对照熔化时哪些相互作用会减弱","分别找出氢键的给体和受体","c,180,113 H N::H C:=!O NH₂;pair,198,48 !;t,180,191 氨基能提供氢;t,180,214 羰基氧有孤电子对","尿素分子既有氮氢键，又有带孤电子对的羰基氧。这两个条件允许相邻尿素分子形成氢键。","在两个分子之间画出氢键","c,85,111 C N::H H;h,145,111 223 111;c,274,111 O =C;t,180,89 !N—H…O;t,180,189 只画两个分子中参与氢键的片段;t,180,212 晶体中还存在范德华力","虚线从一个分子的氨基氢指向另一个分子的羰基氧。氢键属于这里的分子间作用，熔化并不要求断开分子内的共价键。"],
  ["C2026-浙江（1月）-17","萤石晶胞中两种粒子如何辨认？","inside,37,191 106 slate azure;kit,227,97 slate A;kit,227,148 azure B;t,180,217 CaF₂ 晶胞的粒子位置","先只留下顶点和面心的粒子","cell,39,187 97 azure . azure;t,261,87 顶点 8 × ⅛;t,261,126 面心 6 × ½;t,261,168 %共 4 个 B;t,180,211 另外 8 个 A 全在晶胞内部","顶点和面心折合四个 B，内部的八个 A 不用均摊。CaF₂ 中钙和氟的个数之比是 1∶2，所以 B 是钙离子。","从一个钙离子向周围找最近邻","halo12,103,129 clay azure;kit,222,85 clay 参照 Ca²⁺;kit,222,127 azure 最近的 Ca²⁺;t,262,173 4 × 3 ＝ 12;t,180,217 三个互相垂直的平面上各有四个","把相邻晶胞接上。选定一个顶点钙离子，经过它的三个坐标平面各有四个最近的面心钙离子，共十二个。"],
  ["C2022-浙江（1月）-16","同族原子的序数恰好相差一倍","pt,187,112 2 3;t,180,178 Y 的原子序数是 W 的两倍;t,180,203 X 是地壳中含量最高的金属元素","先写氧、硫、铝的原子序数","pt,187,119 2 3 *O !Al *S;t,180,180 W 为 8，X 为 13，Y 为 16;t,180,206 对应元素为氧、铝、硫","在短周期同主族中，氧和硫符合序数的倍数关系。结合金属丰度和原子序数顺序，确定 X 为铝。","使两种离子的总电荷相抵","shelfIon,109,88 Al³⁺ 2 ochre;shelfIon,109,151 S²⁻ 3 azure;t,260,94 2 × 3 ＝ 6;t,260,157 3 × 2 ＝ 6;t,180,208 两个铝离子对应三个硫离子","铝离子带三个单位正电荷，硫离子带两个单位负电荷。最小公倍数是六，硫化铝的化学式为 Al₂S₃。"],
  ["C2022-浙江（6月）-16","由三角锥形的 YX₃ 推断元素","vse,180,111 Y pyr . X X X;t,180,198 X 的核外电子数等于周期数","确定氨，再把两个原子序数相加","vse,107,108 N pyr : H H H;t,257,91 X 为氢，Y 为氮;t,257,136 1 ＋ 7 ＝ 8;t,180,204 Z 的原子序数为 8，对应氧","核外电子数等于周期数，X 为氢。简单氢化物 YX₃ 呈三角锥形并满足题设顺序，可知 Y 为氮。两者序数之和给出氧。","由同周期非金属性确定 Q","pt,187,121 2 3 *H !N %O *Na &Cl;t,180,182 M 和 Q 分别为钠和氯;t,180,207 氧和氯能组成 ClO₂","M 与氢同主族且排在氧之后，对应钠。第三周期非金属性最强的主族元素是氯。二氧化氯可用于水处理。"],
  ["C2024-湖北-9","阴离子结构和价电子所在的电子层","c,180,116 X Y:=X:=X X W;t,180,204 Z 的价电子所在电子层有十六个轨道","由轨道总数找主量子数","t,64,74 4s;t,129,74 4p;t,207,74 4d;t,291,74 4f;z,64,111 1 ochre 6;z,129,111 3 jade 6;z,207,111 5 slate 5;z,291,111 7 clay 4;t,180,165 1 ＋ 3 ＋ 5 ＋ 7 ＝ 16;t,180,197 Z 是第四周期形成一价阳离子的钾","第 n 层有 n² 个轨道，十六个轨道对应第四层。由阴、阳离子电荷及阴离子骨架，确定该盐为硫酸氢钾。","同样与水作用，比较溶液酸碱性","T,87,81 硫的氧化物;T,270,81 钾的氧化物;w,87,94 87 138;w,270,94 270 138;T,87,166 !酸性;T,270,166 %碱性;t,180,209 钾的氧化物对应的溶液 pH 较大","硫的常见氧化物与水作用可得到酸性溶液，氧化钾与水反应生成氢氧化钾。比较 pH 时把 Y、Z 对应到硫和钾。"],
  ["C2023-浙江（1月）-10","由基态 Y 的 s、p 电子数之比定位","t,63,96 s 电子;t,63,144 p 电子;bars,102,83 2 1;t,180,202 s 电子数是 p 电子数的两倍","把电子数之比还原成排布","box,75,113 1s 2;box,153,113 2s 2;box,271,113 2p 110;t,180,191 四个 s 电子、两个 p 电子，对应碳","Y 在第二周期，1s 和 2s 共有四个电子。由题设倍数关系可得 2p 有两个电子，所以 Y 为碳。","氧的最高正价不能照搬族序数","pt,187,119 2 3 *Be !C %N &O *Na;t,180,176 Z 为氮，M 为氧;t,180,208 氮可达 ＋5 价，氧不能达到 ＋6 价","M 为地壳中含量最高的氧，夹在碳和氧之间的 Z 为氮。氧的电负性很大，不能机械地用主族序数判断其最高正价。"],
  ["C2024-河北-8","三种含碳分子的键角","T,79,94 CO₂;T,180,94 CH₂O;T,281,94 CCl₄;z,79,137 2 slate 8;z,180,137 3 slate 8;z,281,137 4 slate 8;t,180,191 小球代表与中心碳直接相连的原子","先数成键电子域，不重复数双键","c,84,112 O =C =O;vse,264,118 C plane =O H H;t,84,179 两个方向;t,264,179 三个方向;t,180,207 直线形与平面三角形","二氧化碳有两个成键方向。甲醛有三个成键方向，其中碳氧双键只算一个键域。两种分子的中心碳都没有孤电子对。","四氯化碳有四个成键方向","met,113,116 C tetra Cl Cl Cl Cl;t,267,102 约 109°28′;t,267,146 零对孤电子;t,180,208 变化的是键域数，三个中心碳都无孤对","四氯化碳的四个键域按正四面体方向分布。三种分子键角的差别不能归因于中心碳的孤电子对逐渐增多。"],
  ["C2024-湖北-4","亚铜氨溶液与一氧化碳","met,180,113 Cu linear H₃N NH₃;t,180,172 原有配离子;t,180,202 先读名称中的“亚铜”","分别核对配体是否带电","c,83,105 H N::H H;c,263,105 C ~O;t,83,179 NH₃ 中性;t,263,179 CO 中性;t,180,209 增加这两种配体不改变总电荷","亚铜指正一价铜。氨和一氧化碳都不带电，配合过程中即使增加配体，总电荷也不会因此改变。","用总电荷检查化学式","met,152,119 Cu tetra NH₃ H₃N CO NH₃;bracket,152,119 85 72;T,254,64 !＋;t,180,214 仅示结合数，总电荷应为正一","产物中有三个氨和一个一氧化碳配体。各配体均为中性，配离子电荷等于中心离子电荷。"],
  ["C2022-天津-4","氨和肼的成键比较","c,180,85 H N H;c,180,155 H N N H;t,180,206 比较骨架，竖向的氢暂未画出","标出氨的孤电子对","c H N::H H;pair,180,108 !;t,180,204 三个 N—H 键和一对孤电子","氨的氮原子有五个价电子，其中三个参与成键，剩下两个组成一对孤电子，可用于配位。","再给肼补上四个氢","c H N:H !N::H H;t,180,204 四个 N—H 单键和一个 N—N 单键","肼分子中每个氮连两个氢，两个氮之间还存在一个单键。五个单键各含一个 σ 键。"],
  ["C2025-浙江（1月）-1","双原子分子的两端是否相同？","c,96,115 H Cl;c,265,115 N ~N;t,180,201 从共用电子对的偏向入手","氯对成键电子的吸引更强","c,180,124 H Cl;w,150,89 208 89 !;t,148,162 δ＋;t,214,162 δ−;t,180,206 一个键的极性没有其他键可以抵消","HCl 中氯比氢更能吸引成键电子，导致正负电荷中心不重合。氮分子两端相同，没有这样的偏向。","多原子分子要检查空间对称性","met,121,117 C tetra H H H H;t,266,104 四个相同的键;t,266,140 正四面体;t,180,204 甲烷的四个方向对称分布","甲烷中四个碳氢键的极性效应相互抵消，整个分子无极性。判断多原子分子不能只看其中一根键。"],
  ["C2026-湖北-7","带状大环与富勒烯的包合","belt,112,121;fullerene,282,121;T,219,126 ＋;t,180,201 带状大环与 C₆₀ 的外形示意","先找能形成典型氢键的位点","a,83,120 0H 1H 5H;fullerene,264,120;t,84,197 烃的局部;t,264,197 碳笼骨架","题中大环仅由碳和氢构成，C₆₀ 仅含碳。两者间缺少形成常见氢键所需的氮、氧或氟等位点。","看带状内壁与碳笼的接触","belt,180,129 yes;w,52,115 90 115;w,308,115 270 115;t,180,205 大环内壁靠近富勒烯表面","形状和尺寸合适时，分子之间有较大的接触范围。形成超分子主要依靠色散作用等分子间作用。"],
  ["C2022-河北-17","四方晶胞中硫原子的分数坐标","czts,97,183;t,252,87 只保留 A、B;t,256,120 A 已知;t,256,148 (3/4，1/4，1/8);t,254,187 B 在哪个位置？","俯视时先读出底面两个分量","sq,66,68 121 4;w,66,68 66 205;w,66,68 209 68;t,49,201 x;t,218,73 y;z,96,159 1 jade 6;z,157,98 1 clay 6;t,111,161 A;t,172,103 B;t,275,111 !x = 1/4;t,275,146 !y = 3/4;t,180,218 沿 z 轴从上往下看","按照图中箭头，把原点放在俯视图左上角。向下读 x，向右读 y。B 在第一行分界线和第三列分界线的交点。","再把竖直棱分成八等份","czts,86,180 h;t,251,81 A 在第一层刻度;t,251,122 !B 在第五层刻度;t,251,158 !z = 5/8;t,251,199 (1/4，3/4，5/8)","在立体图中先找 B 的正下方，再沿竖直方向读高度。B 比 A 高半个晶胞，所以第三分量为 1/8 加 1/2。"],
  ["C2026-北京-15","含钾和钠的高铁酸盐","junction,36,190;kit,227,85 azure Na⁺;kit,227,122 ochre 棱上 K⁺;t,258,167 另有内部 K⁺;t,180,216 先看边界，内部粒子暂时隐去","棱上的钾和内部的钾分开数","junction,36,188;t,258,75 钠 8 × ⅛ ＝ 1;t,258,112 棱上钾 4 × ¼;z,258,146 2 ochre 9;t,258,179 内部另有 2 个;t,180,215 钾合计 1 ＋ 2 ＝ 3","八个顶点的钠离子合计一个。四个棱上的钾离子也合计一个，再加晶胞内独占的两个，得到三个钾离子。","用正负电荷相等核对阴离子数","shelfIon,116,100 K⁺ 3 ochre;ion,223,100 Na⁺ azure;w,180,132 180 150;T,180,178 2 × FeO₄²⁻;t,180,209 K₃Na(FeO₄)₂","三个钾离子和一个钠离子共带四个单位正电荷，恰好需要两个高铁酸根。核对图中铁原子的数目也应为二。"],
  ["C2022-广东-7","从局部周期表检查“一定”","tileMap,180,114 甲 乙 丙 丁 戊;t,180,193 戊的最高价含氧酸是强酸","选一个符合条件的戊","tileMap,180,114 *C O Si P !S;t,180,191 若戊为硫，则甲为碳;t,180,212 硫的最高价含氧酸是硫酸","题目考查结论是否对所有情况成立。先取戊为硫，再按相对位置将甲对应到碳。这组取值符合强酸条件。","用甲烷检查是否一定产生白烟","sticks,96,110 tetra C H;c,262,114 H Cl;T,180,119 ＋;t,180,205 甲烷遇氯化氢不会产生白烟","若甲是碳，它的最简单氢化物是甲烷。甲烷不会像氨那样与氯化氢形成白色烟雾，一个反例就可否定“一定”。"],
  ["C2026-海南-4","由黏合剂和漂白剂找出共同元素","T,89,84 X₂YW₃;T,269,84 XZW;t,89,119 黏合剂;t,269,119 漂白剂;h,89,134 89 159 *;h,269,134 269 159 *;t,180,188 两式都有 X 和 W","写回硅酸钠和次氯酸钠","pt,187,117 2 3 *O !Na %Si &Cl;t,180,174 Na₂SiO₃ 与 NaClO;t,180,204 W、X、Y、Z 依次为氧、钠、硅、氯","硅酸钠水溶液俗称水玻璃，可作黏合剂。次氯酸钠是漂白剂的有效成分。核对氧离子和钠离子具有相同的电子排布。","检查过氧化钠里的氧氧单键","ion,62,118 Na⁺ ochre;c,177,118 O !O;bracket,177,118 54 35;t,249,86 2−;ion,296,118 Na⁺ ochre;t,180,193 两个相同的氧原子共用一对电子;t,180,215 过氧根内部含非极性共价键","X₂W₂ 对应过氧化钠。钠离子与过氧根之间有离子键，过氧根内的两个氧原子电负性相同，氧氧单键为非极性共价键。"],
  ["C2024-山东-9","碘氧氟化物中的两类连接位置","iodate,180,122;t,180,208 观察哪些球能同时连接两个中心","先找出桥氧和末端氟","iodate,180,122 labels;t,180,208 白色球是氧，灰色球是氟","氟只能形成一根单键，不能作为连接两个碘的桥。结合原子数比例，判断灰色球是氟，白色球是氧。","取一个碘核算价电子","c,180,120 O I:=O:F O;pair,206,92 !;t,180,206 三根单键、一根双键和一对孤电子","碘有七个价电子，与两个桥氧、一个端氧和一个氟共用五个电子后，还留两个电子组成一对孤电子。两个桥氧还与相邻碘连接。"],
  ["C2025-山东-8","水和硫化氢的常压沸点","bent,91,98 O H H;bent,269,98 S H H;t,91,175 水;t,269,175 硫化氢;t,180,207 比较从液态分开分子的难易","画出水分子之间的作用","network,158,110 O;t,180,177 虚线连接不同分子中的 H 和 O;t,180,208 水分子间有氢键","水汽化时需要克服分子间氢键，而硫化氢分子间没有这种典型的氢键。水的沸点因而较高。","第一电离能衡量什么？","z,87,122 1 ochre 22;w,123,108 235 76 !;T,268,79 !e⁻;t,87,172 气态原子;t,180,207 移走一个电子，与分子汽化过程不同","第一电离能描述从气态基态原子移走一个电子所需的能量。沸腾时分子仍然完整，不能用第一电离能直接解释沸点。"],
  ["C2022-广东-20","含硒溴配离子的晶胞投影","gate,104,128 jade iris;kit,219,97 jade K⁺;kit,219,139 iris 八面体中心;t,256,178 只标中心位置;t,180,214 沿一条晶轴观察的投影","重合的点要沿深度方向拆开","inside,31,187 101 jade iris;t,256,90 八面体中心;t,256,121 8 × ⅛ ＋ 6 × ½;t,256,157 *内部 8 个 K⁺;t,180,213 每个晶胞含 4 个 K₂SeBr₆","投影中一个钾离子的位置实际叠了前后两个钾离子。八面体中心位于顶点和面心，折合四个，与八个钾离子配对。","用相邻钾离子坐标之差求距离","inside,35,192 108 jade . mark;t,259,82 同一直线上的 K⁺;t,259,118 坐标为 ¼ 与 ¾;t,259,155 !间距为 a/2;t,180,216 a³ ＝ 4Mᵣ/(ρNₐ)　先统一长度单位","最近的两个钾离子只有一个分数坐标不同，相差半条棱长。先由晶胞质量除以密度求体积，开立方后再除以二。"],
  ["C2024-浙江（6月）-14","用成键位置核对 Si₅Cl₁₀","vse,96,119 Si tet X X X X;T,257,101 Si₅Cl₁₀;t,253,143 X 表示相邻原子;t,180,208 每个硅为四配位，五个硅共多少成键位置？","十个氯各需要一个位置","z,180,78 5 slate 10;z,180,138 10 jade 7;t,180,108 五个硅共 5 × 4 ＝ 20 个位置;t,180,169 十个氯占 10 个位置;t,180,209 剩下 10 个用于硅之间成键","按普通共价键考虑，每个氯只和一个硅相连。硅氯键占用十个位置，余下十个属于硅原子彼此之间的连接。","一根硅硅键要占两个位置","r5///49,104,126 0@Si 1@Si 2@Si 3@Si 4@Si;t,257,94 10 ÷ 2 ＝ 5;t,257,132 例示一种硅骨架;t,257,171 每个硅再接两个氯;t,180,211 用一价氯逐个检查候选结构","五个硅可以形成五根硅硅单键。检查候选结构时尤其注意氯，若图中某个普通氯同时桥接两个硅，就不符合这里的成键要求。"],
  ["C2025-天津-4","氟化氢和碘化氢的热稳定性","c,93,115 H F;c,269,115 H I;t,180,191 比较分子内部的键","沿同主族比较原子半径","pt,187,126 2 5 *F %Cl %Br !I;t,180,213 同主族由上到下，原子半径增大","氟和碘位于同一主族。碘原子电子层数更多、半径较大，与氢成键时两核间距离较大。","比较键长和键能的变化","shortBond,180,86 F 59;shortBond,180,152 I 103;t,180,204 只示长短关系，氢氟键较短、较强","氢氟键比氢碘键更难断裂，氟化氢的热稳定性较高。这里比较的是分子内化学键，不用分子间氢键解释。"],
  ["C2026-北京-6","同主族元素间能推断哪些性质？","pt,187,121 2 3 *N !P;t,180,190 观察氮、磷在周期表中的相对位置","沿主族比较吸引共用电子对的能力","atom,89,122 N 25;atom,267,122 P 285;t,180,210 氮的电子层数少，电负性大于磷","氮位于磷的上方，同主族从上到下原子半径增大，吸引共用电子对的能力通常减弱。可以推出氮的电负性较大。","键的极性不够判断整个分子的极性","c,180,121 O =C =O;w,169,94 121 94 !;w,191,94 239 94 !;t,180,172 两个键偶极相互抵消;t,180,206 二氧化碳分子无极性","以二氧化碳为例，两个碳氧键均有极性，但直线形使两者的极性效应相互抵消。因此判断分子极性还需要空间构型。"],
  ["C2026-江苏-4","第五周期第 ⅣA 族的锡","pt,187,123 3 5 !Sn;t,180,207 对照锡在主族中的位置","向上寻找同主族的硅","pt,187,123 3 5 *Si %Ge !Sn;t,180,201 锡比硅多两个电子层，半径更大","硅在第三周期，锡在第五周期。同主族自上而下电子层数增多，原子半径随之增大。","用周期和族序核对最外层排布","box,104,116 5s 2;box,245,116 5p 110;t,180,196 最外层有四个电子，写为 5s²5p²","锡的价电子位于第五层，先在 5s 轨道填入两个电子，再由两个 5p 轨道各容纳一个电子。"],
  ["C2026-重庆-3","牛磺酸中的碳、氧、硫","c,180,109 H₂N CH₂ CH₂ S:=O:=O OH;t,180,201 比较三个非金属原子的半径","先在同一周期比较碳与氧","pt,187,116 2 2 !C *O;w,171,147 234 147;t,180,195 同周期从左向右，原子半径通常减小","碳和氧都位于第二周期。氧的核电荷数较大，对同层电子吸引更强，所以氧的原子半径小于碳。","再把第三周期的硫加入比较","radius,180,113 SCO 29 22 17;t,180,173 原子半径　S ＞ C ＞ O;t,180,207 圆球只表示相对大小","硫有三个电子层，原子半径大于碳和氧。把同周期的比较和跨周期的大小合起来，核对题中是否将碳、氧颠倒。"],
  ["C2025-河北-5","怎样核对甲醛的球棍模型？","c,180,115 H C:=O H;t,180,207 先由结构式找中心原子","把双键作为一个成键方向","vse,122,123 C plane =O H H;t,265,103 两根碳氢键;t,265,143 一个羰基;t,180,204 三个键域，中心碳没有孤电子对","甲醛的碳与两个氢、一个氧成键。碳氧双键只占一个方向，碳周围共三个键域。","从平面构型检查模型","sticks,180,123 plane C O H H;t,180,188 两个小球代表氢;t,180,212 四个原子共面，碳位于中间","球棍模型要同时符合原子数和空间排布。甲醛分子中氧、两个氢以及中心碳处于同一平面。"],
  ["C2025-云南-2","氨的价层电子对模型怎样画？","c,180,116 H N::H H;t,180,204 先数氮的五个价电子","给未成键的两个电子留一个位置","c,180,122 H N::H H;pair,180,106 !;w,231,70 191 100 !;t,262,69 !孤电子对;t,180,205 三个键域加一对孤电子","氨分子中三个氮氢键占三个方向。氮剩下的两个价电子组成一对孤电子，也要占一个方向。","价层电子对模型保留全部四个位置","sticks,128,120 tetra N : H H H;t,266,88 !一对孤电子;t,266,136 三个成键方向;t,180,207 四个电子域按四面体排列","题目问电子对模型，孤电子对不能省略。若只看原子的位置，得到的才是三角锥形的氨分子。"],
  ["C2025-广西-4","从硅氧结构单元判断构型","T,180,68 SiO₄⁴⁻;z,180,107 1 sand 15;z,180,154 4 clay 12;t,180,205 一个硅和四个氧怎样连接？","确定硅原子的成键方向数","c,180,114 O Si:O:O O;t,180,193 只示四根单键，略去氧上的电荷;t,180,214 硅上无孤电子对","四个氧各与中心硅形成一根单键，四个键域占据四个方向，硅上没有剩余的孤电子对。","四个氧分布在四面体顶点","sticks,180,115 tetra Si O;t,180,208 硅位于中心，硅氧四面体呈空间结构","四个成键方向尽量分开。孤立的正硅酸根可按正四面体判断，平面的十字形只能表示连接关系。"],
  ["C2025-河南-2","二氯甲烷的四个外围原子","c,180,115 H C:Cl:Cl H;t,180,207 结构式的上下左右只表示连接","先给甲烷的四个顶点定位","sticks,126,115 tetra C H;t,277,105 中心碳;t,277,139 四个氢;t,180,207 四根碳氢键伸向四面体的四个顶点","甲烷的碳没有孤电子对，四个成键方向在空间中按四面体排列。先确定这个骨架，再替换氢。","把其中两个小球换成氯","sticks,125,115 tetra C Cl Cl H H;t,270,90 氯原子较大;t,270,143 氢原子较小;t,180,207 两个氯和两个氢都直接与碳相连","用两个氯原子替换两个氢，成键方向仍为四个。核对球棍模型时既要数球，也要看大小和空间位置。"],
  ["C2026-浙江（6月）-4","比较水和二氧化碳的键角","c,180,87 O =C =O;c,180,155 H O H;t,180,204 先由连接关系判断电子域数","检查中心原子是否有孤电子对","vse,91,115 C line =O;vse,267,115 O water : : H H;t,91,178 碳上没有孤对;t,267,178 氧上有两对孤对;t,180,208 每个双键只算一个键域","二氧化碳中心有两个键域，无孤电子对。水分子的中心氧有两个键域，还要为两对孤电子留出位置。","把两个键的方向放回分子中","angle,92,106 180;angle,269,106 104.5;t,92,70 CO₂;t,269,70 H₂O;t,180,206 水的键角约为 104.5°","二氧化碳的两个键方向相反，键角为 180°。水分子弯折，氢氧氢键角较小。"],
  ["C2026-重庆-6","甲烷和磷鎓离子的键角","T,86,94 CH₄;T,274,94 PH₄⁺;z,86,140 4 slate 11;z,274,140 4 slate 11;t,180,202 两者都含四个氢，注意右侧带正电","核算四根单键形成前的价电子总数","z,86,95 4 slate 11;z,266,95 4 iris 11;t,86,130 碳的贡献;t,266,130 磷扣去一电子;t,180,172 CH₄　4 ＋ 4 ＝ 8;t,180,198 PH₄⁺　5 ＋ 4 − 1 ＝ 8","磷有五个价电子，四个氢各贡献一个。磷鎓离子带一个正电荷，所以总数要减去一，与甲烷的价电子总数相同。","四个键域都没有额外孤电子对","sticks,92,111 tetra C H;sticks,268,111 tetra P H;t,92,194 CH₄;t,268,194 PH₄⁺;t,180,216 同为正四面体，键角相等","八个价电子刚好形成四根单键，两种中心原子都没有孤电子对。四个相同的外围原子均匀分布，键角相同。"],
  ["C2022-江苏-5","硅烷和四氯化硅的中心原子","c,93,116 H Si:H:H H;c,267,116 Cl Si:Cl:Cl Cl;t,180,207 这里只表示成键关系","先看硅周围的电子域","met,116,117 Si tetra H H H H;t,264,102 四个键域;t,264,144 没有孤电子对;t,180,207 四个氢位于正四面体顶点","硅烷中，硅用四个价电子分别与四个氢成键。四个成键方向对称分布，极性效应彼此抵消。","把四个氢全部换成氯","met,120,117 Si tetra Cl Cl Cl Cl;t,270,94 每个键有极性;t,270,144 整体无极性;t,180,207 四个顶点都换成相同的原子","氯比硅更能吸引共用电子对，但四个相同的硅氯键仍按正四面体方向排列，四氯化硅与硅烷都没有极性。"],
  ["C2024-江西-2","星际分子中的氢氢键与氢氯键","c,180,89 H H;c,180,157 H Cl;t,180,207 比较共用电子对受谁吸引","两个氢原子的吸引能力相同","T,110,125 H;pair,180,120 * v;T,250,125 H;w,163,120 130 120;w,197,120 230 120;t,180,191 电子对没有偏向任何一端","两个氢原子的电负性相同，共用电子对不偏向任何一方，所以氢氢键是非极性键。","换成氯时电子对发生偏移","T,110,125 H;pair,206,120 ! v;T,250,125 Cl;w,175,91 232 91 !;t,111,162 δ＋;t,250,162 δ−;t,180,207 氢氯键为极性键","氯比氢更能吸引共用电子对。氯端带部分负电，氢端带部分正电，因此氢氯键的极性强于氢氢键。"],
  ["C2023-海南-4","二氟化氧的成键和极性","c,180,117 F O F;t,180,198 只画连接次序，暂不表示键角","给中心氧补上孤电子对","bent,180,107;pair,166,94 !;pair,194,94 !;t,180,173 两个键域、两对孤电子;t,180,202 分子呈折线形","氧有六个价电子，与两个氟成键后还剩两对孤电子。因此两个氧氟键之间的夹角不是 180°。","检查两个键偶极能否抵消","bent,180,100;w,206,94 249 121 !;w,154,94 111 121 !;w,180,116 180 162;t,180,207 两个方向有共同向下的分量","共用电子对偏向氟。两个氧氟键的极性方向并不相反，合成后仍有净效应，二氟化氧是极性分子。"],
  ["C2025-福建-8","分步失电子前后的超长碳碳键","sketch,180,121 binary;q,149,121 211 121;t,180,99 180.6 pm;t,180,211 Ar 简示芳环方向，省略外围连接","失去一个电子后重看中心键","sketch,180,117 binary 34;h,149,117 211 117;t,180,91 [Z]⁺·;t,180,195 奇数个电子，存在未成对电子;t,180,217 虚线按题图表示减弱的连接","中性分子两个中心碳都通过四根单键连接。按题图失去一个电子后，中心键画成虚线，此时总电子数为奇数，应检查未成对电子。","第二次失电子后只剩三个成键方向","vse,95,124 C⁺ plane Ar Ar Ar;vse,264,124 C⁺ plane Ar Ar Ar;t,180,190 两个中心碳均为 sp²;t,180,214 再加外围 40 个，合计 42 个","末态中原来的中心键消失，每个中心碳与三个碳连接，按平面三角形处理。与外围已经是 sp² 的四十个碳相加即可。"],
  ["C2025-上海-43","氯合铁配位体系的体积变为两倍","jar,84,57 ferric;w,120,104 224 104;t,171,87 加水;jar,257,57 #eed091;t,84,185 V;t,257,185 2V;t,180,210 只考虑题给配位平衡","先算稀释瞬间各浓度的变化","qty,95,110 配合物 游离铁离子 91;T,171,115 ×;qty,241,110 1 cˣ(Cl⁻) 82;t,180,166 前一比值不变，后一项放大 2ˣ 倍;t,180,207 分子、分母的浓度都先减半","把浓度商拆成两部分。含铁微粒的浓度比不变，氯离子浓度减半使它的 x 次方变为原来的 1/2ˣ。","用浓度商判断平衡移动","T,83,91 Fe³⁺ ＋ xCl⁻;T,271,91 [FeClₓ]³⁻ˣ;w,201,74 156 74 !;w,156,97 201 97 ?;t,180,139 !Q ＝ 2ˣ K ＞ K;w,259,164 105 164 !;t,180,207 游离铁离子的物质的量增加","稀释瞬间浓度商大于平衡常数，平衡向解离方向移动。这里比较的是游离铁离子的物质的量，还要与浓度变化区分开。"],
  ["C2025-上海-44","三氯合铁在总铁中占多少？","met,180,119 Fe tri Cl Cl Cl;t,180,202 示意结合的氯离子数，省略水配体","把各形态浓度除以游离铁浓度","t,48,76 x;t,48,123 Cl⁻;z,127,118 1 jade 7;z,182,118 2 jade 7;z,241,118 3 clay 7;z,309,118 4 jade 7;t,84,76 0;t,127,76 1;t,182,76 2;t,241,76 !3;t,309,76 4;t,84,124 无;t,180,172 游离项为 1，结合 x 个氯的项为 Kₓcˣ(Cl⁻);t,180,208 !目标项对应 x ＝ 3","先把所有浓度用同一个参照量表示。题给的是累积常数，所以各项直接乘以游离氯离子浓度的相应次方。","目标项除以五项之和","qty,180,113 !K₃×12³ 1＋K₁×12＋K₂×12²＋K₃×12³＋K₄×12⁴ 290;w,180,150 180 175 !;t,180,202 结果必须介于 0 和 1 之间","把 12 mol/L 代入各项。分母还要计入未配位的铁，对应最前面的 1。最终所得分数没有单位。"],
  ["C2025-浙江（6月）-3","同周期钠和镁的原子半径","pt,187,119 3 3 *Na !Mg;t,180,192 两个原子占据的电子层数相同","比较电子层数与核电荷数","atom,94,117 Na 281;atom,266,117 Mg 282;t,94,201 11 个质子;t,266,201 12 个质子","钠和镁的电子都分布在三个电子层中。沿第三周期向右，镁的核内比钠多一个质子。","同层电子受到的吸引增强","ion,90,114 Na ochre 35;ion,265,114 Mg azure 28;w,154,114 198 114;t,180,182 从钠到镁，原子半径减小;t,180,208 只示相对大小","同周期主族元素从左到右，核对外层电子的吸引通常增强，电子云收缩。因此镁的原子半径小于钠。"],
  ["C2026-浙江（1月）-5","氯离子和溴离子谁更容易失电子？","pt,187,118 3 4 *Cl !Br;t,180,202 两种卤素位于同一主族","把还原性还原成失电子能力","ion,88,112 Cl⁻ jade 22;ion,265,112 Br⁻ iris 29;w,105,92 141 64;w,288,88 324 60;t,144,53 e⁻;t,326,49 e⁻;t,180,202 比较哪种阴离子更容易被氧化","还原剂在反应中失去电子。比较两种阴离子时，应判断外层电子受到的束缚有何不同。","看卤素单质置换反应的方向","T,80,91 Cl₂;T,80,152 2Br⁻;w,125,86 221 86;w,125,147 221 147 !;T,274,91 2Cl⁻;T,274,152 Br₂;t,173,70 得电子;t,173,131 !失电子;t,180,207 溴离子的还原性较强","同主族向下，卤素的非金属性减弱。氯气能氧化溴离子生成溴，说明溴离子比氯离子更易失电子。"],
  ["C2026-浙江（6月）-1","催化剂中的钒在周期表哪里？","T,180,75 V　原子序数 23;box,133,127 3d 00000;box,283,127 4s 0;t,180,207 先扣去氩原子已有的十八个电子","给余下五个电子安排位置","box,133,111 3d 11100;box,283,111 4s 2;t,180,193 基态价电子排布为 3d³4s²","钒在氩的电子排布之外还有五个电子。基态原子中，三个电子分占三个 3d 轨道，两个占据 4s 轨道。","在第四周期找到钒的邻居","t,180,72 第四周期的左端;t,45,118 K;t,97,118 Ca;t,149,118 Sc;T,201,118 Ti;T,253,118 !V;t,305,118 Cr;q,27,135 327 135;h,123,95 123 155 ?;t,218,176 从钪开始进入 d 区;t,180,210 钒是过渡金属","钒的电子占据第四层，处在第四周期的 d 区。3d 轨道尚未充满，属于过渡金属元素。"],
  ["C2025-北京-4","乙腈的碳链和氰基","c,180,116 H₃C C ~N;t,180,199 两个碳原子的局部构型要分开看","先找氰基碳两侧的两个方向","c,180,116 H₃C !C ~N;h,94,141 266 141 ?;t,180,177 三键与单键各占一个方向;t,180,206 C—C≡N 三个原子共线","氰基中的碳有两个成键方向，与它相连的甲基碳、氮在同一条直线上。这个结论只适用于三个原子。","再把甲基上的三个氢补齐","vse,124,109 C tet H C H H;q,193,114 232 122;q,192,120 231 128;q,194,108 233 116;T,247,127 N;t,180,205 甲基碳有四个成键方向","甲基碳同时与三个氢和氰基碳成键，四个方向近似四面体排布。因此不能把整个乙腈分子画成所有原子共面。"],
  ["C2025-黑吉辽蒙-3","一氧化二氯与水反应前后","c,89,93 Cl O Cl;c,269,93 H O H;w,180,114 180 142;c,180,169 H O Cl;t,180,210 只画三种分子的连接关系","观察次氯酸中氧的价电子","c,180,128 H O Cl;pair,172,108 !;pair,172,148 !;t,180,78 两个单键，两对孤电子;t,180,202 一个氢和一个氯均直接连氧","次氯酸的中心原子是氧。氧用两个价电子分别和氢、氯形成单键，还留下四个电子形成两对孤电子。","把另外两种分子与它对照","sum,180,77 2 2 Cl₂O;sum,180,126 2 2 H₂O;sum,180,175 2 2 HClO;t,180,212 绿球为键域，双点为孤电子对","三个中心氧的电子域数都是四，因此价层电子对模型均为四面体。若只看原子排列，三个分子都呈 V 形。"],
  ["C2026-江西-2","电子对呈平面三角形，原子呈 V 形","vse,180,124 X plane A B C;t,180,207 先画三个电子域占据的方向","用一对孤电子替换一个方向的原子","vse,180,114 X fold : A B;t,180,183 剩下两个成键方向;t,180,211 需要两个键域和一对孤电子","平面三角形对应三个电子域。若分子为 V 形，就只有两个方向连着原子，另外一个方向属于孤电子对。","区分两种同为 V 形的分子","vse,89,114 S fold : =O =O;vse,267,114 O water : : F F;t,89,181 SO₂　三组;t,267,181 OF₂　四组;t,180,210 判断电子对模型时还要数孤对","二氧化硫的中心硫只有一对孤电子，符合条件。二氟化氧的氧上有两对孤电子，价层电子对模型为四面体。"],
  ["C2023-湖北-7","纤维素在碱液中的溶解现象","jar,85,59 water;jar,276,59 #c9d8d9 #b0beb3;w,122,108 238 108;t,180,91 回温;t,85,184 低温溶解;t,276,184 稳定性下降;t,180,211 只示分散状态变化","由多条链之间的氢键入手","chain,51,80 13 21 11;chain,51,155 13 21 11;t,90,110 OH;t,177,110 OH;t,260,110 OH;t,90,148 O;t,177,148 O;t,260,148 O;h,94,114 94 133;h,181,114 181 133;h,264,114 264 133;t,180,206 局部示意，虚线连接不同的纤维素链","纤维素含许多羟基，链间氢键使链彼此结合，不易分散。低温碱液可改变这些相互作用，帮助链分散。","按题给的先后顺序判断","chain,52,60 8 31 19 *;chain,61,131 8 30 18 %;w,78,97 78 125 !;w,179,101 179 76 !;t,180,185 低温碱液中链能够分散;t,180,210 回温后溶液反而不稳定","从题给现象出发，低温有利于纤维素在该碱液中溶解。不能套用多数固体升温后溶解度增大的经验。"],
  ["C2022-天津-3","氟化氢和氯化氢的汽化","c,92,110 H F;c,272,110 H Cl;t,180,193 二者都是极性分子","看分子间能否形成氢键","network,180,118 F;t,180,88 !F…H 之间有氢键;t,180,191 只表示连接次序，不代表氢键链的形状","氟的电负性大且半径小，氟化氢分子间可形成氢键。氯化氢分子间没有这样的典型氢键。","比较分开相邻分子的难易","c,79,107 H F;c,281,107 H F;h,113,107 245 107;w,111,142 57 142;w,249,142 303 142;t,180,199 氟化氢的沸点高于氯化氢","氟化氢汽化还要克服氢键带来的额外吸引。不能只看相对分子质量，误判较轻的氟化氢沸点较低。"],
  ["C2024-湖南-2","食盐水中水分子的取向","water,158,106;t,180,199 先在分子结构中区分氢端和氧端","先标出水分子的两种带电端","bent,180,98 O H H;t,180,75 !δ−;t,112,157 %δ＋;t,248,157 %δ＋;t,180,203 氧端带部分负电，氢端带部分正电","氧吸引共用电子对的能力强于氢，氧端带部分负电，两个氢端带部分正电。","异号相吸，检查哪一端朝里","hydrate,91,120 +;hydrate,269,120 -;t,91,190 氧端朝里;t,269,190 氢端朝里;t,180,214 红球代表氧，白球代表氢","钠离子带正电，应吸引水分子的氧端。氯离子带负电，应吸引水分子的氢端。图示只比较朝向，不表示实际水合数。"],
  ["C2024-重庆-3","同时检查杂化与氢键两个条件","c,180,91 H₃C CH₂ NH₂;c,180,158 H₂C =CHBr;t,180,207 先看原子周围的成键方向","羧基中的碳是否符合条件？","c,180,114 H₃C !C:=O O H;t,180,184 三个成键方向，采用 sp² 杂化;t,180,209 羰基双键只占一个方向","乙酸的羧基碳连接甲基碳和两个氧，共有三个成键方向，符合题中的杂化条件。","检查能否与水形成氢键","c,107,110 H₃C C:=O O H;h,195,110 250 110;water,262,110;t,180,197 羧基氢与水分子中的氧形成氢键","乙酸还有氧氢键和带孤电子对的氧，能与水形成氢键。两个条件同时成立才符合要求。"],
  ["C2022-北京-15","黄铁矿中铁原子的排布","cell,111,185 95 slate . slate;t,180,211 从 FeS₂ 晶胞中单独取出铁原子","顶点和面心各贡献多少铁？","cell,40,177 87 clay;cell,201,177 87 . . jade;t,99,208 顶点 8 × ⅛;t,263,208 面心 6 × ½","顶点由八个晶胞共用，面心由两个晶胞共用。两部分折合一个和三个铁原子，合计四个。","根据化学式补足硫的数目","z,180,82 4 slate 10;z,180,129 8 ochre 8;t,180,58 4 个 Fe;t,180,160 8 个 S;t,180,190 晶胞质量为 4 × 120/Nₐ g;t,180,214 再除以换算成 cm³ 的晶胞体积","每个铁原子对应两个硫原子。按四个 FeS₂ 的质量计算晶胞质量，如果棱长以纳米给出，要先换成厘米再立方。"],
  ["C2026-山东-7","把二氧化碳中的氧换成硫","c,180,88 O =C =O;c,180,154 S =C =S;t,180,207 关注中心碳的成键方向","每个双键都只占一个方向","c,180,114 S =C =S;w,159,85 119 85;w,201,85 241 85;t,180,168 中心碳没有孤电子对;t,180,202 两个双键分别占据左、右方向","氧和硫都能与碳形成双键。两个双键共用完碳的四个价电子，中心没有孤电子对，只有两个键域。","把两种分子的成键方向对齐","sticks,180,90 line C O;sticks,180,153 line C S;h,122,108 122 134 ?;h,180,108 180 134 ?;h,238,108 238 134 ?;t,180,209 两者都是直线形，键角为 180°","同为两个键域且无孤电子对，两种分子都有相反的两个成键方向。示意图只比较构型，不比较实际键长。"],
  ["C2023-山东-3","从成键方向判断分子极性","c,180,117 S =C =S;t,180,201 从只有两个成键方向的分子开始","排查键偶极相互抵消的结构","met,94,115 S tri O O O;met,270,115 Si tetra F F F F;t,94,195 SO₃;t,270,195 SiF₄;t,180,217 只画成键方向，不表示键级","二硫化碳呈直线形，三氧化硫呈平面三角形，四氟化硅呈正四面体。相同的外围原子对称排列，键偶极相互抵消。","给三氟化氮的氮补上一对孤电子","met,130,110 N tetra . F F F;pair,130,75 !;t,267,100 一对孤电子;t,267,139 三角锥形;t,180,202 三个氮氟键的极性效应不能抵消","氮的三个成键方向和一对孤电子使分子呈三角锥形。三个氮氟键的极性方向合成后不为零，所以分子有极性。"],
  ["C2025-四川-3","电石中的碳怎样分配价电子？","T,180,80 CaC₂;box,111,126 C·2s 2;box,235,126 C·2p 110;t,180,209 先看一个中性碳原子的价电子","把钙给出的两个电子也数进去","ion,67,117 Ca²⁺ azure 26;z,230,91 4 slate 7;z,230,121 4 slate 7;z,230,151 2 clay 7;t,180,193 碳原子团共 2 × 4 ＋ 2 ＝ 10 个价电子","电石含钙离子和 C₂²⁻。两个中性碳原子原有八个价电子，再计入负二价电荷对应的两个电子，合计十个。","先分给三键，再补两端孤电子对","T,69,118 Ca²⁺;c2,216,118 charge;t,180,177 *中间六点为三对共用电子;t,180,207 !两端各保留一对孤电子","三对共用电子占六个，两端各一对孤电子再占四个。两个碳周围都达到八电子结构。方括号和电荷标在整个阴离子外。"],
  ["C2025-安徽-5","次氟酸中的三个原子怎样连接？","T,180,84 HOF;t,180,117 氢、氧、氟的价电子数;z,68,156 1 azure 6;z,154,156 6 clay 5;z,278,156 7 jade 5;t,68,191 H;t,154,191 O;t,278,191 F","先确定中间的原子，再补孤电子对","c,180,87 H O F;lewis,180,149 H O:ud F:udr;t,180,196 共用 2 对，孤电子 5 对","氢和氟通常各形成一根单键，氧可作中心。总数是十四个价电子，扣去两根单键的四个电子后，给氧补两对、氟补三对孤电子。","按电负性分配两对成键电子","c,180,130 H O F;w,145,103 169 103;w,191,103 217 103;t,131,166 ＋1;t,180,166 0;t,229,166 −1;t,180,208 氧从氢分得一个，又让给氟一个","比较每根键中两端原子的电负性。氧比氢强、比氟弱，分配两根键的电子时一得一失，因此这里氧的化合价是零。"],
  ["C2025-重庆-7","两根氮氮键的长度","nLength,92,123 113;nLength,257,123 186;t,92,84 N₂O;t,257,84 N₂O₃;t,92,169 113 pm;t,257,169 186 pm;t,180,207 只画相邻的两个氮原子","把左端氮原子的中心对齐","nLength,119,90 113 jade;nLength,140,160 186;h,87,62 87 185;w,155,127 191 127;t,255,95 113 pm;t,255,165 186 pm;t,180,211 两者成键的原子种类相同","比较键长要看两个原子核之间的距离。两根键都连接氮原子，排除了两个原子种类不同造成的半径差异。","同种原子间短键通常较强","c,100,120 N ~N;c,260,120 N N;t,100,78 N₂O 中的主要键型;t,260,78 N₂O₃ 中的单键;t,100,167 *较短，较强;t,260,167 较长，较弱;t,180,210 根据键长判断氮氮键能的大小关系","N₂O 的氮氮键很短，键级较高，可用主要共振式中的三键帮助理解。与 N₂O₃ 中较长的氮氮单键相比，它的键能较大。"],
  ["C2026-云南-10","α 位脱氢偶联时的键型","c,180,123 Ph C:+CH₃:+NH₂ H;t,180,208 取出一个反应物，Ph 表示苯基","先追踪两个分子各自脱去的氢","c,94,121 Ph C:+CH₃:+NH₂ !H;c,265,121 !H C:+CH₃:+NH₂ Ph;t,180,202 红色氢所连的 C—H 键为极性键","把两个分子的苄位碳面对面排好。光催化过程中先脱去这两个碳上的氢，断开的是两根碳氢极性共价键。","将碳碳偶联和放氢分别核对","c,149,118 Ph !C:+CH₃:+NH₂ !C:+CH₃:+NH₂ Ph;c,294,118 H !H;t,149,207 !新形成 C—C;t,294,207 !新形成 H—H","苄位碳之间形成碳碳键，氢气中形成氢氢键。二者都是非极性键。注意把这些新形成的键与前一步断裂的键分开。"],
  ["C2026-湖北-9","机械力作用下的四元环","cyclo4,180,125;t,180,211 局部简图，Ph 为苯基，B 表示酰胺片段","对齐断裂前后保留的取代基","cyclo4,102,127 break;c,261,118 Ph CH =CH B;t,256,161 一个产物片段;t,180,211 红色两边不再连接，横边变为双键","把苯基和酰胺片段留在原来的两端。一个四元环变成两个分子时，连接上下两部分的两根碳碳单键要断开。","分别追踪消失的键和新出现的键","c,180,84 C !C;h,180,64 180 106;t,180,126 两根这样的单键消失，各断一根 σ 键;c,180,160 C =*C;t,180,202 另两根单键保留并各增加一根 π 键","碳碳单键只含一根 σ 键。消失的两根单键对应 σ 键断裂，而保留的两根单键变成双键时又各增加一根 π 键。"],
  ["C2023-湖北-2","成对过程和同族变化怎样区分？","jar,94,54 water #e1e1d7;t,252,99 难溶固体;t,252,162 溶液中的离子;w,238,110 238 141;w,266,141 266 110;t,180,208 从沉淀溶解平衡入手","用方向相反的箭头表示两个过程","T,74,92 沉淀;T,286,92 溶解;w,114,75 245 75;w,245,101 114 101 !;T,74,157 氧化;T,286,157 还原;w,114,151 245 151;T,180,141 电子;t,180,205 上行相互转化，下行得失电子相伴","一定条件下，沉淀与溶解同时发生。氧化还原反应中，失电子的过程必定伴随得电子的过程。","看锂、钠、钾体现什么关系","ion,83,105 Li ochre 13;ion,182,105 Na ochre 22;ion,281,105 K ochre 28;w,57,154 303 154;t,180,184 电子层渐多，金属性逐渐增强;t,180,211 顺着同一主族的递变","从锂到钾是在同一方向上比较元素性质的变化，没有描述两个相反过程如何相互联系。"],
  ["C2022-重庆-1","北斗卫星计时用的铷原子钟","satellite,180,126;t,180,207 找出计时材料中的元素 Rb","由核外电子数确定最外层电子","T,180,72 Rb　37 个电子;t,111,122 与氪相同的 36 个;box,269,114 5s 1;t,180,201 在第五层多出一个电子","铷原子比氪原子多一个电子，多出的电子占据 5s 轨道，因此最外层只有一个电子。","沿第ⅠA 族向下定位","pt,187,126 2 5 *Li *Na *K !Rb;t,180,213 铷处在钾的下方，属于碱金属","铷位于第五周期第ⅠA族，与锂、钠、钾同族。这个位置与它最外层只有一个电子相符。"],
  ["C2023-江苏-4","碳、硅、锗在周期表中的位置","pt,187,120 2 4 *C *Si *Ge;t,180,205 三种元素均在第 ⅣA 族","沿同一主族比较电子层数","radius,180,114 CSiGe 15 24 31;t,75,178 两层;t,180,178 三层;t,285,178 四层;t,180,207 三种原子的半径依次增大","由碳到硅再到锗，电子层数逐渐增加，同主族原子的半径通常增大。","寻找金属和非金属交界附近的元素","pt,187,116 2 4 %B *Si *Ge %As;trace,113,69 ! V100_H150_V132_H187_V164;t,180,197 硅和锗位于交界附近;t,180,217 可在附近寻找半导体材料","沿周期表的金属与非金属交界线观察，硅和锗的导电性介于金属与绝缘体之间，是常见的半导体材料。"],
  ["C2022-山东-16","镍锌笼形包合物中的苯环","a,94,122;a,265,122;h,50,122 137 122;h,223,122 308 122;t,180,192 题设每个苯环只有一半属于该晶胞;t,180,215 节选两个苯环，虚线表示均摊","先把四个苯环折算成完整分子","a///23,62,107;a///23,139,107;a///23,216,107;a///23,293,107;h,34,107 90 107;h,111,107 167 107;h,188,107 244 107;h,265,107 321 107;T,180,163 4 × ½ ＝ 2;t,180,203 一个晶胞折合两个苯分子","原图有四个苯环。按题设对每个苯环乘二分之一，不能把苯环上每个碳原子再按顶点或棱心重复均摊。","再对比两种金属的配位位置","met,90,125 Ni plane C C C C;met,268,125 Zn axial N N N N N N;t,90,201 镍周围 4 个;t,268,210 锌周围 6 个","只画与金属直接相连的原子。镍与四个氰根的碳端相连。锌除平面内四个氮外，上下各另有一个氮。"],
  ["C2022-辽宁-2","碳酸根平面内的三个氧","T,180,79 CO₃²⁻;z,180,123 3 clay 14;t,180,178 三个氧如何围绕中心碳排列？","按一个共振式数成键方向","vse,180,127 C plane =O O⁻ O⁻;t,180,204 双键和两个单键各占一个方向","选取一种共振式。碳与三个氧分别成键，中心碳无孤电子对。计数时碳氧双键只算一个方向。","三个方向在同一平面内展开","sticks,180,119 plane C O;h,130,148 230 148 ?;h,180,61 130 148 ?;h,180,61 230 148 ?;t,180,190 三个氧等价，键角约 120°;t,180,212 虚线只标外围三角形","三个成键方向按平面三角形分布，碳位于三角形中心。实际碳酸根中的三个碳氧键等价。"],
  ["C2023-浙江（1月）-3","核对三氟化硼的空间构型","c,180,126 F B:F F;t,180,199 结构式中的直角只表示连接","先数硼的三个价电子","box,91,110 2s 2;box,239,110 2p 100;t,180,193 基态硼原子的最外层有三个电子","硼原子有三个价电子，可与三个氟各形成一根单键。硼上不再保留孤电子对。","让三个键域尽量分开","vse,180,122 B plane F;t,180,185 每两个成键方向的夹角均为 120°;t,180,211 三个氟与中心硼共面","三个成键方向在同一个平面内均匀排列。三氟化硼是平面三角形分子，不能给硼再补一对孤电子。"],
  ["C2023-湖南-2","氨的球棍图中能看见孤电子对吗？","sticks,180,114 pyr N H;t,180,199 球棍模型标出氮和三个氢","从氮的电子数补回未画出的部分","z,180,89 5 jade 11;h,193,64 193 118 !;z,145,149 3 slate 9;t,137,185 三个参与成键;t,261,152 !两个未成键;t,180,211 氮有五个价电子","三个氮氢键各使用氮的一个价电子，还有两个未成键电子组成一对孤电子。普通球棍图没有单独标出这个位置。","分别画电子对模型和分子构型","sticks,93,115 tetra N : H H H;sticks,267,115 pyr N H;t,93,197 四面体排列;t,267,197 三角锥形;t,180,218 两个模型所表示的对象不同","画价层电子对模型时要把孤电子对占据的方向计入。只保留氮和氢的位置，才得到氨分子的三角锥形构型。"],
  ["C2024-浙江（6月）-17","钾、氯、氧在晶胞中各占什么位置？","cell,41,187 99 slate . jade clay;kit,232,88 slate 氯;kit,232,127 jade 钾;kit,232,166 clay 氧;t,180,215 先区分顶点、面心和体心","面心钾与体心氧怎样均摊？","cell,36,179 93 . . jade clay;t,255,89 钾 6 × ½ ＝ 3;t,255,126 氧 1 × 1 ＝ 1;t,255,163 氯 8 × ⅛ ＝ 1;t,180,211 由粒子数之比写出 K₃ClO","面心的钾由两个晶胞共用，体心的氧由本晶胞独占。另有八个顶点的氯合计一个，故钾、氯、氧之比为 3∶1∶1。","以氯为中心接上邻胞","halo12,105,130 slate jade;kit,229,97 slate 中心 Cl⁻;kit,229,143 jade 近邻 K⁺;t,266,180 3 × 4 ＝ 12;t,180,217 每组四个钾分布在同一坐标平面","氯位于顶点，只看一个晶胞会漏掉其余方向的钾离子。通过这个顶点的三个坐标平面上各有四个等距的近邻。"],
  ["C2022-江苏-3","冰晶石中的钠离子和铝离子","ion,93,110 Na⁺ ochre;ion,268,110 Al³⁺ azure;t,180,184 先求两种离子的核外电子数","比较离子核外的电子层结构","atom,92,118 Na⁺ 28;atom,266,118 Al³⁺ 28;t,92,194 11 − 1 ＝ 10;t,266,194 13 − 3 ＝ 10","钠失去一个电子，铝失去三个电子，两种离子的核外电子数相同，电子层结构也相同。","再比较核内的质子数","ion,95,110 Na⁺ ochre 34;ion,266,110 Al³⁺ azure 20;t,95,172 11 个质子;t,266,172 13 个质子;t,180,207 电子在铝离子中受核吸引更强，半径较小","电子层结构相同时，核电荷数越大，对电子云的吸引越强。铝离子的半径小于钠离子的半径。"],
  ["C2023-天津-5","用氧化物熔点比较碳硅非金属性吗？","T,85,91 CO₂;T,270,91 SiO₂;z,85,132 2 clay 11;z,270,132 2 clay 11;t,180,188 氧与中心元素的原子个数比均为 2∶1","先区别分子晶体和共价晶体","c,75,114 O =C =O;netSi,258,113;t,75,195 独立分子;t,258,195 硅氧网络;t,180,217 右图仅画连接关系的局部","干冰由独立的二氧化碳分子组成，石英中硅氧键连接成空间网络。熔点差主要反映两类晶体的构造不同。","改看同主族氢化物的稳定性","sticks,91,112 tetra C H;sticks,267,112 tetra Si H;t,91,192 CH₄;t,267,192 SiH₄;t,180,215 甲烷热稳定性较高","比较同主族的简单氢化物时可考察分子内键的强弱。甲烷比硅烷更难分解，可以用来比较碳和硅的非金属性。"],
  ["C2024-江苏-1","月壤磷酸盐中的第二周期元素","T,87,77 磷酸盐片段;vse,201,117 P tet O O O O;t,180,206 只示磷与氧之间的成键方向","从氧的基态电子排布看最高电子层","box,78,111 1s 2;box,153,111 2s 2;box,265,111 2p 211;t,180,195 最高占据能级为 2p，最高层为第二层","氧的八个电子填入 1s、2s 和 2p 轨道，最高占据电子层序数为二，故氧位于第二周期。","核对其他元素的周期","atom,91,114 O 26;t,255,88 磷　第三周期;t,255,128 钙　第四周期;t,255,168 铁　第四周期;t,180,208 氧原子的电子只占据两层","磷有三个电子层，钙、铁的基态原子都有电子进入第四层。判断周期时看最高电子层，不直接看价电子个数。"],
  ["C2024-江苏-4","明矾中的氧和硫","T,180,75 KAl(SO₄)₂·12H₂O;z,180,124 4 clay 11;z,180,157 1 ochre 13;t,180,202 观察每个硫酸根中氧、硫两种元素","找同主族中位置靠上的元素","pt,187,119 2 3 *O !S;t,180,183 氧在硫上方，电子层更少;t,180,210 氧的电负性比硫大","氧与硫同属第ⅥA族。氧原子半径较小，吸引成键电子的能力较强，所以氧的电负性较大。","再看氢化物时要考虑分子间作用","network,158,106 O;t,180,179 虚线表示水分子间的氢键;t,180,206 水的沸点比硫化氢高","水分子之间能形成氢键，硫化氢分子之间没有同样的典型氢键。沸点次序还与分子间作用有关。"],
  ["C2024-河北-9","高氯酸铵中的两种离子","T,180,71 NH₄ClO₄;w,167,83 105 119;w,193,83 255 119;T,92,147 NH₄⁺;T,268,147 ClO₄⁻;t,180,198 分开看两个离子的中心原子","先确定铵根的电子域数","sticks,104,112 tetra N H;t,255,95 5 ＋ 4 − 1 ＝ 8;t,255,134 四对成键电子;t,180,203 氮周围没有孤电子对","氮的五个价电子与四个氢的电子相加，再扣除正电荷对应的一个电子，恰好形成四个氮氢键。","比较高氯酸根与铵根的方向数","sticks,91,112 tetra N H;sticks,269,112 tetra Cl O;t,91,195 NH₄⁺;t,269,195 ClO₄⁻;t,180,217 两个中心原子都没有孤电子对","高氯酸根的氯与四个氧分别成键，四个键域按四面体排列。两种离子的价层电子对模型与空间构型均为正四面体。"],
  ["C2023-湖北-9","甲烷与水的价层电子对排布","c,88,115 H C:H:H H;c,272,115 H O H;t,180,204 先把键域和孤电子对分别计数","两个中心原子的电子域数是否相同？","sum,180,91 4 0 CH₄;sum,180,150 2 2 H₂O;t,180,196 绿球为键域，双点为孤电子对;t,180,218 两者的电子域总数均为四","甲烷的中心碳有四对成键电子。水的中心氧有两对成键电子和两对孤电子。两者的电子对模型都是四面体。","去掉孤电子对后再比较分子构型","sticks,91,114 tetra C H;sticks,270,104 bent O H;t,91,196 正四面体;t,270,196 V 形","去掉孤电子对的位置后，甲烷的四个方向仍都连着氢，水只剩两个连接氢的方向。因此两个分子的空间构型不同。"],
  ["C2024-湖北-5","电子对模型能直接等同于分子构型吗？","T,180,71 水分子;c,180,129 H O H;t,180,200 只画连接关系，随后补上孤电子对","把氧周围的四个位置全部计入","sticks,123,118 tetra O : : H H;t,267,101 两个氢;t,267,145 两对孤电子;t,180,206 价层电子对按四面体方式排布","先用价层电子对互斥模型找出水分子中心氧周围的电子排布。两对孤电子也占空间，不能漏掉。","只保留原子位置观察分子","sticks,116,100 bent O H;angle,265,105 104.5;t,180,203 三个原子构成 V 形","孤电子对会影响键角，但不代表原子位置。电子对呈四面体排布，实际分子呈 V 形，这就给出了反例。"],
  ["C2023-河北-6","甲烷的电子对模型与分子构型","c,180,115 H C:H:H H;t,180,205 先检查中心碳有没有孤电子对","四个方向都对应一个氢原子","sticks,117,116 tetra C H;t,267,96 四个键域;t,267,143 零对孤电子;t,180,204 两种模型都对应正四面体","甲烷的碳用四个价电子形成四根单键。四个方向的外端都是氢原子，因此电子对模型和分子构型一致。","同为 V 形的分子呢？","vse,90,109 S fold : O O;vse,268,109 O water : : H H;t,90,176 SO₂　sp²;t,268,176 H₂O　sp³;t,180,206 只示成键方向，两个中心的孤对数不同","二氧化硫和水都呈 V 形。前者中心原子有三个电子域，后者有四个，所以相同的分子构型不保证相同的杂化方式。"],
  ["C2022-福建-14","氟化物加合物中的两种结构单元","T,180,80 [BrOF₂][AsF₆]·xKrF₂;c,180,133 F Kr F;t,180,180 图中哪一种原子能代表一个阴离子？;t,180,209 直线形分子可用中心氪原子计数","把每一个八面体记为一个砷中心","met,92,126 As axial F F F F F F;c,259,122 F Kr F;t,92,211 一个 AsF₆⁻;t,259,173 一个 KrF₂","用一个砷原子代表一个阴离子，用一个氪原子代表一个氟化氪分子。对中心原子均摊，就能避开外围氟原子的干扰。","再用中心原子的数目比核对系数","z,184,94 4 iris 10;t,180,66 砷中心的比例份数;z,184,161 8 azure 9;t,180,134 氪中心的比例份数;t,180,207 Kr∶As ＝ 2∶1，故 x ＝ 2","原图中每四个砷中心对应八个氪中心。每个阴离子恰好配一个阳离子，因而每一对阴阳离子配两个 KrF₂。"],
  ["C2024-浙江（1月）-17","肼的一端结合质子后","hydrazine,180,118 1;t,180,184 N₂H₄ ＋ H⁺ → N₂H₅⁺;t,180,212 怎样比较两端的 H—N—H 键角？","看哪一端还保留孤电子对","hydrazine,180,128 2;t,116,191 —NH₂;t,246,191 —NH₃⁺;t,180,216 红点为孤电子对，红色氢为新结合的氢","结合质子的一端用孤电子对形成新的氮氢键。另一端仍保留一对孤电子，比较两端时不能只数氮氢键。","比较孤电子对与键合电子对的排斥","vse,93,119 N pyr : H H N;vse,266,119 N⁺ tet H H H N;t,93,209 *排斥较强，键角小;t,266,209 键角相对较大","两端氮原子周围都有四个电子域。氨基一侧有一对孤电子，对成键电子对排斥更强，所以这一侧的 H—N—H 键角较小。"],
  ["C2022-海南-10","卤素怎样影响取代乙酸？","c,180,92 Cl CH₂ COOH;c,180,161 I CH₂ COOH;t,180,207 只替换卤素，比较吸电子作用","先比较同族元素的原子大小","dihalogen,97,124 Cl 64 19;dihalogen,258,124 I 88 24;t,97,180 氯原子较小;t,258,180 碘原子较大;t,180,211 同种原子形成单键，Cl—Cl 较短","沿卤素一族向下，原子半径增大。氯原子比碘原子小，所以同为两个相同卤素原子形成的单键，氯氯键要短一些。","再比较失去质子后的阴离子","c,180,92 !Cl CH₂ COO⁻;c,180,159 I CH₂ COO⁻;w,240,66 126 66 !;w,231,133 169 133;t,180,204 箭头示吸电子作用，氯强于碘","比较羧酸根阴离子的稳定性。氯的吸电子作用较强，使相邻羧酸根的负电荷更分散，对应的氯代乙酸更容易失去质子。"],
  ["C2026-重庆-12","从占据的四个轨道反推 X","box,84,107 1s 2;box,151,107 2s 2;box,259,107 2p 000;t,180,191 注意数有电子的格子，而非电子总数","两个 p 电子分占不同轨道","box,84,108 1s 2;box,151,108 2s 2;box,259,108 2p 110;t,180,177 1 ＋ 1 ＋ 2 ＝ 4 个轨道;t,180,207 X 为碳，结合题设可得 Y 为氮","逐格数出四个已占轨道，确定碳。第二周期中，碳与氮的 p 电子数之和为五，对应第三周期的氯原子最外层 p 电子数。","由二价离子反推 W 的核电荷","electrons,123,74 28;t,254,79 K 层 2 个;t,254,119 L 层 8 个;z,116,154 12 clay 5;t,254,159 M 层 12 个;t,180,202 W²⁺ 有 22 个电子，W 的序数为 24","M 层电子数比 K、L 两层之和多二，因此离子共二十二个电子。中性原子再增加两个电子，对应铬，其最高正价高于氮。"],
  ["C2025-海南-9","在瓜馥木成分中筛选手性碳","sketch,163,123 fused;t,180,216 留意两个环相接处和醇羟基附近","先排除不饱和碳和重复取代基","sketch,104,123 fused 789f;t,268,85 红点中三个位于;t,268,109 双键或羰基;t,268,146 左下支链的碳;t,268,169 接两个相同甲基;t,180,217 以上四个位置都不计入","碳碳双键和羰基上的碳不符合四面体条件。左下角支链的分叉碳虽然饱和，但接着两个甲基，也应排除。","比较两个环相接处的不同路径","sketch,113,123 fused 0125;t,271,86 两个共用碳;t,271,120 含羟基的环碳;t,271,154 连支链的环碳;t,180,216 四个红点各有四种不同的取代路径","从每个红点出发，遇到相同的第一层碳时继续向外比较。共用边两端、连接羟基的环碳和连接支链的环碳都满足条件。"],
  ["C2025-福建-2","只数虚框中头孢菌素的碳","sketch,180,116 ceph;t,180,215 R 在统计范围外，羧基采用缩写","先单独找出四个羰基","sketch,180,116 ceph 17dg;t,180,214 两处酰胺、一个羧基和一处酯基","从左往右找羰基。酰胺、环内酰胺、羧基和酯基各有一个羰基碳。图中红色 COOH 只计其中的一个碳。","最后再数碳碳双键的两端","sketch,180,108 ceph bc;t,180,199 一根 C＝C 增加 2 个 sp² 碳;t,180,219 4 ＋ 2 ＝ 6","六元含硫环里还存在一根碳碳双键，它的两个碳都是 sp² 杂化。将这两个加到四个羰基碳上，注意不要把氧和氮计入。"],
  ["C2026-湖北-3","氯化钡形成时电子转给谁？","lewis,65,119 Cl:uldR;lewis,180,119 Ba:LR;lewis,295,119 Cl:urdL;t,180,174 两个氯原子与一个钡原子;t,180,208 先数各原子的最外层电子","钡的两个电子分送给两个氯","lewis,58,126 Cl:uldR;lewis,302,126 Cl:urdL;T,180,131 Ba²⁺;w,148,104 88 104;w,215,104 272 104;t,114,84 e⁻;t,243,84 e⁻;t,180,190 每个氯原子还差一个电子达到八电子","钡的最外层有两个电子。两个氯原子各得一个电子，钡失去两个电子，生成一个二价阳离子和两个一价阴离子。","检查阴离子的方括号与电荷","anion,69,125 Cl;T,180,130 Ba²⁺;anion,279,125 Cl;t,180,187 正负电荷相抵，离子之间不画共用电子对","氯离子的八个最外层电子画在方括号内，负电荷标在外侧。钡和氯之间以离子键结合，电子式要将各离子分开。"],
  ["C2024-海南-11","质子驱动开环时氧连接哪两个碳？","c,180,111 C² O¹ C¹;t,180,172 Ⅰ 中氧桥连两个碳;t,180,205 仅截取题图编号对应的局部","从产物的酚羟基反向追踪","c,180,113 !H O¹ C¹;w,122,74 122 96 !;t,180,176 Ⅱ 中 O¹ 仍连在 C¹ 上;t,180,205 O¹—C² 断开，O¹—C¹ 保留","由产物中酚羟基所在的位置可知，氧与芳环碳的连接保留。氧与另一个碳的键断开，氧转而结合质子。","再核对基态 N⁺ 的电子数","box,76,106 1s 2;box,147,106 2s 2;box,258,106 2p 110;t,180,176 7 − 1 ＝ 6 个电子;t,180,204 基态 N⁺ 的排布为 1s²2s²2p²","单独考察基态氮正离子时，七个质子对应六个核外电子。2p 轨道中仅有两个电子，不能套用中性氮原子的排布。"],
  ["C2026-黑吉辽蒙-8","奥利司他的四元内酯和支链","sketch,171,133 orli . 0.92;t,180,216 R、R′ 表示题图中两条直烷基链","先排除连着相同甲基的饱和碳","c,180,121 H₃C CH:+CH₂R CH₃;t,180,206 沿支链末端查找两个相同的甲基","先排除羰基碳、甲基碳和亚甲基碳。再看支链上的分叉处，有个碳接着两个完全相同的甲基，也不是手性碳。","对照环上两个和环外两个候选","sketch,171,133 orli 48be 0.92;t,180,216 四个红点各连接四个不同的基团","四元环上的两个饱和碳，各自沿环的两条路径不同。环外另有一个连氮的碳和一个连酯氧的碳，也都满足手性碳的条件。"],
  ["C2025-北京-13","聚合物链节中的硫醚连接","sketch,145,122 oxoAdd;t,180,200 取链节一端，Ar 表示芳环方向;t,180,221 先逆推小分子 A 的不饱和部位","加成处还原成双键，缩合处还原成羰基","sketch,118,125 oxo 012;t,262,96 加成前有 C＝C;t,262,134 缩合前有 C＝O;t,262,172 核对 C₆H₆O₃;t,180,211 A 的桥环骨架保持不变","沿硫醚片段逆推硫氢键与碳碳双键的加成，再将缩合形成的碳氮双键还原成羰基。用 A 的分子式核对。","在桥头碳上比较四条路径","sketch,126,124 oxo 6;t,260,86 与氢相连;t,260,117 一侧通向羰基;t,260,148 两条路径先到氧;t,260,179 再向外比较碳;t,180,216 两个氧后面的连接环境不同","红点这个碳直接连接一个氢、一个羰基碳和两个氧。两个氧分别再连亚甲基和另一桥头碳，路径不同，故这里是手性碳。"],
  ["C2025-甘肃-3","玫瑰精油成分中的饱和分叉碳","sketch,162,126 rose . 1.22;t,180,210 是否所有碳原子都可能在同一平面？","找一处和三个碳相连的饱和碳","sketch,125,124 rose 8;t,280,96 连接一个环碳;t,280,130 连接两个甲基;t,280,164 还连一个氢;t,180,211 红点不是手性碳，仍按四面体考虑","观察右侧异丙基。红点连着两个相同的甲基，不是手性碳。不过它与三个碳和一个氢形成四根单键，按四面体构型处理。","把这四个碳单独拿出来看","vse,104,123 !C tet H C C C;t,257,96 三个外围碳;t,257,129 确定一个平面;t,257,162 中心碳不在面上;t,180,212 因此全部碳原子不能共面","把中心碳放在四面体中心，三个外围碳处在其中三个顶点上。过这三个顶点的平面不通过中心，所以只看这一处就能排除全部碳共面。"],
  ["C2026-重庆-8","环加成产物 Z 中的桥环","sketch,158,120 aza;t,180,214 Ph 为苯基，先看氮附近的饱和碳","把双键碳和桥上的亚甲基排除","sketch,117,120 aza 056 .88;t,276,95 双键两端为 sp²;t,276,129 桥上的 CH₂;t,276,162 有两个相同的氢;t,180,212 红点都不满足手性碳的要求","双键碳不满足四面体条件。跨接两个桥头的亚甲基带两个氢，不能算作手性碳。右侧乙氧基中的碳也可以排除。","桥头碳也要分别沿三条路检查","sketch,117,120 aza 1347 .88;t,278,91 桥头有 2 个;t,278,121 连酯基有 1 个;t,278,151 连苯基有 1 个;t,180,213 四个红点都连着四种不同基团","桥头两个碳都连有氢，其余三条路径分别通往不同的原子环境。再计入与酯基相连的碳和苯基旁的碳，得到四个手性碳。"],
  ["C2026-云南-11","沿 z 轴看钠离子固态电解质","sodiumLattice,36,191;kit,231,94 iris P;kit,231,133 azure Na;t,260,179 S 暂不画出;t,180,215 俯视时哪些位置会重合？","把不同高度的同一列粒子叠在一起","sodiumLattice,34,183 na;w,192,118 217 118;sq,234,74 92 2;z,234,74 1 azure 6;z,234,166 1 azure 6;z,326,74 1 azure 6;z,326,166 1 azure 6;z,280,74 1 azure 6;z,280,166 1 azure 6;z,234,120 1 azure 6;z,326,120 1 azure 6;z,280,120 1 azure 6;t,180,214 先单看钠，投影到四角、边中点和中心","钠分布在棱心和面心。沿竖直方向投影，竖棱中点落到四角，上下两个面心重合在中心，其余位置归到边中点。","叠入磷和硫，保留同列重合关系","sodiumTop,46,76 full;kit,226,87 iris 磷所在列;kit,226,122 jade 硫;kit,226,157 azure 其余钠列;t,180,214 磷所在的各列也有钠离子","四角与中心位置的磷会和钠重合。再按原图补出每个磷周围的四个硫，核对相邻投影点之间的距离与方向。"],
  ["C2026-江西-12","超导晶胞中的铜在何处？","prism,55,195 cu;t,250,89 只保留 Cu;t,250,126 晶胞参数;t,250,161 a ≠ b ≠ c;t,180,216 各层高度只示相对次序","沿竖直棱把铜分成两类","cell,32,175 84 clay;t,91,207 顶点 8 × ⅛;prism,212,191 cu;t,265,217 另有 8 个棱上铜","先看八个顶点，再看四条竖直棱。除顶点外，每条竖直棱上还有两个铜原子。这些铜处在棱上，不能按面心计数。","再把独占晶胞的钇和钡列入","z,94,79 8 clay 6;z,94,112 8 clay 6;t,250,86 铜 1 ＋ 8 × ¼;t,250,115 !合计 3 个;z,72,159 1 slate 11;z,130,159 2 azure 9;t,248,162 钇 1 个，钡 2 个;t,180,206 金属原子数之比 Y∶Ba∶Cu ＝ 1∶2∶3","棱上每个铜原子由四个晶胞共用，所以八个棱上的铜折合两个。钇和钡在晶胞内部，分别直接计一个和两个。"],
  ["C2022-浙江（1月）-22","混合卤化磷酰的完全水解","vse,180,121 P tet =O Cl Br Cl;t,180,211 先找出磷原子直接连接的卤素","把三处磷卤键逐一改成磷羟基","vse,91,122 P tet =O !Cl !Br !Cl;w,165,123 193 123;vse,272,122 P tet =O *OH *OH *HO;t,180,208 只追踪磷氧骨架，生成 H₃PO₄","一个分子中磷连着一个溴和两个氯。完全水解时每断开一根磷卤键，就在磷上接入一个羟基，形成磷酸。","再核对脱下的三颗卤素原子","c,90,101 H Br;c,249,101 H Cl;c,249,145 H Cl;t,90,164 1 份 HBr;t,249,185 2 份 HCl;t,180,213 连同磷酸，产物共有三种酸","水提供的三个氢分别与一个溴、两个氯对应。两个 HCl 属于同一种物质，计数时应把酸的种类与生成的物质的量分开。"],
  ["C2023-湖南-6","荧光粉元素的未成对电子数之比","t,59,85 X;t,59,134 Y;t,59,183 Z;z,132,80 2 jade 10;z,132,129 1 jade 10;z,132,178 3 jade 10;t,254,130 2 ∶ 1 ∶ 3;t,180,213 每个小球代表一个未成对电子","从 s 和 p 电子总数相同定位氧","box,75,106 1s 2;box,150,106 2s 2;box,262,106 2p 211;t,180,181 X 是氧，有两个未成对电子;t,180,209 元素顺序和电子数比例还要同时满足","氧有四个 s 电子和四个 p 电子，两个 2p 轨道只有一个电子。再结合材料的组成和元素顺序，依次定位氟、磷和钙。","两种单质与水反应各放出什么气体？","T,74,88 F₂;T,74,149 Ca;w,120,83 226 83;w,120,144 226 144;t,174,71 与水作用;t,174,132 与水作用;T,270,88 O₂;T,270,149 H₂;t,180,207 水中氧、氢分别发生价态改变","氟气能氧化水中的氧，生成氧气。钙与水反应时，水中的氢被还原为氢气。两种情形都产生气体，电子转移方向不同。"],
  ["C2026-海南-9","芦荟大黄素苷中的两部分骨架","sketch,191,116 aloin . .8;t,180,221 上方稠环与下方糖环各自检查","先沿糖环逐个查饱和碳","sketch,116,115 aloin jlmno .86;t,266,88 六元糖环;t,266,120 含一个氧;t,266,152 其余五个都是碳;t,266,184 各接不同的基团","糖环中有一个氧和五个饱和碳。每个环碳沿环的两个方向遇到的原子或取代基不同，且外接的两组也不同，都属于手性碳。","再看连接糖环的那个碳","sketch,121,115 aloin 4bgi .86;t,271,76 左侧有酚羟基;t,271,108 右侧还连羟甲基;t,271,140 两个方向不等价;t,271,184 5 ＋ 1 ＝ 6","连接糖环的碳还连着氢和左右两部分芳环。两边芳环取代不同，继续比较就能发现它也连着四种不同的基团。"],
  ["C2025-陕晋青宁-2","二硫化碳怎样达到八电子？","T,180,77 CS₂;z,78,128 6 ochre 5;z,179,128 4 slate 6;z,282,128 6 ochre 5;t,78,161 硫;t,179,161 碳;t,282,161 硫;t,180,203 价电子总数 6 ＋ 4 ＋ 6 ＝ 16","先让中心碳与两侧硫共用四对电子","c,180,89 S =C =S;lewis,180,150 S =C =S;t,180,201 先画出参与成键的 8 个电子","碳周围需要四对成键电子。两侧硫各与碳共用两对电子，对应两根碳硫双键。此时还有八个价电子未分配。","再检查两侧硫都达到八电子","lewis,180,119 S:ud =C =S:ud;t,180,169 !每个硫另有两对孤电子;t,180,205 共用 8 个 ＋ 孤电子 8 个 ＝ 16 个","把剩下的八个电子平均分给两个硫。每个硫有两对孤电子和两对共用电子，中心碳只有四对共用电子，三个原子均满足八电子。"],
  ["C2026-广西-2","固态超离子水里的可动粒子","hops,180,116;kit,62,208 azure 氧离子;kit,146,208 clay H⁺;t,257,208 只示部分粒子","把质子的电荷和核外电子分开看","atom,95,117 H 1;w,175,119 225 119;t,201,94 失去 e⁻;ion,274,119 H⁺ clay;t,180,207 H⁺ 带正电，核外没有电子","氢原子失去仅有的一个核外电子后成为氢离子。粒子自身带正电，所以它定向移动时也能传递电荷。","电场使可动的质子产生定向迁移","hops,180,126 move;t,180,211 箭头只示 H⁺ 传递电荷的一种途径","即便氧离子的位置有序排列，题中氢离子仍可在内部移动。在外电场下，这些带电粒子的定向运动能形成电流。"],
  ["C2026-甘肃-2","熔盐中的氟化钠如何写电子式？","atom,93,121 Na 281;atom,268,121 F 27;t,180,211 从两种原子的最外层电子数入手","氟原子接收一个电子","lewis,87,122 Na:R;w,128,122 225 122;t,175,95 e⁻;lewis,267,122 F:urdL;t,180,185 钠失去一个电子，氟得到一个电子","钠原子最外层有一个电子，氟原子有七个。转移一个电子后，钠和氟分别成为带一个单位正电和负电的离子。","给氟离子补齐八个电子","T,129,130 Na⁺;anion,222,124 F;t,180,181 离子间不画共用电子对;t,180,210 氟离子的电荷写在方括号外","只把氟离子最外层的四对电子画在括号内。检查两离子的电荷代数和是否为零，并确认没有把离子键画成共价键。"],
  ["C2023-浙江（1月）-17","硅磷化合物晶胞中的硅骨架","cell,111,185 97 slate . slate;t,180,213 只显示硅原子的位置，磷暂时隐去","把顶点和面心的硅分开计数","cell,34,174 88 slate;cell,200,174 88 . . slate;t,96,206 8 × ⅛ ＝ 1;t,262,206 6 × ½ ＝ 3","先将共享的硅原子均摊到本晶胞。顶点合计一个，面心合计三个，得到每个晶胞所含硅原子的总数。","内部的磷按一个一个计","z,180,82 4 slate 9;t,180,113 硅 4 个;z,180,145 8 azure 8;t,180,175 磷 8 个，均在内部;t,180,209 最简整数比 Si∶P ＝ 1∶2","题图所示的八个磷原子都在晶胞内部，全部属于本晶胞。把硅与磷的个数比 4∶8 约简为 1∶2，得到 SiP₂。"],
  ["C2025-安徽-4","天然保幼激素中的碳氧连接","sketch,161,120 hormone . .87;t,180,202 单键和双键中各有几根 σ 键？","先沿三元环数氧的相邻原子","r3//90/42,105,120 0@!O 1@C 2@C;t,259,95 只截取三元环;t,259,134 氧连接两个碳;t,259,167 两根 C—O σ 键;t,180,214 省略环碳上其余取代基","左端环醚中只有一个氧，它分别与两个碳形成单键。每根单键是一根 σ 键，因此这里共有两根碳氧 σ 键。","在酯基中将双键和单键分开数","c,180,128 R C:=!O !O CH₃;t,180,173 酯基中一根双键、两根单键;t,180,207 碳氧 σ 键共 2 ＋ 3 ＝ 5 根","右端酯基的羰基双键中只有一根 σ 键。另一个氧两侧各有一根碳氧单键，酯基合计三根，再加环醚的两根。"],
  ["C2023-重庆-6","由铁的原子序数确定钇的位置","T,77,115 Fe;w,113,110 244 110;T,278,115 Y;t,179,89 原子序数加 13;t,180,179 嫦娥石含铁和钇两种元素","先越过第四周期末的氪","T,62,114 Fe;T,181,114 Kr;T,298,114 Y;w,89,109 153 109;w,207,109 271 109;t,62,153 26;t,181,153 36;t,298,153 39;t,180,202 钇在氪的排布外还有三个电子","铁的原子序数为二十六，加十三得三十九。扣除氪的三十六个电子后，剩余三个电子进入 5s 和 4d 能级。","用价电子排布确定周期和族","box,120,107 4d 10000;box,278,107 5s 2;t,180,179 最高电子层为第五层;t,180,206 第五周期第 3 族，旧式记作 ⅢB","基态钇的价电子排布为 4d¹5s²。最高占据电子层是第五层，d 与 s 价电子共三个，对应第 3 族。"],
  ["C2024-海南-9","海南暗罗成分的环与支链","sketch,180,149 dark . .77;t,180,220 从双键位置向两个环的交接处观察","先把不饱和碳从候选中去掉","sketch,118,150 dark 23bfghl .75;t,265,83 两根 C＝C;t,265,119 两处醛基;t,265,155 一处羧基;t,265,190 这些碳都排除","先圈出两根碳碳双键的四个碳，再圈出两处醛基和羧基的羰基碳。这些碳不构成四面体手性中心。","环交接处和有支链处继续向外比较","sketch,118,150 dark 0156 .75;t,267,102 稠环共用 2 个;t,267,136 右环另有 2 个;t,267,180 共 4 个手性碳","两环交接的两个碳都连着不等价的环路。右环另有两个带支链的饱和碳，其中一个没有氢，仍然有四条不同的连接路径，不能漏计。"],
  ["C2024-福建-2","从药物 X 的醛基追踪一个碳","c,111,131 Ar C:=O H;T,191,135 ＋;c,263,131 H₂N R;t,180,191 Ar 代表题中带取代基的芳环;t,180,215 先看生成中间体 Y 的一步","羰基变为醇羟基，碳上新接入氮","c,180,121 Ar !C:*OH:!NHR H;t,180,208 中间体 Y 的局部连接","原醛基碳与氮形成新的单键，原来的碳氧双键变为碳氧单键，氧上接氢。此时的碳有四个单键方向。","只检查中间体的四种取代基","vse,101,123 !C tet OH H NHR Ar;t,260,100 芳基与氢不同;t,260,140 氧和氮也不同;t,260,177 *四种基团;t,180,212 不要把脱水后的 C＝N 带回 Y 中","中间体中同一个碳连着芳基、氢、羟基和含氮基团，四者互不相同，构成手性碳。下一步脱水后，这个碳才重新参与双键。"],
  ["C2024-福建-6","平面八氮分子中电子如何记账？","r5///42,238,115 0@N 1@N 2@N 3@N 4@N;c,108,139 N N N;q,165,139 196 139;t,180,200 仅示八个氮原子的连接，暂不标键级","先按八电子结构选一种共振式","sketch,195,116 pentaz;t,180,180 三键计三对，双键计两对;t,180,207 共有 12 对成键电子","可选图示的一个共振式来计数。五元环有五根 σ 键和两份 π 成键，支链上三处连接共占五对电子，总计十二对成键电子。","用总电子数减去成键电子数","z,180,85 8 slate 8;t,180,113 8 × 5 ＝ 40 个价电子;z,180,147 8 clay 8;t,180,181 (40 − 24) ÷ 2 ＝ 8 对孤电子;t,180,210 一个分子按 8 对计","每个氮提供五个价电子，八个氮合计四十个。扣除成键的二十四个，余十六个组成八对孤电子。一摩尔该分子就有 8Nₐ 对孤电子。"],
  ["C2024-上海-7","溴化铝二聚体结合乙腈","bridge,180,117 Br;t,180,202 先区分端溴和桥溴","逐根数乙腈中的 σ 键","c,180,119 H C:H:H C ~!N;t,180,201 C≡N 三键只贡献一个 σ 键","一个乙腈有三个碳氢单键、一个碳碳单键和一个碳氮三键。合计五个 σ 键，两个乙腈贡献十个。","补上铝的四条配位层键","met,155,116 Al cross Br NCCH₃ Br H₃CCN;bracket,155,116 101 72;T,268,62 ＋;T,305,118 Br⁻;t,180,209 外界溴离子与铝之间不再计 σ 键","铝与两个氮、两个溴直接相连，另有四个 σ 键。加上配体内部十个，共十四个。"],
  ["C2025-上海-24","福辛普利路线中 E 的羧基","c,180,115 R C:=O O H;t,180,203 R 代表含氮五元环等其余部分","先看与碳酸氢根的反应","c,89,104 R COOH;t,228,109 HCO₃⁻;w,145,104 190 104;jar,301,65 water gas;t,298,187 CO₂;t,150,181 羧基可提供 H⁺","E 有未被酯化的羧基，可与碳酸氢钠反应放出二氧化碳。这一性质来自羧基，与被保护的氮不同。","再找两个羧基间的相互作用","acidPair,180,118;t,180,206 两条虚线分属两个分子间氢键","一个分子的羧基氢可与另一个分子的羰基氧形成氢键。因而 E 的分子之间还存在氢键作用。"],
  ["C2026-上海-25","硫酸氢根离子液体的组成","T,96,115 有机阳离子;T,264,115 HSO₄⁻;bracket,96,110 61 30;t,167,85 ＋;t,180,203 区分离子之间和离子内部的作用","先看两种离子的电荷","z,72,115 1 ochre 22;z,285,115 1 azure 22;T,72,121 ＋;T,285,121 −;w,111,115 160 115;w,246,115 197 115;t,180,198 异号离子之间存在静电吸引","有机阳离子与硫酸氢根带异号电荷，二者之间有静电吸引。溶液中还要检查哪些基团可以形成氢键。","再看硫酸氢根的氧氢键","c,107,121 S O H;h,171,121 246 121;water,257,121;t,180,98 !氢键;t,180,207 以硫酸氢根与水的相互作用为例","硫酸氢根中有氧氢键，在水溶液里可与水形成氢键。判断氢键时要找具体的氢和接受氢键的原子。"],
  ["C2026-黑吉辽蒙-2","氯胺和氨中的氮氢键","c,94,118 H N:H Cl;c,267,118 H N:H H;t,94,173 氯胺;t,267,173 氨;t,180,207 先选两种分子里都存在的 N—H 键","共用电子对偏向哪一端？","lewis,180,103 N H;w,197,132 161 132;t,180,171 氮吸引电子的能力比氢强;t,180,206 只取一根键，省略其余价电子","氮和氢通过共用电子对结合，属于共价键。由于氮的电负性较大，共用电子对偏向氮，所以氮氢键有极性。","构型另按氮周围的电子域数判断","vse,91,122 N pyr : H H Cl;vse,270,122 N pyr : H H H;t,180,205 两者均为三对成键电子和一对孤电子","在氯胺和氨中，中心氮周围均有四个电子域。电子对的空间排布按四面体考虑，去掉孤电子对后，三个键的方向形成三角锥形。"],
  ["C2025-福建-1","掺富勒烯的铁催化剂","fullerene,95,119;z,257,98 3 slate 12;z,271,124 3 slate 12;z,257,150 3 slate 12;t,95,193 C₆₀;t,265,193 铁的局部","从铁的价电子排布判分区","box,119,107 3d 21111;box,278,107 4s 2;t,180,185 基态铁的 3d 未填满;t,180,209 位于第四周期 d 区","铁有二十六个电子。扣除氩原子的排布后，剩下八个价电子排成 3d⁶4s²，属于 d 区元素。","再追踪氮由单质到化合物的变化","c,82,112 N ~N;w,137,112 211 112;c,275,112 H N:H H;t,83,178 游离态;t,275,178 化合态;t,180,208 只追踪氮元素的存在形式","合成氨把氮气中的游离态氮转化为氨中的化合态氮，这是人工固氮。催化剂改变反应速率，不改变氮原子的种类。"],
  ["C2024-湖北-6","鹰爪甲素中有哪种怕热的键？","sketch,180,122 eagle;t,180,214 从两个氧原子的连接方式入手","比较醇羟基和环中的氧氧连接","sketch,112,122 eagle 23;t,279,91 环上两个氧;t,279,126 !彼此直接相连;t,279,163 侧链含醇羟基;t,180,215 不能把所有含氧部位都当作羟基","先沿环走一遍，看到两个氧直接相邻。再看侧链上的两个氧，它们属于醇羟基。这两类含氧结构的性质不同。","单独取出过氧键判断干燥条件","c,180,110 R !O !O R′;h,180,83 180 136;t,180,172 !过氧键受热容易断裂;t,180,205 不能仅凭样品需要干燥就选高温","过氧键的热稳定性较差，受热可能发生分解。判断题中 120 ℃ 的干燥条件时，应先考虑这一结构能否保持稳定。"],
  ["C2022-北京-7","氢气和氯气成键轨道的区别","c,88,101 H H;c,270,101 Cl Cl;w,180,124 180 149;c,180,176 H Cl;t,180,212 只比较三种分子的成键轨道","先看两种单质中未成对电子的位置","box,69,102 H·1s 1;box,241,102 Cl·3p 221;t,180,174 H₂ 由两个 1s 轨道重叠;t,180,205 Cl₂ 由两个 3p 轨道重叠","氢原子的未成对电子在 1s 轨道，氯原子的未成对电子在 3p 轨道。两种单质分别形成 s–s 和 p–p σ 键。","比较 Cl₂ 与 HCl 的轴向重叠","overlap,180,86 joint;t,180,125 Cl₂ 中是 p–p σ 键;sLobe,110,167 H;longp,159,167 Cl;t,180,213 HCl 中才是 s–p σ 键","两种重叠都沿着核间轴，均属于 σ 键。只有氢原子和氯原子相连时，才同时用到球形的 s 轨道和哑铃形的 p 轨道。"],
  ["C2022-江苏-9","在芳基溴代物 Z 中筛选饱和碳","b,96,129 1CHBrCH₂CH₃;t,180,206 先把侧链中的三个碳逐个拆开","乙基中的碳有没有重复基团？","c,180,120 Ph CH:Br C:H:H CH₃;t,180,210 亚甲基有两个氢，末端甲基有三个氢","芳环上的碳先排除。侧链乙基中的两个碳分别连有两个或三个氢，都有重复取代基，不满足条件。","带溴的碳连接四种不同基团","aminoCarbon,115,118;t,271,97 溴与氢不同;t,271,135 苯基与乙基不同;t,271,173 *只有 1 个;t,180,211 Ph 表示苯基，图示其中一种空间排布","带溴的碳连着溴、氢、苯基和乙基。两种含碳基团继续向外比较就能区分，所以只有这一个手性碳。"],
  ["C2023-浙江（1月）-9","七叶亭的两个环怎样连接？","sketch,204,128 esc . 1.24;t,180,214 分别观察芳环和内酯环","找到共用边和相邻的平面结构","sketch,200,119 esc 01678;t,180,187 右环含 C＝C 和 C＝O;t,180,211 两环共边且形成连续共轭结构","苯环本身是平面结构。相邻环中的双键与羰基都以平面构型参与连续共轭，两个环又共用一边，整个碳骨架可看作共面。","若判断耗碱量，要继续追踪开环后的氧","sketch,137,114 esc 9abc;t,273,85 原有 2 个酚羟基;t,273,116 开环新生 1 个;t,273,147 另有 1 个羧基;t,180,198 充分反应最多消耗 4 份 NaOH","内酯开环后，原来的酯氧成为酚羟基。原有两个酚羟基、新生一个酚羟基以及一个羧基均能耗碱，共四份。"],
  ["C2024-湖南-4","苯和环己烷中的碳氢键","b,93,121 0H;r6,266,121 0H;t,93,193 苯;t,266,193 环己烷;t,180,216 只标一根 C—H，六边形只表示连接","先从成键方向区分碳的杂化","vse,91,122 C plane H C C;vse,267,122 C tet H C H C;t,91,194 三个方向，sp²;t,267,209 四个方向，sp³","苯环上一个碳与相邻两个碳和一个氢形成三个 σ 键。环己烷中一个碳形成四个 σ 键，两种碳使用的杂化轨道不同。","比较杂化轨道中 s 成分的比例","z,91,105 1 clay 11;z,142,105 2 azure 10;z,211,105 1 clay 11;z,278,105 3 azure 10;t,113,151 sp² 占 1/3;t,258,151 sp³ 占 1/4;t,180,185 橙色代表 s，蓝色代表 p;t,180,210 苯中的 C—H 键通常更短、更强","形成 sp² 和 sp³ 轨道时都用一个 s 轨道，但参与组合的 p 轨道数不同。s 成分越高，电子通常越靠近原子核，两种碳氢键的键能并不相同。"],
  ["C2024-甘肃-14","直线形 N₂O 中如何分开数 σ 和 π？","sticks,180,122 line N N O;t,180,189 仅标核的位置和相邻连接;t,180,212 不用单线推断全部键级","先沿三原子的连线数 σ 键","c,180,117 N N O;t,151,92 *σ;t,206,92 *σ;h,89,146 271 146;t,180,175 每一对相邻原子之间有一根 σ 键;t,180,209 两处连接，合计两根","在氮氮氧的直线骨架里，氮与氮相邻、氮与氧相邻。无论这些键中还含多少 π 成分，两处连接各只有一根 σ 键。","再看垂直于核间轴的两个方向","pLine,90,117;pLine,265,117 back;t,90,175 第一组侧向重叠;t,266,175 第二组侧向重叠;t,180,207 两组互相垂直，按两套离域 π 键计","垂直于分子轴还可取两个彼此垂直的方向。每个方向上的平行 p 轨道可侧向重叠，各形成一套离域 π 键。图中两组分开投影。"],
  ["C2024-贵州-4","在灵芝酸 B 的多环骨架中找手性碳","sketch,189,133 gan . .86;t,180,218 沿稠环从左向右分段排查","先查主环上的交接碳与羟基碳","sketch,190,132 gan 125cjkq .85;t,180,218 环交接处和带取代基处共找出七个","先去掉双键碳和羰基碳。相邻环的连接处，向两环延伸的路径可能不同。图上四个饱和交接碳、一个与右侧长链相连的环碳，再加两个羟基碳，共七处。","最后逐个核对右端侧链的分叉","sketch,190,132 gan 125cjkqsy .85;t,180,218 侧链两个分叉也满足条件，共 9 个","侧链中两个带甲基的分叉碳，各连着氢、甲基和前后不同的两段碳链，都是手性碳。加上环上的七处，总数为九。"],
  ["C2024-黑吉辽-7","分解产物 Z 中的稠合环骨架","sketch,168,122 flu . 1.08;t,180,213 只取产物 Z，找出所有碳的杂化类型","两个芳环先按平面碳处理","sketch,106,122 flu 12346789abcd;t,266,89 两个芳环;t,266,125 各有 6 个碳;t,266,163 红点均为 sp²;t,180,213 中间五元环和芳环共用了四个碳","两个苯环各有六个 sp² 碳。五元环的四个碳同时属于这两个芳环，不能因为它们处在五元环里就改判为饱和碳。","余下两处正是环外双键的两端","sketch,106,122 flu 05;t,265,90 环内端为 sp²;t,265,125 环外端为 CH₂;t,265,159 也属于 sp²;t,180,213 Z 中没有 sp³ 杂化的碳","剩下的五元环碳与环外亚甲基形成双键。双键两端都只需三个成键方向，均为 sp²，这样就核查了 Z 中的全部碳。"],
  ["C2023-湖北-15","高压前后如何追踪氢原子？","inside,38,189 105 azure slate;kit,235,99 slate La;kit,235,143 azure H;t,180,215 加压前的 LaH₂ 晶胞","跟踪原有的一个氢原子","vse,102,121 H tet H H H H;t,260,87 原有 1 个 H;t,260,124 再结合 4 个 H;t,260,161 *合计 5 个 H;t,180,213 仅示题中局部四面体关系","原有氢原子形成四面体结构的中心，另有四个氢原子分布在顶点。跟踪一个原有的氢，应把中心和顶点一起计入。","区分整胞的总数和一个笼的顶点数","z,178,78 8 azure 7;w,178,95 178 119;rep5,180,153;t,180,208 一个晶胞含氢 8 × 5 ＝ 40","原晶胞有八个氢，变化后对应八组，每组五个。四十是整个晶胞内的氢原子数，单个跨越晶胞边界的笼还需按自身的顶点计数。"],
  ["C2023-湖南-11","单看硼和碳形成的多面体","poly24,180,127;t,180,215 只保留外壳，中心和顶点的金属离子省略","沿一个顶点数出伸出的棱","poly24,107,127 node;t,268,79 共 24 个顶点;t,268,115 每点连 3 条棱;t,268,151 每条棱数了两次;t,268,187 !24 × 3 ÷ 2 = 36","把多面体的顶点和棱单独看。每个顶点伸出三条棱，各棱的两个端点都会被统计，所以要把所得总数除以二。","把面分成正方形和六边形","r4//45/34,95,109;r6///35,258,109;t,95,169 6 个四边形;t,258,169 8 个六边形;t,180,207 用 V − E ＋ F ＝ 2 复核，共 14 个面","凸多面体的顶点数减去棱数再加面数等于二。代入二十四个顶点、三十六条棱得到十四个面，与分类计数一致。"],
  ["C2025-广东-2","多烯环上一个碳与氢的连接","snowMetal,180,120;t,180,212 先在环的外围找出一个未标明的氢","逐一数这个碳已经参与成键的键级","snowMetal,99,132 mark;c,267,119 C =C:H C;t,267,174 只示碳链局部;t,180,215 一根双键与一根单键合计占三价","在远离金属的外围双键上取一个碳。这个碳已经连有一根碳碳双键和一根碳碳单键，还能再与一个氢形成单键。","单看碳与氢之间的电子对","lewis,180,117 C H;t,180,165 *共用一对电子;t,180,202 只画这一根 C—H 键","氢与碳之间通过共用一对电子结合，故碳氢键属于共价键。判断这根键不需要推断中心金属与环的全部成键方式。"],
  ["C2026-湖南-4","三氯异氰尿酸反应涉及的氯","r6//-90/30,180,119 0=O 1@N 1Cl 2=O 3@N 3Cl 4=O 5@N 5Cl;t,180,216 观察环上的氮与氯","先看次氯酸中氧的位置","c,180,118 H O Cl;pair,172,101 !;pair,172,135 !;t,180,184 氧连接氢和氯;t,180,208 注意电子式中的原子排列","次氯酸中氧通常形成两根键，连接氢和氯，氧另有两对孤电子。不能将氯写在氢和氧之间。","再核对氯的基态价电子排布","box,102,107 3s 2;box,241,107 3p 221;t,180,179 氯位于第三周期第 ⅦA 族;t,180,206 价电子排布为 3s²3p⁵","氯原子最外层有七个电子。两个填入 3s 轨道，五个填入三个 3p 轨道，其中剩下一个未成对电子。"],
  ["C2026-重庆-2","氟原子基态排布如何核对？","box,76,112 1s 0;box,151,112 2s 0;box,263,112 2p 000;t,180,199 核外共有九个电子","先填满两个 s 轨道","box,76,111 1s 2;box,151,111 2s 2;box,263,111 2p 000;t,180,188 九个电子用去四个，还剩五个","每个 s 能级只有一个轨道，最多容纳两个自旋相反的电子。填完 1s 和 2s，剩余电子都要进入 2p 能级。","三个 2p 轨道先单占再成对","box,76,109 1s 2;box,151,109 2s 2;box,263,109 2p 221 red;t,180,181 两个轨道各有一对，一个轨道单占;t,180,209 最后核对　2 ＋ 2 ＋ 5 ＝ 9","将五个电子分到三个等能轨道时，先各填入一个，再将剩下两个分配到不同的格子中与原电子成对。"],
  ["C2026-陕晋青宁-7","锰和氯的最外层电子数","T,85,86 Mn;T,274,86 Cl;z,85,131 1 iris 17;z,274,131 1 jade 17;t,180,193 比较前先区分价电子与最外层电子","锰的 3d 电子属于哪一层？","box,119,111 3d 11111;box,281,111 4s 2 red;t,180,181 3d 在第三层，4s 在第四层;t,180,208 锰原子最外层只有两个电子","锰的价电子排布为 3d⁵4s²。最外层看主量子数最大的能级，不能把第三层的五个 3d 电子也算进去。","氯的两个价能级属于同一层","box,104,109 3s 2 red;box,246,109 3p 221 red;t,180,180 3s 和 3p 均在第三层;t,180,208 氯原子最外层共有七个电子","氯的 3s 和 3p 上共有七个电子，都是最外层电子。比较结果是氯多于锰，二者不相等。"],
  ["C2022-湖南-2","水分子内外两类相互作用","network,172,115 water;t,180,197 用一小段水分子间的连接作比较","先沿实线看同一分子内部","water,167,115 0 mark;t,180,172 两根 O—H 都在同一水分子内;t,180,207 氧与氢共用电子对，形成共价键","实线表示氧和氢通过共用电子对相连。这两根氧氢共价键使一个氧和两个氢组成一个水分子，属于化学键。","再沿虚线看相邻分子之间","water,104,109 0;water,236,109 0;h,149,109 226 109;t,186,85 !氢键;t,180,179 此处的氢键发生在两个水分子之间;t,180,209 高中阶段将它与化学键区分","虚线连接一个水分子的氢和另一个水分子的氧，表示氢键。本题按高中教材的分类判断。氢键也可以出现在同一个分子内部。"],
  ["C2023-江苏-2","从铵根和亚硝酸根追踪氮","T,81,94 NH₄⁺;T,275,94 NO₂⁻;w,94,109 153 147;w,260,109 204 147;T,180,165 N₂;t,180,206 省略未参与氮元素转化的粒子","先核对两种氮的化合价","ion,70,129 NH₄⁺ azure 29;ion,289,129 NO₂⁻ clay 29;t,70,78 −3;t,288,78 ＋3;w,114,127 154 127;w,246,127 206 127;T,180,132 N₂;t,180,98 0;t,180,203 各一个氮，升降价数相等","铵根中四个氢均为正一价，亚硝酸根中两个氧均为负二价。反推出两个氮分别为负三价、正三价，结合后都变为零价。","再给氮气分配十个价电子","lewis,180,100 N:l ~N:r;c,180,155 N ~N;t,180,204 中间共用三对，两端各有一对孤电子","每个氮有五个价电子。两个氮共用三对电子，另各保留一对孤电子，周围都达到八电子。因此氮气分子内的氮氮键是三键。"],
  ["C2023-辽宁-2","白磷分子中的磷磷键","p4o6,180,128;t,180,208 只考虑 P₄ 分子内部的连接","从每个磷出发各能数到三根键","p4o6,105,127;q,97,74 39 155 !;q,113,74 171 155 !;q,106,77 107 110 !;t,263,93 4 个磷原子;t,263,131 每个连 3 个磷;t,263,168 4 × 3 ÷ 2 ＝ 6;t,180,210 同一根键会被两端各统计一次","白磷的四个磷原子位于四面体的四个顶点，每条棱代表一根磷磷单键。四个顶点各连三条棱，去重后有六根键。","截取一根键判断极性","lewis,180,107 P P;w,146,139 169 139;w,214,139 191 139;t,180,174 两端吸引电子的能力相同;t,180,205 仅示一根键的共用电子对","同种磷原子的电负性相同，共用电子对没有明显偏向一端，因此磷磷键是非极性共价键。六条棱的判断相同。"],
  ["C2024-广西-2","羟基自由基有多少个价电子？","T,180,82 ·OH;z,137,128 6 clay 7;z,258,128 1 azure 7;t,137,162 氧提供 6 个;t,258,162 氢提供 1 个;t,180,206 注意物种符号中没有负电荷","先给 O—H 单键分两个电子","lewis,180,91 O H;w,180,113 180 132;z,180,156 5 clay 7;t,180,200 7 − 2 ＝ 5 个电子待分配","羟基自由基是电中性粒子，价电子总数为七。氧和氢共用一对电子后，氢已经满足两电子结构，其余五个电子留给氧。","把孤电子对和单电子区分开","lewis,95,122 O:udL H;lewis,257,122 O:udl H;bracket,257,122 54 24;t,323,113 %⁻;t,95,174 羟基自由基;t,257,174 氢氧根离子;t,180,211 左图比右图少一个电子","羟基自由基的氧上有两对孤电子和一个未成对电子。若再补一个电子并添上负电荷，画出的就是氢氧根离子了。"],
  ["C2024-浙江（6月）-3","二氧化碳中的共用电子对","T,180,82 CO₂;box,83,126 C·2p 110;box,263,126 O·2p 211;t,180,206 还要计入两种原子各自的 2s²","先满足中心碳的八电子","c,180,91 O =C =O;lewis,180,150 O =C =O;t,180,203 两个双键各占两对共用电子","一个碳的价电子数是四，两个氧合计十二。中心碳两侧各通过两对共用电子与氧相连，碳的周围便有八个电子。","把余下八个电子补在两个氧上","lewis,180,105 O:ud =C =O:ud;t,180,157 !每个氧补两对孤电子;t,180,197 中心碳不再添加孤电子对","两根双键占用八个电子，剩下八个恰好给两个氧各补两对孤电子。检查时共用电子对参与两个原子的八电子计数，但总数只能算一次。"],
  ["C2024-甘肃-2","磷化氢电子式里容易漏的两个点","box,105,106 3s 2;box,235,106 3p 111;t,180,174 磷原子的价电子排布;t,180,209 三个氢各提供一个电子","先画三根磷氢键","c,180,107 H P::H H;t,180,196 成键用去 3 × 2 ＝ 6 个电子","一个磷原子有五个价电子，三个氢原子合计三个。八个价电子中有六个形成三根磷氢单键，还剩两个。","把最后一对放回磷原子上","crossLewis,180,100 P H 3;t,180,194 !上方两点表示一对孤电子;t,180,217 检查电子总数 6 ＋ 2 ＝ 8","每个氢只需要一对共用电子，剩下的两个电子必须留给磷。补齐后磷周围有三对共用电子和一对孤电子。"],
  ["C2024-黑吉辽-2","两个氟原子靠什么轨道成键？","atom,92,121 F 27;atom,268,121 F 27;t,180,211 每个氟原子最外层有七个电子","在 2p 轨道中找未成对电子","box,84,109 2p 221;box,271,109 2p -22;w,143,109 161 109;w,215,109 197 109;t,180,181 每个原子各有一个半充满的 2p 轨道;t,180,211 这里只标出各原子基态排布","每个氟的 2p 能级中有五个电子，分在三个轨道里。两个轨道各有一对电子，余下一个轨道只有一个电子，可参与成键。","沿核间轴头碰头重叠","overlap,180,88;w,180,110 180 131;overlap,180,156 yes;t,180,207 2p 与 2p 沿轴重叠形成 σ 键","取两个正对的半充满 2p 轨道。两个电子配对，轨道沿两核连线方向重叠，形成 p–p σ 键。图中只显示参与成键的轨道。"],
  ["C2024-广东-9","柳珊瑚酸的三个环能同时展平吗？","sketch,180,128 coral . .94;t,180,218 图中交点处有碳，先数它连接的原子","三个环共用同一个四配位碳","sketch,114,128 coral 0 .9;t,264,98 左、右各连一个碳;t,264,132 上、下也各连一个;t,264,166 !共四根单键;t,180,217 键线式画在纸上，实际键角并非直角","中心碳与周围四个碳各形成一根单键。纸上的十字形便于画出环的连接，在空间中该碳按 sp³ 杂化考虑。","把中心碳附近的结构放大","vse,101,122 !C tet C C C C;t,261,100 四个邻碳;t,261,134 分处四面体;t,261,168 四个顶点;t,180,212 仅这一处就不能使三环全部共面","四个邻碳不可能全在同一个平面上，而它们都属于题中的环。因此不能依据平面画法断言整个三环骨架共面。"],
  ["C2025-安徽-12","层状碘晶体中的两种连接","layerI,180,125;t,180,205 取一层中的局部，虚线表示卤键","暂时去掉分子间的卤键","layerI,180,124 omit;t,180,208 剩下一对一对的 I₂ 分子","先在图内分清较短的实线与分子间的卤键。去掉卤键后，仍有独立的碘分子，每个分子由两个碘原子构成。","比较分子内和分子间作用","dihalogen,92,107 I 56 15;dihalogen,266,107 I 56 15;h,137,107 220 107;t,180,85 !卤键;t,180,153 同层分子间有卤键;t,180,182 层间存在范德华力;t,180,211 组成微粒仍为分子","卤键和范德华力在这里都作用于不同分子之间。按基本组成微粒分类，该晶体是分子晶体。层状外形本身不能决定晶体类型。"],
  ["C2026-广东-5","焰色为什么因元素而异？","flame,88,149;flameNa,270,149;t,88,186 绿色;t,270,186 黄色;t,180,213 比较焰色，不指定样品","先让电子进入较高能级","light,180,117 up;t,180,202 横线代表能级，示意一次激发","加热时，原子中的电子可以吸收能量跃迁到较高能级。激发并不要求电子完全离开原子。","回到较低能级时发出特定的光","light,180,117;t,180,190 能级差决定光子的能量;t,180,214 焰色差异不能归因于失电子的难易","元素的能级结构不同，电子回落时发出的特征光也不同。因此焰色与电子跃迁有关，不能简单归因于金属性强弱。"],
  ["C2022-北京-8","聚集诱导发光分子中的饱和碳","emitter,191,125;t,180,210 先看右端氮上连接的两条支链","把芳环和双键上的碳排除","emitter,191,119 on;t,180,183 余下四个饱和碳都位于两个乙基中;t,180,210 继续检查每个碳所带氢的数目","两个芳环的碳、羧基中的羰基碳和碳氮双键中的碳均不是四面体碳。先留下右侧两个乙基，逐个检查。","将乙基上的氢补出来","c,180,122 N C:H:H C:H:H H;t,180,207 亚甲基有两个相同氢，甲基有三个","只展开一个乙基，省略氮的其他连接。两种饱和碳都至少连接两个相同的氢，因而该分子没有手性碳。"],
  ["C2022-重庆-6","氧杂环 M 中哪些碳容易漏数？","sketch,180,132 ketal . 1.15;t,180,211 注意两个五元环与中间六元环的连接","先排除两个连有相同甲基的碳","sketch,180,126 ketal 9e;t,180,191 两处红点都连着两个甲基;t,180,216 还要排掉羰基碳、甲基碳和亚甲基碳","两端五元环中各有一个碳接着两个甲基，均有重复取代基。再将不饱和碳和带至少两个氢的碳排除。","沿两个方向继续比较氧后面的路径","sketch,180,119 ketal 023;t,180,184 左边共用一个碳，右边共用两个碳;t,180,210 三个红点都连着四种不同的基团","左侧共用的碳虽连着两个氧，但沿氧继续走，一个接亚甲基，另一个接有两个甲基的碳。右侧两个共用碳也满足条件，共三处。"],
  ["C2023-湖南-4","有手性碳就一定是手性分子吗？","vse,180,123 C tet A B D E;t,180,211 四个字母表示四种不同基团","先看含两个手性碳的一种酒石酸","meso,119,122;t,260,99 两个红点都连着;t,260,136 四种不同的基团;t,260,173 还需看整体对称性;t,180,212 费歇尔投影，横键向前，竖键向后","判断分子手性看的是整体与镜像能否重合。把内消旋酒石酸按图投影，两个中间的碳都是手性碳。","把镜像在纸面上旋转半周","meso,91,124;meso,269,124 flip;h,180,48 180 192;t,90,210 原分子;t,267,210 镜像","右图在纸面内转动 180° 后与左图一致。这个分子有手性碳却与自身镜像重合，由此可见，含手性碳并非分子手性的充分条件。"],
  ["C2023-福建-6","三氧化氙中氧原子的空间位置","T,180,67 XeO₃;z,180,113 1 iris 17;z,180,159 3 clay 11;t,180,206 先分配氙的八个价电子","形成三根双键后氙还剩几个电子？","c,180,135 O =Xe:=O =O;pair,180,154 !;t,180,202 只按常见路易斯式示意，暂不表示键角","氙与三个氧各形成一个双键，三个双键各占一个方向。按该式计数，氙还有两个电子组成一对孤电子。","一个孤电子对占据第四个位置","sticks,115,115 tetra Xe : O O O;t,262,92 四个电子域;t,262,137 三个成键方向;t,180,205 只看原子位置，分子为三角锥形","四个电子域按四面体排列，其中一个位置是孤电子对。去掉这个位置，三个氧与中心氙构成三角锥形。"],
  ["C2022-浙江（1月）-5","怎样辨认乙烷的两种模型？","T,180,80 C₂H₆;z,180,123 2 slate 14;z,180,168 6 azure 8;t,180,211 深色球表示碳，浅色球表示氢","先按共价键把原子接起来","ethane,180,122;t,180,199 一根碳碳键，六根碳氢键;t,180,219 球与球之间可以看见细棍","两个碳之间先接一根单键，每个碳再各连三个氢。球棍模型用细棍来显示这些键，便于辨认原子之间的连接。","再看原子球之间是否紧贴","ethane,90,122;ethane,271,122 compact;t,90,203 球棍模型;t,268,203 空间填充模型","比较同一种分子的两种画法。空间填充模型中原子球紧贴，看不到连接杆，能直观看出分子占据空间的大致形状。"],
  ["C2026-黑吉辽蒙-7","镓由三维晶体变为单原子层","anvil,180,116;w,180,50 180 68 !;w,180,183 180 165 !;t,180,208 示意蓝宝石砧座之间的镓","层数改变，镓原子的序数不变","anvil,180,115 1;t,180,186 Ga 的原子序数为 31;t,180,213 扣去氩芯的 18 个电子，还剩 13 个","材料的形态改变并没有改变镓的核电荷数。写中性基态原子的电子排布时，先保证核外电子总数为三十一。","不要漏掉填满的 3d 能级","box,103,108 3d 22222;box,204,108 4s 2;box,282,108 4p 100;t,180,180 10 ＋ 2 ＋ 1 ＝ 13;t,180,208 [Ar]3d¹⁰4s²4p¹","氩的排布中尚不包含 3d 电子。写全 [Ar] 以后的排布，除了最外层 4s²4p¹，还应列出 3d¹⁰。"],
  ["C2025-北京-2","核查硫原子的分层电子数","T,180,73 S　原子序数 16;z,180,126 8 jade 9;z,180,152 8 jade 9;t,180,202 中性原子的电子数应与质子数相等","先把前两个电子层填满","atom,102,121 S 28;t,262,96 第一层 2 个;t,262,135 第二层 8 个;t,180,204 两层共用去 10 个电子","由内到外排布，第一层容纳两个电子，第二层容纳八个电子。此时还有六个电子没有分配。","余下六个进入第三层","atom,106,117 S 286;t,265,100 2 ＋ 8 ＋ 6;t,265,138 ＝ 16;t,180,209 最外层不能多画两个电子","硫原子的核外电子按 2、8、6 排列。如果最外层画成八个，核外将有十八个电子，与中性硫原子不符。"],
  ["C2025-浙江（1月）-2","硫原子的电子排布应写到哪一层？","T,180,76 S 的核电荷数为 16;box,99,121 2s 0;box,236,121 2p 000;t,180,205 算一算前两层最多能容纳几个电子","第一层和第二层共容纳十个电子","box,70,111 1s 2;box,149,111 2s 2;box,267,111 2p 222;t,180,187 2 ＋ 2 ＋ 6 ＝ 10;t,180,213 还余六个电子","填满 1s、2s 和 2p 轨道也只有十个电子。要写硫原子的基态电子排布，必须继续填第三层。","第三层先填 3s，再填 3p","box,104,105 3s 2;box,244,105 3p 211;t,180,179 六个电子的分配为 2 ＋ 4;t,180,207 完整排布　1s²2s²2p⁶3s²3p⁴","两个电子填满 3s 轨道，剩余四个电子进入 3p 能级，其中一个轨道成对，另两个轨道单占。"],
  ["C2026-浙江（6月）-3","基态氮原子中的三个 2p 电子","box,103,115 2s 2;box,245,115 2p 000;t,180,198 在三个等能轨道上分配三个电子","先让三个电子分占不同轨道","box,101,111 2s 2;box,244,111 2p 111;h,199,80 287 80 *;t,180,185 三个 2p 轨道各有一个电子;t,180,211 未成对电子的自旋方向相同","按照洪特规则，能量相同的轨道优先单独占据，且电子自旋同向。氮原子的三个 2p 电子正好各占一个轨道。","检查有没有过早成对","box,97,107 2p 210 red;box,264,107 2p 111;w,155,107 204 107;t,97,177 !留空一格;t,264,177 *三格单占;t,180,207 左图不符合基态排布","左图虽然也画了三个电子，但其中两个已成对，另一个轨道空着。判断正误时，除了数电子，还要检查占据方式。"],
  ["C2026-上海-32","水合氢离子、氨和水的键角","T,75,89 H₃O⁺;T,180,89 NH₃;T,285,89 H₂O;z,75,135 3 slate 9;z,180,135 3 slate 9;z,285,135 2 slate 9;t,180,197 从中心原子连接的氢原子数入手","先比较氨与水的孤电子对数","vse,90,104 N pyr : H H H;vse,267,110 O water : : H H;t,90,189 一对孤电子;t,267,189 两对孤电子;t,180,215 水中的键角受挤压更明显","氨和水都有四个电子域。水有两对孤电子，对成键电子对的排斥更明显，因此水的键角较小。","水接受质子后少了一对孤电子","vse,104,104 O⁺ pyr : H !H H;t,259,96 H₃O⁺ 的三个键;t,259,132 一对孤电子;t,180,199 常见键角　H₃O⁺ ＞ NH₃ ＞ H₂O","水的一对孤电子与质子成键，水合氢离子有三个成键方向。它与氨的孤对数相同，两者大小还需结合实际键角比较。"],
  ["C2024-上海-4","液态氟化氢发生自电离","c,78,112 H F;c,180,112 H F;c,282,112 H F;t,180,194 反应前共有三个氢和三个氟","从原子总数中扣除 HF₂⁻","t,72,99 取走;t,72,156 剩下;z,144,94 1 ochre 10;z,213,94 2 jade 10;z,144,151 2 ochre 10;z,213,151 1 jade 10;t,287,99 −1;t,287,156 ＋1;t,180,208 黄色代表氢，绿色代表氟","由三个氟化氢分子扣去一个 HF₂⁻，还剩两个氢和一个氟。总电荷原为零，另一个产物应带一个正电荷，故写为 H₂F⁺。","识别 HF₂⁻ 中的虚线","c,132,122 F H;h,167,122 231 122;T,245,127 F;bracket,180,122 116 39;T,310,85 −;t,198,107 !氢键;t,180,202 按题给的 F—H…F 形式标示","题图中一个氟化氢分子的氢与氟离子相互作用，虚线表示氢键。整个微粒含一个氢和两个氟，带一个单位负电荷。"],
  ["C2024-北京-2","过氧化氢怎样分配价电子？","T,180,80 H₂O₂;z,63,128 1 azure 7;z,141,128 6 clay 5;z,235,128 6 clay 5;z,312,128 1 azure 7;t,180,172 2 × 1 ＋ 2 × 6 ＝ 14;t,180,205 用十四个价电子安排四个原子的连接","先连起两个氧，再各接一个氢","c,180,91 H O O H;lewis,180,149 H O O H;t,180,205 三根单键共用掉六个电子","两个氢各形成一根单键，两个氧各形成两根单键。先画出氢氧、氧氧和氧氢三根键，扣去六个电子。","给两个氧各补两对孤电子","lewis,180,121 H O:ud O:ud H;t,180,169 !余下 8 个电子全部补给氧;t,180,203 电中性分子无需标注离子电荷","每个氧周围有两对共用电子和两对孤电子。过氧化氢为共价化合物，不能把两个氢直接画成氢离子。"],
  ["C2022-重庆-2","三氯化硼中的中心硼","T,180,81 BCl₃ ＋ 3H₂O → B(OH)₃ ＋ 3HCl;box,112,136 B·2s 2;box,231,136 B·2p 100;t,180,210 先数硼原子的价电子","先确定三根硼氯单键","vse,96,121 B plane Cl Cl Cl;t,257,85 硼提供 3 个电子;t,257,122 每个氯提供 1 个;t,257,161 共用 3 对电子;t,180,207 中心硼周围有 6 个电子","硼原子有三个价电子，分别和三个氯提供的电子配对，形成三根硼氯键。硼周围只有六个电子，不要为了凑八个随意添点。","给每个氯原子补上三对孤电子","crossLewis,180,93 B Cl;t,180,196 3 × 6 ＋ 3 × 2 ＝ 24 个电子;t,180,218 电子式只表示连接，不表示实际键角","氯原子形成一个共用电子对后还应有三对孤电子，三个氯共十八个孤电子。再加六个成键电子，正好与总数相符。"],
  ["C2022-福建-1","碳六十改性铜催化剂中的两种元素","fullerene,90,117;z,258,102 4 sand 11;z,270,128 4 sand 11;t,90,193 碳六十;t,264,193 铜","从铜的价电子找到所属区域","box,119,109 3d 22222;box,274,109 4s 1;t,180,180 基态铜为 [Ar]3d¹⁰4s¹;t,180,207 位于第四周期过渡元素区","铜在第四周期第 11 族，基态 3d 轨道填满，4s 轨道有一个电子。判断元素类别时看它在周期表中的位置。","再辨认碳的两种单质","fullerene,88,117;mesh,264,118 C;t,88,197 碳笼;t,264,197 石墨片层局部;t,180,219 结构不同，组成元素相同","碳六十与石墨都只由碳元素构成，但碳原子的连接方式不同。它们互为同素异形体，不能用有机物的同分异构概念描述。"],
  ["C2026-广东-11","从饮料配料中的 3p 半充满条件入手","box,180,114 Q·3p 111;t,180,180 Q 和 X 相邻，R 与 X 同族;t,180,208 先定位这三个未知元素","第三周期的 p 轨道恰好各占一格","pt,190,127 2 3 *O !P *S;t,180,190 Q 是 P，右邻 X 是 S;t,180,214 R 与 S 同族，是 O","第三周期基态 3p³ 对应磷。X 的原子序数较大且与磷相邻，因此是硫。同主族且排在更前面的 R 为氧。","回到两种盐，确认剩余的金属","pt,190,115 3 3 *Na %Mg !P S;t,180,156 Na₂HPO₄ 和 MgSO₄;t,180,184 L 为 Na，T 为 Mg;t,180,212 第一电离能 P ＞ Mg ＞ Na","氢磷酸根带两个单位负电，配两个一价钠离子。硫酸根配一个二价镁离子。在第三周期这三种元素中，磷的第一电离能最高，钠最低。"],
  ["C2026-福建-4","先认出苯环侧链上的含氧基团","salPart,180,127;t,180,205 节选阴离子上端，画出与碳相连的 Z","用羟基和双键认出氧与磷","salPart,97,126 yes;t,258,90 X 为 O，Z 为 P;t,258,127 两侧连接处的 Q;t,258,160 是能成两键的 S;t,180,211 两个带负电的氧对应两个 Na⁺","在结构上端，X 既能与氢相连，也能和 Z 成双键，可认出氧。结合下端相同的含氧基团、原子序数和电荷，确定磷、钠和硫。","比较磷和硫的 3p 轨道","box,93,101 P·3p 111;box,267,101 S·3p 211;t,180,177 磷的 3p 半充满，较难再失电子;t,180,208 第一电离能 O ＞ P ＞ S","硫与磷相邻，但硫的 3p 轨道中已经出现成对电子，移走其中一个后可达半充满。氧比硫少一个电子层，三者排序为氧、磷、硫。"],
  ["C2025-山东-6","镱原子的第六层和 4f 能级","tile,180,117 70 Yb 4f¹⁴6s²;t,180,205 识别轨道符号前面的数字","把两种能级分开画","box,125,103 4f 2222222;box,298,103 6s 2;t,125,170 七个轨道填满;t,298,170 一对电子;t,180,208 最大主量子数是 6，位于第六周期","周期数由最高占据电子层决定。即使 4f 有十四个电子，占据更外层的 6s 电子仍表明镱位于第六周期。","核素题再单独算中子数","T,77,115 ¹⁷⁴Yb;w,119,102 181 76;w,119,122 181 151;t,254,80 70 个质子;t,259,157 104 个中子;t,180,207 两者相差 34，不能把中子数当差值","质量数减去质子数得到中子数。若再问中子数与质子数之差，还需要从一百零四减去七十。"],
  ["C2026-河北-5","一分子 CO₂ 中两类键的数目","T,180,70 CO₂;lewis,180,125 O:ud =C =O:ud;t,180,191 先用共用电子对判断键级","沿原子核连线数 σ 键","c,180,118 O =C =O;t,151,88 *σ;t,207,88 *σ;t,180,173 两处碳氧连接，各有一根 σ 键;t,180,205 即使是双键，沿轴成键也只计一根","把二氧化碳写成两个碳氧双键。沿着每对相邻原子的核间轴有一根 σ 键，故一个分子有两根 σ 键。","再数双键中的 π 键","c,91,113 O =C;c,265,113 C =O;t,91,157 1σ ＋ 1π;t,265,157 1σ ＋ 1π;t,180,203 两侧合计 2σ 与 2π，数目比 1∶1","将两个双键分别拆开计数，每根双键还包含一根 π 键。将两侧相加，σ 键和 π 键各有两根。"],
  ["C2026-江苏-2","锅炉水除氧反应的三种产物","T,77,97 H₂O;T,180,97 N₂;T,277,97 CO₂;z,77,142 3 azure 7;z,180,142 2 jade 7;z,277,142 3 slate 7;t,180,199 下方仅表示每个分子的原子数","先核对氮气和水的电子式","lewis,97,114 N:l ~N:r;lewis,257,114 H O:ud H;t,97,160 氮氮三键;t,257,160 氧有两对孤电子;t,180,202 电子式不表示水分子的真实键角","氮气中两个氮共用三对电子，各保留一对孤电子。水中氧与两个氢各共用一对电子，氧还保留两对孤电子。","把二氧化碳的两根双键展开","c,180,93 O =C =O;w,151,117 110 145;w,209,117 250 145;t,109,169 1σ ＋ 1π;t,251,169 1σ ＋ 1π;t,180,208 CO₂ 含两根 σ 键和两根 π 键","二氧化碳有两根碳氧双键。双键中沿核间轴重叠形成一根 σ 键，侧向重叠再形成一根 π 键，所以分子中存在 σ 键。"],
  ["C2026-黑吉辽蒙-9","从金属钒晶胞到钒硅晶胞","cell,40,174 84 slate . . slate;v3si,193,191;t,97,205 Ⅰ　钒;t,270,215 Ⅱ　钒与硅","先比较顶点和体心的粒子","cell,37,181 95 jade . . jade;kit,218,84 jade Ⅱ 中的 Si;t,258,125 顶点 8 × ⅛;t,258,162 体心 1 × 1;t,180,213 Ⅱ 中的硅原子合计 2 个","晶胞Ⅱ只保留硅原子，就能看出它与晶胞Ⅰ中钒原子的占位方式相同。顶点折合一个，体心独占一个。","再按面均摊钒并计算整胞价电子","v3si,32,188 v;t,258,79 每个面上 2 个钒;t,258,117 12 × ½ ＝ 6;t,258,157 6 个 V，2 个 Si;t,180,214 价电子总数 6 × 5 ＋ 2 × 4 ＝ 38","每个面上的钒由相邻两个晶胞共用，六个面合计六个钒。化学式为 V₃Si，但晶胞中含两个这样的组成单位，计算价电子不能漏乘二。"],
  ["C2022-上海-11","哪些事实可比较碳、硅的非金属性？","pt,187,114 2 3 *C !Si;t,180,174 碳与硅在同一主族;t,180,202 比较时要检查性质差异的原因","分别观察两种氧化物的结构","sticks,94,90 line C O;sticks,94,157 line C O;netSi,254,124;t,94,208 干冰中的分子;t,265,208 石英的局部网络","干冰中的二氧化碳分子相互分离时主要克服分子间作用。石英熔化则要破坏部分硅氧共价键，两者的熔点差不宜直接用于判断非金属性。","用最高价氧化物对应水化物检查","c,180,98 HO C:=O OH;T,180,166 H₂SiO₃;t,180,205 酸性　H₂CO₃ ＞ H₂SiO₃","比较同主族元素时，最高价氧化物对应水化物的酸性通常有参考价值。碳酸比硅酸的酸性强。"],
  ["C2025-河北-9","充满的能级数怎样限制 W？","T,180,88 W 与 X 同族;w,114,120 236 120;t,180,151 Y 与 X 相邻，Y 多一个未成对电子;t,180,200 计数时，充满的能级和轨道要分清","把两个候选放入周期表核查","pt,190,119 2 3 C %Si !P *S *O *N *F;t,180,177 若 W 是 C，Y 与 Z 均会落到 P;t,180,207 取 W 为 S，得到 X、Y、Z 为 O、N、F","若 W 为碳，同族的 X 为硅，相邻且多一个未成对电子的 Y 为磷，对角线条件也要求 Z 为磷，出现重复。改用硫作 W 就能全部满足。","比较第二电离能要先去掉一个电子","box,94,101 O⁺·2p 111;box,265,101 N⁺·2p 110;t,180,175 氧失一个电子后恰好半充满;t,180,207 第二电离能 O ＞ N","第二电离能指从气态一价阳离子再移走一个电子所需的能量。O⁺ 的 2p 已半充满，再移去电子更难，故第二电离能比氮大。"],
  ["C2025-安徽-9","从链状分子中找同族的两个原子","c,180,124 W X Y:=X:W Z Z Y:=X:W X W;t,180,212 X 和 Z 同主族，先数它们各连几根键","用常见成键数恢复这条链","c,180,122 H O P:=O:H S S P:=O:H O H;t,180,204 X、Z 分别为 O、S，Y 为 P","末端 W 只接一根键，对应氢。X 形成两个单键或一个双键，可认出氧。Z 与氧同族且排在后面，对应硫。结合成键与顺序确定磷。","重点比较中间的磷和硫","sp,93,119 P·第三层 2111;sp,267,119 S·第三层 2211;t,180,190 磷的 3p³ 较稳定;t,180,214 第一电离能 O ＞ P ＞ S","氧与硫同族，氧较难失电子。第三周期的磷具有较稳定的半充满 3p 亚层，第一电离能稍高于硫，不能把这两个元素按位置直接排列。"],
  ["C2025-广西-7","电子总数为十五的三个原子","T,180,79 W、X、Y 的核外电子;z,180,120 15 slate 6;t,180,164 X 的 s 电子数是 p 电子数的 2 倍;t,180,203 先尝试短周期的基态电子排布","给 X 的两个 s 能级和一个 p 能级填电子","box,68,99 1s 2;box,146,99 2s 2;box,254,99 2p 110;t,180,176 s 共 4 个，p 共 2 个，X 为 C;t,180,205 W 为 H，Y 的电子数为 15 − 1 − 6 ＝ 8","碳的 1s 和 2s 各有两个电子，2p 有两个，符合两倍关系。最小的 W 为氢，因此剩下八个电子属于氧。","在氧和锰之间比较失电子难易","box,88,105 O·2p 211;box,261,105 Mn·4s 2;t,180,177 含锰氧化物线索对应 MnO₂;t,180,208 第一电离能 O ＞ Mn","由题给材料线索识别二氧化锰，确定 Z 为锰。锰先移去较外层的 4s 电子，氧的第一电离能更大。"],
  ["C2025-浙江（1月）-4","锂和钾的氢氧化物碱性怎样比较？","T,91,83 LiOH;T,268,83 KOH;z,91,130 1 ochre 15;z,268,130 1 slate 15;t,180,184 两种物质都含 OH⁻;t,180,212 先找金属元素的相对位置","沿第ⅠA族由上往下看","pt,190,129 2 4 *Li Na !K;t,180,206 同族向下电子层数增加，原子半径增大","锂和钾同为碱金属，锂在第二周期，钾在第四周期。向下增加电子层，最外层电子更易失去，金属性增强。","从金属性判断最高价氢氧化物碱性","atom,90,123 Li 21;atom,264,123 K 2881;t,180,215 按同主族规律比较，KOH 强于 LiOH","钾的金属性比锂强。按教材中的同主族规律，钾的最高价氧化物对应水化物碱性更强，注意比较方向。"],
  ["C2025-湖北-6","电子层数与未成对电子总数相等","T,180,88 X、Y、Z 同周期;w,104,119 252 119;t,180,151 原子序数逐渐增大;t,180,201 Z 是电负性最大的元素","先由氟确定周期和总数","atom,95,123 F 27;t,260,92 Z 为 F;t,260,126 都有两个电子层;t,260,162 2 ＋ 2 ＋ 2 ＝ 6;t,180,209 三个原子的未成对电子总数也是 6","电负性最大的元素是氟，所以三者都在第二周期。氟有一个未成对电子，另外两种合计要有五个。X、Y 可能是碳和氮，或氮和氧。","比较 N、O、F 的 2p 排布","box,68,99 N·2p 111;box,179,99 O·2p 211;box,290,99 F·2p 221;t,180,168 未成对电子依次为 3、2、1;t,180,207 第一电离能最低的是氧","按常见化合价，XY₂F 中 XY₂ 合计 ＋1 价，NO₂F 符合。氮的 2p 半充满，氟对外层电子束缚强，氧移走成对电子之一后可达到半充满，故第一电离能最低。"],
  ["C2026-湖北-5","最外层是最内层的三倍","T,180,83 Y 的最外层电子数;z,180,119 2 slate 8;w,180,137 180 157;T,180,187 2 × 3;t,180,214 Y 与原子序数更小的 M 同族","先定位六个价电子所在的两格","pt,190,115 2 3 *O !S Na Cl;t,180,176 M、Y 为氧和硫;t,180,207 X 取本周期金属性最强的钠，Z 为氯","Y 最外层有六个电子，属于第ⅥA族。由短周期和原子序数条件，M、Y 分别为氧和硫。二者之间的 X 对应钠，硫之后的 Z 对应氯。","同族和同周期分别比一次","ionBars,180,150 O S Na;t,180,196 第一电离能相对大小;t,180,217 O ＞ S ＞ Na","同族向下，原子半径增大，氧比硫难失电子。同周期比较硫与钠，钠的最外层只有一个电子，较易失去。接起来就得到顺序。"],
  ["C2026-湖南-6","同周期未成对电子最多的元素","pt,189,132 1 3;t,180,211 W 与 X 不同周期，Y 与 Z 同族","在第二周期找三个未成对电子","box,180,72 X·2p 111;pt,190,166 2 2 C !N O F;t,180,208 X 为 N，则更早周期的 W 为 H","结合先后顺序与同族条件，X 在第二周期。其基态 p 轨道上未成对电子最多，对应氮。再向右找 Y，结合后面的同族元素确定 Y 为氧。","检查紧邻的氮与氧谁更难失电子","box,92,93 N·2p 111;box,268,93 O·2p 211;w,240,118 238 148 !;t,180,178 氧先失去成对电子中的一个;t,180,209 第一电离能 N ＞ O","氮在三个 2p 轨道上各有一个电子。氧的一个 2p 轨道中已经出现一对电子，同一轨道内排斥较大，移走其中一个所需能量反而略低。"],
  ["C2025-上海-42","硫氰合铁盐中的方括号","bracket,162,119 92 40;T,162,124 Fe(SCN)(H₂O)₅;T,278,124 Cl₂;t,180,205 先分清方括号内外的微粒","借两个外界氯离子确定内界电荷","bracket,126,113 92 39;T,126,118 Fe(SCN)(H₂O)₅;T,236,78 !2＋;T,284,98 Cl⁻;T,284,142 Cl⁻;t,180,197 内外电荷之和等于零","两个氯离子合计带两个单位负电荷，方括号内的配离子必须带两个单位正电荷。写内界时要带上这个电荷。","按化学式对配体分类","z,125,95 5 azure 12;z,125,152 1 clay 12;t,263,101 五个水分子;t,263,157 一个硫氰酸根;t,180,207 五个水分子只算一种配体","在内界中去掉中心铁离子，剩下的水和硫氰酸根属于两种配体。外界氯离子不参与这里的计数。"],
  ["C2026-上海-1","硝普钠配阴离子中的两类配体","bracket,184,117 91 41;T,184,122 Fe(CN)₅(NO);T,59,122 Na₂;t,180,204 题给配体为 CN⁻ 与 NO⁺","从外界到内界列出电荷","z,80,80 2 ochre 11;t,204,85 两个 Na⁺，共 ＋2;z,80,129 5 jade 9;t,204,134 五个 CN⁻，共 −5;z,80,178 1 clay 9;t,204,183 一个 NO⁺，为 ＋1","两个钠离子对应一个二价配阴离子。配体电荷之和为负四，所以中心铁应为正二价。","只数直接与铁相连的原子","met,123,119 Fe axial !NO CN CN CN NC NC;t,277,90 五个碳;t,277,129 !一个氮;t,277,169 配位数为六;t,180,208 六个配体都是单齿配体","每个氰根以碳为配位原子，亚硝酰配体以氮为配位原子。不能把配体所含原子的总数当作配位数。"],
  ["C2025-重庆-8","碳氮化合物中的两类原子","cla,35,189;kit,232,100 slate C;kit,232,143 jade N;t,180,213 只画晶胞内能看到的碳氮连接","面心的碳还属于相邻晶胞","cla,36,189 c;t,259,88 6 个面心碳;t,259,125 一个面分两份;t,259,164 !6 × ½ ＝ 3;t,180,214 晶胞外的连接在原图中没有画全","六个碳原子都在面心，每个只能计一半。碳的其余成键方向延伸到邻胞，不能只凭本晶胞内的连线判断孤电子对。","检查内部的四个氮原子","z,180,84 3 slate 10;t,180,114 每胞折合 3 个 C;z,180,147 4 jade 10;t,180,177 每胞独占 4 个 N;t,180,211 C∶N ＝ 3∶4","四个氮原子都在晶胞内部，无需与相邻晶胞分摊。把两种原子的个数相除，得到最简式 C₃N₄。"],
  ["C2023-北京-2","怎样看 2p 电子云的取向？","cloud,160,128;t,180,209 先在坐标系中确定 z 轴","沿 z 轴核对两个电子云瓣","cloud,160,128 z;t,288,103 两瓣;t,288,151 沿 z 轴;t,180,211 两瓣是同一个 2p 轨道的组成部分","2p 轨道的下标指明取向。2p_z 的两个主要区域沿 z 轴分布，不能把两个区域当作两条轨道。","电子云朝向与轨道占据数分开看","box,116,110 3d 11111;box,280,110 4s 1;t,180,183 铬的五个 3d 轨道均单占;t,180,209 基态铬的价电子排布为 3d⁵4s¹","轨道表示式里每个格子才代表一个轨道。铬的五个 3d 电子应分占五格且自旋同向，4s 中另有一个电子。"],
  ["C2022-北京-2","硅原子的四个价电子","pt,187,113 3 3 !Si;t,180,179 硅位于第三周期第ⅣA族;t,180,207 先确定价层的两个能级","先填满 3s，余下两个进入 3p","box,98,112 3s 2;box,237,112 3p 000;z,237,69 2 clay 5;t,180,203 注意 3p 的三个轨道能量相等","硅的四个价电子中有两个占据 3s 轨道，另外两个应进入同一 3p 能级。画图时还要确定它们各占哪一个轨道。","等能轨道应先分开占据","box,98,110 3s 2;box,237,110 3p 110;t,180,181 两个 3p 电子分占两格;t,180,207 自旋同向，第三格空着","两个 3p 电子分别单占不同的轨道，且自旋相同。若把两个箭头都放进同一格，就违背了洪特规则。"],
  ["C2023-浙江（1月）-2","硫酸铜中的铜属于哪个区？","jar,96,53 cu;T,246,103 CuSO₄;t,246,143 铜的序数 29;t,180,201 从铜原子的基态排布入手","核对铜在第四周期的位置","drow,180,115 Cu 11;t,180,74 第四周期中第 3 到第 12 族;t,180,161 Cu 位于第 11 族;t,180,202 基态价电子排布为 3d¹⁰4s¹","铜的价电子位于 3d 和 4s 能级。高中常用分区法把第 11、12 族归为 ds 区，铜不属于 p 区。","溶液的导电性另看自由移动的离子","ion,84,101 Cu²⁺ azure;ion,271,101 SO₄²⁻ ochre 27;w,112,104 159 104;w,237,104 190 104;t,180,172 电场中阴阳离子向相反方向移动;t,180,207 两种离子都能运载电荷","硫酸铜是强电解质，在水中解离出水合离子。离子在外加电场下定向移动，使溶液导电。溶液的酸性则与铜离子水解有关。"],
  ["C2023-上海-15","从原子半径推到简单阴离子半径","pt,187,117 2 2 *N !O %F;t,180,172 同周期的三个非金属元素;t,180,201 原子半径　N ＞ O ＞ F","分别补足最外层电子","T,63,75 N³⁻;T,63,126 O²⁻;T,63,177 F⁻;z,168,70 3 jade 9;z,168,121 2 jade 9;z,168,172 1 jade 9;t,268,75 7 ＋ 3;t,268,126 8 ＋ 2;t,268,177 9 ＋ 1;t,180,210 绿球只表示得到的电子","三个原子分别得到三个、两个和一个电子后，都有十个核外电子。可在相同电子层结构下直接比较核电荷数。","核电荷越大，电子云越收缩","ion,74,117 N³⁻ azure 31;ion,180,117 O²⁻ clay 26;ion,286,117 F⁻ jade 21;t,74,173 7 个质子;t,180,173 8 个质子;t,286,173 9 个质子;t,180,209 离子半径　N³⁻ ＞ O²⁻ ＞ F⁻","电子层结构相同时，质子越多，对核外电子吸引越强。这里三种阴离子的半径顺序和相应原子的半径顺序一致。"],
  ["C2023-辽宁-9","从镁盐配体 L 上的一价原子入手","c,180,122 Z₃X X:W:+XZ₃ Y;t,180,210 取 L 的局部，Y 还与中心 Q 相连","用原子序数的加法关系复核","c,180,118 F₃C C:H:+CF₃ O;t,180,195 W 为氢，Y 为氧，Z 为氟;t,180,218 1 ＋ 8 ＝ 9","X 成四根键，结合两组 XZ₃，认出碳和氟。W 与 Y 的原子序数之和等于 Z，正好对应氢与氧。氧以一端与中心金属相连。","回到 W 和 X 能形成的甲烷","vse,104,120 C tet H H H H;t,266,95 四个氢等效;t,266,129 呈正四面体;t,266,164 键偶极相抵;t,180,210 CH₄ 为非极性分子","氢和碳可以组成甲烷。甲烷中心碳连四个完全相同的氢，空间结构高度对称，所以不能断言这两种元素组成的化合物一定有极性。"],
  ["C2025-重庆-5","两个条件要在同一个元素上满足","pt,189,118 2 3 Be B Al Si;t,180,176 同族电负性最大;t,180,205 第一电离能高于同周期左右邻居","先比较候选元素上方有没有同族元素","pt,189,121 2 3 *Be *B C !Al !Si;t,180,175 铝的上方有硼，硅的上方有碳;t,180,209 符合第一个条件的候选是铍和硼","先沿主族向上比较电负性。铝和硅分别小于硼和碳，不符合要求。再检查剩余的铍、硼在本周期是否有较高的第一电离能。","对比饱和的 2s 和刚开始填的 2p","sp,94,114 Be 2000;sp,264,114 B 2100;t,180,182 第一电离能 Li ＜ Be ＞ B;t,180,210 硼首先失去的是 2p 电子","铍有较稳定的 2s² 结构。锂失去一个 2s 电子、硼失去一个能量较高的 2p 电子都比铍容易，故铍同时符合条件。"],
  ["C2023-广东-14","从肥料的五种元素中找同族的一对","T,180,79 XYZ₄ME₄;box,180,122 Y·p 111;t,180,199 Y 和 M 同族，E 的地壳含量最高","先确定氧、氮和磷","pt,190,125 1 3 H !N *O Mg !P;t,180,198 Y、M 分别为氮、磷，E 为氧;t,180,218 其余两种补成 MgNH₄PO₄","地壳中含量最高的元素是氧。Y 的 p 轨道半充满，且 Y 和 M 同族，分别对应氮和磷。X 与 M 同周期且价层为 3s²，故 X 为镁。","只比较 E、Y、Z 三者的电负性","c,93,110 H N;c,264,110 N O;w,70,143 119 143;w,239,143 287 143;t,180,179 箭头指向吸引成键电子能力强的一端;t,180,208 电负性 O ＞ N ＞ H","在氮氢键中，共用电子对偏向氮。氮氧相比，氧位于同周期更靠右的位置，电负性更大。因此 E、Y、Z 的电负性依次降低。"],
  ["C2024-福建-3","电解质阴离子中的四配位中心","amineRing,180,112;t,180,174 只画两侧与中心相连的五元环;t,180,205 每个 Y 还连两个 YQ₃ 取代基","由两根单键和空气成分确定 Z","amineRing,180,114 yes;t,180,178 Z 为 O，Y 为 C，Q 为 F;t,180,208 中心四配位，结合负电荷判断 X 为 B","Z 形成两根单键且单质是空气主要成分，取氧。Y 成四根键，可对应碳。末端一价原子是氟，带负电的四配位中心对应硼。","比较同一周期的硼、碳、氧","ionBars,180,144 B C O;t,180,186 三者第一电离能相对大小;t,180,214 B ＜ C ＜ O","从硼到碳，核对价电子的束缚增强。氧虽比氮容易失去第一个电子，仍比碳更难失去，故三者从小到大为硼、碳、氧。"],
  ["C2024-重庆-10","氢化镁的四方晶胞骨架","prism,44,172 mg;t,257,95 底边均为 a nm;t,257,137 高为 c nm;t,180,205 只画镁离子，长度不按比例","体心与八个顶点合计多少镁？","cell,42,177 90 slate;w,180,125 218 125;z,250,125 1 slate 11;t,103,206 顶点 8 × ⅛;t,270,164 再加体心一个","八个顶点上的镁离子由周围晶胞共享，总共折算成一个。再加上体心独占的一个，得到每个晶胞中有两个镁离子。","质量和体积都换成相应单位","prism,34,163 mg;t,101,190 a;t,24,130 c;qty,261,108 2M/Nₐ a²c×10⁻²¹ 126 *;t,262,166 单位 g/cm³;t,180,215 1 nm³ ＝ 10⁻²¹ cm³","一个晶胞含两个 MgH₂ 组成单位，质量为 2M/Nₐ 克。底面积乘高得到以立方纳米计的体积，换成立方厘米要乘 10⁻²¹。"],
  ["C2025-广东-9","九个连续元素的第一电离能高低","ie,183,178 B C N O F Ne Na Mg Al;t,180,218 横向按原子序数递增，纵向只示趋势","先认出最高点和紧随其后的低谷","atom,94,121 Ne 28;atom,264,121 Na 281;t,94,205 f 最外层已满;t,267,205 g 新增一个电子层","从 f 到 g 的急剧降低，说明跨越了周期边界。结合前后点数与短周期范围可知 f 是氖，g 是钠，继续向右是镁和铝。","把 g、h、i 放回第三周期","pt,190,103 3 3 !Na *Mg %Al;w,56,142 133 142;t,180,177 g、h、i 分别是钠、镁、铝;t,180,207 金属性 Na ＞ Mg ＞ Al","在同一周期中，主族元素的金属性通常由左向右减弱。图中的纵轴是第一电离能，不能直接把曲线高低照抄成金属性顺序。"],
  ["C2022-辽宁-5","两个单电子能否唯一确定元素？","box,92,107 p² 110;box,264,107 p⁴ 211;t,180,172 两种排布都恰有两个未成对电子;t,180,206 还需检查原子序数和同族关系","把有两个未成对电子的元素放入表中","pt,190,119 2 3 C *O *S N Na;t,180,175 X 为 C，Y 为 N，Z 与 Q 是 O 和 S;t,180,207 对应氢化物为 H₂O 和 H₂S","同族的 Z、Q 必须在 X、Y 后面。若取碳、硅，就无法在碳之前找到满足题意的 X。故 Z、Q 为氧和硫，X 为碳，Y 为氮。","比较水和硫化氢的分子间作用","network,168,83 water;bent,182,140 S H H;t,180,209 水分子间有氢键，沸点高于 H₂S","水分子间可以形成氢键，分子彼此分离要克服较强的作用。比较这两种氢化物时，单按相对分子质量大小会得出错误顺序。"],
  ["C2023-浙江（6月）-11","三个同周期元素中只有一对相邻","box,90,108 p² 110;box,271,108 p⁴ 211;t,180,176 X 有两个未成对电子;t,180,209 Y 紧邻 X，Z 与 Y 之间要留空","检查右侧能否放下 Y 和 Z","pt,190,116 2 3 *C !N %F Na;t,180,172 Y 和 Z 之间隔着氧;t,180,206 X、Y、Z、W 分别为 C、N、F、Na","若 X 在氧的位置，右侧就没有空间同时满足 Y 相邻、Z 不相邻的条件。取碳为 X，结合主族范围定位氮、氟，W 为钠。","半充满会使氮超过氧，却不会超过氟","ie,182,177 C N O F;t,180,216 第一电离能趋势，F ＞ N ＞ C","氮的 2p 半充满，第一电离能高于紧邻的氧。继续到氟，核对价电子的吸引更强，第一电离能仍高于氮。比较时不要扩大局部反常的范围。"],
  ["C2024-贵州-9","能和 W 形成两种常温液体的 Q","met,180,122 X plane ZW₃ Q ZW₃ Q;t,180,208 只取题图中 X 的四个连接方向","由水和过氧化氢锁定氢和氧","water,84,106 35;c,254,108 H O O H;t,89,170 H₂O;t,252,170 H₂O₂;t,180,208 W 是 H，Q 是 O，骨架元素 Y 是 C","由两种常见液体可锁定氢和氧。X 的内外层电子数相同，取铍。由原图中连接三个氢并向铍提供孤电子对的部分认出 Z 为氮。","把 C、N、O 的价层电子放在一起","box,68,105 C·2p 110;box,180,105 N·2p 111;box,292,105 O·2p 211;t,180,178 氮的 2p 半充满，第一电离能较高;t,180,211 由小到大为 C ＜ O ＜ N","氧比氮多一个电子，但会出现一对同轨道电子。气态氧原子较容易失去其中一个，所以三者的第一电离能从小到大是碳、氧、氮。"],
  ["C2025-云南-12","含铍化合物的熔点与转化","T,56,101 Be₂C;w,91,95 133 95;T,183,101 Be(OH)₂;w,232,95 268 95;T,310,101 BeCl₂;t,57,153 2200 ℃;t,306,153 405 ℃;t,180,195 对照左右两种物质的熔点","把两种熔点放到同一尺度比较","needle,99,72 Be₂C 2200 !;needle,258,72 BeCl₂ 405 *;t,99,60 2200 ℃;t,258,60 405 ℃;t,180,218 氯化铍的沸点也仅为 488 ℃","碳化铍很难熔化。氯化铍的熔点、沸点却低得多，说明应比较两种固体中微粒结合的方式，不能只看共同的元素。","把氯化铍和配离子中的铍分开","vse,94,121 Be tet OH OH OH HO;t,266,94 左为配离子;t,266,131 [Be(OH)₄]²⁻;t,266,169 配位数为 4;t,180,210 不可把不同铍化合物视为同一晶体类型","转化图中氢氧化铍还可形成四配位的配离子。铍在不同物质里所处的环境并不相同。结合难熔碳化物和低沸点氯化物的差别再判断。"],
  ["C2025-湖北-13","怎样检验硝酸盐和磷酸盐的熔点解释？","T,92,82 KNO₃;T,269,82 K₃PO₄;z,94,131 1 ochre 10;z,268,131 3 ochre 10;t,180,174 金色球表示化学式中的 K⁺;t,180,209 比较两种盐中的阴离子","同一种阳离子与两类阴离子相互作用","clasp,180,92 K⁺ NO₃⁻;clasp,180,163 K⁺ PO₄³⁻;t,180,210 只截取一对离子，不表示组成比","两种盐的阳离子都是钾离子，阴离子的电荷量和大小不同。比较熔点与离子作用的关系，应先检查解释中的因果方向。","更强的结合意味着更难拆开","salt,106,128 ＋ −;w,191,126 234 126;z,276,94 2 ochre 9;z,287,157 2 azure 9;t,180,213 结合越强，破坏有序排布通常越难","同类离子晶体中，在其他因素相近时，离子间作用越强，破坏有序结构需要的能量通常越大。不能用离子键更强去解释熔点更低。"],
  ["C2025-湖南-5","金属熔点能用金属性直接比较吗？","T,91,95 Na;T,269,95 Fe;z,91,134 3 ochre 10;z,269,134 3 slate 10;t,180,182 铁的熔点高于钠;t,180,211 先明确题目要解释什么性质","失电子能力针对原子形成阳离子","atom,93,125 Na 281;w,177,121 235 121;t,203,97 −e⁻;ion,277,121 Na⁺ ochre;t,180,211 金属性反映失去电子的难易","钠原子容易失去最外层的一个电子，这是金属性的表现。熔化时没有发生每个原子分别失去电子的化学反应。","熔化要考虑金属内部的结合","slip,175,124;t,180,203 红点表示可移动的电子;t,180,222 铁比钠熔点高与金属键较强有关","在金属内部，金属离子与可移动电子相互作用。铁比钠熔点高应从金属键的强弱解释，不能直接用金属性顺序推断。"],
  ["C2023-北京-1","三种碳材料共有哪一种连接？","vse,76,113 C tet C C C C;mesh,240,114 C;t,76,200 金刚石局部;t,240,200 石墨单层局部;t,180,221 省略外围碳原子的其他连接","石墨炔中还要检查碳碳三键","c,180,118 R C ~C C ~C R′;t,180,168 石墨炔中连接碳环的局部碳链;t,180,207 两个短线方向继续连到碳环","金刚石中有碳碳单键，石墨层内碳原子直接相连。再看石墨炔，连接碳环的片段里除单键外还有碳碳三键。","单、双、三键都保留一根 σ 键","c,65,110 C C;c,180,110 C =C;c,295,110 C ~C;t,65,153 σ;t,180,153 σ ＋ π;t,295,153 σ ＋ 2π;t,180,203 三种结构都含碳碳 σ 键","不同碳材料中原子的空间排布和杂化方式可以不同，但每一对直接成键的碳之间都有一根 σ 键。这便是三者共同的成键特点。"],
  ["C2026-北京-10","从大环 Z 追踪两类连接","sketch,180,125 macro;t,180,217 先找羰基，再看与两个氧相连的饱和碳","按逆反应还原两种原料","c,180,95 H₃C C:=O CH₂ CH₂ COOH;sketch,180,171 triol . .81;t,24,101 X;t,24,173 Y;t,180,220 酮羰基和羧基可参与不同的脱水反应","酯键水解后得到羧基和羟基。按题给缩酮反应逆推，另外两处还原成酮羰基。由此认出 X 为同时有酮羰基和羧基的五碳酸。","逐处数出生成大环时脱去的水","sketch,100,126 macro 309c;t,265,87 两个酯基;t,265,117 两处缩酮结构;t,265,151 各处脱 1 分子水;t,265,188 共 4 分子水","每形成一个酯基脱去一个水分子。每形成一处缩酮结构虽消耗两个羟基，却只脱去一个水分子。一个大环共有四处这样的脱水过程。"],
  ["C2024-北京-12","电负性与第一电离能能否同步排序？","pt,190,120 2 2 Li Be B C N O F;w,55,157 290 157;t,180,189 第二周期主族元素的电负性向右增大;t,180,212 第一电离能也逐个变大吗？","先检验铍和硼这一对邻居","sp,92,111 Be 2000;sp,265,111 B 2100;t,180,179 取走硼的 2p 电子更容易;t,180,207 第一电离能 Be ＞ B","铍的 2s 亚层填满。硼的最外层多了一个能量较高的 2p 电子，移走它所需的能量反而较少。一个反例就足以否定依次增大的说法。","再从趋势图检查氮和氧这一处","ie,180,174 Li Be B C N O F;t,180,216 第一电离能趋势，两处下降用红点标出","从左向右看第一电离能总体增大，但铍到硼、氮到氧都发生了下降。氮的 2p³ 半充满结构较稳定，第一电离能比氧高。"],
  ["C2026-北京-7","钾和钠的第一电离能","pt,191,132 3 4 *Na !K;t,180,200 同一主族先看价电子所在的层","各从最外层移去一个电子","box,91,100 Na·3s 1;box,266,100 K·4s 1;t,180,172 钠和钾都有一个最外层电子;t,180,205 钾的价电子在更外一层","第一电离能比较的是气态中性原子各失去一个电子的难易。钠和钾分别失去 3s、4s 电子，并非从同一层失电子。","把原子核对外层电子的束缚考虑进去","atom,92,122 Na 281;atom,266,122 K 2881;t,180,215 第一电离能 K ＜ Na","同主族从钠到钾，电子层数增加，内层电子对核电荷的屏蔽也增强。钾的最外层电子更容易被移走，第一电离能较小。"],
  ["C2026-广东-14","羟基己酸连成开链时的端基","c,180,121 HO (CH₂)₅ COOH;t,180,173 一端是羟基，另一端是羧基;t,180,207 怎样数聚合中的脱水次数？","先让两个分子只接一次","c,180,100 R C:=O !O R′;t,180,145 新形成一处酯基;joins,180,178 2 yes;t,180,215 只脱去一个水分子","把一个羧基和另一个分子的羟基放在一起，形成一个酯基并脱去一分子水。两个分子另外的羟基和羧基保留在两端。","用接点数代替单体数","joins,180,94 4 yes;t,180,133 四个单体，三个接点;c,180,166 !HO R !COOH;t,180,210 n 个单体成一条开链，脱水 n − 1 次","图中方块代表单体残基，红点代表缩合位置。线形分子有两个未相连的端基，n 个残基只需连接 n − 1 次。"],
  ["C2026-上海-24","从镀铜光亮剂中辨认元素","c,180,115 HN CH₂ CH₂ NH;t,180,175 只取五元环中可见的部分;t,180,205 比较 H、C、N、S 的电负性","先沿同一周期比较碳和氮","pt,187,122 1 3 *H %C !N &S;t,180,202 氮在碳右侧，吸引共用电子对的能力更强","分子中有氢、碳、氮、硫。第二周期由碳到氮，电负性增大。跨周期比较硫和氢时还要参考常用电负性数据。","分别看氮端和氢端","c,180,124 !N H;w,205,95 151 95 !;t,147,166 δ−;t,211,166 δ＋;t,180,207 四种元素中氮的电负性最大、氢最小","氮比碳、硫更能吸引成键电子，氢的电负性小于另外三种元素。以氮氢键为例，电子偏向氮端。"],
  ["C2026-黑吉辽蒙-11","环氧丙烷与副产物的分子组成","r3///36,96,116 0@O 1H₃C;c,258,119 H₃C C:=O CH₃;t,95,198 原料 Ⅰ;t,264,198 副产物 Ⅳ","同一分子式可以有不同的成键","c,92,121 H₂C CH CH₃;c,265,121 H₃C C:=O CH₃;t,92,166 环氧丙烷的碳链;t,265,166 丙酮;t,180,198 两者分子式都是 C₃H₆O;t,180,219 左侧暂不画桥氧","Ⅰ 的三个碳分别带二、一、三个氢，另有一个环氧原子。Ⅳ 的两个甲基合计六个氢，另有一个羰基，故元素定量分析不能区分二者。","反应类型看链增长时是否脱去小分子","joins,180,90 3 yes;w,180,114 180 144;T,180,168 n 个 CH₃COCH₃;t,180,204 题给聚合式中同时生成丙酮","反应式显示两种原料形成线形聚酯，同时有与重复单元数对应的丙酮脱出。按题中的反应计量判断，属于缩聚反应。"],
  ["C2025-四川-9","聚芳醚砜的链端为何怕水？","a///28,109,119 3NaO;a///28,251,119 0ONa;c,180,119 C:+CH₃:+CH₃;q,137,119 168 119;q,192,119 223 119;t,180,205 先关注原料 X 两端的酚钠","链增长需要酚氧负离子","T,71,98 ArO⁻;T,183,98 ＋;T,272,98 Cl—Ar′;w,180,116 180 141;c,180,167 Ar *O Ar′;t,180,211 新形成芳醚连接，同时有氯离子离去","酚氧负离子与另一单体中活化的芳环反应，氯离子离去，新的碳氧键把两段连接起来。Ar 和 Ar′ 仅表示两端芳香基团。","水使部分酚氧负离子转成酚","c,82,114 Ar O⁻;w,146,100 216 100;w,216,126 146 126;t,180,81 加水;c,276,114 Ar OH;t,180,173 ArO⁻ ＋ H₂O ⇌ ArOH ＋ OH⁻;t,180,205 能继续增长的活性端减少","酚氧负离子发生水解后，能参与题给取代反应的活性端减少。逐步聚合对官能团的反应程度敏感，因此含水会影响聚合度。"],
  ["C2025-江西-10","四方酸酯单体中的四个氧","ethPair,180,121;t,180,211 Et 表示乙基，只比较氧原子的位置","四元环上的四个碳各有三个成键方向","r4/2/-135/42,111,120 0=!O 1=!O 2!O 3!O;t,268,85 羰基碳为 sp²;t,268,123 双键碳也为 sp²;t,268,161 环附近呈平面;t,180,212 暂时隐去两个乙基","上方两个碳各与氧形成双键，下方两个碳组成碳碳双键。四个环碳均可按平面三角形考虑，共轭骨架使直接连接它们的氧处在同一平面。","再看聚合中哪两处发生取代","r4/2/-135/42,105,120 0=O 1=O 2!NHR 3!RHN;t,271,94 胺基取代乙氧基;t,271,132 脱去乙醇;t,271,169 属于缩聚;t,180,213 R 表示二胺伸向其余链段的部分","把两个乙氧基分别换成来自二胺的含氮片段，可看到高分子中的连接。氮氢键与羰基氧还可参与形成链间氢键。"],
  ["C2025-河南-11","合成可逆聚酯单体的氧原子账本","c,180,69 H₂C =CH COOCH₃;c,180,106 H₃COOC CH₂ COOCH₃;c,180,167 H₂C =O;t,180,215 依次为 E、F 和 G","先按 1∶1∶1 统计三种反应物","z,75,93 2 clay 8;z,186,93 4 clay 8;z,292,93 1 clay 8;t,75,125 E 含 2 个;t,186,125 F 含 4 个;t,292,125 G 含 1 个;t,180,175 氧原子合计 2 ＋ 4 ＋ 1 ＝ 7;t,180,209 下一步从中扣去单体 M 已用的部分","E 含一个酯基，有两个氧。F 含两个酯基，有四个氧。G 是甲醛，有一个氧。按题中碳骨架来源各取一分子，共有七个氧。","数清 M 里三个酯基的氧","sketch,106,119 lactone 169abc .84;t,265,93 环内酯基 2 个氧;t,265,126 侧链酯基 4 个氧;t,265,166 合计 6 个氧;t,180,218 只余 1 个氧，不够再生成 HCOOH","生成一分子 M 需要六个氧，余下只有一个氧。甲酸含两个氧，因此不能再生成一分子甲酸。结合其他元素守恒可核对脱去的是甲醇。"],
  ["C2025-重庆-6","温郁金二醇的两处羟基","sketch,180,97 ginger . 1.01;t,180,222 从环外双键与两个羟基分头判断","缩聚时追踪两处羟基","sketch,114,106 ginger ac .93;t,265,95 红色为两个羟基;t,265,130 环外双键保留;t,265,165 可脱水形成醚键;t,180,220 不要把加成和缩聚混成一步","两个羟基可以与相邻分子的羟基脱水，在分子间形成醚键。这里的链增长利用羟基，环外碳碳双键无须打开。","从一段主链反向恢复两个羟基","sketch,111,105 gingerOpen c .95;bracket,114,123 63 76;t,270,96 每个连接处;t,270,132 只保留一个氧;t,270,168 两端继续连接;t,180,220 图示链内一段，末端短线向邻节延伸","检查相邻环骨架之间是否只有一个桥氧。反向断开醚键补入羟基后，应恢复原二醇的连接和环外双键。"],
  ["C2026-四川-9","耐高温聚合物主链中的两种含氮连接","sketch,178,134 lactam . .96;t,180,210 取 W 的一段，Ar 表示向芳香环延伸","先追踪酰氯与氨基的连接处","c,87,103 Ar C:=O Cl;c,265,103 H₂N Ar′;w,180,125 180 147;t,180,174 形成新的碳氮键，同时脱去 HCl;t,180,208 其余官能团暂时省略","酰氯端的氯与氨基上的一个氢对应，生成氯化氢。保留下来的羰基碳与氮结合，形成主链上的酰胺键。","沿主链找到重复的酰胺键","c,180,129 Ar C:=!O !NH Ar′;t,180,175 —CO—NH— 是酰胺连接;t,180,207 左侧五元环另外含有酰亚胺结构","题中长链反复出现酰胺键，按选项可归入聚酰胺材料。分子中还有环状酰亚胺结构，判断时不能只看其中的一个氮。"],
  ["C2026-陕晋青宁-12","用乙醇打开酯键时生成哪些端基？","c,180,130 R C:=O O CH₂ R′;t,180,179 节选降解前的一个酯键;t,180,209 原图中还有通向其余链段的连接","标出乙醇提供的乙氧基和氢","rh,180,108 ester;c,180,175 !H *O C₂H₅;t,180,213 虚线表示酰基与醇氧之间的连接","乙醇参与酯交换时，原有酯键的酰基部分改与乙氧基相接。原来与亚甲基相连的氧得到一个氢，成为羟基。","逐个断点核对两种新基团","c,103,132 R C:=O *OC₂H₅;c,268,132 !HO CH₂ R′;t,103,175 一个乙酯基;t,269,175 一个羟甲基;t,180,211 合计时两者的物质的量相等","一个断点恰好对应一个乙酯基和一个羟甲基。即使断开后它们分到不同产物中，也要把所有产物中的新增基团合起来比较。"],
  ["C2023-上海-5","从氨分子到氯化铵的结构","T,80,117 NH₃;w,119,112 238 112;T,285,117 NH₄Cl;t,180,94 追踪氮元素;t,180,173 分开判断氨的构型和盐中的作用力","先给氨的三个成键方向补上孤对","vse,126,109 N pyr : H H H;t,266,96 三个氮氢键;t,266,142 一对孤电子;t,180,205 氨的分子构型为三角锥形","氮与三个氢成键后还有一对孤电子，四个电子域按四面体方向分布。只看氮和三个氢的位置，得到三角锥形。","铵根内部和离子之间分开看","sticks,114,115 tetra N H;bracket,114,115 78 71;T,207,62 ＋;T,287,120 Cl⁻;h,205,115 259 115 !;t,180,209 铵根内部的氮氢键仍属共价键","氯化铵中，铵根与氯离子靠离子键结合，铵根内部还存在氮氢共价键。不能把盐内所有化学键都看成离子键。"],
  ["C2025-上海-14","钨酸根的价层电子对数","T,180,75 WO₄²⁻;z,180,123 4 clay 14;t,180,177 四个氧直接与钨相连;t,180,205 先分清键级和成键方向","双键和单键各占几个方向？","c,180,122 O =W:O⁻:O⁻ =O;t,180,202 取一种路易斯式，只用来数方向","中心钨联系四个氧。多重键也只沿一个方向，不能把双键里的两对共用电子算成两个电子域。","把四个成键方向在空间中展开","sticks,118,114 tetra W O;t,268,99 四个键域;t,268,140 无孤电子对;t,180,207 钨酸根的四个电子域呈四面体排布","中心钨上没有额外的孤电子对，价层电子对数按四个键域计。空间构型相应为四面体形。"],
  ["C2026-广西-5","地壳丰度与单质氧化性给出的两条线索","T,92,83 W;T,266,83 X;w,91,100 91 138;w,266,100 266 138;t,92,168 地壳含量最高;t,266,168 单质氧化性最强;t,180,209 都是前四周期元素","先把氧和氟定位到相邻的两格","pt,190,110 2 2 N *O !F;t,180,168 W 为氧，X 为氟;t,180,202 核电荷数分别为 8、9","两条线索分别指向氧和氟。它们是同一周期相邻的两种元素，电子层数相同，氟原子的核电荷比氧多一个单位。","再看从哪一个原子上取走电子更难","box,92,101 O·2p 211;box,269,101 F·2p 221;t,180,176 同一电子层，氟对电子束缚更强;t,180,207 第一电离能 X ＞ W","氧和氟的 2p 轨道中都有成对电子。氟的原子半径较小，核对价电子的吸引较强，移走第一个电子需要更多能量。"],
  ["C2023-湖北-11","两种钠盐在水中的溶解度","T,90,84 Na₂CO₃;T,267,84 NaHCO₃;z,89,126 2 ochre 10;z,269,126 1 ochre 10;t,90,169 29 g;t,269,169 8 g;t,180,208 题给 20 ℃ 时的溶解度","先把晶格拆开和离子水合区分开","salt,94,126 ＋ −;w,176,122 214 122;water,267,87 -140;ion,266,126 Na⁺ ochre;water,267,160 37;t,180,210 左侧只示离子排列，右侧只示水合局部","溶解时既要克服晶体内微粒间的作用，离子又会和水分子相互作用。电荷对这两方面都有影响，不能只看一个因素。","还要注意碳酸氢根中的 O—H","c,94,121 R O H;c,266,121 O R′;h,156,121 233 121;t,191,96 !氢键;t,180,172 取两个 HCO₃⁻ 的局部结构;t,180,204 其余连接和电荷省略","碳酸氢根中的氢还可以和相邻碳酸氢根中的氧形成氢键。两种盐的溶解度差异不能只归结为阴离子电荷不同。"],
  ["C2022-天津-12","金刚石和石墨中相邻碳的个数","mesh,95,122 C;vse,266,120 C tet C C C C;t,95,200 石墨单层局部;t,266,208 金刚石局部","计数一根 σ 键时要考虑两端共享","vse,91,118 C plane C C C;vse,265,118 C tet C C C C;t,92,188 每个碳计 3/2 根;t,266,209 每个碳计 4/2 根","石墨层内每个碳直接连三个碳，金刚石里每个碳连四个。每根 σ 键由两端共用，因此等质量石墨和金刚石中的 σ 键数之比为 3∶4。","结构不同可用衍射图样区分","traceX,91,119;traceX,268,119 2;t,180,185 衍射峰的位置或强度可以不同;t,180,211 仅示比较原理，非实测谱图","两种物质都是碳单质，但晶体中原子的周期性排列不同，X 射线衍射图样也会不同，因此可以据此鉴别。"],
  ["C2023-重庆-9","配合物晶胞中一个圆点代表什么？","met,81,116 M plane L A L A;molecularCell,181,189;t,84,188 一个配合物分子;t,180,215 右图每个圆点代表一个 [MA₂L₂]","把八个顶点和上下两个面心分开","molecularCell,22,183 corner;molecularCell,198,183 face;t,92,209 8 × ⅛ ＝ 1;t,268,209 2 × ½ ＝ 1","八个顶点上的分子折合一个，上下两个面心上的分子各占一半，也折合一个。晶胞内共计两个完整的配合物分子。","数配位位置和判晶体类型分开做","met,85,122 M plane L A L A;h,150,122 210 122;met,274,122 M plane L A L A;t,180,195 分子内有四个配位位置;t,180,217 虚线表示分子间作用","一个配合物分子里，中心 M 与两个 A、两个 L 配位。晶格点对应的是完整分子，分子间存在范德华力，按分子晶体判断。"],
  ["C2025-海南-3","芳香族聚酰胺的两类苯环","T,180,87 —NH—C₆H₄—NH—CO—C₆H₄—CO—;t,180,128 两个苯环均为对位取代;w,103,146 103 176;w,257,146 257 176;t,103,201 含氮片段;t,257,201 羰基片段","在酰胺键的碳和氮之间断开","rh,180,124 amide;t,180,177 羰基一端补羟基，氮一端补氢;t,180,207 分别对环两侧的酰胺键处理","把酰胺键的碳氮连接断开并补入水的组成。连着羰基碳的一侧恢复成羧基，含氮的一侧恢复成氨基。","按原来对位的位置补全单体","a///27,91,122 0NH₂/0/16 3H₂N/180/16;a///27,264,122 0COOH/0/13 3HOOC/180/13;t,92,183 对苯二胺;t,264,183 对苯二甲酸;t,180,212 每个单体都需要两个能接入链的端点","一个环两侧各还原出一个氨基，另一个环两侧各还原出一个羧基。若只得到苯胺和苯甲酸，就无法反复连接成长链。"],
  ["C2022-山东-5","同为金刚石型的 AlN 和 GaN","T,90,76 AlN;T,268,76 GaN;z,88,126 1 clay 16;z,132,126 1 jade 13;z,242,126 1 slate 16;z,286,126 1 jade 13;t,180,181 每种晶体均含两种不同的原子;t,180,211 分别取一对相邻原子示意","先比较相同连接方式下的配位数","vse,91,122 Al tet N N N N;vse,268,122 Ga tet N N N N;t,180,209 中心原子都与四个氮相连","两种晶体都采用金刚石型结构。每个铝或镓周围有四个氮，从任一氮出发也各有四个金属原子近邻。","镓原子较大，镓氮键通常较长","twin,93,125 Al N 58 17;twin,262,125 Ga N 83 22;t,92,176 相对较短;t,267,176 相对较长;t,180,214 在同类网络中，键较长通常较弱","在连接方式相同的晶体中，镓半径较大，镓氮键较长，通常比铝氮键弱。按此比较，不能推出氮化镓的熔点更高。"],
  ["C2023-山东-5","石墨与氟反应后形成的层","fLayer,180,122;kit,75,211 slate 碳;kit,162,211 jade 氟;t,268,211 局部投影","由一个碳出发数四个连接","vse,95,122 C tet F C C C;t,262,87 三根碳碳 σ 键;t,262,124 一根碳氟 σ 键;t,262,164 合计四根;t,180,211 碳周围从三个成键方向变成四个","石墨中每个碳在层内连着三个碳。与氟成键后再多一根碳氟 σ 键，碳周围趋向四面体排布，原来平整的层因此起皱。","比较层内的电子能否自由移动","mesh,100,121 C;w,53,69 141 69;vse,264,122 C tet F C C C;t,97,196 石墨层内离域;t,266,209 氟化后离域减少","原来参与层内离域的电子用于形成碳氟键，导电能力减弱。碳已与电负性很大的氟结合，与石墨相比抗氧化能力增强。"],
  ["C2024-上海-1","氟原子有哪些突出的性质？","atom,180,117 F 27;t,180,206 先看最外层的七个电子","观察氢氟键中的共用电子对","T,109,123 H;pair,204,118 ! v;T,251,123 F;w,161,83 230 83 !;t,180,185 成键电子明显偏向氟;t,180,210 电负性描述对成键电子的吸引能力","氟原子的半径较小，吸引共用电子对的能力很强。在常用电负性标度中，氟的电负性最大。","第一电离能考查的是移走电子","atom,110,117 F 27;w,177,115 256 115 !;T,282,120 !e⁻;t,180,208 气态原子失去一个电子的过程","第一电离能衡量移走气态基态原子一个电子所需的能量。它与电负性含义不同，不能由电负性最大推出第一电离能也最大。"],
  ["C2022-北京-9","键能表能否直接解释两种氧化物的熔点？","c,88,101 C =O;c,270,101 Si O;t,88,144 799 kJ/mol;t,270,144 452 kJ/mol;t,180,188 取题给两种键，省略其余连接;t,180,214 熔化时都需要拆开这些键吗？","先看干冰中独立的二氧化碳分子","gas,116,123 3;w,196,124 221 124;c,282,123 O =C =O;t,180,211 改变聚集状态时可保留分子内双键","干冰由二氧化碳分子组成，发生相变时主要克服分子间作用力。常压下干冰直接升华，碳氧双键仍可保留。","再看二氧化硅的空间网络","linkNet,102,129 Si O;t,266,101 Si 与四个 O 相连;t,266,134 氧继续接到硅;t,266,167 熔化需破坏网络;t,180,217 不能直接根据两种键的键能判断","二氧化硅没有一个个独立的小分子，熔化需要破坏共价网络。两种物质发生相变时所克服的作用不同，不能只查两种键能。"],
  ["C2022-重庆-19","光伏封装胶膜中的两种链段","T,180,84 —CH₂—CH₂—;T,180,142 —CH₂—CH(OCOCH₃)—;t,180,185 摘取共聚物中的两个结构片段;t,180,211 从主链相邻的两个碳还原单体","把两种链段分别还原成烯烃","c,180,91 H₂C =CH₂;c,180,154 H₂C =CH OCOCH₃;t,180,204 保留侧基，恢复各自的碳碳双键","每种链段都取主链上的两个相邻碳，把与前后单元相连的键撤去，再恢复一根双键。得到乙烯和乙酸乙烯酯。","另一条路线先在相邻链节上找羟基","c,180,92 R CH::!OH CH₂ CH::!OH R′;t,180,180 两个带羟基的碳之间隔一个 CH₂;t,180,209 两个羟基可与一分子丁醛形成环状缩醛","聚乙酸乙烯酯水解后，侧基转成羟基。相邻链节上的两个羟基与丁醛脱水，醛基碳连上两个醇氧，与三颗主链碳组成六元环。"],
  ["C2022-重庆-10","把 58 个电子分给四种元素","ion,54,111 R ochre;ion,104,111 Z slate;shelfIon,203,111 Y 3 jade;ion,303,111 X iris;t,180,167 Y 和 Z 同主族，Z 的原子序数较大;t,180,203 R 与 X 的原子各得一个电子能达到稳定结构","由最高价和得电子数先找 R","atom,49,119 H 1;atom,157,119 F 27;atom,287,119 Cl 287;t,180,206 R 的最高化合价为 ＋1，X 可试 F 或 Cl","最高化合价为 ＋1 且再得一个电子可达到稀有气体电子层结构，R 为氢。另一个原子 X 可从短周期的卤素中试选。","先扣掉三个氧和一个硫","pt,186,124 2 3 *O *S !Cl;t,180,179 58 − 1 − 3 × 8 − 16 ＝ 17;t,180,209 Z 是硫，最外层有六个电子","取同族的氧和硫代入。除去氢、氧、硫的电子，还剩 17 个，恰好对应氯。再由硫的族序数核对最外层电子数。"],
  ["C2023-北京-9","区分 PHA 的端基和重复单元","pha,180,120;t,180,211 先找出重复单元括号的内外两侧","沿相邻单元的连接处寻找酯基","c,180,119 R C:=O !O CH:+CH₃ R′;t,180,194 两个链段之间由酯基连接;t,180,217 R 和 R′ 代表其余部分","把重复单元首尾接起来看。一个单元的醇氧连着下一单元的羰基碳，构成酯基，这才是链内重复出现的官能团。","用开链模型标出只出现一次的两端","joins,180,112 3 yes;t,48,74 !羧基端;t,312,74 !羟基端;w,48,85 67 107 !;w,312,85 293 107 !;t,180,163 每个方块表示一个残基;t,180,203 游离羧基和羟基不属于重复单元","题图写出的游离羧基和羟基分别位于整条链的两端。若把它们也计入每个重复单元，就会把端基误当成链内官能团。"],
  ["C2022-湖南-3","乳酸缩聚的两个端基","lactic,180,121 1;t,180,203 先从一个乳酸分子的两端入手","两个乳酸只形成一个酯基","lactic,180,118 2;t,180,183 左端还保留羟基，右端还保留羧基;t,180,207 两分子缩合只脱去一分子水","一个羧基和另一个羟基反应，在两个乳酸残基之间形成一处酯键。把另一端没有参加反应的羟基和羧基保留下来。","把二聚体的数法推广到 n 个单体","joins,180,81 3 yes;joins,180,140 4 yes;t,180,181 三个单体接两次，四个单体接三次;t,180,211 直链产物的脱水数 m ＝ n − 1","从已有的链再接上一个乳酸，需要多形成一个酯基，也只多脱一分子水。链增长的接点数总比单体总数少一。"],
  ["C2022-重庆-8","聚醚醚酮的两个芳香族单体","a///27,78,127 0OH/0/15 3HO/180/15;t,77,191 X;T,260,115 F—Ar—CO—Ar—F;t,260,150 Y 的连接简图;t,180,217 Ar 表示对位取代的苯环","用对称性检查 X 上的四个环氢","a,114,129 0OH 3HO 1!H 2!H 4!H 5!H;h,114,57 114 201;h,75,129 153 129;t,275,96 两个羟基相同;t,275,131 四个环氢等效;t,275,166 一溴代物一种","X 是对苯二酚。通过左右或上下对称可让四个环氢的位置互换，所以任取其中一个换成溴，得到的构造都相同。","再把 Y 的羰基和两个芳环分别计入","peek,180,116 on;t,180,211 完全加氢的上限 3 ＋ 3 ＋ 1 ＝ 7","按高中常用加成模型，每个苯环完全加氢需三份氢气，酮羰基还可加一份。一摩尔 Y 理论上最多消耗七摩尔氢气。"],
  ["C2024-重庆-5","合金中镁、铝、硅的周期位置","pt,190,116 3 3 Mg Al Si;t,180,175 只取合金中的三种主族元素;t,180,207 电负性和第一电离能分开核对","先看铝和硅吸引成键电子的能力","atom,91,118 Al 283;atom,268,118 Si 284;w,161,127 196 127;t,180,207 电负性 Si ＞ Al","铝和硅同在第三周期，硅位于铝的右边，核对成键电子的吸引更强，所以硅的电负性较大。","再看镁与铝移走电子的难易","sp,91,112 Mg·第三层 2000;sp,266,112 Al·第三层 2100;t,180,180 镁的 3s 亚层已经填满;t,180,209 第一电离能 Mg ＞ Al","铝最外层多一个 3p 电子，失去它比从镁填满的 3s 轨道上拿走电子容易。第一电离能在这一对相邻元素上出现下降。"],
  ["C2025-甘肃-2","陶器中的硅与氧怎样连接？","box,96,105 Si·3s 2;box,239,105 Si·3p 110;t,180,172 基态硅原子的价电子排布;t,180,205 如何理解 SiO₂ 的组成比？","从一个硅出发数氧原子","vse,103,121 Si tet O O O O;t,261,94 每个硅连 4 个氧;t,261,126 每个氧连 2 个硅;t,261,162 这里只画第一层;t,180,213 中心硅附近呈四面体结构","二氧化硅晶体中的一个硅与四个氧相连，每个氧同时连接两个硅。若只取第一个硅周围的局部，不能把四个氧全部归给它。","每个氧由两个硅共用","linkNet,104,131 Si O;t,262,91 每个硅计氧;t,262,127 4 × ½ ＝ 2;t,262,167 Si∶O ＝ 1∶2;t,180,217 SiO₂ 表示原子个数比","从任一硅出发，四个桥氧各计一半，恰好对应两个氧。化学式表示组成比，不能把固体画成由一个硅和两个氧组成的小分子。"],
  ["C2025-甘肃-7","一块金属被压延时内部怎样变化？","slip,175,124;t,180,210 大球示金属离子，红点示可移动电子","上层离子相对下层错开","slip,161,127 yes;w,65,50 247 50;t,180,213 相邻层可以发生相对滑动","把金属中有序排列的离子想成一层层的微粒。受外力后，离子层相对滑动，离子之间的位置关系发生变化。","电子仍能把错动后的各层联系起来","metalRow,168,102 ＋ 5 49;metalRow,194,154 ＋ 5 49;w,89,126 120 140;w,192,129 171 112;t,180,199 电子可在多个离子之间移动;t,180,218 延展性与金属键有关","可移动的电子没有固定在某两个离子之间。层间错动后，各层仍能通过金属键结合，这是金属具有延展性的重要原因。"],
  ["C2025-黑吉辽蒙-2","制碱反应中的氨和氯化铵","T,90,95 NH₃;T,270,95 NH₄Cl;w,132,90 225 90;t,180,149 跟踪含氮微粒，省略其他反应物和产物;t,180,192 怎样判断产物的晶体类型？","先区分铵根内部和外部","vse,101,126 N⁺ tet H H H H;ion,267,126 Cl⁻ azure;t,102,209 铵根内部有共价键;t,270,182 另有氯离子","氯化铵中的铵根由一个氮和四个氢通过共价键结合成一个整体，整体带一个单位正电荷。晶体中还有氯离子。","把铵根看成一个正离子","shelfIon,180,96 NH₄⁺ 4 ochre;shelfIon,180,154 Cl⁻ 4 azure;t,180,202 两种离子数之比 1∶1，按离子晶体判断;t,180,221 分组计数，不代表实际空间排布","正负离子之间的静电作用维系晶体。判断晶体类型时，应以晶格中的基本微粒为准，铵根内部的共价键并不妨碍它形成离子晶体。"],
  ["C2026-浙江（1月）-6","金刚石的空间网络与导电性","linkNet,180,128 C C;t,180,217 金刚石局部，每个顶点代表一个碳","先数一个碳周围的四个方向","vse,93,122 C tet C C C C;z,266,98 4 slate 8;t,265,136 4 个价电子;t,265,167 都参与成键;t,180,210 形成四根碳碳 σ 键","金刚石中的每个碳与四个碳形成共价单键。四个价电子分别参与四根键，一般条件下缺乏可在整个晶体中自由移动的电子。","把成键电子与可移动电子分开","lewis,90,111 C C;metalRow,260,111 ＋ 3 43;t,91,164 局部共用电子对;t,264,164 金属中的电子;t,180,206 纯净金刚石常温下很难导电","导电要求有可定向移动的带电粒子。金刚石局部共用电子对受到束缚，与金属内可移动的电子不同，空间网状结构本身不能说明导电性强。"],
  ["C2026-浙江（6月）-6","石墨的一层是一串小分子吗？","graphite,173,124;t,180,210 层状堆叠示意，未按实际比例","俯视一层找连续的碳碳连接","mesh,106,126 C;t,269,87 一个碳连三个碳;t,269,127 六元环共用边;t,269,166 向外连续延伸;t,180,212 不能把每个六元环单独切成分子","石墨层内每个碳与三个相邻碳形成共价键。一个六元环与周围多个六元环共边，沿层面不断延伸，并没有独立的六碳分子。","分清层内和层间的作用","fLayer,180,80 flat;fLayer,180,167 flat;h,78,106 78 146;h,282,106 282 146;t,180,219 层内共价键强，层间作用相对较弱","石墨既有层内延展的共价网络，又存在较弱的层间作用。不能只看到层间作用较弱就把整个晶体归为分子晶体。"],
  ["C2026-云南-5","蛋清试管和氢氧化铁制备装置","proof,68,121 #e7dfc4;proof,229,121;t,121,74 硝酸银;t,287,74 氯化铁;t,68,220 蛋清溶液;t,229,220 氢氧化钠溶液","寻找能使蛋白质变性的离子","ion,76,116 Ag⁺ slate 23;w,120,116 175 116;pep,256,115 open;t,180,187 银离子作用于蛋清中的蛋白质;t,180,212 彩球只示意肽链的空间形态","硝酸银溶液中的银离子是重金属离子，能改变蛋白质的空间结构。因此这支试管能用于观察蛋白质变性。","另一支试管易直接产生沉淀","jar,78,65 water #a75431;t,247,84 Fe³⁺ ＋ 3OH⁻;w,247,101 247 131;t,247,155 !Fe(OH)₃ ↓;t,180,205 红褐色沉淀不同于稳定的胶体","饱和氯化铁溶液与氢氧化钠溶液直接接触，会产生大量氢氧化铁沉淀。要区分悬浊液和胶体，不能只凭产物名称判断。"],
  ["C2022-海南-5","钠与钾的价层电子","atom,91,122 Na 281;atom,268,122 K 2881;t,180,214 看最外层的红点各在哪一层","比较第一电离能，先取出价电子","box,90,95 Na·3s 1;box,265,95 K·4s 1;t,180,164 钾的外层电子离核更远;t,180,202 第一电离能 Na ＞ K","钠比钾少一个电子层，钠的价电子受到原子核的束缚较强。钠的第一电离能更大，这与钾的金属性较强相符。","水溶液中的置换还要考虑水","water,109,110 8;ion,239,114 Na⁺ ochre;ion,298,114 Cl⁻ azure;t,180,174 氯化钠水溶液中还含有水;t,180,207 不能据金属活动性推出会置换出钠","在氯化钠水溶液中，钾会优先与水反应。判断能否通过置换得到金属，还要考虑溶剂是否参加反应。"],
  ["C2023-天津-7","标记过氧化氢中的一对氧","c,180,99 H !¹⁸O !¹⁸O H;T,180,148 ＋ Cl₂;t,180,190 题给两步反应，跟踪相邻的两个氧","先在含氯的中间体中寻找标记","c,180,82 H *¹⁸O *¹⁸O H;h,148,101 148 147;h,213,101 206 147;c,180,166 H *¹⁸O *¹⁸O Cl;t,180,210 两个氧仍然相连，右端连接的是氯","把过氧化氢和中间体的左端对齐。标记氧之间的连接仍在，右端由连接氢改为连接氯。","再看第二步产生的氧气","c,180,80 H *¹⁸O *¹⁸O Cl;w,180,100 180 133;c,180,155 *¹⁸O =*¹⁸O;t,180,204 氧氧单键变为双键，保留原来的一根键","产物氧气中的两个原子正是原来相连的一对氧。按题给历程，氧氧之间的单键没有断开，两氧之间又形成了一根 π 键。"],
  ["C2023-重庆-13","七个位置共同造成质量差 7","marks7,180,86 Y;marks7,180,145 Z;t,180,191 两式中 X₃、W、R 完全相同;t,180,215 排成两行只为逐个对照","每换一个原子质量数相差一","nu,87,88 H 1 1;nu,266,88 H 2 1;nuc,87,144 1 0 2 12;nuc,266,144 1 1 2 12;kit,65,195 jade 质子;kit,238,195 ochre 中子","七个原子共差 7，每个相差 1，先试氕和氘。二者的质子数相同，这七个位置合计贡献七个质子。","核对另三种元素和质子总数","pt,186,105 2 2 %C *N !O;t,180,161 3 × 6 ＋ 7 × 1 ＋ 7 ＋ 8 ＝ 40;t,180,195 X 的四个价电子恰为 R 电子数的一半","再用同周期和电子数关系试出 X、W、R 依次为碳、氮、氧。核算质子数后，比较同周期的氮和氧，氮的原子半径较大。"],
  ["C2026-陕晋青宁-2","把碳核内的八个中子单独列出","z,180,103 8 ochre 11;t,180,153 同一个碳原子核内的八个中子;t,180,198 核素符号的左上角还应计入什么？","用元素符号补出质子","tile,91,126 6 C 碳;nuc,244,124 6 8 6 7;kit,162,194 jade 六个质子;kit,252,194 ochre 八个中子","碳的原子序数是 6，所有碳核都含六个质子。已知中子数为 8，两种核子相加得到质量数 14。","左下看元素，左上看质量数","nu,85,127 C 14 6;w,201,86 96 111 !;w,201,168 96 146 *;t,248,83 !6 ＋ 8 ＝ 14;t,247,173 *质子数为 6","左下写质子数 6，左上写质量数 14。再查其他写法，氧原子基态的三个 2p 轨道中有两个应当各占一个电子。"],
  ["C2026-广东-4","数码成像器件里的单晶硅","ccd,180,121;t,180,214 感光芯片示意，关注其中的硅材料","由一个硅原子出发找相邻硅","vse,97,122 Si tet Si Si Si Si;t,263,100 每个硅有四个;t,263,132 最近邻硅原子;t,263,168 以共价键相连;t,180,211 四个近邻呈四面体排布","单质硅和金刚石的晶体结构相似。每个硅原子都与周围四个硅原子相连，四个方向向空间展开。","相邻硅也继续向外连接","linkNet,104,128 Si Si;t,264,89 形成三维网络;t,264,127 不含独立小分子;t,264,168 属于共价晶体;t,180,216 导电能力与晶体分类依据要分开","从中心硅沿任一方向继续追踪，都能找到新的硅硅键。整个晶体由共价键连接成网，可判断单晶硅属于共价晶体。"],
  ["C2023-福建-2","药物 CADD522 的桥环部分","sketch,199,132 bridgeDrug;t,180,206 Ar 为取代芳环，交叉处不另加碳","先找直接接取代基的两个饱和碳","sketch,199,127 bridgeDrug 01;t,180,193 左侧连酰胺，右上方连羧基;t,180,211 在环内沿两个方向也不等价","直接连酰胺羰基和羧基的是相邻两个饱和碳。每个碳都接一个氢，沿环的两个方向又不等价，先找到两个手性碳。","不要漏掉两端的桥头碳","sketch,199,126 bridgeDrug 23;t,180,192 两个桥头各有三条不同的环内路径;t,180,212 加上前两个，共四个手性碳","在每个红点处分三条路走向另一桥头。三条路径中一条只经过一个碳，另外两条的取代情况不同。再加上氢，四种基团都能区分。"],
  ["C2024-北京-11","从内酯 Y 追踪聚酯中的连接","sketch,180,127 bioY;t,180,214 Y 含一个内酯环和两处碳碳双键","聚合开环后，酯基在主链中","rh,180,119 ester;t,180,174 完全水解时断开酯基中的碳氧单键;t,180,202 羰基一侧补 OH，另一侧补 H","开环聚合保留了构成 Y 的原子。分析聚酯的完全水解产物时，要在酯键的断点处补入水的组成。","补入一份水再比较分子式","sketch,180,119 bioOpen 7c;t,180,202 C₉H₁₂O₂ ＋ H₂O → C₉H₁₄O₃;t,180,221 水解产物含羟基和羧基","水解产物中的两个双键仍保留，开链的一端有羧基，另一端有羟基。与 Y 比较多了两个氢和一个氧，分子式不同。"],
  ["C2022-天津-2","月壤样品中含量较高的六种元素","moon,180,161;t,180,206 按题图次序简示含量，只比较高低","从含量排序切换到周期表位置","pt,189,125 2 4 !O *Mg Al Si Ca;t,180,195 铁位于第四周期过渡区，表中略去;t,180,218 含量大小不能代替电负性","从图中读出氧、硅、铁、钙、铝和镁。只把其中的主族元素放到简表里。氧位于第二周期的右侧，吸引成键电子的能力很强。","比较氧与另外五种元素","c,99,111 Si O;w,75,140 121 140;T,259,93 Mg、Al、Fe、Ca;t,254,136 都是金属;t,180,181 硅氧键的共用电子偏向氧;t,180,210 六种元素中氧的电负性最大","镁、铝、铁和钙都是金属，电负性比氧小。硅与氧结合时电子对也偏向氧。因此在这六种元素中，氧的电负性最大。"],
  ["C2024-甘肃-13","一氧化二氮氧化苯涉及哪些元素？","b,88,121;T,180,124 ＋;T,264,124 N₂O;t,180,200 比较其中的碳、氮、氧三种元素","用轨道图找第一电离能的局部反常","box,65,102 C·2p 110;box,179,102 N·2p 111;box,294,102 O·2p 211;t,180,176 氮的 2p³ 为半充满状态;t,180,208 第一电离能 C ＜ O ＜ N","碳、氮、氧同在第二周期，氮的 2p 半充满使其第一电离能略大于氧。因此仅在这一组三元素中，第一电离能最大的是氮。","再比较苯和苯酚与水的相互作用","b,82,114;a,193,112 0OH/0/16;h,274,112 303 112;water,311,112 -56;t,81,192 苯;t,201,192 苯酚;t,180,217 羟基可使苯酚与水形成氢键","苯分子中没有羟基。苯酚可与水形成氢键，在水中的溶解度比苯大。比较两种芳香物时要注意这一个取代基的影响。"],
  ["C2025-河北-8","氯化钠和无水氯化铝的熔点差异","T,87,88 NaCl;T,263,88 AlCl₃;z,66,131 1 ochre 11;z,108,131 1 azure 11;z,232,131 1 slate 11;z,292,131 3 azure 9;t,180,187 先按化学式比较组成;t,180,211 它们的晶体类型是否相同？","先看氯化钠的离子排布","salt,104,123 ＋ −;kit,230,92 ochre Na⁺;kit,230,134 azure Cl⁻;t,263,171 离子晶体;t,180,211 熔化需要克服离子间作用","氯化钠晶体由钠离子和氯离子构成，熔化时要使离子摆脱原来的有序排列。接下来应先判断另一种氯化物适用的模型。","不能把两者都套进离子晶格模型","vse,94,124 Al plane Cl Cl Cl;t,261,90 铝氯共价连接;t,261,124 仅画单体示意;t,261,161 本题按分子晶体;t,180,211 不能只比较阳离子电荷与半径","本题按高中常用模型将无水氯化铝视作分子晶体。它与氯化钠的晶体类型不同，不适合把两者都按离子半径和电荷比较熔点。"],
  ["C2025-浙江（6月）-5","切削刀具和光纤各需要什么性质？","knife,180,119;t,180,209 先看刀尖在工作时接触什么","切削需要坚硬的刀尖","linkNet,102,125 C C;t,268,87 金刚石内部;t,268,120 碳碳键连成网;t,268,157 结构坚硬;t,180,215 硬度大能直接解释切削用途","切削时刀尖要划开工件而保持自身形状。金刚石由牢固的空间共价网络构成，硬度大，能满足这一用途。","光纤传光要检查光学性质","fiber,180,119;t,180,181 光在纤芯内传播的简化示意;t,180,207 熔点高不能直接解释传光用途","光纤重在透光和导光能力，图中只示意光路。相同思路下，坩埚要耐高温，不能因为氧化铝有两性就把两性当作制坩埚的主要依据。"],
  ["C2025-四川-2","保存硝酸银溶液应考虑什么？","bottle,95,119;bottle,266,119 amber;t,94,200 无色瓶;t,266,200 棕色瓶","比较透入瓶中的光","rays,39,79;bottle,123,120;rays,202,79;bottle,286,120 amber;q,97,77 141 91 !;q,262,77 271 80 !;t,180,203 棕色玻璃能减弱部分入射光","硝酸银见光容易分解。题目问储存条件，棕色瓶能减弱进入瓶内的光照，正好对应这种性质。","再查淀粉是否含有亲水基团","c,180,118 R CH:!OH CH::!OH R′;t,180,196 淀粉中相邻两个带羟基的碳，局部","淀粉分子中含有许多羟基。常温下难溶于水，不能由此推出它没有亲水基团。油脂酸败还与氧化等反应有关。"],
  ["C2025-天津-8","油脂与淀粉能按相同方式分类吗？","drop,102,114 oil;bowl,260,115 rice;t,102,179 油脂;t,260,179 米饭中的淀粉;t,180,209 先从它们的分子结构寻找依据","固定的三个酯基连在甘油骨架上","fat,205,116 ester;t,180,196 红色为酯基，右侧碳链来自甘油;t,180,217 三个 R 代表相同或不同的长链烃基","油脂属于高级脂肪酸的甘油酯，一个分子含三个酯基。它虽然能水解，但分子中没有大量反复连接的链节。","淀粉和蛋白质具有长链结构","unit,178,82 8 jade;t,180,116 淀粉局部，球表示葡萄糖残基;pep,180,157 flat;t,180,205 蛋白质局部，球表示氨基酸残基","淀粉和纤维素都由大量葡萄糖残基连接而成，蛋白质则由许多氨基酸残基组成。三者是天然高分子，不能把油脂也归入这一类。"],
  ["C2025-重庆-2","两种溶液对蛋白质有何影响？","jar,76,64;jar,280,64;pep,178,108;t,76,190 醋酸铅溶液;t,178,190 蛋白质;t,280,190 甲醛溶液","先辨认醋酸铅中的重金属离子","ion,80,113 Pb²⁺ slate 26;w,126,113 174 113;pep,254,113 open;t,180,181 铅离子使蛋白质的空间结构发生改变;t,180,209 彩球示意同一肽链的不同部位","醋酸铅溶液中有铅离子。重金属离子可以使蛋白质变性，判断依据是蛋白质原有的空间结构受到破坏。","再找甲醛分子中的活泼基团","c,86,124 H C:=!O H;w,161,124 190 124;pep,266,122 open;t,180,184 甲醛也能引起蛋白质变性;t,180,209 变性不要求肽链水解成氨基酸","甲醛可与蛋白质中的某些基团反应，使蛋白质变性。两种试剂都符合实验目的，不能把变性和肽链水解混为一谈。"],
  ["C2026-湖南-1","从纸伞的原料查到伞面","trunk,92,118;parasol,266,120;t,90,202 植物原料;t,266,202 桐油纸伞","比较制浆前后保留的成分","trunk,89,115;w,163,115 196 115;trunk,271,115 pulp;t,89,189 纤维和木质素等;t,268,189 保留纤维;t,180,215 棕线代表制浆时需除去的成分","植物原料除纤维素外还含木质素等。碱法制浆时，木质素等与碱发生反应。即使保留了纤维，整个制浆过程仍涉及化学变化。","上油后还要看伞面怎样隔水","parasol,113,120;drop,236,92;drop,293,111;q,206,139 324 139 *;q,206,147 324 147;t,265,183 油膜与纸层;t,180,212 桐油成膜后可阻挡水渗入","桐油来自桐树种子，涂在纸上能形成有防水作用的膜。这里分析的是成膜用途，应和制浆时去除木质素的反应分别判断。"],
  ["C2026-陕晋青宁-4","大豆油分子中两类不同的反应位置","fat,151,116;drop,297,118 oil;t,180,198 R₁、R₂、R₃ 表示脂肪酸中的烃基","先标出不饱和烃基中的双键","c,180,81 R CH =CH R′;w,180,101 180 142;t,231,128 加氢;c,180,163 R CH₂ CH₂ R′;t,180,208 双键变为单键，酯基仍然保留","向不饱和烃基的碳碳双键加氢，会降低油脂的不饱和程度。这一步没有断开酯基，不能直接制得肥皂。","制皂要让酯基发生碱性水解","c,180,83 R !COO R′;w,180,102 180 142;t,243,127 加入 NaOH;c,126,163 R !COONa;t,198,168 ＋;T,254,169 R′OH;t,180,209 示意一个酯基发生碱性水解","以氢氧化钠为例，油脂中的三个酯基充分水解，生成甘油和高级脂肪酸钠。高级脂肪酸钠是肥皂的主要成分。"],
  ["C2025-上海-40","基态铁原子占据多少个空间轨道？","T,180,75 Fe　原子序数 26;box,119,125 3d 00000;box,278,125 4s 0;t,180,209 按已占据的格子数计数","先数氩芯中的满轨道","box,41,100 1s 2;box,88,100 2s 2;box,159,100 2p 222;box,229,100 3s 2;box,296,100 3p 222;t,180,181 1 ＋ 1 ＋ 3 ＋ 1 ＋ 3 ＝ 9;t,180,208 氩芯的十八个电子共占九个轨道","氩原子已有的十八个电子全部成对，各对占一个轨道，所以 [Ar] 这一部分共占九个空间轨道。","再数 3d 和 4s 中非空的格子","box,119,101 3d 21111;box,274,101 4s 2;t,119,169 五个非空轨道;t,274,169 一个轨道;t,180,205 全部轨道数为 9 ＋ 5 ＋ 1","六个 3d 电子占满五个格子，其中一格成对。两个 4s 电子共占一个轨道。连同氩芯合计占据十五个空间轨道。"],
  ["C2026-河南-2","晶体中氮元素的两种原子","nu,89,113 N 14 7;nu,267,113 N 15 7;t,180,170 对照符号左侧上下两处数字;t,180,205 哪个数字决定是否属于同一种元素？","保留七个质子，分开数中子","nuc,94,115 7 7 7 8;nuc,266,115 7 8 7 8;kit,77,184 jade 质子;kit,228,184 ochre 中子;t,180,211 右边多出的核子是一粒中子","氮原子序数是 7，两种原子核内都含七个质子。质量数依次减去 7，得到中子数 7 和 8。","中子数的差异使核素有别","nu,76,89 N 14 7;nu,76,157 N 15 7;counts,133,89 7 7 12;counts,133,157 7 8 12;t,180,210 绿条表示质子数，黄条表示中子数","同一种元素可以有多种核素。两种氮原子的质子数相同，中子数不同，因此互为同位素。"],
  ["C2026-浙江（1月）-3","给含八个中子的氮原子填上角标","tile,89,119 7 N 氮;nu,262,119 N ？ ？;t,180,203 题中给的是中子数，元素表给的是原子序数","先辨认左下角的数字","nu,84,117 N ？ 7;z,235,105 7 jade 10;t,238,157 一个绿球表示一个质子;t,180,200 原子序数是 7，下标随元素确定","先确定氮原子的质子数为 7，写在元素符号左下角。题给的八个中子还要和质子一起用于计算质量数。","左上角应计入两类核子","z,134,92 7 jade 9;z,134,145 8 ochre 9;t,134,191 7 ＋ 8 ＝ 15;w,229,116 254 116;nu,301,123 N 15 7;t,180,216 橙色的一行表示中子","把七个质子和八个中子合起来，核子总数是 15。氮的质量数写 15，只填中子数 8 会漏掉质子。"],
  ["C2026-贵州-3","从氯元素和中子数恢复核素符号","nu,88,118 Cl ？ ？;nuc,246,114 0 20 5 8;t,180,188 图中只列出题给的二十个中子","由电子层找到核电荷数","atom,98,122 Cl 287;T,253,104 2 ＋ 8 ＋ 7 ＝ 17;t,252,148 氯原子有 17 个电子;t,180,210 中性原子的电子数与质子数相同","氯的原子序数是 17。也可以从中性氯原子的电子层排布核对，电子总数是 17，所以核内有 17 个质子。","补齐上标后再反算一次","counts,70,90 17 20 6;nu,96,157 Cl 37 17;t,245,161 37 − 17 ＝ 20;t,180,207 绿条为质子数，黄条为中子数","质量数为 17 加 20，即 37，写在氯的左上角。用上标 37 减去下标 17 恰好还原题给的中子数。"],
  ["C2025-广东-3","鱼肉的营养与水的质量","fish,92,111;water,261,110;t,92,187 鱼肉的主要营养;t,260,187 1 mol 水的质量","从一个水分子数起","c,95,101 H O H;w,175,101 209 101;T,266,108 2 × 1 ＋ 16;t,180,168 水的摩尔质量约为 18 g/mol;t,180,204 1 mol 水的质量约为 18 g","一个水分子含两个氢原子和一个氧原子，按相对原子质量计算得到 18。质量与物质的量之间要用摩尔质量换算。","鱼肉中的蛋白质由肽链构成","fish,86,108;pep,257,110;h,150,108 193 108;t,180,171 彩球表示肽链上的氨基酸残基;t,180,206 鱼肉可提供丰富的蛋白质","鱼肉中的肌肉组织含有丰富的蛋白质，能提供多种氨基酸。养殖地点改变不了这项基本的营养成分判断。"],
  ["C2026-广东-1","桥上的木船与石拱由什么构成？","boat,91,117;arch,267,117;t,91,181 广济桥木船;t,267,181 赵州桥石拱;t,180,211 示意构件，忽略外层涂饰","把木材拆成主体成分","boat,87,118;w,157,118 187 118;trunk,267,118;t,180,186 木材含有纤维素和木质素等;t,180,211 绿色和棕色分别表示两类有机成分","木船的主体是木材。木材中的纤维素、木质素等都属于有机物，因此首先把木制构件分出来。","桥梁构件还用到石材和金属","rock,100,119;metalRow,263,95 ＋ 3 42;metalRow,263,141 ＋ 3 42;t,100,202 石料;t,264,202 金属结构示意","石拱和汉白玉栏杆以矿物为主，钢绳索以金属材料为主。它们与木船的分类差别取决于构件的主体材料。"],
  ["C2026-广东-10","两道食物里分别该查什么？","bowl,94,115 beef;bowl,265,115 rice;t,94,184 牛肉丸;t,265,184 糯米;t,180,211 从蛋白质和淀粉的结构出发","只取一处肽键就能找到氧和氮","peptide,180,124;t,180,180 蛋白质链段中的 —CO—NH—;t,180,209 红色标出含氧和含氮的部位","把牛肉中蛋白质的一段肽链展开。相邻残基之间的肽键含有氧原子和氮原子，所以单凭一处肽键就能排除缺少这两种元素的说法。","再看糯米中的淀粉充分水解","unit,180,80 5 jade;w,180,103 180 140;unit,180,165 5 jade split;t,180,210 上排是淀粉局部，下排为葡萄糖分子","糯米中的淀粉由许多葡萄糖残基连接而成。在一定条件下充分水解，最终得到葡萄糖。图只追踪糖单元，不显示水分子。"],
  ["C2026-海南-3","把运动饮料与食品中的纤维分开","drink,90,114 juice;fibre,266,114;t,90,193 运动饮料;t,266,193 膳食纤维示意","先看柠檬酸的结构","c,180,117 !HOOC CH₂ C:OH:!+COOH CH₂ !COOH;t,180,199 柠檬酸含三个羧基，可赋予饮料酸味","在饮料中，柠檬酸能提供酸味，起到调味作用。把它与运动营养中的维生素和膳食纤维分开判断。","肠道蠕动要联系膳食纤维","fibre,117,111 mark;drop,219,90;drop,276,125;drop,242,144;t,180,183 部分膳食纤维吸水，可增加粪便体积;t,180,211 维生素的重要作用是参与调节代谢","促进肠道蠕动、帮助排便是膳食纤维的重要作用。维生素用于维持正常生理功能，不宜把这两类营养成分的主要作用直接互换。"],
  ["C2025-河北-3","微孔薄膜为什么还要检查材料成分？","barrier,180,119;t,180,190 薄膜截面示意，非实际孔径;t,180,213 饮用水分离膜应考虑哪些条件？","先辨认聚氯乙烯的结构","c,180,112 CH₂ CH::Cl CH₂ CH::Cl;q,59,112 80 112;q,278,112 299 112;t,180,189 局部连接，链向两端继续延伸;t,180,213 实际膜材料还可能含有添加剂","聚氯乙烯主链由碳碳单键相连，其链段上有氯取代基。判断膜材料是否适合接触饮用水时，还需要检查配方中的添加剂。","孔径合适不等于满足水质要求","barrier,180,117 migrate;kit,57,185 clay 可能迁移的添加剂;t,180,212 还需满足饮用水接触材料的安全要求","微孔主要影响分离性能。若普通配方中的添加剂可能迁移到水中，就不能只根据微孔结构认定这种薄膜适合作饮用水分离膜。"],
  ["C2026-重庆-1","四种修补材料中怎样识别高分子？","T,92,84 聚醚醚酮;T,268,84 不锈钢;T,91,146 氮化硅;T,270,146 高纯镁;w,91,163 145 190;w,268,163 208 190;t,180,217 分别看主体材料属于哪一类","先认出金属和无机非金属材料","metalRow,96,119 ＋ 3 43;vse,262,109 Si tet N N N N;t,98,183 钢和镁为金属材料;t,264,197 氮化硅局部;t,180,220 氮化硅是无机非金属材料","不锈钢是铁合金，高纯镁是金属单质。氮化硅由硅氮键连接成网络，属于无机非金属材料。这三者都不属于有机高分子。","聚醚醚酮中有重复的有机链段","pekether,180,122 on;t,180,180 局部显示芳环、醚键和酮羰基;t,180,209 连接向两端延伸，构成高分子链","聚醚醚酮含有芳香环，链段通过醚键和酮羰基等反复连接，能形成长链，因此它属于有机高分子材料。"],
  ["C2022-北京-1","太空实验中析出的晶体和冰","jar,89,71 water #96c8dc;water,248,109 0;t,89,204 醋酸钠溶液;t,262,179 水分子;t,261,204 形成冰晶","醋酸钠里有哪些离子？","T,180,78 CH₃COONa;w,172,94 118 126;w,188,94 242 126;T,97,157 CH₃COO⁻;ion,259,152 Na⁺ ochre;t,180,205 先看盐的组成，结晶水另计","析出的盐晶体含钠离子和醋酸根离子。醋酸根内部有共价键，但它整体带负电，与钠离子之间有离子键。","冰晶中仍能辨认完整的水分子","network,169,119 water;t,180,187 水分子之间有氢键;t,180,211 冰属于分子晶体","水凝固时，分子内部的氧氢共价键仍保留，分子之间形成氢键。两种晶体外观可能接近，却不能由外观断定其基本微粒相同。"],
  ["C2023-天津-1","月壤中的天然玻璃","rock,180,118;t,180,204 月壤颗粒示意，外形能决定晶体类型吗？","先认识晶体的长程有序","glass,101,119 ordered;t,262,94 平移一个周期;t,262,128 微粒位置能够;t,262,162 与邻处相重合;t,180,205 只示意同一层内的周期排列","判断是否是晶体，要检查内部微粒能否在较大范围内有规律地重复排列。有序图案在适当平移后仍能重合。","将天然玻璃与有序排列对比","glass,92,119;glass,269,119 ordered;t,92,196 玻璃结构示意;t,269,196 晶体结构示意;t,180,219 玻璃缺少长程有序性","天然玻璃中可以有局部结构，但没有贯穿整个样品的晶体周期性。天然形成也不改变这一点，因此它属于非晶体。"],
  ["C2023-河北-7","碱金属熔点差别与价电子","atom,87,121 Li 21;atom,267,121 Na 281;t,180,210 比较两个中性原子的最外层","把最外层电子单独拿出来","box,90,100 Li·2s 1;box,264,100 Na·3s 1;t,180,177 都有 1 个价电子;t,180,206 此处不能用价电子数的差异解释","锂和钠都位于第ⅠA族，最外层都是一个 s 电子。既然数目相同，就要寻找另一个能区分两种金属的因素。","再看粒子大小与金属键","metalRow,180,82 Li 4 42;metalRow,180,149 Na 4 64;t,180,204 锂半径较小，金属键通常较强;t,180,222 只示微粒间隔的相对变化","在同族碱金属中，价电子数相同。锂原子半径小，金属内部结合较强，因此其熔点较高，不能说锂的价电子更少。"],
  ["C2024-广西-5","白磷的熔点与哪一层作用有关？","p4o6,180,126;t,180,205 一个白磷分子由四个磷原子组成","分子内的六条棱都是磷磷键","fourP,84,118;fourP,180,118;fourP,276,118;t,180,173 每个四面体代表一个完整的 P₄;t,180,210 固态时有许多这样的分子","把白磷分成一个个四面体，每个四面体内部有六根磷磷共价键。要判断熔点，还得看这些分子如何聚集成晶体。","熔化后仍可保留四面体分子","fourP,82,107;fourP,260,133;h,118,105 224 129;t,182,91 !分子间作用;t,180,185 熔化主要克服分子之间的作用力;t,180,210 不能用分子内磷磷键较弱来解释","白磷为分子晶体。熔化时分子的排列变得无序，主要克服分子间作用力，无需把每个四面体的共价键全部拆开。"],
  ["C2025-河北-1","古建筑的斗拱和青瓦","braces,97,119;tiles,265,117;t,97,205 斗拱;t,265,205 青瓦","把斗拱对应到木材的成分","braces,92,116;w,164,116 191 116;fibre,265,116 mark;t,180,197 木材中有丰富的纤维素","图中的斗拱用木料制成，木材中有大量纤维素，还含木质素等。这些主要成分都属于有机物。","把青瓦与琉璃放在一起看","tiles,91,107;tiles,267,107 glazed;t,91,168 青瓦;t,267,168 琉璃构件示意;t,180,206 两者均以无机非金属材料为主","青瓦和琉璃都由无机原料加工而成，基石也以矿物为主。构件的颜色和装饰不能代替主要成分的判断。"],
  ["C2026-黑吉辽蒙-5","蚕丝衣物上的油污","weave,102,115;drop,102,111 oil;drink,264,115 plain;t,102,190 蚕丝织物;t,264,190 含苏打的热水;t,180,215 洗涤时既要考虑油渍，也要考虑织物","先把常用名称还原为成分","ion,72,112 Na⁺ iris;ion,131,112 Na⁺ iris;ion,254,112 CO₃²⁻ jade 33;t,180,177 苏打是碳酸钠，水溶液呈碱性;t,180,205 只表示离子的组成和比例","苏打是碳酸钠，在水中形成碱性溶液。它有助于去油，但洗涤效果还要看织物能否耐受这样的环境。","再看蚕丝中的蛋白质","weave,82,115;w,153,115 183 115;pep,261,115 open;t,180,190 热的碱性溶液会损伤蛋白质纤维;t,180,215 右图示意肽链结构受到影响","蚕丝的主体是蛋白质，热碱液容易损伤纤维。去油的同时还要保护衣物，因此不能照搬洗涤其他材料的做法。"],
  ["C2025-北京-3","蔗糖、蛋白质和油脂的分子大小","crumbs,66,116 2;pep,180,116;drop,291,116 oil;t,66,182 蔗糖;t,180,182 蛋白质;t,291,182 油脂;t,180,214 食品来自天然原料就一定是高分子吗？","水解一个蔗糖分子","sugarPair,180,78;w,180,107 180 137;sugarPair,180,164 apart;t,113,210 葡萄糖;t,247,210 果糖","蔗糖是二糖，一个分子水解后得到一分子葡萄糖和一分子果糖。只有两个糖单元，不能归为高分子。","比较蛋白质和油脂的骨架","pep,180,78 flat;t,180,121 蛋白质由大量氨基酸残基连接;z,180,158 3 ochre 11;t,180,205 油脂分子只有三个酯基，每球代表一个","蛋白质属于天然高分子。油脂是甘油和高级脂肪酸组成的三酯，能水解不等于它是高分子。检验“都是”的说法只需找到一个反例。"],
  ["C2026-湖北-1","高糖饮料能长期代替饮用水吗？","drink,94,115 juice;drink,266,115 plain;t,94,191 高糖饮料;t,266,191 饮用水","同样补充水分，还会带进什么？","drink,71,118 juice;w,122,118 160 118;drop,239,83;crumbs,239,155 3;t,239,118 水;t,239,197 糖的额外摄入","把高糖饮料的两个成分分开考虑。喝饮料能补充水分，同时还会摄入糖。能提供糖和水不能推出适合长期替代饮用水。","再分辨食物必须提供的营养成分","pep,180,82 flat;w,180,106 180 130;amino,180,156;t,180,197 部分氨基酸必须由膳食提供;t,180,218 图示意食物蛋白质消化后释放氨基酸","组成蛋白质的某些氨基酸人体自身不能合成，需要从食物获得。类似地，亚油酸也是需要通过膳食获取的必需脂肪酸。"],
  ["C2026-山东-16","铜基多孔材料在晶胞顶点吸附二氧化碳","tall,39,188 85 113 jade;t,259,86 a pm × a pm;t,259,122 高 c pm;kit,198,162 jade 吸附位置;t,180,218 只保留晶胞外框和题给的吸附位置","一个顶点要分给周围八个晶胞","octants;sphere,96,118 jade 7;t,256,86 8 个顶点;t,256,125 每个计入 ⅛;t,256,165 8 × ⅛ ＝ 1;t,180,213 一胞平均吸附一个 CO₂ 分子","每个顶点被八个相邻晶胞共用。图中中心位置合起来对应一个顶点，均摊后，一个晶胞的八个顶点合计吸附一个二氧化碳分子。","所求体积是 1 cm³","tall,44,173 81 98;t,246,88 一胞的体积;t,246,121 a²c × 10⁻³⁰ cm³;qty,247,175 10³⁰ a²c·Nₐ 93;t,316,182 mol;t,180,220 用总体积除以一胞体积，再除以 Nₐ","一皮米等于 10⁻¹⁰ 厘米。一立方厘米中含有 10³⁰ 除以 a²c 个晶胞，吸附的分子数与晶胞数相等。最后用阿伏加德罗常数换成摩尔。"],
  ["C2025-上海-4","碳酸丙烯酯的五元环","sketch,180,122 cyclicCarbonate;t,180,217 先区分环上的键和伸到环外的键","沿环走一圈，先不补氢","sketch,99,122 cyclicCarbonate 01234;t,255,86 环内 5 根 σ 键;t,255,122 羰基贡献 1 根;t,255,158 甲基接环 1 根;t,180,216 不计碳氢键时合计 7 根","五元环的五条边各是一根 σ 键。环外还有一根连接甲基的单键，羰基双键中也含一根 σ 键，先得到七根。","把键线式省略的氢补回","c,180,105 H₂C::O CH::O CH₃;t,180,66 环中碳链局部，省略其余连接;t,180,192 碳氢键 2 ＋ 1 ＋ 3 ＝ 6 根;t,180,215 每个分子有 7 ＋ 6 ＝ 13 根 σ 键","沿相连的三个碳逐一补氢，其中一个是亚甲基，一个是次甲基，最后一个是甲基。补上六根碳氢键后，每摩尔分子含 13 mol σ 键。"],
  ["C2022-山东-3","两条制氧核素的反应有相同的起点","nu,62,89 O 16 8;T,110,94 ＋;nu,156,89 He 3 2;w,205,89 248 89;nu,288,89 O 13 8;nu,62,165 O 16 8;T,110,170 ＋;nu,156,165 He 3 2;w,205,165 248 165;nu,288,165 O 15 8;t,180,213 右边还分别生成 X、Y，图中暂略去","先守恒左右两侧的下标","nu,74,90 O 13 8;nu,74,156 O 15 8;t,124,95 ＋;t,124,161 ＋;nu,174,90 X ？ 2;nu,174,156 Y ？ 2;t,267,95 8 ＋ 2 − 8;t,267,161 8 ＋ 2 − 8;t,180,206 核电荷数都是 2，属于氦元素","两条反应左侧的核电荷数都是 8 加 2，右侧的氧已占去 8，余下的核电荷数都是 2。核反应式中不用数核外电子。","再按质量数分别作差","nu,71,89 He 6 2;nu,71,153 He 4 2;t,216,94 X　16 ＋ 3 − 13 ＝ 6;t,216,158 Y　16 ＋ 3 − 15 ＝ 4;t,180,204 核电荷相同，质量数不同","两条反应的起始质量数均为 19，分别减去 13 和 15，得到 6 和 4。因此 X、Y 是氦的两种同位素。"],
  ["C2025-江苏-2","把锂核反应中的四种粒子摆在两边","nu,46,113 n 1 0;T,86,119 ＋;nu,128,113 Li 6 3;w,163,113 196 113;nu,230,113 H 3 1;T,268,119 ＋;nu,308,113 He 4 2;t,180,173 逐列核对质量数和核电荷数","从左上和左下分别验算","nuc,44,112 0 1 2 9;nuc,114,112 3 3 3 9;T,72,116 ＋;w,161,112 199 112;nuc,234,112 1 2 3 8;T,276,116 ＋;nuc,312,112 2 2 2 9;kit,84,176 jade 质子;kit,231,176 ochre 中子;t,180,207 左右各有三个质子和四个中子","左侧是一个中子和一个锂核。右侧生成的氚核有一个质子和两个中子，氦核有两个质子和两个中子，前后核子总数相同。","把得到的氚与氘作比较","nu,90,85 H 3 1;nu,267,85 H 2 1;nuc,90,146 1 2 3 11;nuc,267,146 1 1 2 11;t,180,198 两种氢核都只有一个质子","氚比氘多一个中子，二者核电荷数均为 1，是氢的两种同位素。再检查锂的基态电子排布，三个电子就应排完。"],
  ["C2022-广东-9","沿原图取出淀粉和葡萄糖这一段","carbonCycle,180,129;t,180,218 沿题图箭头找到葡萄糖和淀粉","逆着糖单元的连接方向思考","unit,180,80 6 jade;w,180,99 180 141;t,251,129 充分水解;unit,180,164 6 jade split;t,180,205 下排每个球代表一个葡萄糖分子","淀粉是多糖，组成淀粉的葡萄糖残基可以在一定条件下通过水解逐步分开。充分水解的最终产物是葡萄糖。","另取一氧化碳核对电子数","atom,90,107 C 24;atom,269,107 O 26;t,180,195 一个 CO 分子含 6 ＋ 8 ＝ 14 个电子;t,180,214 图示两个中性原子各自提供的电子数","一氧化碳分子呈电中性，电子总数就是各原子质子数之和。一摩尔一氧化碳含十四摩尔电子，别把分子个数当作电子个数。"],
  ["C2026-河北-1","机器人皮肤中的硅橡胶","T,89,90 硅橡胶;T,267,90 碳化硅;T,89,148 石墨烯;T,267,148 光导纤维;w,72,164 130 187;w,267,164 213 187;t,180,214 含有硅或碳，是否就能判断有机物？","先区分碳单质与无机化合物","mesh,94,121 C;vse,263,120 Si tet C C C C;t,93,197 石墨烯是碳单质;t,264,204 碳化硅是无机物","石墨烯中只有碳元素，属于单质。碳化硅和石英光纤的主体二氧化硅则是无机化合物。物质分类不能只看有没有碳或硅。","硅橡胶中的硅原子还连有有机基团","c,180,119 O Si:+CH₃:+CH₃ O Si:+CH₃:+CH₃ O;t,180,195 以聚二甲基硅氧烷的一段为例;t,180,219 硅氧主链两侧连着甲基","在这类硅橡胶中，硅氧主链上还连接有机基团，形成有机硅高分子。这些侧基与单独的二氧化硅网络有明显区别。"],
  ["C2026-河北-3","核查生成聚乳酸的反应式","c,180,127 H₃C CH:OH COOH;t,180,179 从一个乳酸分子追踪中间的碳;t,180,210 连接成链以后什么基团仍是支链？","只将羟基和羧基接成酯","c,180,113 R O CH:!CH₃ C:=O O R′;t,180,184 连接中间碳的甲基应保留;t,180,210 链内不能把这条支链改成羟基","缩聚反应中，乳酸的羟基氧参与形成酯键，与中间碳相连的甲基不参与。核对链节时先找这条保留下来的支链。","再按两个未反应的端基核对水量","joins,180,98 4 yes;t,180,137 四个单体留下三个连接点;T,180,170 羟基端　—　主链　—　羧基端;t,180,207 一条线形链脱去 n − 1 个水分子","四个单体排成一条链，形成三个酯键。推广到 n 个乳酸就形成 n − 1 个酯键，两端仍有羟基和羧基，因此水的系数也应相应核对。"],
  ["C2025-贵州-14","氮化锂中的层内和层间距离","li3n,89,121;li3n,237,119 column;kit,83,215 slate 氮;kit,214,215 jade 锂","取层内三个氮构成的等边三角形","li3n,98,125 radial;t,260,84 边长 365 pm;t,260,124 中心到顶点;t,260,165 365 ÷ √3 pm;t,180,215 层内最近的锂氮距离约为 211 pm","同一层内，锂处在三个氮围成的等边三角形中心。中心到顶点的距离是边长除以根号三，约为 211 皮米。","再把层间的高度取一半","li3n,48,120 column;t,250,83 388 ÷ 2 ＝ 194;t,250,126 194 ＜ 211;t,250,166 单位均为 pm;t,180,213 电荷相同的一对离子，距离越短吸引越强","层间的锂处在上下两个氮的正中间，锂氮距离为 194 皮米。与层内同一对离子相比，层间距离较短，静电吸引更强。"],
  ["C2025-陕晋青宁-8","沿晶胞的体对角线观察","bag,27,183;kit,214,73 jade B;kit,214,107 slate C;kit,214,141 ochre N;kit,214,175 iris Ag;t,180,216 银与四个氮相连，四条支链分别伸向顶点","先投影晶胞顶点和体心","bproj,109,121;t,269,85 两端投到中心;t,269,126 另六个顶点;t,269,158 构成正六边形;t,180,216 暂时不标出氮和碳","沿体对角线看，两个端点与体心重合在投影中心。其余六个硼原子投到正六边形的六个顶点，先用这些位置作参照。","把其余三条支链投向相隔的顶点","bproj,105,124 on;kit,212,81 jade 硼在最外端;kit,212,123 slate 碳靠近硼;kit,212,165 ochre 氮靠近银;t,180,218 沿视线的一条支链投影重合于中心","一条支链沿观察方向，其余三条伸向六边形上交替出现的顶点。银、氮、碳、硼在投影中仍须共线，若指向边的中点就不符合原晶胞。"],
  ["C2026-四川-14","钙钛矿晶胞的哪一处被替换？","cell,30,187 102 slate . clay jade;kit,196,80 slate Bi³⁺ 在顶点;kit,196,122 jade Sc³⁺ 在体心;kit,196,164 clay O²⁻ 在面心;t,180,218 题给初始参数 δ ＝ 1.29","把氧离子半径取为一个单位","radiusSum,52,110;t,180,180 绿色是氧离子半径，橙色是体心离子半径;t,180,210 分母由 1.54 缩小到 1.378","顶点和面心的离子没有改变。用氧离子半径作单位，替换后的体心离子半径为 0.54 乘 0.7，即 0.378。只有分母变小。","按分母变化的倍数修正 δ","T,180,76 1.29 × 1.54 ÷ 1.378 ≈ 1.44;window,180,135;t,180,200 绿色线段是形成题给立方晶胞的范围","分子不变时，新旧参数之比等于旧分母与新分母之比。新值约为 1.44，超过上限 1.41，不能再按题给条件判为立方晶胞。"],
  ["C2022-湖北-7","高硬度的碳玻璃一定是晶体吗？","fullerene,100,123;w,179,123 224 123;T,273,130 碳玻璃;t,180,214 从题给的非晶态条件入手","把材料的硬度和内部排列分开","glass,102,122;t,264,88 局部结合可以牢固;t,264,124 仍可能没有;t,264,160 长程周期性;t,180,211 只示意排列特征，不代表实际成键","硬度描述材料对局部形变的抵抗能力。判断晶体需要看内部微粒的长程有序性，硬度大不足以证明具有晶体结构。","再判断能否自发形成规则晶形","glass,92,123;glass,268,123 ordered;t,92,197 非晶态碳玻璃;t,265,197 有序晶体示意;t,180,220 自范性是晶体的典型特征","晶体在适宜条件下可自发形成一定的几何外形。题干明确碳玻璃是非晶态材料，因此不能把晶体的自范性套用给它。"],
  ["C2023-天津-2","辨析油脂与淀粉的分子结构","drop,94,109 oil;unit,262,109 4 jade;t,94,178 油脂;t,262,178 淀粉局部;t,180,211 右侧每球示意一个糖单元","把三条长链与大量链节区别开","fat,184,111 ester;t,180,196 R 代表长链烃基，红色标出三个酯基;t,180,217 一个甘油骨架只连接三条脂肪酸链","油脂属于高级脂肪酸甘油酯。长烃基使分子相对较大，却没有形成由大量链节重复构成的高分子。淀粉才是天然高分子。","另用一种氨基酸检查两性","c,180,105 *H₂N CH₂ !COOH;t,180,151 甘氨酸;w,94,132 94 171 *;w,258,132 258 171 !;t,94,199 *氨基能接受 H⁺;t,258,199 !羧基能给出 H⁺","以甘氨酸为例，氨基可结合质子，羧基可电离出质子。因此它能与酸反应，也能与碱反应，表现出两性。"],
  ["C2023-浙江（1月）-8","所有单糖都含醛基吗？","z,122,82 6 slate 6;z,122,121 12 azure 6;z,122,160 6 clay 6;t,261,87 6 个碳;t,261,126 12 个氢;t,261,165 6 个氧;t,180,207 葡萄糖与果糖都有相同的原子组成","先看葡萄糖的链端","c,180,113 HOCH₂ (CHOH)₄ !C:=!O !H;t,180,170 醛基中的碳与氢相连;t,180,204 除醛基外还含多个羟基","写出葡萄糖的开链结构。链端有醛基，其他碳上还有多个羟基，所以葡萄糖属于多羟基醛。","把果糖的羰基放回链内","c,180,113 HOCH₂ !C:=!O (CHOH)₃ CH₂OH;t,180,171 羰基碳两侧都是碳原子;t,180,204 果糖是多羟基酮，也属于糖类","果糖的开链结构中有酮羰基，属于多羟基酮。把糖类只定义为多羟基醛及其缩合产物，会漏掉果糖这类糖。"],
  ["C2023-湖南-1","从竹简到纸张，先找植物纤维","bamboo,89,120;sheets,267,119;t,89,194 竹简;t,267,194 纸张","认出竹材中的天然高分子","bamboo,87,111;w,151,111 188 111;fibre,265,111 mark;t,180,182 竹材中的主要成分之一是纤维素;t,180,209 右图表示多条纤维素链","竹材与造纸所用的多种植物原料都含纤维素。判断竹简的成分时，要看竹材的主体，不能从表面文字所用的颜料推断。","造纸还包括处理原料的过程","trunk,89,115;w,166,115 202 115;sheets,274,115;t,180,185 原料中的杂质可在蒸煮等过程中反应;t,180,211 不能只看最后的抄纸和干燥","古法造纸包括处理植物原料、去除部分杂质和抄纸等环节。部分杂质在处理过程中发生化学变化，不能把全程都归为物理变化。"],
  ["C2023-辽宁-1","长链脂肪酸与聚四氟乙烯","chain,45,94 9 23 15;q,229,94 254 109;t,284,114 COOH;t,180,154 示意脂肪酸的烃基和右端羧基;t,180,191 烃基较长是否足以判断为高分子？","看常见高级脂肪酸的确定组成","c,180,110 H₃C (CH₂)₁₆ !COOH;t,180,164 以硬脂酸为例，共有十八个碳;t,180,202 常见脂肪酸分子量还达不到高分子范围","以常见的硬脂酸为例，烃基虽长，一个分子仍只有十八个碳。由二氧化碳合成脂肪酸是在合成有机物，不能据此认定生成了高分子。","聚四氟乙烯才有大量重复的链节","poly,180,121 62 C:F:F C:F:F;t,180,209 n 表示许多这样的单元相连","聚四氟乙烯是四氟乙烯加聚形成的高分子，每个链节中两个碳各连接两个氟。判断时要比较分子结构，不能只看用途和名称。"],
  ["C2024-广西-1","甘蔗汁如何变成白糖？","cane,63,118;w,118,118 138 118;drink,180,118;w,223,118 250 118;crumbs,295,118 2;t,63,193 甘蔗;t,180,193 蔗汁;t,295,193 白糖","区分除去有色杂质和生成新糖","drink,77,116;w,128,116 191 116;crumbs,262,116 3;t,77,197 蔗汁;t,262,197 蔗糖晶体;t,180,218 结晶、脱色过程中保留的是蔗糖","甘蔗汁中原有蔗糖，结晶和脱色使蔗糖得到提纯。这些工序没有把蔗糖都转化成葡萄糖，所得白糖的主要成分仍是蔗糖。","生成葡萄糖需要另看水解","sugarPair,76,117;w,141,117 190 117;t,167,91 水解;sugarPair,271,117 apart;t,74,180 蔗糖;t,213,180 葡萄糖;t,315,180 果糖;t,180,211 两种颜色示意不同的糖单元","如果蔗糖发生水解，会同时得到葡萄糖和果糖。制糖过程要从原料中提取蔗糖，不能把制糖和水解混为一谈。"],
  ["C2024-贵州-1","从青陶罐与蜡染百褶裙找主要材料","vase,89,115;skirt,267,115;t,89,190 陶罐;t,268,190 蜡染百褶裙;t,180,215 造型只作材料示意","先看裙子的织物而非染料","skirt,81,119;w,151,119 187 119;weave,266,119;t,180,198 纱线交织成织物，主体来自天然纤维","题目问主要材料。百褶裙的颜色来自染整，构成裙身的却是天然纤维织物。陶罐和金属器物的主体都属于无机材料。","放大观察棉麻纤维中的纤维素","fibre,90,111 mark;w,164,111 194 111;unit,266,111 4 jade;t,180,175 右侧为纤维素链的局部;t,180,203 一个球表示一个葡萄糖残基","棉麻等植物纤维以纤维素为主。纤维素由大量葡萄糖残基相连而成，属于天然高分子，所以应从织物中寻找对应文物。"],
  ["C2024-贵州-3","洗洁精怎样带走餐具上的油？","emulsion,98,118;drop,263,115 oil;t,98,186 水和油;t,263,186 油滴;t,180,213 先弄清油滴分散和油脂分子水解的区别","表面活性剂把两种性质连起来","orient,100,122;w,237,75 164 89 *;t,269,69 %亲水端朝外;w,233,160 135 131 *;t,268,183 *亲油端朝内;t,180,212 中间黄色区域为油滴，外面是水","表面活性剂分子有亲水和亲油的部分。亲油部分伸入油滴，亲水部分朝向周围的水，使小油滴能较稳定地分散在水中。","看油从整层变成许多小滴","emulsion,87,119;w,162,119 194 119;emulsion,271,119 mix;t,180,190 油滴分散后容易随水冲走;t,180,214 这种作用叫乳化","乳化改变的是油在水中的分散状态。要说明油脂发生水解，必须有酯基断裂并形成新物质的依据，单凭油污被洗去不能断定水解。"],
  ["C2025-上海-22","沿中间体 D 的含氮五元环找手性碳","sketch,215,125 azaOH;t,180,219 Bn 表示苄基，Ph 表示苯基","先定位带羧基的环碳","sketch,215,125 azaOH 4;t,99,78 一侧直连氮;t,95,104 另一侧先到碳;t,180,218 另接氢和羧基，四种基团互不相同","红点处一个方向直接遇到氮，另一个方向则先遇到亚甲基。再看外侧的羧基与氢，这个碳满足手性碳的条件。","再沿羟基所在碳的两条路寻找氮","sketch,215,125 azaOH 2;t,95,81 先到的都是碳;t,95,109 再比较下一层;t,180,218 两条路径不同，D 中共有两个手性碳","这个碳还连着苯基和羟基。环内左侧经过一个亚甲基就遇到氮，右侧则要再经过一个带羧基的碳。两条路径不同，也属于手性碳。"],
  ["C2022-上海-3","氧化钠中两份正电荷来自哪里？","T,180,83 Na₂O;lewis,80,133 Na:R;lewis,180,133 O:udLR;lewis,280,133 Na:L;t,180,197 画出两个钠和一个氧的价电子","两个钠各给氧一个电子","T,68,128 Na⁺;w,95,122 143 122;T,290,128 Na⁺;w,266,122 217 122;lewis,180,122 O:udLR;t,119,104 e⁻;t,242,104 e⁻;t,180,186 氧从六个最外层电子补到八个","一个钠原子只能提供一个最外层电子。两个钠各提供一个电子，正好让一个氧原子达到八电子结构。","离子分开写并核对电荷","T,89,130 Na⁺;anion,180,124 O ²⁻;T,277,130 Na⁺;t,180,183 两个 Na⁺ 各带一个单位正电荷;t,180,209 氧离子带两个单位负电荷","氧离子最外层四对电子要全部标出，电荷写在方括号外。两个钠离子各自标一个正电荷，电荷代数和为零。"],
  ["C2022-上海-4","二氧化碳的键与分子极性","T,180,87 CO₂;atom,99,128 C 24;atom,261,128 O 26;t,180,210 先比较组成元素，再看分子的形状","不同元素之间的成键电子偏向氧","c,180,111 O =C =O;w,172,144 135 144;w,188,144 225 144;t,180,184 两根碳氧双键都是极性共价键;t,180,209 箭头示共用电子偏移方向","氧吸引电子的能力比碳强，两根碳氧键都有极性。分子本身是否有极性，还要看两根键的方向能否使极性相互抵消。","直线形使两个方向的作用相抵","sticks,180,106 line C O O;w,174,143 116 143;w,186,143 244 143;t,180,175 键角 180°，两端等效;t,180,207 CO₂ 为非极性分子","两个氧位于碳的两侧，三原子共线，等大的键偶极相互抵消。二氧化碳是共价化合物，其水溶液能导电与反应生成碳酸有关。"],
  ["C2022-辽宁-3","一小份氧十八中有多少中子？","nu,83,113 O 18 8;crumbs,249,112 3;T,249,162 样品 1.8 g;t,180,202 方块只表示样品，不代表粒子数","从一个氧核数起","nuc,101,119 8 10 6 9;kit,202,101 jade 八个质子;kit,202,139 ochre 十个中子;t,180,196 每个氧核含 18 − 8 ＝ 10 个中子","左上是质量数，左下是质子数。两者相减，每个氧十八原子有 10 个中子。先确定这个倍数，再处理样品质量。","样品质量先换成氧原子的物质的量","qty,85,111 1.8 g 18 g/mol 86;w,143,111 194 111;z,265,111 10 ochre 5;t,84,165 0.10 mol 氧原子;t,267,165 乘以 10;t,180,206 合计 1 mol 中子","按每摩尔氧十八原子约 18 g 计算，样品中有 0.10 mol 氧原子，乘以每个原子的中子数 10，得到 1 mol 中子。"],
  ["C2023-江苏-5","氢元素的三位成员","nu,62,115 H 1 1;nu,178,115 H 2 1;nu,294,115 H 3 1;t,180,172 从氢原子核内找到共同的粒子;t,180,203 再看质量数为何不同","把同一个质子留在每一组里","nuc,62,113 1 0 3 11;nuc,178,113 1 1 3 11;nuc,294,113 1 2 3 11;t,62,161 氕;t,178,161 氘;t,294,161 氚;kit,90,201 jade 质子;kit,223,201 ochre 中子","从左到右，中子数依次是 0、1、2，质子数都为 1。三种核素都属于氢元素。题中元素的种类由质子数决定。","再分辨氢的两种成键环境","c,106,113 H !O !O H;ion,262,98 Ca²⁺ slate 23;ion,228,147 H⁻ azure 16;ion,296,147 H⁻ azure 16;t,107,195 过氧化氢;t,264,195 氢化钙","过氧化氢分子中还有氧氧非极性键。氢化钙由钙离子和氢负离子构成，不能按单个氢化钙分子讨论，右图只表示离子数之比。"],
  ["C2024-山东-4","怎样比较四种相似网络的熔点？","c,94,89 C C;c,265,89 Si Si;c,94,151 Si C;c,265,151 B N;t,180,204 各取一个近邻原子对，省略外围连接","先比较硅和碳形成的键","twin,91,119 C C 58 15;twin,261,119 Si Si 87 21;t,91,174 碳原子较小;t,260,174 硅原子较大;t,180,212 相似结构下，较长的键通常较弱","四种物质都是空间网络相似的共价晶体。硅原子比碳大，硅硅键一般比碳碳键长而弱，先把单晶硅列为低熔点候选。","再对比含较小原子的两种网络","vse,91,114 Si tet C C C C;vse,266,114 B tet N N N N;t,91,199 碳化硅;t,266,199 立方氮化硼;t,180,219 结合四种键的强弱选单晶硅","碳化硅中硅连接的是半径较小的碳，立方氮化硼中两个原子也较小。在这四种同类晶体中，单晶硅的网络相对容易破坏，熔点最低。"],
  ["C2022-浙江（1月）-14","蛋白质遇浓硫酸铵溶液","pep,92,119;jar,269,61;t,92,190 蛋白质分子示意;t,269,190 浓硫酸铵溶液;t,180,215 观察析出后能否重新分散","把析出和再溶解连起来","protTube,67,62;w,103,110 143 110;protTube,180,62 salt;w,220,110 255 110;protTube,292,62;t,125,87 加盐;t,236,87 加水;t,67,185 分散;t,180,185 析出;t,292,185 再分散;t,180,213 紫色颗粒代表蛋白质","浓硫酸铵溶液可以使蛋白质盐析。析出的蛋白质加水后还可以重新溶解，所以不能把这种盐析列为蛋白质变性。","苯与乙烯直接反应时看侧链","a,83,102;c,248,102 H₂C =CH₂;T,154,108 ＋;w,178,122 178 144;a,141,180 0CH₂CH₃;t,279,185 乙苯","苯和乙烯在催化剂作用下生成乙苯。乙苯侧链没有碳碳双键，不能将直接产物写成苯乙烯。再注意石油分馏得到的是混合物。"],
  ["C2022-浙江（6月）-6","制皂原料一定是高分子吗？","drop,83,117 oil;w,135,117 187 117;soap,262,117;t,83,183 油脂;t,262,183 肥皂;t,180,213 用途和分子类别要分别检验","先还原甘油的三个羟基","c,180,111 CH₂:!OH CH::!OH CH₂:!OH;t,180,194 甘油能与三分子脂肪酸形成三酯","甘油含三个羟基，一个甘油分子可与三个高级脂肪酸分子酯化形成油脂。这种三酯没有大量重复的结构单元，不是高分子。","制皂利用了酯基水解的性质","c,180,98 R C:=O O R′;w,180,115 180 140;t,234,132 碱性水解;c,117,158 R !COONa;soap,274,165;t,180,214 只画出一个酯基所生成的脂肪酸钠","油脂经碱性水解可得到高级脂肪酸盐，能够用于制皂。制皂用途成立，并不能据此判定油脂属于高分子。"],
  ["C2023-海南-2","三组显色现象要与哪种试剂配对？","unit,61,108 3 jade;pep,180,108;b,294,122 0OH;t,61,185 淀粉局部;t,180,185 蛋白质;t,294,185 苯酚","先固定蓝色和紫色的实验","jar,91,59 #29478f;jar,267,59 #8654b5;t,91,183 淀粉与碘;t,267,183 苯酚与氯化铁;t,91,211 %蓝色;t,267,211 &紫色","淀粉遇碘呈蓝色，苯酚溶液遇氯化铁溶液呈紫色。核对颜色时应把待测物和所加的试剂成对检查。","蛋白质的黄色反应还要核对酸","pep,75,114;w,142,114 231 114;t,184,91 浓硝酸;jar,274,62 #eaca43;t,180,192 含某些芳香族氨基酸残基的蛋白质;t,180,215 题中写的是浓硫酸","含有某些芳香族氨基酸残基的蛋白质遇浓硝酸可以显黄色。把试剂换成浓硫酸，就不能沿用这个颜色判断。"],
  ["C2023-湖北-5","线形脲醛树脂的脱水数","c,87,122 H₂N C:=O NH₂;T,180,127 ＋;T,270,127 2 HCHO;t,180,183 一份尿素与两份甲醛;t,180,212 按题图所示的开链结构计数","先还原含两个羟甲基的中间体","c,180,118 HOCH₂ NH C:=O NH CH₂OH;t,180,177 两端各含一个 —CH₂OH;t,180,207 先得到二羟甲基脲，这一步不脱水","按题图的组成核对，一分子尿素和两分子甲醛可以形成一分子二羟甲基脲。这一步是加成，不能先算掉一分子水。","再看羟甲基之间形成的醚键","c,180,87 R CH₂ *O CH₂ R′;joins,180,148 3 yes;t,180,185 三个中间体只要两处连接;t,180,214 n 个中间体形成一条链脱去 n − 1 份水","按给定的线形产物，羟甲基之间缩合形成醚键。两端还保留羟基，故 n 个二羟甲基脲只需 n − 1 次脱水，不能直接写 n 份水。"],
  ["C2023-浙江（6月）-1","四种材料怎样按主要成分分类？","mesh,90,119 C;material,256,116;t,90,196 石墨烯;t,262,196 纤维中的链段示意;t,180,217 碳元素的存在能直接说明是有机物吗？","先把单质、合金与无机物排开","metalRow,93,123 ＋ 3 42;vse,263,122 Si tet O O O O;t,90,181 不锈钢是合金;t,262,209 石英光纤的主体;t,90,210 石墨烯是单质","石墨烯是碳单质，不锈钢是金属材料，石英光纤以二氧化硅为主。辨别有机材料应看主体成分的结构。","沿聚酯链找到酯基","c,180,127 R C:=!O !O R′;t,180,173 R 和 R′ 表示延伸的有机链段;t,180,209 聚酯纤维属于有机高分子材料","聚酯链中反复出现连接有机基团的酯基。这样的有机高分子是聚酯纤维的主要成分，不能仅凭纤维状外观和石英光纤归为一类。"],
  ["C2023-浙江（6月）-8","由苯酚和甲醛合成树脂","a,76,123 0OH;T,193,128 ＋;c,272,123 H₂C =O;t,180,204 两个苯环间怎样建立新的连接？","先找连接两个苯环的碳","bridgePh,180,132 yes;t,180,201 只画一种局部连接，红色是亚甲基","甲醛提供一个碳，最后可以成为两个苯环之间的亚甲基。注意两个酚羟基仍在芳环上，连接处另有新的碳碳键。","别把缩合当成烯烃加聚","c,180,84 Ar CH₂ Ar′;T,180,124 同时脱去 H₂O;olefin,180,178;t,74,172 另一例;t,285,173 乙烯","苯酚和甲醛反复形成亚甲基桥时伴随小分子水脱出，属于缩聚。乙烯加聚则利用碳碳双键把单体依次接入长链，不伴随水脱出。"],
  ["C2025-湖北-9","二氧化硫晶胞中的硫原子位置","so2s,26,187;kit,225,87 clay S;t,263,129 a、b、c 互异;t,263,168 略去氧原子;t,180,218 长方体示意，边长不按比例","从体心的硫连到十二个棱中点","so2s,25,187 lines;t,266,76 三种矩形截面;t,266,114 !b 与 c;t,266,148 *a 与 b;t,266,182 %a 与 c;t,180,218 每种颜色有四条等长的半对角线","体心到棱中点的连线可按方向分成三组。各组分别是三种矩形截面对角线的一半，每组有四个等距的硫原子。","只保留边长较小的两维","coplanar,109,118 75 50 clay;t,264,89 四个棱中点;t,264,126 与中心等距;t,264,163 同处一个平面;t,180,210 挑出对角线最短的矩形截面","三条棱长互不相等，较短的两条围成的矩形对角线最短。因此最近一组只有四个硫原子，不能把三组全部加起来。"],
  ["C2024-重庆-1","从调味品包装辨认白砂糖","pack,91,116 白砂糖 red;pack,264,116 食盐;t,180,198 先确定主要成分，再核对化学式","蔗糖是由两种糖单元组成的二糖","sugarPair,180,81;w,180,110 180 136;sugarPair,180,164 apart;t,126,212 葡萄糖;t,237,212 果糖;t,226,129 水解","白砂糖的主要成分是蔗糖。一个蔗糖分子水解消耗一分子水，得到一分子葡萄糖和一分子果糖。","由两种单糖反推蔗糖分子式","sphere,75,78 jade 14;sphere,236,78 ochre 14;t,128,83 C₆H₁₂O₆;t,289,83 C₆H₁₂O₆;w,180,100 180 139;t,254,128 减去一分子水;T,180,171 !C₁₂H₂₂O₁₁;t,180,208 两种单糖分子式相同，结构不同","从两个 C₆H₁₂O₆ 的原子总数中扣去一个 H₂O，得蔗糖的分子式 C₁₂H₂₂O₁₁。糖的甜味相似，不表示它们有相同的分子式。"],
  ["C2024-黑吉辽-5","米酒中的乙醇是什么时候出现的？","food,85,125 hot;pot,265,119;t,85,195 米饭;t,265,195 米酒容器;t,180,216 分清发酵前后可能出现的物质","把原料和发酵产物分开","unit,76,106 4 jade;w,143,106 175 106;c,267,106 H₃C CH₂ OH;t,77,163 淀粉的局部;t,267,163 乙醇;t,180,204 中间还有糖化和发酵等过程","乙醇是发酵过程中的产物。题述降温时，米饭中的糖还没有大量转化为乙醇，不能把降温原因解释为防止乙醇挥发。","再联系温度对酶活性的影响","pep,84,111;w,147,111 185 111 !;pep,265,111 open;t,166,86 过热;t,180,182 高温可破坏酶蛋白原有的空间结构;t,180,211 酶活性随之下降","米酒形成涉及微生物和酶的作用。温度过高会影响微生物和酶的活性，这才是理解题述现象的关键。"],
  ["C2023-山东-16","先观察含铜氟化物中的两类阳离子","kcu,42,199;kit,191,90 jade 顶点和体心;kit,191,130 slate 另有两层棱上位置;t,257,173 晶胞参数 a、b、c;t,180,221 略去氟离子，只观察阳离子的位置","两类位置分别均摊","kcu,40,196 cu;kcu,215,196 k;t,93,220 8 × ⅛ ＋ 1 ＝ 2;t,270,220 8 × ¼ ＋ 2 ＝ 4","顶点加体心共两个，竖棱上八个位置和内部两个位置共四个。氟在棱上十六个、面上四个、内部两个，均摊共八个。再由电荷守恒，得每胞有两个铜离子和四个钾离子。","一胞的质量由两份化学式计算","tall,43,178 71 105;t,250,77 K₂CuF₄;t,250,113 2 × 218 ＝ 436;qty,250,159 436 abc·Nₐ 96;t,180,215 上式再乘 10³⁰，密度单位为 g/cm³","一胞含两份 K₂CuF₄，质量为 436 除以阿伏加德罗常数，单位为克。体积是 abc 乘 10⁻³⁰ 立方厘米，两者相除即可。"],
  ["C2024-福建-1","木材黏合剂中树脂的来源","board,180,115 apply;t,180,188 绿色表示木板之间的黏合层;t,180,212 对比木质素和酚醛树脂","从酚醛树脂的一处亚甲基桥入手","bridgePh,180,128 yes;t,180,191 桥碳来自甲醛，芳环来自苯酚;t,180,213 只画聚合物中的一种局部连接","酚醛树脂中苯环之间可经亚甲基连接。把这个碳的来源追溯到甲醛，再看保留下来的酚羟基，就能认出两种原料。","按来源区分天然与合成高分子","a,91,111 0OH;c,263,111 H C:=O H;w,112,155 157 177;w,249,155 203 177;t,180,202 缩聚生成酚醛树脂","木质素是植物中的天然高分子。树脂虽能用于木材黏合，酚醛树脂本身由苯酚和甲醛缩聚制得，属于合成高分子。"],
  ["C2024-广东-7","用哪一种碳的性质判断年代？","rock,106,119;nu,267,116 C 14 6;t,180,202 把样品中的碳十四与碳单质的结构分开","观察同一批碳十四的存留比例","decay,70,113 8;decay,274,121 4;w,123,122 225 122;t,174,95 一个半衰期;t,180,181 绿球代表尚未衰变的碳十四核;t,180,208 只比较大量原子核的总体比例","碳十四具有放射性。生物死亡、停止与环境交换碳后，样品中碳十四所占的比例逐渐降低，据此可以估算年代。","换成笼状或片状是在比较结构","fullerene,87,115;mesh,268,115 C;t,86,181 C₆₀;t,268,181 石墨烯局部;t,180,213 同种元素形成的不同单质","两种单质的碳原子连接方式不同，互为同素异形体。它们的结构差异没有给出碳十四的衰变信息，因此不能用来解释这种测年方法。"],
  ["C2024-海南-3","能接入聚酯链的醇需要几个羟基？","T,180,101 —CO(CH₂)₄COOCH₂CH₂O—;t,180,146 取一个重复单元;t,180,190 留意末端的氧与下一单元怎样相连","把酯键在酰基与氧之间剪开","c,180,110 C:=O O CH₂ CH₂ O C:=O;h,71,80 71 139;h,289,80 289 139;t,180,171 两端氧各补一个氢;t,180,207 其余碳链在图外继续","在主链中找到 —OCH₂CH₂O— 这一段。它两端的氧都属于醇的骨架。断开两侧酯键后，各补一个氢得到二元醇。","再用两端都能继续连接来复核","c,180,91 !HO CH₂ CH₂ !OH;c,180,154 HOOC (CH₂)₄ COOH;t,180,204 乙二醇与己二酸都有两个反应端","只有一个羟基的乙醇只能接在链端，无法承担两个单元之间的连接。题图应由乙二醇和己二酸这样的双官能团单体缩聚得到。"],
  ["C2025-上海-13","钨的两种价能级与周期表位置","tile,180,116 74 W 5d⁴6s²;t,180,203 分清轨道前的数字与右上角的数字","先看最高主量子数","box,118,109 5d 11110;box,276,109 6s 2 red;t,180,185 6s 已有电子，最高主量子数为 6;t,180,208 钨位于第六周期","5d 和 6s 分别属于第五、第六层。基态原子占据的最高电子层为第六层，所以钨处于第六周期。","再用 d 和 s 的价电子总数确定族","drow,180,108 W 6;t,180,70 第六周期的第 3 到第 12 族;t,180,160 4 ＋ 2 ＝ 6;t,180,203 第 6 族，旧式记作 ⅥB","钨的价电子中，5d 有四个，6s 有两个。根据 d 区的族序规律，确定它位于第 6 族。"],
  ["C2026-上海-33","镉在周期表中的位置","tile,180,118 48 Cd 4d¹⁰5s²;t,180,206 读出元素格内的价电子排布","数出两个能级中的电子","box,117,109 4d 22222;box,277,109 5s 2;t,180,179 4d 填满，5s 中有两个电子;t,180,208 最高电子层为第五层","4d 的五个轨道均有一对电子，5s 轨道也已填满。最高主量子数为五，镉位于第五周期。","与同族的锌作上下对照","drow,180,93 Zn 12;drow,180,147 Cd 12;t,180,62 第四周期与第五周期的第 3 到第 12 族;t,180,199 锌和镉均在第 12 族，旧式记作 ⅡB","镉的价电子排布与锌有相同的形式，均为 d 能级全满且外层 s 能级有两个电子。二者在同一族。"],
  ["C2022-河北-6","从断代核素倒推 X 的位置","nu,46,121 X A Z;T,85,126 ＋;nu,126,121 n 1 0;w,154,121 202 121;nu,238,121 Y B M;T,274,126 ＋;nu,313,121 H 1 1;t,180,183 产物 Y 用于测定文物年代","先填 Y，再看左下角","nu,46,112 N 14 7;T,85,117 ＋;nu,126,112 n 1 0;w,154,112 202 112;nu,238,112 C 14 6;T,274,117 ＋;nu,313,112 H 1 1;w,217,150 45 150 *;t,180,193 反推 X 的核电荷数　6 ＋ 1 − 0 ＝ 7","断代核素是碳十四。由核电荷数守恒，原子 X 的质子数为 6 加 1 减 0，即 7，所以 X 是氮。再由质量数守恒得 A 等于 14。","从同周期位置比较最高价含氧酸","pt,184,105 2 2 *C !N;w,152,137 203 137 !;t,180,174 氮的非金属性更强;t,180,203 硝酸的酸性强于碳酸","同周期从碳到氮，非金属性增强，对应最高价含氧酸的酸性也增强。应把 X 对应的硝酸放在酸性较强的一侧。"],
  ["C2022-北京-3","锶同位素比与产地溯源","soil,89,122;soil,272,122 plant;h,161,119 201 119;t,89,191 土壤中的锶;t,272,191 生物中的锶;t,180,214 比较两者的 ⁸⁷Sr 与 ⁸⁶Sr 之比","比值中的两种锶都含 38 个质子","nu,72,90 Sr 87 38;nu,72,154 Sr 86 38;counts,126,90 38 49 2.2;counts,126,154 38 48 2.2;t,180,206 绿条表示质子数，黄条表示中子数","两种锶核的中子数分别是 87 减 38 和 86 减 38。它们属于同一种元素，在周期表中占据同一位置。","再从氪往后排两个电子","tile,80,117 36 Kr 氪;w,149,117 211 117;box,270,102 5s 2;t,271,173 锶的最外层;t,180,207 最高电子层为第五层，有两个价电子","氪的原子序数是 36。再添两个电子都进入 5s 轨道，锶位于第五周期第ⅡA 族。不要把质量数当成周期表中的序号。"],
  ["C2023-广东-3","光纤、护肤品和主食中的成分","fiber,180,95;bowl,87,172 rice;drop,261,172;t,87,221 含淀粉的主食;t,261,221 甘油","先查两种材料的化学组成","t,180,54 石英光纤主要成分为 SiO₂;c,180,132 CH₂:OH CH::OH CH₂:OH;t,180,218 甘油有三个羟基，易溶于水","普通石英光纤以二氧化硅为主要成分。护肤品中的甘油含三个羟基，能与水形成氢键，易溶于水。","再把主食中的淀粉逐步拆开","bowl,74,111 rice;unit,232,76 5 jade;w,232,100 232 134;unit,232,158 5 jade split;t,180,210 充分水解后得到葡萄糖","米饭等主食中的淀粉属于多糖。在一定条件下充分水解，连接的葡萄糖残基最终转化为葡萄糖分子。图中略去了消耗的水。"],
  ["C2024-广东-1","玉龙、丝绸和瓷瓶怎样分类？","dragon,68,113;weave,193,116 gold;vase,298,114;t,68,193 玉龙;t,193,193 丝绸;t,298,193 瓷瓶;t,180,216 只示意文物的主要材料","先分析织物中一根蚕丝的成分","weave,87,111 gold;w,155,111 196 111;pep,266,111;t,180,185 蚕丝的主要成分是蛋白质;t,180,212 右图示意折叠的肽链","丝绸由蚕丝等织成，题中丝绸的主体材料是蚕丝蛋白。把丝绸和棉布区分开，后者以纤维素为主。","把肽链展开，看重复出现的连接","pep,180,74 flat;peptide,180,155 plain;t,180,211 蛋白质中的许多氨基酸残基以肽键连接","蛋白质由大量氨基酸残基连接而成，属于有机高分子。玉和瓷以无机非金属材料为主，鎏金铜龙则以金属材料为主。"],
  ["C2024-广东-4","凭香味能判断花生油属于哪类物质吗？","peanut,79,111;w,140,111 211 111;drop,272,111 oil;t,79,174 花生;t,272,174 花生油;t,180,208 分类时要看组成元素和结构","在油脂分子中截取一个酯基","c,180,115 R C:=!O !O R′;t,180,175 一处酯基中就能看见两个氧原子;t,180,208 花生油的主要成分是高级脂肪酸甘油酯","花生油含有的甘油酯中有碳、氢、氧三种元素。只要找到酯基中的氧，就能判断它不属于只含碳和氢的烃。","芳香烃的名称要从结构理解","a,93,114 0CH₃;t,265,94 只含碳和氢;t,265,135 含有苯环;t,93,183 甲苯;t,180,212 有香味不能作为芳香烃的判据","以甲苯为例，判断芳香烃要看是否为含苯环的烃。闻到花生油的香味，不能据此认定油脂为芳香烃。"],
  ["C2023-海南-5","古书记载的鱼眼状小泡","pot,88,118;w,167,118 193 118;pot,272,118 gas;t,180,89 数日后;t,180,197 形似沸腾，气泡里是什么？","先区分气泡和沸腾的条件","jar,77,62 water gas;water,261,112;t,77,191 出现气泡;t,261,191 水分子;t,180,216 没有给出液体已达到沸点的条件","沸腾时液体内部会产生大量蒸气泡，但观察到气泡不能反过来证明液体已经沸腾。题中还给出了浸泡数日这一线索。","联系酒精发酵产生的气体","pot,93,121 gas;w,151,95 201 95;c,268,95 O =C =O;t,268,146 二氧化碳;t,180,208 生成气体也会出现类似沸腾的现象","酒精发酵过程中会释放二氧化碳。结合酿酒背景，鱼眼状小泡可以用生成的气体解释，不能仅凭外观认定它是水蒸气泡。"],
  ["C2023-上海-13","三色橡皮泥和四根键棒","z,118,85 1 slate 13;z,180,85 1 azure 13;z,242,85 1 clay 13;matches,180,147 4;t,180,200 三种颜色代表三种元素，每根棒代表一价","先按元素种类筛选候选分子","z,87,92 1 slate 12;z,128,92 1 azure 12;z,169,92 1 clay 12;t,260,97 甲醇等;z,87,151 1 slate 12;z,128,151 1 azure 12;z,169,151 1 jade 12;z,210,151 1 iris 12;t,282,156 CH₂ClF;t,180,205 四种元素的分子至少需要四种颜色","甲醇、甲醛、甲酸均由碳氢氧三种元素组成。含碳、氢、氯、氟的分子则要四种颜色，先从候选中排除。","再按单键一根、双键两根数棒","c,99,131 H C:=O H;matches,260,115 4;t,263,164 1 ＋ 2 ＋ 1;t,180,207 甲醛的两根碳氢单键和一根碳氧双键","画出候选分子的连接。甲醛需要四根棒，甲醇的五根单键要五根，甲酸的一根双键和三根单键也要五根。"],
  ["C2024-上海-8","三种卤化铝的沸点差异","alu,180,163;t,180,212 纵向表示题表中的沸点数值","先解释首项为何特别高","ion,68,124 Al³⁺ ochre 24;z,141,124 3 azure 8;T,259,103 AlCl₃;T,259,145 AlBr₃;t,104,170 一份铝配三份氟;t,263,181 分子型;t,180,211 氟化铝中的离子间作用较强","氟化铝按离子晶体理解，汽化需要克服较强的离子间作用。其余两种按分子型物质比较，溴化铝的分子间作用通常较强。","另从自由能直线读出焓变和熵变","gibbs,183,122 yes;t,180,198 ΔG ＝ ΔH − TΔS;t,180,219 截距为正，斜率为负","在题设直线范围内，纵截距对应 ΔH，斜率对应 −ΔS。由正截距和负斜率可得焓变、熵变均为正，升高温度有利于 ΔG 变负。"],
  ["C2024-黑吉辽-14","充电后的晶胞 2 中哪些点是硫？","lithium2,33,184;kit,208,89 jade S;kit,208,126 slate Li;t,256,166 棱长为 a;t,180,218 只在同种原子之间寻找最短距离","取体心硫和一个侧棱中点的硫","lithium2,32,187 only;w,185,120 207 120;flatFace,275,121 jade jade;t,180,218 右图是通过体心、平行于底面的截面","晶胞 2 的硫在体心和各棱中点。沿体心所在的水平面切开，四个侧棱中点恰好成为截面正方形的四个顶点。","截面中心到顶点为半条面对角线","flatFace,96,118 jade jade right;t,266,84 两条直角边;t,266,119 均为 a/2;t,266,162 斜边为 √2a/2;t,180,214 这段距离短于半条体对角线","两个硫在水平面内的两个垂直方向各相差半条棱。按勾股定理求得最近距离为根号二乘 a 再除以二，不能使用三维的体对角线。"],
  ["C2022-广东-2","从铀的核素符号读出同与异","tile,83,121 92 U 铀;nu,240,85 U 235 92;nu,240,158 U 238 92;t,180,207 核对两种原子在周期表中的位置","相同的下标决定元素种类","counts,35,88 92 143 1.2;counts,35,148 92 146 1.2;t,180,189 绿条代表质子数，黄条代表中子数;t,180,215 两种原子核的质子数均为 92","左下角的 92 表示质子数。两种原子都属于铀元素。质量数减去 92，得到的中子数分别是 143 和 146。","把相同部分抵消后只差三个中子","T,114,115 238 − 235 ＝ 3;w,201,111 238 111;z,288,111 3 ochre 10;t,180,174 两种铀原子的中子数相差 3;t,180,207 同一种元素的这两种核素互为同位素","质量数相差 3，质子数相等，差异只能来自中子数。核素之间的同位素关系与单质之间的同素异形体关系要分开。"],
  ["C2023-广东-2","从两种氢原子与氙的分类入手","nu,65,106 H 2 1;nu,154,106 H 3 1;tile,273,116 54 Xe 氙;t,180,200 分别核对核素关系和族序数","只比较两种氢的原子核","nuc,88,104 1 1 2 13;nuc,266,104 1 2 3 13;t,88,151 氘核;t,266,151 氚核;kit,74,188 jade 一个质子;kit,212,188 ochre 数目不同的中子","氘核、氚核内都只有一个质子，但分别含一个和两个中子。这种同元素、不同质量数的关系就是同位素。","再检查氙的最外电子层","box,87,112 5s 2;box,247,112 5p 222;t,180,185 氙的最外层有八个电子;t,180,211 氙属于稀有气体元素","氙的 5s 和 5p 轨道已填满，属于 0 族。检查其他材料时，赤铁矿的主要成分为氧化铁，金刚石是共价晶体。"],
  ["C2023-福建-4","含锰颜料中的桥联阴离子","c,180,123 Q Z:=Q:Q Q Z:=Q:Q Q;t,180,208 整个阴离子带四个单位负电荷","先从正四面体阳离子认出氮","vse,91,122 N⁺ tet H H H H;t,264,91 XY₄⁺ 对应 NH₄⁺;t,264,130 Q 为 O，Z 为 P;t,264,169 桥氧只计一个;t,180,212 两个含氧四面体组成 P₂O₇⁴⁻","结合原子序数，正四面体阳离子对应铵根。再看两个由氧围绕的中心，中间桥氧被两个中心共用，因此一共有两个磷和七个氧。","用半充满结构比较氮与氧","box,89,98 N·2p 111;box,271,98 O·2p 211;t,180,169 失去一个电子后氧的 2p 达到半充满;t,180,193 锰的 4s 电子更易失去;t,180,217 第一电离能 N ＞ O ＞ Mn","氮的 2p 半充满，移走一个电子比氧更难。锰是金属，其最外层的 4s 电子更容易失去。结合元素身份，就能比较三者。"],
  ["C2025-上海-28","怎样检验矿石中是否含有锗？","T,72,113 锗矿;w,112,108 239 108;t,175,91 氧化焙烧;T,279,113 GeO₂;t,180,178 只示题中流程起点;t,180,207 如何在转化前判断元素种类？","原子为什么能发出特征光？","light,180,117;t,180,201 不同元素的原子有各自的能级结构","原子受激后，电子从较高能级返回较低能级时会发出光子。能级差决定发出的光具有哪些波长。","把多条发射谱线的位置对齐","spect,180,95;spect,180,163;t,180,68 参考谱;t,180,137 样品谱的对应部分;t,180,210 仅示比对方法，非锗的实测谱线","把样品的原子发射谱线与锗的标准谱线比较。多条特征线位置同时吻合时，可以据此判断样品中含有锗。"],
  ["C2024-北京-1","钙的元素格与钙四十一","tile,87,113 20 Ca 钙;nu,265,113 Ca 41 ？;t,180,185 题给半衰期约十万年;t,180,211 哪两个数可以直接用来计算中子数？","原子序数确定质子数","nu,84,115 Ca 41 20;nuc,241,114 20 21 8 6;kit,98,201 jade 质子;kit,212,201 ochre 中子","钙的原子序数是 20，核内有 20 个质子。从质量数 41 中减去 20，得到 21 个中子。元素表中的相对原子质量不参与计算。","半衰期描述的是原子核","decay,67,118 8;w,122,124 227 124;decay,282,124 4;t,174,93 约十万年;t,180,178 大量钙四十一核约有一半未衰变;t,180,206 不代表核外电子减少一半","半衰期描述大量原子核衰变的规律。原子失电子的难易与核外电子及其受到的束缚有关，不能用半衰期的长短判断。"],
  ["C2026-上海-31","黄铜矿晶胞中缺了铜的位置","prism,45,194 chal;kit,226,92 clay Cu;kit,226,127 azure Fe;t,251,167 先隐去硫;t,180,215 画出的铜够组成 CuFeS₂ 吗？","把已经画出的铜先均摊","prism,39,193 body;kit,216,75 iris 补入的 Cu;t,252,110 顶点折合 1 个;t,252,144 四个面折合 2 个;t,252,181 还差 1 个;t,180,216 8 个 S 要对应 4 个 Cu","晶胞内八个硫原子要求有四个铜。原图八个顶点和四个面上的铜只折合三个，按晶体中重复出现的排布在体心补一个。","从硫的邻居反推铜的邻居","vse,91,123 S tet Cu Fe Cu Fe;w,173,127 209 127;vse,272,123 Cu tet S S S S;t,91,211 每个硫邻接 2 个铜;t,268,211 每个铜邻接 4 个硫","同一对铜和硫从哪端计数都只算一次。硫原子数是铜的两倍，每个硫近邻有两个铜，所以每个铜的最近邻硫数为二乘二。"],
  ["C2025-河北-11","六方晶胞中顶面棱中点 Q 到体心","smco,92,162;kit,216,97 jade 体心原子;t,263,137 a ＝ 500 pm;t,263,174 c ＝ 400 pm;t,180,217 顶面为菱形，图中不按比例","先从体心垂直投到顶面中心","smco,99,159 show;t,266,83 竖直分量 c/2;t,266,123 水平分量 a/2;t,266,167 红线为所求距离;t,180,211 顶面中心到一条棱的中点平行于邻边","把体心投影到顶面中心，高度差为 c 的一半。顶面中心到 Q 的线段与另一条棱平行，长度是 a 的一半。两段互相垂直。","把两个分量代入直角三角形","rectTriangle,38,156 250 200 107 86;t,258,88 长度单位 pm;t,258,131 √(250²＋200²);t,258,170 ＝ 50√41;t,180,216 用整条棱代入会使结果放大一倍","水平分量为 250 皮米，竖直分量为 200 皮米。由勾股定理得 50 倍根号四十一皮米，检查时要留意式中是否漏掉二分之一。"],
  ["C2025-湖南-7","铋酸钡晶胞里取一个顶点的铋","cell,31,185 102 slate clay . jade;kit,212,78 slate Bi;kit,212,119 clay O;kit,212,160 jade Ba 或 K;t,180,216 先找与铋离子等距的氧离子","一个晶胞内只看得到三个方向","sixAround,88,128 slate clay half;t,261,85 顶点附近有三条棱;t,261,126 每条棱中点有氧;t,261,168 距离都是 a/2;t,180,216 还有哪些相邻晶胞没有计入？","在原晶胞中，顶点处有三条互相垂直的棱，最近的氧位于这三条棱的中点。但顶点也是相邻晶胞共用的位置，数近邻还要向外补。","向每一条棱的反向补上一个氧","sixAround,103,119 slate clay;kit,204,87 slate 铋离子;kit,204,127 clay 氧离子;t,249,170 3 × 2 ＝ 6;t,180,218 虚线方向补入相邻晶胞的氧离子","以铋为中心，沿三个坐标轴的正、负方向各有一个最近的氧。配位数数的是实际近邻，不能因为它们位于棱中点就按四分之一分摊。"],
  ["C2026-广西-11","边长 547 pm 的镍磷晶胞","cell,34,187 102 slate . slate;kit,209,95 slate 镍原子;t,260,137 顶点与面心;t,260,178 先略去磷原子;t,180,217 比较最近的两个镍原子之间的距离","单独取有镍原子的一个晶面","flatFace,95,118 slate slate;kit,206,79 slate 镍;t,267,119 正方形边长;t,267,159 547 pm;t,180,212 红线为顶点到面心的连线","镍原子位于顶点和面心。顶点到最近面心的距离是半条面对角线，相邻两面面心之间也具有相同的距离。","分别取半条棱后再合成","rectTriangle,41,161 a/2 a/2 96 96;qty,260,104 547√2 2 72;t,318,111 pm;t,259,164 a ＝ 547 pm;t,180,219 两个镍在第三个坐标方向上没有位移","两条直角边都是 a 的一半，因此红色斜边为根号二乘 a 再除以二。把 547 皮米代入时，保留原题的长度单位。"],
  ["C2026-湖北-6","六氟磷酸钾里的大离子怎样数？","silver2,30,188 pfa;kit,206,93 iris PF₆⁻;kit,206,132 jade K⁺;t,258,171 棱长 a pm;t,180,218 正八面体形的阴离子以一个点表示","从一个顶点沿三条棱看","span,29,186 nbr iris jade 106;kit,205,87 iris 顶点阴离子;kit,205,128 jade 棱心钾离子;t,257,166 间隔 a/2;t,180,218 图中仅保留其中一个方向","把六氟磷酸根作为一个粒子，选择顶点上的一个阴离子。沿任意一条棱走半个晶胞边长就遇到钾离子，先找到三个方向。","补上反向的三个钾离子","sixAround,101,122 iris jade;kit,210,82 iris PF₆⁻;kit,210,121 jade K⁺;t,263,165 最近邻共六个;t,180,220 十二个等距近邻指的是同种离子","沿三个坐标轴的正负方向各有一个最近的钾离子，一共六个。若数到十二个，应检查是否误选了阴离子所在的面心位置。"],
  ["C2026-甘肃-13","用锌替换催化剂中的顶点钴","silver2,27,184 coa;kit,206,87 slate 原有钴原子;kit,206,130 clay 氮原子;t,261,178 图示替换之前;t,180,217 在替换后的结构中找钴钴最近距离","锌只占顶点，钴还剩在面心","silver2,29,187 cob;kit,212,84 ochre Zn;kit,212,125 slate Co;kit,212,166 clay N;t,180,218 六个面心各算一半，每胞有三个钴原子","原有的顶点钴全部换成锌，六个面心仍被钴占据。因此要在两个相邻面心之间寻找最近的钴，不能从顶点量起。","连接相邻两面的中心","coLine,29,185;t,259,80 两个分量各为 a/2;t,259,124 第三个分量为零;t,259,168 距离为 √2a/2;t,180,218 红线两端都在面心，省去顶点锌","两面共用的棱平行于其中一个坐标轴，两点在该方向没有位移。在另外两个方向各走半条棱，距离等于面对角线的一半。"],
  ["C2022-上海-6","判断整个分子能否在一个平面内","T,81,106 CH₂Cl₂;T,257,106 CH₃CHO;T,82,154 C₂H₂Cl₄;T,258,154 CHCl＝CHCl;t,180,202 比较饱和碳和双键碳的空间构型","一个四配位饱和碳就足以否定","vse,99,124 C tet H Cl H Cl;vse,260,124 C tet H H CHO H;t,99,209 二氯甲烷;t,260,209 乙醛中的甲基","饱和碳与直接相连的四个原子形成四面体结构。二氯甲烷、四氯乙烷以及乙醛中都能找到这种碳，因而都不满足全部原子共面。","乙烯两端换成氯不改变共面骨架","olefin,180,121 Cl H H Cl;t,180,188 1,2-二氯乙烯的一种构型;t,180,214 双键两端六个原子共面","两个双键碳和直接连接它们的四个原子共面。1,2-二氯乙烯的全部原子正好就是这六个，无论顺式还是反式都符合。"],
  ["C2025-北京-15","储氨配合物的立方晶胞","inside,30,182 101 jade clay;kit,201,88 clay [Mg(NH₃)₆]²⁺;kit,201,128 jade Cl⁻;t,264,171 边长 a nm;t,180,215 将整个配离子看作一个点","把共用与独占的位置分开","cell,23,173 94 clay . clay;inside,207,173 91 jade;t,85,205 8 × ⅛ ＋ 6 × ½;t,271,205 内部有八个氯离子","配离子处于顶点及面心，均摊后每胞有四个。八个氯离子均在晶胞内部，正好组成四份六氨合镁的氯化物。","先换算边长，再计算体积","cell,38,173 89;t,102,201 a × 10⁻⁷ cm;t,251,85 一胞质量 4M / Nₐ;t,251,118 一胞体积 a³ × 10⁻²¹;qty,251,163 4M a³·Nₐ 88;t,180,223 分式乘 10²¹ 后，密度单位为 g/cm³","摩尔质量为 M 时，一胞质量为 4M 除以阿伏加德罗常数，单位是克。边长从纳米换成厘米后要再立方，体积换算因子是 10⁻²¹。"],
  ["C2026-河北-10","镧原子周围的立方单元","silver2,27,186 lab;kit,196,90 slate La;kit,196,130 ochre BeH₈ 单元;t,256,173 黄色球代表整体;t,180,216 要数的是离镧最近的氢原子","先数与一个镧相邻的立方单元","sixAround,98,118 slate ochre;kit,198,90 slate 中心的镧;kit,198,132 ochre 各单元中心;t,259,171 共六个方向;t,180,216 虚线方向由相邻晶胞补足","取一个顶点镧，沿三个坐标轴的正、负方向各有一个最近的单元中心。先数出六个单元，再打开其中一个看镧靠近的是哪一面。","朝向镧的一面有四个氢","hCage,62,171 front;kit,222,74 slate La;kit,222,106 ochre Be;kit,222,138 jade 较近的 H;kit,222,170 azure 较远的 H;t,180,220 六个单元各有四个近邻氢，共 24 个","一个 BeH₈ 单元中的铍在体心，八个氢在顶点。朝向镧的一面有四个氢，所以每个镧周围最近的氢共有六乘四个。"],
  ["C2025-四川-12","碳酸钙与氧化钙的晶胞尺寸","caCo,53,198;cell,226,163 75 jade clay jade clay;t,274,54 0.96a;t,172,127 高 3.4a;t,80,219 碳酸钙外框;t,274,193 氧化钙;t,265,216 长度单位为 pm","只数两种晶胞里的钙离子","caCo,46,198 ca;cell,222,162 79 jade . jade;z,166,151 4 jade 5;t,166,127 内部另有;t,86,222 共六个钙离子;t,271,207 共四个钙离子","碳酸钙的钙离子在顶点贡献一个，四条侧棱贡献一个，内部另有四个。氧化钙中的钙离子位于顶点和面心，均摊后共四个。","质量和体积要同时比较","t,86,70 碳酸钙;t,269,70 氧化钙;qty,86,117 6×100 3.4a³ 89;qty,269,117 4×56 (0.96a)³ 95;densityH,36,169;t,180,216 约去相同因子后，氧化钙的密度较大","把每胞的式量总和除以对应体积。乘上相同的 a³ 后比较，碳酸钙约为 176，氧化钙约为 253，因此氧化钙密度较大。"],
  ["C2025-广西-12","镁与碳族元素组成的立方晶胞","inside,32,186 104 jade slate;kit,210,85 jade Mg;kit,210,125 slate Z;t,257,169 Z 为 Si 或 Ge;t,180,216 对比两种元素分别形成的化合物","先确定两种晶胞共有的计量关系","cell,20,167 92 slate . slate;inside,200,167 91 jade;t,84,199 Z 有四个;t,263,199 Mg 有八个;t,180,222 每胞对应四份 Mg₂Z","顶点与面心的 Z 均摊后是四个，晶胞内部还有八个镁。两种晶胞都含四份 Mg₂Z，比较密度时可以约去相同的因子。","用锗化物与硅化物作比","densityRatio,176,84;t,180,218 121 ÷ 76　与　(639 ÷ 634)³","质量比为 121 除以 76，体积比要把边长比 639 除以 634 后再立方。质量增加比例更大，因此锗化物的密度更大。"],
  ["C2024-河北-12","铋氟晶胞的截面之外还有哪些氟？","silver2,30,188 bifa;kit,208,89 slate Bi;kit,208,128 clay F;t,261,174 棱长 a pm;t,180,218 将注意力放在体心的铋及晶胞内部的氟","只留下八个小立方体中心的氟","inside,31,184 104 clay;t,258,88 每条棱二等分;t,258,131 2 × 2 × 2 ＝ 8;t,258,172 中心各有一个氟;t,180,215 外表面的粒子暂不画出","把原晶胞沿三个方向各分成两半，得到八个小立方体。每个小立方体中心有一个氟，只看题中的一个截面会漏掉另一侧。","以体心铋为中心连到八个氟","tetEight,30,186 join;kit,206,87 slate 体心铋;kit,206,126 clay 内部氟;t,264,168 间隔为 √3a/4;t,180,216 外框是八个氟围成的小立方体","体心铋到这八个氟在三个方向上的间隔大小都为 a 的四分之一，距离相同。最近的氟有八个，不能把图中截到的数目当作配位数。"],
  ["C2024-湖北-11","只取第三种金铜晶胞比较最短距离","cell,32,185 102 slate . ochre;kit,203,86 ochre Au 在面心;kit,203,127 slate Cu 在顶点;t,262,169 边长记为 a;t,180,216 分别找最近的金铜和金金连线","最近的金铜连线在同一个面内","flatFace,95,117 slate ochre right;t,262,91 铜在顶点;t,262,126 金在面心;t,262,165 间隔 √2a/2;t,180,215 取正方形对角线的一半","同一晶面内，顶点铜到面心金的距离等于面对角线的一半。两条互相垂直的位移分量都等于 a 的一半。","两个相邻面心的金也相距这么远","span,31,186 other ochre ochre 103;t,264,86 金与金的间隔;t,264,130 √2a/2;t,264,173 与金铜间隔相等;t,180,218 绿色虚线是两个互相垂直的分量","相邻面心的两个金原子在一个方向坐标相同，另两个方向各差 a 的一半。两种最短距离相等，不能使用严格小于号。"],
  ["C2024-江西-12","以棱中点 P 为坐标原点","nb,39,198;kit,224,84 clay O;kit,224,126 slate Nb;t,273,169 P 为原点;t,180,219 上底面中心的 M 在哪里？","从 P 沿三条轴的正向移动","nb,39,198 step;ax3,229,160;t,180,219 红、绿、蓝三段分别平行于 x、y、z 轴","P 在竖直棱的中点。沿 x、y 方向各走半条棱到体心，再沿 z 轴向上走半条棱，刚好到达顶面中心 M。","分数坐标只写位移与棱长的比","ax3,61,147;qty,203,106 a/2 a 52;T,277,111 ＝ ½;t,180,173 三个方向都是半条棱;t,180,212 M 的分数坐标为 (½，½，½)","三个分量都等于 a 的一半，各自除以晶胞边长 a，都得到二分之一。若把顶面高度直接写成一，就把原点误当成了底面上的点。"],
  ["C2024-甘肃-12","层状氯化镁中一处局部投影","mgLan,105,117;kit,209,89 slate Mg²⁺;kit,209,134 jade Cl⁻;t,261,174 取图乙局部;t,180,218 观察中心镁离子上下两侧的氯离子","先看位于镁上方的一组","mgStack,101,144;mgLan,263,123 one;t,99,207 斜视一侧;t,266,207 投影为三点","选同一个镁离子作中心。上方三个氯离子离它等远，投到平面上是相隔的三个点。只数这一面会漏掉另一面。","补上另一侧的三个位置","mgStack,106,117 both;kit,208,83 jade 上侧三个;kit,208,124 azure 下侧三个;kit,208,165 slate 中心镁离子;t,180,219 最近的氯离子共有 3 ＋ 3 ＝ 6 个","另一侧也有三个等距的氯离子，上下两组三角形交错排列。合计有六个最近邻氯离子，所以镁离子的配位数为六。"],
  ["C2025-江西-4","肽抑制剂在哪个原子上成键？","cB,180,111;t,102,189 X 中的含硼片段;t,256,189 Y 中的羟基","先数硼的价层电子","cB,180,107 3;t,180,186 !硼形成三根键，周围只有六个电子;t,180,211 *箭头表示供电子对的方向","X 中的硼缺电子，可以接受电子对。Y 的羟基氧有孤电子对，比较两者与产物的连接关系。","再数产物中硼的成键数","cB,180,105 4;t,180,181 *氧与硼之间多出一根键;t,180,208 羟基的氢转给了氨基，未脱去水","产物中硼形成四根键，带一个单位负电荷。氮接受质子成为带正电的铵基，原先的孤电子对已用于成键。"],
  ["C2025-湖南-10","天冬氨酸能和哪些酸碱反应？","c,180,127 HOOC CH₂ CH:+NH₂ COOH;t,180,193 同一碳链上有几类官能团？","从两个羧基各取下一个质子","c,180,119 !⁻OOC CH₂ CH:+NH₂ !COO⁻;w,76,145 76 169 !;w,281,145 281 169 !;t,76,193 !中和一份碱;t,281,193 !中和一份碱","过量强碱能使两个羧基均失去质子。按图示结构计，1 mol 天冬氨酸可消耗 2 mol NaOH。","回到原分子，再加入强酸","c,180,127 HOOC CH₂ CH:*+NH₃⁺ COOH;t,94,78 *接受 H⁺;w,135,73 191 73;t,180,192 氨基有碱性，羧基有酸性","另取一份天冬氨酸，氨基上的氮可以接受质子。能与强酸和强碱反应，说明天冬氨酸具有两性。"],
  ["C2026-湖北-13","氨基酸的电荷随酸碱性怎样变？","c,180,119 H₂N CH:R COOH;t,180,179 以侧链 R 不电离的氨基酸为例;t,180,207 比较两端基团的得失质子能力","从净电荷为零的形态出发","c,180,113 *⁺H₃N CH:R !COO⁻;t,103,151 *＋1;t,260,151 !−1;t,180,190 等电点附近以两性离子为主","铵基带一个正电荷，羧酸根带一个负电荷。净电荷为零也可以有带电基团，不能只看氨基。","分别向酸性和碱性方向推一步","c,180,69 ⁺H₃N CH(R) !COOH;c,180,169 *H₂N CH(R) COO⁻;w,29,65 29 165;t,67,120 pH 升高;t,238,99 !强酸性下净电荷 ＋1;t,238,199 *强碱性下净电荷 −1","强酸性下羧酸根接受质子，强碱性下铵基失去质子。净电荷改变会影响离子与水的作用，解释溶解性要同时考虑两个基团。"],
  ["C2026-湖南-8","从丙烯腈到氨基酸，跟住三个碳","c,180,95 H₂C =CH C ~N;w,180,118 180 146;t,180,170 加成后再水解;t,180,203 按解析补出的丙烯腈片段","先写出加成后的氨基丙腈","c,180,106 *H₂N CH₂ CH₂ !C ~N;t,91,66 *氨基接在这端;t,261,155 !保留腈基碳;w,247,141 243 119 !;t,180,204 水解只改变右端官能团","加成后两个原烯碳都成为亚甲基。水解时腈基碳成为羧基碳，碳链没有少一个碳。","从羧基旁边的碳开始标位置","c,180,116 *H₂N CH₂ CH₂ !COOH;T,141,78 *β;T,207,78 α;w,280,146 150 146;t,180,184 氨基位于 β 碳上;t,180,209 羧基碳本身不标作 α","与羧基直接相连的碳是 α 碳，再隔一个位置才是 β 碳。这里的氨基接在第二个位置，因此产物是 β 氨基酸。"],
  ["C2022-湖北-9","钾钙氟晶胞里面心氟离子离谁更近？","silver2,29,187 kcf;kit,207,83 iris K⁺ 在顶点;kit,207,125 slate Ca²⁺ 在体心;kit,207,167 jade F⁻ 在面心;t,180,218 先选定一个面心，棱长记为 a","从面心氟离子向内连到体心","span,31,185 center slate jade 103;kit,210,89 jade 面心 F⁻;kit,210,129 slate 体心 Ca²⁺;t,263,168 间隔 a/2;t,180,216 红线垂直于面心所在的平面","体心钙到任一面心氟的连线都与相应晶面垂直，距离为半条棱长。六个面的中心也正好给出钙的六个最近邻氟。","再从同一面心连到顶点","flatFace,98,119 iris jade;kit,211,87 jade 面心 F⁻;kit,211,128 iris 顶点 K⁺;t,266,171 间隔 √2a/2;t,180,217 半条面对角线长于半条棱","面心的氟与顶点的钾相距半条面对角线，这比氟到体心钙的距离大。因此找离氟最近的阳离子时应选钙。"],
  ["C2022-海南-12","E7974 中哪些片段要消耗碱？","c,180,107 R C:=O NH CH:R′ C:=O N:+CH₃ R″;t,180,162 分子中段，省略两端碳骨架;t,180,196 右端还连有一个羧基","分别标出两个酰胺基的水解位置","c,180,111 R !C:=O !NH CH:R′ !C:=O !N:+CH₃ R″;h,95,92 95 134 !;h,250,92 250 134 !;t,180,167 每处水解生成一个羧酸盐;t,180,198 氮上有无氢，不影响这一计数","碱性条件下，两处酰胺基均可水解。每断开一处羰基碳与氮之间的键，就有一个羧酸根生成，各消耗一份碱。","加上分子原有的羧基","c,180,95 R C:=O !OH;z,113,155 2 azure 11;T,169,161 ＋;z,221,155 1 jade 11;t,113,192 水解;t,221,192 中和;w,247,155 286 155;T,310,161 *3","一个羧基中和还要一份碱。因此 1 mol E7974 完全水解并中和，共需 3 mol NaOH。碳碳双键不计入耗碱量。"],
  ["C2025-上海-3","碳酸丙烯酯中谁更能吸引成键电子？","sketch,180,122 cyclicCarbonate;t,180,217 将环上未标氢的碳也考虑进去","把碳、氢、氧放到周期表中","pt,190,121 1 2 H *C !O;t,180,180 碳和氧同周期，氧在右侧;t,180,208 氧的电负性大于碳","键线式中的转折点和未标元素的末端表示碳。补上氢后共有三种元素，先看位于同一周期的碳和氧。","分别看碳氧键和碳氢键的偏向","c,91,104 C O;c,268,104 C H;w,69,134 117 134;w,291,134 245 134;t,180,177 箭头指向更吸引电子的一端;t,180,209 电负性 O ＞ C ＞ H","碳氧键中的共用电子对偏向氧，碳氢键中略偏向碳。将两处比较串起来，氧是三种元素中电负性最大的元素。"],
  ["C2022-北京-11","多肽水解能直接得到环状 G 吗？","cLac,180,145;t,180,211 单体 G 的两个环共用一条边","只断开小环上的酰胺键","cLac,180,147 cut;t,82,79 *氮端;t,266,106 !羰基端;t,180,211 下方八元碳环的骨架保留","在 G 中找羰基碳和氮之间的键。沿这条键切开四元环，八元环上两个相邻的碳仍各自带着一个基团。","补上氢和羟基，再与 G 比较","cLac,180,138 open;t,180,201 水解产物按氨基酸形式表示","肽链完全水解后，氮端补氢，羰基端补羟基。所得氨基酸保留八元环，原来的四元内酰胺环并未重新形成。"],
  ["C2022-天津-7","苯丙氨酸甲酯中哪些碳为平面构型？","a,80,119 0CH₂CH(NH₂)COOCH₃;t,180,200 分开检查苯环和酯基","苯环的六个碳都参与大 π 键","a,130,118 0CH₂R 0#* 1#* 2#* 3#* 4#* 5#*;t,180,192 *每个环碳周围都有三个 σ 键","六个苯环碳均为 sp² 杂化。苯环与氨基之间的两个饱和碳各形成四个单键，不能一起算进去。","展开酯基，再找一个羰基碳","c,180,119 Ph CH₂ CH:+NH₂ !C:=!O O CH₃;t,180,167 Ph 代表苯基;t,180,199 *苯环六个 ＋ 羰基一个 ＝ 七个","酯基中羰基碳的三个 σ 键呈平面三角形分布，也为 sp² 杂化。甲氧基的碳只形成单键，为 sp³ 杂化。"],
  ["C2024-浙江（6月）-12","丙烯环氧化物与二氧化碳共聚","r3//90/35,92,108 0@O 2CH₃;c,263,119 O =C =O;t,91,180 环氧化物 Y;t,265,180 二氧化碳;t,180,212 反应后有没有原子以小分子形式离开？","打开三元环，标出来自二氧化碳的部分","poly,180,124 62 O CH:+CH₃ CH₂ !O !C:=!O;t,180,214 按组成核对，红色片段合计一个 C 和两个 O","链节中有一个三碳骨架和一个碳酸酯结构。按原子总数清点，环氧化物贡献三个碳、六个氢和一个氧，二氧化碳再贡献一个碳和两个氧。","对照反应两侧的组成","z,180,77 3 slate 9;t,180,105 Y 的组成 C₃H₆O;w,180,116 180 143;t,239,135 ＋ CO₂;z,180,162 4 slate 9;t,180,192 链节 C₄H₆O₃;t,180,216 没有脱去小分子，属于开环共聚","链节包含两种原料的全部原子，没有脱水等步骤。此处即使生成物含碳酸酯结构，也不能仅凭官能团把反应判作缩聚。"],
  ["C2024-安徽-5","乙酰氨基葡萄糖的哪些部位能缩合？","cNAG,174,117;t,180,210 只表示原子连接，省略立体构型","找出不同分子间可以脱水的羟基","cNAG,174,117 on;t,180,210 *以糖环两侧标出的羟基为例","环上有多个羟基。一个分子与另一分子脱水相连后，两端还可以继续连接其他分子。","用两个相邻单元示意成键","r6//0/31,110,110 5@O 1NHAc/90/18 3HO;r6//0/31,250,110 5@O 1NHAc/90/18 0OH;q,141,110 170 110 *;T,180,116 *O;q,190,110 219 110 *;t,180,189 *保留桥氧，省略部分侧基;t,180,212 NHAc 代表 NHCOCH₃","糖单元反复脱水相连，可以形成高分子。再看乙酰氨基，其中的羰基含有一个 π 键，判断分子中的键型时别漏掉它。"],
  ["C2024-黑吉辽-17","酯化装置里的两种颜色分别看哪里？","cPrep,96,155 gel;t,234,76 %冷凝柱内装变色硅胶;t,226,132 烧瓶中加甲基紫;t,231,162 乙酸与乙醇反应;t,180,217 装置局部，省略加热与搅拌装置","先追踪酯化产生的水","cPrep,96,155 wet;w,71,142 71 81;t,233,76 !硅胶吸水，变为粉红色;t,227,131 &反应液由蓝变紫;t,230,160 指示酸性变化;t,180,217 移去产物水，平衡向生成酯的方向移动","硅胶吸水，甲基紫指示酸性变化，两处颜色的含义不同。在温度不变时，移去水能提高乙酸的平衡转化率，平衡常数不变。","按等物质的量配对，找理论产量","t,58,78 乙酸;cMol,94,62 2 !;t,275,78 !100 mmol;t,58,118 乙醇;cMol,94,102 3 *;t,302,118 *150 mmol;h,205,46 205 135 !;t,180,158 每格 50 mmol，理论上得酯 100 mmol;t,180,188 实际纯酯质量为 6.60 g × 98.0%;t,180,213 产率 ＝ 实际质量 ÷ 理论质量 × 100%","一份乙酸和一份乙醇生成一份酯，乙酸决定理论产量。用 0.100 mol 乘乙酸乙酯的摩尔质量得理论质量，再与按纯度折算的实际质量比较。"],
  ["C2023-浙江（6月）-6","头发定型时，硫原子经历了什么？","cHair,180,115;t,180,192 两条曲线表示蛋白质链的局部;t,180,213 找出把两段链连在一起的键","二硫键断开，两端各形成巯基","cHair,180,109 split;t,180,181 !每个硫从 −1 价降到 −2 价;t,180,209 断开一处二硫键，共得到两个电子","还原时一个二硫键变成两个巯基，两个硫各得一个电子。题图若有两处二硫键发生这种变化，得电子数还要加倍。","重新交联时，谁接受电子？","cHair,83,115 joined;c,262,80 H !O !O H;w,262,103 262 133;T,262,155 *2H₂O;t,180,194 硫被氧化，过氧化氢被还原","巯基重新形成二硫键时硫失去电子。过氧化氢作氧化剂，氧由 −1 价变到 −2 价，生成水。生成氧气时氧的化合价反而升高。"],
  ["C2026-贵州-13","钠氦晶体的三种投影相同","gate,94,122 slate jade;kit,193,82 jade Na⁺ 的投影;kit,193,122 slate He 的投影;t,254,164 a 跨两个钠间隔;t,180,208 沿同一方向重合的粒子只显示一点","重建立方晶胞中的两套位置","inside,32,185 104 jade slate;kit,204,85 slate 顶点和面心;kit,204,126 jade 八个内部位置;t,254,172 He 均摊为四个;t,180,216 取氦为顶点，电子对略去","取氦所在位置为晶胞顶点，氦在顶点和面心共贡献四个。钠离子占据内部八个小立方体的中心，投影恰好与题图相符。","密度分子要包括四份 Na₂He","unit,180,75 4 ochre split;t,180,114 一球代表一份 Na₂He;qty,180,159 4×(2×23＋4) Nₐ 150;t,290,165 g;t,180,210 边长 a pm，体积为 (a × 10⁻¹⁰)³ cm³","每胞含八个钠和四个氦，质量为 200 除以阿伏加德罗常数，单位为克。若只取 50 作为式量总和，算到的质量只有所需的四分之一。"],
  ["C2026-陕晋青宁-10","氧化钨晶胞的菱形底面","wcell,91,137;kit,199,85 clay 2 号氧;t,253,121 (½，½，½);t,253,161 高为 c nm;t,180,214 只标出体心处的氧和晶胞边界","先把上下两面的钨分别均摊","wcell,92,137 W;t,265,78 八个棱中点;t,265,106 8 × ¼ ＝ 2;t,265,145 两个面心;t,265,173 2 × ½ ＝ 1;t,180,212 一胞含三个钨，氧原子另计","钨原子在上下底面的棱中点和面心，共计三个。氧原子中十六个位于面上，一个位于体心，均摊为九个，故一胞含三份 WO₃。","底面积里要保留夹角的正弦","base120,82,163 height;t,258,89 底面积 a²sin120°;t,258,129 体积再乘 c;t,258,170 3 × 232 ＝ 696;t,180,215 密度计算前把 nm³ 换成 cm³","菱形的高为 a 乘 sin120°，晶胞体积为 a²c 乘 sin120°，单位为立方纳米。用三份 WO₃ 的质量除以体积，记得一立方纳米是 10⁻²¹ 立方厘米。"],
  ["C2024-天津-4","碳化硅与表面的石墨烯","fLayer,180,83 flat;z,180,139 8 slate 9;z,180,164 8 ochre 9;t,180,199 上层示意石墨烯，下方为碳化硅基底;t,180,219 基底颜色只示分层，不代表占位","先在碳化硅内部取一对近邻","cubePair,180,118 Si C;t,90,201 碳周围有硅;t,267,201 硅周围有碳;t,180,222 每个原子有四个最近邻","碳化硅不能按独立的 SiC 小分子处理。一个碳周围有四个硅，一个硅周围也有四个碳，原子之间通过共价键相连。","向外延伸成三维共价网络","linkNet,108,125 Si C;t,267,89 破坏牢固网络;t,267,126 需要较多能量;t,267,162 硬度大、熔点高;t,180,216 表面石墨烯的性质要另作判断","由一个局部四面体向外延伸，可看到贯穿晶体的空间网络。这种结构能解释碳化硅的高硬度和高熔点，表面石墨烯中的碳则具有层状连接。"],
  ["C2025-广西-1","从防腐膜的聚苯乙烯追溯单体","poly,180,127 62 CH₂ CH:+Ph;t,180,214 Ph 代表苯基，注意它连在主链哪一处","先只保留两个相邻主链碳","c,180,119 CH₂ CH:+Ph;q,85,119 130 119;q,228,119 274 119;h,113,96 113 144;h,243,96 243 144;t,180,180 撤去两端与别的链节连接的键;t,180,208 苯基仍连在原来的碳上","每个重复单元含两个主链碳，苯环属于侧基。用虚线标出跨单元的连接位置，复原单体时只调整两个主链碳之间的键级。","两端各空出一个位置，恢复双键","a,116,123 0CH＝CH₂;t,180,186 苯乙烯的结构简式;t,180,212 C₆H₅CH＝CH₂","原来连接相邻单元的两根键撤去后，两个主链碳之间补出一根双键。生成的单体是苯乙烯，苯环上的连接没有发生改变。"],
  ["C2025-浙江（1月）-3","聚丙烯是否天然就能吸水？","c,180,117 H₂C =CH CH₃;t,180,177 从丙烯单体出发;t,180,206 聚合后链上会多出什么官能团？","打开双键，保留甲基侧链","poly,180,121 60 CH₂ CH:+CH₃;t,180,210 链节内只含碳、氢两种元素","丙烯加聚时，双键中的一根 π 键参与链增长，甲基保留在侧链上。生成的聚丙烯仍然只含碳和氢，聚合并没有产生羟基等亲水基团。","比较水分子与不同侧基的作用","water,92,96 0;water,210,96 0;h,139,96 201 96;c,180,159 R CH₂ CH₃;t,180,205 水分子间有氢键，烃链难以提供此类作用","水分子之间可以形成氢键。聚丙烯主要是非极性的烃链，与水的相互作用较弱，不能仅从它是高分子就推断可作吸水剂。"],
  ["C2025-湖北-5","相同链节能组成多长的分子？","poly,180,115 30 CH₂ CH₂;t,180,169 以聚乙烯为例;t,180,202 括号右下角的 n 表示什么？","固定链节种类，改变重复次数","dotsPoly,180,76 4 jade;dotsPoly,180,122 6 jade;dotsPoly,180,168 8 jade;t,180,208 一个球代表一个链节，只示长度差异","使用同一种单体，并不能保证每条链都恰好接入相同数目的单体。即使链节组成相同，不同链的聚合度也可以不同。","同种高分子样品中可有多种链长","dotsPoly,107,84 4 jade;dotsPoly,242,128 5 jade;dotsPoly,130,172 6 jade;t,180,212 聚合度有分布，相对分子质量也有分布","实际高分子样品通常包含不同聚合度的链。判断纯净物要求微观组成具有确定性，不能因链节相同就认定样品一定是纯净物。"],
  ["C2022-上海-9","原子晶体的判据是什么？","T,93,92 干冰;T,264,92 金刚石;T,93,142 食盐;T,264,142 氮气;w,91,163 152 187;w,263,163 209 187;t,180,213 先辨认组成微粒和成键方式","把分子与离子排列区分开","gas,91,115 2;c,91,169 N ~N;salt,262,125 ＋ −;t,91,206 有独立分子;t,265,206 由离子组成","干冰中有二氧化碳分子，氮气中有氮分子。食盐中则是阴阳离子排列成晶体。这三种都没有延伸到整个晶体的原子共价网络。","在金刚石中沿碳碳键继续追踪","linkNet,104,128 C C;t,263,92 从一个碳出发;t,263,126 向空间不断延伸;t,263,162 不存在独立分子;t,180,216 原子晶体也叫共价晶体","金刚石中的每个碳与四个邻碳形成共价键，整个晶体由这些键连接成空间网状结构，符合原子晶体的判据。"],
  ["C2025-上海-11","钨的金属光泽来自哪里？","tile,87,121 74 W 5d⁴6s²;T,249,99 金属钨;t,249,144 可用作灯丝;t,180,206 光泽与熔点、导电性要分别解释","先看金属内的可移动电子","slip,170,124;t,180,209 红点表示可以在金属内部移动的电子","金属内部有可在多个金属离子之间移动的电子。可见光照到表面时，光的电场能驱动这些电子发生集体响应。","可见光在表面有较强反射","flash,180,118 reflect;t,70,81 !入射光;t,291,81 *反射光;t,180,218 人眼看到的反射光形成金属光泽","电子对光场的响应使相当一部分可见光在金属表面反射出来，人眼就观察到金属光泽。不要把这种反射和通电后灯丝发光混为一谈。"],
  ["C2026-海南-5","两种二糖水解后都有果糖吗？","joins,180,87 2 on;joins,180,163 2 on;t,69,92 蔗糖;t,69,168 麦芽糖;t,180,207 两者各有两个单糖单元","用不同形状区分单糖单元","cSugar,191,87 gf;cSugar,191,151 gg;t,75,92 蔗糖;t,75,156 麦芽糖;t,180,210 葡代表葡萄糖，果代表果糖","二糖的名称只告诉我们所含单糖单元的数目。先区分两种单元，蔗糖含两种，麦芽糖只含一种。","加水断开单元间的连接","cSugar,118,82 gf cut;cSugar,118,161 gg cut;t,256,87 !有一份果糖;t,256,166 *两份都是葡萄糖;t,180,210 每个二糖分子水解消耗一分子水","同样消耗一分子水，蔗糖生成一分子葡萄糖和一分子果糖，麦芽糖生成两分子葡萄糖。后者不产生果糖。"],
  ["C2024-山东-16","从投影回到 MnOₓ 的四方晶胞","cMn,96,154;kit,232,95 iris Mn;kit,232,132 jade O;t,180,212 先分清投影重合的点是否在同一层","顶点和体心的锰怎样均摊？","cMn,87,150 mn;t,256,88 顶点贡献;t,256,114 8 × ⅛ ＝ 1;t,256,152 体心独占 1 个;t,180,211 &每个晶胞合计有 2 个 Mn","顶点处每个锰原子由八个晶胞共有，体心处的锰原子只属于这个晶胞。八个顶点与一个体心合计为两个锰原子。","氧原子要分成面上和内部两组","cMn,80,143 oxy;kit,220,85 jade 面上 4 × ½;kit,220,131 ochre 内部 2 × 1;t,180,195 合计 4 个 O，得 MnO₂;t,180,217 !失去部分氧后，锰的平均价态降低","上下底面上的四个氧原子只计一半，内部两个氧原子全计。失去部分氧后，每个锰分摊的负电荷绝对值减小，平均正价随之降低。"],
  ["C2025-黑吉辽蒙-5","瞬干胶聚合时哪些键发生变化？","c,180,127 H₂C =C:+COOCH₃:+CN;t,180,214 对照碳碳双键、酯基和氰基","只改变两个烯碳之间的连接","poly,180,121 62 CH₂ C:+COOCH₃:+CN;t,180,212 双键转成链内单键，两种侧基都保留","原单体的双键打开，两个碳分别与相邻单元连接。酯基和氰基都在侧链上，不随双键的打开而消失，属于加聚反应。","看界面为什么能够固定","board,180,113 glued;t,180,187 绿色表示接触面间的聚合物层;t,180,211 常温下聚合产物固化，起黏合作用","胶黏剂中的小分子迅速形成高分子，界面处的材料随之固化。根据这种黏合作用判断产物在常温下的状态。"],
  ["C2023-河北-11","从锆氧化物晶胞中分开两类原子","oxideZ,26,192;kit,221,89 slate Zr;kit,221,133 clay O;t,261,173 边长 a pm;t,180,218 分清内部原子和外表面上的原子","氧原子可按四类位置计数","oxideZ,25,190 o;t,262,77 顶点贡献 1;t,262,111 棱心贡献 3;t,262,145 面心贡献 3;t,262,179 体心贡献 1;t,180,218 每胞共八个氧原子","把顶点、棱心、面心、体心的氧依次按八分之一、四分之一、二分之一和一个计入，共得到八个氧原子。","锆原子全部计入这个晶胞","oxideZ,24,191 zr;t,265,82 四个锆原子;t,265,121 四份 ZrO₂;qty,265,163 4×123 Nₐ 82;t,321,168 g;t,180,219 用这份质量除以 a³ × 10⁻³⁰ cm³","四个锆原子与八个氧组成四份 ZrO₂。仅取 123 是按一份计算，晶胞质量还差四倍，检查密度式时要把这个倍数补回。"],
  ["C2025-广东-5","黑胶唱片中的聚氯乙烯来自什么单体？","disc,180,122;t,180,213 先从材料名称写出一个重复单元","把氯保留在第二个碳上","poly,180,115 58 CH₂ CH:Cl;t,180,196 两端的短线通向相邻链节;t,180,219 主链每两个碳构成一个重复单元","聚氯乙烯主链只有碳碳单键，每个重复单元上有一个氯。反推单体时保留氯的位置，将两端伸出的键还给中间的碳碳连接。","比较氯乙烯和氯乙烷","c,180,90 H₂C =!CH Cl;c,180,151 H₃C CH₂ Cl;t,180,185 上方氯乙烯保留了可加聚的双键;t,180,214 下方氯乙烷是饱和分子","复原后得到 CH₂＝CHCl，它能通过加聚制聚氯乙烯。氯乙烷中两个碳之间只有单键，不能按这一方式直接加聚。"],
  ["C2024-北京-4","两分子甘氨酸如何接成二肽？","c,180,87 H₂N CH₂ COOH;c,180,151 H₂N CH₂ COOH;t,180,201 缩合一次，哪些基团不再游离？","一端提供羟基，另一端提供氢","c,146,104 H₂N CH₂ C:=O !OH;c,211,163 !H NH CH₂ COOH;t,180,205 !红色部分合成一分子水","一个羧基脱去羟基，另一个分子的氨基脱去一个氢。把羰基碳和氮相连，检查二肽的两个端基。","只数没有参与成肽的氨基与羧基","c,180,114 *H₂N CH₂ !C:=!O !NH CH₂ *COOH;w,180,165 180 131 !;t,180,190 !中间形成一个肽键;t,180,214 *两端各剩一个游离基团","二肽中部的氮属于酰胺基，不能再算作游离氨基。余下一个氨基、一个羧基，都在分子的端部。"],
  ["C2022-湖北-5","蛋白质水解必须依赖蛋白酶吗？","joins,180,105 5 on;t,180,161 五个方块表示一段肽链中的残基;t,180,193 放大相邻残基的连接处","水解的是肽键中的碳氮键","rh,180,116 amide;t,180,165 !沿虚线断开，再分配水中的原子;t,180,201 R 和 R′ 表示两侧的其余部分","蛋白酶能催化肽键水解。要判断它是否不可替代，可以考察酰胺基在强酸或强碱条件下的反应。","以强碱溶液中加热水解为例","c,180,86 R !COO⁻;T,180,120 ＋;c,180,153 *H₂N R′;t,180,205 羧酸盐与胺类片段分开","碱性水解后，羰基一端变成羧酸盐，含氮一端多一个氢。即使没有蛋白酶，也能使肽键断裂。"],
  ["C2022-河北-3","线缆橡胶能否由加聚制得？","material,180,119;t,180,187 只取合成橡胶中的长链示意;t,180,212 寻找一个可以加聚的单体作例子","以含两个双键的丁二烯为例","c,180,122 H₂C =CH CH =CH₂;t,91,86 1;t,153,86 2;t,209,86 3;t,271,86 4;t,180,177 先把四个碳顺次编号;t,180,206 两端都能向下一单元延伸","要判断能否通过加聚得到橡胶，只需找到一个确实可行的例子。丁二烯有两个共轭双键，四个碳都保留在聚合物中。","沿 1,4 加聚形成的链检查","poly,180,117 36 CH₂ CH =CH CH₂;t,180,183 中间两个碳仍以双键连接;t,180,212 顺丁橡胶就是通过加聚制得的实例","按 1,4 加成方式，两端的碳分别与相邻单体相连，中间保留一根双键。顺式含量高的聚丁二烯可作橡胶，说明合成橡胶可以通过加聚制得。"],
  ["C2024-贵州-2","乙炔加聚后碳碳键怎样改变？","c,180,113 H C ~C H;t,180,166 每个碳与一个氢相连;t,180,202 连接成链后还要满足碳的四价","给两个碳各留出一个向外的单键","poly,180,121 35 CH =!CH;t,180,185 每个碳还连一个氢;t,180,210 原来三键所在的位置保留双键","每个碳原来与另一个碳形成三键。加入长链后，每端碳都与相邻单元形成一个新单键，原来的碳碳三键应变为双键。","展开相邻的三个链节检查交替顺序","c,180,119 CH =!CH CH =!CH CH =!CH;t,180,168 双键在单元内，单键连接相邻单元;t,180,198 左右两端的外接单键省略","把链节接起来可看到单键、双键交替。每个主链碳都与一个氢相连，再加一根碳碳单键和一根碳碳双键，键级总和为四。"],
  ["C2022-天津-1","人工合成的淀粉属于哪类糖？","c,180,80 O =C =O;w,180,102 180 150;t,240,128 人工合成;T,180,178 淀粉;t,180,210 糖的分类要看水解结果","沿淀粉链找重复的糖单元","cSugar,180,107 ggggg a 20;t,180,158 *每个六边形表示一个葡萄糖残基;t,180,194 这里只画出长链的一小段","糖的种类与天然或人工合成无关。淀粉由很多葡萄糖单元相连，水解时单元之间的连接逐步断开。","水解到底，数一数生成的单糖","cSugar,180,84 ggggg cut 20;T,180,145 *一条链 → 许多葡萄糖分子;t,180,183 (C₆H₁₀O₅)ₙ ＋ nH₂O;t,180,208 → nC₆H₁₂O₆","淀粉完全水解可得到大量葡萄糖，属于多糖。示意式按重复单元书写，忽略长链端基的影响。"],
  ["C2022-浙江（6月）-14","蓝紫色能唯一指认蛋白质吗？","jar,87,66 water;w,125,114 229 114;t,180,87 加茚三酮;t,180,145 加热;jar,270,66 #9172c7;t,87,195 未知溶液;t,270,195 &显蓝紫色","用一种简单的游离氨基酸反查","c,180,108 *H₂N CH₂ COOH;t,180,161 甘氨酸分子中有游离氨基;t,180,195 分子中并没有肽键","如果找得到不含蛋白质却能出现同一现象的样品，原来的推断就不唯一。甘氨酸是这样的反例。","同一种显色现象有不同来源","jar,105,64 #9172c7;jar,255,64 #9172c7;t,105,184 甘氨酸溶液;t,255,184 蛋白质溶液;t,180,213 &都可能与茚三酮作用而显色","多种游离氨基酸都能与茚三酮显蓝紫色，含游离氨基的蛋白质也可显色。单凭这一现象无法锁定蛋白质。"],
  ["C2023-上海-10","巧克力中的硬脂酸甘油酯","choc,72,111;fat,259,111 sat;t,180,199 三条相同的脂肪酸链连接在甘油骨架上","把一条链拆成烃基和酯基","c,180,122 C₁₇H₃₅ C:=!O !O R;t,180,177 左边是饱和烃基，右边含有酯基;t,180,207 C＝O 不是碳碳双键","硬脂酸的烃基为 C₁₇H₃₅，已饱和。结构中的双键在碳和氧之间，不能按碳碳双键判断加成。酯基仍能发生水解。","从所含元素检查彻底氧化的产物","choc,69,121;w,132,121 190 121;c,269,85 O =C =O;water,252,151;t,180,210 图中只列产物种类，不表示分子个数比","作为食物中的油脂，硬脂酸甘油酯可在人体内逐步氧化。彻底氧化时碳转化为二氧化碳，氢转化为水，并释放能量。"],
  ["C2022-山东-4","从聚四氟乙烯链节逆推单体","poly,180,117 37 CF₂ CF₂;t,180,193 先定位主链上的两个碳;t,180,216 每个碳都带两个氟","撤去连接邻节的两根单键","c,180,122 C:F:F C:F:F;q,91,122 143 122;q,217,122 269 122;h,114,91 114 151;h,246,91 246 151;t,180,212 虚线截断两端，四根碳氟键保留","每个碳与两个氟相连，还与另一个链节内的碳相连。撤去两端外接单键后，每个碳还缺一个成键位置。","把两个空位合成一根额外的键","olefin,180,114 F F F F;t,180,186 四氟乙烯 CF₂＝CF₂;t,180,213 打开双键可通过加聚生成题给链节","两个碳之间原有一根单键，再补一根 π 键就成为双键。得到的单体是四氟乙烯。正向核对时不需要脱去小分子。"],
  ["C2022-海南-4","人体能像消化淀粉那样消化纤维素吗？","cCarb,177,87 α;cCarb,177,156 β;t,180,57 淀粉的直链片段;t,180,202 纤维素片段，均以六边形代糖单元","比较相同单元间的连接方式","cCarb,125,90 α cut;cCarb,125,158 β;t,279,95 *α-1,4 键;t,279,163 %β-1,4 键;t,180,208 !虚线标示淀粉酶可作用的键型","构成两种长链的都是葡萄糖单元，连接方式却不同。人体的淀粉酶能水解淀粉中的 α-1,4 糖苷键。","消化需要匹配的酶","cSugar,112,89 ggg cut 19;t,255,94 *淀粉最终消化产物;cCarb,119,156 β;t,275,159 %纤维素链仍在;t,180,206 人体不分泌能水解它的纤维素酶","人体缺少消化纤维素所需的酶，不能把它像淀粉一样消化成葡萄糖来直接供能。纤维素在膳食中仍有重要作用。"],
  ["C2022-江苏-1","造纸与合成胰岛素，用的单元相同吗？","board,180,100;t,180,170 从纸的主要成分纤维素入手;t,180,202 比较构成长链的基本单元","纤维素的链由糖单元组成","cGlucose,180,114;t,180,176 简化连接图，省略部分羟基;t,180,207 相邻葡萄糖残基通过氧相连","纸的主要有机成分纤维素是多糖，完全水解得到葡萄糖。判断是否合成了蛋白质，关键在于有没有把氨基酸接成肽链。","牛胰岛素含有两条肽链","cStrand,180,107;t,180,176 圆点示意氨基酸残基，数目简化;t,180,205 !二硫键把两条肽链连在一起","牛胰岛素是蛋白质。合成时需要把氨基酸按一定的次序连成肽链，并形成相应的二硫键。"],
  ["C2024-河北-3","聚四氟乙烯的反应类型与耐热性","olefin,180,110 F F F F;t,180,175 四氟乙烯;t,180,205 两个判断要分别寻找依据","先看双键打开后原子是否全部保留","poly,180,123 62 C:F:F C:F:F;t,180,217 两个碳和四个氟全部进入链节","单体的碳碳双键打开后，两端分别连接其他单元，碳和氟都保留，没有脱去小分子，因此制备反应可以判断为加聚。","再看链段上的碳氟键","c,180,111 CF₂ C:!F:!F CF₂;t,180,187 碳氟键较强，图示两端继续延伸;t,180,211 材料具有较好的耐热性","聚四氟乙烯中碳氟键较强，材料在通常使用条件下耐热性较好。即使单体和聚合类型判断正确，也要单独核对关于受热分解的说法。"],
  ["C2023-河北-3","丙烯与含酰胺侧基的烯烃","c,180,95 H₂C =CH CH₃;c,180,155 H₂C =CH CONH₂;t,180,209 先找两种单体中共同的成键位置","只需打开碳碳双键即可成链","poly,180,121 62 CH₂ CH:+CH₃;t,180,211 丙烯加聚时不脱去小分子","丙烯分子的两个双键碳成为主链碳，甲基留在侧链上。链节保留单体的全部原子，属于加聚，不能写成缩聚。","聚丙烯酰胺的侧基另有反应性","c,180,90 R CH::!CONH₂ R′;t,180,181 主链为碳碳单键，侧基含酰胺键;t,180,210 判断水解时要找到真正反应的位置","聚丙烯酰胺也是由烯烃加聚制得，但它的侧基含有酰胺键，可在一定条件下发生水解。链的形成方式与侧基的水解能力要分开判断。"],
  ["C2024-湖北-1","草木灰水浸树皮，什么应当留下？","cPaper,180,112 raw;t,180,182 *线条表示纤维素纤维;t,180,210 !小点表示夹杂的其他成分","碱性浸出液帮助分离纤维","cPaper,180,102;t,180,173 K₂CO₃ 溶液呈碱性;t,180,204 *除去部分杂质，让纤维易于分散","草木灰中含有碳酸钾，碳酸根水解使浸出液显碱性，有助于除去树皮中的部分非纤维素成分。","从纸张的纤维网反推目的","cPaper,180,111 sheet;t,180,183 纤维分散后交织成网;t,180,211 *应尽量保留能成纸的纤维素","抄纸时需要让分散的纤维交织成片。如果纤维素也被大量溶解，就会损失造纸所需的主体材料。"],
  ["C2025-四川-5","制乙酸乙酯，收集端接得合适吗？","cReceiver,114,196 dip;t,237,85 来自反应管的蒸气;t,243,148 饱和 Na₂CO₃ 溶液;t,226,182 检查导管下端","为什么液体可能被压回去？","cReceiver,114,196 back;t,235,81 乙酸、乙醇被吸收;t,226,118 管内压强减小;t,241,165 !液体可能沿导管倒流","逸出的蒸气中还含有乙酸和乙醇。若导管末端浸没，气体被溶液吸收或装置冷却时，外界大气压可能把液体压回反应管。","调整导管末端，切断液柱","cReceiver,114,196 high;w,209,117 126 117;t,268,120 *末端高于液面;t,215,150 *虚线标出液面;t,241,185 气体仍可进入接收管","普通直导管接收乙酸乙酯时，使出口位于液面上方，防止倒吸。这个要求取决于装置结构，不能照搬到所有洗气装置。"],
  ["C2025-陕晋青宁-4","沿抗坏血酸葡萄糖苷的侧链找羟基","cAA,170,117;t,180,205 R′ 表示糖基，R 代替左侧碳链","把左侧的 R 展开","c,180,113 *HO CH₂ CH:*+OH X;t,180,165 X 表示五元环和其余部分;t,180,199 *这两处是游离的醇羟基","左侧的羟基直接连在饱和碳上。判断能否与乙酸酯化，找到一个这样的醇羟基就足够了。","只取末端羟基，画出可能的酯","c,180,115 H₃C C:=O *O CH₂ R;t,180,163 R 在此代表其余结构;t,180,199 *原醇羟基的氧成为酯基的单键氧","醇羟基提供氢，乙酸提供羟基，脱去一分子水形成酯。环内另有碳碳双键和酯基，判断褪色和耗碱时要分别检查。"],
  ["C2025-上海-27","从保留一根双键的链节逆推二烯烃","poly,180,126 61 CH:+Ph CH =CH CH₂;t,180,218 Ph 表示苯基，沿主链数四个碳","将双键分别还原到两端","c,180,120 Ph CH =CH CH =CH₂;t,180,176 两端各恢复一根双键;t,180,209 中间两个碳之间恢复单键","按共轭二烯 1,4 加聚的逆过程处理。原链节中间的双键变成单键，两端各补成双键，单体为 PhCH＝CHCH＝CH₂。","用甲醛提供的一个碳补足链长","c,180,92 Ph CH =CH CH₂ !CH₂OH;w,180,115 180 143;t,238,134 脱水;c,180,169 Ph CH =CH CH =!CH₂;t,180,212 红色碳来自甲醛，随后进行 1,4 加聚","甲醛与题给有机镁试剂加成后水解，原链多一个碳并形成伯醇。从末端脱水得到共轭二烯，再加聚即可对上目标链节。"],
  ["C2023-上海-1","四中子态的质量数怎样算？","nuc,180,111 0 4 2 19;t,180,183 题给状态只由中子组成;t,180,208 位置仅为方便计数","把质子和中子分两栏数","t,91,85 *质子;t,267,85 !中子;T,91,138 0;rowNeut,268,132 4;t,180,212 质量数只统计质子和中子","质量数是质子数与中子数之和。题给状态中没有质子，质子数这一项应填 0，中子仍按个数计入。","每个中子为质量数贡献一份","z,104,108 4 ochre 13;T,178,114 ＋;T,208,114 0;w,227,108 263 108;T,293,114 !4;t,180,176 4 个中子加 0 个质子;t,180,203 电荷为零并不意味着质量数为零","质量数是核子个数，与粒子带多少电荷没有直接关系。四个中子虽然都不带电，但仍要计作四个核子。"],
  ["C2024-上海-2","氟十八与氟十九差在哪个粒子？","nu,91,113 F 18 9;nu,267,113 F 19 9;t,180,172 原子符号相同，质量数相差一;t,180,203 逐项核对质子、电子和中子","先固定中性原子的九个电子","atom,90,115 F 27;atom,270,115 F 27;t,90,199 氟十八;t,270,199 氟十九","两种原子都属于氟元素，质子数均为 9。中性原子的电子数等于质子数，两者核外电子数也都为 9。","质量数的差落在中子这一项","z,157,92 9 ochre 8;z,167,153 10 ochre 8;t,301,97 18 − 9;t,301,158 19 − 9;t,180,207 每个黄球代表一个中子","两种核素的中子数分别为 9 和 10。与氟十八相比，氟十九多了一个中子，质子数和核外电子数不变。"],
  ["C2022-福建-2","洛塞维的苯环外还有哪些不饱和键？","a,268,115 3R—O—CH₂—CH＝CH;t,180,183 R 表示左端含糖环的部分;t,180,209 从苯环向左沿碳链读图","侧链里单独有一根碳碳双键","c,180,111 RO CH₂ !CH =!CH Ph;t,180,161 Ph 代表苯基;t,180,201 !每摩尔侧链双键加成一摩尔氢气","先把连接苯环和醚氧的碳链展开。这根碳碳双键位于苯环之外，要单独计入可加成的氢气量。","把侧链与苯环分开计数","a,73,94;w,126,94 210 94;z,269,94 3 azure 10;c,73,162 HC =CH;q,14,162 35 162;q,111,162 126 162;w,137,162 210 162;z,269,162 1 azure 10;t,180,208 每个球代表一份 H₂，共需四份","每摩尔苯环完全加氢要 3 mol 氢气，侧链另需 1 mol。两部分合起来，1 mol 洛塞维最多可与 4 mol 氢气加成。"],
  ["C2025-云南-13","铈取代镧，为什么出现锂空位？","cComp,171,92 La³⁺ Li⁺;w,142,124 142 159;T,142,188 Ce⁴⁺;t,224,181 锂位怎样变？;t,180,214 只跟踪发生变化的两个位置","保持原有总电荷","cComp,110,88 La³⁺ Li⁺;cComp,110,165 Ce⁴⁺ .;t,259,93 ＋3 ＋ 1 ＝ ＋4;t,259,170 *＋4 ＋ 0 ＝ ＋4;t,180,212 斜线圆圈表示一个空位","钪和氧的数目及价态不变。一个 Ce⁴⁺ 替代一个 La³⁺ 多出一份正电荷，少一个 Li⁺ 正好抵消。","把一次替位放大到 y 份","cLess,47,88 *;cLess,47,144 !;t,103,67 *La³⁺ 减少 y;t,103,124 !Li⁺ 减少 y;t,262,95 0.85 − y;t,262,151 0.45 − y;t,180,200 浅色段表示减少量 y，示意不按比例","Ce⁴⁺ 增加 y 份时，镧和锂的数目都要从原值减去 y。代入正电荷总量验算，−3y − y ＋ 4y 正好等于零。"],
  ["C2025-江西-14","失氧后的两个铈离子在哪里？","cCe,39,183;kit,222,90 slate 其余铈位点;kit,222,127 rose 三价铈位置;t,180,216 只画铈的子晶格，氧位省略","先用电荷变化核对数目","cComp,109,84 Ce⁴⁺ Ce⁴⁺;cComp,109,175 Ce³⁺ Ce³⁺;w,109,115 109 144;t,241,92 失去一个 O²⁻;t,241,137 两个铈各降一价;t,241,182 正电荷减少两份","失去一个氧离子，负电荷减少两份。两个四价铈各得到一个电子变成三价铈，正负电荷仍相抵。","画面对角线找两个面心","cCe,36,179 face;t,261,83 面内两坐标为 ½;t,255,119 余下一项看所在面;t,256,151 可能为 0 或 1;t,180,213 !坐标残缺，需结合原卷空位坐标定轴","每个面心到四角等距。先用氧空位的已知分数坐标确定原点及正向，再判断哪个分量取零或一。缺少这组坐标时，不能仅凭纸面方向定值。"],
  ["C2022-山东-15","硒化铜电极完全放电后有多少钠？","cNa,34,181;kit,218,91 iris Se²⁻;kit,218,135 azure Na⁺;t,180,215 Na₂Se 晶胞，省略析出的铜","先数面心与顶点的硒","cell,37,180 100 iris . iris;t,258,90 顶点 8 × ⅛;t,258,128 面心 6 × ½;t,258,165 &合计 4 个 Se²⁻;t,180,214 每个硒离子对应两个钠离子","晶胞里有四份 Se²⁻，按 Na₂Se 的组成应有八个 Na⁺。这与晶胞内部八个小立方体的中心都被占据相符。","完全脱钠时逐个核对电子数","inside,36,175 93 azure;w,183,91 220 91;z,278,91 4 azure 8;w,183,140 220 140;z,278,140 4 azure 8;t,180,197 每移出一个 Na⁺，外电路转移一个电子;t,180,218 以一个晶胞计，共转移八个电子","充电回到无钠的起始组成，八个钠离子全部移出，对应外电路转移八个电子。注意计量对象是一整个晶胞，而非一份 Na₂Se。"],
  ["C2023-辽宁-14","镁和空位共用一个图例，怎么数？","cMg,34,181;kit,215,69 ochre Mg 或空位;kit,215,101 azure Li;kit,215,133 jade O;kit,215,165 iris Cl 或 Br;t,180,215 取图 2，先只看黄色位置","数的是可用位置，暂不分配粒子","cMg,36,181 edge;t,254,83 上下各四个棱心;t,254,121 8 × ¼ ＝ 2;t,254,161 每胞分到两份位置;t,180,215 同一种图例不代表每个位置都有镁","这些位置都在棱上，每个位置由四个晶胞共有。八个棱心折合两个位置，它们原来合计容纳两份 Li⁺。","两份正电荷应怎样分配？","cComp,110,86 Li⁺ Li⁺;w,110,116 110 141;cComp,110,174 Mg²⁺ .;t,253,91 原有两个 Li⁺;t,257,156 !一个 Mg²⁺;t,257,186 另一个位置留空;t,180,215 体心还保留一个 Li⁺","一个 Mg²⁺ 已经提供两份正电荷，另一个位置必须留空。每胞折合一个镁离子，不能把两个候选位置都算作镁。"],
  ["C2024-安徽-14","钛酸镧锂的体心有几种可能？","cell,35,184 102 iris jade . ochre;kit,218,87 iris Ti⁴⁺;kit,218,126 jade O²⁻;kit,218,165 ochre Li、La 或空位;t,180,216 体心的占位数要取平均值","先扣除不迁移的骨架电荷","cell,35,182 101 iris jade;t,258,85 顶点钛 8 × ⅛;t,257,119 棱心氧 12 × ¼;t,254,157 4 − 3 × 2 ＝ −2;t,180,214 体心需要补足两份正电荷，x ＋ 3y ＝ 2","每胞一个 Ti⁴⁺ 和三个 O²⁻，还缺两个单位正电荷。每份锂贡献一份，每份镧贡献三份，因此有 x ＋ 3y ＝ 2。","用九个晶胞的体心核对占位","cTi,75,87;kit,213,84 azure Li⁺ 占 3 个;kit,213,125 jade La³⁺ 占 5 个;t,258,168 余下 1 个空位;t,180,214 按 x ＝ ⅓ 的平均比例排布，位置示意","取 x ＝ ⅓，算得 y ＝ 5/9。九个体心中平均有三个锂、五个镧和一个空位，锂离子数是空位数的三倍。"],
  ["C2026-湖南-2","乙醇制乙烯，要测哪一处的温度？","cPrep,109,152;t,241,81 温度计穿过瓶塞;t,241,131 反应物在烧瓶内;t,180,214 装置局部，省略加热部分","找出需要控温的反应液","cPrep,109,152 look;t,247,105 *虚线标出液面;t,249,157 !液泡完全浸没;w,184,155 127 159 !;t,180,214 不碰瓶底，也不碰瓶壁","乙醇消去制乙烯需要控制反应液的温度。因此液泡放在液面以下，测量正在反应的混合液。","用反应式检查控温目的","c,180,81 H₃C CH₂ !OH;w,180,102 180 147;t,253,126 浓硫酸、加热;c,135,170 H₂C =CH₂;T,259,176 !＋ H₂O;t,180,212 约 170 ℃ 时有利于发生消去反应","控制反应液温度有利于生成乙烯。蒸馏时才通常将液泡放在支管口附近，读取即将进入冷凝管的蒸气温度。"],
  ["C2025-黑吉辽蒙-9","钠空位增多，钨的平均价态怎么变？","cell,36,183 102 slate jade . ochre;kit,216,89 slate W;kit,216,126 jade O;kit,216,163 ochre Na 或空位;t,180,215 NaₓWO₃ 的体心不一定有钠","先数立方晶胞中的钨和氧","cell,36,181 100 slate jade;t,256,90 8 × ⅛ ＝ 1 个 W;t,257,132 12 × ¼ ＝ 3 个 O;t,180,211 O 提供六份负电荷，由 W 和 Na 平衡","折算后每胞有一个钨和三个氧，钠为 x 个。设钨的平均化合价为 v，则 x ＋ v ＝ 6。","把电中性关系画成下降的线段","axes,70,175 304 57;q,103,82 262 153 !;m,103,82 !;m,262,153 !;h,103,82 103 175 ?;h,262,153 262 175 ?;t,103,197 0.44;t,262,197 0.95;t,41,86 5.56;t,41,157 5.05;t,180,76 !v ＝ 6 − x;t,37,58 v;t,319,179 x","钠空位越多，x 越小，钨的平均价态越高。反过来看，增大 x 时钨的平均价态降低。图中只截取题给变化区间。"],
  ["C2026-重庆-10","碘化物晶胞中，汞的位置都占满了吗？","cHg,33,184;kit,215,81 azure Cu⁺;kit,215,121 iris I⁻;kit,215,161 ochre Hg²⁺ 或空位;t,180,215 只关注占位，晶胞棱长不按比例","先用铜和碘配平电荷","cHg,34,183 cu;t,255,85 铜在顶点及上下底面心;t,258,119 8 × ⅛ ＋ 2 × ½ ＝ 2;t,256,154 内部有 4 个 I⁻;t,180,215 还缺两份正电荷，恰好对应一个 Hg²⁺","顶点和上下底面心的铜折合两个 Cu⁺，内部四个 I⁻ 全计。要保持电中性，平均每胞有一个 Hg²⁺。","再数汞能占据的侧面中心","cHg,34,180 hg;t,255,82 四个侧面中心;t,257,114 4 × ½ ＝ 2;cComp,259,159 Hg²⁺ .;t,180,215 一个位置容纳汞，另一个空着","每个侧面中心由两个晶胞共有，所以黄点一共折合两个位置。一个被汞占据，还剩一个空位，两者数目相等。"],
  ["C2024-山东-11","制醋的三个阶段都要隔绝氧气吗？","cSugar,180,89 ggggg a 20;w,180,119 180 165;T,180,193 淀粉经糖化、发酵制成食醋","先看糖化和酒精发酵","cSugar,180,70 ggg cut 21;t,180,115 淀粉水解可生成葡萄糖;w,180,127 180 160;t,260,147 无氧发酵;t,180,189 C₆H₁₂O₆ → 2C₂H₅OH ＋ 2CO₂;t,180,214 产生乙醇，同时放出二氧化碳","糖化使多糖断成小分子，最终得到葡萄糖。酒精发酵可在无氧条件下进行，葡萄糖转化为乙醇和二氧化碳。","到醋酸发酵时要引入氧气","c,136,76 H₃C CH₂ OH;T,264,82 *＋ O₂;w,68,93 68 157;t,123,126 氧化;c,170,163 H₃C !C:=!O OH;T,287,169 ＋ H₂O;t,180,212 乙醇变成乙酸，需要供氧","醋酸发酵中，乙醇被氧化成乙酸，氧气参与反应。两个发酵阶段对氧气的要求不同，不能把无氧条件套到全程。"],
  ["C2024-广西-11","氢化锂中的距离能直接照搬吗？","cLiH,35,182;kit,218,92 slate H⁻;kit,218,129 azure Li⁺;t,249,165 边长为 a;t,180,216 完整的 LiH 立方晶胞","先算规则晶面上的 c","cFace,59,164;t,252,88 从顶点到面心;t,253,125 面对角线的一半;t,253,160 !c ＝ √2 a / 2;t,180,213 面对角线长于边长，故 c 大于 a 的一半","在完整的正方形晶面上，顶点与面心距离是面对角线的一半。这个结论依赖于原有晶格的几何关系。","填入氮后，检查局部环境是否相同","cLiH,20,161 vac;cLiH,207,161 fill;w,169,101 198 101;t,88,190 !两个氢空位;t,270,190 !氮占据缺陷位;t,180,215 仅标出替换前后的格点，未画局部形变","氮占据氢空位后，周围粒子间的作用改变，局部距离可能随之改变。仅凭格点示意图，不能断定取代后的 d 仍等于原来的 b。"],
  ["C2025-江苏-5","两种碱基相对时，氢键从哪里连起？","cGC,180,127;t,98,60 鸟嘌呤;t,262,60 胞嘧啶;t,180,207 仅画两者配对一侧的原子与基团","先找一组 N—H 和羰基氧","cGC,180,126 one;t,98,58 *接受氢键;t,262,58 !提供氢键;t,180,207 虚线表示氢键，实线表示共价键","看最上面一对。胞嘧啶氨基中与氮相连的氢可以形成氢键，鸟嘌呤羰基氧上的孤电子对可参与这根氢键。","检查余下两组能否反向配合","cGC,180,126 all;t,98,58 鸟嘌呤;t,262,58 胞嘧啶;t,180,207 下两组由鸟嘌呤的 N—H 提供氢","中间一组为 N—H 与 N 相对，下面一组为 N—H 与 O 相对。三处供体和受体都能匹配，鸟嘌呤和胞嘧啶通常形成三个氢键。"],
  ["C2026-江西-1","核糖和核酸的分子大小怎么比？","c,180,119 HOCH₂ CH:OH CH:OH CH:OH CHO;t,180,174 核糖的开链形式;t,180,201 找到分子中的全部碳原子","逐个数碳，确定单糖种类","z,180,88 5 jade 11;t,180,125 *一个球代表一个碳原子;t,180,163 C₅H₁₀O₅;t,180,201 含五个碳，是一种戊糖","核糖是单糖，不能再水解成更小的糖。它的分子中只有五个碳，和由许多单元相连的高分子不同。","从一个核苷酸到一段核酸","r5//-90/22,173,92;w,123,92 147 92;t,82,97 磷酸基团;w,222,92 199 92;t,263,97 碱基;t,173,97 糖;joins,180,158 5 on;t,180,201 每个方块代表一个核苷酸残基","核糖是核糖核苷酸的组成部分。许多核糖核苷酸通过磷酸二酯键连成 RNA，后者属于高分子化合物。"],
  ["C2025-上海-16","钨酸钙为什么被称为重石？","rock,87,114;unitWO,259,112 count;t,95,190 钨酸钙;t,249,191 一份 CaWO₄;t,180,217 右图只示意原子数，不表示晶胞位置","先把每个晶胞的质量写出来","unitWO,190,110;t,180,168 钙离子与钨酸根的个数比为 1∶1;t,180,198 每胞若含 Z 份，质量为 ZM / Nₐ","钨酸钙的摩尔质量记为 M。如果每个晶胞含 Z 份 CaWO₄，质量就等于 ZM 除以阿伏加德罗常数。题目回忆资料没有给出完整晶胞参数。","相同体积下比较质量","tall,37,153 66 71;tall,227,153 66 71;t,86,186 体积 V;t,276,186 体积 V;t,180,219 ρ ＝ ZM / (NₐV)","要说明重石的名称，应比较相同体积的矿物谁更重，也就是比较密度。缺少晶胞体积时可说明计算方法，不能仅凭钨的相对原子质量下结论。"],
  ["C2025-黑吉辽蒙-10","两个碱基如何多出一个四元环？","cPair,180,132;t,180,201 紫外照射前的局部，省略环的其余部分","先找齐参与反应的四个碳","cPair,180,131 align;t,180,202 !虚线连接即将成键的两对碳原子","只保留两个碱基发生变化的局部。两根碳碳双键各有一个 π 键参与反应，原来的碳碳 σ 键仍然保留。","把新形成的两根单键补上","cPair,180,120 ring;t,180,186 *上下两条横线是新形成的单键;t,180,210 四元环的四条边都是碳碳单键","四个碳原子首尾相连成环，整个过程没有小分子脱去。通过加成形成环，属于环加成反应。"],
  ["C2023-北京-3","长链烃裂化是否一定要水参与？","chain,47,91 12 24 17;t,180,151 以十二个碳的直链烷烃为例;t,180,194 重油中的长链烃可转化为较小分子","先把碳链分成两段","chain,47,98 12 24 17;h,179,66 179 143 !;t,103,164 六个碳;t,252,164 六个碳;t,180,204 !这里只表示一种可能的断裂位置","判断是否发生水解，要检查水是否作为反应物参与变化。取一个简单的裂化例子，先列出碳原子数守恒的可能组合。","一段成为烷烃，另一段成为烯烃","chain,33,77 6 21 15 *;chain,212,77 6 21 15 !;q,215,83 231 95 !;t,85,122 *C₆H₁₄;t,264,122 !C₆H₁₂;t,180,165 C₁₂H₂₆ → C₆H₁₄ ＋ C₆H₁₂;t,180,205 两边碳、氢原子都守恒，无需加水","产物可以是己烷和己烯，氢原子数正好是 14 ＋ 12 ＝ 26。这个过程是烃的裂化，和水参与断键的水解不同。"],
  ["C2024-湖南-5","辨别核酸，先定位五元糖环","cRib,180,104;t,180,204 R 和 R′ 代替两侧的磷酸骨架","从连接碱基的碳走到 2′ 位","cRib,180,104 dna;t,180,203 !2′ 位连两个氢，糖是脱氧核糖","以连着碱基 B 的碳为 1′ 位，再沿碳链数到 2′ 位。这个碳上有两个氢，加上题图给出的胸腺嘧啶，指向 DNA。","对照 RNA 中的核糖","cRib,180,104 rna;t,180,203 *2′ 位有羟基，和 DNA 相差一个氧","RNA 中核糖的 2′ 位比脱氧核糖多一个氧。通常 RNA 含尿嘧啶而 DNA 含胸腺嘧啶，两者的碱基种类也有区别。"],
  ["C2026-上海-10","从 A 到 B，哪个基团变成了甲酯？","b//-90/29,157,79 4H₃CO 2CH₂COOH;b//-90/29,157,164 4H₃CO 2CH₂COOCH₃;T,40,85 A;T,40,170 B;w,40,99 40 145","保留苯环与侧链的连接位置","c,180,121 Ar CH₂ C:=O !OH;t,180,169 Ar 代表原来的甲氧基苯基;t,180,199 !只比较羧基上的羟基","芳环上的甲氧基在 A 和 B 中都有。真正改变的是侧链末端的羧基，先把这一处展开。","从酯基的醇一侧倒推试剂","c,180,116 Ar CH₂ C:=O *O *CH₃;h,209,94 209 141 !;t,180,163 *右侧的氧连着甲基，对应甲醇;t,180,201 甲醇、浓硫酸，加热","沿羰基碳与单键氧之间的键拆开，右端补氢得到甲醇。羧酸与甲醇在浓硫酸催化并加热时可发生酯化。"],
  ["C2023-上海-14","接收端为什么要多接一个玻璃球？","cReceiver,113,197 ball;t,238,88 反应混合物的蒸气;t,235,139 球形干燥管;t,234,178 接收液 X","观察液体被压入球部时的变化","cReceiver,113,197 rise;t,244,85 管内压强降低;t,235,122 *液体进入球部;t,241,164 相同体积的液体;t,241,186 在宽处上升得慢","若管内气体被吸收，接收液可能上升。球部的容积较大，可以暂时容纳液体，起缓冲作用，降低倒吸风险。","再判断静置后的上下层","jar,105,65 water oil;t,239,93 上层为乙酸乙酯;t,243,134 下层为盐的水溶液;t,180,197 乙酸乙酯难溶于水且密度较小","饱和碳酸钠溶液可中和乙酸、溶解乙醇，还有利于乙酸乙酯分层。静置后油层在上，不能改用能水解酯的强碱溶液。"],
  ["C2022-上海-2","雪蜡中的石蜡由什么组成？","chain,42,77 24 12 9;chain,30,113 26 12 9;chain,60,149 21 12 9;t,180,204 以不同长度的碳链示意石蜡的成分","从代表性的长链烷烃入手","c,180,90 H₃C (CH₂)ₙ CH₃;t,180,136 同一份石蜡中，碳链长短可以不同;t,180,174 主要含碳和氢，整体极性小;t,180,207 常温下为固体，难溶于水","石蜡由多种较长碳链的烃组成，属于混合物。它以非极性的烃为主，难溶于水。","从石油馏分中分离石蜡","cMolOil,72,115;w,126,115 188 115;chain,210,77 10 13 9;chain,201,109 11 13 9;chain,219,141 9 13 9;t,73,194 石油馏分;t,263,194 分离出的石蜡","石油经分馏后，可从较重的馏分中进一步分离得到石蜡。这个来源也说明它通常含有多种烃。"],
  ["C2022-上海-14","用溴水能区分正戊烷和正己烷吗？","chain,51,96 5 22 15;chain,197,96 6 22 15;t,93,147 正戊烷;t,248,147 正己烷;t,180,196 先比较碳链中键的种类","两者都没有碳碳双键","c,180,83 H₃C (CH₂)₃ CH₃;c,180,144 H₃C (CH₂)₄ CH₃;t,180,195 避光时均不与溴水迅速反应","这两种烃都只含碳碳单键和碳氢键。通常的避光鉴别条件下，都不会像烯烃那样因加成使溴水褪色。","溴进入两个有机层，现象相似","cExtract,98,164;cExtract,262,164;t,98,55 正戊烷;t,262,55 正己烷;t,180,188 !上层有机相均显橙色;t,180,211 下层水相颜色均变浅","两种烷烃都难溶于水且密度小于水。溴更易溶于有机相，两支试管都出现上层着色、水层变浅的现象，不能据此鉴别。"],
  ["C2023-上海-9","丙烷脱氢后，多出了哪种键？","c,180,102 H₃C CH₂ CH₃;t,180,154 催化脱氢，生成物少两个氢;t,180,191 碳骨架仍含三个碳原子","从相邻两个碳各去掉一个氢","c,180,96 H₂C =!CH CH₃;t,180,143 丙烯中出现碳碳双键;t,180,181 C₃H₈ → C₃H₆ ＋ H₂;t,180,211 脱氢本身属于消去反应","相邻碳之间由单键变双键，得到丙烯。丙烯能发生加成，其中的甲基碳的四个单键仍呈四面体分布。","把双键两端接入聚合物链","poly,180,120 57 CH₂ CH:*+CH₃;t,180,202 甲基保留为侧基，主链是碳碳单键","加聚时，丙烯双键中的 π 键打开，两端的碳分别与相邻单元成键。主链每个重复单元有两个碳，甲基在主链之外。"],
  ["C2023-上海-7","原油黏度大，能推出它易溶于水吗？","cMolOil,97,122;t,238,95 黏度大于 50 mPa·s;t,239,131 流动阻力较大;t,180,205 黏度描述的是流动性质","判断水溶性要看成分","chain,75,76 11 21 14;chain,55,114 13 21 14;a///22,123,163 0C₆H₁₃;t,180,210 混合物中的几种烃，仅示意","稠油以碳、氢元素组成的各种烃为主，整体极性较小。水分子极性较大，两者难以充分混合。","把流动性和溶解性分开","cExtract,103,172 #6a4932;t,244,93 油水能形成两相;t,241,132 上下次序视密度而定;t,180,200 这里用油层在上的情况作示意","黏度大说明不易流动，无法直接说明它在水中的溶解性。稠油通常难溶于水，而且作为烃类混合物可以裂化。"]
].forEach(teach)
})()
