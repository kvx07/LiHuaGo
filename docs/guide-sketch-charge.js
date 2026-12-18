'use strict'
;(() => {
  const {
    t,
    b,
    p,
    g,
    rep,
    o,
    arrow,
    ink,
    teal,
    rust,
    sky,
    pale,
    gray,
    blue,
    white,
    warm,
    lab,
    particle,
    dim,
    draw,
    dash,
    guide,
    arc,
    frame,
    wire,
    vector,
    band,
    res,
    cap,
    plate,
  } = guideKit
  draw(
    'PB311a',
    '两个相同导体球接触后再分开，比较右球前后电量',
    () =>
      rep(3, (i) => {
        const x = i * 117 + 63,
          d = i === 1 ? 21 : 27
        return (
          rep(
            2,
            (j) =>
              o(x + (2 * j - 1) * d, 62, 21, j ? sky : warm, j ? blue : rust) +
              t(
                x + (2 * j - 1) * d,
                67,
                (i === 0 ? ['＋6', '−2'] : i === 1 ? ['甲', '乙'] : ['？', '？'])[j],
                j ? blue : rust
              )
          ) + guide(x, 111, ['初始 / nC', '接触', '再分开 / nC'][i])
        )
      }) + rep(2, (i) => arrow(114 + 117 * i, 62, 132 + 117 * i, 62, gray)),
    134
  )
  draw(
    'PB311b',
    '金属球接地时先移走正电棒，之后再断开地线',
    () =>
      b(143, 75, 18, 46, sky, blue) +
      b(121, 121, 62, 6, pale, teal, 1) +
      o(152, 64, 32, '#e7ece8', ink) +
      t(152, 69, '金属球', ink, 13) +
      b(50, 26, 24, 87, warm, rust, 9) +
      rep(4, (i) => t(62, 44 + i * 19, '＋', rust)) +
      arrow(49, 67, 12, 67, rust) +
      guide(67, 138, '① 移开棒', rust) +
      wire('M184 64H291V116') +
      p('M275 116h32m-26 6h20m-15 6h10') +
      o(224, 64, 3, white, ink) +
      o(253, 64, 3, white, ink) +
      guide(254, 42, '② 断开接地', teal)
  )
  draw('PB312a', '两组点电荷相隔距离和电量的变化', () =>
    rep(2, (i) => {
      const d = i ? 207 : 69,
        y = 36 + 70 * i
      return (
        rep(2, (j) => {
          const x = 168 + (j - 0.5) * d
          return (
            o(x, y, 5, i ? warm : pale, i ? rust : teal) + t(x, y - 12, (i ? '2' : '') + (j ? 'q₂' : 'q₁'))
          )
        }) +
        dim(168 - d / 2, y + 12, 168 + d / 2, i ? '3r' : 'r') +
        t(309, y + 3, i ? 'F′ ？' : 'F', i ? rust : teal)
      )
    })
  )
  draw(
    'PB313a',
    '负电荷仅受向东的力，标出所在点与电量',
    () =>
      particle(120, 68, '−', 18) +
      vector(139, 68, 298, 68, '6 mN', rust) +
      t(120, 112, '−2 μC', blue) +
      guide(319, 74, '东') +
      t(120, 32, 'E ＝ ？', teal),
    133
  )
  draw(
    'PB313b',
    '等量异号点电荷与几何中点 O',
    () =>
      dash(39, 60, 325, 60) +
      particle(68, 60, '+', 17) +
      particle(292, 60, '−', 17) +
      t(68, 31, '＋Q', rust) +
      t(292, 31, '−Q', blue) +
      o(180, 60, 3.5, ink) +
      t(180, 41, 'O') +
      dim(68, 93, 180, 'r') +
      dim(180, 93, 292, 'r'),
    128
  )
  draw(
    'PB314a',
    '壳内空腔没有电荷，壳外有静止点电荷',
    () =>
      o(169, 75, 62, '#d9e6df', ink) +
      o(169, 75, 44, white, ink) +
      t(169, 80, '空腔') +
      p('M129 43L93 24H54', gray, 1.3) +
      guide(59, 43, '金属壳') +
      particle(287, 75, '+', 14) +
      guide(285, 116, '静止点电荷', rust)
  )
  draw(
    'PB315a',
    '电子从电势为 2 V 的 A 点移到电势为 7 V 的 B 点',
    () =>
      particle(72, 51, '−', 13) +
      vector(95, 51, 277, 51, '电子的位移', teal) +
      o(288, 51, 4.5, white, ink) +
      rep(2, (i) => lab(72 + 216 * i, 94, ['A　2 V', 'B　7 V'][i], 97, !!i)),
    125
  )
  draw(
    'PB315b',
    '位移与向右的电场线成 60 度，垂线指向水平投影',
    () =>
      rep(4, (i) => arrow(34, 25 + i * 34, 324, 25 + i * 34, blue, 1.2)) +
      band(50, 8, 111, 26, white) +
      t(105, 25, 'E＝200 V/m', blue) +
      arrow(166, 127, 223, 28.3, rust, 2.8) +
      o(166, 127, 4, white, rust) +
      o(223, 28.3, 4, white, rust) +
      dash(223, 28.3, 223, 127) +
      p('M213 127V117H223', gray, 1.2) +
      band(101, 64, 77, 27, white) +
      t(140, 82, '0.10 m', rust) +
      arc(166, 127, 31, -60, 0) +
      t(206, 113, '60°', rust) +
      t(147, 122, 'A') +
      t(242, 44, 'B')
  )
  draw(
    'PB315c',
    '质子和 α 粒子分别经同一加速电场和同一偏转电场',
    () =>
      rep(2, (i) => {
        const x = 44 + 74 * i
        return (
          rep(2, (j) => b(x, 30 + j * 52, 6, 37, i ? sky : warm, i ? blue : rust, 0)) +
          t(x + 3, 24, i ? '−' : '+', i ? blue : rust)
        )
      }) +
      dash(47, 75, 333, 75) +
      arrow(100, 75, 151, 75, ink) +
      t(83, 56, 'U₁') +
      guide(85, 100, '从静止') +
      plate(171, 36, 143, true) +
      plate(171, 113, 143, false) +
      arrow(249, 50, 249, 95, blue) +
      t(266, 63, 'E', blue) +
      t(333, 59, 'y ？', rust) +
      guide(89, 138, '加速区')
  )
  draw(
    'PB316a',
    '电源已断开，平板的间距加倍',
    () =>
      rep(2, (i) => {
        const d = i ? 39 : 19.5,
          x = 21 + i * 193
        return (
          plate(x, 73 - d, 102, true, 4) +
          plate(x, 73 + d, 102, false, 4) +
          g(x + 116, 73, p(`M-6 ${-d}H0V${d}H-6`, gray, 1.25) + t(17, 5, i ? '2d' : 'd'))
        )
      }) + arrow(176, 73, 203, 73, ink)
  )
  draw(
    'PB316b',
    '断开电源后，电容器通过电阻放电，比较两个时刻的电压',
    () =>
      wire('M47 41H175V111H47Z') +
      cap(111, 41) +
      res(111, 111, 'R') +
      t(111, 79, '10 μF', teal) +
      t(272, 40, '6 V', rust) +
      arrow(272, 52, 272, 89, gray) +
      t(272, 113, '2 V', rust),
    136
  )
  draw(
    'PB315d',
    '正离子经过两段电势差，中间通过垂直纸面的匀强磁场偏转',
    () =>
      frame(149, 20, 100, 100, 4, 4, true) +
      arrow(35, 25, 149, 25, rust, 2.5) +
      particle(35, 25, '+', 11) +
      p('M149 25A45 45 0 0 1 149 115', rust, 2.4) +
      arrow(149, 115, 41, 115, rust, 2.5) +
      guide(86, 51, '电势降 20 V') +
      guide(86, 99, '电势升 8 V') +
      guide(285, 66, 'B 向外', blue) +
      guide(285, 89, 'ΔEₖ ＝ ？', teal),
    139
  )
})()
