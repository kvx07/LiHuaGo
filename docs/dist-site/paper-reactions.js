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

  // C01 · Oxidation states and electron balance. Charge labels below
  // describe formal bookkeeping, never a stream of free electrons in water.
  function redoxPath(x, y, a, b, desc, c = brick, w = 314) {
    const half = (w - 102) / 2
    return (
      cell(x + half / 2, y, half, a, ink, white, 15) +
      arrow(x + half + 9, y - 5, x + half + 93, y - 5, c) +
      t(x + w / 2, y - 16, desc, c, 13) +
      cell(x + w - half / 2, y, half, b, c, c === blue ? ice : warm, 15)
    )
  }
  function monoNitrogen(x, y, R = 12) {
    return ball(x - 0.92 * R, y, R, 'azure') + ball(x + 0.92 * R, y, R, 'rose')
  }
  function nitrogenDioxide(x, y, k = 1) {
    return g(
      x,
      y,
      each([23, 157], (a) => ball(...xy(0, 0, 21, a), 11, 'rose')) + ball(0, 0, 11, 'azure'),
      0,
      k
    )
  }
  function dimer(x, y, k = 1) {
    const nodes = [
      [-17, 0],
      [17, 0],
    ]
    return g(
      x,
      y,
      l(-17, 0, 17, 0, edge, 3) +
        each(nodes, ([u, v], j) => {
          return (
            each([-67, 67], (a) => {
              const [q, z] = xy(u, v, 23, a + (j ? 0 : 180))
              return l(u, v, q, z, edge, 2) + ball(q, z, 10, 'rose')
            }) + ball(u, v, 11, 'azure')
          )
        }),
      0,
      k
    )
  }
  function framework(x, y, k = 1) {
    const nodes = [
      [-46, -40],
      [46, -40],
      [71, -16],
      [71, 16],
      [46, 40],
      [-46, 40],
      [-71, 16],
      [-71, -16],
    ]
    return g(
      x,
      y,
      each(nodes, ([a, b], j) => {
        const [u, v] = nodes[(j + 1) % nodes.length]
        return (
          l(a, b, u, v, steel[1], 9) +
          l(a, b, u, v, steel[4], 3.8) +
          panel((a + u) / 2 - 5, (b + v) / 2 - 5, 10, 10, steel)
        )
      }) + each(nodes, ([a, b]) => ball(a, b, 10, 'jade')),
      0,
      k
    )
  }
  function metalIngot() {
    return (
      p('M-28 -10L3 -21L27 -14V9L-4 21L-28 15Z', edge, 1.7, '#bd7c35') +
      f('M-26 -7L-6 -2V18L-26 13Z', '#e8a33e') +
      f('M-24 -10L4 -19L24 -14L-5 -4Z', '#f8d45b') +
      p('M-17 -11L4 -17M-22 9V-3', ivory, 2.8)
    )
  }
  {
    examFigure(
      'C2022-北京-12',
      '多孔材料固定 N₂O₄ 与制备 HNO₃ 的过程',
      (i) => {
        if (!i)
          return (
            mid(23, '2NO₂(g) ⇌ N₂O₄(g)　ΔH < 0', ink, 16) +
            framework(96, 104, 0.95) +
            dimer(96, 104, 0.91) +
            arrow(183, 104, 224, 104, edge) +
            t(286, 111, 'HNO₃', ink, 17) +
            t(96, 183, '孔内固定 N₂O₄', edge) +
            t(283, 183, '0.4 mol', ink, 16) +
            note(224, '蓝色球为氮，红色球为氧，孔道外形仅作示意')
          )
        if (i === 1)
          return (
            mid(24, '区分气相平衡和材料对气体的固定') +
            nitrogenDioxide(45, 74, 0.78) +
            nitrogenDioxide(108, 74, 0.78) +
            t(165, 85, '⇌', edge, 21) +
            dimer(226, 77, 0.94) +
            arrow(276, 78, 318, 78, teal) +
            t(78, 128, '2NO₂(g)', ink, 15) +
            t(227, 128, 'N₂O₄(g)', ink, 15) +
            t(316, 128, '固定', pine) +
            table(17, 154, 326, [
              ['固定使气相 N₂O₄ 减少', '平衡右移'],
              ['升温，放热方向受抑制', '平衡左移'],
            ])
          )
        return (
          mid(22, '每生成一个 HNO₃，跟踪一个氮原子') +
          redoxPath(20, 75, 'N₂O₄ 中 +4', 'HNO₃ 中 +5', '失 1e⁻', brick, 320) +
          mid(119, '0.4 mol HNO₃ 对应 0.4 mol e⁻', pine, 16) +
          mid(166, '0.4 mol × 6.02 × 10²³ mol⁻¹', ink, 15) +
          band(219, '转移的电子数约为 2.41 × 10²³')
        )
      },
      [
        [
          '找平衡移动方向',
          raw`固定四氧化二氮使气相中的 $\ce{N2O4}$ 减少，平衡向生成它的方向移动，能继续消耗 $\ce{NO2}$。正向是放热反应，升温会促使平衡逆向移动。`,
        ],
        [
          '按氮原子数计电子',
          raw`$\ce{NO2}$ 和 $\ce{N2O4}$ 中氮均为 $+4$ 价，转化为硝酸才升至 $+5$ 价。每生成 $1\ \mathrm{mol}$ 硝酸，转移 $1\ \mathrm{mol}$ 电子。题中给出的是硝酸的量，不能再除以反应式中硝酸的系数。`,
        ],
      ],
      246
    )
    const stalactite = () =>
      g(
        0,
        -30,
        f('M-29 0H29V13H19V22H12V38H6V57H-2V44H-9V23H-23V12H-29Z', '#ae885b') +
          f('M-24 3H21V9H14V17H7V32H0V20H-7V11H-24Z', '#dec493') +
          r(-18, 4, 25, 4, ivory) +
          r(-3, 14, 4, 13, ivory)
      )
    examFigure(
      'C2022-山东-1',
      '古医籍对金、石灰、石硫黄和石钟乳的记述',
      (i) => {
        if (!i)
          return (
            cases([
              [metalIngot(), '金', '经火'],
              [saltSample(), '石灰', '遇水发热'],
              [crystalGroup(sulfur), '石硫黄', '涉及银铜铁'],
              [stalactite(), '石钟乳', '用醋洗刷'],
            ]) + note(227, '哪一条记述可作为该物质有氧化性的证据？')
          )
        if (i === 1)
          return (
            mid(24, '先把热效应与氧化性分开') +
            g(66, 81, saltSample(), 0, 1.24) +
            t(218, 77, 'CaO + H₂O → Ca(OH)₂', ink) +
            t(224, 109, '可以放热', brick) +
            each(
              [
                ['Ca', '+2'],
                ['O', '−2'],
                ['H', '+1'],
              ],
              ([a, b], j) => {
                const x = 67 + 113 * j
                return pad(x, 164, a, 82) + t(x, 193, b + ' 价不变', edge, 13)
              }
            ) +
            note(232, '石灰遇水发热不能说明有电子转移')
          )
        return (
          mid(23, '以硫与铁化合为例') +
          atom(59, 77, 'Fe', graphite, 20) +
          t(101, 83, '+', edge) +
          atom(145, 77, 'S', sulfur, 20) +
          arrow(187, 77, 250, 77, edge) +
          pad(301, 82, 'FeS', 75) +
          redoxPath(26, 155, 'S　0 价', 'S　−2 价', '得 2e⁻', blue, 308) +
          band(222, '硫得电子，被还原，表现出氧化性')
        )
      },
      [
        [
          '抓住氧化性的判据',
          '氧化剂从其他物质获得电子，所含元素的化合价降低。放热、颜色变化或受热时保持稳定，都不能单独证明物质有氧化性。',
        ],
        [
          '核对硫的化合价',
          raw`题中说硫能和多种金属化合。以形成 $\ce{FeS}$ 为例，硫由 $0$ 价降至 $-2$ 价，铁由 $0$ 价升至 $+2$ 价，说明硫能氧化铁。`,
        ],
      ],
      254
    )
    examFigure(
      'C2022-山东-8',
      '从二氧化锰经锰酸钾到高锰酸钾的锰元素去向',
      (i) => {
        if (!i)
          return (
            mid(24, '沿反应过程追踪锰元素') +
            g(64, 69, saltSample(graphite)) +
            t(65, 127, 'MnO₂', ink, 15) +
            arrow(108, 81, 173, 81, edge) +
            pad(244, 86, 'K₂MnO₄', 131) +
            arrow(209, 106, 120, 166, edge) +
            arrow(267, 106, 286, 166, edge) +
            t(194, 143, '歧化', edge, 13) +
            pad(100, 196, 'KMnO₄', 131) +
            pad(279, 196, 'MnO₂', 110) +
            note(237, '比较各阶段锰的化合价和物质的量')
          )
        if (i === 1)
          return (
            mid(23, '同为 +6 价的锰，变化方向不同') +
            each(
              [
                ['MnO₄⁻', '+7', '失 1e⁻'],
                ['MnO₄⁻', '+7', '失 1e⁻'],
                ['MnO₂', '+4', '得 2e⁻'],
              ],
              ([s, v, n], j) => {
                const x = 66 + j * 114,
                  c = j === 2 ? blue : brick
                return (
                  cell(x, 64, 100, 'MnO₄²⁻', ink, '#d5eacb') +
                  arrow(x, 82, x, 150, c) +
                  cell(x, 121, 79, n, c, j === 2 ? ice : warm, 13) +
                  pad(x, 178, s, 99, c) +
                  t(x, 212, v + ' 价', c)
                )
              }
            ) +
            note(244, '两个锰原子各失去一个电子，另一个恰好得到两个')
          )
        return (
          mid(22, '按一轮转化、锰元素没有其他损失计算') +
          parts(19, 50, 322, [[3, '#bdddad', '起始 3 份锰均转成锰酸根']], 34) +
          arrow(181, 95, 181, 122, edge) +
          parts(
            19,
            134,
            322,
            [
              [2, lilac, '2 份进入 KMnO₄'],
              [1, ice, '1 份回 MnO₂'],
            ],
            35
          ) +
          band(221, '理论转化率 = 2 ÷ 3 × 100% ≈ 66.7%')
        )
      },
      [
        [
          '用电子守恒分组',
          raw`锰酸根中锰显 $+6$ 价。升到 $+7$ 价，每个锰原子失一个电子。降到 $+4$ 价，每个锰原子得两个电子。锰酸钾在歧化反应中同时表现出氧化性和还原性。`,
        ],
        [
          '按起始的锰计算',
          raw`起初每份 $\ce{MnO2}$ 含一份锰。全部转成锰酸钾后，三份锰中有两份进入高锰酸钾，一份重新成为二氧化锰。这里计算题给这一轮流程的理论转化率。`,
        ],
      ],
      266
    )
  }

  function carbonMonoxide(x, y, R = 11) {
    return ball(x - 0.9 * R, y, R, graphite) + ball(x + 0.9 * R, y, R, 'rose')
  }
  function silane(x, y) {
    return g(
      x,
      y,
      ball(-14, -14, 9, pearl) +
        ball(14, 14, 9, pearl) +
        atom(0, 0, 'Si', zinc, 14) +
        ball(-14, 14, 9, pearl) +
        ball(14, -14, 9, pearl)
    )
  }
  {
    examFigure(
      'C2022-浙江（1月）-10',
      '二氧化碳与硅烷反应时含碳粒子数目的变化',
      (i) => {
        if (!i)
          return (
            mid(24, '按题给反应的计量数排布分子') +
            rep(4, (j) => co2(45 + 74 * (j % 2), 74 + 46 * Math.floor(j / 2), 10)) +
            t(183, 103, '+', ink, 18) +
            silane(268, 98) +
            t(81, 164, '4CO₂', ink, 16) +
            t(268, 164, 'SiH₄', ink, 16) +
            mid(207, '高温下生成 4CO、2H₂O 和 SiO₂', edge) +
            note(240, '按生成 1 mol SiO₂ 核对电子转移量')
          )
        if (i === 1)
          return (
            mid(24, '先找最容易比较的碳元素') +
            co2(76, 79, 15) +
            carbonMonoxide(282, 79, 16) +
            arrow(134, 79, 226, 79, blue) +
            t(180, 60, '得 2e⁻', blue) +
            t(76, 134, 'CO₂ 中为 +4 价', edge) +
            t(282, 134, 'CO 中为 +2 价', edge) +
            mid(182, 'CO₂ 作氧化剂，CO 是还原产物', pine, 15) +
            note(227, '氧化剂与还原剂的物质的量之比为 4∶1')
          )
        return (
          mid(23, '按 1 mol SiO₂ 对应的四份碳汇总') +
          rep(4, (j) => {
            const x = 57 + 82 * j
            return (
              co2(x, 65, 10) +
              arrow(x, 86, x, 154, blue) +
              cell(x, 124, 66, '2 mol e⁻', blue, ice, 13) +
              carbonMonoxide(x, 181, 11)
            )
          }) +
          band(237, '转移电子的物质的量　4 × 2 mol = 8 mol')
        )
      },
      [
        [
          '只跟踪碳先做判断',
          raw`二氧化碳中碳为 $+4$ 价，一氧化碳中碳为 $+2$ 价。化合价降低，说明二氧化碳被还原，硅烷作为还原剂被氧化。注意氧化剂对应的是还原产物。`,
        ],
        [
          '按计量数放大',
          raw`生成 $1\ \mathrm{mol}$ 二氧化硅时，有 $4\ \mathrm{mol}$ 二氧化碳被还原。每摩尔二氧化碳得到 $2\ \mathrm{mol}$ 电子，合计 $8\ \mathrm{mol}$。得失电子数相同，只计一方。`,
        ],
      ],
      262
    )
    examFigure(
      'C2022-浙江（6月）-22',
      'FeO(OCH₃) 在酸中、隔绝空气或空气中的性质推测',
      (i) => {
        if (!i)
          return (
            mid(24, '按化学式核对组成与不同条件下的推测') +
            cell(180, 67, 201, 'FeO(OCH₃)', ink, ice, 19) +
            each(
              [
                ['稀盐酸', '铁盐、甲醇等'],
                ['隔绝空气', 'FeO、CO₂、H₂O'],
                ['氢碘酸', '检验有色物质'],
                ['空气、SiO₂', '含铁硅酸盐'],
              ],
              ([a, b], j) => {
                const y = 111 + 39 * j
                return t(91, y, a, edge) + dash(152, y - 5, 194, y - 5, gray) + t(273, y, b, ink)
              }
            )
          )
        if (i === 1)
          return (
            mid(22, '先定 OCH₃ 基团中的碳') +
            ionStrip(43, ['Fe', 'O', 'OCH₃'], 19, 322) +
            each(['+3', '−2', '整体 −1'], (s, j) => t(72 + j * 108, 103, s, j === 0 ? blue : edge)) +
            mid(150, '设碳的化合价为 x', edge) +
            mid(186, '−2 + x + 3 × (+1) = −1', ink, 16) +
            band(231, '碳为 −2 价，铁为 +3 价')
          )
        return (
          mid(23, '若隔绝空气只生成 FeO、CO₂ 和 H₂O') +
          each(
            [
              ['C　−2 → +4', '失', 6],
              ['Fe　+3 → +2', '得', 1],
            ],
            ([s, a, n], j) => {
              const y = 69 + 64 * j
              return t(80, y + 4, s, j ? blue : brick) + t(164, y + 4, a, edge) + eRow(201, y, n, 23, 8)
            }
          ) +
          mid(183, '每个 Fe 对应一个 C，得失电子数不等', brick) +
          note(229, '氢、氧均未变价，也没有外界氧气参与')
        )
      },
      [
        [
          '从基团电荷反推价态',
          raw`按离子近似，将甲氧基部分记作 $\ce{CH3O-}$，其中氧为 $-2$ 价、氢为 $+1$ 价，得到碳为 $-2$ 价。再结合另一个 $-2$ 价氧，推得铁为 $+3$ 价。`,
        ],
        [
          '用一对铁和碳核对',
          raw`若碳都生成 $\ce{CO2}$，每个碳原子失六个电子。铁变成 $\ce{FeO}$ 时，每个铁原子只得一个电子。原料中铁、碳原子个数之比为 $1:1$，隔绝空气时这一组分解产物不能满足电子守恒。`,
        ],
      ],
      253
    )
  }

  function scaleMass(x, y, s, load) {
    return g(
      x,
      y,
      panel(-25, -22, 50, 15, steel) +
        panel(-55, -29, 110, 9, zinc) +
        load +
        meter(-59, -11, 118, 44, s) +
        panel(-47, 32, 14, 6, graphite) +
        panel(33, 32, 14, 6, graphite)
    )
  }
  function electronStack(x, y, n, perLine = 4) {
    return rep(Math.ceil(n / perLine), (j) => eRow(x, y + 21 * j, Math.min(perLine, n - j * perLine), 22, 8))
  }
  function layered(x, y, w, h, top, bottom, fraction = 0.5) {
    const height = h * 0.79 * fraction
    return vessel(
      x,
      y,
      w,
      h,
      0.8,
      top,
      r(3, h - 3 - height, w - 6, height, bottom) + l(4, h - 3 - height, w - 4, h - 3 - height, gray, 1.4),
      false
    )
  }
  {
    examFigure(
      'C2022-海南-7',
      '铁的质量、盐酸的体积与物质的量浓度',
      (i) => {
        if (!i)
          return (
            mid(23, '铁与盐酸反应，铁完全溶解') +
            scaleMass(84, 117, '2.8 g', g(0, -40, grains(11, graphite))) +
            vessel(274, 153, 99, 103, 0.76, 'water', '', true) +
            t(273, 114, '100 mL', ink) +
            t(83, 191, 'Fe', ink, 16) +
            t(269, 188, '3 mol·L⁻¹ HCl', ink) +
            note(234, '要分别核对转移电子、离子和生成气体的数量')
          )
        if (i === 1)
          return (
            mid(22, '先确认要按哪种物质计量') +
            mid(65, 'n(Fe) = 2.8 g ÷ 56 g·mol⁻¹ = 0.05 mol', ink, 15) +
            mid(105, 'n(HCl) = 3 mol·L⁻¹ × 0.100 L = 0.30 mol', ink, 15) +
            parts(
              21,
              143,
              318,
              [
                [0.1, peach, '0.10 mol'],
                [0.2, ice, '0.20 mol'],
              ],
              32
            ) +
            t(74, 205, '反应消耗', brick) +
            t(233, 205, '盐酸剩余', blue) +
            note(239, '每摩尔铁消耗两摩尔 HCl，盐酸过量')
          )
        return (
          mid(23, '按 0.05 mol 铁核对得失电子') +
          redoxPath(20, 74, 'Fe', 'Fe²⁺', '失 2e⁻', brick, 320) +
          redoxPath(20, 131, '2H⁺', 'H₂', '得 2e⁻', blue, 320) +
          mid(183, '0.05 mol × 2 = 0.10 mol 电子', pine, 16) +
          note(232, '生成 H₂ 0.05 mol，标准状况下约 1.12 L')
        )
      },
      [
        [
          '把盐酸体积换成升',
          raw`$100\ \mathrm{mL}=0.100\ \mathrm L$，盐酸中有 $0.30\ \mathrm{mol}$ 氯化氢，氯离子的物质的量也是 $0.30\ \mathrm{mol}$。与 $0.05\ \mathrm{mol}$ 铁反应只需要 $0.10\ \mathrm{mol}$ 氯化氢。`,
        ],
        [
          '以铁的量为准',
          raw`反应为 $\ce{Fe + 2H+ -> Fe^2+ + H2 ^}$。每摩尔铁失两摩尔电子，生成一摩尔氢气。若按另一选项中的 $\ce{^{56}Fe}$ 计算中子，每个原子有 $56-26=30$ 个中子。`,
        ],
      ],
      262
    )
    examFigure(
      'C2022-湖南-9',
      '海洋脱氮过程中三段反应的含氮物种与电子转移',
      (i) => {
        if (!i)
          return (
            mid(23, '沿含氮物种追踪三段转化') +
            pad(66, 70, 'NO₂⁻', 93) +
            arrow(123, 65, 206, 65, edge) +
            t(163, 54, 'Ⅰ', edge) +
            pad(263, 70, 'NO', 92) +
            arrow(263, 87, 263, 152, edge) +
            t(299, 122, 'Ⅱ', edge) +
            pad(121, 124, 'NH₄⁺', 87) +
            arrow(171, 119, 252, 119, edge) +
            pad(263, 180, 'N₂H₄', 112) +
            arrow(201, 175, 119, 175, edge) +
            t(160, 163, 'Ⅲ', edge) +
            pad(66, 180, 'N₂', 87) +
            note(225, '过程Ⅲ释放 4H⁺ 和 4e⁻，图中省略水')
          )
        if (i === 1)
          return (
            mid(22, '逐段配平氢、氧和电荷') +
            each(
              [
                ['Ⅰ', 'NO₂⁻ + 2H⁺ + e⁻ → NO + H₂O', 1],
                ['Ⅱ', 'NO + NH₄⁺ + 2H⁺ + 3e⁻ → N₂H₄ + H₂O', 3],
                ['Ⅲ', 'N₂H₄ → N₂ + 4H⁺ + 4e⁻', 4],
              ],
              ([id, s, n], j) => {
                const y = 57 + 67 * j,
                  c = j === 2 ? brick : blue
                return (
                  t(26, y, id, edge) +
                  t(191, y, s, ink, 14) +
                  t(121, y + 29, j === 2 ? '放出' : '消耗', c, 13) +
                  eRow(166, y + 24, n, 23, 8)
                )
              }
            )
          )
        return (
          mid(23, '把相邻两步共有的中间体消去') +
          pad(65, 67, 'Ⅰ 生成 NO', 108) +
          branch(128, 62, 198, 62, '抵消', true) +
          pad(275, 67, 'Ⅱ 消耗 NO', 144) +
          pad(79, 123, 'Ⅱ 生成 N₂H₄', 139) +
          arrow(157, 118, 196, 118, edge) +
          pad(275, 123, 'Ⅲ 消耗 N₂H₄', 144) +
          note(173, '4 个 H⁺ 和 4 个电子也在两边全部抵消') +
          band(222, 'NO₂⁻ + NH₄⁺ → N₂↑ + 2H₂O')
        )
      },
      [
        [
          '按每一步的电荷配电子',
          raw`第一步中氮由 $+3$ 价降到 $+2$ 价，得一个电子。第二步每生成一份 $\ce{N2H4}$ 要消耗一份 $\ce{NO}$ 和一份 $\ce{NH4+}$，补上水和氢离子后，左侧还要加三个电子。`,
        ],
        [
          '合并三个反应',
          raw`前两步一共消耗四个氢离子、四个电子，第三步恰好释放相同数目。消去中间体后，两种含氮反应物以 $1:1$ 反应，产物为氮气和水。`,
        ],
      ],
      249
    )
    function nitrogenCurves(highlight = false) {
      // Both traces have the same horizontal variable. Each trace keeps
      // its own vertical scale. Only x₁ and the two readings there are
      // marked. Slopes between observations are schematic.
      const x = 181
      const row = (y, a, b, title, value, c) => {
        return (
          t(81, y + 5, title, c, 13) +
          (highlight ? r(x, y + 9, 145, 53, ice) : '') +
          p(`M51 ${y + 9}V${y + 62}H330`, gray, 1.4) +
          p(a, c, 2.5) +
          p(b, c, 2.5) +
          dot(x, y + (c === blue ? 16 : 55), 4, c) +
          t(219, y + (c === blue ? 6 : 43), value, c, 14)
        )
      }
      return (
        row(34, 'M54 90L126 66L181 50', 'M181 50H325', '氨去除率', '100%', blue) +
        row(114, 'M54 132L126 155L181 169', 'M181 169L253 164L325 155', '总氮残余率', '约 5%', brick) +
        (highlight
          ? t(280, 80, '保持不变', blue, 13) +
            arrow(263, 143, 321, 133, brick, 1.8, 6) +
            t(281, 127, '上升', brick, 13)
          : '') +
        dash(x, 44, x, 185, edge, 1.4) +
        t(x, 202, 'x₁', ink, 16) +
        t(272, 203, 'x 增大 →', edge, 13)
      )
    }
    examFigure(
      'C2022-福建-10',
      '氨去除率和总氮残余率随 NaClO 投入量的变化趋势',
      (i) => {
        if (!i)
          return (
            mid(18, 'x 表示 NaClO 的投入量') +
            nitrogenCurves() +
            note(235, '两图各用自己的纵轴，只标出 x₁ 处读数')
          )
        if (i === 1)
          return (
            mid(18, '只看图中 x > x₁ 的区间') +
            nitrogenCurves(true) +
            band(241, '氨已基本除尽，总氮残余率却在上升')
          )
        return (
          mid(23, '按氮原子总数追踪两种去向') +
          t(180, 61, '原有 0.006 mol 氮原子', edge) +
          arrow(143, 80, 84, 124, edge) +
          arrow(217, 80, 276, 124, edge) +
          pad(82, 149, '留在水中', 114, blue) +
          pad(278, 149, '随 N₂ 逸出', 121, brick) +
          t(82, 183, '硝酸根增多', blue) +
          t(278, 183, '氮气减少', brick) +
          note(233, '按题给两条反应，每 2 mol 氮原子对应 1 mol N₂')
        )
      },
      [
        [
          '把两条曲线分开读',
          raw`氨去除率和总氮残余率的定义不同。$x=x_1$ 时，氨去除率达到 $100\%$，而总氮仍有约 $5\%$ 留在水中。继续增加投入量，图中前者保持不变，后者上升。`,
        ],
        [
          '用氮守恒判断气体量',
          raw`原溶液中有 $1\ \mathrm L\times0.006\ \mathrm{mol\,L^{-1}}=0.006\ \mathrm{mol}$ 氨。氨已除尽时，水中的残余氮来自硝酸根。在图给范围内，残余氮越多，转化成氮气逸出的氮就越少。`,
        ],
      ],
      264
    )
  }

  function galvanized(x = 0, y = 0, k = 1, a = 0) {
    return g(
      x,
      y,
      p('M-8 -24H8V16L0 32L-8 16Z', steel[0], 1.9, zinc[4]) +
        f('M-4 -23H4V15L0 24L-4 15Z', graphite[2]) +
        r(-3, -23, 2, 35, graphite[4]) +
        panel(-17, -29, 34, 10, zinc),
      a,
      k
    )
  }
  {
    examFigure(
      'C2022-辽宁-11',
      '水与液氨中的反应同溴乙烷水解的原理比较',
      (i) => {
        if (!i)
          return (
            mid(23, '对照题给的溴乙烷水解') +
            structure(
              104,
              79,
              [
                [-46, 0, 'CH₃'],
                [18, 0, 'CH₂'],
                [82, 0, 'Br'],
              ],
              [
                [0, 1],
                [1, 2],
              ]
            ) +
            t(228, 84, '+', ink) +
            h2o(281, 70, 14) +
            mid(135, '液氨中　2NH₃ ⇌ NH₄⁺ + NH₂⁻', edge, 15) +
            table(20, 164, 320, [
              ['遇水', 'Mg₃N₂、PCl₃'],
              ['遇氨', 'SiCl₄、Cl₂'],
            ]) +
            note(248, '比较反应物中基团和元素的变化')
          )
        if (i === 1)
          return (
            mid(23, '水解时溴乙烷中的 Br 被 OH 取代') +
            each(
              [
                ['CH₃CH₂', 'Br'],
                ['CH₃CH₂', 'OH'],
              ],
              ([s, n], j) => {
                const y = 73 + 93 * j
                return (
                  l(114, y, 235, y, edge, 2) +
                  cell(104, y + 5, 100, s, ink, ice, 16) +
                  cell(250, y + 5, 68, n, j ? blue : brick, j ? ice : warm, 16)
                )
              }
            ) +
            arrow(103, 97, 103, 140, edge) +
            arrow(251, 97, 251, 140, edge) +
            t(175, 122, '替换', edge) +
            note(226, '与 Br 或 O 相连的那个碳，化合价都为 −1')
          )
        return (
          mid(22, '氯气与氨反应时，只有部分氮变价') +
          rep(8, (j) => atom(42 + 39 * j, 64, 'N', 'azure', 13)) +
          dim(24, 95, 252, 95, gray) +
          dim(263, 95, 339, 95, brick) +
          t(137, 124, '6 份氮进入 NH₄Cl', edge) +
          t(302, 124, '2 份入 N₂', brick, 13) +
          t(136, 154, '仍为 −3 价', edge) +
          t(302, 154, '升到 0 价', brick, 13) +
          mid(194, '氯由 0 价降至 −1 价', blue) +
          band(239, '有电子转移，属于氧化还原反应')
        )
      },
      [
        [
          '从所给反应读原理',
          raw`溴乙烷水解时，溴原子被羟基取代。与溴相连的碳原子换成与氧相连，按化合价规则核算，这个碳仍为 $-1$ 价。题给的几种水解和氨解也可按基团交换比较。`,
        ],
        [
          '找出真正变价的元素',
          raw`氯气与氨反应时，八份氨中的两份氮变为氮气中的零价氮，其余六份氮进入氯化铵，仍为 $-3$ 价。氯被还原，氮部分被氧化，这一点与题给水解过程不同。`,
        ],
      ],
      266
    )
    examFigure(
      'C2022-辽宁-6',
      '镀锌铁钉、漂白粉和四氯化碳对碘水的影响',
      (i) => {
        if (!i)
          return (
            mid(22, '同一份碘水的连续变化') +
            each(
              [
                ['碘水', '棕色', '#a56737'],
                ['镀锌铁钉', '褪色', 'water'],
                ['取出钉后', '恢复棕色', '#a56737'],
              ],
              ([a, b, c], j) => {
                const x = 66 + j * 114
                return (
                  t(x, 64, a, edge) +
                  vessel(x, 159, 85, 77, 0.72, c, j === 1 ? galvanized(44, 32, 1.12, -23) : '', false) +
                  t(x, 188, b, ink)
                )
              }
            ) +
            note(223, '取出铁钉后加少量漂白粉，最后加入 CCl₄ 分层')
          )
        if (i === 1)
          return (
            mid(23, '镀锌层先接触碘水') +
            galvanized(67, 118, 2.08) +
            t(66, 214, '剖面示意', edge, 13) +
            branch(86, 89, 155, 69, 'Zn', true) +
            t(239, 73, '锌被氧化为 Zn²⁺', brick) +
            branch(69, 142, 153, 156, 'Fe', false) +
            t(247, 161, '内部的铁受到保护', edge) +
            band(241, 'I₂ 得电子生成 I⁻，溶液褪色')
          )
        return (
          mid(23, '恢复棕色与萃取分层是两步变化') +
          pad(66, 66, '2I⁻', 85) +
          arrow(119, 61, 230, 61, brick) +
          t(176, 49, '被氧化', brick, 13) +
          pad(285, 66, 'I₂', 95, brick) +
          layered(84, 208, 113, 110, 'water', '#993788', 0.43) +
          t(240, 132, '上层为水层', edge) +
          t(240, 178, '下层为 CCl₄ 层', edge) +
          note(243, 'CCl₄ 的密度更大，溶入碘后下层呈紫红色')
        )
      },
      [
        [
          '看先接触溶液的金属',
          raw`镀锌层中的锌比铁活泼，能将碘单质还原成无色的碘离子。不能因为钉的主体是铁，就判定碘先由铁还原。`,
        ],
        [
          '先氧化，再分层',
          raw`取出铁钉后，漂白粉中的有效成分能将碘离子氧化为碘单质，所以溶液恢复棕色。四氯化碳与水分层且密度更大，萃取碘后显紫红色的是下层。液层厚度只作示意。`,
        ],
      ],
      264
    )
  }

  function catalyticSite(x, y, stage = 0) {
    const bound = stage > 0
    return g(
      x,
      y,
      panel(-46, 10, 92, 10, steel) +
        rep(3, (j) => ball(-26 + 26 * j, -3, 7, sulfur)) +
        rep(4, (j) => ball(-39 + 26 * j, 5, 8, 'slate')) +
        (bound ? l(13, 5, 13, -33, edge, 2) + ball(13, -33, 10, sulfur) : '') +
        (stage === 1 ? ball(2, -45, 6, pearl) + ball(24, -45, 6, pearl) : '')
    )
  }
  function nitrousOxide(x, y) {
    return g(
      x,
      y,
      atom(-40, 0, 'N', 'azure', 16) + atom(40, 0, 'O', 'rose', 16) + atom(0, 0, 'N', 'azure', 16)
    )
  }
  function launch(x, y, k = 1) {
    const side = (d) =>
      g(
        27 * d,
        29,
        p('M-8 42V-29L0 -57L8 -29V42Z', steel[0], 1.8, pearl[4]) +
          r(-6, -17, 12, 8, '#2578a5') +
          r(1, -8, 5, 44, zinc[3]) +
          r(-6, 29, 12, 7, brick) +
          panel(-8, 38, 16, 9, graphite) +
          p('M-6 47L0 75L6 47Z', orange, 1.5, sun) +
          r(-2, 47, 5, 10, ivory)
      )
    return g(
      x,
      y,
      p('M-17 66V-57L-9 -79L0 -88L9 -79L17 -57V66Z', ink, 2, pearl[3]) +
        p('M-13 57V-52L0 -82V57Z', 'none', 0, pearl[4]) +
        panel(-17, -62, 34, 8, steel) +
        r(2, -51, 10, 88, zinc[3]) +
        r(-15, -41, 30, 9, '#27698e') +
        r(-15, -31, 30, 3, '#c74b39') +
        r(-9, -18, 7, 50, ivory) +
        r(-15, 41, 29, 8, '#307eac') +
        panel(-14, 62, 28, 10, graphite) +
        f('M-12 74H12L3 109H-3Z', '#ffbb54') +
        f('M-7 74H7L0 98Z', ivory) +
        side(-1) +
        side(1),
      0,
      k
    )
  }
  function paintBox(x = 0, y = 0, k = 1) {
    return g(
      x,
      y,
      panel(-33, -24, 65, 49, 'sand') +
        r(-28, -18, 55, 36, ivory) +
        each([graphite, sulfur, 'rose', 'azure', 'jade', 'iris'], (c, j) =>
          ball(-20 + (j % 3) * 19, -8 + Math.floor(j / 3) * 17, 7, c)
        ) +
        g(
          22,
          -7,
          panel(-4, -29, 8, 51, 'sand') +
            panel(-5, 10, 10, 11, steel) +
            f('M-4 21L5 21L5 29L-5 34Z', sulfur[3]),
          26
        ),
      0,
      k
    )
  }
  {
    examFigure(
      'C2023-江苏-10',
      '金属硫化物表面催化反应的两个局部步骤',
      (i) => {
        if (!i)
          return (
            mid(23, 'CH₄(g) + 2H₂S(g) → CS₂(g) + 4H₂(g)', ink, 15) +
            each([0, 1, 2], (j) => catalyticSite(65 + j * 115, 135, j)) +
            arrow(82, 80, 143, 80, edge) +
            arrow(216, 80, 268, 80, edge) +
            t(111, 63, 'Ⅰ　H₂S', edge, 13) +
            t(242, 63, 'Ⅱ　H₂', edge, 13) +
            each(
              [
                ['slate', 'M'],
                [sulfur, 'S'],
                [pearl, 'H'],
              ],
              ([col, name], j) => {
                const x = 85 + 88 * j
                return ball(x, 185, 9, col) + t(x + 21, 190, name, ink)
              }
            ) +
            note(229, '只示意催化剂局部及相邻粒子的位置')
          )
        if (i === 1)
          return (
            mid(24, '步骤Ⅰ中，H₂S 的哪一端靠近金属位点？') +
            g(177, 159, catalyticSite(0, 0, 1), 0, 1.78) +
            t(136, 70, 'δ+', brick, 16) +
            t(264, 70, 'δ+', brick, 16) +
            t(243, 112, 'δ−', blue, 16) +
            t(60, 121, 'M 位点', edge) +
            arrow(84, 128, 183, 161, teal) +
            note(229, 'S 吸引共用电子的能力较强，带部分负电荷')
          )
        return (
          mid(23, '按反应式核对电子转移数') +
          redoxPath(15, 71, 'CH₄ 中 C　−4', 'CS₂ 中 C　+4', '失 8e⁻', brick, 330) +
          eRow(68, 111, 8, 32, 9) +
          dim(49, 137, 180, 137, blue) +
          dim(180, 137, 307, 137, blue) +
          t(113, 166, '1 mol H₂S', edge) +
          t(246, 166, '1 mol H₂S', edge) +
          note(197, '按 2 mol H₂S 折算 8 mol 电子') +
          band(232, '每消耗 1 mol H₂S，转移 4 mol 电子')
        )
      },
      [
        [
          '认出吸附位置',
          raw`在硫化氢中，硫的电负性比氢大。图示步骤Ⅰ中，带部分负电荷的硫朝向催化剂的金属位点 $\mathrm M$，与题图中连接的位置一致。`,
        ],
        [
          '按总反应折算',
          raw`甲烷中碳为 $-4$ 价，二硫化碳中碳为 $+4$ 价。一摩尔甲烷失去八摩尔电子，对应消耗两摩尔硫化氢。按硫化氢的量折算时要除以二。两种含硫物质中硫均为 $-2$ 价。`,
        ],
      ],
      256
    )
    examFigure(
      'C2023-浙江（1月）-6',
      '羟胺与三价铁离子反应前后的含氮、含铁粒子',
      (i) => {
        if (!i)
          return (
            mid(23, '题给反应中，氧化剂和还原剂各是谁？') +
            pad(85, 68, '2NH₂OH', 133) +
            pad(273, 68, '4Fe³⁺', 123) +
            arrow(85, 86, 85, 116, edge) +
            arrow(273, 86, 273, 116, edge) +
            pad(85, 145, 'N₂O↑', 132) +
            pad(273, 145, '4Fe²⁺', 123) +
            note(184, '产物中另有 4H⁺ 与 H₂O') +
            note(223, '按生成 1 mol N₂O 核对电子转移量')
          )
        if (i === 1)
          return (
            mid(23, '先算两个氮原子的化合价之和') +
            t(85, 62, '2NH₂OH', ink, 16) +
            t(274, 62, 'N₂O', ink, 16) +
            atom(65, 105, 'N', 'azure') +
            atom(106, 105, 'N', 'azure') +
            nitrousOxide(273, 105) +
            arrow(137, 105, 196, 105, edge) +
            t(85, 156, '2 × (−1) = −2', edge) +
            t(274, 156, '合计 +2', edge) +
            band(207, '氮的平均价态从 −1 升为 +1，共失 4e⁻')
          )
        return (
          mid(23, '再按铁离子的数量复核') +
          each([0, 1, 2, 3], (j) => {
            const x = 60 + 80 * j
            return (
              pad(x, 66, 'Fe³⁺', 68) +
              arrow(x, 84, x, 149, blue) +
              electron(x, 113, 9) +
              pad(x, 174, 'Fe²⁺', 68, blue)
            )
          }) +
          note(212, '若设计成原电池，Fe³⁺ 在正极接受电子') +
          band(247, '生成 1 mol N₂O，转移 4 mol 电子')
        )
      },
      [
        [
          '用平均价态核算氮',
          raw`羟胺中氮为 $-1$ 价。$\ce{N2O}$ 中氧为 $-2$ 价，两个氮的化合价之和是 $+2$，平均为 $+1$。所以每生成一个 $\ce{N2O}$ 分子，氮元素共失去四个电子。羟胺是还原剂。`,
        ],
        [
          '从得电子一侧复核',
          raw`每个 $\ce{Fe^3+}$ 得一个电子形成 $\ce{Fe^2+}$。按反应式，四个三价铁离子共得四个电子，与氮的计算一致。若构成原电池，得电子的还原反应在正极进行。`,
        ],
      ],
      269
    )
    examFigure(
      'C2023-湖北-1',
      '从反应速率与能量变化判断化学推进剂的适用性',
      (i) => {
        if (!i)
          return (
            mid(23, '天舟六号货运飞船发射的化学背景') +
            scene(18, 42, 124, 189, launch(81, 125, 0.84), '#d9eff5') +
            each(['液氮与液氢', '液氧与液氢', '液态 NO₂ 与肼', '液氧与煤油'], (s, j) =>
              pad(249, 78 + 43 * j, s, 181)
            )
          )
        if (i === 1)
          return (
            mid(24, '题中考查常规化学推进的两个条件') +
            launch(84, 112, 0.78) +
            pad(246, 68, '快速发生反应', 170, blue) +
            pad(246, 119, '释放足够的热', 170, brick) +
            arrow(246, 138, 246, 167, edge) +
            t(246, 190, '形成高速喷出的气体', edge) +
            note(232, '仅从反应能否放热，无法判断是否合适')
          )
        return (
          mid(23, '氮气分子中的氮氮三键很强') +
          structure(
            182,
            88,
            [
              [-50, 0, 'N'],
              [50, 0, 'N'],
            ],
            [[0, 1, 3]]
          ) +
          mid(149, 'N₂ 通常很稳定', edge, 16) +
          mid(188, '与 H₂ 的反应难以快速进行', brick) +
          band(232, '液氮和液氢的组合不符合题给要求')
        )
      },
      [
        [
          '把快慢和放热分开',
          '题目以常规化学火箭为背景。需要物质间能迅速反应、大量放热，使气体高速喷出。仅仅能写出化学方程式，不足以断定这种组合适用。',
        ],
        [
          '辨别氮气的稳定性',
          raw`氮分子中有牢固的三键，活化所需能量大。氮气和氢气虽有可能发生化学反应，但通常难以迅速反应放热，不能满足题中的要求。`,
        ],
      ],
      255
    )

    examFigure(
      'C2023-湖南-10',
      '颜料雌黄在两种光照条件下褪色时的产物',
      (i) => {
        if (!i)
          return (
            mid(23, '油画颜料雌黄的两条褪色路径') +
            paintBox(70, 103, 1.29) +
            t(69, 171, 'As₂S₃', ink, 16) +
            arrow(121, 91, 177, 68, edge) +
            arrow(121, 129, 177, 159, edge) +
            t(258, 52, 'Ⅰ　空气、紫外光', edge) +
            pad(260, 88, 'As₂O₃、H₂S₂O₃', 163) +
            t(258, 146, 'Ⅱ　空气、自然光', edge) +
            pad(260, 182, 'H₃AsO₄、H₂SO₄', 169) +
            note(227, '以相同物质的量的 As₂S₃ 比较两条路径')
          )
        if (i === 1)
          return (
            mid(22, '分别标出砷和硫的化合价') +
            table(17, 44, 326, [
              ['起始 As₂S₃', 'As 为 +3，S 为 −2'],
              ['Ⅰ　As₂O₃、H₂S₂O₃', '+3，平均 +2'],
              ['Ⅱ　H₃AsO₄、H₂SO₄', '+5，+6'],
            ]) +
            mid(161, 'H₂S₂O₃ 中两个硫的化合价之和', edge) +
            mid(201, '−2 × (+1) − 3 × (−2) = +4', ink, 16) +
            note(240, '平均价态用于核算总数，不表示两个硫等价')
          )
        return (
          mid(23, '每份雌黄含两个砷原子、三个硫原子') +
          each(
            [
              ['Ⅰ', 0, 12],
              ['Ⅱ', 4, 24],
            ],
            ([id, as, s], j) => {
              const y = 72 + 68 * j
              return (
                t(25, y + 4, id, edge) +
                (as
                  ? parts(
                      49,
                      y - 17,
                      9.9 * (as + s),
                      [
                        [as, peach, '4'],
                        [s, honey, '硫失 24e⁻'],
                      ],
                      30
                    )
                  : parts(49, y - 17, 9.9 * s, [[s, honey, '硫失 12e⁻']], 30))
              )
            }
          ) +
          r(52, 183, 15, 10, peach) +
          t(190, 194, '路径Ⅱ中砷还失去 2 × 2 = 4 个电子', edge, 13) +
          band(237, '转移电子数之比　12∶(4 + 24) = 3∶7')
        )
      },
      [
        [
          '先看平均化合价',
          raw`雌黄中砷为 $+3$ 价，硫为 $-2$ 价。路径Ⅰ中砷不变价，硫的平均化合价升至 $+2$。路径Ⅱ中砷和硫分别升至 $+5$ 和 $+6$ 价。`,
        ],
        [
          '按原子个数求和',
          raw`路径Ⅰ中每摩尔雌黄失去 $3\times4=12\ \mathrm{mol}$ 电子。路径Ⅱ中砷、硫都失电子，分别为 $2\times2=4\ \mathrm{mol}$ 和 $3\times8=24\ \mathrm{mol}$。两条路径的电子转移数之比为 $3:7$。`,
        ],
      ],
      259
    )
    examFigure(
      'C2023-重庆-4',
      '标准状况下氟气体积与二氟化氧等产物的计量关系',
      (i) => {
        if (!i)
          return (
            mid(22, '按题给方程式核对物质的量') +
            cell(180, 63, 326, '2F₂ + 2NaOH → OF₂ + 2NaF + H₂O', ink, ice, 16) +
            pair(62, 139, 'F', 'jade', 17) +
            t(224, 122, '标准状况下', edge) +
            t(223, 161, '消耗 44.8 L F₂', ink, 18) +
            note(220, '留意氧化产物、质量与电子对数的区别')
          )
        if (i === 1)
          return (
            mid(22, '先按电负性判断 OF₂ 中氧的化合价') +
            atom(180, 76, 'O', 'rose', 18) +
            each(
              [-1, 1],
              (d) =>
                l(180 + 13 * d, 84, 180 + 61 * d, 124, edge, 2) +
                atom(180 + 65 * d, 126, 'F', 'jade', 16) +
                t(180 + 66 * d, 166, '−1 价', blue)
            ) +
            t(180, 45, '+2 价', brick, 15) +
            mid(202, '氧从 −2 价升至 +2 价', brick) +
            band(241, 'OF₂ 是氧化产物，其中的氧失去 4e⁻')
          )
        return (
          mid(22, '44.8 L ÷ (22.4 L·mol⁻¹) = 2 mol', ink, 15) +
          each(
            [
              ['OF₂', '1 mol', '含 1 mol 分子'],
              ['NaF', '2 mol', '质量 84 g'],
              ['H₂O', '1 mol', '2 mol 孤电子对'],
            ],
            ([s, n, b], j) => {
              const y = 68 + 50 * j
              return pad(55, y, s, 72, j === 0 ? pine : ink) + t(147, y, n, ink) + t(260, y, b, edge, 14)
            }
          ) +
          note(223, '每生成 1 mol OF₂，转移 4 mol 电子')
        )
      },
      [
        [
          '从氟的价态反推氧',
          raw`在 $\ce{OF2}$ 中，氟的电负性比氧大，氟显 $-1$ 价，故氧为 $+2$ 价。氢氧化钠中的氧为 $-2$ 价。进入二氟化氧的氧被氧化，所以 $\ce{OF2}$ 是氧化产物。`,
        ],
        [
          '用标准状况下的体积换算',
          raw`反应消耗 $2\ \mathrm{mol}$ 氟气，得到 $1\ \mathrm{mol}$ 二氟化氧、$2\ \mathrm{mol}$ 氟化钠和 $1\ \mathrm{mol}$ 水。氧化产物的分子数为 $N_{\mathrm A}$。每个水分子中氧有两对孤电子对。`,
        ],
      ],
      263
    )
  }

  function writingBrush(x = 0, y = 0, a = 29, k = 1) {
    return g(
      x,
      y,
      panel(-4, -36, 8, 46, 'sand') +
        r(-3, -32, 2, 30, '#f4c780') +
        panel(-5, 3, 10, 8, graphite) +
        r(-3, 7, 6, 2, honey) +
        p('M-4 11H4L6 24L0 35L-6 23Z', edge, 1.55, '#ffffee') +
        f('M-6 20H-2V24H2V18H5V24L0 35L-6 25Z', graphite[1]),
      a,
      k
    )
  }
  function inkStick(x = 0, y = 0, a = -15, k = 1) {
    return g(
      x,
      y,
      panel(-13, -31, 26, 62, graphite) +
        r(-9, -28, 18, 54, graphite[0]) +
        rep(2, (j) => r(-8, j ? -27 : 23, 16, 3, honey)) +
        rep(3, (j) => g(0, -14 + 13 * j, f('M0 -5L6 0L0 5L-6 0Z', sun) + r(-2, -2, 4, 4, amber[3]))),
      a,
      k
    )
  }
  function xuanPaper(x = 0, y = 0, a = 13, k = 1) {
    return g(
      x,
      y,
      rep(3, (j) =>
        chip(-19 - 2 * j, -22 - 2 * j, 46, 52, j === 2 ? '#fffced' : j ? '#f2e1bc' : '#d8b78f', 2)
      ) +
        panel(-24, -27, 47, 5, 'sand') +
        panel(-24, 22, 47, 5, 'sand') +
        r(11, 10, 7, 7, brick) +
        p('M-17 7L-12 -4L-5 0L2 -13L9 -2L16 -5M-8 13H7M-3 16H3', edge, 2),
      a,
      k
    )
  }
  function inkStone() {
    return (
      panel(-28, -23, 56, 46, graphite) +
      chip(-23, -17, 46, 34, graphite[1], 6) +
      p('M-18 -4L-15 -12H15L19 -4L16 5L-14 7Z', 'none', 0, graphite[0]) +
      r(-12, -10, 11, 3, graphite[3]) +
      r(-18, 11, 34, 3, graphite[2])
    )
  }
  function pineLog(x, y, a = 0, k = 1) {
    return g(
      x,
      y,
      panel(-37, -12, 66, 24, amber) +
        r(-32, -8, 59, 5, amber[3]) +
        r(-26, 2, 45, 3, amber[1]) +
        ball(30, 0, 12, 'sand') +
        o(30, 0, 7, amber[4], amber[1], 1.4) +
        o(30, 0, 3, amber[3]),
      a,
      k
    )
  }
  {
    examFigure(
      'C2024-北京-14',
      '高锰酸钾和碘化钾恰好反应的两组数据',
      (i) => {
        if (!i)
          return (
            mid(23, '每组均取 0.001 mol KI，恰好完全反应') +
            each(
              [
                ['①　起始酸性', 'n mol', 'Mn²⁺', 'I₂'],
                ['②　起始中性', '10n mol', 'MnO₂', 'IOₓ⁻'],
              ],
              ([s, m, a, b], j) => {
                const x = 11 + j * 171
                return scene(
                  x,
                  39,
                  166,
                  158,
                  t(x + 83, 63, s, edge) +
                    t(x + 83, 97, m + ' KMnO₄', ink) +
                    arrow(x + 83, 109, x + 83, 140, edge) +
                    pad(x + 44, 175, a, 71) +
                    pad(x + 121, 175, b, 69)
                )
              }
            ) +
            note(227, '已知酸性减弱时，MnO₄⁻ 的氧化性减弱')
          )
        if (i === 1)
          return (
            mid(22, '①　Mn 从 +7 价降到 +2 价') +
            chargeTransfer(71, ['10I⁻', '5I₂'], ['2MnO₄⁻', '2Mn²⁺'], 10) +
            note(186, '1 mol I⁻ 被氧化时失去 1 mol 电子') +
            band(226, 'n = 0.001 ÷ 5 = 0.0002')
          )
        return (
          mid(22, '②　10n mol = 0.002 mol') +
          each([0, 1], (j) => {
            const x = 95 + 170 * j
            return (
              pad(x, 61, 'MnO₄⁻ → MnO₂', 143, blue) +
              eRow(x - 25, 96, 3, 25, 9) +
              t(x, 133, '+7 → +4，得 3e⁻', blue)
            )
          }) +
          redoxPath(16, 181, 'I⁻ 中 I　−1', 'IOₓ⁻ 中 I　+5', '失 6e⁻', brick, 328) +
          band(228, '+5 − 2x = −1，解得 x = 3')
        )
      },
      [
        [
          '用第一组确定用量',
          raw`①中每个锰原子得五个电子，每个碘离子失一个电子。因此 $n(\ce{KI}):n(\ce{KMnO4})=5:1$，$n=0.0002$。碘单质是双原子分子，故 $n(\ce{Mn^2+}):n(\ce{I2})=2:5$。`,
        ],
        [
          '由第二组反推化合价',
          raw`②中每消耗一份碘离子就消耗两份高锰酸根，两个锰原子共得六个电子。因此碘从 $-1$ 价升到 $+5$ 价。由产物离子所带电荷可知 $x=3$。配平得 $\ce{I- + 2MnO4- + H2O -> IO3- + 2MnO2 v + 2OH-}$，体系的 pH 会升高。`,
        ],
      ],
      250
    )
    examFigure(
      'C2024-山东-1',
      '文房四宝的原料和制作工序',
      (i) => {
        if (!i)
          return (
            cases(
              [
                [writingBrush(), '湖笔', '竹管与尾毫'],
                [inkStick(), '徽墨', '松木制烟'],
                [xuanPaper(), '宣纸', '树皮制浆'],
                [inkStone(), '端砚', '端石制砚'],
              ],
              13,
              96
            ) + note(239, '哪一道工序中有元素的化合价发生变化？')
          )
        if (i === 1)
          return (
            mid(23, '制墨用的黑色烟炱从哪里来？') +
            pineLog(62, 118, -16) +
            arrow(110, 108, 140, 108, edge) +
            flame(177, 105, '#e0782e', 1.1) +
            pineLog(177, 143, 5, 0.72) +
            arrow(213, 99, 251, 97, edge) +
            g(295, 102, grains(18, graphite), 0, 1.3) +
            t(57, 191, '松木', edge) +
            t(179, 191, '不完全燃烧', brick) +
            t(295, 191, '烟炱', edge) +
            note(234, '留意空气中的氧气也参加了反应')
          )
        return (
          mid(23, '以燃烧产物中的水为例') +
          pair(73, 83, 'O', 'rose') +
          dash(128, 85, 219, 85, edge) +
          h2o(252, 76, 15) +
          h2o(308, 76, 15) +
          t(73, 147, '氧气中 O', edge) +
          t(283, 147, '水中 O', edge) +
          redoxPath(16, 189, '0 价', '−2 价', '得电子', blue, 328) +
          band(236, '松木制烟涉及氧化还原反应')
        )
      },
      [
        [
          '追溯黑烟的来源',
          '湖笔装配和端石雕刻主要改变形状。题示制墨工序中，松木燃烧不充分，形成含碳的细小颗粒，称为烟炱。判断反应类型时，要把参与反应的氧气也考虑进去。',
        ],
        [
          '找出变价的元素',
          raw`燃烧时氧气参与反应，氧元素的化合价由 $0$ 降到 $-2$，有电子转移。题中制墨的这道工序发生了氧化还原反应。`,
        ],
      ],
      258
    )
    examFigure(
      'C2024-山东-14',
      '红色钧瓷发色剂与两种溶液作用后的实验现象',
      (i) => {
        if (!i)
          return (
            mid(22, '两管中起初均有少量砖红色 Cu₂O') +
            each(
              [
                ['甲　0.3 mol·L⁻¹ HNO₃', '浅蓝色', '固体变色', '再遇浓硝酸，固体消失'],
                ['乙　6 mol·L⁻¹ 氨水', '无色', '固体溶解', '静置后，溶液变为深蓝色'],
              ],
              ([s, a, b, d], j) => {
                const x = 11 + 171 * j
                return scene(
                  x,
                  37,
                  166,
                  186,
                  t(x + 83, 63, s, ink, 13) +
                    tube(x + 41, 156, j ? 'water' : '#9adafb', 73, 24, 0.78, j ? '' : tubeBottom(gray, 18)) +
                    t(x + 110, 107, a, edge) +
                    t(x + 110, 138, b, edge) +
                    t(x + 83, 202, d, edge, 13)
                )
              }
            ) +
            note(249, '甲管中变色后的固体用灰色代示')
          )
        if (i === 1)
          return (
            mid(23, '甲　Cu₂O 中的两个铜原子分别变价') +
            each(
              [
                ['+1 → 0', 'Cu 固体', '得 1e⁻', blue],
                ['+1 → +2', '浅蓝色 Cu²⁺', '失 1e⁻', brick],
              ],
              ([s, a, b, c], j) => {
                const x = 94 + j * 172
                return (
                  atom(x, 62, 'Cu', copper, 19) +
                  t(x, 107, s, c) +
                  arrow(x, 118, x, 156, c) +
                  t(x + 41, 142, b, c, 13) +
                  pad(x, 186, a, 128, c)
                )
              }
            ) +
            band(236, 'Cu₂O + 2H⁺ → Cu + Cu²⁺ + H₂O')
          )
        return (
          mid(23, '乙　先看氨水中的溶解，再看静置变色') +
          tube(64, 142, 'water', 98, 29, 0.73) +
          tube(294, 142, '#183e98', 98, 29, 0.73) +
          arrow(107, 102, 247, 102, edge) +
          t(178, 87, '空气中的 O₂', edge) +
          t(63, 174, '无色', edge) +
          t(294, 174, '深蓝色', blue) +
          pad(85, 209, '一价铜的氨配合物', 149) +
          pad(275, 209, '二价铜的氨配合物', 149, blue) +
          note(248, 'Cu₂O 溶于氨水与配位有关，不能由此判为两性')
        )
      },
      [
        [
          '识别歧化反应',
          raw`甲中出现浅蓝色溶液，说明有 $\ce{Cu^2+}$ 生成。同时有部分 $+1$ 价铜被还原为单质，发生歧化。第一步可用酸性条件下的歧化解释，随后沉淀被浓硝酸氧化而溶解。`,
        ],
        [
          '把配位和氧化分开',
          raw`乙中氧化亚铜溶于氨水，先形成无色的一价铜氨配合物。静置后空气中的氧气将一价铜氧化为二价铜，产生深蓝色的配合物。氧化亚铜能这样溶解，不能证明它是两性氧化物。`,
        ],
      ],
      269
    )
  }

  function wallPanel(x, y, k = 1) {
    return g(
      x,
      y,
      panel(-55, -46, 110, 92, 'sand') +
        chip(-49, -39, 98, 78, '#efddbe', 4) +
        rep(3, (j) => r(-46, -32 + 29 * j, 91, 2, '#dfc698')) +
        p('M-49 28H-29V13H-15V-4H4V-18H18V-27H48', amber[1], 5) +
        p('M-21 14H-3V24H20M8 -16V10H27', amber[2], 3) +
        flower(-24, -7, 'clay', 0.64) +
        flower(11, -17, 'clay', 0.66) +
        leaf(24, 7, 0.47, -8) +
        leaf(-30, 9, 0.38, 74) +
        flower(27, 25, 'rose', 0.48) +
        p('M-9 -39V-29H-3V-23H-9V-16M48 -14H36V-7H30', gray, 1.6),
      0,
      k
    )
  }
  function peroxide(x, y) {
    return structure(
      x,
      y,
      [
        [-65, 36, 'H'],
        [-33, 0, 'O'],
        [33, 0, 'O'],
        [65, -36, 'H'],
      ],
      [
        [0, 1],
        [1, 2],
        [2, 3],
      ]
    )
  }
  {
    examFigure(
      'C2024-江苏-2',
      '含铅颜料壁画修复反应中的粒子、化学键与价态',
      (i) => {
        if (!i)
          return (
            mid(22, '壁画修复的反应') +
            band(63, 'PbS + 4H₂O₂ → PbSO₄ + 4H₂O', ink, ice, 16) +
            wallPanel(83, 151, 1.13) +
            table(166, 94, 180, [
              ['S²⁻', '核外电子'],
              ['H₂O₂', '化学键类型'],
              ['SO₄²⁻', '硫的化合价'],
              ['H₂O', '空间构型'],
            ])
          )
        if (i === 1)
          return (
            mid(23, '分开考查粒子所带电荷和原子间的键') +
            t(85, 65, 'S²⁻ 核外电子', edge) +
            t(261, 65, 'H₂O₂ 成键示意', edge) +
            each([2, 8, 8], (n, j) => {
              const y = 99 + 34 * j
              return t(39, y + 5, n, ink) + eRow(59, y, n, 12, 5)
            }) +
            peroxide(261, 130) +
            note(207, '硫离子有 18 个电子。过氧化氢中只有共价键') +
            note(238, '右侧只标出连接方式，未表示立体构型')
          )
        return (
          mid(23, '硫酸根中四个氧的化合价之和为 −8') +
          sulfateShape(83, 97) +
          t(83, 174, 'SO₄²⁻', edge, 16) +
          pad(250, 71, 'x + 4 × (−2) = −2', 172) +
          arrow(251, 90, 251, 118, pine) +
          pad(251, 148, 'x = +6', 132, pine) +
          h2o(75, 206, 18) +
          t(235, 222, '水分子呈 V 形', edge)
        )
      },
      [
        [
          '见到离子先数电子',
          raw`硫原子有 $16$ 个电子，$\ce{S^2-}$ 有 $18$ 个，电子排布为 2、8、8。$\ce{H2O2}$ 分子内含氧氧单键和氢氧单键，均为共价键。这里过氧化氢中的氧为 $-1$ 价。`,
        ],
        [
          '用离子电荷验算',
          raw`硫酸根中每个氧都是 $-2$ 价，化合价的代数和为离子所带电荷数 $-2$，可求得硫为 $+6$ 价。水分子的氧原子还有两对孤电子对，水分子呈 V 形。`,
        ],
      ],
      262
    )
    examFigure(
      'C2024-江苏-6',
      '催化反应与电极反应表达式的逐项审核',
      (i) => {
        if (!i)
          return (
            mid(23, '对照原卷核查反应式') +
            optionLanes(
              [
                [monoNitrogen(0, 0, 14), '汽车尾气处理', 'NO 与 CO'],
                [electrodes(0, 29, 78, 54), '电催化脱氮', 'NO₃⁻ 转化为 N₂'],
                [ammonia(0, 0, 1.1), '硝酸工业', 'NH₃ 被氧化'],
                [co2(0, 0, 13), '制二甲醚', 'CO₂ 与 H₂'],
              ],
              66,
              47
            )
          )
        if (i === 1)
          return (
            mid(23, '尾气处理式两侧的氧原子数相等吗？') +
            each(
              [
                ['2NO + 4CO', 6],
                ['N₂ + 4CO₂', 8],
              ],
              ([s, n], j) => {
                const y = 63 + 43 * j
                return (
                  t(69, y + 5, s, edge) +
                  rep(n, (k) => ball(151 + 22 * k, y, 9, 'rose')) +
                  t(328, y + 5, n, brick, 15)
                )
              }
            ) +
            dash(15, 133, 345, 133, line) +
            mid(163, '硝酸根转化为氮气时，氮元素得电子') +
            redoxPath(16, 208, 'NO₃⁻　+5', 'N₂　0', '还原', blue, 328) +
            note(246, '在电解池中，得电子的一极是阴极')
          )
        return (
          mid(22, '二甲醚的一个分子中有几个碳原子？') +
          structure(
            179,
            69,
            [
              [-69, 29, 'CH₃'],
              [0, 0, 'O'],
              [69, 29, 'CH₃'],
            ],
            [
              [0, 1],
              [1, 2],
            ]
          ) +
          mid(147, '2CO₂ + 6H₂ ⇌ CH₃OCH₃ + 3H₂O', ink, 16) +
          table(33, 164, 294, [
            ['碳原子', '2 = 2'],
            ['氢原子', '12 = 6 + 6'],
            ['氧原子', '4 = 1 + 3'],
          ])
        )
      },
      [
        [
          '先查守恒和电极名称',
          raw`尾气处理式左边有六个氧原子，右边有八个，氧不守恒。电催化脱氮时，硝酸根中的氮从 $+5$ 价降为 $0$ 价，发生还原反应，应写成阴极反应。硝酸工业中氨催化氧化的目标含氮产物是一氧化氮。`,
        ],
        [
          '围绕目标产物配平',
          raw`按生成一个二甲醚分子计算，需要两个二氧化碳分子。四个氧原子中有三个进入水。右边共有十二个氢原子，左边要配六个氢分子。由此核对原卷给出的二甲醚合成反应式和条件。`,
        ],
      ],
      269
    )
  }

  function cyanamide(x, y) {
    return (
      structure(
        x,
        y,
        [
          [-59, 0, 'N'],
          [0, 0, 'C'],
          [59, 0, 'N'],
        ],
        [
          [0, 1, 2],
          [1, 2, 2],
        ]
      ) +
      p(`M${x - 80} ${y - 25}h-8v50h8M${x + 80} ${y - 25}h8v50h-8`, ink, 2) +
      t(x + 104, y - 21, '2−', ink, 14)
    )
  }
  function condenser(x, y, k = 1) {
    return g(
      x,
      y,
      chip(-75, -16, 150, 32, clear, 5) +
        p('M-72 -16H72L75 -11V11L72 16H-72L-75 11V-11Z', glass, 1.6) +
        r(-70, -13, 140, 26, colors.water) +
        p('M-57 -13V-37H-48V-13M47 13V37H56V13', glass, 2, colors.water) +
        p('M-99 -5H98V5H-99Z', glass, 1.6, white) +
        panel(-87, -9, 13, 18, pearl) +
        panel(75, -8, 13, 16, pearl) +
        r(-40, -12, 100, 3, white),
      10,
      k
    )
  }
  function motorcar(x = 0, y = 0, k = 1) {
    return g(
      x,
      y,
      tile(
        -55,
        -28,
        [
          '......oooooooooooo....',
          '.....omddodddddddmo...',
          '....omdwwodwdddwdwmo..',
          '...omdwwmoddddddwddmo.',
          '..omddddmoddddddddddmo',
          'oooaaaaaamaaaaaaaaamoo',
          'olhhhhhhamhhhhhhhhhhao',
          'olaaaammaammaaaamaaaao',
          'oaaoooaaaamaaaaoooaaao',
          'oaoocooaaaaaaaoocooaao',
          'oooocooooooooooocooooo',
          '..ocwco.......ocwco...',
          '..oocoo.......oocoo...',
          '...ooo.........ooo....',
        ],
        {
          o: graphite[0],
          w: white,
          d: '#87c2df',
          m: steel[1],
          c: zinc[2],
          a: '#d86338',
          h: '#f79258',
          l: sun,
        },
        5
      ),
      0,
      k
    )
  }
  function valenceGroups(x, y, n, per = 5, c = ice) {
    return rep(
      n,
      (j) => chip(x, y + 18 * j, 16 * per + 8, 16, c, 3) + eRow(x + 12, y + 8 + 18 * j, per, 16, 5)
    )
  }
  {
    examFigure(
      'C2024-江西-7',
      '氮同位素示踪反应及产物中的含氮离子',
      (i) => {
        if (!i)
          return (
            mid(22, '跟踪固氮反应中的 ¹⁵N') +
            structure(
              61,
              87,
              [
                [-27, 0, 'N'],
                [27, 0, 'N'],
              ],
              [[0, 1, 3]]
            ) +
            t(60, 136, '¹⁵N₂', edge, 15) +
            arrow(113, 87, 147, 87, edge) +
            cyanamide(244, 87) +
            t(244, 136, '两端均为 ¹⁵N', edge) +
            band(183, '¹⁵N₂ + C + 2LiH → Li₂[¹⁵NC¹⁵N] + H₂', ink, ice, 15) +
            note(225, '气体体积、杂化轨道、π 键与电子要分别核对')
          )
        if (i === 1)
          return (
            mid(23, '左上角的 15 表示质量数') +
            cyanamide(168, 83) +
            each(
              [
                ['−3', brick],
                ['+4', edge],
                ['−3', brick],
              ],
              ([s, c], j) => t(109 + j * 59, 138, s, c, 16)
            ) +
            mid(178, '2 × (−3) + 4 = −2', ink, 16) +
            band(223, '每条双键含一个 π 键，该离子共有两个')
          )
        return (
          mid(23, '得电子的一方只有氮元素') +
          each([0, 1], (j) => {
            const x = 95 + 170 * j
            return pad(x, 63, '¹⁵N　0 → −3', 135, blue) + eRow(x - 26, 99, 3, 26, 9)
          }) +
          mid(143, '两个氮原子共得 6e⁻', blue) +
          parts(
            37,
            167,
            286,
            [
              [4, peach, 'C 失 4e⁻'],
              [2, honey, 'H 失 2e⁻'],
            ],
            28
          ) +
          band(231, '生成 1 mol H₂，共转移 6 mol 电子')
        )
      },
      [
        [
          '由键型推得化合价',
          raw`在 $\ce{[N=C=N]^2-}$ 中，氮比碳的电负性大，碳显 $+4$ 价，两个等价的氮各为 $-3$ 价。同位素标记不影响这一判断。两个双键共含两个 $\pi$ 键。题给氮气的体积未注明温度和压强，不能直接按标准状况换算。`,
        ],
        [
          '从得电子的一方入手',
          raw`两个氮原子共得六个电子。另一侧石墨中的碳失四个电子，$\ce{LiH}$ 中两个 $-1$ 价氢共失两个电子，恰好相等。按生成 $1\ \mathrm{mol}$ 氢气计算，总共转移 $6N_{\mathrm A}$ 个电子。`,
        ],
      ],
      253
    )
    examFigure(
      'C2024-河北-15',
      '市售溴中两种卤素杂质与题给用量的关系',
      (i) => {
        if (!i)
          return (
            mid(22, '市售溴的纯度为 99%，杂质含 Cl₂ 和 I₂') +
            condenser(90, 97, 0.75) +
            t(91, 162, '仪器 C 局部示意', edge, 13) +
            table(175, 51, 172, [
              ['固体 R', '以 KBr 计'],
              ['质量', 'm g'],
              ['K₂Cr₂O₇', '294 g/mol'],
              ['用量', '理论量的 ¾'],
            ]) +
            note(211, '先辨别含卤粒子，再核对氧化剂的用量')
          )
        if (i === 1)
          return (
            mid(22, '从卤素单质的氧化性看除杂原理') +
            pad(180, 62, 'Cl₂  >  Br₂  >  I₂', 227, blue) +
            redoxPath(16, 111, 'Cl₂', '2Cl⁻', '得 2e⁻', blue, 328) +
            redoxPath(16, 162, '2Br⁻', 'Br₂', '失 2e⁻', brick, 328) +
            note(202, '溴离子能与氯气反应，不能以此除去碘') +
            note(235, 'C 是直形冷凝管。D 中草酸根使溴还原')
          )
        if (i === 2)
          return (
            mid(23, '用碘离子的失电子数核对计量关系') +
            chargeTransfer(68, ['10I⁻', '5I₂'], ['2MnO₄⁻', '2Mn²⁺'], 10) +
            mid(190, '按酸性条件补齐 H⁺ 和 H₂O', edge) +
            note(229, '左边需 16H⁺，右边有 8H₂O')
          )
        return (
          mid(23, '每个重铬酸根有两个 +6 价铬原子') +
          each([0, 1], (j) => {
            const x = 94 + 172 * j
            return pad(x, 63, 'Cr　+6 → +3', 123, blue) + eRow(x - 26, 94, 3, 26)
          }) +
          mid(138, '每 1 mol Cr₂O₇²⁻ 对应 6 mol Br⁻') +
          parts(
            24,
            160,
            312,
            [
              [3, mint, '实取理论量的 ¾'],
              [1, ice, '¼'],
            ],
            26
          ) +
          band(227, '294 × m ÷ (119 × 6) × ¾ ≈ 0.31m')
        )
      },
      [
        [
          '先辨别两种杂质',
          raw`氯气的氧化性比溴强，可氧化溴离子。仪器 C 是直形冷凝管。原卷 D 中的反应为 $\ce{K2C2O4 + Br2 -> 2KBr + 2CO2 ^}$，草酸根中的碳由 $+3$ 价升至 $+4$ 价。`,
        ],
        [
          '配平碘离子的氧化反应',
          raw`酸性条件下两个高锰酸根共得十个电子，恰好对应十个碘离子，得到 $\ce{2MnO4- + 10I- + 16H+ -> 2Mn^2+ + 5I2 + 8H2O}$。原卷另考查蒸发皿、冷水降温与液封的作用，以及玻璃棒引流时所靠的三层滤纸。`,
        ],
        [
          '从理论量折算',
          raw`固体按 $\ce{KBr}$ 计，所含溴离子的物质的量为 $\frac{m}{119}\ \mathrm{mol}$。重铬酸根中的两个铬原子共得六个电子。先将溴离子物质的量除以六，换算成重铬酸钾的理论质量，再乘 $\frac34$。`,
        ],
      ],
      257
    )
  }

  function ureaAdduct(x, y) {
    const atoms = [
      [0, 0, 'C'],
      [0, -47, 'O'],
      [-52, 30, 'N'],
      [52, 30, 'N'],
      [-93, 7, 'H'],
      [93, 7, 'H'],
      [-48, 72, 'H'],
      [48, 72, 'H'],
      [-35, 126, 'O'],
      [35, 126, 'O'],
      [-75, 154, 'H'],
      [75, 154, 'H'],
    ]
    const bonds = [
      [0, 1, 2],
      [0, 2],
      [0, 3],
      [2, 4],
      [3, 5],
      [2, 6],
      [3, 7],
      [8, 9],
      [8, 10],
      [9, 11],
    ]
    return g(
      x,
      y,
      dash(-48, 72, -35, 126, blue, 2.1, '4 4') +
        dash(48, 72, 35, 126, blue, 2.1, '4 4') +
        structure(0, 0, atoms, bonds)
    )
  }
  {
    examFigure(
      'C2024-浙江（1月）-4',
      '汽车尾气催化转化前后的含氮、含碳物质',
      (i) => {
        if (!i)
          return (
            mid(23, '尾气中 NO 与 CO 的催化转化') +
            motorcar(87, 104, 1.09) +
            each([0, 1], (j) => monoNitrogen(198 + 69 * j, 78, 12) + carbonMonoxide(198 + 69 * j, 129, 12)) +
            t(326, 84, 'NO', edge) +
            t(326, 135, 'CO', edge) +
            band(185, '2NO + 2CO → 2CO₂ + N₂', ink, ice, 16) +
            note(226, '从催化、电子转移和产物类别中找到错误说法')
          )
        if (i === 1)
          return (
            mid(23, '按题给方程式，一次追踪一种元素') +
            redoxPath(16, 74, '2NO　+2', 'N₂　0', '氮得 4e⁻', blue, 328) +
            eRow(126, 113, 4, 36) +
            redoxPath(16, 177, '2CO　+2', '2CO₂　+4', '碳失 4e⁻', brick, 328) +
            band(227, '生成 1 mol CO₂，转移 2 mol 电子')
          )
        return (
          mid(23, '看产物中的元素发生了哪种变化') +
          structure(
            93,
            76,
            [
              [-29, 0, 'N'],
              [29, 0, 'N'],
            ],
            [[0, 1, 3]]
          ) +
          co2(265, 77, 16) +
          t(93, 125, 'N₂', edge, 16) +
          t(265, 125, 'CO₂', edge, 16) +
          t(93, 162, '氮降价，被还原', blue) +
          t(265, 162, '碳升价，被氧化', brick) +
          pad(93, 200, '还原产物', 128, blue) +
          pad(265, 200, '氧化产物', 128, brick) +
          note(238, '本反应中 N₂ 只属于还原产物')
        )
      },
      [
        [
          '按一摩尔产物折算',
          raw`两个一氧化碳分子中的碳共失四个电子，两个一氧化氮分子中的氮共得四个电子。生成 $1\ \mathrm{mol}$ 二氧化碳对应转移 $2N_{\mathrm A}$ 个电子。催化剂能降低反应的活化能。`,
        ],
        [
          '分清氧化剂和氧化产物',
          raw`一氧化氮得电子，是氧化剂，其还原产物是 $\ce{N2}$。一氧化碳失电子，是还原剂，其氧化产物是 $\ce{CO2}$。氮气中的氮全都来自降价的氮，故氮气只属于还原产物。`,
        ],
      ],
      258
    )
    examFigure(
      'C2024-浙江（6月）-6',
      '甲醇处理含硝酸根废水的未配平反应',
      (i) => {
        if (!i)
          return (
            mid(22, '废水中的氮最终进入哪种物质？') +
            solution(66, 137, 'NO₃⁻', 96, 82) +
            arrow(128, 93, 229, 93, edge) +
            t(178, 77, 'CH₃OH', edge) +
            pad(291, 98, 'X', 80) +
            note(168, '题给反应式尚未配平') +
            band(213, 'H⁺ + CH₃OH + NO₃⁻ → X + CO₂ + H₂O', ink, ice, 15)
          )
        if (i === 1)
          return (
            mid(22, '依题意，含氮产物应对环境无害') +
            nitrogenDioxide(88, 71, 1.1) +
            t(88, 122, 'NO₂　污染大气', brick) +
            structure(
              266,
              71,
              [
                [-31, 0, 'N'],
                [31, 0, 'N'],
              ],
              [[0, 1, 3]]
            ) +
            t(266, 122, 'N₂　符合要求', pine) +
            redoxPath(16, 172, 'NO₃⁻　+5', 'N₂　0', '每个 N', blue, 328) +
            redoxPath(16, 231, 'CH₃OH　−2', 'CO₂　+4', '每个 C', brick, 328)
          )
        return (
          mid(22, '让得失电子数同时达到 30') +
          t(90, 56, '6 份 NO₃⁻', blue) +
          t(266, 56, '5 份 CH₃OH', brick) +
          valenceGroups(46, 72, 6, 5, ice) +
          valenceGroups(214, 81, 5, 6, warm) +
          t(90, 204, '6 × 5 = 30', blue) +
          t(266, 204, '5 × 6 = 30', brick) +
          band(243, '氧化剂与还原剂的物质的量之比为 6∶5')
        )
      },
      [
        [
          '由目标产物判断价态',
          raw`含氮产物应为氮气。每个氮原子由 $+5$ 价降到 $0$ 价，得五个电子。甲醇中碳为 $-2$ 价，升至 $+4$ 价，失六个电子。这里需要还原剂，不能用强氧化剂臭氧替代甲醇。`,
        ],
        [
          '按电子数凑最小整数比',
          raw`图中每行对应一个硝酸根或甲醇分子。$6\times5=5\times6$，故氧化剂与还原剂的物质的量之比为 $6:5$。若标准状况下生成 $11.2\ \mathrm L$ 二氧化碳，即 $0.5\ \mathrm{mol}$，则共转移 $3N_{\mathrm A}$ 个电子。`,
        ],
      ],
      265
    )
    examFigure(
      'C2024-海南-4',
      '脲与过氧化氢加合后两部分的连接方式',
      (i) => {
        if (!i)
          return (
            mid(22, '过氧化脲　CO(NH₂)₂·H₂O₂') +
            ureaAdduct(180, 102) +
            t(50, 67, '脲', edge) +
            t(44, 239, 'H₂O₂', edge) +
            t(296, 206, '观察两条', edge, 13) +
            t(296, 226, '虚线的位置', edge, 13)
          )
        if (i === 1)
          return (
            mid(23, '先区分分子内和分子间的作用') +
            structure(
              101,
              80,
              [
                [-53, 0, 'N'],
                [0, 0, 'H'],
                [125, 0, 'O'],
              ],
              [[0, 1]]
            ) +
            dash(113, 80, 209, 80, blue, 2.5, '5 5') +
            t(162, 64, '氢键', blue) +
            t(71, 125, '极性共价键', edge) +
            pair(178, 183, 'O', 'rose', 19) +
            arrow(179, 139, 179, 174, brick) +
            mid(242, '氧氧单键是非极性共价键', brick) +
            note(276, '图中只示意局部连接，不表示原子共面')
          )
        return (
          mid(23, '同一化合物中氧的化合价可不同') +
          each(
            [
              ['脲中的氧', 'C', '−2'],
              ['过氧化氢中的氧', 'O', '−1'],
            ],
            ([s, a, n], j) => {
              const x = 92 + 174 * j
              return (
                structure(
                  x,
                  81,
                  [
                    [-26, 0, a],
                    [26, 0, 'O'],
                  ],
                  [[0, 1, j ? 1 : 2]]
                ) +
                t(x, 131, s, edge, 13) +
                pad(x, 168, n + ' 价', 94, j ? blue : ink)
              )
            }
          ) +
          redoxPath(16, 224, 'H₂O₂ 中 O', 'H₂O 中 O', '可得电子', blue, 328) +
          band(276, '杀菌能力与过氧化氢的氧化性有关')
        )
      },
      [
        [
          '看清两种线',
          raw`图中 $\ce{N-H}$ 与另一分子的氧之间的虚线表示氢键。过氧化氢分子中的氧氧单键由相同原子形成，是非极性共价键。过氧化氢分子的四个原子并不共面。`,
        ],
        [
          '单独计算过氧化氢中的氧',
          raw`脲的羰基氧为 $-2$ 价。过氧化氢中氢显 $+1$ 价，两个氧均为 $-1$ 价。这样的氧能得电子，降至 $-2$ 价。过氧化脲具有氧化性，因而有杀菌作用。`,
        ],
      ],
      298
    )
  }

  function hardness(x = 0, y = 0, k = 1) {
    return g(
      x,
      y,
      panel(-31, -32, 62, 64, steel) +
        chip(-27, -28, 54, 56, white, 3) +
        r(-25, -20, 50, 44, colors.water) +
        rep(18, (j) => ball(-21 + 8 * (j % 6), 17 - 4 * Math.floor(j / 6) + 2 * Math.sin(j), 5, pearl)) +
        r(-25, -16, 4, 30, white) +
        r(18, -10, 3, 19, rim),
      0,
      k
    )
  }
  function pageBook() {
    return g(
      0,
      0,
      panel(-24, -29, 48, 60, 'slate') +
        r(-21, 23, 41, 6, ivory) +
        r(-19, 25, 39, 1, gray) +
        panel(-24, -32, 48, 55, 'azure') +
        r(-21, -29, 41, 49, '#235074') +
        rep(5, (j) => r(-24, -26 + 10 * j, 7, 3, '#ebd7b2')) +
        r(0, -25, 14, 36, '#fff5dd') +
        rep(4, (j) => r(3, -21 + 7 * j, 8 - (j % 2) * 2, 4, edge)),
      -8
    )
  }
  function countMolecules(y, left, right, icon, c = ink) {
    return each(
      [
        [left, 94],
        [right, 269],
      ],
      ([n, x]) => rep(n, (j) => g(x + (j - (n - 1) / 2) * 24, y, icon)) + t(x, y + 37, n + ' 个', c)
    )
  }
  function multiHalide(x, y, X = 'Cl') {
    const c = X === 'Cl' ? 'jade' : 'clay'
    return (
      l(x - 51, y, x + 51, y, edge, 3) +
      atom(x, y, 'I', purpleI, 17) +
      each([-1, 1], (d) => atom(x + d * 51, y, X, c, 18)) +
      p(`M${x - 73} ${y - 25}h-8v50h8M${x + 73} ${y - 25}h8v50h-8`, ink, 2) +
      t(x + 91, y - 21, '−', ink, 18)
    )
  }
  function inkCycling(x, y, w = 59, h = 58, dark = false) {
    return vessel(x, y, w, h, 0.68, dark ? '#25387e' : 'water', '', false)
  }
  {
    examFigure(
      'C2024-湖南-6',
      '从古法炼锌到废水处理的四个反应场景',
      (i) => {
        if (!i)
          return (
            mid(22, '哪一个过程的反应式有误？') +
            cases(
              [
                [pageBook(), '火法炼锌', '炉甘石'],
                [saltSample(), '野外制氢', '氢化钙'],
                [hardness(), '锅炉水垢', '碳酸钠溶液'],
                [crystalGroup(greenSalt), '含铬废水', '绿矾'],
              ],
              41,
              90
            )
          )
        if (i === 1)
          return (
            mid(23, '依原卷检查炼锌式两侧的氧原子数') +
            t(94, 68, '2ZnCO₃ + C', edge, 16) +
            t(269, 68, '2Zn + 3CO', edge, 16) +
            dash(181, 49, 181, 166, gray) +
            countMolecules(110, 6, 3, ball(0, 0, 10, 'rose'), brick) +
            note(192, '锌、碳原子数相等，氧原子数却不相等') +
            band(232, '原式不满足质量守恒', brick, warm)
          )
        return (
          mid(23, '若仍以 Zn 和 CO 为产物，该怎样配平？') +
          cell(90, 69, 132, 'ZnCO₃', ink, white, 16) +
          atom(201, 63, 'C', graphite) +
          atom(253, 63, 'C', graphite) +
          t(309, 67, '补碳', edge) +
          t(89, 104, '带入 3 个 O', edge, 13) +
          arrow(176, 112, 176, 143, edge) +
          atom(60, 167, 'Zn', zinc, 18) +
          each([0, 1, 2], (j) => carbonMonoxide(146 + 70 * j, 167, 13)) +
          band(230, '高温下　ZnCO₃ + 2C → Zn + 3CO↑')
        )
      },
      [
        [
          '从氧元素突破',
          raw`原卷给出的炼锌方程式左侧含两个碳酸锌，带入六个氧原子。右侧只有三个一氧化碳，共三个氧原子。氧原子数不相等，原式有误。`,
        ],
        [
          '反推正确系数',
          raw`若每份 $\ce{ZnCO3}$ 中的氧全部进入 $\ce{CO}$，就要生成三份 $\ce{CO}$。其中一个碳原子由碳酸锌提供，另两个需由单质碳提供。另核对绿矾处理废水时，每个重铬酸根得六个电子，恰好需要六个亚铁离子。`,
        ],
      ],
      253
    )
    examFigure(
      'C2024-福建-7',
      '三种多卤离子的分解平衡与极性比较',
      (i) => {
        if (!i)
          return (
            mid(23, '三种多卤离子在水溶液中的分解平衡') +
            each(
              [
                ['I₃⁻ ⇌ I₂ + I⁻', '1.4 × 10⁻³'],
                ['ICl₂⁻ ⇌ ICl + Cl⁻', '6.0 × 10⁻³'],
                ['IBr₂⁻ ⇌ IBr + Br⁻', 'K'],
              ],
              ([s, k], j) => {
                const y = 65 + 52 * j
                return cell(113, y, 194, s, ink, white, 15) + cell(279, y, 116, k, edge, ice, 15)
              }
            ) +
            note(219, '比较平衡常数与键的极性，判断反应类型')
          )
        if (i === 1)
          return (
            mid(22, '取 ICl₂⁻ 检验“均为氧化还原反应”') +
            multiHalide(175, 83) +
            each(
              [
                ['Cl　−1', blue],
                ['I　+1', brick],
                ['Cl　−1', blue],
              ],
              ([s, c], j) => t(105 + 70 * j, 139, s, c)
            ) +
            mid(180, '若碘的化合价为 x', edge) +
            band(225, 'x + 2 × (−1) = −1，解得 x = +1')
          )
        return (
          mid(22, '分解后，逐一比较碘和氯的化合价') +
          l(73, 84, 145, 84, edge, 2) +
          atom(73, 84, 'I', purpleI) +
          atom(145, 84, 'Cl', 'jade') +
          t(203, 89, '+', edge, 18) +
          atom(267, 84, 'Cl', 'jade', 16) +
          t(292, 66, '−', ink, 18) +
          t(73, 137, '+1', brick, 16) +
          t(145, 137, '−1', blue, 16) +
          t(267, 137, '−1', blue, 16) +
          mid(179, 'ICl 与 Cl⁻ 中各元素均未变价') +
          band(225, '仅这一例就足以否定“均为”')
        )
      },
      [
        [
          '用一个实例检查全称判断',
          raw`“均为”要求三种反应全都符合。先取 $\ce{ICl2-}$。氯比碘的电负性大，氯为 $-1$ 价，碘为 $+1$ 价。`,
        ],
        [
          '分别看两个产物',
          raw`$\ce{ICl}$ 中碘仍为 $+1$ 价，氯为 $-1$ 价，游离的氯离子也为 $-1$ 价。这个分解反应没有元素变价，足以否定全称判断。另可由氯比溴的电负性大，判断 $\ce{I-Cl}$ 键的极性大于 $\ce{I-Br}$ 键。`,
        ],
      ],
      249
    )
    examFigure(
      'C2024-黑吉辽-4',
      '二氧化硫、硫化氢和单质硫的连续转化',
      (i) => {
        if (!i)
          return (
            mid(23, '两次转化中的硫元素') +
            each(
              [
                ['SO₂', 'SO₃²⁻'],
                ['H₂S', 'S²⁻'],
              ],
              ([a, b], j) => {
                const y = 79 + 73 * j
                return (
                  pad(52, y, a, 68) +
                  pad(306, y, b, 75) +
                  arrow(94, y - 5, 148, 111, edge) +
                  arrow(211, 111, 259, y - 5, edge)
                )
              }
            ) +
            g(180, 111, grains(10, sulfur)) +
            t(180, 146, 'S', edge, 15) +
            t(119, 58, '①', ink, 18) +
            t(238, 58, '②', ink, 18) +
            t(235, 175, '碱、加热', edge, 13) +
            note(223, '区分硫原子数、离子数和电子转移数')
          )
        if (i === 1)
          return (
            mid(22, '①　两种反应物都提供硫原子') +
            mid(63, '2H₂S + SO₂ → 3S↓ + 2H₂O', ink, 16) +
            each([0, 1, 2], (j) => {
              const x = 82 + j * 98
              return atom(x, 107, 'S', sulfur) + t(x, 155, j < 2 ? '来自 H₂S' : '来自 SO₂', edge, 13)
            }) +
            mid(192, '3.4 g H₂S 对应 0.10 mol H₂S') +
            band(235, '产物中硫原子的物质的量为 0.15 mol')
          )
        return (
          mid(22, '②　同一种元素，分别升价和降价') +
          chargeTransfer(70, ['S　0', 'SO₃²⁻　+4'], ['2S　0', '2S²⁻　−2'], 4) +
          note(193, '2 mol 还原产物 S²⁻ 对应 4 mol 电子') +
          band(235, '生成 1 mol S²⁻，转移 2 mol 电子')
        )
      },
      [
        [
          '不能漏掉二氧化硫中的硫',
          raw`消耗 $0.10\ \mathrm{mol}$ 硫化氢时，还有 $0.05\ \mathrm{mol}$ 二氧化硫参加反应。两者带入的硫原子共 $0.15\ \mathrm{mol}$。另须注意，标准状况下 $11.2\ \mathrm L$ 二氧化硫含 $1.5\ \mathrm{mol}$ 原子。`,
        ],
        [
          '由还原产物倒算',
          raw`反应②中部分硫由 $0$ 价升至 $+4$ 价，另一部分降至 $-2$ 价。还原产物是 $\ce{S^2-}$，每生成 $1\ \mathrm{mol}$ 就转移 $2N_{\mathrm A}$ 个电子。另一个选项涉及亚硫酸钠溶液，其中亚硫酸根会水解，不能按完全未水解计算。`,
        ],
      ],
      258
    )
  }

  {
    const flaskStates = [false, true, false, true]
    function cycleBeakers(y) {
      return each(flaskStates, (state, j) => {
        const x = 51 + 86 * j
        return (
          inkCycling(x, y, 49, 61, state) +
          t(x, y + 27, state ? '蓝色' : '无色', state ? blue : edge, 13) +
          (j < 3 ? arrow(x + 28, y - 28, x + 53, y - 28, edge, 1.8, 6) : '')
        )
      })
    }
    examFigure(
      'C2024-黑吉辽-6',
      '碘钟反应中溶液颜色的周期性变化',
      (i) => {
        if (!i)
          return (
            mid(22, '含过氧化氢、淀粉、碘酸钾等的混合液') +
            cycleBeakers(121) +
            note(179, '同一溶液反复变色，图中只截取部分现象') +
            band(223, '几分钟后，溶液稳定为蓝色', ink, ice)
          )
        if (i === 1)
          return (
            mid(23, '淀粉在这个实验中作指示剂') +
            inkCycling(70, 137, 81, 81, true) +
            each([0, 1, 2], (j) => g(179 + 52 * j, 94, ball(-9, 0, 10, purpleI) + ball(9, 0, 10, purpleI))) +
            t(231, 145, '生成游离碘', blue) +
            arrow(206, 165, 116, 129, blue) +
            note(218, '蓝色反映淀粉与碘的显色作用')
          )
        return (
          mid(22, '蓝色褪去后能否再次出现？') +
          inkCycling(77, 139, 81, 77, true) +
          inkCycling(283, 139, 81, 77, false) +
          arrow(126, 76, 233, 76, edge) +
          t(179, 59, '碘转为化合态', edge, 13) +
          arrow(234, 126, 127, 126, blue) +
          t(180, 153, '又出现游离碘', blue, 13) +
          note(191, '褪色时游离碘减少，随后还会重新显色') +
          band(226, '这种颜色变化不能归因于 H₂O₂ 漂白')
        )
      },
      [
        [
          '先找显色物质',
          '在本题条件下，溶液由无色变为蓝色，反映有游离碘生成，淀粉遇碘显蓝色。图中的碘粒子只示意显色与碘有关，不表示溶液中各含碘粒子的实际比例。',
        ],
        [
          '用反复显色解释褪色',
          '游离碘转为化合态时蓝色消失。随后又有游离碘生成，溶液重新显蓝色。淀粉在这里作指示剂，不能看到褪色就说过氧化氢起了漂白作用。',
        ],
      ],
      248
    )
    examFigure(
      'C2025-上海-32',
      '真空还原中锗、磷的价态与结晶水的计数',
      (i) => {
        if (!i)
          return (
            mid(22, '真空还原阶段，给出的主要物质') +
            pad(87, 69, 'GeO₂', 134) +
            pad(266, 69, 'NaH₂PO₂·H₂O', 157) +
            each([87, 266], (x) => arrow(x, 85, x, 117, edge)) +
            pad(87, 147, 'GeO', 134) +
            pad(266, 147, 'Na₄P₂O₇', 157) +
            pad(266, 184, 'H₃PO₄', 157) +
            note(231, '两种产物都含磷，怎样确定各自的系数？')
          )
        if (i === 1)
          return (
            mid(22, '磷在两种产物中都为 +5 价') +
            redoxPath(16, 79, 'P　+1', 'P　+5', '失 4e⁻', brick, 328) +
            eRow(129, 115, 4, 34, 9) +
            redoxPath(16, 173, '2Ge　+4', '2Ge　+2', '得 4e⁻', blue, 328) +
            band(226, 'NaH₂PO₂·H₂O 与 GeO₂ 的系数比为 1∶2')
          )
        return (
          mid(21, '用 4 份含钠原料配出 1 份 Na₄P₂O₇') +
          each([0, 1, 2, 3], (j) => {
            const x = 48 + j * 87
            return atom(x, 61, 'P', 'ochre', 15) + arrow(x, 84, x, 104, j < 2 ? blue : pine)
          }) +
          parts(
            17,
            111,
            326,
            [
              [2, ice, 'Na₄P₂O₇ 中 2 个 P'],
              [2, mint, '2H₃PO₄ 中 2 个 P'],
            ],
            27
          ) +
          note(173, '原料共含 16 个氢原子，磷酸分去 6 个') +
          mid(203, '8GeO₂ + 4NaH₂PO₂·H₂O', ink, 15) +
          mid(231, '→ 8GeO + Na₄P₂O₇ + 2H₃PO₄ + 5H₂O', pine, 15)
        )
      },
      [
        [
          '先定变价元素的比例',
          raw`次磷酸钠中的磷为 $+1$ 价，升至 $+5$ 价，每个磷原子失四个电子。锗由 $+4$ 价降到 $+2$ 价，每个锗原子得两个电子，故一个磷原子对应两个锗原子。`,
        ],
        [
          '由钠定磷，再补水',
          raw`钠全部进入焦磷酸钠，四份原料对应一份焦磷酸钠，剩下两个磷原子进入两份磷酸。每份 $\ce{NaH2PO2*H2O}$ 含四个氢原子，所以还要生成五份水。最后核对，两侧均有 $28$ 个氧原子。`,
        ],
      ],
      259
    )
  }

  function planetEarth(x, y, k = 1) {
    return g(
      x,
      y,
      tile(
        -31,
        -31,
        [
          '.....llllll.....',
          '...llwwwwwblg...',
          '..lgghhgggbggg..',
          '.lbhhgbbggbbggd.',
          '.bggbbbbbbbgggd.',
          'lbgbbbwwwwbbgggd',
          'lbbbbbbggggbbggd',
          'lbwwbbgggggbbbbd',
          'lbbbggggghhhbbbd',
          'lbbbggggggggbbbd',
          'dbbbbgggggddbbbd',
          '.dbbbbbggddbbbd.',
          '.ddbbbbggdbbbdd.',
          '..ddbbbddbbbdd..',
          '...dddbbbbbdd...',
          '.....dddddd.....',
        ],
        { l: '#b0e2fb', w: white, b: '#3a86b6', d: '#234361', g: '#55a762', h: '#b1c85d' },
        4
      ),
      0,
      k
    )
  }
  function pores(x, y, hasH = true, k = 1) {
    return g(
      x,
      y,
      panel(-63, -43, 126, 86, graphite) +
        rep(2, (j) => {
          const u = -52 + j * 57
          return (
            chip(u, -44, 46, 76, ivory, 5) +
            rep(4, (q) => r(u + 6 + 30 * (q % 2), -28 + 13 * q, 4, 6, steel[2])) +
            (hasH ? rep(2, (q) => ball(u + 21, -25 + 34 * q, 10, pearl)) : '')
          )
        }),
      0,
      k
    )
  }
  function windScene(x, y) {
    const ground =
      p(
        'M0 106H24V92H43V86H72V97H110V91H149V88H174V94H212V83H230V76H252V87H263V95H318V89H330V130H0Z',
        'none',
        0,
        '#72859c'
      ) +
      f('M0 117H53V111H81V108H136V114H222V107H251V102H305V113H330V131H0Z', '#4d627c') +
      rep(24, (j) =>
        r(((j * 47) % 312) + 6, 117 + 6 * Math.sin(j * 11), (j % 5) + 3, 3, j % 2 ? zinc[3] : graphite[1])
      )
    return g(
      x,
      y,
      chip(0, 0, 330, 132, '#162f4d', 6) +
        rep(37, (j) => r(7 + ((j * 113) % 313), 7 + ((j * 63) % 79), (j % 3) + 1, 2, j % 5 ? white : honey)) +
        planetEarth(282, 36, 0.71) +
        ground +
        rep(4, (j) => {
          const u = 16 + 44 * j
          return (
            l(u, 19 + (j % 2) * 9, u + 48, 70 + (j % 2) * 9, '#ffdf8a', 2) +
            ball(u + 49, 70 + (j % 2) * 9, 7, pearl)
          )
        })
    )
  }
  function sodaTower(x = 0, y = 0, k = 1) {
    return g(
      x,
      y,
      rep(2, (j) => {
        const u = -23 + 26 * j
        return (
          panel(u, -28 + 10 * j, 21, 52 - 10 * j, steel) +
          panel(u - 1, -29 + 10 * j, 23, 7, pearl) +
          rep(3, (n) => r(u + 2, -11 + n * 11, 17, 4, j ? honey : mint)) +
          r(u + 4, -20 + j * 10, 2, 40 - j * 10, white)
        )
      }) +
        p('M-14 -27V-33H16V-18', graphite[1], 5) +
        panel(-30, 23, 60, 7, graphite),
      0,
      k
    )
  }
  {
    examFigure(
      'C2025-北京-1',
      '月壤钛铁矿孔道中的氢与取水条件',
      (i) => {
        if (!i)
          return (
            windScene(15, 12) +
            mid(168, '太阳风中的氢被月壤钛铁矿吸附') +
            pad(83, 209, '吸氢钛铁矿', 132) +
            arrow(158, 204, 207, 204, edge) +
            t(182, 191, '加热', edge, 13) +
            pad(276, 209, 'Fe 和水蒸气', 121) +
            note(250, '图中白点示意氢原子，未按比例绘制')
          )
        if (i === 1)
          return (
            mid(23, '水分子中的氢来自哪里？') +
            pores(84, 112) +
            arrow(156, 110, 213, 110, edge) +
            h2o(271, 100, 25) +
            t(85, 180, '矿物孔道吸附氢', edge) +
            t(267, 180, '产物中的水', edge) +
            band(229, '仅看 FeTiO₃ 的化学式，里面没有 H')
          )
        return (
          mid(22, '比较两种样品能否满足同一条件') +
          pores(85, 99, true, 0.9) +
          pores(270, 99, false, 0.9) +
          t(270, 112, '？', brick, 32) +
          t(85, 168, '月壤样品', ink) +
          t(270, 168, '地球矿样', ink) +
          t(85, 199, '已知吸附了氢', pine) +
          t(270, 199, '储氢情况未知', brick) +
          band(243, '只知道矿物相同，不能推出加热后一定产水')
        )
      },
      [
        [
          '从水追溯氢的来源',
          raw`$\ce{FeTiO3}$ 中只含铁、钛和氧。月壤中的这种矿物有亚纳米孔道，能吸附并储存太阳风中的氢原子，为生成水提供氢元素。`,
        ],
        [
          '检验能否推广',
          '月壤样品已有储氢的证据，地球矿样能否满足这一条件尚未说明。不能断言直接加热地球矿样也一定生成水。月壤中铁元素变为单质时发生还原反应，水蒸气液化还会放热。',
        ],
      ],
      271
    )
    examFigure(
      'C2025-北京-5',
      '四种铵盐反应中氮元素的去向',
      (i) => {
        if (!i)
          return (
            mid(22, '哪种变化能体现 NH₄⁺ 的还原性？') +
            optionLanes(
              [
                [ammonia(), 'NH₄HCO₃', '受热生成 NH₃'],
                [saltSample(), 'NH₄Cl 和 NaNO₂', '受热生成 N₂'],
                [vessel(0, 31, 64, 59), 'NH₄Cl 溶液', 'Mg(OH)₂ 溶解'],
                [precipitate(0, 31, 64, 57), '(NH₄)₂SO₄', '遇 BaCl₂ 有沉淀'],
              ],
              62,
              48
            )
          )
        if (i === 1)
          return (
            mid(23, '先标铵根中氮的化合价') +
            tetrahydride(86, 104) +
            t(133, 65, '+', ink, 19) +
            t(251, 86, 'x + 4 × (+1) = +1', edge) +
            pad(251, 131, 'x = −3', 120, pine) +
            note(195, '示意成键。NH₄⁺ 的实际空间构型为正四面体') +
            band(235, '氮的化合价升高，才体现铵根的还原性')
          )
        return (
          mid(23, '氯化铵与亚硝酸钠反应') +
          redoxPath(16, 77, 'NH₄⁺　−3', 'N　0', '失 3e⁻', brick, 328) +
          eRow(154, 112, 3, 26) +
          redoxPath(16, 169, 'NO₂⁻　+3', 'N　0', '得 3e⁻', blue, 328) +
          band(227, 'NH₄⁺ + NO₂⁻ → N₂↑ + 2H₂O')
        )
      },
      [
        [
          '把问题改成查找升价',
          raw`铵根中氮为 $-3$ 价。体现还原性，需要铵根失去电子，氮的化合价升高。生成氨时氮仍为 $-3$ 价，生成硫酸钡沉淀也没有使铵根中的氮变价。`,
        ],
        [
          '识别两种氮的归中',
          raw`铵根中的氮由 $-3$ 价升至 $0$ 价，亚硝酸根中的氮由 $+3$ 价降至 $0$ 价。每个铵根中的氮和一个亚硝酸根中的氮合起来生成一个氮分子。`,
        ],
      ],
      257
    )
    examFigure(
      'C2025-天津-7',
      '题给反应中叠氮根的电子数和相关物质的计量比',
      (i) => {
        if (!i)
          return (
            mid(22, '按题中数据换算，注意区分两种电子数') +
            table(22, 50, 316, [
              ['粒子内部', '1 mol N₃⁻ 所含电子'],
              ['反应过程', '转移的电子'],
              ['质量条件', '6.5 g 叠氮化钠'],
              ['气体体积', '留意温度与压强'],
            ]) +
            note(198, '对应的化学计量数') +
            mid(234, 'NaClO ∶ 叠氮化钠 ∶ N₂ = 1 ∶ 2 ∶ 3', ink, 16)
          )
        if (i === 1)
          return (
            mid(23, '一个 N₃⁻ 中共有多少个电子？') +
            rep(3, (j) => atom(69 + 82 * j, 73, 'N', 'azure', 17) + eRow(42 + 82 * j, 120, 7, 9, 4)) +
            t(307, 80, '负电荷', edge, 13) +
            electron(307, 120, 8) +
            mid(161, '7 × 3 + 1 = 22', ink, 16) +
            redoxPath(16, 216, 'ClO⁻　+1', 'Cl⁻　−1', '得 2e⁻', blue, 328)
          )
        return (
          mid(24, '先用摩尔质量换算') +
          cell(180, 66, 310, '6.5 g ÷ (65 g·mol⁻¹) = 0.10 mol', ink, white, 16) +
          parts(
            31,
            96,
            298,
            [
              [1, ice, '0.050 mol'],
              [1, mint, '0.050 mol'],
            ],
            30
          ) +
          dim(31, 139, 180, 139, pine) +
          t(106, 171, 'NaClO 的用量', pine, 13) +
          t(251, 171, '取叠氮化钠的一半', edge, 13) +
          band(227, '所需 NaClO 的理论用量为 0.050 mol')
        )
      },
      [
        [
          '分清所含电子和转移电子',
          raw`一个叠氮根比三个中性氮原子多一个电子，共有 $22$ 个电子。反应时氯由 $+1$ 价降为 $-1$ 价，每消耗一摩尔次氯酸钠转移两摩尔电子，对应消耗两摩尔叠氮化钠。`,
        ],
        [
          '由化学计量数换算',
          raw`叠氮化钠的摩尔质量为 $65\ \mathrm{g\cdot mol^{-1}}$。将质量换算成物质的量，再按题给比例除以二。气体体积的判断还需要温度和压强，不能直接套用标准状况下的气体摩尔体积。`,
        ],
      ],
      253
    )
  }

  function tetrahydride(x, y, centre = 'N', col = 'azure') {
    return g(
      x,
      y,
      l(0, 0, 0, -48, edge, 2.3) +
        l(0, 0, -48, 18, edge, 2.3) +
        rep(5, (j) => l(14 + j * 6, 1 + 2 * j, 12 + j * 6, 5 + 4 * j, edge, 1.8)) +
        f('M0 0L-6 48H6Z', edge) +
        atom(0, 0, centre, col, 16) +
        each(
          [
            [0, -48],
            [-48, 18],
            [48, 18],
            [0, 48],
          ],
          ([u, v]) => atom(u, v, 'H', pearl, 12)
        )
    )
  }
  {
    examFigure(
      'C2025-山东-1',
      '四项化学史成果中的物质转化',
      (i) => {
        if (!i)
          return (
            mid(22, '哪一个过程没有元素变价？') +
            cases(
              [
                [sodaTower(), '侯德榜', '联合制碱'],
                [electrodes(0, 31, 58, 54), '戴维', '电解盐酸'],
                [flame(0, 0, orange, 0.87), '拉瓦锡', '金属燃烧'],
                [ammonia(), '哈伯', '合成氨'],
              ],
              41,
              92
            )
          )
        if (i === 1)
          return (
            mid(22, '先追踪单质中的元素') +
            each(
              [
                ['电解盐酸', 'H⁺', 'H₂', '+1 → 0'],
                ['金属燃烧', 'O₂', '氧化物', '0 → 负价'],
                ['合成氨', 'N₂', 'NH₃', '0 → −3'],
              ],
              ([s, a, b, n], j) => {
                const y = 69 + j * 54
                return (
                  t(44, y, s, edge) +
                  pad(115, y, a, 52) +
                  arrow(147, y - 4, 177, y - 4, edge) +
                  pad(219, y, b, 68) +
                  t(302, y, n, blue)
                )
              }
            ) +
            note(228, '这三个过程都有元素由一种价态转变为另一种')
          )
        return (
          mid(22, '联合制碱中跟踪碳和氮') +
          each(
            [
              ['CO₂', 'NaHCO₃', 'Na₂CO₃', '+4'],
              ['NH₃', 'NH₄Cl', '', '−3'],
            ],
            ([a, b, c, v], j) => {
              const y = 67 + 69 * j
              return (
                pad(62, y, a, 83) +
                arrow(113, y - 5, 135, y - 5, edge) +
                pad(182, y, b, 85) +
                (c ? arrow(230, y - 5, 253, y - 5, edge) + pad(303, y, c, 85) : '') +
                each(c ? [62, 182, 303] : [62, 182], (x) => t(x, y + 28, v, pine, 14))
              )
            }
          ) +
          note(200, '碳酸氢钠分解放出的 CO₂ 中，碳也为 +4 价') +
          band(239, '联合制碱的这两步均无元素变价')
        )
      },
      [
        [
          '借助单质快速排查',
          raw`电解盐酸时氢由 $+1$ 价降为 $0$ 价。金属燃烧时氧从 $0$ 价降为负价。合成氨时氮由 $0$ 价降为 $-3$ 价。这三个变化都涉及氧化还原。`,
        ],
        [
          '沿流程核对化合价',
          raw`联合制碱的主要反应为 $\ce{NaCl + NH3 + CO2 + H2O -> NaHCO3 v + NH4Cl}$，再由碳酸氢钠分解制得碳酸钠。碳一直是 $+4$ 价，氮一直是 $-3$ 价，其余元素也没有变价。`,
        ],
      ],
      261
    )
    examFigure(
      'C2025-山东-9',
      '肼和四氧化三铁通过铜配离子发生反应的循环',
      (i) => {
        if (!i)
          return (
            mid(23, '从原卷循环图提取两组转化') +
            pad(68, 65, 'N₂H₄', 92) +
            arrow(123, 60, 232, 60, edge) +
            pad(292, 65, 'N₂、H⁺', 107) +
            pad(78, 128, '[Cu(N₂H₄)₂]²⁺', 136) +
            pad(281, 128, '[Cu(N₂H₄)₂]⁺', 136) +
            arrow(151, 108, 206, 108, edge) +
            arrow(206, 140, 151, 140, edge) +
            pad(69, 191, 'Fe²⁺', 93) +
            arrow(225, 186, 125, 186, edge) +
            pad(285, 191, 'Fe₃O₄、H⁺', 110) +
            note(238, '先看清上下两处 H⁺ 分别在哪一侧')
          )
        if (i === 1)
          return (
            mid(22, '把中间的铜配离子消去') +
            mid(61, 'N₂H₄ → N₂ + 4H⁺ + 4e⁻', brick, 15) +
            eRow(137, 96, 4, 29) +
            mid(145, 'Fe₃O₄ + 8H⁺ + 2e⁻ → 3Fe²⁺ + 4H₂O', blue, 15) +
            note(186, '每份 Fe₃O₄ 中有两个 +3 价铁，需得 2e⁻') +
            band(230, '第二式乘 2，与第一式相加消去电子')
          )
        return (
          mid(22, '再核对 H⁺ 的净变化') +
          parts(
            34,
            49,
            292,
            [
              [12, ice, '净消耗 12H⁺'],
              [4, mint, '抵消 4'],
            ],
            30
          ) +
          dim(34, 92, 326, 92, edge) +
          t(180, 116, '还原铁的氧化物消耗 16H⁺', edge, 13) +
          mid(155, '2Fe₃O₄ + N₂H₄ + 12H⁺', ink, 16) +
          mid(184, '→ 6Fe²⁺ + N₂ + 8H₂O', ink, 16) +
          band(231, 'H⁺ 被消耗，溶液的 pH 增大')
        )
      },
      [
        [
          '按电子守恒合并',
          raw`铜配离子在循环中反复转化。肼中的氮从 $-2$ 价升到 $0$ 价，每个肼分子失四个电子，氮气是氧化产物。每份 $\ce{Fe3O4}$ 还原为三份 $\ce{Fe^2+}$ 只需两个电子，故铁的半反应应乘二。`,
        ],
        [
          '抵消等量的氢离子',
          raw`两份四氧化三铁还原时消耗十六份氢离子，一份肼被氧化时生成四份氢离子。相加后净消耗十二份氢离子，溶液的 pH 增大。注意图中反复再生的是铜的配离子。`,
        ],
      ],
      260
    )
  }

  function crucible() {
    return (
      p('M-26 -18H26L18 18L11 24H-11L-18 18Z', edge, 1.8, pearl[4]) +
      f('M12 -13H24L16 17L10 22H-4L10 16Z', pearl[2]) +
      chip(-29, -22, 58, 8, white, 3) +
      p('M-29 -18V-22H29V-17L26 -14H-26Z', edge, 1.9, pearl[3]) +
      r(-21, -20, 42, 3, pearl[1]) +
      r(-24, -10, 4, 11, white)
    )
  }
  function paraRing(x, y, left, right, R = 24, col = ink) {
    return (
      inkBonds.ring(x, y, R, [0, 2, 4], edge, teal, 0) +
      l(x - R, y, x - R - 18, y, edge, 2) +
      l(x + R, y, x + R + 18, y, edge, 2) +
      t(x - R - 21, y + 5, left, col, 14, 'end') +
      t(x + R + 21, y + 5, right, col, 14, 'start')
    )
  }
  function activeStrip(x, y) {
    return g(
      x,
      y,
      rep(4, (j) => ball(-42 + 28 * j, 0, 13, steel)) +
        rep(3, (j) => ball(-28 + 28 * j, -9, 7, sulfur) + ball(-28 + 28 * j, 9, 7, sulfur))
    )
  }
  function brominePair(x = 0, y = 0, k = 1) {
    return g(x, y, ball(-14, 0, 14, ore) + ball(14, 0, 14, ore), 0, k)
  }
  {
    examFigure(
      'C2025-河南-13',
      '铑铁催化循环中各步进入与离开催化剂的物质',
      (i) => {
        if (!i)
          return (
            mid(23, 'Rh−Fe 催化，按图中步骤顺序读一整圈') +
            each(
              [
                ['Ⅰ', 'CO 和 O₂'],
                ['Ⅱ', 'CH₄'],
                ['Ⅲ', 'CH₃COOH'],
                ['Ⅳ', 'CO'],
                ['Ⅴ', 'CH₄'],
                ['Ⅵ', 'CH₃COOH'],
              ],
              ([j, s], n) => {
                const x = n < 3 ? 90 : 270,
                  y = 68 + 53 * (n % 3)
                return t(x - 65, y, j, edge, 15) + cell(x + 18, y, 119, s, ink, white)
              }
            ) +
            activeStrip(181, 222) +
            t(50, 227, '载体', edge) +
            t(300, 227, '局部示意', edge, 13)
          )
        if (i === 1)
          return (
            mid(22, '中间体相消，只保留进入和离开的分子') +
            each(
              [
                ['Ⅰ、Ⅱ', 'CO + O₂ + CH₄', 'Ⅲ'],
                ['Ⅳ、Ⅴ', 'CO + CH₄', 'Ⅵ'],
              ],
              ([a, b, c], j) => {
                const y = 66 + 95 * j
                return (
                  t(80, y, '进入　' + a, edge) +
                  t(275, y, '离开　' + c, edge) +
                  cell(85, y + 37, 145, b, blue, ice) +
                  dash(164, y + 32, 201, y + 32, edge) +
                  cell(276, y + 37, 133, 'CH₃COOH', pine, fog)
                )
              }
            ) +
            note(239, '按全循环求和，不能把每一行当作独立反应')
          )
        return (
          mid(22, '全循环的物质收支') +
          mid(62, '2CH₄ + 2CO + O₂ → 2CH₃COOH', ink, 16) +
          pair(74, 110, 'O', 'rose', 15) +
          arrow(129, 110, 203, 110, edge) +
          each([0, 1], (j) => pad(277, 92 + j * 44, 'CH₃COOH', 121, pine)) +
          t(74, 174, '1 mol', edge) +
          t(276, 174, '2 mol', pine) +
          note(211, '全部反应物的原子都进入目标产物') +
          band(251, '每消耗 1 mol O₂，可生成 2 mol 乙酸')
        )
      },
      [
        [
          '按步骤统计分子',
          raw`步骤Ⅰ有一氧化碳和氧气进入，Ⅱ有甲烷进入，Ⅲ有乙酸离开。Ⅳ和Ⅴ又分别引入一氧化碳和甲烷，Ⅵ再释放一份乙酸。载体上暂留的氧原子随后参与反应，宜按一整圈统计。`,
        ],
        [
          '用总反应核对说法',
          raw`按题给机理的总反应，氧气与乙酸的物质的量之比为 $1:2$，原子利用率为 $100\%$。若用 $\ce{CD4}$，甲基可保留氘，羧基上的氘能与水中的氢交换，因而可以得到 $\ce{CD3COOH}$。`,
        ],
      ],
      273
    )
    examFigure(
      'C2025-浙江（1月）-6',
      '不同反应中溴的存在形式和电子转移数',
      (i) => {
        if (!i)
          return (
            mid(23, '判断有关溴的说法') +
            optionLanes(
              [
                [halogenGas(), 'Cl₂ 与 Br⁻', '氧化能力'],
                [
                  ball(0, -9, 16, sulfur) + ball(-21, 5, 11, 'rose') + ball(21, 5, 11, 'rose'),
                  'Br₂ 与 SO₂',
                  '还原产物',
                ],
                [crystalGroup(greenSalt), 'Br₂ 与 Fe²⁺', '氧化性强弱'],
                [brominePair(), 'Br₂ 与碱', '电子转移数'],
              ],
              62,
              46
            )
          )
        if (i === 1)
          return (
            mid(22, '溴与碱生成溴化物和溴酸盐') +
            each([0, 1, 2], (j) => brominePair(76 + 104 * j, 65)) +
            each([0, 1, 2, 3, 4, 5], (j) => {
              const x = 39 + 56 * j,
                c = j < 5 ? blue : brick
              return (
                arrow(62 + 104 * Math.floor(j / 2) + 28 * (j % 2), 88, x, 126, c) +
                t(x, 154, j < 5 ? 'Br⁻' : 'BrO₃⁻', c) +
                t(x, 189, j < 5 ? '−1' : '+5', c)
              )
            }) +
            band(231, '5 个 Br 各得 1e⁻，另 1 个 Br 失 5e⁻')
          )
        return (
          mid(23, '参加反应的是 3 mol 溴分子') +
          mid(67, '3Br₂ + 6OH⁻ → 5Br⁻ + BrO₃⁻ + 3H₂O', ink, 15) +
          eRow(102, 111, 5, 39, 10) +
          rep(
            3,
            (j) =>
              dim(58 + 81 * j, 143, 139 + 81 * j, 143, j ? edge : pine) +
              t(99 + 81 * j, 175, '1 mol Br₂', j ? edge : pine, 13)
          ) +
          band(224, '每 1 mol Br₂ 转移 5/3 mol 电子')
        )
      },
      [
        [
          '先找升价与降价的个数比',
          raw`溴元素由 $0$ 价升到 $+5$ 价时，每个溴原子失五个电子。由 $0$ 价降到 $-1$ 价时，每个溴原子得一个电子。两种去向的溴原子数之比是 $1:5$。`,
        ],
        [
          '把原子数换成分子数',
          raw`六个溴原子来自三个溴分子。按题给产物配平，消耗 $3\ \mathrm{mol}$ 溴共转移 $5\ \mathrm{mol}$ 电子。题目问的是 $1\ \mathrm{mol}$ 溴，需要再除以三。`,
        ],
      ],
      253
    )
    examFigure(
      'C2025-浙江（1月）-8',
      '四条反应式中的条件、原子数和电荷',
      (i) => {
        if (!i)
          return (
            mid(23, '原卷中的哪一个方程式有误？') +
            cases(
              [
                [grains(15, graphite), 'MnO₂', '与浓盐酸'],
                [nitrogenDioxide(0, 0, 1.06), 'NO₂', '与水'],
                [bottle('water', 'clay'), '乙醇', '与 CuO'],
                [bottle('perm'), 'SO₂', '酸性 KMnO₄'],
              ],
              44,
              93
            )
          )
        if (i === 1)
          return (
            mid(22, '原卷中 SO₂ 与 MnO₄⁻ 的计量比') +
            redoxPath(16, 76, '5S　+4', '5S　+6', '共失 10e⁻', brick, 328) +
            eRow(72, 114, 10, 24, 7) +
            redoxPath(16, 179, '2Mn　+7', '2Mn　+2', '共得 10e⁻', blue, 328) +
            band(233, '电子守恒后，再数两侧的氧原子')
          )
        return (
          mid(22, '先只写含硫、含锰的粒子') +
          t(85, 64, '5SO₂ + 2MnO₄⁻', ink, 15) +
          t(271, 64, '5SO₄²⁻ + 2Mn²⁺', ink, 15) +
          each([18, 20], (n, j) => {
            const x = 22 + 180 * j
            return (
              rep(n, (k) => ball(x + (k % 10) * 15, 92 + 17 * Math.floor(k / 10), 6, 'rose')) +
              t(x + 67, 144, n + ' 个 O', edge)
            )
          }) +
          pad(89, 182, '左边补 2H₂O', 142, pine) +
          pad(270, 182, '右边补 4H⁺', 143, pine) +
          band(233, '两边电荷数均为 −2。反应净生成 H⁺')
        )
      },
      [
        [
          '由电子守恒定系数',
          raw`硫由 $+4$ 价升至 $+6$ 价，锰由 $+7$ 价降至 $+2$ 价。五份二氧化硫失去的电子恰好等于两份高锰酸根得到的电子。`,
        ],
        [
          '判断水和氢离子的位置',
          raw`反应物一侧缺两个氧，补两份水，再在生成物一侧补四份氢离子。正确的离子方程式为 $\ce{5SO2 + 2MnO4- + 2H2O -> 5SO4^2- + 2Mn^2+ + 4H+}$。酸性条件下也可能有氢离子生成。`,
        ],
      ],
      260
    )
  }

  function niTrend(y = 72, h = 38) {
    const states = [0, 2, 1, 3, 1, 0]
    const x = (j) => 31 + 59 * j,
      u = (j) => y + h * (3 - states[j])
    return each(states, (n, j) => {
      const elevated = !!j && n > states[j - 1]
      return (
        (j
          ? arrow(
              x(j - 1) + 11,
              u(j - 1) + (elevated ? -12 : 12),
              x(j) - 10,
              u(j) + (elevated ? 12 : -12),
              elevated ? brick : blue,
              2,
              6
            )
          : '') + cell(x(j), u(j) + 5, 40, ['0', 'Ⅰ', 'Ⅱ', 'Ⅲ'][n], ink, white, 15)
      )
    })
  }
  function biaryl(x, y) {
    return (
      inkBonds.ring(x - 46, y, 31, [0, 2, 4], edge, teal, 0) +
      inkBonds.ring(x + 46, y, 31, [0, 2, 4], edge, teal, 0) +
      l(x - 15, y, x + 15, y, edge, 2) +
      l(x - 77, y, x - 116, y, edge, 2) +
      l(x + 77, y, x + 116, y, edge, 2) +
      t(x - 119, y + 5, 'NC', ink, 15, 'end') +
      t(x + 119, y + 5, 'CN', ink, 15, 'start')
    )
  }
  {
    examFigure(
      'C2025-浙江（6月）-14',
      '镍催化循环的三种芳香化合物及未知产物',
      (i) => {
        if (!i)
          return (
            mid(22, '识别原卷循环图中的碳骨架') +
            each(
              [
                ['a', 'Br', 'OCH₃'],
                ['b', 'NC', 'CN'],
                ['c', 'H₃CO', 'CN'],
              ],
              ([s, a, b], j) => {
                const y = 67 + 64 * j
                return pad(49, y + 5, s, 42) + paraRing(190, y, a, b, 24)
              }
            ) +
            note(251, '末步由 LNiᴵ—Br 和 R₃SiH 生成 LNi⁰ 和 M')
          )
        if (i === 1)
          return (
            mid(22, '从 Ni(0) 出发逐步记录镍的价态') +
            niTrend(64, 36) +
            t(88, 214, '升价两次', brick) +
            t(267, 214, '降价三次', blue) +
            band(253, '末步 Ni(Ⅰ) → Ni(0)，镍得 1e⁻')
          )
        if (i === 2)
          return (
            mid(22, '把候选 M 代入末步，检查总电荷') +
            each(
              [
                ['LNiᴵ—Br', 'R₃SiH', '0'],
                ['LNi⁰', 'R₃SiBr、H⁺', '+1'],
              ],
              ([a, b, c], j) => {
                const y = 67 + j * 83
                return (
                  pad(76, y, a, 118) +
                  t(151, y, '+', edge, 16) +
                  pad(229, y, b, 123) +
                  t(324, y, c, j ? brick : ink, 16)
                )
              }
            ) +
            arrow(150, 87, 150, 118, edge) +
            note(199, '若只列题中这两种产物，右侧多一个正电荷') +
            band(244, '按图示物种，M 不能写成 R₃SiBr 和 H⁺')
          )
        return (
          mid(22, '另辨析原料 b 与候选副产物') +
          paraRing(177, 77, 'NC', 'CN', 29) +
          t(316, 81, '一环', edge) +
          biaryl(177, 174) +
          note(232, '下图有两个苯环，可能由两份芳基自由基偶联') +
          note(260, '这里只讨论结构上能否偶联，不据图断定产率')
        )
      },
      [
        [
          '只数镍升价的箭头',
          raw`镍的价态从 $0$ 升到 $\mathrm{II}$，又从 $\mathrm{I}$ 升到 $\mathrm{III}$，共发生两次氧化。随后两次降价依次到 $\mathrm{I}$ 和 $0$，最后一步只得一个电子。`,
        ],
        [
          '检查末步电荷',
          raw`罗马数字表示价态。按题图列出的物种，末步反应物的总电荷数为零。若生成的 M 只含中性 $\ce{R3SiBr}$ 和 $\ce{H+}$，则生成物总电荷数为 $+1$，不守恒。此题作为读图辨析，不参与判分。`,
        ],
        [
          '再辨别两个苯环',
          raw`原料 b 含两个氰基，向循环提供氰基。图示含一个氰基的芳基自由基可发生偶联，得到两端各有一个氰基的联苯衍生物。要看清环与环之间的单键，不能把它误认成只有一个苯环的原料 b。`,
        ],
      ],
      280
    )
    examFigure(
      'C2025-海南-12',
      '熔样、酒驾检测、废水处理和干燥液氨的反应条件',
      (i) => {
        if (!i)
          return (
            mid(22, '哪个方程式与所举实例不相符？') +
            cases(
              [
                [crucible(), '石英坩埚', '纯碱熔样'],
                [motorcar(0, 0, 0.53), '早期酒驾检测', 'CrO₃'],
                [precipitate(0, 30, 58, 51), '高氟废水', '熟石灰'],
                [ammonia(), '干燥液氨', 'Mg₃N₂'],
              ],
              42,
              91
            )
          )
        if (i === 1)
          return (
            mid(22, '先检查原卷检测反应式的原子数') +
            mid(62, '4CrO₃ + C₂H₅OH → 2CO₂ + 2Cr₂O₃ + 3H₂O', ink, 14) +
            table(38, 82, 284, [
              ['铬原子', '4 = 2 × 2'],
              ['碳原子', '2 = 2'],
              ['氢原子', '6 = 3 × 2'],
              ['氧原子', '13 = 4 + 6 + 3'],
            ]) +
            band(233, '原子数相等，所写产物就一定合理吗？')
          )
        return (
          mid(22, '按题给的早期酒驾检测情境') +
          structure(
            172,
            64,
            [
              [-64, 0, 'CH₃'],
              [0, 0, 'CH₂'],
              [64, 0, 'OH'],
            ],
            [
              [0, 1],
              [1, 2],
            ]
          ) +
          arrow(173, 86, 173, 132, brick) +
          t(225, 114, '氧化', brick) +
          structure(
            173,
            161,
            [
              [-44, 0, 'CH₃'],
              [46, 0, 'COOH', ink, 73],
            ],
            [[0, 1]]
          ) +
          note(206, '乙醇通常氧化到乙酸，保留两个碳之间的键') +
          band(246, '不能按完全氧化成 CO₂ 来写')
        )
      },
      [
        [
          '检查原子守恒',
          '题给检测反应式中，铬、碳、氢、氧四种原子均守恒。原子守恒是化学方程式正确的必要条件，还要判断反应产物是否符合给定条件。',
        ],
        [
          '让产物符合反应条件',
          raw`按本题的检测情境，六价铬将乙醇氧化，通常得到乙酸，碳架仍含两个相连的碳原子。将乙醇直接写成完全氧化为 $\ce{CO2}$，不符合该检测反应。`,
        ],
      ],
      269
    )
  }

  function stoneMill() {
    return g(
      0,
      0,
      panel(-31, 13, 62, 13, amber) +
        panel(-29, 0, 58, 14, zinc) +
        panel(-28, -15, 56, 14, steel) +
        rep(6, (j) => r(-23 + 8 * j, 3, 3, 6, zinc[4])) +
        panel(-3, -28, 6, 15, amber) +
        panel(12, -21, 19, 7, 'sand') +
        r(-18, -13, 10, 4, steel[1]),
      0,
      0.99
    )
  }
  function clayVat(x = 0, y = 0, k = 1) {
    return g(
      x,
      y,
      p('M-24 -22H24V-12L29 -4V14L18 28H-18L-29 14V-4L-24 -12Z', amber[0], 1.7, amber[2]) +
        f('M11 -19H23V-9L28 -3V13L17 26H-6L11 14Z', amber[1]) +
        r(-24, -2, 47, 5, '#ca7d4c') +
        r(-19, 8, 38, 3, '#b96c45') +
        r(-19, -9, 5, 17, '#ec9b63') +
        panel(-28, -28, 56, 10, amber) +
        r(-23, -25, 46, 4, amber[0]),
      0,
      k
    )
  }
  function waterDam(x, y, k = 1) {
    return g(
      x,
      y,
      chip(0, 0, 331, 130, '#c6e5eb', 4) +
        f(
          'M0 59H21V48H35V32H56V43H68V56H91V35H112V23H143V34H158V47H200V51H228V32H261V48H273V31H296V24H316V29H331V85H0Z',
          '#6b9693'
        ) +
        f('M0 62H27V53H75V65H107V44H139V40H160V48H215V62H240V43H266V65H289V55H310V42H331V96H0Z', '#477778') +
        r(0, 73, 331, 57, '#3b819f') +
        rep(42, (j) =>
          r(5 + ((j * 89.6) % 300), 78 + ((j * 23.8) % 46), 6 + 8 * (j % 2), 2, j % 2 ? '#69b8c9' : '#84c8e0')
        ) +
        panel(53, 33, 226, 77, pearl) +
        rep(4, (j) => {
          const x = 69 + 52 * j
          return (
            panel(x, 51, 37, 58, steel) +
            rep(4, (u) => r(x + 6, 56 + 10 * u, 25, 4, steel[1])) +
            r(x + 5, 98, 27, 15, '#67b3c7') +
            rep(5, (u) => r(x + 5 + 5 * u, 99, 3, u % 2 ? 21 : 15, '#c7f1f1')) +
            r(x - 4, 112, 42, 6, '#dbf2ef') +
            panel(x, 29, 39, 13, graphite) +
            panel(x + 11, 14, 17, 17, 'clay') +
            r(x + 15, 18, 8, 7, sun)
          )
        }) +
        panel(46, 42, 239, 8, steel) +
        rep(14, (j) => r(56 + 16 * j, 34, 3, 10, ink)) +
        r(53, 32, 223, 3, ink) +
        panel(18, 61, 35, 45, 'slate') +
        panel(279, 62, 37, 47, 'slate') +
        each([23, 284], (a) => rep(3, (j) => r(a + 9 * j, 68, 6, 12, '#bdddec'))),
      0,
      k
    )
  }
  function handset() {
    return (
      panel(-19, -32, 38, 64, graphite) +
      r(-15, -26, 30, 47, '#4594b0') +
      r(-5, -30, 10, 2, zinc[4]) +
      ball(0, 26, 3, pearl) +
      r(-9, -11, 18, 14, ivory) +
      r(9, -8, 3, 8, ivory) +
      r(-7, -9, 11, 10, mint)
    )
  }
  function swimPool() {
    return (
      panel(-31, -17, 62, 44, pearl) +
      r(-27, -13, 54, 36, sea) +
      rep(3, (j) => p(`M-24 ${-4 + j * 10}h7v-3h7v3h7v3h7v-3h7v-3h7v3h7`, ice, 2)) +
      rep(2, (j) => p(`M${-21 + 18 * j} -15v-10h6v31`, edge, 3)) +
      rep(2, (j) => r(-15, -6 + 8 * j, 18, 3, edge))
    )
  }
  function surfactant(x, y, angle = 0, k = 1) {
    return g(
      x,
      y,
      p('M0 0V6L-5 11L4 16L-4 22L4 28L-3 33V37', amber[1], 3.6) + ball(0, 0, 9, 'azure'),
      angle,
      k
    )
  }
  {
    examFigure(
      'C2025-湖南-8',
      '硝酸钠法制锑酸钠的物质转化和用量',
      (i) => {
        if (!i)
          return (
            mid(22, '锑酸钠可用作合成聚酯的催化剂') +
            each(
              [
                ['4NaNO₃', '4NaSbO₃'],
                ['4Sb', '2NO'],
                ['3O₂', '2NO₂'],
              ],
              ([s, a], j) => {
                const x = 66 + 114 * j
                return pad(x, 67, s, 102) + pad(x, 177, a, 104)
              }
            ) +
            arrow(180, 88, 180, 140, edge) +
            t(222, 121, '高温', edge) +
            note(225, '按题给方程式系数核算计量关系')
          )
        if (i === 1)
          return (
            mid(23, '先从失电子一侧求转移数') +
            redoxPath(16, 71, '4Sb　0', '4Sb　+5', '失 20e⁻', brick, 328) +
            rep(4, (j) => chip(18 + j * 83, 97, 73, 21, warm, 3) + eRow(30 + j * 83, 108, 5, 12, 5)) +
            parts(
              17,
              143,
              326,
              [
                [8, ice, 'N 得 8e⁻'],
                [12, mint, 'O 得 12e⁻'],
              ],
              31
            ) +
            note(207, '2 个 N 从 +5 降至 +2，另 2 个降至 +4') +
            note(235, '3 个 O₂ 中的 6 个 O 均降至 −2 价')
          )
        return (
          mid(23, '两种氧化剂的用量应相加') +
          t(62, 67, '氧化剂', blue) +
          t(62, 133, '还原剂', brick) +
          parts(
            108,
            46,
            230,
            [
              [4, ice, '4NaNO₃'],
              [3, mint, '3O₂'],
            ],
            33
          ) +
          parts(108, 112, (230 * 4) / 7, [[4, warm, '4Sb']], 33) +
          mid(186, '(4 + 3)∶4 = 7∶4', ink, 17) +
          band(232, '4∶7 是还原剂与氧化剂的物质的量之比')
        )
      },
      [
        [
          '失电子总数与得电子总数相等',
          raw`由 $\ce{NaSbO3}$ 的组成算得锑为 $+5$ 价，四个锑原子共失二十个电子。硝酸根中的氮分别降至 $+2$ 价和 $+4$ 价，共得八个电子。氧气中的氧共得十二个电子，正好相等。`,
        ],
        [
          '分清比值的前后顺序',
          raw`硝酸钠和氧气均为氧化剂，锑是还原剂。因此 $n(\text{氧化剂}):n(\text{还原剂})=(4+3):4=7:4$，不能把比值写反。`,
        ],
      ],
      258
    )
    examFigure(
      'C2025-重庆-1',
      '四种生产过程与物质变化',
      (i) => {
        if (!i)
          return (
            mid(23, '哪些原料转化为产品时有元素变价？') +
            cases(
              [
                [stoneMill(), '石磨', '研磨'],
                [clayVat(), '陶缸', '硫黄制酸'],
                [condenser(0, 0, 0.32), '白酒', '蒸馏制酒精'],
                [bottle('#ebbf5d', 'jade'), '植物油', '水解制甘油'],
              ],
              42,
              92
            )
          )
        if (i === 1)
          return (
            mid(22, '物理变化和水解能否说明变价？') +
            each(
              [
                [stoneMill(), '研磨', '改变颗粒大小'],
                [condenser(0, 0, 0.38), '蒸馏', '分离不同组分'],
                [bottle('#ebbf5d', 'jade'), '水解', '酯键断裂'],
              ],
              ([art, s, v], j) => {
                const x = 65 + j * 115
                return g(x, 87, art) + t(x, 148, s, ink) + t(x, 182, v, edge, 13)
              }
            ) +
            note(226, '油脂水解属于化学变化，但没有元素变价')
          )
        return (
          mid(22, '只追踪制酸过程中的硫元素') +
          g(73, 92, crystalGroup(sulfur)) +
          g(283, 92, bottle('water', 'clay')) +
          t(73, 148, '硫黄', edge) +
          t(283, 148, 'H₂SO₄', edge, 16) +
          redoxPath(16, 186, 'S　0', 'S　+6', '被氧化', brick, 328) +
          band(235, '硫元素变价，涉及氧化还原反应')
        )
      },
      [
        [
          '先排除没有变价的过程',
          '研磨主要改变颗粒大小，蒸馏利用各组分挥发性的差异进行分离。油脂水解制甘油是化学变化，但水解前后各元素的化合价保持不变。',
        ],
        [
          '只要找到一种变价元素',
          raw`硫黄中硫为 $0$ 价，硫酸中硫为 $+6$ 价。由原料到产品，硫元素的化合价升高，必然涉及氧化还原反应。`,
        ],
      ],
      257
    )
    examFigure(
      'C2026-上海-27',
      '黄铜矿含氨反应框架中氧和氮的守恒校核',
      (i) => {
        if (!i)
          return (
            mid(22, '按公开题面列出的粒子核对') +
            g(61, 100, mineral(0, 29, 62, amber)) +
            t(61, 162, '黄铜矿', edge) +
            table(113, 47, 225, [
              ['左侧', '4CuFeS₂、O₂、2NH₃…'],
              ['右侧', '4[Cu(NH₃)₄]²⁺'],
              ['另有', 'NH₄⁺、2Fe₂O₃'],
              ['以及', '8SO₄²⁻'],
            ]) +
            note(213, '重点核查电子守恒与含氮物质的系数')
          )
        if (i === 1)
          return (
            mid(22, '按题列产物追踪铜和硫') +
            redoxPath(16, 76, '4Cu　+1', '4Cu　+2', '失 4e⁻', brick, 328) +
            redoxPath(16, 138, '8S　−2', '8S　+6', '失 64e⁻', brick, 328) +
            mid(181, 'O₂ 中两个 O 共得 4e⁻') +
            band(224, '氧气的系数为 (4 + 64) ÷ 4 = 17')
          )
        return (
          mid(22, '先由电荷守恒求铵根系数') +
          mid(61, '4 × (+2) + x + 8 × (−2) = 0', ink, 15) +
          pad(180, 101, 'x = 8', 114, pine) +
          parts(
            21,
            128,
            318,
            [
              [16, ice, '4 个配离子含 16 个 N'],
              [8, mint, '另有 8 个 N'],
            ],
            31
          ) +
          mid(190, '共需 24NH₃，再补 4H₂O') +
          band(234, '公开题面写作 2NH₃，氮不守恒', brick, warm)
        )
      },
      [
        [
          '按所列粒子计算氧气',
          raw`按黄铜矿中铜为 $+1$ 价、铁为 $+3$ 价、硫为 $-2$ 价计算，反应中铁不变价，铜和硫共失 $68$ 个电子。每个氧分子得四个电子，故氧气的系数为 $17$。`,
        ],
        [
          '区分题面和守恒结果',
          raw`不另引入含氮物质，按电荷和氮原子守恒，氨的系数应为 $24$。核对可得 $\ce{4CuFeS2 + 17O2 + 24NH3 + 4H2O -> 4[Cu(NH3)4]^2+ + 8NH4+ + 2Fe2O3 + 8SO4^2-}$。这是对题列含氨反应框架的校核。公开题面另提及焙烧制冰铜，与所列产物不符。`,
        ],
      ],
      260
    )
  }

  function zincGate(x, y) {
    return g(
      x,
      y,
      panel(-72, -74, 116, 146, steel) +
        rep(4, (j) => panel(-65, -67 + 34 * j, 102, 26, graphite)) +
        panel(-68, -74, 11, 144, steel) +
        panel(28, -74, 11, 144, steel) +
        panel(44, 12, 31, 54, zinc) +
        rep(2, (j) => ball(59, 24 + 27 * j, 5, steel))
    )
  }
  function snackPack() {
    return g(
      0,
      0,
      panel(-27, -26, 54, 54, 'sand') +
        r(-23, -22, 46, 35, '#e68f58') +
        r(-18, -13, 35, 16, ivory) +
        rep(6, (j) => ball(-17 + 6 * j, 12, 4, amber)) +
        panel(1, 5, 28, 25, pearl) +
        r(5, 11, 20, 6, white) +
        each([0, 1, 2], (j) => r(6 + 6 * j, 19, 3, 5, graphite[1])),
      -8
    )
  }
  {
    examFigure(
      'C2026-云南-7',
      '水电站坝体加固、防水与钢闸门防护',
      (i) => {
        if (!i)
          return (
            waterDam(15, 15) +
            mid(171, '水电站的三项维护工作') +
            each(
              [
                ['坝体加固', 'MgSiF₆'],
                ['防水涂层', '聚四氟乙烯'],
                ['钢闸门', '锌板防护'],
              ],
              ([s, b], j) => {
                const x = 66 + j * 114
                return pad(x, 209, s, 103) + t(x, 242, b, edge)
              }
            )
          )
        if (i === 1)
          return (
            mid(22, '先核对加固剂与水泥水化物的反应') +
            mid(58, 'MgSiF₆ + 2Ca(OH)₂', ink, 15) +
            mid(89, '→ MgF₂ + 2CaF₂ + SiO₂ + 2H₂O', ink, 15) +
            table(38, 113, 284, [
              ['MgSiF₆ 中的 Mg', '+2 → +2'],
              ['MgSiF₆ 中的 Si', '+4 → +4'],
              ['MgSiF₆ 中的 F', '−1 → −1'],
            ]) +
            band(238, '其余元素也未变价，此反应不是氧化还原反应')
          )
        return (
          mid(22, '保护钢闸门的锌板却会失去电子') +
          zincGate(100, 129) +
          l(161, 155, 112, 155, white, 6) +
          arrow(161, 155, 112, 155, blue, 2.7, 9) +
          label(87, 135, '钢闸门', ink, 14) +
          label(160, 201, 'Zn', ink, 14) +
          t(250, 86, '电子流向钢', blue) +
          t(263, 136, 'Zn → Zn²⁺ + 2e⁻', brick, 15) +
          t(264, 180, '锌作负极，被消耗', edge, 13) +
          band(244, '需定期检查、及时更换锌板')
        )
      },
      [
        [
          '从反应物追到产物',
          raw`加固反应中，镁、硅、氟的化合价分别保持 $+2$、$+4$、$-1$，钙、氧、氢也不变价。将这个反应归为氧化还原反应是错误的。`,
        ],
        [
          '对照金属防护中的变价',
          '钢闸门与锌板接触并处于电解质溶液中时，较活泼的锌作负极，被氧化，钢得到保护。图中箭头表示电子从锌流向钢。锌板会不断消耗，因而要定期检查、更换。',
        ],
      ],
      266
    )
    examFigure(
      'C2026-四川-1',
      '食品、泳池、洗涤和手机中的四种化学应用',
      (i) => {
        if (!i)
          return (
            mid(22, '哪项应用不涉及氧化还原反应？') +
            cases(
              [
                [snackPack(), '铁粉', '防食品变质'],
                [swimPool(), '漂白粉', '泳池消毒'],
                [bottle('#edd268', 'jade'), '表面活性剂', '去除油污'],
                [handset(), '锂离子电池', '手机供电'],
              ],
              43,
              96
            )
          )
        if (i === 1)
          return (
            mid(23, '先从其他三项寻找电子转移的证据') +
            each(
              [
                [snackPack(), '铁粉', '铁被氧化'],
                [swimPool(), '消毒', '活性含氯物质氧化杀菌'],
                [handset(), '供电', '电极发生氧化还原'],
              ],
              ([icon, a, b], j) => {
                const y = 70 + j * 64
                return g(42, y, icon, 0, 0.74) + pad(112, y + 5, a, 65) + t(250, y + 5, b, edge)
              }
            ) +
            note(245, '再看表面活性剂怎样作用于油污')
          )
        return (
          mid(23, '表面活性剂使油污分散在水中') +
          scene(
            14,
            42,
            178,
            177,
            o(103, 130, 50, '#eed68e', '#ad793e', 2) +
              rep(10, (j) => surfactant(...xy(103, 130, 68, j * 36 - 90), j * 36, 0.85)) +
              label(103, 135, '油滴', ink, 14),
            ice
          ) +
          surfactant(227, 76, 0, 1.57) +
          t(294, 81, '亲水端', blue) +
          t(296, 126, '疏水端', edge) +
          t(274, 172, '亲水端朝水', edge) +
          t(274, 206, '疏水端伸入油滴', edge, 13) +
          band(254, '这种分散作用不需要元素变价')
        )
      },
      [
        [
          '寻找变价证据',
          '铁粉消耗包装中的氧气，铁被氧化。漂白粉产生的活性含氯物质通过氧化作用杀菌。锂离子电池放电时，一个电极发生氧化反应，另一个发生还原反应。',
        ],
        [
          '从分子两端解释洗涤',
          '图中蓝色圆端代表亲水端，弯折的链代表疏水端。疏水端伸入油滴，亲水端朝向周围的水，有助于油滴在水中分散，随水被带走。这个过程无需电子转移。',
        ],
      ],
      276
    )
  }

  function junVase(x = 0, y = 0, k = 1) {
    const sh = {
      o: '#34364f',
      p: '#463863',
      l: '#815788',
      m: '#995879',
      b: '#367a96',
      c: '#63a9c0',
      h: '#93d6ce',
      w: '#fde7cb',
      a: '#882d38',
      v: '#bb5356',
    }
    return g(
      x,
      y,
      tile(
        -25,
        -34,
        [
          '..oooooooooo..',
          '..ohhcccccco..',
          '...ohhcccbo...',
          '...ohhccbbo...',
          '...ocbcpbbo...',
          '..ohccllpbbo..',
          '.owhhcmmlpbbo.',
          'owhccmvamllpbo',
          'ohcclmvaaalpbo',
          'occlmvaaaamppo',
          'obccmvaammllpo',
          'obcbmlmmllpppo',
          '.obcbplllpppo.',
          '..obbclplppo..',
          '...oobbbbpo...',
          '...oooooooo...',
          '...olllllpo...',
          '...oooooooo...',
        ],
        sh,
        3.7
      ),
      0,
      k
    )
  }
  function brinePan(x = 0, y = 0, k = 1) {
    return g(
      x,
      y,
      f('M-34 9L-17 -8H37L22 10Z', '#62b1ca') +
        p('M-35 10L-18 -9H37L21 11H-35Z', amber[2], 3) +
        p('M-3 10L13 -9M-24 1H30', amber[3], 2) +
        r(-34, 13, 56, 5, amber[1]) +
        r(21, 10, 5, 4, amber[2]) +
        rep(6, (j) => ball(4 + 4 * j, -3 - 4 * (j % 3), 4, pearl)) +
        ball(-16, -21, 9, 'ochre'),
      0,
      k
    )
  }
  function adsorbent(x, y, symbol, hydrogen = false) {
    return g(
      x,
      y,
      panel(-37, 8, 74, 15, steel) +
        l(0, 13, 0, -19, edge, 3) +
        (hydrogen ? l(0, -19, -26, -46, edge, 2) + atom(-26, -46, 'H', pearl, 12) : '') +
        atom(0, -19, symbol, symbol === 'C' ? graphite : 'rose', 17)
    )
  }
  function alkeneAdduct(x, y, product = false) {
    return g(
      x,
      y,
      p('M-68 25L-25 0L18 25L59 1', edge, 2.2) +
        t(63, 6, 'CF₃', ink, 16, 'start') +
        t(-75, 31, 'R₁', edge, 16, 'end') +
        (product
          ? p('M-25 0V-47L-61 -66', edge, 2.2) +
            t(-64, -61, 'R', edge, 16, 'end') +
            inkBonds.bond(-25, -47, 14, -69, 2, edge, 5, 2.1) +
            t(25, -65, 'O', ink, 16)
          : dot(-25, -12, 3.6, brick))
    )
  }
  {
    examFigure(
      'C2026-四川-12',
      '二氧化碳催化转化中吸附物种和气体的关系',
      (i) => {
        if (!i)
          return (
            mid(23, '按题图取出步骤①和④') +
            mid(63, '①　CO₂(g) + 2* → CO* + X*', ink, 16) +
            adsorbent(67, 151, 'C', true) +
            adsorbent(155, 151, 'O', true) +
            arrow(207, 125, 263, 125, edge) +
            t(233, 105, '④', edge, 15) +
            t(303, 103, 'CH₄(g)', edge) +
            t(302, 152, 'Y(g)', edge) +
            mid(206, '④　HC* 和 HO* 还要与 mH₂(g) 反应') +
            note(239, '* 代表吸附位。步骤④未画空位')
          )
        if (i === 1)
          return (
            mid(22, '按 C、O、H 三种原子逐项核对') +
            co2(66, 72, 14) +
            arrow(120, 72, 189, 72, edge) +
            carbonMonoxide(235, 72, 13) +
            t(278, 78, '+', edge) +
            atom(317, 72, 'O', 'rose') +
            mid(124, '①　CO₂ 留下 CO*，另有 O*') +
            mid(166, '合看②③，反应物共含 4 个 H、2 个 O', edge) +
            band(208, '扣除 HC* 和 HO*，剩 2 个 H、1 个 O') +
            note(241, '故 X* 是 O*，Y 是水')
          )
        return (
          mid(22, '步骤④中还缺多少个 H？') +
          each(
            [
              ['HC*', 'CH₄', 3],
              ['HO*', 'H₂O', 1],
            ],
            ([a, b, n], j) => {
              const y = 73 + 61 * j
              return (
                pad(57, y, a, 76) +
                arrow(109, y - 5, 252, y - 5, edge) +
                rep(n, (k) => atom(180 + (k - (n - 1) / 2) * 35, y - 5, 'H', pearl, 12)) +
                pad(301, y, b, 76)
              )
            }
          ) +
          mid(189, '(3 + 1) ÷ 2 = 2') +
          band(231, '需补 2 个 H₂ 分子，所以 m = 2')
        )
      },
      [
        [
          '吸附位不计入原子数',
          raw`步骤①中二氧化碳失去一个氧原子形成吸附的 $\ce{CO}$，所以 X 是氧。合看步骤②③，原料中的氢计入新加入的氢分子后共有四个，氧有两个。扣除吸附的物种后可知 Y 是水。星号表示催化剂表面的吸附位，不是另一种原子。`,
        ],
        [
          '最后把氢原子换成氢分子',
          raw`步骤④中 $\ce{HC}$ 变为甲烷还缺三个氢原子，$\ce{HO}$ 变为水还缺一个，共缺四个氢原子，因此 $m=2$。整个催化反应中碳从 $+4$ 价降到 $-4$ 价，每个碳原子得八个电子。`,
        ],
      ],
      262
    )
    examFigure(
      'C2026-山东-1',
      '晒盐、制墨、酿醋和烧瓷的原料与产品',
      (i) => {
        if (!i)
          return (
            mid(22, '找出没有发生氧化还原反应的生产过程') +
            cases(
              [
                [brinePan(), '晒海盐', '日晒风吹'],
                [inkStick(), '制烟墨', '烧桐油'],
                [clayVat(), '酿米醋', '由酒制醋'],
                [junVase(), '烧钧瓷', '釉色变化'],
              ],
              43,
              92
            )
          )
        if (i === 1)
          return (
            mid(22, '从反应物和产物中找变价的元素') +
            each(
              [
                [flame(0, 0, orange, 0.78), '桐油燃烧', '氧气中的 O 被还原'],
                [clayVat(), '由酒制醋', '乙醇被氧化成乙酸'],
                [junVase(), '烧瓷', '呈色元素可变价'],
              ],
              ([art, name, s], j) => {
                const y = 64 + 69 * j
                return g(47, y, art, 0, 0.9) + t(127, y + 5, name, ink) + t(261, y + 5, s, edge, 13)
              }
            )
          )
        return (
          mid(23, '晒盐时，水蒸发，食盐结晶') +
          brinePan(78, 111, 1.57) +
          arrow(147, 109, 196, 109, edge) +
          cube(258, 89, 0.99) +
          cube(293, 113, 0.84) +
          cube(244, 119, 0.77) +
          t(75, 177, '海水浓缩', edge) +
          t(271, 177, '晶体析出', edge) +
          band(225, 'Na 保持 +1 价，Cl 保持 −1 价')
        )
      },
      [
        [
          '从烧制和发酵中找证据',
          '烧桐油制烟时氧气参与燃烧。由酒制醋时，乙醇被氧化为乙酸。钧瓷烧制过程中，釉料中呈色元素的价态也可随窑内气氛改变。',
        ],
        [
          '辨别结晶和变价',
          '晒海盐利用日晒风吹使水分蒸发，卤水达到饱和后继续蒸发，析出食盐晶体。这个过程中钠、氯的化合价均未改变。',
        ],
      ],
      249
    )
    examFigure(
      'C2026-广西-9',
      '含铬溶液在酸性和碱性条件下的颜色变化',
      (i) => {
        const yellow = '#f3d945',
          green = '#49b870'
        if (!i)
          return (
            mid(23, '起始溶液为黄色 K₂CrO₄ 溶液') +
            each(
              [
                ['①', '足量酸', '？'],
                ['②', 'H₂O₂', '有气泡'],
                ['③', '足量碱', '亮绿色'],
                ['末态', 'H₂O₂', '黄色'],
              ],
              ([s, b, d], j) => {
                const x = 48 + 88 * j
                return (
                  t(x, 66, s, edge) +
                  tube(
                    x,
                    162,
                    j < 2 ? '#dddfdc' : j === 2 ? green : yellow,
                    76,
                    26,
                    0.68,
                    j === 1 ? bubbles(1, -16, 4) : ''
                  ) +
                  t(x, 193, b, edge) +
                  t(x, 221, d, ink) +
                  (j === 3 ? '' : arrow(x + 21, 125, x + 65, 125, edge))
                )
              }
            ) +
            note(254, '灰色代示尚未据题干确定颜色的溶液')
          )
        if (i === 1)
          return (
            mid(22, '酸性条件与碱性条件分开看') +
            redoxPath(16, 76, '②前　Cr(Ⅵ)', '②　Cr(Ⅲ)', '得电子', blue, 328) +
            redoxPath(16, 139, 'H₂O₂ 中 O', 'O₂ 中 O', '失电子', brick, 328) +
            note(181, '此处 H₂O₂ 被氧化，生成氧气') +
            note(215, '由②到③，铬仍为 +3 价') +
            note(249, '亮绿色来自三价铬在过量碱中的存在形式')
          )
        return (
          mid(22, '③之后再次遇到 H₂O₂') +
          tube(66, 146, green, 91, 28, 0.69) +
          tube(294, 146, yellow, 91, 28, 0.69) +
          arrow(100, 99, 255, 99, brick) +
          t(178, 81, 'Cr 失 3e⁻', brick) +
          t(66, 180, 'Cr(Ⅲ)', edge) +
          t(293, 180, 'CrO₄²⁻', edge) +
          mid(214, '此时 H₂O₂ 得电子，作氧化剂', blue) +
          band(252, '在这一步的条件下，氧化性 H₂O₂ > CrO₄²⁻')
        )
      },
      [
        [
          '同一物质可有不同作用',
          raw`酸化后铬仍为 $+6$ 价。步骤②中铬被还原至 $+3$ 价，过氧化氢被氧化并放出氧气。步骤③得到亮绿色溶液，与两性氢氧化物溶于过量碱有关，铬的价态不变。`,
        ],
        [
          '从黄色产物反推',
          raw`碱性条件下，三价铬被过氧化氢氧化为黄色铬酸根，过氧化氢自身被还原。按氧化剂与氧化产物比较，过氧化氢在这一步的条件下氧化性较强。这个结论不能脱离反应条件推广。`,
        ],
      ],
      277
    )
  }

  {
    examFigure(
      'C2026-江苏-10',
      '高铁酸钾处理含氰废水的两步转化',
      (i) => {
        if (!i)
          return (
            mid(23, '将转化图按元素拆成两条线') +
            each(
              [
                ['FeO₄²⁻', 'HCN'],
                ['HFeO₄²⁻', 'OCN⁻'],
                ['Fe(OH)₃', 'HCO₃⁻、NO₃⁻'],
              ],
              ([a, b], j) => {
                const y = 69 + 66 * j
                return (
                  pad(86, y, a, 136) +
                  pad(271, y, b, 151) +
                  (j < 2
                    ? arrow(86, y + 16, 86, y + 42, edge) +
                      arrow(271, y + 16, 271, y + 42, edge) +
                      t(179, y + 35, j ? '②' : '①', edge, 15)
                    : '')
                )
              }
            ) +
            note(250, '在题图中，第一步也已有部分铁转为 Fe(OH)₃')
          )
        if (i === 1)
          return (
            mid(22, 'HCN 中碳和氮都要计入') +
            structure(
              180,
              68,
              [
                [-64, 0, 'H'],
                [0, 0, 'C'],
                [64, 0, 'N'],
              ],
              [
                [0, 1],
                [1, 2, 3],
              ]
            ) +
            redoxPath(16, 136, 'C　+2', 'HCO₃⁻ 中 +4', '失 2e⁻', brick, 328) +
            redoxPath(16, 194, 'N　−3', 'NO₃⁻ 中 +5', '失 8e⁻', brick, 328) +
            band(243, '一个 HCN 分子共失 10e⁻')
          )
        return (
          mid(22, '按最终产物 Fe(OH)₃ 计算') +
          redoxPath(16, 70, 'Fe　+6', 'Fe　+3', '得 3e⁻', blue, 328) +
          t(101, 109, '10 个 Fe 各得 3e⁻', blue) +
          t(270, 109, '3 个 HCN', brick) +
          rep(
            10,
            (k) =>
              chip(18 + 16 * k, 127, 14, 59, ice, 3) + rep(3, (j) => electron(25 + 16 * k, 135 + j * 21, 5))
          ) +
          rep(
            3,
            (j) =>
              chip(187, 127 + j * 21, 160, 16, warm, 4) +
              rep(10, (k) => electron(195 + 16 * k, 135 + j * 21, 5))
          ) +
          note(208, '左边按列数，右边按行数，两边均为 30 个电子') +
          band(250, '理论上 n(K₂FeO₄)∶n(HCN) = 10∶3')
        )
      },
      [
        [
          '一份原料中有两个变价元素',
          raw`按题给终产物，$\ce{HCN}$ 中碳由 $+2$ 价升至 $+4$ 价，氮由 $-3$ 价升至 $+5$ 价。每个分子共失十个电子，不能只看碳元素。`,
        ],
        [
          '不要用中间价态作终点',
          raw`高铁酸根中的铁为 $+6$ 价，最终在氢氧化铁中为 $+3$ 价，每个铁原子得三个电子。设高铁酸钾、氰化氢的物质的量分别为 $a$、$b$，则 $3a=10b$，所以 $a:b=10:3$。`,
        ],
      ],
      274
    )
    examFigure(
      'C2026-江西-14',
      '铱配合物光催化循环及产物中的碳骨架',
      (i) => {
        if (!i)
          return (
            mid(22, '按图分开考察两个循环') +
            scene(
              15,
              47,
              139,
              157,
              t(84, 76, '涉及 NHC 的循环', edge) +
                pad(84, 115, 'NHC', 95) +
                dash(84, 136, 84, 159, edge) +
                t(84, 186, '步骤 a 生成 X', edge, 13)
            ) +
            scene(
              162,
              47,
              183,
              157,
              t(254, 76, '光催化循环', edge) +
                pad(254, 115, '*Ir(Ⅲ)L', 133) +
                dash(254, 136, 254, 159, edge) +
                t(254, 186, 'b 中有 CF₃SO₂Na 参与', edge, 13)
            ) +
            note(245, '中间体 M 还会参与后续成键过程')
          )
        if (i === 1)
          return (
            mid(23, '步骤 b 中跟踪一对得失电子的粒子') +
            redoxPath(16, 75, '*Ir(Ⅲ)L', '低价铱配合物', '得 1e⁻', blue, 328) +
            electron(180, 120, 11) +
            redoxPath(16, 176, 'CF₃SO₂⁻', '·CF₃ 和 SO₂', '失 1e⁻', brick, 328) +
            band(235, 'CF₃SO₂Na 中的亚磺酸根发生氧化')
          )
        return (
          mid(18, '从产物 X 反推 M 的自由基位置') +
          alkeneAdduct(179, 107, true) +
          label(46, 84, 'X', edge, 17) +
          alkeneAdduct(179, 188) +
          label(46, 194, 'M', edge, 17) +
          arrow(154, 148, 154, 170, brick) +
          note(246, '红点所在的碳与 X 中的羰基碳相连')
        )
      },
      [
        [
          '谁交出了电子',
          raw`光激发后的三价铱配合物接受电子。$\ce{CF3SO2-}$ 失去一个电子并发生裂解，形成三氟甲基自由基和二氧化硫，因此三氟甲基亚磺酸钠在步骤 b 发生氧化反应。`,
        ],
        [
          '用新形成的键校核中间体',
          raw`在 X 中断开羰基碳与相邻带 $\mathrm{R_1}$ 的碳之间的键，可反推出 M 的自由基位置。带 $\mathrm{R_1}$ 的碳才是成键位置。另外，原料中的硫等元素没有全部进入 X，原子利用率达不到 $100\%$。`,
        ],
      ],
      269
    )
  }

  function nsFrame(x, y, named = false) {
    // This is a connectivity graph, not a perspective model. White
    // denotes S in the source, including in the after-reveal view.
    const atoms = inkBonds.polygon(x, y, 53, 6, 30)
    return (
      inkBonds.skeleton(atoms) +
      each(atoms, ([u, v], j) => {
        const n = j % 2 === 1,
          [a, b] = xy(x, y, 101, 30 + 60 * j)
        return (
          (n
            ? ''
            : l(u, v, a, b, edge, 2) + (named ? atom(a, b, 'Cl', graphite, 17) : ball(a, b, 17, graphite))) +
          (named
            ? atom(u, v, n ? 'N' : 'S', n ? zinc : pearl, 16)
            : ball(u, v, n ? 12 : 18, n ? zinc : pearl))
        )
      })
    )
  }
  function oxyEther(x, y, radical = false, ni = false) {
    return g(
      x,
      y,
      p('M-111 1L-79 -16L-47 1L-15 -16L17 1L49 -16L72 -3', edge, 2.2) +
        p('M-77 -10L-53 3M-47 1V28M89 -3L114 -16', edge, 2.1) +
        t(-113, 5, 'ᵗBu', ink, 15, 'end') +
        t(-47, 46, 'Cl', ink, 15) +
        t(81, 6, 'O', ink, 15) +
        (radical ? dot(49, -26, 3.8, brick) : '') +
        (ni ? l(49, -16, 49, -45, brick, 3) + atom(49, -57, 'Ni', steel, 15) : '')
    )
  }
  function hoTriplet(x, y, col = 'rose') {
    return g(
      x,
      y,
      l(-31, 1, -12, -17, edge, 2) +
        l(-12, -17, 13, 1, edge, 2) +
        l(13, 1, 37, -17, edge, 2) +
        ball(-31, 0, 10, pearl) +
        ball(-12, -17, 11, col) +
        ball(13, 1, 11, col) +
        ball(37, -17, 11, col) +
        dot(50, -30, 3, brick)
    )
  }
  function o3(x, y, c = 'rose') {
    return g(
      x,
      y,
      p('M-30 12L0 -7L30 12', edge, 2.5) + ball(-30, 12, 14, c) + ball(0, -7, 14, c) + ball(30, 12, 14, c)
    )
  }
  function wetSite(x, y, col = 'rose', two = true) {
    return g(
      x,
      y,
      panel(-44, 27, 88, 17, steel) +
        ball(-24, 23, 11, graphite) +
        ball(24, 23, 11, graphite) +
        l(0, 0, 0, 26, edge, 2.2) +
        l(0, 0, -30, -19, edge, 2.1) +
        (two ? l(0, 0, 30, -19, edge, 2.1) + ball(30, -19, 11, pearl) : '') +
        ball(-30, -19, 11, pearl) +
        ball(0, 0, 15, col)
    )
  }
  {
    examFigure(
      'C2026-浙江（1月）-4',
      '二氧化硫与一氧化碳反应中的碳和硫',
      (i) => {
        if (!i)
          return (
            mid(23, 'SO₂ + 2CO → S + 2CO₂', ink, 17) +
            sulfurGas(71, 67) +
            t(71, 125, '二氧化硫', edge) +
            each([0, 1], (j) => carbonMonoxide(38 + 65 * j, 169, 12)) +
            t(71, 217, '一氧化碳', edge) +
            arrow(133, 127, 210, 127, edge) +
            t(171, 109, '加热', edge) +
            g(273, 79, grains(12, sulfur)) +
            t(273, 126, '硫', edge) +
            each([0, 1], (j) => co2(237 + 73 * j, 170, 11)) +
            t(273, 217, '二氧化碳', edge)
          )
        if (i === 1)
          return (
            mid(23, '先追踪 CO 中的碳') +
            carbonMonoxide(77, 80, 18) +
            arrow(135, 79, 214, 79, brick) +
            co2(280, 79, 16) +
            redoxPath(16, 147, 'CO　+2', 'CO₂　+4', '失 2e⁻', brick, 328) +
            note(187, '两个 CO 分子共失去 4 个电子') +
            band(227, 'CO 是还原剂，CO₂ 是氧化产物')
          )
        return (
          mid(22, '再从得电子的一方复核') +
          redoxPath(16, 70, 'SO₂　+4', 'S　0', '得 4e⁻', blue, 328) +
          eRow(119, 112, 4, 41, 9) +
          parts(
            32,
            141,
            296,
            [
              [1, ice, '1 份 SO₂'],
              [2, warm, '2 份 CO'],
            ],
            32
          ) +
          band(220, '氧化剂与还原剂的物质的量之比为 1∶2')
        )
      },
      [
        [
          '单独考查碳元素',
          raw`一氧化碳中碳为 $+2$ 价，二氧化碳中碳为 $+4$ 价。碳的化合价升高，失去电子，因此一氧化碳作还原剂，二氧化碳是氧化产物。`,
        ],
        [
          '再查另一种反应物',
          raw`硫由 $+4$ 价降为 $0$ 价，二氧化硫作氧化剂。一份二氧化硫得到四份电子，两份一氧化碳失去的电子恰好与之相等。故氧化剂与还原剂的物质的量之比为 $1:2$。`,
        ],
      ],
      248
    )
    examFigure(
      'C2026-浙江（6月）-13',
      '含氮、硫、氯的六元环及环外原子',
      (i) => {
        if (!i)
          return (
            mid(22, '题中白球代表 S，给定电负性 N > Cl') +
            nsFrame(175, 155) +
            note(251, '只画原子连接关系，不指定键级和空间构型')
          )
        if (i === 1)
          return (
            mid(23, '先区分环上的原子和环外单键末端') +
            nsFrame(120, 154, true) +
            t(281, 82, '末端是 Cl', edge) +
            t(281, 121, '环中是 N、S', edge) +
            t(281, 162, '三者各 3 个', pine) +
            note(249, '白球为 S。与 S 相连的 N 和 Cl 都较易吸引电子')
          )
        return (
          mid(23, '由电中性反推硫的化合价') +
          each(
            [
              ['N', '每个 −3', zinc],
              ['Cl', '每个 −1', graphite],
              ['S', '每个 x', pearl],
            ],
            ([s, v, c], j) => {
              const x = 72 + 109 * j
              return rep(3, (k) => atom(x + (k - 1) * 33, 76, s, c, 15)) + t(x, 125, v, edge)
            }
          ) +
          mid(176, '3 × (−3) + 3 × (−1) + 3x = 0', ink, 16) +
          band(227, 'N 为 −3 价，S 为 +4 价')
        )
      },
      [
        [
          '先按连接方式认原子',
          '按常见成键情况，氯原子在环外，只与一个硫原子相连。环中剩下的三个位点是氮原子。数出氮、硫、氯各有三个。图中只表示邻接关系，不能由图中连线判断所有键都是单键。',
        ],
        [
          '再按成键电子归属定价态',
          raw`氮和氯的电负性都大于硫，成键电子归属氮或氯。按氮满足八电子稳定结构、氯形成一个单键判定，氮为 $-3$ 价，氯为 $-1$ 价。三种元素原子数相等，因此硫为 $+4$ 价。`,
        ],
      ],
      276
    )
    examFigure(
      'C2026-湖南-12',
      '光催化与镍催化反应中 Y、Z 的局部连接关系',
      (i) => {
        if (!i)
          return (
            mid(23, '按公开图中可辨的局部结构读图') +
            oxyEther(194, 82, true) +
            t(27, 87, 'Y', edge, 16) +
            arrow(180, 112, 180, 156, edge) +
            t(260, 120, '与 Ni(Ⅱ) 结合', edge, 13) +
            oxyEther(194, 202, false, true) +
            t(27, 207, 'Z', edge, 16) +
            note(277, 'Z 只画局部，略去 Ni 上的其他基团')
          )
        if (i === 1)
          return (
            mid(22, 'Y 中的点表示一个未成对电子') +
            t(99, 76, '结合前', edge) +
            t(269, 76, '结合后', edge) +
            atom(54, 122, 'Ni', steel, 17) +
            atom(133, 122, 'C', graphite, 17) +
            dot(107, 122, 3.8, brick) +
            arrow(165, 122, 198, 122, edge) +
            l(219, 122, 307, 122, brick, 3.5) +
            atom(224, 122, 'Ni', steel, 17) +
            atom(307, 122, 'C', graphite, 17) +
            note(180, '新形成一个 Ni—C 键') +
            band(226, '比较电负性，成键电子按归属碳处理')
          )
        return (
          mid(24, '跟踪含镍物种的形式氧化数') +
          redoxPath(16, 83, 'Ni　+2', 'Z 中 Ni　+3', '升高 1', brick, 328) +
          redoxPath(16, 162, 'Z 中 Ni　+3', 'Ni　+1', '降低 2', blue, 328) +
          note(203, '生成 M 时形成新的碳碳键，镍的价态降低') +
          band(248, '将 Z 中 Ni 的化合价判为 +2 有误')
        )
      },
      [
        [
          '定位新形成的键',
          '按图中可辨的 Y、Z 比较，醚氧相邻的碳原子上有未成对电子，该碳原子随后与镍形成新键。判断形式氧化数时，把镍碳键的成键电子分配给电负性较大的碳。',
        ],
        [
          '用后一步再核对',
          raw`中性碳自由基与二价镍结合后，镍的形式氧化数升高一，Z 中镍为 $+3$ 价。随后生成有机产物 M，镍的形式氧化数降低二，回到 $+1$ 价。本题公开题图有缺漏，按局部反应关系研读。`,
        ],
      ],
      298
    )
  }

  {
    examFigure(
      'C2026-福建-5',
      '酸性溶液中高锰酸根和碘离子的三组反应',
      (i) => {
        if (!i)
          return (
            mid(22, '保留与碘元素有关的计量数') +
            each(
              [
                ['ⅰ', '15I⁻ → 5I₃⁻', '165'],
                ['ⅱ', 'IO₃⁻ + 8I⁻ → 3I₃⁻', '65'],
                ['ⅲ', '5I⁻ → 5IO₃⁻', '？'],
              ],
              ([id, s, k], j) => {
                const y = 69 + 55 * j
                return (
                  t(26, y, id, edge, 16) + pad(140, y, s, 185) + cell(295, y, 99, 'lg K = ' + k, ink, ice, 14)
                )
              }
            ) +
            note(229, '锰元素及 H⁺、H₂O 的计量数见原卷')
          )
        if (i === 1)
          return (
            mid(23, '先设想碘离子只转化为 I₃⁻') +
            redoxPath(16, 75, '3I⁻', 'I₃⁻', '失 2e⁻', brick, 328) +
            redoxPath(16, 132, 'MnO₄⁻', 'Mn²⁺', '得 5e⁻', blue, 328) +
            mid(180, '1 mol I⁻ 只能提供 2/3 mol 电子') +
            band(226, '等量混合时，仅生成 I₃⁻ 不能满足需要')
          )
        return (
          mid(22, '用平衡常数判断能否生成 IO₃⁻') +
          t(89, 67, 'ⅰ × 3', ink, 16) +
          t(265, 67, 'ⅱ × 5 后逆写', ink, 16) +
          pad(89, 107, '生成 15I₃⁻', 141, pine) +
          pad(265, 107, '消耗 15I₃⁻', 141, pine) +
          mid(150, '相加恰得 ⅲ', edge) +
          mid(188, 'lg K₃ = 3 × 165 − 5 × 65 = 170', ink, 16) +
          band(236, '反应ⅲ的平衡常数很大，支持有 IO₃⁻ 生成')
        )
      },
      [
        [
          '先用电子守恒排查',
          raw`三个碘离子合成一个 $\ce{I3-}$ 只失两个电子。若高锰酸根和碘离子等量，每摩尔高锰酸根转化为二价锰需要五摩尔电子，显然不能只靠生成 $\ce{I3-}$ 这一条途径。`,
        ],
        [
          '用反应组合验证',
          raw`把反应ⅰ乘三，反应ⅱ逆写后乘五，消去 $\ce{I3-}$，得到反应ⅲ。因此 $K_3=K_1^3/K_2^5$，$\lg K_3=170$。在题给等量混合情形下，部分碘被氧化到 $+5$ 价，产物中有碘酸根。`,
        ],
      ],
      258
    )
    examFigure(
      'C2026-陕晋青宁-11',
      '催化剂表面的水、臭氧与羟基自由基',
      (i) => {
        if (!i)
          return (
            mid(22, '催化循环中的两个局部') +
            wetSite(87, 141) +
            o3(87, 65) +
            each([-1, 1], (d) => dash(87 + 30 * d, 94, 87 + 30 * d, 109, teal, 2, '3 3')) +
            t(88, 213, '①　表面吸附', edge, 13) +
            hoTriplet(256, 86) +
            t(258, 135, 'HO₃·', edge, 15) +
            t(258, 169, '②、④均生成', edge, 13) +
            note(251, '对照原卷箭头，追踪生成 ·OH 的氧')
          )
        if (i === 1)
          return (
            mid(23, '用蓝色标记起初属于水的氧') +
            o3(73, 61) +
            wetSite(73, 135, 'azure') +
            arrow(130, 111, 178, 111, edge) +
            wetSite(248, 143, 'azure', false) +
            hoTriplet(252, 77) +
            t(151, 96, '②', edge, 16) +
            note(211, '一个氢进入 HO₃·，水中的氧仍在表面') +
            note(247, '图中颜色仅用于追踪氧的来源')
          )
        if (i === 2)
          return (
            mid(22, '接着只追踪蓝色标记的氧') +
            each([0, 1, 2], (j) => {
              const x = 65 + 115 * j,
                y = j === 2 ? 107 : 124
              return (
                t(x, 58, ['③后', '④后', '⑤脱附'][j], edge) +
                panel(x - 42, 154, 83, 16, steel) +
                ball(x - 25, 150, 11, graphite) +
                ball(x + 25, 150, 11, graphite) +
                (j < 2 ? l(x - 9, y, x - 9, 151, edge, 2) : '') +
                (j === 0 ? l(x - 9, y, x - 33, y - 24, edge, 2) + ball(x - 33, y - 24, 10, pearl) : '') +
                l(x - 9, y, x + 20, y - 18, edge, 2) +
                ball(x - 9, y, 14, 'azure') +
                ball(x + 20, y - 18, 13, 'rose') +
                (j < 2 ? arrow(x + 42, 111, x + 66, 111, edge, 1.8, 6) : '')
              )
            }) +
            note(207, '位置示意，省去电荷、未成对电子和其他分子') +
            band(249, '蓝色标记的氧沿这条路径进入 O₂')
          )
        return (
          mid(22, '② 和 ④ 各生成一份 HO₃·') +
          hoTriplet(65, 86) +
          arrow(126, 79, 177, 79, edge) +
          ball(212, 81, 13, 'rose') +
          ball(234, 81, 13, 'rose') +
          t(268, 85, '+', edge, 16) +
          dot(293, 68, 3.5, brick) +
          ball(303, 81, 13, 'rose') +
          ball(323, 81, 10, pearl) +
          t(69, 136, 'HO₃·', edge) +
          t(224, 136, 'O₂', edge) +
          t(309, 136, '·OH', edge) +
          mid(182, 'H₂O + 3O₃ → 4O₂ + 2·OH', ink, 15) +
          note(217, '水中的氧沿表面中间体转移，随 O₂ 离开') +
          band(257, '按图中路径，·OH 中的氧来自 O₃')
        )
      },
      [
        [
          '先盯住水中的氧',
          '步骤①中臭氧和水通过氢键相互作用。按图中与催化剂表面相连的氧来跟踪，步骤②中水的一个氢随臭氧形成自由基，水中的氧仍连在表面。蓝色只作追踪标记。',
        ],
        [
          '沿催化剂表面追踪',
          '步骤③后，来自水的氧还连在表面，同时与另一个氧相连。步骤④后继续保留这两个氧，直到步骤⑤随氧气离开。只沿图中的连接关系追踪标记，不能从总反应式直接判定。',
        ],
        [
          '再追踪两条分解路径',
          raw`沿步骤③到⑤，水中的氧随表面中间体转化，最终以氧气形式离开。步骤②、④各生成一份 $\ce{HO3}$ 自由基，再各自分解为氧气和羟基自由基。按题图，羟基自由基中的氧均来自臭氧。总反应式只能核对原子数，不能单独证明氧的来源。`,
        ],
      ],
      280
    )
  }

  // C02 · Sodium salts. The antifluorite lattice uses exact fractional
  // coordinates. A shallower projection separates all eight internal sites.
  function oxideCell(x, y, a = 115, shadeInside = false) {
    const at = ([u, v, w]) => [x + (u + 0.54 * w) * a, y - (v + 0.2 * w) * a]
    const faces = [
      [
        [0, 0, 0],
        [1, 0, 0],
        [1, 1, 0],
        [0, 1, 0],
      ],
      [
        [1, 0, 0],
        [1, 0, 1],
        [1, 1, 1],
        [1, 1, 0],
      ],
      [
        [0, 1, 0],
        [1, 1, 0],
        [1, 1, 1],
        [0, 1, 1],
      ],
    ]
    const oxide = inkCrystal.sites.filter((s) => s.kind === 0 || s.kind === 2)
    const na = inkCrystal.corners.map((pos) => ({ kind: 3, pos: pos.map((n) => 0.25 + 0.5 * n) }))
    return (
      each(faces, (face, j) =>
        f('M' + face.map((v) => at(v).join(' ')).join('L') + 'Z', [ice, '#d3e6ea', fog][j])
      ) +
      each(inkCrystal.edges, ([u, v]) =>
        u[2] && v[2] ? dash(...at(u), ...at(v), gray, 1.3, '4 3') : l(...at(u), ...at(v), edge, 1.7)
      ) +
      each([...oxide, ...na], ({ kind, pos }) => {
        const [u, v] = at(pos),
          inside = kind === 3
        return group(
          (inside && shadeInside ? dot(u, v, 0.084 * a, '#70c4b4') : '') +
            ball(u, v, (inside ? 0.055 : 0.064) * a, inside ? pearl : graphite),
          `data-site="${kind}" data-coord="${pos.join(' ')}" data-material="1"`
        )
      })
    )
  }
  function sodiumPeroxide(x, y) {
    const pair = (x, y, vert = false) =>
      dot(x + (vert ? 0 : -5), y + (vert ? -5 : 0), 2.2, ink) +
      dot(x + (vert ? 0 : 5), y + (vert ? 5 : 0), 2.2, ink)
    return g(
      x,
      y,
      t(-116, 7, 'Na⁺', ink, 18) +
        t(116, 7, 'Na⁺', ink, 18) +
        p('M-56 -30H-64V30H-56M56 -30H64V30H56', ink, 2) +
        t(77, -25, '2−', ink, 15) +
        pair(0, 0, true) +
        each(
          [-1, 1],
          (d) => t(d * 27, 7, 'O', ink, 19) + pair(d * 27, -19) + pair(d * 27, 19) + pair(d * 48, 0, true)
        )
    )
  }
  function openDuct(d, w = 10) {
    return (p(d, glass, w) + p(d, white, w - 4)).replaceAll('stroke-linecap="round"', 'stroke-linecap="butt"')
  }
  function washFlask(x, y, col = 'water', color = white, extra = '') {
    return g(
      x,
      y,
      p('M-25 -105V-94L-40 -86V-5L-35 0H35L40 -5V-86L25 -94V-105Z', glass, 2, clear) +
        r(-38, -51, 76, 46, colors[col] || col) +
        r(-34, -50, 68, 1.5, shade) +
        r(-31, -77, 4, 61, white) +
        r(32, -65, 3, 55, rim) +
        panel(-29, -116, 58, 17, 'sand') +
        openDuct('M-63 -136H-13V-28M12 -82V-136H66', 8) +
        (color ? sediment(-31, -4, 65, 11, color, gray) : '') +
        extra
    )
  }
  function freshLoaf(x = 0, y = 0, k = 1) {
    return g(
      x,
      y,
      tile(
        -32,
        -22,
        [
          '....oooooooo....',
          '...ohhhhhhhho...',
          '..ohhwwwwwwwho..',
          '.ohwwwggwwwwwho.',
          'ohwwwwwwwwwgwwoo',
          'ohwwgwwwwwwwwwho',
          'ohwwwwwwwwgwwwho',
          'ooowwwgwwwwwwwoo',
          '.ohwwwwwwwwwwho.',
          '.ohwgwwwwgwwwho.',
          '.ohwwwwwwwwgwbo.',
          '.ohwwwggwwwwwbo.',
          '.ohbbbbbbbbbbbo.',
          '.oooooooooooooo.',
        ],
        { o: amber[0], b: amber[3], h: '#ebaa57', w: '#ffe8ac', g: '#e5bc7d' },
        4
      ),
      0,
      k
    )
  }
  function kelp(x = 0, y = 0, k = 1) {
    return g(
      x,
      y,
      rep(3, (j) =>
        g(
          (j - 1) * 10,
          29,
          p(
            'M0 0L-7 -16L-4 -31L-12 -49L-3 -64L7 -56L8 -42L4 -33L12 -20L4 -7Z',
            orchard[0],
            1.5,
            orchard[j === 1 ? 2 : 3]
          ) + p('M0 -6L1 -21L-1 -28L3 -41L-5 -54', orchard[1], 1.9),
          (j - 1) * 13,
          j === 1 ? 1 : 0.8
        )
      ),
      0,
      k
    )
  }
  function chromatography(x, y, level = 57, spot = 31) {
    return vessel(
      x,
      y,
      79,
      104,
      (104 - level) / 104,
      'water',
      chip(25, -4, 29, 94, '#fff2d0', 2) +
        r(27, 88, 25, 2, '#ddccab') +
        dash(25, spot, 54, spot, gray, 1.3, '4 3') +
        dot(39, spot, 4, edge),
      false
    )
  }
  {
    examFigure(
      'C2022-天津-13',
      '钠的价电子、某氧化物的晶胞与天然碱的组成',
      (i) => {
        if (!i)
          return (
            mid(23, '钠及其化合物的几组信息') +
            oxideCell(22, 184, 104) +
            each(
              [
                [graphite, '氧离子'],
                [pearl, '钠离子'],
              ],
              ([c, s], j) => ball(221, 75 + j * 36, 9, c) + t(280, 80 + j * 36, s, edge)
            ) +
            t(265, 161, 'Na⁺ 均在晶胞内', edge, 13) +
            note(215, '另取 1 mol 天然碱的主要成分') +
            mid(251, 'Na₂CO₃·NaHCO₃·2H₂O', ink, 17)
          )
        if (i === 1)
          return (
            mid(22, '钠原子的价层轨道及熔盐电解') +
            orbital(51, 53, 1, 46) +
            t(74, 124, '3s¹', edge, 16) +
            t(246, 79, '阴极上钠离子得电子', edge) +
            t(245, 117, 'Na⁺ + e⁻ → Na', pine, 16) +
            table(21, 145, 318, [
              ['纯 NaCl 的熔点', '800.8 ℃'],
              ['题给工作温度', '580 ℃'],
            ]) +
            band(241, '加入 CaCl₂ 可降低混合盐的熔点')
          )
        if (i === 2)
          return (
            mid(22, 'Na₂O₂ 中含过氧根离子') +
            sodiumPeroxide(177, 91) +
            note(153, '中间的一对共用电子构成氧氧单键') +
            mid(195, '2Na(s) + O₂(g) → Na₂O₂(s)', ink, 16) +
            band(242, 'ΔH = −510.9 kJ·mol⁻¹')
          )
        if (i === 3)
          return (
            mid(22, '第（5）问的晶胞要重新计数') +
            oxideCell(23, 185, 110, true) +
            table(203, 64, 148, [
              ['顶点 O', '8 × ⅛'],
              ['面心 O', '6 × ½'],
              ['内部 Na', '8 × 1'],
            ]) +
            mid(221, 'Na⁺ 与 O²⁻ 个数之比为 8∶4') +
            band(259, '最简整数比为 2∶1，化学式为 Na₂O')
          )
        return (
          mid(22, '每份天然碱含有多少个钠原子？') +
          each(
            [
              ['Na₂CO₃', 2],
              ['NaHCO₃', 1],
              ['2H₂O', 0],
            ],
            ([s, n], j) => {
              const x = 65 + 114 * j
              return (
                pad(x, 65, s, 101) +
                (n
                  ? rep(n, (k) => atom(x + 39 * (k - (n - 1) / 2), 108, 'Na', zinc, 17))
                  : t(x, 113, '不含钠', edge))
              )
            }
          ) +
          mid(166, '3 mol Na 对应 1.5 mol Na₂CO₃', ink, 16) +
          note(202, '按钠元素守恒，水和 CO₂ 的量不影响计算') +
          band(248, '所得质量为 1.5 × 106 g = 159 g')
        )
      },
      [
        [
          '钠的价电子和熔点',
          raw`基态钠原子的价层电子排布为 $3\mathrm s^1$。纯氯化钠的熔点高于题给电解温度，加入氯化钙能降低混合盐的熔点。熔盐电解时钠离子在阴极得电子。`,
        ],
        [
          '过氧根与热化学方程式',
          raw`过氧根含一个氧氧单键，每个氧还有三对孤电子对。按生成 $1\ \mathrm{mol}$ 固态过氧化钠书写热化学方程式，放热时 $\Delta H<0$。题中空气净化要考虑二氧化碳与水蒸气对反应的干扰。`,
        ],
        [
          '辨清另一种氧化物',
          raw`顶点和面心的氧离子共计 $8\times\frac18+6\times\frac12=4$ 个。八个钠离子都在内部，各算一个，故是 $\ce{Na2O}$。不能由上一问的过氧化钠直接猜测晶胞组成。`,
        ],
        [
          '钠原子守恒最简便',
          raw`每摩尔 $\ce{Na2CO3*NaHCO3*2H2O}$ 含三摩尔钠原子。充分加热后钠全部保留在碳酸钠中，每摩尔碳酸钠含两摩尔钠原子，所以得到 $1.5\ \mathrm{mol}$ 碳酸钠，质量为 $159\ \mathrm g$。`,
        ],
      ],
      281
    )
    examFigure(
      'C2022-山东-11',
      '通气后实验瓶内固体和溶液的变化',
      (i) => {
        if (!i)
          return (
            mid(23, '瓶中原有少量固体粉末') +
            washFlask(79, 197, 'water', gray) +
            arrow(17, 44, 55, 44, edge, 1.8, 6) +
            t(80, 224, '实验瓶局部', edge, 13) +
            table(153, 55, 193, [
              ['CO₂', '饱和 Na₂CO₃、CaCO₃'],
              ['Cl₂', 'FeCl₂、Fe'],
              ['HCl', 'Cu(NO₃)₂、Cu'],
              ['NH₃', '水、AgCl'],
            ]) +
            t(249, 195, '各行依次为', edge, 13) +
            t(249, 224, '气体、液体和固体', edge, 13) +
            note(259, '仅示意粉末的位置，未区分实际颜色')
          )
        if (i === 1)
          return (
            mid(23, '最终澄清必须同时满足两个条件') +
            each(
              [
                ['原固体消失', '若有残留'],
                ['没有新固体', '若又析出'],
              ],
              ([a, b], j) => {
                const x = 94 + 174 * j
                return (
                  pad(x, 65, a, 139, pine) +
                  precipitate(x, 170, 91, 73, j ? white : gray) +
                  t(x, 202, b, edge)
                )
              }
            ) +
            band(250, '图中两种情况都不符合要求')
          )
        return (
          mid(23, '关注通入 CO₂ 后饱和溶液本身的变化') +
          solution(75, 141, 'Na₂CO₃', 106, 83) +
          arrow(144, 101, 217, 101, edge) +
          t(180, 82, 'CO₂', edge) +
          precipitate(282, 141, 105, 83) +
          t(75, 173, '饱和溶液', edge) +
          t(282, 173, '析出 NaHCO₃', edge) +
          mid(215, 'Na₂CO₃ + CO₂ + H₂O → 2NaHCO₃↓', ink, 15) +
          band(257, '即使原来的粉末消失，也不能保证终态澄清')
        )
      },
      [
        [
          '看清“消失并澄清”',
          '要看原固体能否被消耗，也要考虑溶液中会不会再生成难溶物或析出晶体。有气泡、有颜色变化都不足以判断最后的固体情况。',
        ],
        [
          '不要忽略液体也参与反应',
          raw`二氧化碳使碳酸根转为碳酸氢根。室温下碳酸氢钠溶解度较小，原液又是饱和碳酸钠溶液，会有碳酸氢钠析出。即便原有的少量碳酸钙能溶解，也不能得到预期的澄清溶液。`,
        ],
      ],
      279
    )
  }

  function paperStrips() {
    return rep(3, (j) =>
      g(
        -15 + j * 15,
        0,
        chip(-8, -27, 16, 56, j === 1 ? '#f2dcaa' : '#fff8da', 2) +
          r(-7, -26, 2, 52, '#bdac86') +
          dot(0, 18, 3.5, j === 1 ? sea : amber[3]),
        (j - 1) * 7
      )
    )
  }
  function castingMould() {
    return (
      panel(-31, -15, 62, 34, steel) +
      panel(-27, -20, 54, 31, graphite) +
      r(-20, -14, 40, 18, orange) +
      r(-12, -13, 30, 11, sun) +
      rep(4, (j) => dot(-22 + j * 15, 15, 2, steel[1])) +
      r(13, -32, 6, 27, honey)
    )
  }
  function cladPlate(x = 0, y = 0, k = 1) {
    return g(
      x,
      y,
      p('M-31 -5L6 -21L33 -9V5L-5 22L-31 10Z', ink, 1.5, steel[1]) +
        f('M-29 -2L-5 8V20L-29 9Z', steel[3]) +
        p('M-31 -5L6 -21L33 -9L-5 8Z', ink, 1, zinc[4]) +
        p('M-19 -9L5 0M-13 -11L11 -3', white, 2.1) +
        p('M-30 0L-5 12L32 -4', zinc[5], 2),
      0,
      k
    )
  }
  function breadInside(x, y) {
    return g(
      x,
      y,
      chip(-50, -37, 100, 74, '#cd8044', 13) +
        chip(-45, -32, 90, 62, '#ffe7aa', 11) +
        each(
          [
            [-27, -14, 9],
            [9, -20, 6],
            [27, 4, 11],
            [-17, 13, 7],
            [-4, -7, 10],
            [11, 19, 6],
            [-37, 13, 4],
          ],
          ([u, v, n]) => o(u, v, n, '#dfaf64', '#bf8049', 1.6)
        )
    )
  }
  function sodiumJar(x = 0, y = 0, k = 1) {
    return g(
      x,
      y,
      p('M-13 -21V-16L-23 -9V30H23V-9L13 -16V-21Z', glass, 2, clear) +
        r(-21, -5, 42, 33, '#f1edd1') +
        rep(2, (j) => cube(-10 + j * 18, 19 - j * 6, 0.42, zinc)) +
        panel(-18, -31, 36, 12, graphite) +
        r(-16, -8, 3, 30, white) +
        r(17, -6, 2, 29, rim),
      0,
      k
    )
  }
  {
    examFigure(
      'C2022-广东-6',
      '烘焙、环保和钢铁生产中的劳动项目',
      (i) => {
        if (!i)
          return (
            mid(23, '对照原卷，哪一项与所列化学知识无关？') +
            cases(
              [
                [freshLoaf(), '烘焙面包', '小苏打'],
                [saltSample(), '废水处理', '熟石灰'],
                [castingMould(), '钢水浇铸', '干燥模具'],
                [cladPlate(), '耐腐蚀钢板', '镀铝'],
              ],
              45,
              95
            )
          )
        if (i === 1)
          return (
            mid(23, '先核对俗名和化学式') +
            each(
              [
                ['小苏打', 'NaHCO₃'],
                ['纯碱', 'Na₂CO₃'],
              ],
              ([s, fm], j) => {
                const x = 95 + 170 * j
                return t(x, 69, s, edge) + g(x, 122, saltSample()) + pad(x, 182, fm, 123, j ? blue : pine)
              }
            ) +
            note(232, '两种白色固体都能与酸反应，名称却不能混用')
          )
        return (
          mid(23, '受热时，小苏打能使面团膨松') +
          breadInside(91, 111) +
          co2(242, 87, 13) +
          co2(298, 140, 11) +
          arrow(145, 112, 194, 94, edge) +
          t(92, 178, '面包中的气孔', edge) +
          t(263, 178, 'CO₂', edge, 15) +
          band(227, '2NaHCO₃ → Na₂CO₃ + CO₂↑ + H₂O')
        )
      },
      [
        [
          '从项目中找出实际物质',
          raw`小苏打是 $\ce{NaHCO3}$，纯碱是 $\ce{Na2CO3}$。碳酸钠确实能与酸反应，但题中面包师用的是碳酸氢钠，物质没有对应上。`,
        ],
        [
          '由气体解释发泡',
          raw`碳酸氢钠受热分解能够放出二氧化碳，气体使面团膨松。判断劳动项目和知识是否有关联，既要核对物质，也要看所列性质能否解释用途。`,
        ],
      ],
      251
    )
    examFigure(
      'C2022-江苏-2',
      '过氧化钠、过氧化氢等四种物质的结构与化合价',
      (i) => {
        if (!i)
          return (
            mid(23, '按题意，过氧化钠与水反应') +
            mid(64, 'Na₂O₂ + 2H₂O → H₂O₂ + 2NaOH', ink, 16) +
            table(26, 99, 308, [
              ['Na₂O₂', '电子式'],
              ['H₂O', '空间构型'],
              ['H₂O₂', '氧的化合价'],
              ['NaOH', '化学键类型'],
            ])
          )
        if (i === 1)
          return (
            mid(22, '区分离子间和离子内部的作用') +
            sodiumPeroxide(176, 83) +
            mid(142, '过氧根中有氧氧单键', edge) +
            t(91, 190, 'Na⁺', ink, 18) +
            p('M160 163H152V206H160M261 163H269V206H261', edge, 2) +
            t(283, 164, '−', ink, 18) +
            structure(
              210,
              185,
              [
                [-30, 0, 'O'],
                [30, 0, 'H'],
              ],
              [[0, 1]]
            ) +
            note(242, 'NaOH 中有离子键，OH⁻ 内还有共价键')
          )
        return (
          mid(23, '从 H₂O₂ 的电中性计算') +
          peroxide(180, 98) +
          t(93, 141, '+1', edge) +
          t(268, 66, '+1', edge) +
          t(147, 69, 'x', blue, 16) +
          t(213, 136, 'x', blue, 16) +
          mid(179, '2 × (+1) + 2x = 0', ink, 16) +
          band(228, '两个 O 等价，均为 −1 价')
        )
      },
      [
        [
          '把过氧根看作一个整体',
          raw`$\ce{Na2O2}$ 含两个钠离子和一个过氧根，过氧根中有两个氧原子，二者之间有一对共用电子。$\ce{NaOH}$ 是离子化合物，氢氧根内的氢氧键为共价键。`,
        ],
        [
          '不同物质中氧的价态可不同',
          raw`过氧化氢中的两个氢均为 $+1$ 价，两个氧等价，故每个氧为 $-1$ 价。图中只画连接关系。水分子中的氧为 $-2$ 价，有两对孤电子对，水分子呈 V 形。`,
        ],
      ],
      266
    )
    examFigure(
      'C2022-浙江（1月）-11',
      '海带灰化、纸层析、苯酚浊液和剩余金属钠的处理',
      (i) => {
        if (!i)
          return (
            mid(22, '下列实验操作或现象的说法哪项有误？') +
            cases(
              [
                [kelp(), '海带检验', '灼烧法'],
                [paperStrips(), '铁、铜离子', '纸层析'],
                [tube(0, 31, '#e5e7dc', 62, 28), '苯酚与水', '加热浊液'],
                [cube(0, 0, 1.06, zinc), '剩余钠块', '实验室管理'],
              ],
              42,
              95
            )
          )
        if (i === 1)
          return (
            mid(22, '纸层析要让展开剂沿纸上升') +
            chromatography(74, 182, 76, 47) +
            arrow(196, 123, 98, 123, blue) +
            t(259, 128, '起始试样点', blue) +
            arrow(197, 155, 122, 155, edge) +
            t(265, 160, '展开剂液面', edge) +
            band(228, '试样点应在展开剂液面上方')
          )
        return (
          mid(23, '金属钠的回收有特殊要求') +
          sodiumJar(82, 111, 1.55) +
          pad(250, 87, '未污染的剩余钠块', 170, blue) +
          t(252, 126, '由实验人员妥善回收', edge) +
          t(252, 158, '用原保护液隔绝空气', edge) +
          note(207, '金属钠遇水反应剧烈，不能随意丢弃') +
          note(241, '已污染的试剂不能混回原瓶')
        )
      },
      [
        [
          '核对位置和现象',
          '纸层析的起始试样点应高于展开剂液面，否则试样会直接溶入展开剂。海带用灼烧法检验碘元素时需先灰化。适当升温能增大苯酚在水中的溶解度，题中的热水浴可使浊液澄清。',
        ],
        [
          '注意金属钠这一特例',
          '金属钠化学性质活泼。教材所说的未污染剩余钠块应由实验人员放回原试剂瓶的保护液中妥善保存。不能把其他试剂的一般规则机械套用，也不能自行丢弃剩余钠块。',
        ],
      ],
      265
    )
  }

  function toothTube(x = 0, y = 0, k = 1) {
    return g(
      x,
      y,
      p('M-14 -28H14L12 17L7 23H-7L-12 17Z', edge, 1.8, white) +
        r(-13, -29, 26, 5, mint) +
        f('M-11 -17H11V-5L-10 9Z', sea) +
        f('M-9 11L9 -1V16H-8Z', mint) +
        panel(-9, 20, 18, 10, steel) +
        r(-6, 21, 3, 7, zinc[5]) +
        r(1, 21, 3, 7, zinc[5]) +
        r(-5, -11, 11, 3, white),
      27,
      k
    )
  }
  function watchGlass(x = 0, y = 0, k = 1) {
    return g(
      x,
      y,
      p('M-35 -6Q0 22 35 -6Q0 -14 -35 -6Z', glass, 2.3, colors.water) +
        p('M-34 -6Q0 -1 34 -6', rim, 3.2) +
        l(-16, -6, 9, -7, white, 2.4),
      0,
      k
    )
  }
  function fibers(x = 0, y = 0, k = 1) {
    return g(
      x,
      y,
      each(
        [
          [-30, '#a64f52'],
          [-11, blue],
          [11, '#426a76'],
          [30, pine],
        ],
        ([z, c]) => p(`M-9 0Q4 -1 18 ${z - 1}H29`, c, 3.6) + ball(29, z - 1, 4, pearl)
      ) +
        panel(-31, -13, 27, 26, graphite) +
        r(-27, -10, 18, 4, steel[4]) +
        panel(-10, -11, 9, 22, steel),
      0,
      k
    )
  }
  function flatDish(x, y) {
    return (
      watchGlass(x, y, 2.03) + rep(3, (j) => p(`M${x - 20 + 20 * j} ${y + 44}v-10l5 -6l-5 -5v-7`, brick, 2.5))
    )
  }
  function rustAir(x, y) {
    return g(
      x,
      y,
      tube(-86, 0, 'water', 142, 55, 0, g(0, -33, ironNail(0, 0, -15, true))) +
        panel(-119, -154, 65, 18, 'sand') +
        tube(72, 0, 'water', 116, 53, 0.48) +
        openDuct('M-88 -120V-181H72V-25', 13) +
        r(67.5, -94, 9, 70, '#65b5d8') +
        dash(100, -55, 144, -55, edge) +
        dash(81, -94, 144, -94, edge) +
        arrow(125, -60, 125, -88, blue, 1.8, 7)
    )
  }
  function but2ene(x, y, diene = false) {
    const pts = [
      [-45, 11],
      [-15, -9],
      [15, 11],
      [45, -9],
    ]
    return g(
      x,
      y,
      rep(3, (j) => inkBonds.bond(...pts[j], ...pts[j + 1], (j === 1) !== diene ? 2 : 1, edge, 5, 2.2))
    )
  }
  {
    examFigure(
      'C2022-浙江（6月）-5',
      '乙醛、丁烯、硫离子及过氧化钠的表示方法',
      (i) => {
        if (!i)
          return (
            mid(23, '核对原卷中的四种表示') +
            table(20, 47, 320, [
              ['乙醛', '结构简式'],
              ['2-丁烯', '键线式'],
              ['S²⁻', '离子结构示意图'],
              ['Na₂O₂', '电子式'],
            ]) +
            but2ene(85, 200, true) +
            t(240, 204, '题中待检验的键线式', edge)
          )
        if (i === 1)
          return (
            mid(22, '先认出键线式中的双键') +
            but2ene(82, 71, true) +
            t(244, 77, '两端各有一个双键', edge) +
            but2ene(82, 132) +
            t(244, 137, '2-丁烯只有中间是双键', pine, 13) +
            dash(20, 168, 340, 168, gray) +
            mid(202, '乙醛的结构简式为 CH₃CHO') +
            note(237, 'S²⁻ 有 18 个核外电子，各层为 2、8、8')
          )
        return (
          mid(23, '按价电子数核对过氧根') +
          sodiumPeroxide(177, 91) +
          arrow(177, 158, 177, 113, brick, 1.8, 7) +
          mid(184, '两个氧共用一对电子', brick) +
          band(231, '2 × 6 + 2 = 14，过氧根中共有 7 对电子')
        )
      },
      [
        [
          '由双键位置核名称',
          raw`2-丁烯是 $\ce{CH3CH=CHCH3}$，只有中间一条双键。原卷中的待检验键线式含两条双键。乙醛的醛基简写作 $\ce{-CHO}$。硫离子比硫原子多两个电子。`,
        ],
        [
          '先算过氧根的价电子',
          raw`两个氧原子共有十二个价电子，过氧根带两个单位负电荷，共十四个价电子。两个氧原子之间有一对共用电子，每个氧原子另有三对孤电子对。方括号外标出 $2-$，两侧各有一个钠离子。`,
        ],
      ],
      258
    )
    examFigure(
      'C2022-海南-1',
      '牙膏、小苏打、食醋和食品添加剂在生活中的作用',
      (i) => {
        if (!i)
          return (
            mid(23, '对照原卷，判断哪项说法错误') +
            cases(
              [
                [toothTube(), '含氟牙膏', '龋齿预防'],
                [saltSample(), '小苏打', '主要成分'],
                [bottle('#b36a44', 'clay'), '食醋', '水垢处理'],
                [freshLoaf(), '食品添加剂', '使用要求'],
              ],
              41,
              92
            )
          )
        if (i === 1)
          return (
            mid(23, '先看食醋除去水垢的依据') +
            g(70, 103, bottle('#b36a44', 'clay'), 0, 1.4) +
            vessel(
              259,
              152,
              110,
              97,
              0.79,
              'water',
              sediment(6, 94, 95, 17, white, gray) + bubbles(46, 75, 7, sea, 6)
            ) +
            t(70, 178, '含乙酸', edge) +
            t(261, 178, '放出 CO₂', edge) +
            band(226, '水垢中的 CaCO₃ 能与乙酸反应')
          )
        return (
          mid(23, '用阴离子区分两个俗名') +
          each(
            [
              ['小苏打', 'Na⁺', 'HCO₃⁻', 'NaHCO₃'],
              ['苏打、纯碱', '2Na⁺', 'CO₃²⁻', 'Na₂CO₃'],
            ],
            ([s, a, b, c], j) => {
              const x = 92 + 174 * j
              return (
                t(x, 70, s, edge, 15) +
                ionPair(x, 116, a, b, 70) +
                arrow(x, 133, x, 164, edge) +
                pad(x, 190, c, 125, j ? ink : pine)
              )
            }
          ) +
          note(233, '小苏打含碳酸氢根，一个阴离子对应一个钠离子')
        )
      },
      [
        [
          '把生活用途还原成反应',
          raw`食醋含乙酸，能与水垢中的碳酸钙反应，生成可溶性的乙酸钙、水和二氧化碳。使用含氟牙膏有助于预防龋齿。食品添加剂的使用不应降低食品本身的营养价值。`,
        ],
        [
          '用电荷守恒记化学式',
          raw`小苏打是碳酸氢钠，$\ce{Na+}$ 与 $\ce{HCO3-}$ 的个数比为 $1:1$。纯碱的阴离子为 $\ce{CO3^2-}$，每个碳酸根需要两个钠离子才能保持电中性。`,
        ],
      ],
      253
    )
    examFigure(
      'C2022-湖北-6',
      '酚酞显色、金属腐蚀与受热实验的器材判断',
      (i) => {
        if (!i)
          return (
            mid(23, '看现象，还要核对仪器能否承受实验条件') +
            cases(
              [
                [tube(-16, 29, '#da335b', 61, 21) + tube(16, 29, '#f4bbca', 61, 21), '酚酞', '显色对比'],
                [ironNail(), '铁钉', '吸氧腐蚀'],
                [watchGlass(0, 0, 0.88), '钠的燃烧', '玻璃表面皿'],
                [bottle('water', 'slate'), '石蜡油', '热分解'],
              ],
              41,
              95
            )
          )
        if (i === 1)
          return (
            mid(22, '吸氧腐蚀使密闭管内氧气减少') +
            rustAir(159, 233) +
            t(152, 122, '管内气压减小', edge, 13) +
            t(155, 175, '液面升高', blue, 13) +
            arrow(181, 180, 220, 151, blue, 1.9, 6) +
            note(269, '示意气体压强改变后，水在导管中上升')
          )
        return (
          mid(23, '表面皿能直接受强热吗？') +
          flatDish(177, 84) +
          mid(162, '普通玻璃表面皿受热不均容易破裂', brick) +
          note(205, '原卷用表面皿承载钠并直接加热，存在危险') +
          band(251, '核查实验图时，别漏掉受热器皿的材质')
        )
      },
      [
        [
          '由耗氧判断液面变化',
          raw`铁钉表面的电解质溶液有利于吸氧腐蚀。氧气被消耗，密闭管内气压减小，外界大气压把水压入与之相连的导管。相同浓度的碳酸钠溶液也比碳酸氢钠溶液碱性强，酚酞显色更深。`,
        ],
        [
          '识别不耐强热的器皿',
          '表面皿常用于覆盖、盛放少量物质等，不应用作直接强热的容器。题图把玻璃表面皿用于钠的燃烧实验，有破裂风险。',
        ],
      ],
      288
    )
  }

  function ironNail(x = 0, y = 0, a = -18, rusted = false) {
    return g(
      x,
      y,
      p('M-5 -24V18L0 32L5 18V-24Z', edge, 1.6, zinc[2]) +
        r(-4, -23, 3, 39, zinc[4]) +
        panel(-14, -28, 28, 9, zinc) +
        (rusted ? rep(6, (j) => ball(3 * Math.sin(j * 3), -16 + 7 * j, 3.2, ore)) : ''),
      a
    )
  }
  function categoryGrid(identified) {
    const xs = [89, 188, 289],
      ys = [165, 110, 55]
    const pts = [
      [0, 0, 'a', 'Na'],
      [1, 1, 'b', 'Na₂O'],
      [2, 1, 'c', 'NaOH'],
      [2, 2, 'd', 'Cu(OH)₂'],
      [1, 2, 'e', 'CuO'],
    ]
    return (
      each(xs, (x, j) => dash(x, 40, x, 176, line) + t(x, 209, ['单质', '氧化物', '碱'][j], edge)) +
      each(ys, (y, j) => dash(48, y, 336, y, line) + t(27, y + 5, j ? '+' + j : '0', edge, 15)) +
      l(47, 31, 47, 184, edge) +
      l(47, 184, 339, 184, edge) +
      each(pts, ([j, k, s, v]) =>
        cell(
          xs[j],
          ys[k] + 5,
          identified ? 86 : 47,
          identified ? v : s,
          identified ? (j === 2 ? pine : blue) : ink,
          identified ? (j === 2 ? fog : ice) : white,
          15
        )
      )
    )
  }
  {
    examFigure(
      'C2023-天津-4',
      '小苏打、光导纤维、铁红与金属钠的用途及安全',
      (i) => {
        if (!i)
          return (
            mid(22, '研读常见物质的用途及安全说法') +
            cases(
              [
                [freshLoaf(), '碳酸氢钠', '食品制作'],
                [fibers(), '二氧化硅', '光导纤维'],
                [saltSample(ore), '铁红', '着色材料'],
                [extinguisher(), '金属钠起火', '水基灭火器'],
              ],
              41,
              95
            )
          )
        if (i === 1)
          return (
            mid(23, '先核对材料名称和用途') +
            each(
              [
                [fibers(), 'SiO₂', '高纯二氧化硅可制光纤'],
                [saltSample(ore), 'Fe₂O₃', '铁红常作红色颜料'],
              ],
              ([icon, s, b], j) => {
                const y = 79 + 80 * j
                return g(48, y, icon, 0, 0.88) + t(117, y + 5, s, ink, 15) + t(250, y + 5, b, edge, 13)
              }
            ) +
            note(229, '“颜料”和“染料”的说法应加以区别')
          )
        return (
          mid(22, '金属钠起火时，水会带来新危险') +
          g(67, 114, extinguisher(), 0, 1.44) +
          p('M24 65L111 163', brick, 6) +
          pad(241, 84, '钠遇水反应放热', 192, brick) +
          pad(241, 132, '同时放出可燃氢气', 192, brick) +
          mid(190, '不能用水基灭火器扑救钠火', brick, 15) +
          note(235, '应远离险情，立即报告老师或实验室负责人')
        )
      },
      [
        [
          '对照物质的常见用途',
          '碳酸氢钠可作食品膨松剂，高纯二氧化硅可用于制造光导纤维。铁红通常称为红色颜料，原卷写作“染料”不够严谨。本题作研读使用。',
        ],
        [
          '从性质判断灭火风险',
          '金属钠能与水剧烈反应，放出热量和可燃的氢气，可能使火势扩大。金属钠起火时不能使用水基灭火器。',
        ],
      ],
      258
    )
    examFigure(
      'C2023-广东-10',
      '含钠或含铜物质的类别与元素化合价',
      (i) => {
        if (!i)
          return (
            mid(21, '纵向读元素化合价，横向读物质类别') +
            categoryGrid(false) +
            note(247, '原卷中的 a、b、c、d、e 分别位于这些交点')
          )
        if (i === 1)
          return (
            mid(21, '试取一组符合图示的常见物质') +
            categoryGrid(true) +
            band(249, 'c 是 NaOH，d 是 Cu(OH)₂，e 是 CuO')
          )
        return (
          mid(22, '能和水反应生成 NaOH 的物质只有 b 吗？') +
          each(
            [
              ['a', 'Na', 'H₂'],
              ['b', 'Na₂O', ''],
            ],
            ([id, s, z], j) => {
              const y = 75 + 66 * j
              return (
                t(25, y, id, edge, 15) +
                pad(78, y, s, 68) +
                arrow(123, y - 5, 190, y - 5, edge) +
                t(155, y - 19, '与水', edge, 13) +
                pad(248, y, 'NaOH', 91, pine) +
                (z ? t(320, y, '+ H₂', edge) : '')
              )
            }
          ) +
          mid(193, '金属钠也能与水反应生成氢氧化钠') +
          band(240, '有了 a 这个反例，就能排除“只有 b”')
        )
      },
      [
        [
          '先找一组可行的对应',
          raw`常见的 $+1$ 价钠对应氢氧化钠，$+2$ 价铜对应氢氧化铜。氢氧化钠溶液与可溶性铜盐反应生成氢氧化铜，氢氧化铜受热生成氧化铜，所以 $\mathrm c\to\mathrm d\to\mathrm e$ 可行。`,
        ],
        [
          '用反例检验唯一性',
          raw`金属钠 a 和氧化钠 b 都能与水反应生成氢氧化钠，不能说只有 b 可以。另若 b 与水反应时还放出氧气，b 可取过氧化钠，过氧根中有氧氧共价键。`,
        ],
      ],
      272
    )
  }

  function droplets(x, y, radius = 9, c = '#64bbdd') {
    const w = radius
    return g(
      x,
      y,
      p(
        `M0 ${w * -1.8}Q${w * 0.3} ${w * -0.98} ${w * 0.84} ${w * -0.4} A${w} ${w} 0 1 1 ${w * -0.84} ${w * -0.4}Z`,
        glass,
        1.5,
        c
      ) + dot(-w * 0.36, -w * 0.12, 0.17 * w, white)
    )
  }
  function trialResults(x, y, fluid = 'water', settled = false) {
    return g(
      x,
      y,
      tube(0, 0, fluid, 88, 30, 0.72, settled ? sediment(-11, -10, 22, 12, white, gray) : '') +
        (settled ? rep(9, (j) => dot(6 * Math.sin(j * 7), -23 - j * 3, 2.3, white)) : ''),
      0,
      1
    )
  }
  function vTwoCurve(y) {
    // V/V1 is dimensionless. Only B and C are constrained positions.
    const x = (v) => 36 + 125 * v,
      z = (ph) => y + 146 - ph * 11.5
    const seg = (x1, y1, x2, y2, x3, y3) => `C${x(x1)} ${z(y1)} ${x(x2)} ${z(y2)} ${x(x3)} ${z(y3)}`
    return (
      t(36, y - 10, 'pH', edge) +
      arrow(36, y + 146, 36, y, edge) +
      arrow(36, y + 146, 333, y + 146, edge) +
      p(
        `M${x(0)} ${z(11.6)}` +
          seg(0.22, 10.1, 0.96, 10.38, 1, 8.2) +
          seg(1.04, 6.27, 1.97, 7.25, 2, 3.8) +
          seg(2.02, 2.37, 2.15, 2.04, 2.28, 1.88),
        blue,
        2.6
      ) +
      each(
        [
          [1, 8.2, 'B', 'V₁'],
          [2, 3.8, 'C', 'V₂'],
        ],
        ([v, u, s, a]) =>
          dash(x(v), z(u), x(v), y + 146, gray) +
          dot(x(v), z(u), 4, blue) +
          t(x(v) + 14, z(u) - 8, s, ink, 15) +
          dim(x(v - 1) + 4, y + 160, x(v) - 4, y + 160, pine) +
          t(x(v - 0.5), y + 183, a, pine, 15)
      ) +
      t(308, y + 184, '盐酸体积', edge, 13)
    )
  }
  {
    examFigure(
      'C2023-辽宁-4',
      '石灰水等四种试剂在鉴别与检验中的应用',
      (i) => {
        if (!i)
          return (
            mid(23, '哪种方案不能达到实验目的？') +
            each(
              [
                ['石灰水', '鉴别 Na₂CO₃ 与 NaHCO₃'],
                ['KSCN 溶液', '检验 FeSO₄ 是否变质'],
                ['酸化的 BaCl₂', '检验 Na₂SO₃ 是否被氧化'],
                ['银氨溶液', '检验乙醇中混有的乙醛'],
              ],
              ([s, a], j) => {
                const y = 69 + j * 50
                return cell(75, y, 120, s, edge, ice) + t(243, y, a, ink, 14)
              }
            )
          )
        if (i === 1)
          return (
            mid(22, '石灰水提供 Ca²⁺，还提供 OH⁻') +
            each(
              [
                ['CO₃²⁻', '已有 CO₃²⁻'],
                ['HCO₃⁻', '遇 OH⁻ 生成 CO₃²⁻'],
              ],
              ([s, a], j) => {
                const x = 94 + j * 171
                return trialResults(x, 137) + label(x, 112, s, ink) + t(x, 175, a, edge)
              }
            ) +
            band(221, 'HCO₃⁻ + OH⁻ → CO₃²⁻ + H₂O')
          )
        return (
          mid(23, '两边都能发生同一个沉淀反应') +
          each(['Na₂CO₃', 'NaHCO₃'], (s, j) => {
            const x = 93 + j * 174
            return trialResults(x, 142, 'water', true) + t(x, 174, s, edge)
          }) +
          mid(210, 'Ca²⁺ + CO₃²⁻ → CaCO₃↓', ink, 16) +
          band(252, '两边都有白色沉淀，不能据此鉴别')
        )
      },
      [
        [
          '不要漏掉石灰水的碱性',
          raw`若试样是碳酸钠，溶液中已有碳酸根。若是碳酸氢钠，碳酸氢根也能跟石灰水中的氢氧根反应，生成碳酸根。`,
        ],
        [
          '把两个实验结果并排比较',
          '在通常实验条件下，两种试样均可与石灰水生成白色碳酸钙沉淀。鉴别需要可区分的现象，仅凭有无白色沉淀不能达到目的。',
        ],
      ],
      275
    )
    examFigure(
      'C2023-重庆-3',
      '四组物质在不同反应中的产物与反应类型',
      (i) => {
        if (!i)
          return (
            mid(22, '每行比较同一物质遇到的两种反应物') +
            each(
              [
                ['Mg', '空气、O₂', '产物'],
                ['SO₂', 'H₂O、H₂S', '反应类型'],
                ['Na₂O₂', 'H₂O、CO₂', '生成的气体'],
                ['浓硫酸', 'Cu、C', '酸性气体'],
              ],
              ([a, b, c], j) => {
                const y = 67 + 49 * j
                return pad(56, y, a, 87) + t(167, y, b, edge) + cell(291, y, 106, c, ink, ice)
              }
            )
          )
        if (i === 1)
          return (
            mid(22, '先找出不能直接画等号的三组') +
            each(
              [
                [cube(0, 0, 0.76, zinc), 'Mg', '空气中还可生成 Mg₃N₂'],
                [
                  ball(0, -9, 14, sulfur) + ball(-22, 7, 12, 'rose') + ball(22, 7, 12, 'rose'),
                  'SO₂',
                  '与 H₂S 反应有硫析出',
                ],
                [grains(13, graphite), '热浓硫酸', '与碳反应还会有 CO₂'],
              ],
              ([icon, a, v], j) => {
                const y = 71 + j * 66
                return g(40, y, icon, 0, 0.71) + t(113, y + 4, a, ink) + t(251, y + 4, v, edge, 13)
              }
            )
          )
        return (
          mid(23, '再把两种反应的产物并排写出') +
          each(
            [
              ['2Na₂O₂ + 2H₂O', '4NaOH'],
              ['2Na₂O₂ + 2CO₂', '2Na₂CO₃'],
            ],
            ([a, b], j) => {
              const y = 77 + 66 * j
              return (
                t(75, y, a, ink, 15) +
                arrow(143, y - 5, 175, y - 5, edge) +
                t(219, y, b, ink, 15) +
                t(273, y, '+', edge) +
                pad(311, y, 'O₂↑', 54, pine)
              )
            }
          ) +
          note(190, '两式中过氧根的部分氧均由 −1 价升至 0 价') +
          band(233, '另一种产物虽不同，生成的气体都是 O₂')
        )
      },
      [
        [
          '比较时检查是否漏列产物',
          raw`镁在空气中燃烧还可能生成氮化镁。二氧化硫与水反应不变价，与硫化氢反应有硫析出，涉及氧化还原。热浓硫酸和碳反应会产生二氧化硫与二氧化碳，和铜反应则没有二氧化碳。`,
        ],
        [
          '只比较题目指定的产物',
          raw`过氧化钠与水反应可产生氢氧化钠和氧气，和二氧化碳反应可产生碳酸钠和氧气。题目比较的是气体，二者生成的气体相同。`,
        ],
      ],
      256
    )
    examFigure(
      'C2024-重庆-8',
      '由单质 M 到漂白液及纯碱溶液的转化网络',
      (i) => {
        if (!i)
          return (
            mid(22, '从单质 M 出发的两条路线') +
            pad(60, 70, '单质 M', 93) +
            arrow(119, 65, 233, 65, edge) +
            t(175, 49, '单质 a', edge, 13) +
            pad(296, 70, '氧化物', 92) +
            arrow(60, 86, 117, 134, edge) +
            arrow(294, 86, 242, 134, edge) +
            t(75, 132, 'b', edge) +
            t(290, 132, 'b', edge) +
            pad(179, 153, '碱溶液', 116) +
            arrow(125, 168, 77, 199, edge) +
            t(80, 176, 'd', edge) +
            arrow(233, 168, 284, 201, edge) +
            t(279, 176, 'c', edge) +
            pad(75, 229, '漂白液', 113) +
            pad(281, 229, '纯碱溶液', 126) +
            note(265, 'b、c 是氧化物，d 是单质')
          )
        if (i === 1)
          return (
            mid(23, '从纯碱中的钠和碳往回推') +
            pad(73, 72, 'NaOH', 107) +
            t(146, 72, '+', edge, 16) +
            pad(239, 72, '氧化物 c', 144) +
            arrow(180, 91, 180, 128, edge) +
            pad(179, 156, 'Na₂CO₃ 和 H₂O', 194, pine) +
            mid(198, '2NaOH + CO₂ → Na₂CO₃ + H₂O', ink, 16) +
            band(244, 'c 是 CO₂，单质 M 是 Na')
          )
        return (
          mid(23, '二氧化碳能使燃烧的镁熄灭吗？') +
          co2(74, 83, 16) +
          t(151, 87, '+', ink, 18) +
          atom(213, 82, 'Mg', zinc, 18) +
          atom(278, 82, 'Mg', zinc, 18) +
          mid(148, '2Mg + CO₂ → 2MgO + C', ink, 16) +
          note(194, '镁从 0 价升到 +2 价，碳从 +4 价降到 0 价') +
          band(244, '燃烧的镁能在 CO₂ 中继续反应', brick, warm)
        )
      },
      [
        [
          '辨认网络中的氧化物',
          raw`纯碱是碳酸钠，由钠元素追溯，单质 M 为钠，碱溶液是氢氧化钠溶液。适量二氧化碳能使它转化为碳酸钠溶液。图中的 a、b、c、d 可依次确定为氧气、水、二氧化碳、氯气。`,
        ],
        [
          '检验气体能否灭火',
          '镁的还原性强，燃烧时能夺取二氧化碳中的氧，生成氧化镁和碳。因此不能用二氧化碳扑灭燃烧的镁。',
        ],
      ],
      285
    )
  }

  {
    examFigure(
      'C2024-黑吉辽-3',
      '实验室的气体检验、金属火情和意外处理',
      (i) => {
        if (!i)
          return (
            mid(23, '对照原卷判断处理方法是否正确') +
            cases(
              [
                [gasCylinder(), '氢气', '纯度检查'],
                [cloth(), '金属钾起火', '湿抹布'],
                [mercury(), '水银洒落', '处理方法'],
                [bottle('water', 'clay'), '苯酚', '意外接触'],
              ],
              42,
              94
            )
          )
        if (i === 1)
          return (
            mid(23, '看到“湿抹布”，先考虑其中的水') +
            g(67, 103, cloth(), 0, 1.31) +
            droplets(105, 151, 9) +
            droplets(71, 167, 7) +
            arrow(131, 111, 182, 111, edge) +
            h2o(258, 95, 22) +
            t(261, 160, 'H₂O', edge, 16) +
            note(214, '湿抹布会把水带到燃烧的金属表面')
          )
        return (
          mid(23, '钾遇水反应剧烈') +
          cube(67, 94, 0.9, zinc) +
          t(67, 151, '金属钾', edge) +
          arrow(121, 95, 179, 95, brick) +
          t(149, 79, '遇水', edge, 13) +
          pad(266, 74, '放出热量', 133, brick) +
          pad(266, 123, '产生可燃氢气', 133, brick) +
          band(194, '禁止用湿抹布盖灭钾火', brick, warm) +
          note(235, '发生火情或化学品洒漏时应立即报告老师')
        )
      },
      [
        [
          '把处置方法中的物质也纳入判断',
          '湿抹布含水。判断能否用它处理实验室火情，必须考虑水能否和燃烧物发生危险反应。',
        ],
        [
          '由钾的活泼性判断危险',
          '钾与水剧烈反应，放出热量，同时产生可燃的氢气，可能扩大险情。不能用湿抹布扑救钾火。遇到实验室事故应及时报告，不能自行处理。',
        ],
      ],
      259
    )
    examFigure(
      'C2025-安徽-16',
      '制碱实验的析晶、酸滴定和混合晶体成分测定',
      (i) => {
        if (!i)
          return (
            mid(22, '用盐酸滴定产品，出现两次突跃') +
            vTwoCurve(55) +
            note(270, '按题意 V₁ = V₂。曲线仅示意变化趋势')
          )
        if (i === 1)
          return (
            mid(22, '分清反应的原料、中间产物和最终产物') +
            solution(77, 142, '饱和 NaCl', 93, 79) +
            arrow(138, 97, 220, 97, edge) +
            t(178, 78, 'NH₄HCO₃', edge, 13) +
            precipitate(285, 142, 90, 79) +
            t(285, 169, 'NaHCO₃', edge) +
            mid(206, '2NaHCO₃ → Na₂CO₃ + CO₂↑ + H₂O', ink, 15) +
            band(253, '加热后 2 mol 碳酸氢钠得到 1 mol 纯碱')
          )
        if (i === 2)
          return (
            mid(22, '第一段和第二段分别消耗了多少 H⁺？') +
            each(
              [
                ['V₁', 'CO₃²⁻', 'HCO₃⁻'],
                ['V₂', 'HCO₃⁻', 'CO₂ + H₂O'],
              ],
              ([v, a, b], j) => {
                const y = 75 + 71 * j
                return (
                  pad(44, y, v, 51) +
                  pad(126, y, a, 94) +
                  arrow(183, y - 5, 231, y - 5, edge) +
                  t(207, y - 18, '+ H⁺', edge, 13) +
                  pad(290, y, b, 103)
                )
              }
            ) +
            note(199, '同一份 CO₃²⁻ 分两步，每步各消耗一份 H⁺') +
            band(252, 'V₁ = V₂，与产品仅含 Na₂CO₃ 相符')
          )
        if (i === 3)
          return (
            mid(22, '滴得过快，局部酸过量') +
            each(
              [
                ['正常', 1, 1],
                ['早有 CO₂ 逸出', 1.3, 0.7],
              ],
              ([s, a, b], j) => {
                const y = 62 + j * 72
                return (
                  t(180, y, s, edge) +
                  parts(
                    30,
                    y + 10,
                    300,
                    [
                      [a, ice, j ? 'V₁′' : 'V₁'],
                      [b, warm, '第二段'],
                    ],
                    28
                  )
                )
              }
            ) +
            dash(180, 99, 180, 174, edge) +
            note(212, '长度仅示意误差方向，未给出误差数值') +
            band(254, '第一段提前多耗酸，V₁′ > V₁')
          )
        return (
          mid(22, '混合晶体加热，追踪被吸收的 CO₂') +
          table(22, 45, 316, [
            ['晾干后的试样', '0.42 g'],
            ['吸收 CO₂ 后增重', '0.088 g'],
            ['CO₂ 的物质的量', '0.088 ÷ 44 = 0.002 mol'],
          ]) +
          mid(163, 'n(NaHCO₃) = 2 × 0.002 mol', ink, 16) +
          parts(
            22,
            182,
            316,
            [
              [0.336, mint, 'NaHCO₃　0.336 g'],
              [0.084, ice, '其余'],
            ],
            30
          ) +
          band(254, '质量分数为 0.336 ÷ 0.42 = 80%')
        )
      },
      [
        [
          '从析晶到纯碱',
          raw`配制饱和食盐水可用烧杯和玻璃棒。碳酸氢铵研细能增大接触面积，加快溶解。用它提供碳酸氢根，省去分别通入两种气体的操作。从浓溶液中析出的是碳酸氢钠晶体，加热分解后才得到纯碱。`,
        ],
        [
          '比较两段耗酸体积',
          raw`用同一浓度的盐酸滴定，纯碳酸钠两段耗酸体积相等。若混有碳酸氢钠，第二段还要消耗额外的酸。若混有氢氧化钠，第一段耗酸更多。因此与 $V_1=V_2$ 相符的是纯碳酸钠。`,
        ],
        [
          '判断第一终点偏差',
          raw`若滴得过快又未充分摇匀，局部酸过量可使部分碳酸氢根提前反应，逸出二氧化碳。这部分原应在第二段消耗的盐酸被提前消耗，所以到达第一终点时 $V'_1>V_1$。`,
        ],
        [
          '由增重反推质量分数',
          raw`另一个探究中，敞口通气时部分二氧化碳逸出，气液接触不充分，可能尚未达到析晶条件。测定混合晶体时先除去水蒸气，氢氧化钠溶液增重对应二氧化碳。十水碳酸钠受热仅失去结晶水，二氧化碳来自碳酸氢钠。按 $2:1$ 折算再求质量分数。`,
        ],
      ],
      290
    )
  }

  function polypropylene(x, y, monomer = false) {
    return g(
      x,
      y,
      (monomer
        ? ''
        : l(-88, 0, -34, 0, edge, 2.4) +
          l(36, 0, 88, 0, edge, 2.4) +
          p('M-61 -22H-72V67H-61M61 -22H72V67H61', ink, 2) +
          t(83, 70, 'n', ink)) +
        structure(
          0,
          0,
          [
            [-35, 0, 'CH₂'],
            [35, 0, 'CH'],
            [35, 42, 'CH₃', brick],
          ],
          [
            [0, 1, monomer ? 2 : 1],
            [1, 2, 1, brick],
          ]
        )
    )
  }
  {
    examFigure(
      'C2025-江苏-6',
      '四个反应中的方程式、产物和结构表示',
      (i) => {
        if (!i)
          return (
            mid(23, '逐式检查原卷中的反应表示') +
            optionLanes(
              [
                [grains(12, graphite), '氧化还原', '方程式'],
                [electrodes(0, 28, 73, 50), '电解食盐水', '离子方程式'],
                [p('M-30 9L0 -8L31 10M-30 15L0 -2', edge, 3), '丙烯加聚', '聚合物结构'],
                [sodaTower(), '联合制碱', '化学方程式'],
              ],
              63,
              50
            )
          )
        if (i === 1)
          return (
            mid(23, '先数原子，再核对电极产物') +
            each(
              [6, 9],
              (n, j) =>
                t(59, 67 + 39 * j, j ? '原式右边' : '原式左边', edge) +
                rep(n, (q) => ball(116 + q * 20, 62 + 39 * j, 9, 'rose')) +
                t(312, 67 + 39 * j, n + ' 个', brick)
            ) +
            band(143, '第一式的氧原子个数不相等', brick, warm) +
            mid(184, '电解饱和食盐水制碱，阳极产生氯气') +
            mid(224, '2Cl⁻ + 2H₂O → Cl₂↑ + H₂↑ + 2OH⁻', ink, 15)
          )
        if (i === 2)
          return (
            mid(23, '丙烯的双键打开，甲基留在侧链') +
            polypropylene(180, 61, true) +
            arrow(136, 96, 136, 133, teal) +
            t(94, 119, '加聚', edge) +
            polypropylene(180, 169) +
            t(298, 175, '主链', edge, 13) +
            t(298, 216, '侧链', brick, 13)
          )
        return (
          mid(23, '饱和氨盐水吸收二氧化碳') +
          solution(75, 134, 'NaCl、NH₃', 99, 84) +
          co2(178, 73) +
          arrow(130, 99, 226, 99, edge) +
          precipitate(283, 134, 90, 84) +
          label(283, 92, 'NH₄Cl', ink) +
          t(284, 160, 'NaHCO₃', edge) +
          mid(194, 'NaCl + NH₃ + H₂O + CO₂ → NaHCO₃↓ + NH₄Cl', ink) +
          band(233, '析出的是较难溶的碳酸氢钠')
        )
      },
      [
        [
          '逐式验证原子守恒与产物',
          raw`第一式两边的氧原子数不同。第二式描述氯碱工业，电解过程中阳极的氯离子失电子生成氯气，阴极生成氢气和氢氧根。`,
        ],
        [
          '认清参与加聚的两个碳',
          raw`原料是 $\ce{CH2=CHCH3}$。双键的两个碳进入聚合物主链，原来的甲基仍连在第二个碳上。检查链节时要把穿过括号的两条键也算进去。`,
        ],
        [
          '用溶解度判断析出的盐',
          raw`氨水有利于吸收二氧化碳。溶液中钠离子浓度较大，碳酸氢根浓度升高后，溶解度相对较小的碳酸氢钠结晶析出。母液中含有氯化铵。`,
        ],
      ],
      256
    )
    examFigure(
      'C2025-江西-8',
      '在催化剂作用下捕集二氧化碳的两路产物',
      (i) => {
        if (!i)
          return (
            mid(23, '反应物与分离产物的去向') +
            ionStrip(41, ['CO₂', 'H₂', 'Na⁺', 'NO₃⁻']) +
            each(['1 mol', '4 mol', '1 mol', '1 mol'], (s, j) => t(56 + 82.5 * j, 93, s, edge, 13)) +
            t(180, 124, 'HₓRuO₂ 催化', edge) +
            arrow(134, 132, 84, 157, edge) +
            arrow(226, 132, 276, 157, edge) +
            pad(84, 181, '馏分', 105) +
            pad(277, 181, '固体', 105) +
            arrow(85, 197, 85, 222, edge) +
            arrow(277, 197, 277, 222, edge) +
            t(141, 214, '稀硫酸', edge, 13) +
            t(219, 214, '分离', edge, 13) +
            t(84, 246, 'NH₄HSO₄', ink) +
            t(277, 246, '催化剂、NaHCO₃', ink)
          )
        if (i === 1)
          return (
            mid(23, '碳原子和氮原子中，谁得到电子？') +
            redoxPath(23, 75, 'CO₂', 'HCO₃⁻', '+4 不变', pine) +
            redoxPath(23, 132, 'NO₃⁻', 'NH₄⁺', '+5 → −3', blue) +
            eRow(99.5, 171, 8) +
            mid(210, '1 mol N 得到 8 mol 电子', ink, 15) +
            band(248, '4 mol H₂ 正好可提供 8 mol 电子')
          )
        return (
          mid(23, '由铵盐和碳酸氢盐反推水溶液中的离子') +
          pad(81, 67, 'NH₄HSO₄', 114) +
          pad(275, 67, 'NaHCO₃', 114) +
          arrow(81, 83, 81, 109, edge) +
          arrow(275, 83, 275, 109, edge) +
          t(134, 102, '由氨推得', edge, 13) +
          vessel(179, 196, 268, 83, 0.86, 'water', '', false) +
          label(97, 166, 'NH₄⁺', blue, 16) +
          label(257, 166, 'HCO₃⁻', pine, 16) +
          label(181, 166, '同存', edge, 13) +
          band(239, '题设用 NH₄HCO₃ 表示这部分生成物')
        )
      },
      [
        [
          '用电子守恒辨认被还原的元素',
          raw`二氧化碳和碳酸氢根中碳均为 $+4$ 价。硝酸根转化为铵根，氮从 $+5$ 价降至 $-3$ 价。题给氢气恰好能提供还原这部分氮所需的电子。`,
        ],
        [
          '把两路产物联系起来',
          raw`馏分中的氨可被稀硫酸吸收。反应液中存在铵根和碳酸氢根，可用生成 $\ce{NH4HCO3}$ 表示。水溶液中它们主要以离子的形式存在。题中分离所得馏分不能靠过滤获得。`,
        ],
      ],
      268
    )
  }

  function tintedJar(x, y, color = clear) {
    return g(
      x,
      y,
      p('M-16 -26V-19L-24 -13V26H24V-13L16 -19V-26Z', glass, 1.7, color) +
        r(-19, -12, 4, 33, white) +
        r(17, -10, 3, 33, rim) +
        panel(-21, -31, 42, 7, zinc)
    )
  }
  function soupPlate(x = 0, y = 0, k = 1, clean = false) {
    return g(
      x,
      y,
      dot(0, 0, 30, steel[0]) +
        dot(0, 0, 28, pearl[2]) +
        dot(-1, -2, 26, pearl[4]) +
        dot(-1, -2, 20, steel[1]) +
        dot(-1, -2, 18, steel[4]) +
        dot(1, 1, 16, pearl[5]) +
        (clean
          ? ''
          : each(
              [
                [10, -6, 5],
                [-5, 4, 9],
                [-9, -9, 3],
                [7, 10, 4],
              ],
              ([a, b, q]) => dot(a, b, q, '#e2b34d') + dot(a - 1, b - 1, q * 0.43, honey)
            )) +
        p('M-24 -11A25 25 0 0 1 -9 -24', white, 2.6),
      0,
      k
    )
  }
  function eyeLens() {
    return (
      p('M-31 -7C-12 4 12 4 31 -7C23 30 -23 30 -31 -7Z', glass, 2, rim) +
      p('M-30 -7C-14 -19 14 -19 30 -7C11 3 -11 3 -30 -7Z', glass, 2, clear) +
      p('M-23 1Q-15 14 -3 14', white, 3.8)
    )
  }
  {
    examFigure(
      'C2025-海南-4',
      '一氧化碳等四种化合物的性质比较',
      (i) => {
        const names = ['CO', 'SO₂', 'NO₂', 'Na₂O₂']
        if (!i)
          return (
            mid(23, '待比较的四种物质') +
            ionStrip(48, names) +
            each(
              ['氧化性与还原性', '与水作用后的酸碱性', '与水反应能否放出氧气', '常态下的颜色'],
              (a, j) => t(181, 118 + 38 * j, a, edge) + r(71, 108 + 38 * j, 8, 8, j % 2 ? teal : blue)
            )
          )
        if (i === 1)
          return (
            mid(23, '化合价处于中间状态的元素') +
            each(
              [
                [carbonMonoxide(0, 0), 'C', '+2'],
                [ball(-21, 8, 11, 'rose') + ball(21, 8, 11, 'rose') + ball(0, -4, 12, sulfur), 'S', '+4'],
                [nitrogenDioxide(0, -3), 'N', '+4'],
                [pair(0, 0, 'O', 'rose', 15), 'O', '−1'],
              ],
              ([icon, e, z], j) => {
                const y = 66 + 42 * j
                return (
                  g(68, y, icon) +
                  t(147, y + 5, names[j], ink) +
                  pad(259, y + 5, e + ' 为 ' + z + ' 价', 116, pine)
                )
              }
            ) +
            note(243, '例如 CO 中的碳可变为 +4 价，也可变为 0 价')
          )
        return (
          mid(23, '分别观察三种气体和一种固体') +
          each(names, (s, j) => {
            const x = 57 + 82 * j
            return (
              (j === 3 ? g(x, 105, saltSample(paleYellow)) : tintedJar(x, 99, j === 2 ? '#ac5938' : clear)) +
              t(x, 166, s, ink, 15) +
              t(x, 196, ['无色', '无色', '红棕色', '淡黄色'][j], edge)
            )
          }) +
          band(239, 'CO 和 SO₂ 在常态下均无色', brick, warm)
        )
      },
      [
        [
          '用价态找出氧化还原的可能性',
          raw`四种物质都可在适当反应中作氧化剂或还原剂。例如 $\ce{2CO <=> CO2 + C}$ 中，碳的化合价有升有降。元素处于中间价态只提示可能性，还要看实际反应。`,
        ],
        [
          '颜色应按物质分别记忆',
          '一氧化碳和二氧化硫都是无色气体，二氧化氮呈红棕色，过氧化钠是淡黄色固体。说四种物质都有颜色与事实不符。',
        ],
      ],
      263
    )
    examFigure(
      'C2025-甘肃-8',
      '餐具、飞船、原电池和隐形眼镜的用料',
      (i) => {
        if (!i)
          return (
            cases(
              [
                [soupPlate(), 'NaHCO₃', '洗涤餐具'],
                [launch(0, 0, 0.3), '酚醛树脂', '飞船防热'],
                [electrodes(0, 31, 62, 49), '离子液体', '电池电解质'],
                [eyeLens(), '水凝胶', '隐形眼镜'],
              ],
              15,
              96
            ) + note(251, '逐一核对原卷所列的性质能否解释用途')
          )
        if (i === 1)
          return (
            mid(23, '先问使用时需要什么性质') +
            each(
              [
                [launch(0, 0, 0.31), '飞船外层', '耐高温、隔热'],
                [electrodes(0, 31, 62, 49), '原电池', '可移动的离子导电'],
                [eyeLens(), '隐形眼镜', '亲水性有助保水'],
              ],
              ([a, s, b], j) => {
                const y = 70 + 72 * j
                return (
                  g(52, y, a, 0, 0.83) +
                  t(130, y + 5, s, ink) +
                  arrow(174, y, 192, y, teal) +
                  t(270, y + 5, b, edge)
                )
              }
            )
          )
        return (
          mid(23, '小苏打用于洗涤餐具') +
          soupPlate(67, 86, 1.23) +
          soupPlate(293, 86, 1.23, true) +
          arrow(114, 86, 246, 86, teal) +
          t(180, 70, '小苏打溶液', edge) +
          t(180, 118, '呈弱碱性', pine) +
          mid(175, 'HCO₃⁻ + H₂O ⇌ H₂CO₃ + OH⁻', ink, 15) +
          band(222, '洗涤并不依赖碳酸氢钠受热分解', brick, warm)
        )
      },
      [
        [
          '把材料放回真实环境',
          '酚醛树脂耐高温、隔热，适合做飞船外层烧蚀材料。离子液体中有可移动的离子，能作为电解质。水凝胶亲水，适合做隐形眼镜材料。',
        ],
        [
          '检验所给性质能否解释用途',
          raw`碳酸氢钠溶于水，碳酸氢根的水解程度大于电离程度，溶液呈弱碱性，可帮助去污。碳酸氢钠受热能分解，但这不是用作餐具洗涤剂的依据。`,
        ],
      ],
      274
    )
  }
  function colorSample(x, y, col, liquid = false, k = 1) {
    return g(x, y, liquid ? tube(0, 24, col, 49, 21, 0.75) : saltSample(col), 0, k)
  }
  {
    examFigure(
      'C2025-贵州-5',
      '四种变色现象里的元素价态',
      (i) => {
        if (!i)
          return (
            mid(23, '变色前后，哪些元素可能变价？') +
            each(
              [
                [amber, '#7ecae3', 'CuBr₂ 加水', '深褐 → 天蓝'],
                [paleYellow, pearl, 'Na₂O₂ 置于空气中', '淡黄 → 白'],
                ['#f5d443', '#ee8a28', '铬酸钾溶液酸化', '黄 → 橙'],
                [pearl, ore, '白磷转化', '白 → 暗红'],
              ],
              ([a, b, s, v], j) => {
                const y = 61 + j * 53
                return (
                  colorSample(36, y, a, j === 2, 0.67) +
                  arrow(62, y, 83, y, edge) +
                  colorSample(110, y, b, j === 0 || j === 2, 0.67) +
                  t(238, y - 5, s, ink) +
                  t(238, y + 17, v, edge, 13)
                )
              }
            )
          )
        if (i === 1)
          return (
            mid(23, '先排除颜色改变而价态不变的三组') +
            each(
              [
                ['CuBr₂', '水合铜离子', 'Cu 为 +2 价'],
                ['CrO₄²⁻', 'Cr₂O₇²⁻', 'Cr 为 +6 价'],
                ['白磷', '红磷', 'P 为 0 价'],
              ],
              ([a, b, v], j) => {
                const y = 72 + 65 * j
                return (
                  pad(58, y, a, 82) +
                  arrow(105, y - 5, 138, y - 5, edge) +
                  pad(196, y, b, 106) +
                  t(302, y, v, edge, 13)
                )
              }
            ) +
            note(253, '铬酸根中的铬与重铬酸根中的铬价态相同')
          )
        return (
          mid(23, '过氧根中的氧原来都是 −1 价') +
          g(72, 124, saltSample(paleYellow), 0, 1.26) +
          t(72, 177, 'Na₂O₂', ink) +
          arrow(120, 112, 211, 68, brick) +
          arrow(120, 141, 211, 181, blue) +
          t(147, 78, '升高', brick, 13) +
          t(147, 186, '降低', blue, 13) +
          pad(279, 67, 'O₂ 中为 0 价', 124, brick) +
          pad(279, 191, '盐中为 −2 价', 124, blue) +
          mid(237, '2Na₂O₂ + 2CO₂ → 2Na₂CO₃ + O₂', ink, 15) +
          note(265, '以过氧化钠吸收空气中的二氧化碳为例')
        )
      },
      [
        [
          '变色未必有电子转移',
          raw`溴化铜溶于水，铜仍为 $+2$ 价。铬酸根和重铬酸根中铬都为 $+6$ 价。白磷和红磷是磷的两种单质，磷的化合价均为 $0$。`,
        ],
        [
          '同一元素既升价又降价',
          raw`过氧化钠能与空气中的水或二氧化碳反应。以吸收二氧化碳为例，生成白色碳酸钠并放出氧气。过氧根中的氧一部分由 $-1$ 价升至 $0$ 价，另一部分降至 $-2$ 价。`,
        ],
      ],
      285
    )
  }

  function sugarBlocks(x = 0, y = 0, k = 1) {
    return g(
      x,
      y,
      cube(-13, 12, 0.79) +
        cube(13, 6, 0.79) +
        cube(0, -13, 0.79) +
        rep(12, (j) => r(((j * 9) % 41) - 20, 10 + (j % 3) * 5, 2.5, 2.5, white)),
      0,
      k
    )
  }
  function pelletTube(x = 0, y = 0, k = 1, moist = false) {
    // Keep the charge away from the bung and draw the glass tube through it.
    return g(
      x,
      y,
      g(
        0,
        0,
        p('M138 -14H14A14 14 0 0 0 14 14H138', glass, 2, clear) +
          r(17, -11, 105, 3, white) +
          r(8, 10, 117, 2, rim) +
          sediment(12, 11, 54, 15, '#fff', gray) +
          panel(136, -17, 5, 34, pearl) +
          panel(132, -13, 20, 26, 'sand') +
          openDuct('M118 0H164', 8) +
          (moist ? each([89, 104, 113], (a, j) => dot(a, 8 + j, 3.5, '#5eb4de')) : ''),
        7.5
      ),
      0,
      k
    )
  }
  function heatingRack() {
    return (
      panel(168, 47, 8, 168, steel) +
      panel(78, 209, 144, 9, graphite) +
      pelletTube(48, 79, 1) +
      panel(152, 71, 22, 10, steel) +
      panel(152, 99, 22, 10, steel) +
      (tube(
        281,
        212,
        'water',
        96,
        30,
        0.62,
        rep(27, (j) => dot(9 * Math.sin(j * 7), -10 - ((j * 9) % 46), 2.2, white)) + bubbles(7, -18, 6)
      ) +
        openDuct('M209 100H270Q281 100 281 111V188', 8)) +
      flame(85, 121, '#eb8e35', 0.59) +
      r(80, 137, 10, 14, zinc[1]) +
      p('M72 151H97L111 163L106 185H63L58 163Z', glass, 1.7, clear) +
      r(63, 164, 43, 15, rim) +
      panel(72, 145, 25, 10, steel) +
      panel(58, 182, 53, 10, steel) +
      panel(57, 191, 55, 9, copper) +
      panel(56, 200, 57, 9, steel)
    )
  }
  function respirator() {
    return tile(
      -30,
      -32,
      [
        '....ooooooo....',
        '..oonbbbbbrao..',
        '.onbbbbbbbbbro.',
        '.obhhbbnbbhhbo.',
        '.obhhbbnbhhhbo.',
        '.obhbbbnbhhbbo.',
        '.obbbbnnnbbbbo.',
        '..onnnngnnnno..',
        'oooogggwgggoooo',
        'obboogwwwgoobbo',
        'ooboggwwwggoboo',
        'obbooggwggoobbo',
        'ooboogggggooboo',
        '.oo..ooooo..oo.',
      ],
      {
        o: ink,
        n: steel[2],
        b: '#59a4b8',
        h: '#cffffc',
        w: zinc[2],
        g: graphite[1],
        r: steel[2],
        a: steel[3],
      },
      4
    )
  }
  function abrasiveWheel() {
    return (
      dot(0, 0, 29, ink) +
      dot(0, 0, 27, graphite[2]) +
      dot(-2, -3, 23, graphite[3]) +
      rep(43, (j) => {
        const [u, v] = xy(0, 0, 13 + (j % 11), 17 * j)
        return r(u - 1.5, v - 1.5, 3, 3, j % 2 ? graphite[4] : steel[1])
      }) +
      dot(0, 0, 10, ink) +
      dot(0, 0, 8, copper[2]) +
      dot(0, 0, 4, white)
    )
  }
  function apple(x = 0, y = 0, k = 1) {
    return g(
      x,
      y,
      tile(
        -30,
        -34,
        [
          '.........oo....',
          '...oooo.oo.....',
          '...ogghoo......',
          '....oggto......',
          '..oooootooooo..',
          '.orrrrroorrrro.',
          'orhhrrrrrrrraao',
          'orhwrrrrrrrraao',
          'orwwrrrrrrraaao',
          'orrrrrrrrrraaao',
          'orrrrrrrrraaado',
          '.orrrrrrrraaao.',
          '.orrrrrrraaado.',
          '..orraaaaaado..',
          '...oaaaodddo...',
          '....ooo.ooo....',
        ],
        {
          o: '#523028',
          t: amber[2],
          g: orchard[3],
          h: '#ffac7b',
          r: '#e94241',
          w: white,
          a: '#c72b3c',
          d: '#8f2342',
        },
        4
      ),
      0,
      k
    )
  }
  {
    examFigure(
      'C2026-云南-4',
      '石油分馏、蔗糖水解、明矾与碳酸氢钠的性质',
      (i) => {
        if (!i)
          return (
            cases(
              [
                [sodaTower(), '石油分馏', '变化类型'],
                [sugarBlocks(), '蔗糖', '水解产物'],
                [crystalGroup(), '明矾', '溶液酸碱性'],
                [saltSample(), '碳酸氢钠', '受热变化'],
              ],
              16,
              91
            ) + note(237, '逐条核对变化的类型或产物')
          )
        if (i === 1)
          return (
            mid(23, '分馏不生成新物质，水解生成新物质') +
            sugarBlocks(58, 89, 1.07) +
            t(59, 150, '蔗糖', edge) +
            arrow(100, 85, 167, 85, edge) +
            t(133, 65, '水解', edge) +
            pad(254, 69, '葡萄糖', 130, pine) +
            pad(254, 112, '果糖', 130, pine) +
            mid(185, '明矾溶液中的 Al³⁺ 能水解', ink, 15) +
            band(226, 'Al³⁺ + 3H₂O ⇌ Al(OH)₃ + 3H⁺')
          )
        return (
          mid(23, '加热时按两份碳酸氢钠清点各元素') +
          pad(111, 63, 'NaHCO₃', 98) +
          t(180, 63, '+', edge, 16) +
          pad(248, 63, 'NaHCO₃', 98) +
          arrow(180, 81, 180, 111, edge) +
          t(213, 101, '加热', edge, 13) +
          pad(62, 135, 'Na₂CO₃', 91, pine) +
          t(122, 135, '+', edge) +
          pad(180, 135, 'CO₂↑', 81, pine) +
          t(238, 135, '+', edge) +
          pad(296, 135, 'H₂O', 90, pine) +
          ionStrip(162, ['Na × 2', 'H × 2', 'C × 2', 'O × 6']) +
          band(233, '2NaHCO₃ → Na₂CO₃ + CO₂↑ + H₂O')
        )
      },
      [
        [
          '检查产物是否写全',
          raw`石油分馏主要利用各组分沸点不同，属于物理变化。蔗糖完全水解生成等物质的量的葡萄糖和果糖。明矾溶液中铝离子水解，溶液呈酸性。`,
        ],
        [
          '数清碳酸氢钠分解后的产物',
          raw`先按两个钠原子配出一份碳酸钠。两个碳原子中有一个进入二氧化碳，两个氢原子进入水。最后核对氧原子，两边都是六个。`,
        ],
      ],
      257
    )
    examFigure(
      'C2026-四川-4',
      '洗气、固体受热、转移溶液和制备胶体的装置',
      (i) => {
        if (!i)
          return (
            mid(23, '对照四组装置判断能否达到实验目的') +
            cases(
              [
                [g(0, 0, washFlask(0, 69, 'perm', null), 0, 0.46), '乙炔除杂', '酸性 KMnO₄'],
                [pelletTube(-30, -7, 0.39), 'NaHCO₃', '热稳定性'],
                [volumetric(0, 32, 'water', 0.58, 19, false), 'NaCl 溶液', '转移液体'],
                [
                  vessel(0, 29, 51, 44, 0.73, 'water') + droplets(0, -24, 6, '#cc9f37'),
                  'Fe(OH)₃',
                  '制备胶体',
                ],
              ],
              44,
              95
            )
          )
        if (i === 1)
          return (
            mid(23, '除杂、转移和制胶体各有什么问题？') +
            each(
              [
                [g(0, 0, washFlask(0, 69, 'perm', null), 0, 0.42), '酸性 KMnO₄', '还会氧化乙炔'],
                [volumetric(0, 31, 'water', 0.53, 22, false), '向容量瓶转移', '缺少玻璃棒引流'],
                [precipitate(0, 24, 54, 51, rustSed), 'FeCl₃ 遇 NaOH', '产生较大沉淀颗粒'],
              ],
              ([a, b, c], j) => {
                const y = 70 + j * 69
                return g(47, y, a) + t(143, y + 5, b, ink) + t(276, y + 5, c, edge, 13)
              }
            )
          )
        if (i === 2)
          return (
            mid(23, '试管口为什么略向下倾斜？') +
            pelletTube(63, 86, 1.33, true) +
            t(100, 54, 'NaHCO₃', ink) +
            t(269, 61, '试管口', edge, 13) +
            arrow(269, 66, 260, 85, edge) +
            arrow(171, 131, 234, 139, blue) +
            t(213, 166, '冷凝水流向', blue, 13) +
            mid(204, '2NaHCO₃ → Na₂CO₃ + CO₂↑ + H₂O', ink, 15) +
            band(244, '防止冷凝水流回受热部位，使试管炸裂')
          )
        return (
          mid(23, '生成的气体经导管进入澄清石灰水') +
          heatingRack() +
          t(82, 52, 'NaHCO₃', ink) +
          t(274, 78, 'CO₂', edge) +
          t(235, 154, '石灰水', edge, 13) +
          band(248, '石灰水变浑浊，可以作为分解的证据')
        )
      },
      [
        [
          '先看实验目的是否会落空',
          '酸性高锰酸钾溶液也能氧化乙炔。向容量瓶转移液体需用玻璃棒引流。氯化铁与氢氧化钠溶液直接混合，易生成氢氧化铁沉淀，不能按图得到所需胶体。',
        ],
        [
          '从受热产物判断倾斜方向',
          '碳酸氢钠受热会生成水。水蒸气遇冷凝结，试管口略向下可以避免冷凝水流回受热部位，降低试管炸裂风险。',
        ],
        [
          '对照气体的检验现象',
          raw`加热时若有二氧化碳产生，初通入澄清石灰水时可出现白色浑浊。图中以此探究碳酸氢钠的热稳定性，符合目的。实际实验还应防止倒吸。`,
        ],
      ],
      269
    )
  }

  function pearlChain(x = 0, y = 0, k = 1) {
    return g(
      x,
      y,
      rep(11, (j) =>
        ball(-25 + j * 5, 13 * Math.sin(j * 0.79), 7, ['jade', 'azure', 'ochre', 'rose', 'iris'][j % 5])
      ),
      0,
      k
    )
  }
  function electricUnit(x, y, w = 98, h = 62, conducting = true) {
    return g(
      x,
      y,
      p(`M${-w * 0.29} ${-h - 9}V${-h - 34}H${w * 0.29}V${-h - 9}`, edge, 3) +
        panel(-18, -h - 46, 36, 25, graphite) +
        t(-9, -h - 28, '−', white, 15) +
        t(9, -h - 28, '+', white, 15) +
        electrodes(0, 0, w, h, conducting ? 'water' : '#f3c481')
    )
  }
  {
    examFigure(
      'C2026-河南-5',
      '化学史材料中的反应条件和实验结论',
      (i) => {
        if (!i)
          return (
            mid(23, '原卷列出的实验或工业过程') +
            cases(
              [
                [g(0, 0, electricUnit(0, 50, 94, 54, false), 0, 0.6), '电解熔盐', '制钠'],
                [pearlChain(), '提取谷氨酸', '蛋白质'],
                [sodaTower(), '高压合成', '氨'],
                [electrodes(0, 31, 62, 48), 'NaCl 溶液', '导电性'],
              ],
              41,
              92
            ) +
            note(264, '哪条材料不能支持所给的推论？')
          )
        if (i === 1)
          return (
            mid(23, '事实能否支持所给的化学解释？') +
            each(
              [
                [pearlChain(), '蛋白质水解', '生成氨基酸'],
                [sodaTower(), '压缩合成氨体系', '有利于合成氨'],
                [electrodes(0, 31, 62, 49), 'NaCl 溶液导电', '存在可移动离子'],
              ],
              ([a, s, b], j) => {
                const y = 73 + 70 * j
                return (
                  g(47, y, a, 0, 0.76) +
                  t(147, y + 5, s, ink, 13) +
                  arrow(206, y, 227, y, teal) +
                  t(289, y + 5, b, edge, 13)
                )
              }
            )
          )
        return (
          mid(23, '电解和热分解需要区分') +
          electricUnit(84, 168, 102, 68, false) +
          t(84, 149, '熔盐', ink) +
          t(84, 197, '通电使离子放电', edge) +
          g(267, 95, saltSample(), 0, 1.09) +
          flame(267, 146, '#ec9343', 0.7) +
          t(267, 60, '碳酸钠', ink) +
          t(267, 197, '通常受热较稳定', edge) +
          band(249, '能电解，不等于受热容易分解', brick, warm)
        )
      },
      [
        [
          '先检查有根据的三个推论',
          '蛋白质完全水解可得到氨基酸。一定温度下压缩合成氨的反应体系，加压既可加快反应，也有利于平衡向生成氨的方向移动。食盐水能导电，是因为其中存在可自由移动的离子。',
        ],
        [
          '判断是否混淆了反应条件',
          '电解时，在外加电源作用下，电极上发生氧化还原反应。物质的热稳定性则取决于它受热时是否容易分解。由电解制得金属，不能推出相应的盐受热容易分解。',
        ],
      ],
      270
    )
    examFigure(
      'C2026-浙江（6月）-2',
      '两种钠盐与氢氧化钡、水溶液、焰色及热稳定性',
      (i) => {
        if (!i)
          return (
            mid(23, '对比两种白色固体的性质') +
            each(
              ['Na₂CO₃', 'NaHCO₃'],
              (s, j) => g(97 + 166 * j, 82, saltSample(), 0, 1.17) + t(97 + 166 * j, 138, s, ink, 16)
            ) +
            pad(98, 188, 'Ba(OH)₂ 溶液', 149) +
            pad(263, 188, '焰色', 149) +
            pad(98, 230, '溶液酸碱性', 149) +
            pad(263, 230, '热稳定性', 149)
          )
        if (i === 1)
          return (
            mid(23, '都含钠元素，焰色有何异同？') +
            each(['Na₂CO₃', 'NaHCO₃'], (s, j) => {
              const x = 98 + 164 * j
              return flame(x, 81, '#f2bf28', 0.98) + t(x, 155, s, ink, 15) + t(x, 190, '黄色', edge)
            }) +
            band(241, '两种钠盐的焰色相同，水溶液都显碱性')
          )
        return (
          mid(23, '氢氧化钡溶液提供 Ba²⁺ 和 OH⁻') +
          pad(90, 62, 'CO₃²⁻', 94) +
          pad(270, 62, 'HCO₃⁻', 94) +
          l(90, 83, 146, 116, edge, 2) +
          t(75, 107, '已有', edge, 13) +
          arrow(270, 83, 213, 116, edge) +
          t(299, 105, '与 OH⁻ 反应', edge, 13) +
          pad(180, 140, 'CO₃²⁻', 96, pine) +
          arrow(180, 161, 180, 188, teal) +
          t(214, 181, 'Ba²⁺', edge) +
          pad(180, 212, '白色 BaCO₃ 沉淀', 173, pine) +
          band(255, '两种溶液都能产生白色沉淀，无法鉴别', brick, warm)
        )
      },
      [
        [
          '先比较共同性质',
          '两者均含钠元素，焰色均呈黄色。碳酸根在水中能水解，碳酸氢根的水解程度也大于电离程度，故两者的水溶液均显碱性。热稳定性则有区别，碳酸氢钠受热较易分解。',
        ],
        [
          '看氢氧根能否改变被检验的离子',
          raw`碳酸根可与钡离子生成白色碳酸钡沉淀。碳酸氢根先与氢氧根反应，$\ce{HCO3^- + OH^- -> CO3^2- + H2O}$，也会产生同样的白色沉淀。`,
        ],
      ],
      277
    )
  }

  {
    examFigure(
      'C2026-重庆-5',
      '两两比较氯化钡等四种化合物的反应',
      (i) => {
        if (!i)
          return (
            mid(23, '每行中两种物质的性质是否符合题述？') +
            each(
              [
                ['BaCl₂', 'Na₂O₂', '加水后的酸碱性'],
                ['Na₂O₂', 'KHCO₃', '遇稀硫酸产生气体'],
                ['KHCO₃', 'FeCl₃', '使苯酚溶液变色'],
                ['BaCl₂', 'FeCl₃', '遇 NaOH 产生沉淀'],
              ],
              ([s, a, v], j) => {
                const y = 70 + 52 * j
                return pad(59, y, s, 85) + pad(151, y, a, 84) + t(274, y, v, edge, 14)
              }
            )
          )
        if (i === 1)
          return (
            mid(23, '检查反例与特征反应') +
            each(
              [
                [tube(0, 30, 'water', 61, 23, 0.73), 'BaCl₂ 水溶液', '通常呈中性'],
                [tube(0, 30, phenolViolet, 61, 23, 0.73), '苯酚遇 Fe³⁺', '显紫，KHCO₃ 无此现象'],
                [precipitate(0, 24, 57, 52, rustSed), 'Fe³⁺ 遇 OH⁻', '有沉淀，Ba²⁺ 无此现象'],
              ],
              ([a, b, c], j) => {
                const y = 68 + j * 71
                return g(44, y, a) + t(130, y + 4, b, ink, 13) + t(268, y + 4, c, edge, 13)
              }
            )
          )
        return (
          mid(23, '遇到稀硫酸，两边都有气体生成吗？') +
          each(
            [
              ['Na₂O₂', 'H₂O₂', 'O₂'],
              ['KHCO₃', 'H₂CO₃', 'CO₂'],
            ],
            ([s, a, b], j) => {
              const y = 69 + 76 * j
              return (
                pad(58, y, s, 87) +
                arrow(107, y - 4, 155, y - 4, edge) +
                t(131, y - 16, 'H⁺', edge, 13) +
                pad(199, y, a, 79) +
                arrow(244, y - 4, 285, y - 4, edge) +
                t(264, y - 16, '分解', edge, 13) +
                pad(316, y, b + '↑', 55, pine)
              )
            }
          ) +
          note(196, '图中只画出通向气体的主要物质') +
          band(237, '产生的气体不同，均有气体生成')
        )
      },
      [
        [
          '从“均”字寻找反例',
          '氯化钡水溶液通常显中性。氯化铁可使苯酚溶液显紫色，碳酸氢钾不能。与氢氧化钠溶液混合时，三价铁离子形成红褐色沉淀，氯化钡溶液中没有相同现象。',
        ],
        [
          '题目只要求有气体生成',
          raw`过氧化钠遇稀硫酸可先生成过氧化氢，过氧化氢可分解放出氧气。碳酸氢钾遇酸则释放二氧化碳。两种物质都能产生气体，题中没有要求气体种类相同。`,
        ],
      ],
      259
    )
    examFigure(
      'C2026-陕晋青宁-3',
      '催熟剂、面具供氧剂、消毒剂和磨料',
      (i) => {
        if (!i)
          return (
            mid(23, '所给物质能否用于相应的场合？') +
            cases(
              [
                [apple(), '乙烯', '水果催熟'],
                [respirator(), '氧化钠', '面具供氧'],
                [bottle('#96582f', 'slate'), '碘伏', '皮肤消毒'],
                [abrasiveWheel(), '金刚砂', '砂轮磨料'],
              ],
              41,
              91
            )
          )
        if (i === 1)
          return (
            mid(23, '名称只差一个字，阴离子却不同') +
            t(88, 67, '氧化钠', ink, 15) +
            t(269, 67, '过氧化钠', ink, 15) +
            pad(88, 102, 'Na₂O', 111) +
            pad(269, 102, 'Na₂O₂', 111) +
            atom(88, 149, 'O', 'rose', 17) +
            pair(269, 149, 'O', 'rose', 17) +
            t(88, 203, '氧离子 O²⁻', edge) +
            t(269, 203, '过氧根 O₂²⁻', edge) +
            note(242, '右侧两个氧原子间还有一条共价键')
          )
        return (
          mid(23, '能否把呼出的 CO₂ 转化为碳酸盐并供氧？') +
          each(
            [
              ['Na₂O + CO₂', 'Na₂CO₃'],
              ['2Na₂O₂ + 2CO₂', '2Na₂CO₃ + O₂'],
            ],
            ([a, b], j) => {
              const y = 81 + 68 * j
              return (
                t(83, y, a, ink, 15) +
                arrow(155, y - 5, 195, y - 5, edge) +
                pad(273, y, b, 135, j ? pine : brick)
              )
            }
          ) +
          note(190, '同理，Na₂O 与水反应也只生成 NaOH') +
          band(233, '可供氧的是过氧化钠，氧化钠不能供氧')
        )
      },
      [
        [
          '根据名称还原准确的化学式',
          raw`氧化钠是 $\ce{Na2O}$，阴离子为氧离子。过氧化钠是 $\ce{Na2O2}$，阴离子为过氧根，含有氧氧单键，氧为 $-1$ 价。`,
        ],
        [
          '核对反应能否提供所需物质',
          '面具供氧剂需要放出氧气。过氧化钠能跟二氧化碳或水反应放氧，氧化钠跟它们反应分别只生成碳酸钠或氢氧化钠。',
        ],
      ],
      263
    )
  }

  function pyrite() {
    const brass = ['#60411d', '#946127', '#c19343', '#d9b662', '#f0d884', '#ffedb2']
    return cube(-12, 9, 0.88, brass) + cube(11, 7, 0.84, brass) + cube(-1, -11, 0.83, brass)
  }
  const chlorineTint = '#d2e996',
    iodineStarch = '#323e8c'
  function redStrip(x, y, faded = false) {
    return g(
      x,
      y,
      panel(-8, -15, 16, 30, faded ? pearl : 'clay') +
        r(-6, -12, 12, 24, faded ? '#ffffff' : '#bd3534') +
        rep(4, (j) => r(-5, -10 + j * 5, 9, 1, faded ? pearl[4] : '#e87048'))
    )
  }
  function bentClothTube(x = 0, y = 0, faded = false, k = 1) {
    // The two colored patches are the same textile. Desiccant between
    // them keeps moisture from the right-hand patch away from the left.
    return g(
      x,
      y,
      openDuct('M-35 -48V13A35 35 0 0 0 35 13V-48', 29) +
        each(
          [-1, 1],
          (d) =>
            panel(35 * d - 15, -53, 30, 10, 'sand') +
            openDuct(`M${d * 71} -32H${d * 35}`, 7) +
            redStrip(35 * d, -6, faded && d > 0)
        ) +
        rep(21, (j) => ball(...xy(0, 13, 29 + (j % 3) * 6, 8 + 8.3 * j), 5, pearl)) +
        (faded ? '' : droplets(37, 3, 5)),
      0,
      k
    )
  }
  function tailCup(x, y, k = 1) {
    return g(x, y, vessel(0, 37, 57, 58, 0.53, 'water', '', false) + openDuct('M-36 -49H0V21', 8), 0, k)
  }
  function gasJar(x = 0, y = 0, filled = false, k = 1) {
    return g(
      x,
      y,
      p('M-19 -37V-30L-26 -22V37H26V-22L19 -30V-37Z', glass, 2, filled ? chlorineTint : clear) +
        r(-21, -18, 3, 48, white) +
        r(18, -13, 3, 42, rim) +
        panel(-22, -41, 44, 9, 'sand') +
        openDuct('M-36 -54H-9V27M10 -21V-54H38', 7),
      0,
      k
    )
  }
  {
    examFigure(
      'C2022-广东-8',
      '氯气实验的净化、收集、布条对照和尾气吸收',
      (i) => {
        if (!i)
          return (
            mid(23, '哪一环节不能达到目的？') +
            cases(
              [
                [g(0, 0, washFlask(0, 69, 'water', null), 0, 0.44), '净化', '两次洗气'],
                [gasJar(0, 5, false, 0.8), '收集', '排空气法'],
                [bentClothTube(0, 0, false, 0.42), '布条对照', '干燥与湿润'],
                [tailCup(0, 4, 0.79), '尾气处理', '水'],
              ],
              39,
              93
            ) +
            note(253, '本图只作原卷辨析，氯气有毒')
          )
        if (i === 1)
          return (
            mid(23, '分清除杂与干燥的作用') +
            each(
              [
                ['饱和食盐水', '主要除 HCl'],
                ['浓硫酸', '吸收水蒸气'],
              ],
              ([s, a], j) => {
                const x = 103 + j * 154
                return (
                  g(x, 98, washFlask(0, 69, j ? 'acid' : 'water', null), 0, 0.84) +
                  t(x, 191, s, ink) +
                  t(x, 222, a, edge)
                )
              }
            ) +
            openDuct('M158 41H206', 6.7) +
            arrow(161, 28, 198, 28, edge, 1.7) +
            note(260, '气流先除杂，再干燥')
          )
        if (i === 2)
          return (
            mid(23, '对照两段红布条是否褪色') +
            bentClothTube(180, 123, true, 1.22) +
            t(54, 79, '干燥', edge) +
            t(307, 79, '湿润', edge) +
            t(69, 125, '仍呈红色', brick) +
            t(296, 125, '红色褪去', edge) +
            mid(217, '无水 CaCl₂ 隔开两段布条，吸收水蒸气', ink, 14) +
            band(257, '漂白作用与水参与反应生成的 HClO 有关')
          )
        return (
          mid(23, '末端要防止有毒气体逸出') +
          tailCup(77, 107, 1.23) +
          t(77, 180, '仅用水', edge) +
          pad(250, 86, '吸收不充分', 144, brick) +
          t(250, 130, '有尾气逸出风险', edge) +
          mid(219, 'Cl₂ + 2OH⁻ → Cl⁻ + ClO⁻ + H₂O', ink, 15) +
          band(261, '应用合适的碱液吸收尾气，不能只用水', brick, warm)
        )
      },
      [
        [
          '核对每次洗气的任务',
          '气体中的氯化氢易溶于水。用饱和食盐水可减少氯气损失，浓硫酸则能吸收水蒸气。氯气密度比空气大，原卷所示集气装置的进气方向合理。',
        ],
        [
          '找干湿布条间的差异',
          raw`干燥的氯气不能使干燥红布条褪色，湿润的红布条可褪色。氯气与水反应生成的次氯酸具有漂白作用。装置中无水氯化钙用于吸水。`,
        ],
        [
          '判断尾气能否充分吸收',
          '氯气在水中溶解有限，与水的反应也有一定限度。单靠水不能充分吸收尾气。碱液能与氯气反应，可用于吸收尾气。',
        ],
      ],
      284
    )
    examFigure(
      'C2022-浙江（6月）-19',
      '氯气与水的放热反应、平衡变化和检验证据',
      (i) => {
        if (!i)
          return (
            mid(23, '氯水中的平衡') +
            mid(66, 'Cl₂ + H₂O ⇌ HClO + H⁺ + Cl⁻', ink, 16) +
            mid(100, 'ΔH < 0', edge, 15) +
            pad(96, 150, '升温', 137) +
            pad(263, 150, '加入少量醋酸钠', 146) +
            pad(96, 199, '稀释', 137) +
            pad(263, 199, '分别检验', 146) +
            note(247, '结合原卷预测变化，评价证据')
          )
        if (i === 1)
          return (
            mid(23, '平衡移动与浓度比的变化') +
            each(
              [
                ['升温', '不利于放热方向', '逆向移动'],
                ['醋酸钠', '结合 H⁺', '正向移动'],
              ],
              ([a, s, b], j) => {
                const y = 66 + j * 48
                return pad(58, y, a, 83) + t(184, y, s, edge) + pad(301, y, b, 95, pine)
              }
            ) +
            mid(166, 'c(Cl⁻) = c(HClO) + c(ClO⁻)', ink, 15) +
            mid(208, 'c(Cl⁻) / c(HClO) = 1 + Kₐ / c(H⁺)', ink, 15) +
            band(252, '稀释时 c(H⁺) 减小，这个比值增大')
          )
        if (i === 2)
          return (
            mid(23, '分别向两份氯水中加入检验试剂') +
            trialResults(92, 150, 'water', true) +
            trialResults(267, 150, iodineStarch) +
            t(92, 49, '硝酸银溶液', ink) +
            t(267, 49, '淀粉 KI 溶液', ink) +
            t(92, 186, '出现白色沉淀', edge) +
            t(267, 186, '溶液变蓝', edge) +
            note(227, '前者能给出 Cl⁻ 的证据') +
            note(254, '后者能否证明一定有 Cl₂ 剩余？')
          )
        return (
          mid(23, '能使 I⁻ 被氧化的物质有两种') +
          pad(89, 71, 'Cl₂', 109) +
          pad(272, 71, 'HClO', 109) +
          arrow(89, 91, 145, 126, edge) +
          arrow(272, 91, 215, 126, edge) +
          pad(180, 151, 'I⁻ 被氧化为 I₂', 160, pine) +
          arrow(180, 170, 180, 194, edge) +
          cell(180, 218, 154, '淀粉显蓝色', white, iodineStarch) +
          band(260, '凭此现象无法证明 Cl₂ 与产物共存', brick, warm)
        )
      },
      [
        [
          '分清平衡移动与稀释效应',
          raw`升温使放热反应的平衡逆向移动。醋酸根结合氢离子，有利于正反应。单独稀释氯水时，将氯气与水反应的计量关系和次氯酸的电离平衡联立，得 $\frac{c(\ce{Cl^-})}{c(\ce{HClO})}=1+\frac{K_\mathrm{a}}{c(\ce{H+})}$。`,
        ],
        [
          '证明反应有限度需要哪些证据',
          '若要证明正反应没有进行到底，需要同时确认生成物和剩余的反应物。白色沉淀可作为氯离子存在的证据。还要判断显蓝能否唯一指向氯气。',
        ],
        [
          '排除具有相同现象的其他解释',
          raw`氯气和次氯酸都能把碘离子氧化为碘，使淀粉显蓝色。这一现象不能单独证明有未反应的氯气，因此这两组实验不足以证明该反应存在限度。`,
        ],
      ],
      283
    )
  }

  function acidWash(x = 0, y = 0, k = 1) {
    return g(
      x,
      y,
      p('M9 -26L8 -13L-9 -6L-16 7V27L-11 31H16L20 26V0L16 -13V-26Z', steel[0], 1.8, pearl[3]) +
        p('M-12 8H17V24L14 27H-9L-12 23Z', 'none', 0, '#4f92bb') +
        r(-9, 11, 22, 11, white) +
        r(-6, 13, 4, 7, orange) +
        r(-8, 15, 8, 3, orange) +
        panel(4, -31, 17, 9, 'clay') +
        r(11, -20, 2, 13, white),
      0,
      k
    )
  }
  function chlorineBleach(x = 0, y = 0, k = 1) {
    return g(
      x,
      y,
      bottle('water', 'jade') +
        panel(-17, -4, 34, 24, pearl) +
        r(-14, -1, 28, 4, pine) +
        r(-13, 6, 11, 10, mint) +
        rep(2, (j) => r(1, 7 + j * 5, 12, 2, sea)),
      0,
      k
    )
  }
  function passivation(x, y, w = 112, h = 59) {
    return (
      panel(x - w / 2, y - h / 2, w, h, steel) +
      rep(Math.floor(w / 11), (j) =>
        g(
          x - w / 2 + 7 + j * 11,
          y - h / 2 + 6,
          rep(3, (k) => ball(0, k * 13 + 5, 6, zinc))
        )
      ) +
      r(x - w / 2 - 2, y - h / 2 - 5, w + 4, 7, edge) +
      r(x - w / 2, y - h / 2 - 4, w, 3, mint)
    )
  }
  {
    examFigure(
      'C2022-浙江（6月）-9',
      '镁的冶炼、黄铁矿、铁的反应和清洁用品',
      (i) => {
        if (!i)
          return (
            mid(23, '对照原卷检查四种说法') +
            cases(
              [
                [crystalGroup(), '氯化镁', '制取金属镁'],
                [pyrite(), '黄铁矿', '接触法制酸'],
                [cladPlate(), '铁制容器', '浓硝酸'],
                [acidWash(-14, 1, 0.69) + chlorineBleach(16, 1, 0.72), '清洁用品', '使用安全'],
              ],
              42,
              94
            )
          )
        if (i === 1)
          return (
            mid(23, '配料、焙烧产物和材料表面') +
            t(83, 70, '工业制镁', edge) +
            pad(243, 70, '电解熔融无水 MgCl₂', 193, pine) +
            t(83, 112, '黄铁矿焙烧', edge) +
            pad(243, 112, '主要得到 SO₂', 193, pine) +
            passivation(88, 184, 109, 60) +
            t(250, 170, '铁表面有致密膜', edge) +
            l(152, 150, 179, 150, teal, 2) +
            t(250, 209, '钝化也发生了反应', ink) +
            note(261, '钢铁表面的膜层按示意放大')
          )
        return (
          mid(23, '含氯消毒液和酸性清洁剂应分开使用') +
          acidWash(74, 107, 1.53) +
          chlorineBleach(285, 107, 1.5) +
          t(74, 190, '酸性清洁剂', ink) +
          t(285, 190, '含氯消毒液', ink) +
          o(180, 106, 28, white, brick, 5) +
          l(160, 86, 200, 126, brick, 5) +
          band(243, '混用有释放有毒氯气的危险', brick, warm)
        )
      },
      [
        [
          '不要把钝化理解成没有反应',
          raw`工业制镁用无水氯化镁的熔融物。接触法制硫酸时，焙烧黄铁矿主要得到二氧化硫。常温下铁与浓硝酸接触会在表面形成致密的保护膜，钝化的过程本身发生了反应。`,
        ],
        [
          '识别家庭清洁剂混用的危险',
          '题中的含氯消毒液含次氯酸钠，和酸性清洁剂混用有释放有毒氯气的危险，应按各自标签要求使用。',
        ],
      ],
      279
    )
    examFigure(
      'C2022-海南-13',
      '次氯酸钠溶液与次氯酸混合液的组成',
      (i) => {
        if (!i)
          return (
            mid(23, '25 ℃ 时 HClO 的 Kₐ = 4.0 × 10⁻⁸') +
            each(
              [
                ['NaClO', '0.01 mol/L'],
                ['NaClO 和 HClO', 'pH = 7.0'],
              ],
              ([s, v], j) => {
                const x = 96 + 167 * j
                return solution(x, 145, s, 139, 86) + t(x, 176, v, edge)
              }
            ) +
            pad(97, 226, '长期露置于空气中', 154) +
            pad(264, 226, '过量 SO₂', 144)
          )
        if (i === 1)
          return (
            mid(23, '只含 NaClO 的溶液，考虑水解') +
            mid(67, 'ClO⁻ + H₂O ⇌ HClO + OH⁻', ink, 16) +
            mid(113, '由氯元素守恒可知', edge) +
            mid(148, 'c(ClO⁻) + c(HClO) = 0.01 mol/L', ink, 16) +
            pad(180, 197, '水解生成 HClO，c(HClO) > 0', 265, pine) +
            band(246, 'c(ClO⁻) < 0.01 mol/L')
          )
        if (i === 2)
          return (
            mid(23, '混合溶液呈中性，先列电荷守恒') +
            each(
              [
                ['Na⁺', 'H⁺'],
                ['ClO⁻', 'OH⁻'],
              ],
              ([a, b], j) => {
                const y = 72 + 64 * j
                return (
                  t(49, y, j ? '负电荷' : '正电荷', edge) +
                  pad(144, y, 'c(' + a + ')', 103) +
                  t(211, y, '+', ink, 17) +
                  pad(282, y, 'c(' + b + ')', 108, blue)
                )
              }
            ) +
            mid(191, '25 ℃、pH = 7.0 时 c(H⁺) = c(OH⁻)', ink, 15) +
            band(243, '剩下两项也必须相等，c(Na⁺) = c(ClO⁻)')
          )
        return (
          mid(23, '再比较弱酸和酸根离子的浓度') +
          mid(68, 'c(ClO⁻) / c(HClO) = Kₐ / c(H⁺)', ink, 15) +
          mid(105, '= 4.0 × 10⁻⁸ ÷ 10⁻⁷ = 0.40', ink, 15) +
          each(
            [
              ['HClO', 5],
              ['ClO⁻', 2],
              ['Na⁺', 2],
            ],
            ([s, n], j) => {
              const y = 138 + 29 * j
              return t(56, y + 14, s, edge) + rep(n, (q) => chip(101 + q * 45, y, 42, 18, j ? teal : blue, 3))
            }
          ) +
          band(251, 'c(HClO) > c(ClO⁻) = c(Na⁺)')
        )
      },
      [
        [
          '区分配制浓度和离子浓度',
          raw`在刚配制的次氯酸钠溶液中，次氯酸根会部分水解。按题意忽略其他变化，氯元素分布于次氯酸根与次氯酸中，故 $c(\ce{ClO^-})$ 小于次氯酸钠的配制浓度。`,
        ],
        [
          '用中性条件消去两项',
          '在次氯酸钠与次氯酸的混合液中，四种主要离子均带一个单位电荷。中性时氢离子与氢氧根的浓度相等，从电荷守恒式两边消去，留下钠离子与次氯酸根的浓度相等。',
        ],
        [
          '由电离常数求浓度比',
          raw`次氯酸的电离常数满足 $K_\mathrm{a}=c(\ce{H+})c(\ce{ClO^-})/c(\ce{HClO})$。代入中性条件，得次氯酸根与次氯酸的浓度之比为 $2:5$。图中每格表示相同的相对浓度。`,
        ],
      ],
      274
    )
    examFigure(
      'C2023-上海-6',
      '向饱和氯水中加入少量亚硫酸钠后的变化',
      (i) => {
        if (!i)
          return (
            mid(23, '向饱和氯水中加入少量固体') +
            g(69, 91, saltSample(), 0, 1.08) +
            t(70, 160, 'Na₂SO₃', edge, 15) +
            arrow(122, 103, 208, 103, edge) +
            solution(277, 142, '饱和氯水', 115, 89, 'chlorine') +
            ionStrip(191, ['pH', '颜色', '漂白性', '导电性'])
          )
        if (i === 1)
          return (
            mid(23, '先看亚硫酸根的还原性') +
            redoxPath(23, 79, 'SO₃²⁻', 'SO₄²⁻', 'S 失 2e⁻') +
            eRow(167, 116, 2, 26) +
            redoxPath(23, 171, 'Cl₂', '2Cl⁻', '得 2e⁻', blue) +
            band(227, '反应消耗氯气，亚硫酸根被氧化')
          )
        return (
          mid(23, '用水和氢离子配平离子方程式') +
          mid(66, 'Cl₂ + SO₃²⁻ + H₂O', ink, 16) +
          arrow(180, 82, 180, 113, edge) +
          t(143, 145, '2Cl⁻ + SO₄²⁻ +', ink, 16) +
          pad(247, 145, '2H⁺', 74, brick) +
          mid(190, '溶液中 H⁺ 浓度增大', edge, 15) +
          band(231, '酸性增强，pH 减小')
        )
      },
      [
        [
          '追踪电子得失',
          '氯水具有氧化性，亚硫酸根具有还原性。亚硫酸根中的硫从 +4 价升至 +6 价，与氯分子得到电子变成氯离子相对应。',
        ],
        [
          '根据反应前后的氢离子判断酸碱性',
          raw`以 $\ce{Cl2}$ 作氧化剂合并反应，补上水和氢离子以配平原子和电荷。由 $\ce{Cl2 + SO3^2- + H2O -> 2Cl^- + SO4^2- + 2H+}$ 可知溶液酸性增强。`,
        ],
      ],
      255
    )
  }

  function bottleIntake(x, y, water = false, k = 1) {
    const fill = water
      ? r(-24, -5, 48, 39, colors.water) + l(-24, -5, 24, -5, shade, 1.5) + bubbles(0, 21, 5)
      : rep(12, (j) => tint(0.1 + j * 0.065, r(-24, -14 + 4 * j, 48, 4.3, chlorineTint))) +
        rep(8, (j) => dot(-20 + 6 * j, -9 + ((j * 17) % 39), 1.5, '#c6e986'))
    return g(
      x,
      y,
      gasJar() +
        fill +
        openDuct('M-9 -19V27', 7) +
        arrow(-9, -48, -9, 17, water ? blue : pine, 1.9, 5) +
        arrow(10, -23, 10, -49, edge, 1.9, 5),
      0,
      k
    )
  }
  function saltBed(x, y, k = 1) {
    return g(
      x,
      y,
      p('M-48 -8H-22C-19 -35 20 -35 23 -8L50 -3V3L23 8C20 35 -19 35 -22 8H-48', glass, 1.9, clear) +
        panel(-44, -10, 12, 20, 'sand') +
        openDuct('M-53 0H-25', 7) +
        rep(17, (j) => ball(...xy(0, 0, 4 + 11 * (j % 2), j * 44), 6, pearl)),
      0,
      k
    )
  }
  function heatCircuit(x = 0, y = 0, k = 1) {
    return g(
      x,
      y,
      p('M-24 12V-20H25V14H-24', graphite[0], 11) +
        p('M-24 13V-20H25V14H-24', copper[2], 7) +
        panel(-31, -18, 15, 29, 'clay') +
        panel(18, -17, 14, 29, 'azure') +
        rep(3, (j) => r(-27 + j * 4, -15, 2, 23, honey) + r(20 + j * 4, -15, 2, 23, ice)) +
        arrow(-7, -20, 12, -20, white, 2.5, 6) +
        arrow(10, 14, -9, 14, white, 2.5, 6),
      0,
      k
    )
  }
  function hclModel(x, y, k = 1) {
    return g(x, y, l(-13, 0, 8, 0, edge, 2.5) + ball(-15, 0, 9, pearl) + ball(8, 0, 16, 'jade'), 0, k)
  }
  {
    examFigure(
      'C2023-江苏-3',
      '氯气的洗气瓶、集气瓶及其他原卷实验判断',
      (i) => {
        if (!i)
          return (
            mid(23, '逐一检查实验目的和原理') +
            cases(
              [
                [grains(15, graphite), '原料条件', '制气原理'],
                [g(0, 0, washFlask(0, 69, 'water', null), 0, 0.43), '饱和食盐水', '除杂'],
                [gasJar(0, 6, false, 0.77), '集气瓶', '排空气'],
                [tailCup(0, 6, 0.71), '水', '吸收尾气'],
              ],
              38,
              96
            ) +
            note(261, '以下仅作原卷讨论，氯气有毒')
          )
        if (i === 1)
          return (
            mid(23, '收集时，哪种气体应留在瓶底？') +
            bottleIntake(179, 134, false, 1.4) +
            t(100, 48, '进气', pine) +
            arrow(102, 59, 120, 59, pine) +
            t(263, 48, '空气排出', edge) +
            arrow(240, 59, 282, 59, edge) +
            t(87, 156, 'Cl₂', pine, 16) +
            arrow(111, 151, 136, 151, pine) +
            mid(220, '同温同压下，Cl₂ 的密度比空气大', ink, 15) +
            band(265, '长管进气，短管向上排出空气')
          )
        return (
          mid(23, '洗气的目的则是让气体接触洗液') +
          bottleIntake(94, 127, true, 1.4) +
          t(93, 213, '饱和食盐水', ink) +
          t(249, 89, 'HCl 极易溶于水', edge) +
          t(249, 135, '食盐水能减少', edge) +
          t(249, 160, '氯气的损失', edge) +
          band(258, '此版题图中，洗气与收集均为长进短出', brick, warm)
        )
      },
      [
        [
          '由密度确定排空气方向',
          '氯气的密度比空气大，宜使氯气从集气瓶下部进入，空气从瓶口附近排出。题图中的集气瓶采用向上排空气法，原理合理。',
        ],
        [
          '对照洗气图中的液面和管口',
          '洗气时，进气管要伸入洗液中。饱和食盐水能吸收氯化氢并减少氯气损失。这一版本的洗气图也画成了长进短出，因而仅凭所示装置难以把洗气与收集区分成一正一误。',
        ],
      ],
      287
    )
    examFigure(
      'C2023-浙江（1月）-4',
      '漂白、传热、消毒和颜料的性质依据',
      (i) => {
        if (!i)
          return (
            mid(23, '原卷所列性质能否解释对应的用途？') +
            optionLanes(
              [
                [gasCylinder(0.82), 'SO₂', '漂白剂'],
                [heatCircuit(), 'Na', '传热介质'],
                [chlorineBleach(), 'NaClO', '消毒剂'],
                [saltSample(ore), 'Fe₂O₃', '颜料'],
              ],
              63,
              50
            )
          )
        if (i === 1)
          return (
            mid(23, '先找能直接建立联系的三组') +
            each(
              [
                [redStrip(-18, 0) + redStrip(18, 0, true), 'SO₂', '使某些有色物质褪色'],
                [heatCircuit(), '金属钠', '导热性好，利于传热'],
                [saltSample(ore), '氧化铁', '红棕色，可作颜料'],
              ],
              ([a, s, b], j) => {
                const y = 71 + j * 70
                return g(53, y, a, 0, 0.94) + t(129, y + 5, s, ink) + t(262, y + 5, b, edge, 13)
              }
            )
          )
        return (
          mid(23, '两个事实同时成立，就一定有因果关系吗？') +
          chlorineBleach(179, 75, 1.13) +
          arrow(146, 104, 86, 139, edge) +
          arrow(215, 104, 274, 139, edge) +
          pad(86, 167, '溶液呈碱性', 133) +
          pad(274, 167, '可用于消毒', 133) +
          t(86, 205, 'ClO⁻ 水解', edge, 13) +
          t(274, 205, '有效氯的氧化性', pine, 13) +
          band(247, '碱性不能解释次氯酸钠的消毒作用', brick, warm)
        )
      },
      [
        [
          '用性质推用途',
          '二氧化硫能使某些有色物质褪色，液态金属钠善于传热，氧化铁具有红棕色。这些性质分别支持漂白、传热和着色三种用途。',
        ],
        [
          '分别解释溶液的两种表现',
          '次氯酸钠溶液显碱性与次氯酸根水解有关。次氯酸钠溶液能消毒，主要利用的是有效氯的氧化性。两件事虽都成立，前者却不能解释后者。',
        ],
      ],
      270
    )
    examFigure(
      'C2024-广东-8',
      '含氯物质的实验条件、净化和性质判断',
      (i) => {
        if (!i)
          return (
            mid(23, '图中哪一环节难以达到预期目的？') +
            cases(
              [
                [grains(15, graphite), '制备', '反应条件'],
                [saltBed(0, 0, 0.58), '净化干燥', '干燥材料'],
                [gasJar(0, 5, false, 0.76), '收集', '进气方向'],
                [halogenGas(), '性质验证', '氧化性'],
              ],
              39,
              95
            ) +
            note(261, '只辨析纸面实验，禁止自行操作')
          )
        if (i === 1)
          return (
            mid(23, '分清洗涤、干燥和收集依据') +
            each(
              [
                [g(0, 0, washFlask(0, 69, 'water', null), 0, 0.44), '饱和食盐水', '除去氯化氢'],
                [saltBed(0, 0, 0.67), '无水氯化钙', '除去水蒸气'],
                [gasJar(0, 5, true, 0.73), '长管进气', '向上排空气'],
              ],
              ([a, s, b], j) => {
                const y = 68 + 74 * j
                return (
                  g(55, y, a) + t(159, y + 5, s, ink) + arrow(212, y, 236, y, edge) + t(291, y + 5, b, edge)
                )
              }
            )
          )
        return (
          mid(23, '对照发生装置的原料和反应条件') +
          g(73, 102, grains(17, graphite), 0, 1.25) +
          t(73, 160, 'MnO₂', ink, 15) +
          pad(247, 86, '原图没有热源', 154, brick) +
          t(247, 131, '反应条件不全', edge) +
          mid(202, '该反应在教材设定下需要加热', ink, 15) +
          band(247, '发生装置难以达到预期目的', brick, warm)
        )
      },
      [
        [
          '辨认各装置的功能',
          '饱和食盐水可除去氯化氢，无水氯化钙能吸水。氯气的密度比空气大，可采用向上排空气法收集。性质实验中，若氯从 0 价降为 −1 价，则体现了氯气的氧化性。',
        ],
        [
          '看图中是否具备反应条件',
          '原卷所列二氧化锰参与的制气反应在教材条件下需要加热。图中反应容器下没有热源，故难以达到预期目的。氯气有毒，仅作题图辨析。',
        ],
      ],
      282
    )
  }

  function routeLabels(y, a, b, c, col = ink) {
    return (
      pad(65, y, a, 101, col) +
      arrow(121, y - 5, 145, y - 5, edge) +
      pad(196, y, b, 96, col) +
      arrow(249, y - 5, 270, y - 5, edge) +
      pad(309, y, c, 74, col)
    )
  }
  {
    examFigure(
      'C2024-江苏-10',
      '制备氯化氢等四种产品的两步转化',
      (i) => {
        if (!i)
          return (
            mid(23, '对照原卷条件逐步检验') +
            routeLabels(71, 'NaCl 溶液', 'H₂ 和 Cl₂', 'HCl') +
            routeLabels(126, 'Mg(OH)₂', 'MgCl₂ 溶液', 'Mg') +
            routeLabels(181, 'NaCl 溶液', 'NaHCO₃', 'Na₂CO₃') +
            routeLabels(236, 'FeS₂', 'SO₂', 'H₂SO₄')
          )
        if (i === 1)
          return (
            mid(23, '三条路线各缺了什么条件？') +
            each(
              [
                [crystalGroup(), '电解制镁', '要用熔融的无水氯化镁'],
                [sodaTower(), '食盐水制碱', '需要氨参与，不能只通 CO₂'],
                [pyrite(), 'SO₂ 制硫酸', '要先氧化，不能只加水'],
              ],
              ([a, s, b], j) => {
                const y = 67 + 73 * j
                return g(55, y, a, 0, 0.86) + t(212, y - 6, s, ink, 15) + t(212, y + 19, b, edge, 13)
              }
            )
          )
        return (
          mid(23, '追踪电解食盐水得到的两种气体') +
          electricUnit(179, 139, 101, 64) +
          t(179, 118, '食盐水', ink) +
          pad(59, 93, 'H₂', 80, blue) +
          pad(301, 93, 'Cl₂', 80, pine) +
          t(59, 127, '阴极产物', edge, 13) +
          t(301, 127, '阳极产物', edge, 13) +
          mid(184, 'HCl 由氢、氯两种元素组成', edge) +
          hclModel(119, 224, 0.88) +
          hclModel(240, 224, 0.88) +
          note(268, '两种气体在题设条件下能转化成氯化氢')
        )
      },
      [
        [
          '逐个排除条件不满足的步骤',
          '氯化镁水溶液电解不能得到金属镁。只往氯化钠溶液中通入二氧化碳，不能按图实现工业制碱的第一步。二氧化硫中的硫为 +4 价，而硫酸中的硫为 +6 价，仅加水不满足要求。',
        ],
        [
          '从两极产物验证连续转化',
          raw`电解食盐水时，阴极可产生氢气，阳极可产生氯气。在题设条件下，二者能进一步转化为氯化氢。每个 $\ce{HCl}$ 分子含一个氢原子和一个氯原子。此处只讨论物质转化。`,
        ],
      ],
      286
    )
    examFigure(
      'C2024-浙江（1月）-2',
      '漂白液的成分、水解、消毒能力和稳定性',
      (i) => {
        if (!i)
          return (
            mid(23, '由冷氢氧化钠溶液与氯气得到漂白液') +
            chlorineBleach(180, 124, 1.29) +
            pad(72, 78, '有效成分', 108) +
            pad(287, 78, '酸碱性', 108) +
            pad(72, 173, '消毒能力', 108) +
            pad(287, 173, '稳定性', 108) +
            note(227, '对照原卷判断哪种说法不正确')
          )
        if (i === 1)
          return (
            mid(23, '氯气与冷碱溶液反应，氯既升价又降价') +
            halogenGas(179, 76) +
            t(179, 120, '0 价', ink) +
            arrow(141, 98, 89, 137, blue) +
            arrow(219, 98, 270, 137, brick) +
            pad(88, 164, 'NaCl', 106, blue) +
            pad(270, 164, 'NaClO', 106, brick) +
            t(88, 196, '−1 价', edge) +
            t(270, 196, '+1 价', edge) +
            band(239, '漂白液的有效成分是 NaClO')
          )
        return (
          mid(23, 'ClO⁻ 水解时从水中得到质子') +
          each(
            [
              ['ClO⁻', 'HClO'],
              ['H₂O', 'OH⁻'],
            ],
            ([a, b], j) => {
              const x = 97 + 166 * j
              return pad(x, 66, a, 117) + arrow(x, 87, x, 121, edge) + pad(x, 149, b, 117, j ? pine : ink)
            }
          ) +
          t(180, 56, 'H⁺', blue, 13) +
          arrow(187, 69, 166, 69, blue) +
          mid(195, 'ClO⁻ + H₂O ⇌ HClO + OH⁻', ink, 16) +
          band(239, '水解同时产生 OH⁻，溶液呈碱性')
        )
      },
      [
        [
          '先辨认含氯的生成物',
          raw`冷的氢氧化钠溶液与氯气反应生成氯化钠和次氯酸钠等。氯元素由 $0$ 价分别降至 $-1$ 价和升至 $+1$ 价，漂白液的有效成分是次氯酸钠。`,
        ],
        [
          '判断水解对酸碱性的影响',
          '次氯酸根从水分子得到质子，形成次氯酸，同时产生氢氧根。次氯酸钠溶液中氢氧根浓度大于氢离子浓度，呈碱性。不能只看生成次氯酸就断定溶液显酸性。',
        ],
      ],
      261
    )
  }

  function calorimeter(x = 0, y = 0, k = 1) {
    return g(
      x,
      y,
      panel(-36, -14, 72, 65, steel) +
        panel(-31, -11, 62, 58, 'sand') +
        rep(9, (j) => r(-26 + 6 * j, 38, 4, 6, honey)) +
        vessel(0, 33, 39, 53, 0.63, 'water', '', false) +
        panel(-42, -24, 84, 11, copper) +
        r(-11, -61, 7, 85, glass) +
        r(-9, -56, 3, 75, white) +
        r(-9, -26, 3, 47, brick) +
        dot(-7, 22, 4, brick) +
        p('M10 -40V20Q11 28 3 27Q-3 27 2 21H10', glass, 3),
      0,
      k
    )
  }
  function esterReceiver(x = 0, y = 0, k = 1) {
    return g(x, y, tube(0, 45, 'water', 76, 28, 0.47) + openDuct('M-33 -51H0V-2', 8), 0, k)
  }
  function titration(x = 0, y = 0, k = 1) {
    return g(
      x,
      y,
      burette(0, -83, 78, 0.21, true) +
        conical(0, 85) +
        p('M-5 -82V-23M5 -82V-23M0 -21V-5', glass, 2.25) +
        l(0, -69, 0, -28, sea, 4),
      0,
      k
    )
  }
  function riceBowl(x = 0, y = 0, k = 1) {
    return g(
      x,
      y,
      rep(35, (j) =>
        g(
          -25 + ((j * 13) % 50),
          -4 - Math.floor(j / 7) * 4 + Math.abs(25 - ((j * 13) % 50)) * 0.27,
          panel(-3, -5, 6, 10, pearl),
          j * 21
        )
      ) +
        p('M-33 -4H33L18 21H-18Z', steel[0], 2, steel[3]) +
        p('M-27 -1H14L8 18H-14Z', 'none', 0, ice) +
        r(-26, 1, 51, 4, blue) +
        panel(-18, 18, 36, 7, zinc),
      0,
      k
    )
  }
  function wheat(x = 0, y = 0, k = 1) {
    return g(
      x,
      y,
      l(0, -24, 2, 34, orchard[2], 4) +
        p('M2 32L-20 17L-22 6L-5 16Z', orchard[1], 1.5, orchard[3]) +
        each([-1, 1], (d) =>
          rep(
            4,
            (j) =>
              l(0, -13 + j * 8, 17 * d, -32 + j * 8, amber[2], 1.6) + ball(d * 6, -19 + j * 8, 6, 'ochre')
          )
        ) +
        ball(0, -27, 6, 'ochre'),
      0,
      k
    )
  }
  {
    examFigure(
      'C2024-浙江（1月）-8',
      '气体制备、酸碱滴定、简易量热计和酯的收集',
      (i) => {
        if (!i)
          return (
            mid(23, '结合原图检查装置与用途') +
            cases(
              [
                [grains(15, graphite), '二氧化锰', '制气'],
                [titration(0, 0, 0.38), '标准酸', '滴定碱液'],
                [calorimeter(0, 0, 0.57), '中和反应', '测反应热'],
                [esterReceiver(0, 0, 0.67), '乙酸乙酯', '接收产物'],
              ],
              39,
              94
            ) +
            note(263, '图中只画原料或关键部件')
          )
        if (i === 1)
          return (
            mid(23, '分别寻找满足目的的关键部件') +
            each(
              [
                [titration(0, 0, 0.39), '酸式滴定管', '量取标准酸溶液'],
                [calorimeter(0, 0, 0.58), '带盖的隔热容器', '减少热量散失'],
                [esterReceiver(0, 0, 0.69), '导管口高于液面', '降低倒吸风险'],
              ],
              ([a, b, c], j) => {
                const y = 69 + 76 * j
                return g(49, y, a) + t(146, y + 4, b, ink, 13) + t(278, y + 4, c, edge, 13)
              }
            )
          )
        return (
          mid(23, '再检查原卷图①的瓶底') +
          g(
            179,
            129,
            p('M-16 -76V-46A49 49 0 1 0 16 -46V-76', glass, 2, clear) +
              p('M-46 -4A46 46 0 1 0 46 -4Z', 'none', 0, colors.water) +
              l(-46, -4, 46, -4, shade, 1.8) +
              g(0, 33, grains(10, graphite), 0, 0.87) +
              p('M-38 -20Q-52 -5 -39 16', white, 4) +
              panel(-85, 49, 170, 10, steel)
          ) +
          arrow(295, 154, 221, 168, brick) +
          t(295, 135, '缺少热源', brick) +
          note(225, '教材中的该制气反应需加热') +
          band(264, '仅有原图所示部件，反应条件不齐全', brick, warm)
        )
      },
      [
        [
          '逐图检查能否满足实验要求',
          '用酸式滴定管量取标准酸溶液，可用于滴定碱液。测量中和反应的反应热需要保温、搅拌和测温。接收乙酸乙酯时，导管末端高于液面可以防止倒吸。',
        ],
        [
          '把反应条件落实到装置上',
          '判断制气实验要同时看反应物和反应条件。图①中二氧化锰参与的制气反应按教材要求需要加热，原图只有支架和容器等，未提供热源。图示为瓶底局部。',
        ],
      ],
      287
    )
    examFigure(
      'C2025-安徽-3',
      '大米制糖、消毒、施肥和肥皂去污的化学依据',
      (i) => {
        if (!i)
          return (
            mid(23, '哪种解释不能说明对应的劳动原理？') +
            cases(
              [
                [riceBowl(), '大米制糖', '淀粉水解'],
                [chlorineBleach(), '消毒', '溶液呈碱性'],
                [wheat(), '小麦施肥', '合成蛋白质'],
                [soap(), '洗涤油污', '亲水与疏水'],
              ],
              42,
              95
            )
          )
        if (i === 1)
          return (
            mid(23, '用肥皂去污说明如何检验因果关系') +
            dot(175, 126, 41, '#e0a847') +
            dot(161, 115, 12, honey) +
            rep(10, (j) => surfactant(...xy(175, 126, 57, j * 36), j * 36 + 90, 0.82)) +
            label(177, 133, '油滴', ink) +
            t(61, 75, '亲水基', blue, 14) +
            arrow(81, 82, 118, 107, blue) +
            t(302, 178, '疏水基', edge) +
            arrow(278, 163, 218, 150, edge) +
            band(231, '疏水基朝向油滴，亲水基朝向水')
          )
        return (
          mid(23, '次氯酸钠消毒时，发生了什么作用？') +
          chlorineBleach(84, 114, 1.23) +
          t(84, 181, 'NaClO 溶液', ink) +
          pad(251, 68, '水解使溶液呈碱性', 164) +
          pad(251, 123, '有效氯有氧化性', 164, pine) +
          arrow(251, 139, 251, 168, teal) +
          pad(251, 192, '消毒作用', 129, pine) +
          band(237, '仅用碱性解释消毒，因果关系不成立', brick, warm)
        )
      },
      [
        [
          '从用途追到具体的作用方式',
          '肥皂中的高级脂肪酸根有亲水基和疏水基，有助于使油污分散在水中。大米中的淀粉可水解生成麦芽糖。小麦合成蛋白质需要氮元素。这三项都有相应的化学依据。',
        ],
        [
          '区分物质的不同性质',
          '次氯酸钠溶液显碱性，这是水解造成的。用于消毒时主要利用有效氯的氧化性。说出溶液的一种性质，并不一定就解释了它的用途。',
        ],
      ],
      260
    )
  }

  function clBalanceCurve(answer = false) {
    // Redraw the selected pH 4–9 interval using the approximate plateau
    // and crossover from the paper. Only the marked points are readouts.
    const x = (v) => 52 + 54 * (v - 4),
      y = (a) => 71 + 13 * (-4 - a)
    const data = Array.from({ length: 81 }, (_, j) => {
      const ph = 4 + j / 16,
        h = -4.5 - Math.log10(1 + 10 ** (ph - 7.5))
      return [ph, h, h + ph - 7.5, 2 * h - 2]
    })
    const lineFor = (j, c) => p(data.map((d, i) => `${i ? 'L' : 'M'}${x(d[0])} ${y(d[j])}`).join(''), c, 2.6)
    return (
      arrow(52, 214, 52, 59, edge) +
      arrow(52, 214, 337, 214, edge) +
      t(35, 45, 'lg c', edge, 13) +
      t(334, 257, 'pH', edge, 13) +
      each(
        [-4, -6, -8, -10, -12, -14],
        (a) => t(29, y(a) + 5, String(a).replace('-', '−'), edge, 13) + dash(53, y(a), 322, y(a), line, 1.15)
      ) +
      rep(6, (j) => l(x(j + 4), 214, x(j + 4), 219, edge, 1.4) + t(x(j + 4), 236, String(j + 4), edge, 13)) +
      lineFor(1, blue) +
      lineFor(2, pine) +
      t(115, 60, 'HClO', blue) +
      t(278, 60, 'ClO⁻', pine) +
      (answer
        ? lineFor(3, brick) +
          each([4, 9], (ph) => dot(x(ph), y(ph === 4 ? -11 : -14.027), 4, brick)) +
          t(136, 153, 'Cl₂O', brick) +
          t(100, 183, '约 −11', brick, 13) +
          t(274, 200, '约 −14', brick, 13)
        : t(141, 179, 'pH 4～9', edge) + t(141, 201, '节选两条曲线', edge, 13))
    )
  }
  function initialRateCurves() {
    // Qualitative traces only. The three paths are restricted to the
    // observed pH intervals. The highlighted section is a fixed pH.
    const x = (u) => 50 + (u - 2) * 42.5,
      y = (z) => 68 + 36 * (-5 - z)
    const rows = [
      [
        [2, -7.6],
        [4, -7.6],
        [6, -7.6],
        [7, -7.6],
      ],
      [
        [4, -7.6],
        [5, -7.1],
        [6, -6.3],
        [7, -5.4],
        [8, -5.3],
      ],
      [
        [2, -7.5],
        [3, -7.4],
        [4, -7.0],
        [5, -6.0],
        [6, -5.5],
      ],
    ]
    return (
      t(90, 47, 'lg v初始(ClO₂)', edge, 13) +
      arrow(50, 176, 325, 176, edge) +
      arrow(50, 176, 50, 56, edge) +
      t(333, 202, 'pH', edge, 13) +
      rep(7, (j) => l(x(j + 2), 176, x(j + 2), 181, edge, 1.4) + t(x(j + 2), 199, String(j + 2), edge, 13)) +
      each([-5, -6, -7, -8], (z) => t(29, y(z) + 4, z.toString().replace('-', '−'), edge, 13)) +
      dash(x(5), 64, x(5), 175, gray) +
      each(rows, (row, j) => {
        const c = [gray, pine, brick][j]
        return (
          p(row.map(([u, z], i) => `${i ? 'L' : 'M'}${x(u)} ${y(z)}`).join(''), c, 2.4) +
          each(row, ([u, z]) => dot(x(u), y(z), u === 5 ? 4.5 : 3, c))
        )
      }) +
      t(182, 75, '较多 Cl₂', brick, 13) +
      t(286, 131, '较少 Cl₂', pine, 13) +
      t(302, 167, '无 Cl₂', edge, 13) +
      note(237, '同一 pH 下沿虚线比较初始速率') +
      band(280, '同一 pH 下，Cl₂ 含量高，反应Ⅴ更快')
    )
  }
  {
    examFigure(
      'C2025-浙江（6月）-18',
      '氯水的平衡曲线与二氧化氯反应的速率',
      (i) => {
        if (!i)
          return (
            mid(23, '读出 HClO 和 ClO⁻ 随 pH 的变化') +
            clBalanceCurve() +
            note(284, '按原卷图 1 的变化趋势绘制')
          )
        if (i === 1)
          return (
            mid(23, '提高新制饱和氯水中的 HClO 浓度') +
            mid(67, 'Cl₂ + H₂O ⇌ H⁺ + Cl⁻ + HClO', ink, 16) +
            g(69, 137, saltSample()) +
            t(69, 184, 'CaCO₃', ink) +
            arrow(106, 136, 145, 136, edge) +
            pad(237, 141, '消耗 H⁺', 161, pine) +
            mid(224, '平衡正向移动，生成更多 HClO', pine, 15) +
            band(269, '足量强碱则会消耗 HClO，生成 ClO⁻', brick, warm)
          )
        if (i === 2)
          return (
            mid(23, '分清 Cl₂O 和 ClO₂，前者中氧在中央') +
            structure(
              110,
              96,
              [
                [-59, 40, 'Cl'],
                [0, 0, 'O'],
                [59, 40, 'Cl'],
              ],
              [
                [0, 1],
                [1, 2],
              ]
            ) +
            each([-1, 1], (d) => dot(110 + 16 * d, 69, 2.2, ink) + dot(110 + 23 * d, 75, 2.2, ink)) +
            t(262, 88, '氧上有两对孤电子', edge) +
            t(262, 129, 'Cl₂O 为 V 形', ink) +
            mid(186, '正一价氯与负一价氯的物质的量相等', edge) +
            mid(231, 'c(Cl⁻) = c(HClO) + c(ClO⁻) + 2c(Cl₂O)', ink, 15) +
            band(277, '每个 Cl₂O 分子含有两个 +1 价氯原子')
          )
        if (i === 3)
          return (
            mid(23, '用平衡常数把 HClO 曲线转为 Cl₂O 曲线') +
            clBalanceCurve(true) +
            band(282, 'lg c(Cl₂O) = 2 lg c(HClO) − 2')
          )
        return mid(21, '比较 Cl₂ 含量不同的三组速率趋势') + initialRateCurves()
      },
      [
        [
          '平衡移动和目标物质的浓度',
          '碳酸钙消耗氢离子，使氯气与水反应的平衡正向移动。加入氯化钠反而引入生成物氯离子。单纯稀释不能达到提高次氯酸浓度的目的，足量强碱还会继续消耗次氯酸。',
        ],
        [
          '用结构和价态清点每一种氯',
          raw`在 $\ce{Cl2O}$ 中，氧有两对成键电子和两对孤电子，分子呈 V 形。反应Ⅰ同时生成等量的 $\ce{Cl^-}$ 和 $\ce{HClO}$。反应Ⅱ、Ⅲ只重新分配正一价的氯。$\ce{Cl2O}$ 浓度前须乘以 2。`,
        ],
        [
          '在原曲线上逐点取值换算',
          raw`pH 从 4 升到 9，次氯酸是次氯酸根的主要来源。由 $K=\frac{c(\ce{Cl2O})}{c^2(\ce{HClO})}=10^{-2.0}$，纵坐标变成原来的两倍再减 2。左端约为 $-11$，右端接近 $-14$，中间先平缓后下降。`,
        ],
        [
          '固定一个变量再比较',
          raw`图 2 中，固定 pH，氯气含量越高，初始速率越大。固定氯气含量，含氯气组随 pH 升高而加快，无氯气组基本不变。氯气含量增大或 pH 升高可增加 $\ce{ClO^-}$ 浓度，故主要加快反应Ⅴ。图中仅示意各组趋势。`,
        ],
      ],
      303
    )
  }

  const indigoFiber = ['#162c47', '#1c327c', '#30499d', '#536bb7', '#6389ce', '#c1d6ff']
  function cottonPlug(x = 0, y = 0, reacted = false, k = 1) {
    return g(
      x,
      y,
      rep(10, (j) =>
        ball(...xy(0, 0, j % 2 ? 12 : 16, j * 36), 10 + (j % 3), reacted ? indigoFiber : pearl)
      ) + ball(0, 0, 12, reacted ? indigoFiber : pearl),
      0,
      k
    )
  }
  function dyedTube(x, y, color, k = 1) {
    return g(x, y, tube(0, 34, color, 68, 27, 0.71), 0, k)
  }
  {
    examFigure(
      'C2025-贵州-8',
      '气体性质检验中的试剂选择、淀粉碘化钾棉花与气流',
      (i) => {
        if (!i)
          return (
            mid(23, '对照原卷判断装置与试剂是否合适') +
            cases(
              [
                [grains(13, graphite), 'MnO₂', '制气'],
                [g(0, 0, washFlask(0, 69, 'water', null), 0, 0.44), '水', '洗气'],
                [cottonPlug(), '淀粉 KI', '检验氧化性'],
                [vessel(0, 25, 56, 50, 0.68), 'NaOH 溶液', '吸收尾气'],
              ],
              38,
              89
            ) +
            note(250, '制气与收集还需分别检查条件和进气方向')
          )
        if (i === 1)
          return (
            mid(23, '为什么不能只看装置中有无碱液？') +
            each(
              [
                ['原卷进气口', '短管'],
                ['收集所需', '长管'],
              ],
              ([s, v], j) => {
                const x = 93 + j * 174
                return (
                  g(x, 134, j ? gasJar() : '<g transform="scale(-1 1)">' + gasJar() + '</g>', 0, 1.13) +
                  arrow(x - 10, 92, x - 10, j ? 155 : 105, j ? pine : brick, 2, 5) +
                  arrow(x - 75, 73, x - 48, 73, j ? pine : brick) +
                  t(x, 48, s, edge) +
                  t(x, 205, v, j ? pine : brick)
                )
              }
            ) +
            band(251, '原图进气管过短，不利于收集氯气', brick, warm)
          )
        return (
          mid(23, '观察浸有淀粉 KI 溶液的棉花') +
          cottonPlug(74, 93, false, 1.14) +
          cottonPlug(285, 93, true, 1.14) +
          arrow(123, 93, 233, 93, edge) +
          t(177, 73, '出现蓝色', pine) +
          mid(163, 'Cl₂ + 2I⁻ → 2Cl⁻ + I₂', ink, 17) +
          note(205, '碘离子失去电子，生成的碘使淀粉显蓝') +
          band(249, '氯气得到电子，体现氧化性')
        )
      },
      [
        [
          '收集与尾气吸收是两个要求',
          '原卷最后一组装置虽有尾气吸收液，收集瓶却从短管进气，不利于收集比空气重的氯气。另要留意制气装置中是否有热源，洗气时直接用水也会使氯气损失较多。',
        ],
        [
          '把颜色现象与得失电子联系起来',
          '在题设实验中，浸有淀粉碘化钾溶液的棉花变蓝，表明有碘生成。碘离子被氧化，氯气在反应中得到电子，表现出氧化性。',
        ],
      ],
      275
    )
    examFigure(
      'C2026-北京-11',
      '通入氯气后两组溶液的红色出现与消失',
      (i) => {
        if (!i)
          return (
            mid(23, '两组溶液都先变红，随后红色褪去') +
            each(
              [
                ['紫色石蕊', 'litmus', 'water'],
                ['FeCl₂ 和少量 KSCN', 'ferrous', '#f6efc2'],
              ],
              ([s, b, c], j) => {
                const y = 101 + j * 110
                return (
                  t(89, y + 5, s, edge, 13) +
                  dyedTube(179, y, b, 0.86) +
                  arrow(198, y, 222, y, edge) +
                  dyedTube(244, y, j ? '#af312c' : 'red', 0.86) +
                  arrow(266, y, 285, y, edge) +
                  dyedTube(310, y, c, 0.86)
                )
              }
            ) +
            note(273, '只比较红色变化，最终底色按示意绘制')
          )
        if (i === 1)
          return (
            mid(23, '石蕊先发生酸碱平衡移动') +
            mid(66, 'HIn（红）⇌ H⁺ + In⁻（蓝）', ink, 16) +
            arrow(236, 100, 121, 100, brick) +
            t(180, 131, 'H⁺ 增多，平衡左移', brick) +
            dyedTube(79, 192, 'red', 0.86) +
            arrow(115, 192, 234, 192, edge) +
            t(177, 175, '色素被氧化', edge) +
            dyedTube(279, 192, 'water', 0.86) +
            band(266, '色素被破坏后，加碱也不能恢复紫色')
          )
        if (i === 2)
          return (
            mid(23, '亚铁盐的显色需要 Fe³⁺ 和 SCN⁻ 共存') +
            redoxPath(23, 78, 'Fe²⁺', 'Fe³⁺', '被氧化') +
            dyedTube(86, 166, '#ac2c2b', 1.03) +
            t(86, 230, '显红色', edge) +
            arrow(122, 163, 238, 163, edge) +
            t(179, 143, 'SCN⁻ 被氧化', edge, 13) +
            dyedTube(279, 166, '#f6efc2', 1.03) +
            t(279, 230, '红色褪去', edge) +
            note(275, '红色消失并不表示 Fe³⁺ 消失')
          )
        return (
          mid(23, '恢复显色，关键是补回缺少的微粒') +
          pad(180, 70, 'Fe³⁺ 仍在溶液中', 171) +
          arrow(180, 86, 180, 138, edge) +
          t(260, 117, '补入 SCN⁻', pine) +
          dyedTube(180, 190, '#ac2c2b', 0.96) +
          band(262, '排除残余氧化剂的影响后，红色可再现')
        )
      },
      [
        [
          '石蕊的红色能否恢复',
          '氯气和水反应使溶液酸性增强，石蕊的平衡向红色酸式形态一侧移动。随后指示剂被氧化破坏，褪色不再是单纯的酸碱平衡移动，加入碱液不能恢复紫色。',
        ],
        [
          '判断铁盐溶液中哪种微粒被消耗',
          raw`氯气把 $\ce{Fe^2+}$ 氧化为 $\ce{Fe^3+}$，三价铁离子与硫氰酸根形成红色配合物。随后 $\ce{SCN^-}$ 可被氧化，红色因而褪去。`,
        ],
        [
          '对照两次褪色的本质',
          '石蕊是色素被破坏，铁盐体系则仍有三价铁离子。在排除剩余氧化剂的干扰后，补入足量硫氰酸根可以重新显红色。因此“溶液不再出现红色”这一判断不成立。',
        ],
      ],
      296
    )
  }

  function variedCategories(focus = false) {
    const x = (j) => 83 + 74 * j,
      y = (z) => 188 - 27 * z
    const xs = ['单质', '氧化物', '酸', '盐'],
      ys = [-1, 0, 2, 4, 5]
    const pts = [
      [0, 0, 'a'],
      [1, 2, 'b'],
      [1, 4, 'c'],
      [2, 5, 'd'],
      [3, 4, 'e'],
      [2, -1, 'f'],
    ]
    return (
      each(xs, (s, j) => dash(x(j), 45, x(j), 224, line) + t(x(j), 255, s, edge)) +
      each(
        ys,
        (z) =>
          dash(49, y(z), 335, y(z), line) + t(29, y(z) + 5, z > 0 ? '+' + z : z === 0 ? '0' : '−1', edge, 14)
      ) +
      arrow(49, 228, 49, 35, edge) +
      arrow(49, 228, 342, 228, edge) +
      (focus ? l(x(2), 41, x(2), 219, brick, 2) + l(54, y(-1), x(2), y(-1), brick, 2) : '') +
      each(pts, ([j, z, s]) =>
        pad(
          x(j),
          y(z) + 5,
          focus && s === 'f' ? 'HCl' : s,
          focus && s === 'f' ? 56 : 34,
          focus && s === 'f' ? brick : ink
        )
      )
    )
  }
  function chlorineDioxide(x, y, k = 1) {
    return g(
      x,
      y,
      each([31, 149], (a) => ball(...xy(0, 0, 26, a), 12, 'rose')) + ball(0, 0, 14, 'jade'),
      0,
      k
    )
  }
  function cylinderReading(x = 0, y = 0, k = 1, tilted = false) {
    return g(
      x,
      y,
      p('M-18 -52V47H18V-52H-21', glass, 2, clear) +
        f('M-16 -8Q0 0 16 -8V44H-16Z', colors.water) +
        p('M-16 -8Q0 0 16 -8', teal, 2) +
        r(-13, -47, 3, 87, white) +
        rep(19, (j) => r(j % 5 ? 9 : 4, -44 + j * 4.6, j % 5 ? 7 : 12, 1.3, glass)) +
        panel(-26, 45, 52, 9, steel) +
        (tilted
          ? dash(-91, -4, 0, -4, pine) +
            p('M-126 -4Q-112 -20 -97 -4Q-112 12 -126 -4Z', ink, 1.8, white) +
            dot(-109, -4, 5, ink)
          : ''),
      0,
      k
    )
  }
  function chilledBath(x = 0, y = 0, k = 1) {
    return g(
      x,
      y,
      vessel(0, 60, 144, 93, 0.78, '#b3e1ef', '', false) +
        each(
          [
            [-53, -1, 7],
            [-41, 27, -12],
            [-1, 44, 32],
            [53, 2, -27],
            [52, 31, 24],
          ],
          ([a, b, c]) => g(a, b, panel(-8, -8, 16, 16, pearl), c)
        ) +
        p('M-28 -62V4A28 28 0 0 0 28 4V-62', glass, 24) +
        p('M-28 -62V4A28 28 0 0 0 28 4V-62', clear, 20) +
        p('M-28 -19V4A28 28 0 0 0 28 4V-19', '#8bbabe', 18) +
        p('M-28 -17V4A28 28 0 0 0 28 4V-17', colors.water, 17) +
        each([-1, 1], (d) => panel(28 * d - 13, -74, 26, 9, 'sand')) +
        openDuct('M-66 -91H-28V0M28 -47V-91H67', 7),
      0,
      k
    )
  }
  {
    examFigure(
      'C2026-广东-13',
      '含碳、氮或氯的物质的类别和化合价关系',
      (i) => {
        if (!i)
          return (
            mid(23, '横向看物质类别，纵向看相应元素的化合价') +
            variedCategories() +
            note(290, '每个点可对应一种或多种物质')
          )
        if (i === 1)
          return (
            mid(23, '有“可”字的判断，试找一组符合条件的例子') +
            each(
              [
                [54, 76, 'a', 'N₂'],
                [176, 76, 'b', 'NO'],
                [300, 76, 'c', 'NO₂'],
                [300, 156, 'd', 'HNO₃'],
              ],
              ([x, y, a, b]) => pad(x, y, a + '  ' + b, 85)
            ) +
            arrow(102, 71, 127, 71, edge) +
            arrow(226, 71, 251, 71, edge) +
            arrow(300, 93, 300, 128, edge) +
            arrow(245, 150, 183, 94, edge) +
            t(98, 137, '一种可行的转化', edge, 13) +
            mid(215, 'e 可取 CaCO₃，c 则为 CO₂', ink, 15) +
            band(265, '能举出一例，就能说明这种可能性')
          )
        if (i === 2)
          return (
            mid(23, 'f 是酸，相应元素的化合价为 −1') +
            variedCategories(true) +
            note(290, '本题常见物质中，f 对应盐酸 HCl')
          )
        return (
          mid(23, '判断“均可”时，逐个核对用途') +
          each(
            [
              [halogenGas(), 'a', 'Cl₂'],
              [chlorineDioxide(0, 0), 'c', 'ClO₂'],
              [hclModel(0, 0), 'f', 'HCl'],
            ],
            ([icon, a, s], j) => {
              const x = 72 + j * 108
              return t(x, 65, a, edge) + g(x, 120, icon) + t(x, 177, s, ink, 16)
            }
          ) +
          mid(217, 'Cl₂、ClO₂ 可用于自来水消毒', pine, 15) +
          band(268, 'HCl 与 HClO 不同，f 不符合该用途', brick, warm)
        )
      },
      [
        [
          '用两套物质验证不同的可能性',
          raw`氮气的三键含一个 $\sigma$ 键和两个 $\pi$ 键。以氮元素为例，在相应条件下可以实现 $\ce{N2 -> NO -> NO2 -> HNO3 -> NO}$ 的转化。另取碳酸钙为 e，受热可分解产生 c 所代表的二氧化碳。不同选项不必用同一组物质。`,
        ],
        [
          '由两个坐标共同确定 f',
          '先在“酸”这一列锁定 d、f，再按化合价筛选。常见的酸中，符合图中 −1 价的是盐酸中的氯元素。',
        ],
        [
          '检查是否每一项都能成立',
          '氯气和二氧化氯均可用于自来水消毒。氯气消毒与生成次氯酸有关。盐酸和次氯酸的化学式及性质不同，不能把盐酸当成次氯酸。',
        ],
      ],
      311
    )
    examFigure(
      'C2026-广西-3',
      '次氯酸钠实验中的量取、制气、控温与贮存',
      (i) => {
        if (!i)
          return (
            mid(23, '逐项核对原卷中的实验操作') +
            cases(
              [
                [cylinderReading(0, 0, 0.56), '稀盐酸', '量取体积'],
                [grains(14, graphite), '制气', '反应条件'],
                [chilledBath(0, 4, 0.43), '吸收', '温度控制'],
                [bottle(), '试剂瓶', '贮存溶液'],
              ],
              42,
              94
            )
          )
        if (i === 1)
          return (
            mid(23, '量筒读数要平视凹液面最低处') +
            cylinderReading(229, 104, 0.97, true) +
            t(128, 81, '视线水平', pine) +
            mid(193, '俯视会使读数偏大', brick, 15) +
            note(225, '原图中制气缺少所需热源') +
            note(254, '液体试剂宜用细口瓶，次氯酸钠还应避光保存')
          )
        return (
          mid(23, '检查冰水浴的作用') +
          chilledBath(129, 142, 1) +
          snowflake(275, 96, 28, blue) +
          t(275, 156, '冰水浴', edge, 15) +
          t(275, 189, '抑制升温', pine) +
          band(246, '温度较低时有利于得到次氯酸盐')
        )
      },
      [
        [
          '排除不规范的操作',
          '量取稀盐酸应平视凹液面最低处。图中视线由上向下，不符合要求。制气装置缺少所需的加热条件。液体试剂通常用细口瓶贮存。次氯酸钠溶液还要避光，并选用合适的瓶塞。',
        ],
        [
          '从温度判断目标产物',
          '氯气与冷的稀碱反应可生成氯化物和次氯酸盐。温度升高容易发生其他反应，冰水浴有利于控制温度，符合题中目的。',
        ],
      ],
      279
    )
  }

  function niPlating(x = 0, y = 0, k = 1) {
    return g(
      x,
      y,
      p('M-41 -21V-52H41V-21', edge, 3) +
        panel(-22, -65, 44, 25, graphite) +
        l(-17, -53, -7, -53, white, 2.5) +
        l(-12, -58, -12, -48, white, 2.5) +
        l(8, -53, 17, -53, white, 2.5) +
        vessel(0, 48, 129, 75, 0.75, '#a2dbac', '', false) +
        panel(-48, -37, 14, 71, zinc) +
        panel(34, -37, 14, 71, copper) +
        r(34, -5, 3, 39, steel[2]) +
        r(45, -5, 3, 39, steel[2]) +
        r(34, 31, 13, 3, steel[2]),
      0,
      k
    )
  }
  {
    examFigure(
      'C2026-河南-4',
      '漂白粉有效成分的两组转化与共同元素',
      (i) => {
        if (!i)
          return (
            mid(23, 'X 是漂白粉的有效成分') +
            pad(180, 65, 'X', 63) +
            arrow(140, 67, 84, 115, edge) +
            arrow(218, 67, 276, 115, edge) +
            t(64, 87, '浓盐酸', edge, 13) +
            t(298, 88, 'CO₂、H₂O', edge, 13) +
            pad(84, 148, 'U 和 V', 115) +
            pad(274, 148, 'Y 和 Z', 115) +
            t(84, 190, '含有相同元素', edge) +
            t(274, 190, 'Y 是难溶固体', edge) +
            tintedJar(73, 239, chlorineTint) +
            t(217, 243, 'V 是黄绿色气体', ink, 15)
          )
        if (i === 1)
          return (
            mid(23, '由颜色和溶解性确定两个突破口') +
            pad(180, 66, 'X  Ca(ClO)₂', 147) +
            arrow(142, 86, 89, 119, edge) +
            arrow(218, 86, 269, 119, edge) +
            t(86, 154, 'V  Cl₂', pine, 15) +
            t(274, 154, 'Y  CaCO₃', pine, 15) +
            t(86, 190, 'U  CaCl₂', ink, 15) +
            t(274, 190, 'Z  HClO', ink, 15) +
            band(244, 'U 与 V 的共同元素是氯')
          )
        return (
          mid(23, 'Y 与盐酸反应会得到 X 吗？') +
          marbleRock(74, 98, 1.19) +
          t(74, 166, 'CaCO₃', ink) +
          arrow(122, 98, 210, 98, edge) +
          t(166, 78, '盐酸', edge) +
          pad(278, 69, 'CaCl₂', 105, pine) +
          pad(278, 107, 'CO₂↑', 105) +
          pad(278, 145, 'H₂O', 105) +
          mid(210, '盐酸和氯化钙中 Cl 均为 −1 价', edge) +
          band(253, '未得到次氯酸钙，X 中 Cl 为 +1 价', brick, warm)
        )
      },
      [
        [
          '先用特征定位物质',
          '漂白粉的有效成分是次氯酸钙。由黄绿色气体可知 V 为氯气，与 V 含有相同元素的 U 为氯化钙。由另一条路线可知，难溶固体 Y 为碳酸钙，Z 为次氯酸。',
        ],
        [
          '把推断出的物质代回原图',
          raw`碳酸钙和盐酸反应生成氯化钙、二氧化碳和水。盐酸中的氯仍为 $-1$ 价，不会转变成次氯酸钙中 $+1$ 价的氯。故 Y 与盐酸不能直接反应生成 X。`,
        ],
      ],
      287
    )
    examFigure(
      'C2026-黑吉辽蒙-4',
      '收集、尾气处理、乙炔制备、混合气除杂和镀镍',
      (i) => {
        if (!i)
          return (
            mid(23, '哪一方案与预期目的不符？') +
            cases(
              [
                [gasJar(0, 5, false, 0.76), '收集 Cl₂', '尾气处理'],
                [grains(13, graphite), '乙炔', '原料与反应'],
                [g(0, 0, washFlask(0, 69, 'water', null), 0, 0.44), 'CO₂ 除杂', '少量 SO₂'],
                [niPlating(0, 5, 0.49), '铜件镀镍', '电极连接'],
              ],
              42,
              96
            )
          )
        if (i === 1)
          return (
            mid(23, '先核对铜件所接的电源极性') +
            niPlating(180, 129, 1.12) +
            t(58, 108, '镍片', edge) +
            t(58, 142, '接正极', edge) +
            t(306, 108, '铜件', edge) +
            t(306, 142, '接负极', pine) +
            label(180, 160, 'NiSO₄', ink) +
            mid(221, '阴极上 Ni²⁺ + 2e⁻ → Ni', ink, 16) +
            note(257, '除杂图中饱和 NaHCO₃ 溶液可用于除去 SO₂')
          )
        return (
          mid(23, '收集方向和尾气吸收要分别核对') +
          bottleIntake(83, 117, false, 1.08) +
          openDuct('M124 59L217 60', 8) +
          arrow(148, 45, 191, 45, edge) +
          tailCup(258, 116, 1.15) +
          t(83, 194, '长进短出', pine) +
          t(258, 194, '饱和 CaCl₂ 溶液', brick) +
          note(228, '收集方向合理，但氯化钙不能充分吸收氯气') +
          band(266, '应选能有效吸收氯气的碱液', brick, warm)
        )
      },
      [
        [
          '先核对电极和洗涤液',
          '镀镍时，铜制镀件作阴极，镍离子在其表面得到电子。另一个除杂实验中，二氧化硫可与碳酸氢钠反应，饱和碳酸氢钠溶液能用于除去二氧化碳中的少量二氧化硫。',
        ],
        [
          '查漏掉的尾气处理要求',
          '氯气密度大，图中采用向上排空气法收集是合理的。饱和氯化钙溶液却不能充分吸收氯气，处理尾气需要能有效吸收氯气的试剂，如氢氧化钠溶液。',
        ],
      ],
      291
    )
  }
})()
