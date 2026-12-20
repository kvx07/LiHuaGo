'use strict'
;(() => {
  const {
    ink,
    edge,
    gray,
    light,
    white,
    pine,
    teal,
    fog,
    ice,
    blue,
    sea,
    brick,
    orange,
    rust,
    warm,
    rep,
    p,
    l,
    g,
    f,
    crisp,
    group,
    r,
    dot,
    t,
    sub,
    label,
    tag,
    chip,
    dash,
    arrow,
    xy,
    arcArrow,
    panel,
    split,
    caption,
  } = islandInk
  const { vessel, tube, conical, volumetric, bubbles, sediment, burette, colors, glass, rim, clear, shade } =
    inkLab

  function levelView(x, y, c, show) {
    return g(
      x,
      y,
      crisp(
        r(-12, -44, 24, 96, clear) +
          r(-12, 0, 24, 52, colors.water) +
          r(-14, -44, 2, 96, glass) +
          r(12, -44, 2, 96, glass) +
          r(8, 1, 2, 51, rim) +
          r(-5, 2, 2, 48, white)
      ) +
        p('M-12 -6Q0 6 12 -6', teal, 1.7, colors.water) +
        rep(16, (j) =>
          l(-13, 6 * j - 42, (j + 7) % 10 ? ((j + 7) % 5 ? -7 : -4) : 0, 6 * j - 42, gray, 1.1)
        ) +
        t(24, -19, '20', ink, 13) +
        t(24, 41, '21', ink, 13) +
        dash(-47, 0, 16, 0, c, 1.65, '3 2') +
        p('M-64 0Q-54 -12 -43 0Q-54 10 -64 0Z', ink, 1.6, white) +
        dot(-51, 0, 4, ink) +
        r(-51, -2, 2, 2, white) +
        (show ? dot(0, 0, 3.1, rust) + tag(-42, 36, '平视', teal, 13, 44, fog) : '')
    )
  }
  // The poured water remains level even when the beaker is tipped.
  function pouring(x, y, fromLeft = false) {
    const cup =
      f('M0 0L13 13L34 -6L23 -17Z', clear) +
      f('M0 0L13 13L27 0Z', colors.water) +
      l(0, 0, 27, 0, sea, 1.3) +
      p('M0 0L13 13L34 -6L23 -17L26 -19', glass, 2) +
      l(1, -1, 22, -17, rim, 1.3) +
      p('M14 9L30 -6L23 -13', shade, 1.5) +
      crisp(
        r(10, 0, 2, 4, white) +
          r(12, 3, 2, 3, white) +
          r(16, -7, 2, 3, white) +
          r(22, -14, 2, 2, white) +
          r(24, -12, 2, 2, white)
      )
    return g(x, y, fromLeft ? group(cup, 'transform="scale(-1 1)"') : cup)
  }
  const grip = (x, y) =>
    g(
      x,
      y,
      crisp(
        f('M-8 0H4V-3H12V-1H17V3H24V14H16V17H4V14H-7V11H-10V3H-8Z', '#734530') +
          f('M-7 2H5V-1H11V1H16V5H22V12H15V15H5V12H-6V10H-8V4H-7Z', '#ffc583') +
          r(-7, 3, 13, 3, '#ffe5ab') +
          r(-8, 6, 14, 1.75, '#aa583a') +
          r(-7, 10, 12, 1.6, '#aa583a') +
          panel(19, 1, 10, 16, 'jade')
      )
    )
  examFigure(
    'C2025-江苏-3',
    '比较配液、润洗、滴定和读数四种操作',
    (i) => {
      if (!i) {
        return (
          rep(4, (j) =>
            tag(45 + j * 90, 22, 'ABCD'[j] + ' · ' + ['配液', '润洗', '滴定', '读数'][j], pine, 13, 75, fog)
          ) +
          rep(3, (j) => split(90 + j * 90, 39, 141)) +
          volumetric(39, 154, 'water', 0.85, 29, false) +
          pouring(39, 51) +
          l(39, 51, 39, 90, sea, 2) +
          burette(135, 40, 113, 0.52) +
          p('M124 55C95 61 120 76 148 65', rust, 1.8) +
          arrow(145, 66, 154, 61, rust, 2) +
          conical(223, 147, '#f4adc6', 0.82) +
          burette(223, 33, 49, 0.4, true) +
          grip(223, 58) +
          grip(217, 145) +
          levelView(326, 94, blue, false) +
          sub(45, 177, '烧杯倒水') +
          sub(135, 177, '竖直旋转') +
          sub(225, 177, '托住瓶底') +
          sub(315, 177, '观察液面')
        )
      }
      return (
        split(180, 16, 166) +
        (i === 1
          ? tag(90, 23, 'A · 用玻璃棒引流', teal, 13, 137, fog) +
            volumetric(84, 154, 'water', 0.85, 21, false) +
            pouring(76, 51, true) +
            l(74, 38, 88, 91, glass, 4.5) +
            l(74, 38, 88, 91, rim, 2.2) +
            l(76, 51, 86.5, 91, sea, 1.5) +
            arrow(119, 74, 90, 91, rust) +
            t(135, 73, '贴壁', brick, 13) +
            tag(270, 23, 'B · 倾斜转动', teal, 13, 122, fog) +
            g(324, 71, burette(0, 0, 127, 0.72), 62) +
            arcArrow(276, 100, 24, 182, 390, rust) +
            t(90, 181, '近刻度改用滴管', edge) +
            t(270, 181, '润湿全部内壁', edge)
          : tag(90, 23, 'C · 握住瓶颈', teal, 13, 115, fog) +
            conical(84, 154, '#f9a8c4', 1) +
            burette(84, 32, 46, 0.37, true) +
            grip(84, 92) +
            p('M49 136C23 136 29 161 91 161C146 161 147 135 123 135', teal, 1.8) +
            arrow(133, 137, 120, 135, teal, 1.9) +
            tag(270, 23, 'D · 沿水平方向读', teal, 13, 140, fog) +
            g(284, 98, levelView(0, 0, teal, true), 0, 1.17) +
            t(90, 181, '连续摇动锥形瓶', edge) +
            t(270, 181, '对齐凹液面最低处', edge))
      )
    },
    [
      [
        '配液与润洗',
        'A 图直接用烧杯倾倒，缺少玻璃棒引流。液面距刻度线约 1～2 cm 时要改用胶头滴管。B 图只转动直立的滴定管，上部内壁未润洗。',
      ],
      [
        '滴定与读数',
        'C 图托瓶底不便充分摇匀。应一手控制旋塞，另一手握住瓶颈摇动。草酸溶液无色，D 图中视线与凹液面最低处齐平。',
      ],
    ],
    191
  )
  const nail = (x, y, copper = false) =>
    g(
      x,
      y,
      p('M-4 5V59L0 69L4 59V5', ink, 1.6, '#96acb3') +
        r(-3, 6, 2, 52, white) +
        panel(-9, -1, 18, 8, 'slate') +
        (copper ? sediment(-4, 60, 8, 28, colors.copper, brick) + r(-4, 57, 8, 4, orange) : ''),
      -8
    )
  examFigure(
    'C2025-江苏-11',
    '含铜蓝色沉淀加浓氨水或稀盐酸后的两条支路',
    (i) => {
      const complex = '#2055bd'
      if (!i)
        return (
          tube(40, 125, 'cu', 68, 32, 0.54, g(0, -2, sediment(-11, -3, 22, 15, '#3897d7', blue))) +
          t(42, 45, '蓝色沉淀', blue, 13) +
          p('M64 99H79V49H171M79 99V148H171', gray, 1.6) +
          rep(2, (j) => arrow(162, 49 + j * 99, 179, 49 + j * 99, gray, 1.6, 7)) +
          label(128, 37, '浓氨水', teal, 13) +
          label(128, 135, '稀盐酸', teal, 13) +
          tube(198, 79, complex, 61, 24, 0.72) +
          tube(198, 177, 'cu', 61, 24, 0.72) +
          t(198, 99, '深蓝色', blue, 13) +
          t(198, 196, '蓝色', blue, 13) +
          arrow(219, 49, 286, 49, gray, 1.7) +
          label(253, 37, '加铁钉', edge, 13) +
          tube(311, 79, complex, 57, 32, 0.64) +
          nail(302, 5) +
          t(294, 99, '无明显现象', edge, 13) +
          arrow(288, 108, 288, 141, gray, 1.6) +
          t(250, 126, '再加酸', brick, 13) +
          tube(311, 187, 'cu', 61, 32, 0.56, bubbles(-8, -12, 4, blue)) +
          nail(301, 110, true) +
          t(260, 173, '红色物质', brick, 13) +
          sub(41, 158, '等分两份') +
          sub(125, 99, '等体积')
        )
      if (i === 1) {
        return (
          rep(2, (j) => {
            const x = j * 176 + 91
            return (
              tag(x, 24, j ? '加入稀盐酸' : '加入过量氨水', j ? blue : pine, 13, 132, j ? ice : fog) +
              vessel(x, 156, 118, 110, 0.83, j ? 'cu' : complex, '', false) +
              (j
                ? label(x, 114, 'Cu²⁺', blue, 17)
                : rep(
                    4,
                    (k) =>
                      l(x, 108, ...xy(x, 108, 33, 90 * k), white, 2) +
                      label(...xy(x, 108, 35, 90 * k).map((v, m) => (m ? v + 4 : v)), 'NH₃', pine, 12)
                  ) + label(x, 113, 'Cu²⁺', blue, 13)) +
              t(x, 183, j ? '游离 Cu²⁺ 浓度较大' : '游离 Cu²⁺ 浓度较小', j ? blue : pine)
            )
          }) + split(179, 18, 166)
        )
      }
      return (
        tag(180, 23, '深蓝溶液中加入稀盐酸', brick, 13, 187, warm) +
        t(117, 60, 'NH₃ + H⁺ → NH₄⁺', brick, 16) +
        arrow(117, 72, 117, 93, teal) +
        t(117, 113, '配离子解离，释放 Cu²⁺', ink) +
        arrow(117, 125, 117, 147, teal) +
        t(117, 172, 'Fe + Cu²⁺ → Fe²⁺ + Cu', ink, 16) +
        vessel(282, 153, 99, 98, 0.69, 'cu', bubbles(70, 86, 9, blue), false) +
        g(263, 33, nail(0, 0, true), 0, 1.6) +
        t(282, 176, '析出铜', brick)
      )
    },
    [
      [
        '辨认含铜微粒',
        '颜色深浅还取决于含铜微粒的存在形式。浓氨水使铜主要以深蓝色的 $\\ce{[Cu(NH3)4]^2+}$ 存在，游离的 $\\ce{Cu^2+}$ 浓度比加盐酸的一份小。',
      ],
      [
        '追踪酸的作用',
        '盐酸先消耗游离的氨，配合平衡随之移动。释放的 $\\ce{Cu^2+}$ 被铁置换形成红色铜。少量气泡还可来自铁与酸反应，不能据此认定有氨气逸出。',
      ],
    ],
    205
  )
  const initialReadings = [0, 2498, 0, 0, 0],
    finalReadings = [2498, 4978, 2410, 2500, 2502]
  function acidTable(top, answer) {
    // Work in hundredths of a mL, including the nonzero second start.
    const volume = initialReadings.map((n, j) => finalReadings[j] - n)
    const retained = [0, 3, 4]
    const readings = [initialReadings, finalReadings, volume]
    return g(
      0,
      top,
      chip(9, 0, 342, 24, fog) +
        t(46, 17, '序号', pine, 13) +
        rep(5, (j) => {
          const x = 111 + 53 * j,
            isGood = retained.includes(j)
          return (
            t(x, 17, j + 1, pine, 14) +
            (answer ? r(x - 25, 78, 50, 25, isGood ? fog : warm) : '') +
            rep(answer ? 3 : 2, (k) =>
              t(
                x,
                44 + 26 * k,
                (readings[k][j] / 100).toFixed(2),
                k !== 2 ? ink : isGood ? pine : brick,
                13.5
              )
            ) +
            (answer ? t(x, 122, isGood ? '保留' : '舍去', isGood ? pine : brick, 13) : '')
          )
        }) +
        rep(
          answer ? 3 : 2,
          (j) =>
            t(46, 44 + 26 * j, ['初读数', '末读数', '用量'][j], edge, 13) +
            l(9, 51 + 26 * j, 351, 51 + 26 * j, light, 1.2)
        ) +
        l(84, 4, 84, answer ? 103 : 77, light, 1.1)
    )
  }
  function polyester(mark) {
    const pipe = (d, w = 8, col = clear) => p(d, glass, w) + p(d, col, w - 3)
    const thermometer = (x, a, b) =>
      g(
        x,
        a,
        crisp(
          r(-2.5, 0, 5, b - a, glass) +
            r(-1.4, 1, 2.8, b - a - 2, white) +
            r(-1, 12, 2, b - a - 12, rust) +
            rep(6, (j) => r(-3, j * 5 + 2, 3, 1, glass))
        ) +
          dot(0, b - a, 3.8, glass) +
          dot(0, b - a, 2.3, orange)
      )
    const flask = 'M59 134V151A40 40 0 1 0 129 151V134H111V142H101V135H90V142H85V135H75V142H70V134Z'
    return (
      p(flask, glass, 2, clear) +
      p('M55 181A39.5 39.5 0 0 0 133 181Z', shade, 1, '#f6dfa4') +
      p('M63 153Q49 176 64 195', white, 3.5) +
      pipe('M31 117H65V191', 6.5) +
      arrow(7, 117, 46, 117, teal, 2, 7) +
      t(19, 108, 'N₂', teal, 16) +
      bubbles(70, 199, 3, sea, 5) +
      thermometer(80, 89, 194) +
      pipe('M119 139V41M119 48L169 57Q179 59 179 72V83', 12) +
      pipe('M119 125V69', 15) +
      rep(3, (j) => panel(108, [35, 63, 130][j], 22, 8, 'slate')) +
      thermometer(119, 7, 49) +
      crisp(
        r(94, 95, 4, 108, gray) +
          r(95, 104, 1.5, 96, white) +
          r(84, 201, 24, 5, edge) +
          r(87, 202, 14, 1, rim)
      ) +
      panel(87, 78, 18, 20, 'slate') +
      panel(89, 80, 14, 7, 'jade') +
      pipe('M179 91H199M179 135H199', 8, colors.water) +
      p('M171 81V143H187V81Z', glass, 1.7, '#bce4eb') +
      r(172, 85, 3, 52, white) +
      pipe('M179 79V157', 7) +
      rep(2, (j) => panel(171, 76 + 68 * j, 16, 8, 'slate')) +
      p('M172 152V175L168 184L179 199L190 184L186 176V170H201V163H186V152Z', glass, 1.6, clear) +
      f('M169 184L179 197L189 184Z', colors.water) +
      pipe('M179 199V215', 5.7) +
      panel(169, 199, 20, 7, 'slate') +
      arrow(203, 166, 225, 166, teal, 1.8) +
      t(214, 156, 'N₂', teal, 15) +
      label(37, 190, 'A', ink, 18) +
      l(44, 184, 54, 179, gray, 1.4) +
      label(142, 102, 'B', ink, 18) +
      label(208, 115, 'C', ink, 18) +
      label(207, 194, 'D', ink, 18) +
      label(46, 84, '温度计 1', ink, 15) +
      l(68, 88, 80, 99, gray, 1.3) +
      label(65, 20, '温度计 2', mark ? brick : ink, 15) +
      l(100, 19, 116, 25, mark ? brick : gray, 1.4) +
      (mark
        ? arrow(125, 51, 160, 57, blue, 2, 7) +
          arrow(179, 98, 179, 127, blue, 2, 7) +
          arrow(119, 81, 119, 118, rust, 2, 7) +
          label(147, 136, '回流', brick, 13)
        : '')
    )
  }
  examFigure(
    'C2025-山东-18',
    '制备聚酯的装置、三种原料的沸点和测定酸值的五组滴定读数',
    (i) => {
      if (!i)
        return (
          g(4, 3, polyester(false), 0, 0.74) +
          tag(266, 21, '原料沸点 / ℃', pine, 14, 142, fog) +
          rep(
            3,
            (j) =>
              t(179, 48 + j * 25, ['顺丁烯二酸酐', '邻苯二甲酸酐', '丙-1,2-二醇'][j], ink, 13, 'start') +
              t(339, 48 + j * 25, ['202.2', '295.0', '187.6'][j], ink, 13.5, 'end')
          ) +
          t(264, 126, '取 5.00 mL 溶液滴定', edge, 13) +
          t(264, 151, '下表读数单位为 mL', edge, 13) +
          acidTable(176, false)
        )
      if (i === 1)
        return (
          g(1, 16, polyester(true), 0, 0.99) +
          tag(278, 39, '温度计 2', brick, 14, 110, warm) +
          t(278, 70, '100 ～ 105 ℃', brick, 15) +
          t(282, 104, '水蒸气通过', blue, 14) +
          t(282, 127, 'C 冷凝收集', blue, 14) +
          t(282, 164, '高沸点组分', brick, 14) +
          t(282, 187, '在 B 中回流', brick, 14) +
          caption(180, 251, '移走生成的水，有利于缩聚反应继续进行', pine)
        )
      return (
        acidTable(9, true) +
        t(180, 157, '保留三次的平均用量为 25.00 mL', pine, 14) +
        tag(80, 190, '取出 5.00 mL', blue, 14, 129, ice) +
        arrow(151, 185, 211, 185, teal, 1.8) +
        label(181, 180, '×10', pine, 13) +
        tag(282, 190, '全部 50.00 mL', blue, 14, 130, ice) +
        t(180, 223, '全部样品消耗 KOH 的质量  14000c mg', ink, 14) +
        caption(180, 251, '酸值还要除以样品质量 a g', brick)
      )
    },
    [
      [
        '控制蒸出温度',
        String.raw`A 内的反应温度和 B 上方的蒸气温度要分开看。温度计 2 控制在 $100$～$105\,^\circ\mathrm C$ 时，水蒸气进入直形冷凝管 C，冷凝水流入 D。沸点较高的原料和醇解产物则在 B 中冷凝，流回 A。`,
      ],
      [
        '先作差再平均',
        String.raw`第二次用量为 $(49.78-24.98)\,\mathrm{mL}=24.80\,\mathrm{mL}$。舍去第 2、3 次，取其余三次的平均值。滴定只取了样品溶液的十分之一。按 $\ce{KOH}$ 摩尔质量 $56\,\mathrm{g/mol}$，酸值为 $\dfrac{14000c}{a}\,\mathrm{mg/g}$。`,
      ],
    ],
    266
  )
})()
