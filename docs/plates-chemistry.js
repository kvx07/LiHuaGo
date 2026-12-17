'use strict'
function chemistrySupplement(q) {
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
    flow,
    compare,
  } = plateKit
  const k = q.key
  const tube = (x, y, solution = sky) =>
    g(
      x,
      y,
      p('M-12 27H12V75A12 12 0 0 1 -12 75Z', 'none', 0, solution) +
        p('M-16 0H-12V75A12 12 0 0 0 12 75V0H16', ink, 1.6) +
        l(-11, 27, 11, 27, gray, 1)
    )
  const flask = (x, y, z) =>
    g(
      x,
      y,
      p('M-21 6Q-30 23 -17 29H17Q30 23 21 6Z', 'none', 0, sky) +
        p('M-10 -45H-7V-18C-7 -12 -31 -7 -24 19Q-21 29 -16 29H16Q21 29 24 19C31 -7 7 -12 7 -18V-45H10', ink) +
        l(-8, -30, 8, -30, rust, 1.5) +
        l(-20, 6, 20, 6, blue, 1),
      0,
      z
    )
  const bottle = (x, y, open = false) =>
    g(
      x,
      y,
      b(-25, -10, 50, 44, '#eaf2b9', 'none') +
        p('M-14 -37H-11V-25L-25 -14V35H25V-14L11 -25V-37H14', ink) +
        (open ? '' : b(-12, -46, 24, 14, warm, ink, 2)) +
        l(-24, -10, 24, -10, teal, 1.2)
    )
  const sun = (x, y) =>
    g(
      x,
      y,
      o(0, 0, 9, '#fff3b8', '#b18321') + rep(8, (i) => g(0, 0, l(13, 0, 18, 0, '#b18321', 1.6), i * 45))
    )
  const circle = (x, y, s, f = pale, c = teal, r = 22) => o(x, y, r, f, c) + t(x, y + 5, s, c, 14)
  const salt = (x, y, n = 3) =>
    g(
      x,
      y,
      rep(n, (j) => rep(n, (i) => particle(i * 23, j * 23, (i + j) % 2 ? '+' : '−', 10)))
    )
  const pair = (x, y, a, c) =>
    g(x, y, l(-23, 0, 23, 0, ink, 2) + circle(-23, 0, a, pale, teal, 16) + circle(23, 0, c, warm, rust, 16))
  const atoms = (x, y, units) =>
    g(
      x,
      y,
      rep(units.length - 1, (i) => l(42 * i, 0, 42 * (i + 1), 0, gray, 2.8)) +
        units
          .map((symbol, i) => circle(42 * i, 0, symbol, i % 2 ? sky : pale, i % 2 ? blue : teal, 16))
          .join('')
    )
  const triangle = (x, y, a, c, d) =>
    g(
      x,
      y,
      p('M-26 12L0 -10L26 12', gray, 2.6) +
        circle(-28, 13, a, sky, blue, 12) +
        circle(0, -10, c, warm, rust, 16) +
        circle(28, 13, d, sky, blue, 12)
    )
  const process = (title, labels) =>
    pic(
      title,
      rep(4, (i) => {
        const x = 51 + i * 86
        return (
          b(x - 37, 36, 74, 55, i === 3 ? warm : pale, 'none', 5) +
          t(x, 68, labels[i], i === 3 ? rust : teal, 13) +
          (i < 3 ? arrow(x + 38, 63, x + 48, 63, gray, 1.2) : '')
        )
      }),
      125
    )
  const gas = (left, right, formula = '气体') =>
    pic(
      '气体容器及给定数据',
      b(32, 26, 112, 90, 'none', ink, 9) +
        rep(12, (i) =>
          o(46 + (i % 4) * 26 + (i % 3) * 3, 38 + Math.floor(i / 4) * 28 + (i % 3) * 4, 4, sky, blue)
        ) +
        t(88, 138, formula, teal) +
        lab(249, 45, left, 160) +
        lab(249, 93, right, 160, true)
    )
  const nuclide = (x, y, s, m, z, charge = '') =>
    g(
      x,
      y,
      t(0, 8, s, teal, 28) +
        t(-21, -9, m, ink, 14, 'end') +
        t(-21, 15, z, ink, 14, 'end') +
        (charge ? t(19, -10, charge, rust, 15, 'start') : '')
    )
  const sampleList = (title, labels) =>
    pic(
      title,
      rep(labels.length, (i) => {
        const x = 180 + (i - (labels.length - 1) / 2) * (340 / labels.length)
        return tube(x, 19, [pale, sky, warm, '#f0eefb'][i]) + t(x, 131, labels[i], ink, 13)
      }),
      150
    )
  const choiceGrid = (title, values) =>
    pic(
      title,
      rep(4, (i) => lab(95 + (i % 2) * 170, 35 + Math.floor(i / 2) * 51, values[i], 145, false, 14)),
      122
    )
  const carbonRing = (x, y, r = 26) =>
    g(x, y, p('M0 -30L26 -15V15L0 30L-26 15V-15Z', ink, 1.8) + o(0, 0, 16, 'none', teal), 0, r / 30)
  switch (k) {
    case 'C01-1_0':
      return pic(
        '待分类的四份样品',
        cup(14, 39, 61, 57, 0.7, '#f2f9fc') +
          b(108, 39, 55, 57, sky, ink) +
          rep(5, (i) => o(118 + (i % 3) * 16, 52 + Math.floor(i / 3) * 23 + (i % 2) * 6, 3, pale, teal)) +
          cup(197, 39, 59, 57, 0.67) +
          b(205, 48, 17, 20, white, blue, 2) +
          b(226, 53, 20, 19, '#e4f4ff', blue, 2) +
          ellipse(313, 92, 33, 6, pale, gray) +
          rep(12, (i) =>
            o(295 + 8 * (i % 6), 78 + Math.floor(i / 6) * 9 - 3 * (i % 2), 5, i % 3 ? gray : rust, ink, 1)
          ) +
          ['石灰水', '空气', '冰和水', '铁粉与铁锈']
            .map((s, i) => t([44, 135, 227, 313][i], 125, s, ink, 13))
            .join(''),
        146
      )
    case 'C01-1_1':
      return process('按要求一步转化', ['单质', '碱性氧化物', '碱', '盐'])
    case 'C01-1_3':
      return pic(
        '含水溶性盐的氢氧化铁胶体',
        cup(36, 16, 118, 113, 0.85, '#fce2cd') +
          rep(8, (i) =>
            o(55 + (i % 3) * 36, 48 + Math.floor(i / 3) * 29 + 4 * (i % 2), 6, '#cf713f', '#95401f')
          ) +
          rep(8, (i) =>
            o(70 + (i % 3) * 30, 62 + Math.floor(i / 3) * 23 + 2 * (i % 2), 2, i % 2 ? teal : blue, 'none')
          ) +
          lab(251, 42, 'Fe(OH)₃ 胶粒', 145, true) +
          t(252, 82, '混有少量 NaCl') +
          t(252, 113, '目标 · 除盐留胶', teal, 13)
      )
    case 'C01-2_0':
      return pic(
        '四种常温下的样品示意',
        rep(4, (i) => ellipse(50 + 87 * i, 97, 37, 8, white, gray)) +
          p('M29 83l8 -18 23 -4 9 15 -4 13h-32Z', blue, 1.5, sky) +
          rep(3, (i) => ellipse(137, 80 - i * 6, 20, 8, 'none', rust)) +
          p('M157 68q7 -12 -4 -25', rust, 2) +
          rep(5, (i) => b(205 + 12 * (i % 3), 68 + Math.floor(i / 3) * 12, 11, 11, pale, teal, 1)) +
          g(309, 72, b(-16, -17, 33, 36, sky, blue, 3), -15) +
          ['蔗糖', '铜丝', 'NaCl', '干冰'].map((s, i) => t(50 + 87 * i, 126, s)).join(''),
        145
      )
    case 'C01-2_1':
      return pic(
        '两种试剂混合，目标净离子方程式',
        g(78, 13, tube(0, 0, pale), -24, 0.73) +
          g(276, 13, tube(0, 0, warm), 24, 0.73) +
          arrow(112, 75, 145, 89) +
          arrow(244, 75, 214, 89) +
          cup(149, 38, 61, 66, 0.65) +
          t(180, 134, 'H⁺ + OH⁻ → H₂O', teal, 16)
      )
    case 'C01-3_0':
      return pic(
        '无色透明溶液的题设限制',
        cup(49, 25, 87, 94, 0.77, '#f4fafb') +
          t(93, 87, '？', teal, 22) +
          lab(243, 44, '无色透明', 121) +
          lab(243, 96, '大量共存', 121, true),
        143
      )
    case 'C01-3_1':
      return pic(
        '紫色石蕊在待测液中的颜色变化',
        tube(84, 13, '#cfc0e4') +
          tube(276, 13, '#efa09b') +
          arrow(123, 58, 236, 58, gray) +
          t(180, 40, '加入待测液', teal, 13) +
          t(84, 129, '紫色石蕊') +
          t(276, 129, '变红', rust)
      )
    case 'C02-1_0':
      return pic(
        '钠与硫酸铜水溶液接触之前',
        cup(95, 52, 112, 78, 0.74, '#b3dff6') +
          b(141, 14, 18, 16, '#e4edef', ink, 2) +
          arrow(150, 35, 150, 64, gray) +
          t(180, 26, 'Na', teal) +
          t(150, 109, 'CuSO₄(aq)', blue, 15) +
          t(271, 94, '现象？', rust)
      )
    case 'C02-2_0':
      return pic(
        '新制氯水作用于布条前后',
        bottle(61, 74) +
          p('M110 42h67v53h-67Z', rust, 1.6, '#e98868') +
          arrow(194, 67, 235, 67) +
          p('M250 42h67v53h-67Z', gray, 1.5, '#fffaf4') +
          t(60, 134, '新制氯水') +
          t(143, 124, '有色布条', rust) +
          t(283, 124, '褪色', gray)
      )
    case 'C02-2_1':
      return pic(
        '避光密闭与敞口光照的两瓶氯水',
        split() +
          b(31, 11, 113, 99, '#e6e9e6', 'none', 5) +
          bottle(87, 69) +
          bottle(257, 69, true) +
          sun(309, 28) +
          t(86, 133, '密闭避光 · 新制', ink, 13) +
          t(268, 133, '敞口 · 长期光照', ink, 13)
      )
    case 'C02-3_0':
      return pic(
        '按化学式追踪氧原子',
        lab(70, 66, '0.20 mol', 106) +
          t(190, 74, 'Al₂(SO₄)₃', ink, 23) +
          arrow(255, 66, 287, 66, gray) +
          circle(316, 66, 'O', warm, rust, 19) +
          t(316, 112, '？ mol', rust),
        133
      )
    case 'C02-3_1':
      return pic(
        '水分子的元素组成与给定原子序数',
        triangle(83, 64, 'H', 'O', 'H') +
          t(83, 128, '9.0 g H₂O') +
          t(247, 41, '原子序数', teal) +
          t(247, 72, 'H  1　　O  8') +
          lab(247, 113, '电子 ？ mol', 122, true)
      )
    case 'C02-3_2':
      return pic(
        '混合气体中两种分子的构成示意',
        atoms(42, 42, ['O', 'O']) +
          triangle(67, 98, 'O', 'O', 'O') +
          lab(231, 42, '质量合计 16.0 g', 174) +
          lab(231, 100, '分子总数 0.40Nₐ', 174, true)
      )
    case 'C02-4_0':
      return pic(
        '比较取样条件和物质状态',
        b(31, 26, 303, 85, 'none', ink, 6) +
          rep(4, (i) => l(66 + i * 75, 29, 66 + i * 75, 42, gray, 1.4)) +
          rep(4, (i) => t(66 + i * 75, 76, ['温度', '压强', '体积', '物态'][i], teal)) +
          t(180, 136, '目标 · 约 1 mol 分子', rust)
      )
    case 'C02-4_1':
      return gas('3.6 g · 2.4 L', 'Vₘ = 24.0 L/mol', '待求摩尔质量')
    case 'C02-4_2':
      return pic(
        '混合气体中 CO 和 CO₂ 的总体积与总质量',
        atoms(63, 45, ['C', 'O']) +
          atoms(43, 108, ['O', 'C', 'O']) +
          lab(251, 46, '合计 6.72 L', 145) +
          lab(251, 106, '合计 10.0 g', 145, true)
      )
    case 'C02-5_0':
      return pic(
        '用固体配制溶液所需的器材',
        flask(62, 76, 1.2) +
          cup(155, 44, 54, 65) +
          p('M260 95h78v14h-78ZM271 82h56v13h-56Z', ink, 1.4, pale) +
          b(272, 98, 33, 8, white, teal, 1) +
          t(62, 135, '容量瓶') +
          t(181, 135, '烧杯') +
          t(296, 135, '天平')
      )
    case 'C02-5_1':
      return pic(
        '可选的三种容量瓶',
        rep(
          3,
          (i) => flask(65 + i * 115, 75, [0.78, 1, 1.2][i]) + t(65 + i * 115, 137, [100, 250, 500][i] + ' mL')
        )
      )
    case 'C03-1_1':
      return pic(
        '氯化亚铁中混有少量氯化铁',
        cup(36, 30, 97, 90, 0.78, pale) +
          t(85, 84, '待提纯', teal) +
          lab(242, 50, 'FeCl₂ 溶液', 134) +
          lab(242, 98, '少量 FeCl₃', 134, true)
      )
    case 'C03-1_3':
      return pic(
        '待检验的铁盐溶液和可选试剂，位置不代表加入顺序',
        tube(66, 24, pale) +
          t(66, 136, '待测液') +
          bottle(196, 76) +
          t(196, 136, '新制氯水') +
          tube(302, 24, '#f2faf8') +
          t(302, 136, 'KSCN')
      )
    case 'C03-2_0':
      return compare(
        '支架两项性能要求',
        ['指标', '最低要求', '最高限值'],
        [
          ['抗拉强度', '400 MPa', '—'],
          ['年腐蚀深度', '—', '0.05 mm'],
        ]
      )
    case 'C04-1_0':
      return choiceGrid('四组比较对象', ['Na 与 Na⁺', 'O₂ 与 O₃', '金刚石与石墨', '¹²C 与 ¹⁴C'])
    case 'C04-1_1':
      return pic(
        '核素符号与离子所带电荷',
        nuclide(94, 67, 'Cl', 37, 17, '−') +
          lab(243, 68, '中子数 + 电子数', 154, true) +
          t(245, 108, '？', rust, 17),
        127
      )
    case 'C04-1_4':
      return compare(
        '两种核素的微粒信息',
        ['对象', '电子数', '中子数'],
        [
          ['X²⁺', '18', '质子数 + 2'],
          ['另一核素', '未给出', '比前者少 2'],
        ]
      )
    case 'C04-3_0':
      return pic(
        '分别检验离子键和共价键',
        ellipse(141, 66, 85, 46, pale, teal) +
          ellipse(220, 66, 85, 46, '#fbe3c466', rust) +
          t(105, 72, '离子键', teal) +
          t(256, 72, '共价键', rust) +
          t(180, 72, '？', ink, 21),
        135
      )
    case 'C04-3_1':
      return pic(
        '液态水沸腾，水蒸气逸出',
        cup(37, 26, 107, 98, 0.58) +
          rep(8, (i) => o(55 + (i % 4) * 23, 87 + 19 * Math.floor(i / 4), 3 + (i % 3), white, blue, 1)) +
          rep(3, (i) => p('M' + (62 + i * 28) + ' 50q-8 -8 0 -16t0 -16', blue, 1.7)) +
          t(254, 47, 'H₂O (l)', teal, 17) +
          arrow(254, 58, 254, 85) +
          t(254, 111, 'H₂O (g)', teal, 17)
      )
    case 'C04-3_2':
      return pic(
        '氯化铵化学式及样品物质的量',
        t(90, 65, 'NH₄Cl', teal, 25) +
          t(90, 97, '0.20 mol') +
          arrow(157, 73, 201, 73, gray) +
          lab(269, 46, 'N—H 键', 120) +
          t(269, 93, '共用电子数？', rust),
        130
      )
    case 'C04-3_3':
      return pic(
        '两种钠的含氧化合物和微粒总量',
        lab(79, 35, 'Na₂O₂', 105) +
          lab(79, 97, 'Na₂O', 105) +
          p('M138 35H153V97H138M153 66H180', gray, 1.5) +
          lab(264, 35, 'Na⁺  0.60 mol', 134, true) +
          lab(264, 97, 'O 原子 0.50 mol', 134, true),
        136
      )
    case 'C04-3_4':
      return pic(
        '需同时满足的两种结构变化',
        salt(56, 28) +
          pair(267, 53, 'X', 'Y') +
          split() +
          t(81, 124, '离子晶格破坏') +
          t(267, 124, '新共价键形成')
      )
    case 'C05-1_0':
      return pic(
        '向不同体系通入二氧化硫，比较反应性质',
        lab(180, 23, 'SO₂', 86, true) +
          rep(4, (i) => {
            const x = 53 + i * 85
            return (
              arrow(180, 42, x, 68, gray, 1.3) +
              lab(x, 96, ['品红', '酸性 KMnO₄', 'NaOH', '石蕊'][i], 80, false, 12)
            )
          }),
        132
      )
    case 'C05-3_0':
      return pic(
        '铵盐与碱共热，生成气体的检验',
        g(
          54,
          68,
          p('M0 -14H139M139 14H0A14 14 0 0 1 0 -14', ink, 1.8) + p('M-8 3q32 -13 66 7H-5Z', gray, 1, pale),
          6
        ) +
          arrow(204, 84, 249, 84, gray) +
          t(289, 88, '检验？', rust) +
          t(76, 28, '铵盐与碱') +
          l(77, 36, 81, 67, gray, 1.2) +
          t(82, 113, '加热', rust)
      )
    case 'C05-4_0':
      return pic(
        '光伏电池片与石英光纤的用途',
        split() +
          g(
            32,
            43,
            p('M0 63L17 0H125L108 63Z', blue, 2, sky) +
              rep(5, (i) => l(17 + 18 * i, 61, 34 + 18 * i, 2, blue, 1)) +
              rep(2, (i) => l(12 - i * 6, 21 + i * 21, 119 - i * 6, 21 + i * 21, blue, 1))
          ) +
          sun(47, 21) +
          p('M211 95C239 97 268 38 316 53', ink, 18) +
          p('M211 95C239 97 268 38 316 53', pale, 14) +
          p('M211 95C239 97 268 38 316 53', teal, 4) +
          ellipse(317, 53, 5, 8, sky, blue) +
          t(90, 133, '光伏电池') +
          t(266, 133, '石英光纤')
      )
    case 'C05-4_1':
      return pic(
        '氢氧化钠溶液瓶的磨口处',
        b(59, 63, 85, 65, pale, ink) +
          b(82, 33, 39, 30, white, ink, 0) +
          p('M74 18H129V34H119L113 51H91L85 34H74Z', ink, 1.6, sky) +
          t(102, 102, 'NaOH') +
          l(123, 42, 196, 42, rust) +
          t(249, 47, '磨口玻璃塞', rust) +
          t(246, 104, '长期存放', teal)
      )
    case 'C05-4_2':
      return pic(
        '硅酸盐组分与氧化物形式',
        lab(180, 28, 'Ca₂Al₂SiO₇', 149, false, 17) +
          rep(3, (i) => {
            const x = 71 + i * 109
            return arrow(180, 48, x, 77, gray) + lab(x, 102, ['CaO', 'Al₂O₃', 'SiO₂'][i], 78, true)
          }),
        137
      )
    case 'C06-3_0':
      return pic(
        '恒温恒容密闭容器中的可逆反应',
        b(32, 24, 296, 99, 'none', ink, 7) +
          lab(102, 73, '反应物', 100) +
          lab(258, 73, '生成物', 100, true) +
          arrow(162, 63, 198, 63, teal) +
          arrow(198, 83, 162, 83, rust) +
          t(180, 144, '达到平衡后', gray, 13),
        159
      )
    case 'C06-3_4':
      return pic(
        '恒温恒容下两种气体共存',
        b(35, 24, 290, 91, '#ffefdf', ink, 6) +
          rep(7, (i) => o(54 + i * 42, 39 + (i % 2) * 55, 4, '#ce754d', rust)) +
          b(76, 55, 206, 29, white, 'none', 3) +
          t(179, 76, '2NO₂(g) ⇌ N₂O₄(g)', ink, 17) +
          t(181, 139, '只有 NO₂ 显色', rust)
      )
    case 'C07-1_1':
      return pic(
        '分子式和四个待连接的碳原子',
        t(180, 36, 'C₄H₁₀', teal, 22) +
          rep(4, (i) => circle(69 + 74 * i, 84, 'C', pale, teal, 18)) +
          t(180, 134, '碳骨架怎样连接？', gray)
      )
    case 'C07-1_4':
      return pic(
        '未知烷烃的组成和取代信息',
        lab(87, 67, 'CₓH₁₂', 110, false, 17) +
          arrow(153, 67, 203, 67) +
          lab(271, 67, '一种一氯代物', 124, true) +
          t(177, 40, '取代', gray, 13),
        121
      )
    case 'C07-2_0':
      return pic(
        '用同一种试剂检验两份样品',
        tube(70, 23, '#f8fcfa') +
          tube(290, 23, '#f8fcfa') +
          lab(180, 33, '同一试剂', 96) +
          arrow(150, 55, 102, 75) +
          arrow(210, 55, 258, 75) +
          t(69, 134, '乙醇水溶液') +
          t(290, 134, '乙酸水溶液')
      )
    case 'C07-3_0':
      return pic(
        '判断不同物质能否水解及其产物',
        rep(4, (i) =>
          lab(80 + (i % 2) * 87, 41 + Math.floor(i / 2) * 53, ['淀粉', '油脂', '蛋白质', '葡萄糖'][i], 75)
        ) +
          arrow(213, 68, 273, 68) +
          t(243, 48, '完全水解', teal, 13) +
          circle(307, 68, '？', warm, rust),
        131
      )
    case 'C07-3_1':
      return pic(
        '油脂与蛋白质性质辨析',
        split() +
          drop(90, 43, '#b78320') +
          ellipse(90, 83, 48, 14, '#fff2b2', '#b78320') +
          ellipse(272, 63, 37, 48, warm, ink) +
          ellipse(272, 69, 29, 36, white, gray) +
          o(271, 76, 15, gold, '#ba761b') +
          t(90, 135, '油脂') +
          t(273, 135, '鸡蛋清中的蛋白质')
      )
    case 'C08-1_3':
      return pic(
        '从含四种杂质的粗盐到较纯的晶体',
        b(17, 14, 143, 117, pale, 'none', 6) +
          t(88, 39, '粗盐中的杂质', teal) +
          t(88, 64, '泥沙 · MgCl₂') +
          t(88, 90, 'CaCl₂ · Na₂SO₄') +
          arrow(171, 74, 233, 74, gray) +
          t(202, 55, '除杂', rust) +
          rep(7, (i) =>
            g(261 + (i % 4) * 19, 59 + 17 * Math.floor(i / 4), b(-8, -8, 16, 16, sky, blue, 1), i * 12)
          ) +
          t(292, 115, 'NaCl 晶体'),
        145
      )
    case 'C08-2_0':
      return pic(
        '两种石油加工过程',
        b(22, 38, 81, 65, '#f0e5cd', ink) +
          ellipse(62, 37, 40, 8, '#e6d9bc', ink) +
          t(62, 78, '石油') +
          arrow(112, 70, 206, 39, gray) +
          arrow(112, 70, 206, 104, gray) +
          lab(269, 39, '分馏', 107) +
          lab(269, 104, '裂化', 107, true)
      )
    case 'C08-2_1':
      return pic(
        '从氧化铝到金属铝',
        rep(7, (i) => o(40 + (i % 4) * 18, 56 + 17 * Math.floor(i / 4), 10, pale, teal)) +
          arrow(128, 64, 224, 64, gray) +
          t(176, 46, '工业制取', rust) +
          p('M245 78l10 -34h59l10 34Z', ink, 1.8, '#b8cdcf') +
          l(255, 52, 315, 52, white, 3) +
          t(68, 116, 'Al₂O₃') +
          t(283, 116, 'Al'),
        139
      )
    case 'C08-3_0':
      return pic(
        '农田、地表径流和附近水体',
        p('M16 82H154L220 123H16Z', teal, 1.3, pale) +
          rep(5, (i) => g(32 + i * 25, 80, p('M0 0v-33M0 -9L-8 -23M0 -16L9 -31', teal, 2))) +
          rep(3, (i) => wave(225, 94 + i * 12, 116, 29, 2, blue)) +
          arrow(151, 53, 226, 82, gray) +
          t(78, 27, '施用氮肥', teal) +
          t(285, 65, '水体', blue),
        143
      )
    case 'C09-1_0':
      return pic(
        '保持物态不变的同一放热反应',
        lab(72, 68, '反应物', 106) +
          lab(289, 68, '产物', 106, true) +
          arrow(135, 51, 225, 51, teal) +
          arrow(135, 89, 225, 89, rust) +
          t(180, 36, '未加催化剂', teal, 13) +
          t(180, 115, '使用催化剂', rust, 13),
        139
      )
    case 'C09-2_0':
      return pic(
        '给定正反应焓变，求逆向分解的热量',
        t(180, 34, '2CO(g) + O₂(g) → 2CO₂(g)', teal, 17) +
          lab(180, 67, 'ΔH = −566 kJ/mol', 179) +
          arrow(280, 105, 75, 105, rust) +
          t(180, 133, '分解 1 mol CO₂(g)', rust)
      )
    case 'C10-1_0':
      return pic(
        '同一时间内不同物质表示的反应速率',
        t(180, 44, 'N₂ + 3H₂ ⇌ 2NH₃', teal, 20) +
          lab(93, 83, 'v(H₂) = 0.12', 134) +
          lab(264, 83, 'v(NH₃) = ？', 134, true) +
          t(180, 130, '单位 mol/(L·min)', gray, 13)
      )
    case 'C10-2_0':
      return pic(
        '两种固体与气态二氧化碳共存',
        b(42, 15, 276, 119, white, ink) +
          rep(9, (i) => o(63 + 29 * i, 28 + 23 * (i % 2) + (i % 3) * 7, 4, sky, blue)) +
          t(180, 79, 'CO₂(g)', blue) +
          b(44, 92, 136, 40, pale, 'none', 0) +
          b(180, 92, 136, 40, warm, 'none', 0) +
          t(113, 118, 'CaCO₃(s)', teal) +
          t(244, 118, 'CaO(s)', rust)
      )
    case 'C10-3_1':
      return pic(
        '两气体摩尔分数组成及总压',
        o(89, 71, 48, pale, teal) +
          p('M89 71V23A48 48 0 1 1 47.43 95Z', rust, 1.5, warm) +
          t(106, 76, 'B', rust, 16) +
          t(66, 59, 'A', teal, 16) +
          t(242, 35, 'A(g) ⇌ 2B(g)', ink, 16) +
          lab(245, 75, '总压 9 bar', 127) +
          t(243, 119, 'x(B) = 2/3', rust)
      )
    case 'C10-4_0':
      return pic(
        '已达平衡的放热反应升温',
        lab(75, 67, '初始平衡', 114) +
          arrow(148, 67, 212, 67, rust) +
          t(180, 48, '升温', rust) +
          lab(286, 67, 'K 如何变？', 113, true) +
          t(180, 117, '正反应放热', teal),
        138
      )
    case 'C10-4_1':
      return pic(
        '求指定自由能变化对应的温度',
        lab(103, 40, 'ΔH = 60 kJ/mol', 174) +
          lab(103, 102, 'ΔS = 150 J/(mol·K)', 174) +
          p('M197 40H214V102H197M214 71H235', gray, 1.4) +
          t(288, 59, 'ΔG = 0', rust) +
          t(288, 92, 'T = ？', teal, 17)
      )
    case 'C11-1_0':
      return pic(
        '醋酸溶液中加入少量水',
        cup(48, 28, 93, 89, 0.63) +
          cup(229, 28, 93, 89, 0.72) +
          drop(183, 43) +
          arrow(156, 73, 213, 73) +
          t(183, 27, '加水', blue) +
          t(97, 139, '醋酸 0.1 mol/L') +
          t(274, 139, '恒温稀释', teal),
        156
      )
    case 'C11-1_1':
      return pic(
        '弱酸 HA 的分析浓度和测得的酸度',
        cup(46, 36, 100, 89, 0.78) +
          t(96, 92, 'HA', teal, 18) +
          lab(247, 44, '0.010 mol/L', 143) +
          lab(247, 95, 'pH = 3', 143, true)
      )
    case 'C11-2_0':
      return pic(
        '指定温度下的中性溶液',
        cup(43, 25, 102, 96, 0.71, '#f2f9fd') +
          t(94, 90, '中性', blue, 16) +
          lab(247, 50, 'Kw = 10⁻¹²', 127) +
          t(247, 100, 'pH = ？', rust, 17)
      )
    case 'C11-2_1':
      return pic(
        '弱酸与对应阴离子的常数',
        lab(79, 58, 'HA', 102) +
          lab(281, 58, 'A⁻', 102, true) +
          t(180, 42, '25 ℃', gray) +
          t(180, 74, 'Kw = 10⁻¹⁴') +
          t(79, 110, 'Kₐ = 2×10⁻⁵', teal) +
          t(281, 110, '水解常数？', rust),
        136
      )
    case 'C11-2_3':
      return pic(
        '二元弱酸的两级常数与酸式盐',
        t(180, 28, '25 ℃ · H₂A', teal) +
          lab(93, 64, 'Kₐ₁ = 10⁻³', 124) +
          lab(266, 64, 'Kₐ₂ = 10⁻⁸', 124) +
          t(180, 117, 'NaHA 溶液 0.1 mol/L', rust, 16),
        140
      )
    case 'C11-2_4':
      return pic(
        '弱酸钠盐的已知浓度与酸度',
        cup(51, 20, 94, 103, 0.75) +
          t(98, 89, 'NaA', teal, 17) +
          lab(244, 47, '0.100 mol/L', 142) +
          lab(244, 101, 'pH = 9.00', 142, true)
      )
    case 'C11-3_0':
      return pic(
        '碳酸钠溶液正负电荷的收支',
        lab(180, 31, 'Na₂CO₃(aq)', 139) +
          particle(79, 89, '+', 17) +
          particle(278, 89, '−', 17) +
          l(113, 89, 249, 89, gray, 1.3, '3 3') +
          t(79, 133, '正电荷总量') +
          t(278, 133, '负电荷总量')
      )
    case 'C11-3_1':
      return pic(
        '密闭体系中只加入碳酸氢钠和水',
        cup(44, 31, 110, 90, 0.8) +
          b(39, 24, 120, 9, warm, ink) +
          t(99, 88, 'NaHCO₃(aq)', teal) +
          t(249, 43, '密闭 · 无气体逸出', gray, 13) +
          lab(246, 86, 'c(Na⁺) = ？', 132, true)
      )
    case 'C11-3_2':
      return pic(
        '弱酸与盐的分析浓度相同',
        lab(80, 39, 'HA', 107) +
          lab(280, 39, 'NaA', 107) +
          t(180, 44, '等浓度', gray, 13) +
          arrow(80, 60, 130, 92) +
          arrow(280, 60, 230, 92) +
          lab(180, 113, '溶液呈酸性', 150, true)
      )
    case 'C11-3_3':
      return pic(
        '只用一种盐与水配制溶液',
        lab(88, 42, 'Na₂A', 111) +
          lab(88, 100, 'H₂O', 111) +
          arrow(156, 42, 214, 71, teal) +
          arrow(156, 100, 214, 71, teal) +
          cup(235, 23, 86, 101, 0.7) +
          t(278, 88, '溶液', blue)
      )
    case 'C11-5_0':
      return pic(
        '氯化银体系混合瞬间的离子浓度',
        rep(2, (i) =>
          g(
            89 + i * 180,
            0,
            cup(-44, 14, 88, 78, 0.78) + t(0, 63, i ? 'Cl⁻' : 'Ag⁺', blue, 17) + t(0, 115, '10⁻⁵ mol/L')
          )
        ) + t(180, 145, 'Kₛₚ(AgCl) = 1.8×10⁻¹⁰', teal),
        162
      )
    case 'C11-5_1':
      return pic(
        '氢氧化物在纯水中的溶解平衡',
        cup(35, 23, 114, 103, 0.83) +
          rep(13, (i) => o(44 + i * 8, 117 + (i % 2) * 4, 4, warm, rust, 1)) +
          t(94, 82, 's = ？', teal, 16) +
          lab(248, 51, 'M(OH)₂', 136, true) +
          t(248, 97, 'Kₛₚ = 4×10⁻¹²', teal)
      )

    case 'C13-2_0':
      return pic(
        '同一主族自上而下比较第一电离能',
        rep(4, (i) => b(47, 13 + i * 32, 61, 29, pale, teal, 2) + t(78, 33 + i * 32, '金属', teal, 12)) +
          arrow(126, 22, 126, 131, rust) +
          t(227, 58, '同一主族', teal, 15) +
          t(229, 92, '第一电离能 I₁ ？', rust)
      )
    case 'C13-2_4':
      return pic(
        '元素在第三周期的相邻关系',
        rep(
          3,
          (i) =>
            b(55 + 84 * i, 44, 80, 54, i === 1 ? warm : pale, i === 1 ? rust : teal) +
            t(95 + 84 * i, 76, ['左邻', 'X', '右邻'][i])
        ) +
          t(179, 28, '第三周期') +
          t(179, 129, 'X 的最高正化合价为 +5', rust)
      )
    case 'C14-1_1':
      return compare(
        '由电子域数判断分子空间结构',
        ['分子', '中心原子电子域', '空间结构'],
        [
          ['NH₃', '4', '？'],
          ['H₂O', '4', '？'],
        ]
      )
    case 'C14-1_2':
      return compare(
        '两种微粒中硫都连接三个氧',
        ['微粒', '连接氧原子数', '空间结构'],
        [
          ['SO₃²⁻', '3', '？'],
          ['SO₃', '3', '？'],
        ]
      )
    case 'C14-1_3':
      return pic(
        '氨与氢离子反应',
        lab(70, 52, 'NH₃', 92, false, 19) +
          t(135, 59, '+', gray, 20) +
          particle(170, 52, '+', 17) +
          t(170, 91, 'H⁺') +
          arrow(201, 52, 244, 52) +
          lab(296, 52, 'NH₄⁺', 88, true, 18) +
          t(179, 130, '比较杂化方式、构型与键角', gray, 13)
      )
    case 'C14-2_2':
      return pic(
        '比较一个碳原子周围的四个连接位置',
        rep(4, (i) => g(178, 75, l(16, 0, 39, 0, gray), 45 + 90 * i)) +
          circle(178, 75, 'C', pale, teal, 16) +
          rep(4, (i) => lab(178 + (i % 2 ? 60 : -60), 75 + (i < 2 ? -42 : 42), '？', 44, true)) +
          t(299, 81, '连接基团', gray, 13)
      )
    case 'C14-3_0':
      return choiceGrid('待判断极性的四个分子', ['NH₃', 'HCl', 'CO₂', 'H₂O'])
    case 'C14-3_1':
      return pic(
        '两种氢化物的相对沸点',
        split() +
          triangle(87, 64, 'H', 'O', 'H') +
          triangle(272, 64, 'H', 'S', 'H') +
          t(87, 119, 'H₂O · 较高', rust) +
          t(272, 119, 'H₂S · 较低', blue),
        141
      )
    case 'C15-1_0':
      return pic(
        '干冰从固态直接转为气态',
        rep(3, (i) => g(51 + i * 29, 81 - i * 9, b(-19, -19, 38, 38, sky, blue, 2), -15)) +
          arrow(142, 71, 217, 71, teal) +
          t(181, 48, '升华', teal) +
          [
            [254, 36],
            [315, 61],
            [262, 98],
          ]
            .map(([x, y]) => t(x, y, 'CO₂', blue, 14))
            .join('') +
          t(83, 135, '干冰') +
          t(277, 135, '气体')
      )
    case 'C15-1_1':
      return pic(
        '纯净物熔融前后导电性发生变化',
        lab(76, 50, '固态', 102) +
          arrow(141, 50, 218, 50, rust) +
          t(180, 31, '熔融', rust) +
          lab(282, 50, '液态', 102, true) +
          t(76, 102, '几乎不导电') +
          t(282, 102, '离子移动导电'),
        129
      )
    case 'C15-1_4':
      return pic(
        '两种碳单质在相同条件下的导电性',
        split() +
          rep(4, (i) => g(89, 42 + i * 13, p('M-55 4L-22 -7H55L22 4Z', ink, 1.5, '#cadada'))) +
          p('M217 51L238 28H304L325 51L271 103Z', blue, 1.5, sky) +
          p('M217 51H325M271 103L248 51L260 28M271 103L296 51L282 28', blue, 1.1) +
          t(91, 135, '石墨 · 沿层面导电', teal, 13) +
          t(270, 135, '金刚石 · 几乎不导电', teal, 13)
      )
    case 'C15-3_1':
      return pic(
        '单质晶胞与晶胞中原子总数',
        p('M41 51L75 24H147V95L113 122H41Z', teal, 1.6, pale) +
          p('M41 51H113V122M113 51L147 24', teal, 1.6) +
          p('M41 122L75 95H147M75 95V24', gray, 1.1, 'none', '3 4') +
          lab(251, 40, '每胞 4 个原子', 139) +
          t(250, 85, 'M = 60 g/mol') +
          t(250, 117, '晶胞质量？', rust)
      )
    case 'C15-3_3':
      return pic(
        '理想与实际晶体的质量和体积比较',
        b(32, 24, 104, 77, pale, teal) +
          b(224, 24, 104, 77, warm, rust) +
          t(84, 57, '理想 MO', teal) +
          t(84, 83, 'ρ') +
          t(276, 57, 'M 位有空缺', rust) +
          t(276, 83, '0.96ρ') +
          arrow(147, 61, 213, 61, gray) +
          t(180, 134, '晶胞体积不变')
      )
    case 'C15-5_1':
      return pic(
        '配合物化学式中待求价态的钴',
        t(180, 64, '[Co(NH₃)₅Cl]Cl₂', ink, 25) +
          arrow(126, 100, 126, 73, rust) +
          t(114, 124, 'Co 的化合价？', rust),
        144
      )
    case 'C16-1_2':
      return pic(
        '已知的两种结构单元，未给出连接方式',
        carbonRing(85, 78, 31) +
          t(180, 30, 'C₉H₁₀O₂', teal, 19) +
          t(269, 85, '—COOH', ink, 19) +
          t(85, 134, '一个苯环') +
          t(267, 134, '一个羧基')
      )
    case 'C16-3_0':
      return pic(
        '两种互溶液体的给定性质',
        cup(43, 16, 101, 108, 0.79) +
          t(94, 79, '混合液', blue) +
          lab(245, 32, '沸点相差大', 153) +
          lab(245, 75, '受热稳定', 153) +
          lab(245, 118, '不形成共沸物', 153)
      )
    case 'C17-1_3':
      return pic(
        '由烷烃碳骨架枚举一氯代物',
        lab(72, 36, 'C₅H₁₂', 104, false, 17) +
          arrow(137, 36, 212, 36) +
          lab(281, 36, 'C₅H₁₁Cl', 117, true, 17) +
          rep(5, (i) => circle(60 + i * 60, 98, 'C', pale, teal, 16)) +
          t(180, 140, '先列不重复的碳骨架', gray, 13),
        155
      )
    case 'C17-2_0':
      return pic(
        '从双键两端分别比较连接的基团',
        t(180, 80, 'C = C', ink, 23) +
          rep(4, (i) => {
            const d = i % 2 ? 1 : -1,
              h = i < 2 ? -1 : 1
            return (
              l(180 + d * 30, 73 + h * 8, 180 + d * 76, 73 + h * 33, gray) +
              lab(180 + d * 103, 73 + h * 39, '？', 46)
            )
          })
      )
    case 'C17-3_1':
      return pic(
        '烷基苯与给定的氧化条件',
        carbonRing(54, 76, 31) +
          l(80, 61, 102, 49) +
          t(117, 52, 'R', ink, 18) +
          arrow(139, 71, 221, 71) +
          t(180, 42, '酸性 KMnO₄', teal, 13) +
          t(180, 98, '加热', rust) +
          carbonRing(265, 76, 31) +
          l(291, 61, 304, 52) +
          t(327, 50, 'COOH', ink, 13) +
          t(181, 135, '比较各侧链的反应条件', gray, 13)
      )
    case 'C17-3_4':
      return pic(
        '二甲苯 A 的环上取代位置待定',
        carbonRing(83, 85, 32) +
          l(83, 53, 83, 33) +
          t(83, 23, 'CH₃', ink, 15) +
          rep(6, (i) =>
            t(
              83 + 46 * Math.sin((i * Math.PI) / 3) + (i === 0 ? 16 : 0),
              90 - 45 * Math.cos((i * Math.PI) / 3),
              i + 1,
              teal,
              12
            )
          ) +
          t(252, 32, '环上一氯代物种数') +
          lab(251, 73, 'A · 3 种', 116) +
          lab(251, 116, 'B · 2 种', 116, true)
      )
    case 'C18-1_1':
      return pic(
        '检查卤素所在碳与相邻碳上的取代基',
        atoms(139, 76, ['C', 'C']) +
          l(197, 76, 237, 76) +
          t(254, 81, 'Br', rust, 18) +
          p('M139 59V32M139 93V121M122 76H92M181 59V32M181 93V121', gray, 1.5) +
          t(51, 81, '相邻碳', teal, 13) +
          arrow(70, 89, 121, 86, teal)
      )
    case 'C18-2_0':
      return pic(
        '同一待测物分别进行两项检验',
        lab(70, 71, '待测物', 95) +
          arrow(129, 71, 195, 37) +
          arrow(129, 71, 195, 106) +
          t(269, 31, 'NaOH 溶液') +
          t(269, 53, '酸碱反应', teal) +
          t(269, 99, 'FeCl₃ 溶液') +
          t(269, 121, '显紫色', '#73579b')
      )
    case 'C18-2_1':
      return pic(
        '在给定氧化条件下判断能否生成酮',
        lab(65, 67, '醇', 83) +
          arrow(119, 67, 225, 67) +
          t(172, 46, 'Cu、O₂', teal) +
          t(172, 94, '保持碳骨架', gray, 13) +
          t(285, 73, '酮 ？', rust, 20),
        130
      )
    case 'C18-2_4':
      return pic(
        '有机物中的结构单元与碱消耗量',
        carbonRing(65, 56, 27) +
          t(165, 60, '—COOH', ink, 18) +
          t(279, 60, '2 × —OH', ink, 18) +
          lab(103, 116, '样品 0.10 mol', 144) +
          lab(262, 116, 'NaOH 0.20 mol', 145, true)
      )
    case 'C18-4_0':
      return pic(
        '等物质的量的酯比较耗碱量',
        lab(69, 60, '1 mol 酯', 104) +
          arrow(130, 60, 218, 60) +
          t(173, 40, '充分加热', teal, 13) +
          lab(284, 60, '2 mol NaOH', 122, true) +
          t(180, 112, '比较不同酯的耗碱量', gray, 13),
        132
      )
    case 'C18-4_1':
      return pic(
        '链状饱和一元羧酸酯的结构骨架',
        t(180, 29, 'C₄H₈O₂', teal, 18) +
          t(180, 92, 'R — C — O — R′', ink, 19) +
          p('M151 73V58M157 73V58', ink) +
          t(154, 53, 'O', ink, 17) +
          t(180, 130, '共 4 个碳原子，R 也可以是 H', gray, 13),
        149
      )
    case 'C19-1_0':
      return compare(
        '等物质的量的两种二糖分别完全水解',
        ['起始糖', '处理', '所得葡萄糖'],
        [
          ['蔗糖 n mol', '完全水解', '？'],
          ['麦芽糖 n mol', '完全水解', '？'],
        ]
      )
    case 'C19-1_4':
      return compare(
        '等质量样品的两种处理方式',
        ['样品', '处理', '摩尔质量'],
        [
          ['葡萄糖 m g', '配成溶液', '180 g/mol'],
          ['淀粉 m g', '完全水解', '链节 162 g/mol'],
        ]
      )
    case 'C19-2_4':
      return pic(
        '两种氨基酸残基数相同的开链多肽',
        lab(92, 32, '甘氨酸 · 75', 135) +
          lab(268, 32, '丙氨酸 · 89', 135, true) +
          arrow(92, 53, 139, 82) +
          arrow(268, 53, 221, 82) +
          t(180, 70, '等数目', gray, 13) +
          lab(180, 111, '开链多肽 · 658', 165)
      )
    case 'C19-3_1':
      return pic(
        '核苷酸组成与检测到的糖和碱基',
        circle(54, 55, '磷酸', pale, teal, 25) +
          l(80, 55, 121, 55) +
          p('M121 46L155 22L188 46L175 83H133Z', blue, 1.7, sky) +
          t(155, 60, '五碳糖', blue, 13) +
          l(188, 55, 220, 55) +
          lab(278, 55, '含氮碱基', 116, true) +
          t(180, 125, '检出核糖与尿嘧啶', teal),
        143
      )
    case 'C21-1_0':
      return pic(
        '碳酸钠除钙后需要检验的盐水',
        cup(36, 40, 110, 83, 0.77) +
          t(92, 90, '粗盐水') +
          drop(90, 27) +
          arrow(153, 80, 204, 80, gray) +
          lab(264, 43, 'Na₂CO₃', 111) +
          t(269, 103, 'Ca²⁺ 除尽？', rust)
      )
    case 'C21-1_1':
      return pic(
        '用碳酸钠溶液沉淀给定物质的量的钙离子',
        cup(32, 31, 106, 91, 0.77) +
          t(83, 78, 'Ca²⁺', blue, 16) +
          t(83, 104, '0.020 mol') +
          arrow(211, 77, 152, 77, gray) +
          t(272, 43, 'Na₂CO₃', teal, 17) +
          t(272, 72, '0.50 mol/L') +
          t(272, 108, '？ mL', rust)
      )
    case 'C21-1_2':
      return flow(
        '干盐样与称得的沉淀',
        ['干盐样', '加 Na₂CO₃', '干沉淀'],
        ['10.00 g', '足量', '1.00 g'],
        ['NaCl、CaCl₂', '溶于水后', '洗涤、干燥']
      )
    case 'C21-1_3':
      return pic(
        '盐样经除钙和蒸发后得到氯化钠晶体',
        lab(85, 39, 'NaCl  5.85 g', 131) +
          lab(85, 99, 'CaCl₂  1.11 g', 131) +
          arrow(159, 70, 229, 70, gray) +
          t(195, 48, '除钙', teal) +
          t(195, 96, '蒸发', teal) +
          t(286, 60, 'NaCl', rust, 17) +
          t(286, 88, '6.318 g'),
        137
      )
    case 'C21-1_4':
      return pic(
        '检验提前加酸的提议',
        lab(81, 30, '过量 BaCl₂', 129) +
          arrow(159, 30, 204, 30) +
          lab(278, 30, '过量 Na₂CO₃', 129) +
          arrow(278, 51, 278, 83) +
          lab(278, 107, '提出先加酸', 129, true) +
          arrow(204, 107, 159, 107, rust) +
          lab(81, 107, '再过滤？', 129, true),
        144
      )
    case 'C22-1_0':
      return pic(
        '餐盒上标注的降解条件',
        p('M35 54H162L149 108H47Z', ink, 1.8, warm) +
          b(26, 42, 143, 16, pale, teal, 5) +
          b(61, 69, 75, 27, white, teal) +
          t(98, 88, '可降解', teal, 13) +
          l(136, 81, 208, 81, gray) +
          t(268, 60, '标称条件') +
          lab(268, 90, '工业堆肥', 119, true)
      )
    case 'C22-1_1':
      return pic(
        '重复使用容器的一次生产与多次清洗',
        b(22, 34, 109, 64, pale, teal) +
          b(16, 25, 120, 14, white, teal) +
          t(76, 73, '生产 900 g') +
          arrow(149, 61, 214, 61) +
          drop(280, 35) +
          ellipse(280, 65, 49, 10, sky, blue) +
          t(279, 101, '清洗 8 g/次', blue) +
          t(181, 135, '服务 30 次 · 二氧化碳当量', gray, 13)
      )
    case 'C22-1_2':
      return pic(
        '总用料与运输排放',
        b(28, 40, 304, 46, pale, teal) +
          b(210, 40, 122, 46, warm, rust) +
          t(119, 68, '原生料', teal) +
          t(271, 68, '再生料 40%', rust) +
          t(180, 24, '包装材料 1000 kg') +
          t(180, 118, '额外运输排放 90 kg 二氧化碳当量', gray, 13),
        139
      )
    case 'C22-1_3':
      return compare(
        '两种送餐盒排放结构，单位为克二氧化碳当量',
        ['类型', '固定排放', '每次另计'],
        [
          ['一次性盒', '0 g', '45 g'],
          ['周转盒', '900 g', '15 g'],
        ]
      )
    case 'C22-1_4':
      return pic(
        '玻璃瓶周转与新瓶补充',
        rep(4, (i) => g(40 + i * 33, 61, p('M-5 -27H5V-11L11 0V30H-11V0L-5 -11Z', teal, 1.5, pale))) +
          t(91, 121, '补充 4 只', teal) +
          arrow(164, 68, 203, 68, gray) +
          lab(270, 68, '100 瓶次', 122, true) +
          t(270, 113, '每次清洗', gray, 13)
      )
    case 'C23-1_0':
      return pic(
        '已知材料加光照组，需要补充对照',
        sun(91, 27) +
          cup(44, 53, 94, 70, 0.74, '#e7d6ed') +
          rep(6, (i) => o(57 + 13 * i, 115, 3, gray, ink)) +
          t(91, 144, '材料 + 光照') +
          lab(251, 42, '对照一 ？', 113) +
          lab(251, 100, '对照二 ？', 113),
        160
      )
    case 'C23-1_1':
      return pic(
        '等体积处理前后染料浓度',
        cup(37, 22, 94, 87, 0.71, '#b497cc') +
          cup(229, 22, 94, 87, 0.71, '#eee5fa') +
          arrow(146, 74, 213, 74) +
          t(180, 55, '100 mL', teal, 13) +
          t(82, 138, '50 mg/L') +
          t(276, 138, '8 mg/L')
      )
    case 'C23-1_2':
      return compare(
        '相同初始溶液、不同材料用量',
        ['材料', '质量', '平衡浓度'],
        [
          ['甲', '0.20 g', '20 mg/L'],
          ['乙', '0.50 g', '10 mg/L'],
        ]
      )
    case 'C23-1_3':
      return pic(
        '一小时后测得的染料浓度，单位毫克每升',
        l(40, 117, 332, 117, gray) +
          l(40, 27, 332, 27, gray, 1.2, '3 3') +
          t(24, 31, '100', ink, 12) +
          rep(3, (i) => {
            const x = 94 + i * 92,
              v = [90, 70, 10][i],
              h = 0.9 * v
            return (
              b(x - 23, 117 - h, 46, h, i === 2 ? warm : pale, i === 2 ? rust : teal, 1) +
              t(x, i === 0 ? 56 : 111 - h, v) +
              t(x, 140, ['无材料光照', '有材料避光', '有材料光照'][i], ink, 12)
            )
          }) +
          t(180, 16, '1 h 后浓度 / (mg·L⁻¹)', gray, 13),
        156
      )
    case 'C23-1_4':
      return pic(
        '同一浓度区间的两组实测用时',
        t(180, 24, '100 mg/L → 20 mg/L', teal) +
          rep(
            2,
            (i) =>
              t(53, 62 + i * 49, i ? '对照' : '新材料') +
              b(96, 41 + 49 * i, i ? 175 : 87.5, 28, i ? pale : warm, i ? teal : rust) +
              t(i ? 307 : 219, 61 + i * 49, i ? '20 min' : '10 min')
          ),
        139
      )
    case 'C24-3_0':
      return pic(
        '目标物溶解度随温度上升明显增大，曲线为定性示意',
        arrow(42, 118, 326, 118, gray) +
          arrow(42, 118, 42, 18, gray) +
          p('M64 104Q211 101 295 24', teal, 2.5) +
          t(84, 27, '溶解度') +
          t(294, 140, '温度') +
          t(182, 62, '目标盐', teal),
        156
      )
    case 'C26-1_1':
      return pic(
        '化学式和两个可能的金属离子价态',
        lab(180, 31, 'M₃O₄', 106, false, 19) +
          rep(3, (i) =>
            circle(
              84 + i * 96,
              100,
              ['M²⁺', 'M³⁺', 'O²⁻'][i],
              i === 2 ? sky : warm,
              i === 2 ? blue : rust,
              24
            )
          ),
        145
      )
    case 'C26-1_2':
      return pic(
        '氧化物的平均组成与待求的三价铁',
        t(180, 31, '平均组成 Fe₀.₉₀O', teal, 16) +
          lab(95, 76, '1 mol O²⁻', 131) +
          lab(265, 76, '？ mol Fe³⁺', 131, true) +
          t(180, 125, '铁只以 +2、+3 价存在', gray, 13),
        144
      )
    default:
      return ''
  }
}
