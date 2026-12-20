'use strict'
;
// comparison-art.js
'use strict'
const comparisonArt = Object.create(null)
function pairedFigure(pair, i) {
  if (i === 2 || !comparisonArt[pair.id]) return ''
  return figureFrame(comparisonArt[pair.id](i), '放大' + pair.tasks[i].caption + '图示')
}
;(() => {
  const {
    ink,
    teal,
    gold,
    rust,
    gray,
    pale,
    warm,
    blue,
    sky,
    white,
    t,
    p,
    l,
    b,
    o,
    ellipse,
    rep,
    g,
    arrow,
    dim,
    lab,
    graph,
    pic,
    grid,
    wave,
    cup,
    drop,
    split,
    particle,
  } = plateKit
  const plot = (name, body, y = 'U', x = 'I') =>
    pic(
      name,
      grid(67, 15, 228, 84, 38, 21) +
        arrow(67, 99, 311, 99, gray) +
        arrow(67, 99, 67, 6, gray) +
        t(44, 17, y) +
        t(324, 104, x) +
        t(56, 114, 'O', gray, 13) +
        body,
      121
    )
  comparisonArt['P12-3'] = (i) =>
    i
      ? plot(
          '两张图上的截距。图Ⅰ的纵轴读数为 1.80 V，图Ⅱ的横轴读数为 0.40 A。',
          l(67, 17, 272.2, 99, teal, 2.6) +
            l(67, 21.56, 295, 99, rust, 2.6) +
            o(67, 17, 3, teal, teal) +
            t(54, 38, '1.80', teal, 13, 'end') +
            o(295, 99, 3, rust, rust) +
            t(295, 116, '0.40', rust) +
            t(135, 78, '图Ⅰ', teal) +
            t(226, 52, '图Ⅱ', rust),
          'U/V',
          'I/A'
        )
      : plot(
          '修正横坐标，在同一电压下横坐标增加 U 除以电压表内阻。',
          l(67, 30, 260, 99, ink, 2) +
            o(130, 52.5, 4, teal, teal) +
            arrow(138, 52.5, 209, 52.5, rust) +
            o(214, 52.5, 4, white, rust) +
            t(181, 37, '＋U/Rᵥ', rust, 15) +
            t(120, 75, 'I', ink) +
            t(236, 76, 'I＋U/Rᵥ', rust)
        )
  comparisonArt['P15-2'] = (i) =>
    i
      ? pic(
          '纵轴为线长 l，横轴为周期平方。画直线时没有要求经过原点。',
          grid(62, 12, 238, 91, 34, 22.75) +
            arrow(62, 84, 314, 84, gray) +
            arrow(62, 108, 62, 6, gray) +
            t(43, 15, 'l') +
            t(331, 90, 'T²') +
            t(48, 99, 'O', gray) +
            l(62, 103, 296, 13, teal, 2) +
            rep(5, (i) => o(127 + 39 * i, 78 - 15 * i, 4, white, teal, 2)) +
            l(62, 103, 35, 103, rust, 1.5, '3 3') +
            t(25, 109, '?', rust, 16),
          121
        )
      : pic(
          '悬点到球顶之间是线长 l。球顶到球心还隔着半径 r。',
          p('M89 14H245', ink, 3) +
            rep(15, (j) => l(96 + 10 * j, 14, 103 + 10 * j, 7, gray, 1)) +
            o(157, 14, 3, ink) +
            l(157, 14, 157, 73) +
            o(157, 93, 20, warm, rust, 2) +
            o(157, 93, 3, rust, rust) +
            l(157, 73, 157, 93, rust) +
            l(157, 73, 214, 73, gray, 1, '4 4') +
            l(157, 93, 214, 93, gray, 1, '4 4') +
            p('M210 14v59m-5 0h10', teal, 1.6) +
            l(210, 73, 210, 93, rust, 1.6) +
            t(226, 49, 'l', teal, 16) +
            t(226, 87, 'r', rust, 16) +
            t(118, 99, '球心', rust, 14, 'end') +
            t(135, 41, '悬点', teal, 14, 'end'),
          121
        )
})()
;
// contrasts-motion.js
;(() => {
  const {
    ink,
    teal,
    gold,
    rust,
    gray,
    pale,
    warm,
    blue,
    sky,
    white,
    t,
    p,
    l,
    b,
    o,
    ellipse,
    rep,
    g,
    arrow,
    dim,
    lab,
    graph,
    pic,
    grid,
    wave,
    cup,
    drop,
    split,
    particle,
    compare,
    flow,
  } = plateKit
  const A = comparisonArt
  const axes = (y, x, h = 97) =>
    arrow(48, h, 318, h, gray) +
    arrow(48, h, 48, 7, gray) +
    t(332, h + 5, x) +
    (y === 'v' ? t(44, 50, 'v/(m/s)', ink, 12, 'end') : t(24, 18, y)) +
    t(36, h + 15, 'O', gray, 13)
  A['P01-1'] = (i) =>
    i
      ? pic(
          '沿弯曲道路从甲地到乙地。道路长 7500 km，直线距离 2000 km。',
          p('M34 66 C72 -46 103 138 153 66 S220 8 237 55 S274 128 326 66', teal, 3) +
            l(34, 66, 326, 66, rust, 1.6, '5 4') +
            t(177, 92, '2,000 km', rust) +
            t(123, 20, '7,500 km', teal) +
            o(34, 66, 4) +
            o(326, 66, 4) +
            t(34, 90, '甲') +
            t(326, 45, '乙'),
          121
        )
      : pic(
          '哑铃由下向上移动 0.50 m 后放回。',
          rep(2, (j) =>
            g(
              158,
              j ? 94 : 28,
              b(-39, -3, 78, 6, gray, ink, 1) +
                rep(
                  2,
                  (k) =>
                    b(k ? 28 : -37, -15, 9, 30, j ? pale : warm, ink, 2) +
                    b(k ? 37 : -44, -10, 7, 20, ink, ink, 1)
                )
            )
          ) +
            arrow(94, 94, 94, 28, teal) +
            arrow(222, 28, 222, 94, rust) +
            t(55, 67, '0.50 m') +
            t(284, 66, '× 10 组', teal),
          121
        )
  A['P01-2'] = (i) =>
    pic(
      i ? '时间 t 对树编号 N 的折线，先陡后缓。' : '位置 x 对时间 t 的折线，先陡后缓。',
      grid(48, 13, 244, 84, 61, 21) +
        axes(i ? 't' : 'x', i ? 'N' : 't') +
        p('M48 97 170 34 292 13', i ? rust : teal, 2.6) +
        l(170, 34, 170, 97, gray, 1.2, '3 3') +
        rep(5, (k) =>
          o(48 + 61 * k, 97 - 31.5 * Math.min(k, 2) - 10.5 * Math.max(0, k - 2), 3, white, i ? rust : teal)
        ) +
        t(170, 114, i ? '2' : '10') +
        t(292, 114, i ? '4' : '20') +
        t(134, 24, '前段', teal) +
        t(241, 49, '后段', rust),
      121
    )
  A['P02-1'] = (i) =>
    pic(
      i ? '速度起止均为零，在 2 秒时达峰。' : '速度从 60 线性减至 50 米每秒。',
      axes('v', 't/s') +
        (i
          ? p('M48 97L168 24L288 97Z', teal, 2, pale) +
            l(168, 24, 168, 97, gray, 1.4, '4 4') +
            t(168, 17, 'vₘ', rust) +
            t(168, 114, '2') +
            t(288, 114, '4')
          : p('M48 19L288 32V97H48Z', teal, 2, pale) +
            t(30, 24, '60', ink, 13) +
            t(288, 24, '50') +
            t(288, 114, '200') +
            t(169, 67, '匀减速', teal)),
      121
    )
  A['P02-2'] = (i) =>
    pic(
      i ? '从 30 米每秒开始制动，2 秒时仍在制动。' : '速度降到零后保持静止。',
      axes('v', 't/s') +
        (i
          ? p('M48 97V19L208 71V97Z', 'none', 0, pale) +
            l(48, 19, 272, 91, teal, 2.5) +
            l(208, 71, 208, 97, rust, 1.4, '3 3') +
            t(208, 58, '?', rust, 17) +
            t(24, 24, '30') +
            t(226, 25, 'F＝2×10⁴ N', rust)
          : p('M48 97V19L208 97Z', 'none', 0, pale) +
            p('M48 19L208 97H288', teal, 2.5) +
            t(24, 24, '10') +
            t(249, 71, '停车', rust) +
            t(288, 114, '3')) +
        t(208, 114, '2'),
      121
    )
  A['P02-3'] = (i) =>
    i
      ? pic(
          '原子团竖直上升后又回落。',
          l(162, 18, 162, 110, gray, 1, '4 4') +
            rep(3, (k) =>
              g(
                162,
                20 + 21 * k * k,
                rep(7, (a) =>
                  o(
                    Math.cos(a * 0.9) * 8,
                    Math.sin(a * 0.9) * 8,
                    2,
                    k === 0 ? warm : pale,
                    k === 0 ? rust : teal
                  )
                )
              )
            ) +
            arrow(123, 98, 123, 43) +
            t(93, 75, '上行', teal) +
            arrow(202, 43, 202, 98, rust) +
            t(235, 75, '下行', rust) +
            t(222, 24, '最高点', rust),
          121
        )
      : pic(
          '一块石头单独下落，另两块从同一高度绑在一起下落。',
          l(46, 18, 312, 18, gray, 1, '4 4') +
            o(92, 37, 18, pale, teal) +
            o(234, 37, 18, pale, teal) +
            o(268, 37, 16, warm, rust) +
            b(214, 33, 73, 8, gold, ink, 3) +
            rep(2, (j) => arrow(92 + 159 * j, 61, 92 + 159 * j, 92, gray)) +
            t(92, 112, '单独') +
            t(251, 112, '绑成整体'),
          121
        )
})()
;(() => {
  const {
    ink,
    teal,
    gold,
    rust,
    gray,
    pale,
    warm,
    blue,
    sky,
    white,
    t,
    p,
    l,
    b,
    o,
    ellipse,
    rep,
    g,
    arrow,
    dim,
    lab,
    graph,
    pic,
    grid,
    wave,
    cup,
    drop,
    split,
    particle,
    compare,
    flow,
  } = plateKit
  const A = comparisonArt
  const floor = (x, y, w) =>
    p(`M${x} ${y}h${w}`, ink, 2) +
    rep(Math.floor(w / 12), (j) => l(x + 12 * j + 5, y + 1, x + 12 * j - 1, y + 7, gray, 1))
  A['P03-1'] = (i) => {
    const {
      label,
      tag,
      curve,
      tile,
      f,
      crisp,
      chip,
      r,
      ink,
      ivory,
      ice,
      mint,
      teal,
      rust,
      edge,
      light,
      white,
      gray,
      orange,
      warm,
      sub,
      rep,
      p,
      l,
      arrow,
      g,
      pier,
    } = islandInk
    const { coast, rail } = inkMachines
    if (i) {
      const z = (16 * Math.PI) / 180,
        cy = (x) => 86 + (x - 175) * Math.tan(z)
      // Contact is on the track. Force and tangent directions are orthogonal.
      return fieldPlate(
        '钢架雪车沿斜面下滑。支持力由接触处出发，垂直斜面。',
        coast(143) +
          f('M0 ' + cy(0) + 'L360 ' + cy(360) + 'V144H0Z', '#d0e8e7') +
          l(0, cy(0), 360, cy(360), edge, 2) +
          l(0, cy(0) + 4, 360, cy(360) + 4, white, 3) +
          rep(6, (j) =>
            l(30 + j * 47, cy(30 + j * 47) + 9, 47 + j * 47, cy(47 + j * 47) + 9, '#87bec4', 1.75)
          ) +
          g(
            175,
            86,
            p('M-39 -1H41L46 -6M-28 -1V-9M26 -1V-9', ink, 3) +
              crisp(
                p('M-50 -8H46L49 -13H-55Z', ink, 1.6, '#3c8188') +
                  p('M-52 -13L-59 -21L-54 -23L-30 -19L-14 -24H13L30 -17V-13Z', ink, 1.4, orange) +
                  r(-28, -19, 24, 4, ivory) +
                  chip(21, -32, 23, 20, ink, 5) +
                  chip(22, -31, 21, 17, white, 4) +
                  r(31, -25, 14, 7, edge) +
                  r(35, -24, 9, 2, '#9acdcd') +
                  r(-59, -24, 7, 8, ink)
              ),
            16
          ) +
          arrow(175, 86, 175 + 64 * Math.sin(z), 86 - 64 * Math.cos(z), rust, 2.65) +
          label(201, 19, '支持力', rust) +
          arrow(233, 76, 309, 76 + 76 * Math.tan(z), teal, 2.6) +
          label(288, 77, '下滑', teal),
        144
      )
    }
    const skater = (x, hot = false) =>
      g(
        x,
        117,
        p('M-39 -3H-10M-1 -3H30', edge, 2) +
          p('M-31 -4L-27 -15L0 -31L18 -19L9 -8', ink, 8) +
          p('M-31 -6L-27 -15L0 -31L18 -19L9 -8', hot ? rust : teal, 4) +
          p('M-3 -30L16 -54L31 -53L22 -43L7 -24Z', ink, 2, hot ? orange : teal) +
          p('M21 -48L37 -40L66 -40', ink, 7) +
          p('M21 -48L37 -40L65 -40', hot ? orange : teal, 4) +
          crisp(
            chip(16, -77, 26, 23, ink, 5) +
              chip(18, -75, 23, 19, hot ? orange : mint, 5) +
              r(30, -66, 13, 7, ink) +
              r(32, -65, 10, 2, ice) +
              r(20, -73, 8, 2, ivory) +
              r(-35, -9, 17, 6, ink) +
              r(6, -10, 16, 7, ink)
          )
      )
    return fieldPlate(
      '短道速滑接力，后方运动员甲向前推乙，接触部位为甲的手和乙的背部',
      r(0, 118, 360, 22, ice) +
        l(0, 118, 360, 118, '#6695ab', 2) +
        skater(122) +
        skater(184, true) +
        label(99, 54, '甲', teal, 16) +
        label(250, 52, '乙', rust, 16) +
        arrow(238, 24, 300, 24, teal, 2.5) +
        sub(270, 50 + 47, '前进方向', ink),
      140
    )
  }
  A['P03-2'] = (i) =>
    i
      ? pic(
          '墨条相对砚台向左滑动，砚台保持静止。',
          floor(37, 94, 286) +
            b(93, 69, 174, 25, pale, teal, 9) +
            b(104, 66, 152, 6, teal, teal, 3) +
            g(164, 66, b(-8, -55, 16, 53, ink, ink, 2), 20) +
            t(183, 87, '砚台', teal) +
            arrow(151, 28, 83, 28, rust) +
            t(118, 20, '研磨', rust) +
            t(220, 32, '墨条'),
          121
        )
      : pic(
          '钢管斜靠在地面，上端悬挂的绳子竖直。',
          floor(46, 100, 272) +
            l(222, 11, 285, 11, ink, 3) +
            l(254, 11, 254, 44, teal, 2) +
            g(110, 95, b(0, -5, 153, 10, warm, rust, 4), -20) +
            t(279, 35, '绳', teal) +
            t(174, 46, '钢管', rust) +
            t(76, 88, '粗糙面', gray),
          121
        )
  A['P03-3'] = (i) =>
    i
      ? pic(
          '水平风力向右，重力竖直向下。',
          floor(60, 77, 240) +
            p('M139 77L118 50L155 22L205 18L234 43L221 77Z', ink, 1.8, pale) +
            arrow(40, 47, 110, 47, teal, 2.5) +
            t(74, 36, '75 N', teal) +
            o(175, 47, 3) +
            arrow(175, 47, 175, 110, rust, 2.5) +
            t(209, 109, '100 N', rust),
          121
        )
      : pic(
          '两股绳对称悬吊钢管，各自与中线成 60 度角。',
          p('M61 82L180 13L299 82', teal, 2) +
            b(30, 82, 300, 18, pale, ink, 4) +
            l(180, 13, 180, 76, gray, 1, '4 3') +
            p('M149 31Q159 48 180 49Q201 48 211 31', rust, 1.2) +
            t(148, 61, '60°', rust) +
            t(212, 61, '60°', rust) +
            o(180, 13, 4) +
            t(180, 96, '100 N'),
          121
        )
  A['P04-1'] = (i) =>
    i
      ? pic(
          '撤去动力后列车向右滑行，阻力向左。',
          floor(31, 87, 299) +
            p('M95 40H198Q228 43 267 75Q272 82 264 82H95Z', ink, 2, pale) +
            p('M205 46L221 59H237Q215 46 205 46', teal, 1.4, teal) +
            rep(4, (j) => b(104 + 24 * j, 48, 15, 10, sky, teal, 2)) +
            arrow(93, 61, 31, 61, rust) +
            t(63, 49, '阻力', rust) +
            arrow(207, 25, 278, 25) +
            t(295, 30, 'v', teal),
          121
        )
      : pic(
          '火箭推力向上，重力向下。',
          p('M154 25L166 7L178 25V83H154Z', ink, 1.8, pale) +
            b(146, 51, 8, 34, sky, teal) +
            b(178, 51, 8, 34, sky, teal) +
            o(166, 32, 6, white, teal) +
            p('M158 87L166 111L174 87', rust, 1.6, gold) +
            arrow(124, 71, 124, 10, teal, 2.5) +
            t(72, 33, '推力 F', teal) +
            arrow(207, 50, 207, 101, rust, 2.5) +
            t(254, 84, '重力 mg', rust),
          121
        )
  A['P04-2'] = (i) =>
    i
      ? pic(
          '伞下的返回舱下降，前后的速度箭头都向下，后一个更短。',
          p('M101 42C121 -4 195 -4 215 42Q196 32 177 42Q158 32 139 42Q120 32 101 42Z', rust, 2, warm) +
            p('M101 42L147 86L139 42M215 42L169 86L177 42', gray, 1.4) +
            p('M145 84H171L184 106H132Z', teal, 2, pale) +
            arrow(66, 20, 66, 90, teal, 2.5) +
            arrow(271, 20, 271, 55, teal, 2.5) +
            t(66, 111, '开伞前', teal) +
            t(271, 80, '减速中', teal),
          121
        )
      : pic(
          '秤在上行电梯内，向上的速度箭头越来越长。',
          b(122, 9, 100, 100, pale, ink, 2) +
            b(145, 94, 52, 9, white, ink, 3) +
            o(171, 33, 9, warm, rust) +
            p('M171 44V68L159 91M171 68L184 91M150 60L171 49L191 60', teal, 4) +
            arrow(74, 93, 74, 60) +
            t(74, 47, '起初', teal) +
            arrow(277, 93, 277, 18) +
            t(310, 49, '稍后', teal),
          121
        )
  A['P04-3'] = (i) => {
    const { ink, edge, gray, teal, orange, light, line, t, label, l, p, g, arc, arrow, layer } = islandInk
    const { belt, crate } = inkMachines
    const a = i ? -17 : 0,
      h = i ? 88 : 89
    const slope = Math.tan((a * Math.PI) / 180)
    const floor = h + 27
    return fieldPlate(
      i ? '倾斜传送带向右上方匀速运动，物块随带匀速。' : '水平传送带向右匀速运动，物块随带匀速。',
      g(
        180,
        h,
        belt(-110, 0, 110, 24) + crate(-20, 0, 57, 33, 'ochre') + arrow(26, -15, 100, -15, teal, 2.5),
        a
      ) +
        (i
          ? l(58, h + slope * (58 - 180) + 26, 312, h + slope * (58 - 180) + 26, gray, 1.4, '4 3') +
            arc(58, h + slope * (58 - 180) + 26, 86, -17, 0, edge, 1.5) +
            t(179, 138, 'θ', ink, 16)
          : '') +
        t(82, 28, i ? '匀速上行' : '水平匀速', ink) +
        label(242, i ? 38 : 62, '带速', teal),
      i ? 158 : 133
    )
  }
  A['P04-4'] = (i) =>
    pic(
      i ? '板向右压缩弹簧。' : '牵引力与地面摩擦力方向相反。',
      floor(38, 96, 277) +
        b(98, 72, 150, 22, pale, teal) +
        b(132, 37, 63, 34, warm, rust) +
        t(164, 59, 'm', rust) +
        arrow(122, 20, 202, 20) +
        t(229, 25, '共速', teal) +
        (i
          ? p('M248 83h6l4 -10 6 20 6 -20 6 20 6 -20 6 20 6 -20 6 10h9', teal) + l(309, 52, 309, 96, ink, 3)
          : arrow(249, 83, 322, 83, teal, 2) +
            arrow(97, 94, 24, 94, rust, 2) +
            t(283, 68, '牵引力', teal) +
            t(55, 78, '摩擦力', rust)),
      121
    )
})()
;(() => {
  const {
    ink,
    teal,
    gold,
    rust,
    gray,
    pale,
    warm,
    blue,
    sky,
    white,
    t,
    p,
    l,
    b,
    o,
    ellipse,
    rep,
    g,
    arrow,
    dim,
    lab,
    graph,
    pic,
    grid,
    wave,
    cup,
    drop,
    split,
    particle,
    compare,
    flow,
  } = plateKit
  const A = comparisonArt
  A['P05-1'] = (i) =>
    i
      ? pic(
          '两颗行星在太阳两侧，两者均沿逆时针方向公转。',
          o(173, 61, 27, 'none', gray) +
            o(173, 61, 52, 'none', gray) +
            o(173, 61, 11, gold, rust) +
            o(146, 61, 6, sky, blue) +
            o(225, 61, 5, warm, rust) +
            arrow(146, 67, 146, 107, blue) +
            arrow(225, 56, 225, 26, rust) +
            t(94, 61, '地球', blue) +
            t(272, 61, '火星', rust) +
            t(173, 23, '日', rust, 13),
          121
        )
      : pic(
          '桥架向东平移 8 米，小车相对桥架向北走 6 米。',
          grid(70, 12, 204, 84, 17, 14) +
            arrow(101, 96, 213, 96) +
            arrow(213, 96, 213, 12, rust) +
            l(101, 96, 213, 12, blue, 2, '5 4') +
            o(101, 96, 3) +
            o(213, 12, 3, warm, rust) +
            t(157, 114, '8 m', teal) +
            t(244, 59, '6 m', rust) +
            t(114, 40, '对地？', blue) +
            arrow(302, 60, 302, 21, gray) +
            t(323, 26, '北'),
          121
        )
  A['P05-2'] = (i) =>
    i
      ? pic(
          '甲落点的水平距离和落差为 1 米与 0.2 米，乙为 2 米与 0.8 米。',
          ellipse(50, 21, 30, 5, pale, teal) +
            o(58, 13, 5, teal) +
            l(58, 14, 314, 14, gray, 1, '4 4') +
            arrow(64, 14, 104, 14, blue, 2) +
            rep(2, (j) =>
              g(
                163 + 105 * j,
                35 + 63 * j,
                ellipse(0, 4, 25, 5, pale, teal) +
                  l(0, 0, 0, -21 - j * 63, rust, 1.2, '4 3') +
                  t(j ? 39 : 0, j ? 9 : 24, j ? '乙' : '甲', teal)
              )
            ) +
            t(293, 65, '0.8 m', rust),
          121
        )
      : pic(
          '同一击球点的俯视图，两条水平位移一长一短。',
          b(34, 14, 290, 92, pale, teal, 2) +
            l(182, 15, 182, 105, teal, 1, '3 3') +
            o(69, 61, 5) +
            arrow(69, 61, 281, 32) +
            arrow(69, 61, 227, 90, rust) +
            t(144, 32, '甲 12 m', teal) +
            t(138, 99, '乙 9 m', rust) +
            t(294, 94, '俯视', gray, 13),
          121
        )
  A['P05-3'] = (i) =>
    i
      ? pic(
          '同一出发点与落点，甲水平飞出，乙斜向上飞出。',
          p('M24 54H57V102H329', ink, 2) +
            p('M57 54Q182 54 307 102', teal, 2.2) +
            p('M57 54Q182 -30 307 102', rust, 2.2) +
            o(57, 54, 4) +
            o(307, 102, 3) +
            t(157, 89, '甲', teal) +
            t(226, 22, '乙', rust),
          121
        )
      : pic(
          '两个初速度矢量的竖直分量相同，水平分量不同。',
          l(50, 100, 309, 100, gray) +
            arrow(74, 100, 74, 21, blue) +
            arrow(74, 100, 173, 21, teal) +
            arrow(74, 100, 279, 21, rust) +
            l(74, 21, 279, 21, gray, 1, '4 3') +
            t(48, 66, 'vᵧ₀', blue) +
            t(176, 46, '甲', teal) +
            t(285, 49, '乙', rust),
          121
        )
  A['P06-1'] = (i) =>
    i
      ? pic(
          '两点固定在同一块手绢上，到中心距离不同。',
          g(
            177,
            61,
            b(-58, -38, 116, 76, pale, teal, 2) +
              o(0, 0, 3) +
              l(0, 0, 45, 0, rust, 1.7) +
              o(26, 0, 4, white, teal) +
              o(45, 0, 4, warm, rust),
            -18
          ) +
            t(82, 43, '近点 d', teal) +
            l(110, 46, 198, 53, teal, 1, '4 3') +
            t(270, 34, '远点 √3d', rust) +
            l(222, 46, 254, 39, rust, 1, '4 3'),
          121
        )
      : pic(
          '外啮合的两个齿轮，节圆在切点接触。',
          o(124, 58, 45, pale, teal) +
            o(184, 58, 15, warm, rust) +
            rep(24, (j) => g(124, 58, b(42, -3, 5, 6, pale, teal, 1), j * 15 + 7.5)) +
            rep(8, (j) => g(184, 58, b(12, -3, 5, 6, warm, rust, 1), j * 45)) +
            o(124, 58, 3) +
            o(184, 58, 3, rust, rust) +
            l(124, 58, 184, 58) +
            t(143, 48, '3r', teal) +
            t(218, 46, 'r', rust) +
            l(177, 57, 211, 48, rust, 1, '4 3') +
            arrow(169, 76, 169, 94, gray) +
            t(211, 95, '接触点'),
          121
        )
  A['P06-2'] = (i) =>
    pic(
      i ? '球在圆弧顶点的内侧。' : '车在圆弧顶点的外侧。',
      p('M95 109 A85 85 0 0 1 265 109', ink, 2.2) +
        l(180, 24, 180, 109, gray, 1, '4 4') +
        o(180, 109, 3) +
        t(207, 114, '圆心', gray) +
        t(162, 75, 'R') +
        (i
          ? o(180, 35, 11, warm, rust) + arrow(198, 37, 252, 37, teal) + t(301, 40, '内侧', rust)
          : b(163, 7, 34, 11, pale, teal, 2) +
            o(172, 21, 3, ink) +
            o(188, 21, 3, ink) +
            arrow(204, 14, 261, 14, teal) +
            t(298, 21, '外侧', teal)),
      121
    )
  A['P07-1'] = (i) =>
    i
      ? pic(
          '钩码在月面静止，弹簧秤读数 W。',
          p('M53 111Q180 86 307 111', gray, 2) +
            l(182, 10, 182, 24) +
            l(157, 10, 207, 10, ink, 3) +
            b(162, 24, 40, 39, pale, teal) +
            t(182, 49, 'W', teal) +
            l(182, 63, 182, 73) +
            b(171, 73, 22, 18, warm, rust) +
            t(232, 88, '钩码', rust) +
            t(107, 96, '月面', gray),
          121
        )
      : pic(
          '探测器围绕行星作匀速圆周运动。',
          o(177, 60, 50, 'none', gray) +
            o(177, 60, 18, pale, teal) +
            t(177, 65, 'M') +
            l(195, 60, 227, 60, gray, 1.5, '4 4') +
            o(227, 60, 5, warm, rust) +
            t(207, 50, 'r') +
            t(262, 65, 'm', rust) +
            arrow(227, 48, 227, 17, teal) +
            t(97, 65, '周期 T'),
          121
        )
  A['P07-2'] = (i) =>
    i
      ? pic(
          '两圆轨道半径为 r 和 4r。',
          o(164, 60, 52, 'none', gray) +
            o(164, 60, 13, 'none', gray) +
            o(164, 60, 6, sky, blue) +
            o(177, 60, 3, teal, teal) +
            o(112, 60, 4, warm, rust) +
            t(193, 65, 'r', teal) +
            l(112, 60, 157, 60, gray, 1.6, '4 4') +
            t(137, 51, '4r', rust),
          121
        )
      : pic(
          '低轨道在点 P 处与一条转移椭圆相切。',
          ellipse(177, 62, 72, 54, 'none', teal) +
            o(129.38, 62, 24.38, 'none', gray) +
            o(129.38, 62, 8, sky, blue) +
            o(105, 62, 4, warm, rust) +
            t(83, 67, 'P', rust) +
            t(189, 67, '转移轨道', teal) +
            arrow(105, 53, 105, 18, teal),
          121
        )
})()
;(() => {
  const {
    ink,
    teal,
    gold,
    rust,
    gray,
    pale,
    warm,
    blue,
    sky,
    white,
    t,
    p,
    l,
    b,
    o,
    ellipse,
    rep,
    g,
    arrow,
    dim,
    lab,
    graph,
    pic,
    grid,
    wave,
    cup,
    drop,
    split,
    particle,
    compare,
    flow,
  } = plateKit
  const A = comparisonArt
  A['P08-1'] = (i) =>
    i
      ? pic(
          '箱子向上加速，起重绳也向上拉箱子。',
          l(122, 13, 235, 13, ink, 3) +
            l(180, 13, 180, 70) +
            b(142, 69, 76, 39, warm, rust) +
            t(180, 94, 'm', rust) +
            arrow(170, 67, 170, 23) +
            t(146, 39, 'F', teal) +
            arrow(245, 84, 245, 38, rust) +
            t(270, 58, 'a', rust) +
            arrow(115, 86, 115, 41) +
            t(93, 64, 'v', teal),
          121
        )
      : pic(
          '恒功率向右牵引，阻力向左。',
          l(42, 97, 317, 97) +
            b(125, 45, 88, 34, pale, teal) +
            o(143, 88, 9, sky, ink) +
            o(195, 88, 9, sky, ink) +
            t(169, 67, 'P 恒定', teal) +
            arrow(126, 62, 63, 62, rust) +
            arrow(213, 62, 290, 62, teal) +
            t(91, 49, '阻力', rust) +
            t(258, 49, '牵引力', teal) +
            arrow(140, 23, 206, 23, teal) +
            t(223, 27, 'v', teal),
          121
        )
  A['P08-2'] = (i) =>
    i
      ? pic(
          '沿粗糙斜坡从静止滑下，落差 5 米。',
          p('M72 28L237 99H315', ink, 2) +
            l(72, 28, 72, 99, teal, 1.5, '4 3') +
            l(72, 99, 237, 99, gray, 1.2, '4 3') +
            g(93, 36, b(-18, -19, 36, 18, warm, rust), 23.3) +
            t(44, 67, '5 m', teal) +
            arrow(240, 89, 303, 89, rust) +
            t(273, 75, '8 m/s', rust) +
            t(175, 29, '从静止开始'),
          121
        )
      : pic(
          '学生在水平列车内随座位加速。',
          b(46, 36, 252, 63, sky, ink, 6) +
            rep(4, (j) => b(59 + 62 * j, 45, 41, 34, white, gray, 3)) +
            p('M131 52V70H149', gray, 4) +
            o(138, 54, 4, warm, rust) +
            p('M138 60V66H150L154 76', teal, 4) +
            l(36, 106, 324, 106) +
            arrow(121, 26, 240, 26) +
            t(196, 19, '144 km/h', teal),
          121
        )
  A['P08-3'] = (i) =>
    i
      ? pic(
          '三个碎片在同一点飞出，初速率相同，方向不同。',
          l(43, 110, 327, 110, gray, 2) +
            o(138, 54, 5, ink) +
            rep(3, (j) => g(138, 54, arrow(6, 0, 65, 0, [teal, blue, rust][j]), j * 40 - 40)) +
            t(103, 59, 'v₀') +
            t(280, 60, '仅受重力', teal) +
            l(73, 54, 73, 110, gray, 1, '4 4') +
            t(55, 89, 'h', gray),
          121
        )
      : pic(
          '球在空气阻力作用下回到同一水平面。',
          b(29, 91, 302, 9, pale, teal) +
            p('M57 86C130 -18 200 -2 289 86', teal, 2, 'none', '4 4') +
            o(57, 85, 6, warm, rust) +
            o(289, 85, 6, warm, rust) +
            arrow(108, 54, 78, 82, rust) +
            arrow(249, 77, 215, 49, rust) +
            t(164, 69, '空气阻力', rust),
          121
        )
  A['P08-4'] = (i) => {
    const { crate, rail } = inkMachines
    const { ink, teal, edge, rust, gray, arrow, g, label, dash, p, l, t, sub } = islandInk
    if (i) {
      const z = (16 * Math.PI) / 180,
        x = (d) => 180 + d * Math.cos(z),
        y = (d) => 79 - d * Math.sin(z)
      return fieldPlate(
        '固定斜道上的一次往返，上滑和下滑均为 3 米，两方向摩擦力大小分别为 4 牛和 2 牛。',
        g(180, 79, rail(-145, 0, 145, 9) + crate(-107, 0, 41, 30, 'jade'), -16) +
          arrow(x(-72) - 4, y(-72) - 16, x(98) - 4, y(98) - 16, teal, 2.6) +
          arrow(x(98) + 7, y(98) + 26, x(-72) + 7, y(-72) + 26, rust, 2.6) +
          label(123, 32, '上滑 3 m', teal) +
          t(123, 51, '摩擦力 4 N', edge, 13) +
          label(256, 112, '下滑 3 m', rust) +
          t(256, 132, '摩擦力 2 N', edge, 13),
        148
      )
    }
    return fieldPlate(
      '地面参考系内块走了 5 米，板走了 3 米。从同一竖线起比较位移。',
      rail(31, 87, 277, 19) +
        crate(64, 87, 43, 33, 'clay') +
        dash(92, 39, 92, 128, gray) +
        arrow(92, 71, 312, 71, rust, 2.4) +
        arrow(92, 118, 224, 118, teal, 2.4) +
        label(202, 56, '块 5 m', rust) +
        label(272, 123, '板 3 m', teal) +
        t(180, 22, '同向滑动　摩擦力 4 N', ink),
      144
    )
  }
})()
;
// contrasts-fields.js
;(() => {
  const {
    ink,
    teal,
    gold,
    rust,
    gray,
    pale,
    warm,
    blue,
    sky,
    white,
    t,
    p,
    l,
    b,
    o,
    ellipse,
    rep,
    g,
    arrow,
    dim,
    lab,
    graph,
    pic,
    grid,
    wave,
    cup,
    drop,
    split,
    particle,
    compare,
    flow,
  } = plateKit
  const A = comparisonArt
  A['P09-1'] = (i) =>
    i
      ? pic(
          '初始电荷量分别是正 4、0、负 10 微库仑。乙先碰甲再碰丙。',
          rep(3, (j) =>
            g(
              72 + j * 108,
              60,
              o(0, 0, 25, [warm, pale, sky][j], [rust, teal, blue][j]) +
                t(0, 5, ['＋4', '0', '−10'][j]) +
                t(0, 49, ['甲', '乙', '丙'][j])
            )
          ) +
            arrow(145, 60, 110, 60, teal) +
            arrow(213, 60, 248, 60, rust) +
            t(125, 48, '①', teal) +
            t(231, 48, '②', rust) +
            t(315, 21, 'μC'),
          121
        )
      : pic(
          '正电球靠近验电器上端，二者没有碰到。',
          particle(119, 27, '+', 19) +
            arrow(144, 27, 181, 27, rust) +
            o(210, 27, 17, pale, ink) +
            l(210, 44, 210, 78, ink, 3) +
            b(195, 51, 30, 9, warm, rust) +
            p('M195 56H170V110H250V56H225', gray) +
            p('M191 100L210 78L229 100', teal, 3) +
            t(286, 97, '箔片', teal) +
            t(102, 70, '不接触', rust),
          121
        )
  A['P09-2'] = (i) =>
    i
      ? pic(
          '两个电荷沿着小球与电荷的连线向外移动，距离从 r 变为 2r。',
          p('M60 96L180 16L300 96', gray, 1.5, 'none', '4 4') +
            particle(180, 16, '+', 11) +
            rep(2, (j) =>
              g(
                180,
                16,
                particle(j ? 60 : -60, 40, '+', 10) +
                  o(j ? 120 : -120, 80, 10, white, gray) +
                  arrow(j ? 74 : -74, 49, j ? 105 : -105, 70, teal) +
                  t(j ? 91 : -91, 41, 'r', teal)
              )
            ) +
            t(183, 104, '虚线方向不变', gray, 13),
          121
        )
      : pic(
          '两块水平带电板之间有一静止的油滴，板距保持不变。',
          b(81, 15, 198, 9, warm, rust) +
            b(81, 96, 198, 9, sky, blue) +
            rep(5, (j) => arrow(104 + 38 * j, 33, 104 + 38 * j, 87, gray, 1.2)) +
            o(180, 58, 10, gold, rust) +
            t(59, 65, 'd') +
            p('M69 23V96m-5 0h10M64 23h10', gray) +
            t(312, 64, 'U→2U', rust),
          121
        )
  A['P09-3'] = (i) =>
    i
      ? pic(
          '等差等势线在 a 附近较密，在 b 附近稀疏。',
          rep(5, (j) =>
            g(
              [43, 81, 134, 218, 328][j],
              0,
              p('M0 9Q16 56 0 111', j === 0 ? teal : gray, 1.7) +
                t(0, 68, [8, 6, 4, 2, 0][j] + ' V', teal, 12, 'end')
            )
          ) +
            o(67, 30, 3, rust, rust) +
            t(67, 23, 'a', rust) +
            o(261, 30, 3, rust, rust) +
            t(261, 23, 'b', rust),
          121
        )
      : pic(
          'F 对 q 的两条直线，a 斜率是 b 的三倍。',
          grid(64, 14, 198, 84, 33, 14) +
            arrow(64, 98, 315, 98, gray) +
            arrow(64, 98, 64, 6, gray) +
            t(329, 103, 'q') +
            t(47, 22, 'F') +
            l(64, 98, 262, 14, teal, 2.2) +
            l(64, 98, 262, 70, rust, 2.2) +
            t(282, 20, 'a', teal) +
            t(282, 74, 'b', rust) +
            t(47, 111, 'O'),
          121
        )
  A['P10-1'] = (i) =>
    i
      ? pic(
          '电子从 6 伏的等势线 a 点移到 2 伏的等势线 b 点。',
          rep(
            3,
            (j) =>
              l(81 + 99 * j, 30, 81 + 99 * j, 109, gray, 1.5, '5 4') +
              t(81 + 99 * j, 20, [6, 4, 2][j] + ' V', teal)
          ) +
            particle(81, 66, '−', 10) +
            arrow(97, 66, 273, 66, blue) +
            o(279, 66, 4) +
            t(101, 92, 'a') +
            t(298, 92, 'b'),
          121
        )
      : pic(
          '两个端点在同一条曲线等势线上，连接它们的线段离开等势线。',
          ellipse(165, 60, 105, 50, pale, teal) +
            o(81, 30, 4) +
            o(249, 90, 4) +
            t(62, 30, 'A') +
            t(265, 102, 'B') +
            arrow(88, 32, 242, 87, rust, 2) +
            t(280, 26, '同一等势面', teal),
          121
        )
  A['P10-2'] = (i) =>
    i
      ? pic(
          '两只相同的电容器，上板相连、下板相连，中间开关即将闭合。',
          p('M83 51V20H158M202 20H277V51M83 69V98H277V69') +
            rep(
              2,
              (j) =>
                l(49 + j * 194, 51, 117 + j * 194, 51, teal, 4) +
                l(49 + j * 194, 69, 117 + j * 194, 69, teal, 4) +
                t(136 + j * 194, 66, 'C', teal)
            ) +
            l(158, 20, 196, 8, rust, 2) +
            o(158, 20, 3) +
            o(202, 20, 3) +
            t(46, 39, '＋', rust) +
            t(46, 92, '−', blue) +
            t(180, 84, '初始', gray, 13) +
            t(64, 65, 'U', rust) +
            t(256, 65, '0', gray),
          121
        )
      : pic(
          '恒压源接在两个平行极板之间，材料充满板间。',
          p('M77 52V22H221V34M77 68V101H221V87') +
            l(59, 52, 95, 52, ink, 1.8) +
            l(67, 68, 87, 68, ink, 4) +
            t(34, 63, 'U', teal) +
            b(143, 35, 155, 51, pale, teal, 0) +
            l(138, 34, 303, 34, ink, 4) +
            l(138, 87, 303, 87, ink, 4) +
            t(220, 66, '绝缘材料', teal) +
            p('M315 35v51m-6 0h12M309 35h12', gray) +
            t(339, 66, 'd'),
          121
        )
  A['P10-3'] = (i) =>
    i
      ? pic(
          '水平射入，竖直电场使带正电离子向下偏转。',
          l(92, 20, 292, 20, ink, 4) +
            l(92, 105, 292, 105, ink, 4) +
            rep(6, (j) => arrow(106 + 34 * j, 29, 106 + 34 * j, 97, gray, 1.1)) +
            particle(52, 50, '+', 10) +
            arrow(64, 50, 90, 50, teal) +
            t(75, 40, 'v₀', teal) +
            p('M92 50Q192 50 292 88', rust, 2.5) +
            p('M292 50H322V88H292', blue, 1.4, 'none', '3 3') +
            t(336, 74, 'y', blue),
          121
        )
      : pic(
          '从静止开始，带正电离子沿电场方向加速。',
          l(77, 22, 77, 91, ink, 4) +
            l(276, 22, 276, 91, ink, 4) +
            rep(3, (j) => arrow(92, 30 + j * 27, 261, 30 + j * 27, gray, 1.2)) +
            particle(97, 57, '+', 10) +
            t(177, 18, '电压 U 固定', teal) +
            dim(77, 97, 276, '加速区') +
            arrow(238, 57, 314, 57, rust, 2.3) +
            t(322, 44, 'v', rust),
          121
        )
})()
;(() => {
  const {
    ink,
    teal,
    gold,
    rust,
    gray,
    pale,
    warm,
    blue,
    sky,
    white,
    t,
    p,
    l,
    b,
    o,
    ellipse,
    rep,
    g,
    arrow,
    dim,
    lab,
    graph,
    pic,
    grid,
    wave,
    cup,
    drop,
    split,
    particle,
    compare,
    flow,
  } = plateKit
  const A = comparisonArt
  A['P11-1'] = (i) =>
    i
      ? pic(
          '长度和宽度相同，厚度不同，电流均沿长边。',
          rep(2, (j) =>
            g(
              180,
              j ? 86 : 32,
              p(`M-77 0h140v${j ? 8 : 16}h-140Z`, teal, 1.4, pale) +
                p(`M63 0L88 -14v${j ? 8 : 16}l-25 14Z`, teal, 1.4, sky) +
                p('M-77 0L-52 -14H88L63 0Z', teal, 1.4, pale) +
                arrow(-60, -7, 46, -7) +
                t(-109, 6, j ? '乙' : '甲', teal) +
                t(131, 9, j ? 'R' : 'R/2', rust)
            )
          ),
          121
        )
      : pic(
          '两支铅笔芯等长，圆截面直径之比为 1 比 2。',
          rep(2, (j) =>
            g(
              178,
              j ? 86 : 29,
              b(-86, j ? -21 : -10.5, 172, j ? 42 : 21, pale, 'none', 0) +
                rep(2, (k) =>
                  l(-86, (k ? 1 : -1) * (j ? 21 : 10.5), 86, (k ? 1 : -1) * (j ? 21 : 10.5), teal)
                ) +
                ellipse(-86, 0, j ? 8 : 4, j ? 21 : 10.5, pale, teal) +
                ellipse(86, 0, j ? 8 : 4, j ? 21 : 10.5, warm, rust) +
                l(86, j ? -21 : -10.5, 86, j ? 21 : 10.5, rust) +
                t(116, 5, j ? '2d' : 'd', rust) +
                arrow(-50, 0, 48, 0)
            )
          ),
          121
        )
  const meter = (x, y, m) => o(x, y, 16, white, ink) + t(x, y + 5, m)
  const resistor = (x, y, name) => b(x - 25, y - 10, 50, 20, pale, teal, 1) + t(x, y + 5, name, teal)
  const ends = () => o(47, 62, 4, white) + o(313, 62, 4, white)
  A['P11-2'] = (i) =>
    i
      ? pic(
          '电流表的量程目标为 1 毫安，已知表头参数，确定电阻连接方法。',
          l(120, 49, 237, 49) +
            meter(180, 49, 'G') +
            t(180, 89, '50 μA　·　190 Ω') +
            t(180, 111, '目标 1 mA', rust) +
            arrow(45, 49, 108, 49, teal) +
            arrow(251, 49, 314, 49, teal),
          121
        )
      : pic(
          '电压表的量程目标为 1 伏，已知表头参数，确定电阻连接方法。',
          l(120, 49, 237, 49) +
            meter(180, 49, 'G') +
            t(180, 89, '500 μA　·　200 Ω') +
            t(180, 111, '目标 1 V', rust) +
            o(66, 49, 5, white, teal) +
            o(289, 49, 5, white, rust) +
            l(66, 49, 114, 49, gray, 1.5, '4 4') +
            l(243, 49, 289, 49, gray, 1.5, '4 4') +
            t(67, 37, '＋', teal) +
            t(289, 37, '−', rust),
          121
        )
  A['P11-3'] = (i) =>
    pic(
      i ? '电压表跨接电流表与电阻的串联部分。' : '电流表在分流点之前，电压表跨在电阻两端。',
      l(47, 62, 313, 62) +
        ends() +
        p(`M${i ? 78 : 158} 62V99H276V62`, blue) +
        o(i ? 78 : 158, 62, 3) +
        o(276, 62, 3) +
        meter(i ? 177 : 217, 99, 'V') +
        meter(115, 62, 'A') +
        resistor(217, 62, 'Rₓ') +
        arrow(56, 26, 132, 26) +
        t(149, 32, 'I', teal),
      121
    )
  A['P12-1'] = (i) =>
    i
      ? pic(
          '电动机一边向水泵输出机械功，一边发热。',
          lab(60, 63, '100 V · 5 A', 101) +
            arrow(113, 63, 143, 63) +
            o(171, 63, 25, pale, teal) +
            t(171, 69, 'M', teal, 19) +
            p('M197 63H228V31M228 63V95', gray) +
            arrow(228, 31, 248, 31) +
            arrow(228, 95, 248, 95, rust) +
            lab(301, 31, '水泵', 95) +
            lab(301, 95, '发热', 95, true),
          121
        )
      : pic(
          '电池容量 200 安时，电压 48 伏，连接一只 60 瓦的灯。',
          b(48, 34, 115, 54, pale, teal) +
            b(163, 50, 6, 21, teal, teal) +
            t(106, 54, '48 V', teal) +
            t(106, 74, '200 A·h', teal) +
            arrow(177, 61, 223, 61) +
            o(261, 56, 23, warm, rust) +
            p('M247 41L275 71M247 71L275 41', rust) +
            t(261, 102, '60 W', rust),
          121
        )
  const cell = (x, y) =>
    l(x - 5, y - 16, x - 5, y + 16, teal, 2) +
    l(x + 5, y - 9, x + 5, y + 9, ink, 4) +
    t(x - 16, y - 10, '＋', teal, 12)
  A['P12-2'] = (i) =>
    i
      ? pic(
          '一个电池组与两个电池组串联的电流分别为 1.0 和 1.5 安。',
          rep(2, (j) =>
            g(
              89 + 182 * j,
              0,
              p(`M-16 34H-61V89H61V34H${j ? 31 : -6}`) +
                cell(-11, 34) +
                (j ? l(-6, 34, 21, 34) + cell(26, 34) : '') +
                resistor(0, 89, '10 Ω') +
                t(0, 68, j ? '1.5 A' : '1.0 A', rust)
            )
          ),
          121
        )
      : pic(
          '开路电压 1.50 伏，接 10 欧姆负载后端电压变为 1.20 伏。',
          rep(2, (j) =>
            g(
              89 + 182 * j,
              0,
              p('M-5 32H-57V65H57V32H5') +
                cell(0, 32) +
                meter(0, 65, 'V') +
                (j
                  ? p('M-57 65V104H57V65') + o(-57, 65, 3) + o(57, 65, 3) + resistor(0, 104, '10 Ω')
                  : t(0, 108, '开路', gray)) +
                t(32, 55, j ? '1.20' : '1.50', rust, 12)
            )
          ),
          121
        )
  A['P13-1'] = (i) =>
    i
      ? pic(
          '转轴穿过圆心并平行直径。初始环面与磁场垂直，转过 90 度后环面平行磁场。',
          rep(2, (k) =>
            g(
              96 + 170 * k,
              0,
              rep(5, (j) => arrow(-64, 24 + 16 * j, 62, 24 + 16 * j, gray, 1.2)) +
                (k ? ellipse(0, 55, 52, 15, 'none', teal) : ellipse(0, 55, 11, 44, 'none', teal)) +
                o(0, 55, 3, rust, rust) +
                t(0, 115, k ? '转过 90°' : '初始', teal)
            )
          ),
          121
        )
      : pic(
          '垂直纸面的恒定磁场，圆环在纸面内平移。',
          rep(18, (j) =>
            g(45 + (j % 6) * 52, 22 + Math.floor(j / 6) * 37, p('M-5 -5L5 5M5 -5L-5 5', gray, 1.6))
          ) +
            o(123, 60, 41, 'none', teal, 2) +
            arrow(178, 43, 290, 43, rust) +
            t(211, 35, 'v', rust),
          121
        )
  A['P13-2'] = (i) =>
    i
      ? pic(
          '单个光子被吸收，引起原子核跃迁，能级差 1.3 乘 10 的负十八次方焦耳。',
          l(174, 94, 322, 94, ink, 2) +
            l(174, 26, 322, 26, ink, 2) +
            arrow(205, 92, 205, 29, rust) +
            t(268, 65, '1.3×10⁻¹⁸ J', rust) +
            wave(25, 60, 114, 28.5, 12) +
            arrow(139, 60, 174, 60) +
            t(85, 32, 'hν', teal),
          121
        )
      : pic(
          '同一空间尺度内，波长 3 厘米与 3 毫米。',
          wave(45, 32, 207, 207, 18) +
            wave(45, 88, 207, 20.7, 17, rust) +
            t(299, 37, '3 cm', teal) +
            t(299, 93, '3 mm', rust),
          121
        )
})()
;(() => {
  const {
    ink,
    teal,
    gold,
    rust,
    gray,
    pale,
    warm,
    blue,
    sky,
    white,
    t,
    p,
    l,
    b,
    o,
    ellipse,
    rep,
    g,
    arrow,
    dim,
    lab,
    graph,
    pic,
    grid,
    wave,
    cup,
    drop,
    split,
    particle,
    compare,
    flow,
  } = plateKit
  const A = comparisonArt
  const crosses = (x, y, n, m, step = 30) =>
    rep(n * m, (j) =>
      g(x + (j % n) * step, y + Math.floor(j / n) * step, p('M-4 -4L4 4M4 -4L-4 4', gray, 1.35))
    )
  A['P17-1'] = (i) =>
    i
      ? pic(
          '在同样的空气中，从两种折射率不同的液体向界面入射。',
          rep(2, (j) =>
            g(
              95 + 170 * j,
              0,
              b(-76, 51, 152, 59, j ? sky : pale, 'none', 0) +
                l(-76, 51, 76, 51, gray) +
                l(0, 24, 0, 107, gray, 1.2, '4 3') +
                arrow(-48, 95, 0, 51, j ? blue : teal) +
                t(39, 87, j ? '液体乙' : '液体甲') +
                t(4, 18, '空气', gray)
            )
          ),
          121
        )
      : pic(
          '光斜穿平行的树脂砖，两条法线平行。',
          b(37, 33, 286, 55, sky, blue, 1) +
            l(136, 11, 136, 105, gray, 1.2, '4 3') +
            l(168, 11, 168, 111, gray, 1.2, '4 3') +
            arrow(71, 7, 136, 33) +
            arrow(136, 33, 168, 88) +
            t(248, 66, '树脂', blue) +
            t(213, 110, '？', rust, 17) +
            t(279, 20, '空气', gray),
          121
        )
  A['P17-2'] = (i) =>
    i
      ? pic(
          '两片偏振片都置于双缝之前。',
          arrow(37, 63, 296, 63, gold, 2) +
            rep(2, (j) =>
              g(
                86 + 65 * j,
                63,
                ellipse(0, 0, 14, 32, j ? warm : pale, j ? rust : teal) +
                  l(j ? -7 : 0, -24, j ? 7 : 0, 24, j ? rust : teal, 2)
              )
            ) +
            p('M225 24V46M225 55V71M225 80V98', ink, 5) +
            l(304, 24, 304, 98, ink, 4) +
            t(118, 114, '偏振片') +
            t(224, 114, '双缝') +
            t(304, 114, '屏'),
          121
        )
      : pic(
          '双缝间距 d，双缝到屏距离 L。',
          p('M86 10V30M86 40V64M86 74V91', ink, 5) +
            l(284, 10, 284, 91, ink, 5) +
            rep(2, (j) => rep(5, (k) => l(86, 35 + j * 34, 284, 15 + 18 * k, j ? rust : teal, 1))) +
            p('M65 35V69m-4 0h8M61 35h8', gray, 1.4) +
            t(49, 56, 'd') +
            dim(86, 96, 284, 'L'),
          121
        )
  A['P18-1'] = (i) =>
    i
      ? pic(
          '安培力随电流变化的正比例图线。',
          grid(65, 15, 216, 81, 36, 27) +
            arrow(65, 96, 310, 96, gray) +
            arrow(65, 96, 65, 9, gray) +
            t(48, 20, 'F') +
            t(322, 102, 'I') +
            t(51, 109, 'O') +
            l(65, 96, 281, 15, teal, 2.5) +
            t(137, 33, 'L 不变', teal),
          121
        )
      : pic(
          'ab 竖直向上，bc 水平向右，与磁场平行。',
          rep(4, (j) => arrow(48, 18 + j * 28, 310, 18 + j * 28, gray, 1.3)) +
            p('M145 106V22H187', teal, 4) +
            arrow(145, 85, 145, 58, teal, 3) +
            arrow(157, 22, 186, 22, teal, 2.6) +
            t(120, 114, 'a', teal) +
            t(125, 35, 'b', teal) +
            t(203, 34, 'c', teal) +
            t(167, 66, '2l', rust) +
            t(166, 17, 'l', rust) +
            t(329, 52, 'B', gray),
          121
        )
  A['P18-2'] = (i) =>
    pic(
      i ? '电子以竖直向下的速度进入向里的磁场。' : '正电小球竖直向下进入向里的磁场。',
      crosses(56, 57, 8, 3, 32) +
        particle(168, 20, i ? '−' : '+', 13) +
        arrow(168, 34, 168, 79, i ? blue : rust, 2.4) +
        t(194, 48, 'v') +
        t(269, 21, 'B 向里', gray),
      126
    )
  A['P18-3'] = (i) =>
    pic(
      i ? '同一电压加速后，离子进入匀强磁场。' : '同速离子进入匀强磁场。',
      crosses(179, 16, 6, 4) +
        l(159, 10, 159, 112, gray, 1, '4 3') +
        rep(2, (j) =>
          g(
            0,
            j ? 78 : 36,
            particle(92, 0, '+', 11) +
              arrow(109, 0, 161, 0, j ? rust : teal) +
              t(51, 5, i ? (j ? '¹³C' : '¹²C') : j ? '²⁰Ne' : '²²Ne', j ? rust : teal)
          )
        ) +
        t(93, 115, i ? '同加速电压' : '同速入场', gray, 13),
      124
    )
  A['P19-1'] = (i) =>
    i
      ? pic(
          '线圈由小变大，磁场方向垂直纸面向里。',
          crosses(46, 19, 9, 3, 33) +
            ellipse(178, 54, 70, 39, 'none', teal) +
            p('M69 54A109 48 0 1 0 287 54A109 48 0 1 0 69 54', rust, 2, 'none', '5 4') +
            arrow(251, 54, 283, 54, rust) +
            t(179, 117, '每匝面积增加 S', rust),
          124
        )
      : pic(
          '方形回路的中央圆盘内才有磁场，框外及圆外没有。',
          b(129, 11, 99, 99, white, ink, 1) +
            o(178.5, 60.5, 33, pale, teal) +
            crosses(161, 43, 3, 3, 17.5) +
            l(178, 60, 211, 60, rust, 1.5) +
            t(201, 55, 'r', rust) +
            p('M113 11V110m-4 0h8M109 11h8', gray, 1.2) +
            t(92, 65, '3r') +
            t(276, 65, 'B 增大', teal),
          121
        )
  A['P19-2'] = (i) =>
    pic(
      i ? '金属棒在磁场中向右运动，两端开路。' : '一根长于轨距的金属棒与两条导轨接触，导轨左端相连。',
      crosses(94, 18, 6, 4, 27) +
        (i
          ? ''
          : p('M267 28H76V93H267', ink, 2.2) +
            p('M60 28V93m-4 0h8M56 28h8', gray, 1.2) +
            t(34, 65, '0.5 m')) +
        b(189, 9, 9, 103, warm, rust, 1) +
        arrow(200, 60, 287, 60, rust, 2) +
        t(300, 65, 'v', rust),
      121
    )
  const coil = (x, y) => g(x, y, p('M-42 0H-30' + 'a7.5 12 0 0 1 15 0'.repeat(4) + 'H42', teal, 2.6))
  A['P19-3'] = (i) =>
    i
      ? pic(
          '原线圈对着副线圈，用共同的铁芯传递磁通变化。',
          b(50, 43, 258, 20, sky, gray, 1) +
            rep(2, (j) =>
              g(
                107 + 146 * j,
                53,
                rep(5, (k) => ellipse(-32 + 16 * k, 0, 6, 20, 'none', teal)) +
                  p('M-32 20V44H32V20', ink) +
                  (j
                    ? o(0, 44, 14, white) + t(0, 49, 'G')
                    : l(-29, 44, 18, 44, white, 5) +
                      l(-25, 34, -25, 54, teal, 2) +
                      l(-16, 38, -16, 50, ink, 4) +
                      l(-30, 44, -25, 44) +
                      l(-16, 44, -8, 44) +
                      l(-8, 44, 14, 30, ink) +
                      o(18, 44, 3) +
                      o(-8, 44, 2)) +
                  t(0, -30, j ? '副线圈' : '原线圈')
              )
            ),
          121
        )
      : pic(
          '电源断开后，灯和线圈仍构成闭合回路。',
          p('M138 41H91V94H269V41H222') +
            coil(180, 41) +
            o(180, 94, 17, white) +
            p('M169 82L191 106M169 106L191 82', rust) +
            t(180, 20, '线圈', teal) +
            t(216, 99, '灯', rust),
          121
        )
})()
;(() => {
  const {
    ink,
    teal,
    gold,
    rust,
    gray,
    pale,
    warm,
    blue,
    sky,
    white,
    t,
    p,
    l,
    b,
    o,
    ellipse,
    rep,
    g,
    arrow,
    dim,
    lab,
    graph,
    pic,
    grid,
    wave,
    cup,
    drop,
    split,
    particle,
    compare,
    flow,
  } = plateKit
  const A = comparisonArt
  A['P20-1'] = (i) =>
    pic(
      i ? '正弦电压峰值为 100 伏。' : '相邻正峰分别位于 5 ms 与 25 ms。',
      grid(62, 18, 257, 80, 32, 20) +
        arrow(62, 58, 326, 58, gray) +
        arrow(62, 106, 62, 6, gray) +
        t(39, 17, 'u/V') +
        t(i ? 341 : 323, 79, i ? 't' : 't/ms') +
        wave(62, 58, 239, 129, 40) +
        (i
          ? l(62, 18, 94, 18, rust, 1.2, '3 3') + t(39, 37, '100', rust)
          : rep(2, (k) =>
              g(
                94.25 + 129 * k,
                18,
                l(0, 0, 0, 40, rust, 1.2, '3 3') + o(0, 0, 3, warm, rust) + t(0, 59, k ? '25' : '5', rust)
              )
            )),
      121
    )
  A['P20-2'] = (i) =>
    i
      ? pic(
          '直流电功率固定，输电线有电阻。',
          b(17, 31, 69, 61, pale, teal) +
            t(51, 67, '送端', teal) +
            b(274, 31, 69, 61, sky, blue) +
            t(309, 67, '受端', blue) +
            p('M87 43H275M87 80H275') +
            b(151, 34, 58, 18, warm, rust, 1) +
            t(180, 48, 'R线', rust) +
            arrow(150, 16, 210, 16) +
            t(225, 22, 'I', teal) +
            t(180, 109, 'P 不变', teal),
          121
        )
      : pic(
          '理想变压器原边为 220 伏，副边为 15400 伏。',
          p('M32 29H125V89H32M326 29H235V89H326') +
            b(125, 19, 110, 80, sky, teal, 3) +
            b(144, 34, 72, 49, white, teal, 2) +
            rep(3, (j) => ellipse(134, 45 + 14 * j, 18, 5, 'none', rust)) +
            rep(6, (j) => ellipse(225, 36 + 9 * j, 18, 4, 'none', rust)) +
            t(78, 64, '220 V') +
            t(286, 64, '15400 V') +
            t(287, 110, '10 mA', rust),
          121
        )
  A['P21-1'] = (i) =>
    pic(
      i ? '改变电容，线圈电感不变。' : '开关接通后，充电的电容器通过线圈放电。',
      p('M89 47V22H157M202 22H265V29M89 72V99H265V91') +
        l(65, 47, 113, 47, rust, 3) +
        l(65, 72, 113, 72, blue, 3) +
        p('M265 29' + 'a14 7.75 0 0 1 0 15.5'.repeat(4), teal, 2.4) +
        l(157, 22, 202, i ? 22 : 9, rust, 1.8) +
        o(157, 22, 3) +
        o(202, 22, 3) +
        t(36, 64, i ? 'C/4' : 'C') +
        t(304, 65, 'L') +
        t(174, 65, i ? '电感固定' : '初始已充电', teal),
      121
    )
  A['P21-2'] = (i) =>
    i
      ? pic(
          '光从前表面进入玻璃，在背面反射再返回。',
          b(124, 11, 141, 79, sky, blue, 2) +
            l(265, 8, 265, 95, ink, 4) +
            arrow(43, 29, 260, 29, teal) +
            arrow(260, 66, 43, 66, rust) +
            t(195, 52, 'n＝1.5', blue) +
            t(82, 22, '去', teal) +
            t(82, 86, '回', rust) +
            dim(124, 99, 265, 'd'),
          121
        )
      : pic(
          '真空中每传播一个周期的距离为一个波长。',
          l(36, 56, 320, 56, gray) +
            wave(36, 56, 276, 118, 25, teal) +
            dim(65.5, 91, 183.5, 'λ') +
            rep(2, (k) => l(65.5 + 118 * k, 31, 65.5 + 118 * k, 86, blue, 1.2, '4 4')) +
            t(159, 19, '1 THz', teal),
          121
        )
  A['P22-1'] = (i) =>
    pic(
      i ? '两次电压读数相差 40 毫伏，标定直线有截距。' : '标定直线从零牛处 0.4 伏升至 8 牛处 2 伏。',
      grid(79, 17, 180, 80, 30, 16) +
        arrow(79, 97, 314, 97, gray) +
        arrow(79, 97, 79, 7, gray) +
        t(39, 19, i ? 'U/mV' : 'U/V') +
        t(319, 113, i ? 'x/mm' : 'F/N') +
        (i
          ? l(79, 87, 274, 9, teal, 2) +
            p('M104 97V77H79M204 97V37H79', rust, 1.3, 'none', '4 4') +
            t(59, 80, '20') +
            t(59, 42, '60') +
            t(157, 113, 'Δx ？', rust)
          : l(79, 81, 259, 17, teal, 2) +
            p('M259 97V17H79', gray, 1.3, 'none', '4 4') +
            t(49, 41, '2.00') +
            t(49, 87, '0.40') +
            t(259, 114, '8.0') +
            o(259, 17, 4, warm, rust)) +
        t(69, 112, 'O'),
      121
    )
  A['P22-2'] = (i) =>
    pic(
      i ? '电阻串联，测定值电阻两端的电压。' : '两个电阻串联，选择控制器的取样位置。',
      p('M78 52V22H282V99H78V69') +
        l(60, 52, 96, 52, ink, 1.7) +
        l(67, 69, 89, 69, ink, 3) +
        b(170, 12, 56, 20, warm, rust, 1) +
        t(198, 27, 'Rₛ', rust) +
        b(170, 89, 56, 20, pale, teal, 1) +
        t(198, 104, 'R₀', teal) +
        t(43, 65, 'E') +
        (i
          ? p('M140 99V61H255V99', blue) +
            o(198, 61, 16, white) +
            t(198, 66, 'V') +
            o(140, 99, 3) +
            o(255, 99, 3)
          : t(198, 65, '取样？', gray)),
      121
    )
})()
;
// contrasts-momentum.js
;(() => {
  const {
    ink,
    teal,
    gold,
    rust,
    gray,
    pale,
    warm,
    blue,
    sky,
    white,
    t,
    p,
    l,
    b,
    o,
    ellipse,
    rep,
    g,
    arrow,
    dim,
    lab,
    graph,
    pic,
    grid,
    wave,
    cup,
    drop,
    split,
    particle,
    compare,
    flow,
  } = plateKit
  const A = comparisonArt
  A['P14-1'] = (i) =>
    i
      ? pic(
          '椰子落地前速度向下，接触地面后停住。',
          l(38, 100, 314, 100) +
            o(100, 41, 19, warm, rust) +
            o(244, 81, 19, warm, rust) +
            arrow(133, 27, 133, 79) +
            t(178, 50, '10 m/s', teal) +
            t(244, 48, 'v＝0') +
            t(98, 88, '碰前', gray),
          121
        )
      : pic(
          '沿直斜面匀速向下，重力竖直向下。',
          p('M52 24L284 100H328', ink, 2) +
            g(140, 53, b(-24, -30, 48, 29, pale, teal, 2), 18) +
            arrow(144, 40, 144, 104, rust) +
            t(181, 95, '10 N', rust) +
            arrow(180, 37, 258, 63) +
            t(254, 42, '匀速', teal),
          121
        )
  A['P14-2'] = (i) =>
    pic(
      i ? '重球正碰静止的轻球。' : '两物块质量相同，甲以 4 米每秒正碰静止的乙。',
      l(34, 93, 326, 93, gray, 2) +
        (i
          ? o(97, 61, 32, pale, teal) +
            t(97, 66, 'M', teal, 16) +
            o(262, 80, 13, warm, rust) +
            t(262, 85, 'm', rust)
          : rep(
              2,
              (j) =>
                b(70 + 165 * j, 53, 56, 39, j ? warm : pale, j ? rust : teal) +
                t(98 + 165 * j, 78, j ? '乙' : '甲', j ? rust : teal)
            )) +
        arrow(134, 60, 205, 60) +
        t(172, 46, i ? 'v' : '4 m/s', teal) +
        t(264, 39, '静止', rust) +
        t(180, 112, i ? 'M ≫ m' : '等质量', gray, 13),
      121
    )
  A['P14-3'] = (i) =>
    i
      ? pic(
          '两舱同向飞行，分离前共速。',
          b(50, 47, 102, 40, pale, teal) +
            p('M152 47H195L220 67L195 87H152Z', rust, 2, warm) +
            t(102, 72, '5m', teal) +
            t(177, 72, 'm', rust) +
            arrow(231, 66, 311, 66) +
            t(268, 52, 'v', teal) +
            t(138, 31, '分离前'),
          121
        )
      : pic(
          '竖直上抛到最高点后炸成两块，轻块向右。',
          arrow(153, 109, 153, 60, gray) +
            t(107, 96, '上抛', gray) +
            b(102, 19, 38, 34, pale, teal) +
            b(173, 23, 28, 26, warm, rust) +
            t(121, 41, '2m', teal) +
            t(187, 41, 'm', rust) +
            p('M151 14L166 26L150 38L164 54', gold, 3) +
            arrow(206, 36, 287, 36, rust) +
            t(251, 25, '6 m/s', rust),
          121
        )
  A['P15-1'] = (i) =>
    i
      ? pic(
          '纵向位移的振动图，质点从负最大位移出发。',
          arrow(48, 62, 316, 62, gray) +
            arrow(48, 108, 48, 10, gray) +
            wave(48, 62, 248, 132, 35, teal, -Math.PI / 2) +
            t(331, 67, 't') +
            t(30, 21, 'y') +
            t(180, 114, 'T') +
            o(48, 97, 4, warm, rust) +
            l(180, 62, 180, 97, rust, 1, '3 3') +
            l(246, 62, 246, 27, rust, 1, '3 3') +
            t(246, 19, '1.5T', rust),
          121
        )
      : pic(
          '微粒从正向最大位移处向平衡点运动。',
          arrow(32, 65, 319, 65, gray) +
            t(334, 70, 'x') +
            l(180, 22, 180, 95, teal, 1.4, '4 3') +
            o(282, 65, 13, warm, rust) +
            arrow(260, 44, 190, 44, teal) +
            t(280, 102, '＋A', rust) +
            t(179, 111, '平衡位置', teal) +
            t(96, 33, 'F＝−kx', teal),
          121
        )
  A['P16-1'] = (i) =>
    pic(
      i ? '波形向右传播，P 在位移从负到正的过零点。' : '单点的振动图，t 等于零时正弦曲线向上穿过横轴。',
      arrow(30, 67, 325, 67, gray) +
        arrow(i ? 34 : 64, 106, i ? 34 : 64, 12, gray) +
        t(i ? 19 : 42, 20, 'y') +
        t(339, 72, i ? 'x' : 't') +
        wave(64, 67, 243, 160, 31, teal, i ? -Math.PI / 2 : 0) +
        (i
          ? o(264, 67, 4, warm, rust) +
            t(280, 88, 'P', rust) +
            arrow(239, 20, 305, 20, rust) +
            t(224, 24, 'v', rust)
          : o(64, 67, 4, warm, rust) + t(48, 83, 'O')),
      121
    )
  A['P16-2'] = (i) =>
    pic(
      '绿线在先，橙线在后，沿正向的同形位置相距四分之一波长。',
      arrow(25, 67, 326, 67, gray) +
        t(340, 72, 'x') +
        wave(40, 67, 270, 144, 30, teal) +
        wave(40, 67, 270, 144, 30, rust, -Math.PI / 2) +
        l(76, 32, 76, 12, gray, 1, '3 3') +
        l(112, 32, 112, 12, gray, 1, '3 3') +
        t(94, 21, 'λ/4') +
        arrow(i ? 290 : 222, 21, i ? 222 : 290, 21, blue) +
        t(100, 115, '初始', teal) +
        t(231, 115, i ? '0.25 s 后' : '0.50 s 后', rust),
      121
    )
  A['P16-3'] = (i) =>
    i
      ? pic(
          '两个同相点波源到 P 点的路程差为 1.5 倍波长。',
          o(68, 26, 8, pale, teal) +
            o(129, 92, 8, warm, rust) +
            l(76, 26, 293, 26, teal) +
            l(137, 89, 293, 26, rust) +
            o(293, 26, 4) +
            t(317, 32, 'P') +
            t(40, 31, 'S₁', teal) +
            t(98, 97, 'S₂', rust) +
            t(167, 18, 'A₁＝3 cm', teal) +
            t(242, 73, 'A₂＝2 cm', rust) +
            t(249, 104, 'Δr＝1.5λ', gray),
          121
        )
      : pic(
          '接收位置的噪声振动图，一条正弦曲线。',
          arrow(42, 62, 319, 62, gray) +
            arrow(42, 105, 42, 10, gray) +
            wave(42, 62, 254, 126, 31, teal) +
            t(334, 67, 't') +
            t(27, 22, 'y') +
            t(73, 22, 'A', teal) +
            t(142, 115, '噪声', teal),
          121
        )
})()
;(() => {
  const {
    ink,
    teal,
    gold,
    rust,
    gray,
    pale,
    warm,
    blue,
    sky,
    white,
    t,
    p,
    l,
    b,
    o,
    ellipse,
    rep,
    g,
    arrow,
    dim,
    lab,
    graph,
    pic,
    grid,
    wave,
    cup,
    drop,
    split,
    particle,
    compare,
    flow,
  } = plateKit
  const A = comparisonArt
  A['P31-1'] = (i) =>
    i
      ? pic(
          '滑下后粘住，接着在粗糙面滑停。',
          p('M30 20Q41 86 123 86H323') +
            b(113, 54, 45, 31, pale, teal) +
            b(199, 54, 45, 31, warm, rust) +
            t(136, 75, 'm', teal) +
            t(222, 75, 'm', rust) +
            arrow(146, 37, 191, 37) +
            t(171, 26, '4 m/s', teal) +
            rep(10, (j) => l(215 + 10 * j, 87, 209 + j * 10, 94, gray, 1)) +
            t(265, 111, '粗糙面', gray),
          121
        )
      : pic(
          '两摆球在最低点相切，线长不同。',
          l(162, 10, 109, 76, teal, 2) +
            l(162, 10, 162, 95, gray, 1, '4 4') +
            l(188, 32, 188, 95, teal, 2) +
            rep(2, (j) => l(151 + 26 * j, 10 + 22 * j, 173 + 26 * j, 10 + 22 * j, ink, 3)) +
            o(109, 76, 13, pale, teal) +
            o(162, 95, 13, white, gray) +
            o(188, 95, 13, warm, rust) +
            l(82, 76, 82, 95, rust) +
            t(67, 90, 'h', rust) +
            t(221, 101, '乙', rust) +
            t(108, 55, '甲', teal) +
            l(79, 95, 147, 95, gray, 1, '3 3') +
            l(79, 76, 93, 76, gray, 1, '3 3'),
          121
        )
  A['P31-2'] = (i) =>
    pic(
      i ? '板、块的加速度相反，求到达共速时的相对位移。' : '木块和小物体初末位置，两者均向右移动。',
      b(72, 69, 221, 23, pale, teal) +
        b(73, 39, 47, 29, warm, rust) +
        t(97, 60, 'm', rust) +
        arrow(127, 52, 196, 52) +
        t(155, 43, i ? '6 m/s' : '4 m/s', teal) +
        l(33, 93, 329, 93) +
        (i
          ? arrow(107, 24, 47, 24, rust) +
            t(145, 21, '6 m/s²', rust) +
            arrow(171, 80, 211, 80, teal) +
            t(250, 86, '4 m/s²', teal)
          : dim(96, 100, 244, '相对板 2 m') + b(221, 39, 47, 29, white, gray) + t(244, 59, '共速', gray, 12)),
      124
    )
  A['P31-3'] = (i) =>
    pic(
      i ? '球从钉下方的最低点水平飞出。' : '球从圆周最高点水平飞出。',
      l(31, 106, 328, 106) +
        o(122, i ? 34 : 56, i ? 29 : 40, 'none', gray) +
        o(122, i ? 34 : 56, 4) +
        l(122, i ? 34 : 56, 122, i ? 63 : 16) +
        o(122, i ? 63 : 16, 7, warm, rust) +
        arrow(131, i ? 63 : 16, 201, i ? 63 : 16, rust) +
        t(238, i ? 67 : 21, i ? '5 m/s' : '4 m/s', rust) +
        p(i ? 'M122 63Q201 63 280 106' : 'M122 16Q201 16 280 106', teal, 1.6, 'none', '4 4') +
        l(55, i ? 34 : 16, 55, 106, ink, 1.2) +
        l(55, i ? 34 : 16, 115, i ? 34 : 16, gray, 1, '3 3') +
        t(29, 68, i ? '3 m' : '5 m') +
        (i ? t(197, 45, 'R＝1.2 m', gray) : ''),
      121
    )
  A['P32-1'] = (i) =>
    i
      ? pic(
          '半径与弦长相等的劣弧轨迹。',
          p('M106 102A85 85 0 0 1 148.5 28.39', teal, 3) +
            p('M106 102H191L148.5 28.39Z', gray, 1.5, 'none', '4 4') +
            o(191, 102, 3) +
            o(106, 102, 4, warm, rust) +
            o(148.5, 28.39, 4, warm, rust) +
            t(214, 108, 'O') +
            t(148, 117, 'r') +
            t(145, 71, 'r', rust) +
            t(190, 55, 'r') +
            arrow(106, 114, 106, 85, rust) +
            arrow(149, 28, 182, 9, rust) +
            t(275, 63, '磁场 B', teal),
          121
        )
      : pic(
          '离子多次经过同一加速区，磁场使它再次转回。',
          p('M159 20H96A40 40 0 0 0 96 100H263A40 40 0 0 0 263 20H206', teal, 2) +
            b(158, 10, 48, 20, warm, rust) +
            t(182, 25, 'U', rust) +
            arrow(223, 20, 208, 20, rust) +
            arrow(160, 100, 207, 100) +
            t(180, 70, '固定半径 R', teal) +
            l(96, 60, 56, 60, gray, 1.4, '4 3') +
            o(96, 60, 3, teal),
          121
        )
  A['P32-2'] = (i) =>
    pic(
      i ? '金属棒以不同速率沿同一轨道相向运动。' : '导体框向右移动，右侧金属棒运动更快。',
      p('M64 28H313M64 98H313', ink, 2) +
        (i ? b(88, 17, 10, 90, pale, teal, 1) : l(65, 29, 65, 97, teal, 4)) +
        b(238, 17, 10, 90, warm, rust, 1) +
        rep(8, (j) =>
          g(126 + 31 * (j % 4), 41 + 44 * Math.floor(j / 4), p('M-4 -4L4 4M4 -4L-4 4', gray, 1.2))
        ) +
        arrow(i ? 99 : 67, 62, i ? 131 : 99, 62) +
        t(i ? 128 : 109, 20, '2 m/s', teal) +
        arrow(i ? 238 : 248, 62, i ? 162 : 324, 62, rust) +
        t(i ? 211 : 274, 17, '5 m/s', rust),
      121
    )
  const xy = (y, x, start, line, other) =>
    pic(
      '纵轴 ' + y + '，横轴 ' + x + '，直线关系。',
      grid(74, 18, 202, 76, 40.4, 19) +
        arrow(74, 94, 308, 94, gray) +
        arrow(74, 94, 74, 9, gray) +
        t(38, 23, y) +
        t(317, 114, x) +
        l(74, start, 276, line, teal, 2.3) +
        t(60, 111, 'O') +
        other,
      121
    )
  A['P33-1'] = (i) =>
    i
      ? xy(
          '1/a',
          'm',
          94,
          18,
          l(74, 94, 276, 62, rust, 2.3) + t(286, 23, '甲', teal) + t(286, 70, '乙', rust)
        )
      : xy('a', '1/m', 94, 18, t(142, 31, 'k ？', teal))
  A['P33-2'] = (i) =>
    i
      ? xy('1/I', 'R', 73, 19, o(74, 73, 3, teal, teal) + t(150, 30, 'k＝0.25 V⁻¹', teal))
      : xy(
          '1/I',
          'R',
          63,
          19,
          t(40, 67, '1.50', rust) + o(74, 63, 4, warm, rust) + t(135, 25, 'k＝0.50 V⁻¹', teal)
        )
})()
;
// contrasts-thermal.js
;(() => {
  const {
    ink,
    teal,
    gold,
    rust,
    gray,
    pale,
    warm,
    blue,
    sky,
    white,
    t,
    p,
    l,
    b,
    o,
    ellipse,
    rep,
    g,
    arrow,
    dim,
    lab,
    graph,
    pic,
    grid,
    wave,
    cup,
    drop,
    split,
    particle,
    compare,
    flow,
  } = plateKit
  const A = comparisonArt
  const axes = (y, x) =>
    arrow(55, 97, 311, 97, gray) +
    arrow(55, 103, 55, 7, gray) +
    t(328, 103, x) +
    t(34, 22, y) +
    t(42, 112, 'O', gray)
  A['P23-1'] = (i) =>
    i
      ? pic(
          '势能曲线最低点在 r₀ 处，势能取零。',
          axes('Eₚ', 'r') +
            p('M78 10C94 65 109 97 146 97S210 38 294 38', teal, 2.5) +
            o(146, 97, 4, warm, rust) +
            t(146, 115, 'r₀', rust) +
            t(178, 25, '分子势能'),
          121
        )
      : pic(
          '气温升高后速率分布曲线的峰右移且变低。',
          axes('f', 'v') +
            graph((x) => 97 - 74 * ((x - 55) / 62) ** 2 * Math.exp(1 - ((x - 55) / 62) ** 2), 55, 298, teal) +
            graph(
              (x) => 97 - 46 * ((x - 55) / 100) ** 2 * Math.exp(1 - ((x - 55) / 100) ** 2),
              55,
              298,
              rust
            ) +
            t(205, 22, '升温前', teal) +
            t(240, 52, '升温后', rust),
          121
        )
  A['P23-2'] = (i) =>
    i
      ? pic(
          '油膜先描边面积小，稳定后覆盖范围更大。',
          grid(54, 12, 252, 96, 12, 12) +
            ellipse(157, 62, 87, 39, pale, teal) +
            ellipse(157, 62, 78, 35, warm, rust) +
            t(159, 66, '0.80 S', rust) +
            t(269, 47, '稳定', teal) +
            t(267, 72, 'S', teal),
          121
        )
      : pic(
          '溶液里只有少量油酸，铺成单分子层。',
          drop(71, 33) +
            t(71, 65, '1 滴溶液', blue) +
            t(71, 88, '体积 V') +
            arrow(121, 64, 165, 64) +
            b(179, 66, 142, 36, sky, 'none') +
            rep(10, (j) => o(187 + j * 14, 59, 6, warm, rust)) +
            t(247, 37, '纯油酸', rust) +
            t(249, 90, '水面', blue),
          121
        )
  const chamber = (x, y, w, h, label, stop = false) =>
    g(
      x,
      y,
      b(0, -h, w, h, sky, 'none', 0) +
        p(`M0 -78V0H${w}V-78`, ink, 2.4) +
        b(-1, -h - 7, w + 2, 7, pale, teal, 1) +
        t(w / 2, -h / 2 + 5, label, teal) +
        (stop ? l(-5, -h - 9, 8, -h - 9, rust, 4) + l(w - 8, -h - 9, w + 5, -h - 9, rust, 4) : '')
    )
  A['P24-1'] = (i) =>
    pic(
      i ? '体积变为一半，压强变为三倍。' : '体积加倍，温度不变。',
      chamber(40, 95, 95, i ? 64 : 32, 'p') +
        chamber(224, 95, 95, i ? 32 : 64, i ? '3p' : '？') +
        arrow(148, 62, 209, 62, rust) +
        t(178, 45, i ? 'T ？' : '等温', rust) +
        t(88, 114, 'V') +
        t(270, 114, i ? 'V/2' : '2V'),
      121
    )
  A['P24-2'] = (i) =>
    i
      ? pic(
          '活塞被静摩擦力卡住，体积固定。',
          chamber(113, 101, 127, 44, '降温') +
            rep(2, (j) => rep(7, (k) => l(j ? 242 : 111, 32 + 8 * k, j ? 249 : 104, 37 + 8 * k, gray, 1.4))) +
            p('M54 49H109M245 49H307', rust, 1.4, 'none', '3 3') +
            t(173, 33, '静止', rust),
          121
        )
      : pic(
          '活塞从刚碰到挡板开始，继续加热。',
          chamber(40, 101, 95, 56, '330 K', true) +
            chamber(224, 101, 95, 56, '396 K', true) +
            arrow(149, 72, 208, 72, rust) +
            t(177, 55, '加热', rust) +
            t(179, 19, '限位挡板', rust),
          121
        )
  A['P24-3'] = (i) =>
    i
      ? pic(
          '肥皂膜拉着水平金属丝，薄膜有前后两个表面。',
          b(98, 15, 170, 68, sky, teal, 0) +
            p('M98 106V15H268V106', ink, 3.4) +
            l(98, 83, 268, 83, rust, 5) +
            t(181, 54, '肥皂膜', blue) +
            dim(108, 96, 258, 'L') +
            t(308, 90, '丝', rust),
          121
        )
      : pic(
          '俯视水平液面，虚线为分界线。',
          b(54, 15, 252, 90, sky, 'none') +
            l(180, 10, 180, 110, rust, 2, '4 4') +
            t(243, 52, '分界线', rust) +
            arrow(214, 40, 185, 40, rust) +
            t(111, 65, '水面', blue),
          121
        )
  A['P25-1'] = (i) =>
    i
      ? pic(
          '外界向气体做功 80 焦，气体回到原温度。',
          chamber(107, 102, 135, 42, '气体') +
            arrow(172, 13, 172, 50, rust, 2.5) +
            t(213, 37, '80 J', rust) +
            t(287, 90, 'Q ？', teal),
          121
        )
      : pic(
          '绝热气体向外做功，活塞上升。',
          chamber(107, 105, 135, 54, '绝热气体') +
            arrow(172, 44, 172, 7, rust, 2.5) +
            t(216, 30, '80 J', rust) +
            t(287, 90, 'Q＝0', teal),
          121
        )
  A['P25-2'] = (i) =>
    i
      ? pic(
          '两条等温线由两段竖直等容线连接。',
          axes('p', 'V') +
            rep(2, (j) => graph((x) => 97 - (j ? 3750 : 6696) / x, 96, 252, j ? rust : teal, 2.3)) +
            l(96, 27.25, 96, 57.94, ink, 2) +
            l(252, 70.43, 252, 82.12, ink, 2) +
            t(173, 24, '等温线', teal) +
            t(259, 49, '等容段'),
          121
        )
      : pic(
          '高压时膨胀、低压时压缩的顺时针矩形循环。',
          axes('p', 'V') +
            b(118, 22, 126, 50, pale, teal, 0) +
            arrow(150, 22, 205, 22) +
            arrow(205, 72, 150, 72) +
            arrow(118, 65, 118, 32) +
            arrow(244, 32, 244, 65) +
            t(87, 28, '300', teal) +
            t(87, 78, '100', teal) +
            t(118, 115, '1 L') +
            t(244, 115, '3 L') +
            t(280, 52, 'kPa', gray),
          121
        )
})()
;(() => {
  const {
    ink,
    teal,
    gold,
    rust,
    gray,
    pale,
    warm,
    blue,
    sky,
    white,
    t,
    p,
    l,
    b,
    o,
    ellipse,
    rep,
    g,
    arrow,
    dim,
    lab,
    graph,
    pic,
    grid,
    wave,
    cup,
    drop,
    split,
    particle,
    compare,
    flow,
  } = plateKit
  const A = comparisonArt
  A['P26-1'] = (i) =>
    i
      ? pic(
          '能级从基态起 40.8、48.4、51.0 电子伏。只标示能量值。',
          rep(
            4,
            (j) =>
              l(139, 103 - 28 * j, 239, 103 - 28 * j, teal) +
              t(276, 108 - 28 * j, [0, 40.8, 48.4, '51.0'][j] + ' eV', teal)
          ) +
            t(127, 109, '基态', gray, 12, 'end') +
            particle(39, 64, '−', 11) +
            arrow(53, 64, 125, 64, blue) +
            t(79, 47, '50 eV', blue),
          121
        )
      : pic(
          '从较低能级 E₁ 跃迁到较高能级 E₂。',
          l(163, 27, 298, 27) +
            l(163, 94, 298, 94) +
            t(315, 32, 'E₂') +
            t(315, 99, 'E₁') +
            arrow(231, 93, 231, 29, rust) +
            t(266, 67, 'ΔE', rust) +
            wave(27, 62, 104, 26, 12, teal) +
            arrow(131, 62, 186, 62) +
            t(79, 35, 'hν', teal),
          121
        )
  A['P26-2'] = (i) =>
    i
      ? pic(
          '单色光 a 频率低，单色光 b 频率高，照同一种金属。',
          rep(2, (j) =>
            g(
              0,
              34 + 54 * j,
              t(28, 4, j ? 'b' : 'a') +
                wave(49, 0, 144, j ? 24 : 48, 13, j ? blue : rust) +
                arrow(193, 0, 241, 0, j ? blue : rust)
            )
          ) +
            b(246, 11, 21, 98, pale, teal, 1) +
            t(298, 67, '金属'),
          121
        )
      : pic(
          '两束光子能量均为 4.30 eV，照在不同金属表面。',
          rep(2, (j) =>
            g(
              0,
              36 + 52 * j,
              wave(28, 0, 93, 31, 9, teal) +
                arrow(122, 0, 151, 0) +
                b(157, -18, 175, 37, j ? sky : warm, j ? blue : rust) +
                t(242, 5, j ? '铟　4.09 eV' : '锡　4.42 eV', j ? blue : rust)
            )
          ) + t(75, 19, '4.30 eV', teal, 13),
          121
        )
  A['P26-3'] = (i) =>
    i
      ? pic(
          '同种电子经前后两种电压加速。',
          rep(2, (k) =>
            g(
              0,
              35 + 53 * k,
              particle(44, 0, '−', 11) +
                arrow(62, 0, 101, 0) +
                b(108, -20, 105, 40, sky, blue, 3) +
                t(160, 5, k ? '10 kV' : '100 V', blue) +
                arrow(219, 0, 258, 0) +
                t(300, 6, 'λ ？', rust)
            )
          ),
          121
        )
      : pic(
          '已知电子质量和动能，要求物质波长。',
          b(20, 39, 94, 43, sky, blue) +
            t(67, 65, 'm，Eₖ', blue) +
            arrow(124, 60, 150, 60) +
            o(181, 60, 22, warm, rust) +
            t(181, 66, 'p', rust) +
            arrow(211, 60, 235, 60) +
            wave(240, 60, 100, 40, 20) +
            t(297, 102, 'λ', teal, 16),
          121
        )
  A['P27-1'] = (i) =>
    i
      ? pic(
          '观察一个母核在半衰期 T 后的状态。',
          o(86, 60, 33, warm, rust) +
            t(86, 65, '母核', rust) +
            arrow(130, 60, 221, 60) +
            t(178, 44, '时间 T', teal) +
            o(270, 60, 33, white, gray) +
            t(270, 68, '？', ink, 20),
          121
        )
      : pic(
          '从 0 到 48 天，经历两个相同的 24 天间隔。',
          l(52, 62, 308, 62, gray) +
            rep(
              3,
              (i) =>
                o(52 + 128 * i, 62, 6, i === 0 ? teal : white, teal) +
                t(52 + i * 128, 92, i * 24 + ' 天') +
                t(52 + i * 128, 42, i === 0 ? '1.00 g' : '？', i ? rust : teal)
            ),
          121
        )
  A['P27-2'] = (i) =>
    i
      ? pic(
          '比较反应前后静质量之和。',
          b(39, 21, 171, 26, pale, teal) +
            b(39, 74, 119, 26, sky, blue) +
            b(158, 74, 52, 26, warm, rust) +
            t(94, 39, '反应前', teal) +
            t(94, 92, '反应后', blue) +
            t(184, 92, 'Δm', rust) +
            t(278, 91, '1.0 g', rust) +
            arrow(244, 86, 218, 86, rust),
          121
        )
      : pic(
          '氩与金两核反应，放出两个中子。',
          o(44, 61, 22, sky, blue) +
            t(44, 66, '⁴⁰Ar', blue) +
            t(83, 67, '＋') +
            o(132, 61, 35, pale, teal) +
            t(132, 66, '¹⁹⁷Au', teal) +
            arrow(175, 60, 211, 60) +
            o(255, 60, 36, warm, rust) +
            t(255, 66, '？', rust) +
            t(323, 66, '＋2n'),
          121
        )
  A['P28-1'] = (i) =>
    i
      ? pic(
          '充电桩一段时间的能量读数。',
          b(130, 11, 102, 104, pale, teal, 5) +
            b(139, 22, 84, 37, white, ink, 2) +
            t(181, 46, '20 kW·h', teal) +
            t(181, 86, '1 min') +
            p('M232 38H260V89Q260 109 286 97V53H297', ink, 3) +
            b(287, 30, 18, 28, warm, rust),
          121
        )
      : pic(
          '风吹向三叶片风机，输出电功率为 3.14 兆瓦。',
          l(149, 51, 149, 111, ink, 4) +
            rep(3, (k) => g(149, 52, p('M0 0Q22 -15 51 0L19 3Z', teal, 1.5, pale), 30 + 120 * k)) +
            o(149, 52, 6, warm, rust) +
            rep(3, (k) => arrow(27, 31 + k * 22, 80, 31 + k * 22, gray)) +
            arrow(207, 58, 240, 58, teal) +
            t(284, 64, '3.14 MW', teal) +
            t(267, 90, 'η＝20%', rust),
          121
        )
  A['P29-1'] = (i) =>
    pic(
      i ? '从空气中掠入介质，折射光线与法线成 60 度。' : '从玻璃射向真空，临界时折射光沿界面前进。',
      b(25, 46, 310, 68, sky, 'none', 1) +
        l(25, 46, 335, 46, ink) +
        l(176, 10, 176, 114, gray, 1.2, '3 4') +
        (i
          ? arrow(38, 45, 176, 45, rust) + arrow(176, 46, 281, 107, teal) + t(213, 100, '60°', teal)
          : arrow(71, 107, 176, 46, teal) + arrow(176, 45, 315, 45, rust) + t(145, 100, 'C', teal)) +
        t(84, 27, i ? '空气' : '真空') +
        t(i ? 86 : 260, 93, i ? 'n ？' : 'n＝2/√3', blue),
      121
    )
  A['P30-1'] = (i) =>
    i
      ? pic(
          '飞船向右飞行，向前方发出一束光。',
          p('M43 54H130L164 73L130 92H43L54 73Z', teal, 2, pale) +
            o(121, 73, 11, white, teal) +
            arrow(66, 33, 154, 33) +
            t(110, 23, '0.6c', teal) +
            wave(169, 73, 128, 32, 12, rust) +
            arrow(297, 73, 330, 73, rust) +
            t(244, 44, '光脉冲', rust),
          121
        )
      : pic(
          '粒子自身的钟与实验室中的钟，记录产生和衰变事件。',
          rep(2, (j) =>
            g(
              89 + 182 * j,
              45,
              o(0, 0, 31, j ? sky : pale, j ? blue : teal) +
                p('M0 -23V0L17 11', ink, 2) +
                t(0, 59, j ? '实验室 ？' : '粒子系 2 μs')
            )
          ) + t(180, 51, 'γ＝3', rust),
          121
        )
})()
;
// contrasts-chemistry.js
'use strict'
// 题面小图都保留待判断的条件，答案与变化后的结果留到对照时展示。
const twinChem = (() => {
  const {
    ink,
    teal,
    gold,
    rust,
    gray,
    pale,
    warm,
    blue,
    sky,
    white,
    t,
    p,
    l,
    b,
    o,
    ellipse,
    rep,
    g,
    arrow,
    lab,
    pic,
    grid,
    cup,
    drop,
  } = plateKit
  const powder = (x, y, color = gold) =>
    g(
      x,
      y,
      p('M-23 0 Q-12 -6 -4 -10 Q0 -14 6 -9 L22 0 Z', rust, 1.2, color) +
        rep(4, (j) => o(j * 9 - 15, -1 - (j % 2) * 3, 1.5, warm, rust, 0.6))
    )
  const pipet = (x, y, liquid = teal) =>
    g(
      x,
      y,
      p('M-4 -34v19l3 6h2l3 -6v-19Z', ink, 1.3, sky) +
        p('M-3 -23v7l3 5 3 -5v-7Z', liquid, 1, liquid) +
        b(-6, -47, 12, 14, ink, ink, 5) +
        o(0, -3, 2, liquid, liquid)
    )
  const add = (name, liquid, target, prompt, solid = false, color = sky) => {
    return pic(
      name,
      cup(66, 47, 80, 62, solid ? 0.32 : 0.65, color) +
        (solid ? powder(106, 107, liquid === '稀 HNO₃' ? '#fce499' : white) : '') +
        pipet(106, 50) +
        l(123, 23, 162, 23, gray, 1.1, '3 3') +
        t(174, 28, liquid, teal, 16, 'start') +
        l(131, 85, 163, 85, gray, 1.1, '3 3') +
        t(174, 90, target, ink, 16, 'start') +
        t(174, 57, prompt, rust, 14, 'start'),
      121
    )
  }
  const quantity = (name, known, how, unknown, unit = '', hint = '') =>
    pic(
      name,
      b(14, 19, 118, 76, pale, 'none', 10) +
        t(73, 47, known, teal, 17) +
        t(73, 78, how, ink) +
        arrow(143, 57, 217, 57, gray) +
        t(180, 38, hint, gray, 13) +
        b(228, 19, 118, 76, warm, 'none', 10) +
        t(287, 47, unknown, rust, 16) +
        t(287, 78, unit, ink),
      115
    )
  const atom = (x, y, letter, r = 14, c = ink, f = white) =>
    o(x, y, r, f, c, 1.65) + t(x, y + 5, letter, c, Math.min(r + 1, 15))
  const flask = (x, y, label = '', color = sky, level = 30) =>
    g(
      x,
      y,
      p('M-9 0v41q-4 12 -16 31q-13 24 0 33h50q13 -9 0 -33q-12 -19 -16 -31v-41Z', ink, 1.8, white) +
        p(
          'M-7 ' + level + ' V41 Q-11 53 -23 72 Q-35 94 -24 103 H24 Q35 94 23 72 Q11 53 7 41 V' + level + 'Z',
          'none',
          1,
          color
        ) +
        l(-10, 30, 10, 30, rust, 1.8) +
        l(-13, 0, 13, 0, ink, 2) +
        t(0, 90, label, ink, 12)
    )
  const ring = (x, y, r = 25, aromatic = true, c = ink, rotate = 0) =>
    g(
      x,
      y,
      p(
        'M' + rep(6, (k) => `${r * Math.cos((k * Math.PI) / 3)} ${r * Math.sin((k * Math.PI) / 3)} `) + 'Z',
        c,
        2
      ) + (aromatic ? o(0, 0, r * 0.61, 'none', c, 1.6) : ''),
      rotate
    )
  const axes = (yl, xl, body) =>
    grid(57, 20, 238, 84, 34, 21) +
    arrow(57, 104, 315, 104, gray, 1.5) +
    arrow(57, 104, 57, 7, gray, 1.5) +
    t(48, 116, 'O', gray, 12) +
    t(47, 17, yl, ink, 13, 'end') +
    t(321, 109, xl, ink, 13, 'start') +
    body
  const tube = (x, y, liquid = sky, fill = 31) =>
    g(
      x,
      y,
      p('M0 0v67a12 12 0 0 0 24 0V0', ink, 1.8) +
        p('M2 ' + fill + 'V67a10 10 0 0 0 20 0V' + fill + 'Z', 'none', 1, liquid) +
        l(-3, 0, 27, 0, ink, 1.7) +
        (liquid === white ? '' : l(1, fill, 23, fill, gray, 1.3))
    )
  const oxid = (title, from, to, tag, a, z, question) =>
    pic(
      title,
      lab(75, 41, from, 106, false, 17) +
        arrow(145, 41, 215, 41, gray) +
        t(180, 27, tag, gray, 13) +
        lab(285, 41, to, 106, true, 17) +
        l(75, 63, 75, 76, teal, 1.4, '2 3') +
        l(285, 63, 285, 76, rust, 1.4, '2 3') +
        t(75, 95, a, teal, 15) +
        t(180, 95, question, ink, 14) +
        t(285, 95, z, rust, 15),
      116
    )
  return { powder, pipet, add, quantity, atom, flask, ring, axes, tube, oxid }
})()
;(() => {
  const {
    ink,
    teal,
    gold,
    rust,
    gray,
    pale,
    warm,
    blue,
    sky,
    white,
    t,
    p,
    l,
    b,
    o,
    ellipse,
    rep,
    g,
    arrow,
    dim,
    lab,
    graph,
    pic,
    grid,
    wave,
    cup,
    drop,
    split,
    particle,
    compare,
    flow,
  } = plateKit
  const A = comparisonArt
  const { add, atom, oxid, pipet, tube, flask, powder } = twinChem
  A['C01-1'] = (i) =>
    i
      ? pic(
          '隔绝空气，竹片受热后产生气体和焦油。',
          g(
            36,
            36,
            rep(4, (k) =>
              g(13 * k, 0, b(0, 0, 10, 55, pale, teal, 3) + l(0, 14 + k * 4, 10, 14 + k * 4, teal, 2), -6)
            )
          ) +
            arrow(110, 61, 220, 61, ink) +
            t(164, 42, '隔绝空气', gray) +
            t(164, 86, '加热', rust) +
            b(236, 13, 104, 94, sky, blue, 7) +
            rep(8, (k) => o(250 + ((k * 33) % 78), 27 + ((k * 14) % 34), 3, white, blue)) +
            b(237, 79, 102, 27, ink, ink, 4) +
            t(288, 72, '气体', blue, 13) +
            t(288, 98, '焦油', white, 13),
          121
        )
      : pic(
          '横向光束穿过水雾，部分光线向侧面传播。',
          b(82, 12, 202, 92, sky, 'none', 14) +
            rep(21, (k) =>
              o(
                99 + 26 * (k % 7) + 7 * Math.cos(k * 4),
                23 + 28 * Math.floor(k / 7) + 8 * Math.sin(k * 1.35),
                2.4,
                white,
                blue,
                1
              )
            ) +
            b(17, 49, 42, 18, pale, ink, 3) +
            l(59, 58, 306, 58, gold, 4) +
            arrow(155, 58, 186, 17, rust, 1.6) +
            arrow(204, 58, 246, 93, rust, 1.6) +
            t(119, 101, '小水滴', blue) +
            t(43, 36, '光源') +
            t(319, 42, '光束', rust),
          121
        )
  A['C01-2'] = (i) =>
    i
      ? add('向碳酸银沉淀中加稀硝酸。', '稀 HNO₃', 'Ag₂CO₃ 固体', '观察到气泡', true)
      : add('用乙酸溶液溶解碳酸钙水垢。', 'CH₃COOH 溶液', 'CaCO₃ 固体', '观察到气泡', true)
  A['C01-3'] = (i) =>
    i
      ? add('含三价铁离子的溶液中加入碘化钾。', 'KI 溶液', 'Fe³⁺ 溶液', 'Fe³⁺ 和 I⁻ 能共存吗？', false, warm)
      : add('氯化钠溶液中加入溴水。', '溴水', 'NaCl 溶液', 'Br₂ 能氧化 Cl⁻ 吗？')
  A['C01-4'] = (i) =>
    i
      ? oxid(
          '硫从二氧化硫进入硫酸根，高锰酸根变为二价锰。',
          'SO₂',
          'SO₄²⁻',
          '酸性条件',
          'MnO₄⁻',
          'Mn²⁺',
          'e⁻ 如何转移？'
        )
      : oxid('二氧化硫变为硫单质，一氧化碳变为二氧化碳。', 'SO₂', 'S', '脱硫', 'CO', 'CO₂', 'e⁻ 如何转移？')
  A['C02-1'] = (i) =>
    pic(
      i ? '将无水碳酸钠和碳酸氢钠两种固体分别加热。' : '在碳酸钠和碳酸氢钠溶液中分别加入足量氢氧化钡。',
      rep(2, (j) =>
        g(
          98 + j * 164,
          0,
          (i
            ? b(-48, 44, 96, 31, sky, ink, 6) +
              powder(0, 73, white) +
              rep(3, (k) => p('M' + (-12 + k * 13) + ' 92q-7 -4 0 -11', rust, 2))
            : cup(-42, 47, 84, 46) + pipet(0, 50)) + t(0, 114, j ? 'NaHCO₃' : 'Na₂CO₃', ink, 16)
        )
      ) + lab(180, 23, i ? '加热' : 'Ba(OH)₂', 106, true),
      125
    )
  A['C02-2'] = (i) =>
    i
      ? pic(
          '漂白粉中的次氯酸钙遇到水和二氧化碳。',
          cup(32, 35, 86, 68, 0.44) +
            rep(6, (j) => o(49 + j * 11, 97 - (j % 2) * 4, 4, warm, rust)) +
            drop(52, 43) +
            p('M88 20v58', ink, 2) +
            o(87, 81, 3, white, blue) +
            o(98, 69, 4, white, blue) +
            t(47, 22, 'H₂O', blue) +
            t(110, 22, 'CO₂', teal) +
            arrow(143, 64, 207, 64, gray) +
            t(281, 46, 'CaCO₃ ↓', teal, 17) +
            lab(281, 85, '含氯产物 ？', 118, true),
          121
        )
      : pic(
          '次氯酸根与水之间可以转移质子。',
          atom(74, 70, 'Cl', 21, teal, pale) +
            l(96, 70, 114, 70, teal, 2) +
            atom(132, 70, 'O', 18) +
            t(157, 54, '−', teal, 18) +
            l(158, 70, 207, 70, rust, 1.7, '3 4') +
            atom(223, 70, 'H', 13, rust, warm) +
            l(235, 63, 253, 52) +
            atom(267, 46, 'O', 18) +
            l(280, 58, 295, 72) +
            atom(305, 82, 'H', 13, rust, warm) +
            t(103, 26, 'ClO⁻', teal, 16) +
            t(315, 31, 'H₂O', blue, 16) +
            t(188, 101, '质子转移？', rust, 13),
          121
        )
  A['C02-3'] = (i) =>
    i
      ? pic(
          '甲烷中心为碳，周围有四个氢。给出两种元素的质子数。',
          p('M65 27L97 59L129 27') +
            p('M97 59L68 95L62 88Z', ink, 1.5, ink) +
            rep(5, (k) => g(110 + k * 3, 72 + k * 3, l(-k * 0.8, k * 0.8, k * 0.8, -k * 0.8, ink, 1.7))) +
            atom(97, 59, 'C', 15) +
            rep(4, (k) => atom(97 + (k % 2 ? 32 : -32), 59 + (k < 2 ? 32 : -32), 'H', 12, rust, warm)) +
            lab(249, 23, '2.24 L  CH₄', 142) +
            t(249, 66, '碳核　6 个质子', ink, 15) +
            t(249, 96, '氢核　1 个质子', rust, 15),
          121
        )
      : pic(
          '相同最简式的两种含氮物质，总质量十三点五克。',
          rep(2, (k) =>
            g(
              86 + k * 188,
              39,
              b(-66, -27, 132, 56, k ? warm : pale, 'none', 8) +
                rep(3, (j) => atom(-36 + 36 * j, 0, 'CHN'[j], 13, [ink, rust, blue][j]))
            )
          ) +
            p('M22 75v7h316v-7m-158 7v7', gray, 1.4) +
            t(180, 111, '最简式相同　共 13.5 g', teal, 16),
          121
        )
  A['C02-4'] = (i) =>
    pic(
      i
        ? '左侧二氧化氮，右侧四氧化二氮，两种气体的分子总数给定。'
        : '左侧一氧化氮，右侧一氧化二氮，两种气体的分子总数给定。',
      (i
        ? g(
            94,
            43,
            p('M-34 24L0 0L34 24') +
              atom(0, 0, 'N', 14, blue, sky) +
              rep(2, (k) => atom(-34 + k * 68, 24, 'O', 13, rust, warm))
          ) +
          g(
            262,
            53,
            l(-21, 0, 21, 0) +
              rep(2, (k) =>
                g(
                  k ? 21 : -21,
                  0,
                  p(k ? 'M29 -29L0 0L29 29' : 'M-29 -29L0 0L-29 29') +
                    atom(0, 0, 'N', 14, blue, sky) +
                    rep(2, (j) => atom(k ? 29 : -29, -29 + j * 58, 'O', 13, rust, warm))
                )
              )
          )
        : rep(2, (k) =>
            g(
              94 + k * 172,
              52,
              l(k ? -41 : -20, 0, k ? 41 : 20, 0) +
                rep(k + 1, (j) => atom((j - k / 2) * 41 - 20, 0, 'N', 15, blue, sky)) +
                atom(k ? 41 : 20, 0, 'O', 15, rust, warm)
            )
          )) +
        t(94, 114, i ? 'NO₂' : 'NO', teal, 15) +
        t(262, 114, i ? 'N₂O₄' : 'N₂O', teal, 15) +
        l(178, 24, 178, 93, gray, 1, '4 3'),
      126
    )
  A['C02-5'] = (i) =>
    i
      ? pic(
          '容量瓶中原有少量蒸馏水，定容后液面与刻度相切。',
          flask(83, 6, '', white) +
            drop(74, 96) +
            drop(95, 88) +
            arrow(135, 67, 221, 67, gray) +
            t(178, 45, '定容', teal, 15) +
            flask(274, 6) +
            l(290, 36, 337, 36, rust, 1, '3 3') +
            t(318, 24, '刻度', rust, 13),
          121
        )
      : pic(
          '无水碳酸钠的质量和目标浓度已知，待选容量瓶。',
          flask(273, 6, '？') +
            t(101, 33, '无水 Na₂CO₃', ink, 16) +
            lab(101, 66, '1.0600 g', 123) +
            t(101, 107, '0.0500 mol/L', rust, 16) +
            arrow(181, 66, 220, 66, gray),
          121
        )
})()
;(() => {
  const {
    ink,
    teal,
    gold,
    rust,
    gray,
    pale,
    warm,
    blue,
    sky,
    white,
    t,
    p,
    l,
    b,
    o,
    ellipse,
    rep,
    g,
    arrow,
    dim,
    lab,
    graph,
    pic,
    grid,
    wave,
    cup,
    drop,
    split,
    particle,
    compare,
    flow,
  } = plateKit
  const A = comparisonArt
  const { tube, add, atom, oxid } = twinChem
  A['C03-1'] = (i) =>
    i
      ? pic(
          '用硫氰酸钾分别检验硫酸铁和铁氰化钾溶液。',
          rep(2, (k) => g(88 + 184 * k, 7, tube(-12, 17, k ? '#f9eaac' : warm) + drop(0, 6))) +
            lab(180, 45, 'KSCN', 85) +
            t(88, 119, 'Fe₂(SO₄)₃') +
            t(272, 119, 'K₃[Fe(CN)₆]'),
          130
        )
      : add('在含有溴化钠的样液中直接检验二价铁离子。', '待选试剂', 'NaBr 溶液', '能直接检出 Fe²⁺ 吗？')
  A['C03-2'] = (i) =>
    i
      ? pic(
          '冰刀受到侧向力，刀刃与冰面接触。',
          b(22, 93, 316, 19, sky, 'none', 4) +
            t(305, 107, '冰面', blue, 12) +
            g(
              39,
              15,
              p('M47 26H171Q198 24 211 7L238 11Q214 49 188 50H34Z', ink, 1.5, pale) +
                b(65, 49, 20, 23, gray, ink, 1) +
                b(171, 49, 20, 23, gray, ink, 1) +
                p('M17 66H198q22 0 32 -14q4 23 -34 24H17Z', ink, 2, white) +
                t(87, 16, '合金钢', teal)
            ) +
            arrow(272, 67, 312, 67, rust),
          121
        )
      : pic(
          '示意钢中铁、铬和镍原子占据的部分位置，不表示含量。',
          rep(24, (k) =>
            o(
              53 + (k % 6) * 25,
              23 + Math.floor(k / 6) * 24,
              10,
              k === 3 || k === 14 ? warm : k === 22 ? sky : pale,
              k === 3 || k === 14 ? rust : k === 22 ? blue : teal
            )
          ) +
            rep(
              3,
              (k) =>
                o(224, 25 + k * 32, 10, [pale, warm, sky][k], [teal, rust, blue][k]) +
                t(267, 30 + k * 32, ['铁 Fe', '铬 Cr', '镍 Ni'][k], ink)
            ),
          121
        )
  A['C04-1'] = (i) =>
    pic(
      i ? '质量数为 18 的氧原子得到两个电子。' : '氘和氚的质子数相同，质量数分别为二和三。',
      rep(2, (k) =>
        g(
          82 + 196 * k,
          0,
          t(0, 67, i ? 'O' : 'H', ink, 38) +
            t(-19, 44, i ? '18' : 2 + k, teal, 19, 'end') +
            t(-19, 70, i ? '8' : '1', rust, 19, 'end') +
            (k && i ? t(18, 46, '2−', blue, 19, 'start') : '') +
            t(0, 105, i ? (k ? '离子' : '原子') : k ? '氚原子' : '氘原子')
        )
      ) + (i ? arrow(131, 56, 221, 56, gray) + t(176, 38, '＋2e⁻', teal, 16) : t(180, 56, '比较', gray)),
      121
    )
  A['C04-2'] = (i) =>
    compare(
      i ? '钠离子与铝离子同为十电子微粒。' : '碳和氧的原子序数是 6 和 8。',
      ['微粒', '质子数', '核外电子数'],
      i
        ? [
            ['Na⁺', '11', '10'],
            ['Al³⁺', '13', '10'],
          ]
        : [
            ['C', '6', '6'],
            ['O', '8', '8'],
          ]
    )
  A['C04-3'] = (i) =>
    pic(
      i ? '固定的含氧骨架中氢离子可自由穿行。' : '固态氟化钠中离子仅在平衡位置附近振动。',
      (i
        ? rep(
            8,
            (k) =>
              o(43 + 43 * (k % 4), 29 + 57 * Math.floor(k / 4), 14, sky, blue) +
              t(43 + 43 * (k % 4), 34 + 57 * Math.floor(k / 4), '−', blue, 16)
          ) +
          rep(
            3,
            (k) => particle(47 + k * 45, 58, '+', 8) + arrow(58 + k * 45, 58, 76 + k * 45, 58, rust, 1.4)
          )
        : rep(12, (k) =>
            particle(
              43 + 39 * (k % 4),
              25 + 33 * Math.floor(k / 4),
              (k + Math.floor(k / 4)) % 2 ? '-' : '+',
              12
            )
          )) +
        lab(270, 34, i ? '含氧骨架固定' : 'Na⁺ 和 F⁻', 136) +
        t(270, 82, i ? 'H⁺ 可在其中穿行' : '只在原位附近振动', ink, 14),
      121
    )
  const pink = '#ce3267'
  A['C05-1'] = (i) =>
    i
      ? pic(
          '酸性高锰酸钾溶液由紫色褪为近乎无色，并生成二价锰离子。',
          cup(48, 20, 76, 65, 0.73, '#9854bb') +
            t(86, 109, 'MnO₄⁻', ink, 16) +
            arrow(153, 55, 210, 55, gray) +
            t(181, 36, 'SO₂', teal, 16) +
            cup(238, 20, 76, 65, 0.73, sky) +
            t(276, 109, 'Mn²⁺', ink, 16),
          122
        )
      : pic(
          '品红遇二氧化硫褪色，加热后红色恢复。',
          rep(3, (k) =>
            g(57 + 123 * k, 0, tube(-12, 10, k === 1 ? sky : pink) + t(0, 111, ['品红', '褪色', '复色'][k]))
          ) +
            arrow(85, 47, 152, 47, gray) +
            arrow(208, 47, 275, 47, gray) +
            t(119, 30, 'SO₂', teal) +
            t(241, 30, '加热', rust),
          122
        )
  A['C05-2'] = (i) =>
    i
      ? pic(
          '见光后浓硝酸分解，有红棕色气体与氧气产生。',
          b(46, 14, 28, 17, ink, ink, 3) +
            p('M47 31V43L29 55V102H91V55L73 43V31Z', ink, 2, warm) +
            b(31, 69, 58, 31, '#efd08c', 'none', 1) +
            t(60, 90, 'HNO₃') +
            g(135, 35, o(0, 0, 9, warm, rust) + rep(8, (k) => g(0, 0, l(12, 0, 17, 0, rust), k * 45))) +
            arrow(112, 78, 206, 78, gray) +
            t(268, 44, 'O₂ ＋ H₂O', teal, 16) +
            lab(268, 82, '红棕色气体', 129, true),
          121
        )
      : pic(
          '铜接触稀硝酸，先产生无色气体，接触空气后变红棕色。',
          cup(25, 16, 76, 68) +
            p('M44 69l32 -6 4 9 -32 6Z', rust, 1, warm) +
            rep(3, (k) => o(54 + 9 * (k % 2), 53 - k * 15, 3, white, blue)) +
            t(63, 109, 'Cu ＋ 稀硝酸') +
            t(168, 64, '无色气体', teal) +
            arrow(209, 59, 260, 59, gray) +
            t(234, 42, '空气', gray) +
            lab(306, 59, '红棕色', 78, true),
          121
        )
  A['C05-3'] = (i) =>
    i
      ? pic(
          '潮湿氨气经过干燥管，要求出口为干燥的氨气。',
          p('M49 51H113L127 34H233L247 51H311M49 69H113L127 86H233L247 69H311', ink, 2) +
            rep(2, (k) => p('M' + (128 + k * 104) + ' 36v47', gray, 4, 'none', '2 4')) +
            lab(180, 60, '干燥剂 ？', 93, true) +
            arrow(19, 60, 85, 60, teal) +
            arrow(275, 60, 338, 60, teal) +
            t(63, 32, 'NH₃、H₂O') +
            t(307, 32, 'NH₃', teal, 16),
          121
        )
      : pic(
          '两个待选的装置，试管口分别朝上与朝下。',
          g(80, 22, tube(-12, 0, white) + p('M-44 -11H0V58', teal, 3) + arrow(-56, -11, -24, -11)) +
            t(119, 63, '口朝上', ink, 14, 'start') +
            g(
              222,
              89,
              g(12, 0, tube(0, 0, white), 180) + p('M-39 12H0V-58', teal, 3) + arrow(-53, 12, -25, 12)
            ) +
            t(262, 63, '口朝下', ink, 14, 'start'),
          121
        )
  A['C05-4'] = (i) =>
    i
      ? pic(
          '光在石英光纤的芯部传播，芯和包层具有不同的折射率。',
          b(31, 28, 298, 68, sky, blue, 2) +
            b(31, 43, 298, 38, white, teal, 1) +
            p('M31 48L87 80L150 44L213 80L276 44L329 74', rust, 2.3) +
            t(181, 19, '石英纤芯', teal) +
            t(181, 115, '包层', blue),
          124
        )
      : pic(
          'LED 的发光层与单晶硅衬底属于不同材料。',
          b(29, 63, 171, 35, pale, teal, 2) +
            b(29, 45, 171, 14, warm, rust, 2) +
            rep(3, (k) => arrow(68 + k * 46, 37, 53 + k * 61, 7, gold, 2.2)) +
            l(200, 52, 230, 52, rust, 1.3) +
            t(242, 57, '发光层', rust, 15, 'start') +
            l(200, 80, 230, 80, teal, 1.3) +
            t(242, 85, '单晶硅衬底', teal, 15, 'start'),
          121
        )
})()
;(() => {
  const {
    ink,
    teal,
    gold,
    rust,
    gray,
    pale,
    warm,
    blue,
    sky,
    white,
    t,
    p,
    l,
    b,
    o,
    ellipse,
    rep,
    g,
    arrow,
    dim,
    lab,
    graph,
    pic,
    grid,
    wave,
    cup,
    drop,
    split,
    particle,
    compare,
    flow,
  } = plateKit
  const A = comparisonArt
  A['C06-1'] = (i) =>
    i
      ? pic(
          '断开旧键吸热一千三百五十千焦，形成新键放热一千八百七十千焦。',
          arrow(30, 112, 30, 9, gray) +
            l(40, 79, 116, 79, teal, 2.4) +
            l(140, 25, 216, 25, ink, 2.4) +
            l(240, 100, 324, 100, rust, 2.4) +
            arrow(108, 76, 140, 29, teal) +
            arrow(218, 29, 249, 97, rust) +
            t(179, 17, '气态原子', gray, 13) +
            t(79, 101, '反应物') +
            t(285, 120, '生成物') +
            t(79, 46, '＋1350', teal) +
            t(288, 50, '−1870', rust) +
            t(54, 18, 'kJ', gray),
          132
        )
      : compare(
          '相对能量以同一状态为参照。',
          ['HOO', 'HO', 'O', '单位'],
          [
            ['10', '39', '249', 'kJ/mol'],
            ['HOO', '→', 'HO＋O', 'ΔH？'],
          ]
        )
  A['C06-2'] = (i) =>
    pic(
      i ? '电极一处理尿素，电极二还原六价铬，两极由导线相连。' : '锌筒变薄，外电路连接锌与正极集流体。',
      p('M74 47V18H286V47', ink, 1.8) +
        lab(180, 18, 'e⁻ 去向 ？', 112, true) +
        rep(2, (k) =>
          g(
            74 + 212 * k,
            0,
            cup(-49, 47, 98, 54, 0.72, k ? warm : sky) +
              b(-7, 39, 14, 44, k ? ink : gray, ink, 1) +
              t(0, 122, (i ? ['1　尿素 → N₂', '2　Cr(Ⅵ) → Cr(Ⅲ)'] : ['锌筒变薄', '正极集流体'])[k], ink, 14)
          )
        ) +
        b(123, 74, 114, 16, pale, teal, 1) +
        t(180, 63, '离子通道', teal, 13),
      134
    )
  A['C06-3'] = (i) =>
    pic(
      i ? '左侧为二氧化碳和环氧化物，右侧为环状碳酸酯。比较正反应与逆反应。' : '两种速率均取自正反应。',
      lab(80, 54, i ? 'CO₂ ＋ 环氧化物' : '2A', 133) +
        lab(281, 54, i ? '环状碳酸酯' : 'B', 133, true) +
        arrow(154, 45, 206, 45, teal, 2.5) +
        arrow(206, 63, 154, 63, i ? rust : gray, i ? 2.5 : 1.2) +
        t(180, 24, i ? '正向　消耗 CO₂' : '正向　消耗 A，也生成 B', teal) +
        t(180, 98, i ? '逆向　消耗酯' : '逆向速率未知', i ? rust : gray),
      120
    )
  A['C07-1'] = (i) =>
    i
      ? pic(
          '先是丙烷，脱去氢气后成为含碳碳双键的丙烯。',
          t(180, 29, 'CH₃ — CH₂ — CH₃', ink, 18) +
            arrow(176, 40, 176, 75, gray) +
            t(210, 64, '−H₂', rust, 16) +
            t(180, 102, 'CH₃ — CH ＝ CH₂', teal, 18),
          123
        )
      : pic(
          '十个碳的直链断成八个碳和两个碳的片段，图中只表示碳的数量。',
          t(180, 22, 'C₁₀H₂₂', ink, 16) +
            rep(10, (k) => o(36 + k * 32, 47, 9, k < 8 ? pale : warm, k < 8 ? teal : rust)) +
            p('M26 69v6h244v-6m11 0v6h52v-6', gray, 1.5) +
            t(148, 104, 'C₈H₁₈', teal, 16) +
            t(309, 104, '？', rust, 17),
          122
        )
  A['C07-2'] = (i) =>
    i
      ? pic(
          '乙酸乙酯、乙酸和乙醇蒸气流向盛碳酸钠溶液的接收器。导管末端位置待选。',
          cup(208, 38, 106, 77, 0.57) +
            p('M42 23H257V36M42 31H249V36', ink, 1.9) +
            arrow(57, 27, 137, 27, teal, 2) +
            l(253, 39, 253, 102, rust, 2, '3 4') +
            o(253, 51, 3, rust, rust) +
            o(253, 96, 3, rust, rust) +
            t(280, 53, '甲', rust) +
            t(280, 101, '乙', rust) +
            t(95, 69, '酯、乙醇、乙酸') +
            t(91, 106, '饱和 Na₂CO₃ 溶液', teal, 13) +
            l(164, 102, 206, 95, teal, 1.3),
          127
        )
      : pic(
          '一个羧基变为甲酯，醇的结构待判断。',
          t(68, 69, 'R—C', ink, 17) +
            p('M79 51V26M84 51V26') +
            t(81, 21, 'O', ink, 16) +
            t(111, 69, '—OH', teal, 17) +
            arrow(148, 63, 201, 63, gray) +
            t(174, 43, '＋醇', gray) +
            t(174, 95, '−H₂O', gray) +
            t(237, 69, 'R—C', ink, 17) +
            p('M247 51V26M252 51V26') +
            t(250, 21, 'O', ink, 16) +
            t(292, 69, '—OCH₃', rust, 17),
          121
        )
  A['C07-3'] = (i) =>
    i
      ? pic(
          '一根蚕丝纤维上有油污，两者都会接触热的碱性溶液。',
          b(18, 16, 324, 91, sky, 'none', 12) +
            rep(4, (k) => wave(47, 65 + k * 7, 260, 176, 5, teal, 0)) +
            p('M110 57q3 -17 18 -11q13 -19 29 1q21 -3 23 14q-28 11 -70 -4Z', rust, 1.6, warm) +
            t(145, 33, '油污', rust, 13) +
            t(272, 39, '热苏打溶液', blue, 14) +
            t(85, 39, '蚕丝', teal) +
            l(85, 43, 73, 59, teal, 1.2),
          122
        )
      : pic(
          '油脂中有三条酯键，产物为甘油与高级脂肪酸钠。',
          rep(
            3,
            (k) =>
              t(72, 28 + 35 * k, 'R' + ['₁', '₂', '₃'][k] + '—COO—', teal, 15) +
              t(112, 28 + 35 * k, k === 1 ? 'CH' : 'CH₂', ink, 15, 'start')
          ) +
            p('M117 34v10m0 24v11') +
            arrow(151, 58, 211, 58, gray) +
            t(180, 42, '？', rust, 18) +
            lab(282, 35, '甘油', 118, false) +
            lab(282, 81, '高级脂肪酸钠', 118, true),
          121
        )
})()
;(() => {
  const {
    ink,
    teal,
    gold,
    rust,
    gray,
    pale,
    warm,
    blue,
    sky,
    white,
    t,
    p,
    l,
    b,
    o,
    ellipse,
    rep,
    g,
    arrow,
    dim,
    lab,
    graph,
    pic,
    grid,
    wave,
    cup,
    drop,
    split,
    particle,
    compare,
    flow,
  } = plateKit
  const A = comparisonArt
  const { powder } = twinChem
  A['C08-1'] = (i) =>
    i
      ? pic(
          '硫酸根和镁已被除去。水中还含钙和过量的钡。',
          cup(43, 19, 153, 88, 0.88) +
            lab(86, 53, 'Ca²⁺', 57, false, 15) +
            lab(153, 53, 'Ba²⁺', 57, true, 15) +
            rep(15, (k) => o(53 + k * 9, 101 - (k % 3) * 2, 3, white, gray, 1)) +
            t(268, 45, '钡盐过量', rust, 15) +
            t(268, 91, '怎样一起除去？', ink, 14),
          123
        )
      : pic(
          '含泥沙的粗盐溶于水后过滤，分别得到滤渣与滤液。',
          p('M52 9H156L108 63V95L100 86V63Z', ink, 1.8, white) +
            p('M68 19H140L104 56Z', teal, 1, sky) +
            powder(104, 37) +
            l(128, 34, 182, 34, gray, 1.2, '3 4') +
            t(213, 39, '滤渣') +
            drop(104, 108) +
            l(117, 106, 179, 93, gray, 1.2, '3 4') +
            t(213, 94, '滤液') +
            t(292, 68, '盐在哪？', rust),
          128
        )
  A['C08-2'] = (i) =>
    i
      ? flow(
          '硫元素经过两道工序的保留量。',
          ['原料硫', 'SO₂', 'H₂SO₄'],
          ['投入', '第一段', '第二段'],
          ['100%', '先损失 2%', '再转化 97%']
        )
      : compare(
          '按氧化铝折算的原料和残渣成分。',
          ['阶段', '总质量', 'Al₂O₃ 占比'],
          [
            ['原料', '5.0 g', '30%'],
            ['残渣', '3.0 g', '8%'],
          ]
        )
  A['C08-3'] = (i) =>
    i
      ? pic(
          '干燥剂吸水效果和意外接触水后的危险要分别判断。',
          b(60, 16, 95, 90, white, ink, 2) +
            rep(2, (k) => rep(13, (j) => l(65 + j * 7, 17 + k * 79, 65 + j * 7, 25 + k * 79, gray, 1))) +
            t(107, 68, 'P₂O₅', rust, 20) +
            drop(199, 49) +
            drop(210, 69) +
            t(267, 47, '能吸水', teal) +
            t(267, 91, '接触风险？', rust),
          121
        )
      : compare(
          '防腐剂的使用范围和限量都要按食品类别查对。',
          ['食品', '允许范围', '限量'],
          [
            ['甲类', '已知', '有上限'],
            ['乙类', '？', '？'],
          ]
        )
})()
;(() => {
  const {
    ink,
    teal,
    gold,
    rust,
    gray,
    pale,
    warm,
    blue,
    sky,
    white,
    t,
    p,
    l,
    b,
    o,
    ellipse,
    rep,
    g,
    arrow,
    dim,
    lab,
    graph,
    pic,
    grid,
    wave,
    cup,
    drop,
    split,
    particle,
    compare,
    flow,
  } = plateKit
  const A = comparisonArt
  A['C09-1'] = (i) =>
    pic(
      i
        ? '以中间体的能量负一点一电子伏特为起点，峰顶一点五九。'
        : '从同一过渡态向两端分别落差四十二点四和一百三十九点九，单位千焦每摩尔。',
      arrow(27, 111, 27, 6, gray) +
        t(36, 17, i ? 'eV' : 'kJ/mol', gray, 13, 'start') +
        (i
          ? p('M39 16C73 16 67 99 112 99S169 19 211 19S245 82 312 82', teal, 2.2) +
            l(29, 66, 328, 66, gray, 1.3, '3 4') +
            t(17, 71, '0', gray, 12) +
            t(113, 119, '−1.10', rust, 15) +
            t(266, 21, '＋1.59', rust, 15) +
            arrow(211, 98, 211, 24, rust) +
            l(122, 99, 213, 99, rust, 1, '3 4')
          : p('M46 48H105C131 48 136 19 177 19S222 111 263 111H325', teal, 2.2) +
            l(111, 19, 269, 19, gray, 1.3, '4 3') +
            arrow(108, 46, 108, 20, rust) +
            arrow(266, 109, 266, 21, rust) +
            t(79, 38, '42.4', rust) +
            t(298, 64, '139.9', rust) +
            t(74, 73, '初态') +
            t(297, 101, '终态')),
      129
    )
  A['C09-2'] = (i) =>
    i
      ? compare(
          '将三式相加得到四摩尔液态肼的燃烧反应。',
          ['方程式', '①', '②', '③'],
          [
            ['焓变', 'a', 'b', 'c'],
            ['倍数', '1', '−3', '1'],
          ]
        )
      : pic(
          '一摩尔甲烷和氧气经两条路径都生成气态二氧化碳和液态水。',
          lab(71, 65, 'CH₄ ＋ 2O₂', 116) +
            p('M128 65Q154 5 218 59M128 65Q154 125 218 71', gray, 1.6) +
            arrow(211, 53, 221, 62, gray) +
            arrow(211, 77, 221, 68, gray) +
            t(173, 20, '直接燃烧', teal) +
            t(173, 119, '燃料电池', rust) +
            b(224, 32, 125, 66, warm, 'none', 8) +
            t(286, 58, 'CO₂(g)') +
            t(286, 85, '＋2H₂O(l)'),
          130
        )
  A['C09-3'] = (i) =>
    i
      ? flow(
          '碳酸钠从固体溶解到与酸反应，共包含两个能量过程。',
          ['Na₂CO₃(s)', 'Na₂CO₃(aq)', '与酸反应'],
          ['投入', '溶解', '反应'],
          ['同一初温', '放热', '放热']
        )
      : pic(
          '中和量热杯侧壁、底部与环境发生热交换。',
          cup(116, 37, 128, 61) +
            b(110, 31, 140, 7, gray, ink, 1) +
            b(160, 5, 9, 75, white, ink, 3) +
            l(164.5, 51, 164.5, 77, rust, 3) +
            o(164.5, 79, 6, rust, ink) +
            t(190, 21, 'ΔT', ink, 14) +
            arrow(106, 67, 51, 67, rust) +
            arrow(254, 67, 309, 67, rust) +
            arrow(180, 104, 180, 125, rust) +
            t(61, 44, '环境', gray) +
            t(299, 44, '环境', gray),
          134
        )
  A['C10-1'] = (i) =>
    i
      ? compare(
          '三个等体积水样在相同温度下处理。',
          ['组别', 'pH', '纳米铁'],
          [
            ['甲', '5', '2 mg'],
            ['乙', '5', '8 mg'],
            ['丙', '7', '2 mg'],
          ]
        )
      : pic(
          '相同表面积的锌粒分别放入浓度不同的盐酸中。',
          rep(2, (k) =>
            g(
              99 + k * 162,
              0,
              cup(-54, 11, 108, 76, 0.86) +
                rep(4, (m) => b(-43 + m * 22, 74, 18, 10, gray, ink, 3)) +
                rep(
                  k ? 4 : 8,
                  (j) =>
                    o(-38 + (j % 4) * 25, 35 + Math.floor(j / 4) * 23, 7, white, teal, 1.3) +
                    t(-38 + (j % 4) * 25, 39 + Math.floor(j / 4) * 23, '+', teal, 12)
                ) +
                t(0, 111, k ? '0.50 mol/L' : '1.0 mol/L', ink, 15)
            )
          ),
          124
        )
  A['C10-2'] = (i) =>
    pic(
      i ? '丙烷减少和硫化氢增加的两条线交于一点。' : '氢气减少和碘化氢增加的两条线交于一点。',
      arrow(42, 108, 309, 108, gray) +
        arrow(42, 108, 42, 7, gray) +
        t(33, 20, 'n', gray, 15) +
        t(290, 129, '反应进度', gray, 13) +
        (i
          ? l(42, 20, 282, 108, teal, 2.3) +
            l(42, 108, 282, 108 - 88 / 3, rust, 2.3) +
            t(101, 25, 'C₃H₈', teal, 16) +
            t(285, 69, 'H₂S', rust, 16) +
            o(222, 86, 4, ink)
          : l(42, 18, 298, 108, teal, 2.3) +
            l(42, 108, 177, 13.08, rust, 2.3) +
            t(78, 18, 'H₂', teal, 16) +
            t(201, 24, 'HI', rust, 16) +
            o(42 + 256 / 3, 48, 4, ink)) +
        t(i ? 218 : 162, i ? 61 : 49, '交点', ink, 13),
      139
    )
  A['C10-3'] = (i) =>
    pic(
      i ? '恒温恒容下，原气体粒子数不变，加入氩气。' : '恒温条件下活塞移动，反应器缩小为原体积的一半。',
      rep(2, (k) =>
        g(
          74 + k * 212,
          0,
          b(-54, 17, 108, 76, white, ink, 2) +
            b(-53, 18, 106, 5, gray, ink, 1) +
            (k && !i ? b(-53, 18, 106, 37, pale, gray, 1) + l(-53, 55, 53, 55, ink, 3) : '') +
            rep(6, (j) =>
              o(
                -30 + (j % 3) * 30,
                k && !i ? 65 + 17 * Math.floor(j / 3) : 43 + 28 * Math.floor(j / 3),
                6,
                j % 2 ? warm : sky,
                j % 2 ? rust : blue
              )
            ) +
            (k && i ? rep(4, (j) => o(-17 + (j % 2) * 32, 34 + 27 * Math.floor(j / 2), 5, pale, teal)) : '')
        )
      ) +
        arrow(141, 58, 219, 58, gray) +
        t(180, 41, i ? '加 Ar' : '压缩', i ? teal : rust) +
        t(75, 117, 'V', teal, 16) +
        t(288, 117, i ? 'V' : 'V/2', rust, 16),
      130
    )
  A['C10-4'] = (i) =>
    pic(
      i ? '四氧化二氮解离吸热，增加温度。' : '合成氨放热，增加温度。',
      b(25, 29, 310, 75, sky, blue, 6) +
        t(180, 56, i ? 'N₂O₄(g)  ⇌  2NO₂(g)' : 'N₂(g) ＋ 3H₂(g)  ⇌  2NH₃(g)', ink, 16) +
        lab(117, 83, i ? '正向吸热' : '正向放热', 108, true) +
        t(238, 88, i ? '定容升温' : '恒压升温', teal) +
        rep(4, (j) => arrow(107 + j * 49, 6, 107 + j * 49, 22, rust, 1.5)),
      124
    )
})()
;(() => {
  const {
    ink,
    teal,
    gold,
    rust,
    gray,
    pale,
    warm,
    blue,
    sky,
    white,
    t,
    p,
    l,
    b,
    o,
    ellipse,
    rep,
    g,
    arrow,
    dim,
    lab,
    graph,
    pic,
    grid,
    wave,
    cup,
    drop,
    split,
    particle,
    compare,
    flow,
  } = plateKit
  const A = comparisonArt
  const { pipet, add, atom, tube } = twinChem
  A['C11-1'] = (i) =>
    i
      ? add('强酸将二元弱酸溶液的 pH 调到三。', '加入盐酸', 'H₂A 溶液', 'pH 调至 3')
      : pic(
          '将乙酸溶液用水稀释至原体积的十倍。',
          cup(37, 33, 76, 59, 0.3) +
            cup(234, 9, 94, 83, 0.83) +
            arrow(129, 59, 218, 59, gray) +
            t(173, 36, '只加水', teal) +
            t(75, 115, 'V　乙酸', teal) +
            t(281, 115, '10V', rust, 16),
          129
        )
  A['C11-2'] = (i) =>
    pic(
      i ? '醋酸钠溶于水，钠离子和乙酸根分散在溶液中。' : '氯化铵溶于水，铵根和氯离子分散在溶液中。',
      cup(56, 14, 248, 90, 0.8) +
        lab(116, 63, i ? 'Na⁺' : 'NH₄⁺', 74, true, 16) +
        t(181, 68, 'H₂O', blue, 14) +
        lab(251, 63, i ? 'CH₃COO⁻' : 'Cl⁻', 91, false, 16),
      121
    )
  A['C11-3'] = (i) =>
    i
      ? pic(
          '把钠离子和氢离子的正电荷相加，负电荷一边列出了氯离子和次氯酸根，还少一项。',
          rep(2, (k) => lab(74, 39 + 50 * k, ['Na⁺', 'H⁺'][k], 92, true, 16)) +
            rep(3, (k) => lab(285, 26 + 38 * k, ['Cl⁻', 'ClO⁻', '？'][k], 92, false, 16)) +
            p('M138 26h6v76h-6m81 0h-6V26h6', gray, 1.6) +
            t(179, 70, '＝', ink, 21),
          132
        )
      : pic(
          '含磷微粒的四种形式，逐次失去质子。',
          rep(4, (k) =>
            g(
              48 + k * 88,
              0,
              b(-37, 12, 74, 94, k % 2 ? warm : pale, 'none', 7) +
                t(0, 44, ['H₃PO₄', 'H₂PO₄⁻', 'HPO₄²⁻', 'PO₄³⁻'][k], ink, 15) +
                atom(0, 78, 'P', 15, teal)
            )
          ),
          121
        )
  A['C11-4'] = (i) =>
    i
      ? pic(
          '在 pH 为六时，弱碱占百分之八十八，共轭酸占百分之十二。',
          b(32, 48, 296, 35, warm, 'none', 2) +
            b(32, 48, 260.48, 35, pale, teal, 2) +
            t(141, 72, 'B　88%', teal, 17) +
            t(280, 27, 'BH⁺　12%', rust) +
            l(310, 34, 310, 48, rust, 1.6) +
            t(180, 111, 'pH＝6', ink, 15),
          123
        )
      : pic(
          'NaOH 已滴入理论中和体积的一半，此时溶液仍呈酸性。',
          b(43, 48, 274, 18, sky, blue, 2) +
            b(43, 48, 137, 18, pale, teal, 1) +
            rep(3, (k) => l(43 + k * 137, 43, 43 + k * 137, 71, k === 1 ? rust : gray, k === 1 ? 2 : 1)) +
            t(180, 28, 'pH＜7', rust, 16) +
            t(43, 94, '开始') +
            t(180, 94, '一半', rust) +
            t(317, 94, '当量点'),
          119
        )
  A['C11-5'] = (i) =>
    i
      ? pic(
          'pH 轴上标出铁除净与铜开始沉淀的两个界点。',
          arrow(25, 68, 332, 68, ink) +
            t(338, 56, 'pH', ink) +
            rep(
              2,
              (k) =>
                l(103 + k * 143, 35, 103 + k * 143, 80, k ? rust : teal, 2, '4 3') +
                t(103 + k * 143, 101, k ? '4.2' : '3.2', k ? rust : teal, 16) +
                t(103 + k * 143, 24, k ? '铜开始沉淀' : '铁已除净', k ? rust : teal)
            ),
          121
        )
      : pic(
          '氟化物开始沉淀时，二价金属离子和氟离子按一比二结合。',
          atom(51, 57, 'M²⁺', 24, rust, warm) +
            t(92, 64, '＋', ink, 18) +
            rep(2, (k) => atom(135, 33 + k * 49, 'F⁻', 18, blue, sky)) +
            arrow(172, 58, 230, 58, gray) +
            t(201, 40, '临界值', gray, 13) +
            lab(288, 57, 'MF₂ ↓', 92, false, 17),
          118
        )
})()
;(() => {
  const {
    ink,
    teal,
    gold,
    rust,
    gray,
    pale,
    warm,
    blue,
    sky,
    white,
    t,
    p,
    l,
    b,
    o,
    ellipse,
    rep,
    g,
    arrow,
    dim,
    lab,
    graph,
    pic,
    grid,
    wave,
    cup,
    drop,
    split,
    particle,
    compare,
    flow,
  } = plateKit
  const A = comparisonArt
  const { atom, oxid, quantity } = twinChem
  A['C12-1'] = (i) =>
    i
      ? pic(
          '银电极表面的氯化银不断积累，氯离子从溶液进入固体。',
          cup(34, 20, 176, 82, 0.78) +
            b(67, 7, 23, 84, gray, ink, 1) +
            b(91, 43, 14, 48, white, ink, 2) +
            t(79, 30, 'Ag', white, 13) +
            rep(
              2,
              (k) =>
                atom(171, 54 + k * 30, 'Cl⁻', 13, blue, white) +
                arrow(151, 54 + k * 30, 110, 54 + k * 30, teal)
            ) +
            p('M99 78v32h131', gray, 1.3) +
            t(242, 114, 'AgCl 层', ink, 14, 'start') +
            t(278, 51, '质量变化？', rust),
          129
        )
      : pic(
          '正极含锰物质由二氧化锰变成三氧化二锰。比较同样多的锰原子。',
          lab(77, 29, '2MnO₂', 105) +
            arrow(145, 59, 217, 59, gray) +
            lab(285, 29, 'Mn₂O₃', 105, true) +
            rep(2, (k) => rep(2, (j) => atom(52 + j * 49 + k * 208, 72, 'Mn', 16, k ? rust : teal))) +
            t(180, 112, '以相同数量的 Mn 为基准', gray, 13),
          122
        )
  A['C12-2'] = (i) =>
    i
      ? pic(
          '全铁电池两侧在放电时都生成亚铁离子。现在反向充电。',
          lab(78, 22, '左侧　Fe', 115) +
            lab(282, 22, '右侧　Fe³⁺', 115, true) +
            rep(
              2,
              (k) => arrow(78 + 204 * k, 42, 78 + 204 * k, 81, teal) + t(78 + 204 * k, 107, 'Fe²⁺', ink, 17)
            ) +
            t(180, 58, '图示放电', teal) +
            t(180, 86, '反向充电 ？', rust),
          122
        )
      : pic(
          '充电时，磷酸铁锂脱出锂离子，形成磷酸铁。',
          lab(67, 53, 'LiFePO₄', 112, false, 16) +
            arrow(132, 53, 222, 53, gray) +
            t(176, 35, '充电', teal) +
            lab(286, 53, 'FePO₄', 112, true, 16) +
            arrow(137, 65, 166, 87, blue) +
            atom(191, 96, 'Li⁺', 17, blue, sky) +
            t(276, 99, '电源哪一极？', rust),
          123
        )
  A['C12-3'] = (i) =>
    i
      ? compare(
          '还原二氧化碳时两种产物对应的电子份额。',
          ['产物', '电流效率', '每摩尔耗 e⁻'],
          [
            ['C₂H₄', '24%', '12 mol'],
            ['HCOO⁻', '8%', '2 mol'],
          ]
        )
      : oxid(
          '硝酸根被还原成氨，电子总量零点八摩尔。',
          'NO₃⁻',
          'NH₃',
          '阴极',
          '＋5 价',
          '−3 价',
          '0.80 mol e⁻'
        )
  A['C12-4'] = (i) =>
    pic(
      i ? '钢桩和铜片在海水中连接。' : '钢壳和锌块在海水中连接。',
      b(20, 50, 320, 61, sky, 'none', 4) +
        wave(20, 50, 320, 32, 3, blue) +
        p('M95 35V18H265V35', ink) +
        lab(180, 19, 'e⁻ 方向 ？', 105, true) +
        b(68, 31, 54, 70, gray, ink, 1) +
        b(238, 31, 54, 70, i ? '#b45536' : pale, ink, 1) +
        t(95, 73, i ? '钢桩' : '钢壳', white, 15) +
        t(265, 73, i ? 'Cu' : 'Zn', i ? white : ink, 16) +
        t(180, 91, '海水', blue),
      125
    )
})()
;(() => {
  const {
    ink,
    teal,
    gold,
    rust,
    gray,
    pale,
    warm,
    blue,
    sky,
    white,
    t,
    p,
    l,
    b,
    o,
    ellipse,
    rep,
    g,
    arrow,
    dim,
    lab,
    graph,
    pic,
    grid,
    wave,
    cup,
    drop,
    split,
    particle,
    compare,
    flow,
  } = plateKit
  const A = comparisonArt
  const { atom, ring } = twinChem
  const orbit = (x, y, number, count = -1, step = 24) =>
    rep(number, (k) =>
      g(
        x + step * k,
        y,
        b(0, 0, step - 1, 26, white, gray, 1) +
          (count >= 0 && k < count ? arrow(7, 21, 7, 5, teal, 1.4) : '') +
          (count >= 0 && number + k < count ? arrow(step - 8, 5, step - 8, 21, rust, 1.4) : '') +
          (count < 0 ? t((step - 1) / 2, 18, '?', gray) : '')
      )
    )
  A['C13-1'] = (i) =>
    pic(
      i
        ? '电子排布图中五个三 d 轨道有六个电子，四 s 轨道有两个电子，失去两个电子后的排布待求。'
        : '氩内层十八个电子，外面还有八个电子待分配。',
      t(51, 69, '[Ar]', ink, 17) +
        orbit(88, 48, 5, i ? 6 : -1, 31) +
        orbit(277, 48, 1, i ? 2 : -1, 31) +
        t(166, 35, '3d', teal, 16) +
        t(292, 35, '4s', rust, 16) +
        t(180, 107, i ? 'Fe　→　Fe²⁺ ＋ 2e⁻' : 'Fe　核外共 26 个电子', ink, 15),
      123
    )
  A['C13-2'] = (i) =>
    pic(
      i ? '镁和铝具有相同的满三 s 亚层，铝多一个三 p 电子。' : '氧和氟的二 p 轨道分别有四、五个电子。',
      t(119, 23, i ? '3s' : '2s', gray, 15) +
        t(231, 23, i ? '3p' : '2p', gray, 15) +
        rep(
          2,
          (k) =>
            t(57, 54 + k * 44, (i ? ['Mg', 'Al'] : ['O', 'F'])[k], ink, 16) +
            orbit(104, 35 + k * 44, 1, 2, 31) +
            orbit(186, 35 + k * 44, 3, i ? k : 4 + k, 31)
        ),
      119
    )
  A['C14-1'] = (i) =>
    pic(
      i ? '水分子中一个氧与两个氢成键，氧上还有两对孤电子。' : '二氧化硫中硫有两个成键方向和一对孤电子。',
      g(
        180,
        52,
        p(i ? 'M-55 42L0 0L55 42' : 'M-65 38L0 0L65 38', teal, 2.6) +
          atom(0, 0, i ? 'O' : 'S', 19, rust, warm) +
          rep(2, (k) => atom((i ? 55 : 65) * (k ? 1 : -1), i ? 42 : 38, i ? 'H' : 'O', 16, teal, pale)) +
          rep(i ? 2 : 1, (k) =>
            g(
              i ? -24 + 48 * k : 0,
              i ? -27 : -31,
              o(-4, 0, 2.4, blue, blue) + o(4, 0, 2.4, blue, blue),
              i ? (k ? 40 : -40) : 0
            )
          )
      ) +
        t(65, 28, '孤电子对', blue, 13) +
        l(101, 24, i ? 141 : 164, 22, blue, 1, '3 3') +
        t(300, 28, '成键方向', teal, 13) +
        l(277, 37, 227, 71, teal, 1, '3 3'),
      125
    )
  A['C14-2'] = (i) =>
    i
      ? pic(
          '氮原子连接两个相同的乙基，展示其中亚甲基和甲基。',
          ring(62, 59, 30) +
            l(92, 59, 120, 59) +
            t(132, 65, 'N', ink, 18) +
            rep(
              2,
              (k) =>
                l(142, 56 + k * 7, 183, 28 + 64 * k) +
                t(208, 33 + 64 * k, 'CH₂', teal, 17) +
                l(229, 28 + 64 * k, 259, 28 + 64 * k) +
                t(284, 33 + 64 * k, 'CH₃', rust, 17)
            ),
          120
        )
      : pic(
          '苯丙氨酸甲酯的连接示意，橙色碳原子与四个基团相连，不表示立体构型。',
          ring(57, 61, 29) +
            l(86, 61, 100, 61) +
            t(123, 67, 'CH₂', teal, 17) +
            l(144, 61, 169, 61) +
            atom(184, 61, 'C', 15, rust, warm) +
            p('M184 24v22m0 30v19M199 61h25') +
            t(184, 19, 'NH₂', ink, 16) +
            t(184, 113, 'H', ink, 16) +
            t(277, 67, 'COOCH₃', teal, 17),
          124
        )
  A['C14-3'] = (i) =>
    i
      ? pic(
          '氯化氢与碘化氢分子，示意碘原子的电子云范围较大。',
          rep(2, (k) =>
            g(
              75 + k * 161,
              54,
              ellipse(20, 0, k ? 74 : 52, k ? 42 : 32, k ? warm : pale, k ? rust : teal) +
                l(-15, 0, 40, 0, ink, 2.2) +
                atom(-15, 0, 'H', 11) +
                atom(k ? 47 : 37, 0, k ? 'I' : 'Cl', k ? 27 : 18, k ? rust : teal) +
                t(20, 61, k ? 'HI' : 'HCl', ink, 15)
            )
          ),
          127
        )
      : pic(
          '左边两个水分子，右边两个硫化氢分子。比较分子间的相互作用。',
          rep(2, (k) =>
            g(
              k * 174 + 61,
              58,
              rep(2, (j) =>
                g(
                  j * 74,
                  0,
                  p(k ? 'M-1 27L0 0L27 0' : 'M-7 26L0 0L27 0', ink, 2) +
                    atom(0, 0, k ? 'S' : 'O', 14, k ? rust : blue, k ? warm : sky) +
                    atom(k ? -1 : -7, k ? 27 : 26, 'H', 10) +
                    atom(27, 0, 'H', 10)
                )
              ) +
                l(39, 0, 57, 0, gray, 1.5, '2 4') +
                t(48, -16, '？', rust) +
                t(40, 54, k ? 'H₂S' : 'H₂O', ink, 15)
            )
          ) + l(188, 13, 188, 112, gray, 1, '3 4'),
          125
        )
  A['C15-1'] = (i) =>
    i
      ? pic(
          '石墨的两片六元环网络，层间作用较弱。',
          rep(2, (k) =>
            g(
              29 + k * 12,
              18 + 52 * k,
              rep(5, (j) => ring(31 + j * 27, 8 + (j % 2) * 15.59, 18, false, k ? teal : ink)) +
                t(243, 24, k ? '下层碳网' : '上层碳网', k ? teal : ink)
            )
          ) + arrow(225, 59, 304, 59, rust),
          127
        )
      : pic(
          '金刚石局部，中心碳向四个相邻碳成键。',
          g(
            120,
            63,
            p('M-43 -24L0 0L45 -16M0 0L-52 33') +
              p('M0 0L34 26L25 34Z', teal, 1.4, teal) +
              rep(4, (k) => atom([-43, 45, -52, 32][k], [-24, -16, 33, 34][k], 'C', 13)) +
              atom(0, 0, 'C', 14, teal, pale)
          ) +
            t(258, 55, '四个邻碳', ink, 16) +
            t(258, 88, '三维网络', teal),
          125
        )
})()
;(() => {
  const {
    ink,
    teal,
    gold,
    rust,
    gray,
    pale,
    warm,
    blue,
    sky,
    white,
    t,
    p,
    l,
    b,
    o,
    ellipse,
    rep,
    g,
    arrow,
    dim,
    lab,
    graph,
    pic,
    grid,
    wave,
    cup,
    drop,
    split,
    particle,
    compare,
    flow,
  } = plateKit
  const A = comparisonArt
  const { atom } = twinChem
  function cell(extra, vertices = false, r = 5) {
    const xy = ([x, y, z]) => [47 + 84 * x + 23 * y, 122 - 23 * y - 84 * z]
    const vertices3D = Array.from({ length: 8 }, (_, k) => [k % 2, (k >> 1) % 2, k >> 2])
    const pt = (coords, f = sky, c = blue, radius = r) => o(...xy(coords), radius, f, c, 1.6)
    const edge = (v, w, c = gray, s = 1.35, dash = 'none') => l(...xy(v), ...xy(w), c, s, dash)
    return (
      vertices3D
        .map((v) =>
          rep(3, (d) => {
            let w = v.slice()
            w[d] = 1
            const back = (v[1] || d === 1) && !v[2] && !v[0]
            return v[d] ? '' : edge(v, w, gray, 1.4, back ? '3 3' : 'none')
          })
        )
        .join('') +
      extra(pt, edge) +
      (vertices ? vertices3D.map((v) => pt(v)).join('') : '')
    )
  }
  const mid = [0.5, 0.5, 0.5]
  A['C15-2'] = (i) =>
    pic(
      i ? '硅原子在顶点与体心，钒原子只在面上，每面两个。' : '顶点与体心的镁离子，图中略去其他粒子。',
      cell(
        (dot) =>
          (i
            ? rep(3, (k) =>
                rep(2, (a) =>
                  rep(2, (m) => {
                    const v = mid.slice()
                    v[k] = a
                    v[(k + 1) % 3] = 0.25 + 0.5 * m
                    return dot(v, warm, rust, 4)
                  })
                )
              )
            : '') + dot(mid),
        true
      ) +
        o(195, 40, 5, sky, blue) +
        t(252, 45, i ? 'Si　顶点、体心' : 'Mg²⁺', blue) +
        (i ? o(195, 86, 5, warm, rust) + t(254, 91, 'V　各面 2 个', rust) : t(257, 89, '只标出镁离子', gray)),
      138
    )
  A['C15-3'] = (i) =>
    i
      ? pic(
          '菱形底面的两条边相等，夹角一百二十度，高与底面垂直。',
          p('M30 53H132L182 15H80ZM30 53V117H132V53M132 117L182 79V15L132 53Z', ink, 1.6, sky) +
            p('M30 117L80 79H182M80 79V15', gray, 1, 'none', '3 4') +
            p('M113 53Q112 37 143 44', rust, 1.6) +
            t(115, 33, '120°', rust, 13) +
            t(79, 134, 'a', teal, 16) +
            t(167, 117, 'a', teal, 16) +
            t(17, 90, 'c', ink, 16) +
            t(274, 52, '底面为菱形', teal, 15) +
            t(274, 86, '体积 ？', rust, 16),
          144
        )
      : pic(
          '一个晶胞内有八个钠和四个氦，按元素分类计数。',
          rep(2, (k) =>
            g(
              0,
              40 + k * 52,
              t(55, 5, k ? 'He' : 'Na', k ? rust : teal, 16) +
                rep(k ? 4 : 8, (j) => o(96 + 31 * j, 0, 10, k ? warm : pale, k ? rust : teal))
            )
          ) + t(275, 98, '每个晶胞', gray),
          130
        )
  A['C15-4'] = (i) =>
    pic(
      i ? '由立方体中心连到上侧后方顶点，边长为零点三倍 a。' : '由立方体左下角连到同一面中心，边长为 a。',
      cell((dot, line) => {
        const start = i ? mid : [0, 0, 0],
          end = i ? [1, 1, 1] : [0.5, 0, 0.5],
          k = [end[0], start[1], start[2]],
          m = [end[0], end[1], start[2]]
        return (
          line(start, k, teal, 2.1, '4 3') +
          (i ? line(k, m, teal, 2.1, '4 3') : '') +
          line(m, end, teal, 2.1, '4 3') +
          line(start, end, rust, 3) +
          dot(start, warm, rust) +
          dot(end, warm, rust)
        )
      }) +
        t(89, 141, i ? '0.30a' : 'a', ink, 16) +
        lab(261, 41, i ? '中心到顶点' : '顶点到面心', 133) +
        t(261, 89, '连线长度 ？', rust, 15),
      151
    )
  A['C15-5'] = (i) =>
    pic(
      i
        ? '硝普钠中的配离子含一个亚硝酰正离子和五个氰根作为配体。'
        : '中心铂与一分子二胺、一个草酸根和两个羟基配位。',
      (i ? '' : g(121, 72, p('M-43 -26Q-80 0 -43 26', teal, 3) + p('M43 -26Q80 0 43 26', rust, 3))) +
        rep(6, (k) => g(121, 72, g(0, 0, l(0, 0, 49, 0, gray, 1.5), 60 * k + (i ? 0 : 30)))) +
        rep(6, (k) => {
          const label = i ? (k === 5 ? 'NO⁺' : 'CN⁻') : ['O', 'OH', 'N', 'N', 'OH', 'O'][k]
          return g(
            121 + 51 * Math.cos((Math.PI * (k + (i ? 0 : 0.5))) / 3),
            72 + 51 * Math.sin((Math.PI * (k + (i ? 0 : 0.5))) / 3),
            i
              ? lab(0, 0, label, 46, k === 5, 13)
              : atom(0, 0, label, 14, k >= 4 ? teal : rust, k >= 4 ? pale : warm)
          )
        }) +
        atom(121, 72, i ? 'Fe' : 'Pt', 17) +
        t(268, 49, i ? '5 CN⁻ ＋ NO⁺' : '二胺　1 个', teal, 14) +
        t(268, 80, i ? '配离子总电荷' : '草酸根　1 个', ink) +
        t(268, 111, i ? '−2' : '羟基　2 个', rust, 15),
      142
    )
})()
;(() => {
  const {
    ink,
    teal,
    gold,
    rust,
    gray,
    pale,
    warm,
    blue,
    sky,
    white,
    t,
    p,
    l,
    b,
    o,
    ellipse,
    rep,
    g,
    arrow,
    dim,
    lab,
    graph,
    pic,
    grid,
    wave,
    cup,
    drop,
    split,
    particle,
    compare,
    flow,
  } = plateKit
  const A = comparisonArt
  const { flask, powder, ring } = twinChem
  A['C16-1'] = (i) =>
    i
      ? pic(
          '两个候选，环氧丙烷和丙酮。比较原子连接方式。',
          t(78, 21, 'O', rust, 16) +
            p('M72 27L48 54M85 27l20 27M60 66h29M123 66h16') +
            t(42, 72, 'CH₂', ink, 16) +
            t(106, 72, 'CH', ink, 16) +
            t(160, 72, 'CH₃', ink, 16) +
            t(282, 21, 'O', rust, 16) +
            p('M279 27v26M285 27v26M251 66h20M293 66h20') +
            t(282, 72, 'C', ink, 16) +
            t(229, 72, 'CH₃', ink, 16) +
            t(334, 72, 'CH₃', ink, 16) +
            t(93, 110, '环氧丙烷', teal) +
            t(282, 110, '丙酮', teal) +
            l(193, 9, 193, 115, gray, 1.2, '3 4'),
          125
        )
      : pic(
          '待测烃完全燃烧，两种产物各有零点二摩尔。',
          lab(75, 60, '纯烃 ＋ O₂', 122) +
            p('M143 60L184 26M143 60L184 94', gray, 1.4) +
            arrow(184, 26, 211, 26) +
            arrow(184, 94, 211, 94) +
            lab(283, 26, '0.20 mol CO₂', 129, true) +
            lab(283, 94, '0.20 mol H₂O', 129, false),
          122
        )
  A['C16-2'] = (i) =>
    pic(
      i
        ? '氢谱三组信号，从左到右积分为三比二比一，已排除重叠和交换。'
        : '质谱中分子离子对应的峰在质荷比四十六的位置。',
      p('M25 13V95H327', gray, 1.4) +
        (i
          ? rep(3, (k) =>
              g(
                79 + 92 * k,
                95,
                p(`M-19 0Q-4 0 -2 -${(3 - k) * 7}L0 -${(3 - k) * 17}L2 -${(3 - k) * 7}Q4 0 19 0`, teal, 1.7) +
                  lab(0, -74, '积分 ' + (3 - k), 76, false, 13)
              )
            ) + t(166, 117, '化学位移 δ　高场 →', gray, 13)
          : rep(7, (k) =>
              l(
                35 + 5 * [15, 26, 27, 29, 31, 45, 46][k],
                95,
                35 + 5 * [15, 26, 27, 29, 31, 45, 46][k],
                [77, 71, 42, 64, 18, 68, 46][k],
                k === 6 ? rust : teal,
                2.6
              )
            ) +
            t(265, 114, '46', rust) +
            t(321, 115, 'm/z', gray, 13) +
            t(268, 27, '分子离子', rust) +
            arrow(267, 31, 266, 42, rust, 1.3)),
      127
    )
  A['C16-3'] = (i) =>
    i
      ? pic(
          '水相在上，较重的溴苯相在下，打开活塞时下层先流出。',
          p('M86 9H114V18Q161 31 100 91Q39 31 86 18Z', ink, 2, white) +
            p('M76 32H124Q132 41 128 55H72Q68 41 76 32Z', blue, 1, sky) +
            p('M73 55H127L100 89Z', rust, 1, warm) +
            p('M100 90V117M87 101H113', ink, 3) +
            l(128, 42, 163, 42, blue, 1.3) +
            l(117, 67, 163, 84, rust, 1.3) +
            t(171, 47, '1.05 g/cm³', blue, 15, 'start') +
            t(171, 89, '1.49 g/cm³', rust, 15, 'start'),
          125
        )
      : pic(
          '黄花蒿浸取后过滤，滤渣为植物碎片，滤液流入烧杯。',
          p('M39 9H160L104 52V67L94 59V52Z', ink, 1.5, white) +
            p('M69 24H130L99 49Z', teal, 1.4, pale) +
            rep(5, (k) => ellipse(80 + 10 * k, 19 + (k % 2) * 5, 9, 4, pale, teal)) +
            drop(99, 76) +
            cup(57, 77, 84, 38, 0.43, pale) +
            t(237, 33, '黄花蒿残渣', ink) +
            t(237, 95, '石油醚提取液', teal) +
            l(130, 22, 182, 28, gray, 1.2, '3 3') +
            l(135, 103, 182, 92, gray, 1.2, '3 3'),
          123
        )
  const tree = (a, b) =>
    b.map(([m, n]) => l(...a[m], ...a[n])).join('') + a.map((v, i) => o(...v, 9, pale, teal, 1.8)).join('')
  A['C17-1'] = (i) =>
    i
      ? pic(
          '五个碳球，四个连续的碳上带一个甲基支链。',
          tree(
            [
              [82, 91],
              [148, 49],
              [214, 91],
              [280, 49],
              [148, 14],
            ],
            [
              [0, 1],
              [1, 2],
              [2, 3],
              [1, 4],
            ]
          ) + t(180, 120, '每个球代表一个碳', gray, 13),
          130
        )
      : pic(
          '图中有八个碳，两条支路上分别有一个和两个碳，找最长连续链。',
          tree(
            [
              [56, 57],
              [118, 57],
              [180, 57],
              [242, 57],
              [304, 57],
              [118, 16],
              [242, 99],
              [304, 99],
            ],
            [
              [0, 1],
              [1, 2],
              [2, 3],
              [3, 4],
              [1, 5],
              [3, 6],
              [6, 7],
            ]
          ) + t(116, 107, '每个球代表一个碳', gray, 13),
          125
        )
  A['C17-2'] = (i) =>
    pic(
      i ? '内部双键两端的碳链 R 和 R′ 在同一侧。' : '乙烯基右端碳原子连接两个氢。',
      p('M148 57H212M148 64H212', teal, 2.6) +
        p('M125 53L84 30M125 68L84 94M235 53L276 30M235 68L276 94') +
        t(137, 67, 'C', teal, 18) +
        t(223, 67, 'C', teal, 18) +
        t(69, 29, 'R', rust, 17) +
        t(291, 29, i ? 'R′' : 'H', i ? rust : ink, 17) +
        t(69, 104, 'H', ink, 17) +
        t(291, 104, 'H', ink, 17),
      121
    )
  A['C17-3'] = (i) =>
    i
      ? pic(
          '苯与液溴在溴化铁催化下取代，另一产物待定。',
          ring(54, 60, 33) +
            t(119, 66, '＋ Br₂', rust, 16) +
            arrow(156, 60, 205, 60, gray) +
            t(181, 45, 'FeBr₃', teal) +
            ring(248, 60, 30) +
            l(278, 60, 299, 60) +
            t(315, 65, 'Br', rust, 16) +
            t(280, 113, '＋ ？', ink, 16),
          124
        )
      : pic(
          '苯与甲苯分别萃取溴水中的溴，上层有色。',
          rep(2, (k) =>
            g(
              89 + k * 181,
              8,
              p('M0 0V77a13 13 0 0 0 26 0V0', ink, 2) +
                p('M2 54V77a11 11 0 0 0 22 0V54Z', 'none', 1, sky) +
                b(2, 27, 22, 27, '#eb9543', 'none', 0) +
                ring(-38, 42, 17) +
                (k ? l(-55, 42, -71, 42) + t(-91, 48, 'CH₃') : '') +
                t(11, 110, k ? '甲苯' : '苯', teal)
            )
          ),
          128
        )
})()
;(() => {
  const {
    ink,
    teal,
    gold,
    rust,
    gray,
    pale,
    warm,
    blue,
    sky,
    white,
    t,
    p,
    l,
    b,
    o,
    ellipse,
    rep,
    g,
    arrow,
    dim,
    lab,
    graph,
    pic,
    grid,
    wave,
    cup,
    drop,
    split,
    particle,
    compare,
    flow,
  } = plateKit
  const A = comparisonArt
  const { ring } = twinChem
  A['C18-1'] = (i) =>
    i
      ? pic(
          '溴乙烷和氢氧化钠的乙醇溶液加热，反应后的溴在哪一相？',
          cup(41, 43, 88, 64) +
            t(85, 91, '反应液', rust, 15) +
            t(85, 25, 'CH₃CH₂Br', ink, 17) +
            arrow(100, 60, 169, 17, teal, 1.6) +
            t(188, 25, '乙烯 ↑', teal, 15, 'start') +
            lab(240, 67, 'NaOH 乙醇溶液', 145, true) +
            t(240, 107, '加热', ink),
          121
        )
      : pic(
          '三氯丙烷的三个碳分别连有一个氯。碳骨架保留。',
          rep(
            3,
            (k) =>
              t(87 + k * 93, 35, 'Cl', rust, 16) +
              l(82 + k * 93, 41, 82 + k * 93, 62) +
              t(87 + k * 93, 81, k === 1 ? 'CH' : 'CH₂', ink, 17)
          ) +
            p('M111 75h48M201 75h48') +
            t(180, 113, 'NaOH 水溶液，加热', teal),
          126
        )
  A['C18-2'] = (i) =>
    i
      ? pic(
          '苯甲醇的苯环连着一个带羟基的亚甲基。',
          ring(64, 61, 33) +
            l(97, 61, 121, 61) +
            t(143, 67, 'CH₂', teal, 17) +
            l(162, 61, 181, 61) +
            t(203, 67, 'OH', rust, 17) +
            arrow(235, 61, 303, 61, gray) +
            t(269, 43, 'CuO', ink, 15) +
            t(269, 89, '加热', ink) +
            t(327, 69, '？', rust, 18),
          121
        )
      : pic(
          '苯酚的羟基直接连芳环，苯甲醇的羟基连到侧链。',
          ring(69, 51, 33) +
            l(102, 51, 127, 51) +
            t(148, 57, 'OH', rust, 17) +
            t(95, 108, '苯酚') +
            ring(223, 51, 33) +
            l(256, 51, 275, 51) +
            t(294, 57, 'CH₂', teal, 16) +
            l(311, 51, 319, 51) +
            t(336, 57, 'OH', rust, 16) +
            t(266, 108, '苯甲醇') +
            l(177, 14, 177, 111, gray, 1, '4 3'),
          121
        )
  A['C18-3'] = (i) =>
    i
      ? pic(
          '葡萄糖的环状和链状结构能相互转化。环上仅标出氧的位置。',
          ring(67, 61, 37, false) +
            o(85.5, 29, 12, white, 'none') +
            t(85.5, 34, 'O', rust, 17) +
            arrow(126, 54, 187, 54, teal) +
            arrow(187, 68, 126, 68, teal) +
            t(278, 64, 'HOCH₂(CHOH)₄CHO', ink, 14) +
            t(68, 117, '环状骨架', teal) +
            t(270, 117, '开链形式', teal),
          130
        )
      : pic(
          '乙醛的一个醛基发生氧化，银离子得到电子形成金属银。',
          t(67, 67, 'CH₃', ink, 17) +
            l(89, 61, 113, 61) +
            t(126, 67, 'C', rust, 17) +
            p('M123 45V26M129 45V26M139 61h23') +
            t(126, 20, 'O', rust, 17) +
            t(174, 67, 'H', rust, 17) +
            t(115, 107, '0.010 mol 乙醛', ink) +
            arrow(196, 61, 246, 61, gray) +
            t(296, 67, 'Ag ↓', teal, 18) +
            t(298, 107, '？ mol', teal),
          123
        )
  A['C18-4'] = (i) =>
    i
      ? pic(
          '七叶亭的两个酚羟基和内酯环。环上酯氧与芳环直接相连。',
          g(
            142,
            61,
            ring(0, 0, 39, true, ink, 30) +
              p('M33.8 -19.5L56 -32M78 -32L101 -19.5V19.5L67.5 39L33.8 19.5') +
              l(94, 16, 67.5, 31.5) +
              t(67.5, -31, 'O', rust, 17) +
              l(101, -23, 125, -37, rust) +
              l(105, -16, 129, -30, rust) +
              t(142, -33, 'O', rust, 17) +
              rep(
                2,
                (k) =>
                  l(-33.8, k ? 19.5 : -19.5, -63, k ? 36 : -36, teal) + t(-84, k ? 44 : -32, 'HO', teal, 16)
              )
          ) + t(277, 108, '内酯环', rust),
          121
        )
      : pic(
          '含有一个酯键的五元内酯模型。开环后产生羧酸盐和普通醇羟基。',
          g(
            142,
            10,
            p('M-35 38L-10 18M10 18L38 38L24 83H-24L-35 38') +
              t(0, 21, 'O', rust, 17) +
              l(38, 34, 64, 12, rust) +
              l(43, 39, 69, 17, rust) +
              t(82, 14, 'O', rust, 17)
          ) +
            t(278, 69, '碱性水解', teal) +
            t(278, 98, '耗碱 ？', rust),
          121
        )
  A['C18-5'] = (i) =>
    i
      ? flow(
          '酚转成含苄基的醚，末步再回到酚。',
          ['Ar—OH', 'Ar—O—Bn', 'Ar—OH'],
          ['反应前', '暂时保护', '脱保护后'],
          ['', 'Bn 为苄基', '']
        )
      : flow(
          '氨基暂时引入 Boc，末步再恢复。',
          ['R—NH₂', 'R—NH—Boc', 'R—NH₂'],
          ['反应前', '引入 Boc', '末步'],
          ['', '处理其他位点', '']
        )
})()
;(() => {
  const {
    ink,
    teal,
    gold,
    rust,
    gray,
    pale,
    warm,
    blue,
    sky,
    white,
    t,
    p,
    l,
    b,
    o,
    ellipse,
    rep,
    g,
    arrow,
    dim,
    lab,
    graph,
    pic,
    grid,
    wave,
    cup,
    drop,
    split,
    particle,
    compare,
    flow,
  } = plateKit
  const A = comparisonArt
  const { atom } = twinChem
  A['C19-1'] = (i) =>
    i
      ? pic(
          '蔗糖分解为两份单糖，麦芽糖也分解成两份单糖。比较生成葡萄糖的份数。',
          rep(2, (k) =>
            g(
              0,
              k * 57,
              lab(66, 32, k ? '麦芽糖' : '蔗糖', 93, k) +
                arrow(124, 32, 219, 32, gray) +
                t(171, 21, '＋ H₂O', teal) +
                rep(
                  2,
                  (j) => b(233 + 62 * j, 14, 40, 36, sky, blue, 12) + t(253 + 62 * j, 37, '？', ink, 14)
                ) +
                t(284, 37, '＋', ink, 13)
            )
          ),
          121
        )
      : pic(
          '示意多糖链和断开连接后得到的若干单元。',
          rep(6, (k) =>
            g(
              180 + (k - 2.5) * 45,
              29,
              b(-14, -15, 28, 28, pale, teal, 7) + (k !== 5 ? l(14, -1, 31, -1, teal, 2) : '')
            )
          ) +
            arrow(180, 51, 180, 75, gray) +
            t(219, 68, '水解', teal) +
            rep(6, (k) => b(180 + (k - 2.5) * 53 - 14, 85, 28, 28, warm, rust, 7)),
          125
        )
  A['C19-2'] = (i) =>
    i
      ? pic(
          '两条独立肽链，分别含二十一和三十个残基，每个圆点表示一个残基。',
          rep(2, (k) =>
            g(
              0,
              35 + 55 * k,
              t(47, 4, k ? 'B 链' : 'A 链') +
                rep(k ? 30 : 21, (j) =>
                  o(82 + j * 8.8, 6 * Math.sin((Math.PI * j) / 7), 3.9, k ? warm : pale, k ? rust : teal)
                ) +
                t(179, -16, k ? '30 个残基' : '21 个残基', k ? rust : teal, 13)
            )
          ),
          116
        )
      : pic(
          '两个甘氨酸分子中间脱水形成肽键，比较两端基团。',
          rep(2, (k) => g(93 + 174 * k, 33, t(0, 2, 'H₂N—CH₂—COOH', ink, 15))) +
            p('M124 46v9h85v-9', rust) +
            arrow(166, 56, 166, 77, rust) +
            t(205, 77, '−H₂O', rust) +
            t(180, 105, '？—CH₂—CO—NH—CH₂—？', teal, 17),
          121
        )
  A['C19-3'] = (i) =>
    i
      ? pic(
          '戊糖环的二撇位连接氢，并可辨认出胸腺嘧啶。',
          g(
            120,
            56,
            p('M-45 -21L-30 29H30L45 -21M45 -21L12 -33M-12 -33L-45 -21') +
              t(0, -29, 'O', ink, 17) +
              l(45, -21, 85, -21) +
              lab(140, -21, '胸腺嘧啶', 108) +
              l(30, 29, 30, 46, rust) +
              t(30, 64, 'H', rust, 16) +
              t(55, 42, '2′', rust, 15) +
              p('M-45 -21L-60 -43M-30 29V55', gray, 1.7) +
              t(139, 42, '2′ 位接 H', teal, 15)
          ),
          132
        )
      : pic(
          '一个单元由磷酸、戊糖和碱基三部分连接，重复连接形成链。',
          rep(2, (k) =>
            g(
              23 + k * 165,
              54,
              o(8, 0, 18, sky, blue) +
                t(8, 5, '磷酸', ink, 13) +
                l(26, 0, 46, 0) +
                p('M48 -17H84L92 9L66 31L40 9Z', teal, 1.5, pale) +
                t(66, 5, '戊糖', teal, 13) +
                l(87, -3, 99, -16) +
                lab(122, -20, '碱基', 49, true, 13) +
                (k === 0 ? p('M78 24Q120 59 166 18', gray, 1.4) : '')
            )
          ) + t(183, 118, '一段核酸链', gray),
          130
        )
  A['C20-1'] = (i) =>
    pic(
      i ? '聚苯乙烯链节，苯基挂在第二个主链碳上。' : '聚氯乙烯链节，氯挂在第二个主链碳上。',
      p('M75 9H67V62H75M267 9H275V62H267') +
        t(289, 73, 'n', ink, 15) +
        p('M53 35H110M157 35H194M234 35H286M207 49V69') +
        t(133, 41, 'CH₂', teal, 17) +
        t(212, 41, 'CH', teal, 17) +
        (i ? t(207, 88, 'C₆H₅', rust, 17) : t(207, 88, 'Cl', rust, 17)) +
        t(125, 107, '单体 ？', gray),
      122
    )
  A['C20-2'] = (i) =>
    i
      ? pic(
          '两处酯键中间有氧、两个亚甲基和氧，需反推对应的二元醇。',
          t(46, 65, '—CO', ink, 16) +
            t(314, 65, 'CO—', ink, 16) +
            t(180, 65, 'O—CH₂—CH₂—O', teal, 18) +
            l(68, 59, 104, 59) +
            l(256, 59, 292, 59) +
            rep(2, (k) => l(84 + 192 * k, 27, 84 + 192 * k, 96, rust, 1.5, '4 4')) +
            t(180, 101, '醇的片段', teal),
          120
        )
      : pic(
          '十个乳酸分子连成一条链，首尾分别保留羟基和羧基。',
          t(180, 24, 'HO—CH(CH₃)—COOH', teal, 16) +
            arrow(179, 34, 179, 58, gray) +
            rep(
              10,
              (k) =>
                o(68 + 25 * k, 78, 9, pale, teal) +
                (k === 9 ? '' : l(77 + 25 * k, 78, 84 + 25 * k, 78, teal, 2))
            ) +
            t(36, 83, 'HO—', rust, 14) +
            t(327, 83, '—COOH', rust, 14) +
            t(179, 115, '10 份乳酸连成 1 条开链', ink, 14),
          130
        )
  A['C21-1'] = (i) =>
    i
      ? pic(
          '水合盐失水时损失的质量约为原质量的百分之十二。',
          b(25, 29, 310, 43, sky, blue, 3) +
            b(25, 29, 272.8, 43, pale, teal, 3) +
            t(144, 55, '无水盐　262 g/mol', teal, 15) +
            t(316, 55, '水', blue, 15) +
            t(272, 106, '失重约 12%', rust) +
            l(316, 76, 316, 88, rust),
          120
        )
      : flow(
          '由硫酸钡反算二水氯化钡。',
          ['含水盐样品', 'Ba²⁺', 'BaSO₄'],
          ['0.5000 g', '定量转化', '0.4660 g'],
          ['244 g/mol', '钡守恒', '233 g/mol']
        )
  A['C22-1'] = (i) =>
    i
      ? pic(
          '石灰窑中两条二氧化碳来源相加。',
          rep(
            2,
            (k) =>
              lab(93, 30 + 60 * k, k ? '燃料碳　0.60 kmol' : 'CaCO₃　0.90 kmol', 155, k) +
              arrow(181, 30 + 60 * k, 246, 55 + 10 * k, gray)
          ) + lab(300, 60, 'CO₂ ？', 90, false, 17),
          122
        )
      : pic(
          '燃料中的碳与氧结合成二氧化碳，碳原子数不变。',
          atom(51, 59, 'C', 19) +
            t(51, 107, '12 kg', teal) +
            t(90, 65, '＋', ink, 17) +
            rep(2, (k) => atom(126 + k * 32, 59, 'O', 16, blue, sky)) +
            arrow(183, 59, 219, 59, gray) +
            rep(3, (k) =>
              atom(246 + k * 36, 59, k === 1 ? 'C' : 'O', 17, k === 1 ? ink : blue, k === 1 ? white : sky)
            ) +
            t(282, 107, '？ kg', rust),
          121
        )
  A['C23-1'] = (i) =>
    i
      ? pic(
          '铁锅烹调的菜里检出了少量铁。',
          p('M47 45Q97 139 147 45H47M146 44L184 25', ink, 4, pale) +
            p('M52 50H142Q98 117 52 50', teal, 1.3, sky) +
            rep(3, (k) => o(82 + 16 * k, 60, 5, warm, rust)) +
            t(98, 113, '铁锅烹调', ink) +
            arrow(168, 68, 213, 68, gray) +
            lab(274, 67, '检出少量铁', 113, true),
          124
        )
      : pic(
          '酸度计分别读取两种盐溶液的 pH。',
          rep(2, (k) =>
            g(
              98 + k * 164,
              0,
              cup(-46, 35, 92, 56) +
                b(-4, 27, 8, 51, gray, ink, 2) +
                lab(0, 19, 'pH ？', 84, k) +
                t(0, 117, k ? 'NaNO₃' : 'KCl', ink, 16)
            )
          ),
          126
        )
})()
;(() => {
  const {
    ink,
    teal,
    gold,
    rust,
    gray,
    pale,
    warm,
    blue,
    sky,
    white,
    t,
    p,
    l,
    b,
    o,
    ellipse,
    rep,
    g,
    arrow,
    dim,
    lab,
    graph,
    pic,
    grid,
    wave,
    cup,
    drop,
    split,
    particle,
    compare,
    flow,
  } = plateKit
  const A = comparisonArt
  const { oxid, quantity, add } = twinChem
  A['C24-1'] = (i) =>
    i
      ? oxid(
          '碲化钠氧化，钠保持一价，比较碲的平均价态。',
          'Na₂Te',
          'Na₂Te₂',
          '氧化',
          '2 Na',
          '2 Na',
          'Te 的价态 ？'
        )
      : oxid(
          '氧化铁变为羟基氧化铁，比较铁的价态。',
          'Fe₂O₃',
          'FeO(OH)',
          '处理后',
          '3 个 O²⁻',
          'O²⁻ 和 OH⁻',
          'Fe 的价态 ？'
        )
  A['C24-2'] = (i) =>
    i
      ? pic(
          '胆矾晶体的表面附有少量母液，需要选择洗涤条件。',
          p('M40 33H148L100 80V110L89 101V80Z', ink, 1.5, white) +
            rep(4, (k) => g(69 + 16 * k, 43 + 7 * (k % 2), b(-5, -7, 12, 16, sky, blue, 1), k * 22)) +
            drop(96, 19) +
            t(206, 27, '洗涤用水', teal) +
            l(126, 51, 172, 63, blue, 1.4, '3 3') +
            t(245, 69, '易溶晶体', blue, 15) +
            t(249, 103, '水量和温度 ？', rust),
          121
        )
      : pic(
          '上清液中铁离子浓度与除铁判据对比。',
          cup(34, 13, 95, 91, 0.83) +
            p('M35 93L48 83L79 91L101 84L127 89V102H35Z', rust, 1.5, warm) +
            t(240, 30, 'pH＝3', ink, 16) +
            l(106, 54, 154, 54, gray, 1.2, '3 4') +
            t(239, 60, '2.7×10⁻⁶ mol/L', teal, 16) +
            t(242, 94, '限值  1.0×10⁻⁵ mol/L', rust, 14),
          121
        )
  A['C24-3'] = (i) =>
    pic(
      i ? '清澈的明矾过饱和溶液中还没有明显晶体。' : '浓缩后的母液中杂盐已经析出，目标物仍在液相。',
      cup(41, 24, 117, 80, 0.88) +
        (i ? '' : rep(8, (k) => g(52 + k * 13, 96 - (k % 3) * 2, b(-4, -5, 8, 10, warm, rust, 1), 30 * k))) +
        t(254, 46, i ? '过饱和明矾溶液' : '目标盐已溶解', teal, 15) +
        t(254, 90, i ? '尚无晶体析出' : '杂盐已经析出', rust, 15) +
        l(149, 43, 183, 43, teal, 1, '3 4') +
        (i ? '' : l(149, 92, 183, 87, rust, 1, '3 4')),
      123
    )
  A['C25-1'] = (i) =>
    i
      ? flow(
          '一摩尔硫化氢最终对应一摩尔氧化铜。',
          ['H₂S', 'CuS', 'CuO'],
          ['气体', '定量沉淀', '称量'],
          ['？ mol', '1∶1', '1.584 g']
        )
      : pic(
          '混有少量氯化氢的二氧化碳气体经过洗气瓶，长管进短管出。',
          p('M154 26V39L126 58V110H234V58L206 39V26Z', ink, 1.8, white) +
            b(128, 68, 104, 40, sky, 'none', 0) +
            b(149, 21, 62, 9, gray, ink, 1) +
            p('M41 13H164V98M196 50V13H306', ink, 2.8) +
            arrow(38, 13, 71, 13, teal, 2.6) +
            arrow(301, 13, 328, 13, teal, 2.6) +
            rep(3, (k) => o(172 + (k % 2) * 7, 97 - k * 10, 3, white, blue)) +
            t(66, 46, 'CO₂ ＋ HCl', ink, 15) +
            t(302, 46, 'CO₂', teal, 16) +
            t(205, 97, '？', rust, 17),
          123
        )
  A['C25-2'] = (i) =>
    i
      ? compare(
          '等量氧化剂和等体积水样，回滴剩余量。',
          ['水样', '初始氧化剂', '回滴体积'],
          [
            ['甲', '相同', '15 mL'],
            ['乙', '相同', '10 mL'],
          ]
        )
      : pic(
          '每摩尔碘酸根与三摩尔硫对应，给出标准液浓度及体积。',
          lab(85, 35, '0.002000 mol/L', 147) +
            t(85, 75, '10.00 mL', ink, 16) +
            arrow(169, 56, 242, 56, gray) +
            t(206, 38, '1∶3', rust, 16) +
            lab(289, 56, 'S', 68, true, 16) +
            t(85, 107, 'IO₃⁻', teal, 16) +
            t(289, 107, '？ mg', rust),
          123
        )
  A['C25-3'] = (i) =>
    i
      ? pic(
          '大理石和稀盐酸产生气体，检验能否使高锰酸钾溶液褪色。',
          b(12, 23, 135, 76, pale, 'none', 5) +
            t(80, 55, '大理石', teal, 16) +
            t(80, 83, '＋ 稀盐酸', ink) +
            arrow(155, 61, 220, 61, gray) +
            t(186, 47, '气体', gray) +
            cup(242, 14, 83, 74, 0.76, '#914c9c') +
            t(281, 112, '酸性 KMnO₄', ink),
          123
        )
      : pic(
          '水果提取液与新制氢氧化铜在碱性环境下加热，出现砖红色沉淀。',
          cup(37, 24, 95, 71, 0.76, '#99d5ed') +
            t(87, 115, '新制 Cu(OH)₂', blue) +
            arrow(144, 59, 216, 59, gray) +
            t(180, 40, '加热', rust) +
            cup(228, 24, 95, 71, 0.76) +
            p('M230 84Q258 68 275 82Q303 78 321 81V93H230Z', rust, 1, rust) +
            t(275, 115, '砖红色沉淀', rust),
          127
        )
  A['C26-1'] = (i) =>
    i
      ? pic(
          '两个三价镧的位置被四价铈替代，用锂离子空位补偿。',
          rep(2, (k) =>
            g(
              82 + k * 196,
              0,
              rep(
                2,
                (j) =>
                  b(-48 + j * 52, 15, 44, 37, k ? warm : pale, 'none', 6) +
                  t(-26 + j * 52, 39, k ? 'Ce⁴⁺' : 'La³⁺', k ? rust : teal, 15)
              ) + t(0, 96, k ? 'Li⁺ 空位数 ？' : '原有格点', ink)
            )
          ) + arrow(147, 33, 211, 33, teal),
          121
        )
      : pic(
          '钠占有率零点七，氧对一个钨的比例为三比一。',
          t(177, 31, 'Na₀.₇₀WO₃', ink, 20) +
            rep(
              10,
              (k) =>
                o(44 + k * 30, 68, 10, k < 7 ? pale : white, k < 7 ? teal : gray) +
                t(44 + k * 30, 73, k < 7 ? '+' : '', teal)
            ) +
            t(177, 107, '10 个钠位中有 7 个被占据', gray),
          121
        )
  A['C26-2'] = (i) =>
    i
      ? pic(
          '反应气体的系数由三份变两份，反应放热。',
          t(180, 26, '2SO₂(g) ＋ O₂(g)  ⇌  2SO₃(g)', ink, 16) +
            lab(85, 78, 'ΔH＜0', 114, true, 16) +
            arrow(169, 78, 209, 78, gray) +
            t(277, 63, '改变条件', teal) +
            t(277, 95, '转化率 ？', rust),
          121
        )
      : pic(
          '实测值先低于平衡值，达到图示区间后两者重合。',
          b(196, 10, 123, 91, pale, 'none', 2) +
            arrow(50, 101, 319, 101, gray) +
            arrow(50, 101, 50, 6, gray) +
            t(35, 25, 'α', ink, 16) +
            p('M52 24Q146 21 196 36Q255 53 305 70', teal, 3) +
            p('M52 96C101 96 139 22 196 36Q255 53 305 70', rust, 2.3, 'none', '4 4') +
            t(86, 17, '平衡', teal, 13) +
            t(136, 85, '实测', rust, 13) +
            t(259, 31, '重合区间', teal, 13) +
            t(331, 107, 'T'),
          122
        )
})()
;
// pairs.js
'use strict'
const pairOrders = [
  [1, 0, 2],
  [0, 1, 2],
  [2, 0, 1],
  [0, 2, 1],
  [2, 1, 0],
  [1, 2, 0],
]
function blankPair(previous = {}) {
  return {
    answers: [-1, -1, -1],
    weak: previous.weak || 0,
    rounds: previous.rounds || 0,
    best: previous.best || 0,
    day: today(),
    seed: Math.floor(Math.random() * 216),
  }
}
function validPairs(entries) {
  if (entries === undefined) return true
  if (!entries || typeof entries !== 'object' || Array.isArray(entries)) return false
  return Object.entries(entries).every(
    ([id, x]) =>
      comparisons[id] &&
      x &&
      ['weak', 'best', 'rounds', 'day', 'seed'].every((k) => Number.isSafeInteger(x[k]) && x[k] >= 0) &&
      x.weak < 8 &&
      x.best <= 3 &&
      x.seed < 216 &&
      Array.isArray(x.answers) &&
      x.answers.length === 3 &&
      x.answers.every((n) => [-1, 0, 1, 2].includes(n)) &&
      (x.answers[2] === -1 || (x.answers.every((n) => n !== -1) && x.rounds > 0))
  )
}
function pendingComparisons() {
  const list = []
  for (const [id, rec] of Object.entries(db.pairs)) {
    const pair = comparisons[id],
      s = pair?.s
    if (s?.sub !== ss() || !rec.weak) continue
    pair.tasks.forEach((task, i) => {
      if (rec.weak & (1 << i))
        list.push({
          key: id + '~pair' + i,
          code: s.code,
          day: rec.day,
          kind: '真题对读',
          title: task.caption,
          text: task.prompt,
          s,
          task,
          i,
          pair,
        })
    })
  }
  return list
}
// Notebook attempts clear a misconception independently. Never rewrite an earlier score.
function correctComparison(pair, i, k) {
  const rec = db.pairs[pair.id]
  if (!rec) return
  logStudy('check', k === pair.tasks[i].key, 1, pair.s.sub)
  if (k === pair.tasks[i].key) rec.weak &= ~(1 << i)
  rec.day = today()
  save()
}
function pairProgress(id) {
  const rec = db.pairs[id]
  const read = rec?.answers.filter((n) => n !== -1).length || 0
  return rec?.weak
    ? '待辨析'
    : read > 0 && read < 3
      ? '继续 ' + read + '/3'
      : rec?.rounds
        ? '已完成'
        : '未开始'
}
function pairDoor(s) {
  const pair = comparisons[s.id]
  if (!pair) return ''
  return btn(
    `<span><small>真题对读　·　${pairProgress(s.id)}</small><b>${esc(pair.title)}</b></span>${icon('arrow', 18)}`,
    'go:pairs/' + s.sub + '/' + s.id,
    'pair-door'
  )
}
function comparisonList() {
  return Object.values(comparisons)
    .filter((p) => p.s.sub === ss())
    .sort((a, b) => byFocus(a.s, b.s))
}
let compareFilter = 'all'
const compareSearch = { P: '', C: '' }
function pairsIndex() {
  const all = comparisonList()
  const done = all.filter((p) => db.pairs[p.id]?.rounds).length,
    weak = all.filter((p) => db.pairs[p.id]?.weak).length
  if (!weak && compareFilter === 'weak') compareFilter = 'all'
  const active = all
    .filter((p) => db.pairs[p.id]?.answers[2] === -1 && db.pairs[p.id].answers.some((k) => k !== -1))
    .sort((a, b) => db.pairs[b.id].day - db.pairs[a.id].day)[0]
  const lead =
    active || all.find((p) => db.pairs[p.id]?.weak) || all.find((p) => !db.pairs[p.id]?.rounds) || all[0]
  const start = lead
    ? action(
        active ? '继续对读' : weak ? '订正判断' : done === all.length ? '回看对读' : '开始对读',
        !active && weak ? 'go:errors/checks/' + ss() : 'go:pairs/' + ss() + '/' + lead.id
      )
    : ''
  $('app').innerHTML = `
 <div class="lessontrail">${btn(icon('back', 16) + '返回真题库', 'go:exams/' + ss(), 'text muted')}<small>完成 ${done} / ${all.length} 组</small></div>
 ${title(subjects[ss()] + '真题对读', '两道真题提炼出的条件判断，最后做一道迁移题。', start)}
 <div class="tools pair-tools"><div class="segments">${[
   ['all', '全部'],
   ['new', '未完成'],
   ['weak', '待辨析 ' + weak],
 ]
   .map(([id, text]) => btn(text, 'compareFilter:' + id, id === compareFilter ? 'active' : ''))
   .join('')}</div>
 <label class="search">${icon('search')}<input type="search" id="pairSearch" value="${esc(compareSearch[ss()])}" placeholder="考点、题干、年份、地区" aria-label="搜索考点、题干、年份与地区"></label>
 </div><section id="pairList"></section>`
  const refresh = () => {
    compareSearch[ss()] = $('pairSearch').value.slice(0, 120)
    const terms = compareSearch[ss()].trim().split(/\s+/).map(searchKey)
    const list = all.filter(({ s, id, tasks, title }) => {
      const pass =
        compareFilter === 'weak' ? db.pairs[id]?.weak : compareFilter === 'new' ? !db.pairs[id]?.rounds : true
      if (!pass) return false
      const data = searchKey(
        [
          s.id,
          s.name,
          s.ch.title,
          title,
          ...tasks.map((t) => (t.item ? examLabel(t.item) : '') + t.caption + t.prompt),
        ].join(' ')
      )
      return terms.every((term) => data.includes(term))
    })
    $('pairList').className = list.length ? 'pair-list' : ''
    $('pairList').innerHTML =
      list
        .map(({ s, id, tasks, title }) => {
          const refs = tasks.slice(0, 2).map(({ item }) => item.p.year + ' ' + item.p.region)
          const status = pairProgress(id)
          return btn(
            `${pixelArt(s.code, 37)}<span><small>${esc(s.name)}</small><b>${esc(title)}</b><small>${esc(refs.join('　/　'))}</small></span><span class="pair-state ${db.pairs[id]?.weak ? 'rust' : ''}">${status === '未开始' ? '' : status}${icon('right', 16)}</span>`,
            'go:pairs/' + ss() + '/' + id,
            'surface pair-tile'
          )
        })
        .join('') || blank('没有匹配的题组', '换个关键词或查看全部对读。', '全部对读', 'resetCompare')
  }
  $('pairSearch').oninput = refresh
  refresh()
}
handlers.resetCompare = () => {
  compareSearch[ss()] = ''
  handlers.compareFilter('all')
}
handlers.compareFilter = (mode) => {
  compareFilter = mode
  pairsIndex()
}
handlers.restartPair = (id) => {
  if (!comparisons[id]) return
  db.pairs[id] = blankPair(db.pairs[id])
  save()
  render()
}
function showPair(pair) {
  const { id, s, tasks, rule } = pair
  document.title = plainMath(pair.title) + ' · 真题对读 · 理化岛'
  const rec = db.pairs[id] || blankPair()
  const { answers, seed } = rec
  const order = (i) => pairOrders[Math.floor(seed / 6 ** i) % 6]
  const ready = () => answers[0] !== -1 && answers[1] !== -1
  const done = () => answers[2] !== -1
  const step = (task, i) => `<section tabindex="-1" id="choice${i}" class="surface pair-step">
 <div class="pair-line"><span><i>${['甲', '乙', '丙'][i]}</i>${esc(task.caption)}</span>${task.item ? `<small>${esc(examLabel(task.item))}</small>` : ''}</div>
 ${pairedFigure(pair, i)}
 <h2>${esc(task.prompt)}</h2>
 ${probeOptions(task, order(i))}<div class="pair-reveal"></div>
 ${task.item ? `<div class="pair-refs">${examSource(task.item)}${workLink(task.item)}${answerLetters(task.item) ? originalDoor(task.item) : task.item.p.extra ? '<small>补充材料</small>' : chemistrySource(task.item)?.choice ? '<small>原题仅研读</small>' : ''}</div>` : ''}</section>`
  $('app').innerHTML = `
 <div class="lessontrail">${btn(icon('back', 16) + '全部真题对读', 'go:pairs/' + ss(), 'text muted')}${btn(icon('book', 16) + esc(s.name), 'go:lesson/' + id, 'text')}</div>
 <div class="pair-heading">${pixelArt(s.code, 48)}<div><h1>${esc(pair.title)}</h1><p>按真题条件改编。两题都选好后，自动展开思路。</p></div><div id="pairSteps" role="status"></div></div>
 <div class="pair-side">${step(tasks[0], 0)}${step(tasks[1], 1)}</div>
 <div id="pairWait" role="status"></div><div id="pairLast" hidden>
 <div class="pair-takeaway" tabindex="-1">${pixelArt('idea', 32)}<div><h2>两题差在哪</h2><p>${esc(rule)}</p></div></div>
 ${step(tasks[2], 2)}
 <div id="pairOutcome" tabindex="-1"></div></div>`
  function select(i, k) {
    if ((i !== 2 && ready()) || (i === 2 && (!ready() || done()))) return
    answers[i] = k
    db.pairs[id] = rec
    rec.day = today()
    rec.when = Date.now()
    if (ready()) {
      const start = i === 2 ? 2 : 0
      for (let j = start; j <= (i === 2 ? 2 : 1); j++) {
        logStudy('pair', tasks[j].key === answers[j])
        if (tasks[j].key === answers[j]) rec.weak &= ~(1 << j)
        else rec.weak |= 1 << j
      }
      if (done()) {
        rec.rounds++
        rec.best = Math.max(rec.best, answers.filter((a, j) => tasks[j].key === a).length)
      }
    }
    save()
    paint(i)
  }
  function focus(node) {
    node.tabIndex = -1
    node.focus({ preventScroll: true })
    const box = node.getBoundingClientRect()
    if (box.top < 95 || box.bottom > innerHeight - 6)
      node.scrollIntoView({ block: box.height > innerHeight * 0.5 ? 'start' : 'center' })
  }
  function outcome() {
    const n = answers.filter((a, i) => a === tasks[i].key).length
    const all = comparisonList().filter((p) => p !== pair)
    const next =
      all.find((p) => p.s.code === s.code && !db.pairs[p.id]?.rounds) ||
      all.find((p) => !db.pairs[p.id]?.rounds) ||
      all[0]
    $('pairOutcome').innerHTML =
      `<div class="rowhead"><h2>${pixelArt(n === 3 ? 'flag' : 'pencil', 28)}本组答对 ${n} / 3</h2><small>完成 ${rec.rounds} 次　·　最好 ${rec.best} / 3</small></div>
   ${rec.weak ? `<p>答错的判断已存入错题本，可逐题重做。</p>` : ''}
   <div class="actions">${btn(icon('repeat', 16) + '重做本组', 'restartPair:' + id, 'text')}${rec.weak ? btn('去辨析', 'go:errors/checks/' + ss(), 'btn') : btn('练同类题', 'learn:' + id, 'btn')}${next ? action('下一组', 'go:pairs/' + ss() + '/' + next.id) : ''}</div>`
  }
  function paint(i = -1) {
    $('pairSteps').innerHTML =
      `<span>${answers.filter((n) => n !== -1).length} / 3</span>` +
      answers
        .map(
          (a, j) => `<i class="${a === -1 ? '' : ready() && a !== tasks[j].key ? 'miss' : 'progressed'}"></i>`
        )
        .join('')
    $('pairWait').hidden = ready()
    $('pairLast').hidden = !ready()
    tasks.forEach((task, j) => {
      const el = $('choice' + j)
      if (j === 2 ? done() : ready()) {
        if (!el.querySelector('[data-forecast]:disabled')) {
          for (const button of el.querySelectorAll('[data-forecast]')) button.removeAttribute('aria-pressed')
          el.querySelector('.pair-reveal').innerHTML = markForecast(el, task, answers[j])
        }
      } else
        for (const button of el.querySelectorAll('[data-forecast]')) {
          const k = +button.dataset.forecast
          button.setAttribute('aria-pressed', String(answers[j] === k))
          button.onclick = () => select(j, k)
        }
    })
    if (!ready()) {
      const first = answers.findIndex((a) => a === -1)
      const wait = $('pairWait')
      wait.innerHTML = answers.some((n) => n !== -1)
        ? '<button class="text" type="button">已选好一题，继续答' +
          ['甲', '乙'][first] +
          '题' +
          icon('arrow', 15) +
          '</button>'
        : ''
      if (wait.firstChild) wait.firstChild.onclick = () => focus($('choice' + first))
      if (i >= 0 && matchMedia('(max-width:800px)').matches) focus($('choice' + first))
    } else {
      if (done()) outcome()
      if (i === 2) focus($('choice2').querySelector('.pair-reveal'))
      else if (i >= 0) focus($('choice0').querySelector('.pair-reveal'))
    }
  }
  paint()
}
pages.pairs = (sub, id) => {
  const pair = comparisons[id]
  if (pair?.s.sub === ss()) showPair(pair)
  else pairsIndex()
}
;
// expedition.js
'use strict'
// An independent, short trip. First answers are immutable. Correcting a mistake lights a lamp
// without converting the first answer or granting a training star.
function trekScope(sub, scope) {
  if (validScope(sub, scope)) return { name: rangeName(sub, scope), skills: rangeSkills(sub, scope) }
  if (typeof scope !== 'string' || !/^book\d+$/.test(scope)) return null
  const index = Number(scope.slice(4)),
    name = books[sub]?.[index]?.[0]
  if (name) return { name, skills: skills.filter((s) => s.sub === sub && !s.custom && s.ch.i === index) }
  return null
}
const trekRight = (item) => item.answer === changeTask(changes[item.id], item.i).key
const trekLit = (item) => trekRight(item) || item.correction === grounds[item.id].key
const trekCount = (trip) => trip.items.filter(trekLit).length
function validTreks(trips) {
  if (trips === undefined) return true
  if (!trips || Array.isArray(trips) || typeof trips !== 'object') return false
  return Object.entries(trips).every(([sub, t]) => {
    if (
      !['P', 'C'].includes(sub) ||
      !t ||
      !Array.isArray(t.items) ||
      !Number.isSafeInteger(t.pos) ||
      t.pos < 0 ||
      t.pos > t.items.length ||
      !Number.isSafeInteger(t.times) ||
      t.times < 0 ||
      !Number.isSafeInteger(t.day)
    )
      return false
    const pool = trekScope(sub, t.scope)
    if (
      !pool ||
      t.items.length < 2 ||
      t.items.length > 5 ||
      new Set(t.items.map((q) => q?.id)).size !== t.items.length
    )
      return false
    return t.items.every((item, j) => {
      if (!item || !pool.skills.some((s) => s.id === item.id)) return false
      const m = changes[item.id]
      if (!Number.isSafeInteger(item.i) || item.i < 0 || item.i >= (m.cases?.length || 1)) return false
      const base = changeTask(m, item.i),
        proof = grounds[item.id]
      const fits = (task, k) => Number.isInteger(k) && k >= 0 && k < task.options.length
      if (typeof item.repair !== 'boolean' || !Number.isInteger(item.mistakes) || item.mistakes < 0)
        return false
      if (
        (item.answer !== undefined && !fits(base, item.answer)) ||
        (item.correction !== undefined && !fits(proof, item.correction))
      )
        return false
      if (
        item.repair
          ? item.answer === undefined || trekRight(item)
          : item.correction !== undefined || item.mistakes > 0
      )
        return false
      if ((j < t.pos && !trekLit(item)) || (j > t.pos && item.answer !== undefined)) return false
      const task = item.repair ? proof : base
      return (
        Array.isArray(item.order) &&
        item.order.length === task.options.length &&
        new Set(item.order).size === item.order.length &&
        item.order.every((k) => fits(task, k))
      )
    })
  })
}
function pickTrip(sub, scope) {
  const pool = trekScope(sub, scope),
    yesterday = db.treks[sub],
    now = today()
  if (!pool || pool.skills.length < 2) throw Error('挑战范围无效')
  const candidates = shuffle(pool.skills).map((s) => {
    const m = changes[s.id],
      past = db.probes[s.id]
    const indices = shuffle(Array.from({ length: m.cases?.length || 1 }, (_, i) => i))
    const priority = (i) => (past?.weak & (1 << i) ? 2 : past?.seen & (1 << i) ? 0 : 1)
    const i = indices.sort((a, b) => priority(b) - priority(a))[0]
    const recent = yesterday?.items.some((it) => it.id === s.id && it.i === i)
    const score =
      (priority(i) === 2
        ? 600
        : past?.weak
          ? 410
          : priority(i) === 1
            ? 190
            : Math.min(150, (now - past.day) * 30)) +
      (s.qs.some(missed) ? 80 : 0) +
      (diagnosisOpen(s) ? 55 : 0) +
      (scope === bySkill[s.id].code ? 105 : 0) +
      (recent ? -135 : 0) +
      examScore(s) +
      Math.random() * 45
    return { s, i, score }
  })
  const items = []
  const rating = (x) => x.score - 96 * items.filter((item) => bySkill[item.id].code === x.s.code).length
  while (candidates.length && items.length < 5) {
    candidates.sort((a, b) => rating(b) - rating(a))
    const { s, i } = candidates.shift()
    items.push({
      id: s.id,
      i,
      order: shuffle(changes[s.id].options.map((_, i) => i)),
      repair: false,
      mistakes: 0,
    })
  }
  // Introduce earlier books first, keeping the varied order within a book.
  return {
    scope,
    items: items.sort((a, b) => bySkill[a.id].ch.i - bySkill[b.id].ch.i),
    pos: 0,
    times: yesterday?.times || 0,
    day: now,
  }
}
function otherTrip(trip) {
  return (
    trip &&
    db.scope[ss()] &&
    trip.scope !== currentScope() &&
    trip.items.some((item) => !scopeContains(bySkill[item.id].code))
  )
}
function trekLabel() {
  const trip = db.treks[ss()]
  if (otherTrip(trip)) return '原范围 · ' + trekCount(trip) + ' / ' + trip.items.length + ' 关'
  if (!trip) return '判断条件 · ' + Math.min(rangeSkills().length, 5) + ' 关'
  return trip.pos === trip.items.length
    ? '已点亮 · 查看回顾'
    : '接着走 · ' + trekCount(trip) + ' / ' + trip.items.length
}
function tripQuestion(item) {
  return item.repair ? grounds[item.id] : changeTask(changes[item.id], item.i)
}
function trekSettings(useCurrent = false) {
  const sub = ss(),
    trip = db.treks[sub],
    previous = trip.scope
  const active = trip.items.some((i) => i.answer !== undefined) && trekCount(trip) < trip.items.length
  const scopes = [
    ...new Set([currentScope(), 'first', 'comp', 'main', previous, ...books[sub].map((_, i) => 'book' + i)]),
  ].filter((scope) => scope !== 'book0')
  const old = useCurrent ? currentScope() : previous === 'book0' ? 'first' : previous
  pop(
    '选择挑战范围',
    `<label class="field">这一次想练什么？<select id="trekPool">
       ${scopes
         .map((v) => {
           const p = trekScope(sub, v)
           return `<option value="${esc(v)}"${v === old ? ' selected' : ''}>${v === currentScope() ? '当前范围 · ' : v.startsWith('book') ? '分册 · ' : ''}${esc(p.name)}（${p.skills.length} 个考点）</option>`
         })
         .join('')}</select></label>
       <p id="trekPreview" role="status"></p>
       ${active ? '<p class="trip-alert">换组会结束当前挑战，已提交的判断记录会保留。</p>' : ''}
       <div class="actions">${btn('返回', 'close', 'btn')}${btn('开始新一组' + icon('arrow', 16), 'newTrip', 'btn primary')}</div>`
  )
  const select = $('trekPool')
  select.onchange = () => {
    const { skills } = trekScope(sub, select.value)
    const n = skills.filter((s) => db.probes[s.id]?.weak).length
    $('trekPreview').textContent =
      `本组 ${Math.min(skills.length, 5)} 关。` +
      (n ? `优先抽取 ${n} 个待复习考点中的变式。` : '优先选还没做过的变式。') +
      '这项选择只影响灯塔挑战。'
  }
  select.onchange()
}
handlers.trekSettings = () => trekSettings()
handlers.tripCurrent = () => trekSettings(true)
handlers.newTrip = () => {
  const sub = ss()
  const scope =
    $('modal').open && $('trekPool') ? $('trekPool').value : db.treks[sub]?.scope || currentScope()
  db.treks[sub] = pickTrip(sub, scope)
  save()
  render()
}
handlers.trekReview = (n) => {
  const item = db.treks[ss()].items[+n]
  if (!item || item.answer === undefined) return
  const s = bySkill[item.id],
    m = changes[item.id]
  const review = (task, k) => `<div class="walk-record">${task.setup ? `<p>${esc(task.setup)}</p>` : ''}
        <strong>${esc(task.prompt)}</strong>
        <p class="trip-mark ${k === task.key ? 'correct' : ''}">${icon(k === task.key ? 'check' : 'x', 17)}你选了「${esc(task.options[k])}」</p>
        ${k !== task.key ? '<p class="trip-mark correct">' + icon('check', 17) + esc(task.options[task.key]) + '</p>' : ''}
        <p>${esc(task.explanation)}</p></div>`
  pop(
    s.name,
    review(changeTask(m, item.i), item.answer) +
      (item.correction !== undefined ? review(grounds[item.id], item.correction) : '') +
      (m.kind === 'curve' ? '<div id="walkCurve"></div>' : '') +
      `<div class="actions">${btn('知识讲解' + icon('book', 16), 'go:lesson/' + item.id, 'text')}${journalButton(item.id)}${btn('返回挑战', 'close')}</div>`
  )
  if ($('walkCurve')) mountCurve($('walkCurve'), m)
}

function trekResult(trip) {
  const first = trip.items.filter(trekRight).length,
    n = trip.items.length
  const weak = trip.items
    .filter((it) => !trekRight(it))
    .map((it) => bySkill[it.id])
    .sort(byFocus)
  const goal =
    weak[0] ||
    trip.items
      .map((it) => bySkill[it.id])
      .sort(byFocus)
      .find((s) => !complete(s)) ||
    bySkill[trip.items[0].id]
  return `<div class="walk-recap">
       <h2 id="taskStem" tabindex="-1">灯塔已点亮</h2>
       <p>首次答对 <strong>${first} / ${n}</strong> 关。${weak.length ? `${weak.length} 关经过纠偏。建议再练「${esc(goal.name)}」。` : '这组判断全部通过。可以进入四阶训练，试试独立列式。'}</p>
       <div class="trek-list">${trip.items
         .map((item, i) => {
           const s = bySkill[item.id],
             ok = trekRight(item)
           return btn(
             pixelArt(s.code, 28) +
               `<b>${esc(s.name)}</b><span class="${ok ? '' : 'repaired'}">${ok ? '一次答对' : '已纠偏'}</span>${icon('right', 15)}`,
             'trekReview:' + i,
             'walk-row'
           )
         })
         .join('')}</div>
       <div class="actions">${action(weak.length ? '去补练' : '进入四阶训练', 'learn:' + goal.id)}${btn('再挑战一组', 'newTrip', 'btn')}</div></div>`
}
pages.expedition = () => {
  const sub = ss(),
    scope = currentScope()
  let trip = db.treks[sub]
  if (!trip || !validTreks({ [sub]: trip })) {
    trip = db.treks[sub] = pickTrip(sub, scope)
    save()
  }
  const items = trip.items,
    n = items.length,
    area = trekScope(sub, trip.scope)
  $('app').innerHTML = `<div class="walk-head">
       <h1>${pixelArt('beacon', 35)}灯塔挑战</h1>
       ${btn(esc(area.name) + icon('down', 16), 'trekSettings', 'text choose-trek', 'aria-label="挑战范围，' + esc(area.name) + '"')}
       ${btn(icon('back', 16) + '学习台', 'go:home', 'text muted walk-back')}</div>
       ${otherTrip(trip) ? '<div class="trip-note">这组挑战沿用之前的范围。可以继续，也可以按新的学习进度另开一组。' + btn('按当前范围选题' + icon('right', 15), 'tripCurrent', 'text') + '</div>' : ''}
       <div class="trek-layout">
        <div class="walk-panel surface">
          <div class="trail-scene"><canvas aria-hidden="true" id="walkView"></canvas>${islandMotion.control()}</div>
          <div class="trip-state" id="walkScore"></div>
          <div class="trail-foot" id="walkFoot"></div>
        </div>
        <section class="surface next-station" id="walkTask"></section>
       </div>`
  const taskArea = $('walkTask')
  const move = lightWalk($('walkView'), n, trekCount(trip), sub === 'C')
  function progress() {
    const count = trekCount(trip)
    move(count)
    $('walkScore').innerHTML = `<div class="walk-status" role="status">已点亮 <b>${count} / ${n}</b></div>
        <div class="trip-pips" role="group" aria-label="查看已经作答的关卡">
          ${items
            .map((it, j) => {
              const state = trekLit(it) ? (trekRight(it) ? 'lit' : 'fixed') : j === trip.pos ? 'on' : ''
              return btn(
                state === 'lit' ? icon('check', 16) : state === 'fixed' ? icon('repeat', 16) : j + 1,
                'trekReview:' + j,
                'step-light ' + state,
                `aria-label="第 ${j + 1} 关，${trekLit(it) ? (trekRight(it) ? '首次答对' : '纠偏通过') : j === trip.pos ? '正在挑战' : '未到达'}"${it.answer === undefined ? ' disabled' : ''}`
              )
            })
            .join('')}
        </div>`
    $('walkFoot').innerHTML =
      count === n
        ? `${pixelArt('badge', 23)}<span>已完成 ${trip.times} 次${subjects[sub]}灯塔挑战</span>`
        : `${icon('bulb', 18)}<span>每关判断一次。答错就换道题，找对依据再出发。</span>`
  }
  function station(aim = false) {
    progress()
    const j = trip.pos,
      item = items[j]
    if (!item) taskArea.innerHTML = trekResult(trip)
    else {
      const task = tripQuestion(item)
      const picked = item.repair ? item.correction : item.answer
      taskArea.innerHTML = `<div class="trail-caption">
          <span>第 ${j + 1} 关 <i></i> ${item.repair ? '辨别依据' : task.setup ? '条件判断' : '模型判断'}</span>
          ${item.repair ? btn('回看原题', 'trekReview:' + j, 'text muted') : `<small>${subjects[sub]}</small>`}</div>
          ${task.setup ? `<p class="walk-given">${esc(task.setup)}</p>` : ''}
          <h2 id="taskStem" tabindex="-1">${esc(task.prompt)}</h2>
          ${probeOptions(task, item.order)}
          <div id="trailAnswer"></div>`
      const feedback = (k, fresh) => {
        const ok = task.key === k
        const label = ok ? (j === n - 1 ? '查看回顾' : '下一关') : item.repair ? '重新判断' : '换题纠偏'
        const reply = $('trailAnswer')
        reply.innerHTML =
          markForecast(taskArea, task, k) +
          `<div class="actions">
             ${btn(icon(changes[item.id].fn ? 'graph' : 'eye', 17) + (changes[item.id].fn ? '图中验证' : '回看题意'), 'trekReview:' + j, 'text')}
             <div class="spacer"></div><button type="button" class="btn primary" id="walkAdvance">${label}${icon('arrow', 17)}</button></div>`
        $('walkAdvance').onclick = () => {
          if (ok) trip.pos++
          else {
            item.repair = true
            delete item.correction
            item.order = shuffle([0, 1, 2])
          }
          save()
          station(true)
        }
        if (fresh) {
          reply.tabIndex = -1
          reply.focus({ preventScroll: true })
          if (reply.getBoundingClientRect().bottom > innerHeight - 12) reply.scrollIntoView({ block: 'end' })
        }
      }
      if (picked !== undefined) feedback(picked, false)
      else
        for (const b of taskArea.querySelectorAll('[data-forecast]')) {
          b.onclick = () => {
            if (!b.isConnected || b.disabled) return
            const k = Number(b.dataset.forecast)
            if (item.repair) {
              item.correction = k
              if (k !== task.key) item.mistakes++
            } else item.answer = k
            trip.day = today()
            trip.when = Date.now()
            if (trekCount(trip) === n) trip.times++
            probeRecord(changes[item.id], item.repair ? 5 : item.i, k)
            progress()
            feedback(k, true)
          }
        }
    }
    if (aim) {
      $('taskStem').focus({ preventScroll: true })
      const box = $('walkScore').getBoundingClientRect()
      if (
        box.top < 10 ||
        taskArea.getBoundingClientRect().top < 8 ||
        ($('walkView').getBoundingClientRect().top < 0 && matchMedia('(max-width:760px)').matches)
      ) {
        const target = matchMedia('(max-width:760px)').matches
          ? innerHeight >= 655 || !item
            ? $('walkView')
            : $('walkScore')
          : taskArea
        target.scrollIntoView({ block: 'start' })
      }
    }
  }
  station()
}
document.addEventListener('keydown', (e) => {
  if (
    route !== 'expedition' ||
    $('modal').open ||
    e.isComposing ||
    e.metaKey ||
    e.ctrlKey ||
    e.altKey ||
    e.repeat ||
    e.target.closest('input,textarea,select,summary,a')
  )
    return
  const k = e.key.toUpperCase()
  if (/^[1-4A-D]$/.test(k)) {
    const i = 'ABCD'.includes(k) ? 'ABCD'.indexOf(k) : Number(k) - 1
    const button = $('walkTask')?.querySelectorAll('[data-forecast]')[i]
    if (button && !button.disabled) {
      e.preventDefault()
      button.click()
    }
  } else if (e.key === 'Enter' && !e.target.closest('button') && $('walkAdvance')) {
    e.preventDefault()
    $('walkAdvance').click()
  }
})
;
// scenes.js
'use strict'
// Scientific situations shown alongside the same numerical curve in a lesson.
// x is always the control value in the stated units. u is an optional playback fraction.
const modelArt = (() => {
  const { p, l, o, rep, g, arrow } = plateKit
  const {
    ink,
    teal,
    honey: gold,
    rust,
    gray,
    fog: pale,
    warm,
    blue,
    ice: sky,
    white,
    t,
    r,
    dot,
    crisp,
    chip,
  } = islandInk
  const fmt = changeFmt,
    rad = (deg) => (Math.PI * deg) / 180
  const bg = '#f5faf7',
    ground = '#bddad3',
    dim = '#365d63'
  // These are live SVGs. Write the material details at source so playback
  // never parses and rasterizes a temporary DOM before painting the frame.
  function readout(x, y, str, warmTone) {
    const rim = warmTone ? '#f7c59b' : '#addfcf',
      fill = warmTone ? '#fff0dd' : '#e1f6eb',
      accent = warmTone ? rust : teal
    return (
      crisp(
        chip(x, y - 14, 165, 30, rim, 3) +
          chip(x, y - 15, 165, 28, fill, 3) +
          r(x + 2, y - 9, 3, 16, rim) +
          r(x + 2, y - 9, 3, 6, accent) +
          r(x + 157, y + 8, 5, 2, rim)
      ) + t(x + 82.5, y + 4, str, accent, 13, 'middle', 650)
    )
  }
  const values = (a, b, y = 178) => readout(10, y, a, false) + readout(185, y, b, true)
  const title = (name, extra = '') =>
    t(13, 21, name, dim, 13, 'start', 650) + (extra ? t(347, 21, extra, dim, 13, 'end') : '')
  function floor(x, y, w) {
    return (
      crisp(
        r(x, y + 1, w, 5, '#cadbd6') +
          r(x, y + 5, w, 1, '#9fbcb6') +
          rep(
            Math.floor(w / 12),
            (i) => r(x + 12 * i + 3, y + 2, 7, 1, white) + r(x + 12 * i + 1, y + 2, 1, 4, '#91aea9')
          )
      ) + l(x, y, x + w, y, ink, 1.6)
    )
  }
  function segment(x, y, u, v, c = teal, w = 2.4) {
    const len = Math.hypot(x - u, y - v)
    if (len < 0.02) return ''
    return len > 8 ? arrow(x, y, u, v, c, w) : l(x, y, u, v, c, w)
  }
  function east(x, y, s, c = teal) {
    return segment(x, y, x + s, y, c)
  }
  function north(x, y, s, c = teal) {
    return segment(x, y, x, y - s, c)
  }
  function ball(x, y, col = teal, radius = 7) {
    const q = Math.max(1, radius * 0.22)
    return (
      o(x, y, radius, col, ink, 1.2) +
      crisp(
        r(x - q * 2, y - q * 2, q * 2, q, '#ffffffcc') +
          r(x - q * 2, y - q, q, q, '#ffffffb0') +
          r(x - q, y + q, q * 3, q, '#081d3728')
      )
    )
  }
  const wheel = (x, y, radius = 5) =>
    dot(x, y, radius, ink) +
    dot(x, y, radius * 0.65, '#8ba8ae') +
    dot(x, y, radius * 0.33, ink) +
    r(x - 1, y - 1, 1.5, 1.5, white)
  function cart(x, y, label, alt = false, w = 40) {
    const c = alt ? rust : teal,
      left = -w / 2,
      trim = alt ? '#f3b571' : '#83cbb7'
    return g(
      x,
      y,
      crisp(
        chip(left, -32, w, 25, ink, 3) +
          chip(left + 1.5, -30.5, w - 3, 21, trim, 2) +
          r(left + 3, -29, w - 6, 17, alt ? warm : pale) +
          r(left + 3, -29, w - 6, 2, white) +
          r(left - 1, -10, w + 2, 3, ink) +
          r(left, -10, w, 1, c) +
          r(left + 1, -9, 2, 2, trim) +
          r(-left - 3, -9, 2, 2, trim)
      ) +
        wheel(-w * 0.31, -5, 4.6) +
        wheel(w * 0.31, -5, 4.6) +
        t(0, -14.2, label, c, 14, 'middle', 650)
    )
  }
  function spring(x, y, u, n = 10) {
    const d = (u - x - 16) / (4 * n)
    return p('M' + x + ' ' + y + 'h8' + rep(n, () => `l${d} -7l${d * 2} 14l${d} -7`) + 'h8', teal, 1.7)
  }
  function bar(x, y, w, f, c) {
    const n = w * Math.max(0, Math.min(1, f))
    return (
      r(x, y, w, 9, '#deebe6') +
      r(x, y + 8, w, 1, '#c9dcd5') +
      r(x, y, n, 9, c) +
      r(x, y + 1, n, 2, '#ffffff55') +
      r(x, y + 7, n, 2, '#04182e25')
    )
  }
  function row(y, label, f, v, c = teal, w = 98) {
    return (
      t(14, y + 4, label, ink, 13, 'start') + bar(w, y - 5, 256 - w, f, c) + t(345, y + 4, v, c, 14, 'end')
    )
  }
  const dots = (x, y, n, step = 13, c = teal, cap = 12) =>
    rep(n, (i) => o(x + (i % cap) * step, y + Math.floor(i / cap) * step, step * 0.29, c, 'none'))
  const graph = (fn, n = 100, c = teal, w = 2, dash = 'none') =>
    p(
      'M' +
        rep(
          n + 1,
          (i) =>
            fn(i / n)
              .map((v) => Number(v.toFixed(2)))
              .join(' ') + ' '
        ),
      c,
      w,
      'none',
      dash
    )
  const dash = (x, y, u, v, c = gray) => l(x, y, u, v, c, 1.2, '4 4')
  function scene(id, name, note, fn, duration = 0) {
    if (probeScenes[id] || !changes[id]?.fn) throw Error('Invalid scene ' + id)
    const m = changes[id]
    probeScenes[id] = {
      title: name,
      note,
      duration,
      draw: (x, u = 1) => {
        const v = m.fn(x)
        return fieldPlate(
          name +
            '。' +
            m.x +
            fmt(x, m.xu) +
            '，' +
            m.y +
            fmt(v, m.yu) +
            '。' +
            (typeof note === 'function' ? note(x, u) : note),
          fn(x, v, u),
          205,
          bg
        )
      },
    }
  }
  return {
    ...plateKit,
    ink,
    teal,
    gold,
    rust,
    gray,
    pale,
    warm,
    blue,
    sky,
    white,
    t,
    scene,
    fmt,
    rad,
    bg,
    ground,
    dim,
    values,
    title,
    floor,
    segment,
    east,
    north,
    ball,
    wheel,
    cart,
    spring,
    bar,
    row,
    dots,
    graph,
    dash,
  }
})()
;
// scenes-motion.js
'use strict'
;(() => {
  const {
    scene,
    fmt,
    rad,
    bg,
    ground,
    dim,
    title,
    values,
    floor,
    segment,
    east,
    north,
    ball,
    wheel,
    cart,
    spring,
    bar,
    row,
    graph,
    dash,
    ink,
    teal,
    gold,
    rust,
    gray,
    pale,
    warm,
    blue,
    sky,
    white,
    t,
    p,
    l,
    b,
    o,
    rep,
    g,
    arrow,
    ellipse,
  } = modelArt
  const { sin, cos, PI, sqrt, min, max, abs } = Math
  // Relative motion, graphs, falling motion
  scene(
    'P01-1',
    '参考系',
    '两车初始平齐。橙色箭头给出乙车眼中甲的运动方向。',
    (v, rel, u) => {
      const a = 50 + 16 * 8 * u,
        e = 50 + 16 * v * u
      return (
        title('地面观察 · 向东为正', fmt(u * 2, 's')) +
        floor(15, 70, 330) +
        floor(15, 121, 330) +
        cart(a, 70, '甲') +
        cart(e, 121, '乙', true) +
        dash(a, 72, a, 147) +
        dash(e, 124, e, 147, rust) +
        east(e, 141, a - e, rust) +
        values('甲对地位移 ' + fmt(16 * u, 'm'), '乙对地位移 ' + fmt(2 * v * u, 'm'))
      )
    },
    2600
  )
  scene('P01-2', '有向面积', '从 0 s 累加面积。比较第 2、4 秒末，位移读数相同，路程增加 2 m。', (v, vel) => {
    const x = 42 + 45 * v,
      y = 86 - vel * 9,
      dis = v * v - 6 * v
    const area =
      p(`M42 86V140L${min(x, 177)} ${max(y, 86)}V86Z`, 'none', 0, warm) +
      (v > 3 ? p(`M177 86L${x} ${y}V86Z`, 'none', 0, pale) : '')
    return (
      title('速度 / (m·s⁻¹)', '时间 / s') +
      area +
      arrow(32, 86, 333, 86, ink, 1.4) +
      l(42, 26, 42, 148, ink, 1.4) +
      t(32, 37, '6', dim, 12, 'end') +
      t(32, 144, '−6', dim, 12, 'end') +
      t(174, 103, '3', dim, 12) +
      t(311, 103, '6', dim, 12) +
      l(42, 140, 312, 32, teal, 2.3) +
      dash(x, 86, x, y) +
      o(x, y, 5, rust, white) +
      values('累计位移 ' + fmt(dis, 'm'), '路程 ' + fmt(v <= 3 ? -dis : dis + 18, 'm'))
    )
  })
  scene('P02-1', '计数点', '每条纸带从静止开始计时。只标三个计数点，纸带随间隔等比缩放。', (v, d) => {
    const first = 100 * v * v
    return (
      title('计数点 A、B、C', '相邻时间均为 ' + fmt(v, 's')) +
      b(16, 61, 328, 48, '#fcf7e9', '#dfd2b6', 2) +
      [36, 108, 324]
        .map(
          (x, i) =>
            o(x, 85, 3.5, ink) +
            t(x, 50, 'ABC'[i]) +
            dash(x, 92, x, 133) +
            t(x, 150, fmt(v * i, 's'), dim, 12)
        )
        .join('') +
      l(36, 126, 108, 126, teal, 2.7) +
      l(108, 126, 324, 126, rust, 2.7) +
      values('AB ' + fmt(first, 'cm'), 'BC ' + fmt(first + d, 'cm'))
    )
  })
  scene('P02-2', '追及', '两条平行线用同一把尺。第 6 秒后，后车停住。', (v, d) => {
    const front = 32 + 4.85 * (12 + 6 * v),
      behind = front - 4.85 * d,
      vs = max(12 - 2 * v, 0)
    return (
      title('竖虚线表示两车位置', '后车速度 ' + fmt(vs, 'm/s')) +
      floor(14, 71, 332) +
      floor(14, 125, 332) +
      cart(front, 71, '前', false, 32) +
      cart(behind, 125, '后', true, 32) +
      dash(front, 71, front, 148) +
      dash(behind, 125, behind, 148, rust) +
      p(`M${behind} 144v-8m0 4H${front}m0 -4v8`, ink, 1.5) +
      values(
        v < 3 ? '后车更快' : v === 3 ? '此时同速' : '前车更快',
        v === 3 ? '距离最小 3 m' : '相距 ' + fmt(d, 'm')
      )
    )
  })
  scene(
    'P02-3',
    '竖直上抛',
    '上下行轨迹分开画，实际运动沿同一直线。箭头表示速度。',
    (v, h, u) => {
      const sec = v * u,
        height = 20 * sec - 5 * sec * sec,
        speed = 20 - 10 * sec
      const x = sec <= 2 ? 113 : 247,
        y = 142 - 5.25 * height
      return (
        title('上升', '下降') +
        floor(32, 149, 296) +
        dash(113, 37, 113, 142) +
        dash(247, 37, 247, 142) +
        dash(80, 37, 280, 37) +
        t(180, 30, '20 m', dim, 12) +
        l(113, 142, 113, sec < 2 ? y : 37, teal, 2.7) +
        (sec > 2 ? l(247, 37, 247, y, rust, 2.7) : '') +
        north(x + 18, y + min(0, speed * 1.8), speed * 1.8, blue) +
        ball(x, y, sec <= 2 ? teal : rust, 7) +
        values('t = ' + fmt(sec, 's'), 'v = ' + fmt(speed, 'm/s'))
      )
    },
    2600
  )
  // Forces. Arrow directions follow the force on the object named in the caption.
  scene('P03-1', '弹簧', '右端弹力指向原长位置。弹簧恢复原长时，弹力为零。', (len, f) => {
    const x = 33 + len * 18,
      at = 33 + 12 * 18
    return (
      title('固定端', '右侧为自由端') +
      b(20, 44, 13, 92, ground, gray, 2) +
      dash(at, 34, at, 137) +
      t(at, 150, '原长位置', dim, 12) +
      spring(33, 91, x - 4, 13) +
      b(x - 4, 68, 8, 46, warm, rust, 2) +
      east(x, 58, at - x, rust) +
      values(
        (len < 12 ? '压缩 ' : len === 12 ? '未形变' : '拉伸 ') + (len !== 12 ? fmt(abs(len - 12), 'cm') : ''),
        '弹力 ' + fmt(f, 'N')
      )
    )
  })
  scene('P03-2', '受力图', '只画水平力，箭头按同一比例绘制。', (force, f) => {
    return (
      title(force <= 6 ? (force === 6 ? '刚好达到静摩擦上限' : '静止') : '开始相对滑动', '向右为正') +
      floor(22, 136, 316) +
      b(140, 68, 80, 68, pale, teal) +
      east(140, 101, -11 * f, rust) +
      east(220, 101, 11 * force, teal) +
      t(180, 107, '木块') +
      t(90, 78, 'f = ' + fmt(f, 'N'), rust, 13) +
      t(276, 78, 'F = ' + fmt(force, 'N'), teal, 13) +
      values('合力 ' + fmt(force - f, 'N'), force <= 6 ? '静摩擦' : '滑动摩擦')
    )
  })
  scene('P03-3', '吊灯', '绳的倾角变化时，两边拉力的竖直分量都保持 30 N。', (angle, force) => {
    const theta = rad(angle),
      len = 101,
      dx = len * sin(theta),
      dy = len * cos(theta)
    const y = 40 + dy
    return (
      title('两绳等长', '与竖直夹角 ' + fmt(angle, '°')) +
      floor(48, 31, 264) +
      l(180, 40, 180, y, ground, 1.4, '3 2') +
      [-1, 1]
        .map(
          (k) =>
            l(180 + k * dx, 40, 180, y, gray, 2) +
            o(180 + k * dx, 40, 3, ink) +
            segment(
              180,
              y,
              180 + k * min(88, force * 0.74) * sin(theta),
              y - min(88, force * 0.74) * cos(theta),
              teal,
              2.2
            )
        )
        .join('') +
      ball(180, y, gold, 10) +
      values('单绳 ' + fmt(force, 'N'), '竖直分量 30 N')
    )
  })
  scene('P04-1', '小车受力', '速度始终向右，合力向左时小车减速。', (force, a) => {
    return (
      title('小车质量 2 kg', '合力 ' + fmt(2 * a, 'N')) +
      floor(24, 133, 312) +
      cart(166, 133, '车', false, 62) +
      east(135, 114, -26, rust) +
      east(197, 114, force * 13) +
      t(86, 94, '阻力 2 N', rust, 13) +
      t(273, 94, '拉力 ' + fmt(force, 'N'), teal, 13) +
      east(166, 63, 26, blue) +
      t(166, 51, '速度方向', blue, 13) +
      values('加速度 ' + fmt(a, 'm/s²'), a > 0 ? '向右加速' : a < 0 ? '向右减速' : '匀速向右')
    )
  })
  scene('P04-2', '电梯秤', '以乘客为研究对象。绿色是秤的支持力，橙色是重力。', (a, n) => {
    return (
      title('加速度 ' + fmt(a, 'm/s²'), a > 0 ? '超重' : n === 0 ? '完全失重' : a < 0 ? '失重' : '平衡') +
      p('M104 37V143H256V37M104 37H256', gray, 2, bg) +
      b(135, 133, 90, 9, pale, teal, 2) +
      o(180, 69, 10, sky, dim) +
      p('M180 79V108M162 92L180 84L198 92M165 132L180 108L195 132', dim, 4.8) +
      north(130, 98, 0.068 * n, teal) +
      north(226, 98, -0.068 * 500, rust) +
      t(80, 93, 'N', teal) +
      t(282, 93, 'mg', rust) +
      values('支持力 ' + fmt(n, 'N'), '重力 500 N')
    )
  })
  scene('P04-3', '传送带', '点划线标出共速位置。带面标记与箱子间的距离反映相对滑动。', (sec, v) => {
    const x = sec < 2 ? sec ** 2 : 4 + 4 * (sec - 2)
    const shift = sec * 17 * 4
    return (
      title('带速 4 m/s', sec < 2 ? '加速' : '与带共速') +
      b(14, 104, 332, 32, '#dce7e3', ink, 16) +
      wheel(30, 120, 13) +
      wheel(330, 120, 13) +
      rep(11, (i) => b(26 + ((i * 28 + shift) % 308), 105, 8, 4, teal, 'none', 0)) +
      dash(104, 39, 104, 143) +
      b(19 + 17 * x, 72, 34, 31, warm, rust, 4) +
      east(36 + 17 * x, 59, 9 * v, rust) +
      t(104, 155, '4 m', dim, 12) +
      values('箱子位移 ' + fmt(x, 'm'), '相对滑动 ' + fmt(sec * 4 - x, 'm'))
    )
  })
  scene('P04-4', '板与物块', '只画各自的水平力。上下两支橙箭头是相互作用力。', (force, a) => {
    return (
      title('木板 3 kg，物块 1 kg', force <= 12 ? '相对静止' : '发生相对滑动') +
      floor(24, 141, 312) +
      b(58, 107, 162, 34, pale, teal) +
      b(108, 62, 52, 44, warm, rust) +
      t(134, 90, '块', rust) +
      east(160, 84, 6 * a, rust) +
      east(134, 122, -6 * a, rust) +
      east(220, 122, 6 * force) +
      t(268, 102, '拉力 ' + fmt(force, 'N'), teal, 13) +
      t(180, 50, '摩擦力 ' + fmt(a, 'N'), rust, 13) +
      values('板加速度 ' + fmt((force - a) / 3, 'm/s²'), '块加速度 ' + fmt(a, 'm/s²'))
    )
  })
})()
;(() => {
  const {
    scene,
    fmt,
    rad,
    bg,
    ground,
    dim,
    title,
    values,
    floor,
    segment,
    east,
    north,
    ball,
    wheel,
    cart,
    spring,
    bar,
    row,
    graph,
    dash,
    ink,
    teal,
    gold,
    rust,
    gray,
    pale,
    warm,
    blue,
    sky,
    white,
    t,
    p,
    l,
    b,
    o,
    rep,
    g,
    arrow,
    ellipse,
  } = modelArt
  const { sin, cos, PI, sqrt, min, max, abs } = Math
  scene(
    'P05-1',
    '船与水流',
    '船头指向相对水的速度方向。虚线表示船对岸的航线。',
    (v, dt, u) => {
      const a = (Math.asin(v / 5) * 180) / PI,
        dx = (3 - v) * dt
      const boat = g(
        170 + dx * 0.86 * u,
        143 - 103 * u,
        p('M0 -14Q-10 -6 -7 10H7Q10 -6 0 -14Z', ink, 1.3, warm) + b(-3, -3, 6, 9, teal, 'none', 1),
        -a
      )
      return (
        title('向左偏 ' + fmt(a, '°'), '水流向右 3 m/s') +
        b(15, 29, 330, 126, pale, 'none', 4) +
        b(15, 40, 330, 103, sky, 'none', 1) +
        rep(4, (i) => east(38 + (i % 2) * 235, 71 + 41 * Math.floor(i / 2), 38, blue)) +
        l(170, 40, 170, 143, gray, 1, '2 3') +
        dash(170, 143, 170 + 0.86 * dx, 40, rust) +
        o(170, 40, 3, teal, white) +
        boat +
        values('渡河用时 ' + fmt(dt, 's'), '漂移 ' + fmt(dx, 'm'))
      )
    },
    3100
  )
  scene(
    'P05-2',
    '落点',
    '同一时刻比较平抛与自由落体。两球的竖直位移相等。',
    (h, d, u) => {
      const sec = Math.sqrt(h / 5)
      const path = (q) => [76 + d * q * 5.35, 39 + h * q * q * 5.35]
      const [x, y] = path(u)
      return (
        title('橙色 · 自由落体', '绿色 · 水平抛出') +
        floor(27, 47 + h * 5.35, 180) +
        dash(44, 39, 44, 39 + h * 5.35) +
        graph(path, 40, teal, 1.6, '3 3') +
        dash(44, y, x, y, gray) +
        ball(44, y, rust) +
        ball(x, y) +
        t(281, 64, '已过时间', dim, 13) +
        t(281, 87, fmt(sec * u, 's'), ink, 16) +
        t(281, 119, '水平位移 ' + fmt(d * u, 'm'), dim, 13) +
        values('到地面用时 ' + fmt(sec, 's'), '射程 ' + fmt(d, 'm'))
      )
    },
    2600
  )
  scene(
    'P05-3',
    '抛物线',
    '绿色实线随当前角度变化。灰色虚线是 45° 的参考轨迹。',
    (a, d, u) => {
      const vy = 10 * sin(rad(a)),
        sec = vy / 5
      const trajectory = (r) => [60 + 24 * d * r, 148 - 24 * (vy * sec * r - 5 * (sec * r) ** 2)]
      const [x, y] = trajectory(u)
      return (
        title('抛射角 ' + fmt(a, '°'), '飞行时间 ' + fmt(sec, 's')) +
        floor(30, 155, 300) +
        graph((r) => [60 + 240 * r, 148 - 240 * r * (1 - r)], 50, gray, 1.4, '4 4') +
        graph(trajectory, 50, teal) +
        ball(x, y, gold) +
        values('最高 ' + fmt((vy * vy) / 20, 'm'), '射程 ' + fmt(d, 'm'))
      )
    },
    2400
  )
  scene(
    'P06-1',
    '圆周',
    '慢放 1 s 的运动。圆点切向速度为绿色，向心加速度为橙色，箭头只示方向。',
    (n, a, u) => {
      const q = 2 * PI * n * u,
        x = 159 + 51 * cos(q),
        y = 91 - 51 * sin(q)
      return (
        title('转盘俯视', '慢放 · ' + fmt(u, 's')) +
        o(159, 91, 51, bg, gray, 1.3) +
        l(x, y, 159, 91, gray, 1) +
        o(159, 91, 3, ink) +
        (n > 0
          ? segment(x, y, x - 27 * sin(q), y - 27 * cos(q), teal) +
            segment(x, y, x - 32 * cos(q), y + 32 * sin(q), rust)
          : '') +
        ball(x, y, gold, 6) +
        values('转过 ' + fmt(n * u) + ' 转', '线速度 ' + fmt(PI * n, 'm/s'))
      )
    },
    5000
  )
  scene('P06-2', '顶点受力', '仅画小球的受力。杆力向上时为推力，向下时为拉力。', (v, f) => {
    return (
      title('顶点截面', '向下为正') +
      p('M53 140a69 69 0 0 1 138 0', gray, 1.2, 'none', '4 4') +
      l(122, 71, 122, 140, gray, 4) +
      o(122, 140, 3, ink) +
      north(107, 72, -24, rust) +
      north(137, 72, -2.4 * f, teal) +
      ball(122, 71, gold, 9) +
      t(33, 85, '重力', rust, 13) +
      t(270, 72, f < 0 ? '杆推小球' : f === 0 ? '杆力为零' : '杆拉小球', teal) +
      t(270, 99, '竖直合力向下', ink, 13) +
      values('重力 10 N', '径向合力 ' + fmt((v * v) / 0.9, 'N'))
    )
  })
  scene('P07-1', '距球心', '引力公式的距离从球心量起。绿色标半径，橙色标表面以上高度。', (x, ratio) => {
    const end = 70 + 49 * (1 + x)
    return (
      title('球心 O 到探测器', '以半径 R 为单位') +
      o(70, 94, 49, sky, blue) +
      p('M37 58l12 8 -2 14 21 8 7 23 -12 20 -11 -16 -10 -7 -5 -20 -13 -7', teal, 1.1, pale) +
      o(70, 94, 3, ink) +
      t(70, 113, 'O') +
      l(70, 94, 119, 94, teal, 2.4) +
      l(119, 94, end, 94, rust, 2.4) +
      t(95, 83, 'R', teal) +
      dash(119, 38, 119, 144) +
      b(end - 8, 86, 16, 16, warm, rust, 3) +
      b(end - 5, 69, 10, 14, blue, ink, 1) +
      b(end - 5, 105, 10, 14, blue, ink, 1) +
      values('球心距 ' + fmt(1 + x) + 'R', 'g/g₀ = ' + fmt(ratio))
    )
  })
  scene(
    'P07-2',
    '椭圆轨道',
    '近地点固定在 a₀。等时间内扫过的面积相等，靠近中心天体时运动更快。',
    (a, T, u) => {
      const rx = 15 * a,
        e = 1 - 1 / a,
        ry = rx * sqrt(1 - e ** 2),
        cx = 240 - 15 * (a - 1)
      // Newton iteration for Kepler's equation E - e sin E = M, 0 ≤ e ≤ 0.8.
      const M = 2 * PI * u
      let E = M
      for (let i = 0; i < 10; i++) E -= (E - e * sin(E) - M) / (1 - e * cos(E))
      const x = cx + rx * cos(E),
        y = 90 - ry * sin(E)
      return (
        title('一周轨道示意', '半长轴 ' + fmt(a) + 'a₀') +
        ellipse(cx, 90, rx, ry, bg, teal) +
        dash(cx - rx, 90, cx + rx, 90) +
        l(240, 90, x, y, rust, 1.4) +
        ball(240, 90, gold, 8) +
        ball(x, y, teal, 4) +
        t(240, 151, '中心天体在焦点', dim, 12) +
        values('近地点距离 a₀', '远地点距离 ' + fmt(2 * a - 1) + 'a₀')
      )
    },
    4900
  )
  scene('P08-1', '功率与力', '绿条表示牵引力，橙条表示阻力。在 20 m/s 处两者等长。', (v, f) => {
    return (
      title('恒功率行驶', '牵引功率 40 kW') +
      row(61, '牵引力', (f + 2) / 8, fmt(f + 2, 'kN')) +
      row(102, '阻力', 2 / 8, '2 kN', rust) +
      t(180, 142, v === 20 ? '牵引力刚好抵消阻力' : v < 20 ? '合力向前' : '合力向后', dim) +
      values('车速 ' + fmt(v, 'm/s'), '合力 ' + fmt(f, 'kN'))
    )
  })
  scene('P08-2', '功与面积', '从原点累加有符号面积。负功会抵消此前做的正功。', (s, E) => {
    const x = 46 + 39 * s,
      y = 83 - (6 - 2 * s) * 8
    return (
      title('合力 / N', '位移 / m') +
      p(`M46 83V35L${min(x, 163)} ${min(y, 83)}V83Z`, 'none', 0, pale) +
      (s > 3 ? p(`M163 83L${x} ${y}V83Z`, 'none', 0, warm) : '') +
      arrow(42, 83, 331, 83, ink, 1.3) +
      l(46, 28, 46, 151, ink, 1.3) +
      t(34, 39, '6', dim, 12, 'end') +
      t(34, 135, '−6', dim, 12, 'end') +
      t(154, 99, '3', dim, 12) +
      t(280, 75, '6', dim, 12) +
      l(46, 35, 319, 147, teal, 2) +
      dash(x, 83, x, y) +
      o(x, y, 5, rust, white) +
      values('合力功 ' + fmt(E - 12, 'J'), '动能 ' + fmt(E, 'J'))
    )
  })
  scene('P08-3', '能量转换', '取出发点下方 8 m 为零势能面。右边显示每千克物体的能量。', (h, v) => {
    return (
      title('沿固定斜面下滑', '机械能 80 J/kg') +
      l(25, 39, 179, 145, ink, 2.6) +
      dash(25, 145, 179, 145) +
      ball(31 + 18 * h, 33 + (18 * h * 106) / 154, gold, 7) +
      b(210, 45, 45, 92, pale, 'none', 0) +
      b(210, 45 + 11.5 * h, 45, 11.5 * (8 - h), teal, 'none', 0) +
      b(277, 45, 45, 92, warm, 'none', 0) +
      b(277, 45 + 11.5 * (8 - h), 45, 11.5 * h, rust, 'none', 0) +
      t(232, 154, '势能', teal, 13) +
      t(300, 154, '动能', rust, 13) +
      values('势能 ' + fmt(80 - 10 * h, 'J/kg'), '动能 ' + fmt(10 * h, 'J/kg'))
    )
  })
  scene('P08-4', '相对位移', '同一地面参考系下，从板的位移终点指向箱的位移终点。', (s, q) => {
    const end = 145 + 28 * s
    return (
      title('同一起点比较位移', '正方向向右') +
      dash(145, 32, 145, 128) +
      t(132, 46, '0', dim, 12) +
      east(145, 58, 168, teal) +
      east(145, 91, end - 145, rust) +
      t(224, 47, '箱子 6 m', teal, 13) +
      t(219, 84, '木板 ' + fmt(s, 'm'), rust, 13) +
      dash(end, 91, end, 139) +
      dash(313, 62, 313, 140) +
      east(end, 127, 313 - end, ink) +
      values('相对滑动 ' + fmt(6 - s, 'm'), '生热 ' + fmt(q, 'J'))
    )
  })
})()
;(() => {
  const {
    scene,
    fmt,
    rad,
    bg,
    ground,
    dim,
    title,
    values,
    floor,
    segment,
    east,
    north,
    ball,
    wheel,
    cart,
    spring,
    bar,
    row,
    graph,
    dash,
    ink,
    teal,
    gold,
    rust,
    gray,
    pale,
    warm,
    blue,
    sky,
    white,
    t,
    p,
    l,
    b,
    o,
    rep,
    g,
    arrow,
    ellipse,
  } = modelArt
  const { sin, cos, PI, sqrt, min, max, abs } = Math
  scene(
    'P14-1',
    '碰墙',
    '同一时间尺度比较碰前与碰后的速度。向左的速度取负。',
    (s, I, u) => {
      const incoming = u < 0.5,
        vx = incoming ? 6 : -s
      const x = 285 + (u - 0.5) * vx * 82
      return (
        title(incoming ? '碰前' : '碰后', '墙对球的冲量 ' + fmt(I, 'N·s')) +
        b(298, 35, 13, 107, ground, gray, 1) +
        rep(9, (i) => l(299, 45 + i * 11, 310, 34 + i * 11, gray, 1.1)) +
        dash(32, 100, 286, 100) +
        ball(x, 100, gold, 12) +
        east(x, 71, vx * 18, incoming ? teal : rust) +
        values('初动量 3 kg·m/s', '末动量 ' + fmt(-0.5 * s, 'kg·m/s'))
      )
    },
    2200
  )
  scene(
    'P14-2',
    '碰撞回放',
    '两车等质量。分离速率是乙车速度减甲车速度。绿色条表示动能，橙色表示损失。',
    (dv, loss, u) => {
      const tau = (u - 0.5) * 2
      const arrived = tau >= 0
      const v1 = arrived ? 2 - dv / 2 : 4,
        v2 = arrived ? 2 + dv / 2 : 0
      const x1 = 160 + 29 * v1 * tau,
        x2 = 200 + 29 * v2 * tau
      const condition = dv === 0 ? '粘连' : dv === 4 ? '完全弹性' : '部分动能转化'
      const left = 330 * (1 - (arrived ? loss : 0) / 8)
      return (
        title((arrived ? '碰后' : '碰前') + ' · ' + condition, '总动量 4 kg·m/s') +
        floor(14, 102, 332) +
        cart(x1, 102, '甲') +
        cart(x2, 102, '乙', true) +
        east(x1 - 8, 60, 8 * v1) +
        east(x2 - 8, 60, 8 * v2, rust) +
        b(15, 120, left, 9, teal, 'none', 2) +
        b(15 + left, 120, 330 - left, 9, rust, 'none', 2) +
        t(15, 150, '动能 ' + fmt(8 - (arrived ? loss : 0), 'J'), teal, 13, 'start') +
        t(345, 150, '损失 ' + fmt(arrived ? loss : 0, 'J'), rust, 13, 'end') +
        values('甲 ' + fmt(v1, 'm/s'), '乙 ' + fmt(v2, 'm/s'))
      )
    },
    3100
  )
  scene(
    'P14-3',
    '人船位移',
    '岸边标线不动。人和船整体的水平质心位置始终不变。',
    (mass, shift, u) => {
      const boat = shift * 30 * u,
        man = boat + 180 * u
      const cm = 120 + (90 * mass) / (mass + 50)
      const x = 120 + man
      return (
        title('相对船行走 ' + fmt(6 * u, 'm'), '岸上视角') +
        b(10, 111, 340, 41, sky, 'none', 3) +
        rep(9, (i) => l(21 + 39 * i, 138 + (i % 2) * 6, 35 + 39 * i, 138 + (i % 2) * 6, '#acd4e1', 2)) +
        dash(120, 38, 120, 150) +
        dash(300, 38, 300, 150) +
        g(
          boat,
          0,
          p('M103 102H317L297 123H123Z', teal, 1.5, pale) +
            l(120, 102, 120, 110, teal) +
            l(300, 102, 300, 110, teal)
        ) +
        o(x, 58, 8, warm, rust) +
        p('M' + x + ' 67v20m0 -12l12 4m-12 -4l-11 3m11 9l-8 14m8 -14l10 14', rust, 3.3) +
        dash(cm, 33, cm, 143, teal) +
        o(cm, 134, 4, teal, white) +
        t(cm, 41, '质心', teal, 12) +
        values('人对岸 ' + fmt(man / 30, 'm'), '船对岸 ' + fmt(boat / 30, 'm'))
      )
    },
    2700
  )
  scene('P15-1', '弹簧振子', '绿色箭头表示回复力方向。此处位移可正可负，动能和势能都非负。', (x, kinetic) => {
    const at = 182 + 10 * x
    return (
      title('平衡位置为 0', '振幅 10 cm') +
      floor(18, 115, 324) +
      b(16, 52, 9, 68, ground, gray, 1) +
      [82, 182, 282]
        .map((a, i) => dash(a, 44, a, 122) + t(a, 144, ['−10 cm', '0', '+10 cm'][i], dim, 13))
        .join('') +
      spring(25, 94, at - 20) +
      b(at - 20, 75, 40, 39, warm, rust, 4) +
      east(at, 59, -x * 6, teal) +
      values('动能 ' + fmt(kinetic, '%'), '势能 ' + fmt(100 - kinetic, '%'))
    )
  })
  scene(
    'P15-2',
    '节拍对比',
    '两摆同时从小角度位置静止释放。演示的物理时间为 2 s。',
    (L, T, u) => {
      const pendulum = (x, len, period, c) => {
        const q = 0.14 * cos((2 * PI * 2 * u) / period)
        const xx = x + len * 63 * sin(q),
          yy = 38 + len * 63 * cos(q)
        return dash(x, 38, x, 147) + l(x, 38, xx, yy, c, 2) + o(x, 38, 3, ink) + ball(xx, yy, c, 8)
      }
      return (
        title('参考摆 0.25 m', '调节摆 ' + fmt(L, 'm')) +
        floor(30, 31, 300) +
        pendulum(94, 0.25, 1, teal) +
        pendulum(264, L, T, rust) +
        t(179, 83, fmt(2 * u, 's'), dim, 13) +
        values('周期 1 s', '周期 ' + fmt(T, 's'))
      )
    },
    3900
  )
  scene(
    'P16-1',
    '波形传播',
    '橙点固定在同一横坐标，黑色空心标记随同一波峰移动。',
    (sec, y, u) => {
      const time = u * sec
      const curve = (x) => [18 + 324 * x, 90 - 41 * cos((PI * ((324 * x - 30) / 34 - 2 * time)) / 2)]
      return (
        title('沿 x 正方向传播', '横向传播 ' + fmt(time * 2, 'm')) +
        arrow(15, 90, 346, 90, gray, 1.2) +
        dash(48, 32, 48, 148) +
        graph(curve, 240, teal, 2.1) +
        ball(48, 90 - 41 * cos(PI * time), rust, 6) +
        o(48 + 68 * time, 49, 9, 'none', ink, 1.4) +
        values('t = ' + fmt(time, 's'), '质点位移 ' + fmt(3 * cos(PI * time), 'cm'))
      )
    },
    3900
  )
  scene(
    'P16-2',
    '波列平移',
    '灰色是初始波形。绿点追踪同一个波峰，终态波形每隔一整个波长重合。',
    (n, speed, u) => {
      const d = (1 + 4 * n) * u
      const wave = (offset) => (x) => [17 + 326 * x, 92 - 34 * cos((PI * ((326 * x - 7) / 12 - offset)) / 2)]
      return (
        title('λ = 4 m', '已过 ' + fmt(0.5 * u, 's')) +
        l(13, 92, 347, 92, ground, 1.2) +
        graph(wave(0), 320, gray, 1.4, '4 4') +
        graph(wave(d), 320, teal, 2) +
        o(24 + 12 * d, 58, 5.5, teal, white, 1.5) +
        values('平移 ' + fmt(d, 'm'), '波速 ' + fmt(speed, 'm/s'))
      )
    },
    3900
  )
  scene('P16-3', '叠加', '上方两条曲线是同一点的两个分振动。下方曲线是同一时间轴上的合振动。', (d, A) => {
    const r = (x) => 2 * PI * 1.5 * x
    return (
      title('同频分振动', '合振幅 ' + fmt(A) + 'A') +
      l(24, 55, 336, 55, ground, 1.2) +
      l(24, 121, 336, 121, ground, 1.2) +
      graph((x) => [24 + x * 312, 55 - 18 * sin(r(x))], 100, teal) +
      graph((x) => [24 + x * 312, 55 - 18 * sin(r(x) + d * PI)], 100, rust, 2, '4 3') +
      graph((x) => [24 + x * 312, 121 - 16 * (sin(r(x)) + sin(r(x) + d * PI))], 100, blue, 2.4) +
      values('路程差 ' + fmt(d, 'm'), A < 0.001 ? '完全抵消' : A > 1.999 ? '完全加强' : '部分叠加')
    )
  })
  scene('P17-1', '光路', '实线为光路。把 45° 入射角与上方所示临界角比较，箭头不表示光强。', (n, C) => {
    const sine = n * sin(PI / 4),
      angle = Math.asin(min(sine, 1))
    return (
      b(15, 90, 330, 65, sky, 'none', 0) +
      l(15, 90, 345, 90, blue) +
      title('空气 n ≈ 1', '临界角 ' + fmt(C, '°')) +
      dash(180, 22, 180, 155) +
      t(29, 134, '介质 n = ' + fmt(n), blue, 13, 'start') +
      arrow(125, 145, 180, 90, teal, 2.3) +
      arrow(180, 90, 235, 145, rust, 2.3) +
      p('M180 114A24 24 0 0 1 163 107', teal, 1.3) +
      (sine <= 1 ? arrow(180, 90, 180 + 83 * sin(angle), 90 - 83 * cos(angle), teal, 2.4) : '') +
      t(192, 38, '法线', gray, 12, 'start') +
      values('入射角 45°', sine > 1 ? '全反射' : '折射角 ' + fmt((angle * 180) / PI, '°'))
    )
  })
  scene('P17-2', '条纹', '明纹之间的间距随屏距增大。括弧跨过五条亮纹，恰好覆盖四个间隔。', (L, step) => {
    const gap = step * 11
    const n = Math.ceil(152 / gap)
    return (
      title('屏上条纹 · 局部', '600 nm 单色光示意') +
      b(15, 40, 330, 67, '#322822', 'none', 4) +
      rep(2 * n + 1, (i) => {
        const x = 180 + gap * (i - n)
        if (abs(x - 180) + gap * 0.25 > 162) return ''
        return (
          b(x - gap * 0.23, 41, gap * 0.46, 65, '#995432', 'none', 0) +
          b(x - gap * 0.12, 41, gap * 0.24, 65, '#ffa247', 'none', 0)
        )
      }) +
      l(180 - 2 * gap, 123, 180 + 2 * gap, 123, ink) +
      rep(5, (i) => l(180 + (i - 2) * gap, 110, 180 + (i - 2) * gap, 128, ink, 1.3)) +
      t(180, 147, fmt(4 * step, 'mm'), ink, 14) +
      values('屏距 ' + fmt(L, 'm'), '条纹间距 ' + fmt(step, 'mm'))
    )
  })
})()
;
// scenes-fields.js
'use strict'
;(() => {
  const {
    scene,
    fmt,
    rad,
    ground,
    dim,
    title,
    values,
    floor,
    segment,
    east,
    north,
    ball,
    bar,
    row,
    graph,
    dash,
    ink,
    teal,
    gold,
    rust,
    gray,
    pale,
    warm,
    blue,
    sky,
    white,
    t,
    p,
    l,
    b,
    o,
    rep,
    g,
    arrow,
    particle,
    lab,
    ellipse,
  } = modelArt
  const { sin, cos, PI, sqrt, min, max, abs } = Math
  const metal = (x, y, charge) =>
    o(
      x,
      y,
      27,
      charge < 0 ? sky : charge === 0 ? '#f1f4f1' : warm,
      charge < 0 ? blue : charge === 0 ? gray : rust
    ) + t(x, y + 5, (charge > 0 ? '+' : '') + fmt(charge), ink, 15)
  scene('P09-1', '接触分电', '先相加再平分。符号随电荷量变化，灰球为电中性。', (q, z) => {
    return (
      title('接触前 / nC', '分开后 / nC') +
      metal(50, 87, 6) +
      metal(121, 87, q) +
      arrow(166, 87, 194, 87, dim) +
      metal(235, 87, z) +
      metal(306, 87, z) +
      [50, 121, 235, 306].map((x, i) => t(x, 138, i % 2 ? '乙' : '甲', dim, 13)).join('') +
      values('电荷总量 ' + fmt(q + 6, 'nC'), '每球 ' + fmt(z, 'nC'))
    )
  })
  scene('P09-2', '距离与力', '以同号电荷为例，箭头只表示方向。下方标出距离和力与初值的比。', (r, F) => {
    const a = 180 - 2 * r,
      z = 180 + 2 * r
    return (
      title('排斥 · 等大反向', '两点电荷相距 ' + fmt(r, 'cm')) +
      particle(a, 80, '+', 12) +
      particle(z, 80, '+', 12) +
      east(a - 17, 80, -32, rust) +
      east(z + 17, 80, 32, rust) +
      l(a, 122, z, 122, teal) +
      l(a, 117, a, 127, teal) +
      l(z, 117, z, 127, teal) +
      t(180, 145, fmt(r, 'cm'), ink, 13) +
      values('r/r₀ = ' + fmt(r / 20), 'F/F₀ = ' + fmt(F / 9))
    )
  })
  scene(
    'P09-3',
    '场强合成',
    '观察点上方是左电荷的场，下方是右电荷的场。两分量各按数值标出，箭头只示方向。',
    (x, E) => {
      const xx = 48 + 44 * x
      return (
        title('两个正电荷', E === 0 ? '合场为零' : E > 0 ? '合场向右' : '合场向左') +
        dash(48, 89, 312, 89) +
        particle(48, 89, '+') +
        particle(312, 89, '+') +
        t(48, 120, '1 nC', rust, 13) +
        t(312, 120, '4 nC', rust, 13) +
        o(xx, 89, 5, ink) +
        dash(xx, 49, xx, 129) +
        east(xx, 57, 35, teal) +
        east(xx, 123, -35, blue) +
        t(xx, 146, 'P', ink, 13) +
        values('向右 ' + fmt(9 / x ** 2, 'N/C'), '向左 ' + fmt(36 / (6 - x) ** 2, 'N/C'))
      )
    }
  )
  scene('P10-1', '电势能', '取电势为零处的电势能为零。一个电子的电势能以 eV 计，数值与电势相反。', (v, w) => {
    const y = 92 - 5.3 * v,
      h = 92 + 5.3 * v
    return (
      title('电势 / V', '电势能 / eV') +
      dash(15, 92, 170, 92) +
      dash(190, 92, 345, 92) +
      l(34, 76.1, 81, 76.1, teal, 3) +
      l(108, y, 155, y, teal, 3) +
      l(206, 107.9, 253, 107.9, rust, 3) +
      l(280, h, 327, h, rust, 3) +
      t(57, 67, 'A', teal, 13) +
      t(132, y > 85 ? y + 19 : y - 9, 'B', teal, 13) +
      t(230, 127, 'A', rust, 13) +
      t(303, h > 80 ? h + 19 : h - 9, 'B', rust, 13) +
      values('UAB = ' + fmt(3 - v, 'V'), 'ΔEₚ = ' + fmt(-w, 'eV'))
    )
  })
  scene('P10-2', '平行板', '相同面积内的箭头疏密示意电场强弱。电源保持接通，板间电压不变。', (d, E) => {
    const top = 89 - 8 * d,
      bottom = 89 + 8 * d,
      count = Math.round(E * 2)
    return (
      title('连接理想电源', '12 V') +
      p('M63 ' + top + 'H36V79M36 98V' + bottom + 'H63', gray, 1.8) +
      l(23, 79, 49, 79, ink, 2.6) +
      l(29, 98, 43, 98, ink, 2.6) +
      t(16, 77, '+', rust, 13) +
      t(16, 103, '−', blue, 13) +
      b(63, top - 5, 221, 5, warm, rust, 1) +
      b(63, bottom, 221, 5, sky, blue, 1) +
      rep(count, (i) => north(68 + (211 * (i + 0.5)) / count, top + 2, top - bottom + 5, teal)) +
      l(306, top, 306, bottom, ink, 1.4) +
      l(300, top, 312, top, ink) +
      l(300, bottom, 312, bottom, ink) +
      t(328, 94, 'd', dim, 14) +
      values('板距 ' + fmt(d, 'mm'), '场强 ' + fmt(E, 'kV/m'))
    )
  })
  scene(
    'P10-3',
    '偏转轨迹',
    '以正电荷为例，沿电场方向弯曲。灰色虚线是加速电压为 50 V 时的参考轨迹。',
    (voltage, y, u) => {
      const curve = (shift) => (q) => [94 + 149 * q, 78 + shift * 3.725 * q * q]
      const [x, yy] = curve(y)(u)
      return (
        title('正电荷向右入射', '偏转区长 4 cm') +
        b(94, 33, 149, 5, warm, rust, 2) +
        b(94, 147, 149, 5, sky, blue, 2) +
        t(81, 39, '+', rust, 15) +
        t(81, 153, '−', blue, 15) +
        rep(4, (i) => north(112 + 37 * i, 44, -96, ground)) +
        dash(94, 78, 243, 78) +
        east(36, 78, 52, teal) +
        graph(curve(8), 45, gray, 1.4, '4 4') +
        graph(curve(y), 45, teal, 2.1) +
        ball(x, yy, gold, 6) +
        p('M255 78h9m-4 0v' + 3.725 * y + 'm-5 0h9', rust, 1.5) +
        t(297, 85 + y * 1.8625, 'y', rust) +
        values('电压 ' + fmt(voltage, 'V'), '偏移 ' + fmt(y, 'mm'))
      )
    },
    2400
  )
  scene('P11-1', '拉伸导线', '线长变成原来的 n 倍，直径变成原来的 1/√n，横截面积变成原来的 1/n。', (n, R) => {
    const wire = (y, len, r, c, f) =>
      b(36, y - r, len, 2 * r, f, c, 0) + ellipse(36, y, 6, r, f, c) + ellipse(36 + len, y, 6, r, f, c)
    return (
      title('金属丝体积不变', '电阻率不变') +
      wire(59, 92, 17, teal, pale) +
      wire(119, 92 * n, 17 / sqrt(n), rust, warm) +
      t(152, 64, '原长 L₀', teal, 13, 'start') +
      values('长度比 ' + fmt(n), '横截面积比 ' + fmt(1 / n))
    )
  })
  const meter = (x, y, k) => o(x, y, 15, white, ink, 1.7) + t(x, y + 5, k, ink)
  const resistor = (x, y, text, c = teal) =>
    b(x - 28, y - 11, 56, 22, c === teal ? pale : warm, c, 1) + t(x, y + 5, text, c, 13)
  scene('P11-2', '分流', '上支路是表头。满偏时两支路电压都为 0.1 V。', (i, r) => {
    return (
      title('表头满偏 1 mA', '总电流 ' + fmt(i, 'mA')) +
      p('M14 90H83V53H277V128H83V90M277 90H345') +
      o(83, 90, 3) +
      o(277, 90, 3) +
      meter(180, 53, 'G') +
      resistor(180, 128, 'R', rust) +
      east(26, 90, 32, ink) +
      east(95, 53, 44) +
      east(95, 128, 44, rust) +
      t(180, 90, '两端电压相等', dim, 13) +
      values('分流 ' + fmt(i - 1, 'mA'), 'R = ' + fmt(r, 'Ω'))
    )
  })
  scene('P11-3', '电表外接', '安培表在分支节点以外，读数包含电压表分流。量程和电源没有画出。', (r, R) => {
    return (
      title('外接法', 'Rx = 100 Ω') +
      p('M15 72H345M107 72V132H279V72') +
      meter(58, 72, 'A') +
      resistor(190, 72, 'Rx') +
      meter(190, 132, 'V') +
      o(107, 72, 3) +
      o(279, 72, 3) +
      east(118, 72, 31) +
      east(118, 132, 31, rust) +
      t(188, 47, '待测支路', teal, 13) +
      values('U/I = ' + fmt(R, 'Ω'), '低估 ' + fmt(100 - R, '%'))
    )
  })
  scene('P12-1', '能量分配', '输入功率等于机械功率与铜损之和。线圈电流越大，发热增长越快。', (i, P) => {
    return (
      title('输入与输出', '各条使用同一标尺') +
      row(54, '输入', i / 6, fmt(12 * i, 'W'), blue) +
      row(94, '机械输出', P / 72, fmt(P, 'W')) +
      row(134, '铜损', (i * i) / 36, fmt(2 * i * i, 'W'), rust) +
      values('工作电流 ' + fmt(i, 'A'), '效率 ' + fmt((100 * P) / (12 * i), '%'))
    )
  })
  scene(
    'P12-2',
    '内外电阻',
    '电流相同时，两个串联电阻分得的电压与电阻成正比。外电阻为零只作理论比较。',
    (r, P) => {
      const current = 6 / (2 + r)
      return (
        title('电动势 6 V', '内阻 2 Ω') +
        row(55, '内电压', current / 3, fmt(2 * current, 'V'), rust) +
        row(92, '外电压', (r * current) / 6, fmt(r * current, 'V')) +
        row(131, '输出功率', P / 4.5, fmt(P, 'W'), blue) +
        values('电流 ' + fmt(current, 'A'), '输出效率 ' + fmt((100 * r) / (r + 2), '%'))
      )
    }
  )
  scene('P12-3', '电压分配', '端电压与内阻两端电压的和始终等于电动势。', (i, v) => {
    return (
      title('电动势 = 端电压 + 内电压', 'E = 3 V') +
      b(30, 61, 100 * v, 39, teal, 'none', 3) +
      b(30 + 100 * v, 61, 100 * i, 39, rust, 'none', 3) +
      rep(
        7,
        (j) => l(30 + 50 * j, 105, 30 + 50 * j, 113, ink, 1.4) + t(30 + 50 * j, 134, fmt(j / 2), dim, 13)
      ) +
      values('端电压 ' + fmt(v, 'V'), '内电压 ' + fmt(i, 'V'))
    )
  })
  scene(
    'P13-1',
    '线圈转动',
    '绿线是线圈的侧视投影，橙箭头是选定的正法线方向，蓝箭头是磁场。',
    (angle, phi) => {
      const a = rad(angle)
      return (
        title('侧视图', '法线转角 ' + fmt(angle, '°')) +
        rep(3, (i) => east(53, 49 + 42 * i, 253, sky)) +
        east(50, 91, 265, blue) +
        t(325, 96, 'B', blue) +
        l(180 - 55 * sin(a), 91 + 55 * cos(a), 180 + 55 * sin(a), 91 - 55 * cos(a), teal, 4.4) +
        segment(180, 91, 180 + 59 * cos(a), 91 + 59 * sin(a), rust, 2.6) +
        ball(180, 91, gold, 4) +
        values(
          '磁通量 ' + fmt(phi, 'mWb'),
          abs(phi) < 1e-6 ? '磁场平行线圈面' : phi > 0 ? '正向穿过' : '反向穿过'
        )
      )
    }
  )
  scene('P13-2', '波长', '同一水平距离内，波长越短，波峰越密。竖直高度不代表单个光子能量。', (lambda, E) => {
    const waves = (y, w, c) => graph((x) => [24 + 312 * x, y - 18 * sin((2 * PI * x * 1600) / w)], 250, c, 2)
    return (
      title('参考光 620 nm', '观察光 ' + fmt(lambda, 'nm')) +
      dash(24, 62, 336, 62) +
      waves(62, 620, teal) +
      dash(24, 122, 336, 122) +
      waves(122, lambda, rust) +
      values('单个光子 ' + fmt(E, 'eV'), '光子数率比 ' + fmt(lambda / 620))
    )
  })
})()
;(() => {
  const {
    scene,
    fmt,
    rad,
    ground,
    dim,
    title,
    values,
    floor,
    segment,
    east,
    north,
    ball,
    bar,
    row,
    graph,
    dash,
    ink,
    teal,
    gold,
    rust,
    gray,
    pale,
    warm,
    blue,
    sky,
    white,
    t,
    p,
    l,
    b,
    o,
    rep,
    g,
    arrow,
    particle,
    lab,
    ellipse,
  } = modelArt
  const { sin, cos, PI, sqrt, min, max, abs } = Math
  function crosses(x, y, n, m, dx, dy) {
    return rep(n * m, (i) =>
      p(
        'M' + (x + dx * (i % n) - 3) + ' ' + (y + dy * Math.floor(i / n) - 3) + 'l6 6m0 -6l-6 6',
        '#abc6c2',
        1.35
      )
    )
  }
  scene('P18-1', '有效长度', '绿色为电流方向。橙色标出导线垂直于磁场的长度分量。', (angle, f) => {
    const q = rad(angle),
      x = 180 - 57 * cos(q),
      y = 94 + 57 * sin(q)
    return (
      title('B 水平向右', '电流夹角 ' + fmt(angle, '°')) +
      rep(3, (i) => east(45, 52 + 42 * i, 262, sky)) +
      segment(x, y, 360 - x, 188 - y, teal, 3.3) +
      dash(x, y, 68, y) +
      dash(360 - x, 188 - y, 68, 188 - y) +
      l(68, y, 68, 188 - y, rust, 2.5) +
      t(29, 98, 'L⊥', rust) +
      values('L⊥ = ' + fmt(f * 0.5, 'm'), '安培力 ' + fmt(f, 'N'))
    )
  })
  scene(
    'P18-2',
    '轨迹',
    '以正粒子、磁场垂直纸面向里为例。每次演示用同样的时间转过半圈。',
    (v, d, u) => {
      const r = 28.5 * d,
        x0 = 130,
        y = 93
      const curve = (s) => [x0 + r * sin(PI * s), y + r * cos(PI * s)]
      const [x, yy] = curve(u)
      return (
        title('沿右方进入', '× 磁场向里') +
        b(x0, 30, 208, 126, '#f1f8f5', 'none', 1) +
        crosses(153, 46, 6, 4, 34, 31) +
        l(x0, 30, x0, 156, blue, 1.8) +
        east(x0 - 49, y + r, 47, teal) +
        east(x0 - 2, y - r, -47, rust) +
        graph(curve, 90, teal, 2) +
        l(x0, y, x, yy, rust, 1.35) +
        ball(x, yy, gold, 5) +
        values('半径 ' + fmt(d / 2, 'm'), '过界间距 ' + fmt(d, 'm'))
      )
    },
    2500
  )
  scene(
    'P18-3',
    '两段磁场',
    '以正离子为例。选速区的电场力与磁场力平衡，分析区只受磁场力。',
    (B, r, u) => {
      const radius = r * 2.1,
        theta = PI * u
      return (
        title('Ⅰ　匀速直线', 'Ⅱ　匀速圆周') +
        b(15, 34, 155, 5, warm, rust, 2) +
        b(15, 149, 155, 5, sky, blue, 2) +
        crosses(26, 59, 5, 3, 31, 32) +
        east(25, 121, 146) +
        north(80, 120, 24, teal) +
        north(80, 120, -24, rust) +
        o(80, 120, 4, gold) +
        b(187, 30, 156, 123, '#f2f8f6', 'none', 1) +
        crosses(206, 44, 4, 4, 38, 32) +
        l(187, 30, 187, 153, gray, 1.6) +
        graph((q) => [187 + radius * sin(q * PI), 121 - radius + radius * cos(q * PI)], 90, teal, 2.3) +
        ball(187 + radius * sin(theta), 121 - radius + radius * cos(theta), gold, 5) +
        values('选出 ' + fmt(4 / B, 'km/s'), '半径 ' + fmt(r, 'cm'))
      )
    },
    2300
  )
  scene('P19-1', '电量与面积', '矩形面积为通过的电荷量。同一张图中虚线一直表示原来的条件。', (sec, I) => {
    const width = 278 * sec,
      h = 51 * I
    return (
      title('感应电流 / A', '时间 / s') +
      p('M41 142h' + width + 'v-' + h + 'H41Z', teal, 1.8, pale) +
      p('M41 91H96.6V142', rust, 1.7, 'none', '4 4') +
      arrow(41, 142, 338, 142, gray, 1.1) +
      arrow(41, 142, 41, 31, gray, 1.1) +
      t(30, 43, '2', dim, 12) +
      t(30, 95, '1', dim, 12) +
      t(95, 157, '0.2', dim, 12) +
      t(319, 157, '1', dim, 12) +
      values('电流 ' + fmt(I, 'A'), '通过电量 0.2 C')
    )
  })
  scene(
    'P19-2',
    '导轨与棒',
    '磁场向里，棒向右运动。棒中电流向上，安培力向左，两水平力用同一标尺。',
    (v, F) => {
      return (
        title('垂直纸面向里', '速度 ' + fmt(v, 'm/s')) +
        crosses(62, 59, 9, 4, 32, 22) +
        p('M335 42H25V142H335', ink, 2.5) +
        b(16, 66, 18, 50, white, ink, 0) +
        t(25, 97, 'R', ink, 12) +
        b(172, 35, 12, 113, pale, teal, 1) +
        east(184, 91, 78, teal) +
        east(172, 91, -39 * (2 - F), rust) +
        (v > 0 ? north(178, 121, 49, blue) : '') +
        t(290, 96, '牵引力', teal, 13) +
        values('安培力 ' + fmt(2 - F, 'N'), F === 0 ? '合力为零' : F > 0 ? '合力向右' : '合力向左')
      )
    }
  )
  scene('P19-3', '电流斜率', '橙线是原条件。相同的电流降幅在更短时间内完成，图线更陡。', (ms, V) => {
    return (
      title('线圈电流 / A', '时间 / ms') +
      arrow(40, 137, 335, 137, gray, 1.3) +
      arrow(40, 137, 40, 30, gray, 1.3) +
      t(25, 49, '4', dim, 12) +
      rep(5, (i) => t(40 + i * 70, 155, i * 10, dim, 12)) +
      l(40, 45, 180, 137, rust, 1.7, '4 3') +
      l(40, 45, 40 + 7 * ms, 137, teal, 2.5) +
      o(40 + 7 * ms, 137, 4, teal, white) +
      values('|ΔI/Δt| ' + fmt(4000 / ms, 'A/s'), '电动势 ' + fmt(V, 'V'))
    )
  })
  scene('P20-1', '等效发热', '画的是电流的平方。绿色区域面积与橙色虚线下的矩形面积相等。', (pct, I) => {
    const x = 44 + 2.72 * pct,
      y = 139 - 0.95 * pct
    return (
      title('电流平方 / A²', '一个周期') +
      b(44, 44, x - 44, 95, pale, teal, 0) +
      arrow(44, 139, 332, 139, gray, 1.4) +
      arrow(44, 139, 44, 30, gray, 1.4) +
      l(44, y, 316, y, rust, 2, '4 3') +
      t(32, 48, '16', dim, 12, 'end') +
      t(44, 155, '0', dim, 12) +
      t(316, 155, 'T', dim, 12) +
      values('通电 ' + fmt(pct, '%'), '均方值 ' + fmt(I ** 2, 'A²'))
    )
  })
  scene(
    'P20-2',
    '输电损耗',
    '在送端功率固定时观察电流和导线压降。横条按各自标出的量程绘制。',
    (voltage, power) => {
      const i = 100 / voltage
      return (
        title('输电线总电阻 4 Ω', '送端 100 kW') +
        row(54, '电流 / 50 A', i / 50, fmt(i, 'A'), blue, 113) +
        row(92, '压降 / 200 V', i / 50, fmt(4 * i, 'V'), teal, 113) +
        row(130, '线损 / 10 kW', power / 10, fmt(power, 'kW'), rust, 113) +
        values('线损占比 ' + fmt(power, '%'), '收到 ' + fmt(100 - power, 'kW'))
      )
    }
  )
  scene('P21-1', '电荷与场能', '极板符号随电压反向。磁场能与电场能相互转化，总和不变。', (sec, elec) => {
    const c = cos((PI * sec) / 4),
      sgn = c > 0 ? ['+', '−'] : ['−', '+']
    return (
      title('LC 回路', 't = ' + fmt(sec, 'μs')) +
      p('M68 80V44H156V60M68 106V148H156V134', gray, 1.9) +
      l(40, 80, 96, 80, ink, 3) +
      l(40, 106, 96, 106, ink, 3) +
      p('M156 60' + rep(5, () => 'a7.4 7.4 0 0 1 0 14.8'), teal, 2.2) +
      (abs(c) > 1e-9
        ? rep(
            3,
            (i) =>
              t(48 + 20 * i, 72, sgn[0], c > 0 ? rust : blue, 14) +
              t(48 + 20 * i, 127, sgn[1], c > 0 ? blue : rust, 14)
          )
        : '') +
      t(269, 65, abs(c) < 1e-9 ? '极板不带电' : c > 0 ? '上正下负' : '上负下正', dim, 13) +
      b(205, 83, 128, 17, pale, 'none', 4) +
      b(205, 83, 1.28 * elec, 17, teal, 'none', 3) +
      b(205 + 1.28 * elec, 83, 1.28 * (100 - elec), 17, rust, 'none', 3) +
      t(269, 126, '能量总量不变', dim, 13) +
      values('电场能 ' + fmt(elec, '%'), '磁场能 ' + fmt(100 - elec, '%'))
    )
  })
  scene(
    'P21-2',
    '雷达回波',
    '这里只演示波的往返，计时器需另计 2 μs 的固定延迟。',
    (sec, d, u) => {
      const target = 39 + d * 0.091
      const x = 39 + 2 * min(u, 1 - u) * (target - 39),
        y = u < 0.5 ? 72 : 116
      return (
        title('回波往返', '扣除延迟 ' + fmt(sec - 2, 'μs')) +
        b(22, 52, 17, 85, sky, blue) +
        b(target, 52, 16, 85, warm, rust) +
        east(39, 72, target - 39, teal) +
        east(target, 116, 39 - target, rust) +
        ball(x, y, gold, 6) +
        values('传播路程 ' + fmt(d * 2, 'm'), '目标距离 ' + fmt(d, 'm'))
      )
    },
    3000
  )
  scene('P22-1', '零点校正', '深绿色是与压力成正比的净输出，橙色是零点偏置。', (x, U) => {
    return (
      title('空载仍有输出', '灵敏度 0.05 V/N') +
      b(34, 58, 288, 33, ground, 'none', 3) +
      b(34, 58, 48, 33, rust, 'none', 3) +
      b(82, 58, x * 6, 33, teal, 'none', 3) +
      rep(
        7,
        (i) => l(34 + 48 * i, 97, 34 + 48 * i, 105, ink, 1.3) + t(34 + 48 * i, 126, fmt(0.4 * i), dim, 12)
      ) +
      t(180, 148, '输出电压 / V', dim, 12) +
      values('净信号 ' + fmt(U - 0.4, 'V'), '零点 0.4 V')
    )
  })
  scene('P22-2', '光敏开关', '电压表接在 3 kΩ 电阻两端。超过或达到阈值时开关闭合。', (r, v) => {
    return (
      title('光敏电阻串联分压', '触发电压 4 V') +
      p('M36 39V60M36 92V104M36 136V148M36 98H164V148H36', ink, 1.8) +
      b(27, 60, 18, 32, warm, rust, 0) +
      b(27, 104, 18, 32, pale, teal, 0) +
      arrow(73, 43, 52, 57, rust, 1.5) +
      arrow(81, 50, 60, 64, rust, 1.5) +
      t(71, 81, fmt(r, 'kΩ'), rust, 13, 'start') +
      t(78, 126, '3 kΩ', teal, 13) +
      o(164, 122, 15, white, ink) +
      t(164, 127, 'V') +
      o(265, 78, 23, v >= 4 ? '#ffdfa1' : '#edf1f0', v >= 4 ? rust : gray, 2) +
      p('M253 66l24 24m-24 0l24 -24', v >= 4 ? rust : gray, 1.8) +
      t(265, 134, v >= 4 ? '开关闭合' : '开关断开', v >= 4 ? rust : dim, 14) +
      values('读数 ' + fmt(v, 'V'), '阈值 4 V')
    )
  })
})()
;
// scenes-thermal.js
'use strict'
;(() => {
  const {
    scene,
    fmt,
    rad,
    bg,
    ground,
    dim,
    title,
    values,
    floor,
    segment,
    east,
    north,
    ball,
    wheel,
    cart,
    bar,
    row,
    graph,
    dash,
    ink,
    teal,
    gold,
    rust,
    gray,
    pale,
    warm,
    blue,
    sky,
    white,
    t,
    p,
    l,
    b,
    o,
    rep,
    g,
    arrow,
    ellipse,
    cup,
    lab,
  } = modelArt
  const { sin, cos, PI, sqrt, min, max, abs } = Math
  scene(
    'P23-2',
    '油膜测量',
    '左边是同一块油膜的面积估计，右边示意由它反推的厚度。两个方向的比例尺不同。',
    (area, d) => {
      const radius = 52 * sqrt(area / 600)
      return (
        title('俯视 · 估算面积', '侧视 · 推算厚度') +
        b(16, 32, 148, 120, sky, 'none', 3) +
        o(90, 92, radius, warm, rust) +
        rep(11, (i) => l(20 + 14 * i, 32, 20 + 14 * i, 152, '#50757d3a', 1)) +
        rep(9, (i) => l(16, 36 + 14 * i, 164, 36 + 14 * i, '#50757d3a', 1)) +
        b(193, 118, 150, 34, sky, 'none', 2) +
        b(193, 118 - d * 35, 150, d * 35, warm, rust, 1) +
        t(267, 141, '水面', blue, 12) +
        values('面积 ' + fmt(area, 'cm²'), '厚度 ' + fmt(d, 'nm'))
      )
    }
  )
  scene(
    'P24-1',
    '定容气体',
    '同一容器、相同粒子数。箭头长度按方均根速率的相对大小示意，并非所有分子等速。',
    (temp, pressure) => {
      const ratio = sqrt(pressure / 100)
      return (
        title('体积不变', '温度 ' + fmt(temp + 273, 'K')) +
        b(27, 42, 174, 103, sky, blue, 5) +
        rep(12, (i) => {
          const angle = i * 1.934
          const x = 50 + (i % 4) * 42,
            y = 61 + Math.floor(i / 4) * 32
          return (
            segment(x, y, x + 13 * ratio * cos(angle), y + 13 * ratio * sin(angle), teal, 1.4) +
            o(x, y, 4, teal, white)
          )
        }) +
        o(276, 88, 42, bg, ink) +
        rep(9, (i) => {
          const q = rad(150 + 30 * i)
          return l(276 + 32 * cos(q), 88 + 32 * sin(q), 276 + 37 * cos(q), 88 + 37 * sin(q), gray, 1.5)
        }) +
        segment(
          276,
          88,
          276 + 30 * cos(rad(150 + 1.2 * pressure)),
          88 + 30 * sin(rad(150 + 1.2 * pressure)),
          rust,
          2.7
        ) +
        o(276, 88, 3, rust) +
        t(276, 113, 'p', dim) +
        values('温度 ' + fmt(temp + 273, 'K'), '压强 ' + fmt(pressure, 'kPa'))
      )
    }
  )
  scene(
    'P24-2',
    '限位活塞',
    '活塞先上升，碰到挡板后体积固定。此时继续升温，压强才会上升。',
    (T, pressure) => {
      const v = min(1.5, T / 300)
      const y = 148 - 60 * v
      return (
        title('挡板在 1.5 L 处', T < 450 ? '等压膨胀' : T === 450 ? '刚好触挡板' : '等容升压') +
        b(49, y, 132, 148 - y, pale, 'none', 0) +
        p('M48 33V149H182V33', ink, 2.5) +
        b(49, y - 9, 132, 9, warm, rust, 1) +
        l(115, y - 9, 115, 32, rust, 5) +
        b(48, 42, 17, 7, ink, 'none', 0) +
        b(165, 42, 17, 7, ink, 'none', 0) +
        dash(48, 88, 182, 88) +
        rep(12, (i) =>
          o(64 + (i % 4) * 34, y + (146 - y) * (0.22 + 0.29 * Math.floor(i / 4)), 3.7, teal, 'none')
        ) +
        t(267, 69, '临界温度', dim, 13) +
        t(267, 94, '450 K', ink, 17) +
        t(267, 129, T <= 450 ? 'p 不变' : 'p/T 不变', teal, 14) +
        values('体积 ' + fmt(v, 'L'), '压强 ' + fmt(pressure, 'kPa'))
      )
    }
  )
  scene('P24-3', '双面薄膜', '肥皂膜有前、后两个表面，每个表面都沿整条活动边施加拉力。', (cm, F) => {
    const width = cm * 8,
      left = 180 - width / 2
    return (
      title('固定边框', '两面拉力同向') +
      b(left, 45, width, 83, sky, 'none', 0) +
      p(`M${left} 148V43h${width}V148`, ink, 3) +
      b(left - 9, 124, width + 18, 8, warm, rust, 1) +
      (cm > 0
        ? north(180 - width * 0.2, 119, cm * 2, teal) + north(180 + width * 0.2, 119, cm * 2, blue)
        : '') +
      t(180, 153, '活动边 ' + fmt(cm, 'cm'), rust, 13) +
      values('单面 ' + fmt(F / 2, 'mN'), '总拉力 ' + fmt(F, 'mN'))
    )
  })
  scene('P25-1', '能量收支', '箭头指向气体就增加内能，指向外界就减少内能。', (w, dU) => {
    return (
      title('取气体为系统', w > 0 ? '膨胀做功' : w < 0 ? '外界压缩气体' : '无功交换') +
      b(121, 48, 118, 94, pale, teal, 10) +
      t(180, 87, '气体') +
      t(180, 112, 'ΔU = ' + fmt(dU, 'J'), teal, 14) +
      east(29, 95, 81, rust) +
      t(66, 75, '吸热 60 J', rust, 13) +
      (w ? east(w > 0 ? 248 : 332, 95, w > 0 ? 84 : -84, blue) : '') +
      t(292, 75, '功 ' + fmt(abs(w), 'J'), blue, 13) +
      values('Q = 60 J', 'W外 = ' + fmt(-w, 'J'))
    )
  })
  scene('P25-2', '热机一周', '热机回到初态，吸热的一部分转化为净输出功，其余排给冷源。', (heat, eff) => {
    return (
      title('热源供热 1000 J', '内能改变量为 0') +
      b(20, 64, 114, 34, warm, 'none', 0) +
      o(155, 81, 34, pale, teal, 1.8) +
      t(155, 86, '热机', teal) +
      p('M189 81H214V53H326', teal, (34 * eff) / 100) +
      p('M189 81H214V121H326', rust, 34 * (1 - eff / 100)) +
      t(270, 87, '输出功', teal, 13) +
      t(270, 153, '向冷源放热', rust, 13) +
      values('输出 ' + fmt(1000 - heat, 'J'), '放热 ' + fmt(heat, 'J'))
    )
  })
  scene(
    'P26-1',
    '能级跃迁',
    '纵轴表示能量，能级越高，相邻两层的间隔越小。只画 n = 2 到 10。',
    (n, E, u) => {
      const y = (k) => 31 + (13.6 / k ** 2) * 34
      const start = y(n),
        end = y(2)
      return (
        title('氢原子能级', 'n = ' + n + ' → 2') +
        rep(9, (i) =>
          l(
            36,
            y(i + 2),
            171,
            y(i + 2),
            [2, n].includes(i + 2) ? teal : '#b4c6c1',
            [2, n].includes(i + 2) ? 2 : 1
          )
        ) +
        t(28, y(2) + 5, '2', dim, 12, 'end') +
        t(28, y(3) + 5, '3', dim, 12, 'end') +
        t(28, y(4) + 5, '4', dim, 12, 'end') +
        north(117, start, start - end, rust) +
        o(117, u < 0.5 ? start : end, 5.5, blue, white) +
        graph((q) => [192 + 142 * q, 93 + 10 * sin(2 * PI * (q * E - 2 * u))], 100, rust, 1.9) +
        t(265, 67, '发射光子', rust, 13) +
        t(265, 132, fmt(1240 / E, 'nm'), dim, 13) +
        values('初态 ' + fmt(-13.6 / n ** 2, 'eV'), '末态 −3.4 eV')
      )
    },
    1500
  )
  scene(
    'P26-2',
    '能量去向',
    '单个光子能量先用于克服逸出功。剩下部分是光电子可能获得的最大初动能。',
    (E, U) => {
      return (
        title('入射光子', '逸出功固定 2 eV') +
        row(52, '光子能量', E / 6, fmt(E, 'eV'), blue) +
        b(21, 84, 318, 29, bg, 'none', 3) +
        b(21, 84, 106, 29, rust, 'none', 3) +
        b(127, 84, 53 * U, 29, teal, 'none', 3) +
        t(75, 142, '逸出功', rust, 13) +
        t(227, 142, '最大初动能', teal, 13) +
        values('最大动能 ' + fmt(U, 'eV'), '遏止电压 ' + fmt(U, 'V'))
      )
    }
  )
  scene(
    'P26-3',
    '物质波',
    '用相同的水平标尺比较波长。波形表示相位变化，并非电子飞行的路径。',
    (volt, ratio) => {
      return (
        title('参考 100 V', '当前 ' + fmt(volt, 'V')) +
        dash(22, 60, 338, 60) +
        dash(22, 124, 338, 124) +
        graph((x) => [22 + x * 316, 60 - 19 * sin(8 * PI * x)], 160, teal) +
        graph((x) => [22 + x * 316, 124 - 19 * sin((8 * PI * x) / ratio)], 250, rust) +
        values('动量比 ' + fmt(1 / ratio), '波长比 ' + fmt(ratio))
      )
    }
  )
  scene(
    'P27-1',
    '母核剩余',
    '每条竖线代表一次减半后留下的份额。色带显示剩余比例，适用于大量原子核。',
    (h, remain) => {
      return (
        title('初始母核总数为 100%', '半衰期 6 h') +
        b(22, 71, 316, 33, warm, 'none', 1) +
        b(22, 71, 3.16 * remain, 33, teal, 'none', 1) +
        rep(5, (i) => {
          const x = 22 + 316 / 2 ** i
          return l(x, 66, x, 109, ink, 1.1) + t(x, 56 - 18 * (i % 2), i * 6 + ' h', dim, 12)
        }) +
        t(180, 137, '每隔 6 h，绿色区域减半', dim, 13) +
        values('剩余 ' + fmt(remain, '%'), '已衰变 ' + fmt(100 - remain, '%'))
      )
    }
  )
  scene('P27-2', '结合能', '核子总数没有改变。总结合能越大，相应的总静质量就越小。', (e, q) => {
    return (
      title('总核子数 20', '结合能比较') +
      row(56, '反应前', 140 / 180, '140 MeV') +
      row(95, '反应后', (q + 140) / 180, fmt(q + 140, 'MeV'), rust) +
      t(180, 141, q > 0 ? '反应放能，静质量减少' : q < 0 ? '反应吸能，静质量增加' : '静质量总和不变', dim) +
      values('反应后 ' + fmt(q + 140, 'MeV'), 'Q = ' + fmt(q, 'MeV'))
    )
  })
  scene('P28-1', '电能去向', '每一步只把上一步实际获得的能量传给下一环节。', (eff, e) => {
    return (
      title('能量逐级传递', '储能往返效率 80%') +
      row(53, '日照输入', 1, '40 kW·h', blue, 88) +
      row(93, '光伏发电', eff / 100, fmt(e / 0.8, 'kW·h'), teal, 88) +
      row(133, '储能输出', e / 40, fmt(e, 'kW·h'), rust, 88) +
      values('光电效率 ' + fmt(eff, '%'), '总效率 ' + fmt(e * 2.5, '%'))
    )
  })
  scene(
    'P29-1',
    '断点定位',
    '去程、回程分开画，实际在同一条光纤里。图示为传播路程，不画内部光路细节。',
    (us, d, u) => {
      const len = 27 * d
      return (
        title('同一端收发', '光速约为真空中 2/3') +
        b(22, 56, 316, 62, sky, 'none', 3) +
        b(27, 63, len, 48, pale, 'none', 0) +
        p('M' + (27 + len) + ' 48l-5 20l8 20l-8 20l5 19', rust, 2.3) +
        east(27, 76, len, teal) +
        east(27 + len, 98, -len, teal) +
        ball(27 + len * 2 * min(u, 1 - u), u < 0.5 ? 76 : 98, gold, 6) +
        t(180, 146, '回波传播总路程 ' + fmt(2 * d, 'km'), dim, 13) +
        values('单程 ' + fmt(us / 2, 'μs'), '断点距离 ' + fmt(d, 'km'))
      )
    },
    2600
  )
  scene(
    'P30-1',
    '两只钟',
    '两只钟都计量同一对事件的时间间隔。按各自参考系的时钟画出平均读数。',
    (v, T, u) => {
      const clock = (x, time, c) =>
        o(x, 85, 43, bg, dim, 1.3) +
        rep(12, (i) => {
          const a = (PI * i) / 6
          return l(x + 34 * cos(a), 85 + 34 * sin(a), x + 40 * cos(a), 85 + 40 * sin(a), gray, 1.35)
        }) +
        segment(x, 85, x + 29 * sin((PI * time * u) / 6), 85 - 29 * cos((PI * time * u) / 6), c, 2.7) +
        o(x, 85, 3, c)
      return (
        title('粒子静止系', '实验室参考系') +
        clock(89, 3, teal) +
        clock(269, T, rust) +
        t(180, 150, '一圈代表 12 μs', dim, 12) +
        values('固有 ' + fmt(3 * u, 'μs'), '实验室 ' + fmt(T * u, 'μs'))
      )
    },
    3600
  )
  scene(
    'P31-1',
    '两段过程',
    '小车先粘连再上坡，图中比较的是三个状态的能量。把坡底作为重力势能零点。',
    (m, h) => {
      const E = 10 * (1 + m) * h
      return (
        title('碰撞 → 上坡', '最高点速度为零') +
        row(52, '碰前动能', 1, '32 J', blue) +
        row(94, '碰后动能', E / 32, fmt(E, 'J'), teal) +
        row(136, '末态势能', E / 32, fmt(E, 'J'), teal) +
        values('粘连速度 ' + fmt(8 / (1 + m), 'm/s'), '损失 ' + fmt(32 - E, 'J'))
      )
    }
  )
  scene('P31-2', '相对速度', '末端同速时相对速度变为零，三角形的面积正好对应最短板长。', (speed, len) => {
    const xx = 48 + (130 * speed) / 4,
      yy = 139 - 13 * speed
    return (
      title('相对速度 / (m·s⁻¹)', '时间 / s') +
      p(`M48 139V${yy}L${xx} 139Z`, teal, 2, pale) +
      arrow(48, 139, 333, 139, dim, 1.2) +
      arrow(48, 139, 48, 29, dim, 1.2) +
      t(32, 39, '8', dim, 12) +
      t(32, 91, '4', dim, 12) +
      t(48, 156, '0', dim, 12) +
      t(178, 156, '1', dim, 12) +
      t(308, 156, '2', dim, 12) +
      o(xx, 139, 4, rust, white) +
      values('共速用时 ' + fmt(speed / 4, 's'), '面积 ' + fmt(len, 'm'))
    )
  })
  scene(
    'P31-3',
    '离轨平抛',
    '只画到最高点的最后一段圆弧和飞出后的轨迹，接收平面在轨道之外。',
    (r, d, u) => {
      const R = 48 * r,
        end = 129 + 48 * d
      const curve = (q) => [129 + 48 * d * q, 45 + 96 * q * q]
      return (
        title('末段圆弧', '水平飞出，落差 2 m') +
        p(`M${129 - R} ${45 + R} A${R} ${R} 0 0 1 129 45`, gray, 3) +
        dash(129, 45, 129, 45 + R) +
        o(129, 45 + R, 2, gray) +
        east(129, 45, sqrt(10 * r) * 15, teal) +
        graph(curve, 80, rust, 1.8, '3 3') +
        ball(...curve(u), gold, 6) +
        floor(155, 147, 161) +
        dash(129, 141, end, 141) +
        values('临界速度 ' + fmt(sqrt(10 * r), 'm/s'), '射程 ' + fmt(d, 'm'))
      )
    },
    2800
  )
  scene('P32-1', '出射切线', '橙色半径与绿色速度垂直。淡色虚线延伸到完整的四分之一圆。', (d, theta) => {
    const a = rad(theta),
      x = 106 + 103 * sin(a),
      y = 43 + 103 * cos(a)
    return (
      title('相同入射速率', '磁场带宽 ' + fmt(d, 'cm')) +
      b(106, 34, x - 106, 122, pale, 'none', 1) +
      l(106, 32, 106, 156, gray, 1.4) +
      l(x, 32, x, 156, gray, 1.4) +
      graph((q) => [106 + 103 * sin((PI * q) / 2), 43 + 103 * cos((PI * q) / 2)], 70, gray, 1.2, '3 3') +
      graph((q) => [106 + 103 * sin(a * q), 43 + 103 * cos(a * q)], 60, teal, 2.6) +
      east(47, 146, 55, teal) +
      l(106, 43, x, y, rust, 2) +
      o(106, 43, 3, rust) +
      ball(x, y, gold, 5) +
      segment(x, y, x + 36 * cos(a), y - 36 * sin(a), teal, 2.3) +
      values('偏转 ' + fmt(theta, '°'), '原方向比例 ' + fmt(100 * cos(a), '%'))
    )
  })
  scene(
    'P32-2',
    '双棒趋同',
    '示意两棒的速度随时间接近。以初速度平均值 5 m/s 作比较，横轴为归一化时间。',
    (dv, heat) => {
      const y = (q) => 92 - dv * 6.4 * Math.exp(-5 * q)
      return (
        title('速度 / (m·s⁻¹)', '无限长光滑导轨') +
        arrow(48, 148, 333, 148, dim, 1.2) +
        arrow(48, 148, 48, 29, dim, 1.2) +
        dash(48, 92, 323, 92) +
        t(35, 96, '5', dim, 12) +
        graph((q) => [48 + 270 * q, y(q)], 80, teal) +
        graph((q) => [48 + 270 * q, 184 - y(q)], 80, rust) +
        values('前棒初速 ' + fmt(5 + dv / 2, 'm/s'), '后棒初速 ' + fmt(5 - dv / 2, 'm/s'))
      )
    }
  )
  scene('P33-1', '交换坐标', '两图画同一份数据。对调坐标后，还要把斜率的单位一并取倒数。', (h, x2) => {
    return (
      title('纵轴 x² / m²', '纵轴 h / m') +
      [30, 209]
        .map(
          (x, i) =>
            arrow(x, 128, x + 123, 128, dim, 1.2) +
            arrow(x, 128, x, 36, dim, 1.2) +
            l(x, 128, x + 108, 50, teal, 2.1) +
            o(x + 27 * h, 128 - 19.5 * h, 5, rust, white) +
            t(x + 105, 41, i ? '4' : '20', dim, 11) +
            t(x + 60, 150, i ? '横轴 x² / m²' : '横轴 h / m', dim, 12) +
            t(x + 111, 142, i ? '20' : '4', dim, 11)
        )
        .join('') +
      values('斜率 5 m', '斜率 0.2 m⁻¹')
    )
  })
  scene('P33-2', '读图扣除', '把纵截距对应的总电阻分解。橙色是外部已知固定电阻，蓝色是电源内阻。', (R, Y) => {
    return (
      title('E/I = R + 2 + r', '固定部分共 3 Ω') +
      b(30, 64, 300, 28, bg, 'none', 2) +
      b(30, 64, 20, 28, blue, 'none', 1) +
      b(50, 64, 40, 28, rust, 'none', 1) +
      b(90, 64, 20 * R, 28, teal, 'none', 1) +
      rep(6, (i) => l(30 + 60 * i, 99, 30 + 60 * i, 106, dim, 1.5) + t(30 + 60 * i, 124, i * 3, dim, 12)) +
      t(181, 148, '回路总电阻 / Ω', ink, 13) +
      values('可变电阻 ' + fmt(R, 'Ω'), '外部固定电阻 2 Ω')
    )
  })
})()
;
// scenes-chemistry.js
'use strict'
;(() => {
  const {
    scene,
    fmt,
    rad,
    bg,
    ground,
    dim,
    title,
    values,
    floor,
    segment,
    east,
    north,
    ball,
    bar,
    row,
    graph,
    dash,
    ink,
    teal,
    gold,
    rust,
    gray,
    pale,
    warm,
    blue,
    sky,
    white,
    t,
    p,
    l,
    b,
    o,
    rep,
    g,
    arrow,
    ellipse,
    cup,
    drop,
    lab,
  } = modelArt
  const { sin, cos, PI, sqrt, min, max, abs } = Math
  const amt = (v, u = 'mmol') => fmt(v, u)
  function partition(y, parts) {
    let x = 22
    return parts
      .map(([k, c]) => {
        const w = k * 316
        const box = b(x, y, Math.max(0, w), 23, c, 'none', 0)
        x += w
        return box
      })
      .join('')
  }
  function halfReaction(y, a, z, change, c) {
    return (
      lab(58, y, a, 90, c === rust) +
      east(112, y, 126, c) +
      t(176, y - 9, change, c, 13) +
      lab(299, y, z, 92, c === rust)
    )
  }
  scene(
    'C01-4',
    '转移电子',
    '上下两行转移同样数目的电子。标注只追踪变价中心，配平还需补齐 O 与 H。',
    (x, y) => {
      return (
        title('变价的原子', '得失电子量相等') +
        halfReaction(66, 'Mn(+7)', 'Mn(+2)', '每个得到 5e⁻', teal) +
        halfReaction(129, 'Fe(+2)', 'Fe(+3)', '每个失去 1e⁻', rust) +
        values('得电子 ' + amt(5 * x), '失电子 ' + amt(y))
      )
    }
  )
  scene('C02-1', '碳的去向', '三条横条合计始终为 10 mmol。碳先进入 HCO₃⁻，再进入 CO₂。', (x, y) => {
    const carbonate = max(0, 10 - x),
      bicarbonate = 10 - carbonate - y
    return (
      title('10 mmol 碳', '过量 H⁺ ' + amt(max(0, x - 20))) +
      row(54, 'CO₃²⁻', carbonate / 10, amt(carbonate), blue, 78) +
      row(94, 'HCO₃⁻', bicarbonate / 10, amt(bicarbonate), teal, 78) +
      row(134, 'CO₂', y / 10, amt(y), rust, 78) +
      values(
        '已消耗 H⁺ ' + amt(min(x, 20)),
        x < 10 ? '第一步' : x === 10 ? '第一步恰好完成' : x < 20 ? '第二步' : '碳酸盐耗尽'
      )
    )
  })
  scene(
    'C02-4',
    '混合气体',
    '以总量 1 mol 为基准，按体积分数换算各自的物质的量，再分别计算质量。',
    (percent, M) => {
      const part = percent / 100
      return (
        title('He + O₂ 共 1 mol', '同温同压') +
        partition(53, [
          [1 - part, teal],
          [part, rust],
        ]) +
        t(21, 105, 'He　' + fmt(1 - part, 'mol'), teal, 13, 'start') +
        t(339, 105, 'O₂　' + fmt(part, 'mol'), rust, 13, 'end') +
        t(180, 139, '总质量 ' + fmt(M, 'g'), ink, 14) +
        values('He ' + fmt(4 * (1 - part), 'g'), 'O₂ ' + fmt(32 * part, 'g'))
      )
    }
  )
  scene('C03-1', '反应限量', '按 Fe + 2Fe³⁺ → 3Fe²⁺ 核算。横条展示反应结束后的铁元素去向。', (n, y) => {
    const solid = max(0, n - 6),
      trivalent = max(12 - 2 * n, 0)
    return (
      title('铁元素守恒', '铁总量 ' + amt(12 + n)) +
      row(54, 'Fe 固体', solid / 18, amt(solid), gray, 85) +
      row(94, 'Fe³⁺', trivalent / 18, amt(trivalent), rust, 85) +
      row(134, 'Fe²⁺', y / 18, amt(y), teal, 85) +
      values('反应掉 ' + amt(min(n, 6)) + ' 铁', n === 6 ? '恰好反应' : n > 6 ? '铁粉过量' : 'Fe³⁺ 过量')
    )
  })
  scene(
    'C03-2',
    '分开计量',
    '上条按合金质量分配，下条按贡献的电子量分配。每摩尔 Al 失去 3 mol 电子，每摩尔 Mg 失去 2 mol 电子。',
    (x, h2) => {
      const mg = (100 - x) * 0.06,
        al = x * 0.06
      return (
        title('镁 ' + amt(mg, 'g'), '铝 ' + amt(al, 'g')) +
        partition(40, [
          [mg / 6, teal],
          [al / 6, rust],
        ]) +
        t(22, 96, '镁失 ' + amt(mg / 12, 'mol') + ' e⁻', teal, 13, 'start') +
        t(338, 96, '铝失 ' + amt(al / 9, 'mol') + ' e⁻', rust, 13, 'end') +
        partition(114, [
          [mg / (24 * h2), teal],
          [al / (18 * h2), rust],
        ]) +
        values('电子总量 ' + amt(2 * h2, 'mol'), 'H₂ ' + amt(h2, 'mol'))
      )
    }
  )
  scene('C05-2', '氮的变价', '每摩尔 NO 的得电子量是每摩尔 NO₂ 的 3 倍。两者得电子总量固定。', (x, total) => {
    const no = (total * x) / 100,
      no2 = total - no
    return (
      title('铜给出 0.60 mol 电子', '分配给两种产物') +
      partition(47, [
        [(3 * no) / 0.6, teal],
        [no2 / 0.6, rust],
      ]) +
      t(22, 98, 'NO 得 ' + fmt(3 * no, 'mol') + ' e⁻', teal, 13, 'start') +
      t(338, 98, 'NO₂ 得 ' + fmt(no2, 'mol') + ' e⁻', rust, 13, 'end') +
      t(180, 137, '还原产物共 ' + fmt(total, 'mol'), dim, 14) +
      values('NO ' + amt(no, 'mol'), 'NO₂ ' + amt(no2, 'mol'))
    )
  })
  scene(
    'C06-1',
    '断键成键',
    '按键能计算能量收支。上行表示断键吸热，下行表示成键放热，中间是假想的气态原子。',
    (q, dH) => {
      const end = 120 - dH * 0.1
      return (
        title('气态原子', '每摩尔反应') +
        l(21, 120, 91, 120, teal, 2.5) +
        l(143, 40, 217, 40, dim, 2.5) +
        l(269, end, 339, end, rust, 2.5) +
        segment(91, 120, 143, 40, teal) +
        segment(217, 40, 269, end, rust) +
        t(55, 142, '反应物', teal, 13) +
        t(305, end - 12, '产物', rust, 13) +
        t(26, 69, '+800 kJ', teal, 13, 'start') +
        t(333, 59, '−' + q + ' kJ', rust, 13, 'end') +
        values('ΔH = ' + fmt(dH, 'kJ/mol'), dH < 0 ? '放热' : dH > 0 ? '吸热' : '焓变为零')
      )
    }
  )
  scene(
    'C06-3',
    '速率对照',
    '同一条反应中，A 的消耗速率数值为 B 的生成速率数值的两倍。图中用浓度变化量的绝对值。',
    (sec, v) => {
      return (
        title('2A → B', '单位 mmol/(L·s)') +
        row(56, '消耗 A', v / 40, fmt(v)) +
        row(98, '生成 B', v / 80, fmt(v / 2), rust) +
        t(180, 140, '观测时长 ' + fmt(sec, 's'), ink, 13) +
        values('|Δc(A)| 200 mmol/L', '|Δc(B)| 100 mmol/L')
      )
    }
  )
  scene(
    'C08-2',
    '金属回收',
    '浸出、分离各会损失一部分金属。算下一段的产量时，基数取上一段的产出。',
    (pct, amount) => {
      return (
        title('只追踪目标金属', '原料总质量 100 kg') +
        row(52, '原料中', 1, '20 kg', blue) +
        row(92, '已浸出', 0.8, '16 kg', teal) +
        row(132, '已回收', amount / 20, fmt(amount, 'kg'), rust) +
        values('分离损失 ' + fmt(16 - amount, 'kg'), '总回收率 ' + fmt(0.8 * pct, '%'))
      )
    }
  )
  scene(
    'C09-1',
    '能量路径',
    '两端的高度差固定，路径的最高点改变。图中只比较正、逆能垒与焓变。',
    (E, back) => {
      const y = 121 - E * 0.56,
        end = 149
      return (
        title('相对焓 / (kJ·mol⁻¹)', 'ΔH = −50 kJ/mol') +
        l(26, 121, 79, 121, teal, 2.6) +
        l(273, end, 334, end, rust, 2.6) +
        dash(67, y, 292, y) +
        p(`M79 121C129 121 136 ${y} 180 ${y}S222 ${end} 273 ${end}`, ink, 2.1) +
        north(68, 121, 121 - y, teal) +
        north(292, end, end - y, rust) +
        t(85, 145, '反应物', teal, 12) +
        t(322, 136, '产物', rust, 12) +
        values('正向 ' + fmt(E, 'kJ/mol'), '逆向 ' + fmt(back, 'kJ/mol'))
      )
    }
  )
  scene('C09-3', '量热校正', '把计量的热量分给溶液与量热器两部分，再除以本次生成水的量。', (C, H) => {
    return (
      title('共同升温 6 ℃', '水 0.050 mol') +
      partition(49, [
        [420 / (420 + C), teal],
        [C / (420 + C), rust],
      ]) +
      t(23, 101, '溶液吸热 2520 J', teal, 13, 'start') +
      t(338, 101, '量热器吸热 ' + fmt(C * 6, 'J'), rust, 13, 'end') +
      t(180, 141, '反应放热共 ' + fmt(2520 + C * 6, 'J'), dim, 14) +
      values('溶液热容 420 J/℃', '量热器 ' + fmt(C, 'J/℃'))
    )
  })
  scene('C10-2', '三段式', '表内为 2 L 容器中的物质的量。代入平衡常数前还要除以体积。', (n, pct) => {
    const rows = [
      ['量 / mol', 'A', 'B'],
      ['起始', '2', '0.20'],
      ['变化', '−' + fmt(pct / 50), '+' + fmt(n - 0.2)],
      ['平衡', fmt(2 - pct / 50), fmt(n)],
    ]
    return (
      rows
        .map(
          (fields, i) =>
            b(14, 11 + i * 36, 332, 34, [pale, bg, white, warm][i], 'none', 3) +
            fields
              .map((s, j) => t(68 + 111 * j, 33 + i * 36, s, i === 0 ? teal : i === 3 ? rust : ink, 14))
              .join('')
        )
        .join('') + values('A 净消耗 ' + fmt(pct / 50, 'mol'), 'B 净增加 ' + fmt(n - 0.2, 'mol'))
    )
  })
  scene('C10-3', '体积改变', '粒子的种类和数量暂时不变。容积越小，各组分的分压就越大。', (v, ratio) => {
    const w = 94 * v
    return (
      title('各分压同时改变', '温度保持不变') +
      b(24, 43, 302, 91, bg, gray, 1) +
      b(25, 44, w, 89, sky, 'none', 1) +
      b(25 + w, 39, 9, 99, warm, rust, 1) +
      l(34 + w, 89, 344, 89, rust, 4) +
      rep(10, (i) =>
        o(
          25 + w * (0.25 + 0.5 * (i % 2)),
          54 + 17 * Math.floor(i / 2),
          4.5,
          [teal, rust, blue][i % 3],
          white,
          1
        )
      ) +
      values('分压比 ' + fmt(1 / v), ratio === 1 ? '不移动' : ratio > 1 ? '逆向移动' : '正向移动')
    )
  })
  scene(
    'C10-4',
    '焓与熵',
    '同一标尺比较 ΔH° 和 TΔS°。横条相等时 ΔG° 为零，不能由此得出反应速率。',
    (T, G) => {
      return (
        title('反应商为 1', '单位 kJ/mol') +
        row(57, 'ΔH°', 0.5, '60') +
        row(99, 'TΔS°', T / 800, fmt(T * 0.15), rust) +
        t(180, 139, 'ΔH° − TΔS° = ' + fmt(G, 'kJ/mol'), ink, 14) +
        values('温度 ' + fmt(T, 'K'), G < 0 ? '正向有利' : G === 0 ? '处于平衡' : '逆向有利')
      )
    }
  )
})()
;(() => {
  const {
    scene,
    fmt,
    rad,
    bg,
    ground,
    dim,
    title,
    values,
    floor,
    segment,
    east,
    north,
    ball,
    bar,
    row,
    graph,
    dash,
    ink,
    teal,
    gold,
    rust,
    gray,
    pale,
    warm,
    blue,
    sky,
    white,
    t,
    p,
    l,
    b,
    o,
    rep,
    g,
    arrow,
    ellipse,
    cup,
    drop,
    lab,
  } = modelArt
  const { sin, cos, PI, sqrt, min, max, abs } = Math
  scene(
    'C11-1',
    '稀释前后',
    '烧杯示意总体积。HA 的总量仍为 1 mmol，电离的份额上升，但单位体积内 H⁺ 变少。',
    (V, alpha) => {
      const H = (10 * alpha) / V
      return (
        title('稀释前 10 mL', '稀释后 ' + fmt(V, 'mL')) +
        cup(33, 42, 90, 102, 0.05) +
        cup(238, 42, 90, 102, V / 200) +
        east(140, 97, 77, dim) +
        t(179, 83, '加水', blue) +
        values('电离度 ' + fmt(alpha, '%'), 'H⁺ ' + fmt(H, 'mmol/L'))
      )
    }
  )
  scene(
    'C11-4',
    '滴定读数',
    '以计量点为界，先找过量的 H⁺ 或 OH⁻。色条标记 pH 区间，未向溶液添加指示剂。',
    (V, pH) => {
      const diff = 2 - 0.1 * V
      const x = 33 + (294 * pH) / 14
      return (
        title('HCl 2.00 mmol', 'NaOH ' + fmt(0.1 * V, 'mmol')) +
        b(33, 55, 147, 13, '#f2bea1', 'none', 1) +
        b(180, 55, 147, 13, '#a9cde4', 'none', 1) +
        rep(15, (i) => l(33 + i * 21, 70, 33 + i * 21, 75 + (i % 7 === 0 ? 6 : 0), gray, 1.15)) +
        t(33, 100, '0', dim, 13) +
        t(180, 100, '7', dim, 13) +
        t(327, 100, '14', dim, 13) +
        p(`M${x - 7} 37h14l-7 13Z`, teal, 1.6, teal) +
        l(x, 55, x, 68, ink, 2.6) +
        t(
          180,
          138,
          diff === 0 ? '恰好中和' : (diff > 0 ? 'H⁺' : 'OH⁻') + ' 理论过量 ' + fmt(abs(diff), 'mmol'),
          ink,
          14
        ) +
        values('总体积 ' + fmt(20 + V, 'mL'), 'pH = ' + fmt(pH))
      )
    }
  )
  scene(
    'C11-5',
    '浓度换算',
    'pM 每升高 1，残余金属离子浓度就降为原来的十分之一。下方两种离子的浓度单位均为 mol/L。',
    (x, y) => {
      return (
        title('Kₛₚ = 10⁻¹⁶', 'M(OH)₂ 固液平衡') +
        lab(78, 68, 'pOH = ' + fmt(14 - x), 121) +
        east(151, 68, 50, gray) +
        lab(276, 68, 'pM = ' + fmt(y), 126, true) +
        t(180, 119, 'pM + 2pOH = 16', ink, 16) +
        t(180, 145, fmt(y) + ' + 2 × ' + fmt(14 - x) + ' = 16', dim, 13) +
        values('OH⁻  ' + fmt(10 ** (x - 14)), 'M²⁺  ' + fmt(10 ** -y))
      )
    }
  )
  scene(
    'C12-3',
    '电流分配',
    '用电流效率把通过的总电量分给主反应与其他反应。析铜消耗的电子数是铜原子数的两倍。',
    (n, gCu) => {
      return (
        title('通过 100 mmol 电子', '阴极') +
        b(23, 48, 3.14 * n, 26, teal, 'none', 2) +
        b(23 + 3.14 * n, 48, 3.14 * (100 - n), 26, rust, 'none', 2) +
        t(22, 102, '析铜 ' + fmt(n, 'mmol') + ' e⁻', teal, 13, 'start') +
        t(338, 102, '其他 ' + fmt(100 - n, 'mmol') + ' e⁻', rust, 13, 'end') +
        t(180, 140, 'Cu²⁺ + 2e⁻ → Cu', ink, 16) +
        values('铜 ' + fmt(n / 2, 'mmol'), '质量 ' + fmt(gCu, 'g'))
      )
    }
  )
  scene(
    'C13-1',
    '轨道排布',
    '每格一个轨道。单占电子的自旋平行，同一轨道的一对电子自旋相反。',
    (n, single) => {
      return (
        title('3d 的五个轨道', '电子数 ' + n) +
        rep(5, (i) => {
          const x = 52 + 64 * i,
            paired = n > i + 5,
            occupies = n > i
          return (
            b(
              x - 26,
              53,
              52,
              52,
              occupies ? (paired ? warm : pale) : bg,
              occupies ? (paired ? rust : teal) : gray,
              3
            ) +
            (occupies ? north(paired ? x - 9 : x, 96, 34, teal) : '') +
            (paired ? north(x + 9, 62, -34, rust) : '') +
            t(x, 134, paired ? '成对' : occupies ? '单占' : '空', dim, 12)
          )
        }) +
        values('成对 ' + fmt((n - single) / 2) + ' 对', '未成对 ' + single + ' 个')
      )
    }
  )
  // A dashed outline marks a site, and the radial sector gives its occupancy probability.
  function site(x, y, portion) {
    const a = PI * 2 * portion - PI / 2
    const mark =
      portion === 1
        ? o(x, y, 8.8, rust, 'none')
        : portion === 0
          ? ''
          : p(
              `M${x} ${y}v-9A9 9 0 ${portion > 0.5 ? 1 : 0} 1 ${x + 9 * cos(a)} ${y + 9 * sin(a)}Z`,
              'none',
              0,
              rust
            )
    return o(x, y, 9, white, rust, 1.2) + mark
  }
  function cell(x, y, l0, d, drawSites = false, portion = 1) {
    return (
      b(x + d, y - d, l0, l0, 'none', gray, 0) +
      b(x, y, l0, l0, 'none', teal, 0) +
      [
        [x, y],
        [x + l0, y],
        [x + l0, y + l0],
        [x, y + l0],
      ]
        .map(([a, b]) => l(a, b, a + d, b - d, dim, 1.2) + ball(a, b, teal, 4) + ball(a + d, b - d, teal, 4))
        .join('') +
      (drawSites
        ? [
            [x + l0 / 2, y + l0 / 2],
            [x + l0 / 2 + d, y + l0 / 2 - d],
            [x + d / 2, y + l0 / 2 - d / 2],
            [x + d / 2 + l0, y + l0 / 2 - d / 2],
            [x + l0 / 2 + d / 2, y - d / 2],
            [x + l0 / 2 + d / 2, y + l0 - d / 2],
          ]
            .map((q) => site(q[0], q[1], portion))
            .join('')
        : '')
    )
  }
  scene('C15-2', '晶胞占位', '橙色扇形表示面心的平均占位率。每个面心由两个相邻晶胞共享。', (pct, n) => {
    return (
      title('A 在顶点', 'B 在面心') +
      cell(36, 73, 78, 32, true, pct / 100) +
      t(254, 72, 'A　8 × ⅛ = 1', teal, 14) +
      t(254, 106, 'B　6 × ½ × ' + fmt(pct, '%'), rust, 14) +
      t(254, 134, '= ' + fmt(n), rust, 14) +
      values('顶点 A 共 1 个', '面心 B 平均 ' + fmt(n) + ' 个')
    )
  })
  scene(
    'C15-3',
    '晶胞膨胀',
    '左右晶胞的化学式单位数相同。图中只用顶点定位边界，未展开内部结构。',
    (a, rho) => {
      return (
        title('原晶胞', '均匀膨胀后') +
        cell(33, 71, 72, 28) +
        cell(223, 71, 72 * a, 28 * a) +
        east(150, 90, 47, gray) +
        values('体积比 ' + fmt(a ** 3), '密度比 ' + fmt(rho))
      )
    }
  )
})()
;(() => {
  const {
    scene,
    fmt,
    rad,
    bg,
    ground,
    dim,
    title,
    values,
    floor,
    segment,
    east,
    north,
    ball,
    bar,
    row,
    graph,
    dash,
    ink,
    teal,
    gold,
    rust,
    gray,
    pale,
    warm,
    blue,
    sky,
    white,
    t,
    p,
    l,
    b,
    o,
    rep,
    g,
    arrow,
    ellipse,
    cup,
    drop,
    lab,
  } = modelArt
  const { sin, cos, PI, sqrt, min, max, abs } = Math
  scene(
    'C16-1',
    '缺氢计数',
    '把 14 个位置两两分组，每比饱和式少一对 H，就增加一个不饱和度。圆点只用于计数。',
    (h, du) => {
      return (
        title('饱和式氢数 14', '氧不改变饱和氢数') +
        rep(
          7,
          (i) =>
            b(25 + i * 45, 48, 40, 59, i < h / 2 ? pale : warm, 'none', 6) +
            rep(2, (j) =>
              o(45 + i * 45, 66 + 23 * j, 7, i < h / 2 ? teal : white, i < h / 2 ? teal : rust, 1.3)
            )
        ) +
        t(180, 137, '(14 − ' + h + ') ÷ 2 = ' + du, ink, 16) +
        values('现有 ' + h + ' 个 H', '缺少 ' + du * 2 + ' 个 H')
      )
    }
  )
  scene('C16-3', '扣除杂质', '同一标尺下，纯度以实际取得的粗产品为分母，产率以理论纯产品为分母。', (p, y) => {
    return (
      title('质量 / g', '理论产量 10 g') +
      row(50, '理论产量', 1, '10 g', blue) +
      row(91, '粗产品', 0.8, '8 g', rust) +
      row(132, '纯产品', y / 100, fmt(0.1 * y, 'g'), teal) +
      values('杂质 ' + fmt(8 - 0.1 * y, 'g'), '产率 ' + fmt(y, '%'))
    )
  })
  scene('C18-3', '银镜折算', '在约定的计量关系中，先把不同物质折为普通醛基，再统一换算成银。', (n, gAg) => {
    return (
      title('二元醛 10 mmol', '一元醛 ' + fmt(n, 'mmol')) +
      lab(77, 64, '20 mmol —CHO', 140) +
      lab(282, 64, fmt(n, 'mmol') + ' —CHO', 140, true) +
      t(180, 69, '+', ink, 18) +
      p('M77 84V99H282V84', dim, 1.35) +
      north(180, 99, -17, dim) +
      t(180, 143, '析出 ' + fmt(40 + 2 * n, 'mmol') + ' Ag', ink, 15) +
      values('醛基 ' + fmt(n + 20, 'mmol'), '银 ' + fmt(gAg, 'g'))
    )
  })
  scene(
    'C19-2',
    '拆分肽链',
    '每个点代表一个残基，连线代表肽键。橙点是每条独立开放链的起点。示意一种分法。',
    (n, bonds) => {
      const begin = new Set(Array.from({ length: n }, (_, i) => Math.floor((i * 24) / n)))
      const point = (i) => [32 + 27 * (i < 12 ? i : 23 - i), i < 12 ? 64 : 118]
      return (
        title('沿折线共 24 个残基', '起点 ' + n + ' 个') +
        rep(23, (i) => (begin.has(i + 1) ? '' : l(...point(i), ...point(i + 1), dim, 3))) +
        rep(24, (i) => ball(...point(i), begin.has(i) ? rust : teal, 7)) +
        values('主链肽键 ' + bonds + ' 个', '水解需 ' + bonds + ' 个 H₂O')
      )
    }
  )
  scene(
    'C19-3',
    '互补配对',
    '两条链合计 500 对碱基。每对 G—C 贡献一个 G，每对 A—T 贡献一个 A。',
    (gPct, A) => {
      const GC = 500 - A
      const pair = (x, left, right, col, n) =>
        o(x, 66, 16, white, col) +
        o(x + 84, 66, 16, white, col) +
        t(x, 71, left, col) +
        t(x + 84, 71, right, col) +
        rep(n, (i) => dash(x + 18, 66 + 6 * (i - (n - 1) / 2), x + 66, 66 + 6 * (i - (n - 1) / 2), col))
      return (
        title('A—T 配对', 'G—C 配对') +
        pair(47, 'A', 'T', teal, 2) +
        pair(228, 'G', 'C', rust, 3) +
        b(22, 111, A * 0.632, 21, teal, 'none', 1) +
        b(22 + A * 0.632, 111, GC * 0.632, 21, rust, 'none', 1) +
        values('A—T ' + A + ' 对', 'G—C ' + GC + ' 对')
      )
    }
  )
  scene(
    'C20-2',
    '链与端基',
    '每个圆点表示一个单体形成的残基。相邻两点之间形成一个酯键，两端各保留一个官能团。',
    (n, M) => {
      const x = (i) => 180 + (i - (n - 1) / 2) * 13
      return (
        title('直链缩合', '相对分子质量') +
        l(x(0), 72, x(n - 1), 72, gray, 2.8) +
        rep(n, (i) => o(x(i), 72, 4.8, teal, teal)) +
        t(x(0) - 10, 77, 'HO', rust, 12, 'end') +
        t(x(n - 1) + 10, 77, 'COOH', rust, 12, 'start') +
        t(180, 131, '90 × ' + n + ' − 18 × ' + (n - 1) + ' = ' + M, ink, 15) +
        values('酯键 ' + (n - 1) + ' 个', '脱水 ' + (n - 1) + ' 个分子')
      )
    }
  )
  scene(
    'C21-1',
    '盐的来源',
    '绿色为产品中原料自带的 NaCl，橙色为除杂时新生成的 NaCl，灰色补至 18 g 参考线。',
    (x, y) => {
      return (
        title('原有目标物 18 g', '实际取得 17.1 g') +
        b(22, 56, 315, 26, ground, 'none', 1) +
        b(22, 56, 17.5 * (17.1 - x), 26, teal, 'none', 1) +
        b(22 + 17.5 * (17.1 - x), 56, 17.5 * x, 26, rust, 'none', 1) +
        t(22, 111, '来自原料 ' + fmt(17.1 - x, 'g'), teal, 13, 'start') +
        t(338, 111, '新生成 ' + fmt(x, 'g'), rust, 13, 'end') +
        t(180, 142, '原料中未回收 ' + fmt(0.9 + x, 'g'), dim, 13) +
        values('原有量 18 g', '回收率 ' + fmt(y, '%'))
      )
    }
  )
  scene('C22-1', '排放对比', '交点只代表排放相等。要严格低于另一方案，还要再多使用一次。', (n, y) => {
    const path = (x) => 48 + 14 * x
    const yAt = (g) => 143 - g * 0.21
    const x = path(n),
      fixed = yAt(180 + 5 * n),
      once = yAt(25 * n)
    return (
      title('总排放 / g', '使用次数') +
      arrow(48, 143, 344, 143, gray, 1.25) +
      arrow(48, 143, 48, 27, gray, 1.25) +
      l(48, 143, path(20), yAt(500), teal, 2.2) +
      l(48, yAt(180), path(20), yAt(280), rust, 2.2) +
      dash(x, 143, x, min(fixed, once)) +
      o(x, fixed, 4, rust, white) +
      o(x, once, 4, teal, white) +
      o(path(9), yAt(225), 6, 'none', ink) +
      t(36, yAt(180) + 4, '180', dim, 12, 'end') +
      t(48, 157, '0', dim, 12) +
      t(path(9), 157, '9', dim, 12) +
      t(path(20), 157, '20', dim, 12) +
      values('一次性 ' + fmt(25 * n, 'g'), '复用 ' + fmt(180 + 5 * n, 'g'))
    )
  })
  scene(
    'C23-1',
    '溶质去向',
    '起始 20 mg 溶质分成水中残留和材料吸附两部分。底部读数是总量，换算单位质量时再除以 0.50 g。',
    (c, q) => {
      const fixed = 20 - 0.25 * c
      return (
        title('只发生吸附', '质量守恒') +
        b(22, 46, (20 - fixed) * 15.8, 25, blue, 'none', 1) +
        b(22 + (20 - fixed) * 15.8, 46, fixed * 15.8, 25, rust, 'none', 1) +
        t(22, 101, '溶液残留', blue, 14, 'start') +
        t(336, 101, '材料吸附', rust, 14, 'end') +
        t(180, 139, '吸附量 ' + fmt(fixed, 'mg') + ' ÷ 0.50 g', dim, 14) +
        values('剩余 ' + fmt(20 - fixed, 'mg'), '吸附 ' + fmt(fixed, 'mg'))
      )
    }
  )
  scene('C24-3', '母液守恒', '左侧用液面高度表示水量。晶体不带结晶水，母液里的水只受蒸发影响。', (x, y) => {
    const water = 100 - x
    return (
      title('先蒸发再降温', '终温溶解度 20 g / 100 g 水') +
      cup(34, 39, 92, 111, water / 110) +
      t(246, 65, '母液中水 ' + fmt(water, 'g'), blue, 14) +
      t(246, 99, '溶解量 = ' + fmt(water, 'g') + ' × 0.2', dim, 13) +
      t(246, 133, '原有无水盐 60 g', ink, 14) +
      values('仍溶解 ' + fmt(60 - y, 'g'), '析晶 ' + fmt(y, 'g'))
    )
  })
  scene('C25-2', '计量与取样', '一个 MnO₄⁻ 氧化五个 Fe²⁺。箭头末端再按取样体积分数折回整份。', (v, n) => {
    return (
      title('样品定容 100.0 mL', '移取 25.00 mL') +
      rep(
        4,
        (i) =>
          b(24 + 79 * i, 57, 75, 37, i === 0 ? teal : pale, teal, 3) +
          t(61 + 79 * i, 80, '¼', i === 0 ? white : teal, 16)
      ) +
      t(62, 47, '滴定这份', teal, 12) +
      t(180, 133, fmt(0.02 * v, 'mmol') + ' × 5 × 4 = ' + fmt(n, 'mmol'), ink, 15) +
      values('移取部分 ' + fmt(n / 4, 'mmol'), '整份 ' + fmt(n, 'mmol'))
    )
  })
  scene(
    'C26-1',
    '缺陷示意',
    '100 个金属位点中，空框为空位，实心橙点为三价，实心绿点为二价。排列仅用于计数。',
    (n, t3) => {
      return (
        title('金属离子位点', '100 个 O²⁻') +
        rep(100, (i) => {
          const x = 32 + (i % 20) * 15.5,
            y = 47 + Math.floor(i / 20) * 18
          return i < n
            ? b(x - 4.5, y - 4.5, 9, 9, white, gray, 2)
            : o(x, y, 5, i < n + t3 ? rust : teal, 'none')
        }) +
        t(180, 147, '2 × ' + (100 - n - t3) + ' + 3 × ' + t3 + ' = 200', ink, 14) +
        values('M²⁺ ' + (100 - n - t3) + ' 个', 'M³⁺ ' + t3 + ' 个')
      )
    }
  )
  scene('C26-2', '反应方向', '同温下比较 Q 与 K。Q 增至 K 为止，或从更大的值降回 K。', (x, r) => {
    return (
      title('A(g) ⇌ 2B(g)', '起始 c(A) = 1 mol/L') +
      row(58, 'Q', (x * x) / 16, fmt(x * x), teal) +
      row(98, 'K', 0.25, '4', rust) +
      t(180, 141, r > 1 ? 'Q > K，B 净消耗' : r < 1 ? 'Q < K，B 净生成' : 'Q = K，无净变化', dim, 14) +
      values('c(B) ' + fmt(x, 'mol/L'), 'Q/K = ' + fmt(r))
    )
  })
})()
;
// notepad.js
'use strict'
// All drawing coordinates are normalised to the diagram, not the current window or pixel ratio.
function figureFrame(raw, caption = '放大图示') {
  if (!raw || !raw.includes('<svg')) return raw
  if (typeof pixelFigures !== 'undefined') raw = pixelFigures.transform(raw)
  return (
    '<div class="artboard">' +
    raw +
    crystalControls(raw) +
    btn(
      icon('expand', 15),
      'inspect',
      'enlarge',
      'aria-label="' + esc(caption) + '" title="' + esc(caption) + '"'
    ) +
    '</div>'
  )
}
function workingDrawing() {
  if (route === 'review' && args[1] === 'story' && typeof episodeDrawing === 'function')
    return episodeDrawing()
  if (route === 'cases') return caseDrawing()
  if (route === 'recite' && $('recitalPrompt')) return recitalDrawing()
  if (route === 'quest') {
    const row = flowRow()
    return row ? (row.pad ??= { grid: [], figure: [] }) : null
  }
  if (route !== 'run') return null
  const r = currentRun()
  if (!r) return null
  const key = currentQ().key
  r.scratch ??= {}
  r.scratch[key] ??= { grid: [], figure: [] }
  return r.scratch[key]
}
function padButton(q) {
  const paper = currentRun()?.scratch?.[q.key]
  return btn(
    icon('pen', 16) + (paper && (paper.figure.length || paper.grid.length) ? '查看草稿' : '草稿纸'),
    'scratch',
    'text pad-open'
  )
}
handlers.scratch = () =>
  showDrawing(document.querySelector('.prompt-side .artboard svg, .quest-illustration .artboard svg'), 'grid')
handlers.inspect = (el) => showDrawing(el.closest('.artboard').querySelector('svg'), 'figure')
const penColours = ['#c44921', '#1b64b1', '#142f39']
function showDrawing(original, initial) {
  const record = workingDrawing()
  let mode = initial,
    zoom = 1,
    pen = initial === 'grid' ? 0 : -1
  const sheets = record || { grid: [], figure: [] },
    undone = { grid: [], figure: [] }
  let stroke = null,
    pointer = null,
    origin = null
  const tool = (name, label, svg) =>
    '<button type="button" data-tool="' +
    name +
    '" aria-label="' +
    label +
    '" title="' +
    label +
    '">' +
    (svg ? icon(svg, 18) : label) +
    '</button>'
  const penButtons = penColours
    .map(
      (color, i) =>
        '<button type="button" data-tool="ink' +
        i +
        '" style="--pen:' +
        color +
        '" aria-label="' +
        ['橙色笔', '蓝色笔', '黑色笔'][i] +
        '"><span></span></button>'
    )
    .join('')
  pop(
    record ? '题图与草稿' : '查看图示',
    (record && original
      ? '<div class="sheet-toggle">' + tool('figure', '题图标注') + tool('grid', '空白演算') + '</div>'
      : '') +
      '<div class="paper-tools">' +
      tool('out', '缩小', 'minus') +
      '<button type="button" data-tool="fit" id="zoomText" aria-label="适应窗口"></button>' +
      tool('in', '放大', 'next') +
      '<span class="divider"></span>' +
      tool('move', '拖动图纸', 'hand') +
      penButtons +
      '<span class="divider"></span>' +
      tool('undo', '撤销', 'undo') +
      tool('redo', '重做', 'redo') +
      tool('clear', '清空') +
      '</div>' +
      '<div id="paperScroll"><div id="paperViewport"><div id="paperSheet"></div></div></div>' +
      '<div class="sheet-tip"><small id="paperHint" role="status"></small>' +
      btn(record ? '完成' : '关闭', 'close', 'btn primary') +
      '</div>'
  )
  const modal = $('modal'),
    paper = $('paperSheet'),
    scroll = $('paperScroll'),
    viewport = $('paperViewport')
  modal.classList.add('paper-dialog')
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg')
  const view = original?.viewBox?.baseVal
  const ratio = () => (mode === 'figure' && view?.height ? view.width / view.height : 1.27)
  svg.setAttribute('aria-label', '手绘标注')
  const button = (name) => modal.querySelector('[data-tool="' + name + '"]')
  function renderMarks() {
    svg.replaceChildren()
    const group = document.createElementNS(svg.namespaceURI, 'g')
    const h = 1000 / ratio()
    for (const [i, coords] of sheets[mode]) {
      const path = document.createElementNS(svg.namespaceURI, 'path')
      path.setAttribute('stroke', penColours[i])
      path.setAttribute('stroke-linecap', 'round')
      path.setAttribute('stroke-linejoin', 'round')
      path.setAttribute('stroke-width', '3.3')
      path.setAttribute('fill', 'none')
      let d = 'M' + coords[0] + ' ' + (coords[1] * h) / 1000 + 'l0.1 0'
      for (let j = 2; j < coords.length; j += 2) d += 'L' + coords[j] + ' ' + (coords[j + 1] * h) / 1000
      path.setAttribute('d', d)
      group.append(path)
    }
    svg.append(group)
    button('undo').disabled = button('clear').disabled = !sheets[mode].length
    button('redo').disabled = !undone[mode].length
  }
  function layout() {
    const w = Math.max(scroll.clientWidth - 20, 240)
    const pw = Math.min(w, (scroll.clientHeight - 18) * ratio()) * zoom
    viewport.style.width = Math.max(w, pw) + 'px'
    viewport.style.height = Math.max(scroll.clientHeight - 20, pw / ratio()) + 'px'
    paper.style.width = pw + 'px'
    paper.style.height = pw / ratio() + 'px'
    $('zoomText').textContent = Math.round(zoom * 100) + '%'
    button('in').disabled = zoom >= 4
    button('out').disabled = zoom <= 1
  }
  function toolState() {
    paper.style.cursor = pen < 0 ? 'grab' : 'crosshair'
    for (const b of modal.querySelectorAll('[data-tool]')) {
      const id = b.dataset.tool
      if (['move', 'grid', 'figure', 'ink0', 'ink1', 'ink2'].includes(id)) {
        b.setAttribute('aria-pressed', String(id === mode || (pen < 0 ? id === 'move' : id === 'ink' + pen)))
      }
    }
    $('paperHint').textContent =
      (pen < 0 ? '点 + 放大，拖动查看。选彩笔后可在图上标注。' : '用手指、手写笔或鼠标书写。') +
      (record
        ? ['cases', 'quest'].includes(route) || (route === 'review' && args[1] === 'story')
          ? '草稿保留至本题重做。'
          : '本组交卷前保留草稿。'
        : '关闭后清除标注。')
  }
  function display() {
    zoom = 1
    paper.replaceChildren()
    paper.classList.toggle('grid-sheet', mode === 'grid')
    if (mode === 'figure' && original) {
      const graphic = original.cloneNode(true)
      graphic.classList.add('source-img')
      graphic.style.width = graphic.style.height = '100%'
      graphic.style.maxWidth = 'none'
      graphic.style.margin = '0'
      paper.append(graphic)
    }
    svg.setAttribute('viewBox', '0 0 1000 ' + 1000 / ratio())
    paper.append(svg)
    renderMarks()
    layout()
    toolState()
    scroll.scrollLeft = scroll.scrollTop = 0
  }
  function savePad() {
    if (!record) return
    save()
    const toggle = document.querySelector('.pad-open')
    if (toggle && route === 'quest') toggle.outerHTML = flowPadButton()
    if (toggle && route === 'run') toggle.outerHTML = padButton(currentQ())
    if (toggle && route === 'recite') toggle.outerHTML = recitalPad(db.recitals[ss()])
  }
  function changeZoom(value) {
    const x = (scroll.scrollLeft + scroll.clientWidth / 2 - 10) / viewport.clientWidth
    const y = (scroll.scrollTop + scroll.clientHeight / 2 - 10) / viewport.clientHeight
    zoom = Math.max(1, Math.min(4, value))
    layout()
    scroll.scrollLeft = viewport.clientWidth * x - scroll.clientWidth / 2 + 10
    scroll.scrollTop = viewport.clientHeight * y - scroll.clientHeight / 2 + 10
  }
  for (const b of modal.querySelectorAll('[data-tool]'))
    b.onclick = () => {
      const action = b.dataset.tool
      const strokes = sheets[mode],
        history = undone[mode]
      if (action === 'grid' || action === 'figure') {
        mode = action
        pen = 0
        display()
        return
      }
      if (action === 'fit') changeZoom(1)
      if (action === 'in') changeZoom(zoom + 0.5)
      if (action === 'out') changeZoom(zoom - 0.5)
      if (action === 'move') pen = -1
      if (action.startsWith('ink')) pen = +action.slice(-1)
      if (action === 'undo' || action === 'redo' || action === 'clear') {
        if (action === 'clear') history.push(strokes.splice(0))
        if (action === 'undo' && strokes.length) history.push([strokes.pop()])
        if (action === 'redo' && history.length) strokes.push(...history.pop())
        renderMarks()
        savePad()
      }
      toolState()
    }
  const toPoint = (e) => {
    const box = paper.getBoundingClientRect()
    return [
      Math.round((1000 * (e.clientX - box.left)) / box.width),
      Math.round((1000 * (e.clientY - box.top)) / box.height),
    ].map((n) => Math.min(1000, Math.max(0, n)))
  }
  paper.onpointerdown = (e) => {
    if (pointer !== null || e.button !== 0) return
    if (pen >= 0 && sheets[mode].length >= 120) {
      $('paperHint').textContent = '这页草稿已满，撤销或清空后可继续。'
      return
    }
    e.preventDefault()
    paper.setPointerCapture(e.pointerId)
    pointer = e.pointerId
    if (pen < 0) {
      origin = [e.clientX + scroll.scrollLeft, e.clientY + scroll.scrollTop]
      return
    }
    stroke = toPoint(e)
    sheets[mode].push([pen, stroke])
    undone[mode] = []
    renderMarks()
  }
  paper.onpointermove = (e) => {
    if (pointer !== e.pointerId) return
    if (origin) {
      scroll.scrollLeft = origin[0] - e.clientX
      scroll.scrollTop = origin[1] - e.clientY
      return
    }
    if (!stroke || stroke.length >= 1600) return
    const [x, y] = toPoint(e)
    if (Math.hypot(x - stroke.at(-2), y - stroke.at(-1)) < 2) return
    stroke.push(x, y)
    const path = svg.lastElementChild.lastElementChild
    path.setAttribute('d', path.getAttribute('d') + 'L' + x + ' ' + y / ratio())
  }
  function finish(e) {
    if (pointer === null || pointer !== e.pointerId) return
    if (stroke) savePad()
    origin = stroke = pointer = null
  }
  paper.onpointerup = paper.onpointercancel = paper.onlostpointercapture = finish
  display()
  const resize = () => {
    if (paper.isConnected && modal.open) layout()
  }
  window.addEventListener('resize', resize)
  modal.addEventListener('close', () => window.removeEventListener('resize', resize), { once: true })
}
// The figure retains its scale while non-selected positions are subdued.
// Never expose a count, occupancy or answer through the layer controls.
function crystalControls(raw) {
  if (!raw.includes('data-crystal="cell"')) return ''
  const active = inkCrystal.positions.map((s, i) => (raw.includes(`data-site="${i}"`) ? s : ''))
  if (active.filter(Boolean).length < 2) return ''
  const choose = (s, k) => btn(s, 'sites:' + k, '', `aria-pressed="${k === 'all'}"`)
  return `<div class="site-tools field-switch" role="group" aria-label="突出晶胞位点">${choose('全部', 'all')}${active.map((s, k) => (s ? choose(s, k) : '')).join('')}</div>`
}
handlers.sites = (type, el) => {
  const box = el.closest('.artboard')
  if (!box) return
  for (const b of box.querySelectorAll('.site-tools button')) b.setAttribute('aria-pressed', String(el === b))
  for (const atom of box.querySelectorAll('[data-site]')) {
    atom.setAttribute('opacity', type === 'all' || type === atom.dataset.site ? '1' : '.11')
  }
}
;
// inputs.js
'use strict'
function entry(run, q, out) {
  const draft = run.draft[q.key],
    saved = out ? ' disabled' : ''
  if (q.type === 'pick') {
    const strokes = run.ruledOut?.[q.key] || []
    return (
      '<div class="answer-intro"><b>' +
      (out ? '选项对照' : '选出一项') +
      '</b>' +
      (out ? '' : '<small>' + icon('strike', 15) + ' 可划去干扰项</small>') +
      '</div>' +
      '<div class="options" role="group" aria-label="选项">' +
      run.order[q.key]
        .map((a, i) => {
          const active = draft === a && !out?.skip,
            letter = 'ABCD'[i]
          const tone = out ? (a === 0 ? 'right' : active ? 'bad' : '') : active ? 'selected' : ''
          const excluded = !out && strokes.includes(a)
          return (
            '<div class="choice' +
            (excluded ? ' excluded' : '') +
            '">' +
            btn(
              '<span>' +
                letter +
                '</span><div>' +
                esc(q.ans[a]) +
                '</div>' +
                (tone === 'right' ? icon('check') : tone === 'bad' ? icon('x') : ''),
              'pick:' + a,
              'option ' + tone,
              'aria-pressed="' + active + '" aria-keyshortcuts="' + letter + ' ' + (i + 1) + '"' + saved
            ) +
            (!out
              ? btn(
                  icon('strike', 17),
                  'exclude:' + a,
                  'exclude',
                  'aria-pressed="' +
                    excluded +
                    '" aria-label="排除或恢复选项 ' +
                    letter +
                    '" title="排除或恢复选项 ' +
                    letter +
                    '"'
                )
              : '') +
            '</div>'
          )
        })
        .join('') +
      '</div>'
    )
  }
  if (q.type === 'number') {
    return (
      '<div class="numeric"><div class="answer-intro"><label for="answer"><b>填写数值</b></label><small>' +
      esc(
        q.rounding ||
          (q.unit === '%'
            ? '填百分号前的数'
            : q.unit?.startsWith('×')
              ? '只填系数'
              : q.unit
                ? '单位已标出'
                : '直接填数')
      ) +
      '</small></div><div class="value-slot"><input id="answer" type="text" autocapitalize="none" autocomplete="off" inputmode="decimal" maxlength="64" aria-describedby="numberHelp" placeholder="输入答案" value="' +
      esc(draft) +
      '" ' +
      saved +
      '>' +
      (q.unit ? '<span class="answer-unit">' + esc(q.unit) + '</span>' : '') +
      '</div>' +
      (!out
        ? '<div class="mathpad">' +
          btn('±', 'numkey:sign', '', 'aria-label="切换正负号"') +
          btn('a / b', 'numkey:fraction', '', 'aria-label="输入分数线"') +
          btn('×10<sup>n</sup>', 'numkey:power', '', 'aria-label="输入科学计数法"') +
          btn('清空', 'numkey:empty', 'clear-number') +
          '</div>'
        : '') +
      '<div id="numberHelp" aria-live="polite"></div></div>'
    )
  }
  const locked = run.revealed[q.key] || out
  let html =
    '<div class="written"><div class="answer-intro"><label for="answer"><b>' +
    (locked ? '你的作答' : '写下关键步骤') +
    '</b></label><small>' +
    (locked ? '已锁定' : '也可在纸上完成') +
    '</small></div>' +
    '<textarea id="answer" maxlength="1600" placeholder="' +
    (locked
      ? out?.skip
        ? '本题已跳过'
        : '请对照纸上的作答核对要点'
      : '写出依据、列式和结论，完成后逐点核对。') +
    '" ' +
    (locked ? 'readonly' : '') +
    '>' +
    esc(draft) +
    '</textarea>' +
    (!locked
      ? '<div class="writing-tip"><small id="charCount">' +
        (draft?.length || 0) +
        ' / 1600</small><small>提交后按得分点自评</small></div>'
      : '') +
    '</div>'
  if (locked) {
    const points = out?.points ?? run.marked?.[q.key] ?? []
    html +=
      '<div class="rubric"><div class="answer-intro"><strong>按得分点自评</strong><small id="pointCount">' +
      points.length +
      ' / ' +
      q.ans.points.length +
      '</small></div>' +
      '<p class="muted">只勾选已独立写出的步骤，等价解法也可计入。</p>' +
      q.ans.points
        .map(
          (p, i) =>
            '<label><input type="checkbox" name="point" value="' +
            i +
            '" ' +
            (points.includes(i) ? 'checked' : '') +
            saved +
            '><span>' +
            esc(p) +
            '</span></label>'
        )
        .join('') +
      '</div>'
  }
  return html
}
function updateChoices() {
  const r = currentRun(),
    q = currentQ()
  if (!r || r.results[q.key]) return
  for (const b of document.querySelectorAll('.options .choice')) {
    const opt = b.querySelector('.option'),
      off = b.querySelector('.exclude')
    const index = +opt.dataset.act.split(':')[1]
    const active = r.draft[q.key] === index
    const excluded = !!r.ruledOut?.[q.key]?.includes(index)
    opt.classList.toggle('selected', active)
    opt.setAttribute('aria-pressed', String(active))
    b.classList.toggle('excluded', excluded)
    off.setAttribute('aria-pressed', String(excluded))
  }
  save()
  if (r.deferred) refreshPaper()
}
handlers.pick = (a) => {
  const run = currentRun(),
    q = currentQ()
  if (run.results[q.key]) return
  if (run.ruledOut?.[q.key]) run.ruledOut[q.key] = run.ruledOut[q.key].filter((i) => i !== +a)
  run.draft[q.key] = +a
  updateChoices()
}
handlers.exclude = (a) => {
  const r = currentRun(),
    q = currentQ()
  if (r.results[q.key]) return
  r.ruledOut ??= {}
  const old = r.ruledOut[q.key] || []
  if (r.draft[q.key] === +a) delete r.draft[q.key]
  r.ruledOut[q.key] = old.includes(+a) ? old.filter((i) => i !== +a) : [...old, +a]
  updateChoices()
}
function numberMessage(q, submit = false) {
  const input = $('answer'),
    state = $('numberHelp')
  const text = input.value.trim(),
    n = parseNumber(text, q.unit)
  const showError = !Number.isFinite(n) && submit
  input.setAttribute('aria-invalid', String(showError))
  state.classList.toggle('input-error', showError)
  if (showError)
    state.textContent =
      '请检查数值，可写 0.25、1/4、√2 或 2.5×10^-1。' +
      (q.unit ? '按题目标注的单位填数，或从单位栏选用其他可换算的单位。' : '本题只填数值。')
  else if (Number.isFinite(n) && q.rounding && Number.isFinite(reportedValue(q, n)))
    state.textContent = '按题意计为 ' + reportedValue(q, n).toFixed(q.decimals) + (q.unit ? ' ' + q.unit : '')
  else if (Number.isFinite(n) && (/[eE]/.test(text) || Number(text) !== n))
    state.textContent = '读作 ' + Number(n.toPrecision(10)) + (q.unit ? ' ' + q.unit : '')
  else state.textContent = input.disabled ? '' : '支持小数、分数、根号和科学计数法'
  return Number.isFinite(n)
}
handlers.numkey = (op) => {
  const input = $('answer')
  if (!input || input.disabled) return
  const before = input.value
  const a = input.selectionStart ?? before.length
  const b = input.selectionEnd ?? a
  if (op === 'empty') input.value = ''
  else if (op === 'sign') {
    const caret = Math.max(a, b)
    const prefix = before.slice(0, caret)
    const pos =
      Math.max(prefix.lastIndexOf('^'), prefix.toLowerCase().lastIndexOf('e'), prefix.lastIndexOf('/')) + 1
    const sign = before[pos]
    input.setRangeText(
      sign === '-' || sign === '−' ? '' : '-',
      pos,
      pos + (['+', '-', '−'].includes(sign) ? 1 : 0),
      'preserve'
    )
    if (caret === pos) input.setSelectionRange(pos + 1, pos + 1)
  } else {
    const text = op === 'fraction' ? '/' : '×10^'
    if (before.length - (b - a) + text.length > 64) return
    input.setRangeText(text, a, b, 'end')
  }
  input.focus({ preventScroll: true })
  input.dispatchEvent(new Event('input', { bubbles: true }))
}
function wireAnswers(run, q, commit = save) {
  const key = q.key
  document.querySelectorAll('[name=point]').forEach(
    (box) =>
      (box.onchange = () => {
        run.marked ??= {}
        run.marked[key] = Array.from(document.querySelectorAll('[name=point]:checked'), (el) => +el.value)
        $('pointCount').textContent = run.marked[key].length + ' / ' + q.ans.points.length
        commit()
      })
  )
  const input = $('answer')
  if (!input) return
  if (q.type === 'number') numberMessage(q)
  input.oninput = () => {
    run.draft[key] = input.value
    if (q.type === 'number') numberMessage(q)
    if ($('charCount')) $('charCount').textContent = input.value.length + ' / 1600'
    if (run.deferred) refreshPaper()
    commit()
  }
}
document.addEventListener('keydown', (e) => {
  if (route !== 'run' || $('modal').open || e.isComposing || e.metaKey || e.ctrlKey || e.altKey || e.repeat)
    return
  if (e.target === $('answer') && e.target.tagName === 'INPUT' && e.key === 'Enter') {
    e.preventDefault()
    submit(false)
    return
  }
  if (e.target.closest('input,textarea,summary,select,a')) return
  const key = e.key.toUpperCase()
  if (/^[1-4A-D]$/.test(key)) {
    const i = 'ABCD'.includes(key) ? 'ABCD'.indexOf(key) : Number(key) - 1
    const row = document.querySelectorAll('.choice')[i]
    if (!row) return
    e.preventDefault()
    row.querySelector(e.shiftKey ? '.exclude' : '.option')?.click()
    return
  }
  if (e.key === 'Enter' && (!e.target.closest('button') || e.target.closest('.option.selected'))) {
    e.preventDefault()
    document.querySelector('#feedback .primary, .answerbar .primary')?.click()
  }
})
;
// notation.js
'use strict'
// One on-demand keypad. The original field owns its text, validation,
// input handler, draft storage and submit shortcut throughout.
;(function wireNotation() {
  const targets = [
    'input#answer',
    'textarea#answer',
    'input#questField',
    'textarea#questField',
    'textarea#firstMove',
    'textarea#sheetWork',
    'textarea#working',
    'textarea#jotField',
    'textarea#recallWrite',
    'textarea#retrievalWrite',
    'textarea#epNote',
    'input#epFormula',
    '.ph-ask input[type="text"]',
  ].join(',')
  const digits = '0123456789+-'
  const upper = '⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻'
  const lower = '₀₁₂₃₄₅₆₇₈₉₊₋'
  const elements = 'H O C N S Cl Na K Mg Al Ca Fe Cu Zn Ag Mn Ba F Br I P Si Cr Pb'
  const layouts = {
    公式: {
      常用: '√ a/b xⁿ ×10ⁿ () π + − × ÷ = ≈ ² ³ · Δ',
      字母: 'α β γ θ φ λ μ ρ ω η ε σ τ ν Φ Ω',
      关系: '≠ ≤ ≥ ∝ ± ∞ ∥ ⊥ → ⇌ ∑ sin cos tan lg ln',
    },
    化学: {
      元素: elements,
      系数: '2 3 4 5 6 7 8 9 10 12 1 0 + ()',
      箭头: '+ → ⇌ ↑ ↓ = e⁻ Δ (s) (l) (g) (aq) — ≡ · ()',
      条件: '点燃 加热 高温 光照 电解 通电 催化剂 MnO₂ 浓硫酸',
      离子: 'H⁺ OH⁻ NH₄⁺ Na⁺ Fe²⁺ Fe³⁺ Cu²⁺ Cl⁻ SO₄²⁻ CO₃²⁻ NO₃⁻ HCO₃⁻',
    },
    上下标: {
      下标: '₂ ₃ ₄ ₅ ₆ ₇ ₈ ₉ ₀ ₁ ₙ ₓ',
      上标: '² ³ ⁴ ⁵ ⁶ ⁷ ⁸ ⁹ ⁰ ¹ ⁺ ⁻ ⁿ ⁻¹ ⁻² ⁻³',
      电荷: '⁺ ⁻ ²⁺ ²⁻ ³⁺ ³⁻ ⁴⁺ ⁴⁻ e⁻',
    },
    单位: {
      力学: 'm cm mm km s min h m/s m/s² km/h kg g N N·s J kJ W Pa kPa Hz ° ℃',
      电磁: 'A mA V mV Ω kΩ C μC nC N/C V/m F μF T Wb W kW kW·h eV',
      化学: 'mol mmol g mg L mL mol/L mmol/L g/mol g/cm³ kJ/mol mol/(L·s) K ℃ kPa %',
    },
    更多: { 数式: '− π ×10ⁿ ² ³ () ( )' },
    元素: { 元素: elements },
    下标: { 下标: '₂ ₃ ₄ ₅ ₆ ₇ ₈ ₉ ₀ ₁' },
    化学键: { 化学键: '— = ≡ () ( )' },
  }
  const units = [
    ...new Set(
      (
        Object.values(layouts.单位).join(' ') +
        ' dm μm nm pm m² cm² mm² km² m³ dm³ cm³ mm³ μL ms μs ns cm/s mm/s km/s cm/s² mm/s² rad t μg ' +
        'kN mN μN kN·s MJ mJ μJ W·h meV keV MeV MW mW μW MPa hPa kHz MHz GHz μA kV μV V/cm mC pC A·h mA·h ' +
        'MΩ mΩ mF nF pF mT μT mWb μWb μmol kmol μmol/L mol/m³ kg/mol J/mol kg/m³ g/mL g/L mol/(L·min) mmol/(L·s)'
      ).split(/\s+/)
    ),
  ]
  const unitMenus = new Map()
  function compatibleUnits(unit) {
    if (!unitMenus.has(unit))
      unitMenus.set(unit, [
        unit,
        ...units.filter((u) => u !== unit && Number.isFinite(parseNumber('1 ' + u, unit))),
      ])
    return unitMenus.get(unit)
  }
  const help = {
    '√': '输入根号，选中内容后可整体开方',
    'a/b': '输入分数线',
    xⁿ: '输入指数，幂用 ^ 表示',
    '×10ⁿ': '输入科学计数法',
    '()': '套入括号',
    '⇌': '可逆反应',
    '↑': '气体',
    '↓': '沉淀',
    '→': '向右箭头',
  }
  function node(tag, name, label = '') {
    const el = document.createElement(tag)
    el.className = name
    el.textContent = label
    return el
  }
  function button(parent, name, run, description = '') {
    const b = node('button', 'notation-key', name)
    b.type = 'button'
    if (description) {
      b.title = description
      b.setAttribute('aria-label', description)
    }
    b.addEventListener('click', run)
    parent.append(b)
    return b
  }
  const box = node('div', 'notation')
  box.dataset.texSkip = ''
  box.setAttribute('role', 'group')
  box.setAttribute('aria-label', '符号输入')
  const nav = node('div', 'notation-nav')
  const panel = node('div', 'notation-panel')
  const pages = node('div', 'notation-pages')
  const keys = node('div', 'notation-keys')
  keys.setAttribute('role', 'group')
  const footer = node('div', 'notation-footer')
  const hint = node('span', 'notation-tip')
  const status = node('div', 'notation-status')
  panel.id = 'notation-panel'
  status.setAttribute('role', 'status')
  footer.append(hint)
  const undo = button(footer, '撤销', restore, '撤销上次符号输入')
  button(footer, '收起', () => close(true), '收起符号栏')
  panel.append(pages, keys, footer)
  box.append(nav, panel, status)

  let field, numeric, targetUnit, menu, previous, composing, writing, pointer
  const watch = new MutationObserver(() => {
    if (!box.isConnected || !editable(field)) detach()
  })
  function editable(el) {
    return (
      el?.isConnected &&
      el.matches(targets) &&
      !el.disabled &&
      !el.readOnly &&
      (el.tagName === 'TEXTAREA' || el.type === 'text') &&
      !el.closest('[hidden],[inert],dialog:not([open]),details:not([open]),[aria-hidden="true"]')
    )
  }
  function detach() {
    watch.disconnect()
    box.remove()
    field = previous = null
    composing = false
  }
  function returnFocus() {
    if (editable(field) && document.activeElement !== field) field.focus({ preventScroll: true })
  }
  function close(focus) {
    if (focus) returnFocus()
    menu = ''
    panel.hidden = true
    for (const b of nav.querySelectorAll('[aria-controls]')) b.setAttribute('aria-expanded', 'false')
  }
  function attach(input) {
    if (!editable(input) || field === input) return
    detach()
    field = input
    const molecule = field.id === 'epFormula'
    numeric = field.tagName === 'INPUT' && !molecule
    const anchor = field.closest('.value-slot,.quest-number,label') || field
    targetUnit = numeric
      ? anchor.querySelector('.answer-unit,.quest-number > span')?.textContent.trim() || ''
      : ''
    nav.replaceChildren()
    let options
    if (numeric) {
      const hasPad = field.closest('.numeric')?.querySelector('.mathpad')
      const quick = hasPad ? ['√', 'xⁿ', 'π', '()'] : ['√', 'a/b', 'xⁿ']
      for (const k of quick) action(nav, k)
      options = hasPad && targetUnit ? [] : ['更多']
      if (targetUnit) options.push('单位')
    } else if (molecule) options = ['元素', '下标', '化学键']
    else
      options =
        typeof db !== 'undefined' && db.subject === 'C'
          ? ['化学', '上下标', '公式', '单位']
          : ['公式', '上下标', '单位', '化学']
    for (const label of options) {
      const b = button(nav, label, () => toggle(label, b))
      b.setAttribute('aria-controls', panel.id)
    }
    close(false)
    preview()
    anchor.after(box)
    for (let el = input; el; el = el.parentElement)
      watch.observe(el, {
        childList: true,
        attributeFilter: ['disabled', 'readonly', 'hidden', 'inert', 'open', 'aria-hidden'],
      })
  }
  function preview() {
    if (!field) return
    status.textContent = ''
    undo.disabled = !previous
    if (!numeric || !field.value || composing) return
    const n = parseNumber(field.value, targetUnit)
    if (!Number.isFinite(n) || Number(field.value) === n) return
    const existing = field.closest('.numeric')?.querySelector('#numberHelp')?.textContent || ''
    if (!/^(读作|按)/.test(existing))
      status.textContent = '换算得 ' + Number(n.toPrecision(10)) + (targetUnit ? ' ' + targetUnit : '')
  }
  function toggle(label, b) {
    const closing = menu === label
    close(closing)
    if (closing) return
    menu = label
    b.setAttribute('aria-expanded', 'true')
    const layout = numeric && label === '单位' ? { 换算: compatibleUnits(targetUnit) } : layouts[label]
    const names = Object.keys(layout)
    pages.replaceChildren()
    pages.hidden = names.length < 2
    for (const name of names) button(pages, name, () => show(name, layout[name]))
    show(names[0], layout[names[0]])
    panel.hidden = false
  }
  function show(name, entries) {
    for (const b of pages.children) b.setAttribute('aria-pressed', String(b.textContent === name))
    keys.setAttribute('aria-label', name + '快捷输入')
    keys.replaceChildren()
    keys.classList.toggle('notation-wide', menu === '单位' || name === '条件' || name === '离子')
    const items = Array.isArray(entries) ? entries : entries.split(' ')
    for (const k of items) action(keys, k, name)
    if (/^[上下]标$/.test(name)) {
      button(keys, '转换选区', () => insert('转换选区', name), '把选中的数字转为' + name).classList.add(
        'notation-convert'
      )
    }
    hint.textContent =
      name === '条件'
        ? '连同箭头输入，可先选中原箭头。'
        : name === '换算'
          ? '先填数值，省略单位时按题目标注。'
          : /^[上下]标$/.test(name)
            ? '可先选中数字，再转换。'
            : numeric
              ? '根号内有分数时写 √(1/2)。'
              : menu === '公式'
                ? '选中一段，可套括号或根号。'
                : '在光标处插入。'
  }
  function action(parent, k, name) {
    const sub = k.length === 1 && (lower + 'ₙₓ').includes(k)
    const sup = k.length === 1 && (upper + 'ⁿ').includes(k)
    const label =
      name === '条件'
        ? '添加条件和箭头，' + k
        : sub || sup
          ? (sub ? '下标' : '上标') + k.normalize('NFKC')
          : help[k]
    const b = button(parent, k, () => insert(k, name), label)
    if (sub || sup) b.classList.add('notation-script')
    if (k === '×10ⁿ') b.classList.add('notation-power')
  }

  function replace(start, end, text, a, b = a) {
    field.setRangeText(text, start, end, 'end')
    field.setSelectionRange(a, b)
    writing = true
    try {
      field.dispatchEvent(new Event('input', { bubbles: true }))
    } finally {
      writing = false
    }
    preview()
  }
  function restore() {
    if (!editable(field) || composing || !previous || previous.after !== field.value) return
    returnFocus()
    const { text, a, b } = previous
    previous = null
    replace(0, field.value.length, text, a, b)
  }
  function insert(k, name) {
    if (!editable(field) || composing) return
    const text = field.value
    const a = field.selectionStart,
      b = field.selectionEnd
    const selected = text.slice(a, b)
    returnFocus()
    let start = a,
      stop = b,
      part = k,
      offset = 0
    if (k === '转换选区') {
      const plain = selected.replace(/[０-９＋－]/g, (c) => c.normalize('NFKC')).replace(/−/g, '-')
      if (!/^[0-9+-]+$/.test(plain)) {
        status.textContent = '请先选中要转换的普通数字或正负号。'
        return
      }
      part = [...plain].map((c) => (name === '上标' ? upper : lower)[digits.indexOf(c)]).join('')
    } else if (name === '条件') {
      if (!selected && /[→⇌]$/.test(text.slice(0, a))) start--
      const arrow = text.slice(start, b) === '⇌' ? '⇌' : '→'
      part = '—(' + k + ')' + arrow
    } else if (k === '()') {
      part = '(' + selected + ')'
      if (!selected) offset = -1
    } else if (k === '√' && selected) part = '√(' + selected + ')'
    else if (k === 'a/b' || k === 'xⁿ' || k === '×10ⁿ') {
      const sign = k === 'a/b' ? '/' : k === 'xⁿ' ? '^' : '×10^'
      if (numeric && !selected && !text.slice(0, a).trim()) {
        status.textContent = '请先输入' + (k === 'a/b' ? '分子' : k === 'xⁿ' ? '底数' : '系数') + '。'
        return
      }
      part = (selected ? '(' + selected + ')' : '') + sign
    } else if (name === '换算') {
      // Append to an intact numerical value. To switch units, replace only a
      // selected suffix or a unit that this keypad just inserted.
      if (Number.isFinite(parseNumber(text))) start = stop = text.length
      else if (a === b && previous?.unitStart === a && previous.after === text) {
        start = previous.unitStart
        stop = previous.unitEnd
      } else if (!selected || b !== text.length || !Number.isFinite(parseNumber(text.slice(0, a)))) {
        status.textContent = '先填数值。换单位时，请选中末尾的原单位。'
        return
      }
      part = (start && !/\s$/.test(text.slice(0, start)) ? ' ' : '') + k
      // Leave the caret at the end of the quantity. Subsequent digits or the
      // original sign/fraction shortcuts must not edit a unit such as m/s².
      offset = -part.length
    }
    if (field.maxLength >= 0 && text.length - (stop - start) + part.length > field.maxLength) {
      status.textContent = '超过字数上限，请缩短内容后再插入。'
      return
    }
    const end = start + part.length
    previous = { text, a, b, after: text.slice(0, start) + part + text.slice(stop) }
    if (name === '换算') Object.assign(previous, { unitStart: start, unitEnd: end })
    replace(start, stop, part, end + offset)
  }
  // Mouse/touch keeps the keyboard and selection. Tab and Enter still reach
  // every control, including when the field is inside the journal dialog.
  box.addEventListener('mousedown', (e) => {
    if (e.button === 0) e.preventDefault()
  })
  box.addEventListener('click', (e) => e.stopPropagation())
  box.addEventListener('keydown', (e) => e.stopPropagation())
  document.addEventListener(
    'keydown',
    (e) => {
      if (
        !field ||
        !menu ||
        e.isComposing ||
        e.key !== 'Escape' ||
        (e.target !== field && !box.contains(e.target))
      )
        return
      e.preventDefault()
      e.stopPropagation()
      close(true)
    },
    true
  )
  document.addEventListener('compositionstart', (e) => {
    if (e.target === field) composing = true
  })
  document.addEventListener('compositionend', (e) => {
    if (e.target === field) composing = false
  })
  document.addEventListener('input', (e) => {
    if (e.target !== field || writing) return
    previous = null
    preview()
  })
  function checkFocus() {
    if (field && !pointer && document.activeElement !== field && !box.contains(document.activeElement))
      detach()
  }
  // Do not collapse the row between a pointer press and the adjacent button's
  // click, which would move the target out from under the pointer.
  // On touch screens the compatibility mousedown follows pointerup.
  for (const event of ['pointerdown', 'mousedown'])
    document.addEventListener(
      event,
      () => {
        pointer = true
      },
      true
    )
  function released() {
    pointer = false
    if (field) setTimeout(checkFocus, 0)
  }
  document.addEventListener('pointerup', released, true)
  document.addEventListener('pointercancel', released, true)
  document.addEventListener('mouseup', released, true)
  // During a Tab transition the next focus target may still be the body at
  // the microtask checkpoint. Wait for the browser to finish moving focus.
  document.addEventListener('focusout', () => {
    if (field && !pointer) setTimeout(checkFocus, 0)
  })
  document.addEventListener('focusin', (e) => attach(e.target))
  attach(document.activeElement)
})()
;
// practice.js
'use strict'
const modeNames = {
  daily: '今日短练',
  chain: '跨章串联',
  lesson: '分阶训练',
  mission: '独立闯关',
  diagnostic: '入岛诊断',
  chapter: '章节测试',
  stage: '阶段复习',
  one: '一轮复习',
  two: '二轮复习',
  wrong: '错题订正',
  due: '到期回顾',
  favorite: '收藏训练',
  custom: '教师练习',
}
const errTypes = ['审题遗漏', '知识遗忘', '选错方法', '条件判断', '计算或单位', '表达不全']
let pendingStart = null,
  activeClock = null
const elapsed = (n) => Math.floor(n / 60) + ':' + String(Math.floor(n % 60)).padStart(2, '0')
function start(qs, mode, name, limit = 0, scope = null, delayed = mode === 'two') {
  if (!qs.length) {
    toast('当前范围没有题目，请换一个范围。')
    return
  }
  const keys = [...new Set(qs.map((q) => q.key))]
  const run = currentRun()
  if (
    run?.mode === mode &&
    (mode !== 'diagnostic' || run.scope === scope) &&
    !!run.deferred === !!delayed &&
    (run.limit || 0) === limit &&
    JSON.stringify(run.keys) === JSON.stringify(keys)
  ) {
    jump('run')
    return
  }
  pendingStart = { keys, mode, name: name || modeNames[mode], limit, scope }
  if (delayed) pendingStart.deferred = { flagged: {}, onPaper: {}, assessed: {}, duration: null }
  if (run) {
    pop(
      '还有一组训练未完成',
      '<p>正在进行「' +
        esc(run.name) +
        '」。开始新训练将替换本组进度，已提交的答题记录会保留。</p><div class="actions">' +
        action('继续上一组', 'resume') +
        btn('开始新训练', 'replace', 'btn') +
        '</div>'
    )
  } else handlers.replace()
}
handlers.replace = () => {
  if (!pendingStart) return
  const run = (db.runs[ss()] = {
    ...pendingStart,
    index: 0,
    results: {},
    help: {},
    draft: {},
    order: {},
    time: {},
    revealed: {},
    start: Date.now(),
  })
  pendingStart = null
  if (run.mode === 'diagnostic' && run.scope) {
    db.scope[ss()] = run.scope
    courseState.sub = null
  }
  run.keys.forEach((k) => {
    const q = questions[k]
    if (q.type === 'pick') run.order[k] = shuffle(q.ans.map((a, i) => i))
  })
  if (run.mode === 'lesson') db.last[ss()] = questions[run.keys[0]].s.id
  save()
  jump('run')
}
handlers.resume = () => jump('run')
handlers.learn = (id) => {
  const s = bySkill[id]
  if (!s) return
  if (!islandMissions[s.id]) return start(s.qs, s.custom ? 'custom' : 'lesson', s.name)
  const existing = currentRun()
  if (existing?.mode === 'lesson' && existing.keys.includes(s.qs[0].key)) return handlers.resume()
  const from = flowOrigin()
  jump(from?.kind === 'quest' && from.id === id && from.stage === 6 ? flowTaskPath(from) : tripRoute(s, 6))
}
handlers.leave = () => {
  pauseTime()
  save()
  jump('home')
}
function pauseTime() {
  if (!activeClock) return
  const { run, key, at } = activeClock
  run.touched = Date.now()
  run.time[key] = (run.time[key] || 0) + Math.max(0, run.touched - at) / 1000
  activeClock = null
}
function startClock() {
  const run = currentRun()
  if (!run || route !== 'run' || document.hidden || freezeRun(run)) return
  const key = run.keys[run.index]
  if (!run.results[key] && !activeClock) activeClock = { run, key, at: Date.now() }
}
function showTime() {
  const run = currentRun(),
    clock = $('clock')
  if (!clock || !run) return
  const key = run.keys[run.index],
    sec = (run.time[key] || 0) + (activeClock ? (Date.now() - activeClock.at) / 1000 : 0)
  if (freezeRun(run)) {
    clock.textContent = '用时 ' + elapsed(run.deferred.duration)
    return
  }
  let text = elapsed(sec)
  if (run.limit) {
    const total = Math.floor((Date.now() - run.start) / 1000)
    text = total > run.limit ? '超时 ' + elapsed(total - run.limit) : '剩余 ' + elapsed(run.limit - total)
  }
  clock.textContent = text
}
setInterval(showTime, 500)
window.addEventListener('pagehide', () => {
  if (route === 'run') {
    pauseTime()
    save()
  }
})
window.addEventListener('pageshow', startClock)
document.addEventListener('visibilitychange', () => {
  if (route !== 'run') return
  if (document.hidden) {
    pauseTime()
    save()
  } else startClock()
})
function currentQ() {
  const run = currentRun()
  return questions[run.keys[run.index]]
}
function correction(q) {
  return (
    '<div class="reason"><p>记录这次卡住的原因</p><div class="actions">' +
    errTypes
      .map((t, i) =>
        btn(
          t,
          'error:' + q.key + ':' + i,
          stat(q).error === t ? 'selected' : '',
          'aria-pressed="' + (stat(q).error === t) + '"'
        )
      )
      .join('') +
    '</div></div>'
  )
}
handlers.error = (key, i, el) => {
  const reason = stat(questions[key]).error === errTypes[i] ? '' : errTypes[i]
  db.answers[key].error = reason
  const pending = currentRun()?.results[key]
  if (pending && pending.attempt === stat(questions[key]).attempts) pending.reason = reason
  save()
  el.closest('.reason').outerHTML = correction(questions[key])
  if (route === 'errors') updateNotebookReason(questions[key])
}
function answerText(q) {
  if (q.type === 'pick') return esc(q.ans[0])
  if (q.type === 'written')
    return '<ol>' + q.ans.points.map((p) => '<li>' + esc(p) + '</li>').join('') + '</ol>'
  return esc(q.ans) + (q.unit ? ' ' + esc(q.unit) : '')
}
function diagram(q) {
  const raw = q.s.custom ? '' : workedScenes[q.key]?.plate() || ''
  return raw && typeof pixelFigures !== 'undefined' ? pixelFigures.transform(raw) : raw
}
function label(q) {
  return { pick: '单项选择', number: '数值填空', written: '纸笔作答' }[q.type]
}
function journeySteps(run) {
  const lesson = run.mode === 'lesson'
  return (
    '<div class="steps ' +
    (lesson ? 'ladder' : '') +
    '" role="group" aria-label="题目导航">' +
    run.keys
      .map((k, j) => {
        const completed = run.results[k],
          active = j === run.index
        const result = completed ? (completed.ok && !completed.help ? 'pass' : 'retry') : ''
        const label =
          '第 ' +
          (j + 1) +
          ' 题' +
          (lesson ? '，' + stages[j] : '') +
          (result === 'pass' ? '，独立完成' : result ? '，待补练' : '，未作答')
        const picture =
          result === 'pass'
            ? icon('check', 16)
            : result === 'retry'
              ? icon('repeat', 15)
              : lesson && active
                ? pixelArt('player', 30)
                : j + 1
        return btn(
          '<span>' + picture + '</span>' + (lesson ? stages[j] : ''),
          'item:' + j,
          (active ? 'active ' : '') + result,
          'aria-label="' + label + '"' + (active ? ' aria-current="step"' : '')
        )
      })
      .join('') +
    '</div>'
  )
}
function workHeading(run, q, blind) {
  const s = q.s,
    lesson = run.mode === 'lesson'
  const topic = lesson ? s.ch.title : blind ? '独立作答' : s.name
  return (
    '<div class="worktop"><div class="work-title">' +
    pixelArt(blind ? (run.mode === 'diagnostic' ? 'compass' : 'pencil') : s.code, 48) +
    '<div><small>' +
    subjects[ss()] +
    '　/　' +
    esc(topic) +
    '</small><h1>' +
    esc(run.name) +
    '</h1></div></div>' +
    '<div class="timer">' +
    icon('time', 17) +
    '<span id="clock"></span></div></div>'
  )
}
function promptView(run, q) {
  const index = run.index
  return (
    '<div class="prompt-side"><div class="between flex"><div class="eyebrow">' +
    String(index + 1).padStart(2, '0') +
    ' / ' +
    run.keys.length +
    '　' +
    label(q) +
    '</div>' +
    '<div class="flex marking">' +
    questionKitButton() +
    padButton(q) +
    star(q) +
    '</div></div><h2 class="stem">' +
    esc(q.text) +
    '</h2>' +
    solvedGraphic(q, !run.deferred && !!run.results[q.key]) +
    '</div>'
  )
}
function readyToSubmit(run, q, blind) {
  const key = q.key,
    view = run.revealed[key],
    help = run.help[key] || 0
  const available = !blind && !view
  return (
    (help
      ? '<aside class="help"><b>第一步</b>　' +
        esc(learningHints(q)[0]) +
        (help === 2
          ? (learningHints(q)[1] && modelCoaches[q.s.id]
              ? '<p><b>接着想</b>　' + esc(learningHints(q)[1]) + '</p>'
              : '') +
            hintLesson(q.s) +
            principle(q.s)
          : '') +
        '</aside>'
      : '') +
    '<div class="answerbar"><div class="actions">' +
    (available && help < 2
      ? btn(icon('bulb') + (help ? '再给一步与图解' : '给个提示'), 'help', 'text')
      : '') +
    (!view ? btn('暂时不会', 'skip', 'text muted') : '') +
    '</div>' +
    action(q.type === 'written' ? (view ? '确认自评' : '核对步骤') : '提交答案', 'submit') +
    '</div>' +
    (available && !help
      ? '<small class="hintnote">使用提示后，本题会安排独立复测。</small>'
      : run.mode === 'diagnostic'
        ? '<small class="hintnote">跳过的题会进入补练，先按自己的思路作答。</small>'
        : '')
  )
}
// Keep the action and a single, relevant observation together on a small
// screen. The full solution and error breakdown stay in the same question.
function diagnosticFeedback(run, q, out, isEnd) {
  const clue = !out.ok && !out.skip && repairView(q, out)?.rows.find((r) => r.focus)?.text
  const note = out.ok ? q.solution : clue || learningHints(q)[0]
  const next = action(isEnd ? '查看结果' : '下一题', isEnd ? 'finish' : 'next')
  const guide = workedScenes[q.key]
    ? btn(icon('layers', 16) + '分步看图', 'questionSteps:' + q.key + ':run', 'text')
    : ''
  return `<section id="feedback" class="feedback diagnostic-answer${out.ok ? '' : ' retry'}" tabindex="-1" role="status">
    <h3>${pixelArt(out.ok ? 'badge' : 'idea', 25)}${out.ok ? '独立完成' : out.skip ? '已跳过' : '再想一步'}<small>${esc(partName(q))}</small></h3>
    ${!out.ok ? '<p><b>参考答案</b>　' + answerText(q) + '</p>' : ''}
    <p>${esc(note)}</p>
    <div class="actions feedback-actions">${next}${guide}</div>
  </section>
  <details class="memo diagnostic-review"><summary>查看解法与易错点${icon('down', 16)}</summary>
    ${!out.ok ? '<p>' + esc(q.solution) + '</p>' : ''}
    ${correctionGuide(q, out)}${!out.ok ? correction(q) : ''}
    <details class="solution"><summary>原理与适用条件${icon('down', 16)}</summary>${principle(q.s)}${hintLesson(q.s)}</details>
    <div class="actions">${journalButton(q.key)}${btn(icon('book', 16) + '讲解与真题', 'go:lesson/' + q.s.id, 'text')}</div>
  </details>`
}
function afterAnswer(run, q, out) {
  const s = q.s
  const isEnd = Object.keys(run.results).length === run.keys.length
  if (run.mode === 'diagnostic') return diagnosticFeedback(run, q, out, isEnd)
  const [why, alternatives] = correctionParts(q, out)
  const feedback = out.ok
    ? out.help
      ? '在提示下完成'
      : '独立完成'
    : out.skip
      ? '已跳过，来看看思路'
      : '需要再练一次'
  return (
    '<section class="feedback ' +
    (!out.ok ? 'retry' : out.help ? 'assisted' : '') +
    '" id="feedback" tabindex="-1" role="status"><h3>' +
    pixelArt(out.ok && !out.help ? 'badge' : 'idea', 29) +
    feedback +
    '<small>' +
    elapsed(out.time) +
    '</small></h3>' +
    (q.type === 'number' ? '<p><b>正确数值</b>　' + answerText(q) + '</p>' : '') +
    '<p>' +
    esc(q.solution) +
    '</p>' +
    why +
    '<div class="actions feedback-actions">' +
    action(isEnd ? '查看结果' : '下一题', isEnd ? 'finish' : 'next') +
    (workedScenes[q.key] ? btn(icon('layers', 16) + '分步看图', 'showWork', 'text see-work') : '') +
    '</div></section>' +
    alternatives +
    (!out.ok ? correction(q) : '') +
    '<details class="memo"><summary>原理与适用条件' +
    icon('down') +
    '</summary>' +
    principle(s) +
    (s.custom
      ? ''
      : '<details class="solution"><summary>' +
        icon('book', 16) +
        '展开知识图解' +
        icon('down', 15) +
        '</summary>' +
        hintLesson(s) +
        '</details>') +
    '</details><div class="answerbar"><div class="actions">' +
    journalButton(q.key) +
    (s.custom ? '' : btn(icon('book', 16) + '讲解与真题', 'go:lesson/' + s.id, 'text')) +
    (labFor(s) ? btn(icon('flask') + '去实验室', 'go:lab/' + labFor(s), 'text') : '') +
    '</div></div>'
  )
}
pages.run = () => {
  const run = currentRun()
  if (!run || run.keys.some((k) => !questions[k])) {
    delete db.runs[ss()]
    jump('home', true)
    return
  }
  const q = currentQ(),
    out = run.results[q.key]
  if (run.deferred) return timedSession(run, q)
  const blind = ['two', 'diagnostic', 'chapter', 'stage', 'daily'].includes(run.mode)
  const keyboard =
    q.type === 'pick' && !out
      ? '<div class="keys-tip"><kbd>A</kbd> – <kbd>' +
        'ABCD'[q.ans.length - 1] +
        '</kbd> 选答　 <kbd>Shift</kbd> + 字母排除　 <kbd>Enter</kbd> 提交</div>'
      : ''
  $('app').innerHTML =
    '<div class="work">' +
    workHeading(run, q, blind && !out) +
    journeySteps(run) +
    '<article class="surface question"><div class="solve-grid">' +
    promptView(run, q) +
    '<div class="answer-side">' +
    entry(run, q, out) +
    (!out ? readyToSubmit(run, q, blind) : '') +
    '</div></div>' +
    (out ? afterAnswer(run, q, out) : '') +
    '</article>' +
    keyboard +
    '</div>'
  wireAnswers(run, q)
  startClock()
  showTime()
}
handlers.item = (i) => {
  pauseTime()
  currentRun().index = +i
  save()
  render()
}
handlers.next = () => {
  const run = currentRun()
  let i = run.index
  for (let n = 0; n < run.keys.length; n++) {
    i = (i + 1) % run.keys.length
    if (!run.results[run.keys[i]]) return handlers.item(i)
  }
  handlers.finish()
}
handlers.help = () => {
  const r = currentRun(),
    k = currentQ().key
  r.help[k] = (r.help[k] || 0) + 1
  save()
  render(false)
  document.querySelector('.help').scrollIntoView({ block: 'nearest' })
}
handlers.skip = () => submit(true)
handlers.submit = () => submit(false)
function submit(skipped) {
  const run = currentRun(),
    q = currentQ(),
    key = q.key
  if (run.results[key]) return
  if (run.deferred) return handlers.paperNext()
  let a = run.draft[key]
  if (!skipped) {
    if (q.type === 'pick' && a == null) {
      toast('请先选择一个答案')
      return
    }
    if (q.type === 'number' && !numberMessage(q, true)) {
      $('answer').focus()
      return
    }
    if (q.type === 'written') {
      if (!run.revealed[key]) {
        run.revealed[key] = true
        save()
        render(false)
        document.querySelector('.rubric').scrollIntoView({ block: 'nearest' })
        return
      }
      a = Array.from(document.querySelectorAll('[name=point]:checked'), (e) => +e.value)
    }
  }
  pauseTime()
  storeAnswer(run, q, skipped, a)
  save()
  render(false)
  const panel = $('feedback')
  islandMath.typeset(panel)
  panel.focus({ preventScroll: true })
  panel.scrollIntoView({ block: 'center' })
  const actions = panel.querySelector('.feedback-actions')
  if (actions.getBoundingClientRect().bottom > innerHeight) actions.scrollIntoView({ block: 'end' })
}
function storeAnswer(run, q, skipped, a) {
  const key = q.key
  if (run.results[key]) return
  const help = !!run.help[key],
    ok = !skipped && grade(q, a),
    time = Math.round(run.time[key] || 0)
  run.results[key] = {
    attempt: (stat(q).attempts || 0) + 1,
    ok,
    help,
    time,
    points: q.type === 'written' && !skipped ? a : [],
    skip: skipped,
    response: skipped ? '' : String(q.type === 'pick' ? q.ans[a] : run.draft[key] || '').slice(0, 1600),
  }
  record(q, ok, help, time, run.mode, run.results[key])
}
handlers.finish = () => {
  const r = currentRun()
  if (Object.keys(r.results).length !== r.keys.length) return
  const weak = [
    ...new Set(r.keys.filter((k) => !r.results[k].ok || r.results[k].help).map((k) => questions[k].s.id)),
  ]
  if (r.mode === 'diagnostic') {
    db.focus ??= {}
    db.focus[ss()] = weak
  }
  let date = Date.now()
  while (db.reports.some((report) => report.date === date)) date++
  db.reports.unshift({
    name: r.name,
    sub: ss(),
    mode: r.mode,
    keys: r.keys,
    results: r.results,
    date,
    order: r.order,
    weak,
    limit: r.limit,
    scope: r.scope,
    duration: r.deferred?.duration ?? Math.round((Date.now() - r.start) / 1000),
    flags: r.deferred ? Object.keys(r.deferred.flagged).filter((k) => r.deferred.flagged[k]) : [],
    delayed: !!r.deferred,
  })
  db.reports = db.reports.slice(0, 50)
  delete db.runs[ss()]
  save()
  jump('result/' + db.reports[0].date, true)
}
handlers.redo = (id) => {
  const r = db.reports.find((v) => v.date == id)
  if (!r) return
  const keys = supportsReportRepair(r) ? reportGaps(r) : r.keys.filter((k) => !reportGood(r.results[k]))
  start(keys.map((k) => questions[k]).filter(Boolean), 'wrong')
}
function correctionGuide(q, out) {
  return correctionParts(q, out).join('')
}
function correctionParts(q, out) {
  const guide = repairView(q, out)
  if (!guide) return ['', '']
  const [first, ...rest] = guide.rows.filter((row) => row.focus)
  const other = [...rest, ...guide.rows.filter((row) => !row.focus)]
  const header = first
    ? `<div class="answer-guidance"><b>${esc(guide.match)}${q.type === 'written' ? ' · ' + esc(first.label) : ''}</b><p>${esc(first.text)}</p></div>`
    : ''
  if (!other.length) return [header, '']
  const title = q.type === 'pick' && first ? '看看其他干扰项' : guide.title
  return [
    header,
    `<details class="other-errors"><summary>${icon('search', 15)}${esc(title)}${icon('down', 14)}</summary>
     <dl>${other.map((row) => `<div class="${row.focus ? 'missed' : ''}"><dt>${esc(row.label)}${row.focus ? ' · 需补充' : ''}</dt><dd>${esc(row.text)}</dd></div>`).join('')}</dl>
   </details>`,
  ]
}
;
// timed.js
'use strict'
// In a timed run there is no grading event until the whole paper is locked.
// Written work is then compared to a rubric, with the examination clock stopped.
function validDeferred(run) {
  const d = run.deferred
  if (!d) return true
  if (!['two', 'stage', 'chapter', 'daily'].includes(run.mode)) return false
  const flags = (x) =>
    x &&
    typeof x === 'object' &&
    !Array.isArray(x) &&
    Object.keys(x).every((k) => run.keys.includes(k) && typeof x[k] === 'boolean')
  return (
    flags(d.flagged) &&
    flags(d.onPaper) &&
    flags(d.assessed) &&
    (d.duration === null || (Number.isSafeInteger(d.duration) && d.duration >= 0))
  )
}
function paperState(run, key) {
  const q = questions[key],
    v = run.draft[key]
  if (q.type === 'pick') return q.ans[v] !== undefined ? 'answered' : 'blank'
  if (q.type === 'written') return String(v ?? '').trim() || run.deferred.onPaper[key] ? 'answered' : 'blank'
  if (!String(v ?? '').trim()) return 'blank'
  return Number.isFinite(parseNumber(v, q.unit)) ? 'answered' : 'invalid'
}
function paperOverview(run) {
  const rows = run.keys.map((key, i) => ({
    key,
    i,
    state: paperState(run, key),
    flagged: !!run.deferred.flagged[key],
  }))
  const count = (state) => rows.filter((r) => r.state === state).length
  const flags = rows.filter((r) => r.flagged).length
  const total = rows.length
  return { rows, answered: count('answered'), blank: count('blank'), invalid: count('invalid'), flags, total }
}
function timedNav(run, inside = false) {
  const summary = paperOverview(run)
  const full = inside || run.deferred.duration === null
  const rows = summary.rows.filter(
    ({ key }) => full || (questions[key].type === 'written' && paperState(run, key) === 'answered')
  )
  const labels = { blank: '未答', invalid: '格式待检查', answered: '已作答' }
  return `<div class="timed-steps" role="group" aria-label="${full ? '试卷' : '自评'}题目导航">${rows
    .map(({ key, i, state, flagged }) => {
      const active = i === run.index
      const caption = full
        ? labels[state] + (flagged ? '，已标记' : '')
        : run.deferred.assessed[key]
          ? '已自评'
          : '待自评'
      return btn(
        `${i + 1}${full && flagged ? '<i></i>' : ''}`,
        'paperItem:' + i,
        (full ? state : run.deferred.assessed[key] ? 'answered' : 'blank') +
          (active && !inside ? ' active' : ''),
        `aria-label="第 ${i + 1} 题，${caption}" ${active && !inside ? 'aria-current="step"' : ''}`
      )
    })
    .join('')}</div>`
}
function refreshPaper() {
  const run = currentRun(),
    bar = $('timedBar')
  if (!bar || !run?.deferred) return
  const d = run.deferred
  bar.innerHTML = timedNav(run)
  if (d.duration !== null) return
  const summary = paperOverview(run)
  $('examProgress').textContent =
    `已答 ${summary.answered} / ${summary.total}${summary.invalid ? '　格式待查 ' + summary.invalid : ''}${summary.flags ? '　标记 ' + summary.flags : ''}`
  const mark = $('flagCurrent')
  mark.setAttribute('aria-pressed', d.flagged[currentQ().key] ? 'true' : 'false')
  mark.innerHTML = icon('flag', 16) + (d.flagged[currentQ().key] ? '已标记' : '标记')
}
function freezeRun(run) {
  return run?.deferred && run.deferred.duration !== null
}
function timedSession(run, q) {
  const { index, keys, deferred: d } = run
  const review = freezeRun(run),
    key = q.key
  const last = index === keys.length - 1
  const waiting = review
    ? keys.filter(
        (k) => questions[k].type === 'written' && paperState(run, k) === 'answered' && !d.assessed[k]
      )
    : []
  const lastMark = waiting.every((k) => k === key)
  const onPaper =
    q.type === 'written' && !review
      ? `<label class="toggle on-paper"><input id="onPaper" type="checkbox" ${d.onPaper[key] ? 'checked' : ''}>这题已在纸上完成</label>`
      : ''
  const actions = review
    ? `<div class="answerbar">
   <span class="muted">剩 ${waiting.length} 题待核对</span>
   ${action(lastMark ? '确认并看结果' : '确认，核对下一题', 'scoreWritten')}</div>`
    : `<div class="answerbar timed-controls">
    <div class="actions"><button type="button" class="text" id="flagCurrent" data-act="paperFlag"></button>
     ${index ? btn('上一题', 'paperItem:' + (index - 1), 'text') : ''}
    </div>
    ${action(last ? '检查并交卷' : '下一题', 'paperNext')}</div>`
  $('app').innerHTML = `<div class="work">
   ${workHeading(run, q, true)}
   <div class="timed-head">
    <div><b>${review ? '核对纸笔题' : '整卷作答'}</b><span id="examProgress">${review ? '答题已结束，计时已停止' : ''}</span></div>
    ${!review ? btn(icon('sheet', 16) + '检查与交卷', 'paperCheck', 'text') : ''}
   </div>
   <div id="timedBar"></div>
   <article class="surface question"><div class="solve-grid">
     ${promptView(run, q)}
     <div class="answer-side">${entry(run, q)}${onPaper}${actions}</div>
   </div></article>
   <p class="paper-tip">${review ? '已锁定交卷时的答案。按自己实际写出的步骤勾选，全部核对后查看解析。' : '点题号可返回修改，橙色角标表示待检查。交卷前不显示答案。' + (run.limit ? '保存退出后仍会计时，超时可以继续。' : '')}</p></div>`
  wireAnswers(run, q)
  const checkbox = $('onPaper')
  if (checkbox)
    checkbox.onchange = () => {
      d.onPaper[key] = checkbox.checked
      save()
      refreshPaper()
    }
  refreshPaper()
  if (!review) startClock()
  showTime()
}
handlers.paperItem = (n) => {
  const run = currentRun(),
    key = run?.keys[n]
  if (!run?.deferred || !key) return
  if (freezeRun(run) && (questions[key].type !== 'written' || paperState(run, key) !== 'answered')) return
  handlers.item(n)
  if (paperState(run, key) === 'invalid') numberMessage(currentQ(), true)
}
handlers.paperFlag = () => {
  const r = currentRun(),
    k = currentQ().key
  if (freezeRun(r)) return
  r.deferred.flagged[k] = !r.deferred.flagged[k]
  save()
  refreshPaper()
}
handlers.paperNext = () => {
  const run = currentRun(),
    q = currentQ()
  if (freezeRun(run)) return
  if (paperState(run, q.key) === 'invalid') {
    numberMessage(q, true)
    $('answer').focus()
    return
  }
  if (run.index < run.keys.length - 1) handlers.paperItem(run.index + 1)
  else handlers.paperCheck()
}
handlers.paperCheck = () => {
  const run = currentRun()
  if (!run?.deferred || freezeRun(run)) return
  const { rows, invalid, blank, flags, answered, total } = paperOverview(run)
  const problems = rows.filter((r) => r.state === 'invalid')
  const check = problems[0] || rows.find((r) => r.state === 'blank') || rows.find((r) => r.flagged)
  const summary = invalid
    ? '第 ' + problems.map((r) => r.i + 1).join('、') + ' 题的数值格式有误。请先修改或清空。'
    : (blank ? `还有 ${blank} 题未答，交卷后按跳过记录。` : '已填写全部题目。') +
      (flags ? `另有 ${flags} 题带标记。` : '')
  pop(
    '检查与交卷',
    `<div class="handover">
   <div class="delivery-score"><b>${answered} / ${total}</b><span>已作答</span></div>
   ${timedNav(run, true)}
   <p>${summary}</p>
   <small>点击题号返回对应题目。交卷后答案锁定，纸笔题按得分点自评，自评不占答题时间。</small>
   <div class="actions">${check ? btn('回到第 ' + (check.i + 1) + ' 题', 'paperItem:' + check.i, 'btn') : btn('再检查一下', 'close', 'btn')}
   ${invalid ? '' : action('确认交卷', 'paperSubmit', 'check')}</div>
 </div>`
  )
}
handlers.paperSubmit = () => {
  const run = currentRun()
  if (!run?.deferred || freezeRun(run)) return
  const { rows, invalid } = paperOverview(run)
  if (invalid) return handlers.paperCheck()
  pauseTime()
  const d = run.deferred
  d.duration = Math.max(0, Math.round((Date.now() - run.start) / 1000))
  const mark = rows.filter((r) => questions[r.key].type === 'written' && r.state === 'answered')
  if (!mark.length) return finishPaper(run)
  for (const r of mark) run.revealed[r.key] = true
  run.index = mark[0].i
  save()
  render()
}
handlers.scoreWritten = () => {
  const run = currentRun(),
    q = currentQ()
  if (!freezeRun(run) || q.type !== 'written') return
  run.deferred.assessed[q.key] = true
  const next = run.keys.findIndex((k) => run.revealed[k] && !run.deferred.assessed[k])
  if (next < 0) return finishPaper(run)
  handlers.paperItem(next)
}
function finishPaper(run) {
  if (!freezeRun(run)) return
  for (const key of run.keys) {
    const q = questions[key],
      skipped = paperState(run, key) !== 'answered'
    const value = q.type === 'written' ? run.marked?.[key] || [] : run.draft[key]
    storeAnswer(run, q, skipped, value)
  }
  handlers.finish()
}
;
// links.js
'use strict'
// Each sequence crosses a chapter boundary. Select one multi-step problem for each decision.
const links = [
  [
    '从受力到分段运动',
    '先比较货箱和传送带的速度，画出货箱受到的摩擦力。再分别求出两者同速和货箱到达末端的时刻，哪个先到，第一段就算到哪里。',
    'P03-2 P04-3 P04-4 P08-4',
  ],
  [
    '从刹车到碰撞后滑行',
    '刹车结束时两车各有多快？把这两个速度作为碰前速度。碰撞时间很短，外力的冲量可忽略时用动量守恒。碰后再用动能定理求滑行距离。',
    'P02-2 P14-1 P14-2 P31-1',
  ],
  [
    '滑道、圆弧与落点',
    '先用机械能守恒求小球在圆弧上的速度，再沿半径列牛顿第二定律，检查轨道能否提供所需的支持力。离开轨道时，速度沿切线方向。',
    'P08-3 P06-2 P05-2 P31-3',
  ],
  [
    '万有引力与能量',
    '在圆轨道上，万有引力提供向心力。转入椭圆轨道后，先在同一个点比较点火前后的速度，再判断机械能怎样变化。',
    'P06-1 P07-1 P07-2 P08-2',
  ],
  [
    '电场加速与有界磁场',
    '先用电场力做功求粒子进入磁场时的速率。过入射点作速度的垂线，沿洛伦兹力方向找圆心，再看圆弧先碰到哪条边。',
    'P10-1 P10-3 P18-2 P32-1',
  ],
  [
    '切割磁感线的导体棒',
    '先看两棒之间回路的面积怎样变，再判断感应电流方向。分别画出两根棒受到的安培力，用系统减少的机械能核对产生的焦耳热。',
    'P13-1 P18-1 P19-2 P32-2',
  ],
  [
    '电学读图与测量',
    '在电路图上圈出电压表的两个接线点，标出电流表所在的支路。把两表的读数写成一个关系式，再和图线的斜率、截距对照。',
    'P11-3 P12-3 P22-1 P33-2',
  ],
  [
    '振动、传播与波形',
    '先读横轴。振动图像记录一个质点随时间的运动，波形图记录某一时刻各点的位置。两张波形图之间，波可能还多传播了整数个波长。',
    'P15-1 P16-1 P16-2',
  ],
  [
    '活塞与热力学',
    '活塞能自由移动时，先根据受力平衡求气体压强。碰到限位后，体积不再变。把刚接触限位时的状态作为前后两段的共同条件。',
    'P03-3 P24-1 P24-2 P25-1',
  ],
  [
    '光、电与微观能量',
    '原子从高能级跃迁到低能级，能级差就是发出一个光子的能量。先和金属的逸出功比较，再用剩余的能量求光电子的最大初动能。',
    'P13-2 P26-1 P26-2 P10-1',
  ],
  [
    '从离子反应到流程除杂',
    '把需要除去和需要保留的离子分成两列。分别求出杂质已基本沉淀、目标离子刚开始沉淀时的条件，取同时满足两边要求的范围。',
    'C01-2 C08-1 C11-5 C24-2',
  ],
  [
    '氧化还原与滴定换算',
    '先由标准液的浓度和消耗体积求物质的量。再根据得失电子总数相等，求出分取溶液中的待测物。最后按分取体积占比还原到整份试样。',
    'C01-4 C03-1 C02-5 C25-2',
  ],
  [
    '反应原理与生产条件',
    '题目问的是反应快慢、平衡转化率，还是单位时间的产量？先认准要比较的量，再分别讨论温度和压强对速率及平衡的影响。',
    'C09-2 C10-2 C10-3 C26-2',
  ],
  [
    '滴定曲线与微粒守恒',
    '先比较加入的酸、碱的物质的量，判断谁还剩余。列出混合后溶液中的主要微粒，再用电荷守恒和物料守恒核对各微粒的浓度。',
    'C01-3 C11-1 C11-3 C11-4',
  ],
  [
    '电化学装置与离子膜',
    '先在图上标出哪一极失电子、哪一极得电子。再看每边溶液净增了哪种电荷，结合膜允许通过的离子判断移动方向。',
    'C01-4 C06-2 C12-2 C12-3',
  ],
  [
    '从元素位置到分子性质',
    '从价电子排布出发，数中心原子周围的成键电子对和孤电子对。画出分子的空间结构，检查各个键的极性能否相互抵消。',
    'C04-2 C13-1 C14-1 C14-3',
  ],
  [
    '晶胞、密度与缺陷',
    '先算一个晶胞实际含有多少个粒子，再用密度乘晶胞体积求质量。若某种离子有空位，剩下的离子仍要满足整个晶体呈电中性。',
    'C02-3 C15-2 C15-3 C26-1',
  ],
  [
    '从谱图到合成路线',
    '先用燃烧数据确定原子个数比，再看氢谱有几组峰、峰面积之比是多少。画出候选结构，逐个核对反应位置和碳原子数。',
    'C16-1 C16-2 C18-3 C18-5',
  ],
  [
    '酯、聚合物与水解',
    '沿聚酯主链标出每一个酯基，再检查两端是否还有羧基。算耗碱量时，把水解消耗的碱和端基中和消耗的碱分别列出。',
    'C07-2 C18-4 C20-2',
  ],
  [
    '气体定量与实验误差',
    '把气体从发生装置到吸收装置的路径画出来。逐段检查有没有漏气、夹带水蒸气或吸收不完全，再判断测得的质量偏大还是偏小。',
    'C02-4 C05-2 C25-1',
  ],
].map(([name, how, ids], i) => ({ name, how, ids: ids.split(' '), i, sub: ids[0] }))
function bridge(s) {
  const path =
    links.find((l) => l.ids.includes(s.id)) ||
    links.find((l) => l.ids.some((k) => k.startsWith(s.code + '-')))
  if (!path) return ''
  return (
    '<div class="surface pane sect"><div class="eyebrow">跨章串联</div><h3>' +
    path.name +
    '</h3><p class="muted ruletext">' +
    esc(path.how) +
    '</p>' +
    (!caseInScope(path)
      ? '<small class="further-note">包含当前范围以外的章节，可留到之后再练。</small>'
      : '') +
    btn('串起来练 ' + path.ids.length + ' 题' + icon('arrow'), 'chain:' + path.i, 'text') +
    '</div>'
  )
}
function pathsPane() {
  const section = (l) => `<details class="surface recap">
       <summary><span>${esc(l.name)}</span><small>${l.ids.length} 题</small>${icon('down', 16)}</summary>
       <p>${esc(l.how)}</p>
       <ol>${l.ids.map((k) => '<li>' + esc(bySkill[k].name) + '</li>').join('')}</ol>
       <div class="actions">
         ${btn('分项练习' + icon('arrow'), 'chain:' + l.i, 'text')}
         ${btn('同一材料练四问', casePath(chooseCase(l)), 'btn mini')}
       </div></details>`
  const all = links.filter((l) => l.sub === ss())
  const current = all.filter(caseInScope)
  const other = all.filter((l) => !current.includes(l))
  const progress = (l) => {
    const id = caseCode(l.i),
      a = db.cases[id + 'a'],
      b = db.cases[id + 'b']
    if (a?.weak || b?.weak) return 0
    if ((hasCaseWork(a) && a.status !== 'done') || (hasCaseWork(b) && b.status !== 'done')) return 1
    if (l.ids.some((k) => bySkill[k].qs.some(missed))) return 2
    if (l.ids.some((k) => bySkill[k].code === schoolFocus())) return 3
    return 4 + Number(!!a?.rounds) + Number(!!b?.rounds)
  }
  current.sort((a, b) => progress(a) - progress(b) || a.i - b.i)
  const more = (title, list) =>
    list.length
      ? `<details class="more-links">
       <summary>${esc(title)} · ${list.length} 个专题${icon('down', 15)}</summary>
       ${list.map(section).join('')}</details>`
      : ''
  return `<section class="sect link-shelf">
       ${cardsHeader('跨章串联')}
       ${caseDoor(current)}
       ${current.slice(0, 2).map(section).join('')}
       ${more('其余在学专题', current.slice(2))}
       ${more('含范围外章节', other)}
       </section>`
}
handlers.chain = (i) => {
  const l = links[i]
  const qs = l.ids.map((id, j) => {
    const s = bySkill[id],
      a = s.qs[j === l.ids.length - 1 ? 3 : 2]
    return won(a) ? s.qs[a.level === 3 ? 2 : 3] : a
  })
  start(qs, 'chain', l.name)
}
;
// case-art.js
'use strict'
// The situation stays fixed; each step can draw attention to a different given.
const caseArt = []
function caseImage(file, step = -1) {
  const raw = caseArt[file.i](file.art, file.alt, step)
  return raw && typeof pixelFigures !== 'undefined' ? pixelFigures.transform(raw) : raw
}
;(() => {
  const {
    pic,
    g,
    t,
    b,
    p,
    l,
    o,
    rep,
    dim,
    lab,
    arrow,
    ellipse,
    ink,
    teal,
    rust,
    gray,
    pale,
    warm,
    blue,
    sky,
    white,
  } = plateKit
  const ground = (x, y, w) =>
    l(x, y, x + w, y) + rep(Math.floor(w / 11), (i) => l(x + 11 * i, y + 7, x + 11 * i + 6, y, gray, 1))
  const cart = (x, y, w, label, hot) =>
    g(
      x,
      y,
      b(0, 0, w, 35, hot ? warm : pale, hot ? rust : teal, 3) +
        t(w / 2, 23, label, hot ? rust : ink, 14) +
        rep(2, (k) => o(k ? w - 11 : 11, 40, 5, white, ink, 2))
    )
  function field(x, y, w, h, dots) {
    const nx = Math.floor(w / 30),
      ny = h === 138 ? 5 : 2
    return (
      b(x, y, w, h, sky, 'none', 0) +
      rep(nx * ny, (i) =>
        h === 86 && [1, 2, 6].includes(i % nx)
          ? ''
          : g(
              x + (w * ((i % nx) + 0.5)) / nx,
              y + (h * (Math.floor(i / nx) + 0.5)) / ny,
              dots ? o(0, 0, 2.4, blue, 'none') : p('M-4 -4L4 4M-4 4L4 -4', blue, 1.4)
            )
      )
    )
  }
  caseArt[0] = ({ v, u, L }, alt, j) =>
    pic(
      `传送带向右，速度 ${u} m/s，两端相距 ${L} m，物块初速度 ${v} m/s。`,
      b(22, 82, 316, 42, '#f2f6f5', ink, 21) +
        rep(2, (i) =>
          g(
            43 + 274 * i,
            103,
            o(0, 0, 16, pale, teal) +
              o(0, 0, 3, teal, 'none') +
              rep(5, (k) => g(0, 0, l(4, 0, 11, 0, teal), k * 72))
          )
        ) +
        rep(18, (k) => l(62 + k * 14, 90, 69 + k * 14, 90, gray, 1)) +
        b(22, 46, 44, 35, warm, rust, 2) +
        t(44, 68, '2 kg', rust, 13) +
        (alt ? arrow(43, 36, 108, 36, rust) + t(78, 22, `${v} m/s`, rust) : t(51, 31, '静止释放', rust)) +
        t(179, 113, 'μ＝0.20', ink, 15) +
        arrow(228, 66, 314, 66, teal, 2.4) +
        t(270, 50, '带速 ' + u + ' m/s', teal, 15) +
        dim(44, 141, 316, 'L＝' + L + ' m', j > 1 ? rust : gray),
      174
    )
  caseArt[1] = ({ m, M, d, u }, alt, j) =>
    pic(
      `向右刹车的 A 质量 ${m} kg，前方 B 质量 ${M} kg。A 到碰撞点行驶 ${d} m。`,
      ground(13, 98, 335) +
        cart(22, 53, 78, 'A  ' + m + ' kg', j === 1) +
        cart(245, 53, 78, 'B  ' + M + ' kg', j === 2) +
        arrow(32, 41, 114, 41, teal, 2) +
        t(73, 25, '10 m/s', teal) +
        (alt ? arrow(285, 41, 222, 41, blue, 2) + t(255, 25, '2 m/s', blue) : t(281, 36, '初始静止', blue)) +
        l(alt ? 192 : 245, 55, alt ? 192 : 245, 129, rust, 1.4, '4 3') +
        t(alt ? 167 : 217, 71, '碰撞', rust, 13) +
        dim(100, 126, alt ? 192 : 245, 'A 走 ' + d + ' m') +
        t(288, 143, '黏合后滑行', gray, 13),
      158
    )
  caseArt[2] = ({ r, h, x }, alt, j) =>
    pic(
      '滑道向下到 B，沿右半圆上升，到 C 时向左飞出。图示不按比例。',
      p('M57 15C104 20 101 122 232 122A49 49 0 0 0 232 24', ink, 3) +
        o(58, 9, 6, warm, rust) +
        o(232, 73, 3, ink) +
        o(232, 122, 3, ink) +
        o(232, 24, 4, warm, rust) +
        t(37, 16, 'A') +
        t(232, 143, 'B') +
        t(230, 15, 'C') +
        l(232, 24, 232, 122, gray, 1.2, '4 4') +
        l(232, 73, 281, 73, teal) +
        t(258, 62, 'R', teal, 15) +
        arrow(216, 25, 174, 25, rust) +
        t(227, 98, 'R＝' + r + ' m', teal, 13, 'end') +
        p('M27 15V122H112M287 24H322V' + (alt ? 122 : 163), gray, 1.2, 'none', '3 4') +
        b(1, 59, 52, 24, white, 'none') +
        t(27, 76, h + ' m', j === 1 ? rust : ink, 14) +
        b(296, alt ? 55 : 82, 53, 24, white, 'none') +
        t(322, alt ? 72 : 99, x + ' m', j === 3 ? rust : ink, 14) +
        ground(13, alt ? 122 : 163, 331),
      180
    )
  caseArt[3] = ({ k }, alt, j) =>
    pic(
      `椭圆近点在内圆上，远点在外圆上，半径比为 1∶${k}。图示不按比例。`,
      o(103, 95, 81, 'none', blue, 1.65) +
        o(103, 95, 33, 'none', teal, 1.6) +
        ellipse(79, 95, 57, Math.sqrt(81 * 33), 'none', rust) +
        o(103, 95, 8, warm, rust) +
        o(136, 95, 4, teal, 'none') +
        o(22, 95, 4, blue, 'none') +
        l(103, 95, 136, 95, teal, 1.2) +
        l(22, 95, 94, 95, blue, 1.2) +
        t(61, 88, k + 'r', blue, 14) +
        t(125, 85, 'r', teal, 14) +
        lab(263, 40, '近点 · 第一次', 143, false, 14) +
        p('M138 90L157 40H188', teal, 1.2, 'none', '3 3') +
        l(208, 93, 231, 93, rust) +
        t(242, 98, '转移轨道', rust, 14, 'start') +
        l(208, 137, 231, 137, blue) +
        t(242, 142, '高圆轨道', blue, 14, 'start') +
        t(253, 174, '示意，未按比例', gray, 12),
      189
    )
  caseArt[4] = ({ U, B, d }, alt, j) =>
    pic(
      `正粒子从加速区水平入射，垂直纸面向${alt ? '外' : '里'}的磁场宽 ${d} cm，两侧边界竖直。`,
      field(160, 10, alt ? 169 : 127, 138, alt) +
        l(160, 8, 160, 149, blue, 1.8) +
        l(alt ? 329 : 287, 8, alt ? 329 : 287, 149, blue, 1.8) +
        l(23, 46, 23, 114, ink, 3.4) +
        p('M99 46V72M99 88V114', ink, 3.4) +
        o(43, 80, 10, warm, rust) +
        t(43, 85, '＋', rust) +
        arrow(56, 80, 154, 80, teal, 2.5) +
        t(146, 101, 'O', ink, 15) +
        t(63, 28, '加速区', ink) +
        t(64, 139, U + ' V', j === 1 ? rust : ink) +
        lab(alt ? 245 : 224, 79, `B＝${B} T`, alt ? 108 : 114, false, 14) +
        dim(160, 161, alt ? 329 : 287, 'd＝' + d + ' cm'),
      191
    )
  caseArt[5] = ({ m, u }, alt, j) =>
    pic(
      `俯视。甲在左，乙在右。磁场向里，导轨相距一米。甲速度 ${u} m/s，乙速度 6 m/s。`,
      field(47, 55, 297, 86, false) +
        l(40, 55, 348, 55, ink, 3) +
        l(40, 141, 348, 141, ink, 3) +
        rep(2, (k) => b(99 + 160 * k, 47, 11, 102, k ? warm : pale, k ? rust : teal, 2)) +
        t(105, 166, `甲 · ${m} kg`, teal) +
        t(265, 166, '乙 · 1 kg', rust) +
        (alt ? arrow(105, 33, 44, 33, teal, 2.2) + t(75, 21, '2 m/s', teal) : t(105, 30, '初始静止', teal)) +
        arrow(265, 33, 332, 33, rust, 2.2) +
        t(298, 21, '6 m/s', rust) +
        p('M32 55H22V141H32', gray, 1.2) +
        b(3, 83, 38, 30, white, 'none') +
        t(22, 103, '1 m', gray) +
        lab(183, 98, 'B＝1 T', 84, false),
      181
    )
})()
;(() => {
  const {
    pic,
    g,
    t,
    b,
    p,
    l,
    o,
    rep,
    dim,
    lab,
    arrow,
    ellipse,
    ink,
    teal,
    rust,
    gray,
    pale,
    warm,
    blue,
    sky,
    white,
    grid,
  } = plateKit
  caseArt[6] = ({ E, k }, alt, j) => {
    const data = [0.2, 0.4, 0.6].map((x) => [x.toFixed(2), (E - k * x).toFixed(2)])
    return pic(
      '电流表串联，电压表仅并联在可变电阻两端。测量数据 I/A、U/V 分别为 ' +
        data.map((d) => d.join('、')).join('；') +
        '。',
      p('M31 102V32H76M85 32H180V102H31M76 15V49M85 23V41M73 102V153H164V102', ink, 1.8) +
        t(130, 24, 'E，r') +
        t(56, 22, '＋', rust) +
        o(48, 102, 15, pale, teal) +
        t(48, 107, 'A', teal, 15) +
        b(89, 93, 59, 18, white, ink, 1) +
        arrow(104, 123, 136, 81, teal) +
        t(127, 75, 'R', teal) +
        o(119, 153, 15, sky, blue) +
        t(119, 158, 'V', blue, 15) +
        o(73, 102, 3, ink) +
        o(164, 102, 3, ink) +
        rep(4, (i) =>
          g(
            197,
            21 + i * 36,
            b(0, 0, 155, 34, i === 0 ? pale : i % 2 ? '#f4f7f7' : white, 'none', 2) +
              t(38, 22, i ? data[i - 1][0] : 'I / A', i ? ink : teal, 14) +
              t(116, 22, i ? data[i - 1][1] : 'U / V', i ? ink : teal, 14)
          )
        ),
      183
    )
  }
  caseArt[7] = ({ L, t: dt, dir }, alt, j) => {
    const path = (offset) =>
      'M' + rep(273, (x) => `${48 + x} ${(96 - 46 * Math.sin((x / 136 + offset) * Math.PI * 2)).toFixed(2)} `)
    return pic(
      `横轴 x，纵轴 y。实线从原点向右上方经过波峰，波长 ${L} m；虚线在原点处为${alt ? '波峰' : '波谷'}，经过相同位置的两个相邻波峰横坐标相差 ${L} m。`,
      l(33, 16, 61, 16, teal, 2.2) +
        t(68, 21, 't＝0', teal, 13, 'start') +
        l(171, 16, 211, 16, rust, 2, '6 4') +
        t(218, 21, `t＝${dt} s`, rust, 13, 'start') +
        grid(48, 50, 272, 92, 34, 23) +
        arrow(48, 155, 48, 33, ink, 1.5) +
        arrow(35, 96, 345, 96, ink, 1.5) +
        t(22, 39, 'y/cm', ink, 12) +
        t(30, 56, '2', gray, 12) +
        t(26, 146, '−2', gray, 12) +
        t(32, 111, 'O', ink, 13) +
        t(340, 115, 'x/m', ink, 12) +
        rep(
          4,
          (k) =>
            t(116 + k * 68, 166, (L * (k + 1)) / 2, ink, 13) +
            l(116 + k * 68, 146, 116 + k * 68, 150, gray, 1)
        ) +
        p(path(0), teal, 2.3) +
        p(path(alt ? 0.25 : -0.25), rust, 2.2, 'none', '6 4'),
      178
    )
  }
  caseArt[8] = ({ m, V, t: temp }, alt, j) => {
    const y = alt ? 119 : 37
    return pic(
      `活塞从 2.0 L 位置${alt ? '下降' : '上升'}到 ${V} L 处的限位，缸底固定。`,
      b(28, 87, 104, 70, sky, 'none', 1) +
        p('M26 21V159H134V21', ink, 2.8) +
        b(28, 74, 104, 13, pale, teal, 2) +
        b(55, 51, 50, 22, warm, rust, 2) +
        t(80, 67, m + ' kg', rust, 12) +
        rep(2, (k) => b(27 + k * 91, y - (alt ? 0 : 10), 15, 10, ink, ink, 1)) +
        l(44, y, 191, y, gray, 1.2, '4 4') +
        t(201, y + 5, `限位  ${V.toFixed(1)} L`, ink, 14, 'start') +
        l(137, 81, 190, 81, teal, 1.4, '3 3') +
        t(201, 86, '初态  2.0 L', teal, 14, 'start') +
        arrow(159, alt ? 90 : 72, 159, alt ? 111 : 45, rust) +
        t(81, 144, '气体', blue) +
        t(255, alt ? 37 : 126, alt ? '缓慢冷却' : '缓慢加热', rust) +
        t(255, 159, `300 K → ${temp} K`, ink, 15),
      180
    )
  }
  caseArt[9] = ({ n, f }, alt, j) => {
    const energy = ['−13.60', '−3.40', '−1.51', '−0.85'],
      level = [166, 117, 79, 47]
    return pic(
      `能级图未按比例。${energy
        .slice(0, n)
        .map((e, i) => 'n＝' + (i + 1) + ' 能量 ' + e + ' eV')
        .join('，')}。选用 n＝${n} 到 2 的跃迁。`,
      t(75, 21, '能级 / eV', teal) +
        t(257, 21, '阴极', rust) +
        rep(
          n,
          (k) =>
            l(72, level[k], 151, level[k], ink, 1.65) +
            t(63, level[k] + 4, energy[k], ink, 13, 'end') +
            t(162, level[k] + 4, 'n＝' + (k + 1), gray, 13, 'start')
        ) +
        arrow(112, level[n - 1] + 4, 112, 113, rust, 2.4) +
        b(239, 45, 12, 87, pale, teal, 2) +
        b(331, 45, 6, 87, sky, blue, 1) +
        arrow(221, 38, 238, 64, rust, 1.8) +
        rep(3, (k) => o(266 + 22 * k, 74 + (k % 2) * 21, 4, blue, blue)) +
        arrow(270, 111, 315, 111, gray, 1.3) +
        t(278, 159, 'W₀＝' + f.toFixed(2) + ' eV', rust, 14),
      186
    )
  }
})()
;(() => {
  const {
    pic,
    g,
    t,
    b,
    p,
    l,
    o,
    rep,
    dim,
    lab,
    arrow,
    compare,
    cup,
    drop,
    ink,
    teal,
    rust,
    gray,
    pale,
    warm,
    blue,
    sky,
    white,
  } = plateKit
  caseArt[10] = ({ ion, c }, alt, j) =>
    pic(
      `原溶液中有铁离子和 ${ion}。加氢氧化钠调 pH，问两种离子的去向。`,
      cup(16, 45, 92, 92, 0.8, alt ? '#d4e8cb' : sky) +
        t(64, 85, 'Fe³⁺', rust, 15) +
        t(64, 117, ion, teal, 15) +
        t(63, 162, '酸性溶液', gray) +
        arrow(113, 89, 212, 89, teal, 2) +
        t(160, 32, 'NaOH', ink, 15) +
        drop(162, 48) +
        t(162, 72, '调 pH', teal) +
        cup(230, 31, 105, 106, 0.74) +
        p('M232 123L246 115L258 120L271 114L291 122L318 114L333 123V135H232Z', rust, 1.1, warm) +
        t(283, 92, '溶液 ？', blue, 14) +
        t(283, 161, '沉淀 ？', rust, 14),
      178
    )
  caseArt[11] = ({ ion, V }, alt, j) =>
    pic(
      `样品 2.800 g 定容至 250.0 mL，取 25.00 mL。滴定剂 ${ion} 消耗 ${V} mL。`,
      t(61, 22, '2.800 g', ink) +
        p('M50 34V78Q49 88 32 104Q9 142 60 142Q111 142 88 104Q71 88 70 78V34', ink, 1.8) +
        p('M52 65V78Q50 90 34 105Q11 140 60 140Q109 140 86 105Q70 90 68 78V65Z', 'none', 0, pale) +
        l(43, 65, 79, 65, rust, 1.7) +
        t(59, 166, '250.0 mL', teal) +
        arrow(109, 87, 188, 87, teal, 2) +
        t(146, 70, '分取', gray) +
        t(143, 112, '25.00 mL', teal) +
        b(218, 8, 12, 54, alt ? '#f8c982' : '#aa87c6', ink, 1) +
        p('M217 62H232M224 62V75', ink) +
        drop(224, 87, alt ? rust : blue) +
        t(281, 25, ion, ink, 15) +
        t(292, 54, V + ' mL', rust, 14) +
        p('M214 97V111L194 140H255L234 111V97', ink, 1.7) +
        p('M210 121H238L250 138H198Z', teal, 1, pale) +
        t(224, 166, 'Fe²⁺', teal),
      181
    )
  caseArt[12] = ({ eq, h }, alt, j) =>
    compare(
      alt
        ? '给定标准摩尔生成焓，单位 kJ/mol。SO₂ 为 −297，O₂ 为 0，SO₃ 为 −396。'
        : '给定标准摩尔生成焓，单位 kJ/mol。N₂ 和 H₂ 为 0，NH₃ 为 −46。',
      ['物质', '初始 / mol', '生成焓'],
      alt
        ? [
            ['SO₂', '2.00', '−297'],
            ['O₂', '1.00', '0'],
            ['SO₃', '0', '−396'],
          ]
        : [
            ['N₂', '1.00', '0'],
            ['H₂', '3.00', '0'],
            ['NH₃', '0', '−46'],
          ]
    )
  // Solve charge balance continuously, including pH near equivalence. Use pOH for a weak base.
  caseArt[13] = ({ V, c }, alt) => {
    const yAt = (x) => {
      const added = (x - 37) / 9.2,
        total = +V + added
      let lo = 0,
        hi = 14
      for (let z = 0; z < 43; z++) {
        const mid = (lo + hi) / 2,
          H = 10 ** -mid,
          charge = (H - 1e-14 / H) * total + 0.1 * added - (V * c * 1e-5) / (H + 1e-5)
        if (charge > 0) lo = mid
        else hi = mid
      }
      return 144 - (alt ? 14 - lo : lo) * 8.5
    }
    return pic(
      `滴定曲线。纵轴表示 pH，横轴表示加入滴定剂的体积。${alt ? '加入酸，pH 下降' : '加入碱，pH 上升'}，在等当点附近变化最陡。`,
      arrow(37, 144, 344, 144, ink, 1.4) +
        arrow(37, 144, 37, 15, ink, 1.4) +
        t(16, 22, 'pH', ink, 13) +
        t(328, 166, 'V/mL', ink, 13) +
        p('M' + rep(294, (k) => 37 + k + ' ' + yAt(37 + k).toFixed(2) + ' '), teal, 2.2) +
        rep(2, (k) => {
          const x = 129 + k * 92,
            y = yAt(x)
          return (
            l(x, y, x, 144, gray, 1, '3 3') +
            o(x, y, 4, k ? warm : sky, k ? rust : blue, 2) +
            t(x, 166, k ? '等当点' : '半滴定点', k ? rust : blue, 13)
          )
        }) +
        t(123, 21, '滴定曲线', gray, 12),
      179
    )
  }
  caseArt[14] = ({ eff, Q }, alt, j) =>
    pic(
      '直流电源负极接左室，正极接右室。隔膜仅允许氢离子通过。',
      b(122, 7, 116, 27, pale, ink, 3) +
        t(179, 26, '直流电源', ink, 14) +
        p('M122 20H65V56M238 20H295V56', ink, 2) +
        t(90, 39, '−', teal, 17) +
        t(265, 39, '＋', rust, 16) +
        cup(28, 61, 304, 84, 0.78) +
        b(29, 80, 145, 63, '#d2eefa', 'none', 1) +
        b(175, 56, 10, 88, warm, rust, 2) +
        rep(7, (k) => l(177, 61 + 12 * k, 183, 65 + 12 * k, rust, 1.1)) +
        b(58, 54, 13, 76, gray, ink, 2) +
        b(288, 54, 13, 76, gray, ink, 2) +
        t(180, 52, 'H⁺ 交换膜', rust, 13) +
        t(121, 103, 'Cu²⁺', blue, 16) +
        t(121, 128, 'H⁺', blue, 16) +
        t(237, 114, '稀硫酸', ink, 14) +
        t(96, 168, '析铜效率 ' + eff + '%', teal) +
        t(260, 168, Q + ' C', gray),
      184
    )
  caseArt[15] = ({ k, d }, alt, j) =>
    pic(
      `未知元素 X 的原子有三个电子层，最外层有 ${k} 个电子，目标是分析 ${alt ? 'XO₂' : 'XCl₃'} 的结构。`,
      rep(3, (i) => o(93, 85, 24 + 22 * i, 'none', i === 2 ? teal : gray, 1.4)) +
        t(93, 90, 'X', ink, 17) +
        rep(3, (i) => {
          const num = [2, 8, k][i]
          return rep(num, (n) =>
            g(93, 85, o(0, -24 - i * 22, i === 2 ? 4.5 : 3.6, i === 2 ? teal : blue, 'none'), (360 * n) / num)
          )
        }) +
        t(253, 38, '第 3 周期', gray) +
        lab(253, 80, alt ? 'XO₂' : 'XCl₃', 127, false, 18) +
        t(252, 132, '分子构型 ？', rust, 14) +
        t(252, 156, '极性 ？', rust, 14),
      175
    )
  caseArt[16] = (art, alt, j) => {
    const cube = (cx, title, loc, edge, face, center) => {
      const a = [
        [24, 0],
        [99, 0],
        [99, 75],
        [24, 75],
        [0, 24],
        [75, 24],
        [75, 99],
        [0, 99],
      ]
      const points = (list, col, fill) => list.map(([x, y]) => o(x, y, 5, fill, col, 1.7)).join('')
      const edges = rep(4, (k) => l(...a[k], ...a[k + 4], gray, 1.3, k === 3 ? '3 3' : 'none'))
      return g(
        cx - 50,
        22,
        p('M24 0H99V75H75M0 24H75V99H0Z', gray, 1.4) +
          p('M24 0V75H75', gray, 1.3, 'none', '3 3') +
          edges +
          (loc ? points(a, teal, pale) : '') +
          (face
            ? points(
                [
                  [12, 61.5],
                  [87, 37.5],
                  [61.5, 37.5],
                  [37.5, 61.5],
                  [49.5, 12],
                  [49.5, 87],
                ],
                blue,
                sky
              )
            : '') +
          (edge
            ? points(
                [
                  [61.5, 0],
                  [99, 37.5],
                  [61.5, 75],
                  [24, 37.5],
                  [37.5, 24],
                  [75, 61.5],
                  [37.5, 99],
                  [0, 61.5],
                  [12, 12],
                  [87, 12],
                  [87, 87],
                  [12, 87],
                ],
                rust,
                warm
              )
            : '') +
          (center ? o(49.5, 49.5, 5, warm, rust, 2) : '') +
          t(50, 133, title, ink, 14)
      )
    }
    return pic(
      alt ? '顶点为钙离子，体心为钛离子，各面心为氧离子。' : '顶点和面心为氧离子，棱心和体心为铁离子。',
      cube(89, alt ? 'Ca²⁺ 与 Ti⁴⁺' : 'O²⁻ 的位置', true, false, !alt, alt) +
        l(180, 19, 180, 159, gray, 1, '4 5') +
        cube(270, alt ? 'O²⁻ 的位置' : 'Fe²⁺ 的位置', false, !alt, alt, !alt),
      173
    )
  }
  caseArt[17] = ({ m }, alt, j) => {
    const peaks = alt
      ? [[185, 44, '1 组']]
      : [
          [95, 105, '1'],
          [179, 75, '2'],
          [275, 36, '3'],
        ]
    return pic(
      alt ? '氢谱只有一组峰。' : '氢谱含三组峰，积分面积比为 1∶2∶3。',
      t(22, 23, '¹H NMR', teal, 15, 'start') +
        t(334, 23, '峰面积比示意', gray, 12, 'end') +
        p(
          'M21 132' +
            peaks
              .map(
                ([x, y]) =>
                  `H${x - 7}Q${x - 3} 132 ${x - 2} ${y + 14}L${x} ${y}L${x + 2} ${y + 14}Q${x + 3} 132 ${x + 7} 132`
              )
              .join('') +
            'H334',
          teal,
          2
        ) +
        peaks.map(([x, y, v]) => t(x, 155, v, rust, 15)).join('') +
        t(177, 180, '仅表示峰组与积分，不标化学位移', gray, 12),
      192
    )
  }
  caseArt[18] = ({ n, acid }, alt, j) =>
    pic(
      `单体 ${acid}，含一个醇羟基和一个羧基。${n} 个单体缩聚成一条无支链聚酯。`,
      lab(57, 76, 'HO', 57, false, 17) +
        l(87, 76, 117, 76, ink) +
        t(141, 82, alt ? 'CH₂' : 'CH', ink, 18) +
        (alt ? '' : l(141, 60, 141, 40) + t(141, 32, 'CH₃', ink, 17)) +
        l(165, 76, 205, 76) +
        t(220, 82, 'C', ink, 18) +
        p('M216 58V35M224 58V35', ink) +
        t(220, 26, 'O', rust, 17) +
        l(233, 76, 269, 76) +
        lab(299, 76, 'OH', 57, true, 17) +
        arrow(180, 94, 180, 136, gray) +
        t(160, 120, '缩聚', teal, 13, 'end') +
        t(199, 120, `${n} 个单体`, ink, 14, 'start') +
        b(56, 146, 248, 23, pale, 'none', 4) +
        rep(
          7,
          (k) =>
            o(72 + k * 36, 157, 6, white, teal, 1.7) +
            (k < 6 ? l(78 + k * 36, 157, 102 + k * 36, 157, teal) : '')
        ) +
        t(180, 190, '仅示意连接方式', gray, 12),
      202
    )
  caseArt[19] = ({ v, w }, alt, j) =>
    pic(
      '样品反应后的气体依次经过干燥管、二氧化碳吸收管和量气端。',
      rep(2, (k) =>
        g(
          18 + 126 * k,
          56,
          p('M0 15V60Q0 91 34 91Q68 91 68 60V15', ink, 20) +
            p('M0 15V60Q0 91 34 91Q68 91 68 60V15', white, 17) +
            p('M0 36V60Q0 91 34 91Q68 91 68 60V36', k ? rust : teal, 14) +
            rep(5, (i) => o(i * 17, 65 + 24 * Math.sin((i * Math.PI) / 4), 3, white, 'none')) +
            t(34, 119, k ? '吸收 CO₂' : '除水', k ? rust : teal, 14)
        )
      ) +
        p('M18 71V46H4M86 71V46H144V71M212 71V46H301V76', ink, 2.5) +
        arrow(99, 46, 131, 46, teal, 2) +
        arrow(229, 46, 268, 46, teal, 2) +
        t(46, 27, '混合气', ink, 13) +
        t(175, 27, `增重 ${w} g`, rust, 14) +
        b(276, 77, 50, 76, sky, ink, 3) +
        b(279, 126, 44, 10, gray, ink, 1) +
        l(301, 136, 301, 156, ink, 4) +
        rep(5, (k) => l(279, 84 + 8 * k, 286 + (k % 2) * 4, 84 + 8 * k, gray, 1)) +
        t(300, 114, '干气', blue, 13) +
        t(301, 176, v + ' mL', blue, 14),
      193
    )
})()
;
// case-records.js
'use strict'
// Case work has its own four-part answer sheet, never touching a student's current course run.
const caseSteps = ['建模', '列式', '求解', '论证']
let liveCase = null
function blankCase(file, previous = {}) {
  return {
    rounds: previous.rounds || 0,
    completed: previous.completed ?? null,
    best: previous.best || 0,
    solo: previous.solo || 0,
    weak: previous.weak || 0,
    day: today(),
    when: Date.now(),
    mode: file.alt ? 'exam' : 'coach',
    status: 'solve',
    checked: 0,
    help: 0,
    flags: 0,
    paper: false,
    seed: Math.floor(Math.random() * 6),
    pos: 0,
    draft: {},
    marked: {},
    scratch: {},
    times: [0, 0, 0, 0],
  }
}
function validCases(cases) {
  if (cases === undefined) return true
  const map = (x) => x && typeof x === 'object' && !Array.isArray(x)
  const natural = (n) => Number.isSafeInteger(n) && n >= 0
  return (
    map(cases) &&
    Object.entries(cases).every(([id, r]) => {
      const f = caseFiles[id]
      if (
        !f ||
        !map(r) ||
        !['solve', 'mark', 'done'].includes(r.status) ||
        !['coach', 'exam'].includes(r.mode) ||
        !['checked', 'pos', 'weak', 'help', 'rounds', 'best', 'solo', 'when', 'day', 'seed', 'flags'].every(
          (k) => natural(r[k])
        ) ||
        r.pos > 3 ||
        r.seed > 5 ||
        r.best > 12 ||
        r.solo > r.best ||
        typeof r.paper !== 'boolean' ||
        [r.help, r.checked, r.flags, r.weak].some((x) => x > 15) ||
        !Array.isArray(r.times) ||
        r.times.length !== 4 ||
        !r.times.every(natural) ||
        !map(r.draft) ||
        !map(r.marked) ||
        !map(r.scratch)
      )
        return false
      if (r.rounds ? !natural(r.completed) : r.completed !== null) return false
      if (
        (r.status === 'done') !== (r.checked === 15) ||
        (r.status === 'done' && !r.rounds) ||
        (r.status === 'mark' && (r.pos !== 3 || r.checked & 8)) ||
        (r.mode === 'exam' && (r.help || r.checked !== { solve: 0, mark: 7, done: 15 }[r.status]))
      )
        return false
      const keys = f.tasks.map((q) => q.key)
      return (
        Object.entries(r.draft).every(([k, value]) => {
          const i = keys.indexOf(k)
          if (i === 0) return [0, 1, 2].includes(value)
          return i > 0 && typeof value === 'string' && value.length <= (i === 3 ? 1600 : 64)
        }) &&
        Object.entries(r.marked).every(
          ([k, list]) =>
            k === keys[3] &&
            Array.isArray(list) &&
            new Set(list).size === list.length &&
            list.every((n) => natural(n) && n < 4)
        ) &&
        validInk({ keys, scratch: r.scratch })
      )
    })
  )
}
function saveCase() {
  if (!liveCase) return
  const { file, r } = liveCase
  r.when = Date.now()
  r.day = today()
  db.cases[file.id] = r
  save()
}
function caseDrawing() {
  if (!liveCase) return null
  const { file, r } = liveCase,
    key = file.tasks[r.pos].key
  db.cases[file.id] = r
  return (r.scratch[key] ??= { grid: [], figure: [] })
}
function casePause() {
  if (!liveCase?.at) return
  const { file, r, at } = liveCase
  r.times[r.pos] += Math.max(0, Date.now() - at)
  liveCase.at = 0
  if (db.cases[file.id] === r) save()
}
function leaveCase() {
  casePause()
  liveCase = null
}
function casePlay() {
  if (!liveCase || liveCase.at || document.hidden) return
  const r = liveCase.r
  if (r.status === 'solve' && !(r.checked & (1 << r.pos))) liveCase.at = Date.now()
}
function caseElapsed(r, withCurrent = false) {
  const live = withCurrent && liveCase?.at && r === liveCase.r ? Math.max(0, Date.now() - liveCase.at) : 0
  return elapsed((r.times.reduce((a, b) => a + b, 0) + live) / 1000)
}
function setCaseTime() {
  if (liveCase && $('caseClock')) $('caseClock').textContent = caseElapsed(liveCase.r, true)
}
setInterval(setCaseTime, 1000)
document.addEventListener('visibilitychange', () => (document.hidden ? casePause() : casePlay()))
window.addEventListener('pagehide', casePause)
window.addEventListener('pageshow', casePlay)
function caseAnswered(q, r) {
  const a = r.draft[q.key]
  if (q.type === 'pick') return a != null
  if (q.type === 'number') return Number.isFinite(parseNumber(a, q.unit))
  return r.paper || !!a?.trim()
}
function partScore(q, r) {
  if (q.type === 'written') return r.marked[q.key]?.length || 0
  return grade(q, r.draft[q.key]) ? q.marks : 0
}
function caseScore(file, r, independent = false) {
  return file.tasks.reduce(
    (n, q, j) => n + (r.checked & (1 << j) && (!independent || !(r.help & (1 << j))) ? partScore(q, r) : 0),
    0
  )
}
function caseLock(file, r, i) {
  const mask = 1 << i,
    q = file.tasks[i]
  if (r.checked & mask) return
  r.checked |= mask
  logStudy('scenario', partScore(q, r) === q.marks && !(r.help & mask), 1, file.sub)
  if (partScore(q, r) < q.marks || r.help & mask) r.weak |= mask
  else r.weak &= ~mask
  if (r.checked === 15) {
    r.status = 'done'
    r.rounds++
    r.completed ??= today()
    r.best = Math.max(r.best, caseScore(file, r))
    r.solo = Math.max(r.solo, caseScore(file, r, true))
  }
}
function pendingCaseChecks() {
  // The two variants diagnose the same prerequisite. Show a single fresh prompt for it.
  const entries = new Map()
  for (const [id, r] of Object.entries(db.cases)) {
    const file = caseFiles[id]
    if (!file || file.sub !== ss() || !r.weak) continue
    file.tasks.forEach(({ s }, i) => {
      if (!(r.weak & (1 << i))) return
      const key = file.code + '~task' + i
      if (entries.get(key)?.when > r.when) return
      const task = caseChecks[file.code][i]
      entries.set(key, {
        key,
        code: s.code,
        day: r.day,
        when: r.when,
        kind: '综合题 · 第 ' + (i + 1) + ' 问',
        title: links[file.i].name,
        text: task.prompt,
        s,
        task,
        i,
        caseFile: file,
      })
    })
  }
  return Array.from(entries.values())
}
function correctCaseCheck(item, k) {
  logStudy('check', item.task.key === k)
  if (item.task.key !== k) return save()
  for (const version of ['a', 'b']) {
    const r = db.cases[item.caseFile.code + version]
    if (r) r.weak &= ~(1 << item.i)
  }
  save()
}
function casePath(file) {
  return 'go:cases/' + file.sub + '/' + file.id
}
function hasCaseWork(r) {
  return (
    r &&
    (r.checked ||
      r.flags ||
      r.help ||
      r.paper ||
      Object.keys(r.draft).length ||
      Object.values(r.scratch).some(({ grid, figure }) => grid.length || figure.length) ||
      r.status === 'mark')
  )
}
function caseProgress(file) {
  const r = db.cases[file.id]
  if (!r || !hasCaseWork(r)) return '未开始'
  if (r.status === 'done') return `本次 ${caseScore(file, r)} / 12`
  if (r.status === 'mark') return '待自评'
  return '继续第 ' + (r.pos + 1) + ' 问'
}
function recentCase() {
  const a = Object.entries(db.cases)
    .filter(([id, r]) => caseFiles[id]?.sub === ss() && r.status !== 'done' && hasCaseWork(r))
    .sort((a, b) => b[1].when - a[1].when)
  return a.length ? caseFiles[a[0][0]] : null
}
// Offer the unseen version once, three local days from the first completed scenario.
function caseSchedule() {
  const queue = new Map()
  for (const path of links) {
    if (path.sub !== ss()) continue
    const code = caseCode(path.i)
    const a = db.cases[code + 'a'],
      b = db.cases[code + 'b']
    if (!!a?.rounds === !!b?.rounds) continue
    const base = a?.rounds ? a : b
    const day = Math.max(0, (base.completed ?? base.day) + 3 - today())
    if (!queue.has(day)) queue.set(day, [])
    queue.get(day).push(caseFiles[code + (a?.rounds ? 'b' : 'a')])
  }
  return queue
}
;
// case-list.js
'use strict'
function caseCount() {
  return Object.keys(caseFiles).filter((id) => id[0] === ss() && db.cases[id]?.rounds).length
}
function caseNeeds(path) {
  const files = ['a', 'b'].map((s) => caseFiles[caseCode(path.i) + s])
  return [
    ...new Set(
      [...path.ids.map((id) => bySkill[id]), ...files.flatMap((f) => f.tasks.map((t) => t.s))]
        .filter(mainline)
        .map((s) => s.code)
    ),
  ]
}
function caseInScope(path) {
  const codes = new Set(schoolChapters().map((c) => c.code))
  const topics = caseNeeds(path)
  return topics.length > 0 && topics.every((code) => codes.has(code))
}
function chooseCase(path) {
  const code = caseCode(path.i),
    a = caseFiles[code + 'a'],
    b = caseFiles[code + 'b']
  const r = recentCase()
  if (r?.code === code) return r
  return db.cases[a.id]?.rounds && !db.cases[b.id]?.rounds ? b : a
}
function caseDoor(current) {
  const pending = recentCase()
  const active = pending && current.includes(links[pending.i]) ? pending : null
  const next = active ? '继续综合题 · ' + active.title : '跨章综合题'
  const hint = active
    ? caseProgress(active) + ' · 作答和草稿已保存'
    : current.length
      ? `在学范围内有 ${current.length} 个专题。先分步练 A 题，再独立练 B 题。`
      : '当前范围还没覆盖完整专题。可以提前浏览，或先做本章练习。'
  return btn(
    `${pixelArt(active?.tasks[0].s.code || 'map', 34)}<span><b>${esc(next)}</b><small>${esc(hint)}</small></span><small>${active ? '继续' : current.length ? '在学专题' : '看全部'}</small>${icon('right', 18)}`,
    active ? casePath(active) : 'openCases:' + (current.length ? 'range' : 'all'),
    'case-door'
  )
}
handlers.openCases = (filter) => {
  const sub = ss()
  caseQuery[sub] = ''
  caseSelection[sub] = filter
  jump('cases/' + sub)
}
function relatedCase(s) {
  const match =
    links.find((l) => l.ids.includes(s.id)) ||
    links.find((l) => caseFiles[caseCode(l.i) + 'a'].tasks.some((q) => q.s === s))
  if (!match) return ''
  const file = chooseCase(match)
  return `<div class="case-related">${btn(`<span><small>跨章综合题　·　${caseProgress(file)}</small><b>${esc(file.title)}</b></span>${icon('right', 18)}`, casePath(file), 'text')}</div>`
}
const caseSelection = { P: 'all', C: 'all' },
  caseQuery = { P: '', C: '' }
function caseCatalogue() {
  const sub = ss(),
    paths = links.filter((l) => l.sub === sub),
    active = recentCase()
  const weak = paths.filter((l) => ['a', 'b'].some((k) => db.cases[caseCode(l.i) + k]?.weak))
  if (caseSelection[sub] === 'weak' && !weak.length) caseSelection[sub] = 'all'
  const scope = paths.filter(caseInScope)
  const options = [
    ['all', '全部'],
    ['range', '在学范围 ' + scope.length],
    ['pending', '未完成'],
    ['weak', '待辨析 ' + weak.length],
  ]
  const card = (path) => {
    const code = caseCode(path.i),
      file = caseFiles[code + 'a'],
      other = caseFiles[code + 'b']
    const line = (f) => {
      const r = db.cases[f.id]
      return btn(
        `<span class="case-letter">${f.alt ? 'B' : 'A'}</span><b>${esc(f.title)}</b>
      <span class="case-go${r?.weak ? ' miss' : ''}">${r?.weak && r.status === 'done' ? '待辨析' : r?.status === 'done' || hasCaseWork(r) ? caseProgress(f) : f.alt ? '独立练' : '分步练'}${icon('right', 15)}</span>`,
        casePath(f),
        'case-start'
      )
    }
    return `<section class="surface case-card">
      <div class="case-row">${pixelArt(file.tasks[0].s.code, 39)}<div><small>专题 ${code.slice(1)}${scope.includes(path) ? '　·　在学范围' : '　·　跨章拓展'}</small><h2>${esc(path.name)}</h2></div></div>
      <p>${esc(path.how)}</p>
      <div class="case-points">${caseNeeds(path)
        .map((code) => btn(esc(chapters[code].title), 'atlas:' + code, 'case-topic', 'title="查看相关关卡"'))
        .join('<span aria-hidden="true">·</span>')}</div>
      <div>${line(file)}${line(other)}</div>
      </section>`
  }
  $('app').innerHTML = `
   <div class="lessontrail">${btn(icon('back', 16) + '返回复习', 'go:review', 'text muted')}<small>已完成 ${caseCount()} / 20 题</small></div>
   ${title(subjects[sub] + '跨章综合题', '同一份材料连做四问。A 题分步练，B 题换条件独立做。每题 12 分，最后一问按步骤自评。', active ? action('继续上次作答', casePath(active)) : weak.length ? action('去辨析', 'go:errors/checks/' + sub) : '')}
   <div class="tools case-tools"><div class="segments">${options.map(([k, label]) => btn(label, 'filterCases:' + k, k === caseSelection[sub] ? 'active' : '')).join('')}</div>
     <label class="search">${icon('search', 18)}<input type="search" id="caseQuery" value="${esc(caseQuery[sub])}" maxlength="100" placeholder="题目、考点或条件" aria-label="搜索综合题"></label></div>
   <div class="case-range">
      ${btn(icon('map', 16) + '<span>' + esc(rangeName(sub, currentScope())) + '</span>' + icon('down', 14), 'range', 'text')}
      <small role="status" id="caseCount"></small>
   </div><div id="caseList"></div>`
  const draw = () => {
    caseQuery[sub] = $('caseQuery').value
    const terms = caseQuery[sub].trim().split(/\s+/).map(searchKey)
    const visible = paths.filter((path) => {
      const f = caseFiles[caseCode(path.i) + 'a'],
        other = caseFiles[f.code + 'b']
      if (caseSelection[sub] === 'weak' && !weak.includes(path)) return false
      if (caseSelection[sub] === 'pending' && db.cases[f.id]?.rounds && db.cases[other.id]?.rounds)
        return false
      if (caseSelection[sub] === 'range' && !scope.includes(path)) return false
      if (!terms[0]) return true
      const row = searchKey(
        [
          path.name,
          path.how,
          ...path.ids.map((id) => bySkill[id].name),
          ...[f, other].flatMap((file) => [
            file.title,
            file.setup,
            ...file.tasks.flatMap((q) => [q.text, q.s.name]),
          ]),
        ].join(' ')
      )
      return terms.every((x) => row.includes(x))
    })
    visible.sort((a, b) => Number(scope.includes(b)) - Number(scope.includes(a)) || a.i - b.i)
    $('caseCount').textContent = visible.length + ' 个专题'
    $('caseList').innerHTML = visible.length
      ? `<div class="case-grid">${visible.map(card).join('')}</div>`
      : caseSelection[sub] === 'range' && !scope.length
        ? blank(
            '当前进度还没覆盖完整专题',
            `学习范围为${rangeName(sub, currentScope())}。也可提前浏览全部综合题。`,
            '查看全部',
            'filterCases:reset'
          )
        : blank('没有符合条件的专题', '试试其他关键词或放宽筛选条件。', '查看全部', 'filterCases:reset')
  }
  $('caseQuery').oninput = draw
  draw()
}
handlers.filterCases = (key) => {
  if (key === 'reset') caseQuery[ss()] = ''
  caseSelection[ss()] = key === 'reset' ? 'all' : key
  caseCatalogue()
}
function caseHandout(file, r) {
  let key = false
  const order = pairOrders[r.seed]
  const prompts = file.tasks
    .map(
      (q, j) => `
   <section class="case-print-q"><h3>（${j + 1}）${esc(q.text)} <small>（${q.marks} 分${q.rounding ? '，' + esc(q.rounding) : ''}）</small></h3>
    ${!j ? choiceList(q, order) : j === 3 ? '<div class="writing-area"></div>' : `<p>___________________　${esc(q.unit)}</p>`}
    </section>`
    )
    .join('')
  const solutions = file.tasks
    .map(
      (q, j) => `
   <section class="sheet-solution">
    <h3>（${j + 1}）${esc(q.s.name)}　${q.marks} 分</h3>
    <div class="sheet-answer">${j === 0 ? 'ABC'[order.indexOf(0)] + '　' : ''}${answerText(q)}</div>
    <p>${esc(q.solution)}</p></section>`
    )
    .join('')
  const show = () => {
    paperPreview(
      '综合题 · 纸笔练习',
      subjects[file.sub] + '综合题 · ' + file.code.slice(1) + (file.alt ? 'B' : 'A'),
      `<div class="case-print"><h2>${esc(file.title)}</h2><p class="sheet-student">姓名　____________　　　　用时　________　　　　得分　______ / 12</p>
    <p>${esc(file.setup)}</p>${caseImage(file)}${prompts}
    ${key ? `<div class="sheet-answers"><h2>参考答案与评分要点</h2>${solutions}<footer>前 3 问按结果核对，第 4 问每个要点 1 分，等效推理也可计分。分值仅供本次练习使用。</footer></div>` : ''}</div>`,
      r.status === 'done'
        ? `<label class="toggle"><input type="checkbox" id="includeKey" ${key ? 'checked' : ''}>另附解析页</label>`
        : '<small>交卷并完成自评后可另附解析。</small>'
    )
    if ($('includeKey'))
      $('includeKey').onchange = (e) => {
        key = e.target.checked
        show()
        $('includeKey').focus({ preventScroll: true })
      }
  }
  show()
}
handlers.printCase = () => {
  if (liveCase) caseHandout(liveCase.file, liveCase.r)
}
pages.cases = (sub, id) => {
  const file = caseFiles[id]
  if (file?.sub === ss()) showCase(file)
  else caseCatalogue()
}
;
// case-study.js
'use strict'
function caseReview(file, r) {
  const score = caseScore(file, r),
    alone = caseScore(file, r, true),
    pairs = file.tasks.map((q, i) => ({ q, i, points: partScore(q, r) }))
  const improve = pairs.find(({ q, i, points }) => points !== q.marks || r.help & (1 << i))
  const next = caseFiles[file.code + (file.alt ? 'a' : 'b')]
  const other = db.cases[next.id]
  const reviewed = other?.rounds
    ? `另一题最高 ${other.best} 分`
    : `另一题${r.completed + 3 > today() ? '将于 ' + dayStamp(r.completed + 3) + ' 提醒' : '已到复习日'}`
  return `<section class="case-outcome surface" id="caseReport" tabindex="-1">
     <div class="case-summary"><div><small>本次得分</small><div><strong>${score}</strong> / 12</div></div>
     <div><h2>${improve ? '再看第 ' + (improve.i + 1) + ' 问 · ' + esc(improve.q.s.name) : '四问都独立完成了'}</h2>
     <p>未用提示得 ${alone} 分　·　用时 ${caseElapsed(r)}　·　最高 ${r.best} 分${reviewed ? '　·　' + reviewed : ''}</p></div></div>
     <div class="case-scores">${pairs.map(({ q, i, points }) => btn(`<span>${i + 1}　${caseSteps[i]}${r.flags & (1 << i) ? ' ' + icon('flag', 13) : ''}</span><b>${points} / ${q.marks}</b><small>${r.help & (1 << i) ? '用过提示　' : ''}${elapsed(r.times[i] / 1000)}</small>`, 'caseGo:' + i, (q.marks === points && !(r.help & (1 << i)) ? 'good' : 'lost') + (r.pos === i ? ' current' : ''), 'aria-label="回看第 ' + (i + 1) + ' 问，得 ' + points + ' 分"')).join('')}</div>
     <div class="case-end"><div><small>解题顺序</small><p>${esc(links[file.i].how)}</p></div>
       <div class="actions">${btn(icon('repeat', 16) + '重做', 'caseAgain', 'text')}${r.weak ? btn('去辨析', 'go:errors/checks/' + ss(), 'btn') : ''}${action(other?.status === 'done' ? '对照另一题' : hasCaseWork(other) ? '继续另一题' : file.alt ? '分步跟练' : '换条件再练', casePath(next))}</div></div>
    </section>`
}
function caseResponse(q, r) {
  const v = r.draft[q.key]
  return q.type === 'pick'
    ? q.ans[v] || '未选'
    : q.type === 'number'
      ? v?.trim()
        ? v.trim() + (q.unit && !v.trim().endsWith(q.unit) ? ' ' + q.unit : '')
        : '未填'
      : v?.trim() || (r.paper ? '纸上作答' : '未作答')
}
function caseMenu(file, r) {
  return file.tasks
    .map((q, i) => {
      const checked = r.checked & (1 << i),
        flagged = r.flags & (1 << i)
      const level = checked
        ? partScore(q, r) === q.marks
          ? 'good'
          : 'lost'
        : caseAnswered(q, r)
          ? 'filled'
          : ''
      const label = checked ? `${partScore(q, r)} / ${q.marks} 分` : level ? '已答' : `${q.marks} 分`
      return btn(
        `<b>${i + 1}　${caseSteps[i]}</b><small>${flagged ? icon('flag', 12) : ''}${label}</small>`,
        'caseGo:' + i,
        level + (i === r.pos ? ' current' : ''),
        `aria-label="第 ${i + 1} 问，${caseSteps[i]}，${label}${flagged ? '，已标记' : ''}" ${i === r.pos ? 'aria-current="step"' : ''}`
      )
    })
    .join('')
}
function caseBacklog(file, r) {
  if (!r.pos) return ''
  const rows = file.tasks
    .slice(0, r.pos)
    .map((q, i) => {
      const spot = r.checked & (1 << i),
        answer = caseResponse(q, r)
      return `<div><span>${i + 1}</span><p>${esc(answer)}</p>${spot && partScore(q, r) !== q.marks ? `<small>核对后　${answerText(q)}</small>` : ''}</div>`
    })
    .join('')
  return `<details class="case-recall"${r.pos >= 2 ? ' open' : ''}><summary>前面写了什么${icon('down', 15)}</summary>${rows}</details>`
}
function caseFeedback(file, r) {
  const i = r.pos,
    q = file.tasks[i],
    marks = partScore(q, r),
    full = marks === q.marks
  return `<div id="caseReply" tabindex="-1" class="${full ? 'hit' : 'revise'}">
    <div class="case-row"><b>${icon(full ? 'check' : 'pen', 17)}${full ? '这一步正确' : q.type === 'written' ? '对照评分点' : '回看这一步'}</b>
    <small>${marks} / ${q.marks} 分${r.help & (1 << i) ? '　·　用过提示' : ''}</small></div>
    ${q.type === 'number' ? `<div class="case-result">参考结果　<b>${answerText(q)}</b></div>` : ''}
    <p>${esc(q.solution)}</p></div>
    <div class="case-links">${btn(icon('book', 16) + esc(q.s.name), 'go:lesson/' + q.s.id, 'text')}${pairDoorSmall(q)}${journalButton(file.id)}</div>`
}
function pairDoorSmall(q) {
  return comparisons[q.s.id]
    ? btn('真题对读' + icon('right', 15), 'go:pairs/' + q.s.sub + '/' + q.s.id, 'text')
    : ''
}
function caseMode(file, r) {
  if (r.status === 'done') return ''
  if (r.status === 'mark')
    return `<div class="case-state"><span>${icon('pen', 17)}自评</span>作答已锁定，按第四问的 4 个得分点核对。</div>`
  const coached = r.mode === 'coach'
  const desc = coached ? '每问可以看提示，确认后再看解析。' : '四问都能改答，整题提交后再看解析。'
  const buttons = [
    ['coach', '分步练'],
    ['exam', '独立练'],
  ]
    .map(([k, label]) =>
      btn(label, 'caseMode:' + k, k === r.mode ? 'active' : '', `aria-pressed="${k === r.mode}"`)
    )
    .join('')
  const fixed = r.checked || r.help
  return `<div class="case-state">${fixed ? '<span>' + icon('book', 15) + '分步练</span>' : `<div class="segments">${buttons}</div>`}<small>${desc}</small>
   <span class="case-clock">${icon('time', 16)}<span id="caseClock">${caseElapsed(r)}</span></span></div>`
}
function caseActions(file, r) {
  const i = r.pos,
    q = file.tasks[i],
    mark = r.status === 'mark'
  if (mark)
    return `<div class="case-actions">${btn('确认自评' + icon('check', 16), 'caseConfirmMark', 'btn primary')}</div>`
  const locked = r.checked & (1 << i),
    done = r.status === 'done'
  const prev = i > 0 ? btn(icon('back', 16) + '上一问', 'caseGo:' + (i - 1), 'text muted') : ''
  const next = btn('下一问' + icon('arrow', 16), 'caseGo:' + (i + 1), 'btn')
  if (done)
    return `<div class="case-actions">${prev}${btn('查看总分', 'caseTop', 'text')}${i < 3 ? next : ''}</div>`
  if (locked) return `<div class="case-actions">${prev}${action('继续作答', 'caseNext')}</div>`
  if (r.mode === 'exam')
    return `<div class="case-actions">${prev}${i < 3 ? btn('检查交卷', 'caseSubmit', 'text') + action('下一问', 'caseGo:' + (i + 1)) : action('检查交卷', 'caseSubmit')}</div>`
  return `<div class="case-actions">${r.help & (1 << i) ? '' : btn(icon('bulb', 17) + '给点提示', 'caseClue', 'text')}${action(q.type === 'written' ? '核对得分点' : '确认答案', 'caseLock')}</div>`
}
function casePrompt(file, r) {
  const i = r.pos,
    q = file.tasks[i],
    locked = !!(r.checked & (1 << i)),
    mask = 1 << i
  const mark = r.status === 'mark'
  const editable = r.status === 'solve' && !locked
  const answer =
    q.type === 'pick'
      ? probeOptions({ options: q.ans }, pairOrders[r.seed])
      : entry({ ...r, revealed: { [q.key]: mark } }, q, locked ? { points: r.marked[q.key] || [] } : null)
  return `<div class="case-current">
    ${r.status === 'solve' ? `<div id="caseMenu" class="case-menu">${caseMenu(file, r)}</div>` : ''}
    <section class="surface case-work" id="caseQuestion" tabindex="-1">
     <div class="case-row"><b>第 ${i + 1} 问 · ${label(q)}</b>${btn(icon('sheet', 15) + '材料', 'casePeek', 'text case-peek')}
      ${editable ? btn(icon('flag', 15) + (r.flags & mask ? '已标记' : '标记'), 'caseFlag', 'text case-flag', `aria-pressed="${!!(r.flags & mask)}"`) : `<small>${q.marks} 分</small>`}
     </div>
     <h2>${esc(q.text)}</h2>
     ${!locked && r.help & mask ? `<div class="case-hint" role="status">${icon('bulb', 18)}<p>${esc(q.hint)}</p></div>` : ''}
     ${answer}
     ${q.type === 'written' && editable ? `<label class="toggle case-paper"><input type="checkbox" id="caseOnPaper" ${r.paper ? 'checked' : ''}>已在纸上或草稿区作答</label>` : ''}
     ${locked ? caseFeedback(file, r) : ''}
     ${caseActions(file, r)}
    </section>
    </div>`
}
function caseLayout(file, r) {
  return `<div class="lessontrail">${btn(icon('back', 16) + '全部综合题', 'go:cases/' + file.sub, 'text muted')}${btn(icon('sheet', 16) + '纸笔练习', 'printCase', 'text')}</div>
    <div class="case-title">${pixelArt(file.tasks[0].s.code, 43)}<div><small>${esc(links[file.i].name)}　/　${file.code.slice(1)}${file.alt ? 'B' : 'A'}</small><h1>${esc(file.title)}</h1></div></div>
    ${caseMode(file, r)}${r.status === 'done' ? caseReview(file, r) : ''}
    <div class="case-desk">
     <section class="surface case-reference" id="caseRef">
      <div class="case-row"><h2>共用材料</h2>${btn(icon('pen', 16) + '草稿纸', 'caseScratch', 'text')}</div>
      <p>${esc(file.setup)}</p>
      ${figureFrame(caseImage(file, r.pos), '放大题图并标注')}
      ${caseBacklog(file, r)}
     </section>${casePrompt(file, r)}
    </div>`
}
function focusCase(id, force = false) {
  const el = $(id)
  if (!el) return
  const box = el.getBoundingClientRect()
  el.focus({ preventScroll: true })
  if (force || box.top < 75 || box.bottom > innerHeight - 12) el.scrollIntoView({ block: 'start' })
}
function paintCase(focus = '') {
  if (!liveCase) return
  const { file, r } = liveCase,
    q = file.tasks[r.pos]
  $('app').innerHTML = caseLayout(file, r)
  function update() {
    saveCase()
    if ($('caseMenu')) $('caseMenu').innerHTML = caseMenu(file, r)
  }
  if (q.type === 'pick') {
    const group = $('caseQuestion')
    const buttons = Array.from(group.querySelectorAll('[data-forecast]'))
    const select = () =>
      buttons.forEach((b) => b.setAttribute('aria-pressed', String(+b.dataset.forecast === r.draft[q.key])))
    select()
    if (r.checked & 1) markForecast(group, { options: q.ans, key: 0 }, r.draft[q.key])
    else
      for (const button of buttons)
        button.onclick = () => {
          r.draft[q.key] = +button.dataset.forecast
          select()
          update()
        }
  } else if (!(r.checked & (1 << r.pos))) {
    wireAnswers(r, q, update)
    if ($('caseOnPaper'))
      $('caseOnPaper').onchange = (e) => {
        r.paper = e.target.checked
        update()
      }
  }
  casePlay()
  if (focus) focusCase(focus)
}
function showCase(file) {
  document.title = plainMath(file.title) + ' · 跨章综合题 · 理化岛'
  liveCase = { file, r: db.cases[file.id] || blankCase(file), at: 0 }
  paintCase()
}
function caseMove(i, focus = true) {
  if (!liveCase || ![0, 1, 2, 3].includes(i) || liveCase.r.status === 'mark') return
  casePause()
  liveCase.r.pos = i
  saveCase()
  paintCase(focus ? 'caseQuestion' : '')
}
handlers.caseGo = (k) => caseMove(+k)
handlers.caseNext = () => {
  const r = liveCase.r
  for (let step = 1; step <= 4; step++) {
    const j = (r.pos + step) % 4
    if (!(r.checked & (1 << j))) return caseMove(j)
  }
}
handlers.caseTop = () => focusCase('caseReport', true)
handlers.caseMode = (k) => {
  const { r } = liveCase
  if (r.status !== 'solve' || r.checked || r.help || k === r.mode) return
  r.mode = k
  saveCase()
  paintCase()
}
handlers.caseFlag = () => {
  const { r } = liveCase
  r.flags ^= 1 << r.pos
  saveCase()
  paintCase()
  document.querySelector('.case-flag')?.focus({ preventScroll: true })
}
handlers.caseClue = () => {
  const { r } = liveCase
  if (r.mode !== 'coach' || r.status !== 'solve') return
  r.help |= 1 << r.pos
  saveCase()
  paintCase('caseQuestion')
}
handlers.casePeek = () => {
  if (!liveCase) return
  const { file, r } = liveCase
  pop(
    '共用材料',
    `<section class="case-reference case-peek-ref"><p>${esc(file.setup)}</p>${figureFrame(caseImage(file, r.pos), '放大题图')}${caseBacklog(file, r)}<div class="case-actions">${btn('草稿纸', 'caseScratch', 'text')}${btn('返回本问', 'close', 'btn primary')}</div></section>`
  )
}
handlers.caseScratch = () => showDrawing(document.querySelector('#caseRef .artboard svg'), 'grid')
handlers.caseLock = () => {
  const { file, r } = liveCase,
    q = file.tasks[r.pos]
  if (r.mode !== 'coach' || r.status !== 'solve' || r.checked & (1 << r.pos)) return
  if (q.type === 'number' && r.draft[q.key]?.trim() && !numberMessage(q, true)) {
    $('answer').focus()
    return
  }
  if (!caseAnswered(q, r)) {
    pop(
      '还没写下答案',
      `<p>${q.type === 'written' ? '如果已在纸上推导，勾选「已在纸上或草稿区作答」后按步骤自评。' : '可以先看提示，或把这一步留到最后再做。'}</p><div class="actions">${btn('跳过并看解析', 'caseSkip', 'btn')}${action('继续作答', 'close')}</div>`
    )
    return
  }
  casePause()
  if (r.pos === 3) r.status = 'mark'
  else caseLock(file, r, r.pos)
  saveCase()
  paintCase(r.status === 'done' ? 'caseReport' : r.status === 'mark' ? 'caseQuestion' : 'caseReply')
}
handlers.caseSkip = () => {
  const { file, r } = liveCase
  if (r.status !== 'solve' || r.mode !== 'coach' || r.checked & (1 << r.pos)) return
  closePop()
  casePause()
  caseLock(file, r, r.pos)
  saveCase()
  paintCase(r.status === 'done' ? 'caseReport' : 'caseReply')
}
handlers.caseSubmit = () => {
  const { file, r } = liveCase
  if (r.status !== 'solve' || r.mode !== 'exam') return
  const invalid = file.tasks.findIndex(
    (q) => q.type === 'number' && r.draft[q.key]?.trim() && !caseAnswered(q, r)
  )
  if (invalid !== -1) {
    caseMove(invalid)
    numberMessage(file.tasks[invalid], true)
    $('answer').focus()
    return
  }
  const missing = file.tasks.filter((q) => !caseAnswered(q, r))
  pop(
    '检查四问',
    `<p>${missing.length ? '还有 ' + missing.length + ' 问未作答，空白按零分计。' : '四问均已作答。'}确认后锁定答案，第四问按得分点自评。</p>
    <div class="case-prefinal">${file.tasks.map((q, j) => btn(`<span>${j + 1}</span><span>${esc(caseResponse(q, r))}</span>${r.flags & (1 << j) ? icon('flag', 16) : ''}${icon('right', 16)}`, 'caseEdit:' + j, 'case-line')).join('')}</div>
   <div class="actions">${btn('返回修改', 'close', 'text')}${action('确认交卷', 'caseFinish')}</div>`
  )
}
handlers.caseEdit = (i) => {
  closePop()
  caseMove(+i)
}
handlers.caseFinish = () => {
  const { file, r } = liveCase
  if (r.status !== 'solve' || r.mode !== 'exam') return
  casePause()
  closePop()
  for (let i = 0; i < 3; i++) caseLock(file, r, i)
  r.pos = 3
  if (caseAnswered(file.tasks[3], r)) r.status = 'mark'
  else caseLock(file, r, 3)
  saveCase()
  paintCase(r.status === 'mark' ? 'caseQuestion' : 'caseReport')
}
handlers.caseConfirmMark = () => {
  const { file, r } = liveCase
  if (r.status !== 'mark') return
  if (!r.marked[file.tasks[3].key]?.length) {
    pop(
      '第四问计 0 分',
      `<p>还没有勾选要点。等价推导同样可以计分。</p><div class="actions">${btn('再核对一下', 'close', 'text')}${action('确认 0 分', 'caseSaveMark')}</div>`
    )
    return
  }
  handlers.caseSaveMark()
}
handlers.caseSaveMark = () => {
  const { file, r } = liveCase
  if (r.status !== 'mark') return
  closePop()
  r.status = 'solve'
  caseLock(file, r, 3)
  saveCase()
  paintCase(r.status === 'done' ? 'caseReport' : 'caseReply')
}
handlers.caseAgain = () => {
  pop(
    '重做这道综合题',
    `<p>本次作答和草稿会被替换。保留最高分、完成次数、笔记和待订正项。</p><div class="actions">${btn('返回复盘', 'close', 'text')}${btn('分步练', 'resetCase:coach', 'btn')}${action('独立练', 'resetCase:exam')}</div>`
  )
}
handlers.resetCase = (mode) => {
  if (!liveCase || liveCase.r.status !== 'done') return
  closePop()
  const { file, r } = liveCase
  liveCase.r = blankCase(file, r)
  liveCase.r.mode = mode
  saveCase()
  paintCase()
  window.scrollTo(0, 0)
}
document.addEventListener('keydown', (e) => {
  if (
    !liveCase ||
    $('modal').open ||
    e.repeat ||
    e.isComposing ||
    e.metaKey ||
    e.ctrlKey ||
    e.altKey ||
    e.shiftKey
  )
    return
  const { r } = liveCase
  if (r.status !== 'solve' || r.checked & (1 << r.pos)) return
  if (e.target === $('answer') && e.target.tagName === 'INPUT' && e.key === 'Enter') {
    e.preventDefault()
    if (r.mode === 'coach') handlers.caseLock()
    else if (numberMessage(liveCase.file.tasks[r.pos], true)) caseMove(r.pos + 1)
    return
  }
  if (e.target.closest('input,textarea,select,a,summary')) return
  const k = e.key.toUpperCase()
  if (!r.pos && /^[ABC123]$/.test(k)) {
    e.preventDefault()
    const i = 'ABC'.includes(k) ? 'ABC'.indexOf(k) : Number(k) - 1
    $('caseQuestion').querySelectorAll('[data-forecast]')[i].click()
  }
})
;
// worksheets.js
'use strict'
// One stable order per worksheet. Re-opening the key can never reshuffle the letters.
function choiceList(q, order) {
  if (q.type !== 'pick') return ''
  return `<ol class="sheet-options" type="A">${order.map((i) => `<li>${esc(q.ans[i])}</li>`).join('')}</ol>`
}
function sheetOrder(q, r) {
  if (q.type !== 'pick') return []
  const choices = r?.order?.[q.key]
  if (
    Array.isArray(choices) &&
    choices.length === q.ans.length &&
    new Set(choices).size === choices.length &&
    choices.every((n) => Number.isInteger(n) && q.ans[n] !== undefined)
  )
    return choices
  const indices = q.ans.map((_, j) => j)
  if (!r) return shuffle(indices)
  // Earlier releases stored the answer text but no permutation. Rebuild a stable order for that report.
  let seed = r.date % 2147483647
  for (const c of q.key) seed = (seed * 31 + c.charCodeAt(0)) % 2147483647
  for (let i = indices.length - 1; i > 0; i--) {
    seed = (seed * 48271) % 2147483647
    const j = Math.abs(seed) % (i + 1)
    ;[indices[i], indices[j]] = [indices[j], indices[i]]
  }
  return indices
}
function worksheet(questions, title, includeAnswers = false, r = null) {
  const list = questions.filter(Boolean).map((q, i) => ({ q, n: i + 1, order: sheetOrder(q, r) }))
  if (!list.length) {
    toast('先选择题目。')
    return
  }
  const problems = list
    .map(
      ({ q, n, order }) => `<section class="sheet-item" data-number="${n}">
   <h3><b>${n}.</b> ${esc(q.text)}</h3>
   ${diagram(q)}
   ${q.type === 'pick' ? choiceList(q, order) : q.type === 'number' ? `<p class="number-gap">结果　________________　${esc(q.unit)}</p>` : '<div class="writing-area"></div>'}
   </section>`
    )
    .join('')
  const solutions = list
    .map(
      ({ q, n, order }) => `<section class="sheet-solution">
     <h3>${n}.　${esc(q.s.name)}</h3>
     <div class="sheet-answer">${q.type === 'pick' ? 'ABCD'[order.indexOf(0)] + '　' : ''}${answerText(q)}</div>
     <p>${esc(q.solution)}</p>
     <small>再检查　${esc(q.s.trap)}</small></section>`
    )
    .join('')
  const topic = subjects[ss()] + ' · ' + list.length + ' 题'
  function preview() {
    paperPreview(
      '纸笔练习',
      topic,
      `
      <h2>${esc(title)}</h2><p class="sheet-student">姓名　__________　　　　用时　__________　　　　独立完成　__________ 题</p>
      ${problems}
      ${includeAnswers ? `<div class="sheet-answers"><h2>参考答案与解析</h2>${solutions}</div>` : ''}`,
      `<label class="toggle"><input type="checkbox" id="includeKey" ${includeAnswers ? 'checked' : ''}>另附解析页</label>`
    )
    $('includeKey').onchange = (e) => {
      includeAnswers = e.target.checked
      preview()
      $('includeKey').focus({ preventScroll: true })
    }
  }
  preview()
}
handlers.printReport = (date, subset) => {
  const r = db.reports.find((x) => x.date == date && x.sub === ss())
  if (!r) return
  const selected =
    subset === 'gaps'
      ? reportGaps(r)
      : r.keys.filter((k) =>
          subset === 'marked' ? r.flags?.includes(k) : subset !== 'weak' || !reportGood(r.results[k])
        )
  if (subset === 'duration') selected.sort((a, b) => r.results[b].time - r.results[a].time)
  const suffix = { gaps: ' · 待补练', weak: ' · 订正练习', marked: ' · 标记题' }
  worksheet(
    selected.map((k) => questions[k]),
    r.name + (suffix[subset] || ''),
    false,
    r
  )
}
