'use strict'
;(() => {
  const {
    scene,
    fmt,
    rad,
    bg,
    ground,
    dim,
    title,
    values,
    floor,
    segment,
    east,
    north,
    ball,
    wheel,
    cart,
    spring,
    bar,
    row,
    graph,
    dash,
    ink,
    teal,
    gold,
    rust,
    gray,
    pale,
    warm,
    blue,
    sky,
    white,
    t,
    p,
    l,
    b,
    o,
    rep,
    g,
    arrow,
    ellipse,
  } = modelArt
  const { sin, cos, PI, sqrt, min, max, abs } = Math
  // Relative motion, graphs, falling motion
  scene(
    'P01-1',
    '参考系',
    '两车初始平齐。橙色箭头给出乙车眼中甲的运动方向。',
    (v, rel, u) => {
      const a = 50 + 16 * 8 * u,
        e = 50 + 16 * v * u
      return (
        title('地面观察 · 向东为正', fmt(u * 2, 's')) +
        floor(15, 70, 330) +
        floor(15, 121, 330) +
        cart(a, 70, '甲') +
        cart(e, 121, '乙', true) +
        dash(a, 72, a, 147) +
        dash(e, 124, e, 147, rust) +
        east(e, 141, a - e, rust) +
        values('甲对地位移 ' + fmt(16 * u, 'm'), '乙对地位移 ' + fmt(2 * v * u, 'm'))
      )
    },
    2600
  )
  scene('P01-2', '有向面积', '从 0 s 累加面积。比较第 2、4 秒末，位移读数相同，路程增加 2 m。', (v, vel) => {
    const x = 42 + 45 * v,
      y = 86 - vel * 9,
      dis = v * v - 6 * v
    const area =
      p(`M42 86V140L${min(x, 177)} ${max(y, 86)}V86Z`, 'none', 0, warm) +
      (v > 3 ? p(`M177 86L${x} ${y}V86Z`, 'none', 0, pale) : '')
    return (
      title('速度 / (m·s⁻¹)', '时间 / s') +
      area +
      arrow(32, 86, 333, 86, ink, 1.4) +
      l(42, 26, 42, 148, ink, 1.4) +
      t(32, 37, '6', dim, 12, 'end') +
      t(32, 144, '−6', dim, 12, 'end') +
      t(174, 103, '3', dim, 12) +
      t(311, 103, '6', dim, 12) +
      l(42, 140, 312, 32, teal, 2.3) +
      dash(x, 86, x, y) +
      o(x, y, 5, rust, white) +
      values('累计位移 ' + fmt(dis, 'm'), '路程 ' + fmt(v <= 3 ? -dis : dis + 18, 'm'))
    )
  })
  scene('P02-1', '计数点', '每条纸带从静止开始计时。只标三个计数点，纸带随间隔等比缩放。', (v, d) => {
    const first = 100 * v * v
    return (
      title('计数点 A、B、C', '相邻时间均为 ' + fmt(v, 's')) +
      b(16, 61, 328, 48, '#fcf7e9', '#dfd2b6', 2) +
      [36, 108, 324]
        .map(
          (x, i) =>
            o(x, 85, 3.5, ink) +
            t(x, 50, 'ABC'[i]) +
            dash(x, 92, x, 133) +
            t(x, 150, fmt(v * i, 's'), dim, 12)
        )
        .join('') +
      l(36, 126, 108, 126, teal, 2.7) +
      l(108, 126, 324, 126, rust, 2.7) +
      values('AB ' + fmt(first, 'cm'), 'BC ' + fmt(first + d, 'cm'))
    )
  })
  scene('P02-2', '追及', '两条平行线用同一把尺。第 6 秒后，后车停住。', (v, d) => {
    const front = 32 + 4.85 * (12 + 6 * v),
      behind = front - 4.85 * d,
      vs = max(12 - 2 * v, 0)
    return (
      title('竖虚线表示两车位置', '后车速度 ' + fmt(vs, 'm/s')) +
      floor(14, 71, 332) +
      floor(14, 125, 332) +
      cart(front, 71, '前', false, 32) +
      cart(behind, 125, '后', true, 32) +
      dash(front, 71, front, 148) +
      dash(behind, 125, behind, 148, rust) +
      p(`M${behind} 144v-8m0 4H${front}m0 -4v8`, ink, 1.5) +
      values(
        v < 3 ? '后车更快' : v === 3 ? '此时同速' : '前车更快',
        v === 3 ? '距离最小 3 m' : '相距 ' + fmt(d, 'm')
      )
    )
  })
  scene(
    'P02-3',
    '竖直上抛',
    '上下行轨迹分开画，实际运动沿同一直线。箭头表示速度。',
    (v, h, u) => {
      const sec = v * u,
        height = 20 * sec - 5 * sec * sec,
        speed = 20 - 10 * sec
      const x = sec <= 2 ? 113 : 247,
        y = 142 - 5.25 * height
      return (
        title('上升', '下降') +
        floor(32, 149, 296) +
        dash(113, 37, 113, 142) +
        dash(247, 37, 247, 142) +
        dash(80, 37, 280, 37) +
        t(180, 30, '20 m', dim, 12) +
        l(113, 142, 113, sec < 2 ? y : 37, teal, 2.7) +
        (sec > 2 ? l(247, 37, 247, y, rust, 2.7) : '') +
        north(x + 18, y + min(0, speed * 1.8), speed * 1.8, blue) +
        ball(x, y, sec <= 2 ? teal : rust, 7) +
        values('t = ' + fmt(sec, 's'), 'v = ' + fmt(speed, 'm/s'))
      )
    },
    2600
  )
  // Forces. Arrow directions follow the force on the object named in the caption.
  scene('P03-1', '弹簧', '右端弹力指向原长位置。弹簧恢复原长时，弹力为零。', (len, f) => {
    const x = 33 + len * 18,
      at = 33 + 12 * 18
    return (
      title('固定端', '右侧为自由端') +
      b(20, 44, 13, 92, ground, gray, 2) +
      dash(at, 34, at, 137) +
      t(at, 150, '原长位置', dim, 12) +
      spring(33, 91, x - 4, 13) +
      b(x - 4, 68, 8, 46, warm, rust, 2) +
      east(x, 58, at - x, rust) +
      values(
        (len < 12 ? '压缩 ' : len === 12 ? '未形变' : '拉伸 ') + (len !== 12 ? fmt(abs(len - 12), 'cm') : ''),
        '弹力 ' + fmt(f, 'N')
      )
    )
  })
  scene('P03-2', '受力图', '只画水平力，箭头按同一比例绘制。', (force, f) => {
    return (
      title(force <= 6 ? (force === 6 ? '刚好达到静摩擦上限' : '静止') : '开始相对滑动', '向右为正') +
      floor(22, 136, 316) +
      b(140, 68, 80, 68, pale, teal) +
      east(140, 101, -11 * f, rust) +
      east(220, 101, 11 * force, teal) +
      t(180, 107, '木块') +
      t(90, 78, 'f = ' + fmt(f, 'N'), rust, 13) +
      t(276, 78, 'F = ' + fmt(force, 'N'), teal, 13) +
      values('合力 ' + fmt(force - f, 'N'), force <= 6 ? '静摩擦' : '滑动摩擦')
    )
  })
  scene('P03-3', '吊灯', '绳的倾角变化时，两边拉力的竖直分量都保持 30 N。', (angle, force) => {
    const theta = rad(angle),
      len = 101,
      dx = len * sin(theta),
      dy = len * cos(theta)
    const y = 40 + dy
    return (
      title('两绳等长', '与竖直夹角 ' + fmt(angle, '°')) +
      floor(48, 31, 264) +
      l(180, 40, 180, y, ground, 1.4, '3 2') +
      [-1, 1]
        .map(
          (k) =>
            l(180 + k * dx, 40, 180, y, gray, 2) +
            o(180 + k * dx, 40, 3, ink) +
            segment(
              180,
              y,
              180 + k * min(88, force * 0.74) * sin(theta),
              y - min(88, force * 0.74) * cos(theta),
              teal,
              2.2
            )
        )
        .join('') +
      ball(180, y, gold, 10) +
      values('单绳 ' + fmt(force, 'N'), '竖直分量 30 N')
    )
  })
  scene('P04-1', '小车受力', '速度始终向右，合力向左时小车减速。', (force, a) => {
    return (
      title('小车质量 2 kg', '合力 ' + fmt(2 * a, 'N')) +
      floor(24, 133, 312) +
      cart(166, 133, '车', false, 62) +
      east(135, 114, -26, rust) +
      east(197, 114, force * 13) +
      t(86, 94, '阻力 2 N', rust, 13) +
      t(273, 94, '拉力 ' + fmt(force, 'N'), teal, 13) +
      east(166, 63, 26, blue) +
      t(166, 51, '速度方向', blue, 13) +
      values('加速度 ' + fmt(a, 'm/s²'), a > 0 ? '向右加速' : a < 0 ? '向右减速' : '匀速向右')
    )
  })
  scene('P04-2', '电梯秤', '以乘客为研究对象。绿色是秤的支持力，橙色是重力。', (a, n) => {
    return (
      title('加速度 ' + fmt(a, 'm/s²'), a > 0 ? '超重' : n === 0 ? '完全失重' : a < 0 ? '失重' : '平衡') +
      p('M104 37V143H256V37M104 37H256', gray, 2, bg) +
      b(135, 133, 90, 9, pale, teal, 2) +
      o(180, 69, 10, sky, dim) +
      p('M180 79V108M162 92L180 84L198 92M165 132L180 108L195 132', dim, 4.8) +
      north(130, 98, 0.068 * n, teal) +
      north(226, 98, -0.068 * 500, rust) +
      t(80, 93, 'N', teal) +
      t(282, 93, 'mg', rust) +
      values('支持力 ' + fmt(n, 'N'), '重力 500 N')
    )
  })
  scene('P04-3', '传送带', '点划线标出共速位置。带面标记与箱子间的距离反映相对滑动。', (sec, v) => {
    const x = sec < 2 ? sec ** 2 : 4 + 4 * (sec - 2)
    const shift = sec * 17 * 4
    return (
      title('带速 4 m/s', sec < 2 ? '加速' : '与带共速') +
      b(14, 104, 332, 32, '#dce7e3', ink, 16) +
      wheel(30, 120, 13) +
      wheel(330, 120, 13) +
      rep(11, (i) => b(26 + ((i * 28 + shift) % 308), 105, 8, 4, teal, 'none', 0)) +
      dash(104, 39, 104, 143) +
      b(19 + 17 * x, 72, 34, 31, warm, rust, 4) +
      east(36 + 17 * x, 59, 9 * v, rust) +
      t(104, 155, '4 m', dim, 12) +
      values('箱子位移 ' + fmt(x, 'm'), '相对滑动 ' + fmt(sec * 4 - x, 'm'))
    )
  })
  scene('P04-4', '板与物块', '只画各自的水平力。上下两支橙箭头是相互作用力。', (force, a) => {
    return (
      title('木板 3 kg，物块 1 kg', force <= 12 ? '相对静止' : '发生相对滑动') +
      floor(24, 141, 312) +
      b(58, 107, 162, 34, pale, teal) +
      b(108, 62, 52, 44, warm, rust) +
      t(134, 90, '块', rust) +
      east(160, 84, 6 * a, rust) +
      east(134, 122, -6 * a, rust) +
      east(220, 122, 6 * force) +
      t(268, 102, '拉力 ' + fmt(force, 'N'), teal, 13) +
      t(180, 50, '摩擦力 ' + fmt(a, 'N'), rust, 13) +
      values('板加速度 ' + fmt((force - a) / 3, 'm/s²'), '块加速度 ' + fmt(a, 'm/s²'))
    )
  })
})()
;(() => {
  const {
    scene,
    fmt,
    rad,
    bg,
    ground,
    dim,
    title,
    values,
    floor,
    segment,
    east,
    north,
    ball,
    wheel,
    cart,
    spring,
    bar,
    row,
    graph,
    dash,
    ink,
    teal,
    gold,
    rust,
    gray,
    pale,
    warm,
    blue,
    sky,
    white,
    t,
    p,
    l,
    b,
    o,
    rep,
    g,
    arrow,
    ellipse,
  } = modelArt
  const { sin, cos, PI, sqrt, min, max, abs } = Math
  scene(
    'P05-1',
    '船与水流',
    '船头指向相对水的速度方向。虚线表示船对岸的航线。',
    (v, dt, u) => {
      const a = (Math.asin(v / 5) * 180) / PI,
        dx = (3 - v) * dt
      const boat = g(
        170 + dx * 0.86 * u,
        143 - 103 * u,
        p('M0 -14Q-10 -6 -7 10H7Q10 -6 0 -14Z', ink, 1.3, warm) + b(-3, -3, 6, 9, teal, 'none', 1),
        -a
      )
      return (
        title('向左偏 ' + fmt(a, '°'), '水流向右 3 m/s') +
        b(15, 29, 330, 126, pale, 'none', 4) +
        b(15, 40, 330, 103, sky, 'none', 1) +
        rep(4, (i) => east(38 + (i % 2) * 235, 71 + 41 * Math.floor(i / 2), 38, blue)) +
        l(170, 40, 170, 143, gray, 1, '2 3') +
        dash(170, 143, 170 + 0.86 * dx, 40, rust) +
        o(170, 40, 3, teal, white) +
        boat +
        values('渡河用时 ' + fmt(dt, 's'), '漂移 ' + fmt(dx, 'm'))
      )
    },
    3100
  )
  scene(
    'P05-2',
    '落点',
    '同一时刻比较平抛与自由落体。两球的竖直位移相等。',
    (h, d, u) => {
      const sec = Math.sqrt(h / 5)
      const path = (q) => [76 + d * q * 5.35, 39 + h * q * q * 5.35]
      const [x, y] = path(u)
      return (
        title('橙色 · 自由落体', '绿色 · 水平抛出') +
        floor(27, 47 + h * 5.35, 180) +
        dash(44, 39, 44, 39 + h * 5.35) +
        graph(path, 40, teal, 1.6, '3 3') +
        dash(44, y, x, y, gray) +
        ball(44, y, rust) +
        ball(x, y) +
        t(281, 64, '已过时间', dim, 13) +
        t(281, 87, fmt(sec * u, 's'), ink, 16) +
        t(281, 119, '水平位移 ' + fmt(d * u, 'm'), dim, 13) +
        values('到地面用时 ' + fmt(sec, 's'), '射程 ' + fmt(d, 'm'))
      )
    },
    2600
  )
  scene(
    'P05-3',
    '抛物线',
    '绿色实线随当前角度变化。灰色虚线是 45° 的参考轨迹。',
    (a, d, u) => {
      const vy = 10 * sin(rad(a)),
        sec = vy / 5
      const trajectory = (r) => [60 + 24 * d * r, 148 - 24 * (vy * sec * r - 5 * (sec * r) ** 2)]
      const [x, y] = trajectory(u)
      return (
        title('抛射角 ' + fmt(a, '°'), '飞行时间 ' + fmt(sec, 's')) +
        floor(30, 155, 300) +
        graph((r) => [60 + 240 * r, 148 - 240 * r * (1 - r)], 50, gray, 1.4, '4 4') +
        graph(trajectory, 50, teal) +
        ball(x, y, gold) +
        values('最高 ' + fmt((vy * vy) / 20, 'm'), '射程 ' + fmt(d, 'm'))
      )
    },
    2400
  )
  scene(
    'P06-1',
    '圆周',
    '慢放 1 s 的运动。圆点切向速度为绿色，向心加速度为橙色，箭头只示方向。',
    (n, a, u) => {
      const q = 2 * PI * n * u,
        x = 159 + 51 * cos(q),
        y = 91 - 51 * sin(q)
      return (
        title('转盘俯视', '慢放 · ' + fmt(u, 's')) +
        o(159, 91, 51, bg, gray, 1.3) +
        l(x, y, 159, 91, gray, 1) +
        o(159, 91, 3, ink) +
        (n > 0
          ? segment(x, y, x - 27 * sin(q), y - 27 * cos(q), teal) +
            segment(x, y, x - 32 * cos(q), y + 32 * sin(q), rust)
          : '') +
        ball(x, y, gold, 6) +
        values('转过 ' + fmt(n * u) + ' 转', '线速度 ' + fmt(PI * n, 'm/s'))
      )
    },
    5000
  )
  scene('P06-2', '顶点受力', '仅画小球的受力。杆力向上时为推力，向下时为拉力。', (v, f) => {
    return (
      title('顶点截面', '向下为正') +
      p('M53 140a69 69 0 0 1 138 0', gray, 1.2, 'none', '4 4') +
      l(122, 71, 122, 140, gray, 4) +
      o(122, 140, 3, ink) +
      north(107, 72, -24, rust) +
      north(137, 72, -2.4 * f, teal) +
      ball(122, 71, gold, 9) +
      t(33, 85, '重力', rust, 13) +
      t(270, 72, f < 0 ? '杆推小球' : f === 0 ? '杆力为零' : '杆拉小球', teal) +
      t(270, 99, '竖直合力向下', ink, 13) +
      values('重力 10 N', '径向合力 ' + fmt((v * v) / 0.9, 'N'))
    )
  })
  scene('P07-1', '距球心', '引力公式的距离从球心量起。绿色标半径，橙色标表面以上高度。', (x, ratio) => {
    const end = 70 + 49 * (1 + x)
    return (
      title('球心 O 到探测器', '以半径 R 为单位') +
      o(70, 94, 49, sky, blue) +
      p('M37 58l12 8 -2 14 21 8 7 23 -12 20 -11 -16 -10 -7 -5 -20 -13 -7', teal, 1.1, pale) +
      o(70, 94, 3, ink) +
      t(70, 113, 'O') +
      l(70, 94, 119, 94, teal, 2.4) +
      l(119, 94, end, 94, rust, 2.4) +
      t(95, 83, 'R', teal) +
      dash(119, 38, 119, 144) +
      b(end - 8, 86, 16, 16, warm, rust, 3) +
      b(end - 5, 69, 10, 14, blue, ink, 1) +
      b(end - 5, 105, 10, 14, blue, ink, 1) +
      values('球心距 ' + fmt(1 + x) + 'R', 'g/g₀ = ' + fmt(ratio))
    )
  })
  scene(
    'P07-2',
    '椭圆轨道',
    '近地点固定在 a₀。等时间内扫过的面积相等，靠近中心天体时运动更快。',
    (a, T, u) => {
      const rx = 15 * a,
        e = 1 - 1 / a,
        ry = rx * sqrt(1 - e ** 2),
        cx = 240 - 15 * (a - 1)
      // Newton iteration for Kepler's equation E - e sin E = M, 0 ≤ e ≤ 0.8.
      const M = 2 * PI * u
      let E = M
      for (let i = 0; i < 10; i++) E -= (E - e * sin(E) - M) / (1 - e * cos(E))
      const x = cx + rx * cos(E),
        y = 90 - ry * sin(E)
      return (
        title('一周轨道示意', '半长轴 ' + fmt(a) + 'a₀') +
        ellipse(cx, 90, rx, ry, bg, teal) +
        dash(cx - rx, 90, cx + rx, 90) +
        l(240, 90, x, y, rust, 1.4) +
        ball(240, 90, gold, 8) +
        ball(x, y, teal, 4) +
        t(240, 151, '中心天体在焦点', dim, 12) +
        values('近地点距离 a₀', '远地点距离 ' + fmt(2 * a - 1) + 'a₀')
      )
    },
    4900
  )
  scene('P08-1', '功率与力', '绿条表示牵引力，橙条表示阻力。在 20 m/s 处两者等长。', (v, f) => {
    return (
      title('恒功率行驶', '牵引功率 40 kW') +
      row(61, '牵引力', (f + 2) / 8, fmt(f + 2, 'kN')) +
      row(102, '阻力', 2 / 8, '2 kN', rust) +
      t(180, 142, v === 20 ? '牵引力刚好抵消阻力' : v < 20 ? '合力向前' : '合力向后', dim) +
      values('车速 ' + fmt(v, 'm/s'), '合力 ' + fmt(f, 'kN'))
    )
  })
  scene('P08-2', '功与面积', '从原点累加有符号面积。负功会抵消此前做的正功。', (s, E) => {
    const x = 46 + 39 * s,
      y = 83 - (6 - 2 * s) * 8
    return (
      title('合力 / N', '位移 / m') +
      p(`M46 83V35L${min(x, 163)} ${min(y, 83)}V83Z`, 'none', 0, pale) +
      (s > 3 ? p(`M163 83L${x} ${y}V83Z`, 'none', 0, warm) : '') +
      arrow(42, 83, 331, 83, ink, 1.3) +
      l(46, 28, 46, 151, ink, 1.3) +
      t(34, 39, '6', dim, 12, 'end') +
      t(34, 135, '−6', dim, 12, 'end') +
      t(154, 99, '3', dim, 12) +
      t(280, 75, '6', dim, 12) +
      l(46, 35, 319, 147, teal, 2) +
      dash(x, 83, x, y) +
      o(x, y, 5, rust, white) +
      values('合力功 ' + fmt(E - 12, 'J'), '动能 ' + fmt(E, 'J'))
    )
  })
  scene('P08-3', '能量转换', '取出发点下方 8 m 为零势能面。右边显示每千克物体的能量。', (h, v) => {
    return (
      title('沿固定斜面下滑', '机械能 80 J/kg') +
      l(25, 39, 179, 145, ink, 2.6) +
      dash(25, 145, 179, 145) +
      ball(31 + 18 * h, 33 + (18 * h * 106) / 154, gold, 7) +
      b(210, 45, 45, 92, pale, 'none', 0) +
      b(210, 45 + 11.5 * h, 45, 11.5 * (8 - h), teal, 'none', 0) +
      b(277, 45, 45, 92, warm, 'none', 0) +
      b(277, 45 + 11.5 * (8 - h), 45, 11.5 * h, rust, 'none', 0) +
      t(232, 154, '势能', teal, 13) +
      t(300, 154, '动能', rust, 13) +
      values('势能 ' + fmt(80 - 10 * h, 'J/kg'), '动能 ' + fmt(10 * h, 'J/kg'))
    )
  })
  scene('P08-4', '相对位移', '同一地面参考系下，从板的位移终点指向箱的位移终点。', (s, q) => {
    const end = 145 + 28 * s
    return (
      title('同一起点比较位移', '正方向向右') +
      dash(145, 32, 145, 128) +
      t(132, 46, '0', dim, 12) +
      east(145, 58, 168, teal) +
      east(145, 91, end - 145, rust) +
      t(224, 47, '箱子 6 m', teal, 13) +
      t(219, 84, '木板 ' + fmt(s, 'm'), rust, 13) +
      dash(end, 91, end, 139) +
      dash(313, 62, 313, 140) +
      east(end, 127, 313 - end, ink) +
      values('相对滑动 ' + fmt(6 - s, 'm'), '生热 ' + fmt(q, 'J'))
    )
  })
})()
;(() => {
  const {
    scene,
    fmt,
    rad,
    bg,
    ground,
    dim,
    title,
    values,
    floor,
    segment,
    east,
    north,
    ball,
    wheel,
    cart,
    spring,
    bar,
    row,
    graph,
    dash,
    ink,
    teal,
    gold,
    rust,
    gray,
    pale,
    warm,
    blue,
    sky,
    white,
    t,
    p,
    l,
    b,
    o,
    rep,
    g,
    arrow,
    ellipse,
  } = modelArt
  const { sin, cos, PI, sqrt, min, max, abs } = Math
  scene(
    'P14-1',
    '碰墙',
    '同一时间尺度比较碰前与碰后的速度。向左的速度取负。',
    (s, I, u) => {
      const incoming = u < 0.5,
        vx = incoming ? 6 : -s
      const x = 285 + (u - 0.5) * vx * 82
      return (
        title(incoming ? '碰前' : '碰后', '墙对球的冲量 ' + fmt(I, 'N·s')) +
        b(298, 35, 13, 107, ground, gray, 1) +
        rep(9, (i) => l(299, 45 + i * 11, 310, 34 + i * 11, gray, 1.1)) +
        dash(32, 100, 286, 100) +
        ball(x, 100, gold, 12) +
        east(x, 71, vx * 18, incoming ? teal : rust) +
        values('初动量 3 kg·m/s', '末动量 ' + fmt(-0.5 * s, 'kg·m/s'))
      )
    },
    2200
  )
  scene(
    'P14-2',
    '碰撞回放',
    '两车等质量。分离速率是乙车速度减甲车速度。绿色条表示动能，橙色表示损失。',
    (dv, loss, u) => {
      const tau = (u - 0.5) * 2
      const arrived = tau >= 0
      const v1 = arrived ? 2 - dv / 2 : 4,
        v2 = arrived ? 2 + dv / 2 : 0
      const x1 = 160 + 29 * v1 * tau,
        x2 = 200 + 29 * v2 * tau
      const condition = dv === 0 ? '粘连' : dv === 4 ? '完全弹性' : '部分动能转化'
      const left = 330 * (1 - (arrived ? loss : 0) / 8)
      return (
        title((arrived ? '碰后' : '碰前') + ' · ' + condition, '总动量 4 kg·m/s') +
        floor(14, 102, 332) +
        cart(x1, 102, '甲') +
        cart(x2, 102, '乙', true) +
        east(x1 - 8, 60, 8 * v1) +
        east(x2 - 8, 60, 8 * v2, rust) +
        b(15, 120, left, 9, teal, 'none', 2) +
        b(15 + left, 120, 330 - left, 9, rust, 'none', 2) +
        t(15, 150, '动能 ' + fmt(8 - (arrived ? loss : 0), 'J'), teal, 13, 'start') +
        t(345, 150, '损失 ' + fmt(arrived ? loss : 0, 'J'), rust, 13, 'end') +
        values('甲 ' + fmt(v1, 'm/s'), '乙 ' + fmt(v2, 'm/s'))
      )
    },
    3100
  )
  scene(
    'P14-3',
    '人船位移',
    '岸边标线不动。人和船整体的水平质心位置始终不变。',
    (mass, shift, u) => {
      const boat = shift * 30 * u,
        man = boat + 180 * u
      const cm = 120 + (90 * mass) / (mass + 50)
      const x = 120 + man
      return (
        title('相对船行走 ' + fmt(6 * u, 'm'), '岸上视角') +
        b(10, 111, 340, 41, sky, 'none', 3) +
        rep(9, (i) => l(21 + 39 * i, 138 + (i % 2) * 6, 35 + 39 * i, 138 + (i % 2) * 6, '#acd4e1', 2)) +
        dash(120, 38, 120, 150) +
        dash(300, 38, 300, 150) +
        g(
          boat,
          0,
          p('M103 102H317L297 123H123Z', teal, 1.5, pale) +
            l(120, 102, 120, 110, teal) +
            l(300, 102, 300, 110, teal)
        ) +
        o(x, 58, 8, warm, rust) +
        p('M' + x + ' 67v20m0 -12l12 4m-12 -4l-11 3m11 9l-8 14m8 -14l10 14', rust, 3.3) +
        dash(cm, 33, cm, 143, teal) +
        o(cm, 134, 4, teal, white) +
        t(cm, 41, '质心', teal, 12) +
        values('人对岸 ' + fmt(man / 30, 'm'), '船对岸 ' + fmt(boat / 30, 'm'))
      )
    },
    2700
  )
  scene('P15-1', '弹簧振子', '绿色箭头表示回复力方向。此处位移可正可负，动能和势能都非负。', (x, kinetic) => {
    const at = 182 + 10 * x
    return (
      title('平衡位置为 0', '振幅 10 cm') +
      floor(18, 115, 324) +
      b(16, 52, 9, 68, ground, gray, 1) +
      [82, 182, 282]
        .map((a, i) => dash(a, 44, a, 122) + t(a, 144, ['−10 cm', '0', '+10 cm'][i], dim, 13))
        .join('') +
      spring(25, 94, at - 20) +
      b(at - 20, 75, 40, 39, warm, rust, 4) +
      east(at, 59, -x * 6, teal) +
      values('动能 ' + fmt(kinetic, '%'), '势能 ' + fmt(100 - kinetic, '%'))
    )
  })
  scene(
    'P15-2',
    '节拍对比',
    '两摆同时从小角度位置静止释放。演示的物理时间为 2 s。',
    (L, T, u) => {
      const pendulum = (x, len, period, c) => {
        const q = 0.14 * cos((2 * PI * 2 * u) / period)
        const xx = x + len * 63 * sin(q),
          yy = 38 + len * 63 * cos(q)
        return dash(x, 38, x, 147) + l(x, 38, xx, yy, c, 2) + o(x, 38, 3, ink) + ball(xx, yy, c, 8)
      }
      return (
        title('参考摆 0.25 m', '调节摆 ' + fmt(L, 'm')) +
        floor(30, 31, 300) +
        pendulum(94, 0.25, 1, teal) +
        pendulum(264, L, T, rust) +
        t(179, 83, fmt(2 * u, 's'), dim, 13) +
        values('周期 1 s', '周期 ' + fmt(T, 's'))
      )
    },
    3900
  )
  scene(
    'P16-1',
    '波形传播',
    '橙点固定在同一横坐标，黑色空心标记随同一波峰移动。',
    (sec, y, u) => {
      const time = u * sec
      const curve = (x) => [18 + 324 * x, 90 - 41 * cos((PI * ((324 * x - 30) / 34 - 2 * time)) / 2)]
      return (
        title('沿 x 正方向传播', '横向传播 ' + fmt(time * 2, 'm')) +
        arrow(15, 90, 346, 90, gray, 1.2) +
        dash(48, 32, 48, 148) +
        graph(curve, 240, teal, 2.1) +
        ball(48, 90 - 41 * cos(PI * time), rust, 6) +
        o(48 + 68 * time, 49, 9, 'none', ink, 1.4) +
        values('t = ' + fmt(time, 's'), '质点位移 ' + fmt(3 * cos(PI * time), 'cm'))
      )
    },
    3900
  )
  scene(
    'P16-2',
    '波列平移',
    '灰色是初始波形。绿点追踪同一个波峰，终态波形每隔一整个波长重合。',
    (n, speed, u) => {
      const d = (1 + 4 * n) * u
      const wave = (offset) => (x) => [17 + 326 * x, 92 - 34 * cos((PI * ((326 * x - 7) / 12 - offset)) / 2)]
      return (
        title('λ = 4 m', '已过 ' + fmt(0.5 * u, 's')) +
        l(13, 92, 347, 92, ground, 1.2) +
        graph(wave(0), 320, gray, 1.4, '4 4') +
        graph(wave(d), 320, teal, 2) +
        o(24 + 12 * d, 58, 5.5, teal, white, 1.5) +
        values('平移 ' + fmt(d, 'm'), '波速 ' + fmt(speed, 'm/s'))
      )
    },
    3900
  )
  scene('P16-3', '叠加', '上方两条曲线是同一点的两个分振动。下方曲线是同一时间轴上的合振动。', (d, A) => {
    const r = (x) => 2 * PI * 1.5 * x
    return (
      title('同频分振动', '合振幅 ' + fmt(A) + 'A') +
      l(24, 55, 336, 55, ground, 1.2) +
      l(24, 121, 336, 121, ground, 1.2) +
      graph((x) => [24 + x * 312, 55 - 18 * sin(r(x))], 100, teal) +
      graph((x) => [24 + x * 312, 55 - 18 * sin(r(x) + d * PI)], 100, rust, 2, '4 3') +
      graph((x) => [24 + x * 312, 121 - 16 * (sin(r(x)) + sin(r(x) + d * PI))], 100, blue, 2.4) +
      values('路程差 ' + fmt(d, 'm'), A < 0.001 ? '完全抵消' : A > 1.999 ? '完全加强' : '部分叠加')
    )
  })
  scene('P17-1', '光路', '实线为光路。把 45° 入射角与上方所示临界角比较，箭头不表示光强。', (n, C) => {
    const sine = n * sin(PI / 4),
      angle = Math.asin(min(sine, 1))
    return (
      b(15, 90, 330, 65, sky, 'none', 0) +
      l(15, 90, 345, 90, blue) +
      title('空气 n ≈ 1', '临界角 ' + fmt(C, '°')) +
      dash(180, 22, 180, 155) +
      t(29, 134, '介质 n = ' + fmt(n), blue, 13, 'start') +
      arrow(125, 145, 180, 90, teal, 2.3) +
      arrow(180, 90, 235, 145, rust, 2.3) +
      p('M180 114A24 24 0 0 1 163 107', teal, 1.3) +
      (sine <= 1 ? arrow(180, 90, 180 + 83 * sin(angle), 90 - 83 * cos(angle), teal, 2.4) : '') +
      t(192, 38, '法线', gray, 12, 'start') +
      values('入射角 45°', sine > 1 ? '全反射' : '折射角 ' + fmt((angle * 180) / PI, '°'))
    )
  })
  scene('P17-2', '条纹', '明纹之间的间距随屏距增大。括弧跨过五条亮纹，恰好覆盖四个间隔。', (L, step) => {
    const gap = step * 11
    const n = Math.ceil(152 / gap)
    return (
      title('屏上条纹 · 局部', '600 nm 单色光示意') +
      b(15, 40, 330, 67, '#322822', 'none', 4) +
      rep(2 * n + 1, (i) => {
        const x = 180 + gap * (i - n)
        if (abs(x - 180) + gap * 0.25 > 162) return ''
        return (
          b(x - gap * 0.23, 41, gap * 0.46, 65, '#995432', 'none', 0) +
          b(x - gap * 0.12, 41, gap * 0.24, 65, '#ffa247', 'none', 0)
        )
      }) +
      l(180 - 2 * gap, 123, 180 + 2 * gap, 123, ink) +
      rep(5, (i) => l(180 + (i - 2) * gap, 110, 180 + (i - 2) * gap, 128, ink, 1.3)) +
      t(180, 147, fmt(4 * step, 'mm'), ink, 14) +
      values('屏距 ' + fmt(L, 'm'), '条纹间距 ' + fmt(step, 'mm'))
    )
  })
})()
