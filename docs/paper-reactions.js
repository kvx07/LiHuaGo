'use strict'
// Island study diagrams for the chemistry paper archive. Each item starts
// with a neutral rendering of its particular observations. The following
// views are independently accessible via the answer-locked walkthrough.
// All artwork is inline SVG. No paper images, external URLs or fonts.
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
    mint,
    fog,
    ice,
    blue,
    sea,
    brick,
    orange,
    rust,
    peach,
    warm,
    honey,
    sun,
    plum,
    lilac,
    rep,
    p,
    l,
    o,
    g,
    f,
    crisp,
    group,
    tint,
    r,
    dot,
    t,
    label,
    tag,
    chip,
    dash,
    arrow,
    dim,
    grid,
    curve,
    xy,
    arc,
    pixels,
    tile,
    ball,
    panel,
    shelf,
  } = islandInk
  const { vessel, tube, bubbles, sediment, volumetric, conical, burette, colors, glass, rim, clear, shade } =
    inkLab
  const raw = String.raw
  const steel = ['#14313c', '#2f5367', '#4e7b89', '#88b8bd', '#c3e4de', '#f3fffc']
  const copper = ['#562c26', '#914734', '#bf6944', '#ea8d5b', '#ffc88b', '#ffeecc']
  const ore = ['#4b2a25', '#7c3927', '#a4502c', '#c77544', '#f4ac69', '#f9d5a3']
  const zinc = ['#29384e', '#4a647b', '#798b9f', '#9fbdc8', '#dde2e5', '#fff']
  const pearl = ['#3f5b6a', '#89aabe', '#bacfd8', '#dfeff4', '#effffe', '#ffffff']
  const graphite = ['#192736', '#2a4148', '#445862', '#6f8690', '#9eb0b1', '#d7e5e2']
  const orchard = ['#1a453e', '#26704f', '#398954', '#85b852', '#c3e061', '#f5ffd6']
  const each = (items, fn) => items.map(fn).join('')
  const cell = (x, y, w, s, c = ink, base = white, n = 14) => tag(x, y, s, c, n, w, base)
  const mid = (y, s, c = edge, n = 14) => t(180, y, s, c, n)
  const band = (y, s, c = pine, base = fog, n = 14) => cell(180, y, 334, s, c, base, n)
  const note = (y, s, c = edge) => mid(y, s, c, 13)
  const pad = (x, y, s, w, c = ink) =>
    cell(x, y, w, s, c, c === brick ? warm : c === blue ? ice : c === pine ? fog : white)
  const scene = (x, y, w, h, body, base = '#eaf4ef') => chip(x, y, w, h, base, 5) + body
  const desk = (y, x = 15, u = 345) =>
    shelf(x, y, u, 7, 'sand') + rep(2, (j) => panel(j ? u - 20 : x + 6, y + 6, 14, 6, steel))
  const meter = (x, y, w, h, s, c = mint) =>
    panel(x, y, w, h, steel) +
    chip(x + 5, y + 5, w - 10, h - 10, ink, 3) +
    t(x + w / 2, y + h / 2 + 5, s, c, 15)
  function parts(x, y, w, items, h = 25) {
    const total = items.reduce((s, [n]) => s + n, 0)
    let u = x
    return each(items, ([n, col, text, c]) => {
      const width = (n * w) / total
      u += width
      return r(u - width, y, width, h, col) + (text ? t(u - width / 2, y + h / 2 + 5, text, c || ink) : '')
    })
  }
  function table(x, y, w, rows, active = -1) {
    return each(rows, ([name, value], j) => {
      const z = y + 28 * j
      return (
        chip(x, z, w, 25, j === active ? fog : j % 2 ? white : ice) +
        t(x + 8, z + 18, name, edge, 14, 'start') +
        t(x + w - 8, z + 18, value, j === active ? pine : ink, 14, 'end', 650)
      )
    })
  }
  // A four-object still life. Icons use a local origin at the object's
  // centre with a nominal bounding box of 62 by 66. No answer highlight.
  function cases(items, top = 14, h = 87) {
    return each(items, ([art, name, sub], j) => {
      const x = 10 + 173 * (j % 2),
        y = top + (h + 7) * Math.floor(j / 2),
        cy = y + h / 2
      return scene(
        x,
        y,
        167,
        h,
        g(x + 39, cy, art) +
          t(x + 116, cy + (sub ? -6 : 5), name, ink) +
          (sub ? t(x + 116, cy + 18, sub, edge, 13) : ''),
        j === 0 || j === 3 ? '#e7f3ee' : '#edf2f2'
      )
    })
  }
  function atom(x, y, s, c, n = 16) {
    return ball(x, y, n, c) + label(x, y + 5, s, ink, 14)
  }
  function electron(x, y, R = 9) {
    return ball(x, y, R, 'ochre') + r(x - R * 0.5, y - 1.2, R, 2.4, ink)
  }
  const eRow = (x, y, n, step = 23, R = 8) => rep(n, (j) => electron(x + step * j, y, R))
  function bottle(c = 'water', cap = 'slate', k = 1, mark = '') {
    return g(
      0,
      0,
      p('M-9-23V-14L-19-8V26L-16 29H16L19 26V-8L9-14V-23Z', glass, 2, clear) +
        r(-17, -3, 34, 29, colors[c] || c) +
        r(-16, -4, 32, 1.5, shade) +
        r(-14, -8, 3, 29, white) +
        r(13, -7, 3, 31, rim) +
        panel(-13, -30, 26, 10, cap) +
        rep(3, (j) => r(-8 + j * 6, -28, 2, 5, ivory)) +
        (mark ? label(0, 17, mark, ink) : ''),
      0,
      k
    )
  }
  function mineral(x, y, h = 42, col = pearl) {
    const w = h * 0.29
    return g(
      x,
      y,
      p(
        `M${-w} -3v${-h * 0.64}L${-w * 0.26} ${-h}L${w * 0.86} ${-h * 0.81}L${w} -8L0 0Z`,
        col[0],
        1.5,
        col[2]
      ) +
        f(`M${-w + 2} -4V${-h * 0.66}L${-w * 0.25} ${-h * 0.94}L${-w * 0.12} -2Z`, col[4]) +
        f(`M${w * 0.15} ${-h * 0.65}L${w * 0.77} ${-h * 0.78}L${w * 0.89} -9L${w * 0.26} -4Z`, col[1]) +
        l(-w * 0.48, -h * 0.65, -w * 0.33, -h * 0.25, col[5], 2)
    )
  }
  function crystalGroup(col = pearl) {
    return (
      g(0, 0, mineral(-13, 21, 33, col), -22) +
      g(0, 0, mineral(10, 21, 40, col), 25) +
      mineral(-1, 28, 55, col)
    )
  }
  function h2o(x, y, R = 12) {
    // Bent geometry in projection. Radius is a marker, not a measurement.
    return (
      each([-52.25, 52.25], (a) => ball(...xy(x, y, R * 1.5, a + 90), R * 0.62, pearl)) +
      ball(x, y, R, 'rose')
    )
  }
  function co2(x, y, R = 11) {
    return ball(x - R * 1.72, y, R, 'rose') + ball(x + R * 1.72, y, R, 'rose') + ball(x, y, R, graphite)
  }
  function flower(x = 0, y = 0, c = 'rose', k = 1) {
    return g(x, y, rep(6, (j) => ball(...xy(0, 0, 15, 60 * j), 11, c)) + ball(0, 0, 9, 'ochre'), 0, k)
  }
  function leaf(x = 0, y = 0, k = 1, angle = 0) {
    return g(
      x,
      y,
      tile(
        -28,
        -21,
        [
          '...........ooo',
          '........oooggo',
          '......oohhllgo',
          '....oohhlldgg.',
          '..oohhlldgggo.',
          '.ohllldggggo..',
          '.olldgggggo...',
          '..odgggggo....',
          '.dooooooo.....',
          'd.............',
        ],
        { o: orchard[0], g: orchard[2], l: orchard[3], h: orchard[4], d: orchard[1] },
        4
      ),
      angle,
      k
    )
  }

  // C01 · Classification. The observable change and the microscopic
  // evidence occupy different frames, especially in appearance-only cases.
  function gasCylinder(k = 1, col = 'azure') {
    return g(
      0,
      0,
      panel(-14, 24, 28, 6, steel) +
        panel(-18, -16, 36, 42, col, 5) +
        panel(-9, -21, 18, 8, steel) +
        panel(-4, -28, 8, 9, 'ochre') +
        panel(-11, -30, 22, 5, 'clay') +
        r(-13, -10, 4, 29, ivory) +
        r(10, -11, 4, 30, steel[1]) +
        r(-18, 3, 36, 6, ivory) +
        r(-18, 4, 36, 2, '#ed9f53'),
      0,
      k
    )
  }
  function cube(x = 0, y = 0, k = 1, col = pearl) {
    return g(
      x,
      y,
      p('M-20-12L-4-21L20-15V12L4 21L-20 15Z', col[0], 1.8, col[2]) +
        f('M-18-11L3-5V19L-18 13Z', col[4]) +
        f('M-17-12L-4-19L17-14L4-7Z', col[5]) +
        f('M5-5L18-13V11L5 18Z', col[3]) +
        r(-14, -5, 3, 15, col[5]) +
        p('M-2 4L4 0L11-1', col[5], 1.4),
      0,
      k
    )
  }
  function dryFog(x = 0, y = 0, k = 1) {
    return g(
      x,
      y,
      chip(-31, -29, 62, 59, '#42607a', 4) +
        cube(2, 0, 0.85) +
        rep(11, (j) => dot(-23 + 5 * j, 13 + Math.sin(j) * 4, 6 + (j % 3), j % 3 ? '#d6eaf3' : '#adcfdf')) +
        rep(6, (j) => dot(-18 + 7 * j, 17, 6, white)),
      0,
      k
    )
  }
  function factory() {
    return (
      panel(-24, -27, 14, 49, steel) +
      panel(5, -18, 12, 36, 'clay') +
      rep(2, (j) => r(-23, -23 + 10 * j, 12, 4, ivory)) +
      panel(-29, 1, 58, 24, 'sand') +
      rep(4, (j) => panel(-24 + 13 * j, 7, 9, 10, 'azure')) +
      p('M-4-22H22V3', steel[1], 4) +
      p('M-4-22H22V3', steel[4], 1.4)
    )
  }
  function fogRay(k = 1, glow = false) {
    return g(
      0,
      0,
      chip(-32, -28, 64, 57, '#254c5b', 4) +
        rep(3, (j) => f(`M${-28 + 19 * j} 20l11 -18l12 18Z`, '#356e70')) +
        tint(0.64, f('M-27 -25L-11 -25L28 19H-9Z', sun)) +
        rep(15, (j) => dot(-27 + ((j * 13) % 52), -20 + ((j * 7) % 40), 1.1 + (j % 2), glow ? sun : ivory)) +
        r(-29, 20, 57, 4, steel[3]),
      0,
      k
    )
  }
  {
    function carbons(x, y, n) {
      return (
        rep(n - 1, (j) =>
          l(x + 26 * j, y + (j % 2 ? 7 : -7), x + 26 * (j + 1), y + (j % 2 ? -7 : 7), edge, 3)
        ) + rep(n, (j) => ball(x + 26 * j, y + (j % 2 ? 7 : -7), 10, graphite))
      )
    }
    examFigure(
      'C2022-浙江（1月）-6',
      '液化石油气、工业酒精、福尔马林和部分花果中的物质',
      (i) => {
        if (!i)
          return (
            cases([
              [gasCylinder(), '液化石油气'],
              [bottle(), '工业酒精'],
              [bottle('water', 'jade'), '福尔马林'],
              [flower(3, 4, 'rose', 0.86) + leaf(-13, -13, 0.49, -65), '花果香气'],
            ]) + note(218, '观察名称描述的是物态、用途，还是组成')
          )
        if (i === 1)
          return (
            mid(23, '放大看液化石油气中的两种常见组分') +
            g(58, 114, gasCylinder(1.83)) +
            p('M92 96L128 52M92 132L128 170', gray, 1.4) +
            scene(
              130,
              43,
              215,
              136,
              carbons(152, 84, 3) +
                carbons(152, 140, 4) +
                t(285, 88, '丙烷 C₃H₈', ink) +
                t(289, 144, '丁烷 C₄H₁₀', ink),
              ice
            ) +
            note(204, '黑球只表示碳原子，省略氢，不表示组分比例')
          )
        return (
          mid(23, '液化后，仍可含不同种类的烃') +
          table(
            19,
            44,
            322,
            [
              ['液化石油气', '多种烃的混合物'],
              ['工业酒精', '以乙醇为主，可含甲醇'],
              ['福尔马林', '甲醛的水溶液'],
              ['部分花果的香气', '与酯类有关'],
            ],
            0
          ) +
          band(201, '名称里的“液化”不能证明物质纯净')
        )
      },
      [
        [
          '找不同的分子',
          raw`液化描述物态变化。液化石油气常含丙烷 $\ce{C3H8}$、丁烷 $\ce{C4H10}$ 等。它们的分子组成不同。`,
        ],
        [
          '区分物态与纯度',
          '纯净物只含一种物质。密闭容器中把混合气体液化，没有由此除去其他组分。工业酒精也不能仅凭名字当成纯乙醇。',
        ],
      ],
      236
    )
    examFigure(
      'C2022-浙江（6月）-1',
      '比较四种消毒剂中的有效成分，按组成找盐',
      (i) => {
        const names = ['高锰酸钾', '过氧乙酸', '双氧水', '医用酒精']
        if (!i)
          return (
            mid(23, '比较的是有效成分') +
            each(names, (name, j) => {
              const x = 48 + 88 * j
              return (
                g(x, 96, bottle(j ? 'water' : 'perm', 'slate', 1.41)) +
                t(x, 178, name, ink) +
                (j < 2 ? t(x, 201, '溶液', edge) : '')
              )
            }) +
            desk(142)
          )
        if (i === 1)
          return (
            mid(23, '先把制剂名称换成主要有效成分') +
            each(['KMnO₄', 'CH₃COOOH', 'H₂O₂', 'C₂H₅OH'], (s, j) => {
              const y = 64 + 39 * j
              return (
                t(77, y, names[j] + (j < 2 ? '溶液' : ''), ink) +
                arrow(139, y - 5, 201, y - 5, edge) +
                pad(275, y, s, 123)
              )
            })
          )
        return (
          mid(24, '高锰酸钾中的两种离子') +
          atom(76, 88, 'K⁺', 'iris', 25) +
          t(143, 93, '+', edge, 19) +
          scene(183, 57, 126, 62, t(246, 95, 'MnO₄⁻', plum, 17), lilac) +
          t(76, 149, '钾离子', edge) +
          t(246, 149, '高锰酸根离子', edge) +
          band(200, '钾离子与高锰酸根离子组成的 KMnO₄ 是盐')
        )
      },
      [
        [
          '只取有效成分',
          raw`不能按整瓶溶液是混合物就停止判断。双氧水的有效成分是过氧化氢，医用酒精中起消毒作用的是乙醇。`,
        ],
        [
          '检查组成',
          raw`高锰酸钾由 $\ce{K+}$ 和 $\ce{MnO4-}$ 组成，属于盐。过氧乙酸是酸，过氧化氢和乙醇也不属于盐。`,
        ],
      ],
      225
    )
    function eggplant() {
      return tile(
        -30,
        -30,
        [
          '....ggg.......',
          '.....gg.......',
          '....gggg......',
          '...gppppgg....',
          '..gpplllppg...',
          '.gppiiiiilpg..',
          '.ppiiisiillp..',
          'ppiiisiisillp.',
          'ppiiisisiillp.',
          'ppiiiiiisiillp',
          '.ppiisiiiillp.',
          '.pppliiiillpp.',
          '..ppplllpppp..',
          '....pppppp....',
        ],
        { g: orchard[1], p: '#593661', i: '#f8f5d5', l: '#cedabc', s: '#987350' },
        4.2
      )
    }
    function soup() {
      return (
        panel(-30, -2, 60, 8, steel) +
        panel(-24, -9, 48, 33, 'clay') +
        r(-20, -7, 40, 7, honey) +
        r(-14, -6, 9, 4, white) +
        r(4, -7, 8, 3, orchard[1]) +
        rep(3, (j) => p(`M${-12 + j * 12} -11q6 -6 0 -10q-4 -4 1 -9`, steel[2], 1.7))
      )
    }
    examFigure(
      'C2022-湖北-1',
      '明矾净水、快速制冰、炖汤加醋与茄子切面变色',
      (i) => {
        if (!i)
          return (
            cases([
              [vessel(0, 29, 51, 52, 0.72, '#d8bd87', '', false), '明矾净水'],
              [cube(), '快速制冰'],
              [soup(), '炖汤加醋'],
              [eggplant(), '茄子变色'],
            ]) + note(217, '观察物质改变前后的组成')
          )
        if (i === 1)
          return (
            mid(23, '比较结冰前后，水分子本身变了吗？') +
            scene(
              14,
              43,
              133,
              108,
              each(
                [
                  [38, 74],
                  [83, 69],
                  [124, 76],
                  [35, 118],
                  [76, 126],
                  [120, 113],
                ],
                ([x, y], j) => g(x, y, h2o(0, 0, 10), j * 57)
              ),
              ice
            ) +
            arrow(153, 98, 205, 98, teal, 2.5, 8) +
            scene(
              212,
              43,
              133,
              108,
              rep(6, (j) => h2o(...xy(278, 96, 37, 60 * j), 10)),
              '#dfecf3'
            ) +
            t(81, 175, '水', edge) +
            t(279, 175, '冰', edge) +
            note(208, '只比较分子种类，不表示冰的完整晶格')
          )
        return (
          mid(23, '再看“变清”和“变色”') +
          vessel(
            77,
            143,
            100,
            85,
            0.8,
            'water',
            rep(6, (j) => ball(23 + 11 * j, 64 + 5 * (j % 2), 7, pearl) + dot(26 + 11 * j, 65, 3, '#aa7942')),
            false
          ) +
          g(258, 97, eggplant(), 0, 1.24) +
          rep(6, (j) => dot(245 + ((j * 9) % 31), 81 + 9 * (j % 4), 3 + (j % 3), '#aa774a')) +
          t(78, 171, '明矾水解', edge) +
          t(263, 171, '切面物质氧化', edge) +
          band(213, '结冰时，H₂O 分子的组成不变')
        )
      },
      [
        [
          '比较分子种类',
          raw`结冰时水分子的排列和运动状态改变，水分子本身仍是 $\ce{H2O}$。只改变聚集状态，属于物理变化。`,
        ],
        [
          '用变化原因复核',
          '明矾净水涉及铝离子水解，形成的氢氧化铝胶体能吸附悬浮杂质。切开的茄子放置后褐变与氧化有关。判断时要追问现象背后的反应。',
        ],
      ],
      235
    )

    examFigure(
      'C2022-湖南-1',
      '湿法炼铜、联合制碱、二氧化碳合成糖类和场馆制冰',
      (i) => {
        if (!i)
          return (
            mid(23, '哪些过程产生了新物质？') +
            cases(
              [
                [
                  vessel(0, 27, 49, 45, 0.75, 'cu', '', false) + g(-8, -7, panel(-6, -20, 12, 43, zinc), 16),
                  '湿法炼铜',
                ],
                [factory(), '联合制碱'],
                [co2(0, -11, 9) + leaf(5, 11, 0.6), '合成糖类', '原料含 CO₂'],
                [cube(), '场馆制冰', '使用 CO₂'],
              ],
              35,
              83
            )
          )
        if (i === 1)
          return (
            mid(24, '从原料到产物，看物质身份有没有改变') +
            cell(180, 68, 310, 'Fe + Cu²⁺ → Fe²⁺ + Cu', ink, ice, 16) +
            pad(87, 127, '碳酸氢钠', 124) +
            arrow(151, 122, 206, 122, teal) +
            pad(271, 127, '碳酸钠等', 118, pine) +
            pad(87, 183, '二氧化碳等', 124) +
            arrow(151, 178, 206, 178, teal) +
            pad(271, 183, '淀粉或葡萄糖', 118, pine)
          )
        return (
          mid(22, '同样出现 CO₂，这次它是制冷剂') +
          scene(20, 45, 320, 40, r(31, 43, 296, 3, white) + mid(70, '水 → 冰', blue, 16), '#cbe8f3') +
          rep(4, (j) => arrow(67 + 73 * j, 83, 67 + 73 * j, 116, brick, 2.4, 8)) +
          panel(20, 122, 320, 38, steel) +
          chip(26, 128, 308, 26, '#dbebf1') +
          arrow(36, 141, 102, 141, blue, 2.6, 9) +
          arrow(251, 141, 323, 141, blue, 2.6, 9) +
          t(180, 146, 'CO₂ 流动', ink, 15) +
          note(184, '向下箭头表示热量由水传给管内的制冷剂') +
          band(214, '制冷剂带走热量，制冰过程只改变物态')
        )
      },
      [
        [
          '辨认发生反应的过程',
          raw`铁把铜离子还原为铜，联合制碱有生成碳酸钠的步骤。从 $\ce{CO2}$ 合成淀粉或葡萄糖时，$\ce{CO2}$ 是参加反应的原料。`,
        ],
        [
          '区分原料与制冷剂',
          raw`场馆中的 $\ce{CO2}$ 在制冷系统里循环传热。水向低温管道放热后结冰，没有生成新物质。`,
        ],
      ],
      236
    )
    examFigure(
      'C2023-广东-5',
      '舞台干冰、硫酸铜结晶、苯环与晨雾中可见的光束',
      (i) => {
        if (!i)
          return (
            cases([
              [dryFog(), '干冰升华'],
              [vessel(0, 28, 51, 53, 0.71, 'cu', '', false), '硫酸铜结晶'],
              [t(0, 5, 'C₆H₆', ink, 16), '苯的结构'],
              [fogRay(), '晨雾光束'],
            ]) + note(218, '分清分子、晶体与光学现象')
          )
        if (i === 1) {
          const blueCrystal = ['#173957', '#185d9a', '#249bd1', '#61c9e8', '#aee9fc', '#eefeff']
          return (
            mid(23, '升华看分子，结晶看组成') +
            cube(44, 77, 1.15) +
            arrow(81, 77, 148, 77, teal) +
            co2(196, 77, 11) +
            t(287, 82, '仍为 CO₂', ink) +
            g(58, 155, crystalGroup(blueCrystal)) +
            t(216, 146, '常见蓝色晶体', edge) +
            t(216, 174, 'CuSO₄·5H₂O', blue, 16) +
            note(216, '干冰升华时分子未变，结晶时要看有无结晶水')
          )
        }
        return (
          mid(24, '苯环中的键与雾中的光') +
          rep(6, (j) => l(...xy(80, 99, 42, 60 * j), ...xy(80, 99, 42, 60 * (j + 1)), ink, 2.4)) +
          o(80, 99, 23, 'none', ink, 2) +
          scene(
            159,
            51,
            183,
            98,
            rep(17, (j) => dot(173 + ((j * 31) % 153), 63 + ((j * 19) % 75), 2 + (j % 3), '#c2d4d3')) +
              tint(0.75, f('M167 97L332 93V103L167 100Z', sun)) +
              each(
                [
                  [198, 71],
                  [257, 125],
                  [307, 64],
                ],
                ([x, y]) => arrow(x - 13, 98, x, y, sun, 1.7, 6)
              ),
            steel[1]
          ) +
          t(80, 176, '六个碳碳键等同', edge) +
          t(251, 176, '雾滴向各方向散射光', edge) +
          band(216, '从侧面看见雾中的光路，属于丁达尔效应')
        )
      },
      [
        [
          '分子是否改变',
          raw`干冰升华时 $\ce{CO2}$ 分子相互分开，共价键没有断裂。硫酸铜溶液通常析出蓝色五水硫酸铜晶体，无水硫酸铜为白色。`,
        ],
        [
          '看成键与散射',
          '苯环中六个碳碳键等同，不能当作普通单、双键交替排列。晨雾中的微小液滴能散射光，部分光进入侧面观察者眼中。',
        ],
      ],
      238
    )
  }

  function copperBoard(k = 1) {
    return g(
      0,
      0,
      panel(-27, -25, 54, 50, 'jade') +
        p('M-16 -15H3V13H20M-15 12H-7V-6M13 -15V-4H20', copper[4], 3) +
        each(
          [
            [-16, -15],
            [20, 13],
            [-15, 12],
            [-7, -6],
            [13, -15],
            [20, -4],
          ],
          ([x, y]) => dot(x, y, 4, copper[4]) + dot(x, y, 1.5, ink)
        ),
      0,
      k
    )
  }
  function teacaddy(open = false) {
    return (
      panel(-22, -14, 44, 41, 'sand', 4) +
      panel(-18, -18, 36, 9, 'ochre') +
      r(-21, 14, 41, 3, ink) +
      r(-21, 18, 41, 2, sun) +
      g(1, 1, leaf(0, 0, 0.45)) +
      (open
        ? r(-14, -16, 28, 6, orchard[1])
        : panel(-25, -24, 50, 11, 'clay') + panel(-7, -29, 14, 8, 'sand'))
    )
  }
  {
    const steam = () =>
      panel(-26, -2, 52, 27, 'sand') +
      rep(3, (j) => r(-25, j * 9, 50, 3, honey)) +
      rep(3, (j) => p(`M${-13 + j * 13} -9q8 -7 0 -11q-6 -5 0 -10`, steel[2], 2)) +
      panel(-29, -8, 58, 10, 'sand')
    const pound = () =>
      g(0, 0, panel(-5, -31, 11, 42, 'sand'), 31) +
      g(-11, 2, leaf(0, 0, 0.48, 49)) +
      p('M-28 1L-21 20L-14 27H13L22 20L28 1Z', steel[0], 2, steel[3]) +
      p('M-24 5H24M-10 18H17', white, 2)
    const roast = () =>
      panel(-24, 7, 48, 21, graphite) +
      rep(4, (j) => ball(-15 + 10 * j, 13, 5, 'clay')) +
      rep(2, (j) => r(-28 + 53 * j, -11, 4, 27, steel[1])) +
      g(-3, -15, leaf(0, 0, 0.52, 13)) +
      panel(-30, -9, 60, 8, 'sand')
    examFigure(
      'C2023-福建-1',
      '《茶经》中的蒸、捣、焙、封四种操作',
      (i) => {
        if (!i)
          return (
            mid(24, '古法制茶的四个环节') +
            each(
              [
                [steam(), '蒸'],
                [pound(), '捣'],
                [roast(), '焙'],
                [teacaddy(), '封'],
              ],
              ([art, n], j) => {
                const x = 48 + 88 * j
                return g(x, 92, art) + t(x, 161, n, ink, 16)
              }
            ) +
            desk(124) +
            note(201, '哪一步最不可能改变茶叶的化学组成？')
          )
        if (i === 1)
          return (
            mid(24, '“最不可能”需要比较各步的影响') +
            g(50, 75, steam()) +
            g(131, 75, roast()) +
            t(248, 82, '受热，成分可能转化', edge) +
            g(89, 159, pound()) +
            t(248, 151, '组织破碎，部分物质', edge) +
            t(248, 177, '更容易接触空气', edge)
          )
        return (
          mid(24, '封存的直接作用') +
          g(69, 108, teacaddy(true), 0, 1.49) +
          g(282, 108, teacaddy(), 0, 1.49) +
          arrow(139, 108, 216, 108, edge) +
          t(178, 91, '封口', pine) +
          t(70, 170, '敞开', edge) +
          t(281, 170, '减少与外界接触', pine) +
          band(206, '封存主要抑制后续变化，最符合题意')
        )
      },
      [
        [
          '比较潜在变化',
          '蒸、焙都会加热，茶叶中的成分可能发生转化。捣碎直接改变形状，还会破坏组织，可能使某些成分更易接触空气而氧化。',
        ],
        [
          '注意题目限定',
          '封存主要是隔绝外界，减少空气和湿气的影响。在题给几种操作中，它最不可能引起化学变化。这个比较不要求证明存放时永远不变。',
        ],
      ],
      229
    )
    function tofu(curds = false, k = 1) {
      return g(
        0,
        0,
        vessel(
          0,
          28,
          55,
          50,
          0.75,
          '#f6f1d8',
          curds ? rep(8, (j) => chip(7 + ((j * 11) % 36), 20 + 8 * (j % 3), 7 + (j % 4), 6, '#e0c58d')) : '',
          false
        ),
        0,
        k
      )
    }
    examFigure(
      'C2024-山东-5',
      '烟气脱硫、蚀刻铜板、石膏点豆腐与配制银氨溶液的依据',
      (i) => {
        if (!i)
          return (
            mid(22, '哪组用途与所给性质之间缺少因果联系？', edge, 13) +
            each(
              [
                [factory(), '石灰乳脱硫', '碱性'],
                [copperBoard(), '氯化铁蚀铜', '氧化性'],
                [tofu(), '石膏点豆腐', '难溶性'],
                [tube(0, 27, 'water', 56, 20, 0.55), '配银氨溶液', '配位性'],
              ],
              ([art, u, c], j) => {
                const y = 55 + 46 * j
                return (
                  g(40, y, art, 0, 0.69) +
                  t(139, y + 5, u, ink) +
                  dash(201, y, 249, y, gray) +
                  t(295, y + 5, c, edge)
                )
              }
            )
          )
        if (i === 1)
          return (
            mid(23, '先给三种用途各找一条微观证据') +
            each(
              [
                ['脱硫', 'SO₂ 可与 Ca(OH)₂ 反应'],
                ['蚀铜', '2Fe³⁺ + Cu → 2Fe²⁺ + Cu²⁺'],
                ['配位', 'Ag⁺ 与 NH₃ 形成 [Ag(NH₃)₂]⁺'],
              ],
              ([a, b], j) => {
                const y = 70 + 46 * j
                return pad(47, y, a, 65, pine) + cell(217, y, 257, b, ink, ice)
              }
            ) +
            note(211, '能发生相应过程，才说明性质支持这一用途')
          )
        return (
          mid(23, '石膏点豆腐时，观察豆浆中的蛋白质') +
          each([false, true], (curd, j) => {
            const x = 86 + 188 * j
            return (
              vessel(
                x,
                148,
                122,
                90,
                0.83,
                '#f9f1d8',
                rep(12, (k) => {
                  const a = curd
                    ? 21 + Math.floor(k / 6) * 62 + (k % 2) * 12
                    : 18 + 26 * (k % 4) + 5 * (Math.floor(k / 4) % 2)
                  const b = curd ? 37 + 12 * (Math.floor(k / 2) % 3) : 27 + 20 * Math.floor(k / 4)
                  return ball(a, b, curd ? 7 : 6, 'ochre')
                }),
                false
              ) + t(x, 178, curd ? '粒子聚集' : '粒子分散', edge)
            )
          }) +
          arrow(148, 107, 211, 107, teal) +
          t(180, 93, '加石膏', edge, 13) +
          band(216, '关键在溶出的电解质能引起胶体聚沉')
        )
      },
      [
        [
          '逐项对应性质',
          raw`石灰乳中的碱能吸收酸性氧化物 $\ce{SO2}$。蚀铜时 $\ce{Fe^3+}$ 氧化铜，自身变为 $\ce{Fe^2+}$。氨分子能与银离子配位。`,
        ],
        [
          '找点豆腐的依据',
          raw`石膏中微溶的硫酸钙有少量溶解，产生的离子能使豆浆中的蛋白质胶粒聚集。用“难溶性”解释这一用途，缺少关键的因果联系。`,
        ],
      ],
      239
    )
    examFigure(
      'C2024-浙江（1月）-1',
      '比较二氧化碳、氯化氢、氢氧化钠、硫酸钡的电解质类别',
      (i) => {
        if (!i)
          return (
            mid(23, '判断化合物自身的电离情况') +
            each(
              [
                ['CO₂', ['C', 'O', 'O']],
                ['HCl', ['H', 'Cl']],
                ['NaOH', ['Na', 'O', 'H']],
                ['BaSO₄', ['Ba', 'S', 'O', 'O', 'O', 'O']],
              ],
              ([s, symbols], j) => {
                const y = 55 + 42 * j
                return (
                  pad(60, y + 5, s, 86) +
                  each(symbols, (k, m) =>
                    atom(
                      131 + 39 * m,
                      y,
                      k,
                      { C: graphite, O: 'rose', H: pearl, Cl: 'jade', Na: 'iris', Ba: 'slate', S: 'ochre' }[
                        k
                      ],
                      14
                    )
                  )
                )
              }
            ) +
            note(221, '球只表示化学式中的元素与数目，不表示连接')
          )
        if (i === 1)
          return (
            mid(24, '溶解得少，不等于溶解部分不能电离') +
            table(22, 44, 316, [
              ['HCl 溶于水', 'H⁺、Cl⁻'],
              ['NaOH 溶于水', 'Na⁺、OH⁻'],
            ]) +
            vessel(83, 195, 115, 75, 0.87, 'water', sediment(4, 72, 107, 16, white, gray), false) +
            label(83, 157, 'Ba²⁺　SO₄²⁻', ink, 14) +
            t(237, 144, 'BaSO₄ 难溶', edge) +
            t(237, 174, '溶解的少量能电离', pine)
          )
        return (
          mid(24, 'CO₂ 溶于水后，离子来自哪种物质？', edge, 14) +
          pad(83, 75, 'CO₂ + H₂O', 122) +
          t(180, 75, '⇌', edge, 20) +
          pad(275, 75, 'H₂CO₃', 105, pine) +
          p('M276 92V112H86V124', teal, 1.6) +
          pad(83, 151, 'H₂CO₃', 122, pine) +
          t(180, 151, '⇌', edge, 20) +
          pad(275, 151, 'H⁺ + HCO₃⁻', 128) +
          band(211, '碳酸能电离，CO₂ 本身是非电解质')
        )
      },
      [
        [
          '排除溶解度干扰',
          raw`氯化氢、氢氧化钠溶于水能电离。硫酸钡虽难溶，溶解的微量硫酸钡也以离子形式存在。三者都属于电解质。`,
        ],
        [
          '追踪离子来源',
          raw`部分二氧化碳与水反应生成碳酸，碳酸再电离产生离子。不能把碳酸的电离当成二氧化碳本身的电离。`,
        ],
      ],
      233
    )

    examFigure(
      'C2024-浙江（6月）-1',
      '按组成给 KAl(SO₄)₂·12H₂O 分类',
      (i) => {
        if (!i)
          return (
            mid(23, '十二水硫酸铝钾') +
            g(175, 101, crystalGroup(), 0, 1.75) +
            mid(177, 'KAl(SO₄)₂·12H₂O', ink, 18) +
            note(216, '从化学式读出各部分的组成')
          )
        if (i === 1)
          return (
            mid(23, '先核对 KAl(SO₄)₂ 各离子的电荷') +
            each(
              [
                ['K⁺', '+1'],
                ['Al³⁺', '+3'],
                ['SO₄²⁻', '−2'],
                ['SO₄²⁻', '−2'],
              ],
              ([a, b], j) => {
                const x = 51 + 86 * j
                return (
                  cell(x, 75, 77, a, ink, j < 2 ? ice : lilac, 15) + t(x, 117, b, j < 2 ? blue : plum, 15)
                )
              }
            ) +
            dim(15, 135, 173, 135, blue) +
            dim(187, 135, 345, 135, plum) +
            t(94, 163, '金属阳离子', edge) +
            t(266, 163, '酸根离子', edge) +
            band(212, '电荷数相加　(+1) + (+3) + 2 × (−2) = 0')
          )
        return (
          mid(23, '再核对结晶水的数目') +
          cell(80, 98, 133, 'KAl(SO₄)₂', ink, ice, 17) +
          t(164, 100, '·', ink, 23) +
          rep(12, (j) => h2o(200 + (j % 4) * 38, 54 + 37 * Math.floor(j / 4), 9)) +
          t(257, 163, '12H₂O', edge, 15) +
          note(191, '只表示化学式中的数目关系') +
          band(224, '含结晶水的复盐，属于纯净物')
        )
      },
      [
        [
          '辨认盐的组成',
          raw`按化学式，$\ce{K+}$、$\ce{Al^3+}$ 与 $\ce{SO4^2-}$ 的个数比为 $1:1:2$。两种金属阳离子和同一种酸根离子组成复盐。`,
        ],
        [
          '辨认结晶水',
          raw`化学式中的 $\ce{12H2O}$ 表明水以固定比例参与晶体的组成。十二水硫酸铝钾是一种化合物，不能因化学式中有水就判为混合物。`,
        ],
      ],
      246
    )

    // Idealized symmetry for the two cages. Au marks an icosahedron,
    // Sb its dual. Truncate the 30 icosahedral edges at both thirds to
    // get all 60 carbon sites. Only the carbon and Sb shells are wired.
    function cageData() {
      const phi = (1 + Math.sqrt(5)) / 2
      const au = []
      for (const a of [1, -1]) for (const b of [phi, -phi]) au.push([0, a, b], [a, b, 0], [b, 0, a])
      const dist = (a, b) => Math.hypot(...a.map((n, j) => n - b[j]))
      const carbon = [],
        sb = []
      for (const [u, a] of au.entries())
        for (const [v, b] of au.entries()) {
          if (u === v || dist(a, b) > 2.001) continue
          carbon.push(a.map((n, j) => (2 * n + b[j]) / 3))
          if (v <= u) continue
          for (const c of au.slice(v + 1)) {
            if (dist(c, a) < 2.001 && dist(c, b) < 2.001) sb.push(c.map((n, j) => (n + a[j] + b[j]) / 3))
          }
        }
      function project(points, size, yaw = 0.4537856, tilt = Math.PI / 6) {
        const vecs = points.map(([x, y, z]) => {
          const k = size / Math.hypot(x, y, z)
          const u = x * Math.cos(yaw) - z * Math.sin(yaw),
            w = x * Math.sin(yaw) + z * Math.cos(yaw)
          return [
            k * u,
            k * (y * Math.cos(tilt) - w * Math.sin(tilt)),
            k * (y * Math.sin(tilt) + w * Math.cos(tilt)),
          ]
        })
        return vecs.sort((a, b) => a[2] - b[2])
      }
      function edges(points, col) {
        const pairs = []
        for (const [j, a] of points.entries())
          for (const b of points.slice(j + 1)) pairs.push([a, b, dist(a, b)])
        const bond = Math.min(...pairs.map((v) => v[2]))
        return each(
          pairs.filter((v) => v[2] < bond + 0.001),
          ([a, b]) => l(a[0], a[1], b[0], b[1], a[2] + b[2] < 0 ? light : col, 1.35)
        )
      }
      function beads(points, col, R) {
        return each(points, ([x, y, z]) => tint(z < 0 ? 0.74 : 1, ball(x, y, R, col)))
      }
      const c = project(carbon, 61, 0.663225, 0),
        m = project(au, 42),
        s = project(sb, 60)
      return {
        carbon: edges(c, steel[1]) + beads(c, graphite, 3.7),
        au: beads(m, 'ochre', 4.8),
        sb: edges(s, steel[2]) + beads(s, 'slate', 4.7),
        k: ball(0, 0, 6.5, 'iris'),
      }
    }
    let cages
    examFigure(
      'C2024-贵州-8',
      '全金属富勒烯阴离子与 C₆₀ 的笼形对照',
      (i) => {
        if (!cages) cages = cageData()
        const v = cages
        if (!i)
          return (
            mid(23, '两种笼形结构的理想化投影') +
            g(90, 105, v.sb + v.au + v.k) +
            g(270, 105, v.carbon) +
            t(90, 197, '[K@Au₁₂Sb₂₀]⁵⁻', ink, 15) +
            t(270, 197, 'C₆₀', ink, 15) +
            note(231, '只示意几何外形，不按实际半径或键长绘制')
          )
        if (i === 1)
          return (
            mid(23, '把阴离子按元素拆开观察') +
            g(53, 109, v.k, 0, 1.38) +
            g(158, 109, v.au, 0, 1.1) +
            g(282, 109, v.sb, 0, 0.96) +
            t(53, 195, 'K', plum, 16) +
            t(158, 195, '12 个 Au', brick) +
            t(282, 195, '20 个 Sb', edge) +
            note(231, 'K 位于 Au 构成的二十面体笼内')
          )
        return (
          mid(23, '判断同素异形体，先检查元素与物质类别') +
          each(
            [
              [v.sb + v.au + v.k, 'K、Au、Sb', '含三种元素的阴离子'],
              [v.carbon, 'C', '由碳元素形成的单质'],
            ],
            ([body, name, kind], j) => {
              const x = 90 + 180 * j
              return g(x, 86, body, 0, 0.69) + t(x, 155, name, ink, 16) + t(x, 184, kind, edge, 13)
            }
          ) +
          band(227, '笼形相似，仍不符合同素异形体的条件')
        )
      },
      [
        [
          '拆开看元素',
          raw`阴离子由 $\ce{K}$、$\ce{Au}$ 和 $\ce{Sb}$ 三种元素组成。中心的钾离子位于十二个金原子围出的二十面体内。看元素组成时，不能只看外层的笼。`,
        ],
        [
          '检查必要条件',
          raw`同素异形体是同种元素形成的不同单质。$\ce{C60}$ 是碳单质，全金属富勒烯在这里指多元素组成的阴离子，不满足这一前提。`,
        ],
      ],
      251
    )
  }

  function grains(n = 10, col = pearl) {
    return rep(n, (j) => ball(((j * 11) % 39) - 19, 7 - 6 * Math.floor(j / 4), 5 + (j % 3), col))
  }
  function saltSample(col = pearl) {
    return panel(-29, 13, 58, 9, steel) + grains(12, col)
  }
  function cloth(x = 0, y = 0, k = 1) {
    return g(
      x,
      y,
      tile(
        -28,
        -28,
        [
          '...oo....oo...',
          '..occ.oo.cco..',
          '.ocwcooooocco.',
          'ocwwcccccwccco',
          'occwcccwiiccwo',
          '.oowccwwficwo.',
          '...occwffico..',
          '...occcffcco..',
          '...ocwccwcco..',
          '...ocwwwwcco..',
          '...occccccco..',
          '...oooooooo...',
        ],
        { o: steel[0], c: '#9fcad9', w: '#dbffff', f: '#985846', i: '#cd9669' },
        4
      ),
      0,
      k
    )
  }
  function ship(x = 0, y = 0, k = 1) {
    return g(
      x,
      y,
      panel(-14, -20, 23, 22, steel) +
        r(-10, -17, 16, 6, ivory) +
        r(-6, -17, 2, 6, steel[0]) +
        panel(11, -13, 15, 15, 'clay') +
        panel(-24, -11, 10, 12, 'ochre') +
        r(-3, -31, 3, 12, ink) +
        r(-3, -29, 14, 6, orange) +
        p('M-29 0H30L20 17H-23Z', ink, 2, steel[2]) +
        p('M-27 4H26', orange, 4) +
        rep(3, (j) => r(-29 + 21 * j, 17 + (j % 2) * 5, 19, 4, sea)),
      0,
      k
    )
  }
  function chipDevice() {
    return (
      rep(5, (j) => r(-27, -17 + j * 8, 55, 4, honey) + r(-17 + j * 8, -27, 4, 55, honey)) +
      panel(-21, -21, 42, 42, graphite) +
      panel(-13, -13, 26, 26, 'azure') +
      r(-6, -6, 12, 12, '#67c7db') +
      r(-5, -5, 7, 3, white)
    )
  }
  function drill() {
    return (
      panel(-12, -29, 24, 16, steel) +
      panel(-8, -16, 16, 33, zinc) +
      rep(4, (j) => p(`M-8 ${-9 + 8 * j}l17 -6`, steel[0], 3)) +
      p('M-9 17H9L0 29Z', ink, 1.8, steel[2])
    )
  }
  function structure(x, y, atoms, bonds) {
    // Draw each bond under both endpoint labels. A label may be an atom
    // or an intact group, with explicit width when its name is longer.
    const colors = { C: graphite, O: 'rose', H: pearl, Cl: 'jade', Br: 'clay', N: 'azure', S: 'ochre' }
    return g(
      x,
      y,
      each(bonds, ([a, b, n = 1, col = edge]) =>
        inkBonds.bond(atoms[a][0], atoms[a][1], atoms[b][0], atoms[b][1], n, col, 4, 2.2)
      ) +
        each(atoms, ([u, v, name, c, w]) =>
          colors[name]
            ? atom(u, v, name, c || colors[name], name === 'H' ? 12 : 16)
            : cell(u, v + 5, w || 47, name, c || ink, white, 15)
        )
    )
  }
  function alcohol(x, y, name = 'CH₃') {
    return structure(
      x,
      y,
      [
        [-84, 0, name, ink, 60],
        [-17, 0, 'O'],
        [27, -33, 'H'],
      ],
      [
        [0, 1],
        [1, 2],
      ]
    )
  }
  {
    const sample = (x, y, name) => vessel(x, y, 89, 69, 0.77, 'water', '', false) + t(x, y - 18, name, edge)
    examFigure(
      'C2025-上海-29',
      '锗提取过程中 GeO 对强酸和强碱的反应',
      (i) => {
        if (!i)
          return (
            mid(23, '锗提取流程中的一个中间产物') +
            pad(51, 70, 'GeO₂', 71) +
            arrow(91, 65, 134, 65, edge) +
            pad(179, 70, 'GeO', 76) +
            arrow(224, 65, 267, 65, edge) +
            pad(305, 70, 'Ge', 60) +
            arrow(163, 85, 98, 133, edge) +
            arrow(196, 85, 258, 133, edge) +
            t(83, 157, '能与强酸反应', ink) +
            t(278, 157, '能与强碱反应', ink) +
            note(206, '结合这两条信息推测氧化物的类别')
          )
        if (i === 1)
          return (
            mid(24, '两条证据分别说明什么？') +
            each(
              [
                ['强酸', '表现出碱性'],
                ['强碱', '表现出酸性'],
              ],
              ([name, out], j) => {
                const x = j ? 268 : 92
                return (
                  sample(x, 131, name) +
                  pad(x, 51, 'GeO', 75) +
                  arrow(x, 68, x, 89, edge) +
                  t(x, 166, out, j ? blue : brick)
                )
              }
            ) +
            note(211, '按题意讨论酸碱反应，图中未指定生成物')
          )
        return (
          mid(24, '两条证据指向同一种氧化物') +
          pad(81, 74, '表现出碱性', 135, brick) +
          pad(279, 74, '表现出酸性', 135, blue) +
          arrow(82, 91, 140, 138, teal) +
          arrow(278, 91, 220, 138, teal) +
          pad(180, 165, 'GeO　两性氧化物', 193, pine) +
          note(211, '分类针对 GeO，不能直接推到流程中的 GeO₂')
        )
      },
      [
        [
          '把反应对象分开',
          '题意按酸碱反应判断。与强酸反应时，氧化物表现出碱性。与强碱反应时，氧化物表现出酸性。',
        ],
        [
          '合并两条证据',
          raw`同一种 $\ce{GeO}$ 同时表现出这两种性质，据此推测它是两性氧化物。不要用锗元素在周期表中的位置代替反应证据。`,
        ],
      ],
      232
    )
    examFigure(
      'C2025-浙江（6月）-1',
      '从 NaCl、K₂CO₃、H₂SO₄ 和 CH₃OH 中找含氧酸盐',
      (i) => {
        if (!i)
          return (
            mid(23, '给四种化合物分类') +
            each(
              [
                ['NaCl', '氯化钠'],
                ['K₂CO₃', '碳酸钾'],
                ['H₂SO₄', '硫酸'],
                ['CH₃OH', '甲醇'],
              ],
              ([s, n], j) => {
                const x = 48 + j * 88,
                  y = 138
                return (
                  panel(x - 29, y - 66, 58, 66, steel, 6) +
                  panel(x - 21, y - 78, 42, 14, 'slate') +
                  rep(5, (k) => r(x - 16 + k * 7, y - 76, 3, 8, rim)) +
                  chip(x - 31, y - 49, 62, 30, ivory) +
                  t(x, y - 29, s, ink, 14) +
                  t(x, 174, n, edge)
                )
              }
            ) +
            desk(138) +
            note(210, '按化学式判断，哪种属于含氧酸盐？')
          )
        if (i === 1)
          return (
            mid(23, '先判断是否为盐') +
            each(
              [
                ['NaCl', 'K₂CO₃', '盐'],
                ['H₂SO₄', 'CH₃OH', '酸与醇'],
              ],
              ([a, b, c], j) => {
                const y = 76 + 68 * j
                return (
                  pad(61, y, a, 97) +
                  pad(173, y, b, 97) +
                  p(`M21 ${y + 17}H214l16 -20h18`, j ? gray : teal, 1.7) +
                  t(297, y, c, j ? edge : pine, 15)
                )
              }
            ) +
            note(205, '硫酸和甲醇都含氧，但不属于盐')
          )
        return (
          mid(23, '再看两种盐的酸根中有无氧') +
          each(
            [
              ['NaCl', 'Na⁺', 'Cl⁻'],
              ['K₂CO₃', '2K⁺', 'CO₃²⁻'],
            ],
            ([a, b, c], j) => {
              const y = 79 + 66 * j
              return (
                pad(57, y, a, 86) +
                arrow(108, y - 5, 148, y - 5, edge) +
                cell(192, y, 77, b, edge, ice) +
                t(239, y, '+', ink) +
                cell(296, y, 90, c, j ? pine : edge, j ? fog : white, 15)
              )
            }
          ) +
          band(205, '碳酸根中含氧，K₂CO₃ 是含氧酸盐')
        )
      },
      [
        [
          '从“盐”开始判断',
          raw`含氧酸盐先得是盐。$\ce{H2SO4}$ 是酸，$\ce{CH3OH}$ 是醇。即使它们的化学式里有氧，也不能归到盐中。`,
        ],
        [
          '把酸根单独拿出来',
          raw`氯化钠含 $\ce{Cl-}$，氯离子里没有氧。碳酸钾含 $\ce{CO3^2-}$，碳酸根是含氧酸根。`,
        ],
      ],
      227
    )
    examFigure(
      'C2025-湖北-1',
      '干冰造雾、珍珠失光、酶洗蛋白污渍与植物油变质',
      (i) => {
        if (!i)
          return (
            cases([
              [dryFog(), '干冰造雾'],
              [ball(0, 0, 22, pearl), '珍珠遇酸', '失去光泽'],
              [cloth(), '加酶洗衣粉', '去蛋白污渍'],
              [bottle('#f7cf57', 'jade'), '植物油久置', '氧化变质'],
            ]) + note(218, '辨别是否有新物质生成')
          )
        if (i === 1)
          return (
            mid(23, '造雾时，同时跟踪 CO₂ 和 H₂O') +
            cube(48, 76) +
            arrow(86, 76, 140, 76, teal) +
            co2(191, 76, 10) +
            t(289, 81, '升华吸热', blue) +
            rep(4, (j) => h2o(28 + 43 * (j % 2) + (j > 1 ? 10 : 0), 137 + 36 * Math.floor(j / 2), 7)) +
            arrow(101, 159, 144, 159, teal) +
            rep(4, (j) => h2o(181 + (j % 2) * 21, 145 + 19 * Math.floor(j / 2), 6.5)) +
            t(289, 164, '遇冷凝结', blue) +
            note(222, '白雾是细小水滴，气态 CO₂ 无色')
          )
        return (
          mid(23, '再检查另外三种现象') +
          each(
            [
              ['珍珠遇酸', 'CaCO₃ 与酸反应'],
              ['酶洗污渍', '蛋白质水解'],
              ['油脂变质', '与氧气反应'],
            ],
            ([a, b], j) => {
              const y = 68 + 48 * j
              return (
                pad(75, y, a, 116) + arrow(139, y - 5, 181, y - 5, edge) + cell(264, y, 158, b, ink, warm)
              )
            }
          ) +
          band(221, '干冰造雾涉及两种物态变化')
        )
      },
      [
        [
          '白雾不是二氧化碳气体',
          raw`固态 $\ce{CO2}$ 升华吸热，使周围空气降温，水蒸气凝结成细小液滴。二氧化碳和水分别改变物态。图中水分子只示意疏密。`,
        ],
        [
          '逐项确认是否反应',
          '珍珠中的碳酸钙与酸反应，蛋白酶催化蛋白质水解，植物油氧化变质都有新物质生成。造雾过程无需用化学反应解释。',
        ],
      ],
      242
    )

    examFigure(
      'C2025-贵州-1',
      '核电池原料、船用甲醇、芯片中的铌酸锂与钻机套管材料',
      (i) => {
        if (!i)
          return (
            cases([
              [
                panel(-26, -21, 52, 45, steel) + panel(-9, -25, 18, 6, 'ochre') + t(0, 8, '¹⁴C', white, 16),
                '核电池',
                '碳原料',
              ],
              [ship(), '船舶主机', '甲醇'],
              [chipDevice(), '芯片', '铌酸锂'],
              [drill(), '钻机套管', '超高强度钢'],
            ]) + note(215, '按组成与结构判断各自的物质类别')
          )
        if (i === 1)
          return (
            mid(23, '甲醇分子由哪些原子构成？') +
            structure(
              128,
              112,
              [
                [0, 0, 'C'],
                [-48, 0, 'H'],
                [0, -48, 'H'],
                [0, 48, 'H'],
                [53, 0, 'O'],
                [99, -33, 'H'],
              ],
              [
                [0, 1],
                [0, 2],
                [0, 3],
                [0, 4],
                [4, 5],
              ]
            ) +
            t(281, 107, 'CH₃OH', ink, 16) +
            t(281, 136, '1 C　4 H　1 O', edge, 13) +
            note(211, '图中只表示原子连接，不表示空间构型')
          )
        return (
          mid(23, '由原子数估算相对分子质量') +
          parts(
            20,
            51,
            320,
            [
              [12, ice, 'C　12'],
              [4, warm, '4 H'],
              [16, fog, 'O　16'],
            ],
            33
          ) +
          mid(125, '12 + 4 × 1 + 16 = 32', ink, 16) +
          mid(167, '一个甲醇分子里没有长链重复单元', edge) +
          band(213, '甲醇是有机小分子')
        )
      },
      [
        [
          '先辨认船用燃料',
          raw`甲醇分子含有一个碳原子。甲基 $\ce{-CH3}$ 和羟基 $\ce{-OH}$ 中的氢都要计入，共四个。`,
        ],
        [
          '从分子大小核对分类',
          raw`甲醇的相对分子质量为 $32$，和高分子化合物的分子大小明显不同。其他材料中，碳十四是一种核素，铌酸锂是无机盐，钢是合金。`,
        ],
      ],
      234
    )
    function still() {
      return (
        panel(120, 40, 75, 136, steel, 7) +
        r(128, 48, 59, 120, ivory) +
        rep(6, (j) =>
          r(
            128 + 8 * (j % 2),
            53 + j * 21,
            51,
            6,
            ['#f4f1b8', '#edce75', '#e5ac69', '#c28051', '#91533e', '#63392f'][j]
          )
        ) +
        p('M57 146H123', steel[0], 6) +
        arrow(58, 146, 118, 146, peach, 3.7, 9) +
        rep(
          3,
          (j) =>
            p(`M192 ${55 + 42 * j}H247`, steel[0], 6) + arrow(194, 55 + 42 * j, 251, 55 + 42 * j, sun, 3, 9)
        ) +
        t(79, 130, '原油', edge) +
        t(295, 60, '低沸点', blue) +
        t(295, 101, '各馏分', edge) +
        t(295, 145, '高沸点', rust) +
        t(65, 61, '较冷', blue) +
        arrow(92, 55, 92, 111, edge, 1.7, 7) +
        t(65, 104, '较热', brick)
      )
    }
    examFigure(
      'C2025-黑吉辽蒙-1',
      '比较石灰石煅烧、磁铁矿炼铁、煤液化与石油分馏',
      (i) => {
        if (!i)
          return (
            mid(23, '资源的主要转化过程') +
            each(
              [
                [saltSample(), '石灰石', '煅烧'],
                [crystalGroup(graphite), '磁铁矿', '炼铁'],
                [g(0, 12, grains(13, graphite)), '煤', '液化'],
                [bottle('#534139'), '石油', '分馏'],
              ],
              ([art, name, act], j) => {
                const x = 48 + 88 * j
                return g(x, 94, art) + t(x, 162, name, edge) + t(x, 197, act, ink)
              }
            ) +
            desk(126)
          )
        if (i === 1)
          return (
            mid(23, '查清产物是否仍是原物质') +
            each(
              [
                ['石灰石', 'CaO 和 CO₂'],
                ['磁铁矿', '铁'],
                ['煤', '液体燃料等'],
              ],
              ([a, b], j) => {
                const y = 66 + 49 * j
                return (
                  pad(66, y, a, 106) + arrow(126, y - 5, 219, y - 5, teal) + cell(286, y, 122, b, ink, ice)
                )
              }
            ) +
            note(217, '煤的液化要改变物质的结构，不能只看“液”字')
          )
        return (
          mid(23, '石油分馏塔原理示意') +
          still() +
          note(193, '各馏分是沸点相近的一组物质') +
          band(226, '分馏利用沸点差异，主要是物理变化')
        )
      },
      [
        [
          '比较原料与产物',
          '石灰石煅烧有碳酸钙分解。炼铁要把铁从化合态还原成单质。煤的液化要把煤转化为液体燃料等，都要生成新物质。',
        ],
        [
          '辨认分离操作',
          '原油中的组分沸点不同。分馏使不同沸点范围的组分分别富集，主要利用汽化和冷凝。各馏分通常仍是混合物。',
        ],
      ],
      247
    )
  }

  function orbital(x, y, count = 2, w = 34) {
    return (
      r(x, y, w, w, white) +
      p(`M${x} ${y}h${w}v${w}h${-w}Z`, ink, 1.5) +
      (count ? arrow(x + w * 0.33, y + w - 5, x + w * 0.33, y + 5, teal, 2, 7) : '') +
      (count > 1 ? arrow(x + w * 0.67, y + 5, x + w * 0.67, y + w - 5, brick, 2, 7) : '')
    )
  }
  function snowflake(x, y, R = 25, c = white) {
    return rep(6, (j) =>
      g(
        x,
        y,
        l(0, 0, 0, -R, c, 2.7) +
          rep(2, (m) => {
            const y = -R * (0.4 + 0.3 * m)
            return p(`M${-R * 0.19} ${y - R * 0.16}L0 ${y}L${R * 0.19} ${y - R * 0.16}`, c, 2)
          }),
        60 * j
      )
    )
  }
  function bamboo(x, y, n = 3, k = 1, slant = 0) {
    return g(
      x,
      y,
      rep(n, (j) => {
        const a = -34 * (j + 1)
        return (
          panel(-8, a, 16, 35, orchard) + r(-5, a + 2, 3, 28, '#b3d36a') + panel(-9, a - 1, 18, 6, orchard)
        )
      }) +
        leaf(17, -45, 0.6, 12) +
        leaf(-17, -69, 0.64, -105),
      slant,
      k
    )
  }
  function laserJar(k = 1) {
    return g(
      0,
      0,
      panel(-30, -27, 60, 54, steel) +
        r(-25, -22, 50, 44, '#32576c') +
        rep(12, (j) => dot(-19 + ((j * 13) % 37), -15 + ((j * 17) % 32), 1.3, light)) +
        r(-29, -1.5, 57, 3, '#ed6262') +
        r(-25, -0.5, 50, 1, '#ffe7b9'),
      0,
      k
    )
  }
  function benzene(x, y, R = 32) {
    return (
      rep(6, (j) => l(...xy(x, y, R, 60 * j), ...xy(x, y, R, 60 * j + 60), ink, 2.4)) +
      o(x, y, R * 0.56, 'none', ink, 2)
    )
  }
  {
    examFigure(
      'C2026-上海-35',
      '硫化镉量子点的直径范围 2～10 nm，判断分散系特征',
      (i) => {
        if (!i)
          return (
            mid(24, '在同一放大倍数下比较两个端点') +
            each(
              [
                [78, 9, 2],
                [245, 45, 10],
              ],
              ([x, R, d]) => {
                return (
                  ball(x, 101, R, 'ochre') + dim(x - R, 166, x + R, 166, edge) + t(x, 190, d + ' nm', edge)
                )
              }
            ) +
            note(221, '只比较直径，球的颜色不表示实物颜色')
          )
        if (i === 1) {
          const X = (v) => 45 + 130 * Math.log10(v)
          return (
            mid(24, '把题给范围放在胶体粒径范围里') +
            r(X(1), 53, X(100) - X(1), 27, ice) +
            t(175, 72, '胶体通常约 1～100 nm', edge) +
            r(X(2), 99, X(10) - X(2), 25, honey) +
            t((X(2) + X(10)) / 2, 117, '量子点', ink, 14) +
            arrow(25, 156, 341, 156, edge, 1.8, 7) +
            each(
              [1, 2, 10, 100],
              (n) =>
                dash(X(n), n === 1 || n === 100 ? 81 : 125, X(n), 155) +
                l(X(n), 151, X(n), 161, edge, 1.6) +
                t(X(n), 184, n, edge)
            ) +
            note(221, '直径用 nm 表示，横轴采用对数刻度')
          )
        }
        return (
          mid(24, '若量子点稳定分散在液体中') +
          scene(
            36,
            51,
            288,
            100,
            rep(32, (j) => dot(43 + ((j * 53) % 271), 60 + ((j * 71) % 83), 2 + (j % 2), '#b7cdce')) +
              l(39, 99, 320, 99, '#f5d659', 3) +
              rep(4, (j) => arrow(81 + 60 * j, 99, 60 + 60 * j, 69 + 61 * (j % 2), sun, 2.1, 7)),
            steel[1]
          ) +
          t(180, 181, '从侧面可观察散射光', edge) +
          band(221, '按胶体模型判断，可有丁达尔现象')
        )
      },
      [
        [
          '按粒径分类',
          raw`中学常把分散质粒子直径约为 $1$ 到 $100$ nm 的分散系归为胶体。$2$ 到 $10$ nm 落在这个范围内。`,
        ],
        [
          '区分散射与发光',
          '按题设把量子点视作稳定分散的胶粒。丁达尔现象来自光的散射，与量子点受激发光的机制不同。实际可见程度还受浓度与光源影响。',
        ],
      ],
      245
    )
    function p4(x, y) {
      const pts = [
        [0, -36],
        [0, 10],
        [-40, 25],
        [40, 25],
      ]
      return g(
        x,
        y,
        dash(-40, 25, 40, 25, gray, 2.2, '4 4') +
          each(
            [
              [0, 1],
              [0, 2],
              [0, 3],
              [1, 2],
              [1, 3],
            ],
            ([j, k]) => l(...pts[j], ...pts[k], edge, 2.4)
          ) +
          each(pts, ([u, v]) => ball(u, v, 12, pearl))
      )
    }
    examFigure(
      'C2026-云南-2',
      '红磷与白磷、氯甲烷的极性、水的构型、硫离子的价层电子',
      (i) => {
        if (!i)
          return (
            mid(23, '从元素、结构、电子排布三方面核对') +
            each(
              [
                ['红磷与白磷', '两种物质的关系'],
                ['CH₃Cl', '分子极性'],
                ['H₂O', '空间结构'],
                ['S²⁻', '价层电子轨道表示式'],
              ],
              ([s, n], j) => {
                const y = 68 + 44 * j
                return pad(76, y, s, 121) + dash(142, y - 4, 184, y - 4) + t(266, y, n, edge)
              }
            )
          )
        if (i === 1)
          return (
            mid(23, '两种单质都只含磷元素') +
            g(85, 99, saltSample(ore), 0, 1.57) +
            p4(267, 99) +
            t(85, 166, '红磷样品', edge) +
            t(267, 166, '白磷中的 P₄', edge) +
            band(211, '同一种元素形成的不同单质互为同素异形体')
          )
        if (i === 2)
          return (
            mid(23, '还要核对两个分子的空间结构') +
            structure(
              94,
              98,
              [
                [0, 0, 'C'],
                [0, -48, 'Cl'],
                [-51, 19, 'H'],
                [48, 17, 'H'],
                [-4, 42, 'H'],
              ],
              [
                [0, 1],
                [0, 2],
                [0, 3],
                [0, 4],
              ]
            ) +
            each([-52.25, 52.25], (a) => {
              const pt = xy(269, 77, 57, a + 90)
              return l(269, 77, ...pt, edge, 2.7) + atom(...pt, 'H', pearl, 13)
            }) +
            atom(269, 77, 'O', 'rose') +
            t(89, 182, 'CH₃Cl 有极性', edge) +
            t(269, 182, 'H₂O 呈 V 形', edge) +
            note(219, '左图仅表示氯甲烷中原子的连接关系')
          )
        return (
          mid(24, '先确定 S²⁻ 的电子总数') +
          mid(66, '16 + 2 = 18', ink, 17) +
          orbital(65, 95, 2, 43) +
          rep(3, (j) => orbital(163 + 43 * j, 95, 2, 43)) +
          t(86, 166, '3s²', edge, 16) +
          t(227, 166, '3p⁶', edge, 16) +
          band(214, '价层四个轨道都填满，共 8 个电子')
        )
      },
      [
        [
          '核对同素异形体',
          raw`白磷由 $\ce{P4}$ 分子构成，红磷的结构与它不同。它们都只由磷元素组成，是同种元素形成的不同单质。`,
        ],
        [
          '检查空间结构',
          '氯甲烷的碳周围有三个氢和一个氯，四个键的偶极不能完全抵消。水分子呈 V 形，氧原子不与两个氢原子共线。',
        ],
        [
          '区分原子和离子',
          raw`中性硫原子的价层为 $3s^2 3p^4$。硫离子多两个电子，基态价层为 $3s^2 3p^6$，三个 $3p$ 轨道中各有两个自旋相反的电子。`,
        ],
      ],
      243
    )

    function slips() {
      return (
        rep(
          6,
          (j) =>
            panel(-47 + 16 * j, -42, 13, 83, 'sand') +
            rep(3, (k) => r(-44 + 16 * j, -35 + k * 21, 4 + ((k + j) % 4), 10, '#6f4a31'))
        ) +
        r(-50, -27, 99, 4, ink) +
        r(-50, 23, 99, 4, ink)
      )
    }
    examFigure(
      'C2026-广东-3',
      '比较竹材制简、纸浆漂白、制活性炭与热解',
      (i) => {
        if (!i)
          return (
            mid(23, '同一种竹材的四种利用方式') +
            scene(17, 45, 128, 147, bamboo(59, 180, 3, 1.13, -7) + bamboo(102, 181, 3, 1.14, 8), '#e6eee0') +
            each(
              ['破竹制简', '纸浆漂白', '制活性炭', '竹材热解'],
              (name, j) => l(138, 120, 198, 67 + j * 36, gray, 1.6) + pad(265, 72 + j * 36, name, 120)
            ) +
            note(219, '把过程、物质性质和用途一一对应')
          )
        if (i === 1)
          return (
            mid(24, '直接观察刀破竹这一步') +
            bamboo(77, 163, 3) +
            arrow(127, 116, 201, 116, edge) +
            g(264, 114, slips()) +
            t(74, 190, '一段竹材', edge) +
            t(264, 190, '制成竹简', edge) +
            band(228, '竹材被分成细片，改变的是形状')
          )
        return (
          mid(23, '再辨认活性炭的用途和热解产物') +
          panel(21, 60, 137, 91, graphite) +
          each(
            [
              [44, 73],
              [99, 130],
              [130, 83],
            ],
            ([x, y]) => r(x - 8, y - 8, 16, 17, ink)
          ) +
          p('M44 57V95H74V70H103V130H75V114H55V143', ivory, 9) +
          rep(3, (j) => dot(44 + 30 * j, 82 + 5 * (j % 2), 3, brick)) +
          t(90, 180, '孔隙表面可吸附', edge) +
          pad(262, 76, '竹材热解', 120) +
          arrow(262, 90, 262, 115, teal) +
          pad(262, 140, 'CH₄、CO 等', 127, pine) +
          t(263, 180, '可用作燃料', edge) +
          note(223, '热解有新物质生成，与单纯破竹不同')
        )
      },
      [
        [
          '只看题目指定的动作',
          '刀把竹子劈成竹片，大小和形状发生变化，没有因此生成新物质。这一步属于物理变化。',
        ],
        [
          '区分加工和用途',
          raw`二氧化硫具有漂白性。竹制活性炭的多孔结构有利于吸附。竹材热解则是化学变化，可产生 $\ce{CH4}$、$\ce{CO}$ 等可燃气体。`,
        ],
      ],
      247
    )
    examFigure(
      'C2026-河南-1',
      '雪花、胶体中的光束、干冰白雾、花朵在双氧水中变色',
      (i) => {
        if (!i)
          return (
            mid(23, '比较四个可见现象') +
            each(
              [
                [chip(-31, -30, 62, 60, steel[1], 4) + snowflake(0, 0, 26), '雪花晶体'],
                [laserJar(), '胶体光束'],
                [dryFog(), '白色雾气'],
                [flower(), '花朵变色'],
              ],
              ([art, s], j) => {
                const x = 48 + 88 * j
                return g(x, 98, art, 0, 1.15) + t(x, 165, s, edge)
              }
            ) +
            note(212, '哪种现象是化学反应产生的？')
          )
        if (i === 1)
          return (
            mid(23, '这三种现象不需要产生新物质') +
            each(
              [
                [snowflake(0, 0, 22, blue), '水蒸气形成冰晶', '凝华'],
                [laserJar(0.8), '看见光路', '光的散射'],
                [dryFog(0, 0, 0.8), '干冰升华使水汽凝结', '物态变化'],
              ],
              ([art, s, n], j) => {
                const y = 64 + j * 61
                return g(41, y, art) + t(158, y + 5, s, ink, 13) + pad(292, y + 5, n, 98, blue)
              }
            )
          )
        return (
          mid(23, '着色物质接触过氧化氢') +
          flower(68, 107, 'rose', 1.37) +
          arrow(118, 107, 208, 107, teal, 2.5, 8) +
          t(163, 88, 'H₂O₂', edge, 15) +
          vessel(276, 166, 116, 120, 0.8, 'water', flower(58, 68, pearl, 1.4), false) +
          band(216, '色素被氧化，结构发生变化')
        )
      },
      [
        [
          '先排除物态变化和散射',
          '雪花是水形成的冰晶。干冰升华吸热，水蒸气遇冷凝结成白雾。光束通过胶体出现明亮的光路，是微粒散射光的结果。',
        ],
        [
          '解释花朵变色',
          raw`双氧水中的 $\ce{H2O2}$ 具有氧化性，能使花中的有色物质发生反应，破坏与颜色有关的结构。图中浅色花只示意褪色。`,
        ],
      ],
      237
    )
    function catalystBed(x, y, name) {
      return g(
        x,
        y,
        panel(-65, -13, 130, 38, zinc) +
          rep(5, (j) => ball(-53 + j * 26, -19 + (j % 2), 8, graphite)) +
          label(0, 12, name, ink, 15) +
          t(0, -39, 'Pd', edge, 14)
      )
    }
    examFigure(
      'C2026-福建-1',
      '苯乙炔选择性加氢涉及的两种催化剂与相关元素',
      (i) => {
        if (!i)
          return (
            mid(23, '两种催化剂的组分示意') +
            catalystBed(91, 93, 'ZnO') +
            catalystBed(269, 93, 'SrTiO₃') +
            pad(73, 170, '苯乙炔', 113) +
            arrow(138, 165, 222, 165, teal) +
            t(180, 153, '加氢', edge) +
            pad(287, 170, '苯乙烯', 113) +
            note(219, '上图只表示负载关系，不表示实际结构和比例')
          )
        if (i === 1)
          return (
            mid(24, '从化学式读出元素种类') +
            each(
              [
                ['ZnO', ['Zn', 'O']],
                ['SrTiO₃', ['Sr', 'Ti', 'O']],
              ],
              ([s, els], j) => {
                const y = 76 + 66 * j
                return (
                  pad(67, y + 5, s, 105) +
                  dash(124, y, 171, y, edge) +
                  each(els, (e, k) => atom(201 + 58 * k, y, e, e === 'O' ? 'rose' : 'slate', 18))
                )
              }
            ) +
            note(181, '只列元素种类。Sr 和 Ti 均不属于稀土元素') +
            band(218, 'ZnO 是由锌、氧组成的无机氧化物')
          )
        return (
          mid(23, '再检查元素分区与分子大小') +
          each(
            [
              ['Co', 'Ni', 'Cu'],
              ['Rh', 'Pd', 'Ag'],
            ],
            (row, j) =>
              each(row, (s, k) =>
                cell(36 + 46 * k, 78 + j * 33, 42, s, k === 1 ? pine : edge, k === 1 ? fog : white)
              )
          ) +
          benzene(230, 88, 28) +
          l(258, 88, 275, 88, ink, 2.2) +
          inkBonds.bond(275, 88, 312, 88, 3, ink, 4, 1.7) +
          l(312, 88, 328, 88, ink, 2.2) +
          t(338, 93, 'H', ink) +
          t(82, 155, 'Ni、Pd 是过渡元素', edge, 13) +
          t(269, 155, '苯乙炔 C₈H₆', edge) +
          note(210, '过渡元素不属于主族。苯乙炔是有机小分子')
        )
      },
      [
        [
          '先核对材料组成',
          raw`锌和氧组成的 $\ce{ZnO}$ 是无机物。$\ce{SrTiO3}$ 含锶、钛和氧，锶和钛均不属于稀土元素。`,
        ],
        [
          '区分同族与同主族',
          raw`镍和钯位于元素周期表的同一列，但它们是过渡元素。苯乙炔的结构为 $\ce{C6H5-C#CH}$，含八个碳原子，不是高分子。`,
        ],
      ],
      239
    )
  }
})()
