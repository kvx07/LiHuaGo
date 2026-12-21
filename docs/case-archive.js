'use strict'
// 仅供调阅旧笔迹。保留 f411a07 的 20 套画稿，避免将旧坐标套在新版图层上。
// 只有对应小问确有笔迹且学生主动打开时才生成原图。
handlers.caseArchive = (trigger) => {
  if (!liveCase) return
  const { file, r } = liveCase
  const lines = r.scratch[file.tasks[r.pos].key]?.figure
  if (!lines?.length) return
  const holder = document.createElement('template')
  holder.innerHTML = archivedCaseImage(file, r.pos)
  const graphic = holder.content.querySelector('svg')
  showDrawing(graphic, 'figure', { title: '第 ' + (r.pos + 1) + ' 问 · 旧图笔迹', lines, trigger })
}

const archivedCaseArt = []
function archivedCaseImage(file, step = -1) {
  const raw = archivedCaseArt[file.i](file.art, file.alt, step)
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
  archivedCaseArt[0] = ({ v, u, L }, alt, j) =>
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
  archivedCaseArt[1] = ({ m, M, d, u }, alt, j) =>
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
  archivedCaseArt[2] = ({ r, h, x }, alt, j) =>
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
  archivedCaseArt[3] = ({ k }, alt, j) =>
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
  archivedCaseArt[4] = ({ U, B, d }, alt, j) =>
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
  archivedCaseArt[5] = ({ m, u }, alt, j) =>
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
  archivedCaseArt[6] = ({ E, k }, alt, j) => {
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
  archivedCaseArt[7] = ({ L, t: dt, dir }, alt, j) => {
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
  archivedCaseArt[8] = ({ m, V, t: temp }, alt, j) => {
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
  archivedCaseArt[9] = ({ n, f }, alt, j) => {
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
  archivedCaseArt[10] = ({ ion, c }, alt, j) =>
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
  archivedCaseArt[11] = ({ ion, V }, alt, j) =>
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
  archivedCaseArt[12] = ({ eq, h }, alt, j) =>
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
  archivedCaseArt[13] = ({ V, c }, alt) => {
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
  archivedCaseArt[14] = ({ eff, Q }, alt, j) =>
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
  archivedCaseArt[15] = ({ k, d }, alt, j) =>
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
  archivedCaseArt[16] = (art, alt, j) => {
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
  archivedCaseArt[17] = ({ m }, alt, j) => {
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
  archivedCaseArt[18] = ({ n, acid }, alt, j) =>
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
  archivedCaseArt[19] = ({ v, w }, alt, j) =>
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
