'use strict'
;(() => {
  // Each call represents one paper question. All geometry is drawn locally.
  // Only the first view is available before requesting an explanation.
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
    pal,
    num,
    rep,
    p,
    l,
    o,
    ellipse,
    g,
    f,
    crisp,
    group,
    tint,
    layer,
    r,
    dot,
    bulb,
    t,
    label,
    tag,
    chip,
    dash,
    arrow,
    vec,
    dim,
    brace,
    grid,
    axis,
    path,
    curve,
    xy,
    arc,
    arcArrow,
    hatch,
    pixels,
    tile,
    ball,
    panel,
    shelf,
    split,
  } = islandInk
  const { rail, cart, crate, pulley, spring, auto, belt, coast } = inkMachines
  const { sky, globe, orbiter } = inkSky
  const pi = Math.PI,
    rad = pi / 180,
    { cos, sin, sqrt } = Math
  const poly = (pts, c = teal, w = 2.4, fill = 'none', d = 'none') =>
    p('M' + pts.map(([x, y]) => num(x) + ' ' + num(y)).join('L'), c, w, fill, d)
  const area = (pts, c = fog) => poly(pts, 'none', 0, c)
  const note = (text, i, y = 180) => tag(180, y, text, i ? pine : edge, 13.5, 0, i ? fog : ice)
  const pointer = (x, y, length, deg, c = teal, w = 2.4) => arrow(x, y, ...xy(x, y, length, deg), c, w, 8)
  const pin = (x, y, color = teal, z = 3.5) => o(x, y, z, color, white, 1)
  const endWall = (x, y, h = 40) => panel(x - 4, y - h / 2, 8, h, 'slate')
  const pivot = (x, y, w = 45) => rail(x - w / 2, y - 8, x + w / 2, 8) + o(x, y, 4.5, honey, ink, 1.8)
  function handset(x, y, w = 28, h = 48, angle = 0) {
    return g(
      x,
      y,
      panel(-w / 2, -h / 2, w, h, 'slate') +
        r(4 - w / 2, 6 - h / 2, w - 8, h - 15, ink) +
        r(5 - w / 2, 7 - h / 2, w - 10, h - 17, ice) +
        r(-4, h / 2 - 6, 8, 2, light) +
        r(-4, -h / 2 + 3, 8, 1, ink),
      angle
    )
  }
  // Shared graph coordinates. Ticks and traces are in the same data units.
  function chart({
    x = 46,
    y = 91,
    w = 252,
    h = 116,
    lo = 0,
    hi = 1,
    top = 1,
    bottom = -1,
    base = 0,
    hLabel = 't',
    vLabel = 'x',
    cap = '',
    xt = [],
    yt = [],
    below = false,
    vertical = lo,
  } = {}) {
    const X = (u) => x + (w * (u - lo)) / (hi - lo),
      Y = (v) => y + h / 2 - (h * (v - bottom)) / (top - bottom),
      z = Y(base),
      up = y - h / 2,
      low = y + h / 2
    const pos = (u, v) => [X(u), Y(v)]
    const trace = (fn, a = lo, b = hi, c = teal, width = 2.4, n = 140, d = 'none') =>
      curve((u) => pos(u, fn(u)), a, b, c, width, n, d)
    const stroke = (ps, ...style) =>
      poly(
        ps.map((t) => pos(...t)),
        ...style
      )
    const lineAt = (u, v, m, n, c = gray) => dash(X(u), Y(v), X(m), Y(n), c)
    const mark = (u, v, c = teal, size = 3.5) => pin(X(u), Y(v), c, size)
    const axes =
      arrow(x - 6, z, x + w + 13, z, ink, 1.65, 7) +
      arrow(X(vertical), low + 6, X(vertical), up - 12, ink, 1.65, 7) +
      (vLabel ? t(X(vertical), up - 16, vLabel, ink, 13.5) : '') +
      (hLabel ? t(x + w + 18, z + 5, hLabel, ink, 13.5, 'start') : '') +
      (cap ? t(346, up - 16, cap, blue, 13, 'end') : '') +
      xt
        .map((tick) => {
          const [v, name = v, dir = 1] = Array.isArray(tick) ? tick : [tick]
          return (
            l(X(v), z - 3, X(v), z + 3, ink, 1.15) +
            label(X(v), (below ? low : z) + (dir > 0 ? 18 : -8), String(name), ink, 13)
          )
        })
        .join('') +
      yt
        .map((tick) => {
          const [v, name = v] = Array.isArray(tick) ? tick : [tick]
          return (
            l(X(vertical) - 3, Y(v), X(vertical) + 3, Y(v), ink, 1.15) +
            t(X(vertical) - 9, Y(v) + 4, String(name).replace('-', '−'), ink, 13, 'end')
          )
        })
        .join('')
    return { X, Y, pos, trace, stroke, lineAt, mark, axes }
  }

  // 简谐振动、单摆与周期测量
  examFigure(
    'P2022-浙江（1月）-6',
    '把水平弹簧振子和单摆带入空间站',
    (i) => {
      const [x, y] = xy(249, 58, 82, 61)
      return (
        sky(360, 36) +
        orbiter(38, 17, 0.82, -12) +
        t(201, 23, ['将两套装置带到空间站', '先看地面上的回复力', '空间站与装置共同自由下落'][i], ivory, 14) +
        split(180, 49, 106) +
        endWall(20, 96) +
        endWall(160, 96) +
        l(20, 96, 160, 96, gray, 2) +
        spring(24, 96, 142) +
        dash(101, 68, 101, 111) +
        ball(142, 96, 10, 'azure') +
        label(101, 127, 'O') +
        label(142, 127, 'A') +
        dash(249, 58, 249, 141) +
        l(249, 58, x, y, ink, 2) +
        pivot(249, 58) +
        ball(x, y, 10) +
        (i ? vec(142, 96, 102, 96, '弹力', 122, 78, blue) : brace(101, 70, 142, '拉开', blue, -8)) +
        (i === 1
          ? vec(x, y, x, y + 40, 'mg', 309, 156, gray) +
            vec(x, y, ...xy(x, y, 40 * cos(61 * rad), 151), '沿切线', 240, 145, brick)
          : i === 2
            ? arrow(60, 142, 142, 142, teal, 2, 8, '', true) +
              label(216, 90, '相对舱体', edge) +
              label(258, 164, '静止', brick)
            : label(216, 94, '静止释放', edge)) +
        note(
          ['弹簧被拉长，摆球偏离竖直方向', '两者回复力的来源不同', '弹簧仍有弹力，单摆失去重力回复作用'][i],
          i,
          196
        )
      )
    },
    [
      ['地面上', '弹簧拉长后产生指向平衡位置的弹力。摆球所受重力沿圆弧切线的分量把它拉回最低点。'],
      [
        '进空间站',
        '装置与舱体共同自由下落，相对舱体处于完全失重状态。弹簧形变仍能让小球往复运动，单摆从静止释放后不会自行起摆。',
      ],
    ],
    209
  )
  examFigure(
    'P2022-浙江（6月）-11',
    '光滑杆上小球在两根相同的弹簧之间运动',
    (i) => {
      function rod(y, x, u) {
        return (
          endWall(21, y, 36) +
          endWall(339, y, 36) +
          l(25, y, 335, y, gray, 2) +
          spring(25, y, Math.min(105, x - 11), 6, 7) +
          spring(335, y, Math.max(255, x + 11), 6, 7) +
          ball(x, y, 11, 'clay') +
          (u ? arrow(x, y, x + u, y, blue) : '')
        )
      }
      if (i === 2) {
        const { X, Y, axes, trace, lineAt } = chart({
          x: 46,
          y: 90,
          w: 252,
          h: 88,
          top: 1,
          bottom: 0,
          vLabel: '动能',
          xt: [
            [0, '0'],
            [0.5, 'T/2'],
            [1, 'T'],
          ],
        })
        // Only the symmetry is prescribed; choose an illustrative contact time.
        const E = (u) => {
          const q = u % 0.5
          return q < 0.1 || q > 0.4 ? 1 : cos((pi * (q - 0.1)) / 0.3) ** 2
        }
        return (
          r(X(0.5), Y(1), 126, 88, ice) +
          axes +
          lineAt(0.5, 0, 0.5, 1) +
          trace(E, 0, 0.5, teal) +
          trace(E, 0.5, 1, blue) +
          label(108, 31, '右半程', teal) +
          label(235, 31, '左半程', blue) +
          note('动能变化示意，两段曲线相同', i)
        )
      }
      if (i)
        return (
          rod(52, 288, 0) +
          rod(128, 72, 0) +
          dash(180, 20, 180, 153) +
          arrow(181, 27, 280, 27, teal) +
          arrow(179, 103, 80, 103, teal) +
          label(134, 80, '右端折返', blue) +
          label(230, 150, '左端折返', teal) +
          note('两次折返时速率都为零', i)
        )
      return (
        rod(98, 180, 42) +
        label(213, 78, 'v', blue) +
        dash(105, 50, 105, 82) +
        dash(255, 50, 255, 82) +
        brace(105, 50, 255, 'x', ink, -10) +
        label(180, 132, '中点') +
        note('自由端之间留有空隙', i)
      )
    },
    [
      ['找对称点', '在空隙中小球做匀速运动，接触弹簧后才受弹力。两端的弹簧相同，两次折返时压缩量相等。'],
      [
        '看动能',
        '相隔 $T/2$，小球位置关于中点对称，速度反向而大小相等。动能只与速率有关，一个往复中重复了两次。',
      ],
    ],
    193
  )
  examFigure(
    'P2023-上海-8',
    '光镊中偏离悬浮点的纳米颗粒',
    (i) => {
      const beams = g(
        0,
        0,
        area(
          [
            [121, 33],
            [239, 33],
            [180, 94],
          ],
          warm
        ) +
          area(
            [
              [180, 94],
              [239, 155],
              [121, 155],
            ],
            warm
          ) +
          ellipse(180, 32, 61, 9, ice, edge, 1.8) +
          [-1, 1].map((s) => l(180 + 55 * s, 33, 180 - 55 * s, 155, peach, 1.5)).join('')
      )
      if (i === 2) {
        const move = (y, q) => {
          const x = 90 + 219 * q
          return (
            dash(67, y, 330, y) +
            ball(x, y, 10, 'iris') +
            label(90, y + 20, 'P', edge) +
            arrow(x, y - 14, x - 100 * sqrt(1 - q * q), y - 14, blue) +
            arrow(x, y + 14, x - 110 * q, y + 14, brick)
          )
        }
        return (
          dash(90, 28, 90, 151) +
          move(53, 0.88) +
          move(130, 0.42) +
          label(83, 19, '蓝箭头表示速度', blue) +
          label(265, 19, '红箭头表示加速度', brick) +
          note('回到 P 的途中，速率增大，加速度减小', i)
        )
      }
      return (
        beams +
        dash(34, 94, 326, 94) +
        dot(180, 94, 3.5, ink) +
        label(180, 119, 'P') +
        (i
          ? ball(272, 94, 10, 'iris') +
            vec(272, 94, 198, 94, '回复力', 243, 75, brick) +
            brace(180, 134, 272, 'x', ink)
          : ball(180, 94, 10, 'iris') + vec(180, 94, 237, 94, '初速度', 248, 73, blue)) +
        note(i ? '在小范围内，离 P 越远，回复力越大' : '从悬浮点出发，偏移量放大示意', i)
      )
    },
    [
      ['看合力', '取悬浮点为原点。由 $F=-kx$ 得 $|a|=k|x|/m$，加速度大小只取决于离原点多远。'],
      [
        '看返回',
        '颗粒向悬浮点运动时，回复力与速度同向，颗粒越走越快。与此同时，位移的大小逐渐减小，加速度的大小也减小。',
      ],
    ],
    193
  )

  examFigure(
    'P2023-山东-10',
    '振子向右依次经过 A、B，再次通过 B 时停止计时',
    (i) => {
      if (!i)
        return (
          rail(27, 95, 333, 7) +
          ball(99, 92, 9, 'clay') +
          ball(260, 92, 9, 'azure') +
          label(99, 74, 'A') +
          label(260, 74, 'B') +
          brace(99, 123, 260, 'L', ink) +
          vec(132, 47, 228, 47, '运动方向', 180, 32, teal) +
          note('只知道位移大小，还要判断平衡点的位置', i)
        )
      const start = i === 1 ? 30 : -30
      const { axes, trace, mark, lineAt, X, Y } = chart({
        x: 44,
        y: 102,
        w: 265,
        h: 116,
        lo: -60,
        hi: 175,
        vLabel: 'x',
        hLabel: 'φ',
        below: true,
        vertical: 0,
        xt: [
          [start, start + '°'],
          [60, '60°'],
          [120, '120°'],
        ],
      })
      const fn = (deg) => sin(deg * rad)
      return (
        r(X(start), 43, X(120) - X(start), 118, fog) +
        axes +
        trace(fn, -60, 175, edge, 1.6) +
        trace(fn, start, 120, teal, 3.1) +
        [start, 60, 120]
          .map(
            (d, j) =>
              lineAt(d, fn(d), d, -1) +
              mark(d, fn(d), j ? blue : brick) +
              label(X(d), Y(fn(d)) - 11, ['A', '首次到 B', '再到 B'][j], j ? blue : brick, 13)
          )
          .join('') +
        label(39, 22, i === 1 ? '同侧' : '异侧', ink) +
        label(233, 22, i === 1 ? '相位走过 90°，用时 T/4' : '相位走过 150°，用时 5T/12', teal) +
        note(i === 1 ? '两位移相减得 L' : '两位移的大小相加得 L', i, 204)
      )
    },
    [
      [
        '同侧',
        String.raw`取向右为正，写成 $x=A_0\sin\varphi$。同侧时从相位 $30^\circ$ 到第二次过 B 的 $120^\circ$，故 $T=4t$。此时 $L=(\sqrt3-1)A_0/2$。`,
      ],
      [
        '异侧',
        String.raw`异侧时从 $-30^\circ$ 开始，第二次到 B 仍对应 $120^\circ$。历时 $5T/12$，即 $T=12t/5$。此时 $L=(\sqrt3+1)A_0/2$。`,
      ],
    ],
    217
  )
  examFigure(
    'P2023-湖南-11',
    '弹簧下悬挂钩码和小磁铁，手机记录磁感应强度',
    (i) => {
      if (i === 2) {
        const { axes, trace, mark, lineAt } = chart({
          x: 55,
          y: 89,
          w: 236,
          h: 108,
          hi: 60,
          top: 0.24,
          bottom: 0,
          hLabel: 'm/g',
          vLabel: 'T²/s²',
          xt: [0, 15, 25, 35, 45, 55],
          yt: [0.1, 0.2],
        })
        const values = [0.059, 0.099, 0.138, 0.178, 0.217]
        return (
          axes +
          trace((m) => 0.00395 * m, 0, 59, blue, 1.9) +
          values.map((v, j) => mark(15 + j * 10, v, brick, 4.1)).join('') +
          lineAt(0, 0.138, 35, 0.138) +
          lineAt(35, 0.138, 35, 0) +
          label(224, 27, '由五次记录作图', ink) +
          note('横轴用克，换成千克后 T²/m 约为 3.95 s²/kg', i, 192)
        )
      }
      const { axes, trace, X } = chart({
        x: 147,
        y: 98,
        w: 158,
        h: 86,
        hi: 11,
        top: 2,
        bottom: 0,
        vLabel: 'B',
        xt: [
          [0, '0'],
          [10, 't₀'],
        ],
      })
      return (
        pivot(56, 29, 55) +
        g(56, 29, spring(0, 0, 53, 6, 7), 90) +
        panel(42, 82, 28, 24, 'slate') +
        panel(47, 106, 18, 7, 'clay') +
        r(47, 113, 18, 6, blue) +
        label(91, 99, '钩码', edge, 13) +
        label(96, 119, '小磁铁', edge, 13) +
        handset(56, 150, 22, 58, 90) +
        label(104, 154, '手机', edge, 13) +
        axes +
        trace((q) => 1.13 + 0.69 * cos(2 * pi * q), 0, 11, blue, 1.8, 330) +
        dash(X(10), 58, X(10), 141, gray) +
        (i
          ? rep(11, (j) => pin(X(j), 63, brick, 2.6)) + brace(X(0), 49, X(10), '10 个间隔', teal, -10)
          : '') +
        note(i ? '从第一座波峰数到第十一座波峰' : '钩码与磁铁一起振动，图示截取部分记录', i, 192)
      )
    },
    [
      [
        '数完整周期',
        '磁铁每次到达最低点时离传感器最近。取相邻波峰间隔为一个周期，$t_0$ 中共有十个间隔，所以 $T=t_0/10$。',
      ],
      [
        '换轴看关系',
        String.raw`把钩码与磁铁的总质量作为横轴，$T^2$ 作为纵轴。图线近似过原点，$T^2$ 与 $m$ 成正比。又有 $m/k$ 的单位是秒的平方，结合选项可选 $T=2\pi\sqrt{m/k}$。`,
      ],
    ],
    205
  )
  examFigure(
    'P2024-北京-9',
    '向上为正，传感器记录手机竖直振动的加速度',
    (i) => {
      const { X, Y, axes, lineAt, trace, mark } = chart({
        x: 90,
        y: 100,
        w: 207,
        h: 104,
        hi: 1.2,
        top: 4,
        bottom: -4,
        hLabel: 't/s',
        vLabel: 'a/(m·s⁻²)',
        below: true,
        xt: [0.4, 0.8, 1.2],
        yt: [-4, 0, 4],
      })
      const y = i === 2 ? 116 : 89
      return (
        pivot(31, 29, 43) +
        g(31, 29, spring(0, 0, y - 52, 6, 8), 90) +
        dash(8, 89, 60, 89, gray) +
        handset(31, y) +
        (i === 2 ? vec(31, y, 31, 66, 'a', 49, 69, brick) : arrow(55, 105, 55, 70, teal)) +
        (i === 1 ? r(X(0.2), 48, X(1) - X(0.2), 104, ice) : '') +
        axes +
        lineAt(0.2, 0, 0.2, 4) +
        lineAt(0.2, 4, 0, 4) +
        lineAt(0.6, 0, 0.6, -4) +
        lineAt(0.6, -4, 0, -4) +
        trace((t) => 4 * sin(2.5 * pi * t), 0, 1.2, blue, 2.5) +
        (i === 1
          ? mark(0.2, 4) + mark(1, 4) + brace(X(0.2), 37, X(1), '0.8 s', teal, -12)
          : i === 2
            ? mark(0.2, 4, brick, 4.8) +
              label(X(0.2), 170, '0.2', brick) +
              label(218, 29, '正加速度，向上', brick)
            : label(221, 29, '向上为正', edge)) +
        note(['以平衡位置为位移的零点', '相邻峰值间隔就是周期', '加速度向上，手机在平衡位置下方'][i], i, 190)
      )
    },
    [
      [
        '读周期',
        String.raw`相邻波峰间隔 $0.8\ \mathrm s$，故 $\omega=2\pi/T=2.5\pi\ \mathrm{rad/s}$。加速度从零开始增大，峰值为 $4\ \mathrm{m/s^2}$。`,
      ],
      [
        '看方向',
        String.raw`加速度可写作 $a=4\sin(2.5\pi t)$，各量用国际单位制。由 $a=-\omega^2x$，在 $0.2\ \mathrm s$ 时手机到达最低点，此时速度为零。`,
      ],
    ],
    203
  )

  examFigure(
    'P2024-河北-6',
    '转动轻杆末端的光笔竖直照射感光纸',
    (i) => {
      if (i === 2) {
        const { X, Y, axes, trace, mark, lineAt } = chart({
          x: 54,
          y: 95,
          w: 232,
          h: 88,
          hi: 12.5,
          top: 0.1,
          bottom: -0.1,
          vLabel: 'x/m',
          hLabel: 't/s',
          below: true,
          yt: [-0.1, 0, 0.1],
          xt: [0, 2.5, 5, 7.5, 10, 12.5],
        })
        return (
          rep(5, (j) => r(X(j * 2.5), Y(0.1), 46.4, 88, j % 2 ? ice : fog)) +
          axes +
          rep(
            5,
            (j) =>
              lineAt(2.5 * j, -0.1, 2.5 * j, 0.1) +
              trace((s) => -0.1 * cos((2 * pi * s) / 5), 2.5 * j, 2.5 * (j + 1), j % 2 ? blue : teal, 2.5, 36)
          ) +
          rep(6, (j) => mark(2.5 * j, j % 2 ? 0.1 : -0.1, brick)) +
          label(220, 25, '从端点起算，示意五个半周期', teal, 13) +
          note('每半周期走两个振幅，共走 1.0 m', i, 190)
        )
      }
      const a = i ? 0 : 52,
        [x, y] = xy(112, 84, 52, a)
      return (
        panel(18, 20, 9, 138, 'slate') +
        rail(19, 18, 193, 8) +
        rail(11, 157, 204, 9) +
        r(42, 151, 141, 6, white) +
        arc(112, 84, 52, 0, 360, gray, 1.6, '4 4') +
        (i
          ? arcArrow(112, 84, 58, 204, 330, blue) +
            dash(60, 84, 60, 151) +
            dash(164, 84, 164, 151) +
            dim(60, 176, 164, 176, blue) +
            label(112, 193, '2A', blue)
          : '') +
        l(112, 84, x, y, ink, 4) +
        l(112, 84, x, y, light, 1.7) +
        ball(112, 84, 8, 'slate') +
        l(x, y, x, 151, plum, 2.5) +
        panel(x - 5, y - 3, 10, 18, 'iris') +
        dot(x, 151, 3.6, plum) +
        label(275, 53, '每分钟 12 转', ink) +
        (i
          ? label(275, 87, '每秒 0.2 转', blue) +
            label(275, 121, 'T = 5 s', teal) +
            label(275, 155, 'A = 0.10 m', teal)
          : label(275, 89, '杆长 0.1 m', edge) +
            label(275, 126, '光线竖直', plum) +
            note('从框架正面看，光点沿水平方向移动', i, 190))
      )
    },
    [
      [
        '转动与投影',
        String.raw`轻杆转一周，光点完成一次全振动。频率为 $12/60=0.2\ \mathrm{Hz}$，故 $\omega=2\pi f\approx1.26\ \mathrm{rad/s}$。振幅等于杆长。`,
      ],
      [
        '按半周期计程',
        String.raw`相隔半周期，光点处在关于中点对称的位置。中途恰好经过一个端点，路程总是 $2A$。$12.5\ \mathrm s$ 共五个半周期，走过 $10A=1.0\ \mathrm m$。`,
      ],
    ],
    207
  )
  examFigure(
    'P2024-浙江（1月）-10',
    '小球和点光源等幅振动，右方竖立着观测屏',
    (i) => {
      if (!i) {
        const { X, trace, axes, lineAt } = chart({
          x: 47,
          y: 105,
          w: 240,
          h: 82,
          hi: 4.4,
          vLabel: 'y',
          yt: [[-1, '−A'], 0, [1, 'A']],
          xt: [
            [1, 't₁'],
            [2, 't₂'],
            [4, 't₃'],
          ],
          below: true,
        })
        return (
          axes +
          lineAt(2, 1, 2, -1) +
          lineAt(4, 1, 4, -1) +
          trace((q) => cos((q * pi) / 2), 0, 4.25, blue) +
          trace((q) => -cos((q * pi) / 2), 0, 4.25, brick, 2.4, 140, '5 4') +
          l(75, 24, 105, 24, blue, 2.5) +
          t(127, 29, '小球', blue) +
          l(198, 24, 226, 24, brick, 2.5, '5 4') +
          t(257, 29, '光源', brick) +
          note('竖直向上为正，先找 t₃ 时刻的两个位置', i, 194)
        )
      }
      return (
        rail(21, 15, 274, 8) +
        g(42, 23, spring(0, 0, 125, 6, 12), 90) +
        g(117, 23, spring(0, 0, 89, 6, 12), 90) +
        panel(267, 18, 9, 154, 'slate') +
        dash(25, 130, 267, 130, gray) +
        brace(42, 177, 117, 'l', ink, 19) +
        brace(117, 177, 267, '2l', ink, 19) +
        (i === 1
          ? dim(21, 130, 21, 148, brick) +
            label(20, 167, '−A', brick) +
            dim(140, 112, 140, 130, blue) +
            label(164, 126, '+A', blue) +
            label(209, 80, '平衡位置', edge) +
            arrow(213, 91, 213, 126, edge, 1.6, 7)
          : dash(42, 148, 267, 148, brick) +
            area(
              [
                [42, 148],
                [267, 40],
                [267, 148],
              ],
              warm
            ) +
            area(
              [
                [42, 148],
                [117, 112],
                [117, 148],
              ],
              fog
            ) +
            dash(42, 130, 267, 130, gray) +
            l(42, 148, 267, 40, brick, 2.3) +
            l(117, 112, 117, 148, teal, 2) +
            dim(287, 40, 287, 148, brick) +
            label(311, 97, '6A', brick) +
            label(134, 134, '2A', teal) +
            label(240, 37, '影心', brick) +
            pin(267, 40, brick, 4)) +
        ball(42, 148, 8, 'ochre') +
        ball(117, 112, 8, 'azure') +
        label(318, 168, '观测屏', ink, 13) +
        label(319, 23, 't₃ 时刻', ink)
      )
    },
    [
      [
        '先定位置',
        '从曲线看，$t_3$ 时小球位于最高点，光源位于最低点。以平衡位置为零，两者的位移分别为 $+A$ 与 $-A$，相差 $2A$。',
      ],
      [
        '连线到屏',
        '从光源经过球心的直线与屏相交于影心。水平距离由 $l$ 变为 $3l$，竖直距离由 $2A$ 变为 $6A$。从光源所在的 $-A$ 算起，影心的位移为 $-A+6A=5A$。',
      ],
    ],
    209
  )
  examFigure(
    'P2024-湖北-12',
    '改变托盘内砝码数量，测量静止长度和全振动时间',
    (i) => {
      if (i === 2) {
        const { axes, lineAt, trace, mark, X, Y } = chart({
          x: 58,
          y: 92,
          w: 216,
          h: 108,
          lo: 0.3,
          hi: 0.6,
          top: 0.55,
          bottom: 0.47,
          base: 0.47,
          vLabel: 'l/m',
          hLabel: 'T²/s²',
          xt: [
            [0.3, '0.30'],
            [0.58, '0.58'],
          ],
          yt: [0.474, 0.542],
        })
        return (
          axes +
          trace((u) => 0.474 + ((u - 0.3) * 0.068) / 0.28, 0.3, 0.6, blue) +
          lineAt(0.3, 0.542, 0.58, 0.542) +
          l(X(0.3), Y(0.474), X(0.58), Y(0.474), teal, 2) +
          l(X(0.58), Y(0.474), X(0.58), Y(0.542), teal, 2) +
          mark(0.3, 0.474, brick, 4) +
          mark(0.58, 0.542, brick, 4) +
          label(199, 131, '0.28 s²', teal) +
          label(307, 101, '0.068 m', teal) +
          label(223, 21, '按参考读数放大示意', edge, 13) +
          note('斜率是 g/(4π²)，取 π² = 9.87', i, 193)
        )
      }
      const y = i ? 112 : 96
      return (
        panel(34, 20, 8, 145, 'slate') +
        rail(27, 16, 167, 9) +
        shelf(18, 160, 163, 9, 'slate') +
        g(102, 25, spring(0, 0, y - 25, 6, 11), 90) +
        l(73, y + 34, 102, y, edge, 2) +
        l(131, y + 34, 102, y, edge, 2) +
        panel(71, y + 32, 62, 7, 'jade') +
        panel(91, y + 15, 22, 17, 'ochre') +
        dim(146, 25, 146, y, blue) +
        label(160, (25 + y) / 2 + 5, 'l', blue) +
        (i
          ? dash(61, 73, 140, 73, gray) +
            dim(55, 25, 55, 73, gray) +
            label(69, 54, 'l₀', edge) +
            label(253, 61, '静止时', ink) +
            label(253, 88, 'k(l − l₀) = Mg', blue, 16) +
            label(253, 122, '振动时', ink) +
            label(253, 149, 'T² = 4π² M/k', teal, 16)
          : label(253, 53, '平衡时量弹簧长度', edge) +
            label(253, 98, '30 次全振动', blue) +
            label(253, 126, '用时 t', blue)) +
        note(i ? '两式中都有 M/k，可用周期表示伸长量' : '改变砝码数量，重复测量', i, 193)
      )
    },
    [
      [
        '消去质量',
        String.raw`先由 $T=t/30$ 算出周期。平衡时伸长量为 $Mg/k$，而周期公式给出 $M/k=T^2/(4\pi^2)$，所以 $l=l_0+gT^2/(4\pi^2)$。`,
      ],
      [
        '从斜率求 g',
        String.raw`在拟合直线上取相距较远的两点，按图中示意取值，$g\approx4\pi^2\times0.068/0.28$，得 $9.59\ \mathrm{m/s^2}$。空气阻力和弹簧自身质量会引起误差。`,
      ],
    ],
    206
  )
  examFigure(
    'P2024-湖南-12',
    '把砝码固定在气垫导轨的滑块上，测量弹簧振子的周期',
    (i) => {
      if (!i)
        return (
          rail(20, 115, 340, 14) +
          endWall(24, 98, 58) +
          panel(45, 129, 30, 9, 'slate') +
          panel(283, 129, 30, 9, 'slate') +
          spring(28, 94, 190, 10, 14) +
          panel(190, 77, 67, 35, 'jade') +
          panel(211, 55, 25, 22, 'ochre') +
          dash(133, 43, 133, 115, gray) +
          label(133, 32, '平衡位置', edge) +
          brace(133, 148, 223, '20 cm', ink) +
          label(261, 70, 'm', ink, 16) +
          note('在右侧释放，记录第 1 次与第 21 次过平衡点', i, 192)
        )
      const { axes, lineAt, trace, mark, X, Y } = chart({
        x: 50,
        y: 95,
        w: 237,
        h: 104,
        hi: 0.285,
        top: 1.55,
        bottom: 0,
        hLabel: 'm/kg',
        vLabel: 'T²/s²',
        xt: [0, 0.05, 0.1, 0.15, 0.2, 0.25],
        yt: [0.4, 0.8, 1.2],
      })
      return (
        axes +
        trace((u) => 0.4 + 4 * u, 0, 0.275, blue) +
        (i === 1
          ? [0.399, 0.601, 0.797, 1.002, 1.221, 1.381].map((v, j) => mark(j * 0.05, v, brick, 3.8)).join('') +
            lineAt(0, 0.88, 0.12, 0.88, teal) +
            lineAt(0.12, 0, 0.12, 0.88, teal) +
            mark(0.12, 0.88, teal, 4.5) +
            label(105, 76, '0.880', teal) +
            label(X(0.12), 136, '0.120', teal)
          : trace((u) => 0.19 + 4 * u, 0, 0.275, teal, 2.5, 60, '5 3') +
            [0.06, 0.16, 0.26]
              .map((u) => arrow(X(u), Y(0.4 + 4 * u), X(u), Y(0.19 + 4 * u), brick, 1.6, 6))
              .join('') +
            label(103, 50, '原滑块', blue) +
            label(230, 120, '轻滑块示意', teal)) +
        note(i === 1 ? '从纵轴读到直线，再向下读待测质量' : '弹簧不变，换轻滑块只改变纵截距', i, 192)
      )
    },
    [
      [
        '标定后读数',
        String.raw`连续两次过平衡点相隔半个周期，第 1 次到第 21 次共十个周期。用砝码数据描点并作直线，$T^2=0.880\ \mathrm{s^2}$ 时读得 $m\approx0.120\ \mathrm{kg}$。`,
      ],
      [
        '换轻滑块',
        String.raw`设滑块质量为 $m_0$。由 $T^2=4\pi^2(m+m_0)/k$，图线斜率只取决于劲度系数，换轻滑块后纵截距减小。`,
      ],
    ],
    205
  )

  examFigure(
    'P2024-福建-2',
    '装砂试管的竖直振动和位移随时间的变化',
    (i) => {
      const u = i === 2 ? 0.2 : 0,
        y = 114 - 16 * cos(5 * pi * u)
      const { X, axes, trace, lineAt, mark } = chart({
        x: 122,
        y: 101,
        h: 100,
        w: 187,
        hi: 0.5,
        hLabel: 't/s',
        vLabel: 'y/cm',
        xt: [0.1, 0.2, 0.3, 0.4],
        yt: [-1, 0, 1],
        below: true,
      })
      return (
        r(13, 71, 58, 100, ice) +
        l(13, 71, 71, 71, sea, 2) +
        p('M32 ' + (y - 83) + 'V' + (y - 7) + 'q10 19 20 0 V' + (y - 83), ink, 2, white) +
        p('M34 ' + (y - 21) + 'v13 q8 15 16 0 v-13z', 'none', 0, honey) +
        rep(5, (j) => dot(37 + ((j * 4) % 12), y - 17 + 2 * j, 1.7, brick)) +
        dash(12, 114, 72, 114, gray) +
        arrow(21, 60, 21, 26, teal) +
        (i === 1 ? r(122, 51, X(0.4) - 122, 100, fog) : '') +
        axes +
        lineAt(0, 1, 0.4, 1) +
        lineAt(0.4, 0, 0.4, 1) +
        lineAt(0.2, 0, 0.2, -1) +
        trace((q) => cos(5 * pi * q), 0, 0.5, blue) +
        (i === 1
          ? mark(0, 1, brick) + mark(0.4, 1, brick) + brace(X(0), 41, X(0.4), 'T = 0.40 s', teal, -15)
          : i === 2
            ? mark(0.2, -1, brick) +
              arrow(X(0.2), 149, X(0.2), 108, brick) +
              arrow(42, y, 42, y - 39, brick) +
              label(227, 27, '最低点加速度向上', brick, 13)
            : label(239, 28, '向上为正', edge)) +
        note(
          [
            '虚线标出试管底部的平衡位置',
            '一次最高点到下一次最高点是一个周期',
            '从最高点到最低点只用半个周期',
          ][i],
          i,
          195
        )
      )
    },
    [
      [
        '认周期',
        String.raw`从 $t=0$ 到 $t=0.4\ \mathrm s$，试管连续两次到达最高点。因此 $T=0.40\ \mathrm s$，频率 $f=1/T=2.5\ \mathrm{Hz}$。`,
      ],
      [
        '核对端点',
        String.raw`纵坐标最大值为 $1.0\ \mathrm{cm}$，这就是振幅。$0.1\ \mathrm s$ 时试管通过平衡位置，速率最大。$0.2\ \mathrm s$ 时它在最低点，加速度向上。`,
      ],
    ],
    209
  )
  function trappedBall(x, level, force = false) {
    return g(
      x,
      0,
      p('M-10 25 V100 Q-10 116 -34 120 V153 H34 V120 Q10 116 10 100V25', edge, 2, ice) +
        r(-9, 25, 18, level - 25, white) +
        panel(-23, 93, 13, 17, 'sand') +
        panel(10, 93, 13, 17, 'sand') +
        dash(-38, 61, 38, 61, gray) +
        ball(0, level, 10, 'clay') +
        (force ? vec(0, level, 0, level + 43, 'a', 24, level + 31, brick) : '')
    )
  }
  examFigure(
    'P2024-贵州-9',
    '密封瓶口的光滑小球向下压后由静止释放',
    (i) => {
      if (!i)
        return (
          trappedBall(98, 61) +
          trappedBall(254, 82) +
          label(98, 21, '静止平衡') +
          label(254, 21, '下压后释放') +
          arrow(154, 95, 154, 43, teal) +
          label(170, 48, '正', teal) +
          note('两条虚线表示同一平衡高度', i)
        )
      if (i === 1) {
        const { axes, lineAt, trace, mark } = chart({
          x: 47,
          y: 91,
          w: 241,
          h: 86,
          hi: 1.55,
          hLabel: 't',
          vLabel: 'x',
          xt: [
            [0, '0'],
            [0.5, 'T/2'],
            [1, 'T'],
            [1.5, '1.5T'],
          ],
          yt: [[-1, '−A'], 0, [1, 'A']],
          below: true,
        })
        return (
          axes +
          trace((q) => -cos(2 * pi * q), 0, 1, teal) +
          trace((q) => -cos(2 * pi * q), 1, 1.5, brick) +
          rep(
            4,
            (j) =>
              lineAt(j * 0.5, 0, j * 0.5, j % 2 ? 1 : -1) +
              mark(j * 0.5, j % 2 ? 1 : -1, j === 3 ? brick : teal)
          ) +
          label(225, 23, '一个周期后再走半周期', edge) +
          note('从下端点出发，整周期后回到下端点', i)
        )
      }
      return (
        trappedBall(93, 40, true) +
        label(93, 20, 't = 1.5T', ink) +
        label(239, 62, '位移为正，达到最大', blue) +
        label(239, 100, '瞬时速度为零', edge) +
        label(239, 138, '加速度方向向下', brick) +
        note('加速度大小与离平衡点的距离成正比', i)
      )
    },
    [
      [
        '看位置',
        '向上为正。小球从下端点出发，位移为 $-A$。一个周期后回到下端点，再过半个周期到上端点，位移为 $+A$。',
      ],
      [
        '看加速度',
        String.raw`最高点的瞬时速度为零。由 $a=-\omega^2x$ 可得加速度为负，大小达到最大值。回复力也指向下方。`,
      ],
    ],
    194
  )

  examFigure(
    'P2025-上海-6',
    '沿坡减速的汽车和气囊减震装置的活塞模型',
    (i) => {
      const car =
        g(
          25,
          70,
          rail(0, 0, 308, 9) +
            auto(74, -1, 'jade', 0.93) +
            auto(257, -1, 'azure', 0.82) +
            arrow(112, -13, 175, -13, teal) +
            arrow(287, -13, 303, -13, teal),
          4.8
        ) +
        label(90, 31, i ? '20 m/s' : '72 km/h', teal) +
        label(277, 47, i ? '5 m/s' : '18 km/h', blue) +
        label(186, 44, '5 s', edge)
      function gas(y, w) {
        const x = 189 + w
        return g(
          0,
          y,
          r(50, -23, 139, 46, ice) +
            (w ? r(189, -23, w, 46, fog) : '') +
            p('M307 -23 H50 V23 H307', edge, 3.2) +
            panel(x - 4, -22, 9, 44, 'slate') +
            rep(18, (j) => dot(58 + ((37 * j) % (120 + w)), -16 + ((59 * j) % 33), 2, sea)) +
            label(112, 6, w ? 'p，V₀ + Sx' : 'p₀，V₀', ink) +
            label(281, 6, 'p₀', ink) +
            label(x, 42, w ? '' : 'O', edge)
        )
      }
      if (!i)
        return (
          car +
          gas(134, 0) +
          label(99, 101, '气缸', edge) +
          label(232, 176, '活塞 M', edge) +
          note('下坡制动与气囊减震分别建模', i, 199)
        )
      if (i === 1) {
        return (
          rep(5, (j) => arrow(37 + 32 * j, 28, 37 + 32 * j, 163, gray, 1.45, 7)) +
          o(101, 96, 52, 'none', edge, 4) +
          rep(8, (j) => ball(...xy(101, 96, 52, j * 45), 5, j % 4 === 2 ? 'clay' : 'jade')) +
          arrow(101, 44, 153, 44, brick) +
          arrow(101, 148, 49, 148, brick) +
          pin(101, 96, ink) +
          label(61, 26, 'B', gray) +
          label(82, 55, 'a₁', brick) +
          label(125, 143, 'a₂', brick) +
          label(113, 89, 'O') +
          label(267, 57, '从轴端观察', ink) +
          label(267, 93, '各条速率相同', edge) +
          label(267, 128, '上、下两处', brick) +
          label(267, 152, '速度垂直于 B', brick) +
          note('比较速度垂直磁场的分量', i, 199)
        )
      }
      if (i === 2)
        return (
          car +
          arrow(177, 123, 50, 123, brick) +
          label(63, 112, '制动力 F', brick) +
          arrow(177, 141, 148, 141, blue) +
          label(119, 146, '阻力 f', blue) +
          vec(177, 123, 232, 123, 'mg sin θ', 263, 128, teal) +
          pin(177, 123, ink) +
          label(180, 171, '沿坡向上为正，a = 3 m/s²', ink) +
          note('制动力与其他阻力都沿坡向上', i, 199)
        )
      if (i === 3)
        return (
          gas(81, 47) +
          dash(189, 44, 189, 123) +
          brace(189, 42, 236, 'x', teal, -11) +
          label(189, 138, 'O', ink) +
          arrow(241, 97, 274, 97, teal) +
          arrow(231, 97, 179, 97, brick) +
          label(109, 127, '外压更大', brick) +
          label(180, 166, 'p (V₀ + Sx) = p₀V₀', blue, 17) +
          note('体积增大 Sx，内压随之降低', i, 199)
        )
      const { axes, trace } = chart({
        x: 42,
        w: 251,
        h: 115,
        y: 89,
        lo: -1,
        hi: 1,
        vertical: 0,
        vLabel: '回复力',
        hLabel: 'x',
      })
      return (
        axes +
        trace((q) => -0.66 * q, -1, 1, blue) +
        trace((q) => -0.94 * q, -1, 1, brick) +
        label(64, 68, '等温', blue) +
        label(110, 23, '绝热', brick) +
        label(152, 110, 'O', edge) +
        label(258, 46, '在平衡点附近', edge) +
        label(258, 68, '近似直线', edge) +
        note('相同微小位移，绝热时回复力更大', i, 199)
      )
    },
    [
      [
        '看导体条',
        '各导体条长相同，速率也相同。转到最高、最低处时速度都沿水平方向，与竖直磁场垂直，$a_1$、$a_2$ 中感应电动势最大。',
      ],
      [
        '沿坡列式',
        String.raw`取沿坡向上为正，$a=(20-5)/5=3\ \mathrm{m/s^2}$。位移大小为 $62.5\ \mathrm m$。用 $F+f-mg\sin\theta=ma$，得 $F\approx5230\ \mathrm N$。`,
      ],
      [
        '算内外压差',
        String.raw`取向右为正。等温膨胀后，内侧气体向右推活塞，外侧气体向左推。合力 $F_x=(p-p_0)S=-\dfrac{p_0S^2x}{V_0+Sx}$，负号表示指向左。`,
      ],
      [
        '小振动',
        String.raw`当 $|Sx|\ll V_0$，有 $F_x\approx-kx$，其中 $k=p_0S^2/V_0$，$f_1=\sqrt{k/M}/(2\pi)$。绝热膨胀时气体还会降温，内压下降更多，故 $f_2>f_1$。`,
      ],
    ],
    212
  )
  examFigure(
    'P2025-安徽-6',
    '逆时针转动的质点 M 和沿竖直轨道运动的质点 N',
    (i) => {
      if (i === 2) {
        const { axes, trace, mark, lineAt } = chart({
          x: 49,
          y: 92,
          h: 97,
          w: 249,
          hi: 1,
          hLabel: 't',
          vLabel: 'v',
          xt: [0, [0.25, 'T/4'], [0.5, 'T/2'], [0.75, '3T/4'], [1, 'T']],
          yt: [
            [-1, '−ωr'],
            [1, 'ωr'],
          ],
          below: true,
        })
        return (
          axes +
          trace((q) => cos(2 * pi * q), 0, 1, teal) +
          lineAt(0.5, 0, 0.5, -1) +
          rep(5, (j) => mark(j / 4, cos((j * pi) / 2), j % 2 ? brick : blue, 4.5)) +
          label(199, 24, 'v = ωr cos ωt', edge, 16) +
          note('两次过中点，速率都最大，速度反向', i, 189)
        )
      }
      const theta = i ? -36 : 0,
        [x, y] = xy(115, 103, 58, theta)
      return (
        o(115, 103, 58, 'none', edge, 2.1) +
        l(115, 103, x, y, ink, 1.8) +
        dash(115, 103, 252, 103) +
        dash(x, y, 252, y) +
        l(252, 36, 252, 164, edge, 3) +
        ball(x, y, 8, 'jade') +
        ball(252, y, 8, 'clay') +
        pin(115, 103, ink) +
        label(99, 123, 'O') +
        label(x + 13, y + 20, 'M', teal) +
        label(275, y + 5, 'N', brick) +
        (i
          ? arrow(x, y, ...xy(x, y, 52, theta - 90), teal) +
            arrow(252, y, 252, y - 52 * cos(theta * rad), brick) +
            label(283, 35, 'v', brick) +
            dash(
              x - 52 * sin(-theta * rad),
              y - 52 * cos(theta * rad),
              252,
              y - 52 * cos(theta * rad),
              gray
            ) +
            arc(115, 103, 24, -36, 0, teal, 2) +
            label(156, 100, 'ωt', blue) +
            label(204, 147, 'y = r sin ωt', edge)
          : arcArrow(115, 103, 78, -6, -54, teal) +
            label(75, 28, 't = 0', ink) +
            label(272, 29, '竖直轨道', edge)) +
        note(i ? 'M 的切向速度在竖直方向的分量就是 N 的速度' : 'M、N 始终在同一条水平线上', i, 189)
      )
    },
    [
      [
        '竖直投影',
        String.raw`取向上为正。初始时 M 在 O 的正右方，速度竖直向上。经过时间 $t$，M 转过 $\omega t$，其竖直分速度为 $\omega r\cos\omega t$。`,
      ],
      [
        '描出关键点',
        'N 从正向最大速度起步。经 $T/4$ 到最高点，速度为零。再过 $T/4$，速度达到负向最大。连成光滑的余弦曲线。',
      ],
    ],
    202
  )

  examFigure(
    'P2025-河北-9',
    '两物块分别用相同弹簧连接到对称斜面的底端',
    (i) => {
      if (i === 2) {
        const { axes, trace, mark, lineAt } = chart({
          x: 46,
          y: 92,
          w: 261,
          h: 99,
          lo: -1.1,
          hi: 1.1,
          vertical: 0,
          vLabel: '沿绳的合力',
          xt: [
            [-1, '−A'],
            [1, 'A'],
          ],
          hLabel: 'x',
        })
        return (
          axes +
          trace((q) => -q, -1, 1, teal) +
          [-1, 1].map((q) => lineAt(q, 0, q, -q) + lineAt(q, -q, 0, -q) + mark(q, -q, brick, 4.5)).join('') +
          label(260, 62, 'F = −2kx', teal, 16) +
          label(98, 136, '质量为 2m', ink) +
          note('两端的回复力大小相等，加速度大小也相等', i, 182)
        )
      }
      function side(s) {
        const a = s > 0 ? 25 : 155,
          x = 86 - s * 27 * i,
          y = -s * 10
        return g(
          180,
          55,
          rail(2, 0, 163, 5) +
            spring(163, y, x + 14, 5, 7) +
            l(163, 0, 163, y - s * 8, ink, 3) +
            l(0, y, x - 13, y, ink, 2) +
            panel(x - 14, y - 10, 28, 20, s > 0 ? 'azure' : 'jade') +
            (i
              ? dash(86, y - s * 17, 86, y + s * 12, gray) +
                arrow(x, y - 19 * s, x + 41 * s, y - 19 * s, brick, 2.7)
              : ''),
          a
        )
      }
      return (
        area(
          [
            [180, 55],
            [32, 124],
            [328, 124],
          ],
          ice
        ) +
        side(-1) +
        side(1) +
        pulley(180, 55, 10) +
        l(22, 130, 338, 130, ink, 2.1) +
        label(180, 111, '光滑', edge) +
        (i
          ? label(66, 45, '压缩 x', brick) +
            label(290, 45, '伸长 x', brick) +
            label(180, 154, '红箭头表示两个弹簧的弹力', edge)
          : label(102, 43, 'm', teal) +
            label(258, 43, 'm', blue) +
            label(179, 153, '起初两弹簧均为原长', edge)) +
        note(i ? '两弹力都促使左块沿斜面上升' : '左块沿斜面向下移动一小段后释放', i, 182)
      )
    },
    [
      [
        '看弹力',
        '以左块下滑为正。左块下移 $x$，右块就上移 $x$。左弹簧压缩向上推，右弹簧伸长向下拉。两弹力沿绳同向，合计 $-2kx$。',
      ],
      [
        '相加消张力',
        String.raw`把两块沿绳同一转向的运动方程相加，张力、重力沿坡分量分别抵消，得 $2ma=-2kx$。故做简谐运动，$T=2\pi\sqrt{m/k}$。代回单块方程，绳张力恒为 $mg\sin\theta$。`,
      ],
    ],
    195
  )
  examFigure(
    'P2025-海南-12',
    '沿斜面向下的匀强电场和用细绳、弹簧连接的两物块',
    (i) => {
      if (i === 2) {
        const { axes, trace, lineAt, mark, X, Y } = chart({
          x: 58,
          y: 95,
          w: 236,
          h: 110,
          hi: 1,
          bottom: 0,
          top: 4,
          vLabel: '下滑距离',
          hLabel: '时间',
          xt: [0, [1 / 3, 't/3'], [0.5, 't/2'], [1, 't']],
          yt: [
            [1, 'mg/k'],
            [2, '2mg/k'],
            [4, '4mg/k'],
          ],
        })
        return (
          axes +
          lineAt(0, 2, 1, 2) +
          lineAt(0.5, 0, 0.5, 2) +
          lineAt(1, 0, 1, 4) +
          lineAt(0, 1, 1 / 3, 1, brick) +
          lineAt(1 / 3, 0, 1 / 3, 1, brick) +
          trace((q) => 2 * (1 - cos(pi * q)), 0, 1, teal) +
          mark(1 / 3, 1, brick, 5) +
          mark(0.5, 2, blue, 4) +
          label(235, 121, '平衡位置', blue) +
          label(205, 22, '振幅 A = 2mg/k', edge) +
          note('下滑 mg/k 时，离平衡位置还差半个振幅', i, 201)
        )
      }
      const x = 104 + i * 36,
        y = 118 - i * 36
      return (
        area(
          [
            [63, 164],
            [255, 53],
            [255, 164],
          ],
          ice
        ) +
        rail(44, 164, 317, 7) +
        g(
          255,
          53,
          rail(0, -3, 216, 5) +
            l(0, 10, x - 17, 10, ink, 2) +
            crate(x, 22, 34, 24, 'jade') +
            arrow(67, 48, 151, 48, teal, 2.5) +
            (i ? arrow(109, 27, 143, 27, blue) : ''),
          150
        ) +
        l(265, 53, 265, y - 12, ink, 2) +
        pulley(255, 53, 10) +
        panel(252, y - 12, 26, 24, 'ochre') +
        g(265, y + 12, spring(0, 0, 152 - y, 6, 7), 90) +
        label(...xy(250, 49, x, 150), 'M', ink) +
        label(265, y + 5, 'N') +
        label(136, 48, 'E', teal) +
        label(134, 158, '30°') +
        (i
          ? arrow(288, 118, 288, 82, blue) +
            label(317, 105, '上移', blue) +
            label(204, 130, '伸长 mg/k', brick) +
            label(72, 75, '速率最大', brick)
          : label(294, 149, 'k', edge) + label(73, 77, '带正电', edge) + label(266, 22, '绳刚好伸直', edge)) +
        note(i ? 'M 从释放到平衡位置共下滑 2mg/k' : '两物块质量均为 m，N 不带电', i, 201)
      )
    },
    [
      [
        '换平衡点',
        String.raw`释放前弹簧承受 N 的重力，压缩 $mg/k$。共同平衡时，M 沿坡向下受 $qE+mg\sin30^\circ=2mg$，比 N 的重力大 $mg$，弹簧要伸长 $mg/k$。`,
      ],
      [
        '从端点计时',
        String.raw`系统等效质量为 $2m$，最大速率为 $A\sqrt{k/(2m)}=\sqrt{2mg^2/k}$。首次下滑到底用时 $t$，时间 $\tau$ 内下滑距离为 $A[1-\cos(\pi\tau/t)]$。令其等于 $A/2$，得 $\tau=t/3$。`,
      ],
    ],
    214
  )
  examFigure(
    'P2025-湖北-9',
    '细线悬挂上球，两球之间用弹簧相连',
    (i) => {
      const upper = (x, top) =>
        pivot(x, 23, 58) +
        l(x, 23, x, 57, edge, 2) +
        ball(x, 61, 10, 'azure') +
        label(x + 20, 67, 'a') +
        label(x - 21, top + 5, 'b', brick)
      function chain(x, y) {
        return upper(x, y) + g(x, 71, spring(0, 0, y - 81, 6, 8), 90) + ball(x, y, 10, 'clay')
      }
      if (i === 2)
        return (
          ball(78, 61, 12, 'azure') +
          label(109, 66, 'a') +
          label(78, 137, '临界时刻', ink) +
          vec(78, 61, 78, 101, 'mg', 44, 95, brick) +
          vec(78, 61, 78, 21, '弹力', 42, 44, teal) +
          label(237, 42, '绳刚好不受拉力', ink) +
          label(237, 75, '弹簧向上推 a', teal) +
          label(237, 110, '压缩量为 mg/k', blue) +
          label(237, 152, '最低张力不能为负', brick) +
          note('在临界状态，上球受力平衡', i, 213)
        )
      return (
        chain(96, 144) +
        chain(253, i ? 114 : 174) +
        dash(109, 144, 292, 144) +
        dim(287, 144, 287, i ? 114 : 174, blue) +
        label(306, i ? 133 : 163, 'l', blue, 16) +
        label(96, 191, '平衡', edge) +
        label(188, 94, i ? '上端点' : '下拉释放', edge) +
        (i
          ? label(189, 45, '假设 a 静止', blue) + label(177, 136, 'b 的平衡高度', gray, 13)
          : label(186, 45, '两球质量相同', edge)) +
        note(i ? 'b 运动到最高处时，绳的张力最小' : '竖直下拉 b，离开平衡位置 l', i, 213)
      )
    },
    [
      [
        '先假设上球不动',
        '下球 b 的平衡位置对应弹簧伸长 $mg/k$，从下端点静止释放时振幅为 $l$。到上端点时，弹簧伸长量为 $mg/k-l$，负值表示压缩。',
      ],
      [
        '判断绳是否松弛',
        String.raw`上球 a 受重力和弹簧作用，绳张力最小值为 $mg+k(mg/k-l)=2mg-kl$。只有 $l\leqslant2mg/k$，绳才能保持绷直。若超过临界值，上球会被推起。`,
      ],
    ],
    226
  )

  examFigure(
    'P2026-浙江（1月）-17',
    '长平板两边连接圆弧面，两物块从不同方向进入槽内',
    (i) => {
      if (!i)
        return (
          r(43, 23, 263, 146, ice) +
          r(43, 60, 263, 71, white) +
          l(43, 60, 306, 60, edge, 2.3) +
          l(43, 131, 306, 131, edge, 2.3) +
          l(43, 60, 43, 131, edge, 1.6) +
          l(306, 60, 306, 131, brick, 3.2) +
          label(28, 65, 'M') +
          label(28, 136, 'P') +
          label(323, 65, 'N') +
          label(323, 136, 'Q') +
          label(189, 46, '圆弧面', blue) +
          label(188, 101, '平板', edge) +
          ball(181, 157, 8, 'clay') +
          label(202, 162, 'A') +
          dash(181, 151, 181, 131) +
          pin(181, 131, edge) +
          label(181, 122, 'B') +
          ball(69, 103, 6, 'jade') +
          label(57, 88, 'b') +
          arrow(72, 100, 112, 60, teal) +
          pin(112, 60, teal) +
          arc(112, 60, 24, 135, 180, teal) +
          label(117, 48, 'O') +
          label(76, 79, '45°', blue) +
          brace(181, 177, 306, 'L', ink) +
          dim(274, 60, 274, 131, edge) +
          label(260, 100, 'd', ink) +
          note('俯视示意，B 在 A 所在的横截面内', i, 220)
        )
      if (i === 1)
        return (
          p('M16 60 A112 112 0 0 0 122 136 H238 A112 112 0 0 0 344 60', edge, 4) +
          ball(54, 102, 9, 'clay') +
          label(39, 87, 'A') +
          label(140, 157, 'B') +
          dash(54, 111, 122, 111, gray) +
          dim(77, 111, 77, 136, blue) +
          label(59, 133, 'h', blue) +
          pin(122, 136, brick, 5) +
          vec(122, 136, 177, 136, 'v₀', 168, 162, teal) +
          vec(122, 136, 122, 66, 'Fₙ', 104, 68, blue) +
          vec(122, 136, 122, 192, 'mg', 95, 192, brick) +
          arrow(270, 64, 270, 105, gray, 1.7, 7) +
          label(270, 46, 'h 远小于 r', ink) +
          label(222, 189, '平板宽 d', edge) +
          note('横截面示意，放大圆弧两端的高度', i, 220)
        )
      if (i === 2) {
        const pair = (y, after) =>
          ball(120, y, 8, 'jade') +
          ball(216, y, 13, 'clay') +
          label(120, y + 25, 'b · m/3') +
          label(216, y + 27, 'a · m') +
          (after
            ? vec(120, y, 80, y, 'v₀/2', 94, y - 13, teal) + vec(216, y, 256, y, 'v₀/2', 246, y - 17, brick)
            : vec(120, y, 200, y, 'v₀', 155, y - 13, teal) + label(257, y + 6, '静止', brick))
        return (
          label(53, 57, '碰前', ink) +
          label(53, 152, '碰后', ink) +
          pair(52, false) +
          pair(147, true) +
          dash(25, 100, 331, 100, gray) +
          note('最高点处只需研究沿槽方向的一维弹碰', i, 220)
        )
      }
      // Unroll the two shallow arcs. Each dark line is one trip over the flat.
      const u = 0.2 * pi,
        q = 2 * u + 0.2,
        X = (x) => 48 + 81 * x,
        Y = (y) => 103 + 81 * y
      return (
        r(18, Y(-0.2), 322, 32.4, ice) +
        [0, 1]
          .map(
            (k) =>
              r(X(k * q + u), 18, 16.2, 170, '#cbeed9') +
              curve((t) => [X(k * q + t), Y((-0.2 - 0.8 * cos(t / 0.4)) * (k ? -1 : 1))], 0, u, blue, 2.5) +
              l(X(k * q + u), Y(k ? 0.2 : -0.2), X(k * q + u + 0.2), Y(k ? -0.2 : 0.2), teal, 4) +
              curve(
                (t) => [X(k * q + u + 0.2 + t), Y((0.2 + 0.8 * sin(t / 0.4)) * (k ? -1 : 1))],
                0,
                u,
                blue,
                2.5
              ) +
              pin(X(k * q + u), Y(k ? 0.2 : -0.2), teal) +
              pin(X(k * q + u + 0.2), Y(k ? -0.2 : 0.2), teal)
          )
          .join('') +
        ball(48, Y(-1), 7, 'clay') +
        label(46, 48, '碰后', edge) +
        brace(X(u), 58, X(q + u), '相隔 0.4π + 0.2 m', ink, -13) +
        label(57, 108, '平板', blue) +
        label(287, 109, '沿槽方向', teal) +
        arrow(250, 126, 327, 126, teal) +
        label(62, 167, '第 1 次', teal) +
        label(266, 167, '第 2 次', teal) +
        note('出口落在绿色区间内，物块就从平板离开', i, 220)
      )
    },
    [
      [
        '分解运动',
        String.raw`由机械能守恒得 $v_0=\sqrt{2gh}$，在 B 点 $F_N=mg+mv_0^2/r$。沿圆弧的回复力近似为 $-mgx/r$，从最高点回到平板用时 $\pi\sqrt{r/g}/2$。`,
      ],
      [
        '处理弹碰',
        String.raw`b 从 O 以 $45^\circ$ 进入弧面，沿槽和横向分速度大小均为 $v_0$，故 $v_b=\sqrt2v_0$。到最高点时横向分速度为零。沿槽由动量守恒和机械能守恒得 $v_a=v_0/2$。`,
      ],
      [
        '逐段累加',
        String.raw`把圆弧展开。a 每段下滑沿槽前进 $0.2\pi\ \mathrm m$，横穿平板时再前进 $0.2\ \mathrm m$。所以 $L$ 以米计，满足 $0.2\pi<L-n(0.4\pi+0.2)<0.2\pi+0.2$，其中 $n=0,1,2,\ldots$。`,
      ],
    ],
    233
  )
  examFigure(
    'P2026-海南-9',
    '简谐运动的位移随时间变化图线',
    (i) => {
      const { axes, trace, mark, lineAt, X, Y, pos } = chart({
        x: 48,
        y: 91,
        h: 98,
        w: 238,
        hi: 8,
        vLabel: 'y',
        hLabel: 't/s',
        xt: [0, 2, 4, 6, 8],
        below: true,
      })
      return (
        (i === 1 ? r(X(0), Y(1), 238, 98, ice) : '') +
        axes +
        trace((q) => sin((pi * q) / 4), 0, 8, blue) +
        lineAt(0, 1, 2, 1) +
        lineAt(2, 0, 2, 1) +
        lineAt(0, -1, 6, -1) +
        lineAt(6, 0, 6, -1) +
        (i === 1
          ? mark(0, 0, teal, 5) +
            mark(8, 0, teal, 5) +
            arrow(48, 91, 73, 59, teal) +
            arrow(261, 123, 286, 91, teal) +
            brace(X(0), 37, X(8), 'T = 8 s', ink, -15)
          : i === 2
            ? lineAt(3, 0, 3, sqrt(0.5), teal) +
              mark(3, sqrt(0.5), brick, 5) +
              arrow(
                ...pos(2.07, sqrt(0.5) * (1 + (0.93 * pi) / 4)),
                ...pos(4.54, sqrt(0.5) * (1 - (1.54 * pi) / 4)),
                brick
              ) +
              label(X(3), 113, '3', brick) +
              label(230, 39, '切线向右下倾斜', brick)
            : label(235, 25, '纵轴表示位移', edge)) +
        note(
          [
            '观察 2 s、3 s 和 4 s 时的运动状态',
            '连续两次以相同方向经过平衡位置',
            '3 s 时位移为正，速度为负，正返回平衡位置',
          ][i],
          i,
          188
        )
      )
    },
    [
      [
        '找完整周期',
        String.raw`从零时刻起，到第 $4\ \mathrm s$ 末虽然位移再次为零，但此时运动方向相反。到第 $8\ \mathrm s$ 末位移和速度才第一次同时恢复初值。`,
      ],
      [
        '读切线斜率',
        String.raw`第 $3\ \mathrm s$ 末图线在横轴上方且斜率为负，质点正向平衡位置运动。第 $2\ \mathrm s$ 末回复力最大，第 $4\ \mathrm s$ 末过平衡位置时速率最大。`,
      ],
    ],
    201
  )
})()
