'use strict'
// Original diagrams for the curriculum items. Only givens and reference axes are marked.
function drawPhysics(q) {
  const K = q?.key || ''
  if (!/^P\d\d-\d+_[0-4]$/.test(K)) return ''
  const ink = '#1b3536',
    sea = '#106a60',
    fire = '#c45933',
    guide = '#718d89',
    pale = '#e4f3ee',
    sand = '#fbece2',
    white = '#fff'
  const pic = (title, body, h = 154) =>
    '<div class="physics-fig" style="max-width:480px;width:100%;margin:14px auto;background:#fff;border:1px solid #dbe8e4;border-radius:10px;overflow:hidden"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 340 ' +
    h +
    '" role="img" aria-label="' +
    title +
    '" style="display:block;width:100%;height:auto;font:14px system-ui,sans-serif">' +
    body +
    '</svg></div>'
  const line = (x, y, u, v, c = ink, w = 1.8, d = '') =>
    '<line x1="' +
    x +
    '" y1="' +
    y +
    '" x2="' +
    u +
    '" y2="' +
    v +
    '" stroke="' +
    c +
    '" stroke-width="' +
    w +
    '" stroke-linecap="round" stroke-dasharray="' +
    d +
    '"/>'
  const dot = (x, y, r = 3, c = sea, border = c) =>
    '<circle cx="' +
    x +
    '" cy="' +
    y +
    '" r="' +
    r +
    '" fill="' +
    c +
    '" stroke="' +
    border +
    '" stroke-width="1.5"/>'
  const txt = (x, y, s, c = ink, size = 14, anchor = 'middle') =>
    '<text x="' +
    x +
    '" y="' +
    y +
    '" fill="' +
    c +
    '" font-size="' +
    size +
    '" text-anchor="' +
    anchor +
    '">' +
    s +
    '</text>'
  const path = (d, c = ink, w = 1.8, fill = 'none', dash = 'none') =>
    '<path d="' +
    d +
    '" stroke="' +
    c +
    '" stroke-width="' +
    w +
    '" fill="' +
    fill +
    '" stroke-dasharray="' +
    dash +
    '" stroke-linecap="round" stroke-linejoin="round"/>'
  const box = (x, y, w, h, c = pale, b = ink, r = 2) =>
    '<rect x="' +
    x +
    '" y="' +
    y +
    '" width="' +
    w +
    '" height="' +
    h +
    '" rx="' +
    r +
    '" fill="' +
    c +
    '" stroke="' +
    b +
    '" stroke-width="1.6"/>'
  const arr = (x, y, u, v, c = fire) =>
    line(x, y, u, v, c, 2.1) +
    '<path transform="translate(' +
    u +
    ' ' +
    v +
    ') rotate(' +
    (Math.atan2(v - y, u - x) * 180) / Math.PI +
    ')" fill="' +
    c +
    '" d="M0 0L-8 -4V4Z"/>'
  const dash = (x, y, u, v, c = guide) => line(x, y, u, v, c, 1.2, '4 4')
  const rep = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join('')
  const dim = (x, y, u, s) =>
    line(x, y, u, y, guide, 1.2) +
    line(x, y - 4, x, y + 4, guide) +
    line(u, y - 4, u, y + 4, guide) +
    txt((x + u) / 2, y + 18, s, ink, 13)
  const ht = (x, y, v, s, a = 1) =>
    line(x, y, x, v, guide, 1.2) +
    line(x - 4, y, x + 4, y, guide) +
    line(x - 4, v, x + 4, v, guide) +
    txt(x + 7 * a, (y + v) / 2 + 5, s, ink, 13, a === 1 ? 'start' : 'end')
  const floor = (y, x = 16, u = 324) =>
    line(x, y, u, y, ink, 2.4) +
    rep(Math.floor((u - x) / 12), (i) => line(x + 9 + 12 * i, y + 2, x + 4 + 12 * i, y + 8, guide, 1))
  const labelbox = (x, y, w, h, t, c = sand) => box(x, y, w, h, c) + txt(x + w / 2, y + h / 2 + 5, t, ink, 13)
  const car = (x, y, t, c = pale, w = 60) =>
    labelbox(x - w / 2, y - 35, w, 25, t, c) +
    dot(x - w / 4, y - 5, 5, white, ink) +
    dot(x + w / 4, y - 5, 5, white, ink)
  const ball = (x, y, r = 7, c = sand) => dot(x, y, r, c, ink)
  const veloc = (x, y, u, t, c = fire) => arr(x, y, u, y, c) + txt((x + u) / 2, y - 8, t, c, 13)
  const zig = (x, y, h) =>
    path(
      'M' +
        x +
        ' ' +
        y +
        'v5' +
        rep(14, (i) => 'l' + (i ? (i % 2 ? -14 : 14) : 7) + ' ' + (h - 11) / 14) +
        'l7 1v5',
      sea,
      1.8
    )
  const coil = (x, y, w) =>
    '<g transform="translate(' + x + ' ' + y + ') rotate(-90)">' + zig(0, 0, w) + '</g>'
  const figCar = (v1, v2, d, t1, t2) =>
    pic(
      '后车与前车的初始位置',
      floor(99) +
        car(59, 99, '后车', sand) +
        car(247, 99, '前车') +
        veloc(59, 49, 131, v1) +
        veloc(247, 49, 315, v2, sea) +
        dim(89, 114, 217, d) +
        txt(75, 17, t1, guide, 12) +
        txt(253, 17, t2, guide, 12),
      143
    )
  function belt(v, b, len, dir = 1, extra = '') {
    const x = dir > 0 ? 56 : 281
    return pic(
      '水平传送带与物体的初始状态',
      box(17, 75, 306, 34, pale, ink, 17) +
        dot(34, 92, 11, white, sea) +
        dot(306, 92, 11, white, sea) +
        rep(11, (i) => line(54 + 23 * i, 83, 62 + 23 * i, 101, guide, 1.4)) +
        labelbox(x - 24, 43, 48, 32, extra || '物块') +
        (v ? veloc(x, 33, x + dir * 80, v) : '') +
        veloc(165, 65, 250, b, sea) +
        (len ? dim(34, 121, 306, len) : ''),
      len ? 151 : 122
    )
  }
  function plank(a, b, top, bottom, side = 1, label = '光滑地面') {
    const x = side > 0 ? 83 : 242
    return pic(
      '物块和木板的相对位置',
      floor(119) +
        labelbox(42, 91, 244, 28, b, pale) +
        labelbox(x - 27, 58, 54, 33, a) +
        (top ? veloc(x, 43, x + side * 74, top) : '') +
        (bottom
          ? bottom === '←F'
            ? veloc(42, 106, 5, 'F', sea)
            : bottom[0] === '←'
              ? veloc(105, 113, 46, bottom.slice(1), sea)
              : veloc(283, 106, 326, bottom, sea)
          : '') +
        txt(166, 145, label, guide, 13)
    )
  }
  function twoGate(s, t, u) {
    return pic(
      '两个光电门与挡光片',
      floor(104) +
        car(60, 104, '小车') +
        box(54, 38, 9, 31, sea) +
        arr(71, 52, 106, 52) +
        rep(
          2,
          (i) =>
            box(128 + 148 * i, 49, 8, 54, pale) +
            box(120 + 148 * i, 40, 24, 11, sand) +
            txt(132 + 148 * i, 30, [t, u][i], sea, 13)
        ) +
        dim(132, 121, 280, s)
    )
  }
  function graph(title, xlabel, ylabel, X, Y, points, join = true) {
    const X0 = 51,
      X1 = 302,
      Y0 = 132,
      Y1 = 31
    const x = (v) => X0 + ((v - X[0]) / (X[1] - X[0])) * (X1 - X0),
      y = (v) => Y0 - ((v - Y[0]) / (Y[1] - Y[0])) * (Y0 - Y1)
    let s =
      arr(X0, 139, X0, 16, ink) +
      arr(X0 - 6, Y0, 324, Y0, ink) +
      txt(61, 16, ylabel, sea, 13, 'start') +
      txt(326, 170, xlabel, sea, 13, 'end')
    const xs = new Set([X[0]]),
      ys = new Set([Y[0]])
    for (const [a, b] of points) {
      xs.add(a)
      ys.add(b)
      s += dash(x(a), Y0, x(a), y(b)) + dash(X0, y(b), x(a), y(b))
    }
    for (const a of xs) s += txt(x(a), 149, a, guide, 12)
    for (const b of ys) if (b !== Y[0] || b !== X[0]) s += txt(44, y(b) + 4, b, guide, 12, 'end')
    if (join) s += path(points.map(([a, b], i) => (i ? 'L' : 'M') + x(a) + ' ' + y(b)).join(' '), sea, 2.3)
    return pic(title, s + points.map(([a, b]) => dot(x(a), y(b), 3.7, fire)).join(''), 177)
  }
  switch (K) {
    case 'P01-1_1':
      return pic(
        '东为正方向，快递车先东行后西行',
        arr(20, 100, 323, 100, ink) +
          txt(317, 92, '东') +
          arr(37, 36, 285, 36) +
          arr(285, 66, 143, 66, sea) +
          [
            [37, '−12'],
            [108, 0],
            [143, 6],
            [285, 30],
          ]
            .map(([x, t]) => dash(x, 74, x, 100) + txt(x, 120, t))
            .join('') +
          txt(321, 120, 'm', guide),
        132
      )
    case 'P01-1_2':
      return pic(
        '快车头与慢车尾对齐的初始时刻',
        line(15, 61, 324, 61) +
          line(15, 126, 324, 126) +
          car(97, 126, '160 m', sand, 144) +
          car(223, 61, '120 m', pale, 108) +
          dash(169, 20, 169, 136) +
          veloc(228, 107, 307, '30 m/s') +
          veloc(62, 46, 134, '20 m/s', sea),
        144
      )
    case 'P01-1_3':
      return pic(
        '车头刚到达站台西端',
        car(79, 68, '120 m', sand, 122) +
          floor(68) +
          labelbox(140, 80, 173, 23, '站台', pale) +
          dash(140, 18, 140, 103) +
          veloc(153, 43, 217, 'v') +
          txt(140, 125, '西端') +
          txt(313, 125, '东端'),
        136
      )
    case 'P01-1_4':
      return pic(
        '步道向东，旅客相对步道往返',
        box(30, 81, 279, 20, pale, ink, 9) +
          veloc(63, 74, 128, '1 m/s', sea) +
          veloc(50, 33, 147, '去 2 m/s') +
          veloc(290, 33, 197, '返 2 m/s') +
          dim(30, 113, 309, '36 m') +
          txt(43, 131, '西') +
          txt(297, 131, '东'),
        143
      )
    case 'P01-2_1':
      return pic(
        '小球碰墙前后',
        box(264, 18, 16, 108, pale) +
          ball(225, 44) +
          ball(225, 96) +
          veloc(102, 44, 212, '+8 m/s') +
          veloc(212, 96, 102, '−6 m/s', sea) +
          txt(299, 77, '墙'),
        135
      )
    case 'P01-2_2':
    case 'P02-1_1':
    case 'P02-1_4': {
      const [u, a, b, c, e] = {
        'P01-2_2': [133, '0 s', '0.2 s', '0.4 s', ['0.12 m', '0.20 m']],
        'P02-1_1': [128, '0 s', '0.2 s', '0.4 s', ['10 cm', '18 cm']],
        'P02-1_4': [100, 'A', 'B', 'C', ['1 m · 1 s', '3 m · 1.5 s']],
      }[K]
      return pic(
        '直线运动三次取样',
        box(21, 49, 298, 24, '#fff8e8', guide) +
          [35, u, 305].map((x, i) => dot(x, 61, 4) + txt(x, 35, [a, b, c][i])).join('') +
          dim(35, 87, u, e[0]) +
          dim(u, 87, 305, e[1]),
        119
      )
    }
    case 'P02-1_0':
      return pic(
        '纸带上两个计数点和四个原始点',
        box(18, 47, 304, 34, '#fff8e8', guide) +
          rep(6, (i) => dot(36 + 53 * i, 64, i === 0 || i === 5 ? 5 : 2.6, i === 0 || i === 5 ? fire : sea)) +
          txt(36, 32, 'A') +
          txt(301, 32, 'B') +
          txt(170, 107, '50 Hz', guide),
        119
      )
    case 'P02-1_2':
      return twoGate('1.2 m', '0.010 s', '0.005 s')
    case 'P02-2_1':
      return pic(
        '反应和制动两个阶段的时间顺序',
        arr(25, 77, 319, 77, ink) +
          [38, 123, 287].map((x, i) => dot(x, 77, 4) + txt(x, 106, ['发现', '制动', '停车'][i])).join('') +
          txt(78, 48, '0.5 s') +
          txt(211, 48, '匀减速', fire) +
          txt(170, 20, '时间顺序示意', guide, 12),
        121
      )
    case 'P02-2_2':
      return figCar('22 m/s', '12 m/s', '32 m', '匀减速', '匀速')
    case 'P02-2_3':
      return figCar('20 m/s', '12 m/s', '25 m', '1 s 后制动', '立即制动')
    case 'P02-2_4':
      return pic(
        '甲从静止起跑，乙在前面同向匀速跑',
        floor(82) +
          ball(63, 74) +
          ball(211, 74) +
          veloc(210, 48, 286, '6 m/s', sea) +
          txt(63, 50, '甲 · 静止') +
          txt(253, 77, '乙') +
          dim(63, 100, 211, '8 m'),
        132
      )
    case 'P02-3_1':
      return pic(
        '下落最后一秒的已知高度',
        floor(137) +
          ball(144, 18) +
          dash(86, 76, 205, 76) +
          arr(144, 45, 144, 121) +
          ht(210, 76, 137, '25 m') +
          txt(68, 109, '最后 1 s')
      )
    case 'P02-3_2':
      return pic(
        '气球向上，沙袋刚释放',
        floor(137) +
          ball(129, 35, 21) +
          path('M115 51L124 70H134L143 51') +
          box(120, 70, 18, 11, sand) +
          arr(172, 57, 172, 13) +
          txt(201, 39, '5 m/s', fire) +
          ht(210, 81, 137, '30 m')
      )
    case 'P02-3_3':
      return pic(
        '甲乙从同一高度先后释放',
        floor(36, 18, 74) +
          floor(36, 210, 322) +
          line(74, 36, 74, 145) +
          line(210, 36, 210, 145) +
          ball(106, 36) +
          ball(173, 36) +
          txt(104, 19, '甲') +
          txt(173, 19, '乙') +
          arr(173, 56, 173, 90) +
          dash(74, 133, 210, 133) +
          ht(235, 36, 133, '45 m') +
          txt(142, 126, '相遇高度', sea, 12)
      )
    case 'P02-3_4':
      return pic(
        '同一窗沿的两次通过方向',
        floor(137) +
          box(203, 25, 84, 57, pale) +
          line(192, 82, 302, 82) +
          line(245, 25, 245, 82) +
          dash(60, 82, 192, 82) +
          arr(93, 106, 93, 55) +
          arr(153, 55, 153, 106, sea) +
          ht(228, 82, 137, '15 m') +
          txt(121, 29, '相隔 2 s')
      )
    case 'P03-1_0':
    case 'P03-2_1':
      return pic(
        '木箱静止在水平面上',
        floor(96) + labelbox(109, 48, 80, 48, '木箱') + (K === 'P03-2_1' ? veloc(189, 72, 275, '12 N') : ''),
        114
      )
    case 'P03-1_1':
      return pic(
        '同一轻弹簧在两种状态下的长度',
        box(44, 16, 11, 118, pale) +
          coil(55, 42, 150) +
          coil(55, 100, 180) +
          txt(130, 24, '原长 15 cm') +
          txt(144, 128, '拉长至 18 cm') +
          veloc(235, 100, 302, '6 N') +
          dash(205, 51, 205, 88),
        143
      )
    case 'P03-1_2':
      return pic(
        '不同砝码下的弹簧总长度',
        floor(15, 45, 288) +
          zig(96, 15, 75) +
          zig(230, 15, 100) +
          labelbox(75, 90, 42, 21, '1 N') +
          labelbox(209, 115, 42, 21, '3 N') +
          ht(118, 15, 90, '12 cm') +
          ht(250, 15, 115, '16 cm'),
        147
      )
    case 'P03-1_3':
      return pic(
        '从弹簧原长开始提升上端的初态',
        floor(137) +
          labelbox(120, 102, 70, 35, '2 kg') +
          zig(155, 42, 60) +
          line(134, 42, 176, 42) +
          arr(203, 42, 203, 10) +
          txt(241, 31, '8 cm', fire) +
          txt(240, 81, '400 N/m', sea)
      )
    case 'P03-1_4':
      return pic(
        '两轻弹簧竖直串联',
        floor(15, 90, 221) +
          zig(155, 15, 49) +
          zig(155, 64, 49) +
          dot(155, 64, 2.6) +
          labelbox(128, 113, 54, 25, '重物') +
          txt(218, 47, '100 N/m') +
          txt(218, 91, '200 N/m')
      )
    case 'P03-2_0':
      return belt('较慢', '较快')
    case 'P03-2_2':
    case 'P08-1_1': {
      const a = K === 'P03-2_2',
        x = a ? 251 : 214,
        y = a ? 35 : 14
      return pic(
        '用斜向上的力拉动木箱',
        floor(122) +
          labelbox(91, 80, 85, 42, a ? '重 50 N' : '木箱') +
          dash(176, 90, 293, 90) +
          arr(176, 90, x, y) +
          txt(x + 29, y + 6, a ? '20 N' : '50 N', fire) +
          txt(216, 81, a ? 'θ' : '60°') +
          (a ? '' : veloc(54, 64, 119, '2 m/s', sea)),
        141
      )
    }
    case 'P03-2_4':
      return pic(
        '两块竖直夹板对称夹书',
        box(116, 20, 17, 109, pale) +
          box(207, 20, 17, 109, pale) +
          labelbox(133, 33, 74, 84, '书 12 N') +
          arr(47, 76, 116, 76) +
          arr(293, 76, 224, 76),
        142
      )
    case 'P03-3_1':
      return pic(
        '两根轻绳对称悬挂灯具',
        floor(17, 31, 309) +
          path('M66 17L170 77L274 17') +
          dash(170, 17, 170, 77) +
          txt(192, 56, '60°', sea) +
          line(170, 77, 170, 96) +
          path('M149 96H191L202 120H138Z', ink, 1.8, sand) +
          txt(170, 141, '60 N')
      )
    case 'P03-3_2':
      return pic(
        '测力计沿互相垂直的两条细绳拉结点',
        path('M29 73H151', sea, 4) +
          dot(151, 73, 4) +
          arr(151, 73, 196, 13) +
          arr(151, 73, 231, 133) +
          path('M160 61L172 70L163 82', guide, 1.3) +
          txt(217, 23, '3 N') +
          txt(258, 118, '4 N') +
          txt(87, 96, '橡皮条', sea),
        151
      )
    case 'P03-3_3':
      return pic(
        '水平向右拉动悬球',
        floor(15, 54, 208) +
          dash(110, 15, 110, 129) +
          line(110, 15, 218, 96) +
          ball(218, 96, 11) +
          txt(126, 61, 'θ', sea) +
          veloc(229, 96, 307, 'F') +
          txt(218, 128, '重 12 N'),
        144
      )
    case 'P04-1_1':
      return pic(
        '小车受到两个相反的拉力',
        floor(105) +
          car(169, 105, '2 kg') +
          veloc(139, 82, 44, '9 N') +
          veloc(199, 82, 251, '3 N') +
          veloc(166, 43, 246, 'v', sea),
        126
      )
    case 'P04-1_2':
      return graph(
        '测得的两组力与加速度',
        'F / N',
        'a / (m/s²)',
        [0, 3.2],
        [0, 5.4],
        [
          [1, 1],
          [3, 5],
        ],
        false
      )
    case 'P04-1_4':
      return pic(
        '同一小车两次拉力方向不同',
        car(148, 69, '2 kg') +
          car(148, 141, '2 kg') +
          veloc(179, 48, 251, 'F') +
          veloc(117, 120, 45, 'F') +
          veloc(49, 48, 103, 'v', sea) +
          veloc(197, 120, 251, 'v', sea) +
          floor(69) +
          floor(141),
        158
      )
    case 'P04-2_1':
      return pic(
        '水平面上相靠的甲乙两箱',
        floor(105) +
          labelbox(129, 55, 71, 50, '甲 2 kg') +
          labelbox(200, 55, 74, 50, '乙 3 kg', pale) +
          veloc(42, 78, 129, '15 N'),
        125
      )
    case 'P04-2_2':
      return pic(
        '相连的甲乙两球，上拉甲球',
        ball(152, 64, 15) +
          ball(152, 128, 15, pale) +
          line(152, 79, 152, 113) +
          arr(152, 49, 152, 11) +
          txt(194, 33, '60 N', fire) +
          txt(208, 69, '甲 2 kg') +
          txt(208, 133, '乙 3 kg')
      )
    case 'P04-2_4':
      return pic(
        '电梯中叠放的两箱',
        path('M73 20V140H267V20') +
          labelbox(98, 118, 144, 22, '传感器 65 N', pale) +
          labelbox(117, 74, 106, 44, '大箱 2 kg') +
          labelbox(137, 37, 66, 37, '3 kg')
      )
    case 'P04-3_0':
      return belt('较快', '较慢')
    case 'P04-3_1':
      return belt('', '4 m/s', '', 1, 'v₀ = 0')
    case 'P04-3_2':
      return belt('2 m/s', '6 m/s', '9 m')
    case 'P04-3_4':
      return belt('8 m/s', '4 m/s', '带长待求')
    case 'P04-4_0':
      return plank('块', '板', '', 'F')
    case 'P04-4_1':
      return plank('1 kg', '3 kg', '', 'F')
    case 'P04-4_2':
      return plank('1 kg', '3 kg', '8 N', '')
    case 'P04-4_3':
      return plank('1 kg', '3 kg', '4 m/s', '', 1, '板初始静止')
    case 'P04-4_4':
      return plank('1 kg', '2 kg', '共同速度', '←F', 1)
    case 'P08-4_0':
      return belt('', '带速 v', '', 1, '静止')
    case 'P08-4_1':
      return plank('小块', '木板', '位移 6 m', '2 m', 1, '两者均向右运动')
    case 'P08-4_2':
      return belt('', '4 m/s', '', 1, '2 kg')
    case 'P08-4_3':
      return belt('6 m/s', '2 m/s', '', -1, '1 kg')
    case 'P08-4_4':
      return plank('1 kg', '2 kg', '6 m/s', '', 1, '板初始静止')
  }
  function river(depth, speed, layer = false) {
    const top = layer ? 94 : 130
    let g =
      box(20, 27, 298, 103, '#edf8f5', guide) +
      ht(56, 27, 130, depth) +
      txt(305, 20, '对岸', guide, 13) +
      txt(305, 147, '此岸', guide, 13)
    if (layer)
      g +=
        dash(20, 94, 317, 94) +
        veloc(214, 122, 251, '1 m/s', sea) +
        ht(305, 94, 130, '40 m', -1) +
        arr(137, 118, 137, 59)
    g += veloc(191, (top + 28) / 2, 274, speed, sea) + dot(137, 124, 5, fire) + txt(137, 148, '出发')
    return pic('河流速度和出发位置', g, 159)
  }
  function projectile(x, y, vx, vy, h, ext = '') {
    const launchY = h ? 90 : 125
    let g =
      floor(133) +
      ball(x, launchY) +
      (h ? box(18, launchY + 8, x - 18, 133 - launchY - 8, pale) + ht(x + 4, launchY + 8, 133, h) : '')
    g +=
      arr(x + 10, launchY, x + 83, launchY) +
      arr(x, launchY - 10, x, launchY - 78, sea) +
      txt(x + 95, launchY - 7, vx, fire) +
      txt(x - 13, launchY - 56, vy, sea, 13, 'end')
    return pic('抛出点与初速度分量', g + ext)
  }
  function loop(t, v = '') {
    return pic(
      '竖直圆周位置示意',
      dot(160, 79, 58, 'none', guide) +
        dot(160, 79, 3) +
        line(160, 79, 160, 137) +
        ball(160, 137) +
        txt(130, 104, t) +
        txt(219, 24, '最高点', guide, 12) +
        txt(220, 141, '最低点', guide, 12) +
        (v ? veloc(175, 126, 253, v) : ''),
      158
    )
  }
  function orbit(label = 'R', caption = 'h = R') {
    return pic(
      '行星表面与卫星轨道',
      dot(166, 83, 68, 'none', guide) +
        dot(166, 83, 34, pale, sea) +
        dot(166, 83, 3, ink) +
        line(166, 83, 234, 83) +
        dot(234, 83, 6, fire) +
        txt(181, 75, label) +
        txt(266, 105, caption, sea) +
        dash(201, 83, 221, 103) +
        txt(166, 106, '行星', sea, 12),
      165
    )
  }
  function arcTrack(r) {
    return pic(
      '小球沿光滑半圆内侧由最低点运动至最高点',
      path('M169 134A55 55 0 0 0 169 24', ink, 3) +
        dot(169, 79, 3) +
        dash(169, 79, 224, 79) +
        txt(200, 71, r, sea, 13) +
        ball(169, 126) +
        veloc(179, 122, 264, '初速度') +
        txt(124, 136, '最低点', guide) +
        txt(124, 30, '最高点', guide)
    )
  }
  switch (K) {
    case 'P05-1_0':
      return river('河宽', '水流')
    case 'P05-1_1':
      return river('80 m', '3 m/s')
    case 'P05-1_2':
      return river('120 m', '3 m/s', true)
    case 'P05-1_3':
      return river('24 m', '5 m/s')
    case 'P05-1_4':
      return pic(
        '无人机目标在正北，风向东',
        dash(133, 26, 133, 121) +
          dot(133, 121, 5) +
          dot(133, 26, 5, fire) +
          txt(133, 145, '出发') +
          txt(173, 29, '目标') +
          ht(99, 26, 121, '160 m', -1) +
          veloc(191, 91, 282, '向东 6 m/s', sea) +
          arr(293, 60, 293, 18, ink) +
          txt(309, 33, '北')
      )
    case 'P05-2_0':
      return pic(
        '甲乙在同一高度同时出发',
        floor(137) +
          dash(52, 42, 271, 42) +
          ball(77, 42) +
          ball(253, 42) +
          veloc(87, 42, 151, 'v₀') +
          txt(77, 70, '甲') +
          txt(253, 70, '乙 · 静止')
      )
    case 'P05-2_1':
      return pic(
        '补给箱由平台水平飞出',
        floor(137) +
          box(22, 48, 89, 89, pale) +
          box(83, 23, 28, 25, sand) +
          veloc(117, 35, 209, '6 m/s') +
          ht(139, 48, 137, '20 m')
      )
    case 'P05-2_4':
      return pic(
        '释放补给包时的无人机与地面小车',
        floor(115) +
          box(55, 43, 30, 20, sand) +
          line(34, 35, 106, 35, ink, 4) +
          veloc(114, 35, 177, 'v') +
          dash(70, 65, 70, 115) +
          car(207, 115, '小车') +
          veloc(239, 90, 311, '4 m/s', sea) +
          ht(28, 53, 115, '45 m') +
          dim(70, 130, 207, '12 m'),
        158
      )
    case 'P05-3_1':
      return projectile(125, 0, '6 m/s', '10 m/s')
    case 'P05-3_2':
      return projectile(119, 0, '4 m/s', '10 m/s', '15 m')
    case 'P05-3_3':
      return projectile(
        101,
        0,
        '12 m/s',
        '10 m/s',
        '',
        ball(283, 48) + ht(295, 48, 132, 'h') + txt(258, 49, '乙') + dim(101, 147, 283, '18 m')
      ).replace('340 154', '340 176')
    case 'P05-3_4':
      return projectile(121, 0, '6 m/s', '8 m/s', '高台')
    case 'P06-1_0':
      return pic(
        '绷紧的传动带与大小轮',
        dot(92, 76, 56, pale, sea) +
          dot(250, 76, 28, sand, fire) +
          dot(92, 76) +
          dot(250, 76) +
          line(102, 21, 255, 48) +
          line(102, 131, 255, 104) +
          txt(92, 100, '甲') +
          txt(250, 96, '乙')
      )
    case 'P06-1_2':
      return pic(
        '水平转盘俯视图',
        dot(170, 85, 72, pale, sea) +
          dot(170, 85, 4) +
          line(170, 85, 222, 85) +
          dot(222, 85, 8, sand, fire) +
          txt(196, 69, '0.4 m') +
          txt(149, 105, '轴') +
          txt(265, 92, '硬币', fire),
        171
      )
    case 'P06-1_3':
      return pic(
        '弯道横截面，外侧较高',
        path('M35 118H305V64Z', ink, 2, pale) +
          txt(53, 140, '内侧') +
          txt(285, 140, '外侧') +
          txt(124, 111, 'θ', sea) +
          '<g transform="translate(202 84.6) rotate(-11.31)">' +
          car(0, 0, '汽车', sand) +
          '</g>' +
          txt(147, 24, '转弯半径 80 m', guide)
      )
    case 'P06-1_4':
      return pic(
        '圆锥摆及水平轨道',
        line(141, 16, 246, 77) +
          dot(141, 16, 4) +
          dash(141, 16, 141, 77) +
          txt(160, 53, '60°') +
          txt(215, 40, '1 m', sea) +
          '<ellipse cx="141" cy="77" rx="105" ry="21" fill="none" stroke="' +
          guide +
          '" stroke-dasharray="4 3"/>' +
          ball(246, 77) +
          txt(141, 126, '水平面', guide),
        140
      )
    case 'P06-2_1':
      return loop('0.8 m', '4 m/s')
    case 'P06-2_2':
      return pic(
        '汽车经过凸形桥顶',
        path('M22 118 Q170 -6 318 118', ink, 3) +
          car(170, 56, '汽车', sand) +
          veloc(208, 38, 292, '15 m/s') +
          dash(170, 58, 170, 138) +
          txt(217, 104, 'R = 45 m', sea)
      )
    case 'P06-2_3':
      return pic(
        '下降轨道与竖直圆环相切',
        path('M24 20Q45 133 153 133H207', ink, 2.8) +
          dot(207, 79, 54, 'none', ink) +
          ball(26, 16) +
          dot(207, 79, 3) +
          dash(207, 79, 260, 79) +
          txt(232, 68, '2 m', sea) +
          txt(115, 124, '入口', guide)
      )
    case 'P06-2_4':
      return loop('绳长')
    case 'P07-1_1':
    case 'P07-1_3':
      return orbit()
    case 'P07-2_1':
      return pic(
        '同一行星的两条圆轨道',
        dot(157, 84, 71, 'none', guide) +
          dot(157, 84, 17.75, 'none', sea) +
          dot(157, 84, 8, pale, ink) +
          dot(157, 66.25, 3, sea) +
          dot(228, 84, 4, fire) +
          dash(157, 84, 228, 84) +
          txt(191, 77, '4r', fire) +
          txt(137, 65, 'r', sea),
        166
      )
    case 'P07-2_2':
    case 'P07-2_3': {
      const longer = K === 'P07-2_3',
        r = longer ? 29 : 39,
        c = longer ? 3 : 1.3,
        R = (1 + c) * r,
        f = Math.sqrt(R ** 2 - (c * r) ** 2),
        x = 168 - c * r
      return pic(
        '圆形和椭圆形卫星轨道，行星位于椭圆焦点',
        '<ellipse cx="168" cy="84" rx="' +
          R +
          '" ry="' +
          f +
          '" fill="none" stroke="' +
          sea +
          '" stroke-width="1.8"/>' +
          dot(x, 84, r, 'none', guide) +
          dot(x, 84, 8, pale, ink) +
          dot(x - r, 84, 4, fire) +
          txt(x - r - 14, 88, 'A') +
          dash(x, 84, 168 + R, 84) +
          txt((x + 168 + R) / 2, 74, longer ? '7r' : '远心距') +
          txt(x - r / 2, 109, 'r'),
        175
      )
    }
    case 'P07-2_4':
      return pic(
        '两颗卫星最初在地心的同一方向',
        dot(157, 86, 70, 'none', guide) +
          dot(157, 86, 53, 'none', guide) +
          dot(157, 86, 17, pale, ink) +
          line(157, 86, 227, 86, guide) +
          dot(210, 86, 4, sea) +
          dot(227, 86, 4, fire) +
          txt(190, 72, '4 h', sea) +
          txt(251, 89, '6 h', fire) +
          txt(157, 91, '地', ink, 12),
        171
      )
    case 'P08-1_0':
      return pic(
        '悬挂的重物水平移动',
        line(39, 23, 306, 23, guide, 6) +
          line(134, 23, 134, 81) +
          labelbox(103, 81, 62, 44, '重物') +
          veloc(171, 102, 271, '移动方向'),
        140
      )
    case 'P08-1_2':
      return pic(
        '汽车沿水平道路行驶',
        floor(104) +
          car(163, 104, '汽车', pale, 78) +
          veloc(124, 82, 42, '1000 N') +
          veloc(182, 45, 262, '20 m/s', sea),
        124
      )
    case 'P08-2_2':
      return graph(
        '合力随位置线性减小',
        'x / m',
        'F / N',
        [0, 3.2],
        [0, 8],
        [
          [0, 8],
          [3, 0],
        ]
      )
    case 'P08-2_4':
      return pic(
        '小球落入沙层的两段位移',
        box(45, 104, 253, 39, sand, guide) +
          ball(145, 17) +
          ball(145, 131) +
          arr(145, 37, 145, 95) +
          ht(179, 17, 104, '1.8 m') +
          ht(179, 104, 131, '0.2 m') +
          txt(76, 131, '沙层', fire)
      )
    case 'P08-3_1':
      return pic(
        '滑块沿曲面下滑',
        path('M71 31Q129 127 234 127H312', ink, 3) +
          ball(77, 24) +
          dash(78, 31, 241, 31) +
          ht(242, 31, 127, '1.8 m')
      )
    case 'P08-3_3':
      return pic(
        '小球在弹簧上方释放',
        floor(143) +
          zig(145, 78, 65) +
          ball(145, 20) +
          dash(144, 27, 206, 27) +
          dash(144, 78, 206, 78) +
          ht(206, 27, 78, '0.6 m') +
          txt(89, 110, '原长', sea),
        160
      )
    case 'P08-3_4':
      return pic(
        '从相同起点到达地面的两条轨道',
        path('M35 24Q46 127 300 127', sea, 2.4) +
          path('M35 24Q282 24 300 127', fire, 2.4) +
          ball(35, 24) +
          floor(128) +
          txt(152, 92, '先陡后缓', sea) +
          txt(234, 40, '先缓后陡', fire)
      )
  }
  const charge = (x, y, positive = true) =>
    dot(x, y, 10, positive ? sand : pale, positive ? fire : sea) +
    txt(x, y + 5, positive ? '+' : '−', positive ? fire : sea, 16)
  const meter = (x, y, s) => dot(x, y, 14, white, sea) + txt(x, y + 5, s, sea, 15)
  const rbox = (x, y, s, by = -15) => box(x - 26, y - 8, 52, 16, pale, sea, 0) + txt(x, y + by, s, ink, 13)
  const battery = (x, y, t) =>
    line(x - 17, y - 5, x + 17, y - 5, ink, 2.5) +
    line(x - 9, y + 5, x + 9, y + 5, ink, 2.5) +
    txt(x - 20, y - 11, '+', fire, 13) +
    txt(x, y + 24, t, sea, 12)
  const terminal = (x, y) => dot(x, y, 3, ink)
  const capacitor = (x, y) =>
    line(x - 19, y - 5, x + 19, y - 5, ink, 3) + line(x - 19, y + 5, x + 19, y + 5, ink, 3)
  const coilWire = (x, y) => path('M' + x + ' ' + y + rep(5, () => 'a8 8 0 0 1 16 0'), sea, 2.2)
  function pairs(a, b, d, axis = false) {
    const g = axis ? arr(25, 73, 315, 73, ink) + txt(319, 64, 'x') + txt(59, 89, 'O') : ''
    return pic(
      '两个电荷的位置与间距',
      g +
        charge(79, 73) +
        charge(257, 73, !b.startsWith('−')) +
        txt(79, 41, a) +
        txt(257, 41, b) +
        dim(79, 103, 257, d),
      134
    )
  }
  function capacitorSetup(label, d, after, ball = false, off = false) {
    const g =
      path('M47 70V27H235V44M47 80V124H235V106') +
      battery(47, 75, '') +
      txt(103, 80, label, sea, 13) +
      line(170, 44, 288, 44, sea, 5) +
      line(170, 106, 288, 106, sea, 5) +
      ht(304, 44, 106, d, -1) +
      txt(172, 147, after, guide, 13)
    return pic(
      '平行板电容器初始状态',
      g +
        (ball ? dot(215, 75, 5, fire) : '') +
        (off
          ? box(101, 17, 43, 18, white, 'none') +
            terminal(102, 27) +
            terminal(144, 27) +
            line(102, 27, 138, 10)
          : ''),
      161
    )
  }
  function deflector(length, space, from, to, sub) {
    const x = to ? 83 : 112,
      z = to ? 199 : 260
    return pic(
      '平行板与入射位置',
      line(x, 39, z, 39, sea, 4.5) +
        line(x, 109, z, 109, sea, 4.5) +
        dash(x, 74, to ? z + 8 : z, 74) +
        (to ? dash(z + 52, 74, 304, 74) : '') +
        ht(z + 18, 39, 109, space) +
        ball(28, 74, 5) +
        arr(37, 74, x - 6, 74) +
        txt((x + 20) / 2, 56, from, fire, 12) +
        dim(x, 124, z, length) +
        txt((x + z) / 2, 22, sub, sea, 12) +
        (to ? line(304, 16, 304, 121, ink, 4) + dim(z, 124, 304, to) + txt(321, 75, '屏') : '')
    )
  }
  function series(E, r, label, second = '', adjust = false) {
    return pic(
      '电源内阻与外接负载',
      path('M50 72V36H299V120H50V82') +
        battery(50, 77, '') +
        txt(85, 82, E, sea, 13) +
        rbox(166, 36, '内阻 ' + r) +
        rbox(second ? 125 : 172, 120, label) +
        (second ? rbox(237, 120, second) : '') +
        (adjust ? arr(156, 143, 179, 116, fire) : '')
    )
  }
  function voltmeter(isOuter, a, u) {
    const x = isOuter ? 145 : 58
    return pic(
      '电流表与电压表的测量范围',
      line(17, 58, 320, 58) +
        meter(97, 58, 'A') +
        rbox(220, 58, 'Rₓ') +
        path('M' + x + ' 58V111H280V58', sea) +
        meter(208, 111, 'V') +
        terminal(x, 58) +
        terminal(280, 58) +
        txt(97, 29, a, guide, 13) +
        txt(208, 145, u, guide, 13),
      159
    )
  }
  function cellExperiment(switchOpen) {
    const sw = switchOpen
      ? path('M40 75V34H139M183 34H303V128H40V85') +
        terminal(139, 34) +
        terminal(183, 34) +
        line(139, 34, 179, 15)
      : path('M40 75V34H303V128H40V85')
    return pic(
      '电压表跨接电源，电流表串联在变阻器支路',
      sw +
        battery(40, 80, '') +
        txt(70, 86, 'E, r', sea, 13) +
        line(110, 34, 110, 128) +
        terminal(110, 34) +
        terminal(110, 128) +
        meter(110, 80, 'V') +
        meter(232, 34, 'A') +
        rbox(232, 128, 'R') +
        arr(215, 148, 239, 122, fire),
      159
    )
  }
  function bfield(x, y, w, h, n, m, out = false) {
    return rep(m, (j) =>
      rep(n, (i) => {
        const a = x + (w * (i + 0.5)) / n,
          b = y + (h * (j + 0.5)) / m
        return out
          ? dot(a, b, 4.8, 'none', guide) + dot(a, b, 0.9, guide)
          : line(a - 3, b - 3, a + 3, b + 3, guide, 1.25) + line(a - 3, b + 3, a + 3, b - 3, guide, 1.25)
      })
    )
  }
  function divider(U, top, bottom, sense, mid = '检测电压') {
    const y = sense === 0 ? 26 : 124
    return pic(
      '分压电路与测量端',
      path('M43 70V26H226V124H43V80') +
        battery(43, 75, '') +
        txt(79, 81, U, sea) +
        box(216, 36, 20, 29, pale, sea, 0) +
        box(216, 85, 20, 29, sand, fire, 0) +
        txt(207, 55, top, ink, 13, 'end') +
        txt(207, 104, bottom, ink, 13, 'end') +
        (sense === null
          ? txt(164, 146, '选择检测位置', guide, 12)
          : line(226, 75, 295, 75) +
            terminal(226, 75) +
            dot(295, 75, 3, white, ink) +
            line(226, y, 295, y) +
            dot(295, y, 3, white, ink) +
            txt(282, (y + 75) / 2 + 5, mid, sea, 12))
    )
  }
  switch (K) {
    case 'P09-1_0':
    case 'P09-1_3': {
      const shell = K === 'P09-1_3'
      return pic(
        '带电棒靠近导体的初始情形',
        labelbox(21, 49, 105, 28, shell ? '+  +  +  +' : '−  −  −  −') +
          ball(177, 63, 37, pale) +
          (shell
            ? dot(177, 63, 29, white, ink) +
              path('M215 63H278V106M259 106H297M266 112H290M272 118H284') +
              txt(174, 134, '接地时', sea)
            : box(170, 100, 14, 29, white) + floor(129, 134, 221) + txt(259, 64, '金属球', sea))
      )
    }
    case 'P09-1_2':
      return pic(
        '三只小球接触前的带电量',
        charge(64, 64) +
          charge(170, 64, false) +
          ball(276, 64, 10, white) +
          ['甲  +8 nC', '乙  −2 nC', '丙  0 nC'].map((t, i) => txt(64 + i * 106, 100, t)).join('') +
          txt(170, 26, '先甲乙接触，再乙丙接触', guide, 13),
        119
      )
    case 'P09-1_4':
      return pairs('+6 nC', '−2 nC', '连接前')
    case 'P09-2_1':
      return pairs('+2 μC', '−3 μC', '0.30 m')
    case 'P09-2_2':
      return pairs('+6 nC', '−2 nC', '接触前')
    case 'P09-2_3':
      return pic(
        '平衡时两正电荷等高',
        floor(15, 80, 245) +
          line(158, 15, 230, 111) +
          dash(158, 15, 158, 111) +
          txt(176, 67, '37°', sea) +
          charge(65, 111) +
          charge(230, 111) +
          txt(63, 87, '固定') +
          txt(276, 116, '+1 μC') +
          dim(65, 137, 230, '0.30 m'),
        168
      )
    case 'P09-2_4':
      return pic(
        '上下两球在同一竖直线上',
        dash(153, 25, 153, 133) +
          charge(153, 33, false) +
          ball(153, 121, 10) +
          txt(216, 38, '−1.0 μC') +
          txt(197, 126, '9.0 g') +
          ht(118, 33, 121, 'r', -1)
      )
    case 'P09-3_0':
    case 'P10-1_0':
      return pic(
        '负电荷所在位置和电场线切向',
        arr(41, 68, 297, 68, sea) + charge(145, 68, false) + txt(253, 52, 'E', sea),
        112
      )
    case 'P09-3_1':
    case 'P01-2_4': {
      const field = K.startsWith('P09')
      return pic(
        '向东和向北的两个已知矢量',
        arr(124, 124, 124, 20, sea) +
          arr(124, 124, 202, 124) +
          dot(124, 124, 3, ink) +
          txt(106, 77, field ? '400 N/C' : '8 m/s', sea, 14, 'end') +
          txt(210, 128, field ? '300 N/C' : '6 m/s', fire, 14, 'start') +
          txt(142, 28, '北') +
          txt(307, 128, '东') +
          txt(110, 141, field ? 'P' : '')
      )
    }
    case 'P09-3_2':
      return pairs('+Q', '+4Q', '30 cm')
    case 'P09-3_3':
      return pairs('+Q', '−4Q', '0.30 m', true)
    case 'P09-3_4':
      return pic(
        '正方形三个顶点各有一枚正点电荷',
        box(119, 25, 102, 102, white, guide, 0) +
          charge(119, 25) +
          charge(119, 127) +
          charge(221, 127) +
          dot(170, 76) +
          txt(187, 79, 'O')
      )
    case 'P10-1_2':
      return pic(
        'A、B、C 位置及电势',
        path('M103 25V121H175Z', guide, 1.6) +
          path('M103 108H116V121') +
          [
            [103, 25],
            [103, 121],
            [175, 121],
          ]
            .map(([x, y]) => dot(x, y, 4))
            .join('') +
          txt(103, 16, 'C  −6 V') +
          txt(78, 79, '4 cm') +
          txt(139, 140, '3 cm') +
          txt(65, 125, 'A  10 V') +
          txt(207, 125, 'B  1 V')
      )
    case 'P10-1_3':
      return graph(
        '沿 x 轴的电势变化',
        'x / cm',
        'φ / V',
        [0, 6.25],
        [0, 13],
        [
          [0, 4],
          [2, 1],
          [6, 13],
        ]
      )
    case 'P10-2_0':
      return capacitorSetup('恒压源', 'd', '初态 · 随后板距变为 2d')
    case 'P10-2_1':
      return capacitorSetup('断开', 'd', '断开后 · 插入介质前', false, true)
    case 'P10-2_2':
      return capacitorSetup('恒压源', 'd', '初态 · 油滴静止', true)
    case 'P10-2_3':
      return capacitorSetup('12 V', '3 mm', '初态 · 增距前')
    case 'P10-2_4':
      return pic(
        '电容式位移传感器的极板错位示意',
        box(34, 35, 172, 16, sand) +
          box(115, 92, 172, 16, pale) +
          dash(115, 51, 115, 92) +
          dash(206, 51, 206, 92) +
          txt(161, 78, '正对部分', sea, 13) +
          arr(292, 100, 328, 100) +
          txt(170, 133, '接 5 V 恒压源', guide),
        145
      )
    case 'P10-3_1':
      return pic(
        '平行极板及水平入射方向',
        line(109, 24, 302, 24, sea, 5) +
          line(109, 108, 302, 108, sea, 5) +
          veloc(22, 72, 96, '2000 m/s') +
          dim(109, 122, 302, '8 cm')
      )
    case 'P10-3_2':
      return deflector('8 cm', '2 cm', '正粒子', null, '经 200 V 加速后入射')
    case 'P10-3_3':
      return deflector('10 cm', '4 cm', '正离子', '15 cm', '上板电势低 20 V')
    case 'P10-3_4':
      return deflector('L', 'd', '电子', '无场区', '偏转区')
    case 'P11-1_0':
      return pic(
        '正负离子通过同一截面',
        box(22, 21, 296, 100, pale, guide) +
          dash(170, 14, 170, 132) +
          charge(89, 45) +
          arr(107, 45, 245, 45) +
          charge(253, 97, false) +
          arr(235, 97, 94, 97, sea) +
          txt(60, 50, '+2 C') +
          txt(287, 102, '−3 C') +
          txt(170, 145, '截面', guide, 12)
      )
    case 'P11-1_1':
      return pic(
        '两根圆导线的长度与直径',
        box(50, 23, 75, 14, sand) +
          box(50, 78, 225, 28, pale) +
          txt(32, 35, '甲') +
          txt(32, 96, '乙') +
          dim(50, 48, 125, 'L') +
          dim(50, 117, 275, '3L') +
          ht(148, 23, 37, 'd') +
          ht(290, 78, 106, '2d'),
        146
      )
    case 'P11-1_2':
      return pic(
        '同种金属的粗细两段串联',
        box(24, 48, 152, 40, pale) +
          box(176, 58, 135, 20, sand) +
          ht(55, 48, 88, '2d') +
          ht(220, 58, 78, 'd') +
          txt(97, 119, '粗段') +
          txt(244, 119, '细段'),
        132
      )
    case 'P11-1_3':
      return graph(
        '接入长度与实测总电阻',
        'L / m',
        'R总 / Ω',
        [0, 1.6],
        [0, 6.6],
        [
          [0.5, 2.2],
          [1.5, 6.2],
        ],
        false
      )
    case 'P11-2_0':
    case 'P12-2_0': {
      const sw = K === 'P12-2_0'
      return pic(
        '两只电阻并联',
        path('M49 75V36H285V123H49V85M111 36V123') +
          battery(49, 80, '') +
          (sw ? txt(76, 86, 'E, r', sea, 12) : '') +
          box(101, 58, 20, 45, pale, sea) +
          box(275, 58, 20, 45, pale, sea) +
          txt(150, 85, sw ? 'R₁' : '6 Ω') +
          txt(246, 85, sw ? 'R₂' : '3 Ω') +
          (sw
            ? box(175, 26, 45, 19, white, white) +
              line(175, 36, 214, 17) +
              terminal(175, 36) +
              terminal(221, 36)
            : '') +
          terminal(111, 36) +
          terminal(111, 123),
        143
      )
    }
    case 'P11-2_2':
      return pic(
        '表头与分压电阻串联',
        line(40, 69, 300, 69) +
          meter(115, 69, 'G') +
          rbox(230, 69, 'R') +
          terminal(40, 69) +
          terminal(300, 69) +
          txt(115, 41, '100 Ω') +
          dim(40, 102, 300, '3 V'),
        134
      )
    case 'P11-2_3':
      return pic(
        '改装后的电流表串联负载',
        path('M31 68V39H304V128H31V78M91 39V87H215V39') +
          battery(31, 73, '') +
          meter(153, 39, 'G') +
          txt(153, 17, '90 Ω') +
          rbox(153, 87, '分流电阻', 27) +
          rbox(271, 128, '111 Ω') +
          txt(66, 80, '1.2 V', sea) +
          terminal(91, 39) +
          terminal(215, 39)
      )
    case 'P11-2_4':
      return pic(
        '原电压表与电阻串联测试',
        path('M49 63V36H287V114H49V73') +
          battery(49, 68, '') +
          txt(82, 73, '9 V', sea) +
          rbox(171, 36, '6 kΩ') +
          meter(171, 114, 'V') +
          txt(171, 89, '满偏 3 V', sea),
        141
      )
    case 'P11-3_0':
      return pic(
        '欧姆挡指针靠近无穷大端',
        box(49, 13, 242, 121, pale, guide, 8) +
          path('M81 85Q170 -9 259 85', ink, 2) +
          arr(170, 115, 92, 83) +
          dot(170, 115, 4, ink) +
          txt(73, 103, '∞') +
          txt(266, 103, '0') +
          txt(170, 78, 'Ω ×100', sea),
        148
      )
    case 'P11-3_1':
      return voltmeter(false, '0.20 A', '2.4 V')
    case 'P11-3_2':
      return voltmeter(true, '4.0 mA', '3.0 V')
    case 'P12-2_1':
      return series('6 V', '1 Ω', '2 Ω', '3 Ω')
    case 'P12-2_2':
      return series('12 V', '2 Ω', '4 至 10 Ω', '', true)
    case 'P12-2_3':
      return series('10 V', '2 Ω', 'R', '', true)
    case 'P12-2_4':
      return series('E', 'r', '2 Ω 或 8 Ω')
    case 'P12-3_0':
      return cellExperiment(true)
    case 'P12-3_1':
      return graph(
        '拟合线上的两个工作点',
        'I / A',
        'U / V',
        [0, 0.44],
        [1.2, 1.5],
        [
          [0.1, 1.44],
          [0.4, 1.26],
        ]
      )
    case 'P12-3_3':
      return cellExperiment(false)
    case 'P13-1_0':
      return pic(
        '电流垂直纸面向外，P 在导线右侧',
        dot(109, 72, 13, white, ink) +
          dot(109, 72, 4, fire) +
          dot(239, 72) +
          txt(109, 44, 'I') +
          txt(239, 52, 'P') +
          dash(125, 72, 233, 72),
        125
      )
    case 'P13-1_1':
    case 'P18-1_1':
      return pic(
        '磁场与' + (K === 'P13-1_1' ? '线圈平面' : '导线') + '间夹角',
        rep(3, (j) => arr(23, 37 + 41 * j, 298, 37 + 41 * j, sea)) +
          line(75, 132, 272, 18, ink, 3) +
          (K === 'P18-1_1' ? arr(123, 104.2, 221, 47.5) : '') +
          txt(230, 72, '30°') +
          txt(311, 43, 'B', sea) +
          txt(83, 23, K === 'P13-1_1' ? '侧视图' : '直导线', guide, 12)
      )
    case 'P13-1_2':
      return pic(
        '俯视，线圈向右靠近磁场边界',
        box(143, 14, 174, 117, pale, guide) +
          bfield(143, 14, 174, 117, 7, 4) +
          box(31, 47, 63, 50, 'none', ink, 0) +
          arr(94, 72, 135, 72),
        143
      )
    case 'P13-1_4':
      return pic(
        '俯视，两侧磁场方向相反',
        box(42, 36, 256, 91, 'none', ink, 0) +
          bfield(42, 36, 64, 91, 2, 3, true) +
          bfield(106, 36, 192, 91, 6, 3) +
          dash(106, 36, 106, 127) +
          txt(74, 23, '0.60 T') +
          txt(197, 23, '0.20 T'),
        142
      )
    case 'P22-1_1':
      return graph(
        '温度与输出电压标定线',
        '温度 / ℃',
        'U / V',
        [0, 52],
        [0, 1.6],
        [
          [0, 0.5],
          [50, 1.5],
        ]
      )
    case 'P22-1_3':
      return twoGate('1.5 m', '20 ms', '10 ms')
    case 'P22-2_0':
      return divider('U', '热敏', '定值', 1, '定值端')
    case 'P22-2_1':
      return divider('6 V', '3 kΩ', '光敏', 1, '4 V')
    case 'P22-2_2':
      return divider('9 V', '热敏', '定值', 1, '3 V 启动')
    case 'P22-2_3':
      return divider('6 V', '6 kΩ', '光敏', null)
    case 'P22-2_4':
      return divider('12 V', '定值', '压敏', null)
  }
  function collision(a, b, v, kind) {
    let g = line(18, 123, kind === 2 ? 209 : 322, 123, ink, 2.6)
    if (kind === 2) g += path('M209 123Q280 123 314 33', ink, 2.6)
    g += car(62, 123, a, sand) + car(189, 123, b, pale) + veloc(50, 65, 119, v)
    if (kind === 1) g += veloc(202, 65, 133, 'v₂', sea)
    else g += txt(189, 60, '静止', sea)
    return pic('碰撞前的运动状态', g, 140)
  }
  const osc = (x, t, more = '') =>
    pic(
      '水平弹簧振子',
      box(31, 22, 10, 91, pale) + floor(114) + coil(41, 93, x - 68) + labelbox(x - 27, 72, 54, 42, t) + more,
      144
    )
  function wave(y0, period, shift = 0, c = sea, d = 'none') {
    return path(
      rep(
        151,
        (i) =>
          (i ? 'L' : 'M') +
          (20 + 2 * i) +
          ' ' +
          (y0 - 33 * Math.sin((2 * Math.PI * (20 + 2 * i - shift)) / period))
      ),
      c,
      2.1,
      'none',
      d
    )
  }
  function shifted(w, d) {
    const x = 60,
      y = x + (d * 140) / w
    return pic(
      '两次观测到的波形，虚线为前一帧',
      arr(15, 92, 326, 92, ink) +
        wave(92, 140, 25, guide, '5 4') +
        wave(92, 140, 25 + y - x) +
        dash(x, 57, x, 35) +
        dash(y, 57, y, 35) +
        dim(x, 27, y, d + ' m') +
        txt(240, 31, 'λ = ' + w + ' m', sea) +
        txt(172, 149, '虚线为前一帧，实线为后一帧', guide, 12),
      159
    )
  }
  function slit(label, length, wavelength) {
    return pic(
      '双缝装置侧视示意',
      line(105, 17, 105, 49, ink, 4) +
        line(105, 58, 105, 77, ink, 4) +
        line(105, 86, 105, 119, ink, 4) +
        line(289, 17, 289, 119, ink, 5) +
        ht(132, 54, 81, label) +
        arr(18, 67, 83, 67) +
        txt(51, 50, '入射光', fire, 12) +
        txt(194, 31, wavelength, sea, 12) +
        txt(311, 76, '屏') +
        dim(105, 130, 289, length),
      162
    )
  }
  switch (K) {
    case 'P14-1_1':
      return pic(
        '取向右为正，碰墙前后速度',
        box(263, 16, 17, 112, pale) +
          ball(227, 40) +
          ball(227, 100) +
          veloc(89, 40, 212, '10 m/s') +
          veloc(212, 100, 89, '6 m/s', sea),
        144
      )
    case 'P14-1_2':
      return graph(
        '合力随时间变化',
        't / s',
        'F / N',
        [0, 3.2],
        [0, 8],
        [
          [0, 0],
          [2, 8],
          [3, 0],
        ]
      )
    case 'P14-1_3':
      return pic(
        '接触前后的两个最大高度',
        floor(136) +
          ball(128, 22) +
          ball(212, 85) +
          arr(128, 42, 128, 117) +
          arr(212, 123, 212, 98, sea) +
          ht(82, 22, 136, '1.8 m', -1) +
          ht(249, 85, 136, '0.8 m')
      )
    case 'P14-1_4':
      return pic(
        '水平水流撞击竖直挡板',
        box(257, 9, 18, 127, pale) +
          path('M65 64H214Q247 64 247 26M65 84H214Q247 84 247 122', sea, 3) +
          veloc(80, 52, 182, '8 m/s') +
          txt(134, 113, '每秒 5 kg', guide),
        146
      )
    case 'P14-2_0':
      return collision('甲', '乙', 'v₁', 1)
    case 'P14-2_1':
      return collision('2 kg', '1 kg', '6 m/s')
    case 'P14-2_2':
      return pic(
        '落点水平距离都从抛出点正下方量起',
        box(20, 36, 79, 77, pale) +
          floor(113) +
          ball(98, 28) +
          arr(111, 28, 184, 28) +
          dash(99, 36, 99, 132) +
          dot(155, 113, 4, sea) +
          dot(267, 113, 4, fire) +
          txt(153, 95, '碰后甲', sea) +
          txt(266, 95, '甲单独', fire) +
          dim(99, 55, 155, '20 cm') +
          dim(99, 128, 267, '60 cm'),
        157
      )
    case 'P14-2_3':
      return collision('甲 1 kg', '乙 2 kg', '6 m/s', 2)
    case 'P14-2_4':
      return pic(
        '沙袋在车上方自由落下',
        floor(128) +
          car(157, 128, '4 kg', pale, 103) +
          labelbox(131, 13, 52, 27, '1 kg') +
          arr(157, 46, 157, 80) +
          veloc(222, 104, 291, '5 m/s', sea)
      )
    case 'P14-3_0':
      return pic(
        '解除束缚前两车夹着压缩弹簧',
        floor(103) +
          car(89, 103, '甲', sand, 66) +
          car(245, 103, '乙', pale, 82) +
          coil(122, 81, 82) +
          txt(163, 51, '压缩弹簧', sea),
        123
      )
    case 'P14-3_2':
      return pic(
        '人在船上从左端走向右端',
        path('M43 76H297L271 104H69Z', ink, 2, pale) +
          labelbox(43, 38, 50, 38, '50 kg') +
          veloc(99, 54, 225, '相对船向右') +
          txt(170, 95, '150 kg') +
          dim(43, 117, 297, '4 m'),
        149
      )
    case 'P14-3_3':
      return pic(
        '抛包方向相对车向后',
        floor(129) +
          car(172, 129, '车与人共 80 kg', pale, 152) +
          labelbox(126, 38, 57, 29, '20 kg') +
          veloc(126, 53, 46, '相对车 5 m/s') +
          veloc(213, 63, 289, '原速 3 m/s', sea)
      )
    case 'P14-3_4':
      return pic(
        '两名滑冰者借轻绳接近',
        labelbox(40, 39, 60, 48, '40 kg') +
          labelbox(240, 39, 60, 48, '60 kg', pale) +
          line(100, 63, 240, 63) +
          txt(170, 51, '轻绳', sea) +
          floor(88) +
          dim(70, 108, 270, '10 m'),
        139
      )
    case 'P15-1_0':
      return osc(
        137,
        '振子',
        dash(230, 31, 230, 114) + txt(230, 24, '平衡位置', sea) + veloc(138, 60, 201, 'v')
      )
    case 'P15-1_2':
      return osc(
        236,
        '0.2 kg',
        dash(176, 60, 176, 114) + dim(176, 33, 236, '6 cm') + txt(177, 137, 'O') + txt(98, 68, '100 N/m', sea)
      )
    case 'P15-1_3':
      return osc(
        194,
        'm',
        labelbox(167, 8, 54, 24, 'm', pale) + arr(194, 36, 194, 66) + txt(194, 138, '平衡位置', sea)
      )
    case 'P15-2_0':
      return pic(
        '单摆在最低点通过光电门',
        line(131, 15, 211, 15, ink, 3) +
          line(171, 15, 171, 117) +
          path('M121 104Q171 130 221 104', guide, 1.3, 'none', '4 4') +
          ball(171, 117) +
          veloc(187, 117, 243, 'v') +
          txt(104, 132, '光电门', guide, 13)
      )
    case 'P15-2_1':
      return pic(
        '两次不同的单摆摆长',
        line(40, 20, 298, 20, ink, 3) +
          line(87, 20, 87, 68) +
          line(215, 20, 215, 128) +
          ball(87, 68) +
          ball(215, 128) +
          ht(107, 20, 68, '36 cm') +
          ht(235, 20, 128, '81 cm')
      )
    case 'P15-2_3':
      return pic(
        '线长只测到球顶',
        line(93, 17, 248, 17, ink, 3) +
          line(164, 17, 164, 92) +
          ball(164, 112, 20) +
          dot(164, 112, 2, ink) +
          ht(120, 17, 92, 'l', -1) +
          dash(120, 92, 216, 92) +
          dash(164, 112, 216, 112) +
          ht(216, 92, 112, 'r')
      )
    case 'P16-1_0':
      return pic(
        '简谐横波的波形和传播方向',
        arr(14, 82, 328, 82, ink) +
          wave(82, 168, 145) +
          dot(145, 82, 4, fire) +
          txt(134, 74, 'P', fire) +
          veloc(217, 36, 297, '传播方向', sea) +
          txt(327, 101, 'x'),
        134
      )
    case 'P16-1_1':
      return pic(
        '相邻波峰间距',
        line(14, 93, 326, 93, guide) +
          wave(93, 153, 32) +
          dim(70.25, 29, 223.25, '3.6 m') +
          dash(70.25, 31, 70.25, 59) +
          dash(223.25, 31, 223.25, 59),
        141
      )
    case 'P16-1_3':
    case 'P16-1_4': {
      const up = K.endsWith('3')
      return pic(
        '波从左侧起振点传向右侧观察点',
        line(40, 74, 306, 74) +
          dot(64, 74, 4) +
          dot(272, 74, 4) +
          txt(46, 65, up ? 'O' : 'A') +
          txt(289, 65, up ? 'P' : 'B') +
          dim(64, 117, 272, '6 m') +
          arr(64, 74, 64, up ? 26 : 106) +
          veloc(129, 47, 211, '传播方向', sea),
        147
      )
    }
    case 'P16-2_0':
      return shifted(6, 2)
    case 'P16-2_1':
      return shifted(5, 2)
    case 'P16-2_2':
      return shifted(4, 1)
    case 'P16-3_1':
      return pic(
        '水波从深水区进入浅水区后遇到狭缝',
        box(14, 22, 119, 107, '#cde8e5', guide) +
          box(133, 22, 193, 107, pale, guide) +
          txt(72, 48, '深水区') +
          txt(192, 48, '浅水区') +
          veloc(32, 92, 107, '2 m/s') +
          veloc(152, 92, 228, '1 m/s') +
          line(256, 23, 256, 61, ink, 4) +
          line(256, 89, 256, 128, ink, 4) +
          txt(292, 81, '0.25 m')
      )
    case 'P16-3_2':
    case 'P16-3_4': {
      const water = K.endsWith('2'),
        x = water ? 145 : 254
      return pic(
        '两个同相波源与观察点 P',
        dot(57, 29, 6) +
          dot(57, 123, 6) +
          dot(x, 29, 4, fire) +
          dash(57, 29, x, 29) +
          dash(57, 123, x, 29) +
          txt(34, 35, 'S₁') +
          txt(34, 129, 'S₂') +
          txt(x + 18, 34, 'P') +
          (water
            ? txt(100, 21, '1.3 m') + txt(151, 87, '1.9 m') + txt(246, 84, 'λ = 0.4 m', sea)
            : txt(207, 124, '路程差 0.85 m'))
      )
    }
    case 'P16-3_3':
      return pic(
        '两个点波源的连线',
        dash(47, 59, 290, 59) +
          dot(47, 59, 6) +
          dot(290, 59, 6) +
          txt(47, 37, 'S₁') +
          txt(290, 37, 'S₂') +
          dim(47, 81, 290, '3.0 m'),
        114
      )
    case 'P17-1_0':
    case 'P17-1_1':
      return pic(
        '光线从空气入射玻璃，角度相对法线',
        box(16, 75, 307, 70, pale, guide) +
          dash(170, 8, 170, 146) +
          arr(102, 15, 170, 75) +
          txt(283, 46, '空气') +
          txt(283, 115, '玻璃') +
          txt(153, 49, 'i', fire) +
          (K.endsWith('1')
            ? arr(170, 75, 207, 140, sea) + txt(181, 124, 'r', sea) + dot(121, 32, 3) + dot(151, 58, 3)
            : '')
      )
    case 'P17-1_3':
      return pic(
        '水下光源和水面位置',
        box(14, 49, 312, 98, pale, guide) +
          txt(277, 32, '空气') +
          txt(279, 117, '水') +
          dot(170, 127, 6, fire) +
          txt(196, 133, 'S') +
          dash(170, 49, 170, 126) +
          ht(114, 49, 127, '1.2 m', -1) +
          line(92, 49, 248, 49, sea, 4) +
          txt(170, 34, '圆片', sea, 13),
        159
      )
    case 'P17-1_4':
      return pic(
        '玻璃内的入射光线与法线',
        box(15, 72, 310, 72, pale, guide) +
          dash(168, 11, 168, 143) +
          arr(82, 136, 168, 72) +
          txt(147, 108, 'i', fire) +
          txt(172, 36, '空气或液体') +
          txt(264, 119, '玻璃 1.50')
      )
    case 'P17-2_0':
      return pic(
        '自然光依次通过两片偏振片',
        arr(29, 78, 105, 78) +
          txt(66, 63, '自然光') +
          rep(
            2,
            (j) =>
              box(118 + 106 * j, 19, 31, 116, pale, sea) +
              txt(133 + 106 * j, 150, j ? '第二片' : '第一片', guide, 13)
          ) +
          arr(159, 78, 211, 78, sea),
        167
      )
    case 'P17-2_1':
      return pic(
        '第 2 条到第 8 条亮纹的位置',
        box(17, 34, 306, 66, ink) +
          rep(9, (j) => box(31 + 33 * j, 39, 8, 56, '#ffdf9c', 'none')) +
          txt(68, 24, '第 2 条', sea) +
          txt(266, 24, '第 8 条', sea) +
          txt(68, 123, '1.20 mm') +
          txt(266, 123, '10.80 mm'),
        138
      )
    case 'P17-2_2':
      return slit('0.30 mm', '1.5 m', '')
    case 'P17-2_3':
      return slit('0.30 mm', '1.2 m', '600 nm 与 450 nm')
    case 'P17-2_4':
      return slit('d', 'L', '空气或液体')
  }
  function strip(title, w = '', electron = false, half = false) {
    const X = 99,
      U = half ? 316 : 245
    return pic(
      '有界磁场与粒子的入射方向',
      box(X, 23, U - X, 97, '#f5faf8', 'none', 0) +
        bfield(X, 23, U - X, 97, half ? 7 : 5, 3) +
        arr(X, 129, X, 11, ink) +
        arr(29, 104, 320, 104, ink) +
        (half ? '' : line(U, 23, U, 120, guide, 1.2)) +
        charge(48, 104, !electron) +
        arr(63, 104, 99, 104) +
        txt(111, 125, 'O') +
        txt(311, 124, 'x') +
        txt(84, 20, 'y') +
        txt(177, 16, title, sea, 12) +
        (w ? dim(X, 137, U, w) : ''),
      w ? 166 : 139
    )
  }
  function selectV(e, b) {
    return pic(
      '相互垂直的电场、磁场与粒子束示意',
      line(98, 31, 308, 31, ink, 4) +
        line(98, 119, 308, 119, ink, 4) +
        bfield(99, 32, 210, 86, 6, 4) +
        veloc(18, 75, 94, 'v') +
        arr(204, 44, 204, 104, sea) +
        txt(199, 19, e, sea, 13) +
        txt(201, 143, b, guide, 13)
    )
  }
  function rods(left, right, distance, B = '') {
    return pic(
      '俯视图，两棒横跨导轨',
      line(19, 40, 316, 40) +
        line(19, 118, 316, 118) +
        box(77, 28, 9, 101, pale, sea) +
        box(224, 28, 9, 101, sand, fire) +
        (left === '静止' ? txt(64, 20, left, sea) : veloc(57, 29, 117, left, sea)) +
        veloc(210, 29, 277, right) +
        (B ? txt(157, 84, B, guide) : '') +
        (distance ? ht(303, 40, 118, distance, -1) : ''),
      143
    )
  }
  function singleRod(v, label, r, off = false) {
    const link = off
      ? path('M69 58L42 91') + terminal(69, 58) + terminal(69, 94)
      : line(69, 58, 69, 94) + box(60, 53, 18, 48, pale) + txt(33, 82, r)
    return pic(
      '导体棒跨在水平导轨上，俯视',
      path('M312 27H69V58M69 94V129H312') +
        link +
        box(223, 15, 10, 126, sand, fire) +
        veloc(233, 79, 308, v) +
        txt(153, 80, label, sea, 13)
    )
  }
  function LC(L, C) {
    return pic(
      'LC 振荡电路',
      path('M75 69V43H131M211 43H274V118H75V79') +
        coilWire(131, 43) +
        capacitor(75, 74) +
        txt(171, 23, L, sea) +
        txt(119, 80, C, sea),
      132
    )
  }
  function transformer(input, ratio, load) {
    return pic(
      '变压器原副线圈与负载',
      box(115, 38, 112, 79, pale, ink, 8) +
        box(133, 55, 76, 45, white, ink, 5) +
        rep(5, (i) => box(109, 47 + 13 * i, 30, 6, sea, ink) + box(203, 47 + 13 * i, 30, 6, sand, ink)) +
        path('M109 50H50V102H109M233 50H297V102H233') +
        meter(50, 76, '∿') +
        (load === '4 V' ? meter(297, 76, 'V') : box(289, 61, 16, 30, pale)) +
        txt(50, 34, input) +
        txt(297, 34, load) +
        txt(170, 143, ratio, sea, 13)
    )
  }
  function radar(t) {
    return pic(
      '雷达发射与反射回波',
      labelbox(20, 49, 56, 52, '雷达') +
        labelbox(260, 49, 60, 52, '目标', pale) +
        arr(77, 61, 260, 61) +
        arr(260, 94, 77, 94, sea) +
        txt(169, 43, '发射', fire) +
        txt(169, 119, '回波', sea) +
        txt(169, 146, t, guide, 13),
      159
    )
  }
  switch (K) {
    case 'P18-1_0':
      return pic(
        '匀强磁场向里，电流向右',
        bfield(38, 13, 266, 118, 7, 4) +
          line(25, 72, 315, 72, ink, 4) +
          arr(121, 72, 205, 72) +
          txt(188, 59, 'I', fire),
        143
      )
    case 'P18-1_2':
      return pic(
        '半圆弧通电导线，磁场垂直弧面',
        path('M73 123A97 97 0 0 1 267 123', sea, 4) +
          dot(170, 123) +
          dash(170, 123, 170, 26) +
          txt(207, 81, '10 cm') +
          txt(60, 81, '5 A', fire),
        144
      )
    case 'P18-1_3':
      return pic(
        '导轨侧视图，棒垂直纸面',
        path('M65 135H270V17Z', ink, 2, pale) +
          txt(138, 120, '30°') +
          ball(169, 67, 8) +
          arr(180, 61, 250, 21) +
          txt(128, 36, '安培力', fire)
      )
    case 'P18-2_0':
      return strip('磁场垂直纸面向里', '', true, true)
    case 'P18-2_2':
      return strip('磁场垂直纸面向里', '', false, true)
    case 'P18-2_3':
      return strip('磁场垂直纸面向里', '0.30 m')
    case 'P18-2_4':
      return pic(
        '有界磁场中圆弧轨迹的入射和出射切线示意',
        path('M102 105A68 68 0 0 1 136 46.11', sea, 2.4) +
          dash(102, 105, 136, 46.11) +
          arr(102, 137, 102, 105) +
          arr(136, 46.11, 189, 15.5) +
          dot(102, 105) +
          dot(136, 46.11) +
          txt(67, 102, '入口') +
          txt(170, 58, '出口') +
          txt(206, 98, '弦长 12 cm', sea)
      )
    case 'P18-3_0':
      return selectV('E 向下', 'B 向里 · 一种放置方式')
    case 'P18-3_1':
      return selectV('E = 6 × 10⁴ V/m', 'B = 0.30 T · 一种放置方式')
    case 'P18-3_2':
      return pic(
        '两种正离子的半圆轨迹',
        path('M53 127A78 78 0 0 1 209 127', sea, 2.6) +
          path('M53 127A117 117 0 0 1 287 127', fire, 2.6) +
          line(41, 127, 309, 127) +
          arr(53, 145, 53, 127) +
          txt(132, 105, '20 cm', sea) +
          txt(293, 36, '30 cm', fire),
        157
      )
    case 'P18-3_3':
      return pic(
        '回旋加速器的两个 D 形盒',
        path('M162 16A61 61 0 0 0 162 138Z', sea, 2, pale) +
          path('M178 16A61 61 0 0 1 178 138Z', fire, 2, sand) +
          dash(178, 77, 239, 77) +
          txt(210, 64, '0.50 m', guide, 12) +
          txt(277, 81, '狭缝', guide, 13) +
          dash(170, 85, 273, 84)
      )
    case 'P18-3_4':
      return pic(
        '依次经过选速和磁分析区域',
        box(33, 86, 117, 43, pale, sea) +
          box(169, 12, 146, 117, sand, fire) +
          arr(14, 108, 169, 108) +
          path('M169 108A40 40 0 0 0 169 28', ink, 2.4) +
          ht(153, 28, 108, '16 cm', -1) +
          txt(68, 75, '选速器', sea) +
          txt(264, 72, '0.50 T', fire)
      )
    case 'P19-1_0':
      return pic(
        '闭合线圈，向里的磁场减弱',
        dot(157, 79, 65, 'none', ink) + bfield(108, 31, 98, 96, 4, 4) + txt(263, 84, 'B 减弱', fire)
      )
    case 'P19-1_1':
      return graph(
        '磁感应强度随时间均匀增加',
        't / s',
        'B / T',
        [0, 0.22],
        [0, 0.55],
        [
          [0, 0.1],
          [0.2, 0.5],
        ]
      )
    case 'P19-1_3':
      return graph(
        '单匝磁通量的变化',
        't / s',
        'Φ / mWb',
        [0, 0.32],
        [0, 4],
        [
          [0, 0],
          [0.1, 4],
          [0.3, 0],
        ]
      )
    case 'P19-2_0':
      return singleRod('v', 'B 竖直向下', '', true)
    case 'P19-2_1':
      return singleRod('8 m/s', 'B = 0.40 T', 'R')
    case 'P19-2_2':
      return singleRod('4 m/s', 'B = 2 T', '3 Ω')
    case 'P19-2_3':
      return pic(
        '固定电阻接在竖直导轨上端',
        path('M87 144V36H250V144') +
          rbox(169, 36, 'R') +
          box(73, 84, 190, 11, sand, fire) +
          arr(169, 99, 169, 140) +
          dim(87, 52, 250, '0.50 m') +
          txt(290, 79, 'B = 2 T', sea)
      )
    case 'P19-2_4':
      return pic(
        '矩形线框的长边沿运动方向',
        box(208, 14, 119, 122, pale, guide) +
          box(30, 52, 126, 42, 'none', ink, 0) +
          veloc(123, 40, 198, '4 m/s') +
          dim(30, 109, 156, '0.60 m') +
          txt(93, 78, '宽 0.20 m', guide, 12) +
          txt(268, 69, '0.50 T', sea)
      )
    case 'P19-3_0':
      return pic(
        '同一铁芯上的两只线圈',
        box(94, 36, 148, 84, pale) +
          box(117, 54, 102, 48, white) +
          rep(5, (i) => box(87, 47 + 14 * i, 37, 6, sea) + box(213, 47 + 14 * i, 36, 6, sand)) +
          path('M87 50H36V72M36 82V103H87M249 50H303V103H249') +
          battery(36, 77, '') +
          meter(303, 77, 'G') +
          txt(105, 22, '甲') +
          txt(230, 22, '乙') +
          txt(170, 143, '开关闭合后', guide, 12)
      )
    case 'P19-3_1':
      return graph(
        '线圈电流随时间均匀减小',
        't / s',
        'I / A',
        [0, 0.022],
        [0, 3],
        [
          [0, 3],
          [0.02, 1],
        ]
      )
    case 'P19-3_2':
      return pic(
        '整片铜摆片和纵向开缝铜摆片',
        rep(
          2,
          (i) =>
            line(98 + 140 * i, 19, 98 + 140 * i, 54) +
            dot(98 + 140 * i, 19, 4) +
            box(58 + 140 * i, 54, 80, 70, sand, fire) +
            (i ? rep(4, (j) => line(213 + j * 16, 72, 213 + j * 16, 124, white, 4)) : '') +
            txt(98 + 140 * i, 145, i ? '开缝片' : '实心片', guide, 13)
        ),
        159
      )
    case 'P19-3_3':
      return pic(
        '切断电源后仍闭合的线圈与电阻支路',
        path('M42 73V30H82M122 30H297V69M297 125V127H42V83M136 30V127') +
          terminal(82, 30) +
          terminal(122, 30) +
          line(82, 30, 116, 12) +
          battery(42, 78, '') +
          txt(74, 84, '6 V') +
          box(126, 58, 20, 40, pale, sea) +
          txt(166, 84, '6 Ω') +
          box(287, 38, 20, 30, pale, sea) +
          txt(261, 56, '2 Ω') +
          path('M297 69' + rep(4, () => 'a7 7 0 0 0 0 14'), sea, 2.2) +
          txt(248, 106, '0.40 H'),
        144
      )
    case 'P19-3_4':
      return pic(
        '完整管和开缝管的纵向对照',
        rep(
          2,
          (i) =>
            box(59 + 150 * i, 50, 67, 76, sand, fire) +
            box(81 + 150 * i, 9, 23, 29, pale) +
            arr(117 + 150 * i, 14, 117 + 150 * i, 36) +
            txt(93 + 150 * i, 145, i ? '纵向开缝' : '完整铜管', guide, 13)
        ) + line(242, 51, 242, 125, white, 5),
        159
      )
    case 'P20-1_3':
      return pic(
        '一个周期内的分段恒定电流',
        arr(50, 136, 50, 16, ink) +
          arr(29, 100, 320, 100, ink) +
          line(50, 32, 100, 32, sea, 3) +
          line(100, 117, 300, 117, sea, 3) +
          dash(100, 32, 100, 117) +
          dash(300, 100, 300, 117) +
          dash(50, 117, 100, 117) +
          txt(38, 37, 6) +
          txt(27, 122, '−1.5') +
          txt(76, 19, 'I / A') +
          txt(103, 138, '0.02') +
          txt(293, 138, '0.10') +
          txt(313, 86, 't / s', guide, 12)
      )
    case 'P20-1_4':
      return pic(
        '脉冲电压的一个周期',
        arr(48, 131, 48, 12, ink) +
          arr(20, 114, 319, 114, ink) +
          line(48, 34, 110, 34, sea, 3) +
          dash(110, 34, 110, 114) +
          line(110, 114, 296, 114, sea, 3) +
          txt(29, 38, '24') +
          txt(78, 21, 'U / V') +
          txt(110, 136, 'T/4') +
          txt(296, 136, 'T') +
          txt(319, 105, 't')
      )
    case 'P20-2_0':
      return transformer('交流电源', 'n₁ ∶ n₂', 'R')
    case 'P20-2_1':
      return transformer('12 V', '原线圈 600 匝', '4 V')
    case 'P20-2_4':
      return transformer('交流电源', 'n₁ ∶ n₂ = 5 ∶ 1', '8 Ω')
    case 'P20-2_3':
      return pic(
        '输电线路与末端变压器',
        labelbox(15, 52, 67, 48, '送端') +
          line(82, 65, 248, 65) +
          line(82, 90, 248, 90) +
          rbox(165, 65, '线路 10 Ω') +
          labelbox(248, 52, 74, 48, '降压', pale) +
          txt(51, 37, '10 kV', sea) +
          txt(287, 126, '220 V', sea) +
          txt(51, 126, '200 kW'),
        143
      )
    case 'P21-1_0':
    case 'P21-1_1':
    case 'P21-1_3':
    case 'P21-1_4':
      return LC('L', 'C')
    case 'P21-1_2':
      return LC('1 mH', '4 μF')
    case 'P21-2_1':
      return radar('收发间隔 60 μs')
    case 'P21-2_3':
      return pic(
        '相邻两次发射的起点和脉冲宽度示意',
        arr(19, 92, 327, 92, ink) +
          path('M47 92V37H72V92M263 92V37H288V92', sea, 2.5) +
          txt(59, 24, '2 μs') +
          txt(277, 24, '2 μs') +
          dim(47, 108, 263, '100 μs') +
          txt(214, 54, '脉宽放大示意', guide, 12),
        141
      )
    case 'P32-1_0':
      return strip('磁场垂直纸面向里', 'd')
    case 'P32-1_2':
      return pic(
        '带电粒子垂直左边界进入条形磁场',
        box(114, 17, 146, 104, pale, guide) +
          arr(28, 70, 114, 70) +
          txt(69, 56, 'v', fire) +
          txt(187, 65, 'B ⊥ 纸面', sea) +
          dim(114, 130, 260, '12 cm'),
        162
      )
    case 'P32-1_4':
      return pic(
        '水平分界线上方为向下电场，下方右侧为磁场',
        box(88, 68, 223, 81, pale, guide) +
          bfield(88, 68, 223, 81, 7, 3) +
          arr(88, 154, 88, 10, ink) +
          arr(26, 134, 326, 134, ink) +
          rep(6, (i) => arr(117 + i * 36, 16, 117 + i * 36, 56, sea)) +
          txt(71, 25, 'y') +
          txt(319, 125, 'x') +
          txt(75, 153, 'O') +
          txt(46, 71, '0.20 m') +
          arr(32, 134, 87, 134) +
          txt(54, 119, 'v', fire) +
          txt(312, 34, 'E', sea),
        164
      )
    case 'P32-2_0':
      return rods('3 m/s', '3 m/s', '')
    case 'P32-2_1':
      return rods('5 m/s', '2 m/s', '0.50 m', 'B = 0.80 T')
    case 'P32-2_2':
      return rods('静止', '6 m/s', '', '各 0.50 kg')
    case 'P32-2_3':
      return rods('静止', '10 m/s', '0.80 m', 'B = 0.50 T')
    case 'P32-2_4':
      return rods('静止', '6 m/s', '1 m', 'B = 0.50 T')
  }
  function piston(label, gas, stop = '', bottom = false) {
    const y = bottom ? 42 : 62,
      z = bottom ? 76 : 35
    return pic(
      '活塞与密封气体的初始位置',
      box(97, y + 10, 137, 127 - y, pale, 'none') +
        path('M96 16V138H235V16', ink, 3) +
        box(98, y, 135, 12, sand) +
        txt(166, y - 7, label, guide, 13) +
        txt(166, 110, gas, sea, 13) +
        (stop
          ? box(96, z - 4, 16, 7, ink) +
            box(220, z - 4, 16, 7, ink) +
            dash(234, z, 251, z) +
            txt(258, z + 5, stop, guide, 12, 'start')
          : '')
    )
  }
  function film(len) {
    return pic(
      '薄膜与下方可移动横杆',
      box(99, 25, 145, 68, pale, 'none') +
        path('M99 126V25H244V126', ink, 3) +
        line(92, 94, 251, 94, fire, 5) +
        txt(171, 64, '肥皂膜', sea) +
        txt(282, 98, '活动边', fire, 12) +
        dim(99, 121, 244, len)
    )
  }
  function thermal(a, b, c, reverse) {
    return pic(
      '热量和功的交换方向',
      labelbox(127, 49, 86, 51, reverse ? '热泵' : '热机', pale) +
        arr(17, 73, 127, 73, sea) +
        arr(213, 73, 323, 73, sea) +
        txt(70, 56, a, sea, 12) +
        txt(269, 56, b, sea, 12) +
        (reverse ? arr(170, 144, 170, 101) : arr(170, 101, 170, 144)) +
        txt(184, 129, c, fire, 12, 'start')
    )
  }
  function ballistic(caption, coilSpring = false) {
    return pic(
      '碰撞发生前',
      (!coilSpring
        ? floor(17, 103, 285) + line(155, 17, 155, 83) + line(223, 17, 223, 83)
        : floor(123) + box(317, 55, 10, 68, pale) + coil(245, 101, 72)) +
        labelbox(140, 83, 98, 40, caption) +
        ball(49, 103) +
        arr(62, 103, 132, 103) +
        txt(82, 83, coilSpring ? '入射' : '20 m/s', fire) +
        (coilSpring ? txt(275, 75, '90 N/m', sea) : '')
    )
  }
  function seriesMeter(extra, r, t) {
    return pic(
      '电池、电阻箱与电流表串联',
      path('M41 71V41H299V123H41V81') +
        battery(41, 76, '') +
        txt(79, 82, t, sea, 13) +
        meter(234, 41, 'A') +
        rbox(125, 41, '内阻 ' + r) +
        rbox(extra ? 224 : 170, 123, '电阻箱 R') +
        (extra ? rbox(119, 123, extra) : '')
    )
  }
  switch (K) {
    case 'P23-2_0':
    case 'P23-2_2': {
      const outer = K.endsWith('0')
      return pic(
        '方格纸上的油膜轮廓示意，格数以题干为准',
        path(
          'M84 83C77 25 150 29 178 37C217 18 270 55 251 95C241 127 197 115 179 122C126 130 83 120 84 83Z',
          sea,
          1.6,
          pale
        ) +
          rep(19, (i) => line(35 + 15 * i, 14, 35 + 15 * i, 134, guide, 0.55)) +
          rep(9, (i) => line(35, 14 + 15 * i, 305, 14 + 15 * i, guide, 0.55)) +
          (outer
            ? path(
                'M68 83C65 12 130 7 177 18C260 7 283 55 267 110C244 143 212 129 169 136C89 144 67 115 68 83Z',
                fire,
                1.6,
                'none',
                '4 3'
              ) + txt(170, 156, '虚线为实际描边', fire, 13)
            : txt(170, 155, '方格示意 · 每格边长 5 mm', guide, 13)),
        168
      )
    }
    case 'P24-1_0':
      return piston('缓慢压缩', '恒温气体')
    case 'P24-1_1':
      return pic(
        '刚性容器和压力表',
        box(85, 63, 170, 72, pale, ink, 7) +
          line(170, 62, 170, 46) +
          meter(170, 32, 'P') +
          txt(227, 39, '50 kPa') +
          txt(170, 104, '气体 300 K', sea) +
          txt(64, 33, '外界 100 kPa', guide, 12)
      )
    case 'P24-1_2':
      return pic(
        '气泡在水下的初始位置',
        box(17, 36, 306, 104, pale, guide) +
          ball(173, 119, 13, white) +
          ht(114, 36, 119, '10 m', -1) +
          txt(217, 124, '3 cm³') +
          txt(179, 25, '水面', sea)
      )
    case 'P24-1_4':
      return pic(
        '两个刚性罐连通前',
        box(14, 28, 142, 99, pale) +
          box(227, 43, 96, 69, white) +
          line(156, 77, 227, 77, ink, 4) +
          line(191, 55, 191, 77) +
          line(178, 55, 204, 55, fire, 4) +
          txt(86, 65, '3 L') +
          txt(86, 91, '200 kPa，300 K', sea, 12) +
          txt(275, 67, '1 L') +
          txt(275, 91, '真空', guide, 12),
        143
      )
    case 'P24-2_0':
      return piston('活塞', '密封气体', '挡板')
    case 'P24-2_1':
      return piston('4 kg', 'S = 20 cm²')
    case 'P24-2_2':
      return piston('', '2 L', '3 L 限位')
    case 'P24-2_3':
      return piston('10 kg', '20 cm', '24 cm 限位')
    case 'P24-2_4':
      return piston('', '初始 5 L', '4 L 支架', true)
    case 'P24-3_2':
      return film('8 cm')
    case 'P24-3_3':
      return film('10 cm')
    case 'P24-3_4':
      return pic(
        '毛细管与槽内液面',
        box(49, 88, 241, 49, pale, 'none') +
          path('M49 53V137H290V53', ink, 2.4) +
          path('M146 37Q168 59 190 37V89H146Z', sea, 1.5, pale) +
          line(146, 15, 146, 111) +
          line(190, 15, 190, 111) +
          line(49, 88, 146, 88, sea) +
          line(190, 88, 290, 88, sea) +
          dash(190, 48, 244, 48) +
          ht(244, 48, 88, 'h')
      )
    case 'P25-1_0':
      return piston('快速压缩', '绝热汽缸')
    case 'P25-1_1':
      return pic(
        '外界与气体的能量交换',
        labelbox(119, 46, 102, 59, '气体') +
          veloc(16, 74, 119, '做功 120 J') +
          veloc(221, 74, 324, '放热 80 J', sea),
        128
      )
    case 'P25-1_2':
      return graph(
        '等压膨胀时的体积变化',
        'V / L',
        'p / kPa',
        [0, 5.5],
        [0, 180],
        [
          [2, 150],
          [5, 150],
        ]
      )
    case 'P25-1_3':
      return graph(
        '气体沿 A 到 B 再到 C 的路径',
        'V / L',
        'p / kPa',
        [0, 3.3],
        [0, 330],
        [
          [1, 300],
          [1, 100],
          [3, 100],
        ]
      ).replace(
        '</svg>',
        txt(144, 39, 'A') + txt(112, 88, 'B') + txt(293, 94, 'C') + dash(127, 40, 279, 101) + '</svg>'
      )
    case 'P25-2_1':
      return thermal('吸热 2.4 kJ', '放热 1.5 kJ', '输出功', false)
    case 'P25-2_3':
      return graph(
        '顺时针矩形循环',
        'V / L',
        'p / kPa',
        [0, 4.4],
        [0, 330],
        [
          [1, 300],
          [4, 300],
          [4, 100],
          [1, 100],
          [1, 300],
        ]
      ).replace('</svg>', arr(163, 40.2, 225, 40.2, sea) + arr(226, 101.4, 164, 101.4, sea) + '</svg>')
    case 'P25-2_4':
      return thermal('室外吸热', '室内 12.6 MJ', '耗电 1 kW·h', true)
    case 'P26-1_0':
      return pic(
        '金箔散射实验，少量粒子偏转',
        box(158, 16, 11, 92, sand, fire) +
          rep(3, (i) => arr(23, 44 + i * 25, 311, 44 + i * 25, sea)) +
          line(23, 56, 163, 56, fire, 2) +
          arr(163, 56, 96, 10) +
          txt(164, 132, '金箔', guide, 12),
        143
      )
    case 'P26-1_1':
      return pic(
        '氢原子从第二能级跃迁至基态',
        line(115, 30, 289, 30, sea) +
          line(115, 116, 289, 116, sea) +
          txt(67, 35, '−3.4 eV') +
          txt(67, 121, '−13.6 eV') +
          arr(181, 33, 181, 114) +
          txt(250, 23, 'n = 2') +
          txt(250, 109, 'n = 1'),
        138
      )
    case 'P26-1_2':
      return pic(
        '氢原子前四个能级示意',
        rep(
          4,
          (i) =>
            line(95, [135, 77, 42, 17][i], 284, [135, 77, 42, 17][i], sea) +
            txt(61, [140, 82, 47, 22][i], 'n = ' + (i + 1))
        ) + dot(127, 17, 4, fire)
      )
    case 'P26-1_4':
      return pic(
        '第二能级与电离零点',
        line(122, 31, 290, 31, sea) +
          line(122, 113, 290, 113, sea) +
          dot(204, 113, 4, fire) +
          txt(67, 36, '0 eV') +
          txt(67, 118, '−3.40 eV') +
          txt(195, 22, '电离零点') +
          txt(256, 105, 'n = 2'),
        133
      )
    case 'P26-2_2':
      return pic(
        '光照阴极后光电子在电场中加速',
        box(75, 25, 13, 95, pale) +
          box(250, 25, 13, 95, sand) +
          arr(156, 10, 89, 50) +
          txt(181, 24, '310 nm', fire) +
          txt(51, 79, '阴极') +
          txt(287, 79, '阳极') +
          dim(89, 129, 250, '3 V'),
        158
      )
    case 'P26-2_3':
      return graph(
        '两次光电效应实验的测量点',
        'ν / (10¹⁴ Hz)',
        'U / V',
        [0, 8.5],
        [0, 1.3],
        [
          [6, 0.4],
          [8, 1.2],
        ],
        false
      )
    case 'P31-1_0':
      return collision('甲', '乙', 'v', 2)
    case 'P31-1_1':
      return collision('1 kg', '3 kg', '8 m/s')
    case 'P31-1_2':
      return ballistic('0.90 kg')
    case 'P31-1_4':
      return ballistic('0.90 kg', true)
    case 'P31-2_0':
      return plank('小块', '木板', '较快', '较慢', 1, '两者同向')
    case 'P31-2_1':
      return plank('2 kg', '4 kg', '6 m/s', '', 1, '板初始静止')
    case 'P31-2_2':
      return plank('1 kg', '3 kg', '6 m/s', '2 m/s', 1, '初速均相对地面')
    case 'P31-2_3':
      return plank('1 kg', '3 kg', '8 m/s', '', 1, '板长 6 m')
    case 'P31-2_4':
      return plank('2 kg', '2 kg', '4 m/s', '←2 m/s', 1, '板长 4 m')
    case 'P31-3_0':
      return arcTrack('R')
    case 'P31-3_1':
      return arcTrack('0.8 m')
    case 'P31-3_2':
      return arcTrack('0.5 m')
    case 'P31-3_4':
      return pic(
        '半圆轨道和地面落点',
        path('M209 88A30 30 0 0 0 209 28', ink, 3) +
          floor(136) +
          dash(209, 28, 209, 136) +
          dot(101, 136, 4, fire) +
          txt(101, 121, '落点') +
          ht(260, 88, 136, '0.80 m') +
          dim(101, 148, 209, '1.80 m') +
          dash(209, 88, 261, 88) +
          veloc(208, 28, 141, '水平飞出', sea) +
          dash(209, 58, 239, 58) +
          txt(163, 63, 'R = 0.50 m', guide, 13),
        177
      )
    case 'P33-1_1':
      return graph(
        '位移与速率平方的拟合线',
        'x / m',
        'v² / (m²/s²)',
        [0, 1.1],
        [0, 5.5],
        [
          [0.2, 1.8],
          [1, 5],
        ]
      )
    case 'P33-1_2':
      return twoGate('改变门间距', '光电门 1', '光电门 2')
    case 'P33-1_3':
      return graph(
        '标尺读数与水平距离平方',
        'h / m',
        'x² / m²',
        [0, 0.75],
        [0, 2.8],
        [
          [0.2, 0.96],
          [0.7, 2.56],
        ]
      )
    case 'P33-1_4':
      return graph(
        '拉力与末速平方的拟合线',
        'F / N',
        'v² / (m²/s²)',
        [0, 2.2],
        [0, 6],
        [
          [1, 2.4],
          [2, 5.6],
        ]
      )
    case 'P33-2_0':
    case 'P33-2_1':
      return seriesMeter('', 'r', 'E')
    case 'P33-2_2':
      return seriesMeter('保护电阻', '1 Ω', '3.0 V')
    case 'P33-2_3':
      return seriesMeter('5.0 Ω', 'r', 'E')
    case 'P33-2_4':
      return pic(
        '定值电阻与带电压表的电阻箱串联',
        path('M39 73V32H302V125H39V83M185 32V125') +
          rbox(112, 32, '6.0 kΩ') +
          battery(39, 78, '') +
          txt(69, 83, 'E', sea) +
          meter(302, 78, 'V') +
          box(174, 55, 22, 46, pale, sea) +
          terminal(185, 32) +
          terminal(185, 125) +
          txt(151, 83, 'R')
      )
  }
  function elevator(man, load, readout) {
    return pic(
      '电梯内的乘客与测量装置',
      path('M71 15V135H266V15', ink, 3) +
        labelbox(95, 110, 145, 24, readout, pale) +
        ball(144, 35, 12) +
        path('M144 48V79L128 109M144 79L160 109M144 52L170 66H211', ink, 4) +
        (load ? labelbox(172, 34, 58, 30, load) : '') +
        txt(198, 92, man, sea) +
        (!man ? arr(43, 34, 43, 103) + txt(33, 77, 'v', fire) : '')
    )
  }
  function reservoir(h, top, bottom, down = false) {
    return pic(
      '上下两处水面高度差',
      path('M26 95V136H119V95M223 15V57H316V15', ink, 2) +
        box(27, 106, 91, 29, pale, sea) +
        box(224, 27, 91, 29, pale, sea) +
        dash(27, 106, 14, 106) +
        dash(224, 27, 14, 27) +
        ht(15, 27, 106, h) +
        txt(72, 126, '低处', sea, 13) +
        txt(269, 47, '高处', sea, 13) +
        (down ? arr(240, 61, 98, 100) : arr(98, 100, 240, 61)) +
        txt(147, 48, top, fire, 13) +
        txt(220, 117, bottom, guide, 13)
    )
  }
  function transition(start, end, above, left = '', right = '') {
    return pic(
      '初末状态对照',
      labelbox(14, 55, 104, 37, start, pale) +
        labelbox(222, 55, 104, 37, end, sand) +
        arr(122, 74, 218, 74) +
        txt(170, 46, above, sea) +
        txt(66, 119, left, guide, 13) +
        txt(274, 119, right, guide, 13),
      136
    )
  }
  function parallelTest() {
    return pic(
      '测量同一只电阻的两种接法',
      rep(2, (i) => {
        const x = i ? 26 : 93,
          y = i ? 132 : 43
        return (
          line(14, y, 216, y) +
          meter(61, y, 'A') +
          rbox(140, y, 'Rₓ') +
          path('M' + x + ' ' + y + 'v39H194v-39', sea) +
          meter(140, y + 39, 'V') +
          terminal(x, y) +
          terminal(194, y) +
          txt(270, y + 5, i ? '电流表内接' : '电压表测 Rₓ') +
          txt(270, y + 37, i ? 'U/I = 102 Ω' : 'U/I = 90 Ω', sea, 13)
        )
      }),
      199
    )
  }
  function signal(send, receive, there, back, note) {
    return pic(
      '信号的往返路径',
      labelbox(13, 45, 64, 50, send, pale) +
        labelbox(263, 45, 64, 50, receive) +
        veloc(79, 55, 261, there) +
        arr(261, 85, 79, 85, sea) +
        txt(170, 108, back, sea, 13) +
        txt(170, 136, note, guide, 13),
      149
    )
  }
  function eAcceleration(s, t) {
    return pic(
      '粒子沿初速度方向进入垂直于速度的匀强磁场',
      box(189, 16, 128, 118, pale, guide) +
        txt(253, 68, 'B ⟂ 纸面') +
        txt(253, 95, t, sea) +
        ball(35, 78, 6) +
        arr(45, 78, 188, 78) +
        txt(104, 57, s, fire, 13)
    )
  }
  switch (K) {
    case 'P01-2_0':
      return pic(
        '速度和加速度的正负方向',
        arr(27, 92, 318, 92, ink) +
          txt(312, 119, '+x') +
          dot(169, 92, 6) +
          veloc(165, 55, 62, 'v') +
          veloc(175, 55, 278, 'a', sea),
        133
      )
    case 'P02-2_0':
      return pic(
        '自行车开始减速的瞬间',
        floor(122) +
          ball(119, 102, 20, pale) +
          ball(200, 102, 20, pale) +
          path(
            'M119 102L144 73L159 102H119M159 102L190 73H144L137 60M127 60H147M200 102L187 61H201',
            ink,
            2.5
          ) +
          veloc(193, 40, 281, '8 m/s') +
          veloc(125, 40, 37, '2 m/s²', sea)
      )
    case 'P02-3_0':
      return pic(
        '真空管内两球的释放位置',
        box(86, 15, 167, 122, pale, ink, 18) +
          dash(39, 48, 300, 48) +
          ball(127, 48, 10) +
          ball(212, 48, 10) +
          txt(127, 81, 'm₁') +
          txt(212, 81, 'm₂') +
          txt(171, 118, '真空', sea)
      )
    case 'P03-3_4':
      return pic(
        '上方滑轮与两侧导向装置',
        floor(12, 99, 241) +
          line(170, 12, 170, 37) +
          ball(170, 37, 12, pale) +
          path(
            'M58 103V91.3Q58 86.7 62 84.7L164 26.6A12 12 0 0 1 176 26.6L278 84.7Q282 86.7 282 91.3V103',
            ink,
            2
          ) +
          ball(66, 91.3, 8, pale) +
          ball(274, 91.3, 8, pale) +
          txt(170, 74, '120°', sea) +
          labelbox(30, 103, 56, 32, '50 N') +
          labelbox(254, 103, 56, 32, '50 N') +
          txt(170, 122, '两侧光滑导向', guide, 12)
      )
    case 'P04-2_0':
      return elevator('', '', '秤')
    case 'P04-2_3':
      return elevator('50 kg', '10 kg', '480 N')
    case 'P05-3_0':
      return pic(
        '斜抛初速度和最高点位置',
        floor(132) +
          path('M47 124Q168 -66 289 124', sea, 1.7, 'none', '5 4') +
          ball(47, 124) +
          arr(50, 119, 88, 60) +
          txt(57, 71, 'v₀', fire) +
          dot(168, 29, 4) +
          txt(202, 24, '最高点', guide, 13)
      )
    case 'P07-1_0':
      return pic(
        '两颗卫星共享同一圆轨道',
        dot(170, 77, 62, 'none', guide) +
          ball(170, 77, 23, pale) +
          ball(108, 77) +
          ball(232, 77) +
          txt(83, 81, 'm₁') +
          txt(257, 81, 'm₂')
      )
    case 'P07-1_2':
    case 'P07-1_4': {
      const small = K.endsWith('2')
      return pic(
        '行星与各自卫星的轨道半径示意',
        rep(2, (i) => {
          const x = i ? 254 : 86
          const r = small ? 40 : i ? 11 : 33,
            z = small ? r + 7 : r * 2
          return (
            dot(x, 79, z, 'none', guide) +
            ball(x, 79, r, pale) +
            ball(x + z, 79, 5) +
            txt(x, 84, i ? '乙' : '甲') +
            dash(x, 79 - r, x, 79 - z) +
            txt(x, 164, small ? (i ? '3 h' : '2 h') : i ? 'R乙，h乙 = R乙' : 'R甲，h甲 = R甲', sea, 13)
          )
        }),
        177
      )
    }
    case 'P08-1_3':
      return pic(
        '汽车在水平路面上加速',
        floor(118) +
          car(168, 118, '1000 kg', sand, 88) +
          arr(122, 91, 85, 91, sea) +
          txt(80, 83, '1000 N', sea, 13) +
          veloc(214, 91, 325, '牵引力') +
          veloc(168, 44, 254, 'a = 2 m/s²')
      )
    case 'P08-1_4':
      return reservoir('8 m', '2 kW', '效率 80%')
    case 'P08-2_1':
      return transition('3 m/s', '5 m/s', '2 kg')
    case 'P08-3_0':
    case 'P08-3_2': {
      const tape = K.endsWith('0')
      return pic(
        '纸带上记录的下落距离',
        box(137, 10, 55, 133, pale, guide) +
          rep(6, (i) => dot(164, 22 + 10.5 * i + 2.1 * i * i, 2.3)) +
          txt(123, 27, 'A') +
          txt(123, 132, 'B') +
          ht(222, 22, 127, tape ? 'h' : '0.43 m') +
          (!tape ? txt(77, 27, '1 m/s', sea) + txt(77, 132, '3 m/s', sea) : '')
      )
    }
    case 'P10-1_1':
      return transition('A  −3 V', 'B  5 V', '−2 μC')
    case 'P10-1_4':
      return transition('M  2 V', 'N  ? V', '−5 μC', '动能 30 μJ', '动能 45 μJ')
    case 'P11-1_4':
      return pic(
        '等体积金属丝拉伸前后',
        box(40, 24, 134, 25, pale) +
          box(40, 99, 210, 20, sand) +
          txt(215, 41, '4 Ω') +
          txt(289, 114, '9 Ω') +
          txt(162, 79, '体积和电阻率均不变', guide, 13),
        139
      )
    case 'P11-3_4':
      return parallelTest()
    case 'P12-1_0':
    case 'P12-1_2': {
      const val = K.endsWith('2')
      return pic(
        '电动机的输入和输出',
        labelbox(127, 52, 86, 48, '电动机', pale) +
          veloc(14, 77, 127, val ? '24 V，3 A' : 'U，I') +
          veloc(213, 77, 326, '机械功率', sea) +
          arr(170, 100, 170, 141) +
          txt(186, 128, val ? '线圈 2 Ω' : '线圈 r', fire, 13, 'start')
      )
    }
    case 'P12-1_3':
      return pic(
        '电动机匀速提升重物',
        labelbox(55, 24, 95, 34, '提升机', pale) +
          txt(102, 85, '48 V，5 A', sea) +
          line(150, 41, 204, 41) +
          dot(204, 53, 12, white, ink) +
          line(216, 53, 216, 105) +
          labelbox(181, 105, 70, 32, '30 kg') +
          arr(159, 129, 159, 64) +
          ht(270, 55, 137, '6 m')
      )
    case 'P12-1_4':
      return reservoir('10 m', '1 kW', '5 min 抽 1.8 m³')
    case 'P12-3_2':
      return series('E', 'r', '2.5 Ω')
    case 'P13-1_3':
      return pic(
        '条形磁铁、线圈与灵敏电流计',
        box(23, 64, 61, 28, sand) +
          box(84, 64, 61, 28, pale) +
          txt(53, 83, 'N', fire) +
          txt(114, 83, 'S', sea) +
          rep(6, (i) => box(194 + 13 * i, 51, 8, 55, pale, sea, 3)) +
          path('M198 51V26H305V132H263V106') +
          meter(305, 79, 'G')
      )
    case 'P14-3_1':
      return pic(
        '人向右抛出小球的瞬间',
        floor(131) +
          ball(110, 40, 12) +
          path('M110 53V91L95 129M110 91L125 129M110 56L148 65H165', ink, 4) +
          txt(65, 83, '60 kg') +
          ball(184, 65) +
          veloc(199, 65, 293, '8 m/s') +
          txt(184, 92, '3 kg')
      )
    case 'P15-1_4':
      return pic(
        '振子偏离平衡位置',
        floor(110) +
          box(37, 28, 11, 82, pale) +
          coil(48, 90, 155) +
          labelbox(203, 70, 57, 40, '振子') +
          dash(142, 37, 142, 121) +
          txt(142, 25, '平衡位置', guide, 13) +
          txt(231, 54, '0.30 m/s', fire) +
          dim(142, 127, 231, '12 mm'),
        157
      )
    case 'P16-2_4':
      return pic(
        '造波池中的两个水位计',
        box(24, 68, 292, 57, pale, sea) +
          rep(2, (i) => box(61 + 210 * i, 41, 8, 73, sand) + txt(65 + 210 * i, 32, i ? '乙' : '甲')) +
          veloc(103, 47, 237, '波传播方向') +
          dim(65, 93, 275, '9 m'),
        141
      )
    case 'P18-1_4':
      return pic(
        '电子秤上磁铁所在位置与横向导线截面',
        labelbox(65, 113, 210, 31, '示数增加 12 g') +
          path('M86 113V47H117V92H223V47H254V113Z', ink, 2, pale) +
          dot(170, 67, 8, white, ink) +
          txt(170, 32, '直导线横截面') +
          dash(170, 40, 170, 59)
      )
    case 'P18-2_1':
      return eAcceleration('2×10⁶ m/s', '0.20 T')
    case 'P20-2_2':
      return pic(
        '输电线合并成等效串联电阻',
        path('M55 35H290V121H55Z') +
          meter(55, 78, '∿') +
          rbox(173, 35, '线路 4 Ω') +
          box(280, 53, 20, 50, pale) +
          txt(249, 83, '负载') +
          txt(115, 70, '100 kW', sea) +
          txt(135, 94, '2 kV → 10 kV', sea),
        135
      )
    case 'P21-2_2':
      return LC('L 不变', '180 pF')
    case 'P21-2_4':
      return pic(
        '两艘静止船的回波时间差',
        arr(19, 119, 321, 119, ink) +
          path('M50 119V34H56V119M165 119V48H171V119M265 119V48H271V119', sea, 3) +
          txt(53, 22, '发射') +
          txt(168, 36, '首个回波') +
          txt(268, 36, '第二回波') +
          dim(171, 70, 265, '8.0 μs') +
          txt(314, 140, 't')
      )
    case 'P22-1_2':
      return elevator('50 kg', '', '传感器 2.90 V')
    case 'P22-1_4':
      return pic(
        '敞口罐底部的压强传感器',
        box(67, 49, 145, 79, pale, sea) +
          path('M67 18V128H212V18', ink, 3) +
          ht(41, 49, 128, 'h', -1) +
          labelbox(115, 110, 48, 18, '探头') +
          line(163, 119, 244, 119) +
          labelbox(244, 103, 70, 32, '3.20 V', pale) +
          txt(139, 37, '水面') +
          txt(139, 81, '水', sea)
      )
    case 'P24-1_3':
      return transition('300 kPa', '180 kPa', '放气前后', '2 L，300 K', '2 L，360 K')
    case 'P25-1_4':
      return pic(
        '电机带动搅拌轴在刚性容器内转动',
        box(141, 27, 167, 100, pale, ink, 7) +
          labelbox(14, 58, 73, 39, '电动机') +
          line(87, 78, 216, 78, ink, 4) +
          line(216, 55, 216, 101, sea, 5) +
          txt(247, 49, 'ΔU = 280 J', sea, 13) +
          txt(110, 49, '450 J', fire, 13)
      )
    case 'P26-3_0':
      return pic(
        '电子束、双缝与接收屏',
        arr(40, 75, 146, 75) +
          charge(29, 75, false) +
          path('M155 17V47M155 60V90M155 103V133', ink, 5) +
          line(295, 17, 295, 133, ink, 4) +
          txt(84, 57, '电子束', fire) +
          txt(187, 80, '双缝') +
          txt(267, 80, '屏')
      )
    case 'P28-1_1':
      return thermal('450 MJ/h', '放热', '25 kW', false)
    case 'P28-1_4':
      return reservoir('50 m', '发电', '效率 80%', true)
    case 'P29-1_1':
      return signal('探头', '界面', '发射', '回波', '往返 80 μs')
    case 'P29-1_2':
      return pic(
        '沿纤芯入射的光线与轴线夹角',
        box(14, 13, 312, 117, pale, guide) +
          box(14, 38, 312, 67, white, sea) +
          dash(14, 72, 326, 72) +
          arr(36, 72, 94.89, 38) +
          txt(85, 68, '30°') +
          txt(175, 29, '包层 1.2', sea, 13) +
          txt(226, 95, '纤芯 1.5') +
          dim(14, 145, 326, '300 m'),
        176
      )
    case 'P29-1_3':
      return signal('救援站', '对端', '发射', '回复', '总时延 180 μs，对端处理 30 μs')
    case 'P29-1_4':
      return pic(
        '平行金属板内的超声脉冲回波',
        box(62, 52, 215, 83, pale, sea) +
          labelbox(130, 20, 80, 32, '探头') +
          arr(151, 53, 151, 134) +
          arr(188, 134, 188, 53, sea) +
          ht(40, 52, 135, 'd', -1) +
          txt(233, 95, '金属板', sea)
      )
    case 'P30-1_2':
      return pic(
        '空间站同时记录船尾及船首',
        path('M46 58H225Q260 58 294 80Q260 102 225 102H46Z', ink, 2, pale) +
          veloc(95, 42, 189, '0.6c') +
          dash(46, 103, 46, 129) +
          dash(294, 81, 294, 129) +
          dim(46, 121, 294, '120 m')
      )
    case 'P30-1_3':
      return pic(
        '地球系中的出发地和目的地',
        ball(48, 76, 19, pale) +
          ball(289, 76, 23) +
          txt(48, 41, '地球') +
          txt(289, 41, '目标星') +
          veloc(83, 77, 249, '0.8c') +
          dim(48, 114, 289, '8 光年')
      )
    case 'P32-1_1':
      return eAcceleration('经 5000 V 加速', '0.20 T')
  }
  return ''
}
