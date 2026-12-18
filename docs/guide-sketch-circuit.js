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
    ellipse,
    arrow,
    ink,
    teal,
    rust,
    pale,
    gray,
    blue,
    white,
    warm,
    lab,
    grid,
    dim,
    split,
    draw,
    dash,
    guide,
    arc,
    wire,
    em,
    vector,
    res,
    cell,
    node,
    slide,
    lamp,
  } = guideKit
  draw('PB321a', '欧姆表指针停在刻度 32 处，倍率选为十', () => {
    const angle = (r) => (128 * 32) / (32 + r) - 64,
      read = [Infinity, 100, 32, 10, 0]
    return (
      arc(141, 135, 99, 206, 334) +
      rep(33, (i) => g(141, 135, l(0, -99, 0, -94, gray, 1), -64 + i * 4)) +
      read
        .map((r, i) => {
          const z = angle(r),
            u = (z * Math.PI) / 180
          return (
            g(141, 135, l(0, -99, 0, -88, ink, 1.45), z) +
            t(141 + 117 * Math.sin(u), 139 - 117 * Math.cos(u), i ? r : '∞', i === 2 ? rust : ink)
          )
        })
        .join('') +
      arrow(141, 135, 141, 41, rust, 2.3) +
      o(141, 135, 5, pale, ink) +
      t(182, 92, 'Ω') +
      lab(292, 114, '×10 挡', 95)
    )
  })
  draw(
    'PB321b',
    '表头内阻和满偏电流已知，需要接入电阻改装',
    () =>
      l(29, 60, 156, 60) +
      em(94, 60, 'G', 24) +
      rep(2, (i) => o(29 + 127 * i, 60, 4, white, ink)) +
      guide(94, 23, 'I表＝1 mA') +
      guide(94, 108, 'R表＝100 Ω') +
      wire('M194 60H326') +
      res(260, 60, 'R ？', 65, true) +
      guide(260, 108, '目标量程 3 V'),
    129
  )
  draw(
    'PB321c',
    '两种表接法的比较，电压表跨接的范围不同',
    () =>
      rep(2, (i) =>
        g(
          i * 173 + 12,
          0,
          wire('M10 41H156') +
            res(111, 41, 'Rₓ', 54) +
            em(47, 41, 'A', 15) +
            wire(`M${i ? 19 : 74} 41V94H147V41`) +
            em(i ? 83 : 110, 94, 'V', 15, blue) +
            node(i ? 19 : 74, 41) +
            node(147, 41) +
            t(85, 136, i ? '内接' : '外接', teal)
        )
      ) + split()
  )
  draw(
    'PB321d',
    '小灯泡和滑动变阻器，请判断能让灯泡端电压从零开始调节的接线方式',
    () =>
      wire('M31 88H176') +
      res(103, 88, '', 108) +
      rep(14, (i) => l(54 + i * 7.5, 80, 57 + i * 7.5, 96, teal, 1.2)) +
      arrow(109, 32, 109, 78, ink) +
      l(109, 32, 176, 32) +
      rep(3, (i) => o(i === 0 ? 31 : 176, i === 2 ? 32 : 88, 4, white, ink)) +
      guide(103, 125, '滑动变阻器') +
      wire('M217 70H331') +
      lamp(274, 70, 21) +
      o(217, 70, 4, white, ink) +
      o(331, 70, 4, white, ink) +
      guide(274, 125, '小灯泡'),
    143
  )
  draw(
    'PB322a',
    '均匀导线拉伸前后，长度翻倍，材料和体积不变',
    () =>
      rep(2, (i) => {
        const w = (i + 1) * 113,
          h = 24 / Math.sqrt(i + 1),
          x = 180 - w / 2,
          y = 31 + i * 72
        return (
          b(x, y - h / 2, w, h, i ? warm : pale, i ? rust : teal, 0) +
          ellipse(x, y, h / 4, h / 2, white, i ? rust : teal) +
          ellipse(x + w, y, h / 4, h / 2, i ? warm : pale, i ? rust : teal) +
          dim(x, y + h / 2 + 6, x + w, i ? '2L' : 'L')
        )
      }) + t(299, 35, 'V 不变', gray)
  )
  draw(
    'PB322b',
    '粗、细两段导线相连，截面积之比为三比一',
    () =>
      p('M34 37H171V48H321V80H171V91H34Z', teal, 1.5, pale) +
      ellipse(34, 64, 9, 27, white, teal) +
      ellipse(171, 64, 9, 27, 'none', teal) +
      ellipse(321, 64, 5.3, 16, pale, teal) +
      t(99, 69, '3S') +
      t(249, 69, 'S') +
      vector(142, 24, 216, 24, 'I', rust, 0, -6) +
      guide(99, 116, 'v粗') +
      guide(246, 116, 'v细'),
    130
  )
  draw(
    'PB323a',
    '电路图标出三个电阻和两个外接端点',
    () =>
      wire('M22 70H78M78 70V29H199V111H78V70M199 70H338') +
      node(78, 70) +
      node(199, 70) +
      res(138, 29, '6 Ω', 64) +
      res(138, 111, '3 Ω', 64) +
      res(268, 70, '4 Ω', 63, true) +
      o(22, 70, 4, white, ink) +
      o(338, 70, 4, white, ink),
    139
  )
  draw(
    'PB324a',
    '闭合下方开关，在原负载旁并入另一个同阻值电阻',
    () =>
      wire('M54 29H306V114H113M74 114H54V29M54 72H306') +
      cell(135, 29) +
      res(215, 29, '1 Ω') +
      t(90, 24, '6 V', teal) +
      node(54, 72) +
      node(306, 72) +
      res(180, 72, '5 Ω', 60) +
      res(180, 114, '5 Ω', 60, true) +
      l(74, 114, 109, 99, ink, 2) +
      o(74, 114, 3, white, ink) +
      o(113, 114, 3, white, ink) +
      guide(94, 136, 'S') +
      arrow(81, 72, 119, 72, teal, 2.2) +
      t(101, 64, 'I', teal)
  )
  draw(
    'PB324b',
    '路端电压与总电流的拟合线，取两点读数，纵轴截断',
    () =>
      grid(64, 26, 246, 100, 41, 20) +
      arrow(64, 132, 321, 132, ink) +
      p('M64 132V124l-6 -4 12 -4 -6 -4V24') +
      arrow(64, 29, 64, 11, ink) +
      t(27, 20, 'U/V') +
      t(336, 139, 'I/A') +
      guide(50, 147, '0') +
      l(78, 32.83, 238, 110.88, teal, 2.4) +
      rep(2, (i) => {
        const x = 105 + i * 123,
          y = 46 + i * 60
        return (
          dash(x, y, 64, y) +
          dash(x, y, x, 132) +
          o(x, y, 3.8, warm, rust) +
          guide(38, y + 5, i ? '2.60' : '2.90') +
          guide(x, 151, i ? '0.80' : '0.20')
        )
      }),
    161
  )
  draw(
    'PB324c',
    '电源与连续可调的外接负载串联',
    () =>
      wire('M60 31H300V107H60Z') +
      cell(126, 31) +
      res(229, 31, '2 Ω', 65) +
      t(96, 26, '4 V') +
      slide(178, 107, '', 84) +
      t(180, 80, 'R 可调', teal) +
      t(257, 99, 'P出 ？', rust),
    145
  )
  draw(
    'PB325a',
    '工作中的电动机向外界传递机械功，线圈还会发热',
    () =>
      wire('M39 31H193V112H39Z') +
      cell(116, 31) +
      t(76, 25, '12 V') +
      em(193, 77, 'M', 24) +
      vector(58, 112, 126, 112, '2 A') +
      guide(154, 139, '线圈 1 Ω') +
      arrow(219, 71, 262, 48, teal) +
      arrow(219, 85, 262, 108, rust) +
      guide(301, 52, '机械功', teal) +
      guide(301, 113, '热', rust)
  )
  draw(
    'PB326a',
    '电热器额定功率和工作时间，画出功率随时间的关系',
    () =>
      b(72, 42, 213, 70, warm, 'none', 0) +
      l(72, 42, 285, 42, rust, 2.6) +
      dash(285, 42, 285, 112) +
      arrow(66, 112, 334, 112, ink) +
      arrow(72, 119, 72, 15, ink) +
      t(40, 22, 'P/kW') +
      t(320, 138, 't/min') +
      guide(47, 48, '1.2') +
      guide(55, 133, '0') +
      guide(281, 136, '20')
  )
  draw(
    'PB324d',
    '电压表仅测可变电阻两端，保护电阻与电源串联',
    () =>
      wire('M39 34H320V81H39V34M174 81V132H302V81') +
      cell(134, 34) +
      t(100, 29, 'E') +
      res(208, 34, 'r') +
      res(92, 81, '2 Ω', 54, true) +
      em(146, 81, 'A', 16) +
      slide(238, 81, '', 65) +
      em(238, 132, 'V', 16, blue) +
      node(174, 81) +
      node(302, 81) +
      guide(91, 120, '保护电阻', rust) +
      guide(257, 58, 'R', teal),
    164
  )
})()
