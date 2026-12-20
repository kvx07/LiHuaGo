'use strict'
;(() => {
  const {
    ink,
    edge,
    gray,
    light,
    ivory,
    pine,
    teal,
    fog,
    ice,
    blue,
    brick,
    rust,
    warm,
    num,
    rep,
    p,
    l,
    o,
    g,
    t,
    sub,
    label,
    tag,
    dash,
    arrow,
    xy,
    ball,
    panel,
    split,
    caption,
  } = islandInk
  const { tube, colors } = inkLab
  const { ring, species, shells, polygon, skeleton, bond } = inkBonds
  function crown(x, y, s, mode = 'free') {
    const z = s * 0.84
    const pts = Array.from({ length: 15 }, (_, j) => xy(x, y, j % 3 ? s : z, -90 + 24 * j))
    return (
      skeleton(pts, [], ink, 4, 1.85) +
      (mode === 'show' ? rep(5, (j) => dash(...pts[j * 3], x, y, teal, 1.5, '3 3')) : '') +
      rep(5, (j) => species(...pts[j * 3], 'O', brick, 14)) +
      (mode === 'free' ? '' : species(x, y, 'Na⁺', teal, 14))
    )
  }
  const benzyl = (x, y, s) =>
    ring(x, y, 20, [1, 3, 5]) +
    p(`M${x} ${y - 20}v-18l15 -9`, ink, 1.9) +
    species(x + 21, y - 51, s, s === 'F' ? teal : brick, 15)
  examFigure(
    'C2025-江苏-4',
    '苄氯与氟化钠在冠醚存在下发生取代，比较两种离子',
    (i) => {
      if (!i)
        return (
          benzyl(25, 91, 'Cl') +
          t(56, 80, '+') +
          t(82, 80, 'NaF', blue) +
          t(108, 80, '+') +
          crown(146, 77, 31) +
          arrow(181, 78, 206, 78, ink) +
          benzyl(226, 91, 'F') +
          t(255, 80, '+') +
          crown(294, 78, 32, 'ion') +
          species(343, 78, 'Cl⁻', blue, 13) +
          t(28, 138, '苄氯') +
          t(146, 138, '15-冠-5') +
          t(302, 138, '配合物 X', pine, 13) +
          sub(180, 170, '比较 F、Cl 的电负性和 F⁻、Na⁺ 的半径')
        )
      if (i === 1)
        return (
          split(180, 13, 164) +
          shells(90, 91, 9, [2, 8], 51, 'ochre') +
          shells(270, 91, 11, [2, 8], 42) +
          caption(90, 21, 'F⁻ · 10 个电子', brick) +
          caption(270, 21, 'Na⁺ · 10 个电子', pine) +
          t(90, 169, '核电荷数较小', brick) +
          t(270, 169, '对电子吸引较强', pine) +
          tag(180, 97, '半径 ＞', blue, 14, 62, ice)
        )
      return (
        crown(84, 87, 63, 'show') +
        species(170, 89, 'Cl⁻', blue) +
        caption(99, 174, 'X · 冠醚包合 Na⁺', pine) +
        split(189, 16, 157) +
        rep(
          2,
          (j) =>
            panel(249, 40 + j * 52, 50, 46, j ? 'slate' : 'jade') +
            label(274, 68 + 52 * j, j ? 'Cl' : 'F', ink, 17)
        ) +
        arrow(231, 126, 231, 47, teal, 2.6) +
        t(271, 21, '同族向上', ink) +
        t(271, 168, '电负性增强', pine)
      )
    },
    [
      [
        '数电子',
        '先换算电子数。$9+1=11-1=10$，两种离子都是 2、8 排布。同电子层结构下，核电荷越大，半径越小，故 $r(\\ce{F-})>r(\\ce{Na+})$。',
      ],
      [
        '排除干扰',
        '冠醚中氧原子朝向钠离子，可用孤电子对与钠离子配位，图中虚线表示这种相互作用。冠醚本身是中性分子，不能把它和钠离子间的作用判成离子键。同族向上电负性增强，$\\chi(\\ce{F})>\\chi(\\ce{Cl})$。',
      ],
    ],
    186
  )
  // Right-hand quinone skeleton. In Z the new six-membered ring shares
  // a bond with the five-membered ring and retains one double bond.
  function quinone(x, y, R, product, mark = false) {
    const d = Math.sqrt(3) / 2,
      xr = x + d * R
    const base =
      ring(x - 2 * d * R, y, R, [1, 3, 5]) +
      ring(x, y, R, product ? [2] : [1]) +
      bond(x, y - R, x, y - R * 1.84, 2, ink, 3.5) +
      species(x, y - R * 1.98, 'O')
    if (!product)
      return (
        base +
        bond(x, y + R, x, y + R * 1.84, 2, ink, 3.5) +
        species(x, y + R * 1.98, 'O') +
        bond(xr, y - R / 2, xr + 0.81 * R, y - 0.97 * R) +
        species(xr + 1.27 * R, y - 1.11 * R, 'OH')
      )
    const a = [xr, y + R * 0.5],
      b = [x, y + R],
      w = xy(xr, y - R * 0.5, 0.96 * R, -30)
    const c = xy(...b, R, 78),
      u = xy(...a, R, 42),
      v = xy(...u, R, 114)
    // Traverse the hexagon clockwise from u. Its last edge v→u is
    // already drawn by the adjoining five-membered ring.
    const center = xy(...u, R, 54)
    const cyc = polygon(...center, R, 6, -126)
    return (
      base +
      bond(xr, y - 0.5 * R, ...w, 2, ink, 3.5) +
      species(...xy(...w, 4.8, -30), 'O') +
      p('M' + [a, u, v, c, b].map((point) => point.map(num).join(' ')).join('L'), ink, 1.9) +
      skeleton(cyc, [3], ink, 3.6, 1.9, mark ? brick : ink, [5]) +
      species(...c, 'O') +
      (mark
        ? rep(4, (j) => {
            const [xx, yy] = [u, a, v, cyc[1]][j]
            return o(xx, yy, j ? 4 : 7, j ? ivory : warm, j ? teal : brick, 2)
          })
        : '')
    )
  }
  examFigure(
    'C2025-江苏-9',
    '辨认萘醌衍生物、环己二烯和多环产物的碳骨架',
    (i) => {
      if (!i)
        return (
          quinone(65, 80, 18, false) +
          t(109, 84, '+', edge) +
          ring(143, 80, 20, [5, 1]) +
          arrow(173, 80, 235, 80, ink) +
          t(204, 68, '硝酸铈铵', gray, 12.4) +
          sub(204, 101, '0～5 ℃') +
          quinone(286, 71, 17, true) +
          caption(50, 151, 'X') +
          caption(143, 151, 'Y') +
          caption(287, 151, 'Z') +
          sub(180, 180, '圈出 Y 中所有双键碳，再检查 Z 的空间构型')
        )
      if (i === 1)
        return (
          ring(104, 94, 59, [5, 1], ink, blue) +
          rep(6, (j) => ball(...xy(104, 94, 59, j * 60 - 90), 8, [3, 4].includes(j) ? 'clay' : 'azure')) +
          ball(212, 55, 7, 'azure') +
          t(272, 60, '双键碳 · sp²', blue) +
          ball(212, 99, 7, 'clay') +
          t(272, 104, '饱和碳 · sp³', brick) +
          tag(267, 151, '2 ∶ 4 = 1 ∶ 2', teal, 15, 124, fog)
        )
      return (
        quinone(103, 76, 29, true, true) +
        t(285, 51, '圈出一个', ink) +
        t(285, 75, '饱和碳', brick) +
        p('M239 70H160L151 95', brick, 1.6) +
        arrow(151, 95, 150, 105, brick, 1.7) +
        t(286, 116, '与三个碳', teal) +
        t(286, 138, '直接相连', teal) +
        caption(180, 183, '这四个碳不可能全部共面', brick)
      )
    },
    [
      [
        '数两类碳',
        'Y 的两条双键没有共用碳原子，蓝色的 4 个碳为 $\\mathrm{sp^2}$，橙色的 2 个为 $\\mathrm{sp^3}$。按题目所给的先后顺序，$\\mathrm{sp^3}:\\mathrm{sp^2}=2:4=1:2$。',
      ],
      [
        '查四面体',
        'Z 中橙圈处为四面体构型的饱和碳，直接连着三个碳。即使键线式画在纸面上，这四个碳也无法共面。右下角的碳碳双键还能与 $\\ce{Br2}$ 加成。',
      ],
    ],
    195
  )
  function hydroxyAldehyde(x, y, k, mark = false) {
    return g(
      x,
      y,
      p('M-18 -23H-5L0 0V22M-19 11L0 0H20', ink, 1.9) +
        species(-31, -23, 'HO', blue, 14) +
        species(34, 0, 'CHO', mark ? brick : ink, 14) +
        (mark ? p('M15 -12H53V12H15Z', brick, 1.65, 'none', '4 3') : ''),
      0,
      k
    )
  }
  function unsaturatedLactone(x, y, R, mark = false) {
    const coords = polygon(x, y, R, 6, 0)
    return (
      skeleton(coords, [1], ink, 4, 1.95, mark ? brick : ink) +
      bond(x + R, y, x + R * 1.82, y, 2) +
      species(x + R * 1.93, y, 'O', ink, 15) +
      species(...coords[5], 'O', ink, 15) +
      rep(2, (j) => bond(x - R, y, ...xy(x - R, y, R * 0.85, 138 + j * 84)))
    )
  }
  const diester = (x, y) =>
    g(
      x,
      y,
      p('M-18 -17L0 0L-18 18M44 -18H16L0 0L16 19M44 19L60 4M44 19L60 34', ink, 1.9) +
        bond(15, 19, 45, 19, 2) +
        species(46, -18, 'OH', ink, 14) +
        species(87, 3, 'COOC₂H₅', ink, 13) +
        species(87, 36, 'COOC₂H₅', ink, 13)
    )
  examFigure(
    'C2025-山东-14',
    '异丁醛 M 经中间体 N、P 合成内酯 Q 的路线',
    (i) => {
      if (!i)
        return (
          p('M18 28L33 49L18 70M33 49H54', ink, 2) +
          species(70, 49, 'CHO', ink, 15) +
          arrow(102, 49, 159, 49, ink, 1.8) +
          label(130, 39, 'X', pine, 14) +
          hydroxyAldehyde(209, 49, 1.08) +
          tag(47, 94, 'M', teal, 14, 35, fog) +
          tag(208, 94, 'N', teal, 14, 35, fog) +
          arrow(244, 66, 244, 128, ink, 1.8) +
          t(299, 101, 'CH₂(COOC₂H₅)₂', pine, 12.5) +
          diester(215, 162) +
          arrow(179, 166, 111, 166, ink, 1.8) +
          t(144, 153, '① OH⁻', pine, 13) +
          t(144, 188, '② H⁺，△', pine, 13) +
          unsaturatedLactone(53, 166, 24) +
          tag(53, 220, 'Q', teal, 14, 35, fog) +
          tag(234, 220, 'P', teal, 14, 35, fog)
        )
      if (i === 1)
        return (
          split(180, 13, 169) +
          tag(90, 22, 'N · 醛基', brick, 14, 112, warm) +
          tag(270, 22, 'Q · 碳碳双键', brick, 14, 136, warm) +
          hydroxyAldehyde(84, 77, 1.28, true) +
          unsaturatedLactone(258, 83, 36, true) +
          rep(2, (j) => {
            const x = 90 + 180 * j
            return (
              tube(x - 35, 190, 'perm', 54, 22, 0.54) +
              arrow(x - 14, 163, x + 14, 163, teal, 1.85) +
              tube(x + 35, 190, colors.water, 54, 22, 0.54)
            )
          }) +
          caption(180, 218, '酸性高锰酸钾溶液均褪色，不能鉴别', brick)
        )
      return (
        tag(180, 23, '取 P 中的一处酯基来看', teal, 14, 221, fog) +
        bond(84, 91, 133, 91) +
        bond(141, 82, 141, 58, 2) +
        bond(149, 91, 201, 91, 1, brick, 4, 2.7) +
        bond(217, 91, 254, 91) +
        species(75, 91, 'R', ink, 17) +
        species(141, 49, 'O', ink, 17) +
        species(141, 91, 'C', ink, 17) +
        species(209, 91, 'O', teal, 17) +
        species(276, 91, 'C₂H₅', teal, 17) +
        dash(175, 73, 175, 108, brick, 1.8, '4 3') +
        label(220, 59, '断开这条键', brick, 13) +
        arrow(181, 69, 176, 79, brick, 1.7, 6) +
        arrow(175, 117, 175, 145, teal) +
        t(216, 136, 'OH⁻', teal, 14) +
        t(99, 173, 'RCOO⁻', ink, 17) +
        t(175, 173, '+', ink, 17) +
        t(257, 173, 'C₂H₅OH', teal, 17) +
        caption(180, 211, '乙氧基变成乙醇，不能写成乙酸', pine)
      )
    },
    [
      [
        '检查能否鉴别',
        String.raw`N 含醛基，Q 含碳碳双键，都能被酸性高锰酸钾氧化。若只看紫色是否褪去，两支试管中的现象相同，无法据此区分。`,
      ],
      [
        '追踪乙氧基',
        String.raw`在 $\ce{-COOC2H5}$ 中，乙基通过氧与羰基相连。碱性水解时，生成羧酸盐和乙醇。若要水解得到乙酸，酯基中的羰基碳就要直接连着甲基。P 中两个酯基都连在同一个双键碳上。`,
      ],
    ],
    233
  )

  function pentanone(x, y, k) {
    return g(
      x,
      y,
      p('M-29 16L0 0L29 16L58 0L87 16', ink, 2.1) + bond(0, 0, 0, -26, 2) + species(0, -31, 'O', brick, 16),
      0,
      k
    )
  }
  // In E and the positional isomer the carbonyl carbon of benzaldehyde
  // becomes the carbon that bears OH. The rest of pentan-2-one is unchanged.
  function aldol(x, y, side = false, mark = false) {
    const R = 18,
      d = (R * Math.sqrt(3)) / 2
    const points = Array.from({ length: 7 }, (_, j) => [d * (j + 1), -R * (1 + (j % 2)) * 0.5])
    const chain = points.slice(0, side ? 5 : 7)
    return g(
      x,
      y,
      ring(0, 0, R, [1, 3, 5]) +
        p('M' + chain.map((pt) => pt.map(num).join(' ')).join('L'), ink, 1.85) +
        (side ? p(`M${3 * d} ${-R / 2}v${R}l${d} ${R / 2}`, ink, 1.85) : '') +
        bond(...points[1], 2 * d, -R * 1.92) +
        species(2 * d, -R * 2.25, 'OH', ink, 13) +
        bond(...points[3], 4 * d, -R * 1.92, 2, ink, 3.4) +
        species(4 * d, -R * 2.25, 'O', ink, 13) +
        (mark ? bond(...points[1], ...points[2], 1, side ? rust : teal, 4, 3.8) : '')
    )
  }
  function closure(x, y, cyclic) {
    return g(
      x,
      y,
      p('M-29 17L0 34L29 17V-17L0 -34', ink, 2) +
        bond(0, -34, 0, -61, 2) +
        species(0, -66, 'O') +
        bond(29, 17, 53, 31, 2) +
        species(58, 34, 'O') +
        p('M-55 30L-29 17V46', ink, 2) +
        species(-63, 34, 'R¹', ink, 15) +
        species(-29, 55, 'R²', ink, 15) +
        (cyclic
          ? bond(-29, 17, -29, -17) +
            bond(-29, -17, 0, -34, 1, teal, 4, 3.4) +
            species(-29, -17, 'O', teal, 16)
          : bond(-29, 17, -36, -11) +
            species(-36, -15, 'OH', teal, 15) +
            bond(0, -34, -27, -46) +
            species(-35, -49, 'HO', brick, 15) +
            dash(-22, -20, -4, -31, teal, 2, '3 3'))
    )
  }
  examFigure(
    'C2023-北京-17',
    'A 和 D 从两条支路汇合到 J，另列中间体 E 的键线式',
    (i) => {
      if (!i)
        return (
          tag(53, 23, 'A · 含羧基', pine, 13, 96, fog) +
          t(53, 46, 'C₂H₃BrO₂', ink, 14) +
          arrow(105, 33, 170, 33, ink, 1.75) +
          t(137, 22, 'C₂H₅OH', teal, 13) +
          t(137, 55, '浓硫酸、△', edge, 12.5) +
          t(184, 38, 'B', ink, 16) +
          arrow(197, 33, 264, 33, ink, 1.75) +
          t(228, 23, 'Zn', teal, 13) +
          p('M264 33H272V128H262', ink, 1.75) +
          arrow(272, 85, 313, 85, ink, 1.7) +
          t(293, 74, 'H₂O', teal, 13) +
          tag(331, 90, 'J', teal, 15, 30, fog) +
          tag(41, 115, 'D', pine, 14, 37, fog) +
          t(41, 137, 'C₇H₆O', ink, 14) +
          g(93, 106, pentanone(0, 0, 0.69)) +
          arrow(73, 128, 163, 128, ink, 1.8) +
          t(118, 149, 'NaOH、H₂O', edge, 12.5) +
          t(176, 133, 'E', ink, 16) +
          arrow(188, 128, 245, 128, ink, 1.8) +
          t(216, 118, '经 F', teal, 13) +
          t(255, 133, 'G', ink, 15) +
          l(12, 161, 348, 161, light, 1.2) +
          t(34, 210, 'E', pine, 16) +
          aldol(82, 218) +
          t(268, 201, 'G 的分子式', edge, 13) +
          t(268, 225, 'C₁₂H₁₆O', ink, 16)
        )
      if (i === 1)
        return (
          tag(180, 24, '2-戊酮中，羰基两侧都有 α-H', teal, 14, 219, fog) +
          pentanone(152, 69, 0.96) +
          o(124, 84, 5.5, fog, teal, 2.2) +
          o(180, 84, 5.5, warm, rust, 2.2) +
          arrow(71, 101, 115, 89, teal, 1.8) +
          arrow(283, 101, 189, 89, rust, 1.8) +
          t(63, 122, '甲基侧成键', pine, 14) +
          t(287, 122, '亚甲基侧成键', brick, 14) +
          split(180, 134, 116) +
          aldol(40, 194, false, true) +
          aldol(226, 194, true, true) +
          t(91, 238, '题给 E', teal) +
          t(270, 238, '位置异构副产物', brick)
        )
      return (
        tag(90, 23, 'K 水解、酸化', pine, 14, 138, fog) +
        tag(268, 23, 'L · 六元内酯', pine, 14, 137, fog) +
        closure(88, 110, false) +
        closure(274, 110, true) +
        arrow(158, 109, 194, 109, teal, 2) +
        t(176, 96, '−H₂O', teal, 13) +
        t(180, 199, 'R¹ 为 C₆H₅CH₂CH₂—，R² 为 CH₃CH₂CH₂—', ink, 14) +
        caption(180, 230, '羟基的氧与羧基的碳形成新键', pine)
      )
    },
    [
      [
        '换一侧成键',
        String.raw`由 E 的苯环和带羟基的碳倒推，D 是苯甲醛。2-戊酮的羰基吸电子，相邻碳上的 $\ce{C-H}$ 键极性增强。若改用另一侧的碳与醛基碳成键，仍保留酮羰基，就得到右图的副产物。`,
      ],
      [
        '数环上原子',
        String.raw`A 酯化得到 $\ce{BrCH2COOC2H5}$。按题给锌参与的反应，将 $\ce{-CH2COOC2H5}$ 接到 G 的羰基碳上得到 J。往后看 K 的水解产物，沿羟基氧到羧基碳数出六个原子，分子内酯化便形成 L 的第二个六元环。`,
      ],
    ],
    254
  )
})()
