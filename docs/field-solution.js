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
