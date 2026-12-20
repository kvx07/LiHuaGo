'use strict'
;(() => {
  const {
    ink,
    edge,
    gray,
    light,
    ivory,
    white,
    teal,
    blue,
    brick,
    orange,
    rep,
    p,
    l,
    g,
    f,
    r,
    dot,
    t,
    sub,
    label,
    tag,
    dash,
    arrow,
    grid,
    curve,
    xy,
    arc,
    ball,
    panel,
    shelf,
    split,
  } = islandInk

  function ballGate(x, y, active) {
    return g(
      x,
      y,
      panel(15, 139, 110, 12, 'slate') +
        panel(28, 5, 7, 136, 'slate') +
        panel(22, 6, 70, 8, 'slate') +
        panel(72, 13, 23, 9, 'jade') +
        panel(23, 74, 44, 10, 'slate') +
        panel(63, 68, 8, 22, 'ochre') +
        panel(96, 68, 8, 22, 'ochre') +
        p('M49 79H9V121H41', edge, 1.8) +
        panel(14, 102, 44, 25, 'slate') +
        r(19, 107, 34, 13, '#c7e1c7') +
        t(36, 118, 'Δt', ink, 12) +
        dash(83, 22, 83, 132) +
        l(71, 78, 96, 78, orange, 2.1, '3 2') +
        panel(64, 130, 39, 9, 'jade') +
        (active
          ? arrow(75, 48, 75, 118, blue) +
            arrow(92, 118, 92, 51, brick) +
            ball(83, 122, 7, 'clay') +
            label(57, 57, 't₁', blue) +
            label(110, 57, 't₂', brick)
          : ball(83, 29, 7, 'clay') + arrow(83, 43, 83, 61, blue) + t(110, 36, '球', ink, 13))
    )
  }
  // Values come from the same length: 0.5 mm pitch, 50 divisions per turn.
  function gauge(value, guide = false) {
    const unit = 20,
      base = 30,
      edgeX = base + unit * value,
      mid = 88
    const half = Math.floor(value * 2 + 1e-8),
      divs = (value - half / 2) * 100
    let marks = l(10, mid, edgeX, mid, ink, 1.5)
    for (let i = 0; i <= half; i++) {
      const x = base + (i * unit) / 2
      marks += l(
        x,
        mid,
        x,
        mid + (i % 2 ? -19 : i % 10 ? 20 : 31),
        i === half && guide ? brick : ink,
        i === half && guide ? 2.5 : 1.5
      )
      if (!(i % 10)) marks += t(x, mid + 42, i / 2, ink, 16)
    }
    const body =
      panel(6, 39, edgeX, 99, 'slate') +
      r(10, 44, edgeX - 10, 87, '#e4ece6') +
      r(10, 50, edgeX - 10, 13, white) +
      marks +
      p(`M${edgeX} 37L${edgeX + 36} 17H326V159H${edgeX + 36}L${edgeX} 139Z`, ink, 2, '#d1e4e2') +
      r(edgeX + 36, 19, 103, 138, '#afc8c4') +
      r(edgeX + 36, 43, 103, 81, '#d6e6e3') +
      r(edgeX + 36, 55, 102, 17, '#f8fffe') +
      panel(301, 18, 27, 140, 'slate') +
      rep(15, (j) => r(304, 25 + j * 8, 20, 3, '#9bbab7'))
    const slide = rep(13, (j) => {
      const v = Math.round(divs) + 6 - j,
        y = mid + 8 * (divs - v),
        n = (v + 50) % 50
      return (
        l(edgeX, y, edgeX + (n % 5 ? 27 : 48), y, ink, n % 5 ? 1.4 : 1.9) +
        (n % 5 ? '' : t(edgeX + 68, y + 6, n, ink, 16))
      )
    })
    return (
      body +
      slide +
      (guide
        ? dash(edgeX - 31, mid, edgeX + 49, mid, brick, 2.1, '4 2') +
          arrow(edgeX - 37, 39, base + (half * unit) / 2, 65, brick) +
          t(103, 31, '7.5 mm', brick) +
          label(105, 155, '38.4 × 0.01 mm', teal)
        : '')
    )
  }
  examFigure(
    'P2022-广东-11',
    '球从同一光电门下落和反弹，用测微器测球的直径',
    (i) => {
      if (!i)
        return (
          ballGate(2, 23, false) +
          split(130, 15, 163) +
          g(132, 35, gauge(7.884), 0, 0.674) +
          label(240, 31, '螺旋测微器', teal) +
          sub(239, 165, '局部放大 · 刻度单位 mm') +
          t(65, 190, '光电门与橡胶垫', ink, 13)
        )
      if (i === 1) return g(13, 3, gauge(7.884, true)) + label(175, 191, '固定刻度 + 可动刻度', teal)
      return (
        ballGate(35, 22, true) +
        label(97, 194, '同一高度', teal) +
        t(250, 39, '下落　v₁ ≈ d/t₁', blue) +
        t(250, 76, '反弹　v₂ ≈ d/t₂', brick) +
        l(179, 103, 329, 103, light, 1.4) +
        tag(253, 132, '重力势能相同', teal) +
        t(253, 163, '取两次动能之差')
      )
    },
    [
      [
        '估读直径',
        '最后露出的是 7.5 mm。水平基线对着约 38.4 格，直径约 $7.5+38.4\\times0.01=7.884\\,\\mathrm{mm}$。估读到毫米的千分位。',
      ],
      [
        '同高作差',
        '先接通计时器。两次过门的势能相同，$\\Delta E\\approx\\frac{md^2}2(1/t_1^2-1/t_2^2)$。把门调高会增加两次过门之间的路程，空气阻力引起的损失被算进碰撞损失。',
      ],
    ],
    208
  )
  function slopedTrack(x, y) {
    return (
      p(`M${x - 90} ${y - 61}Q${x - 58} ${y} ${x - 30} ${y}H${x}`, ink, 6) +
      p(`M${x - 90} ${y - 62}Q${x - 58} ${y - 1} ${x - 30} ${y - 1}H${x}`, light, 3.2) +
      panel(x - 50, y + 3, 10, 27, 'slate') +
      shelf(x - 90, y + 29, x + 2, 9, 'slate')
    )
  }
  examFigure(
    'P2024-北京-16',
    '平抛装置和等长双摆测量碰撞前后动量',
    (i) => {
      if (i !== 2) {
        const U = 117,
          V = 85,
          F = 172
        const ends = [182, 232, 298],
          colors = [blue, gray, brick]
        return (
          slopedTrack(U, V) +
          shelf(18, F, 334, 7, 'slate') +
          ball(43, 37, 8, 'sand') +
          label(28, 39, 'S') +
          label(64, 35, 'm₁') +
          ball(U, V - 10, 8, 'azure') +
          label(116, 54, 'm₂', blue) +
          dash(U, V + 2, U, F) +
          ends
            .map(
              (x, j) =>
                curve(
                  (u) => [U + (x - U) * u, V - 10 + 97 * u * u],
                  0,
                  1,
                  colors[j],
                  1.8,
                  45,
                  j === 1 ? '4 3' : 'none'
                ) +
                dot(x, F, 3.1, colors[j]) +
                label(x, F + 24, 'MPN'[j], colors[j])
            )
            .join('') +
          label(U, F + 24, 'O') +
          (!i
            ? label(240, 36, '平抛 · 比较平均落点', teal) + sub(246, 60, 'P 是入射球单独滑落的落点')
            : tag(240, 34, '同一高度，同一时间', teal) +
              label(242, 58, '水平速度 ∝ 射程', teal) +
              label(152, 153, 'm₁', blue) +
              label(295, 147, 'm₂', brick))
        )
      }
      const Y = 25,
        L = 130,
        B = [155, Y + L],
        C = [171, Y + L]
      const mark = (x, theta, name, color, tx, ty, dashLine = false) => {
        const at = xy(x, Y, L, theta)
        return (
          l(x, Y, ...at, gray, 1.5, dashLine ? '4 4' : 'none') + ball(...at, 8, color) + label(tx, ty, name)
        )
      }
      const chord = (x, a, v, name, tx, ty, c) => l(...xy(x, Y, L, a), ...v, c, 2) + label(tx, ty, name, c)
      return (
        shelf(131, 15, 64 + 131, 7, 'slate') +
        label(135, 39, 'O') +
        label(191, 39, 'O′') +
        dash(155, Y, ...B) +
        dash(171, Y, ...C) +
        arc(155, Y, L, 90, 145, gray, 1.3, '4 4') +
        arc(171, Y, L, 56, 90, gray, 1.3, '4 4') +
        chord(155, 145, B, 'l₁', 107, 107, brick) +
        chord(155, 111, B, 'l₂', 127, 171, blue) +
        chord(171, 56, C, 'l₃', 209, 167, teal) +
        mark(155, 145, 'A', 'clay', 31, 104) +
        mark(155, 111, 'A′', 'azure', 88, 149, true) +
        mark(171, 56, 'D', 'jade', 261, 133) +
        ball(...B, 8, 'clay') +
        ball(...C, 8, 'jade') +
        label(146, 183, 'B') +
        label(180, 183, 'C') +
        arrow(110, 192, 63, 192, blue) +
        label(38, 197, '反弹', blue, 13) +
        arrow(250, 41, 319, 41, teal) +
        label(283, 31, '正方向', teal) +
        label(277, 85, '两绳等长', teal)
      )
    },
    [
      [
        '用射程代速度',
        '调平末端，用等径重球撞轻球，避免反弹。用包围落点的最小圆的圆心估计平均落点。三次飞行等时，检验 $m_1 OP=m_1 OM+m_2 ON$。',
      ],
      [
        '用弦长代速度',
        '双摆中 $h=l_i^2/(2L)$，故最低点速率为 $l_i\\sqrt{g/L}$。向右为正，轻球反弹，检验式是 $ml_1=-ml_2+Ml_3$。',
      ],
    ],
    211
  )
  examFigure(
    'P2026-北京-16',
    '在竖直背板上标记平抛轨迹，找等时点并恢复丢失的抛出点',
    (i) => {
      if (!i)
        return (
          panel(99, 18, 221, 161, 'slate') +
          r(106, 24, 207, 145, ivory) +
          grid(107, 28, 204, 132, 12, 12, '#e4e8dc') +
          slopedTrack(113, 87) +
          ball(39, 39, 8, 'slate') +
          ball(115, 77, 7, 'slate') +
          label(56, 93, '斜槽', ink, 13) +
          rep(6, (j) => dot(115 + (j + 1) * 27, 77 + 2.1 * (j + 1) ** 2, 2.8, blue)) +
          shelf(104, 159, 321, 7, 'sand') +
          ball(277, 152, 7, 'slate') +
          label(204, 46, '竖直背板', teal) +
          label(192, 195, '水平挡板', ink) +
          dash(338, 19, 338, 147) +
          f('M338 137l-7 12h14Z', ink)
        )
      if (i === 1)
        return (
          arrow(58, 36, 328, 36, ink) +
          arrow(58, 36, 58, 188, ink) +
          label(44, 28, 'O') +
          label(340, 41, 'x') +
          label(66, 197, 'y') +
          curve((t) => [58 + t * 76, 36 + t * t * 15], 0, 3.17, blue, 2.25) +
          rep(3, (j) => {
            const n = j + 1,
              x = 58 + 76 * n,
              y = 36 + 15 * n * n
            return (
              dash(x, 36, x, y) +
              dash(58, y, x, y) +
              dot(x, y, 4, brick) +
              label(37, y + 5, ['h', '4h', '9h'][j], brick) +
              label(x, 26, ['t', '2t', '3t'][j], teal)
            )
          }) +
          tag(191, 145, '先定落差 1∶4∶9', teal)
        )
      const X = 125,
        Y = 78
      return (
        arrow(23, Y, 331, Y, ink) +
        arrow(X, 17, X, 183, ink) +
        label(343, 83, 'x') +
        label(111, 187, 'y') +
        curve((t) => [49 + 76 * t, 52 + 26 * t * t], 0, 2.26, teal, 2.35) +
        dash(49, 52, X, 52) +
        dash(49, 52, 49, Y) +
        dot(X, Y, 3.5, gray) +
        label(113, 98, 'O′') +
        dot(49, 52, 4.5, brick) +
        label(53, 35, '原抛点', brick) +
        label(238, 41, 'y/x = kx + b', teal) +
        label(249, 62, 'y = kx² + bx', ink) +
        t(282, 127, '顶点处') +
        t(283, 153, '斜率为 0', brick)
      )
    },
    [
      [
        '找等时点',
        '先调竖直背板和水平槽端，每次从同处静止释放。取向下为正，从抛出点累计的竖直位移满足 $y=gt^2/2$。取 $h,4h,9h$ 后，再检查各段水平距离是否相等。',
      ],
      [
        '还原抛点',
        '从图线得到 $y=kx^2+bx$。抛出时竖直速度为 0，故要找抛物线顶点。配方得抛出点在新坐标系中为 $(-b/(2k),-b^2/(4k))$。',
      ],
    ],
    207
  )
})()
