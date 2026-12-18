'use strict'
;(() => {
  const {
    t,
    l,
    b,
    p,
    g,
    rep,
    o,
    cup,
    arrow,
    ink,
    teal,
    rust,
    sky,
    pale,
    gray,
    blue,
    white,
    warm,
    lab,
    wave,
    dim,
    split,
    draw,
    dash,
    guide,
    cart,
    person,
    arc,
    frame,
    sun,
    wire,
    em,
    vector,
    band,
  } = guideKit
  draw(
    'PB331a',
    '俯视通电前后的指南针和旁边的竖直长直导线，电流未给方向',
    () =>
      rep(2, (i) => {
        const x = 86 + i * 184
        return (
          o(x + 47, 30, 9, i ? warm : sky, i ? rust : gray, 2) +
          guide(x + 62, 68, '导线', i ? rust : gray) +
          o(x, 65, 37, pale, teal) +
          g(
            x,
            65,
            i
              ? t(0, 6, '？', teal, 23)
              : p('M0 -29L-8 0H8Z', rust, 1.5, warm) + p('M0 29L-8 0H8Z', blue, 1.5, sky)
          ) +
          guide(x, 137, i ? '通电后' : '未通电') +
          (i ? '' : t(x, 20, 'N', rust))
        )
      }) + split()
  )
  draw(
    'PB332a',
    '电流垂直纸面向外，观察点 P 在导线右侧',
    () =>
      o(109, 65, 16, pale, teal) +
      o(109, 65, 4, teal, teal) +
      dash(126, 65, 258, 65) +
      o(258, 65, 3.5, ink) +
      t(258, 50, 'P') +
      t(109, 107, 'I 向外', teal) +
      t(258, 107, 'B ＝ ？', rust),
    134
  )
  draw(
    'PB332b',
    '垂直伸入纸面方向磁场中的通电导线，有效长度 20 cm',
    () =>
      frame(60, 17, 240, 87, 6, 4) +
      wire('M25 60H333') +
      arrow(131, 60, 201, 60, rust, 3) +
      band(138, 36, 53, 20, white) +
      t(165, 51, '2 A', rust) +
      dim(60, 119, 300, '20 cm') +
      t(330, 36, 'B', blue)
  )
  draw(
    'PB333a',
    '线圈侧视图，磁场与线圈所在平面夹角为 30 度',
    () =>
      l(52, 100, 304, 100, ink, 4) +
      dash(161, 15, 161, 135) +
      guide(136, 26, '法线', gray) +
      arrow(101, 134.64, 295, 22.64, blue, 2.6) +
      arc(161, 100, 54, -30, 0) +
      t(230, 90, '30°', rust) +
      t(294, 50, 'B', blue) +
      guide(272, 125, '线圈平面')
  )
  draw(
    'PB333b',
    '矩形线圈整个位于匀强磁场内，从虚线框处平移到实线框处',
    () =>
      frame(25, 16, 310, 119, 10, 5) +
      p('M58 39H151V111H58Z', gray, 2, 'none', '5 3') +
      p('M213 39H306V111H213Z', teal, 2.7) +
      band(153, 48, 56, 34, white) +
      vector(157, 73, 206, 73, 'v', rust)
  )
  draw('PB334a', '月面上两位宇航员没有固体连接，需要远距离交换声音信息', () => {
    const suit = (x) =>
      g(
        x,
        112,
        person(0, 0, 1.1) +
          o(0, -55, 15, white, ink) +
          b(-11, -60, 23, 12, sky, blue, 5) +
          b(-8, -35, 16, 13, white, gray)
      )
    return (
      p('M15 114Q62 111 103 115T254 113T345 112V132H15Z', gray, 1.25, pale) +
      suit(61) +
      suit(300) +
      dim(84, 86, 276, '数米') +
      guide(181, 39, '月面近似真空', gray) +
      t(181, 69, '？', rust, 20)
    )
  })
  draw(
    'PB335a',
    '发射天线旁用空间波形示意一段无线电波，待求一个波长',
    () =>
      p('M29 122H84M40 122L57 43L75 122M49 86L70 101H44L65 86Z', ink, 1.5, pale) +
      o(57, 43, 5, warm, rust) +
      rep(2, (i) => arc(57, 43, 13 + i * 9, -65, 65, rust) + arc(57, 43, 13 + i * 9, 115, 245, rust)) +
      wave(103, 69, 231, 105, 28) +
      dash(103, 69, 334, 69) +
      dim(129.25, 110, 234.25, 'λ ＝ ？') +
      t(251, 23, 'f＝100 MHz', teal)
  )
  draw(
    'PB336a',
    '对比同一空间范围的两束单色光，甲波长为乙波长两倍',
    () =>
      rep(2, (i) => {
        const y = 52 + i * 61
        return (
          t(38, y + 5, i ? '乙' : '甲') +
          dash(69, y, 325, y) +
          wave(69, y, 256, 128 / (1 + i), 18, i ? blue : teal)
        )
      }) + t(180, 19, '总能量相同')
  )
  const rotor = (x, y, c = teal) =>
    o(x, y, 5, white, c) + rep(3, (i) => g(x, y, p('M0 -5Q-8 -22 0 -38L4 -14Z', c, 1.4, pale), i * 120))
  draw(
    'PB341a',
    '三种发电设施的示意图，分析它们的能量转换过程',
    () =>
      rep(3, (i) => guide(64 + i * 116, 128, ['水电站', '光伏屋顶', '核电站'][i])) +
      p('M20 38H59V96H105V106H20Z', blue, 1.5, sky) +
      p('M49 100L57 26H66L77 100Z', ink, 1.4, white) +
      p('M27 67H67Q84 68 84 94', blue, 5) +
      o(84, 91, 9, white, teal) +
      sun(154, 36, 12) +
      b(154, 77, 56, 26, white, ink, 0) +
      p('M139 80L177 54L221 80Z', ink, 1.5, pale) +
      p('M142 72L162 52H207L187 72Z', blue, 1.4, sky) +
      p('M152 62H197M158 72L178 52M173 72L193 52', blue, 1) +
      p('M251 103V80A20 20 0 0 1 291 80V103ZM287 103Q305 68 293 33H325Q315 67 337 103Z', ink, 1.4, pale) +
      p('M308 24Q301 15 308 10M322 23Q331 16 323 7', gray)
  )
  draw(
    'PB342a',
    '制动时，车辆动能的一部分转成电池储能',
    () =>
      g(73, 82, cart(0, 0, false, 49), 0, 1.8) +
      l(23, 83, 128, 83, ink) +
      t(73, 110, '动能 −80 kJ') +
      vector(141, 59, 231, 59, '制动回收') +
      b(251, 36, 74, 47, white, ink, 4) +
      b(325, 47, 7, 24, pale, ink, 1) +
      rep(3, (i) => b(257 + 16 * i, 42, 13, 35, pale, teal, 1)) +
      t(283, 110, '储能 ＋52 kJ'),
    135
  )
  draw(
    'PB343a',
    '风力发电机为电解槽供能，收集产生的氢气',
    () =>
      b(57, 51, 7, 57, pale, ink, 1) +
      rotor(60, 49) +
      guide(60, 133, '风能') +
      vector(105, 72, 152, 72, '电能') +
      cup(169, 49, 70, 58) +
      rep(2, (i) => b(181 + i * 28, 39, 14, 54, white, gray, 1)) +
      rep(4, (i) => o(192 + i * 5, 98 - i * 9, 2 + i * 0.6, sky, blue, 1)) +
      guide(204, 133, '电解槽') +
      arrow(250, 68, 288, 68, gray) +
      em(316, 68, 'H₂', 21, blue)
  )
  draw(
    'PB344a',
    '考虑全寿命排放，区分一次项和随送电量增加的项',
    () =>
      rep(2, (i) => {
        const x = 92 + 176 * i
        return (
          guide(x, 26, i ? '运行排放' : '制造与回收') +
          lab(x, 55, i ? '10 g / (kW·h)' : '300 kg', 139, !!i) +
          p(`M${x} 75V94H180`, gray, 1.3)
        )
      }) +
      arrow(180, 94, 180, 109, gray) +
      t(180, 131, '一生送出 6000 kW·h')
  )
})()
