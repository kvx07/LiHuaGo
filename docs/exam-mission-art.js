'use strict'
// A diagram belongs to an authored question, never to every use of the
// original paper. Draw the given data first and add the reasoning only after
// submission. Geometry uses model coordinates, sprites mark positions.
const examMissionArt = (() => {
  const {
    ink, edge, light, line, white, ivory, gray, teal, mint, fog, blue, sea, ice,
    brick, rust, peach, warm, honey, sun, plum, lilac, rep, p, l, o, r, g, f,
    t, label, tag, dash, arrow, dim, vec, chip, curve, panel, tile, shelf,
    ball, dot, split, tint, layer, pal, grid, axis,
  } = islandInk
  const { coast, pier, belt, spring, crate, auto, rail } = inkMachines
  const { beaker, bench } = inkLab
  const scenes = Object.create(null)
  const register = (skill, key, draw) => {
    const task = examLinks[skill]?.[key]
    if (!task || scenes[key]?.[skill]) throw Error('核对真题挑战图号 ' + key)
    ;(scenes[key] ||= Object.create(null))[skill] = draw
  }
  function picture(body, height = 184) {
    return { body, height }
  }

  register('P04-3', 'P2024-北京-10', (v, solved) => {
    const compare = (i) => {
      const y = 61 + i * 78
      const u = v ? [5, 8][i] : 1 + i
      const length = u * (v ? 15 : 61)
      return (
        belt(42, y, 318, 16) +
        crate(61, y, 38, 28, 'sand') +
        label(61, y - 34, '静止', ink, 13) +
        vec(95, y - 11, 95 + length, y - 11, v ? u + ' m/s' : i ? '2u' : 'u', 95 + length / 2, y - 21, blue) +
        tag(285, y - 16,
          solved ? (v ? '4 m/s' : i ? '用时 2t' : '用时 t') : v ? '末速？' : '用时？',
          solved ? teal : brick, 14, 77, solved ? fog : warm)
      )
    }
    return picture(compare(0) + compare(1) + (v
      ? dim(42, 167, 318, 167) + label(180, 182, '两次均长 4 m', ink, 13)
      : label(180, 176, solved ? '加速度相同，要增加的速度不同' : '同一个箱子 · 带面粗糙程度相同', edge, 13)), 190)
  })
  register('P04-3', 'P2024-安徽-4', (v, solved) => {
    const slope =
      belt(0, 0, 272, 20) +
      crate(91, 0, 48, 32, 'sand') +
      (v ? arrow(244, -14, 165, -14, blue) : arrow(151, -14, 230, -14, blue)) +
      (v ? arrow(89, -16, 17, -16, brick, 2.7) : '') +
      (v && solved ? arrow(89, -16, 137, -16, teal, 2.7) : '')
    const stand = (x, y) => panel(x - 6, y, 12, 163 - y, 'slate') + rail(x - 17, 161, x + 17, 7)
    return picture(
      coast(169) +
      stand(54, 151) + stand(275, 75) +
      g(34, 143, slope, -19) +
      tag(262, 24, v ? '带面匀速向下' : '带面匀速向上', blue) +
      (v
        ? tag(85, 25, '重力沿带 12 N', brick) +
          tag(85, 49, '最大静摩擦力 10 N', edge, 13) +
          tag(257, 135, solved ? '摩擦力向上 8 N' : '滑动摩擦力 8 N', teal, 13) +
          (solved ? tag(210, 158, '合力沿带向下 4 N', brick, 13) : '')
        : solved
          ? chip(11, 7, 158, 65, white) + axis(32, 58, 141, 14) +
            l(32, 58, 86, 26, brick, 2.6) + l(86, 26, 137, 26, teal, 2.6) +
            dash(86, 26, 86, 58) + t(110, 49, '共速', ink, 12) +
            tag(244, 145, '斜率从正值变成零', teal, 13)
          : tag(83, 39, '从静止开始上行', ink) + tag(242, 142, '途中追上带速', teal))
    )
  })
  register('P04-3', 'P2025-福建-8', (v, solved) => {
    const body =
      belt(29, 120, 331, 23) +
      spring(102, 99, 240, 7, 10) +
      crate(78, 120, 48, 36, 'sand', '甲') +
      crate(270, 120, 60, 43, 'jade', '乙') +
      label(78, 162, '1 kg') + label(270, 162, '2 kg') +
      vec(36, 45, 108, 45, '2 m/s', 72, 32, blue) +
      (v ? vec(252, 45, 270, 45, '0.5 m/s', 270, 32, blue) : label(270, 44, '静止', blue)) +
      vec(121, 73, 121 + (v ? 108 : 36), 73, '带速 ' + (v ? 3 : 1) + ' m/s', 171, 60, teal) +
      (solved ? arrow(78, 116, v ? 128 : 28, 116, brick, 3) +
        arrow(270, 116, 320, 116, brick, 3) : '')
    return picture(body + tag(177, 189,
      solved ? v ? '两处摩擦力都向右' : '两处摩擦力反向、等大' : v ? '两块始终慢于带面' : '甲首次达到带速时，乙有多快？',
      solved ? brick : edge, 13), 203)
  })

  function bike(x,y) {
    return g(x,y,
      o(-16,-9,8,'none',edge,2.3) + o(16,-9,8,'none',edge,2.3) +
      p('M-16 -9L-8 -20L1 -9Z M1 -9L11 -20H-8M16 -9L10 -24h6',teal,2) +
      p('M-8 -20l9 -7 6 2 5 2M-8 -20l10 3 -3 8',ink,3.4) +
      p('M-8 -21l9 -6',brick,6) + ball(4,-32,5,'ochre')
    )
  }
  register('P05-2', 'P2024-海南-3', (v, solved) => {
    const x = v ? 59 : 66
    const y = v ? 36 : 62
    const h = v ? 110 : 44
    const right = v ? [235,323] : [286]
    const where = y + h
    const landing = (X, index) =>
      (solved || !v ? curve((u) => [x + (X - x) * u, y + h * u * u], 0, 1, index ? teal : brick, 2, 38, '5 3') : '') +
      (solved ? dot(X,where,3,index ? teal : brick) : '')
    return picture(
      coast(188) +
      (v ? panel(0, y-9,x,18,'slate') + panel(x-12, y-12,12,24,'azure') + ball(x,y,5) :
        pier(0, y, x, 126) + bike(34,y)) +
      pier(right[0], where, v ? 88 : 74, 188 - where) +
      dash(x, y, x, where + (v ? 0 : 40)) +
      vec(x, y, x+76, y, v ? '初速？' : '25 m/s', x+42, y-11, blue) +
      right.map(landing).join('') +
      (v ?
        dim(44,y,44,where) + label(43,102,'1.25 m',ink) +
        dash(44,where,right[0],where) +
        dim(x,159,right[0],159) + label(140,155,'2 m') +
        dim(x,179,right[1],179) + label(188,174,'3 m') +
        (solved ? tag(271,29,'飞行 0.50 s',teal) : '') :
        dash(x+76,y,right[0]+51,y) + dim(324,y,324,where) +
        label(324,90,solved ? '5 m' : 'h？',brick) +
        dash(right[0],where,right[0],146) + dim(x,141,right[0],141) +
        label(176,135,'25 m') +
        (solved ? tag(211,29,'用时 1 s', teal) : ''))
    ,188)
  })
  register('P05-2', 'P2024-浙江（1月）-8', (v,solved) => {
    const [x,y,h] = [48,28,v ? 144 : 140]
    const end = v ? 192 : 290
    const part = v ? 1/3 : Math.SQRT1_2
    const mid = x + (end-x)*part
    const lineY = y + h*part*part
    const left = 2*mid - end
    const pipe = panel(0, y-7,x,14,'slate') + panel(x-6,y-10,7,20,'azure')
    const water = curve((q) => [x+(end-x)*q,y+h*q*q],0,1,sea,3) +
      ball(mid,lineY,4,'azure') + ball(end,y+h,4,'azure')
    return picture(
      pipe + dash(x, y, 324, y) +
      (v
        ? dash(21,lineY,325,lineY) + dash(21,y+h,325,y+h) +
          dim(306,y,306,y+h) + label(301,117,'1.80 m') +
          dim(230,y,230,lineY) + label(230,18,'0.20 m') +
          dash(mid,lineY,mid,157) + dash(end,y+h,end,154) +
          dim(mid,157,end,157) + label((mid+end)/2,151,'1.20 m',brick) +
          (solved ? label(156,66,'0.20 s',teal) + label(226,165,'0.60 s',teal) : '')
        : shelf(0,y+h+3,360,9,'slate') +
          p('M'+left+' '+lineY+'V'+(y+h)+'H'+end+'V'+lineY,edge,3,ice) +
          dash(left,lineY,320,lineY) + dim(319,y,319,lineY) + dim(319,lineY,319,y+h) +
          label(333,70,'h') + label(333,140,'h') + dash(mid,lineY,mid,y+h) +
          dim(left,186,end,186) + label(mid,191,'D') +
          label(mid+39,lineY-9,'桶口中心',teal,13) +
          (solved ? dim(mid,152,end,152,brick) + label((mid+end)/2,165,'D/2',brick) +
            tag(72,116,'桶内用时',teal) + tag(72,140,'t₂ − t₁',teal) +
            label(mid-17,lineY+20,'t₁',teal) + label(end+14,y+h,'t₂',teal) : '')) +
      water, v ? 190 : 202)
  })
  register('P05-2', 'P2022-重庆-14', (v,solved) => {
    if (v) {
      const X=102,Y=28,scale=16,x=X+6*scale,y=Y+9*scale
      return picture(
        coast(y) + pier(0,Y,X,y-Y) + rail(0,y,360,9) +
        ball(X,Y,5) + arrow(X,Y,X+54,Y,blue,2.4) +
        dash(X,Y,X,y) + dim(45,Y,45,y) + label(45,105,'9 m') +
        dim(X,162,x,162) + label(150,156,'6 m') +
        dash(x,y,x,Y) + arrow(x,y-34,x,y-76,teal) +
        label(254,y-53,'2 m/s',teal) +
        ball(x,y-32,7,'jade') + label(267,y-27,'球飞出这一刻',ink,13) +
        (solved ? curve((u)=>[X+6*scale*u,Y+5*scale*u*u],0,1,brick,2,36,'5 2') +
          dot(x,y-64,4,brick) + label(253,y-74,'1 s 后相遇',brick) :
          tag(249,47,'目标已先走 1 s',teal))
      ,188)
    }
    const H=138, x=57, y=25, a=x+H*2*Math.SQRT2/3, b=y+H/4
    const frog = tile(x-18,y-19,[
      '..00..00..','.05500550.','.05033050.','0033333330','0334444440','0333444400',
      '.03333330.','0322222230','0000..0000'
    ],pal('jade'),2)
    return picture(
      coast(y+H) + rail(0,y+H,360,10) + shelf(0,y,x,8) + frog +
      curve((u)=>[x+(a-x)*u,y+H*u*u/4],0,1,teal,2.2,44,'5 3') +
      arrow(a+H,y+H,a,b,plum,2) + ball(a+H,y+H,5,'iris') +
      dot(a,b,4,brick) + label(a+13,b-13,'相遇',brick) +
      dim(29,y,29,y+H) + label(28,100,'H') +
      dash(a,b,a,y+H) + dim(a-16,b,a-16,y+H,gray) + label(a-45,118,'3H/4') +
      label(a+102,b+30,'虫向左上飞',plum,13) +
      (solved ? dash(x,y,a,y) + dim(a,y,a,b,teal) + label(a+26,y-3,'H/4',teal) +
        dim(a,y+H+15,a+H,y+H+15,plum) + label(a+H/2,184,'H',plum)
        : label(97,73,'蛙水平跳出',teal,13)),195)
  })

  // Wire arrows and liquid arrows have different colors and do not occupy
  // the same path. The load remains a separate external-circuit element.
  function load(x,y) {
    return o(x,y,12,'#fff4ba',ink,1.6) +
      p('M'+(x-8)+' '+(y-8)+'l16 16m0 -16l-16 16',edge,1.7)
  }
  function circuit(x,u,solved,reverse=false) {
    const mid=(x+u)/2
    const flow=(a,b)=>arrow(reverse?b:a,26,reverse?a:b,26,brick,3.4)
    return (
      p('M'+x+' 62V26H'+u+'V62',ink,2.7) + load(mid,26) +
      (solved ? flow(x+8,mid-18)+flow(mid+18,u-8) +
        label((x+mid)/2,18,'e⁻',brick) + label((mid+u)/2,18,'e⁻',brick) : '')
    )
  }
  function dryCell(solved) {
    return (
      circuit(61,180,solved) +
      p('M61 62V88H111',ink,2.7) +
      panel(106,68,125,92,'slate') +
      r(117,70,103,79,'#dce9e8') +
      panel(132,71,73,68,['#393335','#56474c','#675f60','#827878','#9e9793','#ddd6bf']) +
      rep(10,(i)=>r(138+((31*i)%57),80+((21*i)%50),4,3,'#3f3d41')) +
      panel(171,48,18,86,['#222c31','#323e47','#454c4b','#5d6668','#808a88','#b7c9c2']) +
      panel(165,43,30,9,'slate') +
      l(184,61,263,61,gray) + label(296,66,'石墨棒') +
      l(202,96,249,96,gray) + label(298,101,'含锰活性物质',edge,13) +
      l(218,131,261,131,gray) + label(297,136,'电解质',edge,13) +
      l(111,117,77,117,gray) + label(52,122,'锌筒') +
      tag(180,180,solved ? '锌筒失电子，作负极' : '放电时，锌筒逐渐变薄',solved?brick:edge)
    )
  }
  register('C06-2','C2024-北京-3',(v,solved)=>{
    if (!v) return picture(dryCell(solved),195)
    return picture(
      circuit(50,310,solved,true) + bench(154,332,14) +
      beaker(20,83,129,71,0.73,'water','',false) +
      beaker(211,83,129,71,0.73,'ferrous','',false) +
      inkLab.salt(122,122,238,55) +
      [50,310].map((x,i)=>inkLab.strip(x-11,58,22,78)+tag(x,82,i?'乙':'甲',ink,13,22)).join('') +
      label(180,89,'盐桥',teal,13) +
      label(85,143,'Ag⁺ → Ag') + label(276,143,'Fe²⁺ → Fe³⁺') +
      (solved ? vec(108,46,252,46,'电流',180,52,teal) + tag(86,183,'甲为正极') + tag(278,183,'乙为负极',brick) :
        tag(180,183,'比较电子流向与常规电流方向',edge))
    ,198)
  })
  register('C06-2','C2023-海南-8',(v,solved)=>{
    if(v) {
      return picture(
        panel(15,31,82,94,'slate') + chip(26,62,60,32,ivory) + t(56,84,'Al',ink,19) +
        [0,1,2].map((i)=>ball(274+25*(i%2),42+i*34,11,'rose') + ball(294+25*(i%2),42+i*34,11,'rose')).join('') +
        label(279,139,'O₂') +
        arrow(111,80,255,80,teal,2.8) + tag(183,72,solved?'0.120 mol e⁻':'电子转移',teal) +
        label(182,112,'外电路',gray,13) +
        tag(60,161,solved?'消耗 1.08 g':'消耗多少？',brick) +
        tag(276,161,'0.030 mol 氧气',edge) +
        label(56,18,'每个失 3e⁻',ink,13) + label(282,18,'每个得 4e⁻',ink,13)
      )
    }
    return picture(
      circuit(66,294,solved) + bench(153,332,14) +
      beaker(25,76,310,77,0.72,'water','',false) +
      inkLab.strip(50,58,32,77) +
      panel(278,58,32,77,['#1b3238','#343d43','#46534f','#5c615c','#7f8d7e','#cad2c3']) +
      tag(66,80,'铝片',ink) + tag(294,80,'石墨',ink) +
      label(104,119,'Al',ink) +
      label(180,137,'海水',blue) + label(235,118,'溶解氧',teal) +
      (solved ? tag(88,181,'负极 · 氧化',brick) +
        tag(256,181,'正极 · 产生 OH⁻',teal) : tag(180,181,'铝被氧化，溶解氧被还原',edge))
    ,196)
  })
  register('C06-2','C2026-甘肃-12',(v,solved)=>{
    if(v) return picture(
      bench(149,330,15) +
      beaker(24,63,312,86,0.82,'water','',false) +
      panel(174,61,12,88,'slate') + rep(6,(i)=>r(174,68+i*13,12,4,ivory)) +
      inkLab.strip(42,32,16,98) + arrow(50,33,50,8,brick) +
      label(75,21,'e⁻',brick) + tag(114,55,'负极室',edge) + tag(253,55,'中间室',edge) +
      label(111,98,'H₂ → 2H⁺',ink) +
      label(251,98,'SO₄²⁻',blue) +
      (solved ? vec(267,123,109,123,'SO₄²⁻',141,143,teal) : '') +
      tag(180,180,solved?'迁入 0.30 mol 硫酸根':'隔膜只允许硫酸根通过',teal)
    ,193)
    return picture(
      circuit(55,305,solved) + bench(150,330,15) +
      beaker(25,77,310,73,0.78,'water','',false) +
      r(211,94,115,52,'#f9d79c') +
      inkLab.strip(46,58,18,76) + inkLab.strip(296,58,18,76) +
      panel(141,75,8,75,'slate') + panel(211,75,8,75,'slate') +
      label(93,67,'甲极') + label(267,67,'乙极') +
      label(99,110,'尿素中氮',edge,13) + label(100,135,'−3 → 0',brick) +
      label(180,118,'盐溶液',teal,13) +
      label(260,110,'废水中铬',edge,13) + label(258,135,'+6 → +3',brick) +
      tag(180,181,solved?'1 mol 氮气对应 2 mol 铬原子':'生成 1 mol 氮气时转移多少电子？',edge,13)
    ,196)
  })

  // Numerical columns, unlike a molecule sketch, record amounts or
  // concentrations. Exact masks distinguish givens from unknown quantities.
  function ledger(title, header, rows, note, solved) {
    const n = header.length
    const cell = (row,col,value,explain=false) => {
      const w = 282/n
      const x = col===0 ? 40 : 74+(col-0.5)*w
      const c = row===0 ? ivory : col===0 ? ink : value==='？' ? brick : explain ? teal : edge
      return t(x,59+30*row,value,c,14,'middle',explain?680:580)
    }
    return picture(
      panel(10,11,19,20,'slate') + r(14,16,11,2,ivory) + r(14,21,8,2,ivory) +
      label(36,26,title,ink,14,'start') +
      chip(6,39,348,28,ink) +
      rep(3,(i)=>chip(6,69+i*30,348,28,i===2?fog:white)) +
      rep(n,(i)=>l(74+282/n*i,69,74+282/n*i,155,line,1.4)) +
      header.map((value,i)=>cell(0,i+1,value)).join('') +
      rows.map((row,i)=>row.map((value,j)=>{
        const hidden=Array.isArray(value)
        return cell(i+1,j,hidden?(solved?value[0]:'？'):value,hidden && solved)
      }).join('')).join('') +
      label(180,179,solved?note:'问号表示需要补出的量',solved?teal:gray,13)
    ,191)
  }
  register('C10-2','C2026-北京-12',(v,solved)=>ledger(
    '物质的量（mol）', ['H₂','I₂','HI'],
    v ? [
      ['起始','2.0','1.0','0.40'],
      ['变化',['−0.60'],['−0.60'],['+1.20']],
      ['平衡',['1.40'],['0.40'],'1.60'],
    ] : [
      ['起始','1.0','1.0','0'],
      ['变化',['−0.6'],['−0.6'],['+1.2']],
      ['平衡',['0.4'],['0.4'],['1.2']],
    ],v?'氢气转化率为 0.60 ÷ 2.0 = 30%':'消耗一份氢气，生成两份碘化氢',solved
  ))
  register('C10-2','C2024-江西-9',(v,solved)=>ledger(
    '浓度（mol/L）',['X','Y','Z'],
    v ? [
      ['原平衡','0.60','0.40','0.40'],
      ['加料','+1.0','+1.0','0'],
      ['瞬间',['1.60'],['1.40'],['0.40']],
    ] : [
      ['起始','1.0','0','0'],
      ['变化',['−0.40'],['+0.40'],['+0.40']],
      ['平衡',['0.60'],'0.40',['0.40']],
    ],v?'Q 的数值为 0.35，超过 K 的数值':'两种气态产物的浓度都要计入',solved
  ))
  register('C10-2','C2022-海南-16',(v,solved)=>ledger(
    v ? '换算平衡浓度（V 以 L 计）' : '物质的量（mol）', ['CO₂','H₂','CH₄','H₂O'],
    v ? [
      ['n/mol','0.10','0.40','0.10','0.20'],
      ['V/L',['20'],['20'],['20'],['20']],
      ['c/(mol/L)',['0.005'],['0.020'],['0.005'],['0.010']],
    ] : [
      ['起始','0.10','0.40','0','0'],
      ['变化',['−0.05'],['−0.20'],['+0.05'],['+0.10']],
      ['平衡',['0.05'],['0.20'],'0.05',['0.10']],
    ],v?'把算出的浓度代入，核对 K':'水为气态，四项都要先除以 10 L',solved
  ))

  return (item, variant = false, solved = false, skillId = '') => {
    const bySkillId = scenes[item?.key]
    const id = skillId || item?.ids.find((key)=>bySkillId?.[key])
    const draw = bySkillId?.[id]
    if (!draw) return ''
    const task = examLinks[id][item.key][variant?'variant':'drill']
    const {body, height} = draw(variant,solved)
    if (!body) return ''
    const raw = fieldPlate(task.caption + (solved ? ' · 解题图' : ' · 条件图'),body,height)
    return typeof pixelFigures === 'undefined' ? raw : pixelFigures.transform(raw)
  }
})()
