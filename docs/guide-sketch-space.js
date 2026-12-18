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
    sky,
    pale,
    gray,
    blue,
    white,
    warm,
    gold,
    lab,
    graph,
    wave,
    particle,
    dim,
    draw,
    dash,
    guide,
    ground,
    box,
    person,
    axis,
    orbit,
    vector,
    atom,
  } = guideKit
  draw(
    'PX311a',
    '电子按相同方式制备，在固定探测区重复记录到达事件',
    () =>
      rep(5, (i) => particle(35 + i * 27, 68, '−', 10)) +
      arrow(184, 68, 244, 68, ink) +
      b(260, 20, 26, 98, white, gray, 2) +
      b(260, 50, 26, 35, pale, teal, 1) +
      guide(96, 114, '再次发射 100 个') +
      guide(310, 44, '目标区', teal) +
      guide(269, 138, '长期约 30%')
  )
  draw('PX312a', '大小不同代表不同质量，等长箭头表示动量大小相等', () =>
    rep(2, (i) => {
      const y = 39 + 70 * i
      return (
        o(82, y, 10 + 17 * i, i ? pale : warm, i ? teal : rust) +
        vector(124, y, 259, y, 'p', ink) +
        t(302, y + 5, 'λ ？', i ? teal : rust)
      )
    })
  )
  draw(
    'PX313a',
    '横轴为位置，比较中心相同、宽度相差三倍的两个分布',
    () =>
      arrow(30, 125, 318, 125, ink) +
      t(335, 129, 'x') +
      graph((x) => 125 - 33 * Math.exp(-0.5 * ((x - 166) / 54) ** 2), 33, 305, teal, 2) +
      graph((x) => 125 - 99 * Math.exp(-0.5 * ((x - 166) / 18) ** 2), 78, 252, rust, 2) +
      t(87, 79, 'Δx', teal) +
      t(226, 52, 'Δx / 3', rust) +
      dash(166, 27, 166, 127)
  )
  draw(
    'PX314a',
    '三个价夸克组成的粒子，按各自电荷相加',
    () =>
      o(152, 75, 61, 'none', gray) +
      atom(152, 44, 'u', 19, rust, warm) +
      atom(128, 95, 'd', 19, teal, pale) +
      atom(176, 95, 'd', 19, teal, pale) +
      t(278, 81, 'Q ＝ ？', teal)
  )
  draw(
    'PX315a',
    '初始总动量为零，给出全部可见产物的合动量方向',
    () =>
      o(138, 73, 6, warm, rust) +
      vector(147, 73, 285, 73, '可见动量', teal) +
      t(304, 79, '东') +
      guide(74, 45, '初态 p总＝0') +
      lab(183, 120, '未探测粒子  p ？', 162, true)
  )
  const rocket = (x, y) =>
    g(
      x,
      y,
      p('M-56 -16H24Q45 -14 62 0Q45 14 24 16H-56L-44 0Z', teal, 1.5, pale) +
        rep(3, (i) => o(-22 + 19 * i, 0, 6, white, teal)) +
        p('M-53 -7L-76 0L-53 7L-48 0Z', rust, 1.35, warm)
    )
  draw(
    'PX321a',
    '飞船相对地面匀速飞行，沿前进方向发出激光',
    () =>
      rocket(111, 71) +
      vector(83, 37, 160, 37, '0.6c') +
      vector(175, 71, 313, 71, '激光', rust) +
      ground(28, 123, 331) +
      person(275, 122, 0.54) +
      guide(176, 113, '地面系')
  )
  draw(
    'PX322a',
    '飞船沿长度方向运动，在地面系同一时刻标出首尾位置',
    () =>
      rocket(177, 68) +
      vector(164, 32, 249, 32, '0.6c') +
      dash(121, 84, 121, 120) +
      dash(239, 68, 239, 120) +
      dim(121, 115, 239, '同时测量　L ？') +
      guide(79, 27, 'L₀＝100 m')
  )
  draw(
    'PX322b',
    '实验室中沿直线飞行的不稳定粒子，比较两种参考系中的平均寿命',
    () =>
      o(76, 67, 15, pale, teal) +
      vector(96, 67, 262, 67, '0.8c') +
      o(273, 67, 4, warm, rust) +
      rep(3, (i) => g(273, 67, arrow(7, 0, 50, 0, rust), i * 43 - 43)) +
      guide(77, 109, '产生') +
      guide(269, 127, '衰变') +
      t(123, 26, '固有 2.0 μs', teal)
  )
  draw(
    'PX323a',
    '系统初末均静止，能量输入后都保留在内部',
    () =>
      rep(2, (i) => {
        const x = 75 + i * 210
        return box(x, 92, i ? 'm₀＋Δm' : 'm₀', 94, 48, !!i) + guide(x, 121, '静止')
      }) + vector(131, 68, 228, 68, '9×10¹² J', rust),
    140
  )
  draw(
    'PX324a',
    '观测视场中，前景星系团周围出现多个光谱对应的像',
    () =>
      o(125, 75, 63, '#163b42', ink) +
      rep(20, (i) => {
        const u = i * 2.4
        return g(
          125 + Math.sqrt(i) * 6 * Math.cos(u),
          75 + Math.sqrt(i) * 6 * Math.sin(u),
          ellipse(0, 0, 5.2, 2, '#abdeda', white),
          i * 32
        )
      }) +
      rep(4, (i) => g(125, 75, o(46, 0, 4.1, '#ffdc90', gold), i * 92 + 9)) +
      p('M177 83L214 101H227', gray, 1.3) +
      guide(264, 106, '多个像', rust) +
      guide(273, 59, '星系团在前')
  )
  draw(
    'PX325a',
    '粒子沿直线运动，比较同一速度下的两种动量表达式',
    () =>
      o(74, 49, 17, pale, teal) +
      t(74, 55, 'm') +
      vector(95, 49, 278, 49, '0.8c', teal) +
      lab(97, 105, 'p 相对论', 121, true) +
      t(179, 111, '÷') +
      lab(261, 105, 'mv', 121),
    136
  )
  draw('PX331a', '同一谱线的发射与接收波长在同一尺度下对比', () =>
    rep(2, (i) => {
      const y = 36 + i * 70
      return (
        t(57, y + 5, i ? '观测' : '发射') +
        wave(103, y, 222, i ? 111 : 74, 17, i ? rust : teal) +
        guide(208, y + 35, i ? '750 nm' : '500 nm', i ? rust : teal)
      )
    })
  )
  draw(
    'PX332a',
    '星体绕中心天体做近圆周运动，标出半径和切向速度',
    () =>
      orbit(147, 76, 60) +
      o(147, 76, 19, pale, teal) +
      t(147, 82, 'M') +
      l(167, 76, 207, 76, ink, 1.3) +
      t(185, 69, 'r') +
      o(207, 76, 6, warm, rust) +
      arrow(207, 69, 207, 20, rust) +
      t(222, 47, 'v', rust)
  )
  draw(
    'PX333a',
    '星系外围转动曲线呈平台，同一平台上的半径相差一倍',
    () =>
      axis(48, 119, 316, 18, 'r', 'v') +
      p('M48 119C74 32 99 39 141 48Q173 52 228 50H302', teal, 2.4) +
      dash(48, 50, 272, 50) +
      rep(
        2,
        (i) =>
          dash(160 + 112 * i, 50, 160 + 112 * i, 119) +
          o(160 + 112 * i, 50, 3.5, warm, rust) +
          t(160 + 112 * i, 138, i ? '2r₀' : 'r₀')
      )
  )
  draw(
    'PX334a',
    '初始电子和正电子近似静止，末态为两个光子',
    () =>
      particle(148, 72, '−', 12) +
      particle(212, 72, '+', 12) +
      arrow(163, 72, 176, 72, gray) +
      arrow(197, 72, 184, 72, gray) +
      o(180, 72, 4, ink) +
      rep(2, (i) => g(180, 72, wave(0, 0, 45, 16, 4, rust) + arrow(45, 0, 63, 0, rust), -52 + 180 * i)) +
      guide(73, 34, '电子') +
      guide(266, 114, '正电子') +
      t(261, 28, 'γ', rust) +
      t(98, 129, 'γ', rust)
  )
  draw(
    'PX335a',
    '同一事件的两种信号，在接收时间轴上标注到达时刻差',
    () =>
      arrow(33, 95, 325, 95, ink) +
      t(338, 100, 't') +
      rep(2, (i) => {
        const x = 105 + 127 * i
        return (
          p(`M${x - 34} 94h22l7 -13 5 -39 5 39 6 13h19`, i ? rust : teal, 2) +
          guide(x, 27, i ? '信号乙' : '信号甲', i ? rust : teal)
        )
      }) +
      dim(105, 112, 232, '到达相差 2 s')
  )
  draw(
    'PX341a',
    '恒星和绕行的行星，考察天体尺度下的相互作用',
    () =>
      ellipse(181, 75, 102, 64, 'none', teal) +
      o(101.6, 75, 13, gold, rust) +
      t(56, 115, '恒星') +
      t(308, 115, '行星') +
      dash(117, 75, 269, 75) +
      o(283, 75, 12, sky, blue) +
      guide(193, 62, '主要相互作用 ？')
  )
  draw(
    'PX342a',
    '两个理论预测曲线通过已有测量点，外推结果不同',
    () =>
      axis(44, 120, 308, 15, 'x', 'y') +
      l(47, 112, 298, 28, teal, 2.2) +
      p('M47 112L137 82Q212 57 298 98', rust, 2.2) +
      rep(3, (i) => {
        const x = 71 + 28 * i,
          y = 112 - (x - 47) / 3
        return l(x, y - 9, x, y + 9, ink, 1.4) + o(x, y, 3.4, white, ink)
      }) +
      t(315, 34, '甲', teal) +
      t(315, 104, '乙', rust) +
      guide(106, 49, '已有测量')
  )
})()
