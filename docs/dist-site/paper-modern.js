'use strict'
;
// paper-modern.js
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

  // A bob location is measured from the suspension point to its centre.
  function pendulum(x, y, length, angle = 0, color = 'azure', size = 9) {
    const [u, v] = xy(x, y, length, 90 - angle)
    return l(x, y, u, v, ink, 2) + pivot(x, y, 45) + ball(u, v, size, color)
  }
  examFigure(
    'P2022-上海-18',
    '多次改变摆线长度后得到的周期平方与摆线长的关系图',
    (i) => {
      if (i === 1)
        return (
          arc(101, 30, 104, 58, 122, gray, 1.4, '5 3') +
          dash(101, 31, 101, 165, blue) +
          pendulum(101, 30, 104, 0, 'slate', 10) +
          arrow(101, 134, 162, 134, teal) +
          label(155, 121, 'v', teal) +
          label(100, 175, '最低点标线', blue) +
          dim(64, 30, 64, 124, ink) +
          label(46, 83, 'l', ink, 16) +
          dim(83, 124, 83, 144, brick) +
          label(69, 149, 'd', brick) +
          label(245, 54, '摆球小且重', edge) +
          label(245, 88, '摆线长且轻', edge) +
          label(245, 130, '过标线时开始计时', blue) +
          note('过最低点时速度最大，容易判定通过的时刻', i, 202)
        )
      const { axes, X, Y, trace, lineAt, mark } = chart({
        x: 55,
        y: 98,
        w: 221,
        h: 117,
        lo: 65,
        hi: 100,
        bottom: 2.5,
        top: 4,
        base: 2.5,
        vLabel: 'T²/s²',
        hLabel: 'l/cm',
        xt: [74, 95],
        yt: [[3, '3.00'], 3.85],
        cap: '截取直线的局部',
      })
      return (
        axes +
        lineAt(65, 3, 74, 3) +
        lineAt(74, 2.5, 74, 3) +
        lineAt(65, 3.85, 95, 3.85) +
        lineAt(95, 2.5, 95, 3.85) +
        trace((u) => 3 + ((u - 74) * 0.85) / 21, 65, 95, blue) +
        mark(74, 3, blue) +
        mark(95, 3.85, blue) +
        (i
          ? l(X(74), Y(3), X(95), Y(3), teal, 3) +
            l(X(95), Y(3), X(95), Y(3.85), brick, 3) +
            label(183, 139, '0.21 m', teal) +
            label(295, 89, '0.85 s²', brick)
          : '') +
        note(i ? '先把横坐标的差换成米，再求斜率' : '两次读数都取自同一直线', i, 202)
      )
    },
    [
      [
        '计时位置',
        '使线的质量远小于球的质量，球的直径远小于线长。球到最高点时几乎不动，时刻难判断。经过最低点时速度最大，越过标线的瞬间更容易看清。',
      ],
      [
        '读斜率',
        String.raw`设球半径为 $R$，则 $T^2=4\pi^2(l+R)/g$。由两点得斜率 $k=(3.85-3.00)/(0.95-0.74)\approx4.05\ \mathrm{s^2/m}$。用 $g=4\pi^2/k$，得约 $9.75\ \mathrm{m/s^2}$。`,
      ],
    ],
    215
  )
  examFigure(
    'P2022-海南-4',
    '甲、乙两单摆在同一地点的振动图像',
    (i) => {
      if (i === 2)
        return (
          pendulum(90, 30, 56, 0, 'clay') +
          pendulum(253, 30, 126, 0, 'azure') +
          dim(48, 30, 48, 86, brick) +
          dim(211, 30, 211, 156, blue) +
          label(123, 57, '甲', brick) +
          label(292, 76, '乙', blue) +
          label(88, 117, '4 份', brick, 16) +
          label(292, 127, '9 份', blue, 16) +
          note('同一地点，摆长之比等于周期比的平方', i, 203)
        )
      const { axes, X, trace, mark } = chart({
        x: 39,
        y: 101,
        h: 93,
        w: 247,
        hi: 1.2,
        vLabel: 'y',
        hLabel: 't/s',
        xt: [0, 0.4, 0.8, 1.2],
        below: true,
      })
      return (
        axes +
        trace((u) => sin((2 * pi * u) / 0.8), 0, 1.2, brick) +
        trace((u) => 0.6 * sin((2 * pi * u) / 1.2), 0, 1.2, blue) +
        (i
          ? brace(X(0), 44, X(0.8), '甲  0.8 s', brick, -17) +
            brace(X(0), 177, X(1.2), '', blue, -9) +
            label(321, 182, '乙 1.2 s', blue, 13) +
            mark(0.8, 0, brick, 5) +
            mark(1.2, 0, blue, 5)
          : label(82, 38, '甲', brick) + label(132, 65, '乙', blue)) +
        note(i ? '从零时刻起，到下一次向正方向过零点' : '两摆的位移都从零开始增加', i, 203)
      )
    },
    [
      [
        '找相同状态',
        String.raw`从零时刻开始，甲第一次同向经过平衡位置在 $0.8\ \mathrm s$，乙在 $1.2\ \mathrm s$。两者周期之比为 $2:3$。`,
      ],
      [
        '平方后比较',
        String.raw`由 $T=2\pi\sqrt{l/g}$ 得 $l=gT^2/(4\pi^2)$。两摆在同一地点，$g$ 相同，故摆长之比为 $2^2:3^2=4:9$。`,
      ],
    ],
    216
  )
  examFigure(
    'P2023-河北-11',
    '用光电门记录小钢球的摆动周期',
    (i) => {
      if (!i)
        return (
          panel(57, 28, 10, 137, 'slate') +
          rail(39, 22, 180, 8) +
          shelf(25, 165, 209, 9) +
          arc(144, 30, 101, 67, 114, blue, 1.7, '5 3') +
          dash(144, 30, 144, 146) +
          pendulum(144, 30, 101, -23, 'slate') +
          panel(128, 118, 31, 46, 'slate') +
          panel(132, 128, 23, 35, 'azure') +
          l(160, 142, 190, 159, ink, 2) +
          l(190, 159, 245, 159, ink, 2) +
          handset(259, 138, 38, 55) +
          label(256, 35, '小角度摆动', edge) +
          label(245, 89, '光电门', blue) +
          l(204, 86, 152, 117, gray, 1.5) +
          label(110, 60, 'L', blue) +
          note('侧视示意，钢球经过光电门时记录信号', i, 203)
        )
      if (i === 1)
        return (
          r(26, 56, 157, 79, ice) +
          r(183, 32, 131, 129, fog) +
          l(183, 32, 183, 161, edge, 2.5) +
          l(24, 95, 183, 95, ink, 1.7) +
          rep(
            5,
            (j) =>
              l(60 + 30 * j, 95, 60 + 30 * j, 121, ink, 1.8) +
              (j < 4 ? l(75 + 30 * j, 95, 75 + 30 * j, 71, ink, 1.4) : '') +
              t(60 + 30 * j, 140, String(16 + j), ink, 13)
          ) +
          rep(
            10,
            (j) =>
              l(183, 130 - 10 * j, 183 + (j % 5 ? 23 : 42), 130 - 10 * j, ink, 1.6) +
              (j % 5 ? '' : label(249, 135 - 10 * j, String(j), edge))
          ) +
          l(183, 95, 266, 95, brick, 2, '4 3') +
          label(290, 100, '3.5', brick, 15) +
          label(105, 32, '固定刻度', ink) +
          label(262, 20, '可动刻度', edge) +
          label(173, 174, '20 mm + 3.5 × 0.01 mm', blue, 16) +
          note('基准线位于第 3 格与第 4 格正中间', i, 203)
        )
      const { axes, trace, X, Y } = chart({
        x: 48,
        y: 96,
        w: 232,
        h: 120,
        lo: 2.4,
        hi: 4.4,
        bottom: 0.55,
        top: 1.1,
        base: 0.55,
        vLabel: 'l/m',
        hLabel: 'T²/s²',
        xt: [2.4, 3.2, 4, 4.4],
        yt: [0.6, 0.8, 1],
      })
      return (
        axes +
        trace((u) => 0.25 * u, 2.4, 4.4, blue, 2.6) +
        trace((u) => 0.25 * u - 0.01, 2.4, 4.4, brick, 1.6, 66, '3 3') +
        l(X(2.4), Y(0.6), X(4), Y(0.6), teal, 1.9) +
        l(X(4), Y(0.6), X(4), Y(1), teal, 1.9) +
        label(206, 22, '漏加半径，图线下移约 1 cm', brick, 13) +
        label(114, 73, '斜率不变', blue) +
        note('两条直线平行，都用斜率求 g', i, 203)
      )
    },
    [
      [
        '读球径',
        String.raw`钢球自然下垂时测线长 $L$，图中测微器读数 $d=20+3.5\times0.01=20.035\ \mathrm{mm}$。摆长 $l=L+d/2$。小角度静止释放，摆动平面与光电门的 U 形平面垂直。`,
      ],
      [
        '平移图线',
        String.raw`由 $l=gT^2/(4\pi^2)$，图线斜率约为 $0.25\ \mathrm{m/s^2}$，得 $g=9.87\ \mathrm{m/s^2}$。误用 $L=l-d/2$ 只减去固定长度。拟合时允许有截距，斜率就不变。`,
      ],
    ],
    216
  )

  // The two scales have a real pitch difference, even in the enlarged view.
  function vernierSlice({ start, offset, count, division, coincidence, visible, answer }) {
    const step = 283 / count,
      X = (x) => 39 + step * (x - start),
      U = (n) => X(offset + n * (1 - 1 / division))
    const x = U(coincidence)
    return (
      r(27, 42, 308, 44, ice) +
      r(U(0) - 9, 87, 344 - U(0), 52, fog) +
      l(27, 86, 335, 86, edge, 1.7) +
      rep(count + 1, (j) => {
        const v = start + j,
          u = X(v)
        return (
          l(u, 86, u, 69 - (v % 5 ? 0 : 7), edge, 1.4) +
          (count >= 16 && v % 2 ? '' : label(u, 57, String(v), ink, 13))
        )
      }) +
      rep(
        visible + 1,
        (j) =>
          l(U(j), 86, U(j), j % 5 ? 103 : 111, edge, 1.4) +
          (j % 5 ? '' : label(U(j), 130, String(division === 50 ? j / 5 : j), edge, 13))
      ) +
      (answer
        ? l(x, 62, x, 113, brick, 2.8) +
          arrow(U(0), 150, U(0), 133, teal, 1.8, 6) +
          label(180, 24, '主尺以 mm 标数，游标第 ' + coincidence + ' 格对齐', brick, 13)
        : label(180, 25, division + ' 分度游标卡尺 · 主尺单位 mm', ink))
    )
  }
  examFigure(
    'P2023-重庆-11',
    '摆球直径的游标读数和用视频测得的单摆周期',
    (i) => {
      if (i === 2) {
        const { axes, trace, mark, lineAt } = chart({
          x: 52,
          w: 235,
          h: 110,
          y: 91,
          hi: 1500,
          bottom: 0,
          top: 0.32,
          vLabel: 'Δg/(m/s²)',
          hLabel: 'l/mm',
          xt: [0, 300, 600, 900, 1200, 1500],
          yt: [0.1, 0.2, 0.3],
        })
        const f = (u) => (9.86 * 9.6) / (u + 9.6)
        return (
          axes +
          trace(f, 300, 1350, teal) +
          [350, 1000]
            .map((x) => lineAt(0, f(x), x, f(x)) + lineAt(x, 0, x, f(x)) + mark(x, f(x), brick))
            .join('') +
          label(236, 46, '漏算同一段半径', edge) +
          label(236, 69, '长摆受影响更小', teal) +
          note('两种算法的差值随线长增加而减小', i, 201)
        )
      }
      return (
        vernierSlice({
          start: 17,
          offset: 19.2,
          count: 18,
          division: 50,
          coincidence: 10,
          visible: 15,
          answer: i,
        }) +
        label(180, 168, i ? 'd = 19 mm + 10 × 0.02 mm' : '摆线长 990.1 mm，周期 2.00 s', edge, 15) +
        note(i ? '线长再加球半径，才是摆长' : '放大部分刻度，观察哪两条刻线对齐', i, 201)
      )
    },
    [
      [
        '量到球心',
        String.raw`游标零刻线在主尺 $19\ \mathrm{mm}$ 之后，第 10 格与主尺刻线重合，得 $d=19.20\ \mathrm{mm}$。摆长为 $999.7\ \mathrm{mm}$，代入 $g=4\pi^2(l+d/2)/T^2$ 得 $9.86\ \mathrm{m/s^2}$。`,
      ],
      [
        '解释偏差',
        String.raw`忽略半径会把摆长读短，算得的重力加速度偏小。相对偏差为 $\Delta g/g=(d/2)/(l+d/2)$。球径固定时，摆线越长，漏掉的半径所占比例越小。`,
      ],
    ],
    214
  )
  examFigure(
    'P2024-广西-11',
    '用长尾夹或绕线的方式悬挂摆球',
    (i) => {
      if (!i)
        return (
          split(180, 33, 119) +
          [87, 265]
            .map((x, j) =>
              g(
                x,
                0,
                rail(-62, 54, 62, 21) +
                  l(0, 71, 0, 141, ink, 2.2) +
                  ball(0, 142, 10, 'slate') +
                  (j
                    ? rep(5, (n) => l(-13 + 6 * n, 54, -10 + 6 * n, 75, ink, 3))
                    : panel(-23, 47, 46, 34, 'azure') + p('M-12 79 L-16 29 Q0 7 16 29 L12 79', edge, 3.5)) +
                  label(0, 175, j ? '直接缠绕' : '长尾夹夹紧', edge)
              )
            )
            .join('') +
          note('比较摆线与支架的连接处', i, 203)
        )
      if (i === 1)
        return (
          vernierSlice({
            start: 8,
            offset: 10.6,
            count: 13,
            division: 10,
            coincidence: 6,
            visible: 10,
            answer: true,
          }) +
          label(180, 165, '10 mm + 6 × 0.1 mm = 1.06 cm', blue, 15) +
          note('读数换成厘米时，小数点向左移一位', i, 203)
        )
      const { axes, trace, mark, lineAt } = chart({
        x: 57,
        y: 102,
        w: 241,
        h: 98,
        vLabel: 'x',
        hLabel: 't',
        yt: [
          [-1, '−A'],
          [1, 'A'],
        ],
        xt: [0, [0.25, 'T/4'], [0.5, 'T/2'], [0.75, '3T/4'], [1, 'T']],
        below: true,
      })
      return (
        axes +
        trace((u) => cos(2 * pi * u), 0, 1, blue) +
        mark(0, 1, brick, 5) +
        lineAt(0.5, 0, 0.5, -1) +
        label(203, 30, '从正向端点释放', brick) +
        label(172, 75, 'A = L sin 5°', teal, 16) +
        note('释放时位移为正且最大，速度为零', i, 203)
      )
    },
    [
      [
        '稳定摆长',
        String.raw`用长尾夹夹住摆线，使悬点固定，摆动时摆长不变。游标卡尺每格对应 $0.1\ \mathrm{mm}$ 的读数差，读出球径 $1.06\ \mathrm{cm}$。`,
      ],
      [
        '确定初相',
        String.raw`小角度下近似做简谐运动，摆长 $L=gT^2/(4\pi^2)$。取释放侧为正，水平位移振幅 $A=L\sin5^\circ$，故 $x=A\cos(2\pi t/T)$。`,
      ],
    ],
    216
  )
  examFigure(
    'P2024-浙江（6月）-9',
    '细线两端挂在斜杆上，球可以沿细线光滑滑动',
    (i) => {
      // AB is 1.5 m. AP and BP make equal angles with the vertical OP.
      const xa = 111,
        ya = 106,
        xp = xa + 25 * sqrt(3),
        yp = ya + 75,
        xb = xa + 75 * sqrt(3),
        yb = ya - 75
      return (
        l(23, ya + 88 / sqrt(3), 272, yb - (272 - xb) / sqrt(3), edge, 5) +
        l(xa, ya, xp, yp, ink, 2) +
        l(xb, yb, xp, yp, ink, 2) +
        dash(xp, 29, xp, yp, gray) +
        g(
          xa,
          ya,
          poly(
            [
              [10, 0],
              [10, 10],
              [0, 10],
            ],
            edge,
            1.6
          ),
          -30
        ) +
        pin(xa, ya, ink) +
        pin(xb, yb, ink) +
        ball(xp, yp, 10, 'slate') +
        label(xa - 12, ya - 12, 'A') +
        label(xb - 18, yb - 10, 'B') +
        (i === 1
          ? vec(xp, yp, xp - 29, yp - 29 * sqrt(3), 'T', 109, 143, teal) +
            vec(xp, yp, xp + 29, yp - 29 * sqrt(3), 'T', 210, 143, teal) +
            arc(xp, yp, 38, 240, 300, teal, 1.7) +
            label(285, 86, '两侧张力相等', teal) +
            label(285, 113, '夹角平分', edge)
          : i === 2
            ? l(xp, 81, xp, yp, blue, 3) +
              pin(xp, 81, brick, 4) +
              label(xp + 16, 88, 'O', brick) +
              label(138, 119, 'L', blue) +
              label(272, 107, 'OP = 1 m', blue, 16) +
              label(272, 137, 'T ≈ 2 s', teal, 16) +
              label(xp + 22, 190, 'P')
            : label(188, 37, '1.5 m', blue) +
              label(259, 126, '垂直纸面', edge) +
              label(259, 150, '做微小摆动', edge)) +
        l(23, ya + 88 / sqrt(3), 108, ya + 88 / sqrt(3), gray, 1.5) +
        arc(23, ya + 88 / sqrt(3), 39, -30, 0, blue, 1.6) +
        label(80, 149, '30°', blue) +
        note(['A 端的细线与斜杆垂直', '等大拉力的合力竖直向上', '等效悬点取在重垂线与斜杆的交点'][i], i, 216)
      )
    },
    [
      [
        '先找对称轴',
        String.raw`静止时同一光滑细线两段的张力大小相等，合力竖直向上，故两段都与竖直方向成 $30^\circ$。竖直方向列式 $2F_T\cos30^\circ=mg$。`,
      ],
      [
        '求等效摆长',
        String.raw`设球心为 P。直角三角形 APB 中，$AP=AB\tan30^\circ$。在三角形 AOP 中，$OP=AP/\cos30^\circ=1\ \mathrm m$。因此 $T=2\pi\sqrt{OP/g}\approx2\ \mathrm s$。`,
      ],
    ],
    229
  )

  examFigure(
    'P2024-甘肃-5',
    '单摆位移随时间变化，图线上标出同一高度的 A、B、C 三点',
    (i) => {
      const { axes, trace, mark, lineAt, pos, X } = chart({
        x: 43,
        w: 250,
        y: 101,
        h: 99,
        hi: 1.22,
        vLabel: 'x/m',
        hLabel: 't/s',
        xt: [0, [0.2, '0.2π'], [0.6, '0.6π'], [1, '1.0π']],
        below: true,
      })
      const f = (q) => cos(2.5 * pi * q),
        a = Math.acos(0.6) / (2.5 * pi)
      return (
        axes +
        trace(f, 0, 1.22, blue) +
        lineAt(0, 0.6, 0.8 + a, 0.6) +
        (i === 1
          ? brace(X(0.2), 39, X(1), '0.8π s', teal, -12) +
            [0.2, 1]
              .map(
                (q) =>
                  mark(q, 0, teal, 5) +
                  arrow(...pos(q - 0.04, f(q - 0.04)), ...pos(q + 0.04, f(q + 0.04)), teal)
              )
              .join('')
          : i
            ? [a, 0.8 - a, 0.8 + a]
                .map((q, j) => {
                  const m = (j === 1 ? 2 : -2) * pi
                  return arrow(
                    ...pos(q - 0.087, 0.6 - 0.087 * m),
                    ...pos(q + 0.087, 0.6 + 0.087 * m),
                    j === 1 ? teal : brick,
                    2.5
                  )
                })
                .join('') + label(215, 24, '比较三条切线的斜率', edge)
            : '') +
        [a, 0.8 - a, 0.8 + a]
          .map(
            (q, j) =>
              mark(q, 0.6, j === 1 ? teal : brick) +
              label(X(q) + (j === 1 ? -14 : 15), 53, ['A', 'B', 'C'][j], edge)
          )
          .join('') +
        note(
          [
            '三点位移相同，速度一定相同吗？',
            '连续两次沿负方向经过平衡位置，相差一个周期',
            'A、C 斜率相同，B 的斜率符号相反',
          ][i],
          i,
          199
        )
      )
    },
    [
      [
        '从过零点读周期',
        String.raw`从 $0.2\pi\ \mathrm s$ 到 $1.0\pi\ \mathrm s$，单摆回到相同运动状态，$T=0.8\pi\ \mathrm s$。取 $g=10\ \mathrm{m/s^2}$，由 $l=gT^2/(4\pi^2)$ 得 $1.6\ \mathrm m$。`,
      ],
      [
        '从斜率判速度',
        '零时刻图线切线水平，初速度为零。A 和 C 相隔一个周期，速度相同。B 处切线向右上倾斜，速度方向与 A、C 处相反。',
      ],
    ],
    212
  )
  examFigure(
    'P2025-四川-5',
    '四个从同一侧同时释放、摆长依次增加的单摆',
    (i) => {
      const names = ['甲', '乙', '丙', '丁']
      if (!i)
        return (
          rail(19, 17, 341, 10) +
          rep(4, (j) => {
            const x = 52 + 85 * j,
              h = [47, 68, 94, 125][j]
            return (
              l(x, 26, x, 26 + h, ink, 2) +
              ball(x, 26 + h, 9, ['jade', 'azure', 'iris', 'clay'][j]) +
              label(x, 52 + h, names[j], ink)
            )
          }) +
          note('纸面内为静止位置，向纸面外拉开后释放', i, 207)
        )
      if (i === 1)
        return (
          label(175, 24, '甲完成两个周期的瞬间', ink) +
          rep(4, (j) => {
            const x = 55 + 84 * j,
              angle = j % 2 ? -15 : 15,
              h = 56 + 10 * j
            return (
              arc(x, 66, h, 70, 110, gray, 1.4, '4 3') +
              dash(x, 66, x, 66 + h, gray) +
              pendulum(x, 66, h, angle, j % 2 ? 'clay' : 'jade') +
              label(x, 47, names[j], ink) +
              label(x, 177, j % 2 ? '对侧' : '原侧', j % 2 ? brick : teal)
            )
          }) +
          note('各摆的侧视示意，向右为释放侧', i, 207)
        )
      return (
        label(185, 21, '同一段时间内完成的半周期数', edge) +
        rep(4, (j) => {
          const n = 4 - j,
            y = 48 + j * 40
          return (
            label(33, y + 5, names[j], ink) +
            rep(n, (k) => {
              const x = 56 + (220 * k) / n,
                u = 56 + (220 * (k + 1)) / n
              return (
                r(x + 2, y - 10, u - x - 4, 20, k % 2 ? fog : warm) +
                arrow(x + 4, y, u - 4, y, k % 2 ? teal : brick, 2, 7)
              )
            }) +
            label(308, y + 5, n + ' 个', j % 2 ? brick : teal)
          )
        }) +
        note('半周期的个数是整数，且从甲到丁严格递减', i, 207)
      )
    },
    [
      [
        '用端点计数',
        '每过半个周期，球就从一侧最高点到另一侧。回到释放侧要走偶数个半周期，到对侧要走奇数个半周期。甲刚好走了 4 个半周期。',
      ],
      [
        '利用长短顺序',
        String.raw`摆长依次增加，周期严格递增。相同时间内完成的半周期数只能是 $4,3,2,1$。由 $2T_{\text{甲}}=3T_{\text{乙}}/2$ 得 $T_{\text{甲}}:T_{\text{乙}}=3:4$。`,
      ],
    ],
    220
  )
  examFigure(
    'P2025-浙江（6月）-14',
    '测电池的端电压和电流，并记录单摆悬点处的拉力',
    (i) => {
      if (i === 1) {
        const { axes, trace, lineAt, mark } = chart({
          x: 45,
          w: 241,
          y: 96,
          h: 112,
          hi: 0.6,
          bottom: 1,
          top: 1.5,
          base: 1,
          vLabel: 'U/V',
          hLabel: 'I/A',
          xt: [0, 0.1, 0.2, 0.3, 0.4, 0.5, 0.6],
          yt: [1, 1.2, 1.4],
          cap: '按题表五组数据作图',
        })
        return (
          axes +
          trace((u) => 1.44211059 - 0.64902225 * u, 0, 0.6, blue) +
          [0.14, 0.22, 0.3, 0.37, 0.45].map((u, j) => mark(u, 1.35 - 0.05 * j, brick, 4)).join('') +
          mark(0, 1.4421, teal, 4.5) +
          lineAt(0.6, 1, 0.6, 1.053) +
          label(227, 69, '拟合直线', blue) +
          label(106, 137, 'U = E − Ir', edge, 15) +
          note('延长直线到电流为零处，读电动势', i, 202)
        )
      }
      if (i === 4) {
        return (
          pin(131, 35, ink, 4.5) +
          label(110, 37, '圆心', ink) +
          arc(131, 35, 130, 42, 138, edge, 5) +
          arc(131, 35, 111, 42, 138, teal, 2, '4 3') +
          l(131, 35, ...xy(131, 35, 130, 128), ink, 1.8) +
          label(66, 86, 'R', ink, 16) +
          dash(131, 35, 131, 165, teal) +
          label(168, 90, 'R − r', teal, 16) +
          ball(131, 146, 18, 'slate') +
          pin(131, 146, brick) +
          vec(131, 146, 212, 146, 'v', 207, 169, teal) +
          arcArrow(131, 146, 26, 174, 317, brick, 2) +
          label(282, 45, '小球半径 r', edge) +
          label(276, 81, '质心前进', teal) +
          label(276, 114, '球还在转动', brick) +
          note('放大示意，球心轨道半径小于槽的半径', i, 202)
        )
      }
      if (i === 3) {
        const { axes, X, Y, trace, mark } = chart({
          x: 58,
          y: 93,
          w: 220,
          h: 112,
          hi: 1,
          bottom: -0.24,
          top: 0.76,
          vLabel: '线长 l',
          hLabel: 'T²',
          xt: [[0.24, 'b']],
          yt: [[-0.24, '−h']],
        })
        return (
          axes +
          trace((u) => u - 0.24, 0, 0.24, gray, 1.8, 40, '5 3') +
          trace((u) => u - 0.24, 0.24, 1, teal) +
          mark(0.24, 0, brick, 5) +
          mark(0, -0.24, blue, 4) +
          label(138, 55, 'l = kT² − h', ink, 16) +
          label(246, 113, '斜率 k', teal) +
          label(227, 162, 'h = kb', blue, 16) +
          note('直线与横轴相交时，线长 l 为零', i, 202)
        )
      }
      const { axes, trace, X, mark } = chart({
        x: 36,
        w: 254,
        y: 96,
        h: 92,
        hi: 10.7,
        bottom: 0,
        top: 1.15,
        vLabel: '拉力',
        hLabel: 't/s',
        xt: [
          [0, '1.1277'],
          [10, '7.6530'],
        ],
      })
      return (
        axes +
        trace((u) => 0.6 + 0.4 * cos(2 * pi * u), 0, 10, blue, 2, 420) +
        (i
          ? rep(11, (j) => mark(j, 1, brick, 3.3)) +
            brace(X(0), 41, X(10), '10 个相邻峰间隔', teal, -15) +
            label(173, 157, '6.5253 s', teal)
          : label(204, 26, '悬点传感器记录 · 示意', edge)) +
        note(i ? '每次经过最低点，拉力都达到峰值' : '给出起止时刻，比较拉力和摆动的周期', i, 202)
      )
    },
    [
      [
        '拟合电池数据',
        String.raw`选甲，让电压表直接测路端电压。由 $U=E-Ir$，纵截距为 $E$，斜率绝对值为 $r$。按本站所引整理卷的五组数据作直线拟合，约得 $1.44\ \mathrm V$、$0.65\ \Omega$，与配套解析的读图值有差异。`,
      ],
      [
        '数间隔',
        String.raw`相邻峰间隔为半个摆动周期。图中 $10$ 个间隔为 $6.5253\ \mathrm s$，故 $T\approx1.31\ \mathrm s$。若光电门从第 1 次到第 $n$ 次遮光历时 $t$，则 $T=2t/(n-1)$。`,
      ],
      [
        '补重心高度',
        String.raw`设线的下端到球重心距离为 $h$，则 $l+h=gT^2/(4\pi^2)$。直线斜率 $k$ 给出 $g=4\pi^2 k$。令 $l=0$ 得 $h=kb$，其中 $b$ 是横截距。`,
      ],
      [
        '核对滚动模型',
        '小球滚动时，部分重力势能转化为转动动能，质心运动的半径也只有 $R-r$。小球远小于圆弧槽时，忽略转动会低估周期。用实测的较长周期直接套质点公式，算得的 $g$ 就偏小。',
      ],
    ],
    215
  )
  examFigure(
    'P2025-海南-14',
    '单摆周期测量与光线沿半圆玻璃砖半径入射',
    (i) => {
      function optics(x, y, radius, solved) {
        const u = x + radius * 0.625,
          v = y - radius * sqrt(1 - 0.625 ** 2)
        return (
          p(
            'M' + (x - radius) + ' ' + y + ' a ' + radius + ' ' + radius + ' 0 0 1 ' + 2 * radius + ' 0 z',
            edge,
            2,
            ice
          ) +
          l(x - radius, y - radius + 12, x - radius, y + 36, ink, 3.5) +
          dash(x, y - radius - 13, x, y + 12, gray) +
          dash(x, v, u, v, gray) +
          arrow(u + 11, v - 13.74, x, y, brick, 2.3, 7) +
          label(u + 20, v + 8, 'D') +
          label(x - 12, v - 3, 'E') +
          label(x, y + 22, 'O') +
          label(x + radius + 9, y + 7, 'B') +
          (solved
            ? arrow(x, y, x - radius, y, brick) +
              arc(x, y, 35, -90, -51.318, teal, 2) +
              label(x + 18, y - 41, 'θ', teal) +
              label((x + u) / 2, v - 29, '2.50 cm', teal) +
              label(x + radius / 2 + 9, y + 25, '4.00 cm', edge) +
              label(x - radius - 26, y - 17, '光屏', edge)
            : '')
        )
      }
      if (!i)
        return (
          pendulum(76, 35, 97, 0, 'slate') +
          dim(116, 35, 116, 123, gray) +
          label(149, 84, '79 cm', edge) +
          label(87, 166, '球径 20 mm', blue) +
          split(181, 24, 151) +
          optics(265, 132, 58, false) +
          note('左图测摆长，右图记录光点刚消失的位置', i, 202)
        )
      if (i === 1)
        return (
          pendulum(87, 30, 112, 0, 'slate', 12) +
          dim(56, 30, 56, 142, teal) +
          label(36, 89, 'L', teal, 16) +
          dash(69, 142, 142, 142) +
          label(101, 175, '悬点量到球心', edge) +
          label(245, 48, 'L = 0.8000 m', teal, 16) +
          label(245, 91, '30 次全振动', ink) +
          label(245, 117, '共 54.00 s', ink) +
          label(245, 156, 'T = 1.8 s', blue, 16) +
          note('从最低点开始计时，每次同向经过记一次', i, 202)
        )
      return (
        optics(169, 133, 101, true) +
        label(287, 46, '临界角 θ', teal) +
        note('临界时，折射光沿玻璃与空气的分界面传播', i, 202)
      )
    },
    [
      [
        '有效摆长',
        String.raw`球直径为 $20\ \mathrm{mm}$，摆长为 $79\ \mathrm{cm}+1\ \mathrm{cm}=80.00\ \mathrm{cm}$。由 $T=54/30=1.8\ \mathrm s$，取 $\pi^2=10$ 得 $g=4\pi^2 L/T^2\approx9.88\ \mathrm{m/s^2}$。`,
      ],
      [
        '全反射临界',
        String.raw`光沿半径进入玻璃，在弧面上方向不变。光点刚消失时，在 O 处的入射角达到临界角 $\theta$。由 $\sin\theta=DE/DO=2.50/4.00=1/n$，得 $n=1.6$。`,
      ],
    ],
    215
  )

  examFigure(
    'P2026-河南-1',
    '把同一单摆移到月面，仍由原来的小角度静止释放',
    (i) => {
      if (i === 2) {
        const { axes, trace, lineAt, mark } = chart({
          x: 47,
          w: 237,
          y: 100,
          h: 91,
          hi: 2.7,
          vLabel: 'x/A₀',
          hLabel: 't/T₀',
          xt: [0, 1, 2.5],
          yt: [-1, 1],
          below: true,
        })
        return (
          axes +
          trace((q) => cos(2 * pi * q), 0, 2.7, gray, 1.7, 150, '5 4') +
          trace((q) => cos((2 * pi * q) / 2.5), 0, 2.7, blue, 2.8) +
          lineAt(2.5, 0, 2.5, 1) +
          mark(1, 1, gray) +
          mark(2.5, 1, blue) +
          label(138, 35, '地球', gray) +
          label(267, 35, '月球', blue) +
          note('按选项示意，月面上完成一次往复用时更长', i, 204)
        )
      }
      return (
        sky(360, 51) +
        globe(47, 25, 19) +
        globe(227, 25, 16, true) +
        t(108, 30, '地球', ivory, 16) +
        t(289, 30, '月球', ivory, 16) +
        split(180, 62, 116) +
        [80, 260]
          .map(
            (x) =>
              dash(x, 69, x, 156) +
              pendulum(x, 69, 83, 23, 'clay') +
              (i
                ? brace(x, 164, x + 83 * sin(23 * rad), 'A₀', teal)
                : arc(x, 69, 36, 67, 90, blue, 1.8) + label(x + 35, 104, 'θ', blue, 16))
          )
          .join('') +
        note(i ? '摆长与初始偏角相同，振幅相同' : '两次拉开的角度相同，示意图中放大显示', i, 204)
      )
    },
    [
      [
        '比较振幅',
        '取释放侧为正，振幅由摆长和初始偏角决定。两者都没变，故月面振幅仍为 $A_0$。图线应从 $x/A_0=1$ 开始。',
      ],
      [
        '比较周期',
        String.raw`由 $T=2\pi\sqrt{l/g}$，月面重力加速度较小，周期较长。月面重力加速度约为地球表面的六分之一，故周期约为原来的 $\sqrt6$ 倍。`,
      ],
    ],
    217
  )
  examFigure(
    'P2026-浙江（6月）-11',
    '黑体辐射、单摆受迫振动、电容器充电和材料电阻的关系曲线',
    (i) => {
      const captions = [
        ['辐射强度', '波长'],
        ['振幅', '频率'],
        ['电流', '时间'],
        ['电阻', '温度'],
      ]
      const resonance = (u, a) => 0.029 / sqrt((a * a - u * u) ** 2 + (0.1 * u) ** 2)
      const spectrum = (u, a) => ((0.33 / u) ** 5 * (Math.exp(4.965) - 1)) / (Math.exp((4.965 * a) / u) - 1)
      function graph(kind, x, y, w, h, detail = false) {
        const funcs = [
          [(u) => spectrum(u, 0.435), (u) => spectrum(u, 0.33)],
          [(u) => resonance(u, 0.31), (u) => resonance(u, 0.49)],
          [(u) => Math.exp(-u / 0.156), (u) => Math.exp(-u / 0.287)],
          [(u) => 0.48 + 0.1 * u, (u) => 0.95 * Math.exp(-u / 0.26) + 0.04],
        ][kind]
        const [vertical, horizontal] = captions[kind]
        const X = (u) => x + w * u,
          Y = (v) => y - v * h
        const names = [
          ['T₁', 'T₂'],
          ['l₁', 'l₂'],
          ['C₁', 'C₂'],
          ['1', '2'],
        ][kind]
        const points =
          kind === 3
            ? [
                [0.82, 0.68],
                [0.82, 0.19],
              ]
            : kind === 2
              ? [
                  [0.18, 0.17],
                  [0.36, 0.49],
                ]
              : kind === 1
                ? [
                    [0.17, 0.87],
                    [0.59, 0.65],
                  ]
                : [
                    [0.43, 0.36],
                    [0.55, 0.88],
                  ]
        return (
          (detail && kind === 2
            ? [1, 0]
                .map((j) =>
                  area(
                    [[x, y], ...Array.from({ length: 101 }, (_, k) => [X(k / 100), Y(funcs[j](k / 100))])],
                    j ? peach : ice
                  )
                )
                .join('')
            : '') +
          arrow(x - 3, y, x + w + 7, y, ink, 1.6, 6) +
          arrow(x, y + 3, x, y - h - 8, ink, 1.6, 6) +
          label(x + 16, y - h - 11, vertical, edge, 13) +
          label(x + w + 4, y + 18, horizontal, edge, 13, 'end') +
          funcs
            .map((fn, j) => {
              const c = j ? brick : blue,
                a = [
                  [0.435, 0.33],
                  [sqrt(0.31 ** 2 - 0.005), sqrt(0.49 ** 2 - 0.005)],
                ][kind]?.[j]
              return (
                curve((u) => [X(u), Y(fn(u))], kind === 0 ? 0.064 : 0, 1, c, 2.2, 120) +
                label(X(points[j][0]), Y(points[j][1]), names[j], c, 15) +
                (detail && a ? dash(X(a), y, X(a), Y(fn(a)), c) + pin(X(a), Y(fn(a)), c) : '')
              )
            })
            .join('')
        )
      }
      if (!i)
        return (
          rep(4, (j) => graph(j, 32 + 175 * (j % 2), 85 + 102 * Math.floor(j / 2), 125, 58)) +
          note('先核对每幅图的横、纵轴，再比较曲线', i, 232)
        )
      if (i === 1)
        return (
          graph(1, 52, 165, 238, 111, true) +
          label(223, 36, '比较峰所在的频率', edge) +
          note('蓝线的共振峰靠左，对应的摆长较长', i, 232)
        )
      if (i === 2)
        return (
          graph(2, 49, 176, 249, 121, true) +
          label(225, 53, '多出的面积', brick) +
          arrow(204, 66, 143, 155, brick, 1.6, 6) +
          note('充电至同一电压，曲线下面积大，电容大', i, 232)
        )
      return (
        graph(0, 31, 159, 126, 102, true) +
        graph(3, 207, 159, 124, 102, true) +
        label(92, 198, '高温峰移向短波', brick) +
        label(269, 198, '金属电阻通常上升', blue) +
        note('左图比较峰的位置，右图看变化的方向', i, 232)
      )
    },
    [
      [
        '看共振峰',
        String.raw`弱阻尼下，共振峰所在频率近似等于固有频率。$l_1$ 对应的峰更靠左，固有频率较小。由 $f=\sqrt{g/l}/(2\pi)$，得 $l_1>l_2$。`,
      ],
      [
        '看充电量',
        '电流对时间图线下的面积代表电荷量。$C_2$ 对应的电荷量更多。充至同一电压时，$C=Q/U$，故 $C_2>C_1$。',
      ],
      [
        '看温度效应',
        '黑体温度越高，辐射峰值对应的波长越短，故 $T_2>T_1$。典型金属电阻随温度升高而增大，图中曲线 1 符合这一特征。',
      ],
    ],
    245
  )
  examFigure(
    'P2026-湖南-11',
    '手机视频拟合出的单摆速度随时间变化图线',
    (i) => {
      if (i === 2) {
        return (
          pendulum(112, 29, 106, 0, 'slate', 20) +
          panel(53, 48, 18, 122, 'sand') +
          rep(21, (j) => l(71, 53 + j * 5.2, j % 5 ? 62 : 57, 53 + j * 5.2, ink, 1.4)) +
          dash(31, 29, 121, 29, gray) +
          label(37, 58, '0', brick) +
          dim(83, 29, 83, 53, brick) +
          [115, 135, 155]
            .map(
              (y, j) =>
                l(71, y, 152, y, j === 1 ? blue : gray, j === 1 ? 2 : 1.4, '3 3') +
                label(161, y + 4, 'abc'[j], j === 1 ? blue : gray)
            )
            .join('') +
          label(241, 38, '悬点高度', edge) +
          label(247, 70, '零刻线偏低', brick) +
          label(262, 116, '应读球心 b', blue) +
          label(263, 153, '摆长读短', brick) +
          note('周期读数不变，测得的 g 随摆长一起偏小', i, 205)
        )
      }
      const { axes, trace, mark, lineAt, X } = chart({
        x: 43,
        w: 248,
        y: 100,
        h: 89,
        hi: 1.2,
        vLabel: 'v',
        hLabel: 't/s',
        xt: [0, [0.3, '0.3π'], [0.6, '0.6π'], [0.9, '0.9π'], [1.2, '1.2π']],
        below: true,
      })
      return (
        axes +
        trace((q) => sin((2 * pi * q) / 0.6), 0, 1.2, blue) +
        (i
          ? brace(X(0.15), 40, X(0.75), '0.6π s', teal, -14) +
            [0.15, 0.75].map((q) => lineAt(q, 0, q, 1, teal) + mark(q, 1, brick, 4.5)).join('')
          : label(198, 28, '从 4° 偏角处由静止释放', edge)) +
        note(i ? '相邻两个正向速度峰之间，恰好完成一次振动' : '横轴为时间，纵轴为沿摆动方向的速度', i, 205)
      )
    },
    [
      [
        '选同向的峰',
        String.raw`正向速度最大时，小球沿正方向经过平衡位置。相邻两次出现这一状态的时间差是 $T=0.6\pi\ \mathrm s$。相邻的正、负峰只隔半个周期。`,
      ],
      [
        '查量尺起点',
        String.raw`摆长要量悬点到球心 b 的距离。若零刻线低于悬点，读数会少算一段。由 $g=4\pi^2l/T^2$，摆长偏小会使计算结果偏小。`,
      ],
    ],
    218
  )
  examFigure(
    'P2026-贵州-11',
    '用挂衣架和细线悬挂金属球，用手机秒表计时',
    (i) => {
      if (i === 1) {
        const times = ['40.43 s', '40.50 s', '40.38 s']
        return (
          rep(3, (j) =>
            g(
              68 + 112 * j,
              0,
              handset(0, 73, 89, 86) + label(0, 69, times[j], edge, 15) + label(0, 99, '20 次', teal, 13)
            )
          ) +
          label(180, 149, '三次合计 121.31 s，共 60 次全振动', blue) +
          label(180, 181, 'T ≈ 2.02 s', teal, 16) +
          note('每次都从同一方向经过最低点时开始计时', i, 217)
        )
      }
      const y = 144
      return (
        shelf(25, 177, 157, 8) +
        panel(73, 19, 11, 158, 'sand') +
        p('M79 85 q-31 0 -40 -30 M79 64 q46 1 62 -26', edge, 5) +
        ball(39, 55, 6, 'clay') +
        ball(141, 38, 6, 'clay') +
        l(130, 51, 130, y - 11, ink, 2) +
        ball(130, y, 12, 'slate') +
        (i
          ? dim(158, 51, 158, 132, blue) +
            label(173, 92, 'L', blue, 15) +
            dim(158, 132, 158, 144, brick) +
            label(180, 143, 'd/2', brick) +
            label(263, 52, '摆长 L + d/2', teal) +
            label(266, 99, '体积小', edge) +
            label(266, 130, '质量大', edge) +
            label(266, 163, '阻力影响小', blue)
          : handset(248, 86, 55, 94, -8) +
            label(257, 31, '手机秒表', ink) +
            label(250, 161, '球径 1.82 cm', edge) +
            label(250, 187, '线长 100.37 cm', blue)) +
        note(i ? '线长只量到金属球的上端，别漏掉半径' : '每次记录 20 次全振动的总时间，重复三次', i, 217)
      )
    },
    [
      [
        '累积计时',
        String.raw`摆线长 $100.37\ \mathrm{cm}$ 时，三次计时相加为 $121.31\ \mathrm s$，对应 60 次全振动。周期平均值为 $121.31/60\approx2.02\ \mathrm s$。`,
      ],
      [
        '量到球心',
        String.raw`摆长为 $L+d/2$，所以 $g=2\pi^2(2L+d)/T^2$。选体积小、质量大的球，可减小空气阻力相对于重力的影响。`,
      ],
    ],
    230
  )

  // Mechanical waves. All angles in phase expressions are in radians.
  const tau = 2 * pi
  function bandWave(x, u, y, a, cycles, phase = 0, c = teal, w = 2.3, dash = 'none') {
    return curve(
      (q) => [x + (u - x) * q, y - a * sin(phase + tau * cycles * q)],
      0,
      1,
      c,
      w,
      Math.max(120, Math.ceil(45 * cycles)),
      dash
    )
  }
  examFigure(
    'P2022-上海-7',
    '声传感器在同一位置分别记录的两段空气声波信号',
    (i) => {
      if (i === 2)
        return (
          [0, 1]
            .map((j) => {
              const y = 53 + 87 * j,
                c = j ? blue : teal,
                length = j ? 69 : 138
              return (
                label(29, y + 5, j ? 'b' : 'a', c, 16) +
                dash(55, y, 331, y) +
                bandWave(55, 331, y, 18, j ? 4 : 2, j ? pi / 2 : 0, c) +
                brace(55, y - 26, 55 + length, j ? 'b 的波长' : 'a 的波长', c, -9)
              )
            })
            .join('') + note('在相同距离内，b 有四个波长，a 有两个', i, 193)
        )
      return (
        [0, 1]
          .map((j) => {
            const y = 48 + 88 * j,
              c = j ? blue : teal,
              L = j ? 57 : 114
            return (
              label(21, y + 4, j ? 'b' : 'a', c, 16) +
              (i ? r(48, y - 24, L, 48, j ? ice : fog) : '') +
              arrow(44, y, 288, y, ink, 1.6, 6) +
              arrow(48, y + 24, 48, y - 28, ink, 1.6, 6) +
              bandWave(48, 276, y, 20, j ? 4 : 2, j ? pi / 2 : 0, c) +
              [1, 2]
                .map(
                  (q) =>
                    l(48 + 114 * q, y - 4, 48 + 114 * q, y + 4, ink, 1.5) +
                    label(48 + 114 * q, y + 37, String(q), ink, 13)
                )
                .join('') +
              label(317, y + 5, 't/ms', edge) +
              (i ? label(227, y - 26, j ? '4 次完整振动' : '2 次完整振动', c, 13) : '')
            )
          })
          .join('') + note(i ? '底色标出一次完整振动所需的时间' : '两次采样时长都为 2 ms', i, 193)
      )
    },
    [
      [
        '按时间数振动',
        String.raw`上图在 $2\ \mathrm{ms}$ 内振动 2 次，下图振动 4 次。由 $f=N/t$ 知 $f_a=1000\ \mathrm{Hz}$，$f_b=2000\ \mathrm{Hz}$。`,
      ],
      [
        '比较波长',
        String.raw`把两列波在同一时刻的空间分布画在等长区间内。空气中声速相同，由 $\lambda=v/f$ 可知，a 的频率是 b 的一半，波长是 b 的两倍。`,
      ],
    ],
    206
  )
  examFigure(
    'P2022-北京-6',
    '从绳端起振到四分之三周期时，各标记点的位置',
    (i) => {
      const X = (j) => 40 + 30 * j,
        Y = (j) => 112 + (j <= 6 ? 38 * cos((pi * j) / 4) : 0)
      return (
        arrow(30, 112, 334, 112, ink, 1.7, 6) +
        label(341, 117, 'x') +
        arrow(40, 158, 40, 60, ink, 1.6, 6) +
        label(20, 57, 'y') +
        dash(40, 74, 310, 74, gray) +
        dash(40, 150, 310, 150, gray) +
        label(22, 82, 'A') +
        label(22, 155, '−A') +
        curve((q) => [X(q), Y(q)], 0, 6, blue) +
        l(X(6), 112, X(9), 112, blue, 2.5) +
        rep(
          10,
          (j) =>
            pin(X(j), Y(j), i && j === 6 ? brick : ink, 4) +
            label(X(j), i === 2 ? 172 : 22, 'P' + '₀₁₂₃₄₅₆₇₈₉'[j], ink, 13)
        ) +
        (!i
          ? l(X(0), 45, X(9), 45, gray, 2) +
            rep(10, (j) => pin(X(j), 45, edge, 3.5) + dash(X(j), 52, X(j), Y(j), light)) +
            label(304, 61, 't = 0', edge, 13)
          : i === 1
            ? brace(X(0), 40, X(6), '6a', teal, 21) +
              arrow(X(6), 65, X(6), 104, brick) +
              label(266, 91, '波前', brick)
            : arrow(X(3), Y(3), X(3), Y(3) + 47, brick) +
              arrow(X(5), Y(5), X(5), Y(5) - 47, teal) +
              label(X(4), 60, 'v = 0', blue) +
              vec(238, 46, 305, 46, '波向', 275, 33, teal)) +
        note(
          [
            '相邻标记点相距 a，下图为 t = 3T/4 的波形',
            '传播距离数间隔，从 P₀ 到 P₆ 共六个',
            'P₃ 向下，P₅ 向上，P₄ 正在波峰',
          ][i],
          i,
          202
        )
      )
    },
    [
      [
        '从波前算波速',
        '从波源起振开始计时，到 $3T/4$ 时波前刚到 $P_6$。绳上有六段长度 $a$ 已被扰动，故 $v=6a/(3T/4)=8a/T$。',
      ],
      [
        '看质点速度',
        '波形向右平移。$P_3$ 和 $P_5$ 高度相同，运动方向相反。$P_4$ 此时在波峰，速度为零。波前左侧在横轴上方，可知起振方向向上。',
      ],
    ],
    215
  )
  examFigure(
    'P2022-天津-5',
    '同一介质中相向传播的两列横波，波源位于 O 和 P',
    (i) => {
      if (i === 2)
        return (
          [0, 1]
            .map((j) => {
              const y = 55 + j * 87,
                c = j ? blue : teal
              return (
                dash(52, y, 312, y) +
                bandWave(52, 312, y, 21, j ? 1 : 2, 0, c) +
                label(29, y + 5, j ? 'b' : 'a', c, 16) +
                label(183, y - 27, j ? '波源完成 1 次振动' : '波源完成 2 次振动', c) +
                dim(52, y + 27, 312, y + 27, edge)
              )
            })
            .join('') + note('等长的两段时间，a 的振动次数是 b 的两倍', i, 203)
        )
      const { axes, trace, X, mark } = chart({
        x: 34,
        w: 256,
        y: 99,
        h: 82,
        hi: 7,
        vLabel: 'y',
        hLabel: 'x/m',
        xt: [[0, 'O'], 1, 2, 3, 4, 5, 6, 7],
        below: true,
      })
      return (
        axes +
        trace((u) => -sin(pi * u), 0, 3, teal) +
        trace((u) => sin((pi * (u - 5)) / 2), 5, 7, blue) +
        mark(7, 0, ink) +
        label(286, 85, 'P') +
        (i
          ? brace(X(0.5), 146, X(2.5), '波长 2 m', teal, 38) +
            brace(X(5), 39, X(7), '半波长 2 m', blue, -13) +
            mark(0.5, -1, teal) +
            mark(2.5, -1, teal) +
            mark(5, 0, blue) +
            mark(7, 0, blue)
          : vec(63, 40, 120, 40, 'a', 92, 28, teal) + vec(277, 40, 220, 40, 'b', 249, 28, blue)) +
        note(i ? '左侧取相邻波谷，右侧只出现半个波长' : 'a 到达 x = 3 m，b 到达 x = 5 m', i, 203)
      )
    },
    [
      [
        '量出波长',
        String.raw`左侧相邻两波谷相距 $2\ \mathrm m$，右侧从 $5$ 到 $7\ \mathrm m$ 是一个波峰，只占半个波长。因此 $\lambda_a=2\ \mathrm m$，$\lambda_b=4\ \mathrm m$。`,
      ],
      [
        '换算频率',
        String.raw`同一均匀介质中，两波传播相同距离所需的时间相同。由 $f=v/\lambda$ 得 $f_a:f_b=2:1$。两者频率不同，不能形成稳定的干涉图样。`,
      ],
    ],
    216
  )
  examFigure(
    'P2022-山东-9',
    '原点质点的振动图线与七秒时的状态',
    (i) => {
      if (i === 2) {
        return (
          rep(2, (j) => {
            const x = 82 + 158 * j,
              y = 97,
              c = j ? teal : blue
            return (
              arrow(x - 56, y, x + 90, y, ink, 1.6, 6) +
              arrow(x, y + 48, x, y - 47, ink, 1.6, 6) +
              curve(
                (q) => [x + q, y - 33 * sin((4 * pi) / 3 + ((j ? -1 : 1) * tau * q) / 126)],
                -50,
                80,
                c,
                2.3
              ) +
              pin(x, y + 33 * sqrt(0.75), brick, 4.5) +
              arrow(x, y + 33 * sqrt(0.75), x, y + 57, brick, 2.3, 7) +
              arrow(x + (j ? -22 : 53), 31, x + (j ? 53 : -22), 31, c) +
              label(x + 18, 21, j ? '向右传播' : '向左传播', c) +
              label(x - 11, y - 6, 'O') +
              label(x + 16, 174, j ? '原点处斜率为正' : '原点处斜率为负', c, 13)
            )
          }) + note('原点都在向下运动，两种波形都有可能', i, 202)
        )
      }
      const { axes, trace, lineAt, mark, X, pos } = chart({
        x: 48,
        y: 98,
        w: 242,
        h: 102,
        hi: 15,
        top: 20,
        bottom: -20,
        vLabel: 'y/cm',
        hLabel: 't/s',
        xt: i ? [0, 5, 7, 11] : [0, 5, 11],
        yt: [-20, 10, 20],
        below: true,
      })
      const f = (q) => 20 * sin(((q + 1) * pi) / 6)
      return (
        axes +
        trace(f, 0, 15, blue) +
        lineAt(0, -20, 8, -20) +
        (i
          ? lineAt(7, 0, 7, f(7), brick) +
            mark(7, f(7), brick, 5) +
            arrow(...pos(5.9, f(7) + (11 * pi) / 6), ...pos(7.7, f(7) - (7 * pi) / 6), brick) +
            brace(X(5), 42, X(11), '6 s', teal, -16) +
            label(251, 126, '位移为负', brick)
          : label(176, 23, '原点 O 的位移', edge)) +
        note(i ? '5 s 和 11 s 是连续两次过零，中间是半周期' : '横坐标表示时间，传播方向待定', i, 202)
      )
    },
    [
      [
        '锁定原点状态',
        String.raw`由相邻两次过零相隔 $6\ \mathrm s$ 得 $T=12\ \mathrm s$。零时刻位移为 $10\ \mathrm{cm}$ 且向上，故 $y=20\sin[\pi(t+1)/6]\ \mathrm{cm}$。第 7 秒末位移为 $-10\sqrt3\ \mathrm{cm}$，正向下运动。`,
      ],
      [
        '分类看波形',
        '作同一时刻的波形示意。右行波中，原点左侧要比原点更低。左行波中，原点右侧要更低。这样平移波形后，原点才都向下运动。',
      ],
    ],
    215
  )

  examFigure(
    'P2022-浙江（6月）-16',
    '波源停止后向两边传播的有限波列，标出 a、b 两点',
    (i) => {
      if (i === 2) {
        const { axes, X, trace, mark, lineAt } = chart({
          x: 44,
          y: 98,
          w: 244,
          h: 85,
          hi: 2.06,
          top: 15,
          bottom: -15,
          vLabel: 'y/cm',
          hLabel: 't/s',
          yt: [-15, 15],
          xt: [0, 0.3, 2],
          below: true,
        })
        return (
          r(X(0), 56, X(0.3) - X(0), 85, ice) +
          axes +
          l(X(0), 98, X(0.3), 98, gray, 3) +
          trace((q) => 15 * sin(5 * pi * (q - 0.3)), 0.3, 2, blue, 2.3, 280) +
          lineAt(0.3, 0, 0.3, 15, brick) +
          mark(0.3, 0, brick) +
          mark(2, 15, teal, 4) +
          brace(X(0.3), 40, X(2), 'b 振动了 1.7 s', teal, -15) +
          note('把振动时间分成 17 段，每段为四分之一周期', i, 193)
        )
      }
      const { axes, trace, mark, X, Y } = chart({
        x: 43,
        y: 100,
        w: 235,
        h: 94,
        lo: -1.5,
        hi: 2,
        top: 15,
        bottom: -15,
        vertical: 0,
        vLabel: 'y/cm',
        hLabel: 'x/m',
        xt: [-1.25, -0.5, 0.25, 1.25, 1.75],
        below: true,
      })
      const f = (u) => (Math.abs(u - 0.25) <= 0.25 ? 0 : 15 * cos(tau * (u - 0.25)))
      return (
        (i ? r(X(0), 53, X(0.5) - X(0), 94, fog) : '') +
        axes +
        dash(X(-1.5), Y(15), X(2), Y(15), light) +
        dash(X(-1.5), Y(-15), X(2), Y(-15), light) +
        label(24, Y(15) + 4, '15') +
        label(24, Y(-15) + 4, '−15') +
        trace(f, -1.5, 0, blue) +
        trace(f, 0.5, 2, blue) +
        l(X(0), 100, X(0.5), 100, teal, 3.5) +
        mark(-0.5, 0, brick, 4.5) +
        mark(0.25, 0, teal) +
        mark(1.75, -15, brick, 4.5) +
        label(X(-0.5) - 9, 121, 'b', brick) +
        label(X(0.25), 89, 'p', teal) +
        label(X(1.75), 135, 'a', brick) +
        (i
          ? brace(X(0.75), 36, X(1.75), '1.00 m', blue, -15) +
            arrow(X(0.25), 72, X(0.5), 72, teal, 2, 6) +
            arrow(X(0.25), 72, X(0), 72, teal, 2, 6)
          : label(244, 27, 't = 2.1 s', edge)) +
        note(i ? '停振后 0.1 s，静止区向两边各扩展 0.25 m' : 'p 在 0 s 开始振动，2 s 时停止', i, 193)
      )
    },
    [
      [
        '看停振区',
        String.raw`两侧紧邻静止区的都是波谷。相邻波谷相距 $1\ \mathrm m$，停振信号在 $0.1\ \mathrm s$ 内传播了 $0.25\ \mathrm m$。故 $v=2.5\ \mathrm{m/s}$，$T=0.4\ \mathrm s$。`,
      ],
      [
        '扣除传播时间',
        String.raw`波源停振前从下方向上过平衡位置，且共振动 5 个周期，故起振向上。b 离波源 $0.75\ \mathrm m$，晚 $0.3\ \mathrm s$ 起振。到第 2 秒末共走过 $17$ 个振幅，路程 $17\times0.15=2.55\ \mathrm m$。`,
      ],
    ],
    206
  )
  function ribbonPlayer(x, y) {
    return tile(
      x,
      y,
      [
        '.......000............',
        '......0110............',
        '......011000..........',
        '.....00011100.........',
        '.....01112220.........',
        '.....01122020.........',
        '.....00122220.......2.',
        '.......0220......222..',
        '......00330002222.....',
        '.....023444300........',
        '....02.034430.........',
        '...02...03430.........',
        '..02....03330.........',
        '..2....0434430........',
        '......043434430.......',
        '.....0032222230.......',
        '....0222..0220........',
        '...022.....020........',
        '..022......020........',
        '..02.......020........',
        '...22......020........',
        '....22.....020........',
        '.....55....020........',
        '...........022........',
        '...........0555.......',
      ],
      [ink, '#664341', '#ffb77f', teal, mint, plum],
      3
    )
  }
  examFigure(
    'P2022-福建-9',
    '体操绸带向右形成波纹，标记绸带上的一点 P',
    (i) => {
      if (i === 2)
        return (
          [0, 1]
            .map((j) => {
              const y = 55 + 77 * j
              return (
                dash(47, y, 326, y) +
                bandWave(47, 326, y, 19, j ? 6 : 3, 0, j ? teal : plum, 4) +
                dim(30, y - 19, 30, y, edge) +
                label(17, y - 5, 'A', edge, 13) +
                brace(47, y - 27, 47 + (j ? 46.5 : 93), 'λ', j ? teal : plum, -9)
              )
            })
            .join('') + note('振幅不变，波峰相距更近，波纹更密', i, 184)
        )
      const x = 100 + 73 * 1.45,
        f = (u) => 94 - 33 * sin((tau * (u - 100)) / 73)
      return (
        ribbonPlayer(15, 71) +
        l(75, 91, 99, 94, ink, 3) +
        curve((u) => [u, f(u)], 100, 337, plum, 5, 200) +
        arrow(174, 37, 270, 37, teal) +
        label(222, 24, '波向右传', teal) +
        (i
          ? curve((u) => [u, f(u - 11)], 111, 337, teal, 2.5, 180, '6 3') +
            arrow(x, f(x), x, f(x - 11), brick, 2.8, 7) +
            pin(x, f(x - 11), teal) +
            label(260, 153, '虚线为稍后波形', teal)
          : '') +
        pin(x, f(x), brick, 5) +
        label(x - 17, f(x) + 22, 'P', brick) +
        note(i ? '固定横坐标，P 的高度升高' : '运动员在左端上下抖动这条 6 m 长的绸带', i, 184)
      )
    },
    [
      [
        '看左邻点',
        '沿绸带向右传波，过一小段时间，P 的高度将变成它左侧邻点此刻的高度。左侧邻点更高，所以 P 正向上运动。',
      ],
      [
        '减小波长',
        String.raw`保持绸带上的波速不变，由 $\lambda=v/f$，提高上下抖动的频率，波长就会减小。相同长度内会出现更多个波峰。`,
      ],
    ],
    197
  )

  examFigure(
    'P2022-辽宁-3',
    '沿正 x 方向传播的横波，质点 P 在波峰右侧',
    (i) => {
      if (i === 2)
        return (
          l(90, 27, 90, 164, edge, 2) +
          l(38, 98, 141, 98, gray, 1.7, '4 4') +
          pin(90, 98, gray) +
          ball(90, 61, 9, 'jade') +
          label(73, 66, 'P', teal) +
          vec(90, 61, 90, 22, 'v', 112, 34, blue) +
          vec(90, 61, 90, 91, 'a', 112, 87, brick) +
          label(85, 119, '平衡位置', edge) +
          label(236, 46, '速度向上', blue) +
          label(236, 82, '加速度向下', brick) +
          label(232, 129, 'P 只上下振动', edge) +
          note('P 靠近上端点时，速率在减小', i, 187)
        )
      const { axes, trace, mark, pos } = chart({
        x: 41,
        w: 255,
        y: 100,
        h: 96,
        hi: 1.7,
        vLabel: 'y',
        hLabel: 'x',
      })
      const f = (u) => sin(tau * u + pi / 4)
      return (
        axes +
        trace(f, 0, 1.7, blue) +
        mark(0.25, f(0.25), brick, 4.5) +
        label(98, 59, 'P', brick) +
        vec(168, 29, 248, 29, '波向', 276, 34, teal) +
        (i
          ? trace((u) => f(u - 0.082), 0.082, 1.7, teal, 2.2, 160, '5 3') +
            arrow(...pos(0.25, f(0.25)), ...pos(0.25, f(0.168)), brick, 2.7, 7) +
            label(223, 162, '虚线为稍后波形', teal)
          : label(24, 104, 'O') + mark(0, f(0), edge) + label(24, 69, 'A')) +
        note(i ? '在 P 的横坐标处，新波形比旧波形高' : '横轴是位置，同一时刻记录各点的位移', i, 187)
      )
    },
    [
      [
        '微移波形',
        '把整条波形向右平移很短一段。固定 P 的横坐标，稍后的高度由左邻点此刻的高度给出。它更高，故 P 的速度沿正 $y$ 方向。',
      ],
      [
        '区分速度和加速度',
        'P 的位移为正，回复力指向平衡位置，所以加速度向下。向右传播的是振动状态，P 自身没有沿 $x$ 轴迁移。',
      ],
    ],
    200
  )
  examFigure(
    'P2023-上海-7',
    '向右传播的波刚到 P，a、b 在 P 的右侧',
    (i) => {
      if (i === 2)
        return (
          [0, 1]
            .map((j) => {
              const x = j ? 201 : 26
              return (
                l(x - 7, 121, x + 137, 121, gray, 1.6) +
                bandWave(x, x + 124, 121, 57, 0.5, 0, j ? teal : blue, 3.4) +
                pin(x, 121, ink) +
                pin(x + 124, 121, ink) +
                label(x + 62, 39, j ? '8T 时' : '开始时', edge) +
                label(x, 144, j ? 'a' : '', ink) +
                label(x + 124, 144, j ? 'b' : 'P', ink) +
                brace(x, 154, x + 124, '0.25 m', edge)
              )
            })
            .join('') +
          arrow(152, 84, 198, 84, brick) +
          note('a、b 之间正好留下向上的半个波形', i, 204)
        )
      const y = 102
      return (
        l(23, y, 168, y, edge, 1.9) +
        l(186, y, 336, y, edge, 1.9) +
        poly(
          [
            [178, y - 8],
            [171, y],
            [178, y + 8],
          ],
          edge,
          1.8
        ) +
        poly(
          [
            [185, y - 8],
            [178, y],
            [185, y + 8],
          ],
          edge,
          1.8
        ) +
        bandWave(27, 97, y, 45, 0.5, 0, blue, 3.3) +
        [27, 97, 263, 333].map((x, j) => pin(x, y, ink) + label(x, y + 21, ['', 'P', 'a', 'b'][j])).join('') +
        brace(27, 140, 97, '0.25 m', edge) +
        brace(97, 140, 263, '3.75 m', edge) +
        brace(263, 140, 333, '0.25 m', edge) +
        (i
          ? dim(97, 51, 333, 51, teal) + label(219, 35, '8λ = 4.00 m', teal) + arrow(97, 72, 333, 72, teal)
          : vec(139, 65, 211, 65, '向右传播', 173, 51, teal)) +
        note(i ? '经过 8 个周期，原来的波前从 P 到达 b' : '中间一段缩短画出，P 左侧给出一段波形', i, 204)
      )
    },
    [
      [
        '算平移量',
        String.raw`P 左侧相邻两个过零点相距 $0.25\ \mathrm m$，所以 $\lambda=0.50\ \mathrm m$。每个周期前进一个波长，$8T$ 内波形平移 $4.00\ \mathrm m$，恰等于 Pb 的距离。`,
      ],
      [
        '对齐两端',
        String.raw`把 a、b 各向左退 $4.00\ \mathrm m$。b 对应 P，a 对应 P 左侧 $0.25\ \mathrm m$ 处的过零点。两点之间为一个波峰，两端位移均为零。`,
      ],
    ],
    217
  )
  examFigure(
    'P2023-北京-4',
    '波源从平衡位置按正弦规律起振，波向右传播',
    (i) => {
      if (i === 1) {
        return (
          arrow(29, 91, 334, 91, ink, 2) +
          label(327, 77, 'x') +
          rep(5, (j) => {
            const x = 44 + 64 * j
            return (
              pin(x, 91, j === 4 ? brick : teal, 4.5) +
              label(x, 118, ['O', 'λ/4', 'λ/2', '3λ/4', 'λ'][j], edge) +
              label(x, 57, ['T', '3T/4', 'T/2', 'T/4', '0'][j], j === 4 ? brick : blue)
            )
          }) +
          label(171, 26, '各点已经振动的时间', blue) +
          arrow(61, 142, 281, 142, teal) +
          label(177, 161, '沿传播方向依次减小', teal) +
          note('远处起振更晚，波前刚到一倍波长处', i, 192)
        )
      }
      const { axes, trace, lineAt, mark } = chart({
        x: 45,
        w: 249,
        y: 94,
        h: 92,
        hLabel: i ? 'x' : 't',
        vLabel: 'y',
        xt: i
          ? [
              [0, 'O'],
              [0.25, 'λ/4'],
              [0.5, 'λ/2'],
              [0.75, '3λ/4'],
              [1, 'λ'],
            ]
          : [0, [0.25, 'T/4'], [0.5, 'T/2'], [0.75, '3T/4'], [1, 'T']],
        yt: [
          [-1, '−A'],
          [1, 'A'],
        ],
        below: true,
      })
      const s = i ? -1 : 1
      return (
        axes +
        trace((q) => s * sin(tau * q), 0, 1, i ? teal : blue) +
        [0.25, 0.75]
          .map((q) => lineAt(q, 0, q, s * sin(tau * q)) + mark(q, s * sin(tau * q), brick))
          .join('') +
        label(194, 22, i ? 't = T 时的波形' : '波源的振动图像', edge) +
        note(i ? '沿正 x 方向先遇到波谷，再遇到波峰' : 'y = A sin (2πt/T)', i, 192)
      )
    },
    [
      [
        '扣除传播时间',
        '一周期内向右传了一个波长。$t=T$ 时，位置 $x$ 处已振动的时间为 $T-x/v$。波源越早的状态，传播到的位置越远。',
      ],
      [
        '还原各点位移',
        String.raw`$x=\lambda/4$ 处已振动 $3T/4$，在波谷。$x=3\lambda/4$ 处只振动 $T/4$，在波峰。等价地，$y(x,T)=-A\sin(2\pi x/\lambda)$。`,
      ],
    ],
    205
  )
  examFigure(
    'P2023-天津-7',
    '原点波源起振后 0.5 s，两列波分别向左、向右传播',
    (i) => {
      if (i === 2) {
        const { axes, trace, lineAt, mark, X } = chart({
          x: 49,
          w: 234,
          y: 97,
          h: 100,
          hi: 0.7,
          bottom: -2,
          top: 2,
          vLabel: 'y/cm',
          hLabel: 't/s',
          xt: [0, 0.2, 0.3, 0.4, 0.5, 0.6],
          yt: [-2, 2],
          below: true,
        })
        return (
          r(49, 47, X(0.2) - 49, 100, ice) +
          axes +
          l(X(0), 97, X(0.2), 97, gray, 3) +
          trace((q) => -2 * sin(5 * pi * (q - 0.2)), 0.2, 0.7, blue) +
          mark(0.2, 0, teal, 4) +
          lineAt(0.3, 0, 0.3, -2) +
          mark(0.3, -2, brick, 4.5) +
          label(90, 70, '未起振', edge) +
          label(198, 24, 'x = 1 m 处质点的振动图像', edge) +
          note('从起振到第 0.3 秒末，质点振动了四分之一周期', i, 196)
        )
      }
      const { axes, trace, mark, X } = chart({
        x: 29,
        w: 254,
        y: 98,
        h: 91,
        lo: -3,
        hi: 3,
        vertical: 0,
        bottom: -2,
        top: 2,
        vLabel: 'y/cm',
        hLabel: 'x/m',
        xt: [-2, -1, 0, 1, 2, 3],
        below: true,
      })
      return (
        axes +
        trace((u) => -2 * cos(pi * u), -2.5, 2.5, blue) +
        mark(2.5, 0, brick, 4) +
        dash(X(-2), 52.5, X(2), 52.5, gray) +
        dash(X(-2), 143.5, X(2), 143.5, gray) +
        label(34, 57, '2') +
        label(34, 149, '−2') +
        (i
          ? brace(X(-1), 182, X(1), '', blue, -8) +
            brace(X(0), 49, X(2.5), '2.5 m', teal, -20) +
            arrow(X(2.5), 98, X(2.5), 132, brick) +
            label(277, 72, '波前', brick)
          : label(236, 34, 't = 0.5 s', edge)) +
        note(i ? '1 m 处与 −1 m 处同时达到波峰，相距 2 m' : '最右侧刚开始振动的点在 x = 2.5 m', i, 210)
      )
    },
    [
      [
        '求波速、周期',
        String.raw`波前 $0.5\ \mathrm s$ 到达 $2.5\ \mathrm m$ 处，波速为 $5\ \mathrm{m/s}$。波长 $2\ \mathrm m$，所以 $T=0.4\ \mathrm s$。紧跟波前的位移为负，起振向下，故波源 $y=-0.02\sin(5\pi t)\ \mathrm m$。`,
      ],
      [
        '还原质点运动',
        String.raw`右侧 $1\ \mathrm m$ 处质点在 $0.2\ \mathrm s$ 开始向下运动。第 $0.3\ \mathrm s$ 末，它刚好到达负向端点，位移 $-2\ \mathrm{cm}$。`,
      ],
    ],
    223
  )
  examFigure(
    'P2023-海南-4',
    '相距 6 m 的 P、Q 两点各自的振动图像',
    (i) => {
      if (i === 2)
        return (
          [0, 1]
            .map((j) => {
              const y = 57 + 83 * j
              return (
                dash(36, y, 314, y) +
                bandWave(49, 309, y, 21, j ? 1.5 : 0.5, 0, j ? blue : teal) +
                pin(49, y, brick) +
                pin(309, y, brick) +
                label(31, y + 5, 'P') +
                label(328, y + 5, 'Q') +
                label(181, y - 28, j ? '6 m = 3λ/2' : '6 m = λ/2', edge)
              )
            })
            .join('') + note('反相的两点相隔奇数个半波长', i, 191)
        )
      return (
        [0, 1]
          .map((j) => {
            const y = 52 + 80 * j,
              c = j ? blue : teal,
              s = j ? -1 : 1,
              X = (u) => 58 + 46 * u
            return (
              label(24, y + 3, j ? 'Q' : 'P', c, 16) +
              arrow(X(0) - 6, y, X(5.22), y, ink, 1.6, 6) +
              arrow(X(0), y + 31, X(0), y - 32, ink, 1.6, 6) +
              label(319, y + 4, 't/s') +
              bandWave(X(0), X(5), y, 25, 1.25, j ? pi : 0, c) +
              (i
                ? pin(X(4), y, brick, 4) +
                  arrow(X(4) - 16, y + s * 13.66, X(4) + 16, y - s * 13.66, brick, 2.7)
                : '') +
              rep(
                5,
                (k) =>
                  l(X(k + 1), y - 3, X(k + 1), y + 3, ink, 1.4) +
                  label(X(k + 1), y + 40, String(k + 1), ink, 13)
              )
            )
          })
          .join('') + note(i ? '4 s 时 P 的斜率为正，Q 的斜率为负' : '横坐标相同表示同一时刻', i, 197)
      )
    },
    [
      [
        '看图线斜率',
        '相邻两个正峰之间相隔 4 秒。第 4 秒末 P、Q 同时经过平衡位置。P 图线向右上倾斜，速度向上，Q 则向下。',
      ],
      [
        '检查波速是否唯一',
        String.raw`两点始终反相，所以 $6\ \mathrm m=(2n+1)\lambda/2$，其中 $n=0,1,2,\ldots$。周期已知但波长不唯一，波速也不唯一。`,
      ],
    ],
    210
  )

  examFigure(
    'P2023-湖北-7',
    '右行横波中的 a、b 两质点和 b 当前的运动方向',
    (i) => {
      if (!i)
        return (
          arrow(29, 118, 334, 118, ink, 1.8, 7) +
          arrow(83, 155, 83, 37, ink, 1.8, 7) +
          label(65, 43, 'y') +
          label(321, 169, 'x/cm', edge, 13) +
          pin(57, 118, blue) +
          label(57, 106, 'a', blue) +
          label(51, 142, '−40/3') +
          label(83, 136, 'O') +
          l(309, 118, 309, 83, brick, 1.7, '4 4') +
          dash(83, 83, 309, 83, gray) +
          ball(309, 83, 8, 'clay') +
          label(130, 75, '4 cm', edge) +
          label(286, 76, 'b', brick) +
          label(309, 138, '120') +
          arrow(309, 83, 309, 43, brick) +
          vec(135, 44, 240, 44, '波向', 184, 30, teal) +
          note('波长 100 cm，振幅 8 cm', i, 201)
        )
      if (i === 1)
        return (
          o(106, 106, 68, 'none', edge, 1.7) +
          l(25, 106, 191, 106, gray, 1.5) +
          l(106, 24, 106, 180, gray, 1.5) +
          dash(47, 72, 165, 72, gray) +
          [30, 150]
            .map((a, j) => {
              const [x, y] = xy(106, 106, 68, -a)
              return (
                l(106, 106, x, y, j ? blue : brick, 2.4) +
                pin(x, y, j ? blue : brick, 4.6) +
                label(x + (j ? -10 : 12), y - 9, j ? 'a' : 'b', j ? blue : brick)
              )
            })
            .join('') +
          arcArrow(106, 106, 43, -30, -150, teal, 2.1) +
          label(107, 50, '2π/3', teal) +
          label(263, 61, 'b 的相位 π/6', brick) +
          label(263, 99, 'a 超前 2π/3', teal) +
          label(263, 137, 'a 的相位 5π/6', blue) +
          note('把振动看成匀速转动的点在竖直轴上的投影', i, 201)
        )
      const { axes, trace, mark, lineAt } = chart({
        x: 52,
        w: 239,
        y: 103,
        h: 100,
        vLabel: 'y/cm',
        hLabel: 't',
        xt: [0, [1, 'T']],
        yt: [-8, 4, 8],
        below: true,
        top: 8,
        bottom: -8,
      })
      return (
        axes +
        trace((q) => 8 * sin(tau * q + (5 * pi) / 6), 0, 1, blue) +
        lineAt(0, 4, 1, 4) +
        mark(0, 4, brick, 5) +
        arrow(52, 78, 81, 111, brick) +
        label(197, 26, 'a 的振动图像', blue) +
        note('从 4 cm 开始，图线先向右下方延伸', i, 201)
      )
    },
    [
      [
        '把距离换成相位',
        String.raw`b 位移为半个振幅，正向上运动，取正弦相位 $\pi/6$。a 在上游，提前 $4T/3$ 起振。去掉一个完整周期，相位超前 $2\pi/3$。`,
      ],
      [
        '读投影和方向',
        String.raw`a 的相位为 $5\pi/6$，位移 $8\sin(5\pi/6)=4\ \mathrm{cm}$。相位继续增加时，竖直投影减小，故 a 正向下运动。`,
      ],
    ],
    214
  )
  examFigure(
    'P2023-福建-2',
    '沿正 x 方向传播的横波，在 8 m 处标出质点 P',
    (i) => {
      const { axes, trace, mark, lineAt, pos, X } = chart({
        x: 59,
        w: 227,
        y: 101,
        h: 100,
        hi: 25,
        bottom: -0.25,
        top: 0.25,
        vLabel: 'y/m',
        hLabel: 'x/m',
        xt: [0, 5, 10, 15, 20, 25],
        yt: [-0.25, 0.25],
        below: true,
      })
      const f = (u) => 0.25 * cos((pi * u) / 10)
      return (
        axes +
        trace(f, 0, 25, blue) +
        lineAt(8, 0, 8, f(8)) +
        mark(8, f(8), brick, 4.5) +
        label(X(8) - 16, 145, 'P', brick) +
        (i === 1
          ? brace(X(0), 44, X(20), '20 m', teal, -20) + mark(0, 0.25, teal, 4) + mark(20, 0.25, teal, 4)
          : i === 2
            ? trace((q) => f(q - 2.5), 2.5, 25, teal, 2.4, 120, '4 4') +
              arrow(...pos(8, f(8)), ...pos(8, f(5.5)), brick) +
              label(205, 28, '虚线为稍后的波形', teal)
            : vec(122, 38, 213, 38, '波向', 166, 23, teal)) +
        note(
          [
            '周期为 2.5 s，图中横轴单位为米',
            '横向读波长，竖向读振幅',
            '波向右平移，P 左侧的较高位置传到 P 处',
          ][i],
          i,
          199
        )
      )
    },
    [
      [
        '区分波长和振幅',
        String.raw`相邻两个波峰分别在 $x=0$ 和 $20\ \mathrm m$ 处，波长是 $20\ \mathrm m$。从横轴量到波峰得到振幅 $0.25\ \mathrm m$。`,
      ],
      [
        '看波速和质点速度',
        String.raw`波形在一个周期内向右平移一个波长，故 $v=\lambda/T=20/2.5=8\ \mathrm{m/s}$。P 处波形向右下倾斜，波向右传，P 正向上振动。`,
      ],
    ],
    212
  )
  examFigure(
    'P2023-重庆-9',
    '一帧横波图中 P 点在平衡位置下方，传播方向待定',
    (i) => {
      if (i === 2) {
        const { axes, trace, lineAt, mark, X, Y } = chart({
          x: 56,
          w: 236,
          y: 70,
          h: 60,
          bottom: -1,
          top: 0,
          vLabel: '位移',
          hLabel: 't',
          xt: [],
          yt: [[-1, '−A'], 0],
        })
        const angle = pi / 6,
          f = (q) => -sin(angle + (pi * q) / 2)
        return (
          axes +
          trace(f, 0, 1, blue, 2.7) +
          lineAt(1, 0, 1, f(1)) +
          mark(0, f(0), teal, 4) +
          mark(1, f(1), brick, 4) +
          mark(2 / 3, -1, edge, 4) +
          label(X(1), Y(0) - 6, 'T/4', blue) +
          label(180, 123, '假设 P 先向下运动', edge) +
          l(72, 161, 283, 161, edge, 1.5) +
          label(49, 166, '−A') +
          label(303, 166, '0') +
          arrow(177, 143, 72, 143, teal) +
          arrow(72, 175, 100, 175, brick) +
          label(233, 148, '先下后上', teal) +
          note('把折返前、后的两段路程相加，可能小于 A', i, 207)
        )
      }
      const { axes, trace, mark, X } = chart({
        x: 53,
        w: 237,
        y: 104,
        h: 102,
        hi: 20,
        bottom: -0.1,
        top: 0.1,
        vLabel: 'y/m',
        hLabel: 'x/m',
        xt: [0, 12],
        yt: [-0.1, 0.1],
        below: true,
      })
      return (
        axes +
        trace((q) => 0.1 * cos((pi * q) / 8), 0, 20, blue) +
        mark(16 / 3, -0.05, brick, 4.5) +
        label(131, 126, 'P', brick) +
        (i
          ? brace(X(0), 42, X(12), '3λ/4 = 12 m', teal, -17) +
            [0, 4, 8, 12].map((q, j) => mark(q, 0.1 * cos((pi * j) / 2), teal, 4)).join('')
          : label(216, 25, '波速为 2 m/s', edge)) +
        note(i ? '从波峰到第三个四分之一波长处正好是 12 m' : '横坐标为 12 m 的点正处于平衡位置', i, 207)
      )
    },
    [
      [
        '数四分之一波长',
        String.raw`从零点处的波峰向右，依次经过平衡位置、波谷、平衡位置。共 $3\lambda/4=12\ \mathrm m$，所以 $\lambda=16\ \mathrm m$，周期 $T=\lambda/v=8\ \mathrm s$。`,
      ],
      [
        '注意中途折返',
        String.raw`P 的加速度向上。若波向左传，P 先向下，随后折返。示意图中，若初位移为 $-A\sin\theta$，经过 $T/4$ 变为 $-A\cos\theta$。当 $0<\theta<\pi/2$，路程 $A(2-\sin\theta-\cos\theta)<A$。`,
      ],
    ],
    220
  )
  examFigure(
    'P2024-天津-3',
    '同一列波的空间波形和原点质点的振动图像',
    (i) => {
      if (!i)
        return (
          rep(2, (j) => {
            const y = 49 + 83 * j,
              c = j ? teal : blue
            return (
              arrow(42, y, 304, y, ink, 1.6, 6) +
              arrow(53, y + 28, 53, y - 32, ink, 1.5, 6) +
              bandWave(53, 287, y, 23, 1.25, j ? 0 : pi / 2, c) +
              label(322, y + 5, j ? 't/s' : 'x/m') +
              label(20, y + 5, 'y/m', edge, 13) +
              label(j ? 211 : 228, y - 26, j ? 'x = 0' : 't = 1 s', c, 13) +
              rep(
                6,
                (k) =>
                  l(53 + k * 46.8, y - 3, 53 + k * 46.8, y + 3, ink, 1.3) +
                  label(53 + k * 46.8, y + 40, String(k), ink, 13)
              )
            )
          }) + note('上图定时间看各点，下图定位置看各时刻', i, 198)
        )
      const { axes, X, trace, mark } = chart({
        x: 47,
        w: 235,
        h: 97,
        y: 100,
        hi: i === 1 ? 11 : 5,
        vLabel: 'y/m',
        hLabel: i === 1 ? 't/s' : 'x/m',
        xt: i === 1 ? [0, 1, 3, 5, 7, 9, 11] : [0, 1, 2, 3, 4, 5],
        below: true,
      })
      if (i === 1)
        return (
          axes +
          trace((q) => sin((pi * q) / 2), 0, 9, teal) +
          trace((q) => sin((pi * q) / 2), 9, 11, brick) +
          [1, 5, 9, 11].map((q) => mark(q, sin((pi * q) / 2), q === 11 ? brick : teal, 4)).join('') +
          brace(X(1), 37, X(9), '两个周期', teal, -14) +
          brace(X(9), 37, X(11), '半周期', brick, -14) +
          note('原点从 1 s 时的波峰变成 11 s 时的波谷', i, 198)
        )
      return (
        axes +
        trace((q) => cos((pi * q) / 2), 0, 5, gray, 1.8, 120, '5 3') +
        trace((q) => -cos((pi * q) / 2), 0, 5, blue) +
        [0, 2, 4]
          .map((q, j) => arrow(X(q), 100 - 48 * (-1) ** j, X(q), 100 + 48 * (-1) ** j, brick, 2, 7))
          .join('') +
        label(118, 27, '虚线 1 s', gray) +
        label(253, 27, '实线 11 s', blue) +
        note('相隔半个周期，同一位置的位移符号相反', i, 198)
      )
    },
    [
      [
        '数周期',
        String.raw`从原点的振动图像看，正峰出现在 $1\ \mathrm s$ 和 $5\ \mathrm s$，故 $T=4\ \mathrm s$。所求波形与已知波形相隔 $10\ \mathrm s=2T+T/2$。`,
      ],
      [
        '翻转位移',
        '两整个周期后波形完全恢复，再过半周期，每个质点的位移都取相反数。把原波形关于横轴对称翻转，波峰和波谷互换。',
      ],
    ],
    211
  )

  examFigure(
    'P2024-安徽-3',
    '两列横波以相同速率相向传播，图示波峰高度不同',
    (i) => {
      const d = i === 2 ? 5.5 : i === 1 ? 4 : 0,
        left = 5 + d,
        right = 16 - d
      const { axes, trace, mark, X, Y } = chart({
        x: 35,
        y: 99,
        w: 257,
        h: 95,
        bottom: 0,
        top: 1.6,
        hi: 21,
        vLabel: 'y',
        hLabel: 'x/m',
        xt: i ? (i === 2 ? [5, 10.5, 16] : [7, 11, 15]) : [0, 5, 10, 15, 20],
      })
      const fa = (u) => cos((pi * (u - left)) / 4),
        fb = (u) => 0.5 * cos((pi * (u - right)) / 2)
      return (
        axes +
        rep(20, (j) => l(X(j + 1), Y(0), X(j + 1), Y(0) - 4, ink, 1.3)) +
        trace(fa, left - 2, left + 2, blue, 2.4) +
        trace(fb, right - 1, right + 1, brick, 2.4) +
        (!i
          ? vec(X(3), 59, X(6.8), 59, '甲', X(5), 46, blue) +
            vec(X(18), 90, X(14), 90, '乙', X(16), 77, brick)
          : i === 1
            ? mark(11, 0, teal, 5) +
              brace(X(7), 49, X(11), '4 m', blue, -14) +
              brace(X(11), 49, X(15), '4 m', brick, -14) +
              label(X(11), 74, '两波刚接触', edge)
            : trace((u) => fa(u) + fb(u), left - 1, left + 1, teal, 3, 80) +
              mark(left, 1.5, teal, 4) +
              arrow(X(5), 118, X(10.5), 118, blue) +
              arrow(X(16), 118, X(10.5), 118, brick) +
              label(79, 95, '甲的波峰', blue) +
              label(251, 93, '乙的波峰', brick) +
              label(179, 33, '叠加', teal)) +
        note(
          [
            '相邻小刻度的间隔为 1 m',
            '追踪相向的两个前端，取 7 与 15 的中点',
            '追踪两个波峰，取 5 与 16 的中点',
          ][i],
          i,
          196
        )
      )
    },
    [
      [
        '看波前',
        String.raw`两波的前端最初在 $7\ \mathrm m$ 和 $15\ \mathrm m$ 处。速率相等，两前端各走 $4\ \mathrm m$，在 $x=11\ \mathrm m$ 处刚接触。`,
      ],
      [
        '看波峰',
        String.raw`两个波峰起初在 $5\ \mathrm m$ 和 $16\ \mathrm m$ 处。它们也等速靠近，故在 $x=(5+16)/2=10.5\ \mathrm m$ 处相遇，时间晚于两波开始接触。`,
      ],
    ],
    209
  )
  examFigure(
    'P2024-山东-9',
    '两列相向传播的横波刚在 P 处相遇，比较两处波形',
    (i) => {
      if (i === 2)
        return (
          [0, 1]
            .map((j) => {
              const y = 51 + j * 83,
                c = j ? brick : blue
              return (
                arrow(51, y, 303, y, ink, 1.5, 6) +
                arrow(58, y + 24, 58, y - 31, ink, 1.4, 6) +
                bandWave(58, 281, y, j ? 27 : 13, j ? 1.2 : 0.6, j ? 0 : pi, c) +
                [0, 0.5, 1].map((q) => label(58 + (q * 223) / 1.2, y + 38, String(q), edge, 13)).join('') +
                label(321, y + 5, 't/s', edge) +
                label(32, y + 6, j ? '乙' : '甲', c) +
                pin(58 + 223 / 1.2, y, teal, 4.3) +
                arrow(58 + 223 / 1.2, y, 58 + 223 / 1.2, y - 24, teal)
              )
            })
            .join('') + note('分别画出 P 的两个分振动，1 s 时速度都向上', i, 201)
        )
      const { axes, trace, mark, X, Y, pos } = chart({
        x: 29,
        w: 248,
        y: 94,
        h: 96,
        lo: -2,
        hi: 6,
        vertical: 0,
        bottom: -4,
        top: 4,
        vLabel: 'y/cm',
        hLabel: 'x/m',
        xt: [-2, 0, 1, 2, 3, 4, 5, 6],
        below: true,
      })
      const d = i ? 1 : 0,
        fa = (u) => -2 * sin((pi * (u - d)) / 2),
        fb = (u) => 4 * sin(pi * (u + d - 2))
      return (
        (i ? r(X(1), 46, X(3) - X(1), 96, ice) : '') +
        axes +
        trace(fa, d - 2, d + 2, blue, 2.7) +
        trace(fb, 2 - d, 5.99 - d, brick, 2.3, 145, '6 3') +
        dash(X(2), 44, X(2), 143, gray) +
        label(X(2), 30, 'P', ink) +
        (i ? label(313, 43, '甲', blue) + label(313, 69, '乙', brick) : '') +
        (i
          ? mark(2, -2, blue, 5) +
            mark(2, 0, brick, 4) +
            label(77, 132, '−2 cm', blue) +
            dash(X(0), Y(-2), X(2), Y(-2), blue)
          : vec(30, 58, 74, 58, '甲', 49, 43, blue) +
            vec(308, 33, 258, 33, '乙', 322, 38, brick) +
            label(X(0) - 10, Y(-2) + 5, '−2') +
            label(X(0) - 10, Y(4) + 5, '4')) +
        note(i ? '0.5 s 时，P 处甲的位移为 −2 cm，乙为 0' : '按题干，横轴取米，纵轴取厘米', i, 201)
      )
    },
    [
      [
        '先平移再相加',
        String.raw`按题干取横轴单位为米。$0.5\ \mathrm s$ 内两列波各传播 $1\ \mathrm m$。到 P 处的甲、乙分位移分别是原来 $x=1\ \mathrm m$ 和 $3\ \mathrm m$ 处的位移，相加得 $-2\ \mathrm{cm}$。`,
      ],
      [
        '看两条振动图线',
        String.raw`两波的波长各为 $4\ \mathrm m$ 和 $2\ \mathrm m$，对应周期为 $2\ \mathrm s$ 和 $1\ \mathrm s$。第 1 秒末，P 点两条分振动图线都以正斜率过零，合速度向上。`,
      ],
    ],
    214
  )

  examFigure(
    'P2024-广东-3',
    '简谐横波以每秒一米的速度向右传播',
    (i) => {
      const { axes, trace, mark, lineAt, X, Y } = chart({
        x: 53,
        y: 103,
        w: 225,
        h: 90,
        hi: 3.5,
        bottom: -0.1,
        top: 0.1,
        vLabel: 'y/m',
        hLabel: 'x/m',
        xt: i ? [0, 0.5, 1, 1.5, 2, 3] : [0, 1, 2, 3],
        yt: [-0.1, 0.1],
        below: true,
      })
      const f = (q) => 0.1 * sin(pi * q)
      return (
        axes +
        trace(f, 0, 3.5, i === 2 ? gray : blue, 2.4, 160, i === 2 ? '5 4' : 'none') +
        (i === 1
          ? lineAt(1.5, 0.1, 1.5, -0.1) +
            lineAt(0.5, 0, 0.5, 0.1) +
            mark(0.5, 0.1, brick, 5) +
            arrow(X(1.5), 44, X(0.5), 44, teal) +
            label(145, 30, '向左追溯 1 m', teal)
          : i === 2
            ? trace((q) => f(q - 1), 1, 3.5, teal, 3) +
              mark(1.5, 0.1, brick, 5) +
              lineAt(0, 0.1, 1.5, 0.1) +
              lineAt(1.5, 0.1, 1.5, 0) +
              label(237, 35, '实线为 1 s 后', teal)
            : vec(160, 43, 240, 43, '1 m/s', 199, 24, teal) +
              mark(1.5, -0.1, brick, 5) +
              label(X(1.5), 135, '待求点', brick, 13)) +
        note(
          [
            '零时刻记录，求 1 s 后 x = 1.5 m 处的位移',
            '向右传播的波，要向左找原来的位置',
            '1.5 m 处由波谷变成波峰，位移为正',
          ][i],
          i,
          198
        )
      )
    },
    [
      [
        '倒推位置',
        String.raw`波形向右传播，$1\ \mathrm s$ 内前进 $v\Delta t=1\ \mathrm m$。把目标点 $x=1.5\ \mathrm m$ 向左退 $1\ \mathrm m$，回到初始波形上的 $0.5\ \mathrm m$ 处。`,
      ],
      [
        '读原图高度',
        String.raw`零时刻 $x=0.5\ \mathrm m$ 处是波峰，位移为 $+0.10\ \mathrm m$。平移的是波形，目标质点自身只沿竖直方向振动。`,
      ],
    ],
    211
  )
  examFigure(
    'P2024-江苏-7',
    '水面上共线的 O、A、B 三点，O 处先受扰动',
    (i) => {
      const x = 51,
        y = 100,
        R = 81 * (i + 1)
      return (
        r(12, 30, 336, 139, ice) +
        rep(12, (j) =>
          l(
            21 + ((j * 69) % 298),
            39 + ((j * 19) % 118),
            33 + ((j * 69) % 298),
            39 + ((j * 19) % 118),
            '#afd8e0',
            1.7
          )
        ) +
        (i
          ? [R, R - 6, R - 13]
              .map((radius, j) => arc(x, y, radius, -15, 15, j ? sea : blue, j ? 1.4 : 3))
              .join('')
          : [9, 18, 29].map((q) => o(x, y, q, 'none', blue, 1.3)).join('')) +
        dash(31, y, 333, y, gray) +
        [0, 2, 3]
          .map(
            (q, j) =>
              ball(x + 81 * q, y, 6, ['clay', 'jade', 'azure'][j]) + label(x + 81 * q, y - 16, 'OAB'[j])
          )
          .join('') +
        (i
          ? rep(3, (j) =>
              brace(
                x + 81 * j,
                126,
                x + 81 * (j + 1),
                j === 2 && i === 1 ? '' : 't₁/2',
                j === 2 ? blue : teal,
                23
              )
            ) + label(x + R - 11, 22, i === 1 ? '到达 A' : '到达 B', blue)
          : brace(x, 132, x + 162, '2 份', teal) + brace(x + 162, 132, x + 243, '1 份', blue)) +
        note(
          [
            '在 O 处扰动水面，且 OA = 2AB',
            '传播至 A 走两份距离，耗时 t₁',
            '从 O 到 B 走三份距离，总时间为 1.5t₁',
          ][i],
          i,
          194
        )
      )
    },
    [
      [
        '把距离分成等份',
        '把 AB 作为一份距离，OA 就有两份。水面相同，波速相同。由 O 到 A 用时 $t_1$，所以传播一份距离需要 $t_1/2$。',
      ],
      [
        '从零时刻累计',
        'B 要等扰动传到才开始振动。$OB=OA+AB$，因此从零时刻到 B 起振共用 $t_1+t_1/2=3t_1/2$。',
      ],
    ],
    207
  )
  examFigure(
    'P2024-海南-10',
    '同一段歌声经空气和湖水传到对岸',
    (i) => {
      if (i === 1) {
        const row = (y, v, name, c) => {
          const x = 77 + (38 * 2000) / v
          return (
            label(41, y + 4, name, c) +
            r(77, y - 10, x - 77, 20, c) +
            pin(x, y, c, 4) +
            label(x, y - 19, (2000 / v).toFixed(2) + ' s', c)
          )
        }
        return (
          row(54, 340, '空气', teal) +
          row(113, 1450, '水', blue) +
          brace(77 + (38 * 2000) / 1450, 145, 77 + (38 * 2000) / 340, '约 4.5 s', brick, 20) +
          note('同样的 2000 m，水中用时短，声音先到', i, 192)
        )
      }
      if (i === 2) {
        const row = (y, lambda, name, c) => {
          const length = lambda * 60
          return (
            label(39, y + 5, name, c) +
            dash(81, y, 325, y) +
            bandWave(81, 326, y, 17, 245 / length, 0, c) +
            brace(81, y - 26, 81 + length, lambda + ' m', c, -10)
          )
        }
        return (
          row(55, 0.85, '空气', teal) +
          row(139, 3.625, '水', blue) +
          note('声源频率都是 400 Hz，水中的波长更长', i, 192)
        )
      }
      return (
        r(19, 100, 322, 68, ice) +
        l(19, 100, 341, 100, blue, 2.3) +
        area(
          [
            [16, 80],
            [52, 80],
            [80, 169],
            [16, 169],
          ],
          '#70b594'
        ) +
        area(
          [
            [283, 169],
            [311, 80],
            [343, 80],
            [343, 169],
          ],
          '#70b594'
        ) +
        panel(26, 61, 13, 19, 'slate') +
        panel(22, 51, 21, 16, 'azure') +
        rep(3, (j) => arc(38, 58, 17 + 8 * j, -28, 28, teal, 2)) +
        panel(311, 58, 21, 22, 'sand') +
        area(
          [
            [304, 59],
            [321, 45],
            [339, 59],
          ],
          brick
        ) +
        r(320, 66, 7, 14, edge) +
        brace(38, 30, 321, '2 km', edge, -11) +
        vec(87, 81, 282, 81, '空气 340 m/s', 182, 64, teal) +
        vec(86, 144, 281, 144, '水 1450 m/s', 182, 129, blue) +
        note('同一声源，歌声频率为 400 Hz', i, 192)
      )
    },
    [
      [
        '比较到达时刻',
        String.raw`两条路径都长 $2000\ \mathrm m$。分别用 $t=s/v$ 求时间，作差得 $\Delta t=2000/340-2000/1450\approx4.5\ \mathrm s$。`,
      ],
      [
        '比较波长',
        String.raw`介质改变时频率仍由声源决定，波速和波长会改变。由 $\lambda=v/f$，空气中波长为 $0.85\ \mathrm m$，水中为 $3.625\ \mathrm m$。`,
      ],
    ],
    205
  )
  examFigure(
    'P2024-湖南-2',
    '健身长绳上的 A 在波谷，B 在波峰，两点相距六米',
    (i) => {
      if (i === 2) {
        const { axes, trace, mark, lineAt } = chart({
          x: 48,
          w: 244,
          h: 90,
          y: 92,
          hi: 1,
          vLabel: '位移',
          hLabel: 'Δt/s',
          xt: [0, 0.25, 0.5, 0.75, 1],
          below: true,
        })
        return (
          axes +
          trace((u) => -cos(tau * u), 0, 1, blue) +
          trace((u) => cos(tau * u), 0, 1, brick, 2.3, 140, '5 3') +
          lineAt(0.5, 0, 0.5, 1) +
          mark(0.5, 1, blue, 4) +
          mark(0.25, 0, brick, 4) +
          label(109, 27, 'B 的振动', brick) +
          label(219, 28, 'A 的振动', blue) +
          note('半周期后 A 到达波峰，瞬时速度为零', i, 190)
        )
      }
      const x = 61
      return (
        dash(20, 95, 318, 95) +
        bandWave(30, 278, 95, 37, 2, pi, blue, 3.4) +
        l(278, 95, 312, 95, ink, 3) +
        panel(304, 84, 29, 22, 'sand') +
        pin(x, 132, teal, 5) +
        pin(x + 186, 58, brick, 5) +
        label(x, 119, 'A', teal) +
        label(x + 186, 45, 'B', brick) +
        (i
          ? brace(x, 149, x + 124, 'λ', teal) +
            brace(x + 124, 149, x + 186, 'λ/2', teal) +
            pin(x + 124, 132, teal, 4) +
            label(165, 24, '每秒抖动 1 次', ink)
          : brace(x, 149, x + 186, '6 m', edge) + vec(204, 32, 110, 32, '向左传', 157, 19, teal)) +
        note(i ? '6 m 是 1.5 个波长，波长 4 m' : '每分钟抖动 60 次，图示为初始时刻', i, 190)
      )
    },
    [
      [
        '看空间间隔',
        String.raw`从 A 到中间的另一波谷走过一个波长，再到 B 经过半个波长，故 $1.5\lambda=6\ \mathrm m$。每分钟 60 次即 $f=1\ \mathrm{Hz}$，所以 $v=4\ \mathrm{m/s}$。`,
      ],
      [
        '跟踪 A、B',
        String.raw`周期为 $1\ \mathrm s$。B 从波峰出发，$0.25\ \mathrm s$ 后经过平衡位置，速率最大。A 从波谷出发，$0.50\ \mathrm s$ 后到达波峰，速度为零。`,
      ],
    ],
    203
  )

  examFigure(
    'P2024-重庆-10',
    '某时刻的波形与离原点三米的质点随后两秒内的振动',
    (i) => {
      const y0 = sqrt(3) / 2,
        q = (u) => sin(pi / 3 + (u * 5 * pi) / 6)
      if (!i)
        return (
          [0, 1]
            .map((j) => {
              const x = 36 + j * 190,
                y = 100
              return (
                arrow(x - 5, y, x + 109, y, ink, 1.6, 6) +
                arrow(x, y + 55, x, y - 59, ink, 1.6, 6) +
                label(x, 30, 'y/cm', edge, 13) +
                label(x + 120, y + 5, j ? 't/s' : 'x/m', edge, 13) +
                curve((u) => [x + 49 * u, y - 43 * (j ? q(u) : sin(pi * u))], 0, 2, j ? teal : blue) +
                label(x - 13, y + 5, '0') +
                label(x - 14, y + 48, '−1', edge, 13) +
                label(x - (j ? 21 : 12), y - 37, j ? '√3/2' : '1', edge, 13) +
                (j ? pin(x + 98, y, brick) + label(x + 98, y + 20, '2', edge) : '') +
                label(x + 46, 179, j ? '质点振动图' : '波形图', j ? teal : blue)
              )
            })
            .join('') + note('左图读空间分布，右图读时间变化', i, 209)
        )
      if (i === 1) {
        const { axes, trace, mark, lineAt } = chart({
          x: 57,
          w: 228,
          y: 97,
          h: 105,
          hi: 2,
          hLabel: 't/s',
          vLabel: 'y/cm',
          xt: [0, 2],
          yt: [-1, [y0, '√3/2']],
          below: true,
        })
        return (
          axes +
          trace(q, 0, 2, teal) +
          mark(0, y0, brick, 4.5) +
          mark(2, 0, brick, 4.5) +
          lineAt(1.4, 0, 1.4, -1) +
          label(118, 27, '初相 π/3', brick) +
          label(257, 68, '相位 2π', brick) +
          note('2 s 内相位增加 5π/3，完成 5/6 个周期', i, 209)
        )
      }
      return (
        l(41, 43, 298, 43, gray, 1.5, '4 3') +
        l(41, 98, 298, 98, gray, 1.5, '4 3') +
        l(41, 153, 298, 153, gray, 1.5, '4 3') +
        label(25, 48, '1') +
        label(25, 103, '0') +
        label(25, 158, '−1') +
        pin(63, 98 - 55 * y0, teal, 4) +
        arrow(63, 98 - 55 * y0, 123, 43, teal) +
        arrow(123, 43, 197, 153, blue) +
        arrow(197, 153, 265, 98, brick) +
        label(86, 26, '1 − √3/2', teal) +
        label(146, 133, '2', blue, 16) +
        label(262, 145, '1', brick, 16) +
        label(286, 28, '单位 cm', edge, 13) +
        note('按先后次序画出位置变化，路程只加竖直距离', i, 209)
      )
    },
    [
      [
        '用相位计时',
        String.raw`取振幅 $1\ \mathrm{cm}$。开始时位移为 $\sqrt3/2\ \mathrm{cm}$ 且在增大，初相为 $\pi/3$。第 2 秒末向上过零，相位为 $2\pi$。所以 $f=(5/6)/2=5/12\ \mathrm{Hz}$。`,
      ],
      [
        '按折返点分段',
        String.raw`先上行到正向端点，路程为 $(1-\sqrt3/2)\ \mathrm{cm}$。然后下行到负向端点，再回到平衡位置，共走 $3\ \mathrm{cm}$。相加得 $(4-\sqrt3/2)\ \mathrm{cm}$。`,
      ],
    ],
    222
  )
  examFigure(
    'P2025-北京-5',
    '绳波从左端 S 向右传至 P，P 的右侧还未起振',
    (i) => {
      if (i === 2)
        return (
          rep(2, (j) => {
            const x = 53 + 144 * j,
              y = 57 + j * 79,
              c = j ? blue : teal
            return (
              label(28, y + 5, j ? 'P' : 'S', c, 16) +
              arrow(49, y, 321, y, ink, 1.5, 6) +
              bandWave(x, 300, y, 23, (300 - x) / 96, 0, c) +
              pin(x, y, c, 4) +
              arrow(x, y, x + 12, y - 18, c, 2.8, 7) +
              label(x, y + 35, '起振', c, 13) +
              label(332, y + 4, 't')
            )
          }) + note('在不同的时刻起振，第一次离开平衡位置都向上', i, 200)
        )
      const x = 36,
        u = 270,
        Y = (q) => 104 - 42 * sin((3 * pi * (q - x)) / (u - x))
      return (
        endWall(328, 104, 88) +
        dash(x, 104, u, 104, gray) +
        l(u, 104, 324, 104, edge, 2) +
        curve((q) => [q, Y(q)], x, u, blue, 3.3) +
        pin(x, 104, teal, 4.5) +
        pin(u, 104, brick, 4.5) +
        label(x, 128, 'S', teal, 15) +
        label(u, 128, 'P', brick, 15) +
        (i
          ? curve((q) => [q, Y(q - 18)], 199, u + 18, teal, 2.5, 70, '5 4') +
            arrow(u, 104, u, Y(u - 18), brick, 3, 7) +
            label(252, 42, 'P 左边紧邻的绳段', teal) +
            arrow(242, 49, u - 18, Y(u - 18), teal, 1.8, 6)
          : vec(119, 39, 195, 39, '传播方向', 157, 26, teal)) +
        note(i ? '波形稍向右移，P 的位移即将变为正' : '横线表示绳上各点的平衡位置', i, 200)
      )
    },
    [
      [
        '先看波前',
        '波沿绳向右传播。紧跟在波前 P 后方的绳段已经向上偏离平衡位置，所以 P 刚开始振动的方向是向上。',
      ],
      [
        '回看波源',
        '前方质点比后方质点晚起振，运动的起始方向相同。P 开始向上振动，说明波源 S 也是向上起振。绳上各点只做上下振动。',
      ],
    ],
    213
  )

  examFigure(
    'P2025-天津-7',
    '波前刚到达 Q，Q 将在一秒后第一次到达波谷',
    (i) => {
      if (i === 2) {
        const { axes, trace, mark, lineAt, X } = chart({
          x: 44,
          w: 241,
          y: 98,
          h: 96,
          hi: 4.5,
          vLabel: 'y/cm',
          hLabel: 't/s',
          xt: [0, 1, 2, 3, 4],
          yt: [-1, 1],
          below: true,
        })
        return (
          axes +
          trace((q) => -sin((pi * q) / 2), 0, 4.5, blue) +
          mark(1, -1, brick, 4) +
          lineAt(1, 0, 1, -1, brick) +
          brace(X(0), 41, X(4), 'T = 4 s', teal, -17) +
          label(121, 72, 'Q 的振动图像', edge) +
          note('从平衡位置向下到达波谷，经历四分之一周期', i, 198)
        )
      }
      const { axes, trace, mark, lineAt, X, Y } = chart({
        x: 45,
        w: 237,
        y: 98,
        h: 95,
        hi: 10,
        vLabel: 'y/cm',
        hLabel: 'x/m',
        xt: [0, 1, 3, 5, 7, 9],
        yt: [-1, 1],
        below: true,
      })
      return (
        axes +
        trace((q) => cos((pi * (q - 1)) / 4), 0, 7, blue) +
        l(X(7), 98, X(10), 98, blue, 2.3) +
        [3, 7, 9].map((q, j) => mark(q, 0, j === 1 ? brick : ink, 4.5)).join('') +
        label(X(3) + 10, 87, 'P', ink) +
        label(X(7), 83, 'Q', brick) +
        lineAt(0, -1, 5, -1) +
        (i
          ? brace(X(3), 48, X(7), '4 m = λ/2', teal, -19) +
            arrow(X(7), Y(0), X(7), Y(-0.7), brick) +
            arrow(X(3), Y(0), X(3), Y(0.7), teal)
          : vec(X(4), 40, X(8), 40, '波向右传', X(6), 25, teal)) +
        note(i ? 'Q 左侧紧邻的点更低，所以 Q 向下起振' : '计时起点是波刚传到 7 m 处的时刻', i, 198)
      )
    },
    [
      [
        '看波前与相邻的过零点',
        String.raw`波向右传播，紧跟波前的位移为负。Q 刚开始向下运动，波源起振方向也向下。P、Q 相邻且都在平衡位置，间距 $4\ \mathrm m$ 是半个波长。`,
      ],
      [
        '由 Q 定周期',
        String.raw`Q 从起振到第一次到波谷用时 $1\ \mathrm s$，所以周期为 $4\ \mathrm s$。已知 $\lambda=8\ \mathrm m$，得波速 $v=\lambda/T=2\ \mathrm{m/s}$。`,
      ],
    ],
    211
  )
  function coils(y, phase, end = 1, station = 19) {
    const base = (j) => 36 + 11 * j,
      x = (j) => {
        const s = j / 26
        return base(j) + (s > end ? 0 : 8 * sin(tau * (j / 10 - phase)))
      }
    let body = ''
    for (let j = 0; j <= 26; j++) body += ellipse(x(j), y, 5.6, 16, 'none', edge, 1.75)
    return body + panel(x(station) - 5, y - 8, 10, 16, 'clay') + panel(x(0) - 9, y - 12, 13, 24, 'sand')
  }
  examFigure(
    'P2025-安徽-2',
    '长弹簧左端沿轴线往复推拉，在右侧系一个标记物',
    (i) => {
      if (i === 2)
        return (
          coils(48, 0.65) +
          coils(133, 1.15) +
          dash(245, 20, 245, 165, blue) +
          arrow(253, 77, 237, 77, brick, 2, 6) +
          arrow(237, 163, 253, 163, brick, 2, 6) +
          label(98, 91, '标记物在原处附近往复', edge) +
          note('标记物从静止到运动，说明波传递了能量', i, 194)
        )
      return (
        coils(100, 0.25, i ? 1 : -1) +
        shelf(17, 118, 342, 10) +
        (i
          ? brace(41, 63, 86, '疏', teal, -13) +
            brace(99, 63, 139, '密', blue, -13) +
            vec(176, 47, 287, 47, '疏密变化传播', 234, 29, teal) +
            label(182, 157, '相邻线圈间距在变化', edge)
          : arrow(16, 58, 82, 58, teal, 2, 7, '', true) +
            label(68, 39, '往复推拉', teal) +
            label(246, 56, '标记物', brick) +
            l(245, 64, 245, 88, brick, 1.5)) +
        note(i ? '质点振动与波的传播方向在同一条直线上' : '在光滑水平面上演示弹簧波', i, 194)
      )
    },
    [
      [
        '认纵波',
        '弹簧左端沿轴线振动，产生疏密相间的部分。疏密变化沿轴线传开，各圈也沿轴线振动，因此形成纵波。',
      ],
      [
        '跟踪一个标记',
        '标记物在自己的平衡位置附近往复，速度随时间改变。它原来静止，波到达后开始振动，获得动能，这说明机械波能传递能量。',
      ],
    ],
    207
  )
  examFigure(
    'P2025-山东-9',
    '两列横波分别向左、向右传播，M 和 N 的初位移都是一厘米',
    (i) => {
      if (i === 1) {
        const { axes, trace, mark, X, lineAt } = chart({
          x: 51,
          w: 225,
          y: 97,
          h: 90,
          lo: 2,
          hi: 6,
          bottom: -2,
          top: 2,
          base: 0,
          vLabel: 'y/cm',
          hLabel: 'x/m',
          xt: [2, 2.5, 4, 5.5, 6],
          yt: [1, -2],
          below: true,
        })
        return (
          axes +
          trace((q) => -2 * cos((pi * (q - 4)) / 3), 2, 6, blue) +
          lineAt(2, 1, 6, 1) +
          [2, 2.5, 5.5, 6].map((q, j) => mark(q, j === 0 || j === 3 ? 1 : 0, brick, 4)).join('') +
          brace(X(2.5), 52, X(5.5), 'λ/2', teal, -15) +
          label(180, 186, '两端各多 λ/12', blue) +
          note('乙波这一段长 4 m，正好是三分之二波长', i, 216)
        )
      }
      if (i === 2) {
        const { axes, trace, mark, lineAt } = chart({
          x: 49,
          w: 240,
          y: 103,
          h: 94,
          hi: 6.3,
          bottom: -2,
          top: 2,
          vLabel: 'y/cm',
          hLabel: 't/s',
          xt: [0, 2, 4, 6],
          yt: [-2, 1, 2],
          below: true,
        })
        return (
          axes +
          trace((q) => 2 * sin(pi / 6 + (pi * q) / 2), 0, 6.25, teal) +
          trace((q) => 2 * sin((5 * pi) / 6 + (pi * q) / 3), 0, 6.25, blue, 2.5, 150, '5 2') +
          lineAt(6, -2, 6, 2) +
          mark(6, -1, teal, 4.7) +
          mark(6, 1, blue, 4.7) +
          label(125, 27, 'M 的振动', teal) +
          label(244, 27, 'N 的振动', blue) +
          note('第 6 秒末，M、N 的振动图线都在下降', i, 216)
        )
      }
      const { axes, trace, mark, X, lineAt } = chart({
        x: 28,
        w: 260,
        y: 105,
        h: 93,
        lo: -6.5,
        hi: 6.5,
        vertical: 0,
        bottom: -2,
        top: 2,
        vLabel: 'y/cm',
        hLabel: 'x/m',
        xt: [-6, -4, -2, 0, 2, 4, 6],
        yt: [-2, 1, 2],
        below: true,
      })
      return (
        axes +
        trace((q) => 2 * sin((pi * (q + 6)) / 2), -17 / 3, -5 / 3, teal) +
        trace((q) => -2 * cos((pi * (q - 4)) / 3), 2, 6, blue) +
        lineAt(-17 / 3, 1, 6, 1) +
        mark(-17 / 3, 1, teal, 4) +
        mark(6, 1, blue, 4) +
        vec(113, 37, 50, 37, '甲', 82, 24, teal) +
        vec(192, 37, 255, 37, '乙', 223, 24, blue) +
        label(X(-17 / 3) - 11, 78, 'M', teal) +
        label(X(6) + 6, 74, 'N', blue) +
        note('两波速率均为 1 m/s，振幅均为 2 cm', i, 216)
      )
    },
    [
      [
        '先看乙波',
        String.raw`乙波两端位移都是半振幅，各距相邻的过零点 $\lambda/12$，中间的波谷占 $\lambda/2$。因此 $4=2\lambda/12+\lambda/2$，解得 $\lambda=6\ \mathrm m$。`,
      ],
      [
        '用周期看方向',
        String.raw`N 起初向下，乙的周期是 $6\ \mathrm s$，故 6 秒后 N 仍向下。甲的波长为 $4\ \mathrm m$，周期为 4 秒，M 从向上振动开始，经过一个半周期也向下。`,
      ],
    ],
    229
  )
  examFigure(
    'P2025-河南-8',
    '骨笛发出的两个不同音，分别比较空气和水中的声波',
    (i) => {
      if (!i)
        return (
          g(
            179,
            57,
            p('M-135 -10 L-87 -15 L86 -13 L134 -9 L134 10 L85 14 L-88 12 L-135 9 Z', edge, 2, '#e9cf94') +
              rep(7, (j) => ellipse(-88 + j * 26, 0, 5, 6, '#624433', ink, 1.6)) +
              l(-118, 7, 97, 9, '#fcf3d9', 2.8) +
              panel(109, -12, 10, 26, 'sand'),
            -8
          ) +
          label(96, 113, 'A₅ · 880 Hz', teal, 15) +
          label(262, 113, 'D₆ · 1175 Hz', blue, 15) +
          bandWave(28, 160, 146, 14, 880 / 400, 0, teal) +
          bandWave(199, 331, 146, 14, 1175 / 400, 0, blue) +
          note('两段信号的时长相同，频率不同', i, 192)
        )
      return (
        [0, 1]
          .map((j) => {
            const y = 58 + 84 * j,
              c = j ? blue : teal,
              k = j ? 880 / 1175 : 1
            const L = i === 1 ? 125 * k : 57 * k,
              U = 240 * k
            return (
              label(31, y + 5, j ? 'D₆' : 'A₅', c, 16) +
              (i === 1
                ? bandWave(66, 322, y, 16, 256 / L, 0, c) + brace(66, y - 24, 66 + L, '空气中', c, -10)
                : r(66, y - 13, L, 23, c) +
                  r(66 + L, y - 13, U - L, 23, ice) +
                  l(66 + U, y - 13, 66 + U, y + 10, c, 2) +
                  brace(66 + L, y - 22, 66 + U, '增加量', c, -10) +
                  t(66 + L / 2, y + 5, '空气', white, 13) +
                  t(66 + (U + L) / 2, y + 5, '进入水中', edge, 13))
            )
          })
          .join('') +
        note(i === 1 ? '波速相同，音越低，波长越长' : '同样的波速增量除以频率，低音波长增加得更多', i, 192)
      )
    },
    [
      [
        '同一种介质',
        String.raw`两音在空气中的波速相同。由 $\lambda=v/f$，$880\ \mathrm{Hz}$ 的 A₅ 比 $1175\ \mathrm{Hz}$ 的 D₆ 波长更长。`,
      ],
      [
        '比较增加量',
        String.raw`声音从空气进入水中，频率不变。波长增加量 $\Delta\lambda=(v_{\text{水}}-v_{\text{气}})/f$。两音的分子相同，A₅ 的频率较小，增加量更大。`,
      ],
    ],
    205
  )

  function sandScorpion(x, y) {
    return tile(
      x,
      y,
      [
        '...............0000...',
        '..............042330..',
        '.............03200230.',
        '.............00...0210',
        '.00..0............0430',
        '02300.........0...0230',
        '.0330....0..00...0230.',
        '..002000002210000230..',
        '....012323234433320...',
        '..0020002233210000....',
        '.0230...010010........',
        '02300..00.0100........',
        '.00..00...0..00.......',
      ],
      ['#482d28', '#643e35', '#904c34', '#cf7849', '#ffc468'],
      3
    )
  }
  function compressionStrip(x, y, width, periods, color = blue) {
    return rep(65, (j) => {
      const f = j / 64,
        xj = x + width * (f - (0.12 / periods) * sin(tau * periods * f))
      return l(xj, y - 8, xj, y + 8, color, 1.4)
    })
  }
  examFigure(
    'P2025-福建-10',
    '沙蝎先后接收到同一处传来的纵波和横波',
    (i) => {
      if (i === 2)
        return (
          label(180, 27, '相同距离 s，两种传播时间', edge) +
          arrow(40, 147, 326, 147, ink, 1.6, 7) +
          t(335, 152, 't') +
          r(48, 58, 152, 20, blue) +
          r(48, 102, 251, 20, teal) +
          t(124, 73, 's/v₁', white, 15) +
          t(173, 117, 's/v₂', white, 15) +
          dash(200, 45, 200, 159, edge) +
          dash(299, 91, 299, 159, edge) +
          brace(200, 160, 299, 'Δt', brick) +
          note('慢波的传播时间减去快波的传播时间', i, 204)
        )
      if (i === 1)
        return (
          label(43, 63, '纵波', blue) +
          compressionStrip(80, 58, 230, 2, blue) +
          brace(80, 39, 195, '一个波长', blue, -15) +
          label(43, 147, '横波', teal) +
          bandWave(80, 310, 142, 16, 3, 0, teal) +
          brace(80, 117, 80 + 230 / 3, '一个波长', teal, -14) +
          note('同频示意，快波在一个周期内传播得更远', i, 204)
        )
      return (
        r(17, 85, 326, 88, '#f8e6c4') +
        rep(30, (j) => r(25 + ((17 * j) % 311), 93 + ((31 * j) % 74), 3, 2, '#cfb992')) +
        sandScorpion(263, 46) +
        ball(51, 83, 7, 'clay') +
        [14, 25, 36].map((v) => arc(51, 84, v, 0, 125, rust, 1.7)).join('') +
        label(51, 56, '波源', brick) +
        label(299, 32, '沙蝎', ink) +
        vec(108, 116, 292, 116, '纵波 v₁', 194, 105, blue) +
        vec(108, 156, 292, 156, '横波 v₂', 194, 145, teal) +
        note('两列波同时发出，频率相同，且 v₁ 大于 v₂', i, 204)
      )
    },
    [
      [
        '比波长',
        String.raw`纵波可用相邻两处最密的距离表示波长，横波可用相邻波峰的距离表示波长。由 $\lambda=v/f$，在频率相同的条件下，纵波波长较长。`,
      ],
      [
        '用时间差定位',
        String.raw`设距离为 $s$，先到的是纵波，用时 $s/v_1$。由 $\Delta t=s/v_2-s/v_1$，得 $s=v_1v_2\Delta t/(v_1-v_2)$。`,
      ],
    ],
    217
  )
  examFigure(
    'P2025-贵州-13',
    '木材中超声横波的空间分布与 P 点的振动记录',
    (i) => {
      if (i === 2) {
        const { axes, trace, mark, X } = chart({
          x: 48,
          y: 101,
          w: 225,
          h: 91,
          hi: 3,
          vLabel: 'y/μm',
          hLabel: 't/μs',
          xt: [0, 1, 2, 3],
          yt: [-1, 1],
          below: true,
        })
        return (
          r(X(1), 55.5, 75, 91, fog) +
          axes +
          trace((q) => -sin(tau * q), 0, 3, blue) +
          rep(13, (j) => mark(j / 4, -sin((pi * j) / 2), j % 2 ? brick : teal, 3.2)) +
          brace(X(0), 42, X(1), '1 μs', teal, -18) +
          label(231, 29, 'P 的振动', blue) +
          note('相邻标记点之间，P 沿竖直方向走 1 μm', i, 199)
        )
      }
      if (i === 1) {
        const { axes, trace, mark, lineAt, pos, X } = chart({
          x: 44,
          w: 242,
          y: 104,
          h: 91,
          hi: 0.92,
          vLabel: 'y/μm',
          hLabel: 'x/mm',
          xt: [0, 0.2, 0.4, 0.6, 0.8],
          yt: [-1, 1],
          below: true,
        })
        return (
          axes +
          trace((u) => -sin((tau * u) / 0.8), 0, 0.91, blue) +
          trace((u) => -sin((tau * (u + 0.07)) / 0.8), 0, 0.85, teal, 2.3, 120, '5 4') +
          mark(0.8, 0, brick, 4.5) +
          arrow(...pos(0.8, 0), ...pos(0.8, -0.53), brick, 2.6) +
          label(X(0.8) + 12, 91, 'P', brick) +
          brace(X(0), 49, X(0.8), '0.8 mm', edge, -18) +
          arrow(245, 70, 192, 70, teal) +
          note('波形向左微移，P 才会向下运动', i, 199)
        )
      }
      return (
        rep(2, (j) => {
          const y = 45 + 87 * j,
            u = 55,
            w = 211,
            f = j ? 1.1 : 2.1,
            origin = j ? u : u + w / 2.1
          return (
            arrow(u - 6, y, u + w + 12, y, ink, 1.5, 6) +
            arrow(origin, y + 26, origin, y - 29, ink, 1.5, 6) +
            bandWave(u, u + w, y, 21, f, pi, j ? teal : blue) +
            label(29, y - 15, '1', edge, 13) +
            label(29, y + 25, '−1', edge, 13) +
            label(311, y + 5, j ? 't/μs' : 'x/mm', edge, 13) +
            label(139, y - 30, j ? 'P 的振动 · y/μm' : '零时刻波形 · y/μm', j ? teal : blue, 13) +
            (j ? [0, 0.5, 1] : [0, 0.4, 0.8, 1.2, 1.6])
              .map((q, k) => {
                const x = u + (w * q) / (j ? f : 1.68)
                return (
                  l(x, y - 3, x, y + 3, ink, 1.3) +
                  label(x, y + 40, String(j ? q : +(q - 0.8).toFixed(1)), edge, 13)
                )
              })
              .join('') +
            (j
              ? ''
              : pin(u + (w * 1.6) / 1.68, y, brick) + label(u + (w * 1.6) / 1.68 + 12, y - 13, 'P', brick))
          )
        }) + note('先分清横轴，毫米是长度，微秒是时间', i, 199)
      )
    },
    [
      [
        '对照两图',
        String.raw`在 $t=0$ 时，P 从平衡位置向下运动。空间图上 P 右侧的点更低，所以波向左传。由 $\lambda=0.8\ \mathrm{mm}$、$T=1\ \mathrm{\mu s}$ 得 $v=800\ \mathrm{m/s}$。`,
      ],
      [
        '累加振动路程',
        String.raw`一周期内质点先后经过负向端点、平衡位置、正向端点，再回平衡位置，共走 $4A$。$3\ \mathrm{\mu s}$ 为三个周期，路程 $12A=12\ \mathrm{\mu m}$。`,
      ],
    ],
    212
  )
  examFigure(
    'P2025-重庆-8',
    '浮筒在水面激起圆形波纹，实线标示三圈波峰',
    (i) => {
      if (i === 2) {
        const { axes, trace, mark, lineAt } = chart({
          x: 50,
          w: 245,
          y: 96,
          h: 96,
          lo: -0.25,
          hi: 0.5,
          vertical: 0,
          vLabel: '位移',
          hLabel: 't',
          yt: [],
          xt: [
            [-0.25, '−T/4'],
            [0, '此刻'],
            [0.25, 'T/4'],
            [0.5, 'T/2'],
          ],
          below: true,
        })
        return (
          axes +
          trace((q) => -sin(tau * q), -0.25, 0, gray, 2.2, 70, '4 3') +
          trace((q) => -sin(tau * q), 0, 0.5, blue) +
          mark(-0.25, 1, gray, 4) +
          mark(0, 0, blue, 5) +
          mark(0.25, -1, brick, 4) +
          lineAt(0.25, 0, 0.25, -1) +
          label(60, 31, '在最高点', edge) +
          label(268, 119, '最低点', brick) +
          arrow(132, 96, 144, 119, blue) +
          note('此刻正向下经过平衡位置，再过 T/4 到最低点', i, 195)
        )
      }
      return (
        r(20, 47, 320, 102, ice) +
        [1, 5, 9].map((q) => ellipse(180, 98, 16 * q, 5 * q, 'none', blue, 2.3)).join('') +
        panel(174, 84, 12, 17, 'clay') +
        l(180, 100, 324, 100, gray, 1.45, '4 4') +
        (i
          ? brace(196, 164, 260, 'λ', teal) +
            brace(260, 164, 324, 'λ', teal) +
            [196, 260, 324].map((x) => dash(x, 100, x, 164, teal) + pin(x, 100, teal)).join('') +
            label(166, 25, '两段等长间隔', edge)
          : brace(180, 36, 324, '9r', edge, -14) +
            brace(180, 159, 196, 'r', edge) +
            label(92, 166, '浮筒振动频率 f', edge, 13)) +
        note(i ? '半径差 8r 对应两个波长' : '斜视示意，沿同一条半径依次数波峰', i, 205)
      )
    },
    [
      [
        '从波峰间隔读波长',
        String.raw`从第 1 圈到第 3 圈，中间跨过两个完整波长。故 $2\lambda=9r-r=8r$，$\lambda=4r$，波速 $v=4fr$。`,
      ],
      [
        '倒推波源状态',
        String.raw`最近一圈波峰距浮筒 $r=\lambda/4$，是浮筒在 $T/4$ 前处于最高点时传出的。此刻浮筒向下过平衡位置，再过 $T/4=1/(4f)$ 到最低点。`,
      ],
    ],
    218
  )

  examFigure(
    'P2026-云南-5',
    '由原点向外传播的简谐波，图中两个实线圆为相邻波峰',
    (i) => {
      const x = 143,
        y = 111,
        R = 19,
        X = (q) => x + q * R,
        Y = (q) => y - q * R
      return (
        (i === 1 ? o(x, y, 4 * R, ice, 'none', 0) + o(x, y, 2 * R, white, 'none', 0) : '') +
        (i === 2 ? '' : o(x, y, 2 * R, 'none', blue, 2.2) + o(x, y, 4 * R, 'none', blue, 2.2)) +
        arrow(X(-5.5), y, X(6.7), y, ink, 1.6, 6) +
        arrow(x, Y(-4.4), x, Y(4.9), ink, 1.6, 6) +
        label(x + 26, 23, 'y/m') +
        label(299, 116, 'x/m') +
        dash(X(4), Y(3), X(4), y) +
        dash(x, Y(3), X(4), Y(3)) +
        label(x - 10, Y(3) + 5, '3') +
        label(X(4), y + 22, '4') +
        label(X(-2), y + 22, '−2') +
        label(X(-2), y - 13, 'P', teal) +
        label(x + (i === 2 ? -12 : 12), y - 9, 'S') +
        label(X(4) + 15, Y(3) - 5, 'Q', brick) +
        (i === 1
          ? dim(X(-4), y + 32, X(-2), y + 32, blue) +
            label(X(-3), y + 53, '2 m', blue) +
            label(279, 161, 'f = 2 Hz', edge)
          : i === 2
            ? area(
                [
                  [x, y],
                  [X(4), y],
                  [X(4), Y(3)],
                ],
                ice
              ) +
              l(x, y, X(4), Y(3), brick, 2.8) +
              l(X(-2), y, x, y, teal, 3) +
              label(171, 75, '5 m', brick) +
              label(85, 160, 'SP = 2 m', teal) +
              label(225, 160, 'SQ = 5 m', brick)
            : label(272, 168, 'f = 2 Hz', edge)) +
        pin(x, y, ink) +
        pin(X(-2), y, teal, 4.5) +
        pin(X(4), Y(3), brick, 4.5) +
        note(
          ['S 垂直纸面振动，波在纸面内向外传播', '相邻波峰的半径差就是波长', '到 Q 的路程比到 P 多 3 m'][i],
          i,
          213
        )
      )
    },
    [
      [
        '先求波速',
        String.raw`沿同一半径从一个波峰量到下一个波峰，得 $\lambda=4-2=2\ \mathrm m$。波源每秒振动两次，因此 $v=\lambda f=4\ \mathrm{m/s}$。`,
      ],
      [
        '比较两段路程',
        String.raw`从图读得 $SP=2\ \mathrm m$，$SQ=\sqrt{4^2+3^2}=5\ \mathrm m$。波从 S 先传到 P，再传到 Q，两者起振时间相差 $(5-2)/4=0.75\ \mathrm s$。`,
      ],
    ],
    226
  )
  examFigure(
    'P2026-北京-5',
    '横波上质点 P 从平衡位置向上运动，一秒后第一次返回',
    (i) => {
      if (!i) {
        const { axes, trace, mark, lineAt, pos } = chart({
          x: 49,
          w: 234,
          h: 93,
          y: 98,
          hi: 5,
          bottom: -10,
          top: 10,
          vLabel: 'y/cm',
          hLabel: 'x/m',
          xt: [0, 1, 2, 3, 4, 5],
          yt: [-10, 10],
          below: true,
        })
        return (
          axes +
          trace((u) => 10 * cos((pi * u) / 2), 0, 5, blue) +
          mark(3, 0, brick, 4.5) +
          lineAt(2, 0, 2, -10) +
          lineAt(0, 10, 4, 10) +
          lineAt(4, 0, 4, 10) +
          arrow(...pos(3, 0), ...pos(3, 9), brick) +
          label(172, 71, 'P', brick) +
          label(238, 24, 't = 0', edge) +
          note('P 位于 3 m 处，红箭头给出此刻的速度方向', i, 193)
        )
      }
      if (i === 1) {
        const { axes, trace, lineAt, mark, X } = chart({
          x: 48,
          w: 232,
          y: 95,
          h: 95,
          hi: 2,
          top: 10,
          bottom: -10,
          vLabel: 'y/cm',
          hLabel: 't/s',
          xt: [0, 0.5, 1, 1.5, 2],
          yt: [-10, 10],
          below: true,
        })
        return (
          axes +
          trace((q) => 10 * sin(pi * q), 0, 1, blue) +
          trace((q) => 10 * sin(pi * q), 1, 2, gray, 2, 90, '5 3') +
          brace(X(0), 42, X(1), '1 s = T/2', teal, -19) +
          mark(0, 0, blue, 4.5) +
          mark(1, 0, blue, 4.5) +
          label(247, 45, 'P 的振动', edge) +
          note('第一次回到平衡位置时，P 向下运动', i, 193)
        )
      }
      return (
        l(93, 31, 93, 158, gray, 1.5, '4 4') +
        dash(32, 96, 149, 96, gray) +
        ball(93, 37, 9, 'clay') +
        vec(93, 37, 93, 93, 'a', 116, 71, brick) +
        label(53, 42, '10 cm', blue) +
        label(43, 101, '0') +
        label(228, 45, 't = 0.5 s', edge) +
        label(237, 84, 'P 在正向端点', blue) +
        label(237, 116, '瞬时速度为零', edge) +
        label(237, 149, '加速度向下', brick) +
        note('回复加速度始终指向平衡位置', i, 193)
      )
    },
    [
      [
        '从空间图转到振动图',
        String.raw`P 从平衡位置出发，第一次返回用半个周期，故 $T=2\ \mathrm s$。由空间图读得 $\lambda=4\ \mathrm m$。P 右侧位移较高，波向左传，速率为 $2\ \mathrm{m/s}$。`,
      ],
      [
        '定位四分之一周期',
        String.raw`$0.5\ \mathrm s=T/4$。P 到达上端点，$y=+10\ \mathrm{cm}$，加速度向下。一个周期内 P 上下走过四个振幅，共 $0.40\ \mathrm m$。`,
      ],
    ],
    206
  )
  examFigure(
    'P2026-四川-3',
    '开口长管中，活塞在相距一厘米的 a、b 两位置间振动',
    (i) => {
      if (i === 2) {
        const { axes, trace, X } = chart({
          x: 48,
          w: 240,
          y: 100,
          h: 84,
          vLabel: '位移',
          hLabel: 't/s',
          xt: [0, 0.1, 0.5, 1],
          below: true,
        })
        return (
          r(X(0), 58, X(0.1) - X(0), 84, ice) +
          axes +
          trace((q) => sin(20 * pi * q), 0, 1, blue, 2.1, 440) +
          brace(X(0), 43, X(1), '1 s', teal, -18) +
          label(192, 177, '从 c 处一次向右过平衡位置时计时', edge, 13) +
          note('沿管轴向右为正，1 s 内完成 10 次振动', i, 207)
        )
      }
      return (
        r(25, 69, 302, 65, ice) +
        l(25, 69, 326, 69, edge, 3.5) +
        l(25, 134, 326, 134, edge, 3.5) +
        l(11, 101, 70, 101, edge, 6) +
        panel(64, 70, 15, 63, 'slate') +
        dash(125, 63, 125, 144, ink) +
        l(279, 126, 279, 135, ink, 2.2) +
        label(72, 155, 'a') +
        label(125, 155, 'b') +
        label(279, 155, 'c') +
        (i
          ? compressionStrip(143, 100, 172, 2, blue) +
            arrow(147, 121, 176, 121, teal, 1.8, 6, '', true) +
            vec(166, 49, 272, 49, '疏密变化传开', 222, 31, blue) +
            label(178, 175, '空气沿管轴振动，疏密分布示意', edge, 13)
          : brace(72, 48, 125, '1 cm', blue, -13) +
            label(235, 45, '周期 0.1 s', edge) +
            label(214, 108, '空气', edge)) +
        note(i ? '振动方向与传播方向平行，形成纵波' : 'ab 是活塞两端位置间的距离', i, 207)
      )
    },
    [
      [
        '区分行程和波长',
        String.raw`活塞沿管轴往复，推动空气形成纵波。$1\ \mathrm{cm}$ 是活塞从一端到另一端的行程，活塞的振幅为其一半。波长要用 $\lambda=vT=34\ \mathrm m$。`,
      ],
      [
        '数完整振动',
        String.raw`波稳定后，c 处空气的振动频率等于活塞频率 $1/T=10\ \mathrm{Hz}$。因此每秒有 10 个完整的波经过 c。`,
      ],
    ],
    220
  )
  examFigure(
    'P2026-天津-4',
    '已知 P 点的振动方程和零时刻横波的空间图像',
    (i) => {
      if (i === 1) {
        const { axes, trace, mark, pos } = chart({
          x: 46,
          w: 239,
          y: 94,
          h: 88,
          bottom: -5,
          top: 5,
          vLabel: 'y/cm',
          hLabel: 't/s',
          xt: [0, 0.25, 0.5, 0.75, 1],
          yt: [-5, 5],
          below: true,
        })
        return (
          axes +
          trace((q) => 5 * sin(tau * q), 0, 1, blue) +
          mark(0, 0, brick, 4) +
          arrow(...pos(0, 0), ...pos(0.12, 5 * tau * 0.12), brick) +
          label(213, 27, 'P 的时间图像', edge) +
          note('取一个很小的正时间，P 的位移立刻变正', i, 191)
        )
      }
      const { axes, trace, mark, lineAt, pos } = chart({
        x: 46,
        w: 238,
        y: 95,
        h: 89,
        hi: 5,
        bottom: -5,
        top: 5,
        vLabel: 'y/cm',
        hLabel: 'x/m',
        xt: [0, 1, 2, 3, 4, 5],
        yt: [-5, 5],
        below: true,
      })
      const F = (q) => 5 * sin((q * pi) / 2)
      return (
        axes +
        trace(F, 0, 5, blue) +
        lineAt(1, 0, 1, 5) +
        lineAt(3, 0, 3, -5) +
        mark(2, 0, brick, 4.5) +
        label(161, 88, 'P', brick) +
        (i
          ? trace((q) => F(q - 0.4), 0.4, 5, teal, 2.4, 120, '6 3') +
            arrow(...pos(2, 0), ...pos(2, F(1.6)), brick, 2.4, 7) +
            vec(129, 32, 232, 32, '波向', 263, 36, teal)
          : label(203, 24, 't = 0', ink)) +
        note(i ? '波形向右移动，P 的高度才会上升' : 'P 的振动方程为 y = 5 sin (2πt) cm', i, 191)
      )
    },
    [
      [
        '先用方程判断',
        String.raw`P 的振动方程中 $\omega=2\pi\ \mathrm{rad/s}$，周期为 $1\ \mathrm s$。从零时刻起，正弦值由零增大，所以此刻 P 的速度向上。`,
      ],
      [
        '再定传播方向',
        String.raw`空间图上 P 左侧的点比 P 高。只有波形向右传，P 处位移才会立刻变正。波长为 $4\ \mathrm m$，波速为 $4\ \mathrm{m/s}$。`,
      ],
    ],
    204
  )
  examFigure(
    'P2026-山东-9',
    '波源在 O，图示时刻 M 过平衡位置而 N 在波谷',
    (i) => {
      if (i === 2) {
        const { axes, trace, lineAt, mark, X } = chart({
          x: 52,
          w: 224,
          y: 96,
          h: 96,
          hi: 5,
          vLabel: '位移',
          hLabel: 'Δt/s',
          xt: [0, 1, 2, 3, 4, 5],
          yt: [
            [-1, '−A'],
            [1, 'A'],
          ],
          below: true,
        })
        return (
          axes +
          trace((q) => sin((q * pi) / 4), 0, 5, blue) +
          trace((q) => -cos((q * pi) / 4), 0, 5, brick, 2.4, 120, '6 4') +
          lineAt(2, 0, 2, 1) +
          lineAt(3, 0, 3, sqrt(0.5)) +
          mark(2, 1, blue, 4) +
          mark(2, 0, brick, 4) +
          mark(3, sqrt(0.5), teal, 5) +
          label(128, 25, 'M 的振动', blue) +
          label(235, 25, 'N 的振动', brick) +
          note('2 s 后速度不同，3 s 后位移相同', i, 193)
        )
      }
      const X = (q) => 36 + 27 * q,
        Y = (q) => 91 - 37 * sin((pi * q) / 2)
      return (
        arrow(23, 91, 328, 91, ink, 1.7, 7) +
        arrow(36, 147, 36, 34, ink, 1.7, 7) +
        label(36, 26, 'y') +
        label(337, 96, 'x') +
        label(22, 106, 'O') +
        curve((q) => [X(q), Y(q)], 0, 10, blue) +
        pin(X(2), 91, teal, 4.5) +
        pin(X(7), 128, brick, 4.5) +
        label(X(2) + 14, 79, 'M', teal) +
        label(X(7) + 22, 134, 'N', brick) +
        dash(X(2), 91, X(2), 148, gray) +
        dash(X(7), 128, X(7), 148, gray) +
        brace(X(2), 147, X(7), '5 m', edge) +
        (i
          ? brace(X(2), 45, X(6), 'λ', teal, -20) +
            brace(X(6), 45, X(7), 'λ/4', blue, -20) +
            arrow(X(2), 91, X(2), 58, teal) +
            dash(X(6), 45, X(6), 91, gray)
          : vec(136, 31, 260, 31, '波向', 287, 35, teal)) +
        note(i ? 'M 到 N 比一个波长多四分之一波长' : '波源起振后 4 s，M 才开始振动', i, 193)
      )
    },
    [
      [
        '从空间距离求周期',
        String.raw`$MN=5\lambda/4=5\ \mathrm m$，故 $\lambda=4\ \mathrm m$。从 O 到 M 相距半个波长，传播用时 4 秒，所以波速为 $0.5\ \mathrm{m/s}$，周期为 $8\ \mathrm s$。`,
      ],
      [
        '从图示状态重新计时',
        String.raw`M 过平衡位置向上，N 在负向端点。$2\ \mathrm s$ 后 M 速度为零，N 速度最大。$3\ \mathrm s$ 后，两点振动图线相交，位移均为 $A\sqrt2/2$。`,
      ],
    ],
    206
  )

  function erhu(x, y) {
    return g(
      x,
      y,
      panel(-7, -64, 9, 113, 'sand') +
        panel(-10, -69, 13, 14, 'slate') +
        rep(2, (j) => panel(-23, -51 + j * 13, 18, 6, 'sand') + panel(-28, -52 + j * 13, 7, 8, 'ochre')) +
        area(
          [
            [-23, 39],
            [11, 39],
            [21, 55],
            [10, 72],
            [-24, 72],
            [-34, 55],
          ],
          ink
        ) +
        area(
          [
            [-22, 42],
            [9, 42],
            [17, 55],
            [8, 68],
            [-22, 68],
            [-30, 55],
          ],
          '#ad603d'
        ) +
        panel(-10, 43, 29, 23, 'ochre') +
        l(4, -59, 7, 59, ink, 1.4) +
        l(7, -38, 12, 59, edge, 1.4) +
        l(-43, 29, 67, 21, ink, 4) +
        l(-39, 34, 67, 26, '#bc863f', 2.4) +
        r(3, 58, 12, 3, ink),
      8
    )
  }
  examFigure(
    'P2026-广西-2',
    '二胡乐音中频率为 1000 Hz 的声波',
    (i) => {
      if (!i)
        return (
          erhu(73, 93) +
          [19, 32, 45].map((v) => arc(96, 96, v, -45, 45, blue, 2.4)).join('') +
          label(239, 55, '空气中的声速', ink) +
          label(239, 81, '340 m/s', teal, 17) +
          label(239, 124, '这一成分的频率', ink) +
          label(239, 151, '1000 Hz', blue, 17) +
          note('乐音含有多种频率，单独研究其中一种', i, 194)
        )
      if (i === 1) {
        const { axes, trace, X } = chart({
          x: 57,
          w: 223,
          y: 103,
          h: 77,
          hi: 3,
          hLabel: 't/ms',
          vLabel: '振动位移',
          xt: [0, 1, 2, 3],
          below: true,
        })
        return (
          r(X(0), 64.5, X(1) - X(0), 77, ice) +
          axes +
          trace((q) => sin(tau * q), 0, 3, blue) +
          brace(X(0), 52, X(1), '一个周期', teal, -25) +
          label(231, 38, '1 ms', teal, 16) +
          note('选一次向正方向过平衡位置为计时起点', i, 194)
        )
      }
      return (
        label(180, 30, '声波在同一时刻的疏密分布', edge) +
        compressionStrip(46, 101, 270, 2, blue) +
        brace(46, 68, 181, 'λ = 0.34 m', blue, -16) +
        label(48, 134, '密', blue) +
        label(181, 134, '密', blue) +
        label(316, 134, '密', blue) +
        note('从一处最密位置到相邻最密位置相隔一个波长', i, 194)
      )
    },
    [
      [
        '求周期',
        String.raw`频率为 $1000\ \mathrm{Hz}$，即空气质点每秒振动 1000 次。一个周期 $T=1/f=0.001\ \mathrm s=1\ \mathrm{ms}$。`,
      ],
      [
        '算一个周期的传播距离',
        String.raw`声波在空气中是纵波。声波在一个周期内传过的距离就是波长，$\lambda=vT=340\times0.001=0.34\ \mathrm m$。`,
      ],
    ],
    207
  )
  examFigure(
    'P2026-河北-13',
    '横波零时刻的波形有一段省略，P 的平衡位置待定',
    (i) => {
      if (i === 2) {
        const { axes, trace, mark, X } = chart({
          x: 49,
          w: 230,
          y: 99,
          h: 88,
          hi: 1,
          vLabel: 'y/cm',
          hLabel: 't/s',
          yt: [-1, 1],
          xt: [0, [0.8, 'T'], 1],
          below: true,
        })
        return (
          axes +
          trace((q) => -cos(2.5 * pi * q), 0, 0.8, blue) +
          trace((q) => -cos(2.5 * pi * q), 0.8, 1, brick) +
          rep(6, (j) => mark(j / 5, -cos((pi * j) / 2), j === 5 ? brick : teal, 4)) +
          brace(X(0), 39, X(0.8), '4 个振幅', blue, -14) +
          brace(X(0.8), 39, X(1), '1 个', brick, -14) +
          note('原点从波谷起步，走过 5 个振幅用时 5T/4', i, 199)
        )
      }
      if (i === 1) {
        const { axes, trace, mark, X, lineAt } = chart({
          x: 44,
          w: 236,
          y: 103,
          h: 91,
          lo: 10,
          hi: 14,
          vLabel: 'y/cm',
          hLabel: 'x/m',
          yt: [-1, 1],
          xt: [10, 11, 12, 13, 14],
          below: true,
        })
        return (
          axes +
          trace((q) => -cos(pi * q), 10, 14, teal) +
          lineAt(11, 0, 11, 1) +
          lineAt(13, 0, 13, 1) +
          mark(11, 1, brick, 4.5) +
          mark(13, 1, brick, 4.5) +
          brace(X(11), 39, X(13), 'λ = 2 m', blue, -13) +
          note('从 1 m 的波峰开始，每隔 2 m 再有一个波峰', i, 199)
        )
      }
      const y = 98
      return (
        arrow(24, y, 310, y, ink, 1.7, 6) +
        arrow(39, 157, 39, 41, ink, 1.7, 6) +
        label(39, 25, 'y/cm') +
        label(329, 103, 'x/m') +
        bandWave(39, 157, y, 43, 2, -pi / 2, blue) +
        r(166, 93, 27, 10, white) +
        label(179, 101, '…', ink, 17) +
        bandWave(201, 289.5, y, 43, 1.5, 0, blue) +
        label(23, 60, '1') +
        label(23, 146, '−1') +
        rep(5, (j) => label(39 + 29.5 * j, 166, String(j), ink, 13)) +
        [1, 3].map((q) => dash(39 + q * 29.5, y, 39 + q * 29.5, 55, gray)).join('') +
        pin(201 + 88.5 / 6, 55, brick, 4.5) +
        dash(201 + 88.5 / 6, 55, 201 + 88.5 / 6, 150, brick) +
        label(216, 42, 'P', brick) +
        label(216, 167, 'xₚ', brick) +
        note('P 在波峰，要求的区间是 10 m 到 14 m', i, 199)
      )
    },
    [
      [
        '把波峰排出来',
        String.raw`已画出的两个波峰在 $1\ \mathrm m$ 和 $3\ \mathrm m$，所以 $\lambda=2\ \mathrm m$。所有波峰位置都可以写成 $x=(1+2n)\ \mathrm m$。在指定区间内有 $11\ \mathrm m$ 和 $13\ \mathrm m$。`,
      ],
      [
        '由路程求周期',
        String.raw`原点处质点从负向端点出发，每过四分之一周期走 $1\ \mathrm{cm}$。题给 $1\ \mathrm s$ 内走 $5\ \mathrm{cm}$，故 $5T/4=1\ \mathrm s$，$T=0.8\ \mathrm s$，$v=2.5\ \mathrm{m/s}$。`,
      ],
    ],
    212
  )
  examFigure(
    'P2026-浙江（1月）-9',
    '分界面上的振源向两种岩石传播横波',
    (i) => {
      if (i === 2) {
        const { axes, trace, mark, lineAt, X } = chart({
          x: 47,
          y: 95,
          w: 228,
          h: 93,
          hi: 3,
          vLabel: 'y/mm',
          hLabel: 't/ms',
          bottom: -2,
          top: 2,
          yt: [-2, 2],
          xt: [0, 1, 2, 3],
          below: true,
        })
        const a = 5 / 12,
          f = (q) => 2 * sin(tau * (q - a))
        return (
          r(X(0), 48.5, X(a) - X(0), 93, ice) +
          axes +
          l(X(0), 95, X(a), 95, gray, 3) +
          trace(f, a, a + 2.5, blue, 2.3, 180) +
          trace(f, a + 2.5, 3, brick, 3, 40) +
          mark(a, 0, teal, 4) +
          mark(a + 2.5, 0, blue, 4) +
          mark(3, -1, brick, 4) +
          brace(X(a), 41, X(a + 2.5), '先走 10 个振幅', teal, -19) +
          label(305, 143, '−1 mm', brick, 13) +
          note('最后 T/12 从平衡位置向下，路程为 1 mm', i, 198)
        )
      }
      const regions =
        r(17, 48, 160, 96, '#e6dfd4') +
        r(177, 48, 166, 96, ice) +
        rep(23, (j) => r(22 + ((17 * j) % 312), 53 + ((41 * j) % 80), 6, 3, j % 3 ? light : '#bfc5bb')) +
        dash(177, 23, 177, 162, edge) +
        label(85, 33, '岩石Ⅰ', ink) +
        label(256, 33, '岩石Ⅱ', ink)
      if (i === 1)
        return (
          regions +
          bandWave(26, 177, 94, 26, 3, 0, brick, 2.8) +
          bandWave(177, 328, 94, 26, 1, pi, teal, 2.8) +
          brace(26, 150, 76.33, '1 m', brick) +
          brace(177, 150, 328, '3 m', teal) +
          label(239, 137, '1.25 m', blue) +
          dash(240, 66, 240, 121, blue) +
          note('3 ms 时刻，右侧的波长为左侧的三倍', i, 198)
        )
      return (
        regions +
        arrow(24, 96, 338, 96, edge, 1.8, 7) +
        pin(177, 96, ink, 5) +
        arrow(177, 96, 177, 55, blue) +
        pin(26, 96, brick, 4) +
        pin(240, 96, teal, 4) +
        label(42, 119, '−3 m', brick) +
        label(239, 119, '1.25 m', teal) +
        label(192, 118, 'O') +
        label(91, 76, '3 ms 刚到达', brick) +
        label(267, 76, '3000 m/s', teal) +
        label(180, 169, '振源周期 1 ms，振幅 2 mm', edge) +
        note('先比较波速，再看目标质点何时开始运动', i, 198)
      )
    },
    [
      [
        '算波速和延迟',
        String.raw`岩石Ⅰ中波速为 $3\ \mathrm m/(3\ \mathrm{ms})=1000\ \mathrm{m/s}$。两侧频率相同，故波长比为 $1:3$。岩石Ⅱ中 $1.25\ \mathrm m$ 处质点晚 $1.25/3000\ \mathrm s=5T/12$ 起振。`,
      ],
      [
        '整段与零头分开',
        String.raw`实际振动 $3T-5T/12=2.5T+T/12$。前 $2.5T$ 经过 $10A=20\ \mathrm{mm}$。最后 $T/12$ 走 $A\sin30^\circ=1\ \mathrm{mm}$，合计 $21\ \mathrm{mm}$。`,
      ],
    ],
    211
  )
  examFigure(
    'P2026-浙江（6月）-6',
    '向右传播的波在半秒时的波形，标有 A、B、C 三点',
    (i) => {
      if (i === 2) {
        const { axes, trace, mark, X } = chart({
          x: 54,
          w: 228,
          y: 102,
          h: 88,
          hi: 0.55,
          bottom: -0.4,
          top: 0.4,
          vLabel: 'y/m',
          hLabel: 't/s',
          yt: [-0.4, 0.4],
          xt: [0, [0.25, '0.25'], [0.5, '0.5']],
          below: true,
        })
        return (
          axes +
          trace((q) => -0.4 * sin(4 * pi * q), 0, 0.55, blue) +
          mark(0, 0, brick, 4) +
          mark(0.5, 0, brick, 4) +
          arrow(54, 102, 54, 137, brick) +
          arrow(X(0.5), 102, X(0.5), 137, brick) +
          brace(X(0), 47, X(0.5), 'T = 0.5 s', teal, -21) +
          note('零时刻和 0.5 s 时，C 都在过零点向下振动', i, 193)
        )
      }
      const { axes, trace, mark, pos, X } = chart({
        x: 31,
        w: 247,
        y: 101,
        h: 91,
        lo: -0.5,
        hi: 2.65,
        vertical: 0,
        vLabel: 'y/m',
        hLabel: 'x/m',
        bottom: -0.4,
        top: 0.4,
        xt: [0, 0.5, 1.5, 2.5],
        below: true,
      })
      const f = (u) => 0.4 * cos(pi * u)
      return (
        axes +
        trace(f, -0.5, 2.65, blue) +
        label(28, 48, '0.4', edge) +
        label(36, 149, '−0.4', edge) +
        [-0.34, 0.5, 1.5]
          .map(
            (q, j) =>
              mark(q, f(q), j === 2 ? brick : teal, 4) +
              label(
                X(q) + (j === 2 ? 15 : -12),
                101 - 114 * f(q) + (j === 1 ? 22 : -10),
                'ABC'[j],
                j === 2 ? brick : edge
              )
          )
          .join('') +
        (i
          ? brace(X(0.5), 45, X(2.5), 'λ = 2 m', teal, -20) +
            arrow(...pos(1.5, 0), ...pos(1.5, -0.3), brick) +
            arrow(...pos(0.5, 0), ...pos(0.5, 0.3), teal)
          : vec(127, 38, 224, 38, '4 m/s', 176, 23, teal)) +
        note(i ? 'C 左侧的位移为负，波右移时 C 向下' : '图示时刻为 t = 0.5 s', i, 193)
      )
    },
    [
      [
        '看相邻同向过零点',
        String.raw`从 B 到右边 $x=2.5\ \mathrm m$ 处相距一个波长，即 $2\ \mathrm m$。$f=v/\lambda=2\ \mathrm{Hz}$，周期 $T=0.5\ \mathrm s$。C 此刻向下经过平衡位置。`,
      ],
      [
        '用初始方向选相位',
        String.raw`图示时刻比零时刻恰好多一个周期，故零时刻 C 也向下过平衡位置。振幅为 $0.4\ \mathrm m$，可写 $y=-0.4\sin(4\pi t)\ \mathrm m$，等价于将正弦相位减去 $\pi$。`,
      ],
    ],
    206
  )

  examFigure(
    'P2026-湖北-13',
    '速度大小为每秒两米的横波，P 位于三米处并向下运动',
    (i) => {
      if (i === 2) {
        const { axes, trace, lineAt, mark, X } = chart({
          x: 47,
          w: 233,
          y: 100,
          h: 93,
          hi: 5.5,
          vLabel: 'y/cm',
          hLabel: 't/s',
          yt: [-1, 1],
          xt: [0, 1, 2, 3, 4, 5],
          below: true,
        })
        return (
          axes +
          trace((q) => cos((pi * (1 + 2 * q)) / 6), 0, 5.5, blue) +
          mark(1, 0, brick, 4.5) +
          mark(4, 0, teal, 4.5) +
          brace(X(1), 47, X(4), 'T/2 = 3 s', edge, -18) +
          label(91, 82, '首次', brick) +
          label(249, 119, '第二次', teal) +
          note('P 第一次过零用 1 s，第二次还要等 3 s', i, 196)
        )
      }
      const { axes, trace, pos, mark, lineAt, X } = chart({
        x: 24,
        y: 100,
        w: 255,
        h: 92,
        lo: -1,
        hi: 12,
        vertical: 0,
        vLabel: 'y/cm',
        hLabel: 'x/m',
        yt: [-1, 1],
        xt: [0, 1, 2, 3, 5, 8, 11, 12],
        below: true,
      })
      const f = (u) => cos((pi * (u - 2)) / 6)
      return (
        axes +
        trace(f, -1, 11, blue) +
        mark(3, f(3), brick, 4.5) +
        label(X(3) + 12, 55, 'P', brick) +
        lineAt(3, 0, 3, f(3)) +
        arrow(...pos(3, f(3)), ...pos(3, 0), brick) +
        (i
          ? brace(X(5), 44, X(11), '半波长 6 m', teal, -19) +
            arrow(...pos(5, 0), ...pos(3, 0), teal) +
            arrow(...pos(11, 0), ...pos(5, 0), teal) +
            mark(5, 0, teal) +
            mark(11, 0, teal)
          : label(211, 41, '波速 2 m/s', edge)) +
        note(i ? 'P 右侧紧邻的点更低，波形应向左平移' : '红箭头表示 P 在零时刻的速度方向', i, 196)
      )
    },
    [
      [
        '追踪过零点',
        String.raw`P 向下运动，所以是右侧较低的位置向左传来。相邻过零点相距 $11-5=6\ \mathrm m$，波长 $12\ \mathrm m$，周期 $6\ \mathrm s$。`,
      ],
      [
        '找第二次',
        String.raw`把 $x=5\ \mathrm m$ 处的过零点向左平移 $2\ \mathrm m$ 至 P，用时 1 秒。再过半个周期，第二个过零点到达 P，故总时间为 $1+3=4\ \mathrm s$。`,
      ],
    ],
    209
  )
  examFigure(
    'P2026-甘肃-6',
    '向左传播的简谐横波，M 在波峰右侧',
    (i) => {
      if (i === 1)
        return (
          dash(34, 108, 150, 108, gray) +
          l(88, 30, 88, 156, edge, 1.8) +
          ball(88, 52, 10, 'clay') +
          label(106, 49, 'M', brick) +
          arrow(88, 52, 88, 99, brick) +
          label(104, 89, 'a', brick) +
          dim(55, 52, 55, 108, teal) +
          label(32, 85, 'y', teal, 16) +
          label(230, 47, '位移为正', teal) +
          label(230, 91, 'a = −ω²y', brick, 17) +
          label(230, 136, '加速度向下', brick) +
          note('判断加速度，只看相对平衡位置的位移', i, 185)
        )
      const { axes, trace, mark, pos, lineAt, X } = chart({
        x: 55,
        w: 242,
        h: 95,
        y: 103,
        vLabel: 'y',
        hLabel: 'x',
        yt: [
          [-1, '−A₀'],
          [1, 'A₀'],
        ],
      })
      const f = (u) => sin(tau * u)
      return (
        axes +
        trace(f, 0, 1, blue) +
        lineAt(0, 1, 0.25, 1) +
        lineAt(0, -1, 0.75, -1) +
        mark(0.375, f(0.375), brick, 4.5) +
        label(X(0.375) + 19, 66, 'M', brick) +
        vec(255, 29, 177, 29, '波向', 287, 34, teal) +
        (i
          ? trace((q) => f(q + 0.08), 0, 0.92, teal, 2.4, 128, '6 4') +
            arrow(...pos(0.375, f(0.375)), ...pos(0.375, f(0.455)), brick)
          : '') +
        note(i ? '速度向下，加速度也向下，速率正在增大' : '横轴表示各质点的平衡位置', i, 185)
      )
    },
    [
      [
        '看回复加速度',
        String.raw`M 在平衡位置上方，位移 $y>0$。由简谐运动关系 $a=-\omega^2y$，加速度沿 $y$ 轴负方向。`,
      ],
      [
        '再看速度',
        '波向左传播，M 右侧稍低的位置会向左移到 M 处，所以 M 正向下运动。此刻速度与加速度同向，速率在增大。',
      ],
    ],
    198
  )
  examFigure(
    'P2026-福建-2',
    'P 和 Q 两波源相向发波，两个波前之间留有空隙',
    (i) => {
      const { axes, trace, lineAt, mark, pos, X } = chart({
        x: 40,
        w: 240,
        h: 102,
        y: 102,
        hi: 10,
        bottom: -4,
        top: 4,
        vLabel: 'y/cm',
        hLabel: 'x/m',
        yt: [-4, -2, 2, 4],
        xt: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
        below: true,
      })
      const L = (q) => 4 * sin((pi * q) / 2),
        R = (q) => -2.7 * sin((pi * (q - 6)) / 2)
      if (i === 2)
        return (
          axes +
          trace((q) => L(q - 1), 0, 5, blue) +
          trace((q) => R(q + 1), 5, 10, teal) +
          arrow(...pos(4, 0), ...pos(5, 0), blue) +
          arrow(...pos(6, 0), ...pos(5, 0), teal) +
          mark(5, 0, brick, 5) +
          label(X(5), 79, '初次相遇', brick) +
          label(224, 26, 't = 0.5 s', edge) +
          note('两波各自前进 1 m，用时都是 0.5 s', i, 199)
        )
      return (
        axes +
        trace(L, 0, 4, blue) +
        trace(R, 6, 10, teal) +
        mark(0, 0, blue) +
        mark(10, 0, teal) +
        label(58, 95, 'P', blue) +
        label(292, 80, 'Q', teal) +
        (i
          ? trace((q) => L(q - 0.45), 0.45, 4.45, gray, 2, 90, '6 4') +
            lineAt(2, 0, 2, 4) +
            mark(2, 0, brick, 4) +
            arrow(...pos(2, 0), ...pos(2, L(1.55)), brick) +
            label(180, 32, '虚线为稍后的左侧波形', edge)
          : vec(88, 42, 151, 42, '2 m/s', 123, 24, blue) + vec(255, 42, 192, 42, '2 m/s', 217, 24, teal)) +
        note(i ? '2 m 处只有右行波传到，这个质点向上运动' : '两波前分别在 4 m、6 m 处', i, 199)
      )
    },
    [
      [
        '平移一小段',
        String.raw`右行波已经经过 $x=2\ \mathrm m$ 处，左行波还没到。右行波向右微移，原来左侧更高的一点传过来，该处质点向上运动。`,
      ],
      [
        '判断何时相遇',
        String.raw`初始间隔为 $2\ \mathrm m$，相对靠近的速度为 $4\ \mathrm{m/s}$，所以 $0.5\ \mathrm s$ 后刚好相遇。两波的波长都是 $4\ \mathrm m$，周期相等。`,
      ],
    ],
    212
  )
  examFigure(
    'P2026-陕晋青宁-9',
    '零时刻 b 在波峰，左边 a 的位移为六厘米',
    (i) => {
      if (!i) {
        const { axes, trace, mark, pos, X, lineAt } = chart({
          x: 46,
          w: 235,
          y: 105,
          h: 95,
          hi: 6.05,
          vLabel: 'y/cm',
          hLabel: 'x/m',
          yt: [[sqrt(0.75), 6]],
          xt: [0, 0.5],
          below: true,
        })
        return (
          axes +
          trace((q) => cos((pi * (q - 0.5)) / 3), 0, 6.05, blue) +
          mark(0, sqrt(0.75), teal, 4.5) +
          mark(0.5, 1, brick, 4.5) +
          lineAt(0.5, 0, 0.5, 1, brick) +
          label(27, 86, 'a', teal) +
          label(79, 49, 'b', brick) +
          label(229, 30, '两点相距 0.5 m', edge) +
          note('0.5 s 时 a 到波谷，1.2 s 时 b 首次回到波峰', i, 203)
        )
      }
      if (i === 1) {
        const { axes, trace, mark, lineAt, X } = chart({
          x: 47,
          w: 239,
          y: 103,
          h: 93,
          hi: 1.2,
          vLabel: '位移',
          hLabel: 't/s',
          yt: [
            [-1, '−A'],
            [1, 'A'],
          ],
          xt: [0, 1.2],
          below: true,
        })
        return (
          axes +
          trace((q) => cos((tau * q) / 1.2), 0, 1.2, brick) +
          trace((q) => cos((tau * (q + 0.1)) / 1.2), 0, 1.2, teal, 2.5, 120, '6 4') +
          [0, 1.2].map((q) => mark(q, 1, brick, 4)).join('') +
          mark(0.5, -1, teal, 4) +
          mark(0.6, -1, brick, 4) +
          l(X(0.5), 154, X(0.5) - 9, 161, teal, 1.3) +
          l(X(0.6), 154, X(0.6) + 9, 161, brick, 1.3) +
          label(X(0.5) - 12, 176, '0.5', teal, 13) +
          label(X(0.6) + 12, 176, '0.6', brick, 13) +
          brace(X(0), 42, X(1.2), 'b 的周期为 1.2 s', brick, -20) +
          note('虚线是 a 的振动图像，比 b 早 0.1 s 到波谷', i, 203)
        )
      }
      const { axes, trace, lineAt, mark, X } = chart({
        x: 61,
        w: 229,
        h: 89,
        y: 101,
        lo: -0.1,
        hi: 0.5,
        vLabel: '位移',
        hLabel: 't/s',
        xt: [[-0.1, '−0.1'], 0, 0.2, 0.5],
        yt: [[1, 'A']],
        below: true,
      })
      return (
        axes +
        trace((q) => cos((tau * (q + 0.1)) / 1.2), -0.1, 0.5, teal) +
        lineAt(0, sqrt(0.75), 0, 0) +
        mark(-0.1, 1, teal, 4) +
        mark(0, sqrt(0.75), brick, 4.5) +
        mark(0.5, -1, teal, 4) +
        label(157, 67, '6 cm', brick) +
        label(210, 29, '只看 a 的振动', edge) +
        label(290, 128, '波谷', teal) +
        note('零时刻，a 已经离开波峰 0.1 s', i, 203)
      )
    },
    [
      [
        '比较到达波谷的时间',
        String.raw`b 第一次回到波峰，说明 $T=1.2\ \mathrm s$。从波峰到波谷需 $0.6\ \mathrm s$，而 a 再过 $0.5\ \mathrm s$ 就到波谷，故 a 比 b 提前 $0.1\ \mathrm s$。`,
      ],
      [
        '还原振幅',
        String.raw`从波峰计时，a 已经振动 $T/12$，故 $6=A\cos(\pi/6)$，得 $A=4\sqrt3\ \mathrm{cm}$。图中两点间没有别的波峰，波速为 $0.5/0.1=5\ \mathrm{m/s}$。`,
      ],
    ],
    216
  )

  // Successive snapshots and phase alternatives
  examFigure(
    'P2025-云南-7',
    '波源位于矩形区域内，P 和 Q 在边界上，左右两侧各拍下两帧波形',
    (i) => {
      if (i === 2) {
        return (
          [0, 1]
            .map((j) => {
              const start = 0.5 + j,
                y = 53 + j * 84,
                c = j ? teal : blue,
                X = (t) => 52 + 44 * t
              return (
                label(27, y + 6, j ? 'Q' : 'P', c, 15) +
                arrow(47, y, 310, y, ink, 1.6, 6) +
                label(329, y + 5, 't/s') +
                bandWave(X(start), X(5.5), y, 19, (5.5 - start) / 2, pi, c) +
                pin(X(start), y, gray) +
                label(X(start), y + 33, String(start), ink, 13) +
                pin(X(5.5), y, brick) +
                arrow(X(5.5), y, X(5.5), y + (j ? 23 : -23), brick) +
                label(X(5.5) - 10, y + 36, '5.5', brick, 13) +
                label(180, y - 27, j ? '振动 2 个周期' : '振动 2.5 个周期', c)
              )
            })
            .join('') + note('两点同时回到平衡位置，运动方向相反', i, 202)
        )
      }
      return (
        (i ? '' : r(142, 47, 120, 100, ice) + p('M142 147 V47H262V147Z', edge, 1.8)) +
        l(17, 97, 339, 97, gray, 1.6) +
        bandWave(82, 142, 97, 32, 0.5, pi, blue, 2.7) +
        bandWave(22, 142, 97, 32, 1, pi, teal, 2.3, '6 4') +
        bandWave(262, 322, 97, 32, 0.5, pi, teal, 2.3, '6 4') +
        pin(142, 97, ink, 4) +
        pin(262, 97, ink, 4) +
        label(154, 89, 'P') +
        label(251, 89, 'Q') +
        (i
          ? pin(172, 97, brick, 5) +
            label(172, 73, '波源', brick) +
            brace(142, 124, 172, '1 m', blue) +
            brace(172, 124, 262, '3 m', teal) +
            brace(22, 49, 82, '2 m', teal, -17) +
            label(221, 34, '1 s 内波前推进 2 m', edge)
          : label(202, 118, '波源区域', edge) +
            brace(22, 152, 142, '4 m', edge) +
            brace(142, 152, 262, '4 m', edge) +
            brace(262, 152, 322, '2 m', edge) +
            label(95, 29, '实线 1.5 s', blue) +
            label(263, 29, '虚线 2.5 s', teal)) +
        note(i ? '1.5 s 时，左侧波前已越过 P 两米' : '在零时刻，波源同时向左右两侧发波', i, 202)
      )
    },
    [
      [
        '找波前和波源',
        String.raw`左波前 1 秒内从 P 左侧 $2\ \mathrm m$ 推进到 $4\ \mathrm m$，故波速 $2\ \mathrm{m/s}$。在 $1.5\ \mathrm s$ 时共传播 $3\ \mathrm m$，可知波源在 P 右侧 $1\ \mathrm m$。`,
      ],
      [
        '分别计算振动时间',
        String.raw`波长为 $4\ \mathrm m$，周期为 $2\ \mathrm s$。P、Q 分别在 $0.5$、$1.5\ \mathrm s$ 起振，均向下。到 $5.5\ \mathrm s$ 已分别振动 5 秒和 4 秒，故 P 向上过零，Q 向下过零。`,
      ],
    ],
    215
  )
  examFigure(
    'P2025-海南-5',
    '沿正 x 方向传播的两帧波形，相隔半秒且不足一个周期',
    (i) => {
      const { axes, trace, lineAt, mark, pos, X } = chart({
        x: 38,
        w: 240,
        y: 104,
        h: 91,
        hi: 10,
        vLabel: 'y/cm',
        hLabel: 'x/cm',
        xt: i === 1 ? [0, 2.5, 5, 7.5, 10] : [0, 5, 10],
        below: true,
      })
      const f = (q) => sin((pi * q) / 5),
        u = 9.2
      return (
        axes +
        trace(f, 0, 10, blue) +
        mark(u, f(u), brick, 4.5) +
        label(X(u) - 19, 125, 'M', brick) +
        (i === 2
          ? trace((q) => f(q - 0.85), 0.85, 10, teal, 2.3, 125, '6 4') +
            arrow(...pos(u, f(u)), ...pos(u, f(u - 0.85)), brick, 2.5, 7) +
            label(184, 28, '只把初始波形右移一小段', edge)
          : trace((q) => cos((pi * q) / 5), 0, 10, gray, 2.2, 150, '6 4') +
            (i
              ? arrow(X(2.5), 46, X(10), 46, teal) +
                label(189, 30, '向右 7.5 cm', teal) +
                lineAt(2.5, 0, 2.5, 1) +
                lineAt(10, 0, 10, 1) +
                mark(2.5, 1, blue) +
                mark(10, 1, gray)
              : label(125, 23, '实线 t = 0', blue) + label(262, 23, '虚线 t = 0.5 s', gray))) +
        note(
          [
            '已知波向右传播，T 大于 0.5 s',
            '波向右传，要追踪右边的下一个波峰',
            '零时刻 M 左侧更低，所以 M 正在向下振动',
          ][i],
          i,
          194
        )
      )
    },
    [
      [
        '沿传播方向比峰位',
        String.raw`波长是 $10\ \mathrm{cm}$。初始波峰从 $2.5$ 向右移至 $10\ \mathrm{cm}$。因间隔不足一个周期，不能再加整波长。$0.5\ \mathrm s=3T/4$，所以 $T=2/3\ \mathrm s$。`,
      ],
      [
        '看瞬时方向',
        String.raw`波速为 $7.5/0.5=15\ \mathrm{cm/s}$。判断 M 在零时刻的速度，须比较紧邻零时刻的两个状态。波形向右微移后，M 的位移更负，故 M 向下运动。`,
      ],
    ],
    207
  )
  examFigure(
    'P2025-陕晋宁青-8',
    'a 和 b 相距两米，已知各自振动图和波长的下限',
    (i) => {
      if (!i) {
        const { axes, trace, mark, lineAt } = chart({
          x: 50,
          y: 104,
          w: 235,
          h: 99,
          hi: 2,
          bottom: -10,
          top: 10,
          vLabel: 'y/cm',
          hLabel: 't/s',
          xt: [0, 1, 2],
          yt: [-10, 10],
          below: true,
        })
        return (
          axes +
          trace((q) => 10 * sin(pi * q), 0, 2, teal) +
          trace((q) => -10 * cos(pi * q), 0, 2, blue) +
          mark(0, 0, teal) +
          mark(0, -10, blue) +
          lineAt(1, 0, 1, 10) +
          label(135, 28, 'a 的振动', teal) +
          label(233, 28, 'b 的振动', blue) +
          note('已知波长大于 1 m，传播方向未指定', i, 201)
        )
      }
      if (i === 1)
        return (
          [0, 1]
            .map((j) => {
              const y = 61 + j * 81,
                d = j ? 3 : 1,
                c = j ? blue : teal
              return (
                label(42, y + 5, j ? 'b 到 a' : 'a 到 b', c) +
                arrow(85, y, 307, y, ink, 1.6, 6) +
                rep(5, (k) => l(85 + 48 * k, y - 5, 85 + 48 * k, y + 5, ink, 1.5)) +
                arrow(85, y, 85 + d * 48, y, c, 3.4, 8) +
                label(112 + 16 * d, y - 15, j ? '余 3λ/4' : '余 λ/4', c) +
                label(85, y + 24, '0') +
                label(277, y + 24, 'λ')
              )
            })
            .join('') + note('两点间还可多容纳一个完整波长', i, 201)
        )
      return (
        [0, 1]
          .map((j) => {
            const y = 58 + j * 79,
              c = j ? blue : teal
            return (
              label(54, y + 5, j ? '向左传' : '向右传', c) +
              dash(99, y, 305, y) +
              bandWave(105, 301, y, 23, j ? 0.75 : 0.25, j ? 0 : pi, c) +
              pin(105, y, teal, 4) +
              pin(301, y + 23, blue, 4) +
              label(100, y - 15, 'a') +
              label(321, y + 27, 'b') +
              label(181, y - 27, j ? '间距 3λ/4' : '间距 λ/4', c, 13)
            )
          })
          .join('') + note('图示两种可行波形，初始 a 向上，b 在波谷', i, 201)
      )
    },
    [
      [
        '分两种波向',
        String.raw`零时刻 a 向上过平衡位置，b 在波谷。波从 a 到 b，间距为 $(n+1/4)\lambda$。波从 b 到 a，间距为 $(n+3/4)\lambda$。`,
      ],
      [
        '检验候选图',
        String.raw`间距为 $2\ \mathrm m$ 且 $\lambda>1\ \mathrm m$，两式都只允许 $n=0,1$。还要检查 b 是否在波谷，以及 a 是否向上振动。图中给出 $n=0$ 时选项内的两种可行波形。`,
      ],
    ],
    214
  )
  examFigure(
    'P2026-湖南-4',
    '同一时刻，A 在波峰、B 在波谷，试判断点波源位置与波长',
    (i) => {
      if (i === 2)
        return (
          [0, 1]
            .map((j) => {
              const y = 54 + j * 83
              return (
                label(51, y + 4, j ? 'λ = 2 m' : 'λ = 1 m', edge, 13) +
                dash(102, y, 322, y) +
                bandWave(115, 297, y, 21, j ? 0.5 : 1, -pi / 2, j ? teal : gray) +
                pin(115, y + 21, brick, 4.5) +
                pin(297, y + (j ? -21 : 21), j ? blue : brick, 4.5) +
                label(216, y - 25, j ? '峰、谷反相' : '两个波谷', j ? teal : edge, 13)
              )
            })
            .join('') + note('沿径向的 1 m 波程差应为奇数个半波长', i, 196)
        )
      return (
        arrow(31, 153, 264, 153, edge, 1.7, 6) +
        arrow(53, 164, 53, 20, edge, 1.7, 6) +
        label(25, 27, 'y/m') +
        label(288, 157, 'x/m') +
        dash(53, 45, 197, 45, gray) +
        dash(197, 45, 197, 153, gray) +
        rep(
          5,
          (q) =>
            l(53 + q * 36, 150, 53 + q * 36, 157, ink, 1.5) + label(53 + q * 36, 174, String(q), edge, 13)
        ) +
        rep(
          3,
          (q) =>
            l(50, 117 - q * 36, 56, 117 - q * 36, ink, 1.5) + label(37, 122 - q * 36, String(q + 1), edge, 13)
        ) +
        (i
          ? l(53, 153, 197, 45, blue, 2.7) +
            l(53, 153, 197, 153, brick, 2.7) +
            pin(53, 153, ink, 4) +
            label(128, 85, '5 m', blue) +
            label(124, 143, '4 m', brick) +
            label(273, 93, '波源在原点', edge)
          : label(273, 91, '波源待定', edge)) +
        pin(197, 45, blue, 4.5) +
        pin(197, 153, brick, 4.5) +
        label(252, 41, 'A · 波峰', blue) +
        label(245, 137, 'B · 波谷', brick) +
        note(i ? '到两点的路程分别为 5 m 和 4 m' : '两个备选波源位置为 (0, 0) 和 (0, 3)', i, 196)
      )
    },
    [
      [
        '算两处的波程差',
        String.raw`若波源在原点，到 A 的距离为 $\sqrt{4^2+3^2}=5\ \mathrm m$，到 B 为 $4\ \mathrm m$。若波源移到 $(0,3)$，这两个距离对调，差的绝对值仍为 $1\ \mathrm m$。`,
      ],
      [
        '用反相条件筛选',
        String.raw`峰与谷的相位相差 $\pi$ 的奇数倍，故 $1\ \mathrm m=(2n+1)\lambda/2$。当 $\lambda=2\ \mathrm m$，路程差正好半个波长。题中其余候选波长都不满足。`,
      ],
    ],
    209
  )
  examFigure(
    'P2026-贵州-13',
    '绳波向左传播，相隔 0.25 s 的实线和虚线波形',
    (i) => {
      const final = i === 2
      const { axes, trace, X, mark, lineAt } = chart({
        x: 42,
        w: 238,
        y: 100,
        h: 95,
        lo: final ? 0 : -1,
        hi: final ? 2 : 2.5,
        vertical: 0,
        bottom: -16,
        top: 16,
        vLabel: final ? 'y/cm' : '',
        hLabel: 'x/m',
        xt: final ? [0, 0.5, 1, 1.5, 2] : [-1, -0.5, 0, 0.5, 1, 1.5, 2, 2.5],
        yt: final ? [-16, 16] : [],
        below: true,
      })
      const f = (q) => 16 * sin(pi * q)
      if (final)
        return (
          axes +
          trace(f, 0, 2, gray, 1.6, 140, '4 4') +
          trace((q) => -f(q), 0, 2, teal) +
          rep(5, (j) => mark(j / 2, -f(j / 2), teal)) +
          arrow(X(0.5), 52, X(0.5), 148, brick) +
          arrow(X(1.5), 148, X(1.5), 52, brick) +
          label(225, 24, '实线表示 0.5 s 时的波形', teal, 13) +
          note('半个周期后，原来的波峰变成波谷', i, 192)
        )
      return (
        axes +
        label(39, 37, 'y/cm') +
        label(23, 57, '16') +
        label(21, 144, '−16') +
        trace(f, -1, 2.5, blue) +
        trace((q) => 16 * cos(pi * q), -1, 2.5, teal, 2.3, 170, '6 4') +
        (i
          ? arrow(X(0.5), 39, X(0), 39, brick, 2.6, 7) +
            label(187, 25, '左移 0.5 m', brick) +
            mark(0.5, 16, blue, 4) +
            mark(0, 16, teal, 4)
          : label(208, 28, '实线 0 s', blue) + label(289, 28, '虚线 0.25 s', teal)) +
        note(i ? '相邻同类波峰相距 2 m，振幅 16 cm' : 'T 大于 0.25 s，所以波形左移不足一个波长', i, 192)
      )
    },
    [
      [
        '比较相同的峰',
        String.raw`蓝色实线相邻波峰相距 $2\ \mathrm m$。左移不足一波长，原来在 $x=0.5\ \mathrm m$ 的波峰移到原点。故 $v=0.5/0.25=2\ \mathrm{m/s}$，$T=1\ \mathrm s$。`,
      ],
      [
        '画半秒后的波形',
        String.raw`历时半个周期，原位移全部取相反数。由 $0$ 到 $2\ \mathrm m$ 的过零点仍在 $0,1,2\ \mathrm m$ 处，$0.5\ \mathrm m$ 处在波谷，$1.5\ \mathrm m$ 处在波峰。`,
      ],
    ],
    205
  )

  // Superposition, path length, reflection and interference.
  examFigure(
    'P2022-浙江（1月）-15',
    '两段各含一次全振动的波包相向传播，开始时波前相距一个波长',
    (i) => {
      const s = [0, 0.5, 0.75, 1][i],
        X = (q) => 33 + 98 * q,
        Y = (q) => 96 - 32 * q
      const first = (q) => sin(tau * (q - s)),
        second = (q) => -sin(tau * (q - 2 + s))
      const a = s,
        b = 2 - s
      return (
        dash(17, Y(0), 343, Y(0), gray) +
        curve((q) => [X(q), Y(first(q))], a, a + 1, blue, 2.6, 110, i >= 2 ? '5 4' : 'none') +
        curve((q) => [X(q), Y(second(q))], b, b + 1, brick, 2.6, 110, i >= 2 ? '4 3' : 'none') +
        (i === 3
          ? l(X(1), 96, X(2), 96, teal, 4) +
            [1.25, 1.75]
              .map(
                (q) => arrow(X(q), Y(1), X(q), 96, teal, 1.8, 6) + arrow(X(q), Y(-1), X(q), 96, teal, 1.8, 6)
              )
              .join('') +
            label(174, 33, '叠加后各点位移均为零', teal)
          : i === 2
            ? curve((q) => [X(q), Y(first(q) + second(q))], 1.25, 1.75, teal, 3.4) +
              label(181, 37, 't = 3T/4', ink) +
              label(227, 161, '−2A', teal, 16) +
              pin(X(1.5), 160, teal, 4)
            : i === 1
              ? pin(X(1.5), 96, teal, 4.5) +
                brace(X(1), 145, X(1.5), 'λ/2', blue) +
                brace(X(1.5), 145, X(2), 'λ/2', brick) +
                label(180, 32, 't = T/2', ink)
              : vec(43, 42, 104, 42, 'v', 73, 28, blue) +
                vec(317, 42, 256, 42, 'v', 287, 28, brick) +
                brace(X(1), 73, X(2), 'λ', edge, -14)) +
        note(
          [
            '两个波包的振幅、波长和周期都相同',
            '各前进半个波长，两个波前才刚接触',
            '两个波谷恰好重合，中间的向下位移加倍',
            '两个波包完全重叠，位移等大反向',
          ][i],
          i,
          195
        )
      )
    },
    [
      [
        '看波前',
        String.raw`每列波在 $T/4$ 内只走 $\lambda/4$，中间还隔 $\lambda/2$。到 $T/2$ 时，两列波各走 $\lambda/2$，前端刚好相遇。`,
      ],
      [
        '看重叠区',
        '到 $3T/4$，两段波的波谷在中间重合。每段在那里都贡献 $-A$，合位移为 $-2A$。其他不重叠的部分保留各自的波形。',
      ],
      [
        '逐点相加',
        '到 $T$，两列波各走一个波长。它们完全重合，各点合位移都为零。这只是一个瞬间，此后两列波仍各自向前传播。',
      ],
    ],
    208
  )
  function echoBoat(x, y) {
    return g(
      x,
      y,
      area(
        [
          [-46, -11],
          [51, -11],
          [36, 6],
          [-33, 6],
        ],
        ink
      ) +
        area(
          [
            [-38, -8],
            [44, -8],
            [34, 2],
            [-32, 2],
          ],
          teal
        ) +
        panel(-27, -33, 47, 22, 'azure') +
        r(-19, -28, 11, 8, ice) +
        r(-4, -28, 16, 8, ice) +
        panel(-35, -38, 59, 5, 'sand') +
        panel(-17, -47, 4, 9, 'ochre') +
        r(-11, 6, 22, 4, edge)
    )
  }
  examFigure(
    'P2023-广东-4',
    '渔船的回声探测器发出超声波，探测水下鱼群和障碍物',
    (i) => {
      if (i === 1)
        return (
          panel(88, 80, 187, 39, 'slate') +
          brace(88, 68, 275, '约 1 m', edge, -20) +
          [40, 50, 60, 70].map((x) => l(x, 67, x, 133, blue, 2.3)).join('') +
          arrow(24, 97, 77, 97, blue) +
          t(182, 105, '障碍物', white, 15) +
          label(178, 156, '障碍物约为 1000 个波长', teal) +
          note('入射波示意，波长远小于障碍物尺寸', i, 192)
        )
      if (i === 2)
        return (
          r(29, 92, 302, 70, ice) +
          l(29, 92, 331, 92, blue, 2) +
          compressionStrip(107, 49, 205, 4, teal) +
          compressionStrip(107, 125, 205, 1, blue) +
          label(66, 54, '空气', teal) +
          label(66, 131, '水', blue) +
          label(201, 26, '短波长', teal) +
          label(201, 156, '长波长', blue) +
          note('同一频率的声音，波长随波速改变', i, 192)
        )
      return (
        r(14, 72, 332, 93, ice) +
        l(14, 72, 346, 72, sea, 2) +
        echoBoat(98, 68) +
        rep(3, (j) => arc(98, 81, 13 + j * 13, 48, 132, blue, 2.2)) +
        rep(3, (j) =>
          g(
            88 + j * 36,
            144 - (j % 2) * 13,
            area(
              [
                [-9, 0],
                [-16, -6],
                [-16, 6],
              ],
              teal
            ) +
              ellipse(0, 0, 11, 5.4, mint, edge, 1.4) +
              dot(5, -1, 1.5, ink)
          )
        ) +
        label(243, 54, '1.5 MHz', edge, 16) +
        label(252, 115, '1500 m/s', blue, 16) +
        note('比较声波在水中和空气中的传播', i, 192)
      )
    },
    [
      [
        '先换算单位',
        String.raw`$1.5\ \mathrm{MHz}=1.5\times10^6\ \mathrm{Hz}$。水中波长为 $1500/(1.5\times10^6)=10^{-3}\ \mathrm m$，仅 1 毫米，遇到米级障碍物时衍射不明显。`,
      ],
      [
        '过介质分界面',
        '声波传入空气后，频率仍由声源决定，声速减小，故波长变短。若目标与探测器有沿连线方向的相对运动，回声频率也会发生变化。',
      ],
    ],
    205
  )
  examFigure(
    'P2023-浙江（1月）-6',
    '耳膜接收到的噪声信号随时间变化的图线',
    (i) => {
      const { axes, trace, X, lineAt, mark } = chart({
        x: 49,
        w: 225,
        y: 102,
        h: 92,
        hi: 12.5,
        vLabel: 'y',
        hLabel: 't/ms',
        yt: [
          [-1, '−A'],
          [1, 'A'],
        ],
        xt: [0, 5, 10],
        below: true,
      })
      return (
        axes +
        trace((q) => sin((pi * q) / 5), 0, 12.5, blue) +
        (i === 2
          ? trace((q) => -sin((pi * q) / 5), 0, 12.5, brick, 2.5, 125, '6 4') +
            l(X(0), 102, X(12.5), 102, teal, 3.2) +
            label(127, 27, '蓝色为噪声', blue) +
            label(265, 27, '红色为抵消声', brick)
          : i === 1
            ? brace(X(0), 41, X(10), '10 ms', teal, -16) + mark(0, 0, brick, 4) + mark(10, 0, brick, 4)
            : lineAt(0, 1, 2.5, 1) +
              lineAt(0, -1, 7.5, -1) +
              arc(314, 42, 20, 180, 360, ink, 4) +
              panel(292, 39, 9, 20, 'iris') +
              panel(327, 39, 9, 20, 'iris') +
              label(171, 26, '耳膜上的噪声振动', blue)) +
        note(
          [
            '时间单位为毫秒，振幅记为 A',
            '连续两次向正方向过零点，读一个周期',
            '同频、等幅、反相时，合位移始终为零',
          ][i],
          i,
          194
        )
      )
    },
    [
      [
        '读出频率',
        String.raw`相邻两次同向过零的时间差为 $10\ \mathrm{ms}=0.010\ \mathrm s$。因此频率 $f=100\ \mathrm{Hz}$，声波在空气中的波长为 $340/100=3.4\ \mathrm m$。`,
      ],
      [
        '对准耳膜处的相位',
        String.raw`要让噪声在耳膜上尽量被抵消，两列波到达耳膜时需有相同的频率和振幅，且相位相差 $\pi$ 的奇数倍，正、负位移随时相消。`,
      ],
    ],
    207
  )
  examFigure(
    'P2023-浙江（6月）-11',
    '声波从 T 处分入两个支管，在 O 处重新汇合',
    (i) => {
      if (i === 2) {
        const row = (y, reverse) =>
          r(67, y - 11, 144, 22, blue) +
          arrow(211, y, reverse ? 163 : 259, y, brick, 3, 10) +
          brace(67, y + 19, reverse ? 163 : 259, reverse ? '合振幅 2 份' : '合振幅 4 份', teal, 20) +
          label(35, y + 4, reverse ? '反相' : '同相', edge) +
          t(105, y + 5, '3 份', white, 13) +
          label(277, y - 13, '1 份', brick)
        return row(41, false) + row(123, true) + note('声强之比 4 ∶ 1，合振幅之比 2 ∶ 1', i, 195)
      }
      const u = 244 + 45 * i
      const route = 'M122 60H' + u + ' a32 32 0 0 1 0 64H122 a32 32 0 0 1 0 -64Z'
      return (
        p(route, edge, 14) +
        p(route, ice, 10) +
        l(183, 34, 183, 60, edge, 13) +
        l(183, 124, 183, 154, edge, 13) +
        l(183, 33, 183, 63, ice, 9) +
        l(183, 121, 183, 155, ice, 9) +
        label(183, 23, 'T') +
        label(183, 174, 'O') +
        label(45, 96, 'B 管', blue) +
        label(u + 7, 96, 'A 管', teal) +
        (i
          ? l(244, 40, 244, 143, gray, 1.25, '5 4') +
            [40, 146].map((y) => arrow(244, y, 289, y, brick) + label(300, y + 4, 'd', brick)).join('') +
            label(175, 98, 'd = 15 cm', brick)
          : arrow(164, 60, 121, 60, blue) +
            arrow(201, 60, 241, 60, teal) +
            label(178, 99, '两支管等长', edge)) +
        note(i ? 'A 管右移 d，上、下两段各增加 d' : '同一声源分成两路，等长时声强为 400 个单位', i, 195)
      )
    },
    [
      [
        '计算声程差',
        String.raw`将弯管 A 向右拉 $d$，两段直管各增加 $d$。第一次出现最弱声时，$2d=\lambda/2$，所以 $\lambda=4d=60\ \mathrm{cm}$。`,
      ],
      [
        '把强度比开方',
        '强度与合振幅的平方成正比。强度比 $400:100$ 对应合振幅比 $2:1$。设两振幅 $a>b$，则 $(a+b)/(a-b)=2$，解得 $a:b=3:1$。',
      ],
    ],
    208
  )

  examFigure(
    'P2023-湖南-3',
    '同相起振的 A、B、C 三个波源及接收点 D，右图为各波源的振动图像',
    (i) => {
      const triangle = (x, y, u, paths = false) => {
        const a = x - 4 * u,
          b = x + 4 * u,
          z = y - 3 * u
        return (
          l(a, y, b, y, edge) +
          l(x, y, x, z, teal, 2.4) +
          poly(
            [
              [x - 9, y],
              [x - 9, y - 9],
              [x, y - 9],
            ],
            gray,
            1.2
          ) +
          (paths
            ? poly(
                [
                  [a, y],
                  [x, z],
                  [b, y],
                ],
                blue
              ) +
              label((a + x) / 2 - 10, (y + z) / 2 - 4, '5 m', blue) +
              label((x + b) / 2 + 10, (y + z) / 2 - 4, '5 m', blue)
            : '') +
          [a, x, b].map((q, k) => pin(q, y, k === 1 ? teal : blue, 5) + label(q, y + 22, 'ACB'[k])).join('') +
          pin(x, z, brick, 5) +
          label(x, z - 10, 'D', brick) +
          label(x + 21, (y + z) / 2 + (paths ? 8 : -5), '3 m', teal) +
          [x - 2 * u, x + 2 * u].map((q) => label(q, y - 8, '4 m', edge)).join('')
        )
      }
      if (i === 3)
        return (
          label(180, 25, 't = 6 s 时，各列波在 D 点的位移', ink) +
          dash(20, 101, 226, 101, gray) +
          [
            ['A', 2],
            ['B', 2],
            ['C', -2],
          ]
            .map(([q, v], j) => {
              const x = 48 + j * 74
              return (
                arrow(x, 101, x, 101 - 21 * v, v > 0 ? blue : brick, 3.5, 10) +
                label(x, 103 - 28 * v, (v > 0 ? '+2' : '−2') + ' cm', v > 0 ? blue : brick) +
                label(x, 178, q, ink)
              )
            })
            .join('') +
          split(240, 47, 123) +
          dash(252, 101, 338, 101, teal) +
          arrow(295, 101, 295, 59, teal, 4, 10) +
          label(295, 47, '+2 cm', teal) +
          label(295, 177, '合位移', teal) +
          note('比较 1 s 和 3 s 的波源位移，再带符号相加', i, 202)
        )
      if (i === 1)
        return (
          triangle(115, 142, 23, true) +
          label(276, 42, '波速 1 m/s', teal) +
          label(285, 86, 'C 先到', teal) +
          label(285, 108, '3 s', teal, 17) +
          label(286, 142, 'A、B 后到', blue) +
          label(285, 166, '5 s', blue, 17) +
          note('先用传播距离筛出已经到达的波', i, 202)
        )
      const { axes, trace, X, Y, lineAt, mark } = chart({
        x: i ? 55 : 208,
        y: 100,
        w: i ? 226 : 85,
        h: i ? 101 : 84,
        hi: 4,
        top: 2,
        bottom: -2,
        xt: i ? [0, 1, 1.5, 2, 3, 4] : [0, 2, 4],
        yt: [-2, 2],
        vLabel: 'y/cm',
        hLabel: 't/s',
        below: true,
      })
      return (
        axes +
        trace((q) => 2 * sin((pi * q) / 2), 0, 4, teal) +
        (i
          ? lineAt(1.5, 0, 1.5, sqrt(2)) +
            mark(1.5, sqrt(2), brick, 5) +
            arrow(X(1.22), Y(1.9), X(1.81), Y(0.59), brick, 2.5) +
            label(214, 25, '4.5 s − 3 s = 1.5 s', brick, 15) +
            label(211, 78, '斜率为负', brick)
          : triangle(84, 128, 15.5) + label(91, 37, '波长 4 m', edge)) +
        note(i ? 'D 点此时还在平衡位置上方，正向下运动' : '左图为俯视图，振动方向垂直于该平面', i, 202)
      )
    },
    [
      [
        '比较到达时刻',
        String.raw`波源振动周期为 $4\ \mathrm s$，波速 $v=\lambda/T=1\ \mathrm{m/s}$。由直角三角形得 $AD=BD=5\ \mathrm m$，比 $CD$ 多 $2\ \mathrm m$，故晚到 $2\ \mathrm s$。`,
      ],
      [
        '把时间退回去',
        String.raw`在 $4.5\ \mathrm s$，仅 C 的波已传到 D。查波源 C 在 $1.5\ \mathrm s$ 处的图线，此时位移为正，斜率为负，所以 D 沿 $y$ 轴负方向运动。`,
      ],
      [
        '核验三波叠加',
        String.raw`到 $6\ \mathrm s$，A、B 的波恰好传来各自第 $1\ \mathrm s$ 的波峰，C 传来第 $3\ \mathrm s$ 的波谷。位移相加为 $2+2-2=2\ \mathrm{cm}$。`,
      ],
    ],
    215
  )
  function bowShip(x, y) {
    return g(
      x,
      y,
      panel(-64, -64, 43, 29, 'slate') +
        panel(-71, -61, 57, 9, 'sand') +
        r(-60, -47, 31, 7, ice) +
        l(-48, -79, -48, -65, ink, 3) +
        l(-55, -76, -41, -76, ink, 2.5) +
        rep(4, (j) => panel(-10 + 23 * j, -48, 23, 14, ['ochre', 'jade', 'clay', 'azure'][j])) +
        area(
          [
            [-86, -34],
            [106, -34],
            [89, 5],
            [76, 22],
            [-65, 22],
          ],
          ink
        ) +
        area(
          [
            [-81, -31],
            [101, -31],
            [89, -3],
            [-72, -3],
          ],
          blue
        ) +
        area(
          [
            [-72, 1],
            [87, 1],
            [74, 18],
            [-65, 18],
          ],
          brick
        ) +
        rep(4, (j) => r(-61 + 14 * j, -22, 7, 7, ice)) +
        ellipse(91, 15, 23, 9, brick, ink, 2) +
        r(67, 8, 24, 10, brick) +
        r(97, 10, 9, 3, peach)
    )
  }
  examFigure(
    'P2023-辽宁-8',
    '船首和水下球鼻艏在设计航速下各激起一列波',
    (i) => {
      if (i === 2) {
        const film =
          r(15, 81, 154, 34, ice) +
          l(15, 81, 169, 81, teal, 2) +
          l(15, 115, 169, 115, teal, 2) +
          arrow(26, 39, 65, 81, ink) +
          arrow(65, 81, 104, 39, blue) +
          arrow(65, 81, 82, 115, teal) +
          arrow(82, 115, 99, 81, teal) +
          arrow(99, 81, 138, 39, blue) +
          label(133, 103, '薄膜', edge) +
          label(87, 156, '两束反射光', blue)
        const fork =
          l(239, 47, 239, 98, edge, 7) +
          l(275, 47, 275, 98, edge, 7) +
          arc(257, 98, 18, 0, 180, edge, 7) +
          l(257, 116, 257, 138, edge, 7) +
          rep(
            3,
            (j) =>
              arc(239, 64, 13 + 13 * j, 115, 245, teal, 1.8) + arc(275, 64, 13 + 13 * j, -65, 65, blue, 1.8)
          ) +
          label(258, 156, '音叉两臂发声', edge)
        return film + split(180, 20, 148) + fork + note('两列波在同一位置叠加，可加强或减弱', i, 190)
      }
      if (i === 1)
        return (
          [46, 102, 151]
            .map(
              (y, j) =>
                dash(108, y, 331, y, gray) +
                bandWave(108, 331, y, [22, 17, 5][j], 2, j === 1 ? pi : 0, [blue, brick, teal][j], 2.5) +
                label(55, y + 4, ['船首波', '球鼻艏波', '合成波'][j], [blue, brick, teal][j])
            )
            .join('') +
          l(136, 19, 136, 166, edge, 1.15, '4 5') +
          note('同一位置的波峰与波谷叠加，起伏减小', i, 190)
        )
      return (
        r(13, 102, 334, 71, ice) +
        l(13, 102, 347, 102, sea, 1.6) +
        bowShip(110, 102) +
        bandWave(202, 344, 102, 23, 1.35, 0, blue) +
        bandWave(202, 344, 102, 18, 1.35, pi, brick, 2.1, '6 4') +
        vec(149, 45, 237, 45, '航行方向', 193, 31, teal) +
        l(205, 119, 241, 146, brick, 1.7) +
        label(268, 157, '球鼻艏', brick) +
        label(288, 64, '船首波', blue) +
        note('比较设计航速下两处激起的波形', i, 190)
      )
    },
    [
      [
        '把波形上下对齐',
        '船首波峰附近恰好是另一列波的波谷。两列波在这里的位移方向相反，叠加后水面起伏变小，有助于减小兴波阻力。',
      ],
      [
        '寻找相同机制',
        '肥皂膜前、后表面的反射光互相干涉，呈现彩色条纹。音叉两臂发出的声波也会干涉，在不同位置听到的声音强弱不同。筷子看似弯折是折射，汽笛音调改变是多普勒效应。',
      ],
    ],
    203
  )
  examFigure(
    'P2024-江西-6',
    '超声探头先接收到机翼表面的回波，随后接收到内部缺陷的回波',
    (i) => {
      const material =
        r(97, 32, 238, 115, ice) +
        l(97, 32, 97, 147, ink, 2.6) +
        panel(37, 65, 60, 48, 'slate') +
        panel(257, 60, 11, 57, 'sand') +
        label(67, 55, '探头', edge) +
        label(262, 47, '缺陷', ink) +
        arrow(97, 73, 256, 73, blue) +
        arrow(256, 104, 97, 104, brick) +
        brace(97, 133, 257, 'd', ink, 23) +
        label(177, 57, '去', blue) +
        label(177, 122, '回', brick)
      if (i === 2)
        return (
          material +
          label(182, 22, 'v = 6300 m/s', edge) +
          label(290, 159, '2d = 9.45 mm', teal) +
          note('额外路程为深度的两倍', i, 191)
        )
      if (i === 1) {
        const { axes, trace, mark, lineAt } = chart({
          x: 43,
          w: 240,
          y: 103,
          h: 96,
          lo: 1.4,
          hi: 1.8,
          xt: [1.4, 1.5, 1.6, 1.7, 1.8],
          below: true,
          hLabel: 't/μs',
          vLabel: 'y',
        })
        return (
          axes +
          trace((t) => sin(10 * pi * t), 1.4, 1.8, blue) +
          trace((t) => -sin(10 * pi * t), 1.5, 1.8, brick, 2.4, 125, '5 4') +
          lineAt(1.55, -1, 1.55, 1) +
          mark(1.55, 1, brick) +
          mark(1.55, -1, blue) +
          label(122, 26, '表面回波', blue) +
          label(250, 26, '缺陷回波', brick) +
          note('时差为 7.5 个周期，第二个回波与第一个反相', i, 191)
        )
      }
      function echo(y, start, name, color) {
        const { axes, trace } = chart({
          x: 107,
          w: 163,
          y,
          h: 42,
          lo: start,
          hi: start + 0.3,
          xt: [start, start + 0.2],
          below: true,
          vLabel: '',
          hLabel: 't/μs',
        })
        return (
          axes +
          trace((t) => sin((t - start) * 10 * pi), start, start + 0.3, color) +
          label(55, y + 4, name, color)
        )
      }
      return (
        echo(47, 0, '表面', blue) + echo(128, 1.5, '缺陷', brick) + note('两个回波的时间轴起点不同', i, 191)
      )
    },
    [
      [
        '对齐时间轴',
        String.raw`两次同向过零间隔 $0.20\ \mu\mathrm s$。后一个回波晚到 $1.5\ \mu\mathrm s$，是 $7.5$ 个周期，且起振方向相同，故重叠时振动减弱。`,
      ],
      [
        '分清往返路程',
        String.raw`到缺陷再返回，超声波多传播 $2d$。由 $2d=v\Delta t=6300\times1.5\times10^{-6}\ \mathrm m$，得 $d=4.725\ \mathrm{mm}$。`,
      ],
    ],
    204
  )

  examFigure(
    'P2024-浙江（1月）-15',
    '波源 P 恰在波峰，进入另一种介质的波峰线经过 R、S 两点',
    (i) => {
      const x = 128,
        u = 24,
        y = 129,
        b = y - 4 * u,
        r0 = x + 3 * u,
        h = y + u * sqrt(2)
      const crest = curve(
        (q) => {
          const left = 5 - 4 / sqrt(1 - q * q)
          return [x + u * ((4 * q) / sqrt(1 - q * q) + 2 * q * left), y + u * sqrt(2 - 4 * q * q) * left]
        },
        -0.6,
        0.6,
        teal,
        2.7
      )
      const axes =
        r(17, y, 324, 63, ice) +
        arrow(16, y, 326, y, ink, 1.8, 7) +
        arrow(x, 182, x, 12, ink, 1.8, 7) +
        label(336, y + 4, 'x') +
        label(109, 21, 'y') +
        label(37, 43, 'Ⅰ · v', edge) +
        label(48, 182, 'Ⅱ · √2v', blue)
      const points =
        pin(x, b, brick, 4.5) +
        label(172, b + 3, 'P (0, 4λ)', brick) +
        label(x - 13, y - 6, 'O') +
        pin(x, h, teal, 4) +
        label(x + 3, h + 19, 'S', teal) +
        pin(r0, y, teal, 4.5) +
        label(r0 + 11, y - 6, 'R', teal)
      const ray =
        arrow(x, b, r0, y, blue) +
        pointer(r0, y, 76, 32.03, blue) +
        dash(r0, y, r0, 185, edge) +
        arc(r0, y, 27, 32.03, 90, brick, 2) +
        label(221, 169, 'α', brick, 16)
      return (
        axes +
        crest +
        (i === 1
          ? arrow(x, b, x, y, blue, 3) +
            arrow(x, y, x, h, teal, 3) +
            dim(89, b, 89, y, gray) +
            label(68, 88, '4λ', blue) +
            label(265, 69, '过界频率不变', edge) +
            label(264, 97, 'λ₂ = √2 λ', teal, 17) +
            label(290, 168, 'OS = λ₂', teal, 16)
          : ray +
            (i
              ? poly(
                  [
                    [x, b],
                    [x, y],
                    [r0, y],
                  ],
                  teal,
                  2.7
                ) +
                label(x - 23, 85, '4λ', teal, 15) +
                label(x + 36, 120, '3λ', teal, 15) +
                label(186, 75, '5λ', blue, 15) +
                label(269, 57, '入射角 θ', edge) +
                label(270, 85, 'sin θ = 3/5', blue, 15) +
                arc(x, b, 34, 53.13, 90, blue, 2) +
                label(x + 14, b + 50, 'θ', blue)
              : pin(x + 1.5 * u, y, edge) +
                label(x + 1.5 * u, y - 9, 'M') +
                label(224, 83, '法线', edge) +
                dash(r0, 61, r0, y, edge))) +
        points +
        note(
          ['介质 Ⅱ 中仅有一条波峰线', '波峰沿法线进入下方后恰好前进一个波长', '折射角和入射角都从法线量起'][
            i
          ],
          i,
          212
        )
      )
    },
    [
      [
        '沿法线数波长',
        String.raw`过界时频率仍为 $v/\lambda$，下方波长为 $\sqrt2\lambda$。当前 P 在波峰，O 距 P 四个波长，也正逢波峰。下方唯一的波峰比它早到一个周期，故 $y_S=-\sqrt2\lambda$。`,
      ],
      [
        '补直角三角形',
        String.raw`到 R 的波峰也比到 O 的早出发一个周期，故 $PR=5\lambda$，由勾股定理得 $OR=3\lambda$。用 $\sin\alpha/\sin\theta=v_2/v_1$，得 $\sin\alpha=3\sqrt2/5$。`,
      ],
    ],
    225
  )
  examFigure(
    'P2024-浙江（6月）-11',
    '两列简谐波同时发出，接收点 M 的位移随时间先后出现两段振幅',
    (i) => {
      if (i === 2) {
        const { axes, trace, mark, lineAt } = chart({
          x: 48,
          w: 235,
          y: 94,
          h: 112,
          lo: 7,
          hi: 9,
          top: 3,
          bottom: -3,
          xt: [7, 7.5, 8, 8.5, 9],
          yt: [-3, -1, 2],
          below: true,
          hLabel: 't/s',
          vLabel: 'x/cm',
        })
        return (
          axes +
          lineAt(7.5, -3, 7.5, 2) +
          [
            [-3, blue, '5 4'],
            [2, brick, '5 4'],
            [-1, teal, 'none'],
          ]
            .map(
              ([h, c, d]) => trace((t) => h * sin(pi * (t - 7)), 7, 9, c, 2.5, 120, d) + mark(7.5, h, c, 4)
            )
            .join('') +
          label(104, 22, '先到', blue) +
          label(184, 22, '后到', brick) +
          label(269, 22, '合振动', teal) +
          note('7.5 s 时，−3 cm 加上 2 cm 得到 −1 cm', i, 193)
        )
      }
      const { axes, X, trace, lineAt, mark } = chart({
        x: 40,
        w: 245,
        y: 99,
        h: 106,
        hi: 9,
        top: 3,
        bottom: -3,
        xt: [0, 4, 5, 6, 7, 8, 9],
        yt: [-3, 1, 3],
        hLabel: 't/s',
        vLabel: 'x/cm',
        below: true,
      })
      return (
        axes +
        l(X(0), 99, X(4), 99, teal, 2.8) +
        trace((t) => 3 * sin(pi * t), 4, 7, blue) +
        trace((t) => sin(pi * t), 7, 9, teal, 2.8) +
        lineAt(0, 3, 4.5, 3) +
        lineAt(0, 1, 8.5, 1) +
        (i
          ? brace(X(4), 35, X(7), '3 s', brick, -12) +
            mark(4, 0, brick, 4) +
            mark(7, 0, brick, 4) +
            arrow(X(4), 99, X(4.17), 69, brick) +
            arrow(X(6.87), 75, X(7), 99, brick) +
            label(88, 131, '先向上起振', blue)
          : label(176, 22, '两路相差 6 m', edge)) +
        note(i ? '4 s 开始振动，7 s 振幅变小' : '图中显示的是 M 点的合振动', i, 193)
      )
    },
    [
      [
        '找出两个时刻',
        String.raw`第一列波在 $4\ \mathrm s$ 到达，使 M 沿正方向起振。第二列晚到 $3\ \mathrm s$，故 $v=6/3=2\ \mathrm{m/s}$。从第一段读出 $T=2\ \mathrm s$，得 $\lambda=4\ \mathrm m$。`,
      ],
      [
        '分解合振动',
        String.raw`在 $7\ \mathrm s$ 过零时第一列使 M 往负方向运动。叠加后仍向负方向运动，振幅却从 $3\ \mathrm{cm}$ 降至 $1\ \mathrm{cm}$。后到的波沿正方向起振，振幅为 $2\ \mathrm{cm}$。`,
      ],
    ],
    206
  )
  function radarRoad(x, y, depart = false, answer = false) {
    return g(
      x,
      y,
      rail(0, 6, 304, 9) +
        panel(12, -41, 13, 47, 'slate') +
        panel(5, -56, 32, 20, 'jade') +
        r(32, -52, 5, 12, ice) +
        auto(235, 6, 'azure', 1.04) +
        (depart ? arrow(196, -51, 269, -51, blue) : arrow(269, -51, 196, -51, teal)) +
        rep(answer ? 3 : 4, (k) => arc(37, -46, 18 + 20 * k, -12, 31, blue, 1.65)) +
        (answer
          ? rep(depart ? 3 : 6, (k) => arc(193, -23, 24 + k * (depart ? 32 : 13), 171, 196, brick, 1.65)) +
            label(112, -52, depart ? '回波频率较低' : '回波频率较高', brick)
          : '')
    )
  }
  examFigure(
    'P2025-广东-1',
    '路旁测速装置向行驶中的汽车发出信号',
    (i) => {
      if (i === 1) {
        const { axes, trace, mark, X, lineAt } = chart({
          x: 57,
          w: 216,
          y: 88,
          h: 107,
          hi: 2.3,
          top: 1,
          bottom: 0,
          hLabel: '频率',
          vLabel: '振幅',
        })
        const response = (u) => 0.135 / sqrt((1 - u * u) ** 2 + 0.135 ** 2 * u * u)
        return (
          axes +
          trace(response, 0, 2.3, blue, 2.6) +
          lineAt(1, 0, 1, 1) +
          mark(1, 1, brick, 4.5) +
          label(X(1), 163, '固有频率', brick) +
          label(241, 54, '弱阻尼示意', edge) +
          note('驱动力频率接近固有频率时，振幅显著增大', i, 192)
        )
      }
      if (i === 2)
        return (
          radarRoad(27, 83, false, true) +
          radarRoad(27, 166, true, true) +
          note('比较发射频率和回波频率可测车速', i, 192)
        )
      return (
        radarRoad(27, 130) +
        label(98, 36, '测速装置', edge) +
        label(263, 58, '车辆靠近', teal) +
        l(60, 42, 47, 74, gray, 1.65) +
        note('观察汽车运动对接收信号的影响', i, 192)
      )
    },
    [
      [
        '先辨认共振条件',
        '固有频率由系统本身决定。阻尼较小时，驱动力频率接近固有频率，受迫振动的振幅显著增大。仅增大驱动力，无法保证发生共振。',
      ],
      [
        '比较靠近和远离',
        '车辆靠近测速仪时，回波频率高于发射频率，远离时则低于发射频率。沿行车方向测量，利用这种多普勒频移可推算车速。',
      ],
    ],
    205
  )

  examFigure(
    'P2025-广西-13',
    '同一时刻两种纯音各自在介质中的位移分布，均沿 x 轴正方向传播',
    (i) => {
      const { axes, X, trace, mark, lineAt } = chart({
        x: 44,
        w: 239,
        y: 100,
        h: i === 2 ? 113 : 100,
        hi: 2,
        top: i === 2 ? 2 : 1,
        bottom: i === 2 ? -2 : -1,
        hLabel: 'x/m',
        vLabel: 'y/μm',
        xt: [0, 0.5, 1, 1.5, 2],
        yt: i === 2 ? [-2, 2] : [-1, 1],
        below: true,
      })
      if (i === 2)
        return (
          axes +
          trace((q) => cos(4 * pi * q) + cos(2 * pi * q)) +
          brace(X(0), 31, X(1), '1 m', teal, -12) +
          [0, 1, 2].map((q) => mark(q, 2, brick, 4)).join('') +
          label(249, 25, '合成波形', teal) +
          note('整个图样沿传播方向前进 1 m 后重现', i, 201)
        )
      if (i === 1) {
        const { axes, trace, mark, lineAt, X } = chart({
          x: 47,
          w: 244,
          y: 98,
          h: 100,
          hi: 0.5,
          hLabel: 'x/m',
          vLabel: 'y/μm',
          xt: [0, 0.125, 0.25, 0.375, 0.5],
          yt: [-1, 1],
          below: true,
        })
        return (
          axes +
          trace((q) => cos(4 * pi * q), 0, 0.5, blue) +
          trace((q) => cos(2 * pi * q), 0, 0.5, brick, 2.4, 100, '5 4') +
          lineAt(0.375, 1, 0.375, -1) +
          mark(0.375, 0, blue, 4) +
          mark(0.375, -1 / sqrt(2), brick, 4) +
          label(X(0.375), 29, '0.375 m', edge) +
          label(227, 82, '0', blue) +
          dash(X(0.375), 133, 265, 119, edge) +
          label(294, 122, '−√2/2', brick) +
          note('先固定横坐标，再把两个纵坐标相加', i, 201)
        )
      }
      return (
        axes +
        trace((q) => cos(4 * pi * q), 0, 2, blue, 2.3, 200) +
        trace((q) => cos(2 * pi * q), 0, 2, brick, 2.4, 140, '5 4') +
        label(125, 27, '纯音甲', blue) +
        label(230, 27, '纯音乙', brick) +
        note('两个波形共用横轴，每列波的振幅都为 1 μm', i, 201)
      )
    },
    [
      [
        '局部放大读位移',
        String.raw`相邻波峰间距分别是 $0.5\ \mathrm m$ 和 $1\ \mathrm m$。原点有两个波峰，合位移 $2\ \mu\mathrm m$。在 $0.375\ \mathrm m$ 处，分别走了 $3/4$ 和 $3/8$ 个波长，位移之和为 $0+\cos(3\pi/4)=-\sqrt2/2$，单位为微米。`,
      ],
      [
        '找最小重复间距',
        String.raw`要两列波同时回到原来的状态，较短的一列要前进两个波长，较长的一列只需一个波长。共同前进 $1\ \mathrm m$ 用时 $T=1/340\ \mathrm s$，就是合成波的周期。`,
      ],
    ],
    214
  )
  examFigure(
    'P2025-浙江（1月）-12',
    '两个波源分处不同介质，横坐标 6 米处为分界面',
    (i) => {
      const X = (q) => 30 + 23.5 * q
      function row(y, ticks) {
        return (
          r(30, y - 15, 141, 30, ice) +
          r(171, y - 15, 141, 30, fog) +
          l(171, y - 25, 171, y + 22, gray, 1.5, '3 3') +
          arrow(25, y, 324, y, ink, 1.7, 7) +
          label(340, y + 5, 'x') +
          ticks
            .map(
              (q) =>
                pin(X(q), y, q === 8.4 ? brick : q >= 6 ? teal : blue, 4) +
                label(X(q), y + 35, String(q), ink, 13)
            )
            .join('') +
          label(29, y - 23, 'S₁', blue) +
          label(314, y - 23, 'S₂', teal)
        )
      }
      if (i === 3)
        return (
          row(108, [0.2, 3, 5.8, 12]) +
          rep(15, (j) => pin(X(0.2 + 0.4 * j), 108, brick, 3.6)) +
          brace(X(0), 60, X(6), '左侧共 15 个加强点', brick, -20) +
          label(219, 73, '边界 x = 6 m', edge) +
          label(182, 170, '相邻加强点间距 0.4 m', teal) +
          note('从 x = 3 m 向两侧各数 7 个，都在开区间内', i, 205)
        )
      if (i === 2)
        return (
          row(122, [0, 6, 8.4, 12]) +
          arrow(30, 71, 171, 71, blue, 3) +
          arrow(171, 71, X(8.4), 71, teal, 3) +
          arrow(312, 71, X(8.4), 71, brick, 3) +
          dash(X(8.4), 70, X(8.4), 120, brick) +
          label(98, 52, '0.15 s', blue) +
          label(192, 52, '0.04 s', teal) +
          label(275, 52, '0.06 s', brick) +
          label(176, 25, 'S₁ 的波要跨过分界面', edge) +
          note('两路用时相差 0.13 s，等于 6.5 个周期', i, 205)
        )
      if (i === 1)
        return (
          row(76, [0, 4, 6, 12]) +
          arrow(30, 76, X(4), 76, blue, 3) +
          arrow(312, 76, X(6), 76, teal, 3) +
          label(102, 45, '40 m/s', blue) +
          label(224, 45, '60 m/s', teal) +
          bandWave(30, 171, 148, 13, 7.5, 0, blue, 1.9) +
          bandWave(171, 312, 148, 13, 5, pi, teal, 1.9) +
          label(96, 181, 'λ₁ = 0.8 m', blue) +
          label(240, 181, 'λ₂ = 1.2 m', teal) +
          note('两种介质中波速不同，振动周期相同', i, 205)
        )
      const { axes, trace } = chart({
        x: 53,
        y: 138,
        w: 197,
        h: 48,
        hi: 4,
        top: 5,
        bottom: -5,
        yt: [-5, 5],
        xt: [0, 1, 2, 3, 4],
        below: true,
        hLabel: 't/(10⁻² s)',
        vLabel: '',
      })
      return (
        row(47, [0, 4, 6, 8.4, 12]) +
        axes +
        trace((q) => 5 * sin(pi * q)) +
        label(329, 106, 'y/cm', edge) +
        note('t = 0.1 s 时，x = 4 m 和 6 m 处刚开始振动', i, 205)
      )
    },
    [
      [
        '由波前求速度',
        String.raw`波前在 $0.1\ \mathrm s$ 内分别走了 $4\ \mathrm m$ 和 $6\ \mathrm m$。得 $v_1=40\ \mathrm{m/s}$、$v_2=60\ \mathrm{m/s}$。由振动图像读出 $T=0.02\ \mathrm s$，用 $\lambda=vT$ 算两侧的波长。`,
      ],
      [
        '分段求传播时间',
        String.raw`左边传到 $8.4\ \mathrm m$ 处需 $6/40+2.4/60=0.19\ \mathrm s$，右边只需 $3.6/60=0.06\ \mathrm s$。起振相同，时间差是半周期的奇数倍，故振动减弱。`,
      ],
      [
        '数左侧加强点',
        String.raw`右边的波到达分界面恰用 $5T$，可把界面看成与左源同相的波源。中点处加强，每移 $0.4\ \mathrm m$，两路的路程差改变一个波长。由 $x=3+0.4n$ 和 $0<x<6$，得 $-7\le n\le7$。`,
      ],
    ],
    218
  )
  examFigure(
    'P2025-湖南-7',
    'A、B 两个同相波源分别沿 AC、BC 向 C 点传播等幅横波',
    (i) => {
      if (i) {
        const { axes, trace, lineAt, mark } = chart({
          x: 44,
          w: 241,
          y: 101,
          h: 95,
          lo: 0.2,
          hi: 0.8,
          hLabel: 't/s',
          vLabel: '位移',
          xt: [0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8],
          below: true,
        })
        const fn = (t) => sin(5 * pi * (t - 0.3))
        return (
          axes +
          trace(fn, 0.3, i === 1 ? 0.5 : 0.8, blue) +
          (i === 1
            ? lineAt(0.4, 0, 0.4, 1) +
              mark(0.4, 1, brick, 4.5) +
              label(175, 27, '0.4 s 时达到最大位移', blue) +
              label(210, 138, '速度为零', teal)
            : trace((t) => -fn(t), 0.5, 0.8, brick, 2.4, 95, '5 4') +
              trace((t) => 0, 0.5, 0.8, teal, 3.2) +
              mark(0.6, 0, teal, 5) +
              label(97, 28, 'A 单独', blue) +
              label(183, 28, 'B 单独', brick) +
              label(273, 28, '合振动', teal)) +
          note(i === 1 ? '取起振方向为正，0.3 s 时 A 的波先到' : '0.5 s 后，两列波的位移始终等大反向', i, 194)
        )
      }
      return (
        arrow(28, 146, 233, 146, ink, 1.8, 7) +
        arrow(47, 165, 47, 18, ink, 1.8, 7) +
        label(247, 150, 'x/m') +
        label(26, 19, 'y/m') +
        arrow(47, 146, 47, 44, blue, 2.5) +
        arrow(183, 146, 47, 44, brick, 2.5) +
        pin(47, 146, blue, 5) +
        pin(183, 146, brick, 5) +
        pin(47, 44, teal, 5) +
        label(31, 163, 'A') +
        label(183, 166, '4') +
        label(190, 136, 'B') +
        label(27, 50, '3') +
        label(68, 42, 'C') +
        label(263, 49, 'f = 2.5 Hz', edge, 16) +
        label(263, 85, 'v = 10 m/s', edge, 16) +
        note('两波源同时从平衡位置向同一方向起振', i, 194)
      )
    },
    [
      [
        '第一列先到',
        String.raw`由 $AC=3\ \mathrm m$、$BC=5\ \mathrm m$ 得到达时刻 $0.3\ \mathrm s$、$0.5\ \mathrm s$。到 $0.4\ \mathrm s$，C 恰振动 $T/4$，位移最大，速度为零，加速度大小最大。`,
      ],
      [
        '两列都到达后',
        String.raw`波长 $\lambda=v/f=4\ \mathrm m$。两路相差 $2\ \mathrm m$，恰为半波长。两波等幅且持续反相，故从 $0.5\ \mathrm s$ 起振动抵消，$0.6\ \mathrm s$ 时速度为零。`,
      ],
    ],
    207
  )
  function crestNet(i) {
    // Two circular wave families. The branch through unlike crossings has constant path difference.
    const waves = rep(4, (j) => {
      const R = 184 + 33 * j,
        d = j % 2 ? '6 5' : 'none',
        a = Math.max(30, 175 - sqrt(R * R - 151 * 151))
      const other = (u) => sqrt(R * R - (u - 175) ** 2) - 121
      return (
        curve((u) => [other(u), u], a, 191, blue, 1.85, 90, d) +
        curve((u) => [u, other(u)], a, 191, teal, 1.85, 90, d)
      )
    })
    const equal = (r) => 27 + sqrt((r * r) / 2 - 148 * 148),
      Q = equal(217),
      P = equal(250)
    if (i === 1)
      return (
        waves +
        pin(Q, Q, brick, 5) +
        label(Q - 12, Q - 13, '谷', brick) +
        pin(P, P, teal, 6) +
        label(P + 15, P - 9, 'P', ink, 16)
      )
    if (i === 2) {
      // Coordinate u measured along the perpendicular bisector in units of one axis.
      const branch = (u) => {
        const offset = (16.5 / sqrt(2)) * sqrt(1 + (2 * u * u) / ((296 * 296) / 2 - 16.5 ** 2))
        return [27 + u + offset, 27 + u - offset]
      }
      return (
        waves +
        curve(branch, 16, 149, brick, 3, 100, '5 4') +
        label(66, 31, 'a', brick, 16) +
        label(201, 172, 'b', brick, 16) +
        [217, 250]
          .map((R) => {
            const offset = ((R + 33) ** 2 - R ** 2) / (4 * 296)
            const u = sqrt((R * R) / 2 - (148 - offset) ** 2)
            return pin(27 + u + offset, 27 + u - offset, brick, 5)
          })
          .join('')
      )
    }
    return waves
  }
  examFigure(
    'P2025-黑吉辽内-5',
    '两列同相波的波峰线和波谷线在同一区域交错',
    (i) =>
      g(6, -11, crestNet(i)) +
      (i === 2
        ? label(283, 50, '峰与谷相遇', brick) +
          label(282, 95, '两路相差', edge) +
          label(282, 121, '半个波长', edge) +
          label(282, 155, '沿线不变', brick)
        : i === 1
          ? label(274, 40, '两谷相遇', brick) +
            label(274, 65, '负位移最大', brick) +
            label(274, 118, '两峰相遇', teal) +
            label(274, 144, '正位移最大', teal)
          : l(220, 43, 261, 43, edge, 2.5) +
            label(303, 48, '波峰', edge) +
            l(220, 88, 261, 88, edge, 2.5, '6 5') +
            label(303, 93, '波谷', edge) +
            label(275, 145, '两源同相', teal)) +
      note(
        ['比较实线、虚线交点处质点的位移', 'P 点要同时落在两条实线上', '曲线 ab 连接同一路程差的峰谷交点'][i],
        i,
        201
      ),
    [
      [
        '检查 P 点',
        '先分清最大位移的正负。两个波峰相遇给出最大正位移，两个波谷相遇则给出最大负位移。两种交点都是振动加强点。',
      ],
      [
        '沿曲线逐点核对',
        '同相波源产生的波相遇时，若路程差是半波长的奇数倍，振动减弱。沿图中红色曲线，次序相同的峰谷交点具有相同路程差。若一条候选曲线经过了两峰或两谷的交点，就要排除。',
      ],
    ],
    214
  )

  // 电磁振荡与测量。元件引线连接到每一匝或极板的实际端点。
  const flatCoil = (x, y, n = 5, pitch = 15, c = edge, right = false) =>
    rep(n, (j) => arc(x, y + pitch * (j + 0.5), pitch / 2, right ? -90 : 90, right ? 90 : 270, c, 2.4))
  function wireCoil(x, y, h = 94, w = 26, n = 5, coreDepth = 0, marked = false) {
    const depth = Math.min(7, (h / n) * 0.4)
    const pt = (u) => [x - w * cos(tau * u), y + (h * u) / n + depth * sin(tau * u)]
    const half = (j, front) =>
      curve(
        pt,
        j + (front ? 0 : 0.5),
        j + (front ? 0.5 : 1),
        front ? rust : gray,
        front ? 2.8 : 1.8,
        25,
        front ? 'none' : '4 4'
      )
    return (
      rep(n, (j) => half(j, false)) +
      (coreDepth ? panel(x - w * 0.52, y + h - coreDepth, w * 1.04, coreDepth + 18, 'slate') : '') +
      rep(n, (j) => half(j, true)) +
      (marked ? arrow(...pt(2.18), ...pt(2.32), brick, 3, 10) : '')
    )
  }
  const plates = (x, y, gap = 20, width = 51, c = ink) =>
    [-1, 1].map((s) => l(x - width / 2, y + (s * gap) / 2, x + width / 2, y + (s * gap) / 2, c, 3.7)).join('')
  const normalI = (x, y, inward = true, c = ink, z = 8) =>
    o(x, y, z, white, c, 1.7) +
    (inward
      ? l(x - z * 0.48, y - z * 0.48, x + z * 0.48, y + z * 0.48, c, 1.8) +
        l(x - z * 0.48, y + z * 0.48, x + z * 0.48, y - z * 0.48, c, 1.8)
      : dot(x, y, z * 0.3, c))
  function theremin() {
    return (
      panel(110, 103, 168, 48, 'ochre') +
      panel(114, 121, 160, 28, 'slate') +
      rep(
        5,
        (j) =>
          ball(132 + j * 30, 134, 7, j === 0 ? 'jade' : 'slate') +
          l(132 + j * 30, 133, 134 + j * 30, 129, white, 1.25)
      ) +
      l(132, 105, 235, 105, edge, 3) +
      l(254, 103, 254, 29, ink, 5) +
      l(255, 103, 255, 29, line, 1.4) +
      p('M110 109H39a11 11 0 1 0 0 22H110', ink, 4) +
      p('M110 109H39a11 11 0 1 0 0 22H110', line, 1.45)
    )
  }
  examFigure(
    'P2025-上海-5',
    '特雷门琴的水平天线和竖直天线分别与演奏者的手构成电容器',
    (i) => {
      if (i === 1)
        return (
          plates(80, 80, 48, 98, edge) +
          dim(136, 56, 136, 104, teal) +
          label(81, 44, '手掌', edge) +
          label(80, 128, '水平天线', edge) +
          label(151, 86, 'd', teal) +
          arrow(80, 62, 80, 90, brick, 2.6) +
          label(90, 160, 'C 与 d 成反比', teal) +
          split(177, 25, 136) +
          wireCoil(256, 52, 73, 31, 5) +
          label(261, 28, '恰好放完电', ink) +
          label(261, 157, '磁场能最大', brick) +
          note('电荷量为零时，线圈中的电流最大', i, 194)
        )
      if (i === 2)
        return (
          panel(33, 23, 128, 22, 'azure') +
          panel(33, 143, 128, 22, 'azure') +
          panel(33, 83, 128, 22, 'clay') +
          [39, 159].map((y, j) => t(55, y, 'S', white, 14)).join('') +
          t(55, 99, 'N', white, 14) +
          [64, 124]
            .map(
              (y, j) =>
                rep(3, (k) => normalI(79 + k * 26, y, !j, ink)) +
                arrow(52, 94 + (j ? 13 : -13), 52, j ? 142 : 46, blue, 2.5) +
                arrow(144, y, 197, y, brick, 2.7)
            )
            .join('') +
          label(180, 98, 'F', brick, 16) +
          label(272, 39, 'I₀ = 0.71 A', blue, 15) +
          label(273, 78, 'I有效 ≈ 0.50 A', edge, 15) +
          label(273, 116, 'ℓ = 0.020 m', edge, 15) +
          label(273, 156, 'B = 0.50 T', edge, 15) +
          note('音圈各段的安培力都向右，峰值力用峰值电流', i, 194)
        )
      if (i === 3)
        return (
          arrow(36, 100, 310, 100, ink, 1.8, 7) +
          arrow(41, 167, 41, 28, ink, 1.8, 7) +
          label(321, 104, 'x') +
          label(27, 31, 'y') +
          bandWave(41, 289, 100, 57, 1.25, 0, blue, 2.5) +
          bandWave(41, 289, 100, 38, 1.75, 0, brick, 2.4, '6 4') +
          label(97, 27, '①', blue, 17) +
          label(222, 42, '②', brick, 17) +
          label(261, 164, '同一介质', edge) +
          note('从①到②，波长变短，振幅变小', i, 194)
        )
      return (
        theremin() +
        label(75, 66, '水平天线', edge) +
        l(73, 74, 73, 106, gray, 1.5) +
        label(186, 42, '竖直天线', edge) +
        l(221, 39, 252, 48, gray, 1.5) +
        note('竖直天线控制音调，水平天线控制音量', i, 194)
      )
    },
    [
      [
        '手和天线组成电容器',
        '在近似平行板模型中，手越靠近天线，板间距 $d$ 越小，电容越大。理想 LC 回路中电场能逐渐转化为磁场能。电容器刚放完电时，电压为零，电流大小和磁场能都最大。',
      ],
      [
        '分开计算有效值和峰值',
        String.raw`图中上侧电流垂直纸面向里，下侧向外，结合径向磁场判得安培力向右。正弦电流有效值 $I_0/\sqrt2\approx0.50\ \mathrm A$。一匝最大安培力 $BI_0\ell=7.1\times10^{-3}\ \mathrm N$。`,
      ],
      [
        '沿横轴比波长',
        String.raw`A4 音的波长为 $347.6/440=0.79\ \mathrm m$。末问的横轴是位置，②的波长缩短，声速相同，故音调升高。振幅变小，音量减小。按题设，双手分别靠近各自的天线。`,
      ],
    ],
    207
  )
  examFigure(
    'P2025-江苏-5',
    '开关先接 a 使电容器充电，再拨到 b 连接线圈',
    (i) => {
      if (i === 2) {
        const { axes, trace, mark } = chart({
          x: 42,
          w: 246,
          h: 115,
          y: 103,
          hi: 5.5,
          vLabel: 'i',
          hLabel: 't',
        })
        return (
          axes +
          trace((u) => Math.exp(-0.26 * u) * sin(tau * u), 0, 5.5, teal, 2.5, 320) +
          [-1, 1].map((s) => trace((u) => s * Math.exp(-0.26 * u), 0, 5.5, gray, 1.55, 80, '5 5')).join('') +
          mark(0, 0, brick, 4) +
          label(185, 25, '电流振幅逐渐变小', edge) +
          note('以放电初期的电流方向为正，示意实际振荡', i, 193)
        )
      }
      const { socket, source } = inkCircuit
      return (
        poly(
          [
            [61, 62],
            [61, 38],
            [134, 38],
          ],
          edge,
          2.4
        ) +
        flatCoil(61, 62, 4, 17) +
        poly(
          [
            [61, 130],
            [61, 156],
            [289, 156],
            [289, 105],
          ],
          edge,
          2.4
        ) +
        source(289, 97, true, 90, false) +
        poly(
          [
            [289, 89],
            [289, 38],
            [206, 38],
          ],
          edge,
          2.4
        ) +
        plates(170, 111, 17, 53) +
        l(170, 72, 170, 102.5, edge, 2.4) +
        l(170, 119.5, 170, 156, edge, 2.4) +
        l(170, 72, i ? 134 : 206, 38, rust, 3) +
        socket(170, 72) +
        socket(134, 38) +
        socket(206, 38) +
        dot(170, 156, 3.5, ink) +
        label(134, 24, 'b') +
        label(206, 24, 'a') +
        label(194, 78, 'S') +
        label(34, 99, 'L') +
        label(216, 115, 'C') +
        label(321, 102, 'E') +
        (i
          ? arrow(128, 38, 72, 38, teal, 2.7) +
            arrow(85, 156, 145, 156, teal, 2.7) +
            label(125, 103, '+', brick, 17) +
            label(125, 126, '−', blue, 17) +
            label(88, 59, 'i', teal, 16)
          : label(253, 75, '+', brick, 17) + label(254, 117, '−', blue, 17)) +
        note(i ? '上极板原来带正电，放电初期电流逆时针' : '切换开关前，线圈支路断开', i, 193)
      )
    },
    [
      [
        '确定起始状态',
        '接 a 时电容器上极板带正电。换接 b 的一瞬间，线圈电流无法突变，故 $i(0)=0$。随后电流从上极板流过线圈，逆时针增大。',
      ],
      [
        '跟踪反向充电',
        '电容器放完电后，线圈的自感作用使电流仍沿原方向继续一段时间，电容器被反向充电。随后反向放电，电流往复变化。实际电路有能量损耗，峰值逐渐减小。',
      ],
    ],
    206
  )
  function levelTank(show = false) {
    const top = 54,
      base = 160
    return (
      r(53, top, 92, base - top, ice) +
      r(53, base - 14, 180, 14, ice) +
      poly(
        [
          [53, 27],
          [53, base],
          [233, base],
          [233, 106],
          [194, 106],
          [194, 146],
          [145, 146],
          [145, 27],
        ],
        edge,
        2.4
      ) +
      l(53, top, 145, top, blue, 2) +
      l(194, 146, 233, 146, blue, 2) +
      r(198, 108, 33, 36, show ? warm : fog) +
      label(97, 91, '水', blue, 16) +
      dim(32, top, 32, base, edge) +
      label(19, 111, 'H', ink) +
      dim(251, 146, 251, base, edge) +
      label(266, 156, 'h', ink) +
      p('M214 106V72Q214 61 226 61H270V49', edge, 10) +
      p('M214 107V72Q214 61 226 61H270V49', show ? warm : ivory, 6) +
      panel(245, 45, 49, 6, 'clay') +
      wireCoil(270, 18, 26, 19, 4, 14) +
      label(316, 34, '线圈', edge) +
      label(172, 81, '细管', edge) +
      label(285, 122, '集气室', edge)
    )
  }
  examFigure(
    'P2025-河北-12',
    '洗衣桶与密闭集气室相通，气压变化带动铁芯移动，改变线圈电感',
    (i) => {
      if (i === 1) {
        const { axes, trace, mark, X, Y } = chart({
          x: 60,
          w: 222,
          y: 88,
          h: 110,
          hi: 10,
          top: 85,
          bottom: -20,
          hLabel: '1/p',
          vLabel: 'V',
        })
        return (
          axes +
          trace((u) => 9.6 * u - 18.5, 0, 9.93, teal, 2.5) +
          trace((u) => 9.6 * u, 0, 8.6, blue, 2, 100, '5 4') +
          dim(X(5.7), Y(9.6 * 5.7), X(5.7), Y(9.6 * 5.7 - 18.5), brick) +
          mark(0, -18.5, brick, 4) +
          label(194, 25, '气体总体积', blue) +
          label(241, 99, '集气室内体积', teal) +
          label(129, 166, '漏计的细管容积', brick) +
          note('同温下总体积与压强倒数成正比，图线为示意', i, 195)
        )
      }
      if (i === 2)
        return (
          [55, 131]
            .map(
              (y, k) =>
                dash(68, y, 324, y, edge) +
                bandWave(68, 324, y, 23, k ? 3.75 : 4, 0, k ? teal : blue, 2.3) +
                label(35, y + 5, k ? '乙' : '甲', k ? teal : blue, 16)
            )
            .join('') +
          label(194, 98, '相同的时间间隔', edge) +
          note('乙的周期较长，对应水位较高', i, 195)
        )
      return levelTank() + note('分别记录桶内水位 H 和集气室进水高度 h', i, 195)
    },
    [
      [
        '检查压强和体积',
        String.raw`由 $p=p_0+\rho g(H-h)$，桶径不影响气压。用同一把尺，误差相当时测量较大的 $H$，相对误差小。设细管容积为 $V_0$，恒温下 $V+V_0=k/p$。只计算集气室，体积偏小，直线延长后不过原点。`,
      ],
      [
        '从气压追到频率',
        String.raw`水位上升，气压增大，铁芯进入线圈更深，电感 $L$ 变大。由 $f=1/(2\pi\sqrt{LC})$，振荡频率降低。同样长的时间里，乙完成的周期数较少。`,
      ],
    ],
    208
  )

  examFigure(
    'P2025-浙江（1月）-7',
    '振荡回路中线圈内部磁场向上，电容器两板间的电场向上',
    (i) => {
      if (i === 2)
        return (
          plates(103, 90, 66, 135, ink) +
          rep(4, (j) => label(52 + j * 34, 44, '−', blue, 17) + label(52 + j * 34, 144, '+', brick, 17)) +
          rep(3, (j) => arrow(63 + j * 40, 116, 63 + j * 40, 64, teal)) +
          l(103, 123, 103, 169, edge, 2.3) +
          vec(103, 169, 103, 126, 'i', 122, 170, brick) +
          label(256, 46, '正极板得到正电荷', brick) +
          label(256, 96, 'Q 增大', edge, 16) +
          label(256, 135, '电场能增大', teal, 16) +
          note('保持电容不变，极板带电量越大，储能越多', i, 194)
        )
      const start = 65,
        stop = 258
      return (
        poly(
          [
            [start, 47],
            [start, 31],
            [stop, 31],
            [stop, 68],
          ],
          edge,
          2.4
        ) +
        poly(
          [
            [start, 143],
            [start, 159],
            [stop, 159],
            [stop, 122],
          ],
          edge,
          2.4
        ) +
        arrow(91, 151, 91, 34, blue, 2.4) +
        label(138, 75, 'B', blue, 16) +
        wireCoil(91, 47, 96, 26, 5, 0, !!i) +
        plates(stop, 95, 54, 84) +
        rep(3, (j) => arrow(234 + j * 24, 116, 234 + j * 24, 74, teal)) +
        label(324, 99, 'E', teal, 16) +
        (i
          ? arrow(216, 31, 142, 31, brick, 2.6) +
            arrow(116, 159, 204, 159, brick, 2.6) +
            label(157, 147, 'i', brick, 16) +
            label(316, 72, '−', blue, 18) +
            label(316, 129, '+', brick, 18) +
            label(92, 181, '近侧电流向右', brick)
          : '') +
        note(i ? '沿导线跟踪，电流正流入下极板' : '看清绕线方向以及两个场的方向', i, i ? 211 : 194)
      )
    },
    [
      [
        '由场反推电荷和电流',
        '电场从正极板指向负极板，所以电容器下板带正电。右手拇指沿线圈内磁场向上，四指弯曲方向给出电流方向。按图中绕法，近侧电流向右，沿线圈向下绕到下端。',
      ],
      [
        '看正极板是否充电',
        String.raw`顺着线圈下端的导线看，电流正流入带正电的下极板，所以电荷量 $Q$ 增大。电容保持不变，由 $E_{\rm e}=Q^2/(2C)$ 可知电场能增大。`,
      ],
    ],
    224
  )
  examFigure(
    'P2025-浙江（6月）-5',
    '改变线圈或平行板电容器的结构，比较 LC 回路振荡周期',
    (i) => {
      if (i === 1)
        return (
          wireCoil(92, 63, 77, 27, 4, 61) +
          wireCoil(265, 63, 77, 27, 7) +
          label(92, 36, '插入铁芯', edge) +
          label(265, 36, '增加匝数', edge) +
          label(92, 177, 'L 增大', brick) +
          label(265, 177, 'L 增大', brick) +
          split(178, 36, 128) +
          note('仅增大电感，会使周期变长', i, 205)
        )
      if (i === 2)
        return (
          plates(87, 94, 42, 111) +
          r(33, 76, 108, 36, warm) +
          label(88, 100, '电介质', edge) +
          label(88, 159, 'C 增大', brick) +
          split(176, 24, 153) +
          plates(259, 94, 82, 110) +
          [-1, 1]
            .map(
              (s) =>
                dash(204, 94 + s * 21, 314, 94 + s * 21, edge) +
                arrow(259, 94 + s * 21, 259, 94 + s * 41, teal)
            )
            .join('') +
          label(259, 100, '增大板距', teal) +
          label(259, 159, 'C 减小', teal) +
          note('仅增大板间距，电容变小，周期缩短', i, 205)
        )
      return (
        poly(
          [
            [82, 55],
            [82, 36],
            [265, 36],
            [265, 84],
          ],
          edge,
          2.5
        ) +
        poly(
          [
            [82, 145],
            [82, 164],
            [265, 164],
            [265, 116],
          ],
          edge,
          2.5
        ) +
        flatCoil(82, 55, 5, 18) +
        plates(265, 100, 32, 68) +
        label(49, 106, 'L', blue, 18) +
        label(320, 106, 'C', teal, 18) +
        label(160, 86, '线圈', blue) +
        label(160, 119, '电容器', teal) +
        note('分别改变线圈匝数、铁芯、介质或板间距', i, 205)
      )
    },
    [
      [
        '先看电感',
        String.raw`振荡周期 $T=2\pi\sqrt{LC}$。要缩短周期，乘积 $LC$ 必须减小。其他条件不变，向线圈插入铁芯或增加匝数，都会增大电感，周期变长。`,
      ],
      [
        '再看电容',
        String.raw`给电容器插入电介质会增大电容。若仅增大板间距 $d$，由 $C=\varepsilon S/d$ 可知电容减小，故振荡周期变短。`,
      ],
    ],
    218
  )
  function laserBox(x, y, angle = 0, active = true) {
    return g(
      x,
      y,
      panel(-9, -45, 18, 42, active ? 'slate' : 'sand') +
        r(-5, -38, 10, 11, ice) +
        ball(0, -17, 3.5, active ? 'clay' : 'jade') +
        r(-6, -4, 12, 4, ink),
      angle
    )
  }
  examFigure(
    'P2026-黑吉辽-11',
    '测距仪在玻璃砖上方和旁边分别测量同一高度，比较示数',
    (i) => {
      if (i === 1) {
        const x = 143,
          y = 98,
          a = 51,
          b = 27,
          u = 81
        const [px, py] = xy(x, y, u, a - 90),
          [nx, ny] = xy(x, y, u, b + 90)
        return (
          r(20, y, 276, ny - y, ice) +
          l(20, y, 296, y, edge, 1.8) +
          l(20, ny, 296, ny, edge, 1.8) +
          dash(x, 12, x, 192, edge) +
          arc(x, y, u, a - 90, b + 90, gray, 1.5, '5 4') +
          arrow(...xy(x, y, 119, a - 90), x, y, brick) +
          arrow(x, y, nx, ny, brick) +
          pin(px, py, brick, 4) +
          pin(nx, ny, brick, 4) +
          dim(x, py, px, py, blue) +
          dim(nx, ny, x, ny, teal) +
          label(x - 15, y - 6, 'O') +
          label(px + 11, py + 10, 'P') +
          label(nx - 12, ny + 14, 'N') +
          label((px + x) / 2, py - 11, 'xₚ', blue, 16) +
          label((nx + x) / 2, ny - 11, 'xₙ', teal, 16) +
          label(38, 142, '玻璃', blue) +
          label(284, 74, 'OP = ON', edge) +
          label(285, 144, 'n = xₚ/xₙ', teal, 15) +
          note('以 O 为圆心，取相同半径，量到法线的距离', i, 214)
        )
      }
      if (i === 2)
        return (
          r(43, 68, 98, 105, ice) +
          poly(
            [
              [43, 68],
              [43, 173],
              [141, 173],
              [141, 68],
            ],
            edge,
            4
          ) +
          l(43, 68, 141, 68, blue, 2) +
          laserBox(92, 68) +
          arrow(88, 70, 88, 171, brick, 2.3) +
          arrow(96, 171, 96, 70, teal, 2.3) +
          dim(153, 68, 153, 173, edge) +
          label(194, 125, '16.0 cm', ink) +
          label(250, 47, '水中速度 c/n', edge, 15) +
          label(265, 84, '往返时间 Δt', blue, 15) +
          label(265, 169, '示数 21.3 cm', teal, 16) +
          note('仪器仍用真空光速乘以单程时间', i, 214)
        )
      return (
        shelf(23, 177, 334, 9) +
        r(39, 86, 180, 91, ice) +
        poly(
          [
            [39, 177],
            [39, 86],
            [219, 86],
            [219, 177],
          ],
          edge,
          2.5
        ) +
        l(219, 86, 327, 86, gray, 1.6, '4 5') +
        laserBox(139, 86) +
        laserBox(282, 86, 0, false) +
        label(109, 55, '①', edge, 17) +
        label(250, 55, '②', edge, 17) +
        arrow(139, 87, 139, 173, brick) +
        arrow(282, 87, 282, 173, brick) +
        label(82, 135, '玻璃', blue) +
        label(250, 135, '空气', edge) +
        note('测距仪到反射面的实际距离相等', i, 214)
      )
    },
    [
      [
        '把正弦换成长度比',
        'N 必须在出射光线与玻璃表面的交点，才能还原砖内光路 ON。取 $OP=ON$，入射角和折射角的正弦分别为 $x_P/OP$、$x_N/ON$，相除得 $n=x_P/x_N$。',
      ],
      [
        '按传播时间验算',
        String.raw`设水深 $h$，往返时间为 $\Delta t=2h/(c/n)$。若仪器按 $c\Delta t/2$ 换算，示数就是 $nh$。代入 $1.33\times16.0\ \mathrm{cm}$，约为 $21.3\ \mathrm{cm}$。`,
      ],
    ],
    227
  )

  // 传感器的读数、标定、反馈控制。
  const { socket, source, knife, joint, galv, res, variable } = inkCircuit
  const wire = (pts, c = edge, w = 2.3) => poly(pts, c, w)
  function scaleDial(x, y, radius, divisions, major, reading, unitText, labels, span = 102) {
    const angle = (j) => -90 + span * (j / divisions - 0.5)
    const ray = (j, R) => xy(x, y, R, angle(j))
    return (
      arc(x, y, radius, angle(0), angle(divisions), ink, 1.7) +
      rep(divisions + 1, (j) =>
        l(...ray(j, radius), ...ray(j, radius + (j % major ? 5 : 10)), edge, j % major ? 1.2 : 1.65)
      ) +
      labels
        .map(([j, value]) => {
          const [u, v] = ray(j, radius + 23)
          return label(u, v + 4, value, ink, 13)
        })
        .join('') +
      arrow(x, y, ...ray(reading, radius + 1), brick, 2.3, 8) +
      ball(x, y, 4.5, 'slate') +
      label(x + (reading >= divisions / 2 ? -1 : 1) * 29, y - 16, unitText, edge, 15)
    )
  }
  function sensorMark(x, y, name = 'Rₜ', width = 52, dy = -17) {
    return (
      res(x, y, '', width, 'jade') +
      poly(
        [
          [x - width * 0.32, y + 16],
          [x + width * 0.22, y - 16],
          [x + width * 0.46, y - 16],
        ],
        ink,
        2.1
      ) +
      (name ? label(x, y + dy, name, edge) : '')
    )
  }
  function strandCircuit(active) {
    const u = 264
    return (
      wire([
        [130, 40],
        [50, 40],
        [50, 140],
        [90, 140],
      ]) +
      wire([
        [160, 40],
        [u, 40],
        [u, 140],
        [208, 140],
      ]) +
      l(50, 89, u, 89, edge, 2.3) +
      galv(145, 40, 'V', 15) +
      res(145, 89, '定值电阻', 68, 'ochre', 0, -15) +
      res(119, 140, '导电绳', 58, 'jade', 0, 30) +
      l(148, 140, 173, 140, edge, 2.3) +
      knife(173, 140, active, rust, 35) +
      l(18, 89, 50, 89, edge, 2.3) +
      l(u, 89, 295, 89, edge, 2.3) +
      galv(309, 89, 'A') +
      l(323, 89, 342, 89, edge, 2.3) +
      joint(50, 89) +
      joint(u, 89) +
      label(198, 164, 'S₂') +
      (active
        ? arrow(61, 140, 89, 140, teal) +
          label(120, 123, 'I₂ − I₁', teal) +
          label(296, 48, 'I₂', teal, 16) +
          label(199, 28, '仍为 U', blue)
        : label(304, 48, 'I₁', edge, 16) + label(196, 29, 'U', blue, 16))
    )
  }
  examFigure(
    'P2022-广东-12',
    '导电绳支路接入前后，分别记录干路电流和并联部分的电压',
    (i) => {
      if (i === 2) {
        const { axes, trace, lineAt, mark, X, Y } = chart({
          x: 63,
          w: 217,
          y: 96,
          h: 117,
          lo: 51,
          hi: 52,
          bottom: 1.15,
          top: 1.4,
          base: 1.15,
          xt: [51, 51.4, [51.8, '51.80'], 52],
          yt: [1.15, 1.25, 1.33, 1.4],
          hLabel: 'L/cm',
          vLabel: 'Rₓ/kΩ',
        })
        return (
          axes +
          trace((u) => 1.15 + 0.225 * (u - 51), 51.05, 52, teal) +
          [
            [51.09, 1.16],
            [51.3, 1.21],
            [51.5, 1.26],
            [51.69, 1.31],
            [51.9, 1.35],
          ]
            .map((p) => mark(...p, blue))
            .join('') +
          lineAt(51, 1.33, 51.8, 1.33) +
          lineAt(51.8, 1.33, 51.8, 1.15) +
          mark(51.8, 1.33, brick, 4.7) +
          label(177, 24, '根据题图读数', edge) +
          note('从纵轴找到对应的点，再向下读长度', i, 201)
        )
      }
      return (
        strandCircuit(!!i) +
        note(i ? '闭合后重新调到 U，再记录干路电流 I₂' : '局部电路，先断开 S₂ 记录 U 和 I₁', i, 201)
      )
    },
    [
      [
        '同电压下作差',
        '闭合开关，并联电阻变小，电压表示数先下降。调回原电压 $U$，原有两支路电流都恢复为原值。新增电流 $I_2-I_1$ 全流经导电绳，故 $R_x=U/(I_2-I_1)$，电压表的分流已消去。',
      ],
      [
        '把阻值换成长度',
        String.raw`在 $R_x=1.33\ \mathrm{k\Omega}$ 处水平向右找到图线，再竖直向下读横坐标，绳长约为 $51.80\ \mathrm{cm}$。`,
      ],
    ],
    214
  )
  examFigure(
    'P2022-重庆-11',
    '热敏电阻两端并联电压表，改变温度后重新调节干路电流',
    (i) => {
      if (i === 1) {
        const { axes, trace, lineAt, mark } = chart({
          x: 54,
          y: 97,
          h: 112,
          w: 228,
          lo: 30,
          hi: 45,
          base: 1,
          bottom: 1,
          top: 2,
          yt: [1, 1.3, 1.6, 2],
          xt: [30, 35, 40, 45],
          hLabel: 't/℃',
          vLabel: 'U/V',
        })
        return (
          axes +
          trace((u) => 1.6 * Math.pow(1.3 / 1.6, (u - 35) / 5), 30, 45, blue) +
          [
            [35, 1.6],
            [40, 1.3],
          ]
            .map(([u, v]) => lineAt(30, v, u, v) + lineAt(u, v, u, 1) + mark(u, v, brick, 4.5))
            .join('') +
          label(234, 35, '局部读数示意', edge) +
          note('温度升高 5.0 ℃，电压下降 0.30 V', i, 199)
        )
      }
      if (i === 2) {
        const { axes, stroke, lineAt, mark } = chart({
          x: 58,
          w: 206,
          y: 99,
          h: 104,
          lo: 33,
          hi: 42,
          bottom: 24,
          top: 34,
          base: 24,
          xt: [35, 40],
          yt: [26, 32],
          vLabel: 'Rₜ/kΩ',
          hLabel: 't/℃',
        })
        return (
          axes +
          stroke(
            [
              [35, 32],
              [40, 26],
            ],
            teal,
            2.9
          ) +
          lineAt(35, 32, 35, 26) +
          lineAt(35, 26, 40, 26) +
          mark(35, 32, teal) +
          mark(40, 26, teal) +
          label(77, 103, '−6', brick) +
          label(164, 142, '+5', blue) +
          label(210, 31, '连接两个端点', edge) +
          note('平均变化率取割线的斜率，记得保留负号', i, 199)
        )
      }
      return (
        wire([
          [71, 92],
          [36, 92],
          [36, 153],
          [168, 153],
        ]) +
        wire([
          [184, 153],
          [268, 153],
          [268, 92],
          [245, 92],
        ]) +
        wire([
          [71, 92],
          [71, 45],
          [199, 45],
          [199, 92],
        ]) +
        l(71, 92, 215, 92, edge, 2.3) +
        sensorMark(135, 92, 'Rₜ', 51, 32) +
        galv(135, 45, 'V') +
        galv(230, 92, 'A', 15) +
        joint(71, 92) +
        joint(199, 92) +
        variable(85, 153, 'R₁', 47) +
        source(176, 153, false) +
        label(214, 144, 'E') +
        label(277, 45, '50.0 μA', teal) +
        note('改变温度，保持电流表示数不变', i, 199)
      )
    },
    [
      [
        '恒流读电压',
        String.raw`每次改变温度后调 $R_1$，使电流表仍指示 $50.0\ \mu\mathrm A$。选内阻远大于热敏电阻的电压表，忽略其分流。此时 $35.0\ ^\circ\mathrm C$、$40.0\ ^\circ\mathrm C$ 分别对应 $1.6\ \mathrm V$、$1.3\ \mathrm V$。`,
      ],
      [
        '计算平均变化率',
        String.raw`由 $R_T=U/I$，两点电阻分别为 $32\ \mathrm{k\Omega}$、$26\ \mathrm{k\Omega}$。用末值减初值，得 $(26-32)/(40-35)=-1.2$，单位为千欧每摄氏度。`,
      ],
    ],
    212
  )
  function shopSensor(x, y, on = false) {
    return g(
      x,
      y,
      panel(-62, -63, 124, 110, 'slate') +
        r(-55, -52, 110, 93, ink) +
        [-1, 1]
          .map((s) =>
            g(
              s * (on ? 44 : 27),
              0,
              panel(-27, -52, 54, 93, 'azure') + r(-21, -46, 42, 74, ice) + r(-18, -42, 6, 64, white)
            )
          )
          .join('') +
        panel(-10, -69, 20, 12, 'slate') +
        r(-5, -65, 10, 5, brick) +
        (on
          ? rep(3, (j) => arc(0, -55, 14 + 12 * j, 66, 118, brick, 1.8, '5 3')) +
            ball(0, -8, 10, 'sand') +
            panel(-10, 3, 20, 30, 'jade') +
            rep(2, (j) => r(-8 + j * 11, 32, 5, 15, ink)) +
            arrow(-22, -4, -50, -4, teal) +
            arrow(22, -4, 50, -4, teal)
          : '') +
        rail(-72, 47, 72, 7)
    )
  }
  examFigure(
    'P2023-浙江（1月）-14',
    '电容式麦克风和商场自动门的传感元件',
    (i) => {
      if (i === 2) {
        const { axes, stroke, pos } = chart({
          x: 50,
          y: 92,
          w: 214,
          h: 98,
          top: 1,
          bottom: 0,
          base: 0,
          hLabel: 't',
          vLabel: 'p',
        })
        return (
          axes +
          stroke(
            [
              [0, 0.1],
              [1, 0.95],
            ],
            teal,
            2.7
          ) +
          stroke(
            [
              [0, 0.1],
              [1, 0.42],
            ],
            blue,
            2.6
          ) +
          dim(...pos(1, 0.42), ...pos(1, 0.95), gray) +
          label(209, 28, '斜率较大', teal) +
          label(220, 134, '斜率较小', blue) +
          label(171, 168, '同向直线运动示意', edge) +
          note('斜率越陡，同样时间内动量变化越大', i, 200)
        )
      }
      if (i === 1)
        return (
          shopSensor(270, 95, true) +
          split(172, 28, 139) +
          l(123, 44, 123, 140, edge, 6) +
          dash(96, 44, 96, 140, gray) +
          curve((q) => [96 + 13 * sin(pi * q), 44 + 96 * q], 0, 1, blue, 4) +
          rep(3, (j) => arc(14, 92, 26 + 18 * j, -40, 40, blue, 2.1)) +
          arrow(63, 92, 99, 92, brick) +
          label(86, 26, '声波推动膜片', blue) +
          label(268, 170, '检测人体红外信号', brick) +
          label(95, 170, '板距改变', teal) +
          note('传感器把外界变化转成电信号', i, 200)
        )
      return (
        shopSensor(267, 95) +
        split(175, 26, 143) +
        panel(61, 34, 53, 87, 'slate') +
        r(65, 37, 45, 80, ice) +
        rep(7, (j) => l(68, 43 + j * 11, 107, 43 + j * 11, edge, 4)) +
        p('M48 84V99a39 39 0 0 0 78 0V84', ink, 5) +
        l(87, 138, 87, 151, ink, 5) +
        l(63, 151, 111, 151, ink, 5) +
        label(89, 174, '麦克风', blue) +
        label(267, 174, '自动门', teal) +
        note('比较两种装置所用的传感器', i, 200)
      )
    },
    [
      [
        '找出敏感元件',
        '声波使麦克风的膜片振动，改变两极板间距，电容随之改变。自动门可用红外传感器检测人体信号，再由控制电路驱动电机。',
      ],
      [
        '理解动量变化快慢',
        '合外力等于动量对时间的变化率。取同样的时间间隔，恒定合外力越大，动量变化量的大小越大。动量守恒的适用范围还包括一些经典牛顿力学不再适用的情形。',
      ],
    ],
    213
  )
  function bridgeArms(names, balanced = false) {
    const [a, b, c, d] = names,
      left = [58, 94],
      top = [181, 34],
      right = [304, 94],
      bottom = [181, 154]
    return (
      wire([left, top, right, bottom, left]) +
      res(115, 66, a, 43, 'ochre', -26, -17) +
      res(246, 66, b, 45, 'jade', 26, -17) +
      res(115, 122, c, 43, 'ochre', 26, 28) +
      res(246, 122, d, 43, 'ochre', -26, 28) +
      l(...top, 181, 68, edge, 2) +
      l(...bottom, 181, 120, edge, 2) +
      socket(181, 68) +
      socket(181, 120) +
      [left, top, right, bottom].map(([x, y]) => joint(x, y)).join('') +
      label(39, 99, 'A') +
      label(322, 99, 'B') +
      label(181, 22, 'C') +
      label(182, 174, 'D') +
      label(181, 99, balanced ? '0 V' : 'U', balanced ? teal : blue, 16) +
      (balanced
        ? label(73, 25, '比较分压', teal) +
          arrow(56, 81, 99, 60, brick) +
          arrow(56, 107, 99, 128, brick) +
          pin(...top, teal, 5) +
          pin(...bottom, teal, 5)
        : '')
    )
  }
  examFigure(
    'P2023-湖南-12',
    'A、B 间接电源，C、D 之间接理想电压传感器，右上臂为压力敏感元件',
    (i) => {
      if (i === 2) {
        const data = [0, 57, 115, 168, 220, 280]
        const { axes, trace, lineAt, mark } = chart({
          x: 54,
          w: 216,
          y: 99,
          h: 119,
          hi: 2.6,
          bottom: 0,
          top: 300,
          hLabel: 'm/g',
          vLabel: 'U/mV',
          xt: [0, 0.5, 1, 1.5, 2, 2.5],
          yt: [100, 200, 300],
        })
        return (
          axes +
          trace((u) => (1535.5 * u) / 13.75, 0, 2.6, blue) +
          data.map((v, j) => mark(0.5 * j, v, teal, 3.8)).join('') +
          lineAt(0, 200, 1.79, 200) +
          lineAt(1.79, 200, 1.79, 0) +
          mark(1.79, 200, brick, 4.5) +
          label(166, 24, '约 1.8 g', brick) +
          note('用质量读压力，别忘了先把克换成千克', i, 205)
        )
      }
      if (i === 3)
        return (
          wire([
            [52, 84],
            [52, 39],
            [252, 39],
            [252, 159],
            [52, 159],
            [52, 100],
          ]) +
          source(52, 92, true, 90, false) +
          res(155, 39, '电桥等效内阻', 56, 'slate') +
          galv(252, 99, 'V', 17) +
          joint(252, 65) +
          joint(252, 134) +
          label(290, 74, '输出端', edge) +
          label(290, 133, '输出端', edge) +
          arrow(100, 159, 61, 159, brick, 2.5) +
          label(158, 145, '表中有电流', brick) +
          label(92, 97, '等效电源', edge) +
          note('实际电压表接入后，电桥输出电压降低', i, 205)
        )
      return (
        bridgeArms(['R₁', 'Rꜰ', 'R₂', 'R₃'], !!i) +
        note(i ? '调零时，C、D 两点对 A 的电势差相同' : '只画电桥部分，压力改变右上臂电阻', i, 205)
      )
    },
    [
      [
        '调零后比分压',
        String.raw`欧姆表用倍率乘刻度值得 $10\times100=1000\ \Omega$。电桥调零时两中点等势，上、下两支路的分压比相同，故 $R_1/R_F=R_2/R_3$，得 $R_F=R_1R_3/R_2$。`,
      ],
      [
        '用标定图查压力',
        String.raw`按六组数据描点作直线，从 $200\ \mathrm{mV}$ 读出质量约 $1.8\ \mathrm g$。由压力等于砝码所受重力，$F_0=mg\approx1.8\times10^{-2}\ \mathrm N$。`,
      ],
      [
        '考虑电表分流',
        String.raw`把桥路看作一个有内阻的电源。非理想毫伏表会分流，在相同压力下读数比理想表小。根据标定图，增大压力时输出增大，所以仍要读到 $200\ \mathrm{mV}$，应有 $F_1>F_0$。`,
      ],
    ],
    218
  )

  function sliderBridge(x, force = false) {
    const y = force ? 90 : 41
    const top =
      endWall(58, y, 40) +
      endWall(302, y, 40) +
      l(61, y, 299, y, gray, 5) +
      spring(61, y, x - 17, 7.8, 8) +
      spring(x + 17, y, 299, 7.8, 8) +
      panel(x - 18, y - 16, 36, 32, 'azure')
    if (force)
      return (
        top +
        label(84, 46, '压缩', brick) +
        label(239, 46, '拉伸', teal) +
        arrow(x, y - 8, x + 74, y - 8, brick, 2.8) +
        arrow(x, y + 8, x + 74, y + 8, teal, 2.8) +
        vec(x, 144, x + 115, 144, 'a', x + 56, 133, ink, 3.1)
      )
    return (
      top +
      arrow(x, 58, x, 95, ink, 3) +
      label(x + 14, 84, 'M') +
      res(180, 103, '', 208, 'slate') +
      wire([
        [76, 103],
        [57, 103],
        [57, 157],
        [101, 157],
      ]) +
      wire([
        [117, 157],
        [242, 157],
      ]) +
      wire([
        [258, 157],
        [305, 157],
        [305, 103],
        [284, 103],
      ]) +
      source(109, 157, false, 0, false) +
      source(250, 157, false, 0, false) +
      wire([
        [x, 74],
        [23, 74],
        [23, 111],
      ]) +
      wire([
        [23, 141],
        [23, 181],
        [180, 181],
        [180, 157],
      ]) +
      joint(x, 74) +
      joint(180, 157) +
      galv(23, 126, 'V') +
      label(24, 102, 'P') +
      label(23, 162, 'Q') +
      label(108, 133, 'E') +
      label(251, 133, 'E') +
      (x < 180
        ? pin(180, 103, brick, 4) + label(180, 127, '中点', edge) + label(252, 84, '电势较高', brick)
        : label(180, 127, 'R') + label(259, 22, '光滑杆', edge))
    )
  }
  examFigure(
    'P2024-北京-12',
    '加速度计的滑片 M 与滑块相连，滑块两侧连接两根相同的弹簧',
    (i) =>
      sliderBridge(i ? 135 : 180, i === 2) +
      note(
        ['两弹簧都处于原长时，表针在中央', '表针向左偏，P 端电势低于 Q 端', '两根弹簧都对滑块施加向右的弹力'][
          i
        ],
        i,
        209
      ),
    [
      [
        '用电势判断位置',
        '电阻丝右端接电源正极，越向右电势越高。Q 端与电阻丝中点等势，P 端与滑片等势。表针向左时 $U_P<U_Q$，滑片在中点左侧。',
      ],
      [
        '沿杆分析合力',
        '左弹簧被压缩，向右推。右弹簧被拉长，也向右拉。读数稳定时滑块和物体具有相同的加速度，方向向右。由 $2kx=ma$ 知示数大小正比于加速度大小，无法据此确定速度方向。',
      ],
    ],
    222
  )
  examFigure(
    'P2024-贵州-12',
    '开关选择是否给表头分流，另一个开关控制热敏电阻是否接入',
    (i) => {
      if (i === 1)
        return (
          l(34, 61, 325, 61, edge, 2.4) +
          galv(209, 61, 'G') +
          res(108, 61, '60 Ω', 49, 'ochre') +
          label(210, 35, '240 Ω', teal) +
          label(300, 43, 'Iɡ', edge, 16) +
          l(34, 131, 325, 131, edge, 2.4) +
          galv(177, 131, 'G') +
          res(92, 131, '60 Ω', 49, 'ochre') +
          sensorMark(244, 131, 'Rₜ', 43, 31) +
          label(177, 105, '240 Ω', teal) +
          label(309, 113, 'Iɡ/2', brick, 16) +
          note('总电阻从 300 Ω 增至 600 Ω', i, 202)
        )
      if (i === 2)
        return (
          wire([
            [74, 93],
            [74, 46],
            [274, 46],
            [274, 93],
          ]) +
          wire([
            [74, 93],
            [74, 141],
            [274, 141],
            [274, 93],
          ]) +
          arrow(74, 93, 21, 93, brick, 2.6) +
          arrow(331, 93, 274, 93, brick, 2.6) +
          joint(74, 93) +
          joint(274, 93) +
          galv(174, 141, 'G') +
          res(174, 46, '48 Ω', 50, 'jade', 0, -16) +
          arrow(132, 46, 92, 46, teal) +
          arrow(132, 141, 92, 141, blue) +
          label(107, 30, '5Iɡ', teal, 16) +
          label(112, 125, 'Iɡ', blue, 16) +
          label(177, 175, '240 Ω', edge) +
          label(42, 76, '6Iɡ', brick, 16) +
          label(172, 99, '并联等效 40 Ω', edge) +
          note('重调满偏后，干路电流是原来的 6 倍', i, 202)
        )
      if (i === 3)
        return (
          l(29, 59, 321, 59, edge, 2.3) +
          res(102, 59, '10 Ω', 46, 'ochre') +
          res(222, 59, '40 Ω', 46, 'jade') +
          label(170, 92, '基准总电阻 50 Ω', edge) +
          l(29, 143, 321, 143, edge, 2.3) +
          res(81, 143, '10 Ω', 42, 'ochre') +
          res(171, 143, '40 Ω', 46, 'jade') +
          sensorMark(262, 143, 'Rₜ', 44, 30) +
          note('同一电源，电流变为原来的 1/k，总电阻乘 k', i, 202)
        )
      return (
        wire([
          [47, 91],
          [47, 42],
          [133, 42],
        ]) +
        wire([
          [168, 42],
          [210, 42],
          [210, 91],
        ]) +
        knife(133, 42, false) +
        res(91, 42, '48 Ω', 45, 'jade') +
        label(165, 70, 'S₂') +
        l(47, 91, 210, 91, edge, 2.2) +
        galv(125, 91, 'G') +
        label(125, 122, '240 Ω', edge) +
        joint(47, 91) +
        joint(210, 91) +
        wire([
          [47, 91],
          [47, 165],
          [105, 165],
        ]) +
        res(47, 130, '', 41, 'ochre', 90) +
        label(21, 134, 'R₀') +
        source(113, 165, false, 0, false) +
        l(121, 165, 179, 165, edge, 2.3) +
        wire([
          [210, 133],
          [210, 91],
          [292, 91],
          [292, 165],
          [249, 165],
        ]) +
        g(292, 129, sensorMark(0, 0, '', 40), 90) +
        label(325, 134, 'Rₜ', blue) +
        l(179, 165, 216, 146, rust, 3) +
        socket(179, 165) +
        socket(210, 133) +
        socket(249, 165) +
        label(210, 119, '1') +
        label(249, 151, '2') +
        label(168, 152, 'S₁') +
        note('热敏电阻由 S₁ 控制，分流电阻由 S₂ 控制', i, 202)
      )
    },
    [
      [
        '先不并联',
        String.raw`先把电阻箱调到最大，闭合后再调。未分流时，满偏对应总电阻 $60+240=300\ \Omega$。接入热敏电阻后电流减半，总电阻加倍，故新增阻值为 $300\ \Omega$，查图约为 $8\ ^\circ\mathrm C$。`,
      ],
      [
        '重算满偏电流',
        String.raw`并联后两支路电流与电阻成反比。定值电阻通过 $5I_g$，干路通过 $6I_g$。并联等效电阻为 $240\times48/(240+48)=40\ \Omega$。`,
      ],
      [
        '比较两次总电阻',
        String.raw`电动势不变，重新满偏时总电阻为 $300/6=50\ \Omega$，其中电阻箱占 $10\ \Omega$。接入热敏电阻后干路电流为原来的 $1/k$，总电阻为 $50k\ \Omega$，故 $R_T=50(k-1)\ \Omega$。`,
      ],
    ],
    215
  )
  examFigure(
    'P2025-云南-12',
    'Pt1000 铂电阻在零至一百摄氏度间的电阻与温度关系',
    (i) => {
      if (i === 1)
        return (
          wire([
            [50, 95],
            [50, 53],
            [209, 53],
            [209, 95],
          ]) +
          wire([
            [50, 95],
            [50, 133],
            [209, 133],
            [209, 95],
          ]) +
          joint(50, 95) +
          joint(209, 95) +
          res(130, 53, 'Pt1000', 58, 'jade') +
          galv(130, 133, 'A₁', 17) +
          l(13, 95, 50, 95, edge, 2.2) +
          l(209, 95, 342, 95, edge, 2.2) +
          galv(271, 95, 'A₂', 17) +
          arrow(94, 53, 61, 53, teal) +
          arrow(94, 133, 61, 133, blue) +
          arrow(332, 95, 295, 95, brick) +
          label(130, 174, 'I₁ · 内阻已知', blue) +
          label(269, 58, 'I₂ · 总电流', brick) +
          label(131, 95, 'I₂ − I₁', teal) +
          note('乙电路的测量部分，铂电阻与 A₁ 并联', i, 208)
        )
      if (i === 2)
        return (
          scaleDial(
            180,
            181,
            136,
            100,
            10,
            62,
            'μA',
            [
              [0, '0'],
              [20, '20'],
              [40, '40'],
              [60, '60'],
              [80, '80'],
              [100, '100'],
            ],
            120
          ) +
          label(251, 142, 'A₁', teal, 17) +
          note('量程为 100 μA，每小格为 1 μA', i, 208)
        )
      const { axes, trace, lineAt, mark } = chart({
        x: 62,
        w: 220,
        y: 99,
        h: 111,
        hi: 100,
        top: 1400,
        bottom: 970,
        base: 970,
        xt: i ? [0, 51, 100] : [0, 100],
        yt: i ? [1000, 1197, 1385] : [1000, 1385],
        vLabel: 'Rₜ/Ω',
        hLabel: 't/℃',
      })
      return (
        axes +
        trace((u) => 1000 + 3.85 * u, 0, 100, teal) +
        mark(0, 1000) +
        mark(100, 1385) +
        lineAt(100, 970, 100, 1385) +
        lineAt(0, 1385, 100, 1385) +
        (i
          ? lineAt(0, 1197, 51.17, 1197) +
            lineAt(51.17, 1197, 51.17, 970) +
            mark(51.17, 1197, brick, 5) +
            label(205, 25, 'Rₜ ≈ 1197 Ω', brick)
          : label(187, 24, 'Pt1000', edge, 15)) +
        note(i ? '沿标定直线读出相应温度' : '图线为直线，纵轴只画出测温区间附近', i, 208)
      )
    },
    [
      [
        '用已知内阻测电压',
        String.raw`甲图中另一只表的内阻不够准确。选乙，让 A₁ 与铂电阻并联，测得共同电压 $I_1r_1$，A₂ 测总电流。铂电阻工作电流上限仅 $0.3\ \mathrm{mA}$，保护电阻选 $15\ \mathrm{k\Omega}$。`,
      ],
      [
        '分清两支电流',
        String.raw`读得 $I_1=62.0\ \mu\mathrm A$。铂电阻电流为 $295-62.0=233\ \mu\mathrm A$，电压为 $62.0\times10^{-6}\times4500=0.279\ \mathrm V$。`,
      ],
      [
        '从阻值回查温度',
        String.raw`由 $R_t=I_1r_1/(I_2-I_1)$ 得约 $1197\ \Omega$。标定直线每升高一摄氏度，电阻增大 $(1385-1000)/100=3.85\ \Omega$，故 $t=(1197-1000)/3.85\approx51\ ^\circ\mathrm C$。`,
      ],
    ],
    221
  )
  function fieldProbe() {
    return (
      panel(65, 34, 41, 135, 'slate') +
      panel(82, 34, 96, 33, 'slate') +
      panel(82, 136, 96, 33, 'slate') +
      panel(145, 55, 33, 18, 'clay') +
      panel(145, 130, 33, 18, 'azure') +
      rep(
        6,
        (k) => l(58, 74 + 10 * k, 114, 66 + 10 * k, ink, 7) + l(59, 74 + 10 * k, 113, 66 + 10 * k, orange, 4)
      ) +
      panel(149, 94, 86, 14, 'jade') +
      p('M230 103H286V65', edge, 2.6) +
      panel(254, 29, 68, 43, 'slate') +
      r(263, 37, 50, 23, ice) +
      label(286, 55, 'B', blue) +
      label(249, 139, '磁传感器', teal)
    )
  }
  examFigure(
    'P2025-广东-12',
    '磁传感器放在电磁铁的磁极间，比较不同电流下磁感应强度',
    (i) => {
      if (i === 1)
        return (
          wire([
            [47, 47],
            [301, 47],
            [301, 62],
          ]) +
          wire([
            [301, 134],
            [301, 149],
            [194, 149],
          ]) +
          wire([
            [178, 149],
            [47, 149],
            [47, 47],
          ]) +
          source(186, 149, true, 0, false) +
          label(184, 177, '15 V', edge) +
          res(47, 96, '', 45, 'ochre', 90) +
          label(84, 99, '10 Ω', edge) +
          res(133, 47, '', 87, 'slate') +
          arrow(176, 18, 176, 40, brick) +
          wire([
            [176, 18],
            [206, 18],
            [206, 47],
          ]) +
          joint(206, 47) +
          label(176, 79, 'b', brick) +
          label(91, 79, 'a', edge) +
          galv(254, 47, 'A') +
          flatCoil(301, 62, 4, 18) +
          label(246, 107, '16 Ω', edge) +
          note('从 a 端接入，滑片先放在 b 端', i, 202)
        )
      if (i === 2)
        return (
          scaleDial(
            180,
            179,
            129,
            30,
            5,
            24,
            'A',
            [
              [0, '0'],
              [10, '0.2'],
              [20, '0.4'],
              [30, '0.6'],
            ],
            102
          ) +
          label(180, 113, '0.6 A 挡', teal) +
          note('0 到 0.2 A 有 10 小格，指针在第 24 格', i, 202)
        )
      if (i === 3) {
        const { axes, trace, lineAt, mark } = chart({
          x: 57,
          w: 231,
          y: 104,
          h: 116,
          lo: 0.1,
          hi: 0.58,
          bottom: 2,
          top: 18,
          base: 2,
          vLabel: 'B/mT',
          hLabel: 'I/A',
          xt: [0.1, 0.18, [0.5, '0.50']],
          yt: [2, 5.6, 15.2, 18],
        })
        return (
          axes +
          trace((u) => 30 * u + 0.2, 0.127, 0.57, blue) +
          [
            [0.18, 5.6],
            [0.5, 15.2],
          ]
            .map(([q, v]) => mark(q, v, brick, 4))
            .join('') +
          lineAt(0.18, 5.6, 0.5, 5.6) +
          lineAt(0.5, 5.6, 0.5, 15.2) +
          label(179, 126, '0.32 A', teal) +
          label(295, 102, '9.6 mT', brick) +
          note('在拟合直线上取相距较远的两点', i, 202)
        )
      }
      return fieldProbe() + note('线圈电阻 16 Ω，定值电阻 10 Ω，电源 15 V', i, 202)
    },
    [
      [
        '先算最大电流',
        String.raw`滑动变阻器接入电阻最小时，$I_{\max}=15/(16+10)\approx0.58\ \mathrm A$。可选 $0.6\ \mathrm A$ 挡。接通前先把滑片放到 b 端，接入电阻最大以保护仪表。`,
      ],
      [
        '按所选量程读数',
        String.raw`小量程每小格为 $0.2/10=0.02\ \mathrm A$。指针比 $0.4\ \mathrm A$ 多四格，故示数为 $0.48\ \mathrm A$。`,
      ],
      [
        '用增量算斜率',
        String.raw`在图线取两点，由增量之比得 $k=(15.2-5.6)/(0.50-0.18)=30\ \mathrm{mT/A}$。实验还观察到，磁感应强度越大，圆盘制动时间越短。`,
      ],
    ],
    215
  )

  function sensorDivider({
    name = 'Rₜ',
    base = 'R₀',
    topSense = true,
    meterTop = true,
    voltage = 'E',
    out = 'V',
    cue = '',
    cueY = 0,
  } = {}) {
    const y = meterTop ? 67 : 127,
      hi = y - 30,
      lo = y + 30
    return (
      wire([
        [62, 89],
        [62, 37],
        [191, 37],
        [191, 157],
        [62, 157],
        [62, 105],
      ]) +
      source(62, 97, true, 90, false) +
      label(35, 102, voltage, edge) +
      g(191, topSense ? 67 : 127, sensorMark(0, 0, '', 42), -90) +
      res(191, topSense ? 127 : 67, '', 42, 'ochre', 90) +
      label(147, topSense ? 72 : 132, name, teal) +
      label(147, topSense ? 132 : 72, base, edge) +
      wire([
        [191, hi],
        [292, hi],
        [292, y - 15],
      ]) +
      wire([
        [292, y + 15],
        [292, lo],
        [191, lo],
      ]) +
      joint(191, hi) +
      joint(191, lo) +
      galv(292, y, out, 15) +
      (cue ? label(282, cueY || (meterTop ? 138 : 65), cue, blue) : '')
    )
  }
  examFigure(
    'P2025-江西-12',
    '热敏电阻和匹配电阻串联，数字电压表测热敏电阻两端电压',
    (i) => {
      if (i === 1) {
        const { axes, trace, X, Y, mark } = chart({
          x: 48,
          w: 210,
          h: 113,
          y: 93,
          hi: 10,
          top: 1,
          bottom: 0,
          vLabel: 'U/E',
          hLabel: 'R₁/kΩ',
          xt: [0.5, 2, 4, 6, 8, 10],
          yt: [0.5, 1],
        })
        return (
          axes +
          [0.333, 5, 20]
            .map((z, j) => {
              const c = [blue, teal, brick][j],
                fn = (u) => u / (u + z)
              return (
                trace(fn, 0.5, 10, c, j === 1 ? 3 : 2) +
                mark(0.5, fn(0.5), c) +
                mark(10, fn(10), c) +
                label(292, Y(fn(10)) + 5, '甲乙丙'[j], c)
              )
            })
            .join('') +
          dim(X(10) + 8, Y(0.5 / 5.5), X(10) + 8, Y(10 / 15), teal) +
          note('对同一段阻值范围，比较两端的电压差', i, 196)
        )
      }
      if (i === 2) {
        const e = [1.8, 2.4, 2.5, 2.3, 1.7, 0.9, 0.8, 0.4, 0.2]
        return (
          l(28, 135, 329, 135, edge, 1.7) +
          e
            .map(
              (u, j) =>
                r(35 + j * 33, 135 - u * 35, 23, u * 35, j === 2 ? brick : j === 8 ? teal : blue) +
                label(46 + j * 33, 129 - u * 35, u, edge, 13)
            )
            .join('') +
          label(178, 23, '各次误差的绝对值 / ℃', ink) +
          label(112, 156, '38.0 ℃', brick) +
          label(310, 156, '70.2 ℃', teal) +
          note('横向按表中次序排列，下方标的是测量温度', i, 196)
        )
      }
      return sensorDivider({ cue: '输出电压' }) + note('升温时热敏电阻由 10 kΩ 减至 0.5 kΩ', i, 196)
    },
    [
      [
        '比较灵敏度',
        String.raw`由串联分压，$U=ER_T/(R_T+R_0)$。用电阻箱代替热敏电阻，在 $0.5$ 到 $10\ \mathrm{k\Omega}$ 区间，甲曲线很快变平，丙曲线整体较缓。乙的输出跨度最大，适合在较宽范围内使用。`,
      ],
      [
        '比较误差大小',
        String.raw`逐项计算 $|T-T_b|$。最大值为 $2.5\ ^\circ\mathrm C$，对应测量值 $38.0\ ^\circ\mathrm C$。最小值为 $0.2\ ^\circ\mathrm C$，对应 $70.2\ ^\circ\mathrm C$。二次多项式拟合不够准确也会产生误差。`,
      ],
    ],
    209
  )
  function photoGate(x, y) {
    return g(
      x,
      y,
      panel(-9, -58, 18, 61, 'slate') + panel(-16, -65, 32, 13, 'jade') + r(-10, -61, 20, 4, ice)
    )
  }
  examFigure(
    'P2025-河北-11',
    '两组独立实验分别研究热敏电阻和倾斜气垫导轨上的滑块',
    (i) => {
      if (i === 1) {
        const { axes, stroke } = chart({
          x: 45,
          w: 230,
          y: 99,
          h: 115,
          lo: 40,
          hi: 85,
          bottom: 0,
          top: 8,
          xt: [40, 50, 60, 70, 80],
          yt: [2, 4, 6, 8],
          vLabel: 'R/kΩ',
          hLabel: 't/℃',
        })
        return (
          axes +
          stroke(
            [
              [44, 0.77],
              [49, 0.61],
              [54, 0.51],
              [58, 0.52],
              [61, 0.64],
              [63, 0.91],
              [64.5, 1.32],
              [65.35, 2.45],
              [65.8, 6.6],
              [66.2, 7.5],
            ],
            brick
          ) +
          stroke(
            [
              [44, 4.18],
              [47, 3.8],
              [50, 3.43],
              [54, 2.97],
              [57, 2.65],
              [61, 2.31],
              [64, 2.1],
              [69, 1.8],
              [73, 1.55],
              [78, 1.34],
              [82, 1.15],
            ],
            blue
          ) +
          label(204, 62, 'Ⅰ · R₁', brick) +
          label(242, 116, 'Ⅱ · R₂', blue) +
          note('在过热区，曲线Ⅰ上的电阻急剧增大', i, 198)
        )
      }
      if (i === 2) {
        const y = (x) => 145 - (x - 55) * 0.229
        return (
          g(
            40,
            y(40),
            rail(0, 0, 265, 10) +
              photoGate(32, 0) +
              photoGate(205, 0) +
              panel(84, -20, 52, 20, 'jade') +
              panel(107, -47, 6, 27, 'slate') +
              arrow(121, -32, 69, -32, teal),
            -12.9
          ) +
          label(62, 63, 'B', ink) +
          label(231, 24, 'A', ink) +
          dash(66, y(66), 320, y(66), gray) +
          dash(240, y(240), 320, y(240), gray) +
          dim(306, y(240), 306, y(66), brick) +
          label(326, 125, 'h', brick, 16) +
          note('需要两光电门的竖直高度差，沿轨距离不够', i, 198)
        )
      }
      if (i === 3)
        return (
          panel(73, 115, 201, 35, 'jade') +
          panel(145, 57, 51, 58, 'slate') +
          rail(39, 150, 283, 9) +
          brace(145, 43, 196, '10.0 mm', teal, -16) +
          l(170, 53, 170, 112, brick, 2, '4 3') +
          normalI(170, 89, false, brick, 7) +
          label(253, 70, '遮光条', edge) +
          vec(128, 86, 69, 86, 'v', 97, 73, teal) +
          label(287, 106, '25.0 ms', brick) +
          note('遮光期间通过的距离约等于遮光条宽度', i, 198)
        )
      return (
        panel(46, 39, 72, 108, 'ochre') +
        r(55, 48, 54, 30, ice) +
        label(82, 70, 'Ω', edge, 17) +
        ball(82, 110, 15, 'slate') +
        l(74, 117, 91, 103, white, 2.2) +
        p('M59 144V157H183V83', ink, 2.3) +
        p('M102 46V27H295V83', brick, 2.3) +
        l(183, 83, 295, 83, edge, 2.2) +
        sensorMark(239, 83, '', 51) +
        joint(183, 83) +
        joint(295, 83) +
        label(184, 65, 'a') +
        label(295, 65, 'b') +
        label(243, 129, '热敏电阻', edge) +
        note('一组测电阻，另一组用光电门计时', i, 198)
      )
    },
    [
      [
        '选过热保护元件',
        '使用欧姆表时应断开外电源。过热时要靠串联电阻限制电流，选在高温区阻值迅速增大的 $R_1$。',
      ],
      [
        '从能量关系找测量量',
        String.raw`检验 $mgh=\tfrac12 m(v_B^2-v_A^2)$ 时质量可约去。需要测两处速度和竖直高度差。只有沿轨距离、又不知道倾角时，无法求出高度差。`,
      ],
      [
        '算过门速度',
        String.raw`从刚开始遮光到恢复光照，遮光条前进约一个自身宽度。用 $v_A=d_1/\Delta t=10.0/25.0=0.400\ \mathrm{m/s}$，这里毫米和毫秒的换算因子相互抵消。`,
      ],
    ],
    211
  )
  function sliderInput() {
    return (
      wire([
        [58, 125],
        [58, 160],
        [120, 160],
      ]) +
      wire([
        [136, 160],
        [306, 160],
        [306, 125],
        [58, 125],
      ]) +
      source(128, 160, false, 0, false) +
      res(187, 125, '', 74, 'slate') +
      label(125, 117, 'R') +
      wire([
        [187, 102],
        [306, 102],
        [306, 85],
      ]) +
      arrow(187, 102, 187, 117, brick, 2.2, 7) +
      label(202, 96, 'P', brick)
    )
  }
  examFigure(
    'P2025-浙江（1月）-16',
    '开关可切换测量总电压或电阻箱的分压，热敏电阻与电阻箱串联',
    (i) => {
      if (!i)
        return (
          sliderInput() +
          wire([
            [58, 125],
            [58, 38],
            [306, 38],
            [306, 85],
            [225, 85],
          ]) +
          variable(128, 38, 'R₁', 45) +
          sensorMark(251, 38, 'Rₜ', 45, -17) +
          l(58, 85, 166, 85, edge, 2.3) +
          galv(120, 85, 'V') +
          l(185, 38, 185, 62, edge, 2.3) +
          joint(58, 85) +
          joint(306, 85) +
          joint(185, 38) +
          l(166, 85, 202, 68, rust, 3) +
          socket(166, 85) +
          socket(185, 62) +
          socket(225, 85) +
          label(38, 91, 'c') +
          label(324, 90, 'd') +
          label(223, 72, 'a') +
          label(170, 56, 'b') +
          label(217, 183, 'E = 4.5 V', edge) +
          note('滑动变阻器接成分压电路，开关可接 a 或 b', i, 208)
        )
      const z = i === 1 ? 198 : 182
      return (
        label(180, 26, i === 1 ? 'R₁ = 200.0 Ω' : '调节电阻箱，滑片固定', edge) +
        brace(49, 65, 313, '总电压 2.50 V', ink, -14) +
        r(49, 81, z - 49, 34, blue) +
        r(z, 81, 313 - z, 34, teal) +
        t((49 + z) / 2, 103, '电阻箱', white, 14) +
        t((313 + z) / 2, 103, '热敏电阻', white, 14) +
        brace(49, 129, z, i === 1 ? '1.40 V' : '1.25 V', blue, 23) +
        brace(z, 129, 313, i === 1 ? '1.10 V' : '1.25 V', teal, 23) +
        note(
          i === 1
            ? '两电阻中的电流近似相同，电压之比等于电阻之比'
            : '当两部分分压相等，电阻箱读数约等于待测电阻',
          i,
          208
        )
      )
    },
    [
      [
        '用分压比求电阻',
        String.raw`分压器选 $10\ \Omega$，减小负载变化对输出电压的影响。忽略电压表分流，开关接 b 时读出电阻箱的分压。由 $R_t=R_1(U_0-U_1)/U_1$，代入得 $157\ \Omega$。`,
      ],
      [
        '换用半压法',
        String.raw`在选定温度下保持滑片不动，接 a 读总电压。换接 b，调电阻箱使读数为总电压的一半。若总电压稳定且电压表内阻足够大，两个电阻分压相等，此时 $R_t\approx R_1$。`,
      ],
    ],
    221
  )
  function coolingThermo(q) {
    // A smooth guide through readings from the cooling portion, used only to locate the threshold.
    const a = (45 * Math.exp(-0.111 * 17.5) - 2.84) / (Math.exp(-0.111 * 17.5) - Math.exp(-0.36 * 17.5))
    return a * Math.exp(-0.36 * (q - 15)) + (45 - a) * Math.exp(-0.111 * (q - 15))
  }
  examFigure(
    'P2025-重庆-12',
    '热电偶、电磁铁线圈和弹簧共同控制衔铁的吸合与释放',
    (i) => {
      if (i === 1)
        return (
          wire([
            [49, 74],
            [304, 74],
          ]) +
          wire([
            [49, 74],
            [49, 153],
            [304, 153],
          ]) +
          wire([
            [49, 74],
            [49, 33],
            [212, 33],
            [212, 74],
          ]) +
          joint(49, 74) +
          res(127, 74, '组合体', 63, 'jade', 0, 25) +
          galv(263, 74, 'mA', 18) +
          joint(212, 74) +
          socket(304, 74) +
          socket(304, 153) +
          galv(127, 33, 'mV', 18) +
          label(210, 101, 'b') +
          label(323, 78, 'c') +
          label(260, 123, '约 1 Ω', edge) +
          label(128, 129, '远小于 1 Ω', teal) +
          note('毫安表接在毫伏表的并联支路以外', i, 202)
        )
      if (i === 2)
        return (
          l(36, 88, 232, 88, edge, 2.4) +
          l(248, 88, 322, 88, edge, 2.4) +
          res(112, 88, '0.020 Ω', 74, 'slate', 0, -21) +
          source(240, 88, false) +
          label(242, 49, '热电偶', edge) +
          wire([
            [36, 88],
            [36, 140],
            [322, 140],
            [322, 88],
          ]) +
          arrow(259, 140, 149, 140, teal, 2.7) +
          label(199, 124, '142 mA', teal) +
          label(172, 172, 'E′ = 2.84 mV', brick, 15) +
          note('短接后，电流由热电偶产生的电动势维持', i, 202)
        )
      if (i === 3) {
        const { axes, trace, lineAt, mark, X } = chart({
          x: 61,
          w: 222,
          y: 94,
          h: 109,
          lo: 15,
          hi: 45,
          bottom: 0,
          top: 45,
          xt: [15, 32.5, 45],
          yt: [2.84, 45],
          vLabel: 'E′/mV',
          hLabel: 't/s',
        })
        return (
          axes +
          trace(coolingThermo, 15, 45, blue) +
          lineAt(15, 2.84, 32.5, 2.84) +
          mark(32.5, 2.84, brick, 4.5) +
          brace(X(15) + 2, 88, X(32.5), '17.5 s', teal, -18) +
          label(256, 36, '冷却段示意', edge) +
          note('从停热时刻起计时，读到低于阈值即可释放', i, 202)
        )
      }
      return (
        wire([
          [56, 59],
          [275, 59],
          [275, 81],
        ]) +
        wire([
          [275, 146],
          [275, 167],
          [56, 167],
          [56, 59],
        ]) +
        panel(45, 81, 22, 53, 'ochre') +
        label(79, 42, '热电偶', edge) +
        panel(213, 92, 105, 44, 'slate') +
        rep(
          7,
          (j) =>
            l(237 + j * 9, 85, 228 + j * 9, 144, ink, 6) + l(237 + j * 9, 85, 228 + j * 9, 144, orange, 3.3)
        ) +
        panel(174, 81, 19, 63, 'slate') +
        spring(77, 113, 174, 7, 7) +
        endWall(78, 113, 47) +
        label(187, 43, '衔铁', edge) +
        l(183, 49, 183, 80, gray, 1.4) +
        label(271, 43, '电磁铁', edge) +
        note('线圈电流小于 142 mA 时，衔铁被释放', i, 202)
      )
    },
    [
      [
        '选电表接法',
        String.raw`组合体电阻至多 $0.05\ \Omega$，远小于毫伏表内阻 $10\ \mathrm{M\Omega}$，却比毫安表内阻还小。把毫伏表未接的一端接 b，只跨接组合体。滑片先放在 e 端，使输出电压最小。`,
      ],
      [
        '把电流条件换成电压',
        String.raw`直接连接两个端子，回路电阻为 $0.020\ \Omega$。刚要释放时，电动势降到 $E^{\prime}=IR=0.142\times0.020\ \mathrm V=2.84\ \mathrm{mV}$。`,
      ],
      [
        '回到降温曲线',
        String.raw`从 $2.84\ \mathrm{mV}$ 水平找到降温段，读时刻约为 $32.5\ \mathrm s$。停止加热的时刻为 $15.0\ \mathrm s$，两者相减才是等待时间，约 $17.5\ \mathrm s$。`,
      ],
    ],
    215
  )

  examFigure(
    'P2026-四川-12',
    '用砝码给力敏薄膜标定，然后把传感器和 80 欧姆电阻串联',
    (i) => {
      if (i === 1)
        return (
          l(38, 73, 317, 73, edge, 2.4) +
          galv(128, 73, 'mA', 17) +
          res(234, 73, '80.0 Ω', 63, 'ochre', 0, -20) +
          label(128, 41, '表阻 10.0 Ω', edge) +
          brace(95, 106, 160, '0.30 V', blue, 22) +
          brace(188, 106, 285, '2.40 V', teal, 22) +
          brace(95, 146, 285, '总电压 2.70 V', edge, 24) +
          note('满偏时 30 mA，电流表本身也分压', i, 205)
        )
      if (i === 3) {
        const { axes, trace, lineAt, mark } = chart({
          x: 57,
          w: 208,
          y: 100,
          h: 109,
          hi: 600,
          bottom: 0,
          top: 30,
          vLabel: 'I/mA',
          hLabel: 'm/g',
          xt: [0, 165, 460, 600],
          yt: [5, 15.9, 26],
        })
        const cal = (m) => (4.5 + 0.10427836 * m) / (1 + 0.0022130474 * m)
        return (
          axes +
          trace(cal, 0, 600, teal) +
          [
            [165, 15.9],
            [460, 26],
          ]
            .map(([m, v], j) => lineAt(0, v, m, v) + lineAt(m, v, m, 0) + mark(m, v, j ? blue : brick, 4.5))
            .join('') +
          label(180, 25, '标定曲线示意', edge) +
          note('标定电流约 15.9 mA，对应质量约 165 g', i, 205)
        )
      }
      if (i === 2)
        return (
          sensorDivider({
            name: '160 Ω',
            base: '80 Ω',
            voltage: '6 V',
            topSense: false,
            cue: '2.00 V',
            cueY: 27,
          }) +
          label(248, 133, '4 V', teal) +
          note('测量电路里的电流为 25 mA', i, 205)
        )
      return (
        panel(87, 106, 184, 12, 'slate') +
        panel(98, 118, 162, 8, 'jade') +
        panel(84, 126, 190, 18, 'sand') +
        rail(50, 143, 258, 9) +
        panel(152, 65, 51, 41, 'slate') +
        panel(167, 55, 21, 10, 'slate') +
        label(179, 36, '砝码', edge) +
        label(74, 84, '均压板', ink) +
        l(80, 89, 105, 106, gray, 1.6) +
        p('M260 119H294V89', ink, 2.3) +
        p('M260 125H325V89', brick, 2.3) +
        socket(294, 89) +
        socket(325, 89) +
        label(178, 177, '柔性力敏薄膜', teal) +
        note('标定时记录每组砝码质量和毫安表示数', i, 205)
      )
    },
    [
      [
        '求标定时的分压',
        String.raw`用阻值较小的 $15\ \Omega$ 变阻器分压，减小负载变化的影响。用定值电阻调到满偏，测量支路电压约为 $0.030\times(80+10)=2.70\ \mathrm V$。换成传感器后保持滑片不动。`,
      ],
      [
        '切换到测量电路',
        String.raw`计算机测的是 $80\ \Omega$ 电阻两端电压。由 $I=2.00/80.0=0.0250\ \mathrm A$，传感器两端分得 $6.00-2.00=4.00\ \mathrm V$，故阻值为 $160\ \Omega$。`,
      ],
      [
        '回到标定条件',
        String.raw`把同一个电阻放回标定支路，电流约为 $2.70/(160+10)=15.9\ \mathrm{mA}$，对应 $165\ \mathrm g$，故 $F=0.165\times9.80\approx1.62\ \mathrm N$。同理，$460\ \mathrm g$ 对应 $26\ \mathrm{mA}$，反算阻值约 $93.8\ \Omega$。`,
      ],
    ],
    218
  )
  function cottonPress() {
    const fluff = (x, y) =>
      o(x, y, 11, white, edge, 1.4) +
      dot(x - 8, y, 6, white) +
      dot(x + 8, y, 6, white) +
      arc(x + 4, y + 2, 5, 25, 165, line, 1.8)
    return (
      panel(78, 42, 13, 126, 'slate') +
      panel(261, 42, 13, 126, 'slate') +
      panel(68, 35, 216, 9, 'slate') +
      panel(58, 168, 236, 10, 'slate') +
      rep(2, (j) => rep(7, (k) => fluff(105 + k * 23, 134 + j * 21))) +
      panel(92, 112, 168, 11, 'sand') +
      rep(4, (k) => r(107 + k * 41, 120, 12, 4, ink)) +
      g(176, 64, spring(0, 0, 48, 11, 7), 90) +
      panel(152, 57, 48, 8, 'slate') +
      panel(171, 18, 10, 40, 'slate') +
      panel(159, 13, 34, 8, 'slate') +
      panel(222, 55, 13, 57, 'ochre') +
      rep(10, (j) => l(222, 59 + j * 5, j % 5 ? 226 : 231, 59 + j * 5, ink, 1.2))
    )
  }
  examFigure(
    'P2026-广东-12',
    '螺杆压缩弹簧，使电极与棉花接触，测定一定压力下的电阻',
    (i) => {
      if (i === 1) {
        const { axes, trace } = chart({
          x: 201,
          w: 94,
          y: 101,
          h: 82,
          top: 1,
          bottom: 0,
          hLabel: 'x',
          vLabel: 'F',
        })
        return (
          rail(26, 153, 140, 7) +
          g(78, 81, spring(0, 0, 72, 12, 7), 90) +
          panel(49, 48, 59, 33, 'slate') +
          dash(41, 32, 137, 32, edge) +
          dim(131, 32, 131, 81, brick) +
          label(147, 62, 'x', brick, 16) +
          axes +
          trace((q) => q, 0, 1, teal) +
          label(261, 37, '斜率 k', teal) +
          label(91, 179, '静止后再读数', edge) +
          note('用原长减去受压后的长度，得到压缩量', i, 207)
        )
      }
      if (i === 2) {
        const d = (x, y, value, weight) =>
          ball(x, y, 20, 'slate') +
          o(x, y, 13, edge, white, 1) +
          t(x, y + 6, value, white, 16) +
          label(x, y + 40, weight, edge)
        return (
          d(78, 44, '2', '×10000') +
          d(180, 44, '9', '×1000') +
          d(282, 44, '0', '×100') +
          d(78, 129, '0', '×10') +
          d(180, 129, '0', '×1') +
          d(282, 129, '0', '×0.1') +
          note('电阻箱读数为 20000 Ω 加 9000 Ω', i, 207)
        )
      }
      if (i === 3)
        return (
          [62, 149]
            .map(
              (y, j) =>
                l(29, y, 333, y, edge, 2.3) +
                variable(79, y, j ? 'R₂' : 'R₁', 45) +
                res(154, y, 'R₀', 42, 'ochre') +
                galv(302, y, 'μA', 17) +
                (j ? res(230, y, 'R棉', 45, 'jade') : label(232, y - 17, '短接', edge))
            )
            .join('') + note('两次电流相同，串联部分的总电阻相同', i, 207)
        )
      return (
        cottonPress() +
        label(35, 75, '弹簧', edge) +
        l(55, 72, 160, 84, gray, 1.6) +
        label(313, 101, '压板', edge) +
        l(297, 103, 255, 116, gray, 1.6) +
        label(313, 149, '棉花', edge) +
        l(297, 146, 256, 146, gray, 1.6) +
        note('旋转螺杆调节弹簧对绝缘压板的作用力', i, 207)
      )
    },
    [
      [
        '标定弹簧',
        '每加一个砝码，等弹簧压缩量稳定后读数。平衡时弹力大小等于压力，由 $F=kx$，压力对压缩量图线的斜率就是劲度系数。',
      ],
      [
        '记录基准阻值',
        String.raw`闭合旁路开关，棉花被短接。把电流调到合适数值，按各旋钮的倍率计算，$R_1=2\times10000+9\times1000=29000\ \Omega$。`,
      ],
      [
        '用等电流替换',
        '保持规定压力，断开旁路使棉花接入，电流变小。减小电阻箱阻值使电流恢复。电源和其他串联电阻不变，所以 $R_1=R_2+R_c$，得到 $R_c=R_1-R_2$。',
      ],
    ],
    220
  )
  function beamGauges(bent = false) {
    const def = (u) => (bent ? -Math.sign(u) * 29 * (u / 118) ** 2 : 0)
    const strips = (u, j) => {
      const stretch = j === 1 || j === 4
      const sign = j < 3 ? -1 : 1
      return (
        g(
          180 + u,
          101 + def(u),
          panel(-24, sign * 9 - 4, 48, 8, bent ? (stretch ? 'clay' : 'jade') : 'ochre'),
          bent ? -12 : 0
        ) +
        label(
          180 + u,
          101 + def(u) + sign * 26 + 5,
          'R' + ['', '₁', '₂', '₃', '₄'][j] + (bent ? (stretch ? ' ↑' : ' ↓') : ''),
          bent ? (stretch ? brick : teal) : edge
        )
      )
    }
    return (
      panel(168, 84, 24, 49, 'slate') +
      curve((u) => [180 + u, 101 + def(u)], -118, 118, edge, 11) +
      strips(-51, 1) +
      strips(51, 2) +
      strips(-51, 3) +
      strips(51, 4) +
      normalI(62, 101 + def(-118), true, ink, 11) +
      normalI(298, 101 + def(118), false, ink, 11) +
      label(35, 106 + def(-118), 'ab', edge) +
      label(324, 106 + def(118), 'cd', edge) +
      label(180, 152, 'O', ink) +
      vec(123, 32, 241, 32, 'B', 182, 22, blue) +
      (bent ? arrow(62, 142, 62, 182, brick, 2.8) + arrow(298, 60, 298, 20, brick, 2.8) : '')
    )
  }
  examFigure(
    'P2026-浙江（1月）-16',
    '两根金属杆内电流相反，支架中央固定，四个应变片贴在悬梁上下表面',
    (i) => {
      if (i === 2)
        return (
          wire([
            [38, 97],
            [38, 45],
            [322, 45],
            [322, 149],
            [38, 149],
            [38, 97],
          ]) +
          [0, 1]
            .map(
              (j) =>
                res(
                  103,
                  45 + j * 104,
                  j ? 'R₃ = R₀ − ΔR' : 'R₁ = R₀ + ΔR',
                  56,
                  j ? 'jade' : 'clay',
                  0,
                  j ? 27 : -16
                ) +
                res(
                  254,
                  45 + j * 104,
                  j ? 'R₄ = R₀ + ΔR' : 'R₂ = R₀ − ΔR',
                  56,
                  j ? 'clay' : 'jade',
                  0,
                  j ? 27 : -16
                )
            )
            .join('') +
          l(180, 45, 180, 78, edge, 2.4) +
          l(180, 149, 180, 117, edge, 2.4) +
          socket(180, 78) +
          socket(180, 117) +
          label(164, 81, 'f') +
          label(164, 120, 'e') +
          label(99, 102, '电势高', brick) +
          label(262, 102, '电势低', blue) +
          label(21, 102, '+', brick, 17) +
          label(339, 102, '−', blue, 17) +
          note('两条支路的总电阻都为 2R₀，电流相同', i, 206)
        )
      return (
        beamGauges(!!i) +
        note(i ? '拉伸侧阻值增大，压缩侧阻值减小' : '沿杆看支架，叉号表示电流垂直纸面向里', i, 206)
      )
    },
    [
      [
        '先看弯曲方向',
        String.raw`由左手定则，ab 受力向下，cd 受力向上。左梁上表面和右梁下表面被拉长，$R_1$、$R_4$ 各增加 $\Delta R$。另两片受压，阻值各减小 $\Delta R$。`,
      ],
      [
        '比较两中点电势',
        String.raw`以右端为参考，比较 $R_4$ 和 $R_2$ 的分压，$U_{ef}=E(R_4-R_2)/(2R_0)=E\Delta R/R_0$。由 $\Delta R=\alpha B I_0l$，得 $B=R_0U_{ef}/(\alpha EI_0l)$。`,
      ],
    ],
    219
  )

  function hallSetup() {
    const mag = (y, down) =>
      panel(79, y, 98, 23, down ? 'clay' : 'azure') +
      panel(79, y + 23, 98, 23, down ? 'azure' : 'clay') +
      t(128, y + 17, down ? 'N' : 'S', white, 14) +
      t(128, y + 40, down ? 'S' : 'N', white, 14)
    return (
      mag(22, true) +
      mag(139, false) +
      arrow(53, 167, 53, 34, edge, 1.8, 8) +
      label(53, 24, 'z') +
      panel(90, 98, 76, 11, 'jade') +
      l(166, 103, 262, 103, ink, 7) +
      l(166, 103, 262, 103, orange, 4) +
      panel(258, 69, 9, 37, 'slate') +
      panel(248, 34, 29, 46, 'slate') +
      panel(254, 18, 17, 20, 'ochre') +
      label(277, 128, '铜杆', edge) +
      label(221, 162, '霍尔元件', teal) +
      l(220, 147, 155, 111, teal, 1.5)
    )
  }
  function micrometer11() {
    const x0 = 41,
      h = 16,
      cut = x0 + h * 11.35
    return (
      r(26, 44, cut - 26, 105, ice) +
      l(26, 96, cut, 96, ink, 1.9) +
      rep(23, (j) => l(x0 + (h * j) / 2, 96, x0 + (h * j) / 2, j % 2 ? 81 : j % 10 ? 112 : 119, ink, 1.55)) +
      [0, 5, 10].map((q) => label(x0 + h * q, 136, q, ink)).join('') +
      r(cut, 26, 87, 142, ivory) +
      l(cut, 26, cut, 168, ink, 2.4) +
      rep(15, (j) =>
        l(
          cut,
          26 + j * 10,
          cut + ((j - 2) % 5 ? 23 : 36),
          26 + j * 10,
          j === 7 ? brick : edge,
          j === 7 ? 2.6 : 1.5
        )
      ) +
      [40, 35, 30].map((q, j) => label(cut + 56, 51 + j * 50, q, j === 1 ? brick : ink)).join('') +
      label(115, 27, '固定刻度 11 mm', blue) +
      label(165, 186, '35.0 × 0.01 mm', brick, 15)
    )
  }
  examFigure(
    'P2026-湖南-12',
    '两个磁体同极相对，测微器带动霍尔元件沿竖直方向移动',
    (i) => {
      if (i === 1)
        return (
          panel(77, 70, 198, 58, 'jade') +
          wire([
            [41, 99],
            [77, 99],
          ]) +
          wire([
            [275, 99],
            [288, 99],
          ]) +
          label(42, 85, 'a') +
          label(285, 85, 'b') +
          arrow(103, 99, 144, 99, ink, 2.5) +
          label(117, 91, 'I', ink) +
          normalI(176, 99, false, ink, 11) +
          label(201, 104, 'B', ink) +
          wire(
            [
              [176, 70],
              [176, 34],
              [325, 34],
              [325, 161],
              [176, 161],
              [176, 128],
            ],
            blue,
            2.4
          ) +
          joint(176, 70, blue) +
          joint(176, 128, blue) +
          galv(325, 61, 'mV', 17, blue) +
          label(162, 59, 'c', blue) +
          label(162, 145, 'd', blue) +
          label(80, 31, '俯视示意', edge) +
          note('磁场垂直元件平面，测横向的霍尔电压', i, 216)
        )
      if (i === 2) return micrometer11() + note('先读固定刻度，再把可动刻度的读数加上去', i, 216)
      if (i === 3) {
        const pts = [
          [9, 11.67],
          [16, 11.96],
          [25, 12.302],
          [35, 12.633],
          [42, 12.952],
          [48, 13.27],
          [57, 13.594],
          [67, 13.93],
          [74, 14.246],
          [81, 14.585],
        ]
        const { axes, trace, lineAt, mark } = chart({
          x: 62,
          w: 214,
          y: 105,
          h: 122,
          hi: 94,
          bottom: 11,
          top: 15,
          base: 11,
          vLabel: 'z/mm',
          hLabel: 'U/mV',
          xt: [0, 20, 40, 60, 80],
          yt: [11, 12.15, [13.7, '13.70'], 15],
        })
        return (
          axes +
          trace((q) => 11.375 + 0.03875 * q, 0, 93, teal, 2) +
          pts.map(([u, z]) => mark(u, z, blue, 3.2)).join('') +
          [
            [20, 12.15],
            [60, 13.7],
          ]
            .map(([u, z]) => lineAt(u, 11, u, z) + lineAt(u, z, 0, z) + mark(u, z, brick, 4))
            .join('') +
          label(225, 24, '按配套解析估读', edge) +
          note('两次位置相减，消去零电压时的读数', i, 216)
        )
      }
      return hallSetup() + note('铜杆的位移等于霍尔元件的位移', i, 216)
    },
    [
      [
        '选取测量端',
        String.raw`a、b 连接工作电流。霍尔电压方向同时垂直于电流和磁场，故毫伏表接 c、d。题表量程为 $100\ \mathrm{mV}$，指针在正中间，读 $50\ \mathrm{mV}$。`,
      ],
      [
        '读零场位置',
        String.raw`霍尔电压调到零时，测微器已露出 $11\ \mathrm{mm}$，下一条半毫米线尚未露出。可动刻度读 $35.0$ 格，合计 $11.000+0.350=11.350\ \mathrm{mm}$。`,
      ],
      [
        '查前后位置',
        String.raw`按配套解析的图上估读值，$20\ \mathrm{mV}$、$60\ \mathrm{mV}$ 分别对应约 $12.15\ \mathrm{mm}$、$13.70\ \mathrm{mm}$。位移为两位置之差，约 $1.55\ \mathrm{mm}$。画线和估读会带来小幅差异。`,
      ],
    ],
    229
  )
  function nestedCoils(explain = false) {
    if (explain) {
      // 轴向剖面，长回路穿过两组线圈，短回路只穿过外线圈。
      const body = [-1, 1]
        .map((s) => {
          const axis = 169
          return (
            ellipse(axis + s * 64, 105, 55, 87, 'none', blue, 2.1) +
            ellipse(axis + s * 73, 125, 22, 47, 'none', brick, 2.2) +
            rep(5, (j) => ball(axis + s * 72, 99 + j * 14, 5, 'ochre')) +
            rep(6, (j) => ball(axis + s * 36, 39 + j * 14, 5, 'jade')) +
            arrow(axis + s * 9, 113, axis + s * 9, 89, blue, 2.1) +
            arrow(axis + s * 95, 115, axis + s * 95, 135, brick, 2.1)
          )
        })
        .join('')
      return (
        body +
        label(167, 26, 'L₂', teal) +
        label(322, 121, '漏磁', brick) +
        l(286, 116, 259, 106, brick, 1.3) +
        label(36, 155, 'L₁', edge) +
        label(286, 29, '轴向剖面', edge)
      )
    }
    return (
      wireCoil(170, 42, 95, 21, 8) +
      wireCoil(170, 86, 86, 41, 7) +
      label(114, 63, 'L₂', edge, 16) +
      label(104, 170, 'L₁', edge, 16) +
      arrow(218, 80, 218, 37, teal) +
      label(236, 56, 'x', teal, 16) +
      label(70, 117, '1200 匝', edge) +
      label(285, 122, '2300 匝', edge) +
      l(98, 113, 128, 109, gray, 1.3) +
      l(284, 108, 190, 59, gray, 1.3)
    )
  }
  examFigure(
    'P2026-福建-13',
    '两个空芯线圈同轴嵌套，移动内线圈并测量其感应电压',
    (i) => {
      if (i === 1)
        return (
          scaleDial(
            183,
            177,
            128,
            50,
            5,
            19.5,
            'V~',
            [
              [0, '0'],
              [10, '2'],
              [20, '4'],
              [30, '6'],
              [40, '8'],
              [50, '10'],
            ],
            113
          ) +
          label(244, 127, '10 V 挡', teal) +
          note('读交流电压刻度，每小格为 0.2 V', i, 204)
        )
      if (i === 3) {
        const { axes, trace, mark } = chart({
          x: 48,
          w: 231,
          y: 98,
          h: 116,
          hi: 8,
          top: 5,
          bottom: 0,
          xt: [0, 1, 2, 3, 4, 5, 6, 7],
          yt: [1, 2, 3, 4, 5],
          vLabel: 'U₂/V',
          hLabel: 'x/cm',
        })
        return (
          axes +
          trace((u) => 3.9 - (11.4 * u) / 28, 0, 7.5, teal) +
          [3.4, 3.1, 2.7, 2.4, 1.9, 1.4, 1].map((v, j) => mark(j + 1, v, blue, 3.8)).join('') +
          label(226, 40, '测量区间内近似线性', edge) +
          note('同样的位移变化，对应近似相同的电压变化', i, 204)
        )
      }
      return (
        nestedCoils(!!i) +
        note(i ? '有些磁感线没有同时穿过两组线圈' : 'L₁ 接交流电源，测 L₂ 的感应电压', i, 204)
      )
    },
    [
      [
        '选择交流电压挡',
        String.raw`把外线圈和开关接到电源的交流输出端。多用电表跨接内线圈两端，量程由大到小选择。最终用交流 $10\ \mathrm V$ 挡，指针略低于 $4.0\ \mathrm V$，估读约 $3.9\ \mathrm V$。`,
      ],
      [
        '理解漏磁',
        '两线圈没有闭合铁芯。一部分磁通只穿过外线圈，穿过内线圈的磁通变化较小，故电压比低于理想变压器的匝数比。内线圈抽出时，感应电压进一步减小。',
      ],
      [
        '检验标定图',
        '七个点大致分布在一条下降的直线附近。画出兼顾各点的直线，在实验范围内可按电压变化求位移。初始位置已经有感应电压，拟合线无需通过原点。',
      ],
    ],
    217
  )

  function levelWarning(solved) {
    return (
      wire([
        [75, 61],
        [75, 102],
        [285, 102],
        [285, 61],
      ]) +
      panel(130, 26, 100, 40, 'slate') +
      t(180, 51, '控制开关', white, 15) +
      wire([
        [75, 61],
        [75, 46],
        [130, 46],
      ]) +
      wire([
        [285, 61],
        [285, 46],
        [230, 46],
      ]) +
      wire([
        [75, 102],
        [75, 158],
        [113, 158],
      ]) +
      wire([
        [129, 158],
        [285, 158],
        [285, 102],
      ]) +
      source(121, 158, true, 0, false) +
      res(216, 158, 'R₂', 52, 'ochre') +
      joint(75, 102) +
      joint(285, 102) +
      label(59, 106, 'a') +
      label(303, 106, 'b') +
      (solved
        ? sensorMark(180, 102, '', 55) + label(238, 88, 'R₁ ↓', teal)
        : res(180, 102, 'R₁', 58, 'ochre')) +
      label(97, 178, 'E')
    )
  }
  examFigure(
    'P2022-北京-13',
    '水位预警开关检测串联电阻 R₁ 两端的电压',
    (i) => {
      if (i === 2) {
        const { axes, trace, lineAt, mark, X, Y } = chart({
          x: 48,
          y: 100,
          h: 109,
          w: 237,
          hi: 5,
          top: 1,
          bottom: 0,
          hLabel: 'R₁',
          vLabel: 'Uₐᵦ',
          yt: [[0.38, 'U₂']],
        })
        return (
          axes +
          trace((q) => q / (q + 1.9), 0, 5, blue) +
          trace((q) => q / (q + 4.5), 0, 5, teal) +
          lineAt(0, 0.38, 5, 0.38) +
          mark((19 / 31) * 1.9, 0.38, blue, 4.5) +
          mark((19 / 31) * 4.5, 0.38, teal, 4.5) +
          lineAt((19 / 31) * 1.9, 0, (19 / 31) * 1.9, 0.38) +
          lineAt((19 / 31) * 4.5, 0, (19 / 31) * 4.5, 0.38) +
          arrow(X((19 / 31) * 1.9), 141, X((19 / 31) * 4.5), 141, brick) +
          label(222, 37, 'R₂ 较小', blue) +
          label(250, 137, 'R₂ 较大', teal) +
          label(139, 177, '临界 R₁ 增大', brick) +
          note('电压阈值固定，临界电阻越大，水位越低', i, 205)
        )
      }
      return (
        levelWarning(!!i) +
        note(i ? '高水位时分压降低，R₁ 应随水位升高而减小' : '高于 U₁ 报低水位，低于 U₂ 报高水位', i, 205)
      )
    },
    [
      [
        '识别传感器',
        '水位越高，传感器阻值越小。高水位时检测电压也要变小。由 $U_{ab}=ER_1/(R_1+R_2)$，分压随 $R_1$ 同向变化，所以传感器是 $R_1$。正常水位对应两阈值之间，$U_1>U_2$。',
      ],
      [
        '保持报警电压不变',
        '在高水位报警的临界处，$R_1/R_2=U_2/(E-U_2)$ 固定。增大定值电阻 $R_2$，报警时所需的 $R_1$ 也更大。传感器受压更小，对应的水位反而更低。',
      ],
    ],
    218
  )
  function movingMeter(x, y, n) {
    return g(
      x,
      y,
      panel(-49, -46, 98, 86, 'slate') +
        r(-41, -38, 82, 53, ivory) +
        arc(0, 5, 32, 220, 320, edge, 2) +
        rep(11, (k) =>
          l(...xy(0, 5, 32, 220 + 10 * k), ...xy(0, 5, k === 5 ? 40 : 36, 220 + 10 * k), edge, 1.1)
        ) +
        arrow(0, 5, -16, -22, brick, 2.5, 7) +
        dot(0, 5, 4, ink) +
        socket(-29, 27, 'slate') +
        socket(29, 27, 'clay') +
        t(0, 32, n, white, 15)
    )
  }
  examFigure(
    'P2022-浙江（6月）-18',
    '滑动变阻器的滑片 P 与 A 端给负载和电压表供电',
    (i) => {
      if (i === 1)
        return (
          scaleDial(
            177,
            178,
            127,
            40,
            5,
            25,
            'V',
            [
              [0, '−1'],
              [10, '0'],
              [20, '1'],
              [30, '2'],
              [40, '3'],
            ],
            103
          ) +
          label(257, 140, '小量程', teal) +
          note('取 3 V 接线柱，按每小格 0.10 V 估读', i, 206)
        )
      if (i === 2) {
        const { axes, trace } = chart({
          x: 43,
          w: 227,
          y: 96,
          h: 115,
          hi: 1,
          bottom: 0,
          top: 3,
          hLabel: 'x/L',
          vLabel: 'U/V',
          xt: [0, 0.2, 0.4, 0.6, 0.8, 1],
          yt: [1, 2, 3],
        })
        return (
          axes +
          trace((u) => (3 * u) / (1 + u * (1 - u)), 0, 1, blue) +
          trace((u) => (3 * u) / (1 + 0.1 * u * (1 - u)), 0, 1, teal) +
          label(121, 46, 'Ⅱ · 100 Ω', teal) +
          label(218, 132, 'Ⅰ · 10 Ω', blue) +
          note('负载电阻越大，曲线越接近过原点的直线', i, 206)
        )
      }
      if (i === 3)
        return (
          movingMeter(88, 93, 'G₁') +
          movingMeter(272, 93, 'G₂') +
          p('M59 120V157H301V120', edge, 2.4) +
          p('M117 120V140H243V120', brick, 2.4) +
          label(88, 28, '晃动', brick) +
          label(272, 28, '静止', teal) +
          arrow(150, 79, 211, 79, teal, 2.4) +
          label(88, 181, '产生感应电流', brick) +
          label(270, 181, '线圈受安培力', teal) +
          note('两表以导线相连，第二只表也向左偏转', i, 206)
        )
      return (
        wire([
          [55, 81],
          [55, 35],
          [141, 35],
          [141, 162],
          [55, 162],
          [55, 97],
        ]) +
        source(55, 89, true, 90, false) +
        res(141, 99, '', 92, 'slate', 90) +
        arrow(198, 95, 150, 95, teal) +
        wire([
          [198, 95],
          [198, 35],
          [304, 35],
          [304, 162],
          [141, 162],
        ]) +
        label(217, 83, 'R') +
        wire([
          [244, 35],
          [244, 162],
        ]) +
        res(244, 94, '', 46, 'ochre', 90) +
        arrow(225, 114, 263, 73, teal) +
        galv(304, 94, 'V') +
        joint(244, 35) +
        joint(244, 162) +
        joint(141, 162) +
        label(35, 94, 'E') +
        label(164, 38, 'B') +
        label(165, 182, 'A') +
        label(178, 80, 'P') +
        label(110, 97, 'R₀') +
        note('AP 的长度为 x，AB 总长为 L', i, 206)
      )
    },
    [
      [
        '看电压表量程',
        String.raw`电压表要和负载并联，实物接线补上 af、fd、ce。电源为两节干电池，接 $3\ \mathrm V$ 量程。指针在 $1$ 与 $2$ 正中，读数为 $1.50\ \mathrm V$。`,
      ],
      [
        '比较负载效应',
        String.raw`电阻 R 与 AP 段并联。将 R 从 $10\ \Omega$ 换成 $100\ \Omega$，并联后的阻值更接近 AP 段本身，输出更接近线性，图线选Ⅱ。在额定电流允许的条件下，宜取 $R_0<R$。`,
      ],
      [
        '另看两表实验',
        '晃动第一只表，线圈在磁场中运动，产生感应电流，相当于发电机。电流经导线进入第二只表，磁场对通电线圈施加安培力，使指针偏转，相当于电动机。',
      ],
    ],
    219
  )
  function solarDeck(x, y, tilt = 0, lit = false) {
    return g(
      x,
      y,
      panel(-116, -8, 232, 16, 'azure') +
        rep(8, (k) => r(-107 + k * 28, -4, 22, 8, k % 2 ? blue : edge)) +
        panel(-4, -94, 8, 86, 'slate') +
        panel(-51, -16, 24, 9, lit ? 'ochre' : 'jade') +
        panel(26, -16, 24, 9, 'jade') +
        label(-41, -25, 'Rɢ₁', edge) +
        label(39, -25, 'Rɢ₂', edge) +
        panel(-16, 8, 32, 30, 'slate') +
        ball(0, 23, 9, 'ochre'),
      tilt
    )
  }
  examFigure(
    'P2024-广东-12',
    '电池板上半透明隔板两边各有一只相同的光敏电阻',
    (i) => {
      if (i === 1)
        return (
          scaleDial(
            173,
            177,
            127,
            30,
            5,
            16.3,
            'V',
            [
              [0, '0'],
              [10, '1'],
              [20, '2'],
              [30, '3'],
            ],
            110
          ) +
          label(245, 121, 'V₁', edge) +
          label(271, 151, 'U₂ = 1.17 V', teal) +
          note('测试中 Rɢ₁ 受光较弱，对应较大的分压', i, 209)
        )
      if (i === 2)
        return (
          area(
            [
              [180, 49],
              [230, 137],
              [180, 137],
            ],
            line
          ) +
          rep(3, (j) => arrow(41 + j * 32, 30, 85 + j * 32, 106, rust, 2.4)) +
          solarDeck(180, 143, 0, true) +
          arcArrow(180, 143, 102, -13, -43, brick, 2.8) +
          label(259, 31, 'U₁ < U₂', blue, 16) +
          label(293, 65, '逆时针', brick) +
          note('跟踪时第一只受光强，电池板向左侧光源转动', i, 209)
        )
      if (i === 3)
        return (
          solarDeck(180, 148, -30) +
          rep(2, (j) => g(180, 148, arrow(-39 + 78 * j, -104, -39 + 78 * j, -46, rust), -30)) +
          label(261, 47, 'U₁ = U₂', teal, 16) +
          note('隔板两侧受光相同，达到停止条件', i, 230)
        )
      return (
        solarDeck(180, 138) +
        label(256, 54, '半透明隔板', edge) +
        l(218, 60, 184, 75, gray, 1.5) +
        label(95, 177, '太阳能电池板', blue) +
        label(260, 178, '电动机转轴', edge) +
        note('两只光敏电阻串联，分别测电压', i, 209)
      )
    },
    [
      [
        '用一次测试判断趋势',
        String.raw`先把滑片放在 b 端，使检测支路从零电压起调。用 $3\ \mathrm V$ 挡读得 $U_1\approx1.63\ \mathrm V>U_2$。两电阻串联，电流相同。第一次测试中第一只受光弱，分压大，故光弱时电阻大。`,
      ],
      [
        '看跟踪时的分压',
        '跟踪时条件变了。现在 $U_1<U_2$，说明第一只电阻更小，受光更强。按图中位置，光源偏向左侧，电池板应逆时针转动。',
      ],
      [
        '找到停止条件',
        '当电池板正对光源，光线平行于隔板。两只相同的光敏电阻受到一样强的光，电阻相等，故 $U_1=U_2$，此时电动机停止。',
      ],
    ],
    245
  )
  function diodeLamp(x, y, forward = true) {
    const colour = forward ? brick : edge
    return g(
      x,
      y,
      area(
        [
          [-11, -10],
          [11, -10],
          [0, 9],
        ],
        colour
      ) +
        l(-12, 10, 12, 10, colour, 2.5) +
        arrow(12, -5, 24, -17, colour, 1.8, 6) +
        arrow(14, 5, 26, -7, colour, 1.8, 6)
    )
  }
  examFigure(
    'P2024-河北-12',
    '用指针式多用电表检验发光二极管两端，另以光敏电阻检测照度',
    (i) => {
      if (i === 1)
        return (
          wire([
            [57, 74],
            [57, 42],
            [172, 42],
          ]) +
          wire([
            [188, 42],
            [288, 42],
            [288, 140],
            [182, 140],
          ]) +
          wire([
            [162, 140],
            [57, 140],
            [57, 74],
          ]) +
          source(180, 42, true) +
          label(181, 75, '表内电源', edge) +
          socket(57, 140, 'slate') +
          socket(288, 140, 'clay') +
          g(172, 140, diodeLamp(0, 0, false), 90) +
          label(57, 110, '黑表笔', ink) +
          label(289, 110, '红表笔', brick) +
          label(57, 164, 'M', edge) +
          label(289, 164, 'N', brick) +
          label(171, 107, '反向截止', edge) +
          note('黑表笔电势高，接 M 却不通，M 为负极', i, 205)
        )
      if (i === 2) {
        const { axes, trace } = chart({
          x: 51,
          w: 201,
          y: 102,
          h: 110,
          hi: 3,
          top: 10,
          bottom: 0,
          vLabel: 'I/mA',
          hLabel: 'U/V',
          xt: [0, 1, 2, 3],
          yt: [2, 4, 6, 8, 10],
        })
        return (
          axes +
          [2.9, 1.15, 0.45]
            .map(
              (k, j) =>
                trace((u) => k * u, 0, 3, [teal, blue, brick][j]) +
                label(306, 154 - 33 * k, ['较强光', '中间', '较弱光'][j], [teal, blue, brick][j])
            )
            .join('') +
          label(195, 26, '按配套解析的光照顺序', edge) +
          note('同一电压下，电流越大，阻值越小', i, 205)
        )
      }
      if (i === 3)
        return (
          wire([
            [71, 165],
            [71, 36],
            [293, 36],
            [293, 56],
          ]) +
          wire([
            [293, 76],
            [293, 94],
            [256, 112],
          ]) +
          wire([
            [256, 132],
            [293, 152],
            [293, 165],
            [71, 165],
          ]) +
          l(256, 94, 256, 150, ink, 3.3) +
          l(71, 120, 256, 120, edge, 2.2) +
          joint(71, 120) +
          arrow(276, 143, 293, 152, edge, 2.1, 7) +
          diodeLamp(293, 66, true) +
          res(71, 76, '', 42, 'jade', 90) +
          res(71, 141, '', 32, 'ochre', 90) +
          arrow(20, 163, 67, 125, teal, 2.4) +
          label(44, 118, 'R₁', teal) +
          label(112, 81, 'Rɢ', edge) +
          label(212, 103, 'b') +
          label(314, 151, 'e') +
          label(244, 64, 'LED', brick) +
          label(186, 24, '+3 V', edge) +
          label(184, 184, '0 V', edge) +
          note('报警照度下仍未导通，需提高 b 点电势', i, 205)
        )
      return (
        panel(101, 21, 146, 79, 'slate') +
        r(113, 30, 122, 46, ivory) +
        arc(174, 105, 65, 219, 321, edge, 2.2) +
        arrow(174, 73, 137, 52, brick, 2.2) +
        label(126, 49, '∞', edge, 16) +
        label(221, 54, '0') +
        t(174, 94, 'Ω ×10 k', white, 13) +
        p('M131 99V146H163', ink, 2.5) +
        p('M217 99V146H185', brick, 2.5) +
        ball(174, 137, 12, 'slate') +
        l(167, 143, 163, 146, ink, 2.2) +
        l(181, 143, 185, 146, ink, 2.2) +
        label(86, 147, '黑接 M', ink) +
        label(269, 147, '红接 N', brick) +
        label(174, 175, '调换表笔后，指针明显右偏', edge) +
        note('比较正反接时的电阻', i, 205)
      )
    },
    [
      [
        '先判二极管极性',
        '指针式欧姆表的黑表笔接内部电源正极。黑接 M 时示数接近无穷大，表明二极管反向截止，所以 M 是负极。',
      ],
      [
        '比较伏安图线',
        '要从零起调，分压电路中 $L_1$、$L_2$ 接 A，$L_3$ 接 C 或 D。整理卷曲线编号与文字给出的强弱次序有出入。按配套解析，光越强，$I$ 对 $U$ 的斜率越大，电阻越小。',
      ],
      [
        '改变基极电势',
        '在三极管刚导通前，忽略基极电流。$R_1$ 与光敏电阻串联，增大 $R_1$ 可增大它的分压，从而提高基极相对发射极的电压，调到发光二极管刚好亮起。',
      ],
    ],
    218
  )

  function thermostat(y, hot) {
    const arm = hot ? y + 17 : y - 17
    return g(
      0,
      0,
      wire([
        [64, y - 24],
        [64, y],
        [140, arm],
      ]) +
        joint(64, y) +
        l(64, y, 140, arm, rust, 4) +
        socket(140, y - 17) +
        socket(140, y + 17) +
        l(140, y - 17, 200, y - 17, edge, 2.5) +
        socket(200, y - 17) +
        res(271, y - 17, '', 77, hot ? 'slate' : 'clay') +
        wire([
          [200, y - 17],
          [231, y - 17],
        ]) +
        wire([
          [310, y - 17],
          [327, y - 17],
          [327, y - 43],
          [239, y - 43],
        ]) +
        wire([
          [193, y - 43],
          [64, y - 43],
          [64, y],
        ]) +
        label(216, y - 39, '交流', edge, 13) +
        label(157, y - 3, 'a') +
        label(161, y + 22, 'b') +
        label(215, y - 4, 'c') +
        label(91, y + 31, hot ? '温度较高' : '温度较低', hot ? brick : blue) +
        label(267, y + 22, hot ? '停止加热' : '加热中', hot ? edge : brick)
    )
  }
  examFigure(
    'P2025-河南-11',
    '热敏电阻随保温箱内温度变化，电磁铁通过触点控制加热',
    (i) => {
      if (i === 1)
        return (
          thermostat(66, false) +
          thermostat(164, true) +
          note('接 a 时，温度过高会让衔铁离开加热触点', i, 223)
        )
      if (i === 2) {
        const bar = (q, y, temperature) => {
          const w = q * 0.79
          return (
            r(78, y, 310 * 0.79 - w, 30, teal) +
            r(78 + 310 * 0.79 - w, y, w, 30, blue) +
            label(43, y + 20, temperature + ' ℃', edge) +
            t(78 + (310 * 0.79 - w) / 2, y + 20, 310 - q + ' Ω', white, 14) +
            t(78 + 310 * 0.79 - w / 2, y + 20, q + ' Ω', white, 14)
          )
        }
        return (
          label(131, 32, '热敏电阻', teal) +
          label(260, 32, '电阻箱', blue) +
          bar(130, 61, 50) +
          bar(210, 122, 100) +
          brace(78, 171, 78 + 310 * 0.79, '两者之和都是 310 Ω', edge, 21) +
          note('达到同一动作电流，控制电路总电阻相同', i, 223)
        )
      }
      const { axes, trace, lineAt, mark } = chart({
        x: 57,
        w: 233,
        y: 115,
        h: 127,
        hi: 162,
        top: 220,
        bottom: 0,
        xt: [0, 50, 100, 150],
        yt: [60, 100, 180],
        vLabel: 'R/Ω',
        hLabel: 't/℃',
      })
      return (
        axes +
        trace((t) => 20 + 320 * Math.pow(0.5, t / 50), 35, 158, teal) +
        [
          [50, 180],
          [100, 100],
          [150, 60],
        ]
          .map(([x, y]) => lineAt(0, y, x, y) + lineAt(x, y, x, 0) + mark(x, y, teal, 4))
          .join('') +
        label(217, 37, '热敏电阻特性', edge) +
        note('电流低于动作值接 a，高于动作值接 b', i, 223)
      )
    },
    [
      [
        '让温度升高时断电',
        '图线弯曲，阻值随温度升高而非线性减小。控制电流变大，衔铁从 a 转到 b。要让保温箱升温到设定值后停止加热，电热丝的 c 端应接上触点 a。',
      ],
      [
        '补回减少的电阻',
        String.raw`原电阻箱读数为 $1\times100+3\times10=130.0\ \Omega$。温度由 $50$ 升至 $100\ ^\circ\mathrm C$ 时，热敏电阻从 $180$ 降到 $100\ \Omega$。为保持动作电流不变，电阻箱应增至 $210.0\ \Omega$。`,
      ],
    ],
    236
  )
  examFigure(
    'P2025-海南-7',
    '控制开关监测 R₁ 两端的电压，照度降低到指定值时自动亮灯',
    (i) => {
      if (i === 1) {
        const { axes, stroke, mark, lineAt } = chart({
          x: 50,
          w: 188,
          y: 98,
          h: 127,
          lo: 0.6,
          hi: 1.2,
          top: 29,
          bottom: 16,
          base: 16,
          xt: [0.6, 0.8, [1, '1.0'], 1.2],
          yt: [18, 20, 23, 28],
          hLabel: '照度/lx',
          vLabel: 'R/kΩ',
        })
        const pts = [
          [0.6, 28],
          [0.8, 23],
          [1, 20],
          [1.2, 18],
        ]
        return (
          axes +
          stroke(pts, teal) +
          pts.map(([x, y]) => mark(x, y, x === 1 ? brick : teal, 4)).join('') +
          lineAt(0.6, 20, 1, 20) +
          lineAt(1, 16, 1, 20) +
          arrow(289, 78, 197, 78, blue) +
          label(243, 62, '照度减小', blue) +
          note('变暗时阻值增大，取它两端的电压才会上升', i, 202)
        )
      }
      if (i === 2)
        return (
          brace(44, 53, 317, '总电压 3 V', edge, -20) +
          r(44, 69, 182, 39, teal) +
          r(226, 69, 91, 39, blue) +
          t(135, 94, 'R₁ 分得 2 V', white, 15) +
          t(271, 94, 'R₂ · 1 V', white, 14) +
          brace(44, 123, 226, '20 kΩ', teal, 22) +
          brace(226, 123, 317, '10 kΩ', blue, 22) +
          note('串联电流相同，电阻之比等于电压之比', i, 202)
        )
      return (
        wire([
          [279, 89],
          [279, 40],
          [145, 40],
          [145, 154],
          [279, 154],
          [279, 105],
        ]) +
        source(279, 97, true, 90, false) +
        label(321, 102, '3 V') +
        res(215, 40, 'R₂', 46, 'ochre') +
        res(145, 97, '', 44, 'ochre', 90) +
        label(176, 102, 'R₁') +
        wire([
          [145, 63],
          [85, 63],
          [85, 77],
        ]) +
        wire([
          [145, 131],
          [85, 131],
          [85, 117],
        ]) +
        panel(43, 76, 83, 42, 'slate') +
        t(84, 102, '控制开关', white, 14) +
        joint(145, 63) +
        joint(145, 131) +
        label(117, 55, '1') +
        label(117, 151, '2') +
        note('照度降至 1.0 lx 时，检测电压升至 2 V', i, 202)
      )
    },
    [
      [
        '识别光敏电阻',
        String.raw`表中照度越低，光敏电阻越大。题目还要求变暗时检测电压升高，故被检测的 $R_1$ 应为光敏电阻。在触发照度 $1.0\ \mathrm{lx}$ 处，查得 $R_1=20\ \mathrm{k\Omega}$。`,
      ],
      [
        '分配电源电压',
        String.raw`$R_1$ 分得 $2\ \mathrm V$，定值电阻 $R_2$ 分得余下的 $1\ \mathrm V$。两电阻串联，故 $R_2=R_1\times1/2=10\ \mathrm{k\Omega}$。`,
      ],
    ],
    215
  )
  function loadSample(show) {
    return (
      area(
        [
          [71, 83],
          [118, 53],
          [285, 53],
          [238, 83],
        ],
        ice
      ) +
      area(
        [
          [238, 83],
          [285, 53],
          [285, 112],
          [238, 142],
        ],
        show ? teal : blue
      ) +
      panel(71, 82, 167, 60, 'slate') +
      poly(
        [
          [71, 83],
          [118, 53],
          [285, 53],
          [285, 112],
          [238, 142],
          [238, 83],
          [285, 53],
        ],
        ink,
        2.1
      ) +
      rep(7, (k) => r(83 + k * 21, 95 + (k % 3) * 11, 7, 4, gray)) +
      brace(71, 158, 238, 'a', edge, 21) +
      l(240, 70, 282, 42, edge, 1.5) +
      label(253, 46, 'b', edge, 16) +
      dim(303, 53, 303, 112, edge) +
      label(320, 88, 'c', edge, 16) +
      (show ? vec(26, 114, 66, 114, 'I', 32, 97, brick) + label(171, 34, '截面积 S = bc', teal) : '')
    )
  }
  examFigure(
    'P2025-湖南-12',
    '电流沿长方体导电水泥块的长度方向通过，改变上表面承受的压力',
    (i) => {
      if (i === 2) {
        const { axes, trace } = chart({
          x: 36,
          y: 92,
          w: 111,
          h: 87,
          hi: 1,
          top: 1,
          bottom: 0,
          hLabel: 'F',
          vLabel: 'ρ',
        })
        return (
          axes +
          trace((q) => 0.69 * Math.exp(-1.35 * q) + 0.22, 0, 1, brick) +
          label(91, 165, '几何尺寸不变', edge) +
          split(182, 26, 139) +
          wire([
            [211, 26],
            [211, 176],
          ]) +
          socket(211, 26) +
          socket(211, 176) +
          res(211, 68, '', 47, 'jade', 90) +
          res(211, 131, '', 44, 'ochre', 90) +
          wire([
            [211, 101],
            [295, 101],
            [295, 158],
            [211, 158],
          ]) +
          joint(211, 101) +
          joint(211, 158) +
          label(257, 69, 'R₁ ↓', teal) +
          label(247, 136, 'R₂', edge) +
          panel(274, 115, 43, 32, 'clay') +
          t(295, 135, '警', white, 14) +
          note('压力增大，R₁ 减小，R₂ 分压增大', i, 206)
        )
      }
      if (i === 3) {
        const { axes, trace, lineAt, mark } = chart({
          x: 53,
          w: 235,
          h: 125,
          y: 101,
          hi: 3,
          top: 1,
          bottom: 0,
          yt: [[0.54, '3 V']],
          xt: [
            [0.935, 'F₀'],
            [1.82, 'F₁'],
          ],
          hLabel: 'F',
          vLabel: 'U₂',
        })
        const rise = (u) => 1 - 0.76 * Math.exp(-0.54 * u)
        return (
          axes +
          trace(rise, 0, 3, blue) +
          trace((u) => (0.54 * rise(u)) / rise(1.82), 0, 3, teal) +
          lineAt(0, 0.54, 2.7, 0.54) +
          [0.935, 1.82].map((u, j) => lineAt(u, 0, u, 0.54) + mark(u, 0.54, j ? teal : blue, 4.5)).join('') +
          label(201, 26, '原电源', blue) +
          label(268, 119, '电动势降低后', teal) +
          note('同一报警电压要到更大压力时才能达到', i, 206)
        )
      }
      return (
        loadSample(!!i) +
        (i ? '' : rep(3, (j) => arrow(147 + j * 37, 22, 147 + j * 37, 61, brick, 2.5))) +
        note(i ? '长度取沿电流的 a，截面积取垂直电流的面' : '这块导电水泥用作感压元件', i, 206)
      )
    },
    [
      [
        '先辨认电流方向',
        String.raw`欧姆挡读得 $8\times1000=8000\ \Omega$。电流表内阻相对较小，选电流表内接。电流沿长度 $a$ 方向，截面积为 $bc$，由 $R=\rho a/(bc)$ 得 $\rho=Rbc/a$。`,
      ],
      [
        '把压力变成电压',
        '在题设测量范围内，压力增大，电阻率及感压电阻 $R_1$ 都减小。由 $U_2=ER_2/(R_1+R_2)$，$R_2$ 上的电压随压力升高，所以报警器并接在 $R_2$ 两端。',
      ],
      [
        '保持触发电压',
        String.raw`在同一压力下，电源电动势降低会使 $U_2$ 减小。要让它仍达到 $3\ \mathrm V$，必须使 $R_1$ 更小，即施加更大的压力，故 $F_1>F_0$。`,
      ],
    ],
    219
  )
  function valvePaths(open) {
    const piston = open ? 158 : 201
    return (
      panel(73, 37, 241, 62, 'slate') +
      r(79, 43, 229, 50, ivory) +
      r(piston + 7, 43, 301 - piston, 50, ice) +
      panel(26, 64, piston - 23, 9, 'slate') +
      panel(piston - 7, 42, 14, 52, 'ochre') +
      label(114, 60, '左室', edge) +
      label(255, 61, '右室', blue) +
      wire(
        [
          [107, 98],
          [107, 143],
          [78, 143],
          [78, 174],
        ],
        edge,
        8
      ) +
      wire(
        [
          [259, 98],
          [259, 143],
          [177, 143],
          [177, 174],
        ],
        edge,
        8
      ) +
      wire(
        [
          [277, 143],
          [297, 143],
          [297, 174],
        ],
        edge,
        8
      ) +
      wire(
        [
          [107, 96],
          [107, 143],
          [78, 143],
          [78, 174],
        ],
        open ? mint : ivory,
        4.5
      ) +
      wire(
        [
          [259, 96],
          [259, 143],
          [177, 143],
          [177, 174],
        ],
        ice,
        4.5
      ) +
      wire(
        [
          [277, 143],
          [297, 143],
          [297, 174],
        ],
        ivory,
        4.5
      ) +
      l(277, 134, 277, 151, ink, 4) +
      label(93, 124, 'A') +
      label(245, 124, 'B') +
      label(58, 178, 'R') +
      label(158, 178, 'P') +
      label(316, 178, 'S') +
      (open
        ? arrow(215, 71, piston + 10, 71, blue, 2.7) +
          arrow(piston, 21, 75, 21, teal, 2.8) +
          arrow(259, 142, 259, 100, blue) +
          arrow(182, 143, 240, 143, blue) +
          arrow(107, 99, 107, 140, teal) +
          arrow(78, 145, 78, 181, teal)
        : label(180, 23, '活塞与气路', edge) +
          panel(57, 130, 263, 30, 'slate') +
          t(187, 150, '电磁阀', white, 14))
    )
  }
  examFigure(
    'P2026-河北-12',
    '气动系统开门时，压缩空气由进气孔 P 经 B 进入右气室',
    (i) => {
      if (i === 2) {
        const { axes, trace, lineAt, mark } = chart({
          x: 45,
          w: 214,
          y: 104,
          h: 117,
          hi: 12.3,
          bottom: 0,
          top: 3,
          vLabel: 'F/N',
          hLabel: 'x/mm',
          xt: [0, 4, 8, 11.5],
          yt: [1, 2, 2.5],
        })
        return (
          axes +
          trace((u) => (u * 2.5) / 11.5, 0, 12.2, teal) +
          [0.8, 2.25, 2.8, 3.3, 4.2, 5.7, 6.2, 7.7, 8.6, 9.1, 10.2, 10.6, 11.3]
            .map((q, j) => mark(q, 0.2 * (j + 1), blue, 3))
            .join('') +
          lineAt(11.5, 2.5, 11.5, 0) +
          lineAt(0, 2.5, 11.5, 2.5) +
          mark(11.5, 2.5, brick, 4.6) +
          label(173, 27, '复位弹簧', edge) +
          note('用拟合直线的斜率求劲度系数', i, 210)
        )
      }
      if (i === 3)
        return (
          wire([
            [28, 85],
            [28, 38],
            [55, 38],
          ]) +
          wire([
            [84, 38],
            [104, 38],
            [104, 77],
          ]) +
          knife(55, 38, true, rust, 29) +
          source(28, 93, true, 90, false) +
          wire([
            [28, 101],
            [28, 153],
            [104, 153],
            [104, 125],
          ]) +
          flatCoil(104, 77, 4, 12) +
          label(62, 98, '5 V', edge) +
          label(64, 24, 'S₂ 闭合', edge) +
          label(72, 178, '继电器线圈', edge) +
          arrow(113, 101, 148, 101, teal, 2, 7) +
          wire([
            [165, 101],
            [165, 44],
            [253, 44],
          ]) +
          wire([
            [187, 126],
            [220, 126],
            [220, 157],
            [313, 157],
            [313, 133],
          ]) +
          wire([
            [269, 44],
            [313, 44],
            [313, 73],
          ]) +
          source(261, 44, true, 0, false) +
          flatCoil(313, 73, 5, 12) +
          label(260, 25, '24 V', edge) +
          l(165, 101, 187, 126, brick, 3) +
          socket(165, 101) +
          socket(187, 76) +
          socket(187, 126) +
          label(203, 78, '1') +
          label(146, 86, '3') +
          label(183, 147, '2') +
          label(219, 32, 'J') +
          label(240, 145, 'K') +
          label(260, 111, '阀线圈', edge) +
          note('继电器吸合时，3 与 2 连通，电磁阀通电', i, 210)
        )
      return (
        valvePaths(!!i) +
        note(i ? '右室进气推动活塞向左，左室经 R 排气' : '开门时 P 与 B 相通，压缩空气进入右室', i, 210)
      )
    },
    [
      [
        '沿气道跟踪气流',
        '压缩空气从 P 经 B 进入右室，活塞受力向左。左侧气室体积缩小，气体通过 A，再从与它连通的 R 排出。',
      ],
      [
        '用斜率求劲度系数',
        String.raw`弹性限度内有 $F=kx$。兼顾散点作直线，取直线上相距较远的两点，得 $k\approx2.5/11.5\approx0.22\ \mathrm{N/mm}$。`,
      ],
      [
        '分清两个电源',
        String.raw`用 $5\ \mathrm V$ 控制端驱动继电器，触点 3、2 分别接 J、K。温度高于 $35\ ^\circ\mathrm C$ 时继电器吸合，$24\ \mathrm V$ 电磁阀通电开窗。低于 $25\ ^\circ\mathrm C$ 时触点分开，弹簧复位关窗。`,
      ],
    ],
    223
  )

  // 分子动理论。速度箭头只表示某一时刻的取样，速率区间按图例比较。
  const gasCoordinates = [
    [0.18, 0.27, 34, 12],
    [0.43, 0.17, 120, 17],
    [0.64, 0.26, -22, 14],
    [0.84, 0.18, 111, 19],
    [0.13, 0.56, 70, 18],
    [0.41, 0.49, 175, 12],
    [0.63, 0.51, 35, 21],
    [0.84, 0.61, 222, 18],
    [0.29, 0.79, -33, 14],
    [0.54, 0.81, 218, 18],
    [0.79, 0.83, -75, 13],
  ]
  function gasBox(
    x,
    y,
    w,
    h,
    { moving = false, pairs = false, scale = 1, fill = ice, hot = false, hide = false } = {}
  ) {
    const mol = (x, y, j) =>
      pairs
        ? g(x, y, ball(-3.8, 0, 4.2, 'azure') + ball(3.8, 0, 4.2, 'azure'), j * 79)
        : ball(x, y, 4.4, hot ? 'clay' : 'azure')
    return (
      r(x, y, w, h, fill) +
      poly(
        [
          [x, y],
          [x + w, y],
          [x + w, y + h],
          [x, y + h],
          [x, y],
        ],
        edge,
        3.4
      ) +
      (hide
        ? ''
        : gasCoordinates
            .map(([dx, dy, a, z], j) => {
              const u = x + w * dx,
                v = y + h * dy
              return (
                (moving
                  ? pointer(
                      u,
                      v,
                      z * scale * (scale < 1 ? (j % 4 === 0 ? 1.55 : 0.81) : 1),
                      scale < 1 ? a + 20 : a,
                      hot ? brick : teal,
                      1.95
                    )
                  : '') + mol(u, v, j)
              )
            })
            .join(''))
    )
  }
  const speeds = (v, q = 1) => (Math.pow(v / q, 2) * Math.exp(1 - (v / q) ** 2)) / q
  const smoothFill = (fn, a, b, pos, c) =>
    area(
      [
        pos(a, 0),
        ...Array.from({ length: 60 }, (_, j) => {
          const u = a + ((b - a) * j) / 59
          return pos(u, fn(u))
        }),
        pos(b, 0),
      ],
      c
    )
  examFigure(
    'P2022-上海-13',
    '容器中的气体分子在各个方向上运动',
    (i) => {
      if (i === 2)
        return (
          panel(225, 29, 15, 138, 'slate') +
          [56, 98, 140]
            .map(
              (y, j) =>
                arrow(120 - j * 21, y + 18, 211, y + 1, blue, 2.4) +
                arrow(211, y - 1, 120 - j * 21, y - 18, teal, 2.3) +
                ball(217, y, 6, 'azure')
            )
            .join('') +
          vec(239, 99, 321, 99, '平均作用力', 288, 76, brick) +
          label(75, 28, '碰后返回', teal) +
          label(73, 176, '碰前入射', blue) +
          note('取器壁上的一小块面积，考察大量碰撞', i, 206)
        )
      const box = gasBox(51, 37, 248, 121, { moving: !i, hide: !!i })
      if (i === 1)
        return (
          box +
          poly(
            [
              [78, 75],
              [125.5, 37],
              [276.75, 158],
              [299, 140.2],
              [170, 37],
              [51, 132.2],
              [83.25, 158],
            ],
            blue,
            2,
            'none',
            '6 4'
          ) +
          ball(78, 75, 7, 'azure') +
          pointer(78, 75, 28, -38, blue) +
          brace(51, 172, 299, '分子热运动所能到达的空间', teal, 16) +
          label(178, 25, '运动轨迹示意', edge) +
          note('把整个可到达的空间计入气体体积', i, 214)
        )
      return box + label(176, 25, '气体分子', edge) + note('箭头表示各分子此刻的速度', i, 206)
    },
    [
      [
        '从运动范围看体积',
        '气体分子持续做无规则热运动，能在整个容器内部活动。描述气体状态时，体积指这些分子可以到达的空间大小。',
      ],
      [
        '从碰撞看压强',
        String.raw`分子撞到器壁时动量改变，器壁也受到作用力。大量分子反复碰撞产生稳定的平均效果，单位面积上受到的平均作用力就是压强，$p=\bar F/S$。`,
      ],
    ],
    227
  )
  examFigure(
    'P2022-江苏-6',
    '密闭容器内氢气分子的运动和分布',
    (i) => {
      if (i === 1)
        return (
          gasBox(20, 53, 122, 94, { pairs: true }) +
          gasBox(180, 34, 159, 132, { pairs: true }) +
          arrow(148, 100, 173, 100, teal) +
          label(82, 34, '原来', edge) +
          label(256, 23, '体积增大', teal) +
          note('分子数不变，单位体积内的分子数减少', i, 198)
        )
      if (i === 2) {
        const { axes, trace, pos } = chart({
          x: 48,
          w: 232,
          y: 99,
          h: 108,
          hi: 3.8,
          top: 1,
          bottom: 0,
          vLabel: '分布密度',
          hLabel: '速率',
        })
        return (
          smoothFill((u) => speeds(u, 1.42), 1.84, 2.8, pos, warm) +
          axes +
          trace((u) => speeds(u), 0, 3.8, blue) +
          trace((u) => speeds(u, 1.42), 0, 3.8, brick) +
          label(119, 28, '温度较低', blue) +
          label(236, 62, '温度较高', brick) +
          label(205, 175, '同一速率区间', edge) +
          note('升温后分布曲线变宽，峰值向右移动', i, 198)
        )
      }
      return (
        gasBox(52, 37, 251, 119, { moving: true, pairs: true }) +
        label(179, 25, '密闭的氢气', edge) +
        note('相接的小球表示一个氢分子', i, 198)
      )
    },
    [
      [
        '先固定分子总数',
        '密闭时分子总数不变，体积增大就会变稀。气体压强来自分子对器壁的碰撞。实际氢气在压强很大或温度很低时，会明显偏离理想气体模型。',
      ],
      [
        '比较相同速率区间',
        '横坐标给速率，同一段区间下的面积代表这一速率范围的分子所占比例。改变温度，速率分布发生变化，各区间的分子数占比也随之重新分配。',
      ],
    ],
    211
  )
  function rubberTire() {
    return (
      o(0, 0, 48, ink) +
      o(0, 0, 42, edge) +
      o(0, 0, 29, line, ink, 3) +
      o(0, 0, 22, ice, gray, 2) +
      rep(6, (j) => g(0, 0, r(-3, -22, 6, 21, gray), 60 * j)) +
      ball(0, 0, 10, 'slate') +
      rep(20, (j) => g(0, 0, r(-3, -47, 6, 4, gray), 18 * j))
    )
  }
  function wheel(x, y, night) {
    return g(
      x,
      y,
      rubberTire() +
        rail(-61, 48, 61, 8) +
        (night
          ? o(42, -49, 14, honey) + o(48, -54, 13, '#f5faf7')
          : ball(42, -49, 12, 'ochre') +
            rep(8, (j) => l(...xy(42, -49, 14, 45 * j), ...xy(42, -49, 19, 45 * j), rust, 2)))
    )
  }
  examFigure(
    'P2023-北京-1',
    '同一汽车轮胎在白天和气温较低的夜间',
    (i) => {
      if (i === 1)
        return (
          gasBox(23, 55, 143, 97, { moving: true, hot: true, fill: warm, scale: 1.25 }) +
          gasBox(194, 55, 143, 97, { moving: true, scale: 0.85 }) +
          label(93, 32, '白天较热', brick) +
          label(266, 32, '夜间较冷', blue) +
          note('两组分子速度示意，比较的是整体的平均值', i, 200)
        )
      if (i === 2) {
        const { axes, trace, pos } = chart({
          x: 48,
          y: 96,
          w: 231,
          h: 109,
          top: 1,
          bottom: 0,
          hi: 3.6,
          hLabel: '速率',
          vLabel: '分布密度',
        })
        return (
          smoothFill((q) => Math.min(speeds(q, 1.35), speeds(q)), 0, 3.6, pos, ice) +
          axes +
          trace((u) => speeds(u, 1.35), 0, 3.6, brick) +
          trace((u) => speeds(u), 0, 3.6, blue) +
          label(113, 26, '夜间', blue) +
          label(214, 68, '白天', brick) +
          label(158, 176, '两种分布彼此重叠', edge) +
          note('温度只能说明统计规律，无法追踪单个分子', i, 200)
        )
      }
      return (
        wheel(87, 98, false) +
        wheel(270, 98, true) +
        label(87, 178, '白天', brick) +
        label(270, 178, '夜间', blue) +
        note('夜间气温下降，测得胎压降低', i, 200)
      )
    },
    [
      [
        '先由温度判平均动能',
        '温度是分子热运动平均动能的标志。夜间温度较低，轮胎内气体分子的平均动能减小。示意图只比较两个温度下气体的总体情况。',
      ],
      [
        '区分平均值和个体',
        '两种温度下都有快慢不同的分子。平均动能减小，不能推出每个分子都减速。压强降低还意味着单位面积胎壁上受到的平均作用力减小。',
      ],
    ],
    213
  )
  function pairDistance(x, y, d, reference, force = false) {
    return (
      dash(x, y, x + d, y, gray) +
      ball(x, y, 13, 'azure') +
      ball(x + d, y, 13, 'jade') +
      pin(x + reference, y, ink, 3.6) +
      label(x + reference, y - 14, 'r₀', edge, 16) +
      (force
        ? arrow(x + 11 * Math.sign(d - reference), y, x + 56 * Math.sign(d - reference), y, brick, 2.8) +
          arrow(
            x + d - 11 * Math.sign(d - reference),
            y,
            x + d - 50 * Math.sign(d - reference),
            y,
            brick,
            2.8
          )
        : '')
    )
  }
  const morse = (x) => Math.exp(2.5 * (1 - x))
  const molecularE = (u) => morse(u) * (morse(u) - 2)
  const molecularF = (u) => morse(u) * (morse(u) - 1)
  examFigure(
    'P2023-海南-5',
    '左侧分子固定，右侧分子向它靠近，标出平衡距离 r₀',
    (i) => {
      if (i === 1)
        return (
          pairDistance(40, 86, 267, 120, true) +
          arrow(291, 43, 216, 43, teal, 2.4) +
          label(252, 31, '靠近', teal) +
          label(90, 113, '引力', brick) +
          label(259, 113, '引力', brick) +
          label(181, 158, '右侧分子所受引力与位移同向', edge) +
          note('从远处靠近到平衡距离，分子力做正功', i, 198)
        )
      if (i === 2) {
        const { axes, trace, mark, lineAt } = chart({
          x: 46,
          w: 233,
          h: 119,
          y: 90,
          hi: 3.15,
          bottom: -1.1,
          top: 1.1,
          xt: [[1, 'r₀']],
          vLabel: 'Eₚ',
          hLabel: 'r',
          below: true,
        })
        return (
          axes +
          trace(molecularE, 0.65, 3.15, teal) +
          lineAt(1, 0, 1, -1) +
          mark(1, -1, brick, 5) +
          label(177, 50, '平衡距离处最低', brick) +
          label(246, 135, '靠近时下降', teal) +
          arrow(247, 109, 212, 119, teal, 2.2) +
          note('取无限远处势能为零，曲线表示变化趋势', i, 198)
        )
      }
      return (
        pairDistance(43, 99, 271, 102) +
        arrow(314, 58, 237, 58, teal) +
        label(266, 40, '靠近', teal) +
        brace(43, 139, 314, '两分子间的距离 r', edge, 24) +
        note('黑点表示右侧分子到达平衡距离的位置', i, 198)
      )
    },
    [
      [
        '先看距离大于平衡值时',
        '当 $r>r_0$，分子间表现为引力。右侧分子向左靠近，所受引力做正功，分子势能逐渐减小。',
      ],
      [
        '越过平衡距离再判断',
        '当 $r<r_0$，分子间表现为斥力。若再靠近，分子力做负功，势能转而升高。因此 $r=r_0$ 时分子势能最小。',
      ],
    ],
    211
  )
  examFigure(
    'P2025-山东-2',
    '分子力随分子间距的变化趋势，在平衡距离处规定势能为零',
    (i) => {
      if (i === 1)
        return (
          pairDistance(89, 133, 76, 136, true) +
          pairDistance(89, 50, 203, 136, true) +
          label(103, 20, '拉远', teal) +
          label(105, 103, '推近', teal) +
          arrow(274, 73, 316, 73, teal) +
          arrow(170, 160, 125, 160, teal) +
          note('从平衡位置出发，分子力都阻碍这种移动', i, 198)
        )
      const { axes, trace, mark, X } = chart({
        x: 46,
        w: 237,
        y: 95,
        h: 115,
        hi: 3,
        top: i ? 1.7 : 0.6,
        bottom: i ? 0 : -0.35,
        vLabel: i ? 'Eₚ' : 'F',
        hLabel: 'r',
      })
      return (
        axes +
        (i
          ? trace((q) => molecularE(q) + 1, 0.68, 3, teal) + label(200, 30, '零点就是最低点', teal)
          : trace(molecularF, 0.859, 3, blue) + label(221, 49, '分子力示意', edge)) +
        mark(1, 0, brick, 4.3) +
        label(X(1) - 6, i ? 174 : 125, 'r₀', brick, 16) +
        note(i ? '其他距离处的势能都高于零' : '题设把 r₀ 处的分子势能定为零', i, 198)
      )
    },
    [
      [
        '从平衡距离向两侧移',
        '往较远处移，分子间引力做负功。往较近处移，分子间斥力也做负功。两种情况下，分子势能都从平衡位置的值开始增加。',
      ],
      [
        '把势能曲线移到题设零点',
        String.raw`平衡距离处势能最低，又规定 $E_p(r_0)=0$，所以只要 $r\ne r_0$，就有 $E_p>0$。选择势能零点不改变分子力。`,
      ],
    ],
    211
  )

  examFigure(
    'P2025-江苏-8',
    '一定质量的理想气体在等体积条件下，比较甲乙两状态的分子速率分布',
    (i) => {
      if (i === 2)
        return (
          gasBox(21, 51, 141, 104, { moving: true, scale: 0.88 }) +
          gasBox(192, 51, 141, 104, { moving: true, scale: 1.18, hot: true, fill: warm }) +
          label(92, 36, '甲', blue, 16) +
          label(262, 36, '乙', brick, 16) +
          label(175, 179, '两格内分子数相同，体积相同', edge) +
          note('数密度相同，平均动能不同', i, 208)
        )
      const { axes, trace, X, Y } = chart({
        x: 50,
        w: 233,
        y: 94,
        h: 103,
        hi: 900,
        top: 23,
        bottom: 0,
        vLabel: '占比/%',
        hLabel: '',
        xt: [
          [50, '0～100'],
          [450, '400～500'],
          [850, '800～900'],
        ],
        yt: [5, 10, 15, 20],
      })
      const frac = (u, b) =>
        (((100 * 100 * 4) / Math.sqrt(pi)) * (u / b) ** 2 * Math.exp(-((u / b) ** 2))) / b
      return (
        (i ? r(X(600), 41, X(900) - X(600), 104, warm) : '') +
        axes +
        trace((u) => frac(u, 380), 35, 900, blue) +
        trace((u) => frac(u, 450), 35, 900, brick, 2.4, 125, '6 4') +
        label(120, 27, '甲', blue, 16) +
        label(225, 53, '乙', brick, 16) +
        (i
          ? label(261, 25, '高速区', brick)
          : rep(9, (j) =>
              [380, 450]
                .map((b, k) => pin(X(50 + 100 * j), Y(frac(50 + 100 * j, b)), k ? brick : blue, 2.8))
                .join('')
            )) +
        label(187, 186, '速率区间 / (m/s)', edge, 13) +
        note(i ? '在高速区，乙所占比例比甲大' : '各区间宽度相同，曲线表示分布趋势', i, 208)
      )
    },
    [
      [
        '看高速区的占比',
        '乙的峰值向高速一侧移动，曲线较宽，高速区内的分子占比也更大。说明乙的温度更高，分子热运动的平均动能更大。',
      ],
      [
        '再看体积条件',
        '同一种气体的质量不变，分子总数相同。体积也不变，故分子数密度和平均间距都不变。温度升高，单位时间内撞击单位面积器壁的分子数增多。',
      ],
    ],
    221
  )
  examFigure(
    'P2026-山东-3',
    '一定质量的理想气体从状态Ⅰ变到Ⅱ，两条速率分布曲线的峰分别位于 v₁ 和 v₂',
    (i) => {
      const q = 12 / 7
      const { axes, trace, X, Y, pos, lineAt, mark } = chart({
        x: 44,
        y: 100,
        w: 253,
        h: 112,
        hi: 3.4,
        top: 1,
        bottom: 0,
        xt: [
          [1, 'v₁'],
          [q, 'v₂'],
        ],
        hLabel: 'v',
        vLabel: 'f(v)',
      })
      const first = (u) => speeds(u),
        second = (u) => speeds(u, q)
      const between = (a, b, c) =>
        area(
          [
            ...Array.from({ length: 51 }, (_, j) =>
              pos(a + ((b - a) * j) / 50, first(a + ((b - a) * j) / 50))
            ),
            ...Array.from({ length: 51 }, (_, j) =>
              pos(b - ((b - a) * j) / 50, second(b - ((b - a) * j) / 50))
            ),
          ],
          c
        )
      const cross = sqrt((3 * Math.log(q)) / (1 - 1 / (q * q)))
      return (
        (i === 2
          ? between(1, cross, mint) + between(cross, q, peach)
          : i === 1
            ? smoothFill(first, 1, q, pos, ice)
            : '') +
        axes +
        trace(first, 0, 2.52, blue) +
        trace(second, 0, 3.4, brick, 2.4) +
        lineAt(1, 0, 1, 1) +
        lineAt(q, 0, q, 1 / q) +
        label(X(1), 32, 'Ⅰ', blue, 16) +
        label(X(q) + 21, 76, 'Ⅱ', brick, 16) +
        (i === 1
          ? mark(1, 1, blue, 4.5) + mark(1, second(1), brick, 4.5) + label(232, 29, 'Ⅰ 的区间面积', blue)
          : i === 2
            ? label(244, 23, '绿色为减少部分', teal) + label(244, 47, '橙色为增加部分', brick)
            : '') +
        note(
          [
            '纵轴表示单位速率区间内的分子占比',
            '同一速率区间的分子占比由曲线下面积表示',
            '减少部分比增加部分大，该区间总占比减小',
          ][i],
          i,
          199
        )
      )
    },
    [
      [
        '区分点和区间',
        '状态Ⅱ在 $v_1$ 处的纵坐标更小，说明 $v_1$ 附近同样窄的速率区间内分子占比减少。要比较 $v_1$ 至 $v_2$ 整段的占比，还要比较面积。',
      ],
      [
        '扣掉重合的面积',
        '两条曲线在区间内相交。扣掉共有部分，Ⅱ在左侧减少的面积大于右侧增加的面积，所以区间总占比减小。分布变化只说明统计规律，也不能单凭升温判断气体一定吸热。',
      ],
    ],
    212
  )
  function oilSurface(x, y, rx, ry) {
    return (
      ellipse(x, y, rx + 5, ry + 6, line, edge, 2.3) +
      ellipse(x, y, rx, ry, ice, blue, 1.6) +
      rep(43, (j) => {
        const a = (tau * j) / 43,
          k = 0.77 + (0.14 * (j % 4)) / 3
        return dot(x + rx * k * cos(a), y + ry * k * sin(a), 1.45, gray)
      })
    )
  }
  function oilPatch(x, y, rx, ry) {
    return poly(
      Array.from({ length: 151 }, (_, j) => {
        const a = (tau * j) / 150
        return [
          x + rx * (1 + 0.07 * sin(6 * a) + 0.05 * cos(11 * a)) * cos(a),
          y + ry * (1 + 0.08 * sin(9 * a)) * sin(a),
        ]
      }),
      teal,
      2.4,
      fog
    )
  }
  function oilLayer(x, y, n, d = 21) {
    return (
      r(x - 10, y + d / 2, n * d + 20, 35, ice) +
      l(x - 10, y + d / 2, x + n * d + 10, y + d / 2, blue, 1.7) +
      rep(
        n,
        (j) =>
          o(x + d * (0.5 + j), y, d / 2 - 0.2, honey, edge, 1.4) +
          dot(x + d * (0.35 + j), y - d * 0.15, 2.8, ivory)
      )
    )
  }
  examFigure(
    'P2025-广西-8',
    '水面上形成稳定的油酸薄膜，用透明方格板测量覆盖面积',
    (i) => {
      if (i === 1)
        return (
          oilLayer(38, 95, 10, 24) +
          dim(303, 83, 303, 107, brick) +
          label(321, 98, 'd', brick, 16) +
          label(167, 36, '侧视放大模型', edge) +
          label(153, 132, '水', blue) +
          label(181, 168, '油膜厚度约等于一个分子直径', teal) +
          note('油膜轮廓稳定，单个分子仍在做热运动', i, 202)
        )
      if (i === 2)
        return (
          [0, 1, 2]
            .map((j) => {
              const x = 39 + j * 101,
                b = [0, 0.23, 0.73][j]
              return (
                r(x, 41 + 67 * b, 67, 67 * (1 - b), mint) +
                grid(x, 41, 67, 67, 67, 67, edge) +
                dash(x, 74.5, x + 67, 74.5, gray) +
                label(x + 33, 132, ['完整格', '超过半格', '不足半格'][j], edge) +
                label(x + 33, 160, ['计 1 格', '计 1 格', '舍去'][j], j === 2 ? brick : teal)
              )
            })
            .join('') + note('绿色表示被油膜覆盖的面积', i, 202)
        )
      return (
        oilSurface(179, 100, 136, 72) +
        oilPatch(179, 100, 88, 41) +
        grid(81, 46, 196, 112, 14, 14, '#8cb4ae') +
        label(182, 26, '俯视示意', edge) +
        note('用方格估测不规则油膜的面积', i, 202)
      )
    },
    [
      [
        '建立单层模型',
        '将油酸分子近似看成紧密排列的小球。油膜只有一层分子时，用纯油酸体积除以油膜面积，即可估测分子直径。宏观轮廓稳定后，分子仍在不断做热运动。',
      ],
      [
        '处理边界方格',
        '边界格被覆盖超过一半时按一格计，不足一半时舍去。不能把所有不完整方格都去掉。用酒精稀释油酸有助于油酸在水面上充分铺展。',
      ],
    ],
    215
  )
  function countedOil() {
    // 106 full squares plus two boundary squares per row, each covered by more than half.
    const widths = [5, 7, 9, 10, 11, 11, 11, 11, 10, 9, 7, 5],
      d = 12
    return (
      widths
        .map((n, j) => {
          const x = 20 + d * Math.floor((15 - n) / 2),
            y = 30 + j * d
          return (
            r(x, y, n * d, d, mint) +
            r(x - 0.72 * d, y, 0.72 * d, d, honey) +
            r(x + n * d, y, 0.72 * d, d, honey)
          )
        })
        .join('') + grid(20, 18, d * 15, d * 14, d, d, '#638a87')
    )
  }
  examFigure(
    'P2026-海南-14',
    '将一滴油酸酒精溶液滴到水面，待油膜稳定后再描边计数',
    (i) => {
      if (i === 1)
        return (
          panel(67, 40, 56, 108, 'slate') +
          r(72, 44, 46, 97, ice) +
          r(72, 78, 46, 63, sea) +
          rep(11, (j) => l(73, 48 + j * 8, 73 + (j % 5 ? 8 : 19), 48 + j * 8, edge, 1.4)) +
          label(95, 25, '1 mL', edge) +
          label(95, 173, '200 滴', ink) +
          arrow(138, 94, 188, 94, teal) +
          p('M238 50Q210 82 210 98a28 28 0 1 0 56 0Q266 82 238 50Z', edge, 2, ice) +
          label(238, 106, '1 滴', blue) +
          label(243, 159, '纯油酸占 1/500', teal) +
          note('先求一滴溶液的体积，再乘体积分数', i, 214)
        )
      if (i === 2)
        return (
          countedOil() +
          r(213, 49, 15, 15, mint) +
          label(280, 62, '完整 106 格', edge) +
          r(213, 91, 15, 15, honey) +
          label(285, 104, '大半格 24 个', edge) +
          label(274, 154, '130 cm²', teal, 17) +
          note('这里按题给格数重新排布，便于核对总面积', i, 214)
        )
      if (i === 3)
        return (
          oilSurface(180, 102, 136, 70) +
          oilPatch(180, 101, 90, 42) +
          curve((a) => [180 + 55 * cos(a), 101 + 23 * sin(a)], 0, tau, brick, 2.5, 120, '5 4') +
          label(181, 106, '过早描边', brick) +
          label(183, 26, '外圈为稳定后的轮廓', teal) +
          note('同一体积除以偏小的面积，估得的厚度偏大', i, 214)
        )
      return (
        oilSurface(180, 119, 128, 64) +
        oilPatch(180, 119, 87, 35) +
        label(119, 32, '痱子粉', edge) +
        l(117, 40, 106, 76, gray, 1.4) +
        label(190, 123, '油膜', teal, 16) +
        note('方格板上每小格面积为 1 cm²', i, 214)
      )
    },
    [
      [
        '计算纯油酸体积',
        String.raw`每毫升溶液有 200 滴，纯油酸体积分数为 $1/500$。所以一滴中纯油酸的体积为 $(1/200)(1/500)\ \mathrm{mL}=10^{-11}\ \mathrm{m^3}$。`,
      ],
      [
        '用单分子层估算',
        String.raw`痱子粉帮助辨认轮廓。面积约为 $(106+24)\ \mathrm{cm^2}=1.3\times10^{-2}\ \mathrm{m^2}$。分子看作紧密排列的单层小球，$d=V/S\approx8\times10^{-10}\ \mathrm m$。`,
      ],
      [
        '判断误差方向',
        '油膜尚未完全散开就描边，计算得到的面积会偏小。每滴纯油酸体积不变，由 $d=V/S$，测得的直径偏大。',
      ],
    ],
    227
  )

  // 理想气体状态与热力学过程。图中相同的颜色用于追踪同一份气体。
  function surface(x, y, w, c = blue) {
    return (
      l(x, y, x + w, y, c, 1.9) +
      rep(Math.floor(w / 27), (j) => l(x + 6 + j * 27, y + 5, x + 17 + j * 27, y + 5, sea, 1.4))
    )
  }
  function pingPong(x, y, cut = false) {
    return (
      o(x, y, cut ? 54 : 43, ivory, ink, 2.1) +
      (cut
        ? o(x, y, 49, ice, edge, 1.4) +
          [
            [-23, -21, 20],
            [9, -29, 92],
            [29, 2, 129],
            [-29, 13, -108],
            [0, 30, 35],
            [-4, 3, 212],
          ]
            .map(([u, v, a]) => pointer(x + u, y + v, 19, a, teal, 2) + ball(x + u, y + v, 5, 'azure'))
            .join('')
        : arc(x, y, 35, -153, -90, white, 4.5) + arc(x, y, 38, 32, 83, line, 3))
    )
  }
  examFigure(
    'P2022-上海-4',
    '乒乓球浮在水面上，水温升高，球内气体的体积近似不变',
    (i) => {
      if (i === 1)
        return (
          pingPong(129, 98, true) +
          label(248, 52, '球内气体升温', brick) +
          rep(3, (j) => pointer(217 + j * 19, 154, 29, -90, brick, 2.3)) +
          label(254, 99, '平均动能增大', teal) +
          note('分子做无规则运动，升温后热运动更剧烈', i, 191)
        )
      if (i === 2) {
        const { axes, trace, lineAt, mark, X, Y } = chart({
          x: 45,
          w: 228,
          y: 91,
          h: 112,
          hi: 1,
          bottom: 0,
          top: 1,
          hLabel: 'T',
          vLabel: 'p',
          xt: [
            [0.41, 'T₁'],
            [0.89, 'T₂'],
          ],
          yt: [
            [0.41, 'p₁'],
            [0.89, 'p₂'],
          ],
        })
        return (
          axes +
          trace((q) => q, 0, 1, blue) +
          [0.41, 0.89].map((q) => lineAt(0, q, q, q) + lineAt(q, 0, q, q) + mark(q, q, teal, 4)).join('') +
          arrow(X(0.55), Y(0.55), X(0.75), Y(0.75), teal, 2.6) +
          label(145, 25, '体积不变', edge) +
          note('温度升高，气体压强随之增大', i, 191)
        )
      }
      return (
        r(52, 103, 247, 51, ice) +
        surface(52, 103, 247) +
        pingPong(143, 74) +
        wire([
          [52, 69],
          [52, 154],
          [299, 154],
          [299, 69],
        ]) +
        panel(246, 34, 14, 89, 'slate') +
        r(250, 42, 6, 77, ivory) +
        r(251, 69, 4, 47, brick) +
        ball(253, 119, 7, 'clay') +
        arrow(274, 98, 274, 46, brick) +
        label(137, 139, '水', blue) +
        note('忽略球壳的热胀冷缩', i, 191)
      )
    },
    [
      [
        '先看热运动',
        '水温升高，乒乓球内的气体也随之升温。温度是分子热运动平均动能的标志，温度升高，说明分子热运动加剧。',
      ],
      [
        '核对等容条件',
        '气体的质量和体积不变。按理想气体模型，$p/T$ 保持不变，热力学温度 $T$ 升高，压强增大。分子对单位面积球壁的平均作用力也随之增大。',
      ],
    ],
    204
  )
  function mercuryPair(stage) {
    const even = stage === 2,
      y = even ? 68 : 88,
      z = even ? 68 : 138,
      top = even ? 17 : 107,
      bottom = even ? 88 : 178
    const hose = 'M93 166C93 219 244 215 244 ' + bottom
    return (
      p(hose, edge, 20) +
      p(hose, gray, 12) +
      r(79, 28, 28, y - 28, ice) +
      r(79, y, 28, 166 - y, line) +
      r(230, z, 28, bottom - z, line) +
      wire(
        [
          [79, 166],
          [79, 28],
          [107, 28],
          [107, 166],
        ],
        ink
      ) +
      l(230, top, 230, bottom, ink, 2.3) +
      l(258, top, 258, bottom, ink, 2.3) +
      l(79, y, 107, y, edge, 2.2) +
      l(230, z, 258, z, edge, 2.2) +
      panel(73, 159, 40, 12, 'slate') +
      panel(224, bottom - 6, 40, 12, 'slate') +
      dim(65, 28, 65, y, teal) +
      label(37, (28 + y) / 2 + 5, even ? '20 cm' : '30 cm', teal) +
      (even
        ? dash(108, 68, 230, 68, teal) +
          label(174, 53, '等高', teal) +
          label(171, 112, 'p₂ = p₀', edge, 16) +
          arrow(281, 115, 281, 42, brick) +
          label(295, 142, '上移', brick)
        : dash(107, y, 185, y, gray) +
          dash(107, z, 230, z, gray) +
          dim(166, y, 166, z, edge) +
          label(135, 118, '25 cm', edge) +
          label(250, 72, 'p₀ = 75 cmHg', edge) +
          (stage
            ? arrow(93, 44, 93, 84, blue, 2.6) +
              arrow(244, 96, 244, 134, brick, 2.6) +
              label(157, 43, 'p₁', blue, 16) +
              pin(93, 138, teal, 4.5) +
              pin(244, 138, teal, 4.5)
            : ''))
    )
  }
  examFigure(
    'P2022-上海-9',
    '左侧封闭气柱用水银与右侧大气隔开，初始左液面高于右液面',
    (i) =>
      mercuryPair(i) +
      note(
        [
          '玻璃管等粗，左管上端封闭，右管开口',
          '在水银中取同一水平面，两侧压强相等',
          '水银面等高时，气柱压强等于大气压',
        ][i],
        i,
        233
      ),
    [
      [
        '先判压差符号',
        String.raw`在右液面高度取等压面，左侧上方多一段水银柱。按厘米汞柱计压，$p_1+25=75$，故封闭气体初压为 $50\ \mathrm{cmHg}$。`,
      ],
      [
        '再用等温关系',
        String.raw`缓慢调到等高，$p_2=75\ \mathrm{cmHg}$。玻璃管等粗，体积正比于气柱长度。按等温变化，$p_1l_1=p_2l_2$，得 $l_2=50\times30/75=20\ \mathrm{cm}$。`,
      ],
    ],
    246
  )
  function bladderFish(x, y, full = false) {
    const d = full ? 11 : 0
    return g(
      x,
      y,
      area(
        [
          [-71, 0],
          [-109, -28],
          [-104, -9],
          [-105, 10],
          [-109, 28],
        ],
        teal
      ) +
        area(
          [
            [-28, -23],
            [-34, -48],
            [-9, -44],
            [25, -26],
          ],
          pine
        ) +
        area(
          [
            [2, 21],
            [-17, 50],
            [23, 41],
            [41, 22],
          ],
          teal
        ) +
        ellipse(1, 0, 87, 33 + d * 0.4, mint, edge, 2) +
        dot(65, -9, 5, ink) +
        dot(64, -11, 1.6, white) +
        arc(87, 4, 32, 142, 212, edge, 2) +
        ellipse(-33, 0, 23 + d, 14 + d * 0.55, ivory, blue, 1.8) +
        l(-10 + d, 0, 9, 0, edge, 4) +
        l(5, -11, 5, 9, brick, 2.4) +
        l(0, -10, 10, -10, brick, 3) +
        panel(9, -18, 37, 36, 'slate') +
        r(14, -13, 27, 26, ice) +
        t(-33, 5, 'B', blue, 15) +
        t(28, 5, 'A', ink, 15)
    )
  }
  examFigure(
    'P2022-山东-15',
    '鱼鳔有两个相通的气室，A 体积固定，B 体积可变',
    (i) => {
      if (i === 2)
        return (
          r(23, 35, 312, 140, ice) +
          surface(23, 35, 312) +
          [0, 1]
            .map((j) => {
              const x = 96 + j * 148,
                y = 97 + j * 43
              return (
                ellipse(x, y, 38, 20, ivory, blue, 2) +
                label(x, y + 5, 'B · V', blue) +
                dim(x + 45, 35, x + 45, y, edge) +
                label(x + 61, (35 + y) / 2 + 4, j ? 'H₁' : 'H', edge) +
                label(x, y + 40, j ? 'm₁' : 'm', ink)
              )
            })
            .join('') +
          label(175, 23, '以 H₁ > H 为例', edge) +
          note('两次都悬停，排水体积相同', i, 212)
        )
      if (i === 1)
        return (
          bladderFish(180, 111, true) +
          arrow(183, 103, 156, 103, blue, 2.8) +
          label(182, 49, '由 A 向 B 充气', blue) +
          vec(292, 128, 292, 28, '浮力', 315, 66, teal) +
          vec(292, 128, 292, 183, '重力', 316, 164, brick) +
          note('鱼的质量不变，B 增大的体积就是新增排水体积', i, 212)
        )
      return (
        r(24, 41, 311, 134, ice) +
        surface(24, 41, 311) +
        bladderFish(186, 111) +
        dim(52, 41, 52, 111, edge) +
        label(39, 83, 'H') +
        label(184, 26, '鱼鳔结构示意', edge) +
        note('初始静止，B 内气体质量为 m，体积为 V', i, 212)
      )
    },
    [
      [
        '在原深度增加浮力',
        String.raw`原来浮力和重力平衡。增加排水体积后，$\rho g\Delta V=Ma$。原深度下 B 室压强和温度均不变，充入气体密度为 $m/V$，故 $\Delta m=mMa/(\rho gV)$。`,
      ],
      [
        '换深度后重新悬停',
        String.raw`鱼的总质量不变，再次悬停要求 B 的体积恢复为 $V$。同种气体等温、等体积时质量与压强成正比，故 $m_1=m(p_0+\rho gH_1)/(p_0+\rho gH)$。`,
      ],
    ],
    225
  )
  function depthBottle(x, y, wetter = false) {
    const level = wetter ? 47 : 95
    return g(
      x,
      y,
      r(-38, 2, 76, level - 2, ivory) +
        r(-38, level, 76, 97 - level, ice) +
        area(
          [
            [-38, 97],
            [-16, 120],
            [-16, 136],
            [16, 136],
            [16, 120],
            [38, 97],
          ],
          ice
        ) +
        p('M-16 136V120L-38 97V10Q-38 1 -29 1H29Q38 1 38 10V97L16 120V136', edge, 2.6) +
        l(-37, level, 37, level, blue, 2.25) +
        (wetter ? arrow(0, 142, 0, 108, blue, 2.3) : panel(-19, 132, 38, 12, 'slate')) +
        label(0, level + 20, wetter ? '230 mL' : '80 mL', blue, 13)
    )
  }
  examFigure(
    'P2022-广东-15',
    '倒置玻璃瓶的容积为 380 毫升，下潜前后瓶中水的体积不同',
    (i) => {
      if (i === 1)
        return (
          panel(126, 74, 105, 66, 'slate') +
          r(134, 81, 88, 46, ice) +
          rep(4, (j) => l(145, 90 + j * 9, 211, 90 + j * 9, edge, 3)) +
          vec(33, 101, 125, 101, '室内吸热', 76, 81, blue) +
          vec(178, 35, 178, 73, '电功', 207, 48, teal) +
          vec(232, 101, 332, 101, '室外放热', 283, 81, brick) +
          label(180, 173, '排出的热量 = 吸收的热量 + 消耗的电能', edge) +
          note('空调制冷时把热量从低温处送往高温处', i, 211)
        )
      if (i === 2)
        return (
          brace(47, 46, 309, '瓶的总容积 380 mL', edge, -18) +
          [80, 230]
            .map((v, j) => {
              const w = (262 * v) / 380,
                y = 65 + j * 72
              return (
                r(47, y, w, 31, blue) +
                r(47 + w, y, 262 - w, 31, mint) +
                t(47 + w / 2, y + 21, v + ' mL', white, 13) +
                t(47 + (262 + w) / 2, y + 21, 380 - v + ' mL', ink, 13)
              )
            })
            .join('') +
          label(89, 121, '水', blue) +
          label(245, 121, '瓶内气体', teal) +
          note('水增加了 150 mL，瓶内气体的体积减半', i, 211)
        )
      if (i === 3)
        return (
          r(62, 54, 257, 120, ice) +
          surface(62, 54, 257) +
          dim(42, 54, 42, 174, edge) +
          label(25, 122, 'h', edge, 16) +
          l(62, 174, 319, 174, edge, 4) +
          rep(3, (j) => arrow(93 + j * 91, 24, 93 + j * 91, 49, edge)) +
          label(185, 21, '大气压 p₀', edge) +
          label(185, 100, '水产生的压强 ρgh', blue) +
          label(185, 149, '水底压强 p = 2p₀', teal, 16) +
          note('计算深度时要扣除大气压', i, 211)
        )
      return (
        depthBottle(97, 39) +
        depthBottle(250, 39, true) +
        label(98, 26, '下潜前', edge) +
        label(250, 26, '进水后', edge) +
        note('气体没有泄漏，温度保持不变', i, 211)
      )
    },
    [
      [
        '另看空调制冷',
        '把热量从低温室内送往高温室外，需要消耗电能。空调循环工作时，排到室外的热量等于室内吸热量与所消耗电能之和。',
      ],
      [
        '先减去瓶中水量',
        String.raw`气体体积分别为 $380-80=300\ \mathrm{mL}$ 和 $380-230=150\ \mathrm{mL}$。气体等温压缩，由 $p_0V_1=pV_2$，得 $p=2.0\times10^5\ \mathrm{Pa}$。`,
      ],
      [
        '用压强差求水深',
        String.raw`忽略瓶高相对水深的影响，取瓶内气体压强为水底压强。由 $p-p_0=\rho gh$，得 $h=10^5/(10^3\times10)=10\ \mathrm m$。`,
      ],
    ],
    224
  )
  examFigure(
    'P2022-江苏-7',
    '气体从 a 出发沿等温线到 b，沿另一条曲线到 c，两个末态体积相同',
    (i) => {
      const { axes, trace, mark, lineAt, X, Y, pos } = chart({
        x: 44,
        w: 244,
        h: 128,
        y: 99,
        hi: 3.6,
        top: 1,
        bottom: 0,
        vLabel: 'p',
        hLabel: 'V',
      })
      const a = 0.75,
        b = 2.78,
        iso = (v) => (a * 0.9) / v,
        upper = (v) => 0.39 + (0.51 * a) / v
      return (
        (i === 2 ? smoothFill(upper, a, b, pos, fog) : '') +
        axes +
        trace(iso, a, b, blue) +
        trace(upper, a, b, teal) +
        arrow(...pos(1.32, iso(1.32)), ...pos(1.59, iso(1.59)), blue) +
        arrow(...pos(1.32, upper(1.32)), ...pos(1.59, upper(1.59)), teal) +
        lineAt(b, 0, b, upper(b)) +
        [
          [a, 0.9, 'a'],
          [b, iso(b), 'b'],
          [b, upper(b), 'c'],
        ]
          .map(
            ([v, h, name]) =>
              mark(v, h, edge, 4) + label(X(v) + (v === a ? -16 : 15), Y(h) + 4, name, ink, 16)
          )
          .join('') +
        (i === 2
          ? label(140, 145, '对外做功', teal) + label(192, 26, '内能增加', brick)
          : i === 1
            ? lineAt(0, iso(b), b, iso(b)) +
              lineAt(0, upper(b), b, upper(b)) +
              arrow(X(b), Y(iso(b)) - 5, X(b), Y(upper(b)) + 5, brick) +
              label(227, 42, 'c 点压强高', brick, 16)
            : label(111, 125, '等温线', blue)) +
        note(
          [
            '从同一个初态出发，比较 b、c 两个末态',
            '同体积比压强，c 的温度高于 b',
            '从 a 到 c 既升温又膨胀，气体一定吸热',
          ][i],
          i,
          193
        )
      )
    },
    [
      [
        '用等温线作参照',
        'a 到 b 等温，所以 $T_a=T_b$。b、c 体积相同而 $p_c>p_b$。由理想气体状态方程，$T_c>T_b=T_a$。',
      ],
      [
        '分清热和功',
        String.raw`a 到 c 温度上升，理想气体内能增加。体积增大，气体对外做正功，图中阴影面积表示这部分功。以气体对外做的功为 $W$，所需热量 $Q=\Delta U+W>0$。`,
      ],
    ],
    206
  )

  // 单端开口的等截面玻璃管。用密封端作量取气柱长度的起点。
  function sealedColumn(x, bottom, total, gas, hg, angle = 0, fill = ice, a = 15) {
    const m = gas + hg
    return g(
      x,
      bottom,
      r(-a, -gas, 2 * a, gas - a + 2, fill) +
        p('M-' + a + ' -' + a + 'Q-' + a + ' 0 0 0Q' + a + ' 0 ' + a + ' -' + a, 'none', 0, fill) +
        r(-a, -m, 2 * a, hg, line) +
        l(-a, -gas, a, -gas, edge, 2.2) +
        l(-a, -m, a, -m, edge, 2.2) +
        l(4 - a, 3 - m, 4 - a, -gas - 4, white, 2.4) +
        p(
          'M-' + a + ' -' + total + 'V-' + a + 'Q-' + a + ' 0 0 0Q' + a + ' 0 ' + a + ' -' + a + 'V-' + total,
          ink,
          2.4
        ),
      angle
    )
  }
  examFigure(
    'P2022-海南-17',
    '均匀玻璃管由水平转到开口朝上，水银柱封住管中一段气体',
    (i) => {
      if (i === 1)
        return (
          sealedColumn(146, 178, 161, 66, 62.7) +
          arrow(146, 23, 146, 43, edge) +
          label(223, 28, '76 cmHg', edge) +
          dim(117, 49.3, 117, 112, edge) +
          label(82, 85, '19 cm', edge) +
          dim(117, 112, 117, 178, teal) +
          label(82, 148, '20 cm', teal) +
          label(235, 84, '水银柱', edge) +
          arrow(212, 84, 162, 84, edge) +
          l(155, 145, 186, 145, blue, 1.4) +
          label(229, 150, '95 cmHg', blue) +
          note('等温压缩时，外界对气体做功，气体放热', i, 206)
        )
      if (i === 2)
        return (
          [0, 1]
            .map((j) => {
              const x = 62 + 175 * j,
                h = 60 + 12 * j
              return (
                sealedColumn(x, 174, 158, h, 57, 0, j ? warm : ice) +
                dim(x + 30, 174 - h, x + 30, 174, teal) +
                label(x + 64, 179 - h / 2, j ? '24 cm' : '20 cm', teal) +
                dim(x + 30, 117 - h, x + 30, 174 - h, edge) +
                label(x + 64, 151 - h, '19 cm', edge) +
                label(x + 54, 28, j ? '360 K' : '300 K', j ? brick : blue)
              )
            })
            .join('') +
          vec(151, 30, 205, 30, '升温', 178, 20, brick) +
          note('水银柱高度不变，气体等压膨胀', i, 206)
        )
      return (
        sealedColumn(321, 92, 287, 137.5, 104.5, -90) +
        brace(79, 55, 183.5, '19 cm', edge, -10) +
        brace(183.5, 55, 321, '25 cm', blue, -10) +
        label(128, 97, '水银', edge) +
        label(248, 97, '300 K', blue) +
        label(86, 142, '大气压 76 cmHg', edge) +
        arcArrow(233, 168, 36, -145, -38, teal, 2.2) +
        label(235, 184, '开口转向上', teal) +
        note('图示初态，转动时温度不变', i, 206)
      )
    },
    [
      [
        '随水银柱转动',
        String.raw`水平时 $p_1=p_0$。开口朝上时，水银柱下方压强为 $76+19=95\ \mathrm{cmHg}$。等温时 $p_1l_1=p_2l_2$，得 $l_2=20\ \mathrm{cm}$。内能不变，外界对气体做功，气体放热。`,
      ],
      [
        '竖直状态下升温',
        String.raw`大气压和水银柱高度不变，封闭气体的压强保持不变。等压过程中，$l_3/l_2=T_2/T_1=360/300$，所以 $l_3=24\ \mathrm{cm}$。`,
      ],
    ],
    219
  )

  function tensionGauge(x, y, b) {
    const h = b ? 36 : 0
    return g(
      x,
      y,
      r(-63, 0, 126, 53, ice) +
        r(-19, 52, 38, h + 1, ice) +
        wire(
          [
            [-19, 99],
            [-19, 53],
            [-63, 53],
            [-63, 0],
            [63, 0],
            [63, 53],
            [19, 53],
            [19, 99],
          ],
          ink
        ) +
        dash(-19, b ? 53 : 89, 19, b ? 53 : 89) +
        panel(-20, 53 + h, 40, 10, 'slate') +
        label(0, 32, b ? '10.0 L' : '9.9 L', blue, 15) +
        label(33, 68, 'A') +
        label(33, 97, 'B') +
        dim(-35, 54, -35, 90, teal) +
        label(-67, 78, '10 cm', teal) +
        l(0, h + 63, 0, 110 + h, edge, 1.9) +
        wire(
          [
            [-24, 130 + h],
            [-24, 110 + h],
            [24, 110 + h],
            [24, 130 + h],
          ],
          ink,
          4
        )
    )
  }
  function vortexTube() {
    return (
      r(72, 62, 232, 79, ice) +
      r(72, 62, 232, 20, warm) +
      r(72, 121, 232, 20, warm) +
      wire(
        [
          [19, 89],
          [72, 89],
          [72, 62],
          [112, 62],
          [112, 29],
        ],
        ink
      ) +
      wire(
        [
          [128, 29],
          [128, 62],
          [328, 62],
        ],
        ink
      ) +
      wire(
        [
          [19, 114],
          [72, 114],
          [72, 141],
          [328, 141],
        ],
        ink
      ) +
      panel(259, 84, 11, 35, 'slate') +
      label(120, 20, '高压氮气', edge) +
      arrow(120, 30, 120, 84, edge, 2.4) +
      rep(4, (j) => ellipse(145 + j * 30, 101, 11, 31, 'none', sea, 1.55)) +
      arrow(247, 102, 24, 102, blue, 3) +
      label(40, 77, 'A 冷', blue) +
      rep(2, (j) => arrow(208, 73 + 57 * j, 329, 73 + 57 * j, brick, 3)) +
      label(312, 50, 'B 热', brick) +
      l(264, 123, 264, 152, gray, 1.4) +
      label(264, 170, '挡板', edge)
    )
  }
  examFigure(
    'P2022-湖南-15',
    '导热汽缸的活塞下悬挂 U 形金属丝，活塞可从 A 移至 B',
    (i) => {
      if (i === 1) return vortexTube() + note('高压气源给气体分离提供了条件', i, 216)
      if (i === 2)
        return (
          panel(140, 96, 80, 17, 'slate') +
          l(180, 112, 180, 144, edge, 2) +
          wire(
            [
              [154, 167],
              [154, 145],
              [206, 145],
              [206, 167],
            ],
            ink,
            4
          ) +
          vec(180, 31, 180, 95, '内压作用 p₁S', 114, 51, blue) +
          vec(115, 187, 115, 112, '向上 p₀S', 74, 152, teal) +
          vec(241, 113, 241, 165, '总重 1 N', 287, 143, brick) +
          l(118, 111, 140, 111, gray, 1.4) +
          l(220, 111, 239, 111, gray, 1.4) +
          label(178, 23, '合看活塞和金属丝', edge) +
          note('初态无液体拉力，大气压从下方托住活塞', i, 216)
        )
      if (i === 3)
        return (
          r(30, 181, 189, 20, ice) +
          surface(30, 181, 189) +
          wire([
            [30, 160],
            [30, 201],
            [219, 201],
            [219, 160],
          ]) +
          tensionGauge(126, 18, true) +
          vec(250, 83, 250, 30, '缓慢上提', 296, 52, teal) +
          arrow(166, 162, 166, 193, brick, 2.8) +
          label(267, 174, '液体向下拉', brick) +
          label(291, 110, '内压减小', blue) +
          note('内压减小，液体的拉力补上这部分差值', i, 216)
        )
      return (
        tensionGauge(121, 15, false) +
        label(281, 38, '活塞 90 g', edge) +
        l(144, 68, 232, 39, edge, 1.4) +
        label(280, 112, '金属丝 10 g', edge) +
        l(151, 126, 231, 110, edge, 1.4) +
        r(35, 171, 176, 28, ice) +
        surface(35, 171, 176) +
        wire([
          [35, 158],
          [35, 199],
          [211, 199],
          [211, 158],
        ]) +
        label(280, 184, '待测液体', blue) +
        note('初态活塞在 A，金属丝尚未接触液体', i, 216)
      )
    },
    [
      [
        '先看涡流管',
        '按题设，热运动速率较小的分子更多分布在中心，冷气折返至 A，热气流向 B。不能只凭温度比较两股气体的内能。分离过程利用高压气源，符合热力学第一、第二定律。',
      ],
      [
        '再看活塞初平衡',
        String.raw`活塞和金属丝总重 $G=1\ \mathrm N$，面积 $S=10^{-3}\ \mathrm{m^2}$。初态 $p_0S=p_1S+G$，所以 $p_1=1.00\times10^5\ \mathrm{Pa}$。`,
      ],
      [
        '求液体拉力',
        String.raw`在 B 时，体积增加 $Sh=0.1\ \mathrm L$。等温膨胀后 $p_2=p_1\times9.9/10=9.9\times10^4\ \mathrm{Pa}$。平衡式为 $p_0S=p_2S+G+F$，两式相减得 $F=(p_1-p_2)S=1\ \mathrm N$。`,
      ],
    ],
    229
  )
  function researchBlimp(x, y) {
    return g(
      x,
      y,
      area(
        [
          [-42, 12],
          [-71, 35],
          [-67, 5],
          [-70, -29],
          [-44, -13],
        ],
        teal
      ) +
        p('M-69 0Q-32 -37 24 -29Q68 -21 68 0Q67 25 27 28Q-23 34 -69 0Z', edge, 2, ivory) +
        p('M-68 0Q10 11 68 0', blue, 4.1) +
        p('M-53 -2Q12 -35 59 -12', sea, 2) +
        l(-19, 24, 0, 42, edge, 1.6) +
        l(29, 28, 13, 42, edge, 1.6) +
        panel(-7, 41, 29, 13, 'slate') +
        r(0, 44, 5, 4, mint) +
        r(9, 44, 5, 4, mint)
    )
  }
  examFigure(
    'P2022-重庆-15',
    '摄氏温度作横轴的压强图，Ⅰ 等容，Ⅱ 等压',
    (i) => {
      if (i === 1)
        return (
          researchBlimp(111, 89) +
          vec(204, 148, 204, 38, '上升', 239, 51, teal) +
          label(278, 93, '温度降低', blue) +
          label(277, 138, '体积不变', edge) +
          note('定量理想气体等容降温，内能减小', i, 216)
        )
      const { axes, X, Y, trace, mark, lineAt } = chart({
        x: 49,
        w: 238,
        y: 102,
        h: 128,
        hi: 1,
        top: 1,
        bottom: 0,
        hLabel: 't/℃',
        vLabel: 'p/Pa',
        xt: [
          [0, '0'],
          [0.424, 't₁'],
        ],
        yt: [[0.66, 'p₁'], [0.84, 'p₂'], ...(i ? [[0.51, 'p₀']] : [])],
      })
      return (
        axes +
        trace((x) => 0.51 + (0.33 * x) / 0.93, 0, 0.93, blue) +
        trace(() => 0.84, 0, 0.93, teal) +
        lineAt(0, 0.66, 0.424, 0.66) +
        lineAt(0.424, 0, 0.424, 0.66) +
        mark(0.424, 0.66, blue) +
        label(237, 97, 'Ⅰ', blue, 16) +
        label(135, 46, 'Ⅱ', teal, 16) +
        (i === 3
          ? mark(0, 0.84, teal, 5) +
            mark(0, 0.51, blue, 5) +
            label(98, 137, '同温比体积', teal) +
            label(231, 130, 'p₀V₁ = p₂V₂', teal)
          : i === 2
            ? mark(0, 0.51, blue, 5) + label(104, 143, '273 K', blue) + label(225, 141, '(t₁ + 273) K', blue)
            : label(203, 135, 'V₁ 不变', blue)) +
        note(
          ['读图时留意横轴用的是摄氏温度', '', '将摄氏温度改写成热力学温度', '在纵轴上取同温的两个状态'][i],
          i,
          216
        )
      )
    },
    [
      ['先看浮空艇', '气体等容，不对外做功。温度降低时，压强变小，理想气体内能减小，气体向外放热。'],
      [
        '换算成开尔文',
        '图线 Ⅰ 上体积为 $V_1$，压强与热力学温度成正比。由 $p_0/273=p_1/(t_1+273)$ 得 $p_0=273p_1/(t_1+273)$。',
      ],
      [
        '沿纵轴找同温状态',
        String.raw`两条图线与纵轴的交点都对应 $0\,^\circ\mathrm C$。图线 Ⅰ 给出 $p_0,V_1$，图线 Ⅱ 给出 $p_2,V_2$。由 $p_0V_1=p_2V_2$ 得 $V_2=\dfrac{273p_1V_1}{p_2(t_1+273)}$。`,
      ],
    ],
    229
  )

  const smallWeight = (x, y, color = 'ochre') =>
    g(x, y, panel(-10, -17, 20, 17, color) + panel(-6, -23, 12, 8, color))
  function cylinderBody(x, y, total, w, h, { fill = ice, angle = 0, piston = 'slate', thick = 12 } = {}) {
    return g(
      x,
      y,
      r(-w / 2, -h, w, h, fill) +
        wire(
          [
            [-w / 2, -total],
            [-w / 2, 0],
            [w / 2, 0],
            [w / 2, -total],
          ],
          ink,
          3
        ) +
        panel(-w / 2, -h - thick, w, thick, piston),
      angle
    )
  }
  examFigure(
    'P2023-上海-17',
    '轻活塞上逐次增放砝码，测量活塞下方气柱的高度 h',
    (i) => {
      if (i === 2) {
        const { axes, X, Y, mark, trace } = chart({
          x: 63,
          y: 108,
          w: 219,
          h: 151,
          top: 0.7,
          bottom: -0.45,
          vLabel: 'm',
          hLabel: '1/h',
          yt: [[-0.3, 'b']],
        })
        return (
          axes +
          trace((q) => q - 0.3, 0, 0.3, gray, 2, 20, '4 4') +
          trace((q) => q - 0.3, 0.3, 0.96, teal) +
          mark(0, -0.3, brick) +
          mark(0.3, 0, teal, 4) +
          label(X(0.3), Y(0) - 14, '−b/k', teal) +
          label(253, 98, '斜率 k', teal) +
          label(209, 169, '无砝码时 m = 0', edge) +
          note('横截距表示空载高度的倒数', i, 212)
        )
      }
      if (i === 1)
        return (
          panel(111, 85, 137, 17, 'slate') +
          vec(130, 43, 130, 83, 'p₀S', 97, 56, edge) +
          vec(216, 48, 216, 83, 'mg', 243, 61, brick) +
          vec(177, 179, 177, 104, 'pS', 201, 151, blue) +
          label(267, 149, 'V = Sh', edge) +
          note('活塞平衡，向上的压力等于两项向下力之和', i, 212)
        )
      return (
        cylinderBody(155, 177, 155, 169, 105) +
        smallWeight(146, 60) +
        smallWeight(177, 60) +
        dim(254, 72, 254, 177, teal) +
        label(270, 126, 'h', teal, 16) +
        label(155, 132, '封闭气体', blue) +
        label(297, 42, '砝码总质量 m', edge) +
        label(65, 25, '大气压 p₀', edge) +
        note('待活塞平衡，再记录砝码总质量和气柱高度', i, 212)
      )
    },
    [
      [
        '把压力写成质量的函数',
        '活塞轻且无摩擦，$pS=p_0S+mg$。气缸导热，待气体恢复到环境温度有 $pV$ 不变，即 $(p_0S+mg)h$ 不变。',
      ],
      [
        '分别看两轴截距',
        '把上式整理成 $m=k(1/h)-p_0S/g$，读出 $b=-p_0S/g$，故 $p_0=-bg/S$。令 $m=0$，得 $1/h=-b/k$，空载高度为 $-k/b$。',
      ],
    ],
    225
  )

  examFigure(
    'P2023-上海-4',
    '压强体积图上两段反比例曲线由竖直线段连接',
    (i) => {
      const { axes, trace, X, Y, pos, stroke, mark } = chart({
        x: 45,
        w: 236,
        y: 99,
        h: 125,
        hi: 3.5,
        top: 1,
        bottom: 0,
        hLabel: 'V',
        vLabel: 'p',
      })
      const x = 0.97,
        z = 2.97,
        m = 0.91,
        n = 0.56,
        points = [
          [x, m, 'a'],
          [z, m, 'b'],
          [z, n, 'c'],
          [x, n, 'd'],
        ]
      return (
        axes +
        trace((v) => m / v, x, z, i ? teal : edge) +
        trace((v) => n / v, x, z, i ? blue : edge) +
        [x, z]
          .map((u) =>
            stroke(
              [
                [u, n / u],
                [u, m / u],
              ],
              u === z && i === 2 ? brick : edge,
              i === 2 && u === z ? 4.7 : 2.2
            )
          )
          .join('') +
        points
          .map(
            ([u, h, c]) =>
              mark(u, h / u, edge) +
              label(X(u) + (u === x ? -16 : 16), Y(h / u) + (u === x ? 4 : c === 'b' ? -2 : 11), c, ink, 16)
          )
          .join('') +
        (i === 2
          ? arrow(...pos(2.77, n / z), ...pos(2.77, m / z), brick, 2) + label(241, 61, 'b 的压强大', brick)
          : i === 1
            ? label(233, 54, 'a、b 同温', teal) + label(153, 146, 'c、d 同温', blue)
            : label(238, 55, '两段反比例曲线', edge)) +
        note(
          ['ad、bc 平行于压强轴', '同一条反比例曲线上 pV 相同', '体积相同，压强较大的状态温度较高'][i],
          i,
          194
        )
      )
    },
    [
      [
        '对照两条等温线',
        '定量理想气体的 $pV$ 与 $T$ 成正比。曲线 ab 上 $pV$ 不变，曲线 cd 上也一样，因而 $T_a=T_b$，$T_c=T_d$。',
      ],
      ['沿竖直线比温度', 'b、c 的体积相同，$p_b>p_c$，可得 $T_b>T_c$。合起来即 $T_a=T_b>T_c=T_d$。'],
    ],
    207
  )
  function syringe(x, y, h = 58, shift = 0, stand = true, open = stand) {
    return g(
      x,
      y,
      (stand
        ? panel(-75, -151, 9, 183, 'slate') +
          panel(-91, 31, 128, 11, 'slate') +
          panel(-77, -83, 100, 11, 'slate')
        : '') +
        r(-20, -h, 40, h, ice) +
        wire(
          [
            [-21, -102],
            [-21, 0],
            [-4, 0],
            [-4, 10],
          ],
          edge,
          2.1
        ) +
        wire(
          [
            [4, 10],
            [4, 0],
            [21, 0],
            [21, -102],
          ],
          edge,
          2.1
        ) +
        (open ? '' : l(-4, 10, 4, 10, edge, 2.1)) +
        panel(-5, -h - 71, 10, 64, 'slate') +
        panel(-21, -h - 10, 42, 10, 'slate') +
        rep(19, (j) => l(-20, -5 - j * 5, -(j % 5 ? 15 : 9), -5 - j * 5, edge, 1.4)) +
        (stand ? ball(-70, -78, 6, 'ochre') : ''),
      shift
    )
  }
  examFigure(
    'P2023-山东-13',
    '注射器与压强传感器相连，通过增加砝码改变封闭气体的体积',
    (i) => {
      if (i === 1) {
        const { axes, trace, mark, lineAt, X, Y } = chart({
          x: 60,
          y: 100,
          w: 230,
          h: 119,
          lo: 50,
          hi: 110,
          base: 100,
          bottom: 100,
          top: 220,
          vLabel: 'p/kPa',
          hLabel: '',
          xt: [50, 60, 70, 80, 90, 100],
          yt: [100, 140, 180, 220],
        })
        return (
          grid(60, 40.5, 230, 119, 230 / 30, 119 / 30) +
          axes +
          trace((x) => 2.04 * x, 50, 220 / 2.04, teal) +
          lineAt(50, 204, 100, 204, brick) +
          lineAt(100, 100, 100, 204, brick) +
          mark(100, 204, brick, 4) +
          label(170, 27, '204 kPa', brick) +
          label(205, 196, '体积倒数 / (10⁻³ mL⁻¹)', edge, 13) +
          note('按原图局部坐标读数，横纵轴均有截取', i, 218)
        )
      }
      if (i === 2)
        return (
          [0, 1]
            .map((j) => {
              const w = j ? 117 : 234,
                q = j ? 76 : 38,
                y = 93 + j * 91
              return (
                r(46, y - q, w - 18, q, ice) +
                r(46 + w - 18, y - q, 18, q, warm) +
                wire(
                  [
                    [46, y - q],
                    [46 + w, y - q],
                    [46 + w, y],
                    [46, y],
                    [46, y - q],
                  ],
                  edge,
                  1.8
                ) +
                l(46 + w - 18, y - q, 46 + w - 18, y, brick, 2) +
                label(46 + (w - 18) / 2, y - q / 2 + 5, 'pV₀', blue, 15) +
                label(24, y - q / 2 + 5, j ? '高' : '低', edge) +
                label(319 - j * 70, y - q / 2 + 4, 'pΔV', brick) +
                l(47 + w, y - q / 2, 294 - j * 70, y - q / 2, brick, 1.5)
              )
            })
            .join('') +
          label(180, 29, '矩形高表示压强，宽表示体积', edge) +
          note('漏算了连接管的气体，乘积偏小', i, 218)
        )
      return (
        syringe(119, 155, 50) +
        panel(82, 31, 74, 8, 'slate') +
        smallWeight(103, 31) +
        smallWeight(131, 31) +
        p('M119 162V173H210', edge, 10) +
        p('M119 162V173H210', ice, 6) +
        panel(206, 153, 120, 40, 'slate') +
        r(212, 159, 108, 28, ivory) +
        label(266, 178, '压强传感器', blue) +
        label(247, 40, '逐次加砝码', edge) +
        label(232, 84, '示数 V₀', edge) +
        l(130, 132, 198, 83, blue, 1.5) +
        label(251, 129, '连接管容积 ΔV', teal) +
        l(190, 127, 166, 168, teal, 1.5) +
        note('每次等气体状态稳定后再读数', i, 218)
      )
    },
    [
      [
        '看坐标倍率',
        String.raw`等温时 $p$ 与 $1/V$ 成正比。$V=10.0\ \mathrm{mL}$ 时，$1/V=100\times10^{-3}\ \mathrm{mL^{-1}}$。在横轴找到 100，读得 $p=2.04\times10^5\ \mathrm{Pa}$。`,
      ],
      [
        '比较漏计的乘积',
        String.raw`正确的气体体积为 $V_0+\Delta V$。漏算连接管时，乘积少了 $p(V_0+\Delta V)-pV_0=p\Delta V$。连接管容积固定，压强越大，误差的绝对值越大。`,
      ],
    ],
    231
  )

  examFigure(
    'P2023-广东-13',
    '气泡由 A 等温膨胀到 B，再绝热压缩到 C，C 与 A 的体积相同',
    (i) => {
      const { axes, X, Y, pos, mark, lineAt, trace } = chart({
        x: 67,
        y: 100,
        w: 220,
        h: 138,
        hi: 5.8,
        top: 2.13,
        bottom: 0,
        vLabel: 'p',
        hLabel: 'V',
        xt: [
          [1, 'V₀'],
          [5, '5V₀'],
        ],
        yt: [
          [1, 'p₀'],
          [1.9, '1.9p₀'],
        ],
      })
      // 图像插值只用来穿过题给两端，作答无需算绝热指数。
      const iso = (v) => 1 / v,
        adi = (v) => 1.9 / Math.pow(v, Math.log(9.5) / Math.log(5))
      return (
        (i === 3 ? smoothFill(adi, 1, 5, pos, warm) : '') +
        axes +
        trace(iso, 1, 5, blue, i === 1 ? 3.6 : 2.15) +
        trace(adi, 1, 5, brick, i === 3 ? 3.6 : 2.15) +
        arrow(...pos(1.52, iso(1.52)), ...pos(1.95, iso(1.95)), blue) +
        arrow(...pos(2, adi(2)), ...pos(1.66, adi(1.66)), brick) +
        lineAt(1, 0, 1, 1.9, i === 2 ? teal : gray) +
        lineAt(0, 1, 1, 1) +
        lineAt(0, 1.9, 1, 1.9) +
        lineAt(5, 0, 5, 0.2) +
        [
          [1, 1, 'A', -15, 18],
          [1, 1.9, 'C', 17, 4],
          [5, 0.2, 'B', 17, -5],
        ]
          .map(([v, h, name, u, y]) => mark(v, h, edge) + label(X(v) + u, Y(h) + y, name, ink, 15))
          .join('') +
        (i === 3
          ? label(224, 68, '外界做功 W', brick) + label(218, 94, '绝热 Q = 0', edge)
          : i === 2
            ? dim(95, 104, 95, 46, teal) + label(219, 58, '同体积比温度', teal)
            : i === 1
              ? lineAt(0, 0.2, 5, 0.2, blue) +
                label(218, 64, '体积变为 5 倍', edge) +
                label(241, 95, '压强变为 1/5', blue)
              : label(197, 78, '绝热', brick) + label(130, 154, '等温', blue)) +
        note(
          [
            '按箭头先膨胀后收缩',
            '先只看 A 到 B 的等温段',
            '绕开中间态，直接比较 A 和 C',
            '内能的增加全来自外界对气体做的功',
          ][i],
          i,
          214
        )
      )
    },
    [
      ['膨胀时温度不变', '由 $p_0V_0=p_B(5V_0)$ 可知 $p_B=p_0/5$。'],
      [
        '找同体积的两点',
        'A、C 都在 $V=V_0$ 这条竖直线上。由 $T_C/T_0=p_C/p_0$，得 $T_C=1.9T_0$。这只是比较两个状态，实际过程并非等容。',
      ],
      [
        '收缩时没有热交换',
        String.raw`B 到 C 绝热，$Q=0$。以外界对气体做的功为正，图中阴影面积表示 $W$，所以 $\Delta U=Q+W=W$，气体内能增加。`,
      ],
    ],
    227
  )

  examFigure(
    'P2023-江苏-3',
    '压强与热力学温度关系图中，A 到 B 的直线延长后经过原点',
    (i) => {
      if (i === 2)
        return (
          gasBox(17, 52, 145, 108, { moving: true, scale: 0.77 }) +
          gasBox(195, 52, 145, 108, { moving: true, scale: 1.25, hot: true, fill: warm }) +
          label(89, 30, 'A', blue, 17) +
          label(267, 30, 'B', brick, 17) +
          arrow(128, 26, 230, 26, teal, 2.25) +
          label(177, 186, '分子数密度相同，平均速率增大', edge) +
          note('每秒碰到单位面积器壁的分子数增多', i, 216)
        )
      const { axes, pos, trace, X, Y, mark, lineAt } = chart({
        x: 52,
        w: 224,
        h: 126,
        y: 95,
        vLabel: 'p',
        hLabel: 'T',
        bottom: 0,
        xt: i
          ? [
              [0.4, 'T₁'],
              [0.91, 'T₂'],
            ]
          : [],
        yt: i
          ? [
              [0.4, 'p₁'],
              [0.91, 'p₂'],
            ]
          : [],
      })
      return (
        axes +
        trace((u) => u, 0, 0.4, gray, 1.6, 28, '4 4') +
        trace((u) => u, 0.4, 0.91, teal) +
        arrow(...pos(0.58, 0.58), ...pos(0.69, 0.69), teal, 2.5) +
        [0.4, 0.91]
          .map(
            (v, j) =>
              (i ? lineAt(0, v, v, v) + lineAt(v, 0, v, v) : '') +
              mark(v, v, j ? brick : blue, 4.6) +
              label(X(v) + 16, Y(v) - 6, j ? 'B' : 'A', ink, 15)
          )
          .join('') +
        label(38, 177, 'O') +
        (i ? label(125, 46, 'p/T 相同', teal) + label(226, 142, '体积不变', edge) : '') +
        note(i ? '直线斜率相同，气体的体积不变' : '同一密闭容器中的定量理想气体', i, 216)
      )
    },
    [
      [
        '读过原点的斜率',
        '在 $p$ 与 $T$ 的图中，直线过原点，$p/T$ 不变。定量理想气体的 $pV/T$ 不变，因此体积没有变化，分子数密度也不变。',
      ],
      [
        '再比较分子运动',
        '从 A 到 B 温度上升，分子的平均动能增大。在数密度不变时，分子撞击器壁更频繁，单位时间、单位面积受到的冲量增大，对应压强增大。',
      ],
    ],
    229
  )
  function pistonMeter(x, y, angle = -90) {
    return g(
      x,
      y,
      p('M-34 -8Q-29 -37 0 -37Q29 -37 34 -8L0 0Z', edge, 2, ivory) +
        rep(11, (j) =>
          l(...xy(0, 0, j % 5 === 0 ? 23 : 28, -162 + 14.4 * j), ...xy(0, 0, 33, -162 + 14.4 * j), edge, 1.5)
        ) +
        pointer(0, 0, 27, angle, brick, 2.4) +
        ball(0, 0, 5, 'slate')
    )
  }
  examFigure(
    'P2023-江苏-9',
    '压力表与柱塞相连，注射器下端用橡胶套封闭一段空气',
    (i) => {
      const h = i === 2 ? 58 : 26,
        y = 172
      return (
        panel(39, 61, 9, 134, 'slate') +
        panel(25, 190, 185, 10, 'slate') +
        panel(35, 89, 148, 10, 'slate') +
        syringe(150, y, h, 0, false) +
        pistonMeter(150, y - h - 71, i === 2 ? -127 : -90) +
        panel(142, 174, 16, 11, i === 1 ? 'clay' : 'slate') +
        (i === 2
          ? dash(129, 146, 171, 146, edge) +
            arrow(102, 148, 102, 115, teal, 2.65) +
            label(264, 70, '缓慢上拉', teal) +
            label(254, 169, '气体膨胀', edge) +
            rep(2, (j) => arrow(220, 123 + j * 14, 174, 123 + j * 14, brick, 2.4)) +
            label(273, 130, '从外界吸热', brick)
          : i === 1
            ? l(159, 180, 211, 180, brick, 1.5) +
              label(262, 185, '橡胶套密封', brick) +
              label(271, 90, '不另接注射器', edge) +
              label(267, 132, '气体质量固定', teal)
            : label(244, 51, '压力表', edge) +
              l(182, 51, 213, 46, edge, 1.4) +
              label(244, 114, '柱塞', edge) +
              l(155, 113, 217, 110, edge, 1.4) +
              label(247, 152, '空气柱', blue) +
              l(164, 154, 212, 148, blue, 1.4) +
              label(246, 185, '橡胶套', edge) +
              l(159, 180, 211, 180, edge, 1.4)) +
        note(
          [
            '改变空气柱体积，探究等温过程',
            '条件一，保持气体的质量不变',
            '条件二，给气体足够时间与外界交换热量',
          ][i],
          i,
          220
        )
      )
    },
    [
      ['固定研究对象', '保持橡胶套密封，取同一段气体来研究。另接注射器充气会改变这段空气的质量。'],
      [
        '让气体维持等温',
        '快速下压会使气体明显升温。缓慢向上拉柱塞，气体膨胀做功的同时能从外界吸热，温度近似保持不变。待示数稳定再记录。',
      ],
    ],
    233
  )

  function gourd(x, y, h = 18, tone = ice) {
    return g(
      x,
      y,
      p(
        'M-5 0Q-6 7 -15 14Q-32 29 -12 44Q-3 52 -15 56Q-46 69 -40 89Q-35 102 0 102Q35 102 40 89Q46 69 15 56Q3 52 12 44Q32 29 15 14Q6 7 5 0',
        rust,
        2.5,
        tone
      ) +
        p('M-28 87Q-32 77 -21 71M-15 30Q-15 24 -9 21', white, 4) +
        r(-5, -h, 10, h, tone) +
        r(-6, -h - 6, 12, 6, blue) +
        l(-6, -92, -6, 0, edge, 2.1) +
        l(6, -92, 6, 0, edge, 2.1) +
        panel(-10, -4, 20, 7, 'ochre')
    )
  }
  examFigure(
    'P2023-河北-13',
    '葫芦口竖直插有细管，一小段水柱封住葫芦和管内的氮气',
    (i) => {
      if (i === 3)
        return (
          [300, 273]
            .map((T, j) => {
              const w = (197 * T) / 300,
                y = 45 + j * 74
              return (
                r(91, y, w, 38, j ? ice : fog) +
                wire(
                  [
                    [91, y],
                    [91 + w, y],
                    [91 + w, y + 38],
                    [91, y + 38],
                    [91, y],
                  ],
                  j ? blue : teal,
                  1.9
                ) +
                label(54, y + 25, T + ' K', edge) +
                label(91 + w / 2, y + 25, j ? '109.2 cm³' : '120 cm³', j ? blue : teal) +
                rep(7, (k) => ball(98 + (w * (k + 0.65)) / 8, y + 8, 3.4, 'azure'))
              )
            })
            .join('') +
          label(180, 23, '同一份氮气，压强不变', edge) +
          label(180, 183, '换算后再用 22.4 L/mol', teal) +
          note('降温后体积变小，氮气分子数不变', i, 224)
        )
      return (
        [10, 50]
          .map((h, j) => {
            const x = 78 + 168 * j,
              q = h * 1.5
            return (
              gourd(x, 105, q, j ? warm : ice) +
              dim(x + 22, 105 - q, x + 22, 105, edge) +
              label(x + 52, 109 - q / 2, h + ' cm', edge, 13) +
              label(x - 35, 23, j ? '310 K' : '300 K', j ? brick : blue) +
              label(x, 191, i === 2 ? 'V' : i ? '氮气' : 'N₂', edge, 16) +
              (i === 2
                ? label(x - 44, 62, j ? '5 cm³' : '1 cm³', j ? brick : blue, 13) +
                  l(x - 24, 66, x - 4, 109 - q * 0.5, edge, 1.6)
                : '')
            )
          })
          .join('') +
        (i === 1
          ? dash(228, 90, 258, 90, blue) + arrow(223, 90, 223, 30, teal, 2.6) + label(185, 64, '40 cm', teal)
          : i === 2
            ? ''
            : label(157, 43, '水柱', blue) + l(180, 39, 238, 27, blue, 1.6)) +
        note(
          ['管内截面积 0.1 cm²，水柱长度忽略不计', '水柱上移，氮气对外做功', '把葫芦和细管内的氮气体积相加'][
            i
          ],
          i,
          224
        )
      )
    },
    [
      [
        '先算新增的体积',
        String.raw`忽略水柱长度，封闭氮气的压强保持为大气压。$\Delta V=S\Delta l=4\ \mathrm{cm^3}$。氮气对外做功 $W=p\Delta V=10^5\times4\times10^{-6}=0.4\ \mathrm J$。`,
      ],
      [
        '再求葫芦容积',
        String.raw`设葫芦容积为 $V$，以立方厘米为单位。初末两态管内气体体积分别为 1 和 5。由等压关系 $\dfrac{V+1}{300}=\dfrac{V+5}{310}$，求得 $V=119\ \mathrm{cm^3}$。`,
      ],
      [
        '统一温压后数分子',
        String.raw`把初态氮气折算到题给摩尔体积对应的温度，$V^\prime=120\times273/300=109.2\ \mathrm{cm^3}$。换成升，分子数 $N=\dfrac{0.1092}{22.4}\times6.0\times10^{23}\approx2.9\times10^{21}$ 个。`,
      ],
    ],
    237
  )
  function popBottle(x, y, fill = ice, level = 0) {
    return g(
      x,
      y,
      p(
        'M-12 12V24Q-40 42 -38 54L-34 71V117Q-48 149 -22 155H22Q48 149 34 117V71L38 54Q40 42 12 24V12Z',
        edge,
        2.4,
        fill
      ) +
        (level ? r(-33, 116 - level, 66, level, blue) : '') +
        panel(-16, -2, 32, 16, 'ochre') +
        rep(3, (j) => l(-8 + j * 8, 1, -8 + j * 8, 10, rust, 1.5)) +
        l(-25, 64, -25, 107, white, 4) +
        l(-34, 116, 34, 116, edge, 2) +
        l(-34, 70, 34, 70, edge, 2)
    )
  }
  examFigure(
    'P2023-海南-16',
    '密封饮料瓶从同一初态出发，一次升温，一次等温挤压',
    (i) => {
      if (i === 1)
        return (
          [300, 310]
            .map((T, j) => {
              const x = 87 + j * 176
              return (
                popBottle(x, 34, j ? warm : ice) +
                label(x, 25, j ? '37 ℃' : '27 ℃', edge) +
                label(x, 128, T + ' K', j ? brick : blue) +
                label(x, 173, j ? '108.5 kPa' : '105.0 kPa', j ? brick : blue)
              )
            })
            .join('') +
          vec(144, 83, 209, 83, '等容升温', 176, 65, brick) +
          note('开尔文温度增至原来的 31/30', i, 218)
        )
      if (i === 2) {
        const { axes, trace, X, Y, lineAt, pos, mark } = chart({
          x: 60,
          w: 224,
          h: 119,
          y: 95,
          lo: 0.956,
          hi: 1.01,
          top: 109.5,
          bottom: 104,
          base: 104,
          vLabel: 'p/kPa',
          hLabel: 'V/V₀',
          xt: [
            [30 / 31, '30/31'],
            [1, '1'],
          ],
          yt: [105, [108.5, '108.5']],
        })
        return (
          axes +
          trace((v) => 105 / v, 30 / 31, 1, teal) +
          [1, 30 / 31]
            .map(
              (v) =>
                lineAt(0.956, 105 / v, v, 105 / v) + lineAt(v, 104, v, 105 / v) + mark(v, 105 / v, teal, 4)
            )
            .join('') +
          arrow(...pos(0.988, 105 / 0.988), ...pos(0.981, 105 / 0.981), teal) +
          label(235, 64, '等温压缩', teal) +
          label(160, 196, '取压强、体积比的局部范围', edge, 13) +
          note('在 27 ℃ 下压到相同压强，体积约为 0.97 倍', i, 218)
        )
      }
      return (
        popBottle(93, 31) +
        label(95, 127, '27 ℃', blue) +
        label(242, 54, '初态压强', edge) +
        label(244, 82, '1.050 × 10⁵ Pa', blue, 16) +
        label(238, 128, '先问等容升温', edge) +
        label(238, 161, '再问等温压缩', teal) +
        note('两个问题分别从同一初态出发', i, 218)
      )
    },
    [
      [
        '先让体积不变',
        String.raw`$27\,^\circ\mathrm C$ 和 $37\,^\circ\mathrm C$ 分别对应 300 K 和 310 K。等容时 $p/T$ 不变，故 $p^\prime=p\times310/300=1.085\times10^5\ \mathrm{Pa}$。`,
      ],
      [
        '再让温度不变',
        String.raw`从原来的 27 ℃ 出发，改用挤压使压强达到 $p^\prime$。由 $pV_0=p^\prime V$，有 $V/V_0=300/310\approx0.97$。`,
      ],
    ],
    231
  )

  function tinyValve(x, y, open = false, vertical = false) {
    return g(
      x,
      y,
      o(0, 0, 7, ivory, edge, 1.6) +
        l(open ? -8 : 0, open ? 0 : -8, open ? 8 : 0, open ? 0 : 8, open ? teal : brick, 3.1),
      vertical ? 90 : 0
    )
  }
  function brakeReservoir(x, y) {
    return g(
      x,
      y,
      r(0, 0, 117, 81, ice) +
        wire(
          [
            [0, 0],
            [117, 0],
            [117, 81],
            [0, 81],
            [0, 0],
          ],
          ink,
          2.5
        ) +
        panel(-8, 0, 15, 81, 'slate') +
        panel(-38, 37, 247, 9, 'slate') +
        o(-38, 41, 5, honey, ink, 1.5) +
        panel(205, 23, 66, 38, 'slate') +
        t(238, 47, '液压泵', white, 14)
    )
  }
  examFigure(
    'P2023-湖南-13',
    '助力活塞和液压泵相连，助力气室通过阀门与抽气气室连通',
    (i) => {
      const h = i === 2 ? 26 : i === 1 ? 54 : 0
      if (i === 3)
        return (
          brakeReservoir(79, 70) +
          vec(21, 92, 69, 92, 'p₀S', 39, 66, teal) +
          vec(114, 92, 87, 92, 'pₙS', 135, 97, blue) +
          arrow(95, 182, 210, 182, teal, 3.5) +
          label(260, 187, '助力方向', teal) +
          label(174, 31, '内压降低，大气压保持不变', edge) +
          note('两侧压力之差就是省下的力', i, 222)
        )
      return (
        brakeReservoir(64, 112) +
        label(124, 174, i ? 'V₀' : '助力气室 V₀', blue) +
        label(37, 133, 'p₀', edge) +
        cylinderBody(249, 82, 67, 70, h, { thick: 10 }) +
        panel(245, 2, 9, 70 - h, 'slate') +
        wire(
          [
            [166, 112],
            [166, 91],
            [231, 91],
            [231, 82],
          ],
          edge,
          4
        ) +
        wire(
          [
            [267, 82],
            [267, 92],
            [327, 92],
          ],
          edge,
          4
        ) +
        tinyValve(192, 91, i === 1) +
        tinyValve(290, 92, i === 2) +
        label(188, 74, 'K₁', edge) +
        label(301, 74, 'K₂', edge) +
        (i === 2
          ? arrow(294, 92, 340, 92, teal, 2.3) +
            arrow(312, 20, 312, 56, teal, 2.4) +
            label(82, 59, '助力室已封闭', edge) +
            label(297, 119, '排气', teal)
          : i === 1
            ? arrow(172, 91, 221, 91, teal, 2.4) +
              arrow(314, 57, 314, 18, teal, 2.4) +
              label(250, 60, 'V₁', blue) +
              label(91, 44, '抽气活塞上移', teal) +
              label(127, 142, 'p₁', blue)
            : label(96, 32, '抽气气室 V₁', edge) +
              l(157, 28, 216, 42, edge, 1.4) +
              label(283, 121, '活塞连杆', edge) +
              label(22, 169, 'A', ink) +
              label(257, 174, 'B', ink)) +
        note(
          [
            '抽气过程中，助力活塞保持不动',
            '打开 K₁，关闭 K₂，让气体等温膨胀',
            '关闭 K₁，打开 K₂，把抽气室排空',
          ][i],
          i,
          222
        )
      )
    },
    [
      [
        '第一次抽气',
        '最初的气体从体积 $V_0$ 等温膨胀到 $V_0+V_1$。两室压强相等时，$p_0V_0=p_1(V_0+V_1)$，即 $p_1=p_0V_0/(V_0+V_1)$。',
      ],
      [
        '每次只保留一定比例',
        '关 K₁ 后，排气不再影响助力室。下一次从 $p_1,V_0$ 开始重复。每次压强都乘 $k=V_0/(V_0+V_1)$，第 $n$ 次后 $p_n=p_0k^n$。',
      ],
      [
        '从压强差算助力',
        String.raw`大气对活塞向右的压力是 $p_0S$，气室内气体向左的压力是 $p_nS$。助力沿刹车方向，$\Delta F=(p_0-p_n)S=p_0S(1-k^n)$。`,
      ],
    ],
    235
  )

  examFigure(
    'P2023-辽宁-5',
    '压缩空气在压强和热力学温度图上经历一段水平直线和一段曲线',
    (i) => {
      const pv = i === 2
      // 以统一参数描述同一组状态，切换横轴时仍逐点满足 pV/T 为定值。
      const a = 0.42,
        b = 0.84,
        h = 0.8
      const { axes, trace, mark, lineAt, X, Y, pos, stroke } = chart({
        x: 50,
        w: 240,
        y: 102,
        h: 134,
        hi: pv ? 4.05 : 1,
        top: 1,
        bottom: 0,
        vLabel: 'p',
        hLabel: pv ? 'V' : 'T',
      })
      const exponent = 2.8
      const z = h * Math.pow(a / b, exponent),
        u = pv ? 0.5 : a,
        v = pv ? 1 : b,
        d = pv ? (0.5 * h) / z : a
      const branch = (q) => (pv ? h / Math.pow(q, exponent / (exponent - 1)) : h * Math.pow(q / b, exponent))
      return (
        axes +
        lineAt(0, h, u, h) +
        stroke(
          [
            [u, h],
            [v, h],
          ],
          teal
        ) +
        trace(branch, Math.min(v, d), Math.max(v, d), blue) +
        (i === 1
          ? lineAt(0, 0, v, h, teal) +
            lineAt(0, 0, d, z, brick) +
            label(245, 149, 'Oc 较平缓', brick) +
            label(88, 90, 'Ob 较陡', teal)
          : pv
            ? label(226, 47, '体积继续增大', blue) +
              arrow(...pos(1.5, branch(1.5)), ...pos(1.92, branch(1.92)), blue)
            : '') +
        [
          [u, h, 'a'],
          [v, h, 'b'],
          [d, z, 'c'],
        ]
          .map(
            ([x, y, s]) =>
              mark(x, y, edge, 4) +
              label(X(x) + (s === 'c' ? (pv ? 16 : -16) : 0), Y(y) + (s === 'c' ? -3 : -11), s, ink, 16)
          )
          .join('') +
        label(37, 185, 'O') +
        note(
          ['从 a 出发，经 b 到达 c', '同一份气体，p/T 越小，体积越大', '在 p–V 图上，b 到 c 应向右下方延伸'][
            i
          ],
          i,
          207
        )
      )
    },
    [
      [
        '比较原点连线的斜率',
        'a 到 b 等压升温，体积增大。再连接原点和 b、c，发现 $p_c/T_c<p_b/T_b$。由 $p/T$ 与 $1/V$ 成正比，得 $V_c>V_b$。',
      ],
      [
        '换成体积横轴',
        'a 到 b 仍是向右的水平线。b 到 c 虽然降温，但压强下降的比例更大，所以曲线向右下方走。a、c 同温，另有 $p_aV_a=p_cV_c$。',
      ],
    ],
    220
  )
  examFigure(
    'P2023-重庆-4',
    '密封气体的体积温度图包含一段斜线、一段竖线和一段水平线',
    (i) => {
      const pv = i === 2
      const { axes, stroke, lineAt, mark, X, Y, pos } = chart({
        x: 47,
        w: 241,
        y: 104,
        h: 132,
        vLabel: pv ? 'p' : 'V',
        hLabel: 'T',
        bottom: 0,
        top: 1,
      })
      const pts = pv
        ? [
            [0.24, 0.84],
            [0.56, 0.84],
            [0.56, 0.42],
            [0.89, 0.6675],
          ]
        : [
            [0.24, (0.44 * 3) / 7],
            [0.56, 0.44],
            [0.56, 0.88],
            [0.89, 0.88],
          ]
      return (
        axes +
        lineAt(0, 0, ...pts[pv ? 2 : 0]) +
        lineAt(0.56, 0, ...pts[pv ? 2 : 1]) +
        lineAt(0, pts[pv ? 0 : 2][1], ...pts[pv ? 0 : 2]) +
        [teal, blue, brick]
          .map((c, j) => {
            const a = pts[j],
              b = pts[j + 1],
              on = (s) => pos(a[0] + (b[0] - a[0]) * s, a[1] + (b[1] - a[1]) * s)
            return stroke([a, b], c) + arrow(...on(0.36), ...on(0.61), c)
          })
          .join('') +
        pts
          .map(
            ([x, y], j) =>
              mark(x, y, edge, 3.5) +
              label(
                X(x) + [-9, 15, -9, 12][j],
                Y(y) + (pv ? [-12, -7, 20, -7] : [-12, 6, -9, -8])[j],
                'abcd'[j],
                ink,
                15
              )
          )
          .join('') +
        (i === 1
          ? label(89, 100, '等压', teal) + label(229, 98, '等温', blue) + label(223, 30, '等容', brick)
          : pv
            ? label(240, 151, 'cd 等容', brick)
            : '') +
        label(34, 188, 'O') +
        note(['先读清纵轴是体积 V', '按顺序找出每一段不变的物理量', '最后一段的延长线应经过原点'][i], i, 210)
      )
    },
    [
      [
        '给三段分别命名',
        '在 $V$ 与 $T$ 图中，ab 的延长线过原点，$V/T$ 不变，说明等压。bc 竖直，等温膨胀。cd 水平，等容升温。',
      ],
      [
        '把压强放到纵轴',
        'ab 压强不变，水平向右。bc 温度不变而体积增大，压强减小，竖直向下。cd 体积不变，$p$ 与 $T$ 成正比，沿过原点的射线向右上方延伸。',
      ],
    ],
    223
  )

  function syringeBath(annotated) {
    const level = 98
    return (
      panel(45, 22, 10, 165, 'slate') +
      panel(27, 183, 225, 10, 'slate') +
      panel(42, 62, 187, 9, 'slate') +
      panel(193, 55, 48, 19, 'slate') +
      r(87, level, 159, 180 - level, ice) +
      surface(87, level, 159) +
      wire(
        [
          [75, 75],
          [87, 83],
          [87, 181],
          [246, 181],
          [246, 83],
          [255, 75],
        ],
        ink,
        2.4
      ) +
      r(118, 60, 44, 91, ivory) +
      syringe(140, 161, 45, 0, false) +
      panel(121, 39, 38, 8, 'slate') +
      panel(108, 60, 63, 9, 'slate') +
      panel(132, 164, 16, 11, 'slate') +
      panel(207, 25, 19, 54, 'slate') +
      r(211, 31, 11, 17, mint) +
      l(216, 79, 216, 148, edge, 3.1) +
      ball(216, 148, 5, 'clay') +
      (annotated
        ? dim(176, 98, 176, 116, teal) +
          dash(92, 116, 203, 116, teal) +
          label(300, 95, '水面', blue) +
          label(305, 122, '活塞下端', teal) +
          l(193, 116, 263, 116, teal, 1.5) +
          label(301, 157, '气体浸没', edge)
        : label(305, 51, '温度传感器', edge) +
          l(225, 48, 259, 48, gray, 1.6) +
          label(118, 27, '注射器', edge) +
          label(303, 136, '热水', blue))
    )
  }
  examFigure(
    'P2024-上海-1',
    '固定注射器和温度传感器后，水浴缓慢降温，记录气体温度与体积',
    (i) => {
      if (i === 1)
        return (
          r(38, 107, 282, 55, ice) +
          surface(38, 107, 282) +
          rep(11, (j) => ball(71 + j * 20, 97, 10, 'ochre')) +
          dim(292, 87, 292, 107, brick) +
          label(312, 102, 'd', brick, 16) +
          brace(61, 69, 281, '油膜的侧视示意', edge, -14) +
          label(174, 141, '水面上的单分子层', blue) +
          label(180, 186, '用纯油酸体积除以油膜面积', teal) +
          note('在单层紧密排列的简化模型中，膜厚约为 d', i, 215)
        )
      if (i === 2) {
        const { axes, X, Y, trace, pos, mark } = chart({
          x: 58,
          w: 224,
          h: 125,
          y: 100,
          bottom: 0,
          top: 1,
          vLabel: 'V/mL',
          hLabel: 'T/K',
        })
        return (
          axes +
          trace((t) => t, 0, 0.38, gray, 1.7, 26, '4 4') +
          trace((t) => t, 0.38, 0.9, teal) +
          arrow(...pos(0.71, 0.71), ...pos(0.59, 0.59), teal, 2.4) +
          [0.38, 0.9].map((q) => mark(q, q, q === 0.38 ? blue : brick)).join('') +
          label(51, 181, 'O') +
          label(195, 39, '高温', brick) +
          label(181, 141, '低温', blue) +
          label(111, 83, '等压', edge) +
          note('水温缓慢下降，气体体积减小', i, 215)
        )
      }
      return (
        syringeBath(i === 3) +
        note(i ? '让气柱始终处在水面以下，用水温近似气温' : '水温缓慢下降，记录多组温度和体积', i, 215)
      )
    },
    [
      [
        '先估油酸分子直径',
        String.raw`将分子近似看作小球，单层紧密排列。取一滴溶液中纯油酸的体积 $V$，除以铺成的油膜面积 $S$，估得分子直径 $d\approx V/S$，约为 $10^{-9}\ \mathrm m$。`,
      ],
      [
        '选出水浴实验的图线',
        '忽略摩擦，活塞上方大气压和活塞重力近似不变，气体等压变化。$V$ 与热力学温度 $T$ 成正比，直线延长经过原点。横轴若用摄氏温度，就不经过原点。',
      ],
      [
        '减小温度测量误差',
        '传感器测的是水温。应使水面高于活塞下端，让气柱所在部分完全浸入水里。缓慢降温时，气体与水能充分换热，温度更接近。',
      ],
    ],
    228
  )
  examFigure(
    'P2024-安徽-13',
    '汽车由北京驶往哈尔滨，轮胎容积为 30 升，未漏气，环境温度降低',
    (i) => {
      if (i === 2) {
        const before = (240 * 250) / 270
        return (
          [0, 1]
            .map((j) => {
              const y = 53 + 97 * j
              return (
                r(54, y, 240, 32, fog) +
                r(54 + before, y, 240 - before, 32, j ? warm : ivory) +
                wire(
                  [
                    [54, y],
                    [294, y],
                    [294, y + 32],
                    [54, y + 32],
                    [54, y],
                  ],
                  edge,
                  1.8
                ) +
                l(54 + before, y, 54 + before, y + 32, j ? brick : gray, 2) +
                label(55, y - 10, j ? '补气后' : '补气前', edge) +
                label(195, y - 10, j ? '270 kPa' : '250 kPa', j ? brick : blue) +
                label(158, y + 22, '原有气体的 pV', teal)
              )
            })
            .join('') +
          label(249, 112, '补进的 p₀V', brick) +
          arrow(281, 117, 284, 147, brick, 2.2) +
          note('当地温度相同，按 pV 比较气体的量', i, 212)
        )
      }
      return (
        [0, 1]
          .map((j) => {
            const x = 86 + j * 186
            return (
              g(x, 96, rubberTire()) +
              label(x, 25, j ? '哈尔滨' : '北京', edge) +
              label(x, 101, i ? (j ? '250 K' : '270 K') : j ? '−23 ℃' : '−3 ℃', blue) +
              label(x, 173, j ? (i ? '250 kPa' : '压强下降') : '270 kPa', j ? blue : edge)
            )
          })
          .join('') +
        vec(146, 91, 214, 91, i ? '等容' : '30 L', 180, 75, teal) +
        note(i ? '同一份空气降温，压强降到原来的 25/27' : '途中体积不变，轮胎没有漏气', i, 212)
      )
    },
    [
      [
        '先算降温后的压强',
        String.raw`将两个温度换成 270 K 和 250 K。充气前轮胎容积不变，气体质量也不变。$p_2=p_1T_2/T_1=2.5\times10^5\ \mathrm{Pa}$。`,
      ],
      [
        '再折算补气量',
        String.raw`在哈尔滨等温充气，按同温关系 $p_2V_0+p_0V=p_1V_0$。补进的空气按当地大气压计算，$V=(p_1-p_2)V_0/p_0=6\ \mathrm L$。`,
      ],
    ],
    225
  )
  function liquidLadle(x, y, h, open = false) {
    // h 表示液面距储液罐底的示意高度，罐高 56。
    const seal = 56
    return g(
      x,
      y,
      r(-63, -seal, 126, seal, white) +
        r(-10, -155, 20, 99, ivory) +
        (h > seal ? r(-10, -h, 20, h - seal, ice) : '') +
        r(-62, -Math.min(seal, h), 124, Math.min(seal, h), ice) +
        wire(
          [
            [-5, 0],
            [-63, 0],
            [-63, -56],
            [-10, -56],
            [-10, -155],
            [10, -155],
            [10, -135],
          ],
          ink
        ) +
        wire(
          [
            [10, -126],
            [10, -56],
            [63, -56],
            [63, 0],
            [5, 0],
          ],
          ink
        ) +
        (open ? o(10, -131, 3.2, ivory, edge, 1.5) : panel(5, -138, 11, 14, 'clay')) +
        l(h > seal ? -9 : -61, -h, h > seal ? 9 : 61, -h, blue, 2.4) +
        label(28, -141, 'A') +
        label(1, 18, 'B')
    )
  }
  examFigure(
    'P2024-山东-16',
    '长柄和储液罐相通，柄上有孔 A，底部有孔 B，内外液面初始相平',
    (i) => {
      if (i === 2)
        return (
          liquidLadle(126, 171, 56) +
          label(62, 58, '封闭', brick) +
          l(88, 53, 130, 40, brick, 1.8) +
          label(234, 86, 'p = 98 kPa', teal) +
          l(133, 83, 183, 81, teal, 1.4) +
          label(124, 147, '满罐', blue) +
          dim(211, 115, 211, 171, blue) +
          label(256, 148, '20 cm', blue) +
          arrow(158, 193, 133, 174, edge, 2.2) +
          label(191, 193, '大气压', edge) +
          note('提出液面后，长柄内的气体膨胀', i, 219)
        )
      if (i === 3)
        return (
          liquidLadle(117, 169, 28) +
          arrow(221, 39, 133, 39, teal, 2.5) +
          label(235, 23, '进气后再堵孔', teal) +
          label(240, 85, '内压 99 kPa', edge) +
          l(124, 82, 189, 82, edge, 1.4) +
          label(117, 133, '另有 900 cm³ 空间', edge, 13) +
          label(116, 160, '剩下一半液体', blue, 13) +
          dim(201, 141, 201, 169, blue) +
          label(244, 160, '10 cm', blue) +
          note('算气体总体积时，要把长柄体积加回来', i, 219)
        )
      return (
        r(18, 98, 308, 94, ice) +
        surface(18, 98, 308) +
        liquidLadle(129, 179, 81, true) +
        dim(76, 98, 76, 123, blue) +
        label(60, 115, 'x', blue, 17) +
        (i
          ? r(121, 26, 16, 71, fog) +
            dim(204, 24, 204, 98, teal) +
            label(252, 67, 'H − x', teal, 16) +
            label(260, 156, '气体长度', edge) +
            arrow(224, 134, 211, 99, edge, 1.6)
          : dim(240, 24, 240, 123, edge) +
            label(284, 80, 'H = 1 m', edge) +
            dim(240, 123, 240, 179, edge) +
            label(292, 154, 'h = 20 cm', edge)) +
        label(108, 50, '长柄', edge, 13, 'end') +
        label(128, 153, '储液罐', blue) +
        (i ? label(56, 80, 'p₀', teal, 17) + l(73, 77, 125, 77, teal, 1.7) : '') +
        note(i ? '堵孔之前，柄内气体压强等于大气压' : '内外液面相平，图中 x 放大表示', i, 219)
      )
    },
    [
      [
        '从堵孔前算空气量',
        'A 孔敞开，长柄内气体压强为 $p_0$，体积为 $S_1(H-x)$。堵孔后提出汲液器，直到液体刚好充满储液罐，长柄中的气体体积变为 $S_1H$。',
      ],
      [
        '从底孔向上算气压',
        String.raw`底孔 B 与大气相通。向上经过整罐液柱后，气压降至 $p_1=p_0-\rho gh=98\ \mathrm{kPa}$。等温时 $p_0(H-x)=p_1H$，解得 $x=2\ \mathrm{cm}$。`,
      ],
      [
        '引入新空气再守恒',
        String.raw`半罐液柱对应内压 99 kPa。原气体占 100 cm³，进气后气体占 $100+900=1000$ cm³。用千帕和立方厘米计算，$98\times100+100V=99\times1000$，故 $V=892\ \mathrm{cm^3}$。`,
      ],
    ],
    232
  )

  examFigure(
    'P2024-广西-14',
    '水平圆管右端封闭，活塞被推到 a 后逐渐返回最初静止的 b 处',
    (i) => {
      if (i === 2) {
        const { axes, X, Y, mark, trace, lineAt, pos } = chart({
          x: 52,
          w: 235,
          h: 118,
          y: 94,
          top: 1.07,
          bottom: 0,
          hi: 0.22,
          hLabel: '',
          vLabel: 'F/N',
          xt: [
            [0.005, '1/200'],
            [0.2, '1/5'],
          ],
        })
        return (
          axes +
          trace((q) => q * 5, 0.005, 0.2, teal) +
          lineAt(0.2, 0, 0.2, 1) +
          lineAt(0, 1, 0.2, 1) +
          arrow(...pos(0.135, 0.675), ...pos(0.102, 0.51), teal) +
          mark(0.005, 0.025, blue, 4) +
          mark(0.2, 1, brick, 4) +
          label(76, 130, 'b', blue, 17) +
          label(X(0.2) + 17, Y(1) + 3, 'a', brick, 17) +
          label(182, 198, '横轴为 1/(5 + x)，单位 mm⁻¹', edge, 13) +
          label(132, 33, '延长后经过原点', teal) +
          note('压力乘气柱长度不变，说明 pV 不变', i, 224)
        )
      }
      if (i === 3) {
        const { axes, X, Y, mark, trace, pos } = chart({
          x: 57,
          w: 239,
          h: 124,
          y: 99,
          top: 43,
          bottom: 0,
          hi: 10.7,
          vLabel: '压强',
          hLabel: '体积',
          xt: [
            [0.25, '0.25'],
            [10, '10'],
          ],
          yt: [1, 40],
        })
        return (
          axes +
          trace((v) => 10 / v, 0.25, 10, teal, 2.6, 450) +
          arrow(...pos(0.5, 20), ...pos(0.68, 10 / 0.68), teal) +
          mark(0.25, 40, brick, 4) +
          mark(10, 1, blue, 4) +
          label(85, 53, 'a', brick, 16) +
          label(280, 144, 'b', blue, 16) +
          label(207, 72, '压强单位 10⁵ Pa', edge) +
          label(207, 104, '体积单位 10⁻⁵ m³', edge) +
          note('体积变为 40 倍，压强变为原来的 1/40', i, 224)
        )
      }
      return (
        cylinderBody(319, 103, 255, 74, 202, { angle: -90 }) +
        panel(31, 99, 76, 9, 'slate') +
        o(31, 103, 11, ivory, edge, 3) +
        pin(31, 103, edge) +
        (i
          ? vec(42, 82, 100, 82, '大气压力', 70, 52, teal) +
            vec(178, 82, 120, 82, '气体压力', 179, 52, blue) +
            label(221, 123, '截面积 500 mm²', edge) +
            label(172, 180, '两侧压强相等', teal, 16)
          : dash(313.95, 66, 313.95, 140, brick) +
            label(307, 53, 'a', brick, 16) +
            label(110, 53, 'b', blue, 16) +
            brace(117, 159, 319, '200 mm', blue) +
            label(246, 93, '封闭气体', blue) +
            arrow(269, 125, 167, 125, teal, 2.3) +
            label(224, 27, 'a 离右端仅 5 mm', brick)) +
        note(i ? '初始在 b 静止，轻杆尚未被外力推动' : 'x 表示膨胀时活塞从 a 向左移动的距离', i, 224)
      )
    },
    [
      [
        '从初始静止状态算压力',
        String.raw`活塞在 b 静止且没有外加推力，$p_b=p_0$。面积 $S=500\ \mathrm{mm^2}=5\times10^{-4}\ \mathrm{m^2}$，气体对活塞的压力为 $F_b=p_0S=50\ \mathrm N$。`,
      ],
      [
        '把直线转成等温关系',
        String.raw`图线表明 $F=k/(5+x)$。气柱长 $L=(5+x)\times10^{-3}\ \mathrm m$，故 $pV=(F/S)\cdot SL=FL=10^{-3}k$，定量理想气体等温膨胀。`,
      ],
      [
        '用反比例曲线连端点',
        String.raw`b 处 $V_b=10^{-4}\ \mathrm{m^3}$，$p_b=10^5\ \mathrm{Pa}$。a 处长度只有 b 的 $1/40$，故 $V_a=2.5\times10^{-6}\ \mathrm{m^3}$，$p_a=4.0\times10^6\ \mathrm{Pa}$。`,
      ],
    ],
    237
  )

  examFigure(
    'P2024-江苏-13',
    '带观测台的密闭容器移到月球，体积保持不变，内部气温降低',
    (i) => {
      if (i === 2)
        return (
          panel(68, 114, 205, 28, 'slate') +
          panel(91, 142, 16, 35, 'slate') +
          panel(232, 142, 16, 35, 'slate') +
          rep(4, (j) => arrow(91 + j * 53, 112, 91 + j * 53, 65, teal, 2.7)) +
          label(173, 44, '观测台对气体的压力', teal) +
          t(170, 133, '0.06 m²', white, 15) +
          label(173, 174, 'F = pS', edge, 17) +
          note('取观测台与气体接触的一面，压力垂直于台面', i, 213)
        )
      if (i === 1) {
        const { axes, X, Y, pos, mark, lineAt, trace } = chart({
          x: 57,
          w: 219,
          h: 124,
          y: 108,
          bottom: 0,
          hi: 340,
          top: 117,
          xt: [240, 300],
          yt: [80, 100],
          vLabel: 'p/kPa',
          hLabel: 'T/K',
        })
        return (
          axes +
          trace((T) => T / 3, 0, 320, blue) +
          lineAt(0, 80, 240, 80) +
          lineAt(0, 100, 300, 100) +
          [240, 300].map((v) => lineAt(v, 0, v, v / 3) + mark(v, v / 3, v === 300 ? brick : teal)).join('') +
          arrow(...pos(287, 287 / 3), ...pos(257, 257 / 3), teal, 2.4) +
          label(133, 33, '容器密闭且等容', edge) +
          note('外部是真空，密封气体仍有压强', i, 213)
        )
      }
      return (
        globe(63, 51, 31) +
        globe(302, 52, 24, true) +
        arrow(111, 49, 255, 49, teal, 2.4) +
        [0, 1]
          .map((j) => {
            const x = 20 + j * 181
            return (
              gasBox(x, 97, 136, 76, { hide: true }) +
              panel(x + 21, 147, 94, 12, 'slate') +
              panel(x + 57, 159, 23, 14, 'slate') +
              label(x + 68, 119, j ? '240 K' : '300 K', j ? blue : brick) +
              label(x + 68, 139, j ? '密闭容器' : '100 kPa', edge, 13)
            )
          })
          .join('') +
        label(181, 34, '移至月球', teal) +
        note('观测台面积为 0.06 m²，气体体积不变', i, 213)
      )
    },
    [
      [
        '先求月球上的内压',
        String.raw`容器密闭，气体体积不变。$p_2=p_1T_2/T_1=10^5\times240/300=8\times10^4\ \mathrm{Pa}$。`,
      ],
      [
        '从压强算压力',
        String.raw`气体对台面的压力大小为 $p_2S$。由牛顿第三定律，观测台对气体的压力大小相等，$F=8\times10^4\times0.06=4800\ \mathrm N$。`,
      ],
    ],
    226
  )
  function solidFlask(x, y, h) {
    return g(
      x,
      y,
      o(0, 0, 44, ice, ink, 2.4) +
        r(-8, -44 - h, 16, 49 + h, ice) +
        l(-9, -130, -9, -42, edge, 2.3) +
        l(9, -130, 9, -42, edge, 2.3) +
        panel(-10, -54 - h, 20, 12, 'slate') +
        poly(
          [
            [-26, 24],
            [-24, 11],
            [-11, 1],
            [3, 6],
            [10, -2],
            [24, 11],
            [26, 24],
            [13, 39],
            [-8, 42],
            [-19, 35],
            [-26, 24],
          ],
          rust,
          2,
          honey
        ) +
        area(
          [
            [-21, 21],
            [-8, 11],
            [7, 16],
            [1, 22],
          ],
          ivory
        )
    )
  }
  examFigure(
    'P2024-浙江（6月）-17',
    '容器内放有一块不规则固体，玻璃管中活塞封住气体，受热后上移',
    (i) => {
      if (i === 1)
        return (
          panel(91, 94, 109, 16, 'slate') +
          l(87, 22, 87, 185, edge, 3) +
          l(204, 22, 204, 185, edge, 3) +
          vec(118, 41, 118, 91, 'p₀S', 142, 58, edge) +
          vec(182, 75, 182, 91, 'mg', 183, 47, brick) +
          vec(145, 179, 145, 113, 'pS', 172, 150, blue) +
          label(272, 28, '力示意图', edge) +
          label(277, 66, '缓慢移动', edge) +
          label(277, 104, '压强不变', teal) +
          label(278, 154, '体积增大', blue) +
          note('分子总数不变，每单位体积内的分子数减少', i, 222)
        )
      if (i === 3) {
        const w = 286,
          q = (10.3 / 14.4) * w
        return (
          brace(36, 64, 322, '吸热 14.4 J', teal, -19) +
          r(36, 85, q, 45, fog) +
          r(36 + q, 85, w - q, 45, warm) +
          l(36 + q, 85, 36 + q, 130, ink, 1.8) +
          label(36 + q / 2, 113, '内能增加 10.3 J', teal) +
          label(36 + (w + q) / 2, 113, '4.1 J', brick) +
          label(278, 155, '对外做功', brick) +
          label(179, 185, '体积增加 4 × 10⁻⁵ m³', edge) +
          note('加热时，气体需要克服大气压力和活塞重力', i, 222)
        )
      }
      return (
        [0, 1]
          .map((j) => {
            const x = 69 + j * 174,
              h = j ? 60 : 40
            return (
              solidFlask(x, 155, h) +
              dim(x + 24, 112 - h, x + 24, 112, teal) +
              label(x + 59, 116 - h / 2, i ? (j ? '120 cm³' : '80 cm³') : j ? '0.3 m' : '0.2 m', teal, 13) +
              label(x - 29, 23, j ? '350 K' : '300 K', j ? brick : blue) +
              label(x, 178, i ? 'V' : '固体', ink, 13)
            )
          })
          .join('') +
        (i
          ? label(155, 136, '余下空隙', edge, 13)
          : arrow(107, 49, 202, 49, brick, 2.4) + label(154, 34, '加热', brick)) +
        note(i ? '两态中，容器留下的空隙相同' : '容器容积 200 cm³，管内截面积 4 cm²', i, 222)
      )
    },
    [
      [
        '活塞受力定压强',
        String.raw`缓慢上移时近似平衡，$p=p_0+mg/S=1.025\times10^5\ \mathrm{Pa}$。器壁单位面积受力不变，气体体积增大，分子数密度变小。`,
      ],
      [
        '总容积要扣除固体',
        String.raw`用立方厘米计，容器内空隙为 $200-V$，管内气体体积由 80 增至 120。等压时 $\dfrac{280-V}{300}=\dfrac{320-V}{350}$，解得 $V=40\ \mathrm{cm^3}=4\times10^{-5}\ \mathrm{m^3}$。`,
      ],
      [
        '热量分作两部分',
        String.raw`体积增量 $\Delta V=S(l_2-l_1)=4.0\times10^{-5}\ \mathrm{m^3}$。取 $g=10\ \mathrm{m/s^2}$，气体做功 $p\Delta V=4.1\ \mathrm J$，故 $Q=\Delta U+p\Delta V=14.4\ \mathrm J$。`,
      ],
    ],
    235
  )
  function canThermometer(x, y, length) {
    return g(
      x,
      y,
      r(-126, -41, 109, 82, mint) +
        ellipse(-126, 0, 14, 41, mint, edge, 2.4) +
        r(-124, -40, 105, 80, mint) +
        l(-126, -41, -18, -41, edge, 2.3) +
        l(-126, 41, -18, 41, edge, 2.3) +
        p('M-106 39Q-94 -13 -57 -40M-68 40Q-55 -14 -20 -38', teal, 4.1) +
        ellipse(-17, 0, 17, 41, line, edge, 2.2) +
        ellipse(-17, 0, 13, 35, ivory, edge, 1.3) +
        r(-17, 0, 17, 13, ice) +
        r(0, 0, length, 13, ice) +
        l(-17, 0, 139, 0, ink, 2) +
        l(-17, 13, 139, 13, ink, 2) +
        r(length - 3, 0.6, 6, 11.8, orange) +
        l(length - 3, 1, length - 3, 12, rust, 1.7)
    )
  }
  examFigure(
    'P2024-海南-7',
    '水平吸管和易拉罐密封相连，初始油柱在罐外吸管的中点',
    (i) => {
      if (i === 2) {
        const temp = (h) => (300 * (330 + 0.5 * h)) / 335 - 273
        const { axes, trace, mark, lineAt } = chart({
          x: 61,
          w: 202,
          h: 122,
          y: 97,
          bottom: 21,
          top: 33,
          hi: 21,
          base: 21,
          vLabel: 't/℃',
          hLabel: 'l/cm',
          xt: [0, 10, 20],
          yt: [[temp(0), '22.5'], 27, [temp(20), '31.5']],
        })
        return (
          axes +
          trace(temp, 0, 20, teal) +
          [0, 10, 20]
            .map(
              (q) => lineAt(0, temp(q), q, temp(q)) + lineAt(q, 21, q, temp(q)) + mark(q, temp(q), teal, 4)
            )
            .join('') +
          label(160, 28, '刻度均匀', teal) +
          label(179, 193, '油柱到罐口和管端时达到两端读数', edge, 13) +
          note('温度变化量与油柱移动的距离成正比', i, 217)
        )
      }
      const length = i ? 139 : 69.5
      return (
        canThermometer(166, 101, length) +
        brace(166, 63, 305, '20 cm', edge, -12) +
        label(89, 107, '330 cm³', ink) +
        (i
          ? label(238, 145, '管内 10 cm³', blue) +
            label(291, 91, '油柱', rust) +
            label(176, 180, '总气体体积 340 cm³', teal)
          : brace(166, 128, 235.5, '10 cm', blue, 18) +
            label(239, 95, '油柱', rust) +
            label(176, 184, '截面积 0.5 cm²，初温 27 ℃', edge)) +
        note(i ? '油柱恰好到达管端，对应最高可测温度' : '长度从罐口向外量，不计油柱本身的长度', i, 217)
      )
    },
    [
      [
        '把罐内气体也算上',
        String.raw`设油柱距罐口 $l$ 厘米。总气体体积为 $(330+0.5l)\ \mathrm{cm^3}$。初态为 335 cm³，油柱到管端时为 340 cm³。`,
      ],
      [
        '用等压关系定量程',
        '压强不变，$T=300(330+0.5l)/335$。从 $l=0$ 到 20 cm，温度约为 22.5 ℃ 到 31.5 ℃，刻度均匀。若等温慢慢拉出薄吸管，罐外气柱长度不变。',
      ],
    ],
    230
  )
  function lightBalloon(x, y, R = 54) {
    return g(
      x,
      y,
      ellipse(0, 0, R, R * 0.94, ice, blue, 2.4) +
        arc(-4, 0, R * 0.76, -152, -108, white, 5) +
        area(
          [
            [-9, -R * 0.89],
            [0, -R * 1.13],
            [9, -R * 0.89],
          ],
          teal
        ) +
        panel(-8, -R * 0.89 - 5, 16, 9, 'jade')
    )
  }
  examFigure(
    'P2024-湖南-13',
    '充气的薄壁气球放在电子天平上，天平示数略大于气球本身的质量',
    (i) => {
      if (i === 1)
        return (
          lightBalloon(90, 104, 48) +
          lightBalloon(265, 104, 63) +
          label(90, 108, 'p，V', blue, 16) +
          label(265, 108, 'p₀，V₀', blue, 16) +
          arrow(144, 103, 195, 103, teal) +
          label(170, 75, '等温', teal) +
          label(181, 186, '同一份气体，折算到大气压', edge) +
          note('与环境等温时，可用空气密度 ρ₀ 计算质量', i, 218)
        )
      if (i === 2)
        return (
          lightBalloon(89, 97, 49) +
          panel(25, 143, 130, 12, 'slate') +
          panel(43, 155, 94, 35, 'slate') +
          r(51, 161, 78, 23, ivory) +
          label(90, 177, '8.66 g', teal) +
          dash(211, 103, 279, 103, edge) +
          pin(245, 103, edge, 4.6) +
          vec(211, 103, 211, 65, '浮力', 211, 51, teal) +
          vec(245, 108, 245, 196, '总重', 282, 184, brick) +
          vec(279, 103, 279, 53, '支持力', 279, 39, blue) +
          label(88, 27, '气球整体受力', edge) +
          note('天平示数受浮力影响，不能直接当作总质量', i, 218)
        )
      if (i === 3) {
        const w = 270
        return (
          brace(44, 50, 44 + w, '(p − p₀)V = 20 J', teal, -18) +
          r(44, 71, w * 0.1, 44, warm) +
          r(44 + w * 0.1, 71, w * 0.9, 44, fog) +
          l(44 + w * 0.1, 71, 44 + w * 0.1, 115, edge, 2) +
          label(191, 98, '18 J', teal, 16) +
          dim(44, 131, 71, 131, brick) +
          label(56, 156, '2 J', brick) +
          label(196, 144, '占总量的 9/10', teal) +
          label(180, 184, '无张力时的最大容积占 V 的 1/10', edge, 13) +
          note('两式相除，消去同一个压强差', i, 218)
        )
      }
      return (
        lightBalloon(123, 82, 62) +
        panel(36, 139, 175, 14, 'slate') +
        panel(54, 151, 138, 43, 'slate') +
        r(72, 160, 100, 25, ivory) +
        label(123, 177, '8.66 g', teal, 15) +
        label(121, 88, 'p，V', blue, 16) +
        label(270, 55, '球皮质量', edge) +
        label(270, 84, '8.40 g', edge, 16) +
        label(273, 136, '需考虑浮力', blue) +
        note('已知气球的压强差与体积满足题给关系', i, 218)
      )
    },
    [
      [
        '把球内空气折算到常压',
        String.raw`等温时 $pV=p_0V_0$，所以 $V_0=pV/p_0$。按球内外空气温度相同处理，球内空气质量就是 $\rho_0V_0$。`,
      ],
      [
        '扣掉排开空气的质量',
        String.raw`平衡时 $mg+\rho_0Vg=(m_0+\rho_0V_0)g$，所以 $V_0-V=(m-m_0)/\rho_0=2.0\times10^{-4}\ \mathrm{m^3}$。代入可得 $(p-p_0)V=p_0(V_0-V)=20\ \mathrm J$。`,
      ],
      [
        '联立气球的特性关系',
        String.raw`题给 $(p-p_0)(V-V_{B0})=18\ \mathrm J$。两式相除，$1-V_{B0}/V=18/20$。所以 $V=10V_{B0}=5.0\times10^{-3}\ \mathrm{m^3}$。`,
      ],
    ],
    231
  )

  examFigure(
    'P2024-福建-9',
    '轮胎从夜间到中午升温，气体的质量和体积都不变',
    (i) => {
      if (i === 1)
        return (
          [290, 300]
            .map((v, j) => {
              const x = 48 + 149 * j
              return (
                r(x, 171 - v * 0.4, 98, v * 0.4, j ? warm : ice) +
                wire(
                  [
                    [x, 171],
                    [x, 171 - v * 0.4],
                    [x + 98, 171 - v * 0.4],
                    [x + 98, 171],
                  ],
                  j ? brick : blue,
                  2.1
                ) +
                label(x + 49, 33, v + ' K', j ? brick : blue) +
                label(x + 49, 117, j ? '3.0 atm' : '2.9 atm', edge, 15)
              )
            })
            .join('') +
          l(27, 171, 316, 171, ink, 2.3) +
          dash(145, 55, 302, 55, blue) +
          label(176, 193, '图中 atm 表示标准大气压', edge, 13) +
          note('同体积下，压强与热力学温度成正比', i, 218)
        )
      if (i === 2)
        return (
          gasBox(47, 45, 153, 122, { moving: true, scale: 1.23, fill: warm, hot: true }) +
          label(123, 29, '中午的胎内气体', edge) +
          label(275, 77, '平均动能增大', brick) +
          arrow(276, 91, 276, 125, teal, 2.5) +
          label(275, 151, '内能增大', teal) +
          note('比较内能时，题中的气体质量保持不变', i, 218)
        )
      return (
        wheel(86, 97, true) +
        wheel(271, 97, false) +
        arrow(146, 72, 214, 72, brick, 2.4) +
        label(85, 21, '夜间 17 ℃', blue) +
        label(265, 21, '中午 27 ℃', brick) +
        label(83, 183, '2.9 个标准大气压', edge, 13) +
        label(266, 183, '未漏气', edge) +
        note('胎内气体温度与环境温度相同', i, 218)
      )
    },
    [
      [
        '把摄氏温度换算成开尔文',
        String.raw`夜间 $T_1=290\ \mathrm K$，中午 $T_2=300\ \mathrm K$。由等容关系 $p_2=p_1T_2/T_1$，得 $p_2=2.9\times300/290=3.0$ 个标准大气压。`,
      ],
      [
        '由温度判断内能',
        '同一份理想气体的内能只随温度变化。中午温度更高，气体分子热运动平均动能更大，内能也更大。',
      ],
    ],
    231
  )
  function waterRocket(x, y) {
    return g(
      x,
      y,
      panel(-59, -8, 11, 157, 'slate') +
        panel(48, -8, 11, 157, 'slate') +
        r(-31, 0, 62, 60, ivory) +
        r(-31, 60, 62, 52, ice) +
        area(
          [
            [-31, 112],
            [31, 112],
            [7, 144],
            [-7, 144],
          ],
          ice
        ) +
        wire(
          [
            [-7, 144],
            [-31, 112],
            [-31, 0],
            [31, 0],
            [31, 112],
            [7, 144],
          ],
          ink,
          2.2
        ) +
        surface(-31, 60, 62) +
        panel(-16, 141, 32, 9, 'slate') +
        panel(-6, 147, 12, 12, 'slate') +
        panel(-20, -17, 10, 17, 'slate') +
        tinyValve(-15, -13, false, true) +
        panel(10, -17, 8, 16, 'slate') +
        o(14, -22, 14, ivory, edge, 2.6) +
        pointer(14, -22, 9, -115, brick, 1.9) +
        panel(-58, 101, 116, 8, 'slate') +
        panel(-58, -6, 116, 8, 'slate')
    )
  }
  examFigure(
    'P2024-贵州-13',
    '固定容器下部盛水，上部封有空气，先充气，再打开下端的喷水口',
    (i) => {
      if (i === 1)
        return (
          brace(42, 49, 314, '全部折算到室温和 p₀', edge, -19) +
          rep(
            4,
            (j) =>
              r(42 + j * 68, 70, 67, 55, j ? fog : ice) + label(75 + j * 68, 102, 'V₀', j ? teal : blue, 16)
          ) +
          brace(42, 137, 109, '原有', blue) +
          brace(110, 137, 314, '新充入', teal) +
          label(180, 191, '充气后总量相当于 4V₀', edge) +
          note('先扣掉容器中原有的空气', i, 224)
        )
      if (i === 0)
        return (
          waterRocket(111, 47) +
          label(111, 82, '空气', edge) +
          label(111, 135, '水', blue) +
          label(37, 32, 'A 充气', edge, 13) +
          l(64, 29, 86, 32, edge, 1.4) +
          label(242, 32, 'B 气压计', edge) +
          l(140, 23, 203, 25, edge, 1.4) +
          label(260, 95, '充气前 p₀、V₀', teal) +
          label(260, 129, '充气后 4p₀', teal) +
          label(260, 185, 'C 喷水', edge) +
          l(120, 199, 222, 183, edge, 1.5) +
          note('充气时保持等温，喷水时只有水流出', i, 224)
        )
      const { axes, trace, pos, mark, lineAt, X, Y } = chart({
        x: 55,
        w: 220,
        y: 105,
        h: 134,
        hi: 3,
        top: 4.4,
        bottom: 0,
        vLabel: 'p',
        hLabel: 'V',
        xt: [
          [1, 'V₀'],
          [2.57, 'V₁'],
        ],
        yt: [
          [4, '4p₀'],
          [4 / Math.pow(2.57, 1.08), 'p₁'],
        ],
      })
      // 两条曲线只表示与题图一致的相对高低，实线没有指定具体过程方程。
      const actual = (v) => 4 / Math.pow(v, 1.08),
        adi = (v) => 4 / Math.pow(v, 1.4)
      const a = 2.57
      const part = (fn) =>
        Array.from({ length: 49 }, (_, j) => {
          const u = 1 + (j * (a - 1)) / 48
          return pos(u, fn(u))
        })
      return (
        (i === 3 ? area([...part(actual), ...part(adi).reverse()], warm) : '') +
        axes +
        trace(actual, 1, a, teal, 2.65) +
        trace(adi, 1, a, blue, 2, 80, '5 4') +
        lineAt(0, 4, 1, 4) +
        lineAt(1, 0, 1, 4) +
        lineAt(0, actual(a), a, actual(a)) +
        lineAt(a, 0, a, actual(a)) +
        mark(1, 4, teal, 4) +
        mark(a, actual(a), teal, 4) +
        mark(a, adi(a), blue, 4) +
        label(X(1) + 17, Y(4) - 7, 'M', edge, 15) +
        label(X(a) + 17, Y(actual(a)) - 5, 'N', teal, 15) +
        label(X(a) + 17, Y(adi(a)) + 15, 'N′', blue, 15) +
        (i === 3
          ? label(243, 41, '实际做功更多', brick) +
            l(237, 52, 198, 117, brick, 1.6) +
            label(104, 154, '绝热', blue)
          : label(240, 39, '实线为实际过程', teal) + label(230, 69, '虚线为绝热过程', blue)) +
        note(i === 3 ? 'N 比 N′ 温度高，且实际对外做功更多' : '在 M 和 N 两点分别读出压强与体积', i, 224)
      )
    },
    [
      [
        '区分总量和充入量',
        '充气前后温度、容器内气体体积相同，压强变为原来的 4 倍。折算到初始压强 $p_0$，气体总体积为 $4V_0$，充入了 $3V_0$。',
      ],
      [
        '喷水时再比较温度',
        String.raw`喷水时气体质量不变。由 $pV/T$ 不变，得到 $\dfrac{T_N}{T_M}=\dfrac{p_1V_1}{4p_0V_0}$。`,
      ],
      [
        '借绝热线判断吸放热',
        String.raw`实际曲线在绝热曲线上方，阴影是多做的功。末态体积相同，N 比 N′ 压强大，内能也较大。按 $Q=\Delta U+W$，实际吸热量大于绝热过程的零，所以吸热。`,
      ],
    ],
    237
  )
  function bulbTube(x, y, level, surfaceY) {
    return g(
      x,
      y,
      r(-64, surfaceY, 128, 187 - surfaceY, ice) +
        surface(-64, surfaceY, 128) +
        wire(
          [
            [-65, 118],
            [-65, 187],
            [65, 187],
            [65, 118],
          ],
          edge
        ) +
        o(0, 38, 32, ivory, ink, 2.3) +
        r(-7, 66, 14, level - 66, ivory) +
        r(-7, level, 14, 173 - level, sea) +
        l(-8, 69, -8, 173, ink, 2.2) +
        l(8, 69, 8, 173, ink, 2.2) +
        l(-7, level, 7, level, blue, 2.2) +
        rep(9, (j) => l(11, 74 + j * 8, j % 2 ? 16 : 22, 74 + j * 8, edge, 1.5))
    )
  }
  examFigure(
    'P2025-云南-9',
    '玻璃泡连接一根插入水槽的细管，管内液面高于槽中水面，细管体积可忽略',
    (i) => {
      const level = [97, 79, 114][i],
        water = i === 2 ? 161 : 144
      return (
        bulbTube(125, 6, level, water) +
        dim(171, level + 6, 171, water + 6, teal) +
        label(157, (level + water) / 2 + 11, 'h', teal, 16) +
        (i === 1
          ? dash(70, 103, 117, 103, blue) +
            arrow(90, 103, 90, 85, blue, 2.4) +
            label(125, 49, '降温', blue) +
            label(262, 69, '泡内压强减小', blue) +
            label(272, 112, '高度差增大', teal)
          : i === 2
            ? dash(67, 150, 194, 150, edge) +
              dash(66, 103, 117, 103, edge) +
              arrow(87, 103, 87, 120, blue, 2.2) +
              arrow(218, 150, 218, 167, blue, 2.2) +
              label(125, 49, '等温', edge) +
              label(263, 87, '高度差不变', teal) +
              label(275, 130, '两液面同降', blue)
            : label(125, 49, 'a', edge, 17) +
              label(100, 110, 'b', edge, 17) +
              label(252, 37, '硬质玻璃泡', edge) +
              l(161, 47, 201, 34, edge, 1.5) +
              label(268, 101, '管内液面', blue) +
              l(184, 102, 221, 99, blue, 1.5) +
              label(265, 157, '水槽液面', blue)) +
        note(
          [
            '保持大气压不变，按管内液面位置读温度',
            '水柱上升，说明温度降低',
            '蒸发后管内液面下降，按原刻度读数偏高',
          ][i],
          i,
          216
        )
      )
    },
    [
      [
        '先找温度和高度差的关系',
        String.raw`忽略管内气体体积，可按等容处理。降温使泡内压强 $p$ 减小，由 $p=p_0-\rho gh$ 知 $h$ 增大。槽中水位不变时，管内液面升高。`,
      ],
      [
        '扣除水槽本身的变化',
        '温度不变时，压强差不变，$h$ 也不变。如果蒸发使槽内水面降低，管内液面会随之同幅度下降。原刻度上低处对应高温，读数偏高。',
      ],
    ],
    229
  )

  function castingChambers(i) {
    // 按题干给出的 h₁ 和 h₂ 记号。竖直方向每米 350，横向为装置示意。
    const z = 350,
      above = i === 1 ? 0.2 : i === 2 ? 0.04 : 0
    const upper = 93 - above * z,
      lower = 145.5 + (above * z) / 4,
      metal = orange
    return (
      r(77, 23, 98, 70, ice) +
      r(32, 101, 189, lower - 101, ice) +
      r(32, lower, 189, 198 - lower, metal) +
      wire(
        [
          [121, 23],
          [77, 23],
          [77, 93],
          [121, 93],
          [121, 185],
        ],
        edge,
        3.5
      ) +
      wire(
        [
          [131, 185],
          [131, 93],
          [175, 93],
          [175, 23],
          [131, 23],
        ],
        edge,
        3.5
      ) +
      wire(
        [
          [45, 88],
          [45, 101],
          [32, 101],
          [32, 198],
          [221, 198],
          [221, 101],
          [55, 101],
          [55, 88],
        ],
        edge
      ) +
      r(122, above ? upper : lower, 8, 184 - (above ? upper : lower), metal) +
      (above ? r(79, upper, 94, 93 - upper, metal) + dash(32, 145.5, 222, 145.5, rust) : '') +
      l(33, lower, 120, lower, rust, 1.6) +
      l(133, lower, 220, lower, rust, 1.6) +
      (i === 2
        ? panel(117, 17, 18, 12, 'clay')
        : l(121, 23, 121, 9, edge, 2.4) + l(131, 23, 131, 9, edge, 2.4)) +
      (i ? arrow(50, 58, 50, 86, teal, 2.3) : '')
    )
  }
  examFigure(
    'P2025-广东-13',
    '气室内金属液受压后沿升液管进入上方铸型室，铸型室可通过排气孔和大气相通',
    (i) => {
      if (i === 3)
        return (
          [0, 1]
            .map((j) => {
              const y = j ? 118 : 31,
                w = j ? 184 : 230
              return (
                r(45, y, w, 49, ice) +
                r(45 + w, y, 230 - w, 49, orange) +
                wire(
                  [
                    [45, y],
                    [275, y],
                    [275, y + 49],
                    [45, y + 49],
                    [45, y],
                  ],
                  edge,
                  2.1
                ) +
                label(45 + w / 2, y + 30, j ? '125 kPa' : '100 kPa', blue, 16) +
                brace(45, y + 58, 45 + w, j ? '气柱高度 0.16 m' : '气柱高度 0.20 m', edge, 17)
              )
            })
            .join('') + note('上室气体等温压缩，气柱高度变为原来的 4/5', i, 224)
        )
      if (i === 1 || i === 2) {
        const y = i === 1 ? 23 : 79,
          z = i === 1 ? 163 : 149
        return (
          castingChambers(i) +
          dim(249, y, 249, z, teal) +
          dash(178, y, 250, y, edge) +
          dash(221, z, 249, z, edge) +
          label(293, (y + z) / 2 + 5, i === 1 ? '0.40 m' : '0.20 m', teal) +
          label(126, 56, i === 1 ? '已充满' : '封闭空气', edge) +
          label(78, 128, i === 1 ? '120 kPa' : '待求 p₂', blue, 13) +
          label(291, 182, i === 1 ? '下降 5 cm' : '下降 1 cm', rust) +
          note(i === 1 ? '排气孔开通，上液面压强等于大气压' : '封孔时，先求上室气体压强再加液柱压强', i, 224)
        )
      }
      return (
        castingChambers(0) +
        label(126, 59, '铸型室', edge) +
        label(84, 126, '气室', blue) +
        label(78, 175, '金属液', rust) +
        label(53, 64, '进气', teal) +
        dim(241, 23, 241, 93, edge) +
        dim(241, 93, 241, 145.5, blue) +
        label(291, 65, '0.20 m', edge) +
        label(292, 126, '0.15 m', blue) +
        label(185, 16, '排气孔', edge) +
        note('初态两室气压相同，忽略升液管的体积', i, 224)
      )
    },
    [
      [
        '排气孔开通时',
        String.raw`上室注满所需液体体积为 $S_1h_1=S_2h_2$，下液面下降 $h_2=0.05\ \mathrm m$。上下液面高差为 $0.20+0.15+0.05=0.40$ 米，故 $p_1=p_0+\rho g\times0.40=1.20\times10^5\ \mathrm{Pa}$。`,
      ],
      [
        '封孔后再比液面',
        String.raw`从原状态重新开始。上室金属液高度为 0.04 m 时，下液面下降 $0.04S_1/S_2=0.01\ \mathrm m$。总高差为 $0.04+0.15+0.01=0.20$ 米，液柱压强为 10 kPa。`,
      ],
      [
        '注意上方气压已变',
        String.raw`上室封闭气体等温压缩，$p=p_0\times0.20/0.16=125\ \mathrm{kPa}$。再沿液柱向下，到达气室液面处，$p_2=125+10=135\ \mathrm{kPa}$。`,
      ],
    ],
    237
  )
  function waterDispenser(empty = false) {
    const oil = empty ? 181 : 144
    return (
      r(57, 77, 141, 111, ivory) +
      r(57, oil, 141, 188 - oil, ice) +
      surface(57, oil, 141) +
      wire(
        [
          [110, 42],
          [110, 77],
          [57, 77],
          [57, 188],
          [198, 188],
          [198, 77],
          [146, 77],
          [146, 42],
        ],
        ink,
        2.4
      ) +
      wire(
        [
          [128, 184],
          [128, 39],
          [210, 39],
        ],
        edge,
        10
      ) +
      wire(
        [
          [128, 184],
          [128, 39],
          [210, 39],
        ],
        empty ? sea : ivory,
        6
      ) +
      r(207, 35, 19, 8, empty ? sea : ivory) +
      l(207, 35, 226, 35, edge, 2) +
      l(207, 43, 226, 43, edge, 2) +
      (empty ? '' : l(128, 146, 128, 184, sea, 6)) +
      panel(94, 14, 68, 39, 'slate') +
      panel(102, 6, 52, 12, 'jade')
    )
  }
  examFigure(
    'P2025-江西-6',
    '桶装水的泵水器向桶内压入空气，出水口比桶身顶部高 l',
    (i) => {
      if (i === 2)
        return (
          [0, 1]
            .map((j) => {
              const y = j ? 131 : 34
              return (
                r(43, y, 184, 43, ice) +
                wire(
                  [
                    [43, y],
                    [227, y],
                    [227, y + 43],
                    [43, y + 43],
                    [43, y],
                  ],
                  edge,
                  2.1
                ) +
                label(135, y + 26, j ? '全部空气，压强 p' : '原有空气，压强 p₀', edge, 13) +
                (j
                  ? brace(43, y + 51, 227, '体积 SH', teal)
                  : r(235, y, 83, 43, fog) +
                    wire(
                      [
                        [235, y],
                        [318, y],
                        [318, y + 43],
                        [235, y + 43],
                        [235, y],
                      ],
                      teal,
                      2
                    ) +
                    label(276, y + 26, '压入量', teal) +
                    label(278, y - 11, 'p₀', teal))
              )
            })
            .join('') +
          arrow(253, 86, 209, 124, teal) +
          label(126, 110, '合在一起等温压缩', teal) +
          note('在最不利的状态下，桶内空气体积约为 SH', i, 225)
        )
      return (
        waterDispenser(!!i) +
        (i
          ? dim(241, 39, 241, 183, teal) +
            label(285, 110, 'H + l', teal, 16) +
            label(205, 26, 'p₀', edge) +
            label(90, 120, 'p', blue, 16) +
            label(293, 183, '最低液面', blue) +
            arrow(116, 55, 116, 99, teal, 2.45)
          : dim(245, 39, 245, 77, teal) +
            dim(245, 77, 245, 188, edge) +
            label(265, 62, 'l', teal, 17) +
            label(268, 137, 'H', edge, 16) +
            label(70, 40, '泵', teal) +
            label(295, 27, '出水口', edge) +
            label(90, 113, 'p₀', blue) +
            label(158, 172, '水', blue)) +
        note(i ? '临界时，水柱刚好到出水口' : '忽略桶颈和水管的容积，桶身横截面积为 S', i, 225)
      )
    },
    [
      [
        '最低液面决定临界压强',
        String.raw`水位越低，要托起的水柱越高。最低液面接近桶底，水柱高约 $H+l$。出水口压强为 $p_0$，故桶内临界气压为 $p=p_0+\rho g(H+l)$。`,
      ],
      [
        '别漏掉桶内原有空气',
        String.raw`把按压前和将要压入的空气一起研究。等温时 $p_0(SH+V_{0c})=pSH$。代入临界气压并整理，得 $V_{0c}=\dfrac{\rho gSH(H+l)}{p_0}$。`,
      ],
    ],
    238
  )
  function suctionGlass(x, y, hot) {
    return g(
      x,
      y,
      p('M-46 0L-44 -20C-78 -73 -39 -124 0 -124S78 -73 44 -20L46 0Z', edge, 3, hot ? warm : ice) +
        p('M-43 -48Q-49 -84 -18 -102', white, 4.7) +
        panel(-50, -9, 100, 10, 'slate') +
        r(-38, -10, 76, 12, hot ? warm : ice) +
        r(-68, 2, 136, 12, peach) +
        l(-68, 2, 68, 2, rust, 2.3)
    )
  }
  examFigure(
    'P2025-浙江（6月）-15',
    '玻璃罐倒扣后封住热空气，空气自然冷却，忽略皮肤形变',
    (i) => {
      if (i === 1)
        return (
          suctionGlass(97, 168, false) +
          label(98, 86, '300 K', blue) +
          label(98, 120, '90 kPa', blue) +
          label(265, 39, '气体体积不变', edge) +
          label(265, 78, '对外做功为零', edge) +
          rep(3, (j) => arrow(161, 100 + j * 14, 218, 100 + j * 14, brick, 2.3)) +
          label(264, 160, '放热 7.35 J', brick) +
          note('罐内压强降低，气体内能减少', i, 215)
        )
      if (i === 2)
        return (
          r(51, 102, 254, 14, peach) +
          l(51, 102, 305, 102, rust, 2.2) +
          rep(
            4,
            (j) =>
              arrow(77 + j * 67, 45, 77 + j * 67, 98, blue, 2.5) +
              arrow(77 + j * 67, 183, 77 + j * 67, 120, teal, 2.5)
          ) +
          label(177, 28, '罐内气压 90 kPa', blue) +
          label(179, 200, '外界气压 105 kPa', teal) +
          label(176, 114, '压强差 15 kPa', edge, 13) +
          note('压强差乘罐口面积，得到吸力大小', i, 227)
        )
      return (
        suctionGlass(90, 168, true) +
        suctionGlass(270, 168, false) +
        label(91, 91, '77 ℃', brick) +
        label(90, 124, '105 kPa', brick) +
        label(269, 91, '27 ℃', blue) +
        vec(150, 58, 209, 58, '冷却', 178, 38, teal) +
        label(181, 195, '罐口面积 16 cm²', edge) +
        note('从刚密封时开始，罐内空气共放热 7.35 J', i, 227)
      )
    },
    [
      [
        '冷却时没有体积变化',
        String.raw`刚倒扣时气压等于大气压。冷却后 $p_2=p_0\times300/350=9.0\times10^4\ \mathrm{Pa}$。没有体积功，故 $\Delta U=Q=-7.35\ \mathrm J$，内能减少。`,
      ],
      [
        '用压强差算作用力',
        String.raw`罐内外压强之差为 $1.5\times10^4\ \mathrm{Pa}$。用这个差乘罐口面积，$F=(p_0-p_2)S=1.5\times10^4\times1.6\times10^{-3}=24\ \mathrm N$。`,
      ],
    ],
    240
  )

  examFigure(
    'P2025-海南-16',
    '竖直气缸中轻质活塞下封闭一定质量气体，加热和放重物均从初态开始',
    (i) => {
      const initial = (x, y) =>
        cylinderBody(x, y, 142, 100, 80) + label(x, y - 43, '300 K', blue) + label(x, y - 18, '5 L', blue)
      if (!i)
        return (
          initial(115, 177) +
          rep(3, (j) => arrow(86 + j * 29, 49, 86 + j * 29, 81, edge, 2.3)) +
          label(111, 26, '100 kPa', edge) +
          label(259, 71, '活塞质量忽略', edge) +
          label(259, 120, '面积 0.01 m²', teal) +
          note('两次操作相互独立，分别从初始状态开始', i, 222)
        )
      const h = i === 1 ? 120 : 64
      return (
        initial(85, 181) +
        cylinderBody(271, 181, 142, 100, h, { fill: i === 1 ? warm : ice }) +
        dash(221, 101, 321, 101, edge) +
        (i === 1
          ? label(271, 134, '450 K', brick) +
            label(271, 161, '7.5 L', brick) +
            vec(149, 70, 208, 70, '加热', 178, 53, brick) +
            label(91, 30, '100 kPa', edge) +
            label(265, 30, '100 kPa', edge)
          : panel(242, 71, 57, 34, 'ochre') +
            t(270, 93, '25 kg', ink, 14) +
            label(271, 141, '300 K', blue) +
            label(271, 166, '4 L', blue) +
            vec(148, 70, 207, 70, '加重物', 178, 52, teal) +
            label(268, 32, '125 kPa', edge) +
            label(85, 32, '100 kPa', edge)) +
        note(i === 1 ? '活塞缓慢上升，内压仍等于外界大气压' : '气体温度保持 300 K，重物使压强增大', i, 222)
      )
    },
    [
      [
        '等压加热',
        String.raw`活塞质量忽略，气体压强等于大气压。由等压关系 $T_1/T_0=V_1/V_0$，有 $T_1=300\times7.5/5=450\ \mathrm K$。`,
      ],
      [
        '从初态等温加压',
        String.raw`放上重物后 $p_2=p_0+mg/S=1.25\times10^5\ \mathrm{Pa}$。由 $p_0V_0=p_2V_2$，解得 $V_2=4.0\times10^{-3}\ \mathrm{m^3}$。`,
      ],
    ],
    235
  )
  function trappedAir(x, y, len, water, side = false) {
    const top = len + water + 28
    return g(
      x,
      y,
      r(-11, -len, 22, len, ivory) +
        r(-11, -len - water, 22, water, sea) +
        wire(
          [
            [-12, -top],
            [-12, 0],
            [12, 0],
            [12, -top],
          ],
          ink,
          2.2
        ) +
        l(-11, -len, 11, -len, blue, 1.8) +
        l(-11, -len - water, 11, -len - water, blue, 1.8),
      side ? 90 : 0
    )
  }
  examFigure(
    'P2025-湖南-13',
    '液柱封住细管中的一段空气，开口从竖直向上转至水平',
    (i) => {
      const len = i === 2 ? 76 : 86
      return (
        trappedAir(91, 181, 76, 40) +
        trappedAir(177, 149, len, 40, true) +
        dim(60, 181, 60, 105, teal) +
        label(39, 148, 'L₁', teal, 16) +
        dim(60, 65, 60, 105, blue) +
        label(39, 90, 'h', blue, 16) +
        brace(177, 178, 177 + len, i === 2 ? 'L₁' : 'L₂', teal) +
        (i === 1
          ? label(220, 48, '竖直管内 p₀ + ρgh', blue) +
            label(231, 94, '水平管内 p₀', edge) +
            arrow(91, 28, 91, 61, edge) +
            arrow(341, 149, 307, 149, edge)
          : i === 2
            ? label(91, 25, '305.7 K', brick) +
              label(229, 109, '300.0 K', blue) +
              label(242, 53, '两次空气柱等长', teal)
            : arcArrow(158, 94, 37, -117, -10, teal, 2.4) +
              label(233, 31, '缓慢转到水平', edge) +
              label(147, 134, '空气', edge) +
              label(277, 122, '液柱', blue)) +
        note(
          ['蓝色液柱封住同一段空气', '旋转后，比较液柱两端的竖直高度差', '调温使空气柱等长，改用等容关系'][i],
          i,
          220
        )
      )
    },
    [
      [
        '先做等温实验',
        String.raw`液柱竖直时 $p_1=p_0+\rho gh$，水平时 $p_2=p_0$。由 $p_1L_1=p_2L_2$，得 $g=\dfrac{p_0(L_2-L_1)}{\rho hL_1}$。`,
      ],
      [
        '再做等长实验',
        String.raw`管粗不变、气柱等长，初末体积相同，因此 $(p_0+\rho gh)/T_1=p_0/T_2$。解得 $g=\dfrac{p_0}{\rho h}\big(\dfrac{305.7}{300.0}-1\big)=9.5\ \mathrm{m/s^2}$。`,
      ],
    ],
    233
  )
  function washingTank(x, y, drain = false) {
    const level = drain ? 97 : 56,
      front = drain ? 111 : 94
    return g(
      x,
      y,
      p('M-77 151Q-78 135 -53 134M62 136Q104 138 104 119V12', edge, 15) +
        p('M-77 151Q-78 135 -53 134M62 136Q104 138 104 119V12', sea, 11) +
        r(-66, level, 132, 145 - level, ice) +
        ellipse(0, 145, 66, 15, ice, edge, 2.1) +
        ellipse(0, level, 66, 15, '#b9dfec', blue, 1.9) +
        r(-65, level + 23, 130, 145 - level - 19, ice) +
        l(-66, 0, -66, 145, edge, 2.1) +
        l(66, 0, 66, 145, edge, 2.1) +
        ellipse(0, 0, 66, 15, 'none', edge, 2.2) +
        r(98, 1, 12, front, ivory) +
        l(97, 0, 97, front, edge, 2.3) +
        l(111, 0, 111, front, edge, 2.3) +
        l(98, front, 110, front, blue, 2.3) +
        panel(89, -13, 30, 18, 'slate') +
        r(96, -8, 16, 7, mint)
    )
  }
  examFigure(
    'P2025-福建-9',
    '洗衣缸底部与细管相连，细管顶部的压力传感器下封有空气',
    (i) => {
      return (
        washingTank(100, 29, i === 2) +
        (i === 2
          ? dash(33, 85, 166, 85, blue) +
            arrow(99, 87, 99, 119, blue, 2.5) +
            dash(193, 123, 225, 123, blue) +
            arrow(233, 122, 233, 140, teal, 2.5) +
            label(274, 65, '压强减小', blue) +
            label(272, 101, '气柱变长', teal) +
            arrow(23, 178, 23, 198, blue, 2.6) +
            label(88, 170, '排水', blue)
          : i === 1
            ? dim(239, 34, 239, 123, teal) +
              label(261, 84, 'L₁', teal, 16) +
              label(273, 43, 'p₁', teal, 15) +
              label(258, 180, '气体体积 V₁ = SL₁', edge)
            : label(274, 24, '压力传感器', edge) +
              label(262, 80, '空气柱', edge) +
              l(214, 76, 231, 76, edge, 1.6) +
              label(265, 140, '细管', edge) +
              l(214, 144, 238, 144, edge, 1.6) +
              label(98, 139, '洗衣缸', blue)) +
        note(
          [
            '排水时，细管内封闭空气的温度不变',
            '细管粗细均匀，用长度代替体积列式',
            '水位降低，管内气体膨胀，对外做正功',
          ][i],
          i,
          222
        )
      )
    },
    [
      [
        '由等温关系求气柱长度',
        '设细管内截面积为 $S$。等温时 $p_1SL_1=p_2SL_2$，消去 $S$ 后得 $L_2=p_1L_1/p_2$。',
      ],
      [
        '沿液面判断功的方向',
        '洗衣缸排水，水对封闭气柱的压强降低。气柱的下端向下移动，气体膨胀并推动水，对外做正功。',
      ],
    ],
    235
  )

  function sweetJar(x, y, warmAir = false) {
    return g(
      x,
      y,
      p('M-27 -54L-40 -40V43Q-40 55 -28 55H28Q40 55 40 43V-40L27 -54Z', edge, 2.5, warmAir ? warm : ice) +
        panel(-31, -68, 62, 17, 'ochre') +
        rep(5, (j) => l(-18 + j * 9, -63, -18 + j * 9, -56, rust, 1.7)) +
        rep(3, (j) =>
          rep(4 - j, (k) =>
            ball((k - 1.5) * 19 + j * 10, 43 - j * 17, 9, ['azure', 'jade', 'clay', 'iris'][(j * 2 + k) % 4])
          )
        ) +
        l(-32, -31, -32, 3, white, 4)
    )
  }
  examFigure(
    'P2025-黑吉辽内-2',
    '冬日拧紧糖果瓶后，从寒冷的站台进入温暖的列车',
    (i) => {
      if (i === 1)
        return (
          sweetJar(105, 108, true) +
          dim(57, 65, 57, 163, edge) +
          label(241, 66, '瓶盖拧紧', teal) +
          label(241, 106, '气体体积不变', edge) +
          label(241, 146, '分子数密度不变', edge) +
          note('没有气体进出，瓶内空间基本不变', i, 206)
        )
      if (i === 2)
        return (
          gasBox(49, 36, 159, 125, { fill: warm, hot: true, moving: true, scale: 1.19 }) +
          rep(3, (j) => arrow(225, 62 + j * 39, 264, 62 + j * 39, brick, 2.6)) +
          label(292, 58, '温度', edge) +
          label(292, 97, '内能', edge) +
          label(292, 138, '压强', edge) +
          rep(3, (j) => arrow(323, 64 + j * 39, 323, 43 + j * 39, teal, 2.6)) +
          note('温度升高，平均动能增大，压强也增大', i, 206)
        )
      return (
        sweetJar(76, 110) +
        sweetJar(282, 110, true) +
        arrow(133, 109, 229, 109, teal, 2.4) +
        label(77, 26, '寒冷站台', blue) +
        label(280, 26, '温暖车厢', brick) +
        tile(
          150,
          62,
          [
            '.11111111111..',
            '1111111111111.',
            '10220220220221',
            '10220220220221',
            '11111111111111',
            '33333333333333',
            '11..111111..11',
            '.0..0....0..0.',
          ],
          [ink, blue, ice, rust],
          4
        ) +
        note('观察刚进车厢和放置一段时间后的瓶内气体', i, 206)
      )
    },
    [
      ['先核实等容条件', '瓶盖密封，气体质量不变。忽略瓶子热胀冷缩，气体体积不变，分子数密度也不变。'],
      [
        '温度描述整体统计规律',
        '等容升温时 $p/T$ 不变，压强升高，气体内能增加。分子的平均动能增大，但单个分子每次碰撞后都可能加速或减速。',
      ],
    ],
    219
  )
  examFigure(
    'P2026-北京-3',
    '同一份理想气体膨胀，温度保持不变',
    (i) => {
      if (i === 1) {
        const { axes, pos, trace, mark, lineAt } = chart({
          x: 50,
          w: 236,
          y: 100,
          h: 128,
          top: 1,
          bottom: 0,
          hi: 3.15,
          vLabel: 'p',
          hLabel: 'V',
          xt: [
            [0.81, 'V₁'],
            [2.65, 'V₂'],
          ],
          yt: [
            [0.72 / 0.81, 'p₁'],
            [0.72 / 2.65, 'p₂'],
          ],
        })
        return (
          axes +
          trace((v) => 0.72 / v, 0.81, 2.65, teal) +
          [0.81, 2.65]
            .map(
              (v) => lineAt(0, 0.72 / v, v, 0.72 / v) + lineAt(v, 0, v, 0.72 / v) + mark(v, 0.72 / v, teal, 4)
            )
            .join('') +
          arrow(...pos(1.35, 0.72 / 1.35), ...pos(1.61, 0.72 / 1.61), teal) +
          label(220, 47, 'pV 不变', teal, 16) +
          note('体积增大，压强减小', i, 209)
        )
      }
      if (i === 2)
        return (
          cylinderBody(89, 103, 187, 94, 137, { angle: 90 }) +
          label(154, 96, '内能', blue) +
          label(154, 121, '保持不变', blue) +
          rep(3, (j) => arrow(36, 76 + j * 26, 84, 76 + j * 26, brick, 2.5)) +
          vec(245, 103, 323, 103, '对外做功', 283, 81, teal) +
          label(54, 48, '吸热', brick) +
          label(181, 175, '吸收的热量等于对外做的功', edge) +
          note('允许气体交换热量，才能在做功时维持等温', i, 209)
        )
      return (
        cylinderBody(49, 101, 253, 102, 130, { angle: 90 }) +
        dash(127, 50, 127, 152, edge) +
        arrow(205, 101, 279, 101, teal, 2.6) +
        label(111, 93, '理想气体', blue) +
        label(153, 29, '等温膨胀示意', edge) +
        label(225, 175, '活塞向右', teal) +
        note('气体质量和温度均保持不变', i, 209)
      )
    },
    [
      [
        '从等温关系看压强',
        '定量理想气体等温变化满足 $p_1V_1=p_2V_2$。当 $V_2>V_1$，有 $p_2<p_1$。温度不变，分子的平均动能也不变。',
      ],
      [
        '从能量守恒看热量',
        String.raw`等温时理想气体内能不变。若气体膨胀并对外做功 $W>0$，由 $\Delta U=Q-W=0$，可知气体要从外界吸热。`,
      ],
    ],
    222
  )
  function springGauge() {
    return (
      syringe(309, 105, 53, -90, false, true) +
      panel(181, 75, 9, 60, 'slate') +
      wire(
        [
          [181, 86],
          [148, 105],
          [181, 124],
        ],
        edge,
        1.6
      ) +
      p('M116 105H134Q143 87 151 104Q147 119 141 109', edge, 2.3) +
      panel(40, 78, 78, 54, 'slate') +
      r(53, 87, 51, 24, mint) +
      rep(3, (j) => r(54 + j * 17, 116, 14, 8, ivory)) +
      o(30, 105, 10, 'none', edge, 3) +
      panel(305, 141, 20, 12, 'clay')
    )
  }
  examFigure(
    'P2026-四川-11',
    '水平固定注射器的针筒，挂钩式电子秤通过细线向左拉活塞',
    (i) => {
      if (i === 1)
        return (
          springGauge() +
          label(247, 46, '末端敞开', edge) +
          vec(90, 56, 30, 56, '匀速', 57, 40, teal) +
          vec(251, 162, 196, 162, '拉力', 225, 184, teal) +
          vec(252, 162, 307, 162, '摩擦力', 278, 184, brick) +
          note('两侧气压相同，匀速拉动时拉力等于摩擦力', i, 218)
        )
      if (i === 2)
        return (
          panel(172, 51, 15, 115, 'slate') +
          vec(170, 78, 68, 78, 'F', 122, 64, teal) +
          vec(170, 135, 111, 135, 'pS', 130, 158, blue) +
          vec(190, 78, 239, 78, 'f', 216, 64, brick) +
          vec(190, 135, 302, 135, 'p₀S', 247, 158, edge) +
          label(180, 27, '塞住末端，缓慢向左拉', edge) +
          label(180, 191, 'F + pS = f + p₀S', teal, 16) +
          note('摩擦力向右，筒内气体对活塞的推力向左', i, 218)
        )
      if (i === 3) {
        const { axes, trace, mark, X, Y } = chart({
          x: 54,
          w: 220,
          y: 100,
          h: 121,
          bottom: 0,
          top: 100,
          hi: 35,
          vLabel: 'p/kPa',
          hLabel: '',
          xt: [0, 10, 20, 30],
          yt: [20, 40, 60, 80, 100],
        })
        return (
          grid(54, 39.5, 220, 121, 220 / 7, 121 / 10) +
          axes +
          trace((x) => (100 * x) / 35, 0, 20, gray, 1.7, 30, '5 4') +
          trace((x) => (100 * x) / 35, 20, 35, teal, 2.8) +
          label(157, 26, '压强与体积的倒数', edge) +
          label(238, 196, '1/V 的单位为 L⁻¹', edge, 13) +
          note('直线延长经过原点，表明压强与体积成反比', i, 218)
        )
      }
      return (
        springGauge() +
        label(76, 49, '电子秤', edge) +
        label(155, 63, '细线', edge) +
        label(253, 35, '活塞', edge) +
        l(253, 39, 253, 82, gray, 1.5) +
        label(313, 57, '小管', edge) +
        l(314, 63, 314, 93, gray, 1.5) +
        label(281, 175, '橡胶管塞', brick) +
        label(95, 169, '水平向左拉', teal) +
        arrow(150, 184, 47, 184, teal, 2.3) +
        note('先开口测量摩擦力，再塞住小管进行实验', i, 218)
      )
    },
    [
      [
        '开口时测摩擦力',
        '活塞两边都是大气压，两个压力相抵。让活塞水平匀速滑动，电子秤测出的拉力大小就是滑动摩擦力 $f$。',
      ],
      [
        '密封后重新列平衡式',
        '密封后要缓慢拉动，方便气体与外界交换热量。忽略加速度，沿拉动方向列式 $F+pS=f+p_0S$，所以 $p=p_0+(f-F)/S$。',
      ],
      [
        '用倒数坐标判关系',
        '将每次的拉力换算成压强，再以 $1/V$ 为横坐标作图。图中拟合直线的延长线过原点，说明在实验误差范围内，定量气体等温时 $pV$ 不变。',
      ],
    ],
    231
  )

  examFigure(
    'P2026-山东-15',
    '竖直透明管口由物块封住，物块缓慢下沉到上表面与管口相平',
    (i) => {
      const state = (x, v) => cylinderBody(x, 181, 135, 61, 135 * v, { thick: 15, piston: 'ochre' })
      if (i === 1)
        return (
          panel(117, 87, 111, 22, 'ochre') +
          vec(141, 30, 141, 84, 'p₀S', 97, 58, edge) +
          vec(201, 64, 201, 84, 'mg', 235, 73, brick) +
          vec(172, 186, 172, 112, 'pS', 199, 153, blue) +
          label(199, 31, '物块平衡', edge) +
          label(266, 134, 'p > p₀', edge, 16) +
          note('气压差乘截面积，正好托住物块', i, 221)
        )
      if (i === 2)
        return (
          state(81, 1) +
          state(263, 8 / 9) +
          label(81, 24, '刚封住', edge) +
          label(263, 23, '第一次平衡', edge) +
          label(80, 127, 'p₀', edge, 17) +
          label(262, 127, 'p', blue, 17) +
          dim(126, 46, 126, 181, blue) +
          label(142, 118, 'l', blue, 17) +
          dim(309, 61, 309, 181, blue) +
          label(334, 126, '8l/9', blue, 13) +
          label(179, 73, '等温', teal) +
          arrow(147, 92, 209, 92, teal) +
          note('空气柱等温缩短到原来的 8/9', i, 221)
        )
      if (i === 3)
        return (
          state(77, 8 / 9) +
          state(260, 0.7) +
          label(76, 23, '300 K', brick) +
          label(260, 23, '270 K', blue) +
          label(77, 125, '8l/9', blue, 15) +
          label(259, 137, '7l/10', blue, 14) +
          label(168, 62, '压强相同', teal) +
          arrow(125, 88, 213, 88, teal) +
          label(168, 158, '有气体漏出', edge) +
          note('气体的质量与 V/T 成正比', i, 221)
        )
      return (
        state(68, 1) +
        state(252, 8 / 9) +
        dim(113, 31, 113, 46, rust) +
        label(139, 45, 'l/9', rust) +
        dim(113, 46, 113, 181, edge) +
        label(128, 121, 'l', edge, 16) +
        dash(209, 46, 295, 46, teal) +
        label(255, 27, '上端齐平', edge) +
        arrow(143, 93, 210, 93, teal) +
        label(176, 78, '下沉', teal) +
        label(69, 115, '空气', blue) +
        label(253, 115, '空气', blue) +
        note('从刚封住到第一次静止，无泄漏，温度 300 K', i, 221)
      )
    },
    [
      ['先由物块算压强差', String.raw`物块质量 $m=\rho Sl/9$。静止时 $pS=p_0S+mg$，因此 $p=p_0+\rho gl/9$。`],
      [
        '再由等温压缩求大气压',
        String.raw`空气柱从 $l$ 缩至 $8l/9$，由 $p_0l=p(8l/9)$ 得 $p=9p_0/8$。代入上一步的平衡关系，解得 $p_0=8\rho gl/9$。`,
      ],
      [
        '不要把降温全部当漏气',
        String.raw`较长时间后的物块仍平衡，气压与第一次平衡时相同。由 $m\propto pV/T$，剩余气体的质量比为 $\dfrac{7/10}{8/9}\times\dfrac{300}{270}=\dfrac78$。`,
      ],
    ],
    234
  )
  // 横截面保周长的气室。两段半圆拼成直径 d 的整圆。
  function airCushion(x, y) {
    return g(
      x,
      y,
      panel(-4, -4, 267, 120, 'slate') +
        r(-4, 3, 259, 19, ice) +
        rep(10, (j) => {
          const u = 5 + j * 25
          return (
            r(u, 26, 20, 83, ice) +
            r(u + 2, 31, 4, 70, white) +
            r(u + 7, 20, 6, 11, ice) +
            area(
              [
                [u + 5, 24],
                [u + 15, 24],
                [u + 10, 31],
              ],
              teal
            ) +
            arrow(u + 10, 45, u + 10, 67, teal, 1.9)
          )
        }) +
        arrow(-23, 12, 239, 12, blue, 2.5)
    )
  }
  function bentSection(x, y, R, d, slices = false) {
    const len = pi * (R - d / 2)
    return g(
      x,
      y,
      o(-len / 2, 0, d / 2, warm, rust, 2.1) +
        o(len / 2, 0, d / 2, warm, rust, 2.1) +
        r(-len / 2, -d / 2, len, d, slices ? ice : warm) +
        rep(2, (j) => l(-len / 2, (j - 0.5) * d, len / 2, (j - 0.5) * d, slices ? blue : rust, 2.1)) +
        (slices ? rep(2, (j) => dash((j - 0.5) * len, -d / 2, (j - 0.5) * len, d / 2, blue)) : '')
    )
  }
  examFigure(
    'P2026-广东-13',
    '空气垫有十个相同气室，圆形截面受压后变成两端为半圆的跑道形截面',
    (i) => {
      if (i === 1)
        return (
          airCushion(42, 59) +
          label(173, 30, '十个气室平分同一份气体', teal) +
          dim(318, 85, 318, 168, blue) +
          label(335, 132, 'h', blue, 16) +
          label(180, 200, '总容积 = 10 × πr²h', edge) +
          note('在室温下将原有气体等温充入全部气室', i, 227)
        )
      if (i === 2) {
        const d = 73,
          R = 73,
          len = pi * (R - d / 2)
        return (
          bentSection(166, 103, R, d, true) +
          dim(283, 103 - d / 2, 283, 103 + d / 2, brick) +
          label(302, 108, 'd', brick, 16) +
          brace(166 - len / 2, 50, 166 + len / 2, '直边长度 L', blue, -16) +
          label(166, 108, '矩形', blue) +
          label(167, 170, '两段半圆弧合成长 πd 的圆周', rust) +
          label(169, 201, '2L + πd = 2πr', teal, 17) +
          note('周长保持不变，分别算矩形和两个半圆的面积', i, 227)
        )
      }
      if (i === 3) {
        const { axes, X, Y, lineAt, trace, mark, pos } = chart({
          x: 56,
          w: 217,
          h: 133,
          y: 107,
          bottom: 0,
          top: 1,
          hi: 1,
          vLabel: 'p',
          hLabel: 'T',
          xt: [
            [0.48, 'T₀'],
            [0.85, 'Tc'],
          ],
          yt: [
            [0.48, 'p₂'],
            [0.85, 'pc'],
          ],
        })
        return (
          axes +
          lineAt(0, 0.48, 0.48, 0.48) +
          lineAt(0.48, 0, 0.48, 0.48) +
          lineAt(0, 0.85, 0.85, 0.85, brick) +
          lineAt(0.85, 0, 0.85, 0.85, brick) +
          trace((q) => q, 0, 0.48, gray, 1.65, 30, '4 4') +
          trace((q) => q, 0.48, 0.85, teal) +
          mark(0.48, 0.48, teal, 4) +
          mark(0.85, 0.85, brick, 4) +
          arrow(...pos(0.6, 0.6), ...pos(0.73, 0.73), teal, 2.5) +
          label(170, 31, '达到临界压强', brick) +
          label(127, 91, '等容', teal) +
          note('受挤压后的体积固定，从 p₂ 和 T₀ 开始升温', i, 227)
        )
      }
      return (
        o(91, 106, 48, ice, blue, 2.3) +
        pin(91, 106, blue, 3) +
        pointer(91, 106, 48, -44, blue) +
        label(102, 79, 'r', blue, 16) +
        arrow(146, 106, 180, 106, teal) +
        bentSection(257, 106, 48, 52) +
        dim(333, 80, 333, 132, rust) +
        label(344, 111, 'd', rust, 16) +
        label(90, 36, '圆形截面', edge) +
        label(248, 36, '受挤压后', edge) +
        label(177, 182, '每个气室的长度 h 与横截面周长不变', edge) +
        note('充气和挤压过程中温度均为 T₀', i, 227)
      )
    },
    [
      [
        '十个圆柱形气室',
        String.raw`每个气室体积是 $\pi r^2h$。忽略气道体积，等温时 $p_0V_0=p_1\cdot10\pi r^2h$，所以 $p_1=\dfrac{p_0V_0}{10\pi r^2h}$。`,
      ],
      [
        '先守周长，再求面积',
        String.raw`单条直边 $L=\pi r-\pi d/2$，截面积 $S=Ld+\pi d^2/4=\pi d(4r-d)/4$。挤压时等温，$p_2=\dfrac{p_0V_0}{10Sh}=\dfrac{2p_0V_0}{5\pi dh(4r-d)}$。`,
      ],
      [
        '从压强上限求温度',
        String.raw`挤压后的气体体积和质量不变，$p_2/T_0=p_c/T_c$。代入上一步的压强，得 $T_c=\dfrac{5\pi dh(4r-d)p_cT_0}{2p_0V_0}$。`,
      ],
    ],
    240
  )

  function warmSyringe(drawHeat = false) {
    return g(
      0,
      0,
      panel(25, 71, 10, 56, 'slate') +
        panel(30, 95, 78, 9, 'slate') +
        r(115, 80, 108, 40, ice) +
        wire(
          [
            [92, 79],
            [222, 79],
            [222, 95],
            [274, 95],
          ],
          edge,
          2.2
        ) +
        wire(
          [
            [92, 121],
            [222, 121],
            [222, 105],
            [274, 105],
          ],
          edge,
          2.2
        ) +
        r(221, 96, 53, 8, ice) +
        panel(105, 80, 12, 41, 'slate') +
        rep(13, (j) => l(123 + j * 7.5, 80, 123 + j * 7.5, j % 3 ? 86 : 91, edge, 1.4)) +
        panel(273, 72, 65, 58, 'slate') +
        r(280, 79, 50, 19, mint) +
        rep(3, (j) => ball(289 + j * 14, 113, 4.5, 'ochre')) +
        tile(
          121,
          42,
          [
            '.......000000....',
            '......01111110...',
            '.....0112222110..',
            '....011222222110.',
            '...0000000222210.',
            '..012222110222210',
            '..011111110222210',
            '...00000000222210',
            '..........0222210',
            '..........0222210',
            '..........0222210',
            '..........0222210',
            '..........0222210',
            '..........0222210',
            '..........0222210',
            '..........0222210',
            '.0000000000222210',
            '01201201201222210',
            '01201201201222110',
            '0110120120122110.',
            '.00101101101110..',
            '....0000000000...',
          ],
          [rust, peach, warm],
          5
        ) +
        (drawHeat ? rep(3, (j) => pointer(173, 80 + j * 14, 25, 180, brick, 2.1)) : '')
    )
  }
  examFigure(
    'P2026-广西-12',
    '实验者用手握住注射器的筒身，注射器通过一段塑料管连接压强传感器',
    (i) => {
      if (i === 2) {
        const { axes, X, Y, pos, trace, mark } = chart({
          x: 33,
          w: 241,
          y: 102,
          h: 126,
          bottom: 0,
          top: 1.15,
          lo: -0.22,
          hi: 1,
          vertical: 0,
          vLabel: '1/p',
          hLabel: 'V',
          xt: [
            [-0.16, '−a'],
            [0, 'O'],
          ],
        })
        return (
          axes +
          trace((q) => q + 0.16, -0.16, 0.5, edge, 1.6, 20, '4 4') +
          trace((q) => q + 0.16, 0.5, 0.91, teal, 2.65) +
          mark(-0.16, 0, brick, 4) +
          mark(0, 0.16, blue, 3.5) +
          label(142, 66, '向左延长', edge) +
          label(227, 144, 'a 是管内体积', teal) +
          note('注射器读数为 V，实际封闭的气体体积为 V + a', i, 219)
        )
      }
      return (
        warmSyringe(i === 1) +
        (i === 1
          ? label(245, 32, '手向气体传热', brick) +
            label(85, 157, '同体积下', edge) +
            label(273, 158, '压强偏大', brick) +
            label(183, 193, '改用支架，推动后等待读数稳定', edge)
          : label(101, 30, '手握筒身', edge) +
            l(126, 32, 171, 56, gray, 1.5) +
            label(253, 70, '塑料管', edge, 13) +
            l(247, 76, 247, 93, edge, 1.4) +
            label(289, 160, '压强传感器', edge) +
            label(70, 146, '活塞', edge) +
            label(179, 192, '环境温度 25 ℃', edge)) +
        note(i ? '缓慢推动活塞，避免手长时间接触筒身' : '由针筒刻度和传感器分别读取体积与压强', i, 219)
      )
    },
    [
      [
        '检查握持方式',
        '缓慢移动活塞是为了保持气体温度不变。手握筒身会向气体传热，同体积下温度高于 25 ℃，测得的压强也偏大。',
      ],
      [
        '解释横轴截距',
        '设连接管容积为 $a$。等温关系为 $p(V+a)=C$，所以 $1/p=(V+a)/C$。直线向左延长交横轴于 $-a$。可预先测出 $a$，再用总体积 $V+a$ 作横轴。',
      ],
    ],
    232
  )
  function monitorTube(left, right, shade = false) {
    const q = 'M81 140C81 206 202 206 202 140'
    return (
      p(q, ink, 36) +
      p(q, line, 31) +
      r(65, 32, 32, left - 32, shade ? fog : ivory) +
      p('M65 32Q65 14 81 14T97 32', 'none', 0, shade ? fog : ivory) +
      [
        [81, left],
        [202, right],
      ]
        .map(
          ([x, y]) =>
            r(x - 16, y, 32, 140 - y, line) + p('M' + (x - 16) + ' ' + y + 'q16 -11 32 0', edge, 2.1, line)
        )
        .join('') +
      p('M64 140V32Q64 14 81 14T98 32V140M185 140V14M219 140V14', ink, 2.35) +
      wire(
        [
          [169, 43],
          [235, 43],
          [235, 103],
          [169, 103],
          [169, 43],
        ],
        gray,
        1.4
      ) +
      wire(
        [
          [235, 59],
          [252, 59],
          [252, 86],
          [235, 86],
        ],
        edge
      ) +
      panel(251, 42, 91, 66, 'slate') +
      r(257, 49, 79, 34, mint) +
      label(297, 72, '监测器', ink, 14) +
      r(264, 92, 17, 7, honey)
    )
  }
  examFigure(
    'P2026-河北-3',
    'U 形管右侧开口并监测液面，左端密封一段空气，环境温度下降且右侧液面上升',
    (i) => {
      if (i === 2)
        return (
          gasBox(32, 54, 138, 109, { moving: true, scale: 0.75 }) +
          label(102, 30, '降温后', blue) +
          label(258, 61, '分子总数不变', edge) +
          label(258, 97, '平均动能减小', blue) +
          label(258, 132, '气体内能减小', blue) +
          label(178, 188, '温度降低，体积增大，气体压强减小', edge) +
          note('这里的降温和膨胀对压强的影响方向相同', i, 222)
        )
      return (
        monitorTube(i ? 112 : 90, i ? 54 : 76, !!i) +
        (i
          ? dash(52, 90, 111, 90, edge) +
            dash(175, 76, 225, 76, edge) +
            arrow(44, 90, 44, 112, teal, 2.4) +
            arrow(153, 76, 153, 54, teal, 2.4) +
            label(130, 29, '右升', teal) +
            label(129, 120, '左降', teal) +
            label(278, 150, '气体膨胀', teal)
          : label(80, 60, '气体', edge, 13) +
            label(136, 124, '水银', edge) +
            l(131, 134, 108, 172, edge, 1.4) +
            label(272, 24, '右端开口', edge) +
            label(284, 157, '气温降低', blue)) +
        note(i ? '空气柱变长，分子数密度减小' : '水银体积不变，两管等粗', i, 222)
      )
    },
    [
      [
        '先看水银往哪边移动',
        '右管液面上升，左管液面就会下降，左管内封闭的空气体积增大。分子总数保持不变，分子数密度 $N/V$ 变小。',
      ],
      [
        '再用降温条件判断',
        String.raw`温度降低，分子热运动的平均动能减小，气体内能也减少。定量理想气体满足 $p\propto T/V$，温度下降且体积增大，气体压强降低。`,
      ],
    ],
    235
  )
  function oilChamber(x, y, expanded = false) {
    const h = expanded ? 131 : 108
    return g(
      x,
      y,
      p(
        'M-9 155Q-8 140 -26 135Q-49 130 -49 103V24Q-49 0 -25 0H25Q49 0 49 24V103Q49 130 26 135Q8 140 9 155Z',
        edge,
        2.4,
        warm
      ) +
        p(
          'M-44 16H44L39 ' + (h - 28) + 'Q38 ' + h + ' 0 ' + h + 'Q-38 ' + h + ' -39 ' + (h - 28) + 'Z',
          ink,
          2.3,
          ice
        ) +
        panel(-8, -15, 16, 20, 'slate') +
        panel(-11, 148, 22, 13, 'slate') +
        l(-29, 24, -29, 70, white, 3) +
        (expanded ? '' : rep(3, (j) => l(6 + j * 8, 135 - j * 5, 11 + j * 8, 133 - j * 5, orange, 2.2)))
    )
  }
  examFigure(
    'P2026-河南-13',
    '稳压设备的皮囊装有氮气，皮囊外是油腔，气压由 0.25 MPa 降至 0.20 MPa',
    (i) => {
      if (i === 1)
        return (
          [0, 1]
            .map((j) => {
              const x = 87 + j * 182
              return (
                oilChamber(x, 34, !!j) +
                label(x, 89, j ? '7.5 L' : '6 L', blue, 16) +
                label(x, 112, j ? '0.20 MPa' : '0.25 MPa', edge, 13)
              )
            })
            .join('') +
          arrow(143, 95, 211, 95, teal) +
          label(176, 79, '等温', teal) +
          label(179, 172, '泵出油', rust) +
          arrow(269, 192, 269, 208, rust, 2.2) +
          note('气腔膨胀，增加的体积就是排出的油量', i, 226)
        )
      if (i === 2)
        return (
          [0, 1]
            .map((j) => {
              const y = 48 + j * 91
              return (
                r(73, y, 207, 34, ice) +
                wire(
                  [
                    [73, y],
                    [280, y],
                    [280, y + 34],
                    [73, y + 34],
                    [73, y],
                  ],
                  edge,
                  1.9
                ) +
                rep(j ? 10 : 9, (k) => ball(84 + 20.5 * k, y + 17, 7, k === 9 ? 'ochre' : 'azure')) +
                label(35, y + 23, j ? '270 K' : '300 K', edge, 13) +
                label(316, y + 23, j ? '10 份' : '9 份', edge, 13)
              )
            })
            .join('') +
          label(177, 26, '两次均保持 0.25 MPa 和 6 L', edge) +
          label(176, 112, '低温时需补气', teal) +
          arrow(269, 101, 269, 135, rust, 2.2) +
          label(170, 199, '按每份氮气的质量相等来分', edge, 13) +
          note('补入 1 份，占原有 9 份的 1/9', i, 226)
        )
      return (
        oilChamber(124, 37) +
        label(124, 107, '氮气', blue, 16) +
        label(220, 27, '充气阀', edge) +
        l(134, 31, 188, 25, edge, 1.4) +
        label(269, 80, '初始 6 L', edge) +
        label(274, 116, '皮囊', edge) +
        l(164, 108, 245, 112, edge, 1.4) +
        label(232, 157, '油腔', rust) +
        l(149, 158, 204, 153, rust, 1.5) +
        label(232, 191, '进出油口', edge) +
        l(136, 190, 190, 187, edge, 1.4) +
        note('泵油时气腔内氮气温度保持在 300 K', i, 226)
      )
    },
    [
      [
        '看清是泵入还是泵出',
        String.raw`气压从 0.25 MPa 降至 0.20 MPa。氮气等温膨胀，由 $p_1V_1=p_2V_2$ 得 $V_2=7.5\ \mathrm L$，泵出的油为 $7.5-6=1.5\ \mathrm L$。`,
      ],
      [
        '比较两个工作状态',
        '要求在 270 K 下仍满足原来的 $p_1,V_1$，氮气总质量与温度成反比。所需总质量与原质量之比为 $300/270=10/9$，因此补充量占原质量的 $1/9$。',
      ],
    ],
    239
  )

  function capillaryTube(x, y, d = 15, rise = 23) {
    return g(
      x,
      y,
      r(-d, -rise, 2 * d, rise + 42, ice) +
        p('M-' + d + ' 42V-' + (rise + 30) + 'M' + d + ' 42V-' + (rise + 30), edge, 2.2) +
        p('M-' + (d - 1) + ' -' + rise + 'Q0 ' + (6 - rise) + ' ' + (d - 1) + ' -' + rise, blue, 2.4, ivory)
    )
  }
  examFigure(
    'P2026-浙江（1月）-15',
    '活塞上有液体，细管内液面高于管外，随后缓慢移除全部液体',
    (i) => {
      if (i === 1)
        return (
          [0, 1]
            .map((j) => {
              const x = 90 + j * 172,
                rise = j ? 51 : 27
              return (
                r(x - 65, 113, 130, 48, ice) +
                surface(x - 65, 113, 130) +
                wire(
                  [
                    [x - 65, 90],
                    [x - 65, 161],
                    [x + 65, 161],
                    [x + 65, 90],
                  ],
                  edge
                ) +
                capillaryTube(x, 113, j ? 9 : 17, rise) +
                dim(x + 35, 113 - rise, x + 35, 113, teal) +
                label(x, 23, j ? '内径较小' : '原细管', edge) +
                label(x, 188, j ? '液柱较高' : '液柱较低', blue)
              )
            })
            .join('') + note('液体浸润管壁，管内呈凹液面', i, 218)
        )
      if (i === 2)
        return (
          [0, 1]
            .map((j) => {
              const x = 91 + j * 174,
                h = j ? 84 : 80,
                y = 181 - h
              return (
                cylinderBody(x, 181, 152, 105, h) +
                (j ? '' : r(x - 51, y - 63, 102, 51, '#b9dfec') + surface(x - 51, y - 63, 102)) +
                label(x, 25, j ? 'B · 移除后' : 'A · 移除前', edge) +
                label(x, 132, j ? '100 kPa' : '105 kPa', teal) +
                label(x, 162, j ? '420 cm³' : '400 cm³', blue)
              )
            })
            .join('') +
          arrow(152, 93, 203, 93, teal, 2.6) +
          note('液体被移走，活塞上方负载减小', i, 218)
        )
      if (i === 3)
        return (
          cylinderBody(179, 182, 152, 132, 99) +
          label(179, 122, '内能不变', edge) +
          arrow(29, 137, 109, 137, brick, 2.7) +
          label(62, 115, '2.05 J', brick) +
          label(61, 162, '吸热', brick) +
          arrow(179, 69, 179, 21, teal, 2.8) +
          label(292, 44, '对外做功', teal) +
          label(293, 67, '2.05 J', teal) +
          note('等温膨胀时，气体做的功等于吸收的热量', i, 218)
        )
      return (
        cylinderBody(138, 182, 142, 153, 54) +
        r(63, 66, 150, 50, '#b9dfec') +
        surface(63, 66, 150) +
        capillaryTube(138, 66, 9, 21) +
        label(139, 161, '理想气体', blue) +
        label(279, 62, '液体 2 kg', blue) +
        label(279, 125, '活塞 0.4 kg', edge) +
        l(209, 121, 229, 120, gray, 1.4) +
        label(197, 27, '细管', edge) +
        note('活塞能无摩擦滑动，外界温度保持不变', i, 218)
      )
    },
    [
      [
        '先读细管内的液面',
        '管内液面边缘高、中央低，且高于管外液面，说明液体浸润管壁。其他条件相同时，毛细管内径越小，液面上升越高。',
      ],
      [
        '分别求两个平衡压强',
        String.raw`移除前 $p_A=p_0+(m_1+m_2)g/S=105\ \mathrm{kPa}$，移除后 $p_B=p_0+m_1g/S=100\ \mathrm{kPa}$。等温膨胀后，$V_B=p_AV_A/p_B=420\ \mathrm{cm^3}$。`,
      ],
      [
        '根据能量守恒算功',
        String.raw`理想气体等温变化，$\Delta U=0$。已知气体吸热 2.05 J，所以对外做功 $W=Q-\Delta U=2.05\ \mathrm J$。`,
      ],
    ],
    231
  )
  function stateComparison(x, y, j, solution = false) {
    const reciprocal = j > 1,
      even = j % 2 === 0
    const a = even ? [0.34, 0.56] : [0.5, 0.87],
      b = even ? [0.84, 0.56] : [0.5, 0.41]
    const w = 98,
      h = 64,
      X = (u) => u * w,
      Y = (v) => -v * h
    const point = (q, k) =>
      pin(X(q[0]), Y(q[1]), k ? blue : teal, 3.6) +
      label(X(q[0]) + (even ? 4 : 14), Y(q[1]) + (even ? -9 : 4), k ? 'b' : 'a', k ? blue : teal, 14)
    const shade = ([u, v], c) =>
      r(0, Y(v), X(u), -Y(v), c) +
      wire(
        [
          [0, Y(v)],
          [X(u), Y(v)],
          [X(u), 0],
        ],
        c === ice ? blue : teal,
        1.8
      )
    return g(
      x,
      y,
      (solution
        ? reciprocal
          ? l(0, 0, X(a[0]), Y(a[1]), teal, 2.4) + l(0, 0, X(b[0]), Y(b[1]), blue, 2.4)
          : even
            ? shade(b, ice) + shade(a, fog)
            : shade(a, fog) + shade(b, ice)
        : '') +
        arrow(-3, 0, w + 6, 0, ink, 1.65, 7) +
        arrow(0, 3, 0, -h - 8, ink, 1.65, 7) +
        label(-8, -h - 9, 'p', edge) +
        label(w + 17, 5, reciprocal ? '1/V' : 'V', ink, 13) +
        label(-23, 11, 'ABCD'[j], edge, 15) +
        (solution && !reciprocal
          ? ''
          : even
            ? dash(0, Y(a[1]), X(b[0]), Y(a[1]), edge)
            : dash(X(a[0]), 0, X(a[0]), Y(a[1]), edge)) +
        point(a, 0) +
        point(b, 1) +
        (solution
          ? label(
              53,
              33,
              reciprocal ? 'Oa 较陡' : even ? 'a 的面积小' : 'a 的面积大',
              even && !reciprocal ? blue : teal
            )
          : '')
    )
  }
  examFigure(
    'P2026-海南-10',
    '四幅压强图分别以体积或体积倒数为横轴，每幅图上都标有 a 和 b',
    (i) => {
      if (i === 0)
        return (
          rep(4, (j) => stateComparison(38 + 172 * (j % 2), 89 + 107 * Math.floor(j / 2), j)) +
          note('寻找 a 状态温度高于 b 状态的图', i, 239)
        )
      return (
        rep(2, (j) => stateComparison(38 + 172 * j, 132, 2 * i + j - 2, true)) +
        label(
          174,
          29,
          i === 1 ? '量取原点与状态点围成的矩形面积' : '从原点 O 连接两个状态点，比较斜率',
          edge
        ) +
        label(178, 206, i === 1 ? '体积和压强的乘积就是矩形面积' : '纵坐标 ÷ 横坐标 = p ÷ (1/V) = pV', teal) +
        note(i === 1 ? 'A 中 a 较冷，B 中 a 较热' : 'C、D 两图中 a 的温度都较高', i, 239)
      )
    },
    [
      [
        '横轴为体积时',
        '定量理想气体的温度与 $pV$ 成正比。A 中等压，a 的体积小，故 $T_a<T_b$。B 中等容，a 的压强大，故 $T_a>T_b$。',
      ],
      [
        '横轴为体积的倒数时',
        '状态点与原点连线的斜率为 $p/(1/V)=pV$。C、D 中 Oa 都比 Ob 陡，因此两图均有 $T_a>T_b$。综合可选 B、C、D。',
      ],
    ],
    252
  )
  examFigure(
    'P2026-湖北-3',
    '定量气体的体积比初态小一半，压强为原来的三倍',
    (i) => {
      if (i === 1)
        return (
          [0, 1]
            .map((j) => {
              const x = 39 + 182 * j,
                w = j ? 58 : 116,
                h = j ? 129 : 43
              return (
                r(x, 165 - h, w, h, j ? warm : ice) +
                wire(
                  [
                    [x, 165],
                    [x, 165 - h],
                    [x + w, 165 - h],
                    [x + w, 165],
                    [x, 165],
                  ],
                  edge,
                  2
                ) +
                label(x + w / 2, 189, j ? 'V/2' : 'V', edge) +
                label(x + w / 2, 154 - h, j ? '3p' : 'p', edge) +
                (j
                  ? rep(2, (k) => dash(x, 79 + 43 * k, x + w, 79 + 43 * k, rust)) +
                    rep(3, (k) => label(x + w / 2, 64 + k * 43, '½pV', brick, 14))
                  : dash(x + 58, 122, x + 58, 165, blue) + label(x + w / 2, 149, 'pV', blue, 16))
              )
            })
            .join('') +
          label(108, 52, '面积表示 pV', edge) +
          note('末态矩形的面积是初态的 1.5 倍', i, 218)
        )
      if (i === 2)
        return (
          gasBox(34, 45, 161, 121, { moving: true, hot: true, fill: warm, scale: 1.16 }) +
          label(115, 27, '末态速度示意', edge) +
          label(268, 78, '温度升高', brick) +
          arrow(268, 92, 268, 125, teal, 2.5) +
          label(271, 157, '平均动能增大', teal) +
          note('平均值增大，不能推出每个分子都变快', i, 218)
        )
      return (
        cylinderBody(41, 94, 273, 66, 224, { angle: 90 }) +
        cylinderBody(41, 167, 273, 66, 112, { angle: 90 }) +
        label(135, 97, '初态  p，V', edge) +
        label(94, 171, '3p，V/2', edge) +
        arrow(259, 166, 177, 166, teal, 2.5) +
        label(193, 34, '同一份理想气体', edge) +
        note('比较始末状态中的热力学温度和分子运动', i, 218)
      )
    },
    [
      [
        '压强和体积一起比较',
        '定量理想气体满足 $T_2/T_1=p_2V_2/(p_1V_1)$。压强乘 3，体积乘 $1/2$，因此热力学温度变为原来的 $3/2$。',
      ],
      [
        '温度决定平均动能',
        '温度升高，气体分子热运动的平均动能增大。分子数密度和平均速率也都增大，单位时间内撞击单位面积器壁的分子数更多。',
      ],
    ],
    231
  )
})()
