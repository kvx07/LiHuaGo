'use strict'
;
// paper-atlas-chemistry.js
'use strict'
// Chemistry exam diagrams. Frames are deliberately selected per problem.
// "路", "分", "合" trace matter through a unit operation. "迁", "氧"
// trace electrons. Proportions are quantitative only on marked scales.
;(()=>{

 const {ink,edge,gray,light,line,ivory,white,pine,teal,mint,fog,ice,blue,sea,brick,orange,rust,peach,warm,honey,sun,plum,lilac,
   rep,p,l,o,g,f,crisp,group,tint,r,dot,t,label,tag,chip,dash,arrow,dim,grid,curve,xy,arc,pixels,tile,ball,panel,shelf}=islandInk
 const {vessel,tube,bubbles,sediment,volumetric,conical,burette,colors,glass,rim,clear,shade}=inkLab
 const raw=String.raw
 const steel=['#14313c','#2f5367','#4e7b89','#88b8bd','#c3e4de','#f3fffc']
 const copper=['#562c26','#914734','#bf6944','#ea8d5b','#ffc88b','#ffeecc']
 const ore=['#4b2a25','#7c3927','#a4502c','#c77544','#f4ac69','#f9d5a3']
 const zinc=['#29384e','#4a647b','#798b9f','#9fbdc8','#dde2e5','#fff']
 const pearl=['#3f5b6a','#89aabe','#bacfd8','#dfeff4','#effffe','#ffffff']
 const graphite=['#192736','#2a4148','#445862','#6f8690','#9eb0b1','#d7e5e2']
 const orchard=['#1a453e','#26704f','#398954','#85b852','#c3e061','#f5ffd6']
 const each=(items,fn)=>items.map(fn).join('')
 const cell=(x,y,w,s,c=ink,base=white,n=14)=>tag(x,y,s,c,n,w,base)
 const mid=(y,s,c=edge,n=14)=>t(180,y,s,c,n)
 const band=(y,s,c=pine,base=fog,n=14)=>cell(180,y,334,s,c,base,n)
 const note=(y,s,c=edge)=>mid(y,s,c,13)
 const pad=(x,y,s,w,c=ink)=>cell(x,y,w,s,c,c===brick?warm:c===blue?ice:c===pine?fog:white)
 const scene=(x,y,w,h,body,base='#eaf4ef')=>chip(x,y,w,h,base,5)+body
 const desk=(y,x=15,u=345)=>shelf(x,y,u,7,'sand')+rep(2,j=>panel(j?u-20:x+6,y+6,14,6,steel))
 const meter=(x,y,w,h,s,c=mint)=>panel(x,y,w,h,steel)+chip(x+5,y+5,w-10,h-10,ink,3)+t(x+w/2,y+h/2+5,s,c,15)
 function parts(x,y,w,items,h=25){
   const total=items.reduce((s,[n])=>s+n,0)
   let u=x
   return each(items,([n,col,text,c])=>{
     const width=n*w/total
     u+=width
     return r(u-width,y,width,h,col)+(text?t(u-width/2,y+h/2+5,text,c||ink):'')
   })
 }
 function table(x,y,w,rows,active=-1){
   return each(rows,([name,value],j)=>{
      const z=y+28*j
      return chip(x,z,w,25,j===active?fog:j%2?white:ice)+
       t(x+8,z+18,name,edge,14,'start')+t(x+w-8,z+18,value,j===active?pine:ink,14,'end',650)
   })
 }
 // A four-object still life. Icons use a local origin at the object's
 // centre with a nominal bounding box of 62 by 66. No answer highlight.
 function cases(items,top=14,h=87){
   return each(items,([art,name,sub],j)=>{
     const x=10+173*(j%2),y=top+(h+7)*Math.floor(j/2),cy=y+h/2
     return scene(x,y,167,h,
       g(x+39,cy,art)+t(x+116,cy+(sub?-6:5),name,ink)+
        (sub?t(x+116,cy+18,sub,edge,13):''),j===0||j===3?'#e7f3ee':'#edf2f2')
   })
 }
 function atom(x,y,s,c,n=16){
   return ball(x,y,n,c)+label(x,y+5,s,ink,14)
 }
 function electron(x,y,R=9){
   return ball(x,y,R,'ochre')+r(x-R*.5,y-1.2,R,2.4,ink)
 }
 const eRow=(x,y,n,step=23,R=8)=>rep(n,j=>electron(x+step*j,y,R))
 function bottle(c='water',cap='slate',k=1,mark=''){
   return g(0,0,p('M-9-23V-14L-19-8V26L-16 29H16L19 26V-8L9-14V-23Z',glass,2,clear)+
     r(-17,-3,34,29,colors[c]||c)+r(-16,-4,32,1.5,shade)+
     r(-14,-8,3,29,white)+r(13,-7,3,31,rim)+
     panel(-13,-30,26,10,cap)+
     rep(3,j=>r(-8+j*6,-28,2,5,ivory))+
     (mark?label(0,17,mark,ink):''),0,k)
 }
 function mineral(x,y,h=42,col=pearl){
   const w=h*.29
   return g(x,y,
     p(`M${-w} -3v${-h*.64}L${-w*.26} ${-h}L${w*.86} ${-h*.81}L${w} -8L0 0Z`,col[0],1.5,col[2])+
     f(`M${-w+2} -4V${-h*.66}L${-w*.25} ${-h*.94}L${-w*.12} -2Z`,col[4])+
     f(`M${w*.15} ${-h*.65}L${w*.77} ${-h*.78}L${w*.89} -9L${w*.26} -4Z`,col[1])+
     l(-w*.48,-h*.65,-w*.33,-h*.25,col[5],2))
 }
 function crystalGroup(col=pearl){
   return g(0,0,mineral(-13,21,33,col),-22)+
    g(0,0,mineral(10,21,40,col),25)+mineral(-1,28,55,col)
 }
 function h2o(x,y,R=12){
   // Bent geometry in projection. Radius is a marker, not a measurement.
   return each([-52.25,52.25],a=>ball(...xy(x,y,R*1.5,a+90),R*.62,pearl))+ball(x,y,R,'rose')
 }
 function co2(x,y,R=11){
   return ball(x-R*1.72,y,R,'rose')+ball(x+R*1.72,y,R,'rose')+ball(x,y,R,graphite)
 }
 function flower(x=0,y=0,c='rose',k=1){
   return g(x,y,rep(6,j=>ball(...xy(0,0,15,60*j),11,c))+ball(0,0,9,'ochre'),0,k)
 }
 function leaf(x=0,y=0,k=1,angle=0){
   return g(x,y,tile(-28,-21,[
      '...........ooo','........oooggo','......oohhllgo','....oohhlldgg.','..oohhlldgggo.',
      '.ohllldggggo..','.olldgggggo...','..odgggggo....','.dooooooo.....','d.............',
   ],{o:orchard[0],g:orchard[2],l:orchard[3],h:orchard[4],d:orchard[1]},4),angle,k)
 }

function gasCylinder(k=1,col='azure'){
 return g(0,0,
    panel(-14,24,28,6,steel)+panel(-18,-16,36,42,col,5)+
    panel(-9,-21,18,8,steel)+panel(-4,-28,8,9,'ochre')+
    panel(-11,-30,22,5,'clay')+
    r(-13,-10,4,29,ivory)+r(10,-11,4,30,steel[1])+
    r(-18,3,36,6,ivory)+r(-18,4,36,2,'#ed9f53'),0,k)
}
function cube(x=0,y=0,k=1,col=pearl){
 return g(x,y,p('M-20-12L-4-21L20-15V12L4 21L-20 15Z',col[0],1.8,col[2])+
   f('M-18-11L3-5V19L-18 13Z',col[4])+f('M-17-12L-4-19L17-14L4-7Z',col[5])+
   f('M5-5L18-13V11L5 18Z',col[3])+r(-14,-5,3,15,col[5])+
   p('M-2 4L4 0L11-1',col[5],1.4),0,k)
}
function copperBoard(k=1){
  return g(0,0,panel(-27,-25,54,50,'jade')+
     p('M-16 -15H3V13H20M-15 12H-7V-6M13 -15V-4H20',copper[4],3)+
     each([[-16,-15],[20,13],[-15,12],[-7,-6],[13,-15],[20,-4]],([x,y])=>dot(x,y,4,copper[4])+dot(x,y,1.5,ink)),0,k)
}
function grains(n=10,col=pearl){
 return rep(n,j=>ball((j*11)%39-19,7-6*Math.floor(j/4),5+j%3,col))
}
function saltSample(col=pearl){
 return panel(-29,13,58,9,steel)+grains(12,col)
}
function cloth(x=0,y=0,k=1){
 return g(x,y,
   tile(-28,-28,[
     '...oo....oo...','..occ.oo.cco..','.ocwcooooocco.','ocwwcccccwccco',
     'occwcccwiiccwo','.oowccwwficwo.','...occwffico..','...occcffcco..',
     '...ocwccwcco..','...ocwwwwcco..','...occccccco..','...oooooooo...'
   ],{o:steel[0],c:'#9fcad9',w:'#dbffff',f:'#985846',i:'#cd9669'},4),0,k)
}
function ship(x=0,y=0,k=1){
 return g(x,y,
   panel(-14,-20,23,22,steel)+r(-10,-17,16,6,ivory)+r(-6,-17,2,6,steel[0])+
   panel(11,-13,15,15,'clay')+panel(-24,-11,10,12,'ochre')+
   r(-3,-31,3,12,ink)+r(-3,-29,14,6,orange)+
   p('M-29 0H30L20 17H-23Z',ink,2,steel[2])+p('M-27 4H26',orange,4)+
   rep(3,j=>r(-29+21*j,17+j%2*5,19,4,sea)),0,k)
}
function chipDevice(){
 return rep(5,j=>r(-27,-17+j*8,55,4,honey)+r(-17+j*8,-27,4,55,honey))+
  panel(-21,-21,42,42,graphite)+panel(-13,-13,26,26,'azure')+
  r(-6,-6,12,12,'#67c7db')+r(-5,-5,7,3,white)
}
function drill(){
 return panel(-12,-29,24,16,steel)+panel(-8,-16,16,33,zinc)+
    rep(4,j=>p(`M-8 ${-9+8*j}l17 -6`,steel[0],3))+
    p('M-9 17H9L0 29Z',ink,1.8,steel[2])
}
function structure(x,y,atoms,bonds){
 // Draw each bond under both endpoint labels. A label may be an atom
 // or an intact group, with explicit width when its name is longer.
 const colors={C:graphite,O:'rose',H:pearl,Cl:'jade',Br:'clay',N:'azure',S:'ochre'}
 return g(x,y,
   each(bonds,([a,b,n=1,col=edge])=>inkBonds.bond(atoms[a][0],atoms[a][1],atoms[b][0],atoms[b][1],n,col,4,2.2))+
   each(atoms,([u,v,name,c,w])=>colors[name]?atom(u,v,name,c||colors[name],name==='H'?12:16):
     cell(u,v+5,w||47,name,c||ink,white,15)))
}
function snowflake(x,y,R=25,c=white){
 return rep(6,j=>g(x,y,l(0,0,0,-R,c,2.7)+rep(2,m=>{
    const y=-R*(.4+.3*m)
    return p(`M${-R*.19} ${y-R*.16}L0 ${y}L${R*.19} ${y-R*.16}`,c,2)
 }),60*j))
}
function benzene(x,y,R=32){
 return rep(6,j=>l(...xy(x,y,R,60*j),...xy(x,y,R,60*j+60),ink,2.4))+
   o(x,y,R*.56,'none',ink,2)
}
const pair=(x,y,s,c,k=16)=>l(x-k-3,y,x+k+3,y,edge,3)+
   atom(x-k-3,y,s,c,k)+atom(x+k+3,y,s,c,k)
function ionPair(x,y,a,b,w=80){
 return cell(x-w*.55,y,w,a,blue,ice)+cell(x+w*.55,y,w,b,plum,lilac)
}
const paleYellow=['#605424','#938344','#cfb758','#efe18a','#fbf1bc','#fffde1']
function methane(x=0,y=0,k=1){
  // Tetrahedron projected along a line between opposite edge midpoints.
  return g(x,y,
     each([[-15,-15],[15,15],[-16,16],[16,-16]],([a,b])=>l(0,0,a,b,edge,4))+
     ball(-15,-15,10,pearl)+ball(15,15,10,pearl)+ball(0,0,16,graphite)+
     ball(-16,16,11,pearl)+ball(16,-16,11,pearl),0,k)
}
function solution(x,y,name,w=96,h=66,c='water',inside=''){
 return vessel(x,y,w,h,.79,c,inside,false)+t(x,y-h*.36+5,name,ink)
}
function flakes(){
  return panel(-30,15,60,8,steel)+each([[-16,11,-15],[10,10,14],[-8,4,23],[16,1,-17],[0,-5,-4],[-9,-14,12]],([x,y,a])=>
    g(x,y,panel(-12,-4,24,8,pearl),a))
}
const rustSed='#a55031'
function precipitate(x,y,w,h,color=white,fluid='water',depth=15){
  return vessel(x,y,w,h,.81,fluid,sediment(4,h-3,w-8,depth,color,color===white?gray:edge),false)
}
function electrodes(x,y,w=90,h=55,color='water',extra=''){
 return vessel(x,y,w,h,.72,color,extra,false)+
   each([-1,1],side=>panel(x+side*w*.29-4,y-h-13,8,h-2,graphite))
}
function mercury(x=0,y=0,k=1){
 return g(x,y,
    p('M-25 5L-22 -5L-12 -11L-2 -12L10 -9L17 -1L20 8L14 13L4 18L-13 17L-23 11Z',graphite[0],1.6,zinc[2])+
    f('M-20 5L-18 -5L-8 -10L3 -8L10 -4L8 3L-2 4L-10 11Z',zinc[4])+
    r(-14,-5,10,5,white)+r(-18,1,6,4,white)+ball(20,-16,7,zinc)+ball(-24,19,4,zinc),0,k)
}
function tablet(x=0,y=0){
   return g(x,y,panel(-29,-23,58,48,steel)+
      rep(4,j=>ball(-13+(j%2)*26,-10+Math.floor(j/2)*22,10,pearl)+
       l(-18+(j%2)*26,-14+Math.floor(j/2)*22,-8+(j%2)*26,-6+Math.floor(j/2)*22,gray,1.4)),10)
 }
const sulfur=['#815031','#a97430','#ce9c2a','#f5cd48','#ffe981','#fff7c8']
const greenSalt=['#1b4639','#3c765a','#6ca77c','#a6d39f','#d5efca','#f9fff4']
const amber=['#492c28','#65362a','#934925','#b5773b','#f5bb69','#fce38b']
function h2s(x,y,k=1){
 return g(x,y,each([-46.1,46.1],a=>ball(...xy(0,0,23,a+90),10,pearl))+ball(0,0,15,'ochre'),0,k)
}
function hydrogenSulfide(x,y){
 return structure(x,y,[[0,-9,'S'],[-29,19,'H'],[29,19,'H']],[[0,1],[0,2]])
}
function glassPane(x=0,y=0,k=1){
 return g(x,y,panel(-27,-27,53,55,steel)+r(-22,-22,43,44,'#a3d5db')+
   p('M-19 -6L-7 -18M9 17L18 8',white,2)+
   rep(6,j=>g(0,0,p('M0 0V-17M-4 -12L0 -7L4 -12',steel[1],1.7),j*60))+
   ball(0,0,3,pearl),0,k)
}
const tubeBottom=(color,h=15)=>p('M-9 -'+h+'V-13A9 9 0 0 0 9 -13V-'+h+'Z','none',0,color)+
   sediment(-9,-10,18,h-7,color,gray)
function marbleRock(x=0,y=0,k=1){
  return g(x,y,p('M-29 -7L-13 -23L11 -21L27 -7L24 21L-22 24L-29 16Z',edge,2,'#d6dccf')+
     f('M-25 -8L-10 -21L10 -18L21 -8L5 -1Z','#f4eee0')+
     f('M7 1L24 -6L21 19L-1 21Z','#8f9b94')+
     p('M-25 8L-10 5L1 9L11 3L20 2M-16 15L-6 14L7 18',gray,1.5)+
     r(-9,-12,12,4,white)+r(-20,-5,6,4,white),0,k)
}
function sulfateShape(x,y){
 const a=[[-27,26],[27,-26],[-30,-27],[30,27]]
 return each(a,([u,v],j)=>l(x,y,x+u,y+v,j<2?gray:edge,j<2?2:3.5))+
   each(a,([u,v])=>atom(x+u,y+v,'O','rose',13))+atom(x,y,'S','ochre')
}
const purpleI=['#302640','#4f3967','#685088','#9275ac','#c4a8d8','#f7ebff']
const darkSalt='#242733'
function solarChip(x=0,y=0,k=1){
 return g(x,y,
    panel(-32,-25,60,51,zinc)+r(-27,-20,50,40,'#24518c')+
    rep(8,j=>r(-25,-17+j*5,46,1,'#6998c7'))+
    rep(3,j=>r(-20+17*j,-20,2,40,'#d4e6ea'))+
    p('M-10 -24L2 -13L-8 1L5 6L-9 24M-8 1L-21 1L-31 -5',ink,3),-14,k)
}
function ionStrip(y,ions,x=15,w=330,cues=[],h=29){
 return each(ions,(s,j)=>{
   const gap=5,b=(w-gap*(ions.length-1))/ions.length
   const [fg,bg]=cues[j]==='bad'?[brick,warm]:cues[j]==='good'?[pine,fog]:cues[j]==='new'?[blue,ice]:[ink,white]
   return chip(x+j*(b+gap),y,b,h,bg,4)+t(x+j*(b+gap)+b/2,y+h/2+5,s,fg,15)
 })
}
function ammonia(x=0,y=0,k=1){
 return g(x,y,ball(-17,8,10,pearl)+ball(17,8,10,pearl)+
     ball(0,-7,15,'azure')+ball(0,18,10,pearl),0,k)
}
function flame(x,y,c='#eecc3f',k=1){
 return g(x,y,tile(-27,-37,[
    '.......o......','......oo......','......ooo.....','.....oooo.....','.....ooooo....',
    '....oooooo....','....oohhoo....','...ooohhooo...','...oohhoooo...','..ooohhooooo..',
    '..oohhhhoooo..','..oohwwhhooo..','..oohwwhhhoo..','..oohwwhhhoo..',
    '...ohhwwhho...','...oohhhhoo...','....oooooo....'
  ],{o:c,h:'#fff7a4',w:white},4),0,k)
}
function phStrip(x,y){
  return g(x,y,panel(-22,-16,44,29,'sand')+r(-18,-10,37,4,white)+
     each(['#da704e','#edbe59','#6ba55e','#587cbc'],(c,j)=>r(-17+9*j,0,8,8,c))+
     panel(-7,-27,14,14,pearl)+r(-6,-26,12,8,'#e5c880'),-14)
}
function litmus(x,y,blueish=false){
 return g(x,y,r(-8,-24,16,48,graphite[0])+r(-7,-23,14,46,blueish?'#3673a7':'#c74752')+
   r(-5,-19,3,35,blueish?'#6099bf':'#de6874'))
}
function pipette(x,y,col='water',k=1){
 return g(x,y,g(0,0,p('M-4 -31H4V-9L2 -3H-2L-4 -9Z',glass,1.6,clear)+
   r(-3,-22,6,15,colors[col]||col)+r(-2,-25,2,14,white)+
   panel(-7,-48,14,19,'rose')+r(-8,-33,16,4,graphite[0]),17)+
   p('M0 1L-3 8V11H3V8Z',glass,1.2,colors[col]||col),0,k)
}
function redoxPath(x,y,a,b,desc,c=brick,w=314){
 const half=(w-102)/2
 return cell(x+half/2,y,half,a,ink,white,15)+
    arrow(x+half+9,y-5,x+half+93,y-5,c)+
    t(x+w/2,y-16,desc,c,13)+
    cell(x+w-half/2,y,half,b,c,c===blue?ice:warm,15)
}
function monoNitrogen(x,y,R=12){
 return ball(x-.92*R,y,R,'azure')+ball(x+.92*R,y,R,'rose')
}
function nitrogenDioxide(x,y,k=1){
 return g(x,y,each([23,157],a=>ball(...xy(0,0,21,a),11,'rose'))+ball(0,0,11,'azure'),0,k)
}
function dimer(x,y,k=1){
 const nodes=[[-17,0],[17,0]]
 return g(x,y,l(-17,0,17,0,edge,3)+
   each(nodes,([u,v],j)=>{
      return each([-67,67],a=>{
        const [q,z]=xy(u,v,23,a+(j?0:180))
        return l(u,v,q,z,edge,2)+ball(q,z,10,'rose')
      })+ball(u,v,11,'azure')
   }),0,k)
}
function carbonMonoxide(x,y,R=11){
 return ball(x-.9*R,y,R,graphite)+ball(x+.9*R,y,R,'rose')
}
function scaleMass(x,y,s,load){
  return g(x,y,
    panel(-25,-22,50,15,steel)+panel(-55,-29,110,9,zinc)+load+
    meter(-59,-11,118,44,s)+panel(-47,32,14,6,graphite)+panel(33,32,14,6,graphite))
}
function layered(x,y,w,h,top,bottom,fraction=.5){
 const height=h*.79*fraction
 return vessel(x,y,w,h,.8,top,r(3,h-3-height,w-6,height,bottom)+l(4,h-3-height,w-4,h-3-height,gray,1.4),false)
}
function nitrousOxide(x,y){
 return g(x,y,atom(-40,0,'N','azure',16)+atom(40,0,'O','rose',16)+
    atom(0,0,'N','azure',16))
}
function writingBrush(x=0,y=0,a=29,k=1){
 return g(x,y,
    panel(-4,-36,8,46,'sand')+r(-3,-32,2,30,'#f4c780')+panel(-5,3,10,8,graphite)+r(-3,7,6,2,honey)+
    p('M-4 11H4L6 24L0 35L-6 23Z',edge,1.55,'#ffffee')+
    f('M-6 20H-2V24H2V18H5V24L0 35L-6 25Z',graphite[1]),a,k)
}
function inkStick(x=0,y=0,a=-15,k=1){
 return g(x,y,panel(-13,-31,26,62,graphite)+r(-9,-28,18,54,graphite[0])+
    rep(2,j=>r(-8,j?-27:23,16,3,honey))+
    rep(3,j=>g(0,-14+13*j,f('M0 -5L6 0L0 5L-6 0Z',sun)+r(-2,-2,4,4,amber[3]))),a,k)
}
function xuanPaper(x=0,y=0,a=13,k=1){
 return g(x,y,rep(3,j=>chip(-19-2*j,-22-2*j,46,52,j===2?'#fffced':j?'#f2e1bc':'#d8b78f',2))+
    panel(-24,-27,47,5,'sand')+panel(-24,22,47,5,'sand')+r(11,10,7,7,brick)+
    p('M-17 7L-12 -4L-5 0L2 -13L9 -2L16 -5M-8 13H7M-3 16H3',edge,2),a,k)
}
function inkStone(){
 return panel(-28,-23,56,46,graphite)+chip(-23,-17,46,34,graphite[1],6)+
  p('M-18 -4L-15 -12H15L19 -4L16 5L-14 7Z','none',0,graphite[0])+
  r(-12,-10,11,3,graphite[3])+r(-18,11,34,3,graphite[2])
}
function pineLog(x,y,a=0,k=1){
 return g(x,y,panel(-37,-12,66,24,amber)+r(-32,-8,59,5,amber[3])+
     r(-26,2,45,3,amber[1])+ball(30,0,12,'sand')+
     o(30,0,7,amber[4],amber[1],1.4)+o(30,0,3,amber[3]),a,k)
}
function peroxide(x,y){
 return structure(x,y,[[-65,36,'H'],[-33,0,'O'],[33,0,'O'],[65,-36,'H']],[[0,1],[1,2],[2,3]])
}
function condenser(x,y,k=1){
 return g(x,y,
    chip(-75,-16,150,32,clear,5)+p('M-72 -16H72L75 -11V11L72 16H-72L-75 11V-11Z',glass,1.6)+
    r(-70,-13,140,26,colors.water)+
    p('M-57 -13V-37H-48V-13M47 13V37H56V13',glass,2,colors.water)+
    p('M-99 -5H98V5H-99Z',glass,1.6,white)+
    panel(-87,-9,13,18,pearl)+panel(75,-8,13,16,pearl)+r(-40,-12,100,3,white),10,k)
}
function motorcar(x=0,y=0,k=1){
 return g(x,y,tile(-55,-28,[
 '......oooooooooooo....','.....omddodddddddmo...','....omdwwodwdddwdwmo..','...omdwwmoddddddwddmo.',
 '..omddddmoddddddddddmo','oooaaaaaamaaaaaaaaamoo','olhhhhhhamhhhhhhhhhhao','olaaaammaammaaaamaaaao',
 'oaaoooaaaamaaaaoooaaao','oaoocooaaaaaaaoocooaao','oooocooooooooooocooooo','..ocwco.......ocwco...',
 '..oocoo.......oocoo...','...ooo.........ooo....'
 ],{o:graphite[0],w:white,d:'#87c2df',m:steel[1],c:zinc[2],a:'#d86338',h:'#f79258',l:sun},5),0,k)
}
function pageBook(){
 return g(0,0,
   panel(-24,-29,48,60,'slate')+r(-21,23,41,6,ivory)+r(-19,25,39,1,gray)+
   panel(-24,-32,48,55,'azure')+r(-21,-29,41,49,'#235074')+
   rep(5,j=>r(-24,-26+10*j,7,3,'#ebd7b2'))+
   r(0,-25,14,36,'#fff5dd')+rep(4,j=>r(3,-21+7*j,8-j%2*2,4,edge)),
   -8)
}
function sodaTower(x=0,y=0,k=1){
 return g(x,y,rep(2,j=>{
    const u=-23+26*j
    return panel(u,-28+10*j,21,52-10*j,steel)+
      panel(u-1,-29+10*j,23,7,pearl)+
      rep(3,n=>r(u+2,-11+n*11,17,4,j?honey:mint))+
      r(u+4,-20+j*10,2,40-j*10,white)
 })+p('M-14 -27V-33H16V-18',graphite[1],5)+panel(-30,23,60,7,graphite),0,k)
}
function crucible(){
 return p('M-26 -18H26L18 18L11 24H-11L-18 18Z',edge,1.8,pearl[4])+
    f('M12 -13H24L16 17L10 22H-4L10 16Z',pearl[2])+
    chip(-29,-22,58,8,white,3)+p('M-29 -18V-22H29V-17L26 -14H-26Z',edge,1.9,pearl[3])+
    r(-21,-20,42,3,pearl[1])+r(-24,-10,4,11,white)
}
function stoneMill(){
 return g(0,0,panel(-31,13,62,13,amber)+
    panel(-29,0,58,14,zinc)+panel(-28,-15,56,14,steel)+
    rep(6,j=>r(-23+8*j,3,3,6,zinc[4]))+
    panel(-3,-28,6,15,amber)+panel(12,-21,19,7,'sand')+
    r(-18,-13,10,4,steel[1]),0,.99)
}
function clayVat(x=0,y=0,k=1){
 return g(x,y,
    p('M-24 -22H24V-12L29 -4V14L18 28H-18L-29 14V-4L-24 -12Z',amber[0],1.7,amber[2])+
    f('M11 -19H23V-9L28 -3V13L17 26H-6L11 14Z',amber[1])+
    r(-24,-2,47,5,'#ca7d4c')+r(-19,8,38,3,'#b96c45')+
    r(-19,-9,5,17,'#ec9b63')+panel(-28,-28,56,10,amber)+r(-23,-25,46,4,amber[0]),0,k)
}
function waterDam(x,y,k=1){
 return g(x,y,chip(0,0,331,130,'#c6e5eb',4)+
    f('M0 59H21V48H35V32H56V43H68V56H91V35H112V23H143V34H158V47H200V51H228V32H261V48H273V31H296V24H316V29H331V85H0Z','#6b9693')+
    f('M0 62H27V53H75V65H107V44H139V40H160V48H215V62H240V43H266V65H289V55H310V42H331V96H0Z','#477778')+
    r(0,73,331,57,'#3b819f')+
    rep(42,j=>r(5+((j*89.6)%300),78+(j*23.8)%46,6+8*(j%2),2,j%2?'#69b8c9':'#84c8e0'))+
    panel(53,33,226,77,pearl)+
    rep(4,j=>{
       const x=69+52*j
       return panel(x,51,37,58,steel)+
        rep(4,u=>r(x+6,56+10*u,25,4,steel[1]))+
        r(x+5,98,27,15,'#67b3c7')+
        rep(5,u=>r(x+5+5*u,99,3,u%2?21:15,'#c7f1f1'))+
        r(x-4,112,42,6,'#dbf2ef')+
        panel(x,29,39,13,graphite)+
        panel(x+11,14,17,17,'clay')+r(x+15,18,8,7,sun)
    })+panel(46,42,239,8,steel)+
    rep(14,j=>r(56+16*j,34,3,10,ink))+r(53,32,223,3,ink)+
    panel(18,61,35,45,'slate')+panel(279,62,37,47,'slate')+
    each([23,284],a=>rep(3,j=>r(a+9*j,68,6,12,'#bdddec'))),0,k)
}
function surfactant(x,y,angle=0,k=1){
 return g(x,y,p('M0 0V6L-5 11L4 16L-4 22L4 28L-3 33V37',amber[1],3.6)+
    ball(0,0,9,'azure'),angle,k)
}
function junVase(x=0,y=0,k=1){
 const sh={'o':'#34364f','p':'#463863','l':'#815788','m':'#995879','b':'#367a96','c':'#63a9c0','h':'#93d6ce','w':'#fde7cb','a':'#882d38','v':'#bb5356'}
 return g(x,y,tile(-25,-34,[
   '..oooooooooo..','..ohhcccccco..','...ohhcccbo...','...ohhccbbo...','...ocbcpbbo...',
   '..ohccllpbbo..','.owhhcmmlpbbo.','owhccmvamllpbo','ohcclmvaaalpbo','occlmvaaaamppo',
   'obccmvaammllpo','obcbmlmmllpppo','.obcbplllpppo.','..obbclplppo..','...oobbbbpo...',
   '...oooooooo...','...olllllpo...','...oooooooo...'
 ],sh,3.7),0,k)
}
function openDuct(d,w=10){
 return (p(d,glass,w)+p(d,white,w-4)).replaceAll('stroke-linecap="round"','stroke-linecap="butt"')
}
function washFlask(x,y,col='water',color=white,extra=''){
 return g(x,y,
   p('M-25 -105V-94L-40 -86V-5L-35 0H35L40 -5V-86L25 -94V-105Z',glass,2,clear)+
   r(-38,-51,76,46,colors[col]||col)+r(-34,-50,68,1.5,shade)+
   r(-31,-77,4,61,white)+r(32,-65,3,55,rim)+
   panel(-29,-116,58,17,'sand')+
   openDuct('M-63 -136H-13V-28M12 -82V-136H66',8)+
   (color?sediment(-31,-4,65,11,color,gray):'')+extra)
}
function kelp(x=0,y=0,k=1){
 return g(x,y,rep(3,j=>g((j-1)*10,29,
   p('M0 0L-7 -16L-4 -31L-12 -49L-3 -64L7 -56L8 -42L4 -33L12 -20L4 -7Z',orchard[0],1.5,orchard[j===1?2:3])+
   p('M0 -6L1 -21L-1 -28L3 -41L-5 -54',orchard[1],1.9),(j-1)*13,j===1?1:.8)),0,k)
}
function castingMould(){
 return panel(-31,-15,62,34,steel)+panel(-27,-20,54,31,graphite)+
      r(-20,-14,40,18,orange)+r(-12,-13,30,11,sun)+
      rep(4,j=>dot(-22+j*15,15,2,steel[1]))+r(13,-32,6,27,honey)
}
function cladPlate(x=0,y=0,k=1){
 return g(x,y,
    p('M-31 -5L6 -21L33 -9V5L-5 22L-31 10Z',ink,1.5,steel[1])+
    f('M-29 -2L-5 8V20L-29 9Z',steel[3])+
    p('M-31 -5L6 -21L33 -9L-5 8Z',ink,1,zinc[4])+
    p('M-19 -9L5 0M-13 -11L11 -3',white,2.1)+p('M-30 0L-5 12L32 -4',zinc[5],2),0,k)
}
function watchGlass(x=0,y=0,k=1){
 return g(x,y,
    p('M-35 -6Q0 22 35 -6Q0 -14 -35 -6Z',glass,2.3,colors.water)+
    p('M-34 -6Q0 -1 34 -6',rim,3.2)+
    l(-16,-6,9,-7,white,2.4),0,k)
}
function fibers(x=0,y=0,k=1){
 return g(x,y,
   each([[-30,'#a64f52'],[-11,blue],[11,'#426a76'],[30,pine]],([z,c])=>
      p(`M-9 0Q4 -1 18 ${z-1}H29`,c,3.6)+ball(29,z-1,4,pearl))+
   panel(-31,-13,27,26,graphite)+r(-27,-10,18,4,steel[4])+panel(-10,-11,9,22,steel),0,k)
}
function ironNail(x=0,y=0,a=-18,rusted=false){
 return g(x,y,p('M-5 -24V18L0 32L5 18V-24Z',edge,1.6,zinc[2])+
    r(-4,-23,3,39,zinc[4])+panel(-14,-28,28,9,zinc)+
    (rusted?rep(6,j=>ball(3*Math.sin(j*3),-16+7*j,3.2,ore)):''),a)
}
function sugarBlocks(x=0,y=0,k=1){
 return g(x,y,cube(-13,12,.79)+cube(13,6,.79)+cube(0,-13,.79)+rep(12,j=>r((j*9)%41-20,10+j%3*5,2.5,2.5,white)),0,k)
}
function apple(x=0,y=0,k=1){
 return g(x,y,tile(-30,-34,[
  '.........oo....','...oooo.oo.....','...ogghoo......','....oggto......',
  '..oooootooooo..','.orrrrroorrrro.','orhhrrrrrrrraao','orhwrrrrrrrraao',
  'orwwrrrrrrraaao','orrrrrrrrrraaao','orrrrrrrrraaado','.orrrrrrrraaao.',
  '.orrrrrrraaado.','..orraaaaaado..','...oaaaodddo...','....ooo.ooo....'
 ],{o:'#523028',t:amber[2],g:orchard[3],h:'#ffac7b',r:'#e94241',w:white,a:'#c72b3c',d:'#8f2342'},4),0,k)
}
function electricUnit(x,y,w=98,h=62,conducting=true){
 return g(x,y,
    p(`M${-w*.29} ${-h-9}V${-h-34}H${w*.29}V${-h-9}`,edge,3)+
    panel(-18,-h-46,36,25,graphite)+t(-9,-h-28,'−',white,15)+t(9,-h-28,'+',white,15)+
    electrodes(0,0,w,h,conducting?'water':'#f3c481'))
}
function passivation(x,y,w=112,h=59){
 return panel(x-w/2,y-h/2,w,h,steel)+
    rep(Math.floor(w/11),j=>g(x-w/2+7+j*11,y-h/2+6,
       rep(3,k=>ball(0,k*13+5,6,zinc))))+
    r(x-w/2-2,y-h/2-5,w+4,7,edge)+
    r(x-w/2,y-h/2-4,w,3,mint)
}
function hclModel(x,y,k=1){
 return g(x,y,l(-13,0,8,0,edge,2.5)+ball(-15,0,9,pearl)+ball(8,0,16,'jade'),0,k)
}
function titration(x=0,y=0,k=1){
 return g(x,y,burette(0,-83,78,.21,true)+conical(0,85)+
    p('M-5 -82V-23M5 -82V-23M0 -21V-5',glass,2.25)+l(0,-69,0,-28,sea,4),0,k)
}
function wheat(x=0,y=0,k=1){
 return g(x,y,l(0,-24,2,34,orchard[2],4)+
   p('M2 32L-20 17L-22 6L-5 16Z',orchard[1],1.5,orchard[3])+
   each([-1,1],d=>rep(4,j=>
      l(0,-13+j*8,17*d,-32+j*8,amber[2],1.6)+ball(d*6,-19+j*8,6,'ochre')))+
   ball(0,-27,6,'ochre'),0,k)
}
const indigoFiber=['#162c47','#1c327c','#30499d','#536bb7','#6389ce','#c1d6ff']
function cottonPlug(x=0,y=0,reacted=false,k=1){
 return g(x,y,
    rep(10,j=>ball(...xy(0,0,j%2?12:16,j*36),10+j%3,reacted?indigoFiber:pearl))+
    ball(0,0,12,reacted?indigoFiber:pearl),0,k)
}
function cylinderReading(x=0,y=0,k=1,tilted=false){
 return g(x,y,
    p('M-18 -52V47H18V-52H-21',glass,2,clear)+
    f('M-16 -8Q0 0 16 -8V44H-16Z',colors.water)+
    p('M-16 -8Q0 0 16 -8',teal,2)+r(-13,-47,3,87,white)+
    rep(19,j=>r(j%5?9:4,-44+j*4.6,j%5?7:12,1.3,glass))+
    panel(-26,45,52,9,steel)+
    (tilted?
      dash(-91,-4,0,-4,pine)+p('M-126 -4Q-112 -20 -97 -4Q-112 12 -126 -4Z',ink,1.8,white)+dot(-109,-4,5,ink):''),0,k)
}

function iceSheet(x,y,k=1){
 // Thickness exaggerated to make the liquid/solid interface visible.
 return g(x,y,p('M-120 -12L-55 -53H118V13L54 54H-120Z',glass,2,ice)+
    f('M-119 -10H55V52H-119Z','#a7d6e9')+
    f('M56 -10L117 -52V12L56 52Z','#79b6d4')+
    p('M-120 -11L-55 -53H118L55 -11Z',glass,1.8,'#d5f3fa')+
    p('M-120 -12V1H54L118 -39V-52L55 -11Z',glass,1.6,'#5bd1df')+
    r(-113,-8,158,4,'#95f4f3')+
    rep(7,j=>p(`M${-80+24*j} -23l20 -15`,white,2.7))+
    snowflake(-84,28,16,white)+snowflake(22,20,11,white)+
    p('M-36 4L-20 21L-31 31L-14 52M-20 21L0 12',white,2),0,k)
}
function molecularCounts(items,y=61,step=50){
 return each(items,([icon,s,v],j)=>{
    const q=y+j*step
    return g(39,q,icon,0,.61)+t(146,q+5,s,ink)+t(287,q+5,v,edge,13)
 })
}
function protonsNucleus(x,y,protons,neutrons=0,k=1){
 // A counting aid rather than a model of nuclear geometry. One orange
 // sphere for each proton, one blue sphere for each neutron.
 const size=Math.max(protons,neutrons)
 return g(x,y,each([protons,neutrons],(n,j)=>
   rep(n,i=>ball((i-(size-1)/2)*20,neutrons?(j?11:-11):0,10,j?'azure':'ochre'))),0,k)
}
function pairMolecule(x,y,pal='azure',R=10){
 return ball(x-R*.94,y,R,pal)+ball(x+R*.94,y,R,pal)
}
{
 examFigure('C2022-上海-16','冰面液态水层的面积、厚度和密度',i=>{
    if(!i)return mid(23,'求冰面上一层液态水的分子数')+
      iceSheet(140,130,.98)+
      label(134,100,'200 m²',ink,16)+
      dim(268,79,268,92,blue)+t(299,113,'10⁻⁷ m',blue,15)+
      mid(220,'ρ(水) = 1 g/cm³',ink,16)+
      note(258,'蓝色薄层为液态水，厚度已放大')
    if(i===1)return mid(23,'把面积与厚度相乘，先求薄层体积')+
       mid(64,'V = 200 × 10⁻⁷ m³ = 2 × 10⁻⁵ m³',ink,16)+
       cube(82,138,1.48,pearl)+t(82,197,'1 m³',edge)+
       arrow(131,140,207,140,edge)+t(170,119,'× 10⁶',edge)+
       pad(268,145,'10⁶ cm³',106,pine)+
       band(239,'V = 2 × 10⁻⁵ × 10⁶ cm³ = 20 cm³')
    return mid(23,'从水的质量换算到水分子个数')+
       table(23,55,314,[['质量','20 × 1 = 20 g'],['摩尔质量','18 g/mol'],['物质的量','20 ÷ 18 = 10/9 mol']],2)+
       each([74,179,284],x=>h2o(x,178,13))+
       band(239,'N ≈ (10/9) × 6.02 × 10²³ ≈ 6.69 × 10²³')
 },[['立方米和立方厘米相差六个数量级',raw`厚度已用米表示，先算体积 $V=Sh$。由 $1\ \mathrm{m}=100\ \mathrm{cm}$，得到 $1\ \mathrm{m^3}=100^3\ \mathrm{cm^3}$。换算后液态水的体积为 $20\ \mathrm{cm^3}$。`],['把单位一路约掉',raw`密度乘体积得到质量 $m=20\ \mathrm{g}$，除以摩尔质量后得到 $n=\frac{10}{9}\ \mathrm{mol}$。再乘阿伏加德罗常数得到水分子数，不能按氢、氧原子个数来算。`]],277)
 examFigure('C2022-河北-4','四组物质的质量与反应后需要统计的粒子',i=>{
   if(!i)return mid(23,'每行都与 0.1 mol 目标粒子比较')+
      molecularCounts([[saltSample(paleYellow),'3.9 g Na₂O₂','转移的电子'],
        [cube(0,0,1,zinc),'1.2 g Mg','转移的电子'],
        [cladPlate(),'2.7 g Al','H₂ 分子'],
        [crystalGroup(),'6.0 g SiO₂','SiO₃²⁻ 离子']],67,52)
   if(i===1)return mid(23,'先比较四份试样各有多少摩尔')+
      table(16,49,328,[['Na₂O₂','3.9 ÷ 78 = 0.050 mol'],['Mg','1.2 ÷ 24 = 0.050 mol'],['Al','2.7 ÷ 27 = 0.100 mol'],['SiO₂','6.0 ÷ 60 = 0.100 mol']])+
      note(198,'铝在碱液中反应，2 mol Al 对应 3 mol H₂')+
      note(237,'水中硅酸根的水解也会影响计数')
   return mid(23,'镁在空气中燃烧的两种产物')+
      pad(180,66,'Mg  0 价',131)+
      arrow(141,85,89,119,edge)+arrow(219,85,270,119,edge)+
      pad(88,147,'MgO 中为 +2 价',143,pine)+pad(270,147,'Mg₃N₂ 中为 +2 价',151,pine)+
      atom(92,196,'Mg',zinc,17)+arrow(124,196,171,196,brick)+eRow(194,196,2,26)+t(276,201,'失 2e⁻',brick)+
      band(253,'转移电子 0.050 × 2 mol = 0.10 mol')
 },[['先把四份试样换算为物质的量',raw`过氧化钠与水反应时每摩尔转移 $1\ \mathrm{mol}$ 电子。铝与足量氢氧化钠溶液反应可产生 $0.15\ \mathrm{mol}$ 氢气。硅元素总量已知，不代表所有硅都以 $\ce{SiO3^2-}$ 存在。`],['两条产物路线的电子数可以合并',raw`氧化镁与氮化镁中的镁均为 $+2$ 价。每个镁原子都失去两个电子，因此无需知道两种产物的比例，转移电子数为 $0.10N_\mathrm{A}$。`]],276)
}


function methanolModel(x=0,y=0,k=1){
 return g(x,y,
   l(-10,0,19,0,edge,3)+ball(-17,-18,8,pearl)+ball(-24,11,8,pearl)+
   ball(-10,0,14,graphite)+ball(-5,17,9,pearl)+ball(16,0,12,'rose')+ball(25,-13,7,pearl),0,k)
}
{
 examFigure('C2022-浙江（1月）-12','氢氧根、质子、电子与碳氢键的计数依据',i=>{
    if(!i)return mid(23,'给出的四组条件各能算出什么？')+
       molecularCounts([[vessel(0,27,56,56,.79),'1 L Ba(OH)₂ 溶液','OH⁻'],
         [h2o(0,0,15),'1.8 g D₂O','质子'],
         [grains(14,graphite),'8.7 g MnO₂','转移的电子'],
         [methanolModel(),'32 g CH₃OH','C—H 键']],61,47)+
       note(257,'原卷中 Ba(OH)₂ 溶液为 25 ℃，pH = 12')
    if(i===1)return mid(23,'pH 与离子浓度的关系')+
       pad(70,73,'pH = 12',102)+arrow(127,68,164,68,edge)+pad(256,73,'c(H⁺) = 10⁻¹² mol/L',167,pine)+
       mid(120,'25 ℃ 时 c(H⁺) · c(OH⁻) = 10⁻¹⁴ (mol/L)²',edge)+
       mid(164,'c(OH⁻) = 10⁻² mol/L',ink,17)+
       band(225,'按 pH 得到的已经是 OH⁻ 的浓度')
    return mid(23,'浓度乘体积，直接给出 OH⁻ 的物质的量')+
       solution(84,154,'1 L',108,91)+
       t(249,74,'0.010 mol/L',ink,16)+
       t(249,113,'× 1 L',edge,15)+l(181,126,319,126,edge,1.6)+
       t(249,153,'0.010 mol',pine,17)+
       note(205,'若从 Ba(OH)₂ 的物质的量出发，才要考虑 2 倍')+
       band(253,'从 c(OH⁻) 出发，不能再乘 2',brick,warm)
 },[['用水的离子积换算',raw`在 $25\,^\circ\mathrm{C}$，$\mathrm{pH}=12$ 对应 $c(\ce{H+})=10^{-12}\ \mathrm{mol/L}$。由水的离子积可知，$c(\ce{OH^-})=10^{-2}\ \mathrm{mol/L}$。`],['区分溶质浓度与氢氧根浓度',raw`直接用氢氧根的浓度乘以 $1\ \mathrm L$，得到 $0.010\ \mathrm{mol}$，数目为 $0.010N_\mathrm{A}$。另注意重水中每个氘原子只有一个质子，甲醇分子中的四个氢也只有三个直接连在碳上。`]],279)
 examFigure('C2022-浙江（6月）-12','酸式盐、混合烃、甲烷和反应后碘化氢的计数',i=>{
   if(!i)return mid(23,'所给数据能否确定各类粒子的数目？')+
     molecularCounts([[crystalGroup(),'12 g NaHSO₄','阳离子'],
       [gasCylinder(.83),'11.2 L 混合烃','C—H 键'],
       [methane(),'8 g CH₄','中子'],
       [pairMolecule(0,0,purpleI,14),'H₂ 与 I₂ 反应','HI 分子']],70,52)
   if(i===1)return mid(23,'先检查物质形态和题目条件')+
      ionPair(180,72,'Na⁺','HSO₄⁻',87)+
      mid(114,'晶体 NaHSO₄ 中只有一种阳离子 Na⁺',ink,15)+
      pad(85,168,'混合气体',126)+t(240,168,'未给出温度、压强',edge)+
      pad(85,222,'H₂ + I₂ ⇌ 2HI',134)+t(240,222,'反应有一定限度',edge)
   if(i===2)return mid(23,'按常用核素 ¹²C 和 ¹H，数一个甲烷分子')+
      methane(70,111,1.34)+t(70,181,'CH₄',ink,15)+
      protonsNucleus(245,82,6,6,.87)+t(244,132,'¹²C 含 6 个中子',edge)+
      protonsNucleus(246,168,1,0,.87)+t(244,204,'¹H 含 0 个中子',edge)+
      ball(99,245,8,'ochre')+t(136,250,'质子',edge)+ball(215,245,8,'azure')+t(252,250,'中子',edge)
   return mid(23,'每摩尔甲烷含 6 mol 中子')+
       table(22,55,316,[['甲烷的质量','8 g'],['摩尔质量','16 g/mol'],['甲烷的物质的量','0.50 mol']],2)+
       rep(6,j=>ball(84+j*38,182,12,'azure'))+
       band(245,'中子的物质的量为 0.50 × 6 mol = 3 mol')
 },[['区分晶体和气体的计数条件',raw`$\ce{NaHSO4}$ 晶体中阳离子只有 $\ce{Na+}$，$12\ \mathrm{g}$ 中阳离子为 $0.10\ \mathrm{mol}$。混合气体没有给出温度和压强。氢气与碘单质的反应可逆，不能按完全转化求产物数目。`],['把质子数和中子数分开数',raw`按题中常用核素计算。一个 $\ce{^{12}C}$ 原子的中子数是 $12-6=6$，一个 $\ce{^{1}H}$ 原子的中子数为 $1-1=0$。甲烷所含中子均来自碳。图中粒子分行排放便于计数。`],['由分子数换算为中子数',raw`$8\ \mathrm g$ 甲烷为 $0.50\ \mathrm{mol}$，含 $0.50N_\mathrm{A}$ 个分子。每个分子含六个中子，因此中子总数是 $3N_\mathrm{A}$。`]],276)


 examFigure('C2022-福建-3','电化学制氨的总反应与分子计数',i=>{
    if(!i)return mid(23,'常温常压下，催化剂作用并通电')+
       each([[121,67,2,pairMolecule(0,0)],[121,124,6,h2o(0,0,8)],[121,181,4,ammonia(0,0,.52)],[121,238,3,pairMolecule(0,0,'rose')]],([x,y,n,b],j)=>
         t(67,y+5,['2N₂','6H₂O','4NH₃','3O₂'][j],ink,15)+rep(n,q=>g(x+q*(n===6?38:51),y,b)))+
       dash(25,151,336,151,gray)+t(298,68,'反应物',edge,13)+t(298,242,'生成物',edge,13)
    if(i===1)return mid(23,'先看氮元素在反应中的价态变化')+
       redoxPath(23,80,'N₂','2NH₃','0 → −3',blue)+
       eRow(102,127,6,31)+mid(172,'1 mol N₂ 得到 6 mol 电子',ink,16)+
       band(222,'氮被还原，应该数得到的电子')
    return mid(23,'用已折算为标准状况的氮气体积')+
       mid(68,'11.2 L ÷ (22.4 L/mol) = 0.50 mol',ink,16)+
       each([[2,'N₂','0.50 mol','azure'],[3,'O₂','0.75 mol','rose']],([n,s,v,c],j)=>{
           const y=124+j*57
           return t(49,y+5,s,ink,15)+rep(n,q=>pairMolecule(98+q*48,y,c,10))+pad(280,y+5,v,116,j?pine:ink)
       })+
       band(242,'n(O₂) = 0.50 × 3/2 mol = 0.75 mol')
 },[['区分电子转移的方向',raw`每个氮原子的化合价从 $0$ 降到 $-3$，消耗 $1\ \mathrm{mol}$ 氮气需得到 $6\ \mathrm{mol}$ 电子。还要注意一个水分子有两对孤电子，仅有氨水浓度、没有体积时不能确定分子总数。`],['用氮气和氧气的计量关系',raw`反应条件是常温常压，但题中氮气体积已折算为标准状况。$n(\ce{N2})=0.50\ \mathrm{mol}$。由总反应可知，每消耗两份氮气生成三份氧气，生成氧气分子数为 $0.75N_\mathrm{A}$。`]],275)
}


function ammoniaBonds(x,y){
 // Projected pyramidal molecule. The three bonds radiate towards the
 // corners of the triangle formed by the hydrogen atoms.
 return g(x,y,each([[-39,17],[39,17],[0,44]],([a,b])=>
      l(0,0,a,b,brick,3.4)+atom(a,b,'H',pearl,12))+
      atom(0,0,'N','azure')+dot(-5,-24,2.1,edge)+dot(5,-24,2.1,edge))
}
function splitIons(x,y,na=true){
 return g(x,y,na?
    atom(-83,0,'Na⁺',zinc,20)+pair(0,0,'O','rose',16)+
     p('M-31 -25H-39V25H-31M31 -25H39V25H31',edge,2)+
     t(49,-18,'2−',ink,14)+atom(89,0,'Na⁺',zinc,20):
    atom(-83,0,'H⁻',pearl,17)+atom(0,0,'Ca²⁺','ochre',24)+atom(89,0,'H⁻',pearl,17))
}
function nh4(x=0,y=0,k=1){
 return g(x,y,l(-21,-21,21,21,edge,3)+l(-21,21,21,-21,edge,3)+
      ball(-21,-21,10,pearl)+ball(21,21,10,pearl)+ball(0,0,16,'azure')+
      ball(-21,21,11,pearl)+ball(21,-21,11,pearl),0,k)
}
{
 examFigure('C2022-重庆-5','氨的合成与氧化中的四种计数条件',i=>{
    if(!i)return mid(23,'分清反应物的消耗量和产物的生成量')+
      molecularCounts([[pairMolecule(0,0,'azure',14),'消耗 14 g N₂','NH₃ 分子'],
        [pairMolecule(0,0,pearl,14),'消耗 1 mol H₂','N—H 键'],
        [ammonia(),'生成 22.4 L NH₃','转移电子'],
        [monoNitrogen(0,0,14),'1 mol NH₃ 氧化为 NO','消耗 O₂']],67,51)+
      note(259,'第三行氨气体积按标准状况计')
    if(i===1)return mid(23,'由合成氨的计量关系数新形成的键')+
      rep(3,j=>pairMolecule(115+65*j,67,pearl,11))+
      t(48,72,'3H₂',ink,15)+t(313,72,'6 个氢',edge,13)+
      arrow(180,96,180,122,edge)+t(215,115,'与 N₂',edge,13)+
      ammoniaBonds(101,165)+ammoniaBonds(260,165)+
      band(253,'生成两个 NH₃ 分子，共形成 6 个 N—H 键')
    return mid(23,'将消耗的氢气换成 1 mol')+
       each([['消耗 H₂','3 mol','1 mol'],['生成 NH₃','2 mol','2/3 mol'],['形成 N—H 键','6 mol','2 mol']],([a,b,d],j)=>{
         const y=75+j*56
         return t(74,y,a,edge)+pad(170,y,b,73)+arrow(216,y-5,251,y-5,edge)+
           t(232,y-14,'÷ 3',edge,13)+pad(305,y,d,83,j===2?pine:ink)
       })+
       band(245,'给的是已消耗的量，不必再乘转化率')
 },[['按氢原子守恒数键',raw`合成氨的计量关系为 $\ce{N2 + 3H2 <=> 2NH3}$。每个氨分子有三条氮氢键。三分子氢气所含的六个氢原子，在反应中分别形成一条氮氢键。`],['由消耗量直接换算',raw`“消耗 $1\ \mathrm{mol}$ 氢气”已给出实际参加反应的量。按 $3:6$ 换算得到 $2\ \mathrm{mol}$ 氮氢键，即 $2N_\mathrm A$ 条。若题目改给投料量，还要考虑反应限度。`]],281)
 examFigure('C2023-北京-12','过氧化钠、氢化钙与水反应时的离子和电子计数',i=>{
   if(!i)return mid(23,'两种离子化合物与水反应')+
      each([['2Na₂O₂ + 2H₂O','4NaOH + O₂↑'],['CaH₂ + 2H₂O','Ca(OH)₂ + 2H₂↑']],([a,b],j)=>{
         const y=78+j*63
         return t(84,y,a,ink,15)+arrow(153,y-5,189,y-5,edge)+t(271,y,b,ink,15)
      })+
      ionStrip(184,['键型','变价','离子比','电子数'])+
      note(255,'比较放气时要先确定按什么量折算')
   if(i===1)return mid(23,'过氧根要作为一个阴离子来数')+
     splitIons(180,76)+t(180,135,'Na₂O₂ 含一个 O₂²⁻ 和两个 Na⁺',edge)+
     splitIons(180,188,false)+t(180,238,'CaH₂ 含两个 H⁻ 和一个 Ca²⁺',edge)+
     note(267,'只示意一个化学式单位中的离子组成')
   if(i===2)return mid(23,'按阴离子在前、阳离子在后的顺序')+
     t(152,71,'阴离子',plum)+t(272,71,'阳离子',blue)+
     each([['Na₂O₂',1,2],['CaH₂',2,1]],([s,m,n],j)=>{
        const y=116+62*j
        return t(61,y+5,s,ink,16)+rep(m,k=>ball(152+(k-(m-1)/2)*32,y,14,'iris'))+
           t(212,y+5,'∶',ink,18)+rep(n,k=>ball(272+(k-(n-1)/2)*32,y,14,'azure'))
     })+
     band(243,'阴、阳离子个数比分别为 1∶2 和 2∶1')
   return mid(23,'统一到转移 2 mol 电子的情形')+
      each([['2 mol Na₂O₂','1 mol O₂',1,'rose'],['1 mol CaH₂','2 mol H₂',2,pearl]],([s,a,n,c],j)=>{
          const y=88+85*j
          return t(73,y,s,ink,15)+arrow(134,y-5,198,y-5,edge)+t(166,y-18,'与水',edge,13)+
             rep(n,q=>pairMolecule(272+(q-(n-1)/2)*55,y-14,c,12))+t(272,y+26,a,ink)
      })+
      band(252,'转移电子数相同，产生的气体量不同',brick,warm)
 },[['按微粒的整体计数','过氧化钠中的过氧根内部有氧氧单键，整个过氧根只算一个阴离子。氢化钙中的两个氢负离子各是一个阴离子，并没有形成氢分子。'],['电荷数和离子个数分开看','过氧根带两个单位负电荷，与两个钠离子的正电荷平衡。一个钙离子带两个单位正电荷，配两个氢负离子。按阴、阳离子的顺序，两种化合物的个数比恰好相反。'],['再验算放气的计量关系',raw`两摩尔过氧化钠中，部分氧由 $-1$ 价升至 $0$ 价，放出一摩尔氧气并转移两摩尔电子。一摩尔氢化钙含两摩尔氢负离子，反应时也转移两摩尔电子，却得到两摩尔氢气。`]],288)
}


 // Objects are centered at (0,0), within ±37 units. Hues of solutions
 // are specified only for observations. A neutral fill denotes the vessel.
 const liquid={天:'#98c7ee',无:'water',水:'water',黄:'ferric',绿:'ferrous',蓝:'cu',紫:'perm',浅:'pink',红:'#c63b3b',橙:'#e88a31',碘:'#323f86',靛:'#673a9b',铬:'#efd745',淡:'#f8f2b5',锰:'#258654',粉:'#ec84b0',溴:'#bd6636',氯:'chlorine',石:'litmus',茶:'#8c6744'}
 const solid={白:white,浅:paleYellow[3],黄:'#f8e387',红:rustSed,蓝:'#57a4db',黑:darkSalt,褐:'#8b4a34',绿:'#8ba68c',灰:'#829197',紫:'#7f56a7'}
 const paint={橙:amber,白:pearl,黄:sulfur,浅:paleYellow,蓝:['#225484','#306c9a','#5196c6','#92cbde','#c9edfc',white],黑:graphite,红:ore,绿:greenSalt,铜:copper,灰:zinc,金:['#775220','#af8428','#d9a73e','#f9c85a','#ffe793','#fff8ce'],紫:purpleI,银:pearl}
 const labGlass=(a)=>liquid[a]||'water'
 const legend=s=>(s||'').replaceAll('_',' ')
 function funnel(x=0,y=0){
   return g(x,y,p('M-33 -35H33L4 -1V26L-4 32V-1Z',glass,2,clear)+
    p('M-24 -30H24L0 -4Z',gray,1.5,white)+sediment(-9,-15,19,10,'#968878',amber[2])+
    dot(-2,36,3,sea)+l(-28,-32,-4,-5,shade,2))
 }
 function reactor(){
   return panel(-28,-23,56,48,steel)+panel(-32,-27,64,8,zinc)+
      panel(-32,20,64,10,graphite)+r(-17,-16,34,32,ink)+
      flame(0,0,'#d6652b',.42)+panel(-25,-38,13,14,graphite)
 }
 function resin(){
   return panel(-16,-37,32,7,steel)+r(-12,-30,24,57,glass)+r(-10,-30,20,57,clear)+
     rep(20,j=>ball(-6+j%3*6,22-6*Math.floor(j/3),4,amber))+
     r(-7,-25,2,46,white)+panel(-16,25,32,7,steel)+r(-3,32,6,7,glass)
 }
 function vesselIcon(a,b,c){
   if(a==='山')return rep(4,j=>{
     const x=-31+j*16,h=[1,3,2,1][j]
     return panel(x,26-13*h-13,19,16+13*h,ore)+rep(h,jj=>r(x+1,22-13*jj,17,3,ore[2]))+
       panel(x-3,11-13*h,26,8,ore)+r(x+2,17-13*h,4,12+13*h,ore[4])
   })+rep(6,j=>panel(-32+j*10,23+Math.sin(j)*4,16,9,orchard))
   if(a==='表')return panel(-12,-35,24,70,amber)+o(0,0,26,white,steel[1],5)+
       rep(12,j=>l(...xy(0,0,17,j*30),...xy(0,0,21,j*30),steel[1],2))+
       p('M-9 -6L0 0L3 -16',edge,3.5)+dot(0,0,3,brick)
   if(a==='晷')return g(0,0,o(0,0,29,ivory,steel[2],4)+
       rep(12,j=>l(...xy(0,0,21,j*30),...xy(0,0,25,j*30),steel[1],2))+
       p('M-15 8L4 -20L9 4Z',edge,2,steel[3])+l(7,4,20,13,gray,3),21)
   if(a==='玉')return o(0,0,21,'none',edge,18)+o(0,0,21,'none','#c0dcc9',15)+
       rep(12,j=>dot(...xy(0,0,21,j*30),2,pine))
   if(a==='首')return o(0,11,19,'none',amber[1],6)+o(0,-10,22,amber[2],amber[0],3)+
       rep(2,j=>g(20*j-10,-11,panel(-7,-6,14,11,ore)+dot(0,0,4,graphite[0])))+
       panel(-7,-7,14,18,amber)
   if(a==='炬')return panel(-5,4,10,31,zinc)+p('M-13 -5H13L8 10H-8Z',edge,2,copper[3])+
       flame(0,-16,orange,.47)
   if(a==='链')return p('M-34 8L-15 -8L1 8L18 -8L34 8',steel[1],4)+rep(5,j=>ball(j*16-32,j%2?-8:8,7,graphite))
   if(a==='氘'){
     const k=Number(b)
     return rep(3,j=>ball(...xy(0,0,21,j*120+90),10,j<k?amber:pearl))+ball(0,0,13,'azure')
   }
   if(a==='茶')return p('M18 -15H28Q38 -13 31 -3Q25 8 17 5',edge,5)+
     p('M-28 -19H22L14 18H-19Z',edge,2,pearl[4])+panel(-20,16,35,6,zinc)+r(-25,-14,45,3,brick)+
     rep(5,j=>ball(...xy(-2,2,8,j*72),4,amber))+dot(-2,2,5,brick)
   if(a==='护')return panel(-33,-13,66,25,graphite)+
      rep(2,j=>g(j*34-17,0,panel(-14,-15,28,32,steel)+r(-11,-12,22,25,ice)+
       p('M-8 3L2 -7M-4 7L6 -3',white,3.2)))+r(-3,5,6,10,graphite[0])
   if(a==='眼')return p('M-34 0Q0 -37 34 0Q0 37 -34 0Z',edge,2,white)+ball(0,0,16,'azure')+
     dot(1,0,8,ink)+r(-5,-7,5,5,white)
   if(a==='冲')return p('M-33 -20H3V-4',edge,15)+p('M-33 -20H3V-4',zinc[3],10)+
      panel(-10,-37,24,7,steel)+r(-2,-32,7,10,steel[1])+
      rep(4,j=>p(`M${j*3-2} -1v10l${3*j-5} 20`,sea,2.2))
   if(a==='急')return p('M-14 -14V-26H14V-14',edge,6)+panel(-31,-17,62,43,steel)+
      r(-27,-14,54,36,fog)+r(-5,-9,10,26,teal)+r(-13,-1,26,10,teal)
   if(a==='警')return p('M0 -31L34 27H-34Z',edge,3,'#ffe391')+r(-3,-12,6,23,ink)+dot(0,18,3.5,ink)
   if(a==='废')return panel(-23,-24,46,54,steel)+panel(-19,-31,24,9,graphite)+
       r(-16,-15,32,32,ivory)+p('M0 -9L13 12H-13Z',edge,1.7,sun)+r(-2,-2,4,8,ink)
   if(a==='标')return p('M0 -33L33 0L0 33L-33 0Z',brick,3.4,white)+
      f('M-10 10Q-17 5 -8 -7L-5 -2Q1 -10 -1 -19Q8 -16 7 -6L11 -10Q17 2 10 10L5 10Q9 3 2 -3Q2 0 -3 4Q-5 8 -3 10Z',ink)+r(-13,13,26,3,ink)
   if(a==='灯')return p('M-8 -10L-25 16V29H25V16L8 -10Z',glass,2,clear)+
      f('M-15 6L-22 18V26H22V18L15 6Z',sea)+panel(-8,-16,16,10,pearl)+r(-2,-20,4,10,graphite[1])+
      (b==='燃'?flame(0,-25,orange,.35):'')
   if(a==='药')return tablet()
   if(a==='汞')return mercury()
   if(a==='暗')return panel(-19,-21,38,52,amber)+panel(-11,-33,22,14,amber)+panel(-14,-35,28,9,graphite)+
      r(-16,-17,32,43,'#75421e')+r(-12,-14,5,33,'#b87037')+r(-13,-7,26,18,ivory)+r(-8,1,16,3,ink)
   if(a==='广')return panel(-26,-24,52,53,pearl)+panel(-24,-33,48,11,graphite)+r(-22,-19,44,43,clear)+
      g(0,5,grains(16,paint[b]||pearl),0,.8)
   if(a==='植')return p('M0 31V-20',orchard[2],4)+rep(3,j=>g(0,11-15*j,p('M0 0Q1 -18 27 -16Q24 0 0 0Z',orchard[0],2,orchard[3]),j===1?180:0))
   if(a==='簧')return g(0,0,rep(5,j=>p(`M-21 ${j*12-24}Q0 ${j*12-42} 21 ${j*12-24}L-21 ${j*12-12}`,j%2?steel[1]:zinc[2],5)),12,.84)
   if(a==='轮')return o(0,0,23,'none',graphite[0],18)+o(0,0,21,'none',zinc[2],4)+
      rep(18,j=>g(0,0,r(-2,-34,4,8,graphite[1]),20*j))
   if(a==='绳')return g(0,0,rep(8,j=>g(0,-26+7*j,panel(-11,-5,22,9,'sand'),25)),43)
   if(a==='风')return panel(-4,-4,8,37,zinc)+rep(3,j=>g(0,-4,p('M-4 -7L-1 -33H2L5 -8L2 0H-2Z',edge,1.8,pearl[4]),j*120))+ball(0,-4,6,steel)
   if(a==='雷')return rep(4,j=>ball(-20+j*14,j%2?-11:-17,13,zinc))+
     p('M1 -6L-15 14H-3L-9 34L17 6H4L12 -6Z',amber[0],2,sun)
   if(a==='锥')return conical(0,35,labGlass(b))
   if(a==='双')return dimer(0,0,.98)
   if(a==='三')return ball(0,0,13,sulfur)+rep(3,j=>ball(...xy(0,0,24,120*j-90),11,'rose'))
   if(a==='剑')return g(0,0,p('M-8 -17L0 -37L8 -17V18H-8Z',edge,2,'#7c9a7c')+
      r(-2,-24,3,42,amber[4])+panel(-17,15,34,7,amber)+panel(-5,21,10,13,amber),42)
   if(a==='笺')return panel(-24,-31,48,62,pearl)+r(-21,-27,42,53,ivory)+
       rep(4,j=>l(-14,-15+j*9,13,-15+j*9,gray,1.4))
   if(a==='箔')return panel(-35,19,49,7,copper)+rep(5,j=>o(8,0,26-4*j,copper[j%3+1]))+
      o(8,0,9,ivory,copper[0],2)+p('M-8 -12L-1 -7M15 9L22 16',copper[4],4)
   if(a==='币')return g(0,0,p('M0 -38L10 -24L4 6H-6L-8 -27Z',edge,2,'#92a771')+
      r(-3,6,5,14,'#637f59')+o(0,26,8,'none','#637f59',4),30)
   if(a==='戈')return g(0,0,panel(-4,-31,8,67,amber)+
      p('M-14 -26L27 -24L4 -13V1H-5V-17H-14Z',edge,2,'#8ca572'),28)
   if(a==='屏')return panel(-31,-23,62,45,graphite)+r(-27,-19,54,37,ice)+
      r(-5,22,10,8,steel[1])+r(-18,29,36,4,steel[1])+rep(3,j=>r(-17,-9+j*9,33,3,gray))
   if(a==='砂')return g(0,0,grains(20,'sand'))
   if(a==='阳')return panel(-21,-32,42,63,copper)+panel(-22,-33,44,9,paint.金)+r(-15,-19,7,43,copper[4])
   if(a==='醇')return methanolModel()
   if(a==='磨')return stoneMill()
   if(a==='铸')return castingMould()
   if(a==='笑')return g(0,0,nitrousOxide(0,0),0,.62)
   if(a==='丝')return o(0,-8,25,'#fff2bd',amber[0],2)+panel(-12,15,24,20,steel)+
      p('M-6 13V-6L-12 -11H12L6 -6V13',ink,2.1)+
      p('M-12 -11L-8 -15L-4 -11L0 -15L4 -11L8 -15L12 -11',orange,2.7)+
      rep(3,j=>r(-10,18+5*j,20,2.2,zinc[4]))
   if(a==='测')return panel(-29,-27,37,52,steel)+r(-24,-21,27,19,white)+
      r(-21,-17,10,10,gray)+p('M7 -5C17 -31 30 -31 29 -2',edge,2)+panel(22,-7,12,30,steel)+
      r(25,22,6,13,clear)+dot(28,32,5,blue)
   if(a==='锅')return p('M-27 -7H27Q24 22 0 22Q-26 22 -27 -7Z',ink,2,graphite[1])+
      p('M-27 -7Q0 -32 27 -7Q0 18 -27 -7Z',ink,2,zinc[2])+p('M-27 -8H-36M27 -8H36',ink,6)
   if(a==='钻')return drill()+(b==='涂'?p('M-11 17L0 32L11 17',teal,3.2):'')
   if(a==='合')return rep(16,j=>ball(-23+j%4*16,-23+Math.floor(j/4)*16,8,[1,7,10].includes(j)?(paint[b]||steel):zinc))
   if(a==='斜')return g(0,0,tube(0,34,'water',68,21,.22),42)
   if(a==='车')return motorcar(0,-4,.61)
   if(a==='钝')return passivation(0,0,60,49)
   if(a==='皿')return watchGlass()
   if(a==='凝')return condenser(0,0,.35)
   if(a==='带')return kelp()
   if(a==='船')return ship()
   if(a==='钉')return ironNail()
   if(a==='木')return pineLog(0,0,-19,.84)
   if(a==='筒')return cylinderReading(0,0,.66)
   if(a==='坝')return waterDam(-35,-13,.21)
   if(a==='架')return p('M-28 -13H28L0 29Z',edge,2.5)+rep(3,j=>g(0,0,panel(-15,-17,30,9,ore),120*j))
   if(a==='冰')return panel(-24,-24,21,38,graphite)+panel(-22,-11,40,26,graphite)+
      panel(15,-2,15,17,graphite)+r(-28,11,59,6,steel[2])+
      p('M-19 16V25M18 16V25M-33 25H26L34 20',edge,5)+r(-29,24,57,2,white)+
      rep(3,j=>r(-12,-17+6*j,13,3,zinc[4]))
   if(a==='针')return rep(3,j=>g((j-1)*13,0,panel(-4,-30,8,22,amber)+r(-1,-8,2,39,steel[1])+
       rep(4,k=>r(-4,-26+5*k,8,1.6,amber[0])),15))
   if(a==='锣')return p('M-19 -18L0 -35L19 -18',brick,3)+
      rep(5,j=>o(0,4,30-6*j,paint.金[[0,2,3,2,1][j]]))+ball(0,4,9,paint.金)
   if(a==='盏')return panel(-13,16,26,9,pearl)+
      p('M-32 -15H32Q21 21 0 18Q-22 21 -32 -15Z',edge,2,pearl[3])+
      panel(-33,-18,66,8,paint.金)+rep(5,j=>ball(-19+j*9,-3,5,paint.金))
   if(a==='框')return panel(-30,-31,60,62,steel)+r(-23,-24,46,48,ice)+r(-3,-26,6,52,steel[1])+
      rep(2,j=>p(`M${-21+j*26} 14l13 -24m-13 10l8 -14`,white,2.4))
   if(a==='干')return p('M-35 -8H-15A17 17 0 0 1 16 -4H35V4H16A17 17 0 0 1 -15 8H-35',glass,2,clear)+
       (b?rep(7,j=>ball(...xy(0,0,j?10:0,j*60),4.5,pearl)):'')+r(-31,-4,16,2,white)
   if(a==='笛')return g(0,0,panel(-6,-35,12,70,amber)+rep(6,j=>dot(0,-24+9*j,2.5,ink)),39)
   if(a==='鼓')return panel(-27,-24,54,51,ore)+panel(-31,-27,62,9,'sand')+
      panel(-31,21,62,8,'sand')+rep(5,j=>dot(-20+10*j,-10,3,amber[4]))
   if(a==='移')return g(0,0,p('M-2 -36H2V-13L7 -7V8L2 13V35H-2V13L-7 8V-7L-2 -13Z',glass,1.8,clear)+
      r(-4,-24,8,2,brick)+r(-5,-5,10,13,sea),21)
   if(a==='蒸')return p('M-33 -11H32Q29 16 0 19Q-27 16 -33 -11Z',edge,2,pearl[4])+
      p('M-34 -11Q0 0 32 -11Q0 -17 -34 -11Z',glass,1.6,sea)+r(-18,3,26,3,white)
   if(a==='量')return p('M-5 -36V20H-2V34H2V20H5V-36',glass,1.6,clear)+
      r(-4,-16,8,34,sea)+rep(8,j=>r(-4,-31+5*j,j%3?5:8,1,edge))+
      panel(-13,13,26,6,pearl)+panel(7,11,7,10,steel)
   if(a==='称')return panel(-22,-14,44,39,pearl)+panel(-24,-20,48,9,steel)+
      r(-19,-10,38,32,clear)+g(0,11,grains(13,pearl),0,.65)
   if(a==='瓷'){
     const col=b==='青'?blue:b==='彩'?brick:'#abccce'
     return p('M-14 -32H14V-21Q12 -15 22 -8Q34 0 20 22L14 30H-14L-20 22Q-34 0 -22 -8Q-12 -15 -14 -21Z',edge,2,pearl[4])+
       p('M-23 -5Q-35 0 -18 25M12 -11Q35 8 14 24',pearl[3],4)+
       panel(-16,-32,32,8,pearl)+r(-14,-19,28,4,col)+r(-16,24,32,3,col)+
       rep(4,j=>g(-2,5,p('M0 0Q-12 -5 0 -12Q8 -4 0 0Z',col,2,b==='青'?sea:ivory),j*90))+
       dot(-2,4,4,col)
   }
   if(a==='饰')return o(0,0,24,'none',amber[0],8)+o(0,0,24,'none',paint.金[3],5)+
      rep(8,j=>ball(...xy(0,0,25,45*j),6,paint.金))
   if(a==='盒')return panel(-30,-18,60,40,pearl)+panel(-30,-24,60,13,zinc)+
      rep(4,j=>ball(-19+j*13,6,6,pearl))
   if(a==='铃')return p('M-9 -21H9V-15Q22 -13 21 6L29 23Q0 14 -29 23L-21 6Q-22 -13 -9 -15Z',amber[0],2,amber[2])+
      panel(-6,-33,12,13,amber)+r(-16,-8,32,4,honey)+rep(3,j=>ball(-12+j*12,7,5,amber))
   if(a==='埙')return p('M-9 -30H9Q44 18 11 30H-11Q-44 18 -9 -30Z',ore[0],2,ore[2])+
      rep(5,j=>dot(-10+j%3*10,j<3?10:-2,3.2,graphite[0]))+panel(-7,-29,14,5,graphite)
   if(a==='琴')return g(0,0,r(-30,-15,60,30,amber[2])+rep(6,j=>panel(j*10-29,-25+j*2,9,50-j*4,'sand')),13)
   if(a==='包')return panel(-27,-27,54,54,pearl)+r(-26,-24,52,4,gray)+r(-26,19,52,4,gray)+
      rep(24,j=>r(-17+j%6*6,-14+Math.floor(j/6)*8,3,3,zinc[1]))
   if(a==='书')return pageBook()
   if(a==='罐')return clayVat()
   if(a==='陶')return junVase()
   if(a==='笔')return writingBrush()
   if(a==='墨')return inkStick()
   if(a==='画')return xuanPaper()
   if(a==='砚')return inkStone()
   if(a==='骨')return g(0,0,panel(-7,-34,14,68,pearl)+rep(6,j=>dot(0,-21+8*j,2.3,ink)),37)
   if(a==='碑')return panel(-24,-27,48,57,zinc)+panel(-27,-32,54,8,steel)+
      panel(-32,25,64,10,steel)+panel(-12,-20,24,40,pearl)+rep(4,j=>r(-6,-13+8*j,12,3,edge))
   if(a==='竹')return g(0,0,rep(6,j=>panel(-28+9*j,-24,10,49,'sand')+
       rep(6,k=>r(-25+9*j,-17+6*k,4,3,amber[0])))+r(-29,-20,56,2,graphite[1])+r(-29,17,56,2,graphite[1]),-11)
   if(a==='箱')return p('M-14 -13V-25H14V-13',amber[0],5)+
      panel(-32,-18,64,45,amber)+r(-30,-4,60,3,amber[0])+rep(2,j=>panel(j?18:-22,-16,6,41,graphite))+
      panel(-6,-6,12,12,'ochre')
   if(a==='锤')return g(0,-3,panel(-5,-28,10,63,amber)+panel(-24,-27,48,17,zinc)+r(-20,-24,18,4,zinc[4]),30,.93)
   if(a==='字')return panel(-20,-25,40,57,paint[b]||amber)+panel(-20,-25,40,33,paint[b]||amber)+
      p('M-13 -11H11M-1 -20V1M-15 -17H14M-8 -17V-3H7V-17',graphite[0],2.5)
   if(a==='纤')return fibers()
   if(a==='铵')return nh4()
   if(a==='硅')return glassPane()
   if(a==='氮')return ball(-13,0,13,'azure')+ball(13,0,13,'rose')
   if(a==='坩')return crucible()
   if(a==='塞')return g(0,1,p('M-15 12L-10 -19H10L15 12Z',glass,2,clear)+
      panel(-23,10,46,15,steel)+r(-3,-15,5,21,white),b==='正'?180:0)
   if(a==='环')return rep(6,j=>l(...xy(0,0,27,j*60),...xy(0,0,27,j*60+60),edge,2.7))
   if(a==='戊')return p('M-32 5L-16 -6L0 5L16 -6L32 5M-31 11L-15 0',edge,2.5)
   if(a==='乙')return p('M-15 -2H15M-15 2H15M-26 -9L-10 0L-26 9M26 -9L10 0L26 9',edge,2.3)+
       ball(-11,0,11,graphite)+ball(11,0,11,graphite)+rep(4,j=>ball(j<2?-25:25,j%2?13:-13,8,pearl))
   if(a==='氰')return ball(-21,0,9,pearl)+ball(-3,0,12,graphite)+ball(18,0,13,'azure')
   if(a==='一')return carbonMonoxide(0,0,15)
   if(a==='二')return ball(0,-9,15,sulfur)+ball(-19,3,12,'rose')+ball(19,3,12,'rose')
   if(a==='过')return ball(-11,0,13,'rose')+ball(11,0,13,'rose')+ball(-22,-14,9,pearl)+ball(21,14,9,pearl)
   if(a==='色')return rep(14,j=>ball(...xy(0,0,j<9?17:7,j*40),10+j%3,paint[b]||pearl))
   if(a==='菌')return panel(-9,-5,18,34,pearl)+p('M-34 0A34 28 0 0 1 34 0Q0 12 -34 0Z',amber[0],2,'#9a5530')+
       p('M-11 -18L10 -7M-4 -8L10 -19',white,2)+r(-7,10,5,14,white)
   if(a==='棉')return cottonPlug()
   if(a==='糖')return sugarBlocks()
   if(a==='硼')return ball(0,0,16,amber)+rep(3,j=>ball(...xy(0,0,24,-90+120*j),10,pearl))
   if(a==='蕉')return p('M-32 2C-14 9 8 2 22 -28L31 -25C27 25 -13 39 -32 7Z',amber[0],2,'#f6cd56')+
     p('M-30 6C-8 17 10 6 27 -25',amber[2],2.5)+panel(22,-32,12,7,graphite)+panel(-33,1,6,8,amber)
   if(a==='布')return cloth()
   if(a==='苹')return apple()
   if(a==='棕')return nitrogenDioxide(0,0,1.08)
   if(a==='烟')return rep(12,j=>ball(-19+21*(j%3)+Math.sin(j)*5,27-14*Math.floor(j/3),10,pearl))
   if(a==='孔')return vessel(0,32,66,65,.79,'water',
       p('M31 -8V46',graphite[2],6)+panel(15,45,33,9,steel)+
       rep(12,j=>o(15+(j%4)*11+Math.sin(j)*4,20+Math.floor(j/4)*10,3,white,sea,1)),false)
   if(a==='苯')return benzene(0,0,26)
   if(a==='甲')return benzene(-17,8,19)+l(-7,-8,2,-20,edge,2.3)+t(13,-20,'CH₃',brick,14)
   if(a==='化')return h2s(0,-3,1.24)
   if(a==='亮')return g(0,0,rep(8,j=>l(...xy(0,0,28,j*45),...xy(0,0,37,j*45),orange,3))+grains(15,ore))
   if(a==='酸')return hclModel(0,0,1.12)
   if(a==='硫')return g(0,0,sulfateShape(0,0),0,.85)
   if(a==='定')return titration(0,0,.44)
   if(a==='容')return g(0,0,volumetric(0,59,labGlass(b)),0,.57)
   if(a==='粒')return rep(16,j=>ball(-23+j%4*16,-23+Math.floor(j/4)*16,8,paint[b]||zinc))
   if(a==='杯')return vessel(0,31,64,61,.74,labGlass(b),c==='泡'?bubbles(32,54,7):'',false)
   if(a==='沉')return precipitate(0,31,64,62,solid[b]||white,labGlass(c),18)
   if(a==='管')return tube(0,36,labGlass(b),71,24,.73,c?tubeBottom(solid[c]||white,19):'')
   if(a==='瓶')return bottle(labGlass(b),'slate')
   if(a==='萃')return layered(0,31,65,61,labGlass(b),liquid[c]||'#b8dfee')
   if(a==='砖')return g(0,0,panel(-27,-15,54,30,ore)+r(-19,-10,5,18,ore[4]),-22)
   if(a==='麦')return wheat()
   if(a==='晶')return crystalGroup(paint[b]||pearl)
   if(a==='盐')return saltSample(paint[b]||pearl)
   if(a==='矿')return mineral(-14,24,44,ore)+mineral(12,23,58,amber)+g(0,18,grains(14,paint[b]||graphite))
   if(a==='块')return cube(0,0,1.28,paint[b]||zinc)
   if(a==='气')return gasCylinder(.96,b==='黄'?'ochre':'azure')
   if(a==='焰')return flame(0,0,solid[b]||orange,.92)
   if(a==='洗')return g(0,0,washFlask(0,68,labGlass(b),null),0,.51)
   if(a==='电')return electrodes(0,35,67,55,labGlass(b))
   if(a==='雾')return g(0,-11,grains(11,graphite),0,.63)+g(0,15,grains(19,zinc))
   if(a==='烃')return methane()
   if(a==='球')return ball(0,0,20,paint[b]||steel)
   if(a==='对')return pairMolecule(0,0,b==='红'?'rose':paint[b]||'rose',16)
   if(a==='水')return h2o(0,-4,17)
   if(a==='氧')return co2(0,0,12)
   if(a==='铜')return copperBoard()
   if(a==='片')return chipDevice()
   if(a==='滤')return funnel()
   if(a==='塔')return sodaTower()
   if(a==='炉')return reactor()
   if(a==='柱')return resin()
   if(a==='板')return cladPlate()
   if(a==='粉')return flakes()
   if(a==='石')return marbleRock()
   if(a==='炭')return g(0,0,grains(19,graphite))
   if(a==='碘')return g(0,0,grains(15,purpleI))
   if(a==='冷')return snowflake(0,0,28,blue)
   if(a==='氨')return ammonia()
   if(a==='秤')return g(0,3,scaleMass(0,0,'',g(0,-40,grains()))+
      rep(3,j=>panel(-32+j*24,0,17,20,steel)+r(-28+j*24,4,9,12,ink)),0,.61)
   if(a==='纸')return phStrip(0,0)
   if(a==='芯')return solarChip()
   if(a==='滴')return g(0,0,pipette(-6,15,labGlass(b)),0,.93)
   if(a==='槽')return g(0,0,electricUnit(0,48,95,59),0,.7)
   if(a==='配')return protonsNucleus(0,0,3,3,.8)
   throw Error('unlisted apparatus '+a+b)
 }
 const object=spec=>{
   const [a,b,c]=spec.split('/')[0]
   const body=vesselIcon(a,b,c),k=a==='戈'?.85:'滤柱槽烟孔芯山链晷剑'.includes(a)?.92:1
   return k===1?body:g(0,0,body,0,k)
 }
 function emblem(x,y,spec,k=1,w=0){
   const [,name,sub]=spec.split('/')
   return g(x,y,object(spec),0,k)+
      t(x,y+k*38+20,legend(name),ink,14)+(sub?t(x,y+k*38+44,legend(sub),edge,13):'')
 }
 const token=(x,y,c,w=98,color=ink)=>pad(x,y,legend(c),w,color)
 const callout=s=>s&&s!=='-'?band(230,legend(s),pine,fog,14):''
 const leader=(x,y,u,v,msg,c=edge)=>arrow(x,y,u,v,c)+
    (msg&&msg!=='-'?label((x+u)/2,(y+v)/2-14,legend(msg),c,13):'')
 function operations(d){
   const [kind,a,b,c,m,n,q,s]=d
   if(kind==='差'){
     const k=+q||.56,u=26+308*k
     return t(180,60,legend(a),ink,15)+l(26,81,334,81,edge,1.8)+l(26,75,26,87,edge,2)+l(334,75,334,87,edge,2)+
       r(26,97,308*k,23,teal)+r(u,97,334-u,23,blue)+
       arrow(26+154*k,123,95,143,pine,1.8)+arrow(u+154*(1-k),123,266,143,blue,1.8)+
       t(95,162,legend(b),pine)+t(266,162,legend(c),blue)+
       t(95,193,legend(m),edge,13)+t(266,193,legend(n),edge,13)+
       callout(s||'分段只示意组成，不按比例')
   }
   if(kind==='换'||kind==='计'){
     return each([a,b,c],(w,j)=>{
       const y=67+j*61
       return g(70,y,object(w),0,.64)+t(166,y+5,legend(w.split('/')[1]),ink,14)+
        t(278,y+5,legend([m,n,q][j]),j===2?pine:edge,14)+
        (j<2&&kind==='换'?arrow(231,y+9,231,y+45,gray,1.8,6):'')
     })+callout(s)
   }
   if(kind==='压'){
     return p('M91 136V161C37 208 168 208 117 161V136',glass,2,clear)+
       p('M78 179H130Q124 202 82 189Z','none',0,ice)+
       p('M97 46V57H85V97L101 110V159H107V110L123 97V57H111V46Z',glass,2,clear)+
       panel(93,40,22,9,steel)+panel(89,138,30,9,graphite)+
       p('M87 73H121V96L105 108V153H103V108L87 96Z','none',0,'#8dcced')+
       panel(92,115,24,10,copper)+panel(112,111,7,19,graphite)+dot(104,167,3,sea)+
       (a==='通'?p('M122 65H156V156H118',glass,7)+p('M122 65H156V156H118',white,3.5)+
          arrow(171,153,171,68,pine,2)+t(257,74,'平衡管连通气相',pine,14):
          arrow(119,120,163,120,brick,2)+t(257,126,'活塞调节滴速',brick,14))+
       t(257,180,legend(b),edge,14)+callout(c)
   }
   if(kind==='铜丝'){
      return each([0,1],j=>{
        const x=90+j*180,y=j?104:164
        return tube(x,187,'water',125,51,.47)+
          p(`M${x+23} 45H${x}V${y}h-9l18 -7l-18 -7l18 -7`,copper[1],5)+
          p(`M${x+23} 45H${x}V${y}h-9l18 -7l-18 -7l18 -7`,copper[3],3)+t(x,211,j?'提离液面':'浸入液体',edge,14)
      })+arrow(134,115,226,115,edge,2)+arrow(213,165,213,92,pine,2)+callout(a)
   }
   if(kind==='链'){
      let A=[],B=[]
      if(a==='环')A=[[-46,15,'C'],[46,15,'C'],[0,-42,'O'],[-96,-7,'H'],[-85,56,'H'],[96,-7,'H'],[85,56,'H']],B=[[0,1],[1,2],[2,0],[0,3],[0,4],[1,5],[1,6]]
      if(a==='炔')A=[[-122,0,'H'],[-46,0,'C'],[46,0,'C'],[122,0,'H']],B=[[0,1],[1,2,3],[2,3]]
      if(a==='氧')A=[[-99,0,'O'],[0,0,'C'],[99,0,'O']],B=[[0,1,2],[1,2,2]]
      if(a==='丙')A=[[-81,0,'C'],[0,0,'C'],[81,0,'C'],[-137,0,'H'],[137,0,'H'],
        ...Array.from({length:6},(_,j)=>[81*(j%3-1),j<3?-51:51,'H'])],B=[[0,1],[1,2],[0,3],[2,4],...Array.from({length:6},(_,j)=>[j%3,j+5])]
      const body=structure(180,120,A,B)
      return body+(a==='氧'||a==='炔'?each(B,([u,v,k])=>t(180+(A[u][0]+A[v][0])/2,172,k>1?('1σ＋'+(k-1)+'π'):'1σ',edge,14)):'')+callout(b)
   }
   if(kind==='偏'){
      const vals=[2.715,2.905,2.725],vx=v=>41+1240*(v-2.7)
      return arrow(26,172,333,172,edge)+
        each(vals,(v,j)=>{
          const x=vx(v),y=65+(j===2?54:12)
          return dash(x,y+7,x,172,gray)+dot(x,172,5,j===1?brick:pine)+
            t(x+16,y,v.toFixed(3),j===1?brick:edge,14)
        })+t(268,206,'滴定体积／mL',edge,14)+callout(a)
   }
   if(kind==='干'){
     return emblem(55,107,a,.89)+emblem(181,107,b,1)+emblem(305,107,c,.89)+
       leader(85,91,145,91,m)+leader(277,91,233,91,n)+l(230,81,230,104,brick,3)+callout(q)
   }
   if(kind==='氮键'){
      return structure(180,84,[[-48,0,'N'],[48,0,'N']],[[0,1,3]])+
       arrow(180,110,180,142,edge)+each([106,254],x=>g(x,168,object('氮'),0,1.2))+
       t(69,89,'氮气',ink)+t(266,128,'高温、有氧气',edge,14)+t(180,203,'2NO',pine)+callout(a)
   }
   if(kind==='球管'){
      return g(90,122,object('干白'),90,1.74)+
       arrow(90,45,90,82,blue)+arrow(90,160,90,201,pine)+
       t(235,68,'大口端可装填',ink)+t(235,125,'固体干燥剂',edge)+
       t(235,180,'小口端通气',pine)+callout(a)
   }
   if(kind==='斜'){
      return g(62,166,p('M-18 -147V0A18 18 0 1 0 18 0V-147',glass,2.1,clear)+r(-22,-147,44,5,rim)+
        f('M-16 -52V0A16 16 0 1 0 16 0V-20Z',colors.water)+
        l(-16,-52,16,-20,teal,2)+r(12,-136,2,128,white),45)+
        dash(62,166,161,166,gray)+p('M103 166A41 41 0 0 0 91 137',pine,2)+
        t(142,151,'45°',pine,14)+
        g(129,99,panel(-5,-19,11,55,amber)+panel(-8,26,17,56,amber),-45)+
        t(255,79,legend(a),ink,14)+t(274,126,legend(b),edge,14)+t(264,176,legend(c),blue,14)+callout(m)
   }
   if(kind==='加'){
     return volumetric(101,214,'water',1.08,30,false)+
       panel(93,40,16,23,ore)+p('M96 62H106V78L103 85H99L96 78Z',glass,2,clear)+
       r(98,69,6,8,sea)+dot(101,92,3,sea)+
       arrow(181,75,119,79,edge)+arrow(181,132,119,125,pine)+
       t(268,73,'换胶头滴管',ink,14)+t(268,130,'距刻度线',edge,14)+
       t(268,157,'约1～2厘米',edge,14)+callout(a)
   }
   if(kind==='字层'){
      return rep(3,i=>g(88+i*10,75+48*i,rep(3,j=>g(-44+44*j,0,
        rep(6,k=>l(...xy(0,0,25,60*k+30),...xy(0,0,25,60*k+90),edge,2.3))+
        rep(6,k=>ball(...xy(0,0,25,60*k+30),5,graphite)),0,.87)),0,.83))+
       arrow(36,97,122,97,blue)+arrow(153,144,68,144,pine)+
       t(264,91,legend(a),ink,15)+t(264,135,legend(b),edge,14)+
       t(264,177,'层状结构示意',edge,13)+callout(c)
   }
   if(kind==='光点'){
     return each([0,1],j=>{
       let x=j?268:91,c=j?blue:brick
       const curve=Array.from({length:101},(_,k)=>`${k?'L':'M'}${x-73+1.46*k} ${160+16*Math.sin(k*(j?8:4)*Math.PI/100)}`).join('')
       return ball(x,85,j?19:34,j?'azure':'rose')+p(curve,c,2.5)+
         t(x,206,j?'直径小，波长较短':'直径大，波长较长',c,14)
     })+callout(a)
   }
   if(kind==='飞'){
     return vessel(93,190,135,135,.86,'water','',false)+
        rep(27,j=>ball(44+16*(j%7)+Math.sin(j)*3,85+19*Math.floor(j/7),3.4,greenSalt))+
        rep(7,j=>ball(47+15*j,176-7*(j%2),10,zinc))+
        rep(3,j=>arrow(73+j*21,144,73+j*21,160,gray,2,5))+
        arrow(193,100,158,113,pine)+arrow(193,163,158,175,edge)+
        t(265,107,'细粒仍悬浮',ink)+t(265,168,'粗粒先沉降',edge)+callout(a)
   }
   if(kind==='坩架'){
      return p('M56 107L30 202M139 109L166 202M98 107V201',edge,6)+
       p('M48 106L145 106L97 127Z',steel[1],6)+
       p('M36 107H157L97 137Z',edge,2.6)+
       p('M55 70H139L126 119Q95 132 68 119Z',edge,2,pearl[4])+
       p('M55 70Q96 57 139 70Q96 86 55 70Z',edge,1.7,pearl[2])+
       g(91,71,kelp(),74,.54)+
       p('M42 110L92 136M101 136L152 110',ore[1],9)+
       p('M42 110L92 136M101 136L152 110',ore[3],5)+
       g(97,174,object('灯燃'),0,.89)+
       arrow(191,83,145,84,edge)+arrow(191,131,155,117,pine)+
       t(261,86,'坩埚盛样品',ink,14)+t(264,135,'泥三角支承',pine,14)+
       t(259,181,'三脚架',edge,14)+callout(a)
   }
   if(kind==='刻'){
      const x=d=>39+(d-2)*2.87
      return arrow(21,136,342,136,edge)+t(292,172,'直径／nm',edge,14)+
       each([2,10,50,100],(u,j)=>{
         const a=x(u),y=j===1?176:101
         return dash(a,y+(j===1?-14:6),a,136,gray)+dot(a,136,5,j?edge:blue)+
          t(a,y,String(u),j?ink:blue,15)
       })+
       arrow(304,61,42,61,blue)+t(187,51,'向较小直径看',blue,14)+callout(a)
   }
   if(kind==='倾'){
     return volumetric(109,204,'water',1.2,34,false)+
       p('M29 52L15 97L73 119L100 68L92 72Z',glass,2,clear)+
       p('M98 70H26L18 96L72 116Z',shade,1.5,colors.water)+
       p('M92 44L116 121',glass,5)+p('M92 44L116 121',clear,2.2)+
       p('M98 69L114 121',teal,2)+
       arrow(172,62,113,68,pine)+arrow(172,140,122,124,edge)+
       t(254,66,'烧杯嘴靠棒',ink,14)+t(254,139,'棒端贴内壁',ink,14)+
       t(254,177,'在刻度线下方',edge,14)+callout(a)
   }
   if(kind==='角'){
      return rep(3,j=>{
        const [x,y]=xy(96,126,61,120*j-90)
        return l(96,126,x,y,edge,3)+atom(x,y,'O','rose',17)
      })+
       p('M96 97A29 29 0 0 1 121.1 140.5',pine,2.1)+
       atom(96,126,'S',amber,18)+t(151,105,'120°',edge,14)+
       t(244,71,'三个成键方向',ink)+t(254,128,'平面三角形',pine)+
       t(244,183,'连线不表示键级',edge,13)+callout(a)
   }
   if(kind==='读'){
      const dim=a==='俯',v=a==='管',h=dim?145:125
      return p('M135 46V202H210V46',glass,2,clear)+
        f(`M137 ${h-10}Q172 ${h+10} 208 ${h-10}V200H137Z`,colors.water)+
        p(`M137 ${h-10}Q172 ${h+10} 208 ${h-10}`,teal,2)+
        (v?rep(13,j=>r((j-1)%5?192:180,64+j*10,(j-1)%5?16:28,2,edge)):'')+
        l(122,125,219,125,brick,2)+g(49,dim?79:125,object('眼'),dim?28:0,.72)+
        dash(66,dim?88:125,172,h,blue)+dot(172,h,3.4,pine)+
        t(285,78,legend(b),edge,14)+t(285,126,legend(c),brick,14)+
        t(285,173,legend(m),ink,14)+callout(n)
   }
   if(kind==='蒸'){
      return panel(32,52,8,152,steel)+panel(20,201,173,8,steel)+panel(34,126,142,9,steel)+
        p('M47 83H183Q170 146 115 145Q55 146 47 83Z',edge,2,pearl[4])+
        p('M47 83Q115 64 183 83Q115 106 47 83Z',glass,2,sea)+
        g(117,82,grains(24,pearl),0,.79)+l(160,45,102,88,glass,6)+l(160,45,102,88,white,3)+
        p('M141 56Q102 39 81 59',blue,2.2)+arrow(90,52,76,62,blue)+
        g(115,180,a==='停'?object('灯'):object('灯燃'),0,.64)+
        t(268,82,legend(b),ink)+t(268,130,legend(c),edge)+t(268,177,legend(m),pine)+callout(n)
   }
   if(kind==='直'){
      return tube(94,203,'water',86,38,.43)+panel(86,44,16,21,ore)+
        p('M89 62H99V85L96 96H92L89 85Z',glass,2,clear)+
        r(91,74,6,12,sea)+dot(94,106,3,sea)+l(110,96,172,96,gray,1.6)+l(124,117,172,117,gray,1.6)+
        t(249,77,legend(a),edge)+t(249,119,legend(b),ink)+t(249,163,legend(c),edge)+callout(m)
   }
   if(kind==='洗'){
     return washFlask(96,200,labGlass(a),null,bubbles(-2,-22,4))+
       arrow(83,88,83,164,blue,2,6)+arrow(108,108,108,69,pine,2,6)+
       t(44,49,legend(b),blue,13)+t(152,49,legend(c),pine,13)+
       t(257,100,'长管口浸入液体',ink,14)+t(257,146,'短管口高于液面',edge,14)+callout(m)
   }
   if(kind==='集'){
     const up=a==='轻'||a==='封',stop=a==='封'
     return g(94,122,
       p('M-18 -64V-55L-37 -45V60H37V-45L18 -55V-64',glass,2,clear)+
       r(-31,-37,4,87,white)+r(28,-36,4,84,rim)+
       panel(-19,-71,38,13,graphite)+
       openDuct('M53 -76H-8V37',8)+(stop?'':openDuct('M9 -35V-73H-54',7)),up?180:0)+
       arrow(up?102:86,up?183:64,up?102:86,up?91:155,blue,2.3,6)+
       (stop?p('M72 168L87 181M87 168L72 181',brick,3):
        arrow(up?85:103,up?151:88,up?85:103,up?192:51,pine,2.2,6))+
       t(245,85,legend(b),ink,14)+t(245,125,legend(c),edge,14)+
       t(245,165,legend(m),stop?brick:pine,14)+callout(n)
   }
   if(kind==='倒'){
     return vessel(94,202,142,96,.69,'water','',false)+
       openDuct('M22 57H99V174',11)+
       l(99,174,99,101,sea,5)+arrow(118,138,118,80,blue,2.5)+
       rep(2,j=>arrow(43+96*j,97,43+96*j,128,edge,2.2,6))+
       t(255,84,legend(a),ink)+t(255,123,legend(b),edge,14)+
       t(255,164,legend(c),brick,14)+callout(m)
   }
   if(kind==='管口'){
     const end=a==='封',up=a!=='上'
     return g(94,122,p('M-31 55V-39A31 31 0 0 1 31 -39V55',glass,2,clear)+
         p('M-24 47V-42',white,3)+
         (end?panel(-34,45,68,17,graphite):'')+openDuct('M53 76H-6V-38',9)+
         arrow(-6,43,-6,-32,blue,2.2,6)+
         (end?p('M8 34L27 53M27 34L8 53',brick,3):arrow(16,-9,16,66,pine,2.2,6)),up?0:180)+
       t(244,77,legend(b),ink)+t(244,124,legend(c),edge)+t(244,169,legend(m),end?brick:pine)+callout(n)
   }
   if(kind==='壁'){
     return vessel(106,195,127,121,.83,'water','',false)+
       rep(a==='晶'?13:1,j=>g(52+13*(j%8),184-13*Math.floor(j/8),crystalGroup(pearl),0,.24))+
       p('M127 46L48 153',glass,8)+p('M127 46L48 153',white,3)+
       arrow(68,102,41,135,pine)+arrow(173,130,87,157,edge)+
       t(257,96,legend(b),ink,14)+t(257,157,legend(c),edge,14)+callout(m)
   }
   if(kind==='转'){
     return volumetric(96,204,'water',1.28,36,false)+
       p('M82 46L103 120',glass,5)+p('M82 46L103 120',clear,2.2)+
       p('M65 99H126',brick,1.7)+p('M83 62L98 119',blue,2)+
       arrow(161,94,134,99,edge)+arrow(161,157,111,123,pine)+
       t(250,98,'刻度线',ink)+t(250,151,'玻璃棒下端',edge,14)+t(250,177,'接触内壁',pine)+callout(a)
   }
   if(kind==='吸'){
     return panel(163,55,173,143,graphite)+
      each([[181,83,41],[251,120,69],[180,155,73],[245,82,57],[299,173,26]],([x,y,w])=>r(x,y,w,12,ivory))+
      each([[40,81],[95,109],[70,161],[176,87],[262,120],[220,156],[301,176]],([x,y])=>
        ball(x-5,y-6,4,pearl)+ball(x-5,y+6,4,pearl)+ball(x,y,6,graphite)+ball(x+10,y,6,'rose'))+
      arrow(111,117,158,117,pine)+t(91,199,'空气',edge)+callout(a)
   }
   if(kind==='硝'){
     return structure(85,123,[[-31,0,'N'],[31,0,'O']],[[0,1]])+
       structure(254,123,[[0,0,'N'],[0,-51,'O'],[-46,27,'O'],[46,27,'O']],[[0,1],[0,2],[0,3]])+
       t(85,196,'[NH₃OH]⁺',edge)+t(254,196,'NO₃⁻',edge)+callout(a)
   }
   if(kind==='色位'){
      return each([0,1],j=>{
         const x=90+180*j
         return tube(x,185,'ferric',136,44,.39)+r(x-18,j?51:89,36,37,'#ad5530')+
          rep(6,i=>r(x-16+(i%3)*11,(j?42:77)+Math.floor(i/3)*9,9,10,i%2?'#be6742':'#cd8a6d'))+
          t(x,210,legend(j?b:a),ink,14)
       })+callout(c)
   }
   if(kind==='核'){
     const total=+b+ +c
     return rep(total,j=>{
       const z=360*j/(j<7?6:Math.max(6,total-7)),[x,y]=xy(88,116,!j?0:j<7?26:48,z+(j<7?0:4))
       return ball(x,y,12,j<+b?'rose':'azure')
     })+t(88,196,legend(a),ink,15)+ball(192,87,9,'rose')+ball(192,141,9,'azure')+
       t(266,92,b+'个质子',ink,15)+t(266,146,c+'个中子',ink,15)+callout(m)
   }
   if(kind==='硅链'){
      return l(20,118,331,118,edge,2.4)+each([71,221],x=>
        l(x,62,x,174,edge,2.4)+token(x,123,'Si',34,pine)+token(x+71,123,'O',34,brick)+
         token(x,66,'CH₃',56)+token(x,178,'CH₃',56))+
       callout(a)
   }
   if(kind==='键'){
      if(a==='过')return peroxide(112,118)+
        t(270,89,'两根O—H',edge,14)+t(270,146,'一根O—O',pine,15)+
        p('M112 125V146L211 141',pine,1.7)+callout(b)
      return structure(93,87,[[-55,0,'H'],[0,0,'C'],[55,0,'N']],[[0,1],[1,2,3]])+
        structure(93,163,[[-55,0,'O'],[0,0,'C'],[55,0,'O']],[[0,1,2],[1,2,2]])+
        t(261,92,'碳有两个成键方向',edge,14)+t(261,168,'碳有两个成键方向',edge,14)+callout(b)
   }
   if(kind==='冠'){
     const pts=Array.from({length:18},(_,j)=>xy(99,126,j%3?73:64,-90+j*20))
     return each(pts,([x,y],j)=>l(x,y,...pts[(j+1)%18],edge,2.3))+
       each(pts,([x,y],j)=>j%3?dot(x,y,4,edge):atom(x,y,'O','rose',12))+
       (a==='钾'?ball(99,126,27,'azure')+t(99,131,'K⁺',white,14):'')+
       t(262,83,legend(b),ink,14)+t(262,127,legend(c),edge,14)+t(262,169,legend(m),edge,13)+callout(n)
   }
   if(kind==='网'){
     const bridge=a==='氧',other=a==='碳',kind=bridge?'O':'Si'
     return rep(4,j=>{
       const [x,y]=xy(103,123,62,j*90+45)
       return l(103,123,x,y,j%2?edge:gray,3)+(other?each([.42,.59],k=>dot(103+(x-103)*k,123+(y-123)*k,4,amber[2])):'')+
         (bridge?l(x,y,x+(j===0||j===3?27:-27),y+(j===0||j===1?15:-15),edge,2):'')+
         atom(x,y,kind,bridge?'rose':zinc,17)
     })+atom(103,123,other?'C':'Si',other?graphite:zinc,18)+
      t(262,79,legend(b),ink,14)+t(262,124,legend(c),edge,14)+t(262,169,'局部成键投影',edge,13)+callout(m)
   }
   if(kind==='价'){
     const labels=['氧化物','盐','碱'],pts=[[93,153],[195,153],[296,153],[296,79]]
     return arrow(44,188,44,43,edge)+arrow(44,188,341,188,edge)+t(24,82,'＋3',edge,13)+t(24,157,'＋2',edge,13)+
      each(labels,(z,j)=>t(pts[j][0],208,z,edge,13))+
      each(pts,([x,y],j)=>(j>0&&a!=='空'?(j===3?arrow(x,y+53,x,y+19,brick):arrow(x-64,y,x-35,y,pine)):'')+
        token(x,y,(a==='空'?['g','f','e','d']:['FeO','亚铁盐','Fe(OH)₂','Fe(OH)₃'])[j],66,j===3?brick:blue))+callout(b)
   }
   if(kind==='胶'){
      return each([0,1],j=>{
       const x=85+190*j
       return vessel(x,175,109,112,.83,'water','',false)+
         rep(20,k=>ball(x+(j?15*(k%5-2)+[2,-3,6,-4][k%4]:(k%5-2)*18+(k%2?3:-3)),
            j?161-9*Math.floor(k/5):92+22*Math.floor(k/5),j?8:4,ore))+
         t(x,202,legend(j?b:a),edge,14)
      })+arrow(148,116,212,116,edge)+callout(c)
   }
   if(kind==='铁铜'){
     return vessel(180,200,260,154,.88,'water','',false)+
       label(179,93,'稀盐酸',edge,14)+panel(100,133,85,58,zinc)+panel(185,133,77,58,copper)+
       t(138,170,'铁',white,15)+t(224,170,'铜',ink,15)+
       arrow(146,144,218,144,ink,2)+label(183,124,'电子',edge,13)+
       rep(10,j=>o(219+(j%3)*16+Math.sin(j)*5,72+Math.floor(j/3)*14,4,white,blue,1.4))+
       arrow(120,127,110,92,blue)+t(108,82,'Fe²⁺',edge,13)+
       t(276,91,'H₂',edge,13)+callout(a)
   }
   if(kind==='棱'){
     const sites=[[25,170],[84,84],[178,192],[136,55]]
     return each(sites,([x,y],j)=>each(sites,([u,v],h)=>h<=j?'':l(x,y,u,v,edge,2.7)))+
      (a==='配'?each(sites,([x,y],j)=>each(sites,([u,v],h)=>h<=j?'':ball((x+u)/2,(y+v)/2,9,amber)))+
       ball(106,125,10,ore):'')+
      each(sites,([x,y])=>ball(x,y,14,zinc))+t(259,78,legend(b),ink)+
      t(259,123,legend(c),edge)+t(259,169,legend(m),edge)+callout(n)
   }
   if(kind==='氮硼'){
      return g(78,116,ammonia(),0,1.3)+g(281,111,object('硼'),0,1.1)+
       dot(116,103,3,blue)+dot(116,116,3,blue)+
       arrow(129,110,224,110,pine)+label(180,88,'提供孤电子对',edge,13)+
       t(78,185,'NH₃',ink,15)+t(281,185,'BH₃',ink,15)+callout(a)
   }
   if(kind==='限'){
      const v=a==='内'||a==='间',w=a==='左',x=v?80:180,y=v?264:w?66:294
      return arrow(20,136,341,136,edge)+l(x,136,y,136,pine,5)+
        t(328,169,legend(q),edge,13)+t(x,161,legend(b),ink,14)+
        (a==='右闭'||a==='内'?dot(x,136,5,pine):o(x,136,5,white,pine,2.4))+
        (v?o(y,136,5,white,pine,2.4)+t(y,161,legend(c),ink,14):
          arrow((x+y)/2,136,y,136,pine,5))+
        t(91,83,legend(m),edge,14)+t(267,83,legend(n),edge,14)+
        callout(s)
   }
   if(kind==='区'){
      const x=v=>54+(v-1)*38
      return arrow(47,178,345,178,edge)+t(332,202,'pH',edge,13)+
        each([[1.9,3.2,'Fe³⁺'],[4.2,6.7,'Cu²⁺'],[6.2,8.2,'Zn²⁺']],([u,v,s],j)=>{
          const y=63+41*j
          return t(31,y+5,s,ink,13)+r(x(u),y-7,x(v)-x(u),14,[peach,ice,mint][j])+
           t(x(u)-16,y+5,String(u),edge,13)+t(x(v)+16,y+5,String(v),edge,13)
        })+ (a==='选'?l(x(3.2),178,x(4.2),178,brick,5)+dot(x(3.2),178,4,brick)+o(x(4.2),178,4,white,brick,2):'')+
        callout(b)
   }
   if(kind==='硫'){
     if(a==='态')return each([56,158,209,260],(x,j)=>r(x,89,45,45,white,edge)+
       p(`M${x} 89h45v45h-45z`,edge,2)+arrow(x+12,128,x+12,95,blue)+
       (j<2?arrow(x+32,95,x+32,128,blue):''))+
       t(79,74,'3s²',edge,15)+t(232,74,'3p⁴',edge,15)+
       t(79,165,'一对',pine)+t(232,165,'一对和两个单电子',pine)+callout(b)
     return hydrogenSulfide(99,132)+rep(2,i=>rep(2,j=>dot(74+i*45+j*6,100,2.4,blue)))+
      arrow(149,126,201,126,pine)+h2s(266,113,1.76)+
      t(99,190,'两对孤电子',edge)+t(266,190,'原子呈V形排列',edge)+callout(b)
   }
   if(kind==='滴'){
     return pipette(75,85,labGlass(a[0]),1)+vessel(75,184,80,71,.64,labGlass(a[1]),'',false)+
       l(101,56,144,56,gray,1.5)+l(121,163,144,163,gray,1.5)+
       t(233,61,legend(b),ink,15)+t(233,164,legend(c),ink,15)+
       label(232,110,legend(m),pine,14)+callout(n)
   }
   if(kind==='逆'){
     return emblem(70,107,a,1.08)+emblem(290,107,b,1.08)+
      leader(114,86,246,86,c,pine)+arrow(246,127,114,127,blue)+
      label(180,149,legend(m),blue,13)+callout(n)
   }
   if(kind==='膜'){
      return vessel(180,192,266,129,.9,'water','',false)+
        panel(176,48,8,143,steel)+rep(6,j=>r(176,72+19*j,8,6,ice))+
        label(180,50,'阴离子交换膜',edge,13)+
        token(102,123,a,91,blue)+leader(154,118,222,118,'',blue)+token(259,123,b,84,pine)+
        t(110,164,legend(c),edge,13)+t(251,164,legend(m),edge,13)+callout(n)
   }
   if(kind==='能'){
      return arrow(49,193,49,49,edge)+t(82,52,'ΔG',edge)+
        dash(50,120,325,120,gray)+t(32,125,'0',edge)+
        arrow(99,120,99,65,brick)+t(137,84,legend(a),brick,13)+
        arrow(186,65,186,179,blue)+t(229,104,legend(b),blue,13)+
        arrow(275,120,275,179,pine)+t(235,171,'总反应',pine,13)+
        note(203,'只示意正负和加和关系')+callout(c)
   }
   if(kind==='电'){
      return p('M116 87V54H244V87',edge,3)+panel(159,40,42,28,steel)+
        t(171,59,'＋',white,14)+t(190,59,'−',white,15)+
        vessel(180,184,211,86,.76,labGlass(q),'',false)+
        panel(108,79,16,91,zinc)+panel(236,79,16,91,copper)+
        token(67,72,a,84)+token(293,72,b,84)+label(180,145,legend(c),ink,14)+
        t(92,209,legend(m),brick,13)+t(268,209,legend(n),blue,13)+callout(s)
   }
   if(kind==='温'){
     const x=u=>54+(u-420)
     return r(x(560),90,120,50,fog)+arrow(26,116,340,116,edge)+
       each([[460,'As₂O₃','沸点'],[560,'CuSO₄','分解'],[600,'焙烧',''],[680,'ZnSO₄','分解']],([u,name,type],j)=>{
          const v=x(u),h=j===2?172:70
          return dash(v,115,v,h+(j===2?-15:9),gray)+dot(v,116,4,j===2?brick:blue)+
            t(v,h,name,j===2?brick:ink)+t(v,h+(j===2?23:-21),type,edge,13)+
            t(v,138,String(u),j===2?brick:ink,13)
       })+t(324,100,'℃',edge,13)+callout(a)
   }
   if(kind==='裂'){
     return marbleRock(74,102,1.25)+arrow(122,102,196,102,edge)+
       t(162,85,legend(a),edge,13)+marbleRock(257,102,1.25)+
       p('M235 77L243 99L239 104L252 131M274 76L265 111L271 130M242 97L256 94L265 110',white,4)+
       rep(4,j=>arrow(230+j*19,45,237+j*14,77,blue,1.8,5))+
       t(74,174,legend(b),ink)+t(257,174,legend(c),ink)+callout(m)
   }
   if(kind==='回'){
      return emblem(66,96,a,.84)+emblem(184,96,b,.84)+emblem(299,96,c,.84)+
       arrow(103,90,145,90,edge)+arrow(221,90,260,90,edge)+
       p('M298 161V194H65V177',teal,2.4)+arrow(65,177,65,158,teal)+
       label(180,195,legend(m),pine,14)+callout(n)
   }
   if(kind==='浮'){
      return r(18,114,324,91,ice)+l(18,114,342,114,sea,2)+
        panel(60,158,240,43,graphite)+t(180,196,legend(a),white)+
        rep(5,j=>surfactant(84+48*j,138,180,1.13)+t(85+48*j,144,'+',white,15)+t(85+48*j,173,'−',white,15))+
        label(180,61,legend(b),edge)+arrow(180,69,180,86,edge)+callout(c)
   }
   if(kind==='层'){
      const pcol=a==='水'?'#ecf5f4':labGlass(a),qcol=liquid[b]||'#bfdae1'
      return layered(95,194,121,151,pcol,qcol)+
        leader(155,105,202,105,'')+leader(155,160,202,160,'')+
        t(270,92,legend(c),ink)+t(270,117,legend(m),edge,13)+
        t(270,155,legend(n),ink)+t(270,180,legend(q),edge,13)+
        callout(s)
   }
   if('谷峰增降'.includes(kind)){
     const peak=kind==='峰'||kind==='谷',up=kind==='峰'||kind==='增'
     const stroke=up?pine:blue
     const z=v=>up?180-v:78+v
     const shape=peak?`M72 ${z(8)}Q134 ${z(99)} 193 ${z(99)}Q252 ${z(99)} 323 ${z(8)}`:
       `M72 ${z(8)}C153 ${z(8)} 227 ${z(99)} 323 ${z(99)}`
     return arrow(63,192,63,50,edge)+arrow(63,192,337,192,edge)+
       t(133,54,legend(a),edge,13)+t(281,212,legend(b),edge,13)+
       (peak?dash(193,z(99),193,192,gray):'')+p(shape,stroke,2.8)+
       (peak?dot(193,z(99),4,stroke):'')+
       label(113,up?161:86,legend(c),ink,13)+label(284,peak===up?161:86,legend(m),ink,13)+
       note(242,'趋势示意，读数以原图为准')
   }
   if(kind==='比'){
      const nm=+b,nr=+m
      return each([[a,nm,n],[c,nr,q]],([name,count,result],j)=>{
         const y=85+j*74
         return t(54,y+5,legend(name),ink)+
           r(110,y-13,134,26,ice)+r(110,y-13,134*count/Math.max(nm,nr),26,j?teal:blue)+
           t(300,y+4,legend(result),edge,14)
      })+callout(s)
   }
   if(kind==='路')return emblem(60,100,a,.93)+emblem(180,100,b,.93)+emblem(300,100,c,.93)+
      leader(95,85,144,85,m)+leader(216,85,264,85,n)+callout(q)
   if(kind==='分'||kind==='合'){
     const split=kind==='分'
     return emblem(split?66:294,111,a,1)+each([b,c],(name,j)=>{
       const y=74+88*j,x=split?219:40,[,txt,sub]=name.split('/')
       return g(x,y,object(name),0,.78)+t(x+81,y+(sub?-4:5),legend(txt),ink,14)+
         (sub?t(x+81,y+20,legend(sub),edge,13):'')+
         (split?leader(111,113+j*9,175,y,j?n:m):leader(181,y,241,113+j*9,j?n:m))
     })+callout(q)
   }
   if(kind==='列'){
      const stop=d.indexOf('!'),items=d.slice(1,stop>0?stop:undefined)
      return each(items,(name,j)=>emblem(12+(j+.5)*336/items.length,109,name,items.length>3?.84:1))+
         (stop>0?callout(d[stop+1]):'')
   }
   if(kind==='变'){
      return emblem(82,103,a,1.16)+emblem(279,103,b,1.16)+
        leader(136,99,225,99,c)+t(180,131,m&&m!=='-'?legend(m):'',edge,13)+callout(n)
   }
   if(kind==='氧')return redoxPath(23,72,legend(a),legend(b),legend(c),brick)+
       eRow(180-10*(Number(s)-1),114,+s,20,8)+redoxPath(23,172,legend(m),legend(n),legend(q),blue)+callout(d[8])
   if(kind==='迁'){
      const rise=m==='失',color=rise?brick:blue,count=+n
      return emblem(73,99,a)+emblem(288,99,b)+leader(124,94,236,94,c,color)+
       eRow(180-(count-1)*9,121,count,18,8)+t(180,161,legend(m)+n+'e⁻',color)+callout(q)
   }
   if(kind==='量'){
      const count1=+b,count2=+m,step=Math.min(47,169/Math.max(count1,count2))
      return each([[a,count1,n],[c,count2,q]],([name,count,result],j)=>{
        const y=82+81*j
        return t(53,y+5,legend(name.split('/')[1]),ink)+
        rep(count,i=>g(177+step*(i-(count-1)/2),y,object(name),0,Math.min(.51,step/64)))+
        t(301,y+5,legend(result),j?pine:edge,14)
      })+callout(s)
   }
   if(kind==='衡')return emblem(72,90,a,1.04)+
       t(230,65,legend(b),ink,15)+t(230,109,legend(c),blue,15)+t(230,153,legend(m),edge,14)+
       arrow(230,73,230,88,edge,1.6,6)+arrow(230,117,230,132,edge,1.6,6)+callout(n)
   if(kind==='络'){
     const count=+c
     return rep(count,j=>{
       const [u,v]=xy(112,128,64,-90+360*j/count)
       return l(112,128,u,v,edge,2.7)+token(u,v,b,Math.min(66,count>4?48:66),blue)
     })+token(112,133,a,55,pine)+
     t(272,98,legend(m),ink,15)+t(272,142,legend(n),edge,14)+t(272,181,legend(q),edge,13)+callout(s)
   }
 }
 function drawPlate(sceneCode,heading){
    const d=sceneCode.split(' ')
    let body=operations(d)
    if(!body)throw Error('invalid diagram '+sceneCode)
    return mid(24,heading,edge,15)+body
 }


 const entries=[
   ["C2025-浙江（1月）-17","磷灰石制磷酸时的含硫滤渣","路 矿/磷灰石 盐白/硫酸钙 晶/硫酸钠 制酸 回收 硫元素到了哪一相？","让钙沉淀，硫酸根进入滤液","分 盐白/CaSO₄ 杯/Na₂SO₄/滤液 沉白/CaCO₃/沉淀 加碳酸钠 - CaSO₄＋CO₃²⁻_⇌_CaCO₃＋SO₄²⁻","碳酸钙更难溶。用碳酸根固定钙离子，使硫酸根进入溶液。","过滤后再处理母液","路 滤/除固体 杯/滤液 晶/硫酸钠 除杂 结晶 析出水合晶体后还需脱水","滤去碳酸钙，再用适量硫酸除去多余的碳酸根。检查产品是否要求无水。"],
   ["C2025-浙江（6月）-17","硫化铜矿中铜的回收","路 矿/铜矿 杯/溶液E 沉白/CuBr 浸出 沉铜 只追踪步骤Ⅱ中的铜","沉淀中的铜为一价","迁 杯蓝/Cu²⁺ 球铜/Cu⁺ ＋2_→_＋1 得 1 铜离子先得到一个电子","溴离子带一个单位负电荷。由 CuBr 的电中性倒推铜必须被还原。","把还原和沉淀合起来","合 沉白/CuBr 球铜/Cu⁺ 球蓝/Br⁻ - - Cu²⁺＋Br⁻＋e⁻_→_CuBr↓","每得到一份溴化亚铜就消耗一份电子。筛选还原剂时还需检查是否带入新元素。"],
   ["C2025-福建-11","炼油炭渣酸浸中的草酸","路 炭/焙烧炭渣 杯/浸出液 盐白/钼酸钙 草酸 转化 同一种浸出剂可以有几种作用？","分清草酸的两种去向","分 盐白/草酸 氧/CO₂/碳升价 球蓝/草酸根/配位 氧化 配位 配位的草酸根中碳仍为＋3价","检测碳是否变价，就能区分哪些草酸提供电子、哪些保留在配合物中。","按二氧化碳数电子","量 球灰/碳原子 2 氧/CO₂ 2 ＋3价 ＋4价 1_mol_CO₂_对应失去_1_mol_电子","一份草酸含两个碳原子。两个碳各升一价，共转移两个电子，配平后再补足配体。"],
   ["C2026-浙江（6月）-17","铝土矿碱浸和析铝","路 矿/铝土矿 杯/浸出液 沉白/氢氧化铝 碱浸 析铝 从铝元素的去向开始","检查铝是否都进入溶液","分 矿/铝土矿 杯/[Al(OH)₄]⁻/在液相 矿/铝硅酸钠/随渣损失 碱浸 - 含铝固相也要计入铝的物料衡算","硅参与形成铝硅酸钠时，部分铝留在渣中。只看铝土矿的铝含量会高估产量。","从含铝溶液析出固体","变 杯/过饱和液 沉白/Al(OH)₃ 加晶种 析出 [Al(OH)₄]⁻_⇌_Al(OH)₃＋OH⁻","晶种提供晶体生长的表面，利于过饱和液中的氢氧化铝析出。"],
   ["C2025-云南-15","金银矿中锰的还原浸出","路 矿/金银矿 杯/滤液 沉白/锰盐 酸浸 沉锰 定位锰从固相进入液相的一步","按锰和硫的价态配平电子","氧 SO₃²⁻ SO₄²⁻ ＋4→＋6 MnO₂ Mn²⁺ ＋4→＋2 2 锰和硫按_1∶1_反应","锰从正四价降到正二价，需要两个电子。亚硫酸根中硫升两价，恰好供给两个电子。","用沉淀条件核对锰浓度","衡 杯/沉锰前 pH＝8 c(OH⁻)＝10⁻⁶_mol/L c(Mn²⁺)＝Ksp/c²(OH⁻) 临界浓度为_0.19_mol/L","按题设温度将 pH 换成氢氧根浓度。氢氧化锰的溶度积中，氢氧根浓度要平方。"],
   ["C2025-广西-16","废碘化银中的银和碘","分 盐黄/催化剂 块银/银/回收 碘/碘/回收 - - 先分开追踪两种元素","对比两种银盐在氨水中的行为","列 沉黄/AgI/难溶解 沉白/AgCl/可溶解 杯/银氨溶液 ! 配位使溶液中游离的_Ag⁺_浓度降低","银离子与氨配位有利于银盐溶解，碘化银的溶度积更小，在题设条件下难溶解。","按碘的价态求归中比例","量 球紫/IO₃⁻ 1 球紫/I⁻ 5 得5e⁻ 共失5e⁻ IO₃⁻＋5I⁻＋6H⁺_→_3I₂＋3H₂O","两种价态的碘都变为零价。六个碘原子配成三个碘分子，最后用氢离子和水配平。"],
   ["C2025-江西-16","棕刚玉烟尘的提镓支路","路 雾/烟尘 杯/滤液 柱/树脂 浸取 富集 用滤液的_pH_查铝的形态","先找强碱区的优势微粒","衡 杯/滤液1 pH＝14.78 分布图的右侧 读取占比最高的曲线 铝主要以_[Al(OH)₄]⁻_存在","沿给定 pH 作竖线，同一元素不同形态中，交点最高者占比最大。","按分子筛组成检查补铝量","合 晶/分子筛 球灰/Al/1份 球蓝/Si/1份 - - KAlSiO₄·1.5H₂O_中_Al∶Si＝1∶1","按硅的物质的量计算所需的铝，再扣除原滤液已有的铝。补铝是为了调节原料比例。"],
   ["C2025-湖南-16","深海结核中的镍钴锰","列 矿/多金属结核 气/还原剂 杯/浸出液 滤/不溶渣 ! 浸出时哪些元素变价？","比较锰和硫的得失电子","氧 SO₂ SO₄²⁻ ＋4→＋6 MnO₂ Mn²⁺ ＋4→＋2 2 每还原一份_MnO₂_消耗一份_SO₂","锰每降两价需要两个电子，二氧化硫中的硫可恰好提供两个电子。","按溶解性把锰与硅分开","分 矿/浸出物 杯/Mn²⁺/进入滤液 石/SiO₂/留在固相 过滤 - 浸出率只计算进入目标相的部分","二氧化硅不参与该还原浸出，过滤后仍在渣中。锰进入溶液，供后续分离。"],
   ["C2025-贵州-16","铜浮渣中铅的氯化物","列 矿灰/浮渣 杯/盐酸 晶/氯化铅 ! 盐酸浓度怎样影响溶解度？","把溶解度极小值两侧分开","谷 溶解度 盐酸浓度 同离子效应 配位作用","氯离子浓度开始增加时抑制氯化铅溶解。浓度较高时形成可溶氯配合物，溶解度回升。","分清过滤和结晶的先后","路 杯/热浸出液 滤/趁热过滤 晶/析晶 除渣 冷却 冷却太早会使目标物和滤渣混合","先除去热浸出液中不溶的杂质，再利用温度变化让盐结晶。"],
   ["C2026-江西-16","粗氢氧化铟的萃取除杂","列 沉白/粗In(OH)₃ 萃/萃取体系 瓶/维生素C ! 先判断铁是否随铟进入同一相","用维生素C改变铁的价态","迁 杯黄/Fe³⁺ 杯绿/Fe²⁺ 还原 得 1 二价铁进入萃取相的比例较小","对照铁的分配率，先将三价铁转成二价铁，有利于减少它随铟进入萃取相。","除铅还要比较两种难溶盐","变 杯/含铅溶液 沉白/PbSO₄ 硫酸根 沉淀 Pb²⁺＋SO₄²⁻_→_PbSO₄↓","在题设候选酸中，硫酸还能通过生成比氯化铅更难溶的硫酸铅降低铅含量。"],
   ["C2026-湖南-16","硫化铅精矿与胺浸","路 矿灰/硫化铅 杯/胺浸液 块灰/高纯铅 氧化浸取 回收 铅和硫在氧化后分别去了哪里？","先把硫与铅的去向分开","分 矿/PbS 盐白/PbSO₄/再作胺浸 盐黄/单质硫/分离 氧化 - 固体中仍有需要提取的铅","加压氧化后，先区分生成的硫单质和含铅固体。接下来追踪硫酸铅中的铅。","乙二胺使铅进入液相","变 沉白/PbSO₄ 杯/含铅配合物 胺浸 氮提供孤电子对 游离_Pb²⁺_浓度下降，促进溶解","乙二胺的氮原子可以与铅配位。配位改变铅的存在形式，铅的化合价仍为正二价。"],
   ["C2026-重庆-15","金精矿的硫代硫酸盐浸金","路 矿金/精矿 杯/浸金液 块金/金属金 浸出 回收 分清配体和氧化剂","把金原子和配体分开计","络 Au⁺ S₂O₃²⁻ 2 两个配体 ＋1－2×2＝－3 按电荷计数 [Au(S₂O₃)₂]³⁻_中金为＋1价","每个硫代硫酸根带两个单位负电荷。由配离子的电荷可知一个金原子失去一个电子。","按氧气接受的电子数配平","氧 4Au 4Au⁺ 失4e⁻ O₂ 4OH⁻ 得4e⁻ 4 每消耗_1_mol_O₂_可氧化_4_mol_Au","上行只标金的价态。碱性环境中一分子氧气得到四个电子，结合水生成氢氧根。"],
   ["C2025-广东-18","多金属精矿的铁铜镍分离","分 矿/多金属矿 盐红/铁的氧化物 杯/铜镍支路 分离 - 从除铁步骤检查酸度的影响","先配平铁的氧化过程","氧 4Fe²⁺ 4Fe³⁺ 失4e⁻ O₂ 2H₂O 得4e⁻ 4 氧化时每消耗_1_mol_O₂_需_4_mol_H⁺","将铁的氧化和水解分开，先由电子守恒确定氧气和亚铁离子的计量比。","再减去氧化时消耗的酸","比 水解释酸 12 氧化耗酸 4 12_mol 4_mol 每除去_4_mol_铁，净生成_8_mol_H⁺","四摩尔三价铁转成氧化铁时释放十二摩尔氢离子。合并后仍产酸，故需调节酸度。"],
   ["C2025-黑吉辽蒙-16","废渣中锌和铅的分离","分 矿灰/废渣 杯/滤液 滤/滤渣 氧化浸出 - 分别追踪锌和铅","锌配位，铅留在固体中","分 盐灰/氧化浸出 杯/锌氨配离子 沉白/PbSO₄ 溶解 难溶 先分流，再浸铅","氨参与锌的配位溶解，硫酸铅在这一步不发生变化。","核对酒石酸铅热解的原子数","衡 盐白/PbC₄H₄O₆ 4个碳_→_4CO 4个氢_→_2H₂O 氧共_4＋2＝6 剩下的是单质铅","把一份酒石酸铅中的碳、氢分给气态产物。最后用氧原子数检查。"],
   ["C2026-云南-15","废印刷电路板中的金属","分 铜/电路板 杯/滤液1 滤/滤渣1 稀盐酸 - 关注铜、镍、银、金的去向","比较两次浸出的金属","分 铜/电路板 杯绿/Ni²⁺/首次滤液 矿金/铜银金/首次滤渣 稀盐酸 - 再用稀硝酸浸铜银，金留在固体中","第一步稀盐酸溶解镍。第二步用稀硝酸，铜和银进入溶液。","用氯离子分出银","变 杯蓝/含银和铜 沉白蓝/白色沉淀 加KCl 过滤 Ag⁺＋Cl⁻_→_AgCl↓","银离子生成氯化银沉淀，铜仍留在滤液中。不能把全部滤液都按银盐计算。"],
   ["C2026-广东-18","金精矿中的锑和贵金属","列 矿金/精矿 滤/浸出后过滤 杯/滤液 ! 看各元素进入哪一相","按含锑配离子找滤液","分 矿/酸浸物 杯/含锑配离子 矿金/金和银 过滤 滤泥 贵金属要从滤泥支路回收","用流程中已标出的配离子确定锑的去向，金和银进入另一支路。","从含锑溶液到锑单质","变 杯/含锑溶液 块灰/锑 铁粉 还原 元素由正价回到零价","铁粉提供电子。沉锑后要先分离固体，再追踪含铁滤液的利用。"],
   ["C2026-江苏-14","含铷黑云母与十二胺的浮选","列 矿黑/黑云母 瓶/十二胺 杯水泡/浮选 ! 矿物表面带负电荷","酸性条件下先看氨基","变 球蓝/R—NH₂ 球蓝/R—NH₃⁺ 结合H⁺ 正电荷 R_表示长烃基","pH 降低时，氨基更易接受质子，生成带正电的粒子。","疏水端朝外，带电端吸附","浮 黑云母 长烃基疏水 正负电荷吸引，有利于矿物上浮","带正电的头部吸附在带负电的表面，烃基伸向外侧，使表面更疏水。链长只作示意。"],
   ["C2026-河南-15","废芯片中的铜和浸出试剂","路 片/废芯片 炉/焙烧 杯/浸出液 - 浸出1 从铁的价态判断试剂怎样再生","浸出时铜失电子","氧 Cu Cu²⁺ 失2e⁻ 2Fe³⁺ 2Fe²⁺ 得2e⁻ 2 一份铜对应两份三价铁","三价铁是氧化剂。铜进入滤液时产生二价铁。","电解时让两种转化倒过来","分 槽/电解 块铜/Cu/阴极 杯黄/Fe³⁺/阳极 得电子 失电子 阴极回收铜，阳极再生氧化剂","阴极铜离子得电子，阳极亚铁离子失电子。分别检查两极电子数相等。"],
   ["C2026-福建-14","废催化剂提钨中的除磷步骤","路 盐灰/催化剂 杯/碱浸液 滤/滤渣2 碱浸 除磷 从题给的_pH_分布表入手","在分布表中定位磷酸根形态","衡 纸/pH＝10 7.2＜10＜12.3 主要为_HPO₄²⁻ 含一个可解离的氢 不能把全部磷都写成_PO₄³⁻","把给定酸碱度代入分布范围，确定占比最高的含磷粒子。","引入三价铁使磷转入固相","合 沉白/磷酸铁 杯黄/Fe³⁺ 杯/HPO₄²⁻ - - Fe³⁺＋HPO₄²⁻_→_FePO₄↓＋H⁺","根据题给含铁盐的转化关系写最终沉淀。补一个氢离子后电荷守恒。"],
   ["C2026-四川-17","湿法炼锌浸渣中铅的回收","路 矿灰/脱硫浸渣 杯/含铅溶液 块灰/铅 浸取 电解 留意氯离子的浓度","氯离子既参与沉淀也能配位","变 沉白/PbCl₂ 杯/[PbCl₄]²⁻ 加过量Cl⁻ 配位 PbCl₂＋2Cl⁻_⇌_[PbCl₄]²⁻","过量氯离子可促进难溶盐转成可溶配合物。配位过程中铅仍为正二价。","阴极析铅需要几个电子","迁 球灰/Pb(Ⅱ) 块灰/Pb ＋2→0 得 2 得到_1_mol_铅需_2_mol_电子","按铅元素计，含铅物质在阴极被还原，铅从正二价降至零价。"],
   ["C2025-甘肃-16","铜冶炼烟尘的分段处理","路 雾/烟尘 炉/600℃ 杯/浸出液 焙烧 浸取 为什么选择这个温度？","把三个温度放在同一数轴","温 560℃＜600℃＜680℃","此温度已超过三氧化二砷沸点和硫酸铜分解温度，尚未达到硫酸锌的分解温度。","水浸先分离可溶锌盐","分 盐灰/焙烧物 杯/硫酸锌/水浸液 盐黑/氧化铜等/待酸浸 水浸 留渣 难溶的硫酸铅也留在渣中","按溶解性先分出锌，再用酸把氧化铜转入溶液。"],
   ["C2026-黑吉辽蒙-16","氧压氨浸后制镍粉","路 矿黑/镍矿 杯/滤液1 盐灰/镍粉 氨浸 还原 追踪每个镍结合的氨","数六氨合镍离子的配体","络 Ni²⁺ NH₃ 6 一个镍离子 六个氨分子 配体计数图 氨是中性配体，离子仍带两个正电荷","先按浸出液中的配离子配氨，图示只表示配体个数。","氢还原时再数能结合的质子","量 球白/H⁺ 2 氨/NH₃ 2 生成2份 需2份 H₂失两个电子，对应两个H⁺","每份二价镍还原需要两个电子。选 x＝2 时释放的两份氨能结合两份质子。"],
   ["C2026-湖北-16","赤铁矿制电池级磷酸铁","路 矿红/赤铁矿 杯/混酸浸出 盐白/磷酸铁 预处理 氧化 观察预处理对矿石表面的影响","裂纹增加了能接触酸的表面","裂 预处理 矿石 微裂纹 接触面积增大，有利于浸出","酸液能深入新增的微裂纹，更多矿物表面参与反应。","检查沉铁之前的价态","迁 杯绿/Fe²⁺ 杯黄/Fe³⁺ 氧化 失 1 Fe³⁺＋PO₄³⁻_→_FePO₄↓","产物要求三价铁。计算沉淀条件时要用游离磷酸根浓度。"],
   ["C2025-重庆-15","粗硒提纯中的相态变化","路 盐灰/粗硒 炉/热解 冷/冷凝 转化 - 哪个中间体把硒带入气相？","由铝的价态确定硒的价态","衡 盐灰/Al₂Se₃ 2×3＋3x＝0 3x＝－6 x＝－2 氢化阶段硒的化合价不变","三份硒承担六个单位负价，氢化产物中硒仍为负二价。","沿气体支路找目标元素","变 气/含硒气体 盐灰/高纯硒 热解 冷凝 题给_H₂Se_的沸点为_231_K","先按沸点判断含硒中间体所处物相，再按热解产物判断硒的回收位置。"],
   ["C2026-贵州-16","含钪铝渣中铝和钪的分流","列 矿/铝渣 杯/碱浸液 杯/酸浸液 萃/萃取体系 ! 每次分离都要标出钪所在的相","碱浸先把铝转入液相","变 沉白/Al(OH)₃ 杯/[Al(OH)₄]⁻ 强碱 溶解 Al(OH)₃＋OH⁻_→_[Al(OH)₄]⁻","氢氧化铝具有两性。铝随碱浸液分出，含钪部分再酸浸。","按萃取后的两相标离子","分 萃/萃取后 杯/有机相/钪和铁 杯/水相/镁 - - 洗去铁后再反萃取钪","按题给分配情况标记去向。两支箭头表示分流，不表示实际分层顺序。"],
   ["C2025-河北-16","铬铁矿煅烧的氧气用量","列 矿黑/铬铁矿 炉/煅烧 气/氧气 杯/浸取液 ! 注意铁和铬均可能变价","一个化学式单位共失几个电子","比 一个Fe 1 两个Cr 6 失1e⁻ 失6e⁻ Fe(CrO₂)₂_共失去七个电子","二价铁升一价，两个三价铬各升三价，不能只计算铬。","取七和四的最小公倍数","量 矿黑/铬铁矿 4 对红/O₂ 7 失28e⁻ 得28e⁻ 矿物与氧气的物质的量比为_4∶7","一分子氧气可得四个电子。统一到二十八个电子，再配其余物质。"],
   ["C2025-河南-15","贵金属合金粉的分步处理","列 盐灰/合金粉 球灰/铁 球银/铑 球白/铂 ! 先预测哪些元素进入滤液1","利用金属活动性差异除铁","分 盐灰/合金粉 杯绿/Fe²⁺/滤液1 盐灰/铑和铂/滤渣 溶解 保留 除去铁不等于已经分开铑和铂","铁能和非氧化性酸反应，贵金属铑和铂保留在固体中。","回收率要检查全部含铑支路","合 盐灰/回收铑 滤/固相含铑 杯/液相含铑 - - 总回收量等于各支路回收量之和","沿后续分离逐支追踪铑，尤其要检查滤液中是否仍有可回收的铑。"],
   ["C2025-四川-17","高氯烟道灰中的铜锌回收","路 雾/烟道灰 杯/浸出液 沉绿/碱式盐 浸取 沉淀 先查氯化物和氧化物的溶解性","用水区分易溶盐与难溶物","分 雾/烟道灰 杯/可溶氯化物 盐黑/难溶氧化物 水浸 留渣 不要假定所有铜都在同一支路","同一元素以不同化合物存在时，水浸后的去向可能不同。","由碱式碳酸铜反查阴离子","合 沉绿/碱式碳酸铜 球蓝/CO₃²⁻/一份 球灰/OH⁻/两份 - - Cu₂(OH)₂CO₃_含两份二价铜","碳酸根提供两个单位负电荷，另外两个由氢氧根提供。配平时还需核对碳、氯守恒。"],
   ["C2025-湖北-16","萤石制氟化钠的含钛路线","列 石/萤石 盐白/TiO₂ 瓶/氢氧化钠 晶/氟化钠 ! 追踪钙的去向","钙和氟分别进入哪种产物","分 石/CaF₂ 盐白/CaTiO₃/含钙固体 杯/NaF/含氟液相 - - TiO₂_参与生成钛酸钙","钙固定在钛酸钙中，氟进入氟化钠。二氧化钛参与反应。","按氟原子守恒核对系数","量 石/CaF₂ 1 晶/NaF 2 含2份氟 含2份氟 每份萤石需要两份_NaOH","一份氟化钙含两个氟，需配两个钠。再补一份水检查氢氧守恒。"],
   ["C2025-海南-15","含铜废耐火砖的加压氨浸","路 砖/废耐火砖 杯/铜氨溶液 盐黑/含铜产物 氨浸 分解 按原砖质量的_12%_确定铜的基数","由氧气受电子数定铜氧比","氧 2Cu 2Cu²⁺ 失4e⁻ O₂ 4OH⁻ 得4e⁻ 4 两份铜对应一份氧气","先不处理配位。每个铜失去两个电子，一分子氧气能接受四个电子。","根据铜氨配离子补配体","络 Cu²⁺ NH₃ 4 四份氨 配一份铜 按配体计数 两份铜共需八份配位氨","氨不带电。配位不会改变铜的化合价，铜氧比仍为二比一。"],
   ["C2026-山东-17","铜阳极泥中银的配位回收","分 矿灰/阳极泥 块金/金 块银/银 分步回收 - 沿含银支路找配位步骤","由难溶银盐得到银氨配离子","络 Ag⁺ NH₃ 2 银氨配离子 两份氨 配体均不带电 Ag⁺＋2NH₃_⇌_[Ag(NH₃)₂]⁺","配位降低游离银离子浓度，促进氯化银溶解。","区分游离银和总银","变 沉白/AgCl 杯/银氨溶液 氨水 配位溶解 Ksp＝c(Ag⁺)·c(Cl⁻)","计算溶度积只代入游离银离子浓度。已进入配离子的银不能再算一次。"],
   ["C2022-江苏-14","硫铁化合物除铬和受热残重","列 盐黑/纳米FeS 杯/含铬废水 矿金/FeS₂ 秤/残重 ! 两个问题分别使用不同的硫铁化合物","FeS 中铁和硫都能供电子","氧 FeS Fe(Ⅲ)和S 失3e⁻ Cr(Ⅵ) Cr(Ⅲ) 得3e⁻ 3 铁失一个电子，硫失两个电子","一份硫化亚铁正好提供把一份六价铬还原为三价铬所需的电子。","再按铁守恒核对二硫化铁残重","比 FeS₂ 120 固体 80 120_g 约80_g 800℃时残余质量约为初始的66.7%","取一摩尔二硫化铁，残留一摩尔铁原子。若为氧化铁，半摩尔正好约八十克。"],
   ["C2022-江苏-16","含铈废渣的酸浸与萃取","路 矿灰/含铈渣 杯/酸浸液 萃/分相 H₂O₂ 萃取 先看过氧化氢中氧的化合价","过氧化氢在酸浸中作还原剂","氧 H₂O₂ O₂ 失2e⁻ 2CeO₂ 2Ce³⁺ 得2e⁻ 2 1份过氧化氢还原2份四价铈","两个氧各升一价，两个铈各降一价。再用氢离子与水配平。","正萃取与反萃取的酸度相反","变 杯/水相 萃/分配平衡 萃取 释放H⁺ 提高酸度有利于逆向的反萃取","正向过程产生氢离子。先降低过大的酸度有利于萃取，反萃取则相反。"],
   ["C2024-江苏-14","废钕铁硼回收中的热重平台","列 块灰/磁性合金 杯/含钕溶液 秤/受热样品 ! 比较相邻平台的质量差","先扣除前一平台到后一平台的失重","比 前一平台 7.6 后一平台 6.72 7.60_mg 6.72_mg Δm＝0.88_mg","本段逸出的是二氧化碳。按每毫摩尔四十四毫克换算，得到0.020 mmol。","由逸出气体反推碳酸根","量 球灰/钕 2 氧/CO₂ 1 0.040mmol 0.020mmol n(Nd)∶n(CO₃²⁻)＝2∶1","每份二氧化碳对应一份碳酸根。钕不随气体离开，用样品中钕的总量相除。"],
   ["C2024-福建-11","锂云母提锂中的沉淀转化","路 矿/锂云母 沉白/磷酸锂 杯/含锂滤液 沉锂 转化 先数沉淀中的磷酸根","两份磷酸锂提供两份磷酸根","量 盐白/Li₃PO₄ 2 盐白/Ca₃(PO₄)₂ 1 含2份磷 含2份磷 2份磷酸锂转为1份磷酸钙","溶解两份磷酸锂，再与三份钙离子生成一份磷酸钙。","按方程式方向合并平衡常数","衡 沉白/沉淀转化 Li₃PO₄溶解两次 平衡常数为m² 磷酸钙析出乘1/n 总平衡常数为_m²/n","反应式乘二，平衡常数平方。析出与溶解方向相反，取溶度积的倒数。"],
   ["C2024-河北-16","石煤提钒的离子交换支路","路 矿黑/石煤 炉/焙烧 柱/离子交换 水浸前 分离 回收率要检查稀溶液去向","低浓度含钒液仍含目标物","回 柱/离子交换 杯/洗脱液 瓶/稀含钒液 稀液返回富集 回流可减少随废液损失的钒","低浓度部分不直接沉钒，送回离子交换步骤再富集。","碱性增强时检查有效铵根","变 球蓝/NH₄⁺ 氨/含氨微粒 加OH⁻ 平衡移动 NH₄⁺＋OH⁻_⇌_NH₃·H₂O","铵根浓度降低会妨碍铵盐析出。减少氯化铵用量也有类似影响。"],
   ["C2024-安徽-15","阳极泥逐级浸取金银","路 矿灰/阳极泥 滤/浸渣1 杯/浸出液2 第一次 第二次 分别找铜、金、银的出口","氯化物体系中金银分流","分 盐灰/浸渣1 杯黄/含金配离子 沉白/AgCl/留渣 浸出 - [AuCl₄]⁻_中的金为正三价","先除铜，再按氯化银难溶、金形成可溶配离子区分去向。","按电子守恒配平金的还原","氧 3N₂H₄ 3N₂ 失12e⁻ 4Au(Ⅲ) 4Au 得12e⁻ 12 每份肼供4个电子，每份金需3个","统一到十二份电子。肼与金的物质的量之比为三比四。"],
   ["C2024-广西-15","甘蔗渣辅助浸取软锰矿","合 杯/浸取液 矿黑/软锰矿 瓶/水解液 - - 检查有机物在浸取中的作用","还原糖把四价锰转入溶液","迁 盐黑/MnO₂ 杯/Mn²⁺ 还原 得 2 难溶固体转成可溶二价锰盐","水解液中的还原糖失电子，二氧化锰中的锰降两价。","利用沉淀条件分步除杂","路 杯/含锰浸液 沉褐/除铁铝 沉黑/除铜 调pH 硫化物 逐步核对锰仍在液相","先算各金属离子在给定酸碱度下的剩余浓度。除铁铝后再利用硫化物沉铜。"],
   ["C2024-江西-15","独居石分解后磷的去向","分 矿/独居石 滤/固相 杯/滤液 碱分解 - 先找磷酸根所在支路","磷酸根从矿物转到钠盐中","变 矿/CePO₄ 杯/含磷酸钠 碱分解 磷仍为＋5价 磷的价态未变，跟踪组成即可","原料中的磷与产物中的磷都在磷酸根中。利用钠盐易溶判断它在滤液中。","析晶后检查剩余物料","分 杯/浓缩滤液 晶/磷酸钠晶体 杯/含碱母液 结晶 剩余 母液中的余碱可以循环利用","把晶体和母液分开标记，未参与反应的碱留在母液中。"],
   ["C2024-湖南-16","贵金属回收中的银氯配合物","列 矿灰/阳极泥 瓶/氯化钠 杯/含银体系 ! 氯离子增加时银会留在哪一相？","先沉淀，再考虑过量氯离子","路 杯/含银溶液 沉白/AgCl 杯/银氯配合物 加Cl⁻ 过量 若要保留氯化银，氯离子浓度有上限","加入氯离子可沉银，浓度过高又促进配位溶解。","分布分数乘以总浓度","衡 杯/溶液中银 先定位氯离子浓度 读取目标曲线纵坐标 得分布分数α c(配离子)＝0.075α_mol/L","原图纵坐标是比例。含一个银原子的配合物浓度才等于该比例乘银的总浓度。"],
   ["C2024-甘肃-15","高炉渣和烟气的协同回收","合 盐白/钙产品 矿灰/高炉渣 气/烟气 - - 追踪钙盐的转化","两种钙盐共用同一阳离子","变 沉白/CaSO₄ 沉白/CaCO₃ 引入CO₃²⁻ 转化 CaSO₄＋CO₃²⁻_⇌_CaCO₃＋SO₄²⁻","从硫酸钙溶解出发，再反向使用碳酸钙的溶解平衡。","约去钙离子得到常数比","衡 沉白/碳酸钙 原盐溶解乘Ksp 新盐析出除以Ksp 分母是Ksp(CaCO₃) 碳酸钙越难溶，转化越有利","两种盐的阴阳离子比均为一比一，两个溶度积都只用一次。"],
   ["C2024-贵州-16","煤气化渣制含钠正极材料","路 矿黑/煤气化渣 杯/酸浸液 炉/焙烧 酸浸 碱沉 先按元素而非原料计量","从原料比换算钠铁原子比","比 钠 18 铁 24 9×2＝18 8×3＝24 n(Na)∶n(Fe)＝18∶24","九份碳酸钠中有十八份钠，八份四氧化三铁中有二十四份铁。","以一个铁为单位找空位","量 球灰/Fe 4 球蓝/Na 3 4份铁 3份钠 Na₁₋ₓFeO₂_中_1－x＝3/4","每四个铁只对应三个钠，钠占位率为四分之三，空位比例为四分之一。"],
   ["C2022-河北-15","黄铁矿红渣制铵铁蓝","路 盐红/红渣 杯/酸浸液 晶蓝/铵铁蓝 酸浸 多步转化 还原工序中黄铁矿提供多少电子？","单独考察不生成单质硫的支路","迁 矿金/FeS₂ 杯/硫酸根 每个硫 失 7 S从－1价升至＋6价","二硫化铁中铁为正二价。两个硫各失七个电子，铁在本步仍是二价。","用三价铁接受这些电子","比 失电子 14 得电子 14 2×7 14×1 一份FeS₂对应七份Fe₂(SO₄)₃","每份硫酸铁含两份三价铁，所以十四份三价铁对应七份硫酸铁。"],
   ["C2023-广东-18","镍钴浸出液的还原配位","列 杯/浸出液 盐白/亚硫酸盐 瓶/氨水 ! 先处理变价，再处理配位","亚硫酸根提供两个电子","氧 SO₃²⁻ SO₄²⁻ 失2e⁻ 2Co³⁺ 2Co²⁺ 得2e⁻ 2 每份亚硫酸根可还原两份三价钴","硫升两价，钴只降一价。氧化还原计量与氨配体个数无关。","区分铵根和可配位的氨","变 球蓝/NH₄⁺ 氨/NH₃ 失去H⁺ 酸碱平衡 氨分子中的氮可以提供孤电子对","根据氨的酸碱平衡判断可供配位的氨。铵根中氮的四个价键已形成。"],
   ["C2024-广东-18","电解铝炭渣提镓的膜分离","路 炭/炭渣 杯/含镓液 槽/膜分离 浸出 加氯化物 先查含镓微粒的电性","配位把阳离子变成阴离子","络 Ga³⁺ Cl⁻ 4 四个氯离子 ＋3－4＝－1 仅示意数量 [GaCl₄]⁻_可通过阴离子交换膜","氯离子浓度增加有利于形成氯配离子，加入氯化钠无需同时提高酸度。","铁的同类配离子会干扰迁移","膜 [GaCl₄]⁻ [GaCl₄]⁻ 含镓液 接收相 [FeCl₄]⁻_同样是阴离子","提前用铝还原三价铁，可减少四氯合铁酸根与含镓阴离子共同迁移。"],
   ["C2022-湖南-17","钛渣氯化与杂质分离","路 矿灰/钛渣 炉/氯化 瓶/粗TiCl₄ 碳参与 降温 为什么要把两个反应联系起来？","在相同温度比较自由能变化","能 氯化 碳氧化 600℃下总反应的ΔG为负","在同一温度取两条曲线的值。按化学计量配合反应，产氧与耗氧相抵，再把自由能变化相加。","按新引入的杂质排工序","路 瓶/粗产品 块灰/铝除钒 瓶/纯TiCl₄ 先除钒 再除硅铝 除钒时还会引入氯化铝","若先除铝，后续使用铝除钒又会引入含铝杂质，前一步就不彻底。"],
   ["C2023-河北-16","铜包钢分离与氯化亚铜回收","分 板/铜包钢 杯/含铜液 块灰/钢 氨浸 - 从配位氨的数目算耗酸量","两个氨配体各接受一个质子","络 Cu⁺ NH₃ 2 一价铜 两个配体 电荷为＋1 2NH₃＋2H⁺_→_2NH₄⁺","酸化让配体转化为铵根，配合物解离，释放一价铜。","氯离子与一价铜沉淀","合 沉白/CuCl 球铜/Cu⁺ 球蓝/Cl⁻ - - Cu⁺＋Cl⁻_→_CuCl↓","铜的价态没有改变。真空干燥能减少产物与氧气接触，防止氧化。"],
   ["C2024-黑吉辽-16","载金硫化矿氧化的电子计数","列 矿金/FeS₂ 杯/含铁溶液 沉褐/沉铁 ! 把铁和硫分开标价","按一个化学式单位分别计数","比 铁 1 硫 14 升1价 2×7＝14 二价铁变三价铁，负一价硫变六价硫","两个硫都变成硫酸根，不能漏算第二个硫。一个化学式单位共失十五个电子。","从三价铁到除杂用的胶体","变 杯黄/Fe³⁺ 杯茶/氢氧化铁胶体 水解 吸附 胶体颗粒有较大的比表面积","调节酸度使三价铁水解，利用胶体的吸附作用使杂质随含铁固体分离。"],
   ["C2022-辽宁-16","辉铋矿和软锰矿的联合处理","合 炉/联合焙烧 矿灰/辉铋矿 矿黑/软锰矿 - - 追踪过量二氧化锰中的锰","比较两种锰氧化物的价态","变 盐黑/MnO₂ 盐黑/Mn₂O₃ 焙烧 过量部分 Mn_由＋4价变成＋3价","按氧为负二价计算。三氧化二锰中两个锰原子的化合价之和为正六。","酸浸还原时按两个锰配电子","量 球灰/Mn(Ⅲ) 2 球蓝/电子 2 两个锰 各得一个 Mn₂O₃_中两份锰共得两个电子","若产物是二价锰，一份三氧化二锰需要两份电子。配平后还要核对酸性介质中的氢和氧。"],
   ["C2024-山东-18","铅精矿热浸液的置换","路 矿灰/铅精矿 杯/浸出液 盐灰/富银铅泥 热浸 置换 铅和银在氯配合物中各为几价？","先按配体数反推价态","列 球灰/[PbCl₄]²⁻/铅为＋2价 球银/[AgCl₂]⁻/银为＋1价 ! 每个氯离子带一个单位负电荷","配离子的电荷不等于中心金属的化合价。加回氯离子对应的电荷数即可。","按金属间的电子转移定比例","氧 Pb [PbCl₄]²⁻ 失2e⁻ 2[AgCl₂]⁻ 2Ag 得2e⁻ 2 一份铅能置换两份银","铅失两个电子，两个一价银各得一个。两份银配离子恰好提供四份氯离子。"],
   ["C2024-海南-15","锰锌铁氧体回收中的沉锰","合 沉黑/二氧化锰 杯浅/Mn²⁺ 杯紫/MnO₄⁻ - - 两路锰都变为同一价态","以一份锰为单位标价","合 球黑/目标＋4价 球灰/原来＋2价 球紫/原来＋7价 需失2e⁻ 需得3e⁻ 由低价到高价时失去电子","高锰酸根里四个氧共显负八价，锰为正七价。生成二氧化锰时，每个锰得到三个电子。","把电子数配成六","氧 3Mn²⁺ 3MnO₂ 失6e⁻ 2MnO₄⁻ 2MnO₂ 得6e⁻ 6 两种反应物的用量比为3∶2","两路一共生成五份二氧化锰。再按介质补氢、氧，核对总电荷。"],
   ["C2023-北京-18","银锰精矿浸银时的氯配位","列 盐黑/Ag₂S 杯黄/含Fe³⁺ 杯/含Cl⁻ ! 分别查银和硫的价态","先分清谁提供电子","氧 S²⁻ S 失2e⁻ 2Fe³⁺ 2Fe²⁺ 得2e⁻ 2 硫化银中硫的化合价由−2到0","一份硫化银中的硫提供两个电子，由两份三价铁接收。银仍为正一价。","再按一份硫化银算配体","量 球银/Ag⁺ 2 球绿/Cl⁻ 4 两个银 四个配体 每个银结合两个氯离子","一份硫化银生成两份[AgCl₂]⁻，配入四份氯离子。剩余三价铁也会消耗后续加入的铁粉。"],
   ["C2024-北京-18","黄铜矿焙烧后用水浸铜","路 矿金/黄铜矿 炉/焙烧 杯蓝/浸出液 通空气 加水 分段观察铜浸出率随温度的变化","对照两种含铜物质的水溶性","分 盐铜/焙烧产物 杯蓝/CuSO₄/进入水相 盐黑/CuO/留在固相 易溶 难溶 铜的总量与水能浸出的量要分开","低于425 ℃时，生成的硫酸铜逐渐增多。温度过高时，部分铜转成难溶的氧化铜。","再看置换后固体里的铁","变 盐铜/粗铜和余铁 块铜/除铁后的铜 稀酸浸洗 铁进入溶液 避免精炼时铁在阳极失电子","过量铁有利于置换完全，残铁进入电解槽却会消耗电量，因而还需酸浸。"],
   ["C2024-浙江（6月）-18","铅锌矿综合利用中的卤素鉴别","列 管/D的溶液 滴/碱液 管/反应液 ! 从反应液里的共存离子入手","先排除硫酸根干扰","分 杯/酸化后的液体 沉白/BaSO₄ 杯/含卤离子 沉淀 取清液 选用硝酸钡以免引入氯离子","水解产生的硫酸根可能与银离子形成微溶盐，先用钡离子将其除去。","再观察加入银离子后的现象","列 管无白/AgCl/白色 管无浅/AgBr/浅黄色 管/AgF/易溶 ! 在题设候选范围内比对","结合题给的氟化银溶解性判断。若候选中有氟离子，无沉淀也可能是有效信息。"],
   ["C2025-四川-13","高钾磷矿炉气的水洗分离","路 炉/电炉 气/混合炉气 洗/水洗 导出 冷却 区分降温和溶解的作用","跟踪水洗时的两种物质","分 气/炉气 盐浅/P₄/凝聚相 气/CO/尾气 冷却 随气流 看物质是否仍留在气相","磷蒸气遇冷凝聚，一氧化碳继续随气流离开。两者的分离来自物态变化。","对照溶解与凝聚","列 杯/均一溶液 沉浅/水下的磷 ! 凝聚后可形成独立的相","白磷难溶于水，冷凝下来的磷与水仍分相。水在这里起冷却作用。"],
   ["C2022-浙江（6月）-24","尖晶石加炭氯化的两个作用","列 矿白/MgAl₂O₄ 炭/炭 气黄/氯气 ! 先查不加炭时生成的气体","跟踪生成的氧","合 气/CO 对红/生成的O₂ 炭/炭 - - 炭消耗氧并放出热量","消耗生成物氧气有利于原吸热氯化反应向右进行。炭氧化放出的热量也有利于反应。","按产物的物态查杂质","分 炉/高温反应器 气/AlCl₃等 盐白/MgCl₂等 气态 固态 残炭会留在固相里","输送含氯化铝的气体时要防止降温凝华。炭若始终过量，又会影响固体氯化镁的纯度。"],
   ["C2025-黑吉辽蒙-11","稻草辅助浸出高锰钴矿","合 杯/浸出液 矿黑/高锰钴矿 麦/稻草 酸浸 - 判断是否每种金属都经历还原","只追踪少量铁的去向","变 盐红/Fe₂O₃ 沉褐/FeOOH 浸出后 沉铁 氧化铁里铁显＋3价","选少量铁作检验对象。氧化铁里三个氧共显负六价，两个铁共显正六价。","把产物拆成氧和羟基","列 球灰/Fe/+3 球红/O/−2 球蓝/OH/−1 ! FeOOH中各部分化合价代数和为零","羟基整体为负一价，另一个氧为负二价，铁仍为正三价。仅凭锰、钴的变价无法推及铁。"],
   ["C2026-四川-11","刚玉灰富集镓时的放气量","路 矿白/刚玉灰 炉/煅烧 杯/浸出液 加碱 酸浸 先看原料中有哪些含铝组分","单独列出氧化铝与纯碱的反应","量 盐白/Al₂O₃ 1 氧/CO₂ 1 1_mol 1_mol 该支路另生成2_mol偏铝酸钠","若只考虑氧化铝和碳酸钠生成偏铝酸钠，按碳守恒可确定二氧化碳的量。","回到含钾的混合原料","分 矿白/混合原料 盐白/含钠铝酸盐 盐白/含钾铝酸盐 - - 警惕把单一反应的比例套到混料","题设还有含钾原料和其他含铝组分，铝存在多条转化路径。只凭氧化铝的量不能确定总放气量。"],
   ["C2026-黑吉辽蒙-12","铜阳极泥提碲时通入适量空气","列 矿黑/阳极泥 杯/含Na₂Te 气/空气 ! 跟踪Te²⁻转化为Te₂²⁻的过程","两个碲原子共失两个电子","迁 球灰/2Te²⁻ 对灰/Te₂²⁻ 平均价升高 失 2 每个碲由−2价变成−1价","产物离子由两个碲原子组成，共带两个负电荷。氧气作氧化剂。","用碱性介质中的氧还原配平","氧 4Te²⁻ 2Te₂²⁻ 失4e⁻ O₂＋2H₂O 4OH⁻ 得4e⁻ 4 每消耗一份氧气生成四份氢氧根","氧气得到电子，与水生成氢氧根。两行相加可判断这一步使溶液碱性增强。"],
   ["C2022-山东-12","高压氢还原制铜粉前的中和","路 矿铜/硫化铜精矿 杯蓝/浸取液 滤/过滤 浸取 中和 先找铁和铜的沉淀区间","把除杂与保留目标分开","分 杯/混合溶液 沉褐/Fe(OH)₃/完全沉淀 杯蓝/Cu²⁺/尚未沉淀 除铁 留铜 锌开始沉淀的pH比铜更高","滤液要用于还原制铜粉，因此要达到铁沉淀完全的下限，同时低于铜开始沉淀的上限。","在同一条数轴取交集","区 选 3.2_≤_pH_＜_4.2","实心点表示可取，空心点表示不可取。后续氢还原会生成氢离子，增大酸度会抑制铜析出。"],
   ["C2022-福建-6","铬铁合金制硫酸铬时沉铁","路 块灰/铬铁合金 杯/浸出液 滤/除杂 稀硫酸 硫化物 查明加草酸前铁的价态","稀硫酸浸铁时的电子转移","氧 Fe Fe²⁺ 失2e⁻ 2H⁺ H₂ 得2e⁻ 2 从金属铁出发得到亚铁离子","铁与稀硫酸反应主要生成二价铁。顺着流程检查，沉铁前没有将其氧化为三价铁的步骤。","用离子电荷确定沉淀组成","合 沉浅/FeC₂O₄ 球绿/Fe²⁺ 球蓝/C₂O₄²⁻ - - 正负电荷等量抵消","亚铁离子和草酸根离子各一份，组成电中性的草酸亚铁。"],
   ["C2024-福建-5","从废线路板回收铜时锡的去向","路 铜/废线路板 盐灰/酸浸余物 杯/滤液2 酸溶 碱溶 从碱溶产物中的锡酸根倒推","锡的价态决定电子数","迁 块灰/Sn 杯/SnO₃²⁻ 0价到＋4价 失 4 氧气接受电子","锡酸根中三个氧共显负六价，离子带两个负电荷，因此锡显正四价。","在碱性介质中再配电荷","量 球蓝/OH⁻ 2 球灰/SnO₃²⁻ 1 共−2 共−2 一份锡还消耗一份氧气","左边补两个氢氧根，右边补一个水分子。核对氧元素，两边各有四个氧原子。"],
   ["C2022-河北-8","溴化锂制冷剂原料的除杂","路 杯溴/含溴的氢溴酸 杯/还原液 滤/除杂 BaS 硫酸 要跟踪新引入的阳离子","钡离子有明确的除去途径","分 杯/还原液 沉白/BaSO₄ 杯/含Br⁻ 沉钡 留在液相 还原时另有单质硫生成","硫化物把溴还原成溴离子，生成单质硫。引入的钡离子可再与硫酸根生成沉淀。","检验吸收液能否直接返回","路 杯/NaOH吸收液 球蓝/Na⁺ 杯/产品溶液 假设回流 随液相 钠盐可溶，后续工序难以除钠","若将烧碱吸收液直接送回，钠离子将随溶液进入产品，影响纯度。"],
   ["C2023-辽宁-10","铬铁矿碱性氧化焙烧后的水浸","路 矿黑/铬铁矿 炉/焙烧 滤/过滤 氧化 水浸 先分开判断铬与铁的去向","六价铬形成可溶性铬酸盐","分 盐黄/焙烧产物 杯黄/含CrO₄²⁻ 盐红/含铁固体 进滤液 留滤渣 按水溶性分流","高温碱性氧化使铬变成正六价，可溶性铬酸盐随水进入滤液。","用焙烧温度核查铁的形态","变 沉褐/Fe(OH)₃ 盐红/Fe₂O₃ 受热 分解 以氢氧化铁作反例","氢氧化铁受热会脱水分解。在题设高温氧化条件下，应考虑更稳定的氧化铁。"],
   ["C2024-黑吉辽-13","用铜屑从锌浸出液脱氯","合 沉白/CuCl 盐铜/铜屑 杯/锌浸出液 浸铜 脱氯 题设只有铜元素变价","找出一价铜两侧的价态","氧 Cu Cu⁺ 失1e⁻ Cu²⁺ Cu⁺ 得1e⁻ 1 低价和高价的铜按等量反应","铜和二价铜离子均变为一价铜。两条路径每份各转移一份电子，因而两种反应物用量相等。","加回形成沉淀所需的氯离子","量 球绿/Cl⁻ 2 沉白/CuCl 2 两份 两份 一份铜与一份二价铜消耗两份氯离子","铜屑若在浸铜时耗尽，脱氯时就缺少还原剂，因而要保留一部分铜屑。"],
   ["C2026-广东-17","铜氨溶液沉淀的耗酸量","列 杯蓝/待测液 杯/等量稀氨水 定/稀硫酸滴定 ! 空白组测的是哪部分耗酸量？","先扣去游离氨的贡献","衡 定/空白校正 总耗酸量 减去氨水耗酸量 沉淀的净耗酸量 按氢离子的物质的量计算","空白组含等量稀氨水。硫酸按每摩尔提供两摩尔氢离子折算。","把两种沉淀折合成等量的铜","比 Cu(OH)₂ 2 碱式盐 1 2份H⁺ 1份H⁺ 比较每份铜对应的羟基数","Cu₂(OH)₂SO₄里两个铜才对应两个羟基。联立总铜量与净耗酸量即可分开两种沉淀。"],
   ["C2026-河南-16","碘水萃取后水层仍显浅色","层 淡 靛 水层 淡黄色 四氯化碳层 含碘 怎样检验碘能否反向进入水相？","交换碘和水的起始位置","变 萃水靛/纯水和碘溶液 管碘/水相显蓝 分液后 加淀粉 取上层水相检验","起初只在四氯化碳中放碘。接触后水相遇淀粉变蓝，说明部分碘又进入水中。","用滴定量比较水相中的碘","量 对紫/I₂ 1 球蓝/S₂O₃²⁻ 2 得2e⁻ 共失2e⁻ 等体积水相可直接比较耗液量","每份碘消耗两份硫代硫酸根。用同一标准液滴定时，耗液越多意味着所取水样中碘越多。"],
   ["C2022-浙江（1月）-4","核对矿物俗名与化学式","列 矿金/黄铜矿 晶白/芒硝 矿白/铝土矿 ! 分清组成元素和结晶水","在黄铜矿中找出全部金属","列 球铜/Cu/1份 球灰/Fe/1份 对黄/S/2份 ! 黄铜矿主要成分为CuFeS₂","黄铜矿同时含铜和铁。只含铜和硫的Cu₂S是辉铜矿的主要成分。","再数芒硝的结晶水","比 Na₂SO₄ 1 H₂O 10 1份 10份 芒硝为Na₂SO₄·10H₂O","结晶水也要计入化学式。区分芒硝与无水硫酸钠。"],
   ["C2025-湖北-18","二价铜还原实验中的沉淀颜色","合 沉红/砖红色沉淀 沉蓝/氢氧化铜 杯/葡萄糖液 加热 - 先找铜价态下降的证据","对比两条受热途径","分 沉蓝/Cu(OH)₂ 沉红/Cu₂O/＋1价 沉黑/CuO/＋2价 还原 分解 颜色不同，铜的价态也不同","砖红色提示氧化亚铜。若还出现黑色固体，应考虑氢氧化铜自身受热分解。","换用锌时先排除余锌干扰","合 管/试剂被还原 盐灰/未反应的锌 盐铜/含铜产物 也能反应 待检验 余锌本身有还原性","残余的锌也能使检验试剂发生氧化还原反应，不能把现象全部归于含铜产物。"],
   ["C2026-北京-19","制备高锰酸钾时的歧化","列 杯锰/锰酸钾 杯紫/高锰酸钾 沉黑/二氧化锰 ! 三种锰的化合价相差多少？","六价锰同时升价和降价","氧 2MnO₄²⁻ 2MnO₄⁻ 失2e⁻ MnO₄²⁻ MnO₂ 得2e⁻ 2 三份锰酸根有两份变成高锰酸根","两份六价锰各升一价，另一份降两价。再按电荷守恒配出右侧四份氢氧根。","从生成物判断碱度的影响","变 杯锰/锰酸根 杯紫/高锰酸根 降低碱度 有利于歧化 对照时统一投料量和反应时间","适当降低氢氧根浓度，平衡向生成高锰酸根的方向移动。比较方案需控制其他变量。"],
   ["C2024-广东-17","用纯碱转化硫酸钙水垢","路 石/水垢 滤/反应后过滤 定/滤液滴定 加纯碱 取样 滴定反映剩余量还是消耗量？","把初始浓度和剩余浓度归一","比 第一组 1 第二组 0.8 100_mL 80_mL 等总体积下，起始浓度比为1∶0.8","第二组补水20.0 mL。取样体积相同，耗酸量与剩余碳酸根浓度成正比。","用初始量减去剩余量","比 第一组 0.6 第二组 0.5 1−0.4 0.8−0.3 同一时间内的平均速率比为6∶5","两次滴定的体积分别是原液标定值的0.4和0.3倍。求差后再比较，不能只比滴定读数。"],
   ["C2022-北京-19","浓碱中含锰离子的颜色","列 管紫/实际为紫色 管锰/预期为绿色 沉黑/另有沉淀 ! 先按题给颜色辨认溶液中的离子","寻找绿色离子的生成和消耗","逆 杯紫/MnO₄⁻ 杯锰/MnO₄²⁻ 浓碱中可还原 氧化剂可使其变回 观察到的是两种反应的合成效果","浓碱有利于生成绿色的锰酸根，但过量氧化剂可将它氧化回紫色的高锰酸根。","用补加浓碱后的变色作检验","变 管紫/原悬浊液液相 管锰/绿色加深 补加浓碱 见题设 还要比较生成与消耗的速率","若绿色离子一生成就被迅速氧化，便难积累到可见浓度。未见绿色不能证明从未生成。"],
   ["C2023-湖南-15","多孔镍的洗涤和催化氢化","路 块灰/镍铝合金 沉灰/湿润的镍 杯/洗液 碱处理 水洗 分开检验洗涤程度和反应进程","检查最后一次水洗液","滴 无水 酚酞 最后一次水洗液 若显红则仍有碱 取洗液，催化剂保持湿润","残碱会使酚酞显红。按题设镍催化剂接触空气有自燃风险，判断洗涤效果时取洗液。","以气体消耗监测氢化","衡 对白/氢气 排除漏气 保持温度稳定 观察液面是否持续稳定 气体体积还会受温度和压强影响","排除装置和环境造成的读数变化后，量气管液面持续稳定提示已无明显耗氢。"],
   ["C2023-福建-11","白合金中硫化铜的酸溶平衡","列 盐黑/CuS 杯/稀硫酸 ! 如何用溶度积和电离常数求平衡常数？","把溶解和接受质子接起来","路 沉黑/CuS 球黄/S²⁻ 气/H₂S 溶解 接受H⁺ 硫离子是要消去的中间微粒","先写硫化铜的溶解平衡，再把硫化氢的两级电离反向写出并相加。","反向写就用常数的倒数","衡 盐黑/硫化铜 Kₛₚ ×_1/(Kₐ₁Kₐ₂) ≈_4.4×10⁻¹⁶ 平衡常数很小","溶解反应和两步质子化反应相加，常数相乘。仅靠稀酸难以浸出硫化铜。"],
   ["C2024-甘肃-16","低温吸收二氧化硫制连二硫酸盐","路 气/SO₂ 洗/吸收装置 沉白/沉锰 低温 后处理 怎样查明上层清液还有没有锰？","只取静置后的上层清液","变 沉白/沉淀和母液 管/少量清液 静置 取上层 避免原沉淀干扰观察","原沉淀会遮蔽新出现的浑浊。先分离少量清液，再用原沉淀剂检验。","补加沉淀剂观察有无新沉淀","滴 无无 碳酸钠溶液 上层清液 若有新沉淀则未沉尽 检验对象是清液中的锰离子","无新沉淀说明按该实验标准已沉淀完全，溶液中仍可能有微量锰离子。"],
   ["C2024-海南-17","制备羟基磷酸钙时的加料顺序","滴 无无 稀磷酸 熟石灰浆液 边搅拌边滴加 反向滴加会怎样改变初期的酸碱性？","把两种反应初期环境并排看","列 沉白/酸入石灰浆/碱相对过量 杯/石灰浆入酸/酸相对过量 ! 相同终投料量可以有不同的反应过程","酸滴入石灰浆使早期体系保持较高的pH。反向滴加时，早期磷酸过量。","酸性强时磷酸根更易接受质子","路 球蓝/PO₄³⁻ 球蓝/HPO₄²⁻ 球蓝/H₂PO₄⁻ 加H⁺ 加H⁺ 含磷阴离子的负电荷数逐步减少","磷酸根被质子化后，更易形成钙磷比较小的固相，影响产品组成。"],
   ["C2023-北京-19","碘氧化铜后溶液显蓝的证据","列 盐铜/铜粉 杯茶/碘的KI溶液 瓶/氨水 ! 沿时间顺序查明蓝色何时出现","高浓度碘离子能稳定一价铜","变 沉白/CuI 杯/[CuI₂]⁻ 结合I⁻ 无色 先萃走游离碘以排除颜色干扰","碘化亚铜可在高浓度碘离子存在时转为可溶配离子。无色溶液也可能含铜。","加氨后仍可能发生氧化","路 杯/一价铜配离子 杯/亚铜氨配离子 杯蓝/二价铜配离子 加氨 空气氧化 后来显蓝不能证明原液已有二价铜","氨配位后，一价铜可能被空气中的氧氧化。判断反应当时的价态，需排除后续氧化的影响。"],
   ["C2024-北京-19","镁和锌加入酸性氯化铁溶液","列 杯黄/酸性FeCl₃ 盐灰/锌粉 盐银/镁粉 ! 溶液里有哪几种能得电子的微粒？","金属耗酸会促进铁离子水解","路 杯水泡/产生氢气 纸/pH升高 沉褐/Fe(OH)₃ 耗酸 水解增强 红褐色沉淀可能覆盖金属表面","镁和锌能消耗氢离子，促进铁离子水解。沉淀覆盖后，未耗尽的金属也可能反应变慢。","比较冒泡情况与表面接触","列 沉褐/锌粉体系/气泡停止 杯水泡/镁粉体系/持续冒泡 ! 在相同pH的盐酸中另设对照","镁反应较剧烈，气泡有助于减少覆盖。应把这种表面效应与金属本身的还原能力分开。"],
   ["C2023-福建-7","从炼钢粉尘提锌后的滤渣","路 雾/炼钢粉尘 杯/浸出体系 滤/过滤 氨盐浸 氧化 题设只有少量铁被浸出","按铁是否浸出分成两路","分 矿黑/含铁氧化物 盐黑/大多未溶 杯/少量铁离子 留在固相 进入液相 先估计两路铁的相对多少","氧化步骤只可能使已浸出的少量铁重新沉淀。多数铁从未离开原固相。","两路固体最后一同被截留","合 滤/滤渣 盐黑/原有氧化物 沉褐/新生沉淀 主要 少量 氢氧化铁只是滤渣的一部分","区分新生成的沉淀与最终收集的滤渣，后者还含有大量未浸出的铁氧化物。"],
   ["C2025-海南-10","银盐沉淀变色能说明什么","列 沉白/AgCl 杯/含过量Cl⁻ 瓶/KI溶液 ! 先排除溶液中有大量游离银离子","氯离子过量抑制氯化银溶解","逆 沉白/AgCl 杯/Ag⁺和Cl⁻ 溶解 沉淀 过量氯离子使游离银离子浓度很低","先看初始沉淀剂是否过量。若有大量银离子剩余，加碘离子也能直接生成新沉淀。","从白色转成黄色","变 沉白/AgCl 沉黄/AgI 加入I⁻ 发生转化 AgCl与AgI均为一比一型银盐","同型银盐在题给浓度下发生这种转化，支持碘化银的溶度积更小。"],
   ["C2025-上海-30","低品位锗矿的分段升温","路 矿黑/低品位锗矿 炉/氧化焙烧 炉/真空还原 先升温 再升温 查表区分易挥发杂质和含锗物质","第一段让易挥发杂质离开","分 炉/600至700℃ 气/易挥发杂质 盐白/含GeO₂ 逸出 留下 As₂O₃沸点为465℃","第一段温度高于三氧化二砷的沸点，杂质易挥发，二氧化锗仍留在固体中。","再改变含锗物质的形态","变 盐白/GeO₂ 气/GeO 真空还原 升华 利用一氧化锗易升华的性质分离","第二段升温并还原，锗改以一氧化锗的形式与难挥发的杂质分开。"],
   ["C2026-海南-12","硫氢化钠溶液的碱性来源","列 杯/NaHS溶液 纸/呈碱性 ! HS⁻既能给出质子也能接受质子","并列两种生成离子的过程","分 球黄/HS⁻ 球红/H⁺和S²⁻ 球蓝/OH⁻和H₂S 电离 水解 两个过程对酸碱性的影响相反","电离会增加氢离子，水解会增加氢氧根。碱性只能说明水解作用占优势。","追踪从水转移来的质子","合 球黄/H₂S 球黄/HS⁻ 水/H₂O 接受H⁺ 给出H⁺ 水给出一个质子后留下OH⁻","若只列出硫氢根的电离，无法据此解释碱性。要写出它与水之间的质子转移。"],
   ["C2025-河北-13","亚铁离子还原性的变色证据","列 杯黄/氯化铁 盐灰/过量铁粉 管/KSCN ! 加氯水前先核实是否已有三价铁","铁粉消耗三价铁","氧 Fe Fe²⁺ 失2e⁻ 2Fe³⁺ 2Fe²⁺ 得2e⁻ 2 氯水加入前无明显红色","过量铁把三价铁还原成二价铁。硫氰酸钾先用于排查原有三价铁的干扰。","分取清液后再加氯水","变 管绿/原清液 管红/显红色 氯水氧化 Fe²⁺失电子 取清液可避开残余铁粉","显红表明生成了三价铁，亚铁离子被氧化，这才是它具有还原性的证据。"],
   ["C2026-河北-13","过量氢氧化钠对混合沉淀的影响","滴 无黄 NaOH溶液 含Fe³⁺和Al³⁺ 加至过量 末态能反映最先生成的沉淀吗？","分开考察两种氢氧化物","列 沉褐/Fe(OH)₃/红褐色 沉白/Al(OH)₃/白色 ! 找出能继续与过量碱反应的沉淀","氢氧化铝具有两性。先生成白色沉淀、再被过量碱溶解也是可能的过程。","白色沉淀可在强碱中消失","变 沉白/Al(OH)₃ 杯/[Al(OH)₄]⁻ 继续加碱 转入溶液 末态红褐色不足以比较溶度积","观察最终留下的颜色，无法判断哪个沉淀先开始生成。"],
   ["C2025-天津-9","盐酸使碳酸氢钠放气的证据","列 瓶/稀盐酸 杯/NaHCO₃ 管/澄清石灰水 ! 从生成气体能推出多远？","由石灰水变浑浊追踪碳","路 杯水泡/碳酸氢盐 氧/CO₂ 沉白/CaCO₃ 加酸 通入 结合原料判断生成的气体","碳酸氢根接受质子，生成的碳酸分解为二氧化碳和水。这组现象支持酸性强弱的比较。","核对非金属性比较的前提","列 酸/HCl/无氧酸 杯/H₂CO₃/含氧酸 ! 要用最高价氧化物对应水化物的酸性","盐酸不满足这一比较规则的前提，不能由此直接比较氯与碳的非金属性。"],
   ["C2025-安徽-10","酸碱对两种含铬离子平衡的影响","列 杯橙/K₂Cr₂O₇ 滴/NaOH 滴/硫酸 ! 先查平衡式中氢离子在哪一侧","碱消耗右侧的氢离子","变 管橙/Cr₂O₇²⁻ 管铬/CrO₄²⁻ 加碱 橙色转黄 生成铬酸根的同时生成氢离子","氢氧根消耗氢离子，平衡向生成黄色铬酸根的方向移动。","用反向变化复核","逆 杯橙/重铬酸根 杯铬/铬酸根 加碱 加酸 增大氢离子浓度可使溶液恢复橙色","在同一体系先减少再增加氢离子浓度，用相反的颜色变化检验平衡移动的方向。"],
   ["C2025-江西-7","氨催化氧化与固体红热","合 盐绿/热的Cr₂O₃ 氨/氨 气/空气 - - 观察反应持续时的温度迹象","区分开始加热和持续红热","变 盐绿/催化剂 亮/持续红热 气流通过 反应继续 反应开始需要一定温度","启动时需要加热，不能据此断定反应吸热。应观察反应开始后能否维持高温。","查明反应时热量的来源","衡 亮/红热固体 向环境散热 仍能保持红热 反应持续提供热量 支持该反应放热，ΔH＜0","题设持续反应时催化剂能维持红热，表明反应放热可补偿热量损失。"],
   ["C2025-甘肃-13","氯气与硫化钠反应的证据","列 气黄/氯气 杯/硫化钠溶液 ! 若出现淡黄色沉淀，哪个元素变价？","从沉淀锁定硫的价态","迁 球黄/S²⁻ 沉浅/S 由−2价到0价 失 2 淡黄色固体为硫","硫离子转化为单质硫，失去电子。再找反应中能接受这两个电子的微粒。","让两个氯原子分别接受电子","氧 S²⁻ S 失2e⁻ Cl₂ 2Cl⁻ 得2e⁻ 2 氯气使硫离子发生氧化","氯元素的化合价降低，氯气为氧化剂。这一现象可以支持氯气有氧化性。"],
   ["C2025-贵州-11","深蓝色铜氨溶液中加乙醇","滴 无碘 乙醇 铜氨溶液 改变混合溶剂 先看有无新固相出现","晶体析出时溶质去向","分 杯碘/深蓝色溶液 晶蓝/深蓝色晶体 杯蓝/母液 析出 留在液相 温度相同时看溶解能力变化","加入乙醇后析晶，说明混合溶剂对该离子化合物的溶解能力降低。","联系溶剂分子的极性","列 水/水/较强 杯/乙醇/较弱 ! 比较对离子溶质的溶剂化作用","离子化合物通常易溶于极性较强的溶剂。这一现象支持水的极性强于乙醇。"],
   ["C2025-重庆-9","碳酸钠与苯酚钠的水解比较","列 杯/碳酸钠 杯/苯酚钠 纸/测pH ! 先查浓度，再查对应的酸","各给阴离子一个质子","路 球蓝/CO₃²⁻ 球蓝/HCO₃⁻ 杯/H₂CO₃ 加H⁺ 再加H⁺ 第一次接受质子只生成碳酸氢根","碳酸根的第一步水解与碳酸的第二级电离对应。要分清所比较的是哪一级。","与苯酚根的水解配对","列 球蓝/CO₃²⁻/对应HCO₃⁻ 球灰/C₆H₅O⁻/对应苯酚 ! 溶液pH还受盐浓度影响","即使盐的浓度相同，这样比较也不能直接得到碳酸第一级电离与苯酚的酸性关系。"],
   ["C2025-陕晋青宁-10","苯和甲苯遇酸性高锰酸钾","列 苯/苯 甲/甲苯 滴紫/高锰酸钾 ! 两种有机物的结构差别在哪里？","在甲苯上找被氧化的位置","变 甲/甲苯 管/紫色褪去 侧链氧化 观察颜色 发生变化的是与苯环相连的甲基","甲苯能使酸性高锰酸钾褪色，反映侧链易被氧化，不能把反应位置归到苯环。","倒查要验证的影响方向","分 甲/甲苯 球灰/甲基/本实验考察 苯/苯环/需另作比较 侧链 环上 研究甲基对环的影响应比较环上反应","若要说明甲基影响苯环，应选择苯和甲苯都在环上发生的反应并控制条件。"],
   ["C2026-江西-11","银白色金属样品的最少元素数","路 块银/金属X 沉蓝/蓝色沉淀 杯碘/深蓝色液体 多步处理 过量氨水 把溶液证据和原样品外观合起来","铜离子的特征配位显色","络 Cu²⁺ NH₃ 4 深蓝色 配位计数 支持含铜 结合题中的绿色焰色判断","蓝色沉淀在过量氨水中溶解并形成深蓝色溶液，支持原样品含铜。","检验只有铜这一种元素的假设","列 块铜/纯铜/紫红色 块银/原金属/银白色 ! 原样品的外观与纯铜不符","已知含铜，又能排除纯铜，所以至少有两种元素，未必能据此确定另一种的名称。"],
   ["C2026-浙江（6月）-11","草酸亚铁热分解所得固体","路 盐浅/FeC₂O₄ 炉/热分解 盐黑/固体产品 加热 冷却 铁氧原子比能确定固体是纯物质吗？","构造铁与四氧化三铁的混合物","列 块灰/Fe/1_mol 盐黑/Fe₃O₄/1_mol ! 只作元素计数的反例","设混合物含等物质的量的铁和四氧化三铁。分别统计铁原子和氧原子。","把两种组分中的原子相加","量 球灰/铁 4 球红/氧 4 1＋3＝4 0＋4＝4 铁氧原子比同样为1∶1","该混合物也满足氧化亚铁的元素比。还需独立证据排除其他物相。"],
   ["C2024-山东-12","铅蓄电池两极同时增重","列 块灰/铅电极 盐黑/二氧化铅电极 杯/硫酸 ! 比较反应前后每份铅对应的固体","放电时两极都生成硫酸铅","合 盐白/PbSO₄ 块灰/Pb 盐黑/PbO₂ 失电子 得电子 两极的铅均变为＋2价","负极铅被氧化，正极二氧化铅被还原。两极的硫酸铅都留在电极上。","按一摩尔铅算净增量","比 铅极 96 氧化物极 64 增96_g 增64_g 后者原来已含两个氧原子","铅极增加一个硫酸根的质量，另一极还要扣除原有两个氧的质量。两极均增重符合放电过程。"],
   ["C2025-天津-13","由硫的价电子推断硫化氢构型","列 球黄/S 球白/H 球白/H ! 先数硫原子能参与成键的单电子","硫的价层共有六个电子","硫 态 3p轨道先各占一个电子，再配对","硫的3s轨道有一对电子，三个3p轨道中有一对和两个单电子。后两者分别与氢成键。","区分电子对分布与原子位置","硫 形 硫周围有两对成键电子和两对孤电子","四对电子按四面体分布。描述分子形状时只看原子的位置，硫化氢呈V形。"],
   ["C2024-海南-10","二氧化硫使溴水褪色的原因","变 杯溴/橙色溴水 杯/颜色褪去 通入SO₂ 观察颜色 从有色微粒的变化入手","溴分子得到电子变成溴离子","迁 对红/Br₂ 杯/2Br⁻ 溴从0价降到−1价 得 2 溴离子在水中无色","溴单质被还原，有色微粒减少就能使橙色褪去。再查电子来自哪种物质。","核对硫和溴的电子转移","氧 SO₂ SO₄²⁻ 失2e⁻ Br₂ 2Br⁻ 得2e⁻ 2 硫从＋4价升到＋6价","二氧化硫被氧化，体现还原性。仅凭颜色消失不足以认定体现漂白性。"],
   ["C2026-陕晋青宁-16","废磷酸铁锂电池的深度回收","路 雾/废电池粉 杯/酸浸体系 滤/分离 浸出 沉铝 被回收的锂是否只来自首次滤液？","分开记录锂的两条去向","分 滤/分离 杯/滤液1/回收磷酸锂 盐灰/铁铝渣/仍夹带锂 液相 固相 保留固相中的锂供后续回收","顺着题图看铁铝渣的后续处理，不能把夹带的锂全部算作损失。","只追踪铁铝渣这一路","路 炉/焙烧 杯/二次浸出液 沉白/碳酸锂 酸浸 除杂沉锂 两条路径回收的锂要合计","再次酸浸使锂进入液相。调节pH除杂后，用碳酸盐沉锂。"],
   ["C2025-陕晋青宁-16","电解锰废盐分步沉锰与沉镁","列 杯/含Mn²⁺ 杯/含Mg²⁺ 滴/氨水 ! 两种离子共存于同一份废盐溶液","用镁刚开始沉淀作为边界","衡 沉白/Mg(OH)₂ 镁达到饱和 c(Mg²⁺)·c²(OH⁻)＝Kₛₚ 求出c²(OH⁻) 用开始沉淀时的镁离子浓度","刚开始沉淀时，氢氧化镁的离子积等于它的溶度积，由此求氢氧根浓度的平方。","对同一溶液中的锰套用平衡","合 球蓝/c(Mn²⁺) 盐浅/锰的溶度积 杯/同一溶液 取分子 取c²(OH⁻) 两种氢氧化物都是一比二型","氢氧化锰已沉淀时，用它的溶度积除以刚求出的浓度平方，即得残留锰离子浓度。"],
   ["C2024-河北-6","镁与铝的氢氧化物遇酸和碱","列 沉白/Mg(OH)₂ 沉白/Al(OH)₃ ! 先找两者对酸的共同反应","两种白色固体都能溶于盐酸","合 杯/澄清溶液 沉白/Mg(OH)₂ 沉白/Al(OH)₃ 分别加酸 分别加酸 两者均能表现碱性","分别加酸，氢氧根或羟基与氢离子反应形成水。再另取两份样品加足量强碱。","过量强碱能区分二者","列 沉白/氢氧化镁/白色固体仍在 杯/氢氧化铝/溶解 ! 氢氧化铝还能表现酸性","氢氧化铝有两性，氢氧化镁在此条件下只显示碱性。比较支持后者的碱性较强。"],
   ["C2022-北京-10","浓硝酸分解的气体检验","变 瓶/浓硝酸 管碘/淀粉KI变蓝 气体进入 检测试剂 蓝色直接说明哪一种物质生成？","由蓝色反推碘离子被氧化","迁 杯/2I⁻ 对紫/I₂ 由−1价到0价 失 2 碘遇淀粉显蓝色","变蓝说明检测试剂中生成了碘，接下来要判断氧化剂是否只有一种可能。","检查挥发带来的干扰","合 管碘/均可能显蓝 气/NO₂ 瓶/挥发的硝酸 待检验 可干扰 还要排除硝酸随气流进入","浓硝酸本身有挥发性和氧化性。若未排除它，不能仅靠变蓝确认二氧化氮的生成。"],
   ["C2022-江苏-11","盐酸和乙酸的酸度对照","列 杯/盐酸 杯/乙酸 纸/比较pH ! 测得的氢离子浓度受哪些因素影响？","分开看投料和电离","合 球红/c(H⁺) 杯/酸的总浓度 球蓝/电离程度 - - 比较一元酸时先控制总浓度","较稀的强酸也可能比浓度更大的弱酸有更高的pH。原方案缺少浓度控制。","改为同温同浓度下比较","变 杯/同浓度的乙酸 纸/比较酸度 与盐酸对照 同温 稀溶液中乙酸只部分电离","在相同温度下比较等浓度的两种稀酸，若乙酸的pH较大，才支持其电离不完全。"],
   ["C2022-重庆-9","氢氧化锌溶于过量烧碱","滴 无水 NaOH溶液 氢氧化锌样品 加入过量 怎样收集具有两性的两方面证据？","先解释碱中溶解","变 沉白/Zn(OH)₂ 杯/[Zn(OH)₄]²⁻ 过量强碱 配合物可溶 此实验说明能与碱反应","白色固体溶解，生成可溶的四羟基合锌酸根离子。这只检验了它的酸性一面。","另取样品补足与酸反应的证据","分 沉白/Zn(OH)₂ 杯/锌盐溶液 杯/锌配离子 加酸 加强碱 需分别观察两份样品","还要证明它能与酸反应生成盐和水，两组证据结合才能说明两性。"],
   ["C2023-浙江（6月）-16","碘在浓碘化钾溶液和有机相之间","列 杯靛/碘的CCl₄溶液 杯/浓KI溶液 ! 两相等体积，先辨认分层位置","根据下层颜色减浅判断迁移","层 茶 粉 上层 浓KI水相 下层 四氯化碳层 下层由紫红色变为浅粉红色","四氯化碳密度较大，位于下层。下层原有的碘明显减少，上层则呈棕黄色。","碘离子能结合碘分子","合 杯茶/I₃⁻ 对紫/I₂ 球紫/I⁻ - - 结合使碘进入水相的能力增大","浓碘化钾水相中可形成三碘离子。结合两层等体积和颜色变化，判断碘的分配。"],
   ["C2023-重庆-8","两种三价金属化合物与浓盐酸","列 管无褐/Fe(OH)₃ 管无黑/NiO(OH) 滴/浓盐酸 ! 控制条件相同，比较有无黄绿色气体","由黄绿色气体追溯氯离子","迁 球绿/2Cl⁻ 对绿/Cl₂ 氯从−1价到0价 失 2 只有含镍试样产生氯气","氯离子失去电子生成氯气，说明相应试样具有氧化性。","核对三价镍的降价","氧 2Cl⁻ Cl₂ 失2e⁻ 2Ni(Ⅲ) 2Ni²⁺ 得2e⁻ 2 比较限于题设反应条件","同样条件下氢氧化铁不能使氯离子发生这一变化，支持羟基氧化镍氧化性更强。"],
   ["C2024-安徽-9","氨水能否区分镁盐与铝盐","列 管/镁盐 管/铝盐 滴/氨水 ! 先核对清单提供的碱","分别加过量氨水","列 管无白/Mg(OH)₂/白色沉淀 管无白/Al(OH)₃/白色沉淀 ! 弱碱性氨水不能使氢氧化铝明显溶解","两支试管都留下白色沉淀，观察不到足以区分两种氢氧化物的现象。","找出缺少的鉴别条件","变 沉白/Al(OH)₃ 杯/可溶配离子 过量强碱 假设另有试剂 原清单中没有强碱","若另有足量强碱，可利用氢氧化铝的两性与氢氧化镁作对照。现有试剂不足。"],
   ["C2024-江苏-11","溴水加入硫化钠后出现淡黄色固体","滴 溴无 溴水 硫化钠溶液 观察沉淀 由沉淀的组成找到氧化产物","用元素守恒配出溴离子","量 对红/Br₂ 1 球红/Br⁻ 2 一个分子 两个离子 单质硫来自S²⁻","硫离子生成淡黄色的硫，每个硫离子失两个电子，恰好由一个溴分子接受。","比较氧化剂和氧化产物","氧 S²⁻ S 失2e⁻ Br₂ 2Br⁻ 得2e⁻ 2 溴是氧化剂，硫是氧化产物","按题设反应方向，溴能把硫离子氧化成硫，表明在这些条件下溴的氧化性更强。"],
   ["C2024-浙江（1月）-16","两种铵盐的酸碱性对照","列 杯/NH₄F 杯/(NH₄)₂SO₃ 纸/测pH ! 等浓度的盐提供等量铵根吗？","先换算等体积试样中的铵根","比 氟化铵 1 亚硫酸铵 2 1份NH₄⁺ 2份NH₄⁺ 按溶解时的化学计量比较","铵根水解会影响pH，两组实验中铵根的起始浓度并不相同。","再检查阴离子接受质子后的产物","列 球绿/F⁻/生成HF 球黄/SO₃²⁻/生成HSO₃⁻ ! 亚硫酸根水解对应第二级电离","氟离子接受一个质子生成氢氟酸，亚硫酸根却生成亚硫酸氢根，无法据此比较两种酸的强弱。"],
   ["C2024-贵州-10","二氧化硫通入氯化钡后的检验","路 杯/氯化钡 管/无明显现象 沉白/白色沉淀 通SO₂ 加稀硝酸 关注出现沉淀时新加入的试剂","从酸性环境中的钡盐找阴离子","合 沉白/BaSO₄ 球灰/Ba²⁺ 球黄/SO₄²⁻ - - 新出现的硫酸根来自哪里？","硫酸钡难溶于稀硝酸。原溶液的含硫物种以四价硫为主，要生成硫酸根需要氧化。","追踪硫的化合价","迁 气/SO₂ 硫/SO₄²⁻ ＋4价到＋6价 失 2 加稀硝酸后四价硫被氧化","稀硝酸提供了氧化条件，这一前后对照说明它具有氧化性。"],
   ["C2025-安徽-15","从含锶废渣分两段浸取锶","路 矿白/含锶废渣 滤/浸出渣1 杯/SrCl₂溶液 盐酸 氯化钡 哪部分锶在第一段后仍在渣中？","区分两种锶盐对稀酸的反应","分 矿白/含锶废渣 杯水泡/碳酸锶溶解 盐白/硫酸锶留渣 放CO₂ 难溶 碳酸根遇酸可转化为气体","第一段利用碳酸盐与酸的反应。第二段要使难溶的硫酸锶释放锶离子。","用钡离子移走硫酸根","变 沉白/SrSO₄ 沉白/BaSO₄ 加Ba²⁺ 放出Sr²⁺ K＝Kₛₚ(SrSO₄)／Kₛₚ(BaSO₄)","把硫酸锶溶解和硫酸钡析出相加，常数相除。比值越大，越有利于锶进入溶液。"],
   ["C2026-广西-16","钛基废催化剂中钒的回收","路 矿灰/废催化剂 杯/碱浸液 滤/分离 预处理 逐步除杂 注意表面吸附的SO₃","先除去会消耗碱的杂质","量 球黄/SO₃ 1 球蓝/OH⁻ 2 1份 2份 按生成硫酸根计","三氧化硫与碱反应。先洗去表面含硫杂质，可以减少碱耗。","沿液相追踪钒","变 杯/除杂后含钒液 晶白/NH₄VO₃ 引入NH₄⁺ 结晶 留意硅、铝、钼的去向","逐步除杂使钒留在液相，最后利用偏钒酸铵的溶解性使钒进入晶体。"],
   ["C2022-浙江（1月）-25","亚硝酸钠与食盐的淀粉显色检验","列 盐白/亚硝酸钠 盐白/食盐 瓶/淀粉KI ! 只加水溶解后能否保证显色？","从蓝色所需的碘单质入手","迁 球紫/2I⁻ 对紫/I₂ 氧化 失 2 形成碘才能使淀粉显蓝","要使碘离子失电子，先要确认亚硝酸根在给定条件下能否有效氧化碘离子。","核查介质是否提供氢离子","衡 管/待测液 NO₂⁻接受电子 还原为NO时需H⁺ 原方案缺少酸性条件 只溶于水不能保证所需酸度","反应条件不充分时，未见蓝色不能作为排除亚硝酸钠的依据。"],
   ["C2023-湖北-13","磷的物态转变与装置残余气体","路 盐红/红磷 气/磷蒸气 晶浅/白磷 转化 凝华 留意装置仍有空气时加热的风险","分开看相变和化学变化","变 气/P₄气体 晶浅/P₄固体 凝华 气态到固态 分子组成不因凝华改变","凝华是气态直接转为固态。装置中若有氧气，还可能发生另一类变化。","检查残余氧气的影响","合 烟/氧化产物 盐红/磷 对红/残余O₂ - - 装有磷时加热排气有氧化风险","若装入红磷后才加热除水除氧，磷可能同时受热损失或与残余氧气反应。"],
   ["C2024-江西-6","碘化钾溶液浓缩后的蓝色","路 杯/KI溶液 杯/浓缩液 管碘/显蓝色 加热 加淀粉 原溶液中的碘以什么形态存在？","区分碘离子和碘单质","列 球紫/I⁻/起始时 对紫/I₂/显色所需 ! 碘从−1价变为0价","仅蒸发水不能改变碘的价态。显蓝说明有碘离子被氧化。","追踪空气中氧的作用","合 管碘/显色体系 对红/空气中的氧 球紫/碘离子 得电子 失电子 在题设条件下比较氧化性","氧气是氧化剂，碘是氧化产物。这一现象支持氧气的氧化性强于碘。"],
   ["C2023-江苏-16","镁法脱硫中的气液接触与除杂","合 杯/吸收体系 气/SO₂ 沉白/氧化镁浆料 - - 如何让相同体积的气体充分接触浆料？","用分散的小气泡增大界面","列 杯水泡/气体通入 孔/多孔球泡 ! 气体总体积相同时比较总表面积","多孔球泡将气体分散成小气泡，气液接触面积增大，有利于吸收。","在氧化后用氧化镁调节酸度","分 杯/硫酸镁溶液 沉褐/铁铝沉淀 杯/含Mg²⁺ 调pH 留液 氧化镁不引入其他金属元素","除去铁、铝杂质时还需保护目标产物，避免调节酸度的试剂带入新的金属杂质。"],
   ["C2024-重庆-15","高纯亚硝酰钌盐制备时除氯","合 沉白/AgCl 杯/含残余Cl⁻ 瓶/硝酸银 - - 先把沉淀完全换成离子浓度要求","取临界氯离子浓度计算","衡 沉白/氯化银 Kₛₚ＝1.8×10⁻¹⁰ 除以10⁻⁵ 得1.8×10⁻⁵ 临界浓度的单位为mol/L","平衡时两种离子的浓度乘积一定。先把氯离子浓度取为临界值。","再由反比关系判断方向","限 右 1.8×10⁻⁵ - 银离子浓度减小 氯离子浓度减小 c(Ag⁺) 浓度单位为mol/L","要使氯离子浓度低于临界值，银离子浓度须高于计算值。空心点表示不取等号。"],
   ["C2022-广东-18","稀土浸取液中除铁铝的酸度","列 杯/稀土浸出液 管/含铁铝 滴/NaOH ! 同时利用沉淀完全和开始沉淀的pH","先找除杂要求的下限","比 Fe³⁺ 3.2 Al³⁺ 4.7 pH_3.2 pH_4.7 氧化后比较两种杂质沉淀完全的pH","先把亚铁离子氧化为三价铁。要把铁和铝都沉淀完全，下限由较迟沉完的铝决定。","上限由最早沉淀的稀土离子决定","限 内 4.7 6.2 铝沉淀完全 稀土开始沉淀 pH 4.7_≤_pH_＜_6.2","必须保留全部稀土离子，故取开始沉淀范围的最小值6.2作为不可到达的上限。"],
   ["C2023-辽宁-16","镍钴矿处理末段的沉镁条件","列 杯/含镁溶液 沉白/Mg(OH)₂ ! 由允许残余的镁离子浓度反推pH","先求氢氧根浓度的平方","衡 沉白/氢氧化镁 Kₛₚ＝10⁻¹⁰·⁸ 除以10⁻⁵ c²(OH⁻)＝10⁻⁵·⁸ 浓度按mol/L代入","把残余镁离子浓度取为临界值。每个镁离子对应两个氢氧根，求浓度时需要开平方。","把氢氧根浓度换算为pH","限 右闭 11.1 - 残留镁较多 残留镁减少 pH 常温下pOH＝2.9","临界氢氧根浓度为10⁻²·⁹ mol/L。用14减去2.9，得到沉镁所需pH的下限。"],
   ["C2023-湖北-16","锂钴电池回收中的沉钴过滤","滴 无浅 碱液 含Co²⁺的溶液 控制pH为10.0 先把pH换算成氢氧根浓度","按沉淀组成确定指数","量 球浅/Co²⁺ 1 球蓝/OH⁻ 2 1份 2份 Kₛₚ＝c(Co²⁺)·c²(OH⁻)","常温下pH为10.0，氢氧根浓度为10⁻⁴ mol/L，代入溶度积时要平方。","求过滤后溶液中的钴","衡 滤/过滤 5.9×10⁻¹⁵ 除以(10⁻⁴)² 5.9×10⁻⁷_mol/L 过滤除去固体，仍有少量离子","滤液中的钴离子浓度由沉淀溶解平衡决定，不会因过滤变成零。"],
   ["C2025-黑吉辽蒙-8","观察铜与稀硝酸反应产生的气体","列 盐铜/铜 瓶/稀硝酸 气/周围空气 ! 哪种环境因素能改变气体颜色？","比较一氧化氮接触空气前后","变 气/无色NO 棕/红棕色NO₂ 接触氧气 氧化 原有气体与观察时气体可能不同","一氧化氮容易与空气中的氧气反应，生成红棕色二氧化氮。","核对需要隔绝的氧气","量 气/NO 2 对红/O₂ 1 2份 1份 2NO＋O₂_→_2NO₂","判断初生气体的颜色，应选择能让气体在未接触空气时被观察的装置。"],
   ["C2026-北京-4","测量pH时试纸能否先润湿","列 纸/pH试纸 杯/待测液 水/蒸馏水 ! 实际显色处的溶液浓度会改变吗？","预先润湿相当于局部稀释","合 纸/显色处 滴/待测液 水/残留的水 - - 试纸表面可能形成更稀的溶液","酸性或碱性样品受到稀释，显色所对应的pH可能偏离原液。","直接测原液","变 杯/待测溶液 纸/干燥试纸 取少量 点样 及时与标准比色卡对照","用洁净玻璃棒蘸取待测液，点在干燥试纸上并与标准比色卡比较。"],
   ["C2026-江西-8","水果成分检验的证据范围","列 杯/葡萄汁 蕉/香蕉泥 苹/熟苹果 杯淡/柠檬汁 ! 找到能指向特定成分的现象","碘与淀粉的特征显色","变 蕉/香蕉泥 杯碘/显蓝色 加碘酒 显色反应 支持香蕉中含有淀粉","碘与淀粉形成蓝色物质，现象与淀粉的特征反应吻合。","对比葡萄汁的还原性检验","合 沉红/砖红色Cu₂O 杯/葡萄糖液 杯/其他还原糖 - - 多种还原性物质都可能产生同一现象","生成砖红色沉淀说明样品中有还原性物质，仅凭这一现象不能唯一确定是葡萄糖。"],
   ["C2025-海南-16","石硫合剂制备时硫的去向","列 盐黄/硫磺 盐白/石灰 水/水 ! 核对题给两种含硫产物的组成","分别算各组硫的平均价态","分 盐黄/单质硫 对黄/S₂²⁻/平均−1价 球黄/S₂O₃²⁻/平均＋2价 降低 升高 平均价态仅用于整体计数","同一反应中，单质硫既有降价又有升价，属于歧化反应。硫代硫酸根中两个硫不等价。","用生成物系数核对升降总数","比 降价组 4 升价组 4 4×1 2×2 六个硫分成四个和两个","两份二硫离子含四个硫，一份硫代硫酸根含两个硫。按每组平均价态核对，总变价相抵。"],
   ["C2022-山东-17","氟磷灰石制磷酸时脱氟","合 沉白/Na₂SiF₆ 杯/含SiF₆²⁻ 盐白/碳酸钠 - - 题给投料比与沉淀组成要一起看","按残余离子的物质的量配比","量 球蓝/Na⁺ 2 球绿/SiF₆²⁻ 1 2份 1份 两种离子按投入比例同步消耗","碳酸钠与六氟硅酸根等物质的量投料。钠离子初始量和消耗量都是后者的两倍。","以钠离子浓度为未知数","衡 沉白/六氟硅酸钠 c(Na⁺)＝x Kₛₚ＝x²·(x/2) x＝0.020_mol/L 不要漏掉钠离子浓度的平方","六氟硅酸根浓度为钠离子的一半。代入溶度积，对两倍溶度积开立方。"],
   ["C2025-河北-7","大理石制得的气体与高锰酸钾","列 石/大理石 瓶/稀盐酸 管紫/酸性KMnO₄ ! 先确定气体中的变价元素","从碳酸盐追踪碳元素","变 石/CaCO₃ 氧/CO₂ 遇酸 放出气体 碳在反应前后均为＋4价","生成二氧化碳的过程没有碳元素的价态变化。再判断二氧化碳能否被继续氧化。","核查气体能否提供电子","列 氧/二氧化碳/碳已为最高价 管紫/高锰酸根/需得电子 ! 二氧化碳不能还原高锰酸根","这组气体不能通过还原高锰酸根使紫色褪去，不适用该检验原理。"],
   ["C2022-湖北-18","盐湖卤水制碳酸锂时除钙镁","列 杯/浓缩卤水 沉白/石灰乳 盐白/回用碳酸锂 ! 检查第一步会带来哪种新离子","石灰乳除镁时带入钙","分 杯/含镁卤水 沉白/Mg(OH)₂ 杯/含Ca²⁺ 沉镁 留液 后续还需除去钙离子","氢氧根使镁离子沉淀，加入石灰乳同时带入钙离子。","用回收的锂盐除钙","变 杯/含钙溶液 沉白/CaCO₃ 加Li₂CO₃ 发生沉淀 使锂留在液相","难溶的碳酸钙析出。后续利用碳酸锂溶解度随温度升高而下降的特点，浓缩后趁热过滤。"],
   ["C2022-北京-18","白云石分步铵浸的选择性","列 沉白/Ca(OH)₂ 沉白/Mg(OH)₂ 杯/铵盐溶液 ! 比较两种氢氧化物的溶解性","第一步选择性浸钙","分 沉白/混合固体 杯/含Ca²⁺ 沉白/富镁固体 先溶解 留渣 氢氧化钙比氢氧化镁易溶","铵根能消耗氢氧根。控制条件时，较易溶的氢氧化钙优先浸出。","第二步利用蒸氨推动浸镁","逆 沉白/Mg(OH)₂ 杯/含Mg²⁺ 与铵根反应 逆反应消耗氨 移走生成物氨，平衡向右移动","一份氢氧化镁与两份铵根反应生成两份氨。蒸氨促进反应，收集的氨可用于铵盐回收。"],
   ["C2023-浙江（6月）-18","富氧炉内用碳酸钙固定硫","列 炉/含硫矿物焙烧 石/CaCO₃ 对红/氧气 ! 将气态硫元素固定到哪种固体？","从二氧化硫到硫酸钙","迁 气/SO₂ 盐白/CaSO₄ ＋4价到＋6价 失 2 每份二氧化硫失去两份电子","氧气提供氧化条件。一个氧分子可接受四个电子，因此一份氧气对应两份二氧化硫。","按钙和碳守恒补气体","量 石/CaCO₃ 2 氧/CO₂ 2 2份 2份 另需两份SO₂和一份O₂","生成两份硫酸钙需要两份碳酸钙，两个碳原子转为二氧化碳。核对两侧各有十二个氧原子。"],
   ["C2023-浙江（1月）-20","荧光探针测铜蓝蛋白中的铜","列 盐白/纳米ZnO 杯/试样溶液 球蓝/Cu²⁺ ! 荧光强度比值为10.2，定容至1_L","由纵坐标查铜离子浓度","衡 杯/定容液 荧光比值10.2 横坐标读数0.4 c＝0.4×10⁻⁶_mol/L 浓度乘以定容体积得到总量","按原图横轴倍率换算。总体积为1 L，所以铜离子的物质的量是4×10⁻⁷ mol。","把两种物质的量相除","量 球蓝/铜 8 球灰/蛋白质 1 4×10⁻⁷ 5×10⁻⁸ 两行单位均为mol","两种微粒的数目比等于物质的量之比，每个血浆铜蓝蛋白分子中含八个铜原子。"],
   ["C2024-甘肃-9","织物灼烧气味的鉴别意义","列 布/织物 焰红/灼烧 烟/气味线索 ! 从题给现象判断纤维成分","与已知的蛋白质材料作对照","合 烟/焦羽毛气味 布/样品 球灰/羽毛纤维 受热 受热 题中两种材料有相似的气味特征","羽毛的主要成分为蛋白质。题述气味与蛋白质灼烧时的特征相符。","区分含蛋白质与确定纤维品种","分 布/样品 布/毛织物 布/丝织物 可能 可能 多种蛋白质纤维都有这一特征","该现象支持含蛋白质，不能单凭此区分羊毛与蚕丝，也不能排除混纺。"],
   ["C2026-海南-17","氯化亚铜微晶制备时的控制条件","合 沉白/CuCl 杯蓝/铜盐溶液 杯/亚硫酸钠 - - 先区分控制晶粒和保护产物的条件","硫升价，铜降价","氧 SO₃²⁻ SO₄²⁻ 失2e⁻ 2Cu²⁺ 2Cu⁺ 得2e⁻ 2 每份亚硫酸根可还原两份二价铜","亚硫酸根中硫由正四价变成正六价。生成的一价铜与氯离子形成沉淀。","为什么要稍过量","列 纸/pH_2至3/控制晶粒 杯/余下亚硫酸盐/消耗氧气 ! 一价铜容易被氧化","稍过量的亚硫酸盐能消耗溶解氧，减少产物被氧化的机会。这与稳定pH的目的不同。"],
   ["C2024-浙江（1月）-18","钙镁铁锰混合物的分步分离","列 杯/混合溶液 瓶/氨水 盐白/氯化铵 ! 先找能控制酸碱性的试剂组合","氨和铵盐维持相对稳定的pH","分 杯/混合溶液 沉褐/Fe(OH)₃ 杯/其余离子 先沉铁 滤液 选择只让铁充分沉淀的酸度","氨和铵盐组成缓冲体系，可以避免pH升得过高，引起其他金属离子同时沉淀。","再查通入二氧化碳后的分流","列 沉白/CaCO₃/固相 沉浅/MnCO₃/固相 杯/Mg²⁺/液相 ! 在该步骤比较碳酸盐的溶解性","钙、锰形成碳酸盐而镁主要留在溶液中，说明题设条件下碳酸镁较易溶解。"],
   ["C2026-海南-15","从废磁性材料回收氯化钇","列 矿黑/钇铁材料 盐白/少量氧化铝 晶白/水合氯化钇 ! 要依次排除铝和铁的干扰","先用铝的两性分离铝","分 矿灰/原料 杯/四羟基合铝酸根 盐灰/含钇铁固体 强碱溶解 留渣 铝以可溶配离子的形式转入液相","氧化铝能与强碱反应。把铝转入滤液后，保留含钇的固相。","酸溶后再利用水解差异","列 沉褐/Fe(OH)₃/先析出 杯/Y³⁺/保留在液相 ! 控制pH，防止钇同时沉淀","三价铁比三价钇更容易水解，可优先沉铁。水合氯化钇受热时也要考虑水解。"],
   ["C2022-天津-15","含铜废铁屑制氯化铁的酸浸","列 盐灰/铁屑 块铜/少量铜 瓶/稀盐酸 ! 两种金属接触时为何溶解更快？","只放大一处铁铜接触面","铁铜 电子从铁流向铜，氢离子在铜表面得电子","铁和铜接触并浸在电解质中形成原电池，铁为负极，失电子的反应加快。","酸浸与后续氧化分开看","氧 Fe Fe²⁺ 失2e⁻ 2H⁺ H₂ 得2e⁻ 2 酸浸先得到亚铁盐","稀盐酸与铁反应生成二价铁和氢气。目标氯化铁含三价铁，后续还需氧化。"],
   ["C2023-天津-13","氯化铜与碘化钾反应的两种证据","分 杯蓝/含铜体系 沉白/含碘沉淀 管碘/加淀粉显蓝 固相 液相 把碘离子的两种去向分别计数","由显蓝确定有碘生成","氧 2I⁻ I₂ 失2e⁻ 2Cu²⁺ 2Cu⁺ 得2e⁻ 2 先配出发生氧化还原的部分","两个碘离子被氧化，两份二价铜各得到一个电子。还要解释含碘沉淀的来源。","另有碘离子进入沉淀","量 球紫/被氧化 2 球紫/形成CuI 2 2份 2份 每两份二价铜共消耗四份碘离子","两个一价铜还各需一个碘离子生成CuI。碘离子兼作还原剂和沉淀剂。"],
   ["C2026-甘肃-15","钛铁矿制钛白流程中回收绿矾","列 矿黑/钛铁矿 盐灰/铁屑 晶绿/绿矾 ! 由FeSO₄·7H₂O反推铁的价态","把三价铁转为二价铁","氧 Fe Fe²⁺ 失2e⁻ 2Fe³⁺ 2Fe²⁺ 得2e⁻ 2 一份铁屑可还原两份三价铁","铁屑既是还原剂，自身氧化后也生成亚铁离子，便于统一回收。","利用硫酸亚铁溶解度的变化","路 杯绿/亚铁盐溶液 冷/降温 晶绿/绿矾 冷却 结晶 分离目标是含结晶水的硫酸亚铁","降温使硫酸亚铁溶解度下降，析出晶体后再把固体与母液分开。"],
   ["C2025-湖南-12","用碳酸氢钠沉锰时的计量","滴 无浅 碳酸氢钠溶液 除镉后的含锰液 生成碳酸锰 一个碳酸氢根能否配平电荷？","第一份碳酸氢根提供碳酸根","分 球蓝/HCO₃⁻ 沉浅/MnCO₃ 球红/H⁺ 形成沉淀 释放 锰离子进入碳酸盐沉淀","先写锰离子与一份碳酸氢根生成碳酸锰和氢离子，再查氢离子能否继续反应。","第二份碳酸氢根消耗氢离子","路 球蓝/HCO₃⁻ 杯/H₂CO₃ 氧/CO₂ 接受H⁺ 分解 另生成水，每份锰需两份碳酸氢根","合并两步消去氢离子。一个碳进入沉淀，另一个碳进入气体。"],
   ["C2025-北京-18","含硫废气吸收时的两条转化路径","列 气/SO₂ 杯/含Na₂SO₃ 杯/含NaHCO₃ ! 对照两条路径的共同产物","先看能释放气体的支路","分 杯/NaHCO₃ 杯/NaHSO₃ 氧/CO₂ 吸收SO₂ 逸出 二氧化碳离开体系","二氧化碳逸出使该支路容易向生成亚硫酸氢钠的方向进行。","共同产物对另一支路的影响","逆 杯/SO₃²⁻ 杯/HSO₃⁻ 吸收SO₂和水 增加产物抑制正向转化 一份亚硫酸根可形成两份亚硫酸氢根","前一路生成的亚硫酸氢根积累，会抑制亚硫酸根继续转化。两条转化率曲线应联系起来读。"],
   ["C2026-河北-16","钒渣中铁和钒的联合氧化","列 矿黑/FeO·V₂O₃ 对红/氧气 杯/氢氧化钠 ! 一份矿物包含一个铁和两个钒","逐种元素计算升价总数","比 铁 1 钒 4 1×1 2×2 铁由＋2到＋3，钒由＋3到＋5","一个铁失去一个电子，两个钒共失去四个电子，每份矿物总计失五份电子。","把电子总数配到二十","量 矿黑/矿物 4 对红/O₂ 5 4×5 5×4 四份矿物需要五份氧气","四份矿物中有八份钒。若每份钒生成一份Na₃VO₄，还需二十四份氢氧化钠。"],
   ["C2022-海南-15","生锈铜屑制胆矾时氧化铜单质","列 盐铜/铜屑 瓶/硫酸 瓶/双氧水 ! 如何使铜进入溶液又减少含硫尾气？","在酸性介质配电子","氧 Cu Cu²⁺ 失2e⁻ H₂O₂ 2H₂O 得2e⁻ 2 过氧化氢的还原还需要两个氢离子","过氧化氢接受两个电子，与氢离子共同生成水。硫酸提供酸性条件和硫酸根。","从原料一直查到晶体","路 杯蓝/硫酸铜溶液 晶蓝/胆矾 滤/分离 结晶 过滤 胆矾易溶于水，洗涤时注意溶损","此路线避免铜与热浓硫酸反应放出二氧化硫。获得晶体后还要防止洗涤时损失产品。"],
   ["C2023-海南-15","沉铍母液的回收与铍损失","分 杯/含铍浸出液 沉白/Be(OH)₂ 杯/母液 沉铍 过滤 从母液中查找可循环的盐","追踪铵根和硫酸根","回 盐白/硫酸铵 杯/除铝 杯/沉铍后母液 回收硫酸铵 沉铍时加入氨水，体系中已有硫酸根","铍进入沉淀，铵根和硫酸根留在母液中，可回收硫酸铵用于前段。","降低pH对残余铍的影响","比 原浓度 1 降低后 10 1倍 10倍 固定温度，比较残余Be²⁺浓度","pH下降0.5，氢氧根浓度的平方变为原来的十分之一。溶度积不变，残余铍浓度变成十倍。"],
   ["C2026-福建-12","无水硝酸铜制备中的气体与水汽","列 块铜/铜 气/N₂O₄ 晶蓝/易潮解晶体 ! 分开寻找水汽、粉末和反应气体","两种防护材料拦截的对象不同","列 柱/干燥管/阻挡水汽 棉/玻璃棉/拦截粉末 ! 防潮和拦截固体颗粒的原理不同","无水硝酸铜极易潮解，应避免水汽进入。玻璃棉主要起物理拦截作用。","继续追踪离开反应区的气体","变 气/无色NO 棕/红棕色NO₂ 接触O₂ 氧化 尾气仍需单独处理","一氧化氮遇氧可转为二氧化氮。干燥或挡粉装置都不能替代尾气处理。"],
   ["C2024-湖北-16","四核铍配合物的桥联计数","棱 空 四个铍占据顶点 每条棱连接两铍 配位环境相同 正四面体的投影，先数棱","每个铍与另外三个铍相连","比 顶点计数 12 独立棱数 6 4×3 12÷2 每条棱都从两端各数了一次","四个顶点各引出三条棱，每条棱有两个端点，故独立的棱共有六条。","每条棱对应一个桥联乙酸根","棱 配 灰色为铍 中心为氧 黄色为乙酸根 Be₄O(CH₃COO)₆","四个二价铍共带八个单位正电荷，六个乙酸根和一个氧离子恰好与之抵消。"],
   ["C2026-福建-6","铁钴镍合金浸出后分步沉淀","路 沉褐/沉铁 滤/沉钴 沉绿/沉镍 先除铁 再除钴 由沉淀的先后次序反推钴的价态","先算pH为3时三价铁的残留量","衡 沉褐/Fe(OH)₃ c(OH⁻)＝10⁻¹¹ Kₛₚ除以(10⁻¹¹)³ 2.7×10⁻⁶_mol/L 铁已达到题设沉淀完全标准","三价铁对应三个氢氧根。用氢氧根浓度的立方去除溶度积，结果低于题设限值。","比较同型氢氧化物的溶度积","迁 球浅/Co²⁺ 沉黑/Co(OH)₃ 沉钴时氧化 失 1 三价钴的氢氧化物更难溶","若钴原已是正三价，沉铁时就会被除去。现在能另行沉钴，说明这一步应有价态变化。"],
   ["C2022-湖北-16","减压除水后过滤磷酸晶体的温度","列 杯/85%磷酸 晶白/水合物 晶白/纯磷酸 ! 对照水合物与纯酸的熔点","使水合物熔化而纯酸保持固态","限 间 30 42 水合物熔点 纯酸熔点 ℃ 在两个熔点之间选择过滤温度","温度要高于水合物的熔点30 ℃，又要低于纯磷酸的熔点42 ℃。","在题给范围内分离晶体","分 滤/30至35℃ 晶白/纯磷酸 杯/含水母液 留下 通过 兼顾晶体保留和母液分离","题给30至35 ℃的区间符合分离要求，操作时取高于水合物熔点的温度更稳妥。"],
   ["C2025-甘肃-11","含锂酸浸液中的沉铜与沉锂","列 杯/含锂酸浸液 盐灰/铁粉 盐白/碳酸钠 ! 比较金属析出与盐析出的原理","铁置换铜时生成二价铁","氧 Fe Fe²⁺ 失2e⁻ Cu²⁺ Cu 得2e⁻ 2 沉铜属于氧化还原反应","铁失去两个电子，二价铜离子得到两个电子。除去铜后还需处理含铁杂质。","最后一步利用盐的溶解性","量 球蓝/Li⁺ 2 球灰/CO₃²⁻ 1 两份 一份 2Li⁺＋CO₃²⁻_→_Li₂CO₃↓","加入碳酸钠使难溶的碳酸锂析出。锂的价态未变，这一步利用沉淀平衡。"],
   ["C2026-湖南-15","氨硼烷中氮和硼之间的成键","列 氨/NH₃ 硼/BH₃片段 ! 由NH₃BH₃的两个片段分析电子来源","成三个键后比较中心原子的电子数","比 氮周围 8 硼周围 6 6＋2 6＋0 每个共价单键含两个电子","氨中氮有一对孤电子，硼烷片段中的硼只有六个价层电子，可提供空轨道。","把电子对指向缺电子的硼","氮硼 氮提供电子对，硼提供空轨道","把氨的孤电子对用于形成氮硼配位键，箭头由电子对的提供者指向接受者。"],
   ["C2025-广西-8","酸化硫代硫酸根的离子方程式","列 杯/Na₂S₂O₃ 滴/硫酸 ! 一个硫代硫酸根含两个硫原子","先把两个硫分配到两种产物","分 球黄/S₂O₃²⁻ 沉浅/S 气/SO₂ 固体 气体 还剩一个氧原子要配平","每份硫代硫酸根生成一份单质硫和一份二氧化硫，剩下的一个氧原子进入水。","用氢离子同时配氢和电荷","量 球红/H⁺ 2 水/H₂O 1 左侧2份 右侧1份 两侧总电荷均为零","左侧补两个氢离子，右侧生成一份水。注意标出硫沉淀与二氧化硫气体。"],
   ["C2025-陕晋青宁-11","由无色气体和漂白性找硫的转化","列 气/气体G/无色 气/气体J/无色且能漂白 ! 先锁定有特征性质的气体","用漂白性和转化关系交叉判断","合 盐黄/S 化/H₂S 气/SO₂ 升价 降价 两种气体中的硫归中为单质","结合原图，具有漂白性的J是二氧化硫。能与它归中生成单质硫的G是硫化氢。","按每摩尔硫化氢算电子数","氧 2H₂S 2S 失4e⁻ SO₂ S 得4e⁻ 4 每份硫化氢对应两份电子","硫化氢中硫从负二价升到零价，1 mol硫化氢完全参与归中时转移2 mol电子。"],
   ["C2025-广东-8","浓硫酸使蔗糖变黑的因果关系","变 糖/白色蔗糖 炭/黑色物质 浓硫酸 颜色变化 黑色来自哪种元素？","把蔗糖中的氢和氧按水的比例分组","比 氢原子 22 氧原子 11 22个 11个 蔗糖的分子式为C₁₂H₂₂O₁₁","氢与氧的原子数比为二比一，可按水的组成被脱去。","用简化的炭化过程解释现象","分 糖/一份蔗糖 炭/十二份碳 水/十一份水 残留 脱去 只看脱水炭化这一步","蔗糖失去相当于水的氢和氧，残留的碳使样品变黑。该现象体现浓硫酸的脱水性。"],
   ["C2025-广西-15","无水溴化氢气路中的杂质来源","列 气/气流 瓶溴/液溴 粒红/湿润填料 ! 逐段查找残余反应物和水汽","检查除杂后气体是否仍干燥","分 气/经湿润填料 气/溴化氢 水/可能夹带水汽 主体 杂质 去除残余溴与除水是两件事","气流经过湿润材料后可能带出水汽，判断能否得到无水产物还需检查后续干燥环节。","把气路检查延伸到末端","列 柱/除水/保护产品 洗/尾气处理/防止逸出 ! 干燥装置不能代替尾气处理","沿气流方向继续查找未收集气体的去向。腐蚀性尾气不应直接排入空气。"],
   ["C2024-江苏-12","二氧化硫通入三种溶液","列 杯/水 杯/NaOH 杯紫/KMnO₄ ! 单独看高锰酸钾恰好褪色的一组","核对硫和锰的变价","氧 5SO₂ 5SO₄²⁻ 失10e⁻ 2MnO₄⁻ 2Mn²⁺ 得10e⁻ 10 每个硫升两价，每个锰降五价","升降价总数最小公倍数是十，要把五个硫与两个锰配在一起。","把计量关系转为浓度关系","量 硫/硫酸根 5 球浅/二价锰 2 5份 2份 同一溶液的体积相同","按题设反应计量，每生成五份硫酸根就有两份二价锰生成。比较同一溶液中两者的计量浓度时体积可约去。"],
   ["C2025-天津-15","硫酸铜铵晶体的两路定量分析","分 容蓝/500_mL 沉白/硫酸钡 定/碘量滴定 分取 分取 每一路确定晶体中的哪种离子？","沿电子转移求二价铜的量","换 球蓝/Cu²⁺ 对紫/I₂ 球黄/S₂O₃²⁻ 2份 1份 2份 二价铜与硫代硫酸根等物质的量","两份二价铜氧化碘离子产生一份碘，再消耗两份硫代硫酸根。由分取量折回原液。","由硫酸根和铜补出铵根","衡 沉白/硫酸钡 n(SO₄²⁻)＝n(BaSO₄) 扣除等量Cu²⁺对应部分 余下每份配两份NH₄⁺ 两路数据先统一到同一份试样","按电荷守恒求铵根。再从晶体总质量扣去各离子的质量，得到结晶水的质量。"],
   ["C2025-福建-12","二硫代铁酸钾晶体的酸解","路 晶紫/KFeS₂ 杯/酸解液 气/生成气体 盐酸 酸解 先从化学式检查铁的价态","由正负电荷反推三价铁","络 Fe³⁺ Cl⁻ 4 四个氯离子 总电荷−1 仅示意计数 题给配离子为[FeCl₄]⁻","KFeS₂中钾显正一价，两个硫共显负四价，铁显正三价。酸解后铁仍为正三价。","按硫守恒换算硫化氢","量 晶紫/KFeS₂ 1 化/H₂S 2 1份 2份 两个硫共需要四个氢离子","每份试样生成两份硫化氢。再补入四个氯离子形成配离子，并保留钾离子。"],
   ["C2023-广东-12","蔗糖遇浓硫酸后为何疏松多孔","列 糖/蔗糖 瓶/浓硫酸 炭/黑色多孔固体 ! 黑色和孔隙是否来自同一步？","先解释黑色固体的来源","变 糖/C₁₂H₂₂O₁₁ 炭/炭 脱水 炭化 氢氧原子以水的组成比例脱去","浓硫酸使蔗糖脱水炭化，产生黑色的炭。接着看受热后的氧化还原反应。","部分炭被浓硫酸氧化","分 炭/含炭体系 氧/CO₂ 气/SO₂ 碳升价 硫降价 气体在固体中逸出，留下孔隙","部分炭被氧化为二氧化碳，浓硫酸被还原为二氧化硫。产生的气体使炭块膨胀疏松。"],
   ["C2026-浙江（1月）-19","废磷酸制磷酸二氢钾的中和终点","路 杯茶/废磷酸 杯/提纯液 晶白/KH₂PO₄ 除杂 中和 目标阴离子还保留几个氢？","把逐级中和的产物排开","路 杯/H₃PO₄ 球蓝/H₂PO₄⁻ 球灰/HPO₄²⁻ 加OH⁻ 再加OH⁻ 所需的是第一步中和产物","每增加一份氢氧根，可再中和一个可电离的氢。目标阴离子还保留两个氢。","按目标组成控制加碱量","量 球绿/KOH 1 球蓝/H₃PO₄ 1 1份 1份 中和生成KH₂PO₄和水","以等物质的量为计量依据，结合pH控制终点，避免碱过量使磷酸氢根比例升高。"],
   ["C2025-贵州-15","磁性纳米复合物中二氧化锰的定量","列 盐黑/Fe₃O₄ 盐黑/MnO₂ 定/EDTA滴定 ! 先分清磁性组分和待测组分","追踪一个锰对应的配体数","换 盐黑/MnO₂ 球浅/Mn²⁺ 球蓝/EDTA 1份 1份 1份 转化前后锰原子数守恒","四氧化三铁用于磁分离。二氧化锰转为二价锰后，与EDTA按一比一结合。","用毫摩尔直接换算毫克","衡 定/配位滴定 c_mol/L_×_V_mL cV_mmol 87cV_mg 二氧化锰的摩尔质量为87_g/mol","体积按毫升代入，标准液的量为cV毫摩尔，对应二氧化锰的质量为87cV毫克。"],
   ["C2026-广西-15","巯基乙酸测定中的剩余碘","路 杯/分取试液 杯茶/加过量碘 定/回滴 氧化 测余量 滴定管读数对应哪一部分碘？","将加入的碘分为两份","差 碘的加入总量 巯基乙酸消耗 剩余 用差量求 由回滴量求","两个巯基形成一个二硫键，共失去两个电子，恰好消耗一个碘分子。","对两部分分别按二倍换算","量 对紫/剩余I₂ 1 球黄/S₂O₃²⁻ 2 1份 2份 每份剩余碘消耗两份硫代硫酸根","分取液中巯基乙酸的量等于所加碘的量的两倍减去回滴用硫代硫酸根的量。最后补回分取倍数。"],
   ["C2025-广东-7","从单质到两级氧化物再到盐","路 球灰/单质X 气/氧化物1 瓶/氧化物2 氧化 再氧化 先试能连续升价的元素","把硫代入并核对特征性质","路 盐黄/S 气/SO₂ 瓶/SO₃ ＋4价 ＋6价 中间的二氧化硫能使品红褪色","硫可先生成四价氧化物，再继续氧化为六价氧化物。第一种氧化物具有漂白性。","接着走完酸和盐的转化","变 杯/H₂SO₄ 晶白/Na₂SO₄ 加NaOH 充分中和 三氧化硫与水生成硫酸","硫酸与足量氢氧化钠反应可生成硫酸钠，后半段的转化同样成立。"],
   ["C2025-河南-16","药用硫黄测定中的空白实验","列 盐黄/硫黄 瓶/过量KOH 定/盐酸滴定 ! 两组实验起始加碱量相同","用空白组找样品消耗的碱","差 空白组的耗酸量 与硫反应用掉的碱 样品中剩余的碱 两组耗酸量之差 样品组的耗酸量","空白不加硫，剩余碱较多。空白比样品多耗的盐酸，恰好对应硫反应消耗的氢氧根。","由总反应的系数折半","量 球蓝/OH⁻ 2 球黄/S 1 两份 一份 先把滴定体积差从mL换成L","若盐酸浓度为c mol/L，体积差为ΔV mL，则样品中的硫为cΔV/2000 mol。"],
   ["C2026-甘肃-16","草酸钙沉淀法间接测白云石中的钙","路 石/白云石 沉白/CaC₂O₄ 定/高锰酸钾滴定 转化 酸溶 每份沉淀带入多少草酸根？","在酸性介质配平电子数","氧 5C₂O₄²⁻ 10CO₂ 失10e⁻ 2MnO₄⁻ 2Mn²⁺ 得10e⁻ 10 每份草酸根失两个电子","每个草酸根中有两个正三价碳，各升一价。一份高锰酸根能接受五份电子。","从标液反推钙的物质的量","换 球紫/MnO₄⁻ 球蓝/C₂O₄²⁻ 球灰/Ca²⁺ 2份 5份 5份 沉淀中钙与草酸根一一对应","把高锰酸根的量乘以二分之五，即得钙的量。游离草酸根未洗净会使结果偏高。"],
   ["C2022-辽宁-13","如何检验钡离子是否沉淀完全","列 沉白/反应混合物 滴/碳酸钠溶液 ! 观察对象应是原沉淀还是上层清液？","先分开已有的沉淀和清液","分 沉白/静置后 管/上层清液 沉白/原有沉淀 取少量 保留 只观察新加入沉淀剂后的变化","沉淀浑浊会掩盖新生成的固体。取上层清液，再加入原沉淀剂。","检验清液中剩下的钡离子","滴 无无 碳酸钠溶液 少量上层清液 观察是否有新沉淀 若出现白色碳酸钡则尚未沉尽","没有新沉淀说明钡离子已达到该实验的沉淀完全标准，仍可能残留极少量。"],
   ["C2023-湖南-9","冶铜废水处理后的回用判断","路 杯/废水 沉褐/一级沉淀 沉黑/二级沉淀 石灰乳 硫化钠 第一阶段pH为4，铝是否沉尽？","把pH为4与铝的沉淀区间对照","限 间 3.5 4.6 开始沉淀 完全沉淀 pH 3.5_＜_4_＜_4.6","铁在pH为3.2时已沉淀完全，而铝在pH为4时只部分沉淀。","第二阶段仍需查出水组成","分 杯/第二级混合液 沉黑/硫化物沉渣 杯/出水 除铜锌 仍需检验 还要检查残留离子及过量沉淀剂","铜、锌达到去除要求，只能说明这两项合格。回用还要按标准检查其他组分。"],
   ["C2025-四川-16","锰配合物测氯的维生素C返滴定","列 杯/20.00_mL试液 瓶/维生素C 定/碘液滴定 ! 标准碘液平均用量20.20_mL","把加入量拆成消耗和剩余","差 维生素C初始量0.300_mmol 已反应 剩余 0.098_mmol 0.202_mmol 0.326667 碘与剩余维生素C按一比一反应","由碘液滴定量得到剩余的维生素C为0.202 mmol。用初始量减去它，得到样品的消耗量。","换算成配合物接受的电子数","比 维生素C 1 电子 2 0.098 0.196 物质的量单位均为mmol","每份维生素C提供两份电子。把0.196 mmol与样品的物质的量比较，再按题给反应式检验氯数。"],
   ["C2023-北京-5","混合废气进入碳酸氢钠吸收液","合 洗/装置a 氧/CO₂ 气/SO₂ - - 先比较两种气体对应的酸","二氧化硫能使碳酸氢根放气","路 气/SO₂ 杯/碳酸氢钠 氧/CO₂ 吸收 释放 亚硫酸的酸性强于碳酸","二氧化硫进入水后可使碳酸氢根转化为二氧化碳，二氧化碳会从溶液中逸出。","重新检查吸收装置的出口","分 洗/吸收液 杯/含硫离子 氧/二氧化碳 液相 气相 碳酸氢钠并未同时净吸收两种气体","气相可含原有和新生成的二氧化碳。判断吸收对象要比较气体进入和离开时的变化。"],
   ["C2024-福建-12","回收氧化镓的配位返滴定","路 盐白/Ga₂O₃ 容/定容 定/硫酸铜滴定 溶解 分取 滴定的是剩余配体还是镓？","按配体的两种去向求差","差 配体加入总量 与镓结合 与铜结合 一份配体对应一份镓 由硫酸铜用量求出","用加入的配体总量减去铜离子滴定的剩余量，得到分取液中镓的物质的量。","由镓换算氧化镓","量 球灰/Ga 2 盐白/Ga₂O₃ 1 两份 一份 先乘总体积与分取体积之比","换回整份试液中的镓，再除以二才是氧化镓的物质的量。用它计算纯物质质量和纯度。"],
   ["C2023-重庆-15","磁性氧化铁副产物中的氯化钙","列 晶白/样品1.000_g 沉白/草酸钙 定/24.00_mL ! 标准液为0.1000_mol/L高锰酸钾","先从高锰酸根换算到草酸根","换 球紫/MnO₄⁻ 球蓝/C₂O₄²⁻ 球灰/Ca²⁺ 2.400_mmol 6.000_mmol 6.000_mmol 两份高锰酸根对应五份草酸根","酸性条件下两份高锰酸根得十份电子，恰由五份草酸根提供。草酸钙中钙与草酸根等量。","折算成无水氯化钙的质量","衡 秤/样品 n(CaCl₂)＝0.0060_mol 乘以111_g/mol 得0.666_g 质量分数为66.6%","以无水氯化钙的摩尔质量计算，再除以水合物样品总质量，计算纯氯化钙时不计结晶水。"],
   ["C2024-安徽-16","重铬酸钾滴定赤铁矿中的铁","列 矿红/赤铁矿 管绿/亚铁溶液 定/重铬酸钾 ! 为什么还原后要立即滴定？","每个重铬酸根有两个六价铬","氧 6Fe²⁺ 6Fe³⁺ 失6e⁻ Cr₂O₇²⁻ 2Cr³⁺ 得6e⁻ 6 一份重铬酸根对应六份二价铁","每个铬降三价，两个铬共得六个电子。由标液用量乘六可得亚铁离子量。","空气提前氧化会使读数偏小","分 杯绿/Fe²⁺ 杯黄/被空气氧化 定/被标液氧化 拖延 滴定 只有第二部分消耗重铬酸钾","若放置过久，部分亚铁离子被氧气氧化，消耗的标准液减少，测得铁含量偏低。"],
   ["C2023-广东-9","沿气流查找两处浑浊的来源","路 管/Ⅰ_硫代硫酸盐 管粉/Ⅱ_品红 管/Ⅲ_硫化钠 气流 气流 先确定第一支试管中的气体","酸化后同一试管产生固体和气体","分 管/Ⅰ 沉浅/硫 气/二氧化硫 产生浑浊 进入Ⅱ 硫代硫酸根遇酸发生分解","第一支试管中出现硫，放出的二氧化硫能使第二支试管中的品红褪色。","硫化物又能还原二氧化硫","合 沉浅/Ⅲ中生成硫 气/SO₂ 杯/硫化钠 还原 氧化 硫的化合价从＋4与−2归中到0","进入第三支试管的二氧化硫与硫化物归中，生成单质硫，因而这里也会浑浊。"],
   ["C2025-北京-19","碘量法测定溶液中的溴","路 杯溴/含溴溶液 杯茶/析出碘 定/硫代硫酸钠 加KI 滴定 先把两步反应按电子数接起来","一份溴对应两份硫代硫酸根","换 对红/Br₂ 对紫/I₂ 球黄/S₂O₃²⁻ 1份 1份 2份 消耗的硫代硫酸根折半即为溴的量","一份溴氧化两份碘离子，生成一份碘。每份碘消耗两份硫代硫酸根。","核查挥发造成的误差","分 杯溴/生成的溴 杯溴/仍在溶液 气黄/进入气相 可滴定 未计入 只测溶解部分会低估生成量","若有溴挥发，根据液相溴量反推的二价锰浓度将偏低。"],
   ["C2023-重庆-16","焦炭与二氧化碳反应的转化率","路 氧/CO₂ 炉/焦炭 气/出口气体 进入 反应 先扣除惰性气体对分析的影响","把生成的一氧化碳折回原料","量 氧/CO₂ 1 一/CO 2 反应1份 生成2份 C＋CO₂_→_2CO","设出口一氧化碳为x，剩余二氧化碳为y。已反应的二氧化碳只有x的一半。","把原料总量还原出来","差 初始二氧化碳 已反应 剩余 x/2 y","以反应量除以初始量，得到转化率(x/2)÷(x/2＋y)，化简为x/(x＋2y)。"],
   ["C2022-湖南-13","氯化铁与亚硫酸钠的滴加顺序","列 杯黄/氯化铁 杯/亚硫酸钠 滴/改变滴加顺序 ! 分别寻找水解和还原的证据","红褐色来自三价铁水解","路 球蓝/SO₃²⁻ 球红/H⁺ 杯茶/红褐色胶体 消耗 水解增强 氢离子减少使水解平衡移动","亚硫酸根能与氢离子结合，促进铁离子水解。红褐色不能单独用来证明还原反应。","再看亚铁离子的检验","变 杯茶/实验②混合液 沉蓝/蓝色沉淀 铁氰化钾 检出Fe²⁺ 同一体系可同时发生水解和还原","出现蓝色沉淀说明有亚铁离子，支持部分三价铁同时被还原。"],
   ["C2024-湖北-7","过量二氧化硫通入硫化钠溶液","列 二/过量SO₂ 杯/Na₂S 沉浅/淡黄色沉淀 ! 生成硫以后，溶液还能继续反应吗？","先确定出现浑浊的原因","合 沉浅/单质硫 球黄/S²⁻ 二/SO₂ 升两价 降四价 两份硫离子和一份二氧化硫归中","负二价硫和正四价硫可以归中得到单质硫。但此时仍需检查溶液中是否存在亚硫酸根。","过量气体继续与亚硫酸根反应","变 杯/SO₃²⁻ 杯/2HSO₃⁻ 再通SO₂ 还需一份水 终态不能停留在亚硫酸钠","一份亚硫酸根与一份二氧化硫和水生成两份亚硫酸氢根。总反应须计入这一步。"],
   ["C2026-湖北-4","浓硫酸氧化铜的装置判读","列 盐铜/铜片 瓶/浓硫酸 管粉/品红 棉/碱液棉花 ! 分清检验气体与吸收尾气的作用","按电子转移确定含硫气体","氧 Cu Cu²⁺ 失2e⁻ S(Ⅵ) S(Ⅳ) 得2e⁻ 2 硫由＋6价降至＋4价","铜被氧化，部分浓硫酸被还原为二氧化硫。检验该气体可以支持浓硫酸的氧化性。","沿气体去向检查各段","路 二/SO₂ 管/品红褪色 棉/碱液棉花 检验 吸收 检验后仍可能有二氧化硫逸出","品红褪色是观察依据，碱液棉花用于减少残余气体逸出，两者承担不同任务。"],
   ["C2025-海南-17","光热发电熔盐中的亚硝酸钠定量","列 容/250_mL 管/取25.00_mL 定/碘量法 ! 把分样倍数与反应系数分开","沿三碘离子连接两次反应","换 球灰/NO₂⁻ 杯茶/I₃⁻ 球黄/S₂O₃²⁻ 2份 1份 2份 亚硝酸根与硫代硫酸根等量","按题给两步方程式，先约去中间的三碘离子。再用样品耗液体积扣除空白。","从分样折回总量","衡 容/原液 c₁(V₁−V₀)_mmol 乘以250/25 再乘以69_mg/mmol 体积用mL，结果换成g","取样液中亚硝酸根的量乘十得到总量。用亚硝酸钠的摩尔质量折算，得0.69c₁(V₁−V₀) g。"],
   ["C2026-山东-19","由两组滴定数据求甲酸钠含量","列 秤/样品 定/样品组读数 定/空白组读数 ! 含氰样品有剧毒，仅作题面数据分析","先统一氧化剂当量再扣空白","差 起始氧化剂总当量 样品消耗 剩余部分 由两组数据求差 换算至同一基准","将不同滴定读数都换成对应的电子转移量，再用差值求样品消耗的部分。不同标准液体积不能直接相减。","由分取量折回原样品","衡 秤/质量换算 分取液中甲酸钠的量 乘以总体积与分取体积比 乘摩尔质量后除以样品质量 最终结果是无量纲的质量分数","检查每个体积对应哪一份溶液。分取倍数只需乘一次，再把纯物质质量和样品质量统一单位。"],
   ["C2022-福建-12","铈锰催化剂氧化一氧化碳的效率","列 气/11.2_L混合气 一/CO占1% 碘/0.1016_g碘 ! 气体体积已折算到标准状况","用碘反推未反应的一氧化碳","换 碘/I₂ 一/剩余CO 一/入口CO 0.4_mmol 2_mmol 5_mmol 每生成一份碘对应五份剩余CO","碘的质量除以254 g/mol，再乘五得到剩余量。入口量由标准状况下的体积和体积分数计算。","分清测得的是未反应量","差 入口一氧化碳5_mmol 已反应 剩余 3_mmol 2_mmol 0.6 转化率为3÷5＝60%","若未把装置内残留的一氧化碳带到检测端，测得的剩余量会偏小，算出的转化率偏大。"],
   ["C2023-山东-18","三氯甲硅烷的称量法测定","列 秤/样品m₁_g 盐白/灼烧后固体 秤/固体m₂_g ! 哪个元素贯穿处理前后？","用硅守恒连接两种物质","量 球灰/SiHCl₃ 1 盐白/SiO₂ 1 一份 一份 每个化学式中都只有一个硅","灼烧得到二氧化硅，按硅守恒求原三氯甲硅烷的物质的量。","由固体质量反推样品纯度","衡 秤/称量 m₂÷60_mol 乘以135.5_g/mol 再除以m₁_g 质量分数为135.5m₂/(60m₁)","先把二氧化硅的质量换成物质的量，再乘目标物的摩尔质量。分母用原样品的质量。"],
   ["C2024-重庆-16","重铬酸盐测二硫化铁含量","路 矿黄/FeS₂ 杯绿/亚铁离子 定/滴定 处理 氧化 用铁原子数连接样品和标准液","沿铁守恒反推样品","换 球橙/Cr₂O₇²⁻ 球绿/Fe²⁺ 矿黄/FeS₂ 1份 6份 6份 两个六价铬共接受六个电子","若标准液浓度为c mol/L，耗液V mL，试样中二硫化铁为6cV/1000 mol。","检查是否有额外耗液来源","合 定/标准液消耗 球绿/Fe²⁺ 杯/剩余还原剂 应计入 干扰 余下的还原剂也可能消耗重铬酸根","若把额外耗液量全部折算成铁，测得的二硫化铁含量会偏高。"],
   ["C2022-广东-5","二氧化硫接触不同试液的棉花","列 色紫/湿润石蕊 色红/品红 色紫/酸性KMnO₄ ! 变色和褪色是否由同一种性质引起？","先看湿润石蕊的颜色","变 色紫/紫色石蕊 色红/变红 有SO₂ 溶于水 局部溶液呈酸性","湿润使二氧化硫能够溶于水。形成的酸性溶液能使紫色石蕊变红。","两种褪色的机制也有区别","分 二/SO₂ 管/品红褪色 管/高锰酸钾褪色 漂白 还原 后者伴随锰元素价态降低","二氧化硫使品红褪色体现漂白性，使酸性高锰酸钾褪色则体现还原性。"],
   ["C2022-河北-14","香菇中亚硫酸盐的碘量法测定","列 菌/10.00_g香菇 杯茶/预加碘液 定/补滴碘液 ! 回收率为95%，另有空白读数","把预加和补滴合并再扣空白","衡 定/净耗碘液 0.30＋1.00−0.10 1.20_mL 对应1.20×10⁻⁵_mol碘 一份碘恰好氧化一份二氧化硫","样品反应消耗的碘既包括预加部分，也包括后滴入的部分。减去空白后按0.01000 mol/L换算。","回收率和样品质量都作分母","换 二/检出SO₂ 菌/折回样品 秤/每千克 0.768_mg 除以0.95 80.8_mg 10.00_g＝0.01000_kg","实际检出量是原含量的95%，所以要除以0.95。再除以样品质量，得80.8 mg/kg。"],
   ["C2022-重庆-15","退锡液回收产品中锡的滴定","列 杯/含Sn²⁺ 定/碘酸钾 管/淀粉指示剂 ! IO₃⁻还原为I⁻，有几个电子转移？","先按碘和锡的变价配平","氧 3Sn²⁺ 3Sn⁴⁺ 失6e⁻ IO₃⁻ I⁻ 得6e⁻ 6 每份碘酸根氧化三份二价锡","碘由正五价降至负一价，每个锡升两价。用量比为一比三。","乘三后再算锡的质量","比 碘酸根 1 锡 3 0.00200 0.00600 两行物质的量单位均为mol","用锡的物质的量乘摩尔质量，除以该份样品质量。终点前后注意过量碘酸根与碘离子可生成碘。"],
   ["C2022-辽宁-17","蒽醌法产品中过氧化氢的含量","列 秤/产品2.50_g 容/定容 定/取20.00_mL ! 对照平行滴定记录再求平均值","舍去明显偏离的数据","衡 定/标准液用量 20.90_mL明显偏离 另两次取平均 20.00_mL 体积换算为0.02000_L","先判断平行测量是否相近，再取有效结果的平均值。不能把离群值一起平均。","用高锰酸根折算过氧化氢","量 球紫/MnO₄⁻ 2 过/H₂O₂ 5 2份 5份 分取部分含0.00250_mol过氧化氢","酸性条件下一份高锰酸根得五份电子，一份过氧化氢失两份。求全样品含量时还要乘定容与移取体积之比。"],
   ["C2026-山东-14","高炉煤气中铁基与钙基物质的配比","列 一/CO/2份 氧/CO₂/3份 对蓝/N₂/5份 ! 氧化亚铁与一氧化碳反应后新增什么？","先用氧化亚铁处理一氧化碳","变 一/2份CO 氧/2份CO₂ 需2份FeO 同时生成铁 一份一氧化碳消耗一份氧化亚铁","按FeO＋CO生成Fe和CO₂计算。原有二氧化碳和新生成的二氧化碳都要计入下一步。","合计氧化钙需要固定的气体","量 盐黑/FeO 2 盐白/CaO 5 2份 3＋2份 理论物质的量比为2∶5","二氧化碳合计五份，按生成碳酸钙的计量需氧化钙五份。氮气不参与这两步。"],
   ["C2023-湖北-18","铜的氧化产物X与碘量滴定","变 盐灰/铜的氧化物X 盐黑/黑色CuO 热分解 惰性气氛 产物与原物质的质量比为5∶6","以一摩尔铜为共同基准","比 CuO 80 X 96 80_g 96_g 每摩尔铜多结合16_g氧","按铜守恒把五比六换算成八十比九十六。X比氧化铜多一份氧，化学式为CuO₂。","合计铜和过氧根接受的电子","差 每份CuO₂共接受三份电子 二价铜 过氧根 得一份 得两份 0.333333 每份X对应三份硫代硫酸根","铜和过氧根都能氧化碘离子。硫代硫酸根用量除以三得到X的量，再用96 g/mol折算纯度。"],
   ["C2024-山东-19","钢中硫的燃烧和碘酸钾滴定","路 块灰/钢样 二/二氧化硫 定/碘酸钾 燃烧 测定 含硫气体和标准液之间如何换算？","按硫和碘的总变价配平","氧 3SO₂ 3SO₄²⁻ 失6e⁻ IO₃⁻ I⁻ 得6e⁻ 6 一份碘酸根对应三份硫","碘酸根可经过碘单质参与反应。按总电子转移，每个碘接受六个电子，每个四价硫提供两个。","由毫升直接折算毫克","衡 定/消耗V_mL 0.002000V_mmol碘酸根 乘三得到硫的毫摩尔数 再乘32_mg/mmol 样品质量为a_mg，质量分数为(19.2V/a)%","体积按毫升代入，硫的质量为0.192V mg。与a mg相比，换成百分数。"],
   ["C2026-上海-2","密闭体系中缓慢滴加碳酸钠溶液","列 杯/碳酸钠溶液 瓶/反应容器 ! 既要调节滴速，又要考虑两侧气压","先看液体通道是否可调","压 断 只画液体通路 活塞可以调节液体通过的快慢","判断能否缓慢加入，先找液路中的活塞。密闭容器内气压变化也会影响滴速。","再加一条连通气相的支管","压 通 支管通向烧瓶气相 恒压滴液漏斗的原理示意","平衡管连通漏斗液面上方和反应容器的气相，减小气压差对滴速的干扰。"],
   ["C2022-海南-17","磷酸吸收氨气制干粉灭火剂","列 瓶/85%磷酸 容/100_mL 氨/氨气 ! 需配制1.7_mol/L的磷酸溶液","先求所需纯磷酸的质量","衡 容/目标溶液 0.100_L×1.7_mol/L 0.170_mol 乘98_g/mol得16.66_g 这是纯磷酸的质量","计算目标体积时用升，先求磷酸的物质的量，再求纯磷酸的质量。","折回浓磷酸的质量和体积","换 球蓝/纯磷酸 瓶/浓磷酸 杯/所需体积 16.66_g 19.60_g 11.5_mL 先除以85%，再除以1.7_g/mL","质量分数把纯溶质质量与原液质量联系起来，密度才用于将原液质量换成体积。"],
   ["C2025-广东-4","燃煤时氧化钙固定二氧化硫","列 炉/燃煤炉 盐白/CaO 二/SO₂ ! 先辨明高温反应所处的物态","含硫气体转入固相","合 盐白/含硫固体 盐白/氧化钙 二/二氧化硫 固体 气体 反应发生在炉内高温条件下","氧化钙能与酸性氧化物二氧化硫反应。这里没有两种难溶盐在水溶液中的转化。","有氧条件下可进一步氧化","迁 盐白/CaSO₃ 盐白/CaSO₄ 氧化 失 2 每个硫由＋4价升到＋6价","富氧条件下，四价硫还能被氧化成六价硫，最终以硫酸盐形式固定下来。"],
   ["C2026-江西-3","铜丝与浓硫酸的接触控制","列 盐铜/铜丝 瓶/浓硫酸 管粉/品红溶液 ! 哪一项变化能直接控制反应物接触？","比较铜丝移动前后的相对位置","铜丝 只示意接触关系，省略气路和加热装置","铜丝在液面下时接触反应液。将铜丝移至液面上方，可使主要反应物分离。","从未褪色倒查可能原因","合 管粉/品红未褪色 气/产气不足 洗/气路漏气 可能 可能 单一现象不足以证明漏气","品红没褪色只说明未观察到预期变化。还要排查反应是否充分、产生的气体是否已到达。"],
   ["C2022-山东-18","氯化亚铁水合物的结晶水数","列 定/实验Ⅰ测铁 秤/实验Ⅱ测失重 ! 两份等质量试样分别提供哪个量？","由重铬酸根求铁盐的量","量 球橙/Cr₂O₇²⁻ 1 球绿/Fe²⁺ 6 cV_mmol 6cV_mmol 每个水合盐化学式中含一个铁","重铬酸根中的两个铬从正六价降至正三价，一份重铬酸根可氧化六份亚铁离子。","再从失重求水的量","衡 秤/第二份试样 脱水前后质量差 除以18_g/mol 得结晶水的量 结晶水数＝水的量÷铁盐的量","先把水和铁盐换成相同的物质的量单位。若第二份试样失水不充分，结晶水数会偏小。"],
   ["C2024-浙江（1月）-20","由氧化铜恒重数据反推试样纯度","列 坩/空坩埚/31.230_g 秤/恒重后/32.814_g ! 硫化氢有毒，仅作题面数据分析","从总质量扣除空坩埚","衡 坩/氧化铜 32.814−31.230 1.584_g 除以80_g/mol 得氧化铜0.01980_mol","坩埚质量不属于氧化铜。用差值和氧化铜摩尔质量求最终得到的铜的物质的量。","按一比一关系逆推","换 盐黑/CuO 盐黑/CuS 化/H₂S 0.01980_mol 0.01980_mol 0.6732_g 样品质量0.680_g，纯度为99%","由铜守恒换算硫化铜，再由硫守恒换算硫化氢。用纯物质质量除以试样质量。"],
   ["C2025-河南-4","黄色矿物到黑色硫化物的转化","路 盐红/红棕色Y 杯黄/棕黄色Z 杯绿/浅绿色R 转化 转化 先抓相邻三步的颜色","由铁的价态把颜色对应起来","列 盐红/Fe₂O₃ 杯黄/Fe³⁺ 杯绿/Fe²⁺ ! 前两者均含三价铁","红棕色氧化铁形成三价铁溶液，再经还原得到浅绿色亚铁盐溶液。","回查黑色末产物的稳定条件","变 盐黑/FeS 杯绿泡/含Fe²⁺ 强酸中 放出H₂S 强酸会使硫化亚铁溶解","末产物与起始矿物都含铁和硫。硫化亚铁遇强酸会溶解，因此强酸性不利于得到它。"],
   ["C2025-浙江（6月）-10","四水合氯化亚铁脱水的条件","变 晶绿/FeCl₂·4H₂O 盐白/无水FeCl₂ 脱水 目标产物 受热时还要考虑什么反应？","水解可能使氯化物损失","分 晶绿/水合物 水/结晶水 酸/氯化氢 脱水 可能水解 氯化氢逸出会促进水解","简单加热时，氯化物可能发生水解。若氯化氢不断离开，水解会进一步进行。","分析干燥氯化氢的双重作用","列 酸/HCl/抑制水解 气/干燥气流/带走水汽 ! 同时控制水汽和氯化氢","题设干燥氯化氢气氛既有利于除去水分，又有利于抑制水解，保留氯化亚铁。"],
   ["C2026-云南-9","铁硫反应所得黑色固体的检验","路 盐黑/黑色固体 杯/反应液 管/上层清液 稀硫酸 取样 留意显色发生的时间","比较取样后两种试剂的现象","分 管/清液 沉蓝/蓝色沉淀 管浅/稍后浅红 铁氰化钾 KSCN 蓝色沉淀支持存在亚铁离子","铁氰化钾检出二价铁。硫氰酸钾起初无明显现象，五分钟后才出现浅红色。","延迟显色要排查后续氧化","迁 球绿/Fe²⁺ 球黄/Fe³⁺ 溶解氧可能参与 失 1 不能把后来检出的三价铁归于原固体","减少溶解氧干扰，有助于判断原样中铁的价态。要分清反应产物与放置后生成的物质。"],
   ["C2026-河南-9","铁盐先变绿又变红时的配体竞争","路 管红/红色 管锰/绿色 管红/红色 加草酸盐 加酸 分清游离和已配位的硫氰酸根","生成绿色配合物时释放原配体","分 杯红/铁硫氰配合物 杯锰/铁草酸配合物 球灰/SCN⁻ 竞争配位 释放 体积变化忽略，游离SCN⁻浓度上升","加入草酸根后，一部分铁离子改与草酸根结合。原先与铁结合的硫氰酸根回到溶液。","加酸减少可用的草酸根","变 管锰/绿色体系 管红/红色恢复 加H⁺ 草酸根质子化 硫氰酸根可重新配位","草酸根接受质子，竞争配位能力下降。红色重新出现，不能据此认为铁发生变价。"],
   ["C2026-湖南-11","铜铁粉末反应后的固体残渣","列 盐铜/铜粉 盐灰/铁粉 杯碘/深蓝色溶液 ! 从后续显色倒推滤液中的金属离子","铜氨配离子是判断线索","变 杯蓝/含Cu²⁺ 杯碘/铜氨配离子 过量氨水 深蓝色 原滤液中仍有二价铜","由深蓝色配离子可知，分出固体残渣时，液相仍含有二价铜离子。","假设残渣中还有铁","氧 Fe Fe²⁺ 失2e⁻ Cu²⁺ Cu 得2e⁻ 2 铁会继续置换铜","铁与二价铜离子能够继续反应。按充分反应的前提，残渣中不应再有金属铁。"],
   ["C2026-海南-6","试剂瓶塞放置与防污染","列 瓶/试剂瓶 管/试管 棉/尾气吸收棉 ! 先检查接触试剂的表面","认清瓶塞哪一面进入瓶内","列 塞正/塞头朝上/内侧接触桌面 塞/塞头朝下/内侧离开桌面 ! 图中深色宽端为塞头","瓶塞内侧若接触桌面，可能沾上杂质，也可能把腐蚀性液体带到桌面。","将瓶塞倒放后再检查取液位置","变 塞/瓶塞倒放 瓶/盖回原瓶 保持内侧清洁 防污染 题图还需检查瓶口和试管口的位置","取用液体时应防止试剂沿外壁流出。检查操作图时，要同时关注污染和飞溅风险。"],
   ["C2022-北京-16","用电量换算煤样中的硫","路 炭/煤样 二/SO₂ 槽/电解池 转化 检测 测量的是补回三碘离子所用的电量","将硫的变价与碘的变化相连","氧 SO₂ SO₄²⁻ 失2e⁻ I₃⁻ 3I⁻ 得2e⁻ 2 每份硫消耗一份三碘离子","二氧化硫还原三碘离子，阳极再把碘离子氧化，直至恢复原来的离子浓度比。","按每摩尔硫转移两摩尔电子换算","衡 槽/测得电量Q Q÷F 电子的物质的量 再除以2 n(S)＝Q/(2F)","法拉第常数F表示一摩尔电子所带电荷量的绝对值。电量先换电子量，再换硫的量。"],
   ["C2023-山东-13","制氧化亚铜时吸收母液的循环","列 二/气体Ⅰ 杯/调至pH_11 晶白/化合物X ! 看碱性条件下哪种含硫离子占优","亚硫酸氢根在碱性条件下失质子","变 球黄/HSO₃⁻ 球黄/SO₃²⁻ 加碱 失去H⁺ 碱性较强时以亚硫酸根为主","pH为11时，亚硫酸根占优势，X对应亚硫酸钠。母液中也含有亚硫酸根。","亚硫酸根还能继续吸收气体","回 洗/吸收SO₂ 纸/调pH 滤/分离 溶液Y回吸收单元 SO₃²⁻＋SO₂＋H₂O_→_2HSO₃⁻","母液返回吸收二氧化硫。亚硫酸根能接受质子，也有助于减少后续维持酸度所需的补碱量。"],
   ["C2022-北京-6","氧化还原反应与溶液pH降低","列 化/H₂S 对绿/Cl₂ 纸/比较pH ! 同时查变价和酸性变化","先核对硫和氯的变价","氧 H₂S S 失2e⁻ Cl₂ 2Cl⁻ 得2e⁻ 2 一份硫化氢恰好与一份氯气反应","硫升两价，两个氯各降一价。再把未列出的氢原子补回反应式。","弱酸被消耗并生成强酸","变 杯/硫化氢溶液 沉浅/硫和盐酸 通入氯气 酸性增强 H₂S＋Cl₂_→_S↓＋2HCl","生成的盐酸充分电离，使氢离子浓度增大，因此pH下降。"],
   ["C2023-河北-9","品红褪色能否说明发生还原反应","列 二/二氧化硫 管粉/品红溶液 ! 判断氧化性需要哪种证据？","有色物质可转为无色物质","变 管粉/品红 管/无色 加入SO₂ 形成无色物质 品红褪色体现二氧化硫的漂白作用","二氧化硫能与某些有色物质结合，形成不稳定的无色物质。颜色消失未必伴随硫降价。","与真正的硫降价反应对照","迁 二/SO₂ 盐黄/S 另举归中反应 得 4 硫由＋4价降为0价才有明确得电子证据","例如二氧化硫与硫化氢反应时，四价硫降为零价。仅有品红褪色不能推出相同结论。"],
   ["C2024-浙江（6月）-7","冠醚空腔能否容纳钾离子","列 球蓝/K⁺/直径276_pm 球灰/冠醚空腔/260至320_pm ! 先把两种直径换成同一单位","把尺寸与含氧的环状结构联系","冠 空 18冠6 六个氧原子 结构示意，非比例 空腔直径范围包含276_pm","十八元环中有六个氧原子。对照题给数值，钾离子的直径与空腔大小相配。","相近的尺寸有利于多点结合","冠 钾 中心为钾离子 环上氧朝向内侧 平面示意 冠醚可识别并结合钾离子","钾离子可同时与多个氧原子相互作用。这种结构能解释冠醚对钾离子的识别。"],
   ["C2022-江苏-6","硅片刻蚀反应的离子方程式","列 片/氧化硅表面 瓶/HF 杯/氟硅酸 ! 按题设的电离信息处理两种酸","先数硅周围的六个氟","络 Si F 6 六氟硅酸根 SiF₆²⁻ 仅示意计数 左侧需六份HF，弱酸保留化学式","题设氟硅酸完全电离，写成氢离子和六氟硅酸根。一个硅配六个氟。","分配六个氢原子","分 球白/六份氢 水/2H₂O 球红/2H⁺ 四份 两份 右侧两个正电荷与两个负电荷相抵","二氧化硅中的两个氧形成两份水，余下两个氢以氢离子形式存在。核对两侧总电荷均为零。"],
   ["C2024-浙江（6月）-20","无水碘化铝的银量返滴定","列 秤/1.0200_g样品 容/250_mL 定/取25.00_mL ! 分清加入的银和滴定的剩余银","先从银离子总量中扣余量","差 加入Ag⁺共1.000_mmol 与碘离子沉淀 与SCN⁻沉淀 0.7440_mmol 0.2560_mmol 0.744 返滴定只测过量银离子","一份硫氰酸根沉淀一份银离子。加入银离子的总量减去剩余量，就得到分取液中的碘离子量。","三个碘对应一份碘化铝","换 球紫/分取液I⁻ 盐白/分取液AlI₃ 盐白/原样AlI₃ 0.7440_mmol 0.2480_mmol 2.480_mmol 先除以3，再乘分取倍数10","按408 g/mol换算纯碘化铝质量，再除以1.0200 g，得到纯度99.20%。"],
   ["C2025-河北-4","环己烷和戊烯混合物中的碳","列 环/环己烷 戊/戊烯一种结构 秤/共28_g ! 不知两组分的比例，能否算总碳量？","把分子式同时化为最简式","合 球灰/CH₂ 环/C₆H₁₂ 戊/C₅H₁₀ 同除6 同除5 两种烃每份碳都对应两份氢","两种烃的碳氢原子数比相同，所以碳的质量分数不随混合比例变化。","按最简式单位计数","衡 秤/28_g 28÷14 2_mol_CH₂单位 2_mol碳原子 碳原子数为2Nₐ","每个最简式单位含一个碳。这里算的是最简式单位的量，混合物的分子总量仍未知。"],
   ["C2026-黑吉辽蒙-6","镁与二氧化碳反应的电子数","列 块灰/镁 氧/4.4_g_CO₂ ! 先查二氧化碳中碳的化合价","每个碳接受四个电子","氧 2Mg 2Mg²⁺ 失4e⁻ CO₂ C 得4e⁻ 4 镁形成氧化镁，碳变为单质","两个镁原子各失两个电子，碳从正四价降为零价。氧的价态不变。","由二氧化碳质量换算电子数","比 CO₂ 1 电子 4 0.10_mol 0.40_mol 4.4÷44＝0.10","二氧化碳的物质的量乘四，得到电子的物质的量。再乘阿伏加德罗常数得到电子数。"],
   ["C2025-广西-3","过氧化氢氧化蚁酸时的两种计数","列 过/H₂O₂/0.1_mol 杯/蚁酸 氧/CO₂ ! 成键数与电子转移数要分开计算","寻找同种元素间的共价键","键 过 每个过氧化氢分子有一根非极性共价键","两个氧原子的电负性相同，氧氧单键为非极性键。0.1 mol过氧化氢含0.1 mol这种键。","每个氧原子都发生降价","迁 过/H₂O₂ 水/2H₂O 氧从−1价到−2价 得 2 每个过氧化氢分子接受两个电子","两个氧各降一价。因此0.1 mol过氧化氢完全反应时转移0.2 mol电子。"],
   ["C2025-江西-5","植物合成乙烯时产物中的杂化碳","列 乙/2C₂H₄ 氰/2HCN 氧/2CO₂ 水/2H₂O ! 原式中这些产物对应一份氧气","找出碳原子有两个成键方向的分子","键 直 HCN和CO₂中的碳均为sp杂化","多重键按一个成键方向计。氰化氢和二氧化碳中碳都有两个方向，乙烯中的碳则有三个方向。","只合计两种线形分子中的碳","量 氰/HCN 2 氧/CO₂ 2 2份碳 2份碳 每消耗1_mol氧气有4_mol这类碳","每个氰化氢和二氧化碳都含一个碳。把它们相加，得到4Nₐ个sp杂化碳原子。"],
   ["C2024-北京-16","硝酸制备中一氧化氮的平衡转化率","列 氮/NO 对红/O₂ 棕/NO₂ ! 固定温度，比较不同压强下的转化率","数反应前后的气体分子","合 棕/2份NO₂ 氮/2份NO 对红/1份O₂ - - 气体分子总数由三份变两份","正反应使气体分子数减少。其他条件相同时，增大压强有利于向二氧化氮转化。","在原图同一温度下比较两曲线","衡 氮/一氧化氮 找相同横坐标 比较转化率高低 较高者对应较大压强 注意转化率是平衡值","沿同一温度的竖线读两条曲线。转化率越大，平衡越偏向气体分子数减少的一侧。"],
   ["C2026-海南-11","氯水能否排出三种卤素的氧化性","列 瓶氯/氯水 杯/溴化钠 杯/碘化物 ! 每次置换只能直接比较哪两种单质？","氯气分别置换出溴和碘","分 对绿/Cl₂ 对红/Br₂ 对紫/I₂ 氧化Br⁻ 氧化I⁻ 两个结果都只与氯气比较","氯气能氧化溴离子和碘离子，说明它比溴和碘的氧化性都强。","还缺溴和碘之间的独立证据","氧 2I⁻ I₂ 失2e⁻ Br₂ 2Br⁻ 得2e⁻ 2 这是需要另行验证的反应","要排出完整顺序，还要独立检验溴能否置换出碘。原有两组现象没有给出这一步。"],
   ["C2022-广东-12","制粗硅与二氧化硅制光纤的因果","列 炭/焦炭 石/石英砂 纤/光导纤维 ! 分别找出两个事实所依赖的性质","制粗硅要使硅降价","迁 石/SiO₂ 块灰/Si 高温还原 得 4 硅由＋4价变成0价","焦炭在高温下能还原二氧化硅，得到粗硅。这里利用的是化学反应。","光纤要利用材料的光学性质","变 石/高纯二氧化硅 纤/光导纤维 制成纤维 用于导光 两个事实成立，所依据的性质不同","高纯二氧化硅可制光纤，用途来自光学性质，不能由此推出它可被焦炭还原。"],
   ["C2023-海南-10","月壤玻璃纤维中的二氧化硅","列 纤/玻璃纤维 球灰/硅原子 球红/氧原子 ! 区分局部成键与整体有序性","放大一个硅附近的连接","网 氧 每个硅连接四个氧 Si—O共价键 氧还会连接相邻的硅","硅与氧通过共价键构成连续网络，不能把二氧化硅按简单的阴阳离子排列来处理。","桥氧由相邻的两个硅共用","量 球灰/Si 1 球红/O 2 1份 4÷2＝2份 局部配位数不等于化学式中的下标","每个氧连接两个硅，分摊后硅氧比为一比二。玻璃缺少晶体的长程有序结构。"],
   ["C2025-广东-10","由氯气体积换算氢氯键数","列 对绿/22.4_L氯气 对白/足量氢气 ! 题给标准状况，先将气体体积换成量","按一个氯分子追踪两个氯原子","量 对绿/Cl₂ 1 酸/HCl 2 1份 2份 H₂＋Cl₂_→_2HCl","标准状况下22.4 L氯气约为1 mol，完全反应后形成2 mol氯化氢。","按每个分子一根键计数","衡 酸/氯化氢 一根H—Cl键 2_mol_HCl 2_mol共价键 形成的共价键数为2Nₐ","按生成物中实际形成的键计数。氢氢键和氯氯键都是反应时断裂的键。"],
   ["C2026-广东-7","钠形成不同含氧产物时的电子数","分 块银/钠 盐白/氧化钠 盐浅/过氧化钠 氧化 氧化 先比较两种产物中钠的价态","钠都从零价变成正一价","列 盐白/Na₂O/钠为＋1价 盐浅/Na₂O₂/钠为＋1价 ! 两种产物中氧的价态不同","氧化物和过氧化物中的氧分别显负二价和负一价，钠却都显正一价。","只按钠原子数折算","迁 块银/Na 球蓝/Na⁺ 每个钠原子 失 1 每摩尔钠转移一摩尔电子","只要钠完全反应，无论两种产物比例如何，每个钠都失去一个电子。"],
   ["C2023-北京-7","蔗糖炭化后产生的气体使品红褪色","路 糖/白色蔗糖 炭/黑色固体 管/品红褪色 浓硫酸 气体通入 分开判断变黑和放气反映的性质","从品红褪色追踪硫的变化","迁 硫/硫酸中的硫 二/SO₂ ＋6价降到＋4价 得 2 含硫气体的生成伴随硫降价","原料中浓硫酸提供硫。二氧化硫能使品红褪色，硫从正六价降为正四价。","找出给硫提供电子的碳","氧 C CO₂ 失4e⁻ 2S(Ⅵ) 2S(Ⅳ) 得4e⁻ 4 生成二氧化硫体现浓硫酸的氧化性","部分炭被氧化为二氧化碳。蔗糖最初变黑体现脱水性，含硫气体的生成则体现强氧化性。"],
   ["C2022-江苏-4","二氧化硫气路中的洗气和尾气吸收","列 二/SO₂ 洗/洗气装置 瓶/饱和NaHSO₃ ! 洗气和尾气处理对目标气体的要求相同吗？","洗气时尽量减少目标气体损失","变 二/二氧化硫 洗/饱和溶液 洗气 少损失SO₂ 饱和亚硫酸氢钠不宜作末端吸收液","饱和亚硫酸氢钠溶液常用于洗气以减小二氧化硫的损失，难以充分吸收它。","末端需要让气体充分反应","合 杯/亚硫酸盐 二/二氧化硫 杯/足量碱液 - - SO₂＋2OH⁻_→_SO₃²⁻＋H₂O","尾气处理要求尽可能除去二氧化硫，应选能与它充分反应的吸收剂。"],
   ["C2024-浙江（1月）-7","碳替换部分硅原子对导电性的影响","列 片/晶体硅 球灰/碳原子 ! 先比较两种原子的价电子数","晶体硅中每个硅形成四个键","网 硅 硅有四个价电子 四个近邻 只考虑一个原子周围的成键","硅有四个价电子，可与周围四个硅原子形成共价键。","换成同族的碳原子","网 碳 碳也有四个价电子 没有多出的价电子 等价替换不能直接提供额外载流子","碳与硅同族，替换后价电子数不变。因此仅据这一步，缺乏导电性一定增强的依据。"],
   ["C2022-北京-4","过量铁粉与稀硝酸反应的终态","列 盐灰/过量铁粉 瓶/稀硝酸 气/无色气体 ! 先查反应后是否还有铁单质","若有三价铁，会与剩余铁继续反应","氧 Fe Fe²⁺ 失2e⁻ 2Fe³⁺ 2Fe²⁺ 得2e⁻ 2 铁过量时最终主要为亚铁离子","即使反应中先出现三价铁，也会被剩余铁粉还原。总反应要写二价铁。","按最终价态配平电子数","量 球灰/Fe 3 氮/NO 2 共失6e⁻ 共得6e⁻ 两个硝酸根中的氮各降三价","三份铁生成三份亚铁离子，与两份硝酸根对应。再补八份氢离子和四份水，核对电荷。"],
   ["C2022-重庆-3","等量三氧化硫和二氧化氮入水","列 气/SO₃ 棕/NO₂ 水/水 ! 两种氧化物中的元素都全部进入酸吗？","检查生成酸以外是否还有其他产物","分 棕/3份NO₂ 杯/2份HNO₃ 氮/1份NO 升价 降价 氮原子只有三分之二进入硝酸","二氧化氮与水反应同时生成硝酸和一氧化氮，不能按一比一换算硝酸。","取等量氧化物比较成酸量","比 硫酸 3 硝酸 2 3份 2份 分别取三份氧化物，只计与水的反应","每份三氧化硫与水生成一份硫酸。相同物质的量的两种氧化物，生成酸的物质的量不同。"],
   ["C2023-江苏-11","检验硫酸亚铁溶液的还原性","滴 紫绿 酸性高锰酸钾 硫酸亚铁溶液 观察加入后的颜色 判断还原性应找失电子的证据","锰由正七价降为正二价","氧 5Fe²⁺ 5Fe³⁺ 失5e⁻ MnO₄⁻ Mn²⁺ 得5e⁻ 5 紫色高锰酸根被还原","亚铁离子提供电子，酸性高锰酸钾褪色。该变化可用于验证亚铁离子的还原性。","另一个目标需要改变加试剂顺序","路 杯绿/亚铁盐 杯黄/生成Fe³⁺ 管红/显红 加氯水 加KSCN 先加氧化剂会制造待检离子","若要检查原液中的三价铁，先加氯水就会氧化亚铁离子。后来显红无法说明原液已有三价铁。"],
   ["C2023-浙江（1月）-16","沸水中加入氯化铁后的两段变化","路 杯/沸水 杯茶/红褐色液体 沉褐/沉淀 滴铁盐 继续煮沸 先有颜色，后有沉淀","第一段生成分散在水中的胶体粒子","变 杯黄/FeCl₃ 杯茶/氢氧化铁胶体 水解 加热 三价铁水解形成红褐色胶体","胶体粒子分散在水里，溶液外观已发生变化，此时还没有大量可见沉淀。","持续煮沸使胶体聚沉","胶 分散 聚集下沉 仅示意聚沉过程，粒子已放大","胶体粒子聚集成较大颗粒并沉降，前后两种现象对应水解和聚沉两个阶段。"],
   ["C2024-广西-8","三价铁遇硫氰酸钾是否一定显红","列 杯黄/硫酸铁 杯橙/铁氰化钾 滴/硫氰酸钾 ! 化合价相同，铁的存在形式也相同吗？","看铁氰根中已有的配位","络 Fe³⁺ CN⁻ 6 六个配体 整体带三个负电荷 仅示意计数 [Fe(CN)₆]³⁻是稳定配离子","铁氰根中的铁虽然也显正三价，却已与六个氰根配位，溶液中游离三价铁浓度很小。","对照能提供三价铁的硫酸铁","变 管黄/硫酸铁溶液 管红/出现红色 加KSCN 配位显色 显色取决于可参与反应的铁离子","硫酸铁能提供铁离子，与硫氰酸根形成红色配合物。判断显色要看实际存在的微粒。"],
   ["C2022-浙江（6月）-10","硫代硫酸钠酸化时谁被氧化还原","列 杯/Na₂S₂O₃ 瓶/硫酸 杯/硫酸钠 ! 两侧都有硫酸根，先找未变的部分","只追踪硫代硫酸根中的两个硫","分 球黄/S₂O₃²⁻ 盐黄/S 二/SO₂ 形成单质 形成气体 两种含硫产物等物质的量生成","硫酸根中的硫一直是正六价。单质硫和二氧化硫的硫都来自硫代硫酸根。","比较两种产物中硫的价态","列 盐黄/单质硫/0价 二/二氧化硫/＋4价 ! 反应物中硫平均为＋2价","按平均价态分析有升有降，同一反应物兼有氧化和还原作用。平均值不表示两个硫原子等价。"],
   ["C2023-广东-11","氯化钠与氯化铵混合物的质子数","列 晶白/NaCl 晶白/NH₄Cl 球绿/Cl⁻共1_mol ! 先比较两种阳离子的质子数","按原子序数相加，离子电荷不影响质子数","比 Na⁺ 11 NH₄⁺ 11 11 7＋4 两种阳离子均含十一个质子","氮原子核有七个质子，四个氢核再提供四个，合计与钠核相同。","配入同样的氯离子","合 球灰/28个质子 球蓝/阳离子 球绿/氯离子 11个 17个 每个化学式单位都含28个质子","每份氯离子对应一份阳离子，混合比例不影响结果。1 mol氯离子对应28Nₐ个质子。"],
   ["C2024-广东-14","价类图中从二价氧化物走到三价碱","价 空 只截取g、f、e、d四个位置","从同一金属有两种常见价态入手","价 铁 能贯通这两行的是铁","沿箭头依次是二价氧化物、盐、氢氧化物和三价氢氧化物。在镁、铝、铁中选择铁。","最后一步有明显的颜色变化","变 沉白/新生Fe(OH)₂ 沉褐/Fe(OH)₃ 氧化 红褐色 空气中还可能看到灰绿色过渡现象","二价铁被氧化为三价铁，生成红褐色沉淀，因此整条路径中一定存在颜色变化。"],
   ["C2025-安徽-6","浓氨水和氯化汞反应的产物核查","列 瓶/浓氨水 杯/氯化汞 沉白/含氮沉淀 ! 仅作方程式分析，检查氯的去向","一个氯随含氮沉淀析出","分 球灰/HgCl₂ 沉白/Hg(NH₂)Cl 球绿/剩余一个氯 进沉淀 留液 生成氨基氯化汞时还释放质子","氨分子提供氨基后余下一个氢离子。还需检查它能否和体系中的氨继续反应。","另一份氨接受质子","变 氨/NH₃ 铵/NH₄⁺ 接受H⁺ 形成铵盐 每份氯化汞共消耗两份氨","浓氨水中不能把氯化氢作为最终产物。另一份氨接受质子，溶液中形成氯化铵。"],
   ["C2025-浙江（1月）-16","蛋白质中氮含量的返滴定原理","路 铵/消化液中的铵 氨/氨气 杯/盐酸吸收 蒸氨 吸收 每个氮原子最后消耗几个氢离子？","先确定氨气与盐酸的关系","量 氨/NH₃ 1 球红/H⁺ 1 1份 1份 氨接受质子生成铵根","样品中的氮定量转化为氨时，氮的物质的量等于吸收氨消耗的氢离子的物质的量。","用碱液测剩余盐酸","差 加入盐酸的总量 吸收氨消耗 剩余 与样品氮等量 用标准碱液测出","用原盐酸量减去返滴定耗碱量。该方法要求氮能按题设过程定量转为铵根，硝酸盐不满足此条件。"],
   ["C2025-浙江（6月）-8","浓氨水接触固体氢氧化钠的变化","列 瓶/浓氨水 盐白/固体NaOH ! 同时看溶解热和溶液酸碱性","氢氧化钠溶解带来两种变化","分 盐白/NaOH 杯/温度升高 球蓝/OH⁻增多 溶解放热 电离 升温使氨气在水中的溶解度减小","固体氢氧化钠溶解放热，同时提高氢氧根浓度。两种因素都有利于氨逸出。","从氨水电离平衡再解释","逆 氨/溶解的氨 杯/铵根和氢氧根 与水反应 增加OH⁻促使逆向移动 平衡向分子态氨一侧移动","加入氢氧根会抑制氨水的电离，使体系中容易逸出的分子态氨增多。"],
   ["C2025-湖北-8","固体混合后降温放气的推断","列 盐白/固体A 盐白/固体B 冷/温度下降 气/气体C ! 湿润的红色石蕊试纸变蓝","从碱性气体和钡餐的线索入手","合 氨/氨气 盐白/铵盐 晶白/含钡强碱 - - 生成氨且吸热，与题给现象相符","由氨遇氯化氢可形成氯化铵，再结合硫酸钡线索，判断A为氯化铵。","向氨水中再加氯化铵","逆 杯/氨水 铵/铵根 一水合氨电离 铵根增多抑制电离 氢氧根浓度减小，pH降低","氯化铵提供铵根，使一水合氨电离平衡向左移动，因此溶液碱性减弱。"],
   ["C2026-重庆-9","氯化钇制备与氨氧化装置的倒吸风险","路 炉/制氯化钇 炉/催化氧化 洗/吸收瓶 氨气 产物 冷却时先考虑装置内的气压变化","从吸收瓶倒查潜在的液体流向","变 洗/末端液体 炉/热反应管 若发生倒吸 液体逆流 气体冷却时装置内压强可能降低","若在高温时先切断气流，冷却会造成装置内外压差，吸收液可能流向热管。","检查降温时的气流保护","路 气/保护气 冷/降温阶段 洗/末端吸收 保持流动 防倒吸 先停止加热，冷却期间保持保护气流","按题设气路，冷却时仍需气体补入。判断停机顺序要把温度和气压的变化联系起来。"],
   ["C2023-浙江（6月）-7","分子式为C₂H₄O时σ键数的上限","列 球灰/两个碳 球红/一个氧 球白/四个氢 ! 比饱和链状化合物少两个氢","用三元环满足一个不饱和度","链 环 环氧乙烷的成键示意","一个不饱和度可以来自环。选三元环时，碳碳键和两个碳氧键都是单键。","三根环内单键加四根碳氢键","比 环内σ键 3 C—H 4 3根 4根 4.4_g相当于0.10_mol","一个分子最多含七根σ键。若形成双键，其中一根是π键。0.10 mol时最多含0.7Nₐ根σ键。"],
   ["C2023-辽宁-5","硝酸钾晶体中的离子计数","列 晶白/硝酸钾晶体 秤/0.1_mol ! 多原子离子按整体还是按原子计数？","按一个化学式单位拆分","分 晶白/KNO₃ 球蓝/K⁺ 球灰/NO₃⁻ 一个 一个 硝酸根整体是一个阴离子","每个化学式单位含一个钾离子、一个硝酸根离子。硝酸根内的四个原子不能分别算成离子。","合计两类离子","差 晶体中的离子总量 阳离子 阴离子 0.1_mol 0.1_mol 0.5 离子总数为0.2Nₐ","两类离子等物质的量，晶体内部也无需考虑水解带来的变化。"],
   ["C2024-贵州-6","二氧化碳分子中的σ键数","列 氧/CO₂ 气/22.4_L/标准状况 ! 每根双键由哪两种键组成？","先画出两根碳氧双键","链 氧 每根双键只含一根σ键","每个二氧化碳分子有两根碳氧双键。每根双键都由一根σ键和一根π键组成。","再用气体体积换算分子数","比 CO₂ 1 σ键 2 1_mol 2_mol 标准状况下22.4_L约为1_mol气体","先求得二氧化碳分子的物质的量，再按每个分子两根σ键换算，共2Nₐ根。"],
   ["C2024-广东-10","乙炔中三键和单键的σ键计数","列 气/乙炔 秤/26_g ! 一个乙炔分子中有几对直接相连的原子？","每对相连原子只贡献一根σ键","链 炔 两根碳氢单键和一根碳碳三键","碳碳三键含一根σ键和两根π键，两个碳氢单键各是一根σ键。","由质量折算成键数","衡 气/乙炔 26÷26＝1 1_mol乙炔 3_mol_σ键 分子中三根σ键对应3Nₐ根","摩尔质量为26 g/mol。将分子数乘三，已包含碳碳三键中的那一根σ键。"],
   ["C2025-北京-10","钯催化生成乙酸乙烯酯的原子利用率","逆 块灰/Pd 杯/乙酸钯 第一步 第二步 把两步合并后还有哪些净产物？","把循环使用的钯物种消去","回 块灰/钯 杯/乙酸钯 块灰/再生钯 再进入第一步 中间体一边生成，另一边恰好消耗","先统一含钯物种的系数，再把两步反应相加。净反应保留乙酸、乙烯和氧气。","检查目标酯以外的产物","分 杯/反应物 杯/乙酸乙烯酯 水/水 目标产物 副产物 有部分氢和氧进入水","生成酯的同时还生成水，因此原料原子没有全部进入目标产物，原子利用率小于100%。"],
   ["C2023-海南-17","木耳中铁含量测定的三次读数","列 定/第1次/2.715_mL 定/第2次/2.905_mL 定/第3次/2.725_mL ! 先比较读数间的距离","把三个读数放到同一体积轴上","偏 第1次与第3次相差0.010_mL","第二次与另外两次相距较远，应检查滴定操作并复测，不能直接对三次数据求平均。","再检查称量时样品是否干燥","差 未充分干燥时的称样质量 干样品 水分 提供待测铁 增大分母","称样时水分计入质量，却不提供待测铁。若以干样为基准，所得铁含量偏低。"],
   ["C2025-云南-1","传统绘画材料中的化学成分","列 盐白/贝壳粉 杯淡/核桃油 盐红/赭石 墨/墨 ! 先依次核对颜料和调和剂的主要成分","按成分区分常见类别","列 盐白/贝壳粉/碳酸钙 杯淡/核桃油/油脂 盐红/赭石/氧化铁 ! 碳酸钙属于碳酸盐，油脂也不是高分子","贝壳粉主要含碳酸钙。核桃油属于油脂，赭石中的氧化铁还可以和酸反应。","从墨里的炭黑解释字画保存","路 墨/墨锭 砚/研墨 画/水墨画 加水 书画 炭黑常温下不易被氧化","墨的黑色主要来自炭黑。碳在常温下化学性质稳定，有利于墨迹长期保持清晰。"],
   ["C2025-云南-7","稻壳制纳米硅的还原和酸洗","路 麦/稻壳 矿白/含硅原料 盐灰/纳米硅 处理 镁还原 酸洗时哪些物质会继续反应？","先确认镁在第一步的作用","氧 2Mg 2MgO 失4e⁻ SiO₂ Si 得4e⁻ 4 镁夺取氧，作为还原剂","镁由零价升为正二价，硅由正四价降为零价。所得固体还含氧化镁。","盐酸用于移走氧化镁","分 盐灰/反应后固体 杯/氯化镁溶液 盐灰/纳米硅 酸溶 保留 MgO＋2H⁺_→_Mg²⁺＋H₂O","酸洗时氯的价态没有改变，盐酸与氧化镁反应生成可溶性盐，体现酸性。"],
   ["C2025-甘肃-1","纪念馆藏品的主要材料","列 碑/纪念碑 书/登记表 锤/铁器 箱/皮箱 ! 按主体材料判断，忽略少量配件","先找出有机物为主的材料","列 书/纸张/纤维素 箱/皮革/蛋白质 ! 纤维素和蛋白质都属于有机高分子","登记表以纸张为主，皮箱以皮革为主，先将这两种与矿物和金属区分。","在无机材料中再区分金属和石材","列 锤/铁器/金属材料 碑/碑石/无机非金属材料 ! 石材与铁器的材料类别不同","纪念碑的石材属于无机非金属材料，铁制工具属于金属材料。"],
   ["C2026-广西-1","从制作原料辨认硅酸盐材料","列 骨/骨笛 罐/陶器 竹/竹简 板/金属版 ! 找出以黏土为主要原料的器物","沿制作过程追踪黏土","路 矿灰/黏土 炉/烧制 罐/陶器 成形 烧结 传统陶器是硅酸盐材料","黏土主要含硅酸盐矿物，经成形和高温烧制成为陶器。","对照其余器物的主体材料","列 骨/骨笛/骨质 竹/竹简/植物纤维 板/印版/金属 ! 骨中主要矿物为磷酸钙类","骨质中的磷酸钙类与硅酸盐不同。竹材含纤维素，印版用金属制成。"],
   ["C2026-江西-4","黄光发光二极管中的硅和镓","列 片/硅衬底 芯/InGaN 焰黄/黄光 ! 分清半导体材料和同族元素的周期","硅衬底与器件的关系","变 块灰/单晶硅 片/器件衬底 半导体材料 结构支撑 发光层和衬底的作用不同","单晶硅属于半导体材料。题设在硅衬底上制备发光材料，要区分不同组成部分。","比较铝和镓的价层","列 球灰/Al/3s²3p¹ 球灰/Ga/4s²4p¹ ! 同族价电子数相同，周期不同","镓在第四周期，价层为第四电子层。同族的铝在第三周期，不能照搬主量子数。"],
   ["C2026-四川-2","丙烷分子中的全部共价键","列 气/丙烷 秤/44_g ! 先画碳骨架，再按四价补氢","沿每个碳检查连接数","链 丙 两端碳各连三个氢，中间碳连两个氢","丙烷含三颗碳原子，碳骨架上有两根碳碳单键。补足各个碳的四个键。","把两种单键相加","比 C—H 8 C—C 2 8根 2根 每个丙烷分子共十根共价键","丙烷的摩尔质量为44 g/mol，这份样品正好是1 mol，共含10Nₐ根共价键。"],
   ["C2024-广东-11","铵盐与八水合氢氧化钡的两段现象","列 盐白/NH₄Cl 晶白/氢氧化钡水合物 滴/浓盐酸 ! 先按滴入浓盐酸前后分段","搅拌时产生氨气并吸热","分 晶白/混合反应 纸/湿红石蕊/变蓝 冷/瓶壁变冷 生成氨气 反应吸热 试纸变蓝和瓶壁变冷提供不同证据","湿润红色石蕊试纸变蓝支持生成氨气，瓶壁变冷说明反应吸热，不能把吸热写成负焓变。","滴入浓盐酸后出现白烟","合 烟/氯化铵微粒 氨/NH₃ 酸/HCl - - 白烟由细小固体颗粒形成","挥发出的氯化氢与氨结合生成氯化铵，白烟来自新生成的固体。"],
   ["C2025-北京-8","氯化钠与次氯酸钠的分步析出","列 瓶/浓烧碱 对绿/过量氯气 冷/调节温度 ! 读曲线前先查反应后还有哪些溶质","先按物料关系检查剩余反应物","分 杯/反应后体系 盐白/氯化钠 盐白/次氯酸钠 生成 生成 氯气过量，原有烧碱被消耗","氢氧化钠已参加反应，不能因有它的溶解度曲线就判断冷却会析出大量烧碱。","再比较降温时的溶解度变化","变 杯/分离氯化钠后 晶白/次氯酸钠 降温 冷却结晶 次氯酸钠溶解度随降温显著减小","先在25 ℃分出已析出的氯化钠，再冷却滤液。次氯酸钠的溶解度降幅大，有利于结晶。"],
   ["C2026-江苏-7","亚铁盐补血剂与维生素C","列 晶绿/硫酸亚铁 对红/氧气 盐白/维生素C ! 先查补铁所需的铁处在哪种价态","二价铁容易失去电子","迁 球绿/Fe²⁺ 球黄/Fe³⁺ 氧化 失 1 亚铁离子具有还原性","亚铁离子容易被氧化为三价铁，补铁时应关注铁的价态变化。","用维生素C的还原性解释","合 球绿/Fe²⁺ 球黄/Fe³⁺ 盐白/维生素C 获得电子 提供电子 维生素C可以提供电子","维生素C能使部分三价铁还原为二价铁，有助于维持亚铁离子的比例。"],
   ["C2026-浙江（6月）-7","硫酸亚铁加碱后沉淀的颜色","滴 无绿 NaOH溶液 FeSO₄溶液 留意观察时刻 需要判断的是刚混合时的现象","先生成白色氢氧化亚铁","合 沉白/Fe(OH)₂ 球绿/Fe²⁺ 球蓝/2OH⁻ - - 发生沉淀反应时铁仍为＋2价","两份氢氧根与一份亚铁离子结合，刚生成的氢氧化亚铁为白色。","接触空气后颜色继续变化","路 沉白/白色 沉绿/灰绿色 沉褐/红褐色 很快 氧化 最终形成氢氧化铁","氧气会迅速氧化氢氧化亚铁。红褐色对应后续产物，不能当作初生沉淀的颜色。"],
   ["C2026-福建-3","两种含氮产物混合后的氮原子数","列 盐白/氨基丙二腈 晶白/腺嘌呤 秤/共27_g ! 不知组分比例时先看最简式","分别约去分子式中的公因数","合 球蓝/CHN 球灰/C₃H₃N₃ 球灰/C₅H₅N₅ 除以3 除以5 每个最简式单位都含一个氮原子","两种化合物中碳、氢、氮的原子数比相同，所以混合比例不影响氮的质量分数。","按最简式的式量折算","衡 秤/混合物 12＋1＋14＝27 27_g含1_mol_CHN单位 1_mol氮原子 氮原子数为Nₐ","每27 g混合物含一摩尔最简式单位，而每个单位恰有一个氮原子。"],
   ["C2023-北京-13","含镁物质循环分解氯化铵","列 晶白/氯化铵 盐白/MgO 盐白/Mg(OH)Cl ! 判断哪一种含镁物质先与铵盐反应","利用氯化铵释放氨气","分 盐白/氧化镁反应后 盐白/Mg(OH)Cl 氨/NH₃ 含镁固体 气体 MgO＋NH₄Cl_→_Mg(OH)Cl＋NH₃","加入氧化镁后，氯化铵中的氮进入氨气。含镁物质可在后续反应中循环。","检查水蒸气对副产物的影响","变 盐白/MgCl₂ 盐白/含羟基镁盐 水蒸气 水解 水蒸气有利于减少氯化镁副产物","氯化镁在水蒸气作用下可发生水解，因而水蒸气有助于减少副产物积累。"],
   ["C2025-河南-1","四种活字字坯的材料分类","列 字红/泥活字 字/木活字 字铜/铜活字 字灰/铅活字 ! 外形相似，按原料分类","先认出两种金属字坯","列 字铜/铜活字/金属 字灰/铅活字/金属 ! 以主体材料为判断依据","铜、铅都属于金属，要找硅酸盐材料就继续比较泥活字和木活字。","黏土与木材的主要成分","列 字红/泥活字/黏土中的硅酸盐 字/木活字/木材中的纤维素 ! 黏土来自硅酸盐矿物","黏土为泥活字提供硅酸盐成分。木材主要由纤维素等有机物构成。"],
   ["C2025-陕晋青宁-3","怎样用物质的性质解释用途","列 片/芯片 块灰/金属铝 瓶/浓硫酸 焰红/乙炔火焰 ! 先问这种用途需要什么性质","从芯片功能找关键性质","变 块灰/单晶硅 片/芯片 半导体 电学性质 导电性能可调，便于制成电子器件","单晶硅熔点较高是事实，但芯片工作需要利用其半导体性质。","用干燥剂作因果对照","合 瓶/浓硫酸吸水 水/水分 气/待干燥气体 - - 仅限不与浓硫酸反应的气体","需要除去水分时，浓硫酸的吸水性可以直接解释干燥用途。检查因果关系要回到用途本身。"],
   ["C2026-湖北-2","含硅电极材料是否属于无机物","列 粒灰/金属微粒 陶/陶瓷涂层 片/电极材料 硅/特种玻璃 ! 仅凭含硅能否确定材料类别？","从聚二甲基硅氧烷上截取两段","硅链 硅氧交替连接，每个硅还连两个甲基","观察重复出现的硅氧主链和甲基侧基。聚二甲基硅氧烷属于有机硅高分子。","与玻璃的无机网络比较","网 氧 硅氧网络 以SiO₂为例 含硅材料可以有不同的结构和类别","二氧化硅网络中的氧桥连相邻的硅。比较结构和组成，不能把有机硅聚合物与无机玻璃混为一类。"],
   ["C2025-云南-4","氧同位素的核内粒子计数","列 球红/¹⁸O 秤/1_mol ! 左上角数字表示哪种核内粒子的总数？","质量数减去质子数","核 ¹⁸O 8 10 18−8＝10，原子核只作计数示意","氧的原子序数为八。质量数等于质子数与中子数之和，所以每个氧18原子核有十个中子。","把单个原子核推广到一摩尔","比 氧原子 1 中子 10 1_mol 10_mol 中子数为10Nₐ","每个原子只对应一个原子核，先把原子数乘十，不能把质量数十八直接当成中子数。"],
   ["C2025-湖南-3","木炭与浓硫酸反应中的质子计数","列 炭/12_g碳 瓶/浓硫酸 氧/二氧化碳 ! 质子数由元素种类决定","每个碳原子核都有六个质子","核 ¹²C示意 6 6 碳的原子序数为6","碳元素的核电荷数为六。同位素会改变中子数，不改变每个碳核中的质子数。","由碳的质量计算总质子数","比 碳原子 1 质子 6 1_mol 6_mol 按12_g/mol计，质子数为6Nₐ","题设12 g碳按一摩尔计算。化学反应改变价态，不改变碳核内的质子数。"],
   ["C2025-黑吉辽蒙-4","从氯化钠转化链核对氯原子数","列 晶白/氯化钠 槽/电解 气/11.2_L气体 ! 第一步同时生成金属钠","用氯元素守恒确定气体","量 晶白/NaCl 2 对绿/Cl₂ 1 两份 一份 两个氯离子对应一个氯分子","电解熔融氯化钠时，氯离子失电子形成氯气。气体体积要先换算为分子的物质的量。","从分子数换到原子数","换 气/标准状况 对绿/氯分子 球绿/氯原子 11.2_L 0.5_mol 1_mol 氯原子数为Nₐ","标准状况下11.2 L氯气约为半摩尔。每个分子中有两个氯原子，原子数还要乘二。"],
   ["C2026-贵州-6","砷镜反应中的电子转移","列 气/AsH₃ 盐灰/As 对白/H₂ ! 仅分析题给第二步，相关气体有剧毒","只跟踪砷的价态","迁 球灰/化合态砷 块灰/单质砷 由−3价到0价 失 3 每生成一个砷原子转移三个电子","按题设化合价规则判断。砷元素由负三价升为零价，氢元素还原为单质。","按方程式核对得失电子总数","比 两个砷 6 六个氢 6 失6e⁻ 得6e⁻ 两份砷共转移六份电子","得失电子数相等，只取其中一边。生成1 mol砷对应3 mol电子。"],
   ["C2023-海南-9","反应器内壁除垢的安全性判断","列 盐银/银垢 盐黄/硫垢 盐白/石膏垢 盐黑/二氧化锰垢 ! 除垢有效还要考虑副产物","先排查产生有害气体的风险","列 盐银/硝酸溶银/可能生成氮氧化物 盐黑/浓盐酸与MnO₂/可能生成氯气 ! 这两条路线存在有害气体风险","试剂能使污垢消失，不代表方案符合安全环保要求。应把反应产物也纳入判断。","再看石膏垢为何要先转化","变 盐白/硫酸钙 盐白/碳酸钙 沉淀转化 后者可酸溶 利用两种钙盐的溶解性质差异","石膏垢可转为较易与酸反应的碳酸钙。后续酸溶能将钙转入溶液。"],
   ["C2022-湖南-7","铝电解含氟烟气净化中的碱循环","路 气/含氟烟气 塔/吸收塔 沉白/冰晶石 吸收 合成 留意碳酸钠是否过量","合成槽中仍有碱性物质","合 杯/碳酸氢盐 氧/CO₂ 球蓝/CO₃²⁻ 结合水 - CO₂＋CO₃²⁻＋H₂O_→_2HCO₃⁻","碱性条件下，二氧化碳会被吸收，因此不宜把它列作合成槽的主要逸出产物。","追踪剩余碱的去向","回 塔/吸收塔 杯/合成槽 滤/过滤 滤液回用 除去固体后仍可利用滤液的碱性","分离出冰晶石后，含有剩余碱的滤液可返回吸收塔继续吸收酸性烟气。"],
   ["C2024-江西-8","从处理器针脚回收金的过滤去向","路 片/针脚 杯/含金溶液 滤/富集过滤 溶金 富集 先从金粉倒查还原步骤的进料","还原后金从化合态变为单质","迁 球金/[AuBr₄]⁻ 盐金/Au ＋3价到0价 得 3 配合物中四个溴离子共带四个负电荷","还原得到金粉，说明送去还原的物料应富含金。沿原流程逆向找到上一步的物料。","富集过滤后保留的是哪一相","分 滤/富集过滤 盐灰/滤渣/送去还原 杯/滤液/含金较少 富集 剩余 大部分含金配合物随固体分离","若大部分金进入滤液，处理滤渣就不能有效回收金。注意区分富集过滤与最后收集金粉的过滤。"],
   ["C2024-贵州-13","重晶石制八水合氢氧化钡的结晶","列 矿白/重晶石 杯/含钡溶液 晶白/八水合物 ! 目标晶体含结晶水，分离时要保留","先浓缩再冷却结晶","路 杯/浓缩液 冷/降温 滤/过滤 蒸发 结晶 洗涤后适度干燥","让溶液达到适于结晶的浓度，冷却析晶后再过滤。避免用强热蒸干代替结晶。","洗涤剂不能引入新沉淀","合 沉白/BaSO₄ 球灰/Ba²⁺ 硫/SO₄²⁻ - - 硫酸根会与钡离子结合","硫酸虽能中和残碱，却会形成难溶的硫酸钡，污染产品，不宜用作洗涤剂。"],
   ["C2025-云南-3","覆铜板蚀刻时铜和铁的价态","列 铜/覆铜板 杯黄/氯化铁溶液 ! 铜被溶去时，三价铁变成什么？","先查铜溶解时的电子数","迁 块铜/Cu 球铜/Cu²⁺ 铜被氧化 失 2 每个铜原子提供两个电子","铜的化合价由零升至正二。三价铁可接受一个电子变成二价铁。","让两个铁离子分别得电子","氧 Cu Cu²⁺ 失2e⁻ 2Fe³⁺ 2Fe²⁺ 得2e⁻ 2 Cu＋2Fe³⁺_→_Cu²⁺＋2Fe²⁺","生成亚铁离子而非金属铁。离子方程式两侧正电荷总数均为六。"],
   ["C2025-贵州-2","丹霞红色岩层与铁的氧化物","列 山/丹霞岩层 矿灰/含铁矿物 ! 先找与岩层颜色相符的常见物质","把两种铁氧化物的颜色并排比较","列 盐红/Fe₂O₃/红棕色 盐黑/Fe₃O₄/黑色 ! 同样含铁，颜色可以不同","氧化铁常呈红棕色，四氧化三铁呈黑色。不能只凭含铁就认定能解释红色。","再把颜色与景观对应","变 盐红/氧化铁 山/红色岩层 颜色线索 矿物致色 常见的红色成分是氧化铁","红棕色氧化铁能解释题述岩层的红色。颜色可作为线索，不能单凭颜色确定全部矿物组成。"],
   ["C2026-海南-7","标准状况下甲烷中的质子数","列 烃/CH₄ 气/2.24_L气体 ! 体积先换分子数，组成再换质子数","一个碳核加四个氢核","差 每个甲烷分子 碳核贡献 氢核贡献 6个质子 4个质子 0.6 每个分子共有十个质子","一个碳原子有六个质子，四个氢原子共有四个质子。不能把原子总数当作质子总数。","由气体体积折算总数","换 气/标准状况 烃/CH₄ 球红/质子 2.24_L 0.10_mol 1.0_mol 约含Nₐ个质子","用2.24除以22.4得到甲烷的物质的量，再乘每个分子中的质子数十。"],
   ["C2026-四川-10","煤中硫的酸碱滴定与氯的干扰","路 炭/煤样 炉/高温燃烧 洗/吸收液 通氧 气流 流速还影响气体与吸收液的接触时间","分清吸收液中两种酸的来源","列 二/含硫气体/转为硫酸 对绿/氯气/转为盐酸 ! 两种酸都会消耗标准碱液","供氧要兼顾燃烧充分和气体吸收完全。题中氯气也能形成盐酸，增加耗碱量。","从总耗碱量中扣除盐酸","差 标准碱液总用量 硫酸消耗 盐酸消耗 除以二换算硫 按氯的量扣除","每份硫酸消耗两份氢氧根。若把盐酸消耗的部分也折算成硫，会使测得的硫含量偏高。"],
   ["C2024-北京-9","比较两条制取氘代氨的路线","列 氘0/NH₃ 水/D₂O 盐黄/Mg₃N₂ ! 先追踪氨分子中的三个氢原子从何而来","同位素交换可能只进行一部分","列 氘0/NH₃ 氘1/NH₂D 氘2/NHD₂ 氘3/ND₃ ! 金色小球表示氘，白色表示普通氢","氨与重水交换时，三个位置未必全部被氘替换，可能混有部分氘代产物。","氮化镁水解时氘源单一","合 氘3/ND₃ 盐黄/Mg₃N₂ 水/D₂O 供氮 供氘 理想纯原料下没有额外的普通氢来源","氮化镁本身不含氢，使用纯重水时，产物中的氘均来自重水，较有利于获得纯氘代氨。"],
   ["C2024-湖北-10","液氨装置中两端干燥管的用途","列 柱/前端干燥管 冷/冷却体系 柱/末端干燥管 ! 从两端分别追踪水汽进入的方向","前端要让氨通过","路 氨/含水汽的氨 柱/除水 氨/干燥的氨 进入 通过 干燥剂不能消耗目标气体","五氧化二磷是酸性氧化物，会消耗氨，不能用在需要让氨通过的前端。","后端还要防止外界水汽进入","干 柱/前端除水 杯蓝/反应区 柱/末端防潮 进气 阻水汽 末端还要考虑处理逸出的气体","末端面对外界空气，作用包括隔绝水汽。两端接触的气体和功能不同，不能一概选用同一试剂。"],
   ["C2022-辽宁-1","冬奥火炬与速滑服的纤维材料","列 炬/火炬 布/速滑服 石/冰壶 块金/奖牌 ! 先区分纤维外形和材料组成","火炬里的碳纤维以碳为主","变 炬/火炬 炭/碳纤维 看主要成分 碳单质 属于无机非金属材料","碳纤维的主要成分为碳。材料呈纤维状不能作为有机高分子的判断依据。","速滑服中聚乙烯的结构不同","变 乙/乙烯 链/聚乙烯 加聚 形成长链 聚乙烯属于有机高分子材料","聚乙烯由乙烯加聚形成长分子链，可用于制备高性能纤维。"],
   ["C2023-河北-2","烧碱溶液与试剂瓶塞的选择","列 瓶/NaOH溶液 塞/磨口玻璃塞 ! 从瓶塞和瓶口接触处的成分入手","检查碱与玻璃中二氧化硅的反应","合 杯/硅酸钠溶液 硅/玻璃中的SiO₂ 杯/NaOH - - SiO₂＋2NaOH_→_Na₂SiO₃＋H₂O","磨口处的二氧化硅能与强碱反应，生成有黏性的硅酸钠，可能使瓶塞难以开启。","避免磨口玻璃之间黏结","变 塞/磨口玻璃塞 瓶/橡胶塞试剂瓶 改换瓶塞 保存碱液 选择瓶塞时还要考虑长期接触","保存氢氧化钠溶液可选择带橡胶塞的试剂瓶。瓶塞是否适用，要结合试剂与材料之间的反应。"],
   ["C2023-浙江（1月）-1","同时满足耐高温和酸性氧化物的条件","列 氧/CO₂ 晶白/SiO₂ 盐白/MgO 盐白/Na₂O ! 将两个条件分开筛选","先保留能与碱反应成盐和水的氧化物","列 氧/二氧化碳/酸性氧化物 晶白/二氧化硅/酸性氧化物 ! 氧化镁和氧化钠属于碱性氧化物","二氧化碳和二氧化硅都能与强碱反应生成盐和水，再比较结构对耐热性的影响。","二氧化硅形成共价网络","网 氧 硅与氧相连 空间网状结构 强共价键构成的网络使其熔点较高","二氧化硅具有空间网状结构，熔点高。二氧化碳常温下是气体，不符合耐高温材料的要求。"],
   ["C2023-浙江（6月）-3","氯化铁的电离和铁离子的水解","列 晶黄/氯化铁晶体 杯黄/氯化铁溶液 杯茶/氢氧化铁胶体 ! 分清溶解时和溶解后发生的变化","溶于水时按可溶性盐电离","量 球黄/Fe³⁺ 1 球绿/Cl⁻ 3 1份 3份 FeCl₃_→_Fe³⁺＋3Cl⁻","氯化铁是可溶性盐，在水中能完全电离。判断电解质强弱应看这一步。","电离后铁离子再参与水解","逆 杯黄/水合铁离子 杯茶/水解产物 水解 增加酸度抑制水解 水解程度与电离程度分属不同过程","三价铁离子与水相互作用，适当条件下可形成氢氧化铁胶体。有水解平衡并不表示氯化铁是弱电解质。"],
   ["C2024-黑吉辽-8","溴化钠溶液中的亚铁离子检验","列 杯/NaBr溶液 球绿/待检Fe²⁺ ! 先看待检铁的价态","亚铁离子与铁氰根形成蓝色沉淀","滴 黄无 铁氰化钾 待测液 观察有无蓝色沉淀 题设背景离子为钠离子和溴离子","根据二价铁的特征反应选择铁氰化钾，观察是否出现蓝色沉淀。","与三价铁常用的检验对照","列 沉蓝/Fe²⁺/铁氰化钾 管红/Fe³⁺/硫氰酸钾 ! 一个看蓝色沉淀，一个看溶液显红","两种检验剂名称相近，反应对象有别。检验三价铁的硫氰酸钾不能直接照搬到二价铁。"],
   ["C2024-广东-3","从计时器名称追踪实际材料","列 晷/日晷 表/机械表 晶白/石英晶体 球蓝/铯原子 ! 石英是矿物名，先核对它的主要成分","区别石英和碳化硅","列 晶白/石英/SiO₂ 晶黑/碳化硅/SiC ! 两者都含硅，另一种元素不同","石英的主要成分是二氧化硅，碳化硅则由硅与碳组成。不要把矿物名称与含硅材料混用。","在石英中按共用氧原子计数","网 氧 四个氧连接一个硅 每个氧连接两个硅 分摊后每个硅对应两个氧","从石英结构复核硅氧原子数比为一比二。石英表利用石英晶体的振荡特性计时。"],
   ["C2022-浙江（6月）-8","晶体硅与光导纤维的用途","列 片/芯片 纤/光导纤维 焰黄/钠灯 石/石灰石 ! 两种含硅材料中的硅形态相同吗？","单晶硅用于半导体器件","变 块灰/单晶硅 片/芯片 导电性可调 半导体 硅单质的用途与其电学性质有关","晶体硅是半导体，可用于制造芯片。半导体的导电性质不能用来解释光纤传递光信号。","光导纤维的主要材料是高纯二氧化硅","路 石/含硅原料 晶白/高纯SiO₂ 纤/光纤 提纯 成形 利用光学性质传递光信号","常用石英光纤以高纯二氧化硅为主要材料，硅以化合态存在。"],
   ["C2025-湖南-11","氯化亚锡制备中的防潮和防氧化","列 块灰/锡 酸/氯化氢 晶白/氯化亚锡 ! SnCl₂有还原性，还容易水解","从收集端检查外界水汽","干 气/干燥气流 晶白/收集产物 柱/末端干燥 进入 防潮 水汽可能从装置末端进入","干燥管能减少外界水汽进入，降低氯化亚锡水解的风险。还要单独检查气体的氧化性。","若改用氯气会怎样","氧 Sn²⁺ Sn⁴⁺ 失2e⁻ Cl₂ 2Cl⁻ 得2e⁻ 2 氯气可能把二价锡继续氧化","目标产物含二价锡。即使氯气完全干燥，也可能使锡变为正四价，因此不能直接替代氯化氢。"],
   ["C2026-云南-3","工业固氮时未反应气体的利用","合 氨/合成氨 对蓝/氮气 对白/氢气 - - 合成反应可逆，出口还有哪些气体？","先分出生成的氨","分 气/出口混合物 氨/氨气 对蓝/氮氢混合气 分离 未反应 一次通过不可能把反应物全部用完","反应达到平衡时仍有氮气和氢气，分离出氨后可把未转化的气体送回。","多次利用同一批原料","回 塔/合成塔 冷/冷却分离 气/剩余气体 氮气和氢气回用 提高原料的累计利用率","循环让未反应的原料获得新的反应机会。催化剂能提高速率，不改变反应的焓变。"],
   ["C2026-浙江（1月）-2","氯化铵水溶液的酸性来源","列 盐白/氯化铵 水/水 纸/测pH ! 电离和水解要分两步判断","先把可溶性盐拆为离子","分 晶白/NH₄Cl 铵/NH₄⁺ 球绿/Cl⁻ 电离 电离 氯化铵是强电解质","氯化铵溶于水时完全电离成铵根和氯离子。接下来再看离子是否水解。","铵根与水存在质子转移平衡","逆 铵/铵根 杯/氨水和H⁺ 水解 氨接受质子 水解增加氢离子浓度","铵根水解使溶液呈酸性。水解只进行一部分，不影响氯化铵本身的强电解质分类。"],
   ["C2024-河北-1","河北博物院藏品中的矿物和陶瓷","列 首/青铜铺首 玉/白玉璧 石/石质浮雕 瓷彩/瓷盖罐 ! 从主体材料和制作工艺判断成分","将合金与矿物类材料分开","列 首/青铜/铜锡合金 玉/白玉/硅酸盐类 石/题给石材/碳酸钙 ! 关注题中的具体器物","青铜属合金，白玉属硅酸盐类矿物。石材的组成随种类不同，要结合题给藏品。","瓷盖罐应从陶瓷原料判断","路 矿白/黏土类原料 炉/高温烧制 瓷彩/瓷盖罐 成形 烧结 传统瓷器属于硅酸盐制品","瓷盖罐的胎体主要由含硅、铝的矿物原料烧制，不能归作硫酸钙制品。"],
   ["C2023-湖北-3","高纯硅晶体中的硅硅键数","路 石/石英砂 块灰/粗硅 片/高纯硅 还原 提纯 数晶体中的键要从一个原子出发","放大一个硅原子的近邻","网 硅 每个硅连四个硅 四个成键方向 每条连线还有另一个硅端点","晶体硅中每个硅原子与四个相邻硅原子以共价键结合。若对所有原子都数四次，会重复计数。","把每根键的两个端点合并","比 数到的端点 4 实际键数 2 4份 2份 4÷2＝2","每条硅硅键由两个硅原子共用。因此1 mol晶体硅含2 mol硅硅键。"],
   ["C2024-江西-1","景德镇青花瓷的胎体与着色","列 矿白/黏土 盐蓝/颜料 瓷青/青花瓷 ! 先分清哪些材料构成器物主体","从黏土到陶瓷胎体","路 矿白/黏土 炉/高温烧制 瓷青/瓷胎 成形 烧结 传统瓷胎主要是铝硅酸盐类材料","黏土提供主要的硅、铝等元素。烧制中形成新的物质和结构，瓷胎属于无机非金属材料。","再判断含钴颜料的作用","列 瓷白/胎体/承担结构 瓷青/带青花图案/颜色来自颜料 ! 少量着色成分不能代表胎体组成","含钴颜料可使瓷器呈青蓝色。颜色不能证明有金属钴单质，也不能代替对主体材料的判断。"],
   ["C2023-天津-16","从三段转化核算硫酸产量","路 盐黄/32_t硫粉 二/SO₂ 瓶/SO₃ 燃烧 氧化 硫粉纯度99%，最后三氧化硫全部吸收","依次扣除原料杂质和过程损失","衡 盐黄/硫元素 32×0.99 燃烧保留98% 再乘转化率97% 最终进入酸中的硫约为30.12_t","前一步损失百分之二，后一步转化百分之九十七，各自的计算基准不同，应连乘保留比例。","由硫的质量换算成品酸","换 盐黄/每32份硫 硫/纯硫酸 瓶/98%浓硫酸 32份质量 98份质量 100份质量 总产量约94.11_t","用未取整的硫质量乘以98/32，得到纯硫酸质量。再除以成品的质量分数0.98。"],
   ["C2022-浙江（1月）-8","食品包装中还原铁粉的作用","列 包/包装内小袋 盐灰/还原铁粉 对红/氧气 ! 应检查包装里哪种物质被消耗","铁生锈时消耗氧气","合 盐红/氧化产物 盐灰/铁粉 对红/氧气 氧化 还原 有水分时铁粉容易被氧化","包装中的铁粉能消耗氧气，减慢食品受到的氧化，主要用作脱氧剂。","比较脱氧与防潮的目标","列 对红/脱氧剂/降低氧含量 水/干燥剂/降低水分 ! 两者都可用于包装，作用对象不同","判断小袋的用途要看它主要除去什么。还原铁粉的作用不能概括为吸水干燥。"],
   ["C2024-河北-4","超氧化钾供氧中的两种微粒计数","列 盐黄/KO₂晶体 氧/44_g_CO₂ 对红/氧气 ! 先分清离子晶体和分子中的计数对象","超氧根由两个氧构成一个离子","分 晶黄/KO₂ 球灰/K⁺ 对红/O₂⁻ 一个 一个 每个化学式单位共两个离子","两个氧原子形成的超氧根整体只带一个负电荷，不能分成两个氧离子。","再数二氧化碳中的σ键","链 氧 44_g二氧化碳中共有2_mol_σ键","一摩尔二氧化碳含两摩尔碳氧双键，每根双键中只有一根σ键。"],
   ["C2023-河北-4","氢化钠与水反应时两个氢的来源","列 晶白/NaH 水/H₂O 对白/H₂ ! 将生成的氢气拆成来自两处的氢","同种元素由不同价态归中","合 对白/氢气 球白/氢化钠中的氢 球白/水中的氢 失1e⁻ 得1e⁻ 负一价和正一价的氢都变为零价","氢负离子中的氢升一价，水中参与生成氢气的一个氢降一价。","同一个电子只统计一次","比 生成氢气 1 转移电子 1 1_mol 1_mol 两个氢原子之间转移一个电子","失电子数等于得电子数，二者不能相加。一摩尔氢气对应一摩尔电子。"],
   ["C2025-黑吉辽蒙-12","化学需氧量与返滴定体积","路 杯/水样 杯紫/氧化剂 定/碘量滴定 过量 测余量 硫代硫酸钠测的是哪部分氧化能力？","从滴定体积倒推剩余氧化能力","换 球黄/S₂O₃²⁻ 对紫/I₂ 杯/余下氧化能力 耗量越大 析出越多 越大 剩余氧化能力越大，生成的碘越多","在相同标准液浓度下，滴定体积越大，说明酸化加碘离子后生成的碘越多。","初始氧化能力一定时做差","差 氧化剂最初可接受的电子总量 水样消耗 反应后剩余 折算为需氧量 由碘量滴定反映","同体积水样和相同氧化剂投料下，剩余越多，水样消耗越少，化学需氧量越小。"],
   ["C2022-上海-12","二氧化硫使品红和氯水依次褪色","路 二/SO₂ 管粉/品红溶液 管氯/新制氯水 先通入 再通入 颜色都减浅，涉及的性质是否相同？","品红褪色是漂白作用","变 管粉/品红 管/颜色褪去 形成 无色物质 二氧化硫与某些有色物质结合","品红褪色可由生成不稳定的无色物质解释。换成氯水后，需要重新判断反应。","氯水褪色来自氯分子被还原","氧 SO₂ SO₄²⁻ 失2e⁻ Cl₂ 2Cl⁻ 得2e⁻ 2 硫升价，氯降价","氯气被还原成氯离子，二氧化硫中的硫被氧化为正六价。此处体现二氧化硫的还原性。"],
   ["C2025-上海-18","制备高纯钨酸钙时通入氮气","列 杯/含钙碱液 气/空气 对蓝/氮气 ! 先检查空气里能与碱反应的成分","空气中的二氧化碳能进入碱液","变 氧/CO₂ 球蓝/CO₃²⁻ 碱过量 被吸收 CO₂＋2OH⁻_→_CO₃²⁻＋H₂O","氢氧根能吸收空气中的二氧化碳。生成的碳酸根会接触溶液中的钙离子。","检查是否形成同样难溶的钙盐","分 球灰/Ca²⁺ 沉白/CaWO₄ 沉白/CaCO₃ 目标产物 固体杂质 让氮气减少空气与碱液的接触","碳酸钙可能与钨酸钙一起析出。隔绝空气可减少碳酸根的来源，提高产物纯度。"],
   ["C2026-江苏-16","粗盐水中钙离子的配位滴定","列 杯/100.00_mL 盐白/含钙约160_mg每升 定/25_mL滴定管 ! 先估计样品中钙的量","由质量浓度换成毫摩尔","衡 杯/粗盐水 160_mg/L×0.100_L 16.0_mg 16.0÷40＝0.400_mmol EDTA与钙离子按一比一结合","样品约含0.400 mmol钙离子，因此滴定到终点需消耗约0.400 mmol的EDTA。","对照两种浓度需要的体积","比 0.0100 40 0.0200 20 40_mL 20_mL 左列为标准液浓度，单位mol/L","用毫摩尔数除以摩尔每升，直接得到毫升。约20 mL的用量更适合题给25 mL滴定管。"],
   ["C2023-海南-6","镁条在空气中燃烧的电子转移","列 块银/2.4_g镁 对红/空气中的氧 对蓝/空气中的氮 ! 生成多种产物，能否只看镁的变化？","分开判断两种产物中的镁","分 块银/镁单质 盐白/MgO/镁为＋2价 盐黄/Mg₃N₂/镁为＋2价 氧化 氮化 两条路径中镁都升两价","镁进入氧化镁和氮化镁时终态价数相同。求电子总数不必先确定两种产物的比例。","按金属镁的总量计数","比 镁 1 电子 2 0.10_mol 0.20_mol 2.4÷24＝0.10","镁的物质的量乘二，得到转移的电子为0.20 mol，数目为0.20Nₐ。"],
   ["C2025-云南-8","硝酸钠热分解与两段铜网的增重","路 晶白/硝酸钠 粒铜/铜网Ⅱ 粒铜/铜网Ⅲ 气流 气流 先查铜网在哪种条件下能捕获氧气","铜网变黑的原因","变 粒铜/铜网 粒黑/氧化铜 受热与氧反应 增重 增加的质量来自结合的氧","受热的铜网能与氧反应。若开始产气时铜网还冷，最先通过的氧气可能没有被捕获。","检查遗漏氧气的误差方向","分 对红/生成的氧气 粒黑/被铜网结合 气/可能逸出 计入增重 漏计 两段铜网均应在样品产气前具备吸氧条件","若有氧气漏过两段铜网，测得的增重就小于生成的氧气质量，影响质量守恒的验证。"],
   ["C2025-天津-2","食品添加剂用途与无机物分类","列 盐白/硫酸铅 晶白/木糖醇 盐白/葡萄糖酸内酯 二/二氧化硫 ! 两项条件要同时满足","先把有机小分子分出","列 晶白/木糖醇/多元醇 盐白/葡萄糖酸内酯/内酯 ! 两者都属于有机物","木糖醇含多个醇羟基，葡萄糖酸内酯具有内酯结构。它们均不满足无机物条件。","再核实无机物的使用范围","列 盐白/硫酸铅/有毒铅盐 二/二氧化硫/有条件许可 ! 须遵守允许使用的食品类别和限量","硫酸铅不能用作食品添加剂。二氧化硫仅在食品安全标准规定的范围和限量内允许使用。"],
   ["C2022-河北-1","定窑白瓷的材料与性能","列 瓷白/白瓷 矿白/原料 炉/高温烧制 ! 从烧制过程和常温导电性分别考察","烧制中有新物质形成","变 矿白/含硅铝矿物 瓷白/瓷胎 高温烧结 结构改变 传统陶瓷属于硅酸盐材料","黏土类原料烧制时会发生化学变化。白瓷的颜色也不应归因于较高的铁含量。","与金属材料对照导电性","列 块铜/铜/有移动电子 瓷白/传统陶瓷/常温下绝缘 ! 常用传统陶瓷缺少自由移动的带电粒子","常温下普通陶瓷的导电性很弱，可以用作绝缘材料。"],
   ["C2025-山东-2","漂白粉与蚕丝织物是否相容","列 晶白/明矾 盐白/漂白粉 布/蚕丝制品 瓶/食醋 ! 先确定被处理材料的主要成分","蚕丝的主要成分是蛋白质","变 布/蚕丝 链/蛋白质 看纤维成分 有机高分子 长链图仅表示高分子","选择漂白剂既要考虑能否去色，还要考虑会不会破坏纤维的主要成分。","强氧化作用还可能损伤蛋白质","分 盐白/漂白粉 球红/有色物质 链/蛋白质纤维 氧化 也会损伤 去色能力不能替代材料相容性判断","漂白粉的有效成分具有强氧化性，可能损伤蚕丝纤维，不适合用于这类制品。"],
   ["C2026-山东-2","食品防腐与添加剂的使用限制","列 炭/活性炭 链/聚乳酸 二/二氧化硫 盐白/亚硝酸钠 ! 判断用途后，还要核对使用的量","把食品类别和用量分开核查","衡 盐白/亚硝酸钠 是否允许用于该类食品 是否符合用量限制 是否符合残留量要求 三项要求不能互相替代","获准在某些食品中使用的物质，也必须遵守适用范围和限量，不能为延长保存时间而任意增加。","区分防腐目的与过量风险","分 盐白/同一种物质 包/限量使用 球红/过量风险 受标准约束 可能中毒 大量使用亚硝酸钠有中毒危险","题中的问题在于大量使用亚硝酸钠。防腐目的不能消除过量摄入的危害。"],
   ["C2025-广西-10","铁与不同浓度硝酸反应的变色位置","色位 ①_12_mol/L ②_4_mol/L 红棕色出现在液面上方还是试管口？","第一组液面上方已有红棕色","变 杯/铁与浓硝酸 棕/NO₂ 气体生成 液面上方 红棕色是二氧化氮的特征颜色","在靠近液面处就看到红棕色，支持生成的气体中有二氧化氮。","第二组在管口才变色","路 氮/无色NO 对红/空气中的氧 棕/红棕色NO₂ 接触 氧化 2NO＋O₂_→_2NO₂","较稀硝酸反应时可能先生成无色一氧化氮，到试管口接触氧气后才显色。"],
   ["C2022-广东-3","广东馆藏文物中的硅酸盐制品","列 饰/金饰 盒/银盒 茶/广彩瓷杯 铃/铜钟座 ! 先区分瓷胎和金属胎","按主体材料归类","列 饰/金饰/金属 盒/银盒/金属 铃/铜钟座/金属 ! 镀金层不改变金属主体的类别","三件金属器物即使有表面装饰，主体仍然是金属材料。","从陶瓷胎体判断广彩瓷杯","变 矿白/黏土类原料 茶/广彩瓷器 烧制 硅酸盐制品 主要成分看瓷胎","广彩瓷杯有彩绘装饰，其主体仍是陶瓷，属于传统硅酸盐材料。"],
   ["C2023-广东-1","古代乐器与硅酸盐材料","列 琴/木琴 骨/骨笛 埙/陶埙 铃/青铜编钟 ! 名称中哪些字指出了制作材料？","陶埙以黏土为主要原料","变 矿灰/黏土 埙/陶埙 成形烧制 陶器 黏土是传统硅酸盐材料的原料","陶埙以含硅酸盐矿物的黏土制成。判断要看埙身的主要成分。","对照另外三种材料","列 琴/木材/植物纤维 骨/骨质/磷酸钙类 铃/青铜/合金 ! 骨中钙盐的阴离子不能认成硅酸根","木材、骨质和青铜的主要成分类别各不相同，都不以硅酸盐为主。"],
   ["C2024-海南-6","含氚超重水的电子数","列 水/T₂O 秤/2.2_g ! 氚与普通氢的区别在核内还是核外？","先算分子中的电子，再算摩尔质量","列 球白/两个氚/共2个电子 球红/一个氧/8个电子 ! 氚原子质量数为3，核外仍有一个电子","中性分子中电子数等于质子数，共十个。按质量数估算摩尔质量为2×3＋16＝22 g/mol。","两次换算得电子总数","比 T₂O 1 电子 10 0.10_mol 1.0_mol 2.2÷22＝0.10","每个超重水分子含十个电子，0.10 mol分子就含1 mol电子。"],
   ["C2023-北京-8","除去二氧化碳中混有的氯化氢","列 氧/主体CO₂ 酸/杂质HCl 洗/洗气瓶 ! 洗气液还会不会消耗主体气体？","碳酸钠会吸收二氧化碳","合 杯/2HCO₃⁻ 氧/CO₂ 杯/含CO₃²⁻ 加水 - 碳酸根可继续转成碳酸氢根","碳酸钠溶液能消耗二氧化碳，导致主体气体损失，因此不宜作这里的洗气液。","换用饱和碳酸氢钠溶液","变 酸/HCl 氧/CO₂ 与HCO₃⁻反应 同时生成水 H⁺＋HCO₃⁻_→_CO₂↑＋H₂O","氯化氢被吸收后与碳酸氢根反应，新生成的气体仍是二氧化碳。"],
   ["C2023-天津-9","无外加热源的发生与收集装置","列 滴/液体试剂 盐灰/固体试剂 气/收集瓶 ! 先看发生条件，再沿原图导管判断收集方式","长管送气至直立瓶下部","集 重 长管送入气体 短管排出空气 适合比空气重的气体 蓝箭头为进气，绿箭头为排气","常温下固液反应产气，气体由下部进入。还要考虑能否与空气接触，排除易被氧化的一氧化氮。","用气体性质复核候选","列 氮/NO/易被氧化 氨/NH₃/比空气轻 二/SO₂/比空气重 ! 制气端还须符合无外加热源的条件","二氧化硫能满足题中的发生和收集条件。装置分析只看原理，有害气体还须规范吸收处理。"],
   ["C2025-江西-3","观察金属钠燃烧时的安全距离","列 块银/钠 坩/坩埚 护/护目镜 ! 护目镜能否消除高温和飞溅风险？","从热源检查眼部暴露风险","合 警/灼伤风险 焰黄/高温火焰 亮/飞溅物 - - 近距离俯视会使面部暴露在上方","钠燃烧会产生高温，可能发生飞溅。俯视会使眼睛和面部处在危险区域。","防护与观察位置要同时核对","列 护/眼部防护/规范佩戴 警/观察距离/远离飞溅范围 ! 佩戴护目镜后仍不得近距离俯视","护目镜只能降低眼部受伤的风险。观察教师演示时还应保持安全距离，避免俯视。"],
   ["C2025-浙江（1月）-5","实验室中汞洒落后的暴露风险","列 汞/液态汞 气/室内空气 ! 金属在室温下也能挥发吗？","从可见液滴想到不可见的汞蒸气","变 汞/散落的汞 气/汞蒸气 常温挥发 吸入有害 未看到气体也可能发生暴露","汞在常温下会挥发，分散的小滴还会增大挥发表面积。既不能放任，也不能自行清扫。","把处置交给受训人员","路 警/远离污染区 急/立即报告 废/专业处置 提醒他人 交由专人 不用扫帚或吸尘器处理汞","远离并通知老师，交由受训人员处理。另注意酸沾皮肤应立即用大量流动清水持续冲洗并求助，勿自行中和。"],
   ["C2026-贵州-1","二氧化碳转化与传热的区别","列 氧/二氧化碳 石/岩溶作用 炉/热量传递 ! 找反应前后碳所在的物质","岩溶过程中产生可溶性碳酸氢盐","合 杯/含HCO₃⁻ 石/CaCO₃ 氧/CO₂ - 有水 碳由二氧化碳转入碳酸氢根","石灰岩溶蚀时，二氧化碳与水、碳酸钙共同反应生成碳酸氢钙，涉及化学变化。","传热时追踪同一个分子","变 氧/CO₂ 氧/CO₂ 传递热量 能量改变 超临界二氧化碳可以充当传热介质","作为传热介质时，二氧化碳吸收或放出热量，本身没有转变为另一种物质。"],
   ["C2025-江苏-1","工业生产中的氮气是否作为反应物","列 塔/合成氨 杯蓝/湿法炼铜 炉/炼铁 瓶/制硫酸 ! 关键是氮原子有没有进入产物","沿合成氨主反应查原子去向","合 氨/2NH₃ 对蓝/N₂ 对白/3H₂ 供氮 供氢 一份氮气与三份氢气可逆反应","合成氨时氮气中的氮进入氨分子，氮从单质转化为化合物。","用化合价再核对一次","迁 对蓝/N₂ 氨/2NH₃ 每个氮降三价 得 6 空气中含氮气不代表氮气参加主反应","合成氨时每个氮原子得到三个电子。其他工艺即使使用空气，也应检查主反应是否消耗氮气。"],
   ["C2024-浙江（6月）-4","氨气收集试管的朝向","列 氨/氨气 气/空气 管/题图试管口朝上 ! 先判断气体与空气的相对密度","比较相同温压下的摩尔质量","比 氨 17 空气 29 17 约29 摩尔质量单位为g/mol","同温同压下，氨气密度比空气小，且极易溶于水。排空气时应让氨停留在容器较高处。","看空气能否从低处排出","管口 下 试管口朝下 较轻的氨在上部 空气向下排出 只示意排空气方向，未画尾气处理","题图管口朝上，较轻的氨气容易逸出。应从密度关系核查收集方向。"],
   ["C2024-重庆-6","氨气尾气吸收时的倒吸风险","列 氨/氨气 水/水 洗/末端吸收装置 ! 气体快速溶解会怎样影响管内压强？","从气相微粒数看压强变化","变 氨/气态氨 杯/氨水 迅速溶解 气相分子减少 气体补入不足时管内压强下降","氨极易溶于水。若溶解过快，外界压强就可能高于管内压强。","观察压差下水的移动方向","倒 外界气压较高 导管内压强较低 水可能沿管上升 细管直接浸水有倒吸风险","外界气压会将水压向导管深处。应检查末端是否具有缓冲和防倒吸结构。"],
   ["C2022-福建-11","粉煤灰中氧化铝的浸出率","列 雾/原料5.0_g/含量30% 矿灰/浸渣3.0_g/含量8% ! 两个百分数分别以哪一份固体为基准？","先换算成氧化铝的质量","比 原料中 1.50 浸渣中 0.24 1.50_g 0.24_g 分别计算5.0×30%与3.0×8%","原料与浸渣质量不同，不能直接让两个质量分数相减。先算出两份氧化铝的质量。","将原有氧化铝分成两部分","差 原料中共有1.50_g氧化铝 已浸出 留在渣中 1.26_g 0.24_g 0.84 浸出率＝1.26÷1.50＝84%","用原有量减去渣中残余量，得到浸出量。浸出率的分母用原料所含氧化铝的总质量。"],
   ["C2026-山东-3","强酸强碱溅入眼睛的应急判断","列 瓶/强酸 瓶/强碱 眼/眼部暴露 ! 先看哪种处置能立即减少接触","不论酸碱都立即持续冲洗","合 冲/流动清水 滴/酸液溅入 滴/碱液溅入 立即 立即 立即用大量清洁流动水持续冲洗","迅速冲走并稀释残留化学品，同时呼救。不可为寻找另一种试剂延误冲洗。","冲洗时同步求助并紧急就医","列 冲/持续冲洗/大量清洁水 急/紧急就医/请旁人协助 ! 不向眼内添加任何中和液","眼部暴露是医疗急症。酸入眼后加碱、碱入眼后加酸都可能造成进一步损伤，旧题建议不能当作急救指南。"],
   ["C2026-海南-2","电石与水反应后初期气体的风险","列 石/电石 水/水 气/装置内空气 ! 最先离开装置的气体只有一种吗？","起始空气会与生成气体混合","合 警/可燃混合气 气/乙炔 气/残留空气 生成气体 含氧 乙炔与空气混合后遇火有爆炸危险","电石与水反应生成可燃的乙炔。起初装置内还有空气，直接点燃十分危险。","检查吸入和点火两类风险","列 警/可燃气体/远离火源 气黄/有毒气体/禁止嗅闻 ! 不自行点燃或嗅闻未知气体","不可直接点燃初期气体。另一项涉及氯气，有毒气体也不可用扇闻法辨别。"],
   ["C2025-河北-2","实验室废液的分类和最终去向","列 杯/酸性废液 杯/碱性废液 废/废液容器 ! 只看酸碱性足以判断能否排放吗？","先按危险性和相容性分类","分 废/实验废液 废/酸性废液 废/碱性废液 分类收集 分类收集 各类仍要按成分和相容性细分","分类收集有助于避免不相容的废液接触。还要查明是否含重金属或其他有害物质。","分类后仍须规范处理","路 废/标明成分 警/核对风险 废/规范处置 登记 移交 不得将收集后的废液直接排放","按实验室规定将废液交由受训人员处理。分开收集本身不能消除污染物。"],
   ["C2026-河北-2","两盏酒精灯之间的引火风险","列 灯燃/正在燃烧 灯/另一盏灯 ! 判断移动灯体可能带来的危险","酒精流出会接触附近火源","合 警/引燃风险 滴/洒出的酒精 焰红/附近火焰 易燃液体 火源 倾斜灯体可能使酒精流出","用一盏灯去引燃另一盏，会让酒精和明火靠得很近，洒出的酒精有被引燃的危险。","保持灯体平稳","列 灯/直立放置 警/禁止互相引燃 ! 不能用燃着的酒精灯引燃另一盏","检查实验图时，既要看明火的位置，也要看灯体是否可能倾倒和漏出燃料。"],
   ["C2024-浙江（6月）-5","煤的气化是否只是物态变化","列 炭/煤 水/水蒸气 气/可燃气体 ! 用反应前后出现的物质判断变化类型","截取碳与水蒸气的反应","分 炭/炭与水蒸气 一/CO 对白/H₂ 高温 高温 C＋H₂O(g)_→_CO＋H₂","一种典型气化反应生成一氧化碳和氢气，产物与原来的碳和水都不同。","从成键变化复核","列 水/水分子/含O—H键 一/一氧化碳/碳氧成键 对白/氢分子/含H—H键 ! 原子重新组合形成新物质","煤气化涉及旧键断裂和新键形成。工艺名称里的气化并不表示只是液体变成气体。"],
   ["C2022-河北-5","收集氨气时原有空气从哪里排出","列 氨/氨气 管/收集试管 塞/试管塞 ! 找到进气路径后再找空气出口","放大被塞紧的收集试管","管口 封 只有一根进气管 原有空气无处排出 密闭升压风险 只检查收集端，蓝色箭头表示进气","气体不断进入，但原有空气没有出口，既不利于收集，又有升压危险。","对照空气可排出的情形","管口 下 氨比空气轻 在试管高处聚集 空气从下方排出 对照只示意气体去向，省略尾气处理","排空气收集必须留有空气排出的路径。管口方向合适也不能省去出口。"],
   ["C2024-河北-10","发生装置与排空气收集的双重筛选","集 重 长管通向瓶底 短管连通上部 发生端有滴液装置 沿原图长管进气，先看收集方向","再检查反应物的物态","列 晶白/氯化铵/固体 盐白/熟石灰/固体 滴/滴液装置/供液 ! 题给氨气路线为固体与固体共热","氯化铵和熟石灰都是固体，通常采用固体加热型发生装置，与题图的滴液方式不相配。","氨气的密度也不符合该收集方向","比 氨 17 空气 29 17 约29 同温同压下氨气比空气轻","题图长管把气体送到直立瓶下部，适合较重的气体。氨气容易向上逸出，收集方式也不匹配。"],
   ["C2024-湖南-8","过饱和明矾溶液如何开始析晶","列 杯/过饱和溶液 晶白/明矾晶体 ! 已经有析晶趋势，为何仍未明显结晶？","先找可供晶体生长的位置","壁 始 玻璃棒轻擦内壁 有利于形成晶核 只示意成核位置，晶核已放大","过饱和溶液中可能缺少晶核。用玻璃棒轻擦容器内壁，可促使晶核出现。","晶核使更多溶质有序排列","变 杯/过饱和溶液 晶白/晶体长大 有晶核后 溶质析出 促进结晶开始，未改变该温度的溶解度","晶体围绕晶核继续生长。轻擦内壁主要促进成核，不会使一定温度下的溶解度降低。"],
   ["C2025-山东-3","硝酸银溶液的试剂瓶选择","列 瓶/硝酸银溶液 广/广口容器 暗/棕色容器 ! 将瓶口大小和瓶身颜色分开判断","先按试剂状态选瓶口","列 盐白/固体/通常用广口瓶 杯/液体/通常用细口瓶 ! 题中要保存的是硝酸银溶液","广口容器便于取用固体，液体通常放在细口瓶中。还要看试剂是否需要避光。","再按光敏性选瓶身","变 瓶/普通细口瓶 暗/棕色细口瓶 减少光照 避光保存 硝酸银见光易分解","棕色瓶能减少部分光线透过。结合溶液状态与感光性，选择棕色细口试剂瓶。"],
   ["C2023-海南-3","氨气干燥剂的两项条件","列 氨/氨 水/水蒸气 柱/干燥管 ! 既要除去水，又要保留氨","排除会与氨反应的物质","合 铵/铵根 氨/氨分子 球红/氢离子 - - 氨能接受质子并形成铵盐","氨具有碱性，能与酸反应。仅有较强的吸水能力还不够，还要避免消耗氨。","检查碱石灰能否同时满足要求","路 氨/含水汽的氨 柱/碱石灰 氨/干燥氨气 吸水 保留 碱性干燥剂不与氨发生酸碱中和","碱石灰能吸水，同时允许氨气通过，符合除去水蒸气的目标。"],
   ["C2024-广西-12","从氯化铵到硝酸时氮的变价","路 晶白/氯化铵 氨/氨 瓶/硝酸 反应1 多步氧化 只截取反应2中被氧化的氮","氨氧化为一氧化氮","迁 氨/NH₃ 氮/NO −3价到＋2价 失 5 每个氮原子失去五个电子","氨中的三个氢均显正一价，一氧化氮中的氧显负二价，分别反推氮的化合价。","按一氧化氮的生成量换算","比 NO 1 电子 5 0.10_mol 0.50_mol 电子数为0.50Nₐ","每生成一个一氧化氮分子就有一个氮原子完成该变价。按产物量计数，无需再推算起始投料量。"],
   ["C2023-河北-15","亚硝酸钴钠变为钾盐沉淀的增重","列 盐黄/样品1.010_g 杯/过量氯化钾 沉黄/沉淀0.872_g ! 先数每份配合物中换了几个阳离子","两个钾替换两个钠","变 盐黄/钠盐 沉黄/钾钠复盐 2Na换2K 每摩尔增32_g 沉淀的摩尔质量为436_g/mol","配阴离子不变，每换一个钠为钾，式量增大十六。由404加上两个十六。","按配阴离子守恒反推纯度","换 沉黄/沉淀 球蓝/配阴离子 盐黄/原钠盐 0.872_g 0.002_mol 0.808_g 0.808÷1.010＝80%","沉淀的质量除以436 g/mol，再按一比一折回原钠盐，用纯钠盐质量除以样品总质量。"],
   ["C2026-贵州-4","洗气除去二氧化碳中的氯化氢","列 氧/二氧化碳 酸/少量氯化氢 瓶/饱和NaHCO₃ ! 先判断洗气液能否除杂，再检查导管","碳酸氢根消耗氢离子","分 球蓝/HCO₃⁻ 氧/CO₂ 水/水 遇酸 遇酸 反应生成的气体仍是二氧化碳","氯化氢进入溶液后提供氢离子，与碳酸氢根反应生成二氧化碳和水。","让混合气体充分经过液层","洗 水 混合气 CO₂ 洗气时从长管通入，由短管导出","长管下端浸入洗气液，气体经过液层后再从液面上方的短管离开。"],
   ["C2024-河北-2","含钡化合物的溶解性和废物处理","列 晶白/钡盐 废/含钡废物 ! 仅凭含有钡元素能否断定毒性相同？","比较水中能释放多少钡离子","列 杯/可溶性钡盐/可释放Ba²⁺ 沉白/硫酸钡/极难溶于水 ! 还要考虑钡的存在形式和溶解性","可溶性钡盐的毒性与钡离子有关。硫酸钡极难溶，不能把不同钡化合物的毒性等同。","废物管理仍要考虑其他组分","变 废/含钡废弃物 警/规范收集处理 核实成分 不可直接排放 难溶也不代表废弃物可随意丢弃","实验废物可能混有其他可溶性物质。仍应按危险性分类收集，交由受训人员处理。"],
   ["C2023-江苏-1","碳中和中的碳指什么","列 球黑/碳原子 炭/碳单质 氧/二氧化碳 ! 回到温室气体排放的语境","追踪燃料中碳元素的排放形态","合 氧/二氧化碳 炭/燃料中的碳 对红/氧气 充分燃烧 - 燃料中的碳可转化为二氧化碳排放","题目讨论排放和吸收的平衡。碳中和语境下，碳通常指代二氧化碳。","同时核算排放和移除","比 排放量 1 移除量 1 等量 等量 碳中和表示净排放量为零","在给定范围和时期内比较排放与移除。若同时核算多种温室气体，常折算为二氧化碳当量。"],
   ["C2024-湖南-3","浓硫酸溅到皮肤后的首要处置","列 瓶/浓硫酸 警/腐蚀危险 急/现场求助 ! 先找能迅速缩短接触时间的措施","用大量流动清水持续冲洗","变 滴/酸液沾到皮肤 冲/持续冲洗 立即 大量流动清水 一边冲洗一边呼救","立即用大量流动清水持续冲洗受污染部位，请旁人协助呼叫老师和医疗救援。","避免延误和二次损伤","列 冲/继续冲洗 急/及时就医 ! 不要停下来寻找或配制中和液","少量水或自行加碱可能造成局部放热和进一步伤害。遵循现场应急和医护人员指引。"],
   ["C2024-甘肃-3","活性炭除去空气中甲醛的机制","列 炭/活性炭 气/含甲醛空气 ! 空气中浓度降低能否证明甲醛分解？","把多孔表面放大观察","吸 微粒进入孔隙并附着在表面，位置示意","活性炭孔隙多，比表面积大，能吸附甲醛。此时甲醛从空气中转移到了固体表面。","区分位置变化和物质变化","列 炭/吸附/位置改变 球灰/分解/形成新物质 ! 要证明分解还需检出相应产物","仅由吸附性能可以解释空气中浓度降低，不能证明甲醛分子已转化为其他物质。"],
   ["C2024-贵州-15","十二钨硅酸晶体的热重分析","列 晶白/含水晶体 秤/加热前 秤/脱水后 ! 先区分晶体里的水和表面附着的水","按一摩尔晶体计算","差 一摩尔纯晶体质量为M克 脱去的结晶水 剩余的酸 Mw克 M(1−w)克 - w为失重率的小数形式","一摩尔晶体脱去n摩尔水。令失水质量18n与Mw相等，得n＝Mw/18。题给百分数应先换成小数。","样品称量前未充分干燥会怎样","合 秤/总失重 水/结晶水 水/表面附着水 应计入 额外失去 热重测定时结晶水已全部脱去","若起始样品还带有附着水，它也会在加热中失去，导致失重率和算出的结晶水数偏大。"],
   ["C2024-山东-2","食品包装的干燥剂仅需吸水吗","列 包/食品包装 盐白/五氧化二磷 水/水分 ! 在吸水能力之外还要检查接触风险","水分进入后会发生化学反应","合 警/放热及腐蚀风险 盐白/五氧化二磷 水/水 - - 与水反应剧烈，产物具有腐蚀性","五氧化二磷虽有很强的吸水能力，但与水反应会放热，并产生腐蚀性物质。","食品用途还要满足安全条件","列 包/吸湿能力/功能要求 警/泄漏后果/安全要求 ! 强吸水性无法保证食品使用安全","包装可能受损，误接触的风险也要考虑。该试剂不适合作为食品干燥剂。"],
   ["C2022-山东-2","四氯化碳应选哪种试剂瓶","列 瓶/四氯化碳 广/广口容器 暗/细口容器 ! 先查常温物态和挥发性","由液体状态选择瓶口","变 杯/挥发性液体 瓶/细口瓶 减少挥发 密封保存 广口容器较便于取用固体","四氯化碳常温下是易挥发的液体，宜用密封良好的细口试剂瓶。","再检查瓶材是否与溶剂相容","列 硅/玻璃/通常相容 链/部分塑料/可能受影响 ! 有机溶剂能使某些塑料溶胀","应使用与四氯化碳相容的玻璃容器，不可笼统选用广口塑料瓶。"],
   ["C2023-山东-4","酸液溅入眼睛后的紧急处理","列 眼/眼部暴露 滴/酸液 急/医疗救援 ! 先减少接触，再判断题中追加步骤的风险","立即开始冲洗并同步求助","路 眼/酸液入眼 冲/持续冲洗 急/紧急就医 立即 同时呼救 立即用大量清洁流动水持续冲洗","化学品入眼应马上持续冲洗，并请旁人紧急联系医疗救援。不可等待配制溶液。","不要向眼内另加中和试剂","合 警/二次损伤风险 球红/中和放热 滴/过量试剂 - - 眼部暴露不自行中和","酸碱反应可能放热，过量试剂又会刺激眼组织。旧题中的追加中和建议不应作为现实急救指引。"],
   ["C2023-海南-1","处方药能否为增强药效自行叠加","列 药/处方药甲 瓶/处方药乙 ! 商品不同，药物成分一定不同吗？","先排查相同有效成分","合 警/重复用药风险 药/甲中的成分 药/乙中的成分 可能相同 可能相同 同一种成分的总剂量可能过高","作用相近的药物可能含有相同成分。自行叠加会增加重复用药和剂量过高的风险。","再考虑药物间的相互作用","列 药/药物成分 急/医师或药师 ! 处方药须遵医嘱，不能自行联用","即使成分不同，药物也可能相互影响。是否可以联用，应遵医嘱或咨询药师。"],
   ["C2024-海南-1","合成杀虫剂与非目标生物","列 瓶/杀虫剂 植/农作物 水/周围水体 ! 防治对象之外还可能影响哪里？","追踪未作用于目标的部分","分 瓶/施用后的物质 植/土壤与作物 杯/水体 残留 迁移 环境中可能留有原物质或转化产物","部分成分可能在土壤、水体或作物上残留，还可能影响非目标生物。","核查绝对化结论的证据","列 植/防治效果/目标生物 警/生态风险/非目标生物 ! 能防治害虫不能推出对环境无影响","判断环境影响须结合具体成分、剂量、暴露和降解条件。题中无影响的表述过于绝对。"],
   ["C2024-海南-2","丁烷和包装上的火焰标识","列 气/丁烷 晶白/葡萄糖 瓶/浓硫酸 盐白/氯化钡 ! 先辨图形含义，再与物质危险性核对","把可燃性与火焰图形相连","变 气/丁烷 标/火焰标识 易燃气体 远离火源 图形表示易燃等相关危险","丁烷具有易燃性。火焰图形与这种危险类别相匹配。","区分受压危险和腐蚀危险","列 气/气瓶图形/受压气体 瓶/浓硫酸/具有腐蚀性 ! 两种危险类别不能互相替代","气瓶图形指示气体受压的危险，不能用来表示浓硫酸的腐蚀性。"],
   ["C2023-广东-4","氨气喷泉实验前的干燥","列 氨/氨气 柱/干燥装置 杯/含酚酞的水 ! 检查干燥材料会不会让氨在前段损失","五氧化二磷与氨的性质不相容","合 警/氨被消耗 盐白/酸性氧化物 氨/碱性气体 吸水后 可反应 既要除去水汽又要让氨通过","五氧化二磷能吸水，形成的酸性物质会与氨反应，导致后续收集到的氨减少。","对照碱性干燥剂","变 柱/碱石灰 氨/干燥氨气 除水 保留氨 避免干燥剂与主体气体反应","碱石灰能吸水而不消耗氨。收集到足够的氨，才有利于后续利用其高溶解性产生压差。"],
   ["C2024-湖南-7","铜与稀硝酸反应时气体颜色先深后浅","列 盐铜/铜丝 瓶/稀硝酸 棕/红棕色气体 ! 注意原瓶内还有空气","靠近铜丝生成的气体可能无色","合 棕/NO₂ 氮/NO 对红/原有氧气 反应生成 参与氧化 2NO＋O₂_→_2NO₂","铜与稀硝酸先产生无色一氧化氮。它与瓶内氧气反应后，红棕色二氧化氮不断积累。","氧气减少后再看水的作用","分 棕/3NO₂ 杯/2HNO₃ 氮/NO 与水反应 无色 二氧化氮继续被水消耗","氧气不足时，无色一氧化氮难以继续全部氧化。二氧化氮被水消耗，红棕色逐渐变浅。"],
   ["C2026-浙江（1月）-8","浓硝酸见光分解的方程式核对","列 瓶/浓硝酸 暗/避光容器 ! 先找含氮产物，再检查氧原子总数","含氮气体的颜色是线索","列 氮/NO/无色 棕/NO₂/红棕色 ! 浓硝酸分解可产生红棕色气体","硝酸中的氮显正五价，生成二氧化氮时降到正四价。再查剩余氧和氢的去向。","取四份硝酸核算氧原子","计 棕/4NO₂ 水/2H₂O 对红/O₂ 8个氧 2个氧 2个氧 共十二个氧，与4HNO₃一致","四个氮和四个氢分别进入二氧化氮和水，剩下的两个氧原子组成一个氧分子。"],
   ["C2023-浙江（1月）-18","由酸碱回滴与银盐沉淀反推未知盐","列 秤/未知盐1.195_g 盐白/固体A/0.500_g 沉白/银盐/1.435_g ! 先从回滴数据求固体A实际消耗的酸","初始盐酸扣去剩余量","差 盐酸共0.0250_mol 与A反应 剩余 0.0100_mol 0.0150_mol 0.4 对应0.00500_mol碳酸钙","固体A每摩尔消耗两摩尔盐酸。由0.500 g和0.00500 mol可知其摩尔质量为100 g/mol，符合碳酸钙。","由氯化银测氯，再用质量差求氧","计 球灰/Ca 球绿/Cl 球红/O 0.00500_mol 0.0100_mol 0.0400_mol 原子数比为1∶2∶8","1.435 g氯化银对应0.0100 mol氯。扣去钙和氯的质量，余0.640 g氧，组成符合Ca(ClO₄)₂。"],
   ["C2022-上海-10","硫酸工业中三氧化硫的吸收","路 矿黄/黄铁矿 二/SO₂ 气/SO₃ 焙烧 催化氧化 最后怎样把气态氧化物高效吸收？","先分析直接接触水的后果","合 烟/酸雾 气/SO₃ 水/水 - - 放热剧烈时会形成微小酸液滴","三氧化硫与水反应能形成硫酸，但易出现酸雾，细小液滴难以充分捕集。","用适当浓度的浓硫酸吸收","变 气/三氧化硫 塔/吸收塔 约98%硫酸 减少酸雾 考虑实际吸收效率","工业生产采用约98%的浓硫酸吸收三氧化硫，有利于减少酸雾并提高吸收效率。"],
   ["C2026-广西-4","氮循环中怎样判断发生了固氮","列 对蓝/大气中的氮 雷/雷电 塔/合成氨 ! 先看氮的起点是单质还是化合物","雷电使氮从游离态转入化合态","合 氮/NO 对蓝/N₂ 对红/O₂ 放电 放电 N₂＋O₂_→_2NO","雷电提供能量，使氮气和氧气结合生成一氧化氮。氮元素从单质进入化合物，属于固氮。","对照已含化合态氮的转化","变 氨/NH₃ 铵/NH₄⁺ 接受H⁺ 形成铵盐 两侧的氮都是化合态","氮气转化为氨也属于固氮。氨再形成铵盐时，起点已经是化合态氮。"],
   ["C2023-福建-5","硝酸羟胺中氮氧σ键的总数","列 晶白/硝酸羟胺 秤/0.50_mol ! 分别考察羟铵离子和硝酸根离子","只保留与氮氧连接有关的骨架","硝 只画N—O的σ键，省略氢和π键","羟铵离子中氮和氧相连一次，硝酸根中氮与三个氧分别相连，每一处都含一个σ键。","合计每个化学式单位的贡献","比 羟铵离子 1 硝酸根 3 1根 3根 0.50×(1＋3)＝2.0","每个化学式单位有四根氮氧σ键，0.50 mol样品含2 mol这种键，数目为2Nₐ。"],
   ["C2022-重庆-7","氢气用液体干燥剂除水","列 对白/氢气 水/水蒸气 瓶/浓硫酸 ! 既要选择合适的液体，又要检查进出口","先看干燥剂是否消耗主体气体","分 气/湿氢气 水/水蒸气 对白/氢气 被吸收 保留 浓硫酸能吸收气流中的水分","常温下氢气可用浓硫酸干燥。接下来要确认气体确实经过干燥剂。","沿长导管追踪氢气","洗 水 湿氢气 干氢气 液体为浓硫酸，仅示意洗气方向","长管伸到液面下，输入的气体经过液层。干燥气体再从液面上方的短管导出。"],
   ["C2026-浙江（6月）-10","容量瓶定量转移时的玻璃棒位置","列 杯/烧杯 容/容量瓶 水/蒸馏水 ! 先在原图中定位瓶颈刻度线","放大玻璃棒下端与刻度线的关系","转 引流时下端靠在刻度线下方的内壁","玻璃棒下端应贴住刻度线以下的瓶颈内壁，减少液体飞溅或滞留在刻度线上方的机会。","检查烧杯和玻璃棒上的残留","路 杯/原烧杯 水/洗涤液 容/容量瓶 洗涤 并入 要让所称溶质全部转入容量瓶","烧杯和玻璃棒上残留的溶质也要定量转入，洗涤液应合并，再按要求定容。"],
   ["C2025-四川-1","高碳钢中碳与铁的角色","列 簧/减震弹簧 纤/芳纶 硅/高硼玻璃 ! 先找材料的主要成分","把弹簧的外形与成分分开","分 簧/高碳钢 块灰/铁/基体 球黑/碳/合金元素 含有 含有 高碳是相对其他钢材而言","高碳钢中碳的质量分数比低碳钢高，主体仍然是铁。按组成归入铁基合金。","比较两种都能承力的材料","列 簧/高碳钢/金属材料 绳/芳纶纤维/有机高分子 ! 单凭强度高不能确定材料类别","芳纶是芳香族聚酰胺纤维。即使和钢材一样可用于高强度构件，它仍属于有机高分子材料。"],
   ["C2026-云南-1","钛板的用途与组成","列 轮/耐寒轮胎 板/钛板 绳/聚酯缆绳 ! 用途多样，回到材料名称找线索","追到植入部件的主体材料","变 板/植入用钛板 块灰/钛/金属元素 主体成分 - 医用材料还要考虑生物相容性","钛是金属元素，以钛为主体的钛板是金属材料。用于医疗器械不会改变这一判断。","再按组成比较石英和聚酯","列 晶白/石英/二氧化硅 绳/聚酯/有机高分子 轮/耐寒橡胶/高分子材料 ! 石英属于无机非金属材料","石英的主要成分是二氧化硅。聚酯缆绳和橡胶轮胎虽形态不同，主体都属于高分子材料。"],
   ["C2026-甘肃-1","清洁能源设备中的关键材料","列 坝/水力发电 风/风力发电 芯/光伏发电 ! 沿设备找到题中指定的部件","从水轮发电机组追到基体","路 坝/水电站 块灰/不锈钢 粒灰/铁基合金 机组 主体 不锈钢中还含有铬等元素","题中水轮发电机组使用不锈钢。其基体是铁，结合合金的定义即可归入金属材料。","分清硅和碳纤维增强塑料","列 芯/单晶硅/半导体材料 风/风机叶片/复合材料 ! 功能不同，找各自的组成证据","硅是非金属元素。碳纤维增强塑料中碳纤维和树脂基体共同发挥作用，属于复合材料。"],
   ["C2026-上海-28","浸出液中的铁与阴极析铜","变 矿灰/黄铜矿 杯/Cu²⁺、Fe³⁺ 硫酸浸出 按回忆题图 只讨论题图给出的浸出液","按图检查三价铁与析出铜的反应","氧 Cu Cu²⁺ 失2e⁻ 2Fe³⁺ 2Fe²⁺ 得2e⁻ 2 若三价铁接触铜，铜可能重新溶解","题图已标Fe³⁺。它能氧化铜，若要避免这种干扰，可用适当还原剂使Fe³⁺转为Fe²⁺。","若另有二价铁且目标是先沉淀除铁","路 杯绿/假设有Fe²⁺ 杯黄/Fe³⁺ 沉褐/Fe(OH)₃ 氧化剂 调pH 此路线需要另加前提，不能混用","若另有Fe²⁺，可先用氧化剂将它转成更易水解的Fe³⁺，再调pH使铁先沉淀。题图与参考思路有出入。"],
   ["C2023-浙江（1月）-5","浓硝酸遇铁时要核对温度","列 块灰/铁 暗/浓硝酸 棕/二氧化氮 ! 检查常温下能否持续制气","放大金属与浓硝酸接触的界面","变 块灰/铁 钝/铁表面/致密氧化膜 浓硝酸 常温 表面的薄膜阻碍进一步反应","常温下铁接触浓硝酸，表面会很快形成致密氧化膜，发生钝化。钝化本身涉及化学变化。","区分反应开始和持续制气","列 钝/铁已钝化 警/反应受阻 棕/NO₂/难以持续生成 ! 常温制气要保证反应能持续","只知道浓硝酸具有强氧化性还不够。膜阻碍反应继续，常温下不能据此持续制取二氧化氮。"],
   ["C2023-上海-4","硫化氢脱除时的硫价态","列 化/H₂S 过/H₂O₂ 杯/NaOH溶液 ! 脱除硫化氢是否一定伴随氧化","先看酸碱吸收时硫有没有升价","路 化/H₂S/−2价 杯/HS⁻/−2价 杯/S²⁻/−2价 失H⁺ 再失H⁺ 按逐步失去质子表示，忽略平衡组成","硫化氢被碱液吸收时，失去质子形成的两种含硫离子中，硫仍为−2价。","寻找能得到电子的物质","迁 过/H₂O₂/氧为−1价 水/2H₂O/氧为−2价 酸性半反应 得 2 H₂O₂＋2H⁺＋2e⁻＝2H₂O","过氧化氢可以得到电子，从而使硫化氢中的硫升价。这里用酸性条件下的半反应展示氧化性。"],
   ["C2024-上海-3","萤石与浓硫酸反应的元素去向","列 矿紫/CaF₂ 瓶/浓硫酸 气/HF ! 先追踪钙和氟，补齐生成物","用钙和氟原子守恒确定系数","分 矿紫/1份CaF₂ 盐白/1份CaSO₄ 气/2份HF 钙 氟 CaF₂＋H₂SO₄→CaSO₄＋2HF↑","每个CaF₂化学式单位含一个钙和两个氟。一个钙对应一份硫酸钙，两个氟对应两份氟化氢。","区分难挥发性与强氧化性","列 瓶/H₂SO₄/难挥发 气/HF/易挥发 盐白/CaSO₄/硫仍为＋6价 ! 氟在反应前后均为−1价","所有元素的化合价均不变。加热时生成的氟化氢逸出，体现了硫酸难挥发的性质。"],
   ["C2022-浙江（6月）-28","从两种称量结果还原样品组成","分 盐黑/X/1.965_g 块铜/紫红色固体/0.960_g 沉白/白色沉淀/1.165_g 分离 转化 示意称量对象，不能直接相加","从硫酸钡中只取钡的质量","换 沉白/BaSO₄ 球灰/Ba 秤/钡的质量 1.165÷233 0.005_mol 0.685_g 硫酸根来自加入的试剂","0.005 mol硫酸钡对应等量的钡。扣除铜和钡后，氧的质量为1.965−0.960−0.685＝0.320 g。","把三种元素的质量都换成物质的量","计 球灰/Ba 块铜/Cu 球红/O 0.005_mol 0.015_mol 0.020_mol Ba、Cu、O的原子数之比为1∶3∶4","按题给相对原子质量折算，全部除以最小数0.005，即得BaCu₃O₄。"],
   ["C2025-广西-2","食盐水蒸发时的受热和搅拌","列 杯/NaCl溶液 蒸/蒸发皿 灯/酒精灯 ! 核对器皿、搅拌和停止加热的时机","找能直接加热的敞口器皿","变 杯/食盐水 蒸/蒸发皿 加热蒸发 水蒸气逸出 蒸发皿能直接加热，敞口便于水分逸出","选择蒸发皿。加热时用玻璃棒不断搅拌，防止局部过热引起液滴飞溅。","出现较多固体后利用余热","蒸 停 玻璃棒搅拌 蒸发皿内析盐 停止加热 利用余热蒸干，图中省略灯帽","皿中出现较多固体时停止加热，继续搅拌并利用余热蒸干。不要等水分全蒸干才停止加热。"],
   ["C2025-河南-3","由草酸溶液的体积要求反查仪器","衡 杯/草酸溶液 待量体积 20.00_mL 需要读到哪一位 先圈出小数点后的两个零","从最后一位读出所需精度","列 筒/普通量筒/精度不足 量/酸式滴定管/读至0.01_mL ! 草酸溶液可使用玻璃旋塞的酸式滴定管","20.00 mL要求读到0.01 mL。常用滴定管的最小分度为0.1 mL，读数还要估读一位。","看清凹液面与刻度的关系","读 管 水平读数 液面最低点 向下值增大 量出体积＝终读数−初读数","读无色透明溶液体积时，视线与凹液面的最低处相平。滴定管的刻度值从上向下增大。"],
   ["C2025-重庆-4","试管加热图上的三个位置","列 管/试管 灯/酒精灯 容/容量瓶 量/滴定管 ! 加热液体时先看装液量和试管口","观察液面、试管夹和试管口","斜 近管口处夹持 试管口朝向无人处 液量不超过1／3 仅示意加热时试管的位置","液体不超过试管容积的三分之一。试管夹夹在距管口约三分之一处，试管倾斜，管口避开人员。","再查滴定管与溶液的搭配","列 量/传统酸式管/玻璃旋塞 杯/NaOH溶液/强碱 警/旋塞易黏结 ! 碱液不宜盛在传统玻璃旋塞滴定管中","强碱能与玻璃中的二氧化硅反应，久置会使磨口黏结。使用传统滴定管时，氢氧化钠溶液应装在碱式管中。"],
   ["C2026-浙江（1月）-7","容量瓶内少量蒸馏水的去向","列 盐白/NaCl 水/蒸馏水 容/洗净的容量瓶 ! 哪两个量决定配制结果","区分加入的水和最后的溶液体积","合 容/定容后 杯/转入的溶液 水/原有少量水 含溶质 无溶质 加水到刻度线，瓶内原有的水也计入","原有少量蒸馏水不带入溶质，定容时只会使后来需要加入的水稍少。","同时核对浓度的分子和分母","衡 容/NaCl溶液 n(NaCl)不变 定容后V不变 c＝n／V不变 洗净的容量瓶无须烘干","容量瓶只限定最终体积。少量蒸馏水不影响目标浓度，加热烘干反而可能损害量器的准确性。"],
   ["C2026-陕晋青宁-5","固体氢氧化钠的称量容器","列 广/NaOH 秤/天平 笺/称量纸 ! 容器要适应待称物的性质","识别潮解和腐蚀两种影响","分 广/固体NaOH 水/吸收水分/质量变化 警/有腐蚀性/损伤纸张 潮解 腐蚀 直接放在称量纸上可能造成损失","氢氧化钠易潮解，形成的浓碱液有腐蚀性，既会污染天平，也会使称量不准确。","同时控制容器和暴露时间","路 称/干燥称量瓶 盐白/固体NaOH 秤/称量质量 去皮后 迅速 选用洁净、干燥且可加盖的称量容器","选用干燥称量瓶，扣除容器质量并迅速称量，尽量减少吸水和吸收空气中二氧化碳造成的误差。"],
   ["C2026-河北-4","速滑冰刀的强度和熔点","列 冰/速滑冰刀 布/竞赛泳衣 球灰/铅球 ! 按器材分开核实材料和性能","找冰刀钢与纯铁的组成差别","变 粒灰/纯铁 合橙/合金钢 加入其他元素 组成示意 彩色球仅区分组分，不代表配比","合金钢中有碳和其他合金元素。改变组成和组织结构，可以提高材料的强度。","不要把两项性质捆在一起","分 冰/合金钢 块灰/机械强度/可以提高 焰黄/熔点/通常较低 承力 加热 分别与纯铁比较","强度反映抵抗破坏的能力，熔点反映熔化的温度。冰刀钢强度可提高，熔点通常低于纯铁。"],
   ["C2025-湖南-1","钻头涂层与主体材料要分开","列 块灰/无磁不锈钢 钻涂/钻头 纤/玄武岩纤维 ! 先定位题目问的是部件还是表面材料","只放大题中指定的金刚石薄膜","变 钻涂/钻头尖端/绿色标出涂层 球黑/碳单质 金刚石薄膜 - 涂层成分不能由钻头基体代替","金刚石薄膜的主要成分是碳单质。题目只问钻头的表面涂层，无须推测钻头内部的材料。","根据组成辨认无磁不锈钢","合 合橙/铁基合金 块灰/铁 粒橙/铬等元素 基体 合金化 仅示意组成，无磁性不改变材料类别","不锈钢由铁和铬等元素组成。无磁性描述物理性质，不能据此否定它属于金属材料。"],
   ["C2025-陕晋青宁-1","钻探船的钻头与飞机涂层","列 船/钻探船 钻/钻头 布/隔热层 ! 将每件装备与题中点名的材料相连","追踪钻探用的合金","路 船/钻探船 钻/钻头 合蓝/合金 搭载 制造用 按合金归入金属材料","题目已经给出钻头使用的是合金。合金以金属为基础，属于金属材料，无须知道各元素的确切比例。","比较氮化硅和聚酰亚胺","列 晶白/氮化硅/无机非金属材料 布/聚酰亚胺/有机高分子 ! 两者都可用于高性能装备","氮化硅由硅和氮组成。聚酰亚胺的分子具有长链结构，不能仅凭隔热、耐高温等用途归为同一类材料。"],
   ["C2026-浙江（1月）-1","不锈钢的物质类别","列 块灰/不锈钢 ! 判断单质时先检查元素组成","将钢的组成与纯铁对照","变 粒灰/铁 合蓝/不锈钢 引入铬等 成分示意 不同颜色表示不同元素，数量不按比例","单质由一种元素组成。不锈钢以铁为主，还含有铬等元素，不能当作纯铁。","用合金的定义检查金属基体","合 块灰/不锈钢 粒灰/金属铁 粒蓝/铬等元素 主体 添加 保留金属特性的铁基合金","在铁中加入适量铬等元素可提高耐腐蚀性。由一种金属与其他元素组成并具有金属特性的材料属于合金。"],
   ["C2025-山东-11","灼烧海带与精确移取稀硫酸","列 带/海带 杯/NaCl溶液 盐白/固体碱 瓶/稀硫酸 ! 先区分高温处理和定量操作","检查灼烧器皿和支撑物","路 带/海带 坩/坩埚 架/泥三角 置于 支在 坩埚盛固体，泥三角用于支撑坩埚","海带需要高温灼烧，可用坩埚和泥三角。表面皿不能用来直接加热浓缩食盐水。","沿移取稀硫酸的路径核对量器","路 瓶/稀硫酸 移/移液管 锥/锥形瓶 量取 放入 25.00_mL由相应规格的移液管量取","用25 mL单标线移液管可准确移取25.00 mL稀硫酸。锥形瓶只负责接收，无须靠它量体积。"],
   ["C2022-浙江（1月）-3","怎样认出盛固体的干燥管","列 干/球形管 凝/带夹套的管 ! 先看有几条互相独立的通道","沿管腔检查两端能否通气","球管 仅示意管腔，省略堵塞物和连接件","球形干燥管中间膨大，可盛颗粒状干燥剂，两端都能通气。辨认时先顺着管腔走一遍。","把通气的管腔与冷凝夹套对照","列 干白/干燥管/装填固体 凝/直形冷凝管/夹套通冷却水 ! 冷却水与蒸气分走两条通道","直形冷凝管外面有夹套和两根侧管，供冷却水流过，与内管中的蒸气隔开。"],
   ["C2022-海南-3","排空气收集二氧化碳的气路","列 氧/CO₂ 对蓝/N₂ 对红/O₂ ! 可从摩尔质量比较气体密度","先在同温同压下比较密度","比 CO₂ 44 空气 29 44 约29 数值为相对分子质量或其平均值","相同温度和压强下，气体密度与摩尔质量成正比。二氧化碳密度较大，宜从瓶底附近引入。","由空气的排出位置确定导管","集 重 长管通入CO₂ 空气从上部排出 向上排空气法 蓝箭头表示二氧化碳的流向","让二氧化碳从长管进入集气瓶下部，空气从上部短管排出。这里的向上是指空气排出的方向。"],
   ["C2022-天津-5","发动机中的氮气与尾气转化","列 车/燃油汽车 氮/NO 一/CO ! 分开看发动机和催化转化器","先查氮气为什么需要高温","氮键 N₂＋O₂在高温下可生成2NO","由空气中的氮元素可推得甲是氮气。氮分子中存在很强的三键，常温下难与氧气直接反应。","在催化转化器中追踪两种元素","氧 2CO 2CO₂ 失4e⁻ 2NO N₂ 得4e⁻ 4 两个碳各升两价，两个氮各降两价","转化器中CO把NO还原为N₂，自身变为CO₂。配平后再回查氮、碳和氧原子数。"],
   ["C2026-上海-4","硝普钠制备中碳酸钠的作用","路 杯/氧化后溶液 杯/pH＝8 杯水泡/煮沸 加纯碱 下一步 看加入何种离子，再看后续操作","将碳酸钠拆成两类离子","分 盐白/Na₂CO₃ 杯/2Na⁺/提供钠离子 杯/CO₃²⁻/与酸反应 阳离子 阴离子 既提供钠离子，又能调节溶液pH","目标产物是钠盐。碳酸钠除了提供Na⁺，还可中和氧化步骤所得溶液中的酸。","联系氧化时产生的铵盐","逆 铵/NH₄⁺ 氨/NH₃ 失去H⁺ 结合H⁺ 偏碱性有利于铵根向氨转化","铵根和氨之间存在平衡。调节至偏碱性可使氨的比例增大，便于后续去除。"],
   ["C2022-浙江（1月）-28","同质量的两份样品分别测什么","分 盐白/每份X/2.49_g 沉白/白色沉淀/4.66_g 块灰/固体H/0.56_g 实验Ⅰ 实验Ⅱ 两份样品的测定结果可折回同一份","由不溶沉淀和剩余固体求组分","计 沉白/BaSO₄ 硫/SO₄²⁻ 块灰/Fe 0.020_mol 1.92_g 0.56_g 硫酸钡中的钡来自外加试剂","4.66 g硫酸钡对应0.020 mol硫酸根。另一份样品给出0.56 g铁，即0.010 mol。","用差量找出第四种元素","衡 盐白/X 2.49−1.92−0.56 余氢0.01_g n(H)＝0.010_mol Fe、H、SO₄的物质的量之比为1∶1∶2","样品含三价铁，两个硫酸根共带四个单位负电荷，还需一个氢。质量和电荷两条线索都符合FeH(SO₄)₂。"],
   ["C2025-广东-1","传统技艺中的不锈钢针","列 笺/剪纸 石/石印章 字/木活字 针/针灸针 ! 先按材料分组，再找合金","从针灸针的材质追到铁基合金","路 针/不锈钢针 块灰/不锈钢 合蓝/铁、铬等 材质 组成 合金的判断依据是组成和金属特性","不锈钢是以铁为基础并含铬等元素的合金。针的形状和用途不能代替材料名称。","比较木材和纸的主要成分","合 链/纤维素 笺/纸 木/木材 主要成分 含有 链条表示高分子主链，省略结构细节","纸和木材都含有大量纤维素，石印章主要由矿物组成，这些材料与铁基合金不同。"],
   ["C2026-海南-1","八音乐器的发声材料","列 笛/竹笛 锣/铜锣 鼓/牛皮鼓 ! 从乐器名称找到主要的发声材料","沿铜锣追到金属成分","变 锣/铜锣 块铜/铜或铜合金 主体材料 - 金属单质及铜合金均属无机材料","铜锣的锣体用铜或铜合金制成，判断它属于无机材料时，无须确定铜的质量分数。","给竹和牛皮找出有机物依据","列 笛/竹笛/富含纤维素 鼓/牛皮鼓面/富含蛋白质 ! 竹材和牛皮的主要成分都是有机物","竹材富含纤维素，牛皮的主体含胶原蛋白。它们虽然都来自自然界，主要成分仍是有机物。"],
   ["C2023-重庆-5","一氧化氮收集与溶液转移","列 氮/NO 对红/O₂ 容/容量瓶 ! 查气体是否会与空气反应，再看转移工具","追踪一氧化氮遇空气后的变化","合 棕/2NO₂ 氮/2NO 对红/O₂ 反应物 反应物 2NO＋O₂＝2NO₂，分子图示种类","一氧化氮能与空气中的氧气反应，不能用排空气法收集。它难溶于水，可考虑排水收集。","沿玻璃棒找到溶液的落点","转 棒端贴壁，防止液滴飞溅或损失","定量转移时烧杯嘴靠住玻璃棒，将溶液沿棒引入容量瓶。棒的下端应在刻度线下方贴着瓶颈内壁。"],
   ["C2025-贵州-3","转移溶液与滴加液体的工具位置","列 容/容量瓶 滴/胶头滴管 管/试管 纸/pH试纸 ! 区分用于引流的棒和用于滴加的滴管","用玻璃棒引流时要贴壁","倾 玻璃棒为液流提供连续路径","烧杯嘴靠住玻璃棒，玻璃棒下端贴容量瓶颈内壁，使液体沿棒流入瓶中。","滴加时管口上方要留间隙","直 滴管竖直悬空 不伸入试管 不触及内壁 避免试管中的物质污染滴管","普通胶头滴管应竖直悬在试管口上方。它的用途是逐滴加入液体，与玻璃棒贴壁引流的操作不同。"],
   ["C2026-河南-3","把溶质定量转入容量瓶","列 杯/烧杯 容/100_mL容量瓶 ! 先看液流，再检查残留的溶质","检查烧杯嘴与棒端的两个接触点","倾 烧杯嘴、玻璃棒和瓶壁要连成一条液路","烧杯嘴与棒接触，棒伸入容量瓶，在刻度线以下贴壁。若直接倾倒，容易使部分溶液损失。","沿洗涤液追踪残留溶质","合 容/同一容量瓶 杯/原溶液 水/洗涤液 引流 合并 先转移，后洗涤，最后定容","用少量蒸馏水洗涤烧杯和玻璃棒，洗涤液也转入原容量瓶，才能使溶质的物质的量保持不变。"],
   ["C2023-浙江（6月）-4","决定铝能做门窗的性质","列 框/门窗框架 块灰/铝 对红/氧气 ! 先明确门窗长期使用需要什么性能","放大铝与空气的接触面","变 块灰/铝 钝/致密氧化膜 与氧反应 Al₂O₃ 表面膜阻碍铝继续被氧化","铝暴露在空气中会形成致密氧化膜，隔开内部金属和外界介质，使铝表现出较好的耐腐蚀性。","把反应性与实际性能联系起来","合 框/适于制门窗 钝/保护膜 块灰/铝合金 耐腐蚀 轻且强 密度和强度也要满足使用要求","还原性强可以说明铝容易失电子，却不能直接推出适合制门窗。要补上致密膜、耐腐蚀和力学性能等依据。"],
   ["C2024-黑吉辽-1","鎏金银盏的表层和基体","列 盏/鎏金银盏 硅/玻璃注 玉/白玉耳杯 罐/陶罐 ! 只比较材质，图中不复原器形","分清鎏金层和支撑器物的银","分 盏/银盏 块金/金 块银/银 表层 基体 两层都以金属为主","鎏金是表层工艺。银盏以银为基体，表面还有金，两者都属于金属材料。","比较其余三件器物","列 硅/玻璃/硅酸盐材料 玉/白玉/矿物 罐/陶/烧制材料 ! 三者以无机非金属材料为主","玻璃、白玉和陶器主要由无机非金属材料构成。按照主要成分分类时，银盏应单独归类。"],
   ["C2023-上海-11","月壤撞击处三价铁的来源","列 矿灰/月壤 块灰/铁 球灰/Fe²⁺ 球红/Fe³⁺ ! 不额外引入氧气，先问电子交给了谁","让一部分二价铁承担还原过程","氧 2Fe²⁺ 2Fe³⁺ 失2e⁻ Fe²⁺ Fe 得2e⁻ 2 两个铁各失一个电子，一个铁得两个电子","两个Fe²⁺升至＋3价时失去的电子，恰好可由另一个Fe²⁺得到，形成铁单质。","检查剩下的一个二价铁","分 盐黑/4FeO 块灰/Fe 盐黑/Fe₃O₄/含一个Fe²⁺ 还原 其余铁 4FeO→Fe＋Fe₃O₄","第四个Fe²⁺保持原价。Fe₃O₄中可看作含有一个二价铁和两个三价铁，铁和氧的原子数都守恒。"],
   ["C2022-上海-13","镁与稀氯化铵反应后的液相","合 杯水泡/反应混合物 块灰/Mg 杯/稀NH₄Cl 加入 加入 反应生成氨和氢气，也产生镁离子","生成的氨有一部分溶在水中","分 氨/NH₃ 气/气相 杯/液相/产生OH⁻ 逸出 溶解 NH₃＋H₂O⇌NH₄⁺＋OH⁻","生成的氨并非全部逸出。溶入水中的氨使氢氧根浓度上升，溶液中还有反应生成的镁离子。","看离子积能否超过溶度积","衡 沉白/Mg(OH)₂ Q＝c(Mg²⁺)c²(OH⁻) 若Q大于溶度积 可形成白色沉淀 生成沉淀有条件，不能断定一定出现","镁离子浓度一定时，氢氧根浓度增大，离子积随之增大。超过溶度积就有形成氢氧化镁沉淀的可能。"],
   ["C2022-江苏-8","闪电和人工合成氨都能固氮吗","列 雷/闪电 对蓝/N₂ 氨/NH₃ ! 先区分游离态氮与化合态氮","分别追踪两条固氮路径","分 对蓝/氮气 氮/NO/氮为＋2价 氨/NH₃/氮为−3价 闪电 合成 只追踪氮，省略其他反应物","闪电时氮气可与氧气生成一氧化氮，工业合成氨时氮气与氢气反应。两种产物都含化合态氮。","用自然固氮检查限定词","合 氮/2NO 对蓝/N₂ 对红/O₂ 放电 放电 固氮的产物不一定是氨","固氮的要点是把游离态氮转为化合态氮。放电生成一氧化氮就是一个反例。"],
   ["C2023-江苏-8","硝酸工业中两个容易跳过的环节","列 氨/氨 氮/一氧化氮 棕/二氧化氮 ! 哪种氮氧化物进入吸收过程","从原料氨逐步提高氮的价态","路 氨/NH₃/−3价 氮/NO/＋2价 棕/NO₂/＋4价 催化氧化 再氧化 先把难溶于水的一氧化氮氧化","工业制硝酸时，氨先催化氧化为NO，再与氧气反应形成NO₂。不能把NO直接溶于水制硝酸。","核对吸收产物的再利用","分 棕/3NO₂ 杯/2HNO₃ 氮/NO/可再氧化 与水反应 同时生成 3NO₂＋H₂O＝2HNO₃＋NO","二氧化氮与水反应生成硝酸和一氧化氮。吸收后产生的NO还能被氧化，再参与吸收。"],
   ["C2026-山东-5","从基准碳酸钠质量确定容量瓶规格","列 盐白/Na₂CO₃/1.0600_g 杯/目标浓度/0.0500_mol·L⁻¹ ! 从称量值的小数位数核查天平精度","先求溶液中溶质的物质的量","衡 秤/准确称量 M＝106_g·mol⁻¹ n＝1.0600÷106 n＝0.01000_mol 称量到0.0001_g，需要相应精度的天平","碳酸钠的摩尔质量按题给数据取106 g·mol⁻¹。整份样品都要转入容量瓶。","倒用浓度定义求总体积","换 盐白/Na₂CO₃ 杯/溶液体积 容/容量瓶 0.01000_mol n÷c＝0.200_L 200_mL 这是溶液的总体积，不是加水的体积","将0.01000 mol除以0.0500 mol·L⁻¹得0.200 L，据此选择200 mL容量瓶。"],
   ["C2023-浙江（6月）-5","定容时视线高低怎样改变浓度","列 眼/视线 容/容量瓶 ! 把瓶颈放大，注意离眼睛最近的刻度","沿俯视的视线向瓶内延长","读 俯 高处向下看 近侧刻度线 实际液面偏低 视线先经过刻度，再落到更低的液面","俯视时看到凹液面最低处与近侧刻度重合，实际上最低处尚未到达刻度线。","把实际液面换成体积偏差","衡 容/已停止加水 n不变 V实际＜V目标 c实际＞c目标 溶质的物质的量一定，c＝n／V","此时若停止加水，实际体积偏小。在转移没有损失溶质的前提下，配得溶液的浓度偏大。"],
   ["C2024-江苏-3","给铁钉镀锌前怎样配制碱液","列 钉/铁钉 广/NaOH固体 容/容量瓶 ! 从配液这一步核对仪器用途","先在烧杯里处理溶解放热","合 杯/温度上升 盐白/NaOH 水/水 溶解 溶剂 容量瓶不能用作溶解固体的容器","氢氧化钠溶于水时放出大量热，应在烧杯中溶解并搅拌。容量瓶是定容量器，不能直接在瓶内溶解固体。","温度恢复后再定量转移","路 杯/温热碱液 杯/室温碱液 容/容量瓶 冷却 转移后 定容要在规定温度附近进行","冷却至室温后再定量转移、洗涤和定容。若溶液尚热就定容，冷却后的实际体积会有偏差。"],
   ["C2024-天津-1","珐琅彩的颜色能决定材料类别吗","列 铃/青铜器 画/绢画 瓷白/陶瓷 瓷彩/珐琅彩 ! 器形仅示意，判断要回到题给原料","追踪珐琅彩的矿物颜料","路 矿蓝/矿物原料 色蓝/颜料 瓷彩/彩饰 磨制 烧成 丰富的颜色也能来自无机材料","题给颜料来自矿物，经烧制呈色。应依据原料和组成将它归为无机材料，不能凭颜色鲜艳断定有机。","与同样带颜色的绢画对照","列 画/绢画底材/蚕丝 瓷彩/珐琅彩/无机材料 ! 底材和着色层可能属于不同类别","绢画的绢是蚕丝织品，蚕丝的主要成分是蛋白质。两件器物应分别检查题目点名的部分。"],
   ["C2022-湖北-3","金殿鎏金层中金的存在形式","列 块金/金 汞/汞 块铜/铜质器物 ! 只分析传统工艺，汞蒸气有毒","在题述金汞漆中辨认两种金属","合 汞/金汞漆 块金/金 汞/汞 溶入 溶剂 题述过程利用金能溶于汞的性质","按题中简化模型，金分散在汞里形成金汞漆。仅凭金的分散状态改变，不能断言生成了新的金化合物。","分开追踪留在表面的金和离开的汞","分 汞/金汞漆 阳/金留在表面 气/汞蒸气 保留 挥发 金仍为单质，含汞工艺不可自行尝试","汞能挥发，器物表面留下金。按题述条件，金没有转化为其他化合物。汞蒸气有毒，切勿模仿。"],
   ["C2022-江苏-7","铸剑和润滑各需要什么性质","列 剑/青铜剑 炭/石墨 芯/单晶硅 ! 区分材料的真实性质与用途的直接依据","把铸造与使用对材料的要求分开","分 剑/青铜剑 焰黄/熔点较低 锤/硬度较大 铸造 使用 青铜的两项性质都以纯铜为参照","青铜比纯铜熔点低，便于熔化浇铸，硬度较大，又适合作兵器。分别核对制造和使用环节。","用石墨润滑检查因果关系","字层 相邻层易滑动 有利于减小摩擦 润滑的依据在层间，图中只示意相对滑动","石墨层间作用较弱，容易相对滑动，可作润滑剂。它确实能导电，但导电性并不能解释润滑作用。"],
   ["C2023-重庆-1","铜箔和氮化镓的组成","列 箔/高性能铜箔 片/氮化镓 粉/重组蛋白 ! 注意材料是金属本身还是含金属的化合物","沿形状改变追踪铜元素","变 块铜/铜 箔/铜箔 加工成薄片 - 外形改变，主体仍为金属铜","铜能被加工成箔，体现了延展性。铜箔即使很薄，主体仍是金属铜，属于金属材料。","检查含镓的半导体材料","合 片/氮化镓 球灰/镓元素 球蓝/氮元素 组成 组成 氮化镓是化合物，属于无机非金属材料","氮化镓含金属元素镓，却是无机化合物。仅凭元素名称中出现金属就选金属材料，会把两种情况混淆。"],
   ["C2024-甘肃-1","成语里的纸、沙、兵器与糖","列 笺/洛阳纸贵 砂/聚沙成塔 戈/金戈铁马 糖/甘之若饴 ! 将成语中的物件换成具体材料","先找有明确材质线索的兵器","变 戈/戈 块灰/金属材料 看兵器材质 - 金戈的金泛指金属，无须理解为黄金","金戈铁马描写金属兵器和披甲战马。判断材料时，抓住兵器和铠甲的常用材质即可。","再按成分核查其余三类物质","列 笺/纸/纤维素 砂/沙/常含二氧化硅 糖/饴/糖类 ! 含矿物不等于以金属为主","纸和饴糖的主要成分都是有机物。沙的常见成分是二氧化硅，属于无机非金属材料。"],
   ["C2023-上海-24","五水硫酸铜的碘量法换算","路 晶蓝/胆矾样品 杯溴/含碘溶液 定/滴定 加KI 标准液 取样a_g，标准液用量V_mL","以中间生成的碘接通两步反应","换 杯蓝/Cu²⁺ 碘/I₂ 杯/S₂O₃²⁻ 2_mol 1_mol 2_mol 铜离子与硫代硫酸根的物质的量相等","两份铜离子与碘离子反应，生成一份碘。滴定一份碘恰好消耗两份硫代硫酸根。","把滴定体积换成样品中胆矾质量","衡 晶蓝/CuSO₄·5H₂O V_mL＝V／1000_L n＝cV／1000_mol m＝250cV／1000_g 再除以样品质量a_g，得到质量分数","每摩尔胆矾含一摩尔铜离子。若碘被沉淀吸附而未参加滴定，测得的体积偏小，计算出的纯度也偏低。"],
   ["C2022-湖南-15","由硫酸钡称量结果求钡盐纯度","变 晶白/二水氯化钡/0.5000_g 沉白/硫酸钡/0.4660_g 加硫酸 称干燥固体 怎样判断钡离子已沉淀完全","取上层清液检查剩余的钡离子","滴 无无 稀硫酸 澄清上层液 观察是否又有浑浊 无新沉淀生成，才可认为沉淀完全","静置后取少量上层清液，再滴加沉淀剂。若又出现白色沉淀，说明还有钡离子未沉淀。","沿钡元素换算两种固体","换 沉白/BaSO₄ 球灰/Ba 晶白/二水氯化钡 0.4660_g 0.00200_mol 0.488_g 0.488÷0.5000＝97.6%","两种固体都含一个钡。用硫酸钡质量除以233，再乘二水氯化钡的摩尔质量244，得样品中纯品的质量。"],
   ["C2025-山东-4","配制约400毫升碱液怎样选量器","列 广/NaOH/1.6_g 杯/目标溶液/400_mL ! 题目要求浓度约为0.1_mol·L⁻¹","先核实配液属于粗配还是精配","衡 杯/粗配 1.6÷40＝0.040_mol 400_mL＝0.400_L c约为0.1_mol·L⁻¹ 要求近似浓度，可用量筒量取液体","题目给出约数，用量筒量取所需液体即可满足粗配要求。应在烧杯中溶解氢氧化钠。","比较多条刻度与单条刻度","列 筒/量筒/有多条刻度 容/500_mL容量瓶/只有一条标线 ! 单标线容量瓶不能直接定容至400_mL","500 mL容量瓶只有一条表示500 mL的标线，不能按瓶身高度估出准确的400 mL。"],
   ["C2025-上海-9","碳酸丙烯酯两条路线的原子去向","列 氧/二氧化碳 警/光气 杯/碳酸丙烯酯 ! 先比较原料，再追踪氯元素","沿二氧化碳加成路线核对原子","合 杯/C₄H₆O₃ 氧/CO₂ 杯/C₃H₆O 二氧化碳 环氧丙烷 理想加成反应中，原料原子全部进入产物","把两种反应物的分子式相加，恰好是目标产物的分子式。这条理想路线能利用二氧化碳，原子利用率高。","追踪另一条路线的氯元素","分 警/含氯原料 杯/主产物/不含氯 酸/副产物HCl 碳去向 氯去向 仅比较物料去向，光气具有剧毒","目标产物不含氯，题给取代路线还会产生氯化氢。二氧化碳路线避免使用剧毒光气，也减少这类副产物。"],
   ["C2023-山东-1","齐鲁器物中刀币的材料","列 玉/泰山墨玉 罐/龙山黑陶 币/齐国刀币 硅/淄博琉璃 ! 只示意材质，不依据颜色归类","确认刀币基体的材料","变 币/刀币 块铜/青铜 主要材质 铜合金 青铜属于金属材料","刀币以青铜为主。青铜是铜与锡等元素形成的合金，应归为金属材料。","给其余三件器物找共同点","列 玉/墨玉/矿物 罐/黑陶/陶器 硅/琉璃/玻璃质材料 ! 其余三者均以无机非金属材料为主","墨玉、黑陶和琉璃的主要成分都属于硅酸盐类。颜色和外形差异不妨碍它们按主要成分归入同一组。"],
   ["C2024-北京-6","配制氯化钾溶液时的最后一厘米","列 容/容量瓶 水/蒸馏水 滴/胶头滴管 ! 先找液面和瓶颈刻度线之间的距离","接近刻度线时减慢加水速度","加 逐滴加入，给观察液面留出时间","液面离刻度线约1～2 cm时，改用胶头滴管加水。继续直接倾倒容易超过标线。","确定停止滴加的时机","读 平 视线水平 瓶颈刻度线 最低处相切 超过刻度后，取出一部分溶液会损失溶质","平视凹液面最低处，使它与刻度线相切。若不慎加水过量，不能吸出部分溶液补救，应重新配制。"],
   ["C2022-广东-1","文字载体中哪一种用到了合金","列 骨/兽骨 铃/青铜器 笺/纸 屏/液晶屏 ! 只比较载体的主要材料","拆开青铜器的材料组成","合 铃/青铜器 块铜/铜 块银/锡等元素 主体 合金化 铜和锡等组成铜合金","青铜以铜为主，常加入锡等元素。按材料类别判断，铸有文字的青铜器主要由合金制成。","区分主体材料与局部成分","列 笺/纸/纤维素 骨/骨/含钙盐和蛋白质 屏/液晶屏/多种材料 ! 含有金属元素不代表主体是合金","钙盐中的钙以离子形式存在。液晶屏中即使有少量金属导线，也不能据此把整个屏幕归为合金。"],
   ["C2025-上海-38","赭红色颜料和铁的氧化物","列 色红/赭红色颜料 矿红/含铁矿物 ! 用物质类别和颜色逐步缩小范围","先检查化学式中氧和硫的元素符号","列 盐黑/FeS/硫化物 盐黑/Fe₃O₄/氧化物 盐红/Fe₂O₃/氧化物 ! 只含铁和氧的两种物质再比颜色","典型的铁红颜料属于氧化物。先把含硫的化合物和含氧的化合物分开，不能只看到铁就作判断。","对比两种氧化物的粉末颜色","分 球灰/铁元素 色黑/Fe₃O₄/黑色 色红/Fe₂O₃/红棕色 混合价 ＋3价 与赭红色相符的是红棕色的氧化铁","四氧化三铁的粉末呈黑色，三氧化二铁的粉末呈红棕色，可用作铁红颜料。"],
   ["C2022-浙江（1月）-27","结晶硝酸铝热分解的两条守恒线","分 晶白/晶体/7.50_g 盐白/Al₂O₃/1.02_g 水/气态水/3.06_g 铝去向 部分氢 气体中还有硝酸、二氧化氮和氧气","从氧化铝反推水合物的摩尔质量","换 盐白/Al₂O₃ 晶白/水合物 秤/摩尔质量 0.0100_mol 0.0200_mol 375_g·mol⁻¹ (375−213)÷18＝9","每摩尔氧化铝对应两摩尔原晶体。总质量除以物质的量得摩尔质量375 g·mol⁻¹，扣除无水盐后得九个结晶水。","剩余的氢先分给硝酸，再分配氮","计 杯/HNO₃ 棕/NO₂ 对红/O₂ 0.020_mol 0.040_mol 0.010_mol 生成4份NO₂对应1份O₂","结晶水有0.180 mol，气态水只有0.170 mol，余氢对应0.020 mol硝酸。其余氮生成NO₂，按电子守恒求氧气。"],
   ["C2022-浙江（6月）-27","石灰窑中两路二氧化碳的来源","合 炉/石灰窑 石/石灰石/100_kg 炭/焦炭/利用率50% 分解 燃烧 有效供热量等于碳酸钙分解吸收的热量","按有效热值求焦炭的用量","衡 石/90_kg碳酸钙 分解900_mol 需热1.62×10⁵_kJ 每克有效供热15_kJ 1.62×10⁵÷15＝10800_g","100 kg石灰石中含90 kg碳酸钙。焦炭每克有效供热30×50%＝15 kJ，需要10.8 kg。","把焦炭也计入碳元素来源","比 石灰石 900 焦炭 900 900_mol 900_mol 两路CO₂合计1800_mol，再乘40%","10.8 kg纯焦炭含900 mol碳。燃烧与石灰石分解各放出900 mol二氧化碳，合计后再乘题给转化比例。"],
   ["C2026-上海-6","煮沸除杂时哪种物质进入气相","列 铵/NH₄⁺ 杯/pH＝8 杯水泡/煮沸 ! 区分水中的离子与可挥发的分子","先看铵根在偏碱性溶液中的去向","变 铵/NH₄⁺ 氨/NH₃ 与OH⁻作用 平衡转移 NH₄⁺＋OH⁻⇌NH₃＋H₂O","调高pH有利于铵根转化为氨。升温时氨在水中的溶解度降低，氨分子可以随气流离开。","从挥发性比较气相与液相","分 杯水泡/煮沸 氨/氨/易挥发 杯/硝酸钠等/难挥发 气相 液相 这里只比较题给的几种溶质","煮沸能赶走氨，硝酸钠、硝酸钾等难挥发的盐留在溶液中。持续除去氨还会推动平衡向生成氨的方向移动。"],
   ["C2025-上海-34","用碘酸钾滴定锗时的颜色信号","列 量/KIO₃标准液 锥/含锗待测液 杯/淀粉指示剂 ! 先看锗的氧化过程，再找淀粉显色条件","主反应先把碘酸根转成碘离子","氧 3Ge(Ⅱ) 3Ge(Ⅳ) 失6e⁻ IO₃⁻ I⁻ 得6e⁻ 6 大部分滴定过程中，碘以碘离子形式生成","二价锗尚未耗尽时，碘酸根主要把二价锗氧化，生成碘离子。碘离子本身不会使淀粉溶液变蓝。","二价锗耗尽后观察第一滴过量的标准液","变 锥/无色 锥天/浅蓝色 生成少量碘 淀粉显色 浅蓝色出现并在半分钟内不褪去","在酸性条件下，刚过量的碘酸根与已生成的碘离子反应产生碘。淀粉显浅蓝色并保持半分钟，指示终点。"],
   ["C2025-上海-35","含锗溶液滴定前为何要隔绝空气","列 锥/二价锗溶液 塞正/橡胶塞 对红/空气中的氧气 ! 两种氧化剂会不会消耗同一种待测物","沿两条路径追踪二价锗","分 杯/Ge(Ⅱ) 量/碘酸钾/计入读数 对红/空气中氧气/不计入读数 滴定 提前氧化 只统计滴定剂所消耗的二价锗","测定依据是碘酸钾的消耗量。若空气中的氧气先氧化一部分二价锗，这部分不会再消耗碘酸钾。","从剩余量推断误差方向","衡 定/滴定 剩余二价锗减少 标准液体积偏小 测得锗含量偏低 加塞是为了尽量减少与空气接触","二价锗提前损失，达到终点所需的标准液体积就会减小。按体积换算得到的含量偏低。"],
   ["C2025-上海-36","把碘酸钾用量换算成锗的质量","列 雾/样品/m_g 量/标准液/c_mol·L⁻¹ 定/用量/V_mL ! 先按价态变化寻找两种物质的量之比","用每个锗原子失去的两个电子配平","量 杯/IO₃⁻ 1 球灰/Ge(Ⅱ) 3 得6e⁻ 共失6e⁻ 消耗1_mol碘酸根对应3_mol锗","碘由＋5价降到−1价，二价锗升到＋4价。一个碘酸根需要的六个电子由三个二价锗提供。","把毫升换成升后再计算","换 量/KIO₃ 球灰/Ge 秤/锗的质量 cV／1000_mol 3cV／1000_mol 219cV／1000_g w＝219cV／(1000m)","锗的摩尔质量为73 g·mol⁻¹。将锗的质量除以粉末总质量m g，若要用百分数表示，再把比值换成百分率。"],
   ["C2026-上海-3","硝普钠结晶前的连续操作","列 杯/混合溶液 晶红/硝普钠晶体 ! 题中硝普钠易溶，溶解度受温度影响较小","先让溶解度较小的杂盐析出","路 杯/混合溶液 蒸/减少水量 沉白/析出杂盐 浓缩 达饱和 先考虑怎样减少溶剂的量","目标盐易溶且溶解度随温度变化较小，单靠降温不利于结晶。可先蒸发浓缩，让较难溶的杂盐先析出。","分清趁热过滤后该保留哪一部分","分 滤/趁热过滤 盐白/杂盐 杯/含目标物 滤渣 滤液 图示先除杂的阶段","在先除杂的阶段趁热过滤，尽量让目标物留在滤液中。之后再从滤液中获得硝普钠晶体。"],
   ["C2024-天津-7","含铅汞废液加水后什么量不变","列 杯/含重金属废液 水/水 废/专用废液容器 ! 先核算铅、汞元素的总量","比较稀释时体积和溶质的量","衡 杯/只加水 溶液体积增大 离子浓度降低 铅和汞总量不变 稀释没有移走污染物","在不发生其他反应时，加水使溶液体积增大，浓度随之降低。原有铅、汞元素仍留在溶液中。","沿去向检查污染物是否得到处理","路 杯/废液 废/专用容器 警/专业处置 分类收集 交由 含重金属废液不得直接排入下水道","稀释不能代替处理。含重金属废液应分类收集、标识，交给有相应处置资质的机构。"],
   ["C2026-陕晋青宁-1","煤制甲醇与晒盐的变化本质","列 炭/煤 塔/石油分馏 风/风力发电 晶白/晒盐 ! 从各过程的直接产物入手","在煤制甲醇的途中寻找新物质","路 炭/煤 气/合成气 醇/CH₃OH 气化 合成 原料中的碳进入甲醇分子","煤经气化得到以一氧化碳和氢气等为主要成分的合成气，再合成甲醇。过程中有新物质生成。","检查结晶是否改变物质种类","分 杯/盐湖卤水 水/水蒸气 晶白/盐晶体 蒸发 析出 只追踪溶剂和溶质的物态","晒盐通过蒸发水分使盐结晶，石油分馏利用各组分沸点不同。按题意，这两种分离过程均以物理变化为主。"],
   ["C2025-贵州-6","两种氮氧化物的体积与原子数","列 棕/NO₂ 双/N₂O₄ ! 题给标准状况和11.2_L，先确认物态","在同样一个分子的范围内数原子","量 棕/NO₂ 1 双/N₂O₄ 1 3个原子 6个原子 标准状况下不能直接套用气体摩尔体积","标准状况下该体系不能简单按理想气体计算。即使只数分子，NO₂和N₂O₄中原子个数也不同。","用聚合配对检查总数","量 棕/2NO₂ 2 双/N₂O₄ 1 共6个原子 共6个原子 分子总数变化，氮氧原子总数不变","两个NO₂分子可结合成一个N₂O₄分子。只给体积而不给组成，不能把全部分子都按每个三个原子来算。"],
   ["C2026-贵州-12","磷废渣焙烧后镁和钙的两条去路","路 矿灰/磷废渣 炉/600_℃ 杯/氯化铵溶液 焙烧 浸取 从浮选阶段回看焙烧的目的","倒看滤渣中还要分出的碳酸钙","分 滤/过滤后滤渣 盐白/CaCO₃ 晶白/含磷组分 浮选 浮选 碳酸钙应在焙烧时尽量保留","浮选阶段还要回收碳酸钙，说明焙烧的目的不能是把钙、镁的碳酸盐全部分解。","再追踪镁从固体进入溶液的过程","路 盐白/MgCO₃ 盐白/MgO 杯/Mg²⁺ 焙烧 浸取 焙烧温度有利于选择性分解碳酸镁","碳酸镁较易受热分解，生成氧化镁和二氧化碳。氧化镁与氯化铵溶液反应，镁进入滤液。"],
   ["C2024-安徽-6","氮循环中两种氧化物的共同点","路 气/X 气/Y 对蓝/N₂ 还原 还原 标准状况下X和Y混合气体共2.24_L","沿还原方向降低氮的平均价态","路 氮/NO/＋2价 笑/N₂O/平均＋1价 对蓝/N₂/0价 还原 还原 每个NO和N₂O分子都只有一个氧原子","由亚硝酸盐逐步还原到氮气，推得X、Y分别为NO和N₂O。它们的氮原子数不同，氧原子数却相同。","从混合气体的总量直接求氧原子数","衡 球红/氧原子 2.24÷22.4＝0.100 n(混合气)＝0.100_mol n(O)＝0.100_mol 共有0.100Nₐ个氧原子","两种气体每摩尔都含一摩尔氧原子，因此氧原子的物质的量等于两种气体物质的量之和，无需知道混合比例。"],
   ["C2025-浙江（1月）-10","粗盐除杂时碳酸钠为什么要后加","列 杯/粗盐溶液 瓶/BaCl₂ 瓶/Na₂CO₃ ! 先列原有杂质，再查除杂时新引入的离子","钡盐过量后还有哪些离子要除","合 沉白/两种碳酸盐 杯/Ca²⁺/原有 杯/Ba²⁺/过量引入 加CO₃²⁻ 加CO₃²⁻ 碳酸钠须在氯化钡之后加入","氯化钡除硫酸根时要稍过量。后加碳酸钠，可以同时沉淀原有的钙离子和新引入的过量钡离子。","为什么不能先加盐酸","路 沉白/混合悬浊液 滤/过滤 杯/滤液 先分离 保留 先除去沉淀，再除多余的碱和碳酸根","若在过滤前加入盐酸，已生成的部分沉淀会重新溶解。应先过滤，再用盐酸处理滤液。"],
   ["C2025-广东-13","三氧化硫的分子形状与氧化性","列 三/SO₃ 乙/乙烯 炭/石墨 ! 先问题给的结构信息究竟能推出什么","画出三氧化硫中硫氧的成键方向","角 平面三角形只说明原子在空间中的排列","硫原子周围有三个成键方向，中心原子没有孤电子对，分子呈平面三角形。几何构型不能单独确定氧化性。","判断氧化性还要看得电子能力","迁 三/SO₃/硫为＋6价 二/SO₂/硫为＋4价 仅示价态变化 得 2 高价硫被还原的一个可能方向","判断氧化性要考虑化合价、反应对象及条件。若硫由＋6价降到＋4价，每个硫原子得到两个电子。"],
   ["C2024-广西-3","饱和食盐水中析盐后的分离","变 杯/饱和食盐水 晶白/NaCl晶体 通入HCl 按题意析盐 目标是回收已经析出的固体","看清析盐后的物态","列 沉白/固液混合物 盐白/晶体 杯/母液 ! 氯离子浓度升高，有利于氯化钠析出","溶液中已有固态氯化钠，分离任务是使晶体与母液分开，应选择固液分离操作。","分别沿滤渣和滤液追踪去向","分 滤/过滤 晶白/氯化钠 杯/母液 滤纸截留 通过滤纸 这一步保留的是滤纸上的晶体","普通漏斗内放滤纸，沿玻璃棒引流。液体透过滤纸，所需氯化钠晶体留在滤纸上。"],
   ["C2025-上海-10","钨丝在灯泡中的两项工作条件","列 块灰/金属钨 丝/白炽灯 ! 从加工成丝和通电工作两个阶段思考","从电流和温度分析工作要求","分 丝/钨丝 块灰/能通过电流 焰黄/高温不熔断 导电性 熔点高 电流通过灯丝，灯丝发热至白炽状态","灯丝要有导电性，电流通过时因电阻发热。白炽状态温度很高，还要求材料的熔点很高。","把制造条件单独列出来","路 块灰/钨 簧/丝状构件 丝/灯丝 加工 装配 题图选项不全，按不同阶段核实性质","能加工成细丝涉及延展性和加工条件。导电与高熔点则直接对应灯丝的工作要求，作答时应看题目限定。"],
   ["C2025-广西-5","氯化钴的离子键能决定溶解性吗","列 晶蓝/无水氯化钴 水/水 ! 找出溶解过程中相互作用的变化","既要考虑拆开晶格又要考虑水合","分 晶蓝/CoCl₂ 粒蓝/克服离子作用 水/离子与水作用 晶格 水合 仅凭离子键存在，不能判断是否易溶","离子晶体溶入水时既有晶格解离，又有离子水合。还须考虑混合对熵的影响，不能只看有没有离子键。","找另一种含离子键的盐作比较","列 杯粉/氯化钴/常见稀水溶液 沉白/硫酸钡/难溶于水 ! 两种盐的晶体中都含有离子键","硫酸钡和氯化钴都是离子化合物，水中溶解性却相差很大。这个反例足以说明给出的理由不充分。"],
   ["C2022-上海-1","短道速滑冰刀钢与生铁的比较","列 冰/冰刀 块灰/纯铁 合黑/生铁 ! 把每个性质的比较对象先标出来","先以纯铁为比较对象","分 冰/常用冰刀钢 锤/硬度较大 焰黄/熔点较低 抗划伤 看熔化 两项性质的变化方向不同","常见冰刀钢比纯铁硬，能抵抗磨损。加入碳等合金元素后，熔化温度通常较纯铁低。","换成生铁后看含碳量","列 冰/常用冰刀钢/含碳量较低 块灰/生铁/含碳量较高 ! 生铁较脆，普通钢的塑性通常较好","钢与生铁的含碳量有区别。比较冰刀钢和生铁时，不能把相对纯铁的结论直接搬过来。"],
   ["C2022-海南-2","古法提纯铜绿中的水飞","列 水/水洗 磨/细研 蒸/熬干 ! 细研之后为什么还要加水","观察粗细颗粒在水中的沉降差别","飞 只示意同一段时间内的沉降差别","细研后加水，较粗或较重的颗粒先沉降，细粒可随上层悬浊液分出。水飞利用了沉降速度的差别。","用分离对象识别是否涉及萃取","列 沉绿/水飞/固体颗粒与水 萃水靛/液液萃取/两种不互溶液体 ! 颜色只用来区分相，水飞没有萃取剂","液液萃取利用溶质在两种不互溶液体中的溶解度差异。古法所述水洗、细研和熬干分别对应洗涤、粉碎和蒸发。"],
   ["C2025-海南-1","从发电装置追到一次能源","列 炉/火电 芯/光伏发电 坝/水力发电 风/风力发电 ! 先别看输出的电，追溯输入的能量","把三种可再生来源放在一起","列 芯/光伏/太阳能 坝/水电/水能 风/风电/风能 ! 三者利用的自然能源能够持续补充","光伏、水力和风力发电分别利用太阳能、水能和风能，题中把它们归入绿电。","再看常规燃煤火电","路 炭/煤 炉/燃烧 氧/CO₂ 供热 排放 这里只讨论题中的常规化石燃料火电","常规燃煤火电消耗化石燃料，燃烧放出二氧化碳。判断依据是能源来源及转化过程。"],
   ["C2025-天津-1","从海水中的溴离子到液溴","列 杯/海水 对绿/氯气 瓶溴/液溴 ! 发生氧化反应后，溴处在哪一相","先检查氯气能否氧化溴离子","氧 2Br⁻ Br₂ 失2e⁻ Cl₂ 2Cl⁻ 得2e⁻ 2 氧化还原反应只说明生成了溴单质","氯气的氧化性比溴强，能将海水中的溴离子氧化成溴单质。但海水中的溴离子含量低。","区分稀溶液与分离出的液溴","路 杯/海水 杯淡/稀溴水 瓶溴/液溴 氧化 富集分离 省略富集、提纯的具体工序","氧化后首先得到稀的含溴溶液，要得到液溴还需富集和分离。不能把生成单质与得到纯净产品等同。"],
   ["C2023-上海-3","青铜器浇铸前的熔化步骤","列 块铜/纯铜 合铜/青铜 铃/青铜器 ! 浇铸需要材料先变成什么状态","顺着填满铸型的过程看状态变化","路 块铜/金属原料 铸/熔体入模 铃/成形器物 熔化 冷却 先得到能流动的熔体，才能填满铸型","浇铸依靠液态金属流入铸型，冷却后定形。首先应考察金属能否较容易地熔化。","找出影响熔化难易的性质","变 块铜/纯铜 合铜/常用青铜 加入锡等 熔点通常降低 密度、硬度不能直接解释熔化难易","常用青铜的熔点低于纯铜，因而较容易得到可供浇铸的熔体。硬度主要影响器物成形后的使用性能。"],
   ["C2025-天津-6","用酸度计能否分辨两种盐溶液","列 杯/KCl溶液 测/酸度计 杯/NaNO₃溶液 ! 想清楚仪器直接测量的物理量","沿盐的组成寻找明显水解的离子","列 杯/K⁺、Cl⁻/水解不明显 杯/Na⁺、NO₃⁻/水解不明显 ! 两种盐都是强酸强碱盐","氯化钾、硝酸钠溶于水后，各离子均无明显水解。相同条件下两种溶液都接近中性。","将样品组成与仪器输出对照","合 测/pH接近 杯/KCl溶液 杯/NaNO₃溶液 测量 测量 两个样品可能给出相近的读数","酸度计测量pH，无法直接辨认钾、钠或阴离子的种类。缺少稳定的读数差异，不能可靠鉴别。"],
   ["C2025-安徽-1","生石灰在食品包装里消耗什么","列 包/食品包装 盐白/生石灰 水/水分 对红/氧气 ! 分开考虑干燥和脱氧的要求","把生石灰与水的反应写出来","合 盐白/Ca(OH)₂ 盐白/CaO 水/H₂O 反应物 反应物 CaO＋H₂O＝Ca(OH)₂","氧化钙与水反应生成氢氧化钙。水被消耗，这说明生石灰可用于干燥。","逐一核对两种需要除去的物质","列 水/水分/可被消耗 对红/氧气/此反应不消耗 ! 不能从吸水性推出脱氧作用","包装脱氧要求降低氧气含量。生石灰吸收水分的反应中没有氧气参与，不能据此把它当作脱氧剂。"],
   ["C2025-江西-1","铁锅可能补铁与药物能否替代","列 锅/铁锅 药/补铁药物 ! 先判断可能性，再检查有没有剂量证据","沿烹饪过程追踪铁元素","变 锅/铁锅 杯/食物汤汁 烹饪条件影响 可能有少量铁 铁的迁移量受食材、酸度和时间等影响","使用铁锅烹饪，食物中可能增加少量铁。能否达到治疗所需的剂量，还要看实际摄入量和吸收情况。","区分存在某种元素和具有治疗效果","列 锅/烹饪/补充量不确定 药/药物/剂量有要求 ! 不能用铁锅烹饪替代规范治疗","给出铁元素的来源，不能证明其摄入量足够。食品宣传中的数量、成分和功效也要分别核实。"],
   ["C2024-甘肃-6","海带灼烧时的容器与支承","列 带/海带 坩/坩埚 杯/烧杯 ! 先判断要加热的是固体还是溶液","检查三脚架上支撑坩埚的部件","坩架 只示意支承关系，省略坩埚盖","海带要高温灼烧，应盛在耐高温的坩埚中。三脚架上放泥三角，利用中间的空隙稳住坩埚。","把不同实验的仪器按用途分开","列 架/泥三角/支承坩埚 量/酸式滴定管/量取稀盐酸 容/容量瓶/配液定容 ! 烧杯加热用的网不能照搬到灼烧装置","检查仪器用途是否与操作匹配。量取15.00 mL稀盐酸要看读数精度，灼烧则要看容器和支承装置。"],
   ["C2022-广东-4","氯化钡除杂后还需哪些试剂","列 杯/粗盐水 瓶/BaCl₂ 沉白/BaSO₄ ! 除去硫酸根后，别忘了过量的钡离子","按沉淀类型分配除杂试剂","分 杯/待除金属离子 沉白/Mg(OH)₂ 沉白/钙、钡碳酸盐 加NaOH 加纯碱 镁用氢氧根除去，钙和钡用碳酸根除去","氢氧化钠能除去镁离子，碳酸钠除去钙离子和过量的钡离子。两种试剂引入的阳离子都是Na⁺。","过滤后检查酸化多带入的离子","路 滤/过滤 杯/滤液 杯/氯化钠溶液 去沉淀 加盐酸 盐酸除过量的OH⁻和CO₃²⁻","滤去沉淀后，用盐酸除去剩余的氢氧根和碳酸根。盐酸带入的氯离子本就是目标盐的组成离子。"],
   ["C2023-河北-1","从含泥沙的食盐中取回盐晶体","列 盐白/粗食盐 水/水 晶白/精盐 ! 看准需要收集的是盐还是水","先把食盐和不溶物分开","路 盐白/粗食盐 杯/加水溶解 滤/过滤 溶解 分离 食盐进入滤液，不溶颗粒留在滤纸上","让食盐先进入水中，过滤除去不溶杂质。此时应保留含有氯化钠的滤液。","比较蒸发和蒸馏收集什么","分 杯/滤液 晶白/收集盐晶体 水/收集馏出液 蒸发 蒸馏 目标是盐晶体，无须冷凝回收水","要取回食盐，可通过蒸发使晶体析出。若要收集水才需把蒸气导出、冷凝并接收。"],
   ["C2026-上海-8","硝普钠热失重的质量分数","列 晶红/含水晶体 秤/失重12% 盐红/无水物 ! 假设失重都来自结晶水且已完全脱水","用失重前的总质量作分母","差 每摩尔水合物中各部分的质量 无水盐 结晶水 262_g 18n_g 0.88 余下88%，失去12%","设每个化学式单位含n个结晶水。每摩尔原晶体的质量是(262＋18n) g，失去的水是18n g。","用水和无水物的质量比求整数","衡 水/失去的水 18n／262≈12／88 n≈1.98 取最接近的整数2 36÷298≈12.1%，与题给数据相符","由水和剩余固体的质量比解出n约为1.98，取2。代回检查失重率，同时留意粗产品和测量精度带来的误差。"],
   ["C2026-上海-23","液态储氢材料和氨放氢后的分离","列 瓶/液态储氢材料 氨/氨 对白/氢气 ! 仅比较储运和放氢后的分离","按氨分解的产物判断分离对象","分 氨/2NH₃ 对白/3H₂ 对蓝/N₂ 气体 气体 常温常压下两种产物都是气体","氨分解得到氢气和氮气，需要进一步分离两种气体。氨若要以液态储运，还要考虑加压或降温。","再检查另一种载体能否保持液态","分 瓶/液态载体 对白/H₂ 杯/脱氢后载体 气相 若为液相 比较温度和压强时须以题给条件为准","若有机载体在储运条件下为液体，且放氢后仍为液体，便于储运，也容易进行气液分离。反应条件另看题给数据。"],
   ["C2023-上海-16","两份不同物质的量的气体怎样比密度","列 二/1_mol_SO₂ 对红/2_mol_O₂ ! 常温常压下比较的是密度，不是总质量","同温同压先取等体积比较","量 二/SO₂ 1 对红/O₂ 1 每摩尔64_g 每摩尔32_g 同温同压下，等体积气体的分子数相等","在相同温度和压强下，两种气体的摩尔体积近似相同。可各取一摩尔气体，用质量比求密度比。","用摩尔质量比抵消相同的摩尔体积","比 SO₂ 64 O₂ 32 64 32 密度之比约为64∶32＝2∶1","密度等于摩尔质量除以摩尔体积。给出的一摩尔和两摩尔只影响气体的总量，不改变各自的密度。"],
   ["C2024-上海-6","石灰乳除镁后新增了多少钙","列 杯/10_L粗盐水 瓶/石灰乳 瓶/碳酸钠溶液 ! 只看方案三，跟踪镁和钙的物质的量","每沉淀一份镁就引入一份钙","换 杯/MgCl₂ 盐白/CaO 杯/新增Ca²⁺ 3.8÷95_mol 0.040_mol 0.040_mol 每摩尔CaO可提供两摩尔OH⁻","10 L中含3.8 g氯化镁。每摩尔镁离子需要两摩尔氢氧根，恰好对应一摩尔氧化钙，同时带入一摩尔钙。","除钙时把原有和新增两项相加","比 原有钙 10 新增钙 4 0.100_mol 0.040_mol 理论上需0.140_mol碳酸钠","原有氯化钙的物质的量为11.1÷111＝0.100 mol。加上除镁引入的0.040 mol钙，共需等量的碳酸根。"],
   ["C2026-上海-21","理论储氢密度中的分母","列 杯/1_mol_GBL/86_g 对白/最多吸收/2_mol_H₂ ! 按题目的定义，先确定比较基准","用一摩尔材料换算最多吸收的氢气","量 杯/GBL 1 对白/H₂ 2 86_g 4_g 每摩尔氢气按2_g计算","每摩尔GBL最多吸收两摩尔氢气。两摩尔氢气的质量为2×2＝4 g，分子中有两个氢原子已经计入摩尔质量。","回到吸氢前材料的质量","衡 杯/原储氢材料 储氢质量4_g 原材料质量86_g 4÷86≈0.04651 用百分数表示，保留两位小数为4.65%","题设分母为吸氢前材料的质量86 g。若将材料和氢气质量相加，就改变了题目定义的比较基准。"],
   ["C2026-上海-36","量子点直径与发光颜色","列 球灰/量子点 球蓝/发蓝光 球红/发红光 ! 根据题给变化方向比较直径","把直径和发光波长的变化方向配对","光点 同一空间范围内比较波长，大小均为示意","按题给规律，直径越小，发光越偏蓝。蓝光的波长比红光短，图中同一段距离里蓝色波形更密。","在候选直径轴上确定偏蓝的一端","刻 给定直径中最小的是2_nm","从大直径向小直径读，发光越来越偏蓝。这里只能在题给直径中比较，不能据此推出所有材料发蓝光的固定尺寸。"]
 ]
 for(const [key,topic,start,a,one,first,b,two,second] of entries){
   examFigure(key,topic,i=>drawPlate(i===0?start:i===1?one:two,i===0?topic:i===1?a:b),[[a,first],[b,second]],254)
 }
})()
