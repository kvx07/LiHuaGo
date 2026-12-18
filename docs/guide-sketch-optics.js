'use strict'
;(() => {
  const {
    t,
    l,
    b,
    p,
    g,
    rep,
    o,
    ellipse,
    arrow,
    ink,
    teal,
    rust,
    sky,
    pale,
    gray,
    blue,
    warm,
    dim,
    draw,
    dash,
    guide,
    arc,
    wire,
    band,
  } = guideKit
  const border = (x, y, a = '空气', b = '玻璃') =>
    band(21, y, 318, 142 - y, sky) +
    l(21, y, 339, y, blue, 1.5) +
    dash(x, 8, x, 142) +
    guide(299, y - 17, a) +
    guide(299, y + 25, b, blue)
  draw(
    'PS131a',
    '入射线和界面夹角 30 度，折射线和法线夹角也为 30 度',
    () =>
      border(175, 75) +
      arrow(72, 15.53, 175, 75, rust, 2.25) +
      arrow(175, 75, 210, 135.62, teal, 2.25) +
      arc(175, 75, 44, 180, 210) +
      arc(175, 75, 31, 60, 90, teal) +
      t(109, 63, '30°', rust) +
      t(191, 139, '30°', teal, 13) +
      guide(200, 21, '法线', gray)
  )
  draw('PS131b', '以入射点为圆心，圆上两个交点到法线的垂距已知', () => {
    const x = 174,
      y = 75,
      r = 62,
      a = 54,
      b = 36,
      u = y - Math.sqrt(r * r - a * a),
      v = y + Math.sqrt(r * r - b * b)
    return (
      border(x, y) +
      o(x, y, r, 'none', gray) +
      arrow(x - a, u, x, y, rust, 2) +
      arrow(x, y, x + b, v, teal, 2) +
      dash(x - a, u, x, u, rust) +
      dash(x, v, x + b, v, teal) +
      o(x - a, u, 3.5, warm, rust) +
      o(x + b, v, 3.5, pale, teal) +
      guide(75, u + 5, '4.5 cm', rust) +
      guide(253, v + 6, '3.0 cm', teal) +
      guide(188, y - 6, 'O')
    )
  })
  draw(
    'PS132a',
    '光线从纤芯内部倾斜入射到折射率较低的包层界面',
    () =>
      band(16, 15, 328, 29, sky) +
      band(16, 44, 328, 67, pale) +
      band(16, 111, 328, 27, sky) +
      l(16, 44, 344, 44, blue) +
      l(16, 111, 344, 111, blue) +
      dash(205, 13, 205, 110) +
      arrow(88, 100.66, 205, 44, rust, 2.3) +
      arc(205, 44, 34, 90, 154.16) +
      t(180, 85, 'i', rust) +
      guide(67, 35, '包层 n₂', blue) +
      guide(286, 86, '纤芯 n₁', teal) +
      guide(182, 129, 'n₁∶n₂＝5∶4')
  )
  draw(
    'PS133a',
    '双缝与观察屏，第 1 条至第 6 条亮纹的间距为 12 毫米',
    () =>
      p('M95 14V44M95 51V75M95 82V110', ink, 5) +
      rep(4, (i) => l(26 + i * 15, 30, 26 + i * 15, 96, teal)) +
      rep(2, (i) => dash(95, 47.5 + i * 31, 250, 63)) +
      band(250, 11, 26, 104, '#184341') +
      rep(6, (i) => l(252, 18 + i * 18, 274, 18 + i * 18, '#ffdb89', 4)) +
      rep(2, (i) => guide(287, 23 + i * 90, i ? '6' : '1')) +
      p('M297 18H305V108H297', rust, 1.3) +
      guide(329, 58, '12', rust) +
      guide(329, 77, 'mm', rust) +
      guide(149, 29, '0.25 mm') +
      p('M109 47H117V79H109', gray, 1.4) +
      dim(95, 124, 250, '1.0 m'),
    151
  )
  draw('PS133b', '同一束单色光通过宽度不同的单缝，观察屏的距离相同', () =>
    rep(2, (i) => {
      const y = 38 + 69 * i,
        d = i ? 7 : 14
      return (
        rep(4, (j) => l(32 + j * 18, y - 20, 32 + j * 18, y + 20, teal)) +
        arrow(91, y, 136, y, teal) +
        p(`M147 ${y - 27}V${y - d}M147 ${y + d}V${y + 27}`, ink, 4) +
        t(168, y + 5, i ? 'a/2' : 'a') +
        dash(192, y, 307, y) +
        l(317, y - 25, 317, y + 25, blue, 4) +
        t(252, y - 10, 'L')
      )
    })
  )
  draw(
    'PS133c',
    '先让两偏振片透光轴垂直，再转动第一片',
    () =>
      arrow(28, 72, 83, 72, gray) +
      guide(56, 58, '自然光') +
      rep(2, (i) => {
        const x = 128 + 117 * i
        return (
          ellipse(x, 72, 25, 43, i ? sky : pale, i ? blue : teal) +
          g(
            x,
            72,
            rep(2, (j) => arrow(0, 0, 0, 27 * (2 * j - 1), i ? blue : teal)),
            i ? 90 : 0
          ) +
          guide(x, 136, i ? '固定' : '转 90°')
        )
      }) +
      arrow(163, 72, 207, 72, gray) +
      t(312, 79, '？', rust, 20)
  )
  draw(
    'PS134a',
    '一束激光经分光后沿两条光路到同一位置叠加',
    () =>
      b(18, 95, 61, 28, warm, rust) +
      guide(48, 113, '激光', rust) +
      wire('M79 109H119', rust) +
      p('M119 109V36H244V109M119 109H244V109H320', rust, 2) +
      rep(2, (i) =>
        rep(2, (j) =>
          g(119 + 125 * i, 36 + 73 * j, l(-12, i ? -12 : 12, 12, i ? 12 : -12, i === j ? ink : blue, 3))
        )
      ) +
      l(324, 77, 324, 135, ink, 3) +
      arrow(151, 36, 198, 36, rust) +
      arrow(151, 109, 198, 109, rust) +
      guide(84, 33, '反射镜') +
      guide(157, 137, '分光') +
      guide(249, 137, '叠加') +
      guide(326, 64, '屏')
  )
})()
