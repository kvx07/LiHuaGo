'use strict'
;(() => {
  const {
    ink,
    edge,
    gray,
    light,
    line,
    ivory,
    white,
    pine,
    teal,
    fog,
    blue,
    sea,
    brick,
    orange,
    rust,
    warm,
    honey,
    sun,
    rep,
    p,
    l,
    o,
    g,
    f,
    crisp,
    r,
    dot,
    t,
    sub,
    label,
    tag,
    chip,
    dash,
    arrow,
    dim,
    ball,
    panel,
    split,
    caption,
  } = islandInk
  const { beaker, vessel, tube, sediment, colors, glass, rim, clear, shade } = inkLab
  const { corners, edges, sites } = inkCrystal
  // Process diagrams share small vessels. The rim, impeller and sight
  // glass stay outside the labels and the material arrows.
  function tank(x, y, color, liquid, solid, scale = 1) {
    return g(
      x,
      y,
      crisp(
        r(-17, -14, 34, 33, glass) +
          r(-15, -13, 30, 30, clear) +
          r(-15, -6, 30, 23, liquid) +
          r(-15, -6, 30, 1.5, shade) +
          r(-14, -5, 24, 1, white) +
          r(-14, -12, 2, 22, white) +
          r(10, -12, 3, 26, rim) +
          panel(-20, -18, 40, 6, color) +
          panel(-20, 16, 40, 6, color) +
          r(-14, 22, 6, 3, ink) +
          r(8, 22, 6, 3, ink) +
          panel(-6, -26, 12, 10, 'slate') +
          r(-1.5, -16, 3, 20, edge) +
          r(-8, 2, 16, 3, edge) +
          r(-8, 1, 4, 1, light) +
          r(4, 4, 4, 1, ink)
      ) +
        (solid ? sediment(-14, 16, 28, 9, solid) : '') +
        o(-9, -1, 1.6, clear, shade, 1) +
        o(7, 7, 1.4, clear, shade, 1),
      0,
      scale
    )
  }
  function kiln(x, y, active) {
    return g(
      x,
      y,
      panel(-20, -18, 40, 40, 'slate') +
        panel(-22, -21, 44, 8, 'sand') +
        panel(-22, 15, 44, 8, 'sand') +
        crisp(
          r(-14, -10, 28, 22, '#492f2e') +
            r(-11, -7, 22, 16, '#a3462b') +
            r(-10, 7, 20, 3, '#f58239') +
            r(-7, 1, 14, 7, orange) +
            r(-3, -5, 5, 13, orange) +
            r(-6, 6, 11, 4, honey) +
            r(-3, 3, 5, 5, sun) +
            r(-1, 1, 2, 8, white) +
            (active ? r(-9, -1, 3, 6, honey) + r(4, -2, 4, 7, honey) + r(6, -6, 2, 7, sun) : '') +
            r(-15, 17, 3, 2, light) +
            rep(3, (j) => r(4 + j * 4, 17, 2, 3, ink))
        )
    )
  }
  function deposit(x, y, col, rim) {
    return g(
      x,
      y,
      sediment(-16, 2, 32, 13, col, rim) +
        crisp(
          f('M-22 -4h4v4h36v-4h4v6h-4v3h-36v-3h-4Z', glass) + r(-16, 2, 32, 1, rim) + r(-16, 1, 11, 1, white)
        )
    )
  }
  function equilibrium(x, y, w, c = teal) {
    return (
      arrow(x - w / 2, y - 3, x + w / 2, y - 3, c, 1.6, 6) +
      arrow(x + w / 2, y + 3, x - w / 2, y + 3, c, 1.6, 6)
    )
  }
  examFigure(
    'C2025-江苏-12',
    '酸浸液中先提取铜，后加入草酸铵沉镍',
    (i) => {
      if (!i)
        return (
          t(180, 20, '废渣经较浓硫酸浸取', edge) +
          t(105, 45, 'NaHSO₃ 溶液', pine) +
          t(246, 45, '(NH₄)₂C₂O₄ 溶液', pine) +
          arrow(105, 52, 105, 71) +
          arrow(246, 52, 246, 71) +
          t(31, 105, '浸取液') +
          arrow(56, 100, 81, 100) +
          tank(105, 100, 'clay', '#c6e6de', colors.copper) +
          arrow(130, 100, 222, 100) +
          label(176, 92, '滤液', edge, 13) +
          tank(246, 100, 'jade', colors.water, '#86c087') +
          arrow(271, 100, 308, 100) +
          t(324, 105, '滤液', edge, 13) +
          tag(105, 146, '提铜', brick, 14, 58, warm) +
          tag(246, 146, '沉镍', pine, 14, 58, fog) +
          deposit(44, 148, colors.copper, brick) +
          arrow(82, 121, 54, 135, gray, 1.7) +
          deposit(308, 148, '#84c582', pine) +
          arrow(268, 121, 297, 135, gray, 1.7) +
          t(44, 170, 'Cu', brick) +
          t(308, 170, 'NiC₂O₄', pine) +
          t(180, 194, 'H₂SO₃ 的两级电离常数为 1.2×10⁻²、6.0×10⁻⁸', ink, 13)
        )
      if (i === 1)
        return (
          tag(180, 24, '同一种离子，一份给出质子，一份接受质子', teal, 13, 300, fog) +
          t(42, 60, 'HSO₃⁻') +
          equilibrium(101, 55, 48) +
          t(161, 60, 'SO₃²⁻') +
          t(197, 60, '+') +
          tag(226, 60, 'H⁺', brick, 15, 34, warm) +
          t(304, 60, 'K = Kₐ₂', pine) +
          t(42, 107, 'HSO₃⁻') +
          t(74, 107, '+') +
          tag(103, 107, 'H⁺', brick, 15, 34, warm) +
          equilibrium(154, 102, 44) +
          t(215, 107, 'H₂SO₃') +
          t(304, 107, 'K = 1/Kₐ₁', pine) +
          p('M226 68V79H103', rust, 1.65) +
          arrow(103, 79, 103, 91, rust, 1.65, 6) +
          l(15, 128, 345, 128, light, 1.6) +
          t(81, 157, '2HSO₃⁻', teal, 16) +
          equilibrium(149, 151, 59) +
          t(252, 157, 'SO₃²⁻ + H₂SO₃', teal, 16) +
          caption(180, 190, '两式相加，消去 H⁺')
        )
      return (
        tag(180, 25, '平衡常数相乘', pine, 14, 135, fog) +
        t(52, 65, 'K =', ink, 17) +
        t(113, 53, 'Kₐ₂', teal, 17) +
        t(113, 81, 'Kₐ₁', teal, 17) +
        l(86, 60, 139, 60, ink, 1.5) +
        t(160, 65, '=', ink, 17) +
        t(252, 53, '6.0 × 10⁻⁸', blue, 16) +
        t(252, 81, '1.2 × 10⁻²', blue, 16) +
        l(191, 60, 312, 60, ink, 1.5) +
        tag(180, 113, 'K = 5.0 × 10⁻⁶', pine, 16, 154, fog) +
        vessel(56, 181, 60, 48, 0.48, 'water', '', false) +
        vessel(304, 181, 60, 48, 0.83, 'water', '', false) +
        arrow(94, 161, 267, 161, teal, 2) +
        label(180, 152, '加入草酸铵溶液', teal, 13) +
        t(180, 188, 'Na⁺ 随溶液稀释', blue, 14)
      )
    },
    [
      [
        '拆成两步',
        String.raw`找出 $\ce{HSO3-}$ 的两种去向。放出 $\ce{H+}$ 是亚硫酸的第二步电离，常数为 $K_{\mathrm a2}$。结合 $\ce{H+}$ 是第一步电离的逆反应，常数为 $1/K_{\mathrm a1}$。`,
      ],
      [
        '合并常数',
        String.raw`两式相加消去 $\ce{H+}$，平衡常数相乘，得 $K=K_{\mathrm a2}/K_{\mathrm a1}=5.0\times10^{-6}$。沉镍时又加入了草酸铵溶液。虽然 $\ce{Na+}$ 的物质的量不变，但溶液体积增大，钠离子浓度减小。`,
      ],
    ],
    207
  )

  // Project the actual zinc-blende basis: S at fcc sites and Zn in
  // one half of the tetrahedral holes. A is a face, B an interior site.
  function zincRegion(x, y, region) {
    // A shallower view separates each zinc site from the four surrounding sulfurs.
    const a = 89,
      at = ([u, v, w]) => [x + a * (u + 0.32 * w), y - a * (v + 0.12 * w)]
    const rack = edges
      .map(([u, v]) => {
        const back = u === corners[4] || v === corners[4]
        return l(...at(u), ...at(v), back ? sea : edge, 1.4, back ? '4 3' : 'none')
      })
      .join('')
    const sulfur = sites.filter((s) => s.kind === 0 || s.kind === 2).map((s) => s.pos)
    const zinc = [
      [0.25, 0.25, 0.25],
      [0.75, 0.75, 0.25],
      [0.25, 0.75, 0.75],
      [0.75, 0.25, 0.75],
    ]
    const point = region ? zinc[0] : sulfur.find((v) => v[0] === 0.5 && v[1] === 0.5 && v[2] === 0)
    const [u, v] = at(point)
    const route = zinc
      .map((z) =>
        sulfur
          .filter((s) => s.reduce((n, q, k) => n + (q - z[k]) ** 2, 0) === 3 / 16)
          .map((s) => l(...at(z), ...at(s), gray, 1.15))
          .join('')
      )
      .join('')
    const ions = [...sulfur, ...zinc]
      .sort((a, b) => b[2] - a[2])
      .map((pos) => {
        const z = zinc.includes(pos),
          active = pos === point,
          [px, py] = at(pos)
        const c = active ? (region ? 'clay' : 'jade') : z ? 'slate' : 'azure'
        return dot(px, py, z ? 5.4 : 6.9, white) + ball(px, py, z ? 4.9 : 6.25, c)
      })
      .join('')
    return rack + route + ions + p(`M${u - 9} ${v - 9}h18v18h-18Z`, region ? brick : teal, 2, 'none', '4 2')
  }
  examFigure(
    'C2025-江苏-14',
    '闪锌矿制硫化锌的流程和回收砷时的变化趋势',
    (i) => {
      if (!i) {
        // Half-hour points digitized to the nearest percent. Only the time of
        // the turning point is read to answer the question.
        const Ys = [0, 21, 39, 55, 68, 79, 88, 94, 97, 94, 88]
        const at = (j) => [211 + 12.5 * j, 178 - 0.72 * Ys[j]]
        return (
          rep(5, (j) => {
            const x = 75 + 52 * j
            return (
              r(x - 20, 39, 40, 25, fog) +
              t(x, 56, ['酸浸', '除铁', '除镉', '调 pH', '沉锌'][j], pine, 13) +
              arrow(x + 20, 51, x + 31, 51, teal, 1.7, 5)
            )
          }) +
          t(23, 56, '闪锌矿', ink, 12.5) +
          arrow(43, 51, 55, 51, teal, 1.7, 5) +
          t(337, 56, 'ZnS', ink, 14) +
          t(75, 18, 'H₂SO₄、O₂', ink, 14) +
          arrow(75, 22, 75, 37) +
          t(179, 18, 'H₂S', ink, 14) +
          arrow(179, 22, 179, 37) +
          arrow(75, 64, 75, 79) +
          t(75, 94, 'S', brick) +
          arrow(179, 64, 179, 76) +
          t(179, 90, 'CdS', brick) +
          tank(32, 151, 'jade', '#d8efe3', '#f1c74c', 0.95) +
          t(110, 131, '除镉时 pH = 0') +
          t(110, 154, 'c(H₂S) 为', edge) +
          t(110, 177, '0.01 mol/L', edge) +
          t(276, 93, '砷回收率 / %', ink, 13) +
          arrow(211, 178, 346, 178, ink, 1.45) +
          arrow(211, 178, 211, 99, ink, 1.45) +
          [0, 1, 2, 3, 4, 5].map((n) => t(211 + n * 25, 195, n, edge, 12)).join('') +
          [50, 100]
            .map(
              (n) =>
                t(207, 183 - n * 0.72, n, edge, 12, 'end') +
                l(211, 178 - n * 0.72, 216, 178 - n * 0.72, edge, 1.5)
            )
            .join('') +
          dash(311, 178, ...at(8), light) +
          p('M' + Ys.map((_, j) => at(j).join(' ')).join('L'), teal, 1.85) +
          rep(Ys.length, (j) => dot(...at(j), 2.5, teal)) +
          t(268, 211, '反应时间 / h', edge, 12.5) +
          sub(93, 207, '除镉和回收砷为不同实验')
        )
      }
      if (i === 1)
        return (
          tag(180, 22, 'pH = 0，c(H⁺) = 1 mol/L', pine, 14, 215, fog) +
          t(39, 58, 'H₂S') +
          equilibrium(99, 53, 50) +
          t(180, 58, 'H⁺ + HS⁻') +
          t(289, 58, 'Kₐ₁ = 10⁻⁷', teal, 14) +
          t(39, 90, 'HS⁻') +
          equilibrium(99, 85, 50) +
          t(180, 90, 'H⁺ + S²⁻') +
          t(289, 90, 'Kₐ₂ = 1.2×10⁻¹³', teal, 14) +
          arrow(180, 99, 180, 118) +
          t(180, 137, 'c(S²⁻) = 1.2×10⁻²² mol/L', ink, 15) +
          arrow(180, 146, 180, 166, brick) +
          t(246, 159, '代入 Kₛₚ', brick, 13) +
          t(180, 185, 'c(Cd²⁺) ≈ 6.7×10⁻⁵ mol/L', brick, 15) +
          tag(180, 210, '高于 10⁻⁵ mol/L，未沉淀完全', brick, 13, 220, warm)
        )
      return (
        split(180, 16, 160) +
        tag(90, 24, 'A · 替换硫离子', teal, 14, 130, fog) +
        tag(270, 24, 'B · 替换锌离子', brick, 14, 130, warm) +
        zincRegion(31, 143, 0) +
        zincRegion(211, 143, 1) +
        ball(31, 169, 6, 'azure') +
        t(55, 174, 'S²⁻', blue) +
        arrow(74, 169, 98, 169, gray, 1.6) +
        ball(110, 169, 6, 'jade') +
        t(134, 174, 'Cl⁻', teal) +
        ball(206, 169, 5, 'slate') +
        t(234, 174, 'Zn²⁺', edge) +
        arrow(260, 169, 281, 169, gray, 1.6) +
        ball(292, 169, 5, 'clay') +
        t(320, 174, 'Cu⁺', brick) +
        caption(90, 204, '少一个负电荷', teal) +
        caption(270, 204, '少一个正电荷', brick)
      )
    },
    [
      [
        '算剩余镉离子',
        String.raw`两级电离合并后，$c(\ce{S^2-})=\dfrac{K_{\mathrm a1}K_{\mathrm a2}c(\ce{H2S})}{c^2(\ce{H+})}$。用 $\ce{CdS}$ 的溶度积 $8.0\times10^{-27}$ 除以它，所得镉离子浓度高于题设限值。调节酸度可用 $\ce{ZnO}$，不引入其他金属离子。`,
      ],
      [
        '对照掺杂位置',
        String.raw`方框标出取代位置。A 中 $\ce{Cl-}$ 取代 $\ce{S^2-}$，局部相对带正电。B 中 $\ce{Cu+}$ 取代 $\ce{Zn^2+}$，局部相对带负电。另看题图，$4\,\mathrm{h}$ 后砷回收率下降，可能是酸度降低使 $\ce{H2S}$ 浓度减小，促使 $\ce{As2S3}$ 重新溶解。`,
      ],
    ],
    221
  )
  function conversionPlot() {
    // Match the five tested compositions as categories, not a continuous
    // scale for x. The curve segments away from x=0.5 are schematic.
    const xs = [0, 0.3, 0.4, 0.5, '1.0']
    const pos = (j) => 54 + 63 * j
    const series = (values, base, scale, color, round) => {
      const at = (j) => [pos(j), 202 - (values[j] - base) * scale]
      return (
        p('M' + xs.map((_, j) => at(j).join(' ')).join('L'), color, 1.9) +
        rep(5, (j) =>
          round ? o(...at(j), 3.65, ivory, color, 2) : r(at(j)[0] - 3.1, at(j)[1] - 3.1, 6.2, 6.2, color)
        )
      )
    }
    return (
      t(88, 122, 'CH₄ 转化率 / %', brick, 13) +
      t(269, 122, 'n(H₂) / n(CO)', blue, 13) +
      rep(
        3,
        (j) =>
          t(22, 207 - 32 * j, 20 + 20 * j, brick, 12) +
          t(338, 207 - 32 * j, 2 * j, blue, 12) +
          l(36, 202 - 32 * j, 326, 202 - 32 * j, j ? light : ink, 1.2, j ? '4 3' : 'none')
      ) +
      l(36, 133, 36, 202, brick, 1.5) +
      l(326, 133, 326, 202, blue, 1.5) +
      rep(5, (j) => t(pos(j), 221, xs[j], ink, 12.75)) +
      t(328, 221, 'x', ink, 14) +
      dash(pos(3), 138, pos(3), 202, teal, 1.4, '3 3') +
      series([30, 40, 55, 60, 21], 20, 1.6, brick, false) +
      series([2.4, 1.7, 2, 2, 1.55], 0, 16, blue, true) +
      r(18, 112, 7, 7, brick) +
      o(206, 117, 3.65, ivory, blue, 2)
    )
  }
  function carrier(x, y, first) {
    return g(
      x,
      y,
      panel(-51, -26, 102, 52, 'slate') +
        panel(-47, -22, 94, 44, first ? 'clay' : 'ochre') +
        crisp(
          r(-41, -17, 82, 32, ink) +
            r(-39, -15, 78, 28, first ? '#734130' : '#69452b') +
            rep(7, (n) => r(-36 + n * 10, 13, 5, 2, n % 2 ? orange : honey))
        ) +
        rep(9, (j) =>
          ball(
            15 * (j % 5) - 30 + 7 * (j > 4),
            j < 5 ? 6 : -6,
            6.2,
            j % 3 === 1 ? 'slate' : first ? 'clay' : 'ochre'
          )
        ) +
        rep(2, (j) => panel(-9, j ? -32 : 23, 18, 9, 'slate') + r(-4, j ? -29 : 25, 8, 2, '#bcdbd9'))
    )
  }
  examFigure(
    'C2025-江苏-17',
    '铁铈载氧体在两个反应器之间循环，分步通入甲烷和水蒸气',
    (i) => {
      if (!i)
        return (
          t(90, 17, 'CO + 2H₂', ink, 13) +
          t(270, 17, 'H₂', ink, 13) +
          arrow(90, 32, 90, 20, gray, 1.9) +
          arrow(270, 32, 270, 20, gray, 1.9) +
          g(90, 53, carrier(0, 0, true), 0, 0.66) +
          g(270, 53, carrier(0, 0, false), 0, 0.66) +
          arrow(126, 37, 234, 37, teal) +
          arrow(234, 69, 126, 69, teal) +
          label(180, 58, '载氧体', teal, 14) +
          arrow(90, 88, 90, 75, gray, 1.9) +
          arrow(270, 88, 270, 75, gray, 1.9) +
          t(76, 101, '300 mL CH₄', ink, 13) +
          t(270, 101, 'H₂O(g)', ink, 13) +
          t(180, 17, 'x = 0.5', pine, 13) +
          t(180, 101, 'CO 选择性 80%', edge, 12.5) +
          t(26, 50, 'Ⅰ', brick) +
          t(26, 69, '850 ℃', brick, 12) +
          t(333, 50, 'Ⅱ', pine) +
          t(333, 69, '400 ℃', pine, 12) +
          conversionPlot()
        )
      if (i === 1) {
        const amount = (row, what, n, col, c) => {
          const y = 52 + row * 38,
            w = 0.65 * n
          return (
            t(38, y + 5, what, ink, 14) +
            chip(80, y - 9, 195, 18, line) +
            panel(80, y - 9, w, 18, col) +
            t(286, y + 5, n + ' mL', c, 14, 'start')
          )
        }
        return (
          tag(180, 23, '各气体均折算为标准状况下的体积', pine, 14, 248, fog) +
          amount(0, '通入 CH₄', 300, 'slate', ink) +
          amount(1, '转化 CH₄', 180, 'ochre', ink) +
          amount(2, '生成 CO', 144, 'jade', pine) +
          amount(3, '生成 H₂', 288, 'azure', blue) +
          label(245, 94, '× 60%', brick) +
          label(209, 132, '× 80%', brick) +
          caption(180, 209, '两种产物的总体积  144 + 288 = 432 mL', pine)
        )
      }
      // Presence by phase, read from the marked diffraction peaks. Do not
      // infer relative amounts from a comparison of peak heights.
      const phases = ['CeO₂', 'Fe₂O₃', 'C', 'Fe', 'FeO']
      const present = [
        [1, 1, 0, 0, 0],
        [1, 0, 1, 1, 1],
      ]
      return (
        tag(180, 22, '只核对衍射峰对应的物质', teal, 14, 195, fog) +
        rep(5, (j) => {
          const x = 99 + 56 * j
          return (
            (j > 1 ? r(x - 25, 39, 50, 94, warm) : '') +
            t(x, 57, phases[j], j > 1 ? brick : edge, 14) +
            rep(2, (n) =>
              present[n][j]
                ? ball(x, 81 + n * 34, 7.3, j > 1 ? 'clay' : 'jade')
                : l(x - 7, 81 + n * 34, x + 7, 81 + n * 34, light, 1.8)
            )
          )
        }) +
        t(35, 86, '新制') +
        t(35, 120, '反应后') +
        l(10, 97, 350, 97, light, 1.25) +
        dim(186, 144, 347, 144, brick, 4) +
        t(265, 165, '新增的三种晶态物质', brick, 14) +
        ball(19, 160, 6.8, 'jade') +
        t(75, 165, '有对应峰', edge, 13) +
        arrow(256, 175, 256, 191, teal) +
        t(181, 211, 'Ⅱ 中与水蒸气反应，可制氢并使载氧体再生', pine, 14)
      )
    },
    [
      [
        '按比例折算',
        String.raw`$x=0.5$ 时，左轴读出转化率 $60\%$，右轴读出物质的量之比为 2。转化率以通入量为分母，故有 $300\times60\%=180\,\mathrm{mL}$ 甲烷参与反应。选择性以消耗量为分母，生成 $180\times80\%=144\,\mathrm{mL}$ 的 $\ce{CO}$。同温同压下氢气体积是它的两倍。`,
      ],
      [
        '对照衍射峰',
        String.raw`先找反应前后都有的 $\ce{CeO2}$ 峰，再找反应后新增的峰。$\ce{C}$、$\ce{Fe}$ 和 $\ce{FeO}$ 都能在第Ⅱ步与水蒸气反应。分步操作可分别控温，消耗积炭，使载氧体循环使用。`,
      ],
    ],
    231
  )

  examFigure(
    'C2025-山东-13',
    '钢渣经盐酸浸取后，滤液和滤渣进入不同处理支路',
    (i) => {
      if (!i) {
        return (
          t(39, 39, '钢渣', ink) +
          t(39, 63, '盐酸', pine, 13) +
          arrow(39, 70, 39, 83) +
          tank(39, 110, 'jade', '#e6e6b0', '#dbdcd5') +
          t(39, 157, '酸浸') +
          p('M62 109H76V54H159M76 109V151H159', edge, 1.6) +
          rep(
            2,
            (j) =>
              arrow(142, 54 + j * 97, 162, 54 + j * 97, edge, 1.7, 7) +
              label(112, 46 + j * 97, j ? '滤渣Ⅰ' : '滤液Ⅰ', ink, 13)
          ) +
          t(186, 19, '① X  ② H₂C₂O₄', pine, 14) +
          arrow(186, 25, 186, 36) +
          tag(186, 59, '分离', pine, 14, 48, fog) +
          p('M211 54H232V32H279M232 54V76H279', edge, 1.6) +
          rep(
            2,
            (j) =>
              arrow(265, 32 + j * 44, 283, 32 + j * 44, edge, 1.7, 7) +
              t(313, 37 + j * 44, j ? '滤渣Ⅱ' : '滤液Ⅱ')
          ) +
          tag(186, 156, '碱浸', pine, 14, 48, fog) +
          t(186, 196, 'NaOH', pine) +
          arrow(186, 179, 186, 166) +
          arrow(211, 151, 238, 151, edge, 1.7) +
          tag(263, 156, '转化', pine, 14, 48, fog) +
          t(263, 196, 'Y', pine) +
          arrow(263, 179, 263, 166) +
          arrow(290, 151, 312, 151, gray, 1.7, 6, '3 3') +
          t(332, 156, 'SiO₂')
        )
      }
      if (i === 1)
        return (
          tag(180, 24, '先比较两种草酸盐的溶度积', teal, 14, 209, fog) +
          split(180, 44, 91) +
          rep(2, (j) => {
            const x = 90 + 180 * j
            return (
              t(x, 56, j ? 'FeC₂O₄' : 'CaC₂O₄', ink, 16) +
              t(x, 80, j ? '3.2 × 10⁻⁷' : '2.3 × 10⁻⁹', j ? brick : teal, 15) +
              vessel(
                x,
                135,
                83,
                42,
                0.75,
                j ? 'ferrous' : 'water',
                sediment(5, 39, 72, 10, j ? '#f4de84' : '#ffffff', j ? '#c99a41' : shade),
                false
              )
            )
          }) +
          t(180, 156, '滤液Ⅰ若加入铁粉', brick) +
          t(180, 179, 'Fe + 2Fe³⁺ → 3Fe²⁺', ink, 16) +
          t(180, 202, 'Fe²⁺ 增多，可能与 Ca²⁺ 一起沉淀', brick, 14)
        )
      return (
        tag(180, 22, '追踪钙、铁和硅的去向', teal, 14, 189, fog) +
        t(47, 63, '滤液Ⅰ') +
        t(153, 49, '氧化 Fe²⁺', pine) +
        t(153, 85, '再加草酸', pine) +
        arrow(84, 59, 218, 59, teal, 2) +
        p('M218 59H231V40H253M231 59V91H253', teal, 1.8) +
        rep(
          2,
          (j) =>
            arrow(241, 40 + j * 51, 259, 40 + j * 51) +
            t(303, 45 + j * 51, j ? 'CaC₂O₄' : 'Fe³⁺', j ? ink : brick, 14) +
            t(303, 64 + j * 51, j ? '滤渣Ⅱ' : '滤液Ⅱ', gray, 12.5)
        ) +
        l(17, 125, 343, 125, light, 1.3) +
        t(37, 170, 'SiO₂') +
        arrow(63, 165, 129, 165) +
        t(94, 154, '加碱', pine, 13) +
        t(172, 170, 'Na₂SiO₃') +
        arrow(214, 165, 274, 165) +
        t(242, 154, '加盐酸', pine, 13) +
        t(311, 170, 'H₂SiO₃') +
        t(180, 201, '硅酸受热失水，得到 SiO₂', ink)
      )
    },
    [
      [
        '检验试剂 X',
        String.raw`目标是沉钙、留铁。草酸亚铁也难溶。若加入铁粉，$\ce{Fe^3+}$ 会被还原为 $\ce{Fe^2+}$，增大铁随草酸钙一起沉淀的风险。应把 $\ce{Fe^2+}$ 氧化为 $\ce{Fe^3+}$，利用题给的草酸铁可溶这一条件。`,
      ],
      [
        '分两路追踪',
        String.raw`上路若酸过量，$\ce{C2O4^2-}$ 会结合 $\ce{H+}$，游离草酸根减少，草酸钙沉淀量会减小。下路用碱溶解 $\ce{SiO2}$，再用盐酸把硅酸钠转化为硅酸。`,
      ],
    ],
    215
  )

  examFigure(
    'C2025-山东-17',
    '铁锰氧化矿两段焙烧后水浸，沿有机相和水相追踪铜、钴、锰',
    (i) => {
      if (!i)
        return (
          t(30, 33, '氧化矿', ink, 13) +
          arrow(30, 39, 30, 54) +
          kiln(30, 79, false) +
          t(30, 123, '低温', ink) +
          t(87, 19, '(NH₄)₂SO₄', pine, 13) +
          p('M85 26V42H45', teal, 1.6) +
          arrow(45, 42, 45, 55) +
          arrow(55, 79, 83, 79) +
          kiln(108, 79, true) +
          t(108, 123, '650 ℃', brick) +
          arrow(133, 79, 159, 79) +
          tank(184, 79, 'azure', '#e9e8e5', '#b76a48', 0.93) +
          t(184, 123, '水浸', ink) +
          arrow(184, 131, 184, 153, gray, 1.7) +
          t(184, 174, '滤渣', edge) +
          arrow(208, 79, 244, 79) +
          label(225, 69, '滤液', edge, 12.5) +
          tag(273, 84, '萃取', pine, 14, 52, fog) +
          t(273, 29, 'HR', ink, 14) +
          arrow(273, 39, 273, 62) +
          arrow(298, 79, 343, 79, edge, 1.7) +
          t(323, 66, '水相', edge, 13) +
          arrow(343, 79, 343, 124, edge, 1.7) +
          t(273, 113, '有机相', edge, 13) +
          arrow(273, 120, 273, 141) +
          t(273, 163, '反萃取', pine) +
          arrow(273, 169, 273, 186) +
          t(273, 206, 'CuSO₄', blue) +
          tag(331, 145, '沉钴', pine, 13, 48, fog) +
          arrow(331, 152, 331, 174) +
          tag(331, 194, '沉锰', pine, 13, 48, fog) +
          tag(79, 151, '水相的处理顺序', pine, 13, 127, fog) +
          t(79, 175, '先加 Na₂S，调 pH 沉 CoS', ink, 12.5) +
          t(104, 200, '再加 NH₄HCO₃，沉淀 MnCO₃', ink, 13)
        )
      if (i === 1)
        return (
          tag(91, 24, '650 ℃ 焙烧', brick, 14, 125, warm) +
          tag(269, 24, '铜的反萃取', pine, 14, 125, fog) +
          split(180, 17, 174) +
          kiln(91, 63, true) +
          t(91, 111, 'Fe₂(SO₄)₃ 分解', brick, 14) +
          arrow(91, 120, 91, 141) +
          arrow(115, 66, 133, 52, gray, 1.6) +
          t(150, 49, 'SO₃', edge, 13) +
          deposit(91, 163, '#ad512f', '#80321e') +
          t(91, 190, 'Fe₂O₃ 留在滤渣', brick) +
          t(270, 57, '有机相 · CuR₂', ink) +
          beaker(
            206,
            68,
            128,
            97,
            0.86,
            'cu',
            r(2, 13, 124, 32, '#e2f0c3') +
              t(64, 34, 'CuR₂', ink, 15) +
              arrow(64, 41, 64, 64, teal) +
              t(64, 83, 'Cu²⁺', blue, 15),
            false
          ) +
          t(270, 190, '水相 · 加稀硫酸', blue)
        )
      return (
        tag(180, 23, 'Co²⁺ 恰好沉淀完全时，pH = 4', pine, 14, 235, fog) +
        tube(45, 157, colors.water, 99, 39, 0.67, sediment(-11, -6, 22, 14, '#3b4445', gray)) +
        t(45, 183, 'CoS', ink) +
        t(218, 55, 'c(Co²⁺) = 1×10⁻⁵ mol/L', ink, 15) +
        arrow(218, 64, 218, 89, teal, 2) +
        t(265, 82, '用 Kₛₚ', pine, 13) +
        t(218, 112, 'c(S²⁻) = 4×10⁻¹⁶ mol/L', ink, 15) +
        arrow(218, 122, 218, 148, teal, 2) +
        t(276, 140, '两级电离', pine, 13) +
        t(218, 171, 'c(H₂S) = 4×10⁻⁴ mol/L', brick, 15) +
        t(180, 204, '先求硫离子浓度，再求硫化氢浓度', edge, 13)
      )
    },
    [
      [
        '辨析两次分离',
        String.raw`在 $650\,^\circ\mathrm C$ 下，硫酸铁分解，水浸渣中有 $\ce{Fe2O3}$、$\ce{CaSO4}$ 和 $\ce{SiO2}$。萃取铜时水相生成 $\ce{H+}$，反萃时加入硫酸增大酸度，平衡向生成 $\ce{Cu^2+}$ 的方向移动。图中分层只表示两相。`,
      ],
      [
        '倒推硫化氢',
        String.raw`由溶度积求 $c(\ce{S^2-})=K_{\mathrm{sp}}/c(\ce{Co^2+})$。再把两级电离式相乘，得 $c(\ce{H2S})=\dfrac{c^2(\ce{H+})c(\ce{S^2-})}{K_{\mathrm a1}K_{\mathrm a2}}$。注意代入的是 $c(\ce{H+})=10^{-4}\,\mathrm{mol/L}$，且要平方。`,
      ],
    ],
    218
  )
})()
