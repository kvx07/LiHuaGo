'use strict'
// Static problem statements. All geometry is local to a 330-unit drawing.
function physicsFig(q) {
  const ink = '#1b3536',
    sea = '#106a60',
    fire = '#c45933',
    pale = '#e5f4ef',
    sand = '#fbece2',
    grey = '#728c88'
  const line = (d, c = ink, w = 1.6, dash = '') =>
    `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="${dash || 'none'}"/>`
  const box = (x, y, w, h, fill = pale, c = ink, r = 0) =>
    `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${c}" stroke-width="1.5"/>`
  const dot = (x, y, r = 3, c = fire, edge = c) =>
    `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" stroke="${edge}" stroke-width="1.5"/>`
  const txt = (x, y, label, c = ink, a = 'middle') =>
    `<text x="${x}" y="${y}" fill="${c}" text-anchor="${a}">${label}</text>`
  const guide = (d) => line(d, grey, 1.1, '4 4')
  const arrow = (x, y, a, b, c = ink) => {
    const t = (Math.atan2(b - y, a - x) * 180) / Math.PI
    return (
      line('M' + x + ' ' + y + 'L' + a + ' ' + b, c, 1.8) +
      `<path transform="translate(${a} ${b}) rotate(${t})" d="M-7 -3.5L1 0L-7 3.5Z" fill="${c}"/>`
    )
  }
  const dim = (x, y, u, label) =>
    line('M' + x + ' ' + (y - 4) + 'v8m0 -4H' + u + 'm0 -4v8', grey, 1.2) + txt((x + u) / 2, y + 17, label)
  const repeat = (n, fn) => Array.from({ length: n }, (_, i) => fn(i)).join('')
  const meter = (x, y, k) => dot(x, y, 12, 'white', sea) + txt(x, y + 5, k, sea)
  const res = (x, y, label) => box(x - 20, y - 7, 40, 14, pale, sea) + txt(x, y - 12, label)
  const fig = (label, h, body) =>
    `<div class="physics-fig" style="max-width:480px;width:100%;margin:14px auto;background:#fff;border:1px solid #dbe8e4;border-radius:10px;overflow:hidden"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 330 ${h}" width="100%" role="img" aria-label="${label}" style="display:block;width:100%;height:auto;font:14px system-ui,sans-serif">${body}</svg></div>`
  switch (q.key) {
    case 'P01-2_3':
      return fig(
        '速度时间图，折线经过 (0,4)、(3,−2) 和 (5,−2)',
        166,
        arrow(49, 152, 49, 10) +
          arrow(22, 100, 311, 100) +
          txt(60, 19, 'v (m/s)', ink, 'start') +
          txt(308, 119, 't (s)') +
          guide('M49 132H269V100M181 100V132') +
          line('M49 36L181 132H269', sea, 2.6) +
          txt(36, 41, 4) +
          txt(34, 137, '−2') +
          txt(37, 116, 0) +
          txt(181, 92, 3) +
          txt(269, 92, 5) +
          dot(49, 36) +
          dot(181, 132) +
          dot(269, 132)
      )
    case 'P02-1_3': {
      const pos = [25, 53, 109, 193, 305]
      return fig(
        '纸带上五个等时间隔的计数点，连续四段长度分别为 2、4、6、8 cm',
        111,
        box(8, 32, 314, 31, '#fbf6e9', '#dfd3b6', 2) +
          pos
            .map(
              (x, i) => dot(x, 48, 3, sea) + txt(x, 23, 'ABCDE'[i]) + (i ? dim(pos[i - 1], 74, x, 2 * i) : '')
            )
            .join('') +
          txt(312, 102, '单位 cm', grey, 'end')
      )
    }
    case 'P03-2_3':
      return fig(
        '固定斜面上的木块受到沿斜面向上的拉力 F',
        163,
        '<path d="M56 142H224V16Z" fill="' +
          pale +
          '" stroke="' +
          ink +
          '" stroke-width="1.7"/>' +
          line('M99 142A43 43 0 0 0 90.4 116.2', sea) +
          txt(113, 128, 'θ', sea) +
          '<g transform="translate(132 85) rotate(-36.8699)">' +
          box(-19, -30, 38, 30, sand) +
          arrow(19, -15, 90, -15, fire) +
          '</g>' +
          txt(201, 20, 'F', fire) +
          txt(70, 54, '木块重 10 N')
      )
    case 'P04-1_3':
      return fig(
        '水平小车通过绕过定滑轮的轻绳连接悬挂物',
        154,
        box(16, 73, 224, 9, pale, ink) +
          line('M240 81V143M238 73L261 62', ink, 3) +
          dot(261, 62, 15, pale, sea) +
          dot(261, 62, 2.5, ink) +
          line('M131 47H261A15 15 0 0 1 276 62V105', ink, 2) +
          box(69, 32, 62, 29, sand, ink, 3) +
          txt(100, 52, 'M') +
          dot(82, 67, 6, 'white', ink) +
          dot(118, 67, 6, 'white', ink) +
          box(259, 105, 34, 31, sand, ink, 2) +
          txt(276, 126, 'm') +
          txt(190, 36, '轻绳', grey) +
          txt(112, 106, '光滑水平轨道', sea)
      )
    case 'P04-3_3':
      return fig(
        '初始时箱子从传送带右端向左进入，带面向右',
        139,
        box(14, 69, 302, 30, pale, ink, 15) +
          dot(29, 84, 10, 'white', sea) +
          dot(301, 84, 10, 'white', sea) +
          repeat(10, (i) => line('M' + (48 + 25 * i) + ' 75l-7 18', grey, 1.2)) +
          box(286, 42, 30, 27, sand, ink, 2) +
          arrow(285, 55, 202, 55, fire) +
          txt(243, 43, '6 m/s', fire) +
          arrow(51, 54, 106, 54, sea) +
          txt(80, 41, '4 m/s', sea) +
          dim(29, 111, 301, '10 m') +
          txt(165, 22, '初始位置')
      )
    case 'P05-2_2':
      return fig(
        '平抛等时摄影 A、B、C 三点，分别给出两段水平和竖直位移',
        176,
        dim(45, 14, 135, '0.30 m') +
          dim(135, 14, 225, '0.30 m') +
          guide('M45 38V43H247M135 38V88H247M225 38V163H247') +
          line('M254 43V163M250 43H258M250 88H258M250 163H258', grey, 1.2) +
          txt(290, 71, '0.15 m') +
          txt(290, 130, '0.25 m') +
          dot(45, 43, 4) +
          dot(135, 88, 4) +
          dot(225, 163, 4) +
          txt(30, 48, 'A') +
          txt(120, 93, 'B') +
          txt(210, 167, 'C')
      )
    case 'P05-2_3':
      return fig(
        '从斜面顶端水平抛出，轨迹与斜面相交于下方一点',
        181,
        '<path d="M39 32L223 170H39Z" fill="' +
          pale +
          '"/>' +
          line('M39 32L223 170', ink, 2) +
          guide('M39 32H269') +
          arrow(39, 32, 124, 32, sea) +
          txt(90, 21, '8 m/s', sea) +
          line('M39 32Q115 32 191 146', fire, 2.2, '5 3') +
          dot(39, 32, 4, ink) +
          dot(191, 146, 3) +
          line('M39 134H175M139 134A36 36 0 0 1 146.2 112.4', grey, 1.2) +
          txt(125, 124, 'θ', sea) +
          txt(235, 150, '落点') +
          txt(270, 26, '水平线', grey)
      )
    case 'P08-2_3':
      return fig(
        '向右拉力随位移的图像，从 6 N 线性减小至零，4 m 后保持零',
        149,
        arrow(42, 127, 42, 12) +
          arrow(26, 113, 313, 113) +
          txt(53, 21, '拉力 F (N)', ink, 'start') +
          txt(305, 135, 'x (m)') +
          line('M42 38L234 113H285', sea, 2.7) +
          dot(42, 38) +
          dot(234, 113) +
          txt(28, 43, 6) +
          txt(29, 132, 0) +
          txt(234, 133, 4)
      )
    case 'P11-2_1':
      return fig(
        '6 Ω 和 3 Ω 电阻并联后与 4 Ω 电阻串联，电源为 12 V',
        170,
        line('M35 140V73H81M81 39H187V104H81ZM187 73H294V140H169M158 140H35M158 123V157M169 131V149') +
          res(134, 39, '6 Ω') +
          res(134, 104, '3 Ω') +
          res(240, 73, '4 Ω') +
          dot(81, 73, 2.5, ink) +
          dot(187, 73, 2.5, ink) +
          txt(144, 137, '+') +
          txt(205, 159, '12 V')
      )
    case 'P11-3_3':
      return fig(
        '左图电流表内接，右图电流表外接，分别表示两种伏安法测量电路',
        147,
        line('M10 90H155M26 90V40H141V90M175 90H320M224 90V40H306V90') +
          dot(26, 90, 2.5, ink) +
          dot(141, 90, 2.5, ink) +
          dot(224, 90, 2.5, ink) +
          dot(306, 90, 2.5, ink) +
          meter(84, 40, 'V') +
          meter(54, 90, 'A') +
          res(104, 90, 'R') +
          meter(265, 40, 'V') +
          meter(199, 90, 'A') +
          res(265, 90, 'R') +
          txt(83, 128, '电流表内接') +
          txt(248, 128, '电流表外接') +
          guide('M165 19V132')
      )
    case 'P16-2_3': {
      const wave = (dx) =>
        repeat(
          273,
          (i) =>
            (i ? 'L' : 'M') +
            (28 + i) +
            ' ' +
            (91 + 30 * Math.sin(((i - 117 - dx) * Math.PI) / 72)).toFixed(2)
        )
      return fig(
        '两帧波形，虚线相对于实线向右平移四分之一波长。初始时 P 向下振动',
        171,
        arrow(21, 91, 314, 91) +
          arrow(28, 133, 28, 41) +
          txt(16, 42, 'y') +
          txt(316, 108, 'x') +
          line('M46 18H70', sea, 2.3) +
          txt(79, 23, '0 s', ink, 'start') +
          line('M146 18H172', fire, 2, '5 4') +
          txt(180, 23, '0.5 s', ink, 'start') +
          line(wave(0), sea, 2.2) +
          line(wave(36), fire, 1.9, '5 4') +
          dot(145, 91, 3, ink) +
          arrow(145, 96, 145, 123) +
          txt(155, 85, 'P') +
          dim(109, 142, 253, '8 m')
      )
    }
    case 'P17-1_2':
      return fig(
        '玻璃内的光线与上表面成 30°，反射后射到右侧面，未画出射光线',
        159,
        box(22, 32, 245, 112, pale, ink) +
          txt(158, 21, '空气') +
          txt(143, 129, '玻璃 n = √2') +
          guide('M146 25V95M221 101.86H307') +
          arrow(40, 93.2, 146, 32, fire) +
          arrow(146, 32, 267, 101.86, fire) +
          line('M113 32A33 33 0 0 0 117.42 48.5', sea) +
          txt(94, 51, '30°', sea) +
          txt(293, 75, '空气') +
          dot(267, 101.86, 2.7, fire)
      )
    case 'P31-1_3':
      return fig(
        '甲向右撞上乙，碰撞处之后有长一米的粗糙段，右端为固定弹簧',
        136,
        line('M11 83H310V30', ink, 2) +
          box(94, 83, 101, 8, sand, fire) +
          repeat(10, (i) => line('M' + (96 + 10 * i) + ' 90l5 -6', fire, 1.1)) +
          box(19, 58, 24, 25, pale) +
          txt(31, 76, '甲') +
          box(82, 53, 24, 30, sand) +
          txt(94, 73, '乙') +
          arrow(31, 46, 76, 46, sea) +
          txt(52, 34, '9 m/s', sea) +
          line('M227 67H236l3 -9' + repeat(5, () => 'l6 18l6 -18') + 'l3 9H310', ink, 1.7) +
          txt(265, 43, '75 N/m') +
          dim(94, 104, 195, '粗糙段 1.0 m') +
          txt(252, 109, '光滑', grey)
      )
    case 'P31-3_3':
      return fig(
        '小球沿左半圆内壁向上运动，最高点水平向右飞出，地面标注接收区两端',
        198,
        line('M119 135A54 54 0 0 1 119 27', sea, 3) +
          line('M37 135H307') +
          guide('M119 27V135M119 81H65M191 135V151M263 135V169') +
          txt(127, 87, 'R = 0.90 m', ink, 'start') +
          dot(119, 81, 2, ink) +
          dot(119, 27, 3) +
          dot(119, 135, 3) +
          arrow(119, 27, 190, 27, fire) +
          txt(167, 17, '水平飞出', fire) +
          arrow(160, 128, 124, 128, sea) +
          box(191, 131, 72, 8, sand, fire) +
          txt(227, 120, '接收区', fire) +
          dim(119, 148, 191, '1.20 m') +
          dim(119, 172, 263, '2.40 m')
      )
    case 'P32-1_3':
      return fig(
        '正离子沿 x 轴正向射入垂直纸面向里的磁场，右侧为沿负 y 轴的电场',
        185,
        box(78, 30, 105, 114, pale, 'none') +
          box(183, 30, 121, 114, sand, 'none') +
          repeat(12, (i) => {
            const x = 98 + 32 * (i % 3),
              y = 44 + 24 * Math.floor(i / 3)
            return line('M' + (x - 4) + ' ' + (y - 4) + 'l8 8m0 -8l-8 8', sea, 1.4)
          }) +
          repeat(3, (i) => arrow(207 + i * 38, 43, 207 + i * 38, 105, fire)) +
          guide('M183 24V153') +
          arrow(78, 148, 78, 11) +
          arrow(19, 130, 316, 130) +
          arrow(19, 130, 74, 130, fire) +
          dot(19, 130, 4, fire) +
          txt(40, 114, '+q', fire) +
          txt(65, 146, 'O') +
          txt(316, 147, 'x') +
          txt(65, 18, 'y') +
          txt(131, 21, '磁场 B', sea) +
          txt(245, 21, '电场 E', fire) +
          dim(78, 156, 183, '0.080 m')
      )
    default:
      return ''
  }
}
