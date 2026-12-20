'use strict'
;
// paper-reactions.js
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

  // C01 · Ionic equations. A reagent, what is actually present in the
  // medium, and a formal half equation are distinct layers of information.
  const pair = (x, y, s, c, k = 16) =>
    l(x - k - 3, y, x + k + 3, y, edge, 3) + atom(x - k - 3, y, s, c, k) + atom(x + k + 3, y, s, c, k)
  function optionLanes(data, start = 48, step = 45) {
    return each(data, ([art, a, b], j) => {
      const y = start + j * step
      return (
        g(38, y, art, 0, 0.62) + t(123, y + 5, a, ink) + dash(185, y, 213, y, gray) + t(282, y + 5, b, edge)
      )
    })
  }
  function ionPair(x, y, a, b, w = 80) {
    return cell(x - w * 0.55, y, w, a, blue, ice) + cell(x + w * 0.55, y, w, b, plum, lilac)
  }
  function chargeTransfer(y, left, right, n = 2, width = 108) {
    // Each species entry gives the labelled pair before and after the
    // change. Count electrons per stoichiometric equation, not per atom.
    return (
      each([left, right], ([a, b], j) => {
        const u = y + j * 77,
          c = j ? blue : brick
        return (
          pad(67, u + 5, a, width) +
          arrow(134, u, 224, u, c) +
          pad(292, u + 5, b, width, c) +
          t(179, u - 11, (j ? '得 ' : '失 ') + (n === 1 ? '' : n) + 'e⁻', c, 13)
        )
      }) + eRow(180 - 11.5 * (n - 1), y + 27, n, 23, 7)
    )
  }
  const paleYellow = ['#605424', '#938344', '#cfb758', '#efe18a', '#fbf1bc', '#fffde1']
  {
    const hypochlorite = (x, y) =>
      structure(
        x,
        y,
        [
          [-21, 0, 'Cl'],
          [21, 0, 'O'],
        ],
        [[0, 1]]
      ) + t(x + 44, y - 14, '−', ink, 16)
    examFigure(
      'C2022-广东-14',
      '钠的化合物在四种反应中的转化',
      (i) => {
        if (!i)
          return (
            mid(22, '逐行对照原卷的反应物与转化目标') +
            optionLanes(
              [
                [bottle('water', 'rose'), '碱与酸', '酸式盐'],
                [ball(-15, 0, 17, 'jade') + ball(15, 0, 17, 'jade'), '碱与氯气', '两种盐'],
                [saltSample(paleYellow), '过氧化钠与水', '碱'],
                [bottle(), '硅酸钠与酸', '硅酸等'],
              ],
              54,
              46
            )
          )
        if (i === 1)
          return (
            mid(23, '先看形态，再决定应不应该拆开写') +
            g(63, 73, saltSample(paleYellow), 0, 1.18) +
            t(64, 119, '过氧化钠固体', edge) +
            arrow(135, 80, 205, 80, edge) +
            pad(277, 85, 'Na₂O₂', 102, pine) +
            vessel(64, 203, 85, 64, 0.78, 'water', '', false) +
            t(65, 230, '硅酸钠溶液', edge) +
            arrow(125, 174, 175, 174, edge) +
            ionPair(266, 179, '2Na⁺', 'SiO₃²⁻', 74) +
            t(266, 212, 'Na⁺ 可约去', pine)
          )
        return (
          mid(23, '追踪 Cl₂ 中两个氯原子的去向') +
          pair(180, 62, 'Cl', 'jade') +
          t(116, 68, '0 价', edge) +
          arrow(145, 86, 84, 129, blue) +
          arrow(215, 86, 276, 129, brick) +
          t(81, 104, '得 1e⁻', blue) +
          t(279, 104, '失 1e⁻', brick) +
          atom(79, 155, 'Cl', 'jade') +
          t(102, 144, '−', ink, 16) +
          hypochlorite(278, 155) +
          t(79, 193, 'Cl 为 −1 价', blue) +
          t(278, 193, 'Cl 为 +1 价', brick) +
          band(232, 'Cl₂ + 2OH⁻ → Cl⁻ + ClO⁻ + H₂O')
        )
      },
      [
        [
          '先查所写粒子',
          raw`碳酸是弱酸，不能拆成 $\ce{H+}$ 和 $\ce{CO3^2-}$，与碱生成酸式盐时写 $\ce{H2CO3 + OH- -> HCO3- + H2O}$。过氧化钠固体保留化学式。硅酸钠溶液要拆写，酸化时 $\ce{Na+}$ 不参加反应。`,
        ],
        [
          '再查电子和电荷',
          raw`冷稀碱中，氯气歧化生成氯化钠和次氯酸钠。两个氯原子一升一降，转移一个电子。产物一侧的电荷数为 $-2$，左侧需要两个 $\ce{OH-}$。`,
        ],
      ],
      254
    )
    examFigure(
      'C2022-浙江（1月）-13',
      '澄清石灰水、氢氧化钠、次氯酸钠和氨水所处的反应条件',
      (i) => {
        if (!i)
          return (
            mid(23, '把“少量”和“过量”标到对应试剂上') +
            each(
              [
                ['Ca(HCO₃)₂', '过量石灰水'],
                ['少量 NO₂', 'NaOH 溶液'],
                ['少量 SO₂', 'NaClO 溶液'],
                ['少量 AgNO₃', '氨水'],
              ],
              ([a, b], j) => {
                const x = 93 + 174 * (j % 2),
                  y = 52 + 96 * Math.floor(j / 2)
                return (
                  cell(x, y, 136, a, edge, ice) +
                  arrow(x, y + 14, x, y + 32, edge) +
                  vessel(x, y + 74, 134, 45, 0.71, 'water', '', false) +
                  t(x, y + 64, b, ink)
                )
              }
            ) +
            note(248, '核对各组生成的粒子与数量关系')
          )
        if (i === 1)
          return (
            mid(22, '少量 SO₂ 遇到有氧化性的 ClO⁻') +
            chargeTransfer(67, ['SO₂　+4', 'SO₄²⁻　+6'], ['ClO⁻　+1', 'Cl⁻　−1']) +
            note(194, '标出的分别是硫、氯的化合价') +
            band(237, '若只生成 SO₃²⁻ 与 HClO，硫、氯均未变价', brick, warm, 13)
          )
        return (
          mid(22, '将三个 ClO⁻ 的作用分开核对') +
          each(
            [
              ['ClO⁻', '得 2e⁻', 'Cl⁻'],
              ['ClO⁻', '结合 H⁺', 'HClO'],
              ['ClO⁻', '结合 H⁺', 'HClO'],
            ],
            ([a, b, c], j) => {
              const y = 68 + 50 * j,
                col = j ? plum : blue
              return (
                pad(66, y, a, 80) +
                arrow(121, y - 5, 240, y - 5, col) +
                t(180, y - 15, b, col, 13) +
                pad(294, y, c, 80, j ? pine : blue)
              )
            }
          ) +
          mid(213, 'SO₂ + H₂O + 3ClO⁻', ink, 15) +
          mid(243, '→ SO₄²⁻ + Cl⁻ + 2HClO', pine, 15)
        )
      },
      [
        [
          '不能漏掉氧化还原',
          raw`只按酸性强弱写反应，会漏掉 $\ce{SO2}$ 的还原性。过量的次氯酸根能将 $+4$ 价硫氧化为 $+6$ 价硫，自身还原为氯离子。两个元素的化合价变化对应两个电子。`,
        ],
        [
          '用过量试剂补全总式',
          raw`先配成 $\ce{SO2 + ClO- + H2O -> SO4^2- + Cl- + 2H+}$。因通入的 $\ce{SO2}$ 较少，另有两个次氯酸根各结合一个 $\ce{H+}$。图中分行只用于配平，不代表实际反应先后。`,
        ],
      ],
      267
    )
  }

  function methane(x = 0, y = 0, k = 1) {
    // Tetrahedron projected along a line between opposite edge midpoints.
    return g(
      x,
      y,
      each(
        [
          [-15, -15],
          [15, 15],
          [-16, 16],
          [16, -16],
        ],
        ([a, b]) => l(0, 0, a, b, edge, 4)
      ) +
        ball(-15, -15, 10, pearl) +
        ball(15, 15, 10, pearl) +
        ball(0, 0, 16, graphite) +
        ball(-16, 16, 11, pearl) +
        ball(16, -16, 11, pearl),
      0,
      k
    )
  }
  function solution(x, y, name, w = 96, h = 66, c = 'water', inside = '') {
    return vessel(x, y, w, h, 0.79, c, inside, false) + t(x, y - h * 0.36 + 5, name, ink)
  }
  function flakes() {
    return (
      panel(-30, 15, 60, 8, steel) +
      each(
        [
          [-16, 11, -15],
          [10, 10, 14],
          [-8, 4, 23],
          [16, 1, -17],
          [0, -5, -4],
          [-9, -14, 12],
        ],
        ([x, y, a]) => g(x, y, panel(-12, -4, 24, 8, pearl), a)
      )
    )
  }
  {
    examFigure(
      'C2022-浙江（1月）-2',
      '甲烷、碘化钾、氢氧化钠和乙酸的样品与化学式',
      (i) => {
        if (!i)
          return (
            cases([
              [methane(), '甲烷', 'CH₄'],
              [cube(0, 0, 1.15), '碘化钾', 'KI'],
              [flakes(), '氢氧化钠', 'NaOH'],
              [bottle(), '乙酸', 'CH₃COOH'],
            ]) + note(226, '哪种化合物属于非电解质？')
          )
        if (i === 1)
          return (
            mid(24, '溶于水后观察溶质自身产生的离子') +
            each(
              [
                ['KI', 'K⁺', 'I⁻', cube()],
                ['NaOH', 'Na⁺', 'OH⁻', flakes()],
              ],
              ([a, b, c, art], j) => {
                const x = 88 + 184 * j
                return (
                  g(x - 49, 67, art, 0, 0.82) +
                  t(x + 18, 73, a, ink, 15) +
                  arrow(x, 96, x, 118, edge) +
                  vessel(x, 186, 146, 70, 0.79, 'water', '', false) +
                  ionPair(x, 166, b, c, 57)
                )
              }
            ) +
            band(224, '碘化钾、氢氧化钠都是电解质')
          )
        return (
          mid(24, '只部分电离，还是自身不能电离？') +
          scene(
            15,
            43,
            330,
            84,
            mid(74, 'CH₃COOH ⇌ CH₃COO⁻ + H⁺', ink, 16) + mid(109, '水中部分电离，属于弱电解质', pine)
          ) +
          g(68, 174, methane(), 0, 1.14) +
          t(227, 169, 'CH₄ 以分子形式存在', edge) +
          t(227, 196, '不能自身电离', brick) +
          band(236, '甲烷属于非电解质')
        )
      },
      [
        [
          '确认电离出的离子',
          raw`碘化钾在水中电离出 $\ce{K+}$ 和 $\ce{I-}$，氢氧化钠电离出 $\ce{Na+}$ 和 $\ce{OH-}$。二者都符合电解质的定义。`,
        ],
        [
          '区别“弱”和“非”',
          '乙酸在水中虽只部分电离，仍属于电解质。甲烷在水溶液中或熔融状态下都不能自身电离，属于非电解质。不要只按是否为有机物来分类。',
        ],
      ],
      256
    )
    examFigure(
      'C2022-浙江（6月）-13',
      '四种反应的介质与所加试剂',
      (i) => {
        if (!i)
          return (
            mid(23, '先圈出反应物和介质条件') +
            optionLanes(
              [
                [bottle('water', 'azure'), '硅酸钠溶液', '盐酸'],
                [bottle(), 'Na₂CO₃ 溶液', '过量 SO₂'],
                [bottle('#f7a247', 'slate'), '酸性 K₂Cr₂O₇', '乙醇'],
                [bottle('#97422f'), '溴', '冷 NaOH 溶液'],
              ],
              57,
              45
            )
          )
        if (i === 1)
          return (
            mid(23, '比较两组氧化还原反应的介质') +
            solution(71, 111, '酸性', 100, 65, '#ef9d40') +
            t(231, 66, '乙醇被氧化为乙酸', ink) +
            t(231, 98, 'Cr₂O₇²⁻ → Cr³⁺', pine, 16) +
            solution(71, 204, '碱性', 100, 65) +
            t(231, 154, '溴歧化产生两种阴离子', ink) +
            t(231, 187, 'Br₂ → Br⁻ + BrO⁻', pine, 16) +
            note(237, '图中只标元素的去向，配平时还要看介质')
          )
        return (
          mid(23, '检查冷碱中能否保留 H⁺ 作产物') +
          cell(180, 65, 326, '原式待核　Br₂ + OH⁻ → Br⁻ + BrO⁻ + H⁺', ink, warm, 14) +
          p('M316 83V108H206', brick, 1.7) +
          arrow(206, 108, 199, 126, brick) +
          mid(153, 'H⁺ + OH⁻ → H₂O', edge, 16) +
          note(188, '把上面两式相加，消去 H⁺') +
          band(233, 'Br₂ + 2OH⁻ → Br⁻ + BrO⁻ + H₂O')
        )
      },
      [
        [
          '从环境判断粒子',
          raw`重铬酸根在酸性条件下氧化乙醇，配平要消耗 $\ce{H+}$。溴的反应在冷的氢氧化钠溶液中进行，不能把 $\ce{H+}$ 作为最终产物留在右侧。`,
        ],
        [
          '把中和也算进去',
          raw`原式的原子和电荷看似都守恒，却漏掉中和。等式两边各补一个 $\ce{OH-}$，右侧 $\ce{H+}$ 和 $\ce{OH-}$ 合成水。左侧氢氧根的系数应为 $2$。`,
        ],
      ],
      259
    )
    function ironRod(x, y, angle = 0) {
      return g(
        x,
        y,
        panel(-54, -10, 108, 20, graphite) +
          r(-45, -5, 84, 4, zinc[4]) +
          r(43, -8, 6, 15, steel[2]) +
          rep(3, (j) => l(-45 + 13 * j, 4, -36 + 13 * j, 1, zinc[3], 1.4)),
        angle
      )
    }
    examFigure(
      'C2022-浙江（6月）-2',
      '比较甲酸、铁、碳酸钠和乙炔的电解质属性',
      (i) => {
        if (!i)
          return (
            mid(23, '识别强电解质') +
            each(
              [
                [bottle(), 'HCOOH'],
                [ironRod(0, 0, 33), 'Fe'],
                [saltSample(), 'Na₂CO₃'],
                [gasCylinder(1, pearl), 'C₂H₂'],
              ],
              ([art, name], j) => {
                const x = 48 + 88 * j
                return g(x, 107, art, 0, j === 1 ? 0.77 : 1.16) + t(x, 183, name, ink, 15)
              }
            ) +
            desk(145) +
            note(232, '从物质类别和电离情况两方面判断')
          )
        if (i === 1)
          return (
            mid(22, '导电与电离是两个问题') +
            ironRod(77, 71) +
            arrow(36, 103, 119, 103, gray) +
            eRow(49, 102, 3, 23, 7) +
            t(235, 64, '铁靠自由电子导电', ink) +
            t(235, 95, '单质不在分类范围内', edge) +
            structure(
              81,
              164,
              [
                [-57, 0, 'H'],
                [-21, 0, 'C'],
                [21, 0, 'C'],
                [57, 0, 'H'],
              ],
              [
                [0, 1],
                [1, 2, 3],
                [2, 3],
              ]
            ) +
            t(244, 153, '乙炔是分子化合物', ink) +
            t(244, 182, '在水中不电离', edge) +
            note(231, '还要区分甲酸与碳酸钠')
          )
        return (
          mid(23, '把电离与水解分开看') +
          mid(62, 'HCOOH ⇌ HCOO⁻ + H⁺', ink, 16) +
          mid(90, '在水中部分电离', brick) +
          scene(
            16,
            111,
            328,
            80,
            mid(142, 'Na₂CO₃ → 2Na⁺ + CO₃²⁻', ink, 16) + mid(174, '溶于水时完全电离，属于强电解质', pine)
          ) +
          note(229, 'CO₃²⁻ 后续可水解，溶液显碱性')
        )
      },
      [
        [
          '先定分类范围',
          raw`电解质、非电解质都必须是化合物。铁是单质，虽能导电，仍不属于这两类。乙炔 $\ce{C2H2}$ 自身不电离，属于非电解质。`,
        ],
        [
          '辨清电离程度',
          raw`甲酸是弱酸。碳酸钠作为可溶性盐完全电离，属于强电解质。电离产生的 $\ce{CO3^2-}$ 可与水反应生成 $\ce{HCO3-}$ 和 $\ce{OH-}$，这是水解。`,
        ],
      ],
      251
    )
  }

  const rustSed = '#a55031'
  function precipitate(x, y, w, h, color = white, fluid = 'water', depth = 15) {
    return vessel(
      x,
      y,
      w,
      h,
      0.81,
      fluid,
      sediment(4, h - 3, w - 8, depth, color, color === white ? gray : edge),
      false
    )
  }
  function electrodes(x, y, w = 90, h = 55, color = 'water', extra = '') {
    return (
      vessel(x, y, w, h, 0.72, color, extra, false) +
      each([-1, 1], (side) => panel(x + side * w * 0.29 - 4, y - h - 13, 8, h - 2, graphite))
    )
  }
  function mercury(x = 0, y = 0, k = 1) {
    return g(
      x,
      y,
      p(
        'M-25 5L-22 -5L-12 -11L-2 -12L10 -9L17 -1L20 8L14 13L4 18L-13 17L-23 11Z',
        graphite[0],
        1.6,
        zinc[2]
      ) +
        f('M-20 5L-18 -5L-8 -10L3 -8L10 -4L8 3L-2 4L-10 11Z', zinc[4]) +
        r(-14, -5, 10, 5, white) +
        r(-18, 1, 6, 4, white) +
        ball(20, -16, 7, zinc) +
        ball(-24, 19, 4, zinc),
      0,
      k
    )
  }
  function silverWall(x = 0, y = 0) {
    return tube(
      x,
      y + 31,
      'water',
      65,
      29,
      0,
      p('M-11 -43V-12A11 11 0 0 0 11 -12V-42Z', 'none', 0, zinc[3]) +
        p('M-10 -42V-12A10 10 0 0 0 10 -12V-42', steel[1], 3) +
        r(-5, -41, 6, 31, white) +
        r(4, -41, 3, 25, zinc[2])
    )
  }
  function sulfurGas(x = 0, y = 0, trioxide = false, k = 1) {
    const angles = trioxide ? [-90, 30, 150] : [30.5, 149.5]
    const atoms = [[0, 0, 'S'], ...angles.map((a) => [...xy(0, 0, 39, a), 'O'])]
    return g(
      x,
      y,
      structure(
        0,
        0,
        atoms,
        angles.map((_, j) => [0, j + 1])
      ),
      0,
      k
    )
  }
  {
    examFigure(
      'C2022-湖南-11',
      '氯气、加碘盐、亚铁盐与碳酸氢盐反应的条件',
      (i) => {
        if (!i)
          return (
            mid(23, '哪几组反应与给出的离子式相符？') +
            cases(
              [
                [ball(-12, 0, 15, 'jade') + ball(12, 0, 15, 'jade'), 'Cl₂', '冷 NaOH'],
                [saltSample(), '加碘盐', '醋酸、KI 等'],
                [tube(0, 31, 'ferrous', 63, 25, 0.71), 'FeSO₄', '加 H₂O₂'],
                [bottle(), 'NaHCO₃', '少量 Ba(OH)₂'],
              ],
              39,
              89
            ) +
            note(246, '留意题设现象与少量试剂的用量')
          )
        if (i === 1)
          return (
            mid(24, '用一份少量的 Ba(OH)₂ 确定反应比例') +
            pad(180, 62, 'Ba(OH)₂', 103) +
            arrow(131, 73, 66, 107, edge) +
            arrow(180, 81, 180, 107, edge) +
            arrow(229, 73, 294, 107, edge) +
            each(
              [
                ['Ba²⁺', '成沉淀'],
                ['OH⁻', '结合 1 个 H⁺'],
                ['OH⁻', '结合 1 个 H⁺'],
              ],
              ([a, b], j) => {
                const x = 66 + 114 * j
                return pad(x, 137, a, 90, j ? blue : pine) + t(x, 168, b, edge, 13)
              }
            ) +
            mid(209, '2HCO₃⁻ + Ba²⁺ + 2OH⁻', ink, 15) +
            mid(236, '→ BaCO₃↓ + CO₃²⁻ + 2H₂O', pine, 15)
          )
        return (
          mid(23, '在题设“产生沉淀”的前提下合并两步') +
          cell(180, 58, 331, '2Fe²⁺ + H₂O₂ + 2H⁺ → 2Fe³⁺ + 2H₂O', ink, ice) +
          cell(180, 96, 331, '2Fe³⁺ + 6H₂O ⇌ 2Fe(OH)₃↓ + 6H⁺', ink, warm) +
          arrow(180, 114, 180, 138, edge) +
          precipitate(63, 211, 89, 65, rustSed) +
          t(230, 161, '2Fe²⁺ + H₂O₂ + 4H₂O', ink, 15) +
          t(230, 194, '→ 2Fe(OH)₃↓ + 4H⁺', pine, 15) +
          note(242, '酸度会影响沉淀，不能断定混合后必有沉淀')
        )
      },
      [
        [
          '让少量试剂反应完全',
          raw`过量的碳酸氢根会消耗全部氢氧根，所以 $\ce{Ba^2+}$ 与 $\ce{OH-}$ 的系数要保持 $1:2$。同时注意，检验碘酸根时用的是醋酸，应保留 $\ce{CH3COOH}$。`,
        ],
        [
          '按题给现象合并',
          raw`氯气在冷碱中歧化生成 $\ce{Cl-}$ 和 $\ce{ClO-}$。对亚铁盐一项，若按题给现象计，有氧化和水解沉淀两步。两式相加，消去 $\ce{Fe^3+}$ 并约去两侧共有的水与氢离子。对此项的取舍有分歧，宜按条件分析。`,
        ],
      ],
      264
    )
    examFigure(
      'C2022-福建-8',
      '污染物处理方法与所列反应式的双重判断',
      (i) => {
        if (!i)
          return (
            mid(23, '分别检查处理方法和反应式') +
            cases(
              [
                [mercury(), '水银', '硫黄'],
                [silverWall(), '银镜', '盐酸'],
                [
                  rep(3, (j) => p(`M${-15 + j * 14} 19q15 -11 0 -21q-11 -10 0 -23`, gray, 2)),
                  '刺激性气体',
                  '烧碱',
                ],
                [electrodes(0, 25, 55, 39), '阳极气体', '烧碱'],
              ],
              40,
              85
            ) +
            note(249, '原题要求两个判断都为“错误”')
          )
        if (i === 1)
          return (
            mid(25, '把银放到金属活动性顺序中') +
            arrow(26, 96, 335, 96, edge) +
            t(41, 125, '强', edge, 13) +
            t(322, 125, '弱', edge, 13) +
            each(['Fe', 'Sn', 'Pb', '(H)', 'Cu', 'Hg', 'Ag'], (s, j) => {
              const x = 33 + j * 49
              return cell(
                x,
                64,
                41,
                s,
                j === 3 ? blue : j === 6 ? brick : ink,
                j === 3 ? ice : j === 6 ? warm : white
              )
            }) +
            g(62, 183, silverWall(), 0, 1.18) +
            t(229, 164, 'Ag 位于氢之后', brick) +
            t(229, 194, '不能从稀盐酸中置换出 H₂', edge, 13) +
            band(243, '银镜这一项的方法与方程式均错', brick, warm)
          )
        return (
          mid(23, '再看蔗糖与浓硫酸反应的刺激性气体') +
          sulfurGas(85, 68) +
          sulfurGas(275, 95, true) +
          t(85, 140, '实际为 SO₂', pine) +
          t(275, 152, '原式写 SO₃', brick) +
          t(180, 180, '图只表示组成与构型', gray, 13) +
          pad(93, 215, '用碱吸收可行', 145, pine) +
          pad(267, 215, '反应物写错', 145, brick) +
          note(252, '按“均错误”的字面条件，不能仅凭式子错就选')
        )
      },
      [
        [
          '核对银能否置换氢',
          raw`银在金属活动性顺序中位于氢之后，不能像锌那样与稀盐酸反应放出氢气。所以用盐酸处理银镜的方法不当，所列方程式也不成立。`,
        ],
        [
          '分清两项判据',
          raw`刺激性气体是 $\ce{SO2}$，可以用碱吸收。原式把反应物写成 $\ce{SO3}$，描述的反应就不对应。公开解答的取舍有分歧，这里逐项核对“方法”和“式子”两个条件。`,
        ],
      ],
      275
    )
    function scalePot() {
      return (
        p('M14 -17H27V14H19', ink, 6) +
        p('M-22 -12L-32 -21L-32 -9L-23 3', ink, 2, steel[3]) +
        panel(-24, -21, 44, 47, steel, 5) +
        panel(-16, -27, 30, 8, zinc) +
        r(-19, -14, 34, 35, steel[4]) +
        r(-15, -12, 5, 23, white) +
        sediment(-18, 21, 31, 10, '#fff7dd', gray)
      )
    }
    examFigure(
      'C2023-北京-6',
      '制消毒液、食醋除垢、蚀刻铜板和去除汞离子的反应',
      (i) => {
        if (!i)
          return (
            cases([
              [bottle('#f4f7cb', 'azure'), '消毒液', '制 NaClO'],
              [scalePot(), '食醋除垢', 'CaCO₃'],
              [copperBoard(), '蚀刻铜板', '铁盐溶液'],
              [vessel(0, 28, 54, 52, 0.74, 'water', '', false), '废水除汞', '硫化钠'],
            ]) + note(225, '哪条离子方程式与实际所用试剂不符？')
          )
        if (i === 1)
          return (
            mid(23, '相同的水垢，酸的写法却不同') +
            each(
              [
                ['盐酸', 'H⁺', '强酸，写离子'],
                ['食醋', 'CH₃COOH', '弱酸，保留分子'],
              ],
              ([a, b, c], j) => {
                const x = 86 + 188 * j
                return solution(x, 137, b, 126, 71) + t(x, 51, a, ink, 16) + t(x, 170, c, j ? pine : edge)
              }
            ) +
            note(213, '图中只标反应物，未画出旁观离子')
          )
        return (
          mid(23, '一份碳酸钙要消耗两份乙酸') +
          each([0, 1], (j) => {
            const y = 62 + 42 * j
            return (
              pad(78, y, 'CH₃COOH', 116) +
              arrow(141, y - 5, 219, y - 5, edge) +
              pad(281, y, 'CH₃COO⁻', 116, pine)
            )
          }) +
          t(180, 132, '共提供 2 个 H⁺', brick) +
          arrow(180, 144, 180, 169, brick) +
          mid(196, 'CaCO₃ + 2H⁺ → Ca²⁺ + H₂O + CO₂↑', ink, 15) +
          note(232, '合并时消去 H⁺，式子右侧要保留两个乙酸根')
        )
      },
      [
        [
          '按酸的强弱拆写',
          raw`水垢的主要反应物 $\ce{CaCO3}$ 是难溶固体，用化学式表示。若用盐酸，可以直接写 $\ce{H+}$。食醋中的乙酸是弱酸，离子方程式里要保留分子。`,
        ],
        [
          '核对乙酸根去向',
          raw`按质子转移配平，总式为 $\ce{CaCO3 + 2CH3COOH -> Ca^2+ + 2CH3COO- + H2O + CO2 ^}$。省掉乙酸根并改写成强酸的反应，就与题给事实不符。`,
        ],
      ],
      254
    )
  }

  function carbonHeights(x, y, w = 300, h = 92) {
    // The baseline is arbitrary. Only the difference is measured.
    return (
      l(x, y, x + w * 0.38, y, edge, 2.5) +
      l(x + w * 0.62, y - h, x + w, y - h, edge, 2.5) +
      dash(x + w * 0.38, y, x + w * 0.52, y, gray) +
      dash(x + w * 0.62, y - h, x + w * 0.5, y - h, gray) +
      arrow(x + w * 0.51, y, x + w * 0.51, y - h, brick)
    )
  }
  {
    examFigure(
      'C2023-江苏-6',
      '水煤气反应的热量数据及氢元素参与的几种转化',
      (i) => {
        if (!i)
          return (
            mid(23, '水煤气法制氢的题给数据') +
            g(56, 70, saltSample(graphite)) +
            t(56, 112, 'C(s)', ink) +
            t(128, 84, '+ H₂O(g)', ink) +
            arrow(174, 78, 217, 78, edge) +
            t(282, 61, '1 mol H₂(g)', ink) +
            t(282, 96, '1 mol CO(g)', ink) +
            cell(180, 145, 216, '吸收 131.3 kJ 热量', edge, ice) +
            note(187, '再核对另三种反应中氢的去向') +
            each(['HCO₃⁻ 加氢', '电解水', 'CaH₂ 遇水'], (s, j) => pad(63 + 117 * j, 225, s, 107))
          )
        if (i === 1)
          return (
            mid(23, '吸热反应中，生成物的总焓较高') +
            carbonHeights(29, 129, 300, 63) +
            t(83, 113, 'C(s) + H₂O(g)', edge) +
            t(278, 51, 'H₂(g) + CO(g)', edge) +
            t(264, 109, 'ΔH > 0', brick, 16) +
            mid(160, 'ΔH = +131.3 kJ·mol⁻¹', brick, 15) +
            table(18, 181, 324, [
              ['电解水产生 H₂', '阴极得电子'],
              ['1 mol CaH₂ 遇足量水', '生成 2 mol H₂'],
            ])
          )
        return (
          mid(23, '碳酸氢根加氢时，碳的化合价降低') +
          chargeTransfer(69, ['H₂　0', '产物中 H　+1'], ['HCO₃⁻　+4', 'HCOO⁻　+2'], 2, 122) +
          note(193, '按原子数配平，右侧还应有一个水分子') +
          band(232, '催化加氢　HCO₃⁻ + H₂ → HCOO⁻ + H₂O', pine, fog, 14)
        )
      },
      [
        [
          '查热效应和氢的数量',
          raw`按题给反应，在生成 $1\ \mathrm{mol}$ 氢气时吸热 $131.3\ \mathrm{kJ}$，故焓变为正。电解水时，氢气在阴极产生。氢化钙遇水的反应为 $\ce{CaH2 + 2H2O -> Ca(OH)2 + 2H2 ^}$。`,
        ],
        [
          '配平加氢反应',
          raw`碳从 $+4$ 价降到 $+2$ 价，对应一分子氢气失去两个电子。左侧共三个氧原子、三个氢原子，扣去 $\ce{HCOO-}$ 后还剩一份水。图示只作化合价核算，不追踪氢原子的实际来源。`,
        ],
      ],
      254
    )
    examFigure(
      'C2023-浙江（1月）-7',
      '氯气、氧化铝、二氧化碳及亚硫酸的反应环境',
      (i) => {
        if (!i)
          return (
            mid(22, '核对原卷中四条离子方程式') +
            optionLanes(
              [
                [ball(-12, 0, 15, 'jade') + ball(12, 0, 15, 'jade'), 'Cl₂', 'NaOH 溶液'],
                [saltSample(), 'Al₂O₃', 'NaOH 溶液'],
                [co2(0, 0, 11), '过量 CO₂', '饱和 Na₂CO₃ 溶液'],
                [bottle(), 'H₂SO₃ 溶液', 'CaCl₂ 溶液'],
              ],
              56,
              43
            ) +
            note(232, '检查浓度、用量和弱电解质的写法')
          )
        if (i === 1)
          return (
            mid(24, '饱和碳酸钠溶液吸收过量 CO₂') +
            solution(80, 145, 'Na⁺　CO₃²⁻', 117, 81) +
            arrow(147, 109, 213, 109, edge) +
            co2(180, 72, 9) +
            precipitate(279, 145, 110, 81) +
            t(279, 110, 'HCO₃⁻　Na⁺', ink) +
            t(278, 176, 'NaHCO₃ 析出', pine) +
            mid(209, '2Na⁺ + CO₃²⁻ + CO₂ + H₂O', ink, 15) +
            mid(237, '→ 2NaHCO₃↓', pine, 15)
          )
        return (
          mid(24, '亚硫酸分两步电离') +
          scene(
            19,
            44,
            322,
            95,
            mid(79, 'H₂SO₃ ⇌ H⁺ + HSO₃⁻', ink, 16) + mid(116, 'HSO₃⁻ ⇌ H⁺ + SO₃²⁻', ink, 16)
          ) +
          solution(73, 232, 'Ca²⁺', 96, 67) +
          t(234, 168, '溶液显酸性', edge) +
          t(234, 200, 'SO₃²⁻ 浓度很小', brick) +
          t(234, 232, '不能直接套用沉淀式', brick)
        )
      },
      [
        [
          '检查析出的固体',
          raw`碳酸钠溶液已经饱和，再通入过量的 $\ce{CO2}$，生成的碳酸氢钠会结晶析出。$\ce{Na+}$ 也进入固体，离子方程式里不能约去。`,
        ],
        [
          '区分亚硫酸和亚硫酸盐',
          raw`亚硫酸是弱酸，不能拆写为 $\ce{2H+}$ 与 $\ce{SO3^2-}$。在题给酸性环境下，亚硫酸根浓度很小，不利于析出 $\ce{CaSO3}$。可溶性亚硫酸盐与钙盐的沉淀方程式不能照搬到这里。`,
        ],
      ],
      259
    )
  }

  function scaleSample(x, y, before, aq, s, col = pearl) {
    const rod =
      panel(-57, 12, 114, 13, steel) + rep(7, (j) => cube(-45 + j * 15, 10 - (j % 3) * 3, 0.48, col))
    return (
      vessel(x, y, 139, 108, 0.85, 'water', g(69, 74, rod), false) +
      cell(x, y - 66, 107, aq, before ? blue : plum, before ? ice : lilac) +
      t(x, y + 25, s, edge)
    )
  }
  function halogenGas(x = 0, y = 0, c = 'jade') {
    return ball(x - 13, y, 15, c) + ball(x + 13, y, 15, c)
  }
  function copperStrip() {
    return g(
      0,
      0,
      panel(-11, -26, 22, 52, copper) + r(-6, -18, 3, 31, copper[4]) + panel(-6, -22, 12, 9, steel),
      23
    )
  }
  function snowy(x, y, w, h, count = 12) {
    return rep(count, (j) =>
      ball(x + ((j * 0.618 + 0.04) % 1) * w, y + h * ((j + 0.5) / count), 2.4 + ((j * 3) % 2), pearl)
    )
  }
  {
    examFigure(
      'C2023-浙江（6月）-9',
      '碘化亚铁、次氯酸钙、铜和硫化钠的反应条件',
      (i) => {
        if (!i)
          return (
            mid(23, '区分浓度与用量，逐项查反应物') +
            optionLanes(
              [
                [halogenGas(), 'FeI₂ 与 Cl₂', '等物质的量'],
                [co2(0, 0, 11), 'Ca(ClO)₂', '足量 CO₂'],
                [copperStrip(), '铜', '稀硝酸'],
                [bottle(), 'Na₂S 溶液', '足量 SO₂'],
              ],
              60,
              48
            )
          )
        if (i === 1)
          return (
            mid(23, '先检查等物质的量的 FeI₂ 和 Cl₂') +
            pad(92, 65, '1 mol FeI₂', 122) +
            pad(269, 65, '1 mol Cl₂', 121) +
            arrow(92, 82, 92, 115, edge) +
            arrow(269, 82, 269, 115, edge) +
            pad(92, 143, '2 mol I⁻', 123, brick) +
            pad(269, 143, '得 2 mol e⁻', 122, blue) +
            arrow(158, 139, 201, 139, edge) +
            t(92, 175, '氧化为 1 mol I₂', brick) +
            t(269, 175, '恰好全部消耗', blue) +
            band(224, 'I⁻ 先被氧化，剩下的 Fe²⁺ 无须变价')
          )
        return (
          mid(22, '足量 CO₂ 与次氯酸钙溶液反应') +
          co2(41, 66, 9) +
          t(83, 72, '+', ink) +
          h2o(122, 61, 12) +
          t(165, 72, '⇌', edge, 19) +
          pad(249, 71, 'H₂CO₃', 108) +
          p('M228 86V101H96V109', edge, 1.6) +
          arrow(96, 109, 96, 125, edge) +
          arrow(310, 81, 310, 126, teal) +
          pad(96, 150, 'HCO₃⁻', 117, plum) +
          pad(266, 150, 'HClO', 117, pine) +
          t(257, 114, 'ClO⁻ 结合 H⁺', edge, 13) +
          note(189, '足量 CO₂ 下，Ca²⁺ 留在溶液中') +
          band(230, 'ClO⁻ + CO₂ + H₂O → HClO + HCO₃⁻')
        )
      },
      [
        [
          '按量核对电子',
          raw`$\ce{I-}$ 的还原性强于 $\ce{Fe^2+}$。等物质的量的 $\ce{FeI2}$ 和 $\ce{Cl2}$ 反应，碘离子给出的电子已够氯气接受，不能把二价铁也写成被氧化的产物。`,
        ],
        [
          '抓住足量二氧化碳',
          raw`碳酸能将次氯酸根转化为次氯酸。$\ce{CO2}$ 足量时，碳以碳酸氢根等形式留在水中，不应保留碳酸钙沉淀。另两项要注意铜与稀硝酸主要生成 $\ce{NO}$，以及硫化物与 $\ce{SO2}$ 之间可能发生氧化还原反应。`,
        ],
      ],
      252
    )
    function lime(x, y, slurry = true) {
      return vessel(
        x,
        y,
        130,
        92,
        0.83,
        slurry ? '#edf3e9' : 'water',
        slurry ? snowy(15, 24, 100, 50, 15) + sediment(4, 89, 122, 17, white, gray) : '',
        false
      )
    }
    examFigure(
      'C2023-重庆-2',
      '二氧化氮遇水、石灰乳吸氯及两种金属的反应',
      (i) => {
        if (!i)
          return (
            cases([
              [vessel(0, 27, 50, 53, 0.69, 'water', '', false), 'NO₂', '通入水中'],
              [halogenGas(), 'Cl₂', '通入石灰乳'],
              [g(0, 0, panel(-13, -24, 26, 48, pearl), 16), 'Al', 'NaOH 溶液'],
              [g(0, 0, panel(-14, -21, 28, 42, graphite), -17), 'Pb', 'Fe₂(SO₄)₃'],
            ]) + note(228, '哪条方程式所写的粒子与实际条件不符？')
          )
        if (i === 1)
          return (
            mid(24, '同是氢氧化钙和水，分散情况不同') +
            each([false, true], (slurry, j) => {
              const x = 87 + 186 * j
              return (
                lime(x, 162, slurry) +
                t(x, 52, slurry ? '石灰乳' : '澄清石灰水', ink, 15) +
                t(x, 194, slurry ? '含未溶解的固体' : '只取澄清溶液', edge) +
                cell(
                  x,
                  230,
                  149,
                  slurry ? '保留 Ca(OH)₂' : '拆成 Ca²⁺ 和 OH⁻',
                  slurry ? brick : pine,
                  slurry ? warm : fog,
                  14
                )
              )
            })
          )
        return (
          mid(23, '石灰乳中未溶解的固体也会参加反应') +
          lime(82, 161) +
          halogenGas(83, 49) +
          arrow(157, 119, 201, 119, edge) +
          vessel(276, 161, 122, 92, 0.83, 'water', '', false) +
          t(276, 115, 'Ca²⁺', ink, 15) +
          t(276, 143, 'Cl⁻　ClO⁻', ink, 15) +
          mid(202, 'Cl₂ + Ca(OH)₂', ink, 16) +
          mid(236, '→ Ca²⁺ + Cl⁻ + ClO⁻ + H₂O', pine, 16)
        )
      },
      [
        [
          '先认清物态',
          raw`澄清石灰水中的氢氧化钙已经溶解，应拆写。石灰乳还含有悬浮的固体颗粒，方程式中作为反应物的氢氧化钙要用化学式表示。`,
        ],
        [
          '让钙的去向可见',
          raw`反应消耗氢氧根，固体能继续溶解。写总的离子方程式时，反应物保留 $\ce{Ca(OH)2}$，右侧写出 $\ce{Ca^2+}$。只写 $\ce{OH-}$ 会遗漏这一变化。图中只追踪参加反应的部分。`,
        ],
      ],
      258
    )
    examFigure(
      'C2024-北京-5',
      '海水提溴、含铬废水、钡离子和水垢四个反应情境',
      (i) => {
        if (!i)
          return (
            cases([
              [vessel(0, 27, 54, 49, 0.73, 'water', bubbles(21, 37, 4), false), '海水提溴', '氧化 Br⁻'],
              [bottle('#eda13b'), '处理废水', '含 Cr₂O₇²⁻'],
              [bottle(), '溶液中除钡', 'Ba²⁺'],
              [saltSample(), '处理水垢', '含 CaSO₄'],
            ]) + note(225, '找出与所给事实不相符的方程式')
          )
        if (i === 1)
          return (
            mid(23, '先对照两条生成难溶盐的反应') +
            each(
              [
                ['Ba²⁺', '起始已在溶液中'],
                ['CaSO₄', '起始在水垢中'],
              ],
              ([s, cap], j) => {
                const x = 88 + 184 * j
                return (
                  (j ? precipitate(x, 152, 126, 98) : solution(x, 152, s, 126, 98)) +
                  (j ? t(x, 112, 'CaSO₄ 固体', ink) : '') +
                  t(x, 185, cap, edge)
                )
              }
            ) +
            note(229, '区别在于，能否直接把金属离子写作反应物')
          )
        return (
          mid(22, '用碳酸根把水垢中的硫酸钙转化为碳酸钙') +
          scaleSample(85, 163, true, 'CO₃²⁻(aq)', 'CaSO₄(s)') +
          arrow(158, 114, 202, 114, edge) +
          scaleSample(275, 163, false, 'SO₄²⁻(aq)', 'CaCO₃(s)') +
          band(237, 'CaSO₄(s) + CO₃²⁻ → CaCO₃(s) + SO₄²⁻')
        )
      },
      [
        [
          '确定反应起点',
          raw`溶液中的 $\ce{Ba^2+}$ 与 $\ce{SO4^2-}$ 形成硫酸钡沉淀时，左侧可直接写钡离子。水垢中的钙原来在固体硫酸钙中，不能简单写成游离的钙离子。`,
        ],
        [
          '核对固体转化',
          raw`碳酸根进入固体，硫酸根进入溶液。若只写 $\ce{Ca^2+ + CO3^2- -> CaCO3 v}$，既看不到水垢中硫酸钙的消耗，也看不到硫酸根的去向。`,
        ],
      ],
      258
    )
  }

  {
    // A cut through a small limestone cavity. Drop, dissolved material and
    // precipitate are separated vertically to make the cycle legible.
    function cavern(x, y) {
      return g(
        x,
        y,
        chip(-77, -56, 154, 111, '#274659', 6) +
          f('M-74 -52H74V-28H28V-20H17V-11H9V-2H3V7H-4V-5H-10V-15H-19V-36H-44V-31H-74Z', '#b59776') +
          f('M-73 -51H73V-38H15V-35H7V-20H1V-11H-6V-29H-14V-42H-73Z', '#dabc95') +
          rep(5, (j) => r(-67 + 27 * j, -48 + (j % 2) * 5, 18, 4, '#f8e5b2')) +
          p('M-1 13L-6 21L-5 25H3L5 21Z', ice, 1.2, sea) +
          r(-3, 20, 2, 3, white) +
          f('M-74 49V41H-29V37H-18V34H-7V30H9V34H20V39H62V42H74V50Z', '#d3bf8e') +
          r(-9, 32, 18, 3, white) +
          r(-46, 45, 92, 3, '#f1d5ac') +
          rep(3, (j) => r(34 + j * 9, 10 - j * 12, 5, 3, ice))
      )
    }
    examFigure(
      'C2024-安徽-4',
      '自然界中的三步物质循环与和水直接反应的限制',
      (i) => {
        if (!i)
          return (
            mid(22, '三步应首尾相接，第一步还有附加条件') +
            pad(61, 72, '甲', 63) +
            pad(295, 72, '乙', 63) +
            pad(180, 181, '丙', 68) +
            arrow(103, 67, 250, 67, edge) +
            arrow(297, 92, 222, 163, edge) +
            arrow(138, 163, 59, 94, edge) +
            t(177, 56, '直接与水反应', edge, 13) +
            h2o(179, 105, 14) +
            note(221, '从氯气、二氧化硫、氧化铁和二氧化碳中找甲')
          )
        if (i === 1)
          return (
            mid(22, '甲只与水反应时，能否得到指定的乙？') +
            each(
              [
                ['Cl₂', '缺少钠元素', 'NaClO'],
                ['SO₂', '硫需被氧化', 'H₂SO₄'],
                ['Fe₂O₃', '不能直接反应', 'Fe(OH)₃'],
                ['CO₂', '溶于水可生成', 'H₂CO₃'],
              ],
              ([a, b, c], j) => {
                const y = 65 + j * 41,
                  col = j === 3 ? pine : brick
                return pad(62, y, a, 84) + t(178, y, b, col, 13) + pad(296, y, c, 95, col)
              }
            ) +
            note(226, '逐行核对元素来源、化合价和反应条件')
          )
        return (
          mid(23, '石灰岩洞中的碳循环') +
          cavern(91, 101) +
          t(260, 57, 'CO₂ 溶于水', ink) +
          arrow(261, 69, 261, 96, edge) +
          t(261, 123, 'H₂CO₃ 溶蚀石灰岩', ink) +
          arrow(261, 135, 261, 158, edge) +
          t(261, 181, '形成 Ca(HCO₃)₂', ink) +
          t(91, 185, 'CO₂ 逸出，析出固体', pine, 13) +
          band(226, 'Ca(HCO₃)₂ → CaCO₃↓ + CO₂↑ + H₂O')
        )
      },
      [
        [
          '先检查直接反应',
          raw`氯气与水反应没有钠元素来源。二氧化硫直接与水反应不能得到硫酸，氧化铁也不能直接与水化合生成氢氧化铁。二氧化碳与水能发生 $\ce{CO2 + H2O <=> H2CO3}$。`,
        ],
        [
          '用自然现象走完循环',
          raw`含碳酸的水能溶蚀石灰岩，发生 $\ce{CaCO3 + H2CO3 -> Ca(HCO3)2}$。洞中水滴逸出二氧化碳时，碳酸钙会析出。由此可从碳酸氢钙回到二氧化碳。`,
        ],
      ],
      248
    )
  }
  function tablet(x = 0, y = 0) {
    return g(
      x,
      y,
      panel(-29, -23, 58, 48, steel) +
        rep(
          4,
          (j) =>
            ball(-13 + (j % 2) * 26, -10 + Math.floor(j / 2) * 22, 10, pearl) +
            l(
              -18 + (j % 2) * 26,
              -14 + Math.floor(j / 2) * 22,
              -8 + (j % 2) * 26,
              -6 + Math.floor(j / 2) * 22,
              gray,
              1.4
            )
        ),
      10
    )
  }
  {
    examFigure(
      'C2024-广西-6',
      '处理水垢、净水、抗酸药和碘酸根检验的反应式',
      (i) => {
        if (!i)
          return (
            cases([
              [saltSample(), '处理水垢', 'Na₂CO₃'],
              [crystalGroup(), '明矾净水', 'Al³⁺'],
              [tablet(), '抗酸药', 'Mg(OH)₂'],
              [bottle(), '检验 IO₃⁻', '酸化的 KI 等'],
            ]) + note(226, '哪条离子方程式能准确表示对应反应？')
          )
        if (i === 1)
          return (
            mid(22, '分别核对粒子形态和配平') +
            each(
              [
                [
                  g(0, 0, vessel(0, 28, 61, 56, 0.85, 'water', snowy(12, 17, 39, 27, 12), false)),
                  '明矾净水',
                  '水解形成 Al(OH)₃ 胶体',
                ],
                [tablet(), 'Mg(OH)₂ 难溶', '与酸反应时需写化学式'],
                [saltSample(), '检验 IO₃⁻', 'IO₃⁻ 与 I⁻ 的系数比为 1∶5'],
              ],
              ([pic, s, cap], j) => {
                const y = 67 + j * 65
                return g(55, y, pic, 0, 0.88) + t(210, y - 6, s, pine) + t(210, y + 19, cap, edge, 14)
              }
            )
          )
        return (
          mid(22, '水垢中硫酸钙的溶解平衡') +
          pad(73, 66, 'CaSO₄(s)', 101) +
          t(150, 68, '⇌', edge, 17) +
          pad(240, 66, 'Ca²⁺ + SO₄²⁻', 140) +
          p('M204 82V96H148', teal, 1.6) +
          arrow(148, 96, 148, 126, teal) +
          pad(90, 156, 'CO₃²⁻ + Ca²⁺', 143, blue) +
          arrow(168, 151, 217, 151, edge) +
          pad(279, 156, 'CaCO₃(s)', 111, pine) +
          note(195, '碳酸根消耗钙离子，促进硫酸钙继续溶解') +
          band(233, 'CaSO₄(s) + CO₃²⁻ ⇌ CaCO₃(s) + SO₄²⁻')
        )
      },
      [
        [
          '逐项排除常见错误',
          raw`明矾净水利用的是水解形成的胶体，不能直接写成沉淀析出。氢氧化镁难溶，不能拆成离子。检验碘酸根时应配成 $\ce{IO3- + 5I- + 6H+ -> 3I2 + 3H2O}$。`,
        ],
        [
          '追踪溶出的钙离子',
          raw`硫酸钙溶出的钙离子与碳酸根形成更难溶的碳酸钙，促进硫酸钙继续溶解。增大碳酸根浓度有利于总平衡向右移动。两个固体都保留化学式。`,
        ],
      ],
      255
    )
  }

  const sulfur = ['#815031', '#a97430', '#ce9c2a', '#f5cd48', '#ffe981', '#fff7c8']
  const greenSalt = ['#1b4639', '#3c765a', '#6ca77c', '#a6d39f', '#d5efca', '#f9fff4']
  const amber = ['#492c28', '#65362a', '#934925', '#b5773b', '#f5bb69', '#fce38b']
  function soap() {
    return g(
      0,
      0,
      panel(-27, -6, 54, 27, 'rose', 6) +
        r(-19, 0, 28, 4, '#ffdfda') +
        each(
          [
            [-18, -11, 8],
            [6, -19, 11],
            [21, -10, 6],
            [17, -24, 5],
          ],
          ([x, y, n]) => o(x, y, n, clear, sea, 1.5) + r(x - n * 0.45, y - n * 0.44, n * 0.55, n * 0.3, white)
        ),
      16
    )
  }
  function redMetal() {
    return g(
      0,
      0,
      panel(-13, -26, 25, 52, graphite) +
        r(-9, -22, 5, 34, steel[4]) +
        rep(9, (j) => ball(-7 + 8 * (j % 3), -16 + 4 * j, 4 + (j % 2), ore)),
      19
    )
  }
  function h2s(x, y, k = 1) {
    return g(
      x,
      y,
      each([-46.1, 46.1], (a) => ball(...xy(0, 0, 23, a + 90), 10, pearl)) + ball(0, 0, 15, 'ochre'),
      0,
      k
    )
  }
  function hydrogenSulfide(x, y) {
    return structure(
      x,
      y,
      [
        [0, -9, 'S'],
        [-29, 19, 'H'],
        [29, 19, 'H'],
      ],
      [
        [0, 1],
        [0, 2],
      ]
    )
  }
  function oxidant(x, y, txt = 'O₂') {
    return g(x, y, halogenGas(0, 0, 'rose') + label(0, 5, txt, ink))
  }
  {
    function glow() {
      return tile(
        -23,
        -31,
        [
          '......c....',
          '.....cc....',
          '....coc....',
          '..c.cocc...',
          '..cccooc.c.',
          '.ccooooccc.',
          '.cooyoooco.',
          'cooyyyoooo.',
          'coyyyyyooc.',
          'ooywywyyooc',
          'coywwwwyooc',
          'ccoywwyyooc',
          '.cooyyyooc.',
          '..ccooocc..',
          '....ccc....',
        ],
        { c: '#c15a32', o: '#ee8c3e', y: '#f6cf57', w: '#fff3be' },
        4
      )
    }
    examFigure(
      'C2024-浙江（1月）-10',
      '燃烧、水解、空气中氧化及油脂皂化的反应条件',
      (i) => {
        if (!i)
          return (
            cases([
              [glow(), '燃烧', '气体生成'],
              [bottle(), 'TiCl₄', '水解'],
              [tube(0, 32, 'water', 65, 25, 0.59), 'Na₂S 溶液', '暴露在空气中'],
              [soap(), '油脂皂化', '碱性条件'],
            ]) + note(223, '哪条方程式不符合对应反应？')
          )
        if (i === 1)
          return (
            mid(24, '硫化钠溶液本身显什么性？') +
            mid(66, 'Na₂S → 2Na⁺ + S²⁻', ink, 16) +
            arrow(245, 85, 245, 112, teal) +
            t(171, 104, '水解', edge) +
            cell(180, 140, 301, 'S²⁻ + H₂O ⇌ HS⁻ + OH⁻', blue, ice, 16) +
            band(189, '存在水解平衡，溶液显碱性') +
            note(228, '不能把大量 H⁺ 写在反应物一侧')
          )
        return (
          mid(23, '按题中硫单质这一产物配平') +
          pad(69, 67, '2S²⁻', 92) +
          arrow(128, 62, 218, 62, brick) +
          t(176, 50, '失 4e⁻', brick, 13) +
          t(281, 68, '2S', ink, 15) +
          g(312, 57, grains(5, sulfur), 0, 0.6) +
          oxidant(69, 125) +
          arrow(128, 125, 218, 125, blue) +
          t(176, 112, '得 4e⁻', blue, 13) +
          pad(289, 130, '4OH⁻', 102, blue) +
          note(183, '氧气在碱性介质中得电子，左侧还要补水') +
          band(229, '2S²⁻ + O₂ + 2H₂O → 2S↓ + 4OH⁻')
        )
      },
      [
        [
          '先找酸碱环境',
          raw`硫化钠是可溶性盐。硫离子与水反应生成硫氢根和氢氧根，溶液显碱性。即便题给式子满足原子和电荷守恒，也要检查它写的反应介质是否成立。`,
        ],
        [
          '在碱性条件下配平',
          raw`若按题给产物配成硫单质，两个硫离子一共失去四个电子。氧气的还原可写成 $\ce{O2 + 2H2O + 4e- -> 4OH-}$。把得失电子两部分相加即可。`,
        ],
      ],
      252
    )
    function amberBottle() {
      return g(
        0,
        0,
        panel(-18, -11, 36, 41, amber) +
          panel(-10, -22, 20, 14, amber) +
          panel(-13, -29, 26, 10, graphite) +
          r(-11, -6, 5, 25, amber[4]) +
          r(-16, 6, 32, 11, ivory) +
          r(-8, 10, 16, 3, steel[1])
      )
    }
    examFigure(
      'C2024-浙江（6月）-2',
      '四种化合物的性质与应用是否对应',
      (i) => {
        if (!i)
          return (
            mid(25, '逐行核查题给说法的化学依据') +
            optionLanes(
              [
                [tablet(), 'Al(OH)₃', '胃酸'],
                [saltSample(paleYellow), 'Na₂O₂', '供氧'],
                [saltSample(graphite), 'FeO', '氧化'],
                [amberBottle(), 'HNO₃', '避光保存'],
              ],
              62,
              49
            )
          )
        if (i === 1)
          return (
            mid(24, '“两性”包含哪两种反应能力？') +
            precipitate(180, 127, 108, 75, white) +
            t(180, 96, 'Al(OH)₃', ink) +
            arrow(122, 112, 65, 161, edge) +
            arrow(238, 112, 295, 161, edge) +
            t(64, 92, '遇强酸', brick) +
            t(294, 92, '遇强碱', blue) +
            pad(78, 194, 'Al³⁺', 121, brick) +
            pad(278, 194, '[Al(OH)₄]⁻', 127, blue) +
            note(239, '两种条件下都能反应')
          )
        return (
          mid(22, '用反应计量说明它与酸反应的能力') +
          pad(68, 103, 'Al(OH)₃', 103) +
          p('M143 52H134V142H143M121 98H134', edge, 1.5) +
          each([0, 1, 2], (j) => {
            const y = 58 + 44 * j
            return (
              cell(179, y, 53, 'H⁺', brick, warm) + arrow(216, y - 5, 257, y - 5, edge) + h2o(297, y - 13, 12)
            )
          }) +
          mid(188, 'Al(OH)₃ + 3H⁺ → Al³⁺ + 3H₂O', ink, 16) +
          band(235, '每 1 mol Al(OH)₃ 能消耗 3 mol H⁺')
        )
      },
      [
        [
          '按条件理解两性',
          raw`氢氧化铝既能和强酸反应，也能和强碱反应。胃酸含有盐酸，氢氧化铝的两性与其中和酸的能力并不矛盾。`,
        ],
        [
          '核对氢离子消耗量',
          raw`氢氧化铝难溶，反应物应写 $\ce{Al(OH)3}$。一个化学式单位中的三个羟基可结合三个氢离子生成水。题中据“两性”否定其中和胃酸的能力，推断有误。`,
        ],
      ],
      257
    )
    examFigure(
      'C2024-浙江（6月）-8',
      '硫化氢、亚硫酸、氯气和蚀刻铜板的离子式',
      (i) => {
        if (!i)
          return (
            mid(24, '把原式与实际的反应物逐项对应') +
            optionLanes(
              [
                [bottle('cu'), 'CuSO₄ 溶液', 'H₂S 气体'],
                [bottle(), 'H₂SO₃ 溶液', 'Ba(NO₃)₂ 溶液'],
                [halogenGas(), '少量 Cl₂', 'NaHCO₃ 溶液'],
                [copperBoard(), '覆铜板', 'FeCl₃ 溶液'],
              ],
              62,
              49
            )
          )
        if (i === 1)
          return (
            mid(22, '先找三处容易写错的粒子') +
            each(
              [
                [h2s(0, -6), '硫化氢的水溶液呈弱酸性', '保留 H₂S，不能写 S²⁻'],
                [bottle(), '酸性环境中有 NO₃⁻', '不能忽略对亚硫酸的氧化'],
                [halogenGas(), 'HClO 的酸性弱于 H₂CO₃', '应保留 HClO，不能写 ClO⁻'],
              ],
              ([pic, a, b], j) => {
                const y = 67 + 66 * j
                return g(55, y, pic) + t(222, y - 5, a, ink) + t(222, y + 19, b, brick)
              }
            )
          )
        return (
          mid(23, '蚀刻铜板时，铜原子把电子给谁？') +
          g(60, 102, copperBoard(), 0, 1.24) +
          t(60, 172, 'Cu → Cu²⁺', brick) +
          each([0, 1], (j) => {
            const y = 64 + 73 * j
            return arrow(111, y, 205, y, brick) + electron(155, y, 8) + t(275, y + 5, 'Fe³⁺ → Fe²⁺', blue, 15)
          }) +
          note(199, '两个三价铁离子各接受一个电子') +
          band(241, 'Cu + 2Fe³⁺ → Cu²⁺ + 2Fe²⁺')
        )
      },
      [
        [
          '看实际存在的粒子',
          raw`通入的 $\ce{H2S}$ 不能拆写。亚硫酸与硝酸钡混合时要考虑酸性环境下硝酸根的氧化性。少量氯气和碳酸氢钠溶液反应，生成的次氯酸不足以将碳酸氢根转化为碳酸，应保留 $\ce{HClO}$。`,
        ],
        [
          '用电子数确定系数',
          raw`一个铜原子变成 $\ce{Cu^2+}$，失去两个电子。一个 $\ce{Fe^3+}$ 变成 $\ce{Fe^2+}$ 只接受一个电子，所以要配两个 $\ce{Fe^3+}$。反应前后的总电荷数都为 $+6$。`,
        ],
      ],
      264
    )
  }

  function glassPane(x = 0, y = 0, k = 1) {
    return g(
      x,
      y,
      panel(-27, -27, 53, 55, steel) +
        r(-22, -22, 43, 44, '#a3d5db') +
        p('M-19 -6L-7 -18M9 17L18 8', white, 2) +
        rep(6, (j) => g(0, 0, p('M0 0V-17M-4 -12L0 -7L4 -12', steel[1], 1.7), j * 60)) +
        ball(0, 0, 3, pearl),
      0,
      k
    )
  }
  function extinguisher() {
    return (
      panel(-13, -15, 31, 43, 'clay') +
      panel(-5, -24, 14, 11, steel) +
      panel(-11, -30, 27, 7, graphite) +
      r(-11, 0, 27, 13, ivory) +
      p('M-9 -25H-19V6', ink, 4) +
      panel(-25, 6, 13, 16, graphite) +
      r(-6, 3, 16, 3, brick)
    )
  }
  {
    examFigure(
      'C2024-贵州-7',
      '雕刻玻璃、处理含铬废水、灭火与电解食盐水的反应',
      (i) => {
        if (!i)
          return (
            cases([
              [glassPane(), '玻璃雕刻', '氢氟酸'],
              [crystalGroup(greenSalt), '处理废水', '绿矾'],
              [extinguisher(), '泡沫灭火器', '铝盐等'],
              [electrodes(0, 26, 57, 42), '氯碱工业', '食盐水'],
            ]) + note(226, '哪项离子方程式的书写有误？')
          )
        if (i === 1)
          return (
            mid(23, '氢氟酸在水中只能部分电离') +
            cell(180, 66, 240, 'HF ⇌ H⁺ + F⁻', ink, ice, 17) +
            each([0, 1, 2, 3], (j) => {
              const x = 52 + j * 85
              return (
                l(x - 17, 128, x + 17, 128, edge, 3) +
                atom(x - 17, 128, 'H', pearl, 12) +
                atom(x + 15, 128, 'F', 'jade', 15)
              )
            }) +
            mid(174, '方程式中应写 4HF', pine, 15) +
            note(218, '分子数只示意反应计量关系，并非电离程度')
          )
        return (
          mid(23, '按题给产物核对原子的去向') +
          pad(75, 65, 'SiO₂', 77) +
          pad(168, 65, '4HF', 75) +
          pad(292, 65, '产物', 93, pine) +
          each(
            [
              ['Si', '4F', 'SiF₄↑'],
              ['2O', '4H', '2H₂O'],
            ],
            ([a, b, c], j) => {
              const y = 109 + 48 * j
              return (
                cell(75, y, 63, a, edge, white) +
                t(122, y, '+', edge) +
                cell(168, y, 59, b, edge, white) +
                arrow(207, y - 5, 241, y - 5, edge) +
                pad(292, y, c, 93, pine)
              )
            }
          ) +
          band(216, 'SiO₂ + 4HF → SiF₄↑ + 2H₂O')
        )
      },
      [
        [
          '辨别强酸和弱酸',
          raw`氢氟酸是弱酸。书写离子方程式时应保留 $\ce{HF}$，不能用 $\ce{H+}$ 与 $\ce{F-}$ 完全代替。即使反应物和产物的原子总数相等，拆写也可能有误。`,
        ],
        [
          '按题给产物配平',
          raw`按题给的四氟化硅和水，一份二氧化硅中的硅原子需要四个氟原子，两个氧原子与四个氢原子组成两份水。所以氟化氢的系数为 $4$。图中分行只表示原子数。`,
        ],
      ],
      239
    )
    examFigure(
      'C2025-北京-6',
      '除铁锈、乙炔除杂、钠与乙醇及二氧化氮与水的反应',
      (i) => {
        if (!i)
          return (
            mid(22, '核对四组物质的实际反应形式') +
            optionLanes(
              [
                [redMetal(), '铁锈', '盐酸'],
                [bottle('cu'), 'CuSO₄ 溶液', '乙炔中的 H₂S'],
                [bottle(), '乙醇', '金属钠'],
                [vessel(0, 25, 52, 46, 0.65, 'water', '', false), '水', 'NO₂'],
              ],
              59,
              48
            )
          )
        if (i === 1)
          return (
            mid(23, '乙炔中作为杂质的硫来自什么粒子？') +
            structure(
              102,
              83,
              [
                [-58, 0, 'H'],
                [-21, 0, 'C'],
                [21, 0, 'C'],
                [58, 0, 'H'],
              ],
              [
                [0, 1],
                [1, 2, 3],
                [2, 3],
              ]
            ) +
            hydrogenSulfide(274, 77) +
            t(103, 137, '乙炔', edge) +
            t(274, 137, '硫化氢', pine) +
            mid(179, 'H₂S ⇌ H⁺ + HS⁻', ink, 15) +
            note(220, 'H₂S 是弱酸，不能直接写成 S²⁻ 与 H⁺')
          )
        return (
          mid(22, '硫化铜沉淀形成后，还要核对氢的去向') +
          solution(74, 145, 'Cu²⁺', 109, 75, 'cu') +
          arrow(137, 108, 222, 108, edge) +
          t(180, 90, 'H₂S', ink, 15) +
          precipitate(285, 145, 110, 75, '#252d30') +
          t(286, 108, '2H⁺', brick, 15) +
          t(284, 172, 'CuS 黑色沉淀', edge) +
          t(75, 172, '硫酸铜溶液', edge) +
          band(221, 'Cu²⁺ + H₂S → CuS↓ + 2H⁺')
        )
      },
      [
        [
          '从气体找到硫的来源',
          raw`除去的是乙炔中的硫化氢气体。硫化氢溶于水只部分电离，写反应物时应保留 $\ce{H2S}$。若直接写 $\ce{S^2-}$，就把原题的杂质当成了可溶性硫化物。`,
        ],
        [
          '补回两个氢离子',
          raw`一个硫化氢分子提供一个硫原子，进入硫化铜沉淀。另有两个氢原子，对应溶液中的两个氢离子。总电荷数前后都为 $+2$。图中只显示参与这一转化的粒子。`,
        ],
      ],
      244
    )
  }

  function tubePair(x, y, from, to, evidence = '') {
    return (
      tube(x - 29, y, from, 67, 24, 0.76) +
      arrow(x - 13, y - 27, x + 13, y - 27, edge, 1.7, 6) +
      tube(x + 29, y, to, 67, 24, 0.76, evidence)
    )
  }
  const tubeBottom = (color, h = 15) =>
    p('M-9 -' + h + 'V-13A9 9 0 0 0 9 -13V-' + h + 'Z', 'none', 0, color) +
    sediment(-9, -10, 18, h - 7, color, gray)
  function sulfurCloud() {
    return rep(13, (j) => ball(-7 + ((j * 0.618) % 1) * 14, -9 - j * 3, 2 + (j % 2), paleYellow))
  }
  function phenoxy(x, y, proton = false) {
    return (
      inkBonds.ring(x, y, 31, [0, 2, 4]) +
      l(x, y - 31, x, y - 54, edge, 2) +
      t(x, y - 57, proton ? 'OH' : 'O⁻', proton ? pine : plum, 16)
    )
  }
  {
    examFigure(
      'C2025-四川-7',
      '铜配合物、锌盐、硫化物与铬酸盐的四种题给现象',
      (i) => {
        if (!i)
          return (
            mid(22, '核对方程式能否解释题给现象') +
            each(
              [
                ['#4c9c74', 'cu', '', '稀释 CuCl₂'],
                ['water', 'water', tubeBottom(white, 22), 'ZnCl₂ 遇 H₂S'],
                ['water', '#fbf7d4', sulfurCloud(), 'H₂SO₃ 遇 Na₂S'],
                ['#f5df43', '#ee9235', '', '铬酸钾酸化'],
              ],
              ([a, b, c, n], j) => {
                const x = 89 + (j % 2) * 182,
                  y = 108 + 112 * Math.floor(j / 2)
                return tubePair(x, y, a, b, c) + t(x, y + 23, n, edge)
              }
            )
          )
        if (i === 1)
          return (
            mid(23, '浅黄色浑浊来自析出的单质硫') +
            each(
              [
                ['S²⁻', '−2', '失 2e⁻'],
                ['S²⁻', '−2', '失 2e⁻'],
                ['H₂SO₃', '+4', '得 4e⁻'],
              ],
              ([s, v, n], j) => {
                const x = 68 + j * 112,
                  c = j === 2 ? blue : brick
                return (
                  pad(x, 59, s, 89) +
                  t(x, 89, 'S 为 ' + v + ' 价', c, 13) +
                  arrow(x, 103, x, 155, c) +
                  cell(x, 133, 83, n, c, j === 2 ? ice : warm, 13) +
                  atom(x, 180, 'S', sulfur)
                )
              }
            ) +
            band(235, '硫元素的化合价都变为 0，得失电子数相等', pine, fog, 13)
          )
        return (
          mid(23, '配平后还要查弱酸的写法') +
          mid(63, 'H₂SO₃ ⇌ H⁺ + HSO₃⁻', ink, 16) +
          mid(100, 'HSO₃⁻ ⇌ H⁺ + SO₃²⁻', ink, 16) +
          cell(180, 146, 310, '把 H₂SO₃ 完全拆成 2H⁺ 和 SO₃²⁻', brick, warm) +
          mid(181, '与分步、部分电离的事实不符', brick) +
          note(227, '2∶1 只表示发生变价的两种硫原子数之比')
        )
      },
      [
        [
          '追踪归中的硫',
          raw`硫化物中硫由 $-2$ 价升到 $0$ 价，亚硫酸中被还原的硫由 $+4$ 价降到 $0$ 价。两个低价硫原子一共失去四个电子，恰好由一个高价硫原子接受。`,
        ],
        [
          '确定弱酸的形式',
          raw`正式的离子方程式不能将亚硫酸直接拆成氢离子和亚硫酸根。只用得失电子核对，原式看似守恒，却会漏掉这种错误。亚硫酸还可以提供反应所需的质子。`,
        ],
      ],
      263
    )
    examFigure(
      'C2025-天津-5',
      '氯化铵受热、二氧化硅遇盐酸、氯气遇碱和亚铁盐遇稀硝酸',
      (i) => {
        if (!i)
          return (
            mid(23, '同时检查反应能否发生和能否达到目的') +
            optionLanes(
              [
                [saltSample(), 'NH₄Cl 受热', '获得氨气'],
                [crystalGroup(), 'SiO₂', '盐酸'],
                [halogenGas(), '常温下的 Cl₂', 'NaOH 溶液'],
                [tube(0, 31, 'ferrous', 65, 24, 0.66), 'FeCl₂ 溶液', '稀硝酸'],
              ],
              57,
              49
            )
          )
        if (i === 1)
          return (
            mid(24, '分解后得到的两种气体会重新化合') +
            cell(180, 65, 141, 'NH₄Cl 固体', ink, white) +
            arrow(135, 80, 86, 121, brick) +
            arrow(225, 80, 274, 121, brick) +
            t(180, 111, '受热分解', brick) +
            pad(79, 151, 'NH₃', 103) +
            pad(281, 151, 'HCl', 103) +
            arrow(98, 165, 142, 201, blue) +
            arrow(262, 165, 218, 201, blue) +
            t(181, 184, '冷却', blue) +
            g(57, 214, grains()) +
            pad(180, 227, 'NH₄Cl 固体', 142, blue)
          )
        return (
          mid(24, '常温下氯气与氢氧化钠溶液反应') +
          pair(180, 69, 'Cl', 'jade') +
          t(114, 75, '0 价', edge) +
          arrow(142, 89, 88, 126, blue) +
          arrow(218, 89, 272, 126, brick) +
          pad(86, 154, 'NaCl', 119, blue) +
          pad(274, 154, 'NaClO', 119, brick) +
          t(86, 190, '氯为 −1 价', blue) +
          t(274, 190, '氯为 +1 价', brick) +
          band(234, 'Cl₂ + 2NaOH → NaCl + NaClO + H₂O')
        )
      },
      [
        [
          '分解不等于制得纯气体',
          raw`氯化铵受热放出氨气和氯化氢，两种气体冷却后容易重新生成固体氯化铵。单靠这一步不能达到收集纯净氨气的目的。`,
        ],
        [
          '看氯的两种去向',
          raw`按常温稀碱条件，氯气歧化，生成的氯化钠和次氯酸钠物质的量相等。另两项中，盐酸不能这样使二氧化硅反应，稀硝酸氧化亚铁离子时通常按生成 $\ce{NO}$ 配平。`,
        ],
      ],
      256
    )
    examFigure(
      'C2025-山东-5',
      '少量二氧化硫、过氧化钠、二氧化锰与铜粉的反应条件',
      (i) => {
        if (!i)
          return (
            mid(23, '哪个离子方程式与试剂、用量相符？') +
            cases(
              [
                [vessel(0, 26, 56, 51, 0.67, 'water', '', false), '少量 SO₂', 'NaOH 溶液'],
                [saltSample(paleYellow), 'Na₂O₂', '水'],
                [saltSample(graphite), 'MnO₂', '浓盐酸'],
                [saltSample(copper), '少量铜粉', '稀硝酸'],
              ],
              40,
              90
            )
          )
        if (i === 1)
          return (
            mid(23, '少量 SO₂ 进入过量碱溶液') +
            pad(57, 77, 'SO₂', 76) +
            arrow(108, 72, 152, 72, edge) +
            pad(211, 77, 'HSO₃⁻', 100) +
            t(130, 56, '+ OH⁻', edge, 13) +
            arrow(211, 93, 211, 148, teal) +
            t(277, 124, '再与 OH⁻', pine) +
            cell(211, 177, 174, 'SO₃²⁻ + H₂O', pine, fog, 16) +
            note(221, '有足量 OH⁻，反应不会停在 HSO₃⁻')
          )
        return (
          mid(23, '核对锰与氯的价态变化') +
          chargeTransfer(67, ['2Cl⁻　−1', 'Cl₂　0'], ['MnO₂　+4', 'Mn²⁺　+2']) +
          note(190, '两个氧原子进入水，需配四个氢离子') +
          band(231, '两侧电荷数　左 4 − 2 = +2　右 +2')
        )
      },
      [
        [
          '先看反应物的量',
          raw`少量二氧化硫被过量碱吸收，应生成亚硫酸根。再检查过氧化钠与水的反应，原式左右两侧氧原子数不相等。稀硝酸溶铜生成的硝酸铜是可溶性盐，须拆写。`,
        ],
        [
          '核对电子和电荷',
          raw`二氧化锰中锰为 $+4$ 价，降到 $+2$ 价需要两个电子。两个氯离子被氧化为一个氯分子，恰好提供两个电子。再按氢、氧与电荷守恒核对原卷中的系数。`,
        ],
      ],
      254
    )
    function proton(x, y, c = brick) {
      return ball(x, y, 16, 'ochre') + label(x, y + 5, 'H⁺', c)
    }
    examFigure(
      'C2025-河南-5',
      '磷酸二氢钠水解、氧化银、次氯酸盐及硫酸氢盐的反应',
      (i) => {
        if (!i)
          return (
            mid(25, '辨认各组反应中的关键粒子') +
            optionLanes(
              [
                [saltSample(), 'NaH₂PO₄', '水解'],
                [saltSample(graphite), 'Ag₂O', '稀盐酸'],
                [bottle(), 'NaClO 溶液', 'HI 溶液'],
                [bottle('water', 'azure'), 'NaHSO₄', '少量 Ba(HCO₃)₂'],
              ],
              60,
              49
            )
          )
        if (i === 1)
          return (
            mid(22, 'H₂PO₄⁻ 既能放出质子，也能接受质子') +
            pad(180, 64, 'H₂PO₄⁻', 130) +
            arrow(138, 80, 74, 145, brick) +
            arrow(222, 80, 286, 145, blue) +
            t(69, 99, '失 H⁺', brick) +
            t(291, 99, '得 H⁺', blue) +
            pad(79, 172, 'HPO₄²⁻', 119, brick) +
            pad(281, 172, 'H₃PO₄', 120, blue) +
            t(79, 210, '电离', edge) +
            t(281, 210, '水解', edge)
          )
        return (
          mid(22, '水解时，质子由水转移到磷酸二氢根') +
          pad(76, 64, 'H₂O', 112) +
          pad(282, 64, 'H₂PO₄⁻', 122) +
          arrow(75, 82, 75, 144, edge) +
          arrow(282, 82, 282, 144, edge) +
          arrow(98, 109, 256, 109, teal) +
          proton(177, 109) +
          pad(76, 174, 'OH⁻', 109, blue) +
          pad(282, 174, 'H₃PO₄', 120, pine) +
          band(222, 'H₂PO₄⁻ + H₂O ⇌ H₃PO₄ + OH⁻')
        )
      },
      [
        [
          '区分水解和电离',
          raw`磷酸二氢根有两条不同的反应途径。电离时失去质子形成 $\ce{HPO4^2-}$。水解时从水中接受质子形成 $\ce{H3PO4}$。题目指定的是后者。`,
        ],
        [
          '按水解写可逆反应',
          raw`水提供一个质子，留下一个 $\ce{OH-}$。这条水解式只说明存在这一平衡，不能单独用来判断溶液酸碱性。其他项还要检查氯化银沉淀、碘离子被氧化，以及少量钡盐中的两个碳酸氢根。`,
        ],
      ],
      246
    )
    examFigure(
      'C2025-浙江（6月）-7',
      '醋酸、硝酸与苯酚钠等可辨认的反应条件',
      (i) => {
        if (!i)
          return (
            mid(22, '整理版中可以完整辨认的三组反应') +
            each(
              [
                [saltSample(), 'CaCO₃', '醋酸'],
                [saltSample(graphite), 'FeO', '硝酸'],
                [co2(0, 0, 11), '少量 CO₂', '苯酚钠溶液'],
              ],
              ([art, a, b], j) => {
                const y = 63 + 57 * j
                return (
                  g(48, y, art) + t(139, y + 5, a, ink) + dash(194, y, 223, y, gray) + t(283, y + 5, b, edge)
                )
              }
            ) +
            note(236, '水解一项的部分粒子缺失，暂不据此判断')
          )
        if (i === 1)
          return (
            mid(23, '比较给出质子的能力') +
            arrow(38, 128, 323, 128, gray) +
            t(47, 155, '强', gray) +
            t(313, 155, '弱', gray) +
            each(
              [
                ['H₂CO₃', '碳酸'],
                ['C₆H₅OH', '苯酚'],
                ['HCO₃⁻', '碳酸氢根'],
              ],
              ([s, n], j) => {
                const x = 66 + 114 * j
                return pad(x, 68, s, 103, j === 1 ? pine : ink) + t(x, 99, n, edge)
              }
            ) +
            mid(201, '苯酚根能接受碳酸给出的第一个质子', pine) +
            note(235, 'HCO₃⁻ 给出质子的能力弱于苯酚')
          )
        return (
          mid(23, '少量 CO₂ 与水形成的碳酸提供质子') +
          phenoxy(72, 140) +
          phenoxy(288, 140, true) +
          arrow(120, 134, 237, 134, edge) +
          t(179, 114, 'CO₂ + H₂O', edge) +
          t(72, 200, '苯酚根', plum) +
          t(288, 200, '苯酚', pine) +
          band(242, 'C₆H₅O⁻ + CO₂ + H₂O → C₆H₅OH + HCO₃⁻', pine, fog, 14)
        )
      },
      [
        [
          '排列酸性',
          raw`碳酸的第一步电离比苯酚的电离容易，第二步电离则比苯酚的电离难。按酸性由强到弱排列为 $\ce{H2CO3}$、$\ce{C6H5OH}$、$\ce{HCO3-}$。`,
        ],
        [
          '判断碳的最终形式',
          raw`按高中常用的酸性强弱判断，苯酚根能从碳酸接受一个质子，生成苯酚和碳酸氢根。另两项中醋酸不能拆写，氧化亚铁遇硝酸还要考虑二价铁被氧化。`,
        ],
      ],
      265
    )
  }

  function silverCarbonate(x, y) {
    return precipitate(x, y, 113, 82, '#eee2a1')
  }
  function marbleRock(x = 0, y = 0, k = 1) {
    return g(
      x,
      y,
      p('M-29 -7L-13 -23L11 -21L27 -7L24 21L-22 24L-29 16Z', edge, 2, '#d6dccf') +
        f('M-25 -8L-10 -21L10 -18L21 -8L5 -1Z', '#f4eee0') +
        f('M7 1L24 -6L21 19L-1 21Z', '#8f9b94') +
        p('M-25 8L-10 5L1 9L11 3L20 2M-16 15L-6 14L7 18', gray, 1.5) +
        r(-9, -12, 12, 4, white) +
        r(-20, -5, 6, 4, white),
      0,
      k
    )
  }
  function hchoModel(x = 0, y = 0, k = 1) {
    return g(
      x,
      y,
      inkBonds.bond(-29, 0, 4, 0, 2, edge, 5, 1.9) +
        rep(2, (j) => l(4, 0, 17, j ? 20 : -20, edge, 2)) +
        ball(-29, 0, 13, 'rose') +
        ball(4, 0, 12, graphite) +
        ball(17, -20, 8, pearl) +
        ball(17, 20, 8, pearl),
      0,
      k
    )
  }
  function sulfateShape(x, y) {
    const a = [
      [-27, 26],
      [27, -26],
      [-30, -27],
      [30, 27],
    ]
    return (
      each(a, ([u, v], j) => l(x, y, x + u, y + v, j < 2 ? gray : edge, j < 2 ? 2 : 3.5)) +
      each(a, ([u, v]) => atom(x + u, y + v, 'O', 'rose', 13)) +
      atom(x, y, 'S', 'ochre')
    )
  }
  {
    examFigure(
      'C2025-湖北-2',
      '甲醛、聚乙炔、碳酸银与硫酸根的四种化学用语',
      (i) => {
        if (!i)
          return (
            mid(24, '对照原卷，检查不同的化学表达') +
            optionLanes(
              [
                [hchoModel(), '甲醛', '空间构型'],
                [
                  p('M-30 10L-15 -8L0 10L15 -8L30 10', ink, 3) + p('M-12 -13L2 4M18 -13L32 4', ink, 2),
                  '聚乙炔',
                  '链节',
                ],
                [saltSample(paleYellow), '碳酸银', '溶于硝酸'],
                [bottle(), '1 mol SO₄²⁻', 'σ 键电子对'],
              ],
              64,
              47
            )
          )
        if (i === 1)
          return (
            mid(23, '先辨认分子构型与成键数') +
            structure(
              83,
              91,
              [
                [-47, 0, 'O'],
                [5, 0, 'C'],
                [29, 39, 'H'],
                [29, -39, 'H'],
              ],
              [
                [0, 1, 2],
                [1, 2],
                [1, 3],
              ]
            ) +
            sulfateShape(263, 92) +
            t(84, 169, '甲醛各原子共面', ink) +
            t(262, 169, '每个 SO₄²⁻', ink) +
            t(84, 195, 'C 周围有 3 个方向', edge, 13) +
            t(262, 195, '有 4 个 S—O σ 键', edge, 13) +
            note(233, '聚乙炔每个链节中保留一个碳碳双键')
          )
        return (
          mid(23, '碳酸银难溶，不能只写碳酸根') +
          silverCarbonate(76, 151) +
          t(74, 111, 'Ag₂CO₃', ink) +
          arrow(138, 113, 216, 113, edge) +
          t(177, 91, '加酸', edge) +
          solution(283, 151, '2Ag⁺', 112, 82, 'water', bubbles(88, 69, 9)) +
          t(284, 55, 'CO₂ 逸出', pine) +
          note(187, '沉淀中的银也进入溶液') +
          band(232, 'Ag₂CO₃ + 2H⁺ → 2Ag⁺ + CO₂↑ + H₂O')
        )
      },
      [
        [
          '核对结构信息',
          raw`甲醛中碳原子周围呈平面三角形。每个硫酸根中硫和四个氧形成四个 $\sigma$ 键，图中只画 $\sigma$ 键的方向投影。乙炔加聚得到的链节是 $\ce{-CH=CH-}$。`,
        ],
        [
          '从难溶物写起',
          raw`稀硝酸溶解的是固体碳酸银。若只写碳酸根与氢离子反应，就等于假定起初已有游离的碳酸根，还漏掉了进入溶液的两个银离子。`,
        ],
      ],
      255
    )
    examFigure(
      'C2025-重庆-3',
      '石灰水滴入亚硫酸氢盐等四个反应中的离子',
      (i) => {
        if (!i)
          return (
            cases([
              [vessel(0, 27, 52, 49, 0.73, 'water', '', false), '石灰水', 'NaHSO₃'],
              [saltSample(paleYellow), 'Na₂O₂', '与水反应'],
              [tube(0, 31, 'water', 62, 25, 0.51), 'NO₂', '通入水中'],
              [halogenGas(), 'Cl₂', 'NaBr 溶液'],
            ]) + note(227, '逐项确认哪些粒子在反应前就已存在')
          )
        if (i === 1)
          return (
            mid(23, '按两种试剂写出主要离子') +
            each(
              [
                ['Ca(OH)₂', 'Ca²⁺', '2OH⁻'],
                ['NaHSO₃', 'Na⁺', 'HSO₃⁻'],
              ],
              ([s, a, b], j) => {
                const x = 89 + j * 182
                return (
                  t(x, 62, s, ink, 16) +
                  vessel(x, 165, 139, 86, 0.83, 'water', '', false) +
                  t(x, 120, a, edge) +
                  t(x, 148, b, j ? brick : blue, 16)
                )
              }
            ) +
            band(216, 'NaHSO₃ 中的阴离子应写 HSO₃⁻')
          )
        return (
          mid(23, '反应中的 SO₃²⁻ 从哪里来？') +
          pad(71, 65, 'HSO₃⁻', 104) +
          arrow(131, 60, 208, 60, edge) +
          t(170, 49, '+ OH⁻', blue, 13) +
          pad(280, 65, 'SO₃²⁻', 111, pine) +
          arrow(281, 83, 281, 124, edge) +
          t(227, 110, '+ Ca²⁺', edge, 13) +
          precipitate(282, 197, 106, 66) +
          t(282, 164, 'CaSO₃', ink) +
          t(97, 129, '先消耗 OH⁻ 生成水', edge) +
          t(97, 164, '再与钙离子沉淀', edge) +
          note(228, '只写第二步会漏掉酸碱反应')
        )
      },
      [
        [
          '看清酸式盐',
          raw`亚硫酸氢钠在水中电离出 $\ce{Na+}$ 和 $\ce{HSO3-}$。亚硫酸氢根属于弱酸的酸式酸根，写离子方程式时仍保留为一个整体。`,
        ],
        [
          '补足生成沉淀的过程',
          raw`先写 $\ce{HSO3- + OH- -> SO3^2- + H2O}$，再写 $\ce{Ca^2+ + SO3^2- -> CaSO3 v}$。只写后者不能表示原反应。若要合成总式，还需结合石灰水的用量分配钙离子和氢氧根。`,
        ],
      ],
      250
    )
    examFigure(
      'C2025-陕晋青宁-7',
      '泡沫灭火、除水、尾气吸收和制漂白粉的反应类型',
      (i) => {
        if (!i)
          return (
            mid(24, '核对各项的反应物形态与产物') +
            optionLanes(
              [
                [extinguisher(), '泡沫灭火', '两种盐溶液'],
                [bottle(), '甲苯除水', '微量水'],
                [factory(), '吸收尾气', 'NO₂'],
                [halogenGas(), '漂白粉', '冷的石灰乳'],
              ],
              62,
              48
            )
          )
        if (i === 1)
          return (
            mid(24, '两种气体与碱反应时均发生歧化') +
            each(
              [
                ['NO₂', '+4', 'NO₂⁻　+3', 'NO₃⁻　+5'],
                ['Cl₂', '0', 'Cl⁻　−1', 'ClO⁻　+1'],
              ],
              ([s, n, a, b], j) => {
                const y = 83 + 86 * j
                return (
                  pad(72, y + 5, s + '　' + n, 113) +
                  arrow(137, y, 211, y - 19, blue) +
                  arrow(137, y, 211, y + 19, brick) +
                  pad(282, y - 14, a, 119, blue) +
                  pad(282, y + 24, b, 119, brick)
                )
              }
            ) +
            note(235, '图中只比较氮、氯的化合价')
          )
        return (
          mid(22, '原式只写 OH⁻，漏掉了石灰乳中的固体') +
          precipitate(75, 146, 116, 80, white, '#e9f2e5') +
          t(73, 108, 'Ca(OH)₂', ink) +
          arrow(144, 104, 206, 104, edge) +
          t(177, 86, 'Cl₂', edge, 15) +
          each(
            [
              ['Ca²⁺', '+2'],
              ['Cl⁻', '−1'],
              ['ClO⁻', '−1'],
            ],
            ([s, n], j) => {
              const y = 66 + 39 * j
              return pad(253, y, s, 73) + t(319, y, n, edge)
            }
          ) +
          mid(194, 'Ca(OH)₂ + Cl₂', ink, 15) +
          mid(228, '→ Ca²⁺ + Cl⁻ + ClO⁻ + H₂O', pine, 15)
        )
      },
      [
        [
          '从价态看产物',
          raw`二氧化氮在碱溶液中生成硝酸盐和亚硝酸盐。氯气与冷碱反应生成氯化物和次氯酸盐。两种情况都要兼顾元素化合价的升与降。`,
        ],
        [
          '再核对固体和离子',
          raw`冷的石灰乳是悬浊液。氢氧化钙固体应该保留化学式，右侧要补出钙离子，恰好与另外两个阴离子的电荷抵消。只写氯气与氢氧根的反应不能反映石灰乳的物态。`,
        ],
      ],
      254
    )
  }

  const purpleI = ['#302640', '#4f3967', '#685088', '#9275ac', '#c4a8d8', '#f7ebff']
  const darkSalt = '#242733'
  function silverIons(x, y, group) {
    return g(
      x,
      y,
      atom(-45, 0, 'Ag', zinc, 18) +
        atom(45, 0, 'Ag', zinc, 18) +
        (group ? atom(0, 0, 'S', sulfur, 16) : atom(-12, 0, 'I', purpleI, 11) + atom(12, 0, 'I', purpleI, 11))
    )
  }
  {
    examFigure(
      'C2026-四川-5',
      '银盐沉淀转化及碳酸氢盐、铜粉、银氨溶液遇酸的条件',
      (i) => {
        if (!i)
          return (
            mid(24, '核对离子式中溶液与固体的写法') +
            optionLanes(
              [
                [precipitate(0, 28, 58, 54, '#f5dd67'), 'AgI 浊液', 'Na₂S 溶液'],
                [bottle(), 'NaHCO₃', '稀硫酸'],
                [saltSample(copper), '铜粉', '稀硝酸'],
                [tube(0, 29, 'water', 60, 24, 0.65), '银氨溶液', '稀盐酸'],
              ],
              61,
              49
            )
          )
        if (i === 1)
          return (
            mid(24, '观察转化前后银分别在哪种固体中') +
            precipitate(77, 154, 116, 95, '#f7df5a', 'water', 18) +
            t(77, 105, 'AgI', ink, 16) +
            arrow(146, 109, 212, 109, edge) +
            t(179, 88, 'S²⁻', edge, 16) +
            precipitate(283, 154, 116, 95, darkSalt, 'water', 18) +
            t(283, 105, 'Ag₂S', ink, 16) +
            t(78, 187, '黄色', edge) +
            t(282, 187, '黑色', edge) +
            note(224, '碘离子从固体转入溶液')
          )
        return (
          mid(24, '按固体的化学式先配平银原子') +
          silverIons(81, 88, false) +
          arrow(150, 88, 206, 88, edge) +
          silverIons(279, 88, true) +
          t(81, 136, '2AgI', ink, 16) +
          t(279, 136, 'Ag₂S', ink, 16) +
          note(175, '球只表示固体中的元素与数目') +
          band(222, '2AgI(s) + S²⁻(aq) ⇌ Ag₂S(s) + 2I⁻(aq)')
        )
      },
      [
        [
          '找固体和溶液的变化',
          raw`在碘化银浊液中加入硫化钠，生成更难溶的黑色硫化银。反应前后都有固体，两种银盐都不能拆成游离离子。`,
        ],
        [
          '核对系数和电荷',
          raw`一份 $\ce{Ag2S}$ 含两个银原子，需要两份 $\ce{AgI}$。一个 $\ce{S^2-}$ 进入固体，两个 $\ce{I-}$ 进入水中，电荷守恒。银氨溶液遇盐酸时还应考虑生成 $\ce{AgCl}$ 沉淀。`,
        ],
      ],
      245
    )
    examFigure(
      'C2026-江苏-6',
      '碘酸根检验、葡萄糖氧化、血液酸碱平衡和抗酸反应',
      (i) => {
        if (!i)
          return (
            cases([
              [saltSample(), '加碘盐', '检验 IO₃⁻'],
              [crystalGroup(), '葡萄糖', '完全氧化'],
              [tube(0, 30, '#933631', 63, 27, 0.61), '血液中', 'HCO₃⁻'],
              [tablet(), '抗酸药', 'Al(OH)₃'],
            ]) + note(229, '核对系数、热效应符号和电荷')
          )
        if (i === 1)
          return (
            mid(24, '按题给式逐项检查') +
            each(
              [
                ['碘酸根检验', '左边电荷数 −1 − 3 + 6 = +2', '右边为 0，电荷不守恒'],
                ['葡萄糖氧化', '完全氧化放热', 'ΔH 应为负值'],
                ['碳酸氢根', '从水接受 H⁺', '另一产物应为 OH⁻'],
              ],
              ([s, a, b], j) => {
                const y = 67 + 64 * j
                return (
                  cell(67, y + 4, 99, s, edge, ice) + t(230, y - 6, a, ink, 13) + t(230, y + 18, b, brick, 13)
                )
              }
            )
          )
        return (
          mid(23, '核对氢氧化铝中和酸的反应') +
          mid(58, 'Al(OH)₃ + 3H⁺ → Al³⁺ + 3H₂O', ink, 16) +
          t(144, 91, 'Al(OH)₃', edge, 13) +
          t(222, 91, '3H⁺', edge, 13) +
          t(315, 91, '产物', edge, 13) +
          each(
            [
              ['氢原子', 3, 3, '6'],
              ['氧原子', 3, 0, '3'],
              ['电荷数', 0, 3, '+3'],
            ],
            ([s, a, b, v], j) => {
              const y = 109 + 38 * j
              return (
                t(57, y + 9, s, edge) +
                cell(144, y + 9, 66, String(a), ink, ice) +
                cell(222, y + 9, 66, j === 2 ? '+3' : String(b), ink, warm) +
                t(278, y + 9, '=', edge) +
                t(320, y + 9, v, pine)
              )
            }
          ) +
          note(231, '左侧按反应物分列，右侧记录产物总数')
        )
      },
      [
        [
          '先排查守恒与符号',
          raw`碘酸根检验的原式电荷不守恒，$\ce{IO3-}$ 与 $\ce{I-}$ 的系数比应为 $1:5$。葡萄糖完全氧化放热。碳酸氢根水解生成碳酸，水给出质子后还应留下 $\ce{OH-}$。`,
        ],
        [
          '检验两边是否一致',
          raw`氢氧化铝难溶，应保留化学式。每份 $\ce{Al(OH)3}$ 消耗三份 $\ce{H+}$，生成一份 $\ce{Al^3+}$ 和三份水。铝、氢、氧原子数和电荷数都守恒。`,
        ],
      ],
      253
    )
  }

  function solarChip(x = 0, y = 0, k = 1) {
    return g(
      x,
      y,
      panel(-32, -25, 60, 51, zinc) +
        r(-27, -20, 50, 40, '#24518c') +
        rep(8, (j) => r(-25, -17 + j * 5, 46, 1, '#6998c7')) +
        rep(3, (j) => r(-20 + 17 * j, -20, 2, 40, '#d4e6ea')) +
        p('M-10 -24L2 -13L-8 1L5 6L-9 24M-8 1L-21 1L-31 -5', ink, 3),
      -14,
      k
    )
  }
  function branch(x, y, u, v, s, up = false) {
    const midx = (x + u) / 2,
      midy = (y + v) / 2
    return arrow(x, y, u, v, edge) + label(midx, midy + (up ? -9 : 18), s, edge, 13)
  }
  {
    examFigure(
      'C2026-江西-6',
      '大理石制高纯碳酸钙的浸出、净化和碳化工序',
      (i) => {
        if (!i)
          return (
            mid(22, '原料含少量 MgCO₃ 和 Fe₃O₄') +
            marbleRock(53, 69, 0.87) +
            t(52, 121, '大理石', edge) +
            arrow(83, 68, 125, 68, edge) +
            pad(175, 73, '煅烧', 86) +
            branch(226, 68, 276, 68, '盐酸', true) +
            pad(312, 73, '浸出', 65) +
            arrow(313, 89, 313, 150, edge) +
            t(267, 125, '石灰浆', edge, 13) +
            pad(312, 176, '净化', 65) +
            arrow(272, 171, 225, 171, edge) +
            pad(171, 176, '碳化', 88) +
            arrow(174, 87, 174, 150, teal) +
            t(146, 124, 'CO₂', pine) +
            t(173, 228, 'NH₃', edge) +
            arrow(173, 208, 173, 188, edge) +
            arrow(119, 171, 89, 171, edge) +
            g(52, 169, saltSample()) +
            t(58, 226, '高纯 CaCO₃', ink, 13)
          )
        if (i === 1)
          return (
            mid(23, '核对盐酸浸出后的金属离子') +
            pad(68, 68, 'CaO', 103) +
            arrow(129, 63, 225, 63, teal) +
            t(178, 50, '用 2H⁺', edge, 13) +
            pad(286, 68, 'Ca²⁺', 103, pine) +
            pad(68, 147, 'Fe₃O₄', 103) +
            arrow(130, 142, 183, 142, teal) +
            t(154, 126, '8H⁺', edge, 13) +
            each(
              [
                ['Fe²⁺', 105],
                ['Fe³⁺', 144],
                ['Fe³⁺', 183],
              ],
              ([s, y]) => pad(245, y, s, 93, s === 'Fe²⁺' ? blue : brick)
            ) +
            note(231, '每份 Fe₃O₄ 中一个二价铁，两个三价铁')
          )
        return (
          mid(24, '净化时用石灰浆去除 Fe³⁺') +
          precipitate(75, 141, 106, 74, white, '#edf2e7') +
          t(75, 106, 'Ca(OH)₂', ink) +
          arrow(139, 104, 216, 104, edge) +
          t(179, 84, 'Fe³⁺', brick) +
          precipitate(280, 141, 106, 74, rustSed) +
          t(281, 106, 'Ca²⁺', ink) +
          note(175, '石灰浆中的固体要保留化学式') +
          mid(207, '2Fe³⁺ + 3Ca(OH)₂', ink, 16) +
          mid(238, '→ 2Fe(OH)₃↓ + 3Ca²⁺', pine, 16)
        )
      },
      [
        [
          '追踪浸出时的铁',
          raw`盐酸浸出时，氧化钙中的钙进入溶液。四氧化三铁含两种价态的铁，与盐酸反应时每个化学式单位对应一个 $\ce{Fe^2+}$、两个 $\ce{Fe^3+}$。氧结合氢离子生成水。`,
        ],
        [
          '分清石灰浆和澄清溶液',
          raw`净化时加入石灰浆，未溶的氢氧化钙固体也会参加反应。按消耗六份羟基配平时，需要三份 $\ce{Ca(OH)2}$ 来沉淀两份 $\ce{Fe^3+}$。原式只写游离的氢氧根，漏掉了固体的消耗。`,
        ],
      ],
      260
    )
    examFigure(
      'C2026-河南-6',
      '氢硫酸、氢氧化镁、金属银与过氧化钠涉及的离子反应',
      (i) => {
        if (!i)
          return (
            mid(22, '逐项核对离子式的反应条件') +
            optionLanes(
              [
                [bottle('cu'), 'CuSO₄ 溶液', '氢硫酸'],
                [saltSample(), 'Mg(OH)₂', '稀盐酸'],
                [g(0, 0, panel(-25, -16, 50, 32, zinc), 30), '金属银', '浓硝酸'],
                [saltSample(paleYellow), '少量 Na₂O₂', 'NaHSO₃ 溶液'],
              ],
              60,
              48
            )
          )
        if (i === 1)
          return (
            mid(23, '检查电荷与剩余试剂') +
            cell(180, 62, 334, '浓硝酸溶银的原式', edge, ice) +
            t(89, 101, '左侧 +4 − 2 = +2', ink) +
            t(273, 101, '右侧只有 +1', brick) +
            cell(180, 141, 334, '过氧化钠少量时', edge, ice) +
            mid(176, 'HSO₃⁻ + OH⁻ → SO₃²⁻ + H₂O', ink, 15) +
            note(216, '过量 HSO₃⁻ 会消耗 OH⁻，不能漏写这一步')
          )
        return (
          mid(23, '氢氧化镁与稀盐酸反应') +
          precipitate(82, 149, 113, 82) +
          t(81, 112, 'Mg(OH)₂', ink) +
          arrow(145, 112, 215, 112, edge) +
          t(180, 91, '2H⁺', brick, 15) +
          solution(278, 149, 'Mg²⁺', 114, 82) +
          t(81, 181, '难溶固体', edge) +
          t(277, 181, '可溶性镁盐', edge) +
          band(225, 'Mg(OH)₂ + 2H⁺ → Mg²⁺ + 2H₂O')
        )
      },
      [
        [
          '用电荷和用量排查',
          raw`浓硝酸溶银的原式两侧总电荷不同。少量过氧化钠遇亚硫酸氢钠溶液，还要考虑氢氧根继续与过量亚硫酸氢根反应。此外，氢硫酸是弱酸，不能直接拆成离子。`,
        ],
        [
          '从固体写到溶液',
          raw`氢氧化镁难溶，要保留化学式。每份 $\ce{Mg(OH)2}$ 有两份羟基，恰好和两份 $\ce{H+}$ 形成两份水。溶液中的氯离子没有变化，可约去。`,
        ],
      ],
      249
    )
    examFigure(
      'C2026-浙江（6月）-8',
      '两种气体与水、银盐溶解和乙酸酯化的方程式',
      (i) => {
        if (!i)
          return (
            cases([
              [tube(0, 31, 'water', 65, 27, 0.67), 'NO₂', '溶于水'],
              [halogenGas(), 'Cl₂', '与水反应'],
              [saltSample(paleYellow), 'Ag₂CO₃', '稀硝酸'],
              [bottle(), '乙酸与乙醇', '酯化'],
            ]) + note(222, '区分所给反应类型，核对方程式的表示方法')
          )
        if (i === 1)
          return (
            mid(22, '比较两种碳酸盐遇酸的反应物') +
            solution(87, 142, 'CO₃²⁻', 129, 79) +
            silverCarbonate(273, 142) +
            t(273, 99, 'Ag₂CO₃', ink) +
            t(86, 173, '可溶性碳酸盐溶液', edge, 13) +
            t(274, 173, '题中的难溶盐', brick, 13) +
            note(215, '只写 CO₃²⁻ 与 H⁺ 的反应，适用于左边的情形')
          )
        return (
          mid(23, '按元素与原子数分组核对') +
          cell(180, 62, 208, 'Ag₂CO₃ + 2H⁺', ink, ice, 16) +
          each(
            [
              ['2Ag', '2Ag⁺'],
              ['C、2O', 'CO₂↑'],
              ['O、2H', 'H₂O'],
            ],
            ([a, b], j) => {
              const x = 65 + 115 * j
              return t(x, 104, a, edge) + arrow(x, 116, x, 147, edge) + pad(x, 171, b, 99, pine)
            }
          ) +
          band(220, 'Ag₂CO₃ + 2H⁺ → 2Ag⁺ + CO₂↑ + H₂O')
        )
      },
      [
        [
          '分清两种碳酸盐',
          raw`溶液中的可溶性碳酸盐可以拆写。题给的是难溶的碳酸银，必须让 $\ce{Ag2CO3}$ 以整体参加反应，并写出银离子进入溶液。`,
        ],
        [
          '按原子和电荷检查',
          raw`碳酸银中的两个银原子进入溶液成为两个银离子。每份碳酸银消耗两份氢离子，另生成二氧化碳和水。图中按数目分组核对，不表示实际反应分步。`,
        ],
      ],
      244
    )
    examFigure(
      'C2026-湖南-3',
      '磨砂玻璃、制碱、测二氧化硫和食醋除垢的反应情境',
      (i) => {
        if (!i)
          return (
            cases([
              [glassPane(), '磨砂玻璃', '氢氟酸'],
              [factory(), '制碱', '侯氏制碱法'],
              [bottle('perm'), '测 SO₂', '高锰酸钾'],
              [marbleRock(), '除去水垢', '醋酸'],
            ]) + note(221, '公开整理版缺少部分方程式，图中只列可见条件')
          )
        if (i === 1)
          return (
            mid(24, '先核对题图可见的二氧化硫测定式') +
            each(
              [
                ['5 个 S', '+4 → +6', '失 10e⁻'],
                ['2 个 Mn', '+7 → +2', '得 10e⁻'],
              ],
              ([a, b, c], j) => {
                const y = 66 + 75 * j,
                  col = j ? blue : brick
                return t(54, y, a, edge) + t(154, y, b, col) + t(277, y, c, col) + eRow(76, y + 24, 10, 23, 7)
              }
            ) +
            note(217, '5 个 SO₂ 失 10e⁻，2 个 MnO₄⁻ 恰好得 10e⁻')
          )
        return (
          mid(23, '从题给的醋酸和水垢推写正确形式') +
          pad(81, 68, 'CaCO₃', 101) +
          pad(265, 68, '2CH₃COOH', 139) +
          arrow(81, 83, 81, 123, edge) +
          arrow(267, 83, 267, 123, edge) +
          pad(81, 151, 'Ca²⁺', 100, pine) +
          pad(265, 151, '2CH₃COO⁻', 138, pine) +
          mid(194, '另有 H₂O 和 CO₂ 生成', edge) +
          note(233, '醋酸是弱酸，左侧不能直接改写成 2H⁺')
        )
      },
      [
        [
          '先核对可辨的式子',
          raw`题图中可以读出二氧化硫的测定式。每个硫原子失两个电子，每个锰原子得五个电子。二氧化硫与高锰酸根计量比 $5:2$ 符合电子守恒。`,
        ],
        [
          '独立推导除垢反应',
          raw`根据可见情境，醋酸除垢应写 $\ce{CaCO3 + 2CH3COOH -> Ca^2+ + 2CH3COO- + H2O + CO2 ^}$。整理版缺少多条原式，这里只演示如何核对，不根据缺失画面推断原文。`,
        ],
      ],
      255
    )
    examFigure(
      'C2026-甘肃-9',
      '硅电池碎片回收中沉银后的滤液和滤渣两条支路',
      (i) => {
        if (!i)
          return (
            mid(23, '分开跟踪沉银后的两股物料') +
            solarChip(55, 76, 0.89) +
            branch(93, 76, 218, 76, '浸出后加盐酸', true) +
            pad(279, 81, '沉银', 111) +
            p('M278 97V115H85', edge, 1.7) +
            arrow(85, 115, 85, 150, edge) +
            arrow(278, 115, 278, 150, edge) +
            t(123, 139, '滤液', edge) +
            t(242, 139, '滤渣', edge) +
            pad(85, 177, '操作Ⅰ', 109) +
            pad(278, 177, '氨浸', 109) +
            mid(222, '两个环节都用到氨水，它的作用相同吗？')
          )
        if (i === 1)
          return (
            mid(24, '向滤液中加氨水，铝离子形成沉淀') +
            solution(77, 146, 'Al³⁺', 116, 84) +
            arrow(144, 105, 217, 105, edge) +
            t(180, 85, '氨水', edge) +
            precipitate(283, 146, 113, 84, white, 'water', 21) +
            t(283, 105, 'Al(OH)₃', ink) +
            mid(190, 'Al³⁺ + 3NH₃·H₂O', ink, 16) +
            mid(224, '→ Al(OH)₃↓ + 3NH₄⁺', pine, 16)
          )
        return (
          mid(22, '滤渣中，氯化银与氨形成配合物') +
          precipitate(77, 145, 110, 80) +
          t(77, 108, 'AgCl', ink) +
          arrow(145, 106, 213, 106, edge) +
          t(180, 86, '氨水', edge) +
          solution(283, 145, '[Ag(NH₃)₂]⁺', 117, 80) +
          note(180, '配位使 AgCl 溶解，后续还原得到银') +
          band(227, '操作Ⅰ利用弱碱性，氨浸利用配位作用')
        )
      },
      [
        [
          '看含铝的滤液',
          raw`沉银后滤液中的铝离子与氨水反应，形成白色氢氧化铝沉淀。一水合氨是弱碱，写离子方程式要保留 $\ce{NH3.H2O}$，不能替换成游离的 $\ce{OH-}$。`,
        ],
        [
          '看含银的滤渣',
          raw`沉银所得滤渣含 $\ce{AgCl}$。银离子与氨分子配位形成 $\ce{[Ag(NH3)2]+}$，促进氯化银溶解。此时银仍为 $+1$ 价，后续的还原才得到单质银。`,
        ],
      ],
      250
    )
  }

  {
    function phenoxideIcon() {
      return inkBonds.ring(0, 6, 21, [0, 2, 4]) + l(0, -15, 0, -23, edge, 2) + ball(0, -26, 7, 'rose')
    }
    function etheneModel() {
      return (
        inkBonds.bond(-12, 0, 12, 0, 2, edge, 6) +
        each(
          [-1, 1],
          (a) =>
            each([-1, 1], (b) => l(a * 12, 0, a * 23, b * 19, edge, 2) + ball(a * 23, b * 19, 8, pearl)) +
            ball(a * 12, 0, 10, graphite)
        )
      )
    }
    examFigure(
      'C2026-贵州-5',
      '钢铁腐蚀、苯酚钠、硫化铜和硫酸氢铵的反应情境',
      (i) => {
        if (!i)
          return (
            mid(23, '结合环境和试剂用量核查方程式') +
            optionLanes(
              [
                [redMetal(), '吸氧腐蚀', '钢铁的负极'],
                [phenoxideIcon(), '苯酚钠', '少量 CO₂'],
                [saltSample(graphite), 'CuS', '稀硝酸'],
                [bottle(), 'NH₄HSO₄', '过量 Ba(OH)₂'],
              ],
              60,
              49
            )
          )
        if (i === 1)
          return (
            mid(23, '氢氧化钡过量，找硫酸氢铵的三种离子') +
            pad(180, 65, 'NH₄HSO₄', 132) +
            each(
              [
                ['NH₄⁺', '弱碱的阳离子'],
                ['H⁺', '可被中和'],
                ['SO₄²⁻', '可形成钡盐'],
              ],
              ([s, n], j) => {
                const x = 64 + 116 * j
                return arrow(144 + j * 36, 84, x, 133, edge) + pad(x, 163, s, 93) + t(x, 199, n, edge, 13)
              }
            ) +
            note(235, '按水溶液中的离子形式分析')
          )
        return (
          mid(22, '三种离子分别配对') +
          each(
            [
              ['NH₄⁺', 'OH⁻', 'NH₃·H₂O'],
              ['H⁺', 'OH⁻', 'H₂O'],
              ['SO₄²⁻', 'Ba²⁺', 'BaSO₄↓'],
            ],
            ([a, b, c], j) => {
              const y = 65 + 51 * j
              return (
                pad(53, y, a, 74) +
                t(100, y, '+', edge) +
                pad(149, y, b, 72, blue) +
                arrow(197, y - 5, 231, y - 5, edge) +
                pad(291, y, c, 101, pine)
              )
            }
          ) +
          note(209, '同一份 Ba(OH)₂ 恰好提供两个 OH⁻ 和一个 Ba²⁺') +
          note(236, '过量部分不写入反应计量数')
        )
      },
      [
        [
          '先看酸式铵盐',
          raw`水溶液中每份硫酸氢铵提供 $\ce{NH4+}$、$\ce{H+}$、$\ce{SO4^2-}$ 各一份。氢氧化钡过量意味着酸和铵根都可以与氢氧根反应。`,
        ],
        [
          '合并三组反应',
          raw`题给溶液条件下，铵根与一份氢氧根形成一水合氨，氢离子与另一份氢氧根生成水，硫酸根与钡离子生成沉淀。合并时要区分过量加入的试剂和实际反应的量。`,
        ],
      ],
      258
    )
    examFigure(
      'C2026-黑吉辽蒙-3',
      '铜与热浓硫酸、铝盐与碱、乙烯加成和沉淀转化',
      (i) => {
        if (!i)
          return (
            mid(22, '核对给定条件下的反应终点') +
            optionLanes(
              [
                [copperStrip(), '铜丝', '热的浓硫酸'],
                [bottle(), '少量 AlCl₃', '足量浓烧碱'],
                [etheneModel(), '乙烯', '含 Br₂ 的 CCl₄'],
                [precipitate(0, 25, 59, 54), 'AgCl 悬浊液', 'Na₂S 溶液'],
              ],
              59,
              49
            )
          )
        if (i === 1)
          return (
            mid(23, '先按分步计量理解铝离子遇强碱') +
            each(
              [
                ['Al³⁺', '起点'],
                ['Al(OH)₃', '中间形式'],
                ['[Al(OH)₄]⁻', '碱足量'],
              ],
              ([s, n], j) => {
                const x = 61 + 119 * j
                return (
                  (j === 1
                    ? precipitate(x, 151, 88, 79, white)
                    : vessel(x, 151, j === 2 ? 104 : 85, 79, 0.81, 'water', '', false)) +
                  t(x, 115, s, ink) +
                  t(x, 182, n, j === 2 ? pine : edge)
                )
              }
            ) +
            t(123, 58, '+ 3OH⁻', blue) +
            t(241, 58, '+ OH⁻', blue) +
            arrow(100, 68, 147, 68, edge) +
            arrow(216, 68, 260, 68, edge) +
            note(227, '图示为配平的两步，不表示一定能看到沉淀')
          )
        return (
          mid(22, '把两步相加，消去中间的 Al(OH)₃') +
          mid(64, 'Al³⁺ + 3OH⁻ → Al(OH)₃', ink, 15) +
          mid(103, 'Al(OH)₃ + OH⁻ → [Al(OH)₄]⁻', ink, 15) +
          l(38, 127, 322, 127, edge, 1.5) +
          mid(162, 'Al³⁺ + 4OH⁻ → [Al(OH)₄]⁻', pine, 16) +
          band(217, '少量铝盐加入足量浓碱，最终产物可溶')
        )
      },
      [
        [
          '按条件确定终点',
          raw`氢氧化铝具有两性。按分步计量，前三份氢氧根能使一份铝离子生成氢氧化铝，再一份氢氧根能使它继续溶解。题目把少量铝盐滴入足量浓碱，不能停在沉淀这一步。`,
        ],
        [
          '核算总的氢氧根',
          raw`合并两步，每份铝离子共消耗四份氢氧根，生成四羟基合铝酸根。若写成化学方程式，则为 $\ce{AlCl3 + 4NaOH -> Na[Al(OH)4] + 3NaCl}$。`,
        ],
      ],
      250
    )
  }

  // C01 · Coexistence and identification. Literal group membership and
  // candidate observable results are kept separate. Ion boxes catalogue
  // species, never relative concentrations or electrical neutrality.
  function ionStrip(y, ions, x = 15, w = 330, cues = [], h = 29) {
    return each(ions, (s, j) => {
      const gap = 5,
        b = (w - gap * (ions.length - 1)) / ions.length
      const [fg, bg] =
        cues[j] === 'bad'
          ? [brick, warm]
          : cues[j] === 'good'
            ? [pine, fog]
            : cues[j] === 'new'
              ? [blue, ice]
              : [ink, white]
      return chip(x + j * (b + gap), y, b, h, bg, 4) + t(x + j * (b + gap) + b / 2, y + h / 2 + 5, s, fg, 15)
    })
  }
  function ionRows(data, y = 40, step = 45, labels = [], hint = []) {
    return each(data, (items, j) => {
      const yy = y + j * step,
        x = labels.length ? 109 : 16
      return (labels.length ? t(59, yy + 20, labels[j], edge) : '') + ionStrip(yy, items, x, 344 - x, hint[j])
    })
  }
  function pHTrack(x, y, value, showAcid = false, w = 280) {
    const u = x + (value * w) / 14
    return (
      (showAcid ? r(x, y - 10, w / 2, 10, peach) + r(x + w / 2, y - 10, w / 2, 10, ice) : '') +
      l(x, y, x + w, y, edge, 1.8) +
      rep(15, (j) => l(x + (j * w) / 14, y, x + (j * w) / 14, y + (j % 7 === 0 ? 9 : 5), edge, 1.4)) +
      each([0, 7, 14], (j) => t(x + (j * w) / 14, y + 27, String(j), gray, 13)) +
      p(`M${u - 5} ${y - 13}h10l-5 11Z`, ink, 1.2, showAcid ? brick : steel[3]) +
      t(u, y - 20, String(value), showAcid ? brick : edge, 15)
    )
  }
  {
    const acidGroups = [
      ['Al³⁺', 'SO₄²⁻', 'Cl⁻'],
      ['OH⁻', 'Al³⁺', 'Na⁺'],
      ['Fe²⁺', 'K⁺', 'S²⁻'],
      ['Fe²⁺', 'NO₃⁻', 'Cl⁻'],
    ]
    examFigure(
      'C2022-上海-8',
      '常温下 pH 为 1 的水溶液中所列离子组合',
      (i) => {
        if (!i)
          return (
            mid(22, '常温，pH = 1') +
            pHTrack(40, 54, 1) +
            ionRows(acidGroups, 94, 35) +
            note(253, '哪组离子可以大量共存？')
          )
        if (i === 1)
          return (
            mid(22, '把酸性条件补进每一组') +
            ionRows(
              acidGroups.map((a) => ['H⁺', ...a]),
              42,
              40,
              [],
              [['new'], ['new', 'bad'], ['new', , , 'bad'], ['new', 'bad', 'bad']]
            ) +
            note(218, 'OH⁻ 被中和，S²⁻ 可结合 H⁺') +
            note(244, '酸性环境中的 NO₃⁻ 还能氧化 Fe²⁺')
          )
        return (
          mid(24, '剩下的一组还要复查溶液内部') +
          vessel(180, 173, 267, 123, 0.83, 'water', '', false) +
          ionStrip(101, ['Al³⁺', 'SO₄²⁻', 'Cl⁻'], 66, 228, ['good', 'good', 'good']) +
          t(180, 155, '酸性环境', edge) +
          mid(208, 'H⁺ 抑制 Al³⁺ 水解', pine) +
          note(245, '未发生使某种离子大量消耗的反应')
        )
      },
      [
        [
          '把 pH 转成粒子条件',
          raw`常温下 $\mathrm{pH}=1$ 表明溶液中有较多 $\ce{H+}$。氢氧根、硫离子都能与之反应，硫离子还会和亚铁离子反应。硝酸根与亚铁离子能否共存，也取决于酸碱环境。`,
        ],
        [
          '复查保留的离子组',
          raw`酸性条件抑制铝离子水解。按题设判断，$\ce{Al^3+}$、$\ce{SO4^2-}$、$\ce{Cl-}$ 不发生足以使某一方大量消耗的沉淀、酸碱或氧化还原反应。图中标签只列离子种类。`,
        ],
      ],
      271
    )
    const ambientGroups = [
      ['H⁺', 'NH₄⁺', 'ClO⁻', 'Cl⁻'],
      ['H⁺', 'Mg²⁺', 'I⁻', 'NO₃⁻'],
      ['Na⁺', 'Al³⁺', 'HCO₃⁻', 'SO₄²⁻'],
      ['K⁺', 'Na⁺', 'SO₃²⁻', 'OH⁻'],
    ]
    examFigure(
      'C2022-天津-8',
      '25 ℃ 时四组候选离子在水中的共存条件',
      (i) => {
        if (!i)
          return (
            mid(23, '25 ℃，每行是一组候选离子') +
            ionRows(ambientGroups, 41, 43) +
            note(226, '每组的酸碱条件是否相同？')
          )
        if (i === 1)
          return (
            mid(22, '每组只要找到一种明显反应就能排除') +
            each(
              [
                [['H⁺', 'ClO⁻'], '生成弱酸 HClO'],
                [['H⁺', 'I⁻', 'NO₃⁻'], '酸性条件下 I⁻ 被氧化'],
                [['Al³⁺', 'HCO₃⁻'], '生成沉淀和 CO₂'],
              ],
              ([pair, s], j) => {
                const y = 48 + 61 * j
                return (
                  ionStrip(
                    y,
                    pair,
                    17,
                    157,
                    pair.map(() => 'bad')
                  ) + t(265, y + 20, s, edge, 13)
                )
              }
            )
          )
        return (
          mid(23, '逐个核对碱性环境中的亚硫酸根') +
          ionStrip(45, ambientGroups[3], 19, 322, ['good', 'good', 'good', 'new']) +
          dim(22, 97, 169, 97, teal) +
          t(96, 127, '相应盐可溶', pine) +
          dim(190, 97, 339, 97, blue) +
          t(263, 127, 'OH⁻ 抑制水解', blue) +
          mid(175, 'SO₃²⁻ + H₂O ⇌ HSO₃⁻ + OH⁻', ink, 15) +
          note(221, '这一组没有使亚硫酸根大量反应的粒子')
        )
      },
      [
        [
          '分别找反应证据',
          raw`氢离子与次氯酸根会生成弱酸。碘离子能被酸性条件下的硝酸根氧化。铝离子和碳酸氢根相互促进水解，生成氢氧化铝沉淀和二氧化碳。`,
        ],
        [
          '判断碱对水解的影响',
          raw`钠盐、钾盐在这里都可溶。亚硫酸根虽能水解，但氢氧根使水解平衡向左移动，亚硫酸根可以大量存在。`,
        ],
      ],
      245
    )
  }

  {
    examFigure(
      'C2022-浙江（6月）-25',
      '鉴别亚硝酸钠和氯化钠样品时的四种证据',
      (i) => {
        if (!i)
          return (
            mid(22, '两种可能的白色样品，不能靠品尝判断') +
            g(80, 72, saltSample()) +
            g(281, 72, saltSample()) +
            t(80, 124, 'NaNO₂', ink, 16) +
            t(281, 124, 'NaCl', ink, 16) +
            t(180, 88, '或', edge) +
            ionStrip(148, ['KClO₃', 'KMnO₄', 'FeCl₂', 'Na₂SO₃']) +
            note(202, '核查原题四种方案中的试剂是否会干扰判断') +
            note(232, '能否从观察到的现象唯一确定样品？')
          )
        if (i === 1)
          return (
            mid(22, '检出 Cl⁻ 能证明原样品是什么吗？') +
            pad(80, 66, '样品为 NaCl', 146) +
            pad(278, 66, '样品为 NaNO₂', 147) +
            t(80, 100, '本来就有 Cl⁻', edge, 13) +
            t(278, 100, 'ClO₃⁻ 被还原可得 Cl⁻', edge, 13) +
            arrow(81, 113, 121, 142, edge) +
            arrow(279, 113, 239, 142, edge) +
            precipitate(180, 212, 97, 68) +
            t(180, 184, 'AgCl', ink) +
            note(242, '两条路径都可能给出白色沉淀')
          )
        return (
          mid(22, '按原题两种候选样品，对照酸性条件下的亚铁盐') +
          each(
            [
              ['NO₂⁻', 'ferric', 'Fe²⁺ 被氧化为 Fe³⁺'],
              ['Cl⁻', 'ferrous', '无此氧化作用'],
            ],
            ([s, c, b], j) => {
              const x = 88 + j * 184
              return t(x, 57, s, ink, 16) + tubePair(x, 145, 'ferrous', c) + t(x, 177, b, edge, 13)
            }
          ) +
          mid(210, '若观察到溶液变黄', edge) +
          band(245, '在两种候选样品中，支持 NaNO₂')
        )
      },
      [
        [
          '先排除试剂造成的干扰',
          raw`氯化钠本身含氯离子。在亚硝酸钠样品中加入氯酸钾，氯酸根被还原也可能给出氯离子。两种情况下都可能出现氯化银沉淀，不能据此直接下结论。`,
        ],
        [
          '用颜色变化辨认',
          raw`按原卷条件，酸性溶液中亚硝酸根能将 $\ce{Fe^2+}$ 氧化为 $\ce{Fe^3+}$，溶液变黄。氯离子本身不能使亚铁离子发生这种转化。这里比较的是题设两种样品，不能把变黄当成任何混合物中亚硝酸根的专属证据。`,
        ],
      ],
      267
    )
    const inSolution = [
      ['Ag⁺', 'Cu²⁺', 'NO₃⁻', 'SO₃²⁻'],
      ['Fe³⁺', 'I⁻', 'Ba²⁺', 'HCO₃⁻'],
      ['SO₄²⁻', 'NH₄⁺', 'Br⁻', 'H⁺'],
      ['K⁺', 'Cl⁻', 'Na⁺', 'CO₃²⁻'],
    ]
    examFigure(
      'C2022-湖北-4',
      '氨水、氯化钠、醋酸、硝酸银四种溶液中的离子组',
      (i) => {
        if (!i)
          return (
            mid(24, '四种给定溶液浓度均为 0.1 mol·L⁻¹') +
            ionRows(inSolution, 42, 44, ['氨水', 'NaCl', '醋酸', 'AgNO₃']) +
            note(237, '每行都要同时考虑左侧的溶液条件')
          )
        if (i === 1)
          return (
            mid(24, '先检查给定溶液与候选离子的作用') +
            each(
              [
                [['Ag⁺', 'NH₃'], '氨分子可与银离子配位'],
                [['Ag⁺', 'Cl⁻'], '硝酸银中的 Ag⁺ 可沉淀 Cl⁻'],
              ],
              ([ions, s], j) => {
                const y = 47 + 65 * j
                return ionStrip(y, ions, 15, 128, ['new', 'bad']) + t(248, y + 20, s, edge, 13)
              }
            ) +
            cell(180, 182, 298, '再检查候选离子之间是否反应', edge, ice) +
            mid(228, '2Fe³⁺ + 2I⁻ → 2Fe²⁺ + I₂', brick, 16)
          )
        return (
          mid(23, '醋酸溶液中还有哪些离子？') +
          mid(64, 'CH₃COOH ⇌ H⁺ + CH₃COO⁻', ink, 16) +
          ionStrip(100, inSolution[2], 16, 328, ['good', 'good', 'good', 'new']) +
          arrow(307, 152, 142, 152, teal) +
          mid(190, '酸性条件抑制 NH₄⁺ 水解', pine) +
          note(231, '题中这组离子与醋酸之间也没有明显反应')
        )
      },
      [
        [
          '分两轮找冲突',
          raw`先看给定溶液，氨分子能与银离子、铜离子配位，硝酸银中的银离子会与氯离子形成沉淀。再看组内，三价铁离子可以氧化碘离子，不会因为溶液含氯化钠而停止。`,
        ],
        [
          '保留醋酸中的组合',
          raw`醋酸是弱酸。题给酸性环境不妨碍硫酸根、铵根、溴离子和氢离子大量共存。这里的 $0.1\ \mathrm{mol\,L^{-1}}$ 是给定醋酸溶液的浓度，并非氢离子浓度。`,
        ],
      ],
      259
    )
    examFigure(
      'C2022-重庆-4',
      '原混合液中的六种离子与四种加入物',
      (i) => {
        if (!i)
          return (
            mid(23, '混合溶液中已有的离子') +
            vessel(180, 154, 288, 117, 0.86, '#fae8a7', '', false) +
            ionStrip(68, ['K⁺', 'Al³⁺', 'Fe³⁺'], 57, 246) +
            ionStrip(106, ['Ba²⁺', 'Cl⁻', 'NO₃⁻'], 57, 246) +
            ionStrip(182, ['ZnSO₄', 'Fe 粉', 'NH₃', 'CO₂']) +
            note(243, '分别加入哪一种，不影响上述离子大量共存？')
          )
        if (i === 1)
          return (
            mid(24, '三种加入物各会消耗什么离子？') +
            each(
              [
                [crystalGroup(), 'ZnSO₄', 'Ba²⁺', '生成 BaSO₄ 沉淀'],
                [saltSample(graphite), 'Fe 粉', 'Fe³⁺', '还原为 Fe²⁺'],
                [ammonia(), 'NH₃', 'Al³⁺ 等', '生成氢氧化物沉淀'],
              ],
              ([art, a, b, s], j) => {
                const y = 66 + 69 * j
                return (
                  g(46, y, art, 0, 0.89) +
                  t(110, y + 5, a, ink) +
                  arrow(145, y, 190, y, edge) +
                  t(262, y - 5, b, brick) +
                  t(262, y + 20, s, edge, 13)
                )
              }
            )
          )
        return (
          mid(23, '通入 CO₂ 为什么不直接得到 BaCO₃？') +
          co2(74, 78, 15) +
          t(157, 84, '+ H₂O', edge) +
          t(210, 84, '⇌', edge, 18) +
          pad(275, 83, 'H₂CO₃', 97) +
          mid(129, 'H₂CO₃ ⇌ H⁺ + HCO₃⁻', ink, 15) +
          mid(160, 'HCO₃⁻ ⇌ H⁺ + CO₃²⁻', ink, 15) +
          note(194, '酸性环境不利于产生大量 CO₃²⁻') +
          band(230, 'Ba²⁺ 等原有离子可以继续大量共存')
        )
      },
      [
        [
          '每项找一个变化',
          raw`硫酸锌带入的硫酸根能与钡离子沉淀。铁粉能发生 $\ce{Fe + 2Fe^3+ -> 3Fe^2+}$。氨溶于水后可使铝离子等形成氢氧化物沉淀。`,
        ],
        [
          '不要把气体看成盐',
          raw`原溶液中铝离子、铁离子水解使溶液呈酸性。二氧化碳与水形成的碳酸是弱酸，第二步电离又受到抑制，不能把通入 $\ce{CO2}$ 当成直接加入大量碳酸根。`,
        ],
      ],
      264
    )
  }

  function ammonia(x = 0, y = 0, k = 1) {
    return g(
      x,
      y,
      ball(-17, 8, 10, pearl) + ball(17, 8, 10, pearl) + ball(0, -7, 15, 'azure') + ball(0, 18, 10, pearl),
      0,
      k
    )
  }
  function flame(x, y, c = '#eecc3f', k = 1) {
    return g(
      x,
      y,
      tile(
        -27,
        -37,
        [
          '.......o......',
          '......oo......',
          '......ooo.....',
          '.....oooo.....',
          '.....ooooo....',
          '....oooooo....',
          '....oohhoo....',
          '...ooohhooo...',
          '...oohhoooo...',
          '..ooohhooooo..',
          '..oohhhhoooo..',
          '..oohwwhhooo..',
          '..oohwwhhhoo..',
          '..oohwwhhhoo..',
          '...ohhwwhho...',
          '...oohhhhoo...',
          '....oooooo....',
        ],
        { o: c, h: '#fff7a4', w: white },
        4
      ),
      0,
      k
    )
  }
  function phStrip(x, y) {
    return g(
      x,
      y,
      panel(-22, -16, 44, 29, 'sand') +
        r(-18, -10, 37, 4, white) +
        each(['#da704e', '#edbe59', '#6ba55e', '#587cbc'], (c, j) => r(-17 + 9 * j, 0, 8, 8, c)) +
        panel(-7, -27, 14, 14, pearl) +
        r(-6, -26, 12, 8, '#e5c880'),
      -14
    )
  }
  {
    examFigure(
      'C2023-天津-3',
      '用四种方法比较碳酸钠和氯化钡',
      (i) => {
        if (!i)
          return (
            mid(22, 'Na₂CO₃ 与 BaCl₂，哪种方法无法鉴别？') +
            cases(
              [
                [flame(1, 1, '#d98d4e', 0.9), '焰色试验'],
                [phStrip(0, 0), 'pH 试纸'],
                [bottle(), '稀氨水'],
                [saltSample(), 'Na₂SO₄'],
              ],
              41,
              89
            )
          )
        if (i === 1)
          return (
            mid(23, '先看焰色和水溶液的酸碱性') +
            each(
              [
                ['Na₂CO₃', '黄色', '#f2cc20', '水解使溶液显碱性'],
                ['BaCl₂', '黄绿色', '#9cc32c', '水溶液接近中性'],
              ],
              ([name, seen, c, d], j) => {
                const x = 88 + 184 * j
                return (
                  t(x, 57, name, ink, 15) +
                  chip(x - 57, 70, 114, 84, graphite[0], 6) +
                  flame(x, 116, c) +
                  t(x, 181, seen, edge) +
                  t(x, 212, d, pine)
                )
              }
            )
          )
        return (
          mid(22, '比较两种试剂的鉴别效果') +
          t(169, 56, 'Na₂CO₃', ink) +
          t(286, 56, 'BaCl₂', ink) +
          each(['Na₂SO₄', '稀氨水'], (s, j) => {
            const y = 121 + 76 * j
            return (
              pad(59, y - 20, s, 86) +
              vessel(169, y, 86, 52, 0.72, 'water', '', false) +
              (j ? vessel(286, y, 86, 52, 0.72, 'water', '', false) : precipitate(286, y, 86, 52))
            )
          }) +
          note(234, '加入稀氨水后均无明显现象，无法鉴别')
        )
      },
      [
        [
          '先看两种独立证据',
          raw`钠的焰色为黄色，钡的焰色为黄绿色。碳酸根水解使碳酸钠溶液显碱性，氯化钡溶液接近中性，测酸碱性也能区分。`,
        ],
        [
          '比较是否产生不同现象',
          raw`硫酸钠使氯化钡溶液产生白色 $\ce{BaSO4}$ 沉淀，遇碳酸钠无明显现象。稀氨水与两者混合都没有可用来区分的特征，正符合“无法鉴别”。`,
        ],
      ],
      257
    )
    const unknowns = ['NaClO', 'Ba(OH)₂', 'Al₂(SO₄)₃']
    examFigure(
      'C2023-山东-6',
      '用一种方法鉴别三种浓度均为 0.1 mol·L⁻¹ 的溶液',
      (i) => {
        if (!i)
          return (
            mid(23, '浓度均为 0.1 mol·L⁻¹') +
            each(unknowns, (s, j) => {
              const x = 65 + 115 * j
              return solution(x, 123, s, 97, 76)
            }) +
            ionStrip(138, ['测 pH', '酚酞', 'KI', 'Na₂CO₃']) +
            note(188, 'KI 为 0.1 mol·L⁻¹，Na₂CO₃ 为饱和溶液') +
            note(224, '只用一种方法，哪种不能将三者逐一区分？')
          )
        if (i === 1)
          return (
            mid(22, '三种溶液浓度相同，pH 却不相同') +
            arrow(36, 65, 327, 65, edge) +
            t(58, 51, 'pH 小', edge, 13) +
            t(300, 51, 'pH 大', edge, 13) +
            each(
              [
                ['Al₂(SO₄)₃', '酸性', 'Al³⁺ 水解'],
                ['NaClO', '碱性', 'ClO⁻ 水解'],
                ['Ba(OH)₂', '碱性更强', '强碱电离'],
              ],
              ([a, b, c], j) => {
                const x = 66 + j * 114
                return pad(x, 105, a, 105, j ? blue : brick) + t(x, 145, b, edge) + t(x, 171, c, edge, 13)
              }
            ) +
            note(217, '只示意大小顺序，位置间距不代表 pH 差值')
          )
        return (
          mid(23, '碘化钾能否把后两种溶液区分开？') +
          each(unknowns, (s, j) => {
            const x = 65 + j * 115
            return (
              t(x, 64, s, ink) +
              arrow(x, 78, x, 108, edge) +
              t(x + 25, 101, 'KI', edge, 13) +
              (j ? vessel(x, 172, 82, 54, 0.75, 'water', '', false) : pad(x, 151, '可发生氧化', 99, blue))
            )
          }) +
          dim(138, 189, 334, 189, brick) +
          t(236, 218, '都无明显特征', brick)
        )
      },
      [
        [
          '先找能区分的证据',
          raw`氢氧化钡是强碱。次氯酸钠中的次氯酸根水解使溶液显碱性，硫酸铝中的铝离子水解使溶液显酸性。按题给相同浓度比较，测定 $\mathrm{pH}$ 有助于区分三者。`,
        ],
        [
          '检验能否逐一区分',
          raw`次氯酸根可氧化碘离子。但向氢氧化钡和硫酸铝溶液中分别加入碘化钾时，都没有明显的特征现象。即使认出了第一种，另两种仍分不开。`,
        ],
      ],
      244
    )
    examFigure(
      'C2023-湖南-7',
      '四组试剂交换滴加顺序前后的比较',
      (i) => {
        if (!i)
          return (
            mid(22, '交换滴加顺序，各溶液均为 0.1 mol·L⁻¹') +
            each(
              [
                ['氨水', 'AgNO₃'],
                ['NaOH', 'Al₂(SO₄)₃'],
                ['H₂C₂O₄', '酸性 KMnO₄'],
                ['KSCN', 'FeCl₃'],
              ],
              ([a, b], j) => {
                const y = 59 + 43 * j
                return (
                  pad(80, y, a, 129) +
                  arrow(155, y - 10, 205, y - 10, edge) +
                  arrow(205, y + 2, 155, y + 2, edge) +
                  pad(280, y, b, 129)
                )
              }
            ) +
            note(236, '找出先后顺序对现象影响不明显的一组')
          )
        if (i === 1)
          return (
            mid(23, '以强碱和铝盐为例，先看最初几滴') +
            each(
              [
                ['少量 NaOH', 'Al³⁺ 过量', '出现白色沉淀'],
                ['少量铝盐', 'OH⁻ 过量', '可形成可溶配离子'],
              ],
              ([a, b, c], j) => {
                const x = 88 + 184 * j
                return (
                  t(x, 58, a, ink) +
                  arrow(x, 70, x, 97, edge) +
                  (j ? solution(x, 171, b, 131, 71) : precipitate(x, 171, 131, 71) + t(x, 140, b, ink)) +
                  t(x, 203, c, j ? pine : edge)
                )
              }
            ) +
            note(238, '关键在于刚滴入时哪一种试剂大量过剩')
          )
        return (
          mid(23, '交换顺序仍能形成红色配合物') +
          each(
            [
              ['KSCN', 'FeCl₃'],
              ['FeCl₃', 'KSCN'],
            ],
            ([a, b], j) => {
              const x = 88 + 184 * j
              return (
                t(x, 54, '滴入 ' + a, ink) +
                arrow(x, 66, x, 92, edge) +
                vessel(x, 161, 120, 65, 0.72, '#bd4d40', '', false) +
                t(x, 190, '原有 ' + b, edge)
              )
            }
          ) +
          note(233, 'Fe³⁺ 与 SCN⁻ 接触即可显色')
        )
      },
      [
        [
          '比较起始过量的试剂',
          raw`向铝盐溶液滴碱，最初能观察到氢氧化铝沉淀。反过来把少量铝盐滴到大量强碱中，铝能以 $\ce{[Al(OH)4]-}$ 形式存在。氨水和银盐的现象也会受到过量氨的影响。`,
        ],
        [
          '寻找同一种特征现象',
          raw`$\ce{Fe^3+}$ 和 $\ce{SCN-}$ 接触就能形成显红色的配合物。改变滴加顺序时，两边都有这一特征。图中同色只表示都会显红色，不要求配合物浓度完全相同。`,
        ],
      ],
      261
    )
  }

  {
    const iodineSolid = ['#130f1c', '#241a31', '#352247', '#493754', '#746183', '#9789af']
    function iodideTube(x, y, j) {
      const liquid = ['#d5ac70', '#92502e', 'water'][j]
      return vessel(
        x,
        y,
        91,
        83,
        0.82,
        liquid,
        (j < 2 ? rep(j === 0 ? 5 : 2, (n) => ball(14 + n * 12, 72 - 5 * (n % 2), 6, iodineSolid)) : '') +
          (j === 1 ? ball(73, 71, 6, zinc) : ''),
        false
      )
    }
    examFigure(
      'C2023-辽宁-13',
      '碘与水混合并加入锌粒后的连续颜色变化',
      (i) => {
        if (!i)
          return (
            mid(22, '0.4 g I₂ 与 10 mL 水振荡，再加入 0.2 g Zn') +
            each(
              [
                ['浅棕色', '紫黑色晶体'],
                ['颜色加深', '加入锌后'],
                ['溶液褪色', '碘晶体消失'],
              ],
              ([a, b], j) => {
                const x = 62 + 118 * j
                return (
                  iodideTube(x, 135, j) +
                  t(x, 170, a, ink) +
                  t(x, 199, b, edge, 13) +
                  (j ? arrow(x - 70, 93, x - 50, 93, edge, 1.7, 6) : '')
                )
              }
            ) +
            note(237, '已知 I₃⁻(aq) 呈棕色，图中只追踪碘的变化')
          )
        if (i === 1)
          return (
            mid(23, '水中先有少量 I₂ 溶解，加入 Zn 后有 I⁻ 生成') +
            mid(65, 'Zn + I₂ → Zn²⁺ + 2I⁻', ink, 16) +
            arrow(249, 82, 249, 122, edge) +
            each([-1, 1], (j) => atom(64 + 16 * j, 141, 'I', purpleI, 14)) +
            t(109, 146, '+', edge) +
            pad(142, 146, 'I⁻', 45) +
            t(198, 147, '⇌', edge, 18) +
            each([-1, 0, 1], (j) => atom(270 + 34 * j, 141, 'I', purpleI, 14)) +
            t(328, 127, '−', ink, 16) +
            mid(194, 'I₂(aq) + I⁻ ⇌ I₃⁻(aq)', pine, 16) +
            note(239, '有色的 I₃⁻ 增多，溶液颜色加深')
          )
        return (
          mid(24, '继续反应时，溶液中的碘不断被还原') +
          g(47, 72, grains(8, iodineSolid)) +
          arrow(84, 72, 126, 72, edge) +
          pad(178, 77, 'I₂(aq)', 83) +
          arrow(232, 72, 273, 72, teal) +
          t(251, 58, 'Zn', edge, 13) +
          pad(315, 77, '2I⁻', 55, pine) +
          t(49, 114, 'I₂(s)', ink) +
          t(180, 114, '溶解平衡右移', pine) +
          mid(160, 'I₃⁻ + Zn → 3I⁻ + Zn²⁺', ink, 16) +
          note(200, '有色的碘物种最终转化成无色的碘离子') +
          band(243, '没有置换出另一种单质，不能归为置换反应', brick, warm, 13)
        )
      },
      [
        [
          '寻找碘离子的来源',
          raw`碘在水中溶解度小，最初还有紫黑色晶体。加入锌后，部分碘被还原成 $\ce{I-}$。这些碘离子又与溶解的碘结合成棕色的 $\ce{I3-}$，使溶液颜色加深。`,
        ],
        [
          '串起溶解和褪色',
          raw`$\ce{I2(aq)}$ 被消耗，晶体不断溶解。按题给质量，$0.2\ \mathrm g$ 锌足以还原 $0.4\ \mathrm g$ 碘，最终碘单质和三碘离子都转化为无色的碘离子。发生了氧化还原反应，但没有生成另一种单质。`,
        ],
      ],
      265
    )
    examFigure(
      'C2024-江西-14',
      '白色混合物分别遇水、稀盐酸和氢氧化钠溶液的观察记录',
      (i) => {
        if (!i)
          return (
            mid(22, '三份白色样品，分别加入足量试剂并微热') +
            each(
              [
                ['蒸馏水', '白色残渣', '有刺激性气味'],
                ['稀盐酸', '白色残渣', '无味'],
                ['NaOH', '无残渣', '有刺激性气味'],
              ],
              ([a, b, c], j) => {
                const x = 64 + 116 * j
                return (
                  t(x, 59, a, ink) +
                  (j === 2
                    ? vessel(x, 142, 88, 67, 0.81, 'water', bubbles(44, 51, 6), false)
                    : vessel(
                        x,
                        142,
                        88,
                        67,
                        0.81,
                        'water',
                        bubbles(44, 48, 6) + sediment(4, 64, 80, 12, white, gray),
                        false
                      )) +
                  t(x, 174, b, ink) +
                  t(x, 203, c, edge, 13)
                )
              }
            ) +
            note(245, '三组气体均无色，气味为题给记录')
          )
        if (i === 1)
          return (
            mid(23, '先从稀盐酸组辨认气体与残渣') +
            vessel(
              70,
              144,
              110,
              94,
              0.81,
              'water',
              bubbles(51, 67, 9) + sediment(4, 91, 102, 15, white, gray),
              false
            ) +
            arrow(80, 82, 155, 65, edge) +
            t(248, 64, '无色无味的 CO₂', pine) +
            arrow(102, 136, 155, 145, edge) +
            t(247, 152, '白色残渣 AgCl', pine) +
            t(248, 95, '支持有 Na₂CO₃', edge, 13) +
            t(248, 181, '支持有 AgNO₃', edge, 13) +
            note(233, '若有 Na₂SO₃，遇酸还应考虑有刺激性气味的 SO₂')
          )
        return (
          mid(22, '现有三组记录能排除氧化铝吗？') +
          each(
            [
              ['水', '不溶', '可留在残渣'],
              ['酸', '溶解', '不干扰 AgCl'],
              ['强碱', '溶解', '可无残渣'],
            ],
            ([s, v, b], j) => {
              const x = 64 + 116 * j
              return (
                t(x, 62, s, edge) +
                (j
                  ? solution(x, 144, j === 1 ? 'Al³⁺' : '[Al(OH)₄]⁻', 101, 64)
                  : precipitate(x, 144, 92, 65) + t(x, 119, 'Al₂O₃', ink)) +
                t(x, 173, v, pine) +
                t(x, 198, b, edge, 13)
              )
            }
          ) +
          band(243, '三种情形都相容，只能说明可能含 Al₂O₃')
        )
      },
      [
        [
          '先找有特征的证据',
          raw`按题给候选物，遇足量稀盐酸产生无色无味气体，指向碳酸盐。酸中仍有白色残渣，考虑硝酸银与盐酸形成的氯化银。另看强碱组，有刺激性气味的气体支持存在铵盐。`,
        ],
        [
          '验证“可能含有”',
          raw`单独考察若有 $\ce{Al2O3}$ 会怎样。它在水中难溶，可与盐酸及足量强碱反应而溶解。三个现象都不排斥它。水中的白色残渣也可能有别的来源，不能由此断定一定有它。`,
        ],
      ],
      264
    )
  }

  function ionRack(groups, heads, inks = [], top = 16, h = 100) {
    return each(groups, (group, j) => {
      const x = 11 + 174 * (j % 2),
        y = top + (h + 7) * Math.floor(j / 2)
      const [text, c] = heads[j]
      return scene(
        x,
        y,
        164,
        h,
        t(x + 82, y + 20, text, c || edge) +
          ionStrip(y + 29, group.slice(0, 2), x + 7, 150, inks[j]?.slice(0, 2), 26) +
          ionStrip(y + 61, group.slice(2), x + 7, 150, inks[j]?.slice(2), 26),
        j % 3 ? '#e8f2ee' : '#edf1ee'
      )
    })
  }
  function ammineAg(x, y) {
    return g(
      x,
      y,
      l(-94, 0, 94, 0, edge, 2.7) +
        each([-94, 94], (u) => cell(u, 5, 61, u < 0 ? 'H₃N' : 'NH₃', blue, ice, 16)) +
        atom(0, 0, 'Ag', zinc, 18) +
        p('M-124 -28H-134V28H-124M124 -28H134V28H124', edge, 2.2) +
        t(147, -23, '+', ink, 16)
    )
  }
  const phenolViolet = '#81518d'
  {
    const q68 = [
      ['H⁺', 'I⁻', 'Ba²⁺', 'NO₃⁻'],
      ['Fe³⁺', 'K⁺', 'CN⁻', 'Cl⁻'],
      ['Na⁺', 'SiO₃²⁻', 'Br⁻', 'Ca²⁺'],
      ['NH₄⁺', 'SO₄²⁻', 'CH₃COO⁻', 'HCO₃⁻'],
    ]
    examFigure(
      'C2024-浙江（1月）-5',
      '四组水溶液离子能否大量共存',
      (i) => {
        if (!i)
          return (
            ionRack(q68, [['第一组'], ['第二组'], ['第三组'], ['第四组']]) +
            note(251, '各组独立判断，图中只表示种类')
          )
        if (i === 1)
          return (
            mid(22, '分三种作用检查离子组') +
            each(
              [
                ['酸性氧化', 'H⁺、I⁻、NO₃⁻', 'I⁻ 可被氧化'],
                ['配位', 'Fe³⁺、CN⁻', '游离离子被消耗'],
                ['沉淀', 'Ca²⁺、SiO₃²⁻', '难溶的硅酸钙'],
              ],
              ([a, b, c], j) => {
                const y = 58 + 69 * j
                return pad(66, y + 9, a, 91, brick) + t(230, y, b, ink, 16) + t(230, y + 25, c, edge, 14)
              }
            )
          )
        return (
          mid(23, '有水解平衡的离子能大量共存吗？') +
          ionStrip(43, q68[3]) +
          mid(115, 'NH₄⁺ + H₂O ⇌ NH₃·H₂O + H⁺', ink, 15) +
          mid(157, 'CH₃COO⁻ + H₂O ⇌ CH₃COOH + OH⁻', ink, 15) +
          note(202, '铵根、乙酸根的水解程度都较小') +
          band(243, '这组离子可以在水溶液中大量共存')
        )
      },
      [
        [
          '找出足以消耗离子的作用',
          raw`碘离子可被酸性溶液中的硝酸根氧化。$\ce{Fe^3+}$ 能与氰根形成稳定配合物。钙离子与硅酸根能生成难溶的硅酸钙。每种作用都能使相应的游离离子减少。`,
        ],
        [
          '判断是否会大量消耗',
          raw`铵根与乙酸根分别会水解，但在这里反应程度有限。它们能与硫酸根、碳酸氢根一起大量存在。不能看见两种离子都能水解，就认定一定不能共存。`,
        ],
      ],
      266
    )
    const media = [
      ['K⁺', 'Na⁺', 'SO₄²⁻', 'NO₃⁻'],
      ['Na⁺', 'Ba²⁺', 'NO₃⁻', 'HCO₃⁻'],
      ['Fe²⁺', 'H⁺', 'Cl⁻', 'Br⁻'],
      ['NH₄⁺', 'Fe²⁺', 'Cl⁻', 'SO₄²⁻'],
    ]
    examFigure(
      'C2024-重庆-2',
      '常温下四种指定溶液各自对应的候选离子',
      (i) => {
        if (!i)
          return (
            ionRack(media, [['氨水'], ['稀硫酸'], ['高锰酸钾溶液'], ['偏铝酸钠溶液']]) +
            note(247, '将溶液本身含有的粒子也纳入判断')
          )
        if (i === 1)
          return (
            mid(22, '稀硫酸这一组有两处独立冲突') +
            each(
              [
                ['SO₄²⁻', 'Ba²⁺'],
                ['H⁺', 'HCO₃⁻'],
              ],
              ([a, b], j) => {
                const x = 87 + 186 * j
                return (
                  pad(x, 61, a, 102, blue) +
                  t(x, 93, '与 ' + b, ink) +
                  arrow(x, 105, x, 132, edge) +
                  (j
                    ? vessel(x, 201, 94, 63, 0.76, 'water', bubbles(45, 50, 6), false)
                    : precipitate(x, 201, 94, 63)) +
                  t(x, 233, j ? '生成 CO₂' : '沉淀 BaSO₄', brick)
                )
              }
            )
          )
        return (
          mid(23, '其余三种溶液分别看什么？') +
          each(
            [
              ['KMnO₄', '酸性环境下可氧化 Fe²⁺'],
              ['偏铝酸钠', '碱性环境不利于 Fe²⁺ 存在'],
            ],
            ([a, b], j) => {
              const y = 62 + 43 * j
              return pad(66, y, a, 104) + t(233, y, b, brick, 14)
            }
          ) +
          t(180, 150, '氨水中', pine) +
          ionStrip(
            167,
            media[0],
            15,
            330,
            media[0].map(() => 'good')
          ) +
          note(237, '钠盐、钾盐在此可溶，与氨水无明显反应')
        )
      },
      [
        [
          '补上介质本身的离子',
          raw`把稀硫酸中的 $\ce{H+}$ 和 $\ce{SO4^2-}$ 一并考虑。钡离子形成硫酸钡沉淀，碳酸氢根又和氢离子反应生成二氧化碳和水。仅凭其中一处就能排除。`,
        ],
        [
          '比较另三种环境',
          raw`题给的高锰酸钾一组含氢离子和亚铁离子，能发生氧化还原反应。原卷所列偏铝酸钠溶液呈碱性，亚铁离子会形成沉淀。氨水一组的四种离子则可以大量共存。`,
        ],
      ],
      259
    )
    examFigure(
      'C2025-天津-3',
      '含硫化物、亚硫酸盐、镁盐和银氨配离子的离子组',
      (i) => {
        if (!i)
          return (
            mid(23, '比较四组离子在水溶液中的共存情况') +
            ionRows(
              [
                ['Al³⁺', 'Na⁺', 'S²⁻', 'MnO₄⁻'],
                ['Fe²⁺', 'H⁺', 'SO₃²⁻', 'Br⁻'],
                ['NH₄⁺', 'Mg²⁺', 'OH⁻', 'I⁻'],
              ],
              46,
              43
            ) +
            ionStrip(175, ['[Ag(NH₃)₂]⁺'], 16, 133) +
            ionStrip(175, ['K⁺', 'OH⁻', 'Cl⁻'], 154, 190) +
            note(243, '注意括号中的配体也属于离子的一部分')
          )
        if (i === 1)
          return (
            mid(23, '先看三种会明显改变离子浓度的反应') +
            each(
              [
                ['Al³⁺', 'S²⁻', '相互促进水解'],
                ['H⁺', 'SO₃²⁻', '酸化会生成 SO₂'],
                ['Mg²⁺', 'OH⁻', '有 Mg(OH)₂ 沉淀'],
              ],
              ([a, b, c], j) => {
                const y = 60 + 62 * j
                return ionStrip(y - 19, [a, b], 14, 158, ['bad', 'bad']) + t(261, y + 1, c, edge)
              }
            ) +
            note(240, '第一组中还应注意高锰酸根的氧化性')
          )
        return (
          mid(23, '银以配离子的形式存在') +
          ammineAg(174, 92) +
          t(180, 150, 'NH₃ 充足时，游离 Ag⁺ 浓度可很低', pine) +
          ionStrip(171, ['K⁺', 'OH⁻', 'Cl⁻'], 31, 298, ['good', 'good', 'good']) +
          note(238, '判断 AgCl 是否析出，要看游离离子的浓度')
        )
      },
      [
        [
          '检查水解、气体与沉淀',
          raw`铝离子和硫离子相互促进水解。亚硫酸根在酸性环境中会大量转化。镁离子与氢氧根则会生成氢氧化镁沉淀。`,
        ],
        [
          '辨清配离子和游离银离子',
          raw`二氨合银离子中的银与两个氨分子配位。游离 $\ce{Ag+}$ 的浓度可以很小，在氨足够多的条件下可与氯离子等共存。判断氯化银是否析出，应看游离 $\ce{Ag+}$ 与 $\ce{Cl-}$ 的浓度。`,
        ],
      ],
      261
    )
    const wasteGroups = [
      ['H⁺', 'Cu²⁺', 'NO₃⁻', 'NO'],
      ['H⁺', 'Na⁺', 'SO₄²⁻', 'HSO₃⁻'],
      ['H⁺', 'K⁺', 'Mn²⁺', 'Cl⁻'],
      ['H⁺', 'Fe²⁺', 'Cl⁻', 'H₂O₂'],
    ]
    examFigure(
      'C2025-安徽-8',
      '四种气体制备实验的废液与候选粒子',
      (i) => {
        if (!i)
          return (
            mid(22, '按气体种类对照废液中的候选粒子') +
            ionRows(wasteGroups, 42, 45, ['NO', 'SO₂', 'Cl₂', 'O₂']) +
            note(242, '既要看反应生成了什么，也要看能否留在废液中')
          )
        if (i === 1)
          return (
            mid(22, '排查不易在废液中大量保留的粒子') +
            each(
              [
                ['NO', '在水中的溶解度很小'],
                ['HSO₃⁻', '遇过量酸会转化为 SO₂ 等'],
                ['Fe²⁺', '可被 H₂O₂ 氧化'],
              ],
              ([s, a], j) => {
                const y = 66 + 63 * j
                return pad(66, y, s, 101, brick) + t(232, y, a, edge)
              }
            ) +
            note(239, '前两组考虑气体逸出，末组考虑继续反应')
          )
        return (
          mid(22, '制氯气后的废液可能剩下哪些离子？') +
          ionStrip(42, ['盐酸', 'KMnO₄'], 20, 320) +
          each(
            [
              [['H⁺', 'Cl⁻'], '若盐酸过量'],
              [['K⁺', 'Mn²⁺'], '锰被还原'],
            ],
            ([items, n], j) => {
              const x = 92 + 176 * j
              return (
                arrow(x, 82, x, 130, teal) +
                ionStrip(144, items, x - 76, 152, ['good', 'good']) +
                t(x, 201, n, edge)
              )
            }
          ) +
          note(239, 'K⁺ 未参与氧化还原，四种离子可以共存')
        )
      },
      [
        [
          '查生成物和后续反应',
          raw`一氧化氮难溶于水，不易大量滞留。亚硫酸氢根不能与大量氢离子共存。双氧水有氧化性，能氧化二价铁。题目问的是反应后的废液。`,
        ],
        [
          '分别追踪两种试剂',
          raw`在该酸性反应中，高锰酸根被还原成 $\ce{Mn^2+}$，钾离子留在溶液中。若盐酸过量，仍有较多 $\ce{H+}$ 和 $\ce{Cl-}$。因此图示四种离子有可能在废液中大量存在。`,
        ],
      ],
      261
    )
    examFigure(
      'C2025-江西-11',
      '紫色溶液 Z 的酸碱性和三支试管中的证据',
      (i) => {
        if (!i)
          return (
            mid(23, 'X、Y 分别含两种、三种前四周期元素') +
            vessel(90, 100, 93, 54, 0.79, phenolViolet, '', false) +
            label(90, 83, '混合液 Z', ink, 14) +
            r(180, 55, 18, 44, '#c94749') +
            r(180, 55, 18, 10, ivory) +
            t(270, 84, 'pH 试纸显红色', edge) +
            each(
              [
                ['H₂O₂', '大量气泡', '紫色褪去'],
                ['AgNO₃', '白色沉淀', ''],
                ['溴水', '白色沉淀', ''],
              ],
              ([s, a, b], j) => {
                const x = 64 + j * 116
                return (
                  t(x, 132, s, ink) +
                  arrow(x, 141, x, 168, edge) +
                  t(x, 196, a, edge) +
                  (b ? t(x, 221, b, edge) : '')
                )
              }
            ) +
            note(253, '三种试剂分别加入不同试管')
          )
        if (i === 1)
          return (
            mid(23, '先把两个白色沉淀分开解释') +
            each(
              [
                ['AgNO₃', '考虑 AgCl', '提示有 Cl⁻'],
                ['溴水', '考虑三溴苯酚', '提示有酚类'],
              ],
              ([s, a, b], j) => {
                const x = 91 + 178 * j
                return (
                  t(x, 60, s, ink) + precipitate(x, 148, 113, 68) + t(x, 182, a, edge) + t(x, 211, b, pine)
                )
              }
            ) +
            note(245, '图中仅示意沉淀，不根据上层液体的颜色推断')
          )
        return (
          mid(23, '再用紫色和酸性复查推断') +
          pad(73, 66, '苯酚', 100) +
          pad(284, 66, 'Fe³⁺', 111) +
          arrow(98, 84, 147, 119, teal) +
          arrow(262, 84, 213, 119, teal) +
          vessel(180, 193, 137, 75, 0.82, phenolViolet, '', false) +
          label(180, 166, '紫色', ink) +
          note(229, 'Fe³⁺ 水解使溶液呈酸性，与 pH 试纸记录相符')
        )
      },
      [
        [
          '交叉解释沉淀',
          raw`酸性溶液遇硝酸银产生白色沉淀，先考虑氯离子。溴水使含酚的溶液生成白色三溴苯酚。两支试管的白色沉淀未必是同一种物质。`,
        ],
        [
          '寻找共同解释',
          raw`将沉淀证据与原溶液的紫色合看，苯酚和三价铁离子的显色反应能够解释紫色，铁盐水解又能解释酸性。氯化铁与苯酚分别含两种和三种元素，也与题设相符。整理版选项不全，此处只推断可见证据。`,
        ],
      ],
      272
    )
  }

  function pairedBeakers(x, y, two, sameHeight = 61, w = 78) {
    const [a, b, c, d] = two
    return (
      (a
        ? vessel(x - 66, y, w, sameHeight, 0.79, 'water', a, false)
        : vessel(x - 66, y, w, sameHeight, 0.79, 'water', '', false)) +
      (b
        ? vessel(x + 66, y, w, sameHeight, 0.79, 'water', b, false)
        : vessel(x + 66, y, w, sameHeight, 0.79, 'water', '', false)) +
      t(x - 66, y + 24, c, edge) +
      t(x + 66, y + 24, d, edge)
    )
  }
  function litmus(x, y, blueish = false) {
    return g(
      x,
      y,
      r(-8, -24, 16, 48, graphite[0]) +
        r(-7, -23, 14, 46, blueish ? '#3673a7' : '#c74752') +
        r(-5, -19, 3, 35, blueish ? '#6099bf' : '#de6874')
    )
  }
  function pipette(x, y, col = 'water', k = 1) {
    return g(
      x,
      y,
      g(
        0,
        0,
        p('M-4 -31H4V-9L2 -3H-2L-4 -9Z', glass, 1.6, clear) +
          r(-3, -22, 6, 15, colors[col] || col) +
          r(-2, -25, 2, 14, white) +
          panel(-7, -48, 14, 19, 'rose') +
          r(-8, -33, 16, 4, graphite[0]),
        17
      ) + p('M0 1L-3 8V11H3V8Z', glass, 1.2, colors[col] || col),
      0,
      k
    )
  }
  {
    const hydroxideWhite = () => sediment(4, 58, 70, 15, white, gray)
    examFigure(
      'C2025-海南-5',
      '湿润试纸、氨水、碳酸钠溶液和水的鉴别对象',
      (i) => {
        if (!i)
          return (
            mid(23, '左侧的材料能否一步鉴别右侧两种物质？') +
            each(
              [
                ['湿润 pH 试纸', 'HCl', 'NH₃'],
                ['氨水', 'MgSO₄', 'Al₂(SO₄)₃'],
                ['Na₂CO₃ 溶液', '乙酸', '乙二醇'],
                ['水', '乙酸乙酯', '1,2-二溴乙烷'],
              ],
              ([n, a, b], j) => {
                const y = 69 + 48 * j
                return t(62, y, n, edge, 14) + pad(167, y, a, 93) + pad(284, y, b, 122)
              }
            )
          )
        if (i === 1)
          return (
            mid(23, '以加水后分层为例，比较有机层的位置') +
            each(
              [
                ['乙酸乙酯', true],
                ['1,2-二溴乙烷', false],
              ],
              ([s, above], j) => {
                const x = 87 + 186 * j
                return (
                  t(x, 58, s, ink) +
                  vessel(
                    x,
                    165,
                    127,
                    88,
                    0.85,
                    'water',
                    r(3, above ? 14 : 49, 121, 35, '#fff8e9') + l(4, 49, 123, 49, gray, 1.4),
                    false
                  ) +
                  t(x, above ? 114 : 151, '有机层', edge) +
                  t(x, above ? 151 : 114, '水层', blue)
                )
              }
            ) +
            note(210, '底色只区分液层，两种有机物本身均无色')
          )
        return (
          mid(24, '氨水遇两种盐时，沉淀能否区分？') +
          t(180, 61, '氨水', ink) +
          arrow(153, 69, 109, 100, edge) +
          arrow(207, 69, 250, 100, edge) +
          pairedBeakers(180, 170, [hydroxideWhite(), hydroxideWhite(), 'Mg(OH)₂', 'Al(OH)₃']) +
          band(232, '均为白色，氨水过量时仍都不溶')
        )
      },
      [
        [
          '比较物质性质',
          raw`乙酸乙酯和 1,2-二溴乙烷都不易溶于水，分层后前者在上层，后者在下层。另两组中，湿润的试纸可辨酸碱，碳酸钠遇乙酸产生气泡，遇乙二醇则无此现象。`,
        ],
        [
          '注意氨水是弱碱',
          raw`镁盐、铝盐分别遇氨水都生成白色氢氧化物沉淀。氢氧化铝能溶于过量强碱，但不溶于过量氨水。因此原题给出的鉴别手段不能区分这两种盐。`,
        ],
      ],
      254
    )
    const moist = (blueish = false) =>
      tube(0, 36, 'water', 75, 36, 0.35, g(0, -55, litmus(0, 0, blueish), 0, 0.72)) +
      panel(-22, -42, 44, 10, 'sand')
    const reactants = (kind) => {
      const c = kind === 1 ? 'cu' : kind === 2 ? 'water' : 'perm'
      if (kind === 3) return g(0, 0, moist(), 0, 0.86)
      if (!kind)
        return tube(0, 32, c, 58, 24, 0.68) + p('M-28 -35H-2V14', edge, 4) + p('M-28 -35H-2V14', clear, 1.6)
      return tube(0, 35, c, 52, 23, 0.68) + pipette(0, -23, kind === 2 ? 'ferric' : 'water', 0.47)
    }
    examFigure(
      'C2025-湖南-2',
      '四组试管中气体、溶液和试纸的初始颜色',
      (i) => {
        if (!i)
          return (
            cases(
              [
                [reactants(0), '乙烯', '酸性 KMnO₄'],
                [reactants(1), 'KOH', 'CuSO₄ 溶液'],
                [reactants(2), 'FeCl₃', '苯酚稀溶液'],
                [reactants(3), '浓氨水', '湿润红石蕊'],
              ],
              11,
              104
            ) + note(251, '对照试剂的初始颜色，核查题给变化')
          )
        if (i === 1)
          return (
            mid(23, '先核对褪色、显色和试纸变色') +
            tubePair(79, 114, 'perm', 'water') +
            tubePair(79, 203, 'water', phenolViolet) +
            t(237, 86, '乙烯使酸性 KMnO₄ 褪色', edge, 14) +
            t(237, 174, '苯酚遇 Fe³⁺ 显紫色', edge) +
            g(48, 247, litmus(0, 0), 90, 0.72) +
            arrow(73, 247, 98, 247, edge) +
            g(124, 247, litmus(0, 0, true), 90, 0.72) +
            t(237, 252, '氨使湿润红石蕊变蓝', edge)
          )
        return (
          mid(24, 'CuSO₄ 溶液中滴入 KOH') +
          tubePair(180, 132, 'cu', '#d8f1fa', tubeBottom('#3294cf', 23)) +
          mid(168, 'Cu²⁺ + 2OH⁻ → Cu(OH)₂↓', ink, 16) +
          mid(203, '蓝色沉淀，铜仍为 +2 价', blue) +
          note(245, '砖红色 Cu₂O 中铜为 +1 价，还需要还原过程')
        )
      },
      [
        [
          '按反应类型看颜色',
          raw`乙烯可被酸性高锰酸钾氧化，紫色褪去。苯酚遇三价铁离子显紫色。氨溶于试纸上的水形成碱性溶液，湿润的红色石蕊试纸变蓝。`,
        ],
        [
          '不要混淆两种铜的沉淀',
          raw`向硫酸铜溶液中加氢氧化钾，氢氧根和二价铜离子生成蓝色氢氧化铜沉淀。没有还原剂把二价铜还原为一价铜，不能据此说会出现砖红色氧化亚铜。`,
        ],
      ],
      274
    )
    examFigure(
      'C2025-湖南-4',
      '单一试剂区分硫酸钠、碳酸铵、氯化铝和硝酸钾',
      (i) => {
        if (!i)
          return (
            mid(23, '四份待鉴别的溶液') +
            each(['Na₂SO₄', '(NH₄)₂CO₃', 'AlCl₃', 'KNO₃'], (s, j) => {
              const x = 49 + 87 * j
              return tube(x, 115, 'water', 72, 32, 0.7) + t(x, 147, s, edge, 14)
            }) +
            note(183, '从下列试剂中只选一种') +
            ionStrip(199, ['NaOH', 'AgNO₃', 'H₂SO₄', 'Ba(OH)₂'])
          )
        if (i === 1)
          return (
            mid(23, '同一试剂提供两种离子') +
            pad(180, 68, 'Ba(OH)₂', 138) +
            arrow(136, 85, 89, 121, edge) +
            arrow(224, 85, 271, 121, edge) +
            pad(88, 148, 'Ba²⁺', 107, blue) +
            pad(272, 148, 'OH⁻', 107, pine) +
            t(88, 183, '检出硫酸根', edge) +
            t(88, 210, '也能沉淀碳酸根', edge) +
            t(272, 183, '与铵根反应', edge) +
            t(272, 210, '区分两性氢氧化物', edge)
          )
        return (
          mid(23, '比较出现沉淀后还有什么变化') +
          each(
            [
              ['Na₂SO₄', '白色沉淀保留', 'BaSO₄'],
              ['(NH₄)₂CO₃', '白色沉淀和氨', 'BaCO₃、NH₃'],
              ['AlCl₃', '沉淀可溶于过量碱', '[Al(OH)₄]⁻'],
              ['KNO₃', '无明显现象', ''],
            ],
            ([s, a, b], j) => {
              const y = 59 + 48 * j
              return (
                t(60, y + 5, s, ink) +
                tube(126, y + 21, 'water', 42, 21, 0.74, j < 2 ? tubeBottom(white, 20) : '') +
                t(245, y + (b ? -4 : 5), a, edge) +
                (b ? t(245, y + 17, b, pine, 13) : '')
              )
            }
          )
        )
      },
      [
        [
          '找一种兼有两种作用的试剂',
          raw`只用氢氧化钠时，硫酸钠和硝酸钾都没有明显现象。氢氧化钡还提供钡离子，可与硫酸根、碳酸根形成白色沉淀。`,
        ],
        [
          '区分四种结果',
          raw`硫酸钡白色沉淀在过量氢氧化钡中仍保留。碳酸铵一组还有氨生成。铝盐先形成氢氧化铝沉淀，强碱过量后沉淀溶解。硝酸钾无明显现象。`,
        ],
      ],
      251
    )
  }

  {
    examFigure(
      'C2026-山东-4',
      '含银、钡、铜、铁离子中一种或几种的溶液检验',
      (i) => {
        if (!i)
          return (
            mid(23, '未知溶液可能含其中一种或几种阳离子') +
            ionStrip(42, ['Ag⁺', 'Ba²⁺', 'Cu²⁺', 'Fe³⁺']) +
            each(
              [
                ['NaCl', '白色沉淀'],
                ['H₂SO₄', '白色沉淀'],
                ['KSCN', '溶液显红色'],
              ],
              ([s, o], j) => {
                const x = 65 + 114 * j
                return t(x, 111, s, ink) + arrow(x, 121, x, 148, edge) + t(x, 177, o, edge, 13)
              }
            ) +
            note(222, '若分别观察到这些现象，哪些结论有充分依据？')
          )
        if (i === 1)
          return (
            mid(22, '硫酸根遇到哪种离子可能产生白色沉淀？') +
            each(
              [
                ['Ba²⁺', 'BaSO₄', '难溶'],
                ['Ag⁺', 'Ag₂SO₄', '微溶'],
              ],
              ([s, p, n], j) => {
                const x = 90 + 180 * j
                return (
                  t(x, 57, s, ink, 15) +
                  precipitate(x, 146, 116, 71) +
                  t(x, 115, p, edge) +
                  t(x, 180, n, j ? brick : pine)
                )
              }
            ) +
            note(222, '银离子浓度足够大时也可能析出硫酸银')
          )
        return (
          mid(22, '先除去可能干扰的银离子') +
          pad(71, 69, '加 Cl⁻', 103) +
          arrow(134, 64, 203, 64, edge) +
          pad(275, 69, '分离 AgCl', 127) +
          p('M275 84V109H71V121', edge, 1.8) +
          arrow(71, 121, 71, 135, edge) +
          pad(71, 162, '取滤液', 103) +
          arrow(130, 157, 221, 157, teal) +
          t(174, 145, '加 SO₄²⁻', edge, 13) +
          precipitate(279, 192, 104, 66) +
          t(279, 159, 'BaSO₄', edge) +
          note(233, '在题给候选离子范围内，再出现白色沉淀才支持有钡')
        )
      },
      [
        [
          '找相同的现象',
          raw`$\ce{BaSO4}$ 难溶，$\ce{Ag2SO4}$ 微溶。若银离子浓度足够大，加入硫酸也可能出现白色沉淀。观察到白色沉淀本身，还不能唯一判断有钡离子。`,
        ],
        [
          '排除银离子的干扰',
          raw`在题给范围内，可先用氯离子使银离子尽量沉淀，分离氯化银，再向滤液中加入硫酸根检查钡离子。检验顺序会影响结论的可靠性。`,
        ],
      ],
      256
    )
    examFigure(
      'C2026-重庆-4',
      '溴水、乙醇、二氧化碳和氯化氢分别加入盐溶液',
      (i) => {
        if (!i)
          return (
            mid(23, '加入试剂后，原盐的离子能否继续大量共存？') +
            optionLanes(
              [
                [bottle('#edaa50'), '溴水', 'NaCl 溶液'],
                [bottle(), '乙醇', '酸性 KMnO₄'],
                [co2(0, 0, 11), 'CO₂', 'Ca(ClO)₂'],
                [tube(0, 29, 'water', 57, 24, 0.64), 'HCl', 'CH₃COONa'],
              ],
              63,
              49
            )
          )
        if (i === 1)
          return (
            mid(23, '找出会被加入物消耗的离子') +
            each(
              [
                ['乙醇', 'MnO₄⁻', '乙醇能被氧化'],
                ['CO₂', 'ClO⁻', '生成 HClO'],
                ['HCl', 'CH₃COO⁻', '生成 CH₃COOH'],
              ],
              ([s, a, b], j) => {
                const y = 65 + j * 60
                return (
                  t(48, y, s, ink) +
                  arrow(84, y - 5, 107, y - 5, edge) +
                  pad(158, y, a, 96, brick) +
                  t(277, y, b, edge, 13)
                )
              }
            ) +
            note(228, '酸性高锰酸钾的氧化性和弱酸的生成都是线索')
          )
        return (
          mid(23, '比较氯气和溴的氧化性') +
          pair(81, 81, 'Cl', 'jade') +
          t(179, 87, '>', edge, 22) +
          pair(277, 81, 'Br', 'clay') +
          t(81, 130, 'Cl₂', ink, 16) +
          t(277, 130, 'Br₂', ink, 16) +
          mid(176, '溴水不能把 Cl⁻ 氧化为 Cl₂', edge) +
          band(227, 'Na⁺ 和 Cl⁻ 可以继续大量存在')
        )
      },
      [
        [
          '查发生了什么反应',
          raw`乙醇会消耗酸性高锰酸钾中的高锰酸根。二氧化碳与水产生的碳酸可将次氯酸根转化为次氯酸。氯化氢会把乙酸根转化为弱酸乙酸。`,
        ],
        [
          '看卤素置换的方向',
          raw`氯气的氧化性比溴强，氯气能从溴化物中置换出溴。把试剂倒过来，将溴水加到氯化钠溶液中，溴不能将氯离子氧化成氯气。`,
        ],
      ],
      251
    )
    examFigure(
      'C2026-重庆-7',
      '金属钠的保存、镁铝盐鉴别、铁盐除杂与滴定',
      (i) => {
        if (!i)
          return (
            cases([
              [bottle(), '存放试剂', '钠与正丙醇'],
              [
                tube(-16, 31, 'water', 62, 22, 0.59) + tube(16, 31, 'water', 62, 22, 0.59),
                '鉴别氯化物',
                '镁盐、铝盐',
              ],
              [saltSample(copper), '试剂除杂', '铜与铁盐'],
              [conical(0, 30, 'water', 0.8), '酸碱滴定', '锥形瓶内有水'],
            ]) + note(228, '比较各项叙述与实际的反应或测量原理')
          )
        if (i === 1)
          return (
            mid(22, '等量加入待测液后，残留的蒸馏水改变了什么？', edge, 13) +
            conical(87, 155, 'water', 1.24) +
            conical(
              279,
              155,
              'water',
              1.24,
              f('M-18 -28H18L11 -40H-11Z', colors.water) + r(-12, -40, 24, 1, shade)
            ) +
            t(87, 189, '干燥的锥形瓶', edge) +
            t(278, 189, '预先有少量水', edge) +
            note(222, '溶液被稀释，待测物的物质的量不变')
          )
        return (
          mid(22, '将 NaOH 溶液逐滴加至过量') +
          each(
            [
              ['MgCl₂', 'Mg(OH)₂ 留下'],
              ['AlCl₃', 'Al(OH)₃ 溶解'],
            ],
            ([s, n], j) => {
              const y = 102 + 87 * j
              return (
                t(53, y - 23, s, ink) +
                tube(133, y, 'water', 65, 25, 0.72, tubeBottom(white, 18)) +
                arrow(156, y - 26, 194, y - 26, edge) +
                tube(216, y, 'water', 65, 25, 0.72, j ? '' : tubeBottom(white, 18)) +
                t(297, y - 22, n, pine, 13)
              )
            }
          ) +
          note(229, '两管最初都有白色沉淀，继续滴加强碱才分开')
        )
      },
      [
        [
          '先看不影响滴定的因素',
          raw`锥形瓶中若残留少量蒸馏水，加入同一体积的待测液后，待测物的物质的量不变。另两项中，正丙醇会与金属钠反应，铜会把三价铁还原为二价铁，均不符合题意。`,
        ],
        [
          '观察沉淀对过量碱的反应',
          raw`镁离子与铝离子遇氢氧根都可产生白色沉淀。过量氢氧化钠能把氢氧化铝转化成 $\ce{[Al(OH)4]-}$，氢氧化镁沉淀则保留，据此可以鉴别。`,
        ],
      ],
      249
    )
  }
})()
