'use strict'
;(() => {
  const {
    ink,
    edge,
    gray,
    light,
    ivory,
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
    sun,
    pal,
    num,
    rep,
    p,
    l,
    o,
    g,
    f,
    crisp,
    r,
    dot,
    bulb,
    t,
    label,
    tag,
    chip,
    dash,
    arrow,
    dim,
    grid,
    axis,
    curve,
    xy,
    arc,
    ball,
    panel,
  } = islandInk
  const { spring } = inkMachines
  const { screw, face, meter, bracket, clamp, post, track, gauge, trolley, drum, pad } = benchInk
  const { strip } = inkLab
  const { abs, PI, cos, sin, round, min } = Math
  const fmt = (v, d = 2) => String(+v.toFixed(d))
  const clock = (x, y) =>
    g(
      x,
      y,
      face(0, 0, 61, 52, 'slate', '#294f5a') +
        strip(4, -5, 51, 8, 'slate') +
        rep(6, (k) => crisp(r(6 + 9 * k, -4, 4, 6, ink) + r(6 + 9 * k, -4, 4, 1, light))) +
        rep(2, (k) => panel(8 + 35 * k, 40, 10, 16, 'ochre')) +
        panel(9, 30, 43, 9, 'azure') +
        t(30, 21, '50 Hz', ivory, 13)
    )
  labPlate(0, 218, ({ n, a, L, H, X, cx, scale, time }) => {
    const x = 127 + (186 * X(18 * time)) / X(18)
    const marks = Math.floor(X(18) / 5)
    return (
      pad(6, 5, 348, 81) +
      track(12, 76, 336) +
      clock(23, 16) +
      r(9, 55, x - 20, 7, ink) +
      r(10, 56, x - 21, 5, '#fff0c2') +
      r(30, 52, 6, 14, edge) +
      r(72, 52, 6, 14, edge) +
      trolley(x, 76, '小车') +
      arrow(105, 28, 237, 28, teal) +
      label(168, 20, '释放方向', pine, 13) +
      face(11, 113, 338, 38, 'slate', ivory) +
      r(cx(L), 119, cx(n) - cx(L), 26, fog) +
      r(cx(n), 119, cx(H) - cx(n), 26, warm) +
      rep(19, (i) =>
        i <= 18 * time
          ? dot(cx(i), 132, i === n ? 3.5 : i === L || i === H ? 2.8 : 1.8, i === n ? rust : teal)
          : ''
      ) +
      [L, n, H]
        .map(
          (i, j) =>
            dash(cx(i), 111, cx(i), 127, gray, 1) + label(cx(i), 108, 'ABC'[j], j === 1 ? brick : pine, 14)
        )
        .join('') +
      gauge(23, 155, scale * 5 * marks, marks, 2) +
      t(180, 192, '每格 5 mm   ·   每个时间间隔 0.020 s', edge, 13) +
      t(180, 211, 'A 到 B、B 到 C 各有 ' + (n - L) + ' 个时间间隔', pine, 13)
    )
  })
  const hangingCoil = (x, y, h, n, tone = 'jade') => {
    const k = (h - 19) / n,
      c = pal(tone)
    return (
      p(`M${x} ${y}v7l-12 2`, ink, 2.1) +
      rep(n, (j) => {
        const top = y + 9 + j * k
        return (
          p(`M${x - 12} ${top}l24 ${k * 0.5}`, c[2], 2.4) +
          p(`M${x + 12} ${top + k * 0.5}l-24 ${k * 0.5}`, c[0], 2.2)
        )
      }) +
      p(`M${x - 12} ${y + h - 10}l12 3v7`, ink, 2.2)
    )
  }
  labPlate(1, 227, ({ m, axis, spring, y }) => {
    return (
      pad(9, 9, 342, 195) +
      post(42, 12, 196) +
      bracket(12, 204, 207) +
      bracket(33, 13, 144) +
      clamp(43, 17) +
      hangingCoil(125, 22, y - 22, 9, spring ? 'azure' : 'jade') +
      t(81, 44, spring ? '乙' : '甲', ink, 13) +
      gauge(248, 22, 140, 20, 5, true) +
      rep(5, (i) => t(266, 27 + 35 * i, String(i * 5), ink, 13)) +
      t(284, 27, 'cm', gray, 13, 'start') +
      dash(56, 106, 231, 106, teal) +
      label(80, 99, '原长', pine, 13) +
      arrow(125, y, 230, y, rust, 2.2) +
      (m ? drum(125, y + 9) + label(177, y + 21, m + ' g', brick, 13) : bulb(125, 106, 3.2, teal)) +
      (m ? dim(301, 106, 301, y, rust, 5) : '') +
      label(319, 88, 'x', brick) +
      label(259, 198, axis ? '读弹簧总长度 L' : '读伸长量 x', teal, 14)
    )
  })
  labPlate(2, 225, ({ A, B, X, Y, F, pull }) => {
    const x = 114,
      y = 101
    const u = x + X,
      v = y + Y,
      mark = x + 16 * pull
    return (
      pad(10, 8, 340, 178) +
      strip(20, 84, 14, 35) +
      screw(27, 91) +
      screw(27, 111) +
      p(`M28 101Q64 86 114 101Q75 116 28 101Z`, edge, 3) +
      p(`M28 101Q64 86 114 101Q75 116 28 101Z`, peach, 1.6) +
      label(49, 81, '橡皮条', edge, 13) +
      rep(2, (j) => {
        const [dx, dy] = j ? B : A
        return (
          dash(x + dx, y + dy, u, v, gray, 1.4) +
          arrow(x, y, x + dx, y + dy, blue, 2.5) +
          label(x + dx + 12, y + dy + (j ? 11 : -7), j ? 'F₂' : 'F₁', blue, 13)
        )
      }) +
      arrow(x, y, u, v, orange, 2.7) +
      dash(83, 127, 109, 105, gray, 1.1) +
      bulb(x, y, 4, ink) +
      label(75, 136, 'O', ink) +
      dot(u, v, 4.6, brick) +
      o(mark, y, 8, 'none', teal, 2.4) +
      meter(237, 18, 102, '单力表', pull.toFixed(1) + ' N') +
      dot(36, 204, 4, brick) +
      t(49, 209, '两力的合力', brick, 13, 'start') +
      bulb(195, 204, 5, teal) +
      t(208, 209, '单力表对应的力', teal, 13, 'start')
    )
  })
  labPlate(3, 223, ({ M, F, x, drag, time }) => {
    const u = 57 + 168 * x * time * time
    return (
      pad(8, 7, 345, 134) +
      meter(12, 10, 100, '传感器', fmt(F) + ' N', 'ochre') +
      meter(127, 10, 101, '计时器', (time * 0.6).toFixed(2) + ' s', 'azure') +
      meter(243, 10, 105, '位移', fmt(x * time * time * 100, 2) + ' cm') +
      track(12, 131, 336) +
      trolley(u, 131, fmt(M) + ' kg') +
      arrow(u + 22, 111, u + 22 + 40 * F, 111, rust, 2.4, 8) +
      label(u + 28 + 18 * F, 97, 'F', brick) +
      (drag ? arrow(u - 22, 111, u - 30, 111, blue, 2, 4) + label(u - 26, 95, 'f', blue) : '') +
      dash(u, 131, u, 164, teal, 1.6) +
      dot(u, 157, 3, teal) +
      gauge(57, 161, 168 * 1.5, 30, 5) +
      rep(4, (k) => t(57 + 84 * k, 196, fmt(k * 0.5), ink, 13)) +
      t(337, 196, 'm', gray, 13) +
      t(178, 216, drag ? '尚有 0.2 N 阻力，方向向左' : '阻力已补偿，合力等于拉力', drag ? blue : pine, 13)
    )
  })
  labPlate(4, 243, ({ a, b, X, time }) => {
    // The weight travels downward at the left. The adjacent strip is a
    // copy read in chronological order, never a second falling object.
    const y = (n) => 63 + 210 * X(n),
      Y = y(time * 18)
    return (
      pad(7, 7, 115, 220) +
      bracket(10, 11, 111) +
      post(25, 17, 218) +
      r(56, 11, 16, Y - 10, ivory) +
      l(57, 12, 57, Y, gray, 1) +
      l(71, 12, 71, Y, gray, 1) +
      g(64, 38, clock(-30, -26), 0, 0.78) +
      drum(64, Y + 7) +
      arrow(102, 79, 102, 161, rust) +
      chip(129, 9, 41, 212, '#ffedc9') +
      t(149, 33, '纸带', gray, 13) +
      l(136, 42, 161, 42, gray, 1) +
      rep(19, (j) =>
        j <= 18 * time
          ? dot(147, y(j), j === a || j === b ? 3.4 : 1.45, j === a ? rust : j === b ? teal : ink)
          : ''
      ) +
      rep(2, (k) => {
        const j = k ? b : a,
          t0 = 29 + 107 * k
        return (
          face(212, t0 - 13, 134, 94, 'slate', ivory) +
          dash(151, y(j), 199, t0 + 34, k ? teal : rust) +
          tag(192, t0 + 38, k ? 'B' : 'A', k ? pine : brick, 14, 24, k ? fog : warm) +
          rep(3, (q) => {
            const row = t0 + 13 + 24 * q
            return (
              (q === 1 ? r(219, row - 15, 120, 21, k ? fog : warm) : '') +
              t(222, row, ['前一点', '中心点', '后一点'][q], edge, 12.5, 'start') +
              t(333, row, fmt(1000 * X(j - 1 + q), 3), q === 1 ? (k ? pine : brick) : ink, 13.5, 'end')
            )
          })
        )
      }) +
      t(270, 233, '纸带读数 / mm', ink, 13)
    )
  })
  const camera = (x, y) =>
    g(
      x,
      y,
      strip(-8, -21, 18, 7) +
        panel(-19, -15, 33, 25, 'slate') +
        dot(-3, -3, 10, ink) +
        o(-3, -3, 6, ice, blue, 2) +
        dot(-3, -3, 3, teal) +
        r(-16, -12, 5, 3, sun) +
        r(14, -9, 4, 9, edge)
    )
  labPlate(5, 225, ({ vx, ms, T, X, Y, tilt, time }) => {
    const at = (t) => [47 + 136 * X(t), 44 + 136 * Y(t)]
    const chute = `M7 10Q27 ${44 - (10 * tilt) / vx} 47 44`
    return (
      face(7, 32, 343, 162, 'slate', ivory) +
      grid(47, 44, 284, 142, 13.6, 13.6, '#dfede6') +
      p(chute, ink, 6) +
      p(chute, '#8ba59e', 3) +
      arrow(42, 44, 338, 44, gray, 1.35, 7) +
      arrow(47, 40, 47, 182, gray, 1.35, 7) +
      label(332, 61, 'x', gray, 13) +
      label(32, 176, 'y', gray, 13) +
      camera(319, 23) +
      t(171, 21, '曝光间隔  ' + ms + ' ms', ink, 14) +
      rep(5, (j) => {
        if (j > 4 * time) return ''
        const [a, b] = at(j * T)
        return dash(a, 44, a, b, light, 1) + dash(47, b, a, b, light, 1)
      }) +
      curve(at, 0, 4 * T * time, teal, 2.1) +
      rep(5, (j) => (j <= 4 * time ? o(...at(j * T), 2.85, ivory, teal, 1.6) : '')) +
      ball(...at(4 * T * time), 4, 'clay') +
      t(15, 214, '小格 10 cm', edge, 13, 'start') +
      t(
        344,
        214,
        tilt ? '出口向下，竖直初速度不为零' : '出口水平，竖直初速度为零',
        tilt ? brick : pine,
        13,
        'end'
      )
    )
  })
  const turntable = (() => {
    return (
      o(102, 101, 91, ink, edge, 1.1) +
      o(102, 101, 86, '#88aaa8', light, 3) +
      o(102, 101, 80, ivory, edge, 1.7) +
      rep(3, (k) => o(102, 101, (k + 1) * 22, 'none', light, 1.1, '3 4')) +
      rep(32, (k) => {
        const a = (360 * k) / 32,
          b = k % 4 === 0
        return l(...xy(102, 101, b ? 77 : 81, a), ...xy(102, 101, 86, a), ink, b ? 1.8 : 1)
      }) +
      rep(4, (k) => screw(...xy(102, 101, 82, k * 90 + 45), 1.2))
    )
  })()
  labPlate(6, 225, ({ r: radius, m, t: angle, F, ω, mode }) => {
    const a = (angle * 180) / PI,
      dist = 2.2 * radius
    const spot = xy(102, 101, dist, a)
    return (
      turntable +
      arc(102, 101, dist, 0, 360, teal, 1.3, '3 3') +
      g(102, 101, strip(2, -4, dist + 4, 8, 'slate'), a) +
      ball(102, 101, 6, 'azure') +
      ball(...spot, round(6 + m / 48), 'ochre') +
      arrow(...spot, ...xy(102, 101, 4, a), rust, 3.1, 8) +
      meter(209, 12, 140, '向心力传感器', fmt(F, 3) + ' N', 'ochre') +
      meter(209, 73, 140, '角速度', fmt(ω, 3) + ' rad/s', 'azure') +
      t(279, 151, '半径 ' + radius + ' cm', ink) +
      t(279, 174, '球质量 ' + m + ' g', edge, 13) +
      t(104, 213, '俯视 · 箭头表示力的方向', edge, 12.5) +
      tag(278, 207, mode ? '固定线速度' : '固定角速度', pine, 13, 123, fog)
    )
  })
  const gate = (x, lit, num) =>
    g(
      x,
      0,
      strip(-8, 59, 16, 92, 'slate') +
        strip(-17, 44, 34, 21, 'slate') +
        chip(-13, 48, 26, 11, '#1b3d42') +
        r(-8, 50, 16, 7, lit ? sun : mint) +
        r(-2, 65, 4, 74, gray) +
        l(-14, 74, 14, 74, lit ? orange : rust, 2) +
        label(0, 34, '光电门 ' + num, pine, 13)
    )
  const glider = (x, y, name, tone, V) => {
    const w = abs(V) * 5
    return g(
      x,
      y,
      strip(-3, -78, 6, 51, 'slate') +
        chip(-3, -73, 6, 24, ink) +
        strip(-7, -38, 14, 9, tone) +
        panel(-20, -33, 40, 25, tone) +
        r(-23, -19, 3, 6, ink) +
        r(20, -19, 3, 6, ink) +
        chip(-12, -29, 24, 17, ivory) +
        t(0, -16, name, ink, 13) +
        strip(-19, -8, 38, 6, 'slate') +
        rep(6, (i) => r(-17 + 6 * i, -2, 3, 2, sea)) +
        (w > 0.0001 ? arrow(0, -48, Math.sign(V) * (9 + w), -48, tone === 'jade' ? teal : rust, 2.6, 7) : '')
    )
  }
  labPlate(12, 217, ({ x, y, u, w, v, m, M, kind, time }) => {
    const at = (a) => min(abs(x - a), abs(y - a)) < 3
    return (
      pad(7, 8, 346, 162) +
      gate(106, at(106), 1) +
      gate(250, at(250), 2) +
      track(10, 148, 340) +
      glider(x, 148, '甲', 'ochre', time < 0 ? v : u) +
      glider(y, 148, '乙', 'jade', time < 0 ? 0 : w) +
      tag(38, 37, time < 0 ? '碰前' : time === 0 ? '接触' : '碰后', time < 0 ? blue : brick, 13, 50, ivory) +
      arrow(297, 52, 341, 52, edge, 2) +
      t(318, 37, '正向', edge, 13) +
      tag(58, 191, '甲  ' + m + ' g', brick, 13, 90, warm) +
      tag(154, 191, '乙  ' + M + ' g', pine, 13, 89, fog) +
      t(281, 191, kind ? '粘连后同速' : '弹性碰撞', ink, 13) +
      t(180, 212, '挡光条宽 20 mm   ·   箭头表示速度方向', edge, 12.5)
    )
  })
  const bob = (x, y, tone = 'ochre') =>
    g(x, y, strip(-3, -12, 6, 9, 'slate') + ball(0, 0, 9, tone) + dot(0, 0, 1.6, ink))
  labPlate(13, 234, ({ L, n, degree, A, a, duration, delay }) => {
    const d = 148 * L,
      ox = 119,
      oy = 33,
      bx = ox + d * sin(a),
      by = oy + d * cos(a)
    return (
      pad(6, 7, 212, 215) +
      post(34, 9, 213) +
      bracket(26, 14, 153) +
      clamp(34, 18) +
      strip(113, 19, 12, 15, 'ochre') +
      dash(ox, oy, ox, 207, gray, 1.35) +
      dash(ox, oy, ox - d * sin(A), oy + d * cos(A), blue) +
      dash(ox, oy, ox + d * sin(A), oy + d * cos(A), blue) +
      arc(ox, oy, d, 90 - degree, 90 + degree, teal, 2.3) +
      g(ox, oy, strip(-3, -1, 6, 4, 'slate')) +
      l(ox, oy, bx, by, ink, 2.1) +
      ball(ox, oy, 4, 'clay') +
      bob(bx, by) +
      arrow(99, 199, 139, 199, teal, 2.5) +
      label(119, 216, '向右过中点计次', pine, 12.5) +
      strip(250, 17, 19, 10, 'ochre') +
      strip(306, 17, 19, 10, 'slate') +
      meter(227, 25, 124, '累计 ' + n + ' 个周期', duration.toFixed(2) + ' s', 'azure') +
      t(289, 95, delay ? '停表晚 0.20 s' : '理想计时', delay ? brick : gray, 13) +
      face(227, 111, 124, 109, 'slate', ivory) +
      t(289, 135, '摆角 ' + degree + '°', edge, 13) +
      t(289, 157, '线长 ' + round(100 * L - 2) + ' cm', edge, 13) +
      t(289, 179, '半径 2 cm', edge, 13) +
      l(242, 188, 336, 188, light, 1.2) +
      t(289, 208, '摆长量到球心', teal, 13)
    )
  })
})()
