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
 function row(x,y,arr){
   const u=arr.map(node=>{
     const [a,up,dn]=node.split(':')
     const [s,c,n]=seq(a)
     const width=[...s].reduce((z,w)=>z+(/[₀-₉]/.test(w)?6.2:/[il]/.test(w)?4.4:/[A-Za-z0-9]/.test(w)?9.7:12.5),0)+5
     return {s,c,n,width,up,dn}
   })
   const width=u.reduce((s,p)=>s+p.width,0),gap=Math.min(34,(320-width)/(u.length-1||1))
   let at=x-(width+gap*(u.length-1))/2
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
  ["C2025-安徽-7","氨分子可以提供什么？","c H N::H H;pair,180,108 !;t,180,208 比较氨与两种阳离子的结合","把氨看成电子对的给体","ammine,98,121 NH3;jar,271,59 #224d9b;t,101,196 [Cu(NH₃)₄]²⁺;t,271,196 深蓝色","一个氨分子的氮能提供一对孤电子。铜离子与氨形成的配离子使溶液呈深蓝色。","借助酸化后的颜色判断","jar,73,61 cu;t,74,193 蓝色;c,235,125 H N:!H:H H;t,261,92 !＋;t,237,197 NH₃ ＋ H⁺ → NH₄⁺","加酸时氨被质子结合成铵根，游离氨减少，铜氨配离子解离，溶液恢复水合铜离子的蓝色。用这个变化判断竞争结果。"],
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
  ["C2026-山东-9","胺质子化后与 18-冠-6 结合","crown6,106,124;c,263,123 R NH₂;t,180,211 R 代表原题的含碳基团","先补上氮接受的一个质子","c,180,116 R N:H:H !H;T,199,82 !＋;t,180,201 N 与三个氢和一个碳相连","氨基接受一个质子后形成带正电的铵基。氮周围原有的孤电子对用于形成新的氮氢键。","观察铵基与环上氧之间的作用","crown6,119,122 on;t,259,87 !N—H…O;t,259,124 氢键;t,259,161 冠醚不带电;t,180,211 省略 R，整体仍带一个正电荷","氮氢键中的氢可与冠醚氧形成氢键。中性冠醚和阳离子形成的整体内部没有相应的阴离子，不能把这种作用算成离子键。"],
  ["C2026-广东-8","邻羟基苯甲醛中的两个含氧基团","hydrox,180,129;t,180,211 观察羟基和醛基的相对位置","先分清氢键连接的是谁","hydrox,124,127 yes;t,269,91 !O—H…O;t,270,126 分子内氢键;t,180,207 羟基氢和羰基氧属于同一个分子","两个基团在苯环上相邻，便于同一分子内的羟基氢靠近羰基氧。这类氢键不会直接把两个分子连在一起。","再看沸腾时需要分开的对象","hydrox,97,129 yes;hydrox,266,129 yes;w,167,189 138 189;w,193,189 222 189;t,180,210 沸腾主要克服分子间作用力","分子内氢键会减少分子间形成氢键的机会。与水比较沸点，还要考虑分子大小和色散作用，不能单凭分子内氢键下结论。"],
  ["C2026-四川-6","功能材料中最外层电子数是内层三倍","z,106,119 1 ochre 16;z,252,119 3 jade 16;t,106,170 内层;t,252,170 最外层;t,180,208 一个球表示一份电子数","由氧往前找两个未成对电子","box,82,113 1s 2;box,158,113 2s 2;box,267,113 2p 110;t,180,181 这是碳的基态电子排布;t,180,207 W 是碳，X 是氮，Y 是氧","由丰度知 Q 是氢，内外层电子数关系给出 Y 为氧。氧之前有两个未成对电子且满足排序的是碳，二者之间为氮。","将 XQ₃ 和 Q₂Y 还原后比键角","vse,91,112 N pyr : H H H;vse,268,112 O water : : H H;t,91,193 NH₃;t,268,193 H₂O;t,180,216 水多一对孤电子，键角较小","氨和水的中心都占四个电子域。氧周围有两对孤电子，对成键电子对的排斥更明显，所以水的键角更小。"],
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
  ["C2022-浙江（1月）-16","同族原子的序数恰好相差一倍","pt,187,112 2 3;t,180,178 Y 的原子序数是 W 的两倍;t,180,203 X 是地壳中含量最高的金属元素","先写氧、硫、铝的原子序数","pt,187,119 2 3 *O !Al *S;t,180,180 W 为 8，X 为 13，Y 为 16;t,180,206 对应元素为氧、铝、硫","在短周期同主族中，氧和硫符合序数的倍数关系。结合金属丰度和原子序数顺序，确定 X 为铝。","使两种离子的总电荷相抵","shelfIon,109,88 Al³⁺ 2 ochre;shelfIon,109,151 S²⁻ 3 azure;t,260,94 2 × 3 ＝ 6;t,260,157 3 × 2 ＝ 6;t,180,208 两个铝离子对应三个硫离子","铝离子带三个单位正电荷，硫离子带两个单位负电荷。最小公倍数是六，硫化铝的化学式为 Al₂S₃。"],
  ["C2022-浙江（6月）-16","由三角锥形的 YX₃ 推断元素","vse,180,111 Y pyr . X X X;t,180,198 X 的核外电子数等于周期数","确定氨，再把两个原子序数相加","vse,107,108 N pyr : H H H;t,257,91 X 为氢，Y 为氮;t,257,136 1 ＋ 7 ＝ 8;t,180,204 Z 的原子序数为 8，对应氧","核外电子数等于周期数，X 为氢。简单氢化物 YX₃ 呈三角锥形并满足题设顺序，可知 Y 为氮。两者序数之和给出氧。","由同周期非金属性确定 Q","pt,187,121 2 3 *H !N %O *Na &Cl;t,180,182 M 和 Q 分别为钠和氯;t,180,207 氧和氯能组成 ClO₂","M 与氢同主族且排在氧之后，对应钠。第三周期非金属性最强的主族元素是氯。二氧化氯可用于水处理。"],
  ["C2024-湖北-9","阴离子结构和价电子所在的电子层","c,180,116 X Y:=X:=X X W;t,180,204 Z 的价电子所在电子层有十六个轨道","由轨道总数找主量子数","t,64,74 4s;t,129,74 4p;t,207,74 4d;t,291,74 4f;z,64,111 1 ochre 6;z,129,111 3 jade 6;z,207,111 5 slate 5;z,291,111 7 clay 4;t,180,165 1 ＋ 3 ＋ 5 ＋ 7 ＝ 16;t,180,197 Z 是第四周期形成一价阳离子的钾","第 n 层有 n² 个轨道，十六个轨道对应第四层。由阴、阳离子电荷及阴离子骨架，确定该盐为硫酸氢钾。","同样与水作用，比较溶液酸碱性","T,87,81 硫的氧化物;T,270,81 钾的氧化物;w,87,94 87 138;w,270,94 270 138;T,87,166 !酸性;T,270,166 %碱性;t,180,209 钾的氧化物对应的溶液 pH 较大","硫的常见氧化物与水作用可得到酸性溶液，氧化钾与水反应生成氢氧化钾。比较 pH 时把 Y、Z 对应到硫和钾。"],
  ["C2023-浙江（1月）-10","由基态 Y 的 s、p 电子数之比定位","t,63,96 s 电子;t,63,144 p 电子;bars,102,83 2 1;t,180,202 s 电子数是 p 电子数的两倍","把电子数之比还原成排布","box,75,113 1s 2;box,153,113 2s 2;box,271,113 2p 110;t,180,191 四个 s 电子、两个 p 电子，对应碳","Y 在第二周期，1s 和 2s 共有四个电子。由题设倍数关系可得 2p 有两个电子，所以 Y 为碳。","氧的最高正价不能照搬族序数","pt,187,119 2 3 *Be !C %N &O *Na;t,180,176 Z 为氮，M 为氧;t,180,208 氮可达 ＋5 价，氧不能达到 ＋6 价","M 为地壳中含量最高的氧，夹在碳和氧之间的 Z 为氮。氧的电负性很大，不能机械地用主族序数判断其最高正价。"],
  ["C2024-河北-8","三种含碳分子的键角","T,79,94 CO₂;T,180,94 CH₂O;T,281,94 CCl₄;z,79,137 2 slate 8;z,180,137 3 slate 8;z,281,137 4 slate 8;t,180,191 小球代表与中心碳直接相连的原子","先数成键电子域，不重复数双键","c,84,112 O =C =O;vse,264,118 C plane =O H H;t,84,179 两个方向;t,264,179 三个方向;t,180,207 直线形与平面三角形","二氧化碳有两个成键方向。甲醛有三个成键方向，其中碳氧双键只算一个键域。两种分子的中心碳都没有孤电子对。","四氯化碳有四个成键方向","met,113,116 C tetra Cl Cl Cl Cl;t,267,102 约 109°28′;t,267,146 零对孤电子;t,180,208 变化的是键域数，三个中心碳都无孤对","四氯化碳的四个键域按正四面体方向分布。三种分子键角的差别不能归因于中心碳的孤电子对逐渐增多。"],
  ["C2024-湖北-4","亚铜氨溶液与一氧化碳","met,180,113 Cu linear H₃N NH₃;t,180,172 原有配离子;t,180,202 先读名称中的“亚铜”","分别核对配体是否带电","c,83,105 H N::H H;c,263,105 C ~O;t,83,179 NH₃ 中性;t,263,179 CO 中性;t,180,209 增加这两种配体不改变总电荷","亚铜指正一价铜。氨和一氧化碳都不带电，配合过程中即使增加配体，总电荷也不会因此改变。","用总电荷检查化学式","met,152,119 Cu tetra NH₃ H₃N CO NH₃;bracket,152,119 85 72;T,254,64 !＋;t,180,214 仅示结合数，总电荷应为正一","产物中有三个氨和一个一氧化碳配体。各配体均为中性，配离子电荷等于中心离子电荷。"],
  ["C2022-天津-4","氨和肼的成键比较","c,180,85 H N H;c,180,155 H N N H;t,180,206 比较骨架，竖向的氢暂未画出","标出氨的孤电子对","c H N::H H;pair,180,108 !;t,180,204 三个 N—H 键和一对孤电子","氨的氮原子有五个价电子，其中三个参与成键，剩下两个组成一对孤电子，可用于配位。","再给肼补上四个氢","c H N:H !N::H H;t,180,204 四个 N—H 单键和一个 N—N 单键","肼分子中每个氮连两个氢，两个氮之间还存在一个单键。五个单键各含一个 σ 键。"],
  ["C2025-浙江（1月）-1","双原子分子的两端是否相同？","c,96,115 H Cl;c,265,115 N ~N;t,180,201 从共用电子对的偏向入手","氯对成键电子的吸引更强","c,180,124 H Cl;w,150,89 208 89 !;t,148,162 δ＋;t,214,162 δ−;t,180,206 一个键的极性没有其他键可以抵消","HCl 中氯比氢更能吸引成键电子，导致正负电荷中心不重合。氮分子两端相同，没有这样的偏向。","多原子分子要检查空间对称性","met,121,117 C tetra H H H H;t,266,104 四个相同的键;t,266,140 正四面体;t,180,204 甲烷的四个方向对称分布","甲烷中四个碳氢键的极性效应相互抵消，整个分子无极性。判断多原子分子不能只看其中一根键。"],
  ["C2026-湖北-7","带状大环与富勒烯的包合","belt,112,121;fullerene,282,121;T,219,126 ＋;t,180,201 带状大环与 C₆₀ 的外形示意","先找能形成典型氢键的位点","a,83,120 0H 1H 5H;fullerene,264,120;t,84,197 烃的局部;t,264,197 碳笼骨架","题中大环仅由碳和氢构成，C₆₀ 仅含碳。两者间缺少形成常见氢键所需的氮、氧或氟等位点。","看带状内壁与碳笼的接触","belt,180,129 yes;w,52,115 90 115;w,308,115 270 115;t,180,205 大环内壁靠近富勒烯表面","形状和尺寸合适时，分子之间有较大的接触范围。形成超分子主要依靠色散作用等分子间作用。"],
  ["C2022-广东-7","从局部周期表检查“一定”","tileMap,180,114 甲 乙 丙 丁 戊;t,180,193 戊的最高价含氧酸是强酸","选一个符合条件的戊","tileMap,180,114 *C O Si P !S;t,180,191 若戊为硫，则甲为碳;t,180,212 硫的最高价含氧酸是硫酸","题目考查结论是否对所有情况成立。先取戊为硫，再按相对位置将甲对应到碳。这组取值符合强酸条件。","用甲烷检查是否一定产生白烟","sticks,96,110 tetra C H;c,262,114 H Cl;T,180,119 ＋;t,180,205 甲烷遇氯化氢不会产生白烟","若甲是碳，它的最简单氢化物是甲烷。甲烷不会像氨那样与氯化氢形成白色烟雾，一个反例就可否定“一定”。"],
  ["C2026-海南-4","由黏合剂和漂白剂找出共同元素","T,89,84 X₂YW₃;T,269,84 XZW;t,89,119 黏合剂;t,269,119 漂白剂;h,89,134 89 159 *;h,269,134 269 159 *;t,180,188 两式都有 X 和 W","写回硅酸钠和次氯酸钠","pt,187,117 2 3 *O !Na %Si &Cl;t,180,174 Na₂SiO₃ 与 NaClO;t,180,204 W、X、Y、Z 依次为氧、钠、硅、氯","硅酸钠水溶液俗称水玻璃，可作黏合剂。次氯酸钠是漂白剂的有效成分。核对氧离子和钠离子具有相同的电子排布。","检查过氧化钠里的氧氧单键","ion,62,118 Na⁺ ochre;c,177,118 O !O;bracket,177,118 54 35;t,249,86 2−;ion,296,118 Na⁺ ochre;t,180,193 两个相同的氧原子共用一对电子;t,180,215 过氧根内部含非极性共价键","X₂W₂ 对应过氧化钠。钠离子与过氧根之间有离子键，过氧根内的两个氧原子电负性相同，氧氧单键为非极性共价键。"],
  ["C2024-山东-9","碘氧氟化物中的两类连接位置","iodate,180,122;t,180,208 观察哪些球能同时连接两个中心","先找出桥氧和末端氟","iodate,180,122 labels;t,180,208 白色球是氧，灰色球是氟","氟只能形成一根单键，不能作为连接两个碘的桥。结合原子数比例，判断灰色球是氟，白色球是氧。","取一个碘核算价电子","c,180,120 O I:=O:F O;pair,206,92 !;t,180,206 三根单键、一根双键和一对孤电子","碘有七个价电子，与两个桥氧、一个端氧和一个氟共用五个电子后，还留两个电子组成一对孤电子。两个桥氧还与相邻碘连接。"],
  ["C2025-山东-8","水和硫化氢的常压沸点","bent,91,98 O H H;bent,269,98 S H H;t,91,175 水;t,269,175 硫化氢;t,180,207 比较从液态分开分子的难易","画出水分子之间的作用","network,158,110 O;t,180,177 虚线连接不同分子中的 H 和 O;t,180,208 水分子间有氢键","水汽化时需要克服分子间氢键，而硫化氢分子间没有这种典型的氢键。水的沸点因而较高。","第一电离能衡量什么？","z,87,122 1 ochre 22;w,123,108 235 76 !;T,268,79 !e⁻;t,87,172 气态原子;t,180,207 移走一个电子，与分子汽化过程不同","第一电离能描述从气态基态原子移走一个电子所需的能量。沸腾时分子仍然完整，不能用第一电离能直接解释沸点。"],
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
  ["C2026-山东-7","把二氧化碳中的氧换成硫","c,180,88 O =C =O;c,180,154 S =C =S;t,180,207 关注中心碳的成键方向","每个双键都只占一个方向","c,180,114 S =C =S;w,159,85 119 85;w,201,85 241 85;t,180,168 中心碳没有孤电子对;t,180,202 两个双键分别占据左、右方向","氧和硫都能与碳形成双键。两个双键共用完碳的四个价电子，中心没有孤电子对，只有两个键域。","把两种分子的成键方向对齐","sticks,180,90 line C O;sticks,180,153 line C S;h,122,108 122 134 ?;h,180,108 180 134 ?;h,238,108 238 134 ?;t,180,209 两者都是直线形，键角为 180°","同为两个键域且无孤电子对，两种分子都有相反的两个成键方向。示意图只比较构型，不比较实际键长。"],
  ["C2023-山东-3","从成键方向判断分子极性","c,180,117 S =C =S;t,180,201 从只有两个成键方向的分子开始","排查键偶极相互抵消的结构","met,94,115 S tri O O O;met,270,115 Si tetra F F F F;t,94,195 SO₃;t,270,195 SiF₄;t,180,217 只画成键方向，不表示键级","二硫化碳呈直线形，三氧化硫呈平面三角形，四氟化硅呈正四面体。相同的外围原子对称排列，键偶极相互抵消。","给三氟化氮的氮补上一对孤电子","met,130,110 N tetra . F F F;pair,130,75 !;t,267,100 一对孤电子;t,267,139 三角锥形;t,180,202 三个氮氟键的极性效应不能抵消","氮的三个成键方向和一对孤电子使分子呈三角锥形。三个氮氟键的极性方向合成后不为零，所以分子有极性。"],
  ["C2023-湖北-2","成对过程和同族变化怎样区分？","jar,94,54 water #e1e1d7;t,252,99 难溶固体;t,252,162 溶液中的离子;w,238,110 238 141;w,266,141 266 110;t,180,208 从沉淀溶解平衡入手","用方向相反的箭头表示两个过程","T,74,92 沉淀;T,286,92 溶解;w,114,75 245 75;w,245,101 114 101 !;T,74,157 氧化;T,286,157 还原;w,114,151 245 151;T,180,141 电子;t,180,205 上行相互转化，下行得失电子相伴","一定条件下，沉淀与溶解同时发生。氧化还原反应中，失电子的过程必定伴随得电子的过程。","看锂、钠、钾体现什么关系","ion,83,105 Li ochre 13;ion,182,105 Na ochre 22;ion,281,105 K ochre 28;w,57,154 303 154;t,180,184 电子层渐多，金属性逐渐增强;t,180,211 顺着同一主族的递变","从锂到钾是在同一方向上比较元素性质的变化，没有描述两个相反过程如何相互联系。"],
  ["C2022-重庆-1","北斗卫星计时用的铷原子钟","satellite,180,126;t,180,207 找出计时材料中的元素 Rb","由核外电子数确定最外层电子","T,180,72 Rb　37 个电子;t,111,122 与氪相同的 36 个;box,269,114 5s 1;t,180,201 在第五层多出一个电子","铷原子比氪原子多一个电子，多出的电子占据 5s 轨道，因此最外层只有一个电子。","沿第ⅠA 族向下定位","pt,187,126 2 5 *Li *Na *K !Rb;t,180,213 铷处在钾的下方，属于碱金属","铷位于第五周期第ⅠA族，与锂、钠、钾同族。这个位置与它最外层只有一个电子相符。"],
  ["C2023-江苏-4","碳、硅、锗在周期表中的位置","pt,187,120 2 4 *C *Si *Ge;t,180,205 三种元素均在第 ⅣA 族","沿同一主族比较电子层数","radius,180,114 CSiGe 15 24 31;t,75,178 两层;t,180,178 三层;t,285,178 四层;t,180,207 三种原子的半径依次增大","由碳到硅再到锗，电子层数逐渐增加，同主族原子的半径通常增大。","寻找金属和非金属交界附近的元素","pt,187,116 2 4 %B *Si *Ge %As;trace,113,69 ! V100_H150_V132_H187_V164;t,180,197 硅和锗位于交界附近;t,180,217 可在附近寻找半导体材料","沿周期表的金属与非金属交界线观察，硅和锗的导电性介于金属与绝缘体之间，是常见的半导体材料。"],
  ["C2022-辽宁-2","碳酸根平面内的三个氧","T,180,79 CO₃²⁻;z,180,123 3 clay 14;t,180,178 三个氧如何围绕中心碳排列？","按一个共振式数成键方向","vse,180,127 C plane =O O⁻ O⁻;t,180,204 双键和两个单键各占一个方向","选取一种共振式。碳与三个氧分别成键，中心碳无孤电子对。计数时碳氧双键只算一个方向。","三个方向在同一平面内展开","sticks,180,119 plane C O;h,130,148 230 148 ?;h,180,61 130 148 ?;h,180,61 230 148 ?;t,180,190 三个氧等价，键角约 120°;t,180,212 虚线只标外围三角形","三个成键方向按平面三角形分布，碳位于三角形中心。实际碳酸根中的三个碳氧键等价。"],
  ["C2023-浙江（1月）-3","核对三氟化硼的空间构型","c,180,126 F B:F F;t,180,199 结构式中的直角只表示连接","先数硼的三个价电子","box,91,110 2s 2;box,239,110 2p 100;t,180,193 基态硼原子的最外层有三个电子","硼原子有三个价电子，可与三个氟各形成一根单键。硼上不再保留孤电子对。","让三个键域尽量分开","vse,180,122 B plane F;t,180,185 每两个成键方向的夹角均为 120°;t,180,211 三个氟与中心硼共面","三个成键方向在同一个平面内均匀排列。三氟化硼是平面三角形分子，不能给硼再补一对孤电子。"],
  ["C2023-湖南-2","氨的球棍图中能看见孤电子对吗？","sticks,180,114 pyr N H;t,180,199 球棍模型标出氮和三个氢","从氮的电子数补回未画出的部分","z,180,89 5 jade 11;h,193,64 193 118 !;z,145,149 3 slate 9;t,137,185 三个参与成键;t,261,152 !两个未成键;t,180,211 氮有五个价电子","三个氮氢键各使用氮的一个价电子，还有两个未成键电子组成一对孤电子。普通球棍图没有单独标出这个位置。","分别画电子对模型和分子构型","sticks,93,115 tetra N : H H H;sticks,267,115 pyr N H;t,93,197 四面体排列;t,267,197 三角锥形;t,180,218 两个模型所表示的对象不同","画价层电子对模型时要把孤电子对占据的方向计入。只保留氮和氢的位置，才得到氨分子的三角锥形构型。"],
  ["C2022-江苏-3","冰晶石中的钠离子和铝离子","ion,93,110 Na⁺ ochre;ion,268,110 Al³⁺ azure;t,180,184 先求两种离子的核外电子数","比较离子核外的电子层结构","atom,92,118 Na⁺ 28;atom,266,118 Al³⁺ 28;t,92,194 11 − 1 ＝ 10;t,266,194 13 − 3 ＝ 10","钠失去一个电子，铝失去三个电子，两种离子的核外电子数相同，电子层结构也相同。","再比较核内的质子数","ion,95,110 Na⁺ ochre 34;ion,266,110 Al³⁺ azure 20;t,95,172 11 个质子;t,266,172 13 个质子;t,180,207 电子在铝离子中受核吸引更强，半径较小","电子层结构相同时，核电荷数越大，对电子云的吸引越强。铝离子的半径小于钠离子的半径。"],
  ["C2023-天津-5","用氧化物熔点比较碳硅非金属性吗？","T,85,91 CO₂;T,270,91 SiO₂;z,85,132 2 clay 11;z,270,132 2 clay 11;t,180,188 氧与中心元素的原子个数比均为 2∶1","先区别分子晶体和共价晶体","c,75,114 O =C =O;netSi,258,113;t,75,195 独立分子;t,258,195 硅氧网络;t,180,217 右图仅画连接关系的局部","干冰由独立的二氧化碳分子组成，石英中硅氧键连接成空间网络。熔点差主要反映两类晶体的构造不同。","改看同主族氢化物的稳定性","sticks,91,112 tetra C H;sticks,267,112 tetra Si H;t,91,192 CH₄;t,267,192 SiH₄;t,180,215 甲烷热稳定性较高","比较同主族的简单氢化物时可考察分子内键的强弱。甲烷比硅烷更难分解，可以用来比较碳和硅的非金属性。"],
  ["C2024-江苏-1","月壤磷酸盐中的第二周期元素","T,87,77 磷酸盐片段;vse,201,117 P tet O O O O;t,180,206 只示磷与氧之间的成键方向","从氧的基态电子排布看最高电子层","box,78,111 1s 2;box,153,111 2s 2;box,265,111 2p 211;t,180,195 最高占据能级为 2p，最高层为第二层","氧的八个电子填入 1s、2s 和 2p 轨道，最高占据电子层序数为二，故氧位于第二周期。","核对其他元素的周期","atom,91,114 O 26;t,255,88 磷　第三周期;t,255,128 钙　第四周期;t,255,168 铁　第四周期;t,180,208 氧原子的电子只占据两层","磷有三个电子层，钙、铁的基态原子都有电子进入第四层。判断周期时看最高电子层，不直接看价电子个数。"],
  ["C2024-江苏-4","明矾中的氧和硫","T,180,75 KAl(SO₄)₂·12H₂O;z,180,124 4 clay 11;z,180,157 1 ochre 13;t,180,202 观察每个硫酸根中氧、硫两种元素","找同主族中位置靠上的元素","pt,187,119 2 3 *O !S;t,180,183 氧在硫上方，电子层更少;t,180,210 氧的电负性比硫大","氧与硫同属第ⅥA族。氧原子半径较小，吸引成键电子的能力较强，所以氧的电负性较大。","再看氢化物时要考虑分子间作用","network,158,106 O;t,180,179 虚线表示水分子间的氢键;t,180,206 水的沸点比硫化氢高","水分子之间能形成氢键，硫化氢分子之间没有同样的典型氢键。沸点次序还与分子间作用有关。"],
  ["C2024-河北-9","高氯酸铵中的两种离子","T,180,71 NH₄ClO₄;w,167,83 105 119;w,193,83 255 119;T,92,147 NH₄⁺;T,268,147 ClO₄⁻;t,180,198 分开看两个离子的中心原子","先确定铵根的电子域数","sticks,104,112 tetra N H;t,255,95 5 ＋ 4 − 1 ＝ 8;t,255,134 四对成键电子;t,180,203 氮周围没有孤电子对","氮的五个价电子与四个氢的电子相加，再扣除正电荷对应的一个电子，恰好形成四个氮氢键。","比较高氯酸根与铵根的方向数","sticks,91,112 tetra N H;sticks,269,112 tetra Cl O;t,91,195 NH₄⁺;t,269,195 ClO₄⁻;t,180,217 两个中心原子都没有孤电子对","高氯酸根的氯与四个氧分别成键，四个键域按四面体排列。两种离子的价层电子对模型与空间构型均为正四面体。"],
  ["C2023-湖北-9","甲烷与水的价层电子对排布","c,88,115 H C:H:H H;c,272,115 H O H;t,180,204 先把键域和孤电子对分别计数","两个中心原子的电子域数是否相同？","sum,180,91 4 0 CH₄;sum,180,150 2 2 H₂O;t,180,196 绿球为键域，双点为孤电子对;t,180,218 两者的电子域总数均为四","甲烷的中心碳有四对成键电子。水的中心氧有两对成键电子和两对孤电子。两者的电子对模型都是四面体。","去掉孤电子对后再比较分子构型","sticks,91,114 tetra C H;sticks,270,104 bent O H;t,91,196 正四面体;t,270,196 V 形","去掉孤电子对的位置后，甲烷的四个方向仍都连着氢，水只剩两个连接氢的方向。因此两个分子的空间构型不同。"],
  ["C2024-湖北-5","电子对模型能直接等同于分子构型吗？","T,180,71 水分子;c,180,129 H O H;t,180,200 只画连接关系，随后补上孤电子对","把氧周围的四个位置全部计入","sticks,123,118 tetra O : : H H;t,267,101 两个氢;t,267,145 两对孤电子;t,180,206 价层电子对按四面体方式排布","先用价层电子对互斥模型找出水分子中心氧周围的电子排布。两对孤电子也占空间，不能漏掉。","只保留原子位置观察分子","sticks,116,100 bent O H;angle,265,105 104.5;t,180,203 三个原子构成 V 形","孤电子对会影响键角，但不代表原子位置。电子对呈四面体排布，实际分子呈 V 形，这就给出了反例。"],
  ["C2023-河北-6","甲烷的电子对模型与分子构型","c,180,115 H C:H:H H;t,180,205 先检查中心碳有没有孤电子对","四个方向都对应一个氢原子","sticks,117,116 tetra C H;t,267,96 四个键域;t,267,143 零对孤电子;t,180,204 两种模型都对应正四面体","甲烷的碳用四个价电子形成四根单键。四个方向的外端都是氢原子，因此电子对模型和分子构型一致。","同为 V 形的分子呢？","vse,90,109 S fold : O O;vse,268,109 O water : : H H;t,90,176 SO₂　sp²;t,268,176 H₂O　sp³;t,180,206 只示成键方向，两个中心的孤对数不同","二氧化硫和水都呈 V 形。前者中心原子有三个电子域，后者有四个，所以相同的分子构型不保证相同的杂化方式。"],
  ["C2026-重庆-12","从占据的四个轨道反推 X","box,84,107 1s 2;box,151,107 2s 2;box,259,107 2p 000;t,180,191 注意数有电子的格子，而非电子总数","两个 p 电子分占不同轨道","box,84,108 1s 2;box,151,108 2s 2;box,259,108 2p 110;t,180,177 1 ＋ 1 ＋ 2 ＝ 4 个轨道;t,180,207 X 为碳，结合题设可得 Y 为氮","逐格数出四个已占轨道，确定碳。第二周期中，碳与氮的 p 电子数之和为五，对应第三周期的氯原子最外层 p 电子数。","由二价离子反推 W 的核电荷","electrons,123,74 28;t,254,79 K 层 2 个;t,254,119 L 层 8 个;z,116,154 12 clay 5;t,254,159 M 层 12 个;t,180,202 W²⁺ 有 22 个电子，W 的序数为 24","M 层电子数比 K、L 两层之和多二，因此离子共二十二个电子。中性原子再增加两个电子，对应铬，其最高正价高于氮。"],
  ["C2024-海南-11","质子驱动开环时氧连接哪两个碳？","c,180,111 C² O¹ C¹;t,180,172 Ⅰ 中氧桥连两个碳;t,180,205 仅截取题图编号对应的局部","从产物的酚羟基反向追踪","c,180,113 !H O¹ C¹;w,122,74 122 96 !;t,180,176 Ⅱ 中 O¹ 仍连在 C¹ 上;t,180,205 O¹—C² 断开，O¹—C¹ 保留","由产物中酚羟基所在的位置可知，氧与芳环碳的连接保留。氧与另一个碳的键断开，氧转而结合质子。","再核对基态 N⁺ 的电子数","box,76,106 1s 2;box,147,106 2s 2;box,258,106 2p 110;t,180,176 7 − 1 ＝ 6 个电子;t,180,204 基态 N⁺ 的排布为 1s²2s²2p²","单独考察基态氮正离子时，七个质子对应六个核外电子。2p 轨道中仅有两个电子，不能套用中性氮原子的排布。"],
  ["C2023-湖南-6","荧光粉元素的未成对电子数之比","t,59,85 X;t,59,134 Y;t,59,183 Z;z,132,80 2 jade 10;z,132,129 1 jade 10;z,132,178 3 jade 10;t,254,130 2 ∶ 1 ∶ 3;t,180,213 每个小球代表一个未成对电子","从 s 和 p 电子总数相同定位氧","box,75,106 1s 2;box,150,106 2s 2;box,262,106 2p 211;t,180,181 X 是氧，有两个未成对电子;t,180,209 元素顺序和电子数比例还要同时满足","氧有四个 s 电子和四个 p 电子，两个 2p 轨道只有一个电子。再结合材料的组成和元素顺序，依次定位氟、磷和钙。","两种单质与水反应各放出什么气体？","T,74,88 F₂;T,74,149 Ca;w,120,83 226 83;w,120,144 226 144;t,174,71 与水作用;t,174,132 与水作用;T,270,88 O₂;T,270,149 H₂;t,180,207 水中氧、氢分别发生价态改变","氟气能氧化水中的氧，生成氧气。钙与水反应时，水中的氢被还原为氢气。两种情形都产生气体，电子转移方向不同。"],
  ["C2023-重庆-6","由铁的原子序数确定钇的位置","T,77,115 Fe;w,113,110 244 110;T,278,115 Y;t,179,89 原子序数加 13;t,180,179 嫦娥石含铁和钇两种元素","先越过第四周期末的氪","T,62,114 Fe;T,181,114 Kr;T,298,114 Y;w,89,109 153 109;w,207,109 271 109;t,62,153 26;t,181,153 36;t,298,153 39;t,180,202 钇在氪的排布外还有三个电子","铁的原子序数为二十六，加十三得三十九。扣除氪的三十六个电子后，剩余三个电子进入 5s 和 4d 能级。","用价电子排布确定周期和族","box,120,107 4d 10000;box,278,107 5s 2;t,180,179 最高电子层为第五层;t,180,206 第五周期第 3 族，旧式记作 ⅢB","基态钇的价电子排布为 4d¹5s²。最高占据电子层是第五层，d 与 s 价电子共三个，对应第 3 族。"],
  ["C2024-上海-7","溴化铝二聚体结合乙腈","bridge,180,117 Br;t,180,202 先区分端溴和桥溴","逐根数乙腈中的 σ 键","c,180,119 H C:H:H C ~!N;t,180,201 C≡N 三键只贡献一个 σ 键","一个乙腈有三个碳氢单键、一个碳碳单键和一个碳氮三键。合计五个 σ 键，两个乙腈贡献十个。","补上铝的四条配位层键","met,155,116 Al cross Br NCCH₃ Br H₃CCN;bracket,155,116 101 72;T,268,62 ＋;T,305,118 Br⁻;t,180,209 外界溴离子与铝之间不再计 σ 键","铝与两个氮、两个溴直接相连，另有四个 σ 键。加上配体内部十个，共十四个。"],
  ["C2025-上海-24","福辛普利路线中 E 的羧基","c,180,115 R C:=O O H;t,180,203 R 代表含氮五元环等其余部分","先看与碳酸氢根的反应","c,89,104 R COOH;t,228,109 HCO₃⁻;w,145,104 190 104;jar,301,65 water gas;t,298,187 CO₂;t,150,181 羧基可提供 H⁺","E 有未被酯化的羧基，可与碳酸氢钠反应放出二氧化碳。这一性质来自羧基，与被保护的氮不同。","再找两个羧基间的相互作用","acidPair,180,118;t,180,206 两条虚线分属两个分子间氢键","一个分子的羧基氢可与另一个分子的羰基氧形成氢键。因而 E 的分子之间还存在氢键作用。"],
  ["C2026-上海-25","硫酸氢根离子液体的组成","T,96,115 有机阳离子;T,264,115 HSO₄⁻;bracket,96,110 61 30;t,167,85 ＋;t,180,203 区分离子之间和离子内部的作用","先看两种离子的电荷","z,72,115 1 ochre 22;z,285,115 1 azure 22;T,72,121 ＋;T,285,121 −;w,111,115 160 115;w,246,115 197 115;t,180,198 异号离子之间存在静电吸引","有机阳离子与硫酸氢根带异号电荷，二者之间有静电吸引。溶液中还要检查哪些基团可以形成氢键。","再看硫酸氢根的氧氢键","c,107,121 S O H;h,171,121 246 121;water,257,121;t,180,98 !氢键;t,180,207 以硫酸氢根与水的相互作用为例","硫酸氢根中有氧氢键，在水溶液里可与水形成氢键。判断氢键时要找具体的氢和接受氢键的原子。"],
  ["C2025-福建-1","掺富勒烯的铁催化剂","fullerene,95,119;z,257,98 3 slate 12;z,271,124 3 slate 12;z,257,150 3 slate 12;t,95,193 C₆₀;t,265,193 铁的局部","从铁的价电子排布判分区","box,119,107 3d 21111;box,278,107 4s 2;t,180,185 基态铁的 3d 未填满;t,180,209 位于第四周期 d 区","铁有二十六个电子。扣除氩原子的排布后，剩下八个价电子排成 3d⁶4s²，属于 d 区元素。","再追踪氮由单质到化合物的变化","c,82,112 N ~N;w,137,112 211 112;c,275,112 H N:H H;t,83,178 游离态;t,275,178 化合态;t,180,208 只追踪氮元素的存在形式","合成氨把氮气中的游离态氮转化为氨中的化合态氮，这是人工固氮。催化剂改变反应速率，不改变氮原子的种类。"],
  ["C2026-湖南-4","三氯异氰尿酸反应涉及的氯","r6//-90/30,180,119 0=O 1@N 1Cl 2=O 3@N 3Cl 4=O 5@N 5Cl;t,180,216 观察环上的氮与氯","先看次氯酸中氧的位置","c,180,118 H O Cl;pair,172,101 !;pair,172,135 !;t,180,184 氧连接氢和氯;t,180,208 注意电子式中的原子排列","次氯酸中氧通常形成两根键，连接氢和氯，氧另有两对孤电子。不能将氯写在氢和氧之间。","再核对氯的基态价电子排布","box,102,107 3s 2;box,241,107 3p 221;t,180,179 氯位于第三周期第 ⅦA 族;t,180,206 价电子排布为 3s²3p⁵","氯原子最外层有七个电子。两个填入 3s 轨道，五个填入三个 3p 轨道，其中剩下一个未成对电子。"],
  ["C2026-重庆-2","氟原子基态排布如何核对？","box,76,112 1s 0;box,151,112 2s 0;box,263,112 2p 000;t,180,199 核外共有九个电子","先填满两个 s 轨道","box,76,111 1s 2;box,151,111 2s 2;box,263,111 2p 000;t,180,188 九个电子用去四个，还剩五个","每个 s 能级只有一个轨道，最多容纳两个自旋相反的电子。填完 1s 和 2s，剩余电子都要进入 2p 能级。","三个 2p 轨道先单占再成对","box,76,109 1s 2;box,151,109 2s 2;box,263,109 2p 221 red;t,180,181 两个轨道各有一对，一个轨道单占;t,180,209 最后核对　2 ＋ 2 ＋ 5 ＝ 9","将五个电子分到三个等能轨道时，先各填入一个，再将剩下两个分配到不同的格子中与原电子成对。"],
  ["C2026-陕晋青宁-7","锰和氯的最外层电子数","T,85,86 Mn;T,274,86 Cl;z,85,131 1 iris 17;z,274,131 1 jade 17;t,180,193 比较前先区分价电子与最外层电子","锰的 3d 电子属于哪一层？","box,119,111 3d 11111;box,281,111 4s 2 red;t,180,181 3d 在第三层，4s 在第四层;t,180,208 锰原子最外层只有两个电子","锰的价电子排布为 3d⁵4s²。最外层看主量子数最大的能级，不能把第三层的五个 3d 电子也算进去。","氯的两个价能级属于同一层","box,104,109 3s 2 red;box,246,109 3p 221 red;t,180,180 3s 和 3p 均在第三层;t,180,208 氯原子最外层共有七个电子","氯的 3s 和 3p 上共有七个电子，都是最外层电子。比较结果是氯多于锰，二者不相等。"],
  ["C2026-广东-5","焰色为什么因元素而异？","flame,88,149;flameNa,270,149;t,88,186 绿色;t,270,186 黄色;t,180,213 比较焰色，不指定样品","先让电子进入较高能级","light,180,117 up;t,180,202 横线代表能级，示意一次激发","加热时，原子中的电子可以吸收能量跃迁到较高能级。激发并不要求电子完全离开原子。","回到较低能级时发出特定的光","light,180,117;t,180,190 能级差决定光子的能量;t,180,214 焰色差异不能归因于失电子的难易","元素的能级结构不同，电子回落时发出的特征光也不同。因此焰色与电子跃迁有关，不能简单归因于金属性强弱。"],
  ["C2023-福建-6","三氧化氙中氧原子的空间位置","T,180,67 XeO₃;z,180,113 1 iris 17;z,180,159 3 clay 11;t,180,206 先分配氙的八个价电子","形成三根双键后氙还剩几个电子？","c,180,135 O =Xe:=O =O;pair,180,154 !;t,180,202 只按常见路易斯式示意，暂不表示键角","氙与三个氧各形成一个双键，三个双键各占一个方向。按该式计数，氙还有两个电子组成一对孤电子。","一个孤电子对占据第四个位置","sticks,115,115 tetra Xe : O O O;t,262,92 四个电子域;t,262,137 三个成键方向;t,180,205 只看原子位置，分子为三角锥形","四个电子域按四面体排列，其中一个位置是孤电子对。去掉这个位置，三个氧与中心氙构成三角锥形。"],
  ["C2026-黑吉辽蒙-7","镓由三维晶体变为单原子层","anvil,180,116;w,180,50 180 68 !;w,180,183 180 165 !;t,180,208 示意蓝宝石砧座之间的镓","层数改变，镓原子的序数不变","anvil,180,115 1;t,180,186 Ga 的原子序数为 31;t,180,213 扣去氩芯的 18 个电子，还剩 13 个","材料的形态改变并没有改变镓的核电荷数。写中性基态原子的电子排布时，先保证核外电子总数为三十一。","不要漏掉填满的 3d 能级","box,103,108 3d 22222;box,204,108 4s 2;box,282,108 4p 100;t,180,180 10 ＋ 2 ＋ 1 ＝ 13;t,180,208 [Ar]3d¹⁰4s²4p¹","氩的排布中尚不包含 3d 电子。写全 [Ar] 以后的排布，除了最外层 4s²4p¹，还应列出 3d¹⁰。"],
  ["C2025-北京-2","核查硫原子的分层电子数","T,180,73 S　原子序数 16;z,180,126 8 jade 9;z,180,152 8 jade 9;t,180,202 中性原子的电子数应与质子数相等","先把前两个电子层填满","atom,102,121 S 28;t,262,96 第一层 2 个;t,262,135 第二层 8 个;t,180,204 两层共用去 10 个电子","由内到外排布，第一层容纳两个电子，第二层容纳八个电子。此时还有六个电子没有分配。","余下六个进入第三层","atom,106,117 S 286;t,265,100 2 ＋ 8 ＋ 6;t,265,138 ＝ 16;t,180,209 最外层不能多画两个电子","硫原子的核外电子按 2、8、6 排列。如果最外层画成八个，核外将有十八个电子，与中性硫原子不符。"],
  ["C2025-浙江（1月）-2","硫原子的电子排布应写到哪一层？","T,180,76 S 的核电荷数为 16;box,99,121 2s 0;box,236,121 2p 000;t,180,205 算一算前两层最多能容纳几个电子","第一层和第二层共容纳十个电子","box,70,111 1s 2;box,149,111 2s 2;box,267,111 2p 222;t,180,187 2 ＋ 2 ＋ 6 ＝ 10;t,180,213 还余六个电子","填满 1s、2s 和 2p 轨道也只有十个电子。要写硫原子的基态电子排布，必须继续填第三层。","第三层先填 3s，再填 3p","box,104,105 3s 2;box,244,105 3p 211;t,180,179 六个电子的分配为 2 ＋ 4;t,180,207 完整排布　1s²2s²2p⁶3s²3p⁴","两个电子填满 3s 轨道，剩余四个电子进入 3p 能级，其中一个轨道成对，另两个轨道单占。"],
  ["C2026-浙江（6月）-3","基态氮原子中的三个 2p 电子","box,103,115 2s 2;box,245,115 2p 000;t,180,198 在三个等能轨道上分配三个电子","先让三个电子分占不同轨道","box,101,111 2s 2;box,244,111 2p 111;h,199,80 287 80 *;t,180,185 三个 2p 轨道各有一个电子;t,180,211 未成对电子的自旋方向相同","按照洪特规则，能量相同的轨道优先单独占据，且电子自旋同向。氮原子的三个 2p 电子正好各占一个轨道。","检查有没有过早成对","box,97,107 2p 210 red;box,264,107 2p 111;w,155,107 204 107;t,97,177 !留空一格;t,264,177 *三格单占;t,180,207 左图不符合基态排布","左图虽然也画了三个电子，但其中两个已成对，另一个轨道空着。判断正误时，除了数电子，还要检查占据方式。"],
  ["C2026-上海-32","水合氢离子、氨和水的键角","T,75,89 H₃O⁺;T,180,89 NH₃;T,285,89 H₂O;z,75,135 3 slate 9;z,180,135 3 slate 9;z,285,135 2 slate 9;t,180,197 从中心原子连接的氢原子数入手","先比较氨与水的孤电子对数","vse,90,104 N pyr : H H H;vse,267,110 O water : : H H;t,90,189 一对孤电子;t,267,189 两对孤电子;t,180,215 水中的键角受挤压更明显","氨和水都有四个电子域。水有两对孤电子，对成键电子对的排斥更明显，因此水的键角较小。","水接受质子后少了一对孤电子","vse,104,104 O⁺ pyr : H !H H;t,259,96 H₃O⁺ 的三个键;t,259,132 一对孤电子;t,180,199 常见键角　H₃O⁺ ＞ NH₃ ＞ H₂O","水的一对孤电子与质子成键，水合氢离子有三个成键方向。它与氨的孤对数相同，两者大小还需结合实际键角比较。"],
  ["C2024-上海-4","液态氟化氢发生自电离","c,78,112 H F;c,180,112 H F;c,282,112 H F;t,180,194 反应前共有三个氢和三个氟","从原子总数中扣除 HF₂⁻","t,72,99 取走;t,72,156 剩下;z,144,94 1 ochre 10;z,213,94 2 jade 10;z,144,151 2 ochre 10;z,213,151 1 jade 10;t,287,99 −1;t,287,156 ＋1;t,180,208 黄色代表氢，绿色代表氟","由三个氟化氢分子扣去一个 HF₂⁻，还剩两个氢和一个氟。总电荷原为零，另一个产物应带一个正电荷，故写为 H₂F⁺。","识别 HF₂⁻ 中的虚线","c,132,122 F H;h,167,122 231 122;T,245,127 F;bracket,180,122 116 39;T,310,85 −;t,198,107 !氢键;t,180,202 按题给的 F—H…F 形式标示","题图中一个氟化氢分子的氢与氟离子相互作用，虚线表示氢键。整个微粒含一个氢和两个氟，带一个单位负电荷。"],
  ["C2022-福建-1","碳六十改性铜催化剂中的两种元素","fullerene,90,117;z,258,102 4 sand 11;z,270,128 4 sand 11;t,90,193 碳六十;t,264,193 铜","从铜的价电子找到所属区域","box,119,109 3d 22222;box,274,109 4s 1;t,180,180 基态铜为 [Ar]3d¹⁰4s¹;t,180,207 位于第四周期过渡元素区","铜在第四周期第 11 族，基态 3d 轨道填满，4s 轨道有一个电子。判断元素类别时看它在周期表中的位置。","再辨认碳的两种单质","fullerene,88,117;mesh,264,118 C;t,88,197 碳笼;t,264,197 石墨片层局部;t,180,219 结构不同，组成元素相同","碳六十与石墨都只由碳元素构成，但碳原子的连接方式不同。它们互为同素异形体，不能用有机物的同分异构概念描述。"],
  ["C2025-山东-6","镱原子的第六层和 4f 能级","tile,180,117 70 Yb 4f¹⁴6s²;t,180,205 识别轨道符号前面的数字","把两种能级分开画","box,125,103 4f 2222222;box,298,103 6s 2;t,125,170 七个轨道填满;t,298,170 一对电子;t,180,208 最大主量子数是 6，位于第六周期","周期数由最高占据电子层决定。即使 4f 有十四个电子，占据更外层的 6s 电子仍表明镱位于第六周期。","核素题再单独算中子数","T,77,115 ¹⁷⁴Yb;w,119,102 181 76;w,119,122 181 151;t,254,80 70 个质子;t,259,157 104 个中子;t,180,207 两者相差 34，不能把中子数当差值","质量数减去质子数得到中子数。若再问中子数与质子数之差，还需要从一百零四减去七十。"],
  ["C2022-上海-11","哪些事实可比较碳、硅的非金属性？","pt,187,114 2 3 *C !Si;t,180,174 碳与硅在同一主族;t,180,202 比较时要检查性质差异的原因","分别观察两种氧化物的结构","sticks,94,90 line C O;sticks,94,157 line C O;netSi,254,124;t,94,208 干冰中的分子;t,265,208 石英的局部网络","干冰中的二氧化碳分子相互分离时主要克服分子间作用。石英熔化则要破坏部分硅氧共价键，两者的熔点差不宜直接用于判断非金属性。","用最高价氧化物对应水化物检查","c,180,98 HO C:=O OH;T,180,166 H₂SiO₃;t,180,205 酸性　H₂CO₃ ＞ H₂SiO₃","比较同主族元素时，最高价氧化物对应水化物的酸性通常有参考价值。碳酸比硅酸的酸性强。"],
  ["C2025-上海-42","硫氰合铁盐中的方括号","bracket,162,119 92 40;T,162,124 Fe(SCN)(H₂O)₅;T,278,124 Cl₂;t,180,205 先分清方括号内外的微粒","借两个外界氯离子确定内界电荷","bracket,126,113 92 39;T,126,118 Fe(SCN)(H₂O)₅;T,236,78 !2＋;T,284,98 Cl⁻;T,284,142 Cl⁻;t,180,197 内外电荷之和等于零","两个氯离子合计带两个单位负电荷，方括号内的配离子必须带两个单位正电荷。写内界时要带上这个电荷。","按化学式对配体分类","z,125,95 5 azure 12;z,125,152 1 clay 12;t,263,101 五个水分子;t,263,157 一个硫氰酸根;t,180,207 五个水分子只算一种配体","在内界中去掉中心铁离子，剩下的水和硫氰酸根属于两种配体。外界氯离子不参与这里的计数。"],
  ["C2026-上海-1","硝普钠配阴离子中的两类配体","bracket,184,117 91 41;T,184,122 Fe(CN)₅(NO);T,59,122 Na₂;t,180,204 题给配体为 CN⁻ 与 NO⁺","从外界到内界列出电荷","z,80,80 2 ochre 11;t,204,85 两个 Na⁺，共 ＋2;z,80,129 5 jade 9;t,204,134 五个 CN⁻，共 −5;z,80,178 1 clay 9;t,204,183 一个 NO⁺，为 ＋1","两个钠离子对应一个二价配阴离子。配体电荷之和为负四，所以中心铁应为正二价。","只数直接与铁相连的原子","met,123,119 Fe axial !NO CN CN CN NC NC;t,277,90 五个碳;t,277,129 !一个氮;t,277,169 配位数为六;t,180,208 六个配体都是单齿配体","每个氰根以碳为配位原子，亚硝酰配体以氮为配位原子。不能把配体所含原子的总数当作配位数。"],
  ["C2023-北京-2","怎样看 2p 电子云的取向？","cloud,160,128;t,180,209 先在坐标系中确定 z 轴","沿 z 轴核对两个电子云瓣","cloud,160,128 z;t,288,103 两瓣;t,288,151 沿 z 轴;t,180,211 两瓣是同一个 2p 轨道的组成部分","2p 轨道的下标指明取向。2p_z 的两个主要区域沿 z 轴分布，不能把两个区域当作两条轨道。","电子云朝向与轨道占据数分开看","box,116,110 3d 11111;box,280,110 4s 1;t,180,183 铬的五个 3d 轨道均单占;t,180,209 基态铬的价电子排布为 3d⁵4s¹","轨道表示式里每个格子才代表一个轨道。铬的五个 3d 电子应分占五格且自旋同向，4s 中另有一个电子。"],
  ["C2022-北京-2","硅原子的四个价电子","pt,187,113 3 3 !Si;t,180,179 硅位于第三周期第ⅣA族;t,180,207 先确定价层的两个能级","先填满 3s，余下两个进入 3p","box,98,112 3s 2;box,237,112 3p 000;z,237,69 2 clay 5;t,180,203 注意 3p 的三个轨道能量相等","硅的四个价电子中有两个占据 3s 轨道，另外两个应进入同一 3p 能级。画图时还要确定它们各占哪一个轨道。","等能轨道应先分开占据","box,98,110 3s 2;box,237,110 3p 110;t,180,181 两个 3p 电子分占两格;t,180,207 自旋同向，第三格空着","两个 3p 电子分别单占不同的轨道，且自旋相同。若把两个箭头都放进同一格，就违背了洪特规则。"],
  ["C2023-浙江（1月）-2","硫酸铜中的铜属于哪个区？","jar,96,53 cu;T,246,103 CuSO₄;t,246,143 铜的序数 29;t,180,201 从铜原子的基态排布入手","核对铜在第四周期的位置","drow,180,115 Cu 11;t,180,74 第四周期中第 3 到第 12 族;t,180,161 Cu 位于第 11 族;t,180,202 基态价电子排布为 3d¹⁰4s¹","铜的价电子位于 3d 和 4s 能级。高中常用分区法把第 11、12 族归为 ds 区，铜不属于 p 区。","溶液的导电性另看自由移动的离子","ion,84,101 Cu²⁺ azure;ion,271,101 SO₄²⁻ ochre 27;w,112,104 159 104;w,237,104 190 104;t,180,172 电场中阴阳离子向相反方向移动;t,180,207 两种离子都能运载电荷","硫酸铜是强电解质，在水中解离出水合离子。离子在外加电场下定向移动，使溶液导电。溶液的酸性则与铜离子水解有关。"],
  ["C2023-上海-15","从原子半径推到简单阴离子半径","pt,187,117 2 2 *N !O %F;t,180,172 同周期的三个非金属元素;t,180,201 原子半径　N ＞ O ＞ F","分别补足最外层电子","T,63,75 N³⁻;T,63,126 O²⁻;T,63,177 F⁻;z,168,70 3 jade 9;z,168,121 2 jade 9;z,168,172 1 jade 9;t,268,75 7 ＋ 3;t,268,126 8 ＋ 2;t,268,177 9 ＋ 1;t,180,210 绿球只表示得到的电子","三个原子分别得到三个、两个和一个电子后，都有十个核外电子。可在相同电子层结构下直接比较核电荷数。","核电荷越大，电子云越收缩","ion,74,117 N³⁻ azure 31;ion,180,117 O²⁻ clay 26;ion,286,117 F⁻ jade 21;t,74,173 7 个质子;t,180,173 8 个质子;t,286,173 9 个质子;t,180,209 离子半径　N³⁻ ＞ O²⁻ ＞ F⁻","电子层结构相同时，质子越多，对核外电子吸引越强。这里三种阴离子的半径顺序和相应原子的半径顺序一致。"],
  ["C2026-上海-24","从镀铜光亮剂中辨认元素","c,180,115 HN CH₂ CH₂ NH;t,180,175 只取五元环中可见的部分;t,180,205 比较 H、C、N、S 的电负性","先沿同一周期比较碳和氮","pt,187,122 1 3 *H %C !N &S;t,180,202 氮在碳右侧，吸引共用电子对的能力更强","分子中有氢、碳、氮、硫。第二周期由碳到氮，电负性增大。跨周期比较硫和氢时还要参考常用电负性数据。","分别看氮端和氢端","c,180,124 !N H;w,205,95 151 95 !;t,147,166 δ−;t,211,166 δ＋;t,180,207 四种元素中氮的电负性最大、氢最小","氮比碳、硫更能吸引成键电子，氢的电负性小于另外三种元素。以氮氢键为例，电子偏向氮端。"],
  ["C2023-上海-5","从氨分子到氯化铵的结构","T,80,117 NH₃;w,119,112 238 112;T,285,117 NH₄Cl;t,180,94 追踪氮元素;t,180,173 分开判断氨的构型和盐中的作用力","先给氨的三个成键方向补上孤对","vse,126,109 N pyr : H H H;t,266,96 三个氮氢键;t,266,142 一对孤电子;t,180,205 氨的分子构型为三角锥形","氮与三个氢成键后还有一对孤电子，四个电子域按四面体方向分布。只看氮和三个氢的位置，得到三角锥形。","铵根内部和离子之间分开看","sticks,114,115 tetra N H;bracket,114,115 78 71;T,207,62 ＋;T,287,120 Cl⁻;h,205,115 259 115 !;t,180,209 铵根内部的氮氢键仍属共价键","氯化铵中，铵根与氯离子靠离子键结合，铵根内部还存在氮氢共价键。不能把盐内所有化学键都看成离子键。"],
  ["C2025-上海-14","钨酸根的价层电子对数","T,180,75 WO₄²⁻;z,180,123 4 clay 14;t,180,177 四个氧直接与钨相连;t,180,205 先分清键级和成键方向","双键和单键各占几个方向？","c,180,122 O =W:O⁻:O⁻ =O;t,180,202 取一种路易斯式，只用来数方向","中心钨联系四个氧。多重键也只沿一个方向，不能把双键里的两对共用电子算成两个电子域。","把四个成键方向在空间中展开","sticks,118,114 tetra W O;t,268,99 四个键域;t,268,140 无孤电子对;t,180,207 钨酸根的四个电子域呈四面体排布","中心钨上没有额外的孤电子对，价层电子对数按四个键域计。空间构型相应为四面体形。"],
  ["C2024-上海-1","氟原子有哪些突出的性质？","atom,180,117 F 27;t,180,206 先看最外层的七个电子","观察氢氟键中的共用电子对","T,109,123 H;pair,204,118 ! v;T,251,123 F;w,161,83 230 83 !;t,180,185 成键电子明显偏向氟;t,180,210 电负性描述对成键电子的吸引能力","氟原子的半径较小，吸引共用电子对的能力很强。在常用电负性标度中，氟的电负性最大。","第一电离能考查的是移走电子","atom,110,117 F 27;w,177,115 256 115 !;T,282,120 !e⁻;t,180,208 气态原子失去一个电子的过程","第一电离能衡量移走气态基态原子一个电子所需的能量。它与电负性含义不同，不能由电负性最大推出第一电离能也最大。"],
  ["C2025-上海-40","基态铁原子占据多少个空间轨道？","T,180,75 Fe　原子序数 26;box,119,125 3d 00000;box,278,125 4s 0;t,180,209 按已占据的格子数计数","先数氩芯中的满轨道","box,41,100 1s 2;box,88,100 2s 2;box,159,100 2p 222;box,229,100 3s 2;box,296,100 3p 222;t,180,181 1 ＋ 1 ＋ 3 ＋ 1 ＋ 3 ＝ 9;t,180,208 氩芯的十八个电子共占九个轨道","氩原子已有的十八个电子全部成对，各对占一个轨道，所以 [Ar] 这一部分共占九个空间轨道。","再数 3d 和 4s 中非空的格子","box,119,101 3d 21111;box,274,101 4s 2;t,119,169 五个非空轨道;t,274,169 一个轨道;t,180,205 全部轨道数为 9 ＋ 5 ＋ 1","六个 3d 电子占满五个格子，其中一格成对。两个 4s 电子共占一个轨道。连同氩芯合计占据十五个空间轨道。"],
  ["C2025-上海-13","钨的两种价能级与周期表位置","tile,180,116 74 W 5d⁴6s²;t,180,203 分清轨道前的数字与右上角的数字","先看最高主量子数","box,118,109 5d 11110;box,276,109 6s 2 red;t,180,185 6s 已有电子，最高主量子数为 6;t,180,208 钨位于第六周期","5d 和 6s 分别属于第五、第六层。基态原子占据的最高电子层为第六层，所以钨处于第六周期。","再用 d 和 s 的价电子总数确定族","drow,180,108 W 6;t,180,70 第六周期的第 3 到第 12 族;t,180,160 4 ＋ 2 ＝ 6;t,180,203 第 6 族，旧式记作 ⅥB","钨的价电子中，5d 有四个，6s 有两个。根据 d 区的族序规律，确定它位于第 6 族。"],
  ["C2026-上海-33","镉在周期表中的位置","tile,180,118 48 Cd 4d¹⁰5s²;t,180,206 读出元素格内的价电子排布","数出两个能级中的电子","box,117,109 4d 22222;box,277,109 5s 2;t,180,179 4d 填满，5s 中有两个电子;t,180,208 最高电子层为第五层","4d 的五个轨道均有一对电子，5s 轨道也已填满。最高主量子数为五，镉位于第五周期。","与同族的锌作上下对照","drow,180,93 Zn 12;drow,180,147 Cd 12;t,180,62 第四周期与第五周期的第 3 到第 12 族;t,180,199 锌和镉均在第 12 族，旧式记作 ⅡB","镉的价电子排布与锌有相同的形式，均为 d 能级全满且外层 s 能级有两个电子。二者在同一族。"],
  ["C2025-上海-28","怎样检验矿石中是否含有锗？","T,72,113 锗矿;w,112,108 239 108;t,175,91 氧化焙烧;T,279,113 GeO₂;t,180,178 只示题中流程起点;t,180,207 如何在转化前判断元素种类？","原子为什么能发出特征光？","light,180,117;t,180,201 不同元素的原子有各自的能级结构","原子受激后，电子从较高能级返回较低能级时会发出光子。能级差决定发出的光具有哪些波长。","把多条发射谱线的位置对齐","spect,180,95;spect,180,163;t,180,68 参考谱;t,180,137 样品谱的对应部分;t,180,210 仅示比对方法，非锗的实测谱线","把样品的原子发射谱线与锗的标准谱线比较。多条特征线位置同时吻合时，可以据此判断样品中含有锗。"]
].forEach(teach)
})()
