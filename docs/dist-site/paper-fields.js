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

  function bisect(fn, a, b, n = 32) {
    const low = fn(a)
    for (let j = 0; j < n; j++) {
      const m = (a + b) / 2
      if (low * fn(m) > 0) a = m
      else b = m
    }
    return (a + b) / 2
  }

  function verticalPlate(x, y, h, q) {
    const n = Math.floor(h / 24)
    return (
      panel(x, y, 13, h, q > 0 ? 'clay' : q < 0 ? 'azure' : 'slate') +
      (q ? rep(n, (j) => polarity(x + 6.5, y + ((j + 0.5) * h) / n, q, ink, 3.5)) : '')
    )
  }

  // Keep the arrowhead tangent and connected on long-radius arcs.
  function turn(x, y, r, a, b, c = teal, w = 2.2) {
    const d = Math.sign(b - a) * Math.min(abs(b - a) * 0.75, 12 / (r * degree))
    return arc(x, y, r, a, b - d * 0.6, c, w) + arrow(...xy(x, y, r, b - d), ...xy(x, y, r, b), c, w, 7)
  }

  function capacitor(x, y, vertical = false, q = 0, c = ink) {
    return (
      g(
        x,
        y,
        r(-10, -4, 20, 8, '#f5faf7') +
          l(-18, 0, -7, 0, c, 2.2) +
          l(7, 0, 18, 0, c, 2.2) +
          [-1, 1].map((d) => l(d * 7, -19, d * 7, 19, c, 2.6)).join(''),
        vertical ? 90 : 0
      ) +
      (q
        ? [-1, 1]
            .map((d) =>
              polarity(
                x + (vertical ? 12 : d * 17),
                y + (vertical ? d * 17 : -12),
                -d * q,
                -d * q > 0 ? brick : blue,
                4
              )
            )
            .join('')
        : '')
    )
  }
  function led(x, y, right = true, on = false) {
    const c = on ? brick : ink
    return g(
      x,
      y,
      r(-10, -13, 20, 26, ivory) +
        p('M-9 -12L9 0L-9 12Z', c, 2, on ? sun : white) +
        l(9, -12, 9, 12, c, 2) +
        rep(2, (j) => arrow(-6 + 8 * j, -15, 2 + 8 * j, -26, c, 1.7, 6)),
      right ? 0 : 180
    )
  }
  function knife(x, y, closed = false, w = 37, c = ink) {
    return l(x, y, x + w, y - (closed ? 0 : 18), c, 2.3) + terminal(x, y, c) + terminal(x + w, y, c)
  }

  // A measured plot uses a single map for the ticks, observations and
  // construction lines. A graph may start at a nonzero ordinate.
  function chart(xMax, yMax, xTitle, yTitle, xTicks, yTicks, options = {}) {
    const { left = 48, right = 292, top = 41, bottom = 169, xMin = 0, yMin = 0 } = options
    const x = (q) => left + ((q - xMin) * (right - left)) / (xMax - xMin),
      y = (q) => bottom - ((q - yMin) * (bottom - top)) / (yMax - yMin)
    const markAt = (a, b, c = brick, s = 3.3) => dot(x(a), y(b), s, c)
    const seg = (a, b, u, v, c = teal, w = 2.6, d = 'none') => l(x(a), y(b), x(u), y(v), c, w, d)
    const sx = (q) => (typeof q === 'number' ? q : q[0]),
      st = (q) => (typeof q === 'number' ? String(q) : q[1])
    const axes =
      xTicks
        .map(
          (v) =>
            l(x(sx(v)), top, x(sx(v)), bottom, line, 1) +
            l(x(sx(v)), bottom, x(sx(v)), bottom - 5, ink, 1.3) +
            t(x(sx(v)), bottom + 20, st(v), gray, 13)
        )
        .join('') +
      yTicks
        .map(
          (v) =>
            l(left, y(sx(v)), right, y(sx(v)), line, 1) +
            l(left, y(sx(v)), left + 5, y(sx(v)), ink, 1.3) +
            t(left - 7, y(sx(v)) + 4, st(v), gray, 13, 'end')
        )
        .join('') +
      axis(left, bottom, right + 17, top - 13, '', '') +
      t(left - 25, 19, yTitle, ink, 14, 'start') +
      t(350, bottom + 5, xTitle, ink, 14, 'end')
    return { axes, x, y, seg, markAt }
  }
  function slide(x, y, u, w, c = ink, h = 28) {
    return res(x, y, '', w, c) + arrow(u, y - h, u, y - 12, c, 2.2, 7)
  }
  function micrometer(mm, n, show = false) {
    // Detail of a standard 0.5 mm/turn sleeve. mm is the last visible
    // half-millimetre mark and n is the reading in 0.01 mm steps.
    const z = (mm < 1 ? 110 : 57) - Math.max(0, Math.floor(mm - 3)) * 40,
      x = z + mm * 40,
      d = x + n * 0.4 + (n < 4 ? 3 : 0),
      b = 102
    const a = Math.floor(n)
    return (
      panel(19, 47, d, 110, 'slate') +
      r(29, 55, d - 23, 94, ice) +
      l(29, b, d, b, ink, 1.7) +
      rep(Math.round(mm * 2) + 1, (j) => {
        const u = z + j * 20
        if (u < 38) return ''
        return (
          l(
            u,
            b,
            u,
            b + (j % 2 ? 17 : -22),
            show && abs(u - x) < 0.1 ? brick : ink,
            show && abs(u - x) < 0.1 ? 2.8 : 1.8
          ) + (j % 2 ? '' : t(u, b - 27, String(j / 2), ink, 13))
        )
      }) +
      panel(d, 27, 337 - d, 148, 'slate') +
      r(d + 2, 35, 82, 131, ivory) +
      rep(17, (j) => {
        const k = a + j - 8,
          v = b + (n - k) * 7,
          idx = (k + 50) % 50
        return (
          l(d + 2, v, d + (idx % 5 ? 23 : 38), v, show && abs(v - b) < 3.5 ? brick : ink, 1.5) +
          (idx % 5 ? '' : t(d + 56, v + 4, String(idx), ink, 13))
        )
      }) +
      rep(Math.max(0, Math.floor((337 - d - 94) / 8)), (j) => r(d + 90 + 8 * j, 42, 3, 116, light)) +
      (show ? dash(d - 17, b, d + 47, b, brick, 2, '3 3') + label(x - 22, 141, round(mm) + ' mm', brick) : '')
    )
  }

  // Each vernier step is exactly (N−1)/N mm. Zooming into the portion
  // that straddles the two relevant marks preserves their alignment.
  function vernier(mm, k, N, i, uniform = 15, x0 = 88, offset = 3) {
    const x = x0 + (uniform * k) / N,
      dp = (uniform * (N - 1)) / N,
      y = 96
    const left = Math.min(offset, Math.floor((x0 - 28) / uniform)),
      n = Math.floor((329 - x0) / uniform)
    const scale = i === 1 ? teal : i === 2 ? brick : ink
    const lo = N === 50 ? 5 : N === 20 ? 2 : 1
    return (
      panel(13, 27, 334, 76, 'slate') +
      r(20, 34, 320, 62, ice) +
      rep(left + n + 1, (h) => {
        const u = x0 + (h - left) * uniform,
          q = mm + h - left
        const focus = (i === 1 && q === mm) || (i === 2 && q === mm + k),
          c = focus ? scale : ink
        return (
          l(u, y, u, y - (q % 5 ? 21 : 32), c, focus ? 2.5 : 1.25) +
          (q % 5 === 0 ? t(u, 54, String(q), ink, 13) : '')
        )
      }) +
      panel(x - 23, y, 366 - x, 65, 'slate') +
      r(x - 17, y + 2, 353 - x, 55, ivory) +
      rep(Math.min(N, Math.floor((330 - x) / dp)) + 1, (h) => {
        const u = x + h * dp,
          focus = (i === 1 && !h) || (i === 2 && h === k),
          c = focus ? scale : ink
        return (
          l(u, y, u, y + (h % lo ? 16 : 25), c, focus ? 2.5 : 1.25) +
          (h % lo === 0 ? t(u, 142, String(h / lo), c, 13) : '')
        )
      }) +
      label(34, 20, 'mm', gray) +
      (i === 1
        ? arrow(x, 176, x, 146, teal) + label(174, 20, '零线左边是 ' + mm + ' mm', teal)
        : i === 2
          ? arrow(x + k * dp, 174, x + k * dp, 146, brick) + label(188, 20, '对齐第 ' + k + ' 格', brick)
          : label(187, 20, N + ' 分度游标局部图')) +
      label(179, 193, '每小格 ' + round(1 / N, 3) + ' mm', gray)
    )
  }

  function dcRight(x, y) {
    return (
      r(x - 14, y - 6, 28, 12, '#f5faf7') +
      l(x + 5, y - 15, x + 5, y + 15, ink, 2.5) +
      l(x - 7, y - 8, x - 7, y + 8, ink, 4) +
      l(x - 15, y, x - 7, y, ink, 2.2) +
      l(x + 5, y, x + 15, y, ink, 2.2) +
      t(x + 18, y - 7, '+', brick)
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

  {
    // Electric potential, potential energy and field maps
    examFigure(
      'P2022-天津-2',
      '两点 M、N 位于同一圆周，圆心有正点电荷',
      (i) => {
        const x = 141,
          y = 91,
          r = 68,
          degs = [116, 22]
        let art = arc(x, y, r, 0, 360, i === 1 ? teal : gray, i === 1 ? 3.6 : 1.6, i === 1 ? 'none' : '4 4')
        for (const [j, angle] of degs.entries()) {
          const pt = xy(x, y, r, angle)
          if (i) art += dash(x, y, ...pt, gray)
          if (i === 1) art += label(...xy(x, y, 42, angle + 15), 'r', teal)
          if (i === 2) art += arrow(...pt, ...xy(x, y, r + 42, angle), blue, 2.7)
          art += mark(...pt, 'MN'[j], j ? 8 : -19, j ? -9 : 4)
        }
        art += charge(x, y, 1, 14)
        if (!i) return art + caption(281, 66, '圆心固定') + caption(280, 98, '正点电荷', brick)
        if (i === 1) return art + caption(280, 68, '到圆心等距') + caption(280, 106, '电势相等', teal)
        return (
          art +
          caption(277, 39, '两支场强箭头') +
          caption(277, 75, '等长', blue) +
          caption(277, 103, '方向不同', blue)
        )
      },
      [
        [
          '等半径看电势',
          tex`点电荷周围距离相同的各点等势。$M$、$N$ 到圆心距离同为 $r$，故 $\varphi_M=\varphi_N$。任意试探电荷从 $M$ 到 $N$，电场力总功为零。`,
        ],
        ['再比较场强矢量', tex`两点场强大小都是 $kQ/r^2$，各自沿半径向外。大小相等且方向相同才是相同矢量。`],
      ],
      206
    )

    examFigure(
      'P2022-广东-8',
      '电子在正交电场与磁场中从 M 经过 N 到 P',
      (i) => {
        // Electron in E right, B inward. Parameter s is cyclotron phase.
        const a = 13.3,
          x = 182,
          y = 191
        const at = (s) => [x - a * (1 - cos(s)), y - a * (s - sin(s))]
        const sn = 4.36,
          M = at(0),
          N = at(sn),
          P = at(4 * PI)
        if (i === 2) {
          const X = (t) => 53 + 21 * t,
            Y = (t) => 157 - 59 * (1 - cos(t))
          return (
            axis(53, 157, 336, 23, '', '') +
            label(53, 18, '动能', teal) +
            curve((t) => [X(t), Y(t)], 0, 4 * PI, teal, 2.6, 128) +
            dash(X(sn), Y(sn), X(sn), 157, gray) +
            [
              [0, 'M'],
              [sn, 'N'],
              [4 * PI, 'P'],
            ]
              .map(([t, s]) => mark(X(t), Y(t), s, 0, 179 - Y(t), teal))
              .join('') +
            caption(192, 204, '从 M 到 P 的时间顺序') +
            label(186, 126, '再次静止', gray)
          )
        }
        let art =
          tint(0.62, magnetic(16, 10, 328, 196, false, 8, 5)) +
          rep(3, (j) => arrow(28, 50 + 60 * j, 333, 50 + 60 * j, light, 1.75, 7)) +
          label(320, 42, 'E', teal) +
          label(324, 130, 'B', blue) +
          dash(x, 17, x, 200, gray) +
          curve(at, 0, 4 * PI, plum, 2.7, 180) +
          mark(...M, 'M', 20, 6) +
          mark(...P, 'P', 19, 6) +
          mark(...N, 'N', -16, -5)
        if (!i)
          return (
            art + charge(...M, -1, 8) + label(78, 179, '静止释放', plum) + label(261, 80, 'M、P 等势', teal)
          )
        const vx = -sin(sn),
          vy = cos(sn) - 1
        return (
          art +
          arrow(...N, N[0] - 73, N[1], brick, 2.7) +
          label(63, N[1] + 6, '电场力', brick) +
          arrow(...N, N[0] + vx * 41, N[1] + vy * 41, teal, 2.6) +
          label(219, 55, 'v', teal) +
          arrow(...N, N[0] - vy * 40, N[1] + vx * 40, blue, 2.7) +
          label(269, 165, '磁场力', blue) +
          charge(...N, -1, 8)
        )
      },
      [
        [
          '在 N 处分开两种力',
          tex`磁场力始终垂直于速度，不做功。电子带负电，电场力向左。$N$ 在 $P$ 左侧，沿场向右电势降低，故 $\varphi_N>\varphi_P$。`,
        ],
        [
          '追踪动能',
          tex`电子越偏向左侧，电场力从起点所做的功越多。回到与 $M$ 等势的 $P$ 时累计功为零，动能也为零。两处磁场力均为零，合力大小相同。`,
        ],
      ],
      218
    )

    examFigure(
      'P2022-河北-6',
      '正负两个点电荷与零电势球面的截面',
      (i) => {
        const x = 235,
          y = 112,
          R = 83,
          T = xy(x, y, R, -56)
        const M = x - 2 * R,
          N = x - R / 2
        let art =
          (i === 2 ? dot(x, y, R, ice) : '') +
          arc(x, y, R, 0, 360, i ? teal : gray, i ? 2.2 : 1.5, '5 4') +
          l(23, y, 341, y, gray, 1.6) +
          charge(M, y, 1, 13) +
          charge(N, y, -1, 13) +
          label(M, y - 24, '2q', brick) +
          label(N, y - 24, '−q', blue) +
          label(M, y + 30, 'M') +
          label(N, y + 30, 'N') +
          mark(118, y, 'P', 0, 21) +
          mark(x, y, 'O', 3, 21) +
          mark(...T, 'T', 10, -11) +
          mark(x + R, y, 'S', 7, 21)
        if (!i) return art + caption(106, 36, '球面电势为零')
        if (i === 1)
          return (
            art +
            dash(...T, x, y, teal) +
            dash(...xy(...T, 47, 214), ...xy(...T, 48, 34), gray) +
            right(...T, 34, 11, teal) +
            label(255, 65, '半径', teal) +
            caption(98, 44, '场强垂直球面') +
            label(95, 175, '还要判断指向', gray)
          )
        return (
          art +
          arrow(...T, ...xy(...T, 62, 124), teal, 2.9) +
          label(100, 48, '球外电势为正', brick) +
          label(232, 169, '球内为负', blue) +
          label(314, 72, 'E', teal)
        )
      },
      [
        [
          '先定法线',
          tex`球面等势，场强沿法线，因此 $T$ 处场强沿半径方向。电势为零只说明此处选定的电势值，不能推出场强为零。`,
        ],
        [
          '再定正反',
          tex`球面满足 $2/TM=1/TN$。从球外走到球内，负电荷的电势贡献占优势，电势由正变负。场强指向电势降低的一侧，故在 $T$ 处指向 $O$。`,
        ],
      ],
      214
    )
  }

  {
    examFigure(
      'P2022-浙江（1月）-10',
      '放大一个膜孔上方的两组曲线和 a、b、c 三点',
      (i) => {
        // Orthogonal coordinate lines from the analytic map sin(u+iv).
        // This sketch models the entrance region of one aperture.
        const x = 130,
          y = 150
        const at = (u, v) => [x + 46 * sin(u) * Math.cosh(v), y - 46 * cos(u) * Math.sinh(v)]
        const equip = (v, c, w = 1.65) => curve((u) => at(u, v), -1.32, 1.32, c, w, 70)
        let art =
          rep(2, (j) => {
            const sx = j ? 176 : 14
            return (
              panel(sx, y, 70, 10, 'slate') +
              panel(sx, y + 10, 70, 32, 'sand') +
              panel(sx, y + 42, 70, 10, 'slate')
            )
          }) +
          [-1.14, -0.86, -0.52, -0.2, 0.2, 0.52, 0.86, 1.14]
            .map(
              (u) =>
                curve((v) => at(u, v), 0, 1.68, i ? teal : gray, 1.7, 65) +
                l(...at(u, 0), at(u, 0)[0], 200, i ? teal : gray, 1.7)
            )
            .join('') +
          [0.16, 0.4, 0.78, 1.59].map((v) => equip(v, i ? plum : gray, i ? 2 : 1.7)).join('')
        if (i === 2) art += equip(1.24, brick, 2.3)
        art +=
          mark(...at(-0.86, 1.24), 'a', -14, 4) +
          mark(...at(0, 1.59), 'b', 9, -10) +
          mark(...at(0, 0.78), 'c', 7, -9)
        if (!i)
          return (
            art +
            caption(300, 61, '膜孔上方') +
            label(301, 106, '局部示意', gray) +
            dash(242, 154, 266, 154, gray) +
            label(303, 159, '金属膜', gray) +
            label(303, 190, '绝缘层', gray)
          )
        if (i === 1)
          return (
            art +
            caption(303, 59, '一组穿孔', teal) +
            caption(303, 101, '另一组横跨', plum) +
            label(300, 159, '交点处', gray) +
            label(300, 184, '互相垂直', gray)
          )
        return (
          art +
          label(304, 24, '等势线次序', gray) +
          rep(
            3,
            (j) =>
              l(271, 57 + 47 * j, 343, 57 + 47 * j, j === 1 ? brick : plum, 2) +
              label(307, 61 + 47 * j, ['b', 'a', 'c'][j], j === 1 ? brick : plum)
          ) +
          label(306, 192, 'a 居中间', brick)
        )
      },
      [
        [
          '分开两组线',
          tex`先看原图中与金属面垂直的电场线，再追踪穿过小孔的一组曲线。与它们正交的另一组为等势线。$a$ 落在电场线上，$b$、$c$ 分属两条等势线。`,
        ],
        [
          '过 a 补线',
          tex`补一条经过 $a$ 的等势线，它落在 $b$、$c$ 两条等势线之间。比较电势差的绝对值，$|U_{bc}|>|U_{ac}|$。只看三点的高低不足以比较。`,
        ],
      ],
      215
    )

    examFigure(
      'P2022-海南-9',
      '正带电体外部的电场线与两条虚线等势面',
      (i) => {
        // Trace equipotentials and field lines together. The exterior map
        // z + .29/z + .21/z² preserves their orthogonality.
        const at = (s, t) => {
          const z = Math.exp(s)
          return [
            149 + 55 * ((z + 0.29 / z) * cos(t) + (0.21 / (z * z)) * cos(2 * t)),
            110 + 55 * ((z - 0.29 / z) * sin(t) - (0.21 / (z * z)) * sin(2 * t)),
          ]
        }
        const A = at(0.39, -2.96),
          B = at(0.18, 0.88)
        let art =
          edgePath(
            Array.from({ length: 96 }, (_, j) => at(0, (2 * PI * j) / 96)),
            ink,
            2.3,
            warm
          ) +
          [
            [126, 89],
            [126, 130],
            [157, 110],
            [187, 93],
            [187, 124],
            [213, 109],
          ]
            .map(([x, y]) => polarity(x, y, 1, brick, 4))
            .join('') +
          rep(18, (j) => {
            const a = (j * PI) / 9,
              col = i === 1 && (j === 2 || j === 3 || j === 9 || j === 10) ? brick : gray
            return (
              curve((s) => at(s, a), 0, 0.53, col, col === brick ? 2.8 : 1.6, 28) +
              arrow(...at(0.49, a), ...at(0.6, a), col, 1.9, 6)
            )
          }) +
          [0.18, 0.39]
            .map((s, j) =>
              curve((a) => at(s, a), 0, 2 * PI, i === 2 && j ? plum : teal, i === 2 ? 2.8 : 1.9, 100, '5 4')
            )
            .join('')
        if (i === 1)
          art +=
            dim(...at(0.39, -PI), ...at(0.39, -PI + PI / 9), brick) +
            dim(...at(0.18, (PI * 2) / 9), ...at(0.18, PI / 3), brick)
        if (i === 2) art += arrow(...at(0.18, 0), ...at(0.39, 0), brick, 3.4, 9)
        art += mark(...A, 'A', -14, 4) + mark(...B, 'B', -15, 13)
        if (!i)
          return (
            art +
            label(303, 64, '实线', gray) +
            label(303, 89, '电场线', gray) +
            label(303, 134, '虚线', teal) +
            label(303, 159, '等势面', teal)
          )
        if (i === 1)
          return (
            art +
            label(301, 61, '比疏密', brick) +
            label(306, 121, 'B 处', teal) +
            label(306, 149, '场线密', teal)
          )
        return (
          art +
          label(301, 52, '由内向外', brick) +
          label(309, 97, '先过 B', teal) +
          label(309, 133, '再过 A', plum) +
          label(301, 176, '电势降低', brick)
        )
      },
      [
        [
          '比场线疏密',
          tex`实线有箭头，表示电场线。通过 $B$ 附近同样宽度的垂直截面时，电场线更密，所以 $E_B>E_A$。`,
        ],
        [
          '沿箭头比电势',
          tex`任选一条穿过两条虚线的电场线，沿箭头向外，先经过 $B$ 所在的内层等势面，再经过 $A$ 所在的外层等势面。故 $\varphi_B>\varphi_A$。`,
        ],
      ],
      222
    )

    examFigure(
      'P2022-福建-3',
      '金属杆上方的 a 点及等高的 b、c 两点',
      (i) => {
        const x = 154,
          y = 192,
          Y = (h) => y - 27 * h
        const peaks = [4.44, 4.75, 5.12, 5.65],
          widths = [43, 58, 76, 90]
        const H = (j, u) => j + 2 + (peaks[j] - j - 2) * Math.exp(-((u / widths[j]) ** 2))
        const crossing = (j) => x + widths[j] * sqrt(Math.log((peaks[j] - j - 2) / (2 - j)))
        const b = crossing(0),
          c = crossing(1)
        if (i === 2) {
          const A = (z) => 137 + 79 * (4.75 - z)
          return (
            split(180, 14, 177) +
            caption(91, 24, '原匀强场') +
            caption(266, 24, '杆顶上方') +
            rep(2, (j) => {
              const v = A(peaks[j + 1]),
                u = 144 - 79 * j
              return (
                l(23, u, 147, u, gray, 1.7) +
                label(82, u + 4, 300 + j * 100 + ' V', gray) +
                l(204, v, 323, v, teal, 1.9) +
                label(260, v + 4, 300 + j * 100 + ' V', teal)
              )
            }) +
            dim(157, 65, 157, 144) +
            label(152, 108, '1 m', gray) +
            dim(335, A(peaks[1]), 335, A(peaks[2]), brick) +
            tag(267, 171, '同差 100 V', brick, 14, 125, warm) +
            stripe('较小的间距对应较强的电场', 206)
          )
        }
        return (
          axis(35, y, 332, 19, '', '') +
          label(37, 16, 'h / m') +
          rep(
            4,
            (j) => label(18, Y(2 + j) + 4, String(2 + j), gray) + l(31, Y(2 + j), 39, Y(2 + j), gray, 1.2)
          ) +
          panel(x - 4, Y(4), 8, 108, 'slate') +
          rep(4, (j) => {
            const col = i && j === 1 ? brick : i && j === 0 ? blue : teal
            return (
              curve((u) => [x + u, Y(H(j, u))], -118, 118, col, i && j < 2 ? 2.6 : 1.6, 96, '5 3') +
              label(307, Y(H(j, 118)) + 4, 200 + j * 100 + ' V', col)
            )
          }) +
          (i ? dash(b, Y(4), c, Y(4), gray) : '') +
          mark(x, Y(peaks[1]), 'a', -11, -7) +
          mark(b, Y(4), 'b', 2, 21) +
          mark(c, Y(4), 'c', 13, 18) +
          label(180, 215, i ? 'b、c 等高，位于不同等势面' : '原场强 100 V/m', gray)
        )
      },
      [
        [
          '先追同一条线',
          tex`$a$ 和 $c$ 均在 $300\,\mathrm V$ 的等势面上。$b$ 虽和 $c$ 等高，却在 $200\,\mathrm V$ 面上，故 $U_{bc}=-100\,\mathrm V$。`,
        ],
        [
          '比较杆顶间距',
          tex`原场中，沿场强方向相差 $100\,\mathrm V$ 的两面相距 $1\,\mathrm m$。杆顶正上方，$a$ 附近对应间距明显小于 $1\,\mathrm m$，场强大于 $100\,\mathrm{V/m}$，方向朝下。`,
        ],
      ],
      229
    )
  }

  {
    examFigure(
      'P2022-重庆-8',
      '两点电荷周围的等势线，M、N 位于零电势面',
      (i) => {
        // A normalized opposite-charge pair reproduces the ordering, number
        // of levels and relative crowding. Distances are not reading scales.
        const phi = (x, y) => 3 / hypot(x - 1, y) - 1 / hypot(x, y)
        const X = (x) => 82 + 112 * x,
          Y = (y) => 112 + 112 * y
        const at = (k, a) => {
          if (k === 0) return xy(X(-0.125), Y(0), 42, a)
          const base = k > 0 ? 1 : 0
          const point = (r) => xy(base, 0, r, a)
          const r = bisect((r) => phi(...point(r)) - k * 1.6, 0.001, k > 0 ? 0.95 : 0.44, 22)
          const [x, y] = point(r)
          return [X(x), Y(y)]
        }
        const central = (y) => [X(bisect((x) => phi(x, y) - 1.6, 0.001, 0.999, 22)), Y(y)]
        const cmap = [teal, plum, blue, rust, brick]
        let art =
          arrow(8, 112, 329, 112, gray, 1.6) +
          label(343, 117, 'x') +
          [-2, -1, 0, 2, 3, 4]
            .map((k) =>
              curve(
                (t) => at(k, t),
                0,
                360,
                k < 0 ? gray : i === 2 ? cmap[k] : k === 0 ? teal : gray,
                k === 0 || i === 2 ? 2.1 : 1.5,
                96,
                '4 3'
              )
            )
            .join('') +
          curve(central, -0.9, 0.9, i === 2 ? plum : gray, 1.8, 70, '4 3') +
          metal(82, 112, 7) +
          metal(194, 112, 7) +
          label(82, 132, 'Q') +
          label(194, 132, 'Q′') +
          mark(...at(0, 180), 'M', 0, 19) +
          mark(...at(0, 0), 'N', 0, 19) +
          mark(...at(4, -65), 'P', -10, 16)
        if (i === 2)
          return (
            art +
            [
              [38, 53],
              [105, 25],
              [242, 26],
              [301, 65],
              [301, 94],
            ]
              .map(([x, y], j) => label(x, y, j * 3 + ' V', cmap[j]))
              .join('') +
            dash(278, 63, ...at(3, -38), rust) +
            dash(277, 90, ...at(4, -36), brick) +
            label(94, 199, '共 4 个间隔', teal)
          )
        art += label(40, 53, '0 V', teal) + label(139, 25, '+3 V', gray)
        if (!i) return art + label(267, 200, '相邻相差 3 V', gray)
        return (
          art +
          dim(at(0, 180)[0], 105, at(-1, 180)[0], 105, rust) +
          dim(at(0, 0)[0], 105, at(-1, 0)[0], 105, rust) +
          label(91, 179, 'N 处间距更小', brick) +
          label(210, 200, '比较同样 3 V 的间隔', teal)
        )
      },
      [
        [
          '比较 M 与 N',
          tex`两点电势都为零。各向内跨到相邻的一层，电势变化的大小都为 $3\,\mathrm V$。在 $N$ 处法向间距更短，故 $E_N>E_M$。`,
        ],
        [
          '从零开始数间隔',
          tex`从 $N$ 向右第一层标为 $+3\,\mathrm V$，再向 $Q'$ 一侧逐层加 $3\,\mathrm V$，到 $P$ 共四个间隔，故 $\varphi_P-\varphi_M=12\,\mathrm V$。`,
        ],
      ],
      224
    )

    examFigure(
      'P2023-上海-9',
      '带负电的点电荷在给定电势曲线对应的区间中移动',
      (i) => {
        const x = 55,
          y = i === 2 ? 45 : i === 1 ? 109 : 163
        const X = (t) => x + 228 * t,
          H = (t) => (i === 1 ? 70 : 117) * (0.11 + 0.89 * Math.exp(-2.4 * t))
        let art =
          axis(x, y, 323, 19, 'x', i === 2 ? 'Eₚ' : 'φ', i ? 191 : 174) +
          t(39, y + 15, 'O') +
          label(X(1) + (i === 1 ? 13 : 4), y + (i ? -9 : 23), 'a') +
          curve((t) => [X(t), y + (i === 2 ? H(t) : -H(t))], 0, 1, i === 2 ? brick : teal, 2.6, 100) +
          dash(X(1), y, X(1), y + (i === 2 ? H(1) : -H(1)), gray)
        if (!i) return art + caption(230, 47, '负电荷从 0 移到 a') + arrow(76, 188, 283, 188, gray)
        if (i === 1)
          return (
            art +
            [0.1, 0.43, 0.8]
              .map(
                (t) =>
                  point(X(t), y - H(t), teal) +
                  arrow(X(t), y - H(t) + 3, X(t), y + H(t) - 2, gray, 1.8, 7, '5 3') +
                  point(X(t), y + H(t), brick)
              )
              .join('') +
            label(239, 35, '正电势', teal) +
            label(222, 181, '负电势能', brick)
          )
        return (
          art +
          caption(208, 152, '负值逐渐增大', brick) +
          tag(206, 185, '曲线斜率为正，越来越小', teal, 14, 212, fog)
        )
      },
      [
        [
          '逐点换符号',
          tex`电势能 $E_{\mathrm p}=q\varphi$。原图的电势为正，乘同一个负电荷量后，各点的电势能都在横轴下方。红点示意换算结果，纵轴单位随之改变。`,
        ],
        [
          '保留曲线形状',
          tex`电势下降，负电荷的电势能反而上升。原图向右越来越平，换算后也越来越平。在 $x=a$ 处电势仍为正，故电势能仍小于零。`,
        ],
      ],
      206
    )

    examFigure(
      'P2023-天津-8',
      '同一正电荷从 P 分两次出发，分别沿直线和曲线运动',
      (i) => {
        // Exact repulsive orbit r₀/r = (1+κ)cos θ − κ. Stop at the same
        // radius as the endpoint of the radial flight.
        const x = 38,
          y = 162,
          a = 64,
          r = 188,
          k = 1.8
        const P = [x + a, y],
          M = [x + r, y]
        const end = Math.acos((k + a / r) / (1 + k))
        const at = (t) => xy(x, y, a / ((1 + k) * cos(t) - k), -t / degree)
        const N = at(end)
        let art =
          curve(at, 0, end, teal, 2.7, 110) +
          l(...P, ...M, teal, 2.7) +
          mark(...P, 'P', -13, 19) +
          mark(...M, 'M', 0, 21) +
          mark(...N, 'N', -13, -8)
        if (!i)
          return (
            art +
            arrow(P[0], y, P[0], y - 39, brick, 2.5) +
            arrow(...P, P[0] + 39, y, brick, 2.5) +
            label(255, 77, '初速大小相同', brick) +
            label(282, 121, '到 M、N 等速率', teal)
          )
        if (i === 1) {
          const tangent = atan2(N[1] - at(end - 0.0001)[1], N[0] - at(end - 0.0001)[0]) / degree
          return (
            art +
            arrow(...N, ...xy(...N, 37, tangent), blue, 2.7) +
            arrow(...M, M[0] + 37, y, blue, 2.7) +
            label(270, 56, '末速率相同', blue) +
            label(243, 111, '动能增量相等', teal) +
            label(59, 82, '电场力', brick) +
            label(57, 108, '做功相同', brick)
          )
        }
        return (
          arc(x, y, r, -51, 8, plum, 2, '5 3') +
          dash(x, y, ...N, gray) +
          dash(x, y, ...P, gray) +
          art +
          charge(x, y, 1, 12) +
          label(x, 191, '场源', brick) +
          arrow(...N, ...xy(...N, 35, -end / degree), blue, 2.6) +
          arrow(...M, M[0] + 35, y, blue, 2.6) +
          label(286, 78, '到场源等距', plum) +
          label(292, 113, '加速度等大', blue)
        )
      },
      [
        [
          '先用功和能',
          tex`两次出发的动能相同，末动能也相同。只受电场力，$qU_{PM}=qU_{PN}$，所以 $M$、$N$ 等势。`,
        ],
        [
          '定场源位置',
          tex`直线轨迹要求场源在 $PM$ 所在直线上，另一条轨迹向右弯，场源正电荷应在 $P$ 左侧。$M$、$N$ 位于同一等势球面，场强等大，加速度也等大。沿 $PM$ 电势降低。`,
        ],
      ],
      206
    )
  }

  {
    function pigment(x, y, whiteParticle) {
      return (
        o(x, y, 6.8, whiteParticle ? white : ink, edge, 1.4) +
        polarity(x, y, whiteParticle ? 1 : -1, whiteParticle ? brick : white, 3.4)
      )
    }
    function capsule(x, y, whiteTop) {
      return g(
        x,
        y,
        o(0, 0, 62, '#d9eef3', ink, 2.6) +
          arc(0, 0, 57, 193, 221, white, 2.3) +
          arc(0, 0, 57, 10, 47, white, 2.3) +
          [1, -1]
            .map((d) =>
              [
                [-25, 41],
                [-10, 46],
                [6, 49],
                [21, 43],
                [-35, 27],
                [-19, 29],
                [-3, 32],
                [13, 31],
                [31, 29],
              ]
                .map(([u, v]) => pigment(u, d * v, whiteTop ? d < 0 : d > 0))
                .join('')
            )
            .join('') +
          panel(-68, -71, 136, 10, 'azure') +
          electrode(-64, 63, 128, whiteTop ? 1 : -1)
      )
    }
    examFigure(
      'P2023-广东-9',
      '电子墨水胶囊的黑粒带负电、白粒带正电，下方电极可换向',
      (i) => {
        if (!i)
          return (
            split(180, 12, 198) +
            [false, true]
              .map((s, j) => {
                const x = 90 + j * 180
                return (
                  capsule(x, 105, s) +
                  caption(x, 23, s ? '显示白色' : '显示黑色') +
                  label(x, 204, s ? '电极变正' : '电极带负电', s ? brick : blue)
                )
              })
              .join('')
          )
        const b = i === 2
        return (
          capsule(110, 109, b) +
          label(110, 26, '透明面板', blue) +
          label(110, 209, b ? '电极带正电' : '电极带负电', b ? brick : blue) +
          vec(221, b ? 166 : 57, 221, b ? 57 : 166, 'E', 205, 111, teal) +
          label(289, 55, b ? '白粒上移' : '黑粒在上方', ink) +
          label(292, 84, b ? '沿电场受力' : '此处电势高', teal) +
          (b
            ? arrow(289, 163, 289, 108, brick, 2.6) + pigment(289, 157, true) + label(285, 196, '正功', brick)
            : arrow(286, 122, 286, 173, brick, 2.2) + label(286, 197, '电势降低', brick))
        )
      },
      [
        [
          '看黑色状态',
          tex`下方电极带负电，电场向下。电势沿场向降低，胶囊上方黑粒所在区域电势更高。带负电的黑粒受到向上的电场力。`,
        ],
        [
          '切换为白色',
          tex`电极变正，电场反向。白色微粒带正电，受到向上的电场力，向透明面板移动。力与位移同向，电场力做正功。`,
        ],
      ],
      224
    )

    examFigure(
      'P2023-河北-10',
      '四个点电荷位于 x 轴，过 A、B、C 的球面等势',
      (i) => {
        const x = 177,
          y = 132,
          R = 69,
          v = y - R
        let art =
          axis(x, y, 333, 15, 'x', 'y', 204, 15) +
          arc(x, y, R, 0, 360, teal, 1.8, '5 4') +
          [-2, -0.5, 0.5, 2]
            .map((u, j) => metal(x + R * u, y, 9) + label(x + R * u, y + 25, ['q₁', 'q₂', 'q₃', 'q₄'][j]))
            .join('') +
          mark(x - R, y, 'A', -6, -12) +
          mark(x + R, y, 'B', 6, -12) +
          mark(x, v, 'C', -16, -6)
        if (!i) return art + mark(x, y, 'O', -12, 19) + label(79, 40, '球面电势为零', teal)
        if (i === 1)
          return (
            art +
            dash(106, v, 255, v, brick, 2) +
            right(x, v, 0, 10, gray) +
            label(86, 88, '球面切向', brick) +
            label(279, 38, '沿 y 轴', blue) +
            dash(266, 49, 185, 49, blue, 1.8, '4 3') +
            label(291, 79, '沿轴不做功', blue) +
            label(96, 200, 'C 点合场为零', teal)
          )
        return (
          art +
          charge(x, y, 1, 13) +
          dash(x, y, x - R, y, brick, 1.8) +
          dash(x, y, x, v, brick, 1.8) +
          dash(x, y, x + R, y, brick, 1.8) +
          label(x, y + 31, 'O') +
          caption(75, 40, '另加正电荷', brick) +
          label(288, 57, '到球面等距', teal) +
          label(287, 86, '电势一起升高', teal)
        )
      },
      [
        [
          '叠加两个条件',
          tex`球面等势，$C$ 处场强若非零只能沿球面法线，即 $y$ 轴。若沿 $y$ 轴始终不做功，场强的 $y$ 分量又为零，故 $E_C=0$。单凭在轴上不做功还不能推出轴上处处无场。`,
        ],
        [
          '另看球心放电荷',
          tex`在 $O$ 加入正电荷 $Q$。半径为 $R$ 的球面各点都增加相同的正电势 $kQ/R$，$A$、$B$ 的电势同时升高。`,
        ],
      ],
      216
    )

    examFigure(
      'P2023-浙江（6月）-12',
      '平行金属板倾斜 30°，A 点悬线与板成 30°',
      (i) => {
        const a = 8.4,
          d = 10 * a,
          w = 197,
          x = 83,
          y = 24,
          bx = x + 2.5 * a,
          by = y + 2.5 * a * sqrt(3)
        const [cx, cy] = xy(x, y, d, 120),
          [mx, my] = xy(x, y, 2 * d, 60)
        if (i === 1) {
          const x = 110,
            y = 96,
            F = 54
          return (
            arrow(x, y, ...xy(x, y, F, -120), teal, 2.6) +
            arrow(x, y, ...xy(x, y, F, -60), brick, 2.6) +
            arrow(x, y, x, y + F * sqrt(3), blue, 2.6) +
            dash(x, y, x, 20, gray) +
            arc(x, y, 35, -120, -60, gray) +
            ball(x, y, 9, 'ochre') +
            label(65, 47, 'T', teal) +
            label(160, 48, 'qE', brick) +
            label(x + 20, 182, 'mg', blue) +
            label(x, 24, '60°', gray) +
            caption(260, 51, '水平分量抵消') +
            caption(260, 94, 'T = qE', teal) +
            caption(260, 135, '竖直分量相加') +
            caption(260, 176, '√3 qE = mg', brick)
          )
        }
        let art =
          g(x, y, panel(0, -10, w, 10, 'slate') + panel(0, d, w, 10, 'slate'), 30) +
          label(x - 15, y + 1, 'A') +
          label(cx - 15, cy + 6, 'C') +
          label(264, 110, 'B') +
          label(225, 205, 'D') +
          dash(cx + (w * sqrt(3)) / 2 - 85, cy + w / 2, cx + (w * sqrt(3)) / 2, cy + w / 2, gray) +
          arc(cx + (w * sqrt(3)) / 2, cy + w / 2, 53, 180, 210, gray) +
          label(138, 188, '30°', gray)
        if (!i)
          return (
            art +
            l(x, y, bx, by, ink, 2.2) +
            ball(bx, by, 9, 'ochre') +
            arc(x, y, 27, 30, 60, gray) +
            label(131, 73, '30°', gray) +
            label(69, 61, '5 cm', teal) +
            g(x, y, dim(138, 0, 138, d, blue), 30) +
            label(188, 134, '10 cm', blue) +
            label(260, 25, '闭合开关后') +
            label(278, 55, '小球静止', teal)
          )
        const [ux, uy] = xy(bx, by, d * 0.75, 120)
        return (
          art +
          dash(x, y, bx, by, gray) +
          arrow(bx, by, mx, my, teal, 2.7) +
          dim(bx, by, ux, uy, brick) +
          right(ux, uy, -60, 10, gray) +
          label(53, 76, '7.5 cm', brick) +
          arrow(bx, by, ...xy(bx, by, 41, -60), brick, 2.7) +
          label(145, 22, 'qE', brick) +
          ball(bx, by, 8, 'ochre') +
          mark(mx, my, 'M', 16, 2) +
          label(252, 44, '剪断后的位移', teal)
        )
      },
      [
        [
          '由静止状态求力',
          tex`张力与电场力分居竖直线两侧，各偏 $30^\circ$。水平平衡得 $T=qE$，竖直平衡得 $2qE\cos30^\circ=mg$，故 $qE=\sqrt3\times10^{-3}\,\mathrm N$。`,
        ],
        [
          '只取法向投影',
          tex`球原先离上板 $5\sin30^\circ=2.5\,\mathrm{cm}$，还要沿板的法向走 $7.5\,\mathrm{cm}$。投影与电场力反向，故 $\Delta E_{\mathrm p}=qE\times0.075\,\mathrm m=\tfrac{3\sqrt3}{4}\times10^{-4}\,\mathrm J$。`,
        ],
      ],
      219
    )
  }

  {
    examFigure(
      'P2023-海南-12',
      '等边三角形三个顶点带电，M、O、N 平分底边为四段',
      (i) => {
        const x = 139,
          y = 177,
          a = 87,
          h = a * sqrt(3)
        if (i === 2) {
          const X = (t) => 180 + 214 * t
          const V = (t) =>
            fieldAt(t, 0, [
              [-1, 0, 1],
              [1, 0, 1],
              [0, -sqrt(3), -1],
            ])[2]
          const Y = (t) => 47 + 132 * (V(t) - V(0))
          return (
            caption(180, 23, '沿底边比较负试探电荷的电势能') +
            curve((t) => [X(t), Y(t)], -0.535, 0.535, plum, 2.7, 110) +
            [-0.5, 0, 0.5]
              .map(
                (t, j) => dash(X(t), Y(t), X(t), 176, gray) + mark(X(t), Y(t), 'MON'[j], 0, 194 - Y(t), plum)
              )
              .join('') +
            arrow(39, 176, 320, 176, ink, 1.5, 6) +
            arrow(39, 176, 39, 45, gray, 1.5, 7) +
            label(21, 58, '高', gray) +
            label(182, 150, 'M 与 N 等低', plum) +
            label(179, 80, 'O 处更高', plum)
          )
        }
        let art =
          edgePath(
            [
              [x - a, y],
              [x, y - h],
              [x + a, y],
            ],
            gray,
            1.8
          ) +
          charge(x - a, y, 1) +
          charge(x + a, y, 1) +
          charge(x, y - h, -1) +
          label(31, y + 3, 'A') +
          label(247, y + 3, 'B') +
          label(x + 27, y - h + 4, 'C') +
          [-0.5, 0, 0.5].map((t, j) => mark(x + t * a, y, 'MON'[j], 0, 24)).join('')
        if (!i) return art + caption(265, 54, '三电荷等量') + caption(279, 107, '底边四等分')
        return (
          art +
          dash(x, y - h + 14, x, y, teal) +
          right(x, y, -90, 9, teal) +
          dash(x - a / 2, y, x, y - h, plum) +
          dash(x + a / 2, y, x, y - h, plum) +
          label(273, 53, '左右对称', teal) +
          label(272, 92, 'CM = CN', plum) +
          label(275, 131, 'M、N 等势', teal)
        )
      },
      [
        [
          '先用镜像',
          tex`关于 $CO$ 反射，正电荷 $A$、$B$ 交换，负电荷 $C$ 不动。$M$、$N$ 电势相同，场强的水平分量却方向相反。`,
        ],
        [
          '再看 M 到 O',
          tex`从 $M$ 向 $O$ 移动时，在到达 $O$ 前，来自 $A$ 的场强大于来自 $B$ 的场强，$C$ 的场也有向右分量。负电荷受力的水平分量向左，电场力做负功，电势能升高。`,
        ],
      ],
      216
    )

    examFigure(
      'P2023-湖北-3',
      '正点电荷 Q 的电场中，负试探电荷从 M 移至 N',
      (i) => {
        if (!i)
          return (
            charge(85, 99, 1, 23) +
            caption(85, 151, '场源 Q') +
            split(161, 22, 147) +
            charge(211, 96, -1, 14) +
            arrow(233, 96, 292, 96, gray, 2, 8, '4 3') +
            refDot(315, 96, gray, 14) +
            caption(211, 135, 'M') +
            caption(315, 135, 'N') +
            caption(260, 54, '电场力做正功') +
            label(258, 177, '仅示起点和终点', gray)
          )
        if (i === 1)
          return (
            caption(180, 31, '电场力做功 = 电荷量 × 电势差') +
            label(65, 92, 'W', teal, 22) +
            label(117, 92, '=') +
            label(163, 92, 'q', blue, 22) +
            label(205, 92, '×') +
            label(276, 92, 'U(MN)', plum, 18) +
            tag(65, 141, '正', teal, 15, 61, fog) +
            tag(163, 141, '负', blue, 15, 61, ice) +
            tag(276, 141, '负', plum, 15, 61, lilac) +
            stripe('除以负数，要改变不等号方向', 184)
          )
        return (
          charge(66, 109, 1, 19) +
          label(66, 145, 'Q') +
          arc(66, 109, 82, -65, 64, teal, 1.7, '4 4') +
          arc(66, 109, 212, -23, 23, teal, 1.7, '4 4') +
          mark(148, 109, 'N', 0, 24) +
          mark(278, 109, 'M', 0, 24) +
          arrow(272, 109, 157, 109, blue, 2.8) +
          charge(220, 109, -1, 13) +
          label(155, 64, '较高电势', teal) +
          label(282, 64, '较低电势', teal) +
          tag(214, 177, '负电荷向内移，势能降低', pine, 14, 228, fog)
        )
      },
      [
        [
          '把电荷量带符号',
          tex`先按起点减终点写出 $W=qU_{MN}$。题设中 $W>0$，而 $q<0$，所以 $U_{MN}=W/q<0$。`,
        ],
        [
          '对应到位置',
          tex`$U_{MN}=\varphi_M-\varphi_N<0$，可知 $N$ 处电势较高，更靠近正点电荷。图以沿一条半径移近为例。`,
        ],
      ],
      202
    )

    examFigure(
      'P2023-福建-10',
      '球形玻璃泡内的钨针尖 O 与上方 a、b、c、d 四点',
      (i) => {
        if (i === 2) {
          const x = 40,
            y = 122,
            w = 136
          return (
            caption(180, 26, '沿 Ob 分成两个等长区间') +
            p(`M${x - 20} ${y - 8}L${x} ${y}L${x - 20} ${y + 8}Z`, ink, 1.8, light) +
            arrow(x, y, x + w * 2 + 23, y, gray, 1.5) +
            rep(8, (j) => {
              const u = x + ((j + 0.42) * w) / 4
              return arrow(u, 88, u + 30 / (1 + j * 0.25) ** 2, 88, brick, 2.3, 6)
            }) +
            ['O', 'd', 'b'].map((s, j) => mark(x + w * j, y, s, 0, 23)).join('') +
            dim(x, 163, x + w, 163, brick) +
            dim(x + w, 163, x + w * 2, 163, teal) +
            label(x + w / 2, 185, '电势降落大', brick) +
            label(x + w * 1.5, 185, '电势降落小', teal) +
            label(178, 62, '离针尖越远，场强越小', gray)
          )
        }
        const x = 124,
          y = 102,
          R = 66,
          pts = [-150, -90, -30]
        return (
          o(x, y, 90, ice, gray, 2.1) +
          o(x, y, 86, white, pine, 2.4) +
          p(`M${x - 6} 212L${x} ${y}L${x + 6} 212Z`, ink, 1.7, light) +
          arc(x, y, R, -150, -30, i ? teal : gray, i ? 2.8 : 1.5, '4 3') +
          [-180, -120, -60, 0].map((v) => arrow(x, y, ...xy(x, y, 86, v), light, 1.7, 7)).join('') +
          pts
            .map(
              (v, j) =>
                dash(x, y, ...xy(x, y, R, v), gray) +
                mark(...xy(x, y, R, v), 'abc'[j], [-12, 0, 12][j], [4, -9, 4][j])
            )
            .join('') +
          mark(x, y, 'O', 15, 16) +
          mark(x, y - R / 2, 'd', 13, 4) +
          (i
            ? arc(x, y, R / 2, -150, -30, brick, 2.1, '4 3') +
              caption(286, 58, '同一圆弧') +
              label(288, 89, 'a、b、c 等势', teal) +
              label(287, 151, 'd 更靠近 O', brick)
            : label(284, 53, '球形导电膜', teal) +
              label(283, 110, 'd 是 Ob 中点') +
              label(287, 167, 'O 为针尖', gray))
        )
      },
      [
        [
          '先按半径分组',
          tex`在上半球，用针尖外的点电荷电场近似。$a$、$b$、$c$ 到 $O$ 等距，电势相等。$d$ 比 $a$ 更近，故 $E_d>E_a$。`,
        ],
        [
          '在等长段比较',
          tex`靠近针尖的一半场强更大，故 $\varphi_O-\varphi_d>\varphi_d-\varphi_b$。用 $\varphi_b=\varphi_a$ 换元，得 $\varphi_O-\varphi_a<2(\varphi_O-\varphi_d)$。$O$ 处取实际针尖的电势。`,
        ],
      ],
      220
    )
  }

  {
    examFigure(
      'P2023-辽宁-9',
      '四极杆垂直于 x 轴的截面，横轴 y、纵轴 z',
      (i) => {
        const x = 119,
          y = 117
        if (i === 2)
          return (
            rep(3, (j) => {
              const x = 62 + j * 104
              return (
                rep(4, (d) =>
                  g(
                    x,
                    99,
                    g(
                      0,
                      -36,
                      panel(-24, -7, 48, 14, d % 2 ? 'clay' : 'azure') +
                        polarity(0, 0, d % 2 ? 1 : -1, white, 4)
                    ),
                    d * 90
                  )
                ) +
                point(x, 99, teal) +
                label(x, 171, '截面 ' + (j + 1), gray)
              )
            }) +
            caption(180, 25, '沿 x 轴看不同截面') +
            dash(62, 99, 270, 99, teal, 1.8) +
            stripe('各截面中心的电势相同', 207)
          )
        // Level sets of the ideal quadrupole potential proportional to y²−z².

        const contours = rep(4, (d) =>
          g(
            x,
            y,
            rep(4, (j) => {
              const k = 27 * sqrt(j + 1),
                a = sqrt(66 ** 2 - k ** 2)
              return curve(
                (u) => [u, -sqrt(k * k + u * u)],
                -a,
                a,
                i ? (d % 2 ? brick : blue) : gray,
                1.6,
                60
              )
            }) +
              p('M-45 -78H45Q0 -41 -45 -78Z', ink, 1.4, d % 2 ? warm : ice) +
              polarity(0, -70, d % 2 ? 1 : -1, d % 2 ? brick : blue, 4),
            90 * d
          )
        )
        let art =
          contours +
          axis(x, y, 214, 23, 'y', 'z', 211, 21) +
          dash(x - 62, y + 62, x + 62, y - 62) +
          dash(x - 62, y - 62, x + 62, y + 62) +
          mark(x - 27, y, 'P', -7, 19) +
          mark(x, y - 27 * sqrt(3), 'M', 15, 5)
        if (i)
          return (
            art +
            vec(x, y - 27 * sqrt(3), x, y - 85, 'E', 149, 29, teal) +
            caption(287, 70, 'M 正上方') +
            caption(287, 103, '靠近负极', blue) +
            label(287, 150, '电势更低', teal)
          )
        return art + label(284, 57, '截面图') + label(284, 101, '相邻等势线') + label(285, 130, '电势差相等')
      },
      [
        [
          '在 M 作法线',
          tex`$M$ 处等势线的切线沿 $y$ 方向，法线沿 $z$ 方向。越靠近上方负极，电势越低，故 $M$ 点场强沿 $z$ 轴正向。`,
        ],
        [
          '换到轴向看',
          tex`沿 $x$ 轴移动时，经过的是各截面的中心。在题设的相同分布下，中心电势相等，故粒子的电势能 $q\varphi$ 保持不变。图中虚线连接各截面中心。`,
        ],
      ],
      227
    )

    examFigure(
      'P2024-天津-8',
      '负电荷沿 x 轴由 d 运动到 a，给出沿途电势变化',
      (i) => {
        const x = 46,
          y = 124,
          a = -1.036,
          b = -Math.log(2),
          c = 0,
          d = 0.71
        const X = (t) => 182 + 106 * t,
          V = (t) => Math.exp(-t) * (Math.exp(-t) - 2),
          Y = (t) => y - 43 * V(t)
        let art =
          axis(x, y, 324, 18, 'x', 'φ', 204, 28) +
          curve((t) => [X(t), Y(t)], a, 1.22, teal, 2.6, 110) +
          [a, b, c, d]
            .map((t, j) => mark(X(t), y, 'abcd'[j], j === 1 ? -10 : 0, j === 1 ? -12 : -10))
            .join('') +
          dash(X(c), y, X(c), Y(c), gray) +
          dash(x, Y(c), X(c), Y(c), gray) +
          label(26, Y(c) + 5, '最低', gray)
        if (!i)
          return art + arrow(X(d), 58, X(a) + 39, 58, blue, 2.5) + label(192, 42, '负电荷运动方向', blue)
        if (i === 1)
          return (
            art +
            point(X(c), Y(c), brick) +
            tag(212, 41, 'c 点电势能最高', brick, 14, 141, warm) +
            label(216, 80, '速率最小', teal)
          )
        const m = (43 * 2 * Math.exp(-a) * (Math.exp(-a) - 1)) / 106
        return (
          art +
          lineAtA() +
          vec(238, 52, 309, 52, '场强', 272, 38, teal) +
          vec(309, 91, 238, 91, '受力', 273, 81, brick) +
          label(158, 77, '斜率为负', brick)
        )
        function lineAtA() {
          return point(X(a), Y(a), brick) + l(X(a) - 3, Y(a) - 3 * m, X(a) + 19, Y(a) + 19 * m, brick, 2.1)
        }
      },
      [
        [
          '找速度最小处',
          tex`只有静电力做功，动能与电势能之和不变。$c$ 处电势最低，因 $q<0$，电势能 $q\varphi$ 反而最高，故动能最小。`,
        ],
        [
          '在 a 处画切线',
          tex`在 $a$ 点看图线沿 $x$ 增大的方向，斜率为负。$E_x=-\mathrm d\varphi/\mathrm dx>0$，而 $F_x=qE_x<0$，故受力沿 $x$ 轴负向。`,
        ],
      ],
      217
    )

    examFigure(
      'P2024-广东-8',
      '负电污泥絮体所在的电场，底盘正、金属棒负',
      (i) => {
        // Orthogonal families for a tip above a conducting plane.
        const x = 158,
          y = 178,
          a = 61
        const at = (u, t) => [
          x + (u * (1 - t * t)) / (1 + ((u * t) / a) ** 2),
          y - (a * t * (1 + (u / a) ** 2)) / (1 + ((u * t) / a) ** 2),
        ]
        const M = at(-138, 0.62),
          N = at(-138, 0.059),
          P = at(0, 0.62)
        let art =
          r(10, 46, 296, 132, '#dfefec') +
          l(10, 46, 306, 46, sea, 1.5) +
          electrode(10, y, 296, 1) +
          panel(x - 7, 12, 14, y - a - 8, 'azure') +
          rep(3, (j) => polarity(x, 28 + 32 * j, -1, white, 4)) +
          [-138, -103, -72, -42, -18, 0, 18, 42, 72, 103, 138]
            .map((u) => {
              const col = u === -138 && i ? brick : gray
              return (
                curve((t) => at(u, t), 0, 0.89, col, u === -138 && i ? 2.8 : 1.6, 60) +
                arrow(...at(u, 0.16), ...at(u, 0.31), col, 2, 7)
              )
            })
            .join('') +
          [0.059, 0.19, 0.38, 0.62]
            .map((t) =>
              curve(
                (u) => at(u, t),
                -150,
                150,
                i && t === 0.62 ? plum : teal,
                i && t === 0.62 ? 2.5 : 1.5,
                96,
                '4 3'
              )
            )
            .join('') +
          label(248, 30, '金属棒', blue) +
          label(265, 213, '金属圆盘', brick)
        if (i === 2)
          art += arrow(...at(-138, 0.265), ...at(-138, 0.14), blue, 2.9, 9) + charge(...at(-138, 0.34), -1, 8)
        art += mark(...M, 'M', -7, -10) + mark(...N, 'N', 16, 4) + mark(...P, 'P', -12, -4)
        if (!i) return art + label(82, 29, '实线为电场线', gray)
        return (
          art +
          label(79, 29, i === 1 ? '由正极到负极' : '絮体带负电', i === 1 ? teal : blue) +
          label(237, 79, i === 1 ? 'M、P 等势' : '从 M 到 N', i === 1 ? plum : blue) +
          label(107, 214, i === 1 ? 'N 处电势更高' : '电场力做正功', teal)
        )
      },
      [
        [
          '沿场线看电势',
          tex`实线从正极圆盘出发，经过 $N$ 再到 $M$。顺电场方向电势降低。再看虚线，$M$ 与 $P$ 等势，故 $\varphi_N>\varphi_M=\varphi_P$。`,
        ],
        [
          '跟随负电絮体',
          tex`由 $M$ 到 $N$ 时电势升高。电荷量 $q<0$，所以 $\Delta E_{\mathrm p}=q(\varphi_N-\varphi_M)<0$，电场力做正功。`,
        ],
      ],
      228
    )
  }

  {
    examFigure(
      'P2024-广西-7',
      '绝缘半圆弧上两点 P₁、P₂ 与直径端点 M、N',
      (i) => {
        const x = 179,
          y = 55,
          R = 123,
          theta = Math.asin(0.6) / degree
        const pts = [xy(x, y, R, 2 * theta), xy(x, y, R, 180 - 2 * theta)]
        if (i === 2) {
          const V = (t) => 27 / cos(rad(t)) + 64 / sin(rad(t))
          const X = (t) => 47 + (257 * (t - theta)) / (90 - 2 * theta),
            Y = (t) => 160 - 6.5 * (V(t) - 125)
          return (
            caption(181, 23, '电势能随 ∠PMN 的变化') +
            curve((t) => [X(t), Y(t)], theta, 90 - theta, teal, 2.7, 120) +
            arrow(28, 172, 331, 172, gray, 1.6) +
            arrow(28, 172, 28, 38, gray, 1.6) +
            mark(X(theta), Y(theta), 'P₁', 16, -8) +
            mark(X(90 - theta), Y(90 - theta), 'P₂', 0, -15) +
            label(172, 84, '势能逐渐减小', teal) +
            stripe('电场力做正功', 201, pine, 180)
          )
        }
        let art =
          arc(x, y, R, 0, 180, ink, 8) +
          arc(x, y, R, 0, 180, peach, 4) +
          dash(x - R, y, x + R, y, gray) +
          mark(x, y, 'O', 0, -13) +
          charge(x - R, y, -1, 12) +
          charge(x + R, y, -1, 12) +
          label(34, 62, 'M') +
          label(326, 62, 'N') +
          label(57, 30, '27Q', blue) +
          label(300, 30, '64Q', blue)
        if (!i)
          return (
            art +
            dash(x - R, y, ...pts[0], gray) +
            dash(x + R, y, ...pts[1], gray) +
            arc(x - R, y, 40, 0, theta) +
            arc(x + R, y, 40, 180 - theta, 180) +
            label(110, 75, 'θ') +
            label(248, 75, 'θ') +
            pts.map(([u, v], j) => mark(u, v, 'P' + (j ? '₂' : '₁'), j ? -12 : 12, 22)).join('') +
            label(180, 86, 'sin θ = 0.6') +
            charge(...xy(x, y, R, 17), -1, 9)
          )
        return (
          art +
          l(x - R, y, ...pts[0], teal, 2.4) +
          l(x + R, y, ...pts[0], plum, 2.4) +
          right(...pts[0], 180 + theta, 12) +
          mark(...pts[0], 'P₁', 13, 21) +
          label(128, 128, '1.6R', teal) +
          label(277, 122, '1.2R', plum) +
          label(178, 88, '直径 2R') +
          label(125, 186, '到 P₂ 时互换', gray)
        )
      },
      [
        [
          '先算两条弦',
          tex`直径所对圆周角是直角。$MP_1=2R\cos\theta=1.6R$，$NP_1=2R\sin\theta=1.2R$。到 $P_2$ 时，两距离交换。`,
        ],
        [
          '比较两端势能',
          tex`三者同号。略去共同正因子，势能由 $27/0.8+64/0.6$ 变为 $27/0.6+64/0.8$，后者较小。全过程中只在 $P_2$ 达到最低点，电场力做正功。`,
        ],
      ],
      216
    )

    function candle(x, y) {
      return g(
        x,
        y,
        panel(-11, -3, 22, 62, 'sand') +
          panel(-19, 51, 38, 10, 'slate') +
          crisp(r(-8, 0, 16, 40, '#ffedbe') + r(-8, 0, 4, 43, white) + r(-3, -19, 6, 18, ink)) +
          tile(
            -18,
            -63,
            [
              '.......1....',
              '......11....',
              '......21....',
              '.....1221...',
              '.....12221..',
              '....122221..',
              '...12223221.',
              '...12233221.',
              '..122333321.',
              '..122343321.',
              '.1223344321.',
              '.1233444321.',
              '.12344443321',
              '.12345543321',
              '123445543321',
              '123455554321',
              '123455554321',
              '.1234554321.',
              '..12333321..',
              '...122221...',
              '.....11.....',
            ],
            pal('clay'),
            3
          )
      )
    }
    examFigure(
      'P2024-江西-1',
      '恒压平行板中的蜡烛火焰，左板负、右板正',
      (i) => {
        if (!i)
          return (
            verticalPlate(76, 31, 145, -1) +
            verticalPlate(258, 31, 145, 1) +
            candle(173, 121) +
            dim(90, 25, 258, 25) +
            label(174, 27, '板间距 d') +
            arrow(23, 106, 65, 106, gray) +
            arrow(327, 106, 283, 106, gray) +
            stripe('保持电压不变，两板靠近', 207)
          )
        const half = (x, r, k) => {
          const a = 31 * k
          return (
            verticalPlate(x - r, 35, 116, -1) +
            verticalPlate(x + r - 13, 35, 116, 1) +
            arrow(x + a / 2, 56, x - a / 2, 56, teal, 2.5) +
            (i === 2 ? vec(x, 112, x + a * 0.6, 112, 'F', x + 10, 98, brick) + charge(x, 112, -1, 9) : '') +
            label(x, 82, 'E', teal) +
            caption(x, 177, k === 1 ? '原间距' : '缩小间距')
          )
        }
        return (
          half(87, 76, 1) +
          half(270, 58, 63 / 45) +
          split(179, 16, 162) +
          stripe(i === 1 ? '电压相同，右图场强更大' : '电子带负电，受力向右且变大', 206)
        )
      },
      [
        [
          '确定场强',
          tex`把火焰所在区域的电场看作匀强电场，方向由右侧正板指向左侧负板。两板靠近，$U$ 不变、$d$ 减小，$E=U/d$ 增大。`,
        ],
        ['改看电子受力', tex`电子带负电，所受电场力向右。电荷量大小 $e$ 不变，故 $F=eE$ 也增大。`],
      ],
      220
    )

    examFigure(
      'P2024-湖南-5',
      'x 轴上两点电荷分别为 +4q 与 −q，观察正半轴',
      (i) => {
        const x = 166,
          y = 93,
          d = 104
        if (i === 2) {
          const X = (t) => 46 + t * 62,
            Y = (t) => 104 - 63 * (4 / (t + 1) - 1 / t)
          const a = bisect((t) => Y(t) - 194, 0.1, 0.3)
          return (
            axis(46, 104, 337, 17, 'x', 'φ', 198, 28) +
            curve((t) => [X(t), Y(t)], a, 4.4, plum, 2.6, 216) +
            mark(X(1 / 3), Y(1 / 3), '1/3', 19, 21) +
            dash(X(1), Y(1), X(1), 104, gray) +
            mark(X(1), Y(1), '最大', 6, -13, teal) +
            label(X(1), 123, '1') +
            label(231, 38, '从正侧趋近于零', plum) +
            label(187, 183, '靠近 0 时趋向负无穷', blue)
          )
        }
        const u = x + d * (i ? 1 / 3 : 1)
        return (
          arrow(19, y, 335, y, ink, 1.6) +
          t(347, y + 5, 'x') +
          charge(x - d, y, 1, 15) +
          charge(x, y, -1, 15) +
          label(x - d, 63, '+4q', brick) +
          label(x, 63, '−q', blue) +
          label(x - d, y + 36, '−1') +
          label(x, y + 36, '0') +
          (i
            ? mark(u, y, '零电势点', 45, -11, teal) +
              dim(x - d, 149, x, 149) +
              dim(x, 149, u, 149, blue) +
              label(u, 174, '1 / 3', blue) +
              label(180, 30, '到正电荷的距离为到负电荷的 4 倍', teal)
            : mark(u, y, 'x > 0', 0, -13) +
              dim(x - d, 154, u, 154, gray) +
              label((x - d + u) / 2, 178, '到 +4q 的距离为 x + 1', gray))
        )
      },
      [
        [
          '先找零电势点',
          tex`从正半轴上一点到两电荷的距离分别为 $x+1$、$x$。令 $\varphi=kq[4/(x+1)-1/x]=0$，得 $x=1/3$。`,
        ],
        [
          '再找极值',
          tex`在 $4/(x+1)^2=1/x^2$ 时，两分场抵消，解得 $x=1$。此前场向左，电势升高，此后场向右，电势下降。远处总电荷为正，电势从正侧趋近于零。`,
        ],
      ],
      208
    )
  }

  {
    examFigure(
      'P2024-甘肃-9',
      '四层等势面与粒子轨迹，M 在 b 上、N 在 a 上',
      (i) => {
        // A model with eccentric equipotentials from an analytic potential.
        // Derive both the exact circles and the curved path in this same field.
        const x = 166,
          y = 102,
          h = 0.52,
          R = 86,
          a = (1 - h * h) * R,
          gap = a / h
        function level(t) {
          const r = (a * t) / (1 - (h * t) ** 2)
          return [x - h * t * r, y, r]
        }
        const circles = [0, 1, 2, 3].map((j) => level(Math.exp(-j * 0.22)))
        const [u, v, r] = level(0.56),
          top = [u, v + r]
        const E = ([u, v]) => {
          const dx = u - x,
            dy = v - y,
            m = dx * dx + dy * dy,
            n = (dx - gap) ** 2 + dy * dy
          return [dx / m - (dx - gap) / n, dy / m - dy / n]
        }
        function branch(d, j) {
          const [cx, cy, r] = circles[j]
          let path = [top],
            velocity = [1.5 * d, 0],
            hit
          const offset = ([u, v]) => hypot(u - cx, v - cy) - r
          for (let n = 0; n < 130; n++) {
            const prev = path.at(-1),
              f = E(prev)
            const next = prev.map((u, k) => u + velocity[k] + f[k] / 2)
            const g = E(next)
            velocity = velocity.map((v, k) => v + (f[k] + g[k]) / 2)
            if (!hit && offset(next) >= 0) {
              const at = (t) => next.map((u, k) => prev[k] + t * (u - prev[k]))
              hit = at(bisect((t) => offset(at(t)), 0, 1, 18))
            }
            path.push(next)
            if (next[0] < 17 || next[0] > 241 || next[1] > 202) break
          }
          return [path, hit]
        }
        const [left, M] = branch(-1, 1),
          [right, N] = branch(1, 0)
        let art =
          circles
            .map(
              ([cx, cy, r], j) =>
                o(cx, cy, r, 'none', j === 1 && i ? teal : gray, j === 1 && i ? 2.4 : 1.5) +
                label(cx - r + 6, cy - 30, 'abcd'[j], teal)
            )
            .join('') +
          edgePath([...left.reverse(), ...right.slice(1)], plum, 2.2, 'none', false, '5 4') +
          mark(...M, 'M', -4, -9) +
          mark(...N, 'N', 12, -5) +
          rep(4, (j) => label(277, 30 + 27 * j, 'abcd'[j] + '  ' + j * 5 + ' V', j === 1 && i ? teal : ink))
        if (!i) return art + label(284, 178, '虚线为轨迹', plum)
        if (i === 1)
          return (
            art +
            [M, N]
              .map((pt) => {
                const [dx, dy] = E(pt)
                return arrow(...pt, pt[0] + dx * 2100, pt[1] + dy * 2100, rust, 2.6)
              })
              .join('') +
            caption(291, 149, '局部场强', brick) +
            caption(293, 181, 'N 更大', brick)
          )
        return (
          art +
          point(...top, brick) +
          label(154, 124, '电势最高', brick) +
          caption(292, 153, '带正电') +
          caption(291, 185, '此处最慢', teal)
        )
      },
      [
        [
          '沿法线比强弱',
          tex`等势面相邻电势差为 $5\,\mathrm V$。越靠近 $N$ 的区域线距越小，故 $E_N>E_M$。场强垂直等势面、由高电势指向低电势，轨迹弯向这一侧，粒子带正电。`,
        ],
        [
          '沿轨迹找极值',
          tex`从 $M$ 往内再往外走，电势先升后降，最高处轨迹与等势面相切。此时电势能最大，动能最小。又 $\varphi_M>\varphi_N$，故 $E_{\mathrm pM}>E_{\mathrm pN}$。`,
        ],
      ],
      219
    )

    examFigure(
      'P2024-辽宁-6',
      '重力和水平电场共同作用，初速度与虚线垂直',
      (i) => {
        const x = 68,
          y = 121,
          a = 56
        const at = (t) => [x + a * (t + (t * t) / 2), y + a * (-t + (t * t) / 2)]
        let art =
          dash(x - 47, y - 47, x + 71, y + 71, gray, 1.5) +
          right(x, y, -45, 12) +
          vec(x, y, x + 49, y - 49, 'v₀', 136, 69, teal) +
          mark(x, y, 'O', -13, 15)
        if (!i)
          return (
            art +
            caption(249, 43, '初速沿虚线时') +
            caption(249, 74, '轨迹是直线') +
            label(251, 145, '现在改为垂直抛出', teal) +
            label(254, 178, '初速如图', teal)
          )
        art += dash(x, y, 329, y, gray) + curve(at, 0, 2, teal, 2.5, 80) + mark(...at(2), '同高', 17, 26)
        if (i === 1)
          return (
            art +
            vec(x, y, x + 49, y + 49, '合力', 143, 173, brick) +
            dash(x + 49, y, x + 49, y + 49, blue) +
            dash(x, y + 49, x + 49, y + 49, blue) +
            caption(248, 39, '沿合力方向') +
            caption(248, 69, '从静止加速', brick)
          )
        return (
          art +
          vec(x, y, x + 49, y, '电场力', 138, 143, blue) +
          vec(x, y, x, y + 49, 'mg', 41, 166, brick) +
          dim(x, 189, at(2)[0], 189, blue) +
          label(180, 211, '向右的水平位移', blue) +
          label(260, 56, '重力总功为零', gray)
        )
      },
      [
        [
          '先定位合力',
          tex`初速沿虚线会做直线运动，合力必沿虚线。重力向下，故合力指向右下方。现在垂直抛出，沿合力的分速度从零增大，垂直分量不变，速率增大。`,
        ],
        [
          '看回到同高处',
          tex`起、终点等高，重力做功代数和为零。电场力水平向右，水平位移也向右，故电场力做正功，电势能减少，动能增加。`,
        ],
      ],
      225
    )

    examFigure(
      'P2024-重庆-6',
      '负电荷在 x₂ 处动能为 1.5 eV，沿 x 正向运动',
      (i) => {
        const x = 84,
          y = 128,
          Y = (v) => y - v * 40
        const s = (t) => 3 * t * t - 2 * t * t * t,
          t2 = bisect((t) => s(t) - 2 / 3, 0, 1)
        const x1 = 127,
          x3 = 239,
          x2 = x1 + (x3 - x1) * t2
        const a = x1 + (x3 - x1) * bisect((t) => s(t) - 1 / 6, 0, 1),
          b = x3 + 77 * sqrt(2.5 / 3.45)
        let art =
          axis(x, y, 331, 16, 'x', '', 198, 15) +
          label(82, 16, 'φ / V') +
          [-1, 1, 2]
            .map(
              (v, j) =>
                label(67, Y(v) + 4, ['−1', '1', '2'][j], gray) + dash(x, Y(v), [x1, x2, x3][j], Y(v), light)
            )
            .join('') +
          [
            [29, -1],
            [x1, -1],
            [x2, 1],
            [x3, 2],
          ]
            .map(
              ([u, h], j) =>
                dash(u, y, u, Y(h), gray) + label(u, y + (j < 2 ? -9 : 18), ['x₀', 'x₁', 'x₂', 'x₃'][j])
            )
            .join('') +
          curve((t) => [x - 55 * t, Y(-t * t)], 0, 1, teal, 2.4, 36) +
          curve((t) => [x + 43 * t, Y(-s(t))], 0, 1, teal, 2.4, 38) +
          curve((t) => [x1 + (x3 - x1) * t, Y(3 * s(t) - 1)], 0, 1, teal, 2.4, 80) +
          curve((t) => [x3 + 77 * t, Y(2 - 3.45 * t * t)], 0, 1, teal, 2.4, 42) +
          point(x2, Y(1), brick)
        if (!i) return art + arrow(x2, y, x2 + 48, y, brick, 2.6) + label(209, 208, '向右经过 x₂', brick)
        if (i === 1)
          return (
            art +
            charge(x2, y, -1, 8) +
            label(154, 63, 'φ = 1 V', brick) +
            stripe('总能量  1.5 eV − 1 eV = 0.5 eV', 215)
          )
        return (
          art +
          dash(93, Y(-0.5), 333, Y(-0.5), brick, 2.2, '6 4') +
          label(44, Y(-0.5) + 4, '−0.5', brick) +
          point(a, Y(-0.5), brick) +
          point(b, Y(-0.5), brick) +
          arrow(a, 188, b, 188, brick, 2.5, 8, '', true) +
          label((a + b) / 2, 212, '两个转折点之间', brick)
        )
      },
      [
        [
          '先定总能量',
          tex`在 $x_2$ 读到 $\varphi=1\,\mathrm V$。电荷量为 $-e$，电势能为 $-1\,\mathrm{eV}$，故动能与电势能之和为 $0.5\,\mathrm{eV}$。`,
        ],
        [
          '横线截出运动区间',
          tex`转折点动能为零，故 $-e\varphi=0.5\,\mathrm{eV}$，即 $\varphi=-0.5\,\mathrm V$。从 $x_2$ 出发，可达区间要求 $\varphi\ge-0.5\,\mathrm V$，两端最近交点分居 $x_3$ 两侧。`,
        ],
      ],
      231
    )
  }

  {
    examFigure(
      'P2025-云南-4',
      '介电电泳实验中 a、b、c、d 所在的等势线',
      (i) => {
        if (!i) {
          let art = l(26, 108, 320, 108, teal, 1.8) + label(286, 99, '0 V', teal)
          for (const [j, v] of [-2, -1, 1, 2].entries()) {
            const t = v * 0.58,
              r = 29 / abs(Math.sinh(t)),
              y = 108 + 29 / Math.tanh(t)
            const [u, w] = xy(143, y, r, [19, -170, 139, 38][j])
            art +=
              o(143, y, r, 'none', v < 0 ? blue : brick, 1.9) +
              mark(u, w, 'abcd'[j], j === 0 || j === 3 ? 17 : -15, 4) +
              label(143, y + 5 + (abs(v) === 1 ? 21 * v : 0), sign(v) + ' V', v < 0 ? blue : brick)
          }
          return art + caption(259, 43, '非匀强场') + caption(258, 174, '电子 b → c')
        }
        const y = (v) => 106 - (i === 1 ? 1 : -1) * 34 * v
        const X = i === 1 ? 174 : 182
        let art =
          caption(271, 44, i === 1 ? '按电势排' : '按电势能排') +
          rep(5, (j) => {
            const v = j - 2,
              Y = y(v),
              tone = v === -1 ? blue : v === 1 ? brick : light
            return (
              l(33, Y, X, Y, tone, abs(v) === 1 ? 2.8 : 1.5) +
              (abs(v) === 1 ? label(66, Y + 5, v === 1 ? 'c' : 'b', tone) : '') +
              label(125, Y + 5, sign(i === 1 ? v : -v) + (i === 1 ? ' V' : ' eV'), abs(v) === 1 ? tone : gray)
            )
          }) +
          arrow(X + 15, y(-1), X + 15, y(1), teal, 2.6)
        if (i === 1)
          return (
            art +
            label(269, 91, '先取起点', blue) +
            label(269, 121, '再减终点', brick) +
            tag(274, 169, '得到 −2 V', teal, 14, 115, fog)
          )
        return (
          art +
          charge(197, 106, -1, 9) +
          label(278, 91, '减少 2 eV', brick) +
          label(277, 133, '电场力', teal) +
          label(277, 163, '做正功', teal)
        )
      },
      [
        [
          '先排电势',
          tex`只看起点与终点。$b$ 在 $-1\,\mathrm V$ 面，$c$ 在 $+1\,\mathrm V$ 面。依次相减，$U_{bc}=-1\,\mathrm V-1\,\mathrm V=-2\,\mathrm V$。`,
        ],
        [
          '乘电子电荷',
          tex`电子的电荷量为 $-e$，故 $W=(-e)U_{bc}=+2\,\mathrm{eV}$。也可以看势能，它从 $+1\,\mathrm{eV}$ 降至 $-1\,\mathrm{eV}$。`,
        ],
      ],
      216
    )

    examFigure(
      'P2025-北京-20',
      '正金属圆筒与负轴线，横截面上三条同心轨道',
      (i) => {
        const cyl = (x, y) =>
          g(
            x,
            y,
            ellipse(0, 44, 56, 19, light, ink) +
              crisp(
                r(-56, -42, 112, 88, gray) +
                  r(-52, -42, 89, 88, light) +
                  r(-45, -42, 14, 87, ice) +
                  r(-31, -42, 4, 87, white)
              ) +
              l(-56, -42, -56, 44, ink, 2) +
              l(56, -42, 56, 44, ink, 2) +
              ellipse(0, -42, 56, 19, ice, ink) +
              ellipse(0, -42, 50, 14, gray, ink) +
              l(0, -81, 0, -29, ink, 3) +
              dash(0, -29, 0, 45, blue, 1.9) +
              polarity(40, -8, 1, brick, 5) +
              polarity(-18, -73, -1, blue, 5)
          )
        if (!i)
          return (
            cyl(84, 101) +
            label(32, 27, 'B 线', blue) +
            label(124, 121, 'A', brick) +
            split(160, 12, 191) +
            rep(3, (j) => arc(256, 98, 23 + 23 * j, 0, 360, gray, 1.5, '4 4')) +
            rep(
              3,
              (j) =>
                arrow(256, 98, ...xy(256, 98, 23 + 23 * j, -65 + 65 * j), teal, 2.3, 6) +
                label(...xy(256, 98, 36 + 23 * j, -65 + 65 * j), ['r₁', 'r₂', 'r₃'][j], teal)
            ) +
            charge(256, 98, -1, 8) +
            label(82, 196, '正筒、负线', teal) +
            label(259, 204, '半径等差', gray)
          )
        if (i === 1)
          return (
            o(115, 108, 83, ice, gray, 9) +
            rep(10, (j) => polarity(...xy(115, 108, 82, 36 * j), 1, brick, 4.5)) +
            charge(115, 108, -1, 12) +
            label(114, 139, 'B') +
            label(213, 88, 'A') +
            vec(...xy(115, 108, 71, -29), ...xy(115, 108, 23, -29), 'E', 151, 72, teal) +
            arrow(134, 108, 190, 108, brick, 2.6) +
            charge(145, 108, -1, 9) +
            label(281, 48, '负电尘埃', blue) +
            label(281, 93, '向外筒移动', brick) +
            label(282, 138, '电势升高', teal) +
            label(282, 176, '电场做正功', teal)
          )
        if (i === 2) {
          const X = (t) => 46 + 82 * t,
            Y = (t) => 165 - 103 / t
          return (
            axis(46, 165, 319, 20, 'r', 'E') +
            [1, 2]
              .map((t, j) =>
                edgePath(
                  [
                    [X(t), 165],
                    ...Array.from({ length: 33 }, (_, k) => [X(t + k / 32), Y(t + k / 32)]),
                    [X(t + 1), 165],
                  ],
                  j ? blue : rust,
                  1.5,
                  j ? ice : warm
                )
              )
              .join('') +
            curve((t) => [X(t), Y(t)], 0.81, 3.27, teal, 2.6, 100) +
            rep(3, (j) => label(X(j + 1), 185, ['r₁', 'r₂', 'r₃'][j])) +
            label(238, 45, '场强与半径成反比', teal) +
            stripe('同样宽度，外段面积较小', 214)
          )
        }
        return (
          arc(112, 112, 70, 0, 360, gray, 1.7, '5 4') +
          charge(182, 112, -1, 10) +
          dim(42, 112, 182, 112, gray) +
          label(112, 89, '2a', teal) +
          charge(112, 112, 1, 13) +
          arrow(170, 132, 52, 132, blue, 2.5) +
          label(112, 155, '电子位移', blue) +
          vec(51, 24, 172, 24, 'E', 186, 29, teal) +
          caption(274, 60, '基态氢原子') +
          label(278, 107, '电离所需能量', teal) +
          caption(275, 136, '13.6 eV', brick) +
          label(277, 177, '估计场强量级', gray)
        )
      },
      [
        ['追踪负电尘埃', tex`从负极附近移向正极，电势升高 $U$。尘埃电荷量为 $-Q$，故 $W=(-Q)(-U)=QU$。`],
        [
          '比较圆轨道',
          tex`由 $qE=mv^2/r$ 及 $E=2k\lambda/r$，动能均为 $kq\lambda$。比较能量差，只需比向外移动时克服电场力所做的功。外段的场强处处小于内段对应值，故 $E_3-E_2<E_2-E_1$。`,
        ],
        [
          '估计电离场强',
          tex`按题设玻尔模型，外电场在原子范围内近似均匀。用轨道直径 $2a$ 估计沿受力方向的最大位移，令 $2aeE\approx13.6\,\mathrm{eV}$，得 $E\approx1.3\times10^{11}\,\mathrm{V/m}$。`,
        ],
      ],
      230
    )

    examFigure(
      'P2025-北京-8',
      '山顶 M 与等高线上的 A、B 两点',
      (i) => {
        if (i === 1)
          return (
            edgePath(
              [
                [31, 151],
                [221, 43],
                [302, 151],
              ],
              pine,
              2.7,
              fog
            ) +
            dash(221, 43, 221, 151, gray) +
            label(205, 115, 'h', teal) +
            mark(31, 151, 'A', -5, 23) +
            mark(302, 151, 'B', 4, 22) +
            mark(221, 43, 'M', 17, -8) +
            arrow(194, 45, 129, 45 + (65 * 108) / 190, teal, 2.6) +
            arrow(244, 53, 286, 109, brick, 2.6) +
            label(78, 71, '较缓', teal) +
            label(308, 84, '较陡', brick) +
            stripe('同一落差，末速相同', 204)
          )
        const pt = (k, a) => [150 + 16 * k + (133 - 27 * k) * cos(rad(a)), 105 + (90 - 19 * k) * sin(rad(a))]
        const A = pt(1, 195),
          B = pt(1, 18),
          M = [214, 105]
        let art =
          rep(5, (j) =>
            edgePath(
              Array.from({ length: 90 }, (_, k) => pt(j, k * 4)),
              i ? teal : pine,
              1.75,
              [ice, fog, '#c1e3d4', '#a8d8c4', warm][j]
            )
          ) +
          rep(5, (j) => label(...pt(j, 111), '' + 10 * j, gray)) +
          dash(...A, ...M, ink) +
          dash(...M, ...B, ink) +
          mark(...M, 'M', -8, -14) +
          mark(...A, 'A', -15, 2) +
          mark(...B, 'B', 21, 12)
        if (!i) return art + label(310, 30, '俯视图', gray)
        return (
          art +
          dim(...pt(0, 184), ...pt(1, 184), brick) +
          dim(...pt(0, 3), ...pt(1, 3), brick) +
          label(62, 36, '左疏', teal) +
          label(312, 74, '右密', brick) +
          label(295, 186, '看成等势线', gray)
        )
      },
      [
        [
          '把滑道展开',
          tex`右侧滑道更陡，沿坡加速度更大。两条滑道的竖直落差相等，忽略阻力，用 $mgh=mv^2/2$ 得到相同的末速。`,
        ],
        [
          '类比等势线',
          tex`改把图中各线看成等势线。相邻线间电势差相等，右侧法向线距更小，单位距离上的电势降落更大。`,
        ],
      ],
      219
    )
  }

  {
    examFigure(
      'P2025-四川-3',
      '正电小球依次经过直管和两段相切的半圆弯管',
      (i) => {
        const x = 109,
          y = 108,
          R = 60
        const pts = [
          [x - R, y - R],
          [x - R, y],
          [x, y + R],
          [x + R, y],
          [x + 2 * R, y - R],
          [x + 3 * R, y],
        ]
        const shape = (c, w) =>
          l(...pts[0], ...pts[1], c, w) + arc(x, y, R, 0, 180, c, w) + arc(x + 2 * R, y, R, 180, 360, c, w)
        let art =
          shape(ink, 13) +
          shape(light, 10) +
          shape(ice, 6) +
          pts
            .map(([u, v], j) =>
              label(u + [-18, -18, 0, 0, 0, 17][j], v + [2, 5, 24, 26, -14, 4][j], 'abcdef'[j])
            )
            .join('') +
          charge(x, y, 1, 12) +
          label(x, 87, 'O')
        if (!i)
          return (
            art +
            arrow(x - R, y - R + 10, x - R, y - 9, teal, 2.8) +
            charge(x - R, y - R, 1, 7) +
            dash(x - R, y, x - 14, y, gray) +
            label(74, 96, 'R', gray) +
            label(85, 57, 'R', gray) +
            label(263, 188, '俯视图', gray)
          )
        if (i === 1)
          return (
            art +
            arcArrow(x, y, R, 90, 0, rust, 3.2) +
            [0, 45, 90].map((a) => dash(x, y, ...xy(x, y, R, a), teal)).join('') +
            label(136, 97, 'R', teal) +
            label(245, 167, 'c 到 d 等距', teal)
          )
        return (
          art +
          arcArrow(x + 2 * R, y, R, 180, 270, rust, 3.2) +
          dash(x, y, ...pts[3], teal) +
          dash(x, y, ...pts[4], teal) +
          label(170, 72, '√5 R', teal) +
          label(139, 100, 'R', teal) +
          label(247, 158, 'd 到 e 变远', brick) +
          tag(252, 193, '电势能降低', pine, 14, 133, fog)
        )
      },
      [
        [
          '先找圆心',
          tex`在 $bcd$ 上，球到场源 $O$ 的距离恒为 $R$。库仑力与运动方向垂直，从 $c$ 到 $d$ 电场力不做功，电势能不变。`,
        ],
        [
          '换到第二段圆弧',
          tex`越过 $d$，管道的圆心改变，场源仍在 $O$。到 $e$ 时距离增至 $\sqrt{(2R)^2+R^2}=\sqrt5 R$。两球同号，逐渐远离时斥力做正功，电势能降低。`,
        ],
      ],
      211
    )

    examFigure(
      'P2025-山东-11',
      '半球形碗内的正电球 A、B 及弦 AB 的三等分点',
      (i) => {
        const x = 161,
          y = 42,
          R = 119
        const A = xy(x, y, R, 135),
          B = xy(x, y, R, 15),
          C = xy(x, y, R, 90),
          D = xy(x, y, R, 75)
        const chord = (t) => A.map((u, j) => u + t * (B[j] - u))
        if (i === 2) {
          const X = (t) => 43 + 272 * t,
            Y = (t) => 163 - 182 * (3 / hypot(t - 0.5, sqrt(3) / 2) - 2.91)
          return (
            caption(180, 25, '沿 OD 叠加两份电势') +
            arrow(43, 178, 330, 178, ink, 1.5) +
            arrow(43, 178, 43, 37, ink, 1.5) +
            label(25, 45, 'φ') +
            curve((t) => [X(t), Y(t)], 0, 1, teal, 2.7, 100) +
            dash(X(0.5), Y(0.5), X(0.5), 178, gray) +
            point(X(0.5), Y(0.5), teal) +
            label(X(0.5), 46, '两距离同时最短', teal) +
            label(X(0), 202, 'O') +
            label(X(1), 202, 'D') +
            label(X(0.5), 202, 'AB 中点', gray)
          )
        }
        if (i === 3)
          return (
            charge(46, 91, 1, 14) +
            charge(314, 91, 1, 14) +
            label(46, 59, 'A · 2q', brick) +
            label(314, 59, 'B · q', brick) +
            dash(61, 91, 299, 91, gray) +
            [1 / 3, 2 / 3]
              .map((t, j) => {
                const u = 46 + t * 268
                return (
                  mark(u, 91, j ? 'F' : 'E', 0, -22) +
                  arrow(u, 91, u + 36 * (j ? -0.5 : 1.75), 91, teal, 2.8) +
                  label(u, 135, j ? '向左' : '向右', teal)
                )
              })
              .join('') +
            label(180, 177, '取三分之一弦长为距离单位') +
            label(180, 204, '电场强度不能按标量相加', gray)
          )
        let art =
          panel(118, 161, 85, 16, 'sand') +
          shelf(70, 177, 252) +
          arc(x, y, R + 3, 0, 180, ink, 8) +
          arc(x, y, R + 3, 0, 180, light, 5) +
          dash(...A, ...B, gray) +
          dash(x, y, ...C, gray) +
          dash(x, y, ...D, teal) +
          dash(x, y, ...A, gray) +
          right(...chord(0.5), -15, 9) +
          charge(...A, 1, 12) +
          charge(...B, 1, 12) +
          label(A[0] - 29, A[1] - 1, 'A') +
          label(B[0] + 21, B[1] - 8, 'B') +
          mark(x, y, 'O', 0, -13) +
          mark(...C, 'C', -13, 0) +
          mark(...D, 'D', 14, -2) +
          label(51, 156, '+2q', brick) +
          label(309, 94, '+q', brick)
        if (!i)
          return (
            art +
            mark(...chord(1 / 3), 'E', -6, 16) +
            mark(...chord(2 / 3), 'F', 3, 18) +
            arc(x, y, 31, 90, 135, gray) +
            label(140, 89, '45°', gray) +
            label(177, 211, 'AB = √3 R', teal)
          )
        return (
          art +
          dash(...C, ...A, brick) +
          dash(...C, ...B, brick) +
          dash(...D, ...A, teal) +
          dash(...D, ...B, teal) +
          label(254, 31, 'AD = BD = R', teal) +
          label(179, 211, '按 2q 和 q 分别算电势贡献', brick)
        )
      },
      [
        [
          '比较 C 与 D',
          tex`$AB=\sqrt3 R$，故 $\angle AOB=120^\circ$，$AD=BD=R$。以 $kq/R$ 为单位，$D$ 处为 $3$，$C$ 处为 $2/(2\sin22.5^\circ)+1/(2\sin37.5^\circ)\approx3.43$，电势更高。`,
        ],
        [
          '沿 OD 比距离',
          tex`$OD$ 在 $AB$ 的中垂线上。由 $O$ 到 $D$，至两个点电荷的距离同时先减小后增大，两份正电势相加，经过弦中点时电势最高。`,
        ],
        [
          '复核 E、F 的方向',
          tex`设 $AE=EF=FB=l$，以 $kq/l^2$ 为场强单位，向右为正。$E$ 处合场为 $2-1/4=7/4$，$F$ 处为 $2/4-1=-1/2$。两处大小、方向均不同。`,
        ],
      ],
      228
    )

    examFigure(
      'P2025-广西-14',
      '负电粒子的椭圆轨道，源电荷固定在左焦点 F',
      (i) => {
        const x = 112,
          y = 101,
          a = 83,
          e = 0.6,
          f = a * e,
          b = a * sqrt(1 - e * e),
          u = x - f
        if (i === 2) {
          const X = (z) => 43 + 111 * z,
            Y = (z) => 160 - 67 * (z - 0.5)
          return (
            axis(43, 160, 326, 14, '', '') +
            label(28, 27, 'v²') +
            label(328, 181, '1 / r') +
            dash(X(0.5), 160, X(1 / (1 + e)), Y(1 / (1 + e)), plum, 2.2, '4 3') +
            l(X(1 / (1 + e)), Y(1 / (1 + e)), X(1 / (1 - e)), Y(1 / (1 - e)), teal, 2.8) +
            mark(X(0.5), 160, '1 / (2a)', 0, 23, plum) +
            mark(X(1), Y(1), 'B', 15, 7, teal) +
            mark(X(2.5), Y(2.5), 'A', 13, 2, teal) +
            label(128, 62, '虚线为外推', plum) +
            stripe('横轴截距代入直线关系式', 213)
          )
        }
        let art =
          ellipse(x, y, a, b, white, ink) +
          dash(x - a, y, x + a, y, gray) +
          dash(x, y, x, y - b, gray) +
          mark(x - a, y, 'A', -16, 6) +
          mark(x, y - b, 'B', 0, -11) +
          charge(u, y, 1, 12) +
          label(u, 130, 'F') +
          point(x + f, y, gray)
        if (i === 1)
          return (
            art +
            l(u, y, x, y - b, teal, 2.2) +
            l(x + f, y, x, y - b, teal, 2.2) +
            label(74, 63, 'a', teal) +
            label(154, 63, 'a', teal) +
            dim(u, 149, x + f, 149, gray) +
            label(x, 153, 'c') +
            caption(274, 48, '半短轴端 B') +
            label(275, 94, '到两焦点等距', teal) +
            caption(276, 143, 'AF = a − c/2') +
            stripe('焦距 c 为两焦点间的距离', 206)
          )
        return (
          art +
          charge(x - a * 0.57, y - b * sqrt(1 - 0.57 ** 2), -1, 8) +
          axis(235, 152, 336, 43, '', '') +
          label(219, 44, 'v²') +
          label(328, 175, '1 / r') +
          dash(254, 152, 258.75, 145.5, gray) +
          l(258.75, 145.5, 330, 48, teal, 2.4) +
          label(252, 177, '1 / (2a)', gray) +
          label(111, 195, '半长轴 a，焦距 c', gray)
        )
      },
      [
        [
          '先读焦距再求功',
          tex`由椭圆定义 $BF=a$，故 $\varphi_B=kQ/a$。又 $AF=a-c/2$，$A$ 处电势更高，负电荷从 $A$ 到 $B$ 的电场力功为 $-kQq[1/(a-c/2)-1/a]$。`,
        ],
        [
          '读外推截距',
          tex`仅电场力做功，故 $E=mv^2/2-kQq/r$ 守恒。改写成 $v^2$ 关于 $1/r$ 的一次式，把外推截距 $(1/(2a),0)$ 代入，得 $E=-kQq/(2a)$。该截距无需由真实轨迹达到。`,
        ],
      ],
      227
    )
  }

  {
    examFigure(
      'P2025-河北-1',
      '矛尖附近同一条电场线上的 a、b、c、d 四点',
      (i) => {
        const x = 20,
          y = -18,
          R = 221
        if (i === 2)
          return (
            rep(4, (j) =>
              g(
                56 + j * 82,
                64 + j * 29,
                l(-28, 0, 28, 0, j ? gray : brick, 2.3) +
                  label(0, -11, 'dcba'[j], j ? teal : brick, 17) +
                  (j < 3 ? arrow(32, 2, 54, 22, teal, 1.8, 7) : '')
              )
            ) +
            caption(180, 25, '只比较电势的高低') +
            stripe('沿场线依次降低，d 最高', 199)
          )
        let art = turn(x, y, R, 86, 9, i ? teal : ink, 2.6)
        art += [19, 39, 58, 74]
          .map((a, j) => {
            const A = xy(x, y, R, a),
              B = xy(x, y, R - 19, a)
            return (
              point(...A) +
              label(B[0], B[1] + 4, 'abcd'[j], ink, 16) +
              (i && j ? turn(x, y, R, a - 2, a - 14, teal, 3) : '')
            )
          })
          .join('')
        if (!i)
          return (
            art +
            caption(100, 55, '一条电场线') +
            g(
              292,
              166,
              steel(0, 0, 0, -50, 10, 'sand') +
                panel(-9, -58, 18, 14, 'ochre') +
                edgePath(
                  [
                    [-12, -68],
                    [0, -123],
                    [12, -68],
                    [0, -56],
                  ],
                  ink,
                  2,
                  light
                ) +
                edgePath(
                  [
                    [0, -61],
                    [0, -115],
                    [9, -69],
                  ],
                  gray,
                  1,
                  gray
                ),
              13
            ) +
            label(292, 193, '长矛', gray)
          )
        return (
          art +
          caption(110, 57, '沿箭头读') +
          label(102, 99, 'd → c → b → a', teal) +
          label(269, 139, '电势降低', teal)
        )
      },
      [
        [
          '从箭头找顺序',
          tex`图上只有一条电场线。先看末端箭头，再沿弯曲的线追踪，按电场方向依次经过 $d$、$c$、$b$、$a$。`,
        ],
        [
          '把顺序改成高低',
          tex`正试探电荷沿电场线移动，电场力做正功，电势逐渐降低。因此 $\varphi_d>\varphi_c>\varphi_b>\varphi_a$，无需比较相邻点的距离。`,
        ],
      ],
      220
    )

    examFigure(
      'P2025-浙江（1月）-4',
      '三点电荷附近的两组曲线，d、e、f 依次等距',
      (i) => {
        if (i === 2)
          return (
            caption(180, 31, '把两条路的起点放在同一等势线上') +
            l(38, 78, 322, 78, teal, 2.6) +
            mark(78, 78, 'a', 0, -12) +
            mark(282, 78, 'f', 0, -12) +
            mark(180, 166, 'b', 0, 21) +
            arrow(80, 81, 176, 162, gray, 1.9, 7, '5 4') +
            arrow(280, 81, 184, 162, gray, 1.9, 7, '5 4') +
            charge(100, 98, -1, 8) +
            charge(260, 98, -1, 8) +
            label(180, 110, '相同电势差', teal) +
            stripe('相同的电子电荷量，电场功相等', 213)
          )
        // Integrate electric-field tangents and solve the equipotentials in
        // the same representative three-charge geometry, keeping d,e,f collinear.
        const x = 138,
          y = 105,
          q = [
            [x, y, -1.3],
            [126, 148, 1],
            [214, 148, 1],
          ]
        const phi = (x, y) => fieldAt(x, y, q)[2]
        const radius = (a, c) => bisect((r) => phi(...xy(x, y, r, a)) - c, 0.5, 135, 20)
        const V = phi(x, 24)
        const A = xy(x, y, radius(-166, V), -166)
        const inside = ([x, y]) => x >= 13 && x < 250 && y > 9 && y < 213
        function stream(seed, s) {
          const pts = [seed]
          for (let n = 0; n < 205; n++) {
            const [xx, yy] = pts.at(-1)
            const [ex, ey] = fieldAt(xx, yy, q)
            const [gx, gy] = fieldAt(...xy(xx, yy, 0.8, atan2(ey, ex) / degree + (s < 0 ? 180 : 0)), q)
            const next = xy(xx, yy, 1.6, atan2(gy, gx) / degree + (s < 0 ? 180 : 0))
            if (!inside(next) || q.some(([a, b]) => hypot(a - next[0], b - next[1]) < 5)) break
            pts.push(next)
          }
          return edgePath(pts, gray, 1.25, 'none', false)
        }
        const field = (j, a) => stream(xy(q[j][0], q[j][1], 6, a), q[j][2])
        let art =
          rep(13, (j) => field(0, (j * 360) / 13 + 9)) +
          rep(5, (j) => field(1, 25 + j * 33)) +
          rep(5, (j) => field(2, -32 + j * 32)) +
          [
            [164, 174],
            [196, 97],
          ]
            .map((point) => stream(point, -1) + stream(point, 1))
            .join('')
        for (const [k, z] of [V, phi(x, 78), phi(x, 88)].entries()) {
          const pts = Array.from({ length: 120 }, (_, j) => xy(x, y, radius(j * 3, z), j * 3))
          art += edgePath(pts, i && !k ? teal : gray, i && !k ? 2.8 : 1.5)
        }
        return (
          art +
          q.map(([x, y, v]) => charge(x, y, v, 9)).join('') +
          mark(...A, 'a', -9, -7) +
          mark(164, 174, 'b', 8, 15) +
          mark(196, 97, 'c', 12, -5) +
          [78, 51, 24].map((v, j) => mark(x, v, 'def'[j], 14, -1, j === 2 && i ? teal : ink)).join('') +
          (i
            ? caption(295, 54, '追同一条') +
              caption(295, 88, '等势线', teal) +
              label(298, 150, 'a、f 等势', teal)
            : caption(295, 84, '间距相等') + label(294, 125, 'de = ef', gray))
        )
      },
      [
        [
          '识别两组线',
          tex`从正电荷出发、指向负电荷的曲线是电场线。另一组与它们正交，沿经过 $f$ 的等势线向左下追踪，经过 $a$，故 $\varphi_f=\varphi_a$。`,
        ],
        [
          '换路径仍等功',
          tex`虚箭头只示起止点。电子的电场力功为 $-e(\varphi_\text{初}-\varphi_b)$。初态等势，末态相同，故两次做功相等。$de=ef$ 在非匀强场中不保证电势差相等。`,
        ],
      ],
      228
    )

    examFigure(
      'P2025-海南-6',
      '对称的电势曲线及电子释放点 M',
      (i) => {
        const x = 177,
          y = i === 2 ? 45 : 159,
          f = (t) => ((i === 2 ? 1 : -1) * 119) / (1 + (t / 55) ** 2)
        const dx = [-82, 27, 82]
        let art =
          axis(x, y, 331, 15, 'x', i === 2 ? 'Eₚ' : 'φ', 197, 16) +
          curve((t) => [x + t, y + f(t)], -145, 145, i === 2 ? brick : teal, 2.7, 120) +
          dx
            .map(
              (u, j) =>
                dash(x + u, y, x + u, y + f(u), gray) + label(x + u, y + (i === 2 ? -11 : 20), 'MPN'[j])
            )
            .join('') +
          label(x - 12, y + (i === 2 ? -7 : 20), 'O', gray)
        if (!i)
          return (
            art +
            point(x + dx[0], y + f(dx[0]), blue) +
            charge(84, 83, -1, 8) +
            label(86, 56, '由 M 静止释放', blue)
          )
        return (
          art +
          dx
            .slice(0, 2)
            .map(
              (u, j) =>
                l(x + u, y + f(u), 305, y + f(u), j ? plum : blue, 1.7, '5 3') +
                point(x + u, y + f(u), j ? plum : blue)
            )
            .join('') +
          tag(
            165,
            208,
            i === 1 ? '电势  M 低于 P' : '电势能  M 高于 P',
            i === 1 ? teal : brick,
            14,
            191,
            i === 1 ? fog : warm
          )
        )
      },
      [
        ['读纵坐标', tex`$M$、$N$ 关于纵轴对称，电势相同。$P$ 更靠近曲线最高点，$\varphi_P>\varphi_M$。`],
        [
          '换成电子的势能',
          tex`把每点的电势乘以负电荷量 $-e$。电势越高，电子的电势能越低。所以在 $M$ 的电势能高于在 $P$ 的值，电子由 $M$ 到 $P$ 动能增加。`,
        ],
      ],
      224
    )
  }

  {
    examFigure(
      'P2025-湖南-8',
      'O、A、B 三点分别放入不同试探电荷，电势能相等',
      (i) => {
        const x = 62,
          y = 154,
          d = 152,
          u = x + d,
          v = y - (3 * d) / 4
        let art =
          axis(x, y, 323, 17, 'x', 'y', 187, 27) +
          dash(x, v, u, v, gray) +
          dash(u, y, u, v, gray) +
          mark(x, y, 'O', -13, 20) +
          mark(u, y, 'A', 6, 20) +
          mark(u, v, 'B', 13, -7)
        if (!i)
          return (
            art +
            label(u + 46, y - 11, '(d, 0)') +
            label(284, v + 11, '(d, 3d/4)') +
            label(x + 21, y - 20, '+q', brick) +
            label(u - 17, y - 16, '−q', blue) +
            label(u - 23, v - 9, '+2q', brick) +
            stripe('电势能均为同一个正值', 209)
          )
        const m = x + d / 2,
          k = y - d / 2
        art += l(m, y, u, k, teal, 2.6) + mark(m, y, '0', 0, 22, teal) + mark(u, k, '0', 17, 4, teal)
        if (i === 1)
          return (
            art +
            label(x + 18, y - 20, '+1', brick) +
            label(u + 24, y - 16, '−1', blue) +
            label(u - 28, v - 9, '+1/2', brick) +
            tag(125, 79, '零电势线', teal, 14, 101, fog) +
            label(176, 211, '以 Eₚ / q 为电势单位', gray)
          )
        const w = d / 4
        return (
          art +
          dash(x + w - 22, y + w + 22, m, y, teal) +
          arrow(x, y, x + w, y + w, brick, 2.8) +
          right(x + w, y + w, -135, 10, brick) +
          vec(237, 73, 290, 126, 'E', 297, 108, brick) +
          arc(m, y, 26, -45, 0, gray) +
          label(172, 133, '45°', gray) +
          label(214, 207, '取 O 到零电势线的垂距', teal)
        )
      },
      [
        [
          '用等势能找零点',
          tex`以 $E_{\mathrm p}/q$ 为电势单位，$O$、$A$、$B$ 依次为 $1,-1,1/2$。匀强场中沿直线均匀变化，$OA$ 中点及从 $A$ 向 $B$ 走 $2/3$ 段处都是零电势点。`,
        ],
        [
          '垂直投影',
          tex`这两个零点的水平、竖直坐标差均为 $d/2$。电场指向右下方，$O$ 到零电势线的距离为 $(d/2)\cos45^\circ$，故 $E=2\sqrt2 E_{\mathrm p}/(qd)$。`,
        ],
      ],
      225
    )

    examFigure(
      'P2025-甘肃-5',
      '非平行极板间 M、N 同在一条虚线上，N、P 同在一条实线上',
      (i) => {
        const x = -21,
          y = 114,
          a = 17,
          b = 7
        const at = (r, t) => xy(x, y, r, t)
        const M = at(139, -b),
          N = at(231, -b),
          P = at(231, b)
        let art =
          rep(2, (j) => {
            const d = j ? 1 : -1
            return (
              steel(...at(112, d * a), ...at(328, d * a), 10, 'slate') +
              rep(4, (k) => polarity(...at(136 + k * 51, d * a), -d, ink, 3.2))
            )
          }) +
          rep(4, (j) => {
            const r = [139, 176, 231, 304][j]
            return arc(x, y, r, -a + 1, a - 1, j === 2 && i ? brick : gray, j === 2 && i ? 2.6 : 1.6)
          }) +
          [-b, 0, b]
            .map((t) =>
              dash(...at(117, t), ...at(332, t), t === -b && i ? teal : light, t === -b && i ? 2.3 : 1.7)
            )
            .join('') +
          trace('M153 61H38V167H153') +
          g(38, 114, dc(0, 0), 90) +
          mark(...M, 'M', -12, -5) +
          mark(...N, 'N', 15, -6) +
          mark(...P, 'P', 14, 13)
        if (!i) return art + label(103, 25, '实线为电场线', gray) + label(107, 201, '虚线为等势线', teal)
        if (i === 1)
          return (
            art +
            turn(x, y, 231, -4, 5, brick, 2.6) +
            label(104, 29, 'M、N 等势', teal) +
            label(111, 201, '由 N 向 P 电势降低', brick)
          )
        return (
          art +
          arrow(...M, ...P, blue, 2.4, 8, '4 3') +
          charge(161, 121, -1, 9) +
          label(111, 30, '从 M 移至 P', blue) +
          label(113, 203, '负电荷势能增大', brick)
        )
      },
      [
        [
          '先虚线，再实线',
          tex`沿虚线找到 $M$、$N$ 等势。上板接电源正极，沿实线由 $N$ 到 $P$ 顺着电场，电势降低。因此 $\varphi_M=\varphi_N>\varphi_P$。`,
        ],
        [
          '带符号算功',
          tex`虚箭头只标起点和终点。负电荷由 $M$ 到 $P$，$W=q(\varphi_M-\varphi_P)<0$，电势能增加。`,
        ],
      ],
      226
    )

    examFigure(
      'P2025-福建-4',
      '两同心半球极板间的电子轨迹和径向线段 HP、NQ',
      (i) => {
        // Use a confocal ellipse for b. Its point at the end of the minor
        // axis is at r+Δ from O, halfway between its two apsidal radii.
        const x = 172,
          y = 173,
          r = 94,
          d = 16,
          a = r + d,
          B = sqrt(a * a - d * d)
        const P = [x + d, y - B],
          H = [x + (r * d) / a, y - (r * B) / a],
          N = [x + r, y],
          Q = [x + r + 2 * d, y]
        if (i === 2) {
          const X = (t) => 49 + (t - r) * 7.9,
            Y = (t) => 189 - 135 * (r / t) ** 2
          return (
            axis(49, 189, 330, 18, '', 'E') +
            [r, r + d]
              .map((u, j) =>
                edgePath(
                  [
                    [X(u), 189],
                    ...Array.from({ length: 30 }, (_, k) => [X(u + (k * d) / 29), Y(u + (k * d) / 29)]),
                    [X(u + d), 189],
                  ],
                  j ? teal : brick,
                  1.4,
                  j ? fog : warm
                )
              )
              .join('') +
            curve((t) => [X(t), Y(t)], r, r + 2 * d, blue, 2.6, 90) +
            label(X(r), 209, 'N') +
            label(X(r + d), 209, '中点') +
            label(X(r + 2 * d), 209, 'Q') +
            caption(117, 155, '电势降 U', brick) +
            caption(235, 155, '小于 U', teal) +
            label(217, 38, '沿半径向外，场强变小', blue)
          )
        }
        let art =
          [69, 148].map((a) => arc(x, y, a, 180, 360, ink, 7) + arc(x, y, a, 180, 360, light, 4)).join('') +
          l(24, y, 320, y, gray) +
          curve((t) => [x + d + a * cos(t), y + B * sin(t)], PI, 2 * PI, plum, 2.2, 88, '5 3') +
          arc(x, y, r, 180, 360, i ? teal : gray, i ? 2.8 : 1.8, '4 4') +
          [-153, -112, -68, -27]
            .map((t) => arrow(...xy(x, y, 72, t), ...xy(x, y, 145, t), light, 2, 7))
            .join('') +
          dash(x, y, ...P, gray) +
          mark(x, y, 'O', 0, 20) +
          mark(x - r, y, 'M', -3, 19) +
          mark(...N, 'N', -2, 20) +
          mark(...Q, 'Q', 6, 20) +
          mark(...P, 'P', 10, -10) +
          mark(...H, 'H', 14, 17)
        if (!i) return art + caption(171, 130, 'NQ = 2HP') + label(132, 165, 'r', gray)
        return (
          art +
          l(...H, ...P, brick, 3.6) +
          l(...N, x + r + d, y, brick, 3.6) +
          l(x + r + d, y, ...Q, teal, 3.6) +
          label(169, 137, 'M、H、N 等势', teal) +
          label(263, 215, '把 NQ 平分', brick)
        )
      },
      [
        [
          '沿同心圆换点',
          tex`电子 $a$ 的半圆轨迹也是一条等势线。$M$、$H$、$N$ 等势。把 $NQ$ 平分，前一半与 $HP$ 对应的起止半径相同，电势降落相同，均为 $U$。`,
        ],
        [
          '比较等长两段',
          tex`径向场向外，越靠外场强越小。等长的后一半对应更小的电势降，故 $0<\varphi_M-\varphi_Q<2U$。电子从 $M$ 到 $Q$ 克服电场力做功小于 $2eU$。`,
        ],
      ],
      230
    )
  }

  {
    examFigure(
      'P2026-四川-6',
      '等量异号电荷固定在菱形支架的 E、G 顶点，轨道连接 H 与 F',
      (i) => {
        const x = 57,
          y = 172,
          a = 157
        const F = [x, y],
          G = [x + a, y],
          H = xy(...G, a, -60),
          E = xy(...F, a, -60)
        const at = (t) => F.map((x, j) => x + t * (H[j] - x))
        if (i === 2) {
          const x = 165,
            y = 89,
            w = 92
          return (
            g(x, y, panel(-132, 7, 264, 10, 'sand'), -30) +
            dash(x, y, ...xy(x, y, (w * sqrt(3)) / 2, 60), gray) +
            dash(...xy(x, y, (w * sqrt(3)) / 2, 60), x, y + w, gray) +
            vec(x, y, ...xy(x, y, (w * sqrt(3)) / 2, -120), '电场力', 88, 30, teal) +
            vec(x, y, x, y + w, 'mg', 135, 177, brick) +
            arrow(x, y, ...xy(x, y, (w * sqrt(3)) / 2, 60), blue, 2.6) +
            label(257, 161, '重力法向分量', blue) +
            ball(x, y, 11, 'ochre') +
            stripe('两法向分量抵消时，支持力为零', 211)
          )
        }
        let art =
          hatch(20, y + 6, 317) +
          edgePath([F, G, H, E], edge, 7) +
          edgePath([F, G, H, E], light, 3.5) +
          steel(...F, ...H, 6, 'sand') +
          charge(...E, i ? -1 : 0, 12) +
          charge(...G, i ? 1 : 0, 12) +
          label(E[0] - 25, E[1] - 3, 'E') +
          label(F[0] - 21, F[1] + 3, 'F') +
          label(G[0] + 22, G[1] + 2, 'G') +
          label(H[0] + 21, H[1], 'H')
        if (!i)
          return (
            art +
            ball(...H, 11, 'ochre') +
            label(H[0], H[1] + 35, 'q') +
            arc(...F, 60, -60, 0, gray) +
            label(112, 150, '60°', gray) +
            label(174, 202, '边长 l，E、G 等量异号', gray)
          )
        return (
          art +
          dash(...E, ...G, gray) +
          right(...at(0.5), -30, 11) +
          [0.22, 0.5, 0.78]
            .map(
              (t) =>
                fieldArrow(
                  ...at(t),
                  [
                    [...E, -1],
                    [...G, 1],
                  ],
                  155000,
                  teal
                ) + point(...at(t))
            )
            .join('') +
          label(247, 24, '以正球为例', gray) +
          label(251, 145, '场强始终垂直轨道', teal) +
          label(177, 210, '电场力不做功，冲量不为零', teal)
        )
      },
      [
        [
          '看整段 HF',
          tex`$HF$ 是 $EG$ 的中垂线，等量异号电荷在其上形成等势线。电场力始终垂直运动方向，做功为零。但力的方向始终相同，一段时间内的冲量不为零。`,
        ],
        [
          '再看法向平衡',
          tex`菱形对角线平分顶角，轨道倾角为 $30^\circ$。若电场力朝斜上方，在某点大小恰好为 $mg\cos30^\circ$，就能抵消重力法向分量，轨道支持力可为零。`,
        ],
      ],
      225
    )

    examFigure(
      'P2026-山东-10',
      '竖直椭圆轨道上端 D、下端 B，球静止在右端 A',
      (i) => {
        if (i === 1) {
          const x = 105,
            y = 116,
            w = 65
          return (
            dash(x + w, y, x + w, y - w, gray) +
            dash(x, y - w, x + w, y - w, gray) +
            vec(x, y, x - w, y, '支持力', 55, 98, teal) +
            vec(x, y, x, y + w, 'mg', 137, 176, blue) +
            vec(x, y, x + w, y - w, '电场力', 178, 32, brick) +
            arc(x, y, 39, -45, 0, gray) +
            label(x + 56, y - 15, '45°', gray) +
            charge(x, y, 1, 11) +
            caption(271, 74, '水平分量向右') +
            caption(271, 108, '竖直分量向上') +
            tag(270, 155, '大小均为 mg', brick, 14, 130, warm)
          )
        }
        const x = 161,
          y = 103,
          a = 116,
          b = 66
        let art =
          ellipse(x, y, a + 2, b + 2, 'none', ink) +
          ellipse(x, y, a, b, 'none', light) +
          dash(x - a, y, x + a, y, gray) +
          dash(x, y - b, x, y + b, gray) +
          mark(x, y, 'O', -15, 16) +
          mark(x - a, y, 'C', -18, 4) +
          mark(x, y - b, 'D', 0, -15) +
          mark(x, y + b, 'B', 1, 21) +
          mark(x + a, y, 'A', 15, -13)
        if (!i)
          return (
            art +
            panel(x + a + 12, y - 7, 20, 24, 'slate') +
            r(x + a + 17, y, 10, 6, mint) +
            charge(x + a, y, 1, 11) +
            label(222, y - 7, 'a') +
            label(176, 75, 'b') +
            label(288, 148, '压力 mg', teal)
          )
        if (i === 2)
          return (
            art +
            arrow(x + a, y, x, y, brick, 2.6) +
            arrow(x, y, x, y + b, blue, 2.6) +
            label(223, y - 12, '向左 a', brick) +
            label(204, 144, '向下 b', blue) +
            label(171, 214, '两段投影都与电场分量反向', teal)
          )
        return (
          art +
          vec(x, y + b, x + 66, y + b, 'v₀', 248, y + b + 5, teal) +
          arrow(x, y - b, x - 66, y - b, teal, 2.6) +
          arrow(x + 13, y + 20, x + 82, y + 20, brick, 2.6) +
          label(224, 85, '重力与电场力之和', brick) +
          label(179, 215, 'B、D 同一竖线，水平位移为零', teal)
        )
      },
      [
        [
          '在 A 点平衡',
          tex`压力传感器示数为 $mg$，轨道对球的支持力水平向左、大小为 $mg$。电场力要同时平衡支持力和重力，与 $OA$ 的夹角为 $45^\circ$。`,
        ],
        [
          '投影 AB 位移',
          tex`电场力恒定。由 $A$ 到 $B$，水平向左位移 $a$，竖直向下位移 $b$，故 $qU_{AB}=-mga-mgb$，得到 $U_{AB}=-(a+b)mg/q$。`,
        ],
        [
          '比较 B、D 速率',
          tex`重力和电场力的竖直分量抵消，两力的合力水平向右。从 $B$ 到 $D$ 水平位移为零，轨道支持力又不做功，故两端速率相同。`,
        ],
      ],
      230
    )

    examFigure(
      'P2026-广东-2',
      '双极型静电卡盘位于晶片上方，两个电极极性相反',
      (i) => {
        const y = i === 2 ? 133 : 161
        let art =
          panel(38, 15, 284, 91, 'slate') +
          r(47, 23, 266, 74, '#d1e3e4') +
          p('M111 85V45H247V85', ink, 2.1) +
          panel(58, 72, 104, 23, 'azure') +
          panel(198, 72, 104, 23, 'clay') +
          g(179, 45, l(-7, -9, -7, 9, ink, 4) + l(5, -14, 5, 14, ink, 2.6) + r(-5, -3, 9, 6, '#d1e3e4')) +
          rep(4, (j) => polarity(72 + 25 * j, 84, -1, white, 4) + polarity(211 + 25 * j, 84, 1, white, 4)) +
          panel(38, y, 284, 35, 'iris') +
          r(44, y + 5, 271, 17, lilac) +
          rep(
            4,
            (j) => polarity(72 + 25 * j, y + 13, 1, brick, 4) + polarity(211 + 25 * j, y + 13, -1, blue, 4)
          ) +
          label(76, 53, '负极', blue) +
          label(286, 53, '正极', brick)
        if (!i) return art + caption(180, 136, '晶片靠近卡盘') + label(182, 188, '晶片', plum)
        if (i === 1)
          return (
            art +
            [110, 251].map((x) => vec(x, 158, x, 109, 'F', x + 14, 126, teal)).join('') +
            label(180, 217, '上下相对处的电荷异号', teal)
          )
        return (
          art +
          refDot(29, 180, light, 6) +
          dash(39, 196, 322, 196, gray) +
          arrow(29, 180, 29, 140, teal, 2.5) +
          label(179, 189, '上移前的位置', gray) +
          stripe('力与位移同向，电势能减少', 224)
        )
      },
      [
        [
          '判断相对面的电性',
          tex`左侧负电极下的晶片表面显正电，右侧正电极下的晶片表面显负电。两处作用均为吸引，合电场力使晶片靠近卡盘。`,
        ],
        [
          '比较力与位移',
          tex`晶片上移，电场力也向上，故电场力做正功。由 $\Delta E_{\mathrm p}=-W_\text{电}$，晶片在电场中的电势能减少。`,
        ],
      ],
      240
    )
  }

  {
    examFigure(
      'P2026-江苏-6',
      'A、B 位于同一等势面，正电荷沿弦 AB 运动',
      (i) => {
        // Nested levels in a schematic projection. The path markers are the
        // actual intersections with the straight chord.
        const x = 176,
          y = 108,
          h = 0.41,
          R = 151,
          d = Math.exp(-0.29),
          k = 0.54
        const levels = Array.from({ length: 4 }, (_, j) => {
          const u = d ** j,
            r = (R * (1 - h * h) * u) / (1 - (u * h) ** 2)
          return [x + h * (R - r * u), r]
        })
        const pt = (s, j = 0) => {
          const [u, r] = levels[j]
          return [u + r * cos(rad(s)), y + k * r * sin(rad(s))]
        }
        const A = pt(-19),
          B = pt(161)
        const at = (t) => A.map((v, j) => v + (B[j] - v) * t)
        const stops = [
          [0, 15],
          [1, 15],
        ]
        for (let j = 1; j < 4; j++) {
          const [u, r] = levels[j]
          const fn = (t) => hypot(at(t)[0] - u, (at(t)[1] - y) / k) - r
          const mid = 0.5 - ((u - x) * cos(rad(19))) / (2 * R)
          stops.push([bisect(fn, 0, mid), 15 - 5 * j], [bisect(fn, mid, 1), 15 - 5 * j])
        }
        if (i === 2) {
          return (
            caption(180, 29, '按运动顺序排出经过的等势面') +
            stops
              .sort((a, b) => a[0] - b[0])
              .map(([t, v], j) => {
                const x = 33 + j * 42,
                  y = 67 + (15 - v) * 4
                return (
                  (j === 4 ? '' : j === 0 ? '' : l(x - 42, y + (j < 4 ? -20 : 20), x, y, gray, 1.6)) +
                  point(x, y, teal) +
                  label(x, y - 11, String(v), teal)
                )
              })
              .join('') +
            p('M159 127 Q180 172 201 127', teal, 2.2, 'none', '4 3') +
            label(180, 180, '在 0 V 面以内经过低电势区', teal) +
            label(34, 98, 'A') +
            label(327, 98, 'B') +
            stripe('正电荷的电势能先减后增', 211)
          )
        }
        let art =
          levels
            .map(
              ([u, r], j) =>
                ellipse(u, y, r, k * r, 'none', i ? teal : gray) +
                label(...pt(221, j), 15 - 5 * j + ' V', i ? teal : gray)
            )
            .join('') +
          mark(...A, 'A', 12, -5) +
          mark(...B, 'B', -15, 7)
        if (i)
          return (
            art +
            arrow(...A, ...B, brick, 2.7, 8) +
            stops.map(([t]) => point(...at(t), brick)).join('') +
            label(177, 208, '顺着 AB 标出每个交点', brick)
          )
        return art + dash(...A, ...B, gray, 1.7)
      },
      [
        [
          '与原轨迹求交',
          tex`把直线 $AB$ 通过的各层依次标出来。出发时 $15\,\mathrm V$，接着经过 $10$、$5$、$0\,\mathrm V$ 各面，经过低电势区域后又向外穿出。`,
        ],
        [
          '由电势判断势能',
          tex`数字表示各层电势，单位为伏特。电势沿路先降后升。$q>0$，因此 $E_{\mathrm p}=q\varphi$ 也先减小后增大。两端等势只保证电场力的总功为零。`,
        ],
      ],
      225
    )

    examFigure(
      'P2026-江西-3',
      '非平行金属板 M、N 之间的等势线和电子运动起止点',
      (i) => {
        // A wedge field is tangential with magnitude proportional to 1/r.
        // Propagate an electron in that field to illustrate the bending.
        const x = -54,
          y = 116,
          a = 14,
          at = (r, t) => xy(x, y, r, t)
        const acc = ([u, v]) => {
          const k = 1.5 / ((u - x) ** 2 + (v - y) ** 2)
          return [(v - y) * k, (x - u) * k]
        }
        const pts = [[116, 85]]
        let vel = [1, 0.88]
        while (pts.length < 205 && pts.at(-1)[0] < 281) {
          const prev = pts.at(-1),
            f = acc(prev)
          const next = prev.map((v, j) => v + vel[j] + f[j] / 2)
          const g = acc(next)
          vel = vel.map((v, j) => v + (f[j] + g[j]) / 2)
          pts.push(next)
        }
        const start = pts[0],
          end = pts.at(-1)
        let art =
          rep(2, (j) => {
            const angle = j ? a : -a
            return (
              steel(...at(110, angle), ...at(377, angle), 12, j ? 'azure' : 'clay') +
              rep(4, (k) => polarity(...at(138 + 63 * k, angle), j ? -1 : 1, white, 3.4)) +
              label(...at(390, angle), j ? 'N' : 'M')
            )
          }) + [-7, 0, 7].map((t) => dash(...at(111, t), ...at(378, t), gray, 1.4, '6 5')).join('')
        if (i) art += [125, 156, 200, 263, 357].map((r) => turn(x, y, r, -12, 12, teal, 1.9)).join('')
        if (i === 2) {
          const p = pts[71],
            f = acc(p)
          art +=
            edgePath(pts, plum, 2.7, 'none', false) +
            vec(...p, p[0] + f[0] * 8350, p[1] + f[1] * 8350, 'F', 209, 70, brick) +
            charge(...p, -1, 8) +
            label(115, 190, '电子所受力指向正板', plum)
        }
        art += mark(...start, 'P', -10, 18) + mark(...end, 'Q', 11, -5)
        return (
          art +
          (i === 1
            ? label(111, 190, '左侧较密，场强较大', teal)
            : !i
              ? label(113, 185, '虚线为等势线', gray)
              : '')
        )
      },
      [
        [
          '沿法线补场线',
          tex`场线应处处垂直于等势线，从正极板 $M$ 指向负极板 $N$。左边极板距离小，对应相同电势差的等势线更密，场线也要画得更密。`,
        ],
        [
          '再画电子轨迹',
          tex`电子带负电，受力与场强方向相反。它由 $P$ 到 $Q$ 的轨迹应向上板一侧弯。紫线示意一条满足条件的轨迹，受力方向沿场线的反向切线。`,
        ],
      ],
      226
    )
  }

  {
    examFigure(
      'P2026-湖北-4',
      '带正电粒子的速度图线由三段组成，标出 a、b、c 对应时刻',
      (i) => {
        const X = (t) => 40 + 67 * t,
          Y = (v) => 170 - 118 * v
        let art =
          axis(40, 170, 325, 17, '', 'v') +
          t(339, 169, 't/t₀') +
          label(27, 188, '0') +
          label(23, 56, 'vₘ') +
          dash(40, 52, X(2), 52, gray) +
          p('M40 170L174 52H241L308 170', ink, 2.7)
        if (i === 2)
          art +=
            edgePath(
              [
                [40, 170],
                [174, 170],
                [174, 52],
              ],
              teal,
              1.5,
              fog
            ) +
            edgePath(
              [
                [241, 52],
                [241, 170],
                [308, 170],
              ],
              brick,
              1.5,
              warm
            ) +
            label(129, 157, '2t₀', teal) +
            label(270, 157, 't₀', brick) +
            label(205, 121, '相同高度') +
            stripe('末段斜率绝对值是首段的 2 倍', 217, brick, 294, warm)
        else {
          art += [2, 3].map((k) => dash(X(k), Y(1), X(k), 170)).join('')
          if (!i) art += stripe('静电力作用下的直线运动', 217, ink, 242, ice) + charge(72, 84, 1, 11)
          if (i)
            art +=
              dash(40, 111, X(3.5), 111, teal, 2.1) +
              label(165, 132, '相同速率', teal) +
              stripe('动能相同，电势能也相同', 217)
        }
        for (const k of [1, 1.5, 2, 3, 3.5, 4])
          art += l(X(k), 170, X(k), 174, ink, 1.5) + t(X(k), 192, String(k))
        return (
          art +
          [
            [1, 0.5, 'a'],
            [1.5, 0.75, 'b'],
            [3.5, 0.5, 'c'],
          ]
            .map(([k, v, s]) => {
              const x = X(k),
                y = Y(v),
                c = i && s !== 'b' ? (i === 2 && s === 'c' ? brick : teal) : ink
              return (i === 2 ? '' : dash(x, y, x, 170, gray)) + mark(x, y, s, k < 2 ? -13 : 12, -4, c)
            })
            .join('')
        )
      },
      [
        [
          '用高度读动能',
          tex`过 $a$ 作水平线，经过 $c$。两处速率均为 $v_{\rm m}/2$。只有静电力做功，所以 $E_{\rm k}+E_{\rm p}$ 守恒，$a$、$c$ 两点电势能相等。`,
        ],
        [
          '用斜率读场强',
          tex`首段、末段的速度变化量大小相同，所用时间分别为 $2t_0$ 和 $t_0$。由 $E=m|\Delta v/\Delta t|/q$，有 $E_a=E_b$，$E_c=2E_a$。`,
        ],
      ],
      232
    )

    examFigure(
      'P2026-湖南-6',
      'A、C 板接地，带电的 B 板两侧间距不同，a、b 各居中',
      (i) => {
        const width = i === 2 ? 132 : 218,
          x = 53,
          y = [22, 87, 198]
        let art =
          y
            .map((v, j) => {
              const q = i ? (j === 1 ? 1 : -1) : 0
              return electrode(x, v - 6.5, width, q, !!q) + label(20, v + 5, 'ABC'[j])
            })
            .join('') +
          trace(`M${x + width} 22h24v13M${x + width} 198h24v9`) +
          ground(x + width + 24, 35) +
          ground(x + width + 24, 207)
        const centers = [54.5, 142.5]
        if (i !== 2)
          art +=
            centers
              .map(
                (v, j) =>
                  arrow(67, y[j] + 9, 67, y[j + 1] - 9, ink, 1.5, 7, '', true) +
                  label(42, v + 5, j ? 'd₂' : 'd₁') +
                  (i
                    ? rep(j ? 5 : 9, (k) => {
                        const x = 92 + k * (j ? 41 : 20.5)
                        return arrow(x, 87 + (j ? 9 : -9), x, (j ? 198 : 22) + (j ? -9 : 9), teal, 1.9)
                      })
                    : '')
              )
              .join('') +
            tag(144, 224, i ? '以 B 板带正电为例' : 'd₁ < d₂', i ? teal : gray, 14, 166, i ? fog : ice)
        if (i === 2)
          art +=
            arrow(239, 14, 239, 213, ink, 1.5) +
            arrow(234, 87, 345, 87, ink, 1.5) +
            label(340, 75, 'φ') +
            label(230, 30, '0') +
            label(230, 198, '0') +
            p('M239 22L321 87L239 198', teal, 2.7) +
            p('M280 54.5V142.5', brick, 2.3, 'none', '4 4') +
            label(319, 136, 'φB / 2', brick) +
            centers.map((v) => dash(119, v, 280, v, gray) + point(280, v, brick)).join('') +
            label(130, 225, '两点在同一电势处', brick)
        return art + centers.map((v, j) => mark(x + width / 2, v, j ? 'b' : 'a', 13, 1)).join('')
      },
      [
        [
          '先比电场强度',
          tex`两侧电压大小都是 $|\varphi_B|$，各自的电场均匀。由 $E=|U|/d$，距离较小的一侧场强更大，即 $E_a>E_b$。若 $B$ 带负电，两侧场强方向均反转。`,
        ],
        [
          '再画电势分布',
          tex`向右表示电势增大，向下表示位置降低，图中以 $\varphi_B>0$ 为例。每侧电势都随距离均匀改变，中点电势为两端电势的平均值。无论正负，$\varphi_a=\varphi_b=\varphi_B/2$。`,
        ],
      ],
      239
    )

    examFigure(
      'P2026-甘肃-7',
      '在匀强电场内，沿直径 MN 和弦 NP 移动正电荷',
      (i) => {
        const X = 117,
          Y = 111,
          R = 88,
          M = [X - R, Y],
          N = [X + R, Y],
          P = xy(X, Y, R, -60)
        let art = o(X, Y, R, 'none', gray, 1.7) + l(...M, ...N, ink, 2) + l(...N, ...P, ink, 2)
        if (!i)
          art +=
            arrow(37, 132, 195, 132, brick) +
            label(112, 151, '做功 W', brick) +
            arrow(216, 104, 180, 42, blue) +
            label(267, 57, '做功 −W/2', blue) +
            label(270, 111, 'MN = 2R') +
            label(270, 139, 'PN = R') +
            charge(277, 177, 1)
        if (i === 1)
          art +=
            l(X, Y, ...P, teal, 2.8) +
            label(127, 58, '等势', teal) +
            arrow(128, 130, 199, 130, brick, 2.4) +
            arrow(180, 44, 214, 103, brick, 2.4) +
            label(156, 154, 'W/2', brick) +
            label(237, 74, 'W/2', brick) +
            caption(279, 126, '同到 N 点') +
            caption(279, 152, '做功相同')
        if (i === 2)
          art +=
            dash(...xy(X, Y, R, 120), ...P, teal, 2.2) +
            right(X, Y, -60, 12, teal) +
            arc(X, Y, 41, 0, 30, brick) +
            label(185, 135, '30°', brick) +
            vec(X, Y, ...xy(X, Y, 133, 30), 'E', 246, 184, brick, 2.8) +
            label(270, 66, 'OP = ON = PN') +
            label(270, 96, '等边三角形') +
            label(272, 135, 'E 垂直 OP', brick)
        return (
          art +
          mark(...M, 'M', -13, -5) +
          mark(...N, 'N', 12, 1) +
          mark(...P, 'P', 4, -13) +
          mark(X, Y, 'O', -10, -10)
        )
      },
      [
        [
          '反向计算电场功',
          tex`匀强电场中，$O$ 平分直径，所以 $W_{ON}=W/2$。又 $W_{PN}=-W_{NP}=W/2$，因此 $P$、$O$ 等势。`,
        ],
        [
          '把 ON 投影到场强方向',
          tex`$\angle PON=60^\circ$，场强垂直于等势线 $OP$，由高电势指向低电势，与 $ON$ 成 $30^\circ$。代入 $qER\cos30^\circ=W/2$，得 $E=W/(\sqrt3 qR)$。`,
        ],
      ],
      217
    )
  }

  {
    examFigure(
      'P2026-贵州-14',
      '正电小球下落，在 M 点加向上电场后又在 N 点匀速上升',
      (i) => {
        if (!i)
          return (
            dash(103, 40, 103, 199, gray) +
            dash(255, 40, 255, 199, gray) +
            mark(103, 43, 'P', -19, 6) +
            charge(103, 137, 1, 12) +
            label(79, 143, 'M') +
            vec(103, 152, 103, 192, 'v₀', 124, 184, blue) +
            charge(255, 99, 1, 12) +
            label(231, 105, 'N') +
            vec(255, 84, 255, 44, 'v₀', 275, 58, blue) +
            rep(2, (j) => arrow(210 + 90 * j, 180, 210 + 90 * j, 120, teal, 2)) +
            label(315, 146, 'E', teal) +
            caption(100, 20, '首次达到末速') +
            caption(255, 20, '加场后上行') +
            stripe('分两段看，空气阻力大小 f = kv', 220)
          )
        if (i === 1)
          return (
            label(93, 23, 'M 刚加场前') +
            label(256, 23, 'N 匀速上升') +
            vec(93, 113, 93, 65, 'kv₀', 119, 69, blue) +
            vec(93, 113, 93, 161, 'mg', 118, 159, brick) +
            vec(256, 133, 256, 37, 'qE', 277, 53, teal) +
            vec(245, 133, 245, 181, 'mg', 221, 178, brick) +
            vec(267, 133, 267, 181, 'kv₀', 293, 178, blue) +
            charge(93, 113, 1, 13) +
            charge(256, 133, 1, 13) +
            tag(93, 218, 'mg = kv₀', blue, 14, 128, ice) +
            tag(256, 218, 'qE = 2mg', teal, 14, 139, fog)
          )
        if (i === 2)
          return (
            caption(87, 24, '加场瞬间') +
            vec(74, 143, 74, 47, 'qE', 53, 60, teal) +
            vec(96, 143, 96, 95, 'kv₀', 119, 102, blue) +
            vec(85, 143, 85, 191, 'mg', 109, 192, brick) +
            charge(85, 143, 1, 14) +
            label(238, 27, '取向上为正') +
            axis(243, 189, 323, 44, 'v', 'a', 194, 153) +
            p('M176 55L310 189', plum, 2.7) +
            mark(176, 55, '2g', 16, -7, plum) +
            mark(243, 122, 'g', 17, 1, plum) +
            [176, 243, 310]
              .map((x, j) => dash(x, 55 + 67 * j, x, 188, gray) + label(x, 212, ['−v₀', '0', 'v₀'][j]))
              .join('')
          )
        return (
          p('M62 135V184Q62 205 80 205Q98 205 98 184V45', gray, 1.7, 'none', '4 4') +
          arrow(62, 140, 62, 184, blue) +
          arrow(98, 178, 98, 48, blue) +
          mark(62, 135, 'M', -17, 3) +
          mark(98, 45, 'N', -17, 3) +
          dim(126, 45, 126, 135) +
          label(141, 95, 'h') +
          dash(65, 135, 126, 135) +
          dash(100, 45, 126, 45) +
          label(80, 23, '位移示意') +
          label(252, 31, '初末动能相同') +
          r(161, 58, 176, 38, fog) +
          r(161, 117, 88, 38, warm) +
          r(249, 117, 88, 38, lilac) +
          label(249, 83, '电场做功 2mgh', teal) +
          label(203, 142, '克服重力', brick) +
          label(293, 142, '克服阻力', plum) +
          arrow(205, 98, 205, 115, gray) +
          arrow(293, 98, 293, 115, gray) +
          label(205, 178, 'mgh', brick) +
          label(293, 178, 'Wf', plum) +
          tag(249, 210, 'qU = 2Wf', teal, 14, 168, fog)
        )
      },
      [
        [
          '分别画两个平衡态',
          tex`把题给的两次末速都按匀速处理。加场前阻力向上，$mg=kv_0$，得 $m=kv_0/g$。上升时阻力向下，$qE=mg+kv_0$，得 $E=2kv_0/q$。`,
        ],
        [
          '加场时速度保持连续',
          tex`加场前加速度大小不超过 $g$。加场瞬间仍在下降，向上的阻力恰好抵消重力。取向上为正，加场后 $a=(qE-mg-kv)/m$，在 $v=-v_0$ 时最大，等于 $2g$。`,
        ],
        [
          '用净升高算功',
          tex`图中将往返路径错开，$h$ 表示 $N$ 比 $M$ 高出的距离。由动能定理，$qU_{MN}-mgh-W_f=0$。又 $qU_{MN}=qEh=2mgh$，故 $U_{MN}=2W_f/q$。`,
        ],
      ],
      235
    )

    examFigure(
      'P2026-黑吉辽-4',
      '电子沿纳米柱间的轴线向右运动，观察瞬时场线分布',
      (i) => {
        const X = 197,
          Y = 107,
          layer = (j, k, d) => [X + d, Y + j * (17 * k + 0.0023 * d * d * (0.75 + 0.4 * k))]
        let art =
          panel(143, 9, 108, 21, 'slate') +
          panel(143, 184, 108, 21, 'slate') +
          rep(2, (j) => rep(5, (k) => r(152 + 20 * k, 14 + j * 174, 7, 8, ice))) +
          p('M79 6H329V209H79Z', gray, 1.3, 'none', '5 5') +
          l(81, Y, 319, Y, teal, 1.7) +
          arrow(311, Y, 287, Y, teal, 2.1)
        for (const j of [-1, 1])
          for (const k of [1, 2]) {
            const a = k === 1 ? 114 : 99
            art +=
              curve((d) => layer(j, k, d), -a, a, teal, 1.55, 48) +
              arrow(...layer(j, k, 75), ...layer(j, k, 57), teal, 1.65, 6)
          }
        art +=
          rep(3, (j) => charge(24, 78 + 29 * j, -1, 9) + arrow(37, 78 + 29 * j, 67, 78 + 29 * j, blue, 2.1)) +
          label(39, 167, '电子束', blue)
        if (i === 1)
          art +=
            dim(132, 107, 132, layer(-1, 1, -65)[1], brick, 3) +
            dim(X, Y, X, Y - 17, brick, 3) +
            label(135, 48, '疏', brick) +
            label(X, 72, '密', brick) +
            tag(196, 167, '轴线上电场向左', teal, 14, 136, fog)
        if (i === 2)
          art +=
            vec(257, 83, 196, 83, 'E', 179, 86, teal) +
            vec(197, 142, 262, 142, 'F', 279, 147, brick) +
            arrow(204, Y, 257, Y, brick, 3) +
            tag(199, 168, '电子加速向右', brick, 14, 140, warm)
        return (
          art +
          ['a', 'b', 'c'].map((q, j) => mark(132 + 65 * j, Y, q, j === 1 ? 11 : -5, 17)).join('') +
          (!i ? label(200, 54, '纳米柱', gray) : '')
        )
      },
      [
        [
          '观察中轴线附近',
          tex`在相近的宽度内，$b$ 附近的电场线比 $a$ 附近更密，场强更大。沿轴线从 $a$ 到 $c$，场强始终向左。`,
        ],
        [
          '把电子所受的力反向画',
          tex`电子带负电，受力向右。从 $b$ 到 $c$，合力与速度同向，电子加速。轴线外的场线倾斜，电子还会受到横向分力，电子束的横截面可以改变。`,
        ],
      ],
      216
    )
  }

  {
    examFigure(
      'P2022-北京-9',
      '开关接不同触点时，电流表和电压表测量充放电过程',
      (i) => {
        if (i === 2) {
          const f = (k, x) => [51 + 47 * x, k ? 173 - 115 * Math.exp(-x) : 173 - 115 * (1 - Math.exp(-x))]
          return (
            axis(51, 173, 326, 28, 't', '') +
            label(39, 27, '占比') +
            label(31, 63, '1') +
            label(31, 187, '0') +
            dash(51, 58, 311, 58, gray) +
            curve((t) => f(0, t), 0, 5.6, teal, 3) +
            curve((t) => f(1, t), 0, 5.6, brick, 3) +
            label(226, 88, '电压与 E 之比', teal) +
            label(225, 151, '电流与初值之比', brick) +
            stripe('充电时，电压升高得越来越慢', 207)
          )
        }
        let art =
          trace('M78 37H30V169H321V67H123M239 67V169M78 99V169') +
          g(30, 106, dc(0, 0), -90) +
          label(51, 113, 'E') +
          point(78, 169) +
          point(239, 169) +
          point(239, 67) +
          res(152, 169, 'R') +
          capacitor(239, 115, true, i ? -1 : 0) +
          label(204, 121, 'C') +
          gauge(173, 67, 'A', i ? brick : ink) +
          gauge(321, 115, 'V', i ? teal : ink) +
          l(123, 67, i ? 78 : 82, i ? 37 : 67, i ? brick : ink, 2.3) +
          terminal(123, 67) +
          terminal(78, 37) +
          terminal(78, 99) +
          label(78, 24, '1') +
          label(93, 106, '2') +
          label(126, 53, 'S')
        if (!i) return art + stripe('先按开关位置分别描出回路', 208, gray, 269, ice)
        return (
          art +
          arrow(87, 169, 116, 169, brick, 2.8) +
          arrow(239, 163, 239, 139, brick, 2.8) +
          arrow(228, 67, 197, 67, brick, 2.8) +
          arrow(29, 61, 29, 87, brick, 2.8) +
          stripe('串联电阻两端的电压为 E − UC', 207)
        )
      },
      [
        [
          '接 1 描出充电回路',
          tex`由正极出发，电流经 $R$ 流向下极板。电容器两端电压 $U_C$ 逐渐升高，电阻两端电压 $E-U_C$ 逐渐减小，故 $I=(E-U_C)/R$ 逐渐减小。`,
        ],
        [
          '用电流判断曲线陡缓',
          tex`同样短的时间内，$\Delta U_C=\Delta Q/C\approx I\Delta t/C$。充电时电压先快后慢地接近 $E$。接 $2$ 放电时电压和电流的大小都先快后慢地下降。`,
        ],
      ],
      222
    )

    examFigure(
      'P2022-重庆-2',
      '上板固定、下板由待测材料支撑，外接恒压电源',
      (i) => {
        if (i === 1)
          return (
            axis(46, 169, 318, 19, 'U', 'Q') +
            label(29, 185, '0') +
            dash(217, 38, 217, 169, gray) +
            label(217, 190, '恒定电压') +
            rep(2, (j) => {
              const c = j ? blue : brick,
                y = 53 + 44 * j
              return (
                l(46, 169, 217, y, c, 2.7) +
                dash(46, y, 217, y, c) +
                mark(217, y, j ? '降温后' : '降温前', 40, 5, c)
              )
            }) +
            tag(112, 24, '斜率变小', teal, 14, 90, fog) +
            label(119, 192, 'C = Q / U', teal)
          )
        const y = i === 2 ? 133 : 98
        let art =
          hatch(16, 199, 253) +
          panel(52, 177, 158, 21, 'clay') +
          rep(7, (j) => r(61 + j * 20, 184, 12, 5, sun)) +
          panel(81, y + 13, 100, 164 - y, 'sand') +
          label(131, (y + 184) / 2 + 5, '材料') +
          panel(69, 11, 125, 14, 'slate') +
          electrode(25, 24, 211, 1, true, i ? 5 : 8) +
          electrode(25, y, 211, -1, true, i ? 5 : 8) +
          trace(`M236 31H268V${y + 7}H236`) +
          g(268, (y + 38) / 2, dc(0, 0), 90) +
          label(312, (y + 45) / 2, '恒压') +
          dim(40, 39, 40, y - 1, gray) +
          label(57, (y + 49) / 2, 'd', gray)
        if (!i)
          return (
            art +
            caption(148, 71, '上板固定') +
            label(281, 151, '下板可动', teal) +
            arrow(237, 152, 237, 115, teal, 2, 7, '', true) +
            label(292, 183, '降温', blue)
          )

        return (
          art +
          dash(25, 98, 236, 98, gray, 1.8) +
          label(125, 85, '原下板', gray) +
          arrow(121, 100, 121, 131, teal, 2.6) +
          label(292, 144, '下移', teal) +
          label(290, 184, '厚度减小', brick)
        )
      },
      [
        [
          '固定电压看电荷量',
          tex`降温时两极板间的电压保持不变，每个极板所带电荷量的大小 $Q$ 减少。由 $C=Q/U$，电容减小。`,
        ],
        [
          '从电容倒推厚度',
          tex`极板正对面积和板间介质没变，$C$ 减小意味着板距 $d$ 增大。上板固定，下板只能下移，支撑它的材料因此变薄。由 $E=U/d$，场强也减小。`,
        ],
      ],
      217
    )
  }

  {
    examFigure(
      'P2023-山东-14',
      '滑动变阻器分压、电流传感器和两只反向并联的发光二极管',
      (i) => {
        if (!i)
          return (
            trace('M28 193V229H208M245 229H326V193H28V54H85M193 54H326V84M28 111H266M326 136V163H28') +
            trace('M85 37H193V71H85Z') +
            led(132, 37) +
            led(132, 71, false) +
            label(165, 28, 'D₁') +
            label(166, 96, 'D₂') +
            dc(105, 229) +
            res(232, 193, 'R₂', 98) +
            label(169, 186, 'a') +
            label(295, 186, 'b') +
            knife(208, 229) +
            label(269, 240, 'S₁') +
            arrow(232, 163, 232, 181, ink, 2) +
            point(232, 163) +
            panel(8, 124, 40, 26, 'slate') +
            t(28, 142, 'I', white) +
            capacitor(80, 111) +
            label(57, 99, 'C') +
            res(211, 111, 'R₁') +
            gauge(115, 163, 'V') +
            point(28, 111) +
            point(28, 163) +
            point(28, 193) +
            point(85, 54) +
            point(193, 54) +
            terminal(326, 84) +
            terminal(326, 136) +
            terminal(266, 111) +
            l(270, 111, 318, 111, ink, 2) +
            label(341, 88, '2') +
            label(341, 139, '1') +
            label(268, 97, 'S₂')
          )
        if (i === 1) {
          const at = (r, n) => xy(180, 220, r, 229 + (82 * n) / 30)
          return (
            panel(17, 12, 326, 134, 'slate') +
            r(24, 19, 312, 120, ivory) +
            arc(180, 220, 154, 229, 311, ink, 1.5) +
            rep(31, (n) => l(...at(154, n), ...at(n % 10 ? (n % 2 ? 146 : 143) : 139, n), ink, 1.4)) +
            rep(4, (j) => t(...at(176, j * 10), String(j * 5))) +
            arrow(...at(90, 13), ...at(154, 13), brick, 2.5) +
            label(196, 125, 'V') +
            tag(277, 51, '6.5 V', brick, 14, 81, warm) +
            res(157, 189, 'R₂', 192) +
            label(46, 194, 'a') +
            label(270, 194, 'b') +
            arrow(144, 158, 144, 177, ink) +
            vec(157, 161, 239, 161, '调高', 295, 165, teal) +
            label(144, 221, '分压电压随接入段增长而升高', teal)
          )
        }
        if (i === 2) {
          const X = (t) => 42 + 32 * t,
            Y = (u) => 176 - 48 * u
          const F = (t) => [X(t), Y(2.6 * Math.exp((-2.6 * t) / 3.6))]
          const pts = Array.from({ length: 101 }, (_, j) => F(j * 0.08))
          return (
            edgePath([[42, 176], ...pts, [298, 176]], 'none', 0, mint) +
            grid(42, 32, 256, 144, 16, 9.6, light) +
            grid(42, 32, 256, 144, 64, 48, gray) +
            axis(42, 176, 318, 16, 't/s', '') +
            label(67, 19, 'I/mA') +
            rep(4, (j) => label(25, 181 - j * 48, String(j))) +
            rep(4, (j) => label(X(2 + j * 2), 196, String(2 + j * 2))) +
            curve(F, 0, 8, plum, 2.6) +
            label(195, 73, '每格 0.1 mC', teal) +
            label(200, 111, '约 36 格', teal) +
            stripe('充电至 8.0 V，先算 Q 再除以 U', 221)
          )
        }
        return (
          trace('M80 39H257V103H80ZM80 71H31V166H326V71H257') +
          led(159, 39, true, true) +
          led(159, 103, false) +
          label(192, 32, 'D₁', brick) +
          label(193, 128, 'D₂') +
          point(80, 71) +
          point(257, 71) +
          capacitor(98, 166, false, 1) +
          label(98, 202, 'C') +
          res(178, 166, 'R₁') +
          knife(243, 166, true) +
          label(259, 152, 'S₂ 接 2') +
          arrow(68, 166, 32, 166, brick, 2.7) +
          arrow(31, 143, 31, 96, brick, 2.7) +
          arrow(89, 39, 133, 39, brick, 2.7) +
          arrow(326, 79, 326, 126, brick, 2.7) +
          label(169, 78, '放电', brick) +
          tag(246, 210, 'D₁ 闪光', brick, 14, 113, warm)
        )
      },
      [
        [
          '取分压，读指针',
          tex`电压表测量 $a$ 端到滑片的电压，滑片向 $b$ 移，电压升高。量程 $15\,\mathrm V$，等分为 $30$ 格，指针在第 $13$ 格，读作 $6.5\,\mathrm V$。`,
        ],
        [
          '另一次充电数格子',
          tex`图示曲线近似原实验读数。每格代表 $0.5\,\mathrm s\times0.2\,\mathrm{mA}=0.1\,\mathrm{mC}$，约 $36$ 格。用这次的 $8.0\,\mathrm V$，得到 $C=Q/U\approx4.5\times10^{-4}\,\mathrm F$。`,
        ],
        [
          '只保留放电回路',
          tex`左极板靠电源正极。放电时常规电流从左极板出发，经过二极管支路时由左向右。$D_1$ 正向导通而发亮，$D_2$ 反向截止。`,
        ],
      ],
      254
    )
  }

  {
    examFigure(
      'P2023-海南-7',
      '两条电阻支路之间跨接一个电容器，闭合 K 后等到稳定',
      (i) => {
        if (i === 2)
          return (
            axis(42, 169, 320, 13, '', 'φ') +
            rep(6, (j) => dash(42, 169 - 26 * j, 319, 169 - 26 * j, j ? light : gray)) +
            label(27, 174, '0') +
            label(27, 43, 'E') +
            [2, 4]
              .map((n, j) => {
                const x = 92 + j * 129,
                  y = 169 - 26 * n,
                  c = j ? brick : teal
                return (
                  rep(n, (k) => panel(x - 20, 144 - 26 * k, 40, 24, j ? 'clay' : 'jade')) +
                  label(x, y - 8, n + 'E/5', c) +
                  label(x, 190, j ? '下接点' : '上接点', c)
                )
              })
              .join('') +
            dim(277, 65, 277, 117, plum) +
            label(312, 97, '2E/5', plum) +
            stripe('两板电势差的大小乘 C', 221)
          )
        let art =
          trace('M229 189H319V34H34V189H192M34 131H319') +
          point(34, 131) +
          point(319, 131) +
          dc(108, 189) +
          label(74, 205, 'E') +
          knife(192, 189, !!i) +
          label(251, 208, 'K') +
          [
            [34, '3R', '2R'],
            [131, 'R', '4R'],
          ]
            .map(([y, a, b]) => res(99, y, a, 60) + res(251, y, b, 60) + point(173, y))
            .join('')
        if (i)
          return (
            art +
            label(174, 22, '2E/5', teal) +
            label(175, 158, '4E/5', brick) +
            terminal(173, 61) +
            terminal(173, 103) +
            trace('M173 34V57M173 131V107') +
            label(130, 87, '断开', gray) +
            label(268, 89, '右端取零', teal) +
            label(34, 20, 'E') +
            label(319, 20, '0') +
            dim(196, 60, 300, 60, teal) +
            dim(196, 159, 300, 159, brick)
          )
        return (
          art +
          trace('M173 34V131') +
          capacitor(173, 84, true) +
          label(140, 90, 'C') +
          label(258, 83, '理想电源', gray)
        )
      },
      [
        [
          '从负极往回算电势',
          tex`稳定后电容器支路无电流。两条电阻支路总阻值都是 $5R$。沿右端往回看，上支路跨过 $2R$ 得到 $2E/5$，下支路跨过 $4R$ 得到 $4E/5$。`,
        ],
        ['取两点的差', tex`下接点电势较高。电容器两端电压的大小为 $4E/5-2E/5=2E/5$，带电量 $Q=C|U|=2CE/5$。`],
      ],
      238
    )

    examFigure(
      'P2023-福建-13',
      '矩形波电源驱动带有电阻和电解电容器的电路',
      (i) => {
        const X = (t) => 44 + 4.35 * t
        const source = (y) =>
          axis(44, y, 301, y - 65, 't/ms', '') +
          label(41, y - 76, 'U/V') +
          label(28, y - 40, '5') +
          label(31, y + 19, '0') +
          rep(2, (j) => {
            const t = j * 25
            return p(`M${X(t)} ${y - 45}h${4.35 * 12.5}v45h${4.35 * 12.5}v-45`, teal, 2.6)
          }) +
          l(X(50), y - 45, X(55), y - 45, teal, 2.6) +
          label(X(25), y + 19, '25') +
          label(X(50), y + 19, '50')
        if (!i)
          return (
            trace('M38 26H92M129 26H302V95H38V26M211 26V95') +
            knife(92, 26) +
            res(167, 26, 'R', 47) +
            panel(9, 44, 59, 35, 'azure') +
            p('M18 66V54H30V66H43V54H55', white, 2.4) +
            capacitor(211, 62, true, 1) +
            label(175, 69, 'C') +
            point(211, 26) +
            point(211, 95) +
            panel(268, 43, 69, 36, 'slate') +
            t(302, 67, '传感器', white) +
            source(204)
          )
        if (i === 1)
          return source(101) + dim(44, 37, X(25), 37, brick) + label(98, 24, '一个周期', brick) + revCircuit()
        function revCircuit() {
          return (
            trace('M46 151H307V210H46ZM221 151V210') +
            panel(14, 163, 64, 36, 'clay') +
            t(46, 186, '电源', white) +
            polarity(88, 163, 1) +
            polarity(88, 199, -1) +
            knife(76, 151, true, 31) +
            res(146, 151, 'R', 53) +
            capacitor(221, 180, true, 1) +
            point(221, 151) +
            point(221, 210) +
            panel(273, 162, 68, 36, 'slate') +
            t(307, 185, '传感器', white) +
            arrow(177, 151, 216, 151, brick, 2.4)
          )
        }
        if (i === 2) {
          const tau = 9.4,
            q = Math.exp(-12.5 / tau),
            high = 5 / (1 + q)
          const U = (t) => {
            const x = t % 25
            return x < 12.5 ? 5 - high * Math.exp(-x / tau) : high * Math.exp(-(x - 12.5) / tau)
          }
          const x = (t) => 40 + 5.12 * t,
            y = (u) => 177 - 27 * u
          const A = 12.5 + tau * Math.log(high / 1.5),
            B = 25 + tau * Math.log(high / 3.5)
          return (
            axis(40, 177, 311, 19, 't', '') +
            label(67, 20, 'UC / V') +
            dash(40, y(5), 296, y(5), gray) +
            label(25, y(5) + 5, '5') +
            label(25, 191, '0') +
            dash(40, y(1.5), 296, y(1.5), gray) +
            curve((t) => [x(t), y(U(t))], 0, 50, teal, 2.8, 144) +
            [A, B]
              .map((t, j) => {
                const slope = (-27 * (j ? 3.5 : -1.5)) / tau / 5.12
                return (
                  l(x(t) - 14, y(1.5) - 14 * slope, x(t) + 14, y(1.5) + 14 * slope, j ? brick : plum, 2.3) +
                  mark(x(t), y(1.5), j ? 'B' : 'A', j ? 11 : -11, 20, j ? brick : plum)
                )
              })
              .join('') +
            label(145, 65, 'B 处更陡', brick) +
            stripe('A 在放电段，B 在充电段', 215)
          )
        }
        const vals = [
          5, 5, 4.95, 4.8, 4.63, 4.4, 4.19, 4.03, 3.88, 3.75, 3.65, 3.57, 3.5, 3.43, 3.37, 3.31, 3.25,
        ]
        const f = (v) => {
          const j = Math.min(15, Math.floor(v / 5))
          const u = vals[j] + (vals[j + 1] - vals[j]) * (v / 5 - j)
          return [46 + 3.12 * v, 170 - 52 * (u - 2.5)]
        }
        const X45 = f(45)[0],
          Y45 = 170 - 52 * 1.25
        return (
          grid(46, 40, 250, 130, 31.2, 26) +
          axis(46, 170, 305, 24, 'f/Hz', '') +
          label(72, 21, 'Um / V') +
          rep(6, (j) => label(25, 175 - 26 * j, round(2.5 + j * 0.5, 1))) +
          curve(f, 0, 80, teal, 2.7, 16) +
          dash(X45, 170, X45, Y45, brick, 2) +
          dash(46, Y45, X45, Y45, brick, 2) +
          mark(X45, Y45, '约 3.75 V', 44, -19, brick) +
          label(46, 191, '0') +
          label(X45, 191, '45', brick) +
          label(296, 191, '80') +
          stripe('频率升高，每次充电时间缩短', 220)
        )
      },
      [
        [
          '接线，再量周期',
          tex`电源正极经开关、电阻接电容器正极，负极回到电源负极，传感器跨接电容器。相邻两次升到高电平间隔 $25\,\mathrm{ms}$，得 $f=1/T=40\,\mathrm{Hz}$。`,
        ],
        [
          '同一高度比斜率',
          tex`两点电压相同，但 $A$ 处电压正在下降，$B$ 处正在升高。由 $I=\Delta Q/\Delta t=C\Delta U_C/\Delta t$ 比较很短时间内的电流，$B$ 处曲线更陡，电流更大。`,
        ],
        [
          '从实验曲线读峰值',
          tex`趋势图帮助定位读数。按原实验图，$45\,\mathrm{Hz}$ 对应 $U_{\rm m}\approx3.75\,\mathrm V$。取 $C=4.7\,\mu\mathrm F$，最大带电量 $Q_{\rm m}=CU_{\rm m}\approx1.8\times10^{-5}\,\mathrm C$。`,
        ],
      ],
      237
    )
  }

  {
    examFigure(
      'P2024-广西-12',
      '6 V 电源通过两个不同电阻与电容器相连，传感器记录电流',
      (i) => {
        if (i <= 1) {
          let art =
            trace('M76 37H44V178H312V130M312 92V37H113') +
            knife(76, 37, !!i) +
            label(95, 20, 'S₂') +
            g(312, 92, knife(0, 0, !!i, 38), 90) +
            label(337, 119, 'S₁') +
            res(238, 37, '400 Ω', 77) +
            res(44, 107, '', 70, i ? teal : ink, true) +
            label(89, 113, '200 Ω', i ? teal : ink) +
            g(312, 152, dc(0, 0), 90) +
            label(277, 157, '6 V') +
            point(153, 37) +
            label(151, 24, 'a') +
            point(153, 178)
          if (!i)
            return (
              art +
              trace('M153 37V178') +
              capacitor(153, 141, true) +
              label(188, 147, 'C') +
              panel(106, 61, 94, 35, 'slate') +
              t(153, 84, '电流传感器', white) +
              stripe('先闭合 S₁，保持接通再闭合 S₂', 214, gray, 292, ice)
            )
          return (
            art +
            arrow(308, 37, 281, 37, brick) +
            arrow(44, 48, 44, 70, teal) +
            trace('M153 37V178', gray) +
            capacitor(153, 120, true, 1, gray) +
            label(164, 80, '无电流', gray) +
            dim(190, 42, 190, 174, teal) +
            label(216, 110, '2 V', teal) +
            stripe('末态电容器两端仍有电压', 214)
          )
        }
        // The ideal discharge current decays with τ = (R₁∥R₂) C.
        const x = (t) => 48 + t * 60,
          y = (t) => 58 + 126 * Math.exp(-t / (18.8 / 30))
        const lower = i === 2 ? 0 : 1,
          c = i === 2 ? teal : brick
        const points = Array.from({ length: 81 }, (_, j) => {
          const t = lower + ((4 - lower) * j) / 80
          return [x(t), y(t)]
        })
        return (
          grid(48, 58, 240, 126, 60, 42) +
          edgePath([[x(lower), 58], ...points, [x(4), 58]], 'none', 0, i === 2 ? mint : peach) +
          axis(48, 58, 310, 14, 't/s', '', 192) +
          label(81, 23, 'I/mA') +
          rep(5, (j) => label(x(j), 49, String(j))) +
          rep(3, (j) => label(25, 105 + j * 42, '−' + (j + 1) * 10)) +
          curve((t) => [x(t), y(t)], 0, 4, blue, 2.5, 100) +
          (i === 3 ? dash(x(1), 58, x(1), y(1), brick, 2.1) + point(x(1), y(1), brick) : '') +
          arrow(179, 123, i === 2 ? 68 : 122, i === 2 ? 104 : 68, c, 1.9) +
          label(233, 131, i === 2 ? '全程放电' : '1 s 后的放电', c) +
          label(227, 161, i === 2 ? '18.8 mC' : '3.8 mC', c) +
          stripe(i === 2 ? '电压共下降 4 V' : '从末态 2 V 往回加', 215, c, 246, i === 2 ? fog : warm)
        )
      },
      [
        [
          '先判断放电终点',
          tex`采样周期 $1/5000\,\mathrm s$。只闭合 $S_1$，充电初始电流 $6/400=15.0\,\mathrm{mA}$，终了电压 $6\,\mathrm V$。再闭合 $S_2$，稳态时分压为 $6\times200/(400+200)=2\,\mathrm V$。`,
        ],
        [
          '全程面积配全程压降',
          tex`曲线在横轴下方，取面积的大小得释放的电荷量 $0.0188\,\mathrm C$。电压由 $6\,\mathrm V$ 降到 $2\,\mathrm V$，所以 $C=0.0188/(6-2)=4.7\times10^{-3}\,\mathrm F$。`,
        ],
        [
          '局部面积配剩余压降',
          tex`在 $1\,\mathrm s$ 以后还要放出 $0.0038\,\mathrm C$。当时电压比末态高出 $\Delta Q/C$，故 $U=2+0.0038/0.0047\approx2.8\,\mathrm V$。`,
        ],
      ],
      234
    )

    examFigure(
      'P2024-浙江（6月）-6',
      '平行板一端接地，一端接静电计，保持带电量不变',
      (i) => {
        const X = 141,
          d = i ? 92 : 51
        if (i === 2) {
          const h = 137
          return (
            axis(49, 175, 319, 19, 'Q', 'U') +
            edgePath(
              [
                [49, 175],
                [259, 175],
                [259, 175 - h],
              ],
              teal,
              1.6,
              fog
            ) +
            edgePath(
              [
                [49, 175],
                [259, 175],
                [259, 175 - (h * 51) / 92],
              ],
              blue,
              1.6,
              ice
            ) +
            l(49, 175, 259, 175 - h, teal, 2.8) +
            l(49, 175, 259, 175 - (h * 51) / 92, blue, 2.8) +
            label(290, 43, '拉开后', teal) +
            label(288, 105, '原来', blue) +
            label(258, 196, 'Q₀') +
            label(34, 191, 'O') +
            label(106, 42, '两次带电量相同') +
            label(212, 152, '原储能', blue) +
            label(217, 97, '增加', teal) +
            stripe('图线下的三角形面积表示储能', 226)
          )
        }
        const x = 262,
          y = 114,
          a = i ? 36 : 16
        return (
          verticalPlate(X - d, 54, 113, -1) +
          verticalPlate(X, 54, 113, 1) +
          p(`M${X - d} 135H${X - d - 19}V181M154 70Q207 6 262 34V69`, ink, 2) +
          ground(X - d - 19, 181) +
          trace('M307 114H328V181') +
          ground(328, 181) +
          panel(249, 158, 26, 34, 'slate') +
          panel(224, 188, 76, 10, 'slate') +
          o(x, y, 46, ivory, ink, 2.5) +
          metal(262, 34, 8) +
          l(x, y - 43, x, y + 35, gray, 1.5) +
          l(...xy(x, y, 39, 90 + a), ...xy(x, y, 39, 270 + a), brick, 2.7) +
          dot(x, y, 5, ink) +
          arc(x, y, 27, 270, 270 + a, teal, 2.6) +
          arrow(139, 35, 72, 35, teal, 2.7) +
          label(106, 22, '拉开') +
          dim(X - d + 15, 114, X - 2, 114, gray) +
          label(X - (d - 13) / 2, 101, 'd') +
          (i
            ? dash(96, 58, 96, 167, gray) + label(173, 211, '板距增大，静电计张角增大', teal)
            : label(113, 207, '极板电荷量不变', teal))
        )
      },
      [
        [
          '用静电计读电压',
          tex`静电计张角增大表示两板电压增大。保持 $Q$ 不变，$d$ 增大使 $C$ 减小，$U=Q/C$ 增大。忽略边缘效应，$U$ 与 $d$ 同比例增大，$E=U/d$ 不变。`,
        ],
        [
          '画两条充电图线',
          tex`分别固定两种板距，作充电过程的 $U$ 对 $Q$ 图。相同 $Q_0$ 下，板距较大时三角形更高。电场能 $Q_0U/2=Q_0^2/(2C)$ 增大，来自克服吸引力所做的功。`,
        ],
      ],
      242
    )
  }

  {
    examFigure(
      'P2024-海南-15',
      '12.3 V 的电容器经电阻放电，按 2 s 分割电流曲线',
      (i) => {
        if (i < 2) {
          let art =
            trace('M39 51V28H141M39 88V173H316V57H171M108 173V86H141M251 57V173') +
            g(39, 51, knife(0, 0, false), 90) +
            label(21, 74, 'S₂') +
            g(39, 133, dc(0, 0), 90) +
            label(18, 140, 'E') +
            res(108, 133, 'R', 48, ink, true) +
            mark(108, 90, 'a', -16, 3) +
            mark(108, 173, 'b', 0, 19) +
            terminal(141, 28) +
            terminal(141, 86) +
            label(156, 26, '1') +
            label(155, 94, '2') +
            terminal(171, 57) +
            l(168, 58, 141, i ? 86 : 57, ink, 2.5) +
            label(174, 41, 'S₁') +
            point(251, 57) +
            point(251, 173) +
            capacitor(251, 119, true, i ? 1 : 0) +
            label(217, 124, 'C') +
            gauge(316, 119, 'V')
          if (i)
            return (
              art +
              panel(184, 44, 52, 26, 'slate') +
              t(210, 62, '传感', white) +
              arrow(164, 65, 145, 83, brick, 2.5) +
              arrow(108, 91, 108, 108, brick, 2.5) +
              arrow(123, 173, 182, 173, brick, 2.5) +
              stripe('放电电流从 a 流向 b', 219, brick, 250, warm)
            )
          return art + gauge(211, 57, 'A') + stripe('充满时电压为 12.3 V', 219, gray, 245, ice)
        }
        const x = (t) => 60 + t * 20,
          y = (t) => 170 - 137 * (7 / 15) ** (t / 2)
        const area = (a, b, c) =>
          edgePath(
            [
              [x(a), 170],
              ...Array.from({ length: 76 }, (_, j) => {
                const t = a + ((b - a) * j) / 75
                return [x(t), y(t)]
              }),
              [x(b), 170],
            ],
            'none',
            0,
            c
          )
        return (
          area(0, 2, i === 2 ? peach : line) +
          area(2, 12.5, mint) +
          axis(60, 170, 332, 15, 't', '') +
          label(85, 18, 'I/mA') +
          dash(60, y(2), x(2), y(2), gray) +
          dim(x(2), 170, x(2), y(2), gray) +
          curve((t) => [x(t), y(t)], 0, 12.5, ink, 2.6) +
          point(x(2), y(2), ink) +
          label(32, y(2) + 4, '1.10') +
          label(100, 190, '2 s') +
          label(45, 188, '0') +
          label(80, 150, 'M', i === 2 ? brick : gray) +
          label(127, 158, 'N', pine) +
          (i === 2
            ? label(237, 53, '面积比为 8∶7') +
              label(239, 90, '已释放 8 份', brick) +
              label(238, 121, '待释放 7 份', pine) +
              stripe('看剩余量，取右半边 N', 219)
            : label(240, 39, '2 s 时电压为初始的 7/15', teal) +
              fractionBar(244, 97, 148, '12.3 × 7/15 V', '1.10 mA') +
              stripe('同一时刻的 U、I 相除得电阻', 219))
        )
      },
      [
        [
          '判定放电方向',
          tex`充电刚接通时电流表从零跃到较大示数，随后逐渐减小到零，上板带正电。换接传感器并将 $S_1$ 接到 $2$，电流由上极板出发，经 $a$ 流向 $b$。`,
        ],
        [
          '区分已放和未放的电荷量',
          tex`放电曲线下面积代表放出的电荷量。$2\,\mathrm s$ 以前放出 $8$ 份，之后还要放出 $7$ 份。因此当时极板上还剩初始电荷量的 $7/15$。`,
        ],
        [
          '用该时刻的端电压',
          tex`$C$ 不变，$U=Q/C$。在 $2\,\mathrm s$ 时 $U=12.3\times7/15=5.74\,\mathrm V$。与同时刻的 $1.10\,\mathrm{mA}$ 相除得 $R\approx5.2\,\mathrm{k\Omega}$。`,
        ],
      ],
      235
    )

    examFigure(
      'P2024-甘肃-7',
      '开关在两种位置之间切换，电阻位于 M、N 之间',
      (i) => {
        const c = i === 1 ? teal : brick
        let art =
          trace('M132 31H41V164H298V62H182M104 164V94H132') +
          g(41, 104, dc(0, 0), 90) +
          label(19, 113, 'E') +
          res(178, 164, 'R') +
          mark(104, 164, 'M', 0, 21) +
          mark(252, 164, 'N', 0, 21) +
          terminal(132, 31) +
          terminal(132, 94) +
          label(148, 34, '1') +
          label(148, 104, '2') +
          terminal(182, 62) +
          label(188, 46, 'S') +
          l(178, 62, 135, [62, 31, 94][i], i ? c : ink, 2.4) +
          capacitor(298, 116, true, i ? 1 : 0) +
          label(334, 121, 'C')
        if (!i) return art + label(111, 17, '充电') + label(82, 91, '放电')
        art +=
          label(200, 128, i === 1 ? '电流从 N 到 M' : '电流从 M 到 N', c) +
          arrow(i === 1 ? 250 : 209, 164, i === 1 ? 209 : 250, 164, c, 2.6) +
          arrow(i === 1 ? 145 : 106, 164, i === 1 ? 106 : 145, 164, c, 2.6)
        if (i === 1)
          return (
            art +
            arrow(60, 31, 107, 31, c, 2.6) +
            arrow(219, 62, 272, 62, c, 2.6) +
            stripe('接 1，电容器电压上升，电流减小', 216)
          )
        return (
          art +
          arrow(276, 62, 217, 62, c, 2.6) +
          arrow(104, 100, 104, 144, c, 2.6) +
          stripe('接 2，放电电流与电压成正比', 216, brick, 280, warm)
        )
      },
      [
        [
          '接 1，沿电源方向追踪',
          tex`充电时上极板接电源正极。电流由负极板一侧经 $N$、电阻、$M$ 回到电源负极。电容器电压 $U$ 逐渐增大，$I=(E-U)/R$ 逐渐减小。`,
        ],
        [
          '接 2，上板仍带正电',
          tex`放电回路内，电流从上极板出发，经 $M$ 流向 $N$。$C$ 不变，$Q$ 减小，$U=Q/C$ 也减小。由 $I=U/R$ 得放电电流逐渐减小。`,
        ],
      ],
      234
    )

    examFigure(
      'P2024-辽宁-5',
      '绝缘液体中的两块极板接恒压电源，给出介电常数随浓度的曲线',
      (i) => {
        const F = (t) => [34 + 95 * t, 159 - 132 / (1 + 4.8 * t)]
        const vessel =
          trace('M227 83V30H165V177H327V30H282V83') +
          r(191, 66, 118, 77, ice) +
          rep(5, (j) => rep(4, (k) => l(195 + k * 28, 72 + j * 15, 208 + k * 28, 72 + j * 15, light, 2))) +
          p('M191 49V143H309V49', ink, 2.3) +
          l(191, 66, 309, 66, blue, 2.3) +
          l(227, 60, 227, 82, ink, 2.3) +
          l(282, 60, 282, 82, ink, 2.3) +
          verticalPlate(221, 82, 50, i === 2 ? 1 : 0) +
          verticalPlate(276, 82, 50, i === 2 ? -1 : 0) +
          dc(284, 177) +
          gauge(218, 177, 'A') +
          mark(184, 177, 'M', 0, 21) +
          mark(252, 177, 'N', 0, 21)
        if (i === 2)
          return (
            vessel +
            arrow(254, 156, 180, 156, brick, 2.3) +
            arrow(165, 120, 165, 58, brick, 2.5) +
            caption(81, 27, '保持恒压') +
            label(81, 65, '介电常数增大', teal) +
            arrow(81, 76, 81, 98, teal) +
            label(81, 120, '电容增大', teal) +
            arrow(81, 130, 81, 151, teal) +
            label(81, 173, '电荷量增大', teal) +
            stripe('电源继续给电容器充电', 222)
          )
        let art =
          axis(28, 167, 143, 32, '', '') +
          label(23, 21, 'εr') +
          label(124, 190, 'Cm') +
          curve(F, 0.04, 1.04, plum, 2.6) +
          vessel
        if (i) {
          const a = F(0.78),
            b = F(0.14)
          art +=
            point(...a, plum) +
            point(...b, plum) +
            arrow(a[0], 152, b[0], 152, teal, 2.3) +
            dash(a[0], a[1], 28, a[1], gray) +
            dash(b[0], b[1], 28, b[1], gray) +
            arrow(39, a[1], 39, b[1], teal, 2.2) +
            label(101, 65, 'εr 增大', teal)
        }
        return art + stripe(i ? '横坐标向左，纵坐标升高' : '开关已闭合，降低溶液浓度', 222)
      },
      [
        [
          '从右向左读浓度',
          tex`浓度 $C_{\rm m}$ 降低，曲线上对应点向左移，相对介电常数 $\varepsilon_{\rm r}$ 增大。极板正对面积和板距不变，故电容与 $\varepsilon_{\rm r}$ 成正比。`,
        ],
        [
          '沿电源正极找充电方向',
          tex`电源保持 $U$ 不变，$Q=CU$ 增大。图中电源正极在左侧，给左极板继续充电，电流经 $N$、电流表流向 $M$。`,
        ],
      ],
      239
    )
  }

  {
    examFigure(
      'P2024-重庆-12',
      '在位置 ① 和 ② 接入测量仪器，研究电容器的充放电',
      (i) => {
        if (i === 2) {
          const X = (t) => 52 + 292 * t,
            Y = (u) => 171 - 11 * u
          return (
            axis(52, 171, 309, 19, 't/s', '') +
            label(80, 21, 'U/V') +
            grid(52, 39, 233.6, 132, 58.4, 22) +
            curve((t) => [X(t), Y(12 * (2 / 3) ** (t / 0.2))], 0, 0.8, teal, 2.6) +
            arrow(X(0.2), 168, X(0.2), Y(8) + 2, brick) +
            arrow(X(0.2), Y(8), 54, Y(8), brick) +
            point(X(0.2), Y(8), brick) +
            label(X(0.2), 190, '0.2', brick) +
            label(37, 89, '8', brick) +
            label(35, 44, '12') +
            label(39, 187, '0') +
            label(209, 48, '放电初段示意', teal) +
            label(204, 95, '先读到 8 V', brick) +
            stripe('从时间找到电压', 218)
          )
        }
        if (i === 3) {
          const X = (j) => 47 + 4 * j,
            Y = (v) => 171 - 11 * v
          return (
            grid(47, 39, 240, 132, 40, 22) +
            axis(47, 171, 296, 19, 'I/mA', '') +
            label(78, 20, 'U/V') +
            l(47, 171, 287, 39, teal, 2.6) +
            arrow(48, Y(8), X(40), Y(8), brick, 2.2) +
            arrow(X(40), Y(8), X(40), 170, brick, 2.3) +
            point(X(40), Y(8), brick) +
            label(34, Y(8) + 6, '8', brick) +
            label(X(40), 192, '40', brick) +
            label(28, 44, '12') +
            label(34, 186, '0') +
            label(287, 192, '60') +
            label(126, 61, '由 8 V 读电流', brick) +
            label(261, 139, '40 mA', teal) +
            stripe('电阻的功率为 0.32 W', 219)
          )
        }
        const v = (x, y, k) =>
          i
            ? gauge(x, y, k ? 'V' : 'A', k ? teal : brick)
            : o(x, y, 21, ivory, gray, 1.7) + t(x, y + 6, k ? '②' : '①', ink, 17)
        return (
          trace('M124 29H36V172H316V58H163M108 172V88H124M244 58V172') +
          g(36, 110, dc(0, 0), 90) +
          label(62, 115, 'E') +
          terminal(124, 29) +
          terminal(124, 88) +
          terminal(163, 58) +
          l(159, 58, 126, i ? 29 : 58, ink, 2.3) +
          label(164, 42, 'S') +
          point(108, 172) +
          res(169, 172, 'R₀', 52) +
          point(244, 58) +
          point(244, 172) +
          capacitor(244, 115, true, i ? 1 : 0) +
          label(211, 119, 'C') +
          v(204, 58, 0) +
          v(316, 114, 1) +
          (i
            ? label(219, 22, '串联测电流', brick) + stripe('② 与 C 并联，测电压', 218)
            : stripe('分清两处测量仪器所在支路', 218, gray, 292, ice))
        )
      },
      [
        [
          '先接仪表',
          tex`① 与电容器串联，接电流表。② 跨在两极板之间，接电压表。充电结束，电压表读数最大，电路中的电流为零。`,
        ],
        [
          '从时间找电压',
          tex`给出的 $U$ 与 $I$ 关系图是过原点的上升直线，符合放电时 $U=IR_0$。在放电时的 $U$ 对 $t$ 图上，$t=0.2\,\mathrm s$ 对应 $8\,\mathrm V$。`,
        ],
        [
          '从电压找电流',
          tex`保持纵坐标为 $8\,\mathrm V$，在伏安图上横向找交点，再向下读出 $40\,\mathrm{mA}$。放电电阻两端电压也为 $8\,\mathrm V$，故 $P=8\times0.040=0.32\,\mathrm W$。`,
        ],
      ],
      235
    )

    examFigure(
      'P2025-江苏-9',
      '上、下两板接着电源分开，a、b 的位置固定',
      (i) => {
        const x = 38,
          y = 109,
          d = i ? 134 : 67
        const A = [97, 89],
          B = [201, 129]
        const a = y - d / 2,
          b = y + d / 2
        let art =
          trace(`M161 ${a}V16H312V203H161V${b}`) +
          g(312, 110, dc(0, 0), 90) +
          electrode(x, a - 13, 242, 1, true, i ? 5 : 10) +
          electrode(x, b, 242, -1, true, i ? 5 : 10) +
          dim(21, a, 21, b) +
          label(22, 112, i ? '2d' : 'd')
        if (i)
          art +=
            dash(40, 75.5, 280, 75.5, gray) +
            dash(40, 142.5, 280, 142.5, gray) +
            rep(4, (j) => arrow(57 + 63 * j, 51, 57 + 63 * j, 166, light, 1.6, 7))
        art += mark(...A, 'a', -12, 1) + mark(...B, 'b', 13, 3)
        if (i === 2)
          return (
            art +
            arrow(...A, ...B, brick, 2.6) +
            dash(...A, 252, 89, teal) +
            dash(...B, 252, 129, teal) +
            dim(245, 89, 245, 129, teal) +
            label(259, 113, 'h', teal) +
            stripe('沿场位移仍为 h', 232, brick, 234, warm) +
            label(269, 66, 'E/2', teal)
          )
        if (i === 1)
          return (
            art +
            label(154, 64, '原上板', gray) +
            label(154, 163, '原下板', gray) +
            stripe('电压不变，场强减半', 232)
          )
        return (
          art +
          arrow(...A, ...B, gray) +
          stripe('原板距为 d，电场功为 W', 232, gray, 265, ice) +
          arrow(53, 56, 53, 25, teal) +
          arrow(53, 164, 53, 192, teal)
        )
      },
      [
        [
          '从电源看场强',
          tex`电源保持两板电压不变。板间距从 $d$ 增到 $2d$，匀强电场的场强从 $E=U/d$ 变为 $E/2$。虚线表示原板位置。`,
        ],
        [
          '只量 a、b 间的投影',
          tex`电荷起点和终点都没变，沿场位移仍为 $h$。由 $W=qEh$，可得新功 $W'=q(E/2)h=W/2$。`,
        ],
      ],
      248
    )

    examFigure(
      'P2025-江西-1',
      '太阳能发电系统把电能送入超级电容器',
      (i) => {
        if (!i) {
          const cell = (x, y) =>
            g(
              x,
              y,
              panel(-7, -76, 14, 80, 'slate') +
                panel(-26, -61, 52, 74, 'jade') +
                r(-19, -54, 38, 55, ink) +
                rep(4, (j) => r(-15, -47 + j * 11, 30, 7, gray)) +
                polarity(0, 7, 1, white, 3.5)
            )
          return (
            dot(57, 43, 18, sun) +
            rep(8, (j) => l(...xy(57, 43, 23, 45 * j), ...xy(57, 43, 30, 45 * j), honey, 2.8)) +
            panel(71, 118, 14, 43, 'slate') +
            panel(43, 158, 69, 9, 'slate') +
            g(
              78,
              104,
              panel(-56, -30, 112, 60, 'azure') +
                rep(3, (j) => rep(5, (k) => r(-49 + 20 * k, -22 + 16 * j, 17, 13, blue))),
              -12
            ) +
            arrow(147, 105, 210, 105, teal, 2.8) +
            caption(180, 86, '储能', teal) +
            cell(244, 147) +
            cell(306, 147) +
            label(80, 193, '太阳能板') +
            label(275, 193, '超级电容器')
          )
        }
        if (i === 1)
          return (
            axis(49, 166, 325, 22, 'U', '') +
            label(68, 23, '电场能') +
            curve((n) => [49 + 255 * n, 166 - 137 * n * n], 0, 1, teal, 2.9) +
            [
              [0.37, '初态'],
              [0.84, '充电后'],
            ]
              .map(([n, s], j) => {
                const x = 49 + 255 * n,
                  y = 166 - 137 * n * n,
                  c = j ? brick : blue
                return dash(x, y, x, 166, c) + dash(49, y, x, y, c) + mark(x, y, s, 0, -14, c)
              })
              .join('') +
            arrow(146, 180, 264, 180, brick) +
            stripe('电容恒定，储能越多，电压越大', 218)
          )
        const draw = (x, j) =>
          electrode(x - 73, 51, 146, 1, true, j ? 7 : 3) +
          electrode(x - 73, 139, 146, -1, true, j ? 7 : 3) +
          rep(j ? 6 : 3, (k) =>
            arrow(x - 60 + (120 * k) / (j ? 5 : 2), 70, x - 60 + (120 * k) / (j ? 5 : 2), 134, teal, 1.8, 6)
          ) +
          label(x, 31, j ? '继续充电后' : '开始充电后不久') +
          label(x, 177, j ? '电荷量较多' : '电荷量较少', j ? brick : gray)
        return draw(90, 0) + draw(270, 1) + split(180, 16, 178) + stripe('Q = CU，极板所带电荷量增大', 219)
      },
      [
        [
          '先看电场能',
          tex`超级电容器储存的能量增大。按电容 $C$ 恒定处理，电场能 $E_{\rm p}=\tfrac12 CU^2$，所以两板间电压的大小增大。`,
        ],
        [
          '再看极板的电荷量',
          tex`电压升高，$Q=CU$ 随之增大。这里的 $Q$ 指一块极板所带电荷量的绝对值，正负两板仍带等量异号电荷。`,
        ],
      ],
      235
    )

    examFigure(
      'P2025-重庆-13',
      '密闭气腔上下板不带电，等温变化前后的板间距为 d 和 2d',
      (i) => {
        const chamber = (x, h, late) => {
          let art =
            panel(x - 64, 26, 12, 151, 'slate') +
            panel(x + 52, 26, 12, 151, 'slate') +
            panel(x - 52, 26, 104, 12, 'ochre') +
            panel(x - 52, 38 + h, 104, 12, 'sand') +
            r(x - 52, 38, 104, h, ice) +
            dim(x - 76, 38, x - 76, 38 + h) +
            label(x - 76, 42 + h / 2, late ? '2d' : 'd')
          if (i === 1)
            art +=
              rep(10, (j) => dot(x - 40 + (j % 5) * 20, 38 + h * (j < 5 ? 0.22 : 0.78), 3, sea)) +
              label(x, 43 + h / 2, late ? 'p/2' : 'p', blue)
          else
            art +=
              label(x, 43 + h / 2 - (late ? 20 : 0), late ? '末态' : '初态') +
              (late ? dash(x - 51, 98, x + 51, 98, gray) : '')
          return art
        }
        if (i < 2)
          return (
            chamber(93, 60, false) +
            chamber(270, 120, true) +
            stripe(i ? '温度不变，体积加倍' : '上板固定，下板可沿侧壁滑动', 217)
          )
        return (
          panel(43, 107, 162, 15, 'sand') +
          arrow(79, 121, 79, 181, brick, 2.9) +
          label(74, 204, '内压作用', brick) +
          arrow(167, 121, 167, 159, blue, 2.9) +
          label(166, 180, 'mg', blue) +
          arrow(123, 107, 123, 9, teal, 3) +
          label(78, 48, '外压作用', teal) +
          caption(290, 62, '下板平衡') +
          caption(290, 99, '外压更大', teal) +
          caption(290, 140, '板距变 2 倍') +
          caption(290, 176, '电容减半', plum)
        )
      },
      [
        [
          '先看密闭气体',
          tex`正对面积 $S$ 固定，体积从 $Sd$ 变为 $2Sd$。气体质量和温度都不变，由 $pSd=p'2Sd$ 得 $p'=p/2$。`,
        ],
        [
          '只对下板列平衡',
          tex`两板不带电。向上的外界气体压力平衡下板重力与腔内气体压力，即 $p_\text{外}S=mg+p'S$。因此 $p_\text{外}=p/2+mg/S$。板距加倍，电容降至原来的 $1/2$。`,
        ],
      ],
      234
    )
  }

  {
    examFigure(
      'P2025-黑吉辽内-4',
      '电源已断开，仿生弹性绝缘层夹在两极板之间',
      (i) => {
        const unit = (x, h, strong) => {
          const y = 108 - h / 2,
            b = y + h,
            a = strong ? 1 : 26
          const ring = (u, t) => [u + 48 * cos(rad(t)), 108 + (h / 2) * sin(rad(t))]
          const pts = [
            ring(x, -143),
            [x - 47, y + 0.33 * h],
            [x - 27, y + 0.5 * h],
            [x - 47, y + 0.67 * h],
            ring(x, 143),
          ]
          const shell =
            edgePath(pts, pine, 4, 'none', false) +
            curve((t) => ring(x, t), -143, -a, pine, 4) +
            curve((t) => ring(x, t), a, 143, pine, 4)
          return (
            g(x, 0, electrode(-71, y - 13, 142, 1, true, 5) + electrode(-71, b, 142, -1, true, 5)) +
            shell +
            arrow(x, y - 39, x, y - 14, brick, 2.5) +
            arrow(x, b + 39, x, b + 14, brick, 2.5) +
            label(x + 18, y - 24, 'F', brick)
          )
        }
        if (i === 2) {
          const f = (x) => [39 + 262 * x, 180 - 109 * Math.exp(-5.7 * x) - 26]
          return (
            axis(39, 180, 318, 16, 'F', 'U') +
            label(25, 196, 'O') +
            curve(f, 0, 1, teal, 2.9) +
            [
              [0, 0.14],
              [0.68, 0.82],
            ]
              .map(([a, b]) => {
                const [u, y] = f(a),
                  [v, z] = f(b)
                return (
                  p(`M${u} ${y}H${v}V${z}`, brick, 1.9, 'none', '4 3') +
                  dim(u, 169, v, 169, brick) +
                  point(u, y, teal) +
                  point(v, z, teal)
                )
              })
              .join('') +
            label(122, 67, '降得快', brick) +
            label(230, 118, '趋平缓', teal) +
            stripe('相同的压力增量，后段压缩量更小', 221)
          )
        }
        if (i === 1)
          return (
            axis(38, 179, 314, 18, 'd', 'U') +
            label(24, 197, 'O') +
            l(38, 179, 289, 34, teal, 2.7) +
            [1, 0.5]
              .map((k, j) => {
                const x = 38 + 226 * k,
                  y = 179 - (226 * k * 145) / 251,
                  c = j ? brick : blue
                return (
                  dash(38, y, x, y, c) +
                  dash(x, y, x, 179, c) +
                  mark(x, y, j ? '压紧后' : '压紧前', 6, -14, c)
                )
              })
              .join('') +
            arrow(256, 191, 161, 191, brick, 2.4) +
            stripe('电荷量不变，电压与板距成正比', 221)
          )
        return (
          unit(90, 94, false) +
          unit(270, 47, true) +
          label(90, 218, '初期易压缩') +
          label(270, 218, '后期难压缩')
        )
      },
      [
        [
          '先把电压换成间距',
          tex`断开电源后 $Q$ 不变。按题设的平行板模型，$C\propto1/d$，因此 $U=Q/C$ 与板距 $d$ 成正比。压得更紧，电压更小。`,
        ],
        [
          '比较两段陡缓',
          tex`由小到大加压。初期弹性结构易压缩，同样增加一点压力，板距减小得多。后期难以再压缩，板距变化很小。$U$ 随 $F$ 先降得快，后来趋平缓。`,
        ],
      ],
      236
    )

    examFigure(
      'P2026-北京-9',
      '开关、电源、定值电阻与可调板距的电容器串联',
      (i) => {
        const gap = i ? 76 : 40
        return (
          trace(`M255 ${108 - gap / 2}V39H45V178H255V${108 + gap / 2}`) +
          g(45, 107, dc(0, 0), 90) +
          label(22, 114, 'E') +
          knife(132, 178, true) +
          label(149, 198, 'S') +
          res(148, 39, 'R', 67) +
          mark(96, 39, 'a', 0, -12) +
          mark(202, 39, 'b', 0, -12) +
          electrode(194, 95 - gap / 2, 122, 1, true, i ? 3 : 5) +
          electrode(194, 108 + gap / 2, 122, -1, true, i ? 3 : 5) +
          (i
            ? dash(193, 88, 316, 88, gray) +
              dash(193, 128, 316, 128, gray) +
              dim(331, 70, 331, 146, gray) +
              label(335, 113, 'd')
            : '') +
          (!i
            ? label(255, 116, 'C') + label(117, 111, '已稳定', teal) + stripe('保持开关闭合，增大板距', 222)
            : i === 1
              ? label(117, 97, '电容减小', teal) +
                label(117, 132, '末态电压不变') +
                stripe('新稳态需要的电荷较少', 222)
              : arrow(250, 39, 207, 39, brick, 2.6) +
                arrow(96, 39, 54, 39, brick, 2.6) +
                arrow(184, 59, 103, 59, brick, 2.5) +
                label(119, 106, '电荷回流', brick) +
                arrow(63, 178, 116, 178, brick, 2.6) +
                stripe('电阻中的电流由 b 流向 a', 222, brick, 270, warm))
        )
      },
      [
        [
          '比较两次稳态',
          tex`板距变大，电容减小。开关一直闭合，两次稳定后电容器电压都等于电动势 $E$。由 $Q=CU$，新稳态的带电量较小。`,
        ],
        [
          '从原正极板出发',
          tex`上极板原来接电源正极。板距增大时要退回部分正电荷，故电流从上极板经 $b$、电阻、$a$ 回到电源。电流只出现在调整过程中。`,
        ],
      ],
      236
    )

    examFigure(
      'P2026-四川-5',
      '两组极板由长导线和开关相连，左组带电且微粒静止',
      (i) => {
        if (i === 2)
          return (
            rep(2, (j) => {
              const x = 90 + j * 180,
                y = 110
              return (
                label(x, 24, j ? '闭合两开关后' : '初始静止') +
                arrow(x, y, x, y + 63, blue, 2.7) +
                label(x + 22, y + 55, 'mg', blue) +
                arrow(x, y, x, y - 63 / (j + 1), teal, 2.7) +
                label(x + 31, y - 49 / (j + 1), j ? 'mg/2' : 'mg', teal) +
                ball(x, y, 11, 'ochre') +
                label(x, 203, j ? '合力向下' : '两力平衡', j ? brick : teal)
              )
            }) + split(180, 31, 166)
          )
        const c = i ? 3 : 6
        let art =
          trace('M90 59V34H161M198 34H269V59M90 159V183H161M198 183H269V159') +
          knife(161, 34, !!i) +
          knife(161, 183, !!i) +
          label(142, 24, 'S₁') +
          label(141, 202, 'S₂')
        for (let j = 0; j < 4; j++) {
          const x = 28 + 179 * (j >> 1),
            y = j % 2 ? 146 : 59,
            q = j >= 2 && !i ? 0 : j % 2 ? 1 : -1
          art += electrode(x, y, 126, q, !!q, c) + label(j < 2 ? 16 : 345, y + 12, 'abcd'[j])
        }
        return (
          art +
          ball(90, 110, 8, 'ochre') +
          label(109, 115, 'q') +
          label(269, 114, i ? '分得一半' : '未带电', i ? teal : gray) +
          stripe(i ? '两组等容，并联后电压相同' : '以 a 负、b 正为例', 224)
        )
      },
      [
        [
          '两组极板共同分电荷',
          tex`同时闭合 $S_1$、$S_2$，两组电容器并联。总电荷量保持不变，总电容从 $C$ 变成 $2C$，故共同电压为原来的一半。图以正微粒为例，起初 $a$ 负、$b$ 正。`,
        ],
        [
          '与原来的平衡对比',
          tex`起初电场力向上，大小恰为 $mg$。板间距不变，电压减半使场强也减半。电场力变为 $mg/2$，重力不变，微粒开始向下运动。`,
        ],
      ],
      239
    )

    examFigure(
      'P2026-广东-7',
      '梳齿状上下极板，先充电，再断开并移动下板，最后放电',
      (i) => {
        const comb = (x, y, z) => {
          const b = y + 79 + z
          let art =
            rep(6, (j) => panel(x + 2 + j * 26, y + 11, 10, 60, 'clay')) +
            rep(5, (j) => panel(x + 15 + j * 26, b - 60, 10, 61, 'azure')) +
            panel(x, y, 144, 14, 'clay') +
            panel(x, b, 144, 14, 'azure')
          if (i)
            art +=
              rep(5, (j) => r(x + 12 + j * 26, b - 60, 3, 131 - (b - y), honey)) +
              dim(x + 152, b - 60, x + 152, y + 71, teal)
          return art
        }
        if (i === 2)
          return (
            axis(41, 179, 322, 25, 'U', 'Q') +
            label(28, 195, 'O') +
            dash(41, 54, 153, 54, gray) +
            arrow(41, 179, 153, 54, teal, 2.8) +
            arrow(153, 54, 282, 54, brick, 2.8) +
            arrow(282, 54, 41, 179, blue, 2.8) +
            label(83, 84, '① 充电', teal) +
            label(219, 38, '② 下移', brick) +
            label(220, 129, '③ 放电', blue) +
            arrow(86, 129, 102, 111, teal, 2.8) +
            arrow(207, 54, 231, 54, brick, 2.8) +
            arrow(183, 105.35, 164, 115.2, blue, 2.8) +
            stripe('横段电荷量不变，返回段斜率更小', 220)
          )
        if (i === 1)
          return (
            comb(14, 42, 0) +
            comb(190, 42, 29) +
            caption(90, 24, '下板在高处') +
            caption(262, 24, '下板移低') +
            arrow(185, 98, 185, 146, brick, 2) +
            label(93, 182, '重叠长') +
            label(263, 191, '重叠短') +
            stripe('相邻梳齿正对面积减小，电容减小', 220)
          )
        return (
          comb(15, 50, 4) +
          label(83, 30, '固定极板') +
          arrow(51, 151, 51, 188, blue) +
          label(113, 182, '动极板') +
          trace('M233 68H191V180H332V68H293M263 96V180') +
          g(191, 120, dc(0, 0), 90) +
          res(332, 120, 'R', 48, ink, true) +
          capacitor(263, 134, true) +
          arrow(241, 151, 282, 115, ink) +
          point(263, 180) +
          terminal(233, 68) +
          terminal(263, 56) +
          terminal(293, 68) +
          terminal(263, 96) +
          l(263, 92, 236, 70, ink, 2.4) +
          label(230, 52, 'a') +
          label(263, 40, 'b') +
          label(295, 52, 'c') +
          stripe('a 接电源，b 悬空，c 接电阻', 220, gray, 269, ice)
        )
      },
      [
        [
          '看梳齿的侧面',
          tex`开关接空置端 $b$ 时，极板带电量不变。动极板下移，相邻异极梳齿彼此正对的面积减小，电容减小，故 $U=Q/C$ 增大。`,
        ],
        [
          '走一圈 Q 与 U 关系图',
          tex`① 固定较大电容充电，斜率 $Q/U=C$ 较大。② 保持 $Q$ 水平向右。③ 固定较小电容放电，沿较平的直线返回原点。`,
        ],
      ],
      237
    )
  }

  {
    examFigure(
      'P2026-江苏-12',
      '记录电容器充电电流的电路、指针式电流表及电容器外壳标记',
      (i) => {
        if (!i)
          return (
            panel(24, 41, 148, 60, 'slate') +
            r(30, 47, 136, 42, ink) +
            rep(2, (j) => steel(172, 58 + j * 25, 217, 58 + j * 25, 5)) +
            r(31, 79, 135, 12, light) +
            t(99, 69, '10 V  1000 μF', white) +
            polarity(144, 85, -1, ink) +
            label(96, 24, '外壳标记') +
            label(283, 24, '录像读表') +
            dial(281, 71, 1, 0.64, 'jade') +
            p('M217 58H223V119H146L136 139', gray, 2) +
            g(136, 139, panel(-5, -14, 11, 26, 'clay'), 28) +
            label(117, 133, 'a') +
            panel(98, 172, 168, 32, 'slate') +
            rep(3, (j) => metal(127 + j * 54, 183, 8) + label(127 + j * 54, 161, 'bcd'[j])) +
            label(70, 224, '接电源') +
            label(283, 224, '接放电电阻') +
            trace('M127 193V205H68M235 193V205H285')
          )
        if (i === 1)
          return (
            trace('M146 177H42V31H312V177H234M194 31V119') +
            res(42, 95, 'R', 69, ink, true) +
            arrow(20, 124, 64, 64, ink) +
            gauge(108, 31, 'A') +
            g(100, 177, dc(0, 0), 180) +
            res(312, 104, 'R₀', 63, ink, true) +
            capacitor(194, 72, true, -1) +
            label(159, 77, 'C') +
            point(194, 31) +
            mark(194, 113, 'a', 17, 3, brick) +
            terminal(194, 133, brick) +
            arrow(194, 114, 194, 129, brick, 2.4) +
            label(214, 141, 'c', brick) +
            l(191, 136, 146, 177, ink, 2) +
            terminal(146, 177) +
            terminal(234, 177) +
            label(146, 198, 'b') +
            label(234, 198, 'd') +
            stripe('公共端接电容，另两端分接充放电回路', 229)
          )
        if (i === 2) {
          const x = (t) => 39 + t * 10,
            y = (t) => 175 - 96 * Math.exp((7 - t) * 0.055)
          return (
            axis(39, 175, 326, 15, 't', 'I') +
            label(25, 193, 'O') +
            [156, 32, 99, 131, 73, 86, 69].map((v, k) => point(x(k), v, gray)).join('') +
            rep(19, (j) => point(x(7 + j), y(7 + j), teal)) +
            dash(x(7), y(7), x(7), 175, teal) +
            label(x(7), 197, 't₀', teal) +
            curve((t) => [x(t), y(t)], 7, 25, teal, 1.7, 40) +
            dim(x(9), y(9), x(9), y(15), brick) +
            dim(x(19), y(19), x(19), y(25), brick) +
            label(218, 43, '电流逐渐减小', teal) +
            label(231, 72, '下降越来越慢', teal) +
            stripe('先录像 → 再接 b → 电流趋零后停录', 229)
          )
        }
        return (
          panel(18, 66, 40, 90, 'clay') +
          panel(191, 66, 40, 90, 'azure') +
          t(38, 116, 'N', white, 16) +
          t(211, 116, 'S', white, 16) +
          rep(5, (j) => arrow(63, 76 + j * 18, 185, 76 + j * 18, light, 1.5, 6)) +
          g(124, 112, panel(-51, -6, 102, 12, 'slate') + l(0, 0, 0, -86, ink, 3) + dot(0, 0, 6, ink), 25) +
          turn(124, 112, 78, -137, -77, teal, 2.6) +
          turn(124, 112, 66, 132, 57, brick, 2.6) +
          caption(277, 41, '指针转动', teal) +
          caption(294, 91, '铝框内') +
          caption(294, 118, '感应电流') +
          caption(292, 179, '阻碍转动', brick) +
          stripe('两支箭头表示相反的转动方向', 225)
        )
      },
      [
        [
          '读铭牌，辨公共端',
          tex`$1000\,\mu\mathrm F$ 是电容，$10\,\mathrm V$ 是额定电压。开关要让电容器能接入任一回路，故导线 $a$ 接公共端 $c$。充电拨到 $b$，放电拨到 $d$。`,
        ],
        [
          '把开始充电也录下来',
          tex`先录像再充电，电流趋近零时停止录像，对应步骤②①③。$t_0$ 以后选择相等的时间段比较，电流不断减小，减小的幅度也越来越小。`,
        ],
        [
          '用楞次定律解释稳针',
          tex`图示从转轴方向看，绿箭头表示指针转动，红箭头表示阻碍转动的力矩方向。导电铝框在磁场中转动，产生感应电流，其安培力阻碍摆动，机械能逐渐转化为内能。`,
        ],
      ],
      244
    )

    examFigure(
      'P2026-河北-11',
      '互拉的甲、乙测力计与断开电源后的电容器测量支路',
      (i) => {
        if (!i) {
          const scale = (x) =>
            g(
              x,
              58,
              panel(-54, -20, 108, 40, 'sand') +
                r(-48, -14, 96, 28, ivory) +
                spring(-48, 2, 48, 2, 15, 4.2, gray) +
                rep(11, (j) => l(-44 + j * 8.8, -13, -44 + j * 8.8, j % 5 ? -9 : -6, ink, 1.3)) +
                l(x > 150 ? 9 : -10, -5, x > 150 ? 9 : -10, 11, brick, 2.6)
            )
          return (
            steel(15, 29, 15, 88, 8) +
            l(18, 58, 341, 58, ink, 2.3) +
            scale(90) +
            scale(255) +
            label(90, 25, '甲') +
            label(255, 25, '乙') +
            arrow(310, 58, 348, 58, teal, 2.5) +
            label(180, 105, '两测力计沿水平方向互拉') +
            trace('M71 160H104M143 160H172V214H314V135H172V160') +
            terminal(105, 160) +
            terminal(143, 160) +
            l(105, 160, 138, 142, ink, 2.3) +
            label(84, 146, 'S') +
            capacitor(172, 186, true) +
            label(142, 196, 'C') +
            gauge(314, 176, 'V') +
            label(237, 166, '开关拨离') +
            label(238, 190, '两个触点', gray)
          )
        }
        if (i === 1) {
          const x = (v) => 180 + 400 * (2 - v)
          return (
            caption(180, 26, '把乙的刻度转正，仍按原方向读数') +
            panel(19, 43, 322, 99, 'sand') +
            r(26, 50, 308, 85, ivory) +
            rep(
              7,
              (j) =>
                l(60 + j * 40, 90, 60 + j * 40, 90 + (j === 3 ? 22 : 14), ink, 2) +
                t(60 + j * 40, 78, round(2.3 - 0.1 * j, 1), ink, 13)
            ) +
            l(45, 90, 310, 90, ink, 1.7) +
            arrow(x(1.98), 151, x(1.98), 106, brick, 2.6) +
            label(184, 176, '乙约为 1.98 N', brick) +
            arrow(177, 203, 76, 203, teal, 2.5) +
            arrow(183, 203, 284, 203, teal, 2.5) +
            label(180, 230, '相互作用力等大，先查零点', teal)
          )
        }
        return (
          trace('M28 100H63M104 100H137V168H305V42H137V100') +
          knife(63, 100, false, 41) +
          label(82, 71, '断开') +
          capacitor(137, 124, true, 1) +
          point(137, 100) +
          label(102, 135, 'C') +
          res(305, 106, '', 67, brick, true) +
          label(260, 98, '表内阻', brick) +
          label(261, 125, '几千欧', brick) +
          arrow(162, 42, 246, 42, teal, 2.5) +
          arrow(304, 48, 304, 70, teal, 2.5) +
          arrow(260, 168, 174, 168, teal, 2.5) +
          label(216, 24, '微弱放电电流', teal) +
          stripe('电压表内部也能形成放电通路', 218)
        )
      },
      [
        [
          '估读小格，检查零点',
          tex`乙的刻度向右减小，一小格为 $0.1\,\mathrm N$。指针在 $2\,\mathrm N$ 右侧约五分之一格，读作 $1.98\,\mathrm N$。互拉时两力等大，若总是读数不同，应检查使用前是否正确调零。`,
        ],
        [
          '把电压表换成它的内阻',
          tex`接通充电回路时电流表指针先快速偏转，再往回偏。拨离触点后，电压表仍跨接电容器两端。几千欧的内阻允许小电流通过，电容器缓慢放电，电压表示数逐渐趋零。`,
        ],
      ],
      244
    )
  }

  {
    examFigure(
      'P2026-黑吉辽-12',
      '测量二十层绝缘塑料板厚度，再标定平行板电容器',
      (i) => {
        if (i < 2) {
          const x0 = 54,
            step = 33,
            edge = x0 + 3.608 * step,
            y = 105,
            yr = (n) => y + 10 * (30.4 - n)
          return (
            panel(13, 23, 25, 165, 'slate') +
            panel(37, 39, 154, 131, 'slate') +
            r(42, 45, 144, 118, ivory) +
            panel(edge, 18, 161, 175, 'azure') +
            r(edge + 6, 24, 149, 162, ice) +
            l(41, y, edge, y, ink, 2) +
            rep(4, (j) =>
              l(
                x0 + step * j,
                y,
                x0 + step * j,
                y + (j % 2 ? -27 : j ? 26 : 34),
                i && j === 3 ? brick : ink,
                2.3
              )
            ) +
            label(x0, 157, '0') +
            label(x0 + 2 * step, 152, '1') +
            rep(15, (k) => {
              const n = k + 23,
                c = i && (n === 30 || n === 31) ? teal : ink
              return (
                l(edge, yr(n), edge + (n % 5 ? 55 : 84), yr(n), c, 1.9) +
                (n % 5 ? '' : label(edge + 106, yr(n) + 5, String(n), c))
              )
            }) +
            (i
              ? label(123, 62, '1.5 mm', brick) +
                dash(151, y, 239, y, brick, 1.9) +
                label(289, 85, '30.4 格', teal) +
                stripe('1.500 mm + 0.304 mm', 220)
              : stripe('螺旋测微器读数，单位 mm', 220, gray, 268, ice))
          )
        }
        if (i === 2) {
          const x = (v) => 56 + 375 * (v - 0.5),
            y = (c) => 180 - 0.94 * (c - 100)
          const u = 1 / ((1.804 * 15) / 20)
          return (
            grid(56, 39, 225, 141, 37.5, 23.5) +
            axis(56, 180, 305, 22, '', '') +
            label(84, 19, 'C/pF') +
            label(294, 202, '1/d') +
            label(294, 223, 'mm⁻¹') +
            [100, 150, 200, 250].map((c) => label(32, y(c) + 6, String(c))).join('') +
            curve((v) => [x(v), y(212.5 * v)], 0.5, 1.115, teal, 2.7, 2) +
            arrow(x(u), 178, x(u), y(157), brick) +
            arrow(x(u), y(157), 58, y(157), brick) +
            point(x(u), y(157), brick) +
            label(x(u), 202, '0.74', brick) +
            label(56, 201, '0.5') +
            label(231, 137, '约 157 pF', brick) +
            label(214, 168, '15 层') +
            label(119, 226, '横坐标取厚度的倒数', teal)
          )
        }
        if (i === 3) {
          const x = (v) => 37 + 11.5 * v,
            y = (v) => 175 - v
          return (
            axis(37, 175, 195, 28, 'S', 'C') +
            label(24, 193, 'O') +
            l(x(0.6), y(6), x(13), y(130), teal, 2.5) +
            [
              [3, 30],
              [4, 40],
              [6, 60],
              [8, 80],
              [9, 76],
              [12, 118],
            ]
              .map(([u, v]) => point(x(u), y(v), u === 9 ? brick : teal))
              .join('') +
            arrow(187, 125, x(9) + 5, y(76) + 2, brick) +
            label(158, 146, '偏小', brick) +
            label(279, 28, '未压紧的情况') +
            panel(226, 51, 106, 12, 'sand') +
            rep(5, (j) => panel(226, 64 + j * 15 + (j > 1 ? 16 : 0), 106, 13, 'slate')) +
            panel(226, 154, 106, 12, 'sand') +
            r(226, 92, 106, 18, warm) +
            label(279, 106, '留有空隙', brick) +
            label(280, 188, '有效间距增大', brick) +
            stripe('同一正对面积，间距大则电容小', 221)
          )
        }
        return (
          caption(180, 23, '把两次横坐标都当作一个整体') +
          label(37, 66, '实验一') +
          label(37, 130, '实验二') +
          tag(124, 66, 'S = S₀', teal, 14, 90, fog) +
          tag(124, 130, 'd = 20d₀', brick, 14, 102, warm) +
          l(188, 44, 188, 141, light, 1.4) +
          label(258, 65, '斜率为 K', teal) +
          label(257, 130, '斜率为 K / 20', brick) +
          rep(20, (j) => r(73 + 11 * j, 168, 9, 15, teal)) +
          r(73, 187, 9, 15, brick) +
          label(208, 201, '同一比例比较两条斜率') +
          stripe('斜率之比为 20', 230)
        )
      },
      [
        [
          '先看半毫米刻线',
          tex`固定刻度已经露出 $1.5\,\mathrm{mm}$ 刻线。活动刻度在 $30$ 与 $31$ 之间，估读为 $30.4$ 格，每格 $0.01\,\mathrm{mm}$。因此 $20d_0=1.804\,\mathrm{mm}$。`,
        ],
        [
          '从 20 层换到 15 层',
          tex`厚度为 $1.804\times15/20=1.353\,\mathrm{mm}$，所以 $1/d\approx0.74\,\mathrm{mm}^{-1}$。沿原实验拟合直线读得约 $157\,\mathrm{pF}$。`,
        ],
        [
          '找落在直线下方的点',
          tex`偏低的点表示同样正对面积下电容偏小。可能是塑料板未压紧，极板之间多出空气间隙，实际板距增大。右侧为部分叠层的放大示意。`,
        ],
        [
          '把横坐标以外的量提出',
          tex`令 $K=\varepsilon_{\rm r}S_0/(4\pi kd_0)$。第一组 $C=K(d_0/d)$。第二组 $d=20d_0$，因此 $C=(K/20)(S/S_0)$。两条直线的斜率比为 $K/(K/20)=20$。`,
        ],
      ],
      246
    )
  }

  {
    examFigure(
      'P2022-北京-18',
      '正粒子从 M 板由静止释放，考虑全程加压与半途撤压',
      (i) => {
        if (i === 2)
          return (
            edgePath(
              [
                [44, 161],
                [210, 161],
                [210, 52],
              ],
              teal,
              1.5,
              fog
            ) +
            r(210, 52, 83, 109, warm) +
            dash(210, 52, 210, 161, gray) +
            axis(44, 161, 323, 18, 't', 'v') +
            label(31, 180, 'O') +
            l(44, 161, 210, 52, teal, 2.9) +
            l(210, 52, 293, 52, brick, 2.9) +
            mark(210, 52, '撤压', 0, -16, brick) +
            dash(44, 52, 210, 52, gray) +
            label(27, 56, 'v₁', teal) +
            label(158, 137, 'd/2', teal) +
            label(252, 115, 'd/2', brick) +
            brace(44, 176, 210, 't₁', teal) +
            brace(210, 176, 293, 't₁/2', brick) +
            stripe('两块面积相等，后段用时减半', 222)
          )
        const y = 109
        let art =
          verticalPlate(44, 44, 130, 1) +
          verticalPlate(302, 44, 130, -1) +
          label(51, 30, 'M') +
          label(308, 30, 'N') +
          dim(58, 188, 302, 188) +
          label(180, 205, 'd') +
          dash(178, 45, 178, 171, gray) +
          label(179, 28, '中点') +
          label(101, 167, '电压 U')
        if (!i)
          return (
            art +
            charge(70, y, 1, 11) +
            label(101, 101, 'q') +
            label(107, 66, '由静止释放') +
            label(242, 78, '重力不计', gray) +
            stripe('第二次在中点撤去电压', 231, gray, 261, ice)
          )
        return (
          art +
          rep(2, (j) => arrow(76, 58 + j * 83, 285, 58 + j * 83, light, 2.1)) +
          charge(70, y, 1, 11) +
          vec(82, y, 141, y, 'F', 116, 94, brick) +
          charge(231, 107, 1, 9) +
          vec(242, 107, 299, 107, 'v', 273, 91, teal) +
          label(224, 83, '到达前', teal) +
          stripe('全程保持电压，电场做功 qU', 231)
        )
      },
      [
        [
          '全程有电场',
          tex`平行板间 $E=U/d$，粒子受力 $F=qU/d$。全程电场功为 $qU$。由 $qU=mv^2/2$，得到 $v=\sqrt{2qU/m}$。`,
        ],
        [
          '用速度图比较半程用时',
          tex`前半程电场做功 $qU/2$，撤压瞬间 $v_1=\sqrt{qU/m}$。前半程平均速度为 $v_1/2$，故 $t_1=d/v_1$。后半程保持 $v_1$，总时间 $t=3d\sqrt{m/(qU)}/2$。`,
        ],
      ],
      246
    )

    examFigure(
      'P2022-广东-14',
      '平行板间两个等质量油滴先匀速下落，加压后 B 反向运动并与 A 合并',
      (i) => {
        if (!i) {
          const oil = (y, s) => ball(175, y, 9, 'ochre') + label(197, y + 5, s)
          return (
            panel(69, 38, 95, 12, 'slate') +
            panel(186, 38, 95, 12, 'slate') +
            panel(69, 177, 212, 12, 'slate') +
            label(175, 24, '喷入小孔') +
            dash(175, 51, 175, 171, gray) +
            oil(80, 'A') +
            oil(132, 'B') +
            dim(50, 50, 50, 177) +
            label(30, 116, 'd') +
            arrow(135, 68, 135, 103, blue, 2.5) +
            arrow(135, 118, 135, 153, blue, 2.5) +
            label(252, 86, '质量') +
            label(252, 112, '均为 m₀') +
            stripe('未加压时，两滴都以 h₁/t 下落', 217, gray, 271, ice)
          )
        }
        if (i === 1)
          return (
            caption(91, 25, '原匀速下落') +
            arrow(91, 112, 91, 53, teal, 2.7) +
            arrow(91, 112, 91, 171, brick, 2.7) +
            ball(91, 112, 12, 'ochre') +
            label(114, 58, '阻力', teal) +
            label(122, 169, 'm₀g', brick) +
            dim(41, 71, 41, 151, blue) +
            label(23, 116, 'h₁', blue) +
            split(171, 13, 186) +
            label(257, 29, '加压后看 A') +
            electrode(189, 45, 135, 1, true, 5) +
            electrode(189, 161, 135, -1, true, 5) +
            rep(3, (j) => arrow(210 + j * 47, 68, 210 + j * 47, 152, light, 1.9)) +
            ball(257, 95, 10, 'ochre') +
            arrow(257, 108, 257, 145, blue, 2.6) +
            label(289, 118, '原速', blue) +
            stripe('A 的重力和阻力未变，电场力为零', 218)
          )
        if (i === 2)
          return (
            electrode(33, 20, 294, 1, true, 9) +
            electrode(33, 175, 294, -1, true, 9) +
            vec(64, 52, 64, 153, 'E', 46, 103, teal) +
            vec(110, 133, 110, 61, 'v', 93, 65, blue) +
            charge(198, 115, -1, 13) +
            vec(198, 102, 198, 41, '电场力', 234, 59, teal) +
            arrow(190, 126, 190, 149, brick, 2.6) +
            label(166, 151, 'm₀g', brick) +
            arrow(206, 126, 206, 164, plum, 2.6) +
            label(230, 166, '阻力', plum) +
            dim(284, 52, 284, 152, blue) +
            label(304, 108, 'h₂', blue) +
            stripe('B 匀速上升，受力以 h₂ > h₁ 为例', 218)
          )
        return (
          ball(36, 60, 12, 'ochre') +
          charge(36, 139, -1, 12) +
          arrow(53, 62, 96, 97, gray) +
          arrow(53, 137, 96, 103, gray) +
          charge(118, 100, -1, 16) +
          label(116, 147, '2m₀') +
          label(114, 36, '总电荷不变', teal) +
          split(169, 20, 162) +
          rep(2, (j) => {
            const y = 58 + j * 74
            return (
              label(231, y + 6, j ? 'h₂ < h₁' : 'h₂ > h₁') +
              arrow(302, y + (j ? -20 : 20), 302, y + (j ? 20 : -20), j ? brick : blue, 2.8)
            )
          }) +
          label(255, 184, '比较电场力和新重力') +
          stripe('合并后阻力系数变为原来的 ∛2 倍', 219)
        )
      },
      [
        [
          '先定阻力，再看 A',
          tex`匀速下落给出 $m_0g=km_0^{1/3}h_1/t$，得 $k=m_0^{2/3}gt/h_1$。加压后 $A$ 仍按原速下落，原来的两力仍平衡，所以 $A$ 不带电。`,
        ],
        [
          '看 B 上升时的三力',
          tex`电场向下而电场力向上，所以 $B$ 带负电。匀速上升时阻力向下，$|q|U/d=m_0g(1+h_2/h_1)$。上升 $h_2$ 时电场力做正功，$\Delta E_{\rm p}=-|q|Uh_2/d$。`,
        ],
        [
          '为新油滴选统一正方向',
          tex`向上为正，令 $v$ 带正负号。末态满足 $|q|U/d-2m_0g=k(2m_0)^{1/3}v$。代入上两步，得 $v=(h_2-h_1)/(\sqrt[3]2\,t)$，符号决定方向。`,
        ],
      ],
      234
    )
  }

  {
    examFigure(
      'P2022-江苏-15',
      '正粒子流由矩形左边中点射入，十二层电场沿竖直方向交替反向',
      (i) => {
        const X = 92,
          Y = 119,
          k = 15
        const layer = (u, y, w, h, dir, n = 4) =>
          r(u, y, w, h, dir > 0 ? ice : fog) +
          rep(n, (j) => {
            const a = u + ((j + 0.5) * w) / n
            return arrow(
              a,
              y + h * (dir > 0 ? 0.12 : 0.88),
              a,
              y + h * (dir > 0 ? 0.88 : 0.12),
              dir > 0 ? '#6a8d9d' : '#60958a',
              1.5,
              6
            )
          })
        const region = () =>
          rep(12, (j) => layer(X, Y + k * (j - 6), 8 * k, k, j % 2 ? 1 : -1)) +
          p(`M${X} ${Y - 6 * k}H${X + 8 * k}V${Y + 6 * k}H${X}Z`, ink, 1.6) +
          dash(X - 9, Y, X + 8 * k + 13, Y, gray) +
          mark(X, Y, 'O', -11, -6) +
          label(X + 8 * k + 14, Y + 4, 'O′') +
          label(X - 13, Y - 6 * k, 'A') +
          label(X - 13, Y + 6 * k + 4, 'B') +
          label(X + 8 * k + 12, Y - 6 * k, 'D') +
          label(X + 8 * k + 12, Y + 6 * k + 4, 'C')
        if (!i)
          return (
            region() +
            arrow(26, Y + 38, X - 2, Y + 1, brick, 2.4) +
            dash(17, Y, X - 2, Y, gray) +
            arc(X, Y, 39, 150, 180, brick) +
            label(33, 142, 'θ', brick) +
            brace(X, 221, X + 8 * k, '8d') +
            dim(316, Y - 6 * k, 316, Y + 6 * k) +
            label(318, Y + 4, '12d') +
            dim(252, Y - k, 252, Y + k) +
            label(276, Y + 4, '2d') +
            label(280, 62, '正粒子')
          )
        if (i === 1) {
          const x = 44,
            y = 107
          return (
            arrow(x, y, 306, y, teal, 2.6) +
            arrow(x, y, 183, 40, brick, 2.6) +
            dash(183, 40, 183, y, gray) +
            arrow(183, 107, 183, 40, blue, 2.4) +
            arrow(x, y, 183, y, teal, 2.5) +
            charge(x, y, 1, 10) +
            label(105, 58, 'v', brick) +
            label(111, 131, 'v cos θ₀', teal) +
            arc(x, y, 52, -25.72, 0, gray) +
            label(128, 95, 'θ₀') +
            label(246, 62, '竖直速度变化', blue) +
            label(265, 135, '水平匀速', teal) +
            brace(44, 163, 306, '水平宽度 8d') +
            stripe('过场时间只看水平方向', 224)
          )
        }
        if (i === 2) {
          // Example Ek/(qEd)=4 and sin θ=0.4. During each half-cycle
          // y'' = ∓1 in units of d, m and qE. Both axes use the same scale.
          const vx = sqrt(8 * 0.84),
            vy = sqrt(8) * 0.4,
            u = 51,
            h = 32
          const F = (x) => {
            const t = x / vx,
              j = Math.floor(t / (2 * vy)),
              s = t - j * 2 * vy
            return [u + h * x, Y - (-1) ** j * h * s * (vy - s * 0.5)]
          }
          return (
            caption(178, 24, '放大轴线附近两层，初动能 4qEd') +
            layer(u, Y - h, 8 * h, h, 1, 8) +
            layer(u, Y, 8 * h, h, -1, 8) +
            [-1, 0, 1].map((j) => dash(u, Y + j * h, u + 8 * h, Y + j * h, j ? teal : gray)).join('') +
            curve(F, 0, 8, plum, 2.9, 88) +
            mark(u, Y, 'O', -15, 4) +
            label(u + 8 * h + 15, Y + 18, 'O′') +
            dim(309, Y - h, 309, Y) +
            label(325, Y - h / 2 + 2, 'd') +
            point(...F(vx * vy), plum) +
            label(144, 67, '轴线上方最高点', plum) +
            dash(...F(vx * vy), u + vx * vy * h, 73, plum) +
            label(178, 183, '最大偏离量为 4d sin²θ', teal) +
            stripe('按未触及层界判断，须小于 d', 226)
          )
        }
        if (i === 3) {
          // Critical θ = 45°. An upper layer alternately brakes and restores
          // the vertical motion. The two normalized parabolas meet smoothly.
          const part = (j, s, d) => [
            X + ((j + s) * 4 * k) / 3,
            Y - d * k * (j + (j % 2 ? 2 * s + s * s : 4 * s - s * s) / 3),
          ]
          return (
            region() +
            [-1, 1]
              .map((d) =>
                rep(
                  6,
                  (j) =>
                    curve((s) => part(j, s, d), 0, 1, d > 0 ? brick : plum, 2.6, 14) +
                    point(...part(j, 1, d), d > 0 ? brick : plum)
                )
              )
              .join('') +
            dash(92, Y, 157, Y - 65, gray) +
            arc(X, Y, 34, -45, 0, gray) +
            label(39, 71, '临界角') +
            label(47, 96, '45°', brick) +
            label(289, 46, '到 D 共 6 层') +
            label(289, 83, '每层用时相等') +
            label(289, 147, '水平各走') +
            fractionBar(287, 183, 43, '4d', '3', teal) +
            brace(X, 220, X + 8 * k, '8d')
          )
        }
        return (
          p('M57 18A101 101 0 0 1 57 220Z', gray, 1.7, ice) +
          p('M57 119L128.418 47.582A101 101 0 0 1 128.418 190.418Z', teal, 2, fog) +
          rep(17, (j) =>
            arrow(57, 119, ...xy(57, 119, 93, -80 + j * 10), j >= 4 && j <= 12 ? teal : light, 1.6, 6)
          ) +
          mark(57, 119, 'O', -16, 4) +
          label(142, 37, '45°', teal) +
          label(146, 215, '−45°', teal) +
          label(250, 63, '入射角均匀') +
          label(250, 102, '总角宽 180°') +
          label(250, 142, '通过角宽 90°', teal) +
          tag(250, 183, '占 1/2', teal, 14, 105, fog)
        )
      },
      [
        [
          '先分解入射速度',
          tex`电场力只有竖直分量。能从 $CD$ 离开的粒子水平走过 $8d$，$v=\sqrt{2E_{\rm k}/m}$，所以 $t=8d/(v\cos\theta_0)$。`,
        ],
        [
          '看竖直动能能否越层',
          tex`紧邻轴线的两层都把正粒子推向轴线。入射竖直动能 $4qEd\sin^2\theta$ 小于 $qEd$ 时，粒子会在层内转向。以恰好触界为临界，得到 $|\theta|<30^\circ$。`,
        ],
        [
          '找穿过角点的轨迹',
          tex`换成 $E_{\rm k}=8qEd/3$。恰到 $D$ 时，每过一层的竖直初末速率交替互换，用时相同。令 $s=4d/(3v\cos\theta)$，首层有 $d=vs\sin\theta-qEs^2/(2m)$。`,
        ],
        [
          '挑出第一次触界的根',
          tex`上式给 $\tan\theta=1$ 或 $7$。后者在首层末竖直速度已向下，无法表示首次向上过界，故临界角为 $45^\circ$。上下对称，角度均匀分布，$N/N_0=90^\circ/180^\circ=1/2$。`,
        ],
      ],
      248
    )
  }

  {
    examFigure(
      'P2022-浙江（6月）-9',
      'M 板中点同时发射两个同速粒子，一个向右，一个沿板向下',
      (i) => {
        // In the answer view d = L/4. The opening view is schematic.
        const X = i ? 87 : 69,
          Y = 116,
          gap = i ? 45 : 103
        const N = X + gap
        let art =
          verticalPlate(X - 13, 26, 180, 0) +
          verticalPlate(N, 26, 180, 0) +
          label(X - 6, 20, 'M') +
          label(N + 6, 20, 'N') +
          dim(27, 26, 27, 206) +
          label(24, 120, 'L') +
          ball(X, Y, 6, 'ochre')
        if (!i)
          return (
            art +
            vec(X, Y, X + 53, Y, 'v₀', 106, 102, teal) +
            vec(X, Y, X, Y + 53, 'v₀', 90, 165, blue) +
            point(N, Y) +
            point(N, 206, blue) +
            caption(259, 103, '向右者到 N 时') +
            label(252, 134, '速率为 √2 v₀', teal) +
            caption(259, 181, '向下者恰好') +
            caption(259, 209, '从下端射出')
          )
        if (i === 1)
          return (
            art +
            dash(X, 116, N, 116, gray) +
            curve((s) => [X + 45 * s * s, Y + 90 * s], 0, 1, blue, 2.9) +
            dim(159, Y, 159, 206, blue) +
            label(183, 163, 'L/2', blue) +
            label(109, 60, 'd', teal) +
            dim(X, 73, N, 73, teal) +
            label(251, 38, '沿板方向匀速') +
            label(251, 74, 't = L / (2v₀)', blue) +
            label(251, 115, '垂直板方向') +
            label(267, 151, '从静止加速', teal) +
            label(263, 190, 'd = at²/2', teal)
          )
        return (
          art +
          arrow(X, Y, N, Y, teal, 2.8) +
          dim(X, 78, N, 78, gray) +
          label(109, 64, 'd') +
          label(244, 45, '沿加速度方向射出') +
          label(239, 87, '末速平方为 2v₀²', teal) +
          label(237, 128, '2ad = v₀²') +
          label(240, 163, '代入 d，消去 t') +
          tag(239, 198, 'a = 2v₀² / L', teal, 14, 153, fog)
        )
      },
      [
        [
          '下端出口限定时间',
          tex`向下发射的粒子沿板匀速，$t=L/(2v_0)$。垂直板方向初速为零，加速度恒定，板距为 $d=at^2/2$。`,
        ],
        [
          '另一个粒子给出速度关系',
          tex`向右发射的粒子做直线运动，$2ad=(\sqrt2 v_0)^2-v_0^2=v_0^2$。代入 $d=at^2/2$ 得 $at=v_0$，所以 $a=2v_0^2/L$。`,
        ],
      ],
      226
    )

    examFigure(
      'P2022-辽宁-14',
      '小球由弹簧弹出，在斜向匀强电场中沿四分之一圆轨道上升',
      (i) => {
        if (i === 3) {
          const X = 104,
            Y = 189,
            R = 34
          return (
            axis(X, Y, 310, 17, 'x', 'y', 214, 43) +
            label(88, 206, 'O') +
            arc(X - R, Y, R, 0, 90, gray, 3) +
            curve((h) => [X + (h * h) / (6 * R), Y - h], 0, 165, teal, 2.9) +
            vec(X, Y, X, Y - 82, 'v', 86, 110, blue) +
            vec(X, Y, X + 97, Y, 'a', 194, 176, brick) +
            label(251, 68, '竖直匀速', blue) +
            label(254, 108, '水平匀加速', brick) +
            tag(264, 151, 'y² = 6Rx', teal, 14, 116, fog)
          )
        }
        const R = 64,
          X = 190,
          Y = 111,
          B = X - R
        if (i === 2)
          return (
            axis(91, 103, 211, 15, 'x', 'y', 195, 21) +
            vec(91, 103, 163, 31, '电场力', 185, 22, brick) +
            dash(91, 31, 163, 31, teal) +
            dash(163, 31, 163, 103, teal) +
            right(163, 31, 90, 10) +
            arrow(91, 103, 91, 175, blue, 2.6) +
            label(117, 164, 'mg', blue) +
            arc(91, 103, 32, -45, 0, gray) +
            label(140, 87, '45°') +
            arrow(91, 103, 91, 31, teal, 2.8) +
            label(67, 59, 'mg', teal) +
            arrow(91, 103, 163, 103, teal, 2.8) +
            label(144, 125, 'mg', teal) +
            caption(273, 47, '竖直分量') +
            caption(273, 77, '平衡重力', teal) +
            caption(275, 136, '水平分量') +
            caption(278, 167, '使 a = g', brick) +
            stripe('离轨后只有水平方向的合力', 226)
          )
        let art =
          r(B, 22, 217, 182, '#e9f6ed') +
          dash(B, 17, B, 211, gray) +
          axis(X, Y, 330, 20, 'x', 'y', 191, 100) +
          hatch(17, Y + R + 4, B) +
          arc(B, Y, R + 4, 0, 90, ink, 2.8) +
          mark(B, Y + R, 'B', 0, 25) +
          mark(X, Y, 'O', 15, 17) +
          dim(215, Y, 215, Y + R) +
          label(231, 151, 'R', gray)
        if (!i)
          return (
            art +
            steel(20, 135, 20, 179, 9) +
            spring(23, 165, 70, 165, 6, 6) +
            charge(80, 165, 1, 11) +
            label(80, 200, 'A') +
            rep(3, (j) => arrow(143 + j * 60, 97, 213 + j * 60, 27, light, 2.6)) +
            arrow(232, Y, 300, 43, teal, 2.4) +
            arc(232, Y, 30, -45, 0, teal) +
            label(286, 97, '45°', teal) +
            label(303, 68, 'E', teal) +
            label(83, 91, 'x = −R', gray) +
            stripe('从 B 处开始进入电场', 230, gray, 245, ice)
          )
        return (
          art +
          dash(B, Y, X, Y, brick) +
          dash(B, Y + R, X, Y + R, gray) +
          arrow(B, Y + R, B, Y, brick, 2.4) +
          arrow(B, Y, X, Y, brick, 2.4) +
          label(B - 17, 145, 'R', brick) +
          label(B + 31, 95, 'R', brick) +
          arrow(B, Y + R, B + 48, Y + R, blue, 2.4) +
          vec(X, Y, X, Y - 61, 'v', 208, 59, blue) +
          caption(71, 44, '弹性势能') +
          label(71, 72, 'mgR / 2', teal) +
          caption(272, 45, '电场功') +
          label(273, 73, '2mgR', brick) +
          stripe('竖直上升 R，重力做功 −mgR', 230)
        )
      },
      [
        [
          '把路程分成两段',
          tex`到 $B$ 时尚无电场功，弹性势能为 $mgR/2$。从 $B$ 到 $O$，电场力向右、向上分量均为 $mg$，各自做功 $mgR$。由动能定理得 $v_O=\sqrt{3gR}$。`,
        ],
        [
          '判断离轨后的加速度',
          tex`在 $O$ 点速度沿轨道切线竖直向上。离轨后电场力的竖直分量与重力抵消，水平合力为 $mg$，所以加速度恒为 $g$，向右。`,
        ],
        [
          '写位移，再消去时间',
          tex`以离轨为计时起点，$x=gt^2/2$，$y=\sqrt{3gR}\,t$。消去 $t$，得 $y^2=6Rx$。取 $x\ge0$、$y\ge0$ 的部分。`,
        ],
      ],
      247
    )
  }

  {
    examFigure(
      'P2023-北京-19',
      '负离子净化装置中的带负电颗粒随空气进入平行板收集器',
      (i) => {
        const x = 83,
          y = 54,
          w = 192,
          h = 114
        const q = (u, v) => charge(u, v, -1, 7)
        let art =
          electrode(x, y - 13, w, -1, true, 8) +
          electrode(x, y + h, w, 1, true, 8) +
          trace('M275 47H318V174H275M299 47V63') +
          ground(299, 63) +
          g(318, 115, dc(0, 0), -90) +
          label(339, 119, i ? 'U' + (i === 1 ? '₁' : '₂') : 'U') +
          brace(x, 25, x + w, 'L', gray, -7) +
          dim(68, y, 68, y + h) +
          label(68, 114, 'd')
        if (!i)
          return (
            art +
            rep(4, (j) => q(25, 68 + 29 * j) + arrow(34, 68 + 29 * j, 59, 68 + 29 * j, blue, 1.8)) +
            rep(3, (j) => arrow(105, 77 + 33 * j, 249, 77 + 33 * j, light, 2)) +
            label(167, 100, '沿板速度 v₀') +
            label(177, 136, '空气与颗粒', teal) +
            stripe('负电颗粒随气流进入收集器', 217, gray, 270, ice)
          )
        if (i === 1)
          return (
            art +
            curve((t) => [x + w * t, y + h * t * t], 0, 1, plum, 2.8) +
            q(x, y) +
            point(x + w, y + h, plum) +
            vec(x + 8, y + 26, x + 41, y + 26, 'v₀', 104, 101, blue) +
            arrow(141, 92, 141, 147, brick, 2.6) +
            label(176, 129, '电场力', brick) +
            stripe('最远颗粒恰好到达下板右端', 217)
          )
        if (i === 2)
          return (
            art +
            arrow(x, y, x + w, y + h, plum, 2.5) +
            q(x, y) +
            dash(x, y, x + w, y, blue) +
            dash(x + w, y, x + w, y + h, brick) +
            vec(180, 111, 180, 63, '阻力', 156, 80, teal) +
            vec(180, 111, 180, 159, '电场力', 221, 149, brick) +
            q(180, 111) +
            label(112, 125, '终速', plum) +
            stripe('横向很快匀速，按直线估算', 217)
          )
        return (
          art +
          r(x, y + h * 0.75, w, h * 0.25, fog) +
          rep(4, (j) => {
            const v = y + (j * h) / 4
            return arrow(x, v, x + w, v + h / 4, j === 3 ? teal : gray, 1.9) + q(x, v)
          }) +
          dim(290, y + h * 0.75, 290, y + h, teal) +
          label(248, 153, 'd/4', teal) +
          label(205, 74, '越过右端', gray) +
          stripe('只有下方四分之一能被收集', 217)
        )
      },
      [
        [
          '找最远的颗粒',
          tex`沿板匀速给出停留时间上限 $t=L/v_0$。忽略阻力时，离下板最远的颗粒横向从静止加速，恰能收集时 $d=qU_1t^2/(2md)$，得 $U_1=2md^2v_0^2/(qL^2)$。`,
        ],
        [
          '加入空气阻力',
          tex`相对于空气的运动只在垂直板面方向。达到终速时 $kRv=qU_2/d$。忽略极短加速过程，临界条件改成 $d=vL/v_0$，得 $U_2=kRd^2v_0/(qL)$。`,
        ],
        [
          '把终速换成入口宽度',
          tex`固定电压时终速与 $|q|/r$ 成正比，而 $|q|\propto r^2$。小颗粒半径为大颗粒的 $1/4$，故最多横移 $d/4$。入口分布均匀，收集率为 $25\%$。`,
        ],
      ],
      234
    )

    examFigure(
      'P2023-浙江（1月）-12',
      '电子从电子枪出发，经过两组互相垂直的偏转板后打到荧光屏',
      (i) => {
        if (!i)
          return (
            p('M39 60H180L310 24V183L180 146H39Z', gray, 1.6, ice) +
            panel(310, 19, 14, 169, 'jade') +
            beamGun(72, 103) +
            dash(76, 103, 310, 103, gray) +
            mark(86, 103, 'O', 0, 24) +
            label(289, 95, 'O′') +
            panel(105, 78, 41, 10, 'slate') +
            panel(105, 120, 41, 10, 'slate') +
            panel(162, 72, 66, 10, 'ochre') +
            panel(162, 126, 66, 10, 'ochre') +
            label(122, 50, 'YY′') +
            label(126, 166, '0 V', gray) +
            label(196, 42, 'XX′') +
            label(196, 166, 'U', brick) +
            label(53, 162, '10U', teal) +
            label(306, 214, '荧光屏') +
            label(156, 208, '示意展开两个偏转方向', gray)
          )
        if (i === 1)
          return (
            beamGun(62, 106) +
            charge(77, 106, -1, 8) +
            vec(89, 106, 148, 106, 'v₀', 114, 94, blue) +
            electrode(150, 73, 156, 0) +
            electrode(150, 127, 156, 0) +
            dash(150, 106, 306, 106, gray) +
            brace(150, 54, 306, 'l', gray, -11) +
            dim(321, 86, 321, 127, gray) +
            label(338, 111, 'd') +
            label(110, 30, '加速电压 10U', teal) +
            label(90, 157, '初速为零') +
            label(230, 166, '偏转电压 U', brick) +
            stripe('先算入射速度，再求过板时间', 213)
          )
        // XX′ viewed in its deflection plane. Only a schematic aspect ratio
        // is needed. The slope at the exit follows α, the offset follows x².
        const X = 30,
          Y = 119,
          L = 183,
          d = 45,
          t = L / (20 * d),
          a = Math.atan(t) / degree,
          y = Y - (L * t) / 2
        return (
          electrode(X, Y - d / 2 - 13, L, 1, true, 7) +
          electrode(X, Y + d / 2, L, -1, true, 7) +
          dash(X, Y, 331, Y, gray) +
          curve((v) => [X + L * v, Y - 0.5 * L * t * v * v], 0, 1, plum, 2.7) +
          l(X + L, y, 332, y - (332 - X - L) * t, plum, 2.7) +
          panel(331, 44, 10, 131, 'jade') +
          arrow(X + L, y, X + L + 94, y, blue, 1.9) +
          arrow(X + L + 94, y, X + L + 94, y - 94 * t, teal, 2.1) +
          arc(X + L, y, 52, -a, 0, brick) +
          label(273, 78, 'α', brick) +
          label(268, 116, 'v₀', blue) +
          label(285, 59, '偏转分速', teal) +
          label(130, 35, '沿 XX′ 偏转平面观察') +
          label(128, 177, '图以上板带正电为例', gray) +
          stripe('出板后沿切线运动', 213)
        )
      },
      [
        [
          '分开两段电压',
          tex`先用加速电压得 $mv_0^2/2=10eU$。$YY'$ 间不偏转。进入 $XX'$ 后，沿轴线分速仍为 $v_0$，过板用时 $t=l/v_0$。`,
        ],
        [
          '取速度分量的比',
          tex`垂直轴线的加速度为 $eU/(md)$，偏转分速为 $eUl/(mdv_0)$。由速度三角形，$\tan\alpha=eUl/(mdv_0^2)=l/(20d)$。离板后不再偏转。`,
        ],
      ],
      230
    )
  }

  {
    examFigure(
      'P2023-湖北-10',
      '正电微粒以四十五度射入极板间，给定最高点与各边的距离',
      (i) => {
        const x = 52,
          d = 73,
          y = 177,
          X = x + 2 * d,
          Y = y - d
        const pos = (s) => [x + s * d, y - d * (s - (s * s) / 4)]
        let art =
          electrode(x, y - d * 2 - 13, d * 3, i ? 1 : 0) +
          electrode(x, y, d * 3, i ? -1 : 0) +
          curve(pos, 0, 3, i ? teal : gray, 2.7) +
          point(X, Y) +
          dash(X, Y, X, y, gray) +
          dash(x, Y, x + 3 * d, Y, gray) +
          mark(X, Y, 'P', -4, -14)
        if (!i)
          return (
            art +
            dash(X, 31, X, Y, gray) +
            [0, 1]
              .map((j) => dim(33, y - j * d, 33, y - (j + 1) * d) + label(18, y - (j + 0.5) * d + 5, 'd'))
              .join('') +
            arrow(x, y, x + 48, y - 48, brick, 2.5) +
            arc(x, y, 38, -45, 0, gray) +
            label(109, 165, '45°') +
            brace(x, 205, X, '2L') +
            brace(X, 205, x + 3 * d, 'L') +
            label(132, 64, '加速后射入') +
            label(309, 95, '板间') +
            label(309, 120, '电压 U₂')
          )
        if (i === 1)
          return (
            art +
            arrow(x, y, x + 55, y - 55, brick, 2.7) +
            arrow(x, y - 2, x + 55, y - 2, blue, 2.7) +
            arrow(x + 55, y - 2, x + 55, y - 55, blue, 2.7) +
            right(x + 55, y - 2, 180, 9) +
            label(87, 160, '45°', brick) +
            vec(X, Y, X + 54, Y, 'vₓ', 232, 87, teal) +
            label(127, 63, '最高点竖直速度为零') +
            dim(294, Y, 294, y) +
            label(310, 146, 'd') +
            stripe('初动能平分，向上克服电场力做功', 226)
          )
        if (i === 2)
          return (
            art +
            arrow(x, y, x + 37, y - 37, blue, 2.6) +
            l(...pos(3), ...pos(3).map((v, k) => v + (k ? 31 : 62)), teal, 2.9) +
            vec(...pos(3), 329, pos(3)[1], 'vₓ', 301, 111, blue) +
            arrow(329, pos(3)[1], 329, pos(3)[1] + 29, brick, 2.6) +
            label(309, 175, 'vₓ/2', brick) +
            brace(x, 205, X, '2L') +
            brace(X, 205, x + 3 * d, 'L') +
            label(126, 62, '上升用时为下降两倍')
          )
        return (
          art +
          rep(5, (j) => point(...pos(0.5 * (j + 1)), plum)) +
          caption(144, 66, '初动能 qU₁', teal) +
          label(163, 151, '轨迹形状不变', plum) +
          label(309, 84, '改变') +
          fractionBar(311, 124, 33, 'q', 'm', plum) +
          stripe('消去时间后，质量与电荷量约去', 225)
        )
      },
      [
        [
          '最高点只消去竖直动能',
          tex`加速后的动能为 $qU_1$，以 $45^\circ$ 入射，竖直方向占一半。升高 $d$ 克服电场力做功 $qU_2/2$，故 $U_1=U_2$。`,
        ],
        [
          '由水平段比较时间',
          tex`上升段走 $2L$，竖直平均速度为 $v_x/2$，所以升高 $d=L$。下降段水平走 $L$，用时减半，出口竖直速度大小为 $v_x/2$。总偏角为 $45^\circ+\arctan(1/2)$，正切为 $3$。`,
        ],
        [
          '写成轨迹方程',
          tex`取入口为原点，向上为正。$v_x^2=qU_1/m$，加速度大小 $a=qU_2/(2md)$。代入 $y=x-ax^2/(2v_x^2)$，得到 $y=x-U_2x^2/(4dU_1)$，与比荷无关。`,
        ],
      ],
      240
    )

    examFigure(
      'P2024-浙江（1月）-11',
      '紫外线照射金属板 M，光电子射向带正电的金属网 N',
      (i) => {
        const x = 95,
          y = 147,
          d = 134
        let art =
          panel(83, 26, 12, 162, 'slate') +
          rep(2, (j) => dash(x + d + 4 * j, 26, x + d + 4 * j, 188, teal, 1.8, '4 3')) +
          label(86, 20, 'M') +
          label(232, 20, 'N') +
          mark(x, y, 'O', -24, 3) +
          arrow(x, y, 306, y, ink, 1.5) +
          label(319, 152, 'x') +
          dim(x, 177, x + d, 177, gray) +
          label(162, 199, 'd')
        if (!i)
          return (
            art +
            rep(3, (j) => arrow(155, 37 + j * 27, 98, 83 + j * 27, plum, 2.2)) +
            label(174, 29, '紫外线', plum) +
            trace('M84 168H35V227H293V167H231') +
            gauge(293, 192, 'A') +
            g(163, 227, dc(0, 0), 180) +
            label(196, 236, 'U') +
            label(34, 103, '负极', blue) +
            label(287, 49, '正极', brick)
          )
        const F = (t, a) => [x + 134 * t * t + 110 * cos(a) * t, y - 110 * sin(a) * t]
        if (i === 1) {
          const a = rad(46),
            end = bisect((t) => F(t, a)[0] - x - d, 0, 1)
          return (
            art +
            curve((t) => F(t, PI / 2), 0, 1, teal, 2.8) +
            curve((t) => F(t, a), 0, end, gray, 2.2, 40, '5 4') +
            arrow(x, y, x, y - 62, teal, 2.8) +
            arrow(x, y, x + 62 * cos(a), y - 62 * sin(a), gray, 2.1) +
            label(56, 66, '沿板', teal) +
            label(162, 134, '斜射', gray) +
            label(285, 53, '同一初速') +
            label(281, 83, '比较偏移') +
            label(261, 126, '斜射较小', gray) +
            label(182, 235, '沿板发射的飞行时间最长', teal)
          )
        }
        return (
          art +
          curve((t) => F(t, PI / 2), 0, 1, teal, 2.7) +
          vec(x, y, x, y - 64, 'vₘ', 65, 92, teal) +
          vec(x, y, 158, y, 'a', 139, 167, brick) +
          dash(x, y - 110, x + d, y - 110, teal) +
          dim(278, y - 110, 278, y, blue) +
          label(306, 97, 'y', blue) +
          charge(...F(0.5, PI / 2), -1, 8) +
          label(201, 235, '法向从静止加速，沿板匀速', teal)
        )
      },
      [
        [
          '同时放大两项',
          tex`沿板面偏移量等于沿板分速乘飞行时间。以最大速率 $v_{\rm m}$ 沿板面逸出时，沿板分速最大，法向初速为零，飞行时间也最长。`,
        ],
        [
          '法向定时，沿板定位',
          tex`法向由静止做匀加速运动，$d=eUt^2/(2md)$，故 $t=d\sqrt{2m/(eU)}$。沿板方向匀速，得到最大偏移量 $y_{\rm m}=v_{\rm m}d\sqrt{2m/(eU)}$。`,
        ],
      ],
      251
    )

    examFigure(
      'P2025-四川-13',
      '微粒从平行板中央静止释放，碰板后反向并带上与该板同号的电荷',
      (i) => {
        const top = 45,
          bottom = 177,
          Y = 111
        let art =
          electrode(42, top - 13, 245, 1, true, 9) +
          electrode(42, bottom, 245, -1, true, 9) +
          dim(24, top, 24, bottom, gray) +
          label(19, Y + 6, 'd')
        if (!i)
          return (
            art +
            trace('M287 38H328V184H287M328 184V198') +
            ground(328, 198) +
            g(328, Y, dc(0, 0), 90) +
            charge(165, Y, 1, 11) +
            label(145, 98, 'O') +
            rep(2, (j) => arrow(87 + j * 143, 57, 87 + j * 143, 166, light, 2.4)) +
            label(252, 112, 'E', teal) +
            stripe('板间电场恒定，忽略重力', 226, gray, 258, ice)
          )
        if (i === 1)
          return (
            art +
            dash(44, Y, 285, Y, gray) +
            charge(143, Y, 1, 11) +
            label(122, 96, 'O') +
            vec(143, 125, 143, 171, 'qE', 171, 150, brick) +
            dim(308, Y, 308, bottom, teal) +
            label(333, 150, 'd/2', teal) +
            label(222, 78, '初速度为零') +
            stripe('第一次下落，位移为板距的一半', 226)
          )
        return (
          art +
          dash(44, Y, 286, Y, gray) +
          [
            [83, Y, bottom, 1, 'd/2'],
            [164, bottom, top, -1, 'd'],
            [247, top, Y, 1, 'd/2'],
          ]
            .map(([x, y, v, q, s], j) => {
              const c = q > 0 ? brick : blue
              return (
                arrow(x, y, x, v, c, 2.7) +
                charge(x, (y + v) / 2, q, 8) +
                label(x + (j === 2 ? 25 : 23), (y + v) / 2 + 6, s, c)
              )
            })
            .join('') +
          label(79, 95, 'O') +
          label(250, 133, '回 O') +
          label(315, 97, '变号', blue) +
          label(315, 126, '反向', brick) +
          stripe('三段错开画，每段电场力都做正功', 226)
        )
      },
      [
        [
          '先算第一次碰板时间',
          tex`正电荷受力向下，第一次只走 $d/2$，由 $d/2=qEt^2/(2m)$，得 $t=\sqrt{md/(qE)}$。`,
        ],
        [
          '按三段路程累加功',
          tex`先下行 $d/2$，碰下板变负后上行 $d$，碰上板变正后下行 $d/2$。碰撞不损失动能，每段电场力都沿运动方向。$p^2/(2m)=2qEd$，得 $p=2\sqrt{mqEd}$。`,
        ],
      ],
      242
    )
  }

  {
    examFigure(
      'P2025-广东-15',
      '带电颗粒从左上角 A 释放，碰下方绝缘板 B 点后反弹并改变电荷',
      (i) => {
        const x = 45,
          y = 56,
          h = 117,
          d = 244,
          s = 52,
          b = x + s,
          bottom = y + h
        if (i === 2) {
          const X = 101,
            Y = 124,
            a = 44,
            t = 1.22
          return (
            arrow(X, Y, X + 57, Y, blue, 2.3) +
            arrow(X + 57, Y, X + 57, Y - 57 * t, blue, 2.3) +
            vec(X, Y, X + 57, Y - 57 * t, 'v', 143, 40, teal, 2.8) +
            vec(X, Y, X + a * t, Y + a, '合力', 175, 183, brick, 2.8) +
            right(X, Y, -Math.atan(t) / degree, 13, ink) +
            dash(X, Y, X - 38, Y, gray) +
            dash(X, Y, X, Y + 53, gray) +
            mark(X, Y, 'B', -16, -6) +
            label(153, 140, 'vₓ', blue) +
            label(178, 84, 'kvᵧ', blue) +
            label(262, 42, '竖直速度反向') +
            label(263, 72, '水平速度不变') +
            fractionBar(240, 129, 59, 'kvᵧ', 'vₓ', teal) +
            label(280, 134, '=') +
            fractionBar(319, 129, 53, 'QE', 'mg', brick) +
            stripe('反弹速度与合力垂直', 222)
          )
        }
        let art =
          verticalPlate(x - 13, y - 10, h + 20, 1) +
          verticalPlate(x + d, y - 10, h + 20, -1) +
          panel(x, y - 10, d, 10, 'slate') +
          panel(x, bottom, d, 10, 'slate') +
          l(x, y, b, bottom, i ? teal : gray, i ? 2.8 : 1.7, i ? 'none' : '5 4') +
          mark(x, y, 'A', 20, 12) +
          mark(b, bottom, 'B', 0, 26) +
          dim(324, y, 324, bottom, gray) +
          label(340, y + h / 2, 'h') +
          brace(x, 30, x + d, 'd', gray, -8)
        if (!i)
          return (
            art +
            ball(x + 24, y + (h * 24) / s, 8, 'ochre') +
            brace(x, 186, b, 'l', gray) +
            arrow(126, 110, 245, 110, light, 2.5) +
            label(187, 98, '水平电场', teal) +
            label(213, 148, '金属板间电压 U')
          )
        if (i === 1)
          return (
            art +
            arrow(x + 7, y + 4, b, y + 4, brick, 2.3) +
            arrow(b, y + 4, b, bottom - 3, blue, 2.3) +
            label(117, 126, 'h', blue) +
            label(81, 80, 'l', brick) +
            label(210, 91, '初速度为零') +
            label(212, 130, '两方向用时相同') +
            stripe('位移比等于加速度比', 224)
          )
        // Illustrate two allowed k values on the same apparatus, never
        // extending a particle's physical trajectory through a solid wall.
        for (const [k, c] of [
          [0.33, teal],
          [0.6, brick],
        ]) {
          const X = (t) => b + 4 * k * s * t + ((4 * k ** 3 * h * h) / s) * t * t
          const F = (t) => [X(t), bottom - 4 * k * k * h * t * (1 - t)]
          const end = X(1) > x + d ? bisect((t) => X(t) - x - d, 0, 1) : 1
          art += curve(F, 0, end, c, 2.7) + point(...F(end), c)
        }
        return (
          art +
          label(186, 86, '上升不到顶板') +
          label(238, 119, '先碰右板', brick) +
          label(185, 199, '先碰下板', teal) +
          stripe('两种 k 示意，分别取先碰到的边界', 226)
        )
      },
      [
        [
          '分解第一次位移',
          tex`令 $E=U/d$。初速度为零，水平和竖直位移分别为 $qEt^2/(2m)$ 和 $gt^2/2$。两式相除，$l/h=qE/(mg)$，所以 $q=mgdl/(Uh)$。`,
        ],
        [
          '用相互垂直的方向',
          tex`碰前分速大小之比 $v_y/v_x=h/l$。反弹后速度的斜率为 $kv_y/v_x$。合力垂直于速度，故 $QE/(mg)=kh/l$，得到 $Q=kmgdh/(Ul)$。`,
        ],
        [
          '算第二次先碰哪一块板',
          tex`反弹最高只升 $k^2h<h$。若回到下板，用时 $2k\sqrt{2h/g}$，水平加速度 $kgh/l$，水平走 $x_0=4kl+4k^3h^2/l$。实际取 $x=\min(x_0,d-l)$，总电场功为 $U(ql+Qx)/d$。`,
        ],
      ],
      242
    )

    examFigure(
      'P2025-江西-15',
      '条纹相机中的光电阴极、加速区、偏转板和荧光屏',
      (i) => {
        if (!i)
          return (
            panel(95, 61, 12, 92, 'iris') +
            panel(137, 61, 9, 38, 'slate') +
            panel(137, 115, 9, 38, 'slate') +
            panel(325, 24, 15, 176, 'jade') +
            electrode(186, 71, 48, 1, true, 2) +
            electrode(186, 130, 48, -1, true, 2) +
            dash(107, 107, 326, 107, gray) +
            ellipse(54, 107, 8, 34, ice, blue) +
            p('M10 107H44M44 107L54 81L95 107L54 133Z', plum, 1.8) +
            label(46, 49, '激光脉冲') +
            label(104, 180, '光电阴极') +
            label(139, 51, '阳极') +
            label(211, 52, '偏转板') +
            label(271, 180, '荧光屏') +
            label(311, 122, 'O') +
            arrow(316, 107, 316, 30, ink, 1.6) +
            label(303, 32, 'y') +
            charge(120, 107, -1, 7) +
            [107, 142, 186, 234, 324]
              .map((x, j, a) => (j ? brace(a[j - 1], 196, x, ['', 'd₁', 'L₁', 'L₂', 'L₃'][j]) : ''))
              .join('') +
            dim(250, 84, 250, 130, gray) +
            label(268, 106, 'd₂')
          )
        if (i === 1) {
          const threshold = (6.63e-34 * 3e8) / (900e-9 * 1.6e-19)
          const x = (e) => 91 + 35 * e
          return (
            caption(181, 24, '900 nm 光子的能量约 1.38 eV') +
            [1.1, 4.5, 6.2]
              .map((u, j) => {
                const y = 59 + j * 44
                return (
                  t(53, y + 7, ['多碱', 'Au', 'CsI'][j]) +
                  panel(91, y - 10, x(u) - 91, 22, j ? 'slate' : 'jade') +
                  label(x(u) + 21, y + 6, String(u), j ? gray : teal)
                )
              })
              .join('') +
            dash(x(threshold), 38, x(threshold), 169, brick, 2.2) +
            label(236, 188, '各材料的逸出功 / eV', gray) +
            stripe('最长波长也能打出电子才合格', 224)
          )
        }
        if (i === 2) {
          const X = 41,
            Y = 132,
            L = 116,
            h = 21,
            end = 311
          return (
            electrode(X, 67, L, 1, true, 5) +
            electrode(X, 184, L, -1, true, 5) +
            dash(X, Y, end, Y, gray) +
            curve((t) => [X + t * L, Y - h * t * t], 0, 1, plum, 2.6) +
            dash(X + L / 2, Y, X + L, Y - h, plum) +
            mark(X + L / 2, Y, '中点', 0, 21, plum) +
            l(X + L, Y - h, end, Y - h - ((end - X - L) * 2 * h) / L, plum, 2.6) +
            panel(end, 25, 13, 155, 'jade') +
            label(300, Y + 18, 'O') +
            dim(183, Y - h, 183, Y, teal) +
            label(199, Y - 4, 'y₁', teal) +
            dash(X + L, Y - h, end, Y - h, teal) +
            dim(334, Y - h - ((end - X - L) * 2 * h) / L, 334, Y - h, brick) +
            label(345, 86, 'y₂', brick) +
            brace(X, 40, X + L, 'L₂', gray, -9) +
            brace(X + L, 40, end, 'L₃', gray, -9) +
            label(223, 169, '偏转电压恒定') +
            stripe('板内偏移 y₁ 加板外偏移 y₂', 225)
          )
        }
        if (i === 3) {
          const Y = (x) => 153 - 0.364 * x,
            A = 124,
            B = 270
          return (
            edgePath(
              [
                [A, 179],
                [A, Y(A)],
                [B, Y(B)],
                [B, 179],
              ],
              'none',
              0,
              fog
            ) +
            axis(40, 179, 322, 18, 't', 'U') +
            label(22, 145, 'U₀') +
            l(40, Y(40), 312, Y(312), teal, 2.7) +
            dash(A, Y(A), A, 179, gray) +
            dash(B, Y(B), B, 179, gray) +
            dash(A, Y(197), B, Y(197), brick, 2.1) +
            mark(197, Y(197), '平均电压', 0, -19, brick) +
            brace(A, 151, B, 'τ', teal) +
            label(A, 199, 'T') +
            label(B, 199, 'T + τ') +
            stripe('最后一颗电子在板内经历的电压', 228)
          )
        }
        const X = 104,
          Y = 164
        return (
          electrode(51, 129, 53, 1, true, 2) +
          electrode(51, 185, 53, -1, true, 2) +
          point(X, Y) +
          dash(X, Y, 301, Y, gray) +
          panel(302, 27, 14, 169, 'jade') +
          p('M104 164L301 111', blue, 2.6) +
          p('M104 164L301 47', brick, 2.6) +
          label(259, 43, '末电子', brick) +
          label(254, 149, '首电子', blue) +
          dim(328, 47, 328, 111, plum) +
          label(343, 82, 'Δy', plum) +
          label(121, 27, '略去板内偏移差') +
          brace(104, 188, 301, 'L₃') +
          stripe('出板速度差 × 相同的漂移时间', 232)
        )
      },
      [
        [
          '选能覆盖整个波段的阴极',
          tex`由 $E_\gamma=hc/\lambda$，最长波长 $900\,\mathrm{nm}$ 对应光子能量最低，约 $1.38\,\mathrm{eV}$。只有多碱阴极的逸出功 $1.1\,\mathrm{eV}$ 足够低。`,
        ],
        [
          '先求恒定偏转的落点',
          tex`轴向速度 $v=\sqrt{2eU_1/m}$，过板时间 $\tau=L_2/v$。令 $a=eU/(md_2)$，得 $y=a\tau^2/2+a\tau L_3/v=UL_2(L_2+2L_3)/(4U_1d_2)$，在 $O$ 上方。`,
        ],
        [
          '末电子用哪一段电压',
          tex`加速段平均速度为 $v/2$，末电子入板时刻 $T=\Delta t+(2d_1+L_1)/v$。电压线性增加，平均值等于中点值。因此 $v_{y,\text{末}}=e\tau[U_0+k(T+\tau/2)]/(md_2)$。`,
        ],
        [
          '用两次出板速度的差',
          tex`首末电子过板时长相等，对应时刻的偏转电压相差 $k\Delta t$，故 $\Delta v_y=ek\tau\Delta t/(md_2)$。当 $L_2\ll L_3$ 时，$\Delta y\approx\Delta v_y L_3/v=kL_2L_3\Delta t/(2U_1d_2)$。`,
        ],
      ],
      246
    )
  }

  {
    examFigure(
      'P2025-河南-13',
      'A、B 两类带异号电荷的液滴由喷嘴下落，通过电极板后进入收集管',
      (i) => {
        const tube = (x, y) =>
          panel(x - 13, y, 26, 29, 'slate') + r(x - 8, y, 16, 22, ice) + r(x - 7, y + 14, 14, 8, mint)
        if (!i)
          return (
            panel(153, 13, 54, 21, 'slate') +
            panel(174, 32, 12, 14, 'slate') +
            ball(180, 55, 5, 'jade') +
            l(91, 67, 274, 67, rust, 2.4) +
            label(57, 72, '激光') +
            copperLoop(180, 83, 25, 7) +
            label(246, 88, '充电环') +
            verticalPlate(114, 99, 51, 1) +
            verticalPlate(233, 99, 51, -1) +
            vec(138, 125, 221, 125, 'E', 199, 114, teal) +
            dim(279, 99, 279, 150, gray) +
            label(296, 129, 'l') +
            dim(279, 150, 279, 195, gray) +
            label(296, 178, 'h') +
            [
              [119, 'B'],
              [180, ''],
              [241, 'A'],
            ]
              .map(([x, s]) => tube(x, 195) + (s ? label(x, 242, s) : ''))
              .join('') +
            label(66, 170, '收集管', gray)
          )
        if (i === 1) {
          const X = 108,
            Y = 38,
            L = 151
          return (
            verticalPlate(64, Y, L, 1) +
            verticalPlate(190, Y, L, -1) +
            dash(X, Y, X, Y + L, gray) +
            curve((t) => [X + (L / 4) * t * t, Y + L * t], 0, 1, teal, 2.8) +
            charge(X, Y, 1, 9) +
            vec(117, 44, 117, 82, 'v', 132, 78, blue) +
            arrow(120, 97, 172, 97, brick, 2.4) +
            label(155, 83, 'a', brick) +
            dim(39, 38, 39, 189, gray) +
            label(25, 117, 'l') +
            dim(X, 196, X + L / 4, 196, teal) +
            label(132, 219, '5 mm', teal) +
            caption(275, 48, '先看 A 液滴') +
            caption(279, 90, '竖直匀速') +
            caption(281, 133, '横向匀加速') +
            label(277, 181, '板内用时') +
            label(280, 206, '0.010 s', teal)
          )
        }
        const X = 176,
          Y = 22,
          k = 1.35
        return (
          verticalPlate(139, Y, 27, 1) +
          verticalPlate(199, Y, 27, -1) +
          dash(X, Y, X, Y + 120 * k, gray) +
          [-1, 1]
            .map((s) => {
              const u = X + s * 5 * k,
                w = X + s * 55 * k
              return (
                curve((t) => [X + s * 5 * k * t * t, Y + 20 * k * t], 0, 1, s > 0 ? brick : blue, 2.7) +
                l(u, Y + 20 * k, w, Y + 120 * k, s > 0 ? brick : blue, 2.7) +
                charge(X + s * 35 * k, Y + 80 * k, s, 8) +
                tube(w, Y + 120 * k) +
                label(w + s * 27, Y + 120 * k + 19, s > 0 ? 'A' : 'B', s > 0 ? brick : blue)
              )
            })
            .join('') +
          label(63, 55, '离板后') +
          label(63, 80, '沿直线') +
          dim(303, 49, 303, 184, gray) +
          label(325, 119, 'h', gray) +
          dim(X - 55 * k, 224, X + 55 * k, 224, teal) +
          label(X, 245, '110 mm', teal)
        )
      },
      [
        [
          '先求板内的偏转',
          tex`$A$ 带正电，横向加速度 $a=qE/m=100\,\mathrm{m/s^2}$。由 $t_1=l/v=0.010\,\mathrm s$，得板内偏移 $at_1^2/2=0.005\,\mathrm m$。`,
        ],
        [
          '加漂移距离，再对称翻倍',
          tex`出板时横向分速 $at_1=1\,\mathrm{m/s}$。再飞 $h/v=0.050\,\mathrm s$，横向增加 $0.050\,\mathrm m$。两液滴偏向相反，管间距为 $2(0.005+0.050)=0.11\,\mathrm m$。`,
        ],
      ],
      255
    )

    examFigure(
      'P2025-甘肃-7',
      '正离子经加速和偏转后飞向竖直样品，最大偏转时恰好擦边',
      (i) => {
        const X = 66,
          Y = 118,
          L = 126,
          h = 33,
          B = X + L,
          T = 294,
          H = i ? h * (1 + (2 * (T - B)) / L) : 83
        let art =
          electrode(X, Y - h - 13, L, 0) +
          electrode(X, Y + h, L, 0) +
          panel(T, Y - H, 13, H * 2, 'sand') +
          dash(15, Y, T, Y, gray) +
          mark(X, Y, 'O', -10, 24) +
          mark(T, Y, 'O′', 26, 4) +
          dim(336, Y - H, 336, Y + H, gray) +
          label(345, Y + 4, 'a')
        if (!i)
          return (
            art +
            beamGun(49, Y) +
            charge(59, Y, 1, 6) +
            label(129, 60, '偏转长度 l') +
            label(139, 189, '板距 d') +
            brace(B, 175, T, 'L') +
            label(257, 23, '样品') +
            label(168, 22, '偏转电压 ±Um', gray) +
            stripe('单个离子过板时电压近似恒定', 237, gray, 276, ice)
          )
        const A = X + L / 2
        art +=
          curve((t) => [X + L * t, Y - h * t * t], 0, 1, plum, 2.8) +
          l(B, Y - h, T, Y - H, plum, 2.8) +
          dash(A, Y, B, Y - h, brick, 2.2) +
          mark(A, Y, '中点', 0, 21, brick) +
          point(B, Y - h, plum) +
          point(T, Y - H, plum)
        if (i === 1)
          return (
            art +
            dim(B + 15, Y - h, B + 15, Y, teal) +
            label(231, 108, 'd/2', teal) +
            label(194, 36, '反向延长出射切线', brick) +
            brace(X, 186, A, 'l/2') +
            brace(A, 186, B, 'l/2') +
            stripe('板内平均偏转分速是末分速的一半', 235)
          )
        return (
          art +
          dim(B, Y - h, B, Y, teal) +
          label(212, 104, 'd/2', teal) +
          dim(T - 4, Y - H, T - 4, Y, brick) +
          label(260, 78, 'a/2', brick) +
          brace(A, 186, B, 'l/2') +
          brace(B, 186, T, 'L') +
          label(111, 46, '取上半段比较') +
          stripe('两段竖直高度与水平距离成正比', 237)
        )
      },
      [
        [
          '离板切线退回到哪里',
          tex`取向上偏转到板边的情形。若过板用时 $t$，出板偏转分速为 $v_y$，则 $d/2=v_y t/2$。以末速度退行 $t/2$ 恰好回到轴线，横向退了 $l/2$。`,
        ],
        [
          '对齐两个直角三角形',
          tex`从偏转板中点算起，离子擦边处与样品上缘共线。由相似关系 $d/a=(l/2)/(l/2+L)$，解得 $L=(a-d)l/(2d)$。向下偏转时结论相同。`,
        ],
      ],
      252
    )
  }

  {
    examFigure(
      'P2025-重庆-5',
      'a 从 Q、b 从 O 同时射入匀强电场，轨迹相交于 K',
      (i) => {
        const X = 51,
          Y = 46,
          w = 250,
          h = 123
        const A = (t) => [X + w * t, Y + h * t * t],
          B = (t) => [X + w * t * 0.5, Y + h * (1 - t * t)]
        const ka = 1 / sqrt(5),
          kb = 2 * ka,
          K = A(ka)
        if (i === 2) {
          const x = (t) => 44 + t * 247,
            y = (t) => 181 - 139 * t
          return (
            axis(44, 181, 316, 19, 't', 'x') +
            label(29, 199, 'O') +
            l(44, 181, x(1), y(1), teal, 2.7) +
            l(44, 181, x(1), y(0.5), blue, 2.7) +
            label(305, 42, 'a', teal) +
            label(306, 118, 'b', blue) +
            dash(44, y(ka), 302, y(ka), brick) +
            label(24, y(ka) + 4, 'xK', brick) +
            [ka, kb]
              .map(
                (t, j) =>
                  dash(x(t), y(ka), x(t), 181, gray) +
                  point(x(t), y(ka), j ? blue : teal) +
                  label(x(t), 202, j ? '2tₐ' : 'tₐ', j ? blue : teal)
              )
              .join('') +
            stripe('同一水平距离，速度大的先经过 K', 230)
          )
        }
        let art =
          p(`M${X} ${Y}h${w}v${h}h${-w}Z`, gray, 1.6, 'none', '5 4') +
          curve(A, 0, 1, teal, 2.6) +
          curve(B, 0, 1, blue, 2.6) +
          mark(...A(0), 'Q', -15, 2) +
          mark(...B(0), 'O', -15, 9) +
          mark(...A(1), 'M', 15, 9) +
          mark(...B(1), 'N', 13, 21) +
          mark(X + w, Y, 'P', 12, -6) +
          mark(...K, 'K', 14, 18)
        if (!i)
          return (
            art +
            label(252, 93, 'a', teal) +
            label(109, 139, 'b', blue) +
            dim(X, 22, X + w / 2, 22, blue) +
            dim(X + w / 2, 22, X + w, 22, blue) +
            label(178, 203, 'N 是 QP 中点，同时到达 M、N')
          )
        return (
          art +
          dash(K[0], K[1], K[0], 188, brick) +
          vec(X, 29, X + w / 2, 29, 'b', 108, 19, blue) +
          vec(X, 195, X + w, 195, 'a', 219, 185, teal) +
          stripe('a 的水平位移和水平速度都是 b 的两倍', 231, teal, 328, fog)
        )
      },
      [
        [
          '先利用同时到达终点',
          tex`电场沿 $OQ$，两粒子的水平方向都不受力。总运动时间相同，$a$ 横穿整个矩形，$b$ 只走一半，故 $v_a:v_b=2:1$。`,
        ],
        [
          '把 K 换成同一横坐标',
          tex`横轴改用时间，纵轴表示距左边界的水平距离。在 $x_K$ 处画水平线。$a$ 初速度较大，先经过 $K$，到达时间之比 $t_a:t_b=v_b:v_a=1:2$。`,
        ],
      ],
      246
    )

    examFigure(
      'P2026-上海-2',
      '极紫外光刻中的带电锡滴、竖直偏转板及激光照射点',
      (i) => {
        if (i === 1) {
          const fringes = (y, w) =>
            panel(27, y - 24, 187, 48, 'slate') +
            r(32, y - 19, 177, 38, '#183541') +
            rep(2 * Math.floor(83 / w) + 1, (j) => {
              const x = 120 + (j - Math.floor(83 / w)) * w
              return (
                r(x - w * 0.28, y - 19, w * 0.56, 38, '#6f302f') +
                r(x - w * 0.18, y - 19, w * 0.36, 38, '#c95737') +
                r(x - w * 0.08, y - 19, w * 0.16, 38, '#ffc875')
              )
            }) +
            dim(120, y - 31, 120 + w, y - 31, brick)
          return (
            fringes(60, 39) +
            fringes(149, 23) +
            label(279, 64, '原条纹间距') +
            label(281, 136, '缩短波长') +
            label(285, 164, '或减小屏距') +
            stripe('双缝间距保持不变', 223)
          )
        }
        if (i === 4)
          return (
            l(29, 50, 135, 50, plum, 3) +
            l(29, 165, 135, 165, teal, 3) +
            label(85, 36, '锡离子高能级', plum) +
            label(85, 191, '低能级', teal) +
            arrow(60, 51, 60, 164, ink, 2.5) +
            label(39, 111, 'ΔE') +
            curve((s) => [67 + 84 * s, 104 + 9 * sin(2 * PI * 4 * s)], 0, 1, plum, 2.4, 72) +
            label(113, 86, '光子', plum) +
            split(174, 18, 178) +
            label(262, 36, '氦原子束') +
            rep(6, (j) => ball(203 + 23 * j, 77, 6, 'slate')) +
            arrow(204, 101, 331, 101, teal, 2.5) +
            fractionBar(231, 151, 62, 'h', 'mv', teal) +
            label(298, 155, '< λ') +
            stripe('更短的物质波波长要求更大的速度', 223)
          )
        const X = 192,
          Y = 39,
          H = 156,
          u = 72,
          v = 127,
          left = 134,
          d = 122
        const t1 = sqrt((u - Y) / H),
          t2 = sqrt((v - Y) / H),
          q = 1.6
        const F = (t, k) => [X - k * H * (Math.max(0, t - t1) ** 2 - Math.max(0, t - t2) ** 2), Y + H * t * t]
        const b = F(1, q)
        let art =
          panel(X - 20, 10, 40, 17, 'slate') +
          mark(X, Y, 'a', 17, 2) +
          verticalPlate(left - 13, u, v - u, i ? 1 : 0) +
          (i === 3
            ? p('M256 72h13v55h-13Z', gray, 1.6, 'none', '4 4')
            : verticalPlate(left + d, u, v - u, i ? -1 : 0)) +
          beamGun(83, 195, 'clay') +
          arrow(85, 195, b[0] - 4, 195, rust, 2.7) +
          label(69, 165, '激光') +
          mark(...b, 'b', -8, 19)
        if (!i)
          return (
            art +
            trace('M121 96H24V231H332V96H269') +
            dc(238, 231) +
            res(24, 142, 'R', 42, ink, true) +
            curve((t) => F(t, q), 0, 1, gray, 1.8, 70, '4 4') +
            ball(X, 60, 5, 'slate') +
            label(281, 174, '锡液滴') +
            label(282, 202, '由静止下落')
          )
        const a = F(0.66, q)
        if (i === 2)
          return (
            art +
            curve((t) => F(t, q), 0, 1, blue, 2.6) +
            arrow(149, 82, 238, 82, teal, 2.2) +
            label(228, 68, 'E', teal) +
            vec(...a, a[0] - 44, a[1], 'F', 109, 109, brick) +
            charge(...a, -1, 7) +
            label(59, 52, '左高右低') +
            label(60, 79, '电势', teal) +
            label(269, 170, '电势升高') +
            label(269, 199, '电势能降低', blue)
          )
        return (
          art +
          curve((t) => F(t, 1), 0, 1, gray, 2.2, 96, '4 4') +
          curve((t) => F(t, q), 0, 1, teal, 2.6) +
          verticalPlate(left + d / q, u, v - u, -1) +
          arrow(left + d + 4, 55, left + d / q + 9, 55, brick, 2.5) +
          label(52, 60, '减小板距') +
          label(52, 90, '场强变大') +
          point(...F(1, 1), gray) +
          label(246, 176, '原落点在右侧', gray) +
          label(240, 203, '加强向左偏转', teal)
        )
      },
      [
        [
          '比较双缝条纹间距',
          tex`双缝间距记 $d_\text{缝}$，到涂层的距离为 $L$。由 $\Delta x=\lambda L/d_\text{缝}$，可减小波长或减小双缝到涂层的距离。`,
        ],
        [
          '用偏转方向判断电性',
          tex`稳态时电阻上没有压降，板间场强为 $U/d$，从左向右。锡滴向左偏，带负电。它沿途电势升高，电场力做正功，电势能降低。`,
        ],
        [
          '增大向左的偏移',
          tex`右极板向左移，板距减小，电场增强。还可将两极板整体上移，液滴进入时下落速度较小，受力和出板后横向漂移的时间都增加。`,
        ],
        [
          '分别用光子和物质波关系',
          tex`锡离子跃迁的能量差为 $hc/\lambda$。对氦原子，物质波波长 $h/(mv)$ 须小于 $\lambda$，所以 $v>h/(m\lambda)$，临界速率为 $h/(m\lambda)$。`,
        ],
      ],
      254
    )
  }

  {
    examFigure(
      'P2026-云南-7',
      '带正电小球依次经过 O、M、N，相邻两次记录间隔为一秒',
      (i) => {
        const X = 69,
          Y = 169,
          d = 119
        if (i === 2) {
          const x = 67,
            y = 95,
            k = 16
          return (
            arrow(x, y, x, y + k * 6, blue, 2.4) +
            arrow(x, y + k * 6, x + 3 * k, y + k * 6, blue, 2.4) +
            vec(x, y, x + 3 * k, y + k * 6, '总加速度', 154, 203, blue) +
            vec(x, y, x + 3 * k, y - k * 4, '电场贡献', 155, 32, teal) +
            arrow(x + 3 * k, y - k * 4, x + 3 * k, y + k * 6, brick, 2.7) +
            label(133, 116, 'g', brick) +
            dash(x, y, x + 3 * k, y, gray) +
            label(49, 151, '−6', blue) +
            label(91, 83, '3', teal) +
            label(131, 66, '4', teal) +
            caption(268, 50, '电场贡献') +
            caption(266, 85, '(3，4) m/s²', teal) +
            label(270, 126, '场强指向右上') +
            label(267, 161, '向右电势降低', teal) +
            label(267, 197, 'φO > φN', brick)
          )
        }
        let art = mark(X, Y, 'O', -16, 8) + mark(X, Y - d, 'M', 0, -18) + mark(X + d, Y, 'N', 14, 8)
        if (!i)
          return (
            art +
            dash(X, Y - d, X, Y, gray) +
            dash(X, Y, X + d, Y, gray) +
            dim(33, Y - d, 33, Y) +
            label(31, 116, '3 m') +
            brace(X, 191, X + d, '3 m') +
            caption(239, 53, '每隔 1 s 记一次') +
            label(254, 99, 'O → M → N', blue) +
            label(254, 133, '匀强电场未知', teal)
          )
        const P = (t) => [X + d * (t * t - t) * 0.5, Y - d * t * (2 - t)]
        return (
          art +
          curve(P, 0, 2, plum, 2.8, 84) +
          arrow(X, Y, X, Y - d, teal, 2.1) +
          arrow(X, Y - d, X + d, Y, blue, 2.1) +
          label(240, 30, '两段位移 / m') +
          label(235, 65, '(0，3)', teal) +
          label(248, 99, '(3，−3)', blue) +
          label(244, 139, '后减前') +
          stripe('总加速度分量为 (3，−6) m/s²', 214)
        )
      },
      [
        [
          '等时间位移作差',
          tex`取向右、向上为正。两段位移依次为 $(0,3)$ 和 $(3,-3)$，单位为米。由 $\Delta\vec s_2-\Delta\vec s_1=\vec a(\Delta t)^2$，得 $\vec a=(3,-6)\,\mathrm{m/s^2}$。`,
        ],
        [
          '减掉重力加速度',
          tex`$\vec a-\vec g=(3,4)\,\mathrm{m/s^2}$。电场贡献加速度的大小为 $5\,\mathrm{m/s^2}$，乘 $m/q$ 得 $E=5.0\times10^5\,\mathrm{V/m}$。场强有向右分量，$O$ 比 $N$ 电势高。`,
        ],
      ],
      230
    )

    examFigure(
      'P2026-河南-14',
      '正离子从 O 加速，沿 AB 匀速，再进入倾斜的反射电场',
      (i) => {
        const X = 202,
          Y = 132,
          d = 69,
          a = rad(27)
        // u measures depth along the inward normal, w runs parallel to the
        // plates. A common U₁/U₂ is used to display one allowed reflection.
        const at = (u, w) => [X + u * cos(a) + w * sin(a), Y + u * sin(a) - w * cos(a)]
        const H = 0.73 * d * cos(a) ** 2,
          S = 4 * 0.73 * d * sin(a) * cos(a)
        const P = (t) => at(4 * H * t * (1 - t), S * t)
        if (i === 2)
          return (
            edgePath([at(0, -38), at(d, -38), at(d, 116), at(0, 116)], gray, 1.5, ice) +
            rep(4, (j) => arrow(...at(d - 5, -21 + 43 * j), ...at(6, -21 + 43 * j), light, 2.1)) +
            curve(P, 0, 1, plum, 2.8) +
            arrow(X - 43, Y, X, Y, plum, 2.2) +
            mark(X, Y, 'B', -9, 20) +
            mark(...P(1), '出射点', -35, -9, teal) +
            dim(...at(-19, 0), ...at(-19, S), teal) +
            label(173, 88, 'Δs', teal) +
            label(86, 44, '切向匀速') +
            label(82, 85, '法向往返') +
            label(82, 177, '消去比荷', teal) +
            stripe('切向位移由电压比、角度与板距决定', 228, teal, 322, fog)
          )
        if (i === 3) {
          const c = ['azure', 'jade', 'ochre']
          return (
            rep(
              3,
              (j) =>
                panel(50 + j * 99, 27, 16, 16, c[j]) + label(95 + j * 99, 41, ['加速', '匀速', '反射'][j])
            ) +
            [2, 3]
              .map(
                (n, j) =>
                  label(29, 93 + j * 55, 'τ' + (j ? '₂' : '₁')) +
                  [18, 28, 42]
                    .map((w, k) => panel(53 + [0, 18, 46][k] * n, 70 + j * 55, w * n, 31, c[k]))
                    .join('')
              )
              .join('') +
            label(186, 188, '各段时间都与 √α 成反比', teal) +
            stripe('总时间比 2∶3，比荷比 9∶4', 229)
          )
        }
        if (i === 1)
          return (
            edgePath([at(0, -38), at(d, -38), at(d, 116), at(0, 116)], gray, 1.5, ice) +
            arrow(...at(60, 83), ...at(0, 83), teal, 2.6) +
            label(247, 40, 'E', teal) +
            arrow(X, Y, X + 98, Y, ink, 2.8) +
            arrow(X, Y, ...at(98 * cos(a), 0), brick, 2.8) +
            arrow(X, Y, ...at(0, 98 * sin(a)), blue, 2.8) +
            dash(...at(98 * cos(a), 0), X + 98, Y, gray) +
            dash(...at(0, 98 * sin(a)), X + 98, Y, gray) +
            arc(X, Y, 29, 0, 27, gray) +
            label(249, 149, 'θ', brick) +
            label(246, 187, '法向', brick) +
            label(186, 88, '切向', blue) +
            label(317, 138, 'v') +
            caption(80, 39, '加速区出射') +
            caption(80, 78, 'v² = 2αU₁', teal) +
            caption(81, 126, '只沿法向') +
            caption(83, 160, '减速并返回', brick) +
            stripe('取法向分速的大小来计时', 226)
          )
        return (
          edgePath([at(0, -38), at(d, -38), at(d, 116), at(0, 116)], gray, 1.5, ice) +
          rep(4, (j) => arrow(...at(d - 4, -21 + 42 * j), ...at(4, -21 + 42 * j), teal, 1.9)) +
          dim(...at(0, -54), ...at(d, -54), gray) +
          label(193, 213, 'd₂') +
          rep(2, (j) => panel(35 + j * 55, 83, 10, 39, 'slate') + panel(35 + j * 55, 142, 10, 39, 'slate')) +
          arrow(40, Y, X, Y, ink) +
          charge(40, Y, 1, 8) +
          label(21, Y + 6, 'O') +
          label(115, 155, 'A') +
          label(184, 146, 'B') +
          brace(40, 197, 95, 'd₁') +
          brace(95, 95, X, 's₀', gray, -12) +
          label(64, 61, '加速 U₁') +
          label(153, 181, '无场') +
          label(278, 26, '反射 U₂')
        )
      },
      [
        [
          '转到极板的法线方向',
          tex`图中取场强所在直线与 $AB$ 的锐角。比荷记作 $\alpha$。由能量关系，入射速率 $v=\sqrt{2\alpha U_1}$。法向分速大小为 $v|\cos\theta|$，法向加速度大小 $a=\alpha U_2/d_2$。因 $U_2>U_1$，粒子会在板间折返。`,
        ],
        [
          '乘上往返时间',
          tex`反射时间 $t_3=2v|\cos\theta|/a$，沿板分速 $v\sin\theta$ 不变，故 $\Delta s=4U_1d_2\sin\theta|\cos\theta|/U_2$。比荷已经约去，出口位置相同。`,
        ],
        [
          '比较每段时间的依赖关系',
          tex`加速时间 $2d_1/v$，漂移时间 $s_0/v$，反射时间 $t_3$，都与 $1/\sqrt{\alpha}$ 成正比。故 $\alpha_1/\alpha_2=(\tau_2/\tau_1)^2=9/4$。色条仅示意各段的时间比例。`,
        ],
      ],
      245
    )
  }

  {
    examFigure(
      'P2026-浙江（6月）-13',
      '碰撞后的电子以四十五度射入匀强电场，在下极板留下亮斑',
      (i) => {
        const X = 56,
          Y = 155,
          k = 19
        const path = (L, t) => [X + k * L * t, Y - k * L * t * (1 - t)]
        if (i === 2) {
          const x = (u) => 68 + 19.4 * u
          const spots = [0, 10.2, 12.09, 12.75]
          return (
            caption(180, 24, '剩余动能越大，斑点距 O 越远') +
            panel(45, 88, 280, 17, 'slate') +
            spots.map((v, j) => dot(x(12.8 - v), 87, j === 0 ? 6 : 4, j === 0 ? honey : plum)).join('') +
            label(49, 80, 'O') +
            label(320, 70, '弹性', brick) +
            brace(x(2.6), 117, x(12.8), '10.2 cm', teal) +
            dash(x(2.6), 90, x(2.6), 117, teal) +
            dash(x(12.8), 90, x(12.8), 117, teal) +
            label(179, 47, '最少激发损失 10.2 eV', plum) +
            label(100, 169, '可激发到') +
            label(244, 169, 'n = 2、3、4', teal) +
            stripe('最远两斑之间的间距最大', 210)
          )
        }
        let art =
          electrode(28, Y - 4 * k - 13, 304, -1, true, 10) +
          electrode(28, Y, 304, 1, true, 10) +
          mark(X, Y, 'O', -19, 32) +
          arrow(X, Y, X + 49, Y - 49, blue, 2.3) +
          arc(X, Y, 29, -45, 0, blue) +
          label(98, 145, '45°', blue)
        if (!i)
          return (
            art +
            dim(17, Y - 4 * k, 17, Y, gray) +
            label(19, 116, 'd') +
            brace(X, 175, X + 12.8 * k, '最远 12.8 cm') +
            dot(X + 12.8 * k, Y, 5, honey) +
            label(188, 25, '基态氢原子，电子加速电压 U₀') +
            label(189, 51, '偏转电压 8 V，板距 4 cm') +
            label(227, 124, '下板观察亮斑', teal)
          )
        return (
          art +
          curve((t) => path(12.8, t), 0, 1, teal, 2.9) +
          point(...path(12.8, 1), brick) +
          dash(...path(12.8, 0.5), 177.6, Y, gray) +
          dim(192, 94.2, 192, Y, teal) +
          label(214, 128, 'L/4', teal) +
          label(179, 29, '最远斑来自未损失能量的电子') +
          brace(X, 182, X + 12.8 * k, '射程 L = 12.8 cm') +
          label(179, 51, '射程与剩余动能成正比', teal)
        )
      },
      [
        [
          '由最远斑反推加速电压',
          tex`电子斜向上射入，受力向下。$45^\circ$ 时射程 $L=v^2/a=2dE_{\rm k}/(eU)$。代入数据，动能每增加 $1\,\mathrm{eV}$，射程增加 $1\,\mathrm{cm}$。最远电子有 $12.8\,\mathrm{eV}$，故 $U_0=12.8\,\mathrm V$。`,
        ],
        [
          '从右向左数离散斑点',
          tex`基态氢原子最小激发能为 $(-3.40)-(-13.6)=10.2\,\mathrm{eV}$。最远两斑相隔 $10.2\,\mathrm{cm}$，其余激发损失之差都更小。能量允许激发至 $n=2,3,4$，连同弹性碰撞共四斑。`,
        ],
      ],
      228
    )

    examFigure(
      'P2026-福建-4',
      '离子向左上方进入漂移区，反射电场向右，探测屏位于入口正上方',
      (i) => {
        const X = 307,
          Y = 186,
          L = 109,
          A = X - L,
          h = 0.27
        if (i === 2) {
          const k = 127
          return (
            caption(180, 25, '调到同时抵达时的时间分配') +
            rep(2, (j) => {
              const x = 47,
                y = 66 + j * 64,
                d = j ? k / 1.4 : k,
                e = j ? k : k / 1.4
              return (
                t(25, y + 7, j ? '快' : '慢') +
                panel(x, y - 16, d, 34, 'azure') +
                panel(x + d, y - 16, e, 34, 'clay') +
                t(x + d / 2, y + 6, '漂移', white) +
                t(x + d + e / 2, y + 6, '反射', white)
              )
            }) +
            dash(47 + k + k / 1.4, 35, 47 + k + k / 1.4, 166, gray) +
            arrow(270, 66, 305, 66, teal) +
            arrow(270, 130, 305, 130, teal) +
            label(315, 104, '同长', teal) +
            label(175, 177, '以时间条示意快、慢两离子') +
            stripe('漂移少用的时间恰好由反射补上', 215)
          )
        }
        let art =
          r(50, 29, A - 50, Y - 29, ice) +
          dash(A, 29, A, Y, teal) +
          rep(5, (j) => arrow(61, 44 + j * 32, A - 12, 44 + j * 32, i ? light : teal, 1.8)) +
          panel(X, 27, 12, Y - 42, 'jade') +
          mark(X, Y, 'O', 17, 6) +
          brace(A, 199, X, 'L') +
          label(124, 22, '反射区') +
          label(246, 22, '漂移区') +
          label(312, 22, '屏')
        if (!i)
          return (
            art +
            dash(57, Y, X, Y, gray) +
            arrow(X, Y, X - 96, Y - h * 96, brick, 2.6) +
            arc(X, Y, 53, 180, 180 + Math.atan(h) / degree, gray) +
            label(231, 183, 'θ') +
            label(120, 125, '场强 E', teal) +
            label(255, 93, '无电场', gray)
          )
        // An illustrative matched pair. Set aₓ = u₁u₂/L and vᵧ = u tan θ.
        return (
          art +
          [1, 1.4]
            .map((u, j) => {
              const depth = (u * u * L) / (2 * 1.4),
                c = j ? brick : blue
              const F = (t) => [A - 4 * depth * t * (1 - t), Y - h * (L + 4 * depth * t)]
              const [p, q] = F(1)
              return (
                l(X, Y, ...F(0), c, 2.4) +
                curve(F, 0, 1, c, 2.4, 48) +
                l(p, q, X, q - h * L, c, 2.4) +
                point(...F(0.5), c) +
                point(X, q - h * L, c)
              )
            })
            .join('') +
          label(108, 102, '快', brick) +
          label(163, 152, '慢', blue) +
          label(65, 213, '快者深入更多', brick)
        )
      },
      [
        [
          '分开水平运动的两段',
          tex`记入射水平分速大小为 $u=v\cos\theta$。漂移区两程共 $2L/u$，反射区速度从 $-u$ 变为 $u$，用时 $2u/(KE)$。快者在反射区深入更多，往返时间更长。`,
        ],
        [
          '让总时间相同',
          tex`$L/u_a+u_a/(KE)=L/u_b+u_b/(KE)$。两离子速度不同，整理后约去 $u_a-u_b$，得 $E=u_au_b/(KL)=v_av_b\cos^2\theta/(KL)$。`,
        ],
      ],
      231
    )
  }

  {
    examFigure(
      'P2026-重庆-10',
      '水平发射粒子的两条等速线，与直线 y = x 相交于 M、N',
      (i) => {
        const X = 168,
          Y = 188,
          H = 68
        if (i === 2) {
          const u = 95,
            v = 165,
            w = 91
          return (
            axis(u, v, 245, 22, 'x', 'y') +
            label(u - 13, v + 20, 'O') +
            dash(u, v, u + 121, v - 121, gray) +
            curve((t) => [u + w * t, v - w * t * t], 0, 1, plum, 2.6) +
            dash(u + w, v, u + w, v - w, teal) +
            dash(u, v - w, u + w, v - w, teal) +
            mark(u + w, v - w, 'M', -18, -8) +
            vec(u + w, v - w, u + w + 33, v - w, 'v₀', 226, 94, blue) +
            vec(u + w + 33, v - w, u + w + 33, v - w - 66, '2v₀', 246, 29, brick) +
            arrow(u + w, v - w, u + w + 33, v - w - 66, teal, 2.4) +
            label(59, 116, 'y', teal) +
            label(143, 185, 'x', teal) +
            label(291, 111, '位移分量') +
            label(291, 139, '大小相等') +
            stripe('末速度的竖直分量是水平分量的 2 倍', 219)
          )
        }
        if (i === 3) {
          const x = 93,
            a = 79,
            y = 188
          return (
            axis(x, y, 289, 16, 'x', 'y') +
            label(72, 206, 'O') +
            dash(x, y, x + 164, y - 164, gray) +
            [1, 2]
              .map((j, k) => {
                const u = x + j * a,
                  v = y - j * a,
                  c = k ? brick : teal
                return (
                  dash(x, v, u, v, c, 2) +
                  mark(u, v, k ? 'N' : 'M', 12, 12, c) +
                  label(49, v + 5, k ? '8L/5' : '4L/5', c)
                )
              })
              .join('') +
            dim(282, y - 2 * a, 282, y - a, plum) +
            label(316, 73, '4L/5', plum) +
            label(233, 149, '沿 y 电势降低', teal) +
            stripe('用场强乘高度差求电势差', 227)
          )
        }
        let art =
          axis(X, Y, 326, 19, 'x', 'y', 205, 15) +
          label(X - 15, Y + 19, 'O') +
          [1, 2]
            .map(
              (j, n) =>
                ellipse(X, Y - (j * H) / 2, j * H, (j * H) / 2, 'none', n ? gray : teal) +
                label(X - j * H - 11, Y - (j * H) / 2 + 3, n ? 'b' : 'a', n ? gray : teal)
            )
            .join('') +
          dash(X, Y, X + 144, Y - 144, gray) +
          label(312, 35, 'y = x') +
          mark(X + 0.8 * H, Y - 0.8 * H, 'M', 11, 15) +
          mark(X + 1.6 * H, Y - 1.6 * H, 'N', 16, -3) +
          point(X, Y - H, teal) +
          label(125, Y - H - 12, '(0,L)', teal)
        if (i === 1)
          return (
            art +
            arrow(X, Y, X, Y - H, brick, 2.9) +
            label(76, 26, '纵轴上水平初速为零', brick) +
            stripe('竖直方向从静止加速到 v', 229)
          )
        return (
          art +
          vec(50, 86, 50, 26, 'E', 65, 34, teal) +
          stripe('a 对应速率 v，b 对应速率 √2 v', 229, gray, 301, ice)
        )
      },
      [
        [
          '先用纵轴截距定场强',
          tex`要到达 $(0,L)$，水平初速只能为零。沿 $y$ 轴从静止加速，$v^2=2kEL$，得 $E=v^2/(2kL)$。等速线上的点来自不同初速度。`,
        ],
        [
          '单看一次到达 M 的运动',
          tex`在斜线 $y=x$ 上，$v_0t=kEt^2/2$，所以末速度竖直分量 $kEt=2v_0$。此时速率平方为 $5v_0^2$，由 $v_y^2=2kEy$ 得 $y_M=2v^2/(5kE)=4L/5$。`,
        ],
        [
          '换用另一条等速线',
          tex`到 $N$ 时速率为 $\sqrt2v$，高度是 $M$ 的两倍。沿场方向电势降低，故 $U_{MN}=E(y_N-y_M)=2v^2/(5k)$。`,
        ],
      ],
      243
    )

    examFigure(
      'P2026-陕晋青宁-7',
      '正离子从 A 孔进入，经过加速区与无场漂移区后到达接收端 C',
      (i) => {
        const A = 42,
          B = 145,
          C = 296,
          Y = 96
        if (i === 2) {
          const x = 49,
            y = 163,
            dt = 95,
            V = 108
          return (
            axis(x, y, 327, 27, 't', 'v') +
            label(34, 180, 'O') +
            dash(49, 55, 310, 55, gray) +
            label(32, 59, 'v', gray) +
            p(`M${x} ${y}L${x + dt} ${y - V}H${x + 179}`, teal, 2.6) +
            p(`M${x} ${y}L${x + dt * 2} ${y - V}H${x + 179 + dt / 2}`, brick, 2.6) +
            dash(x + 179, y - V, x + 179, y, teal) +
            dash(x + 179 + dt / 2, y - V, x + 179 + dt / 2, y, brick) +
            label(125, 25, '原来', teal) +
            label(253, 26, '加速区变长', brick) +
            label(190, 144, '面积同为 L', teal) +
            dim(x + 179, 175, x + 179 + dt / 2, 175, brick) +
            label(253, 196, '多用的时间', brick) +
            stripe('总时间为 (L + d) / v', 228)
          )
        }
        const pole = (x, v) => rep(2, (j) => verticalPlate(x - 6, Y - 66 + 78 * j, 54, v))
        let art =
          pole(A, 1) +
          pole(B, -1) +
          panel(C, 30, 17, 132, 'slate') +
          rep(6, (j) => r(C + 4, 40 + j * 19, 6, 10, mint)) +
          dash(A, Y, C, Y, gray) +
          mark(A, Y, 'A', -19, 4) +
          label(B + 20, Y + 4, 'B') +
          label(329, Y + 4, 'C') +
          brace(A, 17, B, 'd', gray, 14) +
          brace(B, 17, C, 'L − d', gray, 19)
        if (!i)
          return (
            art +
            charge(A + 18, Y, 1, 8) +
            trace('M42 157V204H145V157') +
            dc(78, 204) +
            knife(102, 204, true, 25) +
            label(77, 231, 'U') +
            label(119, 229, 'S') +
            label(89, 63, '加速区') +
            label(217, 63, '漂移区') +
            label(257, 198, '到达 C 时计时结束')
          )
        return (
          art +
          arrow(A + 11, Y, B - 16, Y, teal, 2.4) +
          arrow(B + 31, Y, C - 7, Y, blue, 2.6) +
          label(92, 68, '平均 v/2', teal) +
          label(225, 68, '恒为 v', blue) +
          label(95, 183, '用时 2d/v', teal) +
          label(233, 182, '用时 (L − d)/v', blue) +
          stripe('电压固定，出加速区的速度固定', 224)
        )
      },
      [
        [
          '比较两区的平均速度',
          tex`保持接通时 $qU=mv^2/2$，末速 $v$ 不随板距变化。加速区由静止匀加速，平均速度 $v/2$，漂移区速度恒为 $v$。`,
        ],
        [
          '在速度图上保持面积不变',
          tex`总路程 $L$ 不变。两段时间相加，$t=2d/v+(L-d)/v=(L+d)/v$。只把 $B$ 右移，加速距离 $d$ 变长，总时间增加。`,
        ],
      ],
      244
    )
  }

  {
    examFigure(
      'P2022-浙江（1月）-18',
      '合金丝定电流测量时的电压表指针和两行刻度',
      (i) => {
        if (i < 2) {
          const pos = (j, d) => xy(180, 187, d, 220 + 2.5 * j)
          return (
            panel(17, 12, 326, 182, 'slate') +
            r(25, 20, 310, 166, ivory) +
            arc(180, 187, 128, 220, 320, ink) +
            rep(41, (j) =>
              l(...pos(j, 128), ...pos(j, j % 10 ? (j % 5 ? 135 : 139) : 143), ink, j % 10 ? 1 : 1.8)
            ) +
            rep(5, (j) => {
              const [x, y] = pos(10 * j, 155),
                [u, v] = pos(10 * j, 111)
              return t(x, y + 5, String(5 * j - 5), gray) + caption(u, v + 5, String(j - 1), i ? teal : ink)
            }) +
            l(180, 184, ...pos(23.2, 141), brick, 1.9) +
            dot(180, 184, 5, ink) +
            label(140, 158, 'V') +
            (i
              ? tag(251, 143, '每格 0.1 V', pine, 14, 95, fog) +
                caption(251, 169, '1.32 V', brick) +
                stripe('小阻值变阻器更便于微调电流', 221)
              : stripe('改变接入长度，每次调到同一电流', 221, gray, 310, ice))
          )
        }
        const { axes, x, y, seg } = chart(
          0.5,
          8,
          'l/m',
          '(U/I)/Ω',
          [0, 0.1, 0.2, 0.3, 0.4, 0.5],
          [2, 4, 6, 8]
        )
        const a = (u) => 1.2 + 14.1 * u,
          b = (u) => 0.6 + 3.9 * u
        const both =
          axes +
          seg(0.1, a(0.1), 0.45, a(0.45)) +
          label(x(0.46) + 3, y(a(0.45)) - 7, 'a', teal) +
          seg(0.1, b(0.1), 0.44, b(0.44), plum) +
          label(x(0.46), y(b(0.44)) + 4, 'b', plum)
        if (i === 2)
          return (
            both +
            seg(0.1, a(0.1), 0.4, a(0.1), brick, 1.6, '4 3') +
            seg(0.4, a(0.1), 0.4, a(0.4), brick, 1.6, '4 3') +
            label(x(0.24), y(a(0.1)) + 17, '0.30 m', brick) +
            label(276, 94, '≈ 4.2 Ω', brick) +
            label(126, 55, '只用增量', brick) +
            stripe('图线 a 的斜率约为 14 Ω/m', 221)
          )
        const mid = b(0.1) + (14.1 * 0.34) / 2
        return (
          both +
          seg(0.1, b(0.1), 0.44, mid, brick, 1.8, '5 3') +
          label(272, y(mid) - 5, '一半斜率', brick) +
          ampere(67, 40, 149, 40, 0.85) +
          label(169, 44, '甲', teal) +
          ampere(67, 61, 149, 61, 1.36) +
          label(169, 65, '乙', plum) +
          stripe('并联后用两根丝的总截面积', 221)
        )
      },
      [
        [
          '先认清量程',
          tex`对比原图中 $U/I$ 的数量级，限流变阻器用 $0\! \sim\!20\,\Omega$ 便于调节。按 $3\,\mathrm V$ 量程，从 $1.3$ 向右估读到 $1.32\,\mathrm V$。`,
        ],
        [
          '用斜率消去固定电阻',
          tex`电压表还跨过电流表。固定部分只抬高截距，$k_a=\Delta(U/I)/\Delta l=\rho/S_\text{甲}$。用相距较远的两点得 $\rho\approx0.99\times10^{-6}\,\Omega\cdot\mathrm m$。`,
        ],
        [
          '给并联图线添一条比较线',
          tex`同材同长的两根丝并联，$k_b=\rho/(S_\text{甲}+S_\text{乙})$。从 b 上一点画斜率为 $k_a/2$ 的虚线。b 更平，故 $S_\text{乙}>S_\text{甲}$。`,
        ],
      ],
      239
    )

    examFigure(
      'P2022-湖北-13',
      '圆柱形样品直径的螺旋测微器读数局部放大',
      (i) => {
        if (i < 2)
          return (
            micrometer(3.5, 20, i) +
            stripe(i ? '3.5 mm + 20.0 × 0.01 mm' : '固定刻度与可动刻度分别读多少', 209, i ? teal : gray)
          )
        const { x, y, axes, seg, markAt } = chart(
          30,
          4.5,
          'R/Ω',
          '(1/I)/A⁻¹',
          [0, 5, 10, 15, 20, 25, 30],
          [1.5, 2, 2.5, 3, 3.5, 4, 4.5],
          { yMin: 1.5 }
        )
        const plot =
          axes +
          seg(0, 2, 30, 4.5) +
          [2.42, 2.84, 3.25, 3.68, 4.1, 4.5].map((v, j) => markAt(5 * j + 5, v)).join('')
        if (i === 2)
          return (
            plot +
            seg(0, 2, 30, 2, plum, 1.6, '4 3') +
            seg(30, 2, 30, 4.5, plum, 1.6, '4 3') +
            label(318, 94, '2.50', plum) +
            label(172, 139, '30 Ω', plum) +
            markAt(0, 2, teal) +
            label(135, 59, '截距为 2.0 A⁻¹', teal) +
            stripe('斜率 = 1/E，截距含表内阻', 220)
          )
        return (
          plot +
          seg(0, 2.5, 6, 2.5, blue, 2, '4 3') +
          seg(6, 2.5, 6, 1.5, blue, 2, '4 3') +
          markAt(6, 2.5, blue, 4) +
          label(x(6) + 23, 154, '6.0 Ω', blue) +
          arrow(x(6), y(2.5) - 4, x(6), y(3.5), brick) +
          arrow(x(6), y(3.5), x(18), y(3.5), brick) +
          arrow(x(18), y(3.5), x(18), y(1.5), brick, 1.7, 7, '4 3') +
          label(118, 58, '老化后示意', brick) +
          label(239, 153, '读数偏大', brick) +
          stripe('0.400 A 对应纵坐标 2.50 A⁻¹', 220)
        )
      },
      [
        [
          '查半毫米线',
          tex`套筒边缘已越过 $3.5\,\mathrm{mm}$ 线，可动刻度估读到 $20.0$。直径 $D=3.700\,\mathrm{mm}$，面积用 $\pi D^2/4$。`,
        ],
        [
          '把电流取倒数',
          tex`串联时 $1/I=R/E+(20.0+1.0+r)/E$。斜率约为 $2.50/30$，得 $E=12\,\mathrm V$。截距乘 $E$ 后再扣除保护电阻与表内阻，$r=3.0\,\Omega$。`,
        ],
        [
          '用旧刻度反查',
          tex`换样品后沿蓝线读 $R_x=6.0\,\Omega$，故 $\rho=\pi D^2R_x/(4L)$。电源老化后同一电阻的电流减小，倒数增大。沿红箭头在旧线上反查，会高估电阻。`,
        ],
      ],
      237
    )

    examFigure(
      'P2023-北京-13',
      '真空绝缘管轴线与横向匀强磁场，正粒子沿轴线入射',
      (i) => {
        const x = 47,
          y = 106,
          a = 44
        let art =
          magnetic(28, 37, 316, 123, true, 8, 3) +
          rep(2, (j) => panel(x, y + (2 * j - 1) * a - 4, 335 - x, 8, 'slate')) +
          dash(28, y, 334, y, gray) +
          vec(10, y, x, y, 'v', 28, 93, teal) +
          charge(x, y, 1, 7) +
          label(294, 25, 'B 向外', blue)
        if (!i)
          return (
            art +
            dim(317, y, 317, y + a) +
            label(304, 134, 'a') +
            brace(x, 176, 335, 'l 远大于 a') +
            label(101, 25, '每秒进入 n 个粒子') +
            stripe('光滑管壁，弹性碰撞', 225, gray, 284, ice)
          )
        art +=
          turn(x, y + a, a, -78, 0, teal, 2.7) +
          rep(2, (j) => turn(x + 2 * (j + 1) * a, y + a, a, -180, 0, teal, 2.7)) +
          turn(x + 6 * a, y + a, a, -180, -57, teal, 2.7)
        if (i === 1)
          return (
            art +
            dash(x, y, x, y + a, brick) +
            dash(x, y + a, x + a, y + a, brick) +
            mark(x, y + a, 'O', 0, 23, brick) +
            label(x + 14, 135, 'a', brick) +
            right(x + a, y + a, 180, 9, brick) +
            vec(x + 3, y + 10, x + 3, y + 40, 'F', 26, 130, brick) +
            label(114, 25, '碰前速度垂直管壁') +
            label(152, 187, '圆心落在管壁上', brick) +
            stripe('半径 a 决定质量 m = Bqa/v', 225)
          )
        return (
          art +
          label(95, 25, '电流 I = nq', teal) +
          rep(3, (j) => arrow(x + (1 + 2 * j) * a, y + a, x + (1 + 2 * j) * a, 179, brick)) +
          brace(x + a, 183, x + 3 * a, '2a', brick) +
          label(270, 201, '每撞一次 2mv', brick) +
          stripe('每秒 n 个，每个约撞 l/(2a) 次', 225)
        )
      },
      [
        [
          '从速度画半径',
          tex`正粒子向右入射，磁场向外，洛伦兹力向下。初速与碰壁速度各自的垂线相交于管壁，故 $r=a$。用 $qvB=mv^2/a$ 得 $m=Bqa/v$。`,
        ],
        [
          '分清每秒与每立方米',
          tex`$n$ 已是每秒进入的粒子数，故 $I=nq$。碰壁前后法向速度反向，给壁冲量 $2mv$。平均力约 $n\cdot l/(2a)\cdot2mv=Bnql$，错误项为 C。`,
        ],
      ],
      242
    )
  }

  {
    examFigure(
      'P2023-北京-15',
      '用纯油酸体积与水面展开面积估计单层厚度',
      (i) => {
        if (i < 2) {
          const film =
            r(34, 123, 292, 48, ice) +
            l(34, 123, 326, 123, blue, 1.5) +
            steel(31, 55, 31, 179, 10) +
            steel(329, 55, 329, 179, 10) +
            steel(27, 176, 334, 176, 11) +
            rep(10, (j) => ball(72 + j * 24, 111, 12, 'ochre')) +
            label(180, 156, '水', blue) +
            brace(60, 84, 300, '铺开面积 S', teal, -11)
          if (i)
            return (
              film +
              dim(47, 99, 47, 123, brick) +
              label(47, 92, 'd', brick) +
              label(177, 31, '单分子层只有一个分子厚', brick) +
              stripe('同一份纯油酸，V = Sd', 216)
            )
          return (
            film +
            label(175, 30, '一滴溶液中的纯油酸体积为 V') +
            stripe('另有金属丝接在分压电路中', 216, gray, 302, ice)
          )
        }
        const bad = i === 3,
          c = bad ? brick : teal,
          P = bad ? 190 : 99
        const loop =
          trace('M36 69H275V107H278M36 69V185H318V140H259M36 69V25H170V69') +
          gauge(101, 25, 'V') +
          res(102, 69, 'Rₓ') +
          gauge(225, 69, 'A') +
          point(36, 69) +
          point(170, 69) +
          r(58, 181, 62, 8, '#f5faf7') +
          knife(59, 185, bad, 58) +
          label(90, 207, 'S') +
          g(179, 185, dc(0, 0), 180) +
          label(179, 170, 'E') +
          label(333, 174, 'a') +
          steel(77, 107, 279, 107, 7, bad ? 'clay' : 'azure') +
          label(295, 104, 'c') +
          res(179, 140, '', 160) +
          arrow(P, 107, P, 128, ink, 2, 7) +
          panel(P - 8, 100, 16, 14, 'ochre') +
          label(P + 13, 123, 'P') +
          label(85, 160, 'M') +
          label(271, 160, 'N') +
          l(36, bad ? 107 : 140, bad ? 77 : 99, bad ? 107 : 140, c, 2.5) +
          point(36, bad ? 107 : 140, c) +
          terminal(77, 107, c) +
          terminal(279, 107, c) +
          terminal(99, 140, c) +
          terminal(259, 140) +
          label(56, bad ? 98 : 132, 'b', c)
        return (
          loop +
          (bad
            ? trace('M36 69V107H77M279 107H275V69H249', brick, 2.7) +
              label(296, 33, '接错时', brick) +
              stripe('滑杆连通两端，两表示数都为零', 225, brick, 312, warm)
            : label(296, 33, '正确接法', teal) + stripe('闭合前先让 P 到 M，分压从零起', 225))
        )
      },
      [
        [
          '把微观厚度放回体积',
          tex`按紧密单层估算，体积等于面积乘厚度。用纯油酸的体积 $V$ 除以油膜面积 $S$，得分子直径 $d=V/S$。`,
        ],
        [
          '沿金属丝的两端找节点',
          tex`电源接在下方固定端 M、N 之间。测量支路取 M 与滑片 P 间的电压，闭合前让 P 靠 M，起始电压为零。`,
        ],
        [
          '追踪导线 b 接到了哪里',
          tex`接错后 b、c 分接在同一根金属滑杆的两端，测量支路被导线短接。移动 P 也不能给这条支路提供电压，两表都无示数。`,
        ],
      ],
      243
    )

    examFigure(
      'P2023-河北-12',
      '用电阻箱补偿绕线变阻器改变的接入长度，电压表两次读数相同',
      (i) => {
        if (i === 0)
          return (
            trace('M39 101H70V71H133V87M39 101V30H315V101H176M39 101V190H315V190') +
            slide(139, 101, 133, 74, ink, 30) +
            label(96, 117, 'a') +
            label(183, 121, 'b') +
            label(133, 61, 'P') +
            res(246, 101, 'R₀') +
            gauge(173, 30, 'V') +
            label(236, 33, '2.00 V', teal) +
            trace('M39 151H315V190M315 101V128H178') +
            slide(173, 151, 178, 86, ink, 23) +
            point(39, 101) +
            point(39, 151) +
            point(315, 101) +
            label(149, 126, 'Rₓ') +
            label(115, 147, 'R₁') +
            dc(166, 190) +
            knife(226, 190, true) +
            stripe('保持 R₁ 不动，调 P 让电压复原', 224, gray, 302, ice)
          )
        if (i === 1) {
          const { x, y, axes, seg, markAt } = chart(
            20,
            85,
            'R/Ω',
            'l/mm',
            [0, 5, 10, 15, 20],
            [20, 40, 60, 80]
          )
          return (
            axes +
            seg(0, 0, 20, 80) +
            [0, 20.3, 36.8, 60.5, 81.1].map((v, j) => markAt(j * 5, v, j === 2 ? brick : blue)).join('') +
            o(x(10), y(36.8), 8.7, 'none', brick, 1.6) +
            label(124, 65, 'l ≈ 4.0R', teal) +
            arrow(227, 137, x(10) + 8, y(36.8) + 6, brick, 1.5) +
            label(252, 152, '第 3 组偏低', brick) +
            stripe('电阻箱增加 R，绕线部分少接 R', 224)
          )
        }
        if (i === 2)
          return (
            panel(31, 60, 298, 52, 'slate') +
            rep(26, (j) => panel(50 + j * 10, 52, 10, 68, 'ochre')) +
            steel(40, 34, 318, 34, 6) +
            panel(221, 26, 18, 25, 'azure') +
            label(251, 23, 'P') +
            brace(50, 136, 230, 'l = 80.0 mm', teal, 19) +
            label(36, 55, 'a') +
            label(104, 20, '密绕示意') +
            label(282, 151, '共 133 匝', plum) +
            label(177, 190, '每匝占 2r，半径约 0.30 mm') +
            stripe('导线全长要按匝数乘周长计算', 224)
          )
        return (
          caption(180, 24, '放大一匝的导线截面') +
          o(114, 109, 61, warm, brick, 2) +
          o(114, 109, 47, ice, blue, 2) +
          l(114, 109, 114, 48, brick, 2) +
          point(114, 109) +
          label(104, 86, 'r', brick) +
          label(114, 135, '金属芯', blue) +
          l(169, 90, 207, 58, brick, 1.4) +
          label(251, 63, '绝缘层', brick) +
          label(252, 107, '实际导电面积', blue) +
          label(251, 131, '小于 πr²', blue) +
          label(175, 190, '每匝用线 L，l 内共有 l/(2r) 匝') +
          stripe('把外皮也算作金属，电阻率偏大', 224, brick, 305, warm)
        )
      },
      [
        [
          '比较等压时的总电阻',
          tex`分压器位置不动，电压复原时，电阻箱与接入线圈的串联电阻也复原。故退出的导线电阻为 $R$，轴向长度 $l=kR$。第 3 组离直线最远。`,
        ],
        [
          '分开轴向长度和导线长度',
          tex`密绕时 $2r=80.0/133\,\mathrm{mm}$。每匝线长 $L=90.0\,\mathrm{mm}$，退出部分的线长是 $lL/(2r)$。`,
        ],
        [
          '用金属芯的面积解释偏差',
          tex`先忽略绝缘层，$R=\rho lL/(2\pi r^3)$，故 $\rho=2\pi r^3/(kL)\approx4.7\times10^{-7}\,\Omega\cdot\mathrm m$。用带绝缘层的外半径算导电面积会高估电阻率。`,
        ],
      ],
      242
    )

    examFigure(
      'P2023-辽宁-12',
      '导电漆制成方截面细条，四根探针中丙的位置可以移动',
      (i) => {
        if (i === 2) {
          const { axes, x, y, seg } = chart(
            2.4,
            0.15,
            'L/cm',
            'U/V',
            [0, 0.5, 1, 1.5, 2],
            [0.05, 0.1, 0.15],
            { right: 283 }
          )
          return (
            axes +
            seg(0, 0, 2.2, 0.143) +
            seg(0, 0.13, 2, 0.13, brick, 1.8, '4 3') +
            seg(2, 0.13, 2, 0, brick, 1.8, '4 3') +
            label(128, y(0.13) - 6, '0.13 V', brick) +
            label(x(2) + 13, 125, '2.0 cm', brick) +
            label(112, 81, '取拟合线', teal) +
            stripe('k = 0.13 V / 0.020 m = 6.5 V/m', 220)
          )
        }
        const tips = [48, 106, 226, 308],
          py = 139
        return (
          trace('M48 123V32H308V123M106 123V85H226V123') +
          gauge(92, 32, 'A') +
          dc(154, 32) +
          r(193, 28, 40, 8, white) +
          knife(198, 32, !!i, 31) +
          res(268, 32, 'R', 39) +
          gauge(169, 85, 'V', i ? teal : ink) +
          steel(24, 147, 332, 147, 21) +
          tips
            .map(
              (x, j) =>
                panel(x - 5, 109, 10, 24, 'ochre') +
                edgePath(
                  [
                    [x - 5, 132],
                    [x + 5, 132],
                    [x, py],
                  ],
                  ink,
                  1.2,
                  honey
                ) +
                label(x - 15, 127, '甲乙丙丁'[j], i && [1, 2].includes(j) ? teal : ink)
            )
            .join('') +
          arrow(185, 109, 269, 109, gray, 1.5, 6, '', true) +
          (i
            ? trace('M106 111V85H150M188 85H226V111', teal, 2.6) +
              r(106, 141, 120, 9, mint) +
              brace(106, 171, 226, '取 L', teal) +
              vec(50, 172, 95, 172, 'I', 56, 194, brick) +
              vec(235, 172, 307, 172, 'I', 297, 194, brick) +
              stripe('乙丙段电阻为 ρL/a²', 220)
            : label(100, 190, '电流调至 0.40 A') +
              r(248, 171, 29, 29, ice) +
              res(263, 186, '', 25) +
              label(307, 190, '边长 a') +
              stripe('电压随移动探针的位置怎样变化', 220, gray, 306, ice))
        )
      },
      [
        [
          '用表笔确定测量范围',
          tex`甲、丁负责通电，电压表两端接乙、丙，故 $L$ 从乙量到丙。电压表近似不取电流，$U=I\rho L/a^2$。`,
        ],
        [
          '将每厘米换成每米',
          tex`斜率 $k=I\rho/a^2=6.5\,\mathrm{V/m}$。截面边长 $a=2.0\times10^{-3}\,\mathrm m$，代入 $\rho=ka^2/I=6.5\times10^{-5}\,\Omega\cdot\mathrm m$。`,
        ],
      ],
      238
    )
  }

  {
    examFigure(
      'P2024-山东-14',
      '两种铅笔芯的直径近似相同，截取螺旋测微器刻度',
      (i) => {
        if (!i) return micrometer(2, 45) + stripe('读出直径，再判断两个电表怎样接', 218, gray, 313, ice)
        if (i === 1)
          return (
            caption(180, 24, '2 mm + 45.0 × 0.01 mm = 2.450 mm') +
            trace('M32 148H329M68 148V64H163L196 96V148M283 148V96H239') +
            gauge(110, 64, 'V', teal) +
            gauge(241, 148, 'A') +
            res(131, 148, '铅笔芯', 77) +
            terminal(163, 64) +
            terminal(196, 96) +
            terminal(239, 96) +
            l(163, 64, 196, 96, teal, 3) +
            label(183, 59, 'K', teal) +
            label(188, 118, '1', teal) +
            label(237, 117, '2') +
            point(68, 148) +
            point(196, 148) +
            point(283, 148) +
            brace(68, 174, 196, '电压表测这一段', teal) +
            label(272, 62, '电压变化明显', brick) +
            stripe('选 1，让电流表接在电压表外', 218)
          )
        if (i === 2) {
          const { axes, x, y, seg, markAt } = chart(
            3,
            1.5,
            'U/V',
            'I/A',
            [0, 0.5, 1, 1.5, 2, 2.5, 3],
            [0.5, 1, 1.5]
          )
          return (
            axes +
            seg(0, 0, 2.5, 1.31) +
            seg(0, 1.31, 2.5, 1.31, brick, 1.6, '4 3') +
            seg(2.5, 1.31, 2.5, 0, brick, 1.6, '4 3') +
            markAt(2.5, 1.31) +
            label(124, y(1.31) - 5, '1.31 A', brick) +
            label(x(2.5) + 33, 135, '2.50 V', brick) +
            label(126, 95, '型号 Y', teal) +
            stripe('用横坐标除以纵坐标，Rᵧ ≈ 1.91 Ω', 218)
          )
        }
        return (
          [40.68, 60.78]
            .map((v, j) => {
              const y = 49 + 97 * j,
                u = 51 + 4.28 * v
              return (
                label(28, y + 4, j ? 'Y' : 'X') +
                steel(51, y, u, y, 17) +
                brace(51, y + 22, u, round(v) + ' mm', gray) +
                label((51 + u) / 2, y - 16, j ? '1.91 Ω' : '1.70 Ω', ink) +
                r(51, y - 4, 4.28 * 40.68, 6, j ? mint : peach)
              )
            })
            .join('') + stripe('每米电阻约为 X 41.8 Ω，Y 31.4 Ω', 218)
        )
      },
      [
        [
          '切换触点看哪只表变化大',
          tex`固定刻度的下一条半毫米线还没有露出，直径为 $2.450\,\mathrm{mm}$。切换时电压变化更明显，电流表分压影响大，应将 K 掷向 1。`,
        ],
        [
          '辨明图线的纵轴',
          tex`纵轴是 $I$。图线斜率表示电导，求电阻要取倒数。读 Y 线上相距原点较远的点，$R_Y=2.50/1.31\,\Omega\approx1.91\,\Omega$。`,
        ],
        [
          '把两支笔芯换算到同一长度',
          tex`用 $\rho=RS/L$。直径近似相同，比较 $R/L$ 即可。X 整段电阻较小，但每米电阻较大，所以 $\rho_X>\rho_Y$。`,
        ],
      ],
      236
    )

    examFigure(
      'P2024-广西-6',
      '等截面导体接合后，从 M 起测得的电压随滑动距离变化',
      (i) => {
        const { axes, x, y, seg, markAt } = chart(
          1,
          0.5,
          'x/m',
          'U/V',
          [0, 0.25, 0.5, 0.75, 1],
          [0.1, 0.2, 0.3, 0.4, 0.5]
        )
        const graph =
          axes + seg(0, 0, 0.25, 0.2, teal) + seg(0.25, 0.2, 1, 0.5, plum) + markAt(0.25, 0.2, brick)
        if (!i)
          return (
            graph +
            seg(0.25, 0.2, 0.25, 0, gray, 1.5, '4 3') +
            label(115, 67, '两段串联') +
            stripe('电压表从 M 端量到滑片 P', 220, gray, 301, ice)
          )
        if (i === 1)
          return (
            graph +
            seg(0, 0.2, 0.25, 0.2, teal, 1.6, '4 3') +
            seg(0.25, 0.2, 1, 0.2, plum, 1.6, '4 3') +
            seg(1, 0.2, 1, 0.5, plum, 1.6, '4 3') +
            label(96, 100, '0.20 V', teal) +
            label(322, 79, '0.30 V', plum) +
            brace(x(0.25), y(0.2) + 17, x(1), '0.75 m', plum) +
            stripe('第二段只增加 0.50 − 0.20 = 0.30 V', 220)
          )
        return (
          caption(180, 23, '相同的长度增量，比较电压增量') +
          steel(41, 62, 110, 62, 21, 'jade') +
          steel(110, 62, 317, 62, 21, 'iris') +
          label(27, 67, 'M') +
          label(333, 67, 'N') +
          brace(41, 86, 110, '0.25 m', teal) +
          brace(110, 86, 179, '0.25 m', plum) +
          arrow(208, 35, 279, 35, brick) +
          label(294, 40, 'I', brick) +
          [0, 1]
            .map(
              (j) =>
                r(41 + j * 69, 183 - 33 * (2 - j), 69, 33 * (2 - j), j ? lilac : fog) +
                label(76 + j * 69, 169, j ? '0.10 V' : '0.20 V', j ? plum : teal)
            )
            .join('') +
          label(259, 142, '电流 I 相同') +
          label(260, 168, '截面积 S 相同') +
          stripe('斜率比就是电阻率比，约为 2∶1', 220)
        )
      },
      [
        [
          '先扣掉接头前的电压',
          tex`折点在 $x=0.25\,\mathrm m$。第一段斜率 $0.20/0.25=0.80\,\mathrm{V/m}$，第二段取增量，斜率 $0.30/0.75=0.40\,\mathrm{V/m}$。`,
        ],
        [
          '让每段取一样长',
          tex`理想电压表不分流。每多接入一小段，$\Delta U=I\rho\Delta x/S$。相同 $I$、$S$ 和 $\Delta x$ 下，第一段多出的电压是第二段的两倍，选 B。`,
        ],
      ],
      237
    )

    examFigure(
      'P2024-江苏-12',
      '金属薄块可沿厚度或长度方向通电，分别测量两组电阻',
      (i) => {
        if (!i)
          return (
            edgePath(
              [
                [54, 101],
                [110, 53],
                [310, 53],
                [254, 101],
              ],
              ink,
              1.8,
              ice
            ) +
            edgePath(
              [
                [54, 101],
                [254, 101],
                [254, 122],
                [54, 122],
              ],
              ink,
              1.8,
              light
            ) +
            edgePath(
              [
                [254, 101],
                [310, 53],
                [310, 74],
                [254, 122],
              ],
              ink,
              1.8,
              gray
            ) +
            l(181, 18, 181, 77, ink, 2) +
            l(181, 122, 181, 179, ink, 2) +
            l(28, 85, 74, 85, ink, 2) +
            l(281, 88, 335, 88, ink, 2) +
            label(164, 28, 'A') +
            label(163, 177, 'B') +
            label(30, 75, 'D') +
            label(330, 80, 'C') +
            label(93, 157, 'AB 间 4 Ω', teal) +
            stripe('比较沿 AB、CD 两方向测量的精度', 218, gray, 317, ice)
          )
        if (i === 1) {
          const pos = (r, d) => xy(180, 233, d, 300 - 12 * ((15 * r) / (15 + r)))
          return (
            panel(27, 18, 306, 160, 'slate') +
            r(34, 25, 292, 146, ivory) +
            curve((z) => pos(z, 150), 0, 9, ink, 1.6) +
            rep(19, (j) => l(...pos(j / 2, 150), ...pos(j / 2, j % 2 ? 159 : 165), ink, 1.5)) +
            [0, 2, 3, 4, 5, 7, 9]
              .map((j) => {
                const [x, y] = pos(j, 182)
                return t(x, y + 5, String(j))
              })
              .join('') +
            l(...pos(3.2, 69), ...pos(3.2, 161), brick, 2.4) +
            label(103, 132, '欧姆挡局部', blue) +
            label(100, 157, '×100', blue) +
            label(254, 140, '约 3.2', brick) +
            stripe('约 320 Ω，限流用 50 Ω 变阻器', 218)
          )
        }
        if (i === 2)
          return (
            trace('M41 85H313V147H281M41 85V176H98M137 176H166M267 176H313V147M41 85V31H313V85') +
            l(159, 176, 182, 176, ink, 2.2) +
            g(190, 176, dc(0, 0), 180) +
            l(205, 176, 239, 176, ink, 2.2) +
            knife(98, 176, false, 39) +
            slide(259, 176, 281, 64, ink, 29) +
            gauge(117, 85, 'A₂') +
            res(228, 85, 'CD') +
            point(41, 85) +
            point(313, 85) +
            gauge(136, 31, 'V', teal) +
            trace('M155 31H313V85', teal, 2.5) +
            l(163, 31, 163, 85, brick, 1.8, '4 3') +
            label(226, 20, '改到右端', teal) +
            label(211, 63, '原接法 ②', brick) +
            label(278, 136, '滑到最右', teal) +
            stripe('内接法先测总电阻，再减电流表内阻', 218)
          )
        return (
          caption(180, 23, '同用 3 V 量程，比较可用的读数') +
          [0, 1]
            .map((j) => {
              const y = 72 + 83 * j
              return (
                label(27, y + 5, j ? 'CD' : 'AB') +
                panel(55, y - 14, 276, 28, 'slate') +
                r(60, y - 9, 264, 18, ivory) +
                r(60, y - 9, 264 * (j ? 324 / (324 + 50 + (324 * 50) / 3000) : 1 / 6), 18, j ? mint : peach) +
                rep(4, (n) => l(60 + n * 88, y - 11, 60 + n * 88, y + 11, ink, 1.4)) +
                label(190, y + 36, j ? '限流最大时仍超过半偏' : '电流到满偏也只有 0.50 V', j ? teal : brick)
              )
            })
            .join('') +
          stripe('绝对读数误差相近时，偏转大更有利', 222)
        )
      },
      [
        [
          '先乘欧姆挡倍率',
          tex`在欧姆刻度估读到约 $3.2$，倍率 $\times100$，故 $R_{CD}\approx320\,\Omega$。两只变阻器中 $50\,\Omega$ 的限流调节范围较大。`,
        ],
        [
          '让电压表跨过整条测量支路',
          tex`原接法②只测了电流表分压。把正端移至金属块右接线柱。题图变阻器取左端到滑片的电阻，闭合前滑到最右。用 $R=U/I-R_A$ 扣表阻。`,
        ],
        [
          '用量程估读数误差',
          tex`AB 间即使电流到 $0.10\,\mathrm A$，电压也只有 $0.10(4+1)=0.50\,\mathrm V$。CD 间可超过半偏。表阻已知时，CD 的电压相对读数误差更小。`,
        ],
      ],
      240
    )
  }

  {
    examFigure(
      'P2024-江西-12',
      '长方形水槽中两电极距离可调，分别测量两种温度下的水柱电阻',
      (i) => {
        if (!i) {
          return (
            edgePath(
              [
                [27, 90],
                [86, 39],
                [328, 39],
                [269, 90],
              ],
              ink,
              1.6,
              white
            ) +
            edgePath(
              [
                [27, 150],
                [86, 99],
                [328, 99],
                [269, 150],
              ],
              ink,
              1.6,
              ice
            ) +
            edgePath(
              [
                [27, 106],
                [86, 55],
                [328, 55],
                [269, 106],
                [269, 150],
                [27, 150],
              ],
              blue,
              1.4,
              '#bce9f3'
            ) +
            edgePath(
              [
                [269, 106],
                [328, 55],
                [328, 99],
                [269, 150],
              ],
              blue,
              1.6,
              '#93cfdc'
            ) +
            rep(2, (j) => {
              const x = 56 + 168 * j
              return (
                edgePath(
                  [
                    [x, 150],
                    [x + 59, 99],
                    [x + 59, 21],
                    [x, 72],
                  ],
                  ink,
                  1.7,
                  light
                ) + steel(x + 45, 41, x + 45, 13, 6, 'ochre')
              )
            }) +
            l(27, 90, 269, 90, ink, 1.2) +
            l(27, 90, 27, 150, ink, 1.2) +
            l(269, 90, 269, 150, ink, 1.2) +
            label(143, 127, '自来水', blue) +
            brace(56, 167, 224, '电极间距 l') +
            dim(338, 55, 338, 99) +
            label(348, 81, 'h') +
            dim(275, 162, 334, 110) +
            label(319, 150, 'd') +
            stripe('d = 0.07 m，h = 0.03 m', 219, gray, 307, ice)
          )
        }
        if (i === 1)
          return (
            trace('M35 90V31H315V90H35V190H64M108 190H315V145H35M315 90V119H143') +
            gauge(173, 31, 'V', teal) +
            label(220, 23, '3 V', teal) +
            res(122, 90, '水柱', 68, blue) +
            gauge(249, 90, 'A') +
            point(35, 90) +
            point(315, 90) +
            label(242, 62, '2500 Ω', brick) +
            slide(182, 145, 143, 111, ink, 26) +
            label(130, 125, 'P') +
            point(35, 145) +
            label(211, 172, '分压器') +
            knife(64, 190, false, 44) +
            dcRight(248, 190) +
            stripe('电流表内接，Rₓ = U/I − 2500 Ω', 222)
          )
        if (i === 2) {
          const { axes, x, y, seg } = chart(
            0.7,
            14,
            'l/m',
            'Rₓ/kΩ',
            [0, 0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7],
            [2, 4, 6, 8, 10, 12, 14]
          )
          return (
            axes +
            seg(0, 0, 0.7, 14, blue) +
            seg(0, 0, 0.7, 8, brick) +
            seg(0, 8, 0.7, 8, brick, 1.5, '4 3') +
            seg(0.7, 8, 0.7, 0, brick, 1.5, '4 3') +
            label(162, 69, '甲 26 ℃', blue) +
            label(244, 142, '乙 65 ℃', brick) +
            label(318, y(8) + 4, '8 kΩ', brick) +
            stripe('乙线较平，同长同截面时电阻较小', 222)
          )
        }
        return (
          caption(180, 24, '只在题设模型中计算') +
          edgePath(
            [
              [27, 73],
              [139, 73],
              [139, 121],
              [27, 121],
            ],
            blue,
            2,
            ice
          ) +
          brace(27, 137, 139, 'd', blue) +
          dim(16, 73, 16, 121, blue) +
          label(16, 64, 'h', blue) +
          arrow(159, 97, 195, 97, ink) +
          o(269, 97, 54, ice, blue, 2) +
          dim(215, 97, 323, 97, blue) +
          label(266, 84, 'd₀', blue) +
          label(84, 181, '截面积 dh', blue) +
          label(269, 181, '截面积 πd₀²/4', blue) +
          stripe('现实用电不能靠水柱限流保护', 222, brick, 309, warm)
        )
      },
      [
        [
          '在低压测量中扣表阻',
          tex`实验电源为 $3\,\mathrm V$，电压表用 $3\,\mathrm V$ 量程，跨过水柱和电流表。用测得的总电阻减去已知的电流表内阻，得到 $R_x$。`,
        ],
        [
          '取较小的电阻率',
          tex`由 $R_x=\rho l/(dh)$ 得 $\rho=kdh$。高温线斜率较小，水更易导电。用 $65\,^\circ\mathrm C$ 线计算，$\rho=(8000/0.70)\times0.07\times0.03=24\,\Omega\cdot\mathrm m$。`,
        ],
        [
          '改用圆截面和电流上限',
          tex`题设忽略其他电阻，$\rho l/S\geq U/I_0$。换成圆面积 $S=\pi d_0^2/4$，得模型下限约 $0.46\,\mathrm m$。这个结果不能当作实际防触电方案。`,
        ],
      ],
      239
    )

    examFigure(
      'P2025-四川-12',
      '合金丝上两只金属夹固定接入区间，区间内三处测量直径',
      (i) => {
        if (i < 2) {
          const x = 31,
            u = 31 + 2.98 * 20,
            v = 31 + 2.98 * 70
          return (
            panel(19, 78, 322, 67, 'sand') +
            r(27, 85, 306, 52, ivory) +
            rep(101, (j) => {
              const h = x + j * 2.98
              return (
                l(h, 86, h, j % 10 ? (j % 5 ? 95 : 100) : 110, ink, 1) +
                (j % 10 ? '' : t(h, 127, String(j), ink, 13))
              )
            }) +
            steel(22, 74, 338, 74, 7) +
            steel(u, 74, v, 74, 7, 'ochre') +
            [u, v].map((q) => panel(q - 8, 39, 16, 45, 'slate') + panel(q - 3, 55, 6, 21, 'ochre')).join('') +
            brace(u, 30, v, i ? '50.00 cm' : '两夹之间', teal, -9) +
            [0, 1, 2]
              .map((j) => {
                const a = 60 + 120 * j
                return label(a, 178, ['0.499', '0.498', '0.503'][j] + ' mm', i ? teal : ink)
              })
              .join('') +
            stripe(i ? '三处平均直径为 0.500 mm' : '电阻箱和合金丝轮流接入', 219, i ? teal : gray)
          )
        }
        if (i === 2)
          return (
            trace('M31 93V38H74M114 38H319V161H122M31 93H74M114 93H319M31 93V130H95') +
            knife(74, 38, true, 40, teal) +
            knife(74, 93, false, 40) +
            label(94, 23, 'S₁', teal) +
            label(94, 119, 'S₂') +
            steel(159, 38, 282, 38, 9, 'ochre') +
            label(213, 23, '样品') +
            res(220, 93, '电阻箱', 89) +
            point(31, 93) +
            point(319, 93) +
            gauge(263, 161, 'mA', teal) +
            label(284, 146, '+', brick) +
            dc(206, 161) +
            slide(122, 161, 95, 97, ink, 31) +
            label(115, 146, 'a') +
            label(67, 181, 'b') +
            label(258, 197, '15.0 mA', teal) +
            stripe('限流接上端 a，闭合前滑到最左', 225)
          )
        return (
          caption(180, 24, '等电流替代，保持滑片不动') +
          panel(23, 47, 314, 100, 'slate') +
          [0, 0, 3, 2]
            .map((v, j) => {
              const x = 65 + 77 * j
              return (
                o(x, 86, 27, ivory, ink, 2) +
                rep(10, (n) => l(...xy(x, 86, 19, -90 + n * 36), ...xy(x, 86, 24, -90 + n * 36), gray, 1.5)) +
                caption(x, 91, String(v), j > 1 ? brick : ink) +
                label(x, 136, ['×100', '×10', '×1', '×0.1'][j])
              )
            })
            .join('') +
          label(180, 177, '3 × 1 + 2 × 0.1 = 3.2 Ω', brick) +
          stripe('换更细分度，分段测量再取平均', 219)
        )
      },
      [
        [
          '只算两夹之间的部分',
          tex`两夹间距 $l=70.00-20.00=50.00\,\mathrm{cm}$。三处直径先取平均，$d=0.500\,\mathrm{mm}$，截面积为 $\pi d^2/4$。`,
        ],
        [
          '让电流从正接线柱流入',
          tex`变阻器右下端已接电源，电流表正端接上端 a。闭合前滑到最左，限流电阻最大。只闭合 $S_1$，调到 $15.0\,\mathrm{mA}$。`,
        ],
        [
          '把电阻箱调到电流复原',
          tex`只闭合 $S_2$。其余部分不动，电流相同说明 $R=3.2\,\Omega$。由 $\rho=\pi d^2R/(4l)$ 得 $1.3\times10^{-6}\,\Omega\cdot\mathrm m$。提高电阻箱分辨率和换等长区间多测均有效。`,
        ],
      ],
      241
    )

    examFigure(
      'P2025-广西-6',
      '同种材料的导体 a 与两段 b 组成并联支路',
      (i) => {
        if (i === 1)
          return (
            caption(180, 22, '从一段金属导体的截面数电子') +
            r(67, 62, 215, 74, ice) +
            ellipse(67, 99, 24, 37, ice, blue) +
            ellipse(282, 99, 24, 37, ice, blue) +
            l(67, 62, 282, 62, blue, 2) +
            l(67, 136, 282, 136, blue, 2) +
            ellipse(179, 99, 24, 37, fog, teal, 1.7) +
            label(179, 104, 'S', teal) +
            rep(6, (j) =>
              charge(106 + 23 * (j % 2) + 7 * Math.floor(j / 2), 76 + 23 * Math.floor(j / 2), -1, 7)
            ) +
            vec(102, 45, 179, 45, 'v', 194, 50, teal) +
            vec(268, 45, 217, 45, 'I', 282, 50, brick) +
            brace(103, 159, 179, 'vΔt', teal) +
            label(255, 171, '体积 SvΔt', blue) +
            stripe('电流大小 I = neSv', 218)
          )
        const c = i ? teal : ink
        return (
          trace('M39 47H321V171H240M201 171H39V47M39 112H321') +
          point(39, 112) +
          point(321, 112) +
          dc(120, 171) +
          knife(201, 171, !!i, 39) +
          res(178, 47, 'a', 106, c) +
          res(119, 112, 'b', 74, c) +
          res(238, 112, 'b', 74, c) +
          label(179, 24, i ? 'U = neρvₐl₁' : 'l₁，S₁', c) +
          label(178, 91, i ? 'U = neρvᵦ × 2l₂' : '每段 l₂，S₂', c) +
          (i
            ? brace(84, 139, 275, '总长 2l₂', teal, 16) + stripe('同材同压，vₐl₁ = 2vᵦl₂', 218)
            : stripe('闭合开关，比较电子定向移动速率', 218, gray, 309, ice))
        )
      },
      [
        [
          '把漂移速率写进电流',
          tex`短时间 $\Delta t$ 内等效通过截面的电子数为 $nSv\Delta t$，故 $I=neSv$。和 $R=\rho l/S$ 相乘后截面积约掉，得 $U=ne\rho vl$。`,
        ],
        [
          '对整个并联支路列式',
          tex`同种材料的 $n$ 和 $\rho$ 相同，上下支路电压相等。下方两个 b 串联，总长为 $2l_2$，所以 $v_a/v_b=2l_2/l_1$，选 B。`,
        ],
      ],
      237
    )
  }

  {
    examFigure(
      'P2025-河北-3',
      '放大游标左侧的刻线与主尺作比较，单位为毫米',
      (i) =>
        vernier(17, 10, 50, i, 16, 82) +
        stripe(
          [
            '看游标零线以及两尺刻线的相对位置',
            '零线已过 17 mm，未到 18 mm',
            '17 mm + 10 × 0.02 mm = 17.20 mm',
          ][i],
          223,
          i ? teal : gray,
          319,
          i ? fog : ice
        ),
      [
        ['看游标零刻线', tex`读主尺要以游标的零线为准。它刚过 $17\,\mathrm{mm}$，还没到 $18\,\mathrm{mm}$。`],
        [
          '数清每个数字间的格数',
          tex`每两个相邻标数之间有 5 个小格。标数 2 在第 10 格，恰与主尺对齐，故读数为 $17.20\,\mathrm{mm}$。保留末位零，选 C。`,
        ],
      ],
      240
    )

    examFigure(
      'P2026-浙江（1月）-8',
      '带负电的塑料棒在磁场中沿自身轴线匀速运动',
      (i) => {
        if (!i)
          return (
            magnetic(23, 48, 314, 105, true, 9, 3) +
            panel(53, 79, 211, 44, 'azure') +
            r(60, 85, 197, 31, ice) +
            rep(6, (j) => charge(75 + j * 32, 101, -1, 8)) +
            ellipse(263, 101, 13, 22, ice, ink, 1.7) +
            label(264, 105, 'S') +
            vec(155, 29, 240, 29, 'v', 252, 32, teal) +
            brace(53, 166, 263, 'l') +
            stripe('N 个电子均匀分布，B 垂直于棒', 217, gray, 300, ice)
          )
        return (
          [0, 1]
            .map((j) => {
              const x = 31 + 149 * j,
                y = 67 + 82 * j
              return (
                panel(x, y - 14, 149, 28, 'azure') +
                r(x + 5, y - 9, 139, 18, ice) +
                rep(6, (k) => charge(x + 14 + 24 * k, y, -1, 6)) +
                label(j ? 83 : 268, y + 4, j ? '棒尾刚通过' : '棒头刚到达')
              )
            })
            .join('') +
          dash(180, 37, 180, 173, brick, 2) +
          label(180, 23, '固定截面', brick) +
          (i === 1
            ? vec(34, 107, 180, 107, '位移 l', 96, 131, teal) + stripe('通过时间 Δt = l/v', 217)
            : vec(224, 105, 100, 105, '等效电流 I', 149, 128, brick) +
              vec(218, 178, 323, 178, 'v', 335, 181, teal) +
              stripe('电荷量大小 Ne，电流大小 Nev/l', 217))
        )
      },
      [
        [
          '选一个固定截面',
          tex`从棒头到达开始，到棒尾离开结束。棒沿轴线移动了自身长度 $l$，经过的时间为 $\Delta t=l/v$。`,
        ],
        [
          '通过的是整根棒的电荷',
          tex`题给的是总个数 $N$。因此 $I=Ne/\Delta t=Nev/l$，方向与电子运动方向相反，选 B。棒沿自身长度运动，磁力沿棒的分量为零。`,
        ],
      ],
      236
    )

    examFigure(
      'P2026-浙江（6月）-14',
      '双缝实验的光路和测量头位置，另有滑动变阻器绕线测量',
      (i) => {
        if (i < 2) {
          const d = 24,
            X = 139,
            E = 291
          const eye = (x, y, a) =>
            o(x, y, 39, ink, ink, 2) +
            o(x, y, 35, white, ink, 1.2) +
            rep(5, (j) => {
              const dx = (j - 2) * 13,
                h = sqrt(35 ** 2 - dx ** 2)
              return l(x + dx, y - h + 2, x + dx, y + h - 2, ink, 4.8)
            }) +
            g(x, y, l(0, -33, 0, 33, brick, 1.7) + l(-33, 0, 33, 0, brick, 1.7), a)
          return (
            beamGun(54, 59, 'ochre') +
            ellipse(72, 59, 6, 27, ice, blue, 1.6) +
            panel(96, 26, 9, 29, 'slate') +
            panel(96, 63, 9, 27, 'slate') +
            panel(X, 26, 9, 17, 'slate') +
            panel(X, 51, 9, 16, 'slate') +
            panel(X, 75, 9, 17, 'slate') +
            panel(E, 25, 10, 68, 'slate') +
            panel(326, 40, 13, 36, 'azure') +
            rep(2, (j) =>
              p(`M54 ${51 + 16 * j}L72 ${42 + j * 34}L100 59L144 ${47 + j * d}L291 59`, rust, 1.5)
            ) +
            [100, 144, 296, 333]
              .map((x, j) => label(x, 19, i ? ['单缝', '双缝', '屏', '目镜'][j] : ['①', '②', '③', '④'][j]))
              .join('') +
            (i
              ? brace(X + 4, 104, E + 5, '条纹间距公式中的 L', teal) +
                eye(62, 146, -15) +
                arrow(108, 146, 157, 163, teal) +
                eye(202, 171, 0) +
                label(297, 161, '转测量头', teal) +
                stripe('先让分划线与条纹平行', 228)
              : eye(75, 149, -15) +
                label(231, 126, '分划线与条纹不平行') +
                label(236, 166, '如何校准并量出距离 L') +
                stripe('另测绕线变阻器金属丝的电阻率', 228, gray, 315, ice))
          )
        }
        if (i === 2) {
          const { axes, x, y, seg, markAt } = chart(10, 3, 'I/mA', 'U/V', [0, 2, 4, 6, 8, 10], [1, 2, 3])
          return (
            axes +
            seg(0, 0, 10, 2.55) +
            seg(0, 2.55, 10, 2.55, brick, 1.7, '4 3') +
            seg(10, 2.55, 10, 0, brick, 1.7, '4 3') +
            markAt(10, 2.55) +
            label(x(3), y(2.55) - 5, '2.55 V', brick) +
            label(219, 154, '内接，多用表 57.0 Ω', teal) +
            stripe('图线斜率约 255 Ω，减表阻得 198 Ω', 228)
          )
        }
        if (i === 3) return vernier(60, 2, 10, 2, 22, 88, 2) + stripe('陶瓷管直径 60.2 mm = 6.02 cm', 228)
        return (
          caption(180, 23, '绕线局部放大') +
          panel(40, 58, 279, 67, 'slate') +
          rep(20, (j) => panel(59 + j * 12, 48, 12, 87, 'ochre')) +
          dim(334, 58, 334, 125, teal) +
          label(346, 97, 'd', teal) +
          brace(59, 146, 299, '轴向总长 L，共 n 匝', plum) +
          label(180, 191, '线径 L/n，每匝用线约 πd', teal) +
          stripe('总长约 nπd，截面积约 π(L/n)²/4', 228)
        )
      },
      [
        [
          '把光路与量距端点对上',
          tex`左侧先单缝、后双缝。左右拨动并沿光轴调光源或透镜，让光会聚在单缝。半边暗时调光源，刻线歪时旋转测量头。$\Delta x=L\lambda/d$ 的 $L$ 从双缝量到屏。`,
        ],
        [
          '认出电流表分压',
          tex`电学部分 P 接 b，让电压包含多用表分压。闭合前分压滑片移到最左。用 $\Delta U/\Delta I$ 得总阻值约 $255\,\Omega$，减 $57.0\,\Omega$ 得 $R_1\approx198\,\Omega$。`,
        ],
        [
          '先读管径',
          tex`游标零线越过主尺 $60\,\mathrm{mm}$，第 2 格对齐。管径 $d=60.2\,\mathrm{mm}$。此处 $d$ 和光学实验的双缝间距表示不同物理量。`,
        ],
        [
          '再算线径和导线总长',
          tex`用密绕模型，$\rho=R_1 L^2/(4n^3d)\approx6\times10^{-7}\,\Omega\cdot\mathrm m$。若互换两变阻器，待测小电阻上的电压相对表分压过小，扣表阻后的相对误差明显增大。`,
        ],
      ],
      246
    )
  }

  {
    examFigure(
      'P2026-海南-15',
      '合金丝直径的螺旋测微器刻度和有效长度',
      (i) => {
        if (!i) return micrometer(0.5, 0) + stripe('合金丝有效长度 62.50 cm', 221, gray, 300, ice)
        if (i === 1) {
          const { axes, x, y, seg, markAt } = chart(
            0.5,
            2.5,
            'I/A',
            'U/V',
            [0, 0.1, 0.2, 0.3, 0.4, 0.5],
            [0.5, 1, 1.5, 2, 2.5]
          )
          return (
            axes +
            seg(0, 0, 0.5, 2.5) +
            [0.99, 1.26, 1.51, 1.74, 1.99, 2.25].map((v, j) => markAt(0.2 + 0.05 * j, v)).join('') +
            label(128, 44, 'd = 0.500 mm', teal) +
            label(230, 153, '斜率 5.0 Ω', teal) +
            stripe('U/I 给合金丝电阻，面积用 πd²/4', 221)
          )
        }
        if (i === 2)
          return (
            trace('M36 83H321V116H178M36 83V28H185V83M36 83V111H19V190H321V144H36V165H300V190') +
            gauge(108, 28, 'V') +
            res(109, 83, 'Rₓ') +
            gauge(254, 83, 'A') +
            point(185, 83) +
            point(36, 83) +
            slide(178, 144, 178, 138) +
            label(197, 115, 'P') +
            label(98, 134, 'x', teal) +
            label(257, 134, '20 − x', plum) +
            trace('M109 144H36V165H300V190H321V144H247', brick, 2.8) +
            point(300, 190, brick) +
            dcRight(164, 190) +
            label(246, 184, '同一节点', brick) +
            stripe('看误接图，两段变阻丝并联', 223, brick, 313, warm)
          )
        return (
          trace('M39 109H138V47H300V109H326V167H39V109M138 109H300') +
          point(138, 109) +
          point(300, 109) +
          res(220, 47, '10 Ω', 66, teal) +
          res(220, 109, '10 Ω', 66, plum) +
          res(84, 109, '5 Ω', 60) +
          label(83, 83, '金属丝') +
          brace(138, 24, 300, '滑片居中', brick, -7) +
          gauge(245, 167, 'A') +
          dcRight(85, 167) +
          label(153, 155, 'r = 0.5 Ω') +
          label(249, 201, '表阻 0.5 Ω') +
          stripe('总电阻约 11 Ω，金属丝功率最小', 229)
        )
      },
      [
        [
          '把测量值放在同一条直线上',
          tex`固定刻度已到半毫米，可动刻度对零，故 $d=0.500\,\mathrm{mm}$。原电路电压表只跨合金丝，图线给 $R_x=5.0\,\Omega$，用 $\rho=R_x\pi d^2/(4L)$ 得 $1.6\times10^{-6}\,\Omega\cdot\mathrm m$。`,
        ],
        [
          '给误接导线涂同一颜色',
          tex`变阻器两端都接到电源正极，滑片把变阻丝分成并联的两部分。设一部分为 $x$，另一部分为 $20-x$，等效电阻为 $x(20-x)/20$。`,
        ],
        [
          '取并联阻值的最大值',
          tex`两段各 $10\,\Omega$ 时等效值最大，为 $5\,\Omega$。忽略电压表分流，计入表阻和电源内阻，$P_\text{min}\approx(3/11)^2\times5\,\mathrm W=0.37\,\mathrm W$。`,
        ],
      ],
      246
    )

    examFigure(
      'P2026-湖北-11',
      '滑片 P 沿铅笔芯移动，电压表跨接在 B 与 P 之间',
      (i) => {
        if (!i)
          return (
            trace('M49 95V31H184V68M49 95H305V176H49V95') +
            point(49, 95) +
            gauge(116, 31, 'V') +
            gauge(49, 137, 'A') +
            dc(126, 176) +
            res(305, 132, 'R₀', 48, ink, true) +
            r(180, 171, 53, 9, white) +
            knife(185, 176, false, 42) +
            steel(76, 95, 275, 95, 16) +
            arrow(184, 67, 184, 87, ink) +
            label(203, 70, 'P') +
            label(75, 78, 'B') +
            label(277, 78, 'C') +
            brace(76, 123, 184, 'L', teal) +
            stripe('测量多个位置的 U、I、L', 219, gray, 296, ice)
          )
        if (i === 1) return micrometer(0.5, 0, true) + stripe('d = 0.500 mm，R = U/I', 219)
        const { axes, x, y, seg, markAt } = chart(
          70,
          2.5,
          '',
          'U/V',
          [0, 10, 20, 30, 40, 50, 60, 70],
          [0.5, 1, 1.5, 2, 2.5],
          { right: 282, bottom: 164 }
        )
        const data = axes + seg(0, 0, 70, 2.28) + label(256, 203, 'IL / (10⁻³ A·m)')
        if (i === 2)
          return (
            data +
            seg(0, 2.28, 70, 2.28, brick, 1.6, '4 3') +
            seg(70, 2.28, 70, 0, brick, 1.6, '4 3') +
            label(119, y(2.28) - 5, '≈ 2.28 V', brick) +
            label(269, 139, '0.070 A·m', brick) +
            stripe('斜率 U/(IL) = ρ/S', 232)
          )
        return (
          data +
          markAt(54, (2.28 * 54) / 70, teal, 4) +
          markAt(25, (2.28 * 25) / 70, brick, 4) +
          arrow(x(54) - 2, y((2.28 * 54) / 70) + 13, x(25) + 3, y((2.28 * 25) / 70) + 13, brick) +
          label(105, 75, '内阻增大', brick) +
          label(241, 142, '固定 L 示意', teal) +
          stripe('工作点沿原线移动，斜率不变', 232)
        )
      },
      [
        [
          '只用电压表跨过的长度',
          tex`螺旋测微器读得 $d=0.500\,\mathrm{mm}$。取 BP 段，$U/I=\rho L/S$，$S=\pi d^2/4$，得 $\rho=\pi d^2U/(4IL)$。`,
        ],
        [
          '把 IL 看成一个横坐标',
          tex`每次的电流和长度要先相乘。横轴每单位为 $10^{-3}\,\mathrm{A\cdot m}$。斜率约为 $32.6\,\Omega/\mathrm m$，再乘截面积得 $6.4\times10^{-6}\,\Omega\cdot\mathrm m$。`,
        ],
        [
          '用同一段铅笔芯做比较',
          tex`按题设模型，电池内阻增大使电流减小，BP 段电压也按比例减小。同次测得的 $U/I$ 仍是该段电阻，故电阻率不变。`,
        ],
      ],
      249
    )

    examFigure(
      'P2026-贵州-12',
      '同种材料导电膜的双电压表电路，比较不同厚度样品',
      (i) => {
        if (i === 2)
          return (
            caption(180, 24, '长度、宽度和材料相同') +
            [36.2, 20.2, 70.5]
              .map((v, j) => {
                const x = 44 + 109 * j,
                  h = (70 * 20.2) / v
                return (
                  panel(x - 14, 134, 86, 12, 'slate') +
                  panel(x - 6, 134 - h, 70, h, j === 1 ? 'jade' : 'sand') +
                  label(x + 29, 119 - h, v + ' Ω', j === 1 ? teal : ink) +
                  label(x + 29, 169, ['样品一', '样品二', '样品三'][j])
                )
              })
              .join('') +
            stripe('厚度示意，截面积大则阻值小', 218)
          )
        return (
          trace('M36 92V28H314V92H36M68 92V147H185V92M36 92V185M314 185V92') +
          gauge(174, 28, 'V₂') +
          gauge(125, 147, 'V₁', i ? plum : ink) +
          point(36, 92) +
          point(314, 92) +
          point(68, 92) +
          point(185, 92) +
          res(126, 92, 'Rₓ') +
          res(246, 92, i ? '36.2 Ω' : 'R₀', 72, i ? teal : ink) +
          [36, 314]
            .map((x, j) => terminal(x, 185) + label(x + (j ? -24 : 24), 191, j ? '＋' : '−'))
            .join('') +
          (i
            ? label(245, 41, '3.62 V', blue) +
              label(125, 181, '1.81 V', plum) +
              vec(295, 68, 202, 68, 'I₀', 252, 60, teal) +
              (i === 3
                ? arrow(184, 118, 184, 144, plum) +
                  label(221, 141, 'Iᵥ', plum) +
                  vec(163, 67, 88, 67, 'Iₓ', 133, 59, brick) +
                  stripe('在节点分流，Iₓ = I₀ − Iᵥ', 220)
                : stripe('电阻箱与样品两端各分得 1.81 V', 220))
            : stripe('只画测量支路，接分压器输出端', 220, gray, 301, ice))
        )
      },
      [
        [
          '先按理想电压表分析',
          tex`电阻箱为 $30+6+0.2=36.2\,\Omega$。它分得 $U_2-U_1=1.81\,\mathrm V$，恰好等于 $U_1$。先忽略分流，得样品一的测量值为 $36.2\,\Omega$。`,
        ],
        [
          '用横截面积比较厚度',
          tex`薄膜电阻 $R=\rho l/(wh)$。长度 $l$ 与宽度 $w$ 相同，电阻越小，厚度 $h$ 越大。样品二为 $20.2\,\Omega$，最厚。`,
        ],
        [
          '修正表的分流',
          tex`电阻箱电流 $I_0=(U_2-U_1)/R_0$，减去 $I_V=U_1/R_{V1}$ 才是样品电流，故 $R_x=U_1/(I_0-I_V)$。各次测量电阻的倒数都扣同一个 $1/R_{V1}$，排序不变。`,
        ],
      ],
      239
    )
  }
})()
;(() => {
  const {
    ink,
    blue,
    teal,
    gray,
    rust,
    ice,
    white,
    l,
    r,
    t,
    ball,
    bulb,
    p,
    dash,
    label,
    tag,
    arrow,
    vec,
    arc,
    dim,
    rep,
    arcArrow,
    tint,
  } = islandInk
  const field = (x, y, w, h) =>
    r(x, y, w, h, ice) +
    tint(
      0.52,
      rep(Math.floor(w / 25), (i) =>
        rep(Math.floor(h / 25), (j) => {
          const cx = x + 14 + i * 25,
            cy = y + 12 + j * 25
          return l(cx - 3, cy - 3, cx + 3, cy + 3, blue, 1) + l(cx - 3, cy + 3, cx + 3, cy - 3, blue, 1)
        })
      )
    )
  examFigure(
    'P2023-海南-2',
    '正电小球竖直向下进入方向垂直纸面向里的磁场',
    (k) =>
      field(16, 39, 328, 120) +
      t(180, 23, '磁场垂直纸面向里', blue) +
      ball(135, 77, 13, 'clay') +
      t(135, 82, '+', ink, 18) +
      vec(86, 77, 86, 141, 'v', 70, 137, teal) +
      (!k
        ? tag(238, 85, '磁力指向哪里？', ink)
        : vec(149, 77, 235, 77, '洛伦兹力', 212, 62, rust) +
          p('M151 77V93H135', gray, 1.3) +
          (k === 2
            ? vec(135, 90, 135, 131, 'mg', 156, 126, ink) +
              label(260, 115, 'F磁 ⟂ v', rust) +
              label(260, 141, 'W磁 = 0', teal)
            : '')) +
      t(180, 183, ['先看电荷符号和入射方向', '按正电荷运动方向使用左手定则', '重力与磁力要分开考虑'][k]),
    [
      [
        '判断磁力',
        '正电荷向下运动，磁场垂直纸面向里。左手手心迎向磁感线，四指向下，大拇指指向右侧。刚进入时的洛伦兹力水平向右。',
      ],
      [
        '单独看做功',
        '磁场力始终垂直瞬时速度，不对小球做功。重力可改变速率，磁场力会随速度改变，不能认为速度或加速度恒定。选 A。',
      ],
    ],
    199
  )
  examFigure(
    'P2024-广西-5',
    '正粒子从 O 向右入场，离开水平边界后以与 y 轴成 45° 的方向通过 P',
    (k) => {
      const x = 145,
        y = 166,
        R = 53,
        c = y - R,
        d = R / Math.sqrt(2),
        v = c - d,
        a = x + d,
        b = c - 2 * d
      return (
        field(18, v, 320, 116) +
        dash(18, v, 338, v, blue) +
        dash(18, v + 116, 338, v + 116, blue) +
        arrow(33, y, 332, y, ink, 1.5) +
        arrow(x, 196, x, 10, ink, 1.5) +
        t(342, y + 5, 'x') +
        t(x + 14, 18, 'y') +
        label(x - 14, y + 16, 'O') +
        label(x + 15, b + 4, 'P') +
        bulb(x, b, 3, rust) +
        bulb(x, y, 3, teal) +
        vec(x + 4, y, x + 74, y, 'v', x + 58, y - 9, teal) +
        arrow(x - 3, b - 3, x - 27, b - 27, rust, 2) +
        arc(x, b, 19, -135, -90, rust) +
        label(x - 48, 26, '45°', rust) +
        label(266, 105, 'B 向里', blue) +
        (k
          ? arc(x, c, R, 90, -45, teal, 2.4) +
            l(a, v, x, b, rust, 2.3) +
            label(a + 16, v, 'A', rust) +
            bulb(a, v, 3, rust) +
            bulb(x, c, 3, ink) +
            label(x - 15, c + 5, 'C') +
            l(x, c, a, v, rust, 2) +
            p(`M${a - 7} ${v - 7}l-7 7 7 7`, rust, 1.5) +
            label(x + 17, c + 29, 'r', teal) +
            label(x + 34, c - 9, 'r', rust)
          : '') +
        (k === 2
          ? dim(65, b, 65, c) +
            dash(65, b, x - 7, b, gray) +
            dash(65, c, x - 13, c, gray) +
            label(65, 79, '√2 r', rust) +
            arc(x, c, 22, -90, -45, blue) +
            label(x + 13, c - 30, '45°', blue)
          : '') +
        t(
          180,
          218,
          ['图区分场内与场外，先找出射位置', '出场后匀速直线运动，CA 垂直 AP', 'OP 由半径 OC 和线段 CP 组成'][
            k
          ]
        )
      )
    },
    [
      [
        '找圆心与切点',
        String.raw`初始磁场力向上，圆心 C 在正 $y$ 轴上。由 $qvB=mv^2/r$ 得 $OC=CA=r=mv/(qB)$。将经过 P 的直线反向延长至上边界，出射点 A 处有 $CA\perp AP$。`,
      ],
      [
        '直角三角形',
        String.raw`在直角三角形 CAP 中，$\angle CPA=45^\circ$，故 $CP=\sqrt2\,r$。所以 $OP=OC+CP=(1+\sqrt2)mv/(qB)$。选 C。`,
      ],
    ],
    233
  )
})()
;(() => {
  const {
    ink,
    blue,
    teal,
    gray,
    rust,
    ice,
    white,
    l,
    r,
    t,
    ball,
    bulb,
    p,
    dash,
    label,
    tag,
    arrow,
    vec,
    arc,
    dim,
    rep,
    arcArrow,
    tint,
    tile,
  } = islandInk
  examFigure(
    'P2024-重庆-14',
    '带正电粒子从 M 向右发射，收集器 K 在 O 正上方，开关决定磁场何时出现',
    (k) => {
      const x = 180,
        y = 186,
        R = 19,
        d = Math.sqrt(12) * R,
        m = x - d,
        n = x + d,
        h = y - 2 * R,
        c = y - 4 * R
      const circle = (z, col) => dash(z, c, z, y, col) + dash(z, c, x, h, col) + bulb(z, c, 3, col)
      return (
        r(7, 10, 346, 214, '#e9f5f4') +
        (k
          ? tint(
              0.44,
              rep(12, (i) => rep(6, (j) => p(`M${21 + 28 * i} ${28 + j * 26}l6 6m0 -6l-6 6`, blue, 1.1)))
            )
          : '') +
        arrow(32, y, 334, y, ink, 1.4) +
        t(340, y + 5, 'N') +
        dash(x, 53, x, y, gray) +
        p(`M${x + 10} ${y}v-10h-10`, gray, 1.2) +
        tile(
          m - 42,
          y - 12,
          [
            '.kkkkkkkkk.....',
            'kaaabbbaakkkkkk',
            'kaaccbbaaaaaaak',
            'kaaccbbaaaaaaak',
            'kaaabbbaakkkkkk',
            '.kkkkkkkkk.....',
            '...kk.kk.......',
            '..kk...kk......',
          ],
          { k: ink, a: teal, b: blue, c: ice },
          2.6
        ) +
        tag(81, 27, k ? '开场后 B 向里' : '初始无磁场', blue) +
        (k === 0
          ? vec(m + 5, y - 14, m + 48, y - 14, 'v', m + 26, y - 24, teal) +
            t(225, 76, '可改变速率和开场时刻', gray)
          : k === 1
            ? arcArrow(x, y - R, R, 90, -90, teal, 2.4) +
              bulb(x, y - R, 2, teal) +
              label(x - 22, y - R + 3, 'r', teal) +
              dim(233, h, 233, y) +
              label(253, y - R + 5, '2r', teal) +
              label(252, 63, '到 O 时开场', ink)
            : k === 2
              ? circle(m, teal) +
                arcArrow(m, c, 4 * R, 90, 30, teal, 2.4) +
                label(m - 16, c + 2, 'C₁') +
                label(m - 20, h + 4, '4r', teal) +
                label(156, 119, '4r', teal) +
                label(253, 64, '从 M 出发即开场', ink) +
                label(198, 134, '2r', gray)
              : circle(n, rust) +
                circle(m, teal) +
                arcArrow(n, c, 4 * R, 90, -210, rust, 2.3) +
                label(m - 15, c + 2, 'C₁') +
                label(n + 16, c + 2, 'C₂') +
                label(n, y + 18, 'M′', rust) +
                arrow(m + 3, y, n - 4, y, blue, 2.3) +
                label(120, 56, '先直行到 M′', blue) +
                label(120, 76, '再沿长弧到 K', rust)) +
        ball(x, h, 5, 'sand') +
        label(x - 13, h - 6, 'K', rust) +
        bulb(m, y, 3, teal) +
        bulb(x, y, 3, ink) +
        label(m, y + 18, 'M') +
        label(x, y + 18, 'O') +
        t(
          180,
          241,
          [
            '开启磁场后，空间中处处有匀强磁场',
            '速度 v₀，轨迹从 O 到 K 为半圆',
            '速度 4v₀，直角三角形的斜边为 4r',
            '两圆心关于 OK 对称，直行距离等于 2MO',
          ][k]
        )
      )
    },
    [
      [
        '用半圆定高度',
        String.raw`令 $r=mv_0/(qB)$。正粒子水平向右，向纸内的磁场使它向上偏转。在 O 开场时，圆心在 OK 上，K 与 O 是直径两端，$OK=2r$。`,
      ],
      [
        '确定发射点',
        String.raw`速率变为 $4v_0$，半径为 $4r$。若在 M 开场，圆心在 M 正上方，与 K 高度差为 $4r-2r=2r$。勾股定理给出 $MO=\sqrt{(4r)^2-(2r)^2}=2\sqrt3\,r$。`,
      ],
      [
        '找第二个开关位置',
        String.raw`另一个圆心关于 OK 对称，粒子须先直行到 $M'$，开场后沿较长的圆弧到达 K。题目只问开场时刻，$t=2MO/(4v_0)=\sqrt3\,m/(qB)$，不加圆周运动时间。`,
      ],
    ],
    256
  )
})()
