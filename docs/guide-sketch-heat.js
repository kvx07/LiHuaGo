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
    drop,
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
    grid,
    dim,
    draw,
    dash,
    guide,
    axis,
    arc,
    vector,
    band,
  } = guideKit
  draw(
    'PS311a',
    '溶液滴入水面，溶剂挥发后油酸分子形成单分子层，纵向放大',
    () =>
      drop(69, 49) +
      t(69, 25, '0.050 mL', blue) +
      arrow(69, 64, 69, 91, blue) +
      p('M16 98H125V125H16Z', blue, 1.4, sky) +
      arrow(130, 89, 174, 89, gray) +
      band(181, 91, 141, 34, sky) +
      l(181, 91, 322, 91, blue) +
      rep(14, (i) => g(186 + i * 10, 88, p('M0 -3L-2 -11L2 -19L0 -27', teal, 1.7) + o(0, 0, 3, pale, teal))) +
      guide(252, 45, '0.025 m²') +
      p('M326 61H335V91H326', rust, 1.3) +
      t(344, 82, '?', rust) +
      guide(253, 114, '水')
  )
  const dots = (x, y, n = 4) =>
    rep(n * 3, (i) =>
      o(
        x + (i % n) * 27 + 5 * Math.sin(2 * i),
        y + Math.floor(i / n) * 21 + 5 * Math.cos(i),
        3.6,
        white,
        teal
      )
    )
  draw(
    'PS311b',
    '气体分子在容器中分散，示意平均每个分子对应空间',
    () =>
      b(35, 22, 125, 93, pale, teal) +
      dots(57, 46) +
      guide(98, 136, '1 mol') +
      arrow(176, 73, 223, 73, gray) +
      p('M242 56H298V111H242ZM242 56L264 34H320V89L298 111M298 56L320 34', blue, 1.3) +
      o(280, 73, 4, white, teal) +
      guide(278, 136, 'V平均 ＝ ？')
  )
  draw(
    'PS311c',
    '分子间的距离从平衡值增大，比较两种位置的分子势能',
    () =>
      rep(2, (i) => {
        const y = 36 + 67 * i
        return (
          o(76, y, 14, pale, teal) +
          o(157 + i * 118, y, 14, warm, rust) +
          dim(76, y + 19, 157 + i * 118, i ? 'r ＞ r₀' : 'r₀')
        )
      }) +
      dash(157, 50, 157, 103) +
      arrow(181, 102, 244, 102, gray)
  )
  draw('PS312a', '显微镜下每隔三十秒记录一次位置，连接记录点的折线并非实际路径', () => {
    const pts = [
      [76, 101],
      [112, 52],
      [180, 104],
      [262, 69],
      [220, 31],
    ]
    return (
      grid(26, 12, 308, 120, 28, 24) +
      pts
        .map(
          ([x, y], i) =>
            (i ? dash(...pts[i - 1], x, y) : '') +
            o(x, y, 4.5, i ? white : warm, i ? teal : rust) +
            guide(x + (i === 3 ? 24 : 0), y + (i % 2 === 0 && i !== 4 ? 20 : -10), 30 * i + ' s')
        )
        .join('')
    )
  })
  draw(
    'PS312b',
    '密闭容器中分子数保持不变，比较升温前后的状态',
    () =>
      rep(2, (i) => {
        const x = 22 + 198 * i
        return (
          b(x, 34, 118, 82, i ? warm : pale, i ? rust : teal) +
          dots(x + 18, 52) +
          t(x + 59, 20, i ? 'T₂' : 'T₁', i ? rust : teal)
        )
      }) +
      arrow(150, 74, 210, 74, rust) +
      guide(180, 64, '升温', rust) +
      t(180, 140, '分子数不变')
  )
  draw(
    'PS313a',
    '样品沿各方向导热性质相同，同时有固定熔点',
    () =>
      b(48, 37, 77, 77, pale, teal) +
      rep(4, (i) => g(86.5, 75.5, arrow(0, 0, 0, -59, rust), i * 90)) +
      o(86.5, 75.5, 7, gold, rust) +
      guide(252, 55, '方向不同') +
      guide(252, 78, '导热性相同', teal) +
      lab(252, 114, '固定熔点', 104)
  )
  draw(
    'PS313b',
    '屏幕前的偏振片转动，比较透过的亮度',
    () =>
      b(27, 29, 107, 77, '#d5ebe5', ink) +
      b(34, 36, 93, 63, white, gray, 2) +
      p('M66 106V117H96V106M52 117H111', ink, 2) +
      arrow(143, 70, 176, 70, gray) +
      ellipse(207, 70, 20, 43, sky, blue) +
      l(207, 36, 207, 104, blue, 2) +
      arc(207, 70, 31, -42, 49, teal) +
      arrow(231, 90, 225, 97, teal) +
      arrow(249, 72, 270, 72, gray) +
      p('M278 72Q304 46 331 72Q304 98 278 72Z', ink, 1.4, white) +
      o(304, 72, 7, pale, teal) +
      guide(81, 139, '液晶屏') +
      guide(207, 139, '偏振片')
  )
  draw(
    'PS314a',
    '同种材料的两根圆丝等长，粗丝直径为细丝两倍',
    () =>
      rep(2, (i) => {
        const y = 42 + 65 * i,
          h = 13 * (i + 1)
        return (
          b(94, y - h / 2, 165, h, i ? warm : pale, i ? rust : teal, 0) +
          ellipse(259, y, 3 * (i + 1), h / 2, white, i ? rust : teal) +
          arrow(92, y, 39, y, ink) +
          arrow(268, y, 322, y, ink) +
          t(178, y - h * 0.5 - 8, i ? '直径 2d' : '直径 d', i ? rust : teal)
        )
      }),
    141
  )
  draw(
    'PS315a',
    '正面看肥皂膜和滑杆，膜的前后两面都拉动滑杆',
    () =>
      band(58, 32, 168, 84, sky) +
      p('M285 32H58V116H285', ink, 3) +
      b(221, 21, 10, 107, warm, rust, 1) +
      guide(139, 79, '肥皂膜', blue) +
      t(226, 146, '滑杆', rust) +
      p('M292 32H299V116H292', gray, 1.2) +
      t(327, 78, '0.10 m', ink, 13),
    157
  )
  const piston = (x, h, caption, hot = false, stop = false) =>
    g(
      x,
      0,
      band(-54, h, 108, 129 - h, hot ? warm : pale) +
        p('M-55 16V129H55V16', ink, 2.3) +
        b(-54, h - 10, 108, 10, '#c5d4d1', ink, 1) +
        (stop ? rep(2, (i) => b(i ? 42 : -54, h, 12, 9, white, ink, 1)) : '') +
        t(0, (129 + h) / 2 + (stop ? -4 : 5), caption, hot ? rust : teal)
    )
  draw(
    'PS316a',
    '同一密闭刚性容器中的理想气体从 27 摄氏度升至 127 摄氏度',
    () =>
      rep(
        2,
        (i) =>
          b(29 + i * 206, 32, 96, 79, i ? warm : pale, i ? rust : teal, 2) +
          t(77 + 206 * i, 78, i ? '127 ℃' : '27 ℃') +
          guide(77 + 206 * i, 134, i ? 'p₂' : 'p₁')
      ) + vector(140, 74, 220, 74, 'V 不变', ink)
  )
  draw(
    'PS316b',
    '气体压强增大而体积缩小，图示各自的比例',
    () =>
      piston(75, 41, 'p₀') +
      piston(285, 63, '2p₀', true) +
      t(75, 24, 'V₀') +
      t(285, 42, '0.75V₀') +
      vector(142, 78, 217, 78, 'T₂ / T₁ ？', gray),
    142
  )
  draw(
    'PS316c',
    '活塞上方受大气压力，下方封闭理想气体',
    () =>
      piston(163, 68, 'p ＝ ？') +
      t(163, 21, '大气 p₀', blue) +
      rep(3, (i) => arrow(133 + i * 30, 27, 133 + i * 30, 55, blue)) +
      p('M211 63H256', gray, 1) +
      guide(290, 68, '2 kg') +
      guide(279, 101, 'S＝20 cm²')
  )
  draw(
    'PS316d',
    '活塞下有支撑，缸内加热到活塞刚离开支撑',
    () =>
      piston(115, 65, '80 kPa', false, true) +
      guide(115, 118, '300 K') +
      p('M164 69H205V49H227', gray, 1.3) +
      guide(266, 53, '限位挡块') +
      lab(267, 104, '100 kPa 起动', 135, true)
  )
  draw(
    'PS321a',
    '两种能量传递，外界做功，气体对外放热',
    () =>
      b(130, 34, 97, 71, pale, teal) +
      t(178, 75, '气体') +
      vector(24, 71, 128, 71, '150 J', teal) +
      guide(78, 99, '外界做功') +
      vector(230, 71, 334, 71, '90 J', rust) +
      guide(282, 99, '放热'),
    135
  )
  draw(
    'PS321b',
    '等压过程的压强体积图，标出体积增加量',
    () =>
      grid(78, 29, 238, 88, 34, 22) +
      axis(78, 117, 316, 15, 'V', 'p') +
      t(42, 57, '200 kPa', ink, 13) +
      vector(127, 51, 274, 51, '等压膨胀') +
      o(127, 51, 3, white, ink) +
      dash(127, 51, 127, 117) +
      dash(274, 51, 274, 117) +
      dash(78, 51, 127, 51) +
      dim(127, 128, 274, '2 L'),
    158
  )
  draw(
    'PS322a',
    '循环热机与两个热源的能量交换及对外做功',
    () =>
      lab(69, 34, '高温热源', 100, true) +
      arrow(122, 34, 185, 59, rust) +
      t(158, 31, '800 J', rust) +
      b(188, 48, 72, 54, pale, teal) +
      t(224, 80, '热机') +
      lab(69, 115, '低温热源', 100) +
      arrow(185, 91, 122, 115, blue) +
      t(161, 129, '500 J', blue) +
      vector(261, 75, 337, 75, 'W ？')
  )
  draw(
    'PS323a',
    '封闭绝热房间内放置开门冰箱，只有电能经过房间边界',
    () =>
      b(121, 18, 209, 113, white, ink, 3) +
      t(272, 44, '绝热房间') +
      b(149, 35, 61, 84, pale, teal, 3) +
      b(156, 42, 47, 70, white, teal) +
      l(157, 69, 202, 69, teal) +
      l(157, 90, 202, 90, teal) +
      p('M210 36L244 58V130L210 118Z', teal, 1.4, pale) +
      arrow(32, 85, 148, 85, rust, 2.4) +
      guide(70, 61, '电能 100 J', rust) +
      t(288, 93, '空气', gray)
  )
})()
