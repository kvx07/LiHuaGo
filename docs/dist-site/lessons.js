'use strict'
;
// field-solution.js
'use strict'
;(() => {
  const {
    ink,
    edge,
    gray,
    white,
    pine,
    teal,
    fog,
    blue,
    brick,
    orange,
    rust,
    warm,
    num,
    rep,
    p,
    l,
    o,
    r,
    t,
    sub,
    label,
    tag,
    chip,
    dash,
    arrow,
    grid,
    axis,
    curve,
    ball,
  } = islandInk

  const { vessel, conical, burette, strip } = inkLab
  const { key } = inkCrystal
  function titration(V, weak) {
    // Ideal 25°C solutions. Solve monotone electroneutrality in log[H+].
    const ka = 1.8e-5,
      total = (0.1 * 20) / (20 + V),
      na = (0.1 * V) / (20 + V)
    let a = 0,
      b = 14
    for (let step = 0; step < 55; step++) {
      const mid = (a + b) / 2,
        h = 10 ** -mid
      const net = na + h - 1e-14 / h - total * (weak ? ka / (ka + h) : 1)
      if (net > 0) a = mid
      else b = mid
    }
    return (a + b) / 2
  }
  fieldFigure(
    'C11-4',
    '同一计量体积，pH 可以不同',
    String.raw`25 ℃，用等浓度强碱滴定 $20.00\ \mathrm{mL}$ 醋酸。盐的水解使计量点偏碱。两液均为 $0.100\ \mathrm{mol/L}$，取 $K_\mathrm{a}=1.8\times10^{-5}$。`,
    (i) => {
      const weak = i !== 1
      const points = [
        ...new Set(
          Array.from({ length: 161 }, (_, i) => i / 4).concat(
            [1, 0.5, 0.1, 0.01, 0.001, 0.0001, 0.00001].flatMap((n) => [20 - n, 20 + n])
          )
        ),
      ].sort((a, b) => a - b)
      const X = (v) => 117 + 5.35 * v,
        Y = (h) => 151 - h * 9.3
      const at = 20,
        x = X(at),
        h = titration(20, weak)
      const curve = (w) =>
        p(
          'M' + points.map((v) => [num(X(v)), num(Y(titration(v, w)))].join(' ')).join('L'),
          w ? teal : blue,
          2.35
        )
      return (
        strip(16, 17, 6, 142) +
        strip(10, 154, 77, 7) +
        burette(56, 21, 62, 0.45, true, 'water', true) +
        strip(14, 43, 48, 6) +
        conical(56, 153, weak ? '#e3f5f3' : '#dff5f6', 0.75) +
        t(56, 17, 'NaOH', ink, 12) +
        t(57, 179, i === 2 ? '对照' : weak ? '醋酸' : '盐酸', ink, 13) +
        grid(X(0), Y(14), 214, 130.2, 53.5, 32.55) +
        dash(X(0), Y(7), X(40), Y(7), gray, 1.5) +
        axis(117, 151, 346, 11, '', '') +
        t(137, 17, 'pH', ink, 13) +
        rep(3, (j) => t(109, Y(7 * j) + 4, 7 * j, edge, 12, 'end')) +
        rep(5, (j) => t(X(10 * j), 169, j * 10, edge, 12.5)) +
        t(337, 186, '滴入体积 / mL', ink, 12, 'end') +
        (i === 2 ? curve(false) + curve(true) : curve(weak)) +
        dash(x, Y(h), x, 151, rust) +
        o(x, Y(h), 4, orange, white, 1.6) +
        p(`M${x + 4} ${Y(h)}h16v-6h9`, rust, 1.45) +
        label(295, Y(h) - 3, 'pH ' + h.toFixed(2), brick, 13) +
        (i === 2
          ? tag(162, 78, '醋酸', teal, 13, 43) + tag(181, 119, '盐酸', blue, 13, 44)
          : tag(276, 127, '计量点', brick, 13, 73, warm) + arrow(250, 111, x + 6, Y(h) + 6, rust, 1.4, 6))
      )
    },
    [
      ['滴定醋酸'],
      ['换成盐酸', '同浓度、同体积的盐酸与强碱恰好反应时，计量体积仍为 20.00 mL。25 ℃ 下，溶液 pH 为 7。'],
      [
        '叠加两条曲线',
        '比较两条曲线的突跃区。计量点横坐标相同，纵坐标不同。指示剂变色是观察到的终点，选变色范围要看它是否落在突跃区内。',
      ],
    ],
    197
  )
  fieldFigure(
    'C11-5',
    '除铁保铜，两个要求怎样同时满足',
    String.raw`已知 $\ce{Fe^3+}$ 降到规定残余浓度时 $\mathrm{pH}=3$，$\ce{Cu^2+}$ 在 $\mathrm{pH}=5$ 恰好饱和。要求铁达标、铜严格未饱和。`,
    (i) => {
      const x = (a) => 28 + 49 * (a - 1),
        z = i === 1 ? 5 : i === 2 ? 4 : 3
      const bar = (u, v, h, s, color, open) => {
        return (
          chip(x(u), h - 5, x(v) - x(u), 10, color) +
          o(x(u), h, 5, color, color) +
          o(x(v), h, 5, open ? white : color, color, 2) +
          t(30, h - 13, s, color, 13, 'start')
        )
      }
      return (
        grid(28, 31, 294, 120, 49, 120) +
        (z < 5 ? r(x(z), 19, x(5) - x(z), 132, '#dfefe5') : '') +
        bar(z, 7, 37, '铁达标', teal, false) +
        bar(1, 5, 86, '铜未饱和', blue, true) +
        arrow(18, 150, 339, 150, ink, 1.6) +
        t(341, 141, 'pH', ink, 12) +
        rep(7, (j) => t(x(j + 1), 171, 1 + j, edge, 13)) +
        dash(x(5), 94, x(5), 150, blue) +
        dash(x(z), 46, x(z), 150, teal) +
        tag(178, 128, z === 5 ? '没有交集' : `${z} ≤ pH < 5`, brick, 14, 111, i === 1 ? warm : white)
      )
    },
    [
      ['两个界限'],
      [
        '下限升到 5',
        '此时既要求 pH ≥ 5 又要求 pH < 5。右端空心表示不含 5，两个条件没有交集，仅调 pH 无法同时满足。',
      ],
      ['下限改为 4', '铁达标的区间从 4 开始，铜严格未饱和的区间仍到 5 为止。取交集得到 4 ≤ pH < 5。'],
    ]
  )
  fieldFigure(
    'C11-1',
    '电离分数和离子浓度分开看',
    String.raw`忽略水的电离。体积为 $V$ 时，12 份一元弱酸中有 3 份已电离。连在一起的两种球表示 $\ce{HA}$，分开的球表示游离的离子。`,
    (i) => {
      const n = i === 2 ? 4 : 3
      return (
        vessel(
          91,
          160,
          146,
          142,
          i ? 0.82 : 0.41,
          'water',
          rep(12, (j) => {
            const x = 17 + (j % 6) * 22,
              y = 142 - (i ? 69 : 34) + (j < 6 ? 0 : i ? 47 : 21)
            return j < n
              ? ball(x, y, 5, 'clay') + ball(x + 6, y - (i ? 30 : 16), 5, 'azure')
              : l(x - 3, y + 3, x + 3, y - 3, edge, 3) +
                  ball(x - 3, y + 3, 5.4, 'clay') +
                  ball(x + 3, y - 3, 5.4, 'azure')
          }),
          false
        ) +
        rep(
          2,
          (j) =>
            l(162, 102 - 58 * j, 174, 102 - 58 * j, edge, 1.2) +
            t(186, 106 - 58 * j, j ? '2V' : 'V', edge, 13)
        ) +
        key(221, 34, 'H⁺', 'clay') +
        key(287, 34, 'A⁻', 'azure') +
        t(276, 69, i === 0 ? '初始体积 V' : '体积 2V', edge) +
        tag(276, 101, n === 4 ? '4 份已电离' : '3 份已电离', pine, 13, 123, fog) +
        t(276, 136, i === 0 ? '3 / V' : i === 1 ? '3 / (2V)' : '4 / (2V)', brick, 15) +
        sub(276, 163, '单位体积的 H⁺', gray)
      )
    },
    [
      ['稀释前'],
      [
        '加水瞬间',
        String.raw`物质的量来不及变化，体积已经变为两倍，各溶质浓度减半，反应商减小。图中按 $12$ 份总量归一化。`,
      ],
      [
        '平衡右移',
        String.raw`新平衡时有 4 份电离，电离度从 $\tfrac14$ 增至 $\tfrac13$。体积变为两倍，$\ce{H+}$ 浓度从 $3/V$ 降至 $2/V$。`,
      ],
    ]
  )
})()
;
// field-cells.js
'use strict'
;(() => {
  const {
    ink,
    edge,
    gray,
    ivory,
    white,
    pine,
    teal,
    fog,
    ice,
    blue,
    brick,
    orange,
    rust,
    peach,
    honey,
    sun,
    rep,
    p,
    l,
    o,
    g,
    crisp,
    r,
    t,
    label,
    tag,
    chip,
    arrow,
    vec,
    ball,
    panel,
  } = islandInk

  const { vessel, bubbles, strip, clamp, daniell, colors, glass } = inkLab

  fieldFigure(
    'C06-2',
    '锌铜电池里，两条通路各传什么',
    String.raw`锌被氧化，电子沿导线从锌流向铜。$\ce{Cu^2+}$ 得到电子，在铜片上析出铜。`,
    (i) => daniell(i !== 2, 'Cu', 'Cu²⁺', ['e', 'ion', 'cut'][i]),
    [
      ['外电路'],
      [
        '盐桥',
        String.raw`锌极区新增 $\ce{Zn^2+}$，盐桥阴离子向锌极区移动。铜极区的 $\ce{Cu^2+}$ 被消耗，阳离子向铜极区移动。`,
      ],
      ['取走盐桥', '两槽之间失去离子通路。即使两端仍接着导线，电荷积累也会使持续电流很快趋近于零。'],
    ],
    163
  )
  function membrane(x, y, w, h, c = 'azure') {
    return strip(x, y, w, h, c) + rep(Math.floor(h / 9) - 1, (j) => r(x + 3, y + 6 + 9 * j, w - 6, 2, white))
  }
  function wire(a, b, y = 26, top = 44) {
    return (
      p(`M${a} ${top}V${y}H${b}V${top}`, ink, 3.6) +
      p(`M${a + 1} ${top}V${y - 1}H${b + 1}V${top}`, gray, 1.15)
    )
  }
  function bulbLoad(x = 180, y = 25) {
    return (
      o(x, y, 13, sun, edge, 2) +
      p(`M${x - 8} ${y - 8}l16 16m-16 0l16 -16`, edge, 1.9) +
      rep(6, (j) => g(x, y, l(0, -16, 0, -19, honey, 2), j * 60 + 30))
    )
  }
  fieldFigure(
    'C12-1',
    '氢氧燃料电池的电子和离子',
    String.raw`酸性膜让质子通过。负极 $\ce{H2 -> 2H+ + 2e-}$，正极 $\ce{O2 + 4H+ + 4e- -> 2H2O}$。`,
    (k) => {
      const c = k ? blue : teal
      return (
        wire(97, 263, 24, 62) +
        bulbLoad(180, 24) +
        arrow(108, 24, 145, 24, rust, 3) +
        arrow(213, 24, 250, 24, rust, 3) +
        t(126, 46, 'e⁻', brick, 14) +
        t(231, 46, 'e⁻', brick, 14) +
        vessel(180, 146, 240, 82, 0.91, k ? '#d4e7f7' : '#e2f6eb', '', false) +
        membrane(173, 52, 14, 92, k ? 'azure' : 'jade') +
        strip(90, 55, 14, 78) +
        strip(256, 55, 14, 78) +
        clamp(97, 49, 0.9) +
        clamp(263, 49, 0.9) +
        bubbles(79, 125, 6, blue) +
        bubbles(281, 125, 5, rust) +
        vec(18, 105, 68, 105, 'H₂', 36, 93, blue) +
        vec(341, 105, 292, 105, 'O₂', 325, 93, rust) +
        arrow(k ? 240 : 118, 109, k ? 118 : 240, 109, c, 3.2, 10) +
        tag(180, 93, k ? 'OH⁻' : 'H⁺', c, 15, 47) +
        tag(180, 134, k ? '阴离子膜' : '质子膜', ink, 12, 73) +
        t(96, 168, '负极 · 氧化', pine, 14) +
        t(264, 168, '正极 · 还原', brick, 14)
      )
    },
    [
      ['酸性介质'],
      [
        '碱性介质',
        String.raw`换成传导 $\ce{OH-}$ 的膜，迁移方向改变。负极 $\ce{H2 + 2OH- -> 2H2O + 2e-}$，正极 $\ce{O2 + 2H2O + 4e- -> 4OH-}$。`,
      ],
    ]
  )
  function source(x, y, right = true) {
    return g(
      x,
      y,
      panel(-34, -15, 68, 30, 'slate') +
        chip(-31, -12, 62, 24, ivory) +
        t(-20, 5, right ? '−' : '+', right ? blue : brick, 17) +
        t(20, 5, right ? '+' : '−', right ? brick : blue, 17) +
        p('M2 -9L-5 1H0L-2 9L5 -2H0Z', rust, 1, honey)
    )
  }
  fieldFigure(
    'C12-2',
    '锂离子在两极材料之间往返',
    String.raw`放电时，石墨一侧脱出 $\ce{Li+}$ 并失去电子。离子通过电解质和隔膜，电子经外电路流向磷酸铁一侧。`,
    (i) => {
      const back = !!i
      return (
        wire(62, 298, 26, 65) +
        (i ? source(180, 26) : bulbLoad(180, 26)) +
        rep(2, (j) => {
          let x = j ? 224 : 77
          return arrow(x + (i ? 58 : 0), 26, x + (i ? 0 : 58), 26, rust, 3) + t(x + 29, 17, 'e⁻', brick, 13)
        }) +
        vessel(180, 142, 302, 74, 1, ice, '', false) +
        membrane(175, 57, 10, 84) +
        rep(2, (j) => {
          const x = j ? 298 : 62,
            c = j ? 'clay' : 'slate'
          return (
            strip(x - 6, 57, 12, 78, c) +
            rep(4, (k) => panel(x - (j ? 40 : 0), 72 + k * 16, 40, 8, c)) +
            (i === j ? rep(3, (k) => ball(x + (j ? -24 : 24), 84 + k * 16, 4.5, 'jade')) : '') +
            tag(j ? 262 : 98, 49, i === j ? '氧化' : '还原', i === j ? brick : teal, 12, 48)
          )
        }) +
        tag(180, 93, 'Li⁺', pine, 15, 41) +
        arrow(i ? 249 : 111, 113, i ? 111 : 249, 113, teal, 3) +
        t(75, 165, i ? '石墨 · 阴极' : '石墨 · 负极', ink, 14) +
        t(275, 165, i ? '磷酸铁锂 · 阳极' : '磷酸铁锂 · 正极', ink, 14)
      )
    },
    [
      ['放电'],
      [
        '充电',
        String.raw`接通外电源，原负极接负端，得到电子成为阴极，$\ce{Li+}$ 回到石墨中。右边原正极接正端，失去电子成为阳极。`,
      ],
    ]
  )
  fieldFigure(
    'C12-3',
    '电解硫酸铜，两极怎样配电子',
    String.raw`用惰性电极，且 $\ce{Cu^2+}$ 足量。阴极 $\ce{Cu^2+ + 2e- -> Cu}$，阳极水放出氧气。通过 $4\ \mathrm{mol}$ 电子，理论上可析出 $2\ \mathrm{mol}$ 铜。`,
    (i) => {
      return (
        wire(91, 269, 24, 68) +
        source(180, 24) +
        arrow(134, 24, 103, 24, blue, 2.8) +
        arrow(258, 24, 227, 24, rust, 2.8) +
        t(120, 45, 'e⁻', blue, 13) +
        t(238, 45, 'e⁻', brick, 13) +
        vessel(180, 145, 254, 73, 0.78, 'cu', '', false) +
        strip(82, 51, 18, 80) +
        strip(260, 51, 18, 80, i ? 'clay' : 'slate') +
        clamp(91, 45, 0.87) +
        clamp(269, 45, 0.87) +
        crisp(
          r(79, 89, 4, 43, colors.copper) +
            r(99, 89, 4, 43, colors.copper) +
            r(80, 130, 22, 3, colors.copper) +
            rep(12, (j) => r(101, 91 + j * 3, 3 + (j % 3), 2, j % 2 ? peach : brick))
        ) +
        (i
          ? vec(250, 107, 209, 107, 'Cu²⁺', 229, 96, brick)
          : bubbles(246, 129, 8) + bubbles(285, 116, 6) + tag(232, 67, 'O₂', teal, 14, 38)) +
        arrow(185, 113, 119, 113, blue, 2.6) +
        label(149, 103, 'Cu²⁺', blue) +
        t(94, 169, '阴极 · 析铜', ink, 14) +
        t(254, 169, i ? '铜阳极 · 溶解' : '惰性阳极 · 水放电', ink, 14)
      )
    },
    [
      ['惰性阳极'],
      [
        '铜作阳极',
        String.raw`换成铜阳极。$\ce{Cu -> Cu^2+ + 2e-}$，恰好补充阴极消耗的铜离子。若电流效率均为 100%，两极质量变化量大小相同。`,
      ],
    ]
  )
  fieldFigure(
    'C12-4',
    '水膜下的钢铁为什么会锈蚀',
    String.raw`在中性水膜下，铁失去电子，氧气在另一部位接受电子。正极反应为 $\ce{O2 + 2H2O + 4e- -> 4OH-}$。`,
    (i) => {
      if (i === 2)
        return (
          wire(72, 276, 43, 84) +
          vessel(177, 159, 303, 77, 0.82, 'water', '', false) +
          strip(55, 68, 34, 75) +
          strip(243, 66, 66, 78, 'slate') +
          clamp(72, 62) +
          clamp(276, 60) +
          arrow(112, 43, 232, 43, orange, 2.9) +
          label(174, 29, 'e⁻', rust) +
          t(72, 112, 'Mg', ink) +
          label(143, 136, 'Mg²⁺', teal) +
          arrow(93, 120, 119, 120, teal) +
          t(276, 112, '钢', ink) +
          tag(164, 78, '牺牲阳极保护', pine, 14, 111, fog)
        )
      return (
        panel(20, 119, 320, 49, 'slate') +
        chip(190, 119, 96, 32, ink) +
        p('M32 118Q55 45 136 50C227 52 272 22 328 118Z', glass, 1.7, '#d2edee') +
        label(58, 45, '水膜', edge, 13) +
        l(72, 48, 96, 71, edge, 1.3) +
        label(47, 150, '铁', white, 14, 'middle', edge) +
        t(238, 141, '碳质区域', white, 13) +
        arrow(85, 142, 178, 142, sun, 3) +
        label(132, 160, 'e⁻', white, 14, 'middle', edge) +
        arrow(90, 117, 90, 91, teal, 2.6) +
        label(131, 87, 'Fe²⁺', pine) +
        (i
          ? bubbles(258, 95, 9) +
            label(288, 40, 'H₂', teal) +
            t(212, 88, 'H⁺', brick) +
            arrow(211, 93, 224, 115, rust)
          : arrow(258, 18, 241, 90, blue, 2.4) +
            label(279, 28, 'O₂', blue) +
            t(183, 83, 'OH⁻', teal) +
            arrow(216, 116, 199, 90, teal))
      )
    },
    [
      ['吸氧腐蚀'],
      [
        '析氢腐蚀',
        String.raw`换到强酸性且缺氧的条件，铁仍然氧化。正极接受电子的主要粒子改为质子，$\ce{2H+ + 2e- -> H2 ^}$。`,
      ],
      [
        '用镁保护',
        '较活泼的镁和钢直接电连接，同时接触电解质。镁作为负极优先溶解，钢得到电子，铁的氧化受到抑制。',
      ],
    ]
  )
})()
;
// field-structure.js
'use strict'
;(() => {
  const {
    ink,
    edge,
    gray,
    white,
    pine,
    teal,
    fog,
    ice,
    blue,
    brick,
    rust,
    warm,
    plum,
    lilac,
    rep,
    p,
    l,
    o,
    g,
    f,
    group,
    tint,
    r,
    dot,
    t,
    sub,
    label,
    tag,
    arrow,
    dim,
    brace,
    xy,
    ball,
    split,
  } = islandInk

  const { layout, positions, sharing, corners, edges, key } = inkCrystal
  const sharingPicture = (kind) => {
    const n = [kind === 3 ? 1 : 2, kind < 2 ? 2 : 1, kind === 0 ? 2 : 1]
    const len = kind === 0 ? 26 : kind === 1 ? 29 : 38
    const proj = ([x, y, z]) => [266 + len * (x + 0.47 * z), 82 - len * (y + 0.32 * z)]
    const local = (v, indices) => v.map((value, i) => value + indices[i] - n[i] / 2)
    let body = ''
    for (let k = n[2] - 1; k >= 0; k--)
      for (let j = n[1] - 1; j >= 0; j--)
        for (let i = n[0] - 1; i >= 0; i--) {
          const pos = [i, j, k]
          const at = (s) => proj(local(s, pos))
          const own = i + j + k === 0
          const part = edges
            .map(([a, b]) => l(...at(a), ...at(b), own ? teal : '#a4c3bd', own ? 1.55 : 1))
            .join('')
          body += group(
            (own
              ? tint(
                  0.45,
                  f('M' + [0, 1, 5, 7, 6, 2].map((i) => at(corners[i]).join(' ')).join('L') + 'Z', '#66c4aa')
                )
              : '') + part,
            'data-neighbour="' + pos.join('-') + '"'
          )
        }
    return body + dot(266, 82, 7, white) + ball(266, 82, 6, ['jade', 'clay', 'azure', 'iris'][kind])
  }
  fieldFigure(
    'C15-2',
    '同一个晶胞，四种位置怎样分摊',
    String.raw`先按位置分组。图中标出了全部 8 个顶点、12 条棱的中点、6 个面心和 1 个体心。请依次选中一类，看有几个晶胞共用。`,
    (i) => {
      const c = ['jade', 'clay', 'azure', 'iris']
      const { rack, atoms } = layout(19, 164, 111)
      const all = [8, 12, 6, 1]
      return (
        rack +
        atoms(c, { hide: i === 0 ? false : i - 1 }) +
        (i === 0
          ? rep(4, (j) => key(211, 48 + j * 34, `${positions[j]}　${all[j]} 个`, c[j], 14.5))
          : key(207, 35, `${positions[i - 1]}　${all[i - 1]} 个`, c[i - 1], 14) +
            sharingPicture(i - 1) +
            t(266, 134, i === 4 ? '全部归本胞' : `${sharing[i - 1]} 个晶胞共用`, gray, 13) +
            tag(
              266,
              158,
              ['8 × 1/8 = 1', '12 × 1/4 = 3', '6 × 1/2 = 3', '1 × 1 = 1'][i - 1],
              ink,
              15,
              133,
              fog
            ))
      )
    },
    [
      ['全部'],
      [
        '顶点',
        String.raw`过顶点的三个面把周围空间分成八份。每个顶点给一个晶胞 $\tfrac18$ 个，8 个顶点合计 1 个。`,
      ],
      [
        '棱心',
        String.raw`沿着棱看过去，四个晶胞围着一个点。每个棱心给本胞 $\tfrac14$ 个，12 个棱心合计 3 个。`,
      ],
      ['面心', String.raw`一个面隔开相邻的两个晶胞。每个面心给本胞 $\tfrac12$ 个，6 个面心合计 3 个。`],
      ['体心', '体心完全在晶胞内部，无需和相邻晶胞分摊。若题目给出占有率，还要乘实际平均占有率。'],
    ]
  )
  fieldFigure(
    'C15-3',
    '一个晶胞的质量除以它的体积',
    String.raw`以 $Z=4$、$M=60\ \mathrm{g/mol}$、$a=0.50\ \mathrm{nm}$ 为例。先分别算出一小格里的质量和体积，取 $N_{\mathrm A}\approx6.0\times10^{23}\ \mathrm{mol^{-1}}$。`,
    (i) => {
      const { rack, atoms } = layout(22, 141, 92)
      return (
        rack +
        atoms(['jade', null, 'jade']) +
        brace(22, 155, 114, i < 2 ? 'a = 0.50 nm' : '5.0 × 10⁻⁸ cm') +
        key(191, 33, '示例 · 面心立方') +
        tag(
          260,
          72,
          i === 0 ? '每胞等效 4 个原子' : '240 g ÷ (6 × 10²³)',
          teal,
          14,
          159,
          i === 2 ? white : fog
        ) +
        l(182, 91, 337, 91, edge, 1.6) +
        tag(260, 116, i < 2 ? '边长的三次方' : '1.25 × 10⁻²² cm³', rust, 14, 159, i === 1 ? white : warm) +
        t(260, 160, ['ρ = m / V', '质量 4.0 × 10⁻²² g', '密度 3.2 g/cm³'][i], ink, 14)
      )
    },
    [
      ['完整关系'],
      [
        '算质量',
        String.raw`每摩尔有 $N_{\mathrm A}$ 个原子。把一摩尔的质量除以 $N_{\mathrm A}$，再乘 4，得晶胞质量 $4.0\times10^{-22}\ \mathrm g$。`,
      ],
      [
        '算体积',
        String.raw`先把边长换成 $5.0\times10^{-8}\ \mathrm{cm}$，再立方。体积是 $1.25\times10^{-22}\ \mathrm{cm^3}$，密度为 $3.2\ \mathrm{g/cm^3}$。`,
      ],
    ]
  )
  fieldFigure(
    'C15-4',
    '找一列相切的球，沿球心连线看',
    String.raw`体心立方沿体对角线相切。两端各贡献一个半径，中间贡献一个直径，所以 $\sqrt3 a=4r$。`,
    (i) => {
      const { rack, diag, atoms } = layout(18, 145, 95)
      return (
        rack +
        diag(!i) +
        atoms(i ? ['jade', null, 'jade'] : ['jade', null, null, 'jade']) +
        brace(18, 157, 113, 'a') +
        sub(241, 29, '把相切的一列拉平看', edge) +
        rep(3, (j) => o(192 + 64 * j, 87, 32, j === 1 ? fog : ice, teal, 1.7)) +
        l(192, 87, 320, 87, rust, 2.5) +
        rep(5, (j) => dot(192 + 32 * j, 87, j % 2 ? 2.8 : 3.5, ink)) +
        rep(4, (j) => t(208 + 32 * j, 80, 'r', rust, 14)) +
        dim(192, 130, 320, 130, rust) +
        t(256, 158, i ? '√2 a = 4r' : '√3 a = 4r', ink, 16)
      )
    },
    [
      ['体心立方'],
      [
        '面心立方',
        String.raw`面心立方的顶点和面心沿同一条面对角线相切。沿一个正方形的对角线有 $\sqrt2 a=4r$，不能代入体对角线的长度。`,
      ],
    ]
  )
  fieldFigure(
    'C26-1',
    '金属位出现空缺，电荷由谁补回',
    String.raw`以 10 个 $\ce{O^2-}$ 为一组，从理想的 $\ce{MO}$ 出发。10 个 $\ce{M^2+}$ 正好提供 20 个单位正电荷。`,
    (i) => {
      const count = i ? 9 : 10,
        oxid = i === 2 ? 2 : 0
      return (
        key(27, 27, '氧离子', 'azure') +
        key(146, 27, '二价金属', 'jade') +
        key(269, 27, '三价金属', 'clay') +
        rep(10, (j) => {
          const x = 40 + 31 * j
          return (
            ball(x, 63, 12, 'azure') +
            sub(x, 90, '−2', blue) +
            (j >= count
              ? o(x, 115, 11, white, gray, 1.2) + t(x, 120, '空', gray, 13)
              : ball(x, 115, 12, j < oxid ? 'clay' : 'jade')) +
            (j >= count ? '' : sub(x, 144, j < oxid ? '+3' : '+2', j < oxid ? brick : teal))
          )
        }) +
        tag(
          180,
          171,
          ['正负电荷相抵', '假设价态不变，少 2 份正电荷', '两份 +2 变 +3，电荷重新平衡'][i],
          i === 1 ? brick : teal,
          13,
          248,
          i === 1 ? warm : fog
        )
      )
    },
    [
      ['理想组成'],
      ['缺一个金属', '先假设其余金属的价态不变，这样总正电荷从 20 减到 18。此图只表示暂时的计数缺口。'],
      [
        '恢复电中性',
        String.raw`把两份 $\ce{M^2+}$ 变为 $\ce{M^3+}$，就补足了两份正电荷。三价金属占实际金属数的 $\tfrac29$，分母要扣掉空位。`,
      ],
    ]
  )
  function diamond(cx, cy) {
    // Project four tetrahedral directions with one solid and one hatched bond.
    const v = [
      [-46, -27],
      [45, -34],
      [-31, 43],
      [39, 36],
    ]
    return g(
      cx,
      cy,
      l(...v[0], 0, 0, edge, 4) +
        l(...v[3], 0, 0, edge, 4) +
        p('M-37 38L0 -1L-25 46Z', teal, 1, teal) +
        rep(8, (i) => l(6 + i * 4.8, -4 - i * 4.23, 6 + i * 5.8, -4 - i * 3, gray, 1.85)) +
        rep(4, (i) => ball(...v[i], [10, 8, 12, 10][i], 'slate')) +
        ball(0, 0, 13, 'jade')
    )
  }
  function graphite(cx, cy, slide = false) {
    const pave = (y, dx, color) => {
      const atoms = new Map(),
        strokes = new Set()
      const mesh = rep(3, (j) => {
        const x = dx + (j - 1) * 36
        const hex = Array.from({ length: 6 }, (_, i) => {
          const [u, v] = xy(0, 0, 1, -30 + i * 60)
          const k = Math.round(x + u * 20.7846 + v * 8) + ',' + Math.round(y + v * 14)
          atoms.set(k, k.split(',').map(Number))
          return k
        })
        return rep(6, (i) => {
          const a = hex[i],
            b = hex[(i + 1) % 6],
            s = [a, b].sort().join(' ')
          if (strokes.has(s)) return ''
          strokes.add(s)
          return l(...atoms.get(a), ...atoms.get(b), color === 'slate' ? edge : teal, 2)
        })
      })
      return mesh + [...atoms.values()].map((pt) => ball(...pt, 3.8, color)).join('')
    }
    return g(
      cx,
      cy,
      pave(35, 0, 'slate') +
        pave(0, 5, 'slate') +
        pave(-35, slide ? 18 : 0, 'jade') +
        (slide ? arrow(-35, -61, 48, -61, rust, 2.4) : '')
    )
  }
  fieldFigure(
    'C15-1',
    '同是碳，连接成网的方式不同',
    '金刚石的每个碳与四个碳相连，构成三维共价网。石墨的每个碳在层内连接三个相邻碳，层与层之间容易相对滑动。',
    (i) => {
      return (
        diamond(85, 87) +
        split(174, 17, 150) +
        graphite(264, 84, i === 1) +
        label(84, 161, '金刚石 · 四面体局部', ink, 13) +
        label(264, 161, '石墨 · 层状结构', ink, 13)
      )
    },
    [
      ['比较结构'],
      [
        '推动一层',
        '石墨的片层内仍保持六元环。外力较容易使片层相对滑动，体现层内和层间作用的差别。图中只画局部原子。',
      ],
    ]
  )
  fieldFigure(
    'C15-5',
    '数配体，还是数与金属相连的原子',
    String.raw`图示 $\ce{[Cu(NH3)4]^2+}$ 的简化结构。四个氨分子各有一个 N 与 Cu 直接相连，配体数和配位数都为 4。`,
    (i) => {
      const at = (j) => xy(97, 92, 60, (j * 360) / (i ? 6 : 4) - 90)
      return (
        (i
          ? rep(2, (j) => {
              const v = j ? 4 : 1
              return p(`M${at(v).join(' ')}Q${j ? 5 : 189} 92 ${at(v + 1).join(' ')}`, plum, 4.2)
            })
          : '') +
        rep(i ? 6 : 4, (j) => l(97, 92, ...at(j), teal, 2.15)) +
        rep(i ? 6 : 4, (j) => {
          const [x, y] = at(j),
            chlor = i && j % 3 === 0
          return (
            o(x, y, i ? 13 : 19, chlor ? fog : i ? lilac : ice, chlor ? teal : i ? plum : blue, 1.6) +
            t(x, y + 5, chlor ? 'Cl' : i ? 'N' : 'NH₃', chlor ? pine : i ? plum : blue, 13)
          )
        }) +
        o(97, 92, 18, warm, rust, 1.6) +
        t(97, 97, i ? 'Co' : 'Cu', brick, 14, 'middle', 670) +
        split(186, 22, 138) +
        t(270, 43, i ? '2 个双齿配体' : '4 个单齿配体', ink) +
        t(270, 71, i ? '另有 2 个 Cl⁻' : '每个给 1 个 N', edge) +
        tag(270, 108, '配体数  4', teal, 14, 133, fog) +
        tag(270, 143, i ? '配位数  6' : '配位数  4', brick, 14, 133, warm)
      )
    },
    [
      ['单齿配体'],
      [
        '含双齿配体',
        String.raw`在 $[\mathrm{Co}(\mathrm{en})_2\mathrm{Cl}_2]^+$ 中，每条紫色连线代表同一乙二胺的两端。两个乙二胺和两个氯配体共提供 $2\times2+2=6$ 个配位原子。图中只示意连接关系。`,
      ],
    ]
  )
})()
;
// field-motion.js
'use strict'
;(() => {
  const {
    ink,
    edge,
    gray,
    light,
    line,
    pine,
    teal,
    brick,
    orange,
    rust,
    sun,
    rep,
    p,
    l,
    layer,
    r,
    sub,
    label,
    tag,
    dash,
    arrow,
    vec,
    dim,
    curve,
    ball,
    panel,
  } = islandInk
  const { coast, pier, rail, cart } = inkMachines

  fieldFigure(
    'P05-2',
    '同一时刻，两球在同一高度',
    '每隔 T 记录两球的位置。两球离起点的竖直落差之比均为 1∶4∶9，平抛球的水平间隔相同。',
    (stage) => {
      const d = stage === 1 ? 48 : 72,
        yo = 43,
        H = 117,
        ox = 101
      const x = (k) => ox + d * k,
        y = (k) => yo + (H * k * k) / 9
      const land = 167
      return (
        coast(land) +
        pier(0, land, 360, 17) +
        layer(
          'stand',
          panel(2, 50, 17, 117, 'slate') +
            rail(0, 49, 38, 7) +
            rail(71, 49, 101, 7) +
            r(74, 56, 6, 111, edge) +
            r(75, 56, 2, 110, light)
        ) +
        layer(
          'guides',
          rep(4, (i) => dash(43, y(i), x(i), y(i), i === 3 ? pine : '#578584', 1.2, '4 3')) +
            rep(3, (i) => dash(x(i + 1), yo, x(i + 1), y(i + 1), '#6c999c', 1.2, '3 4'))
        ) +
        curve((i) => [x(i), y(i)], 0, 3, teal, 2.25) +
        rep(
          4,
          (i) =>
            layer('drop-' + i, ball(43, y(i), 6.4, 'clay')) +
            layer('throw-' + i, ball(x(i), y(i), 6.4, 'jade'))
        ) +
        rep(3, (i) =>
          tag(116, y(i + 1) + 4, `${i === 0 ? '' : i + 1}T`, i < 2 ? edge : pine, 12, 28, '#f4faf3')
        ) +
        label(43, 24, '自由落体', brick) +
        (stage === 2 ? '' : label(97, 24, '平抛', pine)) +
        arrow(110, yo, x(1) - 5, yo, teal, 2.2) +
        label(119 + d * 0.3, yo - 7, stage === 1 ? '2v₀/3' : 'v₀', pine, 13) +
        (stage === 2
          ? rep(3, (i) => dim(x(i), 21, x(i + 1), 21, pine) + sub((x(i) + x(i + 1)) / 2, 15, 'Δx', pine))
          : tag(274, 23, '竖直初速度均为 0', ink, 13, 128)) +
        (stage === 1 ? dash(317, land - 27, 317, land, gray) + tag(302, land - 32, '原落点', gray, 12) : '')
      )
    },
    [
      ['同时释放'],
      ['减小初速', '只把平抛初速度减到原来的三分之二。落地时刻仍是 3T，水平射程缩短为原来的三分之二。'],
      ['比较间距', '相邻时刻的水平位移都为 v₀T，竖直方向每段新增的落差之比是 1∶3∶5。'],
    ]
  )
  fieldFigure(
    'P14-2',
    '两辆等质量小车对碰',
    '向右为正。动量守恒给出两车末速度之和为 2 m/s。粘在一起后，两车各以 1 m/s 向右运动。',
    (index) => {
      const contact = index === 1,
        elastic = index === 2
      const a = contact ? 150 : elastic ? 110 : 174,
        b = contact ? 210 : elastic ? 222 : 234
      return (
        rail(14, 65, 346) +
        rail(14, 159, 346) +
        cart(88, 65, 'jade', '甲') +
        cart(286, 65, 'clay', '乙') +
        tag(38, 21, '碰前', ink, 13, 44, '#e0eee9') +
        vec(119, 50, 203, 50, '+3 m/s', 162, 34, teal) +
        vec(255, 50, 227, 50, '−1 m/s', 235, 34, rust) +
        cart(a, 159, 'jade', '甲') +
        cart(b, 159, 'clay', '乙') +
        tag(38, 111, contact ? '接触' : '碰后', ink, 13, 44, '#e0eee9') +
        (contact
          ? vec(a, 122, a - 56, 122, '乙对甲', a - 28, 112, rust) +
            vec(b, 122, b + 56, 122, '甲对乙', b + 28, 112, teal) +
            p('M180 137l-5 -10 5 1 -3 -12 10 14 -6 -1 2 8', orange, 1.6, sun)
          : elastic
            ? vec(a - 31, 143, a - 59, 143, '−1 m/s', a - 55, 132, teal) +
              vec(b + 31, 143, b + 115, 143, '+3 m/s', b + 54, 125, rust)
            : vec(b + 31, 143, b + 59, 143, '+1 m/s', b + 33, 125, pine) +
              p('M191 125v-6h26v6', edge, 1.5) +
              label(204, 111, '粘连', gray, 13)) +
        l(17, 88, 343, 88, line, 1.2, '4 4')
      )
    },
    [
      ['粘在一起'],
      [
        '碰撞瞬间',
        '两车受到的相互作用力等大反向，作用时间相同。两个冲量在全系统中相消，单独一辆车的动量会改变。',
      ],
      ['弹性正碰', '改成完全弹性正碰。两车质量相同，动量和动能都守恒，碰后交换速度。'],
    ]
  )
})()
;
// probes.js
'use strict'
// Conditional prompts run on the same model in a lesson and on an expedition.
// A probe is feedback for the learner. It never marks a four-question lesson complete.
function probeRecord(m, i, key) {
  const bit = 1 << i
  const r = (db.probes[m.id] ??= { tries: 0, seen: 0, weak: 0 })
  r.tries++
  r.seen |= bit
  r.day = today()
  const right = key === (i === 5 ? grounds[m.id] : changeTask(m, i)).key
  logStudy(route === 'errors' ? 'check' : 'probe', right, 1, m.id[0])
  if (right) r.weak &= ~bit
  else r.weak |= bit
  save()
}
function probeOptions(task, order) {
  return `<div class="forecast-options${task.options.every((o) => o.length <= 8) ? ' short' : ''}" role="group" aria-label="选择你的判断">${order.map((k, i) => `<button type="button" data-forecast="${k}"><span class="forecast-key">${'ABCDEF'[i]}</span><span>${esc(task.options[k])}</span><span class="forecast-state"></span></button>`).join('')}</div>`
}
function markForecast(container, task, k) {
  for (const el of container.querySelectorAll('[data-forecast]')) {
    const i = +el.dataset.forecast
    el.disabled = true
    if (i === task.key || i === k) {
      const right = i === task.key
      el.classList.add(right ? 'valid' : 'invalid')
      el.querySelector('.forecast-state').innerHTML = icon(right ? 'check' : 'x', 17)
      el.setAttribute(
        'aria-label',
        plainMath(task.options[i]) + (i === k ? '，你的选择' : '') + (right ? '，正确' : '，错误')
      )
    }
  }
  return `<div class="change-response ${task.key === k ? '' : 'revise'}" role="status">
      <strong>${task.key === k ? '判断正确' : '再看这一步'}</strong><p>${esc(task.explanation)}</p></div>`
}
function mountProbe(el, id) {
  const m = changes[id]
  if (!m || !el) return
  const history = new Map()
  const order = shuffle(m.options.map((_, j) => j))
  const total = m.cases?.length || 1
  const find = (s) => el.querySelector(s)
  function answer(i, k, fresh) {
    const task = changeTask(m, i)
    if (fresh) probeRecord(m, i, k)
    history.set(i, k)
    const area = find('.forecast-reveal')
    area.innerHTML = markForecast(el, task, k)
    if (m.kind === 'curve') {
      const canvas = document.createElement('div')
      area.append(canvas)
      mountCurve(canvas, m)
    } else if (history.size >= total) {
      area.innerHTML += `<details class="solution comparenotes"><summary>并排看 ${total} 种情况${icon('down', 15)}</summary>
        <ol>${m.cases.map((c) => `<li><span>${esc(c.prompt)}</span><strong>${esc(m.options[c.key])}</strong></li>`).join('')}</ol></details>`
    }
    if (total > 1) {
      const pip = el.querySelector(`[data-probe-page="${i}"]`)
      pip.innerHTML = icon(k === task.key ? 'check' : 'x', 15)
      pip.classList.add(k === task.key ? 'solved' : 'unsolved')
      pip.setAttribute('aria-label', `第 ${i + 1} 种情况，${k === task.key ? '正确' : '需复习'}`)
    }
    const next = m.cases?.findIndex((_, j) => !history.has(j))
    const again = next >= 0
    const actions = document.createElement('div')
    actions.className = 'probe-tools'
    actions.innerHTML =
      `<button type="button" class="text retry">${icon('repeat', 16)}再试一次</button>` +
      (again
        ? `<button type="button" class="btn advance">下一种情况${icon('arrow', 16)}</button>`
        : btn('再辨一道' + icon('right', 16), 'ground:' + id, 'btn extra-check'))
    area.append(actions)
    actions.querySelector('.retry').onclick = () => {
      history.delete(i)
      display(i, true)
    }
    if (again) actions.querySelector('.advance').onclick = () => display(next, true)
    if (fresh) {
      const lead = area.querySelector('.change-response')
      lead.tabIndex = -1
      lead.focus({ preventScroll: true })
      if (lead.getBoundingClientRect().bottom > innerHeight - 30) lead.scrollIntoView({ block: 'center' })
    }
  }
  function display(i, focus = false) {
    const task = changeTask(m, i)
    el.innerHTML = `<div class="foreword">${
      total > 1
        ? `<div class="probe-tabs" aria-label="切换情况">${m.cases
            .map((c, j) => {
              const attempted = history.has(j),
                ok = history.get(j) === c.key
              return `<button type="button" data-probe-page="${j}" aria-label="第 ${j + 1} 种情况${attempted ? (ok ? '，正确' : '，需复习') : ''}" aria-pressed="${i === j}" class="${attempted ? (ok ? 'solved' : 'unsolved') : ''}">${attempted ? icon(ok ? 'check' : 'x', 15) : j + 1}</button>`
            })
            .join('')}</div>`
        : ''
    }<p>${esc(task.setup)}</p></div>
      <h3 class="probe-prompt" tabindex="-1">${esc(task.prompt)}</h3>
      ${probeOptions(task, order)}<div class="forecast-reveal"></div>`
    for (const b of el.querySelectorAll('[data-probe-page]'))
      b.onclick = () => display(+b.dataset.probePage, true)
    for (const b of el.querySelectorAll('[data-forecast]'))
      b.onclick = () => answer(i, +b.dataset.forecast, true)
    if (history.has(i)) answer(i, history.get(i), false)
    if (focus) {
      find('.probe-prompt').focus({ preventScroll: true })
      if (el.getBoundingClientRect().top < 15) el.scrollIntoView({ block: 'start' })
    }
  }
  display(0)
}
// A single fixed scale per experiment. The discontinuity of static/sliding friction is
// rendered with open and closed endpoints. Quantum numbers and wave orders stay discrete.
function chartGrid(m) {
  const { t, l, o, p, pic, teal, gray, rust, ink, white } = plateKit
  const vals = m.points.map((x) => m.fn(x))
  const minY = Math.min(...vals, 0),
    maxY = Math.max(...vals, 0)
  const span = maxY - minY
  const factor = 10 ** Math.floor(Math.log10(span / 4))
  const chunk =
    ([1, 1.5, 2, 2.5, 3, 4, 5, 6, 8, 10].find((x) => x * factor >= span / 4 - 1e-12) || 10) * factor
  const bottom = Math.floor(minY / chunk + 1e-10),
    top = Math.ceil(maxY / chunk - 1e-10)
  const xVal = (x) => 50 + (290 * (x - m.min)) / (m.max - m.min)
  const yVal = (y) => 30 + (126 * (top - y / chunk)) / (top - bottom)
  const title = (name, unit) => name + (unit ? ' (' + unit + ')' : '')
  let base = t(10, 17, title(m.y, m.yu), ink, 13, 'start') + t(349, 197, title(m.x, m.xu), ink, 13, 'end')
  for (let n = bottom; n <= top; n++) {
    const y = yVal(n * chunk)
    base +=
      l(50, y, 340, y, n === 0 ? gray : '#dfeae6', n === 0 ? 1.35 : 1) +
      t(43, y + 4, changeFmt(n * chunk), gray, 12, 'end')
  }
  let ticks = m.discrete
    ? m.points
    : Array.from({ length: 5 }, (_, i) => m.points[Math.round((m.count * i) / 4)])
  if (ticks.length > 8) {
    const stride = Math.ceil((ticks.length - 1) / 5)
    ticks = ticks.filter((_, i) => i % stride === 0 || i === m.count)
  }
  for (const x of [...new Set(ticks)]) {
    const xx = xVal(x)
    base +=
      l(xx, 30, xx, 156, x === 0 ? gray : '#dfeae6', x === 0 ? 1.3 : 1) + t(xx, 178, changeFmt(x), gray, 12)
  }
  const point = (x) => xVal(x).toFixed(2) + ' ' + yVal(m.fn(x)).toFixed(2)
  if (m.discrete) {
    base += m.points.map((x) => o(xVal(x), yVal(m.fn(x)), 3.5, teal, white, 1)).join('')
  } else {
    // Interpolate the underlying law, not screen positions. Include exact endpoints, vertices,
    // phase boundaries and instrument marks even on a 320 px-wide phone.
    const count = Math.max(192, m.count)
    const list = [
      ...new Set(
        m.points.concat(Array.from({ length: count + 1 }, (_, i) => m.min + (i * (m.max - m.min)) / count))
      ),
    ].sort((a, b) => a - b)
    if (m.jumpAt != null) {
      const a = m.jumpAt,
        b = list.filter((x) => x > a)
      const limit = m.fn(a + 1e-8)
      base +=
        p(
          'M' +
            list
              .filter((x) => x <= a)
              .map(point)
              .join('L'),
          teal,
          2.4
        ) + p('M' + xVal(a) + ' ' + yVal(limit) + 'L' + b.map(point).join('L'), teal, 2.4)
      base += o(xVal(a), yVal(m.fn(a)), 3, teal, teal) + o(xVal(a), yVal(limit), 3, white, teal)
    } else base += p('M' + list.map(point).join('L'), teal, 2.4)
  }
  return (x) => {
    const a = xVal(x),
      b = yVal(m.fn(x))
    const focus =
      l(a, b, a, 156, rust, 1.1, '4 3') +
      l(50, b, a, b, rust, 1.1, '4 3') +
      o(xVal(m.from), yVal(m.fn(m.from)), 4.1, white, teal, 1.8) +
      o(a, b, 5.6, rust, white, 1.9)
    return pic(
      m.x +
        '与' +
        m.y +
        '的关系，' +
        m.x +
        changeFmt(x, m.xu) +
        '时，' +
        m.y +
        '为' +
        changeFmt(m.fn(x), m.yu),
      base + focus,
      205
    )
  }
}

const probeScenes = Object.create(null)
function mountCurve(root, m) {
  let pos = m.points.indexOf(m.to)
  const slider = (id, k, label) =>
    `<button type="button" data-knob="${id}" class="ico" aria-label="${label}">${icon(k, 18)}</button>`
  const alt = probeScenes[m.id]
  const graph = chartGrid(m)
  let inScene = !!alt
  let time = alt?.at ?? 1,
    request = null
  const valueX = (x) => changeFmt(x, m.xu)
  const valueY = (x) => changeFmt(m.fn(x), m.yu)
  const seekPoints = m.points.filter((x) => valueY(x) !== valueY(m.from) && valueY(x) !== valueY(m.to))
  root.className = 'probe-board'
  root.innerHTML = `<div class="probe-rows">${
    alt
      ? `<div class="segments">
      <button type="button" class="active" data-chart="scene" aria-pressed="true">${esc(alt.title || '示意图')}</button>
      <button type="button" data-chart="graph" aria-pressed="false">关系图</button></div>`
      : '<strong>拖动滑杆，验证关系</strong>'
  }
    <div class="chart-tools"><button type="button" class="text" data-knob="from">原条件</button>
    <button type="button" class="text" data-knob="to">新条件</button></div></div>
    <div class="probe-canvas"></div>
    <div class="caption-row"><span class="scene-note"></span>
    <button type="button" data-knob="play" class="text">${icon('play', 16)}演示</button></div>
    <div class="probe-values"><div><span>${esc(m.x)}</span><b></b></div><div><span>${esc(m.y)}</span><b></b></div></div>
    <div class="probe-slider">${slider('minus', 'minus', '调小' + m.x)}
        <input type="range" aria-label="${esc(m.x)}" min="0" step="1" max="${m.count}" value="${pos}">
        ${slider('plus', 'next', '调大' + m.x)}</div>
    <div class="seek-row"><span></span><button class="text" type="button" data-knob="target">换个目标${icon('repeat', 15)}</button></div>`
  const find = (s) => root.querySelector(s)
  const knob = (s) => find('[data-knob="' + s + '"]')
  const range = find('input')
  const canvas = find('.probe-canvas')
  const [xOut, yOut] = root.querySelectorAll('.probe-values b')
  let target = null
  function checkTarget(x) {
    const row = find('.seek-row')
    row.hidden = target === null
    if (target == null) return
    const ok = valueY(x) === valueY(target)
    row.querySelector('span').innerHTML =
      (ok ? icon('check', 18) + '已找到　' : '试着调到　') + esc(m.y) + ' <b>' + esc(valueY(target)) + '</b>'
    row.classList.toggle('found', ok)
    row.setAttribute('role', 'status')
  }
  function setTarget() {
    const options = seekPoints.filter(
      (x) => valueY(x) !== valueY(m.points[pos]) && (target == null || valueY(target) !== valueY(x))
    )
    if (!options.length) return
    // Prioritise readable reading targets so the inverse challenge rewards reasoning.
    const score = (x) => {
      const y = m.fn(x),
        simple = (n) => [1, 2, 4, 10, 20, 100].findIndex((i) => Math.abs(n * i - Math.round(n * i)) < 1e-8)
      const cost = (n) => (simple(n) < 0 ? 7 : simple(n))
      return 2 * cost(y) + cost(x) - (Math.abs(y) < 1e-9 ? 5 : 0)
    }
    const best = Math.min(...options.map(score))
    const easy = options.filter((x) => score(x) <= best + 1)
    target = easy[Math.floor(Math.random() * easy.length)]
    checkTarget(m.points[pos])
  }
  function redraw(x) {
    const markup = inScene ? alt.draw(x, time) : graph(x)
    canvas.innerHTML = markup && typeof pixelFigures !== 'undefined' ? pixelFigures.transform(markup) : markup
    find('.scene-note').textContent = inScene
      ? typeof alt.note === 'function'
        ? alt.note(x, time)
        : alt.note || ''
      : '空心点为原条件，实心橙点为当前值。'
  }
  function update() {
    const x = m.points[pos]
    range.value = pos
    range.setAttribute('aria-valuetext', valueX(x) + '，' + m.y + valueY(x))
    xOut.textContent = valueX(x)
    yOut.textContent = valueY(x)
    knob('plus').disabled = pos >= m.count
    knob('minus').disabled = pos === 0
    knob('from').setAttribute('aria-pressed', x === m.from)
    knob('to').setAttribute('aria-pressed', x === m.to)
    knob('play').hidden = !inScene || !alt?.duration
    redraw(x)
    checkTarget(x)
  }
  function stop() {
    if (request !== null) cancelAnimationFrame(request)
    request = null
    knob('play').innerHTML = icon('play', 15) + (time >= 1 ? '再演示' : '演示')
  }
  function change(i) {
    pos = Math.max(0, Math.min(i, m.count))
    if (inScene && alt.duration) {
      stop()
      time = alt.at ?? 1
    }
    update()
  }
  knob('play').onclick = () => {
    if (request !== null) {
      stop()
      return
    }
    if (time >= 1) time = 0
    const start = performance.now() - time * alt.duration
    knob('play').innerHTML = icon('pause', 15) + '暂停'
    let last = 0
    function frame(now) {
      if (!root.isConnected || document.hidden || !root.clientHeight) {
        stop()
        return
      }
      time = Math.max(0, Math.min((now - start) / alt.duration, 1))
      if (time === 1 || now - last >= 1000 / 30) {
        last = now
        redraw(m.points[pos])
      }
      if (time === 1) stop()
      else request = requestAnimationFrame(frame)
    }
    request = requestAnimationFrame(frame)
  }
  for (const tab of root.querySelectorAll('[data-chart]'))
    tab.onclick = () => {
      stop()
      inScene = tab.dataset.chart === 'scene'
      for (const b of root.querySelectorAll('[data-chart]')) {
        b.setAttribute('aria-pressed', b === tab)
        b.classList.toggle('active', b === tab)
      }
      update()
    }
  knob('from').onclick = () => change(m.points.indexOf(m.from))
  knob('to').onclick = () => change(m.points.indexOf(m.to))
  knob('minus').onclick = () => change(pos - 1)
  knob('plus').onclick = () => change(pos + 1)
  knob('target').onclick = setTarget
  knob('target').hidden = new Set(seekPoints.map(valueY)).size < 2
  range.oninput = () => change(+range.value)
  let pointer = null
  const locate = (e) => {
    const a = canvas.querySelector('svg').getBoundingClientRect()
    change(Math.round(((((e.clientX - a.left) * 360) / a.width - 50) * m.count) / 290))
  }
  canvas.onpointerdown = (e) => {
    if (inScene || e.button !== 0 || pointer !== null) return
    canvas.setPointerCapture(e.pointerId)
    pointer = e.pointerId
    locate(e)
  }
  canvas.onpointermove = (e) => {
    if (e.pointerId === pointer) locate(e)
  }
  canvas.onpointerup =
    canvas.onpointercancel =
    canvas.onlostpointercapture =
      () => {
        pointer = null
      }
  setTarget()
  update()
}
handlers.ground = (id) => {
  const task = grounds[id]
  pop(
    '再辨一道 · ' + bySkill[id].name,
    `<div id="extraGround"><p class="probe-prompt">${esc(task.prompt)}</p>
       ${probeOptions(task, shuffle([0, 1, 2]))}<div class="ground-result"></div></div>`
  )
  const el = $('extraGround')
  for (const b of el.querySelectorAll('[data-forecast]'))
    b.onclick = () => {
      const k = +b.dataset.forecast
      probeRecord(changes[id], 5, k)
      const result = el.querySelector('.ground-result')
      result.innerHTML =
        markForecast(el, task, k) +
        `<div class="actions">${k !== task.key ? btn(icon('repeat', 16) + '再试一次', 'ground:' + id, 'text') : ''}${btn('返回讲解', 'close', 'btn')}</div>`
      result.tabIndex = -1
      result.focus()
    }
}
;
// study-measures.js
'use strict'
// 题面、读图、比较和串讲使用一致的单位排版。只处理当前容器的普通文本，不改数据、公式和图中坐标。
const keepStudyMeasures = (() => {
  // 复合单位先匹配，保留原文的正负号、千位分隔、有效数字、科学计数和大小写。
  const units = [
    'mol/(L·min)',
    'J/(g·℃)',
    'mL/mmol',
    'g/cm³',
    'kJ/mol',
    'g/mol',
    'mol/L',
    'L/mol',
    'kg·m/s',
    'kPa·L',
    'm³/s²',
    'm²/s²',
    'm/s²',
    'm/s',
    'km/s',
    'km/h',
    'mV/mm',
    'mm/mV',
    'V/N',
    'N·s',
    'J·s',
    'C/kg',
    'kW·h',
    'W·h',
    'A·h',
    'V⁻¹',
    'N⁻¹',
    'A⁻¹',
    'V²',
    'cm³',
    'cm²',
    'nm³',
    'm³',
    'm²',
    'kmol',
    'mmol',
    'mol',
    'mL',
    'L',
    'μC',
    'μA',
    'μs',
    'mA',
    'mV',
    'kV',
    'kΩ',
    'kPa',
    'Pa',
    'MeV',
    'eV',
    'THz',
    'Hz',
    'kW',
    'MW',
    'kJ',
    'MJ',
    'kN',
    'kg',
    'mg',
    'g',
    't',
    'km',
    'cm',
    'mm',
    'nm',
    'min',
    'ms',
    'm',
    's',
    'h',
    'A',
    'V',
    'N',
    'K',
    'W',
    'J',
    'C',
    'Ω',
    '℃',
    '°C',
    'T',
  ]
    .map((s) => s.replace(/[()]/g, '\\$&'))
    .join('|')
  // 图注常用普通空格作千位分隔。即使下一项是运算符，也要把整个数留在同一行。
  const grouped = /\d{1,3}(?:[, \u00a0\u202f]\d{3})+(?!\d)/
  const tail = /(?:\.\d+)?(?:[ \u00a0]?[×·][ \u00a0]?10[⁻⁺⁰¹²³⁴⁵⁶⁷⁸⁹]+|[⁰¹²³⁴⁵⁶⁷⁸⁹]+)?[ \u00a0\u202f]+/
  const number = '(?:' + grouped.source + '|\\d+)' + tail.source
  const pattern = new RegExp(
    '[+−-]?(?:' + number + '(?:' + units + ')(?![A-Za-z⁰¹²³⁴⁵⁶⁷⁸⁹])|' + grouped.source + ')',
    'g'
  )
  const skip =
    'svg,math,script,style,textarea,input,select,[contenteditable],.math-inline,.math-display,.katex,.study-measure'
  const filter = (node) => {
    if (node.nodeType === 1) return node.matches(skip) ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_SKIP
    return /\d/.test(node.data) && !/\$|\\[([]/.test(node.data)
      ? NodeFilter.FILTER_ACCEPT
      : NodeFilter.FILTER_SKIP
  }
  return (root) => {
    if (!root || root.matches?.(skip)) return
    const doc = root.ownerDocument
    const walker = doc.createTreeWalker(root, NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT, {
      acceptNode: filter,
    })
    const pending = []
    // 先收集再替换，不会重复处理新加的节点，也不重建按钮或答题控件。
    for (let el = walker.nextNode(); el; el = walker.nextNode()) {
      const matches = Array.from(el.data.matchAll(pattern))
      if (matches.length) pending.push([el, matches])
    }
    for (const [el, matches] of pending) {
      const part = doc.createDocumentFragment()
      let last = 0
      for (const match of matches) {
        const unit = doc.createElement('bdi')
        unit.className = 'study-measure'
        unit.textContent = match[0]
        part.append(el.data.slice(last, match.index), unit)
        last = match.index + match[0].length
      }
      part.append(el.data.slice(last))
      el.replaceWith(part)
    }
  }
})()
