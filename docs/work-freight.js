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
    mint,
    fog,
    blue,
    brick,
    rust,
    peach,
    warm,
    sun,
    rep,
    p,
    l,
    g,
    f,
    crisp,
    tint,
    r,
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
    curve,
    arc,
    ball,
    panel,
    split,
  } = islandInk
  const { coast, pier, rail, cart, crate, belt } = inkMachines

  // Positions use the centre of the load, treated as a particle. The velocity
  // graph and the chalk marks share one clock. Friction is drawn separately.
  const quay = (y = 94, x = 32, u = 328, h = 26) =>
    coast(y + 17) +
    rep(3, (n) => {
      const a = x + ((u - x) * n) / 2
      return crisp(
        panel(a - 8, y + h - 1, 16, 13, 'slate') +
          r(a - 11, y + h + 8, 22, 4, ink) +
          r(a - 8, y + h + 1, 16, 2, gray)
      )
    }) +
    belt(x, y, u, h) +
    rep(5, (k) => g(x + 19 + (k * (u - x - 32)) / 4, y + h / 2, f('M-3 -5h3l5 5 -5 5h-3l5 -5Z', ivory)))
  const chalk = (x, y) => crisp(r(x - 2, y, 4, 5, sun) + r(x - 1, y + 1, 2, 2, white))
  const speed = (x, y, v, text, clr = teal, scale = 17) =>
    vec(x, y, x + v * scale, y, text, x + v * scale * 0.5, y - 8, clr)
  const lift = (x, y, tone = 'ochre') =>
    crate(x, y, 40, 30, tone) +
    crisp(r(x - 4, y - 18, 8, 8, ivory) + r(x - 2, y - 17, 2, 6, ink) + r(x + 1, y - 16, 2, 4, gray))
  const shadow = (x, y) => tint(0.37, lift(x, y, 'slate'))
  function raceGraph() {
    return (
      grid(53, 33, 270, 125, 50, 25) +
      axis(53, 158, 327, 22, 't/s', '', 163) +
      t(10, 16, 'v/(m·s⁻¹)', ink, 13, 'start') +
      t(42, 173, '0') +
      t(40, 63, 4, blue) +
      rep(2, (k) => t(53 + 100 * (k + 1), 176, k + 1)) +
      l(53, 58, 319, 58, blue, 2.8) +
      p('M53 158L253 58H319', rust, 2.3, 'none', '6 3') +
      dash(253, 58, 253, 158, rust) +
      bulb(253, 58, 4.4, rust) +
      label(300, 49, '带', blue) +
      label(103, 149, '箱', brick) +
      tag(245, 22, '刚好共速', pine, 13, 89)
    )
  }
  const timeX = (t) => 35 + 21 * (t <= 2 ? t * t : 4 * (t - 1))
  fieldFigure(
    'P04-3',
    '同一时刻，箱子和带面各走了多远？',
    '带速为 $4\\ \\mathrm{m/s}$，箱子由静止开始，加速度大小为 $2\\ \\mathrm{m/s^2}$。看黄线和箱子底面中点，起初两者对齐。',
    (i) => {
      const x = timeX(i),
        mark = 35 + 84 * i
      return (
        quay(94, 35, 324, 21) +
        lift(x, 94) +
        chalk(mark, 94) +
        (i
          ? speed(x, 55, Math.min(4, i * 2), Math.min(4, i * 2) + ' m/s', rust)
          : tag(48, 48, '静止', brick)) +
        speed(39, 25, 4, '带 4 m/s', blue) +
        tag(299, 24, `${i} s`, ink, 14, 63) +
        (i < 2 ? vec(x, 88, x + 60, 88, '摩擦力', x + 72, 82, teal) : tag(54, 83, '摩擦力为零', teal, 13)) +
        (i
          ? dash(x, 97, x, 141, rust) +
            dash(mark, 99, mark, 180, blue) +
            arrow(35, 141, x, 141, rust) +
            arrow(35, 180, mark, 180, blue)
          : dash(35, 99, 35, 180, ink)) +
        t(12, 146, '箱', brick) +
        t(12, 184, '带', blue) +
        t(x + 6, 146, `${(x - 35) / 21} m`, brick, 14, 'start') +
        t(mark + 6, 184, `${(mark - 35) / 21} m`, blue, 14, 'start') +
        (i >= 2 ? dim(x, 161, mark, 161, gray) + tag((x + mark) / 2, 166, '差 4 m', ink, 12.5, 51) : '')
      )
    },
    [
      ['轻放'],
      [
        '1 秒',
        '带面比箱子快。向右的摩擦力使箱子加速。这一秒箱子走了 $1\\ \\mathrm m$，黄线已经向右移动 $4\\ \\mathrm m$。',
      ],
      [
        '2 秒',
        '速度刚相等时，箱子只走了 $4\\ \\mathrm m$，黄线却走了 $8\\ \\mathrm m$。两者在地面上的位置不同。',
      ],
      [
        '3 秒',
        '后面这一秒，两者都向右移动了 $4\\ \\mathrm m$。水平带匀速，箱子不再需要水平力，间距也不再改变。',
      ],
    ],
    199
  )
  workFigure(
    'P04-3_0',
    '比较水平传送带上物块与带面的速度。上方两箭头表示对地速度。',
    (i) => {
      const x = i === 2 ? 182 : 104
      return (
        quay(108) +
        lift(x, 108) +
        speed(x, 66, i === 2 ? 4 : 6, '物块', rust, 20) +
        speed(x, 31, 4, '带', blue, 20) +
        (i === 1
          ? vec(x, 101, x - 58, 101, '摩擦力', 50, 94, pine) +
            tag(182, 169, '滑动时，物块相对带面向右运动', brick, 14, 242)
          : i === 2
            ? tag(180, 166, '此后可一起匀速运动', pine, 14, 205) + label(87, 87, '无水平外力', pine, 13)
            : t(180, 167, '物块比带快，正在减速', ink))
      )
    },
    [
      ['谁滑得快', '物块相对带面向右滑，带面对物块的滑动摩擦力向左。'],
      ['共速以后', '若撤去水平摩擦力，物块仍以带速匀速前进。没有相对滑动的趋势，静摩擦力为零。'],
    ],
    185
  )
  workFigure(
    'P04-3_1',
    '物块轻放在向右匀速运动的水平带上。黄线是放置点当时对应的带面标记。',
    (i) => {
      if (i === 1) return raceGraph()
      const y = 89
      return (
        quay(y) +
        (i ? shadow(42, y) : '') +
        lift(i ? 170 : 42, y) +
        chalk(i ? 298 : 42, y) +
        speed(50, 30, 4, '带 4 m/s', blue, 24) +
        (i
          ? speed(170, 49, 4, '箱 4 m/s', rust, 24) +
            rep(3, (j) => dash(42 + j * 128, 93, 42 + j * 128, 145, j === 2 ? blue : gray)) +
            brace(42, 143, 170, '箱走了 4 m', brick) +
            brace(170, 143, 298, '再差 4 m', blue) +
            t(298, 78, '黄线', blue)
          : tag(270, 30, 'μ = 0.2', ink, 14, 87) +
            label(91, 68, '静止', brick) +
            dash(42, 94, 42, 150, rust) +
            arrow(42, 148, 311, 148, gray, 1.6, 8, '6 4') +
            label(173, 166, '物块对地的位移为多少？'))
      )
    },
    [
      ['读交点', '斜率是 $\\mu g=2\\ \\mathrm{m/s^2}$。箱子的速度从零增加到带速，用时 $2\\ \\mathrm s$。'],
      [
        '比位移',
        '箱子的位移等于图线下方三角形的面积，是 $4\\ \\mathrm m$。黄线匀速前进了 $8\\ \\mathrm m$。',
      ],
    ],
    190
  )
  workFigure(
    'P04-3_2',
    '物块从左端滑上长九米的水平传送带。',
    (i) => {
      const y = 90,
        x = i === 0 ? 36 : i === 1 ? 164 : 324
      return (
        quay(y, 36, 324, 23) +
        (i ? shadow(36, y) : '') +
        (i === 2 ? shadow(164, y) : '') +
        lift(x, y) +
        speed(38, 28, 6, '带 6 m/s', blue, 14) +
        (i === 2
          ? speed(x - 84, 50, 6, '离开 6 m/s', rust, 14)
          : speed(x, 49, i ? 6 : 2, i ? '共速 6 m/s' : '2 m/s', rust, 14)) +
        (i
          ? dash(164, y + 1, 164, 146, rust) +
            brace(36, 140, 164, '加速 4 m', brick) +
            brace(164, 140, 324, '余下 5 m', teal) +
            t(100, 181, '1 s', brick) +
            t(244, 181, i === 2 ? '5/6 s' : '匀速段', teal)
          : tag(275, 29, 'μ = 0.4', ink, 14, 89) + brace(36, 148, 324, '9 m', ink))
      )
    },
    [
      [
        '能否共速',
        '先算从 $2\\ \\mathrm{m/s}$ 加速到 $6\\ \\mathrm{m/s}$ 的位移，得 $4\\ \\mathrm m$，小于带长。此刻物块还在带上。',
      ],
      [
        '接上匀速段',
        '前段用去 $1\\ \\mathrm s$。后段将剩余路程 $5\\ \\mathrm m$ 除以带速。两段时间相加得 $1.83\\ \\mathrm s$。',
      ],
    ],
    195
  )
  workFigure(
    'P04-3_3',
    '物块从右端向左滑上向右运动的传送带。物块的位置按质点标出。',
    (i) => {
      const y = 98,
        x = [324, 151.2, 228, 324][i]
      return (
        quay(y, 36, 324, 22) +
        (i > 0 && i < 3 ? shadow(324, y) : '') +
        (i > 1 ? shadow(151.2, y) : '') +
        (i > 2 ? shadow(228, y) : '') +
        lift(x, y) +
        speed(38, 28, 4, '带 4 m/s', blue, 18) +
        (i === 0
          ? speed(324, 54, -6, '物块 6 m/s', rust, 18) +
            tag(187, 28, 'μ = 0.3', ink, 14, 79) +
            brace(36, 152, 324, '10 m', ink)
          : i === 1
            ? tag(151, 55, '速度为零', brick, 14, 82) + vec(x, 91, x + 68, 91, '摩擦力', 224, 85, pine)
            : i === 2
              ? speed(x, 55, 4, '共速 4 m/s', rust, 18)
              : speed(x - 72, 55, 4, '离开 4 m/s', rust, 18)) +
        (i
          ? dash(151.2, 101, 151.2, 170, gray) +
            arrow(324, 143, 151.2, 143, rust) +
            label(237, 136, '先向左走 6 m', brick, 13) +
            (i === 1
              ? brace(36, 152, 151.2, '还差 4 m', gray)
              : arrow(151.2, 167, 228, 167, teal) +
                label(189, 185, '8/3 m', teal, 13) +
                (i === 3 ? arrow(228, 167, 324, 167, blue) + label(276, 185, '10/3 m', blue, 13) : ''))
          : '')
      )
    },
    [
      [
        '会冲出左端吗',
        '向右的加速度是 $3\\ \\mathrm{m/s^2}$。经过 $2\\ \\mathrm s$，物块向左走了 $6\\ \\mathrm m$。没有离带，且此刻摩擦力仍向右。',
      ],
      ['从静止折返', '物块再加速 $4/3\\ \\mathrm s$ 才与带共速。这一段向右走了 $8/3\\ \\mathrm m$。'],
      [
        '回到右端',
        '折返点距右端 $6\\ \\mathrm m$。最后匀速走 $6-8/3=10/3\\ \\mathrm m$，用时 $5/6\\ \\mathrm s$。三段用时相加得 $4.17\\ \\mathrm s$。',
      ],
    ],
    200
  )
  workFigure(
    'P04-3_4',
    '箱子滑上传送带时与离开时的速率。两种带速下箱子入带速率相同。',
    (i) => {
      if (!i)
        return (
          quay(104) +
          lift(37, 104) +
          shadow(324, 104) +
          speed(37, 63, 8, '滑上 8 m/s', rust, 12) +
          speed(264, 63, 5, '离开 5 m/s', rust, 12) +
          speed(114, 26, 4, '原带速 4 m/s', blue, 12) +
          brace(37, 156, 324, '带长 L', ink)
        )
      const x = 235
      return (
        grid(59, 32, 250, 152, 44, 19) +
        axis(59, 184, 325, 21, 't/s', '', 189) +
        t(12, 16, 'v/(m·s⁻¹)', ink, 13, 'start') +
        f('M59 32L235 89V184H59Z', warm) +
        l(59, 32, x, 89, rust, 3) +
        bulb(x, 89, 4.6, rust) +
        dash(x, 89, x, 184, rust) +
        dash(59, 89, x, 89, rust) +
        t(46, 37, '8', brick) +
        t(46, 94, '5', brick) +
        label(281, 70, '离带', brick) +
        t(x, 203, '1.5', ink) +
        l(59, 108, 307, 108, blue, 2.3) +
        t(46, 113, '4', blue) +
        label(282, 102, '原带速', blue, 13) +
        (i === 2
          ? l(59, 127, 307, 127, teal, 2.3) +
            t(46, 132, '3', teal) +
            label(282, 146, '新带速', teal, 13) +
            t(157, 25, '箱始终更快', brick)
          : label(145, 150, '面积 9.75 m', brick, 14)) +
        t(46, 201, '0', ink)
      )
    },
    [
      [
        '先确认滑动',
        '离带时箱速仍大于原带速，箱子一直减速。减速用时 $1.5\\ \\mathrm s$，图线下梯形的面积就是带长。',
      ],
      [
        '再调低带速',
        '新带速线还在箱速线下方。滑动摩擦力大小和方向都不变，减速过程不变，因此仍以 $5\\ \\mathrm{m/s}$ 离开。',
      ],
    ],
    216
  )
  const track = (fun, i = 1) => curve(fun, 0, i, rust, 2.2, 48, '5 3')
  const supply = (x, y, k = 1) =>
    g(x, y, crate(0, 9, 25, 18, 'ochre') + crisp(r(-2, -5, 4, 10, ivory) + r(-5, -2, 10, 4, ivory)), 0, k)
  const quad = (x, y) =>
    g(
      x,
      y,
      crisp(
        rep(2, (j) => {
          const a = j ? 24 : -24
          return (
            r(a - 14, -15, 28, 2, teal) +
            r(a - 2, -17, 4, 8, ink) +
            panel(a - 4, -12, 8, 8, 'slate') +
            r(a - 3, -11, 6, 2, j ? sun : peach)
          )
        }) +
          r(-25, -6, 50, 4, ink) +
          r(-16, -6, 32, 1, light) +
          panel(-13, -9, 26, 13, 'slate') +
          r(-7, -8, 15, 7, ivory) +
          r(7, -5, 4, 3, mint) +
          r(-4, 3, 8, 4, ink) +
          r(-2, 5, 4, 2, blue)
      )
    )
  const stilt = (x, y, h) =>
    crisp(
      r(0, y, x, h, edge) +
        r(0, y + 4, x - 4, h - 4, gray) +
        r(0, y + 8, x - 12, h - 8, '#7b9390') +
        rep(
          Math.floor(h / 22),
          (n) => r(x - 8, y + n * 22 + 10, 7, 5, light) + r(0, y + n * 22 + 14, x - 11, 2, edge)
        )
    ) + rail(0, y, x, 9)
  workFigure(
    'P05-2_0',
    '甲水平抛出，乙由静止释放。两球从同一高度同时开始运动。',
    (i) => {
      if (i === 2)
        return (
          split(163, 18, 154) +
          rep(2, (k) => {
            const x = k ? 221 : 69
            return (
              t(x, 26, k ? '甲 · 平抛' : '乙 · 自由落体', ink) +
              ball(x, 58, 8, k ? 'clay' : 'azure') +
              arrow(x, 58, x, 150, blue, 2.6) +
              label(x - 25, 108, 'gt', blue) +
              (k
                ? arrow(x, 58, x + 64, 58, teal, 2.6) +
                  label(x + 33, 48, 'v₀', pine) +
                  dash(x + 64, 58, x + 64, 150, teal) +
                  dash(x, 150, x + 64, 150, blue) +
                  arrow(x, 58, x + 64, 150, rust, 2.8) +
                  label(304, 105, '合速度', brick, 13)
                : '')
            )
          }) +
          t(177, 185, '两球落地前一瞬的速度', ink)
        )
      const fall = (z) => [122 + 192 * z, 47 + 112 * z * z]
      return (
        coast(166) +
        pier(0, 166, 360, 18) +
        dash(29, 47, 330, 47) +
        (i
          ? track(fall) +
            dash(52, 47, 52, 159, blue, 2) +
            rep(3, (j) => {
              const tau = (j + 1) / 3,
                [x, y] = fall(tau)
              return dash(52, y, x, y, gray) + ball(52, y, 6, 'azure') + ball(x, y, 6, 'clay')
            }) +
            tag(293, 83, '同一时刻', ink, 13)
          : '') +
        label(50, 26, '乙', blue) +
        ball(52, 47, 7, 'azure') +
        label(120, 26, '甲', brick) +
        ball(122, 47, 7, 'clay') +
        vec(130, 47, 210, 47, 'v₀', 174, 35, rust)
      )
    },
    [
      ['逐帧对齐', '两球竖直初速度都为零，加速度都是重力加速度。任取同一时刻，两球的高度都相同。'],
      ['落地速率', '落地前两球的向下分速度都是 $gt$。甲还保留水平分速度 $v_0$，所以甲的合速度更大。'],
    ],
    198
  )
  workFigure(
    'P05-2_1',
    '补给箱从高二十米的平台水平飞出。用箱子中心标记运动位置，忽略箱子大小。',
    (i) => {
      const pos = (z) => [127 + 84 * z, 42 + 140 * z * z]
      return (
        coast(182) +
        pier(0, 182, 360, 14) +
        stilt(115, 51, 131) +
        supply(127, 42) +
        vec(143, 42, 218, 42, '6 m/s', 181, 30, rust) +
        dash(127, 42, 127, 182, blue) +
        dim(71, 42, 71, 182, ivory) +
        tag(71, 112, '20 m', blue, 14, 52) +
        (i
          ? track(pos) +
            ball(...pos(0.5), 4, 'ochre') +
            bulb(...pos(1), 4.5, rust) +
            dash(127, 77, 169, 77, gray) +
            label(197, 76, '1 s', brick, 13) +
            label(242, 171, '2 s', brick) +
            (i === 1
              ? dim(257, 42, 257, 77, blue) +
                label(288, 64, '5 m', blue) +
                dim(257, 77, 257, 182, blue) +
                label(289, 134, '15 m', blue)
              : brace(127, 205, 211, '12 m', brick) +
                dash(211, 186, 211, 208, gray) +
                dash(127, 182, 127, 208, gray) +
                tag(272, 97, '每秒向右 6 m', pine, 13))
          : tag(248, 144, '射程待求', ink))
      )
    },
    [
      [
        '看落差',
        '第 $1\\ \\mathrm s$ 内下落 $5\\ \\mathrm m$。下落高度与时间的平方成正比，落差为四倍时，时间变为两倍。',
      ],
      [
        '算射程',
        '竖直落下 $20\\ \\mathrm m$ 恰好用 $2\\ \\mathrm s$。用相同的飞行时间算水平位移，得 $12\\ \\mathrm m$。',
      ],
    ],
    236
  )
  workFigure(
    'P05-2_2',
    '连续等时间间隔拍到的三个位置，第一帧不是抛出点。图中横、纵比例相同。',
    (i) => {
      const t0 = 62,
        x0 = 64,
        dx = 96,
        frame = (z) => [x0 + z * dx, t0 + 16 * z * (2 + z)]
      return (
        chip(12, 9, 269, 204, '#e4f1ea') +
        grid(16, 14, 256, 192, 16, 16, '#c0d9cc') +
        rep(17, (k) => crisp(r(16 + k * 16, 10, 8, 3, edge) + r(16 + k * 16, 209, 8, 3, edge))) +
        rep(2, (j) => {
          const a = x0 + j * dx,
            b = t0 + 16 * j * (2 + j)
          return (
            dash(a, b, a, 44, edge) +
            brace(a, 39, a + dx, i === 2 ? '0.10 s' : '0.30 m', i === 2 ? teal : ink, -7) +
            dash(a, b, 293, b, gray) +
            dim(296, b, 296, b + 48 + j * 32, blue) +
            label(325, b + 28 + 16 * j, ['0.15 m', '0.25 m'][j], blue, 13)
          )
        }) +
        dash(256, 190, 256, 44, gray) +
        dash(256, 190, 293, 190, gray) +
        (i
          ? track(frame, 2) +
            (i === 1
              ? l(293, 158, 276, 158, teal, 2) +
                l(291, 110, 291, 158, teal, 4) +
                l(291, 158, 291, 190, rust, 4) +
                label(99, 176, '多落下 0.10 m', brick)
              : vec(64, 62, 160, 62, '3 m/s', 108, 84, teal))
          : '') +
        rep(3, (j) => {
          const [x, y] = frame(j)
          return ball(x, y, 7, 'clay') + label(x - 15, y + 6, '甲乙丙'[j], ink, 13)
        })
      )
    },
    [
      [
        '比较相邻落差',
        '把第一段落差平移到第二段。第二段多出的 $0.10\\ \\mathrm m$ 等于 $gT^2$，所以两帧相隔 $0.10\\ \\mathrm s$。',
      ],
      [
        '回到水平方向',
        '水平方向没有加速度。无论从哪帧开始，$0.10\\ \\mathrm s$ 都向右移动 $0.30\\ \\mathrm m$，初速度大小为 $3\\ \\mathrm{m/s}$。',
      ],
    ],
    225
  )
  workFigure(
    'P05-2_3',
    '从斜面顶端水平抛出小球，斜面向右下方延伸。用球心代表质点。',
    (i) => {
      const at = (z) => [45 + 192 * z, 42 + 144 * z * z],
        a = (180 * Math.atan(0.75)) / Math.PI
      if (i === 2)
        return (
          split(178, 10, 182) +
          t(87, 26, '顶端到落点', ink) +
          t(260, 26, '碰前速度', ink) +
          f('M27 67H155V163Z', fog) +
          arrow(27, 67, 155, 67, teal) +
          arrow(155, 67, 155, 163, blue) +
          arrow(27, 67, 155, 163, rust, 2.5) +
          label(91, 57, '9.6 m', teal) +
          label(129, 105, '7.2 m', blue, 13) +
          label(57, 122, '12 m', brick) +
          arc(27, 67, 37, 0, a) +
          label(75, 87, 'θ') +
          arrow(202, 67, 282, 67, teal) +
          arrow(282, 67, 282, 187, blue) +
          arrow(202, 67, 282, 187, rust, 2.5) +
          label(242, 57, '8 m/s', teal) +
          label(319, 128, '12 m/s', blue, 13) +
          arc(202, 67, 31, 0, 56.31) +
          label(240, 92, 'α') +
          t(88, 210, 'tan θ = 0.75', brick) +
          t(265, 210, 'tan α = 1.5', brick)
        )
      return (
        coast(204) +
        f('M0 42H45L277 216H0Z', '#829d8e') +
        f('M0 61H45L248 216H0Z', '#48685f') +
        rep(6, (j) =>
          crisp(r(2 + j * 17, 102 + j * 19, 37, 3, '#527970') + r(j * 17 + 15, 119 + j * 18, 14, 5, edge))
        ) +
        l(45, 42, 277, 216, ink, 2.5) +
        ball(45, 42, 7, 'clay') +
        vec(54, 42, 131, 42, '8 m/s', 91, 29, rust) +
        label(94, 181, 'tan θ = 0.75', ivory, 14, 'middle', '#48685f') +
        (i
          ? track(at) +
            dash(132, 42, 237, 42, teal) +
            dash(237, 42, 237, 186, blue) +
            dim(45, 14, 237, 14, edge) +
            label(194, 20, '9.6 m', pine) +
            label(279, 118, '7.2 m', blue) +
            bulb(237, 186, 4.5, rust) +
            label(288, 188, '1.2 s', brick) +
            g(119, 132, t(0, 0, '12 m', ivory), a)
          : arc(45, 42, 40, 0, a, edge) + label(99, 64, 'θ') + tag(252, 128, '落点在斜面上', ink))
      )
    },
    [
      [
        '落点约束',
        '从顶端到落点，竖直位移与水平位移之比是 $0.75$。设 $5t^2=0.75\\times 8t$，排除出发时刻，得 $t=1.2\\ \\mathrm s$。',
      ],
      [
        '辨别两个角',
        '位移三角形给出斜面距离 $12\\ \\mathrm m$。速度三角形用末速度分量，$\\tan\\alpha=v_y/v_x=12/8$，不能用斜面倾角代替。',
      ],
    ],
    225
  )
  workFigure(
    'P05-2_4',
    '释放时小车在无人机正下方前方十二米。按小车位置标线计水平位移。车高可忽略，竖直比例压缩。',
    (i) => {
      const loc = (z) => [65 + 240 * z, 57 + 99 * z * z]
      return (
        coast(184) +
        rail(0, 184, 360, 11) +
        quad(65, 41) +
        supply(65, 57, 0.84) +
        speed(112, 32, i === 2 ? 8 : 4, i === 2 ? '8 m/s' : '无人机', rust, i === 2 ? 16 : 18) +
        dash(65, 66, 65, 184, gray) +
        dim(36, 57, 36, 184, blue) +
        label(36, 125, '45 m', blue) +
        (i
          ? track(loc) +
            ball(...loc(1 / 3), 4, 'ochre') +
            ball(...loc(2 / 3), 4, 'ochre') +
            rep(2, (k) => dash(145 + k * 80, loc((k + 1) / 3)[1], 145 + k * 80, 184, gray)) +
            tag(279, 48, '飞行 3 s', pine) +
            tint(0.35, cart(185, 184, 'slate', '', 0.73)) +
            cart(305, 184, 'jade', '', 0.73) +
            supply(305, 156, 0.86) +
            dash(305, 155, 305, 203, rust) +
            (i === 2 ? arrow(65, 229, 305, 229, rust) + label(185, 247, '补给包走了 24 m', brick) : '')
          : cart(185, 184, 'jade', '', 0.73) + speed(185, 147, 4, '小车 4 m/s', teal, 16)) +
        dash(65, 185, 65, 205, gray) +
        dash(185, 185, 185, 205, gray) +
        brace(65, 202, 185, '原距 12 m', ink) +
        (i ? brace(185, 202, 305, '车走 12 m', pine) : '')
      )
    },
    [
      [
        '先算车走多远',
        '补给包自由下落 $45\\ \\mathrm m$ 用时 $3\\ \\mathrm s$。同一时间，小车已经向前驶出 $4\\times3=12\\ \\mathrm m$。',
      ],
      [
        '对齐落点',
        '补给包先要补上原来的距离，还要赶上这三秒小车走的距离。水平共飞 $24\\ \\mathrm m$，无人机速率为 $8\\ \\mathrm{m/s}$。',
      ],
    ],
    259
  )
})()
