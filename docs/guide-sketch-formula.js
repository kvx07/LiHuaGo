'use strict'
;(() => {
  const {
    t,
    l,
    p,
    g,
    rep,
    arrow,
    ink,
    teal,
    rust,
    sky,
    pale,
    gray,
    blue,
    warm,
    lab,
    draw,
    dash,
    guide,
    axis,
    atom,
    bond,
    sample,
    scale,
    fen,
    linePart,
    chain,
    branch,
    ester,
  } = guideKit
  draw(
    'CO11a',
    '由仅含碳氢氧的样品质量与两种燃烧产物的质量反求组成',
    () =>
      scale(91, 126, '4.6 g') +
      sample(91, 80, 'C / H / O', 88, 46) +
      guide(157, 22, '完全燃烧') +
      rep(2, (i) => {
        const y = 45 + 68 * i
        return arrow(148, 77, 212, y, gray) + lab(274, y, i ? '5.4 g H₂O' : '8.8 g CO₂', 111, !!i)
      })
  )
  draw(
    'CO11b',
    '最简式给出原子个数比，单电荷分子离子给出相对分子质量',
    () =>
      lab(89, 62, '(CH₂O)ₙ', 113) +
      guide(89, 112, '最简式 CH₂O') +
      axis(192, 93, 292, 20, '', '') +
      l(259, 93, 259, 32, rust, 2.6) +
      guide(260, 24, '分子离子', rust) +
      guide(260, 114, '90') +
      guide(312, 112, 'm/z'),
    138
  )
  draw(
    'CO11c',
    '拆出分子式中碳、氢和氧的原子个数',
    () =>
      t(175, 29, 'C₈H₈O₂', ink, 18) +
      rep(3, (i) => {
        const x = 66 + i * 113
        return (
          atom(x, 71, ['C', 'H', 'O'][i], 16, [teal, blue, rust][i], [pale, sky, warm][i]) +
          t(x, 120, ['8', '8', '2'][i])
        )
      }),
    138
  )
  draw(
    'CO11d',
    '简化红外图，显示羧酸的羟基宽吸收与羰基的强吸收',
    () =>
      arrow(35, 107, 328, 107, ink) +
      arrow(35, 107, 35, 15, ink) +
      t(19, 26, 'T') +
      p(
        'M41 28L74 29C98 30 101 77 141 74S181 30 204 27H257Q266 27 270 87Q274 95 278 48Q280 28 285 28H318',
        teal,
        2.2
      ) +
      guide(135, 54, 'O—H') +
      guide(236, 79, 'C＝O', rust) +
      guide(99, 128, '3300') +
      guide(187, 128, '2500') +
      guide(272, 128, '1710') +
      guide(324, 128, 'cm⁻¹') +
      rep(3, (i) => l([99, 187, 272][i], 107, [99, 187, 272][i], 113, gray, 1)),
    145
  )
  draw(
    'CO11e',
    '展开酯的结构，比较不同位置上氢原子的化学环境',
    () => ester(180, 74) + guide(180, 120, '¹H NMR　忽略偶然重叠'),
    139
  )
  draw(
    'CO11f',
    '比较邻、间、对三种二甲苯中环氢的位置',
    () =>
      rep(3, (i) => {
        const x = 67 + 113 * i
        return (
          g(
            x,
            73,
            fen(0, 0, 23, -90) +
              rep(2, (j) => {
                const angle = ((-90 + j * (i + 1) * 60) * Math.PI) / 180
                return (
                  l(23 * Math.cos(angle), 23 * Math.sin(angle), 40 * Math.cos(angle), 40 * Math.sin(angle)) +
                  linePart(49 * Math.cos(angle) + 7, 49 * Math.sin(angle), 'CH₃', teal)
                )
              })
          ) + guide(x, 152, ['邻位', '间位', '对位'][i])
        )
      }),
    165
  )
  draw(
    'CO11g',
    '三种候选烯烃的结构简式，判断哪一项需要标顺反',
    () =>
      chain(180, 20, ['CH₂', 'CH', 'CH₂', 'CH₃'], [2], 52) +
      chain(180, 63, ['CH₃', 'CH', 'CH', 'CH₃'], [1, 2], 52) +
      chain(180, 100, ['CH₂', 'C', 'CH₃'], [2], 52) +
      branch(180, 100, 'CH₃', 1, 31) +
      dash(51, 42, 309, 42) +
      dash(51, 82, 309, 82)
  )
  draw(
    'CO12a',
    '支链烷烃的结构，最长链和编号由读者确定',
    () =>
      chain(180, 86, ['CH₃', 'CH', 'CH₂', 'CH₂', 'CH₃'], [], 62) +
      branch(118, 86, 'CH₃', 1, -51) +
      guide(180, 132, '写出系统名称', teal)
  )
  draw(
    'CO12b',
    '展开分子中含氧部分，观察含氧基团两端的连接',
    () =>
      chain(180, 76, ['CH₃', 'C', 'CH₂', 'CH₃'], [], 62) +
      branch(149, 76, 'O', 2, -44, rust) +
      guide(180, 123, 'CH₃COCH₂CH₃'),
    141
  )
  draw(
    'CO12c',
    '苯环与含氧基团的三种不同连接方式',
    () =>
      rep(3, (i) => {
        const x = 65 + 114 * i
        return (
          fen(x, 91, 28, -90) +
          l(x, 63, x, 37) +
          linePart(x + [17, 5, 13][i], 25, ['CH₂OH', 'OH', 'OCH₃'][i], teal)
        )
      }),
    138
  )
  draw(
    'CO12d',
    '两步转化保持两碳骨架，追踪氧和氢的变化',
    () =>
      rep(3, (i) => {
        const x = 63 + 117 * i
        return (
          linePart(x, 75, ['CH₃CH₂OH', 'CH₃CHO', 'CH₃COOH'][i]) +
          guide(x, 111, ['乙醇', '乙醛', '乙酸'][i]) +
          (i === 2 ? '' : arrow(x + 46, 75, x + 73, 75, gray) + guide(x + 59, 53, '？', rust))
        )
      }),
    136
  )
  draw(
    'CO13a',
    '对照两种乙基化合物的键连接，氢氧化钠水溶液提供反应条件',
    () =>
      chain(87, 39, ['CH₃', 'CH₂', ['Br', rust]], [], 54) +
      chain(87, 111, ['CH₃', 'CH₂', ['OH', teal]], [], 54) +
      arrow(86, 55, 86, 95, gray) +
      guide(239, 79, 'NaOH 水溶液'),
    142
  )
  draw(
    'CO13b',
    '比较羟基连接苯环和连接乙基的两种物质',
    () =>
      fen(66, 79, 31) +
      bond(97, 79, 137, 79) +
      linePart(140, 79, 'OH', rust) +
      chain(263, 79, ['CH₃', 'CH₂', ['OH', rust]], [], 50) +
      dash(180, 40, 180, 139) +
      guide(89, 136, '苯酚') +
      guide(266, 136, '乙醇') +
      t(180, 23, '同浓度', gray, 13)
  )
})()
