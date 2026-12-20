'use strict'
;(() => {
  const {
    ink,
    edge,
    gray,
    light,
    ivory,
    white,
    pine,
    teal,
    mint,
    fog,
    blue,
    sea,
    brick,
    rust,
    warm,
    honey,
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
    arrow,
    xy,
    ball,
    panel,
    split,
    caption,
  } = islandInk
  const {
    beaker,
    vessel,
    tube,
    bubbles,
    sediment,
    droplet,
    bench,
    strip,
    clamp,
    colors,
    glass,
    clear,
    shade,
  } = inkLab

  function photoCell(i) {
    const a = i === 1,
      b = i === 2
    const electrode = (x, hue, shine) =>
      strip(x - 10, 54, 20, 92, 'slate') +
      clamp(x, 49) +
      (shine ? crisp(r(x - 8, 65, 3, 70, hue) + r(x + 1, 134, 3, 5, hue)) : '')
    return (
      bench(155, 292, 52) +
      beaker(65, 71, 265, 84, 0.79, 'water', '', false) +
      p('M98 49V23H296V49', ink, 2.8) +
      rep(
        2,
        (j) => arrow(113 + 104 * j, 23, 167 + 104 * j, 23, rust, 2.5) + label(139 + 104 * j, 16, 'e⁻', brick)
      ) +
      o(197, 23, 14, ivory, ink, 1.85) +
      t(197, 28, 'A', ink, 14) +
      electrode(98, honey, a) +
      electrode(296, mint, b) +
      label(80, 61, 'a', ink, 16) +
      label(315, 61, 'b', ink, 16) +
      crisp(
        r(190, 71, 14, 84, teal) +
          r(192, 72, 10, 82, fog) +
          rep(14, (j) => r(j % 2 ? 192 : 195, 74 + j * 5.7, 7, 2, '#64b9a5'))
      ) +
      caption(197, 60, '质子交换膜', pine) +
      rep(2, (j) => t(148 + j * 99, 144, '稀 H₂SO₄', blue, 12.5)) +
      ball(26, 81, 10, 'ochre') +
      rep(8, (j) => l(...xy(26, 81, 13, j * 45), ...xy(26, 81, 18, j * 45), honey, 2)) +
      rep(3, (j) => arrow(42, 86 + j * 7, 86, 103 + j * 7, '#ce7f20', 1.8, 6)) +
      t(26, 55, '光照', brick, 13) +
      (!i
        ? t(126, 182, '左室', edge) +
          t(264, 182, '右室', edge) +
          t(148, 113, '气体？', teal) +
          t(247, 113, '气体？', teal)
        : a
          ? bubbles(117, 123, 6, sea) +
            label(141, 106, 'O₂', blue, 15) +
            tag(104, 182, 'a 失电子 · 氧化', brick, 13, 127, warm) +
            tag(266, 182, 'b 得电子 · 还原', pine, 13, 127, fog)
          : bubbles(276, 130, 7, gray) +
            label(251, 102, 'H₂', blue, 15) +
            arrow(152, 114, 238, 114, teal, 2.6) +
            label(163, 105, 'H⁺', pine, 15) +
            caption(196, 182, '每 2 mol 电子对应 1 mol H₂', pine))
    )
  }
  examFigure(
    'C2025-江苏-8',
    '光解水的两电极、电子方向和左室光照位置',
    photoCell,
    [
      [
        '从电子定反应',
        '电子从 a 流出，a 发生氧化。酸性水溶液中写成 $\\ce{2H2O -> O2 ^ + 4H+ + 4e-}$。反应消耗水，硫酸的总量不变，溶液变浓，$\\mathrm{pH}$ 减小。',
      ],
      [
        '补电荷与计量',
        'a 一侧持续生成 $\\ce{H+}$，b 一侧持续消耗，质子从左向右通过膜。由 $\\ce{2H+ + 2e- -> H2 ^}$，通过 $0.01\\,\\mathrm{mol}$ 电子只产生 $0.005\\,\\mathrm{mol}$ 氢气。',
      ],
    ],
    195
  )
  const catalyst = (x, y) => {
    const site = (i, j) => [x + 14 * (i - 2) + 7 * (j % 2), y + 12 * (j - 2)]
    return (
      rep(5, (j) =>
        rep(5 - (j % 2), (k) => {
          const [u, v] = site(k, j)
          return (
            (k < 4 - (j % 2) ? l(u, v, u + 14, v, light, 2.2) : '') +
            (j < 4
              ? rep(2, (n) =>
                  j % 2 || (n + k > 0 && k + n < 5) ? l(u, v, u - 7 + 14 * n, v + 12, light, 2.2) : ''
                )
              : '')
          )
        })
      ) + rep(5, (j) => rep(5 - (j % 2), (k) => ball(...site(k, j), 4.8, (j + k) % 2 ? 'slate' : 'jade')))
    )
  }
  examFigure(
    'C2025-江苏-10',
    '尿素形成的四个过程与催化剂表面的吸附物种',
    (i) => {
      if (!i)
        return (
          catalyst(178, 96) +
          t(56, 83, 'CO₂ + NO₃⁻', ink) +
          t(180, 25, '*CO₂ + *NO₃⁻', teal) +
          t(297, 103, '*CO + *NH₂', teal) +
          t(179, 170, '*CO(NH₂)₂', teal) +
          t(58, 113, 'CO(NH₂)₂') +
          arrow(80, 68, 128, 32, ink, 2.1) +
          arrow(233, 30, 278, 81, ink, 2.1) +
          arrow(280, 116, 232, 160, ink, 2.1) +
          arrow(129, 162, 80, 125, ink, 2.1) +
          arrow(306, 50, 268, 61, rust, 1.7) +
          t(304, 38, 'H⁺、e⁻', brick, 13) +
          label(88, 41, 'Ⅰ', blue) +
          label(238, 62, 'Ⅱ', blue) +
          label(276, 153, 'Ⅲ', blue) +
          label(85, 161, 'Ⅳ', blue) +
          sub(180, 193, '* 表示吸附在催化剂表面')
        )
      const { bond, species } = inkBonds
      if (i === 1)
        return (
          split(178, 19, 166) +
          tag(88, 27, 'Ⅱ · 吸附态氨基', pine, 13, 133, fog) +
          tag(268, 27, 'Ⅲ · 生成尿素骨架', pine, 13, 152, fog) +
          t(88, 55, '*NO₃⁻', ink, 14) +
          arrow(88, 66, 88, 94, edge, 1.9) +
          t(127, 82, 'H⁺、e⁻', brick, 13) +
          t(75, 109, '*', teal, 14) +
          bond(88, 111, 52, 136, 1, rust, 4, 3) +
          bond(88, 111, 124, 136, 1, rust, 4, 3) +
          species(88, 111, 'N', blue, 18) +
          species(50, 137, 'H', ink, 16) +
          species(126, 137, 'H', ink, 16) +
          bond(268, 71, 268, 95, 2) +
          bond(261, 108, 228, 127, 1, teal, 4, 3) +
          bond(275, 108, 308, 127, 1, teal, 4, 3) +
          species(268, 63, 'O') +
          species(268, 104, 'C', ink, 17) +
          species(218, 132, 'H₂N', blue, 16) +
          species(320, 132, 'NH₂', blue, 16) +
          t(88, 177, '新成键 N—H', brick) +
          t(268, 177, '新成键 C—N', pine)
        )
      return (
        tag(180, 28, '按 1 mol 尿素核对电荷', teal, 14, 205, fog) +
        t(180, 64, 'CO₂ + 2NO₃⁻ + 18H⁺', ink, 17) +
        t(108, 89, '0', brick, 16) +
        t(180, 89, '−2', brick, 16) +
        t(253, 89, '+18', brick, 16) +
        l(69, 101, 293, 101, light, 1.5) +
        label(82, 126, '净电荷 +16', brick) +
        arrow(136, 121, 223, 121, teal) +
        label(179, 115, '加 16e⁻', teal, 13) +
        t(273, 126, '净电荷 0', pine) +
        caption(180, 171, 'CO(NH₂)₂ + 7H₂O')
      )
    },
    [
      [
        '追踪新键',
        '对比同一元素的邻接原子。Ⅱ 中硝酸根还原为吸附态氨基，生成 N—H 键。Ⅲ 中碳与氮相连，生成 C—N 键。这两种键都是极性共价键。常温常压下，将 $\\ce{CO2}$ 通入氨水不能直接得到尿素。',
      ],
      [
        '核查电荷',
        '硝酸根中氮从 $+5$ 价降到 $-3$ 价，两个氮共得 16 个电子。C 项只配平了原子数，左边电荷为 $18-2=+16$，须在左侧补 $\\ce{16e-}$。',
      ],
    ],
    203
  )
  // The initial salt drop is a cross section. Keep the electron arrows
  // inside iron. Chloride and hydroxide move only in the liquid.
  function saltDrop(colored) {
    const steel =
      panel(19, 118, 322, 55, 'slate') +
      crisp(
        r(22, 121, 316, 48, '#abc6c7') +
          r(22, 122, 316, 3, '#e5f5f4') +
          rep(13, (j) => r(26 + j * 24, 146 + ((j * 13) % 20), 5 + 3 * (j % 4), 2, '#7da4ab'))
      )
    const rim = 'M28 118C60 31 300 31 332 118H207Q180 213 153 118Z'
    const tintDrop = !colored
      ? ''
      : f('M29 117Q43 83 103 69L115 118Z', '#f2a9ca') +
        f('M331 117Q317 83 257 69L245 118Z', '#f2a9ca') +
        p('M153 118Q180 213 207 118Q204 82 180 86Q155 80 153 118Z', 'none', 0, '#88bff2') +
        crisp(
          sediment(158, 120, 44, 16, '#2168b4', '#133777') +
            sediment(165, 133, 31, 12, '#2168b4', '#133777') +
            sediment(172, 146, 18, 14, '#2168b4', '#133777')
        )
    return (
      steel +
      p(rim, glass, 1.8, '#d8f2f4') +
      p('M51 94Q92 49 200 59', white, 3) +
      tintDrop +
      p(rim, glass, 1.6) +
      rep(2, (j) => {
        const x = (v) => (j ? 360 - v : v)
        return (
          t(x(27), 77, 'O₂', blue, 15) +
          arrow(x(22), 85, x(32), 116, blue, 2) +
          label(x(73), 109, 'OH⁻', colored ? '#ac2258' : edge, 15) +
          p(`M${x(142)} 150Q${x(73)} 150 ${x(44)} 129`, ink, 1.8) +
          arrow(x(52), 134, x(39), 124, ink, 1.9) +
          t(x(81), 140, 'e⁻', ink, 14) +
          t(x(117), 164, 'Fe', ink, 14) +
          arrow(x(129), 158, x(159), 141, teal, 1.65, 6)
        )
      }) +
      label(180, 102, 'Fe²⁺', colored ? '#144fa1' : edge, 15) +
      (colored
        ? t(180, 76, '蓝色沉淀', '#164d96', 13) +
          rep(2, (j) => label(j ? 266 : 94, 86, '红色', '#ac2258', 13))
        : rep(2, (j) => {
            const x = (v) => (j ? 360 - v : v)
            return (
              t(x(126), 95, 'Cl⁻', edge, 14) +
              arrow(x(91), 103, x(110), 103, teal, 1.7, 6) +
              arrow(x(135), 100, x(162), 114, teal, 1.7, 6)
            )
          })) +
      t(180, 192, '生铁片', edge, 14)
    )
  }
  examFigure(
    'C2025-江苏-16',
    '盐水液滴下铁的吸氧腐蚀，中心和边缘的物质迁移',
    (i) => {
      if (i < 2)
        return (
          saltDrop(i === 1) +
          (i
            ? tag(180, 27, '先看液滴两侧，再看中心', teal, 14, 202, fog) +
              t(180, 218, '较长时间后还可能出现黄色 FeOOH 斑点', brick, 14)
            : tag(180, 27, 'NaCl 溶液中加入 K₃[Fe(CN)₆] 和酚酞', pine, 14, 283, fog) +
              t(180, 218, '预计不同区域会出现什么现象？', ink, 14))
        )
      return (
        tag(180, 24, '等量样品，浸泡温度和时间相同', pine, 14, 249, fog) +
        rep(2, (j) => {
          const y = 77 + 86 * j
          return (
            vessel(47, y + 21, 59, 48, 0.68, 'water', sediment(5, 44, 48, 10, '#bd7b38', '#8a5525'), false) +
            t(47, y + 40, j ? '蒸馏水' : 'NaOH 溶液', edge, 13) +
            arrow(81, y, 139, y, gray, 1.7) +
            t(110, y - 10, '过滤', edge, 13) +
            tube(161, y + 31, colors.water, 58, 23, 0.53) +
            arrow(182, y, 239, y, gray, 1.7) +
            t(210, y - 10, 'HNO₃', edge, 13) +
            tube(261, y + 31, colors.water, 58, 23, 0.53, sediment(-7, -5, 14, 7, white, shade)) +
            droplet(261, y - 35, 'water', 0.72) +
            t(307, y - 30, 'AgNO₃', blue, 13) +
            t(311, y + 5, '白色沉淀', edge, 13) +
            t(311, y + 24, '刚出现', edge, 13)
          )
        }) +
        sub(179, 221, '取等体积滤液，加入等量且过量的稀硝酸')
      )
    },
    [
      [
        '定位显色区',
        String.raw`液滴边缘氧气充足，$\ce{O2 + 2H2O + 4e- -> 4OH-}$，酚酞变红。中心铁失电子，$\ce{Fe^2+}$ 与铁氰化钾反应生成蓝色沉淀。注意区分电子在铁内的移动和离子在液滴中的移动。`,
      ],
      [
        '比较脱氯效果',
        String.raw`碱液和蒸馏水各取 $5\,\mathrm{mL}$。浸泡、过滤后各取 $2\,\mathrm{mL}$ 滤液，分别加 $3\,\mathrm{mL}$ 题给硝酸消除 $\ce{OH-}$ 的干扰，再滴入同浓度的硝酸银。以刚出现白色沉淀为标志，所需硝酸银越少，原滤液中 $\ce{Cl-}$ 浓度越大，脱氯效果越好。`,
      ],
    ],
    231
  )

  const graphite = (x, y, w, h, metal = false) => {
    return crisp(
      r(x, y, w, h, '#152e37') +
        r(x + 2, y + 2, w - 4, h - 4, '#374857') +
        r(x + 3, y + 3, 2, h - 8, '#768995') +
        r(x + w - 4, y + 5, 2, h - 8, '#22343f') +
        (metal
          ? r(x - 2, y + 19, 5, h - 21, '#8399a0') +
            r(x - 2, y + 22, 2, h - 27, '#c9dbd9') +
            rep(5, (j) => r(x - 4 + (j % 2), y + 23 + (j * (h - 27)) / 5, 4, 5, '#95aeb5'))
          : '')
    )
  }
  function membrane(x, y, h, w = 10) {
    return crisp(
      r(x - w / 2, y, w, h, teal) +
        r(x - w / 2 + 1.5, y + 1, w - 3, h - 2, fog) +
        rep(Math.floor((h - 2) / 6), (j) =>
          r(x - w / 2 + 1.5 + (j % 2) * 3, y + 2 + j * 6, w - 6, 2, '#60b8a6')
        )
    )
  }
  function pump(x, y, reverse) {
    return g(
      x,
      y,
      panel(-10, 8, 20, 6, 'slate') +
        o(0, 0, 12, ivory, edge, 2) +
        o(0, 0, 8, fog, teal, 1.5) +
        rep(3, (j) =>
          g(0, 0, f(reverse ? 'M0 0L-2 -7Q-6 -6 -6 -3Z' : 'M0 0L2 -7Q6 -6 6 -3Z', teal), j * 120)
        ) +
        dot(0, 0, 2.8, ink)
    )
  }
  function flowLoop(right) {
    const x = (v) => (right ? 360 - v : v)
    const pipe = `M${x(107)} 63V46H${x(37)}V176H${x(107)}V158`
    const col = right ? '#f5df90' : colors.ferrous
    return (
      p(pipe, glass, 10) +
      p(pipe, col, 6.5) +
      p(pipe, ivory, 1.25) +
      arrow(x(95), 46, x(57), 46, ink, 1.8, 7) +
      arrow(x(42), 176, x(60), 176, ink, 1.7, 6) +
      pump(x(78), 176, right) +
      panel(x(37) - 31, 82, 62, 61, 'slate') +
      r(x(37) - 28, 85, 56, 55, clear) +
      r(x(37) - 28, 94, 56, 46, col) +
      r(x(37) - 25, 88, 2, 46, white) +
      (right
        ? t(x(37), 110, 'Fe³⁺', ink, 14) + t(x(37), 132, 'Fe²⁺', ink, 14)
        : t(x(37), 121, 'Fe²⁺', ink, 14))
    )
  }
  function ironCell(i) {
    const discharging = i === 1
    const wire = !i
      ? dot(134, 25, 3.8, ink) + dot(226, 25, 3.8, ink)
      : l(134, 25, 226, 25, ink, 2.5) +
        (discharging
          ? o(180, 25, 14, '#fff0b0', ink, 1.9) + p('M170 15L190 35M190 15L170 35', brick, 1.85)
          : panel(157, 12, 46, 26, 'slate') + r(161, 16, 38, 18, ivory) + t(180, 30, '电源', ink, 13)) +
        rep(2, (j) => {
          const x = 134 + 92 * j,
            up = discharging !== !!j
          return arrow(x, up ? 55 : 28, x, up ? 28 : 55, j ? teal : rust, 2.8, 9)
        })
    return (
      flowLoop(false) +
      flowLoop(true) +
      panel(87, 60, 186, 100, 'slate') +
      r(91, 64, 89, 92, colors.ferrous) +
      r(180, 64, 89, 92, '#f5df90') +
      membrane(180, 60, 100, 12) +
      rep(2, (j) => {
        const x = 134 + 92 * j
        return (
          l(x, 25, x, 74, ink, 2.5) +
          clamp(x, 70, 0.88) +
          graphite(x - 9, 77, 18, 49, !j && !!i) +
          t(x + (j ? 22 : -22), 17, j ? 'b' : 'a', ink, 15) +
          t(x, 146, j ? 'Fe³⁺ / Fe²⁺' : 'Fe²⁺', ink, 13)
        )
      }) +
      wire +
      (!i
        ? t(180, 37, '外电路接点', edge, 12.5) +
          t(180, 182, '隔膜', pine) +
          t(77, 205, '泵', edge, 13) +
          t(282, 205, '泵', edge, 13) +
          t(180, 227, '石墨电极与负载铁的石墨电极', edge, 13)
        : discharging
          ? tag(65, 23, '放电', brick, 14, 58, warm) +
            label(117, 39, 'e⁻', brick, 13) +
            label(242, 39, 'e⁻', pine, 13) +
            arrow(212, 114, 147, 114, teal, 2.3) +
            label(180, 103, '阴离子', teal, 13) +
            t(180, 183, 'a 为负极', brick) +
            t(180, 209, 'Fe + 2Fe³⁺ → 3Fe²⁺', ink, 16) +
            sub(180, 230, '消耗 2 mol Fe³⁺，共生成 3 mol Fe²⁺')
          : tag(65, 23, '充电', pine, 14, 58, fog) +
            label(117, 39, 'e⁻', brick, 13) +
            label(242, 39, 'e⁻', pine, 13) +
            arrow(147, 114, 212, 114, teal, 2.3) +
            label(180, 103, '阴离子', teal, 13) +
            t(180, 182, '两侧 Fe²⁺ 都减少', teal) +
            t(89, 209, 'Fe²⁺ + 2e⁻ → Fe', ink, 14) +
            t(267, 209, 'Fe²⁺ → Fe³⁺ + e⁻', ink, 14) +
            t(90, 231, 'a · 析铁', pine, 13) +
            t(269, 231, 'b · 氧化', brick, 13))
    )
  }
  examFigure(
    'C2025-山东-12',
    '全铁液流电池的循环管路、两个电极和隔膜',
    ironCell,
    [
      [
        '放电找负极',
        String.raw`a 室只有亚铁离子与固态铁构成氧化还原电对，故 a 极上 $\ce{Fe -> Fe^2+ + 2e-}$。b 极上 $\ce{Fe^3+ + e- -> Fe^2+}$。阴离子向 a 室移动以平衡电荷。两个半反应相加，注意配平电子。`,
      ],
      [
        '将反应倒过来',
        String.raw`充电时电源迫使反应逆向进行。a 接电源负极，$\ce{Fe^2+}$ 得电子析出铁。b 接电源正极，$\ce{Fe^2+}$ 失电子变成 $\ce{Fe^3+}$。两室都消耗 $\ce{Fe^2+}$，浓度都下降。`,
      ],
    ],
    242
  )
  function ureaEnergy(solved) {
    const span = (x, y1, y2, name, offset, c) =>
      arrow(x, y1, x, y2, c, 1.6, 5, '', true) + label(x + offset, (y1 + y2) / 2 + 4, name, c, 13)
    const c = solved ? teal : ink
    return (
      arrow(15, 178, 194, 178, ink, 1.5, 6) +
      arrow(15, 178, 15, 24, ink, 1.5, 6) +
      t(23, 17, '能量', ink, 13) +
      t(107, 196, '反应进程', edge, 12.5) +
      l(31, 29, 93, 29, light, 1.3) +
      l(31, 50, 52, 50, light, 1.3) +
      l(83, 161, 146, 161, light, 1.3) +
      l(122, 63, 190, 63, light, 1.3) +
      l(165, 139, 190, 139, light, 1.3) +
      p('M47 50C52 50 56 29 66 29C83 29 86 161 109 161S135 63 151 63S162 139 177 139', edge, 2.1) +
      span(38, 50, 29, 'E₁', -12, c) +
      span(89, 161, 29, 'E₂', -13, solved ? gray : ink) +
      span(128, 161, 63, 'E₃', -13, c) +
      span(186, 139, 63, 'E₄', -13, solved ? gray : ink) +
      dot(47, 50, 2.7, blue) +
      dot(109, 161, 2.7, teal) +
      dot(177, 139, 2.7, brick) +
      label(46, 69, 'R', blue, 13) +
      label(108, 154, 'I', teal, 13) +
      label(176, 156, 'P', brick, 13)
    )
  }
  function ureaCell(marked) {
    return (
      panel(202, 69, 149, 105, 'slate') +
      r(206, 73, 141, 97, clear) +
      r(206, 84, 141, 86, colors.water) +
      membrane(277, 69, 105, 27) +
      crisp(
        r(218, 54, 9, 47, glass) +
          r(220, 53, 5, 48, clear) +
          r(331, 53, 9, 19, glass) +
          r(333, 52, 5, 22, clear)
      ) +
      t(220, 26, 'CO₂', ink, 13) +
      arrow(222, 33, 222, 67, teal, 1.8, 7) +
      bubbles(223, 122, 4, sea) +
      bubbles(334, 114, 5, sea) +
      p('M257 70V42H298V70', ink, 2.2) +
      panel(250, 31, 55, 23, 'slate') +
      r(254, 35, 47, 15, ivory) +
      t(278, 47, '电源', ink, 12.5) +
      graphite(250, 72, 14, 99) +
      graphite(290, 72, 14, 99) +
      t(257, 95, 'a', ivory, 13) +
      t(297, 95, 'b', ivory, 13) +
      label(232, 135, 'NO₃⁻', edge, 13) +
      t(324, 134, 'H₂O', ink, 13) +
      arrow(289, 125, 265, 125, teal, 1.9) +
      label(277, 115, 'H⁺', teal, 13) +
      label(320, 89, 'O₂', blue, 13) +
      arrow(318, 120, 318, 96, blue, 1.6, 6) +
      arrow(233, 140, 233, 153, teal, 1.7, 6) +
      t(228, 166, '尿素', pine, 13) +
      t(277, 195, '质子交换膜', pine, 13) +
      (marked ? label(240, 65, '−', blue, 16) + label(315, 65, '+', brick, 15) : '')
    )
  }
  examFigure(
    'C2023-北京-16',
    '两步合成尿素的能量图和电解装置，分属不同的制备方法',
    (i) => {
      if (!i)
        return (
          ureaEnergy(false) +
          split(198, 25, 174) +
          ureaCell(false) +
          t(180, 219, 'R 为 CO₂(l) + 2NH₃(l)，I 为 NH₂COONH₄(l)', ink, 13.5) +
          t(180, 242, 'P 为 CO(NH₂)₂(l) + H₂O(l)', ink, 13.5)
        )
      if (i === 1)
        return (
          ureaEnergy(true) +
          split(198, 27, 166) +
          tag(278, 28, '从每步起点量起', pine, 13, 127, fog) +
          t(277, 60, 'R → I', blue, 16) +
          t(277, 84, '放热　活化能 E₁', ink, 14) +
          t(277, 122, 'I → P', brick, 16) +
          t(277, 146, '吸热　活化能 E₃', ink, 14) +
          tag(277, 180, 'E₁ < E₃', pine, 15, 88, fog) +
          t(180, 221, '总焓变  ΔH = (E₁ − E₂) + (E₃ − E₄)', ink, 15) +
          sub(180, 244, '两座峰高度不同，不能直接用 E₁ − E₄')
        )
      return (
        tag(95, 25, 'a · 还原硝酸根', pine, 14, 145, fog) +
        t(93, 53, '2NO₃⁻ + CO₂', ink, 15) +
        t(93, 75, '+ 18H⁺ + 16e⁻', ink, 15) +
        arrow(93, 84, 93, 110, teal) +
        t(93, 133, 'CO(NH₂)₂ + 7H₂O', pine, 15) +
        tag(94, 163, 'b · 水氧化放出 O₂', brick, 14, 153, warm) +
        t(94, 188, 'b 是阳极', brick) +
        ureaCell(true) +
        l(15, 207, 345, 207, light, 1.3) +
        t(180, 229, '返滴定时先用过量酸吸收 NH₃', ink, 14) +
        t(180, 249, '再用 NaOH 测出剩余的酸', edge, 13)
      )
    },
    [
      [
        '读两步能量',
        String.raw`R、I、P 依次为反应物、中间产物和最终产物。求正反应活化能，从各步起点量到对应的峰顶，分别为 $E_1$ 和 $E_3$。求反应热，用终点能量减去起点能量。第一步为负，第二步为正。`,
      ],
      [
        '电极与定氮',
        String.raw`b 析氧，发生氧化。a 极上两个氮分别从 $+5$ 价降到 $-3$ 价，共得 16 个电子。另做定氮实验时，消化液中的 $\ce{NH4+}$ 转为氨。由 $n(\ce{NH3})=2n(\ce{H2SO4})-n(\ce{NaOH})$ 可知，还需样品质量、所加硫酸的浓度和体积。`,
      ],
    ],
    261
  )
})()
