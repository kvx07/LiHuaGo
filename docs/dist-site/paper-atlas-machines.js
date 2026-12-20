'use strict'
;
// paper-atlas-machines.js
'use strict'
// Physics exam teaching diagrams. Each named question is interpreted on its own.
// Pixel props describe the apparatus. Point locations and annotated quantities
// are drawn continuously, with one coordinate transform per experiment.
;(() => {
  'use strict'
  const {ink,edge,gray,line,light,ivory,white,pine,teal,mint,fog,ice,blue,sea,brick,orange,rust,peach,warm,honey,sun,plum,lilac,
    pal,rep,p,l,o,ellipse,g,f,crisp,group,tint,r,dot,bulb,t,label,tag,dash,arrow,vec,dim,brace,grid,axis,curve,xy,arc,arcArrow,hatch,pixels,tile,ball,panel,shelf}=islandInk
  const {cloud,coast,fir,pier,rail,wheel,cart,auto,crate,walker,spring,pulley,belt}=inkMachines
  const {sky,globe,orbiter}=inkSky
  const fmt=n=>String(+n.toFixed(3)).replace('-','−')
  const signed=n=>(n>0?'+':'')+fmt(n)
  const legend=(y,s,c=ink)=>t(180,y,s,c,14)
  const star=(x,y,s,c=white,size=14,anchor='middle')=>label(x,y,s,c,size,anchor,'#112e3e')
  const pale='#96efdb',cold='#a7def8'
  const bright=(x,y,c=teal,s=4)=>o(x,y,s,c,white,1.2)
  function winch(x,y,k=1){
    return g(x,y,crisp(panel(-20,-14,40,28,'slate')+panel(-15,-11,30,20,'ochre')+
      r(-13,-6,26,3,honey)+r(-12,0,24,4,brick)+r(-3,-10,6,19,edge)+
      rep(2,j=>panel(-19+j*32,-9,6,19,'azure'))),0,k)
  }


  // Joint positions, in sprite pixels. The head and limbs can be articulated
  // independently of the displacement of the athlete's reference point.
  function athlete(x,y,k=2,pose='run',angle=0){
    const joints={
      run:[[5,-29],[3,-23],[0,-13],[-4,-23],[-7,-17],[8,-17],[13,-22],[-5,-6],[-13,-10],[9,-12],[6,-2]],
      climb:[[1,-28],[0,-22],[0,-13],[-7,-20],[-7,-27],[6,-27],[9,-33],[-7,-12],[-6,-5],[7,-8],[5,-2]],
      dive:[[1,-30],[0,-23],[4,-14],[-4,-31],[-2,-38],[5,-30],[1,-38],[1,-7],[-3,-1],[9,-8],[12,-2]],
      turn:[[0,-29],[0,-22],[2,-13],[-7,-23],[-10,-28],[7,-21],[4,-16],[10,-13],[11,-6],[-5,-9],[-11,-13]],
      stand:[[0,-30],[0,-24],[0,-14],[-4,-17],[-5,-12],[5,-17],[4,-12],[-3,-8],[-3,-2],[3,-8],[4,-2]],
    }
    const [head,s,h,...limbs]=Array.isArray(pose)?pose:joints[pose]
    const skin='#f6bc83',shirt='#3189aa',navy='#184e67',shoe='#e98746'
    const sprite=pixels(q=>{
      function stroke(a,b,w,c){
        const dx=b[0]-a[0],dy=b[1]-a[1],n=Math.max(Math.abs(dx),Math.abs(dy),1)
        for(let j=0;j<=n;j++)q(c,Math.round(a[0]+j*dx/n)-w,Math.round(a[1]+j*dy/n)-w,2*w+1,2*w+1)
      }
      function limb(n,arm){
        const a=arm?s:h,b=limbs[2*n],c=limbs[2*n+1]
        stroke(a,b,2,ink);stroke(b,c,2,ink)
        stroke(a,b,1,arm?shirt:navy);stroke(b,c,1,skin)
        if(!arm){q(ink,c[0]-2,c[1]-1,6,4);q(shoe,c[0]-1,c[1],4,2)}
      }
      limb(2,false);limb(0,true)
      stroke(s,h,4,ink);stroke(s,h,3,shirt)
      q('#e4f3ca',s[0]-2,s[1]+1,5,3);q(ink,h[0]-4,h[1]-1,8,4)
      limb(3,false);limb(1,true)
      q(ink,head[0]-3,head[1]-3,7,8);q(ink,head[0]-2,head[1]-4,5,2)
      q(skin,head[0]-1,head[1]-1,5,5);q(skin,head[0]-2,head[1]+1,3,2)
      q(ink,head[0]+2,head[1],1,2);q(shoe,head[0]-3,head[1]-2,7,1)
    })
    return g(x,y,sprite,angle,k)
  }
  function table(y,x=22,u=338,legs=0){
    return shelf(x,y,u,12,'sand')+
      (legs?rep(2,j=>panel(j?u-26:x+12,y+12,14,legs,'sand')):'')
  }
  function block(x,y,w=42,h=27,shade='sand'){
    return panel(x-w/2,y-h,w,h,shade)+
      crisp(r(x-w/2+5,y-h+5,w-10,4,ivory)+r(x-w/2+5,y-7,w-10,2,edge))
  }
  function dynamometer(x,y,k=1,a=0){
    return g(x,y,crisp(panel(5,-10,62,20,'ochre')+r(10,-7,52,14,ivory)+
      rep(11,j=>r(11+5*j,-6,1,j%5?5:11,ink))+r(37,-7,3,14,brick))+
      p('M5 0H0M67 0H78Q85 0 83 5T76 7',ink,2),a,k)
  }
  function caliperDetail(y,z,step,divs,start,n=divs,unitX=divs===20?35:315) {
    const val=Math.floor(z),m=Math.round((z-val)*divs)
    const X=a=>21+(a-start)*step,H=j=>X(z+j*(1-1/divs))
    const main=Math.floor(317/step)+1,zero=H(0),match=H(m)
    return crisp(panel(11,y-51,338,60,'slate')+r(14,y-47,332,47,'#e1edee')+
      panel(zero-11,y,Math.min(358-zero,H(n)-zero+29),56,'jade')+
      r(zero-8,y,Math.min(352-zero,H(n)-zero+23),50,'#d5f2e7'))+
      l(15,y,345,y,edge,1.7)+rep(main,j=>{
        const a=start+j,x=X(a)
        return l(x,y,x,y-(a%10?a%5?14:20:24),ink,1.5)+(a%10?'':label(x,y-28,String(a/10),ink,14))
      })+rep(n+1,j=>l(H(j),y,H(j),y+(j%5?15:23),ink,1.5)+
        (j%5?'':label(H(j),y+40,''+j,ink,14)))+
      l(zero,y,zero,y+24,teal,2.8)+l(match,y-22,match,y+24,brick,2.8)+
      label(unitX,y-29,'cm',ink,14)
  }
    function layers(draw){
      let body=''
      draw((c,x,y,w,h)=>body+=r(x,y,w,h,c))
      return crisp(body)
    }

  function coil(x,y,u,v,h=6,n=9,c=edge){
    const d=Math.hypot(u-x,v-y),a=Math.atan2(v-y,u-x)*180/Math.PI
    return g(x,y,spring(0,0,d,h,n,c),a)
  }
  function ceiling(x,y,u){
    return panel(x,y-9,u-x,10,'slate')+l(x,y,u,y,ink,2)+
      rep(Math.floor((u-x-5)/10),j=>l(x+3+j*10,y-2,x+9+j*10,y-8,gray,1.4))
  }
  function hoop(x,y,w,shade='slate'){
    const c=pal(shade)
    return ellipse(x,y,w,12,c[2],ink)+ellipse(x,y-1,w-5,8,c[4],edge)
  }
  function hinge(x,y,k=1){
    return g(x,y,o(0,0,6,ink,ivory,1.3)+o(0,0,3,honey,edge,1.2),0,k)
  }
  function carrier(x,y,k=1,color='sand'){
    return g(x,y,panel(-9,-12,18,12,'slate')+panel(-17,-6,34,29,color)+
      r(-13,-2,26,4,ivory)+r(-14,16,28,3,edge),0,k)
  }


  function outlined(x,y,u,v,c=teal,w=3,head=8){
    return arrow(x,y,u,v,ivory,w+2,head+3)+arrow(x,y,u,v,c,w,head)
  }
  function deskBook(x,y,k=1){
    return g(x,y,crisp(panel(-30,-12,60,12,'clay')+r(-25,-9,54,6,ivory)+
      r(-29,-8,8,4,brick)+r(-16,-6,41,1,'#c8ac7a')+
      r(7,-8,5,11,blue)),0,k)
  }
  function scaleTray(x,y,k=1){
    return g(x,y,crisp(panel(-38,-14,76,14,'slate')+panel(-43,-21,86,8,'jade')+
      r(-20,-11,34,7,ink)+r(-17,-10,24,4,pale)+r(22,-10,5,5,sun)),0,k)
  }
  function balanceBlock(x,y,w,h,key,shade='sand'){
    return block(x,y,w,h,shade)+label(x,y-h*.5+5,key,ink,15)
  }
  function gateHead(x,y,a=0,k=1){
    return g(x,y,crisp(panel(-11,-50,22,46,'slate')+panel(-15,-55,30,24,'azure')+
      r(-9,-49,18,13,ink)+r(-6,-45,12,4,sun)+panel(-16,-8,32,8,'slate')+
      r(-6,-26,12,13,light)),a,k)
  }
  function photocard(x,y,a=0,k=1){
    return g(x,y,panel(-25,-23,50,23,'jade')+panel(-5,-53,10,31,'slate')+
      r(-17,-17,32,6,pale),a,k)
  }
  function tiltBoard(x,y,w,a=0,shade='sand'){
    return g(x,y,shelf(0,0,w,12,shade)+r(0,0,w,3,edge),a)
  }



// All coordinates use the 360-wide paper view. Components never infer a
// solution from the question text. The first frame always belongs to the pupil.
function teach(key,title,draw,...steps){
  examFigure(key,title,draw,steps.map(examStep),218)
}
const L=label,T=teal,R=brick,C=blue,K=ink
const repeat=(xs,fn)=>xs.map(fn).join('')
const cap=(s,c=K)=>legend(201,s,c)
const mark=(x,y,s,c=K)=>L(x,y,s,c,15)
function B(x,y,name='',shade='ochre',d=11){
 return ball(x,y,d,shade)+(name?L(x,y+d+17,name):'')
}
function V(x,y,dx,dy,s='',c=C,t=0){
 const side=Math.abs(dy)>Math.abs(dx)
 return outlined(x,y,x+dx,y+dy,c,2.8)+(s?L(x+dx/2+(side?(t||24):0),y+dy/2+(side?4:t||-10),s,c):'')
}
function D(x,u,y,s,c=edge){
 return dim(x,y,u,y,c)+L((x+u)/2,y+5,s,c)
}
function H(x,y,v,s,c=edge){
 return dim(x,y,x,v,c)+L(x,(y+v)/2+4,s,c)
}
function pts(xs,fn,c=C){
 return repeat(xs,(z,j)=>bright(...fn(z,j),c))
}
function linePlot(xs,fn,c=C,w=2.7){
 return p('M'+xs.map((a,j)=>fn(a,j).join(' ')).join('L'),c,w)
}
function plane(x=52,y=162,u='t',v='v',b=174){
 return grid(x,32,304-x,b-32,21,18)+axis(x,y,334,19,u,v,b)
}
function slab(x,y,name,style='sand',w=46,h=33){
 return balanceBlock(x,y,w,h,name,style)
}
function road(y=145,a=20,b=340){return shelf(a,y,b,10,'slate')}
function rings(x=170,y=99,u=71){
 return o(x,y,u,ice,edge,11)+o(x,y,u,'none',light,7)+bright(x,y,K,3)
}
function pair(x,u,y,left='A',right='B'){
 return B(x,y,left)+B(u,y,right,'jade')
}
function strip(x,y,u,c=T,h=15){return r(x,y,u,h,c)}
function powerBar(y,s,x,z,c=T){
 return L(21,y-9,s,K,14,'start')+L(331,y-9,z,c,14,'end')+strip(21,y,303,line)+strip(21,y,x,c)
}
function ramp(x,y,u,v){
 return f('M'+x+' '+y+'H'+u+'V'+v+'Z','#d0dfdb')+l(x,y,u,v,edge,4)
}
function meeting(y,x,u,dx,du,label1,label2){
 return road(y+13)+pair(x,u,y)+V(x,y-9,dx,0,label1,T)+V(u,y-9,du,0,label2,R)
}
function track(x,y,a,b,s){
 return g(x,y,road(0,0,b),a)+(s?label(x,y+24,s):'')
}


const down=(x,y,h,k,c=R,t)=>V(x,y,0,h,k,c,t)
function triangleF(tip,s,v,y='F',x='t',x0=69){
 const tri=`M${x0} 152L${tip} 41L293 152Z`
 return plane(x0,152,x,y)+f(tri,mint)+p(tri,T,2.4)+L(x0-6,46,s,T,14,'end')+L(293,174,v)
}
function incline(theta=30,x=40,y=171,w=273){
 const [u,v]=xy(x,y,w,-theta)
 return f(`M${x} ${y}H${u}V${v}Z`,'#d7e7de')+tiltBoard(x,y,w,-theta)
}
function splitV(x,y,w,a,c=C){
 const [u,v]=xy(x,y,w,a)
 return dash(x,y,u,y,c)+dash(u,y,u,v,c)+V(x,y,u-x,v-y,'',c)
}
function arrowAt(x,y,w,a,s='',c=C,d=19){
 const [u,v]=xy(x,y,w,a)
 return outlined(x,y,u,v,c)+(s?L(...xy(u,v,d,a),s,c):'')
}
function motion(x,y,theta,u,v,c=T){
 return dash(x,y,x+u,y)+p(`M${x} ${y}q${u*.5} ${-u*.5*Math.tan(theta*Math.PI/180)} ${u} ${v}`,c,2.8)
}
function branch(x,y,w){
 return panel(x,y,w,13,'sand')+r(x+8,y+1,w*.55,3,honey)+r(x+w*.4,y+7,w*.5,2,edge)
}
function nutkin(x,y,a=0){
 return g(x,y,pixels(q=>{
   q(rust,-15,-18,13,15);q(rust,-11,-7,13,6);q(orange,-12,-16,13,9);q(honey,-10,-14,8,4)
   q(ink,-5,-10,14,10);q('#ae4b1f',-4,-9,12,8);q('#ffde80',0,-5,7,4);q(ink,3,-16,4,5);q(ink,2,-13,11,7);q('#f37222',3,-12,9,5);q('#2e210b',9,-11,2,2);q('#873107',11,-8,4,2)
 }),a,1.7)
}
function aircraft(x,y,a=0){
 return g(x,y,pixels(q=>{
   q(edge,-32,-15,7,12);q(edge,-28,-9,51,13);q(edge,20,-6,8,10);q(edge,27,-3,6,6)
   q(teal,-31,-14,4,7);q(white,-26,-8,47,9);q(ice,20,-4,5,6);q(ice,22,-2,9,4)
   for(let j=0;j<7;j++)q(C,-23+j*6,-6,3,3)
   q(ink,17,-7,4,3);q(orange,-26,0,55,2);q(gray,-9,-1,17,5);q(edge,-16,3,12,2);q(edge,-18,6,6,4);q(edge,18,5,6,4)
 }),a,1.6)
}

const squat=[[6,-21],[5,-15],[-4,-9],[0,-12],[-7,-12],[8,-14],[16,-14],[6,-7],[-3,-2],[9,-7],[3,-2]]
function machine(x,y,legs=2){
 return rep(legs,j=>g(x+(legs>2?-26+18*j:-10+20*j),y,panel(-4,-28,8,25,'slate')+panel(-6,-6,15,6,'ochre'),(j%2?1:-1)*9))+
 (legs>2?panel(x-36,y-42,72,20,'jade')+panel(x+24,y-54,24,17,'slate')+r(x+35,y-51,11,5,sun):
 panel(x-17,y-60,34,36,'azure')+panel(x-10,y-78,24,18,'slate')+r(x-4,y-74,17,6,sun)+r(x-9,y-53,18,7,ice)+panel(x-25,y-58,10,27,'slate')+panel(x+15,y-58,10,27,'slate'))
}
function rocket(x,y,a=0,k=1,fire=true){
 return g(x,y,pixels(q=>{
  q(edge,-9,-57,18,48);q(edge,-6,-64,12,8);q(edge,-3,-70,6,9);q(edge,-17,-38,34,31)
  q(rust,-8,-55,16,8);q(white,-7,-46,14,31);q(orange,-6,-64,12,9);q(orange,-3,-69,6,7)
  q('#aebaab',-15,-36,5,25);q('#aebaab',10,-36,5,25);q(R,-6,-34,12,6);q(C,-7,-20,14,4);if(fire){q(honey,-6,-7,12,12);q(sun,-3,4,6,9)}
 }),a,k)
}
function tiltLoad(x,y,a,key='m',style='sand',w=40,h=28){
 return g(x,y,slab(0,0,key,style,w,h),a)
}
function side(a,x=36,y=172,w=283,z=.62,key='m'){
 return incline(a,x,y,w)+tiltLoad(...xy(x,y,z*w,-a),-a,key)
}

function bob(x,y,r,a=0,name='',c='ochre',size=10){
 const [u,v]=xy(x,y,r,90-a)
 return ceiling(x-19,y,x+19)+l(x,y,u,v,K,2)+B(u,v,name,c,size)
}
function sweep(x,y,r,a,b,c=T){
 return arc(x,y,r,90-a,90-b,c,2.4)
}
function quarter(x,y,r,d=1,c=edge){
 return p(`M${x} ${y-r}a${r} ${r} 0 0 ${d===1?0:1} ${r*d} ${r}`,c,5)
}
function wall(x,y,v,w=13){
 return panel(x,y,w,v-y,'slate')
}
function dimFall(x,y,height,s){
 return H(x,y,y+height,s)+dash(x+12,y,x+71,y)
}
function friction(x,y,u){
 return r(x,y,u-x,11,peach)+rep(Math.floor((u-x)/10),j=>l(x+10*j,y+11,x+10*j+9,y,rust,1.8))
}
function duo(x=101,u=243,vs=['v',''],keys=['A','B'],y=136){
 return road(y)+repeat([x,u],(a,j)=>slab(a,y,keys[j],j?'jade':'sand')+(vs[j]?V(a,y-63,j?57:86,0,vs[j],j?T:C):''))
}
const boxes=(x,u,y,a='A',b='B')=>slab(x,y,a)+slab(u,y,b,'jade')
function pulse(x,y,w,s,c=T){
 return V(x,y,w,0,s,c)
}

function strobe(x,y,w,h,n=4,fn=()=>'',draw=true){
 return (draw?motion(x,y,0,w,h):'')+rep(n+1,j=>{
  const a=x+w*j/n,b=y+h*(j/n)**2
  return fn(a,b,j)+bright(a,b,C,5)
 })
}
function chopper(x,y,k=1){
 return g(x,y,panel(-19,-8,38,16,'azure')+panel(-8,5,16,10,'slate')+rep(2,j=>g(55*j-28,0,panel(-6,-13,12,16,'slate')+r(-20,-15,40,4,K)+r(-2,3,4,10,edge)))+r(-11,-4,22,4,sun),0,k)
}
function trajectory(x,y,s,h,v){
 return motion(x,y,0,s,h)+V(x,y,s,0,v,C)+down(x+s,y,h,'',R)
}
function nozzle(x,y,w=67){
 return panel(x-w,y-11,w,22,'slate')+panel(x-11,y-16,16,32,'azure')+r(x-w+2,y-5,w-14,4,white)
}
function axesDown(x=52,y=34,u='x',v='y'){
 return grid(x,y,Math.min(250,310-x),Math.min(132,170-y),20,18)+arrow(x,y,316,y,K,1.6)+arrow(x,y,x,176,K,1.6)+L(334,y+4,u)+L(x-20,161,v)
}


function rays(x,y,...vecs){return repeat(vecs,z=>arrowAt(x,y,...z))+bright(x,y,K,4)}
function loads(x,y,...vecs){return repeat(vecs,z=>V(x,y,...z))+bright(x,y,K,4)}
function joint(x,y,u,v,w,h){
 return l(x,y,u,v,edge,2.6)+l(u,v,w,h,edge,2.6)+bright(u,v,K)
}
function strings(x,y,u,v,w,h){
 return ceiling(x-25,y,x+25)+ceiling(w-25,h,w+25)+joint(x,y,u,v,w,h)
}
function hangs(x,y,k=1){
 return g(x,y,panel(-23,0,46,36,'sand')+r(-23,5,46,5,edge)+r(-23,27,46,5,edge),0,k)
}
function baseArc(x,y,b,a=180,z=360,w=5){return arc(x,y,b,a,z,edge,w)}
function setDot(x,y,s,c=T,t=20){return bright(x,y,c)+L(x,y+t,s,c)}



function cable(x,y,u,v,w=2.6){return l(x,y,u,v,edge,w)}
function twin(x,y,w,h,name='T'){
 return V(x,y,-w,-h,name,C,Math.abs(h)>w?-20:-10)+V(x,y,w,-h,name,C)
}
function hub(x,y){
 return o(x,y,10,honey,edge,2.5)+o(x,y,5,ivory,edge,2)
}


function emu(x,y,k=1){
 return g(x,y,pixels(q=>{
   q(edge,-87,-43,139,41);q(edge,48,-34,18,32);q(edge,62,-24,14,22);q(edge,74,-13,13,11)
   q(white,-85,-41,135,35);q(white,48,-32,16,26);q(white,62,-22,12,16);q(white,74,-11,10,5)
   q(ink,-85,-34,119,15);q(blue,40,-34,11,15);q(blue,48,-31,15,12);q(blue,58,-27,7,8);q(honey,68,-15,5,5)
   for(let j=0;j<6;j++)q(sea,-82+19*j,-32,15,10)
   q(R,-85,-15,147,4);q(K,-83,-5,139,4)
 }),0,k)
}


function chainLab(x,cartX,gates=[],tag='M',bucket='m'){
 const sign=x<cartX?-1:1
 return road(84,sign<0?x+8:24,sign<0?336:x-8)+
 repeat(gates,j=>gateHead(j,84,0,.9))+joint(cartX,70,x,70,x,147)+hub(x,70)+
 (gates.length?photocard(cartX,84):slab(cartX,83,tag,'jade',52,26))+
 slab(x,170,bucket,'sand',32,25)
}
function ticker(y,xs){
 return r(19,y-13,322,27,warm)+repeat(xs,(x,j)=>bright(x,y,K,4))
}
function letterDots(y,xs,names){
 return ticker(y,xs)+repeat(xs,(x,j)=>names[j]?L(x,y-21,names[j]):'')
}
function twoDoors(x,y,s,u,v){
 return gateHead(x,y)+gateHead(x+s,y)+road(y)+D(x,x+s,y+23,'s')+
 V(x,y-66,56,0,u)+V(x+s,y-66,86,0,v)
}



function plank(x,y,w,s=''){
 return panel(x,y,w,25,'sand')+(s?L(x+w/2,y+18,s):'')
}
const cube=(x,y,s,k=32)=>slab(x,y,s,'jade',k,28)
function vt(xs,c=C){return linePlot(xs,z=>z,c,3)}



function orbital(x,y,z,c=edge,w=2){
 return o(x,y,z,'none',c,w)
}
function disc(x=166,y=97,z=75){
 return o(x,y,z,ice,edge,3)+bright(x,y,K,4)
}
function spoke(x,y,z,a,c=T){
 return l(x,y,...xy(x,y,z,a),c,2.4)
}
function band(x,y,z,a,b,c=T,w=3){
 return arc(x,y,z,a,b,c,w)
}



  {
    function rowSeat(x,y,color){
      return crisp(panel(x-25,y-106,35,88,'slate')+panel(x-22,y-98,29,84,color)+
        panel(x-25,y-25,58,20,color)+r(x-19,y-93,18,22,ivory)+panel(x-15,y-7,49,7,'slate'))
    }
    examFigure('P2022-江苏-1','高铁车厢内一本书放在水平小桌上，随车一起加速',i=>{
      if(!i)return coast(118)+
        crisp(panel(0,0,360,23,'slate')+r(0,23,49,91,light)+r(311,23,49,91,light)+
          r(0,113,360,77,'#b9cccc')+r(0,113,360,6,edge)+r(0,177,360,15,'#94afae'))+
        rowSeat(52,180,'jade')+group(rowSeat(52,180,'jade'),'transform="translate(360) scale(-1 1)"')+
        panel(172,133,13,49,'slate')+table(128,92,267)+deskBook(169,128,1.35)+
        arrow(130,57,249,57,blue,2.8)+label(193,47,'车厢加速',blue,14)+
        label(189,96,'μ = 0.4',ink,15)+legend(222,'题设最大静摩擦力等于滑动摩擦力')
      if(i===1)return table(116,31,322,51)+deskBook(144,116,2)+
        outlined(144,104,144,34,teal,3)+outlined(144,104,144,174,brick,3)+
        outlined(144,104,241,104,blue,2.8)+
        label(170,50,'N',teal,15)+label(172,163,'mg',brick,15)+
        label(247,88,'静摩擦力',blue,14)+
        legend(201,'竖直平衡，支持力等于重力')+
        legend(229,'书所需的水平合力只由静摩擦力提供')
      return grid(53,42,241,124,24.1,24.8)+
        f('M53 166L257 58V166Z',fog)+axis(53,166,331,18,'','')+
        label(46,17,'所需 f',ink,14)+label(303,192,'a (m/s²)',ink,14)+
        l(53,166,294,38.41,blue,2.8)+dash(53,58,306,58,brick,1.8)+
        label(121,48,'上限 0.4mg',brick,15)+dash(257,58,257,166,teal,1.9)+bright(257,58,teal)+
        label(49,187,'0',ink,14)+label(247,187,'4.0',teal,15)+
        label(195,145,'f = ma',blue,15)+legend(227,'所需静摩擦力达到上限，书恰好不滑')
    },[
      ['只隔离书','书相对车厢静止，相对地面却在加速。竖直方向支持力与重力平衡，水平方向静摩擦力向前，大小随车厢加速度变化。'],
      ['比较所需和上限',String.raw`共同加速要求 $f=ma$。要不打滑，需 $ma\le f_{\max}=\mu mg$，故 $a\le0.4\times10=4.0\,\mathrm{m/s^2}$。`]
    ],244)
    function bollard(x,y,k=1){
      return g(x,y,crisp(panel(-32,-18,64,18,'slate')+panel(-22,-27,44,15,'slate')+
        r(-24,-13,52,4,light)+r(-21,-9,14,4,edge))+
        ball(0,-44,26,'slate')+l(-24,-42,25,-42,ink,4)+l(-24,-42,25,-42,honey,2.5),0,k)
    }
    examFigure('P2022-浙江（1月）-5','工作人员用两股平行的绳斜向上匀速拉动石墩',i=>{
      if(!i)return coast(155)+rail(20,151,319,14)+bollard(70,151,1.13)+
        athlete(279,149,3.4,[[-2,-33],[-1,-26],[0,-14],[-6,-24],[-16,-20],[-7,-24],[-18,-23],[-6,-8],[-10,-2],[5,-8],[9,-2]])+
        l(91,98,218,71,ink,2.2)+l(91,109,226,80.3,ink,2.2)+
        dash(91,109,222,109,edge)+arc(91,109,62,-12,0,brick,1.6)+label(167,110,'θ',brick,15)+
        label(145,53,'两股绳平行',ink,15)+label(70,186,'质量 m',ink,14)+
        label(227,186,'动摩擦因数 μ',ink,14)+
        legend(223,'两股绳的合力记为 T，石墩匀速移动')
      if(i===1)return table(137,16,342)+bollard(128,137,.93)+
        outlined(128,97,212,57.83,blue,3.2)+
        arrow(128,97,212,97,teal,2.7)+arrow(212,97,212,57.83,teal,2.7)+
        arc(128,97,39,-25,0,blue,1.5)+label(181,91,'θ',blue,14)+label(171,60,'T',blue,15)+
        label(259,79,'T sin θ',teal,15)+label(201,122,'T cos θ',teal,15)+
        outlined(128,97,128,27,ink,2.7)+outlined(128,97,128,206.17,brick,2.7)+
        outlined(128,97,44,97,brick,2.7)+label(104,34,'N',ink,15)+label(151,192,'mg',brick,15)+
        label(54,78,'μN',brick,15)+legend(231,'竖直分量减小支持力，水平分量平衡摩擦力')
      // Draw an admissible force locus and its projection onto the normal.
      const m=1.2,X=51,Y=169,H=120,U=m*H/(1+m*m),V=m*U
      const x=X+U,y=Y-V
      return grid(28,28,294,149,21,21)+
        axis(X,Y,324,21,'','')+
        label(38,18,'Tᵧ',ink,14)+label(316,190,'Tₓ',ink,14)+
        l(X,Y-H,X+m*H,Y,edge,2.5)+
        arrow(X,Y,X+22*m,Y-H+22,blue,2.2)+arrow(X,Y,X+(H-13)*m,Y-13,blue,2.3)+
        arrow(X,Y,x,y,teal,3.4)+
        p('M'+(x-5)+' '+(y+6)+'l6 5l5 -6',teal,1.5)+
        label(151,73,'最短',teal,14)+label(257,88,'Tₓ + μTᵧ = μmg',ink,14)+
        label(37,186,'O',ink,14)+
        legend(210,'合拉力的端点落在同一条直线上')+
        legend(235,'从 O 向直线作垂线，垂线段最短')
    },[
      ['拆开同一个合力',String.raw`两股绳平行，直接把合拉力分解。竖直方向 $N=mg-T\sin\theta$，水平方向 $T\cos\theta=\mu N$。向上提得越多，支持力越小。`],
      ['消掉支持力',String.raw`联立得 $T=\frac{\mu mg}{\cos\theta+\mu\sin\theta}$，选 B。端点满足 $T_x+\mu T_y=\mu mg$，距原点最近处在垂足。此时 $\tan\theta=\mu$，继续增大角度还可减小摩擦力。`]
    ],251)
    function flatbed(x,y){
      return g(x,y,crisp(panel(-51,-16,104,11,'slate')+panel(24,-42,28,28,'ochre')+
        r(31,-38,18,12,blue)+r(32,-37,16,4,ice)+r(49,-22,7,5,sun)+
        rep(2,j=>wheel(j?31:-29,-6,8,'slate'))))
    }
    examFigure('P2022-浙江（6月）-19','货物从倾斜滑轨顶端静止滑下，经水平段装入卡车',i=>{
      if(!i)return coast(185)+
        p('M22 58L182 129.24H301',edge,7)+p('M22 56L182 127.24H301',light,3)+
        g(67,75.2,block(0,0,40,31,'ochre'),24)+
        dash(42,129.24,182,129.24,gray)+arc(182,129.24,58,180,204,edge)+
        label(101,119,'24°',ink,15)+label(144,66,'4 m',ink,15)+
        flatbed(282,146)+dim(182,183,301,183,edge)+label(241,189,'可调',ink,14)+
        label(257,50,'μ = 2/9',ink,15)+legend(222,'离开水平滑轨时，货物速度不得超过 2 m/s')
      if(i===1)return l(30,42,324,172.91,edge,5)+
        g(158,98,block(0,0,55,34,'ochre'),24)+
        outlined(168,84,259.36,124.67,teal,3)+outlined(168,84,122.32,63.66,brick,3)+
        label(245,88,'mg sin 24°',teal,15)+label(94,45,'μmg cos 24°',brick,14)+
        label(109,151,'a₁ = 2 m/s²',ink,15)+legend(218,'沿斜轨加速 4 m，末速率为 4 m/s')
      const X=s=>50+s*39,Y=z=>166-z*7.4
      return grid(50,47.6,261.3,118.4,26.13,14.8)+
        axis(50,166,337,19,'','')+label(57,18,'v² (m²/s²)',ink,14)+label(331,158,'s/m',ink,14)+
        p('M50 166L206 47.6L311.3 136.4',blue,2.9)+
        dash(50,Y(16),X(4),Y(16),edge)+dash(X(4),Y(16),X(4),166,edge)+
        dash(50,Y(4),X(6.7),Y(4),brick)+dash(X(6.7),Y(4),X(6.7),166,brick)+bright(X(6.7),Y(4),brick)+
        label(28,Y(4)+4,'4',brick,15)+label(27,Y(16)+4,'16',ink,14)+
        [0,4,6.7].map(s=>label(X(s),191,fmt(s),ink,14)).join('')+
        dim(206,63,311.3,63,brick)+label(269,50,'2.7 m',brick,15)+
        legend(223,'用沿轨路程作横轴，到 v² = 4 时即可离轨')
    },[
      ['先算斜轨末速',String.raw`沿坡向下为正。由 $a_1=g(\sin24^\circ-\mu\cos24^\circ)$，代入题给近似值得 $a_1=2\,\mathrm{m/s^2}$。由 $v^2=2a_1l_1=16$ 得 $v=4\,\mathrm{m/s}$。`],
      ['末速取上限',String.raw`水平段有 $v_{\rm 末}^2=v^2-2\mu gl_2$，滑得越远速度越小。取允许的最大末速 $2\,\mathrm{m/s}$，得 $l_{2,\min}=(16-4)/(2\mu g)=2.7\,\mathrm m$。`]
    ],239)
  }



  {
    function weightStack(x,y,n,k=1){
      return g(x,y,crisp(rep(n,j=>panel(-17,-8-8*j,34,8,'slate'))+
        panel(-5,-8*n-8,10,9,'ochre')),0,k)
    }
    examFigure('P2023-湖北-11','拉动木板，电子秤上的重物 B 通过轻绳和木块 A 相连',i=>{
      if(!i)return rail(16,187,343,11)+table(106,33,216,69)+
        shelf(20,93,200,13,'sand')+balanceBlock(110,93,59,36,'A')+weightStack(110,57,2)+
        l(139,76,247,76,ink,1.8)+l(259,88,259,131,ink,1.8)+
        l(211,110,247,88,edge,6)+pulley(247,88,12)+
        scaleTray(259,186)+balanceBlock(259,165,48,34,'B','jade')+
        arrow(73,76,17,76,blue,2.5)+label(43,64,'拉板',blue,14)+
        label(234,34,'每个砝码 20.0 g',ink,14)+
        legend(226,'改变砝码个数 n，记录木板滑动时秤的示数 m')
      if(i===1)return shelf(15,147,172,11,'sand')+
        block(95,147,58,42)+label(94,65,'A 与砝码',ink,14)+weightStack(95,105,2)+
        outlined(95,144,42,144,brick,3)+outlined(95,126,148,126,teal,3)+
        label(47,123,'f',brick,15)+label(158,107,'T',teal,15)+
        scaleTray(260,160)+block(260,139,56,42,'jade')+label(260,43,'重物 B',ink,14)+
        outlined(260,117,260,64,teal,3)+outlined(248,117,248,86,blue,3)+
        outlined(273,117,273,201,brick,3)+
        label(282,76,'T',teal,14)+label(217,82,'mg',blue,15)+label(310,178,'B 的重力',brick,14)+
        label(90,187,'A 保持静止',ink,14)+legend(229,'B 的重力由绳的拉力和秤的支持力共同平衡')
      const X=n=>50+49*n,Y=m=>169-2.6*(m-10)
      return grid(50,39,245,130,24.5,13)+axis(50,169,333,17,'n','')+
        label(44,17,'m/g',ink,14)+rep(6,j=>label(X(j),189,''+j,ink,14))+
        rep(6,j=>label(30,Y(10+10*j)+5,''+(10+10*j),ink,14))+
        l(X(0),Y(59),X(5),Y(19),blue,2.7)+
        rep(6,j=>bright(X(j),Y(59-8*j),blue,3.5))+
        dash(50,Y(59),295,Y(59),brick)+dash(295,Y(59),295,Y(19),brick)+
        label(178,30,'增加 5 个砝码',brick,14)+label(239,87,'少约 40 g',brick,14)+
        legend(226,'每加一个 20.0 g 的砝码，秤示数约减少 8 g')
    },[
      ['先看谁相对桌面静止',String.raw`只要板相对 A 滑动、绳拉紧且 B 仍被秤托住，板不必匀速。A 受拉力 $T=\mu(m_A+nm_0)g$。对 B 有 $mg+T=m_Bg$，其中 $m$ 是秤的质量示数。`],
      ['每加一枚，示数降多少',String.raw`消去 $T$ 得 $m=m_B-\mu(m_A+nm_0)$，斜率为 $-\mu m_0$。沿图线从 0 到 5 个砝码，示数约减 $40\,\mathrm g$，故 $\mu\approx40/(5\times20.0)=0.40$。`]
    ],243)
    function verticalSpring(d,ghost=false,showO=true){
      const x=100,y=118,h=52
      return panel(94,52,12,132,'slate')+
        panel(x+h-4,16,8,204,'slate')+
        (ghost?tint(.48,coil(x,y,x+h,y-d,6,6)+ball(x+h,y-d,11,'azure')):'')+
        coil(x,y,x+h,y+d,6,6)+ball(x+h,y+d,11,'ochre')+
        hinge(x,y,.92)+(showO?label(79,123,'O',ink,15):'')
    }
    examFigure('P2023-湖北-9','小球套在竖直粗糙杆上，侧面轻弹簧在 M、N 处均为原长',i=>{
      const h=52,y=118,b=h*Math.sqrt(3),x=152
      const endpoints=()=>[y-b,y+b].map((v,j)=>dash(100,y,x,v,edge)+
        bright(x,v,ink)+label(176,v+5,j?'N':'M',ink,15)).join('')
      if(!i)return verticalSpring(0)+endpoints()+
        label(177,y+4,'P',ink,15)+label(245,62,'OM = ON = l',ink,15)+
        label(250,111,'OP = l/2',ink,15)+label(246,162,'μ = 0.5',ink,15)+
        legend(246,'球放在 P 处恰能静止，随后研究由 M 到 N 的下滑')
      if(i===1)return verticalSpring(0,false,false)+
        outlined(x,y,x+120,y,teal,3)+outlined(x,y,x-120,y,blue,3)+
        outlined(x,y,x,y+60,brick,3)+outlined(x,y,x,y-60,teal,3)+
        label(223,100,'弹力',teal,14)+label(60,101,'支持力',blue,14)+
        label(205,65,'最大静摩擦力',teal,14)+label(181,179,'mg',brick,15)+
        legend(218,'P 处压缩 l/2，弹力水平向右')+
        legend(245,'恰能静止，最大静摩擦力等于重力')
      if(i===2)return verticalSpring(52)+dash(101,y,x,y,edge)+label(174,y,'P',ink,15)+
        dim(46,y,46,y+52,edge)+label(44,y+31,'l/2',ink,14)+
        outlined(x,y+52,x+43,y+95,teal,3)+label(225,201,'弹力',teal,14)+
        outlined(x,y+52,x,y+104,brick,2.8)+label(133,215,'mg',brick,14)+
        outlined(x,y+52,x,y+30,blue,2.8)+label(197,151,'摩擦力',blue,14)+
        outlined(x,y+52,x-43,y+52,ink,2.6)+label(114,184,'N',ink,14)+
        label(242,57,'弹簧仍在压缩',ink,14)+label(247,85,'两分量等大',teal,14)+
        legend(249,'弹力有向下分量，摩擦力竖直向上')
      const z=d=>228+166*(1/Math.hypot(1,d/h)-.5)
      return verticalSpring(48,true)+endpoints()+dash(134,y,319,y,edge)+label(175,111,'P',ink,14)+
        l(228,26,228,212,edge,1.7)+curve(d=>[z(d),y+d],-b,b,blue,2.6)+
        [-48,48].map(d=>dash(x,y+d,z(d),y+d,teal,1.6)+bright(z(d),y+d,teal,4)).join('')+
        label(278,27,'摩擦力大小',blue,14)+
        label(271,224,'关于 P 对称',teal,14)+legend(249,'前后两段中，对称位置受到的摩擦力等大且都向上')
    },[
      ['借临界静止求 k',String.raw`P 处弹簧压缩 $l/2$，杆的支持力 $N=kl/2$。由 $\mu N=mg$，得 $k=4mg/l$。到 M 或 N 弹簧恢复原长，摩擦力为零，所以从 M 到 N 是先增后减。`],
      ['再看 P 下方半个原长',String.raw`此处弹簧长 $l/\sqrt2$，水平和向下的分力均为 $F'=k(l-l/\sqrt2)/\sqrt2=(2\sqrt2-2)mg$。向下合力为 $mg+F'-0.5F'=\sqrt2mg$，故加速度大小为 $\sqrt2g$。`],
      ['按位置配对比较功',String.raw`距 P 同样远的上下两点，弹簧长度和水平分力相同，故摩擦力大小相同。小球一直向下，两半段的摩擦力都做负功且功相同，选 A、D。`]
    ],264)
    examFigure('P2023-福建-12','带挡光片的滑块沿绒布下滑，先后通过光电门 A、B',i=>{
      if(!i)return table(169,20,340)+
        g(41,57,shelf(0,0,298,12,'sand')+r(0,0,298,3,teal)+
          photocard(31,0,0,.85)+gateHead(95,0,0,.86)+gateHead(245,0,0,.86)+
          dim(95,25,245,25,edge),20)+
        label(62,29,'挡光片',ink,14)+label(156,40,'A',ink,15)+label(295,91,'B',ink,15)+
        label(191,143,'L',ink,15)+dash(225,159,321,159,edge)+
        arc(321,159,57,180,200,edge)+label(251,154,'θ',ink,15)+
        legend(214,'改变倾角，测两次挡光时间')+
        legend(239,'比较同一对接触面的动摩擦因数')
      if(i===1)return caliperDetail(82,5.25,12,20,0,20,316)+
        arrow(141,170,141,135,brick,2.3)+label(231,169,'第 5 格对齐',brick,15)+
        legend(208,'挡光片宽 5.25 mm')+legend(236,'挡光 5.25 ms，速度约 1.00 m/s')
      if(i===2)return tiltBoard(38,68,301,20)+photocard(153,109.86,20,1.06)+
        outlined(152,100,237,130.94,teal,3)+outlined(152,100,94,78.89,brick,3)+
        label(246,105,'mg sin θ',teal,15)+label(100,56,'μmg cos θ',brick,15)+
        dim(78,184,282,184,edge)+label(180,190,'门距 L',ink,14)+
        label(77,170,'门 A',ink,14)+label(283,170,'门 B',ink,14)+
        legend(235,'先用两门的速度求加速度，再代入沿坡方程')
      const X=n=>51+4.75*(n-20),Y=z=>169-660*(z-.20)
      return grid(51,37,261.25,132,23.75,16.5)+axis(51,169,336,17,'','μ')+
        label(332,190,'θ/°',ink,14)+
        [20,30,40,50,60,70].map(n=>label(X(n),190,''+n,ink,14)).join('')+
        [.2,.25,.3,.35,.4].map(z=>label(28,Y(z)+4,z.toFixed(2),ink,14)).join('')+
        l(X(24),Y(.3),X(71),Y(.3),brick,2.3)+
        [.302,.296,.303,.297,.296,.301,.295,.302,.302,.299].map((v,j)=>{
          const x=X(25+j*5),y=Y(v)
          return l(x-3,y-3,x+3,y+3,blue,2.3)+l(x-3,y+3,x+3,y-3,blue,2.3)
        }).join('')+
        label(188,75,'约 0.30',brick,15)+
        legend(216,'测量点在水平线两侧小幅波动')+
        legend(241,'实验范围内没有明显的升降趋势')
    },[
      ['读宽度和挡光速度',String.raw`游标分度值为 $0.05\,\mathrm{mm}$，宽度 $d=5+5\times0.05=5.25\,\mathrm{mm}$。用短时平均速度近似过门速度，$v_A\approx d/\Delta t_A=1.00\,\mathrm{m/s}$。`],
      ['用两门数据消去加速度',String.raw`$a=(v_B^2-v_A^2)/(2L)$。沿坡向下有 $a=g\sin\theta-\mu g\cos\theta$，联立得 $\mu=\tan\theta-\frac{v_B^2-v_A^2}{2gL\cos\theta}$。`],
      ['看趋势，保留实验范围','各点在 0.30 附近上下波动，随倾角变化没有系统升降。在这组材料和测量范围内，误差允许时可认为动摩擦因数与倾角无关。']
    ],257)
  }



  {
    function plantedBot(x,y,k=1){
      function joint(a,b,u,v){
        return l(a,b,u,v,ink,9)+l(a,b,u,v,light,4)+wheel(a,b,6,'slate')
      }
      return g(x,y,rep(2,j=>{
        const s=j?1:-1,a=18*s,b=-a/Math.sqrt(3)
        return joint(7*s,-37,12*s,-24)+joint(12*s,-24,a,b-7)+
          g(a,b,panel(-12,-7,24,7,'slate')+r(-8,-5,16,2,pale),-30)+
          joint(11*s,-63,19*s,-53)+joint(19*s,-53,25*s,-39)+wheel(25*s,-39,5,'ochre')
      })+crisp(panel(-12,-67,24,30,'slate')+panel(-10,-65,20,19,'azure')+
        r(-7,-61,6,3,pale)+r(-5,-43,10,4,edge)+panel(-5,-73,10,7,'slate')+
        panel(-10,-87,22,17,'slate')+r(-4,-84,15,8,ink)+r(1,-82,7,3,pale)),0,k)
    }
    examFigure('P2024-山东-2','人形机器人在倾角不超过三十度的斜坡上保持稳定',i=>{
      if(!i)return coast(180)+
        f('M55 191L318 39.15V191Z','#97b8bb')+
        tiltBoard(55,191,303,-30,'slate')+plantedBot(169,125.18,1.19)+
        l(55,191,326,191,edge,2)+arc(55,191,85,-30,0,ink,1.5)+
        label(157,171,'30°',ink,16)+label(260,140,'足底接触',ink,14)+
        legend(231,'最大静摩擦力等于滑动摩擦力')
      if(i===1){
        const x=170,y=101,z=94
        return l(32,180.67,314,17.86,light,3)+
          outlined(x,y,x,y+z,brick,3)+
          outlined(x,y,x-40.70,y-70.50,blue,3)+
          outlined(x,y,x+40.70,y-23.50,teal,3)+
          dash(x-40.7,y-70.5,x,y-z,edge)+dash(x+40.7,y-23.5,x,y-z,edge)+
          bright(x,y,ink)+label(103,42,'N',blue,16)+label(227,66,'f',teal,16)+
          label(202,180,'mg',brick,15)+
          label(264,140,'f = mg sin θ',teal,14)+label(263,164,'N = mg cos θ',blue,14)+
          legend(231,'沿坡静摩擦力与垂直坡面的支持力合成后竖直向上')
      }
      const X=a=>49+8*a,Y=z=>166-z*205
      return grid(49,43,240,123,40,20.5)+axis(49,166,333,17,'','')+
        label(53,17,'f / N',ink,14)+label(330,188,'θ/°',ink,14)+
        curve(a=>[X(a),Y(Math.tan(a*Math.PI/180))],0,30,blue,2.8)+
        dash(49,Y(1/Math.sqrt(3)),X(30),Y(1/Math.sqrt(3)),teal)+dash(X(30),Y(1/Math.sqrt(3)),X(30),166,teal)+
        bright(X(30),Y(1/Math.sqrt(3)),teal)+label(89,36,'√3 / 3',teal,15)+
        [0,10,20,30].map(a=>label(X(a),188,''+a,ink,14)).join('')+
        label(158,89,'tan θ',blue,16)+legend(228,'坡越陡，所需的静摩擦力与支持力之比越大')
    },[
      ['先看站立时',String.raw`机器人相对斜坡静止，沿坡方向 $f=mg\sin\theta$，垂直坡面方向 $N=mg\cos\theta$。稳定站立要求所需静摩擦力不超过 $\mu N$。`],
      ['用最陡的坡检验',String.raw`由 $f\le\mu N$ 得 $\mu\ge f/N=\tan\theta$。在 $0^\circ$ 至 $30^\circ$ 内，这个比值随角度增大，因而至少需要 $\mu=\tan30^\circ=\sqrt3/3$。`]
    ],248)
    function freight(x,y,id,a=0,k=1,numbered=true){
      const [w,h,d]=[[63,25,38],[25,63,38],[63,38,25]][id-1]
      const dx=d*.37,dy=-d*.28
      return g(x,y,g(-w/2,0,
        f('M0 '+(-h)+'l'+dx+' '+dy+'h'+w+'l'+(-dx)+' '+(-dy)+'Z','#f6c279')+
        f('M'+w+' 0l'+dx+' '+dy+'v'+(-h)+'l'+(-dx)+' '+(-dy)+'Z','#915032')+
        p('M0 '+(-h)+'l'+dx+' '+dy+'h'+w+'v'+h+'l'+(-dx)+' '+(-dy),ink,1.7)+
        panel(0,-h,w,h,'sand')+rep(2,n=>r(n?w-8:4,-h+2,4,h-4,edge))
      ),a,k)+(numbered?g(x,y,label(0,-h*k*.5+4,''+id,ink,14),a):'')
    }
    examFigure('P2024-广西-2','三个货箱以不同摆法沿同一块均匀斜板下滑',i=>{
      if(!i)return coast(178)+f('M303 85H360V187H303Z','#8a7055')+
        tiltBoard(23,181,310,-18)+
        rep(3,j=>freight(71+97*j,165.4-31.52*j,j+1,-18))+
        arrow(113,53,36,78,blue,2.6)+label(84,40,'下滑',blue,14)+
        legend(212,'三个货箱完全相同')+legend(236,'各接触面的材质和粗糙程度也相同')
      if(i===1)return tiltBoard(23,166,312,-18)+freight(167,119.2,1,-18,1.28,false)+
        outlined(167,101,167,185,brick,3)+outlined(167,101,142.31,25.02,blue,3)+
        dash(167,185,191.69,176.98,gray)+dash(167,101,191.69,176.98,gray)+
        label(122,37,'N',blue,15)+label(146,180,'mg',brick,15)+
        label(262,153,'mg cos θ',ink,15)+
        legend(220,'垂直于板的方向没有加速度')+
        legend(243,'三个箱子的支持力大小都是 mg cos θ')
      return tiltBoard(20,128,321,0)+rep(3,j=>{
        const x=68+105*j
        return freight(x,128,j+1)+arrow(x-27,165,x+30,165,teal,2.8)+
          label(x,190,'μN',teal,15)
      })+legend(25,'沿板方向展开，摩擦力都指向上坡')+
        legend(232,'支持力相同，动摩擦因数相同，滑动摩擦力等大')
    },[
      ['只比较垂直板面的力',String.raw`倾角相同，三个箱子质量相同。每个箱子重力在垂直板面方向的分量都是 $mg\cos\theta$，由平衡关系，支持力大小也相同。`],
      ['核对滑动摩擦的两个因素',String.raw`三个箱子都在滑动，均用 $f=\mu N$。接触面材质与粗糙程度相同，$\mu$ 相同，$N$ 也相同。接触面积不单独进入这个模型，故三力等大，选 D。`]
    ],258)
    function inkstone(x,y,k=1){
      return g(x,y,layers(q=>{
        for(let j=0;j<28;j++){
          const a=Math.min(13,j,27-j),w=81+Math.round(Math.sqrt(a)*5)
          q('#172833',-w,j-28,2*w,1)
          if(a>=2)q(j<6?'#75929b':j<21?'#416075':'#243944',2-w,j-28,2*w-4,1)
        }
        q('#1d3842',-52,-26,107,8);q('#111d29',-40,-26,81,5)
        q('#8fa3ac',-69,-18,12,2);q('#8fa3ac',-75,-15,6,3)
        for(let j=0;j<33;j++)q('#a3966a',j*5-78,-9+Math.round(1.8*Math.sin(.66*j)),5,1)
      }),0,k)
    }
    function inkBar(x,y,k=1,held=false){
      return g(x,y,crisp(panel(-12,-94,24,94,'slate')+r(-9,-91,18,87,'#252337')+
        r(-7,-76,14,3,honey)+r(-7,-10,14,3,honey)+rep(4,j=>r(-3,-30-8*j,6,5,'#bb9664'))+
        (held?panel(4,-92,83,33,'sand')+r(17,-88,59,25,'#df985e')+r(20,-87,46,6,'#f7bf79')+panel(72,-99,42,47,'jade')+r(77,-95,4,38,ivory)+
          rep(3,j=>panel(-15+j*2,-87+j*11,37,12,'sand')+r(-11+j*2,-84+j*11,10,4,'#f5cfaa')):'')),0,k)
    }
    examFigure('P2024-辽宁-3','墨条向左研磨，砚台始终静止在水平桌面上',i=>{
      if(!i)return table(149,19,341,25)+inkstone(159,149,1.25)+inkBar(175,118,1.02,true)+
        arrow(149,93,55,93,blue,2.8)+label(90,74,'墨条向左',blue,14)+
        label(287,137,'砚台',ink,14)+legend(219,'研磨时，墨条与砚台发生相对滑动')
      if(i===1)return inkstone(169,168,1.28)+inkBar(170,112,.87)+
        arrow(150,52,65,52,blue,2.3)+label(102,36,'相对滑动',blue,14)+
        outlined(170,106,252,106,teal,3.1)+label(263,92,'砚台推墨条',teal,14)+
        outlined(170,140,88,140,brick,3.1)+label(76,121,'墨条推砚台',brick,14)+
        legend(203,'把两个物体稍微分开看接触作用')+
        legend(229,'墨条受力向右，砚台在上表面受力向左')
      return table(146,23,337)+inkstone(180,146,1.34)+
        outlined(180,112,79,112,brick,3.2)+outlined(180,145,281,145,teal,3.2)+
        label(98,88,'滑动摩擦力',brick,15)+label(258,181,'静摩擦力',teal,15)+
        label(179,45,'只画砚台的水平受力',ink,15)+
        legend(226,'砚台静止，桌面给它的静摩擦力向右')
    },[
      ['先看上接触面','墨条相对砚台向左滑，砚台对墨条的滑动摩擦力向右。交换施力物体与受力物体，墨条对砚台的滑动摩擦力就向左。'],
      ['再隔离砚台','砚台始终静止，桌面须给它等大向右的静摩擦力。这两个水平力都作用在砚台上，彼此平衡。竖直方向还要计入砚台自身重力，选 C。']
    ],245)
    function loadedSpring(s,labels=true){
      const X=z=>42+z*Math.cos(Math.PI/7),Y=z=>177-z*Math.sin(Math.PI/7)
      const raw=145,u=300
      return f('M42 177H312.3V46.84Z','#d0e3e3')+tiltBoard(42,177,u,-180/7,'slate')+
        g(42,177,panel(u-4,-42,9,44,'slate')+coil(u,-17,s===null?raw:s,-17,5.5,13)+
          (s===null?balanceBlock(0,0,34,32,'Q','ochre'):block(s,0,27,28,'ochre')),-180/7)+
        [0,raw].map((z,j)=>bright(X(z),Y(z),ink)+label(X(z),Y(z)+23,j?'O':'P',ink,15)).join('')+
        (labels?arc(42,177,72,-180/7,0,edge)+label(129,163,'θ',ink,15):'')
    }
    examFigure('P2025-云南-10','在同一斜面上先不接弹簧上滑，再接弹簧从 P 静止释放',i=>{
      if(!i)return loadedSpring(null)+arrow(68,126,137,92.77,blue,2.7)+label(84,94,'v₀',blue,15)+
        label(208,41,'原长时下端在 O',teal,14)+label(254,152,'μ = tan θ',ink,15)+
        legend(221,'过程Ⅰ，未连接弹簧，滑块恰能从 P 滑到 O')
      if(i===1)return loadedSpring(null,false)+
        arrow(155,101,110,122.67,brick,2.5)+arrow(110,122.67,65,144.34,brick,2.5)+
        label(132,53,'两个阻力各为 mg sin θ',brick,14)+
        label(232,157,'PO = L',teal,15)+
        legend(223,'上滑时重力沿坡分量与摩擦力同向，大小相等')
      if(i===2)return loadedSpring(100,false)+
        bright(132.1,133.61,teal)+label(132,159,'M',teal,15)+
        arrow(146,104,218,69.33,teal,3)+arrow(120,110,48,144.67,brick,3)+
        label(106,54,'M 处合力为零',ink,14)+
        label(229,150,'k · OM',teal,15)+label(229,175,'= 2mg sin θ',teal,15)+
        legend(224,'过程Ⅱ，P 到 M 加速，越过 M 后减速')
      if(i===3)return grid(48,36,252,128,21,16)+
        f('M48 100V36L174 100Z',fog)+f('M174 100L300 164V100Z',warm)+
        axis(48,100,336,17,'','',181)+label(57,18,'合力',ink,14)+label(316,88,'上滑距离',ink,14)+
        l(48,36,300,164,blue,2.8)+dash(300,100,300,164,brick)+
        label(42,122,'P',ink,14)+label(174,123,'M',ink,14)+label(230.7,89,'O',ink,14)+
        bright(230.7,128.8,blue)+dash(230.7,100,230.7,128.8,edge)+
        label(95,87,'正功',teal,14)+label(262,122,'负功',brick,14)+
        dim(48,192,174,192,edge)+dim(174,192,300,192,edge)+
        label(111,197,'PM',ink,14)+label(237,197,'PM',ink,14)+
        legend(232,'起点和最高点动能都为零，两块面积相等')
      return legend(26,'沿斜面展开，伸长量向右增大')+
        r(120,83,136,48,fog)+l(36,107,324,107,edge,2)+
        [120,188,256].map((x,j)=>bright(x,107,teal)+
          label(x,76,['O','无需摩擦力','M'][j],ink,14)).join('')+
        arrow(89,125,119,125,brick,2.6)+arrow(289,125,257,125,brick,2.6)+
        dim(120,148,256,148,teal)+label(188,173,'2mg sin θ / k',teal,15)+
        label(68,57,'压缩',brick,14)+label(304,57,'过度伸长',brick,14)+
        legend(226,'静摩擦力可向上或向下，允许静止范围含两个端点')
    },[
      ['先求不接弹簧时的路程',String.raw`由 $\mu=\tan\theta$ 得滑动摩擦力 $f=mg\sin\theta$。上滑总阻力 $2mg\sin\theta$，所以 $\tfrac12mv_0^2=2mgL\sin\theta$，即 $L=v_0^2/(4g\sin\theta)$。`],
      ['接弹簧后找速度最大点',String.raw`在 M 弹力刚好平衡两个阻力，故 $OM=2mg\sin\theta/k$，$PM=L-OM$。过 O 时滑块仍有速度，动能和重力势能都比在 P 时大。摩擦生热量与滑块自身机械能变化是两个量。`],
      ['用合力做功找最远点',String.raw`上滑距离为 $s$ 时，向上合力 $k(L-s)-2mg\sin\theta$ 随 $s$ 线性减小。正、负功抵消时速率又为零，两块三角形等底，故最大位移 $2PM=2L-4mg\sin\theta/k$。`],
      ['静止要满足摩擦限度',String.raw`设弹簧伸长量为 $z$，压缩取负。能静止要求 $|kz-mg\sin\theta|\le mg\sin\theta$，故 $0\le z\le 2mg\sin\theta/k$。滑动会耗散能量，最终静止位置只能在含端点的 OM 段，选 C、D。`]
    ],247)
  }



  {
    function padBench(shift=0){
      const dy=shift
      return table(172,17,341)+
        panel(22,20,12,153,'slate')+ceiling(15,28,81)+
        dynamometer(53,105,.91,-90)+
        l(53,105,53,117+dy,ink,2)+pulley(64,117+dy,11)+
        shelf(95,159,271,13,'sand')+r(95,153,176,6,teal)+
        l(271,164,302,164,ink,2)+winch(319,150,.92)+
        block(207,153,66,48,'sand')+weightStackLocal(207,105)+
        l(64,128+dy,170,128,ink,2)+hinge(170,128,.86)
    }
    function weightStackLocal(x,y){
      return g(x,y,panel(-15,-16,30,16,'slate')+panel(-6,-22,12,7,'ochre'))
    }
    examFigure('P2025-云南-11','慢速电机拉动覆有橡胶皮的长木板，测量木块所受摩擦力',i=>{
      if(!i)return padBench()+
        arrow(193,66,267,66,blue,2.6)+label(225,53,'板向右',blue,14)+
        label(111,112,'线水平',ink,14)+label(305,113,'电机',ink,14)+
        label(114,42,'测力计',ink,14)+legend(223,'按次加砝码，记录总质量和测力计示数')
      if(i===1)return padBench()+outlined(169,128,98,128,teal,2.9)+
        outlined(206,153,277,153,brick,2.9)+
        label(133,111,'1.35 N',teal,15)+label(203,61,'总质量 300 g',ink,15)+
        label(293,103,'摩擦力',brick,14)+
        legend(212,'木板向右滑，静止木块所受摩擦力向右')+
        legend(238,'1.35 N ÷ 2.94 N ≈ 0.459',teal)
      if(i===2){
        const X=m=>49+64*m*9.8,Y=f=>168-71*f
        return grid(49,26,256,142,32,17.75)+axis(49,168,335,16,'','')+
          label(66,17,'f/N',ink,14)+label(304,211,'压力/N',ink,14)+
          rep(5,j=>label(49+64*j,189,''+j,ink,14))+
          [1,2].map(j=>label(29,Y(j)+5,''+j,ink,14)).join('')+
          l(X(0),Y(0),X(.41),Y(.41*9.8*.458),teal,2.7)+
          [1.12,1.35,1.57,1.79].map((f,j)=>bright(X(.25+.05*j),Y(f),brick,4.2)).join('')+
          label(126,52,'斜率约 0.46',teal,15)+
          legend(233,'四次实验中，摩擦力和压力的比值近似不变')
      }
      return padBench(25)+
        dash(65,128,170,128,edge)+
        outlined(170,128,68,152.06,brick,3)+
        arrow(133,137,133,165,blue,2.7)+label(49,160,'向下压',blue,14)+
        label(123,104,'斜拉力',brick,15)+label(206,56,'挂钩偏高',ink,15)+
        legend(213,'张力的水平分量平衡摩擦力')+
        legend(238,'张力还有向下分量，压力大于重力')
    },[
      ['先算表中的比值',String.raw`挂钩与滑轮调平，木块静止，故 $f=F$ 且 $N=Mg$。当 $M=0.300\,\mathrm{kg}$，表中的 $a=1.35/(0.300\times9.80)\approx0.459$。`],
      ['用另外三组核对',String.raw`四组 $\mu$ 分别约为 $0.457,0.459,0.458,0.457$。在实验误差内，滑动摩擦力与压力成正比，动摩擦因数与压力无关。`],
      ['向下斜拉会怎样',String.raw`若细线斜向左下方，夹角为 $\alpha$，则 $F\cos\alpha=\mu(Mg+F\sin\alpha)$。此时 $F$ 大于水平分量，实际压力又大于重力，所以仍算 $F/(Mg)$ 会偏大。`]
    ],254)
    function tube(){
      return ceiling(209,23,314)+
        table(174,21,339)+
        l(263,23,263,65,ink,2.4)+
        p('M84 168L263 65',ink,16)+p('M84 168L263 65',gray,12)+
        p('M85 165L262 63',light,4)+hinge(263,65,.84)
    }
    examFigure('P2025-陕晋宁青-4','均匀钢管一端支在粗糙水平地面，另一端由竖直细绳悬挂',i=>{
      if(!i)return tube()+
        arc(84,168,63,-30,0,edge)+label(172,155,'θ',ink,15)+
        label(304,54,'竖直',ink,14)+label(118,81,'钢管静止',ink,15)+
        legend(221,'地面粗糙，钢管与地面的动摩擦因数为 μ')
      if(i===1)return tube()+outlined(263,65,263,23,teal,3)+
        outlined(84,168,84,126,teal,3)+outlined(173.5,116.5,173.5,200.5,brick,3)+
        label(234,49,'T',teal,15)+label(62,130,'N',teal,15)+label(201,169,'mg',brick,15)+
        legend(228,'先画重力、绳拉力与支持力，三者都竖直')
      return table(147,20,340)+g(128,139,panel(0,-10,179,19,'slate')+r(5,-7,169,4,ivory),-30)+
        bright(128,142,ink)+arrow(128,142,128,49,teal,2.8)+
        label(101,63,'N',teal,15)+dash(47,142,297,142,edge)+
        label(252,128,'水平合力为零',ink,14)+
        label(126,193,'f = 0',brick,16)+legend(228,'没有别的水平力，静摩擦力也只能是零')
    },[
      ['检查各力方向','钢管的重力竖直向下，绳的拉力竖直向上，水平地面的支持力也竖直向上。可能出现的静摩擦力沿水平方向。'],
      ['水平方向列平衡',String.raw`钢管静止，水平方向合力为零。除了待定的摩擦力，没有其他水平分量，故 $f=0$。接触面粗糙只说明它有能力提供摩擦力。`]
    ],244)
    function servoBench(x,y,a){
      return g(x,y,
        shelf(0,0,311,14,'sand')+r(152,-6,147,6,teal)+cart(56,0,'azure')+
        panel(39,-34,34,11,'slate')+r(43,-31,25,5,ink)+r(54,-30,10,3,pale)+
        block(253,-6,61,34,'ochre')+
        l(86,-20,222,-20,ink,2)+hinge(88,-20,.56)+hinge(222,-20,.56),a)
    }
    examFigure('P2026-山东-13','智能小车向左牵引放在橡胶板上的物块，逐时记录拉力',i=>{
      if(!i)return servoBench(25,120,0)+
        arrow(100,62,36,62,blue,2.7)+label(72,48,'小车',blue,14)+
        label(278,60,'200 g',ink,15)+label(175,83,'细线水平',ink,14)+
        label(254,166,'橡胶板',teal,15)+
        legend(209,'小车每隔 0.2 s 记录一次拉力')+
        legend(232,'物块从静止逐渐过渡到匀速直线运动')
      if(i===1){
        const X=z=>50+43*z,Y=v=>165-88*v
        const data=[...Array(11).fill(0),.49,1.03,1.30,1.15,1.06,1.14,1.12,1.09,1.11,1.12,1.11,1.12,1.11,1.11,1.11,1.12,1.10,1.12,1.11]
        return grid(50,33,258,132,21.5,22)+r(X(4),33,86,132,fog)+axis(50,165,336,15,'','')+
          label(38,17,'F/N',ink,14)+label(337,188,'t/s',ink,14)+
          [.5,1,1.5].map(v=>label(29,Y(v)+4,v.toFixed(1),ink,14)).join('')+
          [0,1,2,2.6,4,5,6].map(z=>label(X(z),186,fmt(z),ink,14)).join('')+
          dash(X(2.6),39,X(2.6),165,edge)+l(X(4),Y(1.12),X(6),Y(1.12),teal,2.5)+
          data.map((v,j)=>dot(X((j+1)*.2),Y(v),3,j>=19?teal:blue)).join('')+
          label(102,106,'静止',blue,14)+label(265,52,'约 1.12 N',teal,14)+
          label(266,120,'取稳定段',teal,14)+
          legend(212,'2.8 s 附近有峰值，取 4.0 至 6.0 s 的平稳段')+
          legend(238,'此时水平拉力与滑动摩擦力平衡')
      }
      return servoBench(26,153,-9)+
        outlined(244,95,185,104.34,blue,2.8)+outlined(270,91,247,94.64,brick,2.8)+
        outlined(267,102,349,89.01,teal,2.8)+
        label(170,90,'拉力',blue,14)+label(265,57,'重力沿坡分量',brick,14)+
        label(315,134,'摩擦力',teal,14)+
        label(70,187,'左低',ink,15)+label(278,176,'右高',ink,15)+
        legend(229,'沿坡向左下滑，重力分量分担拉力')
    },[
      ['避开起动阶段',String.raw`由题设知 $t<2.6\,\mathrm s$ 时物块仍静止。峰值附近在起动，选 $4.0$ 至 $6.0\,\mathrm s$ 的匀速段，$f\approx1.12\,\mathrm N$。故 $\mu=f/(mg)\approx1.12/(0.200\times9.8)\approx0.57$。`],
      ['桌面右高会怎样',String.raw`物块向左下滑。匀速时 $F+mg\sin\theta=\mu mg\cos\theta$。若仍按水平面算，$\mu_{\text{测}}=F/(mg)=\mu\cos\theta-\sin\theta$，偏小。`]
    ],252)
    function planer(x,y,k=1,blade=false){
      return g(x,y,crisp(
        panel(-65,-28,130,28,'sand')+r(-61,-23,122,4,'#f3bd77')+
        r(-58,-6,117,3,'#764631')+
        panel(28,-22,11,12,'ochre')+
        g(32,-15,panel(0,-5,40,11,'sand'),42)+
        p('M-52 -17h27l6 3h14M-56 -10h24',edge,1.1)+
        r(2,-28,19,10,ink)+
        (blade?g(6,-2,panel(-5,-67,13,66,'slate')+r(-3,-61,7,50,light)+r(-2,-28,6,18,ivory),28)+
          panel(-3,-33,13,17,'ochre'):'')
      ),0,k)
    }
    function planingSurface(y){
      return table(y,21,339,22)+p('M28 '+(y+7)+'h57l11 -2h66m37 2h132',edge,1.4)
    }
    examFigure('P2026-重庆-13','传统木刨先取下刨刀匀速推行，再装回刨刀做加速运动',i=>{
      if(!i)return planingSurface(152)+planer(169,152,1.46)+
        g(81,81,panel(-8,-61,16,62,'slate')+r(-5,-56,8,41,ivory),23)+
        label(65,102,'刨刀',ink,14)+label(135,142,'刨身',ink,15)+
        arrow(271,49,203,104,brick,3.2)+dash(189,49,271,49,edge)+
        arc(271,49,40,141,180,brick)+label(213,69,'θ',brick,15)+label(269,88,'F',brick,15)+
        legend(230,'取下刨刀时，推力 F 斜向下，与水平成 θ 角')
      if(i===1)return planingSurface(146)+planer(172,146,1.07)+
        outlined(248,49,171,98,brick,3.4)+
        arrow(248,49,171,49,teal,2.5)+arrow(171,49,171,98,teal,2.5)+
        label(216,30,'F cos θ',teal,14)+label(129,78,'F sin θ',teal,14)+
        outlined(171,146,248,146,blue,3)+label(277,132,'f',blue,16)+
        label(177,192,'N = mg + F sin θ',ink,14)+
        legend(227,'水平分量平衡摩擦力，向下分量增大支持力')
      return planingSurface(145)+tint(.34,planer(264,145,.95,true))+planer(100,145,.95,true)+
        arrow(168,61,83,61,blue,3)+label(130,45,'v',blue,15)+label(254,54,'静止',ink,14)+
        dim(100,192,264,192,edge)+label(182,198,'L',ink,15)+
        legend(232,'装回刨刀后，整体质量为 M，用合力冲量求动量增量')
    },[
      ['先求摩擦力，再求质量',String.raw`刨身匀速，水平有 $f=F\cos\theta$，竖直有 $N=mg+F\sin\theta$。代入 $f=\mu N$，得 $m=\frac{F(\cos\theta-\mu\sin\theta)}{\mu g}$。`],
      ['更换研究对象',String.raw`装刀后质量改为 $M$，由静止匀加速，$v^2=2aL$。合力冲量大小等于动量变化量大小，故 $I=Mv=M\sqrt{2aL}$。不必再逐个求推力和阻力。`]
    ],248)
  }



{
teach('P2026-四川-10','倒立时半球能给手多大支撑',i=>{
 if(!i)return road(171)+baseArc(180,171,53)+athlete(180,16,3,[[0,30],[0,25],[0,15],[-8,31],[-15,42],[8,31],[15,42],[-2,8],[-2,2],[2,8],[2,2]])+
 joint(135,143,180,171,225,143)+H(261,143,171,'h')+L(133,171,'R')+cap('双手同高，单手的压力不超过 0.6mg')
 const a=i===1?60:30,[x,y]=xy(141,174,79,a-90)
 return baseArc(141,174,79)+dash(141,174,141,40)+l(141,174,x,y,K,2)+L(154,154,'θ')+
 rays(x,y,[67,a-90,'N'],[67/Math.sqrt(3),a-180,'fₘ',R])+
 (i===1?L(293,143,'右手')+cap('沿半径向外，摩擦沿切线向上时最有利'):
 V(x,y,0,-77,'',T)+L(259,74,'θ＝30°')+cap('两力的合力恰好竖直时，上托效果最好'))
},'只看一只手|设半径与竖直夹角 θ。单手最多上托 N cosθ＋μN sinθ，须达到 mg/2。由 h/R＝cosθ 可逐点检验。',
 '合力朝正上方|两力垂直，合力至多 2N/√3。取 θ＝30°、静摩擦达到上限时合力竖直，故 N 的下限为 √3mg/4。')
teach('P2025-黑吉辽内-12','绳秤的拉力方向与量程',i=>{
 if(!i)return ceiling(65,26,131)+dash(98,26,98,128)+joint(98,26,143,104,143,137)+l(143,104,256,39,R,4)+hangs(143,137)+L(79,90,'30°')+L(264,82,'橡皮筋')+cap('细绳 1 与橡皮筋垂直，杯中放芒果')
 return dash(155,103,101,10)+dash(155,103,297,21)+L(80,47,'绳 1')+
 rays(155,103,[72,90,'',R],[36,-30,'',T])+dash(186,85,227,156)+L(126,157,'总重',R)+
 (i===1?V(155,103,54,31,'',C)+L(257,132,'偏拉')+cap('绿箭头是必需分量，蓝箭头还要负担沿绳分量'):
 dash(155,103,155,15)+V(155,103,-22,-83,'',K)+V(155,103,18,-5,'',C)+L(265,87,'减小夹角')+cap('细绳越接近竖直，所需的垂直分量越小'))
},'比较垂直于绳 1 的分量|校准时 x＝11.60 cm 对应约 106 g。保持绳 1 方向，偏拉仍需提供总重的一半作垂直分量，实际拉力更大，读数偏重。',
 '换角度重新定标|绳 1 与竖直夹角为 α 时，垂直拉力等于总重乘 sinα。调小 α，同样的最大伸长就能测更大的质量。')
teach('P2026-山东-8','正四面体中球的沿杆平衡',i=>{
 if(!i)return p('M26 151L179 24L317 128L214 175L26 151M179 24L214 175',K,3)+dash(26,151,317,128)+
 coil(103,87,248,76,4)+coil(103,87,197,100,4)+coil(197,100,248,76,4,5)+repeat([[103,87],[197,100],[248,76]],a=>B(...a))+cap('同一高度，三球以相同弹簧两两连接')
 return i===1?coil(106,41,254,41)+coil(106,41,180,169)+coil(254,41,180,169)+
 rays(180,169,[71,-120,'kx'],[71,-60,'kx'],[123,-90,'',T])+L(67,121,'俯视')+L(269,133,'60°')+cap('两根弹簧沿等边三角形的两条边拉同一个球'):
 p('M117 26V168H217Z',edge,2.5)+L(82,58,'√2 d')+L(193,165,'d')+rays(163,91,[85,180,'√3 kx',T,30],[60,90,'',R])+
 L(140,139,'mg',R)+L(257,87,'侧看一条棱')+cap('d 为底面外接圆半径，塔高是它的 √2 倍')
},'先俯视|两个 kx 夹角 60°，向水平截面的中心合成 √3 kx。',
 '选沿杆方向|正四面体棱长 √3 d，高 √2 d。支持力垂直于杆，沿杆有 √3 kx×1＝mg×√2，解得 x。')
teach('P2025-广东-10','无人机匀速飞行时的斜拉力',i=>{
 if(i===2)return plane(62,165,'t','F')+f('M62 165V47L262 111V165Z',mint)+l(62,47,262,111,T,3)+L(39,52,'F₀')+L(259,181,'T')+L(163,132,'拉力冲量')+cap('梯形面积给大小，冲量方向沿原斜线')
 return chopper(178,91,1.25)+dash(178,101,31,101)+rays(178,101,[108,150,'F',R])+
 (i?loads(178,101,[0,39,'mg',R,24],[94,-93,'',T])+L(282,67,'空气力')+cap('空气力向右上，正好抵消另外两力的合力'):
 pulse(91,36,163,'匀速')+L(67,128,'30°')+cap('斜拉方向不变，F＝F₀−kt 且始终为正'))
},'合力始终为零|空气力向右的分量为 √3F/2，向上为 mg＋F/2。F 减小时两者之比变化，空气力转向。',
 '面积还要配方向|拉力冲量大小为 (F₀−kT/2)T。重力冲量竖直向下，须和拉力冲量按矢量相加。')
teach('P2026-海南-8','钉子两侧的绳长都计入伸长量',i=>{
 const x=i===2?284:199
 return road(156)+ceiling(46,23,122)+joint(84,23,84,73,x-34,138)+B(84,73,'','slate',6)+L(60,75,'P')+L(62,44,'O')+slab(x,156,'A','sand',68,36)+slab(x,120,'B','jade',38,29)+
 (i?H(30,73,138,'h')+dash(84,138,x-34,138)+L((x+50)/2,90,'L')+V(x-34,138,0,i===2?-50:-60,'',C)+
 cap(i===1?'张力取决于 OP＋L，竖直分量还要乘 h/L':'右移后 h 不变，斜段增长，上拉分量减小'):
 cap('弹性绳的原长 ℓ₀ 比固定段 OP 还短'))
},'整根绳算伸长|张力为 k(OP＋L−ℓ₀)。沿水平方向它拉 A 向左，地面对 A 的静摩擦向右。',
 '把上拉分量写成两项|上拉力 kh＋kh(OP−ℓ₀)/L；因 OP＞ℓ₀，L 增大时它减小。总重不变，地面承压增大。')
teach('P2025-河北-4','光滑孔两侧的张力与槽底支持力',i=>{
 if(!i)return baseArc(176,57,87,0,180)+joint(89,57,176,144,263,57)+B(176,144)+V(263,57,39,-39,'',R)+L(312,48,'F')+road(154)+cap('同一根绳过光滑孔，球始终位于槽底')
 return rays(177,97,[i===2?58:34,-135,'F'],[i===2?58:34,-45,'F'],[82,90,'',R])+L(204,163,'G')+
 (i===1?down(177,97,-34,'N',T,49)+dash(119,39,235,39)+L(280,66,'45°')+cap('左右等张力，水平分量相消，支持力仍可向上'):
 dash(136,56,218,56)+down(177,97,-82,'',T)+L(267,30,'合拉力')+cap('两拉力合力刚好等于重力大小，槽底不再施力'))
},'先定角度|孔光滑，两侧张力相等。为保持水平平衡，右段与左段对称，和竖直方向都成 45°。','找临界|N＋2F cos45°＝G，槽底只能推球。N＝0 时两段绳独自托住重力，F 达到上限。')
teach('P2026-湖北-5','光滑环上的压缩弹簧',i=>{
 if(i===2)return dash(66,45,270,163)+dash(141,174,239,6)+rays(176,109,[61,150,'',C],[61,90,'',R],[106,-60,'',T])+L(92,144,'弹力')+L(199,166,'mg')+L(249,31,'环力')+cap('沿切线投影，重力与弹力的分量正好相消')
 return rings(170,96,73)+dash(97,96,243,96)+coil(243,96,133.5,159)+B(133.5,159)+L(169,82,'O')+L(200,107,'30°')+
 (i?l(170,96,134,159,C,2)+l(170,96,243,96,C,2)+L(282,120,'√3 R')+cap('弦长为 2R cos30°，比原长短了 √3 R'):
 cap('固定端与圆心等高，原长为 2√3 R'))
},'弦长用垂径定理|从圆心向弦作垂线，半弦长 R cos30°，整条弦长 √3 R，弹簧受压。','投影消掉环力|弹簧把球向左下推。沿切线，重力和弹力的分量大小各为原力的一半，故弹力等于 mg，再除以压缩量。')
teach('P2026-贵州-6','肩挑玉米时手也帮忙承重',i=>{
 if(i===1)return rays(170,89,[52,-135,'T'],[52,-45,'手力',T,27],[74,90,'',R])+dash(134,125,206,53)+L(191,154,'mg',R)+cap('取左绳结 O，沿斜绳投影可消去手的作用力')
 return athlete(180,154,3,[[0,-32],[0,-26],[0,-14],[-11,-20],[-22,-13],[11,-20],[22,-13],[-4,-7],[-6,-2],[4,-7],[6,-2]])+
 branch(67,59,226)+repeat([1,-1],j=>{
 const x=180+109*j
 return i?V(x,71,-33*j,33,'T')+down(x,71,33,'',R):
 joint(x,71,x-43*j,114,x-43*j,140)+hangs(x-43*j,140,.9)+L(x,147,'m')
 })+(i?down(180,71,-66,'',T)+L(240,35,'肩的支持力')+cap('两端横向分量抵消，向下各传 mg/2'):
 L(101,37,'45°')+cap('绳子从扁担两端斜向手部，再竖直垂下'))
},'先算绳结|手对结点的力与斜绳垂直，所以 T＝mg cos45°。下方竖绳拉力为 mg。','再看扁担|两端各受向下分量 T cos45°。合起来为 mg，肩膀按牛顿第三定律承受相同大小的压力。')
teach('P2026-湖南-9','牵行两只相接的氦气球',i=>{
 if(i===2)return joint(143,67,180,164,217,67)+B(143,67,'','ochre',37)+B(217,67,'','jade',37)+loads(143,67,[29,76,'T'],[-29,0,'F',R])+cap('正看两绳所在平面，球心距与绳长都不变')
 if(i===1)return loads(143,79,[0,-62,'净浮力',T,-35],[-93,0,'阻力',R,23],[93,62,'',C])+V(143,79,53,62,'',gray)+dash(143,141,236,141)+L(269,123,'较快时')+L(175,167,'较慢时')+cap('侧看两只球，拉力竖直分量不变，水平分量增大')
 return athlete(246,173,1.9,'run')+joint(98,56,270,132,131,33)+B(131,33,'','jade',21)+B(98,56,'','ochre',23)+pulse(183,64,99,'匀速牵行')+cap('两球球心等高，球心连线垂直于前进方向')
},'缓慢变化，用整体平衡|两球的浮力减重力不变，阻力随速度增大。合拉力变大，绳面与水平面的夹角变小。','沿球心连线隔离一球|两绳夹角固定，合拉力增大意味着每根绳都更紧。取球心连线方向的分量，球间挤压力随之增大。')
teach('P2024-重庆-11','戽斗上升时的线角和桶高',i=>{
 if(i===2)return plane(54,161,'t','y')+p('M54 161C114 160 128 40 178 40S233 91 299 91',T,3)+setDot(178,40,'B',T,-10)+setDot(299,91,'C')+L(46,178,'A')+down(178,44,70,'a')+cap('B 是最高点，机械能变化量用起止两点 A 和 C')
 const h=i?103:141
 return joint(70,37,180,h,290,37)+hangs(180,h)+repeat([70,290],(x,j)=>l(x,37,x,i?151:114,K,2)+B(x,37,'','jade')+slab(x,i?173:136,'','slate',22,23))+
 (i?V(180,h,-80,-48,'T')+V(180,h,80,-48,'T')+dash(180,h,180,24)+cap('均匀上升的一段，线更接近水平，单线须拉得更紧'):
 L(180,37,'等高滑轮')+cap('沙桶质量 136.0 g，两侧挂相同砝码'))
},'截取匀速段|设每根线与竖直夹角为 θ。两边水平分量相消，2T cosθ＝Mg；θ 增大时 T 也增大。','区分最高与最终|最高点速度为零，加速度向下。最终静止点 C 比 A 高约 8.4 cm，沙桶机械能增加 MgΔh，约 0.11 J。')
}



{
function sector(x,y,a,b,z,w,c){
 const coords=(r,t)=>xy(x,y,r,t).join(' '),r=z+w,h=z-w
 return p(`M${coords(h,a)}L${coords(r,a)}A${r} ${r} 0 0 1 ${coords(r,b)}L${coords(h,b)}A${h} ${h} 0 0 0 ${coords(h,a)}Z`,edge,1.5,c)
}
teach('P2026-云南-6','移动双钩时要扣掉横梁上的带长',i=>{
 const d=52,a=[42,26,52][i],h=43+Math.sqrt((104-a)**2-(a-26)**2)
 return branch(36,32,288)+D(180-a,180+a,20,'x')+l(180-a,43,180+a,43,C,3)+
 repeat([-1,1],j=>{
 const x=180+a*j
 return l(x,43,180+j*26,h,C,3)+o(x,43,6,honey,K,2)
 })+hangs(180,h,1.15)+D(154,206,h+17,'d')+
 (i===1?repeat([154,206],x=>down(x,h,-48,'T',T,x<180?-22:22))+cap('x＝d 时两边竖直，拉力全用于提包'):
 i===2?dash(232,43,232,h)+D(206,232,h+9,'',R)+L(279,h+15,'(x−d)/2')+cap('当 x 大于 d，每边斜长 (4d−x)/2'):
 cap('轻带总长 4d，包上两个连接点相距 d'))
},'找谷底|设带与竖直夹角 θ，2T cosθ＝mg。挂钩距等于 d 时 θ＝0，每边只需承担一半重量。','看两侧是否对称|sinθ＝|x−d|/(4d−x)。x＝0 与 2d 时水平偏差一样，后者斜段更短，角度更大，拉力也更大。')
teach('P2022-湖南-9','球形飞行器的推力怎样分配',i=>{
 if(i===2)return V(110,154,0,-108,'Mg',T,-30)+V(110,46,81,0,'平飞阻力',R)+V(110,154,81,-108,'')+L(225,113,'1.25 Mg')+cap('最大推力为斜边，竖直分量刚好托住重力')
 return repeat([84,250],(x,j)=>B(x,91,'','azure',26)+L(x,23,j?'全力上升':'关机下落')+
 (i?loads(x,91,[0,55,'Mg',R],[0,j?-69:-55,j?'推力':'阻力',T,-30])+(j?down(x+19,91,14,'阻力',C,32):''):
 down(x+33,91,j?-52:52,'',C)+L(x,168,(j?5:10)+' m/s')))+cap(i?'下落时 100k＝Mg，上升时还需克服 25k':'分别达到匀速，空气阻力大小为 kv²')
},'两次终端速度|关机下落时 100k＝Mg，全力上升时最大推力为 Mg＋25k＝1.25Mg。','平飞用直角三角形|最大水平推力为 0.75Mg，令它等于 kv²。若只以 5 m/s 平飞，改用水平分量 25k 求斜边。')
teach('P2025-海南-8','圆弧上相连的两球怎样绕圆心平衡',i=>{
 const x=116,y=217
 return rings(180,97,74)+dash(93,97,266,97)+joint(x,60,180,97,y,33)+l(x,60,y,33,C,2)+B(x,60,'','ochre')+B(y,33,'','jade')+
 (i===2?down(x,60,49,'P',R,-21)+down(y,33,85,'Q',R,22)+D(x,180,133,'R cos30°')+D(180,y,158,'R cos60°')+cap('取重力作用线到 O 的水平距离作力臂'):
 i?l(x,60,265,146,T,2)+l(y,33,137,171,T,2)+L(279,75,'径向')+cap('把两球和绳看作整体，环力的作用线都过 O'):
 L(83,60,'P')+L(249,34,'Q')+L(131,95,'30°')+L(224,89,'60°')+L(181,116,'O')+cap('两条半径与水平直径的夹角不同'))
},'绕圆心取矩|把绳力作为内力，环的支持力沿各自半径，力矩也为零。','比较两侧力臂|P、Q 的重力力矩大小相等。约去 gR，有 mP cos30°＝mQ cos60°，解出所求比值。')
teach('P2026-浙江（1月）-6','艺术灯两侧吊绳的张力',i=>{
 if(!i)return ceiling(85,28,257)+l(47,108,127,28,edge,3)+l(240,28,309,148,edge,3)+p('M47 108Q140 193 309 148',K,7)+
 repeat([[61,120],[114,148],[174,162],[238,159],[292,152]],z=>B(...z,'','ochre',8))+L(99,107,'45°')+L(253,140,'60°')+cap('两根绳都与水平方向成角，灯整体静止')
 return rays(175,108,[42.4,-45,'F₁'],[60,-120,'F₂'],[82,90,'',R])+
 (i===1?dash(145,56,145,108)+dash(205,78,205,108)+D(145,205,108,'',T)+L(264,111,'水平投影')+cap('两侧的水平投影一样长，向左上那根绳拉力更大'):
 down(175,108,-82,'',T)+L(200,29,'G')+dash(145,56,175,26)+dash(205,78,175,26)+cap('两力合成竖直向上的 G，长度超过任一分力'))
},'先比水平分量|F₁ cos45°＝F₂ cos60°，所以 F₂ 比 F₁ 大。','再比灯重|G＝F₁ sin45°＋F₂ sin60°＝(1＋√3)F₂/2，因此 F₂ 也小于 G。')
teach('P2022-海南-8','拱桥先取一块，再并入相邻块',i=>{
 if(!i)return road(158)+rep(6,j=>sector(178,158,180+30*j,210+30*j,103,28,j%2?ice:honey)+
 L(...xy(178,162,103,195+30*j),j+1+'')+l(...xy(178,158,75,180+30*j),...xy(178,158,131,180+30*j),K,2))+cap('总共六块等形楔块，1 和 6 固定')
 const a=i===1?30:60
 return sector(181,160,270-a,270,92,19,i===1?honey:ice)+L(i===1?158:135,79,i===1?'3':'2＋3')+
 loads(270,113,[i===1?-74:-25,0,'F',R],[0,43,'',K],[i===1?74:25,-43,'',T])+L(271,177,i===1?'m′g':'(m＋m′)g')+
 L(62,91,'法向力')+L(68,116,a+'°')+cap('隔离 '+(i===1?'3 号':'2、3 号整体')+'，左侧推力垂直于接触面')
},'隔离 3 号|左下邻块给它的支持力与水平成 30°，故水平挤压力 F＝m′g cot30°。','把 2、3 号并起来|中间挤压力 F 不变，左侧支持力改与水平成 60°，故 F＝(m＋m′)g cot60°。两式相等即可约去 g。')
teach('P2026-云南-11','用水平仪调平，再在方格上合力',i=>{
 if(!i)return panel(76,15,211,161,'sand')+o(182,93,52,ice,edge,3)+o(182,127,16,white,edge,2)+L(179,67,'液体')+
 repeat([[133,36,'L'],[104,157,'M'],[264,157,'N']],z=>setDot(z[0],z[1],z[2],K,-5))+cap('俯视水平仪，气泡偏向 M、N 所在的一边')
 return grid(93,32,180,144,18,18)+loads(183,32,[-54,94,'F₁',C,-21],[54,50,'F₂',T])+
 (i===1?L(298,129,'0.5 N/格')+cap('从同一点画，读数 3.00 N 的那根画 6 格'):
 dash(129,126,183,176)+dash(237,82,183,176)+down(183,32,144,'',R)+L(209,135,'8 格')+cap('平移两条边，量从原点指向对角顶点的长度'))
},'调平后统一标度|气泡偏高侧，可调高 L 或同时调低 M、N。按每格 0.5 N 把两力画在同一格纸上。','从起点连对角线|两力水平分量抵消，合力约 8 格，按标度折合为 4.0 N。不要量两箭头的间距。')
teach('P2022-河北-7','木板转动时圆柱所受支持力',i=>{
 if(i===2)return plane(43,164,'φ','N')+linePlot(Array.from({length:91},(_,j)=>j),a=>[43+2.85*a,164-119*Math.sin((a+30)*Math.PI/180)],T)+dash(214,45,214,164)+L(214,180,'90°−β')+L(303,180,'90°')+cap('β 为侧视合拉力与板的夹角，曲线只示变化趋势')
 return g(161,169,panel(0,-145,12,146,'sand')+l(-37,-72,0,-136,K,3)+B(-37,-72,'','jade',37)+l(-37,-72,0,-136,K,2),i?31:0)+road(170)+
 (i?rays(166,88,[86,-29,'T'],[86,-149,'N',T],[86,90,'',R])+L(187,160,'mg')+cap('板转角 φ 从竖直量起，合拉力与板夹角 β 固定'):
 dash(172,166,313,166)+L(246,79,'缓慢后转')+cap('侧视圆柱，绳与光滑板之间的夹角不变'))
},'沿板和法向分解|侧视将两绳张力合成 T。沿板 T cosβ＝mg cosφ，垂直板有 N＝mg sinφ＋T sinβ。','消去合拉力|N＝mg sin(φ＋β)/cosβ。φ 从 0 增至 90°，正弦先过峰值再回落，压力也如此。')
teach('P2022-湖南-5','风场中均匀飘带的截面拉力',i=>{
 const pole=wall(61,34,170)+road(170)
 if(!i)return pole+repeat([52,89,126],y=>pulse(107,y,172,''))+L(189,28,'水平恒风')+cap('飘带一端固定，风速不随高度改变')
 return i===1?repeat([88,232],(x,j)=>loads(x,73,[j?83:41,0,'风力'],[0,j?58:29,'重力',R],[j?-83:-41,j?-58:-29,'',T])+L(x,166,j?'两倍长':'短尾段'))+
 cap('截面以下的带越长，两个分量同比例增大'):
 pole+l(68,34,261,169,R,6)+repeat([0,1,2],j=>V(126+59*j,75+41*j,-54,-38,'',T))+L(236,50,'张力方向相同')+cap('每一小段都沿同一方向，稳定后近似直线')
},'取自由端一段|按均匀模型，风力和重力都与取出的带长成正比，截面张力与两力合力方向相反。','移动截面|改变所取长度时，水平力与竖直力之比不变，张力方向就不变。柔带沿张力方向伸展。')
teach('P2024-河北-5','测力计没有承担的那部分球重',i=>{
 if(i===2)return rays(180,91,[48,-120,'N₁'],[48,-60,'N₂'],[83,90,'',R])+dash(156,49,204,49)+down(180,91,-83,'',T)+L(257,160,'剩余 1 N')+cap('两支持力各自的竖直分量都是 0.5 N')
 return ramp(71,171,289,45)+l(75,71,160,120,edge,5)+B(160,87,'','ochre',28)+
 (i?loads(160,87,[0,-54,'1 N',T,-23],[0,87,'2 N',R])+L(260,45,'测力计上拉')+cap('0.20 kg 球重 2 N，测力计承担了其中 1 N'):
 l(160,59,160,18,edge,3)+panel(148,12,24,34,'slate')+L(198,33,'1 N')+L(106,123,'60°')+L(170,166,'30°')+cap('先看两个光滑接触面的法线方向'))
},'先去掉竖直对消的部分|球重 2 N，向上拉力 1 N。剩下 1 N 要两接触面的支持力一起平衡。','用法线找角|两法线都与竖直成 30°，水平平衡给出两力相等，2N cos30°＝1 N。')
teach('P2024-湖北-6','两艘拖船匀速牵引的绳力与动力',i=>{
 const boat=(x,y,n)=>panel(x-28,y-12,50,24,'slate')+f(`M${x+20} ${y-12}l15 12-15 12Z`,edge)+L(x,y+4,n)
 if(i===2)return loads(213,81,[-87,0,'f',R],[-43.5,25,'',T],[130.5,-25,'',C])+L(140,127,'缆绳拉力')+L(300,35,'动力')+cap('取上方拖船，绳把它斜向后下方拉')
 return boat(98,96,'S')+dash(130,96,302,96)+
 (i?loads(133,96,[54,-31,'T'],[54,31,'T'],[-108,0,'',R])+L(44,68,'f')+cap('货船只需两根绳共同抵消自己的阻力'):
 repeat([-1,1],j=>l(133,96,235,96+59*j,edge,3)+boat(265,96+59*j,j<0?'P':'Q'))+L(181,92,'30°')+cap('俯视三船，缆绳各偏航向 30°，各船阻力均为 f'))
},'货船定绳力|两个横向分量相消，沿航向有 2T cos30°＝f。','拖船求动力|动力须对抗自身阻力和绳力。沿航向需 f＋T cos30°，侧向需 T sin30°，用勾股定理合成。')
}



{
teach('P2024-贵州-4','竖墙旁横杆与球的接触半径',i=>{
 if(i===2)return loads(185,111,[-96,-72,'',T],[96,0,'墙力'],[0,72,'',R])+dash(89,39,89,111)+L(124,23,'杆的支持力')+L(212,166,'mg')+cap('杆力的竖直投影是自身的 0.6 倍')
 return road(168)+wall(92,16,168)+B(165,82,'','ochre',60)+wall(207,118,168)+hub(213,118)+
 (i?joint(165,82,213,82,213,118)+l(165,82,213,118,R,3)+L(191,69,'0.8R')+L(248,107,'0.6R')+cap('从球心向杆端连线，横向投影是 1.8R 减 R'):
 D(105,213,154,'1.8R')+L(269,129,'横杆')+cap('侧视光滑球，墙和杆只通过法线施力'))
},'先连球心|半径长 R，水平投影 0.8R，勾股定理给竖直投影 0.6R。','用竖直方向平衡|墙只给水平力，故 0.6N＝mg。球对杆的压力与杆对球的支持力等大反向。')
teach('P2022-浙江（6月）-10','轻衣架四根斜杆的地面作用力',i=>{
 if(!i)return repeat([76,280],x=>joint(x-48,153,x,41,x+48,135))+branch(76,34,204)+cable(178,47,178,106)+slab(178,141,'G')+L(74,76,'60°')+cap('透视示意，横杆中点悬挂重物，四根斜杆对称')
 if(i===1)return branch(58,85,244)+down(180,90,80,'G')+repeat([64,89,271,296],x=>down(x,93,-20,'',T))+L(91,56,'两根')+L(272,56,'两根')+cap('每端承担一半，每根的竖直支持力为 G/4')
 return road(160)+joint(104,160,179,30,254,160)+dash(104,160,104,30)+loads(104,160,[45,-78,'合力',T,34],[0,-78,'G/4',C,-31],[45,0,'摩擦',R,17])+L(135,63,'30°')+cap('端视一对杆，地面给单根轻杆的合力沿杆向上')
},'平均分配的是竖直力|重物悬在正中，四脚对称，四个竖直分量相加等于 G。','单根轻杆当二力杆|地面对它的合力沿杆，和竖直方向成 30°。取竖直分量得 F cos30°＝G/4。')
teach('P2024-浙江（1月）-6','等配重使两条平行线拉力等大',i=>{
 if(i===2)return rays(179,92,[73,-150,'b'],[73,-30,'c'],[73,90,'',R])+dash(116,55,242,55)+L(205,152,'0.5 N')+cap('只看球 A，已知 c 的水平与竖直分量')
 return ceiling(93,19,159)+cable(126,19,126,63)+joint(53,105,126,63,217,116)+cable(217,116,290,74)+B(126,63,'B')+B(217,116,'A','jade')+L(107,42,'a')+
 (i?V(126,63,-68,39,'d',T,19)+V(217,116,68,-39,'c',T,19)+down(126,63,-50,'',C)+L(174,163,'两球均为 50 g')+cap('合看 A、B，平行的 c、d 绳力矢量和为零'):
 repeat([53,290],(x,j)=>cable(x,j?74:105,x,146)+hub(x,j?74:105)+slab(x,173,j?'Q':'P','slate',25,29))+
 L(87,72,'d')+L(177,76,'b')+L(248,78,'c')+cap('四物等质量，c、d 平行且与水平成 30°'))
},'两球整体求 a|c 和 d 两侧配重相同，各拉 0.5 N，方向相反。b 为内力，a 须承担两球总重。','隔离 A 求 b|c 向右分量为 0.5 cos30°，向上分量为 0.25 N。b 向左补足水平、向上补足 0.25 N，合得 0.5 N。')
teach('P2026-浙江（6月）-4','靠墙直梯的两处接触力',i=>{
 const ladder=g(119,156,panel(0,-7,166,14,'sand')+rep(8,j=>r(12+j*20,-8,6,16,rust)),-55)
 return road(157)+wall(218,12,157)+ladder+
 (i?down(166,86,63,'mg',R,30)+V(216,22,-22,0,'',C)+L(142,27,'墙的推力')+
 (i===2?loads(119,156,[0,-63,'支持力',T,-36],[22,0,'摩擦力',C,22])+cap('梯脚有向左滑的趋势，静摩擦水平指向墙'):
 cap('重力放在重心，光滑墙只能给梯子水平推力')):
 L(276,61,'光滑墙')+L(280,142,'粗糙地面')+cap('侧视静止直梯，只画外界施给梯子的力'))
},'先看上端|重力竖直向下，墙面光滑，上端只受水平向左的支持力。','再画下端|竖直支持力平衡重力，向右的静摩擦力平衡墙的推力。底端两力也可合成一个斜向力。')
teach('P2026-陕晋青宁-2','匀速下潜的仿生机器鱼',i=>{
 const fish=panel(-34,-17,68,34,'azure')+panel(29,-11,15,24,'ochre')+r(18,-8,8,8,K)+panel(-55,-6,24,14,'slate')+r(-61,-15,9,32,orange)+r(-38,6,36,6,white)
 return r(24,20,312,156,ice)+r(24,20,312,5,sea)+g(174,97,fish,28)+
 (i?down(174,97,69,'重力',R,-30)+(i===2?down(174,97,-69,'水的合力',T,44)+cap('水对鱼的所有作用合成一个力，恰好抵消重力'):
 L(89,72,'全部水力？')+cap('把整条鱼看作一个物体，只分重力与水的作用')):
 V(230,107,72,38,'v')+cap('下潜方向示意，运动为匀速直线'))
},'按施力物体分组|鱼的重力来自地球，浮力、阻力和推进作用都来自水。把水给鱼的力先合并。','由运动判合力|匀速直线运动的加速度为零。水的总作用与鱼的重力等大反向，和鱼头朝向无关。')
teach('P2025-福建-1','风动石的底部接触力',i=>{
 const rock=f('M35 166V148L71 136H143L166 124H213L239 133H302V166Z',edge)+f('M122 107V53H148V39H228V54H263V101H237V113H211V125H161V107Z',gray)+r(148,44,67,8,white)+r(124,65,36,9,line)
 return rock+(i?down(183,80,58,'mg',R,29)+
 (i===1?down(183,80,-58,'F₁',T,-25)+cap('无风时，底石的总作用竖直向上'):
 V(183,80,72,0,'风力',C)+V(183,80,-72,-58,'F₂',T)+dash(111,22,183,22)+dash(183,22,183,80)+cap('有风时，竖直分量不变，还要增加水平分量')):
 repeat([52,83],y=>pulse(42,y,71,'',C))+cap('无风与受水平风力时，石头均保持静止'))
},'无风取基准|只受重力和底部巨石的作用，二力平衡，F₁＝mg。','有风画力三角形|底部接触力须同时承担重力并抵消水平风力。F₂ 是直角三角形的斜边，因此比原先大。')
teach('P2025-贵州-4','两侧挂砝码时下拉中间吊环',i=>{
 if(i===2)return twin(180,106,54,54)+down(180,106,76,'外拉力',R,35)+dash(180,106,180,33)+L(146,34,'45°')+cap('水平方向相消，两根绳的竖直分量相加')
 return ceiling(32,18,328)+joint(122,51,180,109,238,51)+D(122,238,33,'d')+H(254,51,109,'d/2')+hub(180,109)+
 repeat([51,309],(x,j)=>cable(x,51,j?238:122,51)+cable(x,51,x,141)+hub(x,51)+hub(j?238:122,51)+slab(x,174,'m')+
 (i?down(x,141,-50,'T',T,j?-24:24):''))+
 (i?cap('先看静止重物，同绳各段张力都是 mg'):
 down(180,119,48,'F')+cap('忽略滑轮摩擦，吊环在中点正下方'))
},'先从绳端入手|端点的重物静止，所以两侧张力都是 mg。吊环相对内侧滑轮的水平与竖直距离均为 d/2。','合成吊环上的两力|两绳各与竖直成 45°。下拉力只需平衡 2mg cos45°，即 √2mg。')
teach('P2025-重庆-1','无人机对称吊钢管时的两段绳',i=>{
 if(i===2)return rays(175,95,[75,-150,'T'],[75,-30,'T'],[75,90,'',R])+dash(110,57.5,240,57.5)+V(110,95,0,-37.5,'半个 T',T,-38)+L(206,159,'mg')+cap('每段张力只有一半朝上，两段的贡献相加')
 return chopper(180,32,1.25)+joint(59,131,180,61,301,131)+cable(180,45,180,61)+panel(49,130,262,19,'slate')+r(53,135,251,5,white)+
 (i?V(59,130,69,-40,'T')+V(301,130,-69,-40,'T')+dash(59,90,59,130)+down(180,140,42,'mg')+cap('取钢管，左右两个水平分量等大反向'):
 dash(180,61,180,131)+L(143,106,'60°')+L(217,106,'60°')+cap('钢管静止且水平，每段绳都和竖直夹 60°'))
},'只看钢管|钢管重力向下，两个斜拉力对称。两端水平分量相消。','竖直分量用余弦|角度从竖直方向量起，2T cos60°＝mg，所以每段张力等于整根钢管的重量。')
teach('P2023-江苏-7','嫦娥五号着陆后的脚垫承压',i=>{
 const feet=[64,118,242,296]
 return road(153)+repeat(feet,x=>l(180,74,x,150,edge,6)+panel(x-16,145,32,9,'ochre'))+panel(125,54,110,53,'slate')+
 panel(144,32,72,36,'ochre')+panel(165,17,30,23,'azure')+r(161,77,38,11,ice)+
 (i?down(180,64,84,'mg/6',R,33)+
 (i===2?repeat(feet,x=>down(x,145,-21,'',T))+cap('四脚对称，月面的四个法向力平分月面重力'):
 L(78,47,'月面重力')+cap('质量 m 不变，月面重力加速度为地面的 1/6')):
 dash(64,148,64,41)+L(82,101,'θ')+cap('四条腿对称倾斜，平坦月面上静止，透视示意'))
},'先换星球|题中 g 是地表值，月面重力为 mg/6。','区分压力和腿内力|四个法向支持力之和等于 mg/6，单脚对地压力等于相应支持力，每脚为 mg/24。')
teach('P2023-广东-2','磁吸机器人贴住外倾船舷',i=>{
 const ship=l(133,172,197,15,edge,12)+dash(133,172,133,53)+L(149,112,'θ')+g(177,98,panel(-10,-25,20,50,'azure')+r(-11,-17,6,33,honey),22)
 return ship+(i?down(177,98,79,'G',R)+
 (i===1?rays(177,98,[84,-158,'磁力',C,29],[54,22,'支持力',T,34])+cap('磁吸与支持力都垂直船舷，大小未必相等'):
 rays(177,98,[73,-68,'',T],[73,112,'',R])+dash(150,166,177,177)+L(242,46,'摩擦',T)+cap('沿壁面向下的重力分量与向上的摩擦力平衡')):
 L(267,114,'壁外机器人')+cap('角 θ 是倾斜船舷与竖直方向之间的角'))
},'选沿壁面方向|机器人静止。磁力和支持力沿法线，均无沿壁分量。','看角度从哪边量|竖直向下的重力与沿壁向下的方向夹 θ，故沿壁分量为 G cosθ，静摩擦等大向上。')
}



{
teach('P2022-重庆-1','玻璃面内漏画的第三个力',i=>{
 return r(31,16,290,157,ice)+p('M47 54L66 29M55 57L70 37M278 154L298 129M291 154L304 137',white,5)+slab(170,106,'','slate',38,38)+loads(170,87,[70,0,'拉力'],[0,70,'mg',R])+
 (i?dash(170,157,240,157)+dash(240,87,240,157)+V(170,87,70,70,'',T)+
 (i===2?V(170,87,-70,-70,'',R)+L(82,68,'摩擦')+cap('摩擦力必须与另两力的合力反向，沿左上方'):
 L(278,153,'合力')+cap('水平、竖直两力一样长，合力沿正方形对角线')):
 cap('工具沿玻璃匀速直线运动，水平拉力等于 mg'))
},'先合已知两力|拉力与重力相互垂直，大小均为 mg，合力斜向右下，大小 √2mg。','用平衡补力|工具匀速直线运动，剩下的摩擦力须抵消合力，因此大小为 √2mg，斜向左上。')
teach('P2022-广东-1','石磨木柄两端的绳怎样拉结点',i=>{
 if(!i)return ceiling(67,21,161)+cable(115,21,115,66)+joint(71,142,115,66,159,142)+branch(59,137,112)+branch(110,147,150)+panel(230,124,84,46,'slate')+ellipse(272,125,42,15,line,edge,3)+hub(272,125)+L(113,103,'60°')+cap('两根下方细绳等拉力，结点 O 静止')
 return rays(179,93,[45,120,'F₁'],[45,60,'F₂'])+dash(179,93,179,173)+
 (i===1?dash(156.5,132,201.5,132)+L(232,104,'30°')+cap('取角平分线，两边的投影都是 F₁ cos30°'):
 down(179,93,78,'合力',T,80)+down(179,93,-78,'F',C)+cap('上绳要平衡两侧沿角平分线的合力'))
},'只取绳结|两个相同拉力夹 60°，各偏离角平分线 30°。横向分量抵消。','按平衡相加|两个向下分量合计 2F₁ cos30°，所以上绳的拉力大小为 √3F₁。')
teach('P2022-辽宁-4','蜘蛛吊点处两条斜丝的水平分量',i=>{
 if(!i)return panel(25,20,310,14,'slate')+joint(55,34,193,111,280,34)+dash(193,34,193,111)+L(164,82,'α')+L(211,78,'β')+
 cable(193,111,193,151)+rep(3,j=>p(`M172 ${139+10*j}l21 8 21 -8`,edge,3))+B(193,155,'','slate')+cap('水管水平，左丝与竖直夹角 α 大于 β')
 return loads(178,110,[-67,-37,'F₁'],[67,-59,'F₂'],[0,69,'',R])+L(207,161,'下拉')+
 (i===1?dash(111,73,111,110)+dash(245,51,245,110)+V(178,110,-67,0,'',T)+V(178,110,67,0,'',T)+cap('下方蛛丝竖直，只有两斜丝贡献水平力'):
 dash(178,110,178,17)+down(111,110,-37,'',T)+down(245,110,-59,'',T)+L(284,86,'更大')+cap('水平分量相同，越接近竖直的那根竖直分量越大'))
},'取结点看水平|α、β 从竖直量起，水平方向平衡给出 F₁ sinα＝F₂ sinβ。','从同样宽度比较|α 大，sinα 也大，所以 F₁ 较小。两者水平分量一样，F₁ 的竖直分量较小。')
teach('P2023-河北-4','水平轻杆两端靠着垂直的斜面',i=>{
 if(i===2)return rays(173,97,[71,-60,'左',T],[41,-150,'右'],[82,90,'',R])+dash(137.5,76.5,173,15)+dash(208.5,35.5,173,15)+L(152,166,'mg')+cap('合成向上的 mg，两个支持力就是互相垂直的两边')
 return joint(35,64,210,165,293,21)+cable(80,90,253,90,7)+B(123,90,'','jade')+
 (i?V(80,90,35.5,-61.5,'',T)+V(253,90,-35.5,-20.5,'')+down(123,90,82,'mg',R,-30)+cap('取球和杆整体，支持力各自垂直于所在平面'):
 dash(47,165,210,165)+L(132,158,'30°')+L(67,78,'A')+L(271,96,'B')+cap('光滑斜面互相垂直，杆水平，球的质量为 m'))
},'去掉杆与球间内力|整体受重力和两个光滑面的支持力。两面互相垂直，两支持力也垂直。','投影到左支持力方向|左法线和竖直夹 30°。另一支持力投影为零，故左力＝mg cos30°。')
teach('P2023-重庆-1','牙齿的两股等大牵引力',i=>{
 const tooth=p('M156 20H204V49L194 75L180 57L165 75L156 49Z',edge,3,white)
 return tooth+rays(180,49,[i?66:110,124,'F'],[i?66:110,56,'F'])+
 (i?dash(180,49,180,167)+dash(143,104,217,104)+
 (i===1?L(238,76,'α/2')+L(264,121,'横向抵消')+cap('画角平分线，把任一牵引力分到这条线和横向'):
 down(180,49,110,'合力',T,96)+dash(143,104,180,159)+dash(217,104,180,159)+cap('把两段轴向投影首尾相接，就是合力大小')):
 L(180,107,'α')+cap('每根牵引线对同一颗牙施力 F，夹角为 α'))
},'利用对称性|两力等大，合力沿夹角的平分线。每根线和这个方向只夹 α/2。','沿角平分线相加|每力贡献 F cos(α/2)，两力合计 2F cos(α/2)。夹角越小，合力越接近 2F。')
teach('P2022-浙江（1月）-4','欹器注水后能否自行翻转',i=>{
 const bucket=g(173,102,p('M-58 -71L-42 56H42L58 -71',edge,6)+(!i?f('M-48 14H48L42 53H-42Z',sea):''),i===2?21:0)
 return bucket+hub(173,102)+L(136,109,'轴')+
 (i?setDot(i===1?173:188,i===1?134:64,'',R)+L(271,66,'共同重心')+dash(239,66,i===1?173:188,i===1?134:64,R)+
 (i===1?down(173,134,42,'重力',R,35)+cap('重心在轴下时，小偏转产生使桶回正的力矩'):
 down(188,64,92,'重力',R,36)+dash(173,36,173,149)+cap('若重心升到轴上方，稍有倾斜就可能继续翻倒')):
 nozzle(138,31,97)+r(143,28,8,90,C)+cap('水持续流入，桶可以绕水平轴自由转动'))
},'取水和桶整体|注水引起共同重心移动。重心在转轴正下方时，稍微偏转后重力会把桶拉回。','判断平衡的稳定性|重心若移到转轴正上方，稍一偏转，重力作用线便偏到倾倒一侧，力矩可能让偏转增大。')
teach('P2022-上海-2','弯支杆对话筒的作用方向',i=>{
 const mic=g(113,85,panel(-36,-14,68,28,'slate')+panel(-43,-19,23,38,'azure')+r(9,-9,12,8,honey),17)
 return (i?'':road(166)+p('M264 166Q236 113 132 91',edge,9)+panel(229,150,75,16,'slate'))+mic+
 (i?down(113,85,67,'mg',R)+
 (i===1?L(245,73,'只看话筒')+cap('已知重力，还剩支杆对话筒的作用力'):
 down(113,85,-67,'支杆作用',T,44)+cap('两个力等大反向，作用线在同一竖线上')):
 cap('桌上话筒静止，支杆有弯曲'))
},'隔离研究对象|把话筒和底座、支杆分开。话筒只受重力和弯支杆给它的作用。','用二力平衡|话筒静止，支杆作用力必须与重力等大反向，即竖直向上。弯杆的切线方向不能直接当作力的方向。')
teach('P2023-浙江（1月）-2','轻网兜住靠墙足球时的绳拉力',i=>{
 if(i===2)return V(144,153,48,0,'墙力大小',C,22)+down(192,153,-110,'G',R)+V(144,153,48,-110,'',T)+L(129,86,'绳张力')+cap('力三角形示意，斜边大于任一直角边')
 return wall(226,17,176)+cable(226,24,202,79)+B(186,117,'','azure',40)+cable(202,79,156,139)+cable(202,79,214,146)+
 (i?loads(186,117,[-27,0,'墙力',T,-24],[0,64,'G',R],[27,-64,'',C])+L(163,44,'斜拉')+cap('水平有墙力，竖直方向却只能靠绳子承担重力'):
 L(207,25,'A')+L(277,120,'光滑壁')+cap('轻绳斜向墙上固定点，球的重力为 G'))
},'整体隔离球和网|光滑墙只给水平支持力，绳张力向右上，竖直分量等于 G，水平分量等于墙力大小。','看直角三角形|张力的两个垂直分量都非零，故张力既大于 G 又大于墙力。')
teach('P2023-浙江（6月）-6','两半圆柱托住一根光滑圆柱',i=>{
 if(i===2)return loads(174,94,[38.4,-28.8,'Fa',T],[-38.4,-51.2,'Fb',C,-21],[0,80,'G',R])+dash(135.6,42.8,174,14)+dash(212.4,65.2,174,14)+down(174,94,-80,'',T)+cap('两法线垂直，分别把 G 投到两法线方向')
 return road(150)+baseArc(113.33,150,60.33)+baseArc(255,150,32)+o(204,82,52,ice,edge,2)+joint(161.6,113.8,204,82,235.8,124.4)+
 (i?V(161.6,113.8,72,-54,'',T)+V(235.8,124.4,-72,-96,'',C)+cap('相切面的公法线经过圆心，两力沿半径指向 O'):
 down(204,82,61,'',R)+L(144,113,'a')+L(248,118,'b')+L(224,138,'37°')+cap('两条接触半径垂直，右半径与竖直夹 37°'))
},'支持力走公法线|光滑接触没有切向力。两条半径夹 90°，两支持力便是互相垂直的一组轴。','找准 37°|与重力成 37° 的是 Ob，故 Fb＝G cos37°。另一侧 Fa＝G sin37°。')
teach('P2026-江西-7','塔顶三根拉索的空间合力',i=>{
 if(i===1)return rays(177,36,[85,130,'T₂'],[85,50,'T₃'])+dash(122,101,177,166)+dash(232,101,177,166)+down(177,36,130,'',T)+L(204,86,'β')+cap('在 PBC 平面内，两背索合力沿中线 PD')
 return i?joint(76,154,154,32,311,154)+cable(154,32,201,154,7)+V(154,32,-64,100,'背索',T,-27)+V(154,32,92,71,'正索',C)+L(76,171,'D')+L(216,161,'O')+cap('回到桥面中心线的竖直面，垂直 PO 的分量相消'):
 joint(51,154,151,29,318,154)+cable(151,29,91,115)+cable(151,29,197,144,8)+cable(71,134,318,154)+cable(51,154,91,115)+
 repeat([[151,18,'P'],[39,171,'C'],[78,109,'B'],[199,164,'O'],[326,174,'A']],z=>L(...z))+cap('两根等长背索 PB、PC 对称，PA 为正索')
},'先合两根背索|D 是 BC 中点，PB 与 PC 各偏中线 β，合力沿 PD，大小 2T₂ cosβ。','投影到垂直杆方向|正索与 PO 夹 θ−α，PD 与 PO 夹 γ。垂直杆的分量相等，T₁ sin(θ−α)＝2T₂ cosβ sinγ。')
}



{
teach('P2024-浙江（1月）-16','小车纸带的计数间隔和系统误差',i=>{
 if(i===2)return letterDots(86,[27,42,68,111,165,236,323],['0','','','3','4','5','6'])+D(165,323,31,'10T')+D(27,111,122,'15T')+D(111,323,122,'15T')+L(174,164,'计数点间另有 4 个打点')+cap('第 Ⅰ 题，求点 5 速度跨两段，求加速度可跨六段')
 return chainLab(51,201,[],'车','码')+panel(288,54,36,31,'slate')+r(227,73,113,5,warm)+
 (i?pulse(170,71,-84,'拉力',T)+down(51,145,-48,'T',T,-22)+L(220,129,'先通电，再放车')+cap('槽码也要向下加速，绳拉力略小于槽码重力'):
 L(290,41,'打点计时器')+L(202,137,'研究 a、F、M 的关系')+cap('第 Ⅰ 题，小车在导轨上运动并拖动纸带'))
},'先控制变量|研究 a 与力的关系时固定车质量。槽码比车轻得多时，才可用其重力近似车的拉力，直接测绳力更好。',
 '分清周期和计数间隔|计数间隔是 5T。点 5 速度用 (x₆−x₄)/(10T)，前后各取三段则 a＝(x₆−2x₃)/(15T)²。')
teach('P2026-北京-15','桶砂重力与金属丝电流的测量偏差',i=>{
 if(i===2)return joint(127,135,127,53,272,53)+joint(127,135,272,135,272,53)+cable(28,135,333,135)+
 repeat([[72,135,'A'],[192,53,'V']],z=>o(z[0],z[1],19,white,edge,3)+L(z[0],z[1]+5,z[2]))+panel(162,126,69,18,'sand')+pulse(146,88,92,'分流',C)+L(190,162,'金属丝')+cap('第 3 问，电流表还读进了电压表支路的电流')
 return chainLab(47,244)+
 (i?down(47,111,-41,'T',T)+down(47,111,56,'mg',R,42)+L(191,115,'对车 T＝Ma')+L(197,150,'桶砂 mg−T＝ma')+cap('桶砂也要加速，所以重力与车的拉力有差值'):
 L(215,40,'车的质量 M')+L(147,144,'桶砂总质量 m')+cap('第 1 问，已平衡阻力，车与桶砂的加速度大小相同'))
},'消去加速度|两式联立得 T＝mg/(1＋m/M)，要用 mg 近似 T，要求 m 远小于 M。','金属丝电路只看分流|恢复可调电路后，电压表并联在金属丝两端。用表读数 U/I，分母略大，得到的电阻与电阻率均偏小。')
teach('P2026-湖北-12','从左悬绳移 n 个钩码到右悬绳',i=>{
 if(i===2)return twoDoors(63,126,143,'d / t₁','d / t₂')+cap('由两次速度平方差除以 2s，和理论加速度比较')
 return road(84,50,310)+gateHead(156,84)+gateHead(241,84)+cable(39,70,321,70)+photocard(91,84)+
 repeat([39,321],(x,j)=>hub(x,70)+cable(x,70,x,109)+rep(i?(j?13:7):10,n=>panel(x-11,108+5*n,22,5,'ochre'))+
 L(j?264:99,148,i?(j?'10＋n':'10−n'):'10 个'))+
 (i?pulse(94,111,176,'移 n 个',T)+cap('总数一直是 20，右侧比左侧多 2n 个，图示 n＝3'):
 D(156,241,101,'s')+cap('左右等配重，先使同一遮光条通过两门的时间近似相同'))
},'阻力平衡后再移码|两门时间相等意味着近似匀速。从左绳移到右绳，驱动力变为 2nm₀g，总质量仍是 m＋20m₀。','用双门验证正比|v＝d/t，实测 a＝(v₂²−v₁²)/(2s)。理论上 a 与 n 成正比，若图线明显不过原点，先检查导轨倾角。')
teach('P2025-山东-8','斜置挡板使坡内分力再分解一次',i=>{
 if(i===1)return incline(32,66,166,233)+tiltLoad(174,99,-32)+rays(165,85,[86,90,'',R],[73,-122,'',T],[46,148,'',C])+L(99,38,'N₁',T)+L(96,139,'顺坡')+L(191,154,'mg')+cap('侧看坡面，法向压力为 mg cosθ，顺坡力为 mg sinθ')
 const face=p(i?'M33 31L33 165H208V31Z':'M87 31L33 165H208L262 31Z',edge,2,ice)
 return face+cable(128,31,208,165,8)+tiltLoad(162,88,59,'','sand',36,24)+L(151,22,'M')+L(211,181,'N')+L(i?225:284,40,'Q')+L(27,179,'P')+
 (i?loads(174,81,[0,83,'',R],[36.6,61,'',T],[-36.6,22,'',C])+L(271,142,'沿板')+L(280,62,'正看坡面')+L(97,110,'压向板')+cap('向下的顺坡力在坡内还要分出一项压向挡板'):
 L(205,138,'θ')+cap('坡面透视，挡板与坡面垂直，且 MN 与 QN 成 θ'))
},'垂直坡面的压力|挡板垂直坡面，不影响坡面对材料的支持力，第一处摩擦力为 μmg cosθ。','转到坡面内|顺坡分力沿板为 mg sinθ cosθ，垂直板为 mg sin²θ。沿板再减去 μmg cosθ 和 μmg sin²θ，除以 m。')
teach('P2025-广西-12','两辆车从静止通过同一距离',i=>{
 if(!i)return plane(54,148,'F','a')+l(105,148,236,33,T,3)+l(144,148,303,111,C,3)+L(251,32,'M')+L(290,99,'N')+cap('两车实测直线都在横轴正半轴有截距，示意')
 if(i===1)return g(28,88,road(22,0,290)+slab(114,22,'车','jade')+pulse(78,-38,124,'轻推后匀速'),7)+cap('取下牵引重物，逐步垫高一端补偿阻力')
 return plane(46,162,'t','x')+p('M46 162Q112 162 178 41M46 162Q169 162 292 41',edge,3)+dash(46,41,292,41)+dash(178,41,178,162)+dash(292,41,292,162)+L(159,26,'同位移')+cap('分别读出到达相同位移的时间，横坐标比再平方')
},'从截距判阻力|力达一定值才开始加速，需补偿阻力。保持车质量不变，绳与轨道平行，撤去牵引调到轻推后匀速。','比较时间平方|由 x＝at²/2，两车到同一 x 的时间比是 n∶1，故 aM∶aN＝1∶n²。')
teach('P2025-安徽-11','拖纸带的车与升降箱中的力传感器',i=>{
 if(!i)return chainLab(47,173,[],'车','码')+panel(243,50,35,34,'slate')+r(200,68,130,5,warm)+L(282,36,'纸带')+cap('实验一要补偿车运动中受到的阻力')
 if(i===1)return ticker(64,[48,92,136,180,224,268,312])+g(44,147,road(0,0,265)+slab(92,0,'车')+r(115,-16,126,6,warm),-6)+cap('不挂牵引物，车仍拖着纸带，调到相邻点等距')
 return plane(64,97,'Fₙ','a')+l(64,161,261,30,C,3)+l(64,161,286,87,T,3)+L(37,165,'−g')+L(269,47,'m')+L(277,114,'2m')+cap('实验二的箱内物体质量翻倍，斜率减半，截距不动')
},'平衡真实阻力|纸带也有阻力，所以保留纸带，撤去牵引物，调倾斜程度使轻推后的车匀速。','换到升降箱|向上为正，支持力减重力等于 ma。写成 a＝Fₙ/m−g，斜率和纵截距就能分开判断。')
teach('P2025-湖南-11','用频闪位置测黏性液体中的末速度',i=>{
 if(i===2)return r(75,16,207,165,ice)+B(166,90,'','ochre',29)+down(166,90,80,'重力',R,-35)+down(144,90,-28,'浮力',T,-32)+down(188,90,-52,'kDv',C,31)+cap('稳定下落时，浮力与阻力合计等于重力')
 return r(132,10,44,159,ice)+repeat(['5.00','5.49','6.00','6.51','7.02'],(v,j)=>{
 const y=24+(+v-5)*65
 return B(154,y,'','slate',7)+L(194,y+5,'ABCDE'[j])+L(238,y+5,v)
 })+
 (i?H(79,24,155,'2.02 cm')+L(292,90,'2.0 s')+cap('A 到 E 跨 4 次时间间隔，用总路程除以总时间'):
 L(245,181,'单位 cm')+cap('每隔 0.5 s 记录一次球心位置，截取等距段'))
},'多取几段|A 到 E 下降 0.0202 m，历时 2.0 s，平均速度约 0.010 m/s。','终端速度取平衡|球体体积 πD³/6，重力减浮力为 (ρ−ρ₀)gπD³/6，等于 kDv。同材料在同种液体中，末速度正比于 D²。')
teach('P2023-上海-18','单个光电门要测哪两段长度',i=>{
 if(i===2)return slab(152,117,'钩码','sand',56,43)+down(152,96,78,'mg',R)+down(152,96,-51,'拉力',T,-34)+down(244,71,65,'a',C)+cap('钩码向下加速，重力并没有全变成绳的拉力')
 return chainLab(41,258,[104],'','')+
 (i?D(104,258,126,'s')+D(253,263,19,'',R)+L(298,32,'宽 d')+L(181,160,'过门用时 Δt')+cap('挡光宽度给瞬时速度，起点到门的距离给加速度'):
 L(185,46,'静止释放')+L(228,134,'改变悬挂钩码个数')+cap('一辆小车，每次从同一位置释放'))
},'先求测量量|过门速率近似为 d/Δt。由静止释放，a＝(d/Δt)²/(2s)。作 a 对力的图无需另测车质量。','检查拉力近似|对加速下落的钩码，mg−T＝ma，所以 T 略小于 mg。若滑轮偏低，还要考虑绳力沿轨道的分量。')
teach('P2026-河南-11','气垫导轨的加速度，测量与预测分开',i=>{
 if(i===1)return twoDoors(80,134,133,'0.50 m/s','v₂')+L(172,25,'5.10 mm ÷ 10.20 ms')+cap('用遮光条宽除以各自时间，再从速度平方差求加速度')
 return road(150)+g(61,62,road(0,0,246)+
 (i?D(0,244,-27,'L'):photocard(33,0)+gateHead(112,0)+gateHead(195,0)+D(112,195,32,'s')),12)+wall(61,72,150)+wall(288,119,150)+
 (i?dash(63,112,301,112)+H(34,62,112,'h')+cap('两支脚沿导轨相距 L，左端比右端多垫高 h'):
 L(192,160,'气垫导轨')+cap('垫高左支脚，滑块依次通过两道光电门'))
},'运动学测量|遮光条宽 5.10 mm，过门 1 用时 10.20 ms，得 0.50 m/s。同理求 v₂，再算 (v₂²−v₁²)/(2s)。','动力学预测|沿轨道重力分量给 a＝g sinθ＝gh/L。两种结果在误差允许范围内一致，才支持理论。')
teach('P2024-江西-11','加挂钩码后为何偏离小力区直线',i=>{
 if(!i)return chainLab(316,67,[141,236])+L(153,139,'M 从 320 g 换到 720 g')+cap('车沿轨道加速，横轴 F 取悬挂钩码的重力')
 if(i===1)return plane(54,158,'m','a')+linePlot([[0,0],[.02,.26],[.04,.55],[.06,.82],[.08,1.08],[.10,1.36],[.12,1.67],[.14,1.95],[.16,2.2]],([a,b])=>[54+842*a,158-30*b],T)+
 repeat([[.12,1.67],[.14,1.95],[.16,2.20],[.3,3.92]],([a,b])=>bright(54+842*a,158-30*b,R,5))+L(194,49,'丙图，质量 720 g')+cap('横坐标 m＝F/(9.8 N) 的数值，按 kg 计')
 return plane(51,160,'F','a')+linePlot(Array.from({length:31},(_,j)=>j),j=>[51+8.5*j,160-252*j/(32+j)],T)+dash(51,160,201,21)+L(246,99,'考虑 m')+L(147,35,'忽略 m')+cap('理想模型，悬挂物越重，对系统惯性的影响越明显')
},'先按原表补点|丙图第 6 至 8 组横坐标为 0.120、0.140、0.160，对应 1.67、1.95、2.20 m/s²。','对运动系统列式|平衡阻力后，mg＝(M＋m)a。只有 m 远小于 M 时，分母可近似为 M，a 才近似正比于 mg。')
}



{
teach('P2022-重庆-10','转向坡上的拉力和摩擦力怎么叠加',i=>{
 if(!i)return plane(59,124,'t','W')+p('M59 124Q172 124 285 31',C,3)+p('M59 124Q172 124 285 155',R,3)+
 L(28,43,'18')+L(32,159,'−6')+dash(59,31,285,31)+dash(59,155,285,155)+cap('拉力沿 45° 坡向下，等于滑动摩擦大小，功以 J 计')
 return incline(45,88,169,214)+tiltLoad(167,90,-45)+V(157,80,-84,84,'',R)+L(65,143,'重力沿坡')+
 V(157,80,28,-28,'',C)+L(218,43,'摩擦')+
 (i===1?V(170,93,-28,28,'拉力',T,22)+cap('下拉时，拉力和摩擦抵消，只剩重力沿坡分力'):
 V(185,52,28,-28,'',T)+L(259,26,'拉力')+cap('改为上拉，两项阻力各占重力沿坡分力的 1/3'))
},'先比同段功|摩擦与重力的功绝对值之比为 6∶18，所以摩擦等于沿坡重力的 1/3，45° 坡上 μ＝1/3。','再换方向|上拉时按同一直线把两项阻力叠加。合力只剩沿坡重力的 1/3，当重力做功 9 J，合功与动能增量均为 3 J。')
teach('P2023-江苏-11','频闪照片从停下的 B 端读起',i=>{
 if(i===2)return plane(51,161,'t','离 B')+p('M51 161Q133 161 215 37',C,3)+p('M51 161Q161 161 271 37',T,3)+dash(51,37,271,37)+L(203,24,'甲')+L(288,35,'乙')+cap('把上滑倒放，都从 B 以零速出发，甲先到 A')
 return repeat([3,4],(n,j)=>{
 const x=43+150*j
 return g(x,28,cable(0,0,116,138,4)+rep(n+1,k=>g(116*(k/n)**2,138*(k/n)**2,panel(-5,-10,10,10,'slate'),50)))+
 L(x-18,30,'B')+L(x+25,144,j?'乙':'甲')+L(x+67,79,'A')+
 (i?V(x+38,26,116/n**2,138/n**2,'',j?T:C)+L(x+74,25,'首间距'):'')
 })+cap(i?'相同闪光间隔，甲靠 B 的第一段更长':'两张照片都记录同一斜面上的运动，闪光周期相同')
},'看静止端首间距|从 B 零速端顺读或倒读，第一段距离是 ½aΔt²。甲更长，加速度大小更大，对应上滑。','从同一零速端比较|上滑时重力分量与摩擦同向。用 AB＝½a t² 比较，加速度大小更大的甲在 AB 段用时更短。')
teach('P2022-山东-2','冷发射中从推出到点火之前',i=>{
 if(i===2)return plane(46,162,'t','v')+p('M46 162Q113 30 174 30Q237 30 302 157',T,3)+dash(174,30,174,162)+l(129,30,219,30,C,3)+L(229,76,'切线水平')+cap('速度先增后减，最高速处加速度过零，曲线示意')
 return road(171)+wall(133,87,166)+wall(193,87,166)+rocket(169,i?107:150,0,1.3,false)+
 (i?down(132,108,-77,'推力',T,-29)+down(213,62,64,'重力',R,25)+down(259,62,28,'阻力',R,30)+cap('上升时重力和阻力均向下，推力只是一项外力'):
 rep(4,j=>r(152+j*9,151,4,15,sea))+L(84,131,'高压气体')+L(268,50,'稍后再点火')+cap('发射仓用气体推出火箭，速度接近零时点火'))
},'别漏重力与空气阻力|动量变化由合外力的冲量给出，动能变化由合外力的功给出，不能只算高压气体。','找速度转折|火箭先加速上升，再减速上升。推力等于重力与阻力之和时加速度为零，速度和动能达到最大。')
teach('P2026-福建-5','空气阻力制动时减速度和功率',i=>{
 if(!i)return plane(59,155,'t','f')+p('M59 36C93 126 180 135 297 148',R,3)+L(31,39,'20')+L(297,175,'200')+cap('磁浮列车撤动力后，时间单位 s，阻力单位 10⁴ N')
 return repeat([65,139],(y,j)=>emu(173,y,.69)+road(y+2,45,313)+
 (i===1?pulse(114,y-19,j?-34:-85,'f',R):pulse(229,y-13,j?43:77,'v',T)+pulse(114,y-18,j?-20:-65,'f',R)))+
 cap(i===1?'上图较早，下图较晚，阻力减小，减速度随之减小':'两图中阻力与速率同时减小，乘积也在减小')
},'由力看加速度|撤动力后，水平方向仅受空气阻力，|a|＝f/m 随 f 减小，速度仍在下降。','功率还乘速率|阻力做负功，耗散功率取大小 fv。两个正因子都变小，乘积也变小。')
teach('P2025-河南-1','斜绳悬件与无人机相对静止',i=>{
 if(i===2)return repeat([82,232],x=>chopper(x,42)+cable(x,47,x+46,128)+slab(x+46,143,'m'))+dash(33,128,324,128)+D(128,278,169,'水平位移')+cap('不同瞬间的绳倾角相同，零件始终在同一高度')
 return chopper(144,34)+cable(144,42,196,134)+slab(196,146,'m')+dash(144,42,144,152)+
 (i?loads(196,130,[-30,-53,'T',T,-24],[0,53,'mg',R])+
 V(196,130,-30,0,'',C)+L(87,154,'水平合力')+cap('零件同高度向左运动，绳的水平分量提供加速度'):
 pulse(268,90,-55,'向左')+cap('轻绳与竖直有夹角，忽略零件受的空气阻力'))
},'只看零件|竖直加速度为零，绳的竖直分量平衡重力。向左的水平分量不为零，所以零件和无人机都可以加速。','哪个量不变|零件与水平飞行的无人机保持相对静止，高度不变，重力势能不变。')
teach('P2025-陕晋宁青-3','分拣机器人合力图转速度斜率',i=>{
 if(i===2)return plane(48,160,'t','v')+linePlot([[48,98],[128,36],[208,36],[288,98]],a=>a,T)+L(30,99,'1')+L(25,47,'2')+L(254,126,'举例')+cap('若初速 1 m/s，先增加 1，再保持，最后减少 1')
 return plane(59,99,'t',i?'a':'F')+rep(3,j=>l(59+86*j,42+j*57,145+86*j,42+j*57,j===2?R:C,3)+L(145+86*j,117,String(j+1)))+
 L(37,45,i?'1':'20')+L(32,162,i?'−1':'−20')+
 (i?V(72,143,42,-42,'',T)+V(160,143,48,0,'',T)+V(245,50,41,41,'',T)+cap('每一段除以 20，绿箭头提示速度图的斜率符号'):
 dash(145,42,145,99)+dash(231,99,231,156)+cap('质量 20 kg，合力单位 N，时间单位 s'))
},'纵坐标除以质量|三个 1 s 内加速度依次是 ＋1、0、−1 m/s²。力为零的那段只要求速度不变。','初速没有指定|题目只问可能的图像。看斜率正、零、负，首末两段的速度改变量大小相等。')
teach('P2025-甘肃-3','长征火箭起飞首秒的合力',i=>{
 if(i===2)return powerBar(45,'平均推力',300,'600 万 N')+powerBar(98,'重力',250,'约 500 万 N',R)+powerBar(151,'向上合力',50,'约 100 万 N',C)+cap('把向上合力除以质量 5×10⁵ kg')
 return rocket(173,154,0,1.9)+
 (i?down(116,160,-132,'推力',T,-27)+down(226,31,110,'重力',R,32)+L(272,166,'g＝10 m/s²')+cap('质量 500 t＝500 000 kg，重力约 5×10⁶ N'):
 road(176)+L(72,82,'500 t')+L(282,97,'6×10⁶ N')+cap('起飞初始 1 s 质量近似不变，已知平均推力'))
},'吨先换千克|估算时忽略刚起飞的阻力。初始重力约 500 万牛，与推力同一量级。','用差值求加速度|首秒向上平均合力约 100 万牛，除以 50 万千克，得约 2 m/s²。')
teach('P2025-浙江（1月）-5','沙尘稳定下落的速度与时间',i=>{
 if(i===2)return plane(60,162,'t','h')+l(60,37,290,162,T,3)+L(33,42,'20')+L(289,179,'10⁴')+L(214,78,'斜率 −0.002 m/s')+cap('高度用 m，时间用 s，最后除以 3600 换成小时')
 return road(164)+H(72,31,164,'20 m')+B(164,88,'','ochre',7)+
 (i?loads(164,88,[0,-56,'kv',T],[0,56,'mg',R])+L(264,94,'合力为零')+cap('“稳定”说明不再加速，阻力恰好平衡重力'):
 down(201,37,92,'v',C)+L(266,87,'稳定降落')+cap('颗粒质量 2×10⁻¹³ kg，阻力正比于速率'))
},'先找终端速度|由 mg＝kv，阻力系数 k＝10⁻⁹ kg/s，求得 v＝0.002 m/s。','匀速算时间|20 m 除以 0.002 m/s 需 10⁴ s，约 2.8 h，接近 3 h。')
teach('P2022-浙江（6月）-1','把牛顿拆成基本单位',i=>{
 if(i===2)return road(138)+slab(115,138,'1 kg','jade',67)+pulse(115,80,123,'a＝1 m/s²')+pulse(148,121,104,'合力 1 N',T)+cap('1 N 使 1 kg 的物体获得 1 m/s² 的加速度')
 return i?plane(54,156,'t','v')+l(54,156,280,39,T,3)+D(54,280,174,'1 s')+H(280,39,156,'1 m/s')+cap('速度每秒改变 1 m/s，斜率单位就是 m/s²'):
 road(132)+slab(153,132,'m')+pulse(153,80,104,'F')+L(166,166,'加速度 a')+cap('质点受合力而加速，把 F＝ma 两边换成单位')
},'先拆加速度|速度用 m/s，再除以时间 s，得到 m/s²。','再乘质量|由 F＝ma，1 N＝1 kg·m/s²。若少除一次时间，得到的是动量单位。')
teach('P2024-浙江（6月）-2','追蝶小猫脚掌离地前后',i=>{
 const cat=pixels(q=>{
  q(rust,-16,-16,24,13);q(orange,-14,-14,21,10);q(honey,-10,-10,17,6);q(rust,-16,-7,6,7);q(rust,5,-10,5,10);q(orange,-21,-20,6,8);q(orange,1,-23,14,13);q(rust,2,-26,4,4);q(rust,11,-26,4,4);q(K,11,-20,3,3);q(white,10,-15,7,3)
 })
 const y=i===2?84:161
 return road(161)+g(172,y,cat,0,2.8)+o(275,36,9,honey)+o(300,36,9,honey)+r(284,30,7,19,rust)+
 (i?down(161,y-30,42,'重力',R,65)+
 (i===1?down(161,y-30,-92,'支持力',T,-42)+cap('加速向上蹬地，地面对脚掌的支持力大于重力'):
 dash(131,88,204,88)+cap('离地后脚不再接触地面，地面支持力消失')):
 L(82,70,'起跳')+cap('猫从地面向上跃起，追逐空中的蝴蝶'))
},'蹬地要向上加速|以猫为对象，向上的外力主要是地面的支持力。N−mg＝ma，a 向上时 N＞mg。','离地要删接触力|腾空后没有地面对脚的作用。即使猫仍向上运动，忽略空气阻力时也只受向下的重力。')
teach('P2022-上海-11','返回舱开伞后向下减速',i=>{
 const chute=f('M98 76Q180 -47 262 76Z',orange)+p('M140 76Q180 -43 220 76Z',white,3,white)+joint(98,76,180,143,262,76)+panel(151,136,58,31,'slate')
 if(!i)return chute+down(293,49,85,'v')+cap('竖直向下减速，空气阻力随速率减小而减小')
 return repeat(i===1?[167]:[99,258],(x,j)=>loads(x,108,[0,j?-62:-90,'阻力',T,-28],[0,56,'重力',R])+L(x+49,112,j?'稍后':'刚开伞'))+
 (i===1?down(251,69,-34,'a',C)+cap('速度向下而减速，合力与加速度指向上方'):
 cap('重力不变，向上的阻力减小，两力之差也减小'))
},'由减速先判方向|取向上为正，减速下落时阻力 f 大于 mg，向上加速度大小为 (f−mg)/m。','比较前后净力|下降速率变小使阻力变小，净力和加速度大小随之减小，逐渐接近匀速。')
function soccer(x,y,k=1){
 return g(x,y,o(0,0,22,white,edge,2)+f('M-7 -4L0 -10L9 -4L6 7H-5Z',edge)+rep(5,j=>g(0,0,l(0,-9,0,-22,gray,2)+r(-4,-21,8,5,edge),j*72)),0,k)
}
teach('P2022-浙江（6月）-2','足球下落时改变的是哪些量',i=>{
 if(i===2)return repeat([91,216],(x,j)=>soccer(x,50)+down(x,75,j?90:45,j?'2p':'p',C)+L(x-39,55,'m'))+cap('举例，速率加倍，动量大小加倍，球的质量不变')
 return repeat([45,130],(y,j)=>soccer(147,y)+
 (i?L(99,y+4,'m')+down(189,y-17,j?62:31,j?'较快':'较慢',C,34):
 down(192,y-12,j?51:28,'',C)))+
 cap(i?'比较同一只球的质量和速度，惯性大小由质量衡量':'考察下落加速时的足球，区分惯性与运动状态')
},'跟踪同一个球|速度在改变，质量没有变化。经典力学用质量衡量惯性，所以惯性也不随速度而增大。','换成动量试一试|p＝mv，速率越大，动量大小越大。动量可以变，惯性仍不变。')
teach('P2023-浙江（6月）-2','足球入网瞬间的接触力',i=>{
 if(i===2)return repeat([60,134],(y,j)=>soccer(117,y)+L(67,y+3,'m')+pulse(148,y,j?57:143,j?'触网后减速':'飞行中'))+cap('速率减小，质量不变，同一足球的惯性不变')
 return grid(225,19,96,151,12,15)+cable(225,19,225,170,5)+soccer(i?202:117,94)+
 (i?pulse(202,93,-84,'网对球',R)+pulse(225,93,84,'球对网',T)+cap('两力大小相等，方向相反，分别作用于球和网'):
 pulse(113,47,88,'飞向球网')+cap('球离脚后继续飞行，随后与球网接触'))
},'按接触先后画力|球离脚后已不受脚的推力。触网时，球和网之间的力是一对相互作用力，不能相互抵消在球上。','看质量|飞行和触网时速度、受力与形状可变，足球质量没有变，惯性不变。')
}


{
teach('P2025-黑吉辽内-10','两块物体滑过的路程为何相差三倍',i=>{
 if(i===2)return incline(26,39,156,272)+g(39,156,slab(67,0,'甲')+V(58,-50,-57,0,'a甲'),-26)+g(39,156,slab(211,0,'乙','jade'),-26)+V(221,166,-121,0,'地面摩擦',R,-14)+cap('乙停下后，整体的水平加速度只来自甲')
 return plane(53,155,'t',i?'v':'x')+dash(271,32,271,155)+L(271,174,'t₀')+
 (i?f('M53 93L271 31V155H53Z',ice)+f('M53 93L271 155H53Z',mint)+l(53,93,271,31,C,3)+l(53,93,271,155,T,3)+L(30,99,'v₀')+L(302,35,'甲')+L(294,149,'乙')+cap('改画速度图，甲梯形的面积是乙三角形的三倍'):
 p('M53 155Q162 115 271 35',C,3)+p('M53 155Q162 115 271 115',T,3)+dash(53,35,271,35)+dash(53,115,271,115)+L(22,46,'3x₀')+L(28,120,'x₀')+L(292,37,'甲')+L(292,119,'乙')+cap('两块同速下滑，乙在 t₀ 时斜率为零'))
},'读面积|乙末速为零，甲位移为乙的三倍，故甲末速为 2v₀。两块加速度等大反向，沿斜面方程相加得 μ₁＋μ₂＝2 tanθ。',
'整体看水平|乙停前两块等质量且加速度抵消，地面不用提供摩擦。乙停下后只有甲向左加速，地面对斜面的摩擦力向左。')
teach('P2026-陕晋青宁-10','轻绳连着 P、Q，弹簧连着 P、N',i=>{
 const y=i===2?70:80
 return ceiling(86,20,280)+wall(101,20,40)+wall(250,20,40)+p(`M98 ${y}V40Q98 30 108 30H257Q267 30 267 40V${146-y}`,K,2)+hub(108,40)+hub(257,40)+
 slab(98,y,'P','jade',36,25)+slab(267,174-y,'Q','sand',42,30)+coil(98,y,98,363-3*y)+slab(98,388-3*y,'N','jade',36,25)+
 (i===2?H(147,70,80,'xP')+H(147,148,178,'xN')+L(248,148,'xN＝3xP')+cap('绳长不变，P 上升 xP 时弹簧总伸长 4xP'):
 i?down(226,61,44,'g/3',T,-27)+down(139,92,-44,'g/3',T)+down(65,92,83,'g',R,-20)+cap('释放瞬间弹簧为原长，N 先自由下落'):
 L(50,77,'m')+L(312,91,'2m')+L(51,144,'m')+cap('同时释放 N 和 Q，初始弹簧为原长'))
},'比较两个方程|设弹力为 S。N 向下有 maN＝mg−S，P、Q 沿绳有 3maP＝mg−S。初始 S＝0，此后始终 aN＝3aP。','利用位移比例|三块从静止出发，故 xN＝3xP。N 最快时 S＝mg，伸长 mg/k。用速度比 3∶1 和系统机械能守恒求最大速度。')
teach('P2022-河北-9','断绳前后的速度连续，方向会变',i=>{
 if(i===2)return plane(50,100,'t','v')+l(50,100,175,63,T,3)+l(175,63,300,174,C,3)+dash(175,63,175,100)+L(175,120,'T')+L(300,91,'2T')+L(125,46,'gT/3')+L(247,170,'−2gT/3')+cap('只画 P 的速度，向上为正，断绳后斜率变成 −g')
 return ceiling(118,19,220)+wall(164,19,45)+disc(171,44,18)+p('M153 145V44M189 44V83',edge,2)+slab(153,172,'P','jade',31,27)+slab(189,108,'Q','sand',36,29)+
 (i?down(110,158,-49,'g/3',T,-27)+down(250,92,49,'g/3',R)+L(88,70,'m')+L(244,65,'2m')+cap('未断绳时同加速度大小，整体用质量差驱动'):
 dash(66,93,170,93)+L(80,79,'P 最高处')+cap('两物体从静止释放，经过 T 轻绳断开'))
},'求质量比|沿绳有 (mQ−mP)g＝(mQ＋mP)g/3，故 Q 质量为 P 的两倍。断绳时两者速率均为 gT/3。',
 '用图查时刻|从 T 再过 T，P 速度降为 −2gT/3。断绳前上升 gT²/6，后又上升 gT²/18，两段相加就是初始高度差。')
teach('P2026-广西-13','绳与硬杆组成的石料夹具',i=>{
 if(i===2)return slab(163,121,'80 kg','slate',111,57)+down(163,95,79,'800 N')+down(111,104,-19.75,'f₁',T,-20)+down(215,104,-19.75,'f₂',T)+down(289,72,69,'a',C)+cap('只看石料，沿两侧接触面的摩擦力共同向上')
 return cable(170,13,170,42)+stringsClamp()+(i?V(135,77,35,-35,'T')+V(205,77,-35,-35,'T')+cap('静止时每条绳的竖直分量为 400 N'):
 L(191,36,'B')+L(100,86,'C')+L(237,85,'C′')+L(185,115,'O')+cap('局部示意，BCOC′ 为正方形，石料重 800 N'))
 function stringsClamp(){
  return joint(135,77,170,42,205,77)+p('M135 77L211 153L197 167M205 77L129 153L143 167',edge,5)+hinge(170,112)+slab(170,178,'石料','slate',56,32)
 }
},'从静止状态看|绳与竖直方向成 45°。两绳竖直分量平衡 800 N，单绳张力为 400√2 N。','只看下落的石料|由 0.1＝½a×0.2² 得 a＝5 m/s²。向下列 800−f合＝80a，两侧摩擦力合计 400 N。')
teach('P2026-黑吉辽-13','实验舱加速后模拟月球重力',i=>{
 if(i===2)return plane(53,161,'t','v')+p('M53 161L88 37L298 161',T,3)+dash(88,37,88,161)+L(87,177,'0.5 s')+L(147,40,'25 m/s')+D(88,298,137,'减速')+cap('上升时先加速后减速，减速段速度仍向上')
 return wall(55,23,167)+wall(218,23,167)+panel(78,46,129,100,'slate')+r(86,56,113,77,ivory)+slab(142,120,i?'':'设备','sand',49,29)+branch(96,120,90)+
 (i?down(142,104,72,'mg')+down(142,104,-12,'mg/6',T,40)+L(274,119,'减速上升')+cap('只看设备，支持力为重力的六分之一'):
 down(261,135,-89,'F',T)+L(137,30,'舱 500 kg')+cap('上升 6.25 m 后改变电磁力，设备随舱一起运动'))
},'分两次选对象|加速段对舱用 a＝F/M−g＝50 m/s²，求得最大速度 25 m/s。减速段对设备用 mg−mg/6＝ma′。','速度减到零|模拟阶段加速度大小为 5g/6，方向向下。从 25 m/s 减到零，经历 25/(5g/6)＝3 s。')
teach('P2023-湖南-10','用杆连接的两球怎样跟车一起动',i=>{
 if(i===2)return B(162,105,'','jade')+V(162,105,56,56,'杆力',R,26)+down(162,105,-83,'2mg',T)+down(162,105,41.5,'mg',R,-24)+V(162,105,-85,0,'f',C)+L(256,44,'摩擦可换向')+cap('B 受的摩擦力须满足大小不超过 2μmg')
 return road(171)+hub(144,159)+hub(262,159)+wall(92,26,141)+wall(287,26,141)+panel(92,138,208,12,'slate')+cable(116,57,207,127,4)+B(116,57)+B(207,127,'','jade')+L(78,72,'A')+
 (i?V(116,57,93,0,'壁力',T)+V(116,57,-41,-31.5,'',R)+L(294,85,'')+cap('A 的重力靠杆力竖直分量平衡，壁力只能向右'):
 dash(116,57,116,126)+L(135,98,'θ')+L(251,107,'B')+cap('质量 2m 的小车在光滑面上，两球各为 m，杆角不变'))
},'先看左壁|向右为正，整体 a＝F/(4m)。杆对 A 的力水平向左分量为 mg tanθ，左壁必须还能推，即 a≥−g tanθ。',
 '再查底部|杆对 B 的力水平向右，竖直向下分量为 mg。故 f＝ma−mg tanθ，需满足 −2μmg≤f≤2μmg，再与左壁条件取交集。')
teach('P2022-江苏-10','物块返回时 A 和 B 始终贴在一起',i=>{
 const x=i?173:88
 if(i===2)return g(49,166,road(0,0,263)+boxes(123,169,0),-25)+V(172,67,65,-30,'只能推')+V(99,77,-61,28,'弹力？',R)+cap('假设弹簧向下拉 A，B 就得反过来拉住 A')
 return incline(25,39,165,278)+g(39,165,wall(0,-50,0)+coil(12,-14,x-23,-14)+slab(x,0,'A')+(i?slab(x+46,0,'B','jade'):'') ,-25)+(i?V(193,38,-76,35,'返回'):'')+
 cap(i?'最高处轻放 B，A、B 同时由静止沿斜面下滑':'先单独释放 A，压缩的弹簧推动它向上')
},'比较共同加速度|两块沿斜面下滑时，单位质量的重力分量和摩擦相同。若 A 被弹簧向下拉，整体的加速度就比 B 单独滑下更大。',
 '接触力只能推|这时 B 需要 A 拉着下滑，而普通接触不能拉。故最高处弹簧最多恢复原长，上滑途中弹力不反向。')
teach('P2025-广西-9','独竹漂选手与划杆一起减速',i=>{
 const h=i===2?126:75
 return strip(21,155,318,sea,22)+panel(58,145,245,13,'jade')+rep(6,j=>r(83+38*j,145,4,13,pine))+athlete(169,145,2.57,'stand')+cable(92,h+19,256,h-15,5)+
 (i===1?V(164,111,-30,-79,'',T)+down(164,111,79,'mg',R)+V(160,48,-68,0,'a')+L(249,53,'竹的作用力')+cap('竹对人的接触力有水平分量，才能让人减速'):
 i?down(229,68,48,'降低划杆',C,39)+cap('把划杆放低，可让人和杆的总重心下移'):
 V(196,47,80,0,'v')+cap('向右减速滑行，人与竹相对静止'))
},'水平方向|以人和杆为整体，重力竖直向下。水平加速度向左，说明竹的作用力也有向左的分量。','考虑整体重心|保持姿态时，接触合力与重心在同一竖直平面内。手中的杆有质量，放低它能降低整体重心。')
}

{
teach('P2025-北京-6','沿坡向下拉 B，两个接触面怎样受力',i=>{
 if(i===2)return tiltLoad(169,116,-20,'B','jade',72,45)+V(133,107,-86,31,'F',C)+down(164,94,74,'重力')+
 repeat([[147,80,-54,20],[172,71,17,46],[195,111,66,-24],[163,122,-33,-91]],v=>V(...v,'',T))+L(248,40,'接触力共四个',T)+cap('上下各一对支持力和摩擦力，另有拉力与重力')
 return incline(20,42,157,282)+g(42,157,slab(145,0,'B','jade',90,34)+slab(145,-34,'A')+V(100,-17,-63,0,'F'),-20)+
 (i?V(148,62,77,-28,'静摩擦',T)+down(148,62,63,'',R)+cap('A 要静止，B 对 A 必须有沿坡向上的摩擦力'):
 cap('斜面上叠放两块，A、B 都静止不动'))
},'先看 A|只有支持力无法平衡 A 的重力沿坡分量。B 对 A 还有向上的静摩擦力，所以 A 给 B 的摩擦力沿坡向下。','再数 B|下方斜面还要对 B 施加沿坡向上的静摩擦力。两面各两个接触力，再加 F 和重力，合计六个。')
teach('P2025-北京-11','用空气阻力的方向读实验舱运动',i=>{
 if(i===2)return repeat([0,1],j=>{
  const x=89+j*178
  return panel(x-32,77,64,38,'azure')+down(x,68,-41,'v',T)+down(x-10,104,53,'mg',R,-24)+down(x+11,104,j?22:58,'f',C)+L(x,181,j?'接近 t₃':'刚过 t₂')
 })+cap('向上的速度逐渐变小，向下的合力也减小')
 const d='M67 94C93 145 93 170 102 158Q123 95 171 94Q223 94 254 35Q260 27 264 46Q277 79 294 94'
 return plane(47,94,'t','Ff')+p(d,C,3)+repeat([67,100,171,256,294],(x,j)=>L(x,j<2?82:112,['t₁','t₂','t₃','t₄','t₅'][j]))+
 (i?dash(100,94,100,159)+bright(171,94,R)+V(151,147,64,0,'上升',T)+L(251,152,'下降')+cap('t₃ 前阻力为负，舱还在上升，过 t₃ 后开始下降'):
 cap('取向上为正，阻力大小随速率增大而增大'))
},'找阻力换向点|空气阻力与速度方向相反。t₃ 阻力从负变正，说明舱从上升转为下降，t₄ 对应最大下降速率。','再看 t₂ 至 t₃|舱脱离弹射后，重力与空气阻力都向下。加速度大小为 g＋f/m，随阻力减小而减小。')
teach('P2026-江西-14','后壁上的两块物体，谁先下滑',i=>{
 if(i===2)return slab(158,114,'A')+down(158,99,76,'5 N')+down(158,99,-38,'2.5 N',T,-41)+V(184,94,102,0,'10 N')+down(79,54,85,'a',R,-23)+cap('第二段 A 下降时，向上的摩擦力做负功')
 if(i===1)return powerBar(49,'A 需要的最小加速度',280,'40 m/s²')+powerBar(119,'B 需要的最小加速度',140,'20 m/s²',C)+cap('横向支持力 N＝ma，临界静止时 μN＝mg')
 return road(160)+wall(99,26,160)+wall(217,26,160)+branch(111,26,106)+branch(111,147,106)+slab(135,82,'A')+slab(135,136,'B','jade')+V(231,96,82,0,'F')+L(55,70,'μ₁＝0.25')+L(55,124,'μ₂＝0.50')+cap('箱子向右加速，F 从 F₁ 降到 F₂')
},'分清临界条件|第一段 A 恰不下滑，a＝40 m/s²，整体需 F₁＝3×40＋18。第二段 B 临界，a＝20 m/s²。',
 '重算地面压力|第二段 A 只受 2.5 N 摩擦力托举，故地面压力为 27.5 N。A 的竖直加速度为 5 m/s²，1 s 下滑 2.5 m，摩擦功为 −6.25 J。')
teach('P2024-天津-5','斜底小车上的重物加速时怎样分配压力',i=>{
 if(i===2)return V(85,143,186,0,'ma',K,20)+V(85,143,122,-88,'侧板增量',T)+V(207,55,64,88,'',R)+L(280,97,'底板减量',R)+cap('沿侧板法线增加，沿底板法线的反向增加')
 return g(186,153,wall(-11,-149,0),-36)+g(186,153,panel(0,0,112,11,'slate')+B(42,-42,'','ochre',42),-36)+cable(189,153,162,159,5)+hub(162,159)+
 (i?rays(195,94,[69,-126,'底',C],[66,-36,'侧',T],[65,90,'mg',R])+cap('光滑接触面只提供法向力，两个方向互相垂直'):
 V(197,37,117,0,'v')+cap('小车姿态不变，先向右匀速，后向右加速'))
},'先画板的法线|匀速时两板弹力的合力竖直向上。底板法线指向左上，侧板法线指向右上。','只分解新增合力|加速后重力不变，合力新增向右的 ma。把增量沿两法线分解，右上分量为正，左上分量为负。')
teach('P2023-福建-5','小火车的每处连接拉着几节拖车',i=>{
 if(i===2)return repeat([3,2,1],(n,j)=>powerBar(47+j*54,'第 '+(j+1)+' 处',n*90,n===1?'ma':n+'ma',[C,T,R][j]))+cap('加速度相同，连接力与后面拖车的总质量成正比')
 return road(134)+cable(47,124,305,124)+rep(4,j=>cart(45+65*j,134,'sand','',.7)+L(45+65*j,83,''+(4-j)))+emu(304,134,.41)+
 (i?D(23,193,158,'3 节',T)+V(198,56,98,0,'T₁')+dash(207,65,207,133)+cap('只看 2、3、4 三节，内力抵消后只剩 T₁'):
 cap('车头向右拖动四节等质量拖车，忽略阻力'))
},'从第一处切开|T₁ 给三节拖车提供加速度，所以 T₁＝3ma。匀速时 a＝0，三处连接都不用传递拉力。','再切两处|T₂ 只带动两节，T₃ 只带动末节。匀加速时三处连接力依次为 3ma、2ma、ma。')
teach('P2022-海南-12','从电梯下降的加速度图读最大速率',i=>{
 const left='M49 92Q71 156 92 156H119Q128 156 142 92'
 if(i===1)return panel(120,20,106,156,'slate')+r(127,27,92,142,ivory)+athlete(173,164,2.9,'stand')+down(173,107,-60,'N',T)+down(173,107,63,'mg',R)+down(271,73,67,'a')+cap('1 s 时加速度向下，支持力略小于重力')
 return plane(49,92,'t','')+L(68,27,'a')+(i?f(left+'Z',mint)+L(101,55,'约 −1.8 m/s'):'')+p(left+'H180Q194 28 215 28H237Q246 28 269 92',C,2.5)+
 repeat([1,5,7,10],v=>L(49+20*v,113,''+v))+L(24,33,'0.6')+L(23,161,'−0.6')+cap(i?'负加速度段的面积给出从静止到最快时的速度变化':'按手机实测趋势简绘，取向上为正，时间用 s')
},'向下不等于一直失重|从静止下降，1 s 时仍向下加速。10 s 附近加速度向上，尽管人还在下降，却是超重状态。','面积估速率|负加速度段结束时速率最大。按原图将曲边近似成梯形，面积大小约 1.8 m/s。0.56 是加速度量级。')
teach('P2025-安徽-5','定滑轮让两块沿不同方向一起加速',i=>{
 if(i===2)return powerBar(48,'乙的重力',276,'10 N')+powerBar(109,'甲所受摩擦力',138,'5 N',R)+D(159,297,154,'净驱动 5 N')+cap('沿两块各自的运动方向列式后相加，总质量为 2 kg')
 return panel(58,74,170,95,'sand')+road(169)+p('M126 58H239Q249 58 249 68V110',K,2)+hub(239,68)+slab(126,74,'甲')+slab(249,127,'乙','jade',31,28)+
 (i?V(147,44,60,0,'T')+V(103,44,-62,0,'f',R)+down(249,97,-54,'T')+down(249,126,41,'mg')+cap('甲向右，乙向下，两物体的加速度大小相同'):
 cap('木箱静止，甲、乙均为 1 kg，甲与箱面间 μ＝0.5'))
},'两块分别列式|甲向右有 T−f＝ma，乙向下有 mg−T＝ma。甲受到摩擦力向左，反过来它对箱子向右。','沿绳消张力|相加得 mg−μmg＝2ma，代入得 a＝2.5 m/s²。代回乙的方程得张力为 7.5 N。')
}

{
teach('P2026-云南-2','青云电梯上升时的乘客',i=>{
 if(i===2)return road(169)+athlete(165,169,2.85,'stand')+down(165,129,-104,'N',C,-26)+down(165,99,79,'mg')+down(271,126,-69,'a',T)+cap('只看向上加速的一段，支持力大于重力')
 return wall(80,21,165)+wall(173,21,165)+panel(94,105,78,60,'slate')+r(100,111,66,46,ice)+athlete(133,156,1.19,'stand')+H(281,21,165,'260 m')+
 (i?down(219,165,-144,'',T)+L(150,59,'Δt＝100 s')+cap('全程位移除以全程时间，得到平均速度大小'):
 cap('从谷底静止出发，全程 100 s'))
},'看全程|用净上升高度除以用时，得到 260/100＝2.6 m/s。平均速度无需知道中途如何加速。','看局部|加速上升时有 N−mg＝ma，支持力大于重力，乘客处于超重状态。')
teach('P2026-甘肃-4','机器人奔跑时，重心上下起伏',i=>{
 if(i===2)return road(144)+panel(132,123,59,21,'ochre')+down(163,132,-100,'N',T)+down(163,66,77,'mg',R,-26)+L(267,61,'a 向上')+cap('蹬地瞬间，竖直支持力可能大于 450 N')
 return road(155)+machine(164,154)+wall(188,39,98,7)+cable(182,98,190,94,6)+panel(184,35,15,13,'ochre')+r(187,22,8,15,orange)+r(190,17,5,13,R)+
 (i?bright(164,104,R)+p('M36 80Q97 129 164 104T303 104',T,2.5)+cap('重心高度随步伐改变，竖直速度也会变化'):
 L(257,87,'45 kg')+L(258,128,'μ＝0.8')+cap('火炬传递 · 看单脚接触地面的一段'))
},'先问重心是否加速|机器人重心有起伏，竖直合力未必为零。静摩擦也只需不超过 μN，不会始终取最大值。','向上加速时|竖直方向 N−450＝45a。即便此时只有一只脚着地，支持力也可能超过 450 N。')
teach('P2025-浙江（1月）-3','杠铃稳定时与加速举起时',i=>{
 const pose=[[0,-29],[0,-23],[0,-13],[-8,-29],[-8,-38],[8,-29],[8,-38],[-7,-6],[-10,-2],[7,-6],[10,-2]]
 return road(168)+athlete(168,168,3.12,pose)+cable(86,49,250,49,6)+panel(73,27,23,44,'clay')+panel(240,27,23,44,'clay')+
 (i===2?down(76,163,-111,'N',T,-21)+down(264,80,80,'总重力',R,37)+cap('看人和杠铃整体，手和杠铃相互施力抵消'):
 i?down(143,48,-26,'',T)+down(193,48,-26,'',T)+down(168,48,52,'1210 N',R,47)+cap('稳定时，双手向上的作用力合计为杠铃的重力'):
 L(169,27,'121 kg')+cap('手和杠铃之间的一对力分别作用于谁'))
},'稳定时看杠铃|两手对杠铃作用力的竖直分量总计 1210 N。对称时每侧竖直分量 605 N，整只手臂承受的力还要看角度。','加速时看整体|若人与杠铃整体的竖直动量向上增加，地面支持力必须大于两者总重。')
teach('P2023-北京-6','两块向右加速，细线有拉力上限',i=>{
 if(i===1)return road(131)+slab(113,131,'1 kg')+V(136,114,136,0,'T ≤ 2 N')+cap('只看后块，水平向右的合力就是绳的拉力')
 return road(131)+boxes(86,210,131,'1 kg','1 kg')+cable(109,114,187,114)+V(233,114,87,0,'F')+
 (i?D(62,232,60,'合计 2 kg')+cap('两块的加速度相同，整体水平方向只受外力 F'):
 L(146,66,'细线最多承受 2 N')+cap('光滑水平面，左块没有直接受到外力 F'))
},'后块决定上限|细线的最大拉力除以后块质量，可得共同的最大加速度为 2 m/s²。','再看整体|F 要使两块一起加速，质量合计 2 kg。最大外力为 2×2＝4 N。')
teach('P2024-北京-4','飞船对接后怎样推动空间站',i=>{
 const station=panel(65,85,99,36,'slate')+repeat([32,129],y=>panel(82,y,48,48,'azure')+rep(4,j=>r(88+j*11,y+4,2,40,ice)))+wall(102,80,85)+wall(102,121,130)+L(116,108,'M')
 return station+(i===2?V(240,103,-76,0,'接触力')+cap('隔离质量 M 的空间站，它只靠飞船推着加速'):
 rocket(238,103,-90,1.05)+L(213,73,'m')+V(326,103,-67,0,'F')+
 (i?D(63,242,18,'共同加速')+cap('推力使总质量 M＋m 获得相同的加速度'):
 cap('飞船质量 m，空间站质量 M，推力作用在飞船上')))
},'先合起来|对接力属于内力。整体的加速度大小是 F/(M＋m)。','隔离空间站|对空间站单独写牛顿第二定律，飞船给它的推力为 Ma＝MF/(M＋m)。')
teach('P2022-浙江（1月）-7','磁悬浮玩具放在电子秤上',i=>{
 if(i===2)return scaleTray(154,163,2.3)+slab(154,115,'P ＋ Q','jade',118,52)+down(83,120,-66,'N',T,-21)+down(232,54,66,'总重力',R,37)+cap('秤托住整个玩具，内部的磁力和接触力成对抵消')
 return scaleTray(169,173,2.68)+panel(89,99,160,20,'slate')+wall(81,27,119,9)+cable(90,62,218,62,6)+B(117,62)+B(191,62)+L(155,48,'P')+L(272,114,'Q')+
 (i?V(157,62,-31,-42,'',T)+V(157,62,31,0,'',C)+down(157,62,42,'',R)+L(240,40,'斜向磁力',T)+cap('P 还接触左挡板，磁力需要平衡重力和挡板作用'):
 cap('P 离开底面并接触左侧挡板，整体静止'))
},'隔离上方物件|玻璃挡板对 P 的作用力向右，P 所受磁力还应有向左的分量，不能直接把磁力大小当成重力。','合并玩具和底座|两者之间的力成为内力，外力只剩总重力与秤的支持力。平衡时 N＝GP＋GQ。')
teach('P2024-海南-1','返回舱开主伞后向下减速',i=>{
 const dome='M96 81A71 58 0 0 1 238 81Q220 66 203 81Q171 65 133 81Q113 65 96 81Z'
 return f(dome,orange)+p(dome,rust,2)+joint(96,81,167,135,238,81)+joint(133,81,167,135,203,81)+carrier(167,139,1.29)+
 (i===2?down(167,142,-75,'伞拉力',T,39)+down(167,142,42,'mg',R)+cap('合力向上，舱内随舱减速的物体处于超重状态'):
 down(265,71,i?42:84,'v',C)+(i?down(59,149,-72,'a',T,-22)+cap('速度向下却变小，加速度指向上方'):
 cap('主伞张开，返回舱仍向地面运动')))
},'由速度变化定方向|取向上为正，向下速度为负。减速时速度从较大的负值变得更接近零，加速度向上。','检查功的符号|重力与位移同向做正功，伞拉力与位移反向做负功。舱内物体的支持力大于重力。')
}


{
teach('P2025-广西-15','智能分装线把传感器脉冲变为装箱节拍',i=>{
 if(i===2)return belt(33,138,325)+rep(4,j=>cube(74+71*j,138,'M',71))+D(39,110,75,'d')+V(129,53,144,0,'用时 NΔt')+cap('装满一箱恰好前进 d，N 是一箱货物的件数')
 if(i===1)return plane(53,151,'t','F')+rep(5,j=>{
 const d=`M${62+j*48} 151q19 0 21 -112q2 112 21 112`
 return (j===2?f(d,honey):'')+p(d,T,2.5)
 })+D(83,131,172,'Δt')+L(179,133,'I')+cap('接触时间很短，单个脉冲面积是水平冲量大小')
 return g(29,148,belt(0,0,172,19)+rep(4,j=>cube(17+44*j,0,'',17)),-30)+L(29,180,'A')+L(199,95,'B')+motion(178,48,0,82,25)+wall(260,35,86)+down(260,73,42,'',T)+belt(149,151,328,21)+cube(249,151,'M',76)+V(184,40,50,0,'v₀')+cap('斜带送至 B 后平抛，撞上传感器再竖直掉入货箱')
},'由一次碰撞称重|水平速度从 v₀ 变为 0，由动量定理得 I＝mv₀。用单件质量 m＝I/v₀ 去除总质量 M，得到一箱件数 N。',
 '按节拍算平均量|相邻两箱开装相隔 NΔt，水平带速为 d/(NΔt)。斜带功率则用一件增加的机械能与打滑热量之和除以 Δt。')
teach('P2026-福建-16','外力随位移反向变化，物块两次与带共速',i=>{
 if(i===2)return plane(43,151,'x','v')+p('M43 151Q47 88 86 63Q150.5 30 215 63Q290 91 301 151',C,3)+dash(43,63,215,63)+repeat([86,215],(x,j)=>dash(x,63,x,151)+L(x,174,j?'4':'1'))+L(264,70,'带速')+V(61,128,46,0,'f',T)+V(184,91,-61,0,'f',R,19)+V(232,129,54,0,'f',T)+L(297,174,'6')+cap('滑动时摩擦力方向由物块与带的快慢决定')
 if(i===1)return plane(79,51,'x','F')+f('M79 51H260V155Z',peach)+vt([[79,51],[260,155]],R)+dash(79,155,260,155)+L(256,38,'1 m')+L(46,160,'−20 N')+L(214,89,'−10 J')+cap('放大最初 1 m，图线在横轴下方，外力做负功')
 return belt(36,80,211)+cube(91,80,'A')+joint(107,66,292,66,292,154)+pulley(281,77,11)+cube(292,123,'B')+cube(292,173,'C')+V(129,38,70,0,'带速')+cap('撤去挡板后，A 有水平外力 F＝−20x，向右为正')
},'看 F 对 x 的图|从原点到 (6 m，−120 N) 的斜率是 −20 N/m。由三角形面积求最初 1 m 的外力功。',
 '看 v 对 x 的图|1、4、6 m 是分段点。前两处速度相同，整体动能不变，可把 1 到 4 m 单独列功。再对 4 到 6 m 用动能定理。')
teach('P2025-浙江（6月）-16','传送带上的滑痕与入弧后的相对速度',i=>{
 if(i===2)return road(165)+band(197,95,70,-90,90,edge,6)+B(197,33,'','ochre',8)+V(187,33,-121,0,'',C)+L(116,58,'2.2 m/s')+V(227,146,44,0,'0.8 m/s',T)+down(197,33,69,'向心',R)+cap('相对圆心的速率为 2.2＋0.8＝3 m/s')
 if(i)return plane(61,157,'t','v')+l(53,146,69,139,C,2)+l(53,151,69,144,C,2)+f('M61 43V121L205 43Z',peach)+vt([[61,43],[301,43]],T)+vt([[61,121],[205,43]],C)+L(42,49,'5')+L(42,126,'4')+L(208,176,'0.4 s')+L(112,65,'滑痕')+dash(205,43,205,157)+cap('速度差从 1 m/s 降到零，三角形面积为 0.2 m')
 return ramp(137,148,23,82)+tiltLoad(56,101,30,'m')+L(29,60,'P')+belt(137,148,249,21)+band(249,92,56,-90,90,edge,6)+L(136,136,'B')+L(249,136,'C')+L(280,80,'R')+V(145,86,70,0,'5 m/s')+cap('物块从 P 沿斜轨滑下，圆弧轨道能自由移动')
},'相对带面|由落差 1.6 sin30° 得入带速度 4 m/s。以 2.5 m/s² 加速到带速，之后不再打滑。两条速度线间的面积才是滑痕长。',
 '相对圆心|入弧后水平动量与机械能守恒，顶端物块、轨道对地速度为 −2.2、0.8 m/s。向心方程 N＋mg＝m×3²/R 用相对速率。')
teach('P2026-四川-7','绳刚绷直后，甲能否追上乙',i=>{
 if(i===2)return plane(57,154,'t','v相')+f('M57 36L169 154H281Z',mint)+vt([[57,36],[169,154]],R)+vt([[57,36],[281,154]],T)+L(38,42,'u')+L(91,125,'乙',R)+L(228,89,'甲',T)+L(188,139,'差值')+cap('共速后甲少受摩擦，能多走 2u²/g')
 if(i===1)return plane(46,152,'t','v相')+f('M46 152L226 32L301 82V152Z',mint)+vt([[46,152],[226,32],[301,82]])+dash(226,32,226,152)+dash(301,82,301,152)+L(221,175,'撤力')+L(301,175,'绷直')+L(160,127,'绳长')+cap('随带看，绷直前只有乙在动，面积给出绳长')
 return belt(33,125,325)+cube(108,125,'甲',44)+cube(152,125,'乙',44)+V(174,109,101,0,'F')+V(207,46,88,0,'带速',T)+cap('初始两物块相贴，均与传送带相对静止')
},'把带面当参照|乙先加速再减速，绷直前相对带速 g(t₁−t₂)/4，绷直使两块共速 u＝g(t₁−t₂)/8。绳长至少为初段面积 gt₁²/8。',
 '能追近多少|绳随即放松。相对带面，甲、乙减速到停的距离分别为 4u²/g、2u²/g。两者差 2u²/g 小于绳长，故追不上。')
}



{
teach('P2026-海南-18','弹性绳起初松弛，何时开始相对滑动',i=>{
 const x=[114,134,214][i]
 return road(151)+wall(22,84,151)+L(28,74,'O')+plank(x,126,112,'A')+cube(x+14,126,'B')+
 (i?cable(34,139,x,139)+D(34,x,171,i===1?'0.5 m':'0.9 m')+V(x+14,68,82,0,'10 N')+
 (i===1?V(201,101,55,0,'a',T)+cap('绳刚拉直，还没有弹力，之前一起加速 0.1 m'):
 V(x,126,-61.5,0,'7.5 N',R)+V(x,141,-41,0,'5 N',T,21)+cap('对 B，静摩擦力达到上限，仍与板保持相同加速度')):
 p('M34 139q18 -10 40 0t40 0',edge,3)+D(34,114,171,'0.4 m')+V(120,51,124,0,'E')+cap('绳原长 0.5 m，B 带正电，两物体各 1 kg'))
},'先算绳松时|B 受到向右的电场力 qE＝10 N。整体加速度为 5 m/s²，带动板只需 5 N 摩擦力。','卡在刚滑时|B 向右加速度为 10−7.5＝2.5 m/s²，绳拉力为 10−2×2.5＝5 N，伸长 0.4 m。电场做功 5 J，扣去弹性势能 1 J，得共速 2 m/s。')
teach('P2023-辽宁-15','木板带着物块压弹簧，静摩擦何时不够',i=>{
 const x=[30,51,93][i],a=i?x+35:x+14
 return road(152)+plank(x,127,134,'1 kg')+cube(a,127,'4 kg',49)+spring(i?x+134:185,139,320)+wall(320,62,152)+
 (i===2?V(a,81,-68,0,'4 N',R)+V(227,152,-85,0,'5 N',T,26)+D(185,227,57,'x₂')+cap('即将打滑，给物块的静摩擦力已达 4 N'):
 i?V(a,74,72,0,'1 m/s')+V(x+73,152,72,0,'',T)+D(30,51,96,'x₁')+cap('刚接触弹簧，两者第一次共速'):
 V(48,68,103,0,'1.25 m/s')+D(164,185,82,'x₁')+cap('板静止，右端距弹簧 x₁，地面光滑'))
},'接触前|由动量守恒得共速 1 m/s。板被 4 N 摩擦力加速 0.25 s，位移为 0.125 m。',
 '接触后|共同减速时，仅靠摩擦带动物块，减速度最大为 1 m/s²。此时整体合力为 5 N，因此 20x₂＝5。之后用机械能守恒求临界速度。')
teach('P2024-福建-16','两侧都有弹簧，先看带电小球',i=>{
 if(i===1)return B(174,101,'','ochre',18)+down(174,100,-71,'qE',T)+down(174,102,71,'mg')+L(106,104,'T＝0')+cap('初态两弹簧都在原长，绳中张力为零')
 if(i===2)return road(131,20,211)+slab(132,131,'B')+V(109,116,-67,0,'f',R)+joint(155,116,251,116,251,154)+B(251,154)+down(251,154,24,'mg')+down(251,154,-43,'T',C,22)+V(155,76,67,0,'T')+cap('撤场后 C 匀速下降，B 也匀速向右，只画沿绳的力')
 return road(122,18,273)+wall(25,88,123)+spring(38,109,101)+plank(101,97,91,'A')+cube(118,97,'B')+spring(192,109,252)+wall(252,88,123)+joint(134,83,293,83,293,158)+pulley(282,94,11)+B(293,154)+L(267,167,'C')+down(326,162,-92,'E',T,-11)+L(65,84,'M')+L(224,74,'N')+cap('竖直向上的电场只作用于正电小球 C')
},'初态从 A 查起|A 水平两侧弹力均为零，B 对它的摩擦力为零，所以绳中也无张力。由 qE＝mCg 得 E＝2×10⁶ N/C。','匀速段从 C 查起|C 的重力为 2 N，此时与张力平衡。B 向右匀速，滑动摩擦力也为 2 N，除以 B 的重力 4 N 得 μ＝0.5。')
teach('P2024-海南-17','游客走过的距离比滑板长多少',i=>{
 if(i===2)return road(148)+plank(96,123,210,'B')+B(306,110)+D(36,306,48,'游客前进 9 m')+D(36,96,172,'2 m')+D(96,306,172,'板长 7 m')+dash(36,60,36,166)+cap('板也在前进，游客相对板的位移等于板长')
 if(i===1)return road(130)+friction(60,119,320)+B(61,108)+V(61,68,103,0,'v')+D(61,320,160,'16 m')+L(310,105,'停')+cap('从停点倒推，平台上减速度为 2 m/s²')
 return road(152)+band(133,16,111,90,150,edge,5)+B(42,62)+plank(133,127,85,'B')+panel(262,127,77,25,'slate')+H(104,71.5,127,'5 m')+L(26,43,'a')+L(142,114,'b')+cap('游客从 a 静止滑下，经板到达右侧平台')
},'反推两端速度|起点落差 5 m，入板速率 10 m/s。由 v²＝2μgs 得离板速率 8 m/s，所以游客在板上用时 1 s。','同一秒算两次|游客在 1 s 内前进 (10＋8)/2＝9 m。板受 100 N 摩擦力，质量 25 kg，位移为 ½×4×1²＝2 m。两者相减得板长。')
teach('P2024-辽宁-10','从木板速度图的折点补画滑块速度',i=>{
 const y=i?98:153,d=i?20:36
 return plane(77,y,'t','v')+vt([[77,y],[242,y-3*d],[297,y-d]])+dash(77,y-d,297,y-d)+dash(242,y-3*d,242,y)+L(41,y-d+5,'μgt₀/2')+L(223,y+21,'3t₀')+L(300,y+24,'4t₀')+
 (i===1?bright(242,y+3*d,R)+dash(242,y,242,y+3*d)+L(208,166,'滑块',R)+cap('板的斜率突变，滑块上板时速度等大反向'):
 i?vt([[242,y+3*d],[297,y-d]],R)+dash(242,y,242,y+3*d)+L(183,153,'变化量 2μgt₀',R)+cap('红线与蓝线交于 4t₀，红线斜率给滑块加速度'):
 dash(132,y-d,132,y)+L(132,174,'t₀')+cap('只给出了板的速度图，4t₀ 时块与板同速'))
},'折点说明受力改变|恒力不变，只有滑块上板才会使木板的加速度突变。3t₀ 时板速为 1.5μgt₀，滑块初速取相反数。','补出红线|从 −1.5μgt₀ 到 0.5μgt₀ 只用 t₀，滑块加速度为 2μg，所以上表面动摩擦因数为 2μ。')
teach('P2025-江苏-10','放开压缩弹簧，箱内物块向哪边滑',i=>{
 const x=95+i*24,a=215+i*6
 return road(153)+wall(19,63,153)+spring(32,136,x)+plank(x,128,183)+wall(x,76,132)+wall(x+170,76,132)+cube(a,128,'m')+
 (i===1?V(a,68,-70,0,'相对箱',R)+V(x,138,103,0,'箱加速',C,36)+cap('刚释放，箱子向右加速，物块相对箱底向左滑'):
 i?V(a+13,119,48,0,'μmg',T)+down(a,101,-63,'N',C,-22)+cap('只画箱底给物块的力，首次再共速前方向不变'):
 cap('弹簧已压缩，箱外地面光滑，物块不会碰到前后壁'))
},'用相对运动判方向|释放后箱向右运动，物块相对箱向左滑，箱底给物块向右的滑动摩擦力。','找改变摩擦的条件|首次速度相同前，相对速度不会变号。支持力又始终等于物块重力，所以摩擦力大小、方向都不变。')
}



{
teach('P2024-湖南-10','用速度矢量的端点找相遇条件',i=>{
 if(!i)return plane(48,151,'x','y')+B(48,151)+V(48,151,102,0,'v₁',C,24)+V(48,151,100,-59,'v₂',T)+tiltBoard(176,39,115,18)+L(184,31,'L')+L(123,143,'θ')+dash(176,39,306,39)+L(283,35,'α')+cap('光滑水平面，A 沿 x 轴走，B 碰板前后速率为 2 和 1')
 const x=i===1?110:158.08,y=i===1?171:151.08
 return orbital(110,103,68,gray)+arrow(25,103,314,103,K)+V(110,103,131.36,-35.2,'',C)+V(110,103,x-110,y-103,'',T)+cable(x,y,241.36,67.8)+bright(i===1?196.55:206.17,103,R,6)+L(274,58,'碰前',C)+L(x-33,y+9,'碰后',T)+
 (i===1?L(243,127,'平均速度',R)+cap('以 θ＝15° 为例，两段速度按用时加权，端点在连线上'):
 p('M151 144l7 -7l7 7',K,1.8)+L(247,126,'最右交点',R)+cap('连线恰好与单位圆相切，两个速度间的夹角为 60°'))
},'换成速度图|B 的两段速度端点分别在半径 2 和 1 的圆上。相遇要求平均竖直速度为零，连线与水平轴的交点就给出 A 的速度。',
 '把交点推到最右|连线刚好与小圆相切时，半径比 1∶2 给夹角 60°。由反射关系，两速度夹角是 2(θ＋α)，故最优时 θ＋α＝30°。')
teach('P2026-河北-9','千斤顶的侧铰点既向内又向上',i=>{
 if(i===2)return repeat([109,246],(x,j)=>V(x,137,0,-60,'1',T,-19)+V(x,137,j?-60:60,0,'1',C,23)+V(x,137,j?-60:60,-60,'',R)+L(x,47,j?'C':'A'))+cap('分速度单位 mm/s，竖直相同，水平恰好相反')
 return road(171)+panel(139,17,82,18,'slate')+p('M112 103L180 35L248 103L180 171Z',edge,7)+cable(112,103,302,103)+wall(299,96,129,9)+repeat([[112,103],[180,35],[248,103],[180,171]],([x,y],j)=>hub(x,y)+L(x+(j%2===1?18:0),y+(j===3?-3:22),'ABCD'[j]))+
 (i?V(112,103,41,-41,'',C)+V(248,103,-41,-41,'',C)+dash(112,103,112,62)+dash(112,62,153,62)+cap('下端 D 固定，A、C 的速度分别垂直于下方两杆'):
 V(45,103,54,0,'',R)+V(311,85,-52,0,'',R)+L(152,96,'45°')+cap('四杆等长，AC 的长度每秒缩短 2 mm'))
},'从底端看|由左右对称，两个侧点各以 1 mm/s 水平内移。速度与下杆垂直，在 45° 位置竖直分速度也为 1 mm/s。','相对与绝对|侧点高度总是 B 点高度的一半，故 B 上升 2 mm/s。两侧点的速度相减，竖直分量抵消，相对速度水平，大小 2 mm/s。')
teach('P2025-黑吉辽内-6','手向内收，怎样让塔块匀速下落',i=>{
 const w=[120,110,73][i],x=180-w,u=180+w,y=46+Math.sqrt(131*131-w*w)
 return joint(x,46,180,y,u,46)+cube(180,y+23,'',21)+rep(2,j=>hub(j?u:x,46))+
 (i?dash(180,46,180,y)+L(192,y-39,'θ')+V(u,46,i===1?-34:-78,0,'v',C)+
 (i===1?down(180,y+24,33,'u')+cap('沿右绳投影，手向左与塔块向下造成相等的长度变化'):
 cap('越往下，绳与竖直的夹角越小，手的水平速度要越大')):
 V(x,46,76,0,'v')+V(u,46,-76,0,'v')+down(180,y+23,53,'匀速')+cap('两绳等长，两只手保持在同一水平面上'))
},'沿绳长看|设绳与竖直成 θ。手靠近塔块使绳缩短，塔块下降使绳变长。绳长不变，故 v sinθ＝u cosθ。',
 '跟踪几何变化|塔块匀速下落，u 不变，θ 变小，v＝u/tanθ 逐渐增大。')
teach('P2023-浙江（6月）-4','玉兔二号的车辙从直线转为曲线',i=>{
 const rover=g(258,41,panel(-26,-11,51,23,'ochre')+panel(-42,-8,17,18,'azure')+panel(25,-8,17,18,'azure')+rep(3,j=>wheel(j*18-18,16,6))+wall(7,-26,-10,5)+panel(4,-28,16,11,'slate'))
 return rover+cable(103,159,103,103,5)+p('M103 103Q103 42 164 42H211',edge,5)+L(83,164,'O')+L(83,107,'A')+L(199,30,'B')+
 (i===1?V(103,103,0,-54,'',C)+V(118.25,57.25,38,-38,'',T)+V(154,42,54,0,'',T)+cap('沿切线画速度，假定三支箭头一样长，方向仍在变'):
 i?V(103,159,108,-117,'',R)+L(225,111,'位移',R)+cap('从 O 直接连到 B 是位移，沿车辙走过的路程更长'):
 cap('车辙俯视示意，OA 为直线，AB 为曲线'))
},'捕捉转弯|速度同时包含大小和方向。转弯时即使速率不变，方向也会变化，故有加速度。','比较两个量|路程沿实际车辙累加，位移只看首末点。两段平均速度则分别沿 OA 直线和 AB 的连线。')
teach('P2024-山东-7','先拉直松绳，再拉到甲即将启动',i=>{
 const x=[184,230,272][i]
 return road(135)+repeat([57,x],(u,j)=>plank(u-33,110,66)+athlete(u,109,1.9,squat)+L(u,53,j?'乙':'甲'))+V(x+22,98,44,0,'F')+
 (!i?p('M90 122q15 10 30 0t31 0',edge,3)+D(90,151,163,'d')+cap('原长 l 大于初始间距 d，缓慢向右拉乙'):
 i===1?cable(90,122,197,122)+D(90,197,163,'l')+cap('乙向右运动 l−d，克服滑动摩擦，此时绳刚拉直'):
 cable(90,122,239,122)+V(91,112,65,0,'μmg',T)+D(90,197,163,'l')+D(197,239,163,'x')+cap('甲即将启动，绳拉力达到甲所受最大静摩擦力'))
},'分清路程|松弛量是 l−d，临界伸长量由 kx＝μmg 决定。甲还没移动，乙已走 l−d＋x。','分清外力功去向|缓慢拉动，动能变化忽略。摩擦耗能为 μmg(l−d＋x)，弹性势能增量为 kx²/2，两者相加。')
}


{
teach('P2026-贵州-15','无人机水平定高飞行，两次释放模型',i=>{
 if(i===2)return road(166)+B(77,154,'','ochre')+motion(77,34,0,210,120)+B(203,77.2,'','jade')+l(77,154,203,77.2,R,2.5)+D(77,203,165,'vt')+H(297,77,154,'125−5t²')+cap('另设乙从甲落点正上方平抛，红线为瞬时间距')
 return chopper(73,35)+road(159)+H(312,52,159,'125 m')+
 (i?motion(73,52,0,144,107)+motion(131,52,0,147,107,C)+D(217,278,175,'42.4 m')+cap('第二次释放点前移，还要补上射程的差'):
 V(125,35,91,0,'20 m/s')+B(73,59,'甲')+cap('甲、乙各 5 kg，无人机空载 30 kg'))
},'先分解落点差|起飞冲量 600 N·s。放甲后机体加速度 0.2 m/s²，2 s 后机体前进 40.4 m，乙初速多 0.4 m/s。两者都飞 5 s，射程相差 2 m。',
 '距离平方化为二次式|令 z＝t²，距离平方为 v²z＋(125−5z)²。只在 0≤z≤25 内取最小，若 v²≥1250，最近时刻就是乙发射时。')
teach('P2026-山东-17','俯视圆轨道缺口与三片旋转叶片',i=>{
 if(i===1)return wall(233,34,162)+motion(104,34,0,129,128)+B(104,34,'A')+D(104,233,174,'1 m')+H(54,34,162,'筒高')+cap('纵剖面，A 在筒内水平前进一个半径')
 const x=160,y=i?97:128,r=i?69:51
 return o(x,y,r,ice,edge,2)+rep(3,j=>l(x,y,...xy(x,y,r,-120*j),edge,3))+
 (i?arcArrow(x,y,80,-120,0,T,3)+L(239,35,'120°')+V(x,y,-67,0,'',R)+cap('A 入筒与离筒之间恰好换过一片，B 反向进入'):
  o(x,80,48,'none',C,3)+B(x,32,'')+L(181,28,'M')+L(159,149,'O')+L(230,134,'N')+cap('M 与缺口 O 是上方圆轨道的一对直径端点'))
},'从 A 得到两个时间|到缺口的半周长 πR＝3 m，A 在轨道内用时 3 s。筒内平抛的水平距离为 1 m，用时 1 s，故筒高 5 m。',
 '看相反半径|叶片角速度为 2π/3 rad/s。B 也需在 1 s 内无碰撞，入筒位置相对 A 反向，等效起始相位差 60°，故迟 0.5＋k 秒。用反冲动量守恒换成质量比。')
teach('P2023-浙江（6月）-16','平抛与串联弹簧实验，都要追踪测量起点',i=>{
 if(i===2)return ceiling(51,25,129)+coil(90,25,90,76,6,6)+coil(90,76,90,139,6,7)+slab(90,172,'m')+H(161,45,87,'0.78 cm')+H(161,87,154,'1.29 cm')+H(269,45,154,'2.07 cm')+cap('右侧按伸长量单列，两簧串联时总伸长相加')
 return table(63,31,75,75)+wall(284,36,170)+B(75,52)+D(75,284,27,'4x')+
 (i?motion(75,52,0,198,93)+B(273,145)+D(75,273,177,'4x−d/2')+cap('触板时，球心距挡板还有一个半径'):
 rep(4,j=>dash(75+j*52.25,89,75+j*52.25,158))+cap('挡板从紧靠槽末端开始，每次向右移动 x'))
},'横坐标取球心位移|第 4 次板面移动 4x，球心在板左侧 d/2。以点迹下降 y₄ 算时间，初速为 (4x−d/2)√[g/(2y₄)]。',
 '下弹簧的上端也会动|挂一只钩码，下指针移动 18.52−16.45＝2.07 cm，上指针移动 8.53−7.75＝0.78 cm。两者相减才是下弹簧伸长量。')
teach('P2026-浙江（1月）-14','从平滑轨迹读平抛速度，再看油膜边界',i=>{
 if(i===2)return grid(61,29,240,144,24,24)+p('M83 87Q117 17 189 43T280 99Q273 172 179 148T83 87Z',T,2.6)+strip(133,77,24,peach,24)+cap('油膜示意，先数整格，再把超过半格的计入')
 return axesDown(75,30,'x','y')+motion(75,30,0,153,135)+bright(197,110,R)+L(183,115,'A',R)+bright(206,129,T)+L(222,121,'B',T)+
 (i?dash(206,30,206,129)+dash(75,129,206,129)+L(228,63,'11.8 cm')+L(126,147,'19.6 cm')+cap('由平滑曲线上的 B 取坐标，横纵轴比例不同'):cap('A 为一次印迹，B 为平滑曲线上的点'))
},'先看拟合曲线|用曲线上的 B 减小单次印迹偏差。落差 0.196 m 给出 t＝0.20 s，故水平速度 0.118/0.20＝0.59 m/s。',
 '面积误差怎样传递|油膜实验用有效油体积除以覆盖面积。每格面积为 S，面积估计为 (N₁＋N₂)S，若漏算边界格，直径估计会偏大。')
teach('P2023-北京-16','频闪照片没有重垂线，怎样找竖直方向',i=>{
 if(i===2)return axesDown()+V(52,34,77,41,'',C)+V(129,75,84,76,'',C)+V(129,75,77,41,'',gray)+V(206,116,7,35,'',R)+L(248,141,'gΔt²',R)+cap('连续两个等时位移作差，剩下重力加速度的方向')
 return strobe(88,38,210,129,4,(x,y,j)=>(i?dash(45,y,x,y)+dash(x,38,x,y):'')+bright(45,y,R,4))+
 L(45,23,'B')+L(88,23,'A')+cap(i?'同刻等高，A 的相邻水平间距也相等':'A 水平抛出，B 同时从相同高度自由落下')
},'两套间距分开读|同刻等高说明 A 竖直做自由落体，等时水平间距相等说明水平匀速。从 0.8 m 下落约 0.4 s，每 0.04 s 闪一次，空中最多 10 个位置。',
 '平移第一段位移|漏记竖直线时，任取相隔相同时间的三点。第二段减第一段得 (x₂−2x₁，y₂−2y₁)，其横纵分量之比给题图偏角的正切。')
teach('P2025-贵州-11','用连续五帧的位置求初速度和加速度',i=>{
 const X=[0,.0517,.1031,.1536,.204],Y=[0,.0975,.2192,.3657,.5361]
 if(i===2)return repeat([97.5,121.7,146.5,170.4],(n,j)=>strip(79,24+43*j,n*1.36,j<2?C:T)+L(66,37+43*j,fmt(n),K,14,'end'))+cap('竖直间距单位 mm，后两段总和减前两段总和')
 return axesDown()+repeat(X,(x,j)=>{
  const a=52+1100*x,b=34+240*Y[j]
  return (i?dash(a,b,a,169):'')+bright(a,b,C,5)
 })+(i?D(52,276.4,175,'0.204 m'):'')+cap(i?'四段合计 0.20 s，先用总水平位移':'横纵标度不同，每隔 0.05 s 记录一次')
},'横向合并求平均|四个水平间距之和为 0.2040 m，共 4 个时间间隔。两者相除得 1.02 m/s。',
 '竖向分组逐差|第三段比第一段多 2gΔt²，第四段比第二段也多 2gΔt²。两组相差 97.7 mm，除以 4×0.05²，换算得 9.77 m/s²。')
}

{
teach('P2022-北京-17','排球水平飞出，被垫回时速度反向',i=>{
 if(i===2)return V(170,95,88,66,'p前',R)+V(170,95,-88,-66,'p后',C)+V(243,181,-176,-132,'',T)+L(78,142,'Δp',T)+cap('两个动量等长反向，差矢量长为原来的两倍')
 return road(171)+athlete(49,167,2,'turn')+athlete(286,170,1.7,squat)+B(75,44)+B(263,135)+
 (i?motion(75,44,0,188,91)+V(198,44,72,0,'8 m/s')+down(270,44,54,'6 m/s',R,31)+l(198,44,270,98,T,2.7)+cap('甲、乙触球点高度差 1.8 m，飞行 0.6 s'):
 H(110,44,171,'2.5 m')+H(207,135,171,'0.7 m')+V(75,44,80,0,'8 m/s')+cap('甲水平击球，乙在低处垫起排球'))
},'飞行段先求时间|时间由高度差给出，水平距离为 8×0.6＝4.8 m。垫前竖直分量为 6 m/s，合速率 10 m/s，俯角正切为 6/8。',
 '瞬间用动量差|垫后方向恰好反过来，速率没变。球受到的合冲量大小为 2mv＝6 N·s，方向与垫前速度相反。')
teach('P2024-广西-8','台边碰后平抛，分别投影到墙和地面',i=>{
 const x=125,y=46
 return table(57,21,x)+wall(112,64,163)+road(163,112)+
 (!i?pair(46,x,y,'','')+L(45,92,'M')+L(151,71,'N')+V(55,27,53,0,'v')+cap('光滑平台上两个相同小球弹性正碰'):
 strobe(x,y,185,102,3,(a,b)=>i===1?dash(a,b,a,163)+bright(a,163,T):dash(a,b,x,b)+bright(x,b,R))+
 cap(i===1?'地面投影，等时间内的水平位移相等':'墙面投影，竖直间距随时间增大'))
},'正碰后看水平方向|等质量弹性正碰交换速度，N 以 v 水平飞出。地面投影只保留水平运动，投影速率始终是 v。',
 '改看竖直方向|墙面投影消掉水平速度，仍保留竖直加速度 g。它从静止开始，做匀加速直线运动。')
teach('P2025-山东-10','绕圈飞行的无人机向圆形区域投放物品',i=>{
 if(i===2)return powerBar(54,'落地时间',218,'2 s')+powerBar(128,'无人机转过 90°',257,'3π/4 s',C)+cap('最大角速度下，物品先到地面')
 if(i)return rings(167,98,78)+o(167,98,46.8,'none',T,2)+p('M167 98V51.2H229.4Z',C,2.6)+L(141,76,'3 m')+L(204,43,'4 m')+L(211,101,'5 m')+cap('俯视，释放半径和切向射程互相垂直')
 return ellipse(176,55,76,18,'none',edge,2)+chopper(252,55,.72)+ellipse(176,154,127,30,ice,T,2)+dash(176,55,176,154)+H(72,55,154,'20 m')+cap('空中轨道半径 3 m，地面目标半径 5 m')
},'先从侧面转到俯视|由高度 20 m 算得下落 2 s。初速度沿圆的切线，最大射程 √(5²−3²)＝4 m，故释放速率最多 2 m/s。',
 '再比较时间|最大角速度为 2/3 rad/s。在这个角速度下转过 π/2 需要 3π/4 s，略长于下落时间。')
teach('P2026-河南-7','网面投影里的切线角，怎样换成离网距离',i=>{
 if(!i)return grid(32,89,295,72,12,12)+l(32,89,327,89,K,4)+motion(64,37,0,182,52)+B(246,89,'P','jade')+l(185,54,307,124,R,2)+L(304,111,'φ')+cap('网面投影示意，投影在 P 点的切线与上沿夹角 φ')
 if(i===1)return V(50,62,240,0,'v₀ cos45°')+down(290,62,48,'gt')+V(50,62,240,48,'',T)+L(159,147,'tan φ＝0.2')+cap('投影只保留沿网和竖直两个速度分量')
 return l(24,149,329,149,T,5)+V(103,39,110,110,'')+dash(103,39,213,39)+H(76,39,149,'d')+L(174,63,'45°')+cap('改为俯视，垂直球网的速度为 v₀ sin45°')
},'网面内求时间|水平方向沿网分量为 v₀ cos45°，竖直分量为 gt。由 gt＝v₀ cos45° tan φ 求飞行时间。',
 '垂直网面求距离|俯视时轨迹是直线。垂直网面的分量是 v₀ sin45°，乘同一段时间得击球点到球网的距离 4 m。')
teach('P2022-浙江（1月）-17','同一初速度描平抛轨迹，碰后速度要认方向',i=>{
 if(i===2)return road(132)+cart(106,132,'jade')+cart(224,132,'sand')+V(106,76,-77,0,'B 0.800')+V(224,76,56,0,'A 0.200',R)+cap('另一实验，A 向左撞 B 后反弹，速度单位 m/s')
 return p('M20 23L64 67H118',edge,4)+B(41,28,'','ochre',8)+strobe(118,56,172,101,4)+
 (i?D(118,290,173,'x₀')+H(315,56,157,'y₀')+L(288,135,'A')+cap('以出槽时球心为原点，取远处的点减小相对误差'):
 L(118,39,'O')+cap('每次都从斜槽同一高度静止释放'))
},'固定初始条件|只有水平初速相同，各次印迹才属于同一条轨迹。由远点 A 的落差 y₀ 算时间，水平速度为 x₀√[g/(2y₀)]。',
 '另看两车碰撞|取 A 入射方向为正。若碰后仍同向，总动量将大于碰前，故 A 反弹。总动量为 0.300×0.800−0.200×0.200＝0.200 kg·m/s。')
teach('P2022-河北-10','旋转喷嘴分别给内、外圈浇水',i=>{
 if(i===1)return road(152)+wall(62,49,152)+nozzle(78,48,35)+motion(78,48,0,145,104)+motion(78,48,0,244,104,C)+cap('同高时飞行时间相同，远圈要求更高的出水速度')
 if(i===2)return powerBar(59,'每圈盆数',273,'正比于半径 R')+powerBar(130,'同高时单位时间流量',273,'也正比于 R',C)+cap('按同一半径比例放大，浇一圈所需时间相同')
 return repeat([43,76],(rr,j)=>rep([26,46][j],k=>bright(...xy(173,99,rr,360*k/[26,46][j]),j?T:orange,5)))+V(173,99,76,0,'')+L(193,88,'R₂')+cap('俯视两圈密排的等大花盆，喷嘴在圆心')
},'先算半径|平抛 R＝v√(2h/g)，同速时高度比等于半径平方比，同高时速度比等于半径比。',
 '再看每盆分到多少水|同高时单位时间流量 Sv 随 R 增大，盆数也随 R 增大。每盆浇同量的水就需要相同的一圈时间，即相同角速度。')
teach('P2022-海南-15','一球平抛，另一球同时自由落下',i=>{
 if(i===2)return strobe(92,31,216,126,3)+repeat([14,42,70],(h,j)=>H(j===1?36:58,[31,45,87][j],[45,87,157][j],['h','3h','5h'][j]))+rep(3,j=>D(92+72*j,164+72*j,174,'x'))+cap('连续等时的落差比为 1 比 3 比 5')
 return road(162)+pair(89,163,45,'B','A')+
 (i?motion(163,45,0,154,106)+dash(89,45,89,151)+pair(89,317,151,'','')+cap('改变高度或击打力度，两球仍同时落地'):
 V(180,45,88,0,'v')+cap('A 获得水平初速，B 同时由静止释放'))
},'重复实验排除偶然|两球总在同一时刻落地，表明平抛的竖直分运动符合自由落体规律，与水平初速度无关。',
 '反过来判断时间|累计落差为 h、4h、9h，累计时间之比为 1 比 2 比 3。每段水平距离都为 x，所以 v₀＝x/√(2h/g)。')
teach('P2026-广东-5','月面关机滑翔，既要越过坑沿也要落在坑底',i=>{
 const d=i===1?114:266
 return p('M16 89H114V164H304V89H341',edge,6)+chopper(38,29,.53)+D(114,304,177,'3 km')+
 (!i?D(38,114,68,'1.2 km')+H(183,29,89,'1.28 km')+H(231,89,164,'1.6 km'):
 motion(38,29,0,d,135)+L(245,56,i===1?'40 s 过坑沿':'60 s 到坑底'))+
 cap(['关机时水平飞行，月面重力加速度 1.6 m/s²','慢端边界，下降 1280 m 时至少前进 1200 m','快端边界，下降 2880 m 时至多前进 4200 m'][i])
},'从坑沿找下限|降到月面高度需要 40 s。为越过近端边沿，1200/40＝30 m/s 是速度下限的边界。',
 '从坑底找上限|总落差变为 2880 m，需要 60 s。到远端的水平距离为 4200 m，速度上界为 70 m/s。按两个边界筛选。')
}

{
teach('P2022-福建-11','把平抛印迹画成 y 对 x² 的直线',i=>{
 const xs=[35.4,77.6,115.3,156,197.4,233.5],ys=[2.95,6.52,9.27,13.2,16.61,19.9]
 if(i===2)return table(57,35,126)+B(126,46)+axesDown(126,78)+motion(126,46,0,167,94)+H(28,46,78,'偏移')+cap('假设原点记在球心下方，所有 y 都会少同一段')
 return plane(47,164,'x²','y')+repeat(xs,(x,j)=>j!==3||i?bright(47+x,164-6*ys[j],j===3?R:C,4):'')+
 (i?l(47,164,297,38,T,2)+L(234,118,'斜率 k')+L(151,66,'O₄',R)+cap('斜率由整条拟合线求，横纵单位先统一'):
 L(144,36,'O₄ 待补')+cap('横轴 x² 取 cm²，纵轴 y 取 cm'))
},'先补点再拟合|O₄ 的坐标为 (156.0，13.20)。由 x＝v₀t 和 y＝½gt² 消去时间，图线斜率就是 g/(2v₀²)，反解 v₀。',
 '截距检查原点|若仍接近直线却有明显截距，先核对 O 是否对准小球刚离开槽口时的球心高度。')
teach('P2024-安徽-9','沿斜面横向的两力都随时间变化',i=>{
 if(i===2)return V(113,51,100,0,'10 m/s')+down(213,51,100,'10 m/s',R,36)+V(113,51,100,100,'',T)+L(126,138,'合速度',T)+cap('2 s 时，沿坡和横向的速度分量大小相等')
 return plane(47,158,'t/s','F')+L(107,177,'1')+L(167,177,'2')+
 (i?f('M47 158V102L167 46V158Z',mint)+l(47,102,167,46,T,3)+L(78,138,'12 N·s')+L(235,91,'F₁＋F₂＝4＋2t')+cap('两力都沿横向正方向，累计冲量取梯形面积'):
 l(47,102,287,158,R,3)+l(47,158,197,53,C,3)+L(249,134,'F₁')+L(209,45,'F₂')+cap('物块从静止释放，沿斜面向下为 y，横向为 x'))
},'两轴分开|沿坡加速度恒为 g sin30°＝5 m/s²，1 s 下滑 2.5 m。横向两力都沿正方向，合力从 4 N 线性增至 2 s 时的 8 N。',
 '横向靠冲量|0 至 2 s 横向冲量为 12 N·s，除以 1.2 kg 得 vx＝10 m/s。此时 vy＝5×2＝10 m/s，合速率为 10√2 m/s。')
teach('P2024-北京-17','由排水管落点估算每秒流出的体积',i=>{
 if(i===2)return panel(32,70,245,55,'slate')+r(32,79,245,37,sea)+r(129,79,148,37,blue)+ellipse(277,97,10,19,ice,blue,2)+L(310,103,'S')+D(129,277,149,'v₀ Δt')+cap('深蓝部分是 Δt 内流过出口的同体积水柱')
 return strip(21,150,312,sea,28)+nozzle(101,53)+motion(101,53,0,168,97,C)+D(101,269,169,'d',K)+H(306,53,150,'h')+
 (i?V(106,27,94,0,'v₀')+down(276,60,84,'',R)+cap('落差 h 决定飞行时间，水平距离 d 决定出口速度'):
 cap('水管满口水平出水，出口面积 S'))
},'跟一小团水|竖直自由落体给 t＝√(2h/g)，水平匀速给 v₀＝d/t。水的飞行时间与管口面积无关。',
 '再看管口|Δt 内流出的体积等于截面 S 乘长度 v₀Δt，所以体积流量为 Q＝Sv₀＝Sd√[g/(2h)]。')
teach('P2025-江西-4','机器人水平抛球，小孩迎面跑来',i=>{
 if(i===2)return V(48,80,161,0,'v₁t')+V(309,80,-100,0,'v₂t',T)+D(48,309,139,'l')+dash(209,42,209,151)+cap('相遇时，两段水平路程之和等于起初的间距')
 return road(151)+machine(60,151)+B(97,57)+g(i?236:304,148,group(athlete(0,0,1.44,'run'),'transform="scale(-1 1)"'),0,1)+
 (i?motion(97,57,0,124,52)+B(221,109)+H(299,57,109,'H−h')+cap('接球时间由球心出手到手掌的高度差决定'):
 V(97,57,96,0,'v₁')+V(302,79,-65,0,'v₂',T)+D(97,304,173,'l')+cap('出手点高 H，接球时手掌高 h'))
},'竖直方向先定时间|球出手时没有竖直速度，落下 H−h 所需时间为 t＝√[2(H−h)/g]。',
 '相向而行|球飞行的这段时间里，小孩迎面跑过 v₂t。由 (v₁＋v₂)t＝l，得到 v₁＝l/t−v₂。')
teach('P2022-广东-6','水平抛出的玩具小球与同时释放的积木',i=>{
 const y=[61,82,145][i],x=51+104*i
 return f(`M271 ${y-36}l-20 69h62Z`,'#bd8248')+bright(261,y,R)+L(282,y+5,'P')+
 (i?motion(51,61,0,x-51,y-61)+dash(261,61,261,y)+dash(x,y,261,y):D(51,261,31,'L')+V(67,61,77,0,'v'))+
 B(x,y,'','azure',8)+(i===2?D(51,259,166,'vt'):'')+
 cap(['小球初速度水平，P 与出发点等高','同一时刻，两者都向下移动 ½gt²','相对竖直位移为零，水平间距从 L 减到零'][i])
},'比较竖直方向|开始时两者竖直速度都为零，随后加速度都为 g，因此小球始终与 P 等高。',
 '只剩水平接近|积木无水平速度，小球以 v 匀速接近。所以 vt＝L 时小球到达 P 点。')
teach('P2025-云南-3','两颗鸟食分别在不同高度被同时接住',i=>{
 const bird=(x,y)=>g(x,y,ellipse(0,0,15,10,gray)+p('M-6 -2L0 -14L9 -3',C,6)+o(-8,-3,2,K)+f('M-14 -4l-9 3l9 4Z',orange))
 return B(53,42,'O')+bird(241,81)+bird(291,155)+L(219,64,'M')+L(265,138,'N')+
 (i===2?motion(53,42,0,166,39)+motion(53,42,0,216,113):i?H(149,42,81,'hM')+H(102,42,155,'hN'):'')+
 cap(['从同一点水平抛出，比较各自飞行时间','M 落差较小，飞行较短，因此出手更晚','图示中，经 M 的轨迹较平缓'][i])
},'先看落差|飞行时间正比于落差的平方根，去 M 的鸟食在空中时间短。两鸟同时接到，说明去 M 的那颗后抛出。',
 '再比初速度|v₀＝x√[g/(2h)]。在图中 M 虽然近一点，落差却小得更多。比较 x²/h，或比较同一水平位置上的落差，去 M 的速度较大。')
teach('P2025-浙江（6月）-3','调节木板高度，观察钢球落点',i=>{
 return table(59,23,123,93)+l(24,21,82,59,edge,4)+B(65,38)+branch(146,157,181)+
 (i?motion(123,48,0,167,98)+H(322,59,157,'h')+
  (i===2?branch(164,107,91)+V(240,96,40,33,'',C)+V(290,146,24,28.2,'',R)+cap('降低木板，水平射程增加，落地速度更陡'):cap('球心下降距离与两平面高度差相同')):
 D(123,290,117,'x')+H(322,59,157,'h')+cap('钢球从斜面同一位置静止滚下'))
},'高度给时间|桌边水平飞出，竖直方向没有初速度，h＝½gt²。解得 t＝√(2h/g)。',
 '再看水平位移|同一释放条件使 v₀ 不变，故 x＝v₀√(2h/g)。降低承接板，速度的竖直分量增大，落地角度也会改变。')
function pad(x,y,s){
 return l(x,y,x,172,T,3)+ellipse(x,y,25,6,'#4d9973',pine,2)+L(x+33,y+5,s)
}
teach('P2024-湖北-3','高处荷叶上的青蛙要跳到哪一片',i=>{
 return strip(18,166,322,ice,14)+pad(55,47,'')+ellipse(53,34,15,10,T)+B(62,26,'','jade',6)+
 repeat([171,274,171,274],(x,j)=>pad(x,j<2?88:145,'abcd'[j]))+
 (i?motion(55,41,0,116,98)+motion(55,41,0,i===1?116:219,i===1?41:98,C):'')+
 cap(['四片目标荷叶构成两行两列的落点','同样近，落差越大，可用的飞行时间越长','同样低，水平距离越短，需要的初速度越小'][i])
},'先固定距离|a 和 c 与出发点的水平距离相同，c 更低，飞行时间更长。由 v₀＝x/t，跳到 c 可用较低初速。',
 '再固定落差|c、d 一样低，c 更近。由 v₀＝x√[g/(2h)]，近且低的 c 所需初速度最小。')
}

{
teach('P2023-江苏-15','滑过凹谷，腾空后能否越过平台',i=>{
 if(i===2)return road(133,48,226)+cable(226,133,280,187,5)+motion(48,133,45,178,0)+V(48,133,58,-58,'v')+D(48,226,158,'L 极限')+L(44,173,'B')+L(245,133,'C')+cap('刚好跨过平台时，飞行起点和终点等高')
 return p('M31 36L133 138Q155 160 177 138L224 91H263L332 160',edge,6)+repeat([[31,36],[86,91],[224,91],[263,91]],([x,y],j)=>setDot(x,y,'APBC'[j],C,-11))+
 (i?V(117,112,42,42,'',T)+V(228,84,48,-48,'',T)+L(166,68,'PB 合功为零')+cap('从 P 静止出发恰到 B，换成从 A 出发仍走同一路径'):
 L(47,78,'d')+L(91,150,'45°')+cap('平台 BC 后连接缓冲坡 CD，两侧坡度均为 45°'))
},'先算 AP 的动能|沿坡 a＝g(1−μ)/√2，走 d 用时 √(2d/a)。按题设分段模型，PB 的合功为零，故 vB²＝2ad。',
 '找极限落点|B 点速度仰角为 45°，落回同一高度时水平距离为 vB²/g。要落到 CD 上，BC 长度不能超过这个距离。')
teach('P2026-云南-9','平击排球刚好过网落在底线',i=>{
 const court=road(168)+wall(165,62,168,6)+L(184,52,'b')+L(326,100,'底线')
 const init=motion(42,33,0,272,135,C)
 return court+init+(i===1?motion(42,33,-4,251,135,R)+V(42,33,87,6,'',R)+cap('同速改为向下击球，红线到网时已低于网顶'):
 i?motion(17,43,0,315,82.7,T)+B(17,43,'','jade',7)+D(18,168,106,'更远')+cap('后移并降低平击点，若仍贴网飞过，到底线时还没落地'):
 B(42,33,'','ochre',8)+L(26,23,'a')+D(42,168,86,'x')+H(115,33,62,'h')+cap('蓝线从 a 水平飞出，网顶 b 在路径上'))
},'把过网条件换成落差|若 θ 小于 90°，球一开始就有向下分速度，降到网顶高度更快，水平速度还变小，一定下网。','再看过网后的运动|后移且降低后，刚好过网所需水平速度变大，过网时向下速度却更小。后半程更远，越过底线。')
teach('P2025-黑吉辽内-13','雪块离开屋檐时已有向下分速度',i=>{
 if(i===2)return V(231,39,-74,0,'4 m/s')+down(157,39,128.17,'4√3',T,-26)+V(231,39,-74,128.17,'8 m/s',R,39)+L(202,60,'60°')+cap('落地前水平分速度不变，合速率由总落差求出')
 return road(158)+p('M214 82L292 23',edge,5)+motion(214,82,36.87,-61.27,76)+L(229,100,'A')+L(313,32,'O')+H(269,82,158,'1.95 m')+
 (i?V(214,82,-73,0,'4 m/s')+down(141,82,54.75,'3 m/s',C,-34)+V(214,82,-73,54.75,'',T)+cap('屋面运动结束，初速度沿 37° 斜向下'):
 tiltLoad(280,32,-36.87,'','slate',21,16)+L(217,35,'2.5 m')+cap('从 O 静止下滑，离开 A 后忽略空气阻力'))
},'先算屋面加速|沿坡 a＝g(sin37°−μ cos37°)＝5 m/s²，滑行 2.5 m 后速率为 5 m/s。分成水平 4、竖直向下 3。','再算空中加速|v²＝5²＋2g×1.95，得 v＝8 m/s。水平分量占一半，所以落地速度与水平夹角为 60°。')
teach('P2026-湖北-10','向四分之一圆弧投送救援物资',i=>{
 if(i===2)return plane(57,153,'t','h')+linePlot(Array.from({length:53},(_,j)=>.58+.02*j),a=>[57+a*143,153-91*(.5*a*a+.5/(a*a)-.5)])+dash(57,107.5,200,107.5)+dash(200,107.5,200,153)+L(31,113,'R/2')+L(199,175,'√(2R/g)')+cap('只看能击中圆弧的飞行时间，曲线谷底给最小落差')
 return cable(110,56,110,176,5)+band(110,56,120,0,90,edge,5)+dash(110,56,230,56)+L(91,48,'O')+L(89,119,'R')+
 (i?motion(110,56,0,94.34,74.16)+cable(110,56,204.34,130.16,1.8)+H(252,56,130.16,'h')+dash(204,130,250,130)+D(110,204,32,'x')+cap('落点在圆周上，水平距离和落差满足 x²＋h²＝R²'):
 V(110,56,70,-35,'',C)+L(207,30,'v₀')+cap('初速大小给定，投掷方向可调'))
},'用时间代替角度|末速最小要求落差 h 最小。初速两分量为 x/t 和 gt/2−h/t，平方和为 gR/2。代入圆周几何条件消掉 x。',
 '用均值不等式|整理得 h＝gt²/4＋R²/(gt²)−R/2。前两项相等时 t²＝2R/g，h 最小为 R/2。再由 v²＝v₀²＋2gh 求末速。')
teach('P2022-山东-11','网球撞墙时，把水平速度再分两次',i=>{
 if(!i)return road(160)+wall(229,22,160)+p('M153 140Q191 25 229 25',T,3)+B(153,140)+L(213,24,'P')+H(285,25,160,'8.45 m')+H(88,140,160,'1.25 m')+D(153,229,175,'4.8 m')+cap('垂直墙面的侧视图，P 处竖直分速度恰为零')
 return wall(184,25,170)+B(174,i===1?48:126)+(i===1?
 V(70,126,104,0,'碰前 4',C,23)+V(174,126,0,-78,'3',T,-23)+V(70,126,104,-78,'',R)+L(275,93,'沿墙 3 m/s')+cap('俯视，入射速度箭头指向墙，水平速率为 5 m/s'):
 V(174,126,-78,0,'反向 3',C,20)+V(96,126,0,-78,'3',T,-23)+V(174,126,-78,-78,'',R)+L(269,96,'3√2 m/s')+cap('俯视，碰后两个互相垂直的分速度大小相等'))
},'先查碰前|上升 7.2 m，初始竖直分速度为 12 m/s，用时 1.2 s。水平合速率为 5 m/s，垂直墙面的分量为 4 m/s，沿墙的为 3 m/s。','只改法向|碰后垂直墙面分量反向变成 3 m/s，沿墙仍为 3 m/s。再下落 8.45 m 用 1.3 s，离墙距离为 3×1.3＝3.9 m。')
teach('P2025-湖北-6','一球斜上，一球斜下，都刚好掠过球网',i=>{
 const base=road(162)+wall(215,91,162,6)+B(76,20,'','jade',7)+B(76,91,'','ochre',7)
 return base+(i===1?V(76,20,88,22,'',T)+V(76,91,88,-22,'',C)+dash(164,42,164,69)+L(269,49,'同一 vx')+cap('水平速度相同，走过 L 用时也相同'):
 i?cable(76,20,218,55.5)+cable(76,91,218,55.5)+H(255,20,55.5,'L tanθ')+H(255,55.5,91,'L tanθ')+down(218,55.5,35.5,'',R)+cap('若去掉共同的重力下落，两球会到达同一虚拟点'):
 motion(76,20,-14.04,142,71,T)+motion(76,91,14.04,142,0,C)+D(76,218,144,'L')+H(41,20,162,'L')+cap('同样大的初速度，两次出手高度分别为 L 和 L/2'))
},'把运动拆开|水平均为 v cosθ，到网时间 t＝L/(v cosθ)。两球在空中都额外下降 gt²/2。','消掉共同落差|两次竖直初速度造成的位移方向相反，大小都是 L tanθ。相加正好补上击球点高度差，故 2L tanθ＝L/2。')
teach('P2024-福建-8','两个沙包到达同样的最高点高度',i=>{
 if(i===2)return repeat([6,7],(v,j)=>{
  const x=39+j*157
  return V(x,101,v*9,0,'',C)+L(x+85,105,v+' m/s',C)+V(x,101,v*9,-54,'',T)+V(x,101,v*9,72,'',R)+L(x+40,32,j?'第二次':'第一次')
 })+cap('绿色是初速度，红色是末速度，水平分量越小转角越大')
 return road(151)+repeat([6,7],(v,j)=>motion(49,111.8,Math.atan(6/v)*180/Math.PI,v*39.2,39.2,j?T:C))+L(32,111,'H')+L(158,45,'P')+L(285,176,'Q₁')+L(324,176,'Q₂')+
 (i?H(72,61.4,111.8,'1.8 m')+dash(73,61.4,189,61.4)+cap('先上升 1.8 m，后下降 3.2 m，两次用时相同'):
 cap('同一出手点，高度 1.4 m，两次都升至 3.2 m'))
},'先看竖直|初始竖直速度为 6 m/s，上升 0.6 s，下落 0.8 s。由水平射程分别除以 1.4 s，得 6 和 7 m/s。','再比水平|同高度时竖直动能相同，第一次机械能少 ½×0.2×(7²−6²)＝1.3 J。第一次初、末速度偏离水平的角度也都较大。')
teach('P2023-江苏-10','加速漏沙时，不同沙粒在哪里',i=>{
 const jar=panel(235,54,56,23,'sand')+panel(254,76,18,9,'ochre')+V(233,34,90,0,'a')
 return jar+(i===1?D(123,263,106,'aτ²/2')+H(85,85,165,'gτ²/2')+dash(123,85,123,165)+bright(123,165,rust)+cap('看离开罐口 τ 秒的一粒沙，它保留当时的水平速度'):
 i?cable(95,181,263,85,1.5)+pts(Array.from({length:15},(_,j)=>j/14),z=>[263-168*z*z,85+96*z*z],rust)+cap('同一时刻，离罐越早，水平和竖直差距都越大'):
 dash(43,65,235,65)+bright(263,92,rust)+L(145,138,'连续漏沙')+cap('罐子向右匀加速，忽略空气阻力'))
},'相对罐口看|沙粒的水平速度不再增加，罐子却继续加速。经过 τ，沙粒落后 aτ²/2，同时下落 gτ²/2。','比较所有沙粒|两个距离的比为 a/g，与时间无关。所以某一时刻看到的是向左下延伸的直线。')
}

{
teach('P2023-浙江（1月）-5','有线性空气阻力时，小石子竖直方向的加速度',i=>{
 if(i===2)return repeat([71,175,280],(x,j)=>B(x,81)+down(x-6,81,60,'mg',R,-24)+(j===1?'':down(x+7,81,j===0?46:-31,'f竖',T,31))+L(x,171,['O 抛出','P 最高点','下降时'][j]))+cap('只画竖直分力，下降时阻力的竖直分量向上')
 return p('M45 157Q147 30 207 30Q291 30 301 157',C,3)+road(159)+L(32,144,'O')+L(206,22,'P')+L(320,146,'Q')+
 (i?B(107,86)+V(107,86,58,-58,'v',T)+V(107,86,-43,43,'',R)+L(46,102,'阻力',R)+cap('阻力与速度反向，竖直分量随竖直速度改变'):
 cap('空气阻力与速率成正比，P 点为最高点'))
},'先分解阻力|设阻力系数 k。竖直分量为 −kvy，上升时与重力同向，且离手时 vy 最大。','比较大小|最高点竖直速度为零，只有重力提供竖直加速度。下落时阻力向上，故竖直加速度大小在 O 点最大。')
teach('P2026-广西-8','输电线上的冰块飞向不同方向',i=>{
 if(i===2)return axesDown(51,43,'t','h')+p('M51 43Q176 43 301 158',T,3)+p('M51 43Q125 80 199 158',C,3)+dash(51,158,302,158)+L(239,81,'水平飞出',T)+L(116,137,'向下飞出',C)+cap('初始竖直速度不同，落下同样高度所需时间不同')
 return road(158)+cable(22,40,331,40,5)+panel(119,24,48,29,'slate')+panel(134,18,28,10,'azure')+
 (i?repeat([91,168],w=>motion(152,48,0,w,110)+B(152+w,158,'','jade',6))+H(79,48,158,'h')+cap('同高水平飞出，水平速度不同也能同时落地'):
 rays(153,47,[88,42],[68,133],[57,83],[101,1])+cap('同一点向四周飞溅，只受重力，落在水平地面'))
},'只列竖直方程|取向下为正，h＝vy₀t＋gt²/2。两块水平飞出的冰，竖直初速度都为零，飞行时间相同。',
 '挑充分条件|初速度矢量相同，竖直分量也相同。仅仅质量相同或都朝下飞出，不足以保证时间相同。')
teach('P2024-山东-12','峡谷两端的连线与初速度各偏三十度',i=>{
 if(i===2)return V(119,42,69.28,0,'10√3')+down(188.28,42,120,'30')+V(119,42,69.28,120,'',T)+L(151,63,'60°')+cap('末速度水平向右，竖直向下，速度单位 m/s')
 return wall(58,62,181)+panel(239,172,89,11,'sand')+dash(70,62,261,172)+dash(70,62,271,62)+L(52,55,'P')+L(279,161,'Q')+
 (i?motion(70,62,30,190.53,110)+V(119,90,85,49,'',T)+L(237,101,'平均速度',T)+cap('位移方向就是平均速度方向，竖直分量为 −10 m/s'):
 V(70,62,76,-43.88,'',T)+L(124,52,'30°')+L(123,84,'30°')+cap('初速 20 m/s，落在较低的对岸平台'))
},'平均速度沿 PQ|水平分速度始终为 10√3 m/s，乘 −tan30° 得平均竖直速度 −10 m/s。初始竖直速度为 10 m/s，所以末值为 −30 m/s。',
 '回看下落段|末速度与水平夹角的正切为 √3。最高点竖直速度为零，由 30²＝2gh 得下降高度 45 m。')
teach('P2024-江西-8','小鱼跃上高处，末速度沿水平方向',i=>{
 if(i===2)return plane(55,158,'t','vy')+l(55,34,295,158,T,3)+L(186,68,'斜率 −g')+L(300,177,'到达')+cap('竖直分速度匀减到零，跃起高度曲线逐渐变平')
 if(i===1)return plane(55,158,'t','x')+l(55,158,296,32,C,3)+D(55,175,174,'Δt')+D(175,295,174,'Δt')+dash(175,95,175,158)+cap('水平分速度不变，走过的水平距离与时间成正比')
 return strip(19,153,159,sea,22)+panel(178,61,155,114,'slate')+strip(178,50,155,sea,12)+p('M39 153Q115 37 191 37',T,2.5)+ellipse(199,37,17,10,honey,edge,2)+f('M185 37L170 28V46Z',orange)+bright(207,35,K,2)+V(220,37,80,0,'v')+cap('小鱼跃出水面后只受重力，初始位置为原点')
},'先看水平|水平方向无力，vx 不随时间变，所以 x＝vxt 是从原点出发的直线。','再看竖直|向上为正，vy＝vy₀−gt。末速度水平，表示末时刻恰有 vy＝0，竖直位置达到最大。')
teach('P2023-湖南-2','两颗谷粒沿不同轨迹经过 P',i=>{
 if(i===2)return powerBar(55,'1 的水平速度',281,'v₁')+powerBar(126,'2 的水平速度',148,'也是最高点速度',C)+cap('同一水平距离，2 用时更长，速度条只示意大小关系')
 return motion(59,80,0,221,76,C)+motion(59,80,34,221,76,T)+L(41,81,'O')+L(300,161,'P')+B(59,80,'','ochre',6)+
 (i?D(59,280,177,'同一水平距离')+V(132,55,69,0,'v₂x',T)+cap('2 要先升高再落下，竖直方向用时更长'):
 V(59,80,73,0,'v₁')+V(59,80,72,-48.56,'v₂',T)+cap('谷粒 1 水平抛出，谷粒 2 斜向上抛出'))
},'从 O 到 P|两颗谷粒都以 g 向下加速。2 有向上的初速度，需要更久才能落到 P 的高度。','比较最高点的速度|水平分量等于水平距离除以各自用时，所以 v₂x 小于 v₁。2 到最高点只剩这个水平分量。')
teach('P2023-辽宁-1','篮球在空中转弯，合力可以指向哪里',i=>{
 const hoopPart=wall(309,37,141,8)+hoop(283,117,21)
 return hoopPart+athlete(43,176,1.6,'dive')+p('M50 119Q167 -49 282 117',T,2.4)+B(99,63)+
 (i===1?V(99,63,55,-46,'',C)+L(179,30,'速度切线')+dash(99,63,32,119)+cap('轨迹在切线下方，新的速度方向要向这一侧偏'):
 i?down(99,63,75,'mg',R)+cap('忽略空气阻力时，只画一个竖直向下的重力'):
 cap('篮球已经离手，只观察上升途中的一个位置'))
},'先看曲线凹向|在球的位置画切线，轨迹弯向切线的下侧，合力必须有指向这侧的分量。','检验一个可能方向|忽略阻力，重力竖直向下，符合轨迹的弯曲方向。向上或沿切线向前都不满足。')
teach('P2024-江苏-4','相邻两股喷泉的弧线一高一低',i=>{
 const draw=(x,h,s)=>p(`M${x-72} 157Q${x} ${157-2*h} ${x+72} 157`,sea,4)+L(x,142-h,s)
 return strip(17,157,326,sea,14)+draw(107,60,'a')+draw(251,120,'b')+
 (i===1?down(107,97,47,'g')+down(251,37,47,'g')+cap('离开喷头，水滴都只受重力，两个加速度完全相同'):
 i?H(72,97,157,'ha')+H(213,37,157,'hb')+cap('比较从最高点落回水面的时间，落差越大，用时越长'):
 cap('水滴离开喷口后忽略空气阻力'))
},'只看一滴水|喷头给水滴不同的初速度。离开之后没有持续的推力，两股水滴都以 g 向下加速。','用高度区分快慢|两条弧线的最大高度不同，初始竖直分速度、在空中的时间随之不同。两股水平跨度接近，水平速度也有差别。')
}


{
teach('P2022-江苏-14','空间站两段臂杆的三个运动场景',i=>{
 if(i===2)return disc(156,97,27)+orbital(156,97,79)+orbital(156,97,51,gray)+panel(225,86,21,22,'slate')+
 B(207,97)+V(207,97,-45,0,'引力',R)+V(207,97,32,0,'臂力',T,24)+L(277,68,'空间站')+cap('同步绕地时角速度相同，内圈货物的轨道半径为 r−d')
 return hub(222,153)+L(248,160,'O')+D(82,152,176,'L')+L(83,140,'A')+L(143,135,'B')+
 (i?joint(222,153,187,92,152,153)+hub(187,92)+slab(152,164,'','sand',23,22)+pulse(82,85,70,'A 至 B')+cap('从 A 静止出发，匀加速经过位移 L 到达 B'):
 baseArc(222,153,140,180,270,2)+cable(222,153,222,13,8)+hub(222,83)+slab(222,28,'m','sand',35,24)+H(267,14,153,'2L')+cap('两杆伸直，货物先绕 O 做匀速圆周运动'))
},'切换运动模型|圆周段向心力 mω²·2L。后段 a＝2L/t²，末速 2L/t，瞬时功率 P＝ma·2L/t。','同步不等于自由绕行|设地球质量 M，ω²＝GM/r³。货物的引力减向外臂力为 mω²(r−d)，因此臂力占引力的 1−(1−d/r)³。')
teach('P2023-福建-15','离心测速器的弹簧长度与转速',i=>{
 if(i===2)return plane(58,162,'x','ω')+linePlot(Array.from({length:140},(_,j)=>.05+.15*(j/139)**2),x=>[58+x*1170,162-12*Math.sqrt((100-5/x)/.75)],T)+
 repeat([.05,.10,.20],x=>L(58+x*1170,179,x.toFixed(2)))+L(36,44,'10')+cap('长度用 m，角速度用 rad/s，右端是圆环到达杆端')
 return wall(94,21,170)+cable(100,161,299,46,5)+coil(100,161,238,81,9,11)+hub(238,81)+L(91,179,'O')+L(316,49,'P')+L(128,119,'60°')+
 (i?V(238,81,-138,0,'水平向心',C)+down(238,81,82,'mg',R)+V(238,81,-67,39,'',T)+L(200,140,'弹力')+cap('沿杆投影，向心加速度在杆向内的分量为 ω²x sin²α'):
 dash(101,81,238,81)+L(199,94,'x')+cap('杆长 0.20 m，弹簧原长 0.10 m，圆环随杆转动'))
},'先写半径|圆环离轴为 x sinα。沿杆向 O 投影可消掉支持力，mg cosα＋k(x−x₀)＝mω²x sin²α。','用三个位置核对|ω＝0 时 x＝0.05 m；原长时弹力为零；杆端 x＝0.20 m 时 ω＝10 rad/s。')
teach('P2024-江西-14','升高转盘后斜绳的两次投影',i=>{
 if(i===2)return disc(108,126,54)+L(101,147,'O₁')+dash(108,126,289,126)+
 loads(289,126,[-142,-35,'水平拉力',C],[-142,0,'径向',T,25],[0,-35,'切向',T])+
 L(150,77,'A₁')+L(293,150,'B')+cap('俯视，水平拉力 T sinθ 与指向 O₁ 的半径夹 β')
 return road(159)+wall(89,43,159)+ellipse(96,42,67,15,ice,edge,3)+cable(163,42,251,143)+slab(251,159,'B')+L(177,38,'A')+
 (i?V(251,143,-66,-76,'T')+dash(185,67,251,67)+down(251,143,-76,'',T)+L(294,96,'T cosθ')+cap('侧看绳所在竖直面，分出上拉力后压力随之减小'):
 dash(163,42,163,144)+L(186,97,'θ')+cap('升高转盘后，绳 AB 倾斜，椅子沿雪面滑动'))
},'竖直先定正压力|N＝mg−T cosθ。圆盘在雪面上时 N＝mg，切向平衡、径向合力提供向心力，tanα＝μg/(ω₁²r₁)。','升高后在水平面再分解|切向 T sinθ sinβ＝μN，可解 T。再沿径向写 T sinθ cosβ＝mω₂²r₂ 求角速度。')
teach('P2024-海南-14','盘缘小圆柱的转动半径从哪里量',i=>{
 if(i===2)return joint(72,36,162,99,257,61)+cable(162,99,162,170)+bright(162,99,R,6)+dash(162,36,162,99)+L(140,91,'O')+
 V(162,99,0,-81,'合力',T,31)+L(267,151,'俯视木板')+cap('实验二用同一结点位置复现橡皮条的形变')
 return disc(154,94,74)+B(211,94,'','ochre',17)+D(80,228,174,'D')+
 (i?V(211,94,-57,0,'',T)+D(154,211,140,'r')+L(266,75,'直径 d')+cap('从盘心量到小圆柱中心，要扣掉小圆柱半径'):
 L(278,117,'圆柱放大')+L(154,84,'O₁')+cap('俯视，直径 42.02 cm，转 10 周用 62.8 s'))
},'角速度配质心半径|ω＝20π/62.8，r＝(D−d)/2。用 d＝16.2 mm、m＝30.0 g，统一单位代入 mω²r。','另一实验看等效|两次把结点拉到相同位置。弹簧秤及细绳应平行于板面，正对刻度读数。')
teach('P2022-福建-13','速滑运动员转弯时的侧倾角',i=>{
 if(i===2)return V(86,146,196,0,'向心力',C,26)+down(282,146,-100,'mg',R,24)+V(86,146,196,-100,'',T)+L(161,78,'冰面作用力')+L(167,134,'θ')+cap('θ 与冰面夹角，对边是重力大小，邻边是向心力')
 if(i===1)return orbital(172,96,73)+B(99,96,'','ochre')+V(99,96,73,0,'向心',T)+down(99,96,-70,'v',C,-20)+L(238,99,'r＝10 m')+cap('俯视入弯，v＝14 m/s，水平方向要有 mv²/r')
 return road(166)+athlete(114,156,3,'stand',62)+dash(114,163,250,91)+L(183,149,'θ')+cap('直道从静止起步，前 8 m 用 2 s，过弯身体侧倾')
},'直道与弯道分开|直道 a＝2×8/2²。过弯虽匀速率，仍需向心力 73×14²/10 N。','把冰面作用力分开|竖直分量抵消重力，水平分量供向心，故 tanθ＝gr/v²≈0.51，θ 约 27°。')
teach('P2022-辽宁-13','两人同时入弯，谁先过完半圈',i=>{
 if(i===2)return powerBar(54,'甲用时',264,'0.8π s')+powerBar(125,'乙用时',270,'9π/11 s',C)+cap('时间比看 R/v，外道更快却也更长')
 return repeat([8,9],(a,j)=>baseArc(177,142,13*a)+B(177-13*a,142,'',j?'jade':'ochre',5)+
 (i?arrowAt(...xy(177,142,13*a,j?-53:-127),j?82:76,j?127:53,'',j?T:C):''))+
 (i?L(66,91,'甲')+L(288,81,'乙')+L(173,165,'v² / R')+cap('向心加速度须比较速率平方和半径，图示方向'):
 L(87,168,'甲 8 m')+L(275,168,'乙 9 m')+L(173,97,'甲 10 m/s')+L(171,121,'乙 11 m/s')+cap('同一圆心的两条半圆轨道，从左侧同时入弯'))
},'速度平方比半径|甲、乙向心加速度分别为 100/8 和 121/9，比为 225∶242。','按同样的角度求时间|t＝πR/v，比较 8/10 与 9/11。甲的角速度略大，先转过 π。')
teach('P2022-山东-8','配送车过两段等速半圆弯道',i=>{
 if(i===2)return plane(53,159,'s','v²')+l(53,39,203,39,T,3)+l(203,39,293,129,T,3)+dash(203,39,203,159)+L(30,47,'16')+L(31,132,'4')+L(201,179,'5 m')+L(291,179,'8 m')+cap('只看直道，v² 对路程的斜率是 2a，最后 3 m 制动')
 return cable(78,14,78,118,6)+baseArc(117,118,39,0,180)+baseArc(208,118,52)+
 L(55,22,'A')+L(58,130,'B')+L(157,136,'C')+L(281,125,'D')+
 (i?V(117,157,0,-39,'',T)+V(208,66,0,52,'',T)+L(140,87,'v²≤6')+L(257,49,'v²≤4')+cap('两弧保持同一速率，必须同时满足加速度限制'):
 H(33,14,118,'8 m')+L(114,112,'3 m')+L(207,107,'4 m')+cap('A 点速率 4 m/s，ABC 与 CD 的加速度上限不同'))
},'先由较严弯道定速|BC 要 v²≤2×3，CD 要 v²≤1×4，两弧最大共同速率为 2 m/s。','尽量延后制动|从 4 降到 2 至少需要 (16−4)/(2×2)＝3 m。先匀速 5 m，直道共 5/4＋1 s，弧段另加 7π/2 s。')
teach('P2026-重庆-4','珠帘旋转时上珠受到两段绳力',i=>{
 if(i===2)return rays(173,110,[83,-120,'F₁'],[47,50,'F₂'],[36,90,'',R])+L(143,151,'mg')+pulse(130,117,-56,'向心',T)+cap('只看上珠，向轴的分量须大过下绳向外的分量')
 return dash(118,14,118,172)+joint(118,17,154,80,214,152)+B(154,80,'','ochre')+B(214,152,'','jade')+
 (i?down(154,80,28,'mg',R,-19)+down(214,152,28,'',R)+down(118,73,-56,'',C)+L(65,53,'上绳竖向')+cap('两球都没有竖直加速度，上绳竖向分量承担两份重力'):
 L(150,39,'θ₁')+dash(154,80,154,171)+L(181,144,'θ₂')+cap('两个等质量球同角速度绕轴旋转，θ₁ 小于 θ₂'))
},'先看竖直|上绳竖直分量为 2mg，下绳的为 mg。因 cosθ₁＞cosθ₂，所以 F₁＜2F₂。','再看上珠水平|上珠必须有向轴的合力，即 F₁ sinθ₁＞F₂ sinθ₂，而 sinθ₁ 较小，所以 F₁＞F₂。')
teach('P2025-江西-7','圆台轮对过弯时的接触直径',i=>{
 if(i===1)return baseArc(167,153,125)+baseArc(167,153,69)+H(166,28,84,'L')+L(169,131,'R−L/2')+L(285,68,'外轨')+L(80,147,'内轨')+cap('同一转角，外轨中线半径 R＋L/2，内轨 R−L/2')
 const u=i?83:102
 return cable(u,83,u+157,83,15)+
 repeat([102,259],(x,j)=>g(u+j*157,83,p('M-32 -30L32 -40V40L-32 30Z',edge,3,ice),j?-180:0)+wall(x-7,118+(i?(j?-3:3):0),149))+
 (i?pulse(218,28,-89,'向外移',T)+L(101,172,'D＋θΔx')+L(258,172,'D−θΔx')+cap('小角度下，外轮接触直径变大，内轮变小'):
 D(102,259,169,'轨距 L')+L(101,29,'外轮')+L(257,29,'内轮')+cap('两轮固定在同一车轴，锥顶角 θ，斜度放大'))
},'路程随轨道半径|两轮同轴转过相同圈数。若均纯滚动，接触直径比必须等于 (R＋L/2)/(R−L/2)。','用最大偏移|圆台半角为 θ/2，横移 Δx 带来的直径改变量约 θΔx。代入两侧直径比，得最小 R＝LD/(2θΔx)。')
teach('P2024-江苏-8','制陶转台上陶屑能留到多远',i=>{
 if(i===2)return plane(54,160,'r','a')+l(54,160,292,23,T,3)+l(54,65,302,65,R,3)+dash(219,65,219,160)+L(142,46,'静摩擦上限 / m')+L(221,179,'最大 r')+cap('当需要的 ω²r 超过供给上限，陶屑无法继续随盘转')
 return disc(178,96,78)+B(178,96,'','ochre',19)+
 repeat([[147,92],[185,151],[236,64],[129,140]],([x,y])=>panel(x-5,y-4,10,9,'sand')+
 (i?V(x,y,178-x,96-y,'',T):''))+
 (i?L(295,122,'静摩擦')+cap('同角速度下，离轴越远，所需向心加速度越大'):
 cap('俯视匀速转动的台面，陶屑分散在不同位置'))
},'先看所需的力|陶屑随台转动，静摩擦要提供 mω²r。向心力是作用效果，不再另画一个力。','约去质量|用同一台面上的最大静摩擦比较。它与质量成正比，约去 m 后只限制 r，无法由位置判断轻重。')
}



{
teach('P2024-江苏-11','竖管外两种稳定转动的绳角',i=>{
 if(i===2)return loads(119,111,[122,-65,'绳力',T],[0,65,'mg',R])+
 dash(241,46,241,111)+pulse(119,111,122,'水平分量',C,18)+L(280,90,'mg')+cap('同半径下，h 越小，水平分量与重力之比 r/h 越大')
 return wall(227,32,153)+joint(94,151,233,32,94,98)+B(94,151,'','ochre')+B(94,98,'','jade')+L(71,152,'A')+L(71,99,'B')+
 (i?dash(94,32,94,151)+D(94,233,19,'r')+H(263,32,98,'hB')+H(307,32,151,'hA')+cap('上方管口到两处的水平距离相同，高度差不同'):
 down(234,132,44,'拉',C)+cap('只比较题定的两种匀速圆周运动，A、B 竖直对齐'))
},'先认共同半径|同一竖直线上的两点离管轴同样远。若绳与竖直夹 θ，则 tanθ＝r/h。','只比较两稳态|竖直分力平衡 mg，水平分力提供 ma，故 a＝gr/h。B 处 h 较小，所需向心加速度更大。')
teach('P2024-广东-5','卷轴拉绳与插销用了两个不同半径',i=>{
 if(i===2)return disc(145,95,61)+cable(145,156,310,156)+pulse(215,156,96,'v')+V(145,95,0,61,'r',T)+L(251,91,'v＝ωr')+cap('最后换成拉绳速度时，用绳子实际缠绕的半径 r')
 return disc(170,95,39)+orbital(170,95,77,edge,8)+panel(87,84,87,22,'slate')+coil(168,95,i?94:117,95,6,6)+hub(i?94:117,95)+L(187,87,'O')+
 (i?D(94,170,55,'ℓ')+pulse(94,95,58,'弹力',T)+cap('临界时插销到达管口，距轴 ℓ，弹簧伸长 ℓ/2'):
 pulse(170,134,143,'拉绳')+L(273,61,'固定端盖')+cap('俯视，弹簧原长为管长的一半，插销可沿管移动'))
},'先看将锁未锁|插销到管口时，向心力由弹簧提供，kℓ/2＝mω²ℓ，约去 ℓ 求临界角速度。','再看卷轴|细绳速度等于卷轴轮缘速度。用 r 乘临界角速度，得到速度上限 r√(k/2m)。')
teach('P2023-北京-10','太空实验室用转圈称质量',i=>{
 if(i===2)return D(66,261,36,'R')+cable(66,91,261,91)+hub(66,91)+B(261,91,'','jade',32)+bright(261,91,K)+D(66,229,150,'错量到球面',R)+cap('若漏掉小球半径，分母 R 偏小，质量算得偏大')
 return orbital(168,98,72)+hub(168,98)+cable(168,98,240,98)+B(240,98)+L(154,119,'O')+
 (i?V(240,98,-72,0,'F',T)+down(240,98,-58,'v',C)+L(289,137,'ω＝2πn/t')+cap('在轨失重环境中，绳力独自提供相对实验室的向心力'):
 D(168,240,132,'R')+L(68,61,'n 圈')+L(68,86,'用时 t')+cap('绳上测力传感器读数 F，从 O 量到球心'))
},'选轨道平面|忽略实验室内微小的重力差，可在任意平面转动。F＝m(2πn/t)²R。','检查测量偏差|m＝Ft²/(4π²n²R)。若圈数记多了，质量偏小；半径量短了，质量偏大。')
teach('P2025-天津-3','飞椅一周中合力做功吗',i=>{
 if(!i)return road(167)+wall(140,39,167)+branch(63,31,161)+cable(224,41,293,134)+panel(268,132,52,15,'azure')+wall(309,106,144)+cap('悬臂绕竖直轴转，座椅在水平面匀速转圈')
 return orbital(157,98,68)+repeat(i===1?[0]:[0,120,240],a=>{
 const [x,y]=xy(157,98,68,a)
 return hub(x,y)+arrowAt(x,y,59,180+a,'',T)+arrowAt(x,y,47,a-90,'',C)
 })+L(288,79,'速度',C)+L(286,116,'合力',T)+cap(i===1?'俯视，速度沿切线，合力沿半径，始终垂直':'速度的方向在变化，起点和终点的动能却相同')
},'瞬时判断|每一刻合力都垂直于瞬时速度，功率 Fv cos90°＝0。','从整周复核|合力功等于动能变化，结果为零。重力虽不做功，整周冲量仍为 mgT，方向向下。')
teach('P2026-天津-5','井车齿轮的啮合与水斗的重力冲量',i=>{
 if(i===2)return p('M114 24V112A50 50 0 0 0 214 112V24',edge,6)+
 repeat([[114,39],[114,110],[164,162],[214,77]],([x,y])=>panel(x-11,y-9,22,18,'sand')+down(x+17,y-20,30,'',R))+
 L(280,88,'重力')+cap('沿一周各处，重力始终向下，冲量不会抵消')
 const gear=(x,r,key)=>disc(x,98,r)+rep(Math.round(r*.4),j=>g(x,98,panel(-6,-r-4,12,9,'slate'),360*j/Math.round(r*.4)))+L(x,103,key)
 return gear(109,67,'a')+gear(218,42,'b')+
 (i?down(176,98,-66,'共同速率',T,43)+cap('在啮合点速度大小相同，ωₐrₐ＝ωᵦrᵦ'):
 cap('只看两齿轮的节圆，展开到同一平面示意'))
},'比较传动|齿面相接处不打滑，故角速度大小与半径成反比。','再看水斗|水斗走完闭合路径，重力做功为零。重力方向始终向下，若周期为 T，冲量大小为 mgT。')
teach('P2026-广东-8','交叉轻绳上的四颗球共用角速度',i=>{
 if(i===2)return powerBar(55,'P、Q 半径',280,'1 m')+powerBar(126,'M、N 半径',70,'0.25 m',C)+cap('加速度之比为 4∶1，半径和绳长都按这个比变化')
 return cable(38,98,318,98)+cable(178,63,178,133)+B(38,98,'P')+B(318,98,'Q')+B(178,63,'','jade')+B(178,133,'N','jade')+L(204,61,'M')+hub(178,98)+
 (i?V(38,98,107,0,'4 m/s²',T)+D(178,318,149,'1 m')+cap('半径等于从中点到一端的距离，即绳长的一半'):
 D(38,318,29,'L₁＝2 m')+L(193,117,'O')+cap('两绳中点重合，四球都绕 O 匀速转动'))
},'长绳定角速度|P、Q 的半径是 1 m，向心加速度为 4 m/s²，由 a＝ω²r 得 ω＝2 rad/s。','短绳反求全长|M、N 的向心加速度为 1 m/s²，所以半径是 0.25 m，再乘 2 得绳长。')
teach('P2025-福建-5','手绢上两处饰物的线速度',i=>{
 return machine(289,163)+disc(121,98,76)+L(130,120,'O')+repeat([1,Math.sqrt(3)],(q,j)=>{
 const [x,y]=xy(121,98,38*q,j?222:205)
 return hub(x,y)+(i===2?V(x,y,121-x,98-y,'',T):
 i?arrowAt(x,y,35*q,j?132:115,'',C):(j?L(x-17,y-9,'Q'):L(x+7,y+27,'P')))
 })+cap(['P、Q 绕固定的 O 转动，离轴分别为 d 和 √3 d','同一手绢每秒转角相同，线速度大小却正比于半径','手绢竖直转，饰物各自的合力始终指向 O'][i])
},'比速度|同一时刻两个点的角速度相等，v＝ωr，所以 vQ＝√3 vP。','比合力方向|每个点做匀速圆周运动。加速度方向随位置转动，始终朝 O，合力也朝 O。')
teach('P2025-江苏-4','旋转杯最外侧一点的速度',i=>{
 return disc(173,93,78)+o(173,145,26,honey,edge,3)+orbital(173,93,52,gray,1.5)+setDot(173,145,'',K)+bright(173,171,R)+
 L(193,90,'O')+L(206,149,'O′')+L(198,177,'A')+
 (i?V(173,145,-69,0,'',C)+(i===2?V(173,171,-69,0,'',C)+V(104,171,-45,0,'',T)+cap('此刻 A 在最外侧，公转平移和绕杯心的速度同向'):
 L(79,117,'杯心速度')+cap('杯心 O′ 固定在底盘上，按固定半径绕 O 转')):
 V(173,15,61,0,'',C)+V(173,119,38,0,'',T)+cap('俯视，两转轴分别在 O 和 O′，两者都顺时针转'))
},'先看杯心|杯心与底盘相对静止，到 O 的距离不变，公转角速度也不变，故作匀速圆周运动。','再叠加杯的自转|A 还绕杯心转，此刻两段速度都向左，所以 A 更快。一般位置两速度夹角会变。')
teach('P2023-江苏-13','转碟边缘的光环与静摩擦力',i=>{
 if(!i)return wall(169,64,165)+ellipse(175,62,120,22,ice,edge,4)+hub(175,62)+B(289,64,'','ochre')+L(148,48,'A')+D(175,289,107,'r')+cap('杆顶住盘心，角速度 ω₀，发光物体在边缘')
 return orbital(173,98,69,honey,8)+hub(173,98)+B(242,98)+
 (i===1?down(242,98,-68,'v₀',C)+D(173,242,121,'r')+cap('俯视，发光物体沿环的切线运动，速率为 ω₀r'):
 pulse(242,98,-69,'摩擦',T)+cap('竖直两力抵消，只有静摩擦指向盘心'))
},'转速换线速度|发光物体与碟子相对静止，以同一角速度 ω₀ 绕 A 转，故 v₀＝ω₀r。','由向心加速度求摩擦|水平方向由静摩擦提供向心力，f＝mv₀²/r＝mω₀²r。')
teach('P2025-河北-5','一次曝光的彩灯弧长对应多少圈',i=>{
 if(!i)return athlete(234,164,3.2,'stand')+rep(5,j=>band(203,46,67+19*j,136,166,[C,T,honey,R,plum][j],5))+cap('多盏彩灯留下不同半径的光弧，曝光 1/30 s')
 return orbital(174,96,73)+rep(i===1?2:12,j=>spoke(174,96,73,-90+j*30,j<2?T:gray))+band(174,96,73,-90,-60,R,6)+
 (i===1?L(224,52,'30°')+cap('一段亮弧转过的圆心角是 30°，对应整圈的 1/12'):
 L(276,90,'12 段')+cap('一整圈用时 12×1/30 秒，再换算到 60 秒'))
},'先算圈的分数|曝光期间转过 30°，以 360° 除以它，得到一周等于 12 个相同时间段。','按分钟换算|周期约 0.4 s，60 s 可转 60/0.4＝150 圈。')
teach('P2024-甘肃-8','匀速转圈的小车与变化的速度箭头',i=>{
 return orbital(172,98,66)+repeat(i?[0,90,180,270]:[0],a=>{
 const [x,y]=xy(172,98,66,a)
 return g(x,y,panel(-17,-9,34,18,'azure')+r(9,-5,6,10,sun),a+90)+
 (i===2?arrowAt(x,y,52,a+180,'',T):arrowAt(x,y,51,a+90,'',C))
 })+cap(['俯视，电动小车以恒定速率绕圆心行驶','速度沿切线，长度不变，方向却一刻不停地变化','向心加速度随车一起转，合外力始终朝向圆心'][i])
},'速度有大小和方向|动能只看速率平方，故不变；动量还看方向，所以变化。','合力指向哪里|变的是速度方向，合力始终沿半径向内。半径方向转动，加速度也随之变向。')
teach('P2024-辽宁-2','指尖转球的两个回转半径',i=>{
 if(i===2)return repeat([53,70],(z,j)=>orbital(173,94,z,j?gray:line)+band(173,94,z,-151,-71,j?C:T,5)+L(173+z+22,102+j*25,j?'Q':'P'))+spoke(173,94,70,-151)+spoke(173,94,70,-71)+cap('俯视轨迹，两弧长不同，同一段时间转角相等')
 return o(173,89,70,honey,edge,3)+wall(168,159,178)+dash(173,12,173,160)+
 repeat([[135,53],[89,70]],([y,z],j)=>ellipse(173,y,z,9,'none',edge,2)+setDot(173+z,y,j?'Q':'P',T,-10)+
 (i?D(173,173+z,y,'r',C):''))+
 cap(['球绕指尖上方的竖直轴转，P、Q 在不同高度','分别作到轴的垂线，长度才是各自的圆周半径'][i])
},'转轴决定轨道半径|P、Q 到轴的垂直距离不同，线速度大小和向心加速度大小均与此半径有关。','转角看同一刚体|两个点在相同时间内转过同样角度，角速度相同。代入 v＝ωr 和 a＝ω²r 就能比较。')
teach('P2022-上海-6','匀速率滑入越来越紧的弯道',i=>{
 if(!i)return linePlot(Array.from({length:121},(_,j)=>j),j=>xy(171,100,87-.36*j,-90+j*4.5),edge,5)+V(172,13,41,3,'')+V(104,99,-2,-37,'')+cap('俯视冰面，运动员按箭头方向滑行，速率 v 不变')
 return repeat([67,39],(z,j)=>{
 const x=j?259:102
 return orbital(x,96,z)+V(x,96-z,60,0,'',C)+down(x,96-z,i===1?z:2200/z,i===1?'r':'a',T)
 })+cap(i===1?'取两段的局部圆比较，相同速率下小半径转得快':
 '速度箭头一样长，半径较小处的向心加速度更大')
},'先看角速度|同一时间走过的弧长相同，半径越小转角越大。由 ω＝v/r 可知角速度增大。','再看向心加速度|切向速率固定，a＝v²/r，也随半径减小而增大。')
}


{
teach('P2026-广东-15','双绳带电摆在两板间来回运动',i=>{
 if(!i)return panel(42,25,276,14,'slate')+joint(56,39,180,163,304,39)+B(180,163)+dash(180,39,180,151)+L(195,93,'d')+L(180,133,'90°')+cap('沿电场看，两根等长绳把球悬在横杆下方')
 const x=i===1?247:111
 return wall(98,19,173)+wall(247,19,173)+L(73,51,'M')+L(282,51,'N')+sweep(179,21,136,-30,30)+hinge(179,21)+cable(179,21,x,139)+dash(179,21,179,157)+B(x,139)+
 (i===1?D(179,247,71,'d/2')+L(194,110,'30°')+cap('沿杆看，球到达 N 时偏离中线 d/2，摆动半径 d'):
 V(111,139,72,0,'kqE')+down(111,139,39,'mg')+arrowAt(111,139,70,-60,'',T)+L(207,74,'两绳合力',T)+cap('碰 M 后速度归零，带正电，电场力指向 N'))
},'慢慢调压|在 N 点，tan30°＝qU/(mgd)。反向后两端等高，碰 M 前的动能为 qU。径向方程中两绳合力为 √2 T。',
 '分清碰前和碰后|碰 M 后电场力变为 kqU/d。刚出发时 √2 T＝mg cos30°−kqU sin30°/d，须非负，故 k≤3。再看切向合力何处会变为零。')
teach('P2025-福建-15','位移增大时推力逐渐减小',i=>{
 if(i!==2)return plane(54,155,'x','F')+(i?f('M54 155V44H115L237 118V155Z',mint)+dash(237,118,237,155)+L(236,173,'3 m')+L(137,130,'3.5 J'):L(298,173,'4 m'))+
 p('M54 44H115L298 155',C,3)+L(27,49,'1.5')+L(115,173,'1')+(i?dash(54,118,237,118,R)+L(28,120,'0.5')+cap('F＝0.5 N 时恰好抵消 A 的摩擦力'):
 cap('F 用 N，x 用 m，推力作用在后面的 A 上'))
 return road(166,22,217)+baseArc(217,99,67,-90,90)+slab(75,166,'A')+B(217,32,'','jade')+down(217,32,59,'mg')+V(203,28,-97,0,'',C)+H(306,32,166,'2r')+cap('B 在光滑圆弧内侧过顶，临界时支持力为零')
},'用前块查接触力|B 水平只受 A 推力，两块共同加速度降至零时分离。由图读出 x＝3 m，推力累计做功 3.5 J，摩擦消耗 1.5 J。','用分离速度过顶|两块分开时 v²＝10 m²/s²。B 从底到顶要克服重力升高 2r，顶点还要有 v顶²≥gr，所以 10≥5gr。')
teach('P2022-浙江（1月）-20','双半圆轨道中要越过哪一个高点',i=>{
 if(i===2)return g(78,46,road(0,0,195)+friction(0,0,195)+wall(195,-38,12)+B(97.5,-11)+D(0,97.5,35,'半段')+D(97.5,195,35,'半段'),36.87)+L(130,35,'F')+L(259,156,'G')+cap('停在 FG 中点，粗糙段总路程为奇数个半段')
 return p('M16 81L112 153A30 30 0 0 0 148 105',edge,5)+p('M148 105A30 30 0 0 1 184 57',edge,9)+p('M148 105A30 30 0 0 1 184 57',white,4)+p('M184 57L312 153',rust,5)+g(312,153,wall(0,-21,6),36.87)+L(25,60,'A')+L(99,170,'B')+L(127,177,'C')+L(129,108,'D')+L(208,47,'F')+L(310,177,'G')+dash(112,153,184,57)+
 (i?B(166,51)+dash(177,51,265,51)+H(262,51,153,'0.51 m')+cap('最高点在第二段圆管内，比出口 F 还高 0.03 m'):
 B(50,91)+cap('两段半径均为 0.15 m，图中缩短了直坡 AB'))
},'先判能否过管顶|D 到 F 为细圆管，管顶能量条件比仅到 F 更严格。释放高度须达到 0.51 m，即 ℓ 至少为 0.85 m，临界按题意取极限。到 F 时 v²＝12ℓ−9.6。',
'再数粗糙段|按 B 所在水平面取零势能。初态为 0.6ℓ J，末态为 0.24 J，每半段损失 0.28 J。令 0.6ℓ＝0.24＋0.28n，再按轨长筛选奇数 n。')
teach('P2025-上海-4','竖直圆周中转过 60° 的滑块',i=>{
 const x=174,y=96,R=71,[u,v]=xy(x,y,R,150)
 if(i===1)return disc(x,y,R)+band(x,y,R,90,180,C,7)+band(x,y,R,180,270,rust,7)+L(221,65,'较慢')+L(221,138,'较快')+cap('两段弧长相等，靠近底部的四分之一圈用时更短')
 return orbital(x,y,R,edge,4)+bright(x,y,K)+L(170,87,'O')+L(174,18,'c')+L(73,101,'b')+L(262,101,'d')+L(194,180,'a')+
 (i?B(u,v)+spoke(x,y,R,150)+dash(x,y,x,167)+H(63,v,167,'R/2')+V(u,v,-43,-74.5,'',T)+L(83,35,'5.5 m/s')+cap('速度沿切线，竖直向上分量为 v sin60°'):
 B(174,167)+V(160,167,-67,0,'v₀')+cap('滑块从 a 点出发，沿左半圆上行'))
},'半程时间怎么判|上升时越来越慢，半数时间过后已越过 b。若恰到 b 时停止，则末动量为零，轨道冲量可由动量变化减去重力冲量得到。',
 '从图读速度|转过 60°，从 6.0 降到 5.5 m/s，升高 R/2，故 gR＝6²−5.5²。克服重力的瞬时功率为 mgv sin60°。')
teach('P2026-湖北-9','甲从顶端出发，乙从底端出发',i=>{
 if(i===2)return repeat([0,1],j=>{
  const x=87+175*j
  return orbital(x,98,52)+L(x,103,j?'半周后':'出发时')+V(x,46,0,j?-20:-10,'',C)+V(x,150,0,j?18:28,'',R)+L(x+40,32,j?'2mg':'mg',C)+L(x+41,173,j?'7mg':'14mg',R)
 })+cap('比较两球对圆环的压力，箭头仅表示方向')
 return orbital(173,98,67,edge,5)+(i?band(173,98,67,-90,90,T,5)+band(173,98,67,90,270,C,5)+B(173,31,'','jade')+B(173,165)+L(133,29,'乙')+L(214,172,'甲')+cap('同时到达对侧端点，再用各自轨道的左右对称性'):
 B(173,31)+V(186,31,92,0,'甲 m')+B(173,165,'','jade')+V(161,165,-92,0,'乙 2m')+cap('光滑圆轨道内，两球都沿顺时针方向运动'))
},'由时间找速率|同一半圆弧上，机械能除以质量越大，处处越快。用时相同，说明两球同高处速率相同。对称性又给出周期相同。',
 '抵消需等大反向|顶部 v²＝2gR，底部 v²＝6gR。两球在端点时压力不同。离开端点后，先走下半弧者更快，两球不会一直相对。')
}

{
function bridge(i,mode){
 const bowl=mode===1
 const racer=mode===2
 const x=171,y=bowl?140:86
 const motor=racer?g(x,y,hub(-21,-9)+hub(20,-9)+panel(-25,-26,51,13,'clay')+g(0,-15,athlete(-6,-5,.8,squat),15)):auto(x,y,'jade',1.12)
 return p(bowl?'M18 36A165 165 0 0 0 324 36':'M18 156A202 202 0 0 1 324 156',edge,6)+motor+
 (i===1?down(x,y,bowl?-95:81,'aₙ',T)+L(261,bowl?83:138,'指向圆心'):i===2?
 down(x,y-16,bowl?-93:-38,'N',C,-21)+down(x,y-16,bowl?52:75,'mg'):
 V(x+37,y-19,88,0,racer?'v':'行驶方向'))
}
teach('P2026-江苏-14','汽车到达桥顶时仍有牵引力',i=>{
 if(i===2)return down(117,36,128,'10⁴ N',T,-36)+V(117,164,12.8,0,'1000 N',C,17)+V(117,36,12.8,128,'合力',R,34)+L(252,80,'法向垂直切向')+cap('合力方向略偏向前方，两分力相差十倍')
 return bridge(i,0)+(i?V(210,64,96,0,'牵引力')+V(134,64,-48,0,'阻力',R)+cap('用 v²/R 算法向加速度，用牵引力减阻力算切向力'):
 cap('车速 10 m/s，半径 20 m，质量 2000 kg'))
},'两向分开算|法向加速度为 5 m/s²，对应法向合力 10000 N。切向合力为 2000−1000＝1000 N。','合成看夹角|桥顶切线水平，半径竖直。用勾股定理合成两力，得 1000√101 N。')
teach('P2024-河北-13','向上的电场中，球在最低点绳力为零',i=>{
 const path=orbital(163,99,68,line,2)+bright(163,99)+L(146,90,'O')+L(140,177,'A')+L(252,102,'B')
 if(i===2)return path+band(163,99,68,0,90,T,4)+H(275,99,167,'L')+cable(163,99,231,99)+B(231,99)+L(214,40,'qU − mgL')+cap('从 A 到 B，电场力做正功，重力做负功')
 if(i)return B(163,117)+down(163,117,-82,'qE',T)+L(70,74,'T＝0')+down(163,117,44,'mg')+cap('A 点电场力向上，扣除重力后指向圆心')
 return path+cable(163,99,163,167)+B(163,167)+repeat([64,284],x=>down(x,165,-133,'E',C))+L(174,127,'L')+cap('带正电，A 与 B 的电势差为 U')
},'沿半径|场强 E＝U/L。在 A 点用 qE−mg＝mvA²/L 得 mvA²＝qU−mgL。','用两点的能量关系|绳力与速度始终垂直。从 A 到 B，动能增加 qU−mgL，刚好是 A 点动能的两倍，所以 vB＝√3 vA。')
teach('P2025-山东-4','由发光球的曝光弧迹估速',i=>{
 if(i===2)return B(155,136)+down(155,136,-112,'T',T)+down(155,136,16,'mg')+L(252,97,'T − mg')+L(252,121,'＝mv²/R')+cap('最低点，球受向上的拉力、向下的重力')
 return r(17,15,326,164,'#122939')+band(177,38,123,46,134,'#43777c',2)+band(177,38,123,84.27,95.73,orange,9)+band(177,38,123,84.27,95.73,'#fff39b',4)+bright(177,38,honey)+
 (i?repeat([-1,1],s=>l(177,38,177+s*12.28,160.39,pale,1.5))+star(113,99,'0.6 m')+star(241,153,'0.12 m')+cap('弧长除以曝光时间，估计最低点的速率'):
 star(259,44,'曝光 1/50 s')+star(92,149,'亮弧长 R/5')+cap('质量 0.1 kg，圆周半径 R＝0.6 m'))
},'由弧长求速率|曝光很短，用平均速率近似瞬时速率。弧长约为 0.6/5＝0.12 m，速率约为 6 m/s。','向心力看合力|所需向心力约 6 N，拉力还要抵消约 1 N 的重力，故约为 7 N。')
teach('P2023-湖南-8','从直坡冲向凸形弧面顶端',i=>{
 const path=p('M47 164L179 65A55 55 0 0 1 212 54',edge,5)+dash(212,54,212,109)+cable(212,109,179,65,1.4)+L(226,118,'O')+L(234,54,'C')+L(166,58,'B')
 if(i===2)return path+B(173,57)+arrowAt(179,65,75,53.13,'',R)+L(122,135,'mg cosθ')+L(289,79,'N＝0')+cap('临界情形，刚到 B 时全靠重力分量拐弯')
 return path+road(164)+(i?B(191,46)+arrowAt(191,46,36,-108,'',T)+down(191,46,70,'mg',R,-24)+L(278,62,'N 沿外法线')+cap('径向向内取正，重力的径向分量减去支持力'):
 H(286,54,164,'2R')+B(48,150)+V(66,134,65,-48.75,'v₀')+cap('AB 与圆弧 BC 相切，球恰能到达 C'))
},'先判压力|半径与竖直夹角为 α，支持力 N＝mg cosα−mv²/R。上行时 α 和 v 同时减小，N 增大。','检查入弧点|若增大初速，B 处可能有 vB²≥gR cosθ，所需支持力降到零甚至变负，球便可能脱离轨道。')
teach('P2026-浙江（1月）-11','凹形路面的最低点',i=>bridge(i,1)+cap(['只看汽车选项，车正在驶过谷底','圆心在上方，所以法向加速度向上','车受的支持力大于重力'][i]),
 '先找圆心|汽车经过凹形弯道最低点时速度水平，速度方向仍在改变，法向加速度为 v²/r。','投影到竖直方向|取上为正，N−mg＝mv²/r。支持力大于车重，属于超重。')
teach('P2026-重庆-1','摩托车越过赛道拱顶',i=>bridge(i,2)+cap(['把骑手和车作为整体，速度沿切线','经过拱顶，速度方向向下偏转','向心力由重力和赛道支持力的合力提供'][i]),
 '找半径方向|拱顶的圆心在车下方。车有速度，向心加速度 v²/r 就不为零。','列径向方程|按题设取向下为正，mg−N＝mv²/r。同一赛道上速度越大，需要的向心力越大，支持力越小。')
teach('P2022-北京-8','天宫和地面都能做的细绳实验',i=>{
 if(i===2)return repeat([93,268],(x,j)=>orbital(x,108,55)+cable(x,108,x,53)+B(x,53)+down(x,53,48,'T')+V(x,53,52,0,'v',T)+L(x,179,j?'地面':'天宫'))+cap('两处都满足拉力和瞬时速度互相垂直')
 return orbital(168,97,75,line,2)+cable(168,97,228,52)+hinge(168,97)+B(228,52)+
 (i?rays(228,52,[75,53.13,'v',T],[67,143.13,'',C])+L(184,65,'T',C)+cap('沿半径画绳力，沿切线画小球的速度'):cap('固定一端，令小球在竖直平面做圆周运动'))
},'画同一瞬间的方向|绳长不变，小球到悬点的距离固定。拉力沿半径，速度沿切线，方向始终相互垂直。','看瞬时功率|拉力的功率为 Tv cos90°＝0。无论重力影响多大，绳拉力始终不做功。')
}

{
teach('P2026-广西-14','纯电动车的四百千米计划',i=>{
 if(!i)return road(142)+auto(85,142,'jade',1.6)+panel(183,62,132,56,'slate')+r(315,75,12,27,edge)+rep(5,j=>r(189+25*j,67,20,46,mint))+L(250,94,'240 A·h')+L(250,44,'375 V')+cap('满电，要求 4 小时内匀速行驶 400 km')
 if(i===1)return repeat([90,108,120],(v,j)=>powerBar(46+j*56,v+' km/h',60*400/v,(400/v).toFixed(2)+' h',j?T:R))+dash(261,43,261,177)+cap('竖线表示 4 h 时限，先用路程除以车速')
 return powerBar(48,'满电',275.4,'3.24 亿焦',C)+powerBar(104,'108 km/h',231.2,'2.72 亿焦')+powerBar(160,'120 km/h',292.4,'3.44 亿焦',R)+cap('车速影响风阻，还要计入两种车速下不同的效率')
},'查用时|1 A·h 是 3600 C。电池储能按 UQ 计算。行程要求平均速度至少为 100 km/h，先筛掉 90 km/h。',
'查能耗|把剩下两种速度换成 m/s，阻力为 k₁Mg＋k₂v²。耗电等于阻力乘路程再除以对应效率，120 km/h 时电量不足。')
teach('P2025-四川-7','电机拖车上坡，车上物块逐渐追上车速',i=>{
 if(i===2)return g(45,169,road(0,0,254)+slab(129,0,'车','jade',91,33)+V(173,-16,70,0,'牵引力')+V(84,-16,-65,0,'5mg/4',R),-30)+cap('单看车，沿坡向下有重力分量和物块的摩擦力')
 return incline(30,41,172,245)+g(41,172,hub(66,-11)+hub(123,-11)+panel(41,-30,106,12,'jade')+slab(83,-30,'m'),-30)+g(41,172,cable(145,-25,237,-25)+hub(237,-25),-30)+cable(235,32,284,32)+winch(290,33)+
 (i?arrowAt(108,90,80,-30,'f',T)+L(227,131,'f＝3mg/4')+cap('物块相对车面向下滑，所以受到向上的摩擦力'):
 L(249,128,'30°')+cap('车、物块质量都为 m，电机输出功率恒为 P'))
},'先看物块|沿坡向上的滑动摩擦力为 μmg cos30°＝3mg/4，减去重力分量得到加速度 g/4。达到 v₀ 用时 4v₀/g。','再看小车|车的位移与物块不同。对车写 Pt−(5mg/4)x＝½mv₀²，代入同速时刻即可求 x。')
teach('P2026-黑吉辽-7','三段等长路程上的拉力图',i=>{
 const path='M66 155L218 43L294 99'
 if(i===2)return repeat(['M','N','Q'],(s,j)=>powerBar(46+j*56,'到达 '+s,[91,182,273][j],['0.5','1','1.5'][j]+' × 初动能',[C,T,T][j]))+cap('MN、NQ 等路程且拉力做功相等，后段速度更大')
 return plane(66,155,'x','F')+(i?f('M142 155V99L218 43V155Z',mint)+f('M218 155V43L294 99V155Z',ice):'')+p(path,C,3)+
 repeat([142,218,294],(x,j)=>dash(x,j===1?43:99,x,155)+L(x,175,'MNQ'[j]))+dash(66,99,294,99,R)+L(38,103,'μmg')+L(37,47,'2μmg')+
 cap(i?'红线是摩擦力大小，彩色梯形表示各段拉力功':'OM、MN、NQ 均为 x₀，物块从 O 以 v₀ 出发')
},'由面积找功|取 μmgx₀ 为能量单位，初动能为 1。三段拉力功分别为 0.5、1.5、1.5，每段都要扣除摩擦耗能 1。','两种功率|N、Q 点速度比为 1∶√1.5，拉力比为 2∶1，所以 N 点瞬时功率大。NQ 比 MN 用时短，同样的功对应更大的平均功率。')
teach('P2024-江苏-15','沿粗糙斜面先加速、匀速，再断电',i=>{
 const x=[21,207,127][i]
 return incline(27,36,160,279)+g(36,160,cable(x,-12,283,-12)+slab(x,0,'m','sand',35,26)+
 repeat([0,85,191,279],(w,j)=>setDot(w,0,'ABCD'[j],C,22)),-27)+
 (i===1?V(204,91,-57,29,'阻力',R,23)+L(159,45,'C 后断电')+cap('CD 仅靠已有的动能克服下滑分力和摩擦力'):
 i?arrowAt(151,96,68,-27,'',T)+arrowAt(151,96,68,153,'',R)+L(159,37,'牵引力与总阻力平衡')+cap('BC 匀速，电机功率等于总阻力乘速度'):
 cap('从 A 静止出发，在 D 恰好停下'))
},'先算滑行距离|沿坡总阻力 F＝mg(sinθ＋μ cosθ)。断电后有 Fx＝½mv²，可直接求出 CD。','再算全程能量|匀速段 P＝Fv。全程首末静止，按理想电机模型，输入 FL，机械能增加 mgL sinθ，二者相除时 L 消掉。')
teach('P2023-山东-8','小车脱绳后，物体还滑多远',i=>{
 const s=i?177:57
 return road(125)+slab(s,125,'m')+auto(i===1?297:s+119,125,'jade',1.2)+
 (i===1?D(57,s,152,'s₁')+D(s,314,152,'s₂ − s₁',T)+V(s,75,-80,0,'摩擦',R)+cap('脱绳后仅看物体，摩擦力把它的动能耗尽'):
 cable(s+23,111,s+83,111)+(i?V(238,57,79,0,'F')+V(139,57,-93,0,'f ＋ f₁',R)+D(57,s,153,'s₁')+cap('脱绳前对整体列式，两端绳力做功互相抵消'):
 V(210,83,85,0,'F')+L(177,151,'车 M')+cap('车和物体从静止一起出发，绳长不变')))
},'倒推脱绳动能|脱绳速度设为 v，物体摩擦力为 f₁。物体剩余路程是 s₂−s₁，所以 f₁(s₂−s₁)＝½mv²。','回到共同运动|前一段有 (F−f−f₁)s₁＝½(M＋m)v²。消掉 f₁ 求出 v，额定功率就是脱绳时的 Fv。')
teach('P2022-浙江（6月）-13','把提升重物的 85.2 米分成三段',i=>{
 if(i===2)return repeat(['最大拉力加速','按额定功率提升','匀减速制动'],(s,j)=>powerBar(45+56*j,s,[16,270,24][j],['0.8 s','约 13.5 s','1.2 s'][j],[T,C,R][j]))+cap('中间一段包含继续加速和近似恒速两部分')
 return winch(141,26)+cable(141,41,141,134)+slab(141,165,'20 kg','sand',66,34)+road(56,188,314)+road(166)+H(59,56,166,'85.2 m')+
 (i?down(173,133,-61,'F')+L(260,99,'拉力上限 300 N')+cap('300 N 拉到 4 m/s 时，功率达到 1200 W'):
 L(252,33,'目标平台')+L(253,115,'额定 1200 W')+cap('静止起升，到台面时速度恰好为零'))
},'从两端算|最大拉力给 a＝5 m/s²，加速至 4 m/s 用 0.8 s，走 1.6 m。按题设匀速阶段取 6 m/s，制动到停至少 1.2 s，走 3.6 m。','中段看做功|中间剩 80 m，用 1200t＝mg×80＋½m(6²−4²) 得约 13.5 s。恒功率下速度逐渐趋近 6 m/s。')
teach('P2024-上海-2','主动刹车刚触发的一瞬间',i=>{
 if(i===2)return powerBar(54,'行驶阻力',36,'600 N')+powerBar(124,'制动力',288,'4800 N',R)+V(244,166,-133,0,'合力向后',R)+cap('两力同向，相加再除以汽车质量')
 return road(129)+auto(143,129,'jade',1.55)+wall(292,73,128,25)+
 (i?V(132,56,100,0,'牵引力')+V(132,56,-100,0,'阻力',R)+cap('刹车前匀速，两力大小相等，速度为 10 m/s'):
 repeat([17,33,49],v=>band(206,105,v,-36,36))+L(144,59,'36 km/h')+cap('车载雷达发现障碍，驱动力随即撤去'))
},'用匀速阶段求阻力|把 36 km/h 换成 10 m/s。发动机功率为 6000 W，牵引力等于阻力，为 600 N。','制动瞬间速度连续|制动功率 48000 W 除以 10 m/s 得 4800 N。连同原阻力共 5400 N，除以 2000 kg 得 2.7 m/s²。')
teach('P2022-湖南-7','返回舱降落速度的分段图',i=>{
 const path='M46 32Q59 90 103 93Q112 141 224 143H281Q310 143 313 157'
 return plane(46,157,'t',['v','P重','p'][i])+
 p(path,edge,2.5)+repeat([103,224,281],(x,j)=>dash(x,j?143:93,x,157)+L(x,177,['t₁','t₂','t₃'][j]))+
 (i===1?f('M46 32Q59 90 103 93V157H46Z',mint)+p('M46 32Q59 90 103 93',T,4)+L(212,60,'P重＝mgv')+cap('从零时刻到 t₁，瞬时功率跟着速率一起减小'):
 i?p('M103 93Q112 141 224 143',C,5)+dash(103,93,268,93)+H(268,93,143,'Δp')+L(222,71,'p＝mv')+cap('从 t₁ 到 t₂，向下的动量大小继续减小'):
 cap('取向下为正，减速伞已经打开'))
},'乘上重力|重力和速度同向。把速度纵坐标乘以常量 mg 就是重力功率，变化趋势完全相同。','乘上质量|质量不变，速度图也能直接看出动量变化。在 t₂ 至 t₃ 匀速下降时动能不变，重力势能还在减小。')
}

{
teach('P2024-福建-14','耕牛拉木板，两条绳怎样一起做功',i=>{
 if(!i)return f('M32 169H150L207 70H89Z','#bd8650')+branch(29,167,122)+athlete(114,123,2,'stand')+repeat([0,1],j=>V(158+34*j,153-62*j,118,-56,'F',C))+cap('两绳平行，每条拉力 250 N，与地面成 25.5°')
 return road(144)+panel(73,129,125,15,'sand')+athlete(128,129,1.8,'stand')+
 (i===1?splitV(196,131,142,-25.5)+L(270,148,'2F cosθ')+L(272,53,'2F')+cap('侧视两绳重合，先把总拉力向前进方向投影'):
 V(199,111,107,0,'450 N')+V(108,111,-91,0,'阻力',R)+D(78,304,171,'20 m')+cap('匀速前进，阻力等于两根绳拉力的水平分量之和'))
},'沿位移投影|两绳的水平分量相加为 2×250×0.90＝450 N。竖直方向没有位移，竖直分量不做功。','看共同位移|水平分力乘 20 m 得总功 9000 J，用时 15 s，故两条绳合计功率为 600 W。')
teach('P2022-广东-9','无人车在平路和坡上各开二十米',i=>{
 const car=(x,y,a=0)=>g(x,y,panel(-24,-34,48,26,'jade')+hub(-14,-8)+hub(14,-8)+r(-4,-31,8,14,white)+r(-7,-27,14,6,white),a)
 if(i===2)return powerBar(52,'平路阻力',264,'40 N')+powerBar(121,'坡上阻力',231,'285 N − 250 N',C)+cap('乘相同的 20 m，得到两段各自克服阻力的功')
 return road(140,210,332)+p('M38 41L209 140',edge,6)+car(284,140)+car(113,84,30)+
 (i?V(317,76,-86,0,'40 N')+V(93,29,75,43,'',R)+L(213,47,'mg sin30°')+cap('水平段牵引力平衡阻力，坡上要多克服重力分量'):
 L(279,72,'200 W')+L(183,39,'570 W')+L(143,136,'30°')+cap('两段均匀速，平路 5 m/s，上坡 2 m/s'))
},'由功率算牵引力|P＝Fv，平路得 40 N，斜坡得 285 N。上坡的重力分量为 50×10×sin30°＝250 N。','扣除重力再乘路程|上坡摩擦阻力为 35 N。平路和斜坡分别克服摩擦做功 800 J 和 700 J，高度只上升了 10 m。')
teach('P2024-安徽-7','由井水喷出后的落点反求抽水功率',i=>{
 if(i===2)return nozzle(193,79,141)+V(200,79,91,0,'v')+D(50,193,123,'v Δt')+L(125,41,'截面积 S')+cap('离开管口的水柱质量为 ρSv Δt')
 return panel(15,112,35,67,'sand')+panel(138,112,190,67,'sand')+strip(50,162,88,sea,17)+p('M92 175V62Q92 40 114 40H168',edge,12)+p('M92 175V62Q92 40 114 40H168',sea,8)+motion(168,40,0,143,72,C)+
 (i?V(168,39,80,0,'v')+H(62,40,162,'H＋h')+cap('井面到管口上升 H＋h，喷流到地面的落差只有 h'):
 H(30,112,162,'H')+H(138,40,112,'h')+D(168,311,145,'ℓ')+cap('管口水平出水，落到井外的地面'))
},'先测速度|出水后按平抛，时间 √(2h/g)，故 v＝ℓ√[g/(2h)]。每千克水获得的机械能为 g(H＋h)＋v²/2。','再算流率|每秒出水 ρSv 千克。把它乘每千克增加的机械能，再除以泵的利用率 η 即得输出功率。')
teach('P2023-山东-4','高转筒车怎样把水送到稻田',i=>{
 if(i===2)return powerBar(51,'每筒提起的水',270,'m')+powerBar(120,'真正到达稻田的水',162,'0.60m',C)+cap('每筒灌到田里的水获得 0.60mgH 的势能')
 return strip(25,154,208,sea,23)+strip(195,57,127,sea)+branch(212,72,118)+repeat([55,136],y=>disc(154,y,28)+rep(6,j=>spoke(154,y,26,j*60,edge)))+
 repeat([126,182],x=>cable(x,55,x,136)+rep(4,j=>panel(x-10,60+22*j,20,12,'ochre')))+
 (i?down(91,133,-77,'ωR',T,-25)+D(154,182,19,'R')+cap('筒带不打滑，单位长度 n 个筒，每秒通过 nωR 个'):
 H(71,57,154,'H')+L(257,42,'稻田')+cap('两水轮半径均为 R，以角速度 ω 匀速转动'))
},'用轮缘速度数筒|任取带上一点，每秒通过的筒数等于单位长度筒数乘线速度 nωR。两轮共用同一条筒带。','按有效水量计功|每筒只有 60% 的水灌入田中。每秒筒数乘上一筒有效的重力势能增量，得到 0.60nmgωRH。')
teach('P2023-湖北-4','两节动车编成一组后的速度上限',i=>{
 if(i===2)return road(127)+emu(123,127,.8)+emu(260,127,.8)+V(192,51,99,0,'总牵引力')+V(192,51,-99,0,'f₁＋f₂',R)+cap('编组后共用一个速度，两节阻力相加')
 return repeat([72,164],(y,j)=>road(y)+emu(175,y,.9)+V(263,y-20,68,0,j?'v₂':'v₁')+(i?V(90,y-20,-61,0,j?'P₂/v₂':'P₁/v₁',R):L(64,y-19,j?'P₂':'P₁')))+
 cap(i?'单独达到最大速度时，功率除以速度等于各自阻力':'两节单独运行，最大速度和额定功率分别已知')
},'先从单车求阻力|阻力在编组前后不变。在单车极限速度下，牵引力恰等于阻力，因此 f₁＝P₁/v₁，f₂＝P₂/v₂。','再看整体|编组后极限速度下，两车总功率抵消阻力做功的功率，故 v＝(P₁＋P₂)/(f₁＋f₂)。')
teach('P2026-甘肃-8','发动机维持额定功率后还能加速多久',i=>{
 if(i===2)return plane(55,153,'v','F')+linePlot(Array.from({length:43},(_,j)=>45+j*5),v=>[55+v,153-5400/v],C,3)+dash(55,123,318,123,R)+dash(235,123,235,153)+L(235,173,'P/f')+L(33,126,'f')+L(240,65,'F＝P/v')+cap('牵引力逐渐接近阻力，合力趋近于零')
 return road(141)+auto(175,141,'jade',1.45)+V(118,118,-55,0,'f',R)+V(231,118,i?69:105,0,i?'P/v′':'F')+
 (i?V(149,56,117,0,'更快的 v′')+cap('速度变大，牵引力下降，但仍比阻力大'):V(149,56,72,0,'v')+cap('图示时刻开始，功率恒为 P，阻力大小 f 不变'))
},'加速度会变|写成 ma＝P/v−f。速度上升时牵引力减小，合力仍为正，加速度变小。','找平衡速度|加速度趋近零时，P/v 趋近 f，速度趋近 P/f。用初始加速度写 v＋at 会高估末速。')
teach('P2022-浙江（6月）-12','风越快，单位时间穿过叶轮的空气越多',i=>{
 if(i===2)return powerBar(56,'9 m/s',270,'405 kW')+powerBar(126,'6 m/s',80,'120 kW',C)+cap('取 5000 h 内的最低风速估计发电量下限')
 return panel(233,73,13,98,'slate')+road(167,189,292)+repeat([0,120,240],a=>g(239,85,f('M-4 0L-7 -22L0 -67L6 -23L4 0Z',T),a))+hub(239,85)+
 (i?orbital(239,85,67,line)+ellipse(62,85,23,63,ice,C)+ellipse(149,85,23,63,mint,C)+l(62,22,149,22,C)+l(62,148,149,148,C)+D(62,149,167,'v Δt')+cap('空气柱体积为 Av Δt，每秒质量为 ρAv'):
 repeat([51,91,131],y=>V(36,y,110,0,'v'))+cap('正对风向，叶片旋转一周扫过面积 A'))
},'数空气质量|每千克空气动能是 v²/2，每秒又有 ρAv 千克通过。转化效率不变时输出功率与 v³ 成正比。','估算下限|6 m/s 的功率为 405×(6/9)³＝120 kW。用最低功率乘 5000 h，得至少 6.0×10⁵ kWh。')
teach('P2025-海南-11','起重机匀加速吊起集装箱',i=>{
 if(i===2)return plane(52,158,'','功率')+L(307,145,'时间')+l(52,158,274,49,T,3)+dash(274,49,274,158)+L(274,178,'t')+L(201,37,'m(g＋a)at')+cap('力不变，速度随时间线性增大，末时刻功率最大')
 return winch(165,32)+cable(165,46,165,86)+joint(98,117,165,86,232,117)+panel(95,116,140,38,'sand')+rep(8,j=>r(101+17*j,119,5,31,rust))+
 (i?down(165,135,-86,'F',C)+down(165,135,48,'mg')+cap('取竖直向上为正，拉力与重力之差才是 ma'):
 down(272,146,-77,'a',T)+cap('质量 m，从静止开始匀加速提升，经过时间 t'))
},'先算绳力|竖直方向 F−mg＝ma，故起重机拉力为 m(g＋a)，大于重力。','再乘末速度|速度从零增至 at，功率最大值为 F at。拉力做的功同时增加重力势能和动能。')
}

{
teach('P2026-河北-4','马车恒功率加速时的速度图',i=>{
 if(i===2)return plane(53,156)+p('M77 115Q101 38 281 38',C,3)+l(69,141,98,48,R,2)+l(173,40,281,36,T,2)+
 repeat([77,281],(x,j)=>dash(x,j?38:115,x,156)+L(x,175,j?'t₂':'t₁')+L(27,j?46:119,j?'v₂':'v₁'))+cap('两端斜率都非负，后段切线比前段平缓')
 const horse=g(193,144,pixels(q=>{
  q('#5b3a34',-22,-28,44,16);q('#a46638',-23,-29,44,11);q('#774428',10,-41,12,23)
  q('#b8723e',14,-43,18,11);q('#583123',29,-39,7,8);q('#282633',20,-42,3,3)
  q('#5a3227',-30,-27,12,6);q('#5a3227',-30,-22,5,11)
  for(let a of [-18,-10,10,17]){q('#6e4532',a,-17,5,15);q(ink,a,-3,7,3)}
 }),0,1.48)
 return road(144)+horse+cable(91,118,193,105)+cart(83,144,'sand')+athlete(83,115,1.37,'stand')+
 (i?V(169,52,113,0,'P/v')+V(169,52,-47,0,'f',R)+cap('牵引力随速度增大而减小，阻力仍为常量'):
 V(254,97,74,0,'v')+cap('水平路面上从 v₁ 加速到 v₂，功率保持不变'))
},'先由功率找力|牵引力为 P/v。车仍在加速，所以 P/v 大于 f，但二者的差正逐渐缩小。','看斜率的变化|加速度 a＝(P/v−f)/m 是 v–t 图线的斜率。车速增大时斜率减小，图线逐渐变平。')
teach('P2025-山东-5','光伏小车的能量经过两次转化',i=>{
 if(i===2)return powerBar(57,'电动机输入',278,'2kv²')+powerBar(124,'电动机输出',139,'kv²',C)+cap('太阳能先转成电能，再经过效率为 50% 的电动机')
 return road(145)+auto(176,145,'jade',1.48)+panel(117,91,107,13,'azure')+rep(8,j=>r(122+13*j,93,1.5,8,ice))+
 (i?V(124,118,-86,0,'kv',R)+V(227,118,86,0,'F')+L(180,54,'速度 v 不变')+cap('牵引力和阻力等大，所需机械功率为 Fv'):
 o(54,40,20,honey,orange,3)+repeat([92,124,156],x=>V(x,28,54,57,'',rust))+L(264,42,'光电效率 η')+cap('光伏电池供电，恰好维持小车匀速'))
},'先看车轮|匀速时 F＝kv，机械功率 Fv＝kv²。车速恒定，动能不变。','逆推输入|由机械输出除以 50% 得电功率 2kv²，再除以 η 才是单位时间需要的太阳能。')
teach('P2026-山东-6','穿上外骨骼后，同速上坡能多拉多少',i=>{
 if(i===2)return powerBar(49,'原先功率',200,'Fv')+strip(21,123,200,T)+strip(221,123,80,C)+D(221,301,155,'增量',C)+L(161,111,'穿戴后 1.4Fv')+cap('速度相同，拉力随负载质量一起增加 40%')
 return incline(21,35,165,294)+g(35,165,cable(96,-17,211,-17)+slab(81,0,i?'1.4m':'m','sand',i?68:47,37)+athlete(214,-1,1.55,'run',16)+(i?panel(202,-39,13,29,'slate')+r(206,-37,5,22,sun):''),-21)+
 (i?arrowAt(103,110,75,159,'',R)+L(100,62,'重力分量＋摩擦')+cap('绳沿斜面，负载越重，沿坡阻力和摩擦力均变大'):
 V(90,85,74,-28,'v')+cap('同一斜面，绳始终平行于坡，速度不变'))
},'先列一般关系|质量为 m 时，拉力 F＝mg sinθ＋μmg cosθ。两项都正比于质量。','只算新增部分|负载增加 0.4m，拉力增加 0.4F，再乘相同的 v 就是功率增量。')
teach('P2024-江西-5','瀑布每秒释放多少重力势能',i=>{
 if(i===2)return powerBar(49,'水流每秒释放',290,'约 1.5×10⁷ J')+powerBar(126,'发电机每秒输出',203,'利用 70%',C)+cap('瓦特就是焦耳每秒')
 return rep(8,j=>r(18,43+16*j,104+5*j,17,j%2?edge:gray))+strip(17,29,126,sea)+
 rep(8,j=>r(118+8*j,32+2*j,8,135-2*j,j%3?sea:C))+strip(127,158,203,sea,17)+rep(9,j=>o(147+8*j,155,9-j%3,ice))+
 (i?r(118,55,64,33,mint)+L(250,70,'10 m³ 水')+L(258,109,'质量 10⁴ kg')+cap('取一秒钟流过的水，密度约为 1000 kg/m³'):
 H(267,41,158,'150 m')+L(64,23,'10 m³/s')+cap('水的势能可按 70% 的效率转为电能'))
},'取一秒水|每秒流过 10 m³，质量为 10000 kg。乘 g 和 150 m，约释放 1.5×10⁷ J 的势能。',
 '再乘效率|每秒真正发出的电能只有释放能量的七成，发电功率约为 1.0×10⁷ W。')
teach('P2024-贵州-6','位移三米处的拉力与功率',i=>{
 if(i===2)return road(135)+slab(145,135,'1 kg')+V(176,119,92,0,'2 N')+V(145,62,137,0,'4 m/s',T)+cap('只在 x＝3 m 处取 F 和 v，算瞬时功率')
 return plane(52,157,'x','F')+(i?r(52,46,158,111,mint)+r(210,83,79,74,ice)+L(132,106,'6 J')+L(248,124,'2 J'):'')+p('M52 46H210M210 83H315',C,3)+dash(210,46,210,157)+dash(289,83,289,157)+L(210,177,'2')+L(289,177,'3')+L(33,51,'3')+L(33,87,'2')+cap(i?'两个矩形的面积相加，等于物块获得的动能':'横轴用 m，纵轴用 N，1 kg 物块从静止出发')
},'先看面积|从原点到 3 m，合力做功 3×2＋2×1＝8 J。由 ½mv²＝8 J 得 v＝4 m/s。','再看纵坐标|末点拉力为 2 N，与速度同向。相乘得 8 W，注意功与功率的单位不同。')
teach('P2023-浙江（6月）-1','物理量的正负号表示方向吗',i=>{
 if(!i)return repeat([93,256],(x,j)=>orbital(x,85,59,line)+B(x,85)+V(x,85,j?-48:48,0,'',C)+L(x,169,j?'转向后':'转向前'))+cap('假想小球掉头，检查每种量能否指定空间方向')
 if(i===1)return road(145)+B(95,133)+B(263,133,'','jade')+L(95,179,'m')+L(263,179,'m')+V(95,77,64,0,'v')+V(263,77,-64,0,'−v',R)+cap('相同小球速度相反，动量相反，动能却相同')
 return panel(126,57,97,83,'sand')+L(174,101,'研究对象')+V(31,81,83,0,'吸热',R)+V(231,115,94,0,'放热',C)+cap('箭头表示能量进出，正负号表示收支')
},'把速度反过来|速度和动量都有方向，动能只取决于质量和速率。电场强度、加速度也需要指出空间方向。','检验热量和功率|吸热、放热能用正负区分。力做功的功率也有正负，两者都按代数法则相加。')
teach('P2024-浙江（6月）-5','音乐喷泉喷头的水柱截面',i=>{
 if(i===2)return powerBar(53,'每千克水的动能',135,'50 J')+powerBar(125,'每秒喷出 2 kg 水',270,'100 J',C)+cap('每秒送出的动能约为 100 J')
 return panel(135,138,64,31,'slate')+panel(127,129,80,13,'azure')+r(144,28,46,101,sea)+ellipse(167,28,23,8,ice,C)+
 (i?H(233,28,129,'v Δt')+L(166,34,'S')+cap('短时间内喷出的水可近似看成体积为 Sv Δt 的柱体'):
 down(96,127,-85,'10 m/s',T,-35)+L(270,95,'S＝2×10⁻⁴ m²')+cap('看刚离开喷头的一小段水流'))
},'单位时间的质量|喷头处每秒的水流体积为 Sv，乘密度得质量流率 ρSv＝2 kg/s。','再乘单位质量动能|每千克水以 10 m/s 喷出，携带 50 J 的动能。所以喷水功率约 100 W。')
}


{
teach('P2025-广东-14','软木塞拔出时与瓶口还有多少接触',i=>{
 if(i===2)return plane(62,159,'x','f')+f('M62 159V43L282 159Z',peach)+l(62,43,282,159,R,3)+L(39,47,'f₀')+L(282,177,'h')+L(130,131,'½ f₀h')+cap('三角形给克服摩擦的功，气压差还会向下压塞')
 const y=i?83:114
 return wall(138,114,173)+wall(201,114,173)+panel(151,y,50,59,'ochre')+rep(2,j=>g(j?201:151,52,branch(0,-5,87),j?-21:201)+hub(j?201:151,52))+
 coil(176,13,176,y+36,9,10)+H(106,114,173,'h')+
 (i?down(236,114,-31,'x',T,18)+H(295,114,142,'h−x')+cap('齿轮边缘和拔塞钻等速，接触长度随 x 减小'):
 L(277,94,'半径 r')+cap('软木塞顶部起初齐口，从静止向上匀加速'))
},'长度定末速度|拔出过程上移 h，末速 √(2ah)＝ωr。在中途，x＝at²/2，v＝at。','变力用面积|摩擦功为负。钻的力还须克服 mg＋ΔpS 并提供 ma，算总功用平均摩擦 f₀/2，算瞬时功率用当时的 f 再乘 v。')
teach('P2025-陕晋宁青-10','斜杆上滑块的绳力如何随位置变',i=>{
 if(i===2)return plane(59,159,'x','力')+l(59,70,291,70,C,3)+l(59,159,284,34,T,3)+l(59,99,291,99,R,3)+L(33,75,'9.6')+L(33,103,'6.4')+L(231,171,'0.96')+L(302,34,'10x')+cap('x 以 m 计，力以 N 计，两条横线是静止界限')
 const u=i?195.6:234,v=i?118.2:67
 return road(171)+cable(156,171,265,26,7)+joint(156,171,170,19,u,v)+hub(170,19)+tiltLoad(u,v+4,-53,'','sand',33,20)+L(150,24,'Q')+L(141,167,'O')+L(250,85,'P')+
 (i?dash(170,19,234,67)+V(u,v,38.4,-51.2,'',T)+V(234,67,-64,-48,'',C)+L(265,120,'沿杆 kx')+L(267,19,'法向 16 N')+cap('设下滑距离 x，绳伸长就是从滑块到 Q 的长度'):
 L(224,32,'1.6 m')+L(199,156,'53°')+cap('PQ 垂直于杆，绳原长 OQ，从 P 释放'))
},'把绳力投到两条直角边|绳力法向分量恒为 16 N，重力法向分量反向为 6 N，故滑动摩擦为 0.16×10＝1.6 N。','零速还要验静摩擦|下行净功 6.4x−5x² 首次回零在 1.28 m，绳的沿杆分力超过 9.6 N 而返回。上行摩擦反向，回到 0.64 m 才能停住。')
teach('P2022-上海-19','在撤力的 B 点核对两个动能限制',i=>{
 return road(159)+friction(53,83,181)+p('M181 83Q237 83 260 28',edge,6)+H(303,28,83,'h₂')+H(36,83,159,'h₁')+L(179,108,'B')+L(248,24,'C')+
 (i===2?dash(181,83,181,159)+down(205,83,76,'mg',R)+L(111,58,'B 到地面')+cap('撤力后只有重力做功，总落差从 B 到地面量'):
 i===1?slab(181,83,'m')+V(178,38,53,0,'v')+L(95,125,'上升 h₂')+cap('先保证越过 C，B 处动能必须大于 mgh₂'):
 slab(62,83,'A')+V(62,32,87,0,'F')+D(53,181,128,'L')+cap('粗糙段长 L，水平恒力只在 AB 作用'))
},'算下界|从 A 到 B 有 EₖB＝(F−μmg)L。弧轨光滑，要冲过 C，需 EₖB＞mgh₂。','算上界|从 B 到落地，重力净功 mgh₁。因此 EₖB 须小于 E₁−mgh₁。合并两个条件，再解 F。')
teach('P2022-海南-13','变摩擦下相同速度的两个位置',i=>{
 if(!i)return road(90,39,264)+slab(194,90,'A')+joint(215,74,281,74,281,142)+hub(281,74)+slab(281,169,'B','jade')+pulse(244,30,-172,'匀强电场 E')+
 D(66,194,122,'x')+L(132,163,'μ 从 O 点起线性增加')+cap('A 带正电，B 不带电，质量均为 1 kg')
 if(i===1)return plane(62,99,'x','合力')+f('M62 99V42L166 99Z',mint)+f('M166 99L270 156V99Z',peach)+l(62,42,270,156,edge,3)+L(41,47,'2')+L(161,123,'1')+L(270,121,'2')+cap('合力 2−2x，前后两块面积代表正功和负功')
 return plane(58,157,'x','v²')+p('M58 157Q178 -83 298 157',T,3)+dash(58,114,274,114)+L(32,118,'0.36')+
 repeat([82,274],(a,j)=>setDot(a,114,j?'1.8':'0.2',R,23))+L(176,24,'v 最大')+cap('v＝0.6 m/s 时，一处在加速段，一处在减速段')
},'合看两块，力按运动方向相加|电场力 12 N，B 重 10 N，摩擦 2x N。合功 2x−x² 等于总动能，代入质量得 v²＝2x−x²。','用位置区分张力|两处加速度 a＝1−x 分别为 0.8 和 −0.8 m/s²。对 B 有 T−10＝a，张力不同。')
teach('P2025-云南-6','粗糙段位置变了，滑行时间会变吗',i=>{
 if(!i)return road(117)+friction(180,117,247)+repeat([54,121],(x,j)=>slab(x,117,j?'Ⅱ':'Ⅰ')+pulse(x,60,45,'v₀'))+L(179,150,'M')+L(247,150,'N')+L(214,99,'μ₁')+L(302,99,'μ₂')+cap('两次起速相同，都滑过 MN 后停下，μ₁＞μ₂')
 const curve=(d,c)=>linePlot([0,d,d+44,248],x=>[50+x,37+.32*x+Math.min(44,Math.max(0,x-d))*.96],c)
 return plane(50,158,'s','动能')+curve(65,R)+L(112,105,'Ⅱ',R)+L(111,32,'斜率绝对值＝阻力')+
 (i===1?L(241,96,'穿过后')+cap('较陡的一段对应 MN，长度固定，总耗能也固定'):
 curve(135,T)+L(198,60,'Ⅰ',T)+dash(167,74,167,117)+cap('从各自起点量同样路程，Ⅰ 的动能始终不小于 Ⅱ'))
},'先看总路程|两次初动能一样，MN 段的摩擦耗能固定。其余路段阻力相同，所以在其余路段滑行的总长度也相同。','用同路程比速度|Ⅰ 较晚进入强摩擦段，中途同路程处动能较大，速度较大。两者都通过后曲线重合，因此Ⅰ总时间较短。')
teach('P2025-黑吉辽内-7','弹簧接在圆心时比较三点动能',i=>{
 const x=[46,80,250][i],y=148
 if(i===2)return powerBar(53,'A → B',269,'电场做正功 2√2 mgr')+powerBar(124,'B → C',190,'重力做负功 2mgr',R)+cap('B、C 横坐标相同，后一段电场净功为零')
 return road(149,36,250)+baseArc(250,88,60,-90,90)+coil(250,88,x,y,4,12)+B(x,y,'','ochre',9)+L(80,174,'A')+L(250,174,'B')+L(276,28,'C')+L(226,79,'O')+
 (i?dash(250,28,250,148)+L(270,116,'r')+L(171,110,'3r')+cap('OA 长 3r，OB 和 OC 均长 r，原长 2r'):
 pulse(68,45,125,'电场向右')+dash(80,148,250,88)+cap('正电物块从 A 左侧出发，电场力与重力等大'))
},'先比弹簧势能|A 点弹簧伸长 r，B、C 点压缩 r。形变量绝对值相同，任意两点间弹簧净功为零。','只比电场功和重力功|AB＝√(9−1)r，电场的加速作用超过之后上升 2r 的重力耗能。故 B 的动能最大，C 次之。')
teach('P2025-浙江（6月）-9','鸡蛋碰地时的减速距离估算',i=>{
 if(i===2)return panel(65,20,66,147,'slate')+rep(7,j=>r(76,26+19*j,43,11,ice))+H(177,20,167,'h')+L(257,66,'每层约 3 m')+L(253,127,'楼高示意')+road(168)+cap('把估出的落差换成楼层数，结果只取量级')
 const egg=ellipse(159,102,39,55,warm,edge,3)+ellipse(151,87,11,24,white)
 return road(158)+egg+H(226,47,157,'5 cm')+
 (i?down(159,157,-98,'500 N',T,-36)+down(63,54,94,'v',R,-20)+cap('用上下沿间距估算平均冲击力的作用距离'):
 L(168,120,'50 g')+down(84,42,91,'下落',C,-27)+cap('鸡蛋撞地前后，上下沿先后接触地面'))
},'先估减速过程|按匀减速模型，用 0.05 m 作停止距离，忽略碰撞期间很小的重力功。撞前动能约为 500×0.05＝25 J。','联系自由落体|忽略空气阻力，由 mgh≈25 J 得 h≈51 m。按每层约 3 m 换算。')
teach('P2022-福建-7','往返的两条动能直线怎样读',i=>{
 if(i===2)return plane(46,162,'t','v')+f('M46 162V39L282 162Z',ice)+l(46,39,282,162,C,3)+L(27,42,'v₀')+L(127,131,'面积 x₀')+L(282,179,'t 上')+cap('上滑时速度匀减到零，时间由三角形面积求')
 return plane(66,158,'x','Eₖ')+l(66,33,288,158,C,3)+l(66,89,288,158,T,3)+L(37,50,'Eₖ₁')+L(37,93,'Eₖ₂')+L(288,176,'x₀')+
 (i?V(112,59,51,29,'',C)+V(164,119,-53,-16,'',T)+H(89,46,96,'',R)+L(210,49,'上滑')+L(159,143,'下滑')+cap('回到原地重力总功为零，动能差就是摩擦耗能'):
 cap('以斜面底端为原点，横轴是沿斜面的位移'))
},'辨明读图方向|从 Eₖ₁ 出发沿上支右行，转身后沿下支左行。往返摩擦耗能为 2fx₀，可求 f。','由路程反求时间|上滑作匀减速运动，平均速率为 v₀/2，故 t＝2x₀/v₀。两支斜率给的是合力，不能把 g 与倾角分别算出。')
teach('P2025-浙江（6月）-6','橡皮绳把物块拉向中点的做功',i=>{
 if(i===2)return powerBar(63,'绳功',289,'橡皮绳合计做的功')+strip(21,127,117,R)+strip(138,127,172,T)+L(79,115,'μmgL',R)+L(226,115,'½ mv₀²',T)+cap('绳功一部分补摩擦耗能，其余增加动能，分配示意')
 const x=i?178:268
 return joint(87,28,x,95,87,162)+dash(87,28,87,162)+L(61,34,'A')+L(61,166,'B')+L(59,101,'C')+L(310,102,'O')+slab(x,112,'m')+
 (i?V(x,95,-66,-48,'',T)+V(x,95,-66,48,'',T)+pulse(x+20,95,61,'摩擦',R)+cap('俯视中途，绳力沿 CO 合成，摩擦力反向'):
 D(87,268,131,'L')+cap('俯视桌面，C 为 AB 中点，物块从 O 静止释放'))
},'判断各力做功|绳的合力随位置变化，不能用起点的拉力乘 L。重力和支持力不做功，滑动摩擦功为 −μmgL。','直接用动能定理|若首次到 C 的速度为 v₀，W绳−μmgL＝½mv₀²。到 C 两绳恢复原长。')
}



{
teach('P2023-北京-11','同样加速度下斜拉力做功的下限',i=>{
 const h=i===2?74:37,w=i===2?78:115
 return road(126)+slab(150,126,'m')+V(150,108,w,-h,'F')+D(93,279,164,'x')+
 (i?dash(150,108,150+w,108)+dash(150+w,108,150+w,108-h)+down(150,108,-h,'',T)+
 (i===2?L(115,63,'mg')+cap('向上分量恰好抵重，压力和摩擦力一起降到零'):
 V(128,108,-47,0,'摩擦',R)+cap('压力越小，抵消摩擦所需的那部分拉力越小')):
 pulse(76,42,68,'a')+cap('给定加速度大小 a，物体始终沿水平桌面运动'))
},'合功由运动确定|合力功为 m·a·x。重力和支持力不做功，所以拉力功＝m·a·x＋μNx。','把摩擦损失减到零|选拉力竖直分量等于 mg，水平分量等于 ma。此时仍无竖直加速度，N＝0，拉力功取下限。')
teach('P2023-重庆-13','机械臂斜提时沿路径量位移',i=>{
 if(i===2)return plane(54,161,'t','v')+f('M54 161H283V39Z',ice)+l(54,161,283,39,C,3)+L(181,137,'h / cosθ')+L(191,65,'斜率 a')+cap('速度图下的面积是工件沿斜线的位移')
 return road(163)+dash(63,161,153,62)+slab(153,75,'m','azure',34,26)+dash(153,62,153,161)+H(189,62,161,'h')+
 (i?V(63,161,90,-99,'s',T,-29)+L(118,136,'θ')+cap('θ 在斜线和竖直线之间，h 是邻边'):
 cable(153,47,153,26,9)+cable(153,26,264,48,13)+cable(264,48,320,158,20)+hub(264,48)+L(135,112,'θ')+cap('工件从静止开始沿斜线匀加速上升'))
},'斜线才是路程|先算 s＝h/cosθ。沿运动方向 v²＝2as，代入便得末速度。','用速度图核对|三角形面积为 at²/2，令它等于 s 求时间。合力与位移同向，功为 mas＝mah/cosθ。')
teach('P2025-四川-8','给能量配上正确的量纲',i=>{
 if(!i)return road(124)+slab(106,124,'b')+D(106,255,162,'长度 a')+pulse(106,51,149,'动量 d')+L(255,107,'用时 c')+cap('用 a、b、c、d 分别表示长度、质量、时间、动量')
 if(i===2)return repeat([0,1],j=>r(65+j*108,51,108,82,j?ice:mint)+L(119+j*108,99,'动量 d'))+L(173,99,'×')+D(65,281,151,'除以质量 b')+cap('换成动量后，平方项除以一个质量仍是能量量纲')
 const s='a/c'
 return r(116,39,105,105,ice)+grid(116,39,105,105,21,21)+D(116,221,166,s)+H(87,39,144,s)+L(168,96,'速度²')+L(265,96,'× 质量 b')+
 cap('速度量纲是长度除以时间，平方后再乘质量')
},'从动能式出发|½ 没有量纲。质量乘速度平方给 b(a/c)²，对应 kg·m²/s²。','换成动量|p＝mv，所以同一个动能也可写作 p²/(2m)，量纲为 d²/b。')
teach('P2025-云南-2','列车加速时对座椅上学生的功',i=>{
 if(i===2)return plane(61,164,'v','动能')+p('M61 164Q181 164 301 34',T,3)+dash(301,34,301,164)+dash(61,34,301,34)+L(178,27,'约 4×10⁴ J')+L(300,181,'40')+cap('速度用 m/s，按中学生质量约 50 kg 估计')
 return road(143)+(i?athlete(138,130,2,[[2,-31],[0,-24],[1,-12],[2,-17],[12,-14],[2,-17],[12,-14],[11,-12],[10,-2],[17,-12],[18,-2]])+panel(103,61,22,82,'slate')+panel(122,112,74,18,'slate')+pulse(171,90,91,'车的力')+down(156,89,49,'',R)+cap('取学生，重力和竖直支持力都不做功'):
 emu(176,141,1.5)+pulse(79,50,212,'静止起步到 144 km/h')+cap('学生随中老铁路列车沿水平直轨道加速'))
},'选学生，换单位|只有列车对学生做功使动能增加。144 km/h 除以 3.6 得 40 m/s。','估算数量级|取质量约 50 kg，由 W＝½mv² 得约 4×10⁴ J。估算时也要把速度平方。')
teach('P2023-天津-5','磁悬浮列车制动时的两种阻力',i=>{
 if(i===2)return plane(80,157,'s','阻力')+r(80,60,210,65,peach)+r(80,125,210,32,ice)+L(58,92,'F')+L(58,145,'f')+L(190,99,'总面积 ½mv²')+cap('两种阻力都做负功，矩形面积是耗去的初动能')
 return road(145)+emu(186,130,1.25)+
 (i?pulse(181,60,-133,'制动力 F',R)+pulse(239,108,-72,'空气阻力 f',C)+cap('关闭牵引，空气阻力还在，两个力都向后'):
 pulse(172,47,109,'速率 v')+cap('列车先在平直轨道匀速行驶，随后关牵引制动'))
},'区分匀速和制动|匀速时牵引只抵消 f。刹车时 F 与 f 同向，加速度大小为 (F＋f)/m。','用动能差求距离|速度由 v 到零，−(F＋f)s＝−mv²/2，得到 s＝mv²/[2(F＋f)]。')
teach('P2022-福建-1','土楼搬运的楼层高度与廊道长度',i=>{
 if(i===2)return rings(178,96,73)+D(105,251,96,'50 m')+baseArc(178,96,73,180,360,4)+setDot(105,96,'M')+setDot(251,96,'N')+cap('四楼俯视，绕行半圆的首尾高度相同')
 return p('M49 25L152 10L255 25Z',edge,3,honey)+repeat([165,124,91,58],(y,j)=>branch(53,y,199)+L(31,y,j+1+'楼')+H(296,y,j?y-33:y-41,j===0?'3.4 m':'2.7 m'))+
 (i?down(153,124,-66,'5.4 m',T,32)+cap('二楼地面到四楼地面，只跨越两个 2.7 m'):
 slab(134,124,'100 kg','sand',78)+L(199,51,'M')+cap('剖面示意，物资从二楼运到四楼，再沿廊道搬运'))
},'数楼层间隔|二楼和三楼层高均为 2.7 m，Δh＝5.4 m。克服重力做功为 100×10×5.4 J。','同层看位移|沿廊道移动，克服重力的功为零。位移大小是直径，路程约为半圆周长。')
teach('P2022-浙江（1月）-1','焦耳除以米的物理意义',i=>{
 if(i===2)return plane(61,160,'s','W')+l(61,160,298,33,T,3)+D(133,256,121,'Δs')+H(256,55,121,'ΔW')+cap('功对位移直线的斜率为 ΔW/Δs，单位是 J/m')
 return road(133)+slab(101,133,'m')+D(101,266,164,'s / m')+
 (i?pulse(101,65,165,'同向恒力 F')+L(252,112,'功 W / J')+cap('沿力方向移动 s，恒力做的功为 F 乘 s'):
 L(214,66,'J / m')+cap('试找一个同时用到功和位移的过程'))
},'由定义拆单位|同向恒力做功 W＝Fs，因此 1 J＝1 N·m，约掉米就得到牛顿。','用斜率复核|恒力同向时 W 随位移线性增大，斜率表示力。能量的单位本身是焦耳。')
teach('P2024-安徽-2','滑板沿粗糙坡下滑损失多少能量',i=>{
 if(i===2)return powerBar(56,'重力做功',293,'mgh')+strip(21,132,186,T)+strip(207,132,107,R)+L(112,121,'½ mv²')+L(258,121,'摩擦耗能')+cap('重力做的功分成末动能与摩擦耗能，比例示意')
 const x=i?167:249,y=i?111:72
 return incline(25,34,173,287)+g(x,y,branch(-21,-7,42)+athlete(0,-7,2,squat),-25)+H(321,52,173,'h')+
 (i?down(x,y-12,70,'mg',R,35)+V(x,y,69,-32,'摩擦',T)+cap('取人和滑板整体，摩擦力沿坡向上'):
 V(119,121,-71,33,'v')+cap('从高 h 的坡顶静止出发，坡底速度大小为 v'))
},'分清做功正负|支持力与位移垂直，重力做正功 mgh，摩擦力做负功，初动能为零。','求克服摩擦的功|mgh−W克＝½mv²。末动能以外的部分就是摩擦耗能。')
teach('P2024-重庆-4','针鞘前进的两段阻力功',i=>{
 if(i===2)return plane(58,155,'s','阻力')+r(58,92,142,63,mint)+r(200,48,96,107,peach)+L(129,129,'F₁d₁')+L(247,111,'F₂d₂')+D(58,200,172,'d₁')+D(200,296,172,'d₂')+cap('两矩形面积相加等于初动能，大小示意')
 const x=i?109:274
 return r(32,57,159,74,peach)+r(191,57,84,74,ice)+panel(x,87,331-x,15,'slate')+r(x,91,330-x,5,white)+pulse(x,37,-56,'运动')+D(191,275,152,'d₁')+D(68,191,152,'d₂')+
 (i?pulse(120,95,62,'F₂',R)+cap('第二段到停止，进入该段时须有动能 F₂d₂'):
 L(107,97,'目标组织')+L(233,97,'软组织')+cap('针鞘向左，先经软组织，再经目标组织'))
},'从停止端倒推|进入目标组织后，仅受反向恒阻力 F₂，故刚进入时的动能等于 F₂d₂。','补上第一段|初动能还要加上前段耗能 F₁d₁。两段功相加，乘 2 除以 m 后开平方，得到弹出速度。')
}


{
teach('P2024-辽宁-14','弹簧恢复原长时，A 从桌边飞出',i=>{
 if(i===2)return powerBar(45,'脱离时两块动能',200,'2 × 0.05 J')+powerBar(101,'弹开时已经生热',40,'μmg Δx',R)+powerBar(157,'压缩弹簧释放',240,'两者相加',C)+cap('弹开阶段，两块在桌上滑过的路程之和为 Δx')
 return table(72,127,329)+road(167,15,124)+(i?motion(127,72,0,-67,95)+D(60,127,150,'0.4 m')+V(124,42,-76,0,'vA')+V(241,42,76,0,'vB',T)+D(241,301,108,'0.25 m')+bright(241,72,T)+cap('由落地反推左块的速度，再用右块的停距求阻力'):
 boxes(147,221,72)+coil(170,55,198,55,5,4)+H(78,72,167,'0.8 m')+cap('两块各重 1 N，弹簧压缩了 0.1 m'))
},'以分离分段|A 平抛 0.4 s，射程除以时间得 1 m/s。弹开时两块质量相同、摩擦力对消，故 B 速率也是 1 m/s。',
'补上弹开时的热|由 B 停下知 μmg×0.25＝½mv²，得 μ＝0.2。弹开阶段另有 0.02 J 转为热，弹簧共释放 0.12 J。')
teach('P2026-天津-9','纸带上的 E 点用来定零高度',i=>{
 const xs=[42,90,150,222,306]
 if(i===2)return plane(60,158,'h','v²/2')+l(60,37,298,158,T,3)+dash(116,65,116,128)+dash(116,128,242,128)+L(86,100,'Δ(v²/2)')+L(181,146,'Δh')+cap('纵坐标每增加一份，重力势能每千克减少同量')
 return letterDots(86,xs,'ABCDE')+D(90,150,119,'x₁')+D(150,222,119,'x₂')+(i?D(90,222,155,'2t',T)+D(150,306,32,'hC',C)+cap('BD 算平均速度，CE 读 C 点高度'):
 cap('力学部分 · 相邻点的时间间隔均为 t'))
},'对称取点|从 A 到 E 点距逐渐变大，可知先打 A，靠重物的是左端。C 对应 BD 的中间时刻，vC＝(x₁＋x₂)/(2t)。',
'先定纵轴|把能量方程除以质量得 v²/2＝常数−gh。斜率是 −g，纵截距对应 E 点的动能除以质量。')
teach('P2025-江苏-11','钢球滚到槽底后能爬回多高',i=>{
 if(i===2)return powerBar(58,'7 cm 起滚，势能减量减去平动动能',260,'4.92 mJ')+powerBar(126,'整段 AB 的摩擦功大小估计',134,'2 × 1.27 mJ',C)+cap('即使把整段摩擦损失都算在前半段，仍然偏小')
 return p('M46 29L101 122Q120 155 159 155H193'+(i?'Q235 155 254 122L309 29':''),edge,6)+B(69,43)+L(40,25,'A')+gateHead(182,152)+L(182,177,'O')+
 (i?B(277,62,'','jade')+L(327,57,'B')+dash(80,43,291,43)+H(246,43,62,'H')+cap('对接相同的斜槽，让球上升到 B 后再下滑'):
 H(258,43,144,'h')+dash(57,43,261,43)+cap('用光电门测 t，用球直径 d 估计通过速度'))
},'另测摩擦损失|以 h＝8 cm 为例，mgh 为 15.7 mJ，平动动能只有 10.0 mJ。拼接斜槽，A、B 处均瞬时静止，按题设用 mgH 估计整段损失。',
 '给摩擦功取上限|表 2 的 Wf 是全程估计值的一半。把它加倍，仍比 AO 的表观能量差小，说明还应考虑钢球转动等因素。')
teach('P2023-河北-9','光滑斜杆上的两根弹簧',i=>{
 const x=[79,269,174][i],y=[40,150,95][i]
 return cable(44,20,313,176,5)+dash(79,40,79,150)+dash(269,40,269,150)+coil(79,150,x,y)+coil(269,40,x,y)+hinge(79,150)+hinge(269,40)+B(x,y)+L(55,65,'A')+L(297,148,'B')+L(59,170,'O₁')+L(296,39,'O₂')+
 [D(79,269,20,'弹簧 2 伸长')+cap('弹簧 1 原长等于矩形短边，长边为短边的 √3 倍'),
 D(79,269,173,'弹簧 1 伸长')+cap('到 B 时，水平、竖直两根弹簧交换角色'),
 V(169,88,62,36,'',T)+cap('比较途中同一高度有、无弹簧时小球的动能')][i]
},'比较端点|两弹簧完全相同，A、B 两处总弹性势能相等。两弹簧全程总功为零，到 B 时仍有重力做功换来的动能。',
 '比较途中|两轴在杆上的投影分别落在路程的 1/4、3/4 处。途中两弹簧总势能低于端点，因此同一位置速度更大，走完全程更快。')
teach('P2025-河南-12','重锤纸带上连续五点的读数',i=>{
 const xs=[41,101,166,239,317],z=['13.20','16.60','20.34','24.50','29.00']
 if(i===2)return plane(47,160,'h','v²')+l(47,160,288,35,T,3)+dash(89,138,260,138)+dash(260,138,260,49)+L(177,156,'Δh')+L(291,99,'Δv²')+cap('实际斜率 k 反映动能增加量，理想斜率为 2g')
 return letterDots(91,xs,'ABCDE')+repeat(xs,(x,j)=>L(x,129,z[j]))+(i?D(41,166,34,'0.04 s',T)+D(41,166,157,'7.14 cm',C)+cap('打 B 时的速度用 AC 两段估计'):cap('数值为距起点的距离，单位 cm，电源频率 50 Hz'))
},'重锤先穿带|先穿带、通电，再释放。打出 AC 用时 2/50 s，B 点速度约 0.0714/0.04＝1.79 m/s。',
 '由斜率验偏差|从静止下落应有 v²＝2gh。图上 k 约为 19.1 m/s²，动能比理论值少 (19.6−19.1)/19.6≈2.6%，低于 5%。')
teach('P2023-天津-9','水平气垫导轨上测遮光时间',i=>i===2?plane(52,158,'ℓ','v²')+l(52,158,289,41,T,3)+L(228,130,'k＝2m₁g/(m₁＋m₂)')+cap('保持两质量不变，移动滑块的释放点'):
 chainLab(44,i?158:285,[158],'','m₁')+(i?V(144,40,-74,0,'d/Δt')+down(84,108,59,'v',T)+L(235,136,'总质量 m₁＋m₂')+cap('绳长不变，挂盘和滑块速率相同'):
 D(158,285,105,'ℓ')+L(286,22,'d')+L(286,136,'滑块 m₂')+cap('力学部分 · 滑块从静止出发，挂盘下降')),
 '确定能量去向|滑块走 ℓ，托盘下降同样的距离。势能减少 m₁gℓ，动能增加 ½(m₁＋m₂)(d/Δt)²。',
 '多次改变 ℓ|消去共同的速度，将 v² 对 ℓ 作图。若守恒，直线应过原点，斜率比自由落体的 2g 小。')
teach('P2025-江西-11','倾斜导轨上的两道光电门',i=>{
 if(i===2){
  const d=[10,15,20,25,30,60,65,70],a=[9.982,9.883,10.019,10.068,10.049,10.073,10.066,10.17],b=[8.016,7.578,7.032,6.583,6.31,4.938,4.787,4.677]
  return plane(66,163,'H','Δv²')+l(66,163,308,52,T,2)+pts(d,(z,j)=>[66+3.3*z,163-126*(4.82**2/b[j]**2-4.82**2/a[j]**2)])+cap('门间高度差用 m，速度用 m/s，参考线斜率 2g')
 }
 const x=i?122:75
 return g(24,100,road(0,0,305)+gateHead(x,0)+gateHead(255,0)+photocard(27,0)+D(x,255,30,'L'),3.514)+L(x+23,36,'门 1')+L(275,50,'门 2')+(i?V(86,73,44,0,'',R)+cap('适当右移第一道门，减少遮光期间的相对变速'):
 cap('从最左端静止释放，遮光片宽 4.82 mm'))
},'审查第一道门|刚释放速度小，经过门 1 时相对变速明显。移远后用 d/Δt 估速。L＝65 cm 时，v₂ 约 1.01 m/s，H＝L sinθ 约 3.98 cm。',
 '查平方差|守恒要求 v₂²−v₁²＝2gH。各组实测点接近过原点、斜率为 19.6 m/s² 的直线。')
teach('P2025-甘肃-11','摆球遮光，用下降高度检验机械能',i=>{
 if(i===2)return caliperDetail(97,20.48,11,25,19,25,311)+L(167,177,'第 12 格',R)+cap('设想换用 25 分度游标，红线所在的两刻度对齐')
 return sweep(197,28,119,-51,0)+gateHead(197,170)+bob(197,28,119,i?0:-51)+H(52,103,147,'h')+dash(59,147,181,147)+
 (i?V(208,132,94,0,'d/Δt')+L(272,56,'mgh＝½mv²')+cap('把速度换成直径和挡光时间，再选纵轴'):
 dash(197,29,197,144)+cap('把光电门对准球心经过的最低点'))
},'消掉球速|若机械能守恒，d²/(Δt)²＝2gh。以 1/(Δt)² 为纵轴，图线过原点，斜率应为 2g/d²。',
 '读准直径|20.48 mm 在给定常规卡尺中需用 50 分度读出。若改用 25 分度，每格差 0.04 mm，0.48 mm 对应第 12 格。')
teach('P2022-湖北-12','用拉力传感器记录摆球的两个极值',i=>{
 if(i===2)return plane(73,164,'','T大')+L(303,148,'T小')+l(73,42,287,164,T,3)+L(48,46,'1.77')+L(48,166,'1.35')+L(287,181,'0.20')+L(230,64,'单位 N')+cap('纵轴从 1.35 N 起画，横跨 0.20 N 时下降 0.42 N')
 return panel(148,13,40,26,'slate')+r(154,19,28,7,sun)+sweep(168,39,121,-52,42)+bob(168,39,121,i?0:-52)+
 (i?down(168,160,-96,'T大',C)+V(182,157,96,0,'v',T)+L(62,89,'T大 − mg')+L(62,111,'＝mv²/ℓ')+cap('最低点的合力指向悬点，重力仍竖直向下'):
 dash(168,39,168,159)+L(144,92,'θ')+L(269,86,'从静止释放')+cap('改变释放位置，每次记录拉力最大值和最小值'))
},'找两个径向方程|释放时 T小＝mg cosθ，最低点 T大＝mg＋mv²/ℓ。用 v²＝2gℓ(1−cosθ) 消去角度，得 T大＝3mg−2T小。',
 '截距读重量|理论斜率为 −2，读图约为 −2.1。按纵截距约 1.77 N 估计，球重约 0.59 N。实验还会受空气阻力影响。')
}

{
teach('P2026-北京-10','蹦极的三个位置和一条弹性绳',i=>{
 if(i===2)return plane(46,152,'s','U')+p('M46 41L166 113Q226 149 286 41',T,3)+dash(46,41,286,41)+setDot(46,41,'a')+setDot(166,113,'b')+setDot(286,41,'c')+cap('s 为从 a 落下的距离，U 为重力与弹性势能之和')
 return ceiling(101,17,193)+dash(145,18,145,171)+repeat([46,108,170],(y,j)=>setDot(116,y,'abc'[j],C,4))+
 (i?cable(145,18,145,123)+B(145,123)+down(145,123,-44,'kx',T)+down(145,123,44,'mg')+L(266,107,'合力恰为零')+cap('x 为伸长量，速度最大时弹力刚好抵消重力'):
 p('M145 18Q162 85 185 46',K,2)+B(185,46)+L(242,51,'静止下落')+L(242,113,'绳刚伸直')+L(242,175,'抵达最低点'))
},'先查绳力|在 b 弹力刚好为零，速度继续增大。弹力增至等于重力时速度最大，此后人仍向下，但开始减速。',
 '动能与势能互补|人在 a、c 的动能都为零，最大动能对应总势能最低点。两段合起来，重力与弹性势能之和先降再升。')
teach('P2022-河北-11','弹簧缩短时钩码拖动纸带',i=>{
 if(i===1)return letterDots(78,[36,56,86,127,181,246,323],'ABCDEFG')+D(36,246,118,'h₅')+D(181,323,157,'h₆ − h₄',C)+cap('相邻两点间隔 T，F 的速度用 EG 两点估计')
 if(i===2)return plane(49,160,'h','ΔE')+p('M49 160C130 123 210 42 302 35',C,3)+p('M49 160C130 128 210 52 302 61',T,3)+H(305,35,61,'差')+L(151,54,'弹性势能减量',C)+L(223,135,'钩码机械能增量',T)+cap('按题图比较两线间距，具体读数见原图')
 return ceiling(80,24,219)+coil(148,24,148,103)+carrier(148,105,.7)+r(144,120,8,61,honey)+panel(108,138,67,22,'azure')+H(74,24,103,'L')+L(246,87,'原长 L₀')+L(242,153,'打点计时器')+cap('钩码从静止释放，打出 A 点')
},'同一段取数|从 A 到 F，伸长量由 L−L₀ 变到 L−L₀−h₅。两个量分别平方再相减，乘 k/2 得弹性势能减量。',
 '比较机械能|取 vF≈(h₆−h₄)/(2T)，钩码增加 mgh₅＋½mvF²。它比弹簧释放的能量少，克服空气等阻力做的功不断累积。')
teach('P2022-湖北-5','剪断左端细绳后，摩擦能否留住 Q',i=>{
 const x=[83,83,190][i]
 return wall(18,47,141)+road(136)+friction(246,136,335)+slab(x,136,'P')+slab(289,136,'Q','jade')+coil(x+23,119,266,119,6,7)+
 (i===2?D(83,136.5,79,'x',C)+D(136.5,190,79,'x',T)+dash(136.5,79,136.5,135)+cap('先到原长，再靠惯性把弹簧压短同样的距离'):
 cable(31,119,60,119)+(i?V(289,76,-63,0,'kx')+V(289,76,63,0,'f',T)+cap('Q 恰好不动，静摩擦已到上限'):
 L(86,70,'m')+L(285,70,'2m')+cap('P 底面光滑，Q 在粗糙面上恰能保持静止')))
},'先算初始伸长|临界时 kx＝μ·2mg。假定 Q 不动，剪断绳后只看 P 和弹簧间的能量转化。',
 '反过来验静止|P 停下时动能为零，压缩量也等于 x。全过程弹力不超过初始值，故 Q 确能静止，P 最多走 2x。')
teach('P2022-江苏-8','从雪道高度读动能随水平位移的变化',i=>i===2?
 plane(49,164,'x','Ek')+p('M49 164L180 88A133 133 0 0 1 313 88',C,3)+setDot(246.5,70.2,'最大',T,-14)+cap('直坡一段为直线，圆弧最低处对应曲线的峰'):
 p('M45 56L185 137A140 140 0 0 0 325 137',edge,6)+athlete(66,64,1.25,squat,30)+
 (i?dash(45,56,295,56)+H(255,56,155.8,'落差')+bright(255,155.8,T)+cap('起点动能为零，动能取决于从起点下降的高度'):
 cap('从静止沿直坡滑进圆弧，不计摩擦和空气阻力')),
 '先找最低点|机械能守恒，Ek＝mg × 落差。动能从零增至最大，经过弧底后开始减小。',
 '把高度翻过来|在直坡上，每向前走相同的水平距离，就多降相同的高度。进入圆弧后坡度变缓，动能曲线斜率逐渐降到零再变负。')
teach('P2026-海南-1','乒乓球越网时，球台两侧有多高',i=>{
 const x=[41,182,316][i],y=[141,53,141][i]
 return panel(18,154,322,15,'jade')+panel(169,113,7,41,'slate')+p('M41 141Q111 53 182 53Q249 53 316 141',edge,2)+B(x,y)+L(40,111,'1')+L(182,28,'2')+L(315,111,'3')+
 (i===1?down(182,59,47,'mg')+V(97,90,41,-28,'',T)+cap('从 1 到 2，位移向上的分量与重力反向'):
 i?D(41,316,141,'同高')+bright(41,141,T)+cap('从 2 到 3，重力做的正功补回上升时的负功'):
 cap('比较球心在 1、2、3 三个位置的高度'))
},'只找竖直位移|从球台升到最高点，重力做负功，重力势能增加 mgΔh。即使球还在向前运动也一样。','看首尾|球心在 1、3 处等高，全程重力做功为零，重力势能变化量也为零。')
teach('P2024-重庆-2','着陆月球的三个阶段',i=>{
 const x=[63,180,289][i]
 return r(17,150,326,24,gray)+ellipse(94,155,25,5,edge)+ellipse(248,165,31,7,line)+
 repeat([63,180,289],(x,j)=>rocket(x,111+j*10,0,.81,j<2)+L(x,40,['减速','悬停','自由落下'][j]))+
 (i?down(x+28,92,46,'引力',R,20)+(i===1?down(x+28,92,-46,'推力',T,20)+cap('悬停时两力平衡，合力为零'):
 cap('关机后自由下落，月球引力把势能转成动能')):
 cap('嫦娥六号探月 · 各阶段单独示意'))
},'看推力|减速时速度在变，合力不为零。悬停时速度保持为零，推力与引力平衡。','看引力|自由下落阶段只有月球引力做功，机械能守恒。月面的自由落体加速度和地面不同。')
teach('P2023-浙江（1月）-4','游客跳下后，哪一种能量随高度变',i=>{
 const y=[54,91,142][i]
 return road(47,19,110)+wall(56,58,174)+dash(152,47,152,173)+(i?cable(110,47,152,y):p('M110 47Q109 122 152 54',K,2))+athlete(152,y,.88,'dive',180)+
 (i===2?H(271,47,142,'Δh')+dash(165,142,275,142)+cap('只要高度还在降低，重力势能就还在减小'):
 i?down(201,92,63,'重力')+cap('绳刚好伸直时，弹力才开始出现，速度仍在增大'):
 L(259,76,'尚未伸直')+cap('只看从跳台到最低点的下落过程'))
},'绷紧有先后|橡皮绳刚伸直，弹力很小。以后伸长量增大，弹性势能上升，游客也会从加速转为减速。',
 '用高度判单调性|弹力和动能的变化要分段，游客的高度却一直在降低。游客的重力势能随之减小。')
teach('P2023-浙江（6月）-3','水平推出的铅球，横竖分量如何变化',i=>{
 if(i===2)return plane(53,161,'t','能量')+p('M53 135Q172 135 291 63',C,3)+l(53,42,291,42,T,3)+L(158,32,'机械能',T)+L(160,112,'动能',C)+cap('动能增加量等于重力势能减少量')
 return motion(67,59,0,213,109)+B(67,59,'','slate')+V(78,58,91,0,'v₀')+
 (i?V(166,83,91,0,'v₀')+down(257,83,43.4,'gt')+V(166,83,91,43.4,'v',T,23)+cap('运动时间 t 内，重力只改变竖直分速度'):cap('忽略空气阻力，观察铅球离手后的一段轨迹'))
},'合速度先平方|横向 v₀ 不变，竖直分量从零增至 gt，故 v²＝v₀²＋g²t²。加速度大小始终为 g。','区分两种能量|动能比初值多 ½mg²t²，曲线逐渐变陡。只有重力做功，动能和势能之和是水平线。')
teach('P2023-上海-3','爆竹碎片向三个方向飞出',i=>{
 if(i===2)return repeat([1,2,3],(m,j)=>powerBar(45+56*j,'abc'[j]+' 每千克动能',271,'½v₀² ＋ gh',[T,C,R][j]))+cap('质量不同，落地时每千克动能却相等')
 return road(171)+B(133,91)+V(133,91,59,0,'a')+down(133,91,-59,'b',T,-23)+down(133,91,59,'c',R,-23)+
 (i?dash(151,91,282,91)+H(282,91,171,'h')+cap('三块从同一高度出发，落到同一水平面'):
 L(271,52,'a 质量 m')+L(271,94,'b 质量 2m')+L(271,136,'c 质量 3m')+cap('初速度方向不同，大小相同，忽略空气阻力'))
},'固定两端|无论直接下落、先升后降还是平抛，重力做功都只由质量和净落差决定。','除以各自质量|写成 ½v²＝½v₀²＋gh，右边与质量、初速度方向都无关，落地速率相同。')
teach('P2024-浙江（1月）-3','足球飞到最高点时还有什么速度',i=>{
 const ball2=(x,y)=>B(x,y,'','silver',12)+o(x,y,6,white,K)+r(x-3,y-3,6,6,K)
 return road(159)+p('M44 147Q144 36 222 36Q275 36 314 147',edge,2)+
 repeat([44,222,314],(x,j)=>ball2(x,j===1?36:147)+L(x+22,j===1?24:138,''+(j+1)))+
 (i===2?V(236,40,81,0,'v水平',C,24)+L(116,48,'阻力未知')+cap('最高点只保证竖直速度为零，动能还可能不为零'):
 H(158,36,147,'h')+(i?down(222,51,69,'mg')+cap('上升 h，重力所做的功为 −mgh'):cap('从水平地面踢出，题中没有忽略空气阻力')))
},'先算重力的功|只用升高的 h 就能确定重力势能增加 mgh。与初速、形状或是否受阻力无关。',
 '再看合力的功|若有空气阻力，它也会改变动能。题中没有给出阻力做功，不能只用重力功确定动能的变化量。')
}

{
teach('P2026-上海-5','松鼠跃向低枝，再从高处下落',i=>{
 if(i===2)return branch(21,160,315)+nutkin(100,160)+down(135,40,99,'9 m/s')+L(179,27,'着地后 90 ms 停下')+L(283,92,'平均支持力',T)+down(225,151,-94,'',T)+cap('下落用功和能，缓冲用冲量')
 return branch(23,75,81)+branch(246,151,90)+nutkin(84,75)+(i?motion(96,75,0,150,76)+V(96,75,81,0,'v₀')+cap('恰好够到低枝时，水平位移恰为 L'):
  cap('水平跳出，两枝梢的高度差为 H'))+H(307,75,151,'H')+D(104,246,168,'L')
},'同一段飞行时间|竖直先定时间 √(2H/g)，水平速度至少是 L 除以它。另一个爬枝过程用 2x/t² 求加速度，从 ma 矢量中减去重力得到树枝作用力。',
 '以接触草地为界|落下 10 m，读图得 v≈9 m/s，阻力功为 ½mv²−mgh≈−17 J。落地后支持力平均为 mg＋mv/t，约为体重的 11.2 倍，低于 15 倍。')
teach('P2025-甘肃-14','水平拉力增强，套在杆上的物块开始滑动',i=>{
 if(i===2)return plane(52,153,'t/s','f')+p('M52 45L212 153L292 99',T,3)+L(212,174,'4')+L(292,174,'6')+L(92,39,'mg/2')+cap('滑动摩擦力始终沿杆向上，两块面积相加')
 return l(37,172,291,25,edge,6)+g(184,87,block(0,15,37,30),-30)+
 (i?V(184,87,-44,0,'F',R)+arrowAt(184,87,70,60,'',T)+arrowAt(184,87,47,-120,'',C)+L(93,31,'F sin θ',C)+L(265,160,'mg cos θ',T)+cap('只看垂直杆的分量，大小相等时杆压力为零'):
 V(184,87,-101,0,'F',R)+l(37,172,286,172,gray)+L(121,158,'30°')+cap('起初恰能静止，F 从零开始与时间成正比'))
},'先定垂直杆的力|起初恰能静止给 μ＝tan30°。F＝√3mgt/4，法向力大小为 |mg cosθ−F sinθ|，4 s 时过零。摩擦力大小为 mg|1/2−t/8|，时间取秒。',
 '沿杆向下计冲量|6 s 内水平拉力图面积为 9√3mg/2，摩擦力图面积为 5mg/4。前者乘 cos30°，加上重力沿杆冲量，再减摩擦冲量，除质量得末速。')
teach('P2025-河北-14','平台滑行、平抛和反弹分段计时',i=>{
 if(i===2)return road(160)+slab(143,160,'m')+down(123,46,69,'6',R,-20)+down(164,115,-34.5,'3',T)+V(121,144,-64,0,'摩擦力',C)+cap('竖直速度从向下 6 变向上 3，单位 m/s')
 return table(71,33,171,70)+road(159)+slab(i?148:58,71,'m')+V(i?171:88,50,68,0,i?'1 m/s':'3 m/s')+H(202,71,159,'1.8 m')+
 (i?motion(171,71,0,109,88)+D(171,280,175,'0.6 m')+cap('平抛 0.6 s，反弹后上升 0.3 s'):
  D(33,171,102,'2 m')+cap('平台与地面的动摩擦因数都是 0.2'))
},'先扣掉两段飞行|平台末速由 v²＝v₀²−2μgL 求得。平抛时间 0.6 s，射程 0.6 m。由反弹高度 0.45 m 反推上升 0.3 s，接触只剩 0.1 s。',
 '别漏接触时的重力|竖直动量增加 0.09 N·s，再补上重力冲量，弹力冲量为 0.10 N·s。滑动摩擦足以消去初水平动量，水平速度到零后保持为零。')
teach('P2025-贵州-14','石杵舂谷，手的力和谷物的力分开算',i=>{
 if(i===2)return triangleF(69,'50','0.4 m','F₂/N','x')+L(142,123,'10 J',T)+cap('下降中手的功为三角形面积，重力也做正功')
 const h=i?57:126
 return panel(92,122,130,46,'slate')+r(107,122,100,19,honey)+panel(80,111,27,38,'slate')+panel(207,111,27,38,'slate')+panel(144,h-45,26,45,'slate')+panel(134,h-13,46,19,'slate')+
 (i?H(269,63,122,'0.40 m')+L(73,65,'最高处')+cap('加速上升 0.7 s，松手后又上升 0.1 s'):
 down(158,85,-55,'F₁',T)+cap('初始只接触谷物，手以恒力向上提'))
},'两段位移相加|以 F₁/m−g 加速 0.7 s，速度达到 1 m/s，升高 0.35 m。松手后以 g 减速至零，继续上升 0.05 m。',
 '功给速度，冲量给力|下降时手与重力各做功 10 J，接触谷物的速度是 4 m/s。取向上为正，(F−mg)Δt＝mv。石杵对谷物的平均作用力与 F 等大，方向向下。')
teach('P2022-湖南-14','篮球每次在最高点得到相同的向下冲量',i=>{
 if(i===2)return road(162)+H(45,36,91,'D')+dash(58,36,222,36)+o(196,36,11,'none',gray,2)+B(196,91)+down(196,102,51,'I')+H(263,91,162,'y')+dash(84,91,296,91)+cap('最高点的拍击，等效于再多落下一段 D')
 return road(165)+B(111,37)+B(244,96)+H(58,37,165,'H')+H(294,96,165,'h')+
 (i?down(111,56,87,'(1−λ)g',T,36)+down(244,113,35,'',R)+L(217,67,'(1＋λ)g',R)+cap('阻力与速度反向，下落和上升的加速度不同'):
  cap('分列第一次落下和反弹，最高点速率均为零'))
},'先标定反弹比例|下落用 2(1−λ)gH 求碰前速率平方，上升用 2(1＋λ)gh 求碰后速率平方。碰撞规律固定，静止释放的反弹高度恒为原高度的 r＝h/H 倍。',
 '把动能换成高度|拍击后动能 I²/(2m) 对应额外落高 D＝I²/[2m²g(1−λ)]。每跳的高度递推成 r(y＋D)。从 h 出发迭代 N 次，令结果等于 H。')
teach('P2024-广东-14','安全带的敏感球与气囊的头锤测试',i=>{
 if(i===2)return triangleF(196,'6600','0.1','F/N','t/s')+L(187,116,'330 N·s',T)+cap('气囊冲量向上，重力还有向下的 30 N·s')
 return p('M56 120L143 159L282 99',edge,6)+B(188,112,'','ochre',25)+l(90,85,221,85,K,6)+hinge(90,85)+
 (i?V(188,112,-32,-74,'',T)+down(188,112,74,'mg＋Fₙ',R,37)+V(188,112,-32,0,'',C)+L(130,120,'ma',C)+cap('向左加速，竖直方向的合力为零'):
  o(201,48,33,ice,edge,6)+o(201,48,20,honey,gray,3)+V(67,33,75,0,'前进')+cap('刹车时，敏感球沿右斜面滑上并顶起敏感臂'))
},'分解底座支持力|球随车向左加速，支持力的水平分量是 ma，竖直分量是 mg＋Fₙ。前者除以后者即 tan θ。',
 '气囊测试另算|头锤入碰时向下 8 m/s。三角形面积减去重力冲量，合冲量向上 300 N·s。30 kg 的头锤因此反弹，速度 2 m/s，升高 0.20 m。')
teach('P2025-北京-19','在多远处还可以中止起飞',i=>{
 if(i===1)return plane(48,150,'x','v²')+p('M48 150L201 41L305 150',T,3)+dash(201,41,201,150,R)+L(201,174,'d')+L(305,174,'L')+L(99,69,'2a₁')+L(282,68,'−2a₂')+cap('速度平方对位移作图，斜率是加速度的两倍')
 if(i===2)return f('M115 92Q212 47 260 91Q269 120 115 92',edge)+V(328,59,-92,0,'u')+V(129,103,-82,43,'',C)+down(182,91,-57,'升力',T)+cap('以机翼为参照，气流出射时偏向下方')
 return road(127)+aircraft(135,110)+V(183,70,91,0,'牵引力',T)+V(109,70,-62,0,'阻力',R)+D(22,338,160,'跑道 L')+cap('由静止开始，牵引力必须同时克服阻力')
},'刹车段倒着看|牵引功是 ½mv²＋F阻x。若刚好在跑道末端停住，同一切换点的速度平方既是 2a₁d 又是 2a₂(L−d)，据此解 d。',
 '气流动量每秒变多少|定迎角、定截面、定密度时，每秒掠过的空气质量与 u 成正比，向下的速度改变量也与 u 成正比。因此向上的反作用力正比于 u²。')
teach('P2024-广西-10','四棱台木栓楔入方孔',i=>{
 if(i===1)return plane(53,153,'x','阻力')+f('M53 153L278 43V153Z',mint)+l(53,153,278,43,T,3)+dash(53,98,278,98,R,2)+L(278,174,'Δx')+L(124,86,'平均值',R)+cap('从零线性增长，末态阻力是平均值的两倍')
 return panel(37,97,108,68,'sand')+panel(215,97,108,68,'sand')+f('M129 49H231L200 143H160Z','#c48b4a')+
  (i?V(215,97,-63,-21,'N',C)+V(215,97,21,-63,'f',T)+cap('只画右侧接触，法向力和摩擦力都有向上分量'):
  down(180,18,47,'I')+cap('锤击给出向下冲量，四侧开始时恰好接触'))
},'先把冲量换成动能|锤击后动能是 I²/(2m)。进入时还有重力做正功，故平均总阻力乘 Δx 等于 I²/(2m)＋mgΔx。',
 '从四面分到一面|末态总阻力为平均值的两倍，单面竖直阻力为平均总阻力的一半。用 N(cos θ＋μ sin θ) 表示该分量，解出 N 再乘 μ。')
}

{
teach('P2026-福建-12','气垫导轨上两光电门之间的动量变化',i=>{
 if(i===2)return powerBar(55,'通过门 1',155,'10.00 ms，1.00 m/s',C)+powerBar(123,'通过门 2',248,'6.25 ms，1.60 m/s')+D(176,269,157,'Δv')+cap('门间运动 0.390 s，和每门挡光时间分开用')
 return panel(35,108,21,61,'sand')+road(169)+g(29,109,road(0,0,289)+photocard(i?99:37,0)+gateHead(99,0)+gateHead(259,0),9.21)+
 L(127,53,'1')+L(295,73,'2')+(i?dash(123,124,326,124)+H(324,124,150,'h')+cap('沿导轨方向的重力分量为 mgh/l'):cap('门间斜距 l＝50 cm，落差 h＝8 cm'))
},'冲量用门间时间|sin θ＝h/l，门间沿轨合冲量约为 mgh t/l。卡尺读数 10.0 mm，速度测量用这一宽度除以挡光时间。',
 '核对两种测量|两速率相减后乘 0.2000 kg，动量增加 0.120 kg·m/s。与合冲量比较，缩窄遮光板可使平均速度更接近瞬时值。')
teach('P2024-浙江（6月）-15','带正电小球沿光滑斜杆上滑',i=>{
 if(i===2)return triangleF(69,'qBv₀','tₘ','F')+dash(69,96.5,293,96.5,R,2)+L(239,84,'mg cos θ',R)+cap('虚线若恰过半高，杆的弹力总冲量为零')
 return rep(20,j=>[3,8,11,12,13,17,18].includes(j)?'':L(37+71*(j%5),42+39*Math.floor(j/5),'×',gray))+l(34,164,308,55,edge,4)+B(160,114)+
 (i?arrowAt(160,114,83,-111.7,'qBv',C)+arrowAt(160,114,49,68.3,'',R)+L(232,161,'mg cos θ',R)+cap('垂直杆方向上，洛伦兹力随着速率一起减小'):
 arrowAt(154,99,94,-21.7,'v₀')+cap('匀强磁场垂直纸面向里，小球上滑至最高点'))
},'沿杆先求位移|沿杆减速度为 g sin θ。磁力垂直杆且方向固定，冲量大小为 qB 乘速度图面积，即 qBv₀²/(2g sin θ)。',
 '垂直杆看总冲量|垂直杆动量不变。若平均磁力 qBv₀/2 正好抵消重力的法向分量，虽有时需要杆施力，整个过程杆的冲量却为零。')
teach('P2022-福建-8','氙气电离后在通道内加速喷出',i=>{
 if(i===2)return powerBar(57,'全部进气',293,'100%')+powerBar(126,'喷出离子',293*.95,'95%',C)+cap('先由推力求已电离的质量流率，再除以 0.95')
 return panel(68,46,219,12,'slate')+panel(68,142,219,12,'slate')+panel(68,56,10,27,'ochre')+panel(68,119,10,24,'ochre')+dash(282,58,282,142,C,3)+L(35,106,'氙气')+
 repeat([94,107,120],y=>bright(92,y,orange,5))+repeat([74,102,130],(y,j)=>B(140+39*j,y,'','azure',6)+V(149+39*j,y,i?30+23*j:91,0,'',T))+
 (i?L(176,31,'qU  →  ½mv²')+cap('单个离子从静止加速，已知比荷 q/m'):L(173,31,'加速电场 E 向右')+cap('电离比例 95%，推力 80 mN'))
},'单个离子看能量|把 qU＝½mv² 两边同除以 m，直接用比荷求电压，约为 175 V。',
 '整股气流看动量|每秒喷出离子的动量大小等于推力数值，质量流率为 F/v＝5×10⁻⁶ kg/s。进气还有未电离的 5%，故每秒进气约 5.3×10⁻⁶ kg。')
teach('P2024-福建-7','光滑斜面上拉力每隔 t₀ 反向',i=>{
 if(!i)return incline(24)+g(205,98,slab(0,0,'m')+V(-24,-18,-88,0,'F',R),-24)+cap('沿斜面向下为正，拉力大小为 2mg sin θ')
 if(i===1)return plane(51,110,'t','a')+p('M51 41H112V133H173V41H234V133H295',C,3)+L(80,31,'＋3')+L(142,154,'−1')+cap('以 g sin θ 为单位，正负拉力都要叠加重力分量')
 return plane(51,161)+f('M173 161V117L234 51L295 73V161Z',mint)+p('M51 161L112 95L173 117L234 51L295 73',C,3)+dash(234,51,234,161)+L(201,141,'③')+L(263,141,'④')+cap('速度从未变负，第四段的图下面积更大')
},'先求每段斜率|沿坡重力分量不变，合加速度依次为 3、−1、3、−1 倍的 g sin θ。外力反向只会让速度开始减小。',
 '首尾接成折线|以 gt₀ sin θ 为单位，四段末速度为 3、2、5、4。第三和第四段时长相等，比较平均速度即可比较位移。')
teach('P2026-广西-5','立定跳远，起跳方向与发力时间不变',i=>{
 if(!i)return road(156)+athlete(93,153,2.5,'run')+arrowAt(117,88,97,-29,'v')+dash(117,88,272,88)+cap('训练后，起跳时对地面的平均作用力增大')
 return l(81,165,288,62,gray,1.5)+repeat(i===1?[102]:[102,187],(w,j)=>{
  const x=81+w,y=165-w*.5,c=j?T:C
  return V(81,165,w,-.5*w,'',gray)+down(x,y,-48,'',R)+V(81,165,w,-48-w*.5,'',c)
 })+L(105,52,'地面冲量',C)+L(238,141,'离地动量',gray)+cap('红箭头为向上的 mgΔt，前后长度相同')
},'把重力冲量移项|地面冲量与向下的重力冲量合成离地动量。反过来，地面冲量等于离地动量再加一个向上的 mgΔt。',
 '比较两条合矢量|离地动量在同一斜射线上，和向上的定长矢量夹锐角。地面冲量增大只能对应更长的离地动量，起跳速率就更大。')
teach('P2026-海南-16','椰子下落与撞地分成两段',i=>{
 if(i===2)return plane(60,152,'t','F')+strip(60,56,233,mint,96)+L(180,112,'30 N·s')+L(286,174,'0.01 s')+cap('等效矩形的面积给冲量，高度是平均力')
 return road(158)+panel(63,28,23,130,'sand')+branch(48,27,139)+B(168,i?145:51,'','jade',12)+H(252,51,145,'5 m')+
 (i?down(168,60,69,'10 m/s')+cap('下落 1 s 后接触地面，速度向下'):
 L(183,93,'3 kg')+cap('静止开始下落，不计空气阻力'))
},'碰前先算自由落体|由 h＝½gt² 得 t＝1 s，v＝gt＝10 m/s，动量大小为 30 kg·m/s。',
 '除以碰撞时间|接触阶段按题意忽略重力。地面向上冲量让动量减为零，平均力为 30/0.01＝3000 N。')
teach('P2026-浙江（6月）-9','锤落下、碰上桩、一起陷入软土',i=>{
 const y=i===2?100:75
 return r(20,144,320,34,peach)+panel(126,y,47,173-y,'sand')+panel(110,i?y-38:15,79,38,'slate')+L(149,i?y-14:40,'锤')+L(148,124,'桩')+
 (i===2?down(204,165,-119,'阻力',T)+down(73,70,68,'重力')+cap('从 0.6 s 到 0.8 s，把锤和桩看成整体'):
  down(208,39,i?86:40,i?'共同速度':'下落',C,39)+cap(i?'锤速度由 6 m/s 突降，桩原来静止':'锤质量 1 t，桩质量 3 t'))
},'碰撞前后比较动量|重锤自由落下 0.6 s，速度为 6 m/s。碰撞极短，桩和锤的总动量近似不变，共速为 1.5 m/s。',
 '只算外力冲量|两者共同减速 0.2 s。取向上为正，(F阻−4000g)×0.2＝4000×1.5，土给的平均阻力为 7×10⁴ N。')
teach('P2023-广东-10','窗帘滑块碰撞时电机仍在推',i=>{
 if(i===2)return V(161,75,-90,0,'−0.18',R)+V(161,75,110,0,'＋0.22',T)+V(161,143,20,0,'总和 ＋0.04',C)+cap('两块动量变化量之和等于电机冲量，单位 N·s')
 const x=i?142:76,u=i?188:218
 return l(23,101,337,101,gray,6)+repeat([x,u,303],(h,j)=>slab(h,117,1+j,j?'jade':'sand')+panel(h-11,118,22,52,'azure'))+V(x,67,i?60:101,0,i?'0.22 m/s':'0.40 m/s')+V(x-65,98,41,0,'F',R)+cap(i?'0.04 s 后达到共同速度':'每块 1 kg，滑块 2 起初静止')
},'分开看每块|取向右为正，滑块 1 的动量变化量为 1×(0.22−0.40)，滑块 2 为 1×(0.22−0)。',
 '总动量不守恒|两变化量相加非零，正好多出电机冲量。滑块 2 水平方向只受碰撞力，平均大小为 0.22/0.04＝5.5 N。')
teach('P2023-福建-7','形状相同的图，一张表示速度，另一张表示合力',i=>repeat(['v','F'],(s,j)=>g(35+j*173,0,
 axis(0,105,126,26,'t',s,171)+
 (i>j?f('M28 105V53L56 105Z',mint)+f('M56 105L84 157V105Z',peach):'')+
 p('M0 105L28 53L84 157L112 105',j?R:C,2.5)+L(28,127,'2')+L(84,95,'6')+L(100,44,j?'乙':'甲')))+
 cap(['横轴均为时间，单位 s','甲的两块面积相抵，2 至 6 s 位移为零','乙的两块面积相抵，2 与 6 s 动量相同'][i]),
 '先查纵轴|甲的纵轴是速度，图下有向面积是位移。2 s 到 6 s 的正负面积相等，甲回到 2 s 所在位置。',
 '乙的面积是冲量|乙首末动量相同，期间却一直向前，因为到各时刻的累计冲量仍为正。因此两车位移不同。')
teach('P2024-北京-8','竖直抛出后，阻力一直与速度反向',i=>i===2?
 powerBar(56,'上升到最高点',268,'冲量大小 mv₀',R)+powerBar(128,'落回原高度',182,'冲量大小 mv₁',C)+cap('两段合冲量都向下，大小分别看起点和终点速率'):
 dash(48,152,310,152)+B(177,34)+L(214,40,'v＝0')+B(99,142)+B(252,142,'','jade')+
 (i?down(99,118,51,'阻力',R,-26)+down(252,118,-43,'阻力',R)+cap('上升和下降都克服阻力做功，机械能减少'):
 down(99,126,-71,'上抛',T)+down(252,55,71,'落下',C)+cap('分列上、下两程，在同一高度比较速度')),
 '用能量比速率|两程中阻力都做负功，回到原处的重力势能不变，动能却减少，所以 v₁＜v₀。',
 '以最高点作分界|合冲量等于动量变化。由向上到零和由零到向下，变化方向都向下，上升阶段的合冲量大小更大。')
}

{
teach('P2022-湖北-7','曲线运动只给三个时刻的速率',i=>{
 if(!i)return p('M38 139Q137 13 192 94T315 58',edge,3)+repeat([[38,139],[167.76,69.88],[315,58]],([x,y],j)=>B(x,y,['v','2v','5v'][j]))+cap('示意一条可能的轨迹，不能由速率推断方向')
 if(i===1)return powerBar(55,'第一段动能增加',40,'(4−1) × ½mv²')+powerBar(133,'第二段动能增加',280,'(25−4) × ½mv²',C)+cap('合力的功取决于速度大小的平方差')
 return V(100,52,-42,0,'mv')+V(100,52,84,0,'2mv')+D(58,184,78,'至多 3mv')+V(58,143,210,0,'5mv')+V(58,143,84,0,'2mv',T,22)+D(142,268,164,'至少 3mv')+cap('尾部对齐，两个端点的距离就是冲量大小')
},'功看动能差|功等于动能增加量，两段分别与 3、21 成正比，因此第二段的功是第一段的 7 倍。',
 '冲量取边界|前一段首末动量反向时差最大，后一段同向时差最小。两个边界都是 3mv，故后一段冲量大小不会更小。')
teach('P2023-河北-6','跳高支持力图的等面积矩形',i=>{
 if(i===2)return road(151)+athlete(112,149,2.1,'stand')+down(176,139,-96,'3 m/s',T,33)+H(274,43,139,'h')+cap('离地后竖直方向只受重力作用')
 return plane(52,152,'t','F/m')+strip(93,97,177,mint,55)+L(65,102,'22')+L(93,175,'10.10')+L(270,175,'10.35')+
 (i?strip(93,127,177,peach,25)+L(64,132,'10')+cap('扣去橙色的重力项，剩下合冲量除以质量'):
 p('M93 152C93 98 93 33 102 47L145 104Q165 64 207 105Q244 135 270 152',R,2.5)+cap('横轴为秒，纵轴按题干取单位质量的支持力'))
},'先扣掉重力|等面积矩形高度约 22 N/kg，历时 0.25 s。支持力减去体重后，单位质量合冲量约为 (22−10)×0.25＝3 m/s。',
 '竖直分运动|离地时重心的竖直速度约 3 m/s。到最高处这一分量变为零，重心上升高度 h＝v²/(2g)≈0.45 m。')
teach('P2023-重庆-7','导体杆下滑入磁场，速度由 v 增至 2v',i=>{
 if(i===2)return V(49,62,242,0,'mgt sin θ',T)+V(291,98,-121,0,'安培力冲量',R,23)+V(49,149,121,0,'mv',C)+dash(170,99,170,149)+cap('沿轨道向下为正，三支箭头只示合成关系')
 return incline(23)+r(54,66,119,24,ice)+L(111,83,'磁场区域')+dash(170,96,192,146,C)+B(i?111:233,i?139:87,'','ochre',6)+
 (i?arrowAt(111,139,-64,-23,'',T)+arrowAt(111,139,44,-23,'',R)+L(217,151,'安培力沿坡向上',R):arrowAt(224,90,-53,-23,'',C))+cap('沿导轨侧视，圆点表示杆的端面')
},'辨阻力方向|杆进入磁场后回路磁通量变化，感应电流产生的安培力阻碍下滑。尽管阻力存在，末速度仍比初速度大。',
 '绕开变力|合冲量是 m(2v−v)。重力沿坡冲量减去它，就是安培力冲量的大小。安培力随速度变，不能按匀加速取平均。')
teach('P2026-北京-6','匀速下滑时哪些量在改变',i=>{
 if(i===2)return incline()+H(307,57,146,'Δh')+tiltLoad(237,57,-30)+tiltLoad(83,146,-30)+cap('动能不变，高度下降，机械能减少')
 return side(30)+(i?arrowAt(181,67,54,90,'mg',R)+arrowAt(181,67,46.77,-120,'',C)+L(142,25,'N',C)+arrowAt(181,67,27,-30,'f',T)+cap('三个力的矢量和为零，单个力仍有冲量'):
 arrowAt(143,72,78,150,'v')+cap('在固定斜面上匀速直线运动'))
},'合力看动量|速度大小和方向都不变，合冲量 Δp＝0。支持力虽垂直速度、不做功，作用了一段时间仍有冲量。',
 '能量分项看|动能不变，重力势能降低。重力做正功，滑动摩擦做等量负功，物块的机械能减少。')
teach('P2026-四川-1','同方向匀速运动的两款机器人',i=>{
 if(!i)return road(138)+machine(79,138)+machine(238,138,4)+L(79,170,'75 kg')+L(238,170,'38 kg')+V(79,47,73,0,'10 m/s')+V(238,47,73,0,'10 m/s')+cap('两台机器人的速度相同')
 return powerBar(57,'人形',285,i===1?'75 kg':'750 kg·m/s')+powerBar(117,'四足',144.4,i===1?'38 kg':'380 kg·m/s',C)+
 (i===2?D(165.4,306,158,'370 kg·m/s')+cap('相同的速度把质量差按相同比例放大'):cap('先把质量用同一标尺排齐，相差 37 kg'))
},'先比较质量|同向且同速，动量大小之差为 (m₁−m₂)v。两台机器人相差 75−38＝37 kg。',
 '乘共同速率|质量差乘 10 m/s，得动量大小相差 370 kg·m/s。也可以各算 mv 后再相减核对。')
teach('P2022-重庆-4','碰撞时头部只受气囊作用力',i=>{
 const path='M43 153C83 149 73 91 112 52S159 104 205 130Q244 153 286 153'
 return plane(43,153,'t',i===1?'a':'F')+(i===2?f(path+'Z',mint)+L(133,133,'Δp'):'')+p(path,i===1?C:R,3)+
 (i===1?dash(128,49,128,153)+L(210,72,'a＝F/m',C):'')+
 cap(['力的大小先增加再减小','每个时刻的力都除以同一个质量','图下的面积累积成冲量，并非速度变化量'][i])
},'逐点比较|头部质量固定，只有气囊施力，任一时刻的加速度大小等于 F/m。因此两条曲线形状一致。',
 '别混淆面积和高度|力随时间累积才给动量的变化。曲线后半段虽然下降，作用方向未变，冲量大小还在增加。')
teach('P2024-辽宁-1','火箭升空时，哪些量带有方向',i=>{
 const sample=(x,a)=>rocket(x,146,a,1.4)+arrowAt(x+49,139,95,a-90,i===1?'v':'p',i===1?T:C)
 return (!i?rocket(153,154,0,1.8)+L(246,78,'长征五号')+cap('比较质量、速率、动量和动能'):
  i===1?sample(126,0)+cap('速度既有大小也有方向，速率只取大小'):
  sample(58,0)+sample(204,28)+cap('假设同质量、同速率，改变方向，动量也变'))
},'区分速度和速率|给出速率，只知道每秒走多远。要确定速度矢量，还需要指明朝哪里。',
 '看定义式|p＝mv 中的速度是矢量，质量为正，动量方向就是速度方向。动能只与速率平方有关。')
teach('P2022-北京-12','跳台滑雪的助滑、起跳和着陆',i=>{
 if(!i)return p('M23 54Q90 138 165 106M214 132Q267 165 338 165',edge,8)+athlete(94,109,1.8,squat,15)+L(172,66,'起跳区')+L(267,114,'着陆坡')+cap('分别观察雪板接触滑道的三个阶段')
 return road(154)+athlete(130,150,2.55,i===1?'stand':squat)+r(75,149,124,5,T)+
 (i===1?down(222,146,-111,'蹬道',T)+cap('起跳时，滑道给运动员向上的冲量'):
 down(214,57,76,'屈膝',R)+cap('着陆时延长缓冲时间，降低平均冲击力'))
},'起跳要改速度|起跳区快速伸腿蹬道，滑道给运动员向上的反作用力，使向上的速度分量增加。助滑深蹲主要减小迎风面积。',
 '着陆要延长时间|从相同着陆速度缓冲到稳定，动量改变量一定。屈膝让减速历时加长，平均合力减小。')
teach('P2026-江西-2','投篮后用同样的速度落地',i=>i===2?
 plane(52,158,'t','F−mg')+strip(52,106,212,mint,52)+p('M52 54H158V158',R,3)+L(109,40,'短时缓冲',R)+L(243,94,'屈膝',T)+cap('等效矩形面积都为 mv，底越长，高越小'):
 road(160)+athlete(143,157,2.8,i?squat:'stand')+
 (i?down(210,154,-112,'F',T)+down(76,87,55,'mg')+cap('缓冲期间，向上平均合力是 F−mg'):
 B(228,48)+down(210,88,59,'v')+cap('触地时速度向下，缓冲后竖直速度为零')),
 '先算动量变化|竖直向上取正，触地时动量为 −mv，停稳后为零。所以 (F−mg)Δt＝mv。',
 '时间变长|屈膝使缓冲时间增加，平均合力 mv/Δt 变小。体重固定，平均地面作用力 F 也减小。')
}


{
teach('P2025-陕晋宁青-15','同号粒子接近，共速时开始对 B 加恒力',i=>[
 ()=>pair(66,283,93,'A · m','B · 4m')+V(67,68,96,0,'v₀')+D(66,283,151,'l₀')+cap('施力前，B 从静止开始运动'),
 ()=>meeting(99,105,193,53,53,'v₀/5','v₀/5')+D(105,193,158,'l₀/11')+L(193,49,'P')+cap('局部放大，电势能变成起初的 11 倍'),
 ()=>powerBar(61,'按恒力的冲量与功',286,'l₀')+powerBar(143,'按两粒子给定位置',286*9/11,'9l₀ / 11',R)+cap('两种方法算出的质心位移不等',R)
][i](),
'先求最近距离|动量守恒给共速 v₀/5，动能的减少转为电势能。由距离反比得最小间距 l₀/11。再用 xA−xB＝10l₀/11 与 xA＋4xB＝v₀t₁ 联立求位移。',
'用质心核对|按冲量和功形式上得到 t₂＝2l₀/v₀，质心匀加速前进 l₀。但 A 从共速位置到 P 只走 l₀/11，B 走 l₀，质量加权平均为 9l₀/11。原末态条件互相矛盾。')
function hollow(x,y,offset){
 return o(x,y,54,ice,edge,3)+B(x,y+43.2*offset,'','ochre',10.8)
}
teach('P2026-河南-15','上抛球壳碰到天花板，壳内小球来回碰撞',i=>{
 if(!i)return ceiling(31,16,329)+road(174)+hollow(131,120,1)+V(52,145,0,-80,'11 m/s',C,32)+H(227,16,66,'6 m')+L(256,120,'D = 0.25 m')+cap('球壳与小球一起上抛，图示不按比例')
 if(i===1)return ceiling(29,24,150)+hollow(95,78,1)+hollow(265,127,-1)+V(126,73,0,43,'壳',R)+V(95,120,0,-43,'球',T,-21)+V(178,94,42,0,'0.1 s')+cap('重力给两者相同的加速度，相对速率不变')
 const X=j=>35+25*j,Y=v=>154-10*v
 return plane(35,154,'t','v')+rep(11,j=>{
   const a=1+j-(j%2?3:0),z=X(j+1)
   return l(X(j),Y(a),z,Y(a+1),C,2.6)+l(z,Y(a+1),z,Y(a+1+(j%2?3:-3)),R,2)
 })+bright(X(8),Y(6),R)+L(174,63,'第 8 次前为 6 m/s',R)+cap('向下为正，每段增速 1 m/s，碰撞时交替跳变')
},'以球壳为参照|碰顶时壳和球的速率都是 1 m/s，碰后壳反向，相对速率为 2 m/s。0.1 s 走相对距离 0.20 m，球径 0.05 m。每次弹碰只使相对速度反向。',
'数清速度跳变|第 8 次碰前为 9−Δv＝6，故每次跳变大小是 3 m/s。逐段用平均速度累加位移，第 11 次碰后壳速 9 m/s，还剩 0.35 m，落地速率 √88 m/s。')
teach('P2023-福建-16','匀强电场中等质量异号滑块相向接近，先后接触弹簧和细杆',i=>{
 const x=i===2?180:i?117:67,u=i===2?251:300
 return road(130)+slab(x,130,'＋q')+slab(u,130,'−q','jade')+
   coil(x+23,105,i===2?u-23:x+96,105,4,5)+l(x+23,121,x+48,121,K,4)+
   (i===2?V(x,77,90,0,'2v₁',T)+V(u,39,-45,0,'−v₁',R)+cap('原过程碰杆前，滑块系统的动能比 S 处大 2mv₁²'):
    i?V(x,68,47,0,'qE',T)+V(x+47,68,47,0,'库仑力',T)+V(x,68,-94,0,'2qE',R)+L(x,164,'S')+cap('A 速度最小，瞬时合力为零，B 恰要启动'):
    V(x,71,77,0,'v₀')+V(220,38,80,0,'电场 E',T)+L(117,167,'S')+cap('两块质量均为 m，弹簧开始时为原长'))
},'查看速度最低点|到 S 前合力的功由 A 的动能变化给出。S 处库仑力为 qE，间距 √(kq/E)。弹力增至 3qE 时 A 又平衡，库仑力为 4qE，间距减半，据此算电场功。',
'对照相同间距|相向滑动时外力总和为零。两种过程从 S 到碰杆，起止间距相同，总功相同。新过程中两速度为 v 与 2v₁−v，令动能增量仍为 2mv₁²，得 v＝(1＋√3)v₁。')
teach('P2024-湖南-15','水平光滑圆环上，较重的 A 追上静止的 B',i=>{
 const P=a=>xy(172,97,69,a)
 if(!i)return rings(172,97,69)+B(...P(-125),'A')+B(...P(-13),'B','jade')+V(...P(-125),-55,38,'v₀')+D(103,172,97,'R')+cap('碰撞很短，沿当地切线列动量守恒')
 if(i===1)return rings(172,97,69)+linePlot([-90,30,150,-90],P,T,2)+pts([-90,30,150],P)+arcArrow(172,97,83,-90,30,R,2.7)+L(281,86,'⅓ 圈',R)+L(55,116,'或 ⅔ 圈',T)+cap('弹碰后追上一周，碰点恰为正三角形顶点')
 return D(42,173,36,'慢球路程')+strip(42,52,131,T)+strip(42,102,131,T)+strip(173,102,149,R)+D(173,322,141,'多走 2πR',R)+cap('沿环展开，每次相遇都相差整整一周')
},'弹碰的几何约束|若粘合，先求共速再用总质量算向心力。弹碰时相对速率仍为 v₀，慢球 A 在再次相遇前走 1/3 或 2/3 圈。联立弹碰速度式得质量比 2 或 5。',
'非弹碰逐段求和|第 j 次碰后相对速率为 eʲv₀，再相遇需 2πR/(eʲv₀)。由切向动量和相对速度求 B 速率，奇偶两段配对，常数项抵消，余下按等比数列求和。')
teach('P2026-北京-20','入射中性粒子碰静止原子核，比较两种探测信号',i=>{
 if(i===2)return powerBar(60,'核反冲上限',4.5,'0.03 keV',C)+powerBar(139,'电子信号上限',271.2,'约 1.8 keV')+dash(171,58,171,166,R,2)+L(171,28,'阈值 1 keV',R)+cap('同一能量标尺，电子信号有机会越过阈值')
 const x=i?184:63
 return B(x,102,'粒子 m','jade',8)+B(227,102,'核 M','ochre',26)+o(227,102,49,'none',gray,1.5)+B(275,92,'','azure',6)+
   (i?V(184,36,44,0,'u',T)+V(227,36,44,0,'u',T)+cap('两者共速时，留给电子的能量最大'):V(77,102,72,0,'v')+cap('碰撞前原子核静止，电子信号来自损失的动能'))
},'让剩余动能最小|总动量一定时，共速 u＝mv/(m＋M) 使两体总动能最小。核动能为 Mu²/2，初动能减去两体共速后的总动能，就是电子最多可得的能量。',
'比较探测门槛|核反冲上限出现在弹碰，电子能量上限与它之比为 (M＋m)/(4m)。代入质量比 240，电子上限约为核反冲上限的 60 倍。')
teach('P2025-江苏-14','向右运动的玻璃球夹在两列相同钢球之间',i=>{
 const row=(y,x,u)=>road(y+11)+rep(3,j=>B(49+j*24,y,'','slate')+B(u+j*24,y,'','slate'))+B(x,y)
 return i===2?row(64,187,234)+V(187,42,-82,0,'v₀/2',R)+row(155,137,246)+V(137,130,41,0,'v₀/4',T)+cap('钢球质量 3m，每次反弹速率减半，动能乘 1/4'):
 row(111,i?210:154,i?235:242)+(i?V(283,84,51,0,'v₀')+cap('质量相等，碰撞沿钢球列传递速度'):
 V(154,80,67,0,'v₀')+D(35,109,157,'n 个')+D(231,303,157,'n 个')+cap('橙色为玻璃球，两侧各示意一部分钢球'))
},'等质量逐对看|等质量正弹碰交换速度。玻璃球停下，右边钢球依次交出速度，最右端的球以 v₀ 离开。','换成三倍质量|和静止 3m 钢球正弹碰，玻璃球速度乘 (m−3m)/(m＋3m)＝−1/2。两列内部用等质量的速度交换，经历 2n 次碰撞后自身动能为初值的 2⁻⁴ⁿ。')
teach('P2023-重庆-14','圆轨道上 N 与 M 相对，右侧 P 装有加速器',i=>{
 const pt=a=>xy(155,98,64,a)
 return rings(155,98,64)+panel(213,89,14,18,'ochre')+L(241,102,'P')+L(155,19,'M')+L(131,176,'N')+
 (!i?B(...pt(-90),'','jade')+B(...pt(90))+V(168,163,61,0,'v₀')+arcArrow(155,98,75,76,9)+cap('1 从 N 逆时针出发，每过 P 增速 v₀'):
 i===1?arcArrow(155,98,75,-90,-161,T)+arcArrow(155,98,75,-90,-19,R)+L(56,65,'2 · v₀',T)+L(256,65,'1 · v₀',R)+cap('P 后速度 2v₀，第一次碰撞后两球反向等速'):
 B(...pt(0))+B(...pt(180),'','jade')+arcArrow(155,98,75,0,120,R)+arcArrow(155,98,75,180,120,T)+bright(...pt(120),K)+L(275,138,'1 · 2v₀',R)+L(54,127,'2 · v₀',T)+cap('到 P 时两球相差半圈，再以相对速率 3v₀ 靠近'))
},'先算碰后速度|球 1 过 P 后向心力为 4mv₀²/R。弹碰使相对速度反向，两球等速故各为 v₀。球 1 反向，切向动量守恒给球 2 质量为 3m。',
'第二次相遇|第一次碰后球 1 到 P 要走 1/4 圈，球 2 同时走 1/4 圈。接着两球相向走完半圈，两段时间相加为 5πR/(6v₀)。')
teach('P2026-福建-7','三十度斜面上的两块由弹簧连接，只有 N 受摩擦',i=>{
 const x=i?193:238
 if(i===2)return road(135)+slab(80,135,'N','jade')+slab(261,135,'M')+coil(103,118,238,118)+V(80,77,73,0,'2.5 N',R)+V(261,77,-73,0,'2.5 N',T)+cap('沿坡展开，除弹力外的两合力等大反向')
 return ramp(45,183,321,23.65)+g(45,183,slab(80,0,'N','jade')+coil(103,-16,x-23,-16)+slab(x,0,'M'),-30)+
 (i?V(209,69,56,-32.33,'弹力',T)+V(104,139,-56,32.33,'弹力',T,24)+cap('N 将动时，弹簧压缩，弹力恰能平衡 M 的下滑分力'):
 L(269,141,'30°')+cap('N 质量 1 kg，M 质量 0.5 kg，初始为原长'))
},'看 N 的临界状态|取 g＝10 m/s²，N 最大静摩擦力 7.5 N，沿坡重力为 5 N，还需弹簧推力 2.5 N。此时 M 的下滑分力也为 2.5 N，故加速度瞬时为零。',
'辨清动量与能量|N 下滑后两块沿坡外力和为零，两次共速的总动能相同。但两块位移不同，两个反向外力的功不能抵消，故这两次弹性势能不同。')
}


{
teach('P2023-天津-11','上下相向运动，碰后粘在一起',i=>road(171)+
  (!i?B(151,28,'A · 2 kg')+B(151,160,'','jade')+L(211,165,'B · 1 kg')+V(151,144,0,-63,'v₀')+H(61,28,160,'1.2 m')+cap('A 自由落下，0.2 s 后与 B 相碰'):
   i===1?H(62,34,56,'0.2 m')+H(62,56,166,'h')+dash(90,56,305,56)+B(191,45,'')+B(191,67,'','jade')+V(129,36,0,29,'2',R,-16)+V(249,100,0,-58,'4',T)+cap('碰前速度单位 m/s，两球都受重力加速'):
   pair(120,218,70,'A','B')+V(120,111,0,55,'4',R)+V(218,166,0,-55,'4',T)+cap('两球动量等大反向，单位 kg·m/s')),
 '先找相遇高度|A 下降 ½gt²＝0.2 m，故 B 上升 1 m。重力加速度相同，两球匀速靠近，初速差为 1.2/0.2＝6 m/s。',
 '取碰前瞬间|B 的速度减至 4 m/s，A 达到 2 m/s。两球总动量为零，粘合瞬间静止，损失的动能等于碰前两球动能之和 12 J。')
function roll(i,names){
 const ends=[177,238,319],start=110
 return road(152)+l(17,28,61,69,edge,4)+table(69,60,start,59)+B(40,35,'','ochre',8)+B(start,61,'','jade',8)+dash(start,70,start,150,K)+L(start,177,'O')+repeat(ends,(x,j)=>
  bright(x,149,[T,C,R][j])+L(x,177,names[j])+
  (i?p(`M110 61Q${(x+start)/2} 61 ${x} 149`,[T,C,R][j],2.3):''))
}
teach('P2022-天津-9','斜槽上的碰撞和电表的分流修正',i=>i<2?
 roll(i,'MNP')+(i?L(215,30,'A 的动量减少量',T)+D(177,238,50,'MN',T)+cap('无碰撞落 N，碰后 A、B 分别落 M、P'):
 cap('A 从同一点静放，O 是重垂线所指处')):
 plane(47,158,'I','U')+l(47,72,287,158,C,3)+l(47,41,287,158,T,3)+V(124,100,43,0,'',R)+L(213,77,'U/Rᵥ',R)+bright(287,158)+cap('另一个实验，蓝线为测量结果，绿线为修正后'),
 '同高度平抛|出口水平，两球飞行时间相等。让入射球较重，避免反弹。用射程代速度，检查 mA·MN 与 mB·OP 是否相等。',
 '同电压平移点|电源实验的实测直线为 U＝4.5−1.8I，电源实际供电电流还要加 U/Rᵥ。电压越高，点向右移得越多，故横截距不变，纵截距增大。')
teach('P2026-甘肃-11','入射球每次都从 S 静止释放',i=>i<2?
 roll(i,'BAC')+L(19,19,'S')+(i?D(177,238,34,'OA−OB',T)+cap('非比例示意，三个平抛过程等时'):cap('A 是单球落点，B 与 C 是两球碰后的落点')):
 plane(52,157,'m₂','')+l(52,157,302,51,T,3)+L(121,29,'(OA−OB) / OC')+L(237,128,'斜率 1/m₁',T)+cap('固定入射球，改变被碰球的质量'),
 '只需比较射程|让两球球心等高，槽口水平。每次到出口的速度相同即可，轨道允许有摩擦。若动量守恒，则 m₁(OA−OB)＝m₂OC。',
 '想办法作直线|两边同除以 m₁OC，左边就是要作图的纵坐标。弹碰还满足 OC−OB＝OA，代入 m₁＝3m₂，得 OA＝2OB。')
teach('P2025-广东-11','两光电门之间的阻力补偿与吸能测试',i=>{
 if(i===2)return powerBar(48,'入射车 2',270,'10 ms  →  v₀')+powerBar(100,'碰后车 1',180,'15 ms  →  2v₀/3',C)+powerBar(152,'碰后车 2',90,'30 ms  →  v₀/3',R)+cap('等宽遮光条，速度与遮光时间成反比')
 return g(23,152,road(0,0,206)+track(205,0,-13,108)+gateHead(36,0)+gateHead(169,0)+(i?photocard(105,0)+V(134,-70,-80,0):photocard(262,-13,-13)+photocard(109,0)), -6)+
 L(56,66,'B')+L(180,54,'A')+L(298,32,'M')+cap(i?'同车通过两门，等时表明阻力已补偿':'车 2 从 M 静止下滑，车 1 放在两门之间')
},'先单车调节|同车过 A、B 的平均速率相同，说明两门之间近似匀速。再放车 1，等质量弹碰交换速度，车 1 过 B 应与车 2 过 A 用时相等。',
'用时间反求动能|加吸能材料后，两车速度都变了。质量相等，总动能与初动能之比为 (2/3)²＋(1/3)²≈0.56。')
teach('P2023-河北-7','正方形四球剪断 ad 后张开',i=>{
 const X=i?71:0,y=i?84:43,Y=i?152:163,o=i?9:0
 return (i?'':dash(120,y,240,y,R,3))+p(`M${120-X} ${y}L${120+o} ${Y}H${240-o}L${240+X} ${y}`,edge,2)+
  repeat([120-X,120+o,240-o,240+X],(x,j)=>B(x,j===0||j===3?y:Y,'','jade',8)+L(x-15,(j===0||j===3?y:Y)-8,'abcd'[j]))+
  (i?dash(180,27,180,177)+V(311,y,34.64,20,'',R)+V(49,y,-34.64,20,'',R)+
   (i===2?V(129,Y,0,-20,'v/2',T)+V(231,Y,0,-20,'v/2',T)+cap('沿竖直对称轴，四个动量分量之和为零'):
   dash(311,y,348,y)+L(316,63,'30°')+cap('上下指纸面方向，a、d 速率均为 v')):
   bright(180,103)+L(198,108,'O')+cap('水平光滑面上四球等质量，初电势能 E₀'))
},'看对称性|图示时刻 d 的速度与原 ad 成 30°。外侧两球的横向动量抵消，纵向都是向下的 mv sin30°。b、c 间距不变，速度沿对称轴。',
 '动量先于能量|b、c 各以 v/2 向上，恰好抵消外侧两球的纵向动量。四个动能之和为 5mv²/4，从 E₀ 中减去这部分才是此时的电势能。')
teach('P2024-安徽-8','三球由等边三角形变为一字形',i=>{
 const x=i?152:105,u=i?152:224,y=i?98:99,a=i?29:30,b=i?167:168
 return p(`M${x} ${a}L${u} ${y}L${x} ${b}`,edge,2)+
  (i?'':dash(x,a,x,b,R,3))+B(x,a,'','jade')+B(u,y,'','jade')+B(x,b,'','jade')+L(x-24,a+5,'1')+L(x-24,b+5,'2')+L(u+24,y+5,'3')+
  (!i?H(56,a,b,'d')+cap('剪断 1、2 间的线，其余两条长度仍为 d'):
   i===1?V(x,a,56,0,'',T)+V(x,b,56,0,'',T)+V(u,y,-112,0,'v',R)+L(241,44,'v/2',T)+cap('3 号球居中且向左，两侧球以相同速度向右'):
   H(52,a,b,'2d')+H(241,a,y,'d')+H(241,y,b,'d')+cap('只改变 1、2 间距，电势能减少 kq²/(2d)'))
},'用绳长约束|共线时相邻球沿线的分速度相等，合动量为零，故都垂直于线运动。由对称性和动量守恒，两侧球的速率各为中球的一半。',
 '只算变动的一对|1、2 间距加倍，它们的电势能减半。释放的能量等于 ½mv²＋2×½m(v/2)²，解得 v＝√[2kq²/(3md)]。')
teach('P2022-重庆-12','气垫导轨上两个滑块的位置记录',i=>{
 const P=[[49,35],[49,132],[160,111],[296,135],[296,168]]
 return plane(49,172,'t/s','x')+repeat([0,1,3,4],(j)=>l(...P[2],...P[j],i===1&&j===0||i===2&&j===4?R:C,2.8))+
  L(80,36,'①')+L(95,152,'④')+L(267,113,'②')+L(244,169,'③')+
  (i===1?dash(49,35,160,35)+dash(160,35,160,111)+L(238,72,'Δx ≈ −52 mm',R)+cap('约 0.9 s 内，B 的位置坐标变小'):
   i?V(290,139,0,22,'',R)+cap('碰后同一时刻，A 在 B 左侧，横坐标较小'):
   cap('局部趋势图，① 是 B 碰前的记录'))
},'斜率带正负|调平后，轻推单块应近似匀速。由图线①读 vB≈−0.058 m/s，乘天平所测质量 0.1978 kg，得 pB≈−0.011 kg·m/s。',
'用空间次序辨图|相遇前 A 的坐标较小。两滑块不能互相穿过，碰后 A 的坐标仍较小，应找交点右侧较低的那条线。')
teach('P2026-山东-11','粗糙程度不同的两物块在斜面上反复弹碰',i=>{
 if(!i)return g(40,49,road(0,0,293)+slab(51,0,'N')+slab(195,0,'M','jade'),23)+L(237,41,'M 恰能静止')+cap('N 无摩擦，M 的 μ＝tan θ，两物块等质量')
 return plane(54,151,'t','v')+p('M54 151H134V101H294'+(i===2?'V51H313':''),C,3)+
 p('M54 151L134 101V151'+(i===2?'L294 51V101L313 89':''),R,2.6)+L(134,174,'t₀')+
 L(197,83,'M',C)+L(91,89,'N',R)+(i===2?L(294,174,'3t₀')+cap('面积相等时再碰，M 匀速而 N 继续加速'):cap('首碰瞬间交换速度，M 得 v，N 变为零'))
},'先画一次交换|N 的斜率为 g sin θ。M 滑动时下滑分力恰抵消摩擦力，速度图为水平线。等质量弹碰使两物块交换速度。',
 '靠面积找再碰时刻|首碰后，从同一点开始的两块再次相遇，位移相等。让 N 的三角形面积等于 M 的矩形面积，得再过 2t₀ 碰撞，此前 N 的速度为 2v。')
}

{
teach('P2025-甘肃-4','下落球被从左侧水平击中',i=>road(158)+H(37,24,158,'20 m')+
 dash(160,25,160,158)+B(160,24,'','ochre',8)+pair(123,160,58,'B','')+L(180,32,'A')+D(160,290,175,'3 m')+
 (!i?V(62,58,47,0,'v')+cap('1 s 末碰撞，地面标出 A 的水平位移'):
 i===1?L(231,43,'先落 5 m',R)+V(160,58,0,77,'',R)+L(235,120,'再落 15 m',R)+cap('水平冲量不改变竖直运动，总时间仍为 2 s'):
 p('M160 58Q225 91.5 290 158',T,2.5)+V(160,58,130,0,'1 s 走 3 m',C)+cap('等质量弹碰，只交换水平方向的速度分量')),
 '竖直运动单独计时|从开始下落算起，20＝½gt²，得 t＝2 s。碰撞时已有向下的速度，不能把剩余高度当作一次新的自由落体。',
 '用剩下的时间|A 碰后水平速度为 3/1＝3 m/s。这正是 B 碰前沿两球心连线方向的速度。')
teach('P2023-辽宁-11','硬币从固定位置滑下，比较有无碰撞的停距',i=>{
 const coin=(x,y,a=0)=>g(x,y,ellipse(0,2,16,5,edge)+ellipse(0,0,16,5,sun,rust,2),a)
 if(!i)return l(24,38,95,112,edge,4)+table(112,95)+coin(61,63,46)+L(84,47,'B')+coin(153,105)+L(137,144,'O')+L(319,144,'A')+cap('先只放甲，再在水平段 O 处放乙')
 if(i===1)return repeat([158,75,250],(w,j)=>D(43,43+w,37+53*j,['OP','OM','ON'][j])+coin(43+w,57+53*j))+cap('分三行标出各次停距，示意长度不作比较')
 return plane(58,155,'s','v²')+l(58,155,287,44,T,3)+L(217,125,'斜率 2μg')+cap('同材质、同一水平段，用停距开方比较速度')
},'三次使用动能定理|甲选较重的一元硬币以免反弹。滑到停下时，初动能全被摩擦力消耗。故每段起点的速度均可写为 √(2μgs)。',
'约去共同因子|用甲的动量减少等于乙的动量增加，约去 √(2μg)，检验 (√s₀−√s₁)/√s₂ 是否等于 m₂/m₁。碰撞过程中的摩擦冲量会使两边有偏差。')
teach('P2025-河南-7','同一辆 N 车，先后与 P、Q 比较',i=>repeat(['P','Q'],(a,j)=>{
 const x=22+172*j,v=j?60:51,z=j?99:136,m=j?111:118,n=j?50:75
 return g(x,0,axis(0,162,143,26,'t','v',162)+
 p(`M0 ${v}H56C78 ${v} 69 ${z} 97 ${z}H139`,C,2.5)+
 p(`M0 ${m}H56C78 ${m} 69 ${n} 97 ${n}H139`,T,2.5)+L(24,v-8,a,C)+L(24,m-8,'N',T)+
 (i>j?V(40,v,0,z-v,'',C)+V(113,m,0,n-m,'',T)+L(115,25,j?'Q 变得少':'P 变得多',R):''))
})+cap(['两次碰撞的速度随时间变化','左图同样大小的冲量，P 的速度变化较大','右图 Q 的速度变化较小，故 Q 比 N 重'][i]),
 '比较速度变化的大小|碰撞中相互作用力等大反向，作用时间也相同，故两车 m|Δv| 相同。左图 P 的速度下降比 N 上升得多，P 较轻。',
 '以 N 为参照|右图 Q 的速度下降比 N 上升得少，Q 较重。只在同次碰撞中比较冲量，最后用 N 串起质量次序。')
teach('P2024-山东-13','两端的传感器各自量距离',i=>{
 if(i===2)return powerBar(60,'A 向右减速',121,'|Δv| ≈ 0.14 m/s',C)+powerBar(129,'B 向右加速',259,'|Δv| ≈ 0.30 m/s')+cap('动量变化量等大，B 的质量约为 A 的一半')
 if(i)return repeat([0,1],j=>g(36+j*171,0,axis(0,154,132,28,'t',j?'xB':'xA',154)+p(j?'M0 44L50 64L120 134':'M0 144L50 94L120 44',j?T:C,3)+dash(50,49,50,156,R)+L(50,174,'1 s')))+cap('两图同时转折，B 的读数先缓降，再急降')
 return road(129)+gateHead(36,129)+gateHead(320,129)+slab(127,129,'A')+slab(222,129,'B','jade')+
  D(49,104,56,'xA')+D(245,308,56,'xB')+V(117,81,49,0)+V(222,81,28,0)+cap('滑块都向右，两个传感器的正方向相反')
},'斜率先统一方向|两记录都在 1 s 转折。B 到右端的距离从 110 cm 降到 90 cm，说明 B 在向右运动，碰前速率是 0.20 m/s。',
 '动量变化等大|由两段斜率之差比较速度变化量的绝对值。B 改变得更多，应配较小的 200.0 g，A 配 400.0 g。')
teach('P2024-江苏-9','剪断右侧细绳，让拉长的弹簧回缩',i=>{
 const x=[42,59,84][i],w=[195,141,60][i]
 return road(155)+g(x,143,table(0,0,259)+panel(0,-63,13,63,'slate')+panel(246,-63,13,63,'slate')+
  coil(13,-19,w-23,-19,8,8)+slab(w,0,'B','jade',46,38)+(!i?l(w+23,-19,246,-19,edge,2):''))+
  (i===1?V(x+w,64,-83,0,'pB',R)+V(x+w,64,83,0,'pA',T):L(185,51,i?'压缩到最短':'弹簧拉伸'))+
 cap(['U 形板 A 与物块 B 起初都静止','经过自然长度，系统动能最大','相对速度为零，总动量也为零'][i])
},'动量只管水平方向|水平外力为零，板与物块的动量始终等大反向。弹簧恢复原长时弹性势能最小，可分给两者的动能最多。',
 '判断极值|总动能等于 p²/(2mA)＋p²/(2mB)，故动量大小也在弹簧原长时最大。压到最短时两者瞬时同速，由总动量为零知它们都静止。')
teach('P2024-福建-12','小车带着附加质量通过光电门',i=>road(146)+gateHead(76,146)+gateHead(190,146)+L(76,170,'B')+L(190,170,'A')+
 (i===2?photocard(190,146)+B(210,129,'','ochre',6)+V(185,65,-84,0,'d/Δt',T)+L(263,109,'M＋m')+cap('粘合后由遮光时间测共同速度'):
 photocard(285,146)+V(285,54,-75,0,'',T)+(i?L(76,76,'17.90 ms')+L(162,34,'13.56 ms')+cap('向左经过 A 后再过 B，挡光时间变长'):cap('先让空车从右向左通过两个光电门'))),
 '先补偿阻力|同一遮光片，过 B 的时间更长，说明小车向左减速。适当抬高轨道右端，直至小车通过两门的时间相等。',
 '分清两种速度|卡尺测得 d＝0.99 cm。d/Δt 是粘合后的速度，碰撞过程满足 mv＝(M＋m)d/Δt。多次测量换算出速度后再取平均。')
teach('P2022-北京-10','位置图的交点两侧，各有两条运动记录',i=>i<2?
 plane(50,151,'t/s','x/m')+p('M50 151L130 95L290 151',R,3)+p('M50 95H130L290 39',T,3)+
 L(130,173,'1')+L(290,173,'3')+L(31,100,'4')+L(31,44,'8')+
 (i?dash(130,95,290,95)+dash(290,39,290,151)+L(239,63,'＋4',T)+L(239,139,'−4',R):
  L(80,148,'m₁',R)+L(86,81,'m₂',T))+cap(i?'后 2 s 内位移等大反向，速率相等':'先分清斜线和水平线分别代表哪种运动'):
 road(124)+pair(126,199,111,'m₁','m₂')+V(126,86,-42,0,'−2m₁',T)+V(199,86,126,0,'6m₁',R)+cap('箭长表动量大小，取向右为正，单位制为 SI'),
 '从斜率读速度|1 s 前两物体的速度是 4、0，之后是 −2、2，单位 m/s。图线下降表示反向运动。',
 '再求质量比|动量守恒给 4m₁＝−2m₁＋2m₂，可知 m₂＝3m₁。碰后两者速率相同，质量大的动量大小和动能都更大。')
teach('P2022-湖南-4','同速中子分别撞击静止的氢核和氮核',i=>{
 if(i===2)return powerBar(58,'氢核',292,'M ≈ m')+powerBar(130,'氮核',292*56/225,'M ≈ 14m',C)+cap('靶核所获动能占入射动能的比例')
 return repeat([58,131],(y,j)=>B(i?145:61,y,'中子','azure',9)+B(206,y,j?'氮核':'氢核','ochre',j?18:10)+
  (i?(j?V(133,y,-78,0,'反弹',R):L(121,38,'近静止'))+V(226,y,j?12:90,0,'',T):V(78,y,76,0,'v₀')))+cap(i?'弹碰后，越重的靶核获得的速度越小':'两次实验的入射动量和入射动能相同')
},'先写弹性正碰|设中子和靶核质量为 m、M，联立动量守恒与相对速度反向，得靶核速度 2mv₀/(m＋M)。',
 '再比较动能|靶核获得的动能比例为 4mM/(m＋M)²。分母减分子为 (M−m)²，质量越接近时能量转移越充分。')
teach('P2025-贵州-2','甲在光滑冰面上追上乙并推开',i=>{
 if(i===2)return powerBar(58,'甲原有动量',282,'p₀')+strip(21,132,94,C,19)+strip(115,132,188,R,19)+L(68,120,'甲',C)+L(209,120,'乙',R)+cap('分开后同向，乙接过甲原动量的三分之二')
 return r(18,146,320,14,ice)+l(18,146,338,146,blue,2)+athlete(91,144,2.1,'run')+athlete(233,144,2.1,i?'run':'stand')+
  L(91,174,'甲')+L(233,174,'乙')+V(91,57,i?31:93,0,i?'v₀/3':'v₀')+(i?V(233,57,67,0,'同向',T):L(234,47,'静止'))+cap(i?'甲自身质量没变，只看速度的变化':'光滑水平冰面，水平方向无外力')
},'给原动量分份|设甲原有动量为 p₀。分开时甲的速度是原来的三分之一，故它的动量也只剩 p₀/3。',
 '从总量中扣除|乙最初静止，分开后动量为 p₀−p₀/3＝2p₀/3。比较两者动量，无须假设两人的质量相等。')
teach('P2026-海南-4','重球正碰静止轻球，观察重球的速度变化',i=>{
 if(i===2)return powerBar(59,'重球碰前',282,'v')+powerBar(132,'重球碰后',258,'(M−m)v / (M＋m)',C)+strip(279,132,24,R)+cap('红段为减少的速度，质量比越大，红段越短')
 return road(136)+B(i?151:77,111,'','ochre',24)+B(i?230:257,127,'','jade',9)+
  L(i?151:77,169,'a · M')+L(i?230:257,169,'b · m')+
  (i?V(151,71,46,0,'u',C)+V(230,71,97,0,'u＋v',T):
  V(77,70,86,0,'v'))+cap(i?'弹碰后，分离速度等于接近速度':'两球在光滑水平面上，M 远大于 m')
},'先用相对速度|设重球碰后速度为 u。弹性碰撞使相对速度反向，轻球碰后比重球快 v，所以它的速度为 u＋v。',
 '看差量|代入 Mv＝Mu＋m(u＋v)，有 v−u＝2mv/(M＋m)。当 M 远大于 m 时重球速度只减小一点，方向仍向右。')
}


{
teach('P2025-湖南-15','滑杆能动时，谁的速度沿切线',i=>{
 if(i===2)return cable(61,102,157,174)+L(172,176,'杆')+V(61,102,55,-73.33,'',T)+L(159,24,'相对杆',T)+V(61,102,36.67,-73.33,'',C)+L(53,30,'对地',C)+V(116,28.67,-18.33,0,'',R)+V(157,174,-18.33,0,'',R)+L(228,100,'杆的水平速度向左',R)+cap('k＝2 示意，竖直分速度相同，水平分速度不同')
 const x=i?188:140,a=i?124:220,b=i?74:122
 return wall(242,27,172)+p('M242 26H220',edge,4)+panel(100,122,142,8,'slate')+L(205,25,'A')+L(236,114,'B')+cable(x,122,a,b)+hub(x,122)+B(a,b,'','jade',7)+
 (i?D(140,188,153,'X')+D(124,220,49,'1.8L−X')+L(141,113,'37°')+cap('以 k＝2 为例，松手时滑杆向右移，机器人向左移'):
 H(76,26,122,'1.2L')+D(140,220,89,'L')+down(220,122,52,'v')+cap('装置侧视，机器人由 B 竖直向下起动，目标在 A'))
},'分清两个位移|杆右移 X，机器人左移 1.8L−X。系统水平方向质心不动，故 kX＝1.8L−X。松手后的水平射程就是后一个距离。',
 '分清两个速度|松手瞬间，相对杆速度沿圆的切线。若机器人水平分速度为 u，杆向左速度大小为 u/k，竖直分速度就是 (u＋u/k)cot37°。代入对地斜抛方程。')
teach('P2023-湖南-15','椭圆槽能沿地面后退，球的轨迹如何改变',i=>{
 const x=i===1?201:157
 if(i===2)return p('M62 69a100 64 0 0 0 200 0',gray,2)+band(198,69,64,0,180,T,3)+bright(198,69,K)+cable(198,69,253.43,101)+B(253.43,101)+L(192,49,'a−b')+L(231,75,'b')+H(304,69,101,'b/2')+cap('满足题给质量比时，球的对地轨迹变成绿色半圆')
 return road(158)+p(`M${x-100} 62a100 64 0 0 0 200 0`,edge,6)+p(`M${x-100} 62v96h200v-96`,edge,6)+dash(27,62,328,62)+bright(157,62,K)+L(145,51,'O')+
 (i?B(x,126)+D(157,x,35,'X')+D(x,257,84,'a−X')+V(x,126,-72,0,'球',C)+V(x,146,50,0,'槽',T,22)+cap('第一次到最低点，槽右移 X，球左移 a−X'):
 B(257,62)+D(157,257,29,'a')+H(125,62,126,'b')+cap('半椭圆截面，O 与地面相对静止'))
},'守恒只在水平|初态总动量为零。最低点有 MX＝m(a−X)，故槽移 ma/(m＋M)。速度也可结合水平动量与机械能守恒求。','从槽坐标换到地面|任意时刻 MX＝m(a−x)。把 x−X 和 y 代入槽的椭圆方程。若 M/m＝b/(a−b)，得 (x−a＋b)²＋y²＝b²。')
teach('P2024-河北-15','机器人走到 A 的尽头再跳，谁在后退',i=>{
 const x=i?25:103
 return road(157)+plank(x,132,104,'A')+plank(207,132,73,'B')+plank(280,132,58,'C')+g(i?129:103,132,machine(0,0),0,.63)+
 (i===1?D(129,207,76,'1.5 m')+V(111,104,-77,0,'A',T)+cap(' A 后退，机器人前进，两者相对位移共 2 m'):
 i?motion(129,91,63.435,78,0)+V(129,91,78,0,'vₓ',C,18)+V(122,64,-85,0,'3vₓ',T)+cap('最省功的一跳，A 的反冲动能也要计入'):
 D(103,207,51,'2 m')+L(58,100,'6 kg')+cap('三板静止相邻，每块 2 kg，水平地面光滑'))
},'先算间隙|A 后退 x，机器人相对地面前进 2−x。质心水平不动，故 2x＝6(2−x)，解得 x＝1.5 m。','再算最少功|水平动量守恒给反冲速率 3vₓ。合计动能 3(4vₓ²＋vᵧ²)，射程 2vₓvᵧ/g＝1.5 m，故 vᵧ＝2vₓ 时功最小。')
teach('P2025-北京-17','物体在竖直上抛的最高点裂成两块',i=>{
 if(i===2)return road(155)+motion(209,50,0,-170,105)+motion(209,50,0,85,105,C)+D(39,209,173,'2vt')+D(209,294,173,'vt')+B(39,151,'','ochre',7)+B(294,148,'','jade')+cap('两块共同下落 t，向相反方向飞行')
 return road(155)+dash(204,50,204,155)+(i?pair(179,230,49,'B · m','A · 2m')+V(177,49,-112,0,'2v')+V(230,49,56,0,'v',T)+cap('最高点动量为零，两块的动量大小相等，方向相反'):
 B(204,142)+V(204,142,0,-80,'v₀')+H(111,50,142,'用时 t')+L(203,37,'最高点')+cap('到达最高点后，质量 2m 的 A 水平飞出，B 质量为 m'))
},'最高点是分界|向上匀减速到零，v₀＝gt。裂开时守恒动量，B 向相反方向运动，速率为 2v。','对称用时|两块初始竖直速度均为零，下落时间也为 t。落地点的距离等于两段水平射程之和。')
teach('P2024-江苏-14','嫦娥六号分离，先给速度定正方向',i=>{
 const x=i?80:130,u=i?232:178
 return panel(x,88,45,43,'ochre')+panel(u,91,47,37,'azure')+panel(u+13,60,21,31,'slate')+panel(u+13,127,21,31,'slate')+L(x+22,114,'A')+L(u+23,114,'B')+
 (!i?V(116,45,111,0,'v₀')+L(x+22,158,'m')+L(u+24,180,'M')+cap('分离用时 Δt，分离后 B 仍沿原方向运动'):
 i===1?V(64,51,264,0,'正方向')+L(102,164,'v₁ 带符号')+V(279,109,60,0,'v')+cap('整体沿原方向的动量为 (m＋M)v₀'):
 V(80,108,-56,0,'',R)+V(279,108,56,0,'',T)+L(72,77,'B 推 A',R)+L(292,77,'A 推 B',T)+cap('只看 B，分离推力的冲量等于它的动量变化'))
},'短时看整体|取初速度方向为正，(m＋M)v₀＝mv₁＋Mv。解出的 v₁ 可能为负，速率取绝对值。',
 '单独看 B|推力在短时间内的冲量为 M(v−v₀)，取绝对值再除以 Δt 得平均推力大小。若 B 减速，图中两力方向同时反转。')
}


{
teach('P2026-江苏-16','弹性正碰后，对称双弹簧一同拉伸',i=>{
 const x=[167,243,262][i],u=i===1?168:x
 return repeat([38,154],(y,j)=>l(30,y,324,y,edge,3)+coil(x,96,u,y,4,6)+B(u,y,'','jade',8)+L(u-24,y-10,j?'A₂':'A₁'))+
 B(x,96)+L(x+22,118,'A')+B([55,98,240][i],96,'B','azure')+
 (i===2?D(167,262,57,'同位移')+dash(167,24,167,166):i?repeat([38,96,154],y=>V(y===96?x:u,y,58,0,'',T)):V(70,96,73,0,'v₀'))+
 cap(['B 只与中间球 A 发生弹碰','最大伸长时，三球以相同速度向右','弹簧恢复原长，B 再次追上 A'][i])
},'先单独看首碰|A 获得 v₁＝2Mv₀/(M＋m)。随后三球共速为 5v₁/11，动能减少量由两弹簧平分，每根储能 3mv₁²/22。',
 '用平均速度找再碰|恢复原长时三球位移相同，等于质心位移。若 B 恰好追上，它的恒速便等于质心速度 5v₁/11。代入 B 弹碰后的速度式，得 m/M＝1/11。')
teach('P2025-河北-15','导体棒先加速，再推着无人机到解锁线',i=>{
 if(i===2)return powerBar(57,'风阻功绝对值上限',262.5,'37.5 J',C)+powerBar(131,'降速 1% 所需能量',278.6,'39.8 J',R)+cap('取全程最高速估计阻力，仍不足以降速 1%')
 const x=i?124:54
 return repeat([56,139],y=>l(30,y,333,y,edge,5))+wall(x,47,147)+L(x+6,34,'a')+aircraft(178,103)+L(181,35,'b')+dash(295,27,295,155,R)+L(279,30,'N')+
 (i?V(205,86,75,0,'500 N')+D(130,295,166,'3.75 m'):D(60,295,166,'5 m'))+cap(i?'锁定后一起加速，从 5 m/s 增至 20 m/s':'忽略阻力，棒先走 1.25 m，再与 b 碰撞')
},'分清锁定和解锁|BIL＝500 N，碰前棒速 25 m/s。锁定时动量守恒，减少的动能存入弹簧。再加速到 N，解锁后棒恰停，能量全给无人机，速度最大为 25 m/s。',
 '按上限估算|风阻功绝对值不超过 k×20²×3.75。分离前整体若从理想的 20 m/s 降到 19.8 m/s，要减少 39.8 J，故实际速度可达理想值的 99%。')
teach('P2025-重庆-15','A 未共速就离带，追上运动中的 B',i=>{
 if(!i)return road(118)+belt(33,118,149)+friction(257,118,340)+boxes(59,204,118)+V(61,65,74,0,'带速')+V(204,65,43,0,'B',T)+D(33,149,164,'d')+cap('碰撞发生在光滑段，碰后两块都向右')
 if(i===1)return duo(105,194,['u','w'],['m','nm'])+cap('设 B 原速为 w，能被追上要求 0＜w＜u')
 return V(59,67,218,0,'追及速度 u−w')+V(59,131,125,0,'分离速度 (1−n)vB',T)+D(59,277,163,'分离速度的允许范围')+cap('分离速度非负，且不能大于追及速度')
},'从离带速度找范围|离带速度 u＝√(2μgd)。若碰后等动量，则 vA＝nvB。代入动量守恒，vB＝(u/n＋w)/2。',
 '先分离，再检查动能|要求 0≤(1−n)vB≤u−w。结合 0＜w＜u 得 1/3＜n≤1。再把条件写成对 vB 的约束，得到 u/2＜vB＜3u/2。')
teach('P2026-甘肃-14','小块滑离可动圆弧后撞墙返回',i=>{
 const x=i?21:46
 return road(148)+quarter(x,148,88)+wall(319,68,148)+friction(134,148,319)+L(134,177,'A')+L(319,177,'B')+
 (!i?B(57,60,'')+L(85,107,'R')+D(134,319,92,'1.5 m'):
  i===1?B(109,137)+V(108,101,128,0,'4 m/s')+V(108,75,-32,0,'1 m/s',R):
   V(134,78,185,0,'去',T)+V(319,107,-185,0,'回',R)+B(135,137))+
 cap(['A 左侧光滑，AB 粗糙，碰墙不损失动能','分离一刻，相对速度大小是 4＋1＝5 m/s','返回 A 时，与向左运动的大物块等速'][i])
},'速度选对参照物|水平动量和机械能守恒给出对地速率 4、1 m/s。分离前圆弧水平加速度为零，竖直方向 N−mg＝m×5²/R，得 N＝35 N。',
 '摩擦功用总路程|小块两次过 A 的速率为 4、1 m/s。摩擦耗散 2μmgL 等于两次动能之差，得 μ＝0.25。')
teach('P2026-天津-10','剪断水平绳，小球撞木块后静止',i=>{
 if(i===2)return road(137)+bob(196,24,103)+slab(147,137,'M','jade')+V(147,69,-93,0,'1 m/s')+cap('小球停下，木块克服摩擦直至停止')
 return road(151)+bob(161,26,115,60)+slab(127,151,'M')+dash(161,26,161,141)+L(187,79,'60°')+
 (i?sweep(161,26,115,60,0)+H(297,83.5,141,'0.2 m'):(l(261,83.5,323,83.5,K,2)+wall(323,43,126)))+
 cap(i?'下摆过程只有重力做功，落差为绳长一半':'小球质量 0.02 kg，水平绳拉向右')
},'剪断前后两条规律|剪断前由 F cos60°＝mg 得 F＝0.4 N。剪断后下降 0.2 m，最低点速度为 2 m/s。',
 '碰撞和滑行分开|碰撞中水平动量守恒，小球动量全部转给质量加倍的木块，速度为 1 m/s。木块减速度 μg，停距 v²/(2μg)＝0.5 m。')
teach('P2023-广东-15','药盒从同一平台边沿飞向圆盘',i=>{
 if(i===1)return duo(107,186,['2v₀',''],['B','A'])+L(107,168,'2m')+L(186,168,'m')+cap('碰撞前 B 追上静止的 A，碰撞中损失四分之一动能')
 return table(78,27,111,66)+road(158)+slab(85,78,'A','jade')+H(19,81,158,'L')+ellipse(222,155,37,5,blue)+
 (i?motion(111,78,0,74,77)+motion(111,78,0,148,77,C)+D(111,222,175,'s')+cap('两射程之比为 1 比 2，圆心在两落点中间'):
 slab(38,78,'B')+cap('只看最后一段，A 恰在平台右端 N 停下'))
},'速度先定先后|先对 B 下滑列动能定理，克服阻力做功 6mgL−3mv₀²。碰撞时守动量，动能剩 3/4。取前盒更快的解，A、B 速度为 2v₀、v₀。',
 '同高度，同时间|平抛时间都是 √(2L/g)。直径两端的横坐标取平均，即圆心到平台边沿的水平距离 s＝1.5v₀√(2L/g)。')
teach('P2024-上海-4','用引力势能连接摆球与彗星两个情境',i=>{
 if(i===2)return ellipse(178,101,131,61,'none',edge,2.4)+B(62,101,'太阳','ochre',15)+B(47,101,'','azure',5)+B(178,162,'','azure',5)+l(62,101,178,162,T,2)+L(157,125,'r')+L(35,93,'a')+L(194,177,'b')+L(325,105,'c')+cap('太阳在焦点，等时内彗星扫过的面积相等')
 return bob(130,26,70,-37)+B(130,96,'','jade')+panel(112,107,36,58,'slate')+road(165)+
 (i?motion(130,96,0,145,69)+D(130,275,174,'射程')+cap('等质量弹碰交换水平速度，b 随即平抛'):
 l(25,82,88,82,K,2)+L(66,61,'a')+L(155,99,'b')+H(235,96,165,'1.6 m')+cap('示意不按比例，剪断 a 左边的水平线'))
},'近地面取 mgh|a 下降 l(1−cos θ) 后速率约 1.4 m/s，b 碰后获得该速度。由 1.6 m 算平抛时间，再求射程约 0.8 m。',
 '远离地面换势能|以无穷远为零点，势能为 −GMm/r。由机械能守恒得 v₂²＝v₁²＋2GM(1/r₂−1/r₁)。彗星近太阳时快，等时扫过的面积始终相等。')
teach('P2025-四川-15','沿斜面俯视半圆挡板，甲在 c 点碰乙',i=>{
 return p('M116 166V40a18 18 0 0 1 36 0',edge,4)+dash(152,40,152,166)+
 L(98,170,'a')+L(98,45,'b')+L(162,22,'c')+L(172,47,'d')+L(172,171,'e')+B(134,22,'','jade',6)+
 (!i?B(116,166,'','ochre',6)+down(241,53,83,'g′',C)+H(64,40,166,'7R'):
 i===1?motion(134,22,0,18,144)+arc(134,40,18,-90,0,R,3)+l(152,40,152,166,R,2)+L(238,79,'贴弧或脱离'):
 motion(134,22,0,18,18,R)+motion(134,22,0,18,144,R)+motion(134,22,0,18,77)+L(256,34,'d、e 之间',T)+l(251,58,251,158,edge,1)+repeat([58,101,158],(y,j)=>bright(251,y,j===1?T:R,4)+L(286,y+5,['d','交点','e'][j])))+
 cap(['沿斜面向下等效加速度 g′＝g sin θ','红线贴挡板，绿线从 c 类平抛到 e','类平抛的交点在 d 与 e 之间，不含端点'][i])
},'顶点速度要分支|甲临界顶速 √(g′R)。用弹碰速度式求乙速，乙可贴弧到 d 再直达 e，要求 m₂/m₁≤1。也可离弧，横跨 R 时下落 8R，此时质量比为 7。',
 '改问穿过边线|贴弧只能沿边，不能穿过。要从内部穿出，横跨 R 的落差须在 R 和 8R 之间，乙速介于 √(g′R)/4 与 √(g′R/2)，再反推甲的初动能。')
teach('P2026-云南-15','倒 V 管道内的大球能否连续翻过坡顶',i=>{
 if(i===2)return plane(50,154,'X','X′')+l(50,154,265,25,gray,2)+l(50,108,265,61.56,T,3)+bright(169.8,82.1,R)+L(220,124,'极限在交点',R)+cap('横纵轴为相邻两次碰后速率的平方')
 return p('M22 32L90 101L121 71L181 131L212 101L272 161L303 131',edge,6)+repeat([90,181,272],(x,j)=>B(x,88+30*j,'','jade',8))+
 (i?V(115,25,48,0,'',R)+V(115,52,128,0,'',T)+L(268,31,'速率')+cap('弹碰后大球速率为 3u/5，小球为 8u/5'):
 B(32,28,'','ochre',8)+H(24,32,101,'h₀')+L(198,61,'M＝4m')+cap('每段上升 h₁ 后下降 h₂，谷底各有一小球'))
},'先看第一碰|从 h₀ 落下给出 u＝√(2gh₀)。大球与静止小球弹碰，保留 3/5 的速率，等质量小球碰撞只交换速度。',
 '递推平方更方便|从一谷到下一谷先增加 2g(h₂−h₁)，再乘 9/25 得 X′。题设下 X 递减，极限仍须不低于 2gh₁，化简得 h₁≤9h₂/25。')
}

{
teach('P2026-湖北-15','两斜坡之间的水平段上再碰一次',i=>{
 const x=i?154:24
 return p('M19 73L122 132H238L341 73',edge,5)+L(122,154,'A')+L(238,154,'B')+B(x,i?120:63,'','ochre')+B(180,120,'','jade')+
 (!i?H(38,73,132,'h')+D(122,180,84,'h')+D(180,238,84,'h')+cap('甲质量 m，乙质量 km，两坡倾角相同'):
 i===1?V(168,93,70,0,'乙',T)+V(148,93,-42,0,'甲',R)+cap('示例为 1＜k＜3，甲反弹，乙先到右坡'):
 p('M181 95H239L316 51',T,2.5)+V(238,67,-116,0,'再过 2h',C)+cap('反向分离时，考虑较快者折返到另一端的时间'))
},'首碰后先判方向|u＝√(2gh)。甲、乙速度为 (1−k)u/(1＋k)、2u/(1＋k)。乙所得冲量等于末动量。按 k 与 1、3 的关系先分方向、再分速率大小。',
 '只许一个物块上坡|k＝1 时甲静止。其余情形记快慢速率为 V、w。较快者上坡往返需 4V/g，同向要求 h/V＋4V/g≤h/w，反向则左边再加 2h/V。')
teach('P2026-广东-14','两个摆锤同时撞挡板，带着外壳离地',i=>{
 const a=i?90:42
 return rings(178,98,71)+panel(152,12,52,21,'slate')+repeat([-1,1],j=>{
  const [x,y]=xy(178,98,60,90+j*a)
  return panel(172+62*j,84,15,7,'slate')+l(178,98,x,y,edge,2)+B(x,y,'','ochre',8)+(i?down(x,y,i===1?-42:42,'',T):'')
 })+L(178,87,'O')+cap(['摆锤从最低点向两侧摆起，图示途中','撞板前两摆锤都向上，水平动量相消','落地时外壳停，两摆锤仍有向下速度'][i])
},'先升高 R 再合并|每锤由 4 m/s 减至 2√2 m/s。碰撞极短，竖直动量守恒得整体速度 √2 m/s。整体动能 4 J，对应升高 0.10 m。',
 '统一势能零点|从起始到外壳落地停止，外壳高度复原，两摆锤比初始高 R。初动能 16 J，末态还剩动能 2 J 和增量势能 8 J，机械能损失 6 J。')
teach('P2026-浙江（6月）-16','俯视 U 形水平装置，跟踪 a 折返与 b 振动',i=>{
 const x=i===2?90:130
 return p('M39 53H237a45 45 0 1 1 0 90H128',edge,5)+belt(40,143,130,19)+wall(31,34,72)+coil(43,53,x-11,53,5,7)+slab(x,64,'b','jade',23,22)+
 L(130,28,'F')+L(237,38,'E')+L(294,102,'D')+L(130,180,'B')+
 (i===2?B(130,53)+dash(130,40,130,88)+V(91,87,34,0,'',T)+cap('带转动时 a 再到 F，b 恰在压缩最短处'):
 i?B(184,53)+V(196,53,47,0,'',R)+V(126,87,-46,0,'',T)+cap('首次弹碰，a 反向，b 向 G 压缩弹簧'):
 B(46,132)+V(47,115,66,0,'v₀')+L(24,25,'G')+cap('a 从 A 上带，在 F 碰静止的 b'))
},'先算首次弹碰|无论带静止还是以 3 m/s 转动，a 离带均为 3 m/s，D 处侧向力 3 N。弹碰后 a 反向速率 2 m/s，b 速率 1 m/s，最大弹性势能 0.25 J。',
 '两路同时计时|传送带转动时，a 光滑段往返共 1.75 s，带上折返共 0.50 s。2.25T 时 b 在最左端，随后 b 向 E 运动，与 a 在弹簧仍压缩时相碰。')
teach('P2025-山东-17','可动曲轨把竖直下落改为水平抛出',i=>{
 if(i===2)return road(135)+boxes(82,268,135,'a','b')+B(83,91)+coil(105,119,245,119,7,9)+V(86,54,-57,0,'共速',C)+V(270,54,-57,0,'共速',T)+cap('解锁后，弹簧伸长最多时两端速度相同')
 return road(155)+panel(202,86,119,69,'slate')+p('M202 86C232 86 218 139 268 139Q308 139 308 86',ivory,6)+L(207,73,'P')+boxes(54,141,155,'a','b')+coil(77,139,118,139,4,4)+
 (i?motion(202,86,0,-148,25)+B(202,86)+V(202,49,-92,0,'6 m/s')+V(226,172,67,0,'',T)+cap('曲轨向右退，球向左飞出并与 a 粘合'):B(308,24)+H(265,24,86,'2 m')+cap('小球落入 Q，P 与 Q 等高，b 暂时锁住'))
},'分清三次选系统|球和轨道守水平动量及机械能，离轨速率分别为 6 和 2/3 m/s。球再与 a 粘合，水平速度变为 2 m/s。',
 '解锁时重新记账|F＝15 N 时弹簧已存 F²/(2k)＝2.25 J，a 与球速度为 1 m/s。解锁后水平动量守恒，共速 2/3 m/s，减少的动能再加给弹簧，最大储能 2.5 J。')
teach('P2025-河南-14','P 依次经过间隔铺设的防滑带',i=>{
 if(i===2)return powerBar(51,'全部防滑带',112,'7/5 s')+powerBar(103,'首段光滑面',48,'3/5 s',C)+powerBar(155,'第二段光滑面',240,'3 s',R)+cap('相同的光滑距离，第二次通过时慢得多')
 return road(132)+rep(3,j=>friction(112+90*j,132,152+90*j))+
 (i?repeat([7,5,1],(v,j)=>V(112+90*j,80,11*v,0,v+' m/s'))+cap('每完整通过一条防滑带，速度平方减 24'):
 boxes(44,112,132,'Q','P')+V(43,75,67,0,'7 m/s')+D(112,152,155,'2.4 m')+D(152,202,174,'3 m')+cap('碰前 Q 向右，P 静止在第一条带左端'))
},'用速度平方串起来|动量守恒给 Q 碰后速度 3.5 m/s，碰撞损失 24.5 J。P 从 7 m/s 开始，每带扣去 2μgl₂，两段光滑面的速度为 5、1 m/s。',
 '同样减速度合并算|所有粗糙段合计把速度从 7 减到零，用时 7/(μg)。另加两段光滑面匀速通过的时间，得到总时间 5 s。')
teach('P2025-海南-17','工件滑入箱内，粘合后在长带上共速',i=>{
 if(i===2)return plane(47,162,'u','Q')+p('M62 58Q158 266 254 58',T,3)+dash(48,122,287,122,R)+repeat([98,218],(x,j)=>bright(x,122,R)+L(x,145,j?'2.6':'0.6'))+L(158,178,'1.6')+cap('横轴为带速，单位 m/s，热量相同有两个交点')
 return road(132)+arc(125,11,121,90,143,edge,5)+belt(204,132,313)+
 (i?slab(180,132,'A＋B','jade',64)+V(180,78,93,0,'1.6 m/s')+cap('先用落差求底速，再用碰撞动量求上带速度'):
 B(37,76,'A')+slab(160,132,'B','jade')+L(83,48,'53°')+V(222,101,79,0,'带速')+cap('A 质量 4 kg，B 质量 1 kg，传送带足够长'))
},'碰撞和摩擦分开|A 下降 R(1−cos53°)，底速 2 m/s。两者粘合后速度为 1.6 m/s，碰撞损失 1.6 J，不能算进带上摩擦热。',
 '热量只定速度差的大小|在带的参考系，摩擦热 Q＝½×5×(u−1.6)²。给定 2.5 J 得速度差大小为 1 m/s，慢带和快带都可能。')
teach('P2026-黑吉辽-14','木板受摆球冲击，弹簧由伸长变压缩',i=>{
 const x=i===2?45:62,u=i===2?151:93
 return road(158)+branch(x,145,162)+wall(x+149,113,145)+slab(u,145,'B')+coil(u+23,128,x+149,128,5,6)+L(x+85,160,'A')+
 (!i?bob(236,30,113,60)+dash(236,30,236,144)+L(265,97,'60°')+cap('C 从静止摆下，木板右端连接弹簧'):
 i===1?V(205,77,-91,0,'1.2 m/s')+cap('弹碰极短，板先向左运动，B 仍近似静止'):
 V(150,75,-62,0,'0.8 m/s')+V(180,38,-78,0,'1 m/s',T)+cap('相对滑动了 2x₀，弹性势能回到原值'))
},'碰后改选板和块|摆球落差 L/2，底速 3 m/s。与板弹碰后板速度 1.2 m/s。再对板和 B 用动量守恒，压缩 x₀ 时板速为 1 m/s。',
 '势能相同就抵消|由伸长 x₀ 到压缩 x₀，板与 B 总动能的减少全用于克服相对滑动摩擦。用 μmBg·2x₀ 表示，求得 μ＝0.28。')
teach('P2022-湖北-16','对称打桩机，中间重物下落带动两侧上升',i=>{
 const y=i?130:34
 return repeat([125,235],(x,j)=>l(x,34,180,y,edge,2)+l(x,34,x,i?84:139,edge,2)+pulley(x,34,10)+slab(x,i?90:145,j?'B':'A','jade',31,24))+
  slab(180,y+12,'C','sand',31,24)+
  (!i?slab(180,174,'D','slate')+cap('中间 C 从与两侧定滑轮同高处释放'):
   i===1?V(180,112,-32,-55,'',C)+V(180,112,32,-55,'',C)+L(76,127,'60°')+cap('平衡位置两绳都与水平成 60°'):
    down(180,143,32,'v',R)+down(81,90,-28,'',T)+down(280,90,-28,'',T)+cap('撤去桩，两侧速率是 C 速率的 sin60° 倍'))
},'先用平衡求质量|2mg sin60°＝mCg，故 C 的质量为 √3m。碰桩时 C 停下，动量交给桩。用桩的制动距离列动能定理，阻力为 6.5mg。',
 '最大动能在势能最低处|撤桩后总动能在平衡位置最大。把 C 的速度投影到绳方向得两侧速率。按各自 mv² 的比例分配总动能 mgL。')
teach('P2023-上海-20','球摆回最低点之前，滑块是否已经停下',i=>{
 if(i===2)return powerBar(57,'小球半周期',264,'约 1.10 s')+powerBar(125,'滑块制动',145.4,'约 0.606 s',R)+cap('小球回到底部时，只取滑块的全部制动距离')
 return road(149)+bob(130,23,115,i?0:-29)+slab(i?219:130,149,'Q','jade',31,22)+
 (i?V(219,90,80,0,'1.663 m/s')+cap('碰后摆球速度只有原来的五分之一'):
 dash(130,23,130,123)+L(130,178,'A')+cap('入碰前一刻，摆球向心加速度为 1.6 m/s²'))
},'从向心加速度入手|入碰前 v²＝al。弹性碰撞使两者总动能不变，摆球保留原动能的 1/25，余下给滑块。',
 '比较两只钟|碰后摆幅小，回到最低点约需 π√(l/g)。滑块只滑行 vQ/(μg)，已经停下。以 vQ²/(2μg) 算全程约 0.504 m。')
}

{
teach('P2024-湖北-14','绳在水平位置碰钉，之后绕 P 转动',i=>{
 if(i===2)return dot(115,82,4,K)+L(115,66,'O')+l(115,82,189,82,edge,2)+rings(189,82,37)+L(170,94,'P')+B(189,45)+down(189,45,34,'mg')+D(115,189,136,'d')+D(189,226,158,'l−d')+cap('临界时最高点只靠重力提供向心力')
 return belt(34,152,202,20)+bob(202,31,110)+o(277,31,5,edge)+L(277,57,'P')+L(169,37,'O')+
 (i?slab(165,152,'m')+V(165,86,-40,0,'−1')+V(201,86,120,0,'3',T)+cap('速度单位 m/s，反弹物块的动量记负'):
  slab(65,152,'m')+V(65,97,81,0,'5 m/s')+cap('图示钉位仅作示意，悬点与钉子同高'))
},'先看碰前是否共速|物块加速至带速需 2.5 m，带长 3.6 m 足够。碰后反弹取 −1 m/s，用水平动量守恒得小球底速 3 m/s。',
 '碰钉后半径缩短|从最低到最高共升高 2l−d，临界顶速满足 v²＝g(l−d)。代入机械能守恒，恰好不松绳时 d＝0.20 m。')
teach('P2024-甘肃-14','最低点断绳，球飞出后竖直下落',i=>{
 if(i===2)return branch(35,140,284)+slab(252,140,'C')+V(252,71,59,0,'1 m/s')+V(147,119,59,0,'1 m/s',T)+D(56,252,166,'相对滑动 4 m')+cap('板与块同速，摩擦热看相对位移')
 return road(160)+branch(224,147,100)+slab(247,147,'C','jade')+L(274,175,'B')+
 (i?motion(169,97,0,45,33)+B(169,97)+B(214,130)+V(169,64,70,0,'4 m/s')+cap('C 只获得球的水平动量，不能照搬球的总速率'):
 bob(169,25,72,-60)+ceiling(25,25,65)+l(45,25,106.65,61,K,2)+dash(169,25,169,97)+L(151,68,'60°')+cap('两悬线与竖直方向均成 60°，先剪左边'))
},'水平动量交接|摆球下降 0.8 m，底速 4 m/s，绳力 40 N。平抛时水平速度不变，碰后球的水平动量为零，等质量 C 得 4 m/s。',
 '再选 B 和 C|守恒水平动量得共速 1 m/s。减少的动能为 12 J，恰等于 μmCg×4。由相对滑动的 4 m 得 μ＝0.15。')
teach('P2024-贵州-15','反向带上每隔 0.6 s 补一次水平冲量',i=>{
 if(!i)return belt(39,135,170)+friction(170,135,245)+quarter(328,135,83,-1)+B(318,52,'a')+slab(170,135,'b')+V(124,115,-67,0,'带速')+cap('a 滑下后向左碰 b，b 先到带的左端 N')
 return plane(48,117,'t','v')+repeat(i===1?[0]:[0,1,2],j=>{
   const x=48+99*j,r=j===2?1/3:1
   return f(`M${x} 156V39l${99*r} ${117*r}V156Z`,mint)+l(x,156,x,39,R,2)+l(x,39,x+99*r,39+117*r,C,3)
 })+L(30,44,'2')+L(30,161,'−1')+L(147,179,'0.6')+
 cap(i===1?'带速为 −1 m/s，绿区面积给相对滑动 0.9 m':'从第九次冲量重新计时，末段只需 0.2 s')
},'每次补速再匀减速|弹碰后 b 向左，从 2 m/s 减到带速再匀速，共 3.2 s 到 N。取右为正，冲量使速度从 −1 跳到 2 m/s，每 0.6 s 回到 −1，净前移 0.3 m。',
 '两种面积各算一次|十周期后还差 0.3 m，下一次施加冲量后 0.2 s 到达。相对带滑动共 10×0.9＋0.5＝9.5 m，乘滑动摩擦力得热量 95 J。')
teach('P2025-浙江（1月）-18','粘合过圈后斜抛，直接进洞或反弹一次',i=>{
 if(i===2)return l(30,131,299,131,gray,1)+friction(174,131,253)+table(131,254,291)+wall(300,131,164)+motion(30,131,37,259,0)+motion(30,131,37,173,0,R)+motion(203,131,20.56,86,0,R)+L(176,167,'G')+L(253,165,'H')+L(294,182,'I')+cap('红线第一次落在反弹区，第二段射程减半')
 return road(157,102,240)+l(21,72,102,157,edge,4)+rings(175,106,48)+l(240,157,315,101,edge,4)+
 (i?B(175,68)+down(175,68,46,'mg')+cap('过顶临界 v顶²＝gR，检查最低点速度是否足够'):
 B(42,77)+B(175,145,'','jade')+H(43,74,157,'h')+cap('同质量滑块在圈底粘合，仅出圈后的斜坡粗糙'))
},'先卡住过顶条件|滑下速度 √(2gh)，等质量粘合后减半。底速平方至少为 5gR，故出发高度不得低于 2 m。',
 '落点反推起点|直接进洞射程 0.72 m。反弹时水平分量不变、竖直分量减半，故第一次须飞 0.48 m。由同高斜抛求发射速率，再补回斜坡耗能，得 h＝2.5 m 或 2 m。')
teach('P2025-江西-14','弹力绳经过孔钉，伸长量等于 QA',i=>{
 if(i===2)return powerBar(60,'A 首次上滑到停',172,'π√(m/k) / 2')+powerBar(136,'B 向左滑到停',268,'√(6m/k)',C)+cap('A 首次停下时，B 还没停')
 return l(21,149,137,149,edge,5)+l(137,149,322,42,edge,5)+wall(132,21,66,7)+L(114,67,'Q')+L(134,178,'O')+B(137,149,'','jade')+
 (i?coil(137,63,215,104,5,6)+B(215,104)+arrowAt(215,104,63,-120,'',R)+L(256,53,'恒定投影',R)+cap('垂直斜杆的弹力分量等于 k 乘 Q 到杆的距离'):
 coil(137,63,286,63,5,8)+B(286,63,'A')+dash(137,63,137,149)+cap('A 从与孔钉等高处释放，在 O 碰 3m 的 B'))
},'看法向投影|QA 长度虽变，垂直杆方向的投影不变。由弹力与重力的法向合力求正压力，得滑动摩擦力 mg/2。',
 '碰后各自计时|能量关系与弹碰给 B 初速 g√(2m/k)。A 首次速度为零是正弦位移的首个峰值。此时 B 还在减速，用 s＝v₀t−½μgt²。')
teach('P2024-天津-10','底端冲量使 A 绕过左半圆，顶端粘住 B',i=>{
 if(i===2)return bob(166,29,72,0,'','jade',17)+down(166,101,-54,'T',T,-23)+down(166,101,39,'总重力',R,39)+V(194,101,72,0,'3 m/s')+cap('粘合后，圆心改在悬点，向心加速度朝上')
 return arc(177,115,52,90,270,edge,5)+bob(177,11,52,0,'','jade')+
 (i?H(69,63,167,'2R')+V(190,63,95,0,'4 m/s')+cap('A 升高一个直径，碰前水平向右'):
 B(177,167)+V(167,165,-79,0,'I')+L(213,172,'A')+L(211,68,'B')+cap('绳长与圆轨道半径均为 0.5 m'))
},'先换速度再扣势能|A 得底速 I/mA＝6 m/s。升高 2R，顶速平方为 6²−4gR，故碰前速率 4 m/s。',
 '换圆心|粘合时水平动量守恒，共速 3 m/s。两球改绕悬点摆动，T−(mA＋mB)g＝(mA＋mB)v²/R，得 T＝11.2 N。')
teach('P2024-安徽-14','物块滑上小车，临界共速点在哪里',i=>{
 const x=i===2?273:i?236:131
 return road(165)+friction(108,139,236)+quarter(285,139,49,-1)+pulley(138,157,7)+pulley(237,157,7)+
 (i?B(x,i===2?90:128)+V(164,100,55,0,'2 m/s')+V(x,i===2?55:120,55,0,'',T)+cap(i===1?'若恰在弧底共速，物块不能冲上圆弧':'若恰在最高处共速，物块不再相对车上冲'):
 bob(104,43,85,-90)+sweep(104,43,85,-90,0)+slab(132,139,'M')+cap('车与物块等质量，水平段粗糙，四分之一圆弧光滑'))
},'先试共速在弧底|摆球弹碰给物块 4 m/s，车块共速为 2 m/s。若水平段已把可耗散的动能全部耗掉，就不能上弧，故 μ＜0.4。',
 '再试共速在弧顶|还须留出 MgR 的重力势能。恰到顶端时两者同速，若摩擦再小就会冲出，故 μ≥0.25。')
teach('P2022-浙江（6月）-20','经过逆行带和粗糙段，小块能否从管口飞出',i=>{
 const x=239
 return road(147)+belt(97,147,168,20)+friction(168,147,x)+p('M239 147A64 64 0 0 1 294.43 115',edge,5)+L(228,177,'D')+L(293,100,'E')+
 (i===2?motion(294.43,115,0,41,32)+dash(294,115,294,147)+cap('示意不按比例，能出管时再加平抛射程'):
 i?V(229,94,-52,0,'退回',R)+L(132,65,'h＜1.2 m')+cap('若已入管却上不到 E，会退回粗糙段减速'):
 bob(53,46,92,-22)+slab(62,147,'a')+V(164,113,-62,0,'带速')+cap('a、b 等质量，直段、带和粗糙段各长 1 m'))
},'比较能量门槛|等质量弹碰交换速度。逆行带和 CD 各扣去 μmgl，再升高 0.2 m。出管临界 h＝1.2 m。低于此值，区分直接停在 CD 和退回 CD。',
 '出管后另算落点|管口在圆心正上方，D 至管口的水平距离为 √3/5 m。再加出口速度乘 √(2H/g)。按题设把恰到管口作为水平射程为零的边界。')
teach('P2022-海南-18','同一斜面先调到匀速，再增大倾角',i=>{
 if(i===2)return rings(181,101,66)+B(181,35)+B(181,167)+down(181,35,43,'mg')+V(181,167,86,0,'v底')+cap('绳模型刚好绕圈，最高点拉力为零')
 const a=i?60:30
 return road(149)+g(138,149,l(0,0,...xy(0,0,139,180+a),edge,5)+tiltLoad(...xy(0,0,81,180+a),a,'A'),0)+bob(230,41,98)+L(66,139,a+'°')+
 (i?V(175,81,67,0,'撞球')+cap('改为 60°，从高度 h 释放，物块质量是球的三倍'):
 cap('30° 时沿斜面匀速下滑'))
},'摩擦随角度变|匀速给 μ＝tan30°。改成 60°，滑下 h 扣掉摩擦功，入碰速度平方为 4gh/3。弹碰后悬球速度是它的 3/2 倍。',
 '顶点倒推底点|最高点满足 v顶²＝gL。由能量守恒，最低点 v底²＝5gL，与弹碰所得 3gh 相等，故 L＝0.6h。')
teach('P2022-福建-14','两块粘合后压弹簧，L 形板何时启动',i=>{
 const u=[156,175,224][i],x=i?u-46:53
 return road(152)+branch(27,139,299)+wall(313,91,139)+boxes(x,u,139,'C','B')+coil(u+23,122,313,122,6,6)+
 (i===2?V(134,93,67,0,'2μmg')+V(263,80,34,0,'kx',T)+V(165,166,-101,0,'3μmg',R,15)+cap('只看板，向右两项之和达到地面最大静摩擦力'):
 i?V(138,80,87,0,'v/2')+cap('等质量完全非弹性碰撞，动能损失一半'):
 D(53,156,68,'s₀')+cap('滑板与两物块质量均为 m，两处动摩擦因数相同'))
},'碰前和碰后分开|C 在板上滑行，入碰前 v²＝v₀²−2μgs₀。粘合后速度减半，碰撞损失 mv²/4。',
 '列滑板的临界平衡|两块给板向右摩擦力，弹簧给板向右弹力，kx＋2μmg＝3μmg。此时板刚要动，两块克服摩擦做功 2μmgx。')
}

{
teach('P2022-广东-13','滑块冲上滑杆再带杆离桌',i=>{
 const y=i===2?146:169
 return table(169)+wall(169,y-124,y,21)+panel(157,y-134,45,14,'slate')+panel(159,y-12,43,12,'slate')+
 slab(180,i===2?y-94:y-25,'m','jade',52,26)+
 (!i?H(243,49,118,'1.2 m')+down(115,125,-89,'10 m/s',T,-33)+cap('静止时桌面支撑杆和滑块的总重力'):
  i===1?down(133,129,-51,'1 N',T,-31)+down(229,78,51,'1 N')+cap('上滑时，杆受摩擦向上，滑块受摩擦向下'):
   down(111,106,-71,'2 m/s',T,-27)+H(244,y,169,'h')+cap('碰撞后一起上升，只有重力做功'))
},'单独看滑杆|静止时桌面支持力为 8 N。上滑时滑块对杆有向上的 1 N 摩擦力，杆仍平衡，故支持力降为 5 N。',
 '三段各用一式|滑块克服重力和摩擦后速度为 8 m/s。与杆粘合时守竖直动量，共速 2 m/s。用 h＝v²/(2g) 求再上升 0.20 m。')
teach('P2023-浙江（6月）-18','a 穿过双圆弧管，与弹簧端的 b 碰撞',i=>{
 if(i===2)return repeat([58,137],(y,j)=>road(y+10)+slab(65,y+10,'a、b')+coil(88,y-9,173+98*j,y-9,6,9)+slab(196+98*j,y+10,'c','jade'))+cap('粘合情形，最短与最长都对应三块速度相同')
 return belt(39,54,104,19)+p('M104 54H131a44 44 0 0 1 44 44a44 44 0 0 0 44 44H334',edge,4)+boxesTiny()+
 (i?V(137,41,-91,0,'1 m/s')+V(255,89,-76,0,'5 m/s',T)+cap('由返回 B 时的速度反推碰后速度'):
 B(130,43)+L(133,82,'D')+L(219,169,'F')+cap('传送带向右，双弧总落差为 2R'))
 function boxesTiny(){return slab(251,142,'b','jade',24,24)+coil(263,130,300,130,4,4)+slab(312,142,'c','jade',24,24)}
},'反弹情形倒着算|入碰速率 10 m/s。返回 B 的速率为 1 m/s，补回逆带滑动的损失和上升 2R 所需能量，反弹速率为 5 m/s。由动量守恒得 b 也为 5 m/s，碰撞无损失。',
 '粘合后另算|a、b 共速 2.5 m/s。弹簧两极值处三块同速 5/3 m/s，动能差转为弹性势能。伸长和压缩各 0.10 m，长度差 0.20 m。')
teach('P2025-天津-10','小车滑下圆轨道，粘住物块后一同滑停',i=>{
 if(i===2)return road(144)+friction(98,144,272)+cart(100,143)+slab(150,144,'M')+D(98,272,171,'0.20 m')+V(100,69,93,0,'1.2 m/s')+cap('碰撞已经结束，用整段滑行距离求减速度')
 return quarter(48,144,105)+road(144,153)+slab(250,144,'M','jade')+L(153,174,'B')+
 (i?cart(153,144)+down(153,116,-76,'N',T)+cap('B 点合力指向圆心，支持力要比重力大'):
 g(50,41,cart(0,0,'sand','',.62),90)+L(32,34,'A')+H(173,39,144,'R')+cap('从 A 到物块位置 C 光滑，C 右侧有摩擦'))
},'先能量再受力|落差 R 使 v底²＝2gR，B 处 N−mg＝mv底²/R，所以 N＝3mg＝3.6 N。',
 '碰撞之后再算摩擦|水平动量守恒给共速 1.2 m/s。这才是滑停段的初速，由 v²＝2μgx 得 μ＝0.36。')
teach('P2025-湖南-10','从测量件的平抛落点反推初动能',i=>{
 if(i===2)return powerBar(57,'A 的速率',91,'2v')+powerBar(120,'B 的速率',273,'6v',C)+L(169,164,'v 为组合体 D 滑行初速')+cap('两次动量关系，把速率都换算到 D')
 return table(74,24,181,63)+friction(24,74,181)+road(151)+slab(i?158:50,74,'D')+H(326,74,151,'h')+D(24,181,120,'s₁')+D(181,301,174,'s₂')+
 (i?motion(181,74,0,120,77)+V(181,37,90,0,'水平速度')+cap('下落时间 √(2h/g)，水平速度由射程反推'):cap('测量件 D 的质量为 6m，滑行距离 s₁＝h/μ'))
},'只看测量件|滑行损失 6μmgs₁＝6mgh。用射程求离轨速率，再补上摩擦功得滑行初速平方 v²＝gs₂²/(2h)＋2gh。',
 '从后往前找动量|B 与 C 粘合时，m vB＝6mv。A、B 分离时总动量为零，故 A 的速率为 B 的三分之一。两者动能相加为 24mv²。')
function stone(x,y,name,c='jade'){
 return panel(x-20,y-16,40,15,'slate')+panel(x-17,y-22,34,12,c)+panel(x-8,y-27,17,6,c)+L(x,y-36,name)
}
function iceLane(last='O'){
 return r(24,128,310,16,ice)+l(24,128,334,128,C,2)+repeat([62,184,286],(x,j)=>L(x,165,['M','N',last][j]))
}
teach('P2026-福建-14','冰壶 A 先停在 N，又被 B 碰向大本营',i=>iceLane()+
 (!i?stone(62,128,'A')+V(62,64,90,0,'v₀')+D(184,286,91,'L')+cap('M、N 与中心 O 在同一直线上'):
 i===1?stone(184,128,'A')+stone(286,128,'静止')+V(184,60,86,0,'v')+cap('只看 A 最后一次滑行，从停点 O 倒推'):
 stone(140,128,'B','ochre')+stone(184,128,'A')+V(140,58,44,0,'v')+cap('等质量弹性正碰，B 把速度交给 A')),
 '分两次滑行|A 第一次由 v₀ 减速到零，用时 v₀/(μg)。第二次从 N 到 O 刚好滑停，初速 v＝√(2μgL)。',
 '回到 N 处|A 被碰之前静止，两只冰壶质量相等，正碰又是弹性的。因此 B 碰前的速率就是刚由 L 反推的 v。')
teach('P2022-天津-10','冰壶在 N 点进入擦过的冰面',i=>{
 if(i===2)return powerBar(55,'碰前 A',270,'0.60 m/s')+strip(21,132,22.5,C,19)+strip(43.5,132,247.5,T,19)+L(55,118,'A 0.05')+L(205,118,'B 0.55')+cap('两壶同质量，碰后沿线速度相加，单位 m/s')
 return iceLane('P')+r(184,129,103,10,mint)+stone(i?184:62,128,'A')+stone(286,128,'B','ochre')+
 (i?V(184,62,65,0,'0.8 m/s')+D(184,286,22,'3.5 m')+cap('从 N 到 P 有新的摩擦因数，要找两端速度'):
 V(62,61,82,0,'2 m/s')+D(62,184,22,'16.8 m')+cap('示意不按比例，MN 与 NP 分段减速'))
},'先算 N 的速度|已知 MN 上 μ₁＝0.01，故 vN²＝2²−2μ₁g×16.8，得到 vN＝0.8 m/s。',
 '碰撞补出 P 的速度|由动量守恒，A 碰前速率为 0.05＋0.55＝0.60 m/s。把 0.8 与 0.6 代入 vN²−vP²＝2μ₂gx₂，得 μ₂＝0.004。')
teach('P2026-贵州-3','两球等质量，悬线却不等长',i=>bob(153,34,120,i?0:-60)+bob(173,58,96,i===2?67.9757:0,'','jade')+
 (!i?dash(153,34,153,154)+L(129,85,'60°')+L(204,109,'0.8L')+cap('A 的悬线长 L，B 静止，两球最低点等高'):
 i===1?sweep(153,34,120,-60,0)+H(36,94,154,'L/2')+V(188,154,79,0,'v')+cap('A 下降的重力势能变为 B 碰后的动能'):
 sweep(173,58,96,67.9757,0)+H(299,94,154,'L/2')+dash(46,94,283,94)+cap('B 回升到 A 的释放高度，偏角却不同')),
 '入碰看落差|A 下降 L(1−cos60°)＝L/2。等质量弹性正碰交换速度，因此 A 减少的势能全变成 B 的动能。',
 '出碰看能量|B 到最高点时速度为零，动能再转成重力势能。同质量意味着上升高度仍为 L/2。')
}

{
function handset(x,y,a=0){
 return g(x,y,panel(-12,-24,24,48,'slate')+r(-9,-20,18,35,ice)+r(-3,17,6,3,gray),a)
}
teach('P2022-江苏-11','手机在台阶中部和地面计时的差别',i=>{
 if(i===2)return plane(62,146,'t²','2h')+l(76,145,302,32,T,3)+dash(76,145,302,145)+dash(302,145,302,32)+L(180,128,'Δ(t²)')+L(280,93,'2Δh')+cap('两组高度相减，相同的木条厚度被消掉')
 return road(163)+panel(214,56,123,107,'slate')+branch(141,43,163)+B(175,32)+H(305,56,163,'h')+dash(175,57,175,162)+
 (i?handset(147,153,90)+down(119,44,100,'h/v',T,-25)+L(192,145,'A')+cap('手机移到落点，先发出的击打声要多走一段'):
 handset(78,94,26)+V(164,45,-65,34,'',T)+V(171,155,-70,-43,'',T)+cap('木条被打离台阶，手机先后收到击打声和落地声'))
},'比较两次传声|手机在两声源中间时，传播时间近似相消。放到落点后启动延迟约 h/v，实际下落时间应为 t＋h/v。','用斜率消固定误差|木条厚度 H 相同，2h＝gt²−2H。图线斜率仍为 g，原图相距较远两点给出约 9.60 m/s²。')
teach('P2025-湖北-12','绳跨固定圆柱，两重锤一升一降',i=>{
 if(i===1)return caliperDetail(92,5.15,14,20,3,20,289)+L(94,171,'第 3 格',R)+cap('20 分度，每格差 0.05 mm，读成 cm 还要除以 10')
 if(i===2)return plane(48,153,'β','a')+l(128,153,303,34,T,2.3)+pts([.084,.281,.477,.673],(a,j)=>[150+51*j,153-176*a])+D(150,252,173,'0.04')+H(253,69,138,'Δa')+cap('第 1、3 组作差，再用第 2、4 组作差')
 return p('M142 135V48A29 29 0 0 1 200 48V94',K,2)+disc(171,48,29)+slab(142,161,'m','jade',31,29)+slab(200,120,'M','sand',35,29)+gateHead(106,87,0,.69)+panel(95,143,32,7,'azure')+H(71,72,146,'H')+L(265,59,'固定圆柱')+cap('右侧较重，左侧遮光片上行通过光电门')
},'先读片宽|主尺 5 mm，加上 3×0.05 mm，得 d＝0.515 cm。理想时有 (M−m)gH＝½(M＋m)(d/t)²。','逐差消摩擦项|a≈gβ−gγ，截距来自绳与圆柱之间的摩擦。两对数据相差相同的 0.04，故 g≈[(0.477−0.084)＋(0.673−0.281)]/0.08。')
teach('P2026-重庆-11','气弹簧伸出时，压力怎样变化',i=>{
 if(!i)return ceiling(77,20,221)+panel(115,20,69,84,'slate')+r(122,24,55,77,ice)+panel(121,58,57,14,'jade')+wall(143,72,146,14)+scaleTray(150,166)+H(215,104,147,'x')+L(265,67,'活塞')+cap('x 测缸外露出的杆长，最小分度要求 1 mm')
 if(i===1)return plane(65,144,'x','F')+l(80,39,297,128,T,3)+dash(114,53,114,114)+dash(114,114,263,114)+H(101,53,114,'ΔF')+L(192,138,'30 mm')+cap('由斜率求劲度系数时，长度差先换成 0.030 m')
 return plane(45,158,'x','F')+f('M190 158V42L299 52V158Z',mint)+l(155,39,317,54,T,3)+L(180,35,'约 134 N')+L(285,43,'约 123 N')+L(190,177,'40')+L(299,177,'70')+cap('横轴单位 mm，做功用两端压力的平均值乘路程')
},'放大斜率|随着活塞杆伸出，气体压力逐渐减小。等效劲度系数为斜率绝对值，按图取相距较远的两点，约为 375 N/m。','面积要算到底|原图纵轴从 120 N 开始，求功应把下方矩形补回。40 至 70 mm 间用梯形面积算，约为 3.86 J。')
teach('P2022-北京-16','数清纸带上的计时点和计数点',i=>{
 if(i===2)return nozzle(137,42,85)+wall(119,42,61,18)+repeat([65,72,92,124,168],y=>bright(128,y,C))+road(174)+H(203,62,174,'h')+handset(277,119)+cap('拓展实验 · 调到上一滴刚落地，下一滴恰好脱离')
 return letterDots(94,[38,145,295],'234')+bright(86,94,gray)+bright(215,94,gray)+D(38,145,133,'3.83 cm')+D(145,295,133,'5.36 cm')+
 (i?D(38,295,36,'4 × 0.02 s',C)+cap('2、4 之间有四个时间间隔，3 在正中间'):
 cap('交流电源 50 Hz，两个计数点间还有一个灰色计时点'))
},'先找瞬时速度|跨 2 至 4 求平均速度，得 v₃＝0.0919/0.08≈1.15 m/s。在 v–t 图补点，再按拟合直线斜率求 g。','换一种计时方法|量水滴脱离到地面的落差 h，计多次连续滴落的总时间，除以间隔数得平均时间 t，用 g＝2h/t²。')
teach('P2025-山东-13','两次过门之间的时间怎么用',i=>{
 if(i===2)return plane(51,154,'F','a')+l(94,154,292,36,C,3)+L(94,175,'0.05 N')+V(94,126,-43,0,'',R)+L(229,126,'横截距为正')+cap('拟合线向原点修正，需要用坡向下的分力补偿阻力')
 if(i===1)return repeat([.4,.81],(v,j)=>powerBar(49+j*73,'门 '+(j+1),v*338,v.toFixed(2)+' m/s',j?T:C))+D(156,295,164,'速度差')+cap('小车从右向左运动，过门 1 后再过门 2')
 return g(0,10,chainLab(42,287,[117,215],'',''),-3)+L(117,24,'门 2')+L(215,24,'门 1')+cap('两种遮光片的宽度为 5.00 cm 和 1.00 cm')
},'用两门之间的时间|窄片挡光时间短，d/t 更接近该处瞬时速度。两门间用时 1.00 s，加速度约为 (0.81−0.40)/1.00＝0.41 m/s²。',
 '看横轴截距|F 需大于一定值才开始加速，说明阻力未补够，应增大倾角。斜率单位为 (m/s²)/N，即 kg⁻¹。')
teach('P2025-陕晋宁青-11','把弯曲的加速度图改画成直线',i=>{
 const m=[.25,.33,.4,.5,1],a=[.618,.482,.403,.317,.152]
 if(!i)return plane(47,159,'m','a')+pts(m,(u,j)=>[47+240*u,159-189*a[j]])+cap('合力不变，质量改变，怎样检验反比关系')
 if(i===1)return plane(47,159,'','a')+L(320,146,'1/m')+l(47,159,301,33,T,2.4)+pts(m,(u,j)=>[47+60/u,159-189*a[j]])+cap('用同一组数据，把横坐标改成质量的倒数')
 return chainLab(306,109,[],'车','盘')+panel(97,38,24,12,'ochre')+V(143,31,120,0,'转移槽码')+down(279,33,83,'',T)+cap('另一组实验改变拉力时，把车上的槽码移到盘中')
},'把比例关系变成斜率|若 a＝F/m，a 对 1/m 应为过原点的直线，am 对 m 则为水平线。两种图都比原图好判。','区分所控条件|研究加速度与力的关系时，总质量要保持不变。从车上往盘里移槽码，可以只改变牵引作用。')
teach('P2024-辽宁-12','彩虹积木经过平衡位置的次数',i=>{
 if(i===2){
 const x=[2.9392,2.7881,2.5953,2.4849,2.197,Math.log(7.55),1.792],y=[-.45,-.53,-.56,-.65,-.78,-.92,-1.02]
 return plane(58,161,'','ln T')+L(303,147,'ln D')+l(80,154,291,32,T,2)+pts(x,(d,j)=>[80+183*(d-1.79),154-211*(y[j]+1.02)])+cap('斜率约 0.5，直线的斜率就是幂指数')
 }
 return road(153)+dash(44,73,315,73)+setDot(63,73,'O')+
 (i?g(174,73,baseArc(0,0,76,0,180,12),11)+V(92,28,0,41,'',T)+V(92,109,0,-32,'',R)+cap('同一高度，一个周期中上、下各经过一次'):
 repeat([R,orange,honey,T,sea,C,plum],(c,j)=>band(174,73,76-9*j,0,180,c,7))+D(95,255,42,'外径 D')+cap('从套装中取一块，小幅摆动，记录左端过 O 的次数'))
},'先把次数变周期|从第 0 次到第 20 次，共计 20 个半周期，所用时间应除以 10。计更多次可减小按表影响。','双对数看指数|用 ln T＝n ln D＋常数，斜率给出 n。由拟合线得 n≈0.5，所以 T 近似正比于 √D。')
teach('P2022-山东-13','用气垫导轨和力传感器测质量',i=>{
 if(i===2)return plane(56,157,'F','a')+l(56,157,287,34,T,3)+l(56,157,287,83,C,3)+L(258,38,'Ⅰ')+L(302,92,'Ⅱ')+dash(239,59,239,157)+cap('同样大的力，加装物体后加速度更小')
 const x=i?239:183
 return road(128)+panel(31,69,51,59,'slate')+coil(82,111,x,111)+slab(x+32,128,'滑块','sand',64,32)+panel(x+7,74,50,22,'azure')+L(175,48,'弹簧与力传感器相连')+
 (i?D(183,239,160,'5 cm')+V(229,83,-109,0,'0.610 N')+cap('从 A 处释放，取初始伸长量与同一时刻的力'):
 L(183,157,'O')+L(239,157,'A')+cap('O 为弹簧处于原长时滑块左端的位置'))
},'把力和形变配对|初始时伸长 0.0500 m，对应 0.610 N。用 k＝F/x 求得约 12 N/m。','斜率取倒数|a＝F/M，所以从两条直线的斜率取倒数，得两次质量约 0.20 kg 和 0.33 kg。相减即待测质量。')
teach('P2024-甘肃-11','用八段纸带估计加速度',i=>{
 const xs=[33,54,80,111,147,188,234,285,341]
 if(i===2)return plane(54,160,'M','1/a')+l(54,153,299,38,T,2.7)+l(54,153,252,38,C,2.7)+L(311,42,'甲')+L(238,34,'乙')+cap('两组都近似为直线，甲的斜率较小')
 return letterDots(106,xs,'012345678')+D(33,147,146,'前四段')+D(147,341,146,'后四段')+
 (i?repeat([0,1,2,3],j=>p(`M${xs[j]+10} 73q${(xs[j+4]-xs[j]+10)/2} ${-50-12*j} ${xs[j+4]-xs[j]+10} 0`,j%2?T:C,2))+cap('每一段都与四个间隔之后的一段配对'):
 cap('小车带动纸带，每一段的时间间隔都是 T'))
},'错开四段作差|先带纸带补偿阻力。每一对位移差都为 4aT²。后四段总长减前四段总长等于 16aT²，八段测量全用上。','看质量关系|若将槽码质量 m 也计入，1/a＝M/(mg)＋1/g。斜率为 1/(mg)，甲线更缓，表示所用槽码更重。')
teach('P2024-贵州-11','用手机给下落的七片磁铁计时',i=>{
 const h=[0,.05,.15,.3,.5,.75,1.05],t=[0,.101,.175,.247,.319,.391,.462]
 if(!i)return panel(155,15,39,167,'sand')+handset(117,159,90)+repeat(h,v=>r(162,155-125*v,25,5,R))+H(225,26,157,'1.05 m')+cap('最下方一片靠近磁传感器，木条从静止释放')
 const xy=(v,j)=>[52+(i===1?515*t[j]:1115*t[j]**2),158-117*v]
 return plane(52,158,i===1?'t':'t²','h')+(i===1?p('M52 158Q172 158 292 34',T,2)+cap('横轴是时间 t，磁片到达的时刻对应纵轴的落差'):
 l(52,158,292,34,T,2.3)+L(200,135,'h＝4.916t²')+cap('把横轴改为时间平方，各点接近过原点的直线'))+pts(h,xy)
},'高度怎样确定|每一片磁铁经过传感器时，木条的落差等于该片与最下方磁片的间距。以通过时刻作横轴，连成光滑曲线。','读斜率|h＝½gt²。以 t² 作横轴时，斜率是 g 的一半，所以 g＝2×4.916≈9.83 m/s²。')
}


{
teach('P2025-湖北-15','一串滑块逐次粘合，木板何时启动',i=>{
 if(i===2)return powerBar(49,'静摩擦力上限',238,'4nμmg',C)+powerBar(101,'刚好顶住',238,'j＝2n',T)+powerBar(154,'板开始右滑',276,'j＝2n＋1',R)+cap('木板承受全体重量，向右的滑动摩擦力随块数增加')
 return road(152)+plank(32,127,293,'nm')+repeat(i?[60,92,182,272]:[60,150,240,306],(x,j)=>cube(x,127,(i||j<3)?j+1+'':'3n'))+
 (i?V(72,63,75,0,'v₂')+V(100,88,-39,0,'',R)+D(92,182,174,'L')+cap('举例，两块粘在一起，滑到第三块前先减速'):
 L(273,115,'…')+V(55,52,92,0,'v₁')+D(60,150,77,'L')+D(150,240,77,'L')+cap('共 3n 块，块与板间 2μ，板与地面间 μ'))
},'板静止阶段|每滑 L，速度平方减少 4μgL。第 j 次碰撞时用动量守恒，粘连使速度再乘 j/(j＋1)。',
 '寻找递推终点|j 块滑动带给板的摩擦力为 2jμmg。第 2n＋1 块加入后板启动，最后一程要用相对减速度，恰好滑 L 就共速。')
teach('P2026-河北-14','夹爪提起机器人，拉力仍为五牛',i=>{
 const x=i?136:163
 if(i===2)return road(149)+plank(71,124,204,'4 kg')+machine(170,124)+V(275,138,57,0,'5 N')+V(71,147,-50,0,'5 N',R)+V(192,63,63,0,'1 m/s')+V(230,97,94.5,0,'1.5 m/s',T)+cap('刚放回，系统所受水平外力重新平衡')
 return road(162)+plank(i?83:49,137,215,'4 kg')+V(i?298:264,149,42,0,'5 N')+
 g(x,i?95:137,machine(0,0),0,.72)+wall(x-4,18,i?33:56,8)+p(`M${x-21} ${i?50:83} l0 -9 l21 -10 l21 10 v9`,edge,4)+V(x+33,42,61,0,'1 m/s')+
 (i?D(81,298,112,'板加速 2 s')+cap('提起后地面压力减小，滑动摩擦力由 5 N 降到 4 N'):
 L(96,99,'1 kg')+cap('机器人、板与夹爪一起向右匀速运动'))
},'先算提起时|原先匀速得 μ＝5/(5×10)＝0.1。提起时板的合力为 1 N，加速度 0.25 m/s²。两秒后板速 1.5 m/s，位移 2.5 m。',
 '放回后换系统|板和机器人总动量守恒，共速为 (4×1.5＋1)/5＝1.4 m/s。对机器人用动能定理，摩擦力做功 0.48 J。')
teach('P2022-山东-18','摆球送出小物块，弹回后在哪里停下',i=>{
 const s=i===2?61:0
 return road(163)+plank(31+s,138,236,'B')+friction(31+s,133,137+s)+wall(267+s,92,142)+dash(137,24,137,174)+L(119,182,'O′')+
 (!i?cube(137,138,'A',23)+bob(137,30,93,-90)+sweep(137,30,93,-90,0)+L(159,34,'O')+D(137,267,78,'d')+cap('以起初的 O′ 为地面参照，板上左粗右滑'):
 i===1?cube(251,138,'A')+V(250,54,-80,0,'2 m/s')+V(240,80,80,0,'2 m/s',T)+cap('第一次撞板后，A 向左，B 向右，速度等大'):
 cube(198,138,'A')+D(137,198,79,'0.5 m')+V(196,46,-82,0,'A')+cap('A 进入粗糙段时，分界点已随板向右移动'))
},'挡板弹碰|以向右为正，写 0.1×4＝0.1vA＋0.3vB 和 vB−vA＝4，得 A、B 速度各为 −2、2 m/s。',
 '从最后停点倒推|A 在粗糙段以 4 m/s² 减速，向左滑 0.5 m 到原 O′。所以这一段开始前板已右移 0.5 m。板以 3 m/s² 减速，先求相遇时间，再把两者对地路程相加求 d。')
teach('P2023-山东-18','滑块追上运动板，先共速还是先碰墙',i=>{
 if(i===2)return plane(48,158,'t','v')+vt([[48,126],[259,110]],C)+vt([[48,30],[259,110]],T)+vt([[48,126],[298,126]],R)+dash(259,110,259,158)+L(259,177,'0.5 s')+L(307,111,'B、C')+L(311,143,'A',R)+L(25,43,'4')+L(34,126,'1')+cap('未撞墙时，B 与 C 速度线的交点给出共速时刻')
 const scene=road(157)+plank(98,132,156,'B')+cube(118,132,'C')+slab(80,157,'A','azure',33,25)+wall(321,58,157)
 return scene+(i?V(116,87,-71,0,'5 N',R)+V(149,132,71,0,'5 N')+V(211,157,-43,0,'3 N',R,21)+cap('B 受到 C 向右的摩擦力和地面向左的摩擦力'):
 quarter(25,132,73)+V(113,57,131,0,'4 m/s')+V(196,98,45,0,'1 m/s')+D(254,321,129,'s')+L(328,45,'P')+cap('C 刚滑上板时撤力，A 与 B 原来一起向右'))
},'先判 A、B 分开|B 的加速度为 (5−3)/2＝1 m/s²，C 的加速度为 −5 m/s²。A 保持 1 m/s，B 会离开 A。','分段算距离|共速前 B 已走 1×0.5＋0.5²/2＝0.625 m，这是 s 的下限。共速后 B、C 整体减速，再检查 A 何时追上 B。')
teach('P2024-山东-17','加大推力，轨道加速度为何出现折点',i=>{
 if(!i)return road(165)+friction(31,151,195)+band(195,87,64,-90,90,edge,7)+slab(66,151,'m')+L(195,175,'P')+L(175,28,'Q')+V(255,126,-68,0,'F',R)+cap('水平部分粗糙，半圆部分光滑，地面光滑')
 return plane(61,155,'F','a')+vt([[61,155],[178,115],[295,35]],edge)+dash(61,115,178,115)+dash(178,115,178,155)+L(42,117,'2')+L(178,177,'4')+L(300,177,'8')+L(297,26,'6')+
 (i===1?f('M61 155H178V115Z',mint)+vt([[61,155],[178,115]],T)+L(119,91,'整体一起动')+cap('第一段斜率 2/4＝1/(M＋m)'):
 f('M178 115H295V35Z',peach)+vt([[178,115],[295,35]],R)+L(271,104,'Δa＝4')+L(237,137,'ΔF＝4')+cap('第二段摩擦力恒定，斜率 Δa/ΔF＝1/M'))
},'看小推力|先把物块和轨道看成整体，a＝F/(M＋m)。折点 (4 N，2 m/s²) 给总质量 2 kg。','看大推力|相对滑动后，只对轨道写 Ma＝F−μmg，由斜率得 M＝1 kg。再代回图中任意一个滑动阶段的数据点求 μ。')
teach('P2023-海南-18','同速进入，长板比滑块更早停下',i=>{
 if(!i)return road(161)+quarter(25,136,106)+cube(27,43,'B',25)+plank(131,136,183,'C')+wall(314,87,136)+D(131,314,81,'L')+H(76,30,136,'R')+cap('C 在 B 滑到左端时获得与 B 相同的速度')
 return plane(60,157,'t','v')+(i===1?f('M60 33L108 157V57.8Z',mint):f('M108 57.8V157H300Z',peach))+
 vt([[60,33],[108,157],[300,157]],R)+vt([[60,33],[300,157]],T)+L(34,45,'2')+L(108,178,'0.2')+L(300,178,'1')+L(98,127,'C',R)+L(197,76,'B',T)+
 (i===1?dash(108,58,108,157)+cap('先假设不撞，前 0.2 s 两条速度线之间的面积为 0.16 m'):
 dash(108,58,108,157)+L(166,140,'0.64 m')+cap('板停后 B 还会滑行 0.64 m，合计相对滑行 0.8 m'))
},'比较减速|由落差得初速均为 2 m/s，滑块减速 2 m/s²，板减速 (32−2)/3＝10 m/s²。先算板停下时的相对滑距。','用板长分情况|把两段面积之和与 L 比较。若 0.16 m＜L＜0.8 m，板停后 B 撞上挡板，粘连速度变为碰前的四分之一，再一起减速。')
}



{
teach('P2023-浙江（1月）-18','摆渡车从 G 出发，滑块在车头共速',i=>{
 const x=[45,90,225][i],a=i?x+90:x
 return road(154)+wall(31,118,154)+wall(315,118,154)+plank(x,118,90)+rep(2,j=>wheel(x+19+52*j,146,8))+cube(a,118,'m',23)+L(23,102,'G')+L(337,103,'J')+
 (i===1?V(a,53,61,0,'3 m/s')+V(x,99,61,0,'3 m/s',T)+D(45,x,174,'1.5 m')+cap('车前进 1.5 m，滑块前进 4.5 m，二者刚好共速'):
 i?D(90,225,174,'4.5 m')+V(214,58,67,0,'3 m/s')+cap('共速后还要一起走 4.5 m，直到车头碰壁'):
 D(45,135,68,'3 m')+D(45,315,174,'9 m')+cap('只看水平凹槽，滑块和摆渡车等重，车起初静止'))
},'先算共速|下滑后扣去 FG 阻力做功，滑块以 6 m/s 上车。动量守恒给共速 3 m/s。相对滑 3 m，平均相对速度 3 m/s，用 1 s。','别漏掉第二段|车从静止加速到 3 m/s，第一秒走了 1.5 m。车头离壁还有 9−3−1.5＝4.5 m，再匀速走 1.5 s。')
teach('P2024-浙江（6月）-18','过环后滑上粗糙平板，检查临界速度',i=>{
 if(!i)return road(143,20,162)+orbital(99,91,52,edge,5)+L(99,24,'C')+wall(150,143,171)+road(171,151,340)+plank(162,143,71)+wall(329,143,171)+L(333,125,'H')+D(162,233,110,'1.8 m')+D(162,329,73,'4.4 m')+cap('圆轨道光滑，板和滑块等重，板底可有摩擦')
 if(i===1)return road(150)+plank(52,125,217)+cube(130,125,'m')+V(133,70,-72,0,'0.6 N',R)+V(158,109,72,0,'0.6 N',T)+V(147,150,-24,0,'0.2 N',R,23)+cap('取板底 μ₂＝0.1，地面对板的压力为两物总重')
 return plane(59,154,'t','v相')+f('M59 34V154H287Z',mint)+vt([[59,34],[287,154]],T)+L(45,44,'vₘ')+L(128,128,'1.8 m')+L(194,67,'斜率 −10')+cap('相对速度降为零时，三角形面积不能超过板长')
},'分别算加速度|滑块向左加速度大小为 6 m/s²，板向右加速度为 (0.6−0.2)/0.1＝4 m/s²。','同速前不能掉下|临界时 1.8＝vₘ²/(2×10)，得 vₘ＝6 m/s。共速时板已走 0.72 m，随后以 2.4 m/s 一起减速，能再走 2.88 m，足够抵达 H。')
teach('P2022-河北-13','上下各粘成一体，为什么速度不一样',i=>{
 if(i===2)return plane(64,156,'t','v')+f('M64 31V156L274 106Z',mint)+vt([[64,31],[274,106]],C)+vt([[64,156],[274,106]],T)+dash(274,106,274,156)+L(39,40,'2.5')+L(294,104,'1')+L(277,177,'1.5 s')+L(133,96,'相对滑距')+cap('k＝0.5 时，滑块快于滑板，两条速度线围成三角形')
 return road(153)+plank(33,128,126,'A')+plank(i?159:195,128,132,'B')+cube(143,128,'C')+cube(i?175:211,128,'D')+
 (i?V(156,64,94,0,'v块')+V(163,142,53,0,'',T)+L(320,145,'v板',T)+cap('示意 0＜k＜0.5，先求上下两组各自的碰后速度'):
 V(63,69,88,0,'10 m/s')+V(279,69,-64,0,'10k m/s',T)+cap('A、C、D 各 1 kg，B 为 2 kg，板下光滑'))
},'极短碰撞要分组|向右为正，C、D 碰后速度为 (10−10k)/2，A、B 碰后为 (10−20k)/3。两者一般不同。','再用摩擦衔接|k＝0.5 时滑块和板初速为 2.5 和 0。摩擦力 2 N，二者相对减速度为 1＋2/3，故用时 1.5 s。图中面积为 1.875 m。')
teach('P2024-浙江（1月）-18','一段上、下行摩擦不同的斜轨',i=>{
 if(i===2)return plane(55,151,'t','速率')+f('M55 35V151H283V93L131 151Z',mint)+vt([[55,35],[131,151]],R)+vt([[131,151],[283,93]],T)+L(106,51,'上行')+L(233,85,'下行')+L(133,173,'折返')+cap('两段路程相同，两个速率三角形面积相同')
 return tiltBoard(74,165,229,-37)+tiltLoad(168,95,-37,'a')+L(58,173,'D')+L(277,33,'E')+
 (i?V(138,59,-67,50.5,'',R)+V(240,114,-16.75,12.62,'',T)+L(70,50,'上行 8',R)+L(248,141,'下行 2',T)+cap('两次加速度均沿斜面向下，大小单位 m/s²'):
 L(106,42,'上行 μ₁＝0.25')+L(241,145,'下行 μ₂＝0.5')+L(129,174,'37°')+cap('只看 h＝0.8 m 时在 DE 段的往复'))
},'分清摩擦方向|上行时重力分力与摩擦力相加，得 8 m/s²。下行时相减，得 2 m/s²。','每次往返都成立|位移大小分别为 8t上²/2、2t下²/2。每次往返上、下距离都相等，因此每次时间比以及总时间比均为 1∶2。')
teach('P2024-湖北-10','阻力随入射初速变，木块速度何时最大',i=>{
 if(i===2)return plane(65,154,'t','v相')+f('M65 33V154H281Z',peach)+vt([[65,33],[281,154]],R)+L(32,47,'v₀')+L(127,128,'面积 L')+L(245,79,'斜率 −a相')+cap('临界状态满足 v₀²＝2a相L')
 const x=i?84:106,u=i?269:72
 return road(149)+slab(x+97,149,'M','sand',194,77)+D(x,x+194,40,'L')+panel(u-25,103,23,13,'slate')+f(`M${u-2} 103l12 6l-12 7Z`,rust)+
 (i?V(172,65,66,0,'v共')+V(263,92,66,0,'v共')+cap('临界情形，子弹刚好穿行一个木块长度时两者共速'):
 V(32,82,57,0,'v₀')+L(57,137,'m')+cap('木块静止，每次射入时阻力恒为 kv₀'))
},'找到两种状态的交界|未穿出时，初速越大共速越大。穿出后，初速越大，木块得到的冲量越小。所以要找刚好到达另一端时共速的初速。',
 '相对木块看|相对减速度大小为 kv₀(1/m＋1/M)。令相对滑距等于 L，求出临界 v₀，再用木块匀加速的平均速度求对地位移。')
teach('P2025-浙江（1月）-8','板粘在一起时，顶部滑块保持原速',i=>{
 const x=i?154:191,b=i?x+136:327
 return road(153)+plank(18,128,136,'A')+plank(x,128,136,'B')+cube(i===2?b-109:b,128,'C',23)+
 (i===2?D(b-109,b,77,'0.6 m')+cap('总动量为零，最后全停。热量由摩擦力乘相对滑距得到'):
 V(b,60,-72,0,'2 m/s')+V(42,103,i?36:144,0,i?'1 m/s':'4 m/s',T)+
 (i?cap('碰后瞬间，A、B 向右，C 仍向左'):V(279,104,-72,0,'2 m/s')+cap('两板各长 0.75 m，三者质量均为 1 kg')))
},'先算两板的碰撞|A、B 碰后速度为 (4−2)/2＝1 m/s。极短时间里滑块的摩擦冲量可忽略，C 仍以 2 m/s 向左。','从碰后开始算热|此时总动能为 ½×2×1²＋½×1×2²＝3 J。共同速度为零，因此相对滑距为 3/5＝0.6 m，小于一块板长，C 始终在 B 上。')
}



{
teach('P2026-湖南-15','杆对球的力变为零，圆周运动到此结束',i=>{
 if(i===2)return road(161,23,171)+motion(52,33,-48.19,73,128)+V(52,33,56,62.61,'',C)+V(52,33,56,0,'vₓ',T)+down(108,33,62.61,'',T)+V(214,33,56,0,'vₓ',T)+V(214,33,56,134.28,'',R)+down(270,33,134.28,'vᵧ',C)+L(243,55,'α')+cap('脱离后保留水平分量，到地面时总速率由总落差求')
 const x=i?211:113,y=i?74:30
 return road(162)+cable(113,162,x,y,4)+B(x,y)+hub(113,162)+
 (i?dash(113,162,113,30)+band(113,162,132,-90,-41.81,T)+L(133,118,'φ')+V(x,y,-46.71,41.78,'',T)+down(x,y,94,'mg')+V(x,y,44,49.19,'',C)+cap('脱离瞬间只剩重力，沿杆向内的分力提供向心力'):
 H(62,30,162,'L')+L(215,69,'受轻微扰动')+cap('下端固定，小球原先静止在杆正上方'))
},'脱离条件|球速记作 u，重力分量 mg cosφ＝mu²/L，下降 L(1−cosφ) 得 u²＝2gL(1−cosφ)。联立得 cosφ＝2/3。','触地速度|水平分量 u cosφ 不变。触地速率由 v²＝2gL 得到，故 tan²α＝v²/(u cosφ)²−1＝23/4。')
teach('P2025-安徽-14','长绳绕两钉，断绳前的半径是多少',i=>{
 if(i===2)return road(154)+motion(30,90,0,256,64)+B(30,90)+V(30,90,103,0,'4√5 m/s')+H(167,90,154,'2L')+D(30,286,177,'水平距离')+cap('断绳点距地 2L，初速度沿水平向右')
 const cx=148,y=75
 return road(165)+hub(cx,y)+hub(178,y)+L(128,78,'M')+L(196,78,'N')+
 (i?band(cx,y,90,0,90,C)+band(178,y,60,-180,0,T)+band(cx,y,30,90,180,R)+B(cx,105)+cable(cx,y,cx,105)+V(148,105,97,0,'v',C,21)+L(86,132,'半径 L')+cap('先绕 M，再绕 N，最后绕回 M。半径依次减小'):
 cable(cx,y,cx,165)+B(cx,155)+V(148,153,103,0,'10 m/s')+H(95,75,165,'3L')+D(148,178,39,'L')+cap('两枚细钉等高，间距 L，绳长 3L'))
},'每绕一钉减去 L|断绳前球比初态高 2L，v²＝10²−4gL＝80。此时半径为 L，T＝mg＋mv²/L＝17 N。','再改成平抛|断绳后竖直初速度为零，下落时间由 2L＝gt²/2 求出，再乘断绳前速率，得到射程 4 m。')
teach('P2023-河北-15','板被锁定，物块入弧后向左上方飞出',i=>{
 if(i===1)return plane(61,161,'t','v')+f('M61 33V161L278 129V49Z',mint)+vt([[61,33],[278,49]])+vt([[61,161],[278,129]],T)+L(35,43,'8')+L(300,54,'7')+L(300,134,'2')+L(275,181,'0.2 s')+L(166,97,'面积 1.3 m')+cap('用两者相对滑距找离板时刻，速度单位 m/s')
 if(i===2)return road(169)+band(192,115,54,-36.87,90,edge,5)+D(149,235,116,'1.2 m')+motion(235.2,82.6,-53.13,-86.4,-57.6)+V(235,83,-40,-53,'',C)+H(94,25,169,'2 m')+dash(94,25,149,25)+cap('出弧时 vx＝−3 m/s，vy＝4 m/s，再上升 0.8 m')
 return road(157)+plank(34,132,117)+cube(49,132,'A')+band(212,132-56,56,-36.87,90,edge,5)+cable(212,76,256.8,42.4)+dash(212,76,290,76)+L(287,60,'37°')+V(49,75,104,0,'8 m/s')+D(34,151,176,'1.3 m')+cap('A 到板右端时，板恰好碰到圆轨底端并锁定')
},'先扣掉板的位移|块、板加速度为 −5、10 m/s²。相对位移 8t−7.5t²＝1.3，取首次到达的 0.2 s，得离板速率 7 m/s。','离弧后只受重力|沿弧升高 1.2 m，出弧速率为 5 m/s。到最高点还用 0.4 s，此时高 2 m、速度向左，这才是爆炸前的状态。')
teach('P2023-湖北-14','从圆轨最高点倒推桌边的离开速度',i=>{
 const arc=band(249,95,62,-139,150,edge,5)+L(250,23,'D')+L(179,146,'C')+cable(249,95,195.31,126)+dash(249,95,249,157)
 if(i===1)return arc+B(249,42,'','ochre',8)+down(249,42,53,'mg')+H(323,33,126,'1.5R')+cap('恰能过最高点 D 时，重力独自提供向心力')
 return arc+(!i?L(94,40,'B 水平飞出')+V(53,54,80,0,'',C)+L(226,128,'60°')+V(169,80.4,26.3,45.6,'',C)+cap('B 水平飞出，C 沿切线进入，桌面高度待求'):
 panel(21,33,67,17,'sand')+motion(87.93,33,0,107.38,93)+V(88,33,52,0,'',C)+V(166,75,29.4,51,'',R)+dash(143,33,249,33)+L(177,70,'60°')+dash(166,75,220,75)+cap('C 点速度与水平成 60°，水平分量是速率的一半'))
},'先看 C 到 D|临界过顶 vD²＝gR。C 到 D 高差为 1.5R，所以 vC²＝vD²＋3gR＝4gR。','再看 B 到 C|水平速度不变，vB＝vC cos60°＝√(gR)。B 到 D 的全过程机械能守恒，首末速率相同，故 B、D 等高。')
teach('P2024-重庆-15','两钉竖直排列，每圈收去两段钉距',i=>{
 if(i===2)return road(166)+B(79,110)+hub(79,26)+cable(79,26,79,110)+motion(79,110,0,239,56)+V(79,110,90,0,'v')+H(37,110,166,'4a')+D(79,318,173,'至 P 的距离')+cap('转两圈后绳断，B 以切线速度平抛，A 恰滑到 P')
 const x=151
 return road(159)+hub(x,29)+hub(x,40.8)+L(131,24,'N')+L(128,56,'M')+
 (i?cable(x,41,x,135.4)+cube(x,135.4,'B',28)+H(79,41,135.4,'8a')+H(248,135.4,159,'2a')+dash(x,135.4,248,135.4)+cap('第一圈回到 M 下方，MN 和 NM 都占去绳长 a'):
 cable(x,41,x,157)+cube(x,157,'B')+slab(63,157,'A')+V(53,83,76,0,'v₀')+H(231,41,159,'10a')+setDot(311,159,'P')+cap('A 质量 2m，B 质量 m，钉距 a，碰撞为弹性碰撞'))
},'看一整圈|B 刚过最低点时用半径 10a，绕到 N 时半径 9a，回到 M 下方时半径 8a。第二圈再收 2a，断绳时离地 4a。',
 '同落点列条件|设 B 碰后速率 u，弹碰给 A 速率 u/4。B 断绳时 v²＝u²−8ga，射程为 v√(8a/g)。它等于 A 在地面上的制动距离。')
}


})()
