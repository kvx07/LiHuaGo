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
