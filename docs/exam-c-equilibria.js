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
    ice,
    blue,
    brick,
    rust,
    peach,
    plum,
    rep,
    p,
    l,
    o,
    r,
    t,
    sub,
    label,
    tag,
    dash,
    arrow,
    dim,
    curve,
    ball,
    panel,
    caption,
  } = islandInk
  const { sediment, shade } = inkLab

  // At 550 °C all three given ordinates are exact. For a legible outline
  // between labelled readings, interpolate H₂, use the trend of CO and
  // derive the two other curves by the C and H balances of complete reforming.
  function reformAmounts(q) {
    const values = [1.7, 2.65, 3.77, 5, 5.78, 6, 6],
      tangent = [0.78, 1.03, 1.2, 1.07, 0.46, 0, 0]
    const j = Math.min(5, Math.floor(6 * q)),
      u = 6 * q - j
    const H =
      (1 - u) ** 2 * ((1 + 2 * u) * values[j] + u * tangent[j]) +
      u * u * ((3 - 2 * u) * values[j + 1] + (u - 1) * tangent[j + 1])
    const CO = 0.6 * q + 0.4 * q * q,
      methane = (7 - CO - H) / 4
    return [H, 3 - CO - methane, methane, CO]
  }
  const reformColors = [teal, plum, brick, blue]
  function reformGraph() {
    const X = (q) => 32 + 290 * q,
      Y = (n) => 169 - 21 * n
    return (
      t(36, 18, 'n / mol', ink, 13) +
      t(296, 206, '温度 / ℃', ink, 13) +
      rep(
        7,
        (j) =>
          l(32, Y(j), 322, Y(j), j % 2 ? line : light, 1, '4 4') +
          (j % 2 ? '' : t(16, Y(j) + 4, j, ink, 12.5)) +
          l(X(j / 6), 37, X(j / 6), 169, line, 1, '3 4')
      ) +
      arrow(32, 169, 340, 169, ink, 1.6) +
      arrow(32, 169, 32, 25, ink, 1.6) +
      [0, 2, 3, 4, 6].map((j) => t(X(j / 6), 187, 400 + 50 * j, j === 3 ? brick : edge, 12.4)).join('') +
      dash(177, 32, 177, 169, gray, 1.25, '3 3') +
      rep(4, (j) => curve((q) => [X(q), Y(reformAmounts(q)[j])], 0, 1, reformColors[j], 2.15, 120)) +
      l(287, 31, 276, 43, teal, 1.2) +
      label(295, 33, '①', teal, 16) +
      label(292, 114, 'CO₂', plum, 14) +
      l(93, 142, 105, 151, brick, 1.15) +
      label(88, 143, '②', brick, 16) +
      label(285, 144, '③', blue, 16) +
      rep(3, (j) => {
        const n = [5, 2.2, 0.4][j]
        return (
          o(177, Y(n), 3.55, ivory, j === 2 ? ink : reformColors[j], 2) +
          label(j ? 187 : 168, Y(n) - 7, ['5.0', '2.2', '0.4'][j], ink, 13, j ? 'start' : 'end')
        )
      }) +
      sub(106, 207, '标注点外只示意趋势')
    )
  }
  function oxygenBar(y, lengths, colors) {
    let x = 30
    return lengths
      .map((n, i) => {
        const dx = n * 25
        const body = panel(x, y, dx, 20, colors[i])
        x += dx
        return body
      })
      .join('')
  }
  examFigure(
    'C2025-江苏-13',
    '甘油与水蒸气重整，读取 550 ℃ 截面上的四种气体的平衡物质的量',
    (i) => {
      if (!i) return reformGraph()
      if (i === 1) {
        return (
          tag(180, 22, '1 mol 甘油共提供 3 mol 碳原子', teal, 14, 245, fog) +
          rep(4, (j) => {
            const y = 51 + 36 * j,
              c = reformColors[j]
            return (
              t(43, y, ['①', '已知', '②', '③'][j], c, j === 1 ? 13 : 15) +
              t(92, y, ['H₂', 'CO₂', 'CH₄', 'CO'][j], c, 15) +
              r(125, y - 12, 150, 12, line) +
              r(125, y - 12, 30 * [5, 2.2, 0.4, 0.4][j], 12, c) +
              r(126, y - 11, 30 * [5, 2.2, 0.4, 0.4][j] - 2, 1.5, reformColors[j] === brick ? peach : light) +
              t(310, y, ['5.0', '2.2', '0.4', '0.4'][j] + ' mol', ink, 13)
            )
          }) +
          l(20, 173, 340, 173, light, 1.3) +
          caption(180, 199, '含碳气体合计  2.2 + 0.4 + 0.4 = 3 mol', pine)
        )
      }
      return (
        tag(180, 21, '按氧原子守恒求剩余的水', teal, 14, 204, fog) +
        t(67, 48, '甘油 3', ink) +
        t(216, 48, '水蒸气 9', blue) +
        oxygenBar(56, [3, 9], ['ochre', 'azure']) +
        t(180, 94, '氧原子总量均为 12 mol', edge, 13) +
        oxygenBar(106, [4.4, 0.4, 7.2], ['iris', 'jade', 'azure']) +
        t(64, 144, 'CO₂  4.4', plum, 13) +
        l(145, 125, 145, 133, teal, 1.4) +
        t(145, 146, 'CO  0.4', teal, 13) +
        t(239, 144, '水蒸气 7.2', blue, 13) +
        caption(180, 176, '消耗了 9 − 7.2 = 1.8 mol 水', ink) +
        tag(180, 202, '转化率  1.8 ÷ 9 = 20%', teal, 14, 188, fog)
      )
    },
    [
      [
        '读出四个量',
        String.raw`在 $550\,^\circ\mathrm C$ 处作竖线。① 达 $5.0\,\mathrm{mol}$，超过总碳量，只能是 $\ce{H2}$。②、③ 相交，故 $\ce{CH4}$ 和 $\ce{CO}$ 各为 $0.4\,\mathrm{mol}$。三种含碳气体已包含全部碳，甘油没有剩余。`,
      ],
      [
        '数氧原子',
        String.raw`图中数字表示氧原子的物质的量，单位为 $\mathrm{mol}$。每个 $\ce{CO2}$ 含两个氧，每个 $\ce{CO}$ 含一个氧。余下的氧在水中，故剩余水为 $(12-2\times2.2-0.4)\,\mathrm{mol}=7.2\,\mathrm{mol}$。转化率的分母是起始的 $9\,\mathrm{mol}$ 水。`,
      ],
    ],
    219
  )

  // Represent all three plots by a single extent ξ. At T₂ it reaches
  // 1 mol. Dashed guides after T₂ are separate from the measured curves.
  function decompositionPlot() {
    const X = (q) => 38 + 227 * q,
      Y = (n) => 164 - 65 * n
    const extent = (q) => {
      const z = Math.max(0, (q - 0.27) / 0.73)
      return z ** 3 * (10 - 15 * z + 6 * z * z)
    }
    const T = [X(0.78), X(1), X(1.12)]
    return (
      t(41, 18, 'n / mol', ink, 13) +
      t(107, 195, '温度升高', edge, 13) +
      arrow(144, 190, 188, 190, edge, 1.6) +
      arrow(38, 175, 38, 25, ink, 1.6) +
      arrow(38, 175, 341, 175, ink, 1.6) +
      rep(
        5,
        (j) =>
          t(25, Y(j / 2) + 4, (j / 2).toFixed(1), ink, 12, 'end') +
          l(38, Y(j / 2), X(1), Y(j / 2), j % 2 ? line : light, 1.2, j % 2 ? '3 4' : 'none') +
          (j % 2 ? '' : dash(X(1), Y(j / 2), 332, Y(j / 2), gray, 1.3, '4 4'))
      ) +
      rep(3, (j) => l(T[j], 24, T[j], 175, gray, 1.1) + t(T[j], 195, ['T₁', 'T₂', 'T₃'][j], ink, 14)) +
      rep(3, (j) =>
        curve(
          (q) => {
            const z = extent(q)
            return [X(q), Y([2 * z, z, 1 - z][j])]
          },
          0,
          1,
          [teal, brick, blue][j],
          2.25,
          110
        )
      ) +
      label(241, 58, 'a', teal, 16) +
      label(241, 120, 'b', brick, 16) +
      label(241, 151, 'c', blue, 16) +
      t(180, 218, '恒容密闭容器内，T₂ 时原料完全分解', edge, 13)
    )
  }
  examFigure(
    'C2025-山东-10',
    '恒容加热六氟硅酸钠，辨认三条曲线和三个不同的温度',
    (i) => {
      if (!i) return decompositionPlot()
      if (i === 1) {
        return (
          tag(180, 25, 'T₂ 时，反应物恰好耗尽', pine, 14, 194, fog) +
          t(65, 62, 'Na₂SiF₆(s)', blue, 15) +
          arrow(121, 56, 154, 56, gray, 1.75) +
          t(200, 62, '2NaF(s)', teal, 15) +
          t(245, 62, '+') +
          t(293, 62, 'SiF₄(g)', brick, 15) +
          rep(3, (j) => {
            const x = [65, 200, 293][j],
              c = [blue, teal, brick][j]
            return (
              t(x, 94, ['c', 'a', 'b'][j], c, 16) +
              t(x, 120, ['减少 1 mol', '增加 2 mol', '增加 1 mol'][j], c, 14)
            )
          }) +
          panel(25, 143, 93, 73, 'slate') +
          r(30, 148, 83, 63, ice) +
          sediment(30, 211, 83, 22, white, shade) +
          rep(7, (j) =>
            ball(41 + 19 * (j % 4) + 8 * Math.floor(j / 4), 159 + 17 * Math.floor(j / 4), 4.6, 'clay')
          ) +
          l(105, 162, 143, 162, brick, 1.5) +
          t(150, 167, 'SiF₄ 是唯一的气体', brick, 14, 'start') +
          l(96, 204, 143, 204, teal, 1.5) +
          t(150, 209, '固体仅剩 NaF', teal, 14, 'start')
        )
      }
      return (
        tag(180, 24, 'T₁ 恒温、恒容，少量加入 SiF₄', pine, 14, 242, fog) +
        t(45, 54, '分压', ink, 13) +
        arrow(45, 157, 45, 60, ink, 1.6) +
        arrow(45, 157, 341, 157, ink, 1.6) +
        t(324, 178, '时间', edge, 12.5) +
        t(31, 129, 'p₁', ink, 15) +
        dash(45, 124, 325, 124, light, 1.6) +
        l(45, 124, 123, 124, blue, 2.5) +
        arrow(123, 124, 123, 66, rust, 2.7) +
        p('M123 66C148 86 168 124 241 124H325', teal, 2.6) +
        label(118, 55, '加入瞬间', brick, 13) +
        label(238, 97, '逆向移动', pine, 14) +
        arrow(236, 101, 219, 120, teal, 1.6) +
        t(80, 144, '原平衡', blue, 13) +
        t(283, 144, '新平衡', teal, 13) +
        t(180, 201, '两种固体仍共存，SiF₄ 的分压恢复', ink, 14) +
        sub(180, 222, '逆反应只在加入后的一段时间内加快')
      )
    },
    [
      [
        '按变化量配对',
        String.raw`由元素守恒，$\ce{Na2SiF6(s) <=> 2NaF(s) + SiF4(g)}$。难挥发的 $\ce{NaF}$ 为固体，a 和 b 分别对应 $\ce{NaF}$、$\ce{SiF4}$，两者按 $2:1$ 增加。超过 $T_2$ 后，固体反应物已耗尽，不能再用两种固体共存时的等式。在 $T_3$ 时有 $p_3<K_p(T_3)$。`,
      ],
      [
        '区分两个时刻',
        String.raw`在 $T_1$ 加入气体 b 的瞬间，$\ce{SiF4}$ 分压升高，逆反应加快。若两种固体仍共存，恢复平衡后分压仍由该温度的 $K_p$ 决定，逆反应速率恢复原值。题中问的是重新达到平衡时。`,
      ],
    ],
    233
  )
  // The paper supplies two marked fraction pairs but no numerical pH
  // scale. Keep the intersections exact without assuming acid constants.
  function carbonPlot() {
    const a = 0.035,
      b = 0.858
    const X = (q) => 41 + 293 * q,
      Y = (v) => 177 - 136 * v
    const acid = (q, k) => (q >= 0.45 ? 0 : 0.08 * Math.exp(-k * (q - a) - 20 * Math.max(0, q - 0.09) ** 2))
    const fractions = (q) => {
      const di = acid(q, 23),
        mono = acid(q, 6.6)
      const free = q < 0.7 ? 0 : Math.min(1, 0.5 * Math.exp(31 * (q - b)))
      return [Math.max(0, 1 - di - mono - free), di, mono, free]
    }
    const lineColors = [pine, brick, plum, blue]
    return (
      t(70, 21, '含碳物种摩尔分数', ink, 13) +
      rep(
        6,
        (j) =>
          t(33, Y(j / 5) + 4, (j / 5).toFixed(1), edge, 12.5, 'end') +
          l(41, Y(j / 5), 334, Y(j / 5), line, 1, '4 4')
      ) +
      arrow(41, 177, 347, 177, ink, 1.6) +
      arrow(41, 177, 41, 30, ink, 1.6) +
      rep(4, (j) => curve((q) => [X(q), Y(fractions(q)[j])], 0, 1, lineColors[j], 2.1, 300)) +
      rep(4, (j) => {
        const [x, y, q] = [
          [179, 68, 0.4],
          [65, 118, 0.008],
          [153, 150, 0.153],
          [244, 140, 0.81],
        ][j]
        return (
          arrow(x, y - 4, X(q), Y(fractions(q)[j]), lineColors[j], 1.4, 5) +
          label(x, y, '甲乙丙丁'[j], lineColors[j], 14)
        )
      }) +
      l(X(a) + 4, Y(0.08) - 2, 69, 156, edge, 1.1) +
      o(X(a), Y(0.08), 3.45, ivory, ink, 2) +
      label(98, 158, '(a, 0.08)', ink, 12.5) +
      l(279, Y(0.5), X(b) - 4, Y(0.5), edge, 1.1) +
      o(X(b), Y(0.5), 3.45, ivory, ink, 2) +
      label(252, 111, '(b, 0.50)', ink, 13) +
      t(157, 202, 'pH 增大', edge, 13) +
      arrow(197, 197, 250, 197, edge, 1.7)
    )
  }
  examFigure(
    'C2025-山东-15',
    '草酸根与钴离子初始浓度相等，四种含碳物种的摩尔分数随 pH 变化',
    (i) => {
      if (!i) return carbonPlot()
      if (i === 1)
        return (
          tag(180, 24, 'pH = a 时，乙、丙各占 8%', teal, 14, 223, fog) +
          panel(30, 47, 252, 29, 'jade') +
          panel(282, 47, 24, 29, 'clay') +
          panel(306, 47, 24, 29, 'iris') +
          label(151, 67, '甲 · 草酸钴沉淀约占 84%', ink, 14) +
          t(294, 67, '乙', ivory, 13) +
          t(318, 67, '丙', ivory, 13) +
          dim(282, 87, 330, 87, brick, 4) +
          t(273, 106, '水相约占 16%', brick, 14) +
          t(90, 105, 'Co²⁺ 与 C₂O₄²⁻', ink, 14) +
          t(90, 127, '等物质的量沉淀', ink, 14) +
          arrow(180, 119, 180, 143) +
          t(180, 164, 'c(Co²⁺) ≈ 0.010 × (0.08 + 0.08)', ink, 16) +
          t(180, 190, '≈ 1.6 × 10⁻³ mol/L', teal, 16) +
          sub(180, 216, '按题图精度忽略少量游离草酸根')
        )
      return (
        tag(180, 24, 'pH = b 时，甲和丁各占一半', pine, 14, 231, fog) +
        t(180, 55, 'c(C₂O₄²⁻) ≈ 0.005 mol/L', blue, 16) +
        arrow(180, 65, 180, 92, teal, 2.1) +
        t(260, 82, '用 CoC₂O₄ 的 Kₛₚ', edge, 13) +
        t(180, 115, 'c(Co²⁺) ≈ 1.2×10⁻⁵ mol/L', ink, 16) +
        arrow(180, 126, 180, 152, teal, 2.1) +
        t(260, 143, '用 Co(OH)₂ 的 Kₛₚ', edge, 13) +
        t(180, 174, 'c(OH⁻) ≈ 2.2×10⁻⁵ mol/L', brick, 16) +
        caption(180, 209, 'c(OH⁻) ＜ c(C₂O₄²⁻)', pine)
      )
    },
    [
      [
        'a 点看守恒',
        String.raw`随酸性减弱，乙、丙对应的 $\ce{H2C2O4}$、$\ce{HC2O4-}$ 逐渐减少。a 点两者各占 $0.08$，游离草酸根很少。初始钴与草酸根等量，又按 $1:1$ 生成 $\ce{CoC2O4}$，此时溶液中的钴约占初始量的 $16\%$。`,
      ],
      [
        'b 点联立溶度积',
        String.raw`碱性增强时，$\ce{CoC2O4}$ 转化成 $\ce{Co(OH)2}$，游离草酸根增多。b 点两种沉淀共存。先用草酸钴的溶度积除以 $c(\ce{C2O4^2-})$，再由 $c(\ce{Co^2+})c^2(\ce{OH-})=5.9\times10^{-15}$ 开方求 $c(\ce{OH-})$。`,
      ],
    ],
    228
  )
})()
