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
    fog,
    ice,
    blue,
    brick,
    rust,
    warm,
    honey,
    sun,
    paint,
    pal,
    rep,
    p,
    l,
    o,
    g,
    f,
    crisp,
    tint,
    r,
    dot,
    bulb,
    t,
    sub,
    label,
    tag,
    dash,
    arrow,
    vec,
    dim,
    brace,
    grid,
    axis,
    curve,
    xy,
    tile,
    ball,
    panel,
    shelf,
  } = islandInk
  const { coast, fir, pier, rail, wheel, cart, auto, crate, walker, belt } = inkMachines

  function train(start, y, len, n = 3, color = 'jade', k = 1) {
    const w = (len / k + 2) / n - 2
    const [a, b, c, d, e] = pal(color)
    return g(
      start,
      y,
      rep(n, (j) => {
        const x = (w + 2) * j,
          last = j === n - 1,
          cells = Math.max(1, Math.floor((w - (last ? 17 : 10)) / 9))
        return g(
          x,
          0,
          crisp(
            (last
              ? f(`M0 -5V-22H${w - 10}v2h3v3h3v4h2v4h2v8H${w - 5}v-4Z`, ink) +
                f(`M1 -6V-20H${w - 11}v2h4v3h2v4h2v4h1v4h-3v-3Z`, ivory) +
                r(w - 11, -16, 5, 6, ink) +
                r(w - 9, -15, 3, 4, '#8bced1') +
                r(w - 9, -5, 5, 2, honey)
              : panel(0, -22, w, 17, 'slate') + r(2, -20, w - 4, 11, ivory) + r(2, -9, w - 4, 2, e)) +
              r(1, -11, w - (last ? 4 : 2), 4, b) +
              r(1, -10, w - (last ? 4 : 2), 2, d) +
              r(3, -22, w - 14, 2, c) +
              rep(
                cells,
                (i) =>
                  r(5 + 9 * i, -17, 7, 6, ink) +
                  r(6 + 9 * i, -16, 5, 4, '#a3dce0') +
                  r(6 + 9 * i, -16, 2, 2, white)
              ) +
              (!last
                ? r(w - 7, -18, 5, 11, b) +
                  r(w - 6, -17, 3, 9, d) +
                  r(w - 6, -16, 3, 4, ice) +
                  r(w - 1, -10, 4, 3, ink)
                : '') +
              wheel(7, -3, 3.1) +
              wheel(w - 10, -3, 3.1)
          )
        )
      }),
      0,
      k
    )
  }
  workFigure(
    'P01-1_0',
    '同一列车、短桥与两座城市。两行所用比例尺不同。',
    (i) => {
      return (
        coast(78) +
        crisp(rep(3, (j) => panel(52 + 120 * j, 80, 12, 11, 'slate'))) +
        rail(13, 77, 347, 6) +
        train(75, 77, 190, 3, 'jade', 1.45) +
        dim(75, 32, 265, 32, gray) +
        t(170, 24, '车长', ink, 13) +
        (i === 2
          ? dash(75, 35, 75, 89, rust, 1.5) +
            dash(265, 35, 265, 89, rust, 1.5) +
            arrow(269, 50, 318, 50, rust, 2.5) +
            label(300, 38, '出桥', brick, 13)
          : '') +
        r(0, 92, 360, 101, '#e7f2e1') +
        p('M26 154l61 -26 36 11 46 -11 82 18 62 -18', edge, 5.4) +
        p('M26 154l61 -26 36 11 46 -11 82 18 62 -18', ivory, 2.1, 'none', '5 4') +
        rep(2, (j) => fir(65 + 210 * j, 139, 0.86) + fir(82 + 215 * j, 128, 0.55)) +
        rep(
          2,
          (j) =>
            panel(14 + j * 284, 133 - 23 * j, 23, 24, 'sand') +
            r(23 + j * 284, 144 - 23 * j, 6, 13, ink) +
            t(33 + 279 * j, 178 - 19 * j, j ? '乙市' : '甲市', edge, 13)
        ) +
        (i === 1
          ? bulb(169, 128, 5.6, rust) + tag(169, 112, '用一点标位置', brick, 13, 101)
          : train(147, 130, 47, 2, 'jade', 0.53)) +
        tag(178, 174, i === 2 ? '过桥要区分车头与车尾' : '两地跨省', ink, 13, 181)
      )
    },
    [
      ['跨省行驶', '两座城市相隔很远。同一时刻，车头和车尾在地图上几乎重合，用一个点表示整列车就够了。'],
      ['通过短桥', '必须分清车头上桥、车尾下桥。题中一旦要分辨车身各点，就要保留车长。'],
    ],
    193
  )
  workFigure(
    'P01-1_1',
    '快递车从 −12 m 向东到 30 m，折返到 6 m。向东为正。',
    (i) => {
      const X = (x) => 40 + (x + 12) * 6.5
      return (
        coast(72) +
        rail(6, 72, 348, 8) +
        auto(i === 1 ? X(6) : X(-12), 70, 'jade', 0.86) +
        label(184, 24, '东为正方向', edge, 13) +
        arrow(241, 20, 298, 20, edge, 1.8) +
        rep(3, (j) => dash(X([-12, 6, 30][j]), 86, X([-12, 6, 30][j]), 147, gray)) +
        arrow(18, 147, 340, 147, ink, 1.65) +
        t(333, 135, 'x / m', ink, 13) +
        [-12, 0, 6, 30].map((x) => l(X(x), 143, X(x), 152, ink, 1.5) + t(X(x), 170, x, ink, 14)).join('') +
        (i === 1
          ? vec(X(-12), 110, X(6), 110, 'Δx = +18 m', 98, 102, rust) +
            tag(243, 111, '只连首尾', edge, 13, 86, fog)
          : arrow(X(-12), 98, X(30), 98, teal, 2.6) +
            arrow(X(30), 119, X(6), 119, rust, 2.6) +
            (i
              ? label(96, 94, '42 m', pine, 13) + label(230, 134, '24 m', brick, 13)
              : t(85, 118, '去程', pine, 13) + label(230, 134, '回程', brick, 13)))
      )
    },
    [
      ['连首尾', String.raw`位移只用终点和起点。$\Delta x=6-(-12)=+18\ \mathrm m$，正号表示向东。`],
      [
        '算路程',
        String.raw`东行 $42\ \mathrm m$，西行 $24\ \mathrm m$。路程是两段长度之和 $66\ \mathrm m$，不能用它代替位移。`,
      ],
    ],
    185
  )
  workFigure(
    'P01-1_2',
    '两列火车同向行驶。快车长 160 m，慢车长 120 m。',
    (i) => {
      const a = 119,
        b = 200,
        u = i === 2 ? b : 11
      return (
        rep(2, (j) => rail(5, j ? 140 : 65, 355, 7)) +
        train(a, 65, b - a, 2, 'jade', 0.97) +
        train(u, 140, 108, 3, 'clay', 0.94) +
        (i
          ? tag(159, 24, '慢车静止', pine, 13, 84, fog)
          : dim(a, 33, b, 33, edge) + t(159, 24, '120 m', edge, 13)) +
        vec(205, 54, 205 + (i ? 0 : 60), 54, i ? '0' : '20 m/s', 237, 43, teal) +
        (i === 0
          ? vec(a + 4, 129, a + 94, 129, '30 m/s', 166, 117, rust) + brace(11, 154, a, '160 m')
          : i === 1
            ? vec(a + 5, 129, a + 35, 129, '10 m/s', 151, 118, rust) + brace(11, 154, a, '160 m')
            : brace(u, 154, u + 108, '160 m')) +
        dash(i === 2 ? b : a, 41, i === 2 ? b : a, 151, ink, 1.35) +
        (i !== 2
          ? tag(94, 94, '快车头齐慢车尾', edge, 13, 122)
          : arrow(a, 96, b + 108, 96, rust, 2.5) +
            tag(248, 84, '相对移动 280 m', brick, 13, 140, warm) +
            dash(a, 66, a, 138, gray) +
            dash(b + 108, 96, b + 108, 144, gray))
      )
    },
    [
      [
        '换参照物',
        String.raw`以慢车为参照物，它的车头、车尾固定。快车相对慢车的速度是 $30-20=10\ \mathrm{m/s}$。`,
      ],
      [
        '完全超过',
        String.raw`末态快车尾对齐慢车头。一直盯着快车头，它相对慢车前进了 $120+160=280\ \mathrm m$，用时 $28\ \mathrm s$。`,
      ],
    ],
    187
  )
  workFigure(
    'P01-1_3',
    '列车长 120 m，依次记录车头到达站台西端、车头到达东端和车尾离开东端',
    (i) => {
      const x = 93,
        w = 170,
        L = 68
      return (
        rep(3, (j) => {
          const y = 46 + 57 * j,
            u = j === 0 ? x - L : j === 1 ? x + w - L : x + w
          return (
            shelf(x, y, x + w, 7, 'sand') +
            l(15, y, 346, y, edge, 1.8) +
            train(u, y, L, 2, 'jade', 0.78) +
            tag(46, y - 25, ['0 s', '15 s', '21 s'][j], ink, 13, 52) +
            (j >= 1 && i ? dot(u + L, y - 6, 3.6, rust) : '')
          )
        }) +
        t(x + 12, 18, '西端', edge, 13) +
        t(x + w - 12, 18, '东端', edge, 13) +
        dash(x, 21, x, 172, gray) +
        dash(x + w, 21, x + w, 172, gray) +
        (i === 1
          ? dash(x + w + L, 96, x + w + L, 160, gray) +
            dim(x + w, 117, x + w + L, 117, rust) +
            label(297, 94, '120 m', brick, 13) +
            label(270, 134, '多用 6 s', brick, 14)
          : i === 2
            ? brace(x, 174, x + w, '站台长 300 m', teal, 15) +
              arrow(x, 78, x + w, 78, teal, 2.5) +
              label(167, 70, '15 s', pine, 13)
            : t(180, 185, '车长 120 m', edge, 13))
      )
    },
    [
      [
        '看时间差',
        '车头到东端后，还要前进一整列车的长度，车尾才能离开东端。多出的 6 s 对应 120 m，速度为 20 m/s。',
      ],
      ['求站台长', '把研究对象缩小到车头。它从西端到东端运动了 15 s，站台长为 300 m。'],
    ],
    201
  )
  workFigure(
    'P01-1_4',
    '水平自动步道从西向东运行，旅客先向东走，再向西返回。两次相对步道速率相同。',
    (i) => {
      return (
        rep(2, (j) => {
          const y = 69 + j * 93,
            x = j ? 269 : 91,
            u = j ? x - 102 : x + 102
          return (
            belt(31, y, 329, 18) +
            walker(x, y, 1.15, j ? -1 : 1) +
            tag(j ? 321 : 40, y - 39, j ? '回程' : '去程', ink, 13, 47) +
            arrow(x, y - 31, u, y - 31, teal, 2.5) +
            label((x + u) / 2, y - 39, '相对步道 2 m/s', pine, 12) +
            arrow(157, y + 9, 208, y + 9, honey, 2.65) +
            (i === 1
              ? vec(
                  x,
                  y - 10,
                  x + (j ? -51 : 153),
                  y - 10,
                  j ? '地面 −1 m/s' : '地面 +3 m/s',
                  j ? 217 : 157,
                  y - 16,
                  rust
                )
              : tag(
                  j ? 100 : 271,
                  y - 14,
                  i === 2 ? (j ? '36 s' : '12 s') : '步道 1 m/s',
                  i === 2 ? brick : edge,
                  13,
                  90,
                  i === 2 ? warm : white
                ))
          )
        }) +
        dim(31, 93, 329, 93, gray) +
        label(180, 98, '36 m', edge, 13)
      )
    },
    [
      [
        '合速度',
        String.raw`向东取正。去程对地速度为 $2+1=3\ \mathrm{m/s}$，回程为 $-2+1=-1\ \mathrm{m/s}$。`,
      ],
      [
        '比时间',
        String.raw`去程用时 12 s，回程用时 36 s。平均速率为 $\frac{36+36}{12+36}=1.5\ \mathrm{m/s}$。`,
      ],
    ],
    190
  )
  workFigure(
    'P01-2_0',
    '直线上取向右为正，v 小于零，a 大于零。',
    (i) => {
      return (
        coast(91) +
        pier(0, 91, 360, 15) +
        arrow(208, 19, 320, 19, ink, 1.7) +
        label(181, 23, '正向', ink, 13) +
        auto(181, 89, 'jade', 1.13) +
        vec(138, 70, 57, 70, 'v < 0', 93, 56, teal) +
        vec(222, 70, 269, 70, 'a > 0', 246, 56, rust) +
        (i
          ? rep(3, (j) => {
              const x = 101 + j * 108
              return (
                arrow(x, 138, x - (82 - 31 * j), 138, teal, 2.8, 8) +
                t(x - 39, 164, ['初始', '过一段时间', '再过同样时间'][j], edge, 12)
              )
            })
          : t(180, 146, '时间段内 v 始终为负', edge, 14))
      )
    },
    [
      [
        '速度怎样变',
        '以恒定正加速度为例。下面三个速度箭头都向左，长度逐渐缩短。速度仍为负时，物体向负方向减速。',
      ],
    ],
    182
  )
  workFigure(
    'P01-2_1',
    '小球撞墙，入射和反弹的速度在同一直线上，向右取正。',
    (i) => {
      const wall =
        panel(303, 19, 31, 141, 'sand') +
        crisp(
          rep(
            7,
            (j) =>
              r(305, 34 + 17 * j, 27, 2, paint.sand[1]) +
              r(312 + (j % 2) * 9, 36 + 17 * j, 2, 15, paint.sand[1])
          )
        )
      return (
        wall +
        ball(290, 53, 13, 'clay') +
        ball(290, 127, 13, 'clay') +
        (i === 0
          ? vec(161, 53, 273, 53, '+8 m/s', 216, 38, teal) +
            vec(273, 127, 189, 127, '−6 m/s', 231, 114, rust) +
            t(63, 58, '撞前', edge) +
            t(63, 132, '反弹', edge) +
            tag(157, 90, '接触 0.02 s', edge, 14, 109, fog)
          : dash(137, 20, 137, 151, gray) +
            vec(137, 53, 249, 53, '+8 m/s', 194, 39, teal) +
            vec(137, 127, 53, 127, '−6 m/s', 99, 146, rust) +
            dash(249, 56, 249, 90, gray) +
            dash(53, 90, 53, 124, gray) +
            arrow(249, 90, 53, 90, blue, 2.8) +
            label(151, 80, 'Δv = −14 m/s', blue, 14))
      )
    },
    [
      [
        '起点对齐',
        String.raw`把两个速度箭头的起点放在一起。速度变化量从初速度末端指向末速度末端，向左。$\bar a=\frac{-14}{0.02}=-700\ \mathrm{m/s^2}$。`,
      ],
    ],
    173
  )
  function observation(x, txt, len1, len2, i) {
    return (
      coast(70) +
      rail(8, 70, 352, 8) +
      rep(3, (j) => {
        const X = [36, x, 324][j]
        return (
          cart(X, 70, j === 1 ? 'clay' : 'jade', '', 0.82) +
          label(X, 33, txt[j], ink, 13) +
          dash(X, 78, X, 122, gray)
        )
      }) +
      brace(36, 105, x, len1) +
      brace(x, 105, 324, len2) +
      (i ? arrow(36, 139, 324, 139, teal, 2.4) + dot(x, 139, 4, rust) : '')
    )
  }
  workFigure(
    'P01-2_2',
    '匀变速小车的三次等时曝光，依次前进 0.12 m、0.20 m。',
    (i) => {
      return (
        observation(144, ['0 s', '0.2 s', '0.4 s'], '0.12 m', '0.20 m', i) +
        (i
          ? tag(180, 164, '0.32 m ÷ 0.4 s = 0.8 m/s', teal, 14, 226, fog)
          : t(180, 158, '三帧来自同一辆小车', edge, 13))
      )
    },
    [
      [
        '跨两段取平均',
        String.raw`橙色小车对应的是时间中点，位置并不在正中。匀变速时，从首帧到末帧的平均速度正好等于 $0.2\ \mathrm s$ 时的瞬时速度。`,
      ],
    ],
    183
  )
  workFigure(
    'P01-2_3',
    '速度随时间按直线段连过 (0, 4)、(3, −2) 和 (5, −2)。',
    (i) => {
      const X = (m) => 48 + 52 * m,
        Y = (v) => 109 - 19 * v
      return (
        grid(48, 33, 260, 114, 52, 19) +
        (i ? f('M48 33L152 109H48Z', '#b9e8d2') + f('M152 109L204 147H308V109Z', '#f6ceb0') : '') +
        dash(48, 147, 308, 147) +
        dash(204, 109, 204, 147, gray) +
        dash(308, 109, 308, 147, gray) +
        axis(48, 109, 330, 11, '', '', 163, 23) +
        t(65, 20, 'v / (m·s⁻¹)', ink, 13, 'start') +
        t(344, 97, 't / s', ink, 13, 'end') +
        t(35, 37, '4', edge, 14) +
        t(32, 152, '−2', edge, 14) +
        t(35, 125, '0', edge, 14) +
        rep(2, (j) => t(X(3 + 2 * j), 100, j ? 5 : 3, edge, 14)) +
        p('M48 33L204 147H308', teal, 2.6) +
        [
          [0, 4],
          [3, -2],
          [5, -2],
        ]
          .map(([x, y]) => bulb(X(x), Y(y), 3.5, teal))
          .join('') +
        (i
          ? bulb(152, 109, 4, rust) +
            t(151, 98, '2', rust, 13) +
            (i === 1
              ? tag(234, 47, '2 s 时转向', brick, 14, 99, warm) +
                arrow(193, 53, 161, 104, rust, 1.6) +
                label(95, 101, 'v > 0', pine, 13) +
                label(250, 133, 'v < 0', brick, 13)
              : tag(237, 48, '总路程 9 m', pine, 14, 120, fog) +
                label(83, 100, '4 m', pine, 14) +
                label(253, 134, '4 m', brick, 14) +
                p('M189 122L161 151H146', brick, 1.4) +
                label(122, 156, '1 m', brick, 14))
          : '')
      )
    },
    [
      [
        '找转向点',
        String.raw`第一段斜率为 $-2\ \mathrm{m/s^2}$，在 $t=2\ \mathrm s$ 时过零。从这里切开，前后两块面积分别代表相反方向的运动。`,
      ],
      [
        '分块算路程',
        String.raw`平均速率用路程除以时间，三块面积都取正值。$\frac{4+1+4}5=1.8\ \mathrm{m/s}$。若问平均速度，分子改为 $4-1-4$。`,
      ],
    ],
    174
  )
  workFigure(
    'P01-2_4',
    '无人机水平飞行，速度从向东 6 m/s 变为向北 8 m/s，历时 2 s。',
    (i) => {
      const x = 95,
        y = 146,
        w = 90,
        h = 120
      const drone = (x, y) =>
        g(
          x,
          y,
          rep(4, (k) => {
            let u = (k % 2 ? 1 : -1) * 14,
              v = k < 2 ? -10 : 10
            return (
              l(0, 0, u, v, ink, 4) +
              o(u, v, 7.5, ice, edge, 1.6) +
              l(u - 5, v - 2, u + 5, v + 2, teal, 2.2) +
              dot(u, v, 2, ink)
            )
          }) +
            panel(-6, -9, 12, 18, 'jade') +
            r(-2, -8, 4, 2, sun)
        )
      return (
        grid(65, 26, 150, 120, 15, 15) +
        arrow(x, y, x + w, y, teal, 2.7) +
        arrow(x, y, x, y - h, blue, 2.7) +
        t(137, 169, '东 6 m/s', teal, 14) +
        t(54, 20, '北 8 m/s', blue, 14) +
        drone(283, 56) +
        p('M109 146V132H95', gray, 1.4) +
        tag(282, 97, '历时 2 s', edge, 13, 80, fog) +
        (i
          ? arrow(x + w, y, x, y - h, rust, 2.8, 10) +
            label(166, 84, 'Δv', brick) +
            t(277, 132, '|Δv| = 10 m/s', brick, 14) +
            sub(277, 156, '由初速指向末速', edge)
          : '')
      )
    },
    [
      [
        '连接两个末端',
        String.raw`把两个速度平移到同一起点。$\Delta\vec v$ 向西 6、向北 8，大小是 $10\ \mathrm{m/s}$。再除以 2 s，平均加速度大小为 $5\ \mathrm{m/s^2}$。`,
      ],
    ],
    185
  )
  function paper(x, y, w, h = 30) {
    return crisp(
      p(`M${x} ${y}h${w}l-4 7 4 8 -4 8 4 ${h - 23}h${-w}l4 -8 -4 -7 4 -7Z`, '#ae925e', 1.3, '#fff2cd') +
        l(x + 3, y + 2, x + w - 3, y + 2, ivory, 2) +
        l(x + 3, y + h - 2, x + w - 3, y + h - 2, '#e0c999', 1.5)
    )
  }
  workFigure(
    'P02-1_0',
    '相邻计数点之间还有四个点，打点频率为 50 Hz',
    (i) => {
      const X = (k) => 48 + k * 52
      return (
        tag(180, 24, '50 Hz', edge, 14, 82, fog) +
        paper(13, 61, 334) +
        rep(6, (j) => dot(X(j), 76, j % 5 ? 3.5 : 5.2, j % 5 ? ink : rust)) +
        rep(2, (j) => label(X(5 * j), 51, j ? 'B' : 'A', brick, 14)) +
        (i
          ? rep(5, (j) => dim(X(j), 110, X(j + 1), 110, teal) + t(X(j) + 26, 131, j + 1, teal, 14)) +
            tag(180, 160, '5 × 0.02 s = 0.10 s', pine, 14, 188, fog)
          : brace(X(0), 112, X(5), '相邻计数点 · T = ？'))
      )
    },
    [['数间隔', '频率给出每秒打点数，两点之间才是一个周期。6 个点围成 5 段，每段用时 0.02 s。']],
    179
  )
  workFigure(
    'P02-1_1',
    '匀加速小车连续两段用时各 0.2 s，位移分别为 10 cm、18 cm',
    (i) => {
      return (
        observation(36 + (288 * 10) / 28, ['0 s', '0.2 s', '0.4 s'], '10 cm', '18 cm', false) +
        (i
          ? dim(36, 144, 36 + (288 * 10) / 28, 144, teal) +
            dim(36 + (288 * 10) / 28, 144, 36 + (288 * 20) / 28, 144, teal) +
            dim(36 + (288 * 20) / 28, 144, 324, 144, rust) +
            label(282, 164, '多 8 cm', brick)
          : t(180, 155, '等时间隔', edge, 13))
      )
    },
    [
      [
        '比较两段',
        String.raw`把第一段的长度平移到第二段上。多出 $8\ \mathrm{cm}$，满足 $\Delta x=aT^2$，代入时先化为 $0.08\ \mathrm m$。`,
      ],
    ],
    181
  )
  function gate(x, y) {
    return (
      panel(x - 10, y - 56, 20, 6, 'slate') +
      panel(x - 7, y - 52, 14, 26, 'slate') +
      r(x - 4, y - 47, 8, 12, ink) +
      r(x - 3, y - 44, 6, 5, '#fb846b') +
      p(`M${x - 7} ${y - 50}h-9v52h25`, edge, 4) +
      dot(x, y - 41, 2, sun)
    )
  }
  workFigure(
    'P02-1_2',
    '宽 1 cm 的遮光片先后通过两光电门，两门相距 1.2 m。',
    (i) => {
      return (
        rail(13, 115, 347) +
        shelf(16, 131, 344, 8, 'slate') +
        rep(2, (j) => {
          const x = j ? 269 : 91
          return (
            gate(x, 115) +
            cart(x, 115, 'jade', '', 0.94) +
            r(x - 4, 65, 8, 24, ink) +
            r(x - 3, 65, 2, 24, gray) +
            l(x - 15, 74, x + 15, 74, rust, 2.2, '3 3') +
            tag(x, 20, j ? '0.005 s' : '0.010 s', edge, 14, 84, fog) +
            (i ? vec(x + 7, 44, x + 7 + 30 * (j + 1), 44, j ? '2 m/s' : '1 m/s', x - 24, 48, teal) : '')
          )
        }) +
        brace(91, 155, 269, '1.2 m') +
        (i === 2
          ? tag(180, 88, '无全程时间', brick, 13, 103, warm)
          : p('M96 65L129 48H194', gray, 1.3) + t(169, 42, '宽 1 cm', edge, 13))
      )
    },
    [
      [
        '求两处速率',
        String.raw`遮光片很窄，以遮光期间的平均速度近似瞬时速度。两次分别用 $0.01\ \mathrm m$ 除以遮光时间，得到 $1$ 和 $2\ \mathrm{m/s}$。`,
      ],
      [
        '消去时间',
        String.raw`遮光时间不等于两门之间的运行时间。已知两端速度和间距，用 $a=\frac{2^2-1^2}{2\times1.2}\ \mathrm{m/s^2}$。`,
      ],
    ],
    188
  )
  workFigure(
    'P02-1_3',
    '纸带上四段等时位移为 2、4、6、8 cm，每个计数间隔含 5 个周期。',
    (i) => {
      const X = (k) => 27 + 15.3 * (0.2 * k + 0.04 * k * k)
      return (
        tag(
          180,
          21,
          i === 2 ? '实际 48 Hz' : '标称 50 Hz',
          i === 2 ? brick : edge,
          14,
          132,
          i === 2 ? warm : fog
        ) +
        paper(7, 59, 346) +
        rep(21, (k) => dot(X(k), 74, k % 5 ? 1.5 : 3.7, k % 5 ? ink : rust)) +
        rep(5, (j) => t(X(j * 5), 50, 'ABCDE'[j], ink, 13) + dash(X(j * 5), 85, X(j * 5), 112, gray)) +
        rep(4, (j) => brace(X(j * 5), 108, X(j * 5 + 5), j * 2 + 2, edge, 17)) +
        t(337, 130, 'cm', gray, 12) +
        (i
          ? tag(
              180,
              161,
              i === 1 ? '每相邻两段相差 0.02 m' : 'T = 5 / 48 s > 0.10 s',
              i === 2 ? brick : pine,
              14,
              225,
              i === 2 ? warm : fog
            )
          : t(180, 161, '每 5 个周期选一个计数点', edge, 13))
      )
    },
    [
      [
        '按标称频率',
        String.raw`位移逐段多 $0.02\ \mathrm m$。计数间隔为 $5/50=0.1\ \mathrm s$，算得 $a=2\ \mathrm{m/s^2}$。图中只比较同一条纸带的时间换算。`,
      ],
      [
        '用实际频率',
        String.raw`点距不变。实际每段时间更长，按 $50\ \mathrm{Hz}$ 计算时分母偏小。真实加速度是 $2\times(48/50)^2=1.8432\ \mathrm{m/s^2}$。`,
      ],
    ],
    180
  )
  workFigure(
    'P02-1_4',
    '滑块在 AB、BC 之间分别走了 1 m 和 3 m，用时 1 s 和 1.5 s',
    (i) => {
      const X = (k) => 40 + 112 * k
      return (
        rail(13, 73, 347) +
        rep(3, (j) => {
          const x = [40, 110, 320][j]
          return panel(x - 4, 49, 8, 24, 'slate') + t(x, 41, 'ABC'[j], ink, 14) + r(x - 3, 55, 6, 4, sun)
        }) +
        brace(40, 22, 110, '1 m', edge, -6) +
        brace(110, 22, 320, '3 m', edge, -6) +
        label(75, 67, '1 s', pine, 14) +
        label(215, 67, '1.5 s', pine, 14) +
        (i
          ? arrow(24, 137, 337, 137, ink, 1.65) +
            [0, 1, 2.5]
              .map((m) => l(X(m), 132, X(m), 143, ink, 1.5) + t(X(m), 161, m + ' s', edge, 13))
              .join('') +
            [0.5, 1.75]
              .map((k, j) => bulb(X(k), 137, 4, rust) + label(X(k), 121, `${j + 1} m/s`, brick, 13))
              .join('') +
            dim(X(0.5), 108, X(1.75), 108, teal) +
            label((X(0.5) + X(1.75)) / 2, 103, '1.25 s', teal, 13)
          : tag(180, 131, '两段用时不等', edge, 14, 135, fog))
      )
    },
    [
      [
        '另画时间轴',
        String.raw`两段平均速度分别对应 $0.50\ \mathrm s$、$1.75\ \mathrm s$ 时刻。取这两个中间时刻之差，得 $a=(2-1)/1.25=0.8\ \mathrm{m/s^2}$。`,
      ],
    ],
    176
  )
  // Vectors are independent of the scale of the car/bicycle sprites.
  function bike(x, y) {
    const frame = p('M-18 -11L-9 -27L1 -11H-18M1 -11L14 -29H-9M-9 -27L-10 -32M19 -11L11 -35H16', rust, 3)
    return g(
      x,
      y,
      rep(2, (j) => {
        const u = j ? 19 : -18
        return o(u, -11, 10, ice, ink, 2) + rep(6, (k) => l(u, -11, ...xy(u, -11, 9, 60 * k), light, 1.2))
      }) +
        frame +
        l(-16, -33, -7, -33, ink, 3) +
        dot(1, -11, 3.8, ink) +
        l(1, -11, 5, -6, teal, 2) +
        l(2, -6, 8, -6, edge, 2)
    )
  }
  workFigure(
    'P02-2_0',
    '自行车初速度 8 m/s，向右运动并以 2 m/s² 减速，停车后静止。',
    (i) => {
      return (
        coast(69) +
        rail(0, 69, 360, 8) +
        bike(i ? 240 : 57, 69) +
        (i
          ? tag(159, 34, '已停稳', ink, 14, 77)
          : vec(92, 38, 178, 38, '8 m/s', 132, 25, teal) +
            vec(138, 58, 100, 58, 'a = −2 m/s²', 210, 62, rust)) +
        (i
          ? grid(48, 98, 264, 60, 44, 30) +
            f('M48 98L224 158H48Z', '#b9ebd4') +
            axis(48, 158, 335, 84, '', '') +
            t(96, 93, 'v / (m·s⁻¹)', ink, 12) +
            t(337, 144, 't / s', ink, 12) +
            p('M48 98L224 158H312', teal, 2.75) +
            t(33, 106, '8', edge, 13) +
            [0, 4, 6].map((j) => t(48 + j * 44, 178, j, edge, 13)).join('') +
            tag(270, 113, 'v = 0', teal, 14, 61, fog) +
            label(104, 148, '16 m', pine, 14)
          : arrow(44, 137, 321, 137, ink, 1.6) +
            dim(52, 137, 305, 137) +
            t(52, 159, '0', edge) +
            t(305, 159, '6 s', edge) +
            t(180, 118, '这段时间内走了多远？', edge, 14))
      )
    },
    [
      [
        '先求停车时刻',
        String.raw`只需 $8/2=4\ \mathrm s$ 就停了。余下两秒速度为零，图线上只有前 4 s 的三角形贡献面积。`,
      ],
    ],
    192
  )
  const stopping = () => {
    return (
      grid(41, 45, 270, 112, 54, 28) +
      axis(41, 157, 330, 23, '', '', 161, 24) +
      t(55, 20, 'v / (m·s⁻¹)', ink, 13, 'start') +
      t(344, 145, 't / s', ink, 13, 'end') +
      t(30, 50, 20, edge, 13, 'end') +
      t(28, 173, '0', edge, 13)
    )
  }
  workFigure(
    'P02-2_1',
    '司机先以 20 m/s 行驶 0.5 s，再以 5 m/s² 开始刹车，直至停止。',
    (i) => {
      if (i === 0)
        return (
          coast(107) +
          pier(0, 107, 360, 15) +
          auto(51, 105, 'jade', 0.83) +
          vec(84, 87, 141, 87, '20 m/s', 112, 72, teal) +
          dash(150, 40, 150, 148, edge) +
          auto(191, 105, 'clay', 0.83) +
          vec(238, 67, 176, 67, '5 m/s²', 205, 55, rust) +
          tag(83, 26, '反应 0.5 s', pine, 13, 104) +
          tag(242, 26, '刹车至停', brick, 13, 110) +
          dot(310, 74, 15, rust) +
          l(301, 74, 319, 74, white, 4) +
          r(308, 89, 4, 18, ink) +
          brace(51, 143, 290, '总距离 ？', edge)
        )
      return (
        stopping() +
        f('M41 45H68V157H41Z', '#b4eacf') +
        f('M68 45L284 157H68Z', '#ffdfbf') +
        p('M41 45H68L284 157H311', teal, 2.65) +
        dash(68, 45, 68, 157, edge) +
        t(69, 175, '0.5', edge, 12) +
        t(284, 175, '4.5', edge, 12) +
        label(129, 140, '40 m', brick, 14) +
        p('M54 88L101 61H150', edge, 1.4) +
        label(143, 56, '10 m', pine, 14) +
        tag(262, 54, '制动 4 s', brick, 14, 98, warm)
      )
    },
    [
      [
        '分段看面积',
        String.raw`反应阶段是矩形，距离为 $20\times0.5=10\ \mathrm m$。制动阶段是三角形，底为 $20/5=4\ \mathrm s$，距离 $40\ \mathrm m$。`,
      ],
    ],
    190
  )
  function approach(v1, v2, gap, a, diff = false) {
    return (
      coast(92) +
      rail(0, 92, 360) +
      auto(57, 90, 'clay', 1.1) +
      auto(285, 90, 'jade', 1.1) +
      vec(32, 52, 32 + 3.4 * v1, 52, v1 + ' m/s', 60, 35, rust) +
      vec(262, 52, 262 + 3.4 * v2, 52, v2 + ' m/s', 280, 35, teal) +
      brace(diff ? 92 : 57, 122, diff ? 250 : 285, gap + ' m', edge) +
      dash(diff ? 92 : 57, 87, diff ? 92 : 57, 123, gray) +
      dash(diff ? 250 : 285, 87, diff ? 250 : 285, 123, gray) +
      tag(180, 172, a, ink, 13, 315, fog)
    )
  }
  workFigure(
    'P02-2_2',
    '后车以 22 m/s 开始减速，前车匀速 12 m/s，初始相距 32 m。车辆视为质点。',
    (i) => {
      if (!i) return approach(22, 12, 32, '后车以 2 m/s² 减速，前车匀速')
      const X = (k) => 43 + 28 * k,
        Y = (v) => 164 - v * 6
      return (
        grid(43, 32, 280, 132, 70, 33) +
        axis(43, 164, 342, 13, '', '', 169, 25) +
        t(61, 21, 'v / (m·s⁻¹)', ink, 13, 'start') +
        t(335, 182, 't / s', ink, 13, 'end') +
        f('M43 32L183 92H43Z', '#ffdaba') +
        (i === 2 ? f('M183 92H323V152Z', '#c3ebd9') : '') +
        l(43, 32, 323, 152, rust, 2.5) +
        l(43, 92, 323, 92, teal, 2.5) +
        dash(X(5), Y(12), X(5), 164, ink) +
        bulb(X(5), Y(12), 4, rust) +
        [12, 22].map((v) => t(32, Y(v) + 4, v, edge, 13, 'end')).join('') +
        t(29, 179, '0', edge, 13) +
        t(183, 183, '5', edge, 13) +
        tag(249, 36, '同速 12 m/s', teal, 14, 115, fog) +
        arrow(218, 46, 187, 85, teal, 1.6) +
        label(87, 80, i === 2 ? '25 m' : '靠近', brick, 14) +
        (i === 2
          ? label(284, 112, '远离', pine, 13) + tag(109, 134, '还剩 7 m', pine, 14, 98, fog)
          : label(125, 49, '后车', brick, 13) + label(297, 83, '前车', teal, 13))
      )
    },
    [
      [
        '确定最近时刻',
        String.raw`只有后车比前车快，间距才会继续缩短。两条速度图线的交点满足 $22-2t=12$，得到 $t=5\ \mathrm s$。`,
      ],
      [
        '求相对位移',
        String.raw`前 5 s，后车多走 $\tfrac12\times10\times5=25\ \mathrm m$，小于原间距。之后前车更快，最小间距是 $32-25=7\ \mathrm m$。`,
      ],
    ],
    196
  )
  workFigure(
    'P02-2_3',
    '两车净间距 25 m。前车立即刹车，后车先反应 1 s 再刹车。',
    (i) => {
      if (!i) return approach(20, 12, 25, '后车减速度 5 m/s²　前车减速度 3 m/s²', true)
      return (
        stopping() +
        (i === 1
          ? f('M41 45H95L311 157H41Z', '#ffe2c4') + f('M41 89.8L257 157H41Z', '#b7e7d5')
          : f('M41 45H95L311 157H257L41 89.8Z', '#fbd2b5')) +
        p('M41 45H95L311 157', rust, 2.6) +
        p('M41 89.8L257 157H311', teal, 2.5) +
        dash(95, 45, 95, 157, edge) +
        [1, 4, 5].map((j) => t(41 + 54 * j, 175, j, edge, 13)).join('') +
        t(30, 94, 12, edge, 13, 'end') +
        (i === 1
          ? tag(240, 41, '后车 60 m', brick, 14, 100, warm) +
            arrow(207, 47, 150, 68, rust, 1.4) +
            label(103, 141, '前车 24 m', pine, 13)
          : tag(242, 42, '最多追近 36 m', brick, 14, 129, warm) +
            label(152, 107, '速度差', ink, 13) +
            sub(208, 19, '按计划制动', gray))
      )
    },
    [
      [
        '各算停车距离',
        String.raw`先按各自的计划画图。前车 4 s 停，后车先匀速 1 s 再减速 4 s。两条线下的面积分别是 $24\ \mathrm m$ 和 $60\ \mathrm m$。`,
      ],
      [
        '看差值的符号',
        String.raw`后车停车前始终比前车快，间距只会缩小。避免相撞要求初始净间距大于 $60-24=36\ \mathrm m$，等于 36 m 恰好接触。图线表示各自计划，实际 25 m 会提前相撞。`,
      ],
    ],
    190
  )
  workFigure(
    'P02-2_4',
    '甲从静止加速到 8 m/s 后匀速，乙在前方 8 m 处以 6 m/s 匀速前进。',
    (i) => {
      if (!i)
        return (
          coast(106) +
          pier(0, 106, 360, 14) +
          walker(65, 106, 1.85) +
          walker(233, 106, 1.85) +
          vec(86, 76, 173, 76, 'a = 2 m/s²', 131, 60, rust) +
          vec(251, 76, 317, 76, '6 m/s', 285, 60, teal) +
          label(65, 39, '甲', brick, 15) +
          label(233, 39, '乙', teal, 15) +
          brace(65, 140, 233, '8 m') +
          sub(175, 181, '甲的最大速度 8 m/s')
        )
      const X = (k) => 39 + 24 * k,
        Y = (x) => 165 - 1.67 * x
      return (
        grid(39, Y(80), 288, 133.6, 48, 26.72) +
        axis(39, 165, 346, 9, '', '', 170, 26) +
        t(57, 19, 'x / m', ink, 13, 'start') +
        t(320, 153, 't / s', ink, 13, 'end') +
        curve((k) => [X(k), Y(k * k)], 0, 4, rust, 2.6) +
        l(X(4), Y(16), X(12), Y(80), rust, 2.6) +
        l(X(0), Y(8), X(12), Y(80), teal, 2.5) +
        dash(X(4), Y(32), X(4), 165, gray) +
        dim(X(4), Y(32), X(4), Y(16), ink, 5) +
        bulb(X(4), Y(16), 3.7, rust) +
        bulb(X(4), Y(32), 3.7, teal) +
        t(135, 183, '4', edge, 13) +
        t(28, 182, '0', edge, 13) +
        t(25, 155, '8', edge, 13) +
        (i === 1
          ? tag(106, 78, '还差 16 m', brick, 13, 102, warm) +
            arrow(115, 84, 133, 127, brick, 1.45) +
            label(182, 128, '甲', brick, 13) +
            label(180, 81, '乙', teal, 13)
          : tag(146, 48, '再跑 8 s', pine, 14, 105, fog) +
            label(293, 22, '追上', teal, 13) +
            bulb(X(12), Y(80), 4, teal) +
            dash(X(12), Y(80), X(12), 165, gray) +
            t(327, 183, 12, edge, 13))
      )
    },
    [
      [
        '在限速处分段',
        String.raw`横坐标是时间，纵坐标是位置。甲在 $4\ \mathrm s$ 达到最高速度，位置为 $16\ \mathrm m$，此刻乙的位置为 $32\ \mathrm m$，还没追上。`,
      ],
      [
        '用相对速度',
        String.raw`之后两人均匀速，位置差每秒缩小 2 m。剩余 $16\ \mathrm m$ 需要 8 s，所以从起跑到追上共用 12 s。`,
      ],
    ],
    196
  )
  workFigure(
    'P02-3_0',
    '真空管内两球质量不同，同高、同时、由静止释放。',
    (i) => {
      const h = 34 + i * 78
      return (
        crisp(
          r(33, 13, 150, 149, ink) +
            r(35, 15, 146, 145, '#bbe5e4') +
            r(43, 15, 130, 145, '#e6f8f5') +
            r(37, 15, 4, 144, white) +
            r(47, 17, 2, 139, white) +
            panel(26, 9, 164, 11, 'slate') +
            panel(26, 159, 164, 11, 'slate')
        ) +
        dash(51, 34, 171, 34, gray) +
        (i ? dash(51, h, 171, h, gray) : '') +
        rep(2, (j) => {
          const x = 72 + j * 65
          return (
            (i
              ? dash(x, 38, x, h, gray) +
                tint(0.33, ball(x, 34, j ? 10 : 7, j ? 'clay' : 'jade')) +
                arrow(x, h + 12, x, h + 40, teal, 2.5)
              : '') + ball(x, h, j ? 10 : 7, j ? 'clay' : 'jade')
          )
        }) +
        t(268, 43, '真空环境', ink, 15) +
        tag(266, 84, i ? '同一时刻' : '初速度均为 0', teal, 14, 129, fog) +
        t(267, 124, i ? 'v = gt' : '两球质量不同', edge, 14) +
        (i ? t(267, 150, '与质量无关', edge, 13) : '')
      )
    },
    [
      [
        '释放后一瞬',
        String.raw`忽略阻力且重力场均匀。两球加速度相同，速度同为 $gt$。动量 $mv$ 和动能 $\tfrac12mv^2$ 还取决于质量。`,
      ],
    ],
    185
  )
  workFigure(
    'P02-3_1',
    '石块由静止自由下落，最后一秒的竖直位移为 25 m',
    (i) => {
      const h = i ? 91 : 83
      return (
        coast(174, 122) +
        pier(0, 174, 122, 15) +
        dash(53, 31, 53, 166, edge) +
        ball(53, 31, 7.5, 'slate') +
        bulb(53, h, 4, teal) +
        ball(53, 166, 7.5, 'slate') +
        dim(86, h, 86, 166, edge) +
        label(86, (h + 166) / 2 + 4, '25 m', ink, 13) +
        (i
          ? grid(170, 35, 156, 126, 52, 42) +
            axis(170, 161, 346, 12, '', '', 165, 153) +
            t(180, 22, 'v / (m·s⁻¹)', ink, 13, 'start') +
            t(345, 180, 't / s', ink, 12, 'end') +
            f('M274 161V77L326 35V161Z', '#c3ecd7') +
            l(170, 161, 326, 35, teal, 2.7) +
            dash(170, 56, 300, 56, rust) +
            dash(300, 56, 300, 161, rust) +
            bulb(300, 56, 3.8, rust) +
            t(160, 60, 25, brick, 13, 'end') +
            t(300, 180, 2.5, brick, 12) +
            label(288, 126, '1 s', pine, 13) +
            label(214, 85, '中间时刻', edge, 13)
          : t(221, 47, '从静止释放', ink, 14) +
            tag(225, 98, '最后 1 s', pine, 15, 109, fog) +
            t(225, 141, 'g = 10 m/s²', ink, 14))
      )
    },
    [
      [
        '从最后一秒反推',
        String.raw`最后一秒的平均速度是 $25\ \mathrm{m/s}$，对应其中点时刻 $2.5\ \mathrm s$。再过半秒落地，故总时间是 3 s。左图分段示意，右图据数值作图。`,
      ],
    ],
    201
  )
  function balloon(x, y) {
    const map = [
      '....000000....',
      '..0012332100..',
      '.012344443210.',
      '01234555543210',
      '01235455443210',
      '01234455443210',
      '01234455443210',
      '.012445544210.',
      '.012345543210.',
      '..0123443210..',
      '...01233210...',
      '....000000....',
      '....0....0....',
      '.....0..0.....',
      '....000000....',
      '....011110....',
      '....012220....',
      '.....0000.....',
    ]
    return g(x, y, tile(-21, -54, map, pal('clay'), 3) + panel(-10, -12, 20, 12, 'sand'))
  }
  workFigure(
    'P02-3_2',
    '气球上升时在离地 30 m 处松开沙袋，重力加速度取 10 m/s²。',
    (i) => {
      return (
        coast(172) +
        pier(0, 172, 360, 14) +
        balloon(86, 69) +
        crate(86, 88, 18, 18, 'sand') +
        dim(33, 79, 33, 172, ink) +
        label(35, 130, '30 m', edge, 13) +
        vec(120, 74, 120, 26, '5 m/s', 150, 44, teal) +
        (i
          ? dash(63, 79, 249, 79, gray) +
            arrow(241, 155, 241, 18, ink, 1.8) +
            label(256, 24, 'y', ink, 14) +
            label(255, 85, '0', edge, 13) +
            label(243, 165, '−30 m', brick, 14) +
            arrow(184, 82, 184, 154, rust, 2.8) +
            label(174, 124, 'g', brick, 14) +
            tag(278, 53, '释放点', ink, 13, 65, fog)
          : tag(266, 60, '匀速上升', teal, 14, 96) +
            t(262, 99, '沙袋松开', edge, 14) +
            sub(264, 131, '忽略空气阻力', edge))
      )
    },
    [
      [
        '取释放点为原点',
        String.raw`沙袋松开时仍有向上初速。向上为正，落地位置是 $-30\ \mathrm m$。解 $-30=5t-5t^2$，舍去负根，得 $t=3\ \mathrm s$。`,
      ],
    ],
    190
  )
  workFigure(
    'P02-3_3',
    '井口先静止释放甲球，1 s 后向下抛出乙球，两球在井口下方 45 m 处相遇。',
    (i) => {
      const y = 29,
        d = 126
      return (
        r(21, 30, 124, 145, '#deeae8') +
        rep(2, (j) => rep(9, (k) => panel(11 + 125 * j, 25 + 17 * k, 19, 17, k % 2 ? 'sand' : 'slate'))) +
        shelf(6, 20, 39, 8) +
        shelf(128, 20, 161, 8) +
        dash(33, y, 135, y, edge) +
        dash(33, y + d, 135, y + d, edge) +
        rep(2, (j) => {
          const x = j ? 110 : 57
          return (
            dash(x, 29, x, 155, gray) +
            ball(x, 29, 8, j ? 'clay' : 'jade') +
            label(x, 16, j ? '乙' : '甲', j ? brick : teal, 13)
          )
        }) +
        label(84, 117, '45 m', ink, 14) +
        ball(57, 155, 7, 'jade') +
        ball(110, 155, 7, 'clay') +
        (i
          ? rep(2, (j) => {
              const x = j ? 251 : 208,
                y = j ? 112 : 56
              return (
                l(x, y, 337, y, j ? rust : teal, 5) +
                bulb(x, y, 4, j ? rust : teal) +
                bulb(337, y, 4, j ? rust : teal) +
                t((x + 337) / 2, y - 12, j ? '乙 · 2 s' : '甲 · 3 s', j ? brick : pine, 14)
              )
            }) +
            dash(337, 38, 337, 153, edge) +
            dash(251, 56, 251, 153) +
            dash(208, 56, 208, 153) +
            arrow(192, 153, 347, 153, ink, 1.5) +
            [0, 1, 3].map((j) => t(208 + j * 43, 173, j + ' s', edge, 13)).join('')
          : tag(259, 48, '甲 · 自由下落', pine, 14, 126, fog) +
            tag(259, 93, '乙 · 向下抛出', brick, 14, 126, warm) +
            label(259, 133, '乙晚出发 1 s', ink, 14) +
            sub(258, 163, '横向错开示意', gray))
      )
    },
    [
      [
        '对齐相遇时刻',
        String.raw`甲从静止下落 45 m 用时 3 s。两球相遇时刻相同，乙少运动 1 s，用时 2 s。代入 $45=2v_0+5\times2^2$，得 $v_0=12.5\ \mathrm{m/s}$。`,
      ],
    ],
    188
  )
  function apartment(x, base, h) {
    return (
      panel(x, base - h, 96, h, 'sand') +
      rep(2, (k) =>
        rep(2, (j) => {
          const u = x + 12 + j * 42,
            v = base - h + 10 + k * 56
          return (
            panel(u, v, 29, 39, 'slate') +
            r(u + 4, v + 4, 21, 30, '#9edbdc') +
            p(`M${u + 6} ${v + 13}l7 -7m-7 15l15 -15`, white, 3.5) +
            r(u + 13, v + 2, 3, 34, edge) +
            r(u + 3, v + 15, 23, 3, edge) +
            shelf(u - 4, v + 35, u + 33, 6, 'slate')
          )
        })
      )
    )
  }
  workFigure(
    'P02-3_4',
    '同一球上抛和回落先后经过高 15 m 的窗沿，两次间隔 2 s。',
    (i) => {
      return (
        coast(167) +
        pier(0, 167, 360, 18) +
        apartment(10, 167, 128) +
        dash(91, 84, 339, 84, edge) +
        dim(129, 84, 129, 167, ink) +
        label(133, 130, '15 m', ink, 13) +
        (i
          ? dash(176, 59, 298, 59, rust) +
            ball(237, 59, 7, 'clay') +
            label(204, 59, '1 s', pine, 13) +
            label(272, 59, '1 s', pine, 13) +
            dim(327, 59, 327, 84, ink, 4) +
            label(325, 53, '5 m', brick, 13) +
            tag(233, 23, '最高点 · v = 0', ink, 13, 117)
          : dim(177, 35, 297, 35, teal) + label(237, 26, '相隔 2 s', ink, 14)) +
        rep(2, (j) => {
          const x = 177 + 120 * j
          return (
            ball(x, 84, 7, 'clay') +
            arrow(x, 122 - j * 27, x, 95 + j * 27, j ? rust : teal, 2.6) +
            label(x, 144, j ? '下降' : '上升', j ? brick : pine, 13)
          )
        }) +
        tag(253, 175, '两次经过，横向错开', edge, 12, 141, fog)
      )
    },
    [
      [
        '利用对称性',
        String.raw`从窗沿上升到最高点、再落回窗沿各用 1 s。最后这一段升高了 $\tfrac12 g\times1^2=5\ \mathrm m$。最高点离地 20 m，发射速率为 $20\ \mathrm{m/s}$。`,
      ],
    ],
    190
  )
})()
