'use strict'
;
// paper-fields.js
'use strict'
;(() => {
  // Charged bodies and vectors share a palette. Source geometry, signs and
  // derived quantities are drawn separately in each worked problem.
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
    paint,
    pal,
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
    r,
    dot,
    t,
    sub,
    bulb,
    label,
    tag,
    dash,
    arrow,
    vec,
    dim,
    brace,
    grid,
    axis,
    curve,
    xy,
    arc,
    arcArrow,
    pixels,
    tile,
    ball,
    panel,
    shelf,
    split,
    caption,
    hatch,
  } = islandInk
  const tex = String.raw,
    round = (n, d = 2) => String(+n.toFixed(d))
  const sign = (n) => (n > 0 ? '+' + round(n) : n < 0 ? '−' + round(-n) : '0')
  const degree = Math.PI / 180
  function charge(x, y, v, a = 13) {
    const shade = v > 0 ? 'clay' : v < 0 ? 'azure' : 'slate'
    return (
      ball(x, y, a, shade) +
      (!v ? '' : dot(x, y, a * 0.62, pal(shade)[1]) + polarity(x, y, v, white, a * 0.36))
    )
  }
  const polarity = (x, y, v, c = v > 0 ? brick : blue, a = 5) =>
    l(x - a, y, x + a, y, c, 2.2) + (v > 0 ? l(x, y - a, x, y + a, c, 2.2) : '')
  function pedestal(x, y, h) {
    return (
      panel(x - 6, y, 12, h, 'slate') +
      crisp(r(x - 3, y + 2, 4, h - 5, ice) + r(x - 3, y + 2, 2, h - 7, white)) +
      rep(2, (j) => panel(x - 10, y + h - 21 + 8 * j, 20, 6, 'azure')) +
      panel(x - 24, y + h - 9, 48, 10, 'slate')
    )
  }
  function metal(x, y, a, q = 0) {
    return (
      ball(x, y, a, 'slate') +
      dot(x, y, a * 0.74, '#cae1de') +
      (q ? polarity(x, y, q, q > 0 ? brick : blue, a * 0.31) : '')
    )
  }
  function rod(x, y, q, angle = 0) {
    return g(
      x,
      y,
      panel(-104, -7, 38, 14, 'sand') +
        panel(-81, -13, 81, 26, q > 0 ? 'clay' : 'azure') +
        rep(4, (j) => polarity(-68 + j * 18, 0, q, white, 4.2)),
      angle
    )
  }
  function ground(x, y) {
    return rep(3, (j) => l(x - 14 + 5 * j, y + 6 * j, x + 14 - 5 * j, y + 6 * j, ink, 2))
  }

  function electrode(x, y, width, q, colors = true, n = 0) {
    const count = n || Math.floor(width / 25)
    return (
      panel(x, y, width, 13, colors ? (q > 0 ? 'clay' : 'azure') : 'slate') +
      (q ? rep(count, (j) => polarity(x + ((j + 0.5) * width) / count, y + 6.5, q, ink, 3.5)) : '')
    )
  }
  function beamGun(x, y, c = 'azure') {
    return (
      panel(x - 39, y - 15, 25, 30, 'slate') +
      rep(3, (j) => panel(x - 18 + j * 5, y - 11, 5, 22, c)) +
      panel(x - 5, y - 8, 5, 16, 'ochre') +
      crisp(r(x - 31, y - 10, 4, 19, ink) + r(x - 27, y - 10, 4, 9, ice))
    )
  }
  const meterFace = (x, y, val, w = 85, h = 32, color = 'slate') =>
    panel(x - w / 2, y - h / 2, w, h, color) +
    r(x - w / 2 + 5, y - h / 2 + 5, w - 10, h - 10, ivory) +
    caption(x, y + 5, val, ink)

  // The wires stay underneath opaque IEC resistor and meter symbols. Branch
  // dots are explicit so that the internal/external ammeter cases stay distinct.
  const trace = (d, c = ink, w = 2.2) => p(d, c, w)
  const point = (x, y, c = ink) => dot(x, y, 3.8, c)
  const terminal = (x, y, c = ink) => o(x, y, 4, ivory, c, 2)
  function dc(x, y) {
    return (
      r(x - 14, y - 6, 28, 12, '#f5faf7') +
      l(x - 5, y - 15, x - 5, y + 15, ink, 2.5) +
      l(x + 7, y - 8, x + 7, y + 8, ink, 4) +
      l(x - 15, y, x - 5, y, ink, 2.2) +
      l(x + 7, y, x + 15, y, ink, 2.2) +
      t(x - 18, y - 7, '+', brick)
    )
  }
  function res(x, y, text, width = 57, c = ink, vertical = false) {
    const w = vertical ? 24 : width,
      h = vertical ? width : 24
    return (
      `<rect x="${x - w / 2}" y="${y - h / 2}" width="${w}" height="${h}" fill="${ivory}" stroke="${c}" stroke-width="2.2"/>` +
      (text ? label(x, y + 5, text, c, 14) : '')
    )
  }
  function gauge(x, y, name, c = ink) {
    return o(x, y, 18, ivory, c, 2.3) + caption(x, y + 5, name, c)
  }
  function dial(x, y, k = 1, frac = 1, c = 'slate') {
    const inkColor = pal(c)
    return g(
      x,
      y,
      panel(-54, -27, 108, 57, c) +
        r(-48, -22, 96, 43, ivory) +
        arc(0, 16, 33, 210, 330, ink, 1.1) +
        rep(11, (j) =>
          l(...xy(0, 16, 33, 210 + 12 * j), ...xy(0, 16, j % 5 ? 29 : 25, 210 + 12 * j), ink, 1.3)
        ) +
        arrow(0, 16, ...xy(0, 16, 31, 210 + 120 * frac), brick, 2.1, 5) +
        dot(0, 16, 3.3, inkColor[0]),
      0,
      k
    )
  }

  const transverse = (x, y, out, c = blue, a = 6) =>
    o(x, y, a, 'none', c, 1.6) +
    (out
      ? dot(x, y, a * 0.35, c)
      : l(x - a * 0.53, y - a * 0.53, x + a * 0.53, y + a * 0.53, c, 1.6) +
        l(x - a * 0.53, y + a * 0.53, x + a * 0.53, y - a * 0.53, c, 1.6))
  function magnetic(x, y, w, h, out = false, cols = 5, rows = 4) {
    return (
      r(x, y, w, h, out ? '#e4f1fb' : '#e0f2ed') +
      rep(rows, (j) =>
        rep(cols, (k) =>
          transverse(x + (w * (k + 0.5)) / cols, y + (h * (j + 0.5)) / rows, out, '#7da6a5', 5)
        )
      )
    )
  }

  const { sin, cos, tan, sqrt, PI, abs, hypot, atan2 } = Math
  const rad = (a) => a * degree
  const right = (x, y, a = 0, w = 8, c = gray) => g(x, y, p(`M${w} 0V${w}H0`, c, 1.35), a)
  function spring(x, y, u, v, n = 9, a = 7, c = ink) {
    const w = hypot(u - x, v - y),
      step = (w - 16) / n
    return g(
      x,
      y,
      p(
        `M0 0H8` + rep(n, () => `l${step * 0.25} ${a} ${step * 0.5} ${-2 * a} ${step * 0.25} ${a}`) + `H${w}`,
        c,
        1.9
      ),
      atan2(v - y, u - x) / degree
    )
  }
  const refDot = (x, y, c = gray, a = 8) => arc(x, y, a, 0, 360, c, 1.4, '3 3')
  const mark = (x, y, msg, dx = 0, dy = -10, c = ink) => point(x, y, c) + label(x + dx, y + dy, msg, c)
  const steel = (x, y, u, v, w = 10, c = 'slate') =>
    g(x, y, panel(0, -w / 2, hypot(u - x, v - y), w, c), atan2(v - y, u - x) / degree)
  const indicator = (x, y, w, h, txt, c = ink, bg = white) =>
    r(x, y, w, h, bg) + caption(x + w / 2, y + h / 2 + 5, txt, c)
  function fractionBar(x, y, w, top, bottom, c = ink) {
    return caption(x, y - 7, top, c) + l(x - w / 2, y, x + w / 2, y, c, 1.4) + caption(x, y + 18, bottom, c)
  }
  const stripe = (s, y = 190, c = pine, w = 306, bg = fog) => tag(180, y, s, c, 14, w, bg)
  const ampere = (x, y, u, v, w = 1) =>
    g(
      x,
      y,
      panel(0, -6 * w, hypot(u - x, v - y), 12 * w, 'sand') +
        r(4, -2.5 * w, hypot(u - x, v - y) - 8, 1.7 * w, peach),
      atan2(v - y, u - x) / degree
    )

  // Vector superposition in an orthonormal plane. Coordinates increase down
  // on screen, so the Coulomb displacement is taken in that same basis.
  function fieldAt(x, y, sources) {
    let fx = 0,
      fy = 0,
      phi = 0
    for (const [u, v, q] of sources) {
      const r = hypot(x - u, y - v)
      fx += (q * (x - u)) / r ** 3
      fy += (q * (y - v)) / r ** 3
      phi += q / r
    }
    return [fx, fy, phi]
  }
  function fieldArrow(x, y, sources, k, c = teal) {
    const [a, b] = fieldAt(x, y, sources)
    return arrow(x, y, x + k * a, y + k * b, c, 2.6)
  }
  const edgePath = (pts, c = ink, w = 1.6, fill = 'none', close = true, d = 'none') =>
    p('M' + pts.map((a) => a.join(' ')).join('L') + (close ? 'Z' : ''), c, w, fill, d)
  function copperLoop(x, y, a, b) {
    const shape = (t) => [x + a * cos(t), y + b * sin(t)]
    return (
      curve(shape, 0, 2 * PI, ink, 10, 96) +
      curve(shape, 0, 2 * PI, pal('sand')[2], 7, 96) +
      curve((t) => [shape(t)[0], shape(t)[1] - 2], 0, 2 * PI, peach, 2, 96) +
      curve((t) => [shape(t)[0], shape(t)[1] - 2], 3.7, 4, white, 2.5, 15)
    )
  }

  {
    // Equal conductors, static induction and equilibrium
    examFigure(
      'P2023-上海-6',
      'X、Y、Z 三球的起始电荷与接触次序',
      (i) => {
        const qs = [
          [4, 0, -10],
          [2, 2, -10],
          [2, -4, -4],
        ][i]
        const xs = [71, [180, 127, 233][i], 289]
        let art = caption(180, 24, ['相同导体球', 'Y 接触 X', 'Y 离开 X，再接触 Z'][i])
        if (i) {
          art +=
            arrow(i === 1 ? 216 : 144, 89, i === 1 ? 164 : 196, 89, teal, 2.2, 8, '4 3') +
            dim(xs[i - 1] - 23, 137, xs[i] + 23, 137, teal) +
            point((xs[i - 1] + xs[i]) / 2, 137, teal)
        } else {
          art +=
            arrow(151, 72, 107, 72, rust) +
            t(129, 58, '先', brick) +
            arrow(209, 72, 253, 72, teal) +
            t(231, 58, '后', teal)
        }
        return (
          art +
          xs
            .map(
              (x, j) =>
                metal(x, 89, 28, qs[j]) +
                caption(x, 52, 'XYZ'[j], j === 1 ? teal : ink) +
                label(x, 131, sign(qs[j]), qs[j] > 0 ? brick : qs[j] < 0 ? blue : gray, 16)
            )
            .join('') +
          tag(
            180,
            169,
            ['电荷量单位  μC', 'X、Y 共 +4 μC', 'Y、Z 共 −8 μC'][i],
            i ? pine : gray,
            14,
            190,
            i ? fog : white
          )
        )
      },
      [
        [
          '第一次接触',
          tex`先只看 $X$、$Y$。两球大小相同，接触后再分开，原来的 $+4\,\mu\mathrm C$ 平分，各带 $+2\,\mu\mathrm C$。`,
        ],
        [
          '换接触对象',
          tex`$X$ 的电荷量保持不变。把 $Y$ 的 $+2$ 和 $Z$ 的 $-10$ 相加再平分，得到 $Q_Y=-4\,\mu\mathrm C$。三球总量仍为 $-6\,\mu\mathrm C$。`,
        ],
      ],
      186
    )

    examFigure(
      'P2024-湖北-8',
      '系统边界与静止释放的带电粒子',
      (i) => {
        const box = (x, y, w, h) => p(`M${x} ${y}h${w}v${h}h-${w}Z`, gray, 1.8, 'none', '5 4')
        const body = (x, y, q) => charge(x, y, q, 13)
        if (!i)
          return (
            split(167, 15, 151) +
            caption(84, 25, '系统边界') +
            box(17, 39, 134, 94) +
            body(51, 71, 1) +
            body(108, 70, -1) +
            body(78, 109, -1) +
            t(84, 159, '无电荷进出', teal) +
            caption(263, 25, '静止释放') +
            rep(3, (j) => arrow(187, 56 + j * 35, 341, 56 + j * 35, sea, 1.8, 7)) +
            metal(247, 91, 17) +
            label(247, 96, 'q') +
            t(325, 46, 'E', blue) +
            t(263, 158, '初速度为 0', gray)
          )
        if (i === 1)
          return (
            caption(180, 25, '把电荷移到系统内另一处') +
            box(13, 40, 137, 104) +
            box(210, 40, 137, 104) +
            arrow(157, 91, 202, 91, teal, 2.4, 9) +
            [13, 210]
              .map(
                (x, j) =>
                  body(x + 29, 66, 1) +
                  body(x + 106, 115, -1) +
                  (j ? body(x + 34, 110, -1) : body(x + 97, 66, -1)) +
                  caption(x + 68, 170, '+q − q − q', j ? pine : ink)
              )
              .join('') +
            tag(180, 200, '代数和相同', teal, 14, 132, fog)
          )
        let art =
          caption(180, 23, '同一匀强电场中分别释放') +
          rep(2, (j) => {
            const d = 1 - 2 * j,
              y = 67 + 67 * j
            return (
              rep(2, (k) => arrow(53, y - 22 + 44 * k, 320, y - 22 + 44 * k, light, 1.8, 7)) +
              t(335, y - 17, 'E', blue) +
              arc(181, y, 14, 0, 360, light, 1.4, '3 3') +
              dash(181, y, 181 + d * 68, y, gray) +
              body(181 + d * 68, y, d) +
              vec(181 + d * 83, y, 181 + d * 132, y, 'F', 181 + d * 110, y - 8, brick) +
              t(181 - d * 73, y + 5, j ? '负电荷' : '正电荷', j ? blue : brick)
            )
          })
        return art + tag(180, 194, '动能增加，电势能减少', pine, 14, 213, fog)
      },
      [
        [
          '看系统边界',
          tex`图中取三个电荷作例子。内部转移会改变分布，只要没有电荷穿过边界，带符号相加的总电荷量就保持不变。`,
        ],
        [
          '看起动方向',
          tex`电场指向电势降低的一侧。正、负电荷受力方向相反，从静止开始运动时，电场力都做正功。仅有电场力做功，$\Delta E_{\mathrm p}=-\Delta E_{\mathrm k}<0$。`,
        ],
      ],
      214
    )

    function scope(x, y, single = false) {
      const foil = (a, dy = 0) => g(0, 81, panel(-2.6, dy, 5.2, 42 - dy, 'ochre'), a)
      return g(
        x,
        y,
        panel(-6, 165, 12, 30, 'slate') +
          panel(-35, 191, 70, 10, 'slate') +
          o(0, 113, 58, ice, ink, 2.1) +
          o(0, 113, 54, 'none', gray, 5) +
          o(0, 113, 50, ivory, edge, 1) +
          arc(0, 113, 47, 154, 221, ice, 3) +
          panel(-5, 10, 10, 73, 'slate') +
          rep(2, (j) => panel(-12, 46 + 6 * j, 24, 7, 'azure')) +
          metal(0, 14, 14) +
          (single ? foil(-34, -24) : foil(34) + foil(-34)) +
          ball(0, 81, 6, 'slate')
      )
    }
    examFigure(
      'P2025-广西-4',
      '玻璃棒移走后验电器旁的四个测点',
      (i) => {
        const x = 104
        let art =
          scope(x, 9) +
          [
            ['a', 29, 6, 13, 6],
            ['b', 0, 59, -19, -2],
            ['c', 0, 81, 18, 7],
            ['d', 27, 122, 8, 16],
          ]
            .map(([s, dx, y, u, v], j) => {
              const c = i === 1 && (j === 1 || j === 2) ? blue : i === 2 && j === 3 ? brick : ink
              return o(x + dx, y + 9, 3.7, c, white, 1.4) + label(x + dx + u, y + v + 9, s, c, 16)
            })
            .join('')
        if (!i)
          return (
            art +
            caption(258, 42, '验电器已稳定') +
            t(257, 79, '玻璃棒已移走', gray) +
            dash(145, 100, 196, 100, light) +
            t(257, 106, '两片箔张开', gray) +
            tag(255, 157, '比较 a、b、c、d', teal, 14, 154, fog)
          )
        if (i === 1)
          return (
            art +
            dash(112, 68, 186, 54, blue) +
            dash(134, 100, 186, 118, blue) +
            label(252, 59, 'b 在金属外壳内', blue) +
            label(252, 123, 'c 在金属杆内', blue) +
            tag(255, 171, '金属内部  E = 0', pine, 14, 155, fog)
          )
        return (
          art +
          dash(155, 27, 194, 43, gray) +
          dash(145, 131, 197, 145, brick) +
          g(
            241,
            73,
            arc(0, 0, 37, 198, 344, ink, 3) + rep(4, (j) => dot(...xy(0, 0, 37, 215 + 38 * j), 3, rust))
          ) +
          label(302, 32, '球面', gray) +
          p('M214 112L271 164L224 102', ink, 2.2, peach) +
          rep(5, (j) => dot(253 + j * 4, 147 + 3.7 * j, 2.3, rust)) +
          label(295, 123, '箔尖', brick) +
          label(255, 194, 'd 靠近尖端', brick)
        )
      },
      [
        [
          '先排除内部',
          tex`自由电子已经重新分布到静电平衡，金属材料内部的合场强为零。按图，$b$、$c$ 都在金属内部。`,
        ],
        [
          '再比外部',
          tex`比较 $a$ 所在的球外与 $d$ 所在的箔尖附近。尖锐处表面电荷更密集，$d$ 又紧靠尖端，四点中此处场强最大。橙点示意电荷疏密。`,
        ],
      ],
      222
    )

    examFigure(
      'P2025-河北-8',
      '第三球接触两只等量同号金属球的次序',
      (i) => {
        if (!i)
          return (
            pedestal(51, 116, 72) +
            pedestal(309, 116, 72) +
            curve((u) => [51 + u * 258, 99 - 63 * 4 * u * (1 - u)], 0, 1, gray, 1.4, 50, '4 4') +
            arrow(128, 46, 100, 60, teal) +
            arrow(240, 50, 264, 62, teal) +
            metal(51, 99, 17) +
            metal(309, 99, 17) +
            metal(180, 36, 17) +
            label(51, 104, 'q') +
            label(309, 104, 'q') +
            label(180, 41, 'Q') +
            caption(25, 74, 'A') +
            caption(335, 74, 'B') +
            caption(150, 27, 'C') +
            label(89, 41, '先', teal) +
            label(270, 41, '后', teal) +
            brace(51, 139, 309, '球心间距不变', gray, -9) +
            tag(180, 191, '移走 C 后作用力大小仍为 F', pine, 14, 221, fog)
          )
        if (i === 1)
          return (
            caption(92, 25, 'C 与 A 平分') +
            caption(269, 25, 'C 再与 B 平分') +
            rep(2, (j) => {
              const x = 91 + 177 * j
              return (
                metal(x - 24, 76, 24) +
                metal(x + 24, 76, 24) +
                label(x - 24, 81, j ? 'C' : 'A') +
                label(x + 24, 81, j ? 'B' : 'C') +
                dim(x - 46, 112, x + 46, 112, gray) +
                label(x, 137, j ? '(Q + 3q) / 4' : '(Q + q) / 2', j ? blue : teal, 15)
              )
            }) +
            arrow(148, 76, 211, 76, teal, 2, 8, '4 3') +
            label(180, 61, 'C', teal) +
            tag(180, 183, '比较两次的电荷乘积绝对值', pine, 14, 224, fog)
          )
        const X = (x) => 220 + x * 37,
          Y = (y) => 103 - y * 7.2
        return (
          arrow(9, Y(0), 297, Y(0), ink, 1.55, 6) +
          arrow(X(0), 179, X(0), 12, ink, 1.55, 6) +
          t(323, 108, 'Q / q') +
          t(235, 22, 'y') +
          [8, -8]
            .map(
              (y) =>
                dash(10, Y(y), 299, Y(y), y > 0 ? teal : blue, 1.8, '7 4') +
                t(325, Y(y) + 5, sign(y), y > 0 ? teal : blue)
            )
            .join('') +
          curve((x) => [X(x), Y((x + 1) * (x + 3))], -5.5, 1.5, brick, 2.6) +
          [-5, 1]
            .map(
              (x) =>
                dash(X(x), Y(8), X(x), Y(0), teal) +
                point(X(x), Y(8), teal) +
                label(X(x), 123, String(x).replace('-', '−'), teal)
            )
            .join('') +
          point(X(-2), Y(-1), brick) +
          label(X(-2), 134, '最低 −1', brick) +
          tag(180, 192, 'x = Q / q，y = (x + 1)(x + 3)', ink, 14, 237, white)
        )
      },
      [
        [
          '逐次平分',
          tex`第一次 $A$ 留下 $(Q+q)/2$，$C$ 带着同样多的电荷去接触 $B$。第二次把它和 $q$ 相加再平分，$B$ 留下 $(Q+3q)/4$。`,
        ],
        [
          '画出两个分支',
          tex`球距不变，令 $x=Q/q$，库仑力等大要求 $|(x+1)(x+3)|=8$。曲线最低为 $-1$，只与 $y=8$ 相交，$x=-5$ 或 $1$，故绝对值为 $5$ 或 $1$。`,
        ],
      ],
      211
    )

    examFigure(
      'P2025-海南-2',
      '正电球靠近验电器的小球 a，观察金属箔 b',
      (i) => {
        const x = 242
        let art =
          scope(x, 14, true) +
          label(x + 29, 31, 'a', ink, 16) +
          label(x + 37, 132, 'b', ink, 16) +
          panel(21, 23, 102, 11, 'sand') +
          panel(19, 19, 38, 19, 'slate') +
          charge(132, 28, 22, 21) +
          (i === 0 ? dim(156, 29, 225, 29, gray) + label(191, 52, '有间隙', gray) : '')
        if (!i)
          return art + caption(87, 90, '正电球靠近') + t(87, 121, '验电器原来') + t(87, 145, '不带电', gray)
        if (i === 1)
          return (
            art +
            charge(x, 64, -1, 8) +
            charge(x, 96, -1, 8) +
            charge(x + 16, 118, -1, 8) +
            arrow(x - 23, 95, x - 23, 42, blue, 2.8) +
            label(181, 78, '电子', blue) +
            label(88, 115, '负电荷向上移动', blue) +
            caption(87, 155, '没有发生接触')
          )
        return (
          art +
          polarity(x - 6, 28, -1, blue, 4) +
          polarity(x + 4, 28, -1, blue, 4) +
          polarity(x + 11, 111, 1, brick, 5) +
          polarity(x + 20, 125, 1, brick, 5) +
          dash(148, 86, 221, 31, blue) +
          dash(150, 136, 244, 121, brick) +
          caption(84, 90, 'a 端电子富余', blue) +
          caption(82, 141, 'b 缺少电子', brick) +
          tag(98, 191, '总电荷量仍为 0', pine, 14, 159, fog)
        )
      },
      [
        [
          '追踪自由电子',
          tex`正电球靠近但未接触。它吸引验电器内的自由电子，使电子从下端向上端 $a$ 重新分布。箭头表示电子移动方向。`,
        ],
        [
          '查两端与整体',
          tex`上端 $a$ 得到额外电子带负电，金属箔 $b$ 失去一部分电子带正电。这些电子仍留在验电器内，验电器整体电中性。`,
        ],
      ],
      224
    )

    // A stepped fingertip outline, common to the close-up of the door handle
    // and the surface-electrode diagram. Its leading edge lies at the origin.
    function finger(x, y, k = 1, a = 0) {
      return g(
        x,
        y,
        tile(
          0,
          -9,
          [
            '..........000000000000000000000000000000000000',
            '......0000555555555555555555555555555555555555',
            '....005544444433333333333333333333333333333333',
            '...0544444444433333333332333333333333333333333',
            '..05444444444423333333333233333333333333333333',
            '.054444444444233333333333323333333333333333333',
            '.044444444442333333333333333333333333333333333',
            '0432222222223333333333333333333333333333333333',
            '0433333333333333333333333333333333333333333333',
            '0433333333333333333333333333333333333333333333',
            '0233333333333333333333333333333333333333333333',
            '0233333333333333333333333333333333333333333333',
            '.023333333333333333333333333333333333333333333',
            '.022333333333333333333333333333322233333333333',
            '..02223333333333333333333333332233333333333333',
            '...0122223333333333333333333323333333333222222',
            '.....01222222222223333333222222222222222111111',
            '.......011111111112222222111111111111111000000',
            '...........00000000000000000000000000000......',
          ],
          ['#673f36', '#9a4c35', '#d47b54', '#ffc28b', '#ffe0bd', '#fff1dc'],
          1
        ),
        a,
        k
      )
    }

    examFigure(
      'P2026-广西-4',
      '正电手指与门把手之间同一条场线上的 P、Q',
      (i) => {
        const x = i === 2 ? 104 : 243
        let art =
          panel(15, 15, 39, 158, 'sand') +
          panel(29, 46, 25, 92, 'slate') +
          panel(42, 82, 43, 20, 'slate') +
          metal(77, 92, 27) +
          finger(x, 92, 2.2) +
          (i === 2
            ? g(
                204,
                92,
                crisp(
                  r(0, -19.8, 140, 2.2, '#673f36') +
                    r(0, -17.6, 140, 2.2, '#fff1dc') +
                    r(0, -15.4, 140, 28.6, '#ffc28b') +
                    r(0, 13.2, 140, 2.2, '#d47b54') +
                    r(0, 15.4, 140, 2.2, '#9a4c35') +
                    r(0, 17.6, 140, 2.2, '#673f36')
                )
              )
            : '') +
          rep(i === 2 ? 1 : 3, (j) => polarity(x + 19 + j * 26, 95, 1, brick, 4.5))
        if (i === 2)
          return (
            art +
            polarity(92, 89, -1, blue, 4) +
            label(224, 28, '刚接触') +
            vec(79, 57, 162, 57, '电子', 120, 43, blue) +
            vec(166, 130, 78, 130, '电流', 124, 154, brick) +
            t(267, 153, '电子移向手指', blue)
          )
        art +=
          dash(105, 92, 243, 92, gray) +
          point(128, 92) +
          point(209, 92) +
          label(128, 79, 'P') +
          label(209, 79, 'Q') +
          t(87, 159, '金属', gray) +
          t(292, 159, '手指带正电', brick)
        if (!i) return art + caption(192, 29, '手指尚未接触门把手') + t(169, 120, '同一条电场线', gray)
        return (
          art +
          rep(3, (j) => polarity(...xy(77, 92, 17, -48 + 48 * j), -1, blue, 3.8)) +
          vec(200, 92, 138, 92, 'E', 170, 79, teal) +
          label(171, 125, '沿场线电势降低', teal) +
          tag(193, 33, '金属近端感应出负电荷', blue, 14, 203, ice)
        )
      },
      [
        [
          '手指靠近',
          tex`人体带正电，门把手近端聚集电子。场线由手指一侧的 $Q$ 指向把手一侧的 $P$，沿场线电势降低，故 $\varphi_Q>\varphi_P$。`,
        ],
        [
          '刚接触',
          tex`电子带负电，电场力方向与场强方向相反。手指接触把手的瞬间，电子由金属流向人体，常规电流方向相反。`,
        ],
      ],
      184
    )

    examFigure(
      'P2026-浙江（1月）-4',
      '触屏电容器的极板、手指与四周电场线',
      (i) => {
        const A = [98, 113],
          B = [170, 166]
        const c = i === 1 ? rust : gray
        if (i === 2)
          return (
            caption(180, 26, '放大同一金属极板') +
            panel(40, 66, 280, 83, 'slate') +
            r(50, 75, 261, 63, '#dbedec') +
            p('M89 66V111H258V149', teal, 2.8, 'none', '5 4') +
            point(89, 66, teal) +
            point(258, 149, teal) +
            label(89, 53, 'C', teal, 15) +
            label(258, 171, 'D', teal, 15) +
            label(185, 99, '内部场强为零', teal) +
            tag(133, 183, 'C、D 电势相等', pine, 14, 164, fog)
          )
        let art =
          finger(146, 65, 3.2, -9) +
          panel(47, 184, 257, 10, 'slate') +
          panel(137, 123, 78, 10, i ? 'clay' : 'slate') +
          p('M61 184C6 121 46 65 146 65', gray, 1.7) +
          arrow(130, 65.6, 145, 65, gray, 1.7, 7) +
          p('M94 184C94 155 68 143 98 113C120 91 153 95 153 123', gray, 1.7) +
          arrow(152, 111, 153, 123, gray, 1.6, 7) +
          p('M122 184C122 155 96 128 137 128', gray, 1.7) +
          arrow(126, 129, 137, 128, gray, 1.6, 7) +
          rep(4, (j) => arrow(153 + 17 * j, 184, 153 + 17 * j, 133, gray, 1.7, 7)) +
          p('M229 184C229 155 254 128 215 128', gray, 1.7) +
          arrow(225, 129, 215, 128, gray, 1.7, 7) +
          p('M258 184C258 140 278 133 253 78', gray, 1.7) +
          arrow(258, 90, 253, 78, gray, 1.6, 7) +
          p('M290 184C290 166 311 137 295 98L284 73', gray, 1.7) +
          arrow(293, 94, 284, 73, gray, 1.6, 7) +
          point(...A) +
          label(78, 111, 'A') +
          point(...B) +
          label(182, 170, 'B') +
          point(146, 123, c) +
          label(131, 114, 'C', c) +
          point(201, 133, c) +
          label(219, 151, 'D', c) +
          point(295, 98) +
          label(315, 107, 'E') +
          label(300, 81, 'a') +
          label(319, 191, 'b')
        if (i)
          return (
            art +
            tag(71, 31, '同一块金属', brick, 14, 115, warm) +
            dash(97, 42, 169, 121, rust) +
            l(146, 123, 201, 133, rust, 2.4) +
            o(146, 123, 4.5, rust, white, 1.2) +
            o(201, 133, 4.5, rust, white, 1.2)
          )
        return art
      },
      [
        [
          '沿极板找点',
          tex`先把手指、上极板、下极板分开。$A$、$B$ 在场中，$C$、$D$ 分居上极板的两个表面。橙线把后两点在金属内连起来。`,
        ],
        [
          '在金属内连线',
          tex`静电平衡时导体内部场强处处为零。沿金属内部从 $C$ 到 $D$ 电场力不做功，两表面电势相等。外部场线疏密反映的是当地场强大小。`,
        ],
      ],
      205
    )
  }

  {
    // Coulomb interactions and equilibrium
    examFigure(
      'P2022-湖北-4',
      '两水平金属板与一个静止油滴',
      (i) => {
        if (i < 2)
          return (
            electrode(31, 21, 125, 1) +
            electrode(163, 21, 125, 1) +
            electrode(31, 157, 257, -1) +
            rep(6, (j) => arrow(52 + j * 43, 43, 52 + j * 43, 148, light, 1.6, 7)) +
            terminal(322, 27) +
            l(288, 27, 318, 27, ink, 1.7) +
            terminal(322, 163) +
            l(288, 163, 318, 163, ink, 1.7) +
            dim(322, 41, 322, 149, gray) +
            label(322, 100, 'U', blue) +
            ball(159.5, 96, 12, 'ochre') +
            (i
              ? vec(159.5, 96, 159.5, 42, '电场力', 197, 62, teal) +
                vec(159.5, 96, 159.5, 150, '重力', 187, 139, brick) +
                dim(16, 34, 16, 157) +
                label(16, 101, 'd', gray) +
                stripe('电场力大小 = 重力', 199)
              : label(201, 99, 'q，r') +
                label(118, 78, '静止', teal) +
                stripe('调节电压  U → 2U', 199, blue, 243, ice))
          )
        return (
          split(159, 18, 155) +
          caption(75, 27, '原油滴') +
          caption(255, 27, '候选油滴') +
          ball(75, 82, 19, 'ochre') +
          ball(255, 82, 38, 'ochre') +
          dim(75, 82, 94, 82) +
          label(86, 72, 'r') +
          dim(255, 82, 293, 82) +
          label(276, 72, '2r') +
          caption(75, 144, '重力 G') +
          caption(255, 144, '重力 8G') +
          capRatio() +
          stripe('电压 × 电荷量  →  原来的 8 倍', 199)
        )
        function capRatio() {
          return rep(8, (j) => r(195 + j * 15, 154, 13, 10, j % 2 ? teal : mint)) + r(68, 154, 13, 10, teal)
        }
      },
      [
        [
          '写悬浮条件',
          tex`场强 $E=U/d$，方向向下。油滴所受电场力向上，故带负电。取电荷量大小得 $|q|U/d=\rho g\cdot4\pi r^3/3$。`,
        ],
        [
          '按倍数比',
          tex`半径变成 $2r$ 时，体积和重力都变为原来的 $8$ 倍。电压已翻倍，板距不变，电荷量还需变为 $8/2=4$ 倍。`,
        ],
      ],
      215
    )

    examFigure(
      'P2022-辽宁-10',
      '斜面上的三球与压缩弹簧，a 点的球即将移走',
      (i) => {
        const R = 125,
          ax = 238,
          ay = 150,
          bx = ax - (R * sqrt(3)) / 2,
          by = ay - R / 2,
          cy = ay - R
        const tx = i === 2 ? ax : i === 3 ? (ax + bx) / 2 : bx,
          ty = i === 2 ? ay : i === 3 ? (ay + by) / 2 : by
        let art =
          steel(20, by - (bx - 20) / sqrt(3) + 21, 313, ay + 75 / sqrt(3) + 21, 10, 'sand') +
          dash(74, 214, 319, 214, gray) +
          arc(313, 214, 40, 180, 210, gray) +
          label(242, 203, '30°', gray) +
          tint(i === 1 ? 0.2 : 1, spring(40, by - (bx - 40) / sqrt(3), tx, ty, i >= 2 ? 11 : 8, 7)) +
          g(40, by - (bx - 40) / sqrt(3), panel(-7, -15, 9, 34, 'slate'), 30) +
          dash(ax, cy, ax, ay, gray) +
          dash(bx, by, ax, cy, gray) +
          charge(ax, cy, -1) +
          label(ax + 29, cy + 5, '−Q', blue) +
          (i < 2
            ? charge(ax, ay, 1) + label(ax + 29, ay + 5, '6Q', brick)
            : refDot(bx, by, gray, 13) + refDot(ax, ay, gray, 13)) +
          label(bx - 20, by + 28, 'b') +
          label(ax - 13, ay + 33, 'a') +
          (i ? charge(tx, ty, 1) : ball(tx, ty, 13, 'jade'))
        if (!i)
          return (
            art +
            dim(312, cy, 312, ay) +
            label(332, 91, 'L') +
            g(bx, by, brace(0, 48, R, 'L', gray, 18), 30) +
            label(bx - 9, by - 22, '球 3') +
            label(85, 24, '压缩 L / 2', teal)
          )
        if (i === 1)
          return (
            art +
            label(171, 42, 'L', teal) +
            vec(bx - 13, by - 7.5, bx - 81, by - 81 / sqrt(3), 'F₁₃', 72, 34, brick) +
            vec(bx + 13, by + 7.5, bx + 64, by + 64 / sqrt(3), '弹力', 185, 105, teal) +
            tag(73, 187, 'F₁₃ = 3mg', brick, 14, 119, warm)
          )
        if (i === 2)
          return (
            art +
            label(102, 25, '压缩与伸长等量', teal) +
            label(184, 42, 'L', blue) +
            label(254, 85, 'L', blue) +
            dim(55, by, 55, ay) +
            label(31, by + 37, 'L / 2', gray) +
            dash(55, by, bx, by, gray) +
            dash(55, ay, ax, ay, gray) +
            tag(123, 184, '重力做正功', brick, 14, 129, warm)
          )
        return (
          art +
          dash(tx, ty, ax, cy, blue) +
          right(tx, ty, -60, 10, blue) +
          vec(tx, ty, tx + 32, ty - 32 * sqrt(3), 'F₂₃', 240, 74, blue) +
          label(128, 23, '球 3 到达中点', teal) +
          tag(83, 168, '到球 2 的距离', pine, 14, 125, fog) +
          caption(83, 194, '√3 L / 2', blue)
        )
      },
      [
        [
          '用初态定弹力',
          tex`三球构成边长 $L$ 的等边三角形。移走球 1 后球 3 下滑，原来的 $F_{13}$ 沿坡向上，球 3 带正电。$F_{13}=6F_{23}=3mg$。初平衡给出弹力 $3mg-mg/2-mg/4=9mg/4$。`,
        ],
        [
          '移至 a 点',
          tex`球 2 到两端等距，弹簧由压缩变等量伸长。净功 $mgL/2=mv^2/2$。在 $a$ 点沿坡向上，弹力与电场力分量之和减去重力分量，得 $(9/4+1/4-1/2)mg=2mg$。`,
        ],
        [
          '复核中点压力',
          tex`在中点，球 2 的吸引力垂直斜面，大小 $(mg/2)\times4/3=2mg/3$。支持力为 $mg\cos30^\circ-2mg/3$，球对斜面的压力与之等大。`,
        ],
      ],
      228
    )

    examFigure(
      'P2023-海南-8',
      '圆轨道直径上的两电荷与静止在内侧的 P 球',
      (i) => {
        const x = 119,
          y = 111,
          R = 86,
          ax = 95,
          bx = 167,
          px = 167,
          py = y - sqrt(R ** 2 - 48 ** 2)
        const circle = o(x, y, R + 3, 'none', ink, 5) + o(x, y, R + 3, 'none', light, 2.2)
        if (!i)
          return (
            circle +
            dash(x - R, y, x + R, y, gray) +
            dash(ax, y, px, py, gray) +
            dash(bx, y, px, py, gray) +
            charge(ax, y, 1, 9) +
            charge(bx, y, 1, 9) +
            mark(x, y, 'O', 8, 20) +
            charge(px, py, 1, 9) +
            label(ax - 15, y - 13, 'A') +
            label(bx + 15, y - 13, 'B') +
            label(px + 19, py - 5, 'P') +
            caption(280, 58, 'AO = 2 cm') +
            caption(280, 96, 'OB = 4 cm') +
            caption(280, 134, 'AP / BP = n', teal) +
            tag(279, 176, '俯视图', gray, 14, 111)
          )
        if (i === 1) {
          const tx = 161,
            ty = 93,
            h = 123
          return (
            dash(
              tx - (h * (y - py)) / R,
              ty - (h * 48) / R,
              tx + (h * (y - py)) / R,
              ty + (h * 48) / R,
              gray
            ) +
            right(tx, ty, atan2(48, y - py) / degree, 12) +
            vec(tx, ty, tx + 72, ty + py - y, 'F₁', 250, 28, rust) +
            vec(tx, ty, tx, ty - (y - py) / 2, 'F₂', 144, 61, blue) +
            vec(tx, ty, tx - 72, ty + 1.5 * (y - py), '支持力', 77, 149, teal) +
            charge(tx, ty, 1, 11) +
            label(tx + 23, ty + 3, 'P') +
            label(40, 27, '切线', gray) +
            label(93, 211, '指向 O', teal) +
            tag(247, 190, '切向分量互相抵消', pine, 14, 154, fog)
          )
        }
        return (
          p(`M${ax} ${y}L${px} ${py}V${y}Z`, teal, 1.5, fog) +
          p(`M${x} ${y}L${px} ${py}V${y}Z`, brick, 1.5, warm) +
          mark(ax, y, 'A', -12, 17) +
          mark(x, y, 'O', 0, 21) +
          mark(bx, y, 'B', 15, 16) +
          mark(px, py, 'P', 10, -7) +
          label(105, 65, 'AP', teal) +
          label(188, 81, 'BP', brick) +
          l(26, y, ax, y, gray, 1.3) +
          caption(268, 28, '切向分力大小比') +
          fractionBar(266, 72, 97, 'Q₁ · AO', 'AP³', teal) +
          caption(266, 119, '比', gray) +
          fractionBar(266, 153, 97, 'Q₂ · BO', 'BP³', brick) +
          stripe('等高三角形的面积比 = AO / BO', 200, pine, 281)
        )
      },
      [
        [
          '沿切线投影',
          tex`支持力沿半径，故两斥力沿切线的分量等大反向。设 $\alpha=\angle APO$，$\beta=\angle BPO$，则 $F_1\sin\alpha=F_2\sin\beta$。`,
        ],
        [
          '补上距离因子',
          tex`两三角形以 $AO$、$BO$ 为底，等高。由面积比得 $AP\sin\alpha/(BP\sin\beta)=AO/BO$。代入库仑力的距离平方反比，得 $Q_1/Q_2=(BO/AO)n^3=2n^3$。`,
        ],
      ],
      222
    )

    examFigure(
      'P2024-山东-10',
      '斜面上的 A、B、C 与固定点电荷 O',
      (i) => {
        // A possible rest-to-rest pair for the given balance at B.
        // Distances along the slope are expressed in units of OB.
        const x = 188,
          y = 99,
          L = 141,
          c = sqrt(3) / 2
        const A = [x + 0.75 * L * c, y - (0.75 * L) / 2],
          C = [x - 0.5912 * L * c, y + (0.5912 * L) / 2]
        let art =
          steel(x - 139, y + 139 / sqrt(3) + 17, x + 144, y - 144 / sqrt(3) + 17, 8, 'sand') +
          hatch(30, 207, 335) +
          panel(316, 43, 14, 164, 'slate') +
          panel(42, 20, 10, y - 20, 'slate') +
          panel(26, 13, 42, 10, 'slate') +
          charge(x - L, y, 1, 13) +
          label(x - L - 23, y + 6, 'O') +
          dash(x - L + 13, y, x, y, gray) +
          mark(...A, 'A', 18, 18) +
          mark(...C, 'C', 11, 23) +
          mark(x, y, 'B', 12, 26) +
          arc(30, 208, 56, -30, 0, gray) +
          label(107, 193, '30°', gray)
        if (i !== 1) art += g(...(i ? C : A), panel(-14, -14, 28, 28, 'clay') + polarity(0, 0, 1, white), -30)
        if (!i)
          return (
            art +
            label(264, 23, '由静止释放', teal) +
            label(98, 84, '等高', gray) +
            label(82, 138, 'v = 0', teal) +
            label(170, 63, 'a = 0', teal)
          )
        if (i === 1) {
          const h = 84
          return (
            art +
            vec(x, y, x + h / sqrt(3), y, '电场力', 241, 63, teal) +
            vec(x, y, x, y + h, 'mg', 205, 180, brick) +
            arrow(x, y, x + (c * h) / 2, y - h / 4, blue) +
            arrow(x, y, x - (c * h) / 2, y + h / 4, blue) +
            dash(x + h / sqrt(3), y, x + (c * h) / 2, y - h / 4, teal) +
            dash(x, y + h, x - (c * h) / 2, y + h / 4, brick) +
            label(123, 88, 'l') +
            label(148, 32, '蓝色为沿坡分量', blue)
          )
        }
        return (
          art +
          dim(246, A[1], 246, C[1], blue) +
          label(271, y, 's / 2', blue) +
          dash(246, A[1], A[0], A[1], blue) +
          dash(C[0], C[1], 246, C[1], blue) +
          arrow(A[0] - 14, A[1] - 14 * sqrt(3), C[0] - 14, C[1] - 14 * sqrt(3), teal, 2.4, 8) +
          label(182, 53, 's', teal) +
          label(162, 24, '两端速率都为零', pine)
        )
      },
      [
        [
          '只看 B 点',
          tex`电场力水平向右，沿坡向上的分量与重力沿坡向下的分量平衡。由 $(kq^2/l^2)\cos30^\circ=mg\sin30^\circ$ 得 $l=\sqrt{\sqrt3 kq^2/(mg)}$。`,
        ],
        [
          '从 A 看到 C',
          tex`沿斜面走 $s$，竖直下降 $s/2$。两端动能相等，支持力不做功，所以 $qU_{AC}+mgs/2=0$。正电荷克服电场力做功，$U_{AC}=-mgs/(2q)$。`,
        ],
      ],
      220
    )

    examFigure(
      'P2024-江西-10',
      '同号球套在粗糙竖杆上，甲由高处静止释放',
      (i) => {
        if (i === 2) {
          // Relative spacings schematically illustrate the returning case.
          const X = (t) => 42 + 129 * t,
            Y = (f) => 181 - 68 * f
          const a = sqrt(0.8 / 1.2)
          return (
            axis(42, 181, 322, 15, 'x', 'F') +
            dash(42, Y(0.8), 235, Y(0.8), teal) +
            dash(42, Y(1.2), 235, Y(1.2), blue) +
            label(286, Y(0.8) + 6, 'mg − f', teal) +
            label(286, Y(1.2) + 5, 'mg + f', blue) +
            curve((t) => [X(t), Y(0.8 / t ** 2)], 0.59, 2.06, brick, 2.5) +
            [
              [a, 1.2, 'x₂', blue],
              [1, 0.8, 'x₁', teal],
            ]
              .map(
                ([t, v, s, col]) =>
                  dash(X(t), Y(v), X(t), Y(0), col) + mark(X(t), Y(v), s, 0, 201 - Y(v), col)
              )
              .join('') +
            label(242, 37, '斥力随距离减小而增大', brick) +
            arrow(X(1.87), 58, X(1.02), 58, gray) +
            label(209, 76, '下滑', gray) +
            tag(263, 213, '返回须 x < x₂', blue, 14, 134, ice)
          )
        }
        const x = 92,
          y = i ? 97 : 45
        let art =
          shelf(23, 193, 163) +
          panel(x - 5, 15, 10, 168, 'sand') +
          arrow(42, 193, 42, 13, ink, 1.6, 7) +
          t(26, 25, 'x') +
          ball(x, 178, 15, 'iris') +
          label(x, 183, 'Q', white, 14, 'middle', plum) +
          label(x + 30, 183, '乙') +
          ball(x, y, 15, 'iris') +
          label(x, y + 5, 'q', white, 14, 'middle', plum) +
          label(x + 30, y + 5, '甲') +
          dash(42, 178, x - 16, 178) +
          label(25, 184, '0')
        if (!i)
          return (
            art +
            dash(42, y, x - 16, y) +
            label(25, y + 5, 'x₀') +
            arrow(135, 66, 135, 144, teal, 2.5) +
            caption(246, 53, '两球质量均为 m') +
            caption(246, 91, '同种电荷') +
            caption(246, 129, '粗糙绝缘杆') +
            tag(245, 175, '乙球静止', gray, 14, 106)
          )
        return (
          art +
          arrow(58, 46, 58, 106, teal) +
          label(56, 130, 'v', teal) +
          charge(238, 99, 0, 12) +
          vec(238, 99, 238, 177, 'mg', 268, 174, brick) +
          vec(225, 99, 225, 39, '斥力', 202, 35, blue) +
          vec(251, 99, 251, 81, 'f', 273, 82, blue) +
          tag(240, 210, '速率最大，合力为零', pine, 14, 177, fog)
        )
      },
      [
        [
          '下滑时取平衡点',
          tex`用 $f$ 表示滑动摩擦力大小。甲下滑时摩擦向上，斥力逐渐增大。速率最大处的距离 $x_1$ 满足 $kQq/x_1^2=mg-f$。`,
        ],
        [
          '换向前查摩擦',
          tex`从 $x_0$ 到最低点动能改变量为零，故 $x_{\min}=kQq/[(mg-f)x_0]$。若要返回，最大静摩擦向下，须有 $x_{\min}<x_2=\sqrt{kQq/(mg+f)}$。代入即得 $E_{\mathrm p0}<(mg-f)x_2$。`,
        ],
      ],
      228
    )
  }

  {
    examFigure(
      'P2025-天津-8',
      '同一试探电荷在 a、b 处的受力方向',
      (i) => {
        const x = 89,
          y = 118,
          u = 264,
          D = u - x,
          sa = sin(rad(33)),
          sb = sin(rad(57))
        const sx = x + D * sa * sa,
          sy = y - D * sa * sb
        if (i === 2)
          return (
            caption(107, 28, '到场源的距离') +
            caption(273, 28, '场强大小') +
            split(190, 12, 149) +
            [sa, sb]
              .map((s, j) => {
                const y = 54 + j * 60
                return (
                  caption(20, y + 16, j ? 'b' : 'a') +
                  panel(40, y, 150 * s, 22, j ? 'slate' : 'jade') +
                  caption(90, y + 45, j ? 'ab · sin 57°' : 'ab · sin 33°', j ? gray : teal) +
                  panel(206, y, 128 * (sa / s) ** 2, 22, j ? 'slate' : 'jade') +
                  caption(268, y + 45, j ? '较小' : '较大', j ? gray : teal)
                )
              })
              .join('') +
            stripe('距离越小，场强越大', 194, teal, 215)
          )
        let art =
          dash(18, y, 340, y, gray) +
          mark(x, y, 'a', 0, -12) +
          mark(u, y, 'b', 0, -12) +
          arrow(x, y, ...xy(x, y, 67, 123), brick, 2.6, 9) +
          arrow(u, y, ...xy(u, y, 67, 33), brick, 2.6, 9) +
          arc(x, y, 25, 123, 180, gray) +
          arc(u, y, 30, 0, 33, gray) +
          label(42, y + 24, '57°') +
          label(315, y + 21, '33°')
        if (!i)
          return art + caption(180, 36, '先过 a，再过 b') + tag(180, 77, '箭头只标受力方向', gray, 14, 187)
        return (
          art +
          dash(x, y, sx, sy, teal, 1.8) +
          dash(u, y, sx, sy, teal, 1.8) +
          right(sx, sy, 33, 12) +
          metal(sx, sy, 10) +
          label(sx, sy - 16, '场源', teal) +
          label(173, 168, '两力都背离交点', brick)
        )
      },
      [
        [
          '反向延长受力线',
          tex`点电荷之间的力沿连线。把两条作用线反向延长，交点就是场源。两个位置均受斥力，故试探电荷与场源同号，仍不能确定场源是正还是负。`,
        ],
        [
          '比较垂直两边',
          tex`两个锐角之和为 $90^\circ$，$ab$ 为斜边。$r_a=ab\sin33^\circ<r_b=ab\sin57^\circ$，代入 $E=k|Q|/r^2$，得到 $E_a>E_b$。`,
        ],
      ],
      212
    )

    examFigure(
      'P2025-安徽-10',
      '两正电球静止在等倾角的两段光滑轨道上',
      (i) => {
        const x = 81,
          u = 279,
          y = 76,
          v = 154
        if (i === 1) {
          const h = (24 * (u - 180)) / (v - y)
          return (
            [1, 2]
              .map((j) => {
                const x = j === 1 ? 76 : 261,
                  y = 107,
                  dx = j === 1 ? 24 : -48
                return (
                  caption(x, 25, j === 1 ? '甲 · m' : '乙 · 2m') +
                  dash(x, y - j * h, x + dx, y - j * h, gray) +
                  dash(x + dx, y - j * h, x + dx, y, gray) +
                  vec(x, y, x, y + j * h, j === 1 ? 'mg' : '2mg', x + 32, y + j * h, blue) +
                  vec(x, y, x + dx, y - j * h, '支持力', x + dx + (j === 1 ? 29 : -30), y - j * h + 4, teal) +
                  arrow(x, y, x - dx, y, brick, 2.7) +
                  point(x, y) +
                  label(x - dx * 0.6 + (j === 1 ? -13 : 9), y - 10, j === 1 ? 'F − Eq' : 'F + 2Eq', brick)
                )
              })
              .join('') +
            split(163, 11, 157) +
            stripe('同倾角，支持力大小之比为 1 ∶ 2', 204)
          )
        }
        const rail = (x1, x2) => steel(x1, y - ((v - y) * 55) / 99 + 18, x2, v + 18, 9, 'sand')
        let art =
          rail(x - 55, 180) +
          rail(u + 55, 180) +
          hatch(21, 176, 339) +
          vec(24, 30, 330, 30, 'E', 180, 22, blue) +
          arrow(24, 119, 330, 119, light, 1.6) +
          charge(u, y, 1, 12) +
          label(u - 15, 55, '乙')
        if (!i)
          return (
            art +
            charge(x, y, 1, 12) +
            label(x + 15, 55, '甲') +
            dim(x + 16, y, u - 16, y) +
            label(180, y + 4, 'L') +
            label(x + 51, 102, 'q，m') +
            label(u - 51, 102, '2q，2m')
          )
        return (
          art +
          refDot(x, y, gray, 12) +
          label(x + 12, 54, '移走甲', gray) +
          dim(180, y, u - 12, y) +
          label(226, y - 7, 'L / 2', gray) +
          dash(180, y, 180, v, teal) +
          label(161, 114, 'h', teal) +
          arrow(u - 27, y + 3, 186, 131, teal, 2.4) +
          arrow(u + 12, y, 327, y, brick) +
          label(317, y - 26, '2Eq', brick) +
          point(180, v, teal) +
          label(244, 157, '到达底端', teal)
        )
      },
      [
        [
          '比较水平合力',
          tex`记两球间的斥力为 $F$。竖直方向平衡，支持力之比为 $1:2$，其水平分量也成此比。于是 $2(F-Eq)=F+2Eq$，得 $F=4Eq$、$E=kq/(2L^2)$。`,
        ],
        [
          '撤甲后算功',
          tex`设轨道倾角为 $\theta$。原平衡给出 $mg\tan\theta=3Eq$。乙下降 $h=(L/2)\tan\theta$，逆电场水平移动 $L/2$。由 $mv^2=2mgh-2EqL/2$ 得 $v=\sqrt{kq^2/(mL)}$。`,
        ],
      ],
      220
    )

    examFigure(
      'P2025-湖南-5',
      '带电球 A 的绳与球 B 的固定杆',
      (i) => {
        const x = 159,
          y = 116,
          bx = x + 47,
          by = y - 47 * sqrt(3),
          sx = 34,
          sy = y + 125 / sqrt(3)
        if (i === 1) {
          const u = 80,
            v = 102,
            d = 61,
            a = (d * sqrt(3)) / 2
          return (
            vec(u, v, u - a, v + d / 2, 'T', 23, 117, teal) +
            vec(u, v, u, v + d, 'mg', 105, 164, blue) +
            vec(u, v, u + a, v - d * 1.5, 'F', 146, 27, brick) +
            metal(u, v, 9) +
            label(58, 89, 'A') +
            split(174, 17, 166) +
            arrow(295, 29, 295 - a, 29 + d / 2, teal, 2.6) +
            arrow(295 - a, 29 + d / 2, 295 - a, 29 + 1.5 * d, blue, 2.6) +
            arrow(295 - a, 29 + 1.5 * d, 295, 29, brick, 2.6) +
            t(253, 34, 'T', teal) +
            t(219, 97, 'mg', blue) +
            t(285, 87, 'F', brick) +
            arc(295, 29, 20, 120, 150, gray) +
            arc(295 - a, 29 + 1.5 * d, 21, -90, -60, gray) +
            caption(263, 157, '两个底角均为 30°') +
            stripe('等角对等边，T = mg', 199, pine, 222)
          )
        }
        let art =
          panel(19, 78, 15, 127, 'sand') +
          panel(321, 10, 15, 113, 'sand') +
          steel(bx, by, 321, by, 8) +
          metal(bx, by, 11) +
          label(bx - 19, by - 8, 'B') +
          dash(x - 22, y + 22 * sqrt(3), bx, by, gray)
        if (!i)
          return (
            art +
            l(sx, sy, x, y, ink, 2) +
            metal(x, y, 11) +
            label(x - 19, y - 8, 'A') +
            arc(sx, sy, 37, -90, -30, gray) +
            label(63, 142, '60°') +
            arc(x, y, 34, 120, 150, gray) +
            label(120, 161, '30°')
          )
        return (
          art +
          dash(sx, sy, x - 13, y + 13 / sqrt(3), light) +
          p('M77 153l10 10m-11 0l11 -10', brick, 2.4) +
          vec(x, y, x + 46, y - 46 / sqrt(3), '合力', 227, 89, teal) +
          metal(x, y, 11) +
          label(x - 21, y - 9, 'A') +
          tag(245, 151, '沿原张力反向', teal, 14, 142, fog) +
          caption(244, 185, 'a = g', brick)
        )
      },
      [
        [
          '先闭合三力',
          tex`绳对 $A$ 的拉力向左下，库仑力必须指向 $B$。把拉力、重力、库仑力首尾相接，所得三角形的两个底角均为 $30^\circ$，故 $T=mg$。`,
        ],
        [
          '瞬间去掉张力',
          tex`剪断瞬间位置未变，重力和库仑力均未变。它们的合力原先与张力平衡，现在单独产生加速度，$a=T/m=g$。固定杆此刻的受力也未变。`,
        ],
      ],
      216
    )
  }

  {
    examFigure(
      'P2025-福建-11',
      'M、N 同高，MP 与 NP 在 P 处垂直',
      (i) => {
        const m = 39,
          n = 303,
          y = 166,
          x = m + (n - m) * 0.75,
          h = y - 66 * sqrt(3)
        const qx = m + 0.56 * (x - m),
          qy = y - 0.56 * (y - h)
        if (i === 1) {
          const u = 120,
            v = 102,
            a = 78
          return (
            vec(u, v, u, v + a, 'mg', 144, v + a, brick) +
            vec(u, v, u + (a * sqrt(3)) / 4, v - a / 4, 'F₁', 175, 78, teal) +
            vec(u, v, u - (a * sqrt(3)) / 4, v - a * 0.75, 'F₂', 74, 39, blue) +
            dash(u - (a * sqrt(3)) / 4, v - a * 0.75, u, v - a, blue) +
            dash(u, v - a, u + (a * sqrt(3)) / 4, v - a / 4, teal) +
            dash(u, v, u, v - a, gray) +
            right(u, v, -120, 13) +
            charge(u, v, 1, 9) +
            label(u - 21, v + 18, 'P') +
            caption(265, 44, '斥力合力竖直向上') +
            fractionBar(255, 88, 38, 'F₁', 'F₂', teal) +
            t(281, 93, '=') +
            fractionBar(309, 88, 38, '1', '√3', blue) +
            caption(266, 144, 'MP / NP = √3') +
            tag(266, 182, '再乘距离比的平方', pine, 14, 155, fog)
          )
        }
        let art =
          l(m, y, n, y, gray, 1.5) +
          l(m, y, x, h, ink, 1.8) +
          l(n, y, x, h, ink, 1.8) +
          charge(m, y, 1, 12) +
          charge(n, y, 1, 12) +
          label(m, 195, 'M') +
          label(n, 195, 'N') +
          label(m - 13, 142, 'Q₁', brick) +
          label(n + 22, 151, 'Q₂', brick) +
          arc(m, y, 41, -30, 0, gray) +
          label(99, 155, '30°') +
          right(x, h, 60, 12) +
          label(x + 6, h - 16, 'P')
        if (!i) return art + ball(x, h, 9, 'jade') + tag(91, 41, '小球在 P 平衡', pine, 14, 143, fog)
        const a = atan2(qy - y, qx - n) / degree,
          k = (47 * 132 ** 2) / ((qx - n) ** 2 + (qy - y) ** 2)
        const end = xy(qx, qy, k, a),
          projection = xy(qx, qy, k * cos(rad(-120 - a)), -120)
        return (
          art +
          refDot(x, h) +
          dash(qx, qy, n, y, gray) +
          charge(qx, qy, 1, 8) +
          vec(x, h, ...xy(x, h, 47, -120), 'F₂', 191, 23, blue) +
          arrow(qx, qy, ...end, blue, 2.7) +
          dash(...end, ...projection, teal) +
          arrow(qx, qy, ...projection, teal, 2.3, 6) +
          label(qx + 12, qy + 20, '试放点') +
          label(89, 57, '垂直分量', teal) +
          dash(111, 61, projection[0], projection[1], teal)
        )
      },
      [
        [
          '用直角分解重力',
          tex`要平衡重力，小球应带正电。两斥力互相垂直，$F_1/F_2=\tan30^\circ$。由库仑定律，$Q_1/Q_2=(F_1/F_2)(MP/NP)^2=\sqrt3$。`,
        ],
        [
          '再沿 MP 试放',
          tex`球向 $M$ 靠近，距 $N$ 更远。来自 $N$ 的斥力减小，且只有一部分垂直 $MP$。来自 $M$ 的力始终平行 $MP$，无法补足缺少的垂直分量，故无其他平衡点。`,
        ],
      ],
      210
    )

    examFigure(
      'P2026-浙江（1月）-7',
      '库仑扭秤的横杆、悬丝和邻近的 A、C 两球',
      (i) => {
        if (!i)
          return (
            panel(40, 184, 184, 16, 'sand') +
            ellipse(132, 182, 83, 18, peach, edge, 2) +
            r(51, 118, 162, 59, ice) +
            ellipse(132, 177, 81, 17, ice, edge, 1.6) +
            l(51, 118, 51, 177, edge, 2) +
            l(213, 118, 213, 177, edge, 2) +
            ellipse(132, 118, 81, 17, '#d9eae9', edge, 2) +
            panel(120, 26, 24, 93, 'slate') +
            panel(113, 22, 38, 8, 'ochre') +
            panel(126, 11, 12, 12, 'slate') +
            l(132, 119, 132, 154, ink, 1.8) +
            steel(81, 154, 185, 154, 6) +
            l(76, 112, 72, 171, blue, 3) +
            metal(72, 171, 8) +
            metal(81, 154, 8) +
            metal(185, 154, 8) +
            label(94, 147, 'A') +
            label(84, 187, 'C') +
            label(196, 147, 'B') +
            dash(144, 68, 223, 48, gray) +
            label(278, 53, '扭转旋钮', gray) +
            dash(150, 153, 239, 122, gray) +
            label(284, 125, '活动横杆', gray) +
            caption(287, 171, 'C 球固定')
          )
        const x = 168,
          y = 108,
          a = i === 1 ? 0 : 23,
          A = xy(x, y, 94, a + 180),
          B = xy(x, y, 94, a),
          cx = 74,
          cy = 160
        const force = atan2(A[1] - cy, A[0] - cx) / degree
        let art =
          caption(178, 22, '俯视横杆') +
          refDot(x, y, light, 94) +
          steel(...A, ...B, 7, 'sand') +
          ball(x, y, 8, 'slate') +
          metal(...B, 11) +
          label(B[0] + 21, B[1] + 4, 'B') +
          charge(cx, cy, 1, 13) +
          label(cx - 22, cy + 5, 'C') +
          arrow(...A, ...xy(...A, 44, force), brick, 2.8) +
          charge(...A, 1, 13) +
          label(A[0] - 21, A[1] + 4, 'A')
        if (i === 1)
          return (
            art +
            label(39, 70, '斥力', brick) +
            tag(259, 69, '悬丝轴心', gray, 14, 107) +
            dash(175, 103, 226, 77, gray) +
            label(184, 165, '示例取两球均带正电', teal)
          )
        return (
          art +
          dash(68, y, 269, y, gray) +
          arcArrow(x, y, 47, 180, 203, teal) +
          label(109, 105, 'θ', teal) +
          tag(279, 65, '偏转后', pine, 14, 88, fog) +
          label(190, 180, '比较扭转角', teal)
        )
      },
      [
        [
          '找偏转方向',
          tex`只看扭秤的俯视图。固定 $C$ 在活动球 $A$ 一侧，要让 $A$ 受力远离 $C$，应让两球带同种电荷。这里用两个正电荷示意。`,
        ],
        [
          '用扭转测力',
          tex`横杆偏转，悬丝发生扭转。平衡时，悬丝的回复力矩与静电力矩等大。控制力臂等条件，可由扭转角间接比较力的大小。`,
        ],
      ],
      217
    )
  }

  {
    // Point-charge fields and superposition
    examFigure(
      'P2022-上海-16',
      '均匀带电圆环与轴线上方距离 d 处的点电荷',
      (i) => {
        const x = 133,
          y = 150,
          a = 86
        if (!i)
          return (
            copperLoop(x, y, a, 32) +
            dash(x, 79, x, y) +
            mark(x, y, 'O', -17, 4) +
            metal(x, 79, 13) +
            label(x + 26, 83, 'q') +
            label(222, 166, 'Q') +
            dim(264, 79, 264, y) +
            label(282, 121, 'd') +
            dash(x + 18, 79, 264, 79, light) +
            dash(225, y, 264, y, light) +
            label(64, 96, '均匀带电', gray)
          )
        if (i === 1) {
          const v = 79,
            k = (y - v) / a,
            u = 37
          return (
            copperLoop(x, y, a, 32) +
            dash(x, v, x, y) +
            mark(x, y, 'O', 0, 18) +
            dim(x, 143, x + a, 143) +
            label(175, 134, 'R', gray) +
            [-1, 1]
              .map(
                (d) =>
                  dash(x + d * a, y, x, v, gray) +
                  charge(x + d * a, y, 1, 8) +
                  arrow(x, v, x - d * u, v - k * u, rust, 2.6) +
                  dash(x - d * u, v - k * u, x, v - k * u, rust)
              )
              .join('') +
            arrow(x, v, x, v - 2 * k * u, teal, 2.8) +
            charge(x, v, 1, 10) +
            label(x + 21, v + 10, 'q') +
            label(253, 38, '横向分量抵消', brick) +
            label(252, 75, '轴向分量相加', teal) +
            label(298, 162, '同号示意', gray)
          )
        }
        return (
          edgePath(
            [
              [48, 59],
              [48, 155],
              [164, 155],
            ],
            gray,
            1.6,
            ice
          ) +
          right(48, 155, -90, 10) +
          mark(48, 59, 'q', -17, 3) +
          mark(48, 155, 'O', -16, 8) +
          ball(164, 155, 7, 'sand') +
          label(177, 176, '环上小段') +
          label(29, 99, 'd') +
          label(104, 172, 'R') +
          label(133, 89, 'r > d', brick) +
          caption(263, 47, '对每一小段') +
          caption(263, 83, '距离取 r，力变小', teal) +
          caption(263, 119, '再乘 d / r', teal) +
          stripe('轴向合力小于集中在 O 时的力', 207)
        )
      },
      [
        [
          '配对抵消',
          tex`把圆环分成许多小段，给每段找到直径另一端的等量小段。两个力的横向分量抵消，只需叠加沿轴的分量。图以同号相斥为例。`,
        ],
        [
          '两次比较',
          tex`$r=\sqrt{R^2+d^2}>d$，每段的轴向力还要乘 $d/r<1$，故 $F=kQqd/r^3<kQq/d^2$。由 $k=Fr^2/(Qq)$ 的量纲，基本单位为 $\mathrm{kg\,m^3\,s^{-4}\,A^{-2}}$。`,
        ],
      ],
      225
    )

    examFigure(
      'P2022-湖南-2',
      '长方体四条平行长棱上的正电棒与几何中心 O',
      (i) => {
        if (!i) {
          const ends = [
            [99, 32],
            [43, 76],
            [43, 178],
            [99, 134],
          ]
          return (
            rep(2, (j) =>
              edgePath(
                ends.map(([x, y]) => [x + 214 * j, y]),
                gray,
                1.5,
                'none',
                true,
                '4 3'
              )
            ) +
            ends
              .map(([x, y], j) => electrode(x, y - 6, 214, 1, false) + label(x - 15, y + 5, 'abcd'[j]))
              .join('') +
            mark(178, 105, 'O', -16, 6) +
            label(211, 18, '移走 a 棒', teal)
          )
        }
        const x = 128,
          y = 117,
          a = 77,
          b = 57
        const loc = [
          [a, -b],
          [-a, -b],
          [-a, b],
          [a, b],
        ]
        let art =
          caption(129, 24, '沿长棱方向观察') +
          edgePath(
            loc.map(([u, v]) => [x + u, y + v]),
            gray,
            1.3,
            'none',
            true,
            '4 4'
          ) +
          loc
            .map(
              ([u, v], j) =>
                (i === 2 && !j ? refDot(x + u, y + v, gray, 12) : charge(x + u, y + v, 1, 11)) +
                label(x + u + (u > 0 ? 20 : -20), y + v + 5, 'abcd'[j])
            )
            .join('')
        if (i === 1)
          art +=
            loc.map(([u, v], j) => arrow(x, y, x - u * 0.7, y - v * 0.7, j % 2 ? teal : blue, 2.4)).join('') +
            caption(292, 94, '两两抵消') +
            caption(292, 131, '合场为零', teal)
        else
          art +=
            arrow(x, y, x + a * 0.7, y - b * 0.7, teal, 2.9) +
            arrow(x, y, x - a * 0.7, y + b * 0.7, gray, 1.9, 7, '4 4') +
            label(72, 134, '原 a 棒', gray) +
            caption(292, 91, '合场指向 a', teal) +
            caption(292, 140, '电势降低', brick)
        return art + mark(x, y, 'O', 16, 5)
      },
      [
        [
          '沿长棱看',
          tex`正电棒关于中点对称，沿棒方向的场强分量抵消。四棒到 $O$ 等距，剩余分量成对反向。完整时 $\vec E_O=0$。`,
        ],
        [
          '移去 a 棒',
          tex`余下三棒的场强之和等于原来 $a$ 棒产生的场强的反向量，故垂直指向 $a$。电势按标量相加，少了一份正电势，总电势降低。`,
        ],
      ],
      202
    )

    examFigure(
      'P2023-上海-11',
      '中性三电荷组合在两种电场中的位置',
      (i) => {
        const top = 78,
          h = 32 * sqrt(3)
        // An illustrative divergence-free field in the right-hand panel.
        const one = (x, divergent) => {
          const show = i === (divergent ? 2 : 1)
          const X = (s, y) => x + (divergent ? (s * 99) / (80 + y) : s)
          let body =
            rep(5, (j) => {
              const s = 32 * (j - 2)
              return (
                curve((y) => [X(s, y), y], 37, 191, light, 1.7) +
                arrow(X(s, 46), 46, X(s, 37), 37, gray, 1.6, 7)
              )
            }) + caption(x, 22, divergent ? '非匀强场' : '匀强场')
          const pts = [
            [x - 32, top],
            [x + 32, top],
            [x, top + h],
          ]
          body +=
            edgePath(pts, gray, 2.1) +
            pts
              .map(([u, v], j) => {
                const q = j === 2 ? -2 : 1
                let add = charge(u, v, q, 10)
                if (show) {
                  const a = divergent ? (u - x) / 158 : 0,
                    b = divergent ? (80 + v) / 158 : 1
                  add += arrow(u, v, u + q * 21 * a, v - q * 21 * b, q > 0 ? brick : blue, 2.8, 8)
                }
                return (
                  add +
                  label(
                    u + (j === 0 ? -23 : j === 1 ? 23 : 29),
                    v + 6,
                    j === 2 ? '−2q' : '+q',
                    q > 0 ? brick : blue
                  )
                )
              })
              .join('')
          return body
        }
        return (
          split(180, 10, 182) +
          one(90, false) +
          one(270, true) +
          (i ? stripe(i === 1 ? '三处场强相同，合力为零' : '下方场线更密，竖直合力向下', 209) : '')
        )
      },
      [
        [
          '先看匀强场',
          tex`三个顶点的场强相同。两个正电荷各受向上的力 $qE$，负电荷受向下的力 $2qE$。三个力相加为零。`,
        ],
        [
          '分别看局部场强',
          tex`右图两侧场线向上分开，正电荷的水平分力因对称而抵消。下方场强更大，负电荷受的向下电场力超过两个向上分力之和。`,
        ],
      ],
      224
    )
  }

  {
    examFigure(
      'P2023-山东-11',
      '正六棱柱的上底面 A 带正电、D 带等量负电',
      (i) => {
        const polygon = (x, y, a, b) =>
          Array.from('ABCDEF', (_, j) => [x + a * cos(rad(180 - j * 60)), y + b * sin(rad(180 - j * 60))])
        if (!i) {
          const upper = polygon(180, 61, 110, 40),
            lower = polygon(180, 155, 110, 40)
          return (
            edgePath(lower, gray, 1.5, 'none', true, '5 4') +
            edgePath(lower.slice(0, 4), ink, 1.7, 'none', false) +
            upper
              .map(([x, y], j) => l(x, y, ...lower[j], j < 4 ? ink : gray, 1.6, j < 4 ? 'none' : '4 3'))
              .join('') +
            edgePath(upper, ink, 1.7, ice) +
            charge(...upper[0], 1, 13) +
            charge(...upper[3], -1, 13) +
            mark(180, 61, 'O', 14, -5) +
            mark(180, 155, 'O′', 16, 6) +
            upper
              .map(([x, y], j) => {
                const dx = [-23, -14, 14, 23, 14, -14][j]
                return label(x + dx, y + 4, 'ABCDEF'[j]) + label(x + dx, lower[j][1] + 6, 'ABCDEF'[j] + '′')
              })
              .join('')
          )
        }
        if (i === 1) {
          const pts = polygon(116, 109, 83, 83)
          return (
            edgePath([pts[0], pts[1], [116, 181], [116, 37], pts[5]], 'none', 0, warm) +
            edgePath([pts[3], pts[2], [116, 181], [116, 37], pts[4]], 'none', 0, ice) +
            edgePath(pts, ink, 1.6) +
            dash(116, 21, 116, 193, gray) +
            dash(...pts[5], ...pts[2], plum, 1.9) +
            dash(...pts[1], ...pts[4], teal, 1.9) +
            mark(116, 109, 'O′', 21, 6) +
            pts
              .map(([x, y], j) =>
                mark(
                  x,
                  y,
                  'ABCDEF'[j] + '′',
                  j === 0 ? -18 : j === 3 ? 18 : 0,
                  [5, 20, 20, 5, -10, -10][j],
                  j === 0 ? brick : j === 3 ? blue : j === 1 || j === 4 ? teal : plum
                )
              )
              .join('') +
            caption(279, 41, '下底面') +
            caption(279, 86, '左半电势正', brick) +
            caption(279, 118, '中线电势零', teal) +
            caption(279, 150, '右半电势负', blue)
          )
        }
        // A unit circumradius suffices. Evaluate the potential along FO.
        const V = (t) =>
          fieldAt((t - 1) * 0.5, ((t - 1) * sqrt(3)) / 2, [
            [-1, 0, 1],
            [1, 0, -1],
          ])[2]
        const X = (t) => 179 + 141 * t,
          Y = (t) => 171 - 276 * V(t)
        let peak = 0
        for (let j = 1; j <= 500; j++) if (V(j / 500) > V(peak)) peak = j / 500
        const pts = polygon(79, 103, 58, 58)
        return (
          edgePath(pts, gray, 1.6, 'none', true, '4 3') +
          charge(...pts[0], 1, 11) +
          charge(...pts[3], -1, 11) +
          label(23, 130, 'A') +
          label(137, 130, 'D') +
          arrow(...pts[5], 79, 103, teal, 2.6) +
          mark(...pts[5], 'F', -12, -7) +
          mark(79, 103, 'O', 11, 3) +
          label(80, 166, '上底面', gray) +
          axis(X(0), 171, 341, 24, '', '') +
          label(185, 19, '电势能', ink) +
          dash(X(0), Y(0), X(peak) + 40, Y(0), light) +
          curve((t) => [X(t), Y(t)], 0, 1, plum, 2.9, 140) +
          point(X(peak), Y(peak), brick) +
          label(273, 41, '先升后降', brick) +
          label(179, 191, 'F') +
          label(320, 191, 'O') +
          label(263, 216, '沿 FO 的位置', teal)
        )
      },
      [
        [
          '把上下底面分开',
          tex`下底面绕轴转半周，场源位置对换，$F'$、$C'$ 场强等大。$B'$、$E'$ 的竖直分量反向。又 $\varphi_{A'}=-\varphi_{D'}$，$\varphi_{O'}=0$ 且 $\varphi_{F'}>0$，故 $U_{A'F'}<U_{O'D'}$。`,
        ],
        [
          '跟踪正电荷',
          tex`在 $F$ 处，$A$ 的斥力沿 $FO$ 的反向分量较大，合力先做负功。接近 $O$ 时，合场指向 $D$，沿 $FO$ 做正功。用两点电荷的电势相加作图，电势能先升后降。`,
        ],
      ],
      227
    )

    examFigure(
      'P2023-湖南-5',
      'P 与同一条直线上三个点电荷的连线',
      (i) => {
        if (i === 2) {
          const x = 114,
            y = 124,
            h = 52,
            px = x - (h * sqrt(3)) / 2,
            py = y - 1.5 * h
          return (
            arrow(x, y, x, y - h, blue, 2.6) +
            arrow(x, y, px, y - h / 2, blue, 2.6) +
            dash(x, y - h, px, py, gray) +
            dash(px, y - h / 2, px, py, gray) +
            vec(x, y, px, py, '合场', 52, 33, teal) +
            vec(x, y, x + (h * sqrt(3)) / 2, y + 1.5 * h, 'E₂', 184, 193, brick) +
            arc(x, y, 27, -150, -90, gray) +
            label(x + 17, y - h, 'E₁', blue) +
            label(px - 19, y - h / 2, 'E₃', blue) +
            mark(x, y, 'P', -15, 16) +
            caption(252, 37, '试取两端正电') +
            caption(252, 75, 'Q₁ = q，Q₃ = 4q') +
            caption(252, 108, 'E₁ = E₃', blue) +
            tag(267, 151, 'Q₂ 取负', brick, 14, 106, warm)
          )
        }
        const x = 55,
          y = 166,
          h = 131
        const xs = [x, x + h / sqrt(3), x + h * sqrt(3)]
        let art =
          l(x, y, xs[2], y, gray, 1.7) +
          xs
            .map(
              (u, j) =>
                dash(x, y - h, u, y, i ? teal : gray, i ? 1.9 : 1.5) +
                metal(u, y, 10) +
                label(u, y + 27, ['Q₁', 'Q₂', 'Q₃'][j])
            )
            .join('') +
          right(x, y, -90, 20) +
          mark(x, y - h, 'P', -15, 2) +
          arc(xs[1], y, 33, 180, 240, gray) +
          arc(xs[2], y, 42, 180, 210, gray) +
          label(xs[1] - 45, y - 19, '60°') +
          label(xs[2] - 59, y - 10, '30°')
        if (!i) return art + tag(239, 35, 'P 点合场强为零', teal, 14, 155, fog)
        return (
          art +
          label(x - 16, 97, 'r', teal) +
          label(164, 89, '2r', teal) +
          label(127, 123, '2r / √3', teal) +
          label(251, 46, '按正弦求斜边', teal)
        )
      },
      [
        [
          '先求三段距离',
          tex`设 $PQ_1=r$。另两段分别为 $r/\sin60^\circ=2r/\sqrt3$ 和 $r/\sin30^\circ=2r$，代入场强时要取平方。`,
        ],
        [
          '合成两端的场',
          tex`试取 $Q_1=q$、$Q_3=4q$。两场等大，夹角 $60^\circ$，合场大小为 $\sqrt3 kq/r^2$。中间电荷要把场拉回，故 $Q_2=-4\sqrt3 q/3$。`,
        ],
      ],
      219
    )

    examFigure(
      'P2023-重庆-3',
      '负电荷在原点，x 正半轴上有零场点',
      (i) => {
        const x = 215,
          y = 112,
          d = 88,
          X = x + d,
          U = X - d * sqrt(8)
        let art =
          arrow(17, y, 337, y, ink, 1.8, 7) +
          label(346, y + 5, 'x') +
          charge(x, y, -1, 13) +
          label(x, y - 23, 'Q₁', blue) +
          label(x, y + 33, 'O') +
          mark(X, y, 'x₀', 0, 25)
        if (!i)
          return (
            art +
            label(286, 59, '合场强为零', teal) +
            dash(X, 69, X, 103, teal) +
            caption(115, 28, '另有正电荷 Q₂') +
            caption(115, 59, '电荷量大小为 8 倍') +
            tag(180, 183, 'Q₂ 在轴上，位置待定', gray, 14, 215)
          )
        if (i === 1)
          return (
            art +
            vec(X, 83, X - 49, 83, 'E₁', 274, 65, blue) +
            vec(X, 83, X + 49, 83, 'E₂', 330, 65, brick) +
            dash(X, 86, X, y, gray) +
            label(154, 30, 'Q₂ 离零场点更远，且在它左侧', teal) +
            dim(20, 143, 187, 143, gray) +
            label(103, 165, 'Q₂ 所在一侧', brick)
          )
        return (
          art +
          charge(U, y, 1, 13) +
          label(U, y - 24, 'Q₂', brick) +
          dim(U, 48, X, 48, teal) +
          label((U + X) / 2, 35, '2√2 x₀', teal) +
          dash(U, 50, U, 78, gray) +
          dash(X, 50, X, y, gray) +
          dim(U, 159, x, 159, gray) +
          dim(x, 159, X, 159, teal) +
          label((U + x) / 2, 185, '(2√2 − 1) x₀') +
          label(x + d / 2, 185, 'x₀', teal)
        )
      },
      [
        [
          '由方向定位',
          tex`负电荷在零场点产生向左的场。正电荷要产生向右的场，必须在零场点左边。它电荷量更大，要让两场等强，距离还须超过 $x_0$，所以只能在原点左侧。`,
        ],
        [
          '从总距离减去 x₀',
          tex`两场等强需要距离之比为 $\sqrt{8}:1$。由正电荷到零场点的距离 $2\sqrt2 x_0$ 减去 $x_0$，得两电荷相距 $(2\sqrt2-1)x_0$。`,
        ],
      ],
      204
    )
  }

  {
    examFigure(
      'P2024-江苏-1',
      '试探电荷在 a、b 两点的力与电荷量图线',
      (i) => {
        const x = 55,
          y = 169,
          X = (j) => x + 46 * j,
          Y = (j) => y - 33 * j
        let art = grid(x, Y(4), X(5) - x, 132, 46, 33) + axis(x, y, 319, 12, 'q', 'F') + t(39, 188, 'O')
        if (i === 1) art += r(X(1), Y(4), 10, 132, peach) + r(X(1) - 10, Y(1), 10, 33, mint)
        if (i === 2) art += r(x, Y(4) - 8, 46, 8, peach) + r(x, Y(4), 184, 8, mint)
        art +=
          l(x, y, X(1.12), Y(4.48), rust, 2.6) +
          l(x, y, X(4.52), Y(4.52), teal, 2.6) +
          label(X(1.4), 32, 'a', brick) +
          label(X(4.65), 37, 'b', teal)
        if (i === 1)
          return (
            art +
            mark(X(1), Y(4), '4 格', 39, 9, brick) +
            mark(X(1), Y(1), '1 格', 41, 11, teal) +
            stripe('同样的 q，a 处的 F 是 b 处的 4 倍', 207)
          )
        if (i === 2)
          return (
            art +
            point(X(1), Y(4), brick) +
            point(X(4), Y(4), teal) +
            dash(X(1), Y(4), X(1), y, brick) +
            dash(X(4), Y(4), X(4), y, teal) +
            label(X(1), 190, '1 格', brick) +
            label(X(4), 190, '4 格', teal) +
            label(206, 82, '同一 F', gray)
          )
        return art
      },
      [
        [
          '固定横坐标',
          tex`在同一个横坐标处比较纵坐标。$q$ 取一格时，直线 $a$ 对应四格，$b$ 对应一格。因 $E=|F/q|$，$E_a:E_b=4:1$。`,
        ],
        [
          '反向核对',
          tex`沿横向取同样的 $F$，在 $a$ 处所需的 $q$ 只有 $b$ 处的四分之一。用 $E=|F/q|$ 反算仍为 $4:1$。不能把图上的倾角直接相比。`,
        ],
      ],
      224
    )

    examFigure(
      'P2024-河北-2',
      '古塔顶端周围电势差相同的相邻等势线',
      (i) => {
        const x = 180,
          y = 255,
          rs = [115, 131, 152, 180, 220]
        const pts = [
          [2, -145, 'a'],
          [3, -90, 'b'],
          [1, -90, 'c'],
          [2, -46, 'd'],
        ]
        if (i === 2)
          return (
            [3, 1]
              .map((j, k) => {
                const x = 87 + k * 184
                return (
                  caption(x, 19, k ? 'c 附近' : 'b 附近') +
                  [-1, 0, 1]
                    .map((a) => {
                      const v = 106 - 1.75 * (rs[j + a] - rs[j])
                      return l(x - 68, v, x + 68, v, a ? gray : teal, a ? 1.6 : 2.8)
                    })
                    .join('') +
                  point(x, 106, teal) +
                  dim(
                    x + 26,
                    106 - 1.75 * (rs[j + 1] - rs[j]),
                    x + 26,
                    106 - 1.75 * (rs[j - 1] - rs[j]),
                    k ? brick : blue
                  ) +
                  tag(x, 188, k ? '线距小' : '线距大', k ? brick : blue, 14, 100, k ? warm : ice)
                )
              })
              .join('') +
            split(180, 13, 180) +
            stripe('等电势差，c 处场强最大', 216)
          )
        const roof = g(
          x,
          209,
          panel(-8, -49, 16, 40, 'sand') +
            panel(-37, -9, 74, 19, 'clay') +
            rep(4, (j) => panel(-25 - j * 10, -17 + j * 5, 50 + 20 * j, 7, 'jade')) +
            rep(3, (j) => panel(-11 - j * 3, -42 + j * 5, 22 + 6 * j, 7, 'ochre')) +
            panel(-3, -60, 6, 22, 'ochre') +
            ball(0, -55, 5, 'ochre')
        )
        return (
          roof +
          rs
            .map((a) => {
              const h = Math.min(Math.acos(54 / a), a > 164 ? Math.asin(164 / a) : PI / 2) / degree
              return arc(x, y, a, -90 - h, -90 + h, teal, 1.8)
            })
            .join('') +
          pts
            .map(([j, a, s]) => {
              const [u, v] = xy(x, y, rs[j], a)
              return (
                (i ? dim(...xy(x, y, rs[j - 1], a), ...xy(x, y, rs[j + 1], a), j === 1 ? brick : gray) : '') +
                mark(u, v, s, a < -90 ? -17 : 16, 3, i && j === 1 ? brick : ink)
              )
            })
            .join('') +
          (i ? tag(249, 25, '沿法线量间距', brick, 14, 148, warm) : '')
        )
      },
      [
        [
          '短线垂直等势线',
          tex`在每个点附近沿电场方向取短线。它垂直于等势线，测到的是相邻等势线的法向间距。仅看水平方向的空隙可能误判。`,
        ],
        [
          '比较局部疏密',
          tex`把局部等势线近似展平。由 $E\approx |\Delta\varphi|/\Delta s$，在相同电势差下，法向间距越小，场强越大。四点中 $c$ 附近最密。`,
        ],
      ],
      230
    )

    examFigure(
      'P2024-河北-7',
      '等边三角形 ABC、中心 M 和 AM 中垂线上的正电杆',
      (i) => {
        const x = 132,
          a = 192,
          y = 192,
          h = (a * sqrt(3)) / 2,
          m = y - h / 3,
          v = y - h,
          d = (m + v) / 2
        const u = 16
        let art =
          edgePath(
            [
              [x - a / 2, y],
              [x, v],
              [x + a / 2, y],
            ],
            gray,
            1.7,
            'none',
            true,
            '4 4'
          ) +
          dash(x, v, x, m, gray) +
          charge(x - a / 2, y, 1, 12) +
          charge(x + a / 2, y, 1, 12) +
          label(20, y - 16, 'B') +
          label(x + a / 2 + 18, y - 13, 'C') +
          label(x + 15, v + 2, 'A') +
          electrode(x - a / 2, d - 6, a, 1) +
          label(x + a / 2 + 29, d + 4, 'q / 2', brick) +
          mark(x, m, 'M', i === 1 ? 19 : 17, i === 1 ? 13 : 4) +
          point(x, v)
        if (!i)
          return (
            art +
            label(x, 213, 'a', gray) +
            label(x - a / 2 - 15, y + 13, 'q') +
            label(x + a / 2 + 17, y + 13, 'q') +
            tag(285, 132, 'M 点场强', teal, 14, 105, fog) +
            caption(285, 158, '等于零', teal)
          )
        if (i === 1)
          return (
            art +
            rep(2, (j) => arrow(x, m, ...xy(x, m, 3 * u, -30 - 120 * j), blue, 2.4)) +
            arrow(x, m, x, m - 3 * u, teal, 2.6) +
            arrow(x, m, x, m + 3 * u, brick, 2.6) +
            caption(279, 117, '两点电荷', teal) +
            caption(279, 143, '合场向上', teal) +
            caption(296, 168, '杆的场向下', brick)
          )
        return (
          art +
          dim(59, v, 59, d, teal) +
          dim(59, d, 59, m, teal) +
          label(42, (d + v) / 2 + 6, '等', teal) +
          label(42, (m + d) / 2 + 5, '距', teal) +
          arrow(281, 181, 281, 181 - 3 * u, brick, 3.6) +
          arrow(281, 181 - 3 * u, 281, 181 - u * (3 + sqrt(3)), teal, 3.6) +
          label(302, 162, '3', brick) +
          label(305, 122, '√3', teal) +
          caption(298, 43, 'A 点叠加') +
          label(302, 207, '单位 kq/a²')
        )
      },
      [
        [
          '先看 M 点',
          tex`$BM=CM=a/\sqrt3$，两个场强各为 $3kq/a^2$，夹角 $120^\circ$。合场竖直向上，大小仍为 $3kq/a^2$。总场为零，故杆的场等大向下。`,
        ],
        [
          '反射到 A 点',
          tex`$A$、$M$ 关于细杆对称，杆在 $A$ 的场竖直向上，大小不变。两点电荷在 $A$ 的场相加得 $2(kq/a^2)\cos30^\circ$，方向也向上，故总场为 $(3+\sqrt3)kq/a^2$。`,
        ],
      ],
      227
    )
  }

  {
    examFigure(
      'P2024-浙江（6月）-12',
      '带电小球套在半径 R 的竖直圆环上，MN 垂直环面',
      (i) => {
        const x = 115,
          y = 110,
          R = 74
        if (!i) {
          const loop = (t) => [180 + 30 * sin(t), 110 - 75 * cos(t) + 14 * sin(t)]
          return (
            dash(42, 110, 319, 110, gray) +
            dash(180, 35, 180, 185, gray) +
            dash(...loop(-PI / 2), ...loop(PI / 2), gray) +
            curve(loop, 0, 2 * PI, ink, 7, 96) +
            curve(loop, 0, 2 * PI, peach, 4, 96) +
            metal(41, 110, 12) +
            metal(319, 110, 12) +
            charge(180, 35, 1, 9) +
            label(41, 137, 'M') +
            label(319, 137, 'N') +
            label(181, 18, 'A') +
            label(181, 208, 'C') +
            label(130, 88, 'B') +
            label(227, 142, 'D') +
            mark(180, 110, 'O', 0, 21) +
            vec(87, 84, 87, 26, 'E', 69, 45, blue) +
            label(271, 62, '等量异号', gray) +
            label(230, 36, '初速 v₀', teal)
          )
        }
        let art =
          copperLoop(x, y, R, R) +
          dash(x, y - R, x, y + R, gray) +
          dash(x - R, y, x + R, y, gray) +
          mark(x, y, 'O', 11, 18) +
          label(x + 15, y - R - 10, 'A') +
          label(x - R - 18, y - 11, 'B') +
          label(x + R + 16, y + 4, 'D') +
          label(x, y + R + 21, 'C')
        if (i === 1)
          return (
            art +
            charge(x, y - R, 1, 10) +
            dim(x, y - R, x, y, blue) +
            label(x + 16, y - 31, 'R', blue) +
            arcArrow(x, y, R - 15, -97, -169, teal) +
            caption(278, 39, '正视圆环') +
            vec(269, 106, 269, 63, 'qE', 300, 76, blue) +
            vec(269, 106, 269, 157, 'mg', 301, 151, brick) +
            charge(269, 106, 1, 9) +
            label(276, 190, '另两电荷的合场', gray) +
            label(276, 211, '垂直环面', gray)
          )
        return (
          art +
          charge(x - R, y, 1, 10) +
          vec(x - R, y, x - 12, y, '径向', 76, 94, teal) +
          arrow(x - R, y, x - R, y + 54, brick, 2.3, 8, '5 3') +
          label(49, 186, '切向正向', brick) +
          caption(275, 44, '在 B 点') +
          label(278, 88, '径向  v² / R', teal) +
          label(278, 129, '切向  g − qE / m', brick) +
          label(278, 184, '两分量互相垂直', gray)
        )
      },
      [
        [
          '在环面内算功',
          tex`两点电荷的合场垂直环面，沿环运动时不做功。从 $A$ 到 $B$ 下降 $R$，所以 $v_B^2=v_0^2+2(g-qE/m)R$。`,
        ],
        [
          '合成加速度',
          tex`取竖直向下为切向正向。切向加速度 $a_t=g-qE/m$ 可正可负，也可能为零。径向加速度 $a_n=v_B^2/R$ 指向圆心。合加速度大小为 $\sqrt{a_n^2+a_t^2}$。`,
        ],
      ],
      224
    )

    examFigure(
      'P2024-海南-12',
      '两等量负电荷连线上的 N 与中垂线上的 M',
      (i) => {
        const x = 180,
          y = 142,
          a = 99
        if (!i)
          return (
            dash(x - a, y, x + a, y) +
            dash(x, 16, x, y, gray) +
            charge(x - a, y, -1, 13) +
            charge(x + a, y, -1, 13) +
            label(x - a, y - 22, 'P₁') +
            label(x + a, y - 22, 'P₂') +
            mark(x, y, 'O', -12, 21) +
            mark(x + 23, y, 'N', 10, 19) +
            mark(x, y - a, 'M', 16, 3) +
            dim(x - a, 186, x + a, 186, gray) +
            label(x, 207, '2r') +
            dim(146, y - a, 146, y, gray) +
            label(131, 98, 'r') +
            dim(x, 117, x + 23, 117, teal) +
            label(x + 11, 106, 'x', teal) +
            tag(275, 76, 'x 远小于 r', teal, 14, 123, fog)
          )
        if (i === 1) {
          const X = (s) => 54 + 109 * s,
            Y = (s) => 164 - (153 * 2 * s) / (1 + s * s) ** 1.5
          const t = 1 / sqrt(2)
          return (
            axis(54, 164, 327, 20, 'y', 'E') +
            label(40, 182, 'O') +
            curve((s) => [X(s), Y(s)], 0, 2.35, teal, 2.7, 90) +
            dash(X(t), Y(t), X(t), 164, teal) +
            dash(X(1), Y(1), X(1), 164, brick) +
            mark(X(t), Y(t), '最大', 0, -13, teal) +
            mark(X(1), Y(1), 'M', 20, -6, brick) +
            label(X(1), 184, 'r', brick) +
            label(X(t) - 9, 184, 'r / √2', teal) +
            arrow(X(1) + 18, 55, X(2.17), 55, blue) +
            label(X(1.65), 35, '电子远离 O', blue) +
            stripe('过 M 后，距离增大，场强减小', 209)
          )
        }
        const A = (s) => x + 390 * s,
          B = (s) => 110 + 94 * ((1 - s) ** -2 - (1 + s) ** -2)
        return (
          axis(x, 110, 329, 17, 'x', 'F', 200, 26) +
          l(A(-0.215), 110 - 376 * 0.215, A(0.215), 110 + 376 * 0.215, gray, 1.6, '5 4') +
          curve((s) => [A(s), B(s)], -0.208, 0.208, blue, 2.6, 100) +
          label(x - 16, 129, 'O') +
          label(75, 29, '回复力') +
          label(258, 42, '近原点近似直线', gray) +
          mark(A(0.115), B(0.115), 'N', 17, -4, blue) +
          dash(A(0.115), 110, A(0.115), B(0.115), blue) +
          label(75, 161, 'x 为负') +
          label(75, 184, '力向右', teal) +
          label(302, 152, 'x 为正') +
          label(302, 177, '力向左', teal)
        )
      },
      [
        [
          '沿中垂线',
          tex`令 $y$ 为到 $O$ 的距离。合成两个场得 $E=2kqy/(r^2+y^2)^{3/2}$。其导数的正负由 $r^2-2y^2$ 决定，在 $y=r/\sqrt2$ 处取最大值 $4\sqrt3 kq/(9r^2)$。电子从 $M$ 静止释放，向外运动，加速度大小一直减小。`,
        ],
        [
          '沿两电荷连线',
          tex`改用向右为正的坐标 $x$。电子所受合力为 $keq[(r+x)^{-2}-(r-x)^{-2}]$。当 $|x|\ll r$，$F\approx-4keqx/r^3$，方向总指向中点，近似做简谐运动。`,
        ],
      ],
      225
    )

    examFigure(
      'P2024-福建-11',
      '圆上八个等分点的电性和圆内 M、N 两点',
      (i) => {
        const x = 125,
          y = 111,
          a = 80
        let art =
          arc(x, y, a, 0, 360, gray, 1.7, '4 4') +
          dash(x - a, y, x + a, y, gray) +
          rep(8, (j) => {
            const deg = -90 - 45 * j
            return (
              charge(...xy(x, y, a, deg), j === 6 && i === 0 ? -1 : 1, 10) +
              label(...xy(x, y, a + 20, deg).map((z, j) => z + 5 * j), 'ABCDEFGH'[j])
            )
          })
        if (!i)
          return (
            art +
            mark(x, y, 'O', 0, -11) +
            mark(x - a / 2, y, 'M', 0, -11) +
            mark(x + a / 2, y, 'N', 0, -11) +
            arcArrow(x, y, a / 2, 180, 0, teal) +
            caption(293, 49, '半径 R') +
            caption(293, 94, 'G 带 −Q', blue) +
            caption(293, 136, '其余带 +Q', brick) +
            label(291, 180, 'M、N 为中点', gray)
          )
        if (i === 1)
          return (
            art +
            rep(8, (j) => arrow(x, y, ...xy(x, y, 44, -90 - 45 * j), teal, 2.2, 7)) +
            point(x, y, ink) +
            caption(290, 49, '先补成') +
            caption(290, 82, '八个 +Q', brick) +
            label(290, 136, '圆心场强抵消', teal)
          )
        return (
          arc(x, y, a, 0, 360, gray, 1.6, '4 4') +
          dash(x - a, y, x + a, y) +
          charge(x + a, y, -1, 12) +
          label(x + a, y - 22, '−2Q', blue) +
          vec(x, y, x + 53, y, 'E', x + 22, y - 19, teal) +
          mark(x, y, 'O', 0, 22) +
          mark(x - a / 2, y, 'M', 0, -11) +
          mark(x + a / 2, y, 'N', 0, 22) +
          dim(x - a / 2, 62, x + a, 62, gray) +
          label(x + a / 4, 50, '3R / 2', gray) +
          dim(x + a / 2, 160, x + a, 160, blue) +
          label(x + (3 * a) / 4, 181, 'R / 2', blue) +
          caption(287, 53, '再叠加') +
          caption(287, 93, 'G 处 −2Q', blue) +
          caption(287, 135, 'N 的电势') +
          caption(287, 162, '更低', blue)
        )
      },
      [
        [
          '构造对称分布',
          tex`暂把 $G$ 处的电荷也换成 $+Q$。八个电荷在圆心的场强两两抵消。由对称性，$M$、$N$ 在这组电荷作用下的电势相等。`,
        ],
        [
          '补回差额',
          tex`再在 $G$ 叠加 $-2Q$，等效为原分布。$O$ 处场强为 $2kQ/R^2$，指向 $G$。$N$ 离负电荷更近，故 $\varphi_M>\varphi_N$，正试探电荷由 $M$ 至 $N$ 时电场力做正功。`,
        ],
      ],
      225
    )
  }

  {
    examFigure(
      'P2024-贵州-7',
      '直径端点 A、B 有电荷，C 处合场沿切线',
      (i) => {
        const x = 129,
          y = 107,
          R = 85,
          u = x - R / 2,
          v = y - (R * sqrt(3)) / 2
        if (i === 2) {
          const x = 76,
            y = 136,
            d = 48,
            a = xy(x, y, d * sqrt(3), -60),
            b = xy(x, y, d, 30),
            end = xy(x, y, 2 * d, -30)
          return (
            dash(...xy(x, y, 64, 150), ...xy(x, y, 151, -30), gray) +
            dash(...a, ...end, teal) +
            dash(...b, ...end, blue) +
            right(x, y, -60, 12) +
            vec(x, y, ...a, 'A 的场', 91, 49, teal) +
            vec(x, y, ...b, 'B 的场', 153, 172, blue) +
            vec(x, y, ...end, '合场', 184, 99, brick) +
            mark(x, y, 'C', -17, -5) +
            arc(x, y, 35, -60, -30, gray) +
            label(120, 93, '30°', gray) +
            caption(262, 31, '取一种切向') +
            caption(278, 80, '场强大小比') +
            label(278, 110, '√3 ∶ 1', teal) +
            caption(278, 151, '距离平方比') +
            label(278, 180, '1 ∶ 3', blue)
          )
        }
        return (
          o(x, y, R, 'none', light, 2.4) +
          dash(x - R, y, x + R, y, gray) +
          dash(u, v, x + R, y, gray) +
          (i
            ? l(x - R, y, u, v, teal, 2) +
              right(u, v, 30, 12) +
              label(46, 68, 'r', teal) +
              label(169, 66, '√3 r', teal) +
              dim(x - R, 151, x + R, 151) +
              label(x, 170, '2r')
            : dash(...xy(u, v, 74, 150), ...xy(u, v, 44, -30), teal, 1.8)) +
          metal(x - R, y, 11) +
          metal(x + R, y, 11) +
          label(25, y + 24, 'A') +
          label(x + R + 15, y + 20, 'B') +
          mark(u, v, 'C', -10, -11) +
          mark(x, y, 'O', 0, 19) +
          arc(x + R, y, 39, 180, 210) +
          label(158, 97, '30°') +
          caption(286, 48, i ? '直径对直角' : 'C 点合场') +
          caption(286, 81, i ? '∠ACB = 90°' : '沿切线', teal)
        )
      },
      [
        [
          '先求两条弦',
          tex`直径所对的圆周角为直角。以圆半径 $r$ 为单位，由 $30^\circ$ 角可知 $AC=r$、$BC=\sqrt3 r$，两个分场互相垂直。`,
        ],
        [
          '分解切向合场',
          tex`切线与 $AC$ 成 $30^\circ$ 角，故 $E_A/E_B=\sqrt3$。把两个场同时反向，比值不变。再乘距离平方比，$q_A/q_B=\sqrt3\,AC^2/BC^2=\sqrt3/3$。`,
        ],
      ],
      208
    )

    examFigure(
      'P2025-河南-4',
      '匀强电场中等边三角形 abc 三个顶点的电势',
      (i) => {
        const x = 166,
          y = 36,
          d = 84,
          h = d * sqrt(3)
        const a = [x, y],
          b = [x - d, y + h],
          c = [x + d, y + h],
          m = [x + d / 2, y + h / 2]
        let art =
          edgePath([a, b, c], gray, 1.9, white) +
          mark(...a, 'a · 6 V', 0, -13, brick) +
          mark(...b, 'b · 4 V', -28, 20, teal) +
          mark(...c, 'c · 2 V', 28, 20, blue)
        if (!i) return art + caption(285, 63, '匀强电场') + label(283, 94, '平行于纸面', gray)
        if (i === 1)
          return (
            art +
            l(...b, ...m, teal, 2.7) +
            mark(...m, '4 V', 29, -3, teal) +
            [1, 3].map((j) => g(x + (d * j) / 4, y + (h * j) / 4, l(-7, 0, 7, 0, ink, 1.9), -30)).join('') +
            label(153, 129, '等势线', teal) +
            label(283, 48, '取 ac 中点', gray)
          )
        return (
          art +
          dash(...b, ...xy(...m, 95, -30), teal, 2) +
          right(...m, 60, 13, teal) +
          vec(...a, x + d * 0.92, y + h * 0.92, 'E', 193, 69, brick) +
          arrow(58, 36, 58 + d * 0.72, 36 + h * 0.72, brick) +
          arrow(250, 62, 250 + d * 0.72, 62 + h * 0.72, brick) +
          label(299, 47, '电势降低', brick)
        )
      },
      [
        [
          '插入一个等势点',
          tex`匀强电场中沿直线电势均匀变化，$ac$ 的中点电势为 $(6+2)/2=4\,\mathrm V$。连它与 $b$，得到一条等势线。`,
        ],
        [
          '过 a 作垂线',
          tex`等边三角形的中线垂直对边。电场方向又垂直等势线，故与 $ac$ 平行。从 $6\,\mathrm V$ 一端指向 $2\,\mathrm V$ 一端，即由 $a$ 指向 $c$。`,
        ],
      ],
      217
    )

    examFigure(
      'P2025-湖北-10',
      '正五边形顶点按顺时针依次带 q 至 5q',
      (i) => {
        const x = 148,
          y = 115,
          a = 78
        if (i === 2) {
          const x = 174,
            y = 115
          const pair = (n, theta, c) => {
            const length = n * 34,
              u = x - length * cos(rad(theta)),
              v = length * sin(rad(theta))
            return (
              arrow(x, y, u, y - v, c, 2.7, 9) +
              arrow(x, y, u, y + v, c, 2.7, 9) +
              dash(u, y - v, u, y + v, c) +
              label(u - 8, y - v - 6, n === 1 ? '18°' : '54°', c)
            )
          }
          return (
            arrow(x, y, 11, y, ink, 1.5, 7) +
            arrow(x, 201, x, 18, ink, 1.5, 7) +
            pair(1, 18, teal) +
            pair(2, 54, plum) +
            arrow(x, y, x - 68 * (cos(rad(18)) + 2 * cos(rad(54))), y, brick, 3.3) +
            mark(x, y, 'O', 14, 21) +
            label(56, 146, '合场', brick) +
            caption(268, 38, '横向分量') +
            caption(268, 74, '2 cos 18°', teal) +
            caption(268, 106, '4 cos 54°', plum) +
            caption(268, 142, '全部向左', brick) +
            label(274, 189, '单位 kq/R²', gray)
          )
        }
        const pts = Array.from({ length: 5 }, (_, j) => xy(x, y, a, 126 + 72 * j))
        return (
          axis(x, y, 274, 11, 'x', 'y', 205, 20) +
          edgePath(pts, gray, 1.4, 'none', true, '5 4') +
          (i ? '' : dash(x, y, ...pts[4], gray) + label(185, 146, 'R', gray)) +
          mark(x, y, 'O', -15, 23) +
          pts
            .map(([u, v], j) => {
              const q = i ? j - 2 : j + 1,
                s = q ? (q < 0 ? '−' : i ? '+' : '') + (abs(q) > 1 ? abs(q) : '') + 'q' : '0'
              return (
                charge(u, v, q, 11) +
                label(
                  u + [0, -28, 26, 27, 0][j],
                  v + [30, 5, 5, 5, 30][j],
                  s,
                  q < 0 ? blue : q ? brick : gray
                )
              )
            })
            .join('') +
          (i
            ? caption(289, 38, '各减去 3q') +
              label(289, 165, '中心合场', teal) +
              label(289, 190, '保持不变', teal)
            : '')
        )
      },
      [
        [
          '扣去对称部分',
          tex`五个顶点都放 $3q$，在中心产生的合场由旋转对称性知为零。原分布减去这一组，中心场强不变，剩下两对等量异号电荷。`,
        ],
        [
          '只加水平分量',
          tex`每对场强的竖直分量抵消，水平分量都向左。按图中两种夹角投影，合场沿 $x$ 轴负方向，大小 $2kq(\cos18^\circ+2\cos54^\circ)/R^2$。`,
        ],
      ],
      222
    )

    examFigure(
      'P2025-贵州-5',
      'A 是两正电荷的中点，BN 等于 AN',
      (i) => {
        const m = 60,
          x = 166,
          n = 272,
          y = 158,
          v = 52
        let art =
          charge(m, y, 1, 12) +
          charge(n, y, 1, 12) +
          label(m - 25, y + 5, 'M') +
          label(n + 27, y + 4, 'N') +
          dash(m + 12, y, n - 12, y, gray) +
          dash(n, y - 12, n, v, gray) +
          mark(x, y, 'A', 0, 23) +
          mark(n, v, 'B', 16, 6)
        if (!i)
          return (
            art +
            dim(m, 200, n, 200) +
            label(x, 205, 'L') +
            label(x + 56, y - 9, 'L / 2') +
            label(n + 25, 111, 'L / 2') +
            caption(119, 60, '两电荷均为 +q')
          )
        if (i === 1)
          return (
            art +
            fieldArrow(x, y, [[m, y, 1]], 43 * 106 ** 2, rust) +
            fieldArrow(x, y, [[n, y, 1]], 43 * 106 ** 2, blue) +
            fieldArrow(n, v, [[m, y, 1]], 43 * 106 ** 2, rust) +
            fieldArrow(n, v, [[n, y, 1]], 43 * 106 ** 2, blue) +
            label(135, 118, 'A 处反向等大', teal) +
            label(126, 42, 'B 处方向不同', blue) +
            stripe('两场只在 A 处抵消', 207, pine, 201)
          )
        return (
          art +
          dash(m, y, n, v, brick, 1.8) +
          l(m + 12, y, x - 4, y, brick, 2.1) +
          arc(n, y, 106, 180, 270, teal, 1.9, '5 3') +
          label(130, 108, 'BM', brick) +
          label(114, 181, 'AM', brick) +
          caption(101, 29, '到 N 等距', teal) +
          caption(105, 68, 'BM 更长', brick) +
          caption(255, 201, 'A 处电势更高', teal)
        )
      },
      [
        [
          '叠加场强矢量',
          tex`在 $A$ 处，两等量正电荷的场强等大反向，故 $E_A=0$。$B$ 在连线外，两个分场不可能反向抵消，故 $E_B>E_A$。`,
        ],
        [
          '比较电势标量',
          tex`$AN=BN$，来自 $N$ 的电势相同。由三角形两边之和大于第三边，$BM>MN-BN=AM$。来自 $M$ 的正电势在 $A$ 更高，故 $\varphi_A>\varphi_B$。`,
        ],
      ],
      222
    )
  }

  examFigure(
    'P2025-陕晋宁青-1',
    '交会、发散、环形与平行的四种场线画法',
    (i) => {
      const flow = (j, x, y) => {
        if (j === 0)
          return g(
            x,
            y,
            arrow(-59, -24, 60, -29, gray, 2, 7) +
              arrow(-59, -12, 59, 28, teal, 2.1, 8) +
              arrow(-59, 20, 59, -4, blue, 2.1, 8) +
              (i ? o(0, 8, 10, 'none', brick, 2.5) : '')
          )
        if (j === 1)
          return g(
            x,
            y,
            [-1, 0, 1].map((k) => arrow(-57, k * 8, 57, k * 32, teal, 2.2, 8)).join('') +
              (i
                ? [-1, 0, 1].map((k) => dash(-95, 0, -57, k * 8, gray)).join('') + charge(-95, 0, 1, 10)
                : '')
          )
        if (j === 2)
          return g(
            x,
            y,
            [19, 34].map((a) => arcArrow(0, 0, a, -90, 270, blue, 2)).join('') +
              (i ? dot(0, -34, 4, brick) : '')
          )
        return g(
          x,
          y,
          [-29, -5, 12, 23, 30].map((v) => arrow(-59, v, 57, v, teal, 2, 7)).join('') +
            (i ? dash(-39, -39, -39, 39, brick, 2) + dash(31, -39, 31, 39, brick, 2) : '')
        )
      }
      if (!i)
        return (
          split(180, 13, 188) +
          l(14, 106, 346, 106, light, 1.3) +
          [0, 1, 2, 3]
            .map(
              (j) =>
                flow(j, j % 2 ? 268 : 91, j > 1 ? 150 : 46) +
                caption(j % 2 ? 268 : 91, j > 1 ? 204 : 98, 'ABCD'[j])
            )
            .join('')
        )
      if (i === 1)
        return (
          split(180, 14, 180) +
          flow(0, 90, 89) +
          flow(2, 270, 89) +
          caption(90, 27, 'A · 交点') +
          caption(270, 27, 'C · 闭环') +
          caption(90, 161, '同一点出现', brick) +
          caption(90, 187, '两个场强方向', brick) +
          caption(270, 161, '沿线电势降低', blue) +
          caption(270, 187, '却回到原点', blue)
        )
      return (
        split(180, 14, 183) +
        flow(3, 88, 100) +
        flow(1, 298, 100) +
        caption(88, 26, 'D · 平行线') +
        caption(270, 26, 'B · 发散线') +
        label(89, 164, '红虚线为等势线', brick) +
        label(89, 191, '上下应等密', brick) +
        label(271, 164, '向后延长', teal) +
        label(271, 191, '可来自正点电荷', teal)
      )
    },
    [
      [
        '查交叉和闭合',
        tex`场强非零处，电场线的切向唯一，A 的两线不能相交。沿静电场线电势持续降低，走一圈不可能回到原电势，因此 C 也不成立。`,
      ],
      [
        '查间距',
        tex`D 中两条竖虚线各自等势。沿水平方向同样长的距离对应同一电势差，上下疏密却不同。B 的射线能对应同一正点电荷的场。`,
      ],
    ],
    218
  )

  {
    examFigure(
      'P2026-天津-8',
      '正电荷由 A 点静止释放，负电圆环固定在 O 的周围',
      (i) => {
        const x = 121,
          y = 78,
          R = 85
        if (i === 2) {
          const F = (z) => z / (1 + z * z) ** 1.5
          const X = (z) => 42 + 105 * z,
            Y = (z) => 157 - 290 * F(z)
          return (
            axis(42, 157, 326, 20, 'z', 'F') +
            mark(42, 157, 'O', -13, 20) +
            curve((z) => [X(z), Y(z)], 0, 2.56, teal, 2.7, 96) +
            point(X(1 / sqrt(2)), Y(1 / sqrt(2)), teal) +
            arrow(264, 49, 157, 49, brick, 2.2, 8) +
            label(204, 34, '向圆心靠近', brick) +
            caption(103, 27, '力的大小', teal) +
            label(274, 184, '到 O 的距离', gray) +
            stripe('在 O 处合力为零，动能最大', 214)
          )
        }
        let art =
          copperLoop(x, y, R, 26) +
          dash(x, 14, x, 201, gray) +
          rep(8, (j) => charge(x + R * cos((j * PI) / 4), y + 26 * sin((j * PI) / 4), -1, 7)) +
          mark(x, y, 'O', -16, 4) +
          mark(x, y + 97, 'A', -22, 6)
        if (!i)
          return (
            art +
            charge(x, y + 97, 1, 12) +
            caption(278, 52, '均匀带负电') +
            caption(263, 153, '正电荷 q') +
            label(263, 184, '从静止释放', teal)
          )
        const k = 0.47
        return (
          art +
          [-1, 1]
            .map(
              (j) =>
                dash(x, y + 72, x + j * R, y, gray) +
                arrow(x, y + 72, x + j * R * k, y + 72 * (1 - k), rust, 2.3) +
                dash(x + j * R * k, y + 72 * (1 - k), x, y + 72 - 144 * k, gray)
            )
            .join('') +
          arrow(x, y + 72, x, y + 72 - 144 * k, teal, 2.8) +
          charge(x, y + 72, 1, 11) +
          caption(279, 77, '合力指向 O', teal) +
          caption(275, 146, '沿轴做正功', brick)
        )
      },
      [
        [
          '配对小段',
          tex`取直径两端等量的小段。对正试探电荷的两个吸引力，垂直轴的分量抵消，沿轴分量都朝 $O$。电场力与位移同向，动能增加。`,
        ],
        [
          '看圆心附近',
          tex`以 $z$ 表示轴上到圆心的距离。环半径为 $R$，总电荷量大小为 $Q$ 时，$F=kQqz/(R^2+z^2)^{3/2}$。起点远近未定，加速度未必一路减小。到达 $O$ 时力为零，电势仍为负。`,
        ],
      ],
      230
    )

    function probe(x, y) {
      return g(
        x,
        y,
        panel(-33, 67, 66, 14, 'slate') +
          panel(-21, 39, 42, 33, 'slate') +
          panel(-8, 13, 16, 32, 'sand') +
          panel(-13, 13, 26, 8, 'ochre') +
          r(-15, 45, 30, 15, ink) +
          r(-11, 48, 22, 8, mint) +
          rep(4, (j) => r(-10 + 6 * j, 54 - j, 3, j + 2, teal)) +
          charge(0, 0, 1, 18)
      )
    }
    function drone(x, y) {
      return g(
        x,
        y,
        crisp(
          r(-45, -4, 90, 6, ink) +
            r(-42, -3, 85, 2, light) +
            rep(2, (j) =>
              g(
                j ? 36 : -36,
                0,
                r(-5, -11, 10, 15, ink) +
                  r(-3, -8, 6, 6, sea) +
                  r(-20, -12, 40, 3, gray) +
                  r(-14, -15, 15, 3, light) +
                  r(0, -16, 10, 2, ice)
              )
            )
        ) +
          panel(-20, -11, 40, 23, 'jade') +
          panel(-10, 9, 20, 11, 'slate') +
          ball(0, 15, 6, 'azure') +
          r(-12, -3, 7, 4, sun) +
          r(5, -3, 7, 4, peach)
      )
    }
    examFigure(
      'P2026-河北-2',
      '飞行器接近地面探头，探头感应出正电荷',
      (i) => {
        if (!i)
          return (
            shelf(21, 187, 339) +
            probe(103, 106) +
            drone(253, 44) +
            arrow(197, 46, 148, 76, gray, 2.2, 7, '4 3') +
            label(109, 49, '飞行器靠近', gray) +
            label(244, 120, '静电探测器', teal) +
            label(244, 156, '探头带正电', brick)
          )
        if (i === 1)
          return (
            probe(90, 103) +
            shelf(27, 184, 156) +
            dash(108, 103, 198, 103, light) +
            vec(201, 103, 297, 103, 'F', 252, 86, brick) +
            charge(201, 103, 1, 12) +
            label(203, 134, '试探电荷', brick) +
            label(182, 37, '只看感应正电荷产生的场', teal)
          )
        return (
          caption(181, 24, '用正点电荷示意局部方向') +
          rep(12, (j) => arrow(...xy(119, 117, 14, 30 * j), ...xy(119, 117, 78, 30 * j), teal, 2.1, 8)) +
          charge(119, 117, 1, 16) +
          label(276, 85, '电场线', teal) +
          label(276, 117, '从正电荷出发', brick) +
          label(276, 155, '向外发散', teal)
        )
      },
      [
        [
          '放正试探电荷',
          tex`电场方向按正试探电荷所受静电力的方向规定。在感应正电荷形成的电场中，正试探电荷受到排斥。`,
        ],
        [
          '顺着箭头读',
          tex`电场线从正电荷出发。这里把一小处正电荷简化为点电荷，只表示箭头朝向。静电场线不会闭合，在场强非零处也不会相交。`,
        ],
      ],
      207
    )

    examFigure(
      'P2026-河南-2',
      '正试探电荷在两点电荷之间受到的力随位置变化',
      (i) => {
        // Only signs, ordering and the plotted interval matter. The horizontal
        // crossing is deliberately unnumbered, as in the original problem.
        const x = 169,
          y = 123,
          u = x + (144 * (sqrt(2) - 1)) / (sqrt(2) + 1)
        if (i < 2) {
          const X = (t) => x + 144 * t,
            Y = (t) => y - 12 * (2 / (1 + t) ** 2 - 1 / (1 - t) ** 2)
          let art =
            axis(x, y, 307, 15, 'x', 'F', 178, 35) +
            label(x - 13, y + 20, 'O') +
            curve((t) => [X(t), Y(t)], -0.5, 0.5, teal, 2.8, 100) +
            dash(X(-0.5), Y(-0.5), X(-0.5), y, gray) +
            dash(X(0.5), Y(0.5), X(0.5), y, gray) +
            label(X(-0.5), y + 24, '−a / 2') +
            label(X(0.5), y - 9, 'a / 2')
          if (!i)
            return art + label(262, 36, '图线仅示趋势', gray) + stripe('M 位于 −a，N 位于 a', 201, gray, 230)
          return (
            art +
            mark(u, y, '零场点', 25, -30, brick) +
            dash(u, y, u + 7, 101, brick) +
            dim(25, 180, 313, 180, gray) +
            point(25, 180, teal) +
            point(313, 180, teal) +
            point(x, 180, gray) +
            point(u, 180, brick) +
            dash(u, y + 3, u, 180, brick) +
            label(25, 205, 'M') +
            label(313, 205, 'N') +
            label(177, 205, '更靠近 N', brick)
          )
        }
        return (
          caption(180, 25, '回到等距的原点 O') +
          dash(55, 106, 305, 106) +
          charge(55, 106, 1, 14) +
          charge(305, 106, 1, 14) +
          label(55, 80, 'M') +
          label(305, 80, 'N') +
          vec(180, 106, 261, 106, 'M 的场', 226, 84, brick) +
          vec(180, 106, 139.5, 106, 'N 的场', 129, 84, blue) +
          mark(180, 106, 'O', 0, 22) +
          vec(180, 160, 220.5, 160, '合场向右', 127, 165, teal) +
          stripe('M 带正电，且电荷量更大', 202, pine, 250)
        )
      },
      [
        [
          '圈出零场点',
          tex`图线过横轴处在 $O$ 右侧，仍在两电荷之间。两分场在此抵消，故场源同号。零场点离 $N$ 更近，按距离平方反比，$|Q_M|>|Q_N|$。`,
        ],
        [
          '用原点定正负',
          tex`在 $O$ 处两电荷等距，$M$ 的场占优势。由图 $F(0)>0$，正试探电荷受力向右，说明左侧的 $M$ 排斥正电荷。箭长仅示大小关系。`,
        ],
      ],
      220
    )
  }

  {
    examFigure(
      'P2026-海南-12',
      '圆上四个等分点的交替电荷和弦中点 M、N',
      (i) => {
        const x = 122,
          y = 112,
          R = 78
        const pts = [-90, 0, 90, 180].map((a) => xy(x, y, R, a))
        const mids = [
          [x + R / 2, y - R / 2],
          [x + R / 2, y + R / 2],
        ]
        let art =
          arc(x, y, R, 0, 360, light, 1.6, '4 4') +
          edgePath(i === 2 ? pts : pts.slice(0, 3), gray, 1.6, 'none', i === 2, '4 4') +
          pts
            .map(
              ([u, v], j) =>
                charge(u, v, j % 2 ? -1 : 1, 11) +
                label(u + [0, 23, 0, -22][j], v + [-17, 4, 23, 4][j], 'abcd'[j])
            )
            .join('')
        if (i === 1)
          return (
            art +
            rep(4, (j) => arrow(x, y, ...xy(x, y, 48, j * 90), j % 2 ? brick : blue, 2.6)) +
            mark(x, y, 'O', -17, 18) +
            caption(285, 64, 'a、c 同为正', brick) +
            caption(285, 104, 'b、d 同为负', blue) +
            tag(281, 161, '圆心合场为零', teal, 14, 134, fog)
          )
        if (i === 2)
          art +=
            dash(x - 65, y + 65, x + 65, y - 65, teal, 1.9) +
            dash(x - 65, y - 65, x + 65, y + 65, plum, 1.9) +
            right(...mids[0], 45, 8, teal) +
            right(...mids[1], 135, 8, plum) +
            label(280, 51, '两条中垂线', gray) +
            caption(284, 93, 'M 处电势为零', teal) +
            caption(284, 129, 'N 处电势为零', plum) +
            label(283, 177, 'O 处也为零', gray)
        else
          art +=
            dash(x, y - R + 12, x, y + R - 12) +
            dash(x - R + 12, y, x + R - 12, y) +
            caption(280, 69, '四个等分点') +
            caption(280, 112, '电荷量等大') +
            label(282, 155, 'M、N 为中点', gray)
        return (
          art +
          mark(x, y, 'O', -15, 6) +
          mids.map(([u, v], j) => mark(u, v, 'MN'[j], 17, j ? 17 : -8)).join('')
        )
      },
      [
        [
          '在圆心加矢量',
          tex`位于同一直径两端的两个同号电荷在 $O$ 处产生等大反向的场。两组各自抵消，所以 $E_O=0$。`,
        ],
        [
          '过中点配异号',
          tex`$M$ 同时在 $ab$ 和 $cd$ 的中垂线上，每对等量异号电荷的电势贡献都抵消。$N$ 处改配 $bc$、$da$，结果相同。取无穷远为零电势点，则 $\varphi_M=\varphi_N=\varphi_O=0$。`,
        ],
      ],
      227
    )

    examFigure(
      'P2026-福建-10',
      '长方形四角的等量异号电荷和中心法线上的点 P',
      (i) => {
        if (i < 2) {
          const pts = [
            [293, 113],
            [121, 113],
            [67, 179],
            [239, 179],
          ]
          let art =
            edgePath(pts, gray, 1.5, 'none', true, '5 4') +
            dash(180, 146, 180, 24, gray) +
            pts
              .map(
                ([u, v], j) =>
                  charge(u, v, j % 2 ? 1 : -1, 12) + label(u + [20, -20, -20, 20][j], v + 5, 'ABCD'[j])
              )
              .join('') +
            mark(180, 146, 'O', -13, 13) +
            mark(207, 113, 'M', 17, -8) +
            charge(180, 24, 1, 10) +
            label(202, 28, 'P')
          if (!i)
            return (
              art +
              label(146, 72, '2a', teal) +
              label(61, 145, '√3 a') +
              label(257, 101, '2a') +
              tag(180, 214, 'OP 垂直于矩形平面', gray, 14, 204)
            )
          return (
            edgePath(
              [
                [207, 113],
                [207, 15],
                [153, 81],
                [153, 179],
              ],
              teal,
              1.4,
              ice
            ) +
            art +
            dash(180, 24, 121, 113, brick) +
            dash(180, 24, 293, 113, brick) +
            label(272, 54, 'PA = PB', brick) +
            label(80, 48, '两对异号', teal) +
            label(77, 77, '分别等距', teal) +
            stripe('P、M 都在同一中垂面内', 215)
          )
        }
        const x = 115,
          y = 54,
          a = 78
        const corners = [
          [x + a, y],
          [x - a, y],
          [x - a, y + a * sqrt(3)],
          [x + a, y + a * sqrt(3)],
        ]
        const src = corners.map(([u, v], j) => [u, v, j % 2 ? 1 : -1])
        return (
          edgePath(corners, gray, 1.5) +
          dash(x, y, ...corners[2], gray) +
          dash(x, y, ...corners[3], gray) +
          src
            .map(
              ([u, v, q], j) =>
                charge(u, v, q, 11) + label(u + (j === 1 || j === 2 ? -19 : 19), v + 5, 'ABCD'[j])
            )
            .join('') +
          mark(x, y, 'M', 0, -21) +
          label(72, 33, 'a') +
          label(155, 33, 'a') +
          label(136, 119, '2a', gray) +
          arc(x, y, 30, 0, 60, teal) +
          label(148, 76, '60°', teal) +
          g(0, 4, fieldArrow(x, y, [src[0]], 54 * a * a, brick)) +
          g(0, -4, fieldArrow(x, y, [src[1]], 54 * a * a, brick)) +
          fieldArrow(x, y, [src[2]], 54 * a * a, blue) +
          fieldArrow(x, y, [src[3]], 54 * a * a, blue) +
          caption(288, 52, '近侧合力', brick) +
          label(288, 81, '向右 2 份', brick) +
          caption(288, 131, '远侧合力', blue) +
          label(288, 159, '向左 1/4 份', blue) +
          label(180, 214, '每份为 kQq / a²', gray)
        )
      },
      [
        [
          '先看电势',
          tex`平面经过 $P$、$O$、$M$，垂直平分 $AB$ 和 $CD$。在这个面上，成对电荷的电势相互抵消。$P$ 与 $M$ 等势，电场力做功为零。`,
        ],
        [
          '正视矩形',
          tex`近侧 $A$、$B$ 的力都向右。远侧 $C$、$D$ 到 $M$ 均为 $2a$，竖直分量抵消，水平向左。以 $kQq/a^2$ 为单位，合力为 $2-2\times\tfrac14\cos60^\circ=7/4$。两支红箭头错开画出。`,
        ],
      ],
      230
    )
  }
})()
