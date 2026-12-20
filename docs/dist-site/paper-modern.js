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
              label(228, y - 27, j ? 'x = 0' : 't = 1 s', c, 13) +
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
          brace(X(0), 52, X(1), '一个周期', teal, -19) +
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
})()
