'use strict'
;(() => {
  const {
    ink,
    edge,
    gray,
    light,
    line,
    ivory,
    pine,
    teal,
    blue,
    sea,
    brick,
    orange,
    rust,
    peach,
    honey,
    rep,
    p,
    l,
    g,
    f,
    crisp,
    tint,
    r,
    dot,
    t,
    label,
    tag,
    chip,
    dash,
    dim,
    grid,
    arc,
    ball,
    panel,
  } = islandInk

  const { face, meter, pad, port, wire } = benchInk
  const { strip } = inkLab
  const { PI, cos, round } = Math
  const fmt = (v, d = 2) => String(+v.toFixed(d))
  const pin = (x, y, hue) => g(x, y, port(0, 0, hue) + dot(-1, -1, 1, ivory))
  labPlate(14, 246, ({ i, glass, ok, u, shift, d }) => {
    const x = 136,
      z = x + shift,
      z0 = x + d,
      y = 77,
      v = 142,
      c = ok ? teal : rust
    const ans = (Math.atan(shift / 65) * 180) / PI
    return (
      pad(6, 6, 348, 214) +
      strip(13, y, 334, 65, 'azure') +
      r(16, y, 328, 65, '#d2eeeb') +
      f(`M18 ${y + 3}H88L50 ${v - 3}H18Z`, '#e1f4ef') +
      r(16, y, 328, 1.8, blue) +
      r(16, v - 1.8, 328, 1.8, blue) +
      dash(x, 11, x, 144, gray, 1.4) +
      dash(z0, y, z0, v + 64, gray, 1.4) +
      l(x - u * 60, y - 60, x, y, teal, 2.4) +
      l(x, y, z0, v, teal, 2.4) +
      dash(z0, v, z0 + u * 62, v + 62, teal, 2, '4 3') +
      (ok ? '' : dash(x, y, z, v, rust, 1.7, '3 3')) +
      l(z, v, z + u * 62, v + 62, c, 2.3) +
      arc(x, y, 29, 270 - i, 270, teal, 1.8) +
      (ans > 0 ? arc(x, y, 42, 90 - ans, 90, c, 1.8) : '') +
      rep(2, (j) => {
        const b = j ? 53 : 18
        return pin(x - u * b, y - b, 'jade') + pin(z + u * b, v + b, ok ? 'jade' : 'clay')
      }) +
      dot(x, y, 3, ink) +
      dot(z0, v, 3, teal) +
      t(249, 27, '入射角 ' + i + '°', pine, 14) +
      t(249, 50, '按针列作图 ' + fmt(ans, 1) + '°', c, 13) +
      t(55, 112, '玻璃砖' + '甲乙'[glass], blue, 13) +
      dim(308, y + 2, 308, v - 2, blue) +
      label(271, 114, '65 格', blue, 13) +
      tag(61, 171, ok ? '针像重合' : shift < d ? '针列右移 →' : '← 针列左移', c, 13, 94, ivory) +
      t(62, 201, '出射侧', edge, 13) +
      dash(29, 232, 64, 232, teal, 2, '4 3') +
      t(116, 236, '出射光方向', teal, 13) +
      l(191, 232, 226, 232, c, 2.2) +
      t(277, 236, '下方两针连线', c, 13)
    )
  })
  labPlate(15, 255, ({ d, L, dx, D, n, unit, c }) => {
    const z = 31 + D * unit
    const dxPx = dx * unit
    const scale = rep(331, (j) => {
      const power = cos((PI * (j + 0.5 - 16)) / dxPx) ** 2
      return `<rect x="${15 + j}" y="99" width="1" height="57" fill="${c}" opacity="${power.toFixed(3)}"/>`
    })
    const y = 36,
      e = round(d * 32),
      screen = 168 + round((L - 0.6) * 135)
    return (
      pad(8, 5, 345, 61) +
      chip(19, 14, 40, 43, '#183642') +
      strip(21, 21, 13, 30, 'slate') +
      r(34, 31, 21, 10, c) +
      f(`M50 ${y - 5}L93 ${y - e - 4}V${y + e + 4}L50 ${y + 5}Z`, c) +
      r(92, 9, 7, 53, edge) +
      rep(2, (j) => {
        const b = y + (j ? e : -e)
        return (
          r(92, b - 2, 7, 4, c) +
          tint(0.38, f(`M99 ${b - 2}L${screen} 11V61L99 ${b + 2}Z`, c)) +
          l(99, b, screen, y, gray, 1)
        )
      }) +
      strip(screen, 10, 9, 51, 'slate') +
      t(303, 27, 'd = ' + fmt(d) + ' mm', ink, 13) +
      t(303, 49, 'L = ' + fmt(L) + ' m', ink, 13) +
      face(8, 92, 344, 71, 'slate', '#122634') +
      crisp(scale) +
      strip(8, 171, 344, 49, 'ochre') +
      r(12, 174, 335, 42, '#ffe5af') +
      rep(25, (j) => {
        const x = 31 + j * unit
        return l(x, 173, x, j % 2 ? 184 : 194, edge, 1.5) + (j % 4 ? '' : t(x, 211, j, ink, 13))
      }) +
      rep(2, (j) => {
        const x = j ? z : 31,
          offset = (j ? 1 : -1) * (z - 31 < 20 ? 10 : 0)
        return (
          t(x + offset, 84, j ? n : 1, brick, 14) +
          f(`M${x - 4} 86h8l-4 9Z`, orange) +
          l(x, 94, x, 183, ink, 2.7) +
          l(x, 94, x, 183, '#ffbf49', 1.45)
        )
      }) +
      t(19, 243, '测量头分辨率 0.01 mm', gray, 13, 'start') +
      t(337, 243, '刻度单位 mm', ink, 13, 'end')
    )
  })
  // The large cells visualize the same 6 × 6 midpoint estimate as the counter.
  // In outline mode no accepted/rejected square is revealed.
  labPlate(19, 257, ({ edge: rim, dr, mark, inside, accepted, rejected, N, dilution }) => {
    const sample = (y, cell, keep) => {
      const [i, j, mask] = cell,
        c = keep ? teal : brick,
        xx = 138 + 12 * i,
        yy = 119 + 12 * j
      return (
        p(`M${xx - 6} ${yy - 6}h12v12h-12Z`, c, 2) +
        label(xx + (keep ? -15 : 15), yy + 4, keep ? '甲' : '乙', c, 12) +
        face(270, y, 62, 62, 'slate', ivory) +
        rep(36, (k) =>
          r(277 + 8 * Math.floor(k / 6), y + 7 + 8 * (k % 6), 7, 7, mask[k] ? (keep ? teal : peach) : line)
        ) +
        t(301, y + 81, keep ? '甲  记一格' : '乙  舍去', c, 12.5)
      )
    }
    const sampleDrops = () => {
      return (
        strip(296, 30, 12, 67, 'slate') +
        panel(290, 20, 24, 35, 'clay') +
        chip(300, 56, 4, 35, honey) +
        tint(0.75, f('M302 102l8 13v9l-4 4h-8l-4-4v-9Z', honey)) +
        t(302, 153, '1 mL', ink, 14) +
        t(302, 175, N + ' 滴', ink, 14) +
        t(302, 203, '1/' + dilution, brick, 14)
      )
    }
    return (
      face(15, 8, 246, 222, 'slate', '#eaf6f4') +
      p(rim(0), teal, 1.7, '#a4dbca') +
      grid(24, 17, 228, 204, 12, 12, '#8eb9b0') +
      p(rim(dr), rust, 1.9) +
      (mark
        ? sampleDrops()
        : inside.map(([i, j]) => dot(138 + 12 * i, 119 + 12 * j, 1.7, pine)).join('') +
          sample(18, accepted, 1) +
          sample(130, rejected, 0)) +
      t(
        180,
        248,
        mark ? '每格 1 cm²   ·   沿橙线试数方格' : '局部放大   ·   橙线围住半格或以上就记一格',
        edge,
        13
      )
    )
  })
  labPlate(20, 244, ({ v, T, P, time, speed }) => {
    const x = 272 - v * 5,
      hot = T > 301
    return (
      pad(7, 7, 346, 229) +
      meter(208, 14, 136, '绝对压强', fmt(P, 2) + ' kPa', 'azure') +
      meter(18, 14, 137, '气体温度', fmt(T, 1) + ' K', hot ? 'ochre' : 'jade') +
      wire('M272 119H322V67', sea, 7) +
      port(322, 67, 'azure') +
      label(314, 149, '2 mL', blue, 13) +
      strip(50, 79, 225, 81, 'slate') +
      r(54, 85, 218, 69, ivory) +
      r(x, 85, 272 - x, 69, hot ? '#ffe3c7' : '#d4efef') +
      rep(25, (i) =>
        ball(
          x + 6 + ((5 * v - 13) * ((29 * i) % 67)) / 67,
          93 + (53 * ((i * 37) % 61)) / 61,
          2.5,
          hot ? 'clay' : 'azure'
        )
      ) +
      strip(18, 111, x - 18, 17, 'slate') +
      r(26, 112, x - 36, 3, light) +
      strip(39, 73, 14, 94, 'slate') +
      strip(x - 11, 84, 11, 72, 'jade') +
      r(x - 4, 85, 4, 70, ink) +
      f(`M${x - 5} 159h10l-5 10Z`, rust) +
      rep(21, (i) => {
        const j = 272 - i * 10
        return (
          l(j, 158, j, i % 5 ? 175 : 185, ink, i % 5 ? 1.1 : 1.8) + (i % 5 ? '' : t(j, 202, i * 2, ink, 13))
        )
      }) +
      t(315, 192, 'mL', edge, 13) +
      t(
        180,
        228,
        speed ? '压缩后等待 ' + time + ' s   ·   比较压强和温度' : '缓慢压缩，气体和室温保持一致',
        pine,
        13
      )
    )
  })
})()
