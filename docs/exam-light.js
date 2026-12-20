'use strict'
;(() => {
  const {
    ink,
    edge,
    gray,
    white,
    teal,
    blue,
    sea,
    brick,
    orange,
    plum,
    rep,
    p,
    l,
    g,
    r,
    dot,
    t,
    sub,
    label,
    tag,
    dash,
    arrow,
    dim,
    path,
    xy,
    arc,
  } = islandInk

  examFigure(
    'P2022-江苏-12',
    '两束平行光射入水中，反射光和折射光垂直',
    (i) => {
      const th = (54 * Math.PI) / 180,
        c = Math.cos(th),
        s = Math.sin(th),
        A = 130,
        B = 228,
        y = 96
      const incoming = (x, k) => [x + k * s, y + k * c],
        intoWater = (x, k) => [x + k * c, y + k * s],
        reflected = (x, k) => [x + k * s, y - k * c]
      const ray = (fn, x, a, b, k, color) =>
        l(...fn(x, a), ...fn(x, b), color, 1.85) + arrow(...fn(x, k - 13), ...fn(x, k), color, 1.85, 7)
      let fig =
        r(0, 0, 360, y, '#fffdf6') +
        r(0, y, 360, 100, '#dff3f6') +
        rep(8, (j) => r(9 + j * 45, y + 9 + (j % 2) * 6, 24, 1.8, '#abdbe4')) +
        l(0, y, 360, y, sea, 1.8) +
        t(326, 87, '空气', gray) +
        t(326, 119, '水', blue)
      for (const x of [A, B]) {
        fig +=
          dash(x, y - 69, x, 184) +
          ray(incoming, x, -120, 0, -76, brick) +
          ray(reflected, x, 0, 117, 83, orange) +
          ray(intoWater, x, 0, 104, 69, blue) +
          arc(x, y, 25, 216, 270, brick) +
          label(x - 14, y - 26, 'θ', brick)
      }
      fig +=
        dim(...incoming(A, -32), ...incoming(B, -32 - (B - A) * s), ink) +
        label(104, 47, 'D', ink) +
        dim(...intoWater(A, 23 + (B - A) * c), ...intoWater(B, 23), ink) +
        label(210, 152, 'd')
      if (i === 1)
        fig +=
          g(B, y, p('M12 0V12H0', plum, 1.9), -36) +
          arc(B, y, 32, -90, -36, orange) +
          arc(B, y, 34, 54, 90, blue) +
          label(250, 62, 'θ', brick) +
          label(245, 143, 'r', blue) +
          tag(67, 147, 'θ + r = 90°', teal)
      if (i === 2)
        fig +=
          l(A, y, B, y, teal, 3.2) +
          label((A + B) / 2, y - 8, 'S', teal) +
          g(...incoming(A, -32), p('M0 -8H8V0', ink, 1.2), 36) +
          g(...intoWater(B, 23), p('M-8 0V8H0', ink, 1.2), 54) +
          t(69, 147, 'D = S cos θ', brick) +
          t(69, 172, 'd = S cos r', blue)
      return fig
    },
    [
      [
        '找到余角',
        '反射角等于入射角。反射光与折射光成直角，所以 $r=90^\\circ-\\theta$。代入折射定律得 $n=\\sin\\theta/\\sin r=\\tan\\theta$。',
      ],
      [
        '投影间距',
        '设水面上两入射点的距离为 $S$。用垂直于光线的线段量间距，$D=S\\cos\\theta$，$d=S\\cos r$，相除消去 $S$ 得 $d=D\\tan\\theta$。',
      ],
    ],
    196
  )
  examFigure(
    'P2025-广东-4',
    '光线垂直射入棱镜，在第二面折射后偏转 β',
    (i) => {
      const x = 118,
        y = 112,
        top = 18,
        a = 23,
        b = 17,
        tx = x + (y - top) * Math.tan((a * Math.PI) / 180),
        end = 176
      const prism = `M${x} ${end}V${top}L${x + (end - top) * Math.tan((a * Math.PI) / 180)} ${end}`
      let body =
        p(prism, teal, 2, '#ceeef0') +
        rep(4, (j) => l(x + 8 + j * 14, end - 3, x + 14 + j * 14, end - 9, '#76bec7', 1.5)) +
        arc(x, top, 44, 90 - a, 90, edge, 1.6) +
        label(x + 12, 79, 'α', ink) +
        arrow(14, y, 88, y, orange, 2.3) +
        l(86, y, tx, y, orange, 2.3) +
        p(`M${x} ${y - 9}h-9v9`, gray, 1.25) +
        t(55, y - 12, '入射光', brick) +
        dash(tx, y, 339, y) +
        arc(tx, y, 61, 0, b, brick, 1.6) +
        label(tx + 77, y + 16, 'β', brick) +
        arrow(tx, y, ...xy(tx, y, 183, b), orange, 2.5, 9) +
        label(308, 181, '出射光', brick)
      if (i)
        body +=
          dash(...xy(tx, y, 72, 180 - a), ...xy(tx, y, 150, -a), blue, 1.45) +
          g(tx, y, p('M0 -10H10V0', blue, 1.3), -a) +
          label(302, 55, '法线', blue) +
          arc(tx, y, 22, 157, 180, blue, 1.8) +
          label(tx - 29, y + 17, 'α', blue, 13)
      if (i === 2)
        body +=
          arc(tx, y, 108, -a, b, plum, 2) +
          label(tx + 131, 99, 'α + β', plum) +
          tag(228, 32, '玻璃 → 空气', teal)
      return body
    },
    [
      [
        '第二面法线',
        '光垂直进入第一面，没有偏转。两面的法线夹角等于两面夹角，第二面内侧的入射角正好为 $\\alpha$。',
      ],
      [
        '读折射角',
        '偏转角 $\\beta$ 从原方向量起。空气里的折射角要从法线量，等于 $\\alpha+\\beta$。因此 $n=\\sin(\\alpha+\\beta)/\\sin\\alpha$。',
      ],
    ],
    194
  )
  examFigure(
    'P2026-山东-5',
    '半圆玻璃砖中，水平入射的光线在 C 点恰好避开吸光材料',
    (i) => {
      const x = 178,
        y = 162,
        u = 46,
        R = 2 * Math.SQRT2 * u
      const at = (a, b) => [x + a * u, y - b * u],
        C = at(-2, 2),
        X = at(1, 1),
        D = at(2.8, 0.4)
      const shade = p(
        path((a) => xy(x, y, R, a), 180, 360, 100),
        edge,
        2,
        '#d4f2f2'
      )
      let plate =
        shade +
        l(23, y, 334, y, ink, 2.2) +
        p(`M${at(-Math.SQRT2, 0)}L${at(-1, 1)}H${X[0]}L${at(Math.SQRT2, 0)}Z`, ink, 1.65, '#567479') +
        rep(7, (j) => l(134 + j * 14, 148, 145 + j * 14, 128, '#839da1', 1.3)) +
        label(178, 144, '吸光区', white, 14, 'middle', '#567479') +
        dot(x, y, 3, ink) +
        label(x, 181, 'O') +
        label(x - R, 181, 'A') +
        label(x + R, 181, 'B') +
        arrow(8, C[1], 58, C[1], brick, 2.6) +
        l(55, C[1], ...C, brick, 2.6) +
        l(...C, ...D, orange, 2.25) +
        arrow(...C, ...at(0.35, 2 - 2.35 / 3), orange, 2.25) +
        label(75, 56, 'C')
      if (!i)
        return (
          plate +
          dim(24, 70, 24, 162, blue) +
          label(24, 119, '2 cm', blue, 12.5) +
          label(204, 64, '半径 2√2 cm', teal) +
          sub(178, 201, '上底 2 cm　下底 2√2 cm　高 1 cm')
        )
      plate += dash(...at(-2.8, 2.8), x, y, blue, 1.65) + dot(...X, 3.3, brick) + label(238, 107, 'P', brick)
      if (i === 1)
        return (
          plate +
          dash(...C, ...at(-2, 0)) +
          p(`M86 152h10v10`, gray, 1.25) +
          arc(...C, 33, 180, 225, plum, 1.9) +
          label(39, 53, '45°', plum) +
          label(174, 83, '半径是法线', blue) +
          tag(180, 202, 'OC = 2√2　竖直落差 2', teal)
        )
      return (
        plate +
        arc(...C, 58, 18.435, 45, plum, 2.3) +
        label(139, 111, 'r', plum) +
        dash(...C, ...at(1, 2), teal) +
        dash(...at(1, 2), ...X, teal) +
        label(156, 62, '3 cm', teal) +
        label(248, 87, '1 cm', teal, 13) +
        tag(180, 201, 'CP 的斜率大小为 1/3', teal)
      )
    },
    [
      [
        '定入射角',
        '连接 OC 作法线。C 到 AB 的距离是 2 cm，半径为 $2\\sqrt 2$ cm，所以 OC 与水平线成 45°，入射角也是 45°。',
      ],
      [
        '找临界光线',
        '光线恰好掠过梯形右上角 P。从 C 到 P 向右 3 cm、向下 1 cm。设 CP 与水平夹角为 $\\alpha$，则 $\\tan\\alpha=1/3$，$\\sin r=\\sin(45^\\circ-\\alpha)=1/\\sqrt5$，故 $n=\\sqrt{10}/2$。',
      ],
    ],
    214
  )
})()
