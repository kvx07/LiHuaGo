'use strict'
// 器皿按原美术系统构造。球棍模型上的字母与颜色同时标示元素，图例和箭头仅表示题中所问的过程。
const duetChem = (() => {
  const {
    ink,
    edge,
    white,
    ivory,
    teal,
    ice,
    sun,
    brick,
    orange,
    p,
    r,
    t,
    g,
    f,
    label,
    rep,
    bead,
    crisp,
    pixels,
    panel,
    strip,
    ray,
    arrow,
    bond,
    droplet,
    tube,
    chip,
    pal,
  } = duetInk
  const whiteSalt = ['#4c686f', '#91b0b8', '#bad0d2', '#dde8e3', '#f3faf6', '#ffffff']
  // 只压暗有白色字样的面板，保留原图元的边框、高光和阴影。
  const darkSlate = pal('slate').map((color, i) => (i === 2 ? '#426572' : color))
  function pipette(x, y, c = 'water', k = 1, turn = 0) {
    return g(
      x,
      y,
      panel(-7, -52, 14, 21, 'clay') +
        panel(-5, -33, 10, 19, 'slate') +
        r(-3, -30, 6, 15, '#e5f6fa') +
        r(-2.8, -24, 5.6, 10, inkLab.wash(c)) +
        p('M-4 -14L-1.6 -8H1.6L4 -14', edge, 1.7, ice) +
        droplet(0, 2, c, 0.82),
      turn,
      k
    )
  }
  function powder(x, y, w = 44, c = whiteSalt) {
    const a = pal(c)
    return g(
      x,
      y,
      pixels((q) => {
        for (let i = 0; i < w; i += 2) {
          const h = Math.max(2, 2 * Math.round(7 - 12 * Math.abs(i / w - 0.5) + ((i * 17) % 7) / 3))
          q(a[1], i - w / 2, -h, 2, h)
          q(a[3 + (i % 3)], i - w / 2, -h + 2, 2, Math.max(1, h - 3))
        }
      })
    )
  }
  function heat(x, y, k = 1) {
    return g(
      x,
      y,
      crisp(
        f('M-12 0v-6h2v-7h3v-7h3v-5h2v-7h4v7h3v6h3v7h3v5h2v7Z', orange) +
          f('M-8 0v-6h3v-6h3v-7h3v4h3v5h2v5h2v5Z', sun) +
          r(-3, -6, 5, 6, ice)
      ) + panel(-15, 0, 30, 7, 'slate'),
      0,
      k
    )
  }
  function weigh(x, y, text, content = '', k = 1) {
    return g(
      x,
      y,
      strip(-41, -29, 82, 9) +
        panel(-51, -20, 102, 28, 'slate') +
        r(-44, -15, 70, 18, '#173d44') +
        t(-9, -1, text, '#c7ffe4', 14) +
        bead(38, -6, 6, 'jade') +
        content,
      0,
      k
    )
  }
  const port = (d) => p(d, '#305865', 7.2) + p(d, '#adced0', 4.6) + p(d, '#f5faf5', 2)
  const atom = (x, y, el, z = 13, c) =>
    bead(
      x,
      y,
      z,
      c ||
        {
          O: 'clay',
          N: 'azure',
          C: 'slate',
          S: 'ochre',
          H: whiteSalt,
          Cl: 'jade',
          Br: 'sand',
          I: 'iris',
          F: 'jade',
          P: 'rose',
        }[el] ||
        'slate'
    ) + (el ? label(x, y + Math.min(5, z * 0.37), el, ink, Math.max(12.5, Math.min(16, z + 1))) : '')
  // 节点由元素、位置与显示半径定义，键仅在显式给出的原子对之间绘制。
  function balls(nodes, edges, show = true) {
    return (
      edges
        .map(([a, b, n, c]) => bond(nodes[a][0], nodes[a][1], nodes[b][0], nodes[b][1], n, c || edge, 5, 2.6))
        .join('') +
      nodes
        .map(([x, y, e, z, c]) => (show ? atom(x, y, e, z, c) : bead(x, y, z || 12, c || 'slate')))
        .join('')
    )
  }
  const bottle = (x, y, name, c = 'water', k = 1) =>
    g(
      x,
      y,
      panel(-12, -78, 24, 13, 'slate') +
        p('M-9 -65V-57L-24 -48V-4L-20 0H20L24 -4V-48L9 -57V-65Z', edge, 2, '#eefafa') +
        r(-22, -42, 44, 38, inkLab.wash(c)) +
        r(-20, -45, 3, 34, white) +
        r(17, -41, 3, 35, '#bcd6d5') +
        chip(-25, -36, 50, 25, ivory) +
        label(0, -19, name, edge, 13),
      0,
      k
    )
  function cloudy(x, y, w, h, c = white) {
    return rep(Math.ceil((w * h) / 51), (i) =>
      r(x + ((17 * i + 3 * i * i) % (w - 3)), y + ((29 * i + 7 * i * i) % (h - 3)), i % 2 ? 2 : 3, 2, c)
    )
  }
  const ion = (x, y, text, c = teal, z = 16) => label(x, y + 5, text, c, z)
  const react = (x, y, u, msg = '', c = teal) =>
    ray(x, y, u, y, c) + (msg ? label((x + u) / 2, y - 10, msg, c, 14) : '')
  const equilibrium = (x, y, u, c = teal) =>
    arrow(x, y - 3, u, y - 3, c, 1.9, 7) + arrow(u, y + 3, x, y + 3, c, 1.9, 7)
  function gridSalt(x, y, n, m, a = 22, c = 'iris', d = 'jade', size = 8) {
    return rep(n * m, (i) =>
      bead(
        x + (i % n) * a,
        y + Math.floor(i / n) * a,
        ((i % n) + Math.floor(i / n)) % 2 ? size : size * 0.77,
        ((i % n) + Math.floor(i / n)) % 2 ? c : d
      )
    )
  }
  const dropTest = (x, y, liquid = 'water', drop = 'water', inside = '', w = 42, h = 69) =>
    tube(x, y, liquid, h, w, 0.62, inside) + pipette(x, y - h - 12, drop, 0.82)
  const focusBox = (x, y, w, h, c = brick) => p(`M${x} ${y}h${w}v${h}h${-w}Z`, c, 1.8, 'none', '5 3')
  const stem = (x, y, name, c = ink) => label(x, y, name, c, 16)
  return {
    ...duetInk,
    darkSlate,
    pipette,
    powder,
    heat,
    weigh,
    port,
    atom,
    balls,
    bottle,
    cloudy,
    ion,
    react,
    gridSalt,
    dropTest,
    equilibrium,
    focusBox,
    stem,
    whiteSalt,
  }
})()
;(() => {
  const {
    ink,
    edge,
    gray,
    light,
    ivory,
    white,
    teal,
    mint,
    ice,
    blue,
    sea,
    brick,
    orange,
    sun,
    plum,
    pal,
    rep,
    p,
    l,
    g,
    f,
    crisp,
    tint,
    r,
    dot,
    t,
    label,
    chip,
    dash,
    arrow,
    curve,
    xy,
    panel,
    shelf,
    split,
    link,
    galv,
    lamp,
    vessel,
    tube,
    conical,
    volumetric,
    bubbles,
    sediment,
    droplet,
    bench,
    strip,
    polygon,
    skeleton,
    bond,
    shells,
    scene,
    duet,
    bead,
    mark,
    span,
    rise,
    start,
    end,
    ray,
    ringAt,
    point,
    cross,
    pipette,
    powder,
    heat,
    weigh,
    port,
    atom,
    balls,
    bottle,
    cloudy,
    ion,
    react,
    gridSalt,
    dropTest,
    equilibrium,
    focusBox,
    whiteSalt,
  } = duetChem

  duet(
    'C01-1',
    '雾中的光和受热的竹材',
    '把观察到的现象和检测出的物质分开记录。两次观察分别提供了什么证据？',
    scene(
      '从光束侧面观察由小水滴组成的雾，雾中出现一条亮路。',
      '观察者的视线与光束方向不同。注意能使眼睛看到这条亮路的光。',
      '沿途的小水滴使一部分光偏离原方向。到达眼睛的光来自不同水滴。',
      '亮路能证明光发生了散射。仅凭光路不能说明有新物质生成。',
      (s) =>
        r(0, 0, 360, 174, '#163949') +
        tint(0.22, f('M46 65L348 47V104L46 82Z', '#baf9de')) +
        rep(58, (i) => {
          const x = 55 + ((i * 107) % 290),
            y = 16 + ((i * 47) % 105)
          // 给最后一层的散射光标记留出净空，切换时保持雾滴不动。
          if (x > 236 && x < 298 && y > 103) return ''
          return dot(x, y, (i % 3) + 1, i % 4 ? '#548795' : '#80c3bc')
        }) +
        panel(8, 58, 38, 29, 'slate') +
        panel(39, 54, 12, 37, 'ochre') +
        r(50, 66, 291, 13, '#f8da74') +
        r(49, 70, 292, 4, '#fffbd8') +
        rep(3, (i) => bead(113 + 67 * i, 72, 5, 'azure')) +
        p('M156 146Q180 123 204 146Q180 169 156 146Z', ice, 2, ivory) +
        dot(180, 145, 8, blue) +
        dot(180, 144, 4, ink) +
        dot(177, 141, 2, white) +
        (s
          ? arrow(69, 40, 138, 40, sun, 2, 8) + t(105, 29, '入射方向', sun) + t(245, 151, '侧面观察', ice)
          : '') +
        (s > 1 ? rep(3, (i) => ray(113 + 67 * i, 80, 178 + i * 2, 133, mint)) : '') +
        (s === 3 ? t(267, 123, '散射光', mint, 16) + arrow(235, 117, 219, 101, mint, 1.6, 6) : '')
    ),
    scene(
      '隔绝空气加热竹材，检测产物里有小分子气体和焦油。',
      '分别记录原料成分和产物成分。仅对比颜色或尺寸够用吗？',
      '把气体和焦油与加热前的原料比对，两者在原料中都没有检出。',
      '出现原来不存在的物质，是判定化学变化的证据。',
      (s) =>
        rep(3, (i) =>
          g(
            39 + i * 16,
            96 - (i % 2) * 9,
            panel(-6, -43, 12, 47, 'jade') + rep(3, (j) => r(-7, -37 + j * 16, 14, 3, '#609354')),
            i * 4 - 10
          )
        ) +
        label(55, 126, '竹材', teal) +
        react(86, 78, 157, '隔绝空气') +
        heat(124, 117, 0.82) +
        conical(205, 125, '#79523c', 1.05) +
        panel(192, 41, 26, 13, 'sand') +
        vessel(306, 123, 58, 63, 0.43, 'water', bubbles(37, 51, 6), false) +
        port('M206 56V27H295V112') +
        bench(126, 206, 147) +
        label(207, 155, '焦油', brick) +
        label(303, 155, '气体', blue) +
        (s ? focusBox(20, 31, 70, 76, teal) + label(51, 23, '加热前', edge) : '') +
        (s > 1
          ? p('M256 54L218 96M267 54L299 84', brick, 1.6, 'none', '4 3') + label(263, 50, '原料中无', brick)
          : '') +
        (s === 3 ? mark(204, 109, 19) + mark(306, 89, 22) : '')
    )
  )
  duet(
    'C01-2',
    '两种酸与碳酸盐固体',
    '圈出两幅图里未溶的固体。滴入的两种酸在水中主要以什么形式存在？',
    scene(
      '把食醋滴到含碳酸钙的水垢上。',
      '沿着水垢与液体接触的表面看，分别确认碳酸钙的状态和酸的种类。',
      '难溶固体与弱电解质都保留化学式。每个碳酸根需要两个质子。',
      '反应物写 CaCO₃ + 2CH₃COOH。产物中的可溶乙酸钙要写成离子。',
      (s) =>
        vessel(
          78,
          133,
          111,
          72,
          0.56,
          'water',
          sediment(4, 69, 103, 17, '#f7f5e9') + bubbles(43, 51, 5) + bubbles(64, 56, 5)
        ) +
        bench(133, 136, 10) +
        pipette(78, 48, 'acid', 0.78) +
        label(185, 28, '食醋', teal, 15) +
        dash(95, 37, 160, 25) +
        label(79, 164, '水垢', edge) +
        (s
          ? start(165, 67, s > 1 ? '弱酸保留分子' : 'CH₃COOH 溶液', teal) +
            start(165, 111, s > 1 ? '固体保留化学式' : 'CaCO₃ 固体', edge) +
            dash(118, 120, 159, 107) +
            dash(89, 52, 159, 63)
          : '') +
        (s > 1 ? focusBox(155, 48, 115, 26, teal) + focusBox(155, 92, 132, 26, edge) : '') +
        (s === 3
          ? p('M276 61H313V127M293 105H313', brick, 1.6) +
            ray(313, 115, 313, 134, brick) +
            label(248, 153, 'CaCO₃ + 2CH₃COOH', brick, 16)
          : '')
    ),
    scene(
      '向含有碳酸银沉淀的试管中加入足量稀硝酸。',
      '管底是难溶的碳酸银。滴入的硝酸在水中主要以哪种形式存在？',
      '硝酸完全电离，硝酸根在两侧相同。碳酸银沉淀保留化学式。',
      '反应物写 Ag₂CO₃ + 2H⁺，生成 2Ag⁺、CO₂ 和 H₂O。两侧总电荷都是 +2。',
      (s) =>
        dropTest(
          65,
          150,
          'water',
          'acid',
          sediment(-14, -6, 28, 13, '#f5db95', '#bc9746') + bubbles(2, -26, 4),
          53,
          81
        ) +
        start(103, 35, '稀 HNO₃', teal, 16) +
        dash(83, 47, 100, 34) +
        start(101, 145, 'Ag₂CO₃', edge, 15) +
        (s === 1
          ? dash(89, 96, 184, 71, teal) +
            start(192, 76, '酸在水中的形态？', teal, 15) +
            focusBox(98, 124, 70, 31, gray)
          : '') +
        (s > 1
          ? ion(174, 75, 'H⁺', brick, 17) +
            ion(279, 75, 'NO₃⁻', blue, 17) +
            dash(86, 95, 156, 79) +
            dash(194, 75, 245, 75)
          : '') +
        (s > 1 ? focusBox(247, 60, 64, 31, gray) + label(277, 111, '两侧相同', gray) : '') +
        (s === 3 ? ray(174, 95, 174, 136, brick) + label(262, 148, 'Ag₂CO₃ + 2H⁺', brick, 16) : '')
    )
  )

  duet(
    'C01-3',
    '卤离子进入两种不同的溶液',
    '在每组反应物里找出可能交换电子的两种微粒。它们得失电子的能力如何比较？',
    scene(
      '常温下，向氯化钠溶液滴入少量溴水。',
      '比较溴单质与氯离子。若发生置换，产物须包含氯单质。',
      '同族向下，卤素单质的氧化性减弱。氯气在溴的上方。',
      '自发置换的方向是 Cl₂ 氧化 Br⁻。Br₂ 不能把 Cl⁻ 大量氧化成 Cl₂。',
      (s) =>
        pipette(63, 53, '#e89846', 0.87) +
        vessel(64, 133, 82, 64, 0.64, 'water') +
        bench(134, 102, 13) +
        start(91, 34, '溴水', brick, 15) +
        label(65, 161, 'NaCl 溶液', teal) +
        (s
          ? balls(
              [
                [184, 38, 'Br', 15],
                [224, 38, 'Br', 15],
              ],
              [[0, 1]]
            ) +
            ion(206, 112, 'Cl⁻', teal, 18) +
            dash(105, 108, 188, 111)
          : '') +
        (s > 1
          ? ray(267, 122, 267, 31, edge) +
            label(304, 51, 'Cl₂', teal, 17) +
            label(304, 111, 'Br₂', brick, 17) +
            label(300, 22, '氧化性', edge)
          : '') +
        (s === 3 ? cross(206, 77, 8) + label(217, 153, '不能大量置换', brick) : '')
    ),
    scene(
      '向含三价铁离子的溶液中加入碘化钾溶液。',
      '先写出混合前两份溶液中的离子。哪些元素的化合价可能改变？',
      '一个碘离子可交出一个电子。两个碘离子生成一个碘分子，两份 Fe³⁺ 各得一个电子。',
      '2Fe³⁺ + 2I⁻ → 2Fe²⁺ + I₂。没有出现沉淀也可能发生氧化还原。',
      (s) =>
        s < 2
          ? dropTest(87, 146, 'ferric', 'water', '', 52, 78) +
            start(128, 40, 'KI 溶液', edge) +
            start(128, 126, '含 Fe³⁺', brick) +
            (s
              ? ion(265, 43, 'K⁺', gray, 16) +
                ion(307, 43, 'I⁻', plum, 18) +
                ion(285, 126, 'Fe³⁺', brick, 18) +
                focusBox(242, 23, 90, 40, plum) +
                focusBox(254, 105, 62, 40, brick)
              : '')
          : rep(2, (i) => {
              const y = 45 + 75 * i
              return (
                ion(38, y, 'I⁻', plum, 18) +
                ray(63, y, 129, y, plum) +
                bead(94, y, 5, 'azure') +
                label(94, y - 14, 'e⁻', blue, 15) +
                ion(159, y, 'Fe³⁺', brick, 17) +
                (s === 3 ? ion(316, y, 'Fe²⁺', teal, 17) : '')
              )
            }) +
            (s === 3
              ? react(190, 81, 222) +
                balls(
                  [
                    [253, 62, 'I', 15],
                    [253, 100, 'I', 15],
                  ],
                  [[0, 1]]
                ) +
                label(253, 142, 'I₂', plum, 17)
              : label(262, 86, '各得 1 e⁻', teal, 16))
    )
  )
  const sulfur = (x, y) =>
    balls(
      [
        [x, y, 'S', 15],
        [x - 32, y + 19, 'O', 13],
        [x + 32, y + 19, 'O', 13],
      ],
      [
        [0, 1, 2],
        [0, 2, 2],
      ]
    )
  duet(
    'C01-4',
    '同一份二氧化硫遇到不同反应物',
    '沿两条反应路线追踪同一个硫原子。反应前后它分别与哪些元素结合？',
    scene(
      '一氧化碳和二氧化硫反应，得到二氧化碳和单质硫。',
      '以 1 mol SO₂ 为基准。对照反应前后硫和碳各自的化合价。',
      '一个硫从 +4 降到 0，要得到四个电子。一个碳从 +2 升到 +4，给出两个电子。',
      '把两个 CO 的电子合起来才够，一摩尔 SO₂ 要消耗两摩尔 CO。',
      (s) =>
        sulfur(66, 37) +
        balls(
          [
            [50, 119, 'C', 14],
            [85, 119, 'O', 13],
          ],
          [[0, 1, 3]]
        ) +
        react(125, 50, 217) +
        react(125, 119, 217) +
        atom(271, 49, 'S', 15) +
        balls(
          [
            [232, 119, 'O', 13],
            [271, 119, 'C', 14],
            [310, 119, 'O', 13],
          ],
          [
            [0, 1, 2],
            [1, 2, 2],
          ]
        ) +
        (s
          ? ringAt(66, 37, 18, teal) +
            ringAt(271, 49, 18, teal) +
            ringAt(50, 119, 17, brick) +
            ringAt(271, 119, 17, brick) +
            label(67, 86, '1 mol SO₂', edge) +
            label(67, 155, 'CO', edge) +
            label(271, 86, '单质硫', edge) +
            label(271, 155, 'CO₂', edge)
          : '') +
        (s > 1
          ? label(169, 36, '+4 → 0', teal, 16) +
            label(169, 105, '+2 → +4', brick, 16) +
            rep(4, (i) => bead(146 + i * 15, 65, 5, 'azure')) +
            rep(2, (i) => bead(161 + i * 15, 134, 5, 'azure')) +
            label(125, 69, 'e⁻', blue, 13) +
            label(125, 138, 'e⁻', blue, 13)
          : '') +
        (s === 3
          ? bead(146, 134, 5, 'azure') + bead(191, 134, 5, 'azure') + label(169, 160, 'CO × 2', brick, 15)
          : '')
    ),
    scene(
      '酸性高锰酸钾吸收二氧化硫，产物有硫酸根与二价锰离子。',
      '分别圈出硫和锰的初、末状态。题目按 1 mol SO₂ 计。',
      '硫从 +4 升到 +6，锰从 +7 降到 +2。蓝点表示一个硫原子失去或一个锰原子得到的电子。',
      '每摩尔 SO₂ 失去 2 mol 电子。要让得失相等，SO₂ 与 MnO₄⁻ 的反应量之比为 5∶2。',
      (s) =>
        conical(62, 140, s === 3 ? '#faedf1' : 'perm', 1.06, bubbles(-6, -9, 4)) +
        port('M12 38H60V122') +
        label(42, 23, 'SO₂', edge, 16) +
        label(66, 162, '酸性溶液', plum) +
        ion(151, 45, 'SO₂', edge, 17) +
        ion(299, 45, 'SO₄²⁻', blue, 17) +
        react(178, 45, 259) +
        ion(151, 117, 'MnO₄⁻', plum, 16) +
        ion(299, 117, 'Mn²⁺', plum, 16) +
        react(190, 117, 262, '', plum) +
        (s ? focusBox(124, 25, 53, 40, teal) + focusBox(264, 25, 70, 40, teal) : '') +
        (s > 1
          ? label(220, 29, '+4 → +6', brick) +
            label(222, 102, '+7 → +2', teal) +
            rep(2, (i) => bead(211 + 16 * i, 55, 4.3, 'azure')) +
            rep(5, (i) => bead(199 + 13 * i, 128, 4.3, 'azure'))
          : '') +
        (s === 3 ? label(216, 77, '失去 2 e⁻', brick, 15) + label(225, 153, '5 × 2 = 2 × 5', edge) : '')
    )
  )
  duet(
    'C02-1',
    '两种钠盐的溶液和无水固体',
    '按试管逐一核对原料。加入碱溶液和直接加热固体，分别要观察什么现象？',
    scene(
      '分别取碳酸钠与碳酸氢钠溶液，准备加入同一种碱。',
      '加入足量氢氧化钡，两管都能得到 Ba²⁺ 和 OH⁻。',
      '右管的 HCO₃⁻ 先与 OH⁻ 反应生成 CO₃²⁻。此时两管都含有碳酸根。',
      'Ba²⁺ 与 CO₃²⁻ 结合，两个试管都出现白色 BaCO₃ 沉淀。',
      (s) =>
        rep(2, (i) => {
          const x = 60 + 240 * i
          return (
            (s ? pipette(x, 53, 'water', 0.82) : '') +
            tube(
              x,
              139,
              'water',
              74,
              45,
              0.62,
              s === 3 ? sediment(-15, -6, 30, 16, '#f9faf2', '#aac0bf') + cloudy(-16, -39, 32, 23) : ''
            ) +
            label(x, 161, i ? 'NaHCO₃' : 'Na₂CO₃', edge, 15)
          )
        }) +
        label(180, 28, 'Ba(OH)₂', teal, 17) +
        (s ? rep(2, (i) => dash(80 + i * 199, 44, 137 + i * 86, 24)) : label(180, 94, '两份溶液', edge, 16)) +
        (s ? label(180, 62, 'Ba²⁺ 和 OH⁻', blue, 16) : '') +
        (s > 1
          ? ray(275, 95, 242, 95, teal) +
            label(180, 91, 'HCO₃⁻ + OH⁻', teal) +
            label(180, 118, '→ CO₃²⁻ + H₂O', teal)
          : '') +
        (s === 3 ? label(180, 147, '均有 BaCO₃ ↓', brick, 15) : '')
    ),
    scene(
      '无水碳酸钠和碳酸氢钠分别受热，比较固体的热稳定性。',
      '两份固体在相同条件下加热，检验产生的气体能否使澄清石灰水变浑浊。',
      '在这里的加热条件下，碳酸氢钠分解。碳酸钠保持稳定。',
      '2NaHCO₃ 分解成 Na₂CO₃、CO₂ 和 H₂O。右侧产生的 CO₂ 能使石灰水变浑浊。',
      (s) =>
        rep(2, (i) => {
          const x = 80 + i * 195
          return (
            p(`M${x - 41} 87q7 22 41 22t41 -22Z`, edge, 2.2, '#d6e5e4') +
            powder(x, 88, 50) +
            (s ? heat(x, 144, 0.89) : '') +
            label(x, 165, i ? 'NaHCO₃' : 'Na₂CO₃', edge, 15) +
            (s ? label(x, 23, '相同温度', brick) : '')
          )
        }) +
        split(177, 15, 140) +
        (s > 1
          ? label(81, 60, '稳定', teal) + rep(2, (i) => ray(260 + i * 28, 68, 260 + i * 28, 34, blue))
          : '') +
        (s === 3
          ? vessel(201, 119, 37, 53, 0.66, '#c8dadb', cloudy(5, 21, 28, 28)) +
            p('M250 35H201V60', blue, 1.6, 'none', '4 3') +
            label(232, 51, 'CO₂', blue) +
            label(318, 51, 'H₂O', brick) +
            label(318, 126, 'Na₂CO₃', edge, 13) +
            dash(288, 114, 282, 107, gray)
          : '')
    )
  )

  duet(
    'C02-2',
    '水溶液和潮湿空气中的次氯酸盐',
    '把次氯酸根所在的环境圈起来。两种情境中有哪些微粒或物质可能和它反应？',
    scene(
      '次氯酸钠溶于水，所得溶液呈碱性。',
      '只考虑电离和水解。先分开 Na⁺ 与 ClO⁻，再观察水分子。',
      'ClO⁻ 从水分子接受一个质子，生成 HClO，原来的水分子留下 OH⁻。',
      'ClO⁻ + H₂O ⇌ HClO + OH⁻。水解使溶液中 OH⁻ 浓度增大。',
      (s) =>
        vessel(58, 135, 86, 84, 0.68, 'water') +
        bench(136, 108, 6) +
        label(57, 98, 'NaClO', edge, 15) +
        balls(
          [
            [249, 66, 'O', 15],
            [224, 86, 'H', 11],
            [274, 86, 'H', 11],
          ],
          [
            [0, 1],
            [0, 2],
          ]
        ) +
        (s ? ion(56, 120, 'Na⁺', blue, 13) + ion(154, 86, 'ClO⁻', teal, 18) + dash(100, 97, 131, 88) : '') +
        (s > 1 ? mark(224, 86, 14) + ray(207, 86, 180, 86, brick) + label(189, 64, 'H⁺', brick, 16) : '') +
        (s === 3
          ? label(153, 141, 'HClO', teal, 16) +
            label(264, 141, 'OH⁻', brick, 17) +
            ray(153, 104, 153, 122) +
            ray(264, 102, 264, 122, brick)
          : '')
    ),
    scene(
      '漂白粉置于潮湿空气中。关注其中的 Ca(ClO)₂ 与适量二氧化碳、水的反应。',
      '题目已给出一种产物是 CaCO₃。标出钙离子和两个次氯酸根。',
      'CO₂ 和水提供的碳酸组分与钙生成沉淀，两个次氯酸根各接受一个质子。',
      '每个 ClO⁻ 生成一个 HClO。检查氯的化合价，反应前后均为 +1。',
      (s) =>
        p('M13 104Q22 131 69 131T125 104Z', edge, 2, ice) +
        powder(69, 105, 79) +
        label(69, 152, 'Ca(ClO)₂', edge, 16) +
        droplet(46, 42, 'water', 1.45) +
        ray(46, 57, 46, 79, blue) +
        label(93, 39, 'CO₂', teal, 16) +
        ray(93, 51, 93, 77) +
        react(130, 103, 169) +
        label(s ? 302 : 222, 136, 'CaCO₃ ↓', edge, 16) +
        (s
          ? rep(2, (i) => focusBox(169 + i * 92, 30, 60, 31, teal) + ion(199 + 92 * i, 45, 'ClO⁻')) +
            ion(194, 131, 'Ca²⁺', blue, 15) +
            react(219, 131, 259, '', blue)
          : '') +
        (s > 1
          ? rep(2, (i) => {
              const x = 199 + i * 92
              return label(x, 22, 'H⁺', brick) + ray(x, 63, x, 78, brick)
            })
          : '') +
        (s === 3
          ? rep(
              2,
              (i) =>
                l(175 + 92 * i, 101, 222 + 92 * i, 101, brick, 2.2) +
                label(199 + 92 * i, 94, 'HClO', brick, 16)
            )
          : '')
    )
  )
  duet(
    'C02-3',
    '最简式单元和分子里的粒子',
    '看清计数对象是氮原子还是质子。图中的一份最简式和一个分子各含多少个？',
    scene(
      '两种物质混合后总质量为 13.5 g，最简式都是 CHN。',
      '把一份最简式单元中的三种原子分开计数，图中圆球不表示连接顺序。',
      '一摩尔 CHN 单元的质量为 (12 + 1 + 14) g。每份单元含一个氮原子。',
      '13.5 ÷ 27 = 0.50。最简式单元的物质的量也是氮原子的物质的量，均为 0.50 mol。',
      (s) =>
        weigh(74, 122, '13.5 g', powder(0, -29, 66)) +
        bench(131, 136, 6) +
        label(72, 45, '两种物质', edge) +
        (s
          ? ['C', 'H', 'N']
              .map(
                (el, i) =>
                  atom(169 + 68 * i, 70, el, 17) +
                  (s > 1 ? label(169 + 68 * i, 112, ['12', '1', '14'][i], edge, 16) : '')
              )
              .join('') + span(167, 307, 31, '一份 CHN', teal, -9)
          : label(245, 81, '最简式 CHN', teal, 17)) +
        (s > 1 ? mark(305, 70, 22) : '') +
        (s === 3
          ? p('M152 115v6h170v-6M237 121v10', teal, 1.9) + label(238, 150, '13.5 / 27 = 0.50 mol', brick, 15)
          : '')
    ),
    scene(
      '标准状况下有 2.24 L 甲烷。右侧显示一个甲烷分子的空间投影。',
      '气体摩尔体积取 22.4 L/mol。先分清分子数、原子数和质子数。',
      '一个碳核有 6 个质子，四个氢核各有 1 个。一个分子共有 10 个质子。',
      '2.24 / 22.4 = 0.10 mol 甲烷。质子总量为 0.10 × 10 mol = 1.0 mol。',
      (s) => {
        const H = [
          [250, 27],
          [202, 90],
          [286, 112],
          [273, 56],
        ]
        return (
          panel(23, 34, 99, 99, 'slate') +
          r(28, 39, 89, 89, ice) +
          panel(24, 24, 97, 14, 'slate') +
          label(72, 77, 'CH₄', edge, 17) +
          label(72, 102, '2.24 L', teal, 16) +
          (s
            ? rep(10, (i) => l(28, 43 + i * 9, 28 + (i % 5 ? 6 : 12), 43 + i * 9, edge, 1.4)) +
              dash(72, 133, 72, 141, edge) +
              label(75, 156, '22.4 L/mol', edge)
            : '') +
          p('M250 79L250 27M250 79L202 90', edge, 2.2) +
          f('M250 79L281 117L292 107Z', gray) +
          rep(6, (i) =>
            l(
              254 + i * 3 - 1 - i * 0.6,
              75 - i * 3 - 1 - i * 0.6,
              254 + i * 3 + 1 + i * 0.6,
              75 - i * 3 + 1 + i * 0.6,
              edge,
              1.6
            )
          ) +
          H.map(([x, y]) => atom(x, y, 'H', 11)).join('') +
          atom(250, 79, 'C', 14) +
          (s > 1
            ? H.map(([x, y]) => ringAt(x, y, 13, blue)).join('') +
              ringAt(250, 79, 16, brick) +
              label(193, 38, 'C 核 6', brick) +
              label(310, 33, 'H 核 1', blue)
            : '') +
          (s === 3
            ? rep(10, (i) => bead(176 + i * 14 + (i >= 6 ? 12 : 0), 136, 5, i < 6 ? 'clay' : 'azure')) +
              label(250, 162, '0.10 × 10 = 1.0 mol', brick, 15)
            : '')
        )
      }
    )
  )
  // 比较氧原子个数时只画分子构型，不给一氧化氮、四氧化二氮强加单一的局域键级。
  function oxides(s, mixed) {
    const left = mixed
      ? [
          [80, 46, 'N'],
          [47, 63, 'O'],
          [113, 63, 'O'],
        ]
      : [
          [60, 59, 'N'],
          [101, 59, 'O'],
        ]
    const right = mixed
      ? [
          [237, 55, 'N'],
          [275, 55, 'N'],
          [213, 27, 'O'],
          [213, 83, 'O'],
          [299, 27, 'O'],
          [299, 83, 'O'],
        ]
      : [
          [219, 59, 'N'],
          [257, 59, 'N'],
          [295, 59, 'O'],
        ]
    return (
      balls(
        left,
        mixed
          ? [
              [0, 1],
              [0, 2],
            ]
          : [[0, 1]]
      ) +
      balls(
        right,
        mixed
          ? [
              [0, 1],
              [0, 2],
              [0, 3],
              [1, 4],
              [1, 5],
            ]
          : [
              [0, 1],
              [1, 2],
            ]
      ) +
      label(80, 107, mixed ? 'NO₂' : 'NO', edge, 16) +
      label(255, 107, mixed ? 'N₂O₄' : 'N₂O', edge, 16) +
      (s
        ? span(
            75,
            255,
            123,
            s === 3 ? (mixed ? 'n(O) = (0.40 + 2x) mol' : 'n(O) = 0.20 mol') : '分子合计 0.20 mol',
            s === 3 ? brick : edge,
            28
          )
        : '') +
      (s > 1
        ? [...left, ...right]
            .filter((a) => a[2] === 'O')
            .map(([x, y]) => mark(x, y, 16))
            .join('')
        : '')
    )
  }
  duet(
    'C02-4',
    '两组氮氧化物的混合比例',
    '在每个分子里逐个圈出氧原子。保持分子总数不变，换掉一个分子会怎样？',
    scene(
      '隔绝空气混合 NO 与 N₂O。图中连线只表示原子相连，不表示键级。',
      '两种分子合计 0.20 mol，混合比例未知。逐个分子数氧。',
      '两个分子各含一个氧原子。若 NO 有 x mol，则 N₂O 有 (0.20 − x) mol。',
      '氧原子合计为 [x + (0.20 − x)] mol，未知比例消去，结果为 0.20 mol。',
      (s) => oxides(s, false)
    ),
    scene(
      '气态 NO₂ 与 N₂O₄ 混合。图中只标连接关系，不表示键级。',
      '两种分子合计 0.20 mol，设其中 N₂O₄ 是 x mol。',
      'NO₂ 每个分子含 2 个氧，N₂O₄ 含 4 个。两部分要分别乘系数。',
      '2(0.20 − x) + 4x = 0.40 + 2x。氧原子的物质的量随组成改变，不能唯一确定。',
      (s) => oxides(s, true)
    )
  )
  duet(
    'C02-5',
    '容量瓶的规格与瓶壁上的水',
    '把所需体积对应到容量瓶的刻线。瓶里原有的水，在最后读数时算在哪一部分？',
    scene(
      '称取无水碳酸钠，配制指定浓度的溶液。容量瓶的刻线给出溶液总体积。',
      '已知质量 1.0600 g、摩尔质量 106 g/mol 和目标浓度 0.0500 mol/L。',
      '先用质量除以摩尔质量，得到溶质 0.01000 mol。再用 V = n/c。',
      '0.01000 ÷ 0.0500 = 0.200 L，应选择 200 mL 容量瓶。',
      (s) =>
        weigh(70, 111, '1.0600 g', powder(0, -29, 50)) +
        label(71, 44, 'Na₂CO₃', edge, 16) +
        volumetric(297, 135, 'water', 1.06) +
        bench(136, 105, 243) +
        (s
          ? dash(241, 48, 283, 48, brick) +
            ringAt(297, 48, 16, brick) +
            dash(142, 28, 240, 48, teal) +
            label(82, 155, '106 g/mol', edge) +
            label(202, 24, '0.0500 mol/L', teal, 15)
          : '') +
        (s > 1 ? label(194, 72, '0.01000 mol', teal, 15) + react(141, 105, 241, 'V = n/c') : '') +
        (s === 3
          ? l(288, 48, 306, 48, brick, 2.4) +
            dash(297, 65, 297, 136, brick, 1.6) +
            label(294, 163, '200 mL', brick, 16)
          : '')
    ),
    scene(
      '容量瓶洗净后，内壁仍有几滴蒸馏水。',
      '溶质全部转移，恢复室温后再加水到刻线。比较最终液面而非补加水量。',
      '左瓶的残留水计入最终体积。放大图中，弯月面最低点恰在刻线上。',
      '溶质 n 没有损失，最终 V 由刻线固定，因此 c = n/V 不变。',
      (s) =>
        volumetric(66, 140, '#f1fcfb', 1, 27, false) +
        droplet(49, 116, 'water', 0.7) +
        droplet(76, 110, 'water', 0.62) +
        label(66, 164, '瓶壁有水', blue) +
        (s ? react(111, 87, 163, '定容') + volumetric(206, 140) + dash(187, 58, 242, 58, brick) : '') +
        (s > 1
          ? dash(219, 58, 264, 28) +
            dash(219, 58, 264, 90) +
            r(271, 24, 50, 68, ice) +
            f('M271 24H321V43Q296 73 271 43Z', '#f8fbf5') +
            p('M271 43Q296 73 321 43', teal, 2) +
            p('M271 24V92M321 24V92', edge, 2.4) +
            l(259, 58, 334, 58, brick, 1.7) +
            point(296, 58, brick, 3)
          : '') +
        (s === 3
          ? mark(296, 58, 10, brick) +
            l(206, 101, 248, 129, teal, 1.6) +
            label(285, 129, 'n、V 不变', teal, 15) +
            label(286, 155, 'c 不变', brick, 16)
          : '')
    )
  )

  duet(
    'C03-1',
    '溴化钠中的杂质与两种铁盐',
    '先写出铁的价态，再看铁周围连着什么。试剂能接触到哪一种含铁微粒？',
    scene(
      '检验溴化钠溶液中是否混有 Fe²⁺，其他金属离子的干扰已经排除。',
      '样品中一定有 Br⁻。先分清要检验的杂质和原来就有的离子。',
      '用铁氰化钾检验 Fe²⁺。加银盐还会检出本来就存在的 Br⁻，不能据此判断。',
      '加入 K₃[Fe(CN)₆] 后出现蓝色沉淀，才是这里检出 Fe²⁺ 的直接证据。',
      (s) =>
        bottle(52, 126, 'NaBr') +
        bench(128, 92, 5) +
        react(91, 85, 142) +
        tube(
          173,
          135,
          'water',
          82,
          43,
          0.59,
          s === 3 ? sediment(-14, -7, 28, 16, '#1559a0', '#113d7a') + cloudy(-16, -39, 32, 24, '#26549b') : ''
        ) +
        (s
          ? dash(196, 109, 219, 109, teal) +
            focusBox(7, 138, 83, 26, blue) +
            label(49, 155, '含 Br⁻', blue) +
            label(260, 115, '待检 Fe²⁺', teal, 16)
          : label(224, 91, '取样', edge)) +
        (s > 1
          ? pipette(173, 42, '#f2c554', 0.68) +
            start(202, 37, 'K₃[Fe(CN)₆]', edge, 16) +
            label(274, 77, '排除 Br⁻ 干扰', gray)
          : '') +
        (s === 3 ? label(257, 149, '蓝色沉淀', blue, 16) + dash(190, 125, 215, 143, blue) : '')
    ),
    scene(
      '把 KSCN 溶液分别滴入硫酸铁溶液和铁氰化钾溶液。',
      '两份样品中铁均为 +3 价。注意化学式中的方括号。',
      '左管可以提供游离 Fe³⁺，右管的铁处在稳定的铁氰根内部。',
      '只有硫酸铁溶液会立即出现 Fe³⁺ 与 SCN⁻ 形成的红色。',
      (s) =>
        dropTest(66, 130, s === 3 ? '#bd3a30' : 'ferric', 'water', '', 46, 68) +
        dropTest(289, 130, '#edbe4d', 'water', '', 46, 68) +
        label(66, 157, 'Fe₂(SO₄)₃', edge, 15) +
        label(289, 157, 'K₃[Fe(CN)₆]', edge, 15) +
        label(180, 27, 'KSCN', teal, 16) +
        dash(86, 40, 144, 24) +
        dash(271, 40, 216, 24) +
        (s
          ? rep(2, (i) => dash(89 + i * 170, 69, 128 + i * 101, 54, teal)) +
            label(179, 59, '铁均为 +3 价', edge)
          : '') +
        (s > 1
          ? ion(126, 94, 'Fe³⁺', brick, 16) +
            ion(212, 94, '[Fe(CN)₆]³⁻', plum, 15) +
            focusBox(166, 76, 92, 36, plum)
          : '') +
        (s === 3 ? label(130, 132, '显红色', brick) + label(221, 132, '不显红色', edge) : '')
    )
  )
  function skate(x, y, k = 1) {
    return g(
      x,
      y,
      crisp(
        f('M-36 -80H9V-49H18V-44H25V-38H38V-33H54V-29H61V-22H66V-12H-38V-31H-34Z', ink) +
          f('M-32 -76H5V-45H13V-39H21V-34H33V-29H47V-25H56V-20H61V-16H-32Z', '#49767a') +
          f('M-26 -71H0V-43H6V-38H13V-33H22V-29H30V-25H-26Z', '#709c9b') +
          r(-32, -79, 39, 6, '#b0ddcf') +
          r(-38, -18, 102, 4, '#d58738') +
          rep(4, (i) => r(-6 + i * 6, -54 + i * 6, 12, 3, ivory)) +
          rep(2, (i) => r(-23 + i * 60, -13, 8, 12, edge)) +
          r(-43, -2, 108, 7, ink) +
          r(-42, 0, 105, 3, '#99c6cc') +
          r(64, -9, 6, 10, ink) +
          r(65, -10, 4, 8, light) +
          r(-39, 1, 43, 1, white)
      ),
      0,
      k
    )
  }
  duet(
    'C03-2',
    '不锈钢成分与冰刀的选材依据',
    '把材料的成分、硬度和受热时的表现分栏。两题各给了哪一栏的证据？',
    scene(
      '一块不锈钢材料以铁为主，还含有铬、镍等元素。',
      '截取一小块材料来观察，球的颜色标示不同成分，数量不代表实际配比。',
      '除铁之外还有其他元素，而且材料整体仍具有金属特性。',
      '成分和整体性质同时符合合金的定义，因此不锈钢属于合金。',
      (s) =>
        rep(3, (i) => strip(14 + i * 13, 98 - i * 17, 101, 21, 'slate')) +
        rep(3, (i) => r(43 + i * 13, 102 - i * 17, 48, 2, white)) +
        label(78, 147, '不锈钢', edge, 16) +
        dash(113, 66, 170, 21) +
        dash(112, 102, 170, 125) +
        rep(20, (i) =>
          bead(
            187 + (i % 5) * 32,
            30 + Math.floor(i / 5) * 29,
            13,
            i === 5 || i === 17 ? 'ochre' : i === 8 ? 'jade' : 'slate'
          )
        ) +
        (s
          ? ['Fe', 'Cr', 'Ni']
              .map(
                (e, i) =>
                  bead(168 + 62 * i, 145, 7, ['slate', 'ochre', 'jade'][i]) +
                  start(179 + 62 * i, 150, e, edge, 14)
              )
              .join('')
          : '') +
        (s > 1 ? focusBox(13, 59, 130, 66, teal) + label(78, 25, '金属特性', teal, 15) : '') +
        (s === 3 ? mark(187, 59, 16) + mark(283, 59, 16) + label(81, 52, '合金', brick, 16) : '')
    ),
    scene(
      '冰刀刃用的钢材比纯铁更硬。图中放大的是刃口。',
      '题目只比较了硬度。还需判断能否据此比较两种材料的熔点。',
      '硬度看抵抗局部变形的能力，熔点要观察发生熔化时的温度。',
      '两种性质需要分别测量。已知合金钢较硬，熔点高低仍不能确定。',
      (s) =>
        r(10, 124, 143, 14, ice) +
        rep(7, (i) => l(18 + i * 17, 136, 28 + i * 17, 127, white, 1.6)) +
        skate(59, 118, 1.13) +
        dash(119, 123, 182, 89) +
        dash(122, 118, 186, 22) +
        strip(179, 70, 141, 23, 'slate') +
        (s
          ? p('M230 19H270V34L250 70L230 34Z', edge, 2, '#9cb8c2') +
            ray(210, 20, 210, 59, brick) +
            label(249, 118, '硬度更高', teal, 15)
          : label(250, 56, '刃口', edge)) +
        (s > 1 ? heat(175, 150, 0.8) + label(250, 151, s === 3 ? '熔点未知' : '熔点另测', brick, 15) : '') +
        (s === 3 ? cross(315, 144, 7, brick) : '')
    )
  )
  duet(
    'C04-1',
    '改变质量数和改变电荷',
    '把质子、中子和核外电子分成三列。换原子核与形成离子时，哪几列需要重算？',
    scene(
      '观察两个中性氢原子，质量数分别为 2 和 3。',
      '两者的原子序数都是 1，核外总电荷与核电荷抵消。',
      '用质量数减质子数求中子数。两核各有一个质子，分别配有一个和两个中子。',
      '电子数与质子数都相同。两者相差一个中子，属于氢的不同核素。',
      (s) =>
        rep(2, (i) => {
          const x = 87 + 186 * i
          return (
            label(x, 23, i ? '³H' : '²H', edge, 18) +
            ringAt(x, 86, 44, light) +
            (s
              ? bead(x + 44, 86, 6, 'azure') +
                label(x, 146, s === 3 ? (i ? '2 个中子' : '1 个中子') : 'Z = 1', s === 3 ? brick : teal, 15)
              : '') +
            (s > 1
              ? bead(x - 9, 86 + i * 5, 9, 'clay') +
                bead(x + 9, 86 + i * 5, 9, 'slate') +
                (i ? bead(x, 76, 9, 'slate') + (s === 3 ? mark(x, 76, 12, brick) : '') : '')
              : bead(x, 86, 13, 'ochre'))
          )
        }) +
        (s > 1
          ? bead(159, 53, 6, 'clay') +
            start(171, 58, '质子', brick, 14) +
            bead(159, 102, 6, 'slate') +
            start(171, 107, '中子', edge, 14)
          : split(180))
    ),
    scene(
      '一个氧 18 原子变为带两个单位负电荷的氧离子。',
      '质量数保持 18，原子序数为 8，比对成离子前后的电荷。',
      '原子核没有变，核内中子数为 18 − 8。负电荷来自新得到的两个电子。',
      '氧离子有 10 个中子、10 个电子。电子层排布为 2、8。',
      (s) =>
        label(78, 25, '¹⁸O', edge, 18) +
        label(278, 25, '¹⁸O²⁻', teal, 18) +
        (s ? shells(78, 86, 8, [2, 6], 45) : ringAt(78, 86, 45, light) + bead(78, 86, 14, 'slate')) +
        react(142, 86, 215, s > 1 ? '得 2 e⁻' : '') +
        (s > 1
          ? shells(278, 86, 8, [2, 8], 45, 'azure')
          : ringAt(278, 86, 45, light) + bead(278, 86, 14, 'slate')) +
        (s ? label(79, 155, 'A = 18，Z = 8', edge) : '') +
        (s === 3
          ? rep(2, (i) => ringAt(...xy(278, 86, 45, 22.5 + 180 * i), 7.6, brick)) +
            label(265, 155, '中子 10　电子 10', brick, 15)
          : '')
    )
  )
  function radius(s, ionPair) {
    return (
      rep(2, (i) => {
        const x = 80 + i * 200,
          pop = ionPair ? [2, 8] : [2, i ? 6 : 4],
          z = ionPair ? 11 + 2 * i : 6 + 2 * i
        return (
          label(x, 24, ionPair ? (i ? 'Al³⁺' : 'Na⁺') : i ? 'O' : 'C', edge, 18) +
          (s
            ? shells(x, 89, z, pop, s === 3 ? (i ? 35 : 50) : 44, i ? 'azure' : 'jade')
            : bead(x, 88, 15, 'slate') +
              ringAt(x, 88, 25, light) +
              ringAt(x, 88, 46, light) +
              (ionPair
                ? rep(i ? 3 : 1, (j) => {
                    const u = x + (j - i) * 16
                    return l(u - 5, 149, u + 5, 149, brick, 2) + l(u, 144, u, 154, brick, 2)
                  })
                : '')) +
          (s > 1 ? label(x, 159, '核电荷 +' + z, edge, 14) : '')
        )
      }) +
      (s ? label(180, 42, ionPair ? '均为 10 e⁻' : '同一周期', teal) : '') +
      (s > 1 ? react(137, 88, 224, '核电荷增大', blue) : '') +
      (s === 3 ? label(179, 128, ionPair ? 'Na⁺ > Al³⁺' : 'C > O', brick, 16) : '')
    )
  }
  duet(
    'C04-2',
    '同周期的原子与等电子离子',
    '给四个粒子补上核电荷数和核外电子数。同组里，哪些条件相同？',
    scene(
      '比较碳、氧两个第二周期原子。作答前的圆圈只标电子层数，不按半径绘制。',
      '新增电子进入同一电子层。数一数电子，再比较核电荷。',
      '同周期从碳到氧，核电荷增大，新增电子的屏蔽不能完全抵消增强的吸引。',
      '氧的电子云收缩得更多，碳原子半径较大。图中仅表示大小次序。',
      (s) => radius(s, false)
    ),
    scene(
      '比较 Na⁺ 和 Al³⁺。作答前的电子层示意不表示真实半径。',
      '两者都有 10 个电子，内层 2 个、外层 8 个。',
      '相同电子层结构下，比较对电子的吸引。铝核有 13 个质子，钠核只有 11 个。',
      '钠核吸引较弱，Na⁺ 半径较大。图中半径只表示相对大小。',
      (s) => radius(s, true)
    )
  )
  duet(
    'C04-3',
    '两种固体中的带电粒子',
    '在两种固体中各选一颗带电粒子。接通电源后，哪些粒子有条件离开原位？',
    scene(
      '常温下观察无缺陷的 NaF 晶体。大小不同的球表示交替排列的两种离子。',
      '晶体中的正、负离子只能在各自平衡位置附近振动。',
      '导电要求电荷能沿电场方向或其反方向持续迁移，局部振动无法完成跨位置输运。',
      '圈内离子受晶格束缚，无法沿图示晶行定向移动，晶体几乎不导电。熔化后有可自由迁移的离子。',
      (s) =>
        gridSalt(42, 34, 6, 4, 31, 'jade', 'iris', 13) +
        bead(246, 46, 10, 'iris') +
        start(265, 51, 'Na⁺', plum, 16) +
        bead(246, 87, 13, 'jade') +
        start(265, 92, 'F⁻', teal, 16) +
        (s
          ? mark(104, 96, 18) +
            arrow(94, 118, 114, 118, brick, 1.6, 6, '', true) +
            label(139, 160, '原位振动', brick)
          : '') +
        (s > 1 ? dash(130, 96, 228, 96, brick, 2) + cross(208, 96, 7) : '') +
        (s === 3
          ? rep(4, (i) => ringAt(73 + 31 * i, 65, 14, teal)) + label(275, 140, '难以导电', brick, 15)
          : '')
    ),
    scene(
      '特殊固态水中，含氧负离子构成固定骨架，氢离子可以穿过骨架。',
      '骨架不随外场移动。观察相邻位置之间有哪些空隙可供粒子通过。',
      '外电场向右，带正电的 H⁺ 可以沿电场方向迁移。',
      '负离子保持在骨架位置，移动的氢离子仍可传递电荷，形成电流。',
      (s) =>
        rep(
          3,
          (j) =>
            l(42, 50 + j * 45, 318, 50 + j * 45, light, 2.3) +
            rep(6, (i) => bead(42 + i * 55, 50 + j * 45, 13, 'clay'))
        ) +
        rep(4, (i) => bead(70 + 55 * i, i % 2 ? 117 : 73, 6, 'azure')) +
        (s
          ? bead(40, 19, 8, 'clay') +
            start(54, 24, '固定骨架', edge) +
            bead(161, 19, 6, 'azure') +
            start(175, 24, 'H⁺', blue)
          : '') +
        (s > 1
          ? react(239, 25, 331, '', brick) +
            label(226, 29, 'E', brick, 16) +
            ray(81, 73, 157, 73, blue) +
            ray(243, 117, 304, 117, blue)
          : '') +
        (s === 3 ? ray(190, 73, 285, 73, blue) + label(180, 164, 'H⁺ 迁移传递电荷', blue, 15) : '')
    )
  )

  duet(
    'C05-1',
    '两种溶液褪色后的证据',
    '两管溶液都褪了色。接着做的加热和离子检验，各补充了什么证据？',
    scene(
      '品红溶液通入二氧化硫后褪色，加热后重新变红。',
      '按时间顺序观察，尤其留意停止通气并加热后的颜色。',
      '品红与 SO₂ 作用形成不稳定的无色物质。受热时该物质分解。',
      '最初的红色重现，符合这种可逆的漂白过程。',
      (s) =>
        rep(3, (i) => {
          const x = 49 + 129 * i
          return (
            tube(x, 120, i === 1 ? 'water' : '#d63965', 83, 42, 0.61, i === 1 ? bubbles(3, -25, 4) : '') +
            label(x, 159, ['品红', '褪色', '复红'][i], i === 1 ? edge : brick, 15)
          )
        }) +
        react(77, 74, 150, 'SO₂') +
        react(206, 74, 277, '加热', brick) +
        heat(307, 140, 0.59) +
        (s ? mark(307, 95, 27) : '') +
        (s > 1
          ? dash(178, 29, 178, 71, gray) + mark(178, 87, 14, teal) + label(177, 24, '不稳定的无色物质', edge)
          : '') +
        (s === 3
          ? p('M281 113Q173 148 83 113', teal, 2.1) +
            arrow(97, 118, 79, 112, teal, 2, 7) +
            label(251, 143, '恢复', teal)
          : '')
    ),
    scene(
      '酸性高锰酸钾溶液通入二氧化硫后褪色，并检出 Mn²⁺。',
      '观察反应前后锰的存在形式，先确定锰有没有得失电子。',
      '锰从 +7 降到 +2，每个锰得到 5 个电子。电子由二氧化硫中的硫提供。',
      '图中电子数按单个原子计。每个硫从 +4 升到 +6，失去两个电子，SO₂ 被氧化，表现还原性。',
      (s) =>
        conical(63, 133, 'perm', 1.23) +
        conical(294, 133, '#fff4f5', 1.23) +
        bench(134, 98, 13) +
        bench(134, 98, 244) +
        label(64, 161, '酸性 KMnO₄', plum) +
        label(294, 161, '检出 Mn²⁺', edge) +
        react(111, 94, 243, '通入 SO₂') +
        (s
          ? dash(64, 33, 64, 44, plum) +
            dash(294, 33, 294, 44, teal) +
            focusBox(30, 6, 68, 27, plum) +
            focusBox(260, 6, 68, 27, teal) +
            label(64, 26, 'MnO₄⁻', plum, 16) +
            label(294, 26, 'Mn²⁺', teal, 16)
          : '') +
        (s > 1
          ? react(104, 23, 253, '', plum) +
            label(178, 48, '+7 → +2', plum, 16) +
            rep(5, (i) => bead(133 + i * 22, 22, 5, 'azure'))
          : '') +
        (s === 3
          ? rep(2, (i) => bead(117 + i * 15, 116, 6, 'azure')) +
            label(189, 120, 'S　+4 → +6', brick) +
            label(177, 147, '还原剂', brick, 15)
          : '')
    )
  )
  function redGas(x, y, w, h) {
    return (
      tint(0.34, r(x, y, w, h, '#bc5433')) +
      rep(40, (i) => r(x + ((i * 23) % (w - 5)), y + ((i * 43) % (h - 4)), 3 + (i % 3), 2, '#c7805f'))
    )
  }
  duet(
    'C05-2',
    '红棕色气体出现的先后顺序',
    '给红棕色出现的时刻做个标记。气体刚生成时，周围有没有可能参与反应的物质？',
    scene(
      '密闭容器里，铜和稀硝酸反应，瓶内曾出现红棕色。',
      '气体先离开溶液，再遇到瓶内少量空气。把两个位置分开。',
      '稀硝酸被铜还原，直接生成无色 NO。余氧能继续氧化 NO。',
      '先有 NO，后有 2NO + O₂ → 2NO₂。红棕色属于后一步的产物。',
      (s) =>
        vessel(
          76,
          138,
          101,
          102,
          0.44,
          'cu',
          redGas(5, 6, 91, 49) + strip(20, 80, 59, 13, 'clay') + bubbles(29, 75, 4) + bubbles(60, 74, 4),
          false
        ) +
        panel(21, 29, 110, 12, 'slate') +
        bench(138, 123, 15) +
        label(76, 164, 'Cu + 稀硝酸', edge) +
        (s
          ? dash(114, 65, 162, 43) +
            start(172, 52, '余留空气', edge) +
            dash(110, 108, 162, 121) +
            start(172, 126, '直接生成的气体', edge)
          : '') +
        (s > 1
          ? label(232, 155, 'NO', blue, 17) + ray(154, 111, 154, 60, blue) + start(172, 88, '遇到 O₂', teal)
          : '') +
        (s === 3
          ? rep(2, (i) => {
              const x = 277 + i * 48
              return balls(
                [
                  [x, 66, 'N', 7, 'azure'],
                  [x - 13, 59, 'O', 7, 'clay'],
                  [x + 13, 59, 'O', 7, 'clay'],
                ],
                [
                  [0, 1],
                  [0, 2],
                ],
                false
              )
            }) + label(244, 25, '2NO + O₂ → 2NO₂', brick, 15)
          : '')
    ),
    scene(
      '浓硝酸受光照分解，产物中有水、氧气和一种红棕色气体。',
      '从同一个分解过程追踪氢、氧、氮三种元素的去向。',
      '水和氧气都不含氮，红棕色产物中的氮由 +5 降到 +4。',
      '4HNO₃ → 4NO₂ + O₂ + 2H₂O。此处 NO₂ 由分解直接产生。',
      (s) =>
        bead(37, 31, 15, 'ochre') +
        rep(3, (i) => ray(55 + i * 7, 20 + i * 15, 88 + i * 7, 45 + i * 15, orange)) +
        bottle(114, 139, 'HNO₃', '#f5e4a2', 1.16) +
        label(51, 69, '光照', brick) +
        ray(152, 93, 218, 43, brick) +
        ray(152, 93, 218, 93, teal) +
        ray(152, 93, 218, 143, teal) +
        redGas(229, 15, 109, 47) +
        label(s === 3 ? 250 : 283, 45, s === 3 ? '4NO₂' : '红棕色气体', brick, 15) +
        (s === 3
          ? balls(
              [
                [306, 31, 'N', 10],
                [286, 44, 'O', 9],
                [326, 44, 'O', 9],
              ],
              [
                [0, 1],
                [0, 2],
              ]
            )
          : '') +
        (s
          ? balls(
              [
                [292, 93, 'O', 11],
                [322, 93, 'O', 11],
              ],
              [[0, 1, 2]]
            ) +
            balls(
              [
                [307, 135, 'O', 11],
                [287, 151, 'H', 9],
                [327, 151, 'H', 9],
              ],
              [
                [0, 1],
                [0, 2],
              ]
            ) +
            label(246, 99, 'O₂', teal, 17) +
            label(246, 149, s === 3 ? '2H₂O' : 'H₂O', blue, 17)
          : '') +
        (s > 1 ? focusBox(225, 11, 117, 55, brick) + label(157, 25, 'N　+5 → +4', edge) : '') +
        (s === 3 ? label(108, 164, '4HNO₃', brick, 16) : '')
    )
  )
  duet(
    'C05-3',
    '氨气的收集与除水',
    '收集时比较氨气和空气，干燥时考虑氨气和干燥剂。两次分别要看哪些性质？',
    scene(
      '一支干燥试管用来排空气收集氨气。先横放示意，管口方向待判断。',
      '导管需要伸到靠近试管底部。选择方向时比较气体与空气在相同条件下的密度。',
      '氨气密度小于空气。倒置试管，让氨气在试管上部聚集，空气由下方排出。',
      '管口朝下，导管接近封闭端。氨气极易溶于水，不能用排水法收集。',
      (s) =>
        s < 2
          ? g(261, 87, tube(0, 0, 'water', 165, 64, 0), -90) +
            port('M29 123V87H226') +
            label(48, 64, 'NH₃', teal, 17) +
            (s
              ? mark(227, 87, 17) +
                label(226, 30, '靠近管底', edge) +
                dash(227, 42, 227, 66) +
                label(110, 148, '管口方向待定', blue)
              : '')
          : g(129, 25, tube(0, 0, 'water', 111, 71, 0), 180) +
            rep(18, (i) => dot(105 + ((i * 23) % 50), 49 + ((i * 13) % 54), 2.1, '#53ac9a')) +
            port('M33 147H119V45') +
            ray(69, 147, 100, 147) +
            label(52, 131, 'NH₃', teal, 16) +
            ray(148, 87, 148, 157, gray) +
            label(183, 155, '空气', edge) +
            label(253, 48, 'ρ氨 < ρ空气', teal, 16) +
            label(247, 86, '排空气收集', edge) +
            (s === 3 ? label(259, 120, '管口朝下', brick, 17) + dash(172, 135, 228, 125, brick) : '')
    ),
    scene(
      '含水蒸气的氨气通过一段干燥管，目标是只除掉水。',
      '进气有 NH₃ 和 H₂O。选择管内药品时，要同时考虑吸水性和与氨气的反应。',
      '氨气呈碱性，不能选会与它反应的酸性干燥剂。碱石灰能吸水并保留氨。',
      '选用碱石灰。水留在干燥剂中，出口得到干燥的氨气。',
      (s) =>
        p('M12 74H73L94 50H255L276 74H348V94H276L255 118H94L73 94H12Z', edge, 2.2, '#e9f7f7') +
        rep(21, (i) => bead(109 + (i % 7) * 22, 64 + Math.floor(i / 7) * 20, 9, whiteSalt)) +
        rep(2, (i) => r(90 + i * 167, 57, 6, 54, '#b9d2cd')) +
        react(20, 84, 66) +
        react(286, 84, 335) +
        label(50, 52, '湿氨气', teal) +
        label(175, 145, s > 1 ? '碱石灰' : '候选干燥剂', edge, 16) +
        (s
          ? droplet(24, 87, 'water', 0.79) + dash(54, 102, 54, 94, blue) + label(53, 133, 'NH₃ + H₂O', blue)
          : '') +
        (s > 1
          ? label(180, 28, '吸水且不消耗氨', teal, 15) + droplet(142, 86, 'water') + droplet(204, 80, 'water')
          : '') +
        (s === 3
          ? rep(2, (i) => ringAt(142 + 62 * i, 86 - i * 6, 13, blue)) +
            label(313, 56, 'NH₃', teal, 17) +
            label(314, 118, '干燥', brick)
          : '')
    )
  )
  duet(
    'C05-4',
    '发光芯片与传光纤芯',
    '在芯片和光纤的剖面上分别圈出衬底与纤芯。题目问的是哪一层的组成？',
    scene(
      '黄光 LED 的发光层下面是单晶硅衬底。先找出题目要判断的那一层。',
      '衬底支撑上方发光材料，两层的组成需要分别判断。',
      '放大局部，中心硅原子和周围四个硅原子相连，网络向空间延伸。',
      '单晶硅是由硅原子通过共价键构成的单质晶体。',
      (s) =>
        rep(3, (i) => ray(63 + i * 39, 56, 47 + i * 55, 14, orange)) +
        strip(24, 60, 161, 13, 'ochre') +
        strip(24, 73, 161, 15, 'jade') +
        strip(20, 88, 169, 44, 'slate') +
        rep(8, (i) => r(30 + i * 20, 132, 9, 13, edge)) +
        label(105, 81, '发光层', edge) +
        label(104, 116, '单晶硅衬底', edge, 15) +
        (s ? focusBox(17, 85, 175, 50) + dash(193, 85, 232, 35) + dash(193, 132, 232, 147) : '') +
        (s > 1
          ? balls(
              [
                [279, 79, 'Si', 16],
                [253, 39, 'Si', 14],
                [319, 56, 'Si', 14],
                [239, 104, 'Si', 14],
                [307, 118, 'Si', 14],
              ],
              [
                [0, 1],
                [0, 2],
                [0, 3],
                [0, 4],
              ]
            )
          : '') +
        (s === 3
          ? rep(4, (i) => {
              const [u, v] = [
                [253, 39],
                [319, 56],
                [239, 104],
                [307, 118],
              ][i]
              return dash(
                u + 0.34 * (u - 279),
                v + 0.34 * (v - 79),
                u + 0.69 * (u - 279),
                v + 0.69 * (v - 79),
                teal,
                2.2
              )
            }) + label(274, 155, '单质晶体', brick, 16)
          : '')
    ),
    scene(
      '光信号通过石英光纤的纤芯传播。图中剖开护套，展示内部层次。',
      '区分纤芯和外层。题目问的是石英玻璃纤芯的主要成分。',
      '局部结构中氧连接两个硅，硅与四个氧相连，图中只展开一个中心周围的连接。',
      '每个桥氧由两个硅共享，氧与硅的个数比为 2∶1。纤芯以高纯 SiO₂ 为主。',
      (s) =>
        strip(14, 58, 91, 65, 'sand') +
        strip(28, 65, 122, 51, 'slate') +
        strip(42, 74, 142, 33, 'azure') +
        r(43, 84, 143, 12, '#cbf6f0') +
        p('M45 91L65 85L104 95L144 85L181 94', brick, 2.1) +
        label(61, 146, '护套', edge) +
        (s ? label(152, 48, '纤芯', blue, 16) + dash(150, 54, 150, 87) + mark(177, 91, 12) : '') +
        (s > 1
          ? rep(4, (i) => l(...xy(278, 84, 37, 45 + 90 * i), ...xy(278, 84, 62, 45 + 90 * i), edge, 2)) +
            balls(
              [[278, 84, 'Si', 15], ...polygon(278, 84, 37, 4, 45).map(([x, y]) => [x, y, 'O', 12])],
              [
                [0, 1],
                [0, 2],
                [0, 3],
                [0, 4],
              ]
            ) +
            label(278, 24, '桥氧共享', teal)
          : '') +
        (s === 3
          ? rep(4, (i) => {
              const [x, y] = xy(278, 84, 37, 45 + 90 * i)
              return ringAt(x, y, 14, blue)
            }) + label(278, 154, '高纯 SiO₂', brick, 16)
          : '')
    )
  )

  duet(
    'C06-1',
    '断开一根键与完成一次燃烧',
    '沿反应箭头核对两端的微粒。给出的数字是微粒的相对能量，还是某一步的能量变化？',
    scene(
      'HOO 断开 O—O 键，变为 HO 和 O。三种气态微粒共用一个能量基准。',
      '图中数值均为相对能量，单位是 kJ/mol。末态有两种微粒。',
      '把两个末态能量相加得 288 kJ/mol。图中以同一零点标出 10 和 288。',
      '右端两段分别表示 39 和 249。末态减初态得 +278 kJ/mol，断键需要吸收能量。',
      (s) =>
        s < 2
          ? balls(
              [
                [23, 90, 'H', 11],
                [49, 65, 'O'],
                [89, 73, 'O'],
              ],
              [
                [0, 1],
                [1, 2],
              ]
            ) +
            react(120, 76, 176, '断键') +
            balls(
              [
                [202, 81, 'H', 11],
                [231, 63, 'O'],
                [317, 74, 'O'],
              ],
              [[0, 1]]
            ) +
            label(274, 79, '+', edge, 18) +
            label(58, 33, 'HOO', edge, 16) +
            label(216, 33, 'HO', edge, 16) +
            label(317, 33, 'O', edge, 16) +
            (s
              ? dash(74, 48, 64, 94, brick, 2) +
                label(60, 126, '10', blue, 16) +
                label(216, 126, '39', teal, 16) +
                label(317, 126, '249', teal, 16) +
                label(180, 156, '相对能量 / (kJ·mol⁻¹)', edge)
              : '')
          : arrow(37, 149, 37, 16, edge, 1.8, 7) +
            l(37, 149, 328, 149, gray, 1.3) +
            l(63, 145, 139, 145, blue, 3) +
            l(215, 33.8, 309, 33.8, teal, 3) +
            label(100, 129, 'HOO  10', blue) +
            label(260, 22, '39 + 249', teal, 16) +
            dash(140, 145, 181, 145) +
            dash(181, 33.8, 215, 33.8) +
            ray(181, 145, 181, 33.8, brick) +
            label(252, 60, 'HO + O', edge) +
            (s === 3
              ? r(313, 33.8, 10, 99.6, teal) +
                r(313, 133.4, 10, 15.6, blue) +
                l(311, 133.4, 325, 133.4, ivory, 1.8) +
                label(250, 101, '+278 kJ/mol', brick, 16)
              : label(98, 59, '相同零点', edge))
    ),
    scene(
      '完全燃烧要经历断旧键和成新键两个能量变化过程。',
      '按一份反应计。断键吸热 1 350 kJ，成键放热 1 870 kJ。',
      '按体系记号向上为吸收，向下为放出。两箭头长度按给出的能量成比例。',
      '1 350 − 1 870 = −520 kJ。体系能量降低，净放热 520 kJ。',
      (s) =>
        s < 2
          ? heat(68, 118, 2.45) +
            label(69, 159, '燃料和氧气', edge) +
            react(129, 84, 232, '燃烧', brick) +
            rep(3, (i) => bead(273 + i * 22, 58 + (i % 2) * 30, 11, ['azure', 'clay', 'jade'][i])) +
            label(293, 159, '气态产物', edge) +
            (s
              ? ray(147, 62, 147, 35, brick) +
                ray(221, 90, 221, 108, blue) +
                label(193, 25, '断键吸收 1 350 kJ', brick) +
                label(193, 126, '成键放出 1 870 kJ', blue)
              : '')
          : l(21, 110, 112, 110, edge, 2.5) +
            l(112, 29, 232, 29, edge, 2.5) +
            l(232, 141.2, 338, 141.2, edge, 2.5) +
            ray(112, 110, 112, 29, brick) +
            ray(232, 29, 232, 141.2, blue) +
            label(61, 68, '+1 350', brick, 15) +
            label(288, 76, '−1 870', blue, 15) +
            label(173, 19, '断键后', edge) +
            label(66, 132, '反应物', edge) +
            label(287, 163, '生成物', edge) +
            (s === 3
              ? dash(112, 110, 232, 110) +
                ray(166, 110, 166, 141.2, brick) +
                label(165, 161, '−520 kJ', brick, 15)
              : '')
    )
  )
  duet(
    'C06-2',
    '锌筒与尿素电池的外电路',
    '找到连接两极的外导线。根据电极材料或产物，能判断哪一端发生了什么变化吗？',
    scene(
      '锌锰干电池正在放电。外壳为锌筒，中心为碳棒，外部接有用电器。',
      '锌筒逐渐变薄，电解质中出现 Zn²⁺。区分外导线和电解质。',
      'Zn → Zn²⁺ + 2e⁻。锌失电子，锌筒是负极。',
      '电子从锌筒出发，经用电器流向正极。电解质中由离子传递电荷。',
      (s) =>
        r(86, 62, 132, 81, '#e7cc98') +
        r(125, 62, 57, 80, '#856f59') +
        p('M80 56V146H224V56', edge, 10) +
        p('M80 56V146H224V56', '#a5bcc2', 5) +
        panel(145, 45, 17, 82, 'slate') +
        panel(137, 41, 33, 9, 'ochre') +
        strip(86, 54, 57, 9) +
        strip(165, 54, 53, 9) +
        link('M80 56V23H97M127 23H153V41') +
        lamp(112, 23, true, 15) +
        end(63, 97, '锌筒', edge) +
        start(245, 81, '碳棒', edge) +
        dash(164, 68, 237, 77) +
        (s ? ion(106, 116, 'Zn²⁺', blue, 14) + ray(86, 84, 115, 84, blue) : '') +
        (s > 1
          ? label(44, 59, '负极', brick) +
            mark(80, 84, 10, brick) +
            p('M80 111H46V157H97', brick, 1.6, 'none', '4 3') +
            label(186, 166, 'Zn → Zn²⁺ + 2e⁻', brick, 15)
          : '') +
        (s === 3
          ? ray(80, 48, 80, 23, brick) +
            ray(128, 23, 152, 23, brick) +
            label(43, 28, 'e⁻', brick, 16) +
            label(218, 26, '电子沿导线移动', teal)
          : '')
    ),
    scene(
      '尿素电池放电。电极 1 生成氮气，电极 2 使六价铬转化为三价铬。',
      '沿两条反应线分别读氮和铬的化合价，外导线连接两个反应位置。',
      '氮从 −3 升到 0，失电子。铬从 +6 降到 +3，得电子。',
      '电子由电极 1 经外电路到电极 2。比较的是放电时的电子流向。',
      (s) =>
        vessel(180, 137, 300, 74, 0.68, 'water', '', false) +
        r(181, 88, 145, 45, '#f8d79c') +
        strip(175, 65, 10, 71, 'slate') +
        strip(60, 43, 23, 81, 'slate') +
        strip(277, 43, 23, 81, 'slate') +
        link('M71 43V23H165M195 23H288V43') +
        galv(180, 23) +
        label(72, 59, '1', edge, 16) +
        label(288, 59, '2', edge, 16) +
        label(129, 111, s ? 'N −3 → 0' : '尿素', teal, 14) +
        label(229, 111, s ? 'Cr +6 → +3' : '含铬离子', brick, 13) +
        label(104, 159, '氮气', edge) +
        label(256, 159, '三价铬', edge) +
        (s ? bubbles(91, 84, 3) + focusBox(86, 92, 86, 28, teal) + focusBox(186, 92, 85, 28, brick) : '') +
        (s > 1
          ? ray(71, 95, 71, 68, brick) +
            ray(289, 68, 289, 95, blue) +
            label(119, 81, '失电子', brick) +
            label(231, 81, '得电子', blue)
          : '') +
        (s === 3
          ? ray(80, 23, 151, 23, brick) +
            ray(205, 23, 276, 23, brick) +
            label(121, 46, 'e⁻', brick) +
            label(246, 46, 'e⁻', brick)
          : '')
    )
  )
  function epoxide(x, y) {
    return (
      p(`M${x - 22} ${y + 15}l22 -37l22 37Z`, edge, 2.4) +
      atom(x, y - 22, 'O', 11) +
      l(x - 22, y + 15, x - 33, y + 25, edge, 2) +
      l(x + 22, y + 15, x + 33, y + 25, edge, 2)
    )
  }
  function carbonate(x, y) {
    const b = polygon(x, y, 33, 5)
    return (
      skeleton(b) +
      bond(x, y - 33, x, y - 57, 2) +
      atom(x, y - 65, 'O', 11) +
      [1, 4].map((i) => atom(...b[i], 'O', 11)).join('') +
      rep(2, (i) => l(...b[2 + i], ...xy(x, y, 45, 54 + i * 72), edge, 2))
    )
  }
  duet(
    'C06-3',
    '同向的速率比与相反方向的速率',
    '给题中的两个速率分别添一支反应箭头。两支箭头指向同一侧，还是相反的两侧？',
    scene(
      '可逆反应 2A ⇌ B。一次正向转化中，反应物与产物的计量数为 2 和 1。',
      '已知的是正向消耗 A 和正向生成 B 的速率。两条信息都指向右侧。',
      '正向每消耗两份 A 就产生一份 B。即使逆向速率很小，这一比例仍成立。',
      '逆向速率未知，不能由正向的 2∶1 判断反应是否平衡。',
      (s) =>
        atom(59, 65, 'A', 19, 'jade') +
        atom(103, 65, 'A', 19, 'jade') +
        atom(274, 65, 'B', 22, 'azure') +
        equilibrium(135, 65, 235, edge) +
        label(82, 111, '2A', teal, 17) +
        label(274, 111, 'B', blue, 17) +
        (s ? react(76, 25, 276, '', teal) + label(176, 48, '正向', teal) : '') +
        (s > 1
          ? rep(2, (i) => panel(56 + i * 26, 130, 24, 11, 'jade')) +
            panel(262, 130, 24, 11, 'azure') +
            label(176, 140, '2 ∶ 1', edge, 16)
          : '') +
        (s === 3
          ? arrow(235, 92, 134, 92, brick, 2.1, 7, '4 3') +
            label(180, 113, '？', brick, 16) +
            label(176, 163, '逆向速率未知', brick)
          : '')
    ),
    scene(
      'CO₂ 与环氧化物可逆地生成环状碳酸酯。图中只画参与反应的环，伸出的短线接其余基团。',
      '三个计量数均为 1。一个速率指向消耗 CO₂，另一个指向消耗环状碳酸酯。',
      '正向每消耗一份 CO₂ 就生成一份酯，逆向同时消耗等量的酯。',
      '两条相反方向的速率相等，组成保持不变，达到动态平衡。',
      (s) =>
        label(38, 85, 'CO₂', edge, 17) +
        label(77, 85, '+', edge, 17) +
        epoxide(122, 79) +
        carbonate(290, 97) +
        (s
          ? ray(169, 66, 238, 66, teal) +
            ray(238, 98, 169, 98, brick) +
            label(204, 53, '正向', teal) +
            label(204, 121, '逆向', brick)
          : equilibrium(169, 81, 235)) +
        (s > 1
          ? focusBox(11, 65, 56, 29, teal) +
            dash(38, 40, 38, 63, teal) +
            label(68, 32, '消耗 1 份', teal) +
            label(290, 156, '消耗 1 份', brick) +
            dash(290, 130, 290, 140, brick)
          : '') +
        (s === 3
          ? r(49, 129, 69, 5, teal) + r(49, 137, 69, 5, brick) + label(125, 162, '净变化为 0', teal, 15)
          : '')
    )
  )

  function carbons(x, y, count, step, accent = -1) {
    return rep(count, (i) => {
      const X = x + step * i,
        Y = y - (i % 2) * 16
      return (
        (i ? l(X - step, y - ((i + 1) % 2) * 16, X, Y, edge, 2.5) : '') +
        bead(X, Y, 7, i >= accent && accent >= 0 ? 'ochre' : 'slate')
      )
    })
  }
  duet(
    'C07-1',
    '烃链的断裂和脱氢',
    '核对变化前后的碳原子和氢原子。碳链的长度与碳原子间的连接方式各有何变化？',
    scene(
      '一分子 C₁₀H₂₂ 裂解成两分子烃。图中只画碳骨架，省略氢原子。',
      '其中一分子是 C₈H₁₈。原料只有碳和氢，产物也只含这两种元素。',
      '分别比较两个分子式。总碳数减 8，总氢数减 18。',
      '另一分子有 2 个碳、4 个氢，分子式为 C₂H₄。两边都满足原子守恒。',
      (s) =>
        carbons(35, 53, 10, 31, s > 1 ? 8 : -1) +
        label(176, 23, 'C₁₀H₂₂', edge, 16) +
        ray(163, 66, 163, 92, teal) +
        label(198, 85, '裂解', teal) +
        (s
          ? carbons(24, 123, 8, 25) +
            label(113, 154, 'C₈H₁₈', edge, 16) +
            label(225, 122, '+', edge, 20) +
            (s === 3
              ? bond(272, 116, 312, 116, 2) +
                bead(272, 116, 8, 'ochre') +
                bead(312, 116, 8, 'ochre') +
                label(292, 154, 'C₂H₄', brick, 17)
              : label(286, 123, '另一种烃', edge))
          : label(163, 127, '两种烃', edge, 16)) +
        (s > 1 ? focusBox(263, 22, 69, 47, brick) + label(291, 87, '10 − 8', brick) : '')
    ),
    scene(
      '丙烷发生催化脱氢，产物是一分子丙烯和一分子氢气。',
      '比较丙烷和丙烯的分子式，三个碳仍在同一条碳链上。',
      '丙烯结构是 CH₂=CH—CH₃。相邻碳之间出现碳碳双键。',
      '加聚时双键中的 π 键打开，原来的两个双键碳都进入主链，甲基成为侧基。',
      (s) =>
        s < 2
          ? label(101, 42, 'CH₃—CH₂—CH₃', edge, 17) +
            carbons(55, 91, 3, 46) +
            react(174, 65, 246, '催化') +
            label(293, 47, '丙烯', teal, 16) +
            label(293, 93, '+ H₂', blue, 16) +
            (s
              ? label(101, 140, 'C₃H₈', edge, 16) +
                label(295, 140, 'C₃H₆', teal, 16) +
                react(157, 135, 242, '失去 H₂')
              : '')
          : label(52, 61, 'CH₂', edge, 17) +
            bond(74, 55, 106, 55, 2, brick, 6, 2.7) +
            label(125, 61, 'CH', edge, 17) +
            l(141, 55, 168, 55, edge, 2.1) +
            label(192, 61, 'CH₃', edge, 17) +
            focusBox(69, 39, 43, 32) +
            label(91, 25, '双键', brick) +
            (s === 3
              ? ray(237, 59, 237, 97, teal) +
                rep(2, (i) => {
                  const x = 90 + i * 111
                  return (
                    l(x - 34, 116, x - 19, 116, edge, 2) +
                    label(x, 122, 'CH₂', teal, 16) +
                    l(x + 19, 116, x + 41, 116, edge, 2) +
                    label(x + 57, 122, 'CH', teal, 16) +
                    l(x + 71, 116, x + 77, 116, edge, 2) +
                    l(x + 51, 127, x + 51, 139, edge, 1.8) +
                    start(x + 45, 158, 'CH₃', edge, 15)
                  )
                }) +
                l(278, 116, 295, 116, edge, 2)
              : label(265, 113, '丙烯', edge, 17))
    )
  )
  function ester(x, y, group, s) {
    return (
      label(x, y + 5, 'R', edge, 16) +
      l(x + 12, y, x + 36, y, edge, 2) +
      label(x + 49, y + 5, 'C', edge, 16) +
      bond(x + 49, y - 12, x + 49, y - 32, 2) +
      atom(x + 49, y - 46, 'O', 12) +
      l(x + 60, y, x + 82, y, edge, 2) +
      atom(x + 96, y, 'O', 12) +
      l(x + 109, y, x + 132, y, edge, 2) +
      start(x + 139, y + 5, group, s ? brick : edge, 16)
    )
  }
  duet(
    'C07-2',
    '酯的结构与接收装置',
    '先在酯的结构中找出两个氧，再看接收装置。要追踪的是原子的来源，还是蒸气的去向？',
    scene(
      '羧酸直接酯化，目标酯为 R—COOCH₃。图中展开了两个氧的位置。',
      '起始酸的结构为 R—COOH。找到产物中不在羰基上的那个氧。',
      '沿酯的单键氧向右读出甲基。保留这段 O—CH₃ 并给氧补一个氢。',
      '得到 CH₃OH，所以应配甲醇。与酸酯化时还生成一分子水。',
      (s) =>
        ester(80, 83, 'CH₃', s > 1) +
        label(47, 24, '目标酯', edge) +
        (s ? label(155, 144, '原料酸 R—COOH', edge, 16) + dash(176, 100, 176, 124, teal) : '') +
        (s > 1 ? focusBox(159, 60, 106, 45) + dash(151, 43, 151, 112, brick, 1.8) : '') +
        (s === 3
          ? p('M240 105v9h55', blue, 1.8) +
            ray(295, 114, 295, 128, blue) +
            label(301, 86, '补 H', blue, 16) +
            label(292, 147, 'HO—CH₃', brick, 16)
          : '')
    ),
    scene(
      '酯化蒸气进入接收装置，右侧盛饱和碳酸钠溶液。导管末端位置待定。',
      '蒸气中还含乙醇和乙酸。虚线给出液面位置，比较它与管口的高度。',
      '乙醇溶解、乙酸被吸收时，管内压强可能下降。空气间隙可阻断倒吸液柱。',
      '把普通导管口置于液面上方并靠近液面，保留一小段空气间隙。',
      (s) =>
        conical(65, 139, 'water', 1.14) +
        panel(51, 48, 28, 14, 'sand') +
        vessel(277, 137, 94, 84, 0.5, 'water') +
        bench(138, 118, 216) +
        port('M66 67V24H277V' + (s > 1 ? '82' : '47')) +
        ray(118, 24, 176, 24) +
        label(63, 160, '反应端', edge) +
        label(276, 164, '饱和 Na₂CO₃', edge) +
        (s < 2 ? dash(277, 50, 277, 114, gray, 2.1) + label(294, 77, '？', edge, 21) : '') +
        (s ? label(161, 50, '酯、乙酸、乙醇', edge) + dash(210, 95, 338, 95, blue, 1.7) : '') +
        (s > 1 ? rise(304, 82, 95, '', brick) + label(165, 98, '压强可能下降', blue) : '') +
        (s === 3
          ? label(171, 127, '留空气间隙', brick, 15) + dash(218, 121, 278, 88, brick) + mark(277, 83, 10)
          : '')
    )
  )
  function glyceride(s) {
    if (s === 3)
      return (
        rep(3, (i) => {
          const y = 33 + i * 43
          return (
            label(44, y + 6, i === 1 ? 'CH' : 'CH₂', edge, 16) +
            (i < 2 ? l(44, y + 13, 44, y + 31, edge, 2) : '') +
            l(65, y, 83, y, edge, 2) +
            label(99, y + 6, 'OH', teal, 16) +
            label(204, y + 5, ['R₁', 'R₂', 'R₃'][i], edge, 15) +
            l(221, y, 238, y, edge, 2) +
            start(244, y + 6, 'COONa', brick, 16)
          )
        }) +
        label(151, 82, '+', edge, 20) +
        label(71, 157, '甘油', teal, 15) +
        label(249, 157, '三份脂肪酸钠', brick, 15)
      )
    return (
      rep(3, (i) => {
        const y = 43 + 54 * i
        return (
          label(45, y + 6, i === 1 ? 'CH' : 'CH₂', edge, 16) +
          (i < 2 ? l(45, y + 13, 45, y + 41, edge, 2) : '') +
          l(66, y, 84, y, edge, 2) +
          atom(98, y, 'O', 12) +
          l(112, y, 142, y, edge, 2) +
          bond(155, y - 10, 155, y - 19, 2, edge, 4) +
          label(155, y + 5, 'C', edge, 16) +
          label(155, y - 24, 'O', brick, 14) +
          l(166, y, 188, y, edge, 2) +
          label(207, y + 5, ['R₁', 'R₂', 'R₃'][i], edge, 15) +
          (s > 1 ? dash(129, y - 15, 122, y + 16, brick, 2.4) : '')
        )
      }) +
      (s ? label(288, 38, 'NaOH', teal, 17) + heat(288, 96, 1.15) : '') +
      (s > 1 ? label(287, 122, '三处水解', brick, 15) : '')
    )
  }
  duet(
    'C07-3',
    '大豆油制皂与蚕丝去渍',
    '在大豆油和带油渍的蚕丝上标出碱液能接触的物质。哪些要转化，哪些需要保留？',
    scene(
      '大豆油中的油脂含三条脂肪酸链。图中 R₁、R₂、R₃ 表示各条链的烃基。',
      '在热碱作用下生成高级脂肪酸钠。沿着甘油骨架找三个相同的连接部位。',
      '每条脂肪酸链都借助一个酯基与甘油骨架相连。碱性条件下酯键水解。',
      '一份油脂完全皂化产生一份甘油和三份高级脂肪酸钠，后者是肥皂的有效成分。',
      glyceride
    ),
    scene(
      '蚕丝织物上有油渍，拟用热苏打溶液浸洗。',
      '注意溶液温度和苏打的化学式，还要分别考虑油渍与纤维的材质。',
      '碳酸钠水解使溶液显碱性。热碱有利于去油，但蚕丝的主体是蛋白质。',
      '长时间浸洗可能损伤蛋白质纤维。能去掉油渍，不能保证织物完好。',
      (s) =>
        vessel(
          78,
          122,
          120,
          72,
          0.73,
          'water',
          rep(5, (i) =>
            curve((a) => [22 + a, 30 + i * 6 + 4 * Math.sin(a / 11)], 0, 73, '#658f93', 1.8, 23)
          ) + (s === 3 ? '' : rep(3, (i) => bead(52 + i * 10, 36 + (i % 2) * 7, 8, 'ochre'))),
          false
        ) +
        (s ? heat(78, 157) : '') +
        label(77, 31, '热苏打溶液', edge) +
        dash(113, 82, 178, 36) +
        dash(113, 106, 178, 138) +
        rep(8, (i) =>
          curve(
            (a) => [179 + a, 48 + i * 10 + 4 * Math.sin(a / 9 + i)],
            0,
            s === 3 && i % 3 === 0 ? 74 : 142,
            i % 2 ? teal : sea,
            2.3,
            55
          )
        ) +
        (s < 3
          ? rep(5, (i) => bead(242 + i * 12, 65 + ((i * 17) % 36), 9, 'ochre'))
          : rep(3, (i) => l(253, 48 + i * 30, 265, 38 + i * 30, brick, 2))) +
        (s ? label(250, 27, s > 1 ? '蛋白质纤维' : 'Na₂CO₃ + 水', teal, 16) : '') +
        (s === 2 ? focusBox(226, 49, 85, 67, brick) + ray(151, 139, 192, 111, brick) : '') +
        (s > 1 ? label(250, 152, s === 3 ? '纤维可能受损' : '碱性环境', brick, 16) : '')
    )
  )

  function filterSalt(x, y) {
    return g(
      x,
      y,
      vessel(28, 130, 81, 54, 0.36, 'water') +
        p('M-60 0H48L-1 53V88L-10 95V53Z', edge, 1.9, ice) +
        p('M-46 10L-6 49L34 10Z', '#8ca9aa', 1.5, ivory) +
        f('M-33 20H21L-6 46Z', '#9d7047') +
        rep(7, (i) => r(-25 + i * 6, 24 + (i % 3) * 3, 3, 3, '#d6ab66')) +
        l(-43, 4, -11, 38, white, 2.1) +
        droplet(-9, 101, 'water', 0.58)
    )
  }
  duet(
    'C08-1',
    '粗盐里的泥沙和盐水里的离子',
    '过滤前后，泥沙、食盐和可溶性杂质各在哪里？第二种盐水还引入了哪些离子？',
    scene(
      '只混有泥沙的粗盐已经加水溶解，正在过滤。目标是得到食盐晶体。',
      '把滤纸上的残留物和下方烧杯中的滤液分开追踪。',
      '泥沙不溶，留在滤纸上。溶解的 NaCl 随水通过滤纸，目标在滤液中。',
      '转移滤液并蒸发部分水，得到食盐晶体。只取滤渣会丢掉目标物。',
      (s) =>
        filterSalt(81, 14) +
        bench(145, 106, 57) +
        (s
          ? dash(96, 43, 177, 34) +
            start(185, 39, s > 1 ? '泥沙' : '滤渣', edge) +
            dash(142, 130, 182, 130) +
            start(189, 135, s > 1 ? 'NaCl 溶液' : '滤液', teal, 15)
          : label(243, 77, '溶解后过滤', edge, 16)) +
        (s > 1
          ? mark(74, 44, 17, brick) +
            ray(75, 68, 75, 108, teal) +
            label(173, 94, 'Na⁺、Cl⁻', teal, 15) +
            dash(172, 101, 128, 127, teal)
          : '') +
        (s === 3
          ? ray(261, 119, 287, 85, teal) +
            p('M250 63Q255 84 293 84T336 63Z', edge, 2, ice) +
            powder(294, 62, 54) +
            label(295, 29, '蒸发结晶', brick)
          : '')
    ),
    scene(
      '盐水里原有钙、镁离子和硫酸根。加过钡盐和碱，准备补加最后一种试剂。',
      '已加的氯化钡过量，氢氧化钠适量。留心除杂时新引入的离子。',
      '剩余的 Ca²⁺ 和过量的 Ba²⁺ 都能和 CO₃²⁻ 形成沉淀。',
      '最后加 Na₂CO₃，一并除去钙和过量的钡，再过滤。顺序不能颠倒。',
      (s) =>
        vessel(72, 137, 113, 94, 0.73, 'water', sediment(4, 91, 105, 15, '#f6f5ed')) +
        bench(138, 133, 6) +
        label(71, 29, '待过滤的盐水', edge) +
        ion(70, 84, 'Ca²⁺', teal) +
        (s
          ? dash(94, 106, 152, 33, blue) +
            ion(70, 113, 'Ba²⁺', blue) +
            start(156, 37, 'BaCl₂ 过量', blue) +
            start(156, 63, 'NaOH 适量', edge)
          : label(237, 93, '再加何种试剂？', edge, 16)) +
        (s > 1
          ? ray(131, 85, 174, 107, teal) + ray(131, 124, 174, 107, blue) + ion(221, 106, 'CO₃²⁻', brick, 17)
          : '') +
        (s === 3
          ? pipette(306, 89, 'water', 0.85) +
            label(302, 117, 'Na₂CO₃', brick) +
            label(238, 154, 'CaCO₃ ↓   BaCO₃ ↓', teal, 15)
          : '')
    )
  )
  duet(
    'C08-2',
    '从浸渣和分段损失追踪回收量',
    '给每条物料流标上追踪的元素。题中给的是剩下的量，还是传到下一个环节的比例？',
    scene(
      '原料 5.0 g，浸出后残渣 3.0 g。两份样品都按氧化铝折算。',
      '每条长度表示该份样品总质量，各自的深色段标出其中氧化铝所占比例。',
      '原料中 Al₂O₃ 为 5.0 × 30% = 1.50 g。残渣中为 3.0 × 8% = 0.24 g。',
      '进入溶液 1.26 g，除以原料所含 1.50 g 得浸出率 84%。',
      (s) =>
        rep(2, (i) => {
          const y = 37 + i * 66,
            w = i ? 144 : 240,
            part = w * (i ? 0.08 : 0.3)
          return (
            end(72, y + 17, i ? '残渣' : '原料', edge) +
            r(84, y, w, 21, '#bdd6d6') +
            l(84, y + 22, 84 + w, y + 22, edge, 1.5) +
            label(84 + w - 26, y + 16, i ? '3.0 g' : '5.0 g', edge) +
            (s
              ? r(84, y, part, 21, i ? brick : teal) +
                dash(84 + part, y, 84 + part, y - (i ? 13 : 8), edge) +
                start(
                  i ? 110 : 90,
                  y - 11,
                  i ? (s > 1 ? '8% → 0.24 g' : '8%') : s > 1 ? '30% → 1.50 g' : '30%',
                  i ? brick : teal
                )
              : '')
          )
        }) +
        (s > 1
          ? dash(156, 58, 156, 73, teal) +
            dash(95.52, 77, 95.52, 100, brick) +
            r(84, 70, 11.52, 8, brick) +
            r(95.52, 70, 60.48, 8, teal) +
            start(229, 78, '同一质量刻度', teal, 14)
          : '') +
        (s === 3
          ? span(95.52, 156, 64, '', teal) + label(194, 156, '(1.50 − 0.24) / 1.50 = 84%', brick, 16)
          : '')
    ),
    scene(
      '追踪同一批硫原子从投入到进入硫酸的过程。其余步骤无损失。',
      '第一段损失 2%，第二段转化的是进入该段的 97%。',
      '先假设投入 100 mol 硫。第一段保留 98 mol，第二段的基数就是这 98 mol。',
      '以投入的纯硫为基数，连续两段的保留率相乘，98% × 97% = 95.06%。',
      (s) =>
        powder(46, 103, 51, 'ochre') +
        shelf(14, 103, 79, 7, 'sand') +
        panel(141, 45, 70, 75, 'slate') +
        r(149, 52, 54, 52, '#e0efef') +
        rep(4, (i) => l(150, 59 + i * 12, 201, 71 + i * 12, i % 2 ? teal : gray, 3)) +
        conical(308, 122, 'water', 1.05) +
        react(71, 83, 133) +
        react(216, 83, 266) +
        label(46, 135, '纯硫', edge) +
        label(308, 145, 'H₂SO₄', edge) +
        (s
          ? p('M99 83V52H80', brick, 1.9) +
            ray(88, 52, 71, 52, brick) +
            point(99, 83, brick, 3.5) +
            dash(245, 37, 245, 83, teal) +
            point(245, 83, teal, 3.5) +
            label(94, 30, '损失 2%', brick) +
            label(245, 30, '转化 97%', teal)
          : '') +
        (s > 1
          ? label(43, 71, '100 mol', teal) +
            label(176, 144, '98 mol', teal) +
            r(43, 154, 270, 7, '#d4e1df') +
            r(43, 154, 270 * (s === 3 ? 0.9506 : 0.98), 7, teal) +
            r(43 + 270 * 0.98, 154, 270 * 0.02, 7, brick)
          : '') +
        (s === 3
          ? r(43 + 270 * 0.9506, 154, 270 * 0.0294, 7, orange) + label(315, 30, '95.06%', brick, 16)
          : '')
    )
  )
  function packet(x, y, c, name) {
    return g(
      x,
      y,
      panel(-41, -40, 82, 85, c) +
        rep(2, (i) => rep(11, (j) => r(-37 + 7 * j, -36 + i * 70, 4, 6, pal(c)[4]))) +
        chip(-37, -22, 74, 48, ivory) +
        label(0, 7, name, edge, 14)
    )
  }
  duet(
    'C08-3',
    '食品使用范围与包装内的材料',
    '圈出食品类别和包装的使用环境。判断能否使用这两种材料，各要查哪些信息？',
    scene(
      '一种防腐剂在某类肉制品里获准限量使用。现在换成另一类食品。',
      '两种包装里拟用的是同一物质。已知的许可条件来自左边这类食品。',
      '把食品类别、许可范围、允许用量放在同一行核对。原有条件只适用于对应类别。',
      '应先查目标食品类别的许可范围与限量，再判断能否使用。',
      (s) =>
        packet(65, 76, 'jade', '肉制品') +
        packet(293, 76, 'ochre', '另一类食品') +
        label(179, 51, '同种防腐剂', edge) +
        (s
          ? dash(109, 48, 133, 48, teal) +
            dash(224, 48, 249, 48, brick) +
            focusBox(9, 131, 113, 25, teal) +
            label(65, 149, '已知允许限量用', teal) +
            label(293, 149, '待查', brick)
          : '') +
        (s > 1
          ? l(126, 95, 233, 95, gray, 1.4) +
            label(179, 88, '食品类别', teal) +
            label(179, 111, '使用限量', blue)
          : '') +
        (s === 3 ? cross(179, 136, 7) + label(179, 166, '不可照搬', brick) : '')
    ),
    scene(
      '比较一种强吸水材料与普通食品包装的使用要求。图中为材料性质示意。',
      'P₂O₅ 吸水能力强。还要考虑小包破损、材料与水接触时会怎样。',
      '接触水时放出大量热，生成物有腐蚀性。吸水能力只说明作用强弱。',
      '即使吸湿效果好，遇水放热和腐蚀风险也使其不适合作普通食品干燥剂。',
      (s) =>
        packet(69, 76, 'slate', 'P₂O₅') +
        droplet(180, 40, 'water', 1.6) +
        ray(179, 63, 179, 91, blue) +
        powder(180, 122, 62) +
        shelf(141, 122, 220, 7, 'slate') +
        (s ? label(68, 153, '强吸水性', edge) + dash(109, 86, 157, 106, gray) : '') +
        (s > 1
          ? rep(3, (i) =>
              curve((a) => [209 + i * 10 + 3 * Math.sin(a / 4), 106 - a], 0, 36, brick, 2.1, 27)
            ) +
            label(284, 60, '强烈放热', brick) +
            label(288, 104, '产物有腐蚀性', brick)
          : '') +
        (s === 3
          ? ringAt(111, 35, 17, brick) +
            l(99, 47, 123, 23, brick, 3) +
            label(239, 155, '不宜用于食品包装', brick, 15)
          : '')
    )
  )
})()
